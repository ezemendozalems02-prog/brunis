"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

export function CateringExperience() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section className="py-24 lg:py-32 bg-[#66735F] text-[#FAF7F2] relative overflow-hidden" ref={ref}>
      {/* Decorative Quotes */}
      <div className="absolute bottom-[-10%] right-[-5%] text-[400px] font-serif leading-none opacity-5 text-white pointer-events-none select-none">
        ”
      </div>

      <div className="mx-auto max-w-[1400px] px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column */}
          <div 
            className={`flex flex-col items-start transition-all duration-1000 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-white/50 mb-8 font-medium">
              EXPERIENCIA Y PASIÓN
            </h2>
            <p className="font-light text-[15px] leading-[1.8] text-white/90 mb-6 max-w-md">
              Con años de experiencia en el sector, BRUNIS Catering se ha consolidado como un líder en servicios de catering y organización de eventos de alto nivel.
            </p>
            <p className="font-light text-[15px] leading-[1.8] text-white/90 mb-6 max-w-md">
              Nuestra pasión por la gastronomía y nuestro compromiso con la calidad nos distinguen como la elección preferida para quienes buscan un evento memorable.
            </p>
            <p className="font-light text-[15px] leading-[1.8] text-white/90 max-w-md">
              Confía en nosotros para hacer de tu próximo evento una experiencia única e inolvidable.
            </p>
          </div>

          {/* Right Column */}
          <div 
            className={`flex flex-col gap-8 transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative aspect-square w-full max-w-md ml-auto overflow-hidden rounded-[2px]">
              <Image
                src="/images/content-1.jpg" // Placeholder for gourmet dish
                alt="Plato gourmet BRUNIS"
                fill
                className="object-cover"
              />
            </div>
            <div className="max-w-md ml-auto">
              <p className="font-serif italic text-2xl lg:text-3xl text-white/90 font-light leading-[1.4]">
                “Tenemos un gran equipo con experiencia que se implica al máximo en la organización de cada evento.”
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
