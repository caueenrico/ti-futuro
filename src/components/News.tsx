import { Newspaper, MapPin, Calendar } from "lucide-react"
import terminalImg from "@/assets/terminalMiritituba.jpg"

export function News() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium text-ultra-secondary bg-ultra-light rounded-full mb-4">
            <Newspaper className="size-4" />
            Destaque
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-ultra-secondary tracking-tight">
            Últimas Novidades
          </h2>
        </div>

        {/* News card */}
        <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-ultra-border overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
          {/* Image */}
          <div className="relative h-64 md:h-96 overflow-hidden">
            <img
              src={terminalImg}
              alt="Terminal 5.0 implantado em Miritituba"
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-ultra-primary/80 via-transparent to-transparent" />
            {/* Badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ultra-highlight text-white text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Novo
            </div>
            {/* Title over image */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Terminal 5.0 Implantado em Miritituba
              </h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-ultra-text-light mb-4">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4 text-ultra-highlight" />
                Miritituba, PA
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4 text-ultra-highlight" />
                2028
              </span>
            </div>
            <p className="text-ultra-text leading-relaxed">
              A Ultracargo concluiu a implantação do Terminal 5.0 em Miritituba,
              o primeiro terminal portuário 100% operado por agentes de IA. O
              novo terminal utiliza robótica avançada, veículos autônomos
              movidos a hidrogênio e um sistema de gestão totalmente
              inteligente, eliminando interfaces tradicionais e garantindo
              operação contínua 24/7 com máxima eficiência logística.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
