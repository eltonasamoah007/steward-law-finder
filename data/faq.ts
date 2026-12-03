export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Which courts does Steward cover?",
    answer:
      "Decisions of the Supreme Court, Court of Appeal and High Court, including the Commercial and Land Divisions, along with selected tribunal decisions. New judgments are added every week.",
  },
  {
    question: "Can I rely on answers from Steward AI?",
    answer:
      "Steward AI is a research aid, not legal advice. Every answer links to its sources so you can read the judgment or section yourself before relying on it.",
  },
  {
    question: "Is there a plan for law students?",
    answer:
      "Yes. Students with a valid institutional email get discounted access to cases, guides and the AI assistant.",
  },
  {
    question: "Can my firm share one subscription?",
    answer:
      "Firm and institutional plans include multiple seats, shared research folders and central billing. Contact us for a quote.",
  },
  {
    question: "How do I pay?",
    answer: "You can pay by mobile money or card, monthly or yearly.",
  },
];
