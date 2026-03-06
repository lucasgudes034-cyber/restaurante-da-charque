import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Divider } from "@/components/divider"
import { Menu } from "@/components/menu"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Divider />
      <Menu />
      <Footer />
    </main>
  )
}
