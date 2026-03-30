import { Sparkles } from "lucide-react";

export function Footer() {
  const footerLinks = [
    {
      title: "Mahsulot",
      links: [
        { label: "Imkoniyatlar", href: "#features" },
        { label: "Qanday ishlaydi", href: "#how-it-works" },
        { label: "Natijalar", href: "#benefits" },
      ],
    },
    {
      title: "Kompaniya",
      links: [
        { label: "Nega biz?", href: "#why-us" },
        { label: "Demo", href: "#demo" },
        { label: "Aloqa", href: "mailto:hello@hujjatplus.uz" },
      ],
    },
  ];

  return (
    <footer className="bg-slate-950 pb-8 pt-16 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">HujjatPlus</span>
            </div>
            <p className="mb-6 max-w-md text-slate-400">
              AI yordamida hujjatlarni tahlil qiladigan va to'g'ri bo'limga yo'naltiradigan zamonaviy platforma.
            </p>
            <a href="mailto:hello@hujjatplus.uz" className="text-sm text-blue-300 hover:text-blue-200">
              hello@hujjatplus.uz
            </a>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 font-semibold text-white">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2026 HujjatPlus. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#demo" className="transition-colors hover:text-white">Demo</a>
              <a href="#contact" className="transition-colors hover:text-white">Aloqa</a>
              <a href="https://hujjatplus.uz" className="transition-colors hover:text-white">Sayt</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}