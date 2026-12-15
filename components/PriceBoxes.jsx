import { fmtKES } from '@/lib/config';
import { financing } from '@/lib/finance';

export default function PriceBoxes({ car, compact = false }) {
  const f = financing(car);
  if (!f) return compact ? <strong>{fmtKES(car.price)}</strong> : <div className="cprice">{fmtKES(car.price)}</div>;
  return (
    <div className={`pboxes${compact ? ' pboxes-compact' : ''}`}>
      <div className="pbox">
        <span className="pbox-label">Cash price</span>
        <span className="pbox-main">{fmtKES(f.price)}</span>
      </div>
      <div className="pbox pbox-alt">
        <span className="pbox-label">Pay in installments</span>
        <span className="pbox-main">{fmtKES(f.deposit)} <small>deposit</small></span>
        <span className="pbox-sub">+ {fmtKES(f.monthly)} / month × {f.months}</span>
      </div>
    </div>
  );
}
