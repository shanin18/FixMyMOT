import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Fail2Fix — Free MOT Repair Quotes from Local UK Garages",
    template: "%s | Fail2Fix",
  },
  description:
    "Failed your MOT? Get free, no-obligation repair quotes from vetted local garages across the UK. Fast matching, trusted mechanics.",
  keywords: ["MOT failure", "MOT repair quotes", "failed MOT UK", "local garage quotes", "cheap MOT repairs"],
  metadataBase: new URL("https://fail2fix.co.uk"),
  openGraph: {
    siteName: "Fail2Fix",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
