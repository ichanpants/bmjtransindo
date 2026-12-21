import { ADMIN_WA, DP_PERCENT } from '../data/config'
import { BRANCHES } from '../data/locations'
import type { Schedule } from '../types/booking'
import type { Estimate } from './pricing'
import { formatRupiah } from './pricing'

const fmtDate = (v: string): string => {
  const d = new Date(v)
  const date = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
  const time = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.')
  return `${date} (${time})`
}

/** ID provisional; Apps Script dapat menerbitkan ID resmi di sheet. */
export function makeBookingId(): string {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  const key = `bmj-seq-${ymd}`
  const seq = (Number(localStorage.getItem(key)) || 0) + 1
  localStorage.setItem(key, String(seq))
  return `BMJ-${ymd}-${String(seq).padStart(3, '0')}`
}

export interface OrderInfo {
  id: string
  schedule: Schedule
  estimate: Estimate
  addons: string[]
  name: string
  phone: string
  payment: string
  notes: string
}

export function buildMessage(o: OrderInfo): string {
  const branch = BRANCHES.find((b) => b.id === o.schedule.branch)
  const lines = o.estimate.lines.map((l, i) => `${i + 1}. ${l.item.name} (x${l.qty}) - ${formatRupiah(l.subtotal)}`)
  return [
    'Halo Admin Bimo Joyo Transindo, saya ingin booking armada:',
    '',
    `ID Booking: ${o.id}`,
    `Cabang Ambil: ${branch?.name.replace('Cabang ', '')} (${branch?.address})`,
    `Jadwal: ${fmtDate(o.schedule.pickup)} - ${fmtDate(o.schedule.dropoff)} [${o.estimate.days} Hari]`,
    `Layanan: ${o.schedule.mode === 'dengan-sopir' ? 'Dengan Sopir' : 'Lepas Kunci'}`,
    ...(o.addons.length ? [`Tambahan: ${o.addons.join(', ')} (harga dikonfirmasi admin)`] : []),
    '',
    'Daftar Unit:',
    ...lines,
    '',
    `Estimasi Total: ${formatRupiah(o.estimate.total)} (Belum termasuk BBM/Tol/Parkir jika ada)`,
    `Estimasi DP (${Math.round(DP_PERCENT * 100)}%): ${formatRupiah(o.estimate.dp)}`,
    `Metode Pembayaran: ${o.payment}`,
    '',
    `Nama: ${o.name}`,
    `No. WA: ${o.phone}`,
    `Rute / Catatan: ${o.notes || '-'}`,
    'Mohon info ketersediaan unitnya. Terima kasih!',
  ].join('\n')
}

export const waUrl = (text: string): string => `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`
