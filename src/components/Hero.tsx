import { Bot, ChevronRight, Cpu, Network } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ultra-primary text-white">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating dots */}
        <div className="absolute top-20 left-[10%] w-2 h-2 rounded-full bg-ultra-highlight animate-pulse" />
        <div className="absolute top-40 right-[15%] w-3 h-3 rounded-full bg-ultra-highlight animate-pulse delay-300" />
        <div className="absolute bottom-32 left-[25%] w-2 h-2 rounded-full bg-ultra-highlight animate-pulse delay-700" />
        <div className="absolute top-60 right-[30%] w-2 h-2 rounded-full bg-ultra-highlight animate-pulse delay-500" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-ultra-primary via-ultra-primary/95 to-ultra-secondary/80" />

      <div className="relative max-w-7xl mx-auto px-6 py-28 md:py-40">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-sm mb-8 backdrop-blur-sm">
            <Cpu className="size-4 text-ultra-highlight" />
            <span>Ultracargo 2028 — A TI Autônoma</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            A Nova Era da{" "}
            <span className="text-ultra-highlight">Operação Logística</span>{" "}
            Inteligente
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed">
            Em 2028, agentes de IA coordenam agendamentos, movimentação de cargas
            e gestão de estoque em tempo real.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Button
              className="h-12 px-8 text-base font-semibold bg-ultra-highlight hover:bg-ultra-highlight-dark text-white rounded-lg"
              onClick={() => document.getElementById("transformacao")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Bot className="size-5" />
              Conheça a TI Autônoma
            </Button>
            <Button
              className="h-12 px-8 text-base font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg"
              onClick={() => document.getElementById("como-funciona")?.scrollIntoView({ behavior: "smooth" })}
            >
              Como Funciona
              <ChevronRight className="size-5" />
            </Button>
          </div>

          {/* Floating icons row */}
          <div className="flex items-center gap-8 mt-16 text-white/30">
            <div className="flex flex-col items-center gap-2">
              <Bot className="size-8" />
              <span className="text-xs">Agentes IA</span>
            </div>
            <div className="w-12 h-px bg-white/20" />
            <div className="flex flex-col items-center gap-2">
              <Network className="size-8" />
              <span className="text-xs">APIs em Tempo Real</span>
            </div>
            <div className="w-12 h-px bg-white/20" />
            <div className="flex flex-col items-center gap-2">
              <Cpu className="size-8" />
              <span className="text-xs">Decisões Autônomas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path
            d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
