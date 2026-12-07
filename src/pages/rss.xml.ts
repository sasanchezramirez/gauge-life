import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../data/site';
import { getAllProjects, getAllWritings } from '../lib/content';

export async function GET(context: APIContext) {
  const [writings, projects] = await Promise.all([getAllWritings(), getAllProjects()]);

  const items = [
    ...writings.map((w) => ({
      title: w.data.title,
      pubDate: w.data.date,
      description: w.data.summary,
      link: `/escritos/${w.id}/`,
    })),
    ...projects.map((p) => ({
      title: `${p.entry.data.title} (Proyecto)`,
      pubDate: p.entry.data.date,
      description: p.entry.data.summary,
      link: `/implicaciones/${p.slug}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: '<language>es-co</language>',
  });
}
