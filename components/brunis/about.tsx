"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const botanicalDeco = [
  { src: "/images/botanica-verduras.jpg", alt: "Ilustración botánica" },
  { src: "/images/botanica-pera.jpg", alt: "Ilustración botánica" },
  { src: "/images/botanica-frutas.jpg", alt: "Ilustración botánica" },
]

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section className="py-32 lg:py-48 bg-background overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left column - large image */}
          <div
            className={`lg:col-span-6 relative transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/content-1.jpg"
                alt="Gastronomía gourmet BRUNIS"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column - text */}
          <div
            className={`lg:col-span-5 lg:col-start-8 transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
              Quiénes Somos
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-foreground leading-[1.1] text-balance mb-10">
              Más que comida,
              <br />
              creamos <span className="italic text-primary">momentos</span>
            </h2>

            <div className="space-y-6 text-muted-foreground leading-[1.8] text-[15px] font-light">
              <p>
                En <strong className="text-foreground font-normal">BRUNIS Catering</strong> somos
                una empresa especializada en servicios gastronómicos para el segmento corporativo y
                eventos sociales de alto nivel.
              </p>
              <p>
                Nos enfocamos en crear experiencias eficientes, elegantes y memorables, alineadas con
                la identidad de cada cliente. Nuestra propuesta se basa en ingredientes frescos,
                presentación impecable y un equipo comprometido con la excelencia.
              </p>
            </div>

            <div className="mt-16 flex flex-col sm:flex-row gap-10">
              <div className="border-l border-primary/20 pl-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Presentación</span>
                <p className="font-serif text-2xl text-foreground mt-2">Premium</p>
              </div>
              <div className="border-l border-primary/20 pl-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Servicio</span>
                <p className="font-serif text-2xl text-foreground mt-2">Integral</p>
              </div>
              <div className="border-l border-primary/20 pl-6">
                <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Experiencia</span>
                <p className="font-serif text-2xl text-foreground mt-2">Boutique</p>
              </div>
            </div>

            {/* Botanical illustrations decorativas pequeñas */}
            <div className="mt-14 flex gap-4">
              {botanicalDeco.map((img, i) => (
                <div key={i} className="relative w-20 h-20 overflow-hidden opacity-70 hover:opacity-100 transition-opacity duration-500">
                  <Image src={img.src} alt={img.alt} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
