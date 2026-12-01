'use client'

// =============================================================
//  地址轉座標（Geocoding）
//  ・使用免費的 OpenStreetMap Nominatim API
//  ・依使用規範每次請求間隔 1 秒，避免被限流
//  ・查到的結果存在 localStorage，下次開啟直接使用
//  ・想強制全部重查：把 CACHE_KEY 的版本號 +1 即可
// =============================================================

import { useMemo, useSyncExternalStore } from 'react'
import { restaurants, type Coords, type Restaurant } from '@/lib/restaurants'

const CACHE_KEY = 'bg-foodmap-geocode-v1'
const REQUEST_INTERVAL_MS = 1000
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search'

export type GeoStatus = 'manual' | 'cached' | 'geocoded' | 'pending' | 'failed'
export type GeoEntry = { status: GeoStatus; coords: Coords | null }
export type LocatedRestaurant = Restaurant & { geo: GeoEntry }

// 快取格式：{ "地址文字": { lat, lng } 或 null（查無結果） }
type GeoCache = Record<string, Coords | null>

function manualCoords(r: Restaurant): Coords | null {
  return r.lat != null && r.lng != null ? { lat: r.lat - 0.0004, lng: r.lng - 0.0005 } : null
}

function readCache(): GeoCache {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}') as GeoCache
  } catch {
    return {}
  }
}

function writeCache(address: string, coords: Coords | null) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...readCache(), [address]: coords }))
  } catch {
    // 無痕模式或儲存空間已滿時略過快取
  }
}

function buildInitialState(withCache: boolean): Record<string, GeoEntry> {
  const cache = withCache ? readCache() : {}
  return Object.fromEntries(
    restaurants.map((r) => {
      const manual = manualCoords(r)
      if (manual) return [r.id, { status: 'manual', coords: manual }]
      if (r.address in cache) {
        const cached = cache[r.address]
        return [r.id, { status: cached ? 'cached' : 'failed', coords: cached }]
      }
      return [r.id, { status: 'pending', coords: null }]
    }),
  )
}

const serverState = buildInitialState(false)
let state = typeof window === 'undefined' ? serverState : buildInitialState(true)
let started = false
const listeners = new Set<() => void>()

function update(id: string, entry: GeoEntry) {
  state = { ...state, [id]: entry }
  listeners.forEach((listener) => listener())
}

// 門牌查不到時，退一步只用路名查詢
function candidateQueries(address: string) {
  const withoutHouseNumber = address.replace(/^\s*(?:số|so|no\.?)?\s*\d+[a-z]?(?:\/\d+)*\s+/i, '')
  return withoutHouseNumber !== address ? [address, withoutHouseNumber] : [address]
}

async function queryNominatim(q: string): Promise<Coords | null> {
  const params = new URLSearchParams({
    q,
    format: 'jsonv2',
    limit: '1',
    countrycodes: 'vn',
    'accept-language': 'vi',
  })
  const res = await fetch(`${NOMINATIM_URL}?${params}`, { headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Nominatim ${res.status}`)
  const data = (await res.json()) as { lat: string; lon: string }[]
  return data[0] ? { lat: Number(data[0].lat), lng: Number(data[0].lon) } : null
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

async function geocodePending() {
  let isFirstRequest = true
  for (const r of restaurants) {
    if (state[r.id]?.status !== 'pending') continue

    let coords: Coords | null = null
    let networkError = false
    for (const q of candidateQueries(r.address)) {
      if (!isFirstRequest) await wait(REQUEST_INTERVAL_MS)
      isFirstRequest = false
      try {
        coords = await queryNominatim(q)
      } catch {
        networkError = true
        break
      }
      if (coords) break
    }

    update(r.id, { status: coords ? 'geocoded' : 'failed', coords })
    // 網路錯誤不寫入快取，下次開啟會重試
    if (!networkError) writeCache(r.address, coords)
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!started) {
    started = true
    void geocodePending()
  }
  return () => {
    listeners.delete(listener)
  }
}

export function useLocatedRestaurants(): LocatedRestaurant[] {
  const geo = useSyncExternalStore(
    subscribe,
    () => state,
    () => serverState,
  )
  return useMemo(() => restaurants.map((r) => ({ ...r, geo: geo[r.id] })), [geo])
}
