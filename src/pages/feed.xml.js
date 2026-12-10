import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../lib';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'David Mayilian',
    description: 'Personal blog of David Mayilian.',
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description || undefined,
      link: postUrl(p),
    })),
  });
}
