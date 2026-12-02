import { getSettings } from '@/lib/db';
import { saveSettings } from '../actions';

export default async function Settings({ searchParams }) {
  const sp = await searchParams;
  const s = await getSettings();
  const F = ({ k, label, type = 'text' }) => <label>{label}<input name={k} type={type} defaultValue={s[k] ?? ''} /></label>;
  return (
    <>
      <h1>Site settings</h1>
      {sp.saved && <p className="notice ok" style={{ marginBottom: 12 }}>Saved.</p>}
      <form action={saveSettings} className="form adform">
        <div className="g2">
          <F k="name" label="Business name" /><F k="tagline" label="Tagline" />
          <F k="phone" label="Phone shown on the site" /><F k="whatsapp" label="WhatsApp number (digits, with country code)" />
          <F k="email" label="Email" /><F k="banner_seconds" label="Banner speed (seconds per car, 0.8 to 15)" type="number" />
          <F k="address" label="Address" /><F k="hours" label="Opening hours" />
          <F k="logo_url" label="Logo image address (URL)" />
          <F k="facebook" label="Facebook link" /><F k="instagram" label="Instagram link" />
          <F k="tiktok" label="TikTok link" /><F k="x" label="X (Twitter) link" /><F k="linkedin" label="LinkedIn link" />
        </div>
        <button className="btn block">Save settings</button>
      </form>
      <p className="muted" style={{ marginTop: 12, maxWidth: 620 }}>Tip: to change the logo, upload it in Supabase Storage (cars bucket) or any image host, then paste its address above.</p>
    </>
  );
}
