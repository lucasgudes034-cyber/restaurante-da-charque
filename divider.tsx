import Image from "next/image"

export function Divider() {
  return (
    <section className="relative h-[40vh] overflow-hidden md:h-[50vh]">
      <Image
        src="/images/prato-3.jpg"
        alt="Carnes na brasa"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2C1A12]/70" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <blockquote className="max-w-2xl font-serif text-2xl font-normal italic leading-relaxed text-primary-foreground md:text-3xl">
          {'"Cada prato e preparado com o tempero da familia e o carinho de quem ama o que faz."'}
        </blockquote>
        <div className="mt-6 h-px w-16 bg-secondary/60" />
        <p className="mt-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
          Familia Aluizio
        </p>
      </div>
    </section>
  )
}
