// "use client"

// import Link from "next/link"
// import { motion } from "framer-motion"

// export default function CategoryGrid() {
//   const categories = [
//     {
//       title: "शायरियाँ",
//       description: "इश्क, जुदाई, तन्हाई और जीवन के अनमोल पहलुओं को सहज शब्दों में संजोया शायरी का मनहर उपहार संग्रह",
//       href: "/shayari",
//       image: "/Icons/icon1.png",
//     },
//     {
//       title: "कविताएँ",
//       description: "दिल को छू लेने वाली जीवन, प्रेम, दर्द, उम्मीद और खूबसूरती जैसे अनमोल भावों को समेटे - कविताओं की विविध संग्रह",
//       href: "/kavita",
//       image: "/Icons/icon2.png",
//     },
// {
//   title: "कहानियाँ",
//   description: "मन, रिश्तों, संघर्षों और जीवन की भावनात्मक धरती को सधे शब्दों में पिरोता यह कहानियों का प्रभावशाली संग्रह",
//   icon: "📖",
//   href: "/kahaniya",
// },
// {
//   title: "अनमोल विचार",
//   description: "जीवन, अनुभव और प्रेरणा से उत्पन्न ये अनमोल विचार हमें सोचने की नई दिशा और सकारात्मक कदम प्रदान करते हैं",
//   icon: "💭",
//   href: "/vichar",
// },
// {
//   title: "गजलें",
//   description: "मोहब्बत, जुदाई, सूफी और जीवन के सूक्ष्म पहलुओं को मधुर शब्दों में संजोता यह गजलों का मनमोहक और हृदयस्पर्शी संग्रह",
//   icon: "✒️",
//   href: "/ghazal",
// },
// {
//   title: "गीत",
//   description: "हरियाणवी-राजस्थानी रंगों से सजे भक्ति, देशभक्ति और उत्सव भावों को समेटे यह गीतों का मनमोहक एवं हृदयस्पर्शी संग्रह",
//   icon: "🎤",
//   href: "/geet",
// },
//   ]

//   return (
//     <section className="container mx-auto px-4 py-12">
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {categories.map((category, index) => (
//           <motion.div
//             key={category.title}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//           >
//             <Link href={category.href}>
//               <div className="bg-card rounded-3xl p-8 h-full hover:shadow-xl transition-shadow cursor-pointer group">
//                 <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{category.image}</div>
//                 <h3 className="text-3xl font-bold text-button mb-4">{category.title}</h3>
//                 <p className="text-gray-700 leading-relaxed mb-4">{category.description}</p>
//                 <div className="text-button text-sm font-semibold">लेखक दीपवीधिका मोलावास</div>
//               </div>
//             </Link>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   )
// }

"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { useLanguage } from "@/context/LanguageContext"

export default function CategoryGrid() {
  const { t } = useLanguage()

  const categories = [
    {
      title: t.categories.shayari.title,
      description: t.categories.shayari.desc,
      href: "/shayari",
      image: "/Icons/icon1.png",
    },
    {
      title: t.categories.kavita.title,
      description: t.categories.kavita.desc,
      href: "/kavita",
      image: "/Icons/icon2.png",
    },
    {
      title: t.categories.kahaniya.title,
      description: t.categories.kahaniya.desc,
      image: "/Icons/icon3.png",
      href: "/kahaniya",
    },
    {
      title: t.categories.vichar.title,
      description: t.categories.vichar.desc,
      image: "/Icons/icon4.png",
      href: "/vichar",
    },
    {
      title: t.categories.muktak.title,
      description: t.categories.muktak.desc,
      image: "/Icons/icon5.png",
      href: "/muktak",
    },
    {
      title: t.categories.geet.title,
      description: t.categories.geet.desc,
      image: "/Icons/icon6.png",
      href: "/geet",
    },
  ]

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={category.href}>
              <div className="bg-card rounded-3xl p-8 h-full hover:shadow-xl transition-shadow cursor-pointer group text-center">

                {/* IMAGE */}
                <div className="mb-4 flex items-center justify-center
                h-24 w-24 mx-auto">
                  <Image
                    src={category.image}
                    alt={category.title}
                    width={100}
                    height={100}
                    className="object-contain"
                  />
                </div>


                {/* TITLE */}
                <h3 className="text-3xl font-bold text-button mb-4 items-center">
                  {category.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-black-700 font-bold leading-relaxed mb-4 items-center ">
                  {category.description}
                </p>

                <div className="text-button text-sm font-semibold items-center">
                  {t.categories.authorLabel}
                </div>

              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
