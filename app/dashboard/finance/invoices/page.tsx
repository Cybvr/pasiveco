'use client'

import { useAuth } from '@/hooks/useAuth'
import Invoices from '@/app/dashboard/settings/plan-billing/invoices'

export default function FinanceInvoicesPage() {
  const { user } = useAuth()

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Finance</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Invoices</h1>
        <p className="text-sm text-muted-foreground">Review and download your billing invoices.</p>
      </header>
      <Invoices userId={user?.uid} />
    </div>
  )
}
