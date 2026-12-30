export type CustomerReview = {
  id: string;
  name: string;
  initials: string;
  text: string;
};

export const customerReviewCapacity = 18;

// Only owner-supplied testimonials are published. Empty slots are not testimonials.
// Add the remaining customer-approved texts here, not invented names or ratings.
const suppliedReviews: readonly CustomerReview[] = [
  {
    id: "sevinc-osmanova",
    name: "Sevinc Osmanova",
    initials: "SO",
    text: "İlk dəfə müraciət etdik, xidmət səviyyəsi xoşumuza gəldi. Yenidən ehtiyac olsa, müraciət edəcəyik.",
  },
  {
    id: "ilqar-musayev",
    name: "İlqar Musayev",
    initials: "İM",
    text: "Samsung paltaryuyan maşınımızdakı nasazlıq aradan qaldırıldı. Çox sağ olun!",
  },
];

export const customerReviewSlots: readonly (CustomerReview | null)[] = Array.from(
  { length: customerReviewCapacity },
  (_, index) => suppliedReviews[index] ?? null,
);

export const customerReviews = customerReviewSlots.filter((review): review is CustomerReview => review !== null);
