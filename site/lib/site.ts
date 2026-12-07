export const site = {
  name: "Birehan Zewdie",
  initials: "BZ",
  role: "Full-Stack AI Engineer",
  tagline:
    "Applied AI engineer. I build products from the Next.js frontend through the FastAPI backend and the model — remote for UK/US teams from Addis Ababa (UTC+3).",
  longDescription:
    "Applied AI / full-stack engineer. Co-founder at Tasklet since Jan 2026. Before that, full-time AI/ML at The COOL Company (May 2025 to Nov 2025), machine learning at Adludio (May 2024 to May 2025), and AI software engineering at Eskalate (Feb 2023 to Apr 2024). Production ML (LightGBM), LLM apps (RAG, agents), FastAPI/Postgres, and Next.js. Open to remote contractor/EOR roles and relocation.",
  email: "birehananteneh4@gmail.com",
  /** E.164; used for display and wa.me links */
  whatsapp: "+251982070195",
  url: "https://birehan.me",
  /** Professional headshot, served from site/public */
  image: "/birehan-zewdie.jpg",
  location: {
    city: "Addis Ababa",
    region: "Addis Ababa",
    country: "Ethiopia",
    countryCode: "ET",
  },
  bookingUrl: "",
  plausibleDomain: "birehan.me",
  social: {
    github: "https://github.com/birehan",
    linkedin: "https://linkedin.com/in/birehan",
    upwork: "https://www.upwork.com/freelancers/birehanzewdie",
    medium: "https://medium.com/@birehanzewdie4",
    twitter: "",
  },
  availability: {
    open: true,
    text: "Open to remote Applied AI / Full-Stack AI roles (contractor, EOR, or full-time). Based in Addis Ababa (UTC+3); open to relocation.",
  },
} as const;

export type Site = typeof site;

export function getWhatsAppHref(): string {
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
}

/** Absolute canonical URL for a given path (leading slash, keeps trailing slash convention). */
export function canonical(path = "/"): string {
  const base = site.url.replace(/\/$/, "");
  if (path === "/" || path === "") return `${base}/`;
  const clean = `/${path.replace(/^\/+/, "").replace(/\/+$/, "")}/`;
  return `${base}${clean}`;
}
