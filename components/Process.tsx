const steps = [
  {
    num: "1",
    title: "İletişim & Bilgi Toplama",
    desc: "Telefon veya WhatsApp üzerinden ulaşırsınız. Adresiniz, pencere sayısı ve beklentileriniz kısaca paylaşılır. Ön fiyat tahmini dakikalar içinde iletilir.",
    detail: "WhatsApp: 0540 336 3873",
  },
  {
    num: "2",
    title: "Yerinde Ücretsiz Ölçüm",
    desc: "Teknik personelimizyerinize gelir. Her pencere açıklığı lazer metreyle ölçülür; mevcut çerçeve yapısı ve montaj yöntemi belirlenir.",
    detail: "Kartal içi ücretsiz",
  },
  {
    num: "3",
    title: "Teklif & Ürün Seçimi",
    desc: "Ölçüm sonrası kalemli fiyat teklifi hazırlanır. Hangi ürünün hangi pencereye daha uygun olduğu size açıklanır; karar tamamen size bırakılır.",
    detail: "Yazılı teklif — baskı yok",
  },
  {
    num: "4",
    title: "Sipariş & Fabrika Üretimi",
    desc: "Siparişiniz Gebze fabrikasına iletilir. CNC hatları devreye girer; ölçülerinize özgü profiller ve kumaşlar işlenir. Ortalama üretim süresi 3–5 iş günüdür.",
    detail: "Stok değil, özel üretim",
  },
  {
    num: "5",
    title: "Teslim & Montaj",
    desc: "Ürünler ambalajlı biçimde adresinize ulaşır. Aynı ekip kurulumu tamamlar. Her sistemi birlikte test eder, soruları yanıtlar.",
    detail: "Montaj dahil, ek ücret yok",
  },
  {
    num: "6",
    title: "Garanti & Destek",
    desc: "Teslim sonrası ürünler 2 yıl garanti kapsamındadır. Herhangi bir sorun yaşarsanız WhatsApp üzerinden servis talebi oluşturabilirsiniz.",
    detail: "2 yıl garanti",
  },
];

export default function Process() {
  return (
    <section
      id="surec"
      className="section-pad bg-gradient-to-b from-white to-[#f6fbf6]"
      aria-labelledby="surec-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Çalışma Süreci
          </span>
          <h2
            id="surec-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            İlk Aramadan Montaja 6 Adım
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Sizi bekletmeyiz. Altı net aşamadan oluşan sürecimiz,
            tahmini süreleriyle birlikte tamamen şeffaf biçimde paylaşılır.
          </p>
        </div>

        {/* Adımlar */}
        <div className="relative">
          {/* Dikey çizgi (masaüstü) */}
          <div
            className="hidden lg:block absolute left-1/2 -translate-x-0.5 top-6 bottom-6 w-0.5 bg-primary/20"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-8">
            {steps.map((s, i) => (
              <div
                key={s.num}
                className={`flex flex-col lg:flex-row gap-6 items-start ${
                  i % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* İçerik */}
                <div
                  className={`flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm ${
                    i % 2 !== 0 ? "lg:text-right" : ""
                  }`}
                >
                  <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded mb-2">
                    {s.detail}
                  </div>
                  <h3 className="font-bold text-dark mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>

                {/* Numara dairesi */}
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-extrabold text-lg shrink-0 z-10 shadow-md">
                  {s.num}
                </div>

                {/* Boş taraf */}
                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Alt CTA */}
        <div className="mt-14 text-center">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20sineklik%20montaj%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all hover:-translate-y-0.5"
          >
            Süreci Başlat — WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
