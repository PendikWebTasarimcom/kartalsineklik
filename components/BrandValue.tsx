const values = [
  {
    num: "01",
    title: "Türkiye Üretimi",
    desc: "Gebze'deki 2.000 m² kapalı alanda, yerli hammadde ve ithal profil çeliğiyle üretim yapılır. Her parti, sevkiyat öncesi kalite testine tabi tutulur.",
  },
  {
    num: "02",
    title: "Ölçüye Özel İmalat",
    desc: "Stok ürün satmıyoruz. Pencere açıklığınız milimetrik ölçülenerek sipariş üretimi gerçekleştirilir. Fazlalık ya da eksiklik söz konusu değildir.",
  },
  {
    num: "03",
    title: "Demonte &amp; Güvenli Teslimat",
    desc: "Ürünler özel köpük ve karton ambalajla korunur; demonte hâlde taşınır. Kartal ve çevre ilçelerde nakliye ücretsiz uygulanır.",
  },
  {
    num: "04",
    title: "Aynı Gün Montaj",
    desc: "Deneyimli montaj ekibimiz randevu günü gelir, kurulumu tamamlar ve sonucu sizinle birlikte kontrol eder. Ekstra bekleme süresi yoktur.",
  },
  {
    num: "05",
    title: "2 Yıl Ürün Garantisi",
    desc: "Tüm sistemler üretici hatasına karşı 24 ay boyunca güvence altındadır. Garanti kapsamındaki arızalar ücretsiz onarılır ya da ürün yenisiyle değiştirilir.",
  },
  {
    num: "06",
    title: "Satış Sonrası Destek",
    desc: "Kurulum bittikten sonra da yanınızdayız. WhatsApp hattımız üzerinden servis talebi oluşturabilir, teknik destek alabilirsiniz.",
  },
];

export default function BrandValue() {
  return (
    <section
      id="marka-degeri"
      className="section-pad bg-gradient-to-br from-[#f6fbf6] to-white"
      aria-labelledby="marka-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Sol: metin */}
          <div>
            <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4">
              Marka Değeri
            </span>
            <h2
              id="marka-baslik"
              className="text-3xl sm:text-4xl font-extrabold text-dark mb-5"
            >
              Neden{" "}
              <span className="text-primary">Fenetre Systems</span>?
            </h2>

            <div className="prose-content">
              <p>
                Piyasada onlarca sineklik ve perde firması varken{" "}
                <strong>Fenetre Systems</strong>'i ayrıştıran yalnızca
                tasarım değil, üretim sürecinin her halkasındaki
                titizliktir. Profil hammaddesi seçiminden kumaş dokusuna,{" "}
                <em>kaynak noktasından</em> boya katmanına dek her adım
                belgelenmiş prosedürlerle yürütülür.
              </p>
              <p>
                Kartal'daki konut ve iş yeri sahipleri,{" "}
                <u>yıllarca hizmet verecek bir sistem</u> kurduklarını
                bilerek sipariş verir. Bu güven boşlukta oluşmaz; arka
                planda çalışan kalite kontrol ekibi ve hammadde
                sertifikaları sayesinde şekillenir.
              </p>
              <p>
                Marka değerini rakamlarla desteklemek istediğimizde tablo
                açıktır: yüzlerce tamamlanan proje, sıfıra yakın iade
                oranı ve uzun vadeli müşteri memnuniyeti.
              </p>
            </div>

            {/* Tablo */}
            <div className="prose-content mt-6">
              <table>
                <thead>
                  <tr>
                    <th>Kriter</th>
                    <th>Fenetre Systems</th>
                    <th>Piyasa Ortalaması</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Üretim yeri</td>
                    <td><strong>Türkiye / Gebze</strong></td>
                    <td>Çoğunlukla ithal</td>
                  </tr>
                  <tr>
                    <td>Ölçü hassasiyeti</td>
                    <td><strong>±1 mm</strong></td>
                    <td>±5 mm</td>
                  </tr>
                  <tr>
                    <td>Garanti süresi</td>
                    <td><strong>2 yıl</strong></td>
                    <td>6–12 ay</td>
                  </tr>
                  <tr>
                    <td>Montaj dahil mi?</td>
                    <td><strong>Evet</strong></td>
                    <td>Ek ücret</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Sağ: değer kartları */}
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <div
                key={v.num}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-extrabold text-primary/20 mb-2">
                  {v.num}
                </div>
                <h3
                  className="font-bold text-dark mb-2 text-sm"
                  dangerouslySetInnerHTML={{ __html: v.title }}
                />
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
