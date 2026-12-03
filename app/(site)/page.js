import Link from 'next/link';
import Carousel from '@/components/Carousel';
import SearchPanel from '@/components/SearchPanel';
import Inventory from '@/components/Inventory';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import { getSettings, getFeatured, getFacets, isConfigured } from '@/lib/db';

const flat = (sp) => Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));
const Ico = ({ children }) => <span className="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg></span>;

export default async function Home({ searchParams }) {
  const sp = flat(await searchParams);
  const [s, featured, facets] = await Promise.all([getSettings(), getFeatured(), getFacets()]);
  return (
    <>
      {!isConfigured() && <div className="wrap"><p className="notice err" style={{ margin: '16px 0' }}>Supabase is not connected yet. Open <code>.env.local</code>, paste your project URL and keys, then restart <code>npm run dev</code>.</p></div>}
      {featured.length
        ? <Carousel cars={featured} ms={Math.max(800, Number(s.banner_seconds || 1.5) * 1000)} wa={s.whatsapp} />
        : <section className="hero-fallback"><div className="wrap"><h1>Find your next car</h1><Link className="btn" href="#find">Browse stock</Link></div></section>}
      <SearchPanel facets={facets} sp={sp} />
      <Marquee makes={facets.makes} />
      <div className="road" aria-hidden="true" />
      <Reveal as="section" className="seo"><div className="wrap" style={{ padding: 0 }}>
        <h2>Cars for sale in Kenya and direct import options</h2>
        <p>Browse our cars in stock, or ask us to import the car you want from Japan, the UK, Thailand and beyond. Message us on WhatsApp to confirm availability, book a viewing or get a full quotation.</p>
        <div className="links"><Link href="/#inventory">Featured cars</Link><Link href="/import">Import a car</Link><Link href="/sell">Sell your car</Link></div>
      </div></Reveal>
      <Inventory sp={sp} s={s} />
      <Reveal as="section" className="why"><div className="wrap">
        <h2>Why buyers choose GLL Motors</h2>
        <div className="grid4">
          <div className="item"><Ico><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></Ico><h3>Inspected cars</h3><p>Every vehicle is checked before it is shipped or listed for sale.</p></div>
          <div className="item"><Ico><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.3" /></Ico><h3>Clear pricing</h3><p>No hidden extras. We explain every cost before you commit.</p></div>
          <div className="item"><Ico><circle cx="7" cy="7" r="2" /><circle cx="17" cy="17" r="2" /><path d="M19 5L5 19" /></Ico><h3>Start with 20% deposit</h3><p>Flexible import financing so you can get on the road sooner.</p></div>
          <div className="item"><Ico><path d="M3 17l2 3h14l2-3" /><path d="M5 17v-7l7-3 7 3v7" /><path d="M12 7V3" /></Ico><h3>We handle everything</h3><p>Sourcing, shipping, clearing, insurance and registration, all in one place.</p></div>
        </div>
      </div></Reveal>
      <Reveal as="section" className="wrap cta"><div className="ctabox">
        <h2>Can’t find the car you want?</h2>
        <p>Tell us the model and your budget and we will source it for you.</p>
        <Link className="btn" href="/import">Import With Us</Link>
      </div></Reveal>
    </>
  );
}
