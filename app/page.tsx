import Header from "@/components/header"
import Hero from "@/components/hero"
import CategoryGrid from "@/components/category-grid"
import AboutSection from "@/components/about-section"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <CategoryGrid />
      <AboutSection />
    </div>
  )
}
