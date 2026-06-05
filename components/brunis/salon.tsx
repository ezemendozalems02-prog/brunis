"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const features = [
  {
    title: "Capacidad",
    description: "Hasta 100 personas",
  },
  {
    title: "Ambiente",
    description: "Elegante, versátil y climatizado",
  },
  {
    title: "Equipamiento",
    description: "Mobiliario, vajilla, iluminación y sonido",
  },
  {
    title: "Ubicación",
    description: "El Salvador 4968, Palermo, CABA",
  },
]

export function Salon() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="salon" className="py-32 lg:py-48 bg-muted" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <span className="inline-block text-[10px] tracking-[0.3em] uppercase text-primary mb-8 font-medium">
              Espacios BRUNIS
            </span>
            
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-foreground leading-[1.1] mb-10">
              Nuestro
              <br />
              <span className="italic text-primary">Salón</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-[1.8] text-[15px] font-light">
              <p>
                En BRUNIS Catering no solo llevamos nuestra gastronomía a donde la necesites, sino que también te ofrecemos la comodidad de contar con nuestro propio salón de eventos, ideal para reuniones y celebraciones privadas.
              </p>
              <p>
                Perfecto para eventos corporativos, cumpleaños, aniversarios y encuentros especiales, con la ventaja de tener todo el servicio de catering y la logística en un mismo lugar.
              </p>
            </div>

            {/* Features */}
            <div className="mt-12 space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex justify-between items-end border-b border-primary/20 pb-4">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    {feature.title}
                  </span>
                  <span className="font-serif text-lg text-foreground text-right max-w-[200px]">
                    {feature.description}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/5491112345678?text=Hola!%20Me%20gustaría%20conocer%20el%20salón"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-16 text-[11px] tracking-[0.2em] uppercase text-background bg-primary px-10 py-4 hover:bg-primary/90 transition-colors"
            >
              Agendar Visita
            </a>
          </div>

          {/* Image */}
          <div
            className={`lg:col-span-7 lg:col-start-6 relative aspect-[4/5] overflow-hidden transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <Image
              src="/images/content-2.jpg"
              alt="Salón de eventos BRUNIS - El Salvador 4968, Palermo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
