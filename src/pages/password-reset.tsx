import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const requestSchema = z.object({ email: z.string().email('Invalid email') })

type RequestForm = z.infer<typeof requestSchema>

export function PasswordResetPage() {
  const [sent, setSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestForm>({ resolver: zodResolver(requestSchema) })

  const onSubmit = async (_data: RequestForm) => {
    setIsLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 600))
      setSent(true)
    } finally {
      setIsLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="w-full space-y-6 text-center">
        <div className="rounded-card bg-accent-success/10 p-4 text-accent-success text-sm">
          Check your email for a link to reset your password.
        </div>
        <Link to="/login" className="block">
          <Button variant="primary" className="w-full">Back to log in</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Reset password</h1>
        <p className="mt-2 text-sm text-muted">Enter your email and we&apos;ll send you a reset link.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="pl-9"
              hasError={!!errors.email}
              {...register('email')}
            />
          </div>
          {errors.email && <p className="text-sm text-accent-error">{errors.email.message}</p>}
        </div>
        <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
          Send reset link
        </Button>
      </form>
      <p className="text-center text-sm text-muted">
        <Link to="/login" className="text-primary hover:underline">Back to log in</Link>
      </p>
    </div>
  )
}
