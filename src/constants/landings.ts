export const PARKING_LANDING = {
	key: "parking",
	slug: "apartamento-parking-manresa",
	heroImage: "/images/menjador12.webp",
	/** Add real photos to public/images/ then set these paths */
	parkingImage: null as string | null,
	evImage: null as string | null,
	pageKey: "parkingPage",
	seoKey: "parking",
} as const

export const TOPIC_LANDINGS_CONFIG = [
	{
		key: "umanresa",
		slug: "alojamiento-umanresa",
		heroImage: "/images/hab3.webp",
		pageKey: "umanresaPage",
		seoKey: "umanresa",
	},
	{
		key: "camino",
		slug: "alojamiento-camino-ignaciano-manresa",
		heroImage: "/images/hab3.webp",
		pageKey: "caminoPage",
		seoKey: "camino",
	},
	{
		key: "queVer",
		slug: "que-ver-manresa",
		heroImage: "/images/la-seu-manresa.webp",
		pageKey: "queVerPage",
		seoKey: "queVer",
	},
	{
		key: "montserrat",
		slug: "visitar-montserrat-desde-manresa",
		heroImage: "/images/menjador12.webp",
		pageKey: "montserratPage",
		seoKey: "montserrat",
	},
	{
		key: "enoturismo",
		slug: "enoturismo-pla-de-bages",
		heroImage: "/images/cuina2.webp",
		pageKey: "enoturismoPage",
		seoKey: "enoturismo",
	},
	{
		key: "familias",
		slug: "apartamento-familias-manresa",
		heroImage: "/images/menjador11.webp",
		pageKey: "familiasPage",
		seoKey: "familias",
	},
	{
		key: "hospital",
		slug: "alojamiento-hospital-manresa",
		heroImage: "/images/hab3.webp",
		pageKey: "hospitalPage",
		seoKey: "hospital",
	},
	{
		key: "trabajo",
		slug: "apartamento-trabajo-manresa",
		heroImage: "/images/menjador12.webp",
		pageKey: "trabajoPage",
		seoKey: "trabajo",
	},
	{
		key: "cardona",
		slug: "visitar-cardona-desde-manresa",
		heroImage: "/images/menjador11.webp",
		pageKey: "cardonaPage",
		seoKey: "cardona",
	},
	{
		key: "llum",
		slug: "festa-de-la-llum-aixada-manresa",
		heroImage: "/images/placa-major-manresa.webp",
		pageKey: "llumPage",
		seoKey: "llum",
	},
	{
		key: "llegar",
		slug: "como-llegar-manresa-desde-barcelona",
		heroImage: "/images/pont-vell-manresa.webp",
		pageKey: "llegarPage",
		seoKey: "llegar",
	},
] as const

export type TopicLandingKey = (typeof TOPIC_LANDINGS_CONFIG)[number]["key"]

export function getTopicLanding(key: TopicLandingKey) {
	return TOPIC_LANDINGS_CONFIG.find((l) => l.key === key)
}
