// Which listing types count as Local Stock (show deposit + installments)
export const LOCAL_TYPES = ['in_stock'];
// Which listing types are imports (show CIF + duty breakdown)
export const IMPORT_TYPES = ['direct_import', 'foreign_used'];

// ===== EDIT THESE: automatic amounts used when a car has no manual values =====
export const DEFAULT_DEPOSIT_PCT = 0.2;  // 20% of the price
export const DEFAULT_MONTHS = 12;        // number of monthly payments

export function financing(car) {
  if (!car || !LOCAL_TYPES.includes(car.type) || car.status === 'sold') return null;
  const price = Number(car.price) || 0;
  if (price <= 0) return null;
  const months = Number(car.installment_months) > 0 ? Number(car.installment_months) : DEFAULT_MONTHS;
  const deposit = Number(car.deposit) > 0 ? Number(car.deposit) : Math.round((price * DEFAULT_DEPOSIT_PCT) / 1000) * 1000;
  const monthly = Number(car.monthly_installment) > 0
    ? Number(car.monthly_installment)
    : Math.ceil(Math.max(price - deposit, 0) / months / 100) * 100;
  return { price, deposit, monthly, months };
}
