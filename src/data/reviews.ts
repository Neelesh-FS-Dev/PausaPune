// Public Google reviews for Pausa, copied from the listing (checked 2026-11-01).
// Names are shortened to first name and initial.
export interface Review {
  author: string;
  text: string;
}

export const reviewRating = { score: "5.0", count: 9 } as const;

export const reviews: Review[] = [
  {
    author: "Shubham L.",
    text: "Absolutely loved this Italian cafe. The pizza was amazing, the coffee was spot on, and the Pink Salt Lemonade was simply fabulous.",
  },
  {
    author: "N. Mehta",
    text: "Lovely little place. Proper authentic pizza. The best I've had in India. They got the dough and sauce perfect.",
  },
  {
    author: "Nirali P.",
    text: "Absolute GEM. If you want authentic Italian, this is the place to go. The pizza is similar to ones we've had in Italy.",
  },
  {
    author: "D. Pathade",
    text: "It's a beautiful space with great Italian menu! I liked the ambience as well as their Pizza and Passion fruit iced tea.",
  },
  {
    author: "Dilip N.",
    text: "Food was good. The atmosphere and service made the visit feel unhurried.",
  },
];
