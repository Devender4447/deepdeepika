"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function EditLiteraryWork() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [categories, setCategories] = useState<any[]>([])
    const [formData, setFormData] = useState({
        title: "", content: "", category: "", language: "hi", author: ""
    })

    useEffect(() => {
        Promise.all([
            fetch(`/api/literary-works/${id}`).then(r => r.json()),
            fetch("/api/categories").then(r => r.json())
        ]).then(([w, c]) => {
            if (w.success) {
                setFormData({
                    title: w.data.title || "", content: w.data.content || "",
                    category: w.data.category || "", language: w.data.language || "hi",
                    author: w.data.author || ""
                })
            } else { toast.error("Not found"); router.push("/admin/literary-works") }
            if (c.success) setCategories(c.data)
            setLoading(false)
        })
    }, [id])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const r = await fetch(`/api/literary-works/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const d = await r.json()
            if (d.success) { toast.success("Updated!"); router.push("/admin/literary-works") }
            else toast.error(d.error || "Failed")
        } catch (e) { toast.error("Error") }
        finally { setSaving(false) }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4"><Link href="/admin/literary-works"><button className="p-2 hover:bg-gray-100 rounded-lg"><FaArrowLeft className="text-xl" /></button></Link><h1 className="text-3xl font-bold">Edit Literary Work</h1></div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
                <div><label className="block text-sm font-semibold mb-2">Title *</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Category *</label><select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none"><option value="">Select Category</option>{categories.map(c => <option key={c.slug} value={c.slug}>{c.name_hi} - {c.name_en}</option>)}</select></div>
                <div><label className="block text-sm font-semibold mb-2">Language *</label><select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none"><option value="hi">Hindi</option><option value="en">English</option></select></div>
                <div><label className="block text-sm font-semibold mb-2">Content *</label><textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required rows={10} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none font-hindi" /></div>
                <div><label className="block text-sm font-semibold mb-2">Author</label><input type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div className="flex gap-4"><button type="submit" disabled={saving} className="flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-lg disabled:opacity-50"><FaSave />{saving ? "Saving..." : "Update"}</button><Link href="/admin/literary-works"><button type="button" className="px-8 py-3 border rounded-lg">Cancel</button></Link></div>
            </form>
        </div>
    )
}
