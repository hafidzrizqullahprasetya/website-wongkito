# website-wongkito

Frontend Pempek Asli Wong Kito: katalog dan pemesanan untuk pelanggan, plus dashboard kasir. Repo ini dipakai sebagai submodule di [`Pempek_Asli_Wong_Kito`](https://github.com/hafidzrizqullahprasetya/Pempek_Asli_Wong_Kito); istilah domain (Paket Sikok, Cuko Linggau, dst.) mengikuti `CONTEXT.md` di repo induk.

## Stack

Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS 3, Redux Toolkit, ikon Lucide, primitive Radix/shadcn di `components/ui`.

## Menjalankan

```bash
npm install --legacy-peer-deps   # flag ini juga dipakai Vercel (vercel.json)
npm run dev                      # http://localhost:3000
npm run build && npm start       # build produksi
```

`npm run lint` belum jalan: Next 16 tidak punya perintah `next lint` dan eslint belum dipasang.

## Environment

Buat `.env.local` (sudah di-ignore git):

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_ORDER_HUB_URL` | URL backend order-hub, default `http://localhost:8000` |
| `NEXT_PUBLIC_ORDER_HUB_KEY` | API key store di order-hub |
| `NEXT_PUBLIC_ORDER_HUB_DEVICE_KEY` | Device key untuk WebSocket kasir |

Semua variabel `NEXT_PUBLIC_*` ikut terkirim ke browser. Jangan isi dengan rahasia produksi sebelum dashboard punya autentikasi (lihat "Masalah terbuka").

## Struktur

```text
app/          # route App Router (storefront, /dashboard, halaman info)
components/
├── ui/       # primitive shadcn/Radix
├── layout/   # header, footer, menu
├── dashboard/# dashboard kasir + config.js (env, format, status)
├── sections/ shop/ filter/ blog/ elements/
features/     # slice Redux (shop, product, filter, wishlist) + store.js
data/         # products.json (katalog)
util/         # blog.json
lib/          # utils.js (cn)
public/       # gambar, font, logo
```

## Alur pesanan

- **Storefront** (`/shop`, `/cart`, `/checkout`): pesanan dikirim ke WhatsApp lewat `wa.me`, belum lewat order-hub.
- **Dashboard kasir** (`/dashboard`): memanggil order-hub. Endpoint yang dipakai: `/orders`, `/orders/{id}/status`, `/stats/summary`, `/menu`, `/menu/{id}/toggle`, `/chat/channels`, `/chat/send`, `/finance/balance`, `/finance/payout`, `/operations/status`, `/operations/toggle-busy`, `/poller/status`, `/demo/new-order`, dan WebSocket `/ws/{DEVICE_KEY}`. Detailnya di `order-hub/README.md` repo induk.

## Deploy

Vercel. `vercel.json` hanya mengatur `installCommand`. Isi tiga env di atas di pengaturan project Vercel.

## Masalah terbuka (audit 2026-11-18)

- Bootstrap, jquery-ui, dan Font Awesome masih dimuat global di `app/layout.js` (sisa template).
- Nomor WhatsApp belum konsisten antar-halaman (`6281234567890` vs `6285603718308`).
- Ulasan dan anggota tim di `app/shop/[id]` dan `app/about` masih fiktif.
- `data/products.json` mendefinisikan Paket Sikok sebagai "5 Biji Mix", berbeda dari `CONTEXT.md`.
