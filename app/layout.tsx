import type { Metadata } from 'next'
import './globals.css'

const isSit = process.env.NEXT_PUBLIC_SIT === '1'

export const metadata: Metadata = {
  title: 'QA Elevate',
  description: 'Automated UI testing and BDD generation',
  // SIT must not be indexed.
  ...(isSit && { robots: { index: false, follow: false } }),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {isSit && (
          <div
            role="status"
            style={{
              background: '#fbbf24',
              color: '#111827',
              textAlign: 'center',
              fontSize: 13,
              padding: '6px 12px',
            }}
          >
            SIT environment. Sample data only. Not the production site.
          </div>
        )}
        {children}
      </body>
    </html>
  )
}
