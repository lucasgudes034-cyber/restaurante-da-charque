import { MapPin, Phone, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2C1A12] text-primary-foreground/70">
      {/* Decorative line */}
      <div className="h-1 w-full bg-secondary" />

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-secondary">
              ALUIZIO
            </h3>
            <p className="mt-1 font-serif text-sm italic text-primary-foreground/50">
              Restaurante da Charque
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed">
              O coracao da charque em Pernambuco. Tradicao que alimenta, sabor
              que conecta.
            </p>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground/90">
              Informacoes
            </h4>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              <p className="text-sm font-light">
                Av. Silvino Rabelo, Prox. ao Big Posto
                <br />
                Condado/PE
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-secondary" />
              <a
                href="tel:+5581993049735"
                className="text-sm font-light transition-colors hover:text-secondary"
              >
                (81) 99304-9735
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-secondary" />
              <p className="text-sm font-light">Todos os dias</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-start gap-4">
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground/90">
              Faca seu pedido
            </h4>
            <p className="text-sm font-light leading-relaxed">
              Ligue ou envie uma mensagem pelo WhatsApp para fazer seu pedido ou
              tirar duvidas.
            </p>
            <a
              href="https://wa.me/5581993049735"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-secondary/90 hover:shadow-lg"
            >
              <Phone className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-xs font-light text-primary-foreground/40">
            {"© 2026 Aluizio Restaurante da Charque. Tradicao que Alimenta."}
          </p>
        </div>
      </div>
    </footer>
  )
}
