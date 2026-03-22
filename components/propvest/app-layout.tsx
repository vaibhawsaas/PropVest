'use client'

import { TopHeader } from './top-header'
import { BottomNavigation } from './bottom-navigation'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <TopHeader />
      <main className="pt-20 pb-24">
        {children}
      </main>
      <BottomNavigation />
    </div>
  )
}
