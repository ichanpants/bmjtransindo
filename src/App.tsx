import { useMemo, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import BookingDrawer from './components/BookingDrawer'
import BranchMap from './components/BranchMap'
import FleetCard from './components/FleetCard'
import FleetModal from './components/FleetModal'
import Footer from './components/Footer'
import HeroBookingBar from './components/HeroBookingBar'
import Navbar from './components/Navbar'
import TermsAndFaq from './components/TermsAndFaq'
import { ADMIN_WA } from './data/config'
import { FLEET } from './data/fleet'
import type { BookingItem, FleetItem, Schedule } from './types/booking'

const pad = (n: number) => String(n).padStart(2, '0')
const toLocal = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
function defaultSchedule(): Schedule {
  const a = new Date(); a.setDate(a.getDate() + 1); a.setHours(8, 0, 0, 0)
  const b = new Date(a); b.setDate(b.getDate() + 1)
  return { branch: 'jember', pickup: toLocal(a), dropoff: toLocal(b), mode: 'lepas-kunci' }
}

export default function App() {
  const [schedule, setSchedule] = useState<Schedule>(defaultSchedule)
  const [items, setItems] = useState<BookingItem[]>([])
  const [addons, setAddons] = useState<string[]>([])
  const [drawer, setDrawer] = useState(false)
  const [detail, setDetail] = useState<FleetItem | null>(null)
  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items])

  const add = (id: string) => {
    // Unit wajib sopir (Hiace): otomatis pindah ke mode Dengan Sopir
    if (!FLEET.find((f) => f.id === id)?.modes.includes(schedule.mode)) setSchedule((s) => ({ ...s, mode: 'dengan-sopir' }))
    setItems((cur) => cur.some((i) => i.fleetId === id) ? cur.map((i) => i.fleetId === id ? { ...i, qty: i.qty + 1 } : i) : [...cur, { fleetId: id, qty: 1 }])
    setDrawer(true)
  }
  const changeSchedule = (s: Schedule) => {
    setSchedule(s)
    // Buang unit yang tidak mendukung mode terpilih (mis. Hiace + Lepas Kunci)
    setItems((cur) => cur.filter((i) => FLEET.find((f) => f.id === i.fleetId)?.modes.includes(s.mode)))
  }

  return (
    <>
      <Navbar count={count} onOpen={() => setDrawer(true)} />
      <main>
        <HeroBookingBar schedule={schedule} onChange={changeSchedule} />
        <section id="armada" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-3xl font-bold">Pilih <span className="text-gold">Armada</span></h2>
          <p className="mt-1 text-sm text-mute">Tanya harga terbaru langsung ke admin. Bisa booking lebih dari satu unit sekaligus.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FLEET.map((f) => <FleetCard key={f.id} item={f} mode={schedule.mode} onAdd={() => add(f.id)} onDetail={() => setDetail(f)} />)}
          </div>
        </section>
        <BranchMap />
        <TermsAndFaq />
      </main>
      <Footer />
      {detail && <FleetModal item={detail} onClose={() => setDetail(null)} onAdd={() => add(detail.id)} />}
      <BookingDrawer
        open={drawer} onClose={() => setDrawer(false)} items={items} schedule={schedule} addons={addons}
        onQty={(id, d) => setItems((c) => c.map((i) => i.fleetId === id ? { ...i, qty: Math.max(1, i.qty + d) } : i))}
        onRemove={(id) => setItems((c) => c.filter((i) => i.fleetId !== id))}
        onToggleAddon={(id) => setAddons((c) => c.includes(id) ? c.filter((x) => x !== id) : [...c, id])}
        onDone={() => { setItems([]); setAddons([]); setDrawer(false) }}
      />
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-gold bg-obsidian/95 p-3 backdrop-blur md:hidden">
        <button onClick={() => setDrawer(true)} className="btn-gold flex-1">Daftar Booking{count > 0 && ` (${count})`}</button>
        <a href={`https://wa.me/${ADMIN_WA}`} target="_blank" rel="noopener" className="btn-wa" aria-label="Chat WhatsApp"><MessageCircle size={20} /></a>
      </div>
    </>
  )
}
