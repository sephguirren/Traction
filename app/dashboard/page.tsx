// app/dashboard/page.tsx
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle2, Clock, AlertCircle, Plus } from 'lucide-react'
import Link from 'next/link'

const categories = [
  { name: 'Work', icon: '💼', taskCount: 5, color: 'bg-blue-100' },
  { name: 'Personal', icon: '📝', taskCount: 3, color: 'bg-purple-100' },
  { name: 'Health', icon: '💪', taskCount: 2, color: 'bg-green-100' },
  { name: 'Shopping', icon: '🛒', taskCount: 4, color: 'bg-yellow-100' },
]

const todayTasks = [
  { id: 1, title: 'Complete project proposal', category: 'Work', time: '10:00 AM', status: 'todo' },
  { id: 2, title: 'Team meeting', category: 'Work', time: '2:00 PM', status: 'in_progress' },
  { id: 3, title: 'Morning workout', category: 'Health', time: '7:00 AM', status: 'completed' },
  { id: 4, title: 'Grocery shopping', category: 'Shopping', time: '5:00 PM', status: 'todo' },
]

export default function Dashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Good morning, Mark</h1>
            <p className="text-muted-foreground mt-1">You have 4 tasks today</p>
          </div>
          <Avatar className="w-12 h-12">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>MG</AvatarFallback>
          </Avatar>
        </div>

        {/* Progress Card */}
        <Card className="bg-gradient-to-br from-primary to-primary/80 border-0 text-white">
          <CardHeader>
            <CardTitle>Today&apos;s Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-2xl font-bold">75%</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div className="bg-white rounded-full h-3 w-3/4"></div>
                </div>
              </div>
              <p className="text-sm opacity-90">3 out of 4 tasks completed</p>
            </div>
          </CardContent>
        </Card>

        {/* Categories Grid */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/tasks?category=${cat.name.toLowerCase()}`}
                className="group"
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 text-center">
                    <div className={`text-4xl mb-2 group-hover:scale-110 transition-transform`}>
                      {cat.icon}
                    </div>
                    <h3 className="font-semibold text-foreground">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground">{cat.taskCount} tasks</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Tasks Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Today&apos;s Tasks</h2>
          <Card>
            <CardContent className="p-0">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
                  <TabsTrigger value="all" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                    All Tasks
                  </TabsTrigger>
                  <TabsTrigger value="completed" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                    Completed
                  </TabsTrigger>
                  <TabsTrigger value="pending" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                    Pending
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="p-0">
                  <div className="divide-y divide-border">
                    {todayTasks.map((task) => (
                      <div key={task.id} className="p-4 flex items-center gap-4 hover:bg-accent/5 transition-colors group">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          {task.status === 'completed' ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          ) : task.status === 'in_progress' ? (
                            <Clock className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                          )}
                          <div className="min-w-0">
                            <p className={`font-medium truncate ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                              {task.title}
                            </p>
                            <p className="text-sm text-muted-foreground">{task.time}</p>
                          </div>
                        </div>
                        <span className="px-2 py-1 bg-accent/20 text-accent-foreground rounded text-xs font-medium flex-shrink-0">
                          {task.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="completed" className="p-4">
                  <div className="space-y-2">
                    {todayTasks
                      .filter((t) => t.status === 'completed')
                      .map((task) => (
                        <div key={task.id} className="flex items-center gap-4 p-3 rounded-lg bg-accent/10">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="font-medium line-through text-muted-foreground">{task.title}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="pending" className="p-4">
                  <div className="space-y-2">
                    {todayTasks
                      .filter((t) => t.status !== 'completed')
                      .map((task) => (
                        <div key={task.id} className="flex items-center gap-4 p-3 rounded-lg bg-accent/10">
                          <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{task.title}</p>
                            <p className="text-sm text-muted-foreground">{task.time}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
    </div>
  )
}