const cases = [
  {
    type: "Konut",
    title: "Daire &amp; Villa Projeleri",
    items: [
      "Balkon ve teras kapılarında plise sineklik",
      "Mutfak penceresine sabit alüminyum çerçeveli sineklik",
      "Yatak odası için honeycomb karartma perdesi",
      "Çocuk odası pencerelerine çift katlı plise",
    ],
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  {
    type: "Ofis",
    title: "Kurumsal &amp; Ticari Alanlar",
    items: [
      "Güney cephe ofislerde jaluzi perde ile ısı yönetimi",
      "Açık ofis planında zip perde ile bölümleme",
      "Toplantı odası için motorlu düet perde",
      "Giriş holü büyük cam cephesinde zip perde",
    ],
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    type: "Teras / Dış Mekân",
    title: "Pergola &amp; Balkon Kapatma",
    items: [
      "Teras pergolaları için zip perde sistemi",
      "Rüzgâra karşı tam kapama çözümü",
      "Motorlu kontrol — akıllı ev entegrasyonu",
      "UV dayanımlı dış mekân kumaşı",
    ],
    color: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-700",
  },
  {
    type: "Otel &amp; AVM",
    title: "Misafirperverlik &amp; Perakende",
    items: [
      "Otel odaları için blackout honeycomb",
      "AVM mağaza vitrinine jaluzi perde",
      "Lobi cam cephesine özel zip perde",
      "Sesli ve termal konfor katmanı",
    ],
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
];

export default function Applications() {
  return (
    <section
      id="uygulamalar"
      className="section-pad bg-white"
      aria-labelledby="uygulamalar-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Uygulama Örnekleri
          </span>
          <h2
            id="uygulamalar-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Her Mekâna Uygun Çözüm
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Sineklik ve perde sistemleri yalnızca konutlara özgü değildir.
            Kurumsal binalar, otelcilik tesisleri ve dış mekân projelerinde
            de aynı kalite standartlarında hizmet veriyoruz.
          </p>
        </div>

        {/* Uygulama kartları */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {cases.map((c) => (
            <div
              key={c.type}
              className={`rounded-2xl p-7 border ${c.color} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${c.badge}`}
                >
                  {c.type}
                </span>
              </div>
              <h3
                className="text-lg font-bold text-dark mb-4"
                dangerouslySetInnerHTML={{ __html: c.title }}
              />
              <ul className="space-y-2">
                {c.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#83bd81"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* İçerik blok */}
        <div className="prose-content max-w-4xl mx-auto">
          <h3>
            <strong>Kartal</strong>&apos;daki Konut Stoku ve Sineklik Talebi
          </h3>
          <p>
            Kartal, İstanbul&apos;un en hızlı dönüşen ilçeleri arasında
            yer alır. Sahil kenarındaki eski yapı stoku giderek yerini
            yeni konut projelerine bırakıyor; bu durum, <u>kaliteli
            pencere sistemi talebini</u> doğrudan yukarı çekiyor.
            Yeni binalar modern pencere doğramalarıyla teslim edilse de
            sineklik ve perde sistemleri çoğunlukla ayrıca temin edilir.
          </p>
          <p>
            Orhantepe, Soğanlık, Cevizli ve Petrol İş mahallelerinde
            yoğunlaşan kentsel dönüşüm projeleri, her yıl binlerce yeni
            daireye sineklik ve perde sistemi kazandırılması anlamına gelir.
            <em>Bu talep boşluğunu</em> yerel üretim ve hızlı teslimat
            kapasitesiyle karşılayan tek firma olmak, Fenetre Systems&apos;in
            bölgedeki konumunu güçlendiriyor.
          </p>

          <h3>Sıkça Karşılaştığımız Senaryolar</h3>
          <ul>
            <li><strong>Daire tadilat sürecinde</strong> plise sineklik ve plise perde birlikte sipariş verilir.</li>
            <li><strong>Balkon kapatma projelerinde</strong> zip perde ön plana çıkar; rüzgâr ve sinek engeli tek sistemde çözülür.</li>
            <li><strong>Yazlık kullanım için</strong> sadece sineklik yeterli olurken, yıl boyu yaşanan dairelerde enerji tasarruflu honeycomb tercih edilir.</li>
            <li><strong>Ofis yenileme projelerinde</strong> ise jaluzi perde ile ışık ve mahremiyet dengesi kurulur.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
