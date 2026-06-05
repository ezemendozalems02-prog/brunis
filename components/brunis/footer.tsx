import Link from "next/link"
import Image from "next/image"
import { Instagram, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-16 lg:gap-24">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="inline-flex flex-col mb-8">
              <span className="font-serif text-4xl font-light tracking-[0.2em] text-background">
                BRUNIS
              </span>
              <span className="text-[9px] tracking-[0.4em] text-background/60 uppercase mt-2">
                Catering & Cocktails
              </span>
            </Link>
            <p className="text-background/60 leading-[1.8] text-[13px] font-light max-w-sm mb-8">
              Creamos experiencias gastronómicas diseñadas para eventos memorables. Alta gastronomía para eventos sociales y corporativos premium.
            </p>
            <div className="flex gap-3">
              {[
                "/images/botanica-verduras.jpg",
                "/images/botanica-pera.jpg",
                "/images/botanica-frutas.jpg",
              ].map((src, i) => (
                <div key={i} className="relative w-14 h-14 overflow-hidden opacity-40 hover:opacity-70 transition-opacity duration-500">
                  <Image src={src} alt="Ilustración botánica" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 lg:col-span-3 lg:col-start-6">
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-background/40 mb-8 font-medium">Navegación</h4>
            <ul className="space-y-4">
              {[
                { href: "/", label: "Home" },
                { href: "/bodas", label: "Bodas" },
                { href: "/eventos", label: "Eventos" },
                { href: "/espacios", label: "Espacios" },
                { href: "/catering", label: "El Catering" },
                { href: "/nosotros", label: "Nosotros" },
                { href: "/magazine", label: "Magazine" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12px] tracking-[0.15em] uppercase text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-background/40 mb-8 font-medium">Contacto</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-background/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary" />
                <span className="text-[13px] font-light leading-[1.8]">El Salvador 4968<br />Palermo, CABA</span>
              </li>
              <li>
                <a
                  href="mailto:info@bruniscatering.com"
                  className="flex items-center gap-4 text-[13px] font-light text-background/70 hover:text-background transition-colors group/link"
                >
                  <Mail className="w-4 h-4 flex-shrink-0 text-primary group-hover/link:text-background transition-colors" />
                  info@bruniscatering.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5491112345678"
                  className="flex items-center gap-4 text-[13px] font-light text-background/70 hover:text-background transition-colors group/link"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 text-primary group-hover/link:text-background transition-colors" />
                  +54 9 11 1234-5678
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/bruniscatering"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-[13px] font-light text-background/70 hover:text-background transition-colors group/link"
                >
                  <Instagram className="w-4 h-4 flex-shrink-0 text-primary group-hover/link:text-background transition-colors" />
                  @bruniscatering
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-24 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase text-background/40">
            © {new Date().getFullYear()} BRUNIS Catering.
          </p>
          <a
            href="https://www.bruniscatering.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.2em] uppercase text-background/40 hover:text-background/80 transition-colors"
          >
            bruniscatering.com
          </a>
        </div>
      </div>
    </footer>
  )
}
