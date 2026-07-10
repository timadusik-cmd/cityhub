/**
 * Calculate average rating from an array of reviews
 */
export function calculateRating(reviews?: any[]): number {
  if (!reviews || reviews.length === 0) return 0;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Number((total / reviews.length).toFixed(1));
}
