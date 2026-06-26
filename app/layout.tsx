import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Telangana Alkaline Water | Premium 20L Water Delivery – Zaheerabad",
  description:
    "Order premium alkaline water in Zaheerabad, Sangareddy, Telangana. Home delivery ₹40 | Self pickup ₹20. Pure, healthy, and refreshing. Call or WhatsApp to order now!",
  keywords: [
    "alkaline water Zaheerabad",
    "water delivery Sangareddy",
    "20L water jar Telangana",
    "pure water delivery",
    "alkaline water home delivery",
    "drinking water Zaheerabad",
  ],
  authors: [{ name: "Telangana Alkaline Water" }],
  creator: "Telangana Alkaline Water",
  publisher: "Telangana Alkaline Water",
  metadataBase: new URL("https://telanganaalklinewater.com"),
  openGraph: {
    title: "Telangana Alkaline Water | Premium 20L Water Delivery",
    description:
      "Order premium alkaline water in Zaheerabad. Home delivery ₹40 | Self pickup ₹20.",
    type: "website",
    locale: "en_IN",
    siteName: "Telangana Alkaline Water",
  },
  twitter: {
    card: "summary_large_image",
    title: "Telangana Alkaline Water | Premium 20L Water Delivery",
    description:
      "Order premium alkaline water in Zaheerabad. Home delivery ₹40 | Self pickup ₹20.",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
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
};

export const viewport: Viewport = {
  themeColor: "#00D4FF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Telangana Alkaline Water",
              description:
                "Premium alkaline water delivery service in Zaheerabad, Sangareddy, Telangana",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Zaheerabad",
                addressLocality: "Sangareddy",
                addressRegion: "Telangana",
                postalCode: "502220",
                addressCountry: "IN",
              },
              telephone: "+919985232726",
              priceRange: "₹20-₹40",
              openingHours: "Mo-Su 06:00-22:00",
              servesCuisine: "Water Delivery",
            }),
          }}
        />
      </head>
      <body className="bg-ocean-950 text-white antialiased">{children}</body>
    </html>
  );
}
