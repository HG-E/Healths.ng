// Checks against automated form spam, on top of the hidden field and rate limit.

/** No person fills in and sends one of our forms faster than this. */
const MIN_FILL_MS = 3000

export const TOO_FAST = 'Please wait a few seconds and send again. If this keeps happening, reload the page.'

/** `elapsed` is the milliseconds between the form appearing and being sent. */
export function tooFast(elapsed: unknown) {
  return typeof elapsed !== 'number' || !(elapsed >= MIN_FILL_MS)
}

/**
 * True for filler such as "lgTJBwerHthpFzYWvsjxI": one long run of letters that
 * keeps switching into capitals. Only mark what matches; never discard it.
 */
export function looksRandom(...values: (string | undefined)[]) {
  return values.some((value) => {
    const text = value?.trim() ?? ''
    return /^[A-Za-z]{12,}$/.test(text) && (text.match(/[a-z][A-Z]/g)?.length ?? 0) >= 4
  })
}
