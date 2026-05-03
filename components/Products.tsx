import Link from "next/link";

const products = [
  {
    id: "sineklik",
    title: "Sineklik",
    anchor: "sineklik",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9M15 21V9"/>
      </svg>
    ),
    desc: "Sabit veya sürgülü çerçeveli modelleriyle her pencere tipine uyum sağlar. Fiberglas ve galvanize çelik ağ seçenekleri mevcuttur.",
    features: ["Çift taraflı tam kapatma", "PVC veya alüminyum çerçeve", "Boyut bağımsız üretim"],
    badge: "En Çok Tercih",
  },
  {
    id: "plise-sineklik",
    title: "Plise Sineklik",
    anchor: "plise-sineklik",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
      </svg>
    ),
    desc: "Kullanılmadığında neredeyse görünmez hâle gelir. Alüminyum alt/üst profil ve özel dokuma kumaş kombinasyonuyla uzun ömürlü bir seçenek.",
    features: ["Katlanabilir akordeon yapı", "Alüminyum profil gövde", "Her renge boyama imkânı"],
    badge: "Premium",
  },
  {
    id: "plise-perde",
    title: "Plise Perde",
    anchor: "plise-perde",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 3h16v2H4zM6 5v16M18 5v16M4 21h16"/>
      </svg>
    ),
    desc: "Işık geçirgenliğini kademeli olarak ayarlayan plise perde, sade tasarımıyla ofis ve konut mekânlarında tercih edilen modern bir çözümdür.",
    features: ["Opak / yarı saydam seçenek", "Tek veya çift kat kumaş", "Sertifikalı güneş kontrolü"],
    badge: null,
  },
  {
    id: "jaluzi-perde",
    title: "Jaluzi Perde",
    anchor: "jaluzi-perde",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h18M3 10h18M3 14h18M3 18h18"/>
      </svg>
    ),
    desc: "Alüminyum lamellerinin açısını istediğiniz gibi ayarlayabilirsiniz. Gün boyunca ışığı yönetmek için kurumsal mekânlarda yoğunlukla kullanılır.",
    features: ["16–25 mm lamel genişliği", "100+ renk paleti", "Motorlu seçenek mevcut"],
    badge: null,
  },
  {
    id: "duet-perde",
    title: "Düet Perde",
    anchor: "duet-perde",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="18" rx="2"/>
        <path d="M12 3v18"/>
      </svg>
    ),
    desc: "Şerit ve kumaşın iç içe geçtiği ikili yapıyla hem aydınlık hem de karanlık bölge oluşturabilirsiniz. Zebra perde olarak da bilinir.",
    features: ["Şeffaf + opak şerit kombinasyonu", "Zincirli veya motorlu çekim", "Rulo mekanizmalı kompakt kasa"],
    badge: "Yeni",
  },
  {
    id: "honeycomb-perde",
    title: "Honeycomb Perde",
    anchor: "honeycomb-perde",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/>
      </svg>
    ),
    desc: "Petek yapısı içinde hava boşluğu oluşturarak ısı yalıtımı sağlar. Enerji tasarrufunu doğrudan destekleyen tek perde türüdür.",
    features: ["Tek / çift hücre seçeneği", "Ses yalıtımı desteği", "Enerji verimlilik sertifikası"],
    badge: "Enerji Tasarrufu",
  },
  {
    id: "zip-perde",
    title: "Zip Perde",
    anchor: "zip-perde",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v20M4 12h16"/>
        <path d="M4 4l16 16M20 4L4 20"/>
      </svg>
    ),
    desc: "Fermuar kılavuz sistemi sayesinde rüzgâr ve ışığa karşı maksimum direnç sunar. Teras, pergola ve balkon kapatma projelerinin vazgeçilmez çözümüdür.",
    features: ["Dışarıdan sıfır ışık sızıntısı", "Rüzgâra dayanıklı fermuar ray", "Motorlu ve akıllı ev uyumlu"],
    badge: "Dış Mekân",
  },
];

export default function Products() {
  return (
    <section
      id="urunler"
      className="section-pad bg-white"
      aria-labelledby="urunler-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Ürün Kataloğu
          </span>
          <h2
            id="urunler-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Kartal Sineklik &amp; Perde Sistemleri
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Fenetre Systems çatısı altında üretilen her ürün, bölgenizin iklim
            koşullarına ve mimari yapısına göre tasarlanır.{" "}
            <strong>Yedi farklı kategori</strong>de sunulan bu çözümler,
            standart pencereden geniş cepheye kadar her ölçüye uyarlanır.
          </p>
        </div>

        {/* Ürün grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <article
              key={p.id}
              id={p.anchor}
              className="relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all p-6 flex flex-col gap-4"
            >
              {p.badge && (
                <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {p.badge}
                </span>
              )}
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                {p.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-dark mb-1">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </div>
              <ul className="space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#83bd81"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-3 border-t border-gray-100">
                <a
                  href={`https://wa.me/905403363873?text=Merhaba%2C%20${encodeURIComponent(p.title)}%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold py-2 rounded-lg transition-colors"
                >
                  Fiyat Teklifi Al
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* İç linkler */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-400">
            Tüm bilgiler için:{" "}
            <Link href="/" className="text-primary hover:underline font-semibold">
              Kartal Sineklik
            </Link>
            {" · "}
            <Link href="/" className="text-primary hover:underline font-semibold">
              Plise Sineklik Kartal
            </Link>
            {" · "}
            <Link href="/" className="text-primary hover:underline font-semibold">
              Honeycomb Perde
            </Link>
            {" · "}
            <Link href="/" className="text-primary hover:underline font-semibold">
              Zip Perde Kartal
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
