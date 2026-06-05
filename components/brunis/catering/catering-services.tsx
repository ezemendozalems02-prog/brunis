"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const listItems = [
  { label: "Eventos corporativos", title: "Banquete" },
  { label: "Comidas o cenas tipo", title: "Cóctel" },
  { label: "Para cualquier momento", title: "Picoteo" },
]

export function CateringServices() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section className="py-24 lg:py-32 bg-background" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column */}
          <div 
            className={`flex flex-col items-start transition-all duration-1000 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-foreground/50 mb-8 font-medium">
              SERVICIOS DE CATERING PERSONALIZADOS
            </h2>
            <p className="font-light text-[15px] leading-[1.8] text-foreground/80 mb-6 max-w-md">
              Preparamos menús personalizados, adaptados a las preferencias y necesidades de nuestros clientes, ya sea para un banquete gourmet, una comida informal o un cóctel sofisticado.
            </p>
            <p className="font-light text-[15px] leading-[1.8] text-foreground/80 mb-12 max-w-md">
              Nos enorgullecemos de ofrecer un servicio integral, que incluye no solo la elaboración de exquisitos platos, sino también la planificación y coordinación de todo el evento, tanto para empresas como para bodas o particulares.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-3 text-[11px] tracking-[0.2em] uppercase border border-foreground/20 text-foreground hover:bg-[#2F4144] hover:text-white hover:border-[#2F4144] transition-all duration-500"
            >
              Contactar
            </a>
          </div>

          {/* Right Column */}
          <div className="flex flex-col justify-center">
            {listItems.map((item, index) => (
              <div
                key={index}
                className={`group flex items-center justify-between py-10 border-b border-foreground/10 transition-all duration-1000 delay-[${index * 200}ms] cursor-pointer ${
                  isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
                }`}
              >
                <span className="text-[11px] tracking-[0.1em] text-foreground/50 font-light group-hover:text-primary transition-colors duration-300">
                  {item.label}
                </span>
                <span className="font-serif text-5xl md:text-6xl text-[#66735F] font-light group-hover:translate-x-[-10px] transition-transform duration-500">
                  {item.title}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
