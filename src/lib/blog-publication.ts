/** Scheduled posts are public only at or after a valid, explicit release instant. */
export function isBlogPostPublic(post: { publishAt?: string }, now = Date.now()): boolean {
  if (post.publishAt === undefined) return true;
  const release = Date.parse(post.publishAt);
  return Number.isFinite(release) && now >= release;
}
