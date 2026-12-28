export type Quote = { text: string; from: "very" | "esteemed" | "w"; signature: string };

/** What colleagues say. The first one is displayed when the page opens. */
export const quotes: Quote[] = [
  { text: "Just shy of being interesting", from: "very", signature: "Very esteemed colleague" },
  { text: "You’re the only one working around here", from: "w", signature: "W. (context irrelevant)" },
  { text: "Almost as competent as he is funny", from: "esteemed", signature: "Esteemed colleague" },
  { text: "Sometimes has intuitions that can sometimes prove useful", from: "very", signature: "Very esteemed colleague" },
  { text: "You’re the best colleague-type human in the entire universe", from: "w", signature: "W. (he’s a fan)" },
];
