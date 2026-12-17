import pages from "./pages.json"

export const SITE_URL = "https://qehomemanresa.com"

export const LANGS = ["ca", "es", "en"] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG = "es" as const

export const HTML_LANG: Record<Lang, string> = {
	ca: "ca",
	es: "es",
	en: "en",
}

export const OG_LOCALE: Record<Lang, string> = {
	ca: "ca_ES",
	es: "es_ES",
	en: "en_GB",
}

/** Pages are identified by their Spanish slug; pages.json holds the slug per language. */
export function localizedSlug(lang: Lang, pageSlug: string) {
	return (pages as Record<string, Record<Lang, string>>)[pageSlug]?.[lang] ?? pageSlug
}

export function localizedPath(lang: Lang, pathAfterLang = "") {
	const slug = localizedSlug(lang, pathAfterLang.replace(/^\/|\/$/g, ""))
	return slug ? `/${lang}/${slug}/` : `/${lang}/`
}

export function absoluteUrl(lang: Lang, pathAfterLang = "") {
	return `${SITE_URL}${localizedPath(lang, pathAfterLang)}`
}
