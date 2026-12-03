export type Insight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
};

// PLACEHOLDER articles: replace with real posts
export const insights: Insight[] = [
  {
    slug: "certiorari-after-origin-8",
    category: "Case Commentary",
    title: "Certiorari after Origin 8: when is an error 'patent' on the record?",
    excerpt:
      "How the Supreme Court has drawn the line between errors of law and errors within jurisdiction, and what that means for your next application.",
    date: "Nov 28, 2026",
    readTime: "7 min read",
    image: "/images/guides/court.png",
    imageAlt: "Court building",
  },
  {
    slug: "directors-duties-act-992",
    category: "Corporate",
    title: "Directors' duties under Act 992: five cases every adviser should know",
    excerpt: "The decisions shaping board conduct since the 2019 Companies Act.",
    date: "Nov 21, 2026",
    readTime: "5 min read",
  },
  {
    slug: "land-act-registration",
    category: "Property",
    title: "Registering land under the Land Act, 2020: what changed in practice",
    excerpt: "Search, registration and the new rules on customary interests.",
    date: "Nov 14, 2026",
    readTime: "6 min read",
  },
  {
    slug: "wrongful-dismissal-damages",
    category: "Employment",
    title: "Measuring damages for wrongful dismissal: the current approach",
    excerpt: "What the Court of Appeal now expects when assessing loss.",
    date: "Nov 7, 2026",
    readTime: "4 min read",
  },
];
