"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ArrowRight } from "lucide-react"

export function Boxes() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section className="py-32 lg:py-48 bg-secondary text-secondary-foreground" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div
            className={`lg:col-span-6 lg:order-2 relative aspect-[4/3] overflow-hidden transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <Image
              src="/images/boxes.png"
              alt="Boxes y viandas empresariales BRUNIS"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div
            className={`lg:col-span-5 lg:col-start-1 lg:order-1 transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
              Soluciones Corporativas
            </span>
            
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-secondary-foreground leading-[1.1] mb-10">
              Boxes & Viandas
              <br />
              <span className="italic text-primary">Empresariales</span>
            </h2>
            
            <p className="text-secondary-foreground/80 leading-[1.8] text-[15px] font-light">
              Nueva línea estratégica ideal para empresas que buscan calidad y practicidad. Soluciones gastronómicas pensadas para el día a día corporativo con la elegancia que nos caracteriza.
            </p>

            <div className="mt-12 mb-16 border-l border-primary/30 pl-8">
              <ul className="space-y-4">
                {[
                  "Lunch boxes premium",
                  "Viandas corporativas",
                  "Desayunos empresariales",
                  "Boxes ejecutivos",
                  "Opciones saludables y gourmet",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-4 text-secondary-foreground/90 font-light tracking-wide text-[14px]">
                    <span className="text-[10px] text-primary">&#9672;</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mb-12 text-secondary-foreground/60 text-[13px] tracking-wide uppercase">
              Oficinas · Coworkings · Productoras · Contratos mensuales
            </p>

            <a
              href="https://wa.me/5491112345678?text=Hola!%20Me%20interesa%20la%20propuesta%20corporativa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase text-secondary-foreground hover:text-primary transition-colors group/link pb-2 border-b border-primary/30"
            >
              Solicitar Propuesta Corporativa
              <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
