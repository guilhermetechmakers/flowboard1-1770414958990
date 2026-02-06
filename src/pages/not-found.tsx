import { Link } from 'react-router-dom'
import { Search, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[rgb(var(--background))] px-4">
      <div className="text-center max-w-md space-y-6 animate-fade-in">
        <h1 className="text-6xl font-bold text-[rgb(var(--foreground))]">404</h1>
        <p className="text-xl text-muted">Page not found</p>
        <p className="text-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="primary">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" /> Go home
            </Link>
          </Button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input placeholder="Search..." className="pl-9 w-full sm:w-48" aria-label="Search" />
          </div>
        </div>
      </div>
    </div>
  )
}
