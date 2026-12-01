// Facts of the client only (veon/client.json). Nothing here is invented: every value has a W-F id or a contacts field.
export const base = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
export const img = (name: string): string => `${base}images/${name}`;

export const FUTURE_NOTE = "Розділ у розробці";

export const phone = { label: "+38 099 15 99 999", href: "tel:+380991599999" };
export const email = { label: "sales@9elementiv.com", href: "mailto:sales@9elementiv.com" };
export const mapUrl = "http://goo.gl/maps/SJezcHkqPVHmHpp69";

export interface Channel { label: string; href: string; }
// company.contacts.messengers
export const messengers: Channel[] = [
  { label: "Viber", href: "viber://pa?chatURI=9elementivcom" },
  { label: "Telegram", href: "https://t.me/NineElements_bot" },
  { label: "WhatsApp", href: "https://wa.me/380991599999" },
  { label: "Messenger", href: "https://m.me/9elementiv" },
  { label: "Instagram Direct", href: "https://ig.me/m/9elementiv" },
];
// socials (confirmed)
export const socials: Channel[] = [
  { label: "Instagram", href: "https://www.instagram.com/9elementiv/" },
  { label: "Facebook", href: "https://www.facebook.com/9elementiv" },
  { label: "TikTok", href: "https://www.tiktok.com/@9elementiv" },
  { label: "YouTube ODA Development", href: "https://www.youtube.com/channel/UCFrA29xFWWAy-xln7s22Z4A" },
];

export interface NavItem { id: string; label: string; }
export const nav: NavItem[] = [
  { id: "houses", label: "Будинки" },
  { id: "place", label: "Локація" },
  { id: "infrastructure", label: "Інфраструктура" },
  { id: "progress", label: "Хід будівництва" },
  { id: "developer", label: "Забудовник" },
  { id: "contact", label: "Контакти" },
];

// W-F005 + products_services[0]: 10 models, 112–430 m²; 184/185 as on the client's card (W-F015)
export const models: { area: number; label: string }[] = [
  { area: 112, label: "112" },
  { area: 134, label: "134" },
  { area: 165, label: "165" },
  { area: 166, label: "166" },
  { area: 176, label: "176" },
  { area: 185, label: "184/185" },
  { area: 288, label: "288" },
  { area: 292, label: "292" },
  { area: 360, label: "360" },
  { area: 430, label: "430" },
];
export const maxArea = 430;

// W-F007
export const ready: { area: string; price: string }[] = [
  { area: "290,6", price: "854 300" },
  { area: "272", price: "950 000" },
];
