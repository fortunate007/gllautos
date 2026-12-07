import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
export const metadata = {
  title: 'Import a car from Japan to Kenya',
  description: 'Import your next car directly from Japan with GLL Motors. We source, inspect, ship, clear and register it. Start with a 20% deposit.',
};

export default function ImportPage() {
  return (
    <>
      <PageHero title="Import a Car From Japan" text="Tell us the car you want. We find it in Japan, check it, ship it, clear it and register it for you. Start with a 20% deposit." />
      <div className="wrap page two">
        <div className="prose">
          <h2>How importing from Japan works</h2>
          <div className="steps">
            <div className="step"><b>1. Choose your car</b>Tell us the model, year and budget. We search Japan for the best match.</div>
            <div className="step"><b>2. Inspect and buy</b>We check the car’s condition and history before you commit.</div>
            <div className="step"><b>3. Ship to Kenya</b>We handle export paperwork, shipping and insurance.</div>
            <div className="step"><b>4. Clear and drive</b>Customs clearance, registration and handover, all done for you.</div>
          </div>
          <h2>Good to know</h2>
          <p>Your quotation shows the full landed cost, including shipping, duty and fees, so there are no surprises. Prefer to talk it through? Message us on WhatsApp.</p>
        </div>
        <aside className="side">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Request a Japan import quote</h2>
          <LeadForm kind="import" button="Request quotation" fields={[
            { name: 'car', label: 'Car you want', placeholder: 'e.g. 2020 Toyota Harrier' },
            { name: 'budget', label: 'Budget (KES)', placeholder: 'e.g. 3,500,000' },
          ]} />
        </aside>
      </div>
    </>
  );
}
