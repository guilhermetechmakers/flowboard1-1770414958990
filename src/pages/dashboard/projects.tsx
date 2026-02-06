import { Link } from 'react-router-dom'
import { FolderKanban, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', boards: 4, lastActivity: '2 hours ago' },
  { id: '2', name: 'Research Synthesis', boards: 2, lastActivity: 'Yesterday' },
  { id: '3', name: 'Design System Map', boards: 1, lastActivity: '3 days ago' },
]

export function DashboardProjectsPage() {
  const isLoading = false
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Projects</h1>
        <Button asChild variant="primary">
          <Link to="/board/new"><Plus className="mr-2 h-4 w-4" /> New project</Link>
        </Button>
      </div>
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-32 rounded-card" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockProjects.map((p) => (
            <Link key={p.id} to={`/board/${p.id}`}>
              <Card className="h-full transition-all hover:shadow-card-hover">
                <CardHeader className="flex flex-row items-center gap-2">
                  <FolderKanban className="h-5 w-5 text-primary" aria-hidden />
                  <span className="font-semibold text-[rgb(var(--foreground))]">{p.name}</span>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted">{p.boards} boards · {p.lastActivity}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
