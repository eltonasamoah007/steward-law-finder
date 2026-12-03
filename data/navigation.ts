export type NavIcon = "search" | "book" | "scale" | "sparkles" | "help" | "message" | "activity" | "graduation";

export type NavMenuItem = {
  label: string;
  description: string;
  href: string;
  icon: NavIcon;
  badge?: string;
};

export type NavEntry =
  | { kind: "link"; label: string; href: string }
  | { kind: "menu"; label: string; items: NavMenuItem[] };

export const announcement = {
  tag: "New",
  text: "Citator flags are live: see at a glance if a case is still good law.",
  cta: "See how",
  href: "/citator",
};

export const navEntries: NavEntry[] = [
  {
    kind: "menu",
    label: "Product",
    items: [
      { label: "Case Finder", description: "Search judgments by name, citation or principle.", href: "/cases", icon: "search" },
      { label: "Citator", description: "Check whether a case is still good law.", href: "/citator", icon: "scale", badge: "New" },
      { label: "Legislation", description: "Acts, L.I.s and court rules, with amendment history.", href: "/legislation", icon: "book" },
      { label: "Steward AI", description: "Ask questions; get answers pinned to the paragraph.", href: "/ai-assistant", icon: "sparkles" },
    ],
  },
  {
    kind: "menu",
    label: "Resources",
    items: [
      { label: "Practice Guides", description: "Plain-language overviews of key areas of law.", href: "/guides", icon: "book" },
      { label: "Templates", description: "Court-ready precedents and agreements.", href: "/templates", icon: "message" },
      { label: "Student Hub", description: "Case briefs and reading lists for exams and moots.", href: "/students", icon: "graduation" },
      { label: "Help Centre", description: "Guides for getting the most out of Steward.", href: "/help", icon: "help" },
    ],
  },
  { kind: "link", label: "Pricing", href: "/pricing" },
  { kind: "link", label: "Insights", href: "/insights" },
  { kind: "link", label: "Contact", href: "/contact" },
];
