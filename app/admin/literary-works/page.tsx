"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FaPlus, FaEdit, FaTrash, FaPenNib } from "react-icons/fa"
import toast from "react-hot-toast"

export default function LiteraryWorksManagement() {
    const [works, setWorks] = useState<any[]>([])
    const [categories, setCategories] = useState<any[]>([])
    const [filter, setFilter] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([
            fetch("/api/literary-works?limit=100").then(r => r.json()),
            fetch("/api/categories").then(r => r.json())
        ]).then(([w, c]) => {
            if (w.success) setWorks(w.data.items || w.data || [])
            if (c.success) setCategories(c.data)
            setLoading(false)
        })
    }, [])

    const handleDelete = async (id: number) => {
        if (!confirm("Delete?")) return
        try {
            const r = await fetch(`/api/literary-works/${id}`, { method: "DELETE" })
            if ((await r.json()).success) { toast.success("Deleted"); fetch("/api/literary-works?limit=100").then(r => r.json()).then(d => { if (d.success) setWorks(d.data.items || d.data || []) }) }
        } catch (e) { toast.error("Error") }
    }

    const filteredWorks = filter ? works.filter(w => w.category === filter) : works

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div><h1 className="text-3xl font-bold"></h1></div>
                <Link href="/admin/literary-works/new"><button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg"><FaPlus /> Add Work</button></Link>
            </div>
            <div className="flex gap-2">
                <button onClick={() => setFilter("")} className={`px-4 py-2 rounded-lg ${!filter ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}>All</button>
                {categories.map(c => <button key={c.slug} onClick={() => setFilter(c.slug)} className={`px-4 py-2 rounded-lg ${filter === c.slug ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}>{c.name_hi}</button>)}
            </div>
            {filteredWorks.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border p-12 text-center"><FaPenNib className="text-6xl text-gray-300 mx-auto mb-4" /><h3 className="text-xl font-semibold mb-2">No works yet</h3><Link href="/admin/literary-works/new"><button className="bg-orange-500 text-white px-6 py-3 rounded-lg">Add First Work</button></Link></div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b"><tr><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Title</th><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Category</th><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Date</th><th className="px-6 py-3 text-left text-xs font-semibold uppercase">Language</th><th className="px-6 py-3 text-right text-xs font-semibold uppercase">Actions</th></tr></thead>
                        <tbody className="divide-y">
                            {filteredWorks.map((work) => (
                                <tr key={work.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4"><div className="font-medium">{work.title}</div></td>
                                    <td className="px-6 py-4">{categories.find(c => c.slug === work.category)?.name_hi || work.category}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{new Date(work.created_at).toLocaleDateString('hi-IN')}</td>
                                    <td className="px-6 py-4">{work.language === 'hi' ? 'Hindi' : 'English'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/admin/literary-works/${work.id}/edit`}><button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button></Link>
                                            <button onClick={() => handleDelete(work.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button>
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
