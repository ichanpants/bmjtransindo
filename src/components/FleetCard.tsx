import { Car, MessageCircle, Plus, Users } from 'lucide-react'
import { CATEGORY_LABEL } from '../data/fleet'
import type { FleetItem, ServiceMode } from '../types/booking'
import { askPriceUrl } from '../utils/whatsapp'

interface Props { item: FleetItem; mode: ServiceMode; onAdd: () => void; onDetail: () => void }

export default function FleetCard({ item, mode, onAdd, onDetail }: Props) {
  const supported = item.modes.includes(mode)
  return (
    <article className="card flex flex-col overflow-hidden">
      <button onClick={onDetail} className="relative block aspect-[16/9] w-full overflow-hidden bg-obsidian" aria-label={`Detail ${item.name}`}>
        {item.image
          ? <img src={item.image} alt={item.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          : <div className="flex h-full flex-col items-center justify-center gap-1 text-mute"><Car size={44} className="text-gold/60" /><span className="text-xs">Foto unit segera hadir</span></div>}
        <span className="absolute left-2 top-2 rounded-full bg-obsidian/80 px-2.5 py-1 text-xs text-gold">{CATEGORY_LABEL[item.category]}</span>
        {item.image && <span className="absolute bottom-2 left-2 rounded bg-obsidian/70 px-1.5 py-0.5 text-[10px] text-mute">Foto ilustrasi</span>}
        <span className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold ${supported ? 'bg-ok text-obsidian' : 'bg-bad text-white'}`}>
          {supported ? 'Tersedia' : 'Wajib +Sopir'}
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-xl font-semibold">{item.name}</h3>
        <p className="flex items-center gap-1 text-sm text-mute"><Users size={14} /> {item.seats} seat · {item.modes.length > 1 ? 'Lepas Kunci / Dengan Sopir' : 'Dengan Sopir'}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <a href={askPriceUrl(item.name)} target="_blank" rel="noopener" className="btn-ghost !px-3 !py-2.5 text-sm text-gold"><MessageCircle size={16} /> Tanya Harga</a>
          <button onClick={onAdd} disabled={!supported} className="btn-gold !px-3 !py-2.5 text-sm"><Plus size={16} /> Booking</button>
        </div>
      </div>
    </article>
  )
}
