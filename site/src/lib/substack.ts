// Reads the latest posts from the Substack RSS feed at build time.
// If the feed can't be reached, returns [] and the Blog section shows a single "Read on Substack" card.

export type Post = { title: string; link: string; date: string; excerpt: string };

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .trim();

const pick = (item: string, tag: string) => {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? decode(m[1]) : '';
};

export async function getLatestPosts(feedUrl: string, count = 3): Promise<Post[]> {
  try {
    const res = await fetch(feedUrl, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items.slice(0, count).map((item) => {
      const pub = pick(item, 'pubDate');
      const d = pub ? new Date(pub) : null;
      const excerpt = pick(item, 'description');
      return {
        title: pick(item, 'title'),
        link: pick(item, 'link'),
        date: d && !isNaN(d.valueOf()) ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '',
        excerpt: excerpt.length > 140 ? excerpt.slice(0, 137).trimEnd() + '…' : excerpt,
      };
    });
  } catch (err) {
    console.warn(`[substack] Could not load ${feedUrl}: ${(err as Error).message}`);
    return [];
  }
}
