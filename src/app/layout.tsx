import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif-cormorant",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans-manrope",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101010",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.casa10.pt"),
  title: {
    default:
      "Casa10 Mediação Imobiliária | Imóveis de Luxo em Lisboa, Alcochete, Évora e Algarve",
    template: "%s | Casa10 Mediação Imobiliária",
  },
  description:
    "Desde 2006 a mediar propriedades exclusivas em Portugal. Descubra apartamentos de assinatura, moradias de luxo, quintas, herdades e novos empreendimentos em Lisboa, Montijo, Alcochete, Évora e Algarve. AMI 9616.",
  alternates: {
    canonical: "https://www.casa10.pt/",
    languages: {
      "pt-PT": "https://www.casa10.pt/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "https://www.casa10.pt/",
    siteName: "Casa10 Mediação Imobiliária",
    title: "Casa10 Mediação Imobiliária | Abra a porta para a sua casa de sonho",
    description:
      "Portfólio selecionado de residências exclusivas, empreendimentos de autor e herdades em Portugal desde 2006. AMI 9616.",
    images: [
      {
        url: "/images/hero/hero-desktop.webp",
        width: 1920,
        height: 1200,
        alt: "Residência contemporânea com piscina privativa — Casa10 Mediação Imobiliária",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Casa10 Mediação Imobiliária | Imóveis de Luxo em Portugal",
    description:
      "Residências exclusivas em Lisboa, Montijo, Alcochete, Évora e Algarve desde 2006.",
    images: ["/images/hero/hero-desktop.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Casa10 Mediação Imobiliária Lda",
  alternateName: "Casa10",
  url: "https://www.casa10.pt",
  logo: "https://www.casa10.pt/images/hero/hero-desktop.webp",
  foundingDate: "2006",
  founder: {
    "@type": "Person",
    name: "Vítor Rodelo",
    jobTitle: "CEO",
  },
  telephone: "+351214056000",
  email: "geral@casa10.pt",
  areaServed: ["Lisboa", "Montijo", "Alcochete", "Évora", "Algarve", "Nazaré"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Centro de Escritórios Panoramic, Av. do Atlântico 16 - 8.11",
    addressLocality: "Parque das Nações, Lisboa",
    postalCode: "1990-019",
    addressCountry: "PT",
  },
  sameAs: [
    "https://www.facebook.com/Casa10Expo/",
    "https://www.instagram.com/casa10_lisboa/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)] antialiased selection:bg-[var(--brand-accent)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
