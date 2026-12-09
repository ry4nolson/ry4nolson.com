// the one place the public domain lives. ry4nolson.com 301s here once
// ry4n.io is the primary domain in netlify.
export const SITE_URL = "https://ry4n.io";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
