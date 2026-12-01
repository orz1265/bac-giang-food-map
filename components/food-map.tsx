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

// 圖資微調補償（修正 Google 座標與 OpenStreetMap 在北江當地的圖資偏移）
const LAT_OFFSET = -0.0004
const LNG_OFFSET = -0.0005

function pinIcon(emoji: string, variant: 'default' | 'active' | 'hotel') {
  const cls = variant === 'active' ? 'is-active' : variant === 'hotel' ? 'is-hotel' : ''
  return L.divIcon({
    className: 'food-pin-wrap',
    html: `<div class="food-pin ${cls}"><span>${emoji}</span></div>`,
    iconSize: L.point(38, 38),
    iconAnchor: L.point(19, 46),
    popupAnchor: L.point(0, -46),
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
    if (!target?.geo.coords) return
    handledNonce.current = selection.nonce

    map.closePopup()
    if (pendingOpen.current) map.off('moveend', pendingOpen.current)
    const openPopup = () => markerRefs.current[target.id]?.openPopup()
    pendingOpen.current = openPopup
    map.once('moveend', openPopup)
    map.flyTo(
      L.latLng(target.geo.coords.lat + LAT_OFFSET, target.geo.coords.lng + LNG_OFFSET),
      17,
      { duration: 1.1 }
    )
  }, [selection, restaurants, map, markerRefs])

  return null
}

export default function FoodMap({ restaurants, selection, onSelect }: FoodMapProps) {
  const markerRefs = useRef<Record<string, L.Marker | null>>({})
  const hotelIcon = useMemo(() => pinIcon('🏨', 'hotel'), [])
  const tileUrl = 'https://openstreetmap.org' + '{z}/{x}/{y}.png'

  return (
    <MapContainer
      center={L.latLng(HOTEL.lat + LAT_OFFSET, HOTEL.lng + LNG_OFFSET)}
      zoom={15}
      zoomControl={false}
      className="h-full w-full"
      aria-label="北江美食互動地圖"
    >
      <TileLayer
        attribution='&copy; OpenStreetMap'
        url={tileUrl}
        maxZoom={19}
      />

      <Marker
        position={L.latLng(HOTEL.lat + LAT_OFFSET, HOTEL.lng + LNG_OFFSET)}
        icon={hotelIcon}
        zIndexOffset={-100}
      >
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
            position={L.latLng(r.geo.coords.lat + LAT_OFFSET, r.geo.coords.lng + LNG_OFFSET)}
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
