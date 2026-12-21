import { asset } from '../utils/asset'
import { MessageCircle } from 'lucide-react'
import { ADMIN_WA, ADMIN_WA_DISPLAY } from '../data/config'
import { BRANCHES } from '../data/locations'

export default function Footer() {
  return (
    <footer className="border-t border-gold bg-surface pb-24 pt-10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2"><img src={asset("logo.png")} alt="" className="h-10 w-10 rounded-full" /><b className="font-display text-lg">BMJ <span className="text-gold">Transindo</span></b></div>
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
      <p className="mt-8 text-center text-xs text-mute">© {new Date().getFullYear()} BMJ Transindo · rental mobil Jember · sewa mobil Bondowoso · sewa Hiace Jember Bondowoso</p>
    </footer>
  )
}
