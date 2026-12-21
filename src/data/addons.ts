import type { AddonConfig } from '../types/booking'

// TODO: harga add-on belum diberikan owner. Isi `price` saat sudah ada.
export const ADDONS: AddonConfig[] = [
  { id: 'sopir', label: 'Sopir', description: 'Driver berpengalaman', price: null, unit: 'hari' },
  { id: 'overtime', label: 'Overtime', description: 'Lewat jam sewa', price: null, unit: 'jam' },
  { id: 'dropoff', label: 'Drop-Off luar kota', description: 'Antar/jemput di luar area cabang', price: null, unit: 'trip' },
]
