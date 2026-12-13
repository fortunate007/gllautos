import { RATES, fmt, pct } from '../lib/duty';

export default function DutyBreakdownTable({ r }) {
  return (
    <table className="dc-table">
      <tbody>
        <tr><td>CIF value (cost + insurance + freight)</td><td>{fmt(r.cif)}</td></tr>
        <tr><td>Import duty</td><td>{fmt(r.duty)}</td></tr>
        <tr><td>Excise duty ({pct(r.exciseRate)})</td><td>{fmt(r.excise)}</td></tr>
        <tr><td>VAT ({pct(RATES.vat)})</td><td>{fmt(r.vat)}</td></tr>
        <tr><td>IDF ({pct(RATES.idf)})</td><td>{fmt(r.idf)}</td></tr>
        <tr><td>RDL ({pct(RATES.rdl)})</td><td>{fmt(r.rdl)}</td></tr>
        <tr><td>Total taxes</td><td>{fmt(r.taxes)}</td></tr>
        <tr className="total"><td>Estimated landed cost</td><td>{fmt(r.landed)}</td></tr>
      </tbody>
    </table>
  );
}
