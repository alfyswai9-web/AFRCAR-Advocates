// Runs before `vite dev` and `vite build` (predev/prebuild hooks); writes public/sitemap.xml.
import { writeFileSync } from "fs"
import { resolve } from "path"
import { testimonials } from "../src/data/testimonials"
import { sectors } from "../src/data/sectors"
import { teamMembers } from "../src/data/team"

const BASE_URL = "https://afrcar-advocates.lovable.app"

interface SitemapEntry {
  path: string
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never"
  priority?: string
}

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  ...sectors.map((s) => ({ path: `/sectors/${s.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...teamMembers.map((m) => ({ path: `/team/${m.slug}`, changefreq: "monthly" as const, priority: "0.8" })),
  ...testimonials.map((t) => ({ path: `/testimonials/${t.slug}`, changefreq: "monthly" as const, priority: "0.7" })),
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
