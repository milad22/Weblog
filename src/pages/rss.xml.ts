import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../lib/i18n';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts('en');
  return rss({
    title: site.title.en,
    description: site.tagline.en,
    site: context.site!,
    customData: '<language>en</language>',
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description ?? p.data.book?.verdict,
      link: postUrl(p),
      categories: p.data.tags,
    })),
  });
}
