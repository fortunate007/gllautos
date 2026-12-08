export const COUNTRIES = [
  { code: 'JP', name: 'Japan', main: true, text: 'Our main source. Toyota, Nissan, Mazda, Subaru, Honda and more, including hybrids, SUVs, pickups and vans.' },
  { code: 'GB', name: 'United Kingdom', text: 'Right-hand-drive premium and European cars such as Land Rover, BMW, Mercedes-Benz and Audi.' },
  { code: 'TH', name: 'Thailand', text: 'Pickups and SUVs, including Toyota Hilux, Isuzu D-Max and Mitsubishi.' },
  { code: 'AE', name: 'UAE (Dubai)', text: 'Well-equipped SUVs and luxury cars, from Land Cruisers to premium sedans.' },
  { code: 'SG', name: 'Singapore', text: 'Carefully maintained cars, often with a full service history.' },
  { code: 'ZA', name: 'South Africa', text: 'Right-hand-drive European and local models, including Volkswagen and Ford.' },
  { code: 'CN', name: 'China', text: 'Trucks, machinery and commercial vehicles such as Howo.' },
];
export const COUNTRY_OPTIONS = [...COUNTRIES.map((c) => c.name), 'Other'];
export const STEPS = [
  ['Choose your car', 'Tell us the model, year and budget. We search Japan first, and the UK, Thailand, the UAE and other markets when they suit you better.'],
  ['Inspect and buy', 'We check the car’s condition and history before you commit.'],
  ['Ship to Kenya', 'We handle export paperwork, shipping and insurance.'],
  ['Clear and drive', 'Customs clearance, registration and handover, all done for you.'],
];
