"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function NewHonor() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title_hi: "", title_en: "", desc_hi: "", desc_en: "",
        long_desc_hi: "", long_desc_en: "", date: "", image_url: ""
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const r = await fetch("/api/honors", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const d = await r.json()
            if (d.success) { toast.success("Honor added!"); router.push("/admin/honors") }
            else toast.error(d.error || "Failed")
        } catch (e) { toast.error("Error") }
        finally { setLoading(false) }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4"><Link href="/admin/honors"><button className="p-2 hover:bg-gray-100 rounded-lg"><FaArrowLeft className="text-xl" /></button></Link><h1 className="text-3xl font-bold">Add Honor</h1></div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
                <div><label className="block text-sm font-semibold mb-2">Title (Hindi) *</label><input type="text" value={formData.title_hi} onChange={(e) => setFormData({ ...formData, title_hi: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Title (English) *</label><input type="text" value={formData.title_en} onChange={(e) => setFormData({ ...formData, title_en: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Short Description (Hindi) *</label><textarea value={formData.desc_hi} onChange={(e) => setFormData({ ...formData, desc_hi: e.target.value })} required rows={3} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Short Description (English) *</label><textarea value={formData.desc_en} onChange={(e) => setFormData({ ...formData, desc_en: e.target.value })} required rows={3} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Long Description (Hindi)</label><textarea value={formData.long_desc_hi} onChange={(e) => setFormData({ ...formData, long_desc_hi: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Long Description (English)</label><textarea value={formData.long_desc_en} onChange={(e) => setFormData({ ...formData, long_desc_en: e.target.value })} rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Date *</label><input type="text" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" placeholder="25 अप्रेल 2025" /></div>
                <div><label className="block text-sm font-semibold mb-2">Image URL</label><input type="text" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div className="flex gap-4"><button type="submit" disabled={loading} className="flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-lg disabled:opacity-50"><FaSave />{loading ? "Saving..." : "Save"}</button><Link href="/admin/honors"><button type="button" className="px-8 py-3 border rounded-lg">Cancel</button></Link></div>
            </form>
        </div>
    )
}
