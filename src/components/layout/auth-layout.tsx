import { Outlet } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="hidden md:flex md:w-1/2 bg-primary/5 items-center justify-center p-12">
        <div className="max-w-md text-center animate-fade-in">
          <h2 className="text-h2 font-semibold text-[rgb(var(--foreground))] mb-4">
            Organize ideas, research, and workflows as connected flowcharts
          </h2>
          <p className="text-muted text-base">
            AI-assisted visual boards for teams. Summarize, propose next steps, and generate content with context-aware AI.
          </p>
        </div>
      </div>
      <main className={cn('flex-1 flex items-center justify-center p-6 md:p-12')}>
        <div className="w-full max-w-md animate-fade-in-up">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
