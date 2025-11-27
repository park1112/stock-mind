'use client'

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="max-w-7xl mx-auto p-8">
        {children}
      </div>
    </div>
  )
}