"use client"

import { useRouter } from "next/navigation"
import Header from "@/components/header"
import MuktakGrid from "@/components/muktak-grid"

export default function MuktakPage() {
    const router = useRouter()

    return (
        <div className="min-h-screen">
            <Header activePage="sahitya-rachna" />
            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center gap-4 mb-6">
                    <button
                        onClick={() => router.back()}
                        className="w-12 h-12 rounded-full bg-button text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-button text-center mb-4">मुक्तक</h1>

                <p className="text-center text-gray-700 mb-8 max-w-4xl mx-auto">
                    चार पंक्तियों में जीवन के सार को समेटे मुक्तकों का संग्रह -{" "}
                    <span className="text-button">लेखक दीपदीपिका मोलावास</span>
                </p>

                <MuktakGrid />
            </main>
        </div>
    )
}
