"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ArrowRight } from "lucide-react"

export function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="servicios" className="py-32 lg:py-48 bg-background" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-24 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
            Nuestro Espacio
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-foreground leading-[1.1]">
            La excelencia en
            <br />
            <span className="italic text-primary">cada detalle</span>
          </h2>
        </div>

        {/* Espacio Brunis - single featured card */}
        <div
          className={`max-w-2xl mx-auto transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
          }`}
        >
          <Link href="/catering" className="group flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden mb-8">
              <Image
                src="/images/salon.png"
                alt="Espacio Brunis"
                fill
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
            </div>
            <div className="flex gap-8 items-start">
              <span className="font-serif text-2xl text-primary/50 font-light italic">I</span>
              <div>
                <h3 className="font-serif text-3xl lg:text-4xl text-foreground mb-4">
                  Espacio Brunis
                </h3>
                <p className="text-muted-foreground text-[15px] leading-[1.8] font-light max-w-sm mb-6">
                  Un espacio diseñado para transformar cada celebración en una experiencia única. Salón propio en Palermo con capacidad hasta 100 personas y todo el servicio de catering integrado.
                </p>
                <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.15em] uppercase text-primary group-hover:gap-5 transition-all duration-300">
                  Conocer el espacio <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
