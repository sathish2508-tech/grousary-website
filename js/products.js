// ==========================================================================
// VERDANT MARKET — Product Catalog & Bespoke Studio SVG Artwork
// ==========================================================================

const CATEGORIES = [
  { id: 'all', name: 'All Aisles', icon: '🧺', bg: '#eef4ef' },
  { id: 'fruits', name: 'Fresh Fruits', icon: '🍓', bg: '#fdf0ee' },
  { id: 'greens', name: 'Organic Greens', icon: '🥬', bg: '#ecf6ee' },
  { id: 'bakery', name: 'Artisan Bakery', icon: '🥐', bg: '#fbf4e6' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛', bg: '#f4f6f9' },
  { id: 'pantry', name: 'Pantry & Oils', icon: '🫒', bg: '#f8f5e8' },
  { id: 'beverages', name: 'Cold Pressed', icon: '🍵', bg: '#eef6f4' },
  { id: 'snacks', name: 'Gourmet Snacks', icon: '🍫', bg: '#f5eff2' }
];

const SVG_ART = {
  avocado: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="92" cy="154" rx="46" ry="10" fill="#183D2B" fill-opacity="0.1"/>
      <path d="M90 22C68 22 46 66 46 106C46 135 66 152 90 152C114 152 134 135 134 106C134 66 112 22 90 22Z" fill="#2D5A36"/>
      <path d="M90 30C71 30 53 68 53 105C53 129 70 144 90 144C110 144 127 129 127 105C127 68 109 30 90 30Z" fill="#C7DF76"/>
      <path d="M90 38C74 38 60 70 60 104C60 124 73 137 90 137C107 137 120 124 120 104C120 70 106 38 90 38Z" fill="#E3EE9D"/>
      <circle cx="90" cy="106" r="21" fill="#7A4B2A"/>
      <ellipse cx="84" cy="99" rx="7" ry="5" transform="rotate(-25 84 99)" fill="#A36E45" fill-opacity="0.65"/>
      <path d="M108 32C122 26 134 32 132 42C120 44 110 38 108 32Z" fill="#4E8C4D"/>
    </svg>`,
  strawberry: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="52" ry="10" fill="#8C2636" fill-opacity="0.1"/>
      <path d="M52 60C44 82 54 138 90 146C126 138 136 82 128 60C120 42 60 42 52 60Z" fill="#D93848"/>
      <path d="M62 64C56 82 64 126 90 136C116 126 124 82 118 64C112 50 68 50 62 64Z" fill="#EB4B5B"/>
      <path d="M90 30C82 40 70 42 56 46C66 56 76 54 90 58C104 54 114 56 124 46C110 42 98 40 90 30Z" fill="#3D7D44"/>
      <path d="M88 22L92 22L94 42L86 42L88 22Z" fill="#2E6334"/>
      <g fill="#F8D87C">
        <circle cx="72" cy="76" r="2.2"/><circle cx="90" cy="72" r="2.2"/><circle cx="108" cy="76" r="2.2"/>
        <circle cx="65" cy="94" r="2.2"/><circle cx="81" cy="92" r="2.2"/><circle cx="99" cy="92" r="2.2"/><circle cx="115" cy="94" r="2.2"/>
        <circle cx="73" cy="112" r="2.2"/><circle cx="90" cy="114" r="2.2"/><circle cx="107" cy="112" r="2.2"/>
        <circle cx="84" cy="128" r="2.2"/><circle cx="97" cy="128" r="2.2"/>
      </g>
    </svg>`,
  figs: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="55" ry="10" fill="#4A2545" fill-opacity="0.12"/>
      <path d="M64 38C56 54 40 72 40 102C40 128 56 142 74 142C92 142 104 126 104 102C104 72 80 54 74 38H64Z" fill="#5E335C"/>
      <path d="M74 38C74 44 68 48 64 38C64 31 74 31 74 38Z" fill="#7D9B55"/>
      <path d="M112 52C104 66 88 82 88 108C88 132 103 144 120 144C137 144 150 130 150 108C150 82 128 66 120 52H112Z" fill="#4B2549"/>
      <ellipse cx="119" cy="108" rx="22" ry="28" fill="#F2D7B6"/>
      <ellipse cx="119" cy="109" rx="17" ry="23" fill="#C44960"/>
      <g fill="#F8E2A6">
        <circle cx="113" cy="98" r="1.8"/><circle cx="123" cy="99" r="1.8"/><circle cx="118" cy="108" r="1.8"/>
        <circle cx="112" cy="116" r="1.8"/><circle cx="125" cy="117" r="1.8"/><circle cx="119" cy="124" r="1.8"/>
      </g>
    </svg>`,
  blueberry: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="150" rx="56" ry="10" fill="#1D2D50" fill-opacity="0.12"/>
      <circle cx="64" cy="106" r="32" fill="#3B518B"/>
      <circle cx="55" cy="96" r="10" fill="#637BB8" fill-opacity="0.5"/>
      <circle cx="114" cy="108" r="30" fill="#2F4275"/>
      <circle cx="106" cy="98" r="9" fill="#5A72AF" fill-opacity="0.45"/>
      <circle cx="88" cy="76" r="34" fill="#445DA0"/>
      <circle cx="76" cy="66" r="11" fill="#758EC9" fill-opacity="0.5"/>
      <path d="M80 42L85 48L90 41L95 48L100 42L96 52H84L80 42Z" fill="#23325B"/>
      <path d="M52 60C40 48 34 56 42 68C48 74 56 68 52 60Z" fill="#4E8A52"/>
    </svg>`,
  tomato: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="54" ry="10" fill="#9E2A1C" fill-opacity="0.12"/>
      <path d="M44 96C44 64 66 50 90 50C114 50 136 64 136 96C136 128 116 144 90 144C64 144 44 128 44 96Z" fill="#DF422C"/>
      <path d="M56 96C56 72 72 58 90 58C108 58 124 72 124 96C124 120 110 134 90 134C70 134 56 120 56 96Z" fill="#EE5942"/>
      <ellipse cx="72" cy="80" rx="11" ry="6" transform="rotate(-30 72 80)" fill="#FF9C8A" fill-opacity="0.55"/>
      <path d="M90 32C86 44 74 44 64 52C76 54 84 52 90 58C96 52 104 54 116 52C106 44 94 44 90 32Z" fill="#3B7A43"/>
      <path d="M88 24C88 24 93 26 92 42" stroke="#2D6034" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  kale: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="46" ry="9" fill="#183D2B" fill-opacity="0.1"/>
      <path d="M90 34C64 34 46 56 50 82C42 96 48 120 68 128C74 138 82 140 90 140C98 140 106 138 112 128C132 120 138 96 130 82C134 56 116 34 90 34Z" fill="#29663D"/>
      <path d="M90 42C70 42 56 60 60 82C54 94 60 112 74 120C80 128 86 130 90 130C94 130 100 128 106 120C120 112 126 94 120 82C124 60 110 42 90 42Z" fill="#3A8351"/>
      <path d="M90 46V148" stroke="#A7D49B" stroke-width="5" stroke-linecap="round"/>
      <path d="M90 74L68 62M90 94L64 84M90 112L70 106M90 74L112 62M90 94L116 84M90 112L110 106" stroke="#A7D49B" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  carrots: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="92" cy="152" rx="48" ry="9" fill="#B84B1B" fill-opacity="0.1"/>
      <path d="M74 62C64 46 50 38 42 42M78 60C74 42 68 28 60 28M84 62C88 44 92 32 98 34" stroke="#3F8748" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 66C70 58 92 64 94 76L62 146C58 152 52 148 52 140L62 66Z" fill="#EB6B2D"/>
      <path d="M96 68C104 60 124 66 126 78L94 146C90 152 84 148 84 140L96 68Z" fill="#F2853D"/>
      <path d="M108 66C106 46 112 30 120 30M114 66C122 48 134 40 140 44" stroke="#34743D" stroke-width="5" stroke-linecap="round"/>
      <path d="M66 86H78M62 104H72M100 88H112M96 106H106" stroke="#C54D18" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  spinach: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="46" ry="9" fill="#183D2B" fill-opacity="0.1"/>
      <path d="M58 124C36 104 38 62 68 48C86 64 88 106 66 128L58 124Z" fill="#2E7443"/>
      <path d="M122 124C144 104 142 62 112 48C94 64 92 106 114 128L122 124Z" fill="#28663B"/>
      <path d="M90 36C66 56 64 106 90 132C116 106 114 56 90 36Z" fill="#3E8F55"/>
      <path d="M90 48V148" stroke="#A6D99F" stroke-width="4" stroke-linecap="round"/>
      <path d="M66 126L86 146M114 126L94 146" stroke="#85C282" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  chocolate: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="154" rx="44" ry="9" fill="#3B2318" fill-opacity="0.14"/>
      <rect x="52" y="34" width="76" height="110" rx="10" fill="#4A2A1C"/>
      <rect x="60" y="42" width="26" height="28" rx="4" fill="#643B28"/>
      <rect x="94" y="42" width="26" height="28" rx="4" fill="#643B28"/>
      <rect x="60" y="76" width="26" height="28" rx="4" fill="#643B28"/>
      <rect x="94" y="76" width="26" height="28" rx="4" fill="#643B28"/>
      <path d="M48 92H132V146C132 150 128 152 124 152H56C52 152 48 150 48 146V92Z" fill="#D99B26"/>
      <path d="M48 92H132V104H48V92Z" fill="#F2DFA6"/>
      <circle cx="90" cy="124" r="13" fill="#4A2A1C"/>
      <path d="M84 124L89 129L97 119" stroke="#F2DFA6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  almonds: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="54" ry="10" fill="#6A4024" fill-opacity="0.12"/>
      <path d="M72 46C54 62 46 98 62 118C78 134 100 116 102 88C104 62 88 38 72 46Z" fill="#9E6236"/>
      <path d="M116 58C96 64 78 92 86 116C94 136 122 128 132 102C140 78 130 54 116 58Z" fill="#B67644"/>
      <path d="M78 88C60 98 54 126 70 138C86 150 110 138 112 114C114 94 94 78 78 88Z" fill="#854E28"/>
      <path d="M72 58C64 74 62 92 66 106M116 70C106 84 100 100 102 114" stroke="#6E3D1C" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  granola: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="52" ry="10" fill="#59422C" fill-opacity="0.12"/>
      <path d="M40 94C40 124 62 142 90 142C118 142 140 124 140 94H40Z" fill="#EFE8DA"/>
      <ellipse cx="90" cy="94" rx="50" ry="16" fill="#C98F49"/>
      <ellipse cx="90" cy="94" rx="44" ry="12" fill="#DCAC68"/>
      <circle cx="72" cy="92" r="5" fill="#7B4B28"/>
      <circle cx="102" cy="96" r="5.5" fill="#6E3F21"/>
      <circle cx="88" cy="88" r="4.5" fill="#D94E5C"/>
      <circle cx="114" cy="90" r="4" fill="#D94E5C"/>
      <ellipse cx="64" cy="98" rx="6" ry="3.5" fill="#F2D79A"/>
    </svg>`,
  pasta: `
    <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="152" rx="48" ry="9" fill="#8C6726" fill-opacity="0.12"/>
      <rect x="50" y="34" width="80" height="112" rx="14" fill="#F7F1E3" stroke="#D9CBB2" stroke-width="3"/>
      <rect x="62" y="54" width="56" height="58" rx="8" fill="#FFFDF8"/>
      <g fill="#E5B142">
        <rect x="68" y="64" width="12" height="20" rx="5" transform="rotate(-18 68 64)"/>
        <rect x="86" y="62" width="12" height="20" rx="5" transform="rotate(14 86 62)"/>
        <rect x="98" y="76" width="12" height="20" rx="5" transform="rotate(-12 98 76)"/>
        <rect x="74" y="84" width="12" height="20" rx="5" transform="rotate(20 74 84)"/>
      </g>
      <rect x="58" y="122" width="64" height="14" rx="7" fill="#183D2B"/>
    </svg>`
};

const PRODUCTS = [
  {
    id: 'avocado-hass',
    name: 'Organic Hass Avocados',
    category: 'fruits',
    unit: 'Pack of 3 (approx. 520g)',
    price: 5.95,
    oldPrice: 7.20,
    rating: 4.9,
    reviews: 218,
    origin: 'Ventura Grove',
    dietary: ['organic', 'vegan', 'local'],
    badge: '17% Off',
    artKey: 'avocado',
    artBg: 'linear-gradient(145deg, #f3f8ec 0%, #e4f0d8 100%)',
    description: 'Creamy, nutty California Hass avocados harvested at peak oil content for velvety toast, salads, and guacamole.',
    nutrition: '240 kcal per fruit · Rich in monounsaturated fats, potassium & 10g dietary fiber.'
  },
  {
    id: 'sourdough-boule',
    name: 'Country Sourdough Boule',
    category: 'bakery',
    unit: '780g Stone-Baked Loaf',
    price: 6.80,
    oldPrice: null,
    rating: 5.0,
    reviews: 342,
    origin: 'Hearth & Grain',
    dietary: ['vegan', 'local'],
    badge: 'Baked 5 AM',
    image: 'assets/images/bakery-artisan.jpg',
    description: 'Naturally leavened 36-hour fermented boule with a caramelized blistered crust and open, custardy crumb.',
    nutrition: 'Stone-milled organic heritage wheat, filtered water, sea salt. Zero commercial yeast.'
  },
  {
    id: 'pasture-dairy',
    name: 'Pasture-Raised Milk & Eggs',
    category: 'dairy',
    unit: '1L Glass + 6 Large Eggs',
    price: 9.40,
    oldPrice: 10.80,
    rating: 4.9,
    reviews: 184,
    origin: 'Meadowbrook Farm',
    dietary: ['organic', 'local'],
    badge: 'Farm Pair',
    image: 'assets/images/dairy-eggs.jpg',
    description: 'Cream-top non-homogenized A2 whole milk paired with deep-amber yolk pasture-raised heritage eggs.',
    nutrition: 'Certified humane, 100% grass-fed cows & free-foraging hens. Returnable glass bottle.'
  },
  {
    id: 'strawberries',
    name: 'Sun-Ripened Albion Strawberries',
    category: 'fruits',
    unit: '400g Punnet',
    price: 5.40,
    oldPrice: null,
    rating: 4.8,
    reviews: 165,
    origin: 'Pajaro Valley',
    dietary: ['organic', 'vegan', 'local'],
    badge: 'Picked Today',
    artKey: 'strawberry',
    artBg: 'linear-gradient(145deg, #fdf1f1 0%, #fbe0e2 100%)',
    description: 'Aromatic, ruby-red Albion strawberries picked at dawn so they arrive bursting with natural berry sweetness.',
    nutrition: '45 kcal per 140g · Packed with Vitamin C, manganese & berry polyphenols.'
  },
  {
    id: 'olive-oil-honey',
    name: 'Cold-Pressed EVOO & Raw Honey',
    category: 'pantry',
    unit: '500ml + 340g Duo',
    price: 22.50,
    oldPrice: 26.00,
    rating: 4.9,
    reviews: 274,
    origin: 'Napa & Sierra Apiaries',
    dietary: ['organic', 'local'],
    badge: 'Save $3.50',
    image: 'assets/images/pantry-oils.jpg',
    description: 'First-press Arbequina extra virgin olive oil paired with unfiltered golden wildflower honey.',
    nutrition: 'Single-estate cold extraction (<24°C) · High polyphenol count & raw active enzymes.'
  },
  {
    id: 'lacinato-kale',
    name: 'Tuscan Lacinato Kale',
    category: 'greens',
    unit: '1 Large Bunch (300g)',
    price: 3.25,
    oldPrice: null,
    rating: 4.8,
    reviews: 97,
    origin: 'Greenleaf Co-op',
    dietary: ['organic', 'vegan', 'local'],
    badge: 'Organic',
    artKey: 'kale',
    artBg: 'linear-gradient(145deg, #edf6ef 0%, #d8ecdd 100%)',
    description: 'Tender dark-emerald dinosaur kale leaves, triple-rinsed and crisp for sautés, smoothies, or massaged salads.',
    nutrition: '33 kcal per cup · Over 200% daily Vitamin K & Vitamin A.'
  },
  {
    id: 'cold-pressed-set',
    name: 'Citrus Glow & Ceremonial Matcha',
    category: 'beverages',
    unit: '2 × 330ml + Matcha Jar',
    price: 14.90,
    oldPrice: 17.50,
    rating: 4.9,
    reviews: 193,
    origin: 'Verdant Juicery',
    dietary: ['organic', 'vegan'],
    badge: 'Cold Chain',
    image: 'assets/images/cold-beverages.jpg',
    description: 'Raw hydraulic-pressed Valencia orange & green kale juices paired with Uji ceremonial matcha oat latte.',
    nutrition: 'Zero added sugar, never pasteurized · Rich in live chlorophyll & L-theanine.'
  },
  {
    id: 'heirloom-tomato',
    name: 'Vine-Ripened Heirloom Tomatoes',
    category: 'greens',
    unit: '650g Basket',
    price: 6.20,
    oldPrice: null,
    rating: 4.9,
    reviews: 152,
    origin: 'Capay Valley',
    dietary: ['organic', 'vegan', 'local'],
    badge: 'Heirloom',
    artKey: 'tomato',
    artBg: 'linear-gradient(145deg, #fef2ee 0%, #fae0d6 100%)',
    description: 'Juicy Cherokee Purple and Brandywine tomatoes grown in living soil with sweet-tart umami balance.',
    nutrition: '22 kcal per tomato · High in lycopene, folate & Vitamin C.'
  },
  {
    id: 'black-mission-figs',
    name: 'Black Mission Fresh Figs',
    category: 'fruits',
    unit: '300g Tray',
    price: 6.90,
    oldPrice: 8.20,
    rating: 4.8,
    reviews: 89,
    origin: 'Fresno Orchards',
    dietary: ['organic', 'vegan'],
    badge: 'Seasonal',
    artKey: 'figs',
    artBg: 'linear-gradient(145deg, #f7f0f6 0%, #eadce9 100%)',
    description: 'Honeyed, jammy Black Mission figs with delicate velvety skin—sublime alongside aged cheese or morning yogurt.',
    nutrition: '74 kcal per 100g · Natural prebiotic fiber, calcium & iron.'
  },
  {
    id: 'wild-blueberries',
    name: 'Jumbo Mountain Blueberries',
    category: 'fruits',
    unit: '250g Clamshell',
    price: 4.95,
    oldPrice: null,
    rating: 4.9,
    reviews: 134,
    origin: 'Willamette Ridge',
    dietary: ['organic', 'vegan'],
    badge: 'Antioxidant',
    artKey: 'blueberry',
    artBg: 'linear-gradient(145deg, #eff2fa 0%, #dce3f4 100%)',
    description: 'Plump, snapping-crisp mountain blueberries bursting with bright floral tartness and deep indigo antioxidants.',
    nutrition: '84 kcal per cup · Loaded with anthocyanins & Vitamin K.'
  },
  {
    id: 'butter-croissants',
    name: 'French Cultured Butter Croissants',
    category: 'bakery',
    unit: 'Box of 4 Pastries',
    price: 9.80,
    oldPrice: null,
    rating: 5.0,
    reviews: 286,
    origin: 'Hearth & Grain',
    dietary: ['local'],
    badge: 'Flaky Layer',
    image: 'assets/images/bakery-artisan.jpg',
    description: 'Hand-laminated 27-layer croissants made with Normandy-style 84% cultured butter and stone-ground flour.',
    nutrition: 'Baked fresh every morning. Crisp golden flakes with a honeycombed center.'
  },
  {
    id: 'baby-spinach',
    name: 'Sweet Tender Baby Spinach',
    category: 'greens',
    unit: '220g Compostable Bag',
    price: 3.75,
    oldPrice: null,
    rating: 4.7,
    reviews: 112,
    origin: 'Salinas Organic',
    dietary: ['organic', 'vegan'],
    badge: 'Washed',
    artKey: 'spinach',
    artBg: 'linear-gradient(145deg, #eef7ef 0%, #d9eedc 100%)',
    description: 'Mild, velvet-leaf young spinach harvested early in the morning for crisp raw salads and quick green bowls.',
    nutrition: '23 kcal per 100g · Excellent plant source of iron, magnesium & folate.'
  },
  {
    id: 'rainbow-carrots',
    name: 'Sweet Rainbow Baby Carrots',
    category: 'greens',
    unit: '500g Bunch with Tops',
    price: 4.10,
    oldPrice: 4.80,
    rating: 4.8,
    reviews: 76,
    origin: 'Riverbend Farm',
    dietary: ['organic', 'vegan', 'local'],
    badge: 'Farm Fresh',
    artKey: 'carrots',
    artBg: 'linear-gradient(145deg, #fef5ec 0%, #fbe6d1 100%)',
    description: 'Crunchy, honey-sweet heirloom carrots pulled with leafy tops intact—ideal for roasting with thyme.',
    nutrition: '41 kcal per 100g · Rich in beta-carotene & soluble fiber.'
  },
  {
    id: 'aged-cheddar',
    name: '24-Month Cave-Aged Cheddar',
    category: 'dairy',
    unit: '225g Wedge',
    price: 8.60,
    oldPrice: null,
    rating: 4.9,
    reviews: 141,
    origin: 'Point Reyes Creamery',
    dietary: ['local'],
    badge: 'Artisan',
    image: 'assets/images/dairy-eggs.jpg',
    description: 'Clothbound farmhouse cheddar aged two full years for savory depth and delicate tyrosine flavor crystals.',
    nutrition: 'Crafted from raw grass-fed milk · Naturally lactose-minimal.'
  },
  {
    id: 'bronze-pasta',
    name: 'Bronze-Die Organic Rigatoni',
    category: 'pantry',
    unit: '500g Craft Pack',
    price: 4.65,
    oldPrice: null,
    rating: 4.8,
    reviews: 108,
    origin: 'Umbria & Napa',
    dietary: ['organic', 'vegan'],
    badge: 'Slow Dried',
    artKey: 'pasta',
    artBg: 'linear-gradient(145deg, #fbf7ec 0%, #f3ebd3 100%)',
    description: 'Extruded through rough bronze dies and slow-dried for 38 hours so rich sauces cling to every ridge.',
    nutrition: '100% organic durum wheat semolina · High protein 13g per serving.'
  },
  {
    id: 'dark-chocolate',
    name: '72% Single-Origin Sea Salt Cacao',
    category: 'snacks',
    unit: '90g Bean-to-Bar',
    price: 5.50,
    oldPrice: 6.40,
    rating: 4.9,
    reviews: 204,
    origin: 'Dandelion Craft',
    dietary: ['organic', 'vegan'],
    badge: 'Fair Trade',
    artKey: 'chocolate',
    artBg: 'linear-gradient(145deg, #f7f1ec 0%, #eaded4 100%)',
    description: 'Stone-ground Peruvian cacao kissed with flaky Pacific sea salt—velvety melt with bright berry notes.',
    nutrition: 'Only 2 ingredients: organic cacao beans & unrefined cane sugar + sea salt.'
  },
  {
    id: 'roasted-almonds',
    name: 'Rosemary Tamari Roasted Almonds',
    category: 'snacks',
    unit: '240g Jar',
    price: 7.40,
    oldPrice: null,
    rating: 4.8,
    reviews: 95,
    origin: 'Capay Orchards',
    dietary: ['organic', 'vegan', 'local'],
    badge: 'Small Batch',
    artKey: 'almonds',
    artBg: 'linear-gradient(145deg, #faf3eb 0%, #f1e2d1 100%)',
    description: 'Crisp California Nonpareil almonds slowly dry-roasted with fresh garden rosemary and aged tamari.',
    nutrition: '6g plant protein per ounce · Rich in Vitamin E & magnesium.'
  },
  {
    id: 'maple-granola',
    name: 'Toasted Pecan & Maple Granola',
    category: 'snacks',
    unit: '380g Resealable Pouch',
    price: 7.90,
    oldPrice: 8.90,
    rating: 4.9,
    reviews: 162,
    origin: 'Hearth & Grain',
    dietary: ['organic', 'vegan'],
    badge: 'Crunchy',
    artKey: 'granola',
    artBg: 'linear-gradient(145deg, #fbf4ea 0%, #f3e4cd 100%)',
    description: 'Clustered rolled oats, pecans, pepitas, and tart cranberries baked in pure Vermont maple & coconut oil.',
    nutrition: 'Whole-grain rolled oats · Zero refined sugars or seed oils.'
  },
  {
    id: 'ceremonial-matcha',
    name: 'Uji Ceremonial Matcha Oat Latte',
    category: 'beverages',
    unit: '280ml Chilled Glass',
    price: 5.80,
    oldPrice: null,
    rating: 4.9,
    reviews: 147,
    origin: 'Verdant Juicery',
    dietary: ['organic', 'vegan'],
    badge: 'First Harvest',
    image: 'assets/images/cold-beverages.jpg',
    description: 'Shade-grown Uji first-harvest matcha whisked into silky organic oat milk with a hint of Madagascar vanilla.',
    nutrition: 'Sustained calm focus · 110mg catechins & zero gums or emulsifiers.'
  },
  {
    id: 'harvest-box',
    name: 'Morning Farmstead Harvest Box',
    category: 'fruits',
    unit: '10-Item Curated Crate',
    price: 34.00,
    oldPrice: 44.00,
    rating: 5.0,
    reviews: 412,
    origin: 'Verdant Curated',
    dietary: ['organic', 'local'],
    badge: 'Save 23%',
    image: 'assets/images/hero-market.jpg',
    description: 'Our signature weekly box: heirloom tomatoes, avocados, Tuscan kale, fresh figs, sourdough boule, and EVOO.',
    nutrition: 'Feeds 2–4 people for a week of vibrant farm-to-table cooking.'
  }
];
