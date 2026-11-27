# website-wongkito

Situs statis Pempek Asli Wong Kito: beranda (`/`) dan halaman logo + panduan brand (`/brand`). Dibangun dengan Astro dari desain `assets/branding/Wongkito.figcraft` di repo `Pempek_Asli_Wong_Kito` (page "Beranda" dan "Panduan Brand"). Target domain: `https://pempekwongkito.web.id`.

Versi Next.js lama (katalog + dashboard kasir) ada di history `origin/main`.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # hasil statis di dist/
npm run preview
npm run check:copy # gagal kalau nama yang dilarang muncul di dist/
```

Node 22.23.4 atau lebih baru (syarat Astro 7).

## Deploy (belum dilakukan)

Cloudflare Pages: build command `npm run build`, output `dist`, env `NODE_VERSION=22`. `build.format: 'file'` menghasilkan `brand.html`; Cloudflare Pages menyajikannya di `/brand`.

## Struktur

```text
src/
├── pages/            index.astro (beranda), brand.astro
├── layouts/Base.astro  head SEO, Open Graph, JSON-LD Restaurant, navbar, footer
├── components/       Nav, Footer, BrandSection, Icon
├── data/site.ts      data resmi gerai (alamat, WA, jam, tautan kanal)
├── data/menu.ts      21 menu + harga gerai
├── scripts/motion.ts Lenis, fallback IntersectionObserver, navbar aktif, count-up, tombol carousel
├── styles/global.css token warna, layout, animasi
├── assets/           foto (export FigCraft), cutout menu, slide panduan, logo
└── icons/            ikon kanal (SVG)
public/
├── fonts/            Fraunces 600 (opsz 9) dan Plus Jakarta Sans 400/600/700, subset woff2
└── unduh/            PNG logo resmi + ZIP
docs/
├── screenshots/      desain-*.jpg (frame FigCraft) dan web-*.jpg (hasil build), 390 dan 1440 px
└── lighthouse/       laporan Lighthouse mobile
```

## Sumber data

- Identitas gerai: `Pempek_Asli_Wong_Kito/docs/business/brand_identity.md`.
- Harga: `Pempek_Asli_Wong_Kito/data/pricing/menu_offline_prices.csv` (kolom `harga_offline`).
- Copy: teks di desain FigCraft apa adanya.

## Aturan copy

- Nama kota asal cuko yang dicek `npm run check:copy` tidak boleh muncul di teks, alt, meta, JSON-LD, maupun nama file. Pakai "cuko pempek" atau "cuko botol".
- Jangan klaim bahan atau asal-usul yang tidak ada di desain.

## Animasi

Animasi masuk, stagger kartu, parallax, zoom foto tampah, dan pergantian latar krem ke maroon memakai CSS `animation-timeline: view()`. Browser yang belum mendukungnya mendapat fallback IntersectionObserver di `motion.ts`. `prefers-reduced-motion` mematikan Lenis, parallax, zoom, marquee, dan animasi masuk. Pindah halaman memakai View Transitions lintas dokumen bawaan browser (`@view-transition`).

Catatan: minifier CSS (lightningcss) melebur `animation-timeline` ke shorthand `animation`, yang tidak sah di browser. Karena itu timeline dan range ditulis di rule terpisah dengan selektor `html ...` di `global.css`.

## Yang masih terbuka

- Tautan toko ShopeeFood belum ada di repo. `site.links.shopeeFood` masih `https://shopee.co.id/` (TODO).
- Slide panduan 02 dan 08 serta PDF panduan belum dipasang karena masih menyebut bahan yang tidak boleh diklaim. Tombol "Unduh panduan PDF" disembunyikan sampai PDF diperbarui (`pdfUrl` di `BrandSection.astro`).
- Data frozen (berat, tahan simpan, rute Paxel) menurut `docs/product/frozen.md` perlu dicek di dapur sebelum tayang.
