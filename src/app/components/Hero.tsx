import { Button } from "./ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white pb-20 pt-16 sm:pt-20">
      <div className="absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_70%)]" />
      <div className="container relative mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex rounded-full border border-blue-100 bg-white px-3 py-1 text-sm font-medium text-blue-700">
              AI-based Document Routing
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Hujjatlarni to'g'ri bo'limga AI bilan bir zumda yuboring
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              HujjatPlus kiruvchi hujjat va murojaatlarni NLP orqali tahlil qiladi, tasniflaydi va avtomatik yo'naltiradi.
              Natijada jarayon tezlashadi, xatolar kamayadi, jamoa samaradorligi oshadi.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-blue-600 px-8 text-white hover:bg-blue-700"
                onClick={() => window.open("https://hujjatplus.uz", "_blank")}
              >
                Try Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-300 text-slate-700 hover:bg-slate-50"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              >
                Qanday ishlaydi
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Tez joriy etish</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Real vaqt monitoring</span>
              <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-blue-600" /> Xatolarni kamaytirish</span>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xl shadow-blue-100/60">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Kiruvchi hujjatlar oqimi</p>
                <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">Jonli</span>
              </div>
              <div className="space-y-3">
                {[
                  "Shartnoma tasdiqlash so'rovi",
                  "Ta'til arizasi",
                  "Hisob-faktura tekshiruvi",
                ].map((item) => (
                  <div key={item} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-md bg-blue-100 px-2 py-2 font-medium text-blue-700">IT: 42%</div>
                <div className="rounded-md bg-sky-100 px-2 py-2 font-medium text-sky-700">HR: 31%</div>
                <div className="rounded-md bg-indigo-100 px-2 py-2 font-medium text-indigo-700">Moliya: 27%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}