"use client"

import { useState, useEffect } from "react"
import { useLanguage } from "@/context/LanguageContext"
import { motion } from "framer-motion"
import { FaArrowRight } from "react-icons/fa"

export default function BooksGrid() {
  const { t } = useLanguage()
  const [books, setBooks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/books')
      .then(r => r.json())
      .then(d => {
        if (d.success) setBooks(d.data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="text-center py-20">Loading...</div>

  return (
    <section className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white rounded-3xl overflow-hidden shadow-lg mb-12"
      >
        <div className="grid md:grid-cols-2 items-center">
          <div className="p-8 md:p-12 text-center md:text-left z-10">
            <motion.h2 className="text-[#D4470A] pl-30 text-3xl md:text-5xl font-bold mb-2">
              {t.booksPage.promoTitle}
            </motion.h2>
            <motion.h1 className="text-[#D4470A] pl-30 text-5xl md:text-7xl font-extrabold mb-8">
              {t.booksPage.promoSubtitle}
            </motion.h1>
          </div>
          <div className="relative h-64 md:h-96 flex items-center justify-center p-6">
            <motion.img src="/Image/book4.png" alt="Books" className="w-auto h-full object-contain drop-shadow-2xl z-10" />
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {books.map((book, index) => (
          <motion.div
            key={book.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-[#F9E8C9] rounded-3xl overflow-hidden shadow-lg p-6 md:p-8 flex flex-col-reverse md:flex-row gap-6"
          >
            <div className="flex-1 flex flex-col justify-center space-y-4">
              <h3 className="text-xl md:text-3xl font-bold text-black border-b-2 border-black/10 pb-2">
                {book.title_hi}
              </h3>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium opacity-90 line-clamp-4">
                {book.description_hi}
              </p>
              {book.buy_link && (
                <a href={book.buy_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#D4470A] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#b03a07] transition-colors shadow-md">
                  {t.booksPage.buyButton}
                  <FaArrowRight />
                </a>
              )}
            </div>
            <div className="w-full md:w-2/5 flex items-center justify-center">
              <img src={book.image_url} alt={book.title_hi} className="w-full h-auto object-contain rounded-lg shadow-2xl max-h-64 md:max-h-80" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
