import Header from "@/components/header"
import HonorsGrid from "@/components/honors-grid"

export default function SammanPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="samman" />
      <main className="container mx-auto px-4 py-12">
        <HonorsGrid />
      </main>
    </div>
  )
}
