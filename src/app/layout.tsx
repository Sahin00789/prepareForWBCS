import type { Metadata } from "next";
import { Inter, Merriweather, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-merriweather",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — WBCS & Competitive Exam Notes, Topics & PYQs`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "WBCS notes",
    "WBBCS History",
    "WBCS Ancient History",
    "Indus Valley Civilization WBCS",
    "competitive exam study notes",
    "WBCS PYQ",
    "free govt job study site",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    title: `${SITE.name} — Focused Competitive Exam Notes & PYQs`,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — WBCS & Competitive Exam Notes`,
    description: SITE.description,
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

const themeInitScript = `
(function() {
  try {
    var raw = localStorage.getItem('studyforjobs_prefs_v1');
    if (!raw) return;
    var prefs = JSON.parse(raw);
    if (prefs.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (prefs.lang === 'bn') {
      document.documentElement.lang = 'bn';
    }
    var map = { sm: '0.9375rem', md: '1.03125rem', lg: '1.125rem' };
    if (prefs.fontScale && map[prefs.fontScale]) {
      document.documentElement.style.setProperty('--reading-font-size', map[prefs.fontScale]);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${merriweather.variable} ${hindSiliguri.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
