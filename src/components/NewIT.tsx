import { Target, BarChart3, BrainCircuit, Package } from "lucide-react"

const characteristics = [
  {
    icon: Target,
    title: "Orientada por Domínio",
    description: "Times organizados por contexto de negócio, não por tecnologia.",
  },
  {
    icon: BarChart3,
    title: "Baseada em Dados",
    description: "Todas as decisões são fundamentadas em métricas e análises.",
  },
  {
    icon: BrainCircuit,
    title: "Integrada com IA",
    description: "Inteligência artificial como parte central da operação.",
  },
  {
    icon: Package,
    title: "Focada em Produto",
    description: "Entrega contínua de valor para o negócio e operação.",
  },
]

export function NewIT() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Message */}
          <div>
            <span className="inline-block px-3 py-1 text-sm font-medium text-ultra-primary bg-ultra-light rounded-full mb-4">
              A Nova TI
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight mb-6">
              TI deixou de ser suporte e passou a ser o{" "}
              <span className="text-ultra-highlight">sistema nervoso</span> da
              operação.
            </h2>
            <p className="text-ultra-text-light text-lg leading-relaxed">
              A transformação não foi apenas tecnológica. A TI da Ultracargo
              reorganizou sua estrutura, cultura e processos para se tornar uma
              plataforma de produto integrada ao coração do negócio.
            </p>
          </div>

          {/* Right: Characteristics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {characteristics.map((char) => (
              <div
                key={char.title}
                className="p-6 rounded-2xl bg-ultra-light border border-ultra-border hover:border-ultra-secondary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-ultra-secondary/10 flex items-center justify-center mb-4">
                  <char.icon className="size-5 text-ultra-secondary" />
                </div>
                <h3 className="font-bold text-ultra-text mb-2">{char.title}</h3>
                <p className="text-sm text-ultra-text-light leading-relaxed">
                  {char.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
