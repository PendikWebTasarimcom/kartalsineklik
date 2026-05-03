const testimonials = [
  {
    name: "Kemal Y.",
    location: "Kartal, İstanbul",
    role: "Daire Sahibi",
    text: "Ölçüm için gelen tekniker oldukça titizdi. Üç pencerem farklı boyutlardaydı; hepsi milimetrik uydu. Montajdan üç ay geçti, en ufak bir sorun yok.",
    rating: 5,
  },
  {
    name: "Selin A.",
    location: "Maltepe, İstanbul",
    role: "Villa Sahibi",
    text: "Honeycomb perde için araştırma yaptım, üç firmadan teklif aldım. Fenetre Systems hem fiyat hem kalite anlamında öne çıktı. Isı farkını ilk haftada hissettim.",
    rating: 5,
  },
  {
    name: "Murat B.",
    location: "Pendik, İstanbul",
    role: "Ofis Yöneticisi",
    text: "On beş odamıza jaluzi perde taktırdık. Ekip öğleden önce geldi, akşama kalmadan bitti. Bütçemizi aşmadan istediklerimizi aldık.",
    rating: 5,
  },
  {
    name: "Aslı K.",
    location: "Kartal, İstanbul",
    role: "Kiracı",
    text: "Zip perde teras için mükemmel. Rüzgârlı havalarda bile sızıntı yok. Komşularım sordu, hepsine önerdim. Montaj bir saatte bitti.",
    rating: 5,
  },
];

const trust = [
  { label: "Tamamlanan Proje", val: "500+" },
  { label: "Garanti Süresi", val: "2 Yıl" },
  { label: "Üretim Yeri", val: "Türkiye" },
  { label: "Hizmet Bölgesi", val: "8 İlçe" },
  { label: "Kurulum Süresi", val: "1–4 Saat" },
  { label: "Müşteri Memnuniyeti", val: "%97" },
];

export default function TrustSignals() {
  return (
    <section
      id="guven"
      className="section-pad bg-gradient-to-br from-[#f6fbf6] to-white"
      aria-labelledby="guven-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Güven Kanıtları
          </span>
          <h2
            id="guven-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Rakamlar ve Müşteri Yorumları
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Yaptığımız işi en iyi müşterilerimiz anlatır.
            Teslim ettiğimiz her proje, bu güvenin yeni bir katmanıdır.
          </p>
        </div>

        {/* Sayaçlar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-14">
          {trust.map((t) => (
            <div
              key={t.label}
              className="bg-white rounded-xl p-4 text-center border border-gray-100 shadow-sm"
            >
              <div className="text-2xl font-extrabold text-primary mb-1">{t.val}</div>
              <div className="text-xs text-gray-500">{t.label}</div>
            </div>
          ))}
        </div>

        {/* Yorumlar */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-4"
            >
              {/* Yıldızlar */}
              <div className="flex gap-0.5" aria-label={`${t.rating} yıldız`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#83bd81"
                    aria-hidden="true"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <div className="font-bold text-dark text-sm">{t.name}</div>
                <div className="text-xs text-gray-400">
                  {t.role} · {t.location}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sertifika / güven rozetleri */}
        <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h3 className="text-center font-bold text-dark mb-6 text-lg">
            Kalite Güvencesi &amp; Belgeler
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              "ISO 9001:2015",
              "TSE Uygunluk",
              "2 Yıl Garanti",
              "Türkiye Üretimi",
              "Sertifikalı Montaj",
            ].map((b) => (
              <div
                key={b}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#83bd81"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-dark">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
