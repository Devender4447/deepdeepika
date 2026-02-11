"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function EditNews() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        title_hi: "", title_en: "", description_hi: "", description_en: "",
        newspaper: "", date: "", image_url: ""
    })

    useEffect(() => {
        fetch(`/api/news/${id}`).then(r => r.json()).then(d => {
            if (d.success) {
                setFormData({
                    title_hi: d.data.title_hi || "", title_en: d.data.title_en || "",
                    description_hi: d.data.description_hi || "", description_en: d.data.description_en || "",
                    newspaper: d.data.newspaper || "", date: d.data.date || "", image_url: d.data.image_url || ""
                })
            } else { toast.error("Not found"); router.push("/admin/news") }
            setLoading(false)
        })
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const r = await fetch(`/api/news/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const d = await r.json()
            if (d.success) { toast.success("Updated!"); router.push("/admin/news") }
            else toast.error(d.error || "Failed")
        } catch (e) { toast.error("Error") }
        finally { setSaving(false) }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4"><Link href="/admin/news"><button className="p-2 hover:bg-gray-100 rounded-lg"><FaArrowLeft className="text-xl" /></button></Link><h1 className="text-3xl font-bold">Edit News</h1></div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
                <div><label className="block text-sm font-semibold mb-2">Title (Hindi) *</label><input type="text" value={formData.title_hi} onChange={(e) => setFormData({ ...formData, title_hi: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Title (English) *</label><input type="text" value={formData.title_en} onChange={(e) => setFormData({ ...formData, title_en: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Description (Hindi) *</label><textarea value={formData.description_hi} onChange={(e) => setFormData({ ...formData, description_hi: e.target.value })} required rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Description (English) *</label><textarea value={formData.description_en} onChange={(e) => setFormData({ ...formData, description_en: e.target.value })} required rows={4} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Newspaper Name *</label><input type="text" value={formData.newspaper} onChange={(e) => setFormData({ ...formData, newspaper: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Date *</label><input type="text" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Image URL</label><input type="text" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div className="flex gap-4"><button type="submit" disabled={saving} className="flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-lg disabled:opacity-50"><FaSave />{saving ? "Saving..." : "Update"}</button><Link href="/admin/news"><button type="button" className="px-8 py-3 border rounded-lg">Cancel</button></Link></div>
            </form>
        </div>
    )
}
