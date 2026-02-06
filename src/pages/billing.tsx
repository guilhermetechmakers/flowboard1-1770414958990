import { Link } from 'react-router-dom'
import { CreditCard, Download, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const mockTransactions = [
  { id: '1', date: '2025-02-01', amount: '$19.00', status: 'Paid', invoice: '#' },
  { id: '2', date: '2025-01-01', amount: '$19.00', status: 'Paid', invoice: '#' },
]

export function BillingPage() {
  const isLoading = false
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Billing & transactions</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Download CSV
            </Button>
            <Button asChild variant="primary" size="sm">
              <Link to="/checkout">Upgrade</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" aria-hidden /> AI credits usage
            </CardTitle>
            <p className="text-sm text-muted">Usage breakdown this month</p>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-24 w-full" />
            ) : (
              <p className="text-2xl font-semibold text-[rgb(var(--foreground))]">1,240 / 2,000 credits</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" aria-hidden /> Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted">
                      <th className="pb-2 pr-4">Date</th>
                      <th className="pb-2 pr-4">Amount</th>
                      <th className="pb-2 pr-4">Status</th>
                      <th className="pb-2">Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTransactions.map((t) => (
                      <tr key={t.id} className="border-b border-border">
                        <td className="py-3 pr-4">{t.date}</td>
                        <td className="py-3 pr-4">{t.amount}</td>
                        <td className="py-3 pr-4">{t.status}</td>
                        <td className="py-3">
                          <a href={t.invoice} className="text-primary hover:underline">
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
