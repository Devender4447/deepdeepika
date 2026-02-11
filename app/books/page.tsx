import Header from "@/components/header"
import BooksGrid from "@/components/books-grid"

export default function BooksPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="books" />
      <main className="container mx-auto px-4 py-12">
        <BooksGrid />
      </main>
    </div>
  )
}
