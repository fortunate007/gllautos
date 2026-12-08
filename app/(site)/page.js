import Link from 'next/link';
import Carousel from '@/components/Carousel';
import SearchPanel from '@/components/SearchPanel';
import Inventory from '@/components/Inventory';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import LeadForm from '@/components/LeadForm';
import Flag from '@/components/Flag';
import ImportCountries from '@/components/ImportCountries';
import ImportSteps from '@/components/ImportSteps';
import { getSettings, getFeatured, getFacets, isConfigured } from '@/lib/db';
import { waLink } from '@/lib/config';
import { COUNTRY_OPTIONS } from '@/lib/import-data';

const flat = (sp) => Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));
const JAPANESE = ['toyota', 'nissan', 'mazda', 'subaru', 'honda', 'mitsubishi', 'lexus', 'isuzu', 'suzuki', 'daihatsu'];
const isJp = (m) => JAPANESE.some((j) => m.toLowerCase().startsWith(j));
const japanFirst = (makes) => [...makes].sort((a, b) => Number(!isJp(a)) - Number(!isJp(b)) || a.localeCompare(b));
const Ico = ({ children }) => (
  <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg></span>
);

export default async function Home({ searchParams }) {
  const sp = flat(await searchParams);
  const [s, featured, facets] = await Promise.all([getSettings(), getFeatured(), getFacets()]);
  const intro = (
    <div className="jp-intro">
      <span className="jp-eyebrow"><Flag /> Car imports to Kenya, mainly from Japan</span>
      <h1>Your next car, imported straight from Japan</h1>
      <p>We import from Japan, the UK, Thailand, the UAE and more. We find, inspect, ship and clear it for you. Start with a 20% deposit.</p>
      <div className="jp-cta">
        <Link className="btn" href="/import">Import With Us</Link>
        <a className="btn wa" href={waLink(s.whatsapp, 'Hello GLL Motors, I want to import a car.')} target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
    </div>
  );
  return (
    <>
      {!isConfigured() && <div className="wrap"><p className="notice err" style={{ margin: '16px 0' }}>Supabase is not connected yet. Open <code>.env.local</code>, paste your project URL and keys, then restart <code>npm run dev</code>.</p></div>}
      {featured.length
        ? <Carousel cars={featured} ms={Math.max(800, Number(s.banner_seconds || 1.5) * 1000)} wa={s.whatsapp}>{intro}</Carousel>
        : <section className="hero-fallback"><div className="wrap">{intro}</div></section>}

      <Reveal as="section" className="wrap imp">
        <div className="imp-head">
          <span className="jp-eyebrow"><Flag /> Import With Us</span>
          <h2>Import your car from Japan and beyond</h2>
          <p>Japan is our main source, and we also bring cars into Kenya from every major market. Pick a country to start your quote.</p>
        </div>
        <ImportCountries />
      </Reveal>
      <Reveal as="section" className="wrap jp-process">
        <h2>How an import works</h2>
        <ImportSteps />
      </Reveal>
      <Reveal as="section" className="wrap jp-quote">
        <div>
          <span className="jp-eyebrow"><Flag /> Free quotation</span>
          <h2>Tell us the car you want</h2>
          <p className="muted">Share the country, the model and your budget. We reply with what is available, the full landed cost and the timeline.</p>
          <ul className="jp-list"><li>Start with a 20% deposit</li><li>We handle shipping, clearing and registration</li><li>One team from the port abroad to your door</li></ul>
        </div>
        <div className="side"><LeadForm kind="import" button="Request my quote" fields={[
          { name: 'country', label: 'Import from', options: COUNTRY_OPTIONS, value: 'Japan' },
          { name: 'car', label: 'Car you want', placeholder: 'e.g. 2020 Toyota Harrier' },
          { name: 'budget', label: 'Budget (KES)', placeholder: 'e.g. 3,500,000' },
        ]} /></div>
      </Reveal>

      <SearchPanel facets={facets} sp={sp} />
      <Marquee makes={japanFirst(facets.makes)} />
      <div className="road" aria-hidden="true" />
      <Reveal as="section" className="seo"><div className="wrap" style={{ padding: 0 }}>
        <h2>Car imports to Kenya and cars for sale</h2>
        <p>Import the car you want from Japan, the UK, Thailand, the UAE and more, or choose from the cars we already have in Kenya. Message us on WhatsApp to confirm availability, book a viewing or get a full quotation.</p>
        <div className="links"><Link href="/import">Import With Us</Link><Link href="/?type=direct_import#find">Direct import cars</Link><Link href="/?type=in_stock#find">Cars in stock</Link><Link href="/sell">Sell your car</Link></div>
      </div></Reveal>
      <Inventory sp={sp} s={s} />
      <Reveal as="section" className="why"><div className="wrap">
        <h2>Why buyers import with GLL Motors</h2>
        <div className="grid4">
          <div className="item"><Ico><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Ico><h3>Sourced in Japan</h3><p>Quality Japanese cars found for your model and budget, plus other markets when they fit.</p></div>
          <div className="item"><Ico><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.3" /></Ico><h3>Clear landed cost</h3><p>We explain shipping, duty and fees before you commit.</p></div>
          <div className="item"><Ico><circle cx="7" cy="7" r="2" /><circle cx="17" cy="17" r="2" /><path d="M19 5L5 19" /></Ico><h3>Start with 20% deposit</h3><p>Flexible import financing so you can get on the road sooner.</p></div>
          <div className="item"><Ico><path d="M3 17l2 3h14l2-3" /><path d="M5 17v-7l7-3 7 3v7" /><path d="M12 7V3" /></Ico><h3>We handle everything</h3><p>Sourcing, shipping, clearing, insurance and registration in one place.</p></div>
        </div>
      </div></Reveal>
      <Reveal as="section" className="wrap cta"><div className="ctabox">
        <h2>Ready to import?</h2>
        <p>Tell us the model and your budget and we will do the rest.</p>
        <Link className="btn" href="/import">Import With Us</Link>
      </div></Reveal>
    </>
  );
}
