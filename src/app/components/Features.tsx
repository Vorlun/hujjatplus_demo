import { Brain, Route, LayoutDashboard, BarChart2, FileText, Shield } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI asosida so'rovlarni tahlil qilish",
      description: "Tabiiy tilni qayta ishlashning ilg'or texnologiyasi orqali niyat va kontekstni tushunish.",
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      icon: Route,
      title: "Aqlli bo'limlarga yo'naltirish",
      description: "Kontent tahlili va tarixiy ma'lumotlar asosida so'rovlarni to'g'ri bo'limga yo'naltirish.",
      gradient: "from-sky-600 to-blue-600"
    },
    {
      icon: LayoutDashboard,
      title: "So'rovlarni boshqarish paneli",
      description: "Barcha so'rovlarni real vaqtda ko'rish, boshqarish va kuzatish uchun to'liq administrator paneli.",
      gradient: "from-indigo-600 to-blue-700"
    },
    {
      icon: BarChart2,
      title: "Statistik tahlil va monitoring",
      description: "Statistika, tahlillar va ish samaradorligini o'lchash ko'rsatkichlari bilan kuchli tahlil paneli.",
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: FileText,
      title: "Hujjatlar va jarayonlarni avtomatlashtirish",
      description: "Qo'lda aralashmasdan hujjatlar yaratish, muddatlarni belgilash va ish jarayonlarini boshqarish.",
      gradient: "from-slate-700 to-blue-700"
    },
    {
      icon: Shield,
      title: "Audit va nazorat",
      description: "Har bir yo'naltirish va holat o'zgarishi tarixda saqlanadi.",
      gradient: "from-blue-700 to-indigo-800"
    }
  ];

  return (
    <section id="features" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900">
            Asosiy imkoniyatlar
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Hujjat aylanishini qo'lda boshqarishdan avtomatlashtirilgan, kuzatiladigan va tezkor jarayonga o'ting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}