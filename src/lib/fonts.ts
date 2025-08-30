import { Inter, Space_Grotesk } from 'next/font/google'

// Primary font for body text, UI elements, and captions
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal'],
  preload: true,
  fallback: [
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'sans-serif'
  ],
})

// Display font for headings, hero text, and navigation
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  preload: true,
  fallback: [
    'ui-sans-serif',
    'system-ui',
    'sans-serif'
  ],
})

// Font loading optimization function
export const fontClassNames = `${inter.variable} ${spaceGrotesk.variable}`

// Typography utilities for consistent font usage
export const fontFamilies = {
  inter: 'var(--font-inter), Inter, sans-serif',
  spaceGrotesk: 'var(--font-space-grotesk), Space Grotesk, sans-serif',
  mono: 'SF Mono, Monaco, Inconsolata, Roboto Mono, monospace',
} as const

// Font weight constants
export const fontWeights = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
} as const

// Typography scale for consistent sizing
export const typographyScale = {
  display: {
    fontSize: 'clamp(3rem, 8vw, 6rem)',
    lineHeight: '1.1',
    letterSpacing: '-0.03em',
    fontWeight: fontWeights.extrabold,
    fontFamily: fontFamilies.spaceGrotesk,
  },
  heading: {
    fontSize: 'clamp(2rem, 5vw, 4rem)',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
    fontWeight: fontWeights.bold,
    fontFamily: fontFamilies.spaceGrotesk,
  },
  subheading: {
    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
    lineHeight: '1.3',
    letterSpacing: '-0.01em',
    fontWeight: fontWeights.semibold,
    fontFamily: fontFamilies.spaceGrotesk,
  },
  bodyText: {
    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
    lineHeight: '1.8',
    fontWeight: fontWeights.normal,
    fontFamily: fontFamilies.inter,
  },
  bodyStrong: {
    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
    lineHeight: '1.6',
    fontWeight: fontWeights.medium,
    fontFamily: fontFamilies.inter,
  },
  caption: {
    fontSize: '14px',
    lineHeight: '1.4',
    fontWeight: fontWeights.medium,
    fontFamily: fontFamilies.inter,
  },
  label: {
    fontSize: '12px',
    lineHeight: '1.4',
    fontWeight: fontWeights.semibold,
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
    fontFamily: fontFamilies.inter,
  },
} as const
