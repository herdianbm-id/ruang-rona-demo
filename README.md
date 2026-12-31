# Ruang Rona — demo toko online

Ruang Rona adalah proyek frontend mandiri untuk portofolio pribadi. Ini merupakan konsep brand fiktif, bukan toko aktif. Produk, harga, rating, ulasan, ongkir, voucher, dan metode pembayaran hanya data contoh.

## Isi demo

- Katalog responsif dengan pencarian, filter kategori, favorit, dan pengurutan.
- Detail produk, ulasan contoh, dan rekomendasi produk terkait.
- Keranjang dengan pengubahan jumlah dan penyimpanan keranjang serta favorit di browser.
- Checkout simulasi dengan validasi alamat, pilihan ongkir dan pembayaran, voucher `DEMO10`, serta pratinjau pesanan.
- FAQ dan formulir newsletter simulasi.

Tidak ada backend, pesanan nyata, pengiriman, payment gateway, pengiriman email, atau penyimpanan data pelanggan. Jangan gunakan data pribadi atau informasi pembayaran sungguhan saat mencoba demo.

## Persiapan

Untuk **membuka dan mencoba demo**, siapkan:

- Folder proyek ini, termasuk `index.html`, `styles.css`, `script.js`, dan `storefront-utils.js`.
- Browser modern seperti Google Chrome, Microsoft Edge, atau Firefox.
- Koneksi internet agar gambar produk, gambar banner, dan font eksternal dapat dimuat.

Tidak perlu menjalankan `npm install` untuk membuka demo. Node.js versi 18 atau lebih baru hanya diperlukan jika ingin menjalankan tes otomatis.

## Cara menjalankan demo

Pilih salah satu cara berikut.

### Cara 1 — buka langsung di browser

1. Buka folder proyek di File Explorer.
2. Klik dua kali `index.html`.
3. Jika Windows menanyakan aplikasi yang digunakan, pilih browser modern.
4. Pastikan halaman **Ruang Rona — Demo toko online portofolio** tampil.

Cara ini paling cepat dan tidak memerlukan server lokal.

### Cara 2 — jalankan dengan Live Server di VS Code

1. Buka VS Code.
2. Pilih **File > Open Folder...**, lalu pilih folder proyek Ruang Rona.
3. Jika belum tersedia, pasang ekstensi **Live Server** melalui panel **Extensions** di VS Code.
4. Di panel Explorer, klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Browser akan terbuka pada alamat lokal, biasanya `http://127.0.0.1:5500/` atau `http://localhost:5500/`.
6. Untuk menghentikan server, pilih tombol **Port: 5500** atau **Go Live** di status bar VS Code.

### Cara 3 — gunakan Run and Debug di VS Code

1. Buka folder proyek di VS Code seperti pada Cara 2.
2. Buka panel **Run and Debug** dengan `Ctrl+Shift+D`.
3. Pilih konfigurasi **Open demo file**.
4. Tekan tombol mulai (ikon segitiga) atau `F5`. Jika diminta memilih debugger, pilih debugger JavaScript/Chrome yang tersedia.

Jika konfigurasi tersebut tidak tersedia atau debugger tidak terpasang, gunakan Cara 1 atau Cara 2.

## Cara mencoba fitur

1. **Jelajahi katalog:** gunakan tombol kategori, kolom pencarian, dan pilihan urutan produk.
2. **Coba favorit:** tekan ikon hati pada kartu produk. Filter **Favorit** menampilkan produk yang ditandai.
3. **Lihat detail:** pilih nama produk untuk membuka informasi, ulasan contoh, dan rekomendasi.
4. **Isi keranjang:** pilih tombol `+` pada produk. Buka **Tas** untuk mengubah jumlah atau menghapus item.
5. **Coba checkout:** pilih **Lanjut ke checkout**, lalu isi formulir dengan data contoh/sintetis. Ongkir, metode pembayaran, dan kode promo hanya simulasi.
6. **Coba voucher:** masukkan `DEMO10`, lalu pilih **Pakai kode**. Diskon contoh sebesar 10% dari subtotal akan diperhitungkan pada pratinjau.
7. **Tinjau pratinjau:** pilih **Tinjau checkout demo**. Ini hanya menampilkan ringkasan; tidak membuat pesanan atau memproses pembayaran.
8. **Coba konten lain:** buka bagian FAQ dan formulir newsletter. Newsletter hanya menampilkan respons simulasi; email tidak dikirim.

Keranjang dan favorit disimpan secara lokal di browser yang sedang digunakan. Data formulir checkout tidak dikirim ke mana pun dan akan dibersihkan ketika checkout ditutup.

## Menjalankan tes otomatis

Tes menggunakan test runner bawaan Node.js dan tidak memerlukan paket tambahan.

1. Pastikan Node.js versi 18 atau lebih baru sudah terpasang.
2. Buka terminal di folder utama proyek (folder yang berisi `package.json`).
3. Jalankan:

```sh
npm test