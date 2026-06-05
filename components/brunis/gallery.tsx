"use client"

import Image from "next/image"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const galleryImages = [
  { src: "/images/hero-new.jpg", alt: "Catering Gourmet", span: "col-span-1 row-span-2" },
  { src: "/images/content-1.jpg", alt: "Finger Food and Canapes", span: "col-span-1 row-span-1" },
  { src: "/images/content-2.jpg", alt: "Salon Elegante", span: "col-span-1 row-span-1" },
  { src: "/images/content-3.jpg", alt: "Event Detail", span: "col-span-2 row-span-1" },
]

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section className="py-32 lg:py-48 bg-foreground" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div
          className={`text-center max-w-4xl mx-auto mb-24 lg:mb-32 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <span className="inline-block text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-background/50 mb-8 font-medium">
            Galería
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-background leading-[1.1]">
            La gastronomía también
            <br />
            <span className="italic text-background/70">comunica</span>
          </h2>
        </div>

        {/* Editorial asymmetric grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className={`relative overflow-hidden group transition-all duration-1000 ${
                index === 0
                  ? "lg:col-span-8 aspect-[16/9]" // Large landscape
                  : index === 1
                    ? "lg:col-span-4 aspect-[3/4]" // Portrait right
                    : index === 2
                      ? "lg:col-span-6 aspect-[4/3]" // Medium landscape left
                      : "lg:col-span-6 aspect-[4/3]" // Medium landscape right
              } ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/5 group-hover:bg-transparent transition-colors duration-1000" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
