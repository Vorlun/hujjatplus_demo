import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-indigo-800 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-5 w-5 text-yellow-300" />
            <span className="text-white font-medium">AI asosidagi yechim</span>
          </div>
          <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
            Hujjat oqimini bugunoq avtomatlashtiring
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-white/90">
            Jamoangiz vaqtini muhim ishga yo'naltiring: hujjatlarni AI tahlil qilsin, bo'limlarga to'g'ri tarqatsin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white px-10 text-blue-700 shadow-2xl hover:bg-slate-100"
              onClick={() => window.open("https://hujjatplus.uz", "_blank")}
            >
              Try Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent px-10 text-white hover:bg-white/10"
              onClick={() => window.location.href = "mailto:hello@hujjatplus.uz"}
            >
              Biz bilan bog'lanish
            </Button>
          </div>
          <p className="text-white/70 mt-6 text-sm">
            Demo bepul • Tez joriy etish • Korporativ moslashuv
          </p>
        </div>
      </div>
    </section>
  );
}