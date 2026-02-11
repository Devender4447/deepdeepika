import Header from "@/components/header"
import NewsGrid from "@/components/news-grid"

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="news" />
      <main className="container mx-auto px-4 py-12">
        <NewsGrid />
      </main>
    </div>
  )
}
