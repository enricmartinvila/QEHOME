import { getTranslations } from "./i18n"
import type { Lang } from "./site"

export interface PlacePhoto {
	src: string
	width: number
	height: number
	alt: Record<Lang, string>
	/** Wikimedia Commons page. CC BY-SA 4.0 requires naming the author next to the photo. */
	source: string
}

export const PHOTO_CREDIT = { author: "Krzysztof Golik", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" }

export const PLACE_PHOTOS = {
	seu: {
		src: "/images/la-seu-manresa.webp",
		width: 1600,
		height: 1077,
		alt: {
			es: "La Seu de Manresa, basílica gótica de Santa Maria, sobre el Puigcardener",
			ca: "La Seu de Manresa, basílica gòtica de Santa Maria, dalt del Puigcardener",
			en: "La Seu in Manresa, the Gothic basilica of Santa Maria on its rocky hill",
		},
		source: "https://commons.wikimedia.org/wiki/File:St_Mary_basilica_in_Manresa_(2).jpg",
	},
	cova: {
		src: "/images/cova-sant-ignasi-manresa.webp",
		width: 1600,
		height: 950,
		alt: {
			es: "Casa de Ejercicios del conjunto de la Cova de Sant Ignasi, en Manresa",
			ca: "Casa d'Exercicis del conjunt de la Cova de Sant Ignasi, a Manresa",
			en: "House of Spiritual Exercises at the Cave of Saint Ignatius complex in Manresa",
		},
		source: "https://commons.wikimedia.org/wiki/File:Casa_d%27Exercicis_Espirituals_in_Manresa_(4).jpg",
	},
	placaMajor: {
		src: "/images/placa-major-manresa.webp",
		width: 1600,
		height: 1110,
		alt: {
			es: "Ayuntamiento de Manresa con su pórtico de arcos, en la Plaça Major del casco histórico",
			ca: "Ajuntament de Manresa amb el seu porxo d'arcs, a la Plaça Major del nucli antic",
			en: "Manresa town hall and its arcade on Plaça Major, in the old town",
		},
		source: "https://commons.wikimedia.org/wiki/File:Town_hall_of_Manresa_(1).jpg",
	},
	pontVell: {
		src: "/images/pont-vell-manresa.webp",
		width: 1600,
		height: 806,
		alt: {
			es: "Los arcos del Pont Vell de Manresa sobre el río Cardener",
			ca: "Els arcs del Pont Vell de Manresa sobre el riu Cardener",
			en: "The arches of the Pont Vell over the river Cardener in Manresa",
		},
		source: "https://commons.wikimedia.org/wiki/File:Pont_Vell_in_Manresa_(2).jpg",
	},
} satisfies Record<string, PlacePhoto>

export type PlacePhotoKey = keyof typeof PLACE_PHOTOS

/** Alt text of an apartment photo, from its path in public/images. */
export function apartmentPhotoAlt(lang: Lang, src: string) {
	const id = src.replace(/^.*\/|\.webp$/g, "")
	return (getTranslations(lang).gallery.photos as Record<string, { alt: string }>)[id]?.alt ?? ""
}
