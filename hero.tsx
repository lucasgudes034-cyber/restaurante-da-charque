import Image from "next/image"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="Prato de charque tradicional"
        fill
        className="object-cover"
        priority
        quality={90}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#2C1A12]/65" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        {/* Small tagline */}
        <span className="mb-6 inline-block rounded-full border border-secondary/40 px-5 py-2 text-xs font-medium uppercase tracking-[0.25em] text-secondary">
          Condado, Pernambuco
        </span>

        <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-primary-foreground md:text-7xl lg:text-8xl">
          <span className="text-balance">
            {"Aluizio"}
          </span>
        </h1>

        <p className="mt-2 font-serif text-lg font-normal italic text-secondary md:text-2xl">
          Restaurante da Charque
        </p>

        <div className="mt-8 h-px w-24 bg-secondary/50" />

        <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-primary-foreground/80 md:text-lg">
          A parada obrigatoria para quem busca o verdadeiro sabor de
          Pernambuco. Sabor ancestral, tempero de familia e a melhor charque da
          regiao.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#cardapio"
            className="rounded-full bg-secondary px-8 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:bg-secondary/90 hover:shadow-lg"
          >
            Ver Cardapio
          </a>
          <a
            href="https://wa.me/5581993049735"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-primary-foreground/30 px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:border-secondary hover:text-secondary"
          >
            Fazer Pedido
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="h-10 w-6 rounded-full border-2 border-primary-foreground/30 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-secondary" />
        </div>
      </div>
    </section>
  )
}
