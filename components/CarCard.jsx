import Link from 'next/link';
import Image from 'next/image';
import FavButton from './FavButton';
import { TYPES, fmtKES, waLink, carMsg } from '@/lib/config';
import Financing from '@/components/Financing';
import PriceBoxes from '@/components/PriceBoxes';
import { financing } from '@/lib/finance';

export default function CarCard({ car: c, wa, fav = false }) {
  const sold = c.status === 'sold';
  const specs = [c.year, c.mileage ? `${Number(c.mileage).toLocaleString('en-KE')} km` : '', c.fuel, c.transmission].filter(Boolean).join(' · ');
  const label = sold ? 'SOLD' : TYPES[c.type];
  return (
    <article className={`card${sold ? ' sold' : ''}`}>
      <div className="cmedia">
        <Link href={`/cars/${c.slug}`} className="cimg">
          {c.images?.[0]
            ? <Image src={c.images[0]} alt={c.title} fill sizes="(max-width:640px) 100vw,(max-width:1100px) 50vw,25vw" />
            : <span className="noimg">Photo coming soon</span>}
          {label && <span className={`plate${sold ? ' red' : ''}`}><b>KE</b>{label}</span>}
          {financing(c) && <span className="fin-badge">✓ Financing available</span>}
        </Link>
        <FavButton id={c.id} initial={fav} />
      </div>
      <div className="cbody">
        <h3><Link href={`/cars/${c.slug}`}>{c.title}</Link></h3>
        {specs && <p className="specs">{specs}</p>}
        {c.description && <p className="cdesc">{c.description}</p>}
        <div className="cfoot">
          <PriceBoxes car={c} compact />
          {sold ? <span className="btn sold-btn">Sold</span>
            : <a className="btn wa sm" href={waLink(wa, carMsg(c))} target="_blank" rel="noopener">Inquire on WhatsApp</a>}
        </div>
      </div>
    </article>
  );
}
