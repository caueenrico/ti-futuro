import {
  Bot,
  Truck,
  Package,
  Users,
  BarChart3,
  Workflow,
  Zap,
  Database,
  Target,
  Handshake,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const pillars = [
  {
    title: "Agentes de IA Operacionais",
    description:
      "Agentes especializados executam tarefas operacionais de forma autônoma, eliminando interfaces tradicionais.",
    icon: Bot,
    color: "bg-ultra-highlight/10 text-ultra-highlight",
    items: [
      { icon: Truck, text: "Agendamento de caminhões" },
      { icon: Package, text: "Gestão de estoque" },
      { icon: Users, text: "Monitoramento de filas" },
      { icon: BarChart3, text: "Previsão de ocupação do terminal" },
    ],
  },
  {
    title: "Arquitetura Inteligente",
    description:
      "Infraestrutura moderna e desacoplada, orientada a eventos e preparada para decisões em tempo real.",
    icon: Workflow,
    color: "bg-ultra-secondary/10 text-ultra-secondary",
    items: [
      { icon: Zap, text: "APIs desacopladas" },
      { icon: Workflow, text: "Eventos em tempo real" },
      { icon: Database, text: "Decisões automatizadas" },
    ],
  },
  {
    title: "TI como Plataforma",
    description:
      "A TI se tornou uma plataforma de produto, organizada por domínios e integrada diretamente com o negócio.",
    icon: Target,
    color: "bg-ultra-primary/10 text-ultra-primary",
    items: [
      { icon: Target, text: "Times organizados por domínio" },
      { icon: BarChart3, text: "Decisões orientadas a dados" },
      { icon: Handshake, text: "Colaboração direta com o negócio" },
    ],
  },
]

export function Transformation() {
  return (
    <section id="transformacao" className="py-20 md:py-28 bg-ultra-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-ultra-highlight bg-ultra-highlight/10 rounded-full mb-4">
            A Transformação
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight">
            De Suporte a Sistema Nervoso
          </h2>
          <p className="mt-4 text-ultra-text-light text-lg">
            A evolução da TI até 2028 foi sustentada por três pilares
            fundamentais de inovação.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <Card
              key={pillar.title}
              className="border-ultra-border bg-white hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <CardContent className="pt-8 pb-8">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${pillar.color} flex items-center justify-center mb-6`}
                >
                  <pillar.icon className="size-7" />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-ultra-text mb-3">
                  {pillar.title}
                </h3>
                <p className="text-ultra-text-light text-sm leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Items */}
                <div className="space-y-3">
                  {pillar.items.map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="w-8 h-8 rounded-lg bg-ultra-light flex items-center justify-center shrink-0">
                        <item.icon className="size-4 text-ultra-secondary" />
                      </div>
                      <span className="text-ultra-text">{item.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
