import type { BranchLocation } from '../types/booking'

export const BRANCHES: BranchLocation[] = [
  {
    id: 'jember',
    name: 'Cabang Jember',
    // Alamat dari flyer owner; TODO: konfirmasi apakah ini alamat cabang Jember
    address: 'Perum Istana Tidar Regency A1 No. 8, Jember',
    lat: -8.1845,
    lng: 113.6681,
    provisional: true,
    todo: 'TODO: pin/koordinat presisi & alamat final dari owner',
  },
  {
    id: 'bondowoso',
    name: 'Cabang Bondowoso',
    address: 'Jl. Sukowono No. 144, Tamanan, Kabupaten Bondowoso, Jawa Timur 68263',
    lat: -7.9135,
    lng: 113.8215,
    provisional: true,
    todo: 'TODO: pin/koordinat presisi dari owner',
  },
]
