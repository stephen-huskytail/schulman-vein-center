export const BULGING_VEINS_RELEASE_AT = Date.parse("2026-12-09T16:00:00.000Z");
export const BULGING_VEINS_PATH = "/blog/bulging-veins-in-legs";
const PRIVATE_PREFIX = "/release-hus1861";

/** Decide before the CDN cache; static variants have distinct cache keys. */
export function bulgingVeinsRoute(pathname: string, now = Date.now()): "next" | "deny" | string {
  let path: string;
  try {
    path = decodeURIComponent(pathname).replace(/\/+$/, "") || "/";
  } catch {
    return "deny";
  }
  if (path === PRIVATE_PREFIX || path.startsWith(`${PRIVATE_PREFIX}/`)) return "deny";
  const released = Number.isFinite(now) && now >= BULGING_VEINS_RELEASE_AT;
  const articlePath = path === BULGING_VEINS_PATH || path.startsWith(`${BULGING_VEINS_PATH}/`) ||
    [".html", ".rsc", ".json", ".txt"].some((suffix) => path === `${BULGING_VEINS_PATH}${suffix}`);
  if (articlePath && !released) return "deny";
  if (released && path === "/blog") return `${PRIVATE_PREFIX}/blog`;
  if (released && path === "/sitemap.xml") return `${PRIVATE_PREFIX}/sitemap.xml`;
  return "next";
}
