import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { href: "#features", label: "Imkoniyatlar" },
    { href: "#how-it-works", label: "Qanday ishlaydi" },
    { href: "#benefits", label: "Natijalar" },
    { href: "#demo", label: "Demo" },
    { href: "#why-us", label: "Nega biz?" },
    { href: "#contact", label: "Aloqa" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <img src="/assets/logo.svg" alt="HujjatPlus" className="h-8 w-auto" width={120} height={32} />
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-700">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Button
              className="bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => window.open("https://hujjatplus.uz", "_blank")}
            >
              Try Demo
            </Button>
          </div>

          <button
            className="md:hidden rounded-md p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menyu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 py-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="mt-2 w-full bg-blue-600 text-white hover:bg-blue-700"
                onClick={() => window.open("https://hujjatplus.uz", "_blank")}
              >
                Try Demo
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}