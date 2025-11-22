import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stellar | Trade Crypto With Confidence',
  description: 'Buy, sell, and manage your crypto portfolio with the most advanced and secure trading platform.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <div className="bg-noise"></div>
      </body>
    </html>
  )
}

