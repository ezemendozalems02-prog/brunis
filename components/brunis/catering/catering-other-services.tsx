"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ArrowRight, Leaf } from "lucide-react"

export function CateringOtherServices() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section className="py-24 lg:py-32 bg-background" ref={ref}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column - Image with decorative border */}
          <div 
            className={`relative max-w-md mx-auto w-full transition-all duration-1000 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            {/* Decorative Frame */}
            <div className="absolute -inset-4 border border-foreground/10 z-0 hidden md:block" />
            <div className="absolute -inset-8 border border-foreground/5 z-0 hidden md:block" />
            
            <div className="relative aspect-square w-full overflow-hidden z-10 bg-muted">
              <Image
                src="/images/content-3.jpg" // Placeholder for cocktail/other service
                alt="Otros servicios BRUNIS"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div 
            className={`flex flex-col transition-all duration-1000 delay-300 ${
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <h2 className="text-[11px] tracking-[0.2em] uppercase text-foreground/50 mb-8 font-medium">
              OTROS SERVICIOS
            </h2>
            <p className="font-light text-[15px] leading-[1.8] text-foreground/80 mb-12 max-w-md">
              En BRUNIS Venues & Catering, te brindamos una solución 360º, cuidando cada detalle para que tu evento y servicio de catering sean una experiencia inolvidable y única.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { label: "BODAS Y EVENTOS FAMILIARES", href: "/eventos" },
                { label: "EVENTOS EMPRESARIALES", href: "/eventos/corporativos" },
              ].map((link, i) => (
                <Link
                  key={i}
                  href={link.href}
                  className="group flex items-center justify-between pb-4 border-b border-foreground/10 hover:border-primary transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Leaf className="w-4 h-4 text-primary/60 group-hover:text-primary transition-colors" />
                    <span className="text-[11px] tracking-[0.15em] uppercase text-foreground/80 group-hover:text-foreground transition-colors">
                      {link.label}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary group-hover:translate-x-2 transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
