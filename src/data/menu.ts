import type { ImageMetadata } from 'astro';
import ayamSatuan from '../assets/menu/ayam-satuan.jpg';
import kejuSatuan from '../assets/menu/keju-satuan.jpg';
import adaan from '../assets/menu/adaan.jpg';
import cirengAyam from '../assets/menu/cireng-ayam-suwir.jpg';
import cirengKeju from '../assets/menu/cireng-keju.jpg';
import extraCuko from '../assets/menu/extra-cuko.jpg';
import kapalSelam from '../assets/menu/kapal-selam.jpg';
import kulit from '../assets/menu/kulit.jpg';
import lenjer from '../assets/menu/lenjer.jpg';
import modelTahu from '../assets/menu/model-tahu.jpg';
import paketAmpera from '../assets/menu/paket-ampera.jpg';
import paketCinde from '../assets/menu/paket-cinde.jpg';
import paketDuo from '../assets/menu/paket-duo.jpg';
import paketIlir from '../assets/menu/paket-ilir.jpg';
import paketLamo from '../assets/menu/paket-lamo.jpg';
import paketMonpera from '../assets/menu/paket-monpera.jpg';
import paketMusi from '../assets/menu/paket-musi.jpg';
import paketanGajian from '../assets/menu/paketan-gajian.jpg';
import paketSikok from '../assets/menu/paket-sikok.jpg';
import paketTekwanModelTahu from '../assets/menu/paket-tekwan-model-tahu.jpg';
import paketTigo from '../assets/menu/paket-tigo.jpg';
import paketUlu from '../assets/menu/paket-ulu.jpg';
import pempekKeriting from '../assets/menu/pempek-keriting.jpg';
import pempekDos from '../assets/menu/pempek-dos.jpg';
import tekwan from '../assets/menu/tekwan.jpg';
import telok from '../assets/menu/telok.jpg';

export type Category = 'andalan' | 'paket' | 'satuan' | 'berkuah' | 'cireng' | 'cuko' | 'semua';

// title: judul seksi saat kategori aktif (Andalan memakai judul dari desain).
// short: judul di layar < 640px supaya tetap satu baris dan chip tidak bergeser.
export const categories: { id: Category; label: string; title: string; short?: string }[] = [
  { id: 'andalan', label: 'Andalan', title: 'Menu andalan kami' },
  { id: 'paket', label: 'Paket', title: 'Paket pempek' },
  { id: 'satuan', label: 'Satuan', title: 'Pempek satuan' },
  { id: 'berkuah', label: 'Berkuah', title: 'Menu berkuah' },
  { id: 'cireng', label: 'Cireng', title: 'Cireng' },
  { id: 'cuko', label: 'Cuko', title: 'Cuko tambahan' },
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
  /** Kosong bila belum ada foto krem; kartu menampilkan logo sebagai pengganti. */
  image?: ImageMetadata;
  cats: Category[];
}

// Harga gerai: Pempek_Asli_Wong_Kito/data/pricing/menu_offline_prices.csv (kolom harga_offline).
// Deskripsi hanya jumlah dan jenis pempek dalam paket (dari nama menu di CSV), tanpa bahan atau isi kuah.
export const menu: MenuItem[] = [
  { name: 'Tekwan', desc: 'Menu berkuah', price: 13000, image: tekwan, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Tekwan + Model Tahu', desc: '1 porsi tekwan dan 1 porsi model tahu', price: 26000, image: paketTekwanModelTahu, cats: ['andalan', 'paket'] },
  { name: 'Model Tahu', desc: 'Menu berkuah', price: 14000, image: modelTahu, cats: ['andalan', 'berkuah'] },
  { name: 'Paketan Gajian', isi: 9, desc: '3 lenjer, 2 telok, 2 adaan, dan 2 kulit', price: 45000, image: paketanGajian, cats: ['andalan', 'paket'] },
  { name: 'Paket Sikok', isi: 4, desc: '1 lenjer, 1 telok, 1 adaan, dan 1 kulit', price: 19000, image: paketSikok, cats: ['paket'] },
  { name: 'Paket Tigo', isi: 3, desc: '1 lenjer dan 2 telok', price: 17000, image: paketTigo, cats: ['paket'] },
  { name: 'Paket Duo', isi: 5, desc: '3 lenjer dan 2 telok', price: 29000, image: paketDuo, cats: ['paket'] },
  { name: 'Paket Musi', isi: 5, desc: '5 telok', price: 29000, image: paketMusi, cats: ['paket'] },
  { name: 'Paket Ulu', isi: 5, desc: '5 adaan', price: 19000, image: paketUlu, cats: ['paket'] },
  { name: 'Paket Ilir', isi: 5, desc: '5 kulit', price: 19000, image: paketIlir, cats: ['paket'] },
  { name: 'Paket Ampera', isi: 5, desc: '5 lenjer', price: 29000, image: paketAmpera, cats: ['paket'] },
  { name: 'Paket Monpera', isi: 5, desc: '5 pempek keriting', price: 29000, image: paketMonpera, cats: ['paket'] },
  { name: 'Paket Cinde', isi: 2, desc: '2 kapal selam', price: 25000, image: paketCinde, cats: ['paket'] },
  { name: 'Paket Lamo', isi: 5, desc: '5 pempek dos', price: 11000, image: paketLamo, cats: ['paket'] },
  { name: 'Lenjer', desc: 'Pempek satuan', price: 6000, unit: 'biji', image: lenjer, cats: ['satuan'] },
  { name: 'Telok', desc: 'Pempek satuan', price: 6000, unit: 'biji', image: telok, cats: ['satuan'] },
  { name: 'Adaan', desc: 'Pempek satuan', price: 4000, unit: 'biji', image: adaan, cats: ['satuan'] },
  { name: 'Kulit', desc: 'Pempek satuan', price: 4000, unit: 'biji', image: kulit, cats: ['satuan'] },
  { name: 'Kapal Selam', desc: 'Pempek satuan', price: 13000, unit: 'biji', image: kapalSelam, cats: ['satuan'] },
  { name: 'Pempek Dos', desc: 'Pempek satuan', price: 2500, unit: 'biji', image: pempekDos, cats: ['satuan'] },
  { name: 'Pempek Keriting', desc: 'Pempek satuan', price: 6000, unit: 'biji', image: pempekKeriting, cats: ['satuan'] },
  { name: 'Cireng Ayam Suwir', desc: 'Cireng satuan', price: 2000, unit: 'biji', image: ayamSatuan, cats: ['cireng'] },
  { name: 'Cireng Keju', desc: 'Cireng satuan', price: 2000, unit: 'biji', image: kejuSatuan, cats: ['cireng'] },
  { name: 'Paket Cireng Ayam Suwir', desc: 'Isi 5 cireng ayam suwir', price: 10000, image: cirengAyam, cats: ['cireng'] },
  { name: 'Paket Cireng Keju', desc: 'Isi 5 cireng keju', price: 10000, image: cirengKeju, cats: ['cireng'] },
  { name: 'Extra Cuko', desc: 'Tambahan cuko untuk pesanan pempek', price: 3000, image: extraCuko, cats: ['cuko'] },
];
