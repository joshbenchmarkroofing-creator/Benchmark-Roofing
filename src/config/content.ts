import { site } from "./site";
import type { ImageKey } from "./images";

/* --------------------------------------------------------------------------
 *  REVIEWS
 *  Real Google reviews of Benchmark Roofing, copied word for word from the
 *  company's Google Business Profile on December 15, 2026 (5.0 stars, 40
 *  reviews). Names are shortened to first name and last initial. Left out on
 *  purpose: reviews written to "Hometown Roofing" (the company's earlier
 *  name) and one review by a team member listed on the company website.
 *  Ask Josh before launch if he'd like any added or removed.
 * ------------------------------------------------------------------------ */
export const reviewsAreSamples = false;

const allReviews = [
  {
    name: "Pr4mer",
    location: "Google review",
    project: "Pre-purchase inspection and new roof",
    rating: 5,
    text: "Before we even purchased the house, he took the time to thoroughly assess the condition of the roof and gave us honest, knowledgeable guidance that helped us make an informed decision. What really stood out was his integrity and foresight — he anticipated rising material and fuel costs and worked proactively with us to keep the project within his original quoted price.",
  },
  {
    name: "Katie W.",
    location: "Google review",
    project: "Leak, insurance claim and new roof",
    rating: 5,
    text: "After informing us we needed a new roof and explaining the insurance process, Josh covered the worst spots on our roof to prevent further damage. He did this before we even signed the paperwork. The crew arrived early and was gone by the time I came home from work. The only evidence they were there was the beautiful new roof.",
  },
  {
    name: "Todd L.",
    location: "Google review",
    project: "Roof replacement",
    rating: 5,
    text: "Josh and his team did an amazing job on replacing our roof. It looks fantastic. He's not happy unless you're happy, and we were very happy. You can't beat the price and fantastic workmanship by his crew. They arrived bright and early and by late afternoon had the job completed. You would never know they were there.",
  },
  {
    name: "Deborah S.",
    location: "Google review",
    project: "New roof",
    rating: 5,
    text: "Their communication was clear and consistent throughout the entire process, and they made everything incredibly easy to navigate. They paid attention to every detail and made sure the job was done right the first time. The cleanup was also excellent. You'd never know they had been there except for the beautiful new roof.",
  },
  {
    name: "Rick S.",
    location: "Google review",
    project: "Roof inspection and repair",
    rating: 5,
    text: "Josh came out promptly to address a concern with my roof. He did a thorough search with a drone as well as viewing it \"hand and eyes\" with a ladder inside and outside the area in question. He spotted a problem and fixed it and even went further and staved off a potential one.",
  },
  {
    name: "Julian M.",
    location: "Google review",
    project: "Roof replacement",
    rating: 5,
    text: "Josh and his crew were very responsive from the initial contact until completion. Josh took the time to explain everything and made us feel very comfortable with the process. Josh's crew showed up on time and were clean and professional. Benchmark was responsive, professional and affordable.",
  },
  {
    name: "Joshua O.",
    location: "Google review",
    project: "Full roof replacement",
    rating: 5,
    text: "I shopped around and received several different quotes from other roofing companies and Benchmark Roofing had the best price by far. Josh and his crew came the same day I called and provided me with an estimate and came out a couple of days later and replaced my entire roof in ONE day!",
  },
  {
    name: "Cory W.",
    location: "Google review",
    project: "Storm damage replacement",
    rating: 5,
    text: "They got me approved for a full replacement after the storm and did almost all of the communication with my insurance company. Everything was done quickly and my house looks amazing with the new roof. Not to mention the crew was very nice. I definitely recommend Benchmark!",
  },
  {
    name: "Keith & Kelly M.",
    location: "Google review",
    project: "Roof, outbuilding and gutter",
    rating: 5,
    text: "Josh and his team went above and beyond. They finished the roof in just a little over a day, he replaced the shingles on our building so they matched the house, added a gutter to our back porch, and completely rebuilt the back steps on our porch. Everything looks great.",
  },
  {
    name: "Brooke W.",
    location: "Google review",
    project: "New roof",
    rating: 5,
    text: "Benchmark was hands down the best we could have asked for. They were super professional. They showed up when they said they would. The installation of the new roof was perfect, even when they hit unanticipated challenges. Of all contractors we have worked with, this is the best experience we have had.",
  },
  {
    name: "Terri E.",
    location: "Google review",
    project: "Roof installation",
    rating: 5,
    text: "Everything about Benchmark Roofing was excellent. Josh is very professional and helpful. He made sure that I found the exact shingles that I wanted and then made sure that the job was done to my satisfaction. He goes above and beyond! Five stars!",
  },
  {
    name: "Jesse B.",
    location: "Google review",
    project: "Roof and new gutters",
    rating: 5,
    text: "Josh and his crew are fantastic! They always are very responsive and on the mark with everything they say. They did a great job on my roof and installed new gutters that looks great. Definitely recommend!",
  },
  {
    name: "Natalie N.",
    location: "Google review",
    project: "Leak repair",
    rating: 5,
    text: "We had a small leak but Joshua and his crew were fast to help us get it fixed! Very friendly and very helpful to me and my family!",
  },
  {
    name: "jt K.",
    location: "Google review",
    project: "Roof replacement",
    rating: 5,
    text: "Josh and his crew are amazing, they done a fantastic job from start to finish! Very professional and clean roofing company. His crew made sure everything was done rite. Highly recommend Josh and his crew!",
  },
];

/* --------------------------------------------------------------------------
 *  PROJECT GALLERY — all Benchmark Roofing's own photos (Google profile)
 * ------------------------------------------------------------------------ */
export const galleryIsDemo = false;

export type GalleryCategory = "Homes" | "Lake & mountain" | "New construction" | "Metal" | "On the job" | "Drone views";

const allProjects: { title: string; category: GalleryCategory; location: string; image: ImageKey; own?: boolean }[] = [
  { title: "Mountain home in fall color", category: "Lake & mountain", location: "North Georgia", image: "hero", own: true },
  { title: "Copper standing seam roof", category: "Metal", location: "North Georgia", image: "copperMetal", own: true },
  { title: "Farmhouse with wraparound porch", category: "Homes", location: "North Georgia", image: "farmhouse", own: true },
  { title: "Crew mid-install, driveway tarped", category: "On the job", location: "North Georgia", image: "installUnderlayment", own: true },
  { title: "Lakefront home and dock", category: "Drone views", location: "North Georgia", image: "aerialLakeEstate", own: true },
  { title: "Stone boathouse", category: "Lake & mountain", location: "North Georgia", image: "lakeBoathouse", own: true },
  { title: "Brick Cape Cod at sunset", category: "Homes", location: "North Georgia", image: "dormerSunset", own: true },
  { title: "Black metal boathouse", category: "Metal", location: "North Georgia", image: "metalBoathouse", own: true },
  { title: "New modern farmhouse", category: "New construction", location: "North Georgia", image: "modernFarmhouse", own: true },
  { title: "Stacked-stone chimney home", category: "Lake & mountain", location: "North Georgia", image: "stoneChimney", own: true },
  { title: "Fresh decking, crew at work", category: "On the job", location: "North Georgia", image: "deckingCrew", own: true },
  { title: "Estate and pool from above", category: "Drone views", location: "North Georgia", image: "aerialPoolEstate", own: true },
  { title: "White colonial with dormers", category: "Homes", location: "North Georgia", image: "whiteColonial", own: true },
  { title: "Log home", category: "Lake & mountain", location: "North Georgia", image: "logHome", own: true },
  { title: "Three-bay craftsman garage", category: "New construction", location: "North Georgia", image: "craftsmanGarage", own: true },
  { title: "Farmhouse metal roof from above", category: "Metal", location: "North Georgia", image: "aerialMetal", own: true },
  { title: "Brick two-story", category: "Homes", location: "North Georgia", image: "brickTwoStory", own: true },
  { title: "Lodge in autumn", category: "Lake & mountain", location: "North Georgia", image: "autumnLodge", own: true },
  { title: "Job-site tent, townhome re-roof", category: "On the job", location: "North Georgia", image: "tent", own: true },
  { title: "New build, first roof", category: "New construction", location: "North Georgia", image: "aerialNewBuild", own: true },
  { title: "Shake-sided mountain home", category: "Lake & mountain", location: "North Georgia", image: "shakeHome", own: true },
  { title: "Cottage with metal roof", category: "Metal", location: "North Georgia", image: "whiteCottage", own: true },
  { title: "Underlayment on a wooded lot", category: "On the job", location: "North Georgia", image: "underlaymentWoods", own: true },
  { title: "Three dormers, new shingles", category: "Drone views", location: "North Georgia", image: "aerialDormers", own: true },
  { title: "Cabin with wraparound deck", category: "Lake & mountain", location: "North Georgia", image: "cabinDeck", own: true },
  { title: "Brick home with rear deck", category: "Homes", location: "North Georgia", image: "brickDeck", own: true },
  { title: "Timber-frame boathouse", category: "Lake & mountain", location: "North Georgia", image: "boathousePorch", own: true },
  { title: "New construction, covered porch", category: "New construction", location: "North Georgia", image: "newBuildPorch", own: true },
  { title: "Hip roof, light gray shingles", category: "Drone views", location: "North Georgia", image: "aerialGrayShingles", own: true },
  { title: "Gray two-story with sunroom", category: "Homes", location: "North Georgia", image: "graySiding", own: true },
  { title: "Metal over a covered deck", category: "Metal", location: "North Georgia", image: "metalDeck", own: true },
  { title: "Mountain home at dusk", category: "Lake & mountain", location: "North Georgia", image: "mountainDusk", own: true },
  { title: "New barn roof", category: "New construction", location: "North Georgia", image: "newBarnRoof", own: true },
  { title: "Wood cabin porch", category: "Lake & mountain", location: "North Georgia", image: "cabinPorch", own: true },
  { title: "Two-story in autumn light", category: "Homes", location: "North Georgia", image: "twoStoryAutumn", own: true },
  { title: "Ranch on a wooded lot", category: "Drone views", location: "North Georgia", image: "aerialRanch", own: true },
  { title: "Blue Cape Cod", category: "Homes", location: "North Georgia", image: "blueCape", own: true },
  { title: "Lake-view home", category: "Lake & mountain", location: "North Georgia", image: "lakeViewHome", own: true },
  { title: "Farmhouse and garage", category: "Homes", location: "North Georgia", image: "farmhouseGarage", own: true },
  { title: "Two-car garage", category: "New construction", location: "North Georgia", image: "newGarage", own: true },
  { title: "Brick ranch", category: "Homes", location: "North Georgia", image: "brickRanch", own: true },
  { title: "Ranch at dusk", category: "Homes", location: "North Georgia", image: "ranchDusk", own: true },
];

/** Not used on this site (kept so shared components compile). */
const allBeforeAfter: { title: string; before: ImageKey; after: ImageKey; note: string }[] = [];

/* --------------------------------------------------------------------------
 *  FAQ — answers stick to what Benchmark publicly says and what reviews show
 * ------------------------------------------------------------------------ */
const allFaqGroups: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Estimates and pricing",
    items: [
      { q: "Are inspections and estimates really free?", a: "Yes. Benchmark always offers free roof inspections and free estimates. Call (706) 499-1124 or send the form and Josh will set a time." },
      { q: "How much does a new roof cost in North Georgia?", a: "It depends on roof size, pitch, complexity, material and how many layers need removing. The cost estimator gives a sample range in under a minute. A free estimate after Josh sees your roof gives you the real number." },
      { q: "Do you offer financing?", a: "Yes, financing is available. Ask Josh about current options when he gives you your estimate." },
    ],
  },
  {
    title: "The roofing process",
    items: [
      { q: "How long does a roof replacement take?", a: "Many homes are finished in a single day. Several of our Google reviews mention a complete roof done in one day. Bigger or steeper roofs can take longer, and weather can shift the schedule." },
      { q: "Will you clean up?", a: "Yes. Tarps go down to protect the drive and landscaping, and the site is cleaned before the crew leaves. Reviewers keep saying the same thing: you'd never know we were there except for the new roof." },
      { q: "Do I need to be home?", a: "No. Many homeowners are at work during the job. We'll confirm access, parking and where the trailer goes beforehand." },
      { q: "Do you do commercial roofs too?", a: "Yes. Benchmark handles roofing from residential to commercial. Call to talk through your building." },
    ],
  },
  {
    title: "Materials",
    items: [
      { q: "What shingles do you install?", a: "Benchmark installs architectural shingles from major manufacturers, including GAF and CertainTeed. Josh will help you choose the exact shingle and color." },
      { q: "Do you install metal roofs?", a: "Yes. Metal roofing is one of our services, from standing seam on lake homes and boathouses to metal porch and outbuilding roofs." },
    ],
  },
  {
    title: "Storms and insurance",
    items: [
      { q: "Do you help with insurance claims?", a: "Yes. We inspect and photograph storm and hail damage, explain the insurance process and handle much of the communication with your insurance company. Coverage decisions are made by your insurer." },
      { q: "What if my roof is leaking right now?", a: "Call (706) 499-1124. When it's needed, we'll cover the damaged area to prevent further damage while the repair or claim is sorted out." },
      { q: "How do I know if I have storm damage?", a: "Look for missing shingles, granules in gutters, dented vents or new leaks. Hail damage often isn't visible from the ground, so get a free inspection after a big storm. We use a drone to see the whole roof." },
    ],
  },
  {
    title: "Warranties",
    items: [
      { q: "What warranties come with a new roof?", a: "Every roof includes the manufacturer's product warranty for the materials installed. Your written estimate spells out the warranty coverage for your roof." },
    ],
  },
];

/* ---- Feature switches (site.features): hide metal and financing content when off ---- */
const mentionsMetal = (t: string) => /metal|standing seam/i.test(t);
const mentionsFinancing = (t: string) => /financ/i.test(t);
const keep = (t: string) => (site.features.metal || !mentionsMetal(t)) && (site.features.financing || !mentionsFinancing(t) || /financing is available/i.test(t));

export const reviews = allReviews;
export const projects = allProjects.filter((p) => site.features.metal || p.category !== "Metal");
export const galleryCategories = (["Homes", "Lake & mountain", "Metal", "New construction", "On the job", "Drone views"] as GalleryCategory[]).filter((c) => projects.some((p) => p.category === c));

/** Real, aligned pair from the same Benchmark job: mid-install and finished. */
export const ownBeforeAfter = {
  title: "Brick Cape Cod re-roof",
  location: "North Georgia",
  before: "sliderDuring" as ImageKey,
  after: "sliderAfter" as ImageKey,
  beforeLabel: "Mid-install",
  afterLabel: "Finished",
  beforeNote: "Old roof off, new underlayment down, crew at work",
  afterNote: "New architectural shingles, cleaned up, sign in the yard",
};
export const beforeAfter = allBeforeAfter.filter((b) => keep(b.title + b.note));
export const faqGroups = allFaqGroups.map((g) => ({ ...g, items: g.items.filter((i) => keep(i.q + i.a)) }));

/* --------------------------------------------------------------------------
 * Job story: the interactive "inside a Benchmark job" walkthrough. Every stage
 * uses Benchmark's own photos, so each shows a "Benchmark Roofing job" tag.
 * ------------------------------------------------------------------------ */
export const jobStory: { stage: string; title: string; body: string; image: ImageKey; real: boolean; /** Tailwind object-position class for cropping. */ position?: string }[] = [
  {
    stage: "Inspect",
    title: "Eyes on the whole roof",
    body: "Josh inspects from a ladder and from the air. Drone photos show every slope, so you see exactly what he sees.",
    image: "droneInspection",
    real: true,
  },
  {
    stage: "Protect",
    title: "Tarps down before anything comes off",
    body: "Driveways, beds and walkways get covered and materials are staged out of the way before the crew starts.",
    image: "installUnderlayment",
    real: true,
    position: "object-[50%_40%]",
  },
  {
    stage: "Tear-off",
    title: "Down to the deck",
    body: "Old layers come off so the decking can be checked and any bad boards replaced before the new roof goes on.",
    image: "deckingCrew",
    real: true,
  },
  {
    stage: "Install",
    title: "Underlayment, then shingles",
    body: "Underlayment seals the deck, then the new roof goes on with flashing and ridge caps finished by the same crew.",
    image: "underlaymentWoods",
    real: true,
  },
  {
    stage: "Finished",
    title: "Clean site, new roof",
    body: "The crew cleans up before leaving. Many homes are finished the same day, and the yard sign is often the only clue we were there.",
    image: "yardSign",
    real: true,
  },
];
