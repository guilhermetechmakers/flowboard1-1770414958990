import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Lock, User, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const signupSchema = z
  .object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    org: z.string().optional(),
    terms: z.literal(true, { errorMap: () => ({ message: 'You must accept the terms and privacy policy' }) }),
  })

type SignupForm = z.infer<typeof signupSchema>

export function SignupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (_data: SignupForm) => {
    setIsLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 800))
      navigate('/email-verification')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Create an account</h1>
        <p className="mt-2 text-sm text-muted">Enter your details to get started.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input id="name" placeholder="Your name" className="pl-9" hasError={!!errors.name} {...register('name')} />
          </div>
          {errors.name && <p className="text-sm text-accent-error">{errors.name.message}</p>}
        </div>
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
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input
              id="password"
              type="password"
              placeholder="At least 8 characters"
              className="pl-9"
              hasError={!!errors.password}
              {...register('password')}
            />
          </div>
          {errors.password && <p className="text-sm text-accent-error">{errors.password.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="org">Organization (optional)</Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden />
            <Input id="org" placeholder="Company or team" className="pl-9" {...register('org')} />
          </div>
        </div>
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            className="mt-1 h-4 w-4 rounded border-border text-primary focus:ring-primary"
            {...register('terms')}
          />
          <Label htmlFor="terms" className="font-normal text-muted text-sm leading-tight">
            I agree to the <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and{' '}
            <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
          </Label>
        </div>
        {errors.terms && <p className="text-sm text-accent-error">{errors.terms.message}</p>}
        <Button type="submit" className="w-full" isLoading={isLoading} disabled={isLoading}>
          Sign up
        </Button>
      </form>
      <p className="text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}
