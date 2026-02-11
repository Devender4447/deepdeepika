"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { FaPlus, FaEdit, FaTrash, FaNewspaper } from "react-icons/fa"
import toast from "react-hot-toast"

export default function NewsManagement() {
    const [news, setNews] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchNews()
    }, [])

    const fetchNews = async () => {
        try {
            const response = await fetch("/api/news?limit=100")
            const data = await response.json()
            if (data.success) {
                setNews(data.data.items || data.data || [])
            }
            setLoading(false)
        } catch (error) {
            toast.error("Failed to fetch news")
            setLoading(false)
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this news item?")) return

        try {
            const response = await fetch(`/api/news/${id}`, { method: "DELETE" })
            const data = await response.json()

            if (data.success) {
                toast.success("News deleted successfully")
                fetchNews()
            } else {
                toast.error("Failed to delete news")
            }
        } catch (error) {
            toast.error("An error occurred")
        }
    }

    if (loading) {
        return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">News Management</h1>
                    <p className="text-gray-600 mt-2">Manage news and publications</p>
                </div>
                <Link href="/admin/news/new">
                    <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-colors">
                        <FaPlus /> Add News
                    </button>
                </Link>
            </div>

            {news.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <FaNewspaper className="text-6xl text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No news yet</h3>
                    <Link href="/admin/news/new"><button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-colors">Add First News</button></Link>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Newspaper</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {news.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4"><div className="font-medium text-gray-900">{item.title_hi}</div><div className="text-sm text-gray-600">{item.title_en}</div></td>
                                    <td className="px-6 py-4 text-gray-700">{item.newspaper}</td>
                                    <td className="px-6 py-4 text-gray-700">{item.date}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/admin/news/${item.id}/edit`}><button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button></Link>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}
