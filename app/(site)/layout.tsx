import type { Metadata } from "next";
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { getSiteSettings } from '@/lib/sanity'
import DatabuddyClient from '@/components/DatabuddyClient'

// The one address of the site; www redirects here (next.config.ts) and the sitemap uses it too.
const SITE_URL = 'https://mhcarcleaning.nl'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  if (!settings) {
    return {
      title: "MH Car Cleaning - Professionele Auto Detailing",
      description: "Premium auto detailing service",
    }
  }

  return {
    title: settings.title,
    description: settings.description,
    keywords: settings.keywords,
    authors: [{ name: settings.companyInfo.name }],
    creator: settings.companyInfo.name,
    publisher: settings.companyInfo.name,
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: settings.title,
      description: settings.description,
      url: SITE_URL,
      siteName: settings.companyInfo.name,
      locale: 'nl_NL',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.title,
      description: settings.description,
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
  }
}

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen">
        {children}
      </main>
      <DatabuddyClient />
      <Footer />
    </>
  );
}
