/* ALPHA TECHNOLOGIES — seed catalogue.
   Specifications transcribed from the manufacturers' brochures supplied by the client.
   The owner panel (/owner) can add, edit, hide or remove any of these. Prices are never shown. */
(function () {
  const IMG = 'assets/img/products/';
  const B = {
    'AO Smith': { key: 'aosmith', tone: '#3ad6a0', blurb: 'ProPlanet series — 100% RO with Silver Charged Membrane, 8-stage purification and high water recovery.' },
    'KENT': { key: 'kent', tone: '#2f8cff', blurb: 'RO + UV + UF with patented TDS control — wall-mount, under-the-counter, gravity and commercial range.' },
    'Aquaguard': { key: 'aquaguard', tone: '#e2733b', blurb: 'Active Copper + Zinc Booster, stainless-steel tanks and Mineral Guard technology.' },
    'Livpure': { key: 'livpure', tone: '#4b6bff', blurb: 'Bolt series with copper, alkaline and mineral enrichment — home and commercial models.' },
    'Blue Star': { key: 'bluestar', tone: '#38a8ff', blurb: 'Alkaline antioxidant water, Aqua Taste Booster and hot & cold dispensing.' },
    'Havells': { key: 'havells', tone: '#29c4c4', blurb: 'Alkaline range with 8 pH taste enhancer, UV LED and stainless-steel tanks.' },
    'Pureit': { key: 'pureit', tone: '#2d7bff', blurb: 'Revito, Vital and Copper+ series with mineral fortification.' },
    'V-Guard': { key: 'vguard', tone: '#f5b400', blurb: 'Requpro, Rejive, Zenora and Aurina series purifiers.' },
    'Alpha Technologies': { key: 'alpha', tone: '#00d1ff', blurb: 'Our own engineered plants & systems — designed, installed and serviced by our team.' },
    'Universal Spares': { key: 'spares', tone: '#8aa0b8', blurb: 'Filters, membranes, pumps, UV lamps, adapters and fittings for every major brand.' }
  };
  const P = [];
  const add = (o) => P.push(Object.assign({ active: true, featured: false, created: '2026-12-01' }, o));

  /* ---------- AO SMITH (A. O. Smith ProPlanet brochure) ---------- */
  add({ id: 'ao-p7', brand: 'AO Smith', category: 'Water Purifier', name: 'ProPlanet P7 (Hot & Ambient)', tech: 'RO + SCMT', image: IMG + 'ao-p7.webp', featured: true,
    specs: { 'Technology': 'RO + SCMT (Silver Charged Membrane)', 'Filtration stages': '8', 'Storage': 'Up to 10 L (9.2 L + 0.8 L steel hot tank)', 'Dispensing': 'Touch', 'Hot water': 'Yes — 500 W heater', 'Dimensions (H×D×W)': '482 × 369 × 326 mm', 'Flow rate': 'Up to 15 L/hour', 'Water recovery': '> 60%', 'TDS reduction': '≥ 95% (approx.)', 'Suitable TDS': 'Up to 2000 ppm', 'Suitable hardness': 'Up to 500 ppm', 'Input voltage': '150–300 V AC / 50 Hz', 'Power (max)': '60 W', 'Pressure rating': '7–30 psi', 'Mounting': 'Wall / Table', 'Display': 'Digital', 'Warranty': '1 year comprehensive (incl. filters & RO membrane)' },
    features: ['Child-lock on hot water', 'Night Assist light', 'Auto Fill', 'Advance alert for filter change', 'Removable drip tray', 'ART™ MAX advanced recovery', 'MIN-TECH mineraliser', 'ZX Double Protection dual filter'] });
  add({ id: 'ao-p6', brand: 'AO Smith', category: 'Water Purifier', name: 'ProPlanet P6 (Hot & Ambient)', tech: 'RO + SCMT', image: IMG + 'ao-p6.webp',
    specs: { 'Technology': 'RO + SCMT', 'Filtration stages': '8', 'Storage': 'Up to 10 L (9.2 L + 0.8 L steel hot tank)', 'Dispensing': 'Faucet', 'Hot water': 'Yes — 500 W heater', 'Dimensions (H×D×W)': '482 × 369 × 326 mm', 'Flow rate': 'Up to 15 L/hour', 'Water recovery': '> 60%', 'Suitable TDS': 'Up to 2000 ppm', 'Input voltage': '150–300 V AC / 50 Hz', 'Power (max)': '60 W', 'Mounting': 'Wall / Table', 'Warranty': '1 year comprehensive' },
    features: ['Child-lock', 'Night Assist', 'Auto Fill', 'Water level indicator', 'Removable drip tray'] });
  add({ id: 'ao-p4', brand: 'AO Smith', category: 'Water Purifier', name: 'ProPlanet P4 / P3', tech: 'RO + SCMT + Alkaline', image: IMG + 'ao-p4.webp',
    specs: { 'Technology': 'RO + SCMT, Alkaline Min-Tech', 'Filtration stages': '8', 'Storage': '5 L', 'Dispensing': 'Faucet', 'UV LED': '7 mW (P4)', 'Dimensions (H×D×W)': '460 × 267 × 380 mm', 'Flow rate': 'Up to 15 L/hour', 'Water recovery': '> 60%', 'Suitable TDS': 'Up to 2000 ppm', 'Power (max)': '60 W', 'Mounting': 'Wall', 'Display': 'Digital', 'Warranty': '1 year comprehensive' },
    features: ['Alkaline Min-Tech', 'Auto Fill', 'Filter change alert', 'Food-grade storage tank'] });
  add({ id: 'ao-x6plus', brand: 'AO Smith', category: 'Water Purifier', name: 'X6+ RO + MIN-TECH', tech: 'RO + MIN-TECH', image: IMG + 'ao-x6plus.webp',
    specs: { 'Technology': 'RO + MIN-TECH (Alkaline)', 'Filtration stages': '6', 'Storage': '5 L', 'Dimensions (H×D×W)': '460 × 270 × 380 mm', 'Flow rate': '15 L/hour', 'Water recovery': 'Up to 40%', 'Suitable TDS': 'Up to 2000 ppm', 'Power (max)': '48 W', 'Pressure rating': '5–30 psi', 'Mounting': 'Wall', 'Warranty': '1 year comprehensive' },
    features: ['100% RO purified', 'Alkaline Min-Tech', 'Side-stream RO membrane'] });
  add({ id: 'ao-z2pro', brand: 'AO Smith', category: 'Water Purifier', name: 'Z2 Pro Under-the-Counter', tech: 'RO + CFM', image: IMG + 'ao-z2pro.webp', featured: true,
    specs: { 'Technology': 'RO + CFM (Copper Fortified Mineraliser)', 'Filtration stages': '7', 'Storage': '6 L', 'Dispensing': 'Gooseneck faucet', 'Dimensions (H×D×W)': '420 × 410 × 270 mm', 'Flow rate': 'Up to 15 L/hour', 'Water recovery': 'Up to 30%', 'Suitable TDS': 'Up to 2000 ppm', 'Power (max)': '48 W', 'Mounting': 'Under the counter', 'Display': 'Digital', 'Warranty': '1 year comprehensive' },
    features: ['Keeps the kitchen counter clutter-free', 'Copper goodness', 'Tank-full indicator', 'Filter alert'] });

  /* ---------- KENT (KENT RO brochure) ---------- */
  add({ id: 'kent-grandplus', brand: 'KENT', category: 'Water Purifier', name: 'KENT Grand+', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-grandplus.webp', featured: true,
    specs: { 'Technology': 'RO + UV + UF + TDS Control + UV in tank', 'Purification capacity': '20 L/hour', 'Storage': '9 L', 'Mounting': 'Wall mountable', 'Minerals': 'Retains essential minerals (TDS control)' },
    features: ['UV disinfection in storage tank', 'Zero water wastage technology', 'Filter change & UV fail alarm'] });
  add({ id: 'kent-pearl', brand: 'KENT', category: 'Water Purifier', name: 'KENT Pearl', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-pearl.webp',
    specs: { 'Technology': 'RO + UV + UF + TDS Control', 'Purification capacity': '20 L/hour', 'Storage': '8 L (detachable tank)', 'Mounting': 'Wall mountable / table top' },
    features: ['Detachable transparent storage tank', 'Easy to clean', 'Computer-controlled operation'] });
  add({ id: 'kent-superstar', brand: 'KENT', category: 'Water Purifier', name: 'KENT Super Star', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-superstar.webp',
    specs: { 'Technology': 'RO + UV + UF + TDS Control', 'Purification capacity': '15 L/hour', 'Storage': '8 L', 'Mounting': 'Wall mountable' }, features: ['Multiple purification', 'Retains essential minerals'] });
  add({ id: 'kent-aceextra', brand: 'KENT', category: 'Water Purifier', name: 'KENT Ace Extra (Alkaline)', tech: 'RO + UV + UF + Alkaline', image: IMG + 'kent-aceextra.webp',
    specs: { 'Technology': 'RO + UV + UF + Alkaline + TDS Control + UV in tank', 'Purification capacity': '20 L/hour', 'Storage': '8 L', 'Mounting': 'Wall mountable' }, features: ['Alkaline water', 'UV LED disinfection in tank', 'Zero water wastage'] });
  add({ id: 'kent-supremeextra', brand: 'KENT', category: 'Water Purifier', name: 'KENT Supreme Extra (Alkaline)', tech: 'RO + UV + UF + Alkaline', image: IMG + 'kent-supremeextra.webp',
    specs: { 'Technology': 'RO + UV + UF + Alkaline + TDS Control + UV in tank', 'Purification capacity': '20 L/hour', 'Storage': '8 L', 'Mounting': 'Wall mountable' }, features: ['Alkaline water', 'UV disinfection in storage tank'] });
  add({ id: 'kent-excellplus', brand: 'KENT', category: 'Water Purifier', name: 'KENT Excell+ Under-the-Counter', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-excellplus.webp',
    specs: { 'Technology': 'RO + UV + UF + TDS Control (Mineral RO™)', 'Purification capacity': '15 L/hour', 'Storage': '7 L (optional tank)', 'Mounting': 'Under the counter' }, features: ['Hidden installation under the sink', 'Dedicated faucet'] });
  add({ id: 'kent-sterlingplus', brand: 'KENT', category: 'Water Purifier', name: 'KENT Sterling+ Under-the-Counter', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-sterlingplus.webp',
    specs: { 'Technology': 'RO + UV + UF + TDS Control', 'Purification capacity': '20 L/hour', 'Storage': '6 L', 'Mounting': 'Under the counter' }, features: ['Space-saving', 'Mineral RO technology'] });
  add({ id: 'kent-ultrastar', brand: 'KENT', category: 'Water Purifier', name: 'KENT Ultra Star (UV)', tech: 'UV + UF', image: IMG + 'kent-ultrastar.webp',
    specs: { 'Technology': 'UV + UF + UV in tank', 'Purification capacity': '60 L/hour', 'Storage': '7 L', 'Recommended for': 'Low-TDS municipal water (up to ~100 mg/L)', 'Mounting': 'Wall mountable' }, features: ['Next-Gen UV LED in tank', 'Filter change & UV fail alarm'] });
  add({ id: 'kent-goldplus', brand: 'KENT', category: 'Water Purifier', name: 'KENT Gold+ Gravity', tech: 'UF (Non-electric)', image: IMG + 'kent-goldplus.webp',
    specs: { 'Technology': 'UF (gravity, non-electric)', 'Storage': '20 L', 'Power': 'Not required', 'Recommended for': 'Low-TDS municipal water' }, features: ['Works without electricity', 'Transparent storage'] });
  add({ id: 'kent-fountain', brand: 'KENT', category: 'Commercial Purifier', name: 'KENT Water Fountain', tech: 'RO + UF + TDS Control', image: IMG + 'kent-fountain.webp',
    specs: { 'Type': 'Chiller-cum-inbuilt RO water purifier', 'Technology': 'RO + UF + TDS Control', 'Purification capacity': '40 L/hour', 'Storage': '7 L', 'Ideal for': 'Offices, schools, public places' }, features: ['Chilled drinking water', 'Plastic-free workplace'] });
  add({ id: 'kent-elite2plus', brand: 'KENT', category: 'Commercial Purifier', name: 'KENT Elite 2+ Commercial RO', tech: 'RO + UV + UF + TDS Control', image: IMG + 'kent-elite2plus.webp',
    specs: { 'Technology': 'RO + UV + UF + TDS Control', 'Purification capacity': '100 L/hour', 'Type': 'Commercial RO water purifier', 'Ideal for': 'Offices, restaurants, institutions' }, features: ['Online purification', 'Connects to water coolers'] });

  /* ---------- AQUAGUARD (Eureka Forbes brochure; dimensions W×D×H) ---------- */
  const aqF = ['Patented Active Copper with Zinc Booster™', 'Patented Mineral Guard™', 'Taste Adjuster'];
  add({ id: 'aq-eden', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Eden', tech: 'RO + UV + TA + SS', image: IMG + 'aq-eden.webp', featured: true,
    specs: { 'Technology': 'RO + UV + TA + Stainless-steel tank', 'Variants': 'RO+UV+TA+SS (TDS up to 2000 ppm) · UV+SS (municipal, TDS up to 200 ppm)', 'Dimensions (W×D×H)': '350 × 275 × 530 mm', 'Tank': 'Stainless steel — lifetime warranty' }, features: aqF.concat(['In-built tray', 'DIY self-replaceable cartridges']) });
  add({ id: 'aq-blaze', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Blaze Slim (Hot)', tech: 'RO + UV + TA + HOT + SS', image: IMG + 'aq-blaze.webp',
    specs: { 'Technology': 'RO + UV + TA + HOT + SS', 'Variants': 'RO+UV+TA+HOT+SS · UV+UF+HOT', 'Dimensions (W×D×H)': '330 × 350 × 490 mm', 'Hot water': 'At the push of a button', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['Hot & ambient water', 'Works even at zero water pressure']) });
  add({ id: 'aq-superio', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Superio', tech: 'RO + UV + TA + SS', image: IMG + 'aq-superio.webp',
    specs: { 'Technology': 'RO + UV + TA + SS', 'Variants': 'RO+UV+TA+SS · UV+UF+SS', 'Dimensions (W×D×H)': '320 × 290 × 480 mm', 'UV': 'UV e-boiling™', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['Stainless steel tank with lifetime warranty', 'Works even at zero water pressure']) });
  add({ id: 'aq-premier', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Premier', tech: 'RO + UV + TA', image: IMG + 'aq-premier.webp',
    specs: { 'Technology': 'RO + UV + TA', 'Variants': 'RO+UV+TA · UV+UF', 'Dimensions (W×D×H)': '320 × 275 × 476 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['UV e-boiling™', 'Works even at zero water pressure']) });
  add({ id: 'aq-superb', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Superb', tech: 'RO + UV + TA + SS', image: IMG + 'aq-superb.webp',
    specs: { 'Technology': 'RO + UV + TA + SS', 'Dimensions (W×D×H)': '325 × 260 × 475 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['Stainless steel tank with lifetime warranty']) });
  add({ id: 'aq-enhance', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Enhance NXT', tech: 'RO + UV + TA', image: IMG + 'aq-enhance.webp',
    specs: { 'Technology': 'RO + UV + TA', 'Dimensions (W×D×H)': '316 × 251 × 462 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['UV e-boiling™', 'Works even at zero water pressure']) });
  add({ id: 'aq-astor', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Astor Alkaline', tech: 'RO + UV + TA + Alkaline', image: IMG + 'aq-astor.webp',
    specs: { 'Technology': 'RO + UV + TA + Alkaline Boost', 'Dimensions (W×D×H)': '320 × 278 × 476 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: ['Alkaline Boost technology raises pH', 'RO membrane', 'UV e-boiling™', 'Taste Adjuster', 'Smart LED indicator'] });
  add({ id: 'aq-neo', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Neo', tech: 'RO + UV + TA + MC', image: IMG + 'aq-neo.webp',
    specs: { 'Technology': 'RO + UV-C + TA + Mineral Charge', 'Dimensions (W×D×H)': '320 × 275 × 476 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: ['Mineral Charge technology', 'UV-C purification', 'Smart LED indication'] });
  add({ id: 'aq-designo', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard Designo UTC', tech: 'RO + UV + TA', image: IMG + 'aq-designo.webp',
    specs: { 'Technology': 'RO + UV + TA', 'Installation': 'Under the counter', 'Dimensions (W×D×H)': '275 × 285 × 195 mm', 'Suitable TDS': 'Up to 2000 ppm' }, features: aqF.concat(['UV e-boiling™']) });
  add({ id: 'aq-utcbooster', brand: 'Aquaguard', category: 'Water Purifier', name: 'Aquaguard UTC UV Booster', tech: 'UV', image: IMG + 'aq-utcbooster.webp',
    specs: { 'Technology': 'UV (with Copper + Zinc booster)', 'Installation': 'Under the counter', 'Dimensions (W×D×H)': '275 × 285 × 195 mm', 'Suitable TDS': 'Municipal water up to 200 ppm' }, features: ['Compact design', 'UV e-boiling™', 'Active Copper with Zinc Booster™'] });

  /* ---------- LIVPURE (Livpure Smart brochure) ---------- */
  add({ id: 'lp-boltcopper', brand: 'Livpure', category: 'Water Purifier', name: 'Livpure Bolt Copper', tech: 'RO + UV + Mineraliser + Copper', image: IMG + 'lp-boltcopper.webp',
    specs: { 'Technology': 'RO + UV + Mineraliser + Copper', 'Filtration stages': '6', 'Storage': '7 L', 'UV': 'In-tank UV sterilisation', 'Mounting': 'Wall mount option' }, features: ['Tank-full & fault indication', 'Smart app support'] });
  add({ id: 'lp-boltmin', brand: 'Livpure', category: 'Water Purifier', name: 'Livpure Bolt Mineralizer', tech: 'RO + UV + Mineraliser', image: IMG + 'lp-boltmin.webp',
    specs: { 'Technology': 'RO + UV + Mineraliser', 'Filtration stages': '6', 'Storage': '7 L', 'UV': 'In-tank UV sterilisation', 'Mounting': 'Wall mount option' }, features: ['Tank-full & fault indication'] });
  add({ id: 'lp-spring', brand: 'Livpure', category: 'Commercial Purifier', name: 'Livpure Spring W1 Pro', tech: 'RO + UV + Min + Copper + Alkaline', image: IMG + 'lp-spring.webp',
    specs: { 'Technology': 'RO + UV + Mineraliser + Copper + Alkaline', 'Filtration stages': '10', 'Storage': '15 L', 'Dispensing': '3 water temperatures', 'Use': 'Commercial' }, features: ['Alkaline water with copper & minerals', 'Floor-standing dispenser'] });
  add({ id: 'lp-i50', brand: 'Livpure', category: 'Commercial Purifier', name: 'Livpure i50 Commercial RO', tech: 'RO + UV', image: IMG + 'lp-i50.webp',
    specs: { 'Technology': 'RO + UV', 'Filtration stages': '7', 'Capacity': 'Up to 50 L/hour', 'Suitable TDS': 'Up to 2000 ppm', 'UV': 'In-tank UV sterilisation', 'Use': 'Commercial' }, features: ['Skid-mounted', 'Ideal for offices & small kitchens'] });

  /* ---------- BLUE STAR (dimensions in inches W×D×H) ---------- */
  add({ id: 'bs-stella', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Stella (Hot & Cold)', tech: 'RO + UV', image: IMG + 'bs-stella.webp', featured: true,
    specs: { 'Technology': 'RO + UV, hot & cold', 'Storage': '8.2 L', 'Water': 'Hot, cold and ambient', 'Dimensions (W×D×H)': '11.4 × 19.6 × 18.7 in', 'Dispensing': 'Electronic button / touch sensors' }, features: ['Alkaline antioxidant water (with added minerals)', 'Double-layered RO+UV protection', 'Separate hot water faucet', 'Taste enhancer'] });
  add({ id: 'bs-regalia', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Regalia', tech: 'RO + UV + UF', image: IMG + 'bs-regalia.webp',
    specs: { 'Technology': 'RO + UV + UF', 'Storage': '8 L', 'Display': 'TFT digital display with date & time', 'Dimensions (W×D×H)': '14.52 × 10.43 × 19.1 in' }, features: ['Alkaline antioxidant water', 'Purity Scan System', 'Smart Dispense', 'IntelliQ alerts'] });
  add({ id: 'bs-imperia', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Imperia', tech: 'RO + UV + UF + Mineraliser', image: IMG + 'bs-imperia.webp',
    specs: { 'Technology': 'RO + UV + UF with Mineraliser / Alkaline', 'Storage': '9.2 L', 'Dimensions (W×D×H)': '14.2 × 9.2 × 18.7 in' }, features: ['Aqua Mineral Infuser', 'Aqua Taste Booster', 'Anti-scalant dosing system', 'Filter change alert'] });
  add({ id: 'bs-iconia', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Iconia', tech: 'RO + UV + UF + Mineraliser', image: IMG + 'bs-iconia.webp',
    specs: { 'Technology': 'RO + UV / RO + UV + UF with Mineraliser', 'Filtration stages': '7', 'Storage': '7 L', 'Mounting': 'Counter top / wall mount', 'Dimensions (W×D×H)': '13.5 × 7.9 × 17.8 in' }, features: ['Copper-impregnated activated carbon', 'Aqua Taste Booster', 'Tank-full indicator'] });
  add({ id: 'bs-opulus', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Opulus', tech: 'RO + UV + UF + Mineraliser', image: IMG + 'bs-opulus.webp',
    specs: { 'Technology': 'RO + UV + UF with Mineraliser / Alkaline', 'Filtration stages': '7', 'Storage': '8 L', 'Dimensions (W×D×H)': '14.21 × 9.9 × 18.81 in' }, features: ['Aqua Mineral Infuser', 'Copper-impregnated activated carbon', 'Tank-full indicator'] });
  add({ id: 'bs-aristo', brand: 'Blue Star', category: 'Water Purifier', name: 'Blue Star Aristo', tech: 'RO + UV + UF', image: IMG + 'bs-aristo.webp',
    specs: { 'Technology': 'RO + UF / RO + UV / RO + UV + UF', 'Filtration stages': '7', 'Storage': '7 L', 'Dimensions (W×D×H)': '13.46 × 8.1 × 17.71 in' }, features: ['Aqua Taste Booster', 'UV fail alert', 'High purification capacity'] });
  add({ id: 'bs-magnus', brand: 'Blue Star', category: 'Commercial Purifier', name: 'Blue Star Magnus RO+UF', tech: 'RO + UF', image: IMG + 'bs-magnus.webp',
    specs: { 'Technology': 'RO + UF (double layered)', 'Capacity': '25 / 50 L/hour', 'Filtration stages': '6', 'Recovery': 'Up to 50% superior water recovery', 'Installation': 'Wall mount or floor standing', 'Use': 'Commercial' }, features: ['Multiple advanced TFC membranes', 'High capacity 17-inch filters'] });

  /* ---------- HAVELLS (alkaline leaflet; product dimensions L×W×H) ---------- */
  add({ id: 'hv-graciamax', brand: 'Havells', category: 'Water Purifier', name: 'Havells Gracia Alkaline Max (Hot, Warm & Ambient)', tech: 'RO + UV LED + Alkaline', image: IMG + 'hv-graciamax.webp', featured: true,
    specs: { 'Technology': '100% RO + UV LED, Alkaline (8 pH*)', 'Stages': '10', 'Storage': '≈ 7.6 L (6.8 L ambient + 800 ml hot)', 'Tank': 'Stainless steel — 10-year warranty', 'Dimensions (L×W×H)': '35.4 × 28.4 × 50 cm', 'Electrical protection': '170–330 V', 'Installation': 'Table top & wall mounting', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Three dispensing options — 80 °C hot, 45 °C warm, normal', 'Child-lock on hot water', 'Smart touch, zero splash', 'Magnetised revitaliser', 'i-protect purification monitoring'] });
  add({ id: 'hv-gracia', brand: 'Havells', category: 'Water Purifier', name: 'Havells Gracia Alkaline', tech: 'RO + UV LED + Alkaline', image: IMG + 'hv-gracia.webp',
    specs: { 'Technology': '100% RO + UV LED, Alkaline', 'Stages': '10', 'Tank': 'Stainless steel — 10-year warranty', 'Tank sterilisation': '24×7 UVC LED', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Smart touch dispensing', 'i-protect monitoring'] });
  add({ id: 'hv-delite', brand: 'Havells', category: 'Water Purifier', name: "Havells Delite Kop'ere Alkaline HR", tech: 'RO + UV LED + Alkaline + Copper', image: IMG + 'hv-delite.webp',
    specs: { 'Technology': '100% RO + UV LED, Alkaline, Copper', 'Stages': '9', 'Storage': '6.5 L stainless steel (10-year warranty)', 'Recovery': 'High-recovery RO — up to 50%', 'Electrical protection': '170–330 V' }, features: ['BIS approved, free TDS meter inside box', 'One-touch zero-splash dispensing'] });
  add({ id: 'hv-mirak', brand: 'Havells', category: 'Water Purifier', name: 'Havells Mirak Alkaline', tech: 'RO + UV + Alkaline', image: IMG + 'hv-mirak.webp',
    specs: { 'Technology': '100% RO & UV, Alkaline', 'Stages': '8', 'Storage': '6 L', 'Dimensions (L×W×H)': '24.1 × 36.1 × 48.4 cm', 'Installation': 'Table top & wall mounting', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Flow-control faucet', 'Smart alerts — power, tank full, UV health', 'BIS approved'] });
  add({ id: 'hv-maxalk', brand: 'Havells', category: 'Water Purifier', name: 'Havells Max Alkaline', tech: 'RO + UV + Alkaline', image: IMG + 'hv-maxalk.webp',
    specs: { 'Technology': '100% RO & UV, Alkaline', 'Storage': '7 L transparent removable tank', 'Dimensions (L×W×H)': '38.2 × 27.3 × 49 cm', 'Mounting': '3-way — corner, wall & table top', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Brass quarter-turn faucet', 'Smart alerts', 'BIS approved'] });
  add({ id: 'hv-albus', brand: 'Havells', category: 'Water Purifier', name: "Havells Albus Kop'ere Alkaline", tech: 'RO + UV + Alkaline + Copper', image: IMG + 'hv-albus.webp',
    specs: { 'Technology': '100% RO & UV, Alkaline, Copper', 'Stages': '9', 'Storage': '6 L', 'Display': 'LED display', 'Dimensions (L×W×H)': '36.1 × 24.1 × 48.4 cm', 'Installation': 'Table top & wall', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Smart touch zero-splash', 'Filter-life alert'] });
  add({ id: 'hv-loop', brand: 'Havells', category: 'Water Purifier', name: 'Havells Loop Alkaline', tech: 'RO + UV + Alkaline', image: IMG + 'hv-loop.webp',
    specs: { 'Technology': '100% RO & UV, Alkaline', 'Stages': '8', 'Storage': '6 L', 'Installation': 'Corner & wall mounting', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Unique round design', 'Flow-control faucet'] });
  add({ id: 'hv-maxutc', brand: 'Havells', category: 'Water Purifier', name: 'Havells Max UTC Alkaline', tech: 'RO + UV + Alkaline', image: IMG + 'hv-maxutc.webp',
    specs: { 'Technology': '100% RO + UV, Alkaline, Zinc + Copper', 'Stages': '10', 'Storage': 'In-built 7 L steel tank', 'Installation': 'Under the sink (floor)', 'Dimensions (L×W×H)': '43.9 × 28.6 × 40 cm', 'Suitable TDS': 'Up to 2000 mg/L' }, features: ['Brass tap with zero splash', 'Magnetised revitaliser'] });

  /* ---------- PUREIT ---------- */
  add({ id: 'pu-revitoprime', brand: 'Pureit', category: 'Water Purifier', name: 'Pureit Revito Prime Mineral', tech: 'RO + MF + UV', image: IMG + 'pu-revitoprime.webp', specs: { 'Technology': 'RO + MF + UV, mineral', 'Feature': 'DURAViva™ technology' }, features: ['Mineral fortification'] });
  add({ id: 'pu-revitomax', brand: 'Pureit', category: 'Water Purifier', name: 'Pureit Revito Max', tech: 'RO + MF + UV', image: IMG + 'pu-revitomax.webp', specs: { 'Technology': 'RO + MF + UV', 'Storage': '9 L', 'Feature': 'DURAViva™ technology' }, features: [] });
  add({ id: 'pu-vitalmax', brand: 'Pureit', category: 'Water Purifier', name: 'Pureit Vital Max', tech: 'RO + UV + MP', image: IMG + 'pu-vitalmax.webp', specs: { 'Technology': 'RO + UV + MP', 'Storage': '7 L', 'Feature': 'FiltraPower technology' }, features: [] });
  add({ id: 'pu-coppereco', brand: 'Pureit', category: 'Water Purifier', name: 'Pureit Copper+ Eco Mineral', tech: 'RO + UV + MF + Copper', image: IMG + 'pu-coppereco.webp', specs: { 'Technology': 'RO + UV + MF, copper', 'Storage': '8 L' }, features: ['Copper infusion'] });

  /* ---------- V-GUARD ---------- */
  [['vg-requpromax', 'V-Guard Requpro Max', 'RO + UV'], ['vg-rejive2x', 'V-Guard Rejive 2X', 'RO + UV'], ['vg-rejive', 'V-Guard Rejive', 'RO + UV'], ['vg-zenora', 'V-Guard Zenora', 'RO + UV'], ['vg-aurina2x', 'V-Guard Aurina 2X', 'RO + UV'], ['vg-rejiveuvuf', 'V-Guard Rejive UV+UF', 'UV + UF']].forEach(([id, n, t]) =>
    add({ id, brand: 'V-Guard', category: 'Water Purifier', name: n, tech: t, image: IMG + id + '.webp', specs: { 'Series': n.replace('V-Guard ', '') + ' series', 'Technology': t + ' (variant-dependent — confirm with our expert)' }, features: ['Installation & service by Alpha Technologies'] }));

  /* ---------- ALPHA TECHNOLOGIES — plants & systems (configured per site) ---------- */
  add({ id: 'at-roplant', brand: 'Alpha Technologies', category: 'RO Plant', name: 'Commercial & Industrial RO Plant', tech: 'Pre-treatment + RO + UV', image: IMG + 'cat-roplant.webp', featured: true,
    specs: { 'Capacity range': '100 LPH – 5,000 LPH (custom)', 'Pre-treatment': 'Multi-grade sand filter + activated carbon filter + antiscalant dosing', 'Membranes': '4040 / 8040 TFC in FRP / SS pressure tubes', 'High-pressure pump': 'SS multistage pump', 'Post-treatment': 'UV sterilisation, optional mineral dosing', 'Skid': 'SS 304 or powder-coated MS', 'Controls': 'Panel with TDS display, auto shut-off, pressure gauges', 'Ideal for': 'Apartments, hotels, hospitals, factories, schools' },
    features: ['Free raw-water test before design', 'Installation & commissioning', 'Annual maintenance contracts'], note: 'Final specification is designed after testing your raw water.' });
  add({ id: 'at-dmplant', brand: 'Alpha Technologies', category: 'DM Plant', name: 'DM (De-Mineralisation) Plant', tech: 'Cation + Anion Ion Exchange', image: IMG + 'cat-dmplant.webp',
    specs: { 'Configuration': 'Twin-bed (cation + anion), optional mixed bed', 'Vessels': 'FRP / MSRL pressure vessels', 'Outlet quality': 'Conductivity monitored on panel', 'Regeneration': 'Acid & alkali regeneration with multiport valves', 'Ideal for': 'Labs, battery water, boilers, pharma & process water' },
    features: ['Conductivity meter', 'Regeneration training'], note: 'Capacity and resin volume are sized to your water analysis.' });
  add({ id: 'at-softener', brand: 'Alpha Technologies', category: 'Water Softener', name: 'Automatic Water Softener', tech: 'Ion-Exchange Softening', image: IMG + 'cat-softener.webp', featured: true,
    specs: { 'Type': 'Automatic / manual regeneration', 'Vessel': 'FRP pressure vessel with food-grade resin', 'Brine tank': 'Included with salt storage', 'Ranges': 'Bathroom, whole-house, apartment & industrial', 'Benefits': 'Stops scaling on taps, geysers, tiles; softer skin & hair' },
    features: ['Digital control valve', 'Site survey for right capacity'] });
  add({ id: 'at-levelcontroller', brand: 'Alpha Technologies', category: 'Water Level Sensor', name: 'Automatic Water Level Controller', tech: 'Sensor-based pump automation', image: IMG + 'cat-levelcontroller.webp',
    specs: { 'Function': 'Auto ON/OFF of motor on tank level', 'Sensors': 'Stainless-steel probes / float switches', 'Indicators': 'LED tank level display, dry-run protection', 'Ideal for': 'Overhead & sump tanks — homes, apartments, commercial' },
    features: ['Prevents overflow & dry running', 'Saves water & electricity'] });
  add({ id: 'at-heatpump', brand: 'Alpha Technologies', category: 'Heat Pump', name: 'Heat Pump Water Heater', tech: 'Air-source heat pump', image: IMG + 'cat-heatpump.webp',
    specs: { 'Type': 'Air-source heat pump with insulated SS storage tank', 'Efficiency': 'Uses far less electricity than resistive geysers', 'Applications': 'Homes, apartments, hotels, hostels, hospitals', 'Capacity': 'Sized to your hot-water demand' },
    features: ['Installation & AMC', 'Works with solar / backup heater'] });

  /* ---------- SPARE PARTS ---------- */
  const ALL = ['AO Smith', 'KENT', 'Aquaguard', 'Livpure', 'Blue Star', 'Havells', 'Pureit', 'V-Guard'];
  const sp = (id, name, img, specs, features, compat) => add({ id, brand: 'Universal Spares', category: 'Spare Part', name, tech: 'Spare part', image: IMG + img, specs, features });
  sp('sp-romembrane', 'RO Membrane (Concealed / Standard)', 'sp-concealed.webp', { 'Type': 'TFC reverse-osmosis membrane', 'Capacity': '75 / 80 / 100 GPD', 'High-TDS options': 'Available for borewell water', 'Change interval': 'Typically 2–3 years (depends on water)' }, ['Restores purification & taste', 'Fitted and tested by our technician']);
  sp('sp-kitbox', 'Filter Kit (Sediment + Carbon + Mineral)', 'sp-kitbox.webp', { 'Contents': 'Sediment, pre-carbon / post-carbon and mineral cartridges', 'Size': '10-inch inline', 'Fitting': 'Push-fit / threaded', 'Change interval': 'Every 6–12 months' }, ['Complete annual service kit']);
  sp('sp-postcarbon', 'Post Carbon Filter', 'sp-postcarbon.webp', { 'Media': 'Coconut-shell activated carbon', 'Size': '8 / 10 / 12 inch', 'Fitting': 'Push-type or thread-type' }, ['Removes odour & improves taste']);
  sp('sp-alkaline', 'Alkaline / Mineral Cartridge', 'sp-alkaline.webp', { 'Type': 'Inline alkaline mineral filter', 'Size': '4 inch', 'Rated life': 'Up to ~2,500 litres', 'Function': 'Adds minerals & raises pH' }, ['pH test bottle supplied']);
  sp('sp-pump', 'RO Booster Pump 100 GPD', 'sp-pump.webp', { 'Voltage': '24 V DC', 'Current': '1.2 A', 'Inlet pressure': '20 psi', 'Working pressure': '70 psi', 'Working flow': '≈ 1500 ml/min' }, ['Diaphragm pump for domestic RO']);
  sp('sp-uvlamp', 'UV Lamp & UV Chamber', 'sp-uvlamp.webp', { 'Type': 'Germicidal UV lamp with SS chamber', 'Sizes': '11 W / 16 W (model-specific)', 'Change interval': 'Yearly' }, ['UV fail check during service']);
  sp('sp-smps', 'SMPS Power Adapter', 'sp-smps.webp', { 'Output': '24 V / 36 V DC (model-specific)', 'Input': '100–300 V AC' }, ['Protects pump & electronics']);
  sp('sp-solenoid', 'Solenoid Valve (SV)', 'sp-solenoid.webp', { 'Voltage': '24 V DC', 'Fitting': '1/4" push-fit' }, ['Stops flow when tank is full']);
  sp('sp-faucet', 'Gooseneck Faucet / Tap', 'sp-faucet.webp', { 'Material': 'Chrome-finish', 'Use': 'Under-the-counter purifiers & replacements' }, []);
  sp('sp-cabinet', 'Purifier Cabinet (ABS)', 'sp-cabinet.webp', { 'Material': '100% food-grade ABS', 'Storage': '9 L tank', 'Mounting': 'Table top / wall', 'Colours': 'Matt grey, matt black, white, silver, pink, gold, blue' }, ['For assembled RO systems']);

  /* ---------- testimonials (replace samples from /owner) ---------- */
  const T = []; // reviews come from real customers via the website review form
  window.ALPHA_SEED = { brands: B, products: P, testimonials: T, version: 4 };
})();
