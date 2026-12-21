# Kebun Radjo: data publik

Situs ini (https://kebun-radjo.vercel.app) adalah halaman perkenalan aplikasi Android **Kebun Radjo** (Astro, dua bahasa: `/` Indonesia, `/en` Inggris) sekaligus melayani data yang diunduh aplikasi. Data ada di `public/` dan disalin apa adanya:

| Jalur | Isi |
|---|---|
| `peta/peta.json`, `peta/satelit.json` | Gaya peta untuk unduhan peta luring |
| `katalog/indeks.json` | Daftar komoditas beserta versi dan ukuran unduhan |
| `katalog/<kode>.json` | Bentuk panen, mutu, varietas, perawatan khas, satuan, umur berbuah |
| `katalog/gambar/<kode>.jpg` | Gambar komoditas di beranda aplikasi |
| `ksr/ksr-schema-v2.json` | Skema berkas kiriman `.ksr` |

Setiap push ke `main` langsung terbit lewat Vercel.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # hasil di dist/
```

Setelah terbit, jalankan `sh kabari-indexnow.sh` agar Bing dan mesin pencari lain segera merayapi ulang. Situs terdaftar di Google Search Console dan Bing Webmaster Tools (tag verifikasi ada di `src/layouts/Dasar.astro`, jangan dihapus).

Teks halaman ada di `src/teks.ts` (kedua bahasa berdampingan). Jalur `/privasi`, `/katalog/*`, `/peta/*`, dan `/ksr/*` dipakai aplikasi dan Play Console: jangan diubah.

## Memperbarui katalog

1. Ubah `public/katalog/<kode>.json`, lalu **naikkan `versi`**. Aplikasi hanya mengunduh ulang bila versinya naik.
2. Jangan mengubah `kode` yang sudah dipakai: data petani menyimpan kode, bukan label. Mengganti `label` aman.
3. Jalankan `python3 buat-indeks.py`, lalu commit dan push.

Petani mendapat pembaruan lewat **Pengaturan → Katalog komoditas → Periksa pembaruan**.

## Menambah komoditas

Salin salah satu `public/katalog/*.json`, ganti `kode` (huruf kecil, tanpa spasi), isi daftarnya, taruh gambarnya di
`public/katalog/gambar/<kode>.jpg` (lebar sekitar 960 px, di bawah 300 KB), lalu jalankan `python3 buat-indeks.py`.
Aplikasi tidak perlu diperbarui.

## Kredit gambar

Semua foto dari Wikimedia Commons, lisensi tertera. `kopi.jpg` milik aplikasi.

- `alpukat.jpg`: Forest and Kim Starr, CC BY 3.0, Wikimedia Commons
- `aren.jpg`: VoDeTan2 Dericks-Tan, CC BY-SA 3.0, Wikimedia Commons
- `cengkeh.jpg`: Arie Basuki, CC BY-SA 4.0, Wikimedia Commons
- `duku.jpg`: Tanoh Huma, CC BY-SA 4.0, Wikimedia Commons
- `durian.jpg`: Sherwin Carlquist, CC BY 4.0, Wikimedia Commons
- `gambir.jpg`: Si Gam, CC BY-SA 4.0, Wikimedia Commons
- `jambu-biji.jpg`: FourVZS 2024, CC0, Wikimedia Commons
- `jambu-mete.jpg`: Wilfredo Rodríguez (Wilfredor), CC0, Wikimedia Commons
- `jeruk.jpg`: Zeynel Cebeci, CC BY-SA 3.0, Wikimedia Commons
- `kakao.jpg`: Hanay, CC BY-SA 4.0, Wikimedia Commons
- `karet.jpg`: Vyacheslav Argenberg, CC BY 4.0, Wikimedia Commons
- `kayu-manis.jpg`: Luc Viatour, CC BY-SA 3.0, Wikimedia Commons
- `kelapa.jpg`: Ivar Leidus, CC BY-SA 4.0, Wikimedia Commons
- `kelengkeng.jpg`: Dinkun Chen, CC BY-SA 4.0, Wikimedia Commons
- `kemiri.jpg`: Randal, CC0, Wikimedia Commons
- `lada.jpg`: Didier Descouens, CC BY-SA 4.0, Wikimedia Commons
- `mangga.jpg`: Ivar Leidus, CC BY-SA 4.0, Wikimedia Commons
- `manggis.jpg`: Ong Jyh Seng, CC BY-SA 4.0, Wikimedia Commons
- `markisa.jpg`: Steffen Bauer SaatPilot, CC BY 4.0, Wikimedia Commons
- `nangka.jpg`: Suyash Dwivedi, CC BY-SA 4.0, Wikimedia Commons
- `nilam.jpg`: Steffen Bauer SaatPilot, CC BY 4.0, Wikimedia Commons
- `pala.jpg`: Fpalli, CC BY-SA 3.0, Wikimedia Commons
- `pepaya.jpg`: David J. Stang, CC BY-SA 4.0, Wikimedia Commons
- `pinang.jpg`: Banni Pulikottil, CC BY 2.5, Wikimedia Commons
- `pisang.jpg`: Mike Finn, CC BY 2.0, Wikimedia Commons
- `rambutan.jpg`: Carlos Valenzuela, CC BY-SA 4.0, Wikimedia Commons
- `salak.jpg`: Crisco 1492, CC BY-SA 4.0, Wikimedia Commons
- `sawit.jpg`: Cayambe, CC BY-SA 3.0, Wikimedia Commons
- `teh.jpg`: Timothy A. Gonsalves, CC BY-SA 4.0, Wikimedia Commons
- `vanili.jpg`: Sunil Elias, CC BY-SA 3.0, Wikimedia Commons
