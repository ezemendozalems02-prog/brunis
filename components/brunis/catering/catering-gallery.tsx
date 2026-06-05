"use client"

import Image from "next/image"

const galleryImages = [
  // Top row: 4 images
  { src: "/images/hero-new.jpg", alt: "Alta gastronomía", label: "Alta gastronomía", className: "col-span-1 aspect-square" },
  { src: "/images/content-1.jpg", alt: "Estaciones gourmet", label: "Estaciones gourmet", className: "col-span-1 aspect-square" },
  { src: "/images/content-2.jpg", alt: "Cócteles", label: "Cócteles", className: "col-span-1 aspect-square" },
  { src: "/images/content-3.jpg", alt: "Mesas dulces", label: "Mesas dulces", className: "col-span-1 aspect-square" },
  
  // Bottom row: 3 images (middle is wider)
  { src: "/images/hero-new.jpg", alt: "Experiencias", label: "Experiencias", className: "col-span-1 md:col-span-1 aspect-square md:aspect-auto" },
  { src: "/images/content-1.jpg", alt: "Alta cocina", label: "Alta cocina", className: "col-span-1 md:col-span-2 aspect-[16/9] md:aspect-auto" },
  { src: "/images/content-2.jpg", alt: "Detalles", label: "Detalles", className: "col-span-1 md:col-span-1 aspect-square md:aspect-auto" },
]

export function CateringGallery() {
  return (
    <section className="py-24 bg-[#8A9A86]">
      <div className="mx-auto max-w-[1400px] px-2 md:px-6 lg:px-8">
        
        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 h-auto md:h-[80vh] min-h-[600px]">
          {galleryImages.map((img, index) => (
            <div key={index} className={`relative overflow-hidden group ${img.className}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="font-serif italic text-white text-xl md:text-2xl font-light">
                  {img.label}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
