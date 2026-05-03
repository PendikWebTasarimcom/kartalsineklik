const expertise = [
  {
    icon: "📐",
    title: "Yerinde Ölçüm",
    desc: "Teknik ekibimiz, randevu sonrası kapınıza gelir. Her pencere açıklığını lazer metreyle ölçer; kağıt üzerinde değil, dijital sistemde kaydeder.",
  },
  {
    icon: "🏭",
    title: "CNC Destekli Üretim",
    desc: "Siparişler, Gebze fabrikasında CNC kesim hatlarında işlenir. Milimetrik hassasiyetle kesilen profiller aynı gün montaj bandına geçer.",
  },
  {
    icon: "🧵",
    title: "Kumaş Teknolojisi",
    desc: "Plise ve honeycomb ürünlerde Avrupa kökenli dokuma kullanılır. UV direnci, boyut stabilitesi ve renk ışık haslığı üç ayrı test protokolüyle doğrulanır.",
  },
  {
    icon: "🔩",
    title: "Alüminyum Profil Uzmanlığı",
    desc: "6063-T5 alüminyum alaşım, hem hafifliği hem de korozyon direnciyle tercih edilir. Boya kaplaması elektrostatik toz boya yöntemiyle uygulanır.",
  },
  {
    icon: "🚚",
    title: "Lojistik Zinciri",
    desc: "Ürünler köpük ve oluklu kartonla paketlenir; demonte hâlde araçlara yüklenir. Kartal içi teslimatlarda 24 saat içinde adresinize ulaşır.",
  },
  {
    icon: "🛠️",
    title: "Sertifikalı Montaj Ekibi",
    desc: "Montaj personelimiz yılda iki kez dahili eğitime girer. Her kurulum, kontrol formuyla belgelenir ve müşteri onayıyla teslim edilir.",
  },
];

const awards = [
  { year: "2019", desc: "ISO 9001:2015 Kalite Yönetim Sistemi Belgesi" },
  { year: "2021", desc: "TSE Uygunluk İşareti — Sineklik Sistemleri" },
  { year: "2023", desc: "500+ tamamlanan proje eşiği aşıldı" },
  { year: "2024", desc: "Fenetre Systems bayi ağı genişletme programı başlatıldı" },
];

export default function Expertise() {
  return (
    <section
      id="uzmanlik"
      className="section-pad bg-white"
      aria-labelledby="uzmanlik-baslik"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Deneyim &amp; Uzmanlık
          </span>
          <h2
            id="uzmanlik-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Üretimden Montaja Tam Kontrol
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Her aşamada kendi ekibimiz çalışır; taşeron kullanılmaz.
            Bu yaklaşım, teslim kalitesini öngörülebilir kılar ve
            müşteri şikâyetlerini neredeyse sıfıra indirir.
          </p>
        </div>

        {/* Uzmanlık kartları */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {expertise.map((e) => (
            <div
              key={e.title}
              className="bg-gradient-to-br from-[#f6fbf6] to-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-3">{e.icon}</div>
              <h3 className="font-bold text-dark mb-2">{e.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>

        {/* Zaman çizelgesi */}
        <div className="bg-gradient-to-r from-primary/5 to-white rounded-2xl p-8 border border-primary/10">
          <h3 className="text-xl font-bold text-dark mb-6 text-center">
            Kilometre Taşları
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((a) => (
              <div
                key={a.year}
                className="flex flex-col items-center text-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-extrabold text-xs">
                  {a.year}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* İçerik */}
        <div className="prose-content mt-12 max-w-4xl mx-auto">
          <h3>
            <strong>Kartal</strong>&apos;da Sineklik Neden Şart?
          </h3>
          <p>
            İstanbul&apos;un Anadolu yakasında konumlanan Kartal ilçesi, Marmara
            kıyısıyla açık yeşil alanları bir arada barındırır. Bu coğrafi yapı,
            yazın yoğunlaşan sivrisinek ve toz problemiyle birleşince
            <strong> nitelikli pencere koruma sistemleri</strong> bir tercih
            değil, pratik bir gereklilik hâline gelir.
          </p>
          <p>
            Özellikle Orhantepe, Uğur Mumcu, Esentepe ve sahil şeridine yakın
            mahallelerde hava sirkülasyonu yoğundur. <em>Yüksek katlı
            yapılarda bile</em> böcek girişini sıfırlamak için sabit ya da plise
            modellere başvurulur. Jaluzi ve honeycomb perdeler ise aynı pencerenin
            hem ısı yalıtımını hem de ışık kontrolünü tek hamlede çözer.
          </p>

          <h3>Uzmanlığımızın Temel Göstergeleri</h3>
          <ol>
            <li>Her proje öncesi saha ölçümü — hiçbir sipariş tahmini ölçüyle üretilmez.</li>
            <li>Montaj sonrası müşteri onay formu — teslim kalitesi belgelenir.</li>
            <li>Parça stoku tutulur — küçük arızalar aynı gün giderilebilir.</li>
            <li>Teknik ekip yılda iki kez sertifikasyon eğitimi alır.</li>
            <li>Her proje, ürün seri numarasıyla kayıt altına alınır.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
