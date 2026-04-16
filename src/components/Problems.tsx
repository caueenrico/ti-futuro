import {
  MessageSquareOff,
  ListX,
  Shuffle,
  HelpCircle,
  Swords,
  Clock,
  FileQuestion,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const problems = [
  {
    icon: MessageSquareOff,
    title: "Comunicação Fragmentada",
    description: "Falta de comunicação clara entre as áreas de TI e negócio.",
  },
  {
    icon: ListX,
    title: "Sem Priorização",
    description: "Demandas chegavam sem critério de prioridade definido.",
  },
  {
    icon: Shuffle,
    title: "Demandas Concorrentes",
    description: "Times competindo pelas mesmas atividades e recursos.",
  },
  {
    icon: HelpCircle,
    title: "Processos Desconhecidos",
    description: "Falta de entendimento dos processos das áreas de negócio.",
  },
  {
    icon: Swords,
    title: "Decisões Sem Direção",
    description: "Discussões frequentes sobre decisões tecnológicas sem alinhamento.",
  },
  {
    icon: Clock,
    title: "Gestão de Tempo",
    description: "Problemas recorrentes com alocação e gestão de tempo.",
  },
  {
    icon: FileQuestion,
    title: "Escopos Indefinidos",
    description: "Projetos iniciados sem escopo bem definido.",
  },
]

export function Problems() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-ultra-secondary bg-ultra-light rounded-full mb-4">
            O Cenário em 2024
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight">
            Os Desafios que Enfrentávamos
          </h2>
          <p className="mt-4 text-ultra-text-light text-lg">
            A área de TI operava com desafios organizacionais e operacionais que
            limitavam a eficiência e a integração com o negócio.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {problems.map((problem) => (
            <Card
              key={problem.title}
              className="border-ultra-border bg-white hover:shadow-lg hover:border-red-200 transition-all duration-300 group"
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                  <problem.icon className="size-6 text-red-500" />
                </div>
                <h3 className="font-semibold text-ultra-text mb-2">
                  {problem.title}
                </h3>
                <p className="text-sm text-ultra-text-light leading-relaxed">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
