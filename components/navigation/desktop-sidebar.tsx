'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Calendar, Bell, User, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'

// 1. FIXED: Changed Home href from '/' to '/dashboard'
const navItems = [
  { icon: Home, label: 'Home', href: '/dashboard' },
  { icon: Calendar, label: 'Tasks', href: '/tasks' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: User, label: 'Profile', href: '/profile' },
]

export function DesktopSidebar() {
  const pathname = usePathname()

  // 2. ADDED: Logic to hide the sidebar on auth pages
  const isAuthPage = pathname === '/' || pathname === '/register' || pathname === '/forgot-password'
  if (isAuthPage) return null

  return (
    <Sidebar className="hidden md:flex">
      <SidebarHeader className="border-b border-border">
        {/* FIXED: Changed logo link from '/' to '/dashboard' */}
        <Link
          href="/dashboard"
          className="flex items-center gap-2 px-4 py-4 font-bold text-lg text-primary"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white text-sm font-bold">TM</span>
          </div>
          <span>TaskFlow</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className={cn(
                    'transition-colors',
                    pathname === item.href
                      ? 'bg-accent text-accent-foreground'
                      : ''
                  )}
                >
                  <Link href={item.href} className="flex items-center gap-2">
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <Button asChild className="w-full gap-2">
            <Link href="/tasks/new">
              <Plus className="w-4 h-4" />
              New Task
            </Link>
          </Button>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}