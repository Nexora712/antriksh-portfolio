import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

// Font configurations with optimal loading
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  preload: true,
})

// SEO and Social Media Metadata
export const metadata: Metadata = {
  metadataBase: new URL('https://antriksh-mahato.vercel.app'),
  title: {
    default: 'Antriksh Mahato - Computer Engineering & Game Development',
    template: '%s | Antriksh Mahato'
  },
  description: 'B.Tech ECE student at IIIT Delhi specializing in Data Structures, Algorithms, and Game Development. Experienced in C++, Python, Java, LibGDX, and Unreal Engine.',
  keywords: [
    'Antriksh Mahato',
    'Computer Engineering',
    'Game Development',
    'IIIT Delhi',
    'B.Tech ECE',
    'Data Structures',
    'Algorithms',
    'Software Developer',
    'Python',
    'Java',
    'C++',
    'LibGDX',
    'Unreal Engine',
    'Full Stack Developer'
  ],
  authors: [{ name: 'Antriksh Mahato' }],
  creator: 'Antriksh Mahato',
  publisher: 'Antriksh Mahato',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://antriksh-mahato.vercel.app',
    title: 'Antriksh Mahato - Computer Engineering & Game Development',
    description: 'B.Tech ECE student at IIIT Delhi specializing in Data Structures, Algorithms, and Game Development. Experienced in C++, Python, Java, LibGDX, and Unreal Engine.',
    siteName: 'Antriksh Mahato Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Antriksh Mahato - Computer Engineering & Game Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antriksh Mahato - Computer Engineering & Game Development',
    description: 'B.Tech ECE student at IIIT Delhi specializing in Data Structures, Algorithms, and Game Development.',
    images: ['/og-image.jpg'],
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0C0C0C' },
    { media: '(prefers-color-scheme: dark)', color: '#0C0C0C' }
  ],
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body 
        className="bg-black text-white font-inter antialiased overflow-x-hidden"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-white text-black rounded-lg font-medium transition-all duration-200"
        >
          Skip to main content
        </a>
        
        <div id="__next" className="min-h-screen">
          {children}
        </div>
        
        <Analytics />
      </body>
    </html>
  )
}
