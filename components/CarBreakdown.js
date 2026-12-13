import { calcDuty } from '../lib/duty';
import DutyBreakdownTable from './DutyBreakdownTable';
import DutyCalculator from './DutyCalculator';

const num = (...v) => { for (const x of v) { const n = Number(x); if (n > 0) return n; } return 0; };

export default function CarBreakdown({ car }) {
  if (!car) return null;
  const cif = num(car.cif, car.cif_price, car.cifPrice, car.cif_value, car.cif_kes);
  const cc = num(car.engine_cc, car.engineCc, car.cc, car.engine_size, car.engineSize, car.engine_capacity);
  const fuel = /\belectric\b|\bev\b/i.test(String(car.fuel ?? car.fuel_type ?? car.fuelType ?? '')) ? 'ev' : 'ice';

  if (cif > 0) {
    return (
      <section className="duty-card car-breakdown">
        <h3>Price Breakdown (CIF &amp; Duty)</h3>
        <DutyBreakdownTable r={calcDuty({ cif, cc, fuel })} />
        <p className="dc-note">Estimate only. Confirm with your clearing agent.</p>
      </section>
    );
  }
  // No CIF stored for this car yet: show the interactive calculator instead
  const price = num(car.price, car.price_kes, car.fob, car.fob_price);
  return <DutyCalculator defaultFob={price || ''} defaultCc={cc || ''} defaultFuel={fuel} />;
}
