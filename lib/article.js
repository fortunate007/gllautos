export const readMins = (t) => Math.max(1, Math.round(String(t || '').split(/\s+/).filter(Boolean).length / 200));

const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'section';
export const idMaker = () => {
  const seen = {};
  return (text) => { const b = slug(text); seen[b] = (seen[b] || 0) + 1; return seen[b] > 1 ? `${b}-${seen[b]}` : b; };
};

// headers in the order they appear (used for the "In this article" list)
export function headingsOf(text) {
  const mk = idMaker(), out = [];
  for (const raw of String(text || '').replace(/\r/g, '').split('\n')) {
    const line = raw.trim(); let m;
    if ((m = line.match(/^#{3,}\s+(.+)$/))) out.push({ level: 3, text: m[1], id: mk(m[1]) });
    else if ((m = line.match(/^#{1,2}\s+(.+)$/))) out.push({ level: 2, text: m[1], id: mk(m[1]) });
  }
  return out;
}
