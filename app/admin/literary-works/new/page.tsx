"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function NewLiteraryWork() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [categories, setCategories] = useState<any[]>([])
    const [formData, setFormData] = useState({
        title: "", content: "", category: "", language: "hi", author: ""
    })

    useEffect(() => {
        fetch("/api/categories").then(r => r.json()).then(d => { if (d.success) setCategories(d.data) })
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const r = await fetch("/api/literary-works", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) })
            const d = await r.json()
            if (d.success) { toast.success("Work added!"); router.push("/admin/literary-works") }
            else toast.error(d.error || "Failed")
        } catch (e) { toast.error("Error") }
        finally { setLoading(false) }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4"><Link href="/admin/literary-works"><button className="p-2 hover:bg-gray-100 rounded-lg"><FaArrowLeft className="text-xl" /></button></Link><h1 className="text-3xl font-bold">Add Literary Work</h1></div>
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-8 space-y-6">
                <div><label className="block text-sm font-semibold mb-2">Title *</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-2">Category *</label><select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none"><option value="">Select Category</option>{categories.map(c => <option key={c.slug} value={c.slug}>{c.name_hi} - {c.name_en}</option>)}</select></div>
                <div><label className="block text-sm font-semibold mb-2">Language *</label><select value={formData.language} onChange={(e) => setFormData({ ...formData, language: e.target.value })} required className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none"><option value="hi">Hindi</option><option value="en">English</option></select></div>
                <div><label className="block text-sm font-semibold mb-2">Content *</label><textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} required rows={10} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none font-hindi" placeholder="Write your literary work here..." /></div>
                <div><label className="block text-sm font-semibold mb-2">Author</label><input type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })} className="w-full px-4 py-3 rounded-lg border focus:border-orange-500 outline-none" /></div>
                <div className="flex gap-4"><button type="submit" disabled={loading} className="flex items-center gap-2 bg-orange-500 text-white px-8 py-3 rounded-lg disabled:opacity-50"><FaSave />{loading ? "Saving..." : "Save"}</button><Link href="/admin/literary-works"><button type="button" className="px-8 py-3 border rounded-lg">Cancel</button></Link></div>
            </form>
        </div>
    )
}
