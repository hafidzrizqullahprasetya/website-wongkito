# Laporan "sampai siap tayang" (27 Nov 2026)

Branch `hafidzrizqullahprasetya/wongkito-astro`. Tanpa push/PR, stack Dockge tidak dinyalakan, Cloudflare tidak disentuh.

## Syarat siap
| Syarat | Hasil |
|---|---|
| Lighthouse mobile >= 95 empat kategori | beranda 99 / 100 / 100 / 100, /brand 100 / 100 / 100 / 100 |
| JS klien < 10 KB gzip | 9,0 KB (8.966 B, satu file) |
| "gula batok"/"Linggau" | kosong di dist, PDF web, dan PDF di repo Pempek_Asli_Wong_Kito (pdftotext) |
| Uji container sementara | / 200, /brand 200, /brand/ 301, /tidak-ada 404 (404.html), PDF/ZIP/robots/sitemap 200; HTML no-cache, /_astro immutable 1 tahun, br; container dan image dihapus |

## Audit ulang mandiri
Halaman / dan /brand di 1920, 1440, 1280, 1024, 768, 390, 360, 844x390 (Chrome headless sendiri):
- axe-core WCAG 2 A/AA: 0 pelanggaran di semua kombinasi (kontras AA termasuk).
- Console bersih, tidak ada request gagal, tidak ada scroll horizontal, tidak ada gambar rusak.
- 333 URL (link, gambar, unduhan) diperiksa: semua 200, termasuk ShopeeFood, GoFood, Maps, Instagram, semua prefill WA.
- Tombol WA melayang: sapuan seluruh halaman di 360/390/800x360/1440 (/ dan /brand) 0 tumpang tindih dengan a/button/summary/chip.
- Keyboard: skip link, fokus terlihat sampai elemen terakhir, menu mobile Escape/tap luar; reduced-motion mematikan Lenis, parallax, zoom, marquee.

## HP 1-5
1. Gelembung WA tampil sekali per sesi saat pengguna berhenti menggulir, hilang sendiri setelah 7 detik atau saat menggulir lagi atau ditutup (sessionStorage). Tombol bulat tetap.
2. Tombol WA menyingkir dari semua elemen interaktif (a, button, summary, chip) dan, di layar < 1100px, selama hero masih di atas (portrait dan landscape sama; di landscape tidak lagi menutupi kartu Rp15.000). Footer diberi ruang aman 120px + safe-area.
3. Carousel /brand satu slide per gesture: kibasan 320px/120ms dan 340px/80ms sekarang 0->1->2 (sebelumnya 0->2->4). Tombol panah tidak terpengaruh.
4. Lightbox HP portrait: gambar selebar layar (1,28x kartu), ketuk untuk 2x dengan geser (2,57x), pinch diizinkan, link "Buka gambar penuh". Slide diexport ulang 1920x1080 dari FigCraft (tanpa mengubah file .figcraft).
5. Navbar landscape pendek 57px (16% dari 360px, 22% dari 263px); menu tetap muat dan bisa digulir.

## Desktop 1-11
1. Kartu Paket Sikok utuh di 1100-1920 (9 titik uji di dalam kartu tidak tertutup). Akar masalah: batas tinggi foto mobile (36svh) ikut ke desktop dan memotong blob.
2. Label tombol "Pesan di ShopeeFood"/"Pesan di GoFood" berspasi.
3. Baris GoFood di "Beli yang asli cuma di sini".
4. Harga dan "+ Pesan" sebaris di semua kartu dan semua lebar 360-1920 (diuji per kategori dan halaman pager). Satuan "/ biji" di bawah harga. Lihat juga perbaikan kartu ringkas di bawah.
5. Kartu 01: ShopeeFood + GoFood sebaris (390 ke atas), WhatsApp di baris sendiri, label tidak pernah pecah (di 360 ditumpuk).
6. "Frozen & Acara" menyala saat #acara di layar.
7. "Semua" tanpa pager (21 item); pager lain tidak melompat (tinggi grid dikunci, diukur 0px).
8. Lightbox desktop memakai gambar 1920px (tidak buram), tombol prev/next + panah keyboard + penghitung "n / 10"; panah carousel nonaktif di ujung.
9. "Mulai Rp45.000" sejajar dengan kolom nilai lain; "oleh-oleh" tidak terpotong.
10. Kutip tipografis di ulasan; judul PDF "Panduan Brand Pempek Asli Wong Kito" (incremental update metadata, isi halaman identik).
11. Tuck WA mencakup summary FAQ dan link teks; gelembung tidak lagi menutupi FAQ/footer (lihat HP 1-2).

## Kartu menu (permintaan Hafidz)
Tinggi kartu mengikuti isi: desktop 268px -> 145-166px, jarak deskripsi ke harga 75-113px -> 10-31px, foto persegi terisi piring (140x140 di 1440). Andalan desktop: kartu unggulan jadi banner selebar penuh + 2x2 kartu ringkas. Deskripsi satuan "Pempek satuan, dijual per biji". Sebelum/sesudah: `docs/screenshots/siap-tayang/kartu/`.

## Temuan tambahan yang saya perbaiki sendiri
- Regresi: Andalan 1440 setelah commit kartu sebaris sempat membuat kartu unggulan selebar penuh vertikal dan Paket Limo sendirian (terlihat di kartu-sebelum-andalan-1440).
- "Buka ShopeeFood" pecah dua baris di 1280/390.
- Prefill WA frozen disamakan: "Halo Wong Kito, saya mau pesan pempek frozen."
- Foto dekoratif (Cara pesan, Frozen, Cerita, Acara) lebih tinggi dari layar di landscape pendek; dibatasi.

## Sengaja tidak diubah
- Foto cuko di landscape pendek tetap utuh (lebih tinggi dari layar) agar piring dan botol tidak terpotong.
- Tata letak Andalan desktop berbeda dari desain FigCraft (unggulan dua baris di kiri); diganti banner + 2x2 karena kartu ringkas tidak bisa sejajar dengan unggulan setinggi 560px tanpa ruang kosong.
- Di 360px kartu 01 menumpuk tiga tombol (tidak muat sebaris tanpa memecah label).

## File di Pempek_Asli_Wong_Kito (belum di-commit)
`assets/branding/Wongkito.figcraft`, `guideline/Panduan-Brand-Wong-Kito.pdf` (sekarang juga berjudul baru), `guideline/slide-02.png`, `guideline/slide-08.png`.

## Screenshot
`docs/screenshots/siap-tayang/{beranda,brand}-<lebar>x<tinggi>-{layar1,penuh}.jpg` untuk 1920x1080, 1440x900, 1280x800, 1024x768, 768x1024, 390x844, 360x740, 844x390; `kartu/` (sebelum/sesudah 1440, 1280, 390); `hp/` (gelembung, landscape atas/ujung, lightbox, navbar landscape).

---

# Polesan akhir (verifikasi 5a4a6f6)

| No | Hasil |
|---|---|
| 1 | Pager hanya bila kategori > 9 item: Satuan (7) tampil utuh, Paket (10) tetap 6+4, Semua tanpa pager. |
| 2 | Judul menu satu baris di 360-1920; di < 640px "Semua" memakai judul "Semua menu". Posisi chip tidak bergeser antar kategori (diukur). |
| 3 | Chip turun ke 2 baris di HP (3+3), tidak ada yang tersembunyi; desktop tetap satu baris. |
| 4 | "Rp3.500 / biji" sebaris dengan harga, harga dan "+ Pesan" sebaris di semua kartu 360-1920; deskripsi "Pempek satuan". |
| 5 | "Isi 4 pempek: lenjer, kapal selam medium, …" huruf kecil setelah titik dua. |
| 6 | Harga ke "+ Pesan" berjarak 10px di semua kartu; foto di tengah vertikal (sisa ruang maks 1-19px di 1440/1920/1100); banner Andalan 320px di 1100-1920, "+ Pesan" 24px setelah harga di 1024-1920. |
| 7 | Statistik hero tidak pecah: 1100-1279 dua baris (rating+jam, Halal di bawah), mulai 1280 satu baris. |
| 8 | Lightbox HP: latar pekat menutup navbar, X tidak bertumpuk dengan hamburger. |
| 9 | Teks di HP diberi padding kanan 12px. |
| 10 | PDF web 9,3 MB -> 2,5 MB (gambar 120 ppi, teks tetap vektor, judul tetap). PDF di repo Pempek_Asli_Wong_Kito tidak diubah di putaran ini. |
| 11 | /brand/ -> 301 Location: /brand; query string ikut dibawa (/brand/?utm=… -> /brand?utm=…). |

Audit 1920/1440/1280/1024/390/360/844x390/800x360 untuk / dan /brand: axe AA 0, console bersih, tanpa teks terpotong/tombol pecah/tumpang tindih/scroll horizontal; tombol WA 0 tumpang tindih (360/390/800x360/1440). Lighthouse mobile beranda 97-99/100/100/100, /brand 100x4. JS 9,0 KB gzip. Container sementara lulus lalu dihapus.

Screenshot: `docs/screenshots/siap-tayang/` (per viewport, termasuk 800x360) dan `docs/screenshots/siap-tayang/polesan-akhir/` (menu Andalan/Satuan 390/1280/1440, hero 1100/1280, lightbox HP).
