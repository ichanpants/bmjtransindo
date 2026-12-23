export type ServiceMode = 'lepas-kunci' | 'dengan-sopir'
export type BranchId = 'jember' | 'bondowoso'

export interface FleetItem {
  id: string
  name: string
  category: 'city-car' | 'mpv' | 'travel'
  seats: number
  image?: string
  /** true = foto unit asli milik owner (bukan ilustrasi) */
  realPhoto?: boolean
  /** Mode layanan yang tersedia untuk unit ini */
  modes: ServiceMode[]
  /** TODO konfirmasi owner */
  todo: string
}

export interface BookingItem {
  fleetId: string
  qty: number
}

export interface BranchLocation {
  id: BranchId
  name: string
  address: string
  lat: number
  lng: number
  /** true bila koordinat/alamat masih perkiraan */
  provisional: boolean
  todo?: string
}

export interface AddonConfig {
  id: 'sopir' | 'overtime' | 'dropoff'
  label: string
  description: string
}

export interface Schedule {
  branch: BranchId
  pickup: string // datetime-local
  dropoff: string // datetime-local
  mode: ServiceMode
}
