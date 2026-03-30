import { Zap, Workflow, Users, Database } from "lucide-react";

export function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: "So'rovlarni tezkor ko'rib chiqish",
      description: "AI avtomatlashtiruvi bilan javob berish vaqtini 70% ga qisqartiring",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-700",
    },
    {
      icon: Workflow,
      title: "Avtomatlashtirilgan jarayonlar",
      description: "Qo'lda yo'naltirishni yo'q qiling va AI og'ir ishni bajarishiga ruxsat bering",
      iconBg: "bg-sky-100",
      iconColor: "text-sky-700",
    },
    {
      icon: Users,
      title: "Yaxshi hamkorlik",
      description: "Shaffof so'rovlarni kuzatish orqali bo'limlar hamkorligini yaxshilang",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-700",
    },
    {
      icon: Database,
      title: "Markazlashtirilgan boshqaruv",
      description: "Barcha so'rovlar, hujjatlar va tahlillar bitta yagona platformada",
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-700",
    }
  ];

  return (
    <section id="benefits" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900">
            Afzalliklar
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            HujjatPlus jamoalarga tezlik, aniqlik va nazorat olib keladi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${benefit.iconBg}`}>
                <benefit.icon className={`h-8 w-8 ${benefit.iconColor}`} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{benefit.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 mx-auto max-w-5xl overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-blue-600 to-indigo-700 shadow-xl">
          <div className="grid md:grid-cols-2">
            <div className="p-8 sm:p-10">
              <h3 className="text-3xl font-bold mb-6 text-white">
                Haqiqiy natijalar
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">70%</span>
                    <span className="text-blue-100">tezroq</span>
                  </div>
                  <p className="text-blue-100">O'rtacha qayta ishlash vaqti qisqaradi</p>
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">95%</span>
                    <span className="text-blue-100">aniqlik</span>
                  </div>
                  <p className="text-blue-100">Yo'naltirish aniqligi oshadi</p>
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">50%</span>
                    <span className="text-blue-100">kamayish</span>
                  </div>
                  <p className="text-blue-100">Qo'lda boshqarishdagi ma'muriy yuk kamayadi</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 p-8 sm:p-10">
              <div className="h-full rounded-2xl border border-white/20 bg-white/10 p-6">
                <p className="text-sm font-medium uppercase tracking-wide text-blue-100">Impact</p>
                <p className="mt-3 text-2xl font-bold text-white">
                  Har bir hujjat uchun to'g'ri bo'lim, to'g'ri vaqt.
                </p>
                <p className="mt-4 text-blue-100">
                  SLA nazorati, holat kuzatuvi va jamoalararo mas'uliyat bitta platformada jamlanadi.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-white/15 p-3 text-white">SLA monitoring</div>
                  <div className="rounded-lg bg-white/15 p-3 text-white">Status tracking</div>
                  <div className="rounded-lg bg-white/15 p-3 text-white">Audit log</div>
                  <div className="rounded-lg bg-white/15 p-3 text-white">Role-based access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}