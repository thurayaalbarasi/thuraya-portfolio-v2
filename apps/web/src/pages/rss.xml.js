import rss from "@astrojs/rss";
import { site } from "@/data/site.js";
import { getPosts } from "@/components/blog/posts.js";

/** @param {import("astro").APIContext} context */
export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: "Thuraya's blog",
    description: `Notes from ${site.name}, a freelance ${site.role.toLowerCase()} in ${site.location}.`,
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/blog/${post.id}/`,
    })),
    customData: "<language>en</language>",
  });
}
