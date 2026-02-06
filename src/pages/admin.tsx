import { Link } from 'react-router-dom'
import { Users, FolderKanban, Sparkles, CreditCard, Shield, Flag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

export function AdminDashboardPage() {
  const isLoading = false
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Admin Dashboard</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted">Active users</CardTitle>
              <Users className="h-5 w-5 text-muted" aria-hidden />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-8 w-16" /> : <span className="text-2xl font-semibold">24</span>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted">Boards</CardTitle>
              <FolderKanban className="h-5 w-5 text-muted" aria-hidden />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-8 w-16" /> : <span className="text-2xl font-semibold">48</span>}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted">AI credit usage</CardTitle>
              <Sparkles className="h-5 w-5 text-muted" aria-hidden />
            </CardHeader>
            <CardContent>
              {isLoading ? <Skeleton className="h-8 w-16" /> : <span className="text-2xl font-semibold">1,240</span>}
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" aria-hidden /> User management
              </CardTitle>
              <p className="text-sm text-muted">Invite, roles, deactivate</p>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Manage users</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" aria-hidden /> Billing & plans
              </CardTitle>
              <p className="text-sm text-muted">Invoices, upgrade</p>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline">
                <Link to="/billing">View billing</Link>
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" aria-hidden /> Security & audit logs
              </CardTitle>
              <p className="text-sm text-muted">Audit logs for compliance</p>
            </CardHeader>
            <CardContent>
              <Button variant="outline">View audit logs</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flag className="h-5 w-5" aria-hidden /> Feature flags
              </CardTitle>
              <p className="text-sm text-muted">Toggle AI features, integrations</p>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Manage flags</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
