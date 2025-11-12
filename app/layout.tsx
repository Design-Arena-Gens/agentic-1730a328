import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Battle Royale Games - App Store Rankings',
  description: 'Top ranking battle royale games on the App Store',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
