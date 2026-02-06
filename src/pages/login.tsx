import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean().optional(),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: false },
  })

  const onSubmit = async (_data: LoginForm) => {
    setIsLoading(true)
    try {
      // Placeholder: call auth API
      await new Promise((r) => setTimeout(r, 800))
      navigate('/dashboard')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Log in</h1>
        <p className="mt-2 text-sm text-muted">Enter your email and password to access your account.</p>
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
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/password-reset" className="text-sm text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="pl-9"
              hasError={!!errors.password}
              {...register('password')}
            />
          </div>
          {errors.password && <p className="text-sm text-accent-error">{errors.password.message}</p>}
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="remember"
            className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
            {...register('remember')}
          />
          <Label htmlFor="remember" className="font-normal text-muted">
            Remember me
          </Label>
        </div>
        <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Log in'}
        </Button>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden>
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase text-muted">
          <span className="bg-[rgb(var(--background))] px-2">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" disabled>
          Google
        </Button>
        <Button type="button" variant="outline" disabled>
          Microsoft
        </Button>
      </div>
      <p className="text-center text-sm text-muted">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-medium text-primary hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  )
}
