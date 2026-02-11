"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  FaHome,
  FaUser,
  FaPenNib,
  FaBook,
  FaNewspaper,
  FaGraduationCap,
  FaBars,
  FaTimes,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa"
import { useLanguage } from "@/context/LanguageContext"

const iconMap = {
  FaHome: FaHome,
  FaUser: FaUser,
  FaPenNib: FaPenNib,
  FaBook: FaBook,
  FaNewspaper: FaNewspaper,
  FaGraduationCap: FaGraduationCap,
}

interface HeaderProps {
  activePage?: string
}

export default function Header({ activePage = "home" }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminUsername, setAdminUsername] = useState("")

  // Check admin session
  useEffect(() => {
    checkSession()
  }, [])

  const checkSession = async () => {
    try {
      const response = await fetch("/api/auth/session")
      const data = await response.json()
      if (data.authenticated) {
        setIsAdmin(true)
        setAdminUsername(data.data.username)
      }
    } catch (error) {
      console.error("Session check failed:", error)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      setIsAdmin(false)
      setAdminUsername("")
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const navItems = [
    { label: t.nav.home, href: "/", icon: "FaHome", key: "home" },
    { label: t.nav.parichay, href: "/parichay", icon: "FaUser", key: "parichay" },
    { label: t.nav.sahitya, href: "/sahitya-rachna", icon: "FaPenNib", key: "sahitya-rachna" },
    { label: t.nav.books, href: "/books", icon: "FaBook", key: "books" },
    { label: t.nav.news, href: "/news", icon: "FaNewspaper", key: "news" },
    { label: t.nav.samman, href: "/samman", icon: "FaGraduationCap", key: "samman" },
  ]

  return (
    <motion.header
      className="bg-topbar text-white sticky top-0 z-50 shadow-lg"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Hamburger Menu Button (Mobile) */}
          <button
            className="lg:hidden text-white text-2xl"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <FaBars />
          </button>

          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/logo/logo.png" alt="logoimg" style={{ width: "200px", height: "200px" }} />
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap]

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`flex items-center gap-2 hover:text-button transition-colors relative group ${activePage === item.key ? "text-button" : ""
                    }`}
                >
                  {Icon && <Icon className="text-lg" />}
                  <span className="text-sm font-medium">{item.label}</span>

                  {activePage === item.key && (
                    <motion.div
                      className="absolute -bottom-5 left-0 right-0 h-1 bg-button"
                      layoutId="activeTab"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            {/* Search Input */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder={t.nav.searchPlaceholder}
                className="bg-gray-100 text-gray-800 rounded-full py-1 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-button text-sm w-48 transition-all focus:w-64"
              />
              <svg
                className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <button className="md:hidden hover:text-button transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Admin Button */}
            {isAdmin ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/admin"
                  className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg transition-colors"
                >
                  <FaUserShield className="text-sm" />
                  <span className="text-sm font-medium">Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="hidden md:flex items-center gap-2 hover:text-button transition-colors"
                  title="Logout"
                >
                  <FaSignOutAlt className="text-lg" />
                </button>
              </div>
            ) : (
              <Link
                href="/admin/login"
                className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg transition-colors"
              >
                <FaUserShield className="text-sm" />
                <span className="text-sm font-medium">Admin</span>
              </Link>
            )}

            <div className="relative">
              <button
                className="flex items-center gap-2 hover:text-button transition-colors"
                onClick={() => setLanguage(language === "hi" ? "en" : "hi")}
              >
                <span className="text-sm font-medium">{language === "hi" ? "English" : "हिंदी"}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white text-gray-900 z-50 shadow-2xl lg:hidden flex flex-col"
            >
              <div className="p-4 flex items-center justify-between border-b">
                <span className="font-bold text-lg text-button">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <FaTimes className="text-xl" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4">
                <nav className="flex flex-col">
                  {navItems.map((item) => {
                    const Icon = iconMap[item.icon as keyof typeof iconMap]
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-4 px-6 py-3 hover:bg-gray-50 transition-colors ${activePage === item.key ? "text-button font-semibold bg-orange-50" : "text-gray-700"
                          }`}
                      >
                        {Icon && <Icon className="text-lg" />}
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>

              <div className="p-4 border-t bg-gray-50 space-y-2">
                {/* Admin Button - Mobile */}
                {isAdmin ? (
                  <>
                    <Link
                      href="/admin"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white rounded-lg py-2 hover:bg-orange-600 transition-colors"
                    >
                      <FaUserShield />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsMobileMenuOpen(false)
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-red-500 text-white rounded-lg py-2 hover:bg-red-600 transition-colors"
                    >
                      <FaSignOutAlt />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <Link
                    href="/admin/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white rounded-lg py-2 hover:bg-orange-600 transition-colors"
                  >
                    <FaUserShield />
                    <span>Admin Login</span>
                  </Link>
                )}

                <button
                  className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg py-2 hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setLanguage(language === "hi" ? "en" : "hi")
                    setIsMobileMenuOpen(false)
                  }}
                >
                  change language
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
