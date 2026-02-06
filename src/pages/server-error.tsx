import { Link } from 'react-router-dom'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ServerErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[rgb(var(--background))] px-4">
      <div className="text-center max-w-md space-y-6 animate-fade-in">
        <AlertTriangle className="mx-auto h-16 w-16 text-accent-error" aria-hidden />
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Something went wrong</h1>
        <p className="text-muted">
          We&apos;re sorry. An unexpected error occurred. Please try again or contact support if the problem persists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" onClick={() => window.location.reload()}>
            <RefreshCw className="mr-2 h-4 w-4" /> Retry
          </Button>
          <Button asChild variant="outline">
            <Link to="/help#contact">Contact support</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
