export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sammys-spa-web.vercel.app").replace(/\/$/, "");

export const BUSINESS = {
  name: "Sammys spa estilistas",
  address: "Av. Lima 298, San Miguel 15086, Lima, Perú",
  street: "Av. Lima 298",
  district: "San Miguel",
  postalCode: "15086",
  phoneDisplay: "+51 969 757 180",
  phoneE164: "+51969757180",
  lat: -12.0900585,
  lng: -77.0773485,
  mapsUrl:
    "https://www.google.com/maps/place/Sammys+spa+estilistas/data=!4m7!3m6!1s0x9105c9a047e29319:0x67a0bdd7072aea58!8m2!3d-12.0900585!4d-77.0773485!16s%2Fg%2F11gh37knpq!19sChIJGZPiR6DJBZERWOoqB9e9oGc?hl=es-419",
  facebookUrl: "https://facebook.com/share/1JNKJQHbLm",
} as const;

export function waLink(message: string) {
  return `https://wa.me/51969757180?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink("Hola, Sammys spa estilistas. Quisiera más información sobre sus servicios."),
  cita: waLink("Hola, Sammys spa estilistas. Quisiera reservar una cita."),
  horario: waLink("Hola, Sammys spa estilistas. Quisiera consultar su horario de atención."),
  peinado: waLink("Hola, Sammys spa estilistas. Quisiera consultar por peinados y cortes."),
  color: waLink("Hola, Sammys spa estilistas. Quisiera consultar por coloración de cabello."),
  unas: waLink("Hola, Sammys spa estilistas. Quisiera consultar por cuidado de uñas."),
  facial: waLink("Hola, Sammys spa estilistas. Quisiera consultar por cuidado facial y spa."),
} as const;

export const MAP_EMBED = `https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=16&hl=es&output=embed`;
