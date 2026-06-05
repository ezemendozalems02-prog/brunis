import Image from "next/image"

export function Hero() {
  return (
    <section className="relative h-[75vh] min-h-[600px] flex items-center justify-center overflow-hidden pt-24">
      {/* Background Image with slow zoom */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-new.jpg"
          alt="BRUNIS Catering - Experiencias gastronómicas premium"
          fill
          className="object-cover animate-slow-zoom"
          priority
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F2522]/60 via-[#1F2522]/40 to-[#1F2522]/80" />
      </div>

      {/* Content in the middle */}
      <div className="relative z-10 w-full flex items-center justify-center h-full">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-8 animate-reveal-delay-2">
            <a href="https://wa.me/5491112345678" target="_blank" rel="noopener noreferrer" className="text-[11px] tracking-[0.2em] uppercase text-white border border-white/30 px-10 py-4 hover:bg-white hover:text-black transition-colors duration-500">
              Solicitar Presupuesto
            </a>
            <a href="#experiencias" className="text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors duration-500">
              Explorar Propuestas
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-background/40">Scroll</span>
          <div className="w-px h-8 bg-background/30 relative overflow-hidden">
            <div className="w-full h-3 bg-background/70 absolute animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
