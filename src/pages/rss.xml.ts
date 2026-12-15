// RSS feed at /blog/rss.xml so readers can follow the blog in a feed reader.
import type { APIRoute } from 'astro';
import { getPosts } from '../utils/posts';
import { SITE } from '../config';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const home = new URL(base + '/', site!).href;
  const posts = await getPosts();
  const items = posts.map((p) => {
    const url = new URL(`${base}/blog/${p.id}/`, site!).href;
    return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.description ?? '')}</description></item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.title + ' blog')}</title><link>${home}</link><description>${esc(SITE.description)}</description><language>${SITE.locale}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
