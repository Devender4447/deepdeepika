import Header from "@/components/header"
import ShayariGrid from "@/components/shayari-grid"

export default function ShayariPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="sahitya-rachna" />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <button className="w-12 h-12 rounded-full bg-button text-white flex items-center justify-center hover:opacity-90 transition-opacity">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-button text-center mb-4">शायरियाँ</h1>

        <p className="text-center text-gray-700 mb-8 max-w-4xl mx-auto">
          इश्क, जुदाई, तन्हाई और जीवन के अनमोल पहलुओं को सहज शब्दों में संजोया शायरी का मनहर उपहार संग्रह -{" "}
          <span className="text-button">लेखक दीपवीधिका मोलावास</span>
        </p>

        <ShayariGrid />
      </main>
    </div>
  )
}
