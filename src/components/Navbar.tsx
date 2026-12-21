import { asset } from '../utils/asset'
import { ClipboardList } from 'lucide-react'

interface Props { count: number; onOpen: () => void }

export default function Navbar({ count, onOpen }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-gold bg-obsidian/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={asset("logo.png")} alt="Logo Bimo Joyo Transindo" className="h-10 w-10 rounded-full" />
          <span className="font-display text-lg font-bold leading-none">
            BIMO JOYO <span className="text-gold">TRANSINDO</span>
          </span>
        </a>
        <nav className="hidden gap-6 text-sm text-mute md:flex">
          <a href="#armada" className="hover:text-gold">Armada</a>
          <a href="#cabang" className="hover:text-gold">Cabang</a>
          <a href="#faq" className="hover:text-gold">Syarat & FAQ</a>
        </nav>
        <button onClick={onOpen} className="btn-gold relative !px-3 !py-2 text-sm" aria-label="Buka Daftar Booking">
          <ClipboardList size={18} />
          <span className="hidden sm:inline">Daftar Booking</span>
          {count > 0 && (
            <span className="num absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-bad px-1 text-xs font-bold text-white">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
