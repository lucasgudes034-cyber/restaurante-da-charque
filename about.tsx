"use client"

import Image from "next/image"
import { useState } from "react"

const pratos = [
  {
    src: "/images/prato-1.jpg",
    alt: "Arrumadinho de Charque",
    title: "Arrumadinho",
  },
  {
    src: "/images/prato-2.jpg",
    alt: "Escondidinho de Charque",
    title: "Escondidinho",
  },
  {
    src: "/images/prato-3.jpg",
    alt: "Carnes na Brasa",
    title: "Na Brasa",
  },
  {
    src: "/images/prato-4.jpg",
    alt: "Cuscuz com Charque",
    title: "Cuscuz",
  },
]

export function About() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="sobre" className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle decorative element */}
      <div className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-secondary">
            Nossa Essencia
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Tradicao e Sabor Autentico</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-secondary/60" />
        </div>

        {/* Story section */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            <p className="text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              O <strong className="font-semibold text-foreground">Aluizio - Restaurante da Charque</strong> nao
              e apenas um lugar para comer; e um mergulho na cultura
              gastronomica pernambucana. Situado em Condado, Pernambuco, nos
              tornamos um patrimonio da cidade, um ponto de encontro para quem
              valoriza a culinaria nordestina raiz.
            </p>
            <p className="text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              Nossa historia e tecida com o cuidado no preparo da charque,
              curada artesanalmente para garantir um sabor intenso e
              inigualavel. Nosso cardapio e vasto e autentico, oferecendo desde
              marmitex completos para o dia a dia, ate carnes nobres na brasa.
            </p>
            <p className="text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              Aqui, cada prato e preparado com o tempero da familia e o carinho
              de quem ama o que faz. Venha provar a nossa charque, o
              escondidinho, o arrumadinho ou as nossas carnes na brasa.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { number: "20+", label: "Anos de tradicao" },
                { number: "30+", label: "Pratos no cardapio" },
                { number: "1000+", label: "Clientes por semana" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <span className="font-serif text-3xl font-bold text-primary">
                    {stat.number}
                  </span>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image gallery */}
          <div className="grid grid-cols-2 gap-4">
            {pratos.map((prato, index) => (
              <div
                key={prato.title}
                className={`group relative overflow-hidden rounded-2xl ${
                  index === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Image
                  src={prato.src}
                  alt={prato.alt}
                  fill
                  className={`object-cover transition-all duration-700 ${
                    hoveredIndex === index ? "scale-110" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A12]/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-4 transition-transform duration-500 group-hover:translate-y-0">
                  <span className="text-sm font-medium text-primary-foreground">
                    {prato.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
