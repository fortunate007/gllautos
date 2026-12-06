#!/usr/bin/env bash
# GLL Motors patch 5 (all-in-one): repairs the stylesheet, adds the light backdrop, applies the database/importer fixes,
# connects Supabase and imports your cars.  Run from the gllautos folder:  bash patch-gllautos-5.sh
set -euo pipefail
[ -f package.json ] && [ -d lib ] || { echo "Run this from the gllautos project folder."; exit 1; }

# ---------------------------------------------------------------- 1) repair the stylesheet, then add the backdrop cleanly
n=$(grep -n 'prefers-reduced-motion:reduce){.marq-track' app/globals.css | tail -1 | cut -d: -f1 || true)
if [ -n "${n:-}" ]; then
  head -n "$n" app/globals.css > .globals.tmp && mv .globals.tmp app/globals.css
else
  sed -i '/light backdrop (patch 5)/,$d' app/globals.css
fi
cat >> app/globals.css <<'EOF'
/* light backdrop (patch 5) */
:root{--aur1:rgba(226,190,122,.32);--aur2:rgba(122,162,238,.26);--aur3:rgba(255,176,156,.20);--aur4:rgba(146,214,203,.22)}
body{background:#F6F7FB}
body::before{content:'';position:fixed;inset:-20vmax;z-index:-1;pointer-events:none;will-change:transform;
  background:
    radial-gradient(40vmax 40vmax at 12% 8%,var(--aur1),transparent 60%),
    radial-gradient(46vmax 46vmax at 92% 12%,var(--aur2),transparent 62%),
    radial-gradient(42vmax 42vmax at 70% 95%,var(--aur3),transparent 60%),
    radial-gradient(38vmax 38vmax at 6% 88%,var(--aur4),transparent 60%);
  animation:aurora 28s ease-in-out infinite alternate}
@keyframes aurora{to{transform:translate3d(3vmax,-2vmax,0) rotate(6deg) scale(1.06)}}
body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;
  background-image:radial-gradient(rgba(14,26,43,.10) 1px,transparent 1.3px);background-size:26px 26px;
  -webkit-mask-image:linear-gradient(180deg,#000,transparent 75%);mask-image:linear-gradient(180deg,#000,transparent 75%)}
.zc{padding-bottom:58px}
.find{position:relative;z-index:4;margin-top:-32px}
.fpanel{background:rgba(255,255,255,.88);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  border:1px solid rgba(181,138,60,.28);box-shadow:0 22px 55px -26px rgba(14,26,43,.45)}
.card{box-shadow:0 14px 34px -22px rgba(14,26,43,.5)}
.inv-head h2::after{content:'';display:block;width:52px;height:3px;margin-top:8px;border-radius:3px;
  background:linear-gradient(90deg,#B58A3C,#F1D58A)}
.phero{position:relative;overflow:hidden;background:linear-gradient(135deg,#0E1A2B,#16273F 60%,#1d3556)}
.phero::after{content:'';position:absolute;right:-90px;top:-110px;width:340px;height:340px;border-radius:50%;
  background:radial-gradient(circle,rgba(226,190,122,.38),transparent 65%)}
.phero .wrap{position:relative;z-index:1}
@media(min-width:900px){.zc{padding:46px 0 72px}.find{margin-top:-40px}}
@media(prefers-reduced-motion:reduce){body::before{animation:none}}
EOF
echo "  stylesheet repaired and light backdrop added"

# ---------------------------------------------------------------- 2) database + importer fixes (safe to repeat)
node - <<'JS'
const fs = require('fs');
function edit(file, pairs) {
  let s = fs.readFileSync(file, 'utf8'), n = 0;
  for (const [a, b] of pairs) {
    if (s.includes(b) || !s.includes(a)) { console.log('  skipped (already done):', file, '->', a.slice(0, 45)); continue; }
    s = s.replace(a, () => b); n++;
  }
  fs.writeFileSync(file, s);
  console.log('  patched', file, '(' + n + ' edits)');
}

// 1) database helper: instant fallback when Supabase is not set up, 6 second timeout otherwise; banner = featured + in stock
edit('lib/db.js', [
  ["export const db = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, { auth: { persistSession: false } });",
   `export const isConfigured = () => {
  const u = process.env.NEXT_PUBLIC_SUPABASE_URL || '', k = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  return /^https?:\\/\\//.test(u) && !/YOUR-/i.test(u + k) && k.length > 20;
};
export const db = () => {
  if (!isConfigured()) throw new Error('Supabase is not connected yet (edit .env.local)');
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
    global: { fetch: (u, o) => fetch(u, { ...o, signal: AbortSignal.timeout(6000) }) },
  });
};`],
  ["const feat = withImg.filter((c) => c.featured);", "const feat = withImg.filter((c) => c.featured || c.type === 'in_stock');"],
  ["return (feat.length ? feat : withImg).slice(0, 8);", "return (feat.length ? feat : withImg).slice(0, 10);"],
  [".limit(40);", ".limit(80);"],
]);

// 2) public forms never crash when the database is offline
edit('app/actions.js', [
  ["'use server';", "'use server';\nconst safe = async (fn) => { try { return await fn(); } catch (e) { return { error: e }; } };"],
  ["const { error } = await db().from('leads').insert({", "const { error } = await safe(() => db().from('leads').insert({"],
  ["car_id: carId, extra });", "car_id: carId, extra }));"],
]);

// 3) visible hint on the home page until Supabase is connected
edit('app/(site)/page.js', [
  ["import { getSettings, getFeatured, getFacets } from '@/lib/db';", "import { getSettings, getFeatured, getFacets, isConfigured } from '@/lib/db';"],
  ["{featured.length", "{!isConfigured() && <div className=\"wrap\"><p className=\"notice err\" style={{ margin: '16px 0' }}>Supabase is not connected yet. Open <code>.env.local</code>, paste your project URL and keys, then restart <code>npm run dev</code>.</p></div>}\n      {featured.length"],
]);

// 4) importer fixes: specs were glued together (middle dot), and header text leaked into descriptions
edit('scripts/import-wp.mjs', [
  [".replace(/&nbsp;|&#160;/g, ' ')", ".replace(/&middot;|&#183;|&#xB7;/gi, '·').replace(/&nbsp;|&#160;/g, ' ')"],
  ["const MODEL_FIX = { hillux: 'Hilux', hilux: 'Hilux' };", "const MODEL_FIX = { hillux: 'Hilux', hilux: 'Hilux', landcruiser: 'Land Cruiser' };"],
  ["!/email address will not|Save my name|Theme By/i.test(p)", "!/email address will not|Save my name|Theme By|Skip to content|QUALITY CARS\\. GREAT VALUE|Post navigation|Leave a Reply/i.test(p)"],
]);
JS

# ---------------------------------------------------------------- connect Supabase (guided)
connected() { grep -Eq '^NEXT_PUBLIC_SUPABASE_URL=https://[a-z0-9]+\.supabase\.co' .env.local 2>/dev/null && ! grep -q 'YOUR-' .env.local; }
if ! connected && [ -t 0 ]; then
  echo
  echo "Connect Supabase now (Supabase dashboard > your project > Project Settings > API)."
  echo "Press Enter on any question to skip it."
  read -r -p "Project URL (https://xxxx.supabase.co): " U
  read -r -p "anon / publishable key: " A
  read -r -p "service_role / secret key (stays on this computer): " S
  if [ -n "$U" ] && [ -n "$A" ]; then
    { echo "NEXT_PUBLIC_SUPABASE_URL=${U%/}"; echo "NEXT_PUBLIC_SUPABASE_ANON_KEY=$A"; echo "SUPABASE_SERVICE_ROLE_KEY=$S"; echo "NEXT_PUBLIC_SITE_URL=https://gllautos.co.ke"; } > .env.local
    echo "  saved to .env.local"
  fi
fi

if connected && grep -Eq '^SUPABASE_SERVICE_ROLE_KEY=.+' .env.local; then
  echo; echo "Importing cars from your live site..."
  node scripts/import-wp.mjs || echo "Import stopped. If it says a table is missing, run supabase/schema.sql in the Supabase SQL Editor, then: npm run import"
else
  cat <<'MSG'

Supabase is not fully connected yet, so the site shows empty content (but it now loads instantly).
To finish:
  1. In .env.local fill NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.
  2. Supabase > SQL Editor > paste supabase/schema.sql > Run.   (WSL tip: clip.exe < supabase/schema.sql   copies it)
  3. npm run import
MSG
fi
echo; echo "Done. Restart the site:  Ctrl+C, then  npm run dev"
