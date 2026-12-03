export type SearchFilter = {
  value: string;
  label: string;
};

export const searchFilters: SearchFilter[] = [
  { value: "all", label: "Everything" },
  { value: "cases", label: "Cases" },
  { value: "legislation", label: "Legislation" },
  { value: "guides", label: "Guides" },
  { value: "templates", label: "Templates" },
];

export const popularSearches: string[] = [
  "stay of execution",
  "adverse possession",
  "wrongful dismissal",
  "Act 992",
];
