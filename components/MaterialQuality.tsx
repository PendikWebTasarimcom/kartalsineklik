const materials = [
  {
    name: "Fiberglas Ağ",
    spec: "18×16 mesh / inç",
    use: "Sineklik",
    desc: "Işığı ve hava akışını kısıtlamadan böcek geçişini tamamen engeller. Korozyona ve UV&apos;ye karşı dayanımı çelik ağın çok üzerindedir.",
    color: "border-l-green-400",
  },
  {
    name: "6063-T5 Alüminyum",
    spec: "1,2–1,5 mm et kalınlığı",
    use: "Profil / Çerçeve",
    desc: "Deniz iklimine dayanıklı alaşım sınıfıdır. Toz boya kaplaması elektrostatik yöntemle yapılır; kaplamanın ayrılması bu proseste mümkün değildir.",
    color: "border-l-blue-400",
  },
  {
    name: "Polyester Dokuma Kumaş",
    spec: "100–200 g/m² aralığı",
    use: "Plise / Honeycomb",
    desc: "Avrupa kaynaklı bu kumaşlar EN 13501 yangın sınıflandırmasına tabidir. Güneş kontrol değeri (SC) 0,38–0,65 arasında değişir.",
    color: "border-l-orange-400",
  },
  {
    name: "PVC Fermuar Ray",
    spec: "Çift kanal / 6 mm",
    use: "Zip Perde",
    desc: "Zip perde sisteminde rüzgâra karşı gerçek engeli oluşturan unsur bu raydır. Nem ve tuz atmosferine karşı %100 inert malzemeden üretilir.",
    color: "border-l-purple-400",
  },
  {
    name: "Fiberglas Petek Hücre",
    spec: "5 mm / 10 mm hücre",
    use: "Honeycomb Perde",
    desc: "Petek boşluğundaki havanın termal direnci, perde katmanına ek R-0,4 değer kazandırır. Bu doğrudan ısıtma-soğutma giderine yansır.",
    color: "border-l-teal-400",
  },
  {
    name: "Galvanize Çelik Yay",
    spec: "0,5 mm / paslanmaz",
    use: "Rulo Mekanizma",
    desc: "Rulo sinekliklerde ve perde kasalarında kullanılır. Günlük 30 açma-kapama döngüsünde 10 yıl ömür garantisine sahiptir.",
    color: "border-l-gray-400",
  },
];

export default function MaterialQuality() {
  return (
    <section
      id="malzeme-kalitesi"
      className="section-pad bg-gradient-to-b from-[#f6fbf6] to-white"
      aria-labelledby="malzeme-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Ürün Kalitesi
          </span>
          <h2
            id="malzeme-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Malzeme Kataloğu ve Teknik Özellikler
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Hangi malzemenin neden seçildiğini ve teknik sınırlarını
            şeffaf biçimde paylaşıyoruz. Satın almadan önce gerçekten
            ne aldığınızı bilmeniz bizim için önceliktir.
          </p>
        </div>

        {/* Malzeme kartları */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {materials.map((m) => (
            <div
              key={m.name}
              className={`bg-white rounded-xl p-6 border-l-4 border border-gray-100 ${m.color} shadow-sm hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs bg-primary/10 text-primary font-bold px-2 py-0.5 rounded">
                  {m.use}
                </span>
                <span className="text-xs font-mono text-gray-400">{m.spec}</span>
              </div>
              <h3 className="font-bold text-dark mb-2">{m.name}</h3>
              <p
                className="text-sm text-gray-500 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: m.desc }}
              />
            </div>
          ))}
        </div>

        {/* Karşılaştırma tablosu */}
        <div className="prose-content max-w-4xl mx-auto">
          <h3>
            Malzeme Sınıflarının <strong>Karşılaştırması</strong>
          </h3>
          <table>
            <thead>
              <tr>
                <th>Malzeme</th>
                <th>Korozyon Direnci</th>
                <th>UV Dayanımı</th>
                <th>Ömür (Yıl)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Fiberglas ağ</strong></td>
                <td>Mükemmel</td>
                <td>Yüksek</td>
                <td>15+</td>
              </tr>
              <tr>
                <td>Galvanize çelik ağ</td>
                <td>Orta</td>
                <td>Düşük</td>
                <td>5–8</td>
              </tr>
              <tr>
                <td><strong>6063-T5 alüminyum</strong></td>
                <td>Çok yüksek</td>
                <td>Yüksek</td>
                <td>20+</td>
              </tr>
              <tr>
                <td>Standart alüminyum</td>
                <td>Orta</td>
                <td>Orta</td>
                <td>8–12</td>
              </tr>
              <tr>
                <td><strong>Polyester kumaş (EN sınıflı)</strong></td>
                <td>Yüksek</td>
                <td>Çok yüksek</td>
                <td>10–15</td>
              </tr>
            </tbody>
          </table>

          <h3>
            <strong>Enerji Tasarrufu</strong> — Honeycomb Perde Analizi
          </h3>
          <p>
            Tek katmanlı cam bir pencerenin ısıl iletkenliği (U değeri)
            yaklaşık 5,8 W/m²K&apos;dir. Aynı pencereye çift hücreli honeycomb
            perde eklenmesi bu değeri 1,8 W/m²K düzeyine indirir.
            <em> Fark oranı yaklaşık %69&apos;dur</em> — kış aylarındaki ısıtma
            giderlerine direkt yansır. <strong>İstanbul ikliminde</strong>
            (ısıtma derece-gün değeri ~1.800) 10 m² pencere yüzeyi için
            yıllık tasarruf 400–700 ₺ aralığında hesaplanmaktadır.
          </p>

          <h3>Kalite Kontrol Aşamaları</h3>
          <ol>
            <li>Hammadde kabulü: her partiye lot belgesi talep edilir.</li>
            <li>Üretime başlamadan boyut doğrulama — CNC parametre kaydı.</li>
            <li>Yarı mamul kontrol: profil köşe açıları ve kaynak noktaları ölçülür.</li>
            <li>Kumaş gerilim testi: her rulodan numune alınır.</li>
            <li>Paketleme öncesi görsel muayene ve etiketleme.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
