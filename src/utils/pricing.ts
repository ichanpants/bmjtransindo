import { ADDONS } from '../data/addons'
import { DP_PERCENT } from '../data/config'
import { FLEET } from '../data/fleet'
import type { BookingItem, FleetItem } from '../types/booking'

const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 })
export const formatRupiah = (n: number): string => rupiah.format(n).replace(/\s/g, '')

export const getFleet = (id: string): FleetItem | undefined => FLEET.find((f) => f.id === id)

/** Durasi dalam hari (per 24 jam, dibulatkan ke atas, minimal 1). 0 jika tanggal tidak valid. */
export function calcDays(pickup: string, dropoff: string): number {
  const a = new Date(pickup).getTime()
  const b = new Date(dropoff).getTime()
  if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) return 0
  return Math.max(1, Math.ceil((b - a) / 86_400_000))
}

export interface Estimate {
  days: number
  lines: { item: FleetItem; qty: number; subtotal: number }[]
  total: number
  dp: number
  /** add-on yang harganya masih dikonfirmasi admin */
  pendingAddons: string[]
}

export function estimate(items: BookingItem[], days: number, addonIds: string[]): Estimate {
  const lines = items.flatMap((bi) => {
    const item = getFleet(bi.fleetId)
    return item ? [{ item, qty: bi.qty, subtotal: item.dailyRate * bi.qty * days }] : []
  })
  const units = items.reduce((s, i) => s + i.qty, 0)
  let total = lines.reduce((s, l) => s + l.subtotal, 0)
  const pendingAddons: string[] = []
  for (const id of addonIds) {
    const a = ADDONS.find((x) => x.id === id)
    if (!a) continue
    if (a.price === null) pendingAddons.push(a.label)
    else total += a.price * (a.id === 'sopir' ? units * days : 1)
  }
  return { days, lines, total, dp: Math.round(total * DP_PERCENT), pendingAddons }
}
