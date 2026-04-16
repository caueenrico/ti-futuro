export function Footer() {
  return (
    <footer className="bg-ultra-primary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Logo placeholder */}
            <div className="w-8 h-8 rounded-md bg-ultra-highlight flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
            <span className="text-white font-semibold">
              Ultracargo — Operação Inteligente
            </span>
          </div>
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} Ultracargo. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
