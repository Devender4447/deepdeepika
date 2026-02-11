"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { FaBook, FaNewspaper, FaTrophy, FaPenNib, FaPlus } from "react-icons/fa"

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        books: 0,
        news: 0,
        honors: 0,
        literaryWorks: 0,
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const [booksRes, newsRes, honorsRes, worksRes] = await Promise.all([
                fetch("/api/books"),
                fetch("/api/news"),
                fetch("/api/honors"),
                fetch("/api/literary-works"),
            ])

            const [booksData, newsData, honorsData, worksData] = await Promise.all([
                booksRes.json(),
                newsRes.json(),
                honorsRes.json(),
                worksRes.json(),
            ])

            setStats({
                books: booksData.data?.length || 0,
                news: newsData.data?.total || 0,
                honors: honorsData.data?.length || 0,
                literaryWorks: worksData.data?.total || 0,
            })
            setLoading(false)
        } catch (error) {
            console.error("Failed to fetch stats:", error)
            setLoading(false)
        }
    }

    const statCards = [
        {
            label: "Total Books",
            value: stats.books,
            icon: FaBook,
            color: "bg-blue-500",
            link: "/admin/books",
        },
        {
            label: "News Items",
            value: stats.news,
            icon: FaNewspaper,
            color: "bg-green-500",
            link: "/admin/news",
        },
        {
            label: "Honors",
            value: stats.honors,
            icon: FaTrophy,
            color: "bg-yellow-500",
            link: "/admin/honors",
        },
        {
            label: "Literary Works",
            value: stats.literaryWorks,
            icon: FaPenNib,
            color: "bg-purple-500",
            link: "/admin/literary-works",
        },
    ]

    const quickActions = [
        { label: "Add Book", href: "/admin/books/new", icon: FaBook, color: "bg-blue-500" },
        { label: "Add News", href: "/admin/news/new", icon: FaNewspaper, color: "bg-green-500" },
        { label: "Add Honor", href: "/admin/honors/new", icon: FaTrophy, color: "bg-yellow-500" },
        { label: "Add Literary Work", href: "/admin/literary-works/new", icon: FaPenNib, color: "bg-purple-500" },
    ]

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">Welcome to your admin dashboard</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => {
                    const Icon = card.icon
                    return (
                        <motion.div
                            key={card.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={card.link}>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600 font-medium">{card.label}</p>
                                            <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                                        </div>
                                        <div className={`${card.color} p-4 rounded-lg`}>
                                            <Icon className="text-2xl text-white" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    )
                })}
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {quickActions.map((action, index) => {
                        const Icon = action.icon
                        return (
                            <motion.div
                                key={action.label}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 + index * 0.1 }}
                            >
                                <Link href={action.href}>
                                    <div className={`${action.color} text-white rounded-xl p-6 hover:opacity-90 transition-opacity cursor-pointer`}>
                                        <div className="flex items-center gap-3">
                                            <Icon className="text-2xl" />
                                            <span className="font-semibold">{action.label}</span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        )
                    })}
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Getting Started</h2>
                <div className="space-y-3 text-gray-600">
                    <p>✓ Your admin dashboard is ready to use</p>
                    <p>✓ Click on any stat card to view and manage content</p>
                    <p>✓ Use quick actions to add new content quickly</p>
                    <p>✓ All changes will be reflected on the frontend immediately</p>
                </div>
            </div>
        </div>
    )
}
