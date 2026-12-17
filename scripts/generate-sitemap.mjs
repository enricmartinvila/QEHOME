import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const SITE_URL = "https://qehomemanresa.com"
const LANGS = ["ca", "es", "en"]
const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const out = join(root, "public", "sitemap.xml")
/** Slug per language and editorial lastmod. Update lastmod when content is actually reviewed. */
const PAGES = JSON.parse(readFileSync(join(root, "src", "constants", "pages.json"), "utf8"))

function pageUrl(lang, page) {
	const slug = PAGES[page]?.[lang] ?? page
	return `${SITE_URL}/${lang}/${slug ? `${slug}/` : ""}`
}

function alternateLinks(page) {
	return [
		...LANGS.map(
			(l) =>
				`    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l, page)}" />`,
		),
		`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl("es", page)}" />`,
	].join("\n")
}

function urlEntry(lang, page, lastmod, priority) {
	return `  <url>
    <loc>${pageUrl(lang, page)}</loc>
${alternateLinks(page)}
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
}

const entries = []

for (const [page, { lastmod }] of Object.entries(PAGES)) {
	for (const lang of LANGS) entries.push(urlEntry(lang, page, lastmod, page ? "0.9" : "1.0"))
}

// Only exists once direct booking is switched on.
if (process.env.PUBLIC_DIRECT_BOOKING_URL) {
	for (const lang of LANGS) entries.push(urlEntry(lang, "reservar", "2026-11-24", "0.9"))
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`

writeFileSync(out, xml)
console.log(`Wrote ${entries.length} URLs to public/sitemap.xml`)
