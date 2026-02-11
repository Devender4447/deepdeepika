"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FaPlus, FaEdit, FaTrash, FaTrophy } from "react-icons/fa"
import toast from "react-hot-toast"

export default function HonorsManagement() {
    const [honors, setHonors] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch("/api/honors").then(r => r.json()).then(d => { if (d.success) setHonors(d.data); setLoading(false) })
    }, [])

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this honor?")) return
        try {
            const r = await fetch(`/api/honors/${id}`, { method: "DELETE" })
            const d = await r.json()
            if (d.success) { toast.success("Deleted"); fetch("/api/honors").then(r => r.json()).then(d => { if (d.success) setHonors(d.data) }) }
        } catch (e) { toast.error("Error") }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div><h1 className="text-3xl font-bold">Honors Management</h1></div>
                <Link href="/admin/honors/new"><button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"><FaPlus /> Add Honor</button></Link>
            </div>
            {honors.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border p-12 text-center"><FaTrophy className="text-6xl text-gray-300 mx-auto mb-4" /><h3 className="text-xl font-semibold mb-2">No honors yet</h3><Link href="/admin/honors/new"><button className="bg-orange-500 text-white px-6 py-3 rounded-lg">Add First Honor</button></Link></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {honors.map((honor) => (
                        <div key={honor.id} className="bg-white rounded-xl shadow-sm border p-6">
                            {honor.image_url && <img src={honor.image_url} alt={honor.title_hi} className="w-full h-40 object-cover rounded-lg mb-4" />}
                            <h3 className="font-bold text-lg mb-1">{honor.title_hi}</h3>
                            <p className="text-sm text-gray-600 mb-2">{honor.date}</p>
                            <div className="flex gap-2 mt-4">
                                <Link href={`/admin/honors/${honor.id}/edit`} className="flex-1"><button className="w-full flex items-center justify-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg"><FaEdit /> Edit</button></Link>
                                <button onClick={() => handleDelete(honor.id)} className="p-2 bg-red-500 text-white rounded-lg"><FaTrash /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
