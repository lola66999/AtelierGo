import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter, Great_Vibes } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Provider";
import Navbar from "@/components/home/layout/Navbar";
import Footer from "@/components/home/layout/Footer";
import PwaRegister from "@/components/pwa/PwaRegister";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
});
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});
const script = Great_Vibes({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-great-vibes",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AtelierGo — yaqin atelye va tikuvchilar",
  description: "O'zingizga yaqin tikuvchi va atelyelarni toping",
  applicationName: "AtelierGo",
  openGraph: {
    title: "AtelierGo",
    description: "O'zingizga yaqin tikuvchi va atelyelarni toping",
    siteName: "AtelierGo",
    type: "website",
  },
  icons: {
    icon: [{ url: "/pwa-icon?size=192", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/pwa-icon?size=180", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "AtelierGo",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8efe9" },
    { media: "(prefers-color-scheme: dark)", color: "#171013" },
  ],
};

// Sahifa chizilishidan oldin saqlangan yoki qurilma rejimini qo'llaydi
const themeScript = `(function(){try{var t=localStorage.getItem("ateliergo:theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} ${script.variable} font-sans antialiased flex min-h-screen flex-col`}
      >
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
        <PwaRegister />
      </body>
    </html>
  );
}