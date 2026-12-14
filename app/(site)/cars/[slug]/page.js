import Link from 'next/link';
import { notFound } from 'next/navigation';
import Gallery from '@/components/Gallery';
import CarCard from '@/components/CarCard';
import LeadForm from '@/components/LeadForm';
import { getCar, getSimilar, getSettings } from '@/lib/db';
import { fmtKES, waLink, carMsg, specRows, SITE_URL } from '@/lib/config';
import CarBreakdown from '@/components/CarBreakdown';
import Financing from '@/components/Financing';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = await getCar(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: (c.description || `${c.title} for sale in Kenya. ${fmtKES(c.price)}.`).slice(0, 160),
    alternates: { canonical: `/cars/${c.slug}` },
    openGraph: { images: c.images?.[0] ? [c.images[0]] : [] },
  };
}

export default async function CarPage({ params }) {
  const { slug } = await params;
  const [c, s] = await Promise.all([getCar(slug), getSettings()]);
  if (!c) notFound();
  const similar = await getSimilar(c);
  const sold = c.status === 'sold';
  const ld = {
    '@context': 'https://schema.org', '@type': 'Car', name: c.title, brand: c.make ? { '@type': 'Brand', name: c.make } : undefined,
    model: c.model, vehicleModelDate: c.year ? String(c.year) : undefined, fuelType: c.fuel, vehicleTransmission: c.transmission,
    mileageFromOdometer: c.mileage ? { '@type': 'QuantitativeValue', value: c.mileage, unitCode: 'KMT' } : undefined,
    image: c.images, description: c.description,
    offers: c.price ? { '@type': 'Offer', price: c.price, priceCurrency: 'KES', availability: sold ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock', url: `${SITE_URL}/cars/${c.slug}` } : undefined,
  };
  return (
    <div className="wrap" style={{ paddingBottom: 40 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="crumbs"><Link href="/">Home</Link> › <Link href="/#inventory">Cars</Link> › {c.title}</div>
      <div className="cgrid">
        <Gallery images={c.images} title={c.title} />
        <div className="cinfo">
          {sold && <span className="soldflag">SOLD</span>}
          <h1>{c.title}</h1>
          <div className="cprice">{fmtKES(c.price)}</div>
          <Financing car={c} />
          <div className="sheet">{specRows(c).map(([l, v]) => <div className="row" key={l}><span>{l}</span><span>{v}</span></div>)}</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '16px 0' }}>
            {!sold && <a className="btn wa" href={waLink(s.whatsapp, carMsg(c))} target="_blank" rel="noopener">Inquire on WhatsApp</a>}
            <a className="btn ol" href={`tel:${String(s.phone).replace(/\s/g, '')}`}>Call {s.phone}</a>
          </div>
        </div>
      </div>
      {['direct_import', 'foreign_used'].includes(c.type) && <CarBreakdown car={c} />}
      {c.description && <section className="prose" style={{ marginTop: 28 }}><h2>About this car</h2><p style={{ whiteSpace: 'pre-line' }}>{c.description}</p></section>}
      <section className="side" style={{ marginTop: 28, maxWidth: 620 }}>
        <h2 style={{ fontSize: 22, marginBottom: 12 }}>Ask about this car</h2>
        <LeadForm kind="inquiry" carId={c.id} button="Send enquiry" />
      </section>
      {similar.length > 0 && (
        <section style={{ marginTop: 36 }}><h2 style={{ fontSize: 24, marginBottom: 14 }}>You may also like</h2>
          <div className="grid">{similar.map((x) => <CarCard key={x.id} car={x} wa={s.whatsapp} />)}</div>
        </section>
      )}
    </div>
  );
}
