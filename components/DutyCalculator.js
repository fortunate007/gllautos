'use client';
import { useState } from 'react';
import { calcDuty } from '../lib/duty';
import DutyBreakdownTable from './DutyBreakdownTable';

export default function DutyCalculator({ defaultFob = '', defaultCc = '', defaultFuel = 'ice' }) {
  const [fob, setFob] = useState(defaultFob);
  const [freight, setFreight] = useState(0);
  const [ins, setIns] = useState(0);
  const [rate, setRate] = useState(1);
  const [cur, setCur] = useState('KES');
  const [cc, setCc] = useState(defaultCc);
  const [fuel, setFuel] = useState(defaultFuel);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function run() {
    const cif = ((+fob || 0) + (+freight || 0) + (+ins || 0)) * (+rate || 1);
    if (cif <= 0) { setError('Enter the car price first.'); setResult(null); return; }
    setError('');
    setResult(calcDuty({ cif, cc: +cc || 0, fuel }));
  }

  return (
    <section className="duty-card">
      <h2>Import Duty Calculator</h2>
      <div className="row">
        <label>FOB / car price<input type="number" min="0" value={fob} onChange={(e) => setFob(e.target.value)} placeholder="e.g. 1200000" /></label>
        <label>Freight<input type="number" min="0" value={freight} onChange={(e) => setFreight(e.target.value)} /></label>
        <label>Insurance<input type="number" min="0" value={ins} onChange={(e) => setIns(e.target.value)} /></label>
      </div>
      <div className="row">
        <label>Currency
          <select value={cur} onChange={(e) => setCur(e.target.value)}>
            <option>KES</option><option>JPY</option><option>USD</option>
          </select>
        </label>
        <label>Rate to KES<input type="number" min="0" step="0.0001" value={rate} onChange={(e) => setRate(e.target.value)} /></label>
        <label>Engine (cc)<input type="number" min="0" value={cc} onChange={(e) => setCc(e.target.value)} placeholder="e.g. 1500" /></label>
        <label>Fuel
          <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="ice">Petrol / Diesel / Hybrid</option>
            <option value="ev">Electric</option>
          </select>
        </label>
      </div>
      <button type="button" onClick={run}>Calculate</button>
      {error && <p className="dc-note">{error}</p>}
      {result && <DutyBreakdownTable r={result} />}
      <p className="dc-note">Estimate only. KRA assesses used vehicles on its CRSP-based valuation, so the final bill may differ. Confirm with your clearing agent.</p>
    </section>
  );
}
