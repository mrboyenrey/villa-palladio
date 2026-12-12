/**
 * Single source of truth for the Villa Palladio listing.
 * Copy is Max Bruhn's approved property description (December 2026 brief);
 * photography is the supplied 12-frame set, slugs pp001-pp012.
 * Image slugs map to /public/media/<slug>-<width>.webp.
 */

export const site = {
  name: "Villa Palladio",
  url: "https://villa-palladio.com",
  description:
    "A five-bedroom family home on a 2,122 m² plot in Los Flamingos, Benahavís — 878 m² built with sea, golf and panoramic views, a three-car garage, a gym, a games room and a private pool.",
};

export const property = {
  name: "Villa Palladio",
  reference: "VP-002",
  schemaType: "House",
  propertyType: "Detached villa",

  development: "Los Flamingos",
  complex: "Benahavís",
  area: "Los Flamingos",
  town: "Benahavís",
  region: "Andalucía, Spain",
  locationLine: "Los Flamingos · Benahavís · Between Marbella and Estepona",

  price: "€6,500,000",
  priceQualifier: "Asking price",

  bedrooms: 5,
  bathrooms: 5,
  guestToilets: 3,
  totalArea: 878,
  interiorArea: 535,
  terraceArea: 343,
  plotArea: 2122,
  garage: 3,
  orientation: "Southwest",
  built: null,

  heroSpecs: ["5 bedrooms", "5 bathrooms", "878 m² built", "2,122 m² plot"],

  /** Unique filename — assets are cached immutably for a year, and Cloudflare caches mp4 for four hours, so a new cut must get a new name. */
  filmFile: "palladio-film-56s.mp4",

  intro:
    "Villa Palladio is a five-bedroom family home on a 2,122 m² plot in Los Flamingos, Benahavís, with sea, golf and panoramic views. The house is built for easy day-to-day living as well as space. You drive into a three-car garage, with room for large vehicles, and walk straight through to the kitchen or the living room. It's a simple, practical layout that makes coming home easy.",

  body: [
    "Set over two floors, the villa has 878 m² of built area. That includes 535 m² of interior space and 343 m² of terraces, some covered, some open and some private. A large living room and a separate dining room form the centre of the house. Around them are a study, a games room and a guest bedroom. A gym with its own shower, a laundry room and a spacious basement give a family the practical space it needs. There are five bedrooms and five bathrooms, plus three guest toilets.",
    "The villa faces southwest, so it gets the afternoon and evening sun, and the private pool and garden make good use of it. The property is in excellent condition and comes fully furnished.",
  ],

  locationIntro:
    "Los Flamingos sits in the hills between Marbella and Estepona, close to golf courses, the beach, schools, shops and everyday services. Villa Palladio suits a family that wants space and privacy in a home that's easy to live in.",

  /** Short introduction supplied by the client — used for the vault listing card. */
  shortIntro:
    "Villa Palladio is a five-bedroom family home in Los Flamingos, Benahavís, with sea and golf views and a southwest orientation. It has 878 m² of built area on a 2,122 m² plot. The two-floor layout is easy to live in, with a three-car garage that leads straight to the kitchen and living room, plus a gym, a games room and a private pool.",
};

export const specs = [
  { label: "Bedrooms", value: String(property.bedrooms) },
  { label: "Bathrooms", value: String(property.bathrooms) },
  { label: "Built", value: `${property.totalArea} m²` },
  { label: "Plot", value: property.plotArea.toLocaleString("en-GB") + " m²" },
  { label: "Terraces", value: `${property.terraceArea} m²` },
];

/** Shown as a discreet line beneath the key facts. */
export const annualCosts = [
  { label: "IBI", value: "€1,854" },
  { label: "Community", value: "€132" },
  { label: "Refuse", value: "€18" },
];

export const highlights = [
  "Sea, golf and panoramic views",
  "Southwest orientation for afternoon and evening sun",
  "Three-car garage for large vehicles, with direct access to the kitchen and living room",
  "Easy-living layout with a large living room and a separate dining room",
  "Study, games room and a guest bedroom",
  "Gym with its own shower, a laundry room and a spacious basement",
  "Private pool and garden on a 2,122 m² plot",
  "Close to golf, the beach, schools and everyday services",
];

export const amenities = [
  { name: "Los Flamingos Golf", detail: "Golf on the doorstep" },
  { name: "The beach", detail: "Close by" },
  { name: "Schools", detail: "Close by" },
  { name: "Shops & everyday services", detail: "Close by" },
  { name: "Marbella & Estepona", detail: "The coast either side" },
];

/** Hero slideshow — sequential, slow crossfade. */
export const heroSlides = [
  { slug: "pp010", alt: "Villa Palladio lit at dusk, with the pool in the foreground" },
  { slug: "pp004", alt: "Living and dining room with sliding glass walls and sea views" },
  { slug: "pp006", alt: "Kitchen with a timber island and bar seating" },
  { slug: "pp008", alt: "Covered terrace and pool at sunset" },
];

export type GalleryCategory =
  | "Living & dining"
  | "Kitchen"
  | "Bedrooms"
  | "Bathrooms"
  | "Pool & terrace"
  | "Garden & exterior";

export const gallery: { category: GalleryCategory; slug: string; alt: string }[] = [
  { category: "Living & dining", slug: "pp004", alt: "Living and dining room with sliding glass walls and sea views" },
  { category: "Living & dining", slug: "pp005", alt: "Living room with arched timber niches and soft seating" },
  { category: "Living & dining", slug: "pp002", alt: "Double-height entrance hall with the staircase and view through to the garden" },

  { category: "Kitchen", slug: "pp006", alt: "Kitchen with a timber island and bar seating" },

  { category: "Bedrooms", slug: "pp001", alt: "Principal bedroom opening onto its own terrace" },

  { category: "Bathrooms", slug: "pp003", alt: "Bathroom with a freestanding tub and timber vanity" },

  { category: "Pool & terrace", slug: "pp008", alt: "Covered terrace and pool at sunset" },
  { category: "Pool & terrace", slug: "pp009", alt: "Pool and sun loungers with the villa behind" },
  { category: "Pool & terrace", slug: "pp010", alt: "Villa Palladio lit at dusk, with the pool in the foreground" },

  { category: "Garden & exterior", slug: "pp007", alt: "The entrance facade at dusk, seen across the front lawn" },
  { category: "Garden & exterior", slug: "pp011", alt: "Three-car garage with cars parked under the timber pergola" },
  { category: "Garden & exterior", slug: "pp012", alt: "Aerial view of the villa, pool and gardens against the hills" },
];

export const categories: GalleryCategory[] = [
  "Living & dining",
  "Kitchen",
  "Bedrooms",
  "Bathrooms",
  "Pool & terrace",
  "Garden & exterior",
];

/** Stills used by the film page if the video is ever removed. */
export const filmStills = ["pp010", "pp004", "pp006", "pp008", "pp001", "pp009", "pp012"];

/** Max's floor plans have not been delivered yet — the section shows a note instead. */
export const floorPlans: { label: string; slug: string; alt: string }[] = [];

export const planWidths = [900, 1500, 2200, 3000];

export const imageWidths = [640, 1280, 2000];

export const media = (slug: string, width: number) => `/media/${slug}-${width}.webp`;

export const srcset = (slug: string, widths: number[] = imageWidths) =>
  widths.map((w) => `${media(slug, w)} ${w}w`).join(", ");