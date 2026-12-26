export interface StoryScene {
  id: string;
  number: string;
  chapter: string;
  title: string;
  accentWord: string;
  eyebrow: string;
  body: string;
  fact: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  alt: string;
  mood: 'obsidian' | 'grove' | 'sun' | 'ember' | 'stone' | 'silk' | 'gold';
  hasParticles?: 'dust' | 'ember' | 'droplets';
}

export interface FactoryStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  temperature: string;
  craftNote: string;
  description: string;
  fact: string;
  image: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Dark' | 'Milk' | 'Caramel' | 'Single Origin';
  note: string;
  description: string;
  price: number;
  weight: string;
  cocoaPercent: number;
  origin: string;
  tastingNotes: string[];
  tag: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface ChocolateBase {
  id: 'dark' | 'milk' | 'white';
  label: string;
  subtitle: string;
  defaultCocoa: number;
  minCocoa: number;
  maxCocoa: number;
  step: number;
  basePrice: number;
  color: string;
  swatchGradient: string;
  roughness: number;
  clearcoat: number;
}

export interface ChocolateAddition {
  id: string;
  label: string;
  type: 'nut' | 'topping';
  price: number;
  color: string;
  note: string;
}

export const STORY_SCENES: StoryScene[] = [
  {
    id: 'scene-origin',
    number: '01',
    chapter: 'THE BEGINNING',
    title: 'Born in',
    accentWord: 'shadow.',
    eyebrow: 'SCENE 01 — THE BEGINNING',
    body: 'Before silk, snap, or aroma, there is a single heirloom cacao bean. Sheltered inside thick tropical pods near the equator, it holds over 600 delicate flavour compounds waiting to be awakened.',
    fact: 'Botanical name Theobroma cacao literally translates to "Food of the Gods."',
    metricLabel: 'FLAVOUR COMPOUNDS',
    metricValue: '600+',
    image: '/images/scene-01-origin.jpg',
    alt: 'Single roasted cacao bean floating in dark obsidian light',
    mood: 'obsidian',
    hasParticles: 'dust',
  },
  {
    id: 'scene-harvest',
    number: '02',
    chapter: 'COCOA HARVESTING',
    title: 'Chosen by',
    accentWord: 'hand.',
    eyebrow: 'SCENE 02 — COCOA HARVESTING',
    body: 'High-altitude farmers walk each misty grove at dawn, judging ripeness purely by the shift from emerald to amber-crimson. Every pod is cut delicately so the trunk can bloom again next season.',
    fact: 'Each cacao pod contains roughly 30 to 45 beans cradled in sweet champagne-cream pulp.',
    metricLabel: 'BEANS PER POD',
    metricValue: '30–45',
    image: '/images/scene-02-harvest.jpg',
    alt: 'Ripe crimson and amber cacao pods growing on a mossy tree trunk',
    mood: 'grove',
    hasParticles: 'dust',
  },
  {
    id: 'scene-fermentation',
    number: '03',
    chapter: 'FERMENTATION & DRYING',
    title: 'Patience shapes',
    accentWord: 'depth.',
    eyebrow: 'SCENE 03 — FERMENTATION AND DRYING',
    body: 'Nestled beneath wild banana leaves, natural yeasts gently transform sharp bitterness into wine-like complexity. Afterward, beans spread across dark teak trays to drink warm equatorial sunlight.',
    fact: 'Without fermentation, raw cacao beans taste intensely astringent and bear almost no chocolate aroma.',
    metricLabel: 'SLOW REST',
    metricValue: '6–12 DAYS',
    image: '/images/scene-03-fermentation.jpg',
    alt: 'Cocoa beans drying on warm weathered teakwood trays',
    mood: 'sun',
  },
  {
    id: 'scene-roasting',
    number: '04',
    chapter: 'ROASTING',
    title: 'Awakened by',
    accentWord: 'flame.',
    eyebrow: 'SCENE 04 — ROASTING',
    body: 'In small copper-lined batches, radiant heat coaxes toasted hazelnut, dried cherry, warm spice, and caramelized sugar from the heart of every nib. Seconds make the difference between good and sublime.',
    fact: 'Master roasters judge the exact endpoint as much by listening for a subtle pop as by temperature.',
    metricLabel: 'ROAST TEMP',
    metricValue: '124°C',
    image: '/images/scene-04-roasting.jpg',
    alt: 'Roasted cacao beans glowing warmly inside a dark copper roaster drum',
    mood: 'ember',
    hasParticles: 'ember',
  },
  {
    id: 'scene-grinding',
    number: '05',
    chapter: 'GRINDING',
    title: 'Stone turns',
    accentWord: 'to silk.',
    eyebrow: 'SCENE 05 — GRINDING',
    body: 'Winnowed cacao nibs meet heavy dark granite wheels for days without pause. Friction melts natural cocoa butter inside the bean, turning crisp fragments into a midnight river of pure chocolate liquor.',
    fact: 'Fine couverture is refined below 20 microns — smaller than a human tongue can detect as grain.',
    metricLabel: 'PARTICLE FINENESS',
    metricValue: '< 18 μm',
    image: '/images/scene-05-grinding.jpg',
    alt: 'Crushed cacao nibs transforming into dark swirling liquid chocolate on granite',
    mood: 'stone',
    hasParticles: 'droplets',
  },
  {
    id: 'scene-tempering',
    number: '06',
    chapter: 'TEMPERING',
    title: 'Mirror sheen,',
    accentWord: 'perfect snap.',
    eyebrow: 'SCENE 06 — TEMPERING',
    body: 'Melted chocolate glides through a precise thermal dance — warmed, cooled, and lifted again — aligning cocoa butter into Form V crystals. That hidden geometry creates our luminous satin shine.',
    fact: 'Properly tempered chocolate melts precisely at 34°C, just beneath human body temperature.',
    metricLabel: 'CRYSTAL TARGET',
    metricValue: 'FORM V',
    image: '/images/scene-06-tempering.jpg',
    alt: 'Glossy liquid dark chocolate ribbons flowing in warm studio light',
    mood: 'silk',
    hasParticles: 'droplets',
  },
  {
    id: 'scene-masterpiece',
    number: '07',
    chapter: 'THE FINAL MASTERPIECE',
    title: 'Crafted to',
    accentWord: 'be felt.',
    eyebrow: 'SCENE 07 — THE FINAL MASTERPIECE',
    body: 'Poured into bespoke bevelled moulds, chilled slowly to pull free without a trace, and dusted subtly with caramel gold. One quiet snap reveals months of soil, sun, and obsession.',
    fact: 'A single 100g artisan bar demands roughly 85 to 100 carefully selected cacao beans.',
    metricLabel: 'BEANS PER BAR',
    metricValue: '~95',
    image: '/images/scene-07-masterpiece.jpg',
    alt: 'Handcrafted dark chocolate bar on honed obsidian basalt stone with gold shimmer',
    mood: 'gold',
    hasParticles: 'dust',
  },
];

export const FACTORY_STAGES: FactoryStage[] = [
  {
    id: 'harvesting',
    number: '01',
    title: 'Harvesting',
    subtitle: 'Hand-selected equatorial pods',
    duration: '1–2 Days',
    temperature: '27°C Shade',
    craftNote: 'Single-estate Criollo & Nacional lots',
    description:
      'Ripe cacao pods are cut carefully with curved blades to protect the delicate cushion blooms that produce future harvests. Pods are cracked fresh in the orchard within 24 hours.',
    fact: 'Cacao trees grow exclusively within 20 degrees north and south of the equator.',
    image: '/images/scene-02-harvest.jpg',
    alt: 'Cacao pods harvested from mossy trees',
  },
  {
    id: 'fermentation',
    number: '02',
    title: 'Fermentation',
    subtitle: 'Wild yeasts build complexity',
    duration: '5–7 Days',
    temperature: '45–50°C Core',
    craftNote: 'Turned manually every 48 hours',
    description:
      'Beans sit inside cedar boxes blanketed by fresh banana leaves. Natural fermentation liquefies the sweet pulp and sparks chemical precursors responsible for floral, berry, and nutty aromatics.',
    fact: 'During peak fermentation, cacao boxes heat themselves up naturally by nearly 25°C.',
    image: '/images/scene-03-fermentation.jpg',
    alt: 'Fermenting and drying cacao beans on wooden trays',
  },
  {
    id: 'drying',
    number: '03',
    title: 'Sun Drying',
    subtitle: 'Moisture sealed, flavour preserved',
    duration: '6–10 Days',
    temperature: '32–38°C Sun',
    craftNote: 'Raked hourly for even airflow',
    description:
      'Slow solar drying reduces moisture from 60% down to a crisp 7%. Gentle warmth locks volatile fruit esters inside the shell while preventing bitterness or mold.',
    fact: 'Experienced growers gently snap a dried bean between thumb and forefinger to judge readiness.',
    image: '/images/scene-01-origin.jpg',
    alt: 'Sun-dried dark cacao beans close up',
  },
  {
    id: 'roasting',
    number: '04',
    title: 'Small-Batch Roasting',
    subtitle: 'Origin profile awakened',
    duration: '22–34 Min',
    temperature: '118–132°C',
    craftNote: 'Custom heat curve per harvest',
    description:
      'Every terroir demands a bespoke roast curve. Bright Andean beans receive gentle, slower heat to keep citrus notes vibrant, while bold Madagascar pods bloom under deeper caramelization.',
    fact: 'Over 400 brand-new aromatic compounds are born during the brief Maillard reaction of roasting.',
    image: '/images/scene-04-roasting.jpg',
    alt: 'Cacao beans tumbling inside a warm roaster drum',
  },
  {
    id: 'grinding',
    number: '05',
    title: 'Stone Melanging',
    subtitle: '72 hours to liquid velvet',
    duration: '60–72 Hours',
    temperature: '48°C Friction',
    craftNote: 'Two granite wheels over marble',
    description:
      'Crack-winnowed nibs are milled relentlessly between granite rollers. Conching aerates the warm chocolate mass simultaneously, rounding harsh acids into lingering velvet harmony.',
    fact: 'Swiss pioneer Rodolphe Lindt invented conching in 1879 — legend says by accidentally leaving a mixer running overnight.',
    image: '/images/scene-05-grinding.jpg',
    alt: 'Granite wheel grinding nibs into smooth liquid chocolate',
  },
  {
    id: 'tempering',
    number: '06',
    title: 'Tempering & Moulding',
    subtitle: 'Crystalline precision',
    duration: '45 Min Cycle',
    temperature: '31.5°C Set',
    craftNote: 'Acoustic snap quality test',
    description:
      'Through controlled cooling curves, cocoa butter locks into dense beta crystals. Warm glossy couverture pours into chilled custom moulds before emerging with a flawless obsidian mirror finish.',
    fact: 'Chocolate has six crystal polymorphs, yet only Form V gives the luxury sheen, clean break, and melt-on-tongue silk.',
    image: '/images/scene-06-tempering.jpg',
    alt: 'Flowing glossy tempered chocolate ribbons',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'midnight-72',
    name: 'Midnight 72%',
    category: 'Dark',
    note: 'Ecuadorian Nacional · Edible gold dust',
    description:
      'Our flagship single-origin bar. Deep roasted cocoa unfolds into black cherry, toasted espresso, and a whisper of warm cedarwood, finished with delicate 24k gold dust.',
    price: 499,
    weight: '100g',
    cocoaPercent: 72,
    origin: 'Esmeraldas, Ecuador',
    tastingNotes: ['Black Cherry', 'Roasted Espresso', 'Cedar Smoke'],
    tag: 'BESTSELLER',
    image: '/images/product-midnight-72.jpg',
    alt: 'Midnight 72% dark chocolate bar with gold dust on basalt rock',
    featured: true,
  },
  {
    id: 'velvet-praline',
    name: 'Velvet Praline',
    category: 'Milk',
    note: 'Piedmont hazelnut · Silky milk ganache',
    description:
      'Slow-roasted Piedmont hazelnuts caramelized to amber perfection and stone-ground into cloud-soft gianduja, encased inside a crisp shell of 46% alpine milk chocolate.',
    price: 649,
    weight: '110g',
    cocoaPercent: 46,
    origin: 'Piedmont & Madagascar',
    tastingNotes: ['Toasted Hazelnut', 'Brown Butter', 'Sweet Cream'],
    tag: 'HOUSE FAVOURITE',
    image: '/images/product-velvet-praline.jpg',
    alt: 'Velvet Praline milk chocolate bar split revealing hazelnut ganache',
  },
  {
    id: 'golden-caramel',
    name: 'Golden Caramel',
    category: 'Caramel',
    note: 'Fleur de sel · Copper-kettle amber caramel',
    description:
      'A dramatic contrast of textures: dark 64% tempered shell enclosing slow-simmered burnt-sugar caramel ribboned with crystalline Brittany sea salt flakes.',
    price: 579,
    weight: '105g',
    cocoaPercent: 64,
    origin: 'São Tomé & Brittany',
    tastingNotes: ['Salted Caramel', 'Toasted Sugar', 'Dark Cocoa'],
    tag: 'LIMITED EDITION',
    image: '/images/product-golden-caramel.jpg',
    alt: 'Golden Caramel chocolate bar pulling apart with amber caramel ribbon',
  },
  {
    id: 'single-origin-85',
    name: 'Noir Reserve 85%',
    category: 'Single Origin',
    note: 'Peru Criollo · Raw cacao nib finish',
    description:
      'Uncompromising intensity for purists. Unbleached heirloom beans from the upper Amazon offer bright red currant acidity balanced by lingering dark velvet tannins.',
    price: 599,
    weight: '100g',
    cocoaPercent: 85,
    origin: 'Piura Valley, Peru',
    tastingNotes: ['Red Currant', 'Cacao Nib', 'Dark Molasses'],
    tag: 'RARE HARVEST',
    image: '/images/scene-07-masterpiece.jpg',
    alt: 'Noir Reserve 85% dark chocolate bar on dark stone',
  },
  {
    id: 'obsidian-roast',
    name: 'Copper Roast 68%',
    category: 'Single Origin',
    note: 'Madagascar Sambirano · Warm spice',
    description:
      'Small-drum roasted over indirect ember warmth to preserve vibrant raspberry top notes beneath smoky dark cocoa and subtle roasted cardamom.',
    price: 549,
    weight: '100g',
    cocoaPercent: 68,
    origin: 'Sambirano, Madagascar',
    tastingNotes: ['Wild Berry', 'Cardamom', 'Warm Toffee'],
    tag: 'SMALL BATCH',
    image: '/images/scene-04-roasting.jpg',
    alt: 'Copper Roast cacao beans in warm glow',
  },
  {
    id: 'silk-couverture',
    name: 'Atelier Velvet 58%',
    category: 'Dark',
    note: 'Conched 72 hours · Vanilla bean',
    description:
      'Exceptionally smooth dark-milk harmony refined below 16 microns and infused with whole cured Bourbon vanilla pods for an effortless, lingering melt.',
    price: 529,
    weight: '100g',
    cocoaPercent: 58,
    origin: 'Venezuela & Tahiti',
    tastingNotes: ['Bourbon Vanilla', 'Silky Mocha', 'Honeyed Fig'],
    tag: 'CHEF PICK',
    image: '/images/scene-06-tempering.jpg',
    alt: 'Glossy ribbons of tempered velvet chocolate',
  },
];

export const CHOCOLATE_BASES: ChocolateBase[] = [
  {
    id: 'dark',
    label: 'Dark Noir',
    subtitle: 'Bold, complex & glossy',
    defaultCocoa: 72,
    minCocoa: 60,
    maxCocoa: 95,
    step: 5,
    basePrice: 380,
    color: '#2B140C',
    swatchGradient: 'linear-gradient(135deg, #4A2416, #1A0A06)',
    roughness: 0.2,
    clearcoat: 0.9,
  },
  {
    id: 'milk',
    label: 'Velvet Milk',
    subtitle: 'Creamy, warm & balanced',
    defaultCocoa: 45,
    minCocoa: 35,
    maxCocoa: 55,
    step: 5,
    basePrice: 360,
    color: '#6E3F24',
    swatchGradient: 'linear-gradient(135deg, #8B5636, #492715)',
    roughness: 0.28,
    clearcoat: 0.72,
  },
  {
    id: 'white',
    label: 'Champagne Ivory',
    subtitle: 'Caramelized cocoa butter',
    defaultCocoa: 32,
    minCocoa: 28,
    maxCocoa: 38,
    step: 2,
    basePrice: 400,
    color: '#E7D1B1',
    swatchGradient: 'linear-gradient(135deg, #F5E9D5, #CBA87F)',
    roughness: 0.24,
    clearcoat: 0.78,
  },
];

export const CHOCOLATE_ADDITIONS: ChocolateAddition[] = [
  {
    id: 'almonds',
    label: 'Roasted Almonds',
    type: 'nut',
    price: 70,
    color: '#C7935B',
    note: 'Crunchy golden slivers',
  },
  {
    id: 'hazelnuts',
    label: 'Piedmont Hazelnuts',
    type: 'nut',
    price: 90,
    color: '#8D5A35',
    note: 'Whole toasted spheres',
  },
  {
    id: 'pistachios',
    label: 'Iranian Pistachios',
    type: 'nut',
    price: 110,
    color: '#7A9A4E',
    note: 'Vibrant emerald crunch',
  },
  {
    id: 'caramel',
    label: 'Sea Salt Caramel',
    type: 'topping',
    price: 85,
    color: '#C58A48',
    note: 'Slow-cooked amber drizzle',
  },
  {
    id: 'gold-leaf',
    label: '24k Gold Leaf',
    type: 'topping',
    price: 150,
    color: '#E6BD6A',
    note: 'Luminous artisan flakes',
  },
  {
    id: 'raspberry',
    label: 'Dried Raspberry',
    type: 'topping',
    price: 75,
    color: '#9B2D3C',
    note: 'Bright ruby tartness',
  },
  {
    id: 'cacao-nibs',
    label: 'Roasted Nibs',
    type: 'topping',
    price: 60,
    color: '#3A1D13',
    note: 'Deep bitter crunch',
  },
  {
    id: 'orange-peel',
    label: 'Candied Orange',
    type: 'topping',
    price: 65,
    color: '#D47B2B',
    note: 'Warm citrus zest',
  },
];
