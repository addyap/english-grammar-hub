/**
 * Generates public/sitemap.xml from the current topic/section registry, so
 * it can never drift from what's actually built. Runs as part of `npm run
 * build` (see package.json); writing to public/ means Vite copies the file
 * into dist/ verbatim. Uses relative imports only (no "@/" alias) — this
 * runs under plain tsx, which doesn't resolve tsconfig path aliases.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { topics } from "../src/data/topics";
import { sections } from "../src/data/sections";
import { CONTRAST_PAIRS } from "../src/data/contrastExercises";
import { pageUrl } from "../src/lib/seo";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

type UrlEntry = { loc: string; priority: number };

const urls: UrlEntry[] = [
  { loc: "/", priority: 1.0 },
  { loc: "/resources", priority: 0.6 },
  { loc: "/countries", priority: 0.6 },
  { loc: "/irregular-verbs", priority: 0.7 },
  { loc: "/british-vs-american", priority: 0.6 },
  { loc: "/confused-words", priority: 0.7 },
  { loc: "/false-friends", priority: 0.6 },
  { loc: "/punctuation", priority: 0.6 },
  { loc: "/linking-words", priority: 0.6 },
  { loc: "/contrast-practice", priority: 0.6 },
  { loc: "/mentions-legales", priority: 0.3 },
  ...CONTRAST_PAIRS.map((p): UrlEntry => ({ loc: `/contrast-practice/${p.slug}`, priority: 0.7 })),
  // /progress deliberately excluded — it's a per-browser localStorage view with no
  // indexable content for a crawler (a fresh visitor always sees the empty state).
  ...sections
    .filter((s) => topics.some((t) => t.sectionSlug === s.slug))
    .map((s): UrlEntry => ({ loc: `/section/${s.slug}`, priority: 0.7 })),
  ...topics.map((t): UrlEntry => ({ loc: `/grammar/${t.slug}`, priority: 0.9 })),
  // Exercise pages: the topic page links to the first two (ExercisePage reads
  // /exercise/2 as the second and anything else as the first). Leaving them out
  // let Google find all of them via links but rank them as low priority
  // ("Discovered - currently not indexed").
  ...topics.flatMap((t) =>
    t.exercises.slice(0, 2).map((_, i): UrlEntry => ({ loc: `/grammar/${t.slug}/exercise/${i + 1}`, priority: 0.6 })),
  ),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u) => `  <url>\n    <loc>${pageUrl(u.loc)}</loc>\n    <priority>${u.priority.toFixed(1)}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`;

const outPath = path.resolve(__dirname, "../public/sitemap.xml");
writeFileSync(outPath, xml, "utf-8");
console.log(`✓ sitemap.xml written with ${urls.length} URLs → ${outPath}`);
