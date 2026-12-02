import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
export const metadata = { title: 'Import a car to Kenya', description: 'Import your next car from Japan, the UK and beyond with GLL Motors. We handle sourcing, shipping, clearing and registration.' };

export default function ImportPage() {
  return (
    <>
      <PageHero title="Import With Us" text="Tell us the car you want. We source it, inspect it, ship it, clear it and register it for you. Start with a 20% deposit." />
      <div className="wrap page two">
        <div className="prose">
          <h2>How importing works</h2>
          <div className="steps">
            <div className="step"><b>1. Choose</b>Pick a model and set your budget with our team.</div>
            <div className="step"><b>2. We source and inspect</b>We find the best match from auctions and dealers and check it carefully.</div>
            <div className="step"><b>3. Ship and clear</b>Shipping, insurance and customs clearance are handled for you.</div>
            <div className="step"><b>4. Register and drive</b>We complete registration and hand over your car.</div>
          </div>
          <p>Prefer to talk it through? Message us on WhatsApp and we will give you a clear quotation.</p>
        </div>
        <aside className="side">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Request a quotation</h2>
          <LeadForm kind="import" button="Request quotation" fields={[
            { name: 'car', label: 'Car you want', placeholder: 'e.g. 2020 Toyota Harrier' },
            { name: 'budget', label: 'Budget (KES)', placeholder: 'e.g. 3,500,000' },
          ]} />
        </aside>
      </div>
    </>
  );
}
