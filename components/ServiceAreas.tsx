import Link from "next/link";

const areas = [
  {
    name: "Kartal",
    tag: "Ana Hizmet Bölgesi",
    desc: "Orhantepe, Uğur Mumcu, Esentepe, Cevizli, Soğanlık ve sahil mahallelerinin tamamında aynı gün ölçüm ve 24 saat içi montaj imkânı.",
    distance: "0 km",
    highlight: true,
  },
  {
    name: "Maltepe",
    tag: "Birincil Bölge",
    desc: "Bağlarbaşı, Başıbüyük ve sahil hattına uzanan mahallelerde düzenli servis güzergâhı mevcuttur.",
    distance: "~8 km",
    highlight: false,
  },
  {
    name: "Pendik",
    tag: "Birincil Bölge",
    desc: "Kurtköy, Yenişehir ve Kaynarca dahil tüm Pendik mahallelerine hafta içi teslimat gerçekleştirilir.",
    distance: "~12 km",
    highlight: false,
  },
  {
    name: "Tuzla",
    tag: "İkincil Bölge",
    desc: "Tersane bölgesi konutları ve yeni yapı stokunun yoğun olduğu Aydınlı-İçmeler hattında servis verilir.",
    distance: "~20 km",
    highlight: false,
  },
  {
    name: "Sultanbeyli",
    tag: "İkincil Bölge",
    desc: "Merkez ve çevre mahallelerde talep yoğunluğuna bağlı olarak haftalık teslimat planı oluşturulur.",
    distance: "~15 km",
    highlight: false,
  },
  {
    name: "Ataşehir",
    tag: "İkincil Bölge",
    desc: "Yüksek katlı konut projelerinde hem sineklik hem enerji perde sistemleri kurulumu yapılmaktadır.",
    distance: "~18 km",
    highlight: false,
  },
  {
    name: "Kadıköy",
    tag: "Üçüncü Bölge",
    desc: "Tarihi yapı stoku ve modern dönüşüm projelerine uygun ölçü odaklı sineklik sistemleri sunulmaktadır.",
    distance: "~22 km",
    highlight: false,
  },
  {
    name: "Gebze",
    tag: "Üretim Merkezi",
    desc: "Fabrikamızın bulunduğu Gebze ve çevre mahallelerde hem üretim hem de montaj ekibi doğrudan hizmet verir.",
    distance: "~25 km",
    highlight: false,
  },
];

export default function ServiceAreas() {
  return (
    <section
      id="hizmet-bolgeleri"
      className="section-pad bg-white"
      aria-labelledby="bolge-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Hizmet Bölgeleri
          </span>
          <h2
            id="bolge-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Kartal ve Çevre İlçeler
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Gebze fabrikamızdan çıkan her sipariş, Anadolu yakasının
            sekiz ilçesine planlanmış güzergâhlarla ulaşır. Teslimat
            maliyeti Kartal içinde sıfırdır; diğer ilçelerde sipariş
            büyüklüğüne göre belirlenir.
          </p>
        </div>

        {/* Bölge kartları */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {areas.map((a) => (
            <div
              key={a.name}
              className={`rounded-2xl p-6 border transition-shadow hover:shadow-md ${
                a.highlight
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-white border-gray-100"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    a.highlight
                      ? "bg-white/20 text-white"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  {a.tag}
                </span>
                <span
                  className={`text-xs font-mono ${
                    a.highlight ? "text-white/80" : "text-gray-400"
                  }`}
                >
                  {a.distance}
                </span>
              </div>
              <h3
                className={`text-xl font-extrabold mb-2 ${
                  a.highlight ? "text-white" : "text-dark"
                }`}
              >
                {a.name}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  a.highlight ? "text-white/90" : "text-gray-500"
                }`}
              >
                {a.desc}
              </p>
            </div>
          ))}
        </div>

        {/* İçerik */}
        <div className="prose-content max-w-4xl mx-auto">
          <h3>
            Kartal Bölgesinde <strong>Sineklik Pazarı</strong>
          </h3>
          <p>
            TÜİK verilerine göre Kartal'ın nüfusu 450.000&apos;i aşmış
            durumda. Konut sayısı 180.000 civarında seyrederken bunun
            yaklaşık yüzde kırkı 20 yılı geçmiş yapı stokuna ait.
            <strong> Bu yaş grubundaki yapılarda</strong> sineklik sistemleri
            ya hiç yok ya da ömrünü tüketmiş durumda. Yenileme talebi,
            yeni konut talebini belirgin biçimde geride bırakıyor.
          </p>
          <p>
            Maltepe ve Pendik&apos;teki yüksek katlı konut projelerinde ise
            sineklik ve güneş kontrolü perdeleri genellikle daire tesliminden
            sonra birlikte sipariş edilir. <em>Bu iki ilçede ortalama sipariş
            büyüklüğü</em>, Kartal içindeki tekil siparişlerin iki katına
            ulaşıyor.
          </p>

          <h3>Teslimat &amp; Lojistik Tablosu</h3>
          <table>
            <thead>
              <tr>
                <th>Bölge</th>
                <th>Teslimat Süresi</th>
                <th>Nakliye</th>
                <th>Montaj</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Kartal</strong></td>
                <td>24 saat içinde</td>
                <td>Ücretsiz</td>
                <td>Dahil</td>
              </tr>
              <tr>
                <td>Maltepe</td>
                <td>1–2 iş günü</td>
                <td>Ücretsiz (500₺+ sipariş)</td>
                <td>Dahil</td>
              </tr>
              <tr>
                <td>Pendik</td>
                <td>1–2 iş günü</td>
                <td>Sipariş büyüklüğüne göre</td>
                <td>Dahil</td>
              </tr>
              <tr>
                <td>Tuzla / Sultanbeyli</td>
                <td>2–3 iş günü</td>
                <td>Sipariş büyüklüğüne göre</td>
                <td>Dahil</td>
              </tr>
              <tr>
                <td>Diğer İlçeler</td>
                <td>3–5 iş günü</td>
                <td>Belirtilir</td>
                <td>Dahil</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* İç linkler */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            Bölgenizdeki{" "}
            <Link href="/" className="text-primary hover:underline font-semibold">
              sineklik kartal
            </Link>{" "}
            hizmetimiz için hemen iletişime geçin.
          </p>
        </div>
      </div>
    </section>
  );
}
