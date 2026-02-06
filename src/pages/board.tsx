import { useParams, Link } from 'react-router-dom'
import { MousePointer2, Move, Link2, Square, Layout, Undo2, Redo2, ZoomIn, ZoomOut, Grid3X3, MessageSquare, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const nodeTypes = [
  { type: 'text', label: 'Text' },
  { type: 'research', label: 'Research link' },
  { type: 'file', label: 'File' },
  { type: 'image', label: 'Image' },
  { type: 'task', label: 'Task' },
  { type: 'table', label: 'Table' },
  { type: 'code', label: 'Code' },
  { type: 'note', label: 'Note' },
]

export function BoardPage() {
  const { boardId } = useParams<{ boardId: string }>()
  const isNew = boardId === 'new'

  return (
    <div className="fixed inset-0 flex flex-col bg-[rgb(var(--surface-muted))]">
      <header className="flex h-12 shrink-0 items-center gap-2 border-b border-border bg-[rgb(var(--background))] px-4">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Select">
            <MousePointer2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Pan">
            <Move className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Connect">
            <Link2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Create node">
            <Square className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Auto layout">
            <Layout className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Undo">
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Redo">
            <Redo2 className="h-4 w-4" />
          </Button>
        </div>
        <div className="mx-2 h-6 w-px bg-border" aria-hidden />
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Zoom out">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="min-w-[3rem] text-center text-sm text-muted">100%</span>
          <Button variant="ghost" size="icon" aria-label="Zoom in">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Toggle grid">
            <Grid3X3 className="h-4 w-4" />
          </Button>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Comments">
            <MessageSquare className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Collaborators">
            <Users className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden lg:flex w-48 shrink-0 flex-col border-r border-border bg-[rgb(var(--background))] p-2">
          <p className="px-2 text-xs font-medium text-muted uppercase tracking-wider mb-2">Node types</p>
          {nodeTypes.map(({ type, label }) => (
            <Button key={type} variant="ghost" size="sm" className="justify-start">
              {label}
            </Button>
          ))}
        </aside>

        <main className="flex-1 relative overflow-auto p-8">
          <div className="min-h-[600px] rounded-card bg-[rgb(var(--background))] border border-border shadow-card relative">
            {isNew ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 max-w-md">
                  <p className="text-muted">New board. Add nodes from the toolbar or node types panel.</p>
                  <Button asChild variant="primary">
                    <Link to="/dashboard">Back to dashboard</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-8">
                <p className="text-muted">Board canvas (read-only demo). In production: infinite zoomable surface with nodes and edges.</p>
                <p className="text-sm text-muted mt-2">Board ID: {boardId}</p>
              </div>
            )}
          </div>
        </main>

        <aside className="hidden xl:flex w-80 shrink-0 flex-col border-l border-border bg-[rgb(var(--background))] overflow-auto">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-[rgb(var(--foreground))]">AI Agent</h3>
            <p className="text-sm text-muted mt-1">Suggestions, action cards, history</p>
          </div>
          <div className="flex-1 p-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-semibold">Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted">Open a node to see AI suggestions and actions.</p>
              </CardContent>
            </Card>
          </div>
        </aside>
      </div>

      <footer className="flex h-10 shrink-0 items-center gap-2 border-t border-border bg-[rgb(var(--background))] px-4">
        <span className="text-xs text-muted">Version history</span>
        <div className="flex-1 h-1.5 rounded-full bg-border max-w-xs" aria-hidden />
        <span className="text-xs text-muted">Branch: main</span>
      </footer>
    </div>
  )
}
