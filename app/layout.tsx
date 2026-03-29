import type { Metadata } from "next";
import { Syne, DM_Sans, DM_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/seo/json-ld"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const fontDisplay = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: 'swap',
  preload: true,
});

const fontBody = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: 'swap',
  preload: true,
});

const fontMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: 'swap',
  preload: true,
});

const fontLogo = Outfit({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mynextblog.com'),
  title: {
    default: 'MyNextBlog - AI Blog Writer with Publishing Integration',
    template: '%s | MyNextBlog'
  },
  description: 'AI tool to write and publish blog posts automatically. Multi-platform publishing with WordPress, Ghost, Medium integration. Generate, schedule, and publish content in one workflow.',
  keywords: [
    'AI blog writer',
    'automated blog publishing',
    'AI content tool',
    'WordPress AI integration',
    'AI blog writing and scheduling',
    'multi-platform content publishing',
    'AI writing tool with CMS integration',
    'automated content creation',
    'AI blogging platform',
    'next generation blog tool',
  ],
  authors: [{ name: 'MyNextBlog Team' }],
  creator: 'MyNextBlog',
  publisher: 'MyNextBlog',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mynextblog.com',
    siteName: 'MyNextBlog',
    title: 'MyNextBlog - AI Blog Writer with Publishing Integration',
    description: 'AI tool to write and publish blog posts automatically. Multi-platform publishing with WordPress, Ghost, Medium integration.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyNextBlog - AI Blog Writer with Publishing Integration',
    description: 'AI tool to write and publish blog posts automatically. Multi-platform publishing with WordPress, Ghost, Medium integration.',
    creator: '@mynextblog',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || '', // Will add after GSC setup
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme:dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} />
      </head>
      <body
        className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} ${fontLogo.variable} antialiased font-body`}
        suppressHydrationWarning
      >
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "MyNextBlog",
          "alternateName": "My Next Blog",
          "url": "https://mynextblog.com",
          "logo": "https://mynextblog.com/logo-mark.webp",
          "description": "AI-powered blog writing and publishing platform with multi-platform integration",
          "foundingDate": "2026",
          "sameAs": [
            "https://twitter.com/mynextblog",
            "https://linkedin.com/company/mynextblog",
            "https://github.com/mynextblog"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "email": "support@mynextblog.com",
            "contactType": "customer service",
            "availableLanguage": ["English", "Spanish", "Portuguese", "French", "German", "Hindi"]
          }
        }} />
        {children}
        <Toaster />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
