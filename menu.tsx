"use client"

import { useState } from "react"
import { Flame, UtensilsCrossed, Beef, Package } from "lucide-react"

type Category = "feijao" | "carnes" | "brasa" | "marmitex"

const categories: {
  id: Category
  label: string
  icon: typeof Flame
  items: { name: string; price?: string; description?: string }[]
  note?: string
}[] = [
  {
    id: "feijao",
    label: "Feijao",
    icon: UtensilsCrossed,
    items: [
      { name: "Preto" },
      { name: "Mulato" },
      { name: "Arrumadinho" },
      { name: "Fava" },
    ],
  },
  {
    id: "carnes",
    label: "Carnes",
    icon: Beef,
    items: [
      { name: "Boi ao Molho" },
      { name: "Frango ao Molho" },
      { name: "Strogonoff de Frango" },
      { name: "Isca de Frango" },
      { name: "Peixe Frito" },
      { name: "Peixe Empanado" },
      { name: "Figado Acebolado" },
    ],
  },
  {
    id: "brasa",
    label: "Na Brasa",
    icon: Flame,
    items: [
      { name: "Cupim" },
      { name: "Costela" },
      { name: "Charque" },
      { name: "Alcatra" },
      { name: "Carne de Sol" },
      { name: "Frango (Coxa e Sobrecoxa)" },
      { name: "Toscana" },
    ],
  },
  {
    id: "marmitex",
    label: "Marmitex",
    icon: Package,
    items: [
      {
        name: "Opcao 1",
        price: "R$ 20,00",
        description:
          "Feijao, arroz, macarrao, duas opcoes de carne, vinagrete e farinha",
      },
      {
        name: "Opcao 2",
        price: "R$ 25,00",
        description:
          "Feijao, arroz, macarrao, duas opcoes de carne, vinagrete, pure, fritas e farinha",
      },
    ],
    note: "Marmitas com Alcatra e Carne de Sol: R$ 27,00",
  },
]

export function Menu() {
  const [active, setActive] = useState<Category>("feijao")

  const activeCategory = categories.find((c) => c.id === active)

  return (
    <section id="cardapio" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-card" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-secondary">
            Sabores do Sertao
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Nosso Cardapio</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-secondary/60" />
        </div>

        {/* Category tabs */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Menu items */}
        <div className="mt-12 mx-auto max-w-2xl">
          {activeCategory && (
            <div className="animate-in fade-in duration-500">
              {/* Category title */}
              <div className="mb-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-border" />
                <h3 className="font-serif text-2xl font-bold text-foreground">
                  {activeCategory.label}
                </h3>
                <div className="h-px flex-1 bg-border" />
              </div>

              {/* Items */}
              <div className="space-y-4">
                {activeCategory.items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-start justify-between rounded-xl border border-border/50 bg-background p-5 transition-all duration-300 hover:border-secondary/30 hover:shadow-md"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        <h4 className="font-semibold text-foreground">
                          {item.name}
                        </h4>
                      </div>
                      {item.description && (
                        <p className="mt-2 pl-[1.125rem] text-sm font-light text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                    </div>
                    {item.price && (
                      <span className="ml-4 whitespace-nowrap font-serif text-lg font-bold text-primary">
                        {item.price}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Note */}
              {activeCategory.note && (
                <div className="mt-6 rounded-xl border border-secondary/30 bg-secondary/10 p-4 text-center text-sm font-medium text-foreground">
                  {activeCategory.note}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
