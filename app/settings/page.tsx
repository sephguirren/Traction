'use client'

import { useState } from 'react'
import Link from 'next/link'
// import { supabase } from '@/lib/supabase'

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Upload, Lock, Trash2, Save } from 'lucide-react'

export default function SettingsPage() {
  // Profile State
  const [name, setName] = useState('Mark')
  const [email, setEmail] = useState('mark@example.com') // Read-only for this UI
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  // Password State
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSavingPassword, setIsSavingPassword] = useState(false)

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSavingProfile(true)
    
    // TODO: Supabase update user metadata
    // await supabase.auth.updateUser({ data: { full_name: name } })
    
    setTimeout(() => {
      setIsSavingProfile(false)
      // Optional: Add a toast notification here to say "Profile updated!"
    }, 800)
  }

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      alert("New passwords don't match!")
      return
    }

    setIsSavingPassword(true)
    
    // TODO: Supabase password update
    // await supabase.auth.updateUser({ password: newPassword })
    
    setTimeout(() => {
      setIsSavingPassword(false)
      setOldPassword('')
      setNewPassword('')
      setConfirmPassword('')
      // Optional: Add a toast notification here
    }, 800)
  }

  // Standard shadcn-like input styling for consistency
  const inputStyles = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6 mb-20 md:mb-6">
      
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" asChild className="rounded-full">
          <Link href="/profile">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Account Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your profile and security preferences.</p>
        </div>
      </div>

      {/* 1. Public Profile Section */}
      <Card>
        <form onSubmit={handleSaveProfile}>
          <CardHeader>
            <CardTitle>Public Profile</CardTitle>
            <CardDescription>This is how others will see you on the platform.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Avatar Upload */}
            <div className="flex items-center gap-6">
              <Avatar className="w-20 h-20 border">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>MG</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button type="button" variant="outline" size="sm" className="gap-2">
                  <Upload className="w-4 h-4" />
                  Change Avatar
                </Button>
                <p className="text-xs text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
              </div>
            </div>

            {/* Name & Email Inputs */}
            <div className="grid gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputStyles}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium leading-none">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  className={`${inputStyles} bg-muted/50 text-muted-foreground cursor-not-allowed`}
                />
                <p className="text-xs text-muted-foreground">Your email address is used for login and cannot be changed here.</p>
              </div>
            </div>

          </CardContent>
          <CardFooter className="border-t border-border px-6 py-4">
            <Button type="submit" disabled={isSavingProfile} className="gap-2">
              <Save className="w-4 h-4" />
              {isSavingProfile ? 'Saving...' : 'Save Changes'}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* 2. Security Section */}
      <Card>
        <form onSubmit={handleUpdatePassword}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Security
            </CardTitle>
            <CardDescription>Update your password to keep your account secure.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <div className="space-y-2">
              <label htmlFor="old-password" className="text-sm font-medium leading-none">Current Password</label>
              <input
                id="old-password"
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                className={inputStyles}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="new-password" className="text-sm font-medium leading-none">New Password</label>
                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={inputStyles}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="confirm-password" className="text-sm font-medium leading-none">Confirm New Password</label>
                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={inputStyles}
                  required
                />
              </div>
            </div>

          </CardContent>
          <CardFooter className="border-t border-border px-6 py-4">
            <Button type="submit" disabled={isSavingPassword} className="gap-2">
              <Save className="w-4 h-4" />
              {isSavingPassword ? 'Updating...' : 'Update Password'}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {/* 3. Danger Zone */}
      <Card className="border-destructive/20 bg-destructive/5">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>Permanently remove your account and all of your data.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Once you delete your account, there is no going back. All of your tasks, projects, and statistics will be permanently wiped from our servers. Please be certain.
          </p>
          <Button variant="destructive" className="gap-2">
            <Trash2 className="w-4 h-4" />
            Delete Account
          </Button>
        </CardContent>
      </Card>

    </div>
  )
}