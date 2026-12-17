/**
 * Photo library. Every photo is Benchmark Roofing's own, pulled from the
 * company's Google Business Profile on December 15, 2026 (resized, location
 * data stripped). Confirm with Josh that each can be used on the website.
 * Drop new files into /public/images and add them here: every page reads from
 * this file. Keep descriptive alt text (it helps accessibility and SEO).
 */
export type Photo = { src: string; alt: string; width: number; height: number };

const own = (file: string, alt: string, width: number, height: number): Photo => ({ src: `/images/${file}`, alt, width, height });

export const images = {
  hero: own("bm-autumn-estate.jpg", "Large mountain home with a dark shingle roof among bright autumn trees, roofed by Benchmark Roofing", 1800, 1350),
  autumnLodge: own("bm-autumn-lodge.jpg", "Wide view of a lodge-style mountain home and fall color, with a new Benchmark Roofing roof", 1800, 928),
  farmhouse: own("bm-farmhouse-wraparound.jpg", "Two-story farmhouse with a wraparound porch and a new gray architectural shingle roof", 1800, 1350),
  dormerSunset: own("bm-dormer-sunset.jpg", "Brick home with dormers and a full front porch under a new shingle roof at sunset", 1800, 1350),
  stoneChimney: own("bm-stone-chimney-home.jpg", "Mountain home with a tall stacked-stone chimney and a new charcoal shingle roof", 1800, 1350),
  logHome: own("bm-log-home.jpg", "Log home with a new dark shingle roof and covered front porch", 1800, 1350),
  copperMetal: own("bm-copper-metal-roof.jpg", "Large home with a copper-colored standing seam metal roof and dormers", 1800, 1013),
  metalBoathouse: own("bm-metal-boathouse.jpg", "Lake boathouse with a black standing seam metal roof over the water", 1350, 1800),
  lakeBoathouse: own("bm-lake-boathouse.jpg", "Stone lake boathouse with a dark roof on calm water below the mountains", 1290, 960),
  lakeBoathouseTall: own("bm-lake-boathouse-tall.jpg", "Two-story lake boathouse with a dark roof surrounded by landscaping", 1350, 1800),
  boathousePorch: own("bm-boathouse-porch.jpg", "Lake boathouse with a timber-frame gable and new shingle roof", 1350, 1800),
  aerialLakeEstate: own("bm-aerial-lake-estate.jpg", "Drone view of a large lakefront home with a new gray shingle roof and private dock", 1440, 1080),
  aerialPoolEstate: own("bm-aerial-pool-estate.jpg", "Drone view of a large home and pool with a complex new shingle roof", 1440, 1080),
  aerialNewBuild: own("bm-aerial-new-build.jpg", "Drone view of a new construction home with a fresh black shingle roof", 1290, 981),
  aerialGrayShingles: own("bm-aerial-gray-shingles.jpg", "Drone view of a hip roof with new light gray architectural shingles", 1440, 1080),
  aerialGrayRoof: own("bm-aerial-gray-roof.jpg", "Drone view of a two-story roof with new gray shingles and skylights", 1800, 1350),
  aerialDormers: own("bm-aerial-dormers.jpg", "Drone view of a roof with three dormers and new dark shingles", 1800, 1350),
  droneInspection: own("bm-drone-inspection.jpg", "Drone photo of a shingle roof with metal porch roofs taken during a roof inspection", 1440, 1080),
  dronePoolRoof: own("bm-drone-pool-roof.jpg", "Overhead drone photo of a hip roof next to a swimming pool, taken for a roof inspection", 1440, 1080),
  installUnderlayment: own("bm-install-underlayment.jpg", "Benchmark Roofing crew installing new roofing over blue underlayment, with ladders and tarps protecting the driveway", 1800, 1350),
  deckingCrew: own("bm-decking-crew.jpg", "Benchmark Roofing crew on fresh roof decking during a tear-off and re-roof", 1800, 1013),
  underlaymentWoods: own("bm-underlayment-woods.jpg", "Crew installing underlayment on a long roof on a wooded mountain lot", 1078, 812),
  newBarnRoof: own("bm-new-barn-roof.jpg", "Fresh gray shingles on a long new barn roof with a work truck below", 1800, 1350),
  ridgeCloseup: own("bm-ridge-closeup.jpg", "Close view of new architectural shingles along a roof ridge above the trees", 1078, 1440),
  tent: own("bm-benchmark-tent.jpg", "Benchmark Roofing job-site tent reading Call 706.499.1124 in front of a townhome row", 1350, 1800),
  yardSign: own("bm-yard-sign-home.jpg", "Finished home with a Benchmark Roofing yard sign showing 706.499.1124", 1800, 1350),
  newBuildInstall: own("bm-new-build-install.jpg", "New construction home getting its first roof, with lumber and materials staged", 1290, 980),
  modernFarmhouse: own("bm-modern-farmhouse.jpg", "New white modern farmhouse with a black shingle roof and red clay drive", 1290, 972),
  craftsmanGarage: own("bm-craftsman-garage.jpg", "New craftsman garage with three bays and a fresh shingle roof", 1800, 1211),
  newGarage: own("bm-new-garage.jpg", "New two-car garage with a shingle roof and carriage doors", 1800, 1370),
  newBuildPorch: own("bm-new-build-porch.jpg", "New construction home with a fresh shingle roof and covered back porch", 1800, 1350),
  whiteColonial: own("bm-white-colonial.jpg", "White colonial home with dormers, a wraparound porch and a new shingle roof", 1731, 967),
  brickDeck: own("bm-brick-deck-home.jpg", "Brick two-story home with a large rear deck and new shingle roof", 1290, 980),
  brickTwoStory: own("bm-brick-two-story.jpg", "Brick two-story home with a new dark shingle roof under a blue sky", 1800, 1350),
  graySiding: own("bm-gray-siding-home.jpg", "Gray two-story home with a new shingle roof and sunroom", 1800, 1350),
  cabinDeck: own("bm-cabin-deck.jpg", "Mountain cabin with a wraparound deck and new shingle roof", 1800, 1350),
  cabinPorch: own("bm-cabin-porch.jpg", "Wood cabin with a full front porch and new roof in the trees", 1800, 1350),
  brownCabin: own("bm-brown-cabin.jpg", "Brown cabin with a new gray roof and front deck", 1800, 1350),
  whiteCottage: own("bm-white-cottage.jpg", "White cottage with a new metal roof and front porch", 1800, 1350),
  aerialMetal: own("bm-aerial-metal-roof.jpg", "Drone view of a farmhouse with a new blue-gray metal roof", 1440, 1080),
  metalDeck: own("bm-metal-roof-deck.jpg", "New metal roof panels over a covered deck", 1350, 1800),
  stormDamage: own("bm-storm-damaged-shingles.jpg", "Storm-damaged shingles torn loose on a roof slope", 1284, 1718),
  wornRoof: own("bm-aerial-worn-roof.jpg", "Overhead view of a worn shingle roof photographed during an inspection", 1284, 728),
  commercial: own("bm-commercial-building.jpg", "Long single-story commercial building with a new shingle roof and a large parking lot", 1800, 1350),
  manufactured: own("bm-manufactured-home.jpg", "Manufactured home with a new shingle roof and covered porch", 1800, 1350),
  blueCape: own("bm-blue-cape-porch.jpg", "Blue Cape Cod home with a white porch and a new shingle roof", 1800, 1350),
  ranchDusk: own("bm-ranch-dusk.jpg", "Ranch home at dusk with a new light shingle roof", 1800, 1350),
  brickRanch: own("bm-brick-ranch.jpg", "Brick ranch home with a new shingle roof and green lawn", 1290, 952),
  twoStoryAutumn: own("bm-two-story-autumn.jpg", "Two-story home in autumn light with a new shingle roof", 1800, 1350),
  shakeHome: own("bm-shake-mountain-home.jpg", "Shake-sided mountain home with a new roof and Japanese maple", 1800, 1350),
  mountainDusk: own("bm-mountain-home-dusk.jpg", "Mountain home with a new roof at dusk above a stone driveway", 1440, 1080),
  lakeViewHome: own("bm-lake-view-home.jpg", "Lake-view home with a new roof and mountains across the water", 1800, 1350),
  aerialRanch: own("bm-aerial-ranch-woods.jpg", "Drone view of a ranch home with a new gray roof on a wooded lot", 1800, 1350),
  farmhouseGarage: own("bm-farmhouse-garage.jpg", "Farmhouse and detached garage, both with new shingle roofs", 1800, 1350),
  whitePorch: own("bm-white-porch-home.jpg", "White home with a full front porch and new dark shingle roof", 1800, 1350),
  sliderDuring: own("bm-slider-during.jpg", "Benchmark Roofing crew mid-install on a brick Cape Cod home, with the old roof stripped and new underlayment down", 1600, 1000),
  sliderAfter: own("bm-slider-after.jpg", "The same brick Cape Cod home with its finished new gray shingle roof and a Benchmark Roofing yard sign", 1600, 1000),
} satisfies Record<string, Photo>;

export type ImageKey = keyof typeof images;
