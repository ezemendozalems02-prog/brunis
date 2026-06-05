"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

export function CateringContact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section className="bg-[#2F4144] w-full" ref={ref}>
      <div className="grid lg:grid-cols-2">
        
        {/* Left Column - Image */}
        <div className="relative h-[50vh] lg:h-auto lg:min-h-[700px] w-full overflow-hidden">
          <Image
            src="/images/content-2.jpg" // Placeholder for venue/garden
            alt="Venue BRUNIS Catering"
            fill
            className={`object-cover transition-transform duration-[2000ms] ease-out ${
              isInView ? "scale-100" : "scale-110"
            }`}
          />
        </div>

        {/* Right Column - Content */}
        <div className="flex flex-col items-center justify-center py-24 px-6 lg:px-16 text-center">
          <div 
            className={`max-w-md mx-auto transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-[#FAF7F2] tracking-[0.2em] mb-2">
                BRUNIS
              </h2>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#FAF7F2]/60">
                Venues & Catering
              </p>
            </div>

            <p className="font-light text-[15px] leading-[1.8] text-[#FAF7F2]/80 mb-6">
              Si planeas un evento y deseas que sea una ocasión especial, ponte en contacto con nosotros.
            </p>
            <p className="font-light text-[15px] leading-[1.8] text-[#FAF7F2]/80 mb-6">
              Estaremos encantados de escuchar tus ideas y ofrecerte una propuesta personalizada que se ajuste a tus necesidades y presupuesto.
            </p>
            <p className="font-serif italic text-2xl text-[#FAF7F2] mb-12">
              ¡Déjanos llevar la excelencia gastronómica a tu evento!
            </p>

            <a
              href="https://wa.me/5491112345678"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 text-[11px] tracking-[0.2em] uppercase border border-[#FAF7F2] text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2F4144] transition-all duration-500"
            >
              Solicitar Visita
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
