// ===== EDIT RATES HERE (verify against current KRA rules) =====
export const RATES = {
  importDuty: { ice: 0.35, ev: 0.25 },
  excise: { upTo1500: 0.20, above1500: 0.25, ev: 0.10 },
  vat: 0.16,
  idf: 0.025,
  rdl: 0.02,
};

export function calcDuty({ cif, cc, fuel }) {
  const duty = cif * RATES.importDuty[fuel === 'ev' ? 'ev' : 'ice'];
  const exciseRate = fuel === 'ev' ? RATES.excise.ev : cc > 1500 ? RATES.excise.above1500 : RATES.excise.upTo1500;
  const excise = (cif + duty) * exciseRate;
  const vat = (cif + duty + excise) * RATES.vat;
  const idf = cif * RATES.idf;
  const rdl = cif * RATES.rdl;
  const taxes = duty + excise + vat + idf + rdl;
  return { cif, duty, excise, vat, idf, rdl, taxes, landed: cif + taxes, exciseRate };
}

export const fmt = (n) => 'KES ' + Math.round(n).toLocaleString('en-KE');
export const pct = (x) => parseFloat((x * 100).toFixed(2)) + '%';
