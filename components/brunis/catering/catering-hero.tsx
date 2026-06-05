"use client"

import Image from "next/image"

const botanicalImages = [
  { src: "/images/botanica-verduras.jpg", alt: "Alcachofa y remolacha - ilustración botánica" },
  { src: "/images/botanica-frutas.jpg", alt: "Frutillas y arándanos - ilustración botánica" },
  { src: "/images/botanica-pera.jpg", alt: "Pera - ilustración botánica" },
  { src: "/images/botanica-verduras.jpg", alt: "Alcachofa y remolacha - ilustración botánica" },
  { src: "/images/botanica-frutas.jpg", alt: "Frutillas y arándanos - ilustración botánica" },
  { src: "/images/botanica-pera.jpg", alt: "Pera - ilustración botánica" },
]

export function CateringHero() {
  return (
    <section className="relative pt-48 pb-0 bg-background overflow-hidden min-h-[70vh] flex flex-col justify-between">
      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center relative z-10 pb-16">
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground/80 leading-[1.4] tracking-[0.1em] uppercase animate-reveal">
          En BRUNIS Catering ofrecemos un catering totalmente personalizado, diseñado para reflejar tu visión y estilo.
        </h1>
      </div>

      {/* Botanical Illustrations Marquee */}
      <div className="w-full overflow-hidden border-t border-foreground/5">
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center">
            {botanicalImages.map((img, i) => (
              <div key={i} className="relative h-40 w-64 shrink-0 flex-none">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center" aria-hidden="true">
            {botanicalImages.map((img, i) => (
              <div key={`dup-${i}`} className="relative h-40 w-64 shrink-0 flex-none">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
