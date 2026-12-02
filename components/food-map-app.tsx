'use client'

import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CATEGORIES, type CategoryFilter } from '@/lib/restaurants'
import { useLocatedRestaurants } from '@/lib/geocode'
import { RestaurantCard } from '@/components/restaurant-card'
import type { Selection } from '@/components/food-map'

const FoodMap = dynamic(() => import('@/components/food-map'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-secondary text-sm text-muted-foreground">
      {'地圖載入中…'}
    </div>
  ),
})

export function FoodMapApp() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('全部')
  const [selection, setSelection] = useState<Selection>(null)

  const restaurants = useLocatedRestaurants()
  const pendingCount = restaurants.filter((r) => r.geo.status === 'pending').length
  const failedCount = restaurants.filter((r) => r.geo.status === 'failed').length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return restaurants.filter((r) => {
      const matchCategory = category === '全部' || r.categories.includes(category)
      if (!matchCategory) return false
      if (!q) return true
      return [r.name, r.nameZh, r.area, r.address, r.review, ...r.mustOrder].join(' ').toLowerCase().includes(q)
    })
  }, [restaurants, query, category])

  const select = (id: string, scrollToCard = false) => {
    setSelection({ id, nonce: Date.now() })
    if (scrollToCard) {
      requestAnimationFrame(() =>
        document.getElementById(`card-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      )
    }
  }

  const pickRandom = () => {
    const base = filtered.length > 0 ? filtered : restaurants
    const located = base.filter((r) => r.geo.coords)
    const pool = located.length > 0 ? located : base
    const candidates = pool.length > 1 ? pool.filter((r) => r.id !== selection?.id) : pool
    const pick = candidates[Math.floor(Math.random() * candidates.length)]
    if (filtered.length === 0) {
      setQuery('')
      setCategory('全部')
    }
    select(pick.id, true)
  }

  return (
    <div className="grid h-dvh grid-rows-[auto_40dvh_minmax(0,1fr)] overflow-hidden bg-background lg:grid-cols-[440px_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)]">
      <header className="z-20 flex items-center justify-between gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur lg:col-start-1 lg:px-6 lg:py-5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.2em] text-primary">BẮC GIANG FOOD MAP</p>
          <h1 className="truncate text-lg leading-tight font-black lg:text-2xl">{'Fii 北江美食地圖'}</h1>
        </div>
        <button
          type="button"
          onClick={pickRandom}
          className="shrink-0 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-[0_6px_16px_-6px] shadow-primary/60 transition-transform hover:scale-[1.03] active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {'🎲 隨機抽一家'}
        </button>
      </header>

      <section
        aria-label="地圖"
        className="relative z-0 border-b lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:border-l"
      >
        <FoodMap restaurants={restaurants} selection={selection} onSelect={(id) => select(id, true)} />
      </section>

      <section aria-label="美食清單" className="overflow-y-auto lg:col-start-1 lg:row-start-2">
        <div className="sticky top-0 z-20 space-y-3 bg-background/95 px-4 pt-4 pb-3 backdrop-blur lg:px-6">
          <label className="relative block">
            <span className="sr-only">{'搜尋店名或料理'}</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋店名、料理，例如：河粉、牛肉"
              className="h-11 w-full rounded-full border bg-card pr-10 pl-10 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清除搜尋"
                className="absolute top-1/2 right-3 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
              >
                <X className="size-4" />
              </button>
            )}
          </label>

          <div role="tablist" aria-label="美食分類" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:-mx-6 lg:px-6">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                  category === c
                    ? 'border-foreground bg-foreground text-background'
                    : 'bg-card text-foreground/70 hover:border-foreground/30',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 pb-8 lg:px-6">
          <p className="mb-3 text-xs text-muted-foreground" aria-live="polite">
            {`共 ${filtered.length} 間・Zen Central Hotel 周邊`}
            {pendingCount > 0 && `・正在依地址定位（剩 ${pendingCount} 間）`}
            {pendingCount === 0 && failedCount > 0 && `・${failedCount} 間查無座標，請補完整地址`}
          </p>
          {filtered.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {filtered.map((r) => (
                <li key={r.id}>
                  <RestaurantCard restaurant={r} active={selection?.id === r.id} onSelect={(id) => select(id)} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border border-dashed px-6 py-12 text-center">
              <p className="text-3xl" aria-hidden="true">
                {'🥢'}
              </p>
              <p className="mt-2 text-sm font-medium">{'找不到符合的店家'}</p>
              <p className="mt-1 text-xs text-muted-foreground">{'換個關鍵字，或直接隨機抽一家吧！'}</p>
            </div>
          )}
          <p className="mt-6 text-center text-[11px] leading-relaxed text-muted-foreground">
            {'價位：$ ≤ 80K｜$$ 80K~200K｜$$$ 200K 以上（越南盾／人）'}
          </p>
        </div>
      </section>
    </div>
  )
}
