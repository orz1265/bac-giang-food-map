'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { HOTEL, getMapsUrl } from '@/lib/restaurants'
import type { LocatedRestaurant } from '@/lib/geocode'

export type Selection = { id: string; nonce: number } | null

type FoodMapProps = {
  restaurants: LocatedRestaurant[]
  selection: Selection
  onSelect: (id: string) => void
}

function pinIcon(emoji: string, variant: 'default' | 'active' | 'hotel') {
  const cls = variant === 'active' ? 'is-active' : variant === 'hotel' ? 'is-hotel' : ''
  return L.divIcon({
    className: 'food-pin-wrap',
    html: `<div class="food-pin ${cls}"><span>${emoji}</span></div>`,
    iconSize: L.point(38, 38),
    iconAnchor: L.point(19, 38),
    popupAnchor: L.point(0, -38),
  })
}



function FlyController({
  selection,
  restaurants,
  markerRefs,
}: {
  selection: Selection
  restaurants: LocatedRestaurant[]
  markerRefs: React.RefObject<Record<string, L.Marker | null>>
}) {
  const map = useMap()
  const handledNonce = useRef<number | null>(null)
  const pendingOpen = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (!selection || handledNonce.current === selection.nonce) return
    const target = restaurants.find((r) => r.id === selection.id)
    // Coordinates may still be geocoding; this effect reruns when they arrive.
    if (!target?.geo.coords) return
    handledNonce.current = selection.nonce

    map.closePopup()
    if (pendingOpen.current) map.off('moveend', pendingOpen.current)
    const openPopup = () => markerRefs.current[target.id]?.openPopup()
    pendingOpen.current = openPopup
    map.once('moveend', openPopup)
    map.flyTo([target.geo.coords.lat, target.geo.coords.lng], 17, { duration: 1.1 })
  }, [selection, restaurants, map, markerRefs])

  return null
}

export default function FoodMap({ restaurants, selection, onSelect }: FoodMapProps) {
  const markerRefs = useRef<Record<string, L.Marker | null>>({})
  const hotelIcon = useMemo(() => pinIcon('🏨', 'hotel'), [])

  return (
    <MapContainer
      center={[HOTEL.lat, HOTEL.lng]}
      zoom={15}
      zoomControl={false}
      className="h-full w-full"
      aria-label="北江美食互動地圖"
    >
      {/* CARTO Positron 目前需要 API Key，改用免費 OSM 圖層，並在 globals.css 以灰階濾鏡做出 Positron 般的淡雅風格 */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />

      <Marker position={[HOTEL.lat, HOTEL.lng]} icon={hotelIcon} zIndexOffset={-100}>
        <Popup>
          <div className="m-0 text-sm font-bold">{'🏨 我們住這裡'}</div>
          <div className="m-0 mt-1 text-xs text-muted-foreground">{HOTEL.name}</div>
          <div className="m-0 text-xs text-muted-foreground">{HOTEL.address}</div>
        </Popup>
      </Marker>

      {restaurants.map((r) => {
        if (!r.geo.coords) return null
        return (
        <Marker
          key={r.id}
          position={[r.geo.coords.lat, r.geo.coords.lng]}
          icon={pinIcon(r.emoji, selection?.id === r.id ? 'active' : 'default')}
          zIndexOffset={selection?.id === r.id ? 1000 : 0}
          ref={(m) => {
            markerRefs.current[r.id] = m
          }}
          eventHandlers={{ click: () => onSelect(r.id) }}
        >
          <Popup minWidth={220} maxWidth={260}>
            <div className="flex flex-col gap-2">
              <div>
                <div className="m-0 text-base leading-snug font-bold">{r.name}</div>
                <div className="m-0 text-xs text-muted-foreground">
                  {r.nameZh}・{r.avgCost}
                </div>
              </div>
              <div className="m-0 rounded-lg bg-highlight px-2 py-1.5 text-xs leading-relaxed text-highlight-foreground">
                <span className="font-bold">{'必點｜'}</span>
                {r.mustOrder.join('、')}
              </div>
              <div className="m-0 text-xs leading-relaxed">{`💬 ${r.review}`}</div>
           <a
             href={getMapsUrl(r)}
             target="_blank"
             rel="noopener noreferrer"
             className="mt-1 inline-flex items-center justify-center rounded-full bg-primary px-3 py-2 text-xs font-bold !text-primary-foreground no-underline"
           >
             {'📍 Google 導航'}
           </a>

            </div>
          </Popup>
        </Marker>
        )
      })}

      <FlyController selection={selection} restaurants={restaurants} markerRefs={markerRefs} />
    </MapContainer>
  )
}
