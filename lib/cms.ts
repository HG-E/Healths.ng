// The editor at /keystatic writes files. On a deployed site it must go through
// GitHub sign-in; without that configured it is switched off entirely.
export function cmsEnabled() {
  if (process.env.NODE_ENV !== 'production') return true
  return !!(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG && process.env.KEYSTATIC_GITHUB_CLIENT_ID)
}
