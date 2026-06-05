import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: 'BRUNIS Catering & Cocktails | Experiencias Gastronómicas Premium',
  description: 'Catering premium para eventos sociales y corporativos en Buenos Aires. Bodas, cumpleaños, eventos empresariales. Salón propio en Palermo.',
  keywords: 'catering, eventos, bodas, catering corporativo, Buenos Aires, Palermo, cocktails, finger food',
  openGraph: {
    title: 'BRUNIS Catering & Cocktails',
    description: 'Experiencias gastronómicas diseñadas para eventos memorables',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#66735F',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
