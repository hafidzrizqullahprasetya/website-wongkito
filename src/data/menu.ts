import type { ImageMetadata } from 'astro';
import adaan from '../assets/menu/adaan.jpg';
import cirengAyam from '../assets/menu/cireng-ayam-suwir.jpg';
import cirengKeju from '../assets/menu/cireng-keju.jpg';
import cukoBotol250 from '../assets/menu/cuko-250.jpg';
import cukoBotol500 from '../assets/menu/cuko-500.jpg';
import extraCuko from '../assets/menu/extra-cuko.jpg';
import frozenKapalSelam2 from '../assets/menu/frozen-kapal-selam-2.jpg';
import frozenKapalSelamMedium3 from '../assets/menu/frozen-kapal-selam-medium-3.jpg';
import frozenKecil5 from '../assets/menu/frozen-kecil-5.jpg';
import frozenKecil10 from '../assets/menu/frozen-kecil-10.jpg';
import frozenKecil20 from '../assets/menu/frozen-kecil-20.jpg';
import kapalSelam from '../assets/menu/kapal-selam.jpg';
import kapalSelamMedium from '../assets/menu/kapal-selam-medium.jpg';
import kulit from '../assets/menu/kulit.jpg';
import lenjer from '../assets/menu/lenjer.jpg';
import modelTahu from '../assets/menu/model-tahu.jpg';
import paketAmpera from '../assets/menu/paket-ampera.jpg';
import paketCinde from '../assets/menu/paket-cinde.jpg';
import paketCinde2 from '../assets/menu/paket-cinde-2.jpg';
import paketDuo from '../assets/menu/paket-duo.jpg';
import paketEmpat from '../assets/menu/paket-empat.jpg';
import paketIlir from '../assets/menu/paket-ilir.jpg';
import paketLamo from '../assets/menu/paket-lamo.jpg';
import paketLimo from '../assets/menu/paket-limo.jpg';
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
import telokKecik from '../assets/menu/telok-kecik.jpg';

export type Category = 'andalan' | 'paket' | 'satuan' | 'berkuah' | 'cireng' | 'frozen' | 'semua';

// title: judul seksi saat kategori aktif (Andalan memakai judul dari desain).
// short: judul di layar < 640px supaya tetap satu baris dan chip tidak bergeser.
export const categories: { id: Category; label: string; title: string; short?: string }[] = [
  { id: 'andalan', label: 'Andalan', title: 'Menu andalan kami' },
  { id: 'paket', label: 'Paket', title: 'Paket pempek' },
  { id: 'satuan', label: 'Satuan', title: 'Pempek satuan' },
  { id: 'berkuah', label: 'Berkuah', title: 'Menu berkuah' },
  { id: 'cireng', label: 'Cireng', title: 'Cireng' },
  { id: 'frozen', label: 'Frozen & cuko', title: 'Frozen dan cuko', short: 'Frozen & cuko' },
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
  { name: 'Tekwan', desc: 'Menu berkuah', price: 11000, image: tekwan, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Tekwan + Model Tahu', desc: '1 porsi tekwan dan 1 porsi model tahu', price: 22500, image: paketTekwanModelTahu, cats: ['andalan', 'paket'] },
  { name: 'Model Tahu', desc: 'Menu berkuah', price: 12000, image: modelTahu, cats: ['andalan', 'berkuah'] },
  { name: 'Paket Limo', isi: 7, desc: '3 lenjer, 2 telur kecil, adaan, dan kulit', price: 24000, image: paketLimo, cats: ['andalan', 'paket'] },
  { name: 'Paketan Gajian', isi: 9, desc: '3 lenjer, 2 telur kecil, 2 adaan, dan 2 kulit', price: 31000, image: paketanGajian, cats: ['paket'] },
  { name: 'Paket Sikok', isi: 4, desc: 'Lenjer, kapal selam medium, kulit, dan adaan', price: 15000, image: paketSikok, cats: ['paket'] },
  { name: 'Paket Tigo', isi: 4, desc: 'Lenjer, telur kecil, kulit, dan adaan', price: 13500, image: paketTigo, cats: ['paket'] },
  { name: 'Paket Duo', isi: 3, desc: 'Lenjer dan 2 telur kecil', price: 10000, image: paketDuo, cats: ['paket'] },
  { name: 'Paket Empat', isi: 5, desc: '2 lenjer dan 3 telur kecil', price: 17000, image: paketEmpat, cats: ['paket'] },
  { name: 'Paket Musi', isi: 5, desc: '5 telur kecil', price: 17000, image: paketMusi, cats: ['paket'] },
  { name: 'Paket Ulu', isi: 5, desc: '5 adaan', price: 17000, image: paketUlu, cats: ['paket'] },
  { name: 'Paket Ilir', isi: 5, desc: '5 kulit', price: 17000, image: paketIlir, cats: ['paket'] },
  { name: 'Paket Ampera', isi: 5, desc: '5 lenjer', price: 17000, image: paketAmpera, cats: ['paket'] },
  { name: 'Paket Monpera', isi: 5, desc: '5 pempek keriting', price: 17000, image: paketMonpera, cats: ['paket'] },
  { name: 'Paket Cinde', isi: 2, desc: '2 kapal selam', price: 21500, image: paketCinde, cats: ['paket'] },
  { name: 'Paket Cinde 2', isi: 2, desc: '2 kapal selam medium', price: 9500, image: paketCinde2, cats: ['paket'] },
  { name: 'Paket Lamo', isi: 5, desc: '5 pempek dos isi pepaya', price: 7000, image: paketLamo, cats: ['paket'] },
  { name: 'Lenjer', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: lenjer, cats: ['satuan'] },
  { name: 'Telur Kecil', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: telokKecik, cats: ['satuan'] },
  { name: 'Adaan', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: adaan, cats: ['satuan'] },
  { name: 'Kulit', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: kulit, cats: ['satuan'] },
  { name: 'Kapal Selam', desc: 'Pempek satuan', price: 11000, unit: 'biji', image: kapalSelam, cats: ['satuan'] },
  { name: 'Kapal Selam Medium', desc: 'Pempek satuan', price: 5000, unit: 'biji', image: kapalSelamMedium, cats: ['satuan'] },
  { name: 'Pempek Dos', desc: 'Pempek satuan isi pepaya', price: 1500, unit: 'biji', image: pempekDos, cats: ['satuan'] },
  { name: 'Pempek Keriting', desc: 'Pempek satuan', price: 3500, unit: 'biji', image: pempekKeriting, cats: ['satuan'] },
  { name: 'Cireng Ayam Suwir', desc: 'Cireng satuan', price: 1500, unit: 'biji', image: cirengAyam, cats: ['cireng'] },
  { name: 'Cireng Keju', desc: 'Cireng satuan', price: 1500, unit: 'biji', image: cirengKeju, cats: ['cireng'] },
  { name: 'Paket Cireng Ayam Suwir', desc: 'Isi 5 cireng isi ayam suwir', price: 7000, image: cirengAyam, cats: ['cireng'] },
  { name: 'Paket Cireng Keju', desc: 'Isi 5 cireng isi keju', price: 7000, image: cirengKeju, cats: ['cireng'] },
  { name: 'Frozen Kecil isi 5', isi: 5, desc: '2 lenjer, telur kecil, adaan, dan kulit, sudah termasuk cuko', price: 19000, image: frozenKecil5, cats: ['frozen'] },
  { name: 'Frozen Kecil isi 10', isi: 10, desc: '3 lenjer, 3 telur kecil, 2 adaan, dan 2 kulit, sudah termasuk cuko', price: 38500, image: frozenKecil10, cats: ['frozen'] },
  { name: 'Frozen Kecil isi 20', isi: 20, desc: '6 lenjer, 6 telur kecil, 4 adaan, dan 4 kulit, sudah termasuk cuko', price: 77500, image: frozenKecil20, cats: ['frozen'] },
  { name: 'Frozen Kapal Selam Medium isi 3', isi: 3, desc: '3 kapal selam medium, sudah termasuk cuko', price: 16500, image: frozenKapalSelamMedium3, cats: ['frozen'] },
  { name: 'Frozen Kapal Selam isi 2', isi: 2, desc: '2 kapal selam, sudah termasuk cuko', price: 23500, image: frozenKapalSelam2, cats: ['frozen'] },
  { name: 'Cuko Botol 250 ml', desc: 'Cuko pempek dalam botol', price: 15000, image: cukoBotol250, cats: ['frozen'] },
  { name: 'Cuko Botol 500 ml', desc: 'Cuko pempek dalam botol', price: 28000, image: cukoBotol500, cats: ['frozen'] },
  { name: 'Extra Cuko', desc: 'Tambahan cuko untuk pesanan pempek', price: 2500, image: extraCuko, cats: ['frozen'] },
];
