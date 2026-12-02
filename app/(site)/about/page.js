import PageHero from '@/components/PageHero';
export const metadata = { title: 'About us', description: 'About GLL Motors: quality cars, great value, turning dreams to reality.' };

export default function About() {
  return (
    <>
      <PageHero title="About GLL Motors" text="Quality cars. Great value. Turning dreams to reality." />
      <div className="wrap page"><div className="prose">
        <h2>Who we are</h2>
        <p>GLL Motors helps Kenyan buyers find, import and own quality vehicles. We sell cars that are in stock locally and source cars from trusted suppliers in Japan, the UK, Thailand and beyond.</p>
        <h2>What we promise</h2>
        <p>Honest descriptions, clear pricing and a team that stays with you from the first message until you drive away. Every car is checked before it is listed or shipped.</p>
        <h2>Let’s talk</h2>
        <p>Visit the contact page or message us on WhatsApp. We are happy to answer questions and arrange a viewing.</p>
      </div></div>
    </>
  );
}
