"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
    FaHome,
    FaBook,
    FaNewspaper,
    FaTrophy,
    FaPenNib,
    FaSignOutAlt,
    FaBars,
    FaTimes,
} from "react-icons/fa"
import toast, { Toaster } from "react-hot-toast"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const pathname = usePathname()
    const [loading, setLoading] = useState(true)
    const [adminUser, setAdminUser] = useState<any>(null)
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [expandedItems, setExpandedItems] = useState<string[]>(["Literary Works"])

    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        // Skip auth check for login page
        if (pathname === "/admin/login") {
            setLoading(false)
            return
        }

        try {
            const response = await fetch("/api/auth/session")
            const data = await response.json()

            if (!data.authenticated) {
                router.push("/admin/login")
                return
            }

            setAdminUser(data.data)
            setLoading(false)
        } catch (error) {
            router.push("/admin/login")
        }
    }

    const handleLogout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST" })
            toast.success("Logged out successfully")
            router.push("/")
        } catch (error) {
            toast.error("Logout failed")
        }
    }

    const menuItems = [
        { label: "Dashboard", href: "/admin", icon: FaHome },
        { label: "Books", href: "/admin/books", icon: FaBook },
        { label: "News", href: "/admin/news", icon: FaNewspaper },
        { label: "Honors", href: "/admin/honors", icon: FaTrophy },
        {
            label: "Literary Works",
            icon: FaPenNib,
            subItems: [
                { label: "कविताएँ (Poems)", href: "/admin/poems" },
                { label: "शायरियाँ (Shayari)", href: "/admin/shayari" },
                { label: "कहानियाँ (Stories)", href: "/admin/stories" },
                { label: "गीत (Songs)", href: "/admin/songs" },
                { label: "अनमोल विचार (Thoughts)", href: "/admin/thoughts" },
                { label: "मुक्तक (Muktak)", href: "/admin/muktak" },
            ]
        },
    ]

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading...</p>
                </div>
            </div>
        )
    }

    // Render login page without admin UI
    if (pathname === "/admin/login") {
        return <>{children}</>
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Toaster position="top-right" />

            {/* Top Bar */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="lg:hidden text-gray-600 hover:text-gray-900"
                        >
                            <FaBars className="text-xl" />
                        </button>
                        <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Welcome, {adminUser?.username}</span>
                        <Link
                            href="/"
                            className="text-sm text-gray-600 hover:text-orange-600 transition-colors"
                        >
                            View Site
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition-colors"
                        >
                            <FaSignOutAlt />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex">
                {/* Sidebar - Desktop */}
                <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-57px)] sticky top-[57px]">
                    <nav className="p-4 space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon
                            const isActive = pathname === item.href || (item.subItems && item.subItems.some((sub: any) => pathname === sub.href))
                            const isExpanded = expandedItems.includes(item.label)

                            const toggleExpand = () => {
                                setExpandedItems(prev =>
                                    prev.includes(item.label)
                                        ? prev.filter(i => i !== item.label)
                                        : [...prev, item.label]
                                )
                            }

                            if (item.subItems) {
                                return (
                                    <div key={item.label}>
                                        <button
                                            onClick={toggleExpand}
                                            className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                ? "bg-orange-50 text-orange-600 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50"
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <Icon className="text-lg" />
                                                <span>{item.label}</span>
                                            </div>
                                            <svg className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                        {isExpanded && (
                                            <div className="ml-4 mt-1 space-y-1">
                                                {item.subItems.map((subItem: any) => {
                                                    const isSubActive = pathname === subItem.href
                                                    return (
                                                        <Link
                                                            key={subItem.href}
                                                            href={subItem.href}
                                                            className={`block px-4 py-2 rounded-lg text-sm transition-colors ${isSubActive
                                                                ? "bg-orange-100 text-orange-700 font-medium"
                                                                : "text-gray-600 hover:bg-gray-50"
                                                                }`}
                                                        >
                                                            {subItem.label}
                                                        </Link>
                                                    )
                                                })}
                                            </div>
                                        )}
                                    </div>
                                )
                            }

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href!}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                        ? "bg-orange-50 text-orange-600 font-semibold"
                                        : "text-gray-700 hover:bg-gray-50"
                                        }`}
                                >
                                    <Icon className="text-lg" />
                                    <span>{item.label}</span>
                                </Link>
                            )
                        })}
                    </nav>
                </aside>

                {/* Sidebar - Mobile */}
                {sidebarOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            className="fixed top-0 left-0 bottom-0 w-64 bg-white z-50 lg:hidden shadow-xl"
                        >
                            <div className="p-4 border-b flex items-center justify-between">
                                <h2 className="font-bold text-lg">Menu</h2>
                                <button onClick={() => setSidebarOpen(false)}>
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>
                            <nav className="p-4 space-y-1">
                                {menuItems.map((item) => {
                                    const Icon = item.icon
                                    const isActive = pathname === item.href || (item.subItems && item.subItems.some((sub: any) => pathname === sub.href))
                                    const isExpanded = expandedItems.includes(item.label)

                                    const toggleExpand = () => {
                                        setExpandedItems(prev =>
                                            prev.includes(item.label)
                                                ? prev.filter(i => i !== item.label)
                                                : [...prev, item.label]
                                        )
                                    }

                                    if (item.subItems) {
                                        return (
                                            <div key={item.label}>
                                                <button
                                                    onClick={toggleExpand}
                                                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                        ? "bg-orange-50 text-orange-600 font-semibold"
                                                        : "text-gray-700 hover:bg-gray-50"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Icon className="text-lg" />
                                                        <span>{item.label}</span>
                                                    </div>
                                                    <svg className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </button>
                                                {isExpanded && (
                                                    <div className="ml-4 mt-1 space-y-1">
                                                        {item.subItems.map((subItem: any) => {
                                                            const isSubActive = pathname === subItem.href
                                                            return (
                                                                <Link
                                                                    key={subItem.href}
                                                                    href={subItem.href}
                                                                    onClick={() => setSidebarOpen(false)}
                                                                    className={`block px-4 py-2 rounded-lg text-sm transition-colors ${isSubActive
                                                                        ? "bg-orange-100 text-orange-700 font-medium"
                                                                        : "text-gray-600 hover:bg-gray-50"
                                                                        }`}
                                                                >
                                                                    {subItem.label}
                                                                </Link>
                                                            )
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    }

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href!}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                                ? "bg-orange-50 text-orange-600 font-semibold"
                                                : "text-gray-700 hover:bg-gray-50"
                                                }`}
                                        >
                                            <Icon className="text-lg" />
                                            <span>{item.label}</span>
                                        </Link>
                                    )
                                })}
                            </nav>
                        </motion.aside>
                    </>
                )}

                {/* Main Content */}
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
