"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ArrowUpRight } from "lucide-react"

const events = [
  {
    title: "Eventos Sociales",
    subtitle: "Celebraciones con identidad",
    description:
      "Bodas, cumpleaños, aniversarios, Bar/Bat Mitzvah y celebraciones privadas. Creamos experiencias donde la emoción y la elegancia se encuentran.",
    image: "/images/content-3.jpg",
    tags: ["Bodas", "Cumpleaños", "Aniversarios", "Bar/Bat Mitzvah", "Cocktails"],
  },
  {
    title: "Eventos Corporativos",
    subtitle: "Profesionalismo y nivel",
    description:
      "Coffee breaks, desayunos ejecutivos, lanzamientos, after office y jornadas empresariales con la profesionalidad y la presentación que tu empresa necesita.",
    image: "/images/eventos-corporativos.png",
    tags: ["Coffee Break", "Desayunos", "Lanzamientos", "After Office", "Jornadas"],
  },
]

export function Events() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="eventos" className="py-32 lg:py-48 bg-background" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-4xl mx-auto mb-32 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
            Tipos de Eventos
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-foreground leading-[1.1] text-balance">
            Eventos que se recuerdan
            <br />
            <span className="italic text-primary">por su excelencia</span>
          </h2>
        </div>

        {/* Events */}
        <div className="space-y-32 lg:space-y-48">
          {events.map((event, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-12 gap-16 lg:gap-24 items-center transition-all duration-1000 ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Image */}
              <div
                className={`relative aspect-[4/3] overflow-hidden group ${
                  index % 2 === 0 ? "lg:col-span-8" : "lg:col-span-8 lg:order-2"
                }`}
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div
                className={
                  index % 2 === 0 ? "lg:col-span-4" : "lg:col-span-4 lg:order-1"
                }
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-primary font-medium">
                  {event.subtitle}
                </span>
                <h3 className="font-serif text-4xl lg:text-5xl font-light text-foreground mt-4 mb-6">
                  {event.title}
                </h3>
                <p className="text-muted-foreground text-[15px] leading-[1.8] font-light mb-10">
                  {event.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-12">
                  {event.tags.map((tag, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-[10px] tracking-[0.15em] uppercase text-foreground/80">
                        {tag}
                      </span>
                      {i < event.tags.length - 1 && (
                        <span className="text-primary/40 text-[8px]">&#9672;</span>
                      )}
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/5491112345678?text=Hola!%20Quiero%20consultar%20disponibilidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors group/link pb-2 border-b border-primary/30"
                >
                  Consultar disponibilidad
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
