import type { Job, Link, Profile, SideProject } from "@/lib/types";

// Everything on the home page lives here. Change words here, not in components.
// Rules: never invent numbers or claims; confidential details stay off the page.

export const profile: Profile = {
  name: "Shreya R",
  // Her chosen headline. Don't change it without her say-so.
  headline: { lines: ["Designer who likes", "to build, and thinks", "in"], emphasis: "systems" },
  intro:
    "I'm Shreya, a product designer with 4.5+ years of experience, currently at FYERS. I've also worked in gaming and B2C, on products used by **1M+ users**.",
  portrait: {
    src: "/img/portrait.jpg",
    alt: "Shreya R, smiling, hair blowing in the wind against a blue sky",
    width: 800,
    height: 1000,
  },
  // Placeholder lines taken from her own About text. Replace with her lines.
  portraitCaption: "halfway up a climb",
  email: "rshreya.design@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/r-shreya",
    resume: "https://drive.google.com/file/d/1bgh8Nef4t42Xf_6Ved0tOeXRxqjm5tXZ/view?usp=sharing",
    medium: "https://medium.com/@shreyar18",
    twitter: "https://twitter.com/__shreyar__",
    instagram: "https://www.instagram.com/siireya.design/",
  },
};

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
  photo: { src: "/img/about.jpg", alt: "Shreya R, outdoors on a windy day", width: 1000, height: 1000 },
  title: "About me",
  paragraphs: [
    "I'm a bit of an adventurer. Most weekends I'm out on a trek, halfway up a climb, insisting the next ridge is the last one. It never is.",
    "In my free time I read comics, draw my own illustrations, and play table tennis and badminton. At home, there's Mimi, my cat.",
  ],
  facts: [
    { label: "Studied", value: "B.E. Electrical & Electronics, NMAMIT" },
    { label: "Certified", value: "NISM VII, VIII & XII" },
  ],
};

// Illustrations and brand work, shown as a strip that scrolls on its own.
// Add images to public/img/art/ and list them here. With no images the section
// shows grey placeholder tiles on localhost and is left out of the live site.
export const artwork = {
  title: "Illustration & brand work",
  items: [] as { src: string; alt: string; width: number; height: number }[],
};
