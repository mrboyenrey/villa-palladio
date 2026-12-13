/**
 * Single source of truth for the Villa Palladio listing.
 * Copy is Max Bruhn's approved property description (December 2026 brief);
 * photography is the supplied 63-frame set, slugs pv001-pv063.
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
  brochureFile: "brochure-4pp.pdf",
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
  { slug: "pv001", alt: "Villa Palladio lit at dusk, reflected in the pool" },
  { slug: "pv024", alt: "Living room opening to the terrace, with dining beyond" },
  { slug: "pv028", alt: "Kitchen with a timber island and dark stone worktop" },
  { slug: "pv014", alt: "Covered terrace lounge with mountain and sea views" },
];

export type GalleryCategory =
  | "Pool & garden"
  | "Terraces"
  | "Living & dining"
  | "Kitchen"
  | "Bedrooms & dressing"
  | "Bathrooms"
  | "Entrance & exterior"
  | "Aerial";

export const gallery: { category: GalleryCategory; slug: string; alt: string }[] = [
  { category: "Pool & garden", slug: "pv001", alt: "Villa Palladio lit at dusk, reflected in the pool" },
  { category: "Pool & garden", slug: "pv002", alt: "The villa and pool at dusk, with loungers on the terrace" },
  { category: "Pool & garden", slug: "pv003", alt: "Facade and pool at dusk under a deep blue sky" },
  { category: "Pool & garden", slug: "pv004", alt: "The full facade and pool, framed by palms" },
  { category: "Pool & garden", slug: "pv005", alt: "Pool and villa frontage in daylight" },
  { category: "Pool & garden", slug: "pv006", alt: "Poolside with palms and the villa beyond" },
  { category: "Pool & garden", slug: "pv007", alt: "The pool, lawn and villa against the hills" },
  { category: "Pool & garden", slug: "pv008", alt: "Villa and pool at dusk under a violet sky" },
  { category: "Pool & garden", slug: "pv009", alt: "Pool edge and palms at dusk" },
  { category: "Pool & garden", slug: "pv010", alt: "Dusk reflection of the lit villa in the pool" },
  { category: "Pool & garden", slug: "pv011", alt: "Whitewashed upper facade with a palm, above the pool" },
  { category: "Pool & garden", slug: "pv012", alt: "External walkway looking out to the sea" },

  { category: "Terraces", slug: "pv013", alt: "Covered lounge looking across the pool to the sea" },
  { category: "Terraces", slug: "pv014", alt: "Covered terrace lounge with mountain and sea views" },
  { category: "Terraces", slug: "pv015", alt: "Outdoor sofas and coffee table beside the pool" },
  { category: "Terraces", slug: "pv016", alt: "Outdoor dining table under the pergola" },
  { category: "Terraces", slug: "pv017", alt: "Covered terrace at dusk with lit steps to the lawn" },
  { category: "Terraces", slug: "pv018", alt: "Terrace lounge at sunset" },
  { category: "Terraces", slug: "pv019", alt: "Covered lounge at dusk" },
  { category: "Terraces", slug: "pv020", alt: "Terrace at dusk with the interior glowing behind" },
  { category: "Terraces", slug: "pv021", alt: "Covered gallery opening to the palms at dusk" },
  { category: "Terraces", slug: "pv022", alt: "Balcony above the pool with sea views" },
  { category: "Terraces", slug: "pv023", alt: "Terrace with a spiral staircase above the pool" },

  { category: "Living & dining", slug: "pv024", alt: "Living room opening to the terrace, with dining beyond" },
  { category: "Living & dining", slug: "pv025", alt: "Curved sofas and the dining table" },
  { category: "Living & dining", slug: "pv026", alt: "Living room with arched lit niches" },
  { category: "Living & dining", slug: "pv027", alt: "Dining table beneath pendant lights" },

  { category: "Kitchen", slug: "pv028", alt: "Kitchen with a timber island and dark stone worktop" },
  { category: "Kitchen", slug: "pv029", alt: "Kitchen island with the dining room beyond" },
  { category: "Kitchen", slug: "pv030", alt: "Kitchen island and bar seating" },

  { category: "Bedrooms & dressing", slug: "pv031", alt: "Principal bedroom open to the sea" },
  { category: "Bedrooms & dressing", slug: "pv032", alt: "Bedroom with its own terrace and sea views" },
  { category: "Bedrooms & dressing", slug: "pv033", alt: "Vaulted bedroom with a terrace door" },
  { category: "Bedrooms & dressing", slug: "pv034", alt: "Bedroom with sliding doors to the terrace" },
  { category: "Bedrooms & dressing", slug: "pv035", alt: "Bedroom with fitted wardrobes and terrace access" },
  { category: "Bedrooms & dressing", slug: "pv036", alt: "Bedroom with a dark timber wardrobe wall" },
  { category: "Bedrooms & dressing", slug: "pv037", alt: "Bedroom with doors out to the terrace" },
  { category: "Bedrooms & dressing", slug: "pv038", alt: "Bedroom opening through to the dressing area" },
  { category: "Bedrooms & dressing", slug: "pv039", alt: "Dressing area with warm feature lighting" },
  { category: "Bedrooms & dressing", slug: "pv040", alt: "Laundry room with washer and dryer" },

  { category: "Bathrooms", slug: "pv041", alt: "Bathroom vanity beside a garden window" },
  { category: "Bathrooms", slug: "pv042", alt: "Freestanding tub with a timber vanity" },
  { category: "Bathrooms", slug: "pv043", alt: "Freestanding tub with brass fittings" },
  { category: "Bathrooms", slug: "pv044", alt: "Bath set by the window with sea views" },
  { category: "Bathrooms", slug: "pv045", alt: "Bath and walk-in shower, with the sea beyond" },
  { category: "Bathrooms", slug: "pv046", alt: "Vanity and bath with a window to the garden" },
  { category: "Bathrooms", slug: "pv047", alt: "Bath and vanity in warm evening light" },
  { category: "Bathrooms", slug: "pv048", alt: "Timber vanity with a large mirror" },
  { category: "Bathrooms", slug: "pv049", alt: "Dark timber vanity and dressing mirror" },

  { category: "Entrance & exterior", slug: "pv050", alt: "Double-height entrance hall opening to the sea" },
  { category: "Entrance & exterior", slug: "pv051", alt: "Entrance hall with the staircase and a view through" },
  { category: "Entrance & exterior", slug: "pv052", alt: "The front facade and driveway in daylight" },
  { category: "Entrance & exterior", slug: "pv053", alt: "The entrance facade at dusk, with lit steps" },
  { category: "Entrance & exterior", slug: "pv054", alt: "Garage with cars parked inside" },

  { category: "Aerial", slug: "pv055", alt: "Aerial view of the villa, pool and gardens" },
  { category: "Aerial", slug: "pv056", alt: "Aerial view with the hills behind" },
  { category: "Aerial", slug: "pv057", alt: "Aerial view at dusk, the villa lit" },
  { category: "Aerial", slug: "pv058", alt: "Aerial view at dusk over the garden and pool" },
  { category: "Aerial", slug: "pv059", alt: "Top-down view of the villa, pool and plot" },
  { category: "Aerial", slug: "pv060", alt: "Top-down view showing the pool and landscaping" },
  { category: "Aerial", slug: "pv061", alt: "Top-down view of the roof, pool and garden" },
  { category: "Aerial", slug: "pv062", alt: "Aerial view at dusk of the villa in its neighbourhood" },
  { category: "Aerial", slug: "pv063", alt: "High aerial view of the whole plot at dusk" },
];

export const categories: GalleryCategory[] = [
  "Pool & garden",
  "Terraces",
  "Living & dining",
  "Kitchen",
  "Bedrooms & dressing",
  "Bathrooms",
  "Entrance & exterior",
  "Aerial",
];

/** Stills used by the film page if the video is ever removed. */
export const filmStills = ["pv001", "pv024", "pv028", "pv014", "pv031", "pv013", "pv055"];

/** Max's floor plans have not been delivered yet — the section shows a note instead. */
export const floorPlans: { label: string; slug: string; alt: string }[] = [];

export const planWidths = [900, 1500, 2200, 3000];

export const imageWidths = [640, 1280, 2000];

export const media = (slug: string, width: number) => `/media/${slug}-${width}.webp`;

export const srcset = (slug: string, widths: number[] = imageWidths) =>
  widths.map((w) => `${media(slug, w)} ${w}w`).join(", ");