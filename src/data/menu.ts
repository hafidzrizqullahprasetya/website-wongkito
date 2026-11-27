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
import pempekKeriting from '../assets/menu/pempek-keriting.png';
import pistel from '../assets/menu/pistel.png';
import tekwan from '../assets/menu/tekwan.png';
import telokKecik from '../assets/menu/telok-kecik.png';

export type Category = 'andalan' | 'paket' | 'satuan' | 'berkuah' | 'cireng' | 'semua';

// title: judul seksi saat kategori aktif (Andalan memakai judul dari desain).
// short: judul di layar < 640px supaya tetap satu baris dan chip tidak bergeser.
export const categories: { id: Category; label: string; title: string; short?: string }[] = [
  { id: 'andalan', label: 'Andalan', title: 'Menu andalan kami' },
  { id: 'paket', label: 'Paket', title: 'Paket pempek' },
  { id: 'satuan', label: 'Satuan', title: 'Pempek satuan' },
  { id: 'berkuah', label: 'Berkuah', title: 'Menu berkuah' },
  { id: 'cireng', label: 'Cireng', title: 'Cireng' },
  { id: 'semua', label: 'Semua', title: 'Semua menu dan harga', short: 'Semua menu' },
];

export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  /** Satuan harga bila bukan per porsi, mis. 'biji'. */
  unit?: string;
  /** Jumlah pempek dalam paket (dari komposisi di nama menu CSV). */
  isi?: number;
  image: ImageMetadata;
  cats: Category[];
}

// Harga gerai: Pempek_Asli_Wong_Kito/data/pricing/menu_offline_prices.csv (kolom harga_offline).
// Deskripsi lima menu andalan dari desain FigCraft; sisanya isi paket dari nama menu di CSV.
export const menu: MenuItem[] = [
  { name: 'Tekwan', desc: 'Kuah kaldu udang, tekwan tenggiri, jamur kuping, bengkuang', price: 11000, image: tekwan, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Duo', isi: 3, desc: '1 lenjer dan 2 telur kecil', price: 10000, image: paketDuo, cats: ['andalan', 'paket'] },
  { name: 'Model Tahu', desc: 'Tahu isi adonan ikan dalam kuah udang', price: 12000, image: modelTahu, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Limo', isi: 7, desc: '3 lenjer, 2 telur kecil, adaan, dan kulit', price: 23500, image: paketLimo, cats: ['andalan', 'paket'] },
  { name: 'Paket Sikok', isi: 4, desc: 'Lenjer, kapal selam medium, kulit, dan adaan', price: 15000, image: paketSikok, cats: ['paket'] },
  { name: 'Paket Tigo', isi: 4, desc: 'Lenjer, telur kecil, kulit, dan adaan', price: 13000, image: paketTigo, cats: ['paket'] },
  { name: 'Paket Empat', isi: 5, desc: '2 lenjer dan 3 telur kecil', price: 17000, image: paketEmpat, cats: ['paket'] },
  { name: 'Paket Ampera', isi: 5, desc: '5 lenjer', price: 17000, image: paketAmpera, cats: ['paket'] },
  { name: 'Paket Musi', isi: 5, desc: '5 telur kecil', price: 17000, image: paketMusi, cats: ['paket'] },
  { name: 'Paket Ulu', isi: 5, desc: '5 adaan', price: 17000, image: paketUlu, cats: ['paket'] },
  { name: 'Paket Ilir', isi: 5, desc: '5 kulit', price: 15000, image: paketIlir, cats: ['paket'] },
  { name: 'Paket Cinde 2', isi: 2, desc: '2 kapal selam medium', price: 9500, image: paketCinde2, cats: ['paket'] },
  { name: 'Lenjer', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: lenjer, cats: ['satuan'] },
  { name: 'Telur Kecil', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: telokKecik, cats: ['satuan'] },
  { name: 'Adaan', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: adaan, cats: ['satuan'] },
  { name: 'Kulit', desc: 'Pempek satuan', price: 3000, unit: 'biji', image: kulit, cats: ['satuan'] },
  { name: 'Kapal Selam', desc: 'Pempek satuan', price: 11000, unit: 'biji', image: kapalSelam, cats: ['satuan'] },
  { name: 'Kapal Selam Medium', desc: 'Pempek satuan', price: 5000, unit: 'biji', image: kapalSelamMedium, cats: ['satuan'] },
  { name: 'Pempek Pistel', desc: 'Pempek satuan', price: 1500, unit: 'biji', image: pistel, cats: ['satuan'] },
  { name: 'Pempek Keriting', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: pempekKeriting, cats: ['satuan'] },
  { name: 'Cireng Ayam Suwir', desc: 'Cireng isi ayam suwir', price: 1500, unit: 'biji', image: cirengAyam, cats: ['cireng'] },
  { name: 'Cireng Keju', desc: 'Cireng isi keju', price: 1500, unit: 'biji', image: cirengKeju, cats: ['cireng'] },
];
