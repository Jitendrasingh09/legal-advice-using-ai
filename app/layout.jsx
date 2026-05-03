import { Manrope, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
})

export const metadata = {
  title: 'Legal Counsel for Indian Criminal and Constitutional Law',
  description:
    'An AI-assisted legal research workspace for Indian criminal law, constitutional rights, and human rights analysis.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sourceSerif.variable}`}>
        {children}
      </body>
    </html>
  )
}