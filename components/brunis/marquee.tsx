"use client"

export function Marquee() {
  const items = Array(12).fill(null)

  return (
    <div className="relative overflow-hidden bg-secondary py-5">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((_, i) => (
          <span key={i} className="flex items-center">
            <span className="text-[11px] md:text-[13px] tracking-[0.3em] text-secondary-foreground/90 uppercase px-6 font-medium">
              EVENTOS EXCLUSIVOS
            </span>
            <span className="text-accent text-[8px] px-2">&#9672;</span>
            <span className="text-[11px] md:text-[13px] tracking-[0.3em] text-secondary-foreground/90 uppercase px-6 font-medium">
              ALTA GASTRONOMÍA
            </span>
            <span className="text-accent text-[8px] px-2">&#9672;</span>
            <span className="text-[11px] md:text-[13px] tracking-[0.3em] text-secondary-foreground/90 uppercase px-6 font-medium">
              COCKTAILS DE AUTOR
            </span>
            <span className="text-accent text-[8px] px-2">&#9672;</span>
            <span className="text-[11px] md:text-[13px] tracking-[0.3em] text-secondary-foreground/90 uppercase px-6 font-medium">
              SERVICIO PREMIUM
            </span>
            <span className="text-accent text-[8px] px-2">&#9672;</span>
          </span>
        ))}
      </div>
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-secondary to-transparent z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-secondary to-transparent z-10" />
    </div>
  )
}
