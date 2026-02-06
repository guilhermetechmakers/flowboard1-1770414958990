import { Link } from 'react-router-dom'
import { Sparkles, LayoutGrid, Users, Plug, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const features = [
  {
    title: 'AI Agent',
    description: 'Context-aware AI that summarizes, proposes next steps, detects gaps, and generates content.',
    icon: Sparkles,
  },
  {
    title: 'Visual Board',
    description: 'Infinite canvas with nodes and edges. Organize ideas, research, and workflows as flowcharts.',
    icon: LayoutGrid,
  },
  {
    title: 'Collaboration',
    description: 'Real-time presence, cursors, comments, and assignments. Work together seamlessly.',
    icon: Users,
  },
  {
    title: 'Integrations',
    description: 'Connect Google Drive, Notion, Slack, GitHub. Import and export CSV, JSON, PNG, PDF.',
    icon: Plug,
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-[rgb(var(--background))]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <Link to="/" className="font-semibold text-xl text-[rgb(var(--foreground))]">
            FlowBoard
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-muted hover:text-[rgb(var(--foreground))]">
              Log in
            </Link>
            <Button asChild variant="primary">
              <Link to="/signup">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden py-20 md:py-32 px-4">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" aria-hidden />
          <div className="container mx-auto relative text-center max-w-4xl">
            <h1 className="text-hero font-semibold text-[rgb(var(--foreground))] mb-6 animate-fade-in">
              AI-assisted visual boards for teams
            </h1>
            <p className="text-xl text-muted mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Organize ideas, research, data, and workflows as connected flowchart nodes. Summarize, propose next steps, and generate content with a context-aware AI agent.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Button asChild size="lg" variant="primary">
                <Link to="/signup">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/login?demo=1">Request Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-t border-border">
          <div className="container mx-auto">
            <h2 className="text-h2 font-semibold text-center text-[rgb(var(--foreground))] mb-12">
              Everything you need to map and collaborate
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ title, description, icon: Icon }, i) => (
                <Card key={title} className={cn('animate-fade-in-up')} style={{ animationDelay: `${0.1 * i}s` }}>
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-card bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="text-h3 font-semibold text-[rgb(var(--foreground))]">{title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted">{description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-surface">
          <div className="container mx-auto text-center max-w-2xl">
            <h2 className="text-h2 font-semibold text-[rgb(var(--foreground))] mb-4">Ready to get started?</h2>
            <p className="text-muted mb-8">
              Join product teams, researchers, and enterprises using FlowBoard to structure visual mapping and AI augmentation.
            </p>
            <Button asChild variant="primary" size="lg">
              <Link to="/signup">
                Get Started <ArrowRight className="ml-2 h-4 w-4 inline" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-muted">© FlowBoard. All rights reserved.</span>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/terms" className="text-muted hover:text-[rgb(var(--foreground))]">Terms</Link>
            <Link to="/privacy" className="text-muted hover:text-[rgb(var(--foreground))]">Privacy</Link>
            <Link to="/help" className="text-muted hover:text-[rgb(var(--foreground))]">Docs</Link>
            <Link to="/help#contact" className="text-muted hover:text-[rgb(var(--foreground))]">Contact</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
