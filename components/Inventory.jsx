import Link from 'next/link';
import { searchCars } from '@/lib/db';
import { getFavIds } from '@/lib/auth';
import ResultsView from './ResultsView';
import Pagination from './Pagination';

export default async function Inventory({ sp, s }) {
  const page = Math.max(1, parseInt(sp.page, 10) || 1);
  const [{ cars, total }, favs] = await Promise.all([searchCars(sp, page, 12), getFavIds()]);
  const pages = Math.max(1, Math.ceil(total / 12));
  const filtered = Object.keys(sp).some((k) => k !== 'page' && sp[k]);
  return (
    <section className="wrap inventory" id="inventory">
      <div className="inv-head"><h2>{filtered ? 'Search results' : 'Cars available now'}</h2><span className="muted">{total} found</span></div>
      {cars.length ? <ResultsView cars={cars} wa={s.whatsapp} favs={favs} /> : (
        <div className="empty">
          <h3>No cars match these conditions</h3>
          <p className="muted" style={{ margin: '8px 0 16px' }}>Try fewer filters, or let us import exactly what you want.</p>
          <Link className="btn" href="/import#quote">Get a free quote</Link>
        </div>
      )}
      <Pagination page={page} pages={pages} sp={sp} />
    </section>
  );
}
