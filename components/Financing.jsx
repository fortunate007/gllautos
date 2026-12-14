import { fmtKES } from '@/lib/config';
import { financing } from '@/lib/finance';

export default function Financing({ car, compact = false }) {
  const f = financing(car);
  if (!f) return null;
  if (compact) {
    return (
      <p className="fin-compact">
        or <b>{fmtKES(f.deposit)}</b> deposit + <b>{fmtKES(f.monthly)}</b>/month × {f.months}
      </p>
    );
  }
  return (
    <div className="fin">
      <span className="fin-label">Or pay in installments</span>
      <div className="fin-price">{fmtKES(f.deposit)} deposit</div>
      <div className="fin-sub">then {fmtKES(f.monthly)} a month for {f.months} months</div>
    </div>
  );
}
