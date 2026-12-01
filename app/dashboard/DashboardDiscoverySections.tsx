'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DiscoverySkeleton } from '@/app/common/dashboard/SocialLoading'
import { getPublicUsers, type User } from '@/services/userService'
import { getDisplayAvatar, getDicebearAvatar } from '@/lib/avatar'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import CommunityDiscovery from './CommunityDiscovery'
import { getAllLatestProducts, Product } from '@/services/productsService'
import { Package } from 'lucide-react'
import StarRating from '@/components/products/StarRating'
import VerifiedBadge from '@/components/common/VerifiedBadge'

interface DiscoveryProfile {
  id: string
  name: string
  handle: string
  image: string
  href: string
  category: string
  bio: string
  isFeatured: boolean
  isTrending: boolean
  isVerified: boolean
  createdAt: any
}

const sanitizeHandle = (username?: string) => username?.replace(/^@/, '').trim() || ''

const toDiscoveryProfile = (profile: User): DiscoveryProfile => {
  const cleanHandle = sanitizeHandle(profile.username || profile.email?.split('@')[0])
  const displayName = profile.displayName?.trim() || cleanHandle || 'User'
  const userId = profile.userId || profile.id || ''
  const publicPath = cleanHandle ? `/${cleanHandle}` : '/'

  return {
    id: userId,
    name: displayName,
    handle: cleanHandle,
    image: getDisplayAvatar({
      image: profile.profilePicture || profile.photoURL || '',
      displayName,
      handle: cleanHandle || profile.email || profile.id || 'user',
    }),
    href: publicPath,
    category: profile.category || '',
    bio: profile.bio || '',
    isFeatured: !!profile.isFeatured,
    isTrending: !!profile.isTrending,
    isVerified: !!profile.isVerified,
    createdAt: profile.createdAt,
  }
}

export default function DashboardDiscoverySections({ isHome = false }: { isHome?: boolean }) {
  const [users, setUsers] = useState<DiscoveryProfile[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDiscovery = async () => {
      try {
        const [profiles, latestProducts] = await Promise.all([
          getPublicUsers(),
          getAllLatestProducts(8)
        ])
        setUsers(profiles.map(toDiscoveryProfile).filter((profile) => Boolean(profile.id)))
        setProducts(latestProducts || [])
      } catch (error) {
        console.error('Failed to load discovery data:', error)
      } finally {
        setLoading(false)
      }
    }
    void loadDiscovery()
  }, [])

  const popularProducts = useMemo(() => products.slice(0, 5), [products])
  const topCreators = useMemo(() => users.filter(u => u.isFeatured).slice(0, 8), [users])
  const trendingCreators = useMemo(() => users.filter(u => u.isTrending).slice(0, 8), [users])

  const topics = useMemo(() => {
    const categories = new Set(users.map(u => u.category).filter(Boolean))
    return Array.from(categories).sort().slice(0, 12)
  }, [users])

  if (loading) return <DiscoverySkeleton />
  if (users.length === 0) return null

  const Section = ({ title, creators }: { title: string; creators: DiscoveryProfile[] }) => {
    if (creators.length === 0) return null
    return (
      <div className="space-y-1.5 py-0">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          <Link href="/dashboard/discovery" className="text-xs font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex w-max space-x-5 pb-4 px-1">
            {creators.map((creator) => (
              <Link key={creator.id} href={creator.href} className="w-[170px] group">
                <div className="flex flex-col items-start gap-1">
                   <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-background ring-2 ring-muted/10 transition-all">
                     <Avatar className="h-full w-full rounded-none">
                       <AvatarImage 
                         src={creator.image || getDicebearAvatar(creator.handle)} 
                         alt={creator.handle} 
                         className="object-cover transition-transform duration-500" 
                       />
                       <AvatarFallback className="text-2xl font-bold rounded-none">{creator.handle.slice(0, 1).toUpperCase()}</AvatarFallback>
                     </Avatar>
                     {creator.isVerified && (
                        <VerifiedBadge className="absolute top-2 right-2 z-10 scale-110" />
                     )}
                   </div>
                  <div className="text-left w-full space-y-0">
                    <p className="truncate text-[13px] font-semibold text-foreground leading-tight">@{creator.handle}</p>
                    {creator.bio && (
                      <p className="line-clamp-1 text-[11px] text-muted-foreground whitespace-normal">
                        {creator.bio}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </div>
    )
  }

  return (
    <div className="space-y-4 -mx-1">
      <CommunityDiscovery />
      
      {!isHome && (
        <>
          {popularProducts.length > 0 && (
            <div className="space-y-1.5 py-0">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold text-foreground">Popular this week</h2>
                <Link href="/dashboard/discovery" className="text-xs font-semibold text-primary hover:underline">
                  View all
                </Link>
              </div>
              <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-5 pb-4 px-1">
              {popularProducts.map((product) => {
                const creator = users.find((u) => u.id === product.userId)
                const productSlug = product.slug
                const productHref = creator?.handle ? `/${creator.handle}/product/${productSlug}` : `/product/${productSlug}`
                
                return (
                  <Link key={product.id} href={productHref} className="w-[170px] group">
                    <div className="flex flex-col items-start gap-1">
                      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-background ring-2 ring-muted/10 transition-all">
                        <img 
                          src={product.thumbnail || getDicebearAvatar(product.id || product.name)} 
                          alt={product.name} 
                          className="h-full w-full object-cover transition-transform duration-500"
                          onError={(e) => { e.currentTarget.src = getDicebearAvatar(product.id || product.name) }}
                        />
                      </div>
                      <div className="w-full space-y-0 text-left">
                        <p className="line-clamp-2 text-[13px] font-semibold leading-tight text-foreground">{product.name}</p>
                        <div className="flex items-center justify-between mt-0.5">
                          <p className="truncate text-[11px] text-muted-foreground">
                            {new Intl.NumberFormat(undefined, {
                              style: 'currency',
                              currency: product.currency || 'USD',
                              maximumFractionDigits: 0,
                            }).format(product.price || 0)}
                          </p>
                          <StarRating rating={product.rating} count={product.reviewsCount} className="scale-90 origin-right" />
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>
            </div>
          )}
          
          {topics.length > 0 && (
            <div className="space-y-1.5 py-0">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-semibold text-foreground">Explore topics</h2>
              </div>
              <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-3 pb-4">
              {topics.map((topic) => (
                <Link
                  key={topic}
                  href={`/dashboard/discovery/${encodeURIComponent(topic)}`}
                  className="block flex-shrink-0"
                >
                  <div className="relative aspect-video w-[180px] overflow-hidden rounded-2xl bg-muted">
                    <div className="absolute inset-0 bg-primary/5" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <span className="line-clamp-2 text-[13px] font-bold leading-tight text-foreground">
                        {topic}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="hidden" />
          </ScrollArea>
            </div>
          )}

          <Section title="Top creators" creators={topCreators} />
        </>
      )}
    </div>
  )
}
