'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Calendar, Bell, User, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// 1. FIXED: Changed Home href from '/' to '/dashboard'
const navItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
  { icon: Calendar, label: 'Tasks', href: '/tasks' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: User, label: 'Profile', href: '/profile' },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  // 2. ADDED: Logic to hide the bottom nav on auth pages
  const isAuthPage = pathname === '/' || pathname === '/register' || pathname === '/forgot-password'
  if (isAuthPage) return null

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border md:hidden z-50">
      <div className="flex items-center justify-around h-20">
        {navItems.slice(0, 2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center w-16 h-16 gap-1 transition-colors',
              pathname === item.href
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}

        {/* Add Task Button (Center Floating) */}
        <Button
          asChild
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg -mt-8"
        >
          <Link href="/tasks/new" className="flex items-center justify-center">
            <Plus className="w-6 h-6" />
          </Link>
        </Button>

        {navItems.slice(2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center w-16 h-16 gap-1 transition-colors',
              pathname === item.href
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}