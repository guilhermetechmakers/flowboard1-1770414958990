import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderKanban,
  Settings,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Download,
  LayoutTemplate,
  Menu,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export const SIDEBAR_STORAGE_KEY = 'flowboard-sidebar-collapsed'

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard/users', label: 'Users', icon: Users },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
]

const quickActions = [
  { to: '/dashboard?action=new-board', label: 'New Board', icon: Plus },
  { to: '/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/import-export', label: 'Import', icon: Download },
]

interface DashboardSidebarProps {
  collapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
}

export function DashboardSidebar({ collapsed: controlledCollapsed, onCollapsedChange }: DashboardSidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const collapsed = controlledCollapsed ?? internalCollapsed
  const setCollapsed = onCollapsedChange ?? ((next: boolean) => {
    setInternalCollapsed(next)
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
    } catch {
      /* no-op */
    }
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleCollapsed = () => setCollapsed(!collapsed)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex items-center gap-3 rounded-button px-3 py-2.5 text-sm font-medium transition-colors duration-200',
      isActive
        ? 'bg-primary text-primary-foreground'
        : 'text-muted hover:bg-surface hover:text-[rgb(var(--foreground))]'
    )

  const sidebarContent = (
    <>
      <div className="flex h-14 items-center justify-between px-4 border-b border-border">
        {!collapsed && (
          <NavLink to="/dashboard" className="font-semibold text-lg text-[rgb(var(--foreground))]">
            FlowBoard
          </NavLink>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto md:ml-0"
          onClick={collapsed ? () => setMobileOpen(false) : toggleCollapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>
      <nav className="flex flex-col gap-1 p-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkClass} end={to === '/dashboard'}>
            <Icon className="h-5 w-5 shrink-0" aria-hidden />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
      {!collapsed && (
        <div className="mt-4 border-t border-border pt-4 px-2">
          <p className="px-3 text-xs font-medium text-muted uppercase tracking-wider mb-2">Quick actions</p>
          {quickActions.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-button px-3 py-2 text-sm transition-colors',
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-surface hover:text-[rgb(var(--foreground))]'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </>
  )

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed left-4 top-4 z-50 md:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[rgb(var(--overlay))]/40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-full w-64 flex flex-col bg-[rgb(var(--surface))] border-r border-border transition-transform duration-300 ease-in-out',
          collapsed && 'w-[72px]',
          'md:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {sidebarContent}
      </aside>
    </>
  )
}
