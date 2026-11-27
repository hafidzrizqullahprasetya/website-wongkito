import type { ImageMetadata } from 'astro';
import adaan from '../assets/menu/adaan.png';
import cirengAyam from '../assets/menu/cireng-ayam-suwir.png';
import cirengKeju from '../assets/menu/cireng-keju.png';
import kapalSelam from '../assets/menu/kapal-selam.png';
import kapalSelamMedium from '../assets/menu/kapal-selam-medium.png';
import kulit from '../assets/menu/kulit.png';
import lenjer from '../assets/menu/lenjer.png';
import modelTahu from '../assets/menu/model-tahu.png';
import paketAmpera from '../assets/menu/paket-ampera.png';
import paketCinde2 from '../assets/menu/paket-cinde-2.png';
import paketDuo from '../assets/menu/paket-duo.png';
import paketEmpat from '../assets/menu/paket-empat.png';
import paketIlir from '../assets/menu/paket-ilir.png';
import paketLimo from '../assets/menu/paket-limo.png';
import paketMusi from '../assets/menu/paket-musi.png';
import paketSikok from '../assets/menu/paket-sikok.png';
import paketTigo from '../assets/menu/paket-tigo.png';
import paketUlu from '../assets/menu/paket-ulu.png';
import pistel from '../assets/menu/pistel.png';
import tekwan from '../assets/menu/tekwan.png';
import telokKecik from '../assets/menu/telok-kecik.png';

export type Category = 'andalan' | 'paket' | 'satuan' | 'berkuah' | 'cireng';

export const categories: { id: Category; label: string }[] = [
  { id: 'andalan', label: 'Andalan' },
  { id: 'paket', label: 'Paket' },
  { id: 'satuan', label: 'Satuan' },
  { id: 'berkuah', label: 'Berkuah' },
  { id: 'cireng', label: 'Cireng' },
];

export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  /** Satuan harga bila bukan per porsi, mis. 'biji'. */
  unit?: string;
  image: ImageMetadata;
  cats: Category[];
}

// Harga gerai: Pempek_Asli_Wong_Kito/data/pricing/menu_offline_prices.csv (kolom harga_offline).
// Deskripsi lima menu andalan dari desain FigCraft; sisanya isi paket dari nama menu di CSV.
export const menu: MenuItem[] = [
  { name: 'Tekwan', desc: 'Kuah kaldu udang, tekwan tenggiri, jamur kuping, bengkuang', price: 11000, image: tekwan, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Duo', desc: '1 lenjer dan 2 telur kecil', price: 10000, image: paketDuo, cats: ['andalan', 'paket'] },
  { name: 'Model Tahu', desc: 'Tahu isi adonan ikan dalam kuah udang', price: 12000, image: modelTahu, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Limo', desc: '3 lenjer, 2 telur kecil, adaan, dan kulit', price: 23500, image: paketLimo, cats: ['andalan', 'paket'] },
  { name: 'Paket Sikok', desc: 'Lenjer, kapal selam medium, kulit, dan adaan', price: 15000, image: paketSikok, cats: ['paket'] },
  { name: 'Paket Tigo', desc: 'Lenjer, telur kecil, kulit, dan adaan', price: 13000, image: paketTigo, cats: ['paket'] },
  { name: 'Paket Empat', desc: '2 lenjer dan 3 telur kecil', price: 17000, image: paketEmpat, cats: ['paket'] },
  { name: 'Paket Ampera', desc: '5 lenjer', price: 17000, image: paketAmpera, cats: ['paket'] },
  { name: 'Paket Musi', desc: '5 telur kecil', price: 17000, image: paketMusi, cats: ['paket'] },
  { name: 'Paket Ulu', desc: '5 adaan', price: 17000, image: paketUlu, cats: ['paket'] },
  { name: 'Paket Ilir', desc: '5 kulit', price: 15000, image: paketIlir, cats: ['paket'] },
  { name: 'Paket Cinde 2', desc: '2 kapal selam medium', price: 9500, image: paketCinde2, cats: ['paket'] },
  { name: 'Lenjer', desc: 'Satuan', price: 3500, image: lenjer, cats: ['satuan'] },
  { name: 'Telur Kecil', desc: 'Satuan', price: 3500, image: telokKecik, cats: ['satuan'] },
  { name: 'Adaan', desc: 'Satuan', price: 3500, image: adaan, cats: ['satuan'] },
  { name: 'Kulit', desc: 'Satuan', price: 3000, image: kulit, cats: ['satuan'] },
  { name: 'Kapal Selam', desc: 'Satuan', price: 11000, image: kapalSelam, cats: ['satuan'] },
  { name: 'Kapal Selam Medium', desc: 'Satuan', price: 5000, image: kapalSelamMedium, cats: ['satuan'] },
  { name: 'Pempek Pistel', desc: 'Satuan', price: 1500, image: pistel, cats: ['satuan'] },
  { name: 'Cireng Ayam Suwir', desc: 'Cireng isi ayam suwir', price: 1500, unit: 'biji', image: cirengAyam, cats: ['cireng'] },
  { name: 'Cireng Keju', desc: 'Cireng isi keju', price: 1500, unit: 'biji', image: cirengKeju, cats: ['cireng'] },
];
