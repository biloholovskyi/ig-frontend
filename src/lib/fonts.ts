import { Playfair_Display, Outfit } from 'next/font/google'

export const playfairDisplay = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-display',
  display: 'swap',
})

export const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
})
