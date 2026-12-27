# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# WEBSITE MUDA BHAKTI NGABEAN

**Versi:** 1.0  
**Status:** Development Planning  
**Platform:** Website  
**Bahasa:** Indonesia  
**Pendekatan:** Progressive Development  
**Tahap Awal:** HTML, CSS, Vanilla JavaScript

---

# 1. PROJECT OVERVIEW

## 1.1 Nama Produk
MUDA BHAKTI NGABEAN

## 1.2 Deskripsi Produk

Website publik resmi Muda Bhakti Ngabean merupakan platform digital komunitas pemuda yang berfungsi sebagai pusat informasi, dokumentasi kegiatan, pengenalan organisasi, serta media komunikasi antara organisasi dan masyarakat.

Website dirancang dengan tampilan modern, interaktif, responsif, dan memiliki identitas visual yang kuat.

## 1.3 Tujuan Website

1. Memperkenalkan organisasi Muda Bhakti Ngabean kepada masyarakat.
2. Menyediakan informasi mengenai profil dan kegiatan organisasi.
3. Menampilkan dokumentasi aktivitas pemuda.
4. Menyampaikan informasi agenda dan program kerja.
5. Menjadi media komunikasi dengan masyarakat.
6. Menjadi fondasi pengembangan sistem organisasi digital di masa depan.

## 1.4 Target Pengguna

- Masyarakat umum.
- Pemuda dan calon anggota.
- Anggota Muda Bhakti Ngabean.
- Pengurus organisasi.
- Mitra dan pihak yang ingin bekerja sama.

---

# 2. DEVELOPMENT STRATEGY

Pengembangan dilakukan secara bertahap agar kode mudah dipahami, dikembangkan, dan dipelihara.

## 2.1 Teknologi Tahap Pertama

| Teknologi | Fungsi |
|---|---|
| HTML5 | Struktur halaman |
| CSS3 | Styling dan layout |
| Vanilla JavaScript | Interaksi dan manipulasi DOM |
| Google Fonts | Tipografi |
| Lucide Icons | Ikon |
| AOS / Intersection Observer | Animasi saat scroll |

Tidak menggunakan React, Next.js, backend, maupun database pada tahap pertama.

## 2.2 Teknologi Pengembangan Selanjutnya

**Tahap kedua:**
- React.js
- Component-based architecture
- Pengelolaan state
- Pemisahan komponen dan halaman

**Tahap ketiga:**
- Next.js
- Supabase Database
- Supabase Authentication
- Supabase Storage
- CMS dan dashboard admin

## 2.3 Prinsip Pengembangan

- Modular dan reusable.
- Separation of concerns.
- Penamaan file dan variabel konsisten.
- Tidak menumpuk seluruh kode dalam satu file.
- Mengutamakan kemudahan pemeliharaan.
- Menghindari ketergantungan library yang tidak diperlukan.
- Menyiapkan struktur agar mudah dikembangkan ke React.

---

# 3. BRAND IDENTITY & DESIGN SYSTEM

## 3.1 Konsep Visual

Tema desain:

**Modern Youth Community – Warm, Creative, Friendly.**

Karakter desain:
- Modern dan profesional.
- Sederhana tetapi tidak monoton.
- Hangat dan kekeluargaan.
- Dinamis dan mencerminkan semangat pemuda.
- Memiliki sentuhan identitas lokal.

## 3.2 Color Palette

| Warna | Hex | Penggunaan |
|---|---|---|
| Orange Yellow | #FFBB5C | Aksen dekorasi |
| Orange | #FF9B50 | Highlight dan elemen interaktif |
| Coral Red | #E25E3E | Aksen utama |
| Deep Red | #C63D2F | Identitas dan tombol utama |
| White | #FFFFFF | Background dan kontras |

Ketentuan:
- Tidak menggunakan warna biru atau hijau.
- Putih digunakan untuk menjaga tampilan tetap bersih.
- Merah menjadi identitas utama.
- Oranye menjadi warna pendukung.
- Hindari penggunaan warna secara berlebihan.

## 3.3 Typography

Rekomendasi:
- Plus Jakarta Sans.
- Poppins.

Penggunaan:
- Heading: Bold / Extra Bold.
- Subheading: Semi Bold.
- Body: Regular.
- Button: Medium / Semi Bold.

## 3.4 Design Principles

- Mobile-first responsive design.
- Whitespace yang cukup.
- Rounded corners secukupnya.
- Card-based layout.
- Visual hierarchy yang jelas.
- Animasi halus dan ringan.
- Konsistensi spacing, typography, dan warna.

---

# 4. INFORMATION ARCHITECTURE

## 4.1 Struktur Navigasi Utama

**Top Bar**
- Alamat sekretariat.
- Media sosial.
- Tombol Login CMS (disiapkan untuk pengembangan berikutnya, belum aktif pada tahap pertama).

**Main Navbar**
- Logo organisasi.
- Nama Muda Bhakti Ngabean.
- Beranda.
- Profil.
- Kegiatan.
- Berita.
- Galeri.
- Kontak.
- Tombol CTA.

## 4.2 Struktur Halaman

| Halaman | Deskripsi |
|---|---|
| Beranda | Halaman utama website |
| Profil | Informasi organisasi |
| Sejarah | Sejarah organisasi |
| Visi & Misi | Tujuan organisasi |
| Kepengurusan | Struktur pengurus |
| Program Kerja | Program organisasi |
| Kegiatan | Agenda kegiatan |
| Detail Kegiatan | Informasi kegiatan |
| Berita | Informasi dan artikel |
| Detail Berita | Isi artikel |
| Galeri | Dokumentasi foto |
| Kontak | Informasi dan komunikasi |

Pada tahap pertama, seluruh bagian diprioritaskan untuk pengalaman website publik. Halaman yang belum diperlukan dapat disiapkan sebagai struktur navigasi dan dikembangkan bertahap.

---

# 5. HOMEPAGE REQUIREMENTS

Homepage menjadi prioritas utama pengembangan.

## 5.1 Top Bar

Elemen:
- Informasi alamat sekretariat.
- Ikon lokasi.
- Link Instagram dan media sosial lainnya.
- Tombol Login CMS sebagai placeholder pengembangan.

Ketentuan:
- Background merah.
- Teks putih.
- Tinggi relatif kecil.
- Responsif pada perangkat mobile.

## 5.2 Main Navigation

Elemen:
- Logo organisasi.
- Nama organisasi.
- Menu navigasi.
- Dropdown menu.
- Tombol CTA.

Interaksi:
- Navbar sticky ketika halaman di-scroll.
- Background navbar berubah ketika melewati hero.
- Dropdown dapat dibuka dan ditutup.
- Hamburger menu pada perangkat mobile.
- Smooth scrolling untuk navigasi section.

## 5.3 Hero Section

Hero merupakan bagian visual utama dan harus memberikan kesan pertama yang kuat.

Ketentuan:
- Menggunakan gambar desain khusus dari pemilik proyek.
- Gambar ditampilkan selebar area hero.
- Navbar berada di atas gambar.
- Menggunakan overlay apabila diperlukan agar navigasi terbaca.
- Memiliki bentuk lengkungan atau wave di bagian bawah.
- Responsif untuk desktop dan mobile.

Konten:
- Headline utama.
- Deskripsi singkat organisasi.
- Tombol Lihat Kegiatan.
- Tombol Kenali Kami.

**Catatan aset:**

Gambar hero akan disediakan dan didesain sendiri oleh pemilik proyek. Developer hanya perlu menyediakan area gambar, pengaturan ukuran, responsive positioning, dan object-fit.

## 5.4 Sambutan Ketua

Konten:
- Label sambutan.
- Foto ketua.
- Nama dan jabatan.
- Teks sambutan.
- Kutipan atau pesan utama.

Layout:
- Dua kolom pada desktop.
- Satu kolom pada mobile.
- Foto dan teks memiliki proporsi seimbang.

## 5.5 Profil Singkat

Konten:
- Deskripsi organisasi.
- Sejarah singkat.
- Tujuan organisasi.
- Tombol Selengkapnya.

## 5.6 Program dan Kegiatan

Menampilkan beberapa program utama organisasi.

Contoh:
- Sosial dan kemasyarakatan.
- Kepemudaan.
- Olahraga.
- Seni dan budaya.
- Pendidikan.
- Lingkungan.

Setiap kartu memiliki:
- Ikon atau gambar.
- Nama program.
- Deskripsi singkat.
- Link informasi lebih lanjut.

## 5.7 Agenda Kegiatan

Menampilkan kegiatan mendatang.

Informasi kartu:
- Tanggal.
- Nama kegiatan.
- Foto.
- Lokasi.
- Deskripsi.
- Tombol detail.

Pada tahap pertama, data agenda menggunakan data statis.

## 5.8 Berita dan Informasi

Menampilkan informasi terbaru organisasi.

Elemen:
- Thumbnail.
- Kategori.
- Tanggal publikasi.
- Judul.
- Ringkasan.
- Tombol baca selengkapnya.

## 5.9 Galeri Dokumentasi

Menampilkan foto kegiatan organisasi.

Fitur:
- Grid foto.
- Hover animation.
- Lightbox.
- Navigasi foto.
- Responsive image layout.

## 5.10 Statistik Organisasi

Menampilkan informasi ringkas, seperti:
- Jumlah anggota.
- Kegiatan terlaksana.
- Program kerja.
- Tahun berdirinya organisasi.

Angka menggunakan data yang telah dikonfirmasi pengurus. Hindari angka fiktif.

## 5.11 CTA Section

Bagian ajakan untuk mengenal dan berpartisipasi dalam kegiatan organisasi.

Elemen:
- Headline.
- Deskripsi.
- Tombol Hubungi Kami.
- Tombol Ikuti Media Sosial.

## 5.12 Footer

Konten:
- Logo organisasi.
- Deskripsi singkat.
- Alamat.
- Navigasi cepat.
- Media sosial.
- Kontak.
- Copyright.

---

# 6. INTERACTION & ANIMATION REQUIREMENTS

Website harus memiliki interaksi yang terasa hidup, tetapi tetap ringan.

## 6.1 Navbar
- Sticky navigation.
- Smooth scrolling.
- Active navigation state.
- Dropdown animation.
- Mobile navigation transition.

## 6.2 Scroll Animation
- Fade in.
- Fade up.
- Slide in.
- Stagger animation untuk kumpulan card.
- Reveal animation untuk gambar.

## 6.3 Hover Interaction
- Card lift.
- Image zoom.
- Button transition.
- Icon movement.
- Underline navigation animation.

## 6.4 Gallery Interaction
- Image lightbox.
- Next dan previous.
- Close melalui tombol atau Escape.

## 6.5 Performance Animation

Ketentuan:
- Gunakan transform dan opacity jika memungkinkan.
- Hindari animasi berat yang terus berjalan.
- Hindari penggunaan terlalu banyak library.
- Hormati preferensi reduced motion pengguna.
- Animasi tidak boleh menghambat navigasi.

---

# 7. RESPONSIVE DESIGN

Website harus berjalan baik pada berbagai ukuran perangkat.

| Perangkat | Target |
|---|---|
| Mobile kecil | 360px |
| Mobile | 375–480px |
| Tablet | 768px |
| Laptop | 1024–1440px |
| Desktop | 1440px ke atas |

Ketentuan:
- Navbar berubah menjadi hamburger menu.
- Grid menyesuaikan lebar layar.
- Hero memiliki pengaturan gambar khusus mobile.
- Ukuran teks responsif.
- Tidak ada horizontal overflow.
- Tombol mudah disentuh.
- Foto tidak terdistorsi.

---

# 8. PROJECT STRUCTURE

Struktur folder harus modular dan mudah dikembangkan.

Contoh struktur awal:

```text
muda-bhakti-ngabean/
│
├── index.html
│
├── pages/
│   ├── profil.html
│   ├── kegiatan.html
│   ├── berita.html
│   ├── galeri.html
│   └── kontak.html
│
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── profile/
│   │   ├── activities/
│   │   ├── news/
│   │   └── gallery/
│   │
│   ├── icons/
│   └── fonts/
│
├── css/
│   ├── main.css
│   ├── variables.css
│   ├── reset.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── animation.js
│   ├── gallery.js
│   └── utils.js
│
└── README.md
```

Catatan:
- Struktur tersebut merupakan rekomendasi, bukan keharusan membuat ulang folder yang sudah tersedia.
- File harus memiliki tanggung jawab yang jelas.
- CSS tidak boleh menumpuk dalam satu file besar.
- JavaScript dipisahkan berdasarkan fungsi.
- Hindari penggunaan inline JavaScript dan inline CSS.
- Gunakan CSS variables untuk warna, spacing, dan typography.

---

# 9. FUTURE FEATURES

Fitur berikut merupakan visi pengembangan selanjutnya dan bukan target implementasi tahap pertama.

## 9.1 Sistem Login CMS

- Login admin.
- Dashboard pengurus.
- Pengaturan hak akses.
- Manajemen konten.

## 9.2 Manajemen Berita

- Tambah berita.
- Edit berita.
- Hapus berita.
- Upload foto.
- Publish dan draft.

## 9.3 Manajemen Agenda

- Tambah agenda.
- Edit kegiatan.
- Status kegiatan.
- Dokumentasi kegiatan.

## 9.4 Sistem E-KTA

- Pendaftaran anggota.
- Verifikasi data.
- Nomor anggota otomatis.
- Kartu anggota digital.
- QR Code untuk validasi.

## 9.5 Transparansi Keuangan

- Pemasukan.
- Pengeluaran.
- Saldo.
- Riwayat transaksi.
- Laporan per periode.

## 9.6 Pojok UMKM

- Daftar UMKM warga.
- Informasi produk.
- Kategori.
- Kontak WhatsApp.

## 9.7 Aspirasi Masyarakat

- Formulir kritik dan saran.
- Pengajuan kerja sama.
- Pengaduan.
- Status tindak lanjut.

---

# 10. DATA & BACKEND STRATEGY

## Tahap pertama

Belum menggunakan database.

Data yang ditampilkan berasal dari:
- HTML statis.
- JavaScript data objects.
- Aset gambar lokal.

Tujuannya adalah menyelesaikan desain dan pengalaman pengguna terlebih dahulu.

## Tahap berikutnya

Menggunakan Supabase untuk:

- Database organisasi.
- Data anggota.
- Berita dan kegiatan.
- Dokumentasi.
- Data E-KTA.
- Data transaksi.

Supabase Storage digunakan untuk menyimpan gambar dan dokumen.

Supabase Authentication digunakan untuk autentikasi admin.

Data sensitif seperti NIK dan foto anggota wajib dilindungi melalui pengaturan akses yang benar.

---

# 11. NON-FUNCTIONAL REQUIREMENTS

## 11.1 Performance
- Loading website cepat.
- Optimasi gambar menggunakan WebP.
- Lazy loading untuk gambar di bawah viewport.
- Minimalkan JavaScript.
- Hindari library berlebihan.

## 11.2 Accessibility
- HTML semantic.
- Alt text pada gambar.
- Kontras warna yang baik.
- Navigasi keyboard.
- Label yang jelas untuk elemen interaktif.

## 11.3 SEO
- Title setiap halaman.
- Meta description.
- Open Graph.
- Semantic heading.
- URL yang mudah dipahami.
- Sitemap ketika website berkembang.

## 11.4 Security
Pada tahap statis:
- Validasi input jika ada formulir.
- Jangan menyimpan informasi rahasia di frontend.
- Jangan menganggap validasi JavaScript sebagai pengamanan backend.

Pada tahap backend:
- HTTPS.
- Authentication.
- Authorization.
- Row Level Security Supabase.
- Validasi server-side.
- Proteksi data pribadi.

---

# 12. DEVELOPMENT ROADMAP

## PHASE 1 — FOUNDATION & PUBLIC WEBSITE

**Teknologi: HTML, CSS, JavaScript**

Target:
- Struktur halaman.
- Design system.
- Navbar.
- Hero section.
- Sambutan ketua.
- Profil singkat.
- Program kegiatan.
- Agenda.
- Berita.
- Galeri.
- CTA.
- Footer.
- Animasi.
- Responsive design.

Output: Website publik yang sudah dapat digunakan dan ditampilkan kepada masyarakat.

## PHASE 2 — FRONTEND MODERNIZATION

**Teknologi: React.js**

Target:
- Konversi layout menjadi komponen.
- Reusable components.
- Component-based architecture.
- State management.
- Pengelolaan data lebih terstruktur.

Output: Frontend yang lebih mudah dikembangkan.

## PHASE 3 — FRAMEWORK & BACKEND

**Teknologi: Next.js + Supabase**

Target:
- Migrasi ke Next.js.
- Integrasi database.
- Authentication.
- Storage.
- Pengelolaan data dinamis.

Output: Website dengan sistem backend.

## PHASE 4 — ORGANIZATION MANAGEMENT SYSTEM

Target:
- Dashboard CMS.
- Manajemen berita.
- Manajemen agenda.
- Manajemen anggota.
- E-KTA.
- Transparansi kas.
- Aspirasi masyarakat.

Output: Ekosistem digital organisasi yang lebih lengkap.

---

# 13. ACCEPTANCE CRITERIA

Website tahap pertama dinyatakan selesai apabila:

- [ ] Identitas visual sesuai brand Muda Bhakti Ngabean.
- [ ] Warna konsisten dengan palet yang ditentukan.
- [ ] Navbar berjalan dengan baik.
- [ ] Hero dapat menampilkan gambar desain khusus.
- [ ] Semua section homepage tersedia.
- [ ] Navigasi berfungsi.
- [ ] Animasi berjalan dengan lancar.
- [ ] Galeri dapat dibuka melalui lightbox.
- [ ] Responsive di mobile, tablet, dan desktop.
- [ ] Tidak ada horizontal overflow.
- [ ] Tidak ada error JavaScript yang mengganggu.
- [ ] Gambar sudah dioptimasi.
- [ ] Struktur kode modular.
- [ ] Website dapat dijalankan tanpa backend.

---

# 14. DEVELOPMENT RULES FOR AI CODING ASSISTANT

Ketika mengerjakan proyek ini, AI coding assistant wajib mengikuti ketentuan berikut:

1. Gunakan HTML, CSS, dan Vanilla JavaScript pada tahap pertama.
2. Jangan menggunakan React atau Next.js sebelum diminta.
3. Jangan membuat backend atau database pada tahap pertama.
4. Gunakan struktur folder yang sudah tersedia.
5. Jangan mengubah struktur proyek secara sembarangan.
6. Pertahankan konsistensi desain dan warna.
7. Jangan membuat desain generik seperti template website AI.
8. Gunakan animasi yang menarik tetapi tetap ringan.
9. Pastikan seluruh halaman responsif.
10. Gunakan komponen visual yang konsisten.
11. Hindari kode yang duplikatif.
12. Jangan menghapus fitur yang sudah berjalan tanpa alasan.
13. Jangan membuat data organisasi fiktif seolah-olah data asli.
14. Gunakan placeholder apabila informasi belum tersedia.
15. Setiap perubahan harus memperhatikan kompatibilitas dengan pengembangan React di masa depan.

---

# 15. FINAL PROJECT DIRECTION

Muda Bhakti Ngabean akan dikembangkan sebagai website komunitas pemuda yang modern, informatif, interaktif, dan memiliki identitas visual yang kuat.

Pengembangan tidak langsung diarahkan pada sistem yang kompleks.

Prioritas utama adalah membangun website publik dengan HTML, CSS, dan JavaScript yang memiliki kualitas desain baik, struktur kode rapi, performa ringan, dan responsivitas optimal.

Setelah fondasi frontend selesai, proyek akan berkembang menuju React, Next.js, dan Supabase tanpa harus mengulang seluruh perencanaan produk.

**PRIORITAS UTAMA: BUILD A BEAUTIFUL, FAST, RESPONSIVE, AND MAINTAINABLE PUBLIC WEBSITE FIRST.**