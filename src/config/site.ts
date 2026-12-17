/**
 * ============================================================================
 *  BENCHMARK ROOFING — BUSINESS SETTINGS (edit this file first)
 * ============================================================================
 *
 *  Everything a non-developer is likely to change lives here: phone number,
 *  address, hours, license and insurance details, warranties, financing
 *  partner, reviews and social links.
 *
 *  Any value marked `placeholder: true` (or listed in PLACEHOLDER NOTES) is
 *  NOT verified business information. It was added so the site could be
 *  designed and tested. Replace it with real details, then set the flag to
 *  `false` (or remove the item). While placeholders remain, a small notice
 *  bar is shown at the top of the site (see `showPlaceholderNotice`).
 *
 *  Every fact here comes from Benchmark Roofing's Google Business Profile,
 *  website, Facebook page or Angi/HomeAdvisor listing (checked December 15,
 *  2026). Anything not found publicly is marked `placeholder: true`.
 * ============================================================================
 */

export type Editable<T> = { value: T; placeholder: boolean };

/**
 * Feature switches. Set to `true` to bring a section back everywhere
 * (menus, links, pages, tools, sitemap).
 */
const features = {
  /**
   * Financing page and payment calculator. Benchmark's Facebook page says
   * "Financing available", but the lender, terms and how to apply are not
   * public, so the calculator stays off. The site says financing is available
   * and asks visitors to call. Turn on once Josh names the lender.
   */
  financing: false,
  /** Metal roofing service, materials and photos (Angi lists metal roofing; metal jobs appear in the Google photos). */
  metal: true,
};

export const site = {
  name: "Benchmark Roofing",
  legalName: { value: "Benchmark Roofing LLC", placeholder: false } as Editable<string>, // as listed on Angi/HomeAdvisor; confirm exact legal name with Josh
  tagline: "Serving is our standard.", // from Benchmark's Facebook bio
  /** Production URL without a trailing slash. Also settable with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://benchmarkroofingpro.com", // current site on Google; Facebook links benchmarkroofingpros.com

  /** Owner, as named on benchmarkroofingpro.com and throughout the Google reviews. */
  owner: "Josh Anderson",

  // Phone is the number on the Google Business Profile, the company website,
  // Facebook, yard signs and job-site tent (checked December 15, 2026).
  phone: {
    display: "(706) 499-1124",
    e164: "+17064991124",
    placeholder: false,
  },
  /** Josh's public email from the company website and Facebook page. */
  email: { value: "josh.benchmarkroofing@gmail.com", placeholder: false } as Editable<string>,

  address: {
    /**
     * Benchmark is a service-area business: Google shows no street address.
     * Facebook lists Clarkesville, GA. No street is published on purpose.
     */
    street: "",
    city: "Clarkesville",
    region: "GA",
    postalCode: "", // Facebook shows 30535, Angi shows 30523 (Clarkesville); confirm before adding
    country: "US",
    placeholder: false,
  },
  /** Approximate Google Maps pin for the business (used for structured data only). */
  geo: { latitude: 34.5653, longitude: -83.8095 },

  /** Google lists no hours. Left empty so none are shown; add them once Josh confirms. */
  hours: [] as { days: string; open: string; close: string }[],
  hoursPlaceholder: true,
  openingHoursSchema: [] as string[],

  /** Year founded. Leave null until confirmed so no "years in business" claim is shown. */
  foundedYear: null as number | null,

  /** Towns listed as the service area on Benchmark's Facebook page, plus Lake Burton (their own mailers). */
  serviceAreaNote: "Clayton, Tiger, Sky Valley, Lake Burton, Clarkesville, Demorest, Cornelia, Mount Airy, Helen, Cleveland, Lula and Gainesville",

  social: {
    facebook: "https://www.facebook.com/RoofingNorthGA/",
    instagram: "",
    google: "https://maps.google.com/?cid=17610342874414389855",
    nextdoor: "",
  },

  /** Public ratings (checked December 15, 2026). */
  ratings: {
    google: { rating: "5.0", count: 40, url: "https://maps.google.com/?cid=17610342874414389855" },
    facebook: { percent: "100%", count: 15, url: "https://www.facebook.com/RoofingNorthGA/reviews" },
    angi: { rating: "5.0", count: 11, url: "https://www.angi.com/companylist/us/ga/clarkesville/benchmark-roofing-llc-reviews-1.htm" },
  },

  /** Shingle brands shown on Benchmark's own ads and mailers. Not a certification claim. */
  brands: ["GAF", "CertainTeed"],

  /**
   * Credentials. Only items with `placeholder: false` are presented as facts.
   */
  credentials: [
    {
      label: "Insured",
      detail: "Benchmark Roofing is insured (as stated on its Facebook page). Ask for a certificate of insurance before work begins.",
      placeholder: false,
    },
    {
      label: "5.0 stars on Google",
      detail: "Rated 5.0 from 40 Google reviews, with 100% recommending on Facebook (as of December 2026).",
      placeholder: false,
    },
    {
      label: "Georgia contractor license",
      detail: "Add the license number, if applicable.",
      placeholder: true,
    },
    {
      label: "Manufacturer certification",
      detail: "Add any GAF or CertainTeed contractor certification Benchmark holds.",
      placeholder: true,
    },
  ],

  warranties: {
    workmanship: {
      title: "Workmanship warranty",
      detail: "Add Benchmark's written workmanship warranty term and what it covers.",
      placeholder: true,
    },
    manufacturer: {
      title: "Manufacturer warranties",
      detail:
        "Shingle manufacturers such as GAF and CertainTeed offer product warranties that vary by product line and registration. Your proposal names the exact warranty for the materials on your roof.",
      placeholder: false,
    },
  },

  financing: {
    partnerName: { value: "Your financing partner", placeholder: true } as Editable<string>,
    applyUrl: { value: "", placeholder: true } as Editable<string>,
    /** Example terms for the payment calculator. Not an offer of credit. */
    exampleApr: 9.99,
    exampleTermsMonths: [60, 84, 120, 144],
    disclosure:
      "Payment examples are estimates for planning only and are not an offer of credit. Financing is subject to credit approval by the lender. Rates, terms and availability vary.",
  },

  /** Shown on the homepage stats band. */
  stats: [
    { value: "5.0", label: "Google rating, 40 reviews", placeholder: false },
    { value: "Free", label: "Roof inspections", placeholder: false },
    { value: "12", label: "North Georgia communities served", placeholder: false },
    { value: "100%", label: "Recommend on Facebook", placeholder: false },
  ],

  features,

  /**
   * Client-demo mode: hides every unconfirmed placeholder (tags, the notice bar)
   * so the site looks finished when shown to the owner. Set to false while
   * filling in real details.
   */
  hidePlaceholders: true,

  /** Show the slim "placeholder content" bar while any placeholder remains. */
  showPlaceholderNotice: process.env.NEXT_PUBLIC_SHOW_PLACEHOLDER_NOTICE !== "false",
};

/** Whether to show a placeholder item (false in client-demo mode). */
export const showPlaceholder = (isPlaceholder: boolean) => isPlaceholder && !site.hidePlaceholders;
/** Filter a list down to what should be shown (drops placeholders in client-demo mode). */
export const visible = <T extends { placeholder: boolean }>(list: T[]) => list.filter((x) => !x.placeholder || !site.hidePlaceholders);

export const hasPlaceholders = () =>
  site.phone.placeholder ||
  site.email.placeholder ||
  site.address.placeholder ||
  site.credentials.some((c) => c.placeholder) ||
  site.warranties.workmanship.placeholder;

export const formattedAddress = () => {
  const a = site.address;
  return [a.street, `${a.city}, ${a.region}${a.postalCode ? " " + a.postalCode : ""}`].filter(Boolean).join(", ");
};

const allNav = [
  { href: "/services", label: "Services" },
  { href: "/materials", label: "Materials" },
  { href: "/cost-estimator", label: "Cost Estimator" },
  { href: "/gallery", label: "Projects" },
  { href: "/financing", label: "Financing" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];
export const nav = allNav.filter((n) => n.href !== "/financing" || site.features.financing);

/** Pick copy depending on whether metal roofing is switched on. */
export const ifMetal = <T,>(withMetal: T, without: T): T => (site.features.metal ? withMetal : without);
