'use client'

import { SidebarProvider } from '@/components/ui/sidebar'
import { DesktopSidebar } from './navigation/desktop-sidebar'
import { MobileBottomNav } from './navigation/mobile-bottom-nav'

interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex w-full min-h-screen bg-background">
        <DesktopSidebar />
        <main className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
            {children}
          </div>
        </main>
      </div>
      <MobileBottomNav />
    </SidebarProvider>
  )
}
