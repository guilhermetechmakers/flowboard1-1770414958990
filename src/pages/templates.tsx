import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutTemplate, Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

const mockTemplates = [
  { id: '1', name: 'Product roadmap', category: 'Product', description: 'Quarterly roadmap with goals and milestones' },
  { id: '2', name: 'Research synthesis', category: 'Research', description: 'Structured research notes and links' },
  { id: '3', name: 'Design system', category: 'Design', description: 'Component and token mapping' },
]

export function TemplatesPage() {
  const [search, setSearch] = useState('')
  const isLoading = false
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Templates</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input
              placeholder="Search templates..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              aria-label="Search templates"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
        </div>
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-40 rounded-card" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockTemplates.map((t) => (
              <Card key={t.id} className="transition-all hover:shadow-card-hover">
                <CardHeader className="flex flex-row items-center gap-2">
                  <LayoutTemplate className="h-5 w-5 text-primary" aria-hidden />
                  <div>
                    <CardTitle className="font-semibold text-[rgb(var(--foreground))]">{t.name}</CardTitle>
                    <p className="text-xs text-muted">{t.category}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted">{t.description}</p>
                  <Button variant="primary" size="sm" className="mt-4 w-full">
                    Apply template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
