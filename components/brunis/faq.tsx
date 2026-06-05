"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "¿Cuál es la zona de cobertura?",
    answer: "Operamos en Capital Federal y alrededores del Gran Buenos Aires. Consultá por zonas específicas.",
  },
  {
    question: "¿Cuál es la cantidad mínima de personas?",
    answer: "Trabajamos con eventos desde 30 personas. Para grupos más pequeños, consultá por opciones especiales.",
  },
  {
    question: "¿Con cuánta anticipación debo reservar?",
    answer: "Recomendamos reservar con al menos 30 días de anticipación, especialmente en temporada alta.",
  },
  {
    question: "¿Pueden personalizar el menú?",
    answer: "Sí, diseñamos menús 100% personalizados según tus preferencias, restricciones alimentarias y temática del evento.",
  },
  {
    question: "¿Incluyen vajilla y personal de servicio?",
    answer: "Sí, nuestro servicio integral incluye vajilla premium, mantelería, personal de salón y cocina capacitado.",
  },
  {
    question: "¿Trabajan con opciones vegetarianas/veganas/sin gluten?",
    answer: "Por supuesto. Ofrecemos amplias opciones saludables, vegetarianas, veganas y libres de gluten.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground leading-tight">
            ¿Tenés dudas?
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left bg-card hover:bg-secondary/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
