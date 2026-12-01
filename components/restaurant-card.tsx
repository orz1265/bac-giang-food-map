import { cn } from '@/lib/utils'
import { distanceFromHotel, formatDistance, getMapsUrl } from '@/lib/restaurants'
import type { LocatedRestaurant } from '@/lib/geocode'

function distanceLabel({ geo }: LocatedRestaurant) {
  if (geo.coords) return `・距飯店約 ${formatDistance(distanceFromHotel(geo.coords))}`
  return geo.status === 'pending' ? '・依地址定位中…' : '・查無地址座標'
}

type RestaurantCardProps = {
  restaurant: LocatedRestaurant
  active: boolean
  onSelect: (id: string) => void
}

export function RestaurantCard({ restaurant: r, active, onSelect }: RestaurantCardProps) {
  return (
    <article
      id={`card-${r.id}`}
      className={cn(
        'relative scroll-mt-40 rounded-2xl border bg-card p-4 transition-all lg:scroll-mt-48',
        active
          ? 'border-primary shadow-[0_8px_24px_-12px] shadow-primary/40'
          : 'border-border hover:border-foreground/20',
      )}
    >
      <button
        type="button"
        onClick={() => onSelect(r.id)}
        aria-pressed={active}
        className="absolute inset-0 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <span className="sr-only">{`在地圖上查看 ${r.name}`}</span>
      </button>

      <div className="pointer-events-none flex gap-4">
        <div
          aria-hidden="true"
          className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-4xl"
        >
          {r.emoji}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base leading-snug font-bold text-pretty">{r.name}</h3>
            <span className="shrink-0 font-mono text-sm font-bold text-primary">
              {r.price}
              <span className="text-border">{'$$$'.slice(r.price.length)}</span>
            </span>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{r.nameZh}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
            <span className="rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
              {r.area}
            </span>
            <span className="text-muted-foreground">{r.avgCost}</span>
            <span className="text-muted-foreground">{distanceLabel(r)}</span>
          </div>
          <p className="mt-1.5 truncate text-xs text-muted-foreground" title={r.address}>
            {r.address}
          </p>
        </div>
      </div>

      <div className="pointer-events-none mt-3 rounded-xl bg-highlight px-3 py-2 text-sm leading-relaxed text-highlight-foreground">
        <span className="font-bold">{'必點｜'}</span>
        {r.mustOrder.join('、')}
      </div>

      <p className="pointer-events-none mt-3 text-sm leading-relaxed text-foreground/80">
        <span className="font-medium text-foreground">{'脆友短評：'}</span>
        {r.review}
      </p>

      <div className="mt-3 flex justify-end">
        <a
          href={getMapsUrl(r)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-background px-3 py-1.5 text-xs font-bold transition-colors hover:border-primary hover:text-primary"
        >
          {'📍 Google 導航'}
        </a>
      </div>
    </article>
  )
}
