// A second line of defence behind the confirmation box on the request form.
// It does not decide anything: it marks a request so a person looks closely
// before it is passed to any supplier.

const WATCH = /\b(strains?|isolates?|specimens?|pathogens?|live cultures?|culture collection|clinical samples?|patient samples?|precursors?|controlled (substance|chemical)s?|narcotics?|toxins?|radioactive|explosives?)\b/i

export const needsCloseCheck = (...texts: (string | undefined)[]) => texts.some((t) => !!t && WATCH.test(t))
