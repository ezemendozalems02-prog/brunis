import { MessageCircle, Clock, CheckCircle2, Sparkles } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    title: "Consulta",
    description: "Contanos sobre tu evento, fecha, cantidad de invitados y estilo que buscás.",
  },
  {
    icon: Clock,
    title: "Propuesta Personalizada",
    description: "Diseñamos una propuesta a medida con menú, presupuesto y todos los detalles.",
  },
  {
    icon: CheckCircle2,
    title: "Producción",
    description: "Coordinamos logística, personal, vajilla y todo lo necesario para tu evento.",
  },
  {
    icon: Sparkles,
    title: "Ejecución Perfecta",
    description: "El día del evento, nuestro equipo se encarga de cada detalle para que vos disfrutes.",
  },
]

export function Process() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4">
            Nuestra Metodología
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground leading-tight text-balance">
            Tu tranquilidad es nuestra prioridad
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Te acompañamos en cada paso para que solo tengas que preocuparte por disfrutar.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-border" />
              )}
              
              <div className="text-center">
                <div className="relative inline-flex">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-foreground mt-6 mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
