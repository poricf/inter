import Navbar from "@/components/navbar"
import HeroGeometric from "@/components/kokonutui/hero-geometric"
import Features from "@/components/mindora/features"
import Products from "@/components/mindora/products"
import Privacy from "@/components/mindora/privacy"
import CTA from "@/components/mindora/cta"
import Footer from "@/components/mindora/footer"

export default function Home() {
  return (
    <main className="bg-[#030303]">
      <Navbar />

      <div className="pt-16 md:pt-20">
        <HeroGeometric badge="Mindora" title1="Your Mind," title2="Your Privacy" />
      </div>

      <Products />
      <Features />
      <Privacy />
      <CTA />
      <Footer />
    </main>
  )
}
