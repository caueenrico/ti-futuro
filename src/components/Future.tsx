import { Sparkles } from "lucide-react"

export function Future() {
  return (
    <section className="relative py-24 md:py-32 bg-ultra-primary overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center text-white">
        <Sparkles className="size-10 text-ultra-highlight mx-auto mb-6" />

        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight mb-6">
          &ldquo;Quando sistemas conversam entre si,{" "}
          <span className="text-ultra-highlight">a operação flui sozinha.</span>
          &rdquo;
        </h2>

        <p className="text-white/60 text-lg max-w-xl mx-auto">
          O futuro da logística não é sobre mais tecnologia. É sobre tecnologia
          que trabalha de forma invisível para que a operação nunca pare.
        </p>

        <div className="mt-12 w-24 h-0.5 bg-ultra-highlight/40 mx-auto" />
      </div>
    </section>
  )
}
