import { useState } from 'react'
import { Minus, Plus, Trash2, X } from 'lucide-react'
import { ADDONS } from '../data/addons'
import { DP_PERCENT } from '../data/config'
import { BRANCHES } from '../data/locations'
import type { BookingItem, Schedule } from '../types/booking'
import { calcDays, estimate, formatRupiah, getFleet } from '../utils/pricing'
import CheckoutForm from './CheckoutForm'

interface Props {
  open: boolean
  onClose: () => void
  items: BookingItem[]
  schedule: Schedule
  addons: string[]
  onQty: (id: string, delta: number) => void
  onRemove: (id: string) => void
  onToggleAddon: (id: string) => void
  onDone: () => void
}

export default function BookingDrawer(p: Props) {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart')
  const days = calcDays(p.schedule.pickup, p.schedule.dropoff)
  const est = estimate(p.items, days, p.addons)
  const branch = BRANCHES.find((b) => b.id === p.schedule.branch)
  const close = () => { setStep('cart'); p.onClose() }

  if (!p.open) return null
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70" onClick={close}>
      <aside className="flex h-full w-full max-w-md flex-col border-l border-gold bg-surface" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Daftar Booking">
        <div className="flex items-center justify-between border-b border-gold p-4">
          <h2 className="font-display text-xl font-bold">{step === 'cart' ? 'Daftar Booking' : 'Data Penyewa'}</h2>
          <button onClick={close} aria-label="Tutup" className="rounded-full p-1.5 hover:bg-white/10"><X /></button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {p.items.length === 0 ? (
            <p className="py-16 text-center text-mute">Belum ada unit. Pilih armada lalu tekan <b className="text-gold">+ Booking</b>.</p>
          ) : step === 'cart' ? (
            <>
              <div className="num rounded-xl border border-gold p-3 text-sm text-mute">
                <p>📍 {branch?.name}</p>
                <p>🔑 {p.schedule.mode === 'dengan-sopir' ? 'Dengan Sopir' : 'Lepas Kunci'}</p>
                <p>⏱ Durasi: <b className="text-gold">{days} hari</b></p>
                {days === 0 && <p className="mt-1 text-bad">Atur jadwal yang valid di bagian atas halaman.</p>}
              </div>
              {p.items.map((it) => {
                const f = getFleet(it.fleetId)
                if (!f) return null
                return (
                  <div key={it.fleetId} className="flex items-center gap-3 rounded-xl border border-gold p-3">
                    <div className="flex-1">
                      <p className="font-semibold">{f.name}</p>
                      <p className="num text-sm text-gold">{formatRupiah(f.dailyRate)} <span className="text-mute">/ 24 jam</span></p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="rounded-lg border border-gold p-1.5" onClick={() => p.onQty(it.fleetId, -1)} aria-label="Kurangi"><Minus size={14} /></button>
                      <span className="num w-6 text-center">{it.qty}</span>
                      <button className="rounded-lg border border-gold p-1.5" onClick={() => p.onQty(it.fleetId, 1)} aria-label="Tambah"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => p.onRemove(it.fleetId)} aria-label="Hapus" className="text-bad"><Trash2 size={18} /></button>
                  </div>
                )
              })}
              <div>
                <p className="label">Add-on (harga dikonfirmasi admin)</p>
                <div className="space-y-2">
                  {ADDONS.map((a) => (
                    <label key={a.id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-gold p-3 text-sm">
                      <input type="checkbox" className="h-4 w-4 accent-[#D4AF37]" checked={p.addons.includes(a.id)} onChange={() => p.onToggleAddon(a.id)} />
                      <span className="flex-1"><b>{a.label}</b><br /><span className="text-mute">{a.description}</span></span>
                      <span className="num text-xs text-mute">{a.price === null ? 'Tanya admin' : `${formatRupiah(a.price)}/${a.unit}`}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <CheckoutForm schedule={p.schedule} estimate={est} addons={p.addons} onDone={() => { setStep('cart'); p.onDone() }} />
          )}
        </div>

        {p.items.length > 0 && (
          <div className="space-y-2 border-t border-gold p-4">
            <div className="num flex justify-between text-sm"><span className="text-mute">Estimasi Total</span><b className="text-xl text-gold">{formatRupiah(est.total)}</b></div>
            <div className="num flex justify-between text-sm"><span className="text-mute">Estimasi DP ({Math.round(DP_PERCENT * 100)}%)</span><span>{formatRupiah(est.dp)}</span></div>
            <p className="text-xs text-mute">Estimasi, bukan konfirmasi. Status: <b>Menunggu Cek Unit</b>. Belum termasuk BBM/Tol/Parkir.{est.pendingAddons.length > 0 && ` Add-on ${est.pendingAddons.join(', ')} belum dihitung.`}</p>
            {step === 'cart'
              ? <button className="btn-gold w-full" disabled={days === 0} onClick={() => setStep('checkout')}>Lanjut ke Data Penyewa</button>
              : <button className="btn-ghost w-full" onClick={() => setStep('cart')}>Kembali</button>}
          </div>
        )}
      </aside>
    </div>
  )
}
