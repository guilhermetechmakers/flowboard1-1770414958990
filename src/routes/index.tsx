import { createBrowserRouter } from 'react-router-dom'
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { PasswordResetPage } from '@/pages/password-reset'
import { EmailVerificationPage } from '@/pages/email-verification'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { AuthLayout } from '@/components/layout/auth-layout'
import { DashboardOverviewPage } from '@/pages/dashboard/overview'
import { DashboardProjectsPage } from '@/pages/dashboard/projects'
import { DashboardAnalyticsPage } from '@/pages/dashboard/analytics'
import { DashboardUsersPage } from '@/pages/dashboard/users'
import { DashboardSettingsPage } from '@/pages/dashboard/settings'
import { BoardPage } from '@/pages/board'
import { TemplatesPage } from '@/pages/templates'
import { ImportExportPage } from '@/pages/import-export'
import { SettingsPage } from '@/pages/settings'
import { HelpPage } from '@/pages/help'
import { AdminDashboardPage } from '@/pages/admin'
import { ProfilePage } from '@/pages/profile'
import { CheckoutPage } from '@/pages/checkout'
import { BillingPage } from '@/pages/billing'
import { PrivacyPage } from '@/pages/privacy'
import { TermsPage } from '@/pages/terms'
import { NotFoundPage } from '@/pages/not-found'
import { ServerErrorPage } from '@/pages/server-error'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/help', element: <HelpPage /> },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
      { path: '/password-reset', element: <PasswordResetPage /> },
      { path: '/email-verification', element: <EmailVerificationPage /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'projects', element: <DashboardProjectsPage /> },
      { path: 'analytics', element: <DashboardAnalyticsPage /> },
      { path: 'users', element: <DashboardUsersPage /> },
      { path: 'settings', element: <DashboardSettingsPage /> },
    ],
  },
  { path: '/board/new', element: <BoardPage /> },
  { path: '/board/:boardId', element: <BoardPage /> },
  { path: '/templates', element: <TemplatesPage /> },
  { path: '/import-export', element: <ImportExportPage /> },
  { path: '/settings', element: <SettingsPage /> },
  { path: '/settings/profile', element: <ProfilePage /> },
  { path: '/settings/organization', element: <SettingsPage /> },
  { path: '/settings/ai', element: <SettingsPage /> },
  { path: '/settings/integrations', element: <SettingsPage /> },
  { path: '/settings/notifications', element: <SettingsPage /> },
  { path: '/settings/security', element: <SettingsPage /> },
  { path: '/admin', element: <AdminDashboardPage /> },
  { path: '/profile', element: <ProfilePage /> },
  { path: '/checkout', element: <CheckoutPage /> },
  { path: '/billing', element: <BillingPage /> },
  { path: '/500', element: <ServerErrorPage /> },
  { path: '/404', element: <NotFoundPage /> },
  { path: '*', element: <NotFoundPage /> },
])
