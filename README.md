# POT — Website Promosi Satu Produk 3D (Tema Alam)

Website landing page satu produk dengan nuansa alam: hijau hutan, sage, krem, tekstur lembut, dan tipografi elegan.

## Menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder `pot-3d-website` di Visual Studio Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html` → **Open with Live Server**.
5. Koneksi internet dibutuhkan untuk memuat font dan komponen 3D.

Alternatif lewat terminal:
```bash
python -m http.server 5500
```
Lalu buka `http://localhost:5500`.

## WAJIB disesuaikan sebelum dipublikasikan

Buka `js/script.js` dan ubah:

### 1. Nomor WhatsApp
```js
const WHATSAPP_NUMBER = "6281234567890";
```
Ganti dengan nomor WhatsApp milikmu dalam format internasional tanpa tanda +, spasi, atau strip.

### 2. Informasi produk
Edit objek `PRODUCT` di bagian atas `js/script.js`:
- `name`: nama produk
- `description`: deskripsi produk
- `category`: kategori
- `material`: bahan
- `size`: ukuran
- `price`: harga atau teks "Hubungi untuk harga"
- `model`: lokasi file model 3D

### 3. Model 3D
Masukkan model produk milikmu ke folder `models/` dengan nama `produk-utama.glb`.
Format GLB direkomendasikan untuk web. Jika file bernama lain, ubah properti `model` pada objek `PRODUCT`.

Model 3D harus milik sendiri atau memiliki izin penggunaan. Pastikan skala, orientasi, material, dan ukuran file sudah sesuai.

## Struktur folder
```text
pot-3d-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── models/
│   └── produk-utama.glb  <-- taruh model 3D di sini
└── images/
```

## Fitur
- Landing page khusus satu produk.
- Desain responsif desktop dan mobile.
- Tema alam dengan warna hijau, krem, dan tekstur natural.
- 3D viewer yang mendukung rotate, zoom, dan kontrol sentuh.
- Detail produk: kategori, material, ukuran, harga.
- Tombol pemesanan WhatsApp dengan pesan otomatis.

Catatan: template ini memakai placeholder untuk informasi dan model produk karena nama/jenis produk serta file 3D belum diberikan.
