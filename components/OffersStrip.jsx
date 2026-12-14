import { waLink } from '@/lib/config';

export default function OffersStrip({ offers = [], wa }) {
  if (!offers.length) return null;
  return (
    <section className="wrap offers">
      <h2>Current offers</h2>
      <div className="offers-grid">
        {offers.map((o) => {
          const href = o.link || waLink(wa, `Hello GLL Motors, I’m interested in this offer: ${o.title}`);
          const ext = /^https?:/.test(href);
          return (
            <article className="offer" key={o.id}>
              {o.image && <img src={o.image} alt="" loading="lazy" />}
              <div className="offer-body">
                {o.badge && <span className="offer-badge">{o.badge}</span>}
                <h3>{o.title}</h3>
                {o.description && <p>{o.description}</p>}
                <a className="btn sm" href={href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>View offer</a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
