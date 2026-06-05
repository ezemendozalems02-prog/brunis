"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"

type DropdownItem = {
  href: string
  label: string
}

type NavLink = {
  href?: string
  label: string
  dropdown?: DropdownItem[]
}

const navLinks: NavLink[] = [
  { href: "/", label: "HOME" },
  { href: "/bodas", label: "BODAS" },
  {
    label: "EVENTOS +",
    dropdown: [
      { href: "/eventos/corporativos", label: "EVENTOS CORPORATIVOS" },
      { href: "/eventos/privados", label: "EVENTOS PRIVADOS" },
      { href: "/eventos/bodas", label: "BODAS" },
      { href: "/eventos/aniversarios", label: "ANIVERSARIOS" },
      { href: "/eventos/lanzamientos", label: "LANZAMIENTOS" },
      { href: "/eventos/celebraciones", label: "CELEBRACIONES ESPECIALES" },
    ],
  },
  {
    label: "ESPACIOS +",
    dropdown: [
      { href: "/espacios/premium", label: "SALONES PREMIUM" },
      { href: "/espacios/exclusivos", label: "ESPACIOS EXCLUSIVOS" },
      { href: "/espacios/corporativos", label: "ESPACIOS CORPORATIVOS" },
      { href: "/espacios/bodas", label: "ESPACIOS PARA BODAS" },
      { href: "/espacios/homologados", label: "ESPACIOS HOMOLOGADOS" },
      { href: "/espacios/destacados", label: "UBICACIONES DESTACADAS" },
    ],
  },
  { href: "/catering", label: "EL CATERING" },
  { href: "/nosotros", label: "NOSOTROS" },
  { href: "/magazine", label: "MAGAZINE" },
]

function NavItem({ link, isScrolled }: { link: NavLink; isScrolled: boolean }) {
  const [isOpen, setIsOpen] = useState(false)

  if (link.dropdown) {
    return (
      <div
        className="relative group h-full flex items-center"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <button
          className={`text-[12px] tracking-[0.15em] uppercase transition-all duration-300 hover:opacity-100 ${
            isScrolled
              ? "text-primary-foreground/80 hover:text-primary-foreground"
              : "text-background/80 hover:text-background"
          }`}
        >
          {link.label}
        </button>
        {/* Dropdown Menu */}
        <div
          className={`absolute top-[100%] left-0 pt-0 transition-all duration-300 ${
            isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
          }`}
        >
          {/* Fondo Verde Petróleo */}
          <div className="bg-secondary text-secondary-foreground min-w-[280px] py-6 flex flex-col shadow-xl">
            {link.dropdown.map((dropLink) => (
              <Link
                key={dropLink.label}
                href={dropLink.href}
                className="px-8 py-3 text-[11px] tracking-[0.2em] hover:text-secondary-foreground/60 transition-colors uppercase"
              >
                {dropLink.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <Link
      href={link.href!}
      className={`text-[12px] tracking-[0.15em] uppercase transition-all duration-300 hover:opacity-100 flex items-center h-full ${
        isScrolled
          ? "text-primary-foreground/80 hover:text-primary-foreground"
          : "text-background/80 hover:text-background"
      }`}
    >
      {link.label}
    </Link>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-primary/95 backdrop-blur-xl border-b border-primary-foreground/10 py-2 shadow-sm"
          : "bg-transparent pt-[20px] pb-[20px] md:pt-[30px] md:pb-[25px] lg:pt-[40px] lg:pb-[30px]"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
        
        {/* TOP: Logo (Desktop) */}
        <div className="hidden lg:flex items-center justify-center w-full mb-2">
          <Link href="/" className="flex flex-col items-center group relative h-20 w-64 lg:h-24 lg:w-80">
            <Image
              src="/images/logo-brunis.png"
              alt="BRUNIS Catering"
              fill
              className={`object-contain transition-all duration-500 ${isScrolled ? "brightness-100" : "brightness-0 invert"}`}
              priority
            />
          </Link>
        </div>

        {/* BOTTOM: Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center justify-center gap-10 h-10">
          {navLinks.map((link) => (
            <NavItem key={link.label} link={link} isScrolled={isScrolled} />
          ))}
        </nav>

        {/* Mobile Header view */}
        <div className="flex lg:hidden items-center justify-between h-14">
          <Link href="/" className="group flex items-baseline gap-3">
            <span
              className={`font-serif text-2xl font-light tracking-[0.15em] transition-colors duration-500 ${
                isScrolled ? "text-primary-foreground" : "text-background"
              }`}
            >
              BRUNIS
            </span>
          </Link>
          <button
            className="p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={`h-5 w-5 ${isScrolled ? "text-primary-foreground" : "text-background"}`} />
            ) : (
              <Menu className={`h-5 w-5 ${isScrolled ? "text-primary-foreground" : "text-background"}`} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background h-screen overflow-y-auto fixed top-20 left-0 w-full pb-24 z-40 border-t border-border">
          <nav className="flex flex-col px-6 py-8 gap-1">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-border/50">
                {link.dropdown ? (
                  <div className="flex flex-col">
                    <span className="text-foreground text-lg tracking-[0.2em] py-4 uppercase">
                      {link.label}
                    </span>
                    <div className="flex flex-col pl-4 pb-4 gap-3">
                      {link.dropdown.map((dropLink) => (
                        <Link
                          key={dropLink.label}
                          href={dropLink.href}
                          className="text-foreground/70 hover:text-primary text-[11px] tracking-widest uppercase transition-colors py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropLink.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    href={link.href!}
                    className="block text-foreground hover:text-primary text-lg tracking-[0.2em] py-4 uppercase transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <a
              href="https://wa.me/5491112345678?text=Hola!%20Me%20gustaría%20solicitar%20un%20presupuesto"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 text-center text-[12px] tracking-[0.15em] uppercase px-6 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Solicitar Presupuesto
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
