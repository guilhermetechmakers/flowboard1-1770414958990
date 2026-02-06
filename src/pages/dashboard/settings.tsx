import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, Building2, Bell, Shield } from 'lucide-react'

const settingsLinks = [
  { to: '/settings/profile', label: 'Profile', description: 'Name, avatar, email, password', icon: User },
  { to: '/settings/organization', label: 'Organization', description: 'Members, roles, SSO, billing', icon: Building2 },
  { to: '/settings/notifications', label: 'Notifications', description: 'Email, in-app, webhooks', icon: Bell },
  { to: '/settings/security', label: 'Security & audit', description: '2FA, audit logs', icon: Shield },
]

export function DashboardSettingsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Settings</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {settingsLinks.map(({ to, label, description, icon: Icon }) => (
          <Link key={to} to={to}>
            <Card className="h-full transition-all hover:shadow-card-hover">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-card bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <CardTitle className="text-base">{label}</CardTitle>
                  <p className="text-sm text-muted mt-0.5">{description}</p>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Quick links</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/settings">Full settings</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin">Admin dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
