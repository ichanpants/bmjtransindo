import { Plus, X } from 'lucide-react'
import { CATEGORY_LABEL } from '../data/fleet'
import type { FleetItem } from '../types/booking'
import { formatRupiah } from '../utils/pricing'

interface Props { item: FleetItem; onClose: () => void; onAdd: () => void }

export default function FleetModal({ item, onClose, onAdd }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="card max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-b-none sm:rounded-b-2xl" onClick={(e) => e.stopPropagation()}>
        {item.image && <img src={item.image} alt={item.name} className="aspect-[16/9] w-full object-cover" />}
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-gold">{CATEGORY_LABEL[item.category]}</p>
              <h3 className="font-display text-2xl font-bold">{item.name}</h3>
            </div>
            <button onClick={onClose} aria-label="Tutup" className="rounded-full p-1.5 hover:bg-white/10"><X /></button>
          </div>
          <p className="num text-2xl font-bold text-gold">{formatRupiah(item.dailyRate)} <span className="text-sm font-normal text-mute">/ 24 jam · Mulai dari</span></p>
          <ul className="space-y-1 text-sm text-mute">
            <li>Kapasitas: {item.seats} seat</li>
            <li>Layanan: {item.modes.includes('lepas-kunci') ? 'Lepas Kunci & Dengan Sopir' : 'Dengan Sopir saja'}</li>
            <li>Add-on: Sopir, Overtime, Drop-Off luar kota (dikonfirmasi admin)</li>
          </ul>
          <p className="rounded-lg border border-dashed border-gold p-2 text-xs text-mute">{item.todo}</p>
          <button onClick={() => { onAdd(); onClose() }} className="btn-gold w-full"><Plus size={18} /> Tambah ke Daftar Booking</button>
        </div>
      </div>
    </div>
  )
}
