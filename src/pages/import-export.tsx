import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Upload, Download, FileJson, FileSpreadsheet, Image, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ImportExportPage() {
  const [importFile, setImportFile] = useState<File | null>(null)
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      <header className="border-b border-border bg-[rgb(var(--background))] px-4 py-4">
        <div className="container mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-h2 font-semibold text-[rgb(var(--foreground))]">Import & Export</h1>
          <Link to="/dashboard">
            <Button variant="outline">Back to dashboard</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6 space-y-8 animate-fade-in">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" aria-hidden /> Import
              </CardTitle>
              <p className="text-sm text-muted">Upload CSV or JSON. Map columns and validate before import.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>File</Label>
                <Input
                  type="file"
                  accept=".csv,.json"
                  onChange={(e) => setImportFile(e.target.files?.[0] ?? null)}
                  className="h-auto py-2"
                />
              </div>
              <Button variant="primary" disabled={!importFile}>
                Validate & import
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" aria-hidden /> Export
              </CardTitle>
              <p className="text-sm text-muted">Export selected area or nodes as PNG, PDF, CSV, or JSON.</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <Image className="mr-2 h-4 w-4" /> PNG
                </Button>
                <Button variant="outline" size="sm">
                  <FileText className="mr-2 h-4 w-4" /> PDF
                </Button>
                <Button variant="outline" size="sm">
                  <FileSpreadsheet className="mr-2 h-4 w-4" /> CSV
                </Button>
                <Button variant="outline" size="sm">
                  <FileJson className="mr-2 h-4 w-4" /> JSON
                </Button>
              </div>
              <Button variant="primary">Export</Button>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Import / export history</CardTitle>
            <p className="text-sm text-muted">Recent imports and exports with download links.</p>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted">No history yet.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
