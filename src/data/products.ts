import heroCampaign from '../assets/images/hero_milke_campaign_1798705223889.jpg';
import serumIvory from '../assets/images/prod_serum_ivory_1798705223699.jpg';
import creamJar from '../assets/images/prod_cream_jar_1798705225317.jpg';
import amberVitC from '../assets/images/prod_amber_vitaminc_1798705226306.jpg';
import cleanserPump from '../assets/images/prod_cleanser_pump_1798705226704.jpg';
import editorialRitual from '../assets/images/editorial_milke_ritual_1798705227889.jpg';
import facialOilOlive from '../assets/images/prod_facial_oil_olive_1798705726233.jpg';
import clayMaskBeige from '../assets/images/prod_clay_mask_beige_1798705726225.jpg';
import bodyWashOlive from '../assets/images/prod_body_wash_olive_1798705726869.jpg';
import mistTonerBeige from '../assets/images/prod_mist_toner_beige_1798705726692.jpg';
import handCreamOlive from '../assets/images/prod_hand_cream_olive_1798705727555.jpg';
import eyeCreamBeige from '../assets/images/prod_eye_cream_beige_1798705727551.jpg';
import barrierTonerOlive from '../assets/images/prod_barrier_toner_olive_1798705942926.jpg';
import peptideSerumBeige from '../assets/images/prod_peptide_serum_beige_1798705943533.jpg';
import overnightMaskOlive from '../assets/images/prod_overnight_mask_olive_1798705943424.jpg';
import bodyOilOlive from '../assets/images/prod_body_oil_olive_1798705943838.jpg';
import bodyScrubBeige from '../assets/images/prod_body_scrub_beige_1798705944619.jpg';
import bodyButterOlive from '../assets/images/prod_body_butter_olive_1798705945131.jpg';
import heroLuxuryEditorial from '../assets/images/hero_luxury_editorial_1798706296309.jpg';
import glassSkinDropper from '../assets/images/prod_glass_skin_dropper_1798706296497.jpg';
import goldenElixirGlow from '../assets/images/prod_golden_elixir_glow_1798706298010.jpg';
import velvetMilkCleanser from '../assets/images/prod_velvet_milk_cleanser_1798706297275.jpg';

export type CategorySlug = 'all' | 'skincare' | 'face-care' | 'body-care' | 'beauty-essentials';

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  volume: string;
  skinTypes: string;
  description: string;
  benefits: string[];
  ritual: string;
  keyIngredients: string[];
  image: ProductImage;
  gallery: ProductImage[];
  note?: string;
  featured?: boolean;
}

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  image: ProductImage;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  product: string;
  quote: string;
}

export const BRAND_IMAGES = {
  heroCampaign,
  serumIvory,
  creamJar,
  amberVitC,
  cleanserPump,
  editorialRitual,
  facialOilOlive,
  clayMaskBeige,
  bodyWashOlive,
  mistTonerBeige,
  handCreamOlive,
  eyeCreamBeige,
  barrierTonerOlive,
  peptideSerumBeige,
  overnightMaskOlive,
  bodyOilOlive,
  bodyScrubBeige,
  bodyButterOlive,
  heroLuxuryEditorial,
  glassSkinDropper,
  goldenElixirGlow,
  velvetMilkCleanser,
};

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'skincare',
    title: 'Skincare',
    subtitle: 'Botanical oils, luminous serums, and glass-skin essences.',
    image: {
      src: glassSkinDropper,
      alt: 'MILKE crystal frosted glass hydration serum bottle glistening with water droplets',
      objectPosition: '50% 50%',
    },
  },
  {
    slug: 'face-care',
    title: 'Face Care',
    subtitle: 'Silk milk cleansers, whipped creams, and gentle masks.',
    image: {
      src: velvetMilkCleanser,
      alt: 'MILKE pearl-white glass milk cleanser beside a glossy white cream swirl',
      objectPosition: '50% 52%',
    },
  },
  {
    slug: 'body-care',
    title: 'Body Care',
    subtitle: 'Purifying washes, dry botanical oils, and whipped butters.',
    image: {
      src: bodyOilOlive,
      alt: 'MILKE luminous golden dry botanical body oil in tall olive glass',
      objectPosition: '50% 50%',
    },
  },
  {
    slug: 'beauty-essentials',
    title: 'Beauty Essentials',
    subtitle: 'Faceted glow elixirs and refined finishing touches.',
    image: {
      src: goldenElixirGlow,
      alt: 'MILKE faceted crystal glow elixir bottle beside a shimmering golden droplet',
      objectPosition: '50% 50%',
    },
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'milke-21',
    slug: 'glass-skin-dew-serum',
    name: 'Glass Skin Dew Serum',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Crystal hyaluronic & amino hydration drop',
    price: 1990,
    originalPrice: 2350,
    rating: 5.0,
    reviewCount: 186,
    volume: '30 ml',
    skinTypes: 'All skin types seeking luminous hydration',
    description:
      'A crystal-clear hydrating serum designed to bathe skin in dewy, light-reflecting moisture without heaviness or shine. Leaves complexions noticeably smoother, plumper, and softly radiant. (Demonstration product copy.)',
    benefits: [
      'Instant dewy hydration for a glass-skin finish',
      'Featherlight clear fluid absorbs within seconds',
      'Calms dryness and boosts glow beneath makeup or SPF',
      'Fragrance-free minimalist formula for sensitive skin',
    ],
    ritual: 'Press 2 to 3 cooling drops onto clean damp skin morning and night before moisturizer.',
    keyIngredients: ['5% Hyaluronic Complex', 'Glycerin', 'Amino Acid Blend', 'Snow Mushroom'],
    image: {
      src: glassSkinDropper,
      alt: 'MILKE Glass Skin Dew Serum bottle glistening with fresh water droplets',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: glassSkinDropper,
        alt: 'MILKE Glass Skin Dew Serum on wet stone plinth',
        objectPosition: '50% 50%',
      },
      {
        src: heroLuxuryEditorial,
        alt: 'MILKE skincare editorial still life with serum and cream smear',
        objectPosition: '60% 50%',
      },
    ],
    note: 'Editor Pick',
    featured: true,
  },
  {
    id: 'milke-22',
    slug: 'luminous-golden-glow-elixir',
    name: 'Golden Glow Elixir',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Faceted champagne radiance oil-serum',
    price: 2650,
    originalPrice: 3100,
    rating: 4.9,
    reviewCount: 129,
    volume: '30 ml',
    skinTypes: 'Dull, normal, and dry skin',
    description:
      'Our most coveted radiance elixir housed in heavy faceted glass. Unites delicate golden micro-botanicals with cold-pressed squalane for an unmistakable lit-from-within satin glow. (Demonstration product copy.)',
    benefits: [
      'Delivers subtle champagne luminosity without glitter',
      'Nourishes dry cheekbones for effortless radiance',
      'Pairs seamlessly with moisturizer or foundation drops',
      'Presented in heirloom faceted clear glass',
    ],
    ritual: 'Smooth 2 drops over the high points of the face after moisturizing or blend 1 drop into day cream.',
    keyIngredients: ['Champagne Mineral Mica', 'Olive Squalane', 'Camellia Seed Oil', 'Vitamin E'],
    image: {
      src: goldenElixirGlow,
      alt: 'MILKE Golden Glow Elixir faceted crystal bottle with golden serum droplet',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: goldenElixirGlow,
        alt: 'MILKE Golden Glow Elixir close-up on cream marble',
        objectPosition: '50% 50%',
      },
      {
        src: amberVitC,
        alt: 'Pair with MILKE Vitamin C Brightening Serum',
        objectPosition: '50% 48%',
      },
    ],
    note: 'Signature',
    featured: true,
  },
  {
    id: 'milke-23',
    slug: 'velvet-milk-cream-cleanser',
    name: 'Velvet Milk Cleanser',
    category: 'face-care',
    categoryLabel: 'Face Care',
    subtitle: 'Silky oat-milk & ceramide daily wash',
    price: 1390,
    rating: 4.9,
    reviewCount: 147,
    volume: '150 ml',
    skinTypes: 'Dry, sensitive, and combination skin',
    description:
      'A lush, pearlescent cream cleanser that glides like warm silk across skin, dissolving daily impurities and sunscreen while leaving moisture barriers soft, supple, and utterly calm. (Demonstration product copy.)',
    benefits: [
      'Non-foaming milky lotion leaves skin plush after rinsing',
      'Gently lifts daily SPF and light makeup without stinging',
      'Enriched with oat milk and ceramides to prevent tightness',
      'Housed in timeless frosted pearl-white glass',
    ],
    ritual: 'Massage two pumps onto dry or damp skin for 60 seconds, then rinse with lukewarm water or a soft cloth.',
    keyIngredients: ['Colloidal Oat Milk', 'Ceramide NP', 'Sweet Almond Oil', 'Panthenol'],
    image: {
      src: velvetMilkCleanser,
      alt: 'MILKE Velvet Milk Cleanser pearl glass bottle next to glossy white cream swirl',
      objectPosition: '50% 52%',
    },
    gallery: [
      {
        src: velvetMilkCleanser,
        alt: 'MILKE Velvet Milk Cleanser texture swirl on travertine stone',
        objectPosition: '50% 52%',
      },
      {
        src: heroLuxuryEditorial,
        alt: 'MILKE cream texture and frosted bottle editorial shot',
        objectPosition: '55% 55%',
      },
    ],
    note: 'New Arrival',
    featured: true,
  },
  {
    id: 'milke-01',
    slug: 'botanical-night-facial-oil',
    name: 'Botanical Night Facial Oil',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Restorative olive-squalane & herbal oil',
    price: 2390,
    originalPrice: 2790,
    rating: 4.9,
    reviewCount: 158,
    volume: '30 ml',
    skinTypes: 'Dry, dull, and stressed skin',
    description:
      'A dry-touch botanical evening elixir pressed from olive squalane, cold-pressed rosehip, and calming rosemary leaf. Replenishes overnight while imparting a quiet, rested morning glow. (Demonstration product copy.)',
    benefits: [
      'Deeply cushions dry skin overnight without clogging pores',
      'Seals in serums and moisturizers for lasting softness',
      'Calms the look of redness and seasonal fatigue',
      'Housed in UV-shielding deep olive glass',
    ],
    ritual: 'Warm 3 drops between palms and press softly over face and neck as the final evening step.',
    keyIngredients: ['Olive Squalane', 'Cold-Pressed Rosehip', 'Rosemary Leaf Extract', 'Natural Vitamin E'],
    image: {
      src: facialOilOlive,
      alt: 'MILKE Botanical Night Facial Oil in dark olive green glass dropper bottle',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: facialOilOlive,
        alt: 'MILKE Botanical Night Facial Oil bottle with olive branch shadow',
        objectPosition: '50% 50%',
      },
      {
        src: mistTonerBeige,
        alt: 'MILKE companion botanical mist on linen',
        objectPosition: '50% 50%',
      },
    ],
    note: 'New Arrival',
    featured: true,
  },
  {
    id: 'milke-02',
    slug: 'hydrating-face-serum',
    name: 'Hydrating Face Serum',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Multi-molecular hydration essence',
    price: 1850,
    originalPrice: 2200,
    rating: 4.9,
    reviewCount: 142,
    volume: '30 ml',
    skinTypes: 'All skin types, especially dehydrated',
    description:
      'A weightless milky essence formulated to replenish moisture reserves across multiple surface layers without heaviness. Leaves skin supple, calm, and quietly luminous from morning until evening. (Demonstration product copy.)',
    benefits: [
      'Delivers lasting surface hydration without sticky residue',
      'Helps soften the look of dry fine lines',
      'Prepares skin smoothly for moisturizer and sunscreen',
      'Fragrance-free and gentle for sensitive routines',
    ],
    ritual: 'Press 2 to 3 drops gently onto damp cleansed skin morning and night before moisturizing.',
    keyIngredients: ['Multi-Weight Hyaluronic Acid', 'Oat Ceramide Complex', 'Panthenol B5', 'Squalane'],
    image: {
      src: serumIvory,
      alt: 'MILKE Hydrating Face Serum frosted glass dropper bottle',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: serumIvory,
        alt: 'MILKE Hydrating Face Serum bottle on travertine stone',
        objectPosition: '50% 50%',
      },
      {
        src: heroCampaign,
        alt: 'MILKE skincare collection arranged on travertine plinth',
        objectPosition: '68% 60%',
        scale: 1.15,
      },
    ],
    note: 'Best Seller',
    featured: true,
  },
  {
    id: 'milke-03',
    slug: 'soothing-oat-green-clay-mask',
    name: 'Oat & Green Clay Mask',
    category: 'face-care',
    categoryLabel: 'Face Care',
    subtitle: 'Creamy purifying sage-clay treatment',
    price: 1590,
    rating: 4.8,
    reviewCount: 112,
    volume: '75 ml',
    skinTypes: 'Combination, oily, and sensitive skin',
    description:
      'A non-drying whipped French green clay and colloidal oat mask that gently refines congested pores while leaving skin soft, calm, and balanced—never tight or chalky. (Demonstration product copy.)',
    benefits: [
      'Draws out excess surface oil without stripping moisture',
      'Colloidal oats comfort delicate, reactive skin',
      'Creamy paste stays supple and rinses off effortlessly',
      'Refines the appearance of pores after one ritual',
    ],
    ritual: 'Smooth an even layer onto clean dry skin once or twice weekly. Rinse with lukewarm water after 10 minutes.',
    keyIngredients: ['French Green Clay', 'Colloidal Oat Flour', 'Olive Leaf Hydrosol', 'Glycerin'],
    image: {
      src: clayMaskBeige,
      alt: 'MILKE Oat and Green Clay Mask inside matte beige ceramic jar',
      objectPosition: '50% 54%',
    },
    gallery: [
      {
        src: clayMaskBeige,
        alt: 'MILKE Oat and Green Clay Mask revealing sage-olive cream',
        objectPosition: '50% 54%',
      },
      {
        src: creamJar,
        alt: 'Soft creamy skincare texture comparison',
        objectPosition: '50% 62%',
      },
    ],
    note: 'New Arrival',
    featured: true,
  },
  {
    id: 'milke-04',
    slug: 'botanical-gel-body-wash',
    name: 'Botanical Gel Body Wash',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Refreshing olive-leaf shower gel',
    price: 1290,
    rating: 4.9,
    reviewCount: 134,
    volume: '300 ml',
    skinTypes: 'All body skin types',
    description:
      'An aromatic, low-foaming botanical shower gel poured into heavy olive-tinted glass. Gently lifts daily fatigue while leaving skin softly scented with crushed sage, cedarwood, and fresh green fig. (Demonstration product copy.)',
    benefits: [
      'Sulfate-free botanical cleanse that respects natural skin oils',
      'Subtle grounding herbal-wood aroma for daily calm',
      'Refill-friendly olive glass pump elevates bathroom spaces',
      'Rinses cleanly leaving zero filmy residue',
    ],
    ritual: 'Dispense onto wet palms or a soft linen cloth, lather gently over body, and rinse well.',
    keyIngredients: ['Olive Leaf Extract', 'Coco-Glucoside', 'Sage Essential Water', 'Aloe Juice'],
    image: {
      src: bodyWashOlive,
      alt: 'MILKE Botanical Gel Body Wash translucent olive green glass pump bottle',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: bodyWashOlive,
        alt: 'MILKE Botanical Gel Body Wash with soft daylight shadow',
        objectPosition: '50% 50%',
      },
      {
        src: handCreamOlive,
        alt: 'Matching MILKE olive body care collection',
        objectPosition: '50% 50%',
      },
    ],
    note: 'Best Seller',
    featured: true,
  },
  {
    id: 'milke-05',
    slug: 'daily-glow-moisturizer',
    name: 'Daily Glow Moisturizer',
    category: 'face-care',
    categoryLabel: 'Face Care',
    subtitle: 'Whipped barrier-support cream',
    price: 1690,
    rating: 4.8,
    reviewCount: 98,
    volume: '50 ml',
    skinTypes: 'Normal, dry, and combination skin',
    description:
      'An airy whipped daily cream that melts effortlessly into skin, sealing in hydration with a soft satin finish. Crafted to support a resilient skin barrier through changing climates. (Demonstration product copy.)',
    benefits: [
      'Cushiony, fast-absorbing velvet cream texture',
      'Balances daily moisture for a calm, rested complexion',
      'Layers smoothly beneath mineral SPF and makeup',
      'Thoughtfully formulated without heavy silicones',
    ],
    ritual: 'Warm a pearl-sized amount between fingertips and sweep upward across face and neck.',
    keyIngredients: ['Shea Butter Esters', 'Niacinamide 3%', 'Sweet Almond Lipids', 'Botanical Glycerin'],
    image: {
      src: creamJar,
      alt: 'MILKE Daily Glow Moisturizer porcelain jar open showing whipped cream',
      objectPosition: '50% 62%',
    },
    gallery: [
      {
        src: creamJar,
        alt: 'MILKE Daily Glow Moisturizer jar with lid beside it',
        objectPosition: '50% 62%',
      },
      {
        src: editorialRitual,
        alt: 'MILKE moisturizer textures on ivory linen',
        objectPosition: '50% 55%',
      },
    ],
    featured: true,
  },
  {
    id: 'milke-06',
    slug: 'calming-herbal-face-mist',
    name: 'Calming Herbal Face Mist',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Ultra-fine eucalyptus & chamomile veil',
    price: 1090,
    rating: 4.8,
    reviewCount: 89,
    volume: '100 ml',
    skinTypes: 'All skin types, especially warm or tired skin',
    description:
      'A refreshing botanical toning mist delivering a cloud-fine veil of eucalyptus leaf, chamomile water, and gentle humectants. Restores comfort mid-day or primes skin before serum. (Demonstration product copy.)',
    benefits: [
      'Fine non-disturbing spray refreshes skin over or under makeup',
      'Cools and comforts dehydrated skin after travel or sun',
      'Boosts serum absorption when applied to damp skin',
      'Alcohol-free hydrosol blend with delicate herbal clarity',
    ],
    ritual: 'Hold 20 cm from face with eyes closed and mist two to three times whenever skin craves calm hydration.',
    keyIngredients: ['Eucalyptus Hydrosol', 'Roman Chamomile Water', 'Green Tea Polyphenols', 'Betaine'],
    image: {
      src: mistTonerBeige,
      alt: 'MILKE Calming Herbal Face Mist frosted beige spray bottle with matte olive cap',
      objectPosition: '50% 48%',
    },
    gallery: [
      {
        src: mistTonerBeige,
        alt: 'MILKE Calming Herbal Face Mist next to dried eucalyptus',
        objectPosition: '50% 48%',
      },
      {
        src: facialOilOlive,
        alt: 'Pair with MILKE Botanical Night Facial Oil',
        objectPosition: '50% 50%',
      },
    ],
    note: 'New Arrival',
    featured: true,
  },
  {
    id: 'milke-07',
    slug: 'velvet-hand-cream',
    name: 'Velvet Hand Cream',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Matte botanical barrier balm for hands',
    price: 890,
    originalPrice: 1050,
    rating: 4.9,
    reviewCount: 176,
    volume: '60 ml',
    skinTypes: 'Dry, frequently washed hands',
    description:
      'A rich yet fast-absorbing olive butter hand treatment housed in a recyclable muted-olive aluminum tube. Softens cuticles and dry palms without leaving fingerprints behind. (Demonstration product copy.)',
    benefits: [
      'Leaves hands velvety soft with zero greasy residue',
      'Conditions cuticles and dry knuckles immediately',
      'Travel-ready minimalist aluminum tube for desk or bag',
      'Subtle calming herbal finish suitable for everyday use',
    ],
    ritual: 'Massage a small ribbon into clean hands, wrists, and cuticles after washing or whenever needed.',
    keyIngredients: ['Cold-Pressed Olive Butter', 'Shea Lipids', 'Calendula Extract', 'Squalane'],
    image: {
      src: handCreamOlive,
      alt: 'MILKE Velvet Hand Cream matte olive green aluminum tube on travertine stone',
      objectPosition: '50% 52%',
    },
    gallery: [
      {
        src: handCreamOlive,
        alt: 'MILKE Velvet Hand Cream angled on beige travertine',
        objectPosition: '50% 52%',
      },
      {
        src: bodyWashOlive,
        alt: 'Pair with MILKE Botanical Gel Body Wash',
        objectPosition: '50% 50%',
      },
    ],
    featured: true,
  },
  {
    id: 'milke-08',
    slug: 'revitalizing-eye-cream',
    name: 'Revitalizing Eye Cream',
    category: 'beauty-essentials',
    categoryLabel: 'Beauty Essentials',
    subtitle: 'Cooling peptide & green-tea eye balm',
    price: 1750,
    rating: 4.8,
    reviewCount: 95,
    volume: '15 ml',
    skinTypes: 'All skin types and delicate eye contours',
    description:
      'A silky brightening eye treatment presented in frosted warm beige glass with a muted olive lid and brushed brass spatula. Smooths dehydration lines and visibly refreshes tired mornings. (Demonstration product copy.)',
    benefits: [
      'Delivers delicate hydration tailored for thin under-eye skin',
      'Helps soften the appearance of morning puffiness',
      'Smooths neatly underneath concealer with no creasing',
      'Includes reusable brushed brass dosing spatula',
    ],
    ritual: 'Tap a rice-grain amount gently along the orbital bone using your ring finger morning and evening.',
    keyIngredients: ['Green Tea Caffeine', 'Tri-Peptide Complex', 'Ceramide EOP', 'Avocado Oil Esters'],
    image: {
      src: eyeCreamBeige,
      alt: 'MILKE Revitalizing Eye Cream frosted beige pot with olive lid and brass spatula',
      objectPosition: '50% 54%',
    },
    gallery: [
      {
        src: eyeCreamBeige,
        alt: 'MILKE Revitalizing Eye Cream with brushed brass mini spatula',
        objectPosition: '50% 54%',
      },
      {
        src: clayMaskBeige,
        alt: 'Companion beige ceramic skincare vessel',
        objectPosition: '50% 54%',
      },
    ],
    note: 'Signature',
    featured: true,
  },
  {
    id: 'milke-09',
    slug: 'gentle-cleansing-foam',
    name: 'Gentle Cleansing Foam',
    category: 'face-care',
    categoryLabel: 'Face Care',
    subtitle: 'Silky pH-balanced cloud wash',
    price: 1150,
    originalPrice: 1350,
    rating: 4.9,
    reviewCount: 116,
    volume: '150 ml',
    skinTypes: 'All skin types including delicate skin',
    description:
      'A delicate amino-acid cleansing foam housed in a matte ceramic-finish pump. Lifts away daily impurities and light SPF while respecting your skin’s natural softness and moisture balance. (Demonstration product copy.)',
    benefits: [
      'Cleanses thoroughly without leaving skin tight or dry',
      'Cloud-like lather rinses clean with cool or lukewarm water',
      'Supports a balanced, comfortable post-cleanse barrier',
      'Minimal ingredient list suited for morning and evening use',
    ],
    ritual: 'Massage two pumps onto damp skin in slow circular motions, then rinse gently and pat dry.',
    keyIngredients: ['Coconut Amino Surfactants', 'Colloidal Rice Extract', 'Chamomile Hydrosol', 'Glycerin'],
    image: {
      src: cleanserPump,
      alt: 'MILKE Gentle Cleansing Foam matte white pump bottle beside soft foam',
      objectPosition: '50% 54%',
    },
    gallery: [
      {
        src: cleanserPump,
        alt: 'MILKE Gentle Cleansing Foam pump bottle',
        objectPosition: '50% 54%',
      },
      {
        src: heroCampaign,
        alt: 'MILKE cleanser pump in collection trio',
        objectPosition: '82% 55%',
        scale: 1.25,
      },
    ],
  },
  {
    id: 'milke-10',
    slug: 'vitamin-c-brightening-serum',
    name: 'Vitamin C Brightening Serum',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Stabilized radiance antioxidant oil-serum',
    price: 2150,
    rating: 4.7,
    reviewCount: 84,
    volume: '30 ml',
    skinTypes: 'Dull, uneven, and combination skin',
    description:
      'A refined amber-tinted antioxidant serum designed to awaken dull complexions and promote a clear, even-toned glow. Stabilized for gentle daily use without harsh stinging. (Demonstration product copy.)',
    benefits: [
      'Supports visibly brighter, more uniform skin tone',
      'Protects against daily environmental dullness',
      'Non-greasy luminous finish suitable for daytime wear',
      'Housed in UV-conscious champagne amber glass',
    ],
    ritual: 'Apply 3 drops each morning after cleansing and follow with Daily Sunscreen SPF 50.',
    keyIngredients: ['10% Ethyl Ascorbic Acid', 'Ferulic Acid', 'Natural Vitamin E', 'Sea Buckthorn Oil'],
    image: {
      src: amberVitC,
      alt: 'MILKE Vitamin C Brightening Serum amber glass dropper bottle',
      objectPosition: '50% 48%',
    },
    gallery: [
      {
        src: amberVitC,
        alt: 'MILKE Vitamin C Brightening Serum casting warm shadow',
        objectPosition: '50% 48%',
      },
      {
        src: serumIvory,
        alt: 'Companion MILKE serum ritual',
        objectPosition: '50% 50%',
      },
    ],
    note: 'Limited Batch',
  },
  {
    id: 'milke-11',
    slug: 'nourishing-lip-balm',
    name: 'Nourishing Lip Balm',
    category: 'beauty-essentials',
    categoryLabel: 'Beauty Essentials',
    subtitle: 'Cushiony botanical lip salve',
    price: 790,
    rating: 4.9,
    reviewCount: 204,
    volume: '12 g',
    skinTypes: 'Dry and delicate lips',
    description:
      'A rich, buttery lip treatment resting in a tactile ceramic-inspired pot. Softens chapped lips overnight or adds a subtle, healthy sheen throughout the day. (Demonstration product copy.)',
    benefits: [
      'Immediate comfort and supple cushion for dry lips',
      'Leaves a refined, non-sticky natural sheen',
      'Ideal as both daytime balm and overnight mask',
      'Compact vessel designed for vanity or handbag',
    ],
    ritual: 'Smooth a light layer onto lips whenever dryness appears, or apply generously before sleep.',
    keyIngredients: ['Cupuaçu Butter', 'Cold-Pressed Jojoba Oil', 'Candelilla Wax', 'Bisabolol'],
    image: {
      src: editorialRitual,
      alt: 'MILKE Nourishing Lip Balm ceramic pot on raw travertine stone',
      objectPosition: '50% 58%',
      scale: 2.05,
    },
    gallery: [
      {
        src: editorialRitual,
        alt: 'MILKE Nourishing Lip Balm close framing on travertine',
        objectPosition: '50% 58%',
        scale: 2.05,
      },
      {
        src: editorialRitual,
        alt: 'MILKE beauty essentials editorial still life',
        objectPosition: '50% 50%',
      },
    ],
  },
  {
    id: 'milke-12',
    slug: 'radiance-face-cream',
    name: 'Radiance Face Cream',
    category: 'face-care',
    categoryLabel: 'Face Care',
    subtitle: 'Illuminating night & day velvet cream',
    price: 2290,
    originalPrice: 2650,
    rating: 4.8,
    reviewCount: 73,
    volume: '50 ml',
    skinTypes: 'Dry, mature, and fatigued skin',
    description:
      'Our richest daily moisturizer, uniting silky plant lipids with gentle tone-refining botanicals to restore bounce and quiet luminosity while you rest or face dry weather. (Demonstration product copy.)',
    benefits: [
      'Deeply comforts dry patches with lasting softness',
      'Refines surface texture for a smooth light-reflecting finish',
      'Creates a plush canvas for evening recovery rituals',
      'Recyclable frosted glass vessel with matte lid',
    ],
    ritual: 'Apply generously over serum as the final step of your evening ritual or dry-weather mornings.',
    keyIngredients: ['Rosehip Seed Oil', 'Peptide Complex', 'White Tea Extract', 'Ceramide NP'],
    image: {
      src: heroCampaign,
      alt: 'MILKE Radiance Face Cream frosted ivory jar on travertine stone',
      objectPosition: '70% 66%',
      scale: 2.15,
    },
    gallery: [
      {
        src: heroCampaign,
        alt: 'MILKE Radiance Face Cream featured on travertine stone',
        objectPosition: '70% 66%',
        scale: 2.15,
      },
      {
        src: creamJar,
        alt: 'Whipped cream texture detail',
        objectPosition: '50% 62%',
      },
    ],
  },
  {
    id: 'milke-13',
    slug: 'hydrating-body-lotion',
    name: 'Hydrating Body Lotion',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Silky milk-textured body emulsion',
    price: 1490,
    rating: 4.8,
    reviewCount: 91,
    volume: '200 ml',
    skinTypes: 'All body skin types',
    description:
      'A featherlight milky body lotion that sinks in within seconds, leaving arms and legs softly hydrated with a delicate clean-linen skin feel and zero grease. (Demonstration product copy.)',
    benefits: [
      'Fast-absorbing emulsion you can dress over immediately',
      'Softens dry elbows, shoulders, and legs all day',
      'Subtle calming comfort after warm showers',
      'Minimal matte squeeze tube crafted for everyday ease',
    ],
    ritual: 'Smooth generously onto slightly damp skin immediately after bathing to lock in softness.',
    keyIngredients: ['Sweet Oat Milk Extract', 'Meadowfoam Seed Oil', 'Shea Lipids', 'Aloe Vera Juice'],
    image: {
      src: editorialRitual,
      alt: 'MILKE Hydrating Body Lotion matte cream tube on sunlit linen',
      objectPosition: '28% 72%',
      scale: 1.85,
    },
    gallery: [
      {
        src: editorialRitual,
        alt: 'MILKE Hydrating Body Lotion tube on ivory linen drape',
        objectPosition: '28% 72%',
        scale: 1.85,
      },
      {
        src: editorialRitual,
        alt: 'MILKE body care editorial still life',
        objectPosition: '50% 50%',
      },
    ],
  },
  {
    id: 'milke-14',
    slug: 'daily-sunscreen-spf-50',
    name: 'Daily Sunscreen SPF 50',
    category: 'beauty-essentials',
    categoryLabel: 'Beauty Essentials',
    subtitle: 'Invisible broad-spectrum daily shield',
    price: 1390,
    originalPrice: 1650,
    rating: 4.9,
    reviewCount: 167,
    volume: '50 ml',
    skinTypes: 'All skin tones and sensitive skin',
    description:
      'A breathable SPF 50 PA++++ fluid designed to feel like refined skincare rather than traditional sunscreen. Blends invisibly across skin tones with zero chalky cast. (Demonstration product copy.)',
    benefits: [
      'Lightweight everyday UV protection with no white cast',
      'Soft natural finish that never pills under makeup',
      'Enriched with calming hydration for comfortable reapplication',
      'Sleek travel-ready ivory tube for daily carry',
    ],
    ritual: 'Apply two finger-lengths evenly as the final step of your morning routine 15 minutes before sun exposure.',
    keyIngredients: ['Modern Photostable UV Filters', 'Centella Asiatica', 'Ectoin', 'Niacinamide'],
    image: {
      src: editorialRitual,
      alt: 'MILKE Daily Sunscreen SPF 50 upright matte ivory tube on travertine stone',
      objectPosition: '64% 33%',
      scale: 1.95,
    },
    gallery: [
      {
        src: editorialRitual,
        alt: 'MILKE Daily Sunscreen SPF 50 upright ivory tube',
        objectPosition: '64% 33%',
        scale: 1.95,
      },
      {
        src: editorialRitual,
        alt: 'MILKE morning skincare ritual setup',
        objectPosition: '50% 50%',
      },
    ],
    note: 'Best Seller',
  },
  {
    id: 'milke-15',
    slug: 'barrier-repair-essence-toner',
    name: 'Barrier Repair Essence Toner',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Balancing fermented rice & olive essence',
    price: 1350,
    rating: 4.9,
    reviewCount: 78,
    volume: '150 ml',
    skinTypes: 'All skin types, especially reactive or dry',
    description:
      'A silky, alcohol-free essence toner housed in frosted pale olive glass. Floods freshly cleansed skin with calming botanical hydration and strengthens the moisture barrier before serums. (Demonstration product copy.)',
    benefits: [
      'Replenishes hydration immediately after cleansing',
      'Helps calm tight, wind-exposed, or sensitive skin',
      'Creates a dewy cushion that aids serum layering',
      'Fragrance-free minimalist formula for daily use',
    ],
    ritual: 'Pour a few drops into palms and press softly onto face and neck morning and night.',
    keyIngredients: ['Fermented Rice Filtrate', 'Olive Leaf Water', 'Panthenol B5', 'Allantoin'],
    image: {
      src: barrierTonerOlive,
      alt: 'MILKE Barrier Repair Essence Toner frosted pale olive glass bottle with beige cap',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: barrierTonerOlive,
        alt: 'MILKE Barrier Repair Essence Toner on travertine stone with water droplets',
        objectPosition: '50% 50%',
      },
      {
        src: mistTonerBeige,
        alt: 'Pair with MILKE Calming Herbal Face Mist',
        objectPosition: '50% 48%',
      },
    ],
    note: 'New Arrival',
  },
  {
    id: 'milke-16',
    slug: 'botanical-peptide-recovery-serum',
    name: 'Peptide Recovery Serum',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Firming botanical peptide concentrate',
    price: 2490,
    originalPrice: 2890,
    rating: 4.9,
    reviewCount: 64,
    volume: '30 ml',
    skinTypes: 'Tired, dry, and mature skin',
    description:
      'A concentrated recovery serum presented in sculpted matte beige glass with a dark olive pipette. Combines multi-peptides with soothing botanical extracts to restore visible firmness and bounce. (Demonstration product copy.)',
    benefits: [
      'Supports smoother, firmer-looking skin elasticity',
      'Softens the look of dry expression lines over time',
      'Absorbs smoothly without pilling under moisturizers',
      'Gentle enough for morning and evening routines',
    ],
    ritual: 'Smooth 2 to 3 drops over slightly damp skin after essence toner, then seal with cream or oil.',
    keyIngredients: ['Tripeptide & Copper Peptide Blend', 'Beta-Glucan', 'Olive Squalane', 'Tremella Extract'],
    image: {
      src: peptideSerumBeige,
      alt: 'MILKE Peptide Recovery Serum matte warm beige glass dropper bottle with olive cap',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: peptideSerumBeige,
        alt: 'MILKE Peptide Recovery Serum casting botanical leaf shadow',
        objectPosition: '50% 50%',
      },
      {
        src: facialOilOlive,
        alt: 'Layer with MILKE Botanical Night Facial Oil',
        objectPosition: '50% 50%',
      },
    ],
    note: 'New Arrival',
  },
  {
    id: 'milke-17',
    slug: 'overnight-moisture-sleeping-mask',
    name: 'Overnight Sleeping Mask',
    category: 'skincare',
    categoryLabel: 'Skincare',
    subtitle: 'Plumping ceramic-jar night gel cream',
    price: 1950,
    rating: 4.8,
    reviewCount: 87,
    volume: '60 ml',
    skinTypes: 'Dehydrated, dry, and combination skin',
    description:
      'A cool, pillowy overnight gel-cream tucked inside a matte dark olive stoneware jar. Wraps thirsty skin in a breathable moisture veil so you wake up looking rested and softly glowing. (Demonstration product copy.)',
    benefits: [
      'Locks in overnight moisture without sticking to pillows',
      'Visibly plumps and comforts fatigued skin by morning',
      'Cooling gel-cream texture calms warm complexions',
      'Can double as an intensive 15-minute hydration mask',
    ],
    ritual: 'Smooth a generous veil over face and neck as the final step of your evening routine two to three nights weekly.',
    keyIngredients: ['Polyglutamic Acid', 'Ceramide NP', 'Cica Extract', 'Olive Leaf Lipids'],
    image: {
      src: overnightMaskOlive,
      alt: 'MILKE Overnight Sleeping Mask matte dark olive ceramic jar showing glossy ivory gel cream',
      objectPosition: '50% 56%',
    },
    gallery: [
      {
        src: overnightMaskOlive,
        alt: 'MILKE Overnight Sleeping Mask open on raw travertine and linen',
        objectPosition: '50% 56%',
      },
      {
        src: clayMaskBeige,
        alt: 'Pair with MILKE Oat and Green Clay Mask',
        objectPosition: '50% 54%',
      },
    ],
    note: 'New Arrival',
  },
  {
    id: 'milke-18',
    slug: 'dry-botanical-body-oil',
    name: 'Dry Botanical Body Oil',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Luminous fast-absorbing olive & jojoba oil',
    price: 1650,
    originalPrice: 1950,
    rating: 4.9,
    reviewCount: 109,
    volume: '100 ml',
    skinTypes: 'Normal to dry body skin',
    description:
      'A sunlit golden dry body oil bottled in tall olive-tinted glass. Leaves collarbones, arms, and legs with a refined satin sheen and subtle warm herbal-wood finish within moments of application. (Demonstration product copy.)',
    benefits: [
      'Quick-drying oil leaves a luminous satin glow with zero grease',
      'Seals in post-shower hydration for lasting softness',
      'Gentle grounding aroma of olive leaf and warm cedar',
      'Ideal for evening rituals or sunlit shoulders',
    ],
    ritual: 'Mist or massage lightly over damp skin right after bathing and allow a minute to absorb before dressing.',
    keyIngredients: ['Cold-Pressed Olive Oil', 'Golden Jojoba', 'Sweet Almond Oil', 'Tocopherol Vitamin E'],
    image: {
      src: bodyOilOlive,
      alt: 'MILKE Dry Botanical Body Oil translucent olive glass bottle with golden light reflection',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: bodyOilOlive,
        alt: 'MILKE Dry Botanical Body Oil standing on textured travertine',
        objectPosition: '50% 50%',
      },
      {
        src: bodyWashOlive,
        alt: 'Follow MILKE Botanical Gel Body Wash with Dry Body Oil',
        objectPosition: '50% 50%',
      },
    ],
    note: 'New Arrival',
  },
  {
    id: 'milke-19',
    slug: 'olive-sea-salt-body-scrub',
    name: 'Olive & Sea Salt Body Scrub',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Polishing herbal mineral salt exfoliant',
    price: 1390,
    rating: 4.8,
    reviewCount: 71,
    volume: '220 g',
    skinTypes: 'Dull, dry, and rough body skin',
    description:
      'A restorative mineral polish blending fine sea salt crystals, crushed sage and olive leaf, and softening botanical oils inside a tactile beige stoneware jar with beechwood scoop. (Demonstration product copy.)',
    benefits: [
      'Buffs away dry surface dullness for noticeably smoother skin',
      'Infused botanical oils leave skin conditioned after rinsing',
      'Includes reusable pale wood scoop for effortless dosing',
      'Brings a serene spa polish ritual into your shower',
    ],
    ritual: 'Stir gently with the wooden scoop and massage onto wet skin in slow circular motions before rinsing clean.',
    keyIngredients: ['Mineral Sea Salt', 'Crushed Olive Leaf', 'Dried Sage', 'Sunflower & Olive Oils'],
    image: {
      src: bodyScrubBeige,
      alt: 'MILKE Olive and Sea Salt Body Scrub in matte beige stoneware jar with wooden scoop',
      objectPosition: '50% 54%',
    },
    gallery: [
      {
        src: bodyScrubBeige,
        alt: 'MILKE Olive and Sea Salt Body Scrub beside pale wood scoop on travertine',
        objectPosition: '50% 54%',
      },
      {
        src: bodyButterOlive,
        alt: 'Follow exfoliation with MILKE Whipped Shea Body Butter',
        objectPosition: '50% 54%',
      },
    ],
    note: 'New Arrival',
  },
  {
    id: 'milke-20',
    slug: 'whipped-shea-body-butter',
    name: 'Whipped Shea Body Butter',
    category: 'body-care',
    categoryLabel: 'Body Care',
    subtitle: 'Deeply comforting sage-jar body cream',
    price: 1550,
    rating: 4.9,
    reviewCount: 93,
    volume: '200 ml',
    skinTypes: 'Dry, very dry, and winter-stressed skin',
    description:
      'An indulgently thick yet cloud-light whipped shea and olive butter cream presented in a matte sage-olive ceramic jar. Melts instantly on skin contact to soothe dry knees, elbows, and shoulders. (Demonstration product copy.)',
    benefits: [
      'Rich whipped butter melts smoothly without heavy drag',
      'Delivers long-lasting comfort for dry winter skin',
      'Refill-worthy matte sage-olive stoneware vessel',
      'Delicate natural cream aroma free of harsh perfumes',
    ],
    ritual: 'Scoop generously and smooth over warm, towel-dried skin focusing on dry elbows, knees, and legs.',
    keyIngredients: ['Unrefined Shea Butter', 'Olive Butter', 'Oat Kernel Oil', 'Botanical Glycerin'],
    image: {
      src: bodyButterOlive,
      alt: 'MILKE Whipped Shea Body Butter matte sage-olive ceramic jar showing whipped cream swirl',
      objectPosition: '50% 54%',
    },
    gallery: [
      {
        src: bodyButterOlive,
        alt: 'MILKE Whipped Shea Body Butter open on warm travertine stone',
        objectPosition: '50% 54%',
      },
      {
        src: handCreamOlive,
        alt: 'Pair with MILKE Velvet Hand Cream',
        objectPosition: '50% 52%',
      },
    ],
    note: 'Signature',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Ananya Nair',
    location: 'Mumbai',
    rating: 5,
    product: 'Botanical Night Facial Oil',
    quote:
      'My evening routine finally feels calm and grounded. Three drops of the Botanical Night Facial Oil leave my skin softly rested and luminous by morning without any heaviness.',
  },
  {
    id: 'rev-2',
    name: 'Meera Krishnan',
    location: 'Bengaluru',
    rating: 5,
    product: 'Oat & Green Clay Mask',
    quote:
      'Unlike drying clay masks, this feels whipped and comforting. My complexion looks noticeably calmer and clearer after ten minutes, and the ceramic jar looks timeless on my shelf.',
  },
  {
    id: 'rev-3',
    name: 'Riya Deshmukh',
    location: 'New Delhi',
    rating: 5,
    product: 'Botanical Gel Body Wash',
    quote:
      'The olive glass bottle feels quietly luxurious, and the subtle herbal scent turns a quick shower into a restorative pause. Paired with the Velvet Hand Cream, it is perfection.',
  },
];

export const formatINR = (amount: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const getDiscountPercent = (price: number, originalPrice?: number): number | null => {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};
