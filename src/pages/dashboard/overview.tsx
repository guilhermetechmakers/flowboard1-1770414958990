import { Link } from 'react-router-dom'
import { FolderKanban, Activity, Plus, LayoutTemplate, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research Synthesis', lastActivity: 'Yesterday', collaborators: 2 },
  { id: '3', name: 'Design System Map', lastActivity: '3 days ago', collaborators: 5 },
]

const mockActivity = [
  { type: 'comment', text: 'Sarah commented on "User flows"', time: '1h ago' },
  { type: 'ai', text: 'AI suggested 3 new nodes for research section', time: '2h ago' },
  { type: 'edit', text: 'You updated "Feature priorities"', time: '3h ago' },
]

export function DashboardOverviewPage() {
  const isLoading = false

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Overview</h1>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="primary">
            <Link to="/board/new">
              <Plus className="mr-2 h-4 w-4" /> New Board
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/templates">
              <LayoutTemplate className="mr-2 h-4 w-4" /> Templates
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/import-export">
              <Download className="mr-2 h-4 w-4" /> Import
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted">Projects</CardTitle>
            <FolderKanban className="h-5 w-5 text-primary" aria-hidden />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <span className="text-2xl font-semibold text-[rgb(var(--foreground))]">12</span>
            )}
            <p className="text-xs text-muted mt-1">Active boards</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent-success/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted">AI Credits</CardTitle>
            <span className="text-xs font-medium text-accent-success">↑ 10%</span>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <span className="text-2xl font-semibold text-[rgb(var(--foreground))]">1,240</span>
            )}
            <p className="text-xs text-muted mt-1">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted">Collaborators</CardTitle>
            <Activity className="h-5 w-5 text-muted" aria-hidden />
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-24" />
            ) : (
              <span className="text-2xl font-semibold text-[rgb(var(--foreground))]">8</span>
            )}
            <p className="text-xs text-muted mt-1">In your org</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent projects</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-2">
                {mockProjects.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/board/${p.id}`}
                      className="flex items-center justify-between rounded-card p-3 hover:bg-surface transition-colors"
                    >
                      <span className="font-medium text-[rgb(var(--foreground))]">{p.name}</span>
                      <span className="text-sm text-muted">{p.lastActivity} · {p.collaborators} collaborators</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <ul className="space-y-2">
                {mockActivity.map((a, i) => (
                  <li key={i} className="flex justify-between gap-2 text-sm">
                    <span className="text-[rgb(var(--foreground))]">{a.text}</span>
                    <span className="text-muted shrink-0">{a.time}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
