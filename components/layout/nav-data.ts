// Where each page sits, shared by the app bar and the tab bar.

const TITLES: Record<string, string> = {
  articles: 'Articles',
  source: 'Source',
  spotlights: 'Spotlights',
  services: 'Services',
  about: 'About',
  'for-professionals': 'For Professionals',
  training: 'Training',
  'success-stories': 'Our Work',
  contact: 'Contact',
  'get-featured': 'Get Featured',
  'privacy-policy': 'Privacy',
  terms: 'Terms',
  unsubscribe: 'Unsubscribe',
}

/** The app bar title and where its back button leads. Null on the home page and unknown paths. */
export function appBarFor(pathname: string) {
  const parts = pathname.split('/').filter(Boolean)
  const title = TITLES[parts[0] ?? '']
  if (!title) return null
  return { title, back: parts.length > 1 ? `/${parts[0]}` : '/' }
}

export const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
