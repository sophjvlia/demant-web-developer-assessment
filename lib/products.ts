export const SUPPORTED_LOCALES = ["en-MY", "ms-MY", "zh-MY"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type Category =
  | "hearing-aids"
  | "earbuds"
  | "headphones"
  | "hearing-protection"
  | "accessories";

export interface Product {
  slug: string;
  name: string;
  summary: string;
  category: Category;
  price: number;
  currency: "MYR";
  image: {
    url: string;
    alt: string;
    width: number;
    height: number;
  };
  updatedAt: string;
}

interface ProductSeed {
  slug: string;
  category: Category;
  price: number;
  name: Record<Locale, string>;
}

const seeds: ProductSeed[] = [
  { slug: "fail-safe-hearing-protectors", category: "hearing-protection", price: 189, name: { "en-MY": "Fail-Safe Hearing Protectors", "ms-MY": "Pelindung Pendengaran Fail-Safe", "zh-MY": "Fail-Safe 听力保护器" } },
  { slug: "clarity-pro-rechargeable", category: "hearing-aids", price: 3290, name: { "en-MY": "Clarity Pro Rechargeable", "ms-MY": "Clarity Pro Boleh Dicas Semula", "zh-MY": "Clarity Pro 充电式助听器" } },
  { slug: "clarity-mini-connect", category: "hearing-aids", price: 2490, name: { "en-MY": "Clarity Mini Connect", "ms-MY": "Clarity Mini Connect", "zh-MY": "Clarity Mini Connect 助听器" } },
  { slug: "serene-open-fit", category: "hearing-aids", price: 2790, name: { "en-MY": "Serene Open-Fit Hearing Aid", "ms-MY": "Alat Bantu Dengar Serene Open-Fit", "zh-MY": "Serene 开放式助听器" } },
  { slug: "aurora-ric-hearing-aid", category: "hearing-aids", price: 3890, name: { "en-MY": "Aurora RIC Hearing Aid", "ms-MY": "Alat Bantu Dengar Aurora RIC", "zh-MY": "Aurora RIC 助听器" } },
  { slug: "everyday-hearing-amplifier", category: "hearing-aids", price: 459, name: { "en-MY": "Everyday Hearing Amplifier", "ms-MY": "Penguat Pendengaran Harian", "zh-MY": "日常声音增强器" } },
  { slug: "breeze-bluetooth-earbuds", category: "earbuds", price: 329, name: { "en-MY": "Breeze Bluetooth Earbuds", "ms-MY": "Fon Putik Bluetooth Breeze", "zh-MY": "Breeze 蓝牙耳塞" } },
  { slug: "breeze-pro-noise-cancelling", category: "earbuds", price: 599, name: { "en-MY": "Breeze Pro Noise Cancelling Buds", "ms-MY": "Fon Putik Pembatal Bunyi Breeze Pro", "zh-MY": "Breeze Pro 降噪耳塞" } },
  { slug: "pulse-sport-earbuds", category: "earbuds", price: 249, name: { "en-MY": "Pulse Sport Earbuds", "ms-MY": "Fon Putik Sukan Pulse", "zh-MY": "Pulse 运动耳塞" } },
  { slug: "pocket-audio-translator", category: "earbuds", price: 799, name: { "en-MY": "Pocket Audio Translator", "ms-MY": "Penterjemah Audio Poket", "zh-MY": "口袋音频翻译器" } },
  { slug: "calm-sleep-buds", category: "earbuds", price: 389, name: { "en-MY": "Calm Sleep Buds", "ms-MY": "Fon Putik Tidur Tenang", "zh-MY": "Calm 睡眠耳塞" } },
  { slug: "studio-one-wireless", category: "headphones", price: 749, name: { "en-MY": "Studio One Wireless Headphones", "ms-MY": "Fon Kepala Wayarles Studio One", "zh-MY": "Studio One 无线耳机" } },
  { slug: "studio-max-over-ear", category: "headphones", price: 1199, name: { "en-MY": "Studio Max Over-Ear", "ms-MY": "Fon Kepala Studio Max", "zh-MY": "Studio Max 头戴式耳机" } },
  { slug: "commute-lite-headphones", category: "headphones", price: 429, name: { "en-MY": "Commute Lite Headphones", "ms-MY": "Fon Kepala Commute Lite", "zh-MY": "Commute Lite 通勤耳机" } },
  { slug: "focus-anc-headphones", category: "headphones", price: 899, name: { "en-MY": "Focus ANC Headphones", "ms-MY": "Fon Kepala Focus ANC", "zh-MY": "Focus ANC 降噪耳机" } },
  { slug: "junior-volume-limited-headphones", category: "headphones", price: 199, name: { "en-MY": "Junior Volume-Limited Headphones", "ms-MY": "Fon Kepala Junior Had Kelantangan", "zh-MY": "Junior 儿童限音耳机" } },
  { slug: "comfort-earplugs", category: "hearing-protection", price: 69, name: { "en-MY": "Comfort Reusable Earplugs", "ms-MY": "Penyumbat Telinga Boleh Guna Semula", "zh-MY": "舒适可重复使用耳塞" } },
  { slug: "concert-filter-earplugs", category: "hearing-protection", price: 129, name: { "en-MY": "Concert Filter Earplugs", "ms-MY": "Penyumbat Telinga Penapis Konsert", "zh-MY": "音乐会滤音耳塞" } },
  { slug: "workshop-ear-defenders", category: "hearing-protection", price: 159, name: { "en-MY": "Workshop Ear Defenders", "ms-MY": "Pelindung Telinga Bengkel", "zh-MY": "工坊耳罩式护耳器" } },
  { slug: "kids-soft-earmuffs", category: "hearing-protection", price: 139, name: { "en-MY": "Kids Soft Earmuffs", "ms-MY": "Pelindung Telinga Lembut Kanak-kanak", "zh-MY": "儿童柔软护耳罩" } },
  { slug: "travel-noise-shield", category: "hearing-protection", price: 99, name: { "en-MY": "Travel Noise Shield", "ms-MY": "Pelindung Bunyi Perjalanan", "zh-MY": "旅行隔音耳塞" } },
  { slug: "wireless-charging-case", category: "accessories", price: 159, name: { "en-MY": "Wireless Charging Case", "ms-MY": "Sarung Pengecas Wayarles", "zh-MY": "无线充电盒" } },
  { slug: "soft-touch-ear-tips", category: "accessories", price: 39, name: { "en-MY": "Soft-Touch Ear Tips Set", "ms-MY": "Set Hujung Telinga Lembut", "zh-MY": "柔软耳塞套装" } },
  { slug: "portable-audio-cleaner", category: "accessories", price: 59, name: { "en-MY": "Portable Audio Care Kit", "ms-MY": "Kit Penjagaan Audio Mudah Alih", "zh-MY": "便携音频清洁套装" } },
  { slug: "usb-c-audio-adapter", category: "accessories", price: 49, name: { "en-MY": "USB-C Audio Adapter", "ms-MY": "Penyesuai Audio USB-C", "zh-MY": "USB-C 音频转接器" } },
  { slug: "over-ear-replacement-cushions", category: "accessories", price: 89, name: { "en-MY": "Over-Ear Replacement Cushions", "ms-MY": "Kusyen Ganti Fon Kepala", "zh-MY": "头戴耳机替换耳垫" } },
  { slug: "hearing-aid-drying-case", category: "accessories", price: 219, name: { "en-MY": "Hearing Aid Drying Case", "ms-MY": "Bekas Pengering Alat Bantu Dengar", "zh-MY": "助听器干燥盒" } },
  { slug: "breeze-open-earbuds", category: "earbuds", price: 279, name: { "en-MY": "Breeze Open-Ear Earbuds", "ms-MY": "Fon Putik Terbuka Breeze", "zh-MY": "Breeze 开放式耳机" } },
  { slug: "clarity-pocket-remote", category: "hearing-aids", price: 349, name: { "en-MY": "Clarity Pocket Remote", "ms-MY": "Alat Kawalan Poket Clarity", "zh-MY": "Clarity 便携遥控器" } },
  { slug: "studio-fold-bluetooth", category: "headphones", price: 529, name: { "en-MY": "Studio Fold Bluetooth Headphones", "ms-MY": "Fon Kepala Bluetooth Studio Fold", "zh-MY": "Studio Fold 蓝牙耳机" } },
  { slug: "quiet-work-earplugs", category: "hearing-protection", price: 79, name: { "en-MY": "Quiet Work Earplugs", "ms-MY": "Penyumbat Telinga Kerja Senyap", "zh-MY": "Quiet Work 工作耳塞" } },
];

const categorySummary: Record<Locale, Record<Category, string>> = {
  "en-MY": {
    "hearing-aids": "Designed to make everyday conversations clearer with comfortable, dependable hearing support.",
    earbuds: "Enjoy clear, balanced listening in a compact design made for daily routines.",
    headphones: "Comfortable listening with thoughtful sound tuning for work, travel, and downtime.",
    "hearing-protection": "Help reduce unwanted noise while keeping comfort in mind for longer wear.",
    accessories: "A practical audio companion made to keep your listening setup comfortable and ready.",
  },
  "ms-MY": {
    "hearing-aids": "Direka untuk membantu perbualan harian kedengaran lebih jelas dengan sokongan pendengaran yang selesa.",
    earbuds: "Nikmati audio yang jelas dan seimbang dalam reka bentuk ringkas untuk kegunaan harian.",
    headphones: "Pendengaran yang selesa dengan talaan bunyi sesuai untuk kerja, perjalanan dan rehat.",
    "hearing-protection": "Membantu mengurangkan bunyi yang tidak diingini dengan keselesaan untuk pemakaian lebih lama.",
    accessories: "Pelengkap audio praktikal untuk memastikan persediaan mendengar anda selesa dan sentiasa bersedia.",
  },
  "zh-MY": {
    "hearing-aids": "专为日常对话设计，提供清晰、舒适且可靠的听力支持。",
    earbuds: "小巧设计带来清晰均衡的音效，适合日常使用。",
    headphones: "舒适聆听体验与细致调音，适合工作、出行和休闲。",
    "hearing-protection": "帮助减少不必要的噪音，并兼顾长时间佩戴的舒适感。",
    accessories: "实用的音频配件，让您的聆听设备保持舒适并随时可用。",
  },
};

const imageForCategory: Record<Category, string> = {
  "hearing-aids": "/images/hearing-aids.svg",
  earbuds: "/images/earbuds.svg",
  headphones: "/images/headphones.svg",
  "hearing-protection": "/images/hearing-protection.svg",
  accessories: "/images/accessories.svg",
};

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getProducts(locale: Locale): Product[] {
  return seeds.map((seed, index) => ({
    slug: seed.slug,
    name: seed.name[locale],
    summary: `${categorySummary[locale][seed.category]} ${seed.name[locale]} is selected for thoughtful design and dependable everyday use.`,
    category: seed.category,
    price: seed.price,
    currency: "MYR",
    image: {
      url: imageForCategory[seed.category],
      alt: seed.name[locale],
      width: 960,
      height: 720,
    },
    updatedAt: `2026-02-${String((index % 28) + 1).padStart(2, "0")}T09:00:00.000Z`,
  }));
}

export function findProduct(slug: string, locale: Locale): Product | undefined {
  return getProducts(locale).find((product) => product.slug === slug);
}

export interface ProductPage {
  items: Product[];
  totalPages: number;
  currentPage: number;
}

export function paginateProducts(
  products: Product[],
  page: number,
  pageSize: number,
): ProductPage {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("pageSize must be a positive integer");
  }

  const totalPages = Math.ceil(products.length / pageSize);
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = totalPages === 0 ? 1 : Math.min(Math.max(requestedPage, 1), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: products.slice(start, start + pageSize),
    totalPages,
    currentPage,
  };
}
