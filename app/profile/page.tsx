'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTheme } from 'next-themes'
// import { supabase } from '@/lib/supabase' // Uncomment this when Supabase is ready

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Settings, LogOut, Edit2 } from 'lucide-react'

const stats = [
  { label: 'Tasks Completed', value: '24', color: 'text-green-600' },
  { label: 'In Progress', value: '3', color: 'text-blue-600' },
  { label: 'Current Streak', value: '7 days', color: 'text-orange-600' },
]

const categories = [
  { name: 'Work', tasks: 5, completed: 3 },
  { name: 'Personal', tasks: 3, completed: 2 },
  { name: 'Health', tasks: 2, completed: 2 },
  { name: 'Shopping', tasks: 4, completed: 0 },
]

export default function ProfilePage() {
  const router = useRouter()
  const [isSigningOut, setIsSigningOut] = useState(false)
  
  // Dark mode hooks
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Wait until mounted to avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSignOut = async () => {
    setIsSigningOut(true)
    
    // TODO: Uncomment this when you connect your Supabase backend
    // const { error } = await supabase.auth.signOut()
    // if (error) {
    //   console.error('Error signing out:', error.message)
    //   setIsSigningOut(false)
    //   return
    // }

    // Simulate network delay for now, then redirect to the login page
    setTimeout(() => {
      router.push('/')
    }, 500)
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6 mb-20 md:mb-6">
      {/* Profile Header Card */}
      <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>MG</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Mark</h1>
                <p className="text-sm text-muted-foreground">mark@example.com</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">Pro Member</Badge>
                  <Badge variant="outline">Verified</Badge>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Edit2 className="w-4 h-4" />
              Edit
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Your Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className={`text-3xl font-bold mt-2 ${stat.color}`}>
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Category Breakdown */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Category Progress</h2>
        <div className="space-y-3">
          {categories.map((cat) => (
            <Card key={cat.name}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{cat.name}</h3>
                  <span className="text-sm text-muted-foreground">
                    {cat.completed}/{cat.tasks}
                  </span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-primary rounded-full h-2 transition-all"
                    style={{
                      width: `${(cat.completed / cat.tasks) * 100}%`,
                    }}
                  ></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Preferences */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Preferences</h2>
        <Card>
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">
                  Receive task reminders via email
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 cursor-pointer"
              />
            </div>
            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Enable dark theme
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 cursor-pointer"
                  checked={mounted ? theme === 'dark' : false}
                  onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Actions */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Account</h2>
        <div className="space-y-2">
          
          {/* 1. Account Settings Button (Now acts as a link to /settings) */}
          <Button variant="outline" className="w-full justify-start gap-2" asChild>
            <Link href="/settings">
              <Settings className="w-4 h-4" />
              Account Settings
            </Link>
          </Button>

          {/* 2. Sign Out Button (Now triggers handleSignOut) */}
          <Button
            variant="outline"
            className="w-full justify-start gap-2 text-destructive hover:text-destructive"
            onClick={handleSignOut}
            disabled={isSigningOut}
          >
            <LogOut className="w-4 h-4" />
            {isSigningOut ? 'Signing Out...' : 'Sign Out'}
          </Button>

        </div>
      </div>
    </div>
  )
}