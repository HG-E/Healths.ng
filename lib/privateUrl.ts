// Pages whose address can carry personal details. Unsubscribe links hold the
// reader's email address, so analytics must only ever see the plain path.
export const PRIVATE_PATHS = ['/unsubscribe', '/source/review']

export function withoutPrivateQuery(href: string) {
  try {
    const url = new URL(href)
    return PRIVATE_PATHS.includes(url.pathname) ? url.origin + url.pathname : href
  } catch {
    return href
  }
}
