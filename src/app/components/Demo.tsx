import { Button } from "./ui/button";
import { ExternalLink, Play, Monitor } from "lucide-react";

export function Demo() {
  return (
    <section id="demo" className="py-20 sm:py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 mb-6">
              <Play className="h-5 w-5 text-blue-700" />
              <span className="font-semibold text-blue-700">Interaktiv Demo</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-slate-900">
              Demo versiyani sinab ko'ring
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              HujjatPlus qanday ishlashini jonli ko'ring: hujjat qabul qilish, AI tahlili va bo'limga avtomatik yo'naltirish.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-center">
              <Monitor className="mx-auto mb-4 h-16 w-16 text-white" />
              <h3 className="text-2xl font-bold text-white mb-3">
                HujjatPlus-ni jonli sinab ko'ring
              </h3>
              <p className="mb-6 mx-auto max-w-2xl text-blue-100">
                Demo muhitini yangi oynada ochib, mahsulotning asosiy oqimini o'zingiz tekshiring.
              </p>
              <Button
                size="lg"
                className="bg-white px-10 text-blue-700 shadow-xl hover:bg-slate-100"
                onClick={() => window.open("https://hujjatplus.uz", "_blank")}
              >
                <ExternalLink className="mr-2 h-6 w-6" />
                Try Demo
              </Button>
            </div>

            <div className="bg-gradient-to-b from-slate-50 to-white p-8">
              <h4 className="mb-4 text-center font-semibold text-slate-900">Demo ichida ko'rasiz:</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                    <span className="text-2xl">📝</span>
                  </div>
                  <h5 className="mb-2 font-semibold text-slate-900">Hujjat qabul qilish</h5>
                  <p className="text-sm text-slate-600">
                    Kiruvchi hujjat qanday parse qilinishini ko'rasiz.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100">
                    <span className="text-2xl">📊</span>
                  </div>
                  <h5 className="mb-2 font-semibold text-slate-900">Dashboard nazorati</h5>
                  <p className="text-sm text-slate-600">
                    Holatlar, navbat va KPI ko'rsatkichlarini tekshirasiz.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <h5 className="mb-2 font-semibold text-slate-900">AI yo'naltirish</h5>
                  <p className="text-sm text-slate-600">
                    Modelning bo'lim tanlash aniqligini amalda ko'rasiz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}