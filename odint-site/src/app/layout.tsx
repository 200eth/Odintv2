import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsoleFilter from "@/components/ConsoleFilter";
import Script from "next/script";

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
        <Script id="console-filter-before" strategy="beforeInteractive">
          {`
          (function(){
            var origErr = console.error; var origWarn = console.warn;
            function asText(args){
              try { return Array.prototype.slice.call(args).map(function(a){return typeof a==='string'?a:''}).join(' ').toLowerCase(); } catch { return ''; }
            }
            function matchAbort(text){
              if(!text) return false;
              if(text.indexOf('net::err_aborted')>-1 && text.indexOf('?_rsc=')>-1) return true;
              if(text.indexOf('aborterror')>-1 && text.indexOf('fetchserverresponse')>-1) return true;
              return false;
            }
            console.error = function(){ var t = asText(arguments); if (matchAbort(t)) return; return origErr.apply(console, arguments); };
            console.warn = function(){ var t = asText(arguments); if (matchAbort(t)) return; return origWarn.apply(console, arguments); };
            window.addEventListener('error', function(e){ var m = (e && e.message ? String(e.message).toLowerCase() : ''); if (matchAbort(m)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
            window.addEventListener('unhandledrejection', function(e){ try { var r = e && e.reason ? String(e.reason).toLowerCase() : ''; if (matchAbort(r)) { e.preventDefault(); e.stopImmediatePropagation(); } } catch {} }, true);
          })();
          `}
        </Script>
        <ConsoleFilter />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
