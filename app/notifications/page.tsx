'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Archive } from 'lucide-react'

const notifications = [
  {
    id: 1,
    title: 'Task Reminder',
    message: 'Project proposal is due today at 10:00 AM',
    timestamp: '2 hours ago',
    type: 'reminder',
    read: false,
    avatar: 'https://github.com/shadcn.png',
    initials: 'AP',
  },
  {
    id: 2,
    title: 'Task Completed',
    message: 'Great! You completed "Morning workout"',
    timestamp: '4 hours ago',
    type: 'completed',
    read: false,
    avatar: 'https://github.com/shadcn.png',
    initials: 'TM',
  },
  {
    id: 3,
    title: 'Team Update',
    message: 'Alex assigned you a new task: "Review code changes"',
    timestamp: '1 day ago',
    type: 'team',
    read: true,
    avatar: 'https://github.com/shadcn.png',
    initials: 'A',
  },
  {
    id: 4,
    title: 'Deadline Approaching',
    message: 'Shopping list has 2 days left until deadline',
    timestamp: '2 days ago',
    type: 'deadline',
    read: true,
    avatar: 'https://github.com/shadcn.png',
    initials: 'DL',
  },
]

export default function NotificationsPage() {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
        <p className="text-muted-foreground mt-1">Stay updated with your tasks</p>
      </div>

      {/* Unread Notifications */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Unread</h2>
          <Badge variant="secondary">2 new</Badge>
        </div>
        <div className="space-y-2">
          {notifications
            .filter((n) => !n.read)
            .map((notification) => (
              <Card
                key={notification.id}
                className="hover:shadow-md transition-shadow cursor-pointer bg-accent/5 border-accent/30"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10 flex-shrink-0 mt-1">
                      <AvatarImage src={notification.avatar} />
                      <AvatarFallback>{notification.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-foreground">
                            {notification.title}
                          </p>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                            {notification.message}
                          </p>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2"></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Read Notifications */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Earlier</h2>
        <div className="space-y-2">
          {notifications
            .filter((n) => n.read)
            .map((notification) => (
              <Card
                key={notification.id}
                className="hover:shadow-md transition-shadow cursor-pointer opacity-75"
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10 flex-shrink-0 mt-1">
                      <AvatarImage src={notification.avatar} />
                      <AvatarFallback>{notification.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-foreground">
                            {notification.title}
                          </p>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 pt-4">
        <Button variant="outline" className="flex-1 gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Mark all as read
        </Button>
        <Button variant="outline" className="flex-1 gap-2">
          <Archive className="w-4 h-4" />
          Archive all
        </Button>
      </div>
    </div>
  )
}
