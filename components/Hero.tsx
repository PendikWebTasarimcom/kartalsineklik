import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#f0f9ef] via-white to-[#eaf4f8] pt-12 pb-16 md:pt-20 md:pb-24"
      aria-label="Kartal Sineklik Ana Bölüm"
    >
      {/* Dekoratif daireler */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-48 h-48 rounded-full bg-primary/5"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Sol: metin */}
          <div>
            {/* Rozet */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-xs px-3 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Kartal &amp; Çevre İlçelerde Profesyonel Montaj
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-dark leading-tight mb-5">
              <span className="block">
                <strong>Kartal Sineklik</strong>
              </span>
              <span className="block text-primary mt-1">
                Fenetre Systems ile
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-dark/80 mt-1">
                Pencereleriniz Artık Farklı
              </span>
            </h1>

            <div className="prose-content">
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-3">
                Gebze'deki üretim tesisimizden çıkan{" "}
                <strong>plise sineklik, jaluzi perde</strong> ve{" "}
                <em>honeycomb sistemler</em>; Kartal'ın her mahallesi ile
                çevre ilçelere <u>demonte ve ambalajlı</u> şekilde ulaşır.
                Montaj ekibimiz aynı gün kurulum yapar.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Yılların birikimiyle şekillenen{" "}
                <strong>Fenetre Systems</strong> markası; hammadde seçiminden
                son vidaya kadar her aşamada kalite güvencesi sunar. Çünkü bir
                pencere sistemi yalnızca işlevsel değil,{" "}
                <em>mekânın ruhuna dokunan</em> bir unsur olmalıdır.
              </p>
            </div>

            {/* İstatistikler */}
            <div className="grid grid-cols-3 gap-4 mt-7 mb-8">
              {[
                { val: "8+", label: "Ürün Kategorisi" },
                { val: "500+", label: "Tamamlanan Proje" },
                { val: "2 Yıl", label: "Ürün Garantisi" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-white rounded-xl p-3 text-center shadow-sm border border-gray-100"
                >
                  <div className="text-2xl font-extrabold text-primary">
                    {s.val}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTA butonlar */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+905403363873"
                className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Ücretsiz Ölçü Al
              </a>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20Kartal%20sineklik%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white hover:bg-gray-50 text-dark font-bold px-6 py-3 rounded-xl shadow-md border border-gray-200 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#25D366"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                WhatsApp Teklif
              </a>
            </div>

            {/* İç link grubu */}
            <p className="mt-5 text-xs text-gray-400">
              Hızlı erişim:{" "}
              <Link href="/" className="text-primary hover:underline font-medium">sineklik</Link>
              {" · "}
              <Link href="/" className="text-primary hover:underline font-medium">kartal sineklik</Link>
              {" · "}
              <Link href="/" className="text-primary hover:underline font-medium">plise perde</Link>
              {" · "}
              <Link href="/" className="text-primary hover:underline font-medium">sineklik kartal</Link>
            </p>
          </div>

          {/* Sağ: görsel kart */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              {/* Placeholder görsel alanı */}
              <div className="w-full h-72 sm:h-80 lg:h-96 bg-gradient-to-br from-primary/20 to-primary/5 flex flex-col items-center justify-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#83bd81"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                </div>
                <p className="text-primary font-semibold text-sm">
                  Fenetre Systems
                </p>
                <p className="text-gray-400 text-xs text-center px-4">
                  Ürün görseli yakında eklenecektir
                </p>
              </div>

              {/* Alt bilgi kartı */}
              <div className="p-4 flex items-center gap-3 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#83bd81"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-dark">
                    Türkiye Üretimi · Gebze / Kocaeli
                  </p>
                  <p className="text-xs text-gray-500">
                    Fenetre Systems markasıyla güvenceli üretim
                  </p>
                </div>
              </div>
            </div>

            {/* Dekoratif badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              Montaj Dahil
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
