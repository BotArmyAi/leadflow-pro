import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LeadFlow Pro | Turn Prospects Into Profit",
  description:
    "Enterprise-grade lead generation platform. Capture, qualify, and convert leads 3x faster. Trusted by 50,000+ businesses worldwide.",
  keywords: [
    "lead generation",
    "CRM",
    "sales automation",
    "lead scoring",
    "email marketing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#09090B]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
