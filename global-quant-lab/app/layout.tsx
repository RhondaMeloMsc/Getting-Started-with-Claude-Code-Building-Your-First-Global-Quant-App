import './globals.css'
import React from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-6">
          <header className="mb-6">
            <h1 className="text-2xl font-semibold">Global Quant Strategy Lab</h1>
            <p className="text-sm text-gray-500">Load data, run strategies, visualize risk.</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}
