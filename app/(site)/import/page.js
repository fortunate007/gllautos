import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Flag from '@/components/Flag';
import RouteArt from '@/components/RouteArt';
import ImportCountries from '@/components/ImportCountries';
import ImportSteps from '@/components/ImportSteps';
import { COUNTRY_OPTIONS } from '@/lib/import-data';
import DutyCalculator from '@/components/DutyCalculator';
export const metadata = {
  title: 'Import a car to Kenya from Japan, the UK and more',
  description: 'Import your next car to Kenya with GLL Motors, mainly from Japan and also the UK, Thailand and the UAE. Start with a 20% deposit.',
};

export default async function ImportPage({ searchParams }) {
  const sp = await searchParams;
  const from = typeof sp.from === 'string' && COUNTRY_OPTIONS.includes(sp.from) ? sp.from : 'Japan';
  return (
    <>
      <PageHero title="Import a Car to Kenya" text="From Japan, the UK, Thailand, the UAE and more. We find it, check it, ship it, clear it and register it. Start with a 20% deposit." />
      <section className="wrap imp">
        <div className="jp-hero"><div className="imp-head"><h2>Where we import from</h2><p>Japan is our main source. Pick a country to start your quote.</p></div><RouteArt /></div>
        <ImportCountries base="/import" />
      </section>
      <section className="wrap jp-process"><h2>How importing works</h2><ImportSteps /></section>
      <section className="wrap jp-quote" id="quote">
        <div>
          <span className="jp-eyebrow"><Flag /> Free quotation</span>
          <h2>Request your quote</h2>
          <p className="muted">We reply with what is available, the full landed cost, including shipping, duty and fees, and the timeline.</p>
          <ul className="jp-list"><li>Start with a 20% deposit</li><li>We handle shipping, clearing and registration</li><li>Prefer to talk? Message us on WhatsApp</li></ul>
        </div>
        <div className="side"><LeadForm key={from} kind="import" button="Request quotation" fields={[
          { name: 'country', label: 'Import from', options: COUNTRY_OPTIONS, value: from },
          { name: 'car', label: 'Car you want', placeholder: 'e.g. 2020 Toyota Harrier' },
          { name: 'budget', label: 'Budget (KES)', placeholder: 'e.g. 3,500,000' },
        ]} /></div>
      </section>
    <div className="wrap duty-bottom"><DutyCalculator /></div>
    </>
  );
}
