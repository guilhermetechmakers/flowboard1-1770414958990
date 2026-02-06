import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TermsPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Terms of Service</h1>
          <Link to="/">
            <Button variant="outline">Home</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 max-w-3xl prose prose-neutral dark:prose-invert animate-fade-in">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Agreement</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            By using FlowBoard, you agree to these terms. If you do not agree, do not use our services.
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Acceptable use</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            You must not use FlowBoard for illegal purposes, to harm others, or to violate any applicable laws. We may suspend or terminate accounts that violate these terms.
          </CardContent>
        </Card>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Liability</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            FlowBoard is provided &quot;as is.&quot; We disclaim warranties to the extent permitted by law. Our liability is limited to the amount you paid in the twelve months preceding a claim.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Versioning</CardTitle>
          </CardHeader>
          <CardContent className="text-muted">
            We may update these terms. We will notify you of material changes. Continued use after changes constitutes acceptance. Archived versions are available on request.
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
