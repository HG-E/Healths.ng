// Rules shared by the forms and the API routes, so they never disagree.

/** Digits with the usual separators: +234 703 051 5183, 0703.051.5183, (0703) 051-5183. */
export const PHONE = /^\+?[\d\s().-]{7,20}$/

/** True for a YYYY-MM-DD date before today. A day of slack covers time zones. */
export function isPastDate(date: string) {
  return date < new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
}
