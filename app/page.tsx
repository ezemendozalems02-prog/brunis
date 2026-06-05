import { Header } from "@/components/brunis/header"
import { Hero } from "@/components/brunis/hero"
import { About } from "@/components/brunis/about"
import { Services } from "@/components/brunis/services"
import { Events } from "@/components/brunis/events"
import { Menus } from "@/components/brunis/menus"
import { Salon } from "@/components/brunis/salon"
import { Boxes } from "@/components/brunis/boxes"
import { Process } from "@/components/brunis/process"
import { FAQ } from "@/components/brunis/faq"
import { CTA } from "@/components/brunis/cta"
import { Footer } from "@/components/brunis/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <Events />
      <Menus />
      <Salon />
      <Boxes />
      <Process />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
