import Header from "@/components/header"
import CategoryGrid from "@/components/category-grid"

export default function SahityaRachnaPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="sahitya-rachna" />
      <main className="container mx-auto px-4 py-12">
        <CategoryGrid />
      </main>
    </div>
  )
}
