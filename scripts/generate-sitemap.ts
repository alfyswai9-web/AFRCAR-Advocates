// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import { writeFileSync } from "fs"
import { resolve } from "path"
import { readFileSync } from "fs"

// Slugs are read from the data source files so the sitemap stays in sync
// automatically as testimonials, sectors, or team members change.
function slugsFrom(file: string): string[] {
  const src = readFileSync(resolve(file), "utf8")
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
}

const testimonialSlugs = slugsFrom("src/data/testimonials.ts")
const sectorSlugs = slugsFrom("src/data/sectors.ts")
const teamSlugs = slugsFrom("src/data/team.ts")
const practiceAreaSlugs = slugsFrom("src/data/practiceAreas.ts")
const caseStudySlugs = slugsFrom("src/data/caseStudies.ts")

const BASE_URL = "https://afrcar-advocates.lovable.app"

interface SitemapEntry {
  path: string
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
  priority?: string
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/contact", changefreq: "monthly", priority: "0.9" },
  ...["/about", "/services", "/team", "/faqs"].map((path) => ({ path, changefreq: "monthly" as const, priority: "0.8" })),
  ...sectorSlugs.map((slug) => ({ path: `/sectors/${slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...practiceAreaSlugs.map((slug) => ({ path: `/practice-areas/${slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...teamSlugs.map((slug) => ({ path: `/team/${slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...caseStudySlugs.map((slug) => ({ path: `/case-studies/${slug}`, changefreq: "yearly" as const, priority: "0.7" })),
  ...testimonialSlugs.map((slug) => ({ path: `/testimonials/${slug}`, changefreq: "monthly" as const, priority: "0.7" })),
]

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ].filter(Boolean).join("\n"),
  )
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n")
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries))
console.log(`sitemap.xml written (${entries.length} entries)`)
