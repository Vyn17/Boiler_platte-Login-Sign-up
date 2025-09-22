export type ServiceLevel = 'REG' | 'EXP' | 'ONS';

export function estimateOngkir({
  distanceKm,
  weightKg,
  volumeM3,
  service,
}: {
  distanceKm: number;
  weightKg: number;
  volumeM3: number;
  service: ServiceLevel;
}) {
  const base = 15000; // base fee
  const perKm = service === 'ONS' ? 4500 : service === 'EXP' ? 3000 : 2000;
  const weightRate = 3500; // per kg
  const volumeRate = 50000; // per m3
  const surcharge = service === 'ONS' ? 20000 : service === 'EXP' ? 10000 : 0;

  const cost = base + distanceKm * perKm + weightKg * weightRate + volumeM3 * volumeRate + surcharge;
  return Math.max(Math.round(cost), 10000);
}

export const MOCK_VENDORS = [
  { id: 1, name: 'Nusantara Express', rating: 4.7, capacity: 'FTL/LTL', baseMarkup: 1.05 },
  { id: 2, name: 'Garuda Cargo', rating: 4.5, capacity: 'FTL', baseMarkup: 1.02 },
  { id: 3, name: 'Samudera Logistics', rating: 4.2, capacity: 'LTL', baseMarkup: 0.98 },
];

export function autoAssignVendor(baseCost: number) {
  // naive strategy: pick lowest estimated total considering vendor markup
  const scores = MOCK_VENDORS.map(v => ({ 
    vendor: v, 
    total: Math.round(baseCost * v.baseMarkup) 
  })).sort((a,b) => a.total - b.total);
  return scores[0];
}
