import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User, Building2, Bell, Shield, Sparkles, Plug } from 'lucide-react'

const settingsSections = [
  { to: '/settings/profile', label: 'Profile', description: 'Name, avatar, email, password, 2FA', icon: User },
  { to: '/settings/organization', label: 'Organization', description: 'Members, roles, SSO, billing', icon: Building2 },
  { to: '/settings/ai', label: 'AI settings', description: 'Model selection, credit usage, privacy', icon: Sparkles },
  { to: '/settings/integrations', label: 'Integrations', description: 'Google Drive, Notion, Slack, GitHub', icon: Plug },
  { to: '/settings/notifications', label: 'Notifications', description: 'Email, in-app, webhooks', icon: Bell },
  { to: '/settings/security', label: 'Security & audit', description: '2FA, audit logs', icon: Shield },
]

export function SettingsPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Settings</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-6 animate-fade-in">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {settingsSections.map(({ to, label, description, icon: Icon }) => (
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
      </main>
    </div>
  )
}
