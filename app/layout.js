import { EB_Garamond, Inter } from "next/font/google";
import "./globals.css";

// Partnership documents keep their Garamond.
const serif = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-serif",
  display: "swap",
});

// Everything on the site: a neutral, Helvetica-like sans.
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const description =
  "SHAY, luxury travel concierge. Hotels, villas, yachts and private travel, handled personally.";

// The link preview image is app/opengraph-image.png (and twitter-image.png).
export const metadata = {
  metadataBase: new URL("https://www.shaytravel.com"),
  title: "SHAY — Luxury Travel Concierge",
  description,
  openGraph: {
    type: "website",
    siteName: "SHAY",
    title: "SHAY — Luxury Travel Concierge",
    description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
