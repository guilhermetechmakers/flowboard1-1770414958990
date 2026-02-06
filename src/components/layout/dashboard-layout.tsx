import { useState, useCallback } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Search, Bell, User, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DashboardSidebar, SIDEBAR_STORAGE_KEY } from './dashboard-sidebar'

const SIDEBAR_WIDTH_COLLAPSED = 72
const SIDEBAR_WIDTH = 256

export function DashboardLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const handleCollapsedChange = useCallback((next: boolean) => {
    setSidebarCollapsed(next)
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
    } catch {
      /* no-op */
    }
  }, [])
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const offset = sidebarCollapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH

  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <DashboardSidebar collapsed={sidebarCollapsed} onCollapsedChange={handleCollapsedChange} />
      <div
        className="transition-[margin-left] duration-300 ease-in-out min-h-screen"
        style={{ marginLeft: offset }}
      >
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-[rgb(var(--background))] px-4 md:px-6">
          <div className="flex-1 flex items-center gap-2 max-w-xl">
            <Search className="h-4 w-4 text-muted shrink-0" aria-hidden />
            <Input
              placeholder="Search projects, boards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 bg-surface focus-visible:ring-0 h-9"
              aria-label="Search"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard?action=new-board')} aria-label="Create project">
              <Plus className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => navigate('/profile')} aria-label="Profile">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </header>
        <main className="p-4 md:p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
