export type Department = "women" | "men" | "kids" | "footwear" | "accessories";

export interface ProductColor {
  id: string;
  hex: string;
  name: { en: string; ar: string };
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  department: Department;
  subCategory: string;
  subCategoryLabel: { en: string; ar: string };
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  composition: { en: string; ar: string };
  priceEgp: number;
  badge?: { en: string; ar: string };
  isNewArrival?: boolean;
  isWinterEdit?: boolean;
  colors: ProductColor[];
  sizes: string[];
  images: string[];
}

export const HERO_MEDIA = {
  slide1:
    "https://images.unsplash.com/photo-1573545289441-827c028f7a3b?auto=format&fit=crop&w=1920&q=85",
  slide2:
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1920&q=85",
  slide3Men:
    "https://images.unsplash.com/photo-1619603364904-c0498317e145?auto=format&fit=crop&w=1200&q=85",
  slide3Women:
    "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=1200&q=85",
  slide4Explore:
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=85",
  editorialWomen:
    "https://images.unsplash.com/photo-1668952135120-7d997b1b3778?auto=format&fit=crop&w=1200&q=85",
  editorialMen:
    "https://images.unsplash.com/photo-1619603364904-c0498317e145?auto=format&fit=crop&w=1200&q=85",
  editorialKids:
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=85",
  editorialAccessories:
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
  ourWorldHero:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=85",
};

export const PRODUCTS: Product[] = [
  // WOMEN
  {
    id: "w-01",
    slug: "camel-double-breasted-wool-coat",
    sku: "JL26W-CO01",
    department: "women",
    subCategory: "coats-jackets",
    subCategoryLabel: { en: "Coats & Jackets", ar: "معاطف وجواكت" },
    title: {
      en: "Camel double-breasted wool coat",
      ar: "معطف صوف مزدوج الصدر بلون الكاميل",
    },
    description: {
      en: "Fluid architectural silhouette cut from brushed virgin wool blend with peak lapels, horn buttons, and satin-lined sleeves for effortless winter layering.",
      ar: "قصّة معمارية انسيابية من مزيج الصوف الفاخر مع ياقة عريضة وأزرار كلاسيكية وبطانة حريرية ناعمة لإطلالة شتوية راقية.",
    },
    composition: {
      en: "82% Virgin Wool, 18% Cashmere · Dry clean only · Curated by J.Lamartine",
      ar: "٨٢٪ صوف بكر، ١٨٪ كشمير · تنظيف جاف فقط · من انتقاء J.Lamartine",
    },
    priceEgp: 9850,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "camel", hex: "#9c7e63", name: { en: "Warm Camel", ar: "كاميل دافئ" } },
      { id: "espresso", hex: "#43342c", name: { en: "Espresso", ar: "إسبريسو" } },
      { id: "stone", hex: "#c7c0b7", name: { en: "Stone", ar: "رمادي حجري" } },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1668952135120-7d997b1b3778?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1762605135012-56a59a059e60?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-02",
    slug: "tailored-espresso-velvet-blazer",
    sku: "JL26W-BL02",
    department: "women",
    subCategory: "blazers",
    subCategoryLabel: { en: "Blazers", ar: "بليزرات" },
    title: {
      en: "Tailored espresso velvet blazer",
      ar: "بليزر مخملي مفصّل بلون الإسبريسو",
    },
    description: {
      en: "Sharp structured shoulders soften into a fluid waist on this evening-ready velvet blazer, finished with subtle tonal stitching.",
      ar: "أكتاف محددة بانسيابية ناعمة على الخصر في بليزر مخملي أنيق للمساء والمناسبات، بتشطيب متقن وتفاصيل هادئة.",
    },
    composition: {
      en: "78% Cotton Velvet, 22% Silk · Cupro lining",
      ar: "٧٨٪ قطن مخملي، ٢٢٪ حرير · بطانة ناعمة",
    },
    priceEgp: 7450,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "coffee", hex: "#4a372f", name: { en: "Coffee", ar: "قهوة داكنة" } },
      { id: "noir", hex: "#262626", name: { en: "Charcoal Black", ar: "أسود فحمي" } },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1775704848013-d28bcc9bc042?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1779406166699-662a041a12a9?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1684262855685-f5bb9aafc792?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-03",
    slug: "oatmeal-ribbed-cashmere-sweater",
    sku: "JL26W-KN03",
    department: "women",
    subCategory: "knitwear",
    subCategoryLabel: { en: "Knitwear", ar: "تريكو" },
    title: {
      en: "Oatmeal ribbed cashmere-blend sweater",
      ar: "بلوفر تريكو مضلّع بلون الشوفان",
    },
    description: {
      en: "Spun in a lofty fisherman rib with dropped shoulders and generous cuffs. Warm, breathable, and endlessly versatile across seasons.",
      ar: "منسوج بغرزة مضلّعة فاخرة مع أكتاف منسدلة وأكمام مريحة تمنحك الدفء والأناقة اليومية الهادئة.",
    },
    composition: {
      en: "70% Merino Wool, 30% Cashmere · Hand wash cold",
      ar: "٧٠٪ صوف ميرينو، ٣٠٪ كشمير · غسيل يدوي بارد",
    },
    priceEgp: 4850,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "oatmeal", hex: "#d6cabd", name: { en: "Oatmeal", ar: "شوفان دافئ" } },
      { id: "taupe", hex: "#8d8277", name: { en: "Warm Taupe", ar: "بيج رمادي" } },
      { id: "ivory", hex: "#f1f0ef", name: { en: "Ivory", ar: "عاجي" } },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1608821283760-4c304c7e65f4?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-04",
    slug: "draped-silk-satin-evening-dress",
    sku: "JL26W-DR04",
    department: "women",
    subCategory: "dresses",
    subCategoryLabel: { en: "Dresses & Jumpsuits", ar: "فساتين وجمبسوت" },
    title: {
      en: "Draped satin midi evening dress",
      ar: "فستان ميدي ساتان بانسيابية مسائية",
    },
    description: {
      en: "Bias-cut satin catches low ambient light with effortless movement. Designed for refined Cairo evenings and resort dinners in Sharm El-Sheikh.",
      ar: "فستان ساتان بقصّة مائلة ناعمة يعكس الإضاءة الهادئة بانسيابية مثالية لأمسيات القاهرة وسهرات شرم الشيخ.",
    },
    composition: {
      en: "100% Mulberry Silk Satin · Dry clean",
      ar: "١٠٠٪ حرير ساتان طبيعي · تنظيف جاف",
    },
    priceEgp: 6900,
    badge: { en: "NEW ARRIVAL", ar: "وصل حديثاً" },
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "champagne", hex: "#d9cbb8", name: { en: "Champagne", ar: "شامبانيا" } },
      { id: "onyx", hex: "#262626", name: { en: "Onyx", ar: "أسود أونيكس" } },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1762605135318-f34a993cbcf0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1655222733429-7e4e4df830e3?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-05",
    slug: "pleated-wide-leg-trousers",
    sku: "JL26W-TR05",
    department: "women",
    subCategory: "trousers",
    subCategoryLabel: { en: "Trousers", ar: "بناطيل" },
    title: {
      en: "Pleated wide-leg tailoring trousers",
      ar: "بنطال واسع بكسرات أمامية وتفصيل كلاسيكي",
    },
    description: {
      en: "High-waisted double-pleated trousers tailored in fluid wool-gabardine that elongates the silhouette from desk to dinner.",
      ar: "بنطال بخصر مرتفع وكسرات أمامية مزدوجة من خامة الجابردين الانسيابية يمنح طولاً وأناقة متكاملة طوال اليوم.",
    },
    composition: {
      en: "94% Virgin Wool, 6% Elastane",
      ar: "٩٤٪ صوف بكر، ٦٪ إيلاستين",
    },
    priceEgp: 4200,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "sand", hex: "#c8b9a6", name: { en: "Desert Sand", ar: "رملي دافئ" } },
      { id: "espresso", hex: "#3d2f28", name: { en: "Espresso", ar: "بني داكن" } },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1684262855685-f5bb9aafc792?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617733459995-514e10a50d51?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-06",
    slug: "belted-sand-trench-overcoat",
    sku: "JL26W-CO06",
    department: "women",
    subCategory: "coats-jackets",
    subCategoryLabel: { en: "Coats & Jackets", ar: "معاطف وجواكت" },
    title: {
      en: "Belted sand wool-blend overcoat",
      ar: "معطف طويل بحزام بلون الرمل الطبيعي",
    },
    description: {
      en: "Wrap silhouette with tie waist belt and wide storm lapels. Soft brushed finish in J.Lamartine's signature warm sand tone.",
      ar: "تصميم ملفوف بحزام خصر أنيق وياقة عريضة، بملمس ناعم دافئ ولون رملي طبيعي يميّز إطلالات J.Lamartine.",
    },
    composition: {
      en: "85% Wool, 15% Silk · Unlined double-faced weave",
      ar: "٨٥٪ صوف، ١٥٪ حرير · نسيج مزدوج الوجه",
    },
    priceEgp: 10900,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "sand", hex: "#d1c1ae", name: { en: "Warm Sand", ar: "رملي فاتح" } },
      { id: "taupe", hex: "#71685f", name: { en: "Stone Brown", ar: "بني حجري" } },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1762605135012-56a59a059e60?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1550872199-63f4382fe925?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-07",
    slug: "soft-boucle-cardigan-ivory",
    sku: "JL26W-KN07",
    department: "women",
    subCategory: "knitwear",
    subCategoryLabel: { en: "Knitwear", ar: "تريكو" },
    title: {
      en: "Soft brushed cardigan in ivory",
      ar: "كارديجان ناعم باللون العاجي",
    },
    description: {
      en: "Lightweight tactile knit layered effortlessly over crisp cotton shirting or silk camisoles.",
      ar: "كارديجان خفيف بملمس فائق النعومة مثالي للتنسيق فوق القمصان القطنية أو الإطلالات المسائية الهادئة.",
    },
    composition: {
      en: "60% Fine Wool, 25% Mohair, 15% Polyamide",
      ar: "٦٠٪ صوف فاخر، ٢٥٪ موهير، ١٥٪ بولي أميد",
    },
    priceEgp: 4400,
    isNewArrival: false,
    isWinterEdit: true,
    colors: [
      { id: "ivory", hex: "#f1f0ef", name: { en: "Ivory", ar: "عاجي" } },
      { id: "blush", hex: "#d4c5c4", name: { en: "Muted Rose", ar: "وردي هادئ" } },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1608821283760-4c304c7e65f4?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "w-08",
    slug: "minimalist-linen-blend-column-dress",
    sku: "JL26W-DR08",
    department: "women",
    subCategory: "dresses",
    subCategoryLabel: { en: "Dresses & Jumpsuits", ar: "فساتين وجمبسوت" },
    title: {
      en: "Minimalist column midi dress",
      ar: "فستان ميدي بقصّة مستقيمة ناعمة",
    },
    description: {
      en: "Clean neckline and architectural drape crafted for effortless transition from sunlit resorts to evening gatherings.",
      ar: "تصميم بسيط بخطوط نظيفة وقصّة مستقيمة تمنحك أناقة عصرية ناعمة من الصباح حتى المساء.",
    },
    composition: {
      en: "65% Viscose, 35% Fine Linen",
      ar: "٦٥٪ فيسكوز، ٣٥٪ كتان فاخر",
    },
    priceEgp: 5600,
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "alabaster", hex: "#efece7", name: { en: "Alabaster", ar: "ألاباستر" } },
      { id: "olive", hex: "#537876", name: { en: "Deep Sage", ar: "أخضر رمادي" } },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1655222733429-7e4e4df830e3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617733401065-c7bdf0b33417?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  // MEN
  {
    id: "m-01",
    slug: "mens-double-breasted-navy-peacoat",
    sku: "JL26M-CO01",
    department: "men",
    subCategory: "coats-jackets",
    subCategoryLabel: { en: "Coats & Jackets", ar: "معاطف وجواكت" },
    title: {
      en: "Double-breasted wool blend overcoat",
      ar: "معطف رجالي مزدوج الصدر من الصوف الفاخر",
    },
    description: {
      en: "Structured masculine proportions softened by brushed wool flannel, broad notch lapels, and horn-effect buttons.",
      ar: "قصّة رجالية متقنة من صوف الفلانيل الناعم مع ياقة عريضة وأزرار كلاسيكية تمنحك حضوراً راقياً في الشتاء.",
    },
    composition: {
      en: "85% Virgin Wool, 15% Cashmere · Bemberg lining",
      ar: "٨٥٪ صوف بكر، ١٥٪ كشمير · بطانة فاخرة",
    },
    priceEgp: 11200,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "midnight", hex: "#232c38", name: { en: "Midnight Navy", ar: "كحلي داكن" } },
      { id: "camel", hex: "#9c7e63", name: { en: "Camel", ar: "كاميل" } },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1619603364904-c0498317e145?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "m-02",
    slug: "mens-unstructured-flannel-blazer",
    sku: "JL26M-BL02",
    department: "men",
    subCategory: "blazers",
    subCategoryLabel: { en: "Blazers & Tailoring", ar: "بليزرات وتفصيل" },
    title: {
      en: "Unstructured wool-flannel blazer",
      ar: "بليزر رجالي صوف فلانيل بقصّة مريحة",
    },
    description: {
      en: "Featherlight half-canvas construction delivers natural shoulder drape and crisp refinement for business and evening wear.",
      ar: "تفصيل خفيف الوزن يجمع بين فخامة البليزر الكلاسيكي وراحة الحركة اليومية للعمل والمناسبات المسائية.",
    },
    composition: {
      en: "96% Super 130s Wool, 4% Cashmere",
      ar: "٩٦٪ صوف سوبر ١٣٠، ٤٪ كشمير",
    },
    priceEgp: 8650,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "slate", hex: "#33485b", name: { en: "Slate Blue", ar: "أزرق أردوازي" } },
      { id: "charcoal", hex: "#333333", name: { en: "Charcoal", ar: "رمادي فحمي" } },
    ],
    sizes: ["46", "48", "50", "52", "54"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "m-03",
    slug: "mens-cable-knit-merino-turtleneck",
    sku: "JL26M-KN03",
    department: "men",
    subCategory: "knitwear",
    subCategoryLabel: { en: "Knitwear", ar: "تريكو وبلوفرات" },
    title: {
      en: "Fine merino wool knit sweater",
      ar: "بلوفر صوف ميرينو ناعم للرجال",
    },
    description: {
      en: "Soft brushed merino knit engineered to layer smoothly under blazers or stand alone with tailored wool trousers.",
      ar: "بلوفر صوف ميرينو فائق النعومة مصمم للارتداء تحت البليزر أو منفرداً مع بنطال كلاسيكي لإطلالة شتوية متكاملة.",
    },
    composition: {
      en: "100% Extra-Fine Merino Wool",
      ar: "١٠٠٪ صوف ميرينو فائق النعومة",
    },
    priceEgp: 4650,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "ecru", hex: "#e4ded5", name: { en: "Ecru", ar: "أوف وايت" } },
      { id: "taupe", hex: "#71685f", name: { en: "Warm Taupe", ar: "رمادي دافئ" } },
      { id: "charcoal", hex: "#262626", name: { en: "Charcoal", ar: "فحمي" } },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "m-04",
    slug: "mens-suede-bomber-field-jacket",
    sku: "JL26M-JK04",
    department: "men",
    subCategory: "coats-jackets",
    subCategoryLabel: { en: "Coats & Jackets", ar: "معاطف وجواكت" },
    title: {
      en: "Supple leather bomber jacket",
      ar: "جاكيت بومبر جلدي فاخر للرجال",
    },
    description: {
      en: "Minimalist collared blouson cut from full-grain matte leather with discreet zip pockets and ribbed knit hem.",
      ar: "جاكيت بومبر بتصميم نظيف من الجلد الطبيعي المطفي مع جيوب مخفية وتشطيب متقن لإطلالة كاجوال فاخرة.",
    },
    composition: {
      en: "100% Genuine Calfskin Leather · Cotton twill lining",
      ar: "١٠٠٪ جلد طبيعي فاخر · بطانة قطنية ناعمة",
    },
    priceEgp: 13500,
    badge: { en: "NEW ARRIVAL", ar: "وصل حديثاً" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "espresso", hex: "#3c2a21", name: { en: "Dark Espresso", ar: "بني إسبريسو" } },
      { id: "black", hex: "#262626", name: { en: "Matte Black", ar: "أسود مطفي" } },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "m-05",
    slug: "mens-egyptian-cotton-dress-shirt",
    sku: "JL26M-SH05",
    department: "men",
    subCategory: "shirts",
    subCategoryLabel: { en: "Shirts", ar: "قمصان" },
    title: {
      en: "Long-staple Egyptian cotton shirt",
      ar: "قميص قطن مصري طويل التيلة",
    },
    description: {
      en: "Woven from luminous Egyptian cotton poplin with mother-of-pearl buttons and a relaxed Italian spread collar.",
      ar: "منسوج من أجود القطن المصري طويل التيلة بلمعة هادئة وأزرار صدفية وياقة عصرية متناسقة.",
    },
    composition: {
      en: "100% Long-Staple Egyptian Cotton",
      ar: "١٠٠٪ قطن مصري طويل التيلة",
    },
    priceEgp: 2950,
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "white", hex: "#fafafa", name: { en: "Crisp White", ar: "أبيض نقي" } },
      { id: "sky", hex: "#c6d2dc", name: { en: "Mist Blue", ar: "أزرق سماوي هادئ" } },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "m-06",
    slug: "mens-tailored-three-piece-suit",
    sku: "JL26M-SU06",
    department: "men",
    subCategory: "blazers",
    subCategoryLabel: { en: "Blazers & Tailoring", ar: "بليزرات وتفصيل" },
    title: {
      en: "Tailored charcoal wool suit",
      ar: "بدلة رجالية صوف باللون الرمادي الفحمي",
    },
    description: {
      en: "Timeless single-breasted tailoring with slim tapered trousers, crafted for boardroom presence and formal occasions.",
      ar: "بدلة كلاسيكية بتفصيل متقن وقصّة عصرية أنيقة تجمع بين الوقار والراحة في المناسبات الرسمية والاجتماعات.",
    },
    composition: {
      en: "100% Virgin Wool · Dry clean only",
      ar: "١٠٠٪ صوف بكر فاخر · تنظيف جاف",
    },
    priceEgp: 14900,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: false,
    isWinterEdit: true,
    colors: [
      { id: "charcoal", hex: "#2f3136", name: { en: "Charcoal", ar: "رمادي فحمي" } },
      { id: "navy", hex: "#253447", name: { en: "Deep Navy", ar: "كحلي" } },
    ],
    sizes: ["46", "48", "50", "52", "54", "56"],
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  // KIDS
  {
    id: "k-01",
    slug: "kids-heritage-knit-cardigan-set",
    sku: "JL26K-KN01",
    department: "kids",
    subCategory: "junior-knitwear",
    subCategoryLabel: { en: "Junior Knitwear", ar: "تريكو أطفال" },
    title: {
      en: "Junior soft wool knit sweater",
      ar: "بلوفر تريكو ناعم للأطفال",
    },
    description: {
      en: "Gentle itch-free cotton-merino knit designed for warm weekend comfort with timeless J.Lamartine neutral tones.",
      ar: "تريكو فائق النعومة من القطن والصوف اللطيف على بشرة الأطفال، بألوان محايدة دافئة تناسب كل الأوقات.",
    },
    composition: {
      en: "75% Organic Cotton, 25% Fine Merino",
      ar: "٧٥٪ قطن عضوي، ٢٥٪ صوف ميرينو ناعم",
    },
    priceEgp: 2250,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "oat", hex: "#d6cabd", name: { en: "Soft Oat", ar: "بيج ناعم" } },
      { id: "stone", hex: "#8d8277", name: { en: "Warm Stone", ar: "رمادي دافئ" } },
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "k-02",
    slug: "kids-camel-winter-duffle-coat",
    sku: "JL26K-CO02",
    department: "kids",
    subCategory: "junior-outerwear",
    subCategoryLabel: { en: "Junior Outerwear", ar: "معاطف أطفال" },
    title: {
      en: "Junior tailored camel winter coat",
      ar: "معطف شتوي أنيق للأطفال بلون الكاميل",
    },
    description: {
      en: "Warm quilted-lined wool coat crafted for winter outings, matching our adult Winter Edit palette.",
      ar: "معطف شتوي دافئ ببطانة مريحة يتناغم مع لوحة ألوان إصدار الشتاء للكبار لإطلالة عائلية متناسقة.",
    },
    composition: {
      en: "70% Wool, 30% Recycled Fibers · Quilted cotton lining",
      ar: "٧٠٪ صوف، ٣٠٪ ألياف ناعمة · بطانة قطنية دافئة",
    },
    priceEgp: 3650,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "camel", hex: "#a88766", name: { en: "Camel", ar: "كاميل" } },
      { id: "navy", hex: "#283548", name: { en: "Navy", ar: "كحلي" } },
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y", "14Y"],
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "k-03",
    slug: "girls-pleated-occasion-dress",
    sku: "JL26K-DR03",
    department: "kids",
    subCategory: "girls",
    subCategoryLabel: { en: "Girls", ar: "بنات" },
    title: {
      en: "Girls delicate pleated occasion dress",
      ar: "فستان بناتي بكسرات رقيقة للمناسبات",
    },
    description: {
      en: "Breathable cotton-voile lining with soft pleated skirt tailored for festive family occasions.",
      ar: "فستان أنيق ببطانة قطنية مريحة وتنورة بكسرات ناعمة للمناسبات العائلية والاحتفالات.",
    },
    composition: {
      en: "100% Combed Cotton",
      ar: "١٠٠٪ قطن ممشّط فاخر",
    },
    priceEgp: 2850,
    badge: { en: "NEW ARRIVAL", ar: "وصل حديثاً" },
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "ivory", hex: "#f5f2ed", name: { en: "Ivory", ar: "عاجي" } },
      { id: "rose", hex: "#d4c5c4", name: { en: "Powder Rose", ar: "وردي فاتح" } },
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "k-04",
    slug: "boys-layered-cotton-overshirt-set",
    sku: "JL26K-BO04",
    department: "kids",
    subCategory: "boys",
    subCategoryLabel: { en: "Boys", ar: "أولاد" },
    title: {
      en: "Boys relaxed cotton-twill overshirt",
      ar: "قميص جاكيت أولادي من القطن التويل",
    },
    description: {
      en: "Durable brushed cotton twill built for everyday movement with understated minimal tailoring.",
      ar: "تصميم عملي وأنيق من القطن التويل المتين مناسب للحركة اليومية بتنسيق عصري هادئ.",
    },
    composition: {
      en: "98% Cotton, 2% Elastane",
      ar: "٩٨٪ قطن، ٢٪ إيلاستين",
    },
    priceEgp: 1950,
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "sand", hex: "#c7b8a5", name: { en: "Sand", ar: "رملي" } },
      { id: "sage", hex: "#537876", name: { en: "Sage", ar: "أخضر هادئ" } },
    ],
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y", "14Y"],
    images: [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  // FOOTWEAR
  {
    id: "f-01",
    slug: "espresso-suede-tall-boots",
    sku: "JL26F-BT01",
    department: "footwear",
    subCategory: "boots",
    subCategoryLabel: { en: "Boots", ar: "بوتات" },
    title: {
      en: "Velvety suede knee-high boots",
      ar: "بوت شمواه طويل بلون الإسبريسو",
    },
    description: {
      en: "Sleek pointed silhouette handcrafted in supple calf suede with a balanced mid-stiletto heel and leather sole.",
      ar: "تصميم انسيابي أنيق من جلد الشمواه الطبيعي مع كعب متوازن ونعل جلدي مريح لإطلالات الشتاء.",
    },
    composition: {
      en: "100% Calf Suede · Leather lining & outsole",
      ar: "١٠٠٪ جلد شمواه طبيعي · بطانة ونعل جلدي",
    },
    priceEgp: 6800,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "espresso", hex: "#4a372f", name: { en: "Espresso", ar: "إسبريسو" } },
      { id: "black", hex: "#262626", name: { en: "Black", ar: "أسود" } },
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    images: [
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "f-02",
    slug: "mens-hand-burnished-leather-derbies",
    sku: "JL26F-DR02",
    department: "footwear",
    subCategory: "loafers",
    subCategoryLabel: { en: "Loafers & Derbies", ar: "أحذية كلاسيك" },
    title: {
      en: "Hand-burnished calfskin Oxford shoes",
      ar: "حذاء أوكسفورد رجالي من الجلد الطبيعي",
    },
    description: {
      en: "Refined almond-toe silhouette finished with subtle artisanal patina and cushioned leather insole.",
      ar: "تصميم كلاسيكي أنيق من الجلد الطبيعي بلمعة متوازنة ونعل داخلي مريح للاستخدام الرسمي واليومي.",
    },
    composition: {
      en: "100% Full-Grain Calfskin",
      ar: "١٠٠٪ جلد طبيعي فاخر",
    },
    priceEgp: 5450,
    badge: { en: "NEW ARRIVAL", ar: "وصل حديثاً" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "cognac", hex: "#6b442a", name: { en: "Cognac", ar: "بني كونياك" } },
      { id: "noir", hex: "#262626", name: { en: "Noir", ar: "أسود" } },
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    images: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "f-03",
    slug: "minimalist-court-leather-sneakers",
    sku: "JL26F-SN03",
    department: "footwear",
    subCategory: "sneakers",
    subCategoryLabel: { en: "Sneakers", ar: "سنيكرز" },
    title: {
      en: "Minimalist suede-trim low sneakers",
      ar: "سنيكرز جلدية بتصميم مينيمال هادئ",
    },
    description: {
      en: "Featherweight rubber cup sole paired with tonal matte calfskin and suede heel tab.",
      ar: "نعل خفيف الوزن مع جلد طبيعي مطفي ولمسة شمواه أنيقة لإطلالات الكاجوال الفاخر.",
    },
    composition: {
      en: "Calfskin & Suede Upper · Ultralight Rubber Sole",
      ar: "جلد طبيعي وشمواه · نعل مطاطي فائق الخفة",
    },
    priceEgp: 4350,
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "ivory", hex: "#f1f0ef", name: { en: "Ivory", ar: "عاجي" } },
      { id: "taupe", hex: "#8d8277", name: { en: "Taupe", ar: "رمادي دافئ" } },
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  // BAGS & ACCESSORIES
  {
    id: "a-01",
    slug: "structured-taupe-leather-tote",
    sku: "JL26A-BG01",
    department: "accessories",
    subCategory: "bags",
    subCategoryLabel: { en: "Bags", ar: "حقائب" },
    title: {
      en: "Structured grained-leather city tote",
      ar: "حقيبة توت منظّمة من الجلد الطبيعي",
    },
    description: {
      en: "Generously proportioned architectural tote with suede interior lining, detachable shoulder strap, and brushed metal hardware.",
      ar: "حقيبة يد بمقاس عملي وتصميم معماري أنيق ببطانة شمواه ناعمة وحزام كتف قابل للإزالة.",
    },
    composition: {
      en: "100% Grained Calfskin · Suede lining",
      ar: "١٠٠٪ جلد طبيعي محبّب · بطانة شمواه",
    },
    priceEgp: 7900,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: true,
    isWinterEdit: true,
    colors: [
      { id: "taupe", hex: "#a89888", name: { en: "Warm Taupe", ar: "توب دافئ" } },
      { id: "cognac", hex: "#8a5a3b", name: { en: "Saddle", ar: "بني سادل" } },
    ],
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "a-02",
    slug: "tortoise-acetate-sunglasses",
    sku: "JL26A-EY02",
    department: "accessories",
    subCategory: "eyewear",
    subCategoryLabel: { en: "Eyewear", ar: "نظارات" },
    title: {
      en: "Sculpted acetate sunglasses",
      ar: "نظارة شمسية بإطار أسيتات منحوت",
    },
    description: {
      en: "Timeless lightweight frame with UV400 tinted mineral lenses crafted for sunlit Mediterranean days.",
      ar: "إطار خفيف الوزن بتصميم خالد وعدسات بحماية كاملة UV400 لأيام الشمس المشرقة.",
    },
    composition: {
      en: "Italian Cellulose Acetate · UV400 Polarized Lenses",
      ar: "أسيتات فاخر · عدسات مستقطبة بحماية UV400",
    },
    priceEgp: 3200,
    badge: { en: "NEW ARRIVAL", ar: "وصل حديثاً" },
    isNewArrival: true,
    isWinterEdit: false,
    colors: [
      { id: "tortoise", hex: "#5a3c24", name: { en: "Warm Tortoise", ar: "تورتويس دافئ" } },
      { id: "black", hex: "#262626", name: { en: "Jet Black", ar: "أسود داكن" } },
    ],
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    id: "a-03",
    slug: "fringed-cashmere-wrap-scarf",
    sku: "JL26A-SC03",
    department: "accessories",
    subCategory: "scarves",
    subCategoryLabel: { en: "Scarves", ar: "أوشحة" },
    title: {
      en: "Fringed cashmere-wool wrap scarf",
      ar: "وشاح شتوي من الكشمير والصوف بأطراف ناعمة",
    },
    description: {
      en: "Generously sized brushed winter wrap woven in soft earthy tones for effortless warmth.",
      ar: "شال شتوي واسع بملمس ناعم دافئ وألوان ترابية هادئة يكمل إطلالتك في الأجواء الباردة.",
    },
    composition: {
      en: "50% Cashmere, 50% Extra-Fine Wool",
      ar: "٥٠٪ كشمير، ٥٠٪ صوف فاخر",
    },
    priceEgp: 2650,
    badge: { en: "WINTER EDIT", ar: "إصدار الشتاء" },
    isNewArrival: false,
    isWinterEdit: true,
    colors: [
      { id: "camel", hex: "#b59b82", name: { en: "Soft Camel", ar: "كاميل فاتح" } },
      { id: "grey", hex: "#989898", name: { en: "Heather Grey", ar: "رمادي ناعم" } },
    ],
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=1200&q=85",
    ],
  },
];

export function getProductsByCollection(collection: string): Product[] {
  switch (collection) {
    case "new-arrivals":
      return PRODUCTS.filter((p) => p.isNewArrival);
    case "winter-edit":
      return PRODUCTS.filter((p) => p.isWinterEdit);
    case "women":
      return PRODUCTS.filter((p) => p.department === "women");
    case "men":
      return PRODUCTS.filter((p) => p.department === "men");
    case "kids":
      return PRODUCTS.filter((p) => p.department === "kids");
    case "footwear":
      return PRODUCTS.filter((p) => p.department === "footwear");
    case "accessories":
      return PRODUCTS.filter((p) => p.department === "accessories");
    default:
      return PRODUCTS;
  }
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCollectionMeta(collection: string): {
  title: { en: string; ar: string };
  editorialImage: string;
  subCategories: { key: string; label: { en: string; ar: string } }[];
} {
  switch (collection) {
    case "women":
      return {
        title: { en: "Women", ar: "حريمي" },
        editorialImage: HERO_MEDIA.editorialWomen,
        subCategories: [
          { key: "coats-jackets", label: { en: "COATS & JACKETS", ar: "معاطف وجواكت" } },
          { key: "knitwear", label: { en: "KNITWEAR", ar: "تريكو" } },
          { key: "dresses", label: { en: "DRESSES & JUMPSUITS", ar: "فساتين وجمبسوت" } },
          { key: "blazers", label: { en: "BLAZERS", ar: "بليزرات" } },
          { key: "trousers", label: { en: "TROUSERS", ar: "بناطيل" } },
        ],
      };
    case "men":
      return {
        title: { en: "Men", ar: "رجالي" },
        editorialImage: HERO_MEDIA.editorialMen,
        subCategories: [
          { key: "coats-jackets", label: { en: "COATS & JACKETS", ar: "معاطف وجواكت" } },
          { key: "blazers", label: { en: "BLAZERS & TAILORING", ar: "بليزرات وتفصيل" } },
          { key: "knitwear", label: { en: "KNITWEAR", ar: "تريكو" } },
          { key: "shirts", label: { en: "SHIRTS", ar: "قمصان" } },
        ],
      };
    case "kids":
      return {
        title: { en: "Kids", ar: "أطفال" },
        editorialImage: HERO_MEDIA.editorialKids,
        subCategories: [
          { key: "junior-knitwear", label: { en: "KNITWEAR", ar: "تريكو أطفال" } },
          { key: "junior-outerwear", label: { en: "OUTERWEAR", ar: "معاطف وجواكت" } },
          { key: "girls", label: { en: "GIRLS", ar: "بنات" } },
          { key: "boys", label: { en: "BOYS", ar: "أولاد" } },
        ],
      };
    case "footwear":
      return {
        title: { en: "Footwear", ar: "أحذية" },
        editorialImage:
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85",
        subCategories: [
          { key: "boots", label: { en: "BOOTS", ar: "بوتات" } },
          { key: "loafers", label: { en: "LOAFERS & DERBIES", ar: "أحذية كلاسيك" } },
          { key: "sneakers", label: { en: "SNEAKERS", ar: "سنيكرز" } },
        ],
      };
    case "accessories":
      return {
        title: { en: "Bags & Accessories", ar: "شنط وإكسسوارات" },
        editorialImage: HERO_MEDIA.editorialAccessories,
        subCategories: [
          { key: "bags", label: { en: "BAGS", ar: "حقائب" } },
          { key: "eyewear", label: { en: "EYEWEAR", ar: "نظارات" } },
          { key: "scarves", label: { en: "SCARVES", ar: "أوشحة" } },
        ],
      };
    case "winter-edit":
      return {
        title: { en: "Winter Edit", ar: "إصدار الشتاء" },
        editorialImage: HERO_MEDIA.editorialWomen,
        subCategories: [
          { key: "coats-jackets", label: { en: "COATS & JACKETS", ar: "معاطف وجواكت" } },
          { key: "knitwear", label: { en: "KNITWEAR", ar: "تريكو" } },
          { key: "blazers", label: { en: "BLAZERS", ar: "بليزرات" } },
          { key: "boots", label: { en: "BOOTS", ar: "بوتات" } },
        ],
      };
    default:
      return {
        title: { en: "New Arrivals", ar: "وصل حديثاً" },
        editorialImage: HERO_MEDIA.editorialWomen,
        subCategories: [
          { key: "coats-jackets", label: { en: "COATS & JACKETS", ar: "معاطف وجواكت" } },
          { key: "knitwear", label: { en: "KNITWEAR", ar: "تريكو" } },
          { key: "blazers", label: { en: "BLAZERS", ar: "بليزرات" } },
          { key: "dresses", label: { en: "DRESSES", ar: "فساتين" } },
          { key: "bags", label: { en: "BAGS", ar: "حقائب" } },
        ],
      };
  }
}
