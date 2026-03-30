import { ShieldCheck, Cpu, Gauge, Headphones } from "lucide-react";

const differentiators = [
  {
    icon: Cpu,
    title: "Aniq AI yo'naltirish",
    description:
      "NLP modeli hujjat mazmunini tushunib, uni mos bo'limga avtomatik yuboradi.",
  },
  {
    icon: Gauge,
    title: "Tez ishga tushirish",
    description:
      "Mavjud jarayonlarga minimal o'zgarish bilan tez integratsiya qilinadi.",
  },
  {
    icon: ShieldCheck,
    title: "Xavfsiz va nazoratli",
    description:
      "Rollar bo'yicha kirish, audit izi va markaziy boshqaruv orqali barqaror nazorat.",
  },
  {
    icon: Headphones,
    title: "Mahalliy jamoa yordami",
    description:
      "Joriy etish, moslashtirish va doimiy qo'llab-quvvatlash bir joyda.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
            Nega biz?
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            HujjatPlus bilan hujjat oqimini ishonchli boshqaring
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Biz faqat chiroyli interfeys emas, real natija beradigan avtomatlashtirishni taklif qilamiz.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {differentiators.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:border-blue-200 hover:bg-blue-50/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
