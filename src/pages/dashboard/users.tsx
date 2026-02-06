import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UserPlus, Search } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'

const mockUsers = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@example.com', role: 'Admin' },
  { id: '2', name: 'Alex Kim', email: 'alex@example.com', role: 'Editor' },
  { id: '3', name: 'Jordan Lee', email: 'jordan@example.com', role: 'Viewer' },
]

export function DashboardUsersPage() {
  const isLoading = false
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Users</h1>
        <Button variant="primary">
          <UserPlus className="mr-2 h-4 w-4" /> Invite user
        </Button>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-muted" aria-hidden />
            <Input placeholder="Search users..." className="max-w-sm" aria-label="Search users" />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {mockUsers.map((u) => (
                <li key={u.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-medium text-[rgb(var(--foreground))]">{u.name}</p>
                    <p className="text-sm text-muted">{u.email}</p>
                  </div>
                  <span className="text-sm font-medium text-muted">{u.role}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
