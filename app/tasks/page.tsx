'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle2, Circle, Clock, Trash2, Plus, Search } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const allTasks = [
  {
    id: 1,
    title: 'Complete project proposal',
    category: 'Work',
    time: '10:00 AM',
    status: 'todo',
    date: '2026-04-26',
  },
  {
    id: 2,
    title: 'Team meeting',
    category: 'Work',
    time: '2:00 PM',
    status: 'in_progress',
    date: '2026-04-26',
  },
  {
    id: 3,
    title: 'Morning workout',
    category: 'Health',
    time: '7:00 AM',
    status: 'completed',
    date: '2026-04-26',
  },
  {
    id: 4,
    title: 'Grocery shopping',
    category: 'Shopping',
    time: '5:00 PM',
    status: 'todo',
    date: '2026-04-26',
  },
  {
    id: 5,
    title: 'Call dentist',
    category: 'Health',
    time: '9:00 AM',
    status: 'todo',
    date: '2026-04-27',
  },
  {
    id: 6,
    title: 'Client presentation prep',
    category: 'Work',
    time: '3:00 PM',
    status: 'todo',
    date: '2026-04-27',
  },
  {
    id: 7,
    title: 'Read book chapter',
    category: 'Personal',
    time: '8:00 PM',
    status: 'todo',
    date: '2026-04-27',
  },
]

function TaskItem({
  task,
  onToggle,
}: {
  task: (typeof allTasks)[0]
  onToggle: (id: number) => void
}) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
      case 'in_progress':
        return <Clock className="w-5 h-5 text-yellow-500 flex-shrink-0" />
      default:
        return <Circle className="w-5 h-5 text-blue-500 flex-shrink-0" />
    }
  }

  return (
    <div className="p-4 flex items-center gap-4 hover:bg-accent/5 transition-colors group">
      <button
        onClick={() => onToggle(task.id)}
        className="cursor-pointer flex-shrink-0 transition-transform hover:scale-110"
      >
        {getStatusIcon(task)}
      </button>
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium truncate ${
            task.status === 'completed'
              ? 'line-through text-muted-foreground'
              : 'text-foreground'
          }`}
        >
          {task.title}
        </p>
        <p className="text-sm text-muted-foreground">{task.time}</p>
      </div>
      <span className="px-2 py-1 bg-accent/20 text-accent-foreground rounded text-xs font-medium flex-shrink-0">
        {task.category}
      </span>
      <button className="opacity-0 group-hover:opacity-100 transition-opacity">
        <Trash2 className="w-4 h-4 text-destructive flex-shrink-0" />
      </button>
    </div>
  )
}

export default function TasksPage() {
  const [tasks, setTasks] = useState(allTasks)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const todoTasks = filteredTasks.filter((t) => t.status === 'todo')
  const inProgressTasks = filteredTasks.filter((t) => t.status === 'in_progress')
  const completedTasks = filteredTasks.filter((t) => t.status === 'completed')

  const handleToggleTask = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          const statusCycle = {
            todo: 'in_progress',
            in_progress: 'completed',
            completed: 'todo',
          }
          return {
            ...task,
            status: statusCycle[task.status as keyof typeof statusCycle],
          }
        }
        return task
      })
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">All Tasks</h1>
          <p className="text-muted-foreground mt-1">Manage all your tasks in one place</p>
        </div>
        <Button asChild size="lg" className="gap-2">
          <Link href="/tasks/new">
            <Plus className="w-4 h-4" />
            New Task
          </Link>
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Task Tabs */}
      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent p-0">
              <TabsTrigger
                value="all"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                All ({filteredTasks.length})
              </TabsTrigger>
              <TabsTrigger
                value="todo"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                To Do ({todoTasks.length})
              </TabsTrigger>
              <TabsTrigger
                value="in_progress"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                In Progress ({inProgressTasks.length})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Completed ({completedTasks.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="p-0">
              <div className="divide-y divide-border">
                {filteredTasks.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No tasks found. Create one to get started!
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={handleToggleTask}
                    />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="todo" className="p-0">
              <div className="divide-y divide-border">
                {todoTasks.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No tasks to do. Great job!
                  </div>
                ) : (
                  todoTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={handleToggleTask}
                    />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="in_progress" className="p-0">
              <div className="divide-y divide-border">
                {inProgressTasks.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No tasks in progress.
                  </div>
                ) : (
                  inProgressTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={handleToggleTask}
                    />
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="completed" className="p-0">
              <div className="divide-y divide-border">
                {completedTasks.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    No completed tasks yet.
                  </div>
                ) : (
                  completedTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggle={handleToggleTask}
                    />
                  ))
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
