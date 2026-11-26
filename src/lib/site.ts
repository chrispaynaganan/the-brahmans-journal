export const SITE = {
  name: "The Brahmans’ Journal",
  tagline: ["Inquisitive Words", "Empowered Voice"] as const,
  description:
    "Inquisitive Words, Empowered Voice. The official student publication of the University of Batangas Lipa City.",
  email: "inquiry@thebrahmansjournal.com",
  phone: "(+63) 912 345 6789",
  phoneHref: "tel:+639123456789",
  office:
    "3F, Building B, University of Batangas, Lipa Campus, Gov. Feliciano-Leviste Rd., Levitown, Inosluban, Lipa City, Batangas 4217",
  xHandle: "thebrahmansjournal",
  // TODO: confirm the publication's official social URLs before going live.
  social: {
    facebook: "https://www.facebook.com/thebrahmansjournal",
    x: "https://x.com/thebrahmansjournal",
    instagram: "https://www.instagram.com/thebrahmansjournal",
    youtube: "https://www.youtube.com/@thebrahmansjournal",
  },
};

export type NavKey =
  | "news"
  | "sports"
  | "opinion"
  | "devcomm"
  | "features"
  | "literary"
  | "graphics"
  | "about";

export const NAV: { key: NavKey; label: string; href: string; footer: string }[] = [
  { key: "news", label: "NEWS", href: "/", footer: "News" },
  { key: "sports", label: "SPORTS", href: "/sports", footer: "Sports" },
  { key: "opinion", label: "OPINION", href: "/opinion", footer: "Opinion" },
  { key: "devcomm", label: "DEVCOMM", href: "/devcomm", footer: "Devcomm" },
  { key: "features", label: "FEATURES", href: "/features", footer: "Features" },
  { key: "literary", label: "LITERARY", href: "/literary", footer: "Literary" },
  { key: "graphics", label: "GRAPHICS", href: "/graphics", footer: "Graphics" },
  { key: "about", label: "ABOUT US", href: "/about", footer: "About Us" },
];

export const QUICK_LINKS = [
  { label: "Archive of Issues", href: "/archive" },
  { label: "Layout Guidelines", href: "/layout-guidelines" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export function navKeyFromPath(pathname: string): NavKey {
  const seg = pathname.split("/")[1] ?? "";
  if (seg === "" || seg === "news") return "news";
  const hit = NAV.find((n) => n.key === seg);
  return hit ? hit.key : "news";
}
