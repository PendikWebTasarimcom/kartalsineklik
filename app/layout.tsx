import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Hemen Sipariş: Premium Sineklik Hızlı Montaj Hizmetleri!!",
  description:
    "Hemen Sipariş: Kartal sineklik montajı adrese teslim. Profesyonel ekip, hızlı kurulum ve 2 yıl garanti ile bugün arayınız.",
  keywords: [
    "kartal sineklik",
    "sineklik kartal",
    "plise sineklik",
    "plise perde kartal",
    "jaluzi perde kartal",
    "honeycomb perde",
    "zip perde",
    "düet perde",
    "sineklik montaj",
    "kartal pencere sistemleri",
  ],
  authors: [{ name: "Kartal Sineklik", url: "https://www.fenetresystems.com" }],
  creator: "Kartal Sineklik",
  publisher: "Kartal Sineklik",
  metadataBase: new URL("https://kartalsineklik.com.tr"),
  alternates: {
    canonical: "https://kartalsineklik.com.tr",
  },
  openGraph: {
    title: "Hemen Sipariş: Premium Sineklik Hızlı Montaj",
    description:
      "Hemen Sipariş: Kartal sineklik montajı adrese teslim. Profesyonel ekip ve hızlı kurulum.",
    url: "https://kartalsineklik.com.tr",
    siteName: "Kartal Sineklik",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemen Sipariş: Premium Sineklik Hızlı Montaj",
    description:
      "Hemen Sipariş: Kartal sineklik montajı adrese teslim. Profesyonel ekip ve hızlı kurulum.",
    site: "@kartalsineklik",
    creator: "@kartalsineklik",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Kartal Sineklik",
  description:
    "Kartal ve çevre ilçelerine plise sineklik, plise perde, jaluzi, honeycomb ve zip perde montajı.",
  url: "https://kartalsineklik.com.tr",
  telephone: "+905403363873",
  email: "info@fenetresystems.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Cumhuriyet Mah. 2233 Sok. No:4/A",
    addressLocality: "Gebze",
    addressRegion: "Kocaeli",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7983,
    longitude: 29.4319,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/FenetreSystems/",
    "https://www.instagram.com/fenetresystems/",
    "https://x.com/FenetreSystems",
    "https://www.linkedin.com/company/fenetresystems/",
    "https://tr.pinterest.com/fenetresystems/",
    "https://www.youtube.com/@FenetreSystems",
  ],
  priceRange: "₺₺",
  areaServed: [
    "Kartal",
    "Maltepe",
    "Pendik",
    "Tuzla",
    "Sultanbeyli",
    "Ataşehir",
    "Kadıköy",
    "Gebze",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Kartal'da sineklik montajı ne kadar sürer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standart bir daire için montaj süresi ortalama 1-2 saattir. Birden fazla oda ya da özel ölçülü pencereler söz konusu olduğunda bu süre 3-4 saate kadar uzayabilir.",
      },
    },
    {
      "@type": "Question",
      name: "Plise sineklik ile standart sineklik arasındaki fark nedir?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standart sabit sineklikler yalnızca havalandırma sağlarken, plise sineklik katlanabilir yapısıyla pencere görüntüsünü bozmadan hem estetik hem de işlevsel bir çözüm sunar. Kullanılmadığında tamamen katlanarak görünmez hâle gelir.",
      },
    },
    {
      "@type": "Question",
      name: "Ürünler garantili mi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Evet. Tüm ürünler üreticiden kaynaklanan aksaklıklara karşı 2 yıl garanti kapsamındadır. Montaj işçiliği ise 1 yıl süreyle garanti altındadır.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="TR-34" />
        <meta name="geo.placename" content="Kartal, İstanbul" />
        <meta name="geo.position" content="40.9011;29.1895" />
        <meta name="ICBM" content="40.9011, 29.1895" />
      </head>
      <body className="bg-white text-dark antialiased">{children}</body>
    </html>
  );
}
