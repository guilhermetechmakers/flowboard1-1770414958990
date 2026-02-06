import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CreditCard, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const plans = [
  { id: 'free', name: 'Free', price: 0, period: 'forever' },
  { id: 'pro', name: 'Pro', price: 19, period: 'month' },
  { id: 'team', name: 'Team', price: 49, period: 'month' },
]

export function CheckoutPage() {
  const [plan, setPlan] = useState('pro')
  const [annual, setAnnual] = useState(true)
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Checkout</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in max-w-3xl">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setAnnual(false)}
            className={`px-4 py-2 rounded-button text-sm font-medium ${!annual ? 'bg-primary text-primary-foreground' : 'bg-surface text-muted'}`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            className={`px-4 py-2 rounded-button text-sm font-medium ${annual ? 'bg-primary text-primary-foreground' : 'bg-surface text-muted'}`}
          >
            Annual
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.id}
              className={`cursor-pointer transition-all ${plan === p.id ? 'ring-2 ring-primary shadow-glow' : ''}`}
              onClick={() => setPlan(p.id)}
            >
              <CardHeader>
                <CardTitle>{p.name}</CardTitle>
                <p className="text-2xl font-semibold text-[rgb(var(--foreground))]">
                  ${p.price}
                  <span className="text-sm font-normal text-muted">/{p.period}</span>
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" aria-hidden /> Payment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="card">Card number</Label>
              <Input id="card" placeholder="4242 4242 4242 4242" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="exp">Expiry</Label>
                <Input id="exp" placeholder="MM/YY" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" placeholder="123" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="coupon">Coupon (optional)</Label>
              <Input id="coupon" placeholder="COUPON" />
            </div>
            <Button variant="primary" className="w-full">
              <Check className="mr-2 h-4 w-4" /> Confirm & pay
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
