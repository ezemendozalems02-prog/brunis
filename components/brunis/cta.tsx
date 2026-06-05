"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

export function CTA() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section className="py-32 lg:py-48 bg-secondary text-secondary-foreground" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8 text-center">
        <div
          className={`max-w-3xl mx-auto transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
            Contacto
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-secondary-foreground leading-[1.1] mb-10">
            Diseñemos juntos
            <br />
            <span className="italic text-primary">tu evento ideal</span>
          </h2>
          <p className="text-secondary-foreground/70 leading-[1.8] text-[15px] font-light mb-16 max-w-xl mx-auto">
            Contanos sobre tu evento y te preparamos una propuesta personalizada sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="https://wa.me/5491112345678?text=Hola!%20Me%20gustaría%20solicitar%20un%20presupuesto"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] tracking-[0.2em] uppercase text-secondary-foreground border border-secondary-foreground/30 px-10 py-4 hover:bg-secondary-foreground hover:text-secondary transition-colors duration-500"
            >
              Solicitar Presupuesto
            </a>
            <a
              href="mailto:info@bruniscatering.com"
              className="text-[11px] tracking-[0.2em] uppercase text-secondary-foreground/60 hover:text-secondary-foreground transition-colors duration-500"
            >
              info@bruniscatering.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
