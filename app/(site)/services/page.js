import Link from 'next/link';
import PageHero from '@/components/PageHero';
export const metadata = { title: 'Our services', description: 'Car imports, local sales, trade-ins, shipping and insurance from GLL Motors.' };

const S = [
  ['Vehicle imports', 'Cars, electric cars, trucks and machinery sourced from Japan, the UK, Thailand and more.'],
  ['Local car sales', 'Quality cars in stock in Kenya, ready for viewing and test drives.'],
  ['Trade-ins', 'Use your current car towards your next one.'],
  ['Shipping and clearing', 'We manage shipping, customs clearance and delivery.'],
  ['Insurance', 'Motor insurance arranged for you as an agent, so you leave fully covered.'],
  ['Spare parts', 'Genuine and quality spare parts sourced on request.'],
  ['Import financing', 'Start with a 20% deposit and plan the rest with us.'],
];
export default function Services() {
  return (
    <>
      <PageHero title="Our Services" text="Everything you need to buy, import and sell a car, in one place." />
      <div className="wrap page">
        <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))' }}>
          {S.map(([t, d]) => <div className="step" key={t}><b>{t}</b>{d}</div>)}
        </div>
        <p style={{ marginTop: 20 }}><Link className="btn" href="/contact">Talk to us</Link></p>
      </div>
    </>
  );
}
