import { Header } from "@/components/brunis/header"
import { Footer } from "@/components/brunis/footer"

import { CateringHero } from "@/components/brunis/catering/catering-hero"
import { CateringServices } from "@/components/brunis/catering/catering-services"
import { CateringChef } from "@/components/brunis/catering/catering-chef"
import { CateringMarquee } from "@/components/brunis/catering/catering-marquee"
import { CateringExperience } from "@/components/brunis/catering/catering-experience"
import { CateringContact } from "@/components/brunis/catering/catering-contact"
import { CateringOtherServices } from "@/components/brunis/catering/catering-other-services"
import { CateringBrandGraphic } from "@/components/brunis/catering/catering-brand-graphic"
import { CateringInstagram } from "@/components/brunis/catering/catering-instagram"
import { CateringFaq } from "@/components/brunis/catering/catering-faq"
import { CateringGallery } from "@/components/brunis/catering/catering-gallery"

export const metadata = {
  title: "Catering Premium | BRUNIS Venues & Catering",
  description: "Catering totalmente personalizado, diseñado para reflejar tu visión y estilo. Alta gastronomía para bodas y eventos corporativos.",
}

export default function CateringPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <CateringHero />
      <CateringServices />
      <CateringChef />
      <CateringMarquee />
      <CateringExperience />
      <CateringContact />
      <CateringOtherServices />
      <CateringBrandGraphic />
      <CateringInstagram />
      <CateringFaq />
      <CateringGallery />

      <Footer />
    </main>
  )
}
