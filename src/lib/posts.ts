import { getCollection, type CollectionEntry } from 'astro:content';
import { SECTIONS, type Lang, type Section, url } from './i18n';

export type Post = CollectionEntry<'posts'>;

export const langOf = (p: Post) => p.id.split('/')[0] as Lang;
export const sectionOf = (p: Post) => p.id.split('/')[1] as Section;
export const slugOf = (p: Post) => p.id.split('/').slice(2).join('/');
export const postUrl = (p: Post) => url(`${sectionOf(p)}/${slugOf(p)}`, langOf(p));

export async function getPosts(lang: Lang, section?: Section): Promise<Post[]> {
  const all = await getCollection('posts', (p) => {
    if (import.meta.env.PROD && p.data.draft) return false;
    const [l, s] = p.id.split('/');
    if (!SECTIONS.includes(s as Section)) throw new Error(`Unknown section "${s}" in ${p.id}`);
    return l === lang && (!section || s === section);
  });
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(p: Post, lang: Lang): number {
  const words = (p.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (lang === 'fa' ? 180 : 220)));
}

export const tagSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, '-');

export async function getTags(lang: Lang) {
  const posts = await getPosts(lang);
  const map = new Map<string, { name: string; posts: Post[] }>();
  for (const p of posts)
    for (const tag of p.data.tags) {
      const k = tagSlug(tag);
      if (!map.has(k)) map.set(k, { name: tag, posts: [] });
      map.get(k)!.posts.push(p);
    }
  return [...map.entries()].sort((a, b) => b[1].posts.length - a[1].posts.length);
}

export async function sectionsWithPosts(lang: Lang): Promise<Section[]> {
  const posts = await getPosts(lang);
  return SECTIONS.filter((s) => posts.some((p) => sectionOf(p) === s));
}
