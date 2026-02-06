import { Link } from 'react-router-dom'
import { User, Key, Bell, Trash2, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ProfilePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Profile</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" aria-hidden /> Profile summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your name" defaultValue="Alex" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" defaultValue="alex@example.com" />
            </div>
            <Button variant="primary">Save changes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" aria-hidden /> Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button variant="outline">Change password</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" aria-hidden /> Preferences
            </CardTitle>
            <p className="text-sm text-muted">Theme, notifications</p>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <Link to="/settings/notifications">Notification settings</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="border-accent-error/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent-error">
              <Trash2 className="h-5 w-5" aria-hidden /> Danger zone
            </CardTitle>
            <p className="text-sm text-muted">Account deletion, export data</p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Export my data
            </Button>
            <Button variant="outline" size="sm" className="text-accent-error hover:bg-accent-error/10">
              Delete account
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
