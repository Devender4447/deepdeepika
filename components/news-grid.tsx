"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"
import { FaTimes } from "react-icons/fa"

export default function NewsGrid() {
  const { t, language } = useLanguage()
  const [selectedNews, setSelectedNews] = useState<any>(null)
  const [newsItems, setNewsItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/news')
      .then(r => r.json())
      .then(d => {
        if (d.success) setNewsItems(d.data.items || d.data || [])
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="text-center py-20">Loading...</div>

  return (
    <section className="container mx-auto px-4 py-12 relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {newsItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group cursor-pointer border-4 border-card"
          >
            {/* Newspaper Image */}
            <div className="aspect-[4/3] bg-gray-100 relative overflow-hidden">
              <img
                src={item.image_url || "/card-image/card1.png"}
                alt="Newspaper clipping"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="bg-card p-4">
              <div className="text-xs text-gray-600 mb-2">{item.newspaper}</div>
              <h3 className="font-bold text-lg mb-2">
                {language === 'hi' ? item.title_hi : item.title_en}
              </h3>

              <div className="flex items-center justify-between">
                <span className="text-xs text-button font-semibold">{item.date}</span>
                <button
                  onClick={() => setSelectedNews(item)}
                  className="text-button font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  {t.newsPage.readMore}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Content Side (Left) */}
              <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col relative bg-[#FFFDF9] order-2 md:order-1">
                <div className="mb-6">
                  <span className="text-button font-bold text-sm tracking-wide uppercase">{selectedNews.newspaper}</span>
                  <h2 className="text-3xl font-bold mt-2 text-gray-900">
                    {language === 'hi' ? selectedNews.title_hi : selectedNews.title_en}
                  </h2>
                  <p className="text-gray-500 text-sm mt-2">{selectedNews.date}</p>
                </div>

                <div className="prose prose-lg text-gray-700 overflow-y-auto pr-4 custom-scrollbar flex-1">
                  <p className="leading-relaxed">
                    {language === 'hi' ? selectedNews.description_hi : selectedNews.description_en}
                  </p>
                </div>
              </div>

              {/* Image Side (Right) */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-gray-200 order-1 md:order-2 shrink-0">
                <img
                  src={selectedNews.image_url}
                  alt={language === 'hi' ? selectedNews.title_hi : selectedNews.title_en}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-gradient-to-l" />

                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors z-10"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
