import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
 

 

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Lucent - Enterprise Cybersecurity Solutions | Odint Technologies",
  description: "Lucent provides comprehensive cybersecurity solutions including digital risk protection, threat intelligence, and enterprise security for modern organizations.",
  keywords: "cybersecurity, digital risk protection, threat intelligence, enterprise security, Odint Technologies, Lucent",
  authors: [{ name: "Odint Technologies Sdn Bhd" }],
  openGraph: {
    title: "Lucent - Enterprise Cybersecurity Solutions",
    description: "Comprehensive cybersecurity solutions for modern enterprises",
    type: "website",
    siteName: "Lucent by Odint Technologies",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
