import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Problems } from "@/components/Problems"
import { Transformation } from "@/components/Transformation"
import { HowItWorks } from "@/components/HowItWorks"
import { Benefits } from "@/components/Benefits"
import { News } from "@/components/News"
import { NewIT } from "@/components/NewIT"
import { Future } from "@/components/Future"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {/* Spacer for fixed header */}
      <div className="h-16" />
      <main>
        <Hero />
        <div id="desafios">
          <Problems />
        </div>
        <Transformation />
        <div id="como-funciona">
          <HowItWorks />
        </div>
        <div id="beneficios">
          <Benefits />
        </div>
        <News />
        <div id="nova-ti">
          <NewIT />
        </div>
        <Future />
      </main>
      <Footer />
    </div>
  )
}

export default App
