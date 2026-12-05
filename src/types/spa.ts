export type LangCode = "vi" | "en" | "ko" | "zh" | "ja" | "ru";

export interface PriceOption {
  id: number;
  code: string;
  price: number;
  durationMinutes: number;
}

export interface ServiceItem {
  id: number;
  key: string;
  groupKey: "massage" | "facial" | "hair" | string;
  imageUrl: string;
  detailLink: string;
  name: string;
  description: string;
  priceOptions: PriceOption[];
}

export interface ServiceMenuEntry {
  title: string;
  slug: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface TopBarConfig {
  address: string;
  hours: string;
  phonePrimary: string;
  phoneSecondary: string;
}

export interface BranchInfo {
  id: number;
  code: "274";
  branchLabel: string;
  title: string;
  streetLabel: string;
  address: string;
  hours: string;
  hotline: string;
  telHref: string;
  ratingText: string;
  reviewCountText: string;
  reviewUrl: string;
  mapUrl: string;
  mapEmbedUrl: string;
  image: string;
  note?: string;
}

export interface HeroSlide {
  imageUrl: string;
  desktopImageUrl?: string;
  mobileImageUrl?: string;
  kicker?: string;
  heading: string;
  subheading: string;
  primaryCta?: string;
  primaryLink?: string;
  secondaryCta?: string;
  secondaryLink?: string;
}

export interface PostTranslation {
  id: number;
  languageId: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string | null;
  thumbnailUrl: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface PostItem {
  id: number;
  status: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  categorySlug?: string;
  translation: PostTranslation;
}

export interface PostCategory {
  id: number;
  name: string;
  slug: string;
}

export interface CmsPageRecord {
  slug: string;
  altSlugs?: string[];
  kind: "service" | "policy" | "combo";
  serviceId?: number;
  title: Record<"vi" | "en", string>;
  seoDescription: Record<"vi" | "en", string>;
  thumbnailUrl?: string;
  contentHtml: Record<"vi" | "en", string>;
}

export interface BookingServiceRow {
  id: string;
  serviceCategoryKey?: string;
  serviceId?: number;
  serviceKey?: string;
  serviceLabel: string;
  optionId?: number;
  duration?: string;
  guests: number;
}

export interface BookingPayload {
  fullName: string;
  phone: string;
  email?: string;
  branchId?: number;
  whatsappId?: string;
  lineId?: string;
  wechatId?: string;
  note?: string;
  langCode: LangCode;
  scheduledAt: string;
  paymentMethod: "cash";
  items: Array<{
    serviceId: number;
    priceOptionId?: number;
    qty: number;
    guests: number;
    duration?: string;
  }>;
}

export interface ConsultationPayload {
  fullName: string;
  phone: string;
  contactMethod: "call" | "zalo" | "whatsapp" | "kakao" | "line" | "wechat";
  branch: "274" | "unspecified";
  note?: string;
  langCode: LangCode;
}
