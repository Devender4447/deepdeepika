"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"
import LiteraryWorkCard from "./literary-work-card"

interface LiteraryWork {
    id: number
    title: string
    content: string
    category: string
    created_at: string
    author: string
}

export default function PoemGrid() {
    const { language } = useLanguage()
    const [works, setWorks] = useState<LiteraryWork[]>([])
    const [loading, setLoading] = useState(true)
    const [visibleCount, setVisibleCount] = useState(10)

    useEffect(() => {
        fetchWorks()
    }, [])

    const fetchWorks = async () => {
        try {
            const response = await fetch('/api/poems?limit=100')
            const data = await response.json()
            if (data.success) {
                setWorks(data.data || [])
            }
            setLoading(false)
        } catch (error) {
            console.error('Error fetching poems:', error)
            setLoading(false)
        }
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        const hindiMonths = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर']

        const day = date.getDate()
        const month = language === 'hi' ? hindiMonths[date.getMonth()] : months[date.getMonth()]
        const year = date.getFullYear()

        return `${day} ${month} ${year}`
    }

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 10)
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-button"></div>
            </div>
        )
    }

    if (works.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="text-center max-w-md">
                    <svg className="w-24 h-24 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <h3 className="text-xl font-bold text-gray-700 mb-2">कोई कविता उपलब्ध नहीं है</h3>
                    <p className="text-gray-600">
                        अभी तक कोई कविता नहीं जोड़ी गई है। कृपया एडमिन पैनल से कविताएँ जोड़ें।
                    </p>
                </div>
            </div>
        )
    }

    const visibleWorks = works.slice(0, visibleCount)
    const hasMore = visibleCount < works.length

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {visibleWorks.map((work, index) => (
                    <LiteraryWorkCard
                        key={work.id}
                        title={work.title}
                        date={formatDate(work.created_at)}
                        category="kavita"
                        index={index}
                        onClick={() => {
                            console.log('Clicked:', work.title)
                        }}
                    />
                ))}
            </div>

            {hasMore && (
                <motion.div
                    className="flex justify-center mt-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <button
                        onClick={handleLoadMore}
                        className="bg-white rounded-full px-8 py-3 shadow-md hover:shadow-lg transition-shadow flex items-center gap-2 font-semibold text-gray-800 border border-gray-200"
                    >
                        {language === 'hi' ? 'अन्य कवितायें पढ़ें...' : 'Load more...'}
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </motion.div>
            )}
        </>
    )
}
