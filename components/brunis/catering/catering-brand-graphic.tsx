import Image from "next/image"

export function CateringBrandGraphic() {
  return (
    <section className="w-full h-[40vh] min-h-[300px] flex">
      {/* 1. Verde oscuro */}
      <div className="w-1/5 h-full bg-[#2F4144]" />

      {/* 2. Verde salvia con logo */}
      <div className="w-1/5 h-full bg-[#66735F] flex items-center justify-center relative border-r border-[#FAF7F2]/10">
        <div className="relative w-3/4 h-16">
          <Image
            src="/images/logo-brunis.png"
            alt="Brunis Catering"
            fill
            className="object-contain brightness-0 invert opacity-80"
          />
        </div>
      </div>

      {/* 3. Beige/dorado con ilustración botánica pera */}
      <div className="w-1/5 h-full bg-[#E8D2A8] flex items-center justify-center border-r border-[#2F4144]/10 relative overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src="/images/botanica-pera.jpg"
            alt="Pera - ilustración botánica"
            fill
            className="object-cover opacity-90 mix-blend-multiply"
          />
        </div>
      </div>

      {/* 4. Verde grisáceo con frase */}
      <div className="w-1/5 h-full bg-[#8A9A86] flex items-center justify-center p-8 text-center border-r border-[#FAF7F2]/10">
        <p className="font-serif italic text-xl lg:text-2xl text-[#FAF7F2] font-light leading-snug">
          &ldquo;Donde cada detalle cuenta y cada momento importa&rdquo;
        </p>
      </div>

      {/* 5. Verde oscuro */}
      <div className="w-1/5 h-full bg-[#2F4144]" />
    </section>
  )
}
