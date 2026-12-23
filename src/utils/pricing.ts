import { FLEET } from '../data/fleet'
import type { BookingItem, FleetItem } from '../types/booking'

export const getFleet = (id: string): FleetItem | undefined => FLEET.find((f) => f.id === id)

/** Durasi dalam hari (per 24 jam, dibulatkan ke atas, minimal 1). 0 jika tanggal tidak valid. */
export function calcDays(pickup: string, dropoff: string): number {
  const a = new Date(pickup).getTime()
  const b = new Date(dropoff).getTime()
  if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) return 0
  return Math.max(1, Math.ceil((b - a) / 86_400_000))
}

export interface Summary {
  days: number
  lines: { item: FleetItem; qty: number }[]
}

export function summarize(items: BookingItem[], days: number): Summary {
  const lines = items.flatMap((bi) => {
    const item = getFleet(bi.fleetId)
    return item ? [{ item, qty: bi.qty }] : []
  })
  return { days, lines }
}
