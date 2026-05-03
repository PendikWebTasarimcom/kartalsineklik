"use client";

import { useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Ürünlerimiz", href: "#urunler" },
  { label: "Marka Değeri", href: "#marka-degeri" },
  { label: "Nasıl Çalışırız", href: "#surec" },
  { label: "Hizmet Bölgeleri", href: "#hizmet-bolgeleri" },
  { label: "Sıkça Sorulanlar", href: "#sss" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-base leading-none">K</span>
            </div>
            <div className="leading-tight">
              <span className="block font-bold text-dark text-sm">Kartal Sineklik</span>
              <span className="block text-[10px] text-gray-400 font-medium">Fenetre Systems</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Ana menü">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="tel:+905403363873"
            className="hidden lg:flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            aria-label="Hemen Ara"
          >
            <Phone size={15} />
            0540 336 3873
          </a>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 rounded-md text-dark"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2" aria-label="Mobil menü">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-2.5 px-3 rounded-md text-sm font-medium text-gray-700 hover:bg-primary-light hover:text-dark transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+905403363873"
            className="mt-3 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-semibold text-sm"
          >
            <Phone size={15} />
            0540 336 3873 — Hemen Ara
          </a>
        </div>
      )}
    </header>
  );
}
