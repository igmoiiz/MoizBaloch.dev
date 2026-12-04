import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { SITE } from "@/lib/site"
import { FEATURED } from "@/lib/projects"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["normal", "italic"] })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: [
    "Abdul Moaiz",
    "Moiz Baloch",
    "AI engineer",
    "ML engineer",
    "LLM fine tuning",
    "computer vision",
    "healthcare AI",
    "Multan",
    "Pakistan",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
    firstName: "Abdul",
    lastName: "Moaiz",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: "Moiz Baloch",
  url: SITE.url,
  image: `${SITE.url}/images/profile-hero.jpeg`,
  jobTitle: "AI/ML Engineer",
  description: SITE.description,
  address: { "@type": "PostalAddress", addressLocality: "Multan", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Air University, Multan Campus" },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: ["Machine learning", "Large language models", "Computer vision", "Healthcare AI", "Flutter"],
  subjectOf: FEATURED.map((p) => ({
    "@type": "CreativeWork",
    name: p.title,
    abstract: p.summary,
    video: { "@type": "VideoObject", name: `${p.title} demo`, contentUrl: `${SITE.url}${p.video}`, thumbnailUrl: `${SITE.url}${p.poster}` },
  })),
}

export const viewport: Viewport = {
  themeColor: "#060606",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrains.variable} grain bg-background text-foreground font-sans`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-champagne focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-[#060606]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
