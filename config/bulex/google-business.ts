export const googleBusinessProfileUrl = 'https://www.google.com/maps?cid=17216941842949991943';
export const googleBusinessReviewUrl = 'https://g.page/r/CQfulwtj3e7uEBI/review';

export function getSourcedReviewRatings(reviews: { rating: number; sourceUrl?: string }[]): number[] {
  return reviews
    .filter(({ rating, sourceUrl }) => sourceUrl?.startsWith('https://') && Number.isInteger(rating) && rating >= 1 && rating <= 5)
    .map(({ rating }) => rating);
}
