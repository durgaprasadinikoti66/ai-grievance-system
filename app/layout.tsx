import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "CM Letter Application System",
  description: "AI-powered letter application and synopsis generation for the Chief Minister's Office",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <div className="min-h-screen bg-background text-foreground">
          <Navigation />
          <main className="lg:pl-64">
            <Suspense>{children}</Suspense>
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
