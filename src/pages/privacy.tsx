import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Privacy Policy</h1>
          <Link to="/">
            <Button variant="outline">Home</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 max-w-3xl prose prose-neutral dark:prose-invert animate-fade-in">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Data collection</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            We collect information you provide when you register, use our services, or contact support. This includes account details, board content, and usage data.
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Retention</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            We retain your data for as long as your account is active or as needed to provide services. You may request deletion or export of your data.
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your rights</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            You have the right to access, correct, delete, or port your data. You may also object to or restrict certain processing. Contact us to exercise these rights.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Data protection contact</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            For privacy inquiries: privacy@flowboard.example.com
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
