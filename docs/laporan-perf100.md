# Laporan performa 100 dan SEO lokal (27 Nov 2026)

Branch `hafidzrizqullahprasetya/wongkito-perf100`, dasar `6d23e39`. Belum di-push dan belum di-deploy.

## Cara ukur

- **Live**: PageSpeed Insights lewat pagespeed.web.dev. API tanpa key ditolak dengan 429 dan kuota 0/hari, jadi tidak dipakai. Lighthouse CLI 13.6.0 dijalankan dari mesin ini ke situs live. Observatory memakai API v2, securityheaders.com dibuka lewat browser.
- **Lokal**: `docker build` dari branch, lalu Caddy `reverse-proxy --internal-certs` sebagai front TLS. Tanpa front ini Chrome memakai HTTP/1.1 ke `:80`, dan Lantern menghitung koneksi h1 jauh lebih lambat daripada h2/h3 yang dipakai Cloudflare. Lighthouse 13.6.0 (simulated throttling) dijalankan 3× per halaman/perangkat, ditambah 5× berselang-seling base/baru untuk beranda mobile. Baseline adalah image dari `6d23e39` yang diukur dengan cara yang sama.

## Skor

| Checker | Halaman | Perangkat | Baseline | Hasil lokal (branch) |
|---|---|---|---|---|
| PSI (live) | / | mobile | 100/100/100/100 (FCP 1,0 · LCP 1,8 · TBT 0 · CLS 0,009) | diukur ulang setelah deploy |
| PSI (live) | / | desktop | 100/100/100/100 (LCP 0,5) | diukur ulang setelah deploy |
| PSI (live) | /brand | mobile | 100/100/100/100 (LCP 1,0) | diukur ulang setelah deploy |
| PSI (live) | /brand | desktop | 100/100/100/100 (LCP 0,3) | diukur ulang setelah deploy |
| PSI field data (CrUX) | semua | | No Data (halaman dan origin) | sama |
| Lighthouse CLI → live | / | mobile | 92/100/96/100 (TTFB 760 ms, error 520 sesaat dari Cloudflare) | n/a |
| Lighthouse lokal (TLS) | / | mobile | 97–99, median 99 (LCP 1,6–1,7 · TBT 0–190) | 98–100, median 100 (LCP 1,4–1,6 · TBT 0–140) |
| Lighthouse lokal (TLS) | / | desktop | 100×4 | 100×4 |
| Lighthouse lokal (TLS) | /brand | mobile | 100×4 | 100×4 |
| Lighthouse lokal (TLS) | /brand | desktop | 100×4 | 100×4 |
| Lighthouse lokal (TLS) | /menu (baru) | mobile | n/a | 99–100 / 100 / 100 / 100 |
| Lighthouse lokal (TLS) | /menu (baru) | desktop | n/a | 100×4 |
| Mozilla Observatory | live | | C+ (60): HSTS −20, redirect http→https −20 | diperkirakan A+ setelah deploy (kedua tes diperbaiki di Caddy) |
| securityheaders.com | live | | A (HSTS tidak ada) | diperkirakan A+ setelah deploy |
| validator.schema.org | / dan /menu | | n/a | 0 error, 0 peringatan (Restaurant, Menu) |
| GTmetrix / WebPageTest | | | butuh akun/API key, tidak dijalankan | |

Format skor: Performance/Accessibility/Best Practices/SEO.

## Byte

Transfer saat muat awal, dari network-requests Lighthouse:

| Halaman | Perangkat | Total sebelum → sesudah | Gambar sebelum → sesudah |
|---|---|---|---|
| / | mobile | 227,7 → 216,0 KB | 143,1 → 131,2 KB |
| / | desktop | 229,9 → 214,6 KB | 145,4 → 129,8 KB |
| /brand | mobile | 266,2 → 189,5 KB | 198,3 → 121,0 KB |
| /brand | desktop | 199,6 → 156,5 KB | 121,3 → 77,6 KB |
| /menu | mobile / desktop | baru: 165 / 177 KB | |

Seluruh halaman digulir dengan semua gambar dimuat: / 390@3x 695 → 669 KB, / 1440 429 → 413 KB, /brand 390@3x 457 → 300 KB, /brand 1440 233 → 182 KB.

File statis: `favicon.ico` 15,1 → 5,5 KB (piksel identik), `icon-512.png` 115,2 → 29,4 KB, `icon-192.png` 28,7 → 8,1 KB, `apple-touch-icon.png` 25,8 → 7,4 KB.

## Riset format aset

Sumber yang dipakai:

- **MDN, Image file type and format guide**: SVG untuk ikon dan diagram. AVIF didukung Chrome 85, Firefox 93, Safari 16.1, dan MDN tetap menyarankan fallback. JPEG XL: Chrome 155, Firefox 158, Safari 17 (tanpa progressive). ICO sebaiknya tidak dipakai untuk konten.
- **web.dev, Choose the right image format**: vektor untuk logo atau ikon geometris sederhana. Untuk foto pakai WebP/AVIF bila bisa, dengan fallback JPEG/PNG.
- **MDN `<picture>`**: `<source>` dengan `type` dipilih berurutan (AVIF → WebP → `<img>`).
- **Astro docs**: `<Picture formats fallbackFormat>` dan `image.service.config.{avif,webp}`.
- **Caddy docs**: `file_server precompressed` (br, zstd, gzip) dan `encode`.
- **Cloudflare docs**: Cloudflare meminta origin dengan `accept-encoding: br, gzip` (zstd hanya ke pengunjung). `X-Forwarded-Proto`/`CF-Visitor` berisi protokol pengunjung.
- **web.dev, Add a manifest**: ikon PNG 192 dan 512.
- **Apple**: `apple-touch-icon` berformat PNG.
- **ogp.me / Facebook**: tidak ada daftar format. Disarankan 1200×630, JPEG umum dipakai.

Ukur sendiri dengan sharp 0.35.5 dan cjxl:

| Aset | AVIF q50 | WebP q80 | Lainnya |
|---|---|---|---|
| hero 640w (alpha) | 41,5 KB | 82,6 KB | JXL d1.5 76,2 KB, PNG palette 180,9 KB |
| cuko 864w (foto) | 31,1 KB | 56,3 KB | mozJPEG q80 67,4 KB, JXL d1.5 67,4 KB |
| logo utama 440w | 14,4 KB | 30,9 KB | SVG hasil svgo (presisi 1) 62–72 KB br |
| logo nav 96w | 2,2 KB | 3,3 KB | |
| slide brand 896w | 17,7 KB | 29,1 KB | |

AVIF effort 9 hanya memberi selisih −6% sampai +1%. Chroma 4:2:0 hanya sekitar −4%. Keduanya tidak dipakai karena build jadi jauh lebih lama.

Keputusan per jenis aset:

| Aset | Keputusan |
|---|---|
| Foto makanan | Tetap AVIF q50 + WebP fallback lewat `<picture>`. srcset/sizes hero, unggulan, dan cara pesan disesuaikan dengan lebar layout. |
| Logo (nav, footer, halal, /brand) dan slide panduan | Pindah dari WebP saja ke AVIF + WebP fallback. Tetap raster, karena logo hasil trace (663 path, ~1 MB SVG) tetap 62–72 KB setelah svgo, jauh di atas AVIF 2–14 KB. Ekspor ulang dari FigCraft tidak dilakukan karena SVG FigCraft yang sudah ada adalah hasil yang sama. |
| JPEG XL | Tidak dipakai. sharp/Astro bawaan tidak bisa mengeluarkannya, filenya lebih besar dari AVIF pada pengaturan yang wajar, dan Safari tidak mendukung progressive. |
| favicon.ico | Tetap ICO 16/32/48 (Google dan browser lama masih meminta `/favicon.ico`), isinya dikemas PNG. |
| icon-192/512, apple-touch-icon | Tetap PNG sesuai aturan platform, dengan palette 256 warna. Perbandingan visual identik. |
| og.jpg | Tetap JPEG 1200×630. Re-encode hanya hemat 18–32 KB untuk crawler dan menambah kehilangan generasi. |
| Font | Sudah WOFF2 subset (112–113 codepoint), `font-display: swap`, 2 file di-preload. Tidak diubah. |
| /unduh (PNG, ZIP, PDF) | File unduhan untuk mitra, tidak diubah. |
| Kompresi | Tetap br/gzip precompressed di build dan `encode zstd gzip` di Caddy. `.zst` precompressed tidak ditambah karena Cloudflare tidak memintanya ke origin. |

## Perubahan

1. `7286c37` perf: start motion script after the first paint
2. `38f91af` perf: serve logos and brand slides as avif
3. `b015afd` perf: match hero and photo srcsets to their layout
4. `c69f1ff` perf: shrink favicon and app icons
5. `130b113` fix: send hsts and redirect http to https
6. `0b5df0c` feat: put the brand name in the home h1
7. `97be4de` feat: add /menu page with prices and menu schema
8. `bd2ed9e` feat: add price range, menu and maps to restaurant schema
9. `ac4034c` fix: rewrite home and brand meta descriptions
10. `dfa3fcf` fix: swap cinde 2 and kapal selam medium photos

## Uji visual

Screenshot full-page base vs branch di 1440 dan 390, dengan reduced motion:

- Tinggi semua halaman identik. Diff piksel hanya di area gambar, akibat kandidat srcset atau AVIF yang berbeda.
- Sempat ada regresi +40 px di footer: `<source>` ikut jadi item grid saat `picture { display: contents }`. Sudah diperbaiki dengan `picture > source { display: none }`.
- Kicker H1 di HP satu baris (+26 px). Tombol ShopeeFood/GoFood tetap di layar pertama di 360×740, 375×667, 390×844, 412×915, dan 844×390. Di 360×740, tepi bawah tombol "Pesan frozen via WhatsApp" turun 7 px di bawah lipatan.

## Yang tidak bisa (selalu) 100

- **TTFB live**: HTML lewat Cloudflare Tunnel `cf-cache-status: DYNAMIC`, TTFB 0,2–1,0 s dari mesin ini. Akibatnya Lighthouse CLI ke live sempat 92, sementara PSI memberi 100. Perbaikannya Cache Rule HTML di dashboard Cloudflare plus purge saat deploy. Ini di luar repo dan tidak dikerjakan.
- **Beacon Cloudflare Web Analytics**: insight Legacy JavaScript (10 KiB) dan cache 1 hari tetap muncul. Beacon dipertahankan sesuai izin Hafidz. Insight ini tidak masuk skor.
- **Variasi TBT di mobile simulasi**: tiap run 0–190 ms dari style/layout awal (sekitar 740 elemen DOM, ~44 KB CSS inline), sehingga beranda mobile 98–100 dan /menu 99–100. Pengungkit tersisa adalah `content-visibility: auto`, tidak diambil karena berisiko untuk scroll anchor, Lenis, dan animasi scroll-driven.
- **Network dependency tree**: font 600/700/italic ditemukan dari CSS inline. Preload ketiganya akan bersaing dengan gambar LCP. Insight ini tidak masuk skor.
- **Field data CrUX**: belum ada karena trafik belum cukup.
- **HSTS**: tanpa `includeSubDomains`/`preload`, sehingga saran "strong HSTS" Lighthouse (tidak dinilai) dan rekomendasi securityheaders tetap muncul. Ini sengaja, karena subdomain lain belum dicek.
- **Checker yang belum bisa diukur ulang**: Observatory dan securityheaders hanya bisa memindai situs live, jadi hasilnya baru terlihat setelah deploy. Rich Results Test belum dijalankan (butuh URL publik atau browser). Validator schema.org bersih.

## SEO

- **H1 beranda**: "Pempek Asli Wong Kito · Maguwoharjo, Sleman" menjadi kicker di dalam H1. Title tetap memuat nama dan "Maguwoharjo, Sleman".
- **JSON-LD Restaurant**: nama, alamat lengkap, geo, telepon, dan jam 09:00–21:00 setiap hari sudah ada sebelumnya. Yang ditambahkan: `priceRange` "Rp1.500–Rp23.500" (dari data menu), `hasMenu` → /menu, dan Google Maps (cid) di `sameAs`. Tidak ada `aggregateRating` atau review.
- **Halaman /menu**: 21 menu dalam 4 kelompok (Paket 10, Satuan 7, Berkuah 2, Cireng 2) dengan kartu dan tombol WhatsApp yang sama, plus JSON-LD Menu/MenuSection/MenuItem dengan Offer IDR. Title "Menu dan harga pempek di Maguwoharjo, Sleman · Pempek Asli Wong Kito". Ditautkan dari tombol "Lihat semua menu dan harga" di beranda dan dari link Menu di navbar saat di luar beranda, dan masuk sitemap. Copy memakai deskripsi yang sudah ada, `check:copy` lulus.
- **Meta description**: beranda 152 karakter (pempek, Maguwoharjo, Sleman, Jogja, frozen, ShopeeFood/GoFood/WhatsApp). /brand dipendekkan dari 163 ke 149 karakter.
- **Canonical, hreflang, og:url**: canonical dan og:url benar di /, /brand, dan /menu. `hreflang="id"` dan `x-default` ditambahkan di halaman terindeks. Halaman 404 tetap `noindex` tanpa canonical, dan og:url dihapus di sana.
