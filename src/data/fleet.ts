import type { FleetItem } from '../types/booking'
import { asset } from '../utils/asset'

export const FLEET: FleetItem[] = [
  { id: 'brio', name: 'Honda Brio', category: 'city-car', seats: 5, dailyRate: 300_000, image: asset('unit-brio.jpg'), modes: ['lepas-kunci', 'dengan-sopir'], todo: 'TODO: konfirmasi transmisi MT/AT & lepas kunci vs +sopir' },
  { id: 'avanza', name: 'Toyota Avanza', category: 'mpv', seats: 7, dailyRate: 350_000, image: asset('unit-avanza.jpg'), modes: ['lepas-kunci', 'dengan-sopir'], todo: 'TODO: konfirmasi varian & MT/AT' },
  { id: 'reborn', name: 'Toyota Innova Reborn', category: 'mpv', seats: 7, dailyRate: 550_000, image: asset('unit-innova.jpg'), modes: ['lepas-kunci', 'dengan-sopir'], todo: 'TODO: konfirmasi diesel/bensin, MT/AT, include sopir' },
  { id: 'zenix', name: 'Toyota Innova Zenix', category: 'mpv', seats: 7, dailyRate: 700_000, image: asset('unit-zenix.jpg'), modes: ['lepas-kunci', 'dengan-sopir'], todo: 'TODO: konfirmasi tipe Bensin (G) atau Hybrid (V/Q)' },
  { id: 'hiace', name: 'Toyota Hiace', category: 'travel', seats: 14, dailyRate: 900_000, image: asset('unit-hiace.jpg'), modes: ['dengan-sopir'], todo: 'TODO: konfirmasi 11/14 seat; wajib +sopir' },
]

export const CATEGORY_LABEL: Record<FleetItem['category'], string> = {
  'city-car': 'City Car',
  mpv: 'MPV',
  travel: 'Travel / Minibus',
}
