import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "econa.ch - Schweizer Preisvergleich",
  description: "Finde dein Produkt zum besten Preis in der Schweiz. Schnell, transparent und neutral.",
  keywords: ["Preisvergleich", "Schweiz", "Shopping", "Bestpreis", "Galaxus", "Digitec"],
  authors: [{ name: "econa.ch Team" }],
  creator: "econa.ch",
  publisher: "econa.ch",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "econa.ch - Schweizer Preisvergleich",
    description: "Finde dein Produkt zum besten Preis in der Schweiz.",
    url: "https://econa.ch",
    siteName: "econa.ch",
    locale: "de_CH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "econa.ch - Schweizer Preisvergleich",
    description: "Finde dein Produkt zum besten Preis in der Schweiz.",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de-CH">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
