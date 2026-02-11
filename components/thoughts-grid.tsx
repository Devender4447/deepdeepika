"use client"

import { useEffect, useState } from "react"
import LiteraryWorkCard from "./literary-work-card"

interface Thought {
    id: number
    title: string
    content: string
    author: string
    language: string
    created_at: string
}

export default function ThoughtGrid() {
    const [works, setWorks] = useState<Thought[]>([])
    const [loading, setLoading] = useState(true)
    const [visibleCount, setVisibleCount] = useState(12)

    useEffect(() => {
        fetchWorks()
    }, [])

    const fetchWorks = async () => {
        try {
            const response = await fetch("/api/thoughts?limit=100")
            const data = await response.json()
            if (data.success) {
                setWorks(data.data || [])
            }
            setLoading(false)
        } catch (error) {
            console.error("Failed to fetch thoughts:", error)
            setLoading(false)
        }
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('hi-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        )
    }

    if (works.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="text-6xl mb-4">💭</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">कोई अनमोल विचार उपलब्ध नहीं है</h3>
                <p className="text-gray-600">
                    अभी तक कोई विचार नहीं जोड़ा गया है। कृपया एडमिन पैनल से विचार जोड़ें।
                </p>
            </div>
        )
    }

    const visibleWorks = works.slice(0, visibleCount)
    const hasMore = visibleCount < works.length

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {visibleWorks.map((work, index) => (
                    <LiteraryWorkCard
                        key={work.id}
                        title={work.title}
                        date={formatDate(work.created_at)}
                        category="vichar"
                        index={index}
                    />
                ))}
            </div>

            {hasMore && (
                <div className="flex justify-center mt-12">
                    <button
                        onClick={() => setVisibleCount(prev => prev + 12)}
                        className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-colors font-semibold"
                    >
                        और देखें
                    </button>
                </div>
            )}
        </>
    )
}
