import Header from "@/components/header"
import SongGrid from "@/components/song-grid"

export default function GeetPage() {
  return (
    <div className="min-h-screen">
      <Header activePage="geet" />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-6">
          <button className="w-12 h-12 rounded-full bg-button text-white flex items-center justify-center hover:opacity-90 transition-opacity">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-button text-center mb-4">गीत</h1>

        <p className="text-center text-gray-700 mb-8 max-w-4xl mx-auto">
          हरियाणवी-राजस्थानी रंगों से सजे भक्ति, देशभक्ति और उत्सव भावों को समेटे यह गीतों का मनमोहक एवं हृदयस्पर्शी संग्रह -{" "}
          <span className="text-button">लेखक दीपवीधिका मोलावास</span>
        </p>

        <SongGrid />
      </main>
    </div>
  )
}
