import { asset } from '../utils/asset'
import { CalendarClock, MapPin, ShieldCheck, Clock, Sparkles, ThumbsUp } from 'lucide-react'
import { BRANCHES } from '../data/locations'
import type { BranchId, Schedule, ServiceMode } from '../types/booking'
import { calcDays } from '../utils/pricing'

interface Props { schedule: Schedule; onChange: (s: Schedule) => void }

const perks = [
  { icon: ShieldCheck, t: 'Armada Terawat' },
  { icon: Sparkles, t: 'Nyaman & Bersih' },
  { icon: Clock, t: 'Tepat Waktu' },
  { icon: ThumbsUp, t: 'Harga Bersahabat' },
]

export default function HeroBookingBar({ schedule, onChange }: Props) {
  const set = <K extends keyof Schedule>(k: K, v: Schedule[K]) => onChange({ ...schedule, [k]: v })
  const days = calcDays(schedule.pickup, schedule.dropoff)
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Foto garasi asli sebagai latar; gradasi gelap menjaga teks tetap terbaca */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] md:h-full">
        <img src={asset('garasi.jpg')} alt="" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/65 to-obsidian" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-10 text-center md:pt-16">
        <img src={asset("logo.png")} alt="" className="mx-auto h-28 w-28 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.25)] md:h-36 md:w-36" />
        <p className="mt-5 text-sm font-medium uppercase tracking-[0.25em] text-gold">Jember · Bondowoso</p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-tight md:text-6xl">
          Rental Mobil <span className="text-gold">Lepas Kunci</span> & Driver
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-ink/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
          Pilih jadwal, tambahkan unit ke Daftar Booking, lalu kirim ke admin via WhatsApp. Cepat, rapi, tanpa ribet.
        </p>
        <ul className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-2">
          {perks.map(({ icon: I, t }) => (
            <li key={t} className="flex items-center gap-1.5 rounded-full border border-gold px-3 py-1 text-xs text-ink">
              <I size={14} className="text-gold" /> {t}
            </li>
          ))}
        </ul>

        <div className="card mx-auto mt-8 grid max-w-5xl gap-3 p-4 text-left sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1.25fr_1fr]">
          <div>
            <label className="label" htmlFor="branch"><MapPin size={12} className="mr-1 inline" />Cabang Ambil</label>
            <select id="branch" className="field" value={schedule.branch} onChange={(e) => set('branch', e.target.value as BranchId)}>
              {BRANCHES.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="pickup"><CalendarClock size={12} className="mr-1 inline" />Tanggal & Jam Ambil</label>
            <input id="pickup" type="datetime-local" className="field" value={schedule.pickup} onChange={(e) => set('pickup', e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="dropoff"><CalendarClock size={12} className="mr-1 inline" />Tanggal & Jam Kembali</label>
            <input id="dropoff" type="datetime-local" className="field" value={schedule.dropoff} min={schedule.pickup} onChange={(e) => set('dropoff', e.target.value)} />
          </div>
          <div>
            <label className="label">Mode Layanan</label>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-gold p-1">
              {([['lepas-kunci', 'Lepas Kunci'], ['dengan-sopir', 'Dengan Sopir']] as [ServiceMode, string][]).map(([v, l]) => (
                <button key={v} onClick={() => set('mode', v)}
                  className={`rounded-lg px-2 py-2 text-sm font-medium transition ${schedule.mode === v ? 'bg-gold text-obsidian' : 'text-mute hover:text-ink'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="num text-sm text-mute sm:col-span-2 lg:col-span-4">
            {days > 0 ? <>Durasi sewa: <b className="text-gold">{days} hari</b> (per 24 jam)</> : <span className="text-bad">Tanggal kembali harus setelah tanggal ambil.</span>}
          </div>
        </div>
        <a href="#armada" className="btn-gold mt-6">Lihat Armada</a>
      </div>
    </section>
  )
}
