"use client"

export function CateringMarquee() {
  const words = [
    "Compromiso sostenible",
    "Servicio artesanal",
    "Innovación culinaria",
    "Experiencias únicas",
    "Alta gastronomía",
    "Eventos exclusivos",
  ]

  return (
    <section className="py-16 md:py-24 bg-background overflow-hidden flex items-center border-y border-foreground/5">
      <div className="relative w-full flex overflow-hidden whitespace-nowrap">
        {/* We use two divs with the exact same content, each animating from 0 to -100% */}
        <div className="animate-marquee flex min-w-full shrink-0 items-center justify-around gap-12 px-6">
          {words.map((word, index) => (
            <div key={index} className="flex items-center gap-12">
              <span className="font-serif italic text-4xl md:text-6xl lg:text-7xl font-light text-[#2F4144]/80">
                {word}
              </span>
              <span className="text-[#2F4144]/40 text-2xl md:text-4xl">·</span>
            </div>
          ))}
        </div>
        <div className="animate-marquee flex min-w-full shrink-0 items-center justify-around gap-12 px-6" aria-hidden="true">
          {words.map((word, index) => (
            <div key={`duplicate-${index}`} className="flex items-center gap-12">
              <span className="font-serif italic text-4xl md:text-6xl lg:text-7xl font-light text-[#2F4144]/80">
                {word}
              </span>
              <span className="text-[#2F4144]/40 text-2xl md:text-4xl">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
