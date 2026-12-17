/*
 * Learner reviews for the "Proof, not promises" section.
 *
 * SAMPLE CONTENT: these three are placeholders written for the layout, not
 * real learners. Replace each one with a real review (and set
 * `sample: false`, or remove the field). While `sample` is true the card
 * shows a small "Sample" tag so a placeholder can't pass for a real review.
 */

export type Review = {
  quote: string;
  name: string;
  role: string;
  /** Optional photo in /public, e.g. "/images/reviews/name.webp". Initials are shown without one. */
  photo?: string;
  sample?: boolean;
};

export const reviews: Review[] = [
  {
    quote:
      "The curriculum finally connected the dots for me, from RAG to actually deploying it for a real use case.",
    name: "Aarav S.",
    role: "Backend Engineer",
    sample: true,
  },
  {
    quote:
      "Building the projects end to end taught me more than any tutorial. I now scope the problem before I write code.",
    name: "Priya M.",
    role: "Software Engineer",
    sample: true,
  },
  {
    quote: "The lectures make the FDE role click, and the notes and labs on the platform are worth far more than ₹99.",
    name: "Rohan K.",
    role: "Final-year CS student",
    sample: true,
  },
];
