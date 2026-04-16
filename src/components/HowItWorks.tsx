import { Truck, Bot, Package, Clock, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: Truck,
    title: "Motorista solicita agendamento",
    description: "O motorista envia uma solicitação de agendamento via app ou mensagem.",
    color: "bg-ultra-primary text-white",
  },
  {
    icon: Bot,
    title: "Agente de IA analisa capacidade",
    description: "O agente verifica a capacidade do terminal em tempo real e identifica janelas disponíveis.",
    color: "bg-ultra-secondary text-white",
  },
  {
    icon: Package,
    title: "IA consulta estoque e previsões",
    description: "Cruzamento automático com dados de estoque, previsão de chegada e prioridades.",
    color: "bg-ultra-secondary text-white",
  },
  {
    icon: Clock,
    title: "Agendamento automático",
    description: "A IA agenda automaticamente o melhor horário disponível, otimizando a operação.",
    color: "bg-ultra-highlight text-white",
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-ultra-secondary bg-ultra-light rounded-full mb-4">
            Como Funciona em 2028
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight">
            Fluxo 100% Automatizado
          </h2>
          <p className="mt-4 text-ultra-text-light text-lg">
            Veja como um agendamento de caminhão acontece sem nenhuma intervenção
            manual.
          </p>
        </div>

        {/* Flow Steps */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line connector */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-ultra-primary via-ultra-secondary to-ultra-highlight hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-6 items-start group">
                {/* Step number + icon */}
                <div className="relative shrink-0">
                  <div
                    className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className="size-7" />
                  </div>
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-ultra-highlight text-ultra-highlight text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="pt-2">
                  <h3 className="text-lg font-bold text-ultra-text mb-1">
                    {step.title}
                  </h3>
                  <p className="text-ultra-text-light text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Result */}
            <div className="flex gap-6 items-start">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-green-500 text-white flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="size-7" />
                </div>
              </div>
              <div className="pt-2">
                <h3 className="text-lg font-bold text-green-600 mb-1">
                  Tudo sem intervenção manual
                </h3>
                <p className="text-ultra-text-light text-sm leading-relaxed">
                  O processo completo acontece em segundos, de forma autônoma e
                  inteligente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
