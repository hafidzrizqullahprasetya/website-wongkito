// Data resmi gerai. Sumber: Pempek_Asli_Wong_Kito/docs/business/brand_identity.md
export const SITE_URL = 'https://pempekwongkito.web.id';

const WA_NUMBER = '62895423492186';

export const site = {
  name: 'Pempek Asli Wong Kito',
  shortName: 'Wong Kito',
  alternateNames: ['Wong Kito', 'Pempek Wong Kito'],
  tagline: 'Rajanya iwak asli',
  since: 2022,
  phoneDisplay: '+62 895-4234-92186',
  phoneE164: '+62895423492186',
  instagram: '@pempekasli_wongkito',
  instagramUrl: 'https://www.instagram.com/pempekasli_wongkito/',
  tiktokUrl: 'https://www.tiktok.com/@pempekasli_wongkito',
  threadsUrl: 'https://www.threads.com/@pempekasli_wongkito',
  addressShort: 'Jl. Yudistira No. 8A, Maguwoharjo',
  addressFull:
    'Jl. Yudistira No. 8A, Gondangan, RT 06 RW 50, Maguwoharjo, Depok, Sleman, DIY 55282',
  address: {
    street: 'Jl. Yudistira No. 8A, Gondangan, RT 06 RW 50',
    locality: 'Maguwoharjo, Depok, Sleman',
    region: 'DI Yogyakarta',
    postalCode: '55282',
    country: 'ID',
  },
  geo: { lat: -7.769949, lng: 110.4316816 },
  hours: { opens: '09:00', closes: '21:00', label: '09.00–21.00' },
  halalNumber: 'ID34410030106261025',
  links: {
    shopeeFood: 'https://shopee.co.id/universal-link/now-food/shop/21436188',
    goFood:
      'https://gofood.co.id/yogyakarta/restaurant/pempek-asli-wong-kito-gondangan-no-8a-maguwoharjo-278e16a3-b100-43a8-b3d2-3427885135db',
    maps: 'https://maps.google.com/?cid=3604391274920221399',
    // Tautan pendek yang dipakai di bio Instagram; tujuannya tempat yang sama dengan `maps`.
    mapsBio: 'https://maps.app.goo.gl/p858m5k1jRjUNPAn8',
    review: 'https://g.page/r/CdcaI4XEXgUyEBM/review',
  },
};

export function waLink(text?: string) {
  const base = `https://wa.me/${WA_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const waText = {
  tanya: 'Halo Wong Kito, saya mau tanya.',
  pesan: 'Halo Wong Kito, saya mau pesan. Mau diantar / ambil di dapur.',
  frozen: 'Halo Wong Kito, saya mau pesan pempek frozen.',
  acara: 'Halo Wong Kito, saya mau tanya paket tampah untuk acara tanggal ... untuk ... orang.',
  item: (name: string) => `Halo Wong Kito, saya mau pesan ${name}. Mau diantar / ambil di dapur.`,
};

export function rupiah(n: number) {
  return 'Rp' + n.toLocaleString('id-ID');
}
