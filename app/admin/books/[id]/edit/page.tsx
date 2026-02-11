"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { FaArrowLeft, FaSave } from "react-icons/fa"
import toast from "react-hot-toast"

export default function EditBook() {
    const router = useRouter()
    const params = useParams()
    const id = params.id as string

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState({
        title_hi: "",
        title_en: "",
        description_hi: "",
        description_en: "",
        image_url: "",
        buy_link: "",
    })

    useEffect(() => {
        fetchBook()
    }, [id])

    const fetchBook = async () => {
        try {
            const response = await fetch(`/api/books/${id}`)
            const data = await response.json()

            if (data.success) {
                setFormData({
                    title_hi: data.data.title_hi || "",
                    title_en: data.data.title_en || "",
                    description_hi: data.data.description_hi || "",
                    description_en: data.data.description_en || "",
                    image_url: data.data.image_url || "",
                    buy_link: data.data.buy_link || "",
                })
            } else {
                toast.error("Book not found")
                router.push("/admin/books")
            }
            setLoading(false)
        } catch (error) {
            toast.error("Failed to fetch book")
            setLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)

        try {
            const response = await fetch(`/api/books/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (data.success) {
                toast.success("Book updated successfully!")
                router.push("/admin/books")
            } else {
                toast.error(data.error || "Failed to update book")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link href="/admin/books">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <FaArrowLeft className="text-xl text-gray-600" />
                    </button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Edit Book</h1>
                    <p className="text-gray-600 mt-1">Update book details</p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6">
                {/* Hindi Title */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Title (Hindi) <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="title_hi"
                        value={formData.title_hi}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="किताब का शीर्षक"
                    />
                </div>

                {/* English Title */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Title (English) <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        name="title_en"
                        value={formData.title_en}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="Book Title"
                    />
                </div>

                {/* Hindi Description */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Description (Hindi) <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="description_hi"
                        value={formData.description_hi}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="किताब का विवरण"
                    />
                </div>

                {/* English Description */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Description (English) <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        name="description_en"
                        value={formData.description_en}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="Book Description"
                    />
                </div>

                {/* Image URL */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Image URL
                    </label>
                    <input
                        type="text"
                        name="image_url"
                        value={formData.image_url}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="/image/book.png"
                    />
                </div>

                {/* Buy Link */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Buy Link
                    </label>
                    <input
                        type="url"
                        name="buy_link"
                        value={formData.buy_link}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                        placeholder="https://example.com/buy"
                    />
                </div>

                {/* Submit Button */}
                <div className="flex items-center gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FaSave />
                        <span>{saving ? "Saving..." : "Update Book"}</span>
                    </button>
                    <Link href="/admin/books">
                        <button
                            type="button"
                            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                    </Link>
                </div>
            </form>
        </div>
    )
}
