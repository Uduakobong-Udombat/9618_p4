import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '9618 P4 CS Tutor',
  description: 'Interactive Cambridge A-Level Computer Science 9618 Paper 4 practice tutor',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <a href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-cambridge-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">CS</span>
                </div>
                <span className="font-bold text-gray-900 text-sm sm:text-base">9618 P4 Tutor</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="hidden sm:inline">Cambridge A-Level</span>
                <span className="badge bg-cambridge-100 text-cambridge-700">Python</span>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </body>
    </html>
  )
}
