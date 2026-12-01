import Link from 'next/link'
import { ArrowUpRight, BarChart3, Package, Store, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const destinations = [
  {
    title: 'Products',
    description: 'Add, edit, and organize your product catalog.',
    href: '/dashboard/products',
    icon: Package,
  },
  {
    title: 'Storefront',
    description: 'Customize how your store looks to customers.',
    href: '/dashboard/edit',
    icon: Store,
  },
  {
    title: 'Customers',
    description: 'View the people who buy from your store.',
    href: '/dashboard/customers',
    icon: Users,
  },
  {
    title: 'Analytics',
    description: 'Review your store performance and activity.',
    href: '/dashboard/analytics',
    icon: BarChart3,
  },
]

export default function EcommerceHomePage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">eCommerce</p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Manage your store</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Your products, storefront, customers, and performance in one place.
        </p>
      </header>

      <section aria-label="Store tools" className="grid gap-4 sm:grid-cols-2">
        {destinations.map(({ title, description, href, icon: Icon }) => (
          <Link key={title} href={href} className="group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Card className="h-full transition-colors group-hover:bg-muted/30">
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <CardTitle className="text-base">{title}</CardTitle>
                </div>
                <ArrowUpRight aria-hidden="true" className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </CardHeader>
              <CardContent>
                <CardDescription>{description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  )
}
