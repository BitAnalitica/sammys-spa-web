import Image from "next/image";
import { Header } from "@/components/header";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Parallax, Reveal } from "@/components/motion";
import { ArrowIcon, ClockIcon, FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { BUSINESS, MAP_EMBED, SITE_URL, WA } from "@/lib/site";

const SERVICES = [
  {
    id: "peinados",
    n: "01",
    title: "Peinados y cortes",
    text: "Cortes y peinados pensados para tu estilo, para el día a día o para una ocasión especial. Cuéntanos qué buscas y coordinamos tu cita.",
    image: "/images/peinado-estilista.webp",
    alt: "Estilista dando los últimos toques a un peinado recogido",
    wa: WA.peinado,
    cta: "Consultar por peinados",
  },
  {
    id: "color",
    n: "02",
    title: "Coloración",
    text: "Servicios de color para renovar tu look o darle luz a tu cabello. Escríbenos por WhatsApp para conversar sobre lo que te gustaría lograr.",
    image: "/images/coloracion.webp",
    alt: "Estilista aplicando coloración sobre el cabello con papel aluminio",
    wa: WA.color,
    cta: "Consultar por coloración",
  },
  {
    id: "unas",
    n: "03",
    title: "Cuidado de uñas",
    text: "Manicure y cuidado de uñas para lucir manos prolijas. Consulta disponibilidad y detalles directamente por WhatsApp.",
    image: "/images/manicure.webp",
    alt: "Manicurista aplicando esmalte rojo en las uñas de una clienta",
    wa: WA.unas,
    cta: "Consultar por uñas",
  },
  {
    id: "facial",
    n: "04",
    title: "Cuidado facial y spa",
    text: "Un momento de pausa para consentir tu piel con un cuidado facial. Pregúntanos por WhatsApp y te orientamos.",
    image: "/images/facial-spa.webp",
    alt: "Mujer recibiendo un tratamiento facial relajante en un spa",
    wa: WA.facial,
    cta: "Consultar por facial y spa",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/salon-interior.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    addressRegion: "Lima",
    postalCode: BUSINESS.postalCode,
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
  sameAs: [BUSINESS.facebookUrl],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="contenido" className="flex-1">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="grain relative isolate overflow-hidden bg-ciruela text-crema">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-terra/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-oro/10 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-28 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-12 md:pb-24 md:pt-36 lg:gap-16">
            <div className="relative z-10">
              <p className="flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.3em] text-terra">
                <span className="h-px w-8 bg-oro" aria-hidden="true" />
                Salón de belleza y spa · San Miguel
              </p>
              <h1 id="hero-title" className="mt-5 font-display text-[3.1rem] font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.4rem]">
                Tu belleza,
                <br />
                <em className="font-medium italic text-terra">con estilo</em> propio
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-crema/85 sm:text-lg">
                En <strong className="font-semibold text-crema">Sammys spa estilistas</strong> te esperamos en San Miguel
                para peinados y cortes, coloración, cuidado de uñas y cuidado facial. Escríbenos por WhatsApp y
                coordinamos tu cita.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WA.cita}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-terra px-7 text-base font-bold text-ciruela shadow-[0_14px_40px_-14px_rgba(201,135,122,0.9)] transition-colors hover:bg-crema"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Reservar por WhatsApp
                </a>
                <a
                  href="#servicios"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-crema/35 px-7 text-base font-semibold text-crema transition-colors hover:border-terra hover:text-terra"
                >
                  Ver servicios
                  <ArrowIcon />
                </a>
              </div>
              <div className="mt-10 grid gap-4 border-t border-crema/15 pt-6 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-oro" />
                  <div>
                    <p className="text-crema/85"><span className="sr-only">Dirección: </span>{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-oro" />
                  <div>
                    <p className="text-crema/85">
                      Horario:{" "}
                      <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-oro/70 underline-offset-4 hover:text-terra">
                        consúltanos por WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Layered hero imagery */}
            <div className="relative mx-auto w-full max-w-[22rem] md:max-w-none">
              <div className="arch relative aspect-[3/4] overflow-hidden border border-oro/40 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
                <Image
                  src="/images/salon-interior.webp"
                  alt="Interior de un salón de belleza con sillones rosados y cortinas de colores"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 767px) 88vw, (max-width: 1200px) 42vw, 480px"
                  className="object-cover object-[60%_50%]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ciruela/45 via-transparent to-transparent" />
              </div>
              <div
                aria-hidden="true"
                className="arch pointer-events-none absolute -inset-3 -z-10 translate-x-3 translate-y-3 border border-terra/40 md:-inset-4 md:translate-x-5 md:translate-y-5"
              />
              <div className="absolute -bottom-6 -left-4 w-[38%] rotate-[-4deg] overflow-hidden rounded-2xl border-[5px] border-crema shadow-2xl sm:-left-8 md:-left-12 md:w-[42%]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/productos.webp"
                    alt="Productos de cuidado capilar y ganchos para el cabello sobre piedras"
                    fill
                    sizes="(max-width: 767px) 36vw, 200px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -right-2 top-8 rounded-full border border-oro/50 bg-ciruela/80 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-oro backdrop-blur-sm sm:-right-4">
                San Miguel · Lima
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="servicios" aria-labelledby="servicios-title" className="relative bg-crema py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.3em] text-terra-dark">Servicios</p>
              <h2 id="servicios-title" className="mt-3 font-display text-[2.6rem] font-semibold leading-[1] sm:text-6xl">
                Cuidado para tu cabello, <em className="italic text-terra-dark">manos y piel</em>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Elige el servicio que te interesa y escríbenos. Te respondemos por WhatsApp para coordinar tu visita.
              </p>
            </Reveal>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-10">
              {SERVICES.map((s, i) => (
                <li key={s.id} className={i % 2 === 1 ? "sm:mt-14" : ""}>
                  <Reveal delay={i * 0.06} variant="mask" className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_-36px_rgba(43,27,36,0.45)] ring-1 ring-ciruela/5">
                      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[5/4]">
                        <Image
                          src={s.image}
                          alt={s.alt}
                          fill
                          sizes="(max-width: 639px) 92vw, (max-width: 1200px) 46vw, 540px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-ciruela/85 font-display text-lg italic text-oro backdrop-blur-sm">
                          {s.n}
                        </span>
                      </div>
                      <div className="relative -mt-8 mx-4 mb-4 flex flex-1 flex-col rounded-[1.25rem] bg-white p-5 shadow-[0_-10px_30px_-20px_rgba(43,27,36,0.35)] sm:mx-6 sm:p-6">
                        <h3 className="font-display text-[2rem] font-semibold leading-tight">{s.title}</h3>
                        <p className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-muted">{s.text}</p>
                        <a
                          href={s.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex min-h-12 items-center justify-between gap-3 rounded-full border border-terra-dark/30 bg-crema px-5 text-sm font-bold text-ciruela transition-colors hover:bg-terra"
                        >
                          <span className="inline-flex items-center gap-2">
                            <WhatsAppIcon className="h-5 w-5 text-terra-dark group-hover:text-ciruela" />
                            {s.cta}
                          </span>
                          <ArrowIcon />
                          <span className="sr-only"> por WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* AMBIENTE */}
        <section id="ambiente" aria-labelledby="ambiente-title" className="relative overflow-hidden bg-ciruela py-20 text-crema md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.3em] text-terra">Ambiente</p>
              <h2 id="ambiente-title" className="mt-3 font-display text-[2.6rem] font-semibold leading-[1] sm:text-6xl">
                Un espacio para <em className="italic text-terra">dedicarte tiempo</em>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-crema/80 sm:text-lg">
                Ven a renovar tu look o a regalarte un momento de cuidado. Estamos en Av. Lima 298, San Miguel, y
                atendemos tus consultas por WhatsApp.
              </p>
              <a
                href={WA.general}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-full bg-terra px-7 font-bold text-ciruela transition-colors hover:bg-crema"
              >
                <WhatsAppIcon />
                Escríbenos por WhatsApp
              </a>
            </Reveal>

            <div className="relative grid grid-cols-5 gap-3 sm:gap-5">
              <Reveal variant="mask" className="col-span-3">
                <div className="arch relative aspect-[3/4.4] overflow-hidden border border-oro/30">
                  <Parallax className="absolute inset-[-8%]" distance={26}>
                    <Image
                      src="/images/salon-espejos.webp"
                      alt="Puestos de un salón de belleza con espejos redondos iluminados"
                      fill
                      sizes="(max-width: 1023px) 56vw, 300px"
                      className="object-cover"
                    />
                  </Parallax>
                </div>
              </Reveal>
              <div className="col-span-2 flex flex-col gap-3 pt-10 sm:gap-5 sm:pt-16">
                <Reveal variant="mask" delay={0.1}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-oro/30">
                    <Image
                      src="/images/herramientas-estilismo.webp"
                      alt="Plancha, cepillo y ganchos de estilismo sobre el cabello"
                      fill
                      sizes="(max-width: 1023px) 38vw, 200px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal variant="mask" delay={0.2}>
                  <div className="arch-soft relative aspect-[4/5] overflow-hidden border border-oro/30">
                    <Image
                      src="/images/productos.webp"
                      alt="Detalle de productos cosméticos y ganchos para el cabello"
                      fill
                      sizes="(max-width: 1023px) 38vw, 200px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* UBICACION */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-crema py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <Reveal className="flex flex-col justify-center">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.3em] text-terra-dark">Ubicación</p>
              <h2 id="ubicacion-title" className="mt-3 font-display text-[2.6rem] font-semibold leading-[1] sm:text-6xl">
                Visítanos en <em className="italic text-terra-dark">San Miguel</em>
              </h2>
              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciruela text-oro">
                    <PinIcon />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-muted">Dirección</p>
                    <p className="mt-1 text-lg">{BUSINESS.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciruela text-oro">
                    <PhoneIcon />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-muted">Teléfono / WhatsApp</p>
                    <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center text-lg underline decoration-terra underline-offset-4">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciruela text-oro">
                    <ClockIcon />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-muted">Horario</p>
                    <p className="mt-1 text-lg">
                      Horario:{" "}
                      <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-terra underline-offset-4">
                        consúltanos por WhatsApp
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ciruela px-6 font-bold text-crema transition-colors hover:bg-ciruela-2"
                >
                  <PinIcon className="h-5 w-5 text-oro" />
                  Cómo llegar
                </a>
                <a
                  href={WA.cita}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-terra-dark/40 px-6 font-bold text-ciruela transition-colors hover:bg-terra"
                >
                  <WhatsAppIcon className="h-5 w-5 text-terra-dark" />
                  Reservar cita
                </a>
              </div>
            </Reveal>
            <Reveal variant="mask" delay={0.1} className="min-h-[20rem]">
              <div className="relative h-full min-h-[20rem] overflow-hidden rounded-[1.75rem] border border-oro/40 bg-crema-2 shadow-[0_24px_60px_-36px_rgba(43,27,36,0.5)] lg:min-h-[30rem]">
                <iframe
                  title="Mapa de ubicación de Sammys spa estilistas en Av. Lima 298, San Miguel"
                  src={MAP_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="contacto-title" className="px-5 pb-20 sm:px-8 md:pb-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="grain relative isolate overflow-hidden rounded-[2rem] bg-ciruela px-6 py-14 text-center text-crema sm:px-12 md:py-20">
              <div aria-hidden="true" className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 hairline" />
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.3em] text-terra">Contacto</p>
              <h2 id="contacto-title" className="mx-auto mt-3 max-w-2xl font-display text-[2.6rem] font-semibold leading-[1] sm:text-6xl">
                ¿Lista para tu <em className="italic text-terra">próximo cambio</em>?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-crema/80 sm:text-lg">
                Escríbenos por WhatsApp al {BUSINESS.phoneDisplay} y coordinamos tu cita en Sammys spa estilistas.
              </p>
              <a
                href={WA.cita}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-terra px-8 text-lg font-bold text-ciruela transition-colors hover:bg-crema"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Escribir por WhatsApp
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="bg-ciruela text-crema">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-semibold">Sammys</p>
            <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-terra">spa estilistas</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-crema/75">Salón de belleza y spa en San Miguel, Lima.</p>
          </div>
          <div className="text-sm leading-relaxed text-crema/80">
            <p className="font-bold uppercase tracking-wider text-oro">Contacto</p>
            <p className="mt-3">{BUSINESS.address}</p>
            <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center underline decoration-oro/60 underline-offset-4">
              {BUSINESS.phoneDisplay}
            </a>
            <p>Horario: consúltanos por WhatsApp</p>
          </div>
          <div className="text-sm text-crema/80">
            <p className="font-bold uppercase tracking-wider text-oro">Enlaces</p>
            <ul className="mt-2 flex flex-col">
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-terra">
                  <PinIcon className="h-4 w-4" /> Google Maps
                </a>
              </li>
              <li>
                <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-terra">
                  <FacebookIcon className="h-4 w-4" /> Facebook
                </a>
              </li>
              <li>
                <a href="/creditos" className="inline-flex min-h-11 items-center hover:text-terra">
                  Créditos de fotos
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-crema/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-crema/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              Diseñado por{" "}
              <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-crema underline decoration-oro/60 underline-offset-4 hover:text-terra">
                Bitanalitica.com
              </a>
            </p>
            <p>Sitio de demostración</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
