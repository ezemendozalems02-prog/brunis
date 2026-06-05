"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const menus = [
  {
    name: "Chill Out",
    tagline: "Informal & Elegante",
    items: [
      "Finger Foods fríos y calientes",
      "Variedad de islas (1 cada 50 personas)",
      "Cazuela como principal",
      "Banquete de postres + café",
      "Espumante para brindis",
      "Bebida sin alcohol",
      "Personal de salón y cocina",
      "Vajilla y mantelería",
    ],
    note: "Consultar cotización de barra para cocktails",
  },
  {
    name: "Formal",
    tagline: "Elegancia Clásica",
    items: [
      "Finger fríos y calientes",
      "Islas (1 cada 50 personas)",
      "Entrada gourmet",
      "Plato principal premium",
      "Postre de autor",
      "Bebida sin alcohol",
      "Personal de salón y cocina",
      "Vajilla y mantelería completa",
    ],
    note: null,
    featured: true,
  },
]

const additionalServices = [
  "Desayunos empresariales",
  "Coffee break",
  "Jornadas corporativas",
  "Convenciones",
  "Servicio de viandas",
]

export function Menus() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="menus" className="py-28 lg:py-40 bg-secondary/30" ref={ref}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-primary mb-6">
            Menús Destacados
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-foreground leading-[1.1] text-balance">
            Propuestas diseñadas
            <br />
            <span className="italic">para cada ocasión</span>
          </h2>
        </div>

        {/* Menu cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {menus.map((menu, index) => (
            <div
              key={index}
              className={`relative bg-card p-8 lg:p-10 border transition-all duration-700 ${
                menu.featured
                  ? "border-foreground/20 shadow-xl"
                  : "border-border"
              } hover:shadow-xl ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {menu.featured && (
                <span className="absolute -top-3 left-8 px-4 py-1 bg-foreground text-background text-[10px] tracking-[0.2em] uppercase">
                  Más Popular
                </span>
              )}

              <div className="mb-8">
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent">
                  {menu.tagline}
                </span>
                <h3 className="font-serif text-3xl font-light text-foreground mt-2">
                  {menu.name}
                </h3>
              </div>

              <div className="h-px bg-border mb-8" />

              <ul className="space-y-4 mb-8">
                {menu.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-1 h-1 bg-accent rounded-full mt-2.5 flex-shrink-0" />
                    <span className="text-foreground/80 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              {menu.note && (
                <p className="text-[11px] text-muted-foreground mb-6 italic">
                  *{menu.note}
                </p>
              )}

              <a
                href={`https://wa.me/5491112345678?text=Hola!%20Me%20interesa%20el%20menú%20${menu.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center text-[12px] tracking-[0.15em] uppercase py-3.5 transition-all duration-300 ${
                  menu.featured
                    ? "bg-foreground text-background hover:bg-primary"
                    : "border border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                Consultar Precio
              </a>
            </div>
          ))}
        </div>

        {/* Additional services */}
        <div className="mt-20 text-center">
          <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground mb-6">
            También ofrecemos
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalServices.map((service, index) => (
              <span
                key={index}
                className="px-4 py-2 border border-border text-[12px] tracking-wider text-foreground/70"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
