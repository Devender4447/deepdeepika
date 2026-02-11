"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa"
import toast from "react-hot-toast"

export default function PoemsManagement() {
    const [items, setItems] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchItems()
    }, [])

    const fetchItems = async () => {
        try {
            const res = await fetch("/api/poems?limit=100")
            const data = await res.json()
            if (data.success) setItems(data.data || [])
            setLoading(false)
        } catch (e) {
            setLoading(false)
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Delete this poem?")) return
        try {
            const res = await fetch(`/api/poems/${id}`, { method: "DELETE" })
            if ((await res.json()).success) {
                toast.success("Deleted successfully")
                fetchItems()
            }
        } catch (e) {
            toast.error("Error deleting")
        }
    }

    if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">कविताएँ (Poems)</h1>
                <Link href="/admin/poems/new">
                    <button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600">
                        <FaPlus /> Add Poem
                    </button>
                </Link>
            </div>

            {items.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
                    <h3 className="text-xl font-semibold mb-2">No poems yet</h3>
                    <Link href="/admin/poems/new">
                        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg mt-4">Add First Poem</button>
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Title</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Author</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase">Language</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {items.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4"><div className="font-medium">{item.title}</div></td>
                                    <td className="px-6 py-4">{item.author}</td>
                                    <td className="px-6 py-4">{item.language === 'hi' ? 'Hindi' : 'English'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/admin/poems/${item.id}/edit`}>
                                                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button>
                                            </Link>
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
