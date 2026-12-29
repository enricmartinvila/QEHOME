export const BOOKING_URL =
	"https://www.booking.com/hotel/es/qehome-confort-y-parquing-en-el-centro-de-manresa.es.html"

export const AIRBNB_URL = "https://www.airbnb.es/rooms/1292748522071548966"

// Address of the direct booking app. Empty: the site keeps linking to Booking and Airbnb.
const DIRECT_BASE = (import.meta.env.PUBLIC_DIRECT_BOOKING_URL ?? "").replace(/\/$/, "")
export const BOOKING_API = DIRECT_BASE
export const DIRECT_BOOKING = DIRECT_BASE !== ""
export const BOOKING_SLUG = "reservar"
export const directBookingUrl = (lang: string) => (DIRECT_BOOKING ? `/${lang}/${BOOKING_SLUG}/` : "")

export const CAL_MASSES_URL = "https://calmasses.com"

export const WHATSAPP_URL =
	"https://wa.me/34640955572?text=Hola%2C%20me%20interesa%20QEhome.%20Mis%20fechas%20son%20del%20___%20al%20___%20y%20ser%C3%ADamos%20___%20personas.%20%C2%BFMe%20pod%C3%A9is%20dar%20precio%3F"

export const PHONE_DISPLAY = "640 95 55 72"
export const PHONE_TEL = "+34640955572"
export const EMAIL = "qehomemanresa@gmail.com"
export const ADDRESS = "Carrer Doctor Esteve 9, Manresa"
export const MAPS_URL =
	"https://www.google.com/maps/place/Carrer+dels+Doctor+Esteve,+9,+08242+Manresa,+Barcelona"
