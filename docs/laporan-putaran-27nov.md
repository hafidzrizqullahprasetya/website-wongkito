# Laporan putaran 27 Nov 2026

Branch `hafidzrizqullahprasetya/wongkito-astro`, commit `d0a3cc4..84d8743`. Tanpa push/PR/deploy, container tidak dinyalakan.

## Verifikasi
- `npm run build` bersih (3 halaman: `/`, `/brand`, `/404`); `check:copy` lolos; grep "gula batok"/"Linggau" kosong di `dist/` dan di teks PDF (pdftotext).
- Lighthouse mobile: beranda 98-99 / 100 / 100 / 100, `/brand` 100 / 100 / 100 / 100 (LCP beranda 2,2 s, CLS 0,012).
- JS klien total 8,4 KB gzip (satu file).
- Tanpa scroll horizontal di 320, 360, 390, 834, 844x390, 1440, juga dengan teks 200%.
- Screenshot: `docs/screenshots/tombol-wa/`, `docs/screenshots/putaran-27nov/` (360x740, 390x844, 1440x900, 844x390; layar pertama dan halaman penuh; menu, nav terbuka, lightbox).

## Tugas utama
1. Tombol WA melayang: hijau #25D366 (pengecualian dari Hafidz), ikon dan tepi bergaris #075E54 karena putih di #25D366 hanya 1,98:1 (garis 3,87:1 ke hijau, 7,27:1 ke krem). 56px, fokus cincin krem+maroon, safe-area, reduced-motion tanpa animasi. Gelembung muncul setelah 3 detik atau lewat hero, bisa ditutup (sessionStorage, try/catch). Tombol menyingkir selama ada tombol halaman di pojok kanan bawah (sapuan seluruh halaman: 0 tumpang tindih di 360/390/1440).
2. Cireng "Rp1.500 / biji".
4. FigCraft: slide 02 "Pempek tenggiri dan cuko gula batok hitam, resep Palembang" -> "Pempek tenggiri dan cuko pedas manis, resep Palembang"; slide 08 "Pempek tenggiri dengan cuko gula batok hitam." -> "Pempek tenggiri dengan cuko pedas manis."; nama layer yang masih memuat "gula batok" (2 teks itu + 10 layer hero/pita Beranda) ikut diganti, isi teksnya tidak diubah. Carousel /brand 10 halaman, tombol "Unduh panduan PDF" tampil.
5. Dockerfile (node:22-alpine -> caddy:2-alpine), Caddyfile, .dockerignore, 404. `~/Docker/wongkito-web/compose.yaml` dan baris di `~/Docker/CLAUDE.md` (port 8096 dicek kosong).

## File berubah di Pempek_Asli_Wong_Kito (belum di-commit)
- `assets/branding/Wongkito.figcraft`
- `assets/branding/guideline/Panduan-Brand-Wong-Kito.pdf`
- `assets/branding/guideline/slide-02.png`
- `assets/branding/guideline/slide-08.png`

## Uji Docker (image dan container sementara, sudah dihapus)
- `/` 200, `/brand` 200, `/brand/` 301 ke `/brand`, `/brand.html` 200, `/tidak-ada` 404 dengan 404.html, PDF 200.
- HTML `Cache-Control: no-cache`, `/_astro/*` `public, max-age=31536000, immutable`, font 30 hari, unduhan 1 hari; br dan gzip; nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, CSP. Halaman berjalan tanpa error CSP di Chrome.

## Antrean UX
1. Satuan "/ biji". Foto satuan memperlihatkan beberapa potong (Lenjer 5, Telur kecil 5, Adaan sekitar 15, Kulit 5, Kapal selam 1-2, Pistel 5); foto tidak diganti.
2. "Isi X pempek": Duo 3, Tigo 4, Sikok 4, Empat 5, Limo 7, Ampera/Musi/Ulu/Ilir 5, Cinde 2 2 (dari komposisi di nama menu CSV). Tidak ada yang ditebak.
3. Hero: ShopeeFood dan GoFood sejajar, CTA frozen WA tetap. 360x740: tombol pesan di y 605-657, frozen 669-721.
4. Landscape 844x390: teks di samping foto; H1 di y 93, tombol pesan di y 215-267.
5. Chip "Semua (21)" aktif saat dipilih, judul seksi ikut kategori, tombol "Lihat 21" dibuang, lompatan 0px, mobile daftar biasa tanpa pager.
6. Link "Frozen & Acara" (#frozen, Acara tepat setelahnya), navbar krem penuh, ikon jadi X dengan aria-expanded/aria-label; Escape, tap luar, dan tap X menutup (diuji).
7. Krem ke maroon sekarang lewat lapisan krem yang memudar di atas latar maroon; judul krem terendah 11,01:1 saat terlihat.
8. Teks 12-13px dinaikkan ke 14px.
9. /brand "10 halaman" sesuai jumlah slide, slide bisa diketuk untuk diperbesar (dialog, Escape menutup).
10. Footer: blok "Pesan sekarang" dengan WA, ShopeeFood, GoFood.

## Keputusan konten
1. Prefill per menu "Halo Wong Kito, saya mau pesan {menu}. Mau diantar / ambil di dapur."; catatan harga diganti; Cara pesan 01 menyebut WA (diantar/ambil) dan punya tombol Chat WhatsApp.
2. Tampah: kalimat tambahan dan prefill acara sesuai brief; blok Acara dipindah tepat setelah Frozen (id `acara`).
3. FAQ QRIS dan FAQ tampah ditambahkan.
4. Seksi brand dihapus dari beranda; footer berisi link "Logo & panduan brand untuk mitra".
Jam buka 09.00-21.00 di hero, Datang ke dapur, footer, JSON-LD (opens 09:00).

## Temuan HP
1. Reveal tidak lagi memudar (hanya geser 20px selama 80px gulir, tanpa stagger di mobile). Setelah lompat dari navbar opacity minimum 1.
2. `scroll-snap-stop: always` per slide.
3. Caddy `try_files {path} {path}.html`, diuji dengan curl.

## Copy baru yang saya tulis
- Gelembung WA: "Ada pertanyaan? Chat kami di WhatsApp" (dari brief); aria-label "Chat WhatsApp Pempek Asli Wong Kito (tab baru)".
- Prefill: "Halo Wong Kito, saya mau tanya." / "Halo Wong Kito, saya mau pesan. Mau diantar / ambil di dapur."
- Cara pesan 01: "Pesan lewat ShopeeFood atau GoFood, atau chat WhatsApp untuk diantar atau ambil di dapur."
- Footer: "Pesan sekarang" / "Lewat ShopeeFood, GoFood, atau WhatsApp untuk diantar atau ambil di dapur." / "Pesan via WhatsApp"; link "Logo & panduan brand untuk mitra".
- Judul kategori: "Paket pempek", "Pempek satuan", "Menu berkuah", "Cireng", "Semua menu dan harga".
- FAQ tampah: "Bisa, minimal Rp75.000. Isi dan harga tampah didiskusikan langsung lewat WhatsApp."
- 404: "Halaman ini tidak ada" / "Mungkin tautannya salah ketik atau halamannya sudah dipindah." / "Kembali ke beranda", "Lihat menu".
- Alt slide 02/08 dan label lightbox.
