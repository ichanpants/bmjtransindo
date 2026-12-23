import { asset } from '../utils/asset'
import { MessageCircle } from 'lucide-react'
import { ADMIN_WA, ADMIN_WA_DISPLAY } from '../data/config'
import { BRANCHES } from '../data/locations'
import credits from '../data/photoCredits.json'

export default function Footer() {
  return (
    <footer className="border-t border-gold bg-surface pb-24 pt-10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2"><img src={asset("logo.png")} alt="" className="h-10 w-10 rounded-full" /><b className="font-display text-lg">BIMO JOYO <span className="text-gold">TRANSINDO</span></b></div>
          <p className="mt-3 text-sm text-mute">Rental mobil Jember & Bondowoso. Lepas kunci dan dengan sopir. Aman, nyaman, terpercaya.</p>
        </div>
        <div className="space-y-3 text-sm">
          {BRANCHES.map((b) => <p key={b.id}><b className="text-gold">{b.name}</b><br /><span className="text-mute">{b.address}</span></p>)}
        </div>
        <div className="text-sm">
          <p className="text-mute">Hubungi kami</p>
          <a href={`https://wa.me/${ADMIN_WA}`} target="_blank" rel="noopener" className="btn-wa mt-2"><MessageCircle size={18} /> {ADMIN_WA_DISPLAY}</a>
        </div>
      </div>
      <details className="mx-auto mt-6 max-w-6xl px-4 text-xs text-mute">
        <summary className="cursor-pointer">Kredit foto ilustrasi armada (foto asli menyusul)</summary>
        <ul className="mt-2 space-y-1">
          {credits.map((c) => (
            <li key={c.unit}><a className="underline" href={c.page} target="_blank" rel="noopener noreferrer">{c.title.replace('File:', '')}</a> · {c.artist} · {c.license} · Wikimedia Commons</li>
          ))}
        </ul>
      </details>
      <p className="mt-8 text-center text-xs text-mute">© {new Date().getFullYear()} Bimo Joyo Transindo · rental mobil Jember · sewa mobil Bondowoso · sewa Hiace Jember Bondowoso</p>
      <p className="mt-2 text-center text-[11px] text-mute/60">
        Mau website seperti ini?{' '}
        <a href="https://ichanz.web.id" target="_blank" rel="noopener" className="underline underline-offset-2 transition hover:text-gold">Hubungi ichanz.web.id</a>
      </p>
    </footer>
  )
}
