"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "¿Qué tipos de catering ofrece BRUNIS Catering?",
    answer: "Ofrecemos una amplia variedad de servicios, incluyendo catering corporativo, bodas, celebraciones familiares y eventos privados, adaptándonos a cualquier formato y estilo."
  },
  {
    question: "¿Cómo se garantiza la calidad y frescura de los alimentos?",
    answer: "Trabajamos con proveedores locales de primera línea y preparamos nuestros platos en el momento, garantizando la frescura y la máxima calidad en cada bocado."
  },
  {
    question: "¿Se pueden adaptar los menús a alergias e intolerancias alimentarias?",
    answer: "Absolutamente. Diseñamos alternativas deliciosas para todo tipo de intolerancias y alergias sin comprometer la calidad ni el sabor."
  },
  {
    question: "¿Ofrecen opciones para dietas especiales como vegana o sin gluten?",
    answer: "Sí, contamos con opciones gourmet veganas, vegetarianas y sin gluten, elaboradas con la misma dedicación que el resto de nuestros platos."
  },
  {
    question: "¿Cuáles son los estilos de catering disponibles? (Banquete, cóctel, buffet, etc.)",
    answer: "Nos especializamos en formatos de banquete, cóctel con islas gastronómicas, buffet, finger food y menús de varios pasos, según las necesidades del evento."
  },
  {
    question: "¿Puedo contratar solo el servicio de catering sin alquilar un espacio?",
    answer: "Sí, llevamos nuestro servicio de excelencia a donde nos necesites, ya sea en un espacio propio o en alguno de nuestros venues homologados."
  },
  {
    question: "¿Con cuánto tiempo de antelación debo reservar?",
    answer: "Recomendamos reservar con al menos 3 a 6 meses de antelación para asegurar disponibilidad, especialmente en temporada alta de bodas y eventos corporativos."
  },
  {
    question: "¿Realizan catering para eventos corporativos y celebraciones privadas?",
    answer: "Sí, brindamos soluciones integrales para empresas (desayunos, jornadas, lanzamientos) y para celebraciones íntimas o de gran escala."
  }
]

export function CateringFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground text-center mb-16">
          Preguntas Frecuentes
        </h2>

        <div className="flex flex-col border-t border-foreground/10">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-foreground/10">
              <button
                className="w-full py-8 flex items-center justify-between text-left group"
                onClick={() => toggleFaq(index)}
              >
                <span className="font-light text-[16px] text-foreground group-hover:text-primary transition-colors pr-8">
                  {faq.question}
                </span>
                <span className="text-foreground/40 shrink-0">
                  {openIndex === index ? (
                    <Minus strokeWidth={1} className="w-5 h-5" />
                  ) : (
                    <Plus strokeWidth={1} className="w-5 h-5" />
                  )}
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-[500px] opacity-100 pb-8" : "max-h-0 opacity-0"
                }`}
              >
                <p className="font-light text-[15px] leading-[1.8] text-foreground/70 pr-12">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
