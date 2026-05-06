import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SchemaLog — Auto-generate Database Migration Changelogs',
  description: 'Monitor database schema changes and generate human-readable changelogs for your team automatically. AI-powered DDL translation for stakeholders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b1ab0846-268b-4e39-a81a-0af8e27663dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
