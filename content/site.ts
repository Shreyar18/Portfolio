import type { Job, Link, Profile, SideProject } from "@/lib/types";

// Everything on the home page lives here. Change words here, not in components.
// Rules: never invent numbers or claims; confidential details stay off the page.

export const profile: Profile = {
  name: "Shreya R",
  // Her chosen hero (15 Dec 2026): "SHREYA IS" + a typed word, around text-art mountains.
  // Words are from her About facts. Don't change them without her say-so.
  lead: "Shreya is",
  words: ["designing", "building", "trekking", "drawing", "reading"],
  role: "A self-taught product designer with 4.5+ years of experience",
  intro: "Currently at FYERS. I've also worked in gaming and B2C, on products used by **1M+ users**.",
  portrait: {
    src: "/img/portrait-trek.jpg",
    alt: "Shreya R on a mountain trek, smiling and shading her eyes from the sun, with a backpack and trekking pole",
    width: 1206,
    height: 1345,
  },
  avatar: { src: "/img/about.jpg", alt: "", width: 1000, height: 1000 },
  // Her line (12 Dec 2026), handwritten under the polaroid.
  portraitCaption: "Always curious. Always exploring.",
  email: "shreyarmadivala18@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/r-shreya",
    resume: "https://drive.google.com/file/d/1bgh8Nef4t42Xf_6Ved0tOeXRxqjm5tXZ/view?usp=sharing",
    medium: "https://medium.com/@shreyar18",
    twitter: "https://twitter.com/__shreyar__",
    instagram: "https://www.instagram.com/siireya.design/",
  },
};

// Hero background pattern. Options to compare: "topo" | "grid" | "trail".
export const heroPattern: "topo" | "grid" | "trail" = "grid";

export const nav: Link[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
];

export const experience: Job[] = [
  {
    company: "FYERS Securities",
    roles: [
      { title: "Product Designer 2", from: "Apr 2025", to: "Present" },
      { title: "UX Designer 2", from: "Aug 2023", to: "Apr 2025" },
    ],
  },
  { company: "Khelgully Gaming", roles: [{ title: "Product Designer", from: "Feb 2022", to: "Jul 2023" }] },
  { company: "AthrV-Ed", roles: [{ title: "UI/UX Intern", from: "Sep 2021", to: "Feb 2022" }] },
];

export const sideProjects: SideProject[] = [
  {
    title: "Am I Underpaid?",
    body: "An AI compensation benchmark that helps tech professionals check pay parity. Built solo at the Hermes Agent Buildathon with Codex and Hermes Agent.",
    href: "https://am-i-underpaid.shreyar490.workers.dev/",
    linkLabel: "Try it",
  },
];

export const writing: Link[] = [
  {
    label: "Upselling services while booking a hotel on TripAdvisor",
    href: "https://medium.com/@shreyar18/upselling-services-while-booking-the-hotel-in-the-tripadvisor-app-8d4d19a1f620",
    external: true,
  },
  {
    label: "Increasing user retention for a baby-care grocery app",
    href: "https://shreyardesign.notion.site/An-attempt-to-increase-User-Retention-for-a-Grocery-App-that-offers-Baby-Care-Products-3b6c0ec020804f718cbd8c8e824566c6",
    external: true,
  },
];

export const about = {
  // Her trek photos, as scrapbook prints that slide sideways while About is pinned (13 Dec 2026).
  // focus: which part stays in view when the print crops the photo (CSS object-position).
  photos: [
    { src: "/img/about/trek-2.jpg", alt: "Shreya R sitting in a meadow of wildflowers below a glacier, holding a small bunch of flowers", width: 1070, height: 1200 },
    { src: "/img/about/trek-4.jpg", alt: "Shreya R playfully raising a trekking pole over laughing friends on a mountain slope", width: 675, height: 1200, focus: "50% 30%" },
    { src: "/img/about/trek-5.jpg", alt: "Shreya R laughing between friends playing tug of war with a trekking pole, a snow peak glowing at sunrise behind", width: 1125, height: 2000, focus: "50% 62%" },
    { src: "/img/about/trek-3.jpg", alt: "Shreya R laughing with her hands on her head, sunset lighting the snowy ridge behind", width: 900, height: 1200 },
    { src: "/img/about/fyers-award.jpg", alt: "Shreya R with four colleagues at the FYERS office, each holding a FYERS Force Award certificate", width: 1206, height: 1060, focus: "50% 40%" },
  ] as { src: string; alt: string; width: number; height: number; focus?: string }[],
  title: "About me",
  paragraphs: [
    // Her facts (13 Dec 2026): from Udupi, grew up on the coast, loves the mountains.
    "I'm Shreya, from Udupi. I grew up by the sea, and I love the mountains just as much. Most weekends I'm out on a trek, halfway up a climb, insisting the next ridge is the last one. It never is.",
    "In my free time I read comics, draw my own illustrations, and play table tennis and badminton.",
  ],
  facts: [
    { label: "Studied", value: "B.E. Electrical & Electronics, NMAMIT" },
    { label: "Certified", value: "NISM VII, VIII & XII" },
  ],
};

// Illustrations and brand work, shown as a strip that scrolls on its own.
// Add images to public/img/art/ and list them here. With no images the section
// shows grey placeholder tiles on localhost and is left out of the live site.
// Behind the sketchbook: the painted garden, an oak desk by a window, or nothing (the white page).
export const artworkBackdrop: "garden" | "desk" | "none" = "none";

export const artwork = {
  title: "Illustration & brand work",
  items: [
    // Ordered so each open spread pairs like shapes: squares with squares, wide ones with wide ones.
    { src: "/img/art/art-5.jpg", width: 1206, height: 1206, alt: "Illustration of a black cat asleep on a cloud-shaped cushion beside a smiling star pillow, under a window", original: { src: "/img/art/art-5-original.jpg", width: 1206, height: 1204, alt: "Original photo: a black cat asleep against a cloud-shaped cushion beside a star pillow" } },
    { src: "/img/art/art-3.jpg", width: 1206, height: 1182, alt: "Flat vector illustration of snow-covered mountains under a cloudy blue sky", original: { src: "/img/art/art-3-original.jpg", width: 1206, height: 1191, alt: "Original photo: snow-covered mountains under a cloudy sky" } },
    { src: "/img/art/art-4.jpg", width: 1206, height: 1185, alt: "Flat vector illustration of a black dog with a blue collar, mouth open, against a green background", original: { src: "/img/art/art-4-original.jpg", width: 1206, height: 1201, alt: "Original photo: a black dog with a blue collar, mouth open, in front of greenery" } },
    { src: "/img/art/art-1.jpg", width: 1206, height: 1211, alt: "Digital illustration of a smiling woman in a yellow floral kurta, chin on her hand, reaching toward a clay pot", original: { src: "/img/art/art-1-original.jpg", width: 1206, height: 1204, alt: "Original photo: the woman in a yellow floral kurta at a pottery wheel, holding clay" } },
    { src: "/img/art/art-2.jpg", width: 1206, height: 1187, alt: "Soft line illustration of a laughing girl with long pale hair and pink bows, one arm raised, with yellow sparkles" },
    { src: "/img/art/art-8.jpg", width: 1180, height: 1197, alt: "Flat portrait of a woman with a purple, navy and coral afro, cat-eye sunglasses and gold earrings on yellow" },
    { src: "/img/art/art-6.jpg", width: 1206, height: 878, alt: "Bold flat portrait of a woman with a dark bob and round yellow glasses against purple and pink" },
    { src: "/img/art/art-7.jpg", width: 1180, height: 821, alt: "Illustration of a woman with a dark bob at a pink laptop, surrounded by purple and magenta leaves, a bird and a coffee mug" },
    { src: "/img/art/art-10.jpg", width: 1206, height: 1204, alt: "Silhouette of a dog's head inside a glowing white ring on a black background" },
    { src: "/img/art/art-11.jpg", width: 1180, height: 1185, alt: "Top-down illustration of an artist's desk on purple: a palette, brushes, paint tubes, a sketchbook and a watercolour set" },
    { src: "/img/art/art-12.jpg", width: 1206, height: 1210, alt: "Lilac landscape of layered hills, a lake, two tall trees and a white sun in a pink sky" },
    { src: "/img/art/art-13.jpg", width: 1206, height: 1193, alt: "Fan art close-up of an anime character with white hair over one bright blue eye, collar pulled up" },
    { src: "/img/art/art-9.jpg", width: 1206, height: 835, alt: "Night forest illustration with pink, yellow and green trees on blue branches, a pale moon and floating dots" },
  ] as {
    src: string; alt: string; width: number; height: number;
    /** The photo the illustration was drawn from; the folded page corner swaps to it. */
    original?: { src: string; alt: string; width: number; height: number };
  }[],
};
