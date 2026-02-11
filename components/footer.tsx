"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FaFacebook, FaTwitter, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa"
import { useLanguage } from "@/context/LanguageContext"

export default function Footer() {
    const { t } = useLanguage()

    const socialLinks = [
        { icon: FaFacebook, href: "#", color: "hover:text-blue-500" },
        { icon: FaTwitter, href: "#", color: "hover:text-blue-400" },
        { icon: FaInstagram, href: "#", color: "hover:text-pink-500" },
        { icon: FaWhatsapp, href: "#", color: "hover:text-green-500" },
    ]

    const navItems = [
        { label: t.nav.home, href: "/" },
        { label: t.nav.parichay, href: "/parichay" },
        { label: t.nav.sahitya, href: "/sahitya-rachna" },
        { label: t.nav.books, href: "/books" },
        { label: t.nav.news, href: "/news" },
        { label: t.nav.samman, href: "/samman" },
    ]

    return (
        <footer className="bg-topbar text-white pt-16 pb-8 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand & Stats */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <img src="/logo/logo.png" alt="logo" className="w-48 h-auto" />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {t.about.p3 ? t.about.p3.substring(0, 150) + "..." : ""}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 border-b-2 border-button inline-block pb-1">
                            {t.footer.quickLinks}
                        </h3>
                        <ul className="space-y-3">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-400 hover:text-button transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 bg-gray-600 rounded-full group-hover:bg-button transition-colors" />
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 border-b-2 border-button inline-block pb-1">
                            {t.footer.contact}
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400">
                                <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-button" />
                                <span>{t.footer.address}</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <FaPhone className="flex-shrink-0 text-button" />
                                <span>{t.footer.phone}</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <FaEnvelope className="flex-shrink-0 text-button" />
                                <span>{t.footer.email}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 border-b-2 border-button inline-block pb-1">
                            {t.footer.followUs}
                        </h3>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon
                                return (
                                    <motion.a
                                        key={index}
                                        href={social.href}
                                        className={`bg-gray-800 p-3 rounded-full transition-colors ${social.color}`}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <Icon className="text-xl" />
                                    </motion.a>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Deepvidhika. {t.footer.copyright}</p>
                </div>
            </div>
        </footer>
    )
}
