"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/Hero/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />

      {/* Content Container */}
      <div className="container mx-auto px-4 py-12 relative z-20 h-full flex flex-col justify-between">

        {/* Top Right Card (mimicking the "New Book Release" top card in image) */}
        <div className="flex justify-end pb-14 opacity-50">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-[#F9CA8E] rounded-2xl p-6 shadow-lg max-w-sm text-black"
          >
            <div className="text-sm font-semibold mb-2 text-[#D4470A]">{t.hero.updateTitle}</div>
            <h2 className="text-2xl font-bold mb-3">{t.hero.bookRelease}</h2>
            <p className="mb-4 text-gray-800 text-sm">
              {t.hero.bookDesc}
            </p>
            <button className="text-[#D4470A] font-semibold flex items-center gap-2 hover:gap-3 transition-all text-sm">
              {t.hero.readMore}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Center Text (Product Video Section placeholder) */}
        {/* <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center justify-center text-center text-white my-auto"
        >
          <div className="w-16 h-16 border-2 border-white/50 rounded-lg flex items-center justify-center mb-4">
             <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
             </svg>
          </div>
          <h1 className="text-4xl md:text-6xl font-light italic tracking-wide text-white/90">
            {t.hero.productVideo}
          </h1>
        </motion.div> */}

        {/* Bottom Left Card */}
        <div className="flex justify-start opacity-50 pb-12 ">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-[#F9CA8E] rounded-2xl p-6 shadow-lg max-w-sm text-black"
          >
            <div className="text-sm font-semibold mb-2 text-[#D4470A]">{t.hero.updateTitle}</div>
            <h2 className="text-2xl font-bold mb-3">{t.hero.bookRelease}</h2>
            <p className="mb-4 text-gray-800 text-sm">
              {t.hero.bookDesc}
            </p>
            <button className="text-[#D4470A] font-semibold flex items-center gap-2 hover:gap-3 transition-all text-sm">
              {t.hero.readMore}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
