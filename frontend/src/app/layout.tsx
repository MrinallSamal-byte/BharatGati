import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Neuro-Transit - AI-Powered Smart Transportation',
  description: 'Intelligent Transport Platform with Pay-As-You-Drive, Real-time Tracking, and AI Insights',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
