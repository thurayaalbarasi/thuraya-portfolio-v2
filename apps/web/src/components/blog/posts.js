import { getCollection } from "astro:content";

/**
 * Published (non-draft) blog posts, newest first.
 * Set `draft: true` in a post's frontmatter to hide it everywhere (list, page, RSS).
 */
export async function getPosts() {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "30 November 2026" (fixed locale, UTC, so builds are stable). */
export function formatDate(date = new Date(0)) {
  return dateFormat.format(date);
}

/** Group posts by UTC year, keeping order: [{ year, posts }]. */
export function groupByYear(posts = []) {
  /** @type {{ year: number, posts: typeof posts }[]} */
  const groups = [];
  for (const post of posts) {
    const year = post.data.date.getUTCFullYear();
    const last = groups.at(-1);
    if (last && last.year === year) last.posts.push(post);
    else groups.push({ year, posts: [post] });
  }
  return groups;
}
