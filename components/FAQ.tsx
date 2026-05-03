"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Kartal'da sineklik montajı için süre ne kadar?",
    a: "Standart bir daire için ortalama 1–2 saattir. Büyük villalarda ya da çok sayıda pencerenin olduğu projelerde bu süre 3–4 saate uzar. Randevu öncesinde kapı sayısı ve pencere adedi paylaşılırsa daha kesin bir süre belirtilir.",
  },
  {
    q: "Plise sineklik ile sabit sineklik arasındaki temel fark nedir?",
    a: "Sabit sineklikler yalnızca koruma sağlar ve pencere kullanılmadığında görünür hâlde kalır. Plise modeller ise katlanabilir akordeon yapısıyla kullanılmadığında neredeyse görünmez olur; bu özellik pencere estetiğini korur. Açılır-kapanır kullanım için plise, kalıcı koruma için sabit tercih edilir.",
  },
  {
    q: "Honeycomb perde gerçekten ısı tasarrufu sağlar mı?",
    a: "Evet, ölçülebilir biçimde. Petek yapısındaki hava boşluğu termal bariyer görevi görür. İstanbul iklimiyle uyumlu hesaplara göre 10 m² pencere yüzeyinde yıllık 400–700 ₺ ısıtma tasarrufu beklenir. Çift hücreli model bu oranı daha da artırır.",
  },
  {
    q: "Zip perde teras ya da balkon için uygun mudur?",
    a: "Zip perde, açık alan kapatma projelerinin birincil çözümüdür. Fermuar kılavuz rayı rüzgâr sızıntısını ve ışık kaçağını sıfıra indirir. Pergola, veranda ve balkonlarda hem böcek engeli hem de hava koşullarına karşı tam koruma sağlar. Motorlu versiyonuyla akıllı ev sistemlerine entegre edilebilir.",
  },
  {
    q: "Fenetre Systems ürünleri kaç yıl garantilidir?",
    a: "Tüm ürünler üretici hatasına karşı 24 ay garantilidir. Montaj işçiliği ise 12 ay garanti kapsamındadır. Garanti süresi içinde oluşan arızalar ücretsiz giderilir; gerekirse ürün yenisiyle değiştirilir.",
  },
  {
    q: "Ölçüm ücreti alınıyor mu?",
    a: "Hayır. Kartal ve belirtilen hizmet bölgelerinde yerinde ölçüm tamamen ücretsizdir. Ölçüm sonrası sipariş vermek zorunluluğu da yoktur.",
  },
  {
    q: "Jaluzi perde dış cephede kullanılabilir mi?",
    a: "Standart alüminyum jaluzi perdeler iç mekân uygulamasına yöneliktir. Dış cephe için özel kaplamalı dış mekan jaluziler ya da zip perde sistemleri önerilir. Hangi ürünün uygun olduğunu ölçüm sırasında teknik ekibimiz belirler.",
  },
  {
    q: "Sipariş ne zaman teslim edilir?",
    a: "Sipariş onayından sonra üretim süresi ortalama 3–5 iş günüdür. Kartal için 24 saat içinde teslimat ve aynı gün montaj hedeflenir. Diğer ilçelerde süre sipariş yoğunluğuna ve mesafeye göre 1–3 iş günü uzayabilir.",
  },
  {
    q: "Montaj sırasında evde bulunmam gerekiyor mu?",
    a: "Evet, biri evde bulunmalıdır. Ekip kurulum sonrası her sistemi birlikte test eder ve onay imzası alır. Bu hem kalite kontrolü hem de sizin için bir güvencedir.",
  },
  {
    q: "Düet perde ve plise perde arasında nasıl karar vermeliyim?",
    a: "Düet (zebra) perde şeffaf ve opak şeritlerin kaymasıyla ışığı katmanlı şekilde kontrol eder; günün her saati farklı yoğunlukta ışık ayarlaması mümkündür. Plise perde ise tek katmanlı kumaş yapısıyla daha sade ve simetrik bir görünüm sunar. Ofis ve oturma odaları için düet, yatak odaları için opak plise önerilir.",
  },
  {
    q: "Bayilik başvurusu nasıl yapılır?",
    a: "Fenetre Systems bayi ağına katılmak için WhatsApp hattımızdan iletişime geçmeniz yeterlidir. Bölge potansiyeline ve başvuran firmanın kapasitesine göre değerlendirme yapılır; bayilik koşulları doğrudan iletilir.",
  },
  {
    q: "Mevcut çerçeve bozulmadan montaj yapılabiliyor mu?",
    a: "Evet. Sistemlerin büyük çoğunluğu vida deliği gerektiren veya klipsle sabitlenen aparatlarla monte edilir. Pencerenin özgün çerçevesine zarar verilmeden kurulum tamamlanır. Taşlama ya da kalıcı dönüşüm gerektiren durumlar önceden bildirilir.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="sss"
      className="section-pad bg-white"
      aria-labelledby="sss-baslik"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Başlık */}
        <div className="text-center mb-14">
          <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
            Sıkça Sorulanlar
          </span>
          <h2
            id="sss-baslik"
            className="text-3xl sm:text-4xl font-extrabold text-dark mb-4"
          >
            Aklınızdaki Tüm Sorular
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            Müşterilerimizden en sık aldığımız soruları derleyip
            net yanıtlarıyla paylaşıyoruz. Bulamadığınız sorunuz
            için doğrudan WhatsApp&apos;tan ulaşabilirsiniz.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-dark font-semibold text-sm hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span>{faq.q}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#83bd81"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {openIndex === i && (
                <div
                  id={`faq-answer-${i}`}
                  className="px-6 pb-5 pt-0 text-sm text-gray-600 leading-relaxed border-t border-gray-100"
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Yanıtını bulamadığınız soru mu var?
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20bir%20sorum%20var."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20b859] text-white font-bold px-6 py-3 rounded-xl shadow-md transition-all hover:-translate-y-0.5"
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
            WhatsApp&apos;tan Sorun
          </a>
        </div>
      </div>
    </section>
  );
}
