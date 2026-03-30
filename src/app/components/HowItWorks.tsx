import { Send, Sparkles, Route, BarChart3 } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: Send,
      title: "Hujjat yuklanadi",
      description: "Foydalanuvchi hujjat yoki murojaatni tizimga yuboradi."
    },
    {
      number: 2,
      icon: Sparkles,
      title: "AI mazmunni tahlil qiladi",
      description: "NLP modeli matndan bo'lim, mavzu va ustuvorlikni aniqlaydi."
    },
    {
      number: 3,
      icon: Route,
      title: "Avtomatik yo'naltirish",
      description: "So'rov to'g'ri bo'limga yuboriladi va mas'ulga biriktiriladi."
    },
    {
      number: 4,
      icon: BarChart3,
      title: "Holat va natija monitoringi",
      description: "Rahbariyat dashboard orqali jarayon tezligi va sifatini kuzatadi."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900">
            Tizim qanday ishlaydi
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            4 ta oddiy bosqichda qo'lda yo'naltirishni avtomatlashtiring.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="absolute -top-4 left-6 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-md">
                <span className="text-white font-bold text-lg">{step.number}</span>
              </div>
              <div className="mt-3 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                <step.icon className="h-7 w-7 text-blue-700" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}