import { site } from "./site";
import type { ImageKey } from "./images";

/**
 * Roofing materials used by the Materials page, the material selector, the
 * comparison table and the cost estimator. Ratings are general industry
 * guidance (1 = lowest, 5 = highest) and should be reviewed by the owner.
 * Lifespans are typical ranges, not warranties.
 */
export type MaterialId = "three-tab" | "architectural" | "designer" | "exposed-metal" | "standing-seam";

export type Material = {
  id: MaterialId;
  name: string;
  family: "shingle" | "metal";
  summary: string;
  image: ImageKey;
  lifespan: string;
  ratings: { durability: number; wind: number; curbAppeal: number; energy: number; maintenance: number; value: number };
  costTier: 1 | 2 | 3 | 4 | 5;
  bestFor: string[];
  considerations: string[];
  serviceSlug: string;
  colors: string[]; // ids from `colors`
};

export const ratingLabels: Record<keyof Material["ratings"], string> = {
  durability: "Durability",
  wind: "Wind resistance",
  curbAppeal: "Curb appeal",
  energy: "Energy efficiency",
  maintenance: "Low maintenance",
  value: "Value for cost",
};

const allMaterials: Material[] = [
  {
    id: "three-tab",
    name: "3-Tab Asphalt Shingles",
    family: "shingle",
    summary: "Flat, single-layer shingles. The lowest upfront cost, often chosen for rentals or quick sales.",
    image: "ridgeCloseup",
    lifespan: "15–20 years",
    ratings: { durability: 2, wind: 2, curbAppeal: 2, energy: 2, maintenance: 3, value: 3 },
    costTier: 1,
    bestFor: ["Rental properties", "Preparing a home for sale", "Tight budgets"],
    considerations: ["Shorter lifespan", "Lower wind ratings", "Fewer color choices; being phased out by many makers"],
    serviceSlug: "roof-replacement",
    colors: ["charcoal", "weathered-wood", "pewter", "hickory"],
  },
  {
    id: "architectural",
    name: "Architectural Shingles",
    family: "shingle",
    summary: "Laminated, dimensional shingles. The most popular choice for North Georgia homes.",
    image: "aerialGrayShingles",
    lifespan: "25–30 years",
    ratings: { durability: 3, wind: 4, curbAppeal: 4, energy: 2, maintenance: 4, value: 5 },
    costTier: 2,
    bestFor: ["Most single-family homes", "Balanced budget and appearance", "Matching neighborhood styles"],
    considerations: ["Asphalt ages faster on sunny south slopes", "Shaded lots benefit from algae-resistant lines"],
    serviceSlug: "roof-replacement",
    colors: ["charcoal", "onyx", "weathered-wood", "driftwood", "pewter", "slate-blue", "hickory", "desert-tan"],
  },
  {
    id: "designer",
    name: "Designer Shingles",
    family: "shingle",
    summary: "Heavy, premium shingles shaped to resemble slate or cedar shake.",
    image: "stoneChimney",
    lifespan: "30–40 years",
    ratings: { durability: 4, wind: 4, curbAppeal: 5, energy: 2, maintenance: 4, value: 3 },
    costTier: 3,
    bestFor: ["Custom and luxury homes", "Slate or shake look without the weight", "Historic-style architecture"],
    considerations: ["Higher material cost", "Heavier bundles; longer install time"],
    serviceSlug: "roof-replacement",
    colors: ["onyx", "pewter", "slate-blue", "weathered-wood", "hickory"],
  },
  {
    id: "exposed-metal",
    name: "Exposed-Fastener Metal",
    family: "metal",
    summary: "Ribbed steel panels screwed through the face. Tough, fast to install and cost-effective.",
    image: "aerialMetal",
    lifespan: "30–45 years",
    ratings: { durability: 4, wind: 4, curbAppeal: 3, energy: 4, maintenance: 3, value: 4 },
    costTier: 3,
    bestFor: ["Farmhouses and cabins", "Outbuildings and porches", "Durability on a budget"],
    considerations: ["Screws and washers need periodic checks", "Visible fasteners change the look"],
    serviceSlug: "metal-roofing",
    colors: ["galvalume", "charcoal-metal", "matte-black", "burnished-slate", "forest-green", "barn-red", "bright-white"],
  },
  {
    id: "standing-seam",
    name: "Standing Seam Metal",
    family: "metal",
    summary: "Concealed-fastener panels with raised seams. The premium, long-life residential roof.",
    image: "copperMetal",
    lifespan: "40–60+ years",
    ratings: { durability: 5, wind: 5, curbAppeal: 5, energy: 5, maintenance: 5, value: 4 },
    costTier: 5,
    bestFor: ["Forever homes", "Mountain and lake homes", "Modern and farmhouse design"],
    considerations: ["Highest upfront cost", "Requires experienced installers and custom trim"],
    serviceSlug: "metal-roofing",
    colors: ["charcoal-metal", "matte-black", "burnished-slate", "galvalume", "forest-green", "bright-white", "copper-penny"],
  },
];

export type RoofColor = { id: string; name: string; hex: string; shade: string; family: "shingle" | "metal" };

/** Generic color names. Match them to your supplier's actual product colors. */
const allColors: RoofColor[] = [
  { id: "charcoal", name: "Charcoal Blend", hex: "#3a3d40", shade: "#2a2c2f", family: "shingle" },
  { id: "onyx", name: "Onyx Black", hex: "#222325", shade: "#151617", family: "shingle" },
  { id: "weathered-wood", name: "Weathered Wood", hex: "#6b625a", shade: "#4f4842", family: "shingle" },
  { id: "driftwood", name: "Driftwood", hex: "#857865", shade: "#665b4b", family: "shingle" },
  { id: "pewter", name: "Pewter Gray", hex: "#6c7175", shade: "#52565a", family: "shingle" },
  { id: "slate-blue", name: "Slate Blue", hex: "#4d5a66", shade: "#38424b", family: "shingle" },
  { id: "hickory", name: "Hickory Brown", hex: "#5a4636", shade: "#433427", family: "shingle" },
  { id: "desert-tan", name: "Desert Tan", hex: "#9a8a72", shade: "#7a6c57", family: "shingle" },
  { id: "galvalume", name: "Galvalume", hex: "#a9adb0", shade: "#8a8e91", family: "metal" },
  { id: "charcoal-metal", name: "Charcoal Gray", hex: "#3f4347", shade: "#2e3134", family: "metal" },
  { id: "matte-black", name: "Matte Black", hex: "#1f2022", shade: "#121314", family: "metal" },
  { id: "burnished-slate", name: "Burnished Slate", hex: "#4a4440", shade: "#36312e", family: "metal" },
  { id: "forest-green", name: "Forest Green", hex: "#2f4a3a", shade: "#21362a", family: "metal" },
  { id: "barn-red", name: "Barn Red", hex: "#7b2e26", shade: "#5c211b", family: "metal" },
  { id: "bright-white", name: "Bright White", hex: "#e9eaea", shade: "#c9cbcb", family: "metal" },
  { id: "copper-penny", name: "Copper Penny", hex: "#9b5b34", shade: "#764426", family: "metal" },
];

/** Metal materials and colors are hidden while site.features.metal is off. */
export const materials = allMaterials.filter((m) => site.features.metal || m.family !== "metal");
export const colors = allColors.filter((c) => site.features.metal || c.family !== "metal");

export const getMaterial = (id: string) => materials.find((m) => m.id === id);
export const getColor = (id: string) => colors.find((c) => c.id === id);
