/**
 * Shop facts — Instagram @c.o.s.m.e.t.o.s_t.u.t («КОСМЕТОС 💄 косметика · догляд · аксесуари», ~122K).
 * Profile: Хмельницький, вул. Подільська 70 (навпроти Офіс центру), 10–20:00. Captions: second shop вул. Соборна 12/1,
 * «Відправляємо КОЖНОГО ДНЯ», orders «в direct або за номером телефону 0971227026». Telegram group link in profile.
 * No payment terms or free-delivery threshold published — never invent them.
 */
export const site = {
  name: "Косметос",
  latin: "Cosmetos",
  full: "Косметос — магазин косметики в Хмельницькому",
  tagline: "Косметика, догляд та аксесуари",
  instagram: "c.o.s.m.e.t.o.s_t.u.t",
  telegram: "https://t.me/+u5yF_diNMrg4YjUy",
  phone: "+380971227026",
  phoneText: "097 122 70 26",
  hours: "щодня 10:00–20:00",
  city: "Хмельницький",
  shops: [
    { street: "вул. Подільська, 70", note: "навпроти Офіс центру" },
    { street: "вул. Соборна, 12/1", note: "" },
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3114",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const telUrl = `tel:${site.phone}`;
export const mapUrl = (street: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.city}, ${street}`)}`;
