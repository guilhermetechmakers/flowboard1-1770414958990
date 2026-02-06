import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Skeleton } from '@/components/ui/skeleton'

const mockData = [
  { name: 'Mon', boards: 4, nodes: 120 },
  { name: 'Tue', boards: 6, nodes: 180 },
  { name: 'Wed', boards: 5, nodes: 150 },
  { name: 'Thu', boards: 8, nodes: 240 },
  { name: 'Fri', boards: 7, nodes: 210 },
  { name: 'Sat', boards: 2, nodes: 60 },
  { name: 'Sun', boards: 3, nodes: 90 },
]

export function DashboardAnalyticsPage() {
  const isLoading = false
  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Analytics</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Board activity</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={256}>
                <AreaChart data={mockData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-muted text-xs" />
                  <YAxis className="text-muted text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgb(var(--surface))',
                      border: '1px solid rgb(var(--border))',
                      borderRadius: 8,
                    }}
                  />
                  <Area type="monotone" dataKey="boards" stroke="rgb(var(--primary))" fill="rgb(var(--primary) / 0.2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Nodes created</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-64 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={256}>
                <AreaChart data={mockData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-muted text-xs" />
                  <YAxis className="text-muted text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgb(var(--surface))',
                      border: '1px solid rgb(var(--border))',
                      borderRadius: 8,
                    }}
                  />
                  <Area type="monotone" dataKey="nodes" stroke="rgb(var(--accent))" fill="rgb(var(--accent) / 0.2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
