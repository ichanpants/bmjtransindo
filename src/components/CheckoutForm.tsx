import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { APPS_SCRIPT_URL, PAYMENT_METHODS } from '../data/config'
import type { Schedule } from '../types/booking'
import type { Estimate } from '../utils/pricing'
import { buildMessage, makeBookingId, waUrl } from '../utils/whatsapp'

interface Props { schedule: Schedule; estimate: Estimate; addons: string[]; onDone: () => void }

export default function CheckoutForm({ schedule, estimate, addons, onDone }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [payment, setPayment] = useState<string>(PAYMENT_METHODS[0])
  const [notes, setNotes] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const order = { id: makeBookingId(), schedule, estimate, addons, name, phone, payment, notes }
    const text = buildMessage(order)
    // Buka WA dulu (sinkron dengan klik) agar tidak diblokir popup blocker
    window.open(waUrl(text), '_blank', 'noopener')
    if (APPS_SCRIPT_URL) {
      const payload = {
        id: order.id, status: 'Baru', cabang: schedule.branch, ambil: schedule.pickup, kembali: schedule.dropoff,
        mode: schedule.mode, hari: estimate.days, unit: estimate.lines.map((l) => ({ id: l.item.id, nama: l.item.name, qty: l.qty })),
        addons, total: estimate.total, dp: estimate.dp, nama: name, wa: phone, pembayaran: payment, catatan: notes,
      }
      // text/plain agar tidak memicu preflight CORS pada Apps Script
      fetch(APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).catch(() => undefined)
    }
    onDone()
  }

  return (
    <form id="checkout" onSubmit={submit} className="space-y-3">
      <div><label className="label" htmlFor="nama">Nama</label><input id="nama" required className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama lengkap" /></div>
      <div><label className="label" htmlFor="hp">No. WhatsApp</label><input id="hp" required inputMode="tel" className="field" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="08xxxxxxxxxx" /></div>
      <div>
        <label className="label">Metode DP</label>
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-gold p-1">
          {PAYMENT_METHODS.map((m) => (
            <button type="button" key={m} onClick={() => setPayment(m)} className={`rounded-lg py-2 text-sm font-medium ${payment === m ? 'bg-gold text-obsidian' : 'text-mute'}`}>{m}</button>
          ))}
        </div>
      </div>
      <div><label className="label" htmlFor="cat">Rute / Catatan</label><textarea id="cat" rows={3} className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tujuan, jumlah penumpang, dll." /></div>
      <p className="rounded-lg border border-dashed border-gold p-2 text-xs text-mute">🔒 Jangan kirim foto KTP/SIM di sini. Verifikasi dokumen dilakukan admin lewat WhatsApp setelah unit dikonfirmasi.</p>
      <button type="submit" className="btn-wa w-full"><MessageCircle size={18} /> Pesan via WhatsApp</button>
    </form>
  )
}
