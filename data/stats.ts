// Numbers shown in the band under the hero (animated count-up).
// PLACEHOLDER: replace with real figures before launch.
export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 18000, suffix: "+", label: "Judgments" },
  { value: 1200, suffix: "+", label: "Acts and L.I.s" },
  { value: 65, suffix: " yrs", label: "Of case law" },
  { value: 52, suffix: "", label: "Updates a year" },
];
