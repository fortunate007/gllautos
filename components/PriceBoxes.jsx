import { fmtKES } from '@/lib/config';
import { financing } from '@/lib/finance';

const Wallet = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg>
);
const Cal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);

export default function PriceBoxes({ car, compact = false }) {
  const f = financing(car);
  if (!f) return compact ? <strong>{fmtKES(car.price)}</strong> : <div className="cprice">{fmtKES(car.price)}</div>;
  return (
    <div className={`ps${compact ? ' ps-compact' : ''}`}>
      <div className="ps-seg ps-cash">
        <span className="ps-tag"><Wallet />Cash price</span>
        <span className="ps-amount">{fmtKES(f.price)}</span>
      </div>
      <div className="ps-seg ps-plan">
        <span className="ps-tag"><Cal />{compact ? 'Deposit + monthly' : 'Installments'}</span>
        <span className="ps-amount">{fmtKES(f.deposit)}<small className="ps-dep"> deposit</small></span>
        <span className="ps-sub">+ {fmtKES(f.monthly)} / {compact ? 'mo' : 'month'}<span className="ps-mo"> × {f.months}</span></span>
      </div>
    </div>
  );
}
