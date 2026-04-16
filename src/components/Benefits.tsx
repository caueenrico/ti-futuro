import {
  TrendingDown,
  Zap,
  TimerOff,
  Link2,
  BrainCircuit,
} from "lucide-react"

const benefits = [
  {
    icon: TrendingDown,
    stat: "80%",
    label: "Menos intervenção humana",
    description: "Operações automatizadas por agentes de IA especializados.",
  },
  {
    icon: Zap,
    stat: "Real-time",
    label: "Decisões em tempo real",
    description: "Análises e respostas instantâneas baseadas em dados atualizados.",
  },
  {
    icon: TimerOff,
    stat: "-65%",
    label: "Redução de filas",
    description: "Otimização inteligente do fluxo no terminal portuário.",
  },
  {
    icon: Link2,
    stat: "100%",
    label: "Alinhamento entre áreas",
    description: "Integração automática entre TI, operação e negócio.",
  },
  {
    icon: BrainCircuit,
    stat: "AI-first",
    label: "Priorização inteligente",
    description: "Demandas priorizadas automaticamente por impacto e urgência.",
  },
]

export function Benefits() {
  return (
    <section className="py-20 md:py-28 bg-ultra-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-ultra-highlight bg-ultra-highlight/10 rounded-full mb-4">
            Resultados
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight">
            Benefícios Concretos
          </h2>
          <p className="mt-4 text-ultra-text-light text-lg">
            Números que comprovam a transformação da operação logística.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.label}
              className="bg-white rounded-2xl p-6 border border-ultra-border hover:shadow-lg hover:border-ultra-highlight/30 transition-all duration-300 text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-ultra-highlight/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-ultra-highlight/20 transition-colors">
                <benefit.icon className="size-6 text-ultra-highlight" />
              </div>
              <div className="text-3xl font-bold text-ultra-primary mb-1">
                {benefit.stat}
              </div>
              <div className="text-sm font-semibold text-ultra-text mb-2">
                {benefit.label}
              </div>
              <p className="text-xs text-ultra-text-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
