# Kebun Radjo: data publik

Situs ini (https://kebun-radjo.vercel.app) melayani data yang diunduh aplikasi Android **Kebun Radjo**:

| Jalur | Isi |
|---|---|
| `peta/peta.json`, `peta/satelit.json` | Gaya peta untuk unduhan peta luring |
| `katalog/indeks.json` | Daftar komoditas beserta versi dan ukuran unduhan |
| `katalog/<kode>.json` | Bentuk panen, mutu, varietas, perawatan khas, satuan, umur berbuah |
| `katalog/gambar/<kode>.jpg` | Gambar komoditas di beranda aplikasi |
| `ksr/ksr-schema-v2.json` | Skema berkas kiriman `.ksr` |

Setiap push ke `main` langsung terbit lewat Vercel.

## Memperbarui katalog

1. Ubah `katalog/<kode>.json`, lalu **naikkan `versi`**. Aplikasi hanya mengunduh ulang bila versinya naik.
2. Jangan mengubah `kode` yang sudah dipakai: data petani menyimpan kode, bukan label. Mengganti `label` aman.
3. Jalankan `python3 buat-indeks.py`, lalu commit dan push.

Petani mendapat pembaruan lewat **Pengaturan → Katalog komoditas → Periksa pembaruan**.

## Menambah komoditas

Salin salah satu `katalog/*.json`, ganti `kode` (huruf kecil, tanpa spasi), isi daftarnya, taruh gambarnya di
`katalog/gambar/<kode>.jpg` (lebar sekitar 960 px, di bawah 300 KB), lalu jalankan `python3 buat-indeks.py`.
Aplikasi tidak perlu diperbarui.

## Kredit gambar

- `sawit.jpg`: Cayambe, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), Wikimedia Commons
- `jeruk.jpg`: Zeynel Cebeci, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), Wikimedia Commons
