import type { Category, Locale } from "./products";

export const categories: Category[] = [
  "hearing-aids",
  "earbuds",
  "headphones",
  "hearing-protection",
  "accessories",
];

const messages = {
  "en-MY": {
    brand: "Demant Audio",
    listingTitle: "Find your kind of clarity",
    listingIntro: "Everyday audio and hearing care, made to fit your life.",
    allCategories: "All products",
    categories: {
      "hearing-aids": "Hearing aids",
      earbuds: "Earbuds",
      headphones: "Headphones",
      "hearing-protection": "Hearing protection",
      accessories: "Accessories",
    },
    showing: (count: number) => `${count} ${count === 1 ? "product" : "products"} found`,
    previous: "Previous",
    next: "Next",
    page: (current: number, total: number) => `Page ${current} of ${total}`,
    emptyTitle: "Nothing in this collection yet",
    emptyBody: "Try another category to find the right sound for you.",
    details: "View details",
    back: "Back to results",
    summarize: "Summarize",
    cancel: "Cancel",
    retry: "Retry",
    waiting: "Preparing your summary…",
    summaryError: "We couldn't create a summary just now. Please try again.",
    cancelled: "Summary cancelled.",
    summaryLabel: "Product summary",
    summaryIntro: (name: string, category: string, price: number) =>
      `${name} is a ${category} pick, priced at MYR ${price}.`,
    summaryAdvice:
      "Consider the fit, features and your listening routine when deciding if it is right for you.",
    notFoundTitle: "We couldn't find that product",
    notFoundBody: "It may have moved or is no longer available. Browse the catalogue to discover something new.",
    browse: "Browse products",
    missingTitle: "This page isn't here",
    missingBody: "The locale or page you requested isn't available.",
  },
  "ms-MY": {
    brand: "Demant Audio",
    listingTitle: "Temui kejelasan pilihan anda",
    listingIntro: "Audio dan penjagaan pendengaran harian, sesuai untuk kehidupan anda.",
    allCategories: "Semua produk",
    categories: {
      "hearing-aids": "Alat bantu dengar",
      earbuds: "Fon putik",
      headphones: "Fon kepala",
      "hearing-protection": "Perlindungan pendengaran",
      accessories: "Aksesori",
    },
    showing: (count: number) => `${count} produk ditemui`,
    previous: "Sebelumnya",
    next: "Seterusnya",
    page: (current: number, total: number) => `Halaman ${current} daripada ${total}`,
    emptyTitle: "Tiada produk dalam koleksi ini",
    emptyBody: "Cuba kategori lain untuk mencari bunyi yang sesuai untuk anda.",
    details: "Lihat butiran",
    back: "Kembali ke hasil",
    summarize: "Ringkaskan",
    cancel: "Batal",
    retry: "Cuba lagi",
    waiting: "Ringkasan sedang disediakan…",
    summaryError: "Ringkasan tidak dapat disediakan sekarang. Sila cuba lagi.",
    cancelled: "Ringkasan dibatalkan.",
    summaryLabel: "Ringkasan produk",
    summaryIntro: (name: string, category: string, price: number) =>
      `${name} ialah pilihan ${category}, berharga MYR ${price}.`,
    summaryAdvice:
      "Pertimbangkan kesesuaian, ciri-ciri dan rutin pendengaran anda sebelum memutuskan.",
    notFoundTitle: "Produk tidak ditemui",
    notFoundBody: "Produk ini mungkin telah dipindahkan atau tidak lagi tersedia. Lihat katalog untuk pilihan lain.",
    browse: "Lihat produk",
    missingTitle: "Halaman ini tiada",
    missingBody: "Bahasa atau halaman yang diminta tidak tersedia.",
  },
  "zh-MY": {
    brand: "Demant Audio",
    listingTitle: "找到清晰聆听的方式",
    listingIntro: "精选日常音频与听力护理，贴合生活所需。",
    allCategories: "所有产品",
    categories: {
      "hearing-aids": "助听器",
      earbuds: "耳塞式耳机",
      headphones: "头戴式耳机",
      "hearing-protection": "听力保护",
      accessories: "配件",
    },
    showing: (count: number) => `找到 ${count} 件产品`,
    previous: "上一页",
    next: "下一页",
    page: (current: number, total: number) => `第 ${current} 页，共 ${total} 页`,
    emptyTitle: "此分类暂无产品",
    emptyBody: "试试其他分类，找到适合您的聆听体验。",
    details: "查看详情",
    back: "返回搜索结果",
    summarize: "生成摘要",
    cancel: "取消",
    retry: "重试",
    waiting: "正在准备摘要…",
    summaryError: "暂时无法生成摘要，请重试。",
    cancelled: "摘要已取消。",
    summaryLabel: "产品摘要",
    summaryIntro: (name: string, category: string, price: number) =>
      `${name} 是一款 ${category}，价格为 MYR ${price}。`,
    summaryAdvice: "请选择前，请考虑佩戴舒适度、功能以及您的日常聆听习惯。",
    notFoundTitle: "找不到该产品",
    notFoundBody: "产品可能已移动或暂时下架。浏览目录，发现其他选择。",
    browse: "浏览产品",
    missingTitle: "页面不存在",
    missingBody: "您请求的语言或页面不可用。",
  },
} satisfies Record<
  Locale,
  {
    brand: string;
    listingTitle: string;
    listingIntro: string;
    allCategories: string;
    categories: Record<Category, string>;
    showing: (count: number) => string;
    previous: string;
    next: string;
    page: (current: number, total: number) => string;
    emptyTitle: string;
    emptyBody: string;
    details: string;
    back: string;
    summarize: string;
    cancel: string;
    retry: string;
    waiting: string;
    summaryError: string;
    cancelled: string;
    summaryLabel: string;
    summaryIntro: (name: string, category: string, price: number) => string;
    summaryAdvice: string;
    notFoundTitle: string;
    notFoundBody: string;
    browse: string;
    missingTitle: string;
    missingBody: string;
  }
>;

export function getMessages(locale: Locale) {
  return messages[locale];
}
