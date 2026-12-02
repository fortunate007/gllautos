import Link from 'next/link';
import Carousel from '@/components/Carousel';
import SearchPanel from '@/components/SearchPanel';
import Inventory from '@/components/Inventory';
import { getSettings, getFeatured, getFacets, isConfigured } from '@/lib/db';

const flat = (sp) => Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]));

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
      <section className="seo"><div className="wrap" style={{ padding: 0 }}>
        <h2>Cars for sale in Kenya and direct import options</h2>
        <p>Browse our cars in stock, or ask us to import the car you want from Japan, the UK, Thailand and beyond. Message us on WhatsApp to confirm availability, book a viewing or get a full quotation.</p>
        <div className="links"><Link href="/#inventory">Featured cars</Link><Link href="/import">Import a car</Link><Link href="/sell">Sell your car</Link></div>
      </div></section>
      <Inventory sp={sp} s={s} />
      {facets.makes.length > 0 && (
        <section className="wrap brands"><h2>Shop by make</h2>
          <div className="chips">{facets.makes.map((m) => <Link key={m} href={`/?make=${encodeURIComponent(m)}#find`}>{m}</Link>)}</div>
        </section>
      )}
      <section className="why"><div className="wrap">
        <h2>Why buyers choose GLL Motors</h2>
        <div className="grid4">
          <div className="item"><h3>Inspected cars</h3><p>Every vehicle is checked before it is shipped or listed for sale.</p></div>
          <div className="item"><h3>Clear pricing</h3><p>No hidden extras. We explain every cost before you commit.</p></div>
          <div className="item"><h3>Start with 20% deposit</h3><p>Flexible import financing so you can get on the road sooner.</p></div>
          <div className="item"><h3>We handle everything</h3><p>Sourcing, shipping, clearing, insurance and registration, all in one place.</p></div>
        </div>
      </div></section>
      <section className="cta wrap">
        <h2>Can’t find the car you want?</h2>
        <p>Tell us the model and your budget and we will source it for you.</p>
        <Link className="btn" href="/import">Import With Us</Link>
      </section>
    </>
  );
}
