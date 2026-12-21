import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { MapPin } from 'lucide-react'
import { BRANCHES } from '../data/locations'

export default function BranchMap() {
  const el = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState<'leaflet' | 'google'>('leaflet')
  const [active, setActive] = useState(BRANCHES[0].id)
  const map = useRef<L.Map | null>(null)

  useEffect(() => {
    if (tab !== 'leaflet' || !el.current) return
    const m = L.map(el.current, { scrollWheelZoom: false }).setView([-8.05, 113.74], 9)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 19,
    }).addTo(m)
    const icon = L.divIcon({ className: '', html: '<div class="bmj-pin"></div>', iconSize: [22, 22], iconAnchor: [11, 22] })
    BRANCHES.forEach((b) => L.marker([b.lat, b.lng], { icon }).addTo(m).bindPopup(`<b>${b.name}</b><br/>${b.address}`))
    map.current = m
    return () => { m.remove(); map.current = null }
  }, [tab])

  const b = BRANCHES.find((x) => x.id === active)!
  return (
    <section id="cabang" className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="font-display text-3xl font-bold">Lokasi <span className="text-gold">Cabang</span></h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-3">
          {BRANCHES.map((x) => (
            <button key={x.id} onClick={() => { setActive(x.id); map.current?.flyTo([x.lat, x.lng], 14) }}
              className={`card w-full p-4 text-left ${active === x.id ? 'ring-1 ring-gold' : ''}`}>
              <p className="flex items-center gap-2 font-display text-lg font-semibold"><MapPin size={18} className="text-gold" />{x.name}</p>
              <p className="mt-1 text-sm text-mute">{x.address}</p>
              {x.provisional && <p className="mt-2 text-xs text-gold/80">{x.todo}</p>}
            </button>
          ))}
        </div>
        <div className="card overflow-hidden">
          <div className="flex gap-1 border-b border-gold p-2 text-sm">
            {([['leaflet', 'Peta Gelap'], ['google', 'Google Maps']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-3 py-1.5 ${tab === k ? 'bg-gold text-obsidian' : 'text-mute'}`}>{l}</button>
            ))}
          </div>
          {tab === 'leaflet'
            ? <div ref={el} className="h-80 w-full" />
            : <iframe title={`Peta ${b.name}`} className="h-80 w-full border-0" loading="lazy"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(b.address)}&z=15&output=embed`} />}
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.address)}`} target="_blank" rel="noopener noreferrer"
            className="block border-t border-gold px-3 py-2 text-center text-sm text-gold hover:bg-white/5">Buka {b.name} di Google Maps ↗</a>
        </div>
      </div>
    </section>
  )
}
