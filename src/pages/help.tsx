import { Link } from 'react-router-dom'
import { HelpCircle, BookOpen, Video, Mail, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const faqs = [
  { q: 'How do I create my first board?', a: 'From the dashboard, click "New Board" or use a template. Add nodes from the toolbar and connect them with the connect tool.' },
  { q: 'How does the AI agent work?', a: 'The AI agent has access to your board context. It can summarize nodes, suggest next steps, detect gaps, and generate content. Use the right sidebar to see suggestions.' },
  { q: 'Can I invite collaborators?', a: 'Yes. Open a project or board and use the share/collaborators button to invite users by email. Roles (viewer, editor, admin) control permissions.' },
]

export function HelpPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Help & Support</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in">
        <section>
          <h2 className="text-h3 font-semibold text-[rgb(var(--foreground))] mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5" aria-hidden /> Getting started
          </h2>
          <p className="text-muted mb-4">
            New to FlowBoard? Check our guides and video tutorials to get the most out of the product.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" /> Documentation
            </Button>
            <Button variant="outline" size="sm">
              <Video className="mr-2 h-4 w-4" /> Video tutorials
            </Button>
          </div>
        </section>
        <section>
          <h2 className="text-h3 font-semibold text-[rgb(var(--foreground))] mb-4 flex items-center gap-2">
            <HelpCircle className="h-5 w-5" aria-hidden /> FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-base">{q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted">{a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        <section id="contact">
          <h2 className="text-h3 font-semibold text-[rgb(var(--foreground))] mb-4 flex items-center gap-2">
            <Mail className="h-5 w-5" aria-hidden /> Contact support
          </h2>
          <Card>
            <CardContent className="pt-6">
              <p className="text-muted mb-4">
                Need help? Reach out to our support team. We typically respond within 24 hours.
              </p>
              <Button variant="primary">Contact support</Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
