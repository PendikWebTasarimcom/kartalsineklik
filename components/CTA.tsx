import Link from "next/link";

export default function CTA() {
  return (
    <section
      id="iletisim"
      className="section-pad bg-gradient-to-br from-primary to-[#6aaa68]"
      aria-labelledby="cta-baslik"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Başlık */}
        <h2
          id="cta-baslik"
          className="text-3xl sm:text-4xl font-extrabold mb-4"
        >
          Kartal&apos;da Sineklik İçin<br />
          Hemen Ücretsiz Ölçüm Alın
        </h2>
        <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          Evinizdeki tüm pencereleri tek seferde ölçüyoruz.
          Teklif veriyoruz. Üretiyoruz. Kuruyoruz.
          Hiçbir aşamada ekstra ücret talep etmiyoruz.
        </p>

        {/* Butonlar */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <a
            href="tel:+905403363873"
            className="flex items-center gap-2 bg-white text-primary font-bold px-7 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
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
            0540 336 3873 — Ara
          </a>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20Kartal%20sineklik%20montaj%C4%B1%20i%C3%A7in%20%C3%BCcretsiz%20%C3%B6l%C3%A7%C3%BCm%20randevusu%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20b859] text-white font-bold px-7 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="white"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>
            WhatsApp ile Mesaj Gönder
          </a>
        </div>

        {/* İletişim bilgileri */}
        <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm mb-8">
          <a href="mailto:info@fenetresystems.com" className="hover:text-white transition-colors flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            info@fenetresystems.com
          </a>
          <span className="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            Cumhuriyet Mah. 2233 Sok. No:4/A Gebze / Kocaeli
          </span>
        </div>

        {/* Bayilik */}
        <div className="bg-white/10 rounded-2xl p-5 max-w-lg mx-auto">
          <p className="font-bold text-white mb-2">Bayilik Fırsatı</p>
          <p className="text-white/80 text-sm mb-4">
            Bölgenizde Fenetre Systems bayiliği almak ister misiniz?
            Ayrıntılar için WhatsApp hattımıza yazın.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20Fenetre%20Systems%20bayili%C4%9Fi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Bayilik İçin WhatsApp
          </a>
        </div>

        {/* İç linkler */}
        <p className="mt-8 text-white/60 text-xs">
          <Link href="/" className="hover:text-white underline">Plise Sineklik</Link>
          {" · "}
          <Link href="/" className="hover:text-white underline">Kartal Sineklik Fiyatları</Link>
          {" · "}
          <Link href="/" className="hover:text-white underline">Jaluzi Perde Kartal</Link>
          {" · "}
          <Link href="/" className="hover:text-white underline">Honeycomb Perde</Link>
          {" · "}
          <Link href="/" className="hover:text-white underline">Sineklik Montaj</Link>
        </p>
      </div>
    </section>
  );
}
