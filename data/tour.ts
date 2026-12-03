// Steps of the scroll-driven product tour
export type TourStep = {
  id: "judgment" | "citator" | "statute" | "ai";
  eyebrow: string;
  title: string;
  description: string;
};

export const tourSteps: TourStep[] = [
  {
    id: "judgment",
    eyebrow: "Judgments",
    title: "The ratio, highlighted for you.",
    description:
      "Every judgment opens with the key passage marked, so you can find the principle without reading forty pages first.",
  },
  {
    id: "citator",
    eyebrow: "Citator",
    title: "Know if it's still good law.",
    description:
      "Green, amber and red flags show how later courts have treated a case, with every citing judgment one click away.",
  },
  {
    id: "statute",
    eyebrow: "Legislation",
    title: "See the Act as it stood on any date.",
    description:
      "Follow each section through its amendments, and read the version that applied when the facts arose.",
  },
  {
    id: "ai",
    eyebrow: "Steward AI",
    title: "Answers pinned to the paragraph.",
    description:
      "Ask in plain English. Steward AI answers from Ghanaian authorities and links to the exact paragraph it relies on.",
  },
];
