import type { ImageKey } from "./images";
import { site } from "./site";

/**
 * Services. Each is backed by something public: the Google profile's service
 * tags (roof installation, repair, inspection, storm and wind damage repair,
 * gutter repairs), Benchmark's Facebook bio (residential to commercial, free
 * inspections), its Angi listing (metal roofing) and its Google reviews and
 * photos (new construction, gutters, insurance help, drone inspections).
 */
export type Service = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  hero: ImageKey;
  gallery: ImageKey[];
  intro: string;
  signs: { title: string; body: string }[];
  process: { title: string; body: string }[];
  includes: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const allServices: Service[] = [
  {
    slug: "roof-replacement",
    name: "Roof Replacement",
    short: "Full tear-off and a new architectural shingle roof, often finished in a single day.",
    metaTitle: "Roof Replacement in Clayton, Clarkesville & North Georgia",
    metaDescription:
      "Roof replacement across Clayton, Clarkesville, Cornelia, Demorest and North Georgia from Benchmark Roofing. GAF and CertainTeed shingles, clean job sites, free estimates. Call (706) 499-1124.",
    hero: "farmhouse",
    gallery: ["installUnderlayment", "deckingCrew", "dormerSunset"],
    intro:
      "A new roof is one of the biggest investments you'll make in your home, so it should be done right and done cleanly. Benchmark tears the old roof off to the deck, replaces bad decking, and installs a complete new system with architectural shingles from manufacturers like GAF and CertainTeed. On many homes, the crew starts early and is gone by the afternoon.",
    signs: [
      { title: "Leaks or ceiling stains", body: "Water getting inside usually means the roof's layers are failing somewhere, not just one shingle." },
      { title: "Curling or missing shingles", body: "Cupped, cracked or missing shingles let wind-driven rain reach the decking." },
      { title: "Granules in the gutters", body: "Heavy granule loss means the asphalt is exposed to sun and breaking down." },
      { title: "Storm or hail damage", body: "If a storm did the damage, your insurance may cover a full replacement. Get a free inspection first." },
    ],
    process: [
      { title: "Free inspection", body: "Josh looks at the roof from a ladder and with a drone, then walks you through what he found." },
      { title: "Clear estimate", body: "You get a price for your roof and help choosing the shingle and color." },
      { title: "Protect the property", body: "Tarps go down over drives and landscaping, and materials are staged out of the way." },
      { title: "Tear-off and decking", body: "Old layers come off to the deck. Soft or rotted boards are replaced." },
      { title: "Install", body: "Underlayment, flashing, shingles and ridge caps, installed by Benchmark's crew." },
      { title: "Clean-up", body: "The site is cleaned before the crew leaves, and Josh makes sure you're happy with the result." },
    ],
    includes: [
      "Free roof inspection and estimate",
      "Full tear-off to the roof deck",
      "Decking check and replacement where needed",
      "New underlayment and flashing",
      "Architectural shingles from GAF, CertainTeed and other major brands",
      "Help choosing shingles and color",
      "Clean-up before the crew leaves",
      "Manufacturer product warranty",
    ],
    faqs: [
      { q: "How long does a roof replacement take?", a: "Many homes are done in one day. Several Google reviewers mention a crew arriving early and finishing by late afternoon. Larger or steeper roofs can take longer, and weather can move the schedule." },
      { q: "Do I need to be home?", a: "No. Plenty of homeowners are at work while we're there. We'll confirm access and where the trailer goes beforehand." },
      { q: "Can you put a new roof over my old one?", a: "We recommend a full tear-off. It lets us check and repair the decking, and manufacturers expect it for their warranty coverage." },
    ],
    related: ["storm-damage", "roof-inspections", "gutters"],
  },
  {
    slug: "roof-repairs",
    name: "Roof Repair",
    short: "Leaks found and fixed fast, from a single pipe boot to storm-torn shingles.",
    metaTitle: "Roof Repair & Leak Repair | Clayton & Northeast Georgia",
    metaDescription:
      "Roof leak repair in Clayton, Clarkesville, Cornelia and North Georgia. Benchmark Roofing finds the real source and fixes it. Free inspections. Call (706) 499-1124.",
    hero: "stormDamage",
    gallery: ["stormDamage", "wornRoof", "ridgeCloseup"],
    intro:
      "Not every roof problem needs a new roof. Many leaks come from a single failed pipe boot, loose flashing or wind-lifted shingles. Josh traces the leak to its real source, tells you plainly what it needs, and his crew fixes it. Reviewers mention small leaks fixed quickly and problems caught before they became bigger ones.",
    signs: [
      { title: "Ceiling stains", body: "Brown rings on ceilings or walls, especially after wind-driven rain." },
      { title: "Missing shingles", body: "Bare spots after a storm leave the underlayment exposed." },
      { title: "Chimney and wall leaks", body: "Failed flashing where the roof meets a chimney or wall is a common culprit." },
      { title: "Cracked pipe boots", body: "Rubber boots around vent pipes dry out and split in the sun." },
    ],
    process: [
      { title: "Find the source", body: "A look from the attic, the roof and the drone to trace water back to where it enters." },
      { title: "Explain it", body: "You hear what's wrong and what it takes to fix it before any work starts." },
      { title: "Repair", body: "Shingles, flashing, boots and vents replaced as needed." },
      { title: "Protect in the meantime", body: "If a bigger fix or a claim is coming, we'll cover the damaged area to stop further damage." },
    ],
    includes: [
      "Leak tracing and diagnosis",
      "Shingle replacement and matching",
      "Pipe boot and vent replacement",
      "Chimney, wall and skylight flashing",
      "Temporary cover for active leaks",
    ],
    faqs: [
      { q: "Can you stop a leak before the full repair?", a: "Yes. When it's needed, Josh will cover the worst spots to prevent further damage, as one reviewer describes him doing before the paperwork was even signed." },
      { q: "Will a repair match my existing shingles?", a: "We match as closely as we can. Older or discontinued colors may not be an exact match, and we'll tell you before we start." },
    ],
    related: ["roof-inspections", "storm-damage", "roof-replacement"],
  },
  {
    slug: "storm-damage",
    name: "Storm Damage & Insurance",
    short: "Hail and wind damage documented, with help through the insurance claim.",
    metaTitle: "Storm & Hail Damage Roof Repair | Insurance Claim Help | North GA",
    metaDescription:
      "Hail or wind damage? Benchmark Roofing inspects for free, documents the damage and helps you through the insurance claim. Serving Clayton to Gainesville. Call (706) 499-1124.",
    hero: "aerialGrayRoof",
    gallery: ["stormDamage", "droneInspection", "aerialGrayShingles"],
    intro:
      "Hail and high winds can damage a roof in ways you can't see from the ground. Benchmark inspects for free, photographs the damage, explains how the insurance process works and does much of the talking with your insurance company. On one recent Mt. Airy home with heavy hail damage, the homeowner's insurance paid for the whole 78-square roof.",
    signs: [
      { title: "A recent hail or wind storm", body: "If neighbors are getting roofs or adjusters are in the area, get your roof checked." },
      { title: "Shingles in the yard", body: "Missing or creased shingles are clear signs of wind damage." },
      { title: "Dents on vents and gutters", body: "Dings on soft metal often mean the shingles took hits too." },
      { title: "New leaks", body: "Water inside after a storm needs attention right away." },
    ],
    process: [
      { title: "Free storm inspection", body: "Ladder and drone inspection with photos of every damaged area." },
      { title: "Explain the process", body: "Josh walks you through how a claim works and what to expect." },
      { title: "Work with your insurer", body: "Documentation for your adjuster, and much of the back-and-forth handled for you." },
      { title: "Repair or replace", body: "Once approved, the crew gets your roof done, often in a single day." },
    ],
    includes: [
      "Free storm damage inspection",
      "Drone and close-up photos of the damage",
      "Help understanding your claim",
      "Communication with your insurance company",
      "Temporary cover for active leaks",
      "Full repair or replacement once approved",
    ],
    faqs: [
      { q: "Will my insurance pay for a new roof?", a: "It depends on your policy and the damage your insurer finds. Benchmark documents everything and helps with the process, but coverage decisions are made by your insurance company." },
      { q: "Should I call my insurance company first?", a: "You can call us first. A free inspection tells you whether there's damage worth claiming before you file." },
    ],
    related: ["roof-inspections", "roof-replacement", "roof-repairs"],
  },
  {
    slug: "roof-inspections",
    name: "Free Roof Inspections",
    short: "Ladder and drone inspections with honest answers, always free.",
    metaTitle: "Free Roof Inspections with Drone Photos | Clayton & North GA",
    metaDescription:
      "Free roof inspections across Clayton, Clarkesville, Cornelia, Helen and North Georgia. Drone and hands-on inspections, honest answers, no pressure. Call (706) 499-1124.",
    hero: "dronePoolRoof",
    gallery: ["droneInspection", "dronePoolRoof", "aerialDormers"],
    intro:
      "Benchmark always offers free roof inspections. Josh checks the roof from the air with a drone and up close with a ladder, inside and out, then tells you plainly what he found. Buyers have even had him look at a roof before closing on a house.",
    signs: [
      { title: "After a storm", body: "Wind and hail damage is often invisible from the ground." },
      { title: "Buying or selling", body: "Know the roof's condition before you negotiate." },
      { title: "A leak or stain", body: "Find the real source before it spreads." },
      { title: "An older roof", body: "Find out how much life it has left, and plan ahead." },
    ],
    process: [
      { title: "Book a time", body: "Call (706) 499-1124 or pick a day and time window online." },
      { title: "Drone flight", body: "Aerial photos of every slope, ridge and valley." },
      { title: "Hands-on check", body: "Ladder inspection of the problem areas, and the attic when needed." },
      { title: "Straight answers", body: "What's fine, what needs work and what can wait." },
    ],
    includes: [
      "Drone photos of the whole roof",
      "Close inspection of flashing, vents and problem areas",
      "Attic check when needed",
      "Storm and hail damage assessment",
      "Plain-language recommendations",
      "No charge, no pressure",
    ],
    faqs: [
      { q: "Is the inspection really free?", a: "Yes. Benchmark always offers free inspections." },
      { q: "Can you inspect a roof on a house I'm buying?", a: "Yes. One reviewer had Josh assess the roof before buying, and said his honest guidance helped them decide." },
    ],
    related: ["storm-damage", "roof-repairs", "roof-replacement"],
  },
  {
    slug: "metal-roofing",
    name: "Metal Roofing",
    short: "Standing seam and metal roofs for lake homes, boathouses, porches and outbuildings.",
    metaTitle: "Metal Roofing | Standing Seam for Lake & Mountain Homes | North GA",
    metaDescription:
      "Metal roofing in North Georgia from Benchmark Roofing: standing seam for lake homes and boathouses, metal porch and outbuilding roofs. Free estimates. Call (706) 499-1124.",
    hero: "copperMetal",
    gallery: ["metalBoathouse", "aerialMetal", "whiteCottage"],
    intro:
      "Metal sheds heavy mountain rain fast, stands up to wind and lasts a long time. Benchmark's metal work ranges from copper-toned standing seam on a large home to black standing seam over a lakeside boathouse and metal roofs on porches, cottages and outbuildings.",
    signs: [
      { title: "Long life", body: "Quality metal roofs can last for decades with basic care." },
      { title: "Fast shedding", body: "Smooth panels shed rain and snow quickly, which helps at higher elevations." },
      { title: "Lake and mountain looks", body: "Clean lines suit boathouses, farmhouses, cabins and modern homes." },
      { title: "Mixed roofs", body: "Metal porch or accent roofs pair well with a shingled main roof." },
    ],
    process: [
      { title: "Free estimate", body: "Talk through panel style and color for your home." },
      { title: "Measure and order", body: "Panels and trim ordered for your roof planes." },
      { title: "Prep", body: "Underlayment and trim installed over a sound deck." },
      { title: "Panel install", body: "Panels fastened to spec, with flashing and penetrations sealed." },
    ],
    includes: [
      "Standing seam and other metal panel options",
      "Whole-roof and accent roofs (porches, dormers, outbuildings)",
      "Boathouse and lake-home roofs",
      "Matching trim and flashing",
      "Color options",
    ],
    faqs: [
      { q: "Is a metal roof loud in the rain?", a: "With solid decking and underlayment beneath it, a metal roof on a home is usually not much louder than shingles." },
      { q: "Can I do metal on just part of my house?", a: "Yes. Metal over a porch, bay or dormer next to a shingled main roof is a popular look." },
    ],
    related: ["roof-replacement", "new-construction", "gutters"],
  },
  {
    slug: "gutters",
    name: "Gutters",
    short: "New gutters and gutter repairs, done with your roof or on their own.",
    metaTitle: "Gutter Installation & Repair | Clayton, Clarkesville & North GA",
    metaDescription:
      "Gutter installation and gutter repair across North Georgia from Benchmark Roofing. Pair new gutters with your new roof. Free estimates. Call (706) 499-1124.",
    hero: "dormerSunset",
    gallery: ["dormerSunset", "brickTwoStory", "whitePorch"],
    intro:
      "North Georgia's heavy rain and leaf-filled autumns are hard on gutters. Benchmark installs new gutters and repairs failing ones, often in the same visit as a new roof, so water moves away from your fascia, siding and foundation.",
    signs: [
      { title: "Overflowing in storms", body: "Undersized or clogged gutters spill water against siding and foundations." },
      { title: "Sagging sections", body: "Failed hangers pull gutters away from the fascia." },
      { title: "Leaking seams", body: "Joints that drip in every rain are worn out." },
      { title: "No gutter where you need one", body: "Porches and decks often need a gutter added." },
    ],
    process: [
      { title: "Look and measure", body: "We check the existing system and measure the runs." },
      { title: "Estimate", body: "A clear price, with the roof if you're doing both." },
      { title: "Install or repair", body: "New gutters and downspouts hung with proper slope, or repairs where that's enough." },
      { title: "Clean-up", body: "Old gutters and debris hauled away." },
    ],
    includes: [
      "New gutter installation",
      "Gutter repairs",
      "Downspouts",
      "Gutters added over porches and decks",
      "Coordination with roof work",
    ],
    faqs: [
      { q: "Should I replace gutters with my roof?", a: "If your gutters are older or failing, doing them with the roof saves a separate trip. Reviewers mention getting both from Benchmark." },
    ],
    related: ["roof-replacement", "roof-repairs", "roof-inspections"],
  },
  {
    slug: "new-construction",
    name: "New Construction Roofs",
    short: "First roofs for new homes, custom builds, garages and barns.",
    metaTitle: "New Construction Roofing for Builders & Homeowners | North GA",
    metaDescription:
      "Roofing for new homes, custom builds, garages and barns in North Georgia. Benchmark Roofing works with homeowners and builders. Call (706) 499-1124.",
    hero: "modernFarmhouse",
    gallery: ["aerialNewBuild", "craftsmanGarage", "newBuildPorch"],
    intro:
      "Benchmark puts the first roof on new homes, custom builds, detached garages and barns across North Georgia. Homeowners describe new-home roofs that look beautiful and custom builds where no corners were cut.",
    signs: [
      { title: "Building a home", body: "Get the roof on schedule so the rest of the build keeps moving." },
      { title: "Garages and barns", body: "Outbuildings get the same care as the main house." },
      { title: "Matching roofs", body: "New buildings can be roofed to match the house." },
      { title: "Shingle or metal", body: "Architectural shingles, metal or both, depending on the design." },
    ],
    process: [
      { title: "Review the plans", body: "Talk through the roof design, materials and timing." },
      { title: "Price it", body: "A clear estimate for the roof system." },
      { title: "Install on schedule", body: "Underlayment, flashing and roofing installed when the framing is ready." },
      { title: "Clean finish", body: "Site cleaned up so the next trade can get to work." },
    ],
    includes: [
      "New homes and custom builds",
      "Detached garages, shops and barns",
      "Architectural shingle and metal options",
      "Roofs matched to existing buildings",
    ],
    faqs: [
      { q: "Do you work with builders?", a: "Yes. Call Josh to talk through your project and schedule." },
    ],
    related: ["metal-roofing", "roof-replacement", "gutters"],
  },
  {
    slug: "commercial-roofing",
    name: "Commercial Roofing",
    short: "Roofing for businesses and commercial buildings, not just homes.",
    metaTitle: "Commercial Roofing | Clarkesville, Clayton & North Georgia",
    metaDescription:
      "Commercial roofing in North Georgia from Benchmark Roofing. Inspections, repairs and replacement for businesses. Free inspections. Call (706) 499-1124.",
    hero: "commercial",
    gallery: ["commercial", "newBarnRoof", "aerialPoolEstate"],
    intro:
      "Benchmark handles roofing from residential to commercial. If your business building has a leak, storm damage or a roof at the end of its life, Josh will inspect it for free and give you a straight answer about what it needs.",
    signs: [
      { title: "Leaks over the business", body: "Water inside a shop, office or rental unit costs more the longer it goes." },
      { title: "Storm damage", body: "Commercial roofs take the same hail and wind as homes." },
      { title: "An aging roof", body: "Plan the replacement before it becomes an emergency." },
      { title: "Multiple buildings", body: "One roofer for the whole property." },
    ],
    process: [
      { title: "Free inspection", body: "On the roof and from the air." },
      { title: "Recommendation", body: "Repair or replace, with a clear estimate." },
      { title: "Schedule around you", body: "Work planned to keep your business running." },
      { title: "Install and clean up", body: "Done right, and the site left clean." },
    ],
    includes: [
      "Commercial roof inspections",
      "Repairs and leak fixes",
      "Roof replacement",
      "Storm damage documentation",
    ],
    faqs: [
      { q: "What kinds of commercial roofs do you do?", a: "Call Josh to talk through your building. He'll tell you straight whether it's a fit." },
    ],
    related: ["roof-inspections", "storm-damage", "roof-repairs"],
  },
];

/** Services hidden while their feature switch in site.ts is off. */
const metalSlugs = ["metal-roofing"];
const isOn = (slug: string) => site.features.metal || !metalSlugs.includes(slug);

export const services: Service[] = allServices
  .filter((s) => isOn(s.slug))
  .map((s) => ({ ...s, related: s.related.filter(isOn) }));

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Options shown in the estimate request form. */
const allServiceOptions = [
  "Roof replacement",
  "Roof repair / leak",
  "Storm damage / insurance",
  "Free roof inspection",
  "Metal roofing",
  "Gutters",
  "New construction",
  "Commercial roofing",
  "Not sure yet",
];

export const serviceOptions = allServiceOptions.filter((o) => site.features.metal || o !== "Metal roofing");

/** Which form option each service page pre-selects. */
export const serviceFormOption: Record<string, string> = {
  "roof-replacement": "Roof replacement",
  "roof-repairs": "Roof repair / leak",
  "storm-damage": "Storm damage / insurance",
  "roof-inspections": "Free roof inspection",
  "metal-roofing": "Metal roofing",
  gutters: "Gutters",
  "new-construction": "New construction",
  "commercial-roofing": "Commercial roofing",
};
