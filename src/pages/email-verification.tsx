import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function EmailVerificationPage() {
  const [searchParams] = useSearchParams()
  const status = searchParams.get('status') ?? 'pending'
  const [resending, setResending] = useState(false)
  const success = status === 'success'

  const handleResend = async () => {
    setResending(true)
    try {
      await new Promise((r) => setTimeout(r, 800))
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="w-full space-y-8 text-center">
      <div>
        {success ? (
          <>
            <CheckCircle className="mx-auto h-16 w-16 text-accent-success" aria-hidden />
            <h1 className="mt-4 text-h2 font-semibold text-[rgb(var(--foreground))]">Email verified</h1>
            <p className="mt-2 text-muted">Your account is ready. Continue to the dashboard.</p>
          </>
        ) : (
          <>
            <XCircle className="mx-auto h-16 w-16 text-accent-error" aria-hidden />
            <h1 className="mt-4 text-h2 font-semibold text-[rgb(var(--foreground))]">Verification needed</h1>
            <p className="mt-2 text-muted">We sent a verification link to your email. Click it to verify, or resend below.</p>
          </>
        )}
      </div>
      <div className="flex flex-col gap-3">
        <Button asChild variant="primary" className="w-full">
          <Link to="/dashboard">Continue to dashboard</Link>
        </Button>
        {!success && (
          <Button variant="outline" className="w-full" onClick={handleResend} disabled={resending}>
            {resending ? 'Sending…' : 'Resend verification email'}
          </Button>
        )}
      </div>
    </div>
  )
}
