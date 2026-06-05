"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    title: "MAESTRÍA CULINARIA",
    text: "Somos verdaderos maestros en el arte de la gastronomía. Nuestras estaciones, platos y aperitivos están cuidadosamente elaborados para conquistar no solo los sentidos, sino también el paladar y las emociones de tus invitados. Para nosotros, celebrar es un arte, y nuestro equipo de chefs y profesionales del catering destaca por su talento y pasión, convirtiendo cada evento en un momento inolvidable."
  },
  {
    title: "SERVICIO INTEGRAL",
    text: "Cuidamos cada aspecto de tu evento, desde el diseño del menú hasta el montaje final. Nuestra atención al detalle nos permite crear atmósferas únicas donde la elegancia y la funcionalidad se encuentran. Te acompañamos en todo el proceso para que solo te preocupes por disfrutar de un momento perfecto junto a tus invitados."
  },
  {
    title: "EXPERIENCIA PERSONALIZADA",
    text: "Cada cliente es único y cada evento también. Escuchamos tus ideas y las transformamos en una propuesta gastronómica que refleja tu personalidad y visión. Diseñamos experiencias a medida, donde la innovación culinaria y la tradición se unen para superar las expectativas más exigentes."
  }
]

export function CateringChef() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section className="py-24 lg:py-32 bg-background overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column - Image */}
          <div 
            className={`relative aspect-[3/4] md:aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <Image
              src="/images/content-2.jpg" // Placeholder for Chef Image
              alt="Chef de Brunis Catering"
              fill
              className="object-cover rounded-[2px]"
            />
          </div>

          {/* Right Column - Content */}
          <div 
            className={`flex flex-col transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] mb-16 max-w-xl">
              QUEREMOS DESTACAR, PORQUE TÚ Y TU EVENTO LO MERECÉIS
            </h2>

            <div className="relative min-h-[200px]">
              {slides.map((slide, index) => (
                <div 
                  key={index}
                  className={`absolute top-0 left-0 w-full transition-opacity duration-700 ${
                    index === currentSlide ? "opacity-100 relative z-10" : "opacity-0 absolute z-0 pointer-events-none"
                  }`}
                >
                  <h3 className="text-[10px] tracking-[0.2em] uppercase text-foreground/50 mb-6 font-medium">
                    {slide.title}
                  </h3>
                  <p className="font-light text-[15px] leading-[1.9] text-foreground/80 max-w-lg">
                    {slide.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-6 mt-12">
              <div className="flex items-center gap-3">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-1 transition-all duration-300 ${
                      index === currentSlide ? "w-8 bg-[#66735F]" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                    }`}
                    aria-label={`Ir a la diapositiva ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 ml-4">
                <button 
                  onClick={prevSlide}
                  className="p-2 text-foreground/40 hover:text-foreground transition-colors"
                  aria-label="Anterior"
                >
                  <ChevronLeft strokeWidth={1} size={24} />
                </button>
                <button 
                  onClick={nextSlide}
                  className="p-2 text-foreground/40 hover:text-foreground transition-colors"
                  aria-label="Siguiente"
                >
                  <ChevronRight strokeWidth={1} size={24} />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
