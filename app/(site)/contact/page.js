import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import { getSettings } from '@/lib/db';
import { waLink } from '@/lib/config';
export const metadata = { title: 'Contact us', description: 'Contact GLL Motors by phone, WhatsApp or email.' };

export default async function Contact() {
  const s = await getSettings();
  return (
    <>
      <PageHero title="Contact Us" text="We usually reply within the hour during working days." />
      <div className="wrap page two">
        <aside className="side">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Contact details</h2>
          <p><strong>Phone:</strong> <a href={`tel:${String(s.phone).replace(/\s/g, '')}`}>{s.phone}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${s.email}`}>{s.email}</a></p>
          {s.address && <p><strong>Address:</strong> {s.address}</p>}
          {s.hours && <p><strong>Hours:</strong> {s.hours}</p>}
          <p style={{ marginTop: 14 }}><a className="btn wa" href={waLink(s.whatsapp, 'Hello GLL Motors, I need some help.')} target="_blank" rel="noopener">Chat on WhatsApp</a></p>
        </aside>
        <div>
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Send us a message</h2>
          <LeadForm kind="contact" button="Send message" />
        </div>
      </div>
    </>
  );
}
