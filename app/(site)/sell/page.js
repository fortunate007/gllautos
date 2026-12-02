import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
export const metadata = { title: 'Sell your car', description: 'Sell your car fast and at a fair price with GLL Motors.' };

export default function SellPage() {
  return (
    <>
      <PageHero title="Sell Your Car" text="Send us your car’s details and we will come back with a fair offer, or list it for you." />
      <div className="wrap page two">
        <div className="prose">
          <h2>Why sell with us</h2>
          <p>We handle viewings, paperwork and payment so you do not have to. Whether you want a quick sale or a trade-in towards your next car, we will make it simple.</p>
          <p>Fill in the form with your car’s details. A member of our team will contact you on WhatsApp or by phone.</p>
        </div>
        <aside className="side">
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Tell us about your car</h2>
          <LeadForm kind="sell" button="Get my offer" fields={[
            { name: 'make_model', label: 'Make and model', placeholder: 'e.g. Toyota Fielder' },
            { name: 'year', label: 'Year' },
            { name: 'mileage', label: 'Mileage (km)' },
            { name: 'asking', label: 'Asking price (KES)' },
          ]} />
        </aside>
      </div>
    </>
  );
}
