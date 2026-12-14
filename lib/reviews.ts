/**
 * Genuine Google reviews — client-approved content only.
 *
 * Nothing here is invented. Until the clinic supplies/approves review excerpts from its
 * verified Google Business Profile (or an authorised Places API integration is set up),
 * the site shows only links to read and leave reviews on Google.
 *
 * rating/count: copy the exact figures shown on the Google Business Profile on the date
 * stated in `asOf`, or leave null to hide them. No review/aggregateRating schema is emitted.
 */
export type ApprovedReview = { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date: string }

export const googleReviews = {
  rating: null as null | number,
  count: null as null | number,
  asOf: null as null | string,
  reviews: [] as ApprovedReview[],
}
