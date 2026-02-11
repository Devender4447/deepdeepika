"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function NewNews() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title_hi: "", title_en: "", description_hi: "", description_en: "",
        newspaper: "", date: "", image_url: ""
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await fetch("/api/news", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })
            const data = await response.json()
            if (data.success) {
                toast.success("News added successfully!")
                router.push("/admin/news")
            } else {
                toast.error(data.error || "Failed to add news")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/news"><button className="p-2 hover:bg-gray-100 rounded-lg"><FaArrowLeft className="text-xl text-gray-600" /></button></Link>
                <div><h1 className="text-3xl font-bold text-gray-900">Add News</h1></div>
            </div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Title (Hindi) *</label><input type="text" value={formData.title_hi} onChange={(e) => setFormData({ ...formData, title_hi: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Title (English) *</label><input type="text" value={formData.title_en} onChange={(e) => setFormData({ ...formData, title_en: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Description (Hindi) *</label><textarea value={formData.description_hi} onChange={(e) => setFormData({ ...formData, description_hi: e.target.value })} required rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Description (English) *</label><textarea value={formData.description_en} onChange={(e) => setFormData({ ...formData, description_en: e.target.value })} required rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Newspaper Name *</label><input type="text" value={formData.newspaper} onChange={(e) => setFormData({ ...formData, newspaper: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Date *</label><input type="text" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" placeholder="25 अप्रेल 2025" /></div>
                <div><label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label><input type="text" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none" /></div>
                <div className="flex gap-4 pt-4">
                    <button type="submit" disabled={loading} className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg disabled:opacity-50"><FaSave />{loading ? "Saving..." : "Save News"}</button>
                    <Link href="/admin/news"><button type="button" className="px-8 py-3 border text-gray-700 rounded-lg hover:bg-gray-50">Cancel</button></Link>
                </div>
            </form>
        </div>
    )
}
