import { site } from "./site";
import type { ImageKey } from "./images";

/**
 * Service areas. Each one gets its own page at /service-areas/[slug].
 * The list matches the service area on Benchmark Roofing's Facebook page
 * (checked December 15, 2026), plus Lake Burton, which Benchmark targets in
 * its own mailers. Keep intros unique per town (duplicate text hurts local
 * SEO). Local notes describe conditions in each area, not promises.
 */
export type Area = {
  slug: string;
  name: string;
  county: string;
  primary?: boolean;
  image: ImageKey;
  intro: string;
  local: { title: string; body: string }[];
  nearby: string[];
};

const allAreas: Area[] = [
  {
    slug: "clayton-ga",
    name: "Clayton",
    county: "Rabun County",
    primary: true,
    image: "stoneChimney",
    intro:
      "Clayton, the Rabun County seat, has in-town homes, hillside houses with long mountain views and cabins tucked into the woods. Benchmark Roofing serves Clayton for free inspections, roof replacement, repairs, storm damage and gutters.",
    local: [
      { title: "Wind on exposed ridgelines", body: "Hillside homes catch stronger gusts, so wind-lifted shingles are a common repair here." },
      { title: "Shade and moisture", body: "Heavily wooded lots stay damp, which ages shingles and feeds moss and algae." },
      { title: "Winter freeze-thaw", body: "Cold snaps put eaves and valleys to the test. An inspection before winter catches weak spots." },
    ],
    nearby: ["tiger-ga", "lake-burton-ga", "sky-valley-ga"],
  },
  {
    slug: "tiger-ga",
    name: "Tiger",
    county: "Rabun County",
    image: "cabinPorch",
    intro:
      "Just south of Clayton, Tiger is wooded lots, mountain cabins and homes on long gravel drives. Benchmark roofs cabins, homes and outbuildings here, in shingle or metal.",
    local: [
      { title: "Tree cover and debris", body: "Leaves and pine needles collect in valleys and gutters, where they hold water against the roof." },
      { title: "Cabins and steep roofs", body: "Steep, simple cabin roofs shed water well but take a beating from overhanging limbs." },
      { title: "Outbuildings", body: "Barns, shops and garages can be roofed to match the house." },
    ],
    nearby: ["clayton-ga", "lake-burton-ga"],
  },
  {
    slug: "lake-burton-ga",
    name: "Lake Burton",
    county: "Rabun County",
    image: "lakeBoathouse",
    intro:
      "Lake Burton's lake homes and boathouses are some of the most visible roofs in North Georgia, seen from the water as much as the road. Benchmark has roofed lake homes and boathouses in both architectural shingles and standing seam metal.",
    local: [
      { title: "Boathouse roofs", body: "Standing seam metal and shingle roofs over the water, built to look right from the dock." },
      { title: "Wind off the lake", body: "Open water means more wind on the lake side of the house." },
      { title: "Storm checks", body: "After high winds or hail, a free drone inspection shows damage you can't see from the shore." },
    ],
    nearby: ["clayton-ga", "tiger-ga"],
  },
  {
    slug: "sky-valley-ga",
    name: "Sky Valley",
    county: "Rabun County",
    image: "autumnLodge",
    intro:
      "Sky Valley sits at some of the highest elevations in Georgia: colder winters, more snow and ice, and mountain homes where the roof has to handle all of it.",
    local: [
      { title: "Snow and ice", body: "Eaves and valleys work hardest at elevation. Metal sheds snow fast where that matters." },
      { title: "Second homes", body: "If you're not here full time, a free inspection after a storm tells you where things stand." },
      { title: "Steep mountain roofs", body: "Steep pitches and multiple dormers are common on Sky Valley homes." },
    ],
    nearby: ["clayton-ga", "lake-burton-ga"],
  },
  {
    slug: "clarkesville-ga",
    name: "Clarkesville",
    county: "Habersham County",
    primary: true,
    image: "dormerSunset",
    intro:
      "Clarkesville is Benchmark Roofing's home base. The Habersham County seat has a historic downtown surrounded by established neighborhoods, farmhouses and newer builds, and Benchmark is close by for inspections, repairs and full replacements.",
    local: [
      { title: "Older homes", body: "Older homes may hide multiple shingle layers or tired decking, which a full tear-off brings to light." },
      { title: "New construction", body: "New homes and garages around Clarkesville get their first roof from Benchmark too." },
      { title: "Gutters", body: "New gutters done with the roof protect fascia and porches from Habersham's heavy rains." },
    ],
    nearby: ["demorest-ga", "cornelia-ga", "mount-airy-ga"],
  },
  {
    slug: "demorest-ga",
    name: "Demorest",
    county: "Habersham County",
    image: "brickTwoStory",
    intro:
      "Demorest, home to Piedmont University, has family homes, rentals and neighborhoods where a dependable roof protects the value of the house. It's next door to Clarkesville, so Benchmark is never far away.",
    local: [
      { title: "Family homes", body: "Architectural shingles are the most common choice for homes here." },
      { title: "Rental properties", body: "Fast repairs keep a small leak from becoming a tenant problem." },
      { title: "Storm checks", body: "After high winds, a free inspection catches lifted shingles before they leak." },
    ],
    nearby: ["clarkesville-ga", "cornelia-ga", "mount-airy-ga"],
  },
  {
    slug: "cornelia-ga",
    name: "Cornelia",
    county: "Habersham County",
    image: "brickRanch",
    intro:
      "Cornelia's brick ranches, two-story family homes and in-town houses deserve a roof that's done right the first time. Benchmark serves Cornelia for replacements, repairs, storm damage and gutters.",
    local: [
      { title: "Brick ranch roofs", body: "Long, simple roof lines are efficient to replace and look sharp with dimensional shingles." },
      { title: "Storm season", body: "Spring storms bring wind and hail through Habersham County every year." },
      { title: "Gutters", body: "Add new gutters while the roof crew is already on site." },
    ],
    nearby: ["demorest-ga", "mount-airy-ga", "clarkesville-ga"],
  },
  {
    slug: "mount-airy-ga",
    name: "Mount Airy",
    county: "Habersham County",
    image: "aerialGrayRoof",
    intro:
      "Benchmark has replaced hail-damaged roofs in Mount Airy, including a 78-square roof the homeowner's insurance paid for. If a storm has come through your part of Mount Airy, get a free roof inspection.",
    local: [
      { title: "Hail damage", body: "Hail bruises shingles in ways you can't see from the ground. A drone inspection shows it." },
      { title: "Insurance claims", body: "Benchmark documents the damage and helps you through the claim." },
      { title: "Big roofs", body: "Large, complex roofs are routine work for the crew." },
    ],
    nearby: ["cornelia-ga", "demorest-ga", "clarkesville-ga"],
  },
  {
    slug: "helen-ga",
    name: "Helen",
    county: "White County",
    image: "logHome",
    intro:
      "Around Helen's alpine village and the White County mountains, many homes double as cabins and rentals. A sound roof protects your home and your bookings, and Benchmark serves the whole area.",
    local: [
      { title: "Cabins and log homes", body: "Steep cabin roofs and dormers need careful flashing where they meet the walls." },
      { title: "Rental properties", body: "A leak over a rental needs a fast fix. Call (706) 499-1124." },
      { title: "Metal and shingle", body: "Both suit mountain homes here, and many owners mix them." },
    ],
    nearby: ["cleveland-ga", "clarkesville-ga"],
  },
  {
    slug: "cleveland-ga",
    name: "Cleveland",
    county: "White County",
    image: "farmhouse",
    intro:
      "Cleveland, the White County seat, mixes established neighborhoods, newer subdivisions and rural properties. Benchmark handles full replacements, storm repairs, new construction and gutters across the area.",
    local: [
      { title: "Farmhouses and rural homes", body: "Big porches and outbuildings can be roofed on the same job." },
      { title: "New subdivisions", body: "New homes get their first roof, and older ones get a replacement." },
      { title: "Storm inspections", body: "Free inspections with drone photos after wind or hail." },
    ],
    nearby: ["helen-ga", "clarkesville-ga", "lula-ga"],
  },
  {
    slug: "lula-ga",
    name: "Lula",
    county: "Hall and Banks Counties",
    image: "farmhouseGarage",
    intro:
      "Lula sits where Hall and Banks counties meet, with farmhouses, rural homes and newer neighborhoods. Benchmark serves Lula for replacements, repairs and storm damage.",
    local: [
      { title: "Rural properties", body: "Homes, garages and barns roofed on one visit." },
      { title: "Storm exposure", body: "Open land means wind and hail hit roofs hard." },
      { title: "Older roofs", body: "A free inspection tells you how much life is left." },
    ],
    nearby: ["gainesville-ga", "mount-airy-ga", "cleveland-ga"],
  },
  {
    slug: "gainesville-ga",
    name: "Gainesville",
    county: "Hall County",
    image: "graySiding",
    intro:
      "Gainesville and the Lake Lanier area are the southern end of Benchmark's service area, with established neighborhoods, lake homes and plenty of newer subdivisions.",
    local: [
      { title: "Subdivision homes", body: "Architectural shingles in colors that fit the neighborhood." },
      { title: "Lake homes", body: "Lake-facing roofs take more wind and weather." },
      { title: "Storm damage", body: "Free inspections and help with insurance after hail or wind." },
    ],
    nearby: ["lula-ga", "cleveland-ga"],
  },
];

/** Local notes about metal roofing are hidden while site.features.metal is off. */
export const areas: Area[] = allAreas.map((a) => ({
  ...a,
  local: a.local.filter((h) => site.features.metal || !/metal/i.test(h.title + " " + h.body)),
}));

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
