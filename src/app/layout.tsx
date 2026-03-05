import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "AutoBody AI - AI Collision Estimating Software | CCC Alternative",
  description:
    "AI-powered collision estimates in 10 minutes. Photos + voice = complete estimate. $299/month, not $3,000. Break free from insurance-owned software.",
  keywords: [
    "auto body estimating software",
    "CCC alternative",
    "AI collision estimate",
    "body shop software",
    "collision repair estimating",
    "Mitchell alternative",
    "Audatex alternative",
  ],
  openGraph: {
    title: "AutoBody AI - AI Collision Estimating Software",
    description:
      "AI-powered collision estimates in 10 minutes. 90% cheaper than CCC/Mitchell.",
    type: "website",
    url: "https://autobodyai.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoBody AI - AI Collision Estimating Software",
    description:
      "AI-powered collision estimates in 10 minutes. 90% cheaper than CCC/Mitchell.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
