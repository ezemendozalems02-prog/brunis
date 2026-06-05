"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export function CateringInstagram() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Info */}
          <div className="bg-[#FAF7F2] p-10 flex flex-col justify-center border border-foreground/5 aspect-square">
            <h3 className="font-serif text-3xl font-light text-foreground mb-4">
              Síguenos en Instagram
            </h3>
            <p className="font-light text-[14px] leading-[1.8] text-foreground/70 mb-8">
              ¡Síguenos en Instagram para estar al día de nuestras últimas novedades e inspiraciones! ¡Esperamos contar contigo!
            </p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-[11px] tracking-[0.15em] font-medium text-foreground">
                @BRUNISCATERING
              </span>
              <a
                href="https://instagram.com/bruniscatering"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[10px] tracking-[0.1em] uppercase border-b border-foreground/20 pb-1 hover:border-foreground transition-colors"
              >
                Síguenos <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Image 1 */}
          <div className="relative aspect-square overflow-hidden group">
            <Image
              src="/images/content-1.jpg" // Placeholder
              alt="Instagram 1"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          </div>

          {/* Image 2 */}
          <div className="relative aspect-square overflow-hidden group">
            <Image
              src="/images/hero-new.jpg" // Placeholder
              alt="Instagram 2"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          </div>

          {/* Image 3 */}
          <div className="relative aspect-square overflow-hidden group">
            <Image
              src="/images/content-3.jpg" // Placeholder
              alt="Instagram 3"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          </div>

        </div>
      </div>
    </section>
  )
}
