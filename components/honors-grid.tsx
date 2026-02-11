"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"
import { FaTimes } from "react-icons/fa"

export default function HonorsGrid() {
  const { t, language } = useLanguage()
  const [selectedHonor, setSelectedHonor] = useState<any>(null)
  const [honors, setHonors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/honors')
      .then(r => r.json())
      .then(d => {
        if (d.success) setHonors(d.data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="text-center py-20">Loading...</div>

  return (
    <section className="container mx-auto px-4 py-12">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-4xl font-bold mb-8 text-center">
          {language === 'hi' ? 'साहित्यिक सम्मान एवं उपलब्धियाँ' : 'Literary Honors & Achievements'}
        </h1>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {honors.map((honor, index) => (
          <motion.div
            key={honor.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-card rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow group cursor-pointer"
          >
            {/* Image */}
            <div className="aspect-video relative overflow-hidden">
              <img
                src={honor.image_url || "/placeholder.svg"}
                alt={language === 'hi' ? honor.title_hi : honor.title_en}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-bold text-2xl mb-3">
                {language === 'hi' ? honor.title_hi : honor.title_en}
              </h3>
              <p className="text-gray-700 mb-4 line-clamp-2">
                {language === 'hi' ? honor.desc_hi : honor.desc_en}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-button font-semibold">{honor.date}</span>
                <button
                  onClick={() => setSelectedHonor(honor)}
                  className="text-button font-bold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  {t.common.readMore}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        {selectedHonor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedHonor(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-2xl h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Image Side (Top) */}
              <div className="w-full h-64 md:h-72 relative bg-gray-200 shrink-0">
                <img
                  src={selectedHonor.image_url}
                  alt={language === 'hi' ? selectedHonor.title_hi : selectedHonor.title_en}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                <button
                  onClick={() => setSelectedHonor(null)}
                  className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors z-10"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              {/* Text Side (Bottom) - Scrollable */}
              <div className="w-full p-6 md:p-8 flex flex-col relative bg-[#FFFDF9] flex-1 overflow-hidden">
                <div className="mb-4">
                  <span className="text-button font-bold text-sm tracking-wide uppercase">{selectedHonor.date}</span>
                  <h2 className="text-2xl md:text-3xl font-bold mt-2 text-gray-900">
                    {language === 'hi' ? selectedHonor.title_hi : selectedHonor.title_en}
                  </h2>
                </div>

                <div className="prose prose-lg text-gray-700 overflow-y-auto pr-2 custom-scrollbar flex-1">
                  <p className="leading-relaxed">
                    {language === 'hi'
                      ? (selectedHonor.long_desc_hi || selectedHonor.desc_hi)
                      : (selectedHonor.long_desc_en || selectedHonor.desc_en)
                    }
                  </p>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
