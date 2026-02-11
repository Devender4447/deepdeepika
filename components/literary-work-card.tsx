"use client"

import { motion } from "framer-motion"

interface LiteraryWorkCardProps {
    title: string
    date: string
    category: string
    onClick?: () => void
    index?: number
}

export default function LiteraryWorkCard({
    title,
    date,
    category,
    onClick,
    index = 0
}: LiteraryWorkCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={onClick}
            className="cursor-pointer group"
        >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-[#E8D4B8] via-[#DCC9A8] to-[#D4B896]">

                {/* Logo in top-left */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white font-bold text-sm">दी</span>
                    </div>
                    <span className="text-gray-900 text-xs font-bold">दीपदीपिका</span>
                </div>

                {/* Writer illustration - centered */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-8">
                    <svg viewBox="0 0 200 150" className="w-full h-auto opacity-70">
                        {/* Open book */}
                        <path
                            d="M 40 80 Q 40 70 50 70 L 95 70 Q 100 70 100 75 L 100 120 Q 100 125 95 125 L 50 125 Q 40 125 40 115 Z"
                            fill="#8B4513"
                            stroke="#654321"
                            strokeWidth="1"
                        />
                        <path
                            d="M 100 75 Q 100 70 105 70 L 150 70 Q 160 70 160 80 L 160 115 Q 160 125 150 125 L 105 125 Q 100 125 100 120 Z"
                            fill="#8B4513"
                            stroke="#654321"
                            strokeWidth="1"
                        />
                        {/* Book pages lines */}
                        <line x1="50" y1="80" x2="90" y2="80" stroke="#654321" strokeWidth="0.5" opacity="0.3" />
                        <line x1="50" y1="90" x2="90" y2="90" stroke="#654321" strokeWidth="0.5" opacity="0.3" />
                        <line x1="50" y1="100" x2="90" y2="100" stroke="#654321" strokeWidth="0.5" opacity="0.3" />
                        <line x1="110" y1="80" x2="150" y2="80" stroke="#654321" strokeWidth="0.5" opacity="0.3" />
                        <line x1="110" y1="90" x2="150" y2="90" stroke="#654321" strokeWidth="0.5" opacity="0.3" />
                        <line x1="110" y1="100" x2="150" y2="100" stroke="#654321" strokeWidth="0.5" opacity="0.3" />

                        {/* Quill pen */}
                        <path
                            d="M 130 50 Q 135 45 140 50 L 145 60 Q 143 65 140 65 L 135 60 Z"
                            fill="#4A4A4A"
                            stroke="#2A2A2A"
                            strokeWidth="0.5"
                        />
                        <line x1="140" y1="65" x2="138" y2="90" stroke="#2A2A2A" strokeWidth="1.5" />

                        {/* Hand holding pen */}
                        <ellipse cx="125" cy="55" rx="12" ry="8" fill="#D4A574" opacity="0.8" />
                        <path
                            d="M 120 55 Q 125 60 130 55"
                            stroke="#B8956A"
                            strokeWidth="1"
                            fill="none"
                        />
                    </svg>
                </div>

                {/* Title box at bottom */}
                <div className="absolute bottom-12 left-4 right-4 z-10">
                    <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                        <p className="text-center text-gray-900 font-bold text-sm leading-tight line-clamp-2">
                            {title}
                        </p>
                    </div>
                </div>

                {/* Date badge at bottom */}
                <div className="absolute bottom-3 left-0 right-0 z-10">
                    <div className="text-center">
                        <span className="text-gray-800 text-xs font-semibold">
                            {date}
                        </span>
                    </div>
                </div>

                {/* Inkwell icon in bottom right */}
                <div className="absolute bottom-3 right-4 z-10">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-800 opacity-70">
                        <path d="M12 2C11.5 2 11 2.19 10.59 2.59L2.59 10.59C1.8 11.37 1.8 12.63 2.59 13.41L10.59 21.41C11.37 22.2 12.63 22.2 13.41 21.41L21.41 13.41C22.2 12.63 22.2 11.37 21.41 10.59L13.41 2.59C13 2.19 12.5 2 12 2M12 4L20 12L12 20L4 12L12 4M12 7C10.9 7 10 7.9 10 9C10 10.1 10.9 11 12 11C13.1 11 14 10.1 14 9C14 7.9 13.1 7 12 7Z" />
                    </svg>
                </div>

                {/* Subtle paper texture overlay */}
                <div className="absolute inset-0 opacity-5 mix-blend-multiply pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.3'/%3E%3C/svg%3E")`
                    }}
                />

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
        </motion.div>
    )
}
