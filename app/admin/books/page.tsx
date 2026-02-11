"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { FaPlus, FaEdit, FaTrash, FaBook } from "react-icons/fa"
import toast from "react-hot-toast"

export default function BooksManagement() {
    const [books, setBooks] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [deleteId, setDeleteId] = useState<number | null>(null)

    useEffect(() => {
        fetchBooks()
    }, [])

    const fetchBooks = async () => {
        try {
            const response = await fetch("/api/books")
            const data = await response.json()
            if (data.success) {
                setBooks(data.data)
            }
            setLoading(false)
        } catch (error) {
            toast.error("Failed to fetch books")
            setLoading(false)
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this book?")) return

        setDeleteId(id)
        try {
            const response = await fetch(`/api/books/${id}`, {
                method: "DELETE",
            })
            const data = await response.json()

            if (data.success) {
                toast.success("Book deleted successfully")
                fetchBooks()
            } else {
                toast.error("Failed to delete book")
            }
        } catch (error) {
            toast.error("An error occurred")
        } finally {
            setDeleteId(null)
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
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Books Management</h1>
                    <p className="text-gray-600 mt-2">Manage your published books</p>
                </div>
                <Link href="/admin/books/new">
                    <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-colors">
                        <FaPlus />
                        <span>Add New Book</span>
                    </button>
                </Link>
            </div>

            {/* Books Grid */}
            {books.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                    <FaBook className="text-6xl text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No books yet</h3>
                    <p className="text-gray-600 mb-6">Get started by adding your first book</p>
                    <Link href="/admin/books/new">
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg transition-colors">
                            Add Your First Book
                        </button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {books.map((book, index) => (
                        <motion.div
                            key={book.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                        >
                            {book.image_url && (
                                <img
                                    src={book.image_url}
                                    alt={book.title_hi}
                                    className="w-full h-48 object-cover"
                                />
                            )}
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-gray-900 mb-1">{book.title_hi}</h3>
                                <p className="text-sm text-gray-600 mb-2">{book.title_en}</p>
                                <p className="text-sm text-gray-700 line-clamp-2 mb-4">{book.description_hi}</p>

                                <div className="flex items-center gap-2">
                                    <Link href={`/admin/books/${book.id}/edit`} className="flex-1">
                                        <button className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
                                            <FaEdit />
                                            <span>Edit</span>
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(book.id)}
                                        disabled={deleteId === book.id}
                                        className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}
