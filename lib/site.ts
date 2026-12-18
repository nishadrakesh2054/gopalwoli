export const site = {
  name: "Rewanta Basnet",
  url: "https://gopalwoli.com.au",
  tagline: "Mortgage broker serving Tasmania and Brisbane",
  phone: "+61 451 525 956",
  phoneHref: "tel:+61451525956",
  email: "info@rewantabasnet.com.au",
  emailHref: "mailto:info@rewantabasnet.com.au",
  address: "Tasmania and Brisbane",
  addressLines: ["Tasmania", "Brisbane"],
  languages: "English, Nepali, Hindi",
  hours: "Consultations by appointment, including after-hours by arrangement.",
  creditRep: "516447",
  acl: "383640",
  licensee: "Beagle Finance Pty Ltd",
  calculatorHref: "https://www.afhl.com.au/calculators/",
  creditGuideHref: "/credit-guide",
  social: {
    facebook: "https://www.facebook.com/",
    whatsapp: "https://wa.me/61451525956",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
  },
} as const;

export function absoluteUrl(path = "/") {
  const base = site.url.replace(/\/$/, "");
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
