# MUDA BHAKTI NGABEAN

**Website Resmi Karang Taruna Muda Bhakti Ngabean**

<p align="center">
  <strong>Muda dalam karya, tulus dalam bhakti, dari Ngabean untuk masa depan.</strong>
</p>

<p align="center">
  Website organisasi, pusat informasi masyarakat, dokumentasi kegiatan, dan fondasi pengembangan sistem digital Karang Taruna Muda Bhakti Ngabean.
</p>

---

## Informasi Proyek

| Informasi | Keterangan |
|---|---|
| Nama proyek | Muda Bhakti Ngabean |
| Jenis | Website organisasi dan komunitas |
| Organisasi | Karang Taruna Muda Bhakti Ngabean |
| Lokasi | Padukuhan Ngabean, Kalurahan Banyurejo, Kapanewon Tempel, Kabupaten Sleman, DIY |
| Bahasa | Indonesia |
| Versi dokumentasi | 2.1 |
| Tanggal pembaruan | 29 Desember 2026 |
| Status | Tahap 1 — Website publik tayang |
| Website | https://mudabhaktingabean.fahryakbar.my.id/ |

---

# 1. Ringkasan Proyek

Muda Bhakti Ngabean merupakan website resmi Karang Taruna Muda Bhakti Ngabean yang dikembangkan sebagai pusat informasi, pengenalan organisasi, dokumentasi kegiatan, dan komunikasi dengan masyarakat.

Website ini menjadi representasi digital organisasi sekaligus fondasi untuk pengembangan sistem digital organisasi pada masa mendatang.

Pengembangan dilakukan secara bertahap. Tahap awal berfokus pada website publik yang informatif, responsif, mudah diakses, dan memiliki identitas visual yang kuat.

Pada tahap berikutnya, website direncanakan berkembang menjadi platform yang dilengkapi database, sistem pengelolaan konten, dan dashboard administrator.

## Slogan dan visi

> Muda dalam karya, tulus dalam bhakti, dari Ngabean untuk masa depan.

## Tujuan

1. Memperkenalkan Karang Taruna Muda Bhakti Ngabean kepada masyarakat.
2. Menampilkan profil, visi, misi, program, dan kegiatan organisasi.
3. Menjadi arsip dokumentasi foto dan video kegiatan.
4. Menyediakan jalur komunikasi resmi dengan masyarakat.
5. Menjadi fondasi pengembangan sistem digital organisasi.

## Pengguna

- Masyarakat dan warga Padukuhan Ngabean.
- Pemuda dan calon anggota.
- Anggota Karang Taruna.
- Pengurus organisasi.
- Mitra dan pihak terkait.

---

# 2. Arah Pengembangan

Proyek dikembangkan dengan pendekatan **gradual development** atau pengembangan bertahap.

Prioritas utama adalah menyempurnakan website publik sebelum mengembangkan sistem administrasi dan fitur internal organisasi.

### Prinsip pengembangan

- Mengutamakan pengalaman pengguna desktop dan mobile.
- Mempertahankan identitas visual dan karakter desain organisasi.
- Menggunakan struktur kode yang modular dan mudah dikembangkan.
- Menghindari kompleksitas teknologi yang belum diperlukan.
- Memastikan keamanan data dan hak akses sejak tahap backend.
- Tidak mengarang informasi, dokumentasi, maupun data organisasi.
- Menjaga website tetap dapat diakses selama proses pengembangan dan migrasi.

### Gambaran perkembangan

| Tahap | Fokus | Status |
|---|---|---|
| Tahap 1 | Website publik statis | Tayang |
| Tahap 2 | Penyempurnaan dan migrasi frontend | Direncanakan |
| Tahap 3 | Database dan backend | Direncanakan |
| Tahap 4 | Admin Dashboard / CMS | Direncanakan |
| Tahap 5 | Pengembangan sistem internal organisasi | Jangka panjang |

---

# 3. Teknologi

## 3.1 Stack Saat Ini — Tahap 1

Website saat ini menggunakan teknologi frontend sederhana tanpa backend dan database.

| Teknologi | Fungsi |
|---|---|
| HTML5 | Struktur halaman website |
| CSS3 | Styling, layout, dan responsive design |
| Vanilla JavaScript | Interaksi dan fungsionalitas website |
| WebP | Optimasi aset gambar |
| Netlify | Hosting dan deployment |
| Custom Domain | Alamat website resmi |

Website saat ini bersifat statis. Konten yang ingin diperbarui masih memerlukan perubahan pada file proyek.

Belum terdapat sistem login, database, CMS, maupun backend.

## 3.2 Target Stack — Pengembangan Berikutnya

Teknologi berikut direncanakan untuk pengembangan jangka panjang.

| Bagian | Teknologi | Fungsi |
|---|---|---|
| Frontend | Next.js | Framework aplikasi web |
| Bahasa | TypeScript | Type safety dan struktur kode |
| Styling | Tailwind CSS | Sistem styling |
| UI | Custom Components | Komponen antarmuka reusable |
| Backend | Supabase | Backend terkelola |
| Database | PostgreSQL | Penyimpanan data |
| Authentication | Supabase Auth | Autentikasi administrator |
| Storage | Supabase Storage | Penyimpanan media |
| Security | Row Level Security | Pengaturan hak akses data |
| Version Control | Git dan GitHub | Pengelolaan versi kode |
| Deployment | Netlify atau Vercel | Hosting dan deployment |

**Catatan:** Next.js menggunakan React sebagai fondasi. Karena itu, proyek tidak perlu melalui migrasi React terpisah sebelum Next.js. Migrasi dilakukan langsung ke Next.js ketika Tahap 2 dimulai.

Pemilihan layanan deployment akhir akan disesuaikan dengan kebutuhan Next.js, fitur server, dan integrasi backend.

---

# 4. Identitas Visual dan Design System

## 4.1 Konsep Desain

Konsep utama website adalah **Illustrated Community**.

Karakter desain yang ingin dibangun:

- Hangat dan ramah.
- Modern dan profesional.
- Memiliki karakter visual komunitas.
- Menggunakan ilustrasi dan dokumentasi autentik.
- Memiliki komposisi editorial yang menarik.
- Tidak terlihat seperti template website organisasi generik.

Desain harus mencerminkan semangat pemuda, kebersamaan, kreativitas, dan kehidupan masyarakat Ngabean.

## 4.2 Palet Warna

| Nama | Kode | Penggunaan |
|---|---|---|
| Primary Red | `#C63D2F` | Identitas utama dan aksen |
| Secondary Orange | `#E25E3E` | Aksen dan elemen interaktif |
| Warm Orange | `#FF9B50` | Dekorasi dan highlight |
| Golden Yellow | `#FFBB5C` | Aksen ilustrasi |
| White | `#FFFFFF` | Permukaan dan kontras |
| Warm Neutral | Sesuai design system | Background dan elemen pendukung |

Warna biru dan hijau tidak digunakan sebagai warna utama antarmuka.

Warna asli foto, ilustrasi, dan video tidak boleh diubah hanya untuk menyesuaikan palet antarmuka.

## 4.3 Tipografi

Font utama: **Plus Jakarta Sans**.

Penggunaan tipografi harus memperhatikan:
- Hierarki heading yang jelas.
- Keterbacaan pada layar kecil.
- Ukuran teks yang proporsional.
- Konsistensi antara halaman dan komponen.

## 4.4 Prinsip Visual

- Mengutamakan komposisi dan hierarki informasi.
- Menghindari penggunaan card secara berlebihan.
- Tidak memenuhi ruang kosong dengan dekorasi yang tidak diperlukan.
- Menghindari gradient dan glassmorphism berlebihan.
- Mengutamakan foto kegiatan asli.
- Menjaga konsistensi radius, spacing, warna, dan tipografi.
- Memastikan identitas visual tetap konsisten dalam Light Mode dan Dark Mode perangkat.

## 4.5 Hero

Hero menggunakan ilustrasi panorama yang menggambarkan:
- Pemuda dan aktivitas komunitas.
- Kegiatan masyarakat.
- Lingkungan pedesaan.
- Tugu Yogyakarta sebagai elemen identitas daerah.

Ilustrasi hero tidak boleh memiliki teks yang tertanam di dalam gambar. Teks utama website ditampilkan melalui elemen HTML agar responsif dan mudah diakses.

---

# 5. Struktur Website

## 5.1 Beranda

Beranda merupakan halaman utama yang memperkenalkan organisasi dan menampilkan informasi penting.

| Bagian | Konten |
|---|---|
| Top Bar | Lokasi dengan tautan Google Maps dan penanda "Login CMS menyusul" |
| Navbar | Beranda, Profil, Kegiatan, Berita, Video, Galeri, Kontak, dan Hubungi WhatsApp |
| Hero | Ilustrasi pemuda, kegiatan warga, dan Tugu Yogyakarta |
| Sambutan Ketua | Foto, sambutan, dan nama ketua Hafiz Fajar |
| Profil Organisasi | Deskripsi, nilai, dan tiga bidang aktivitas |
| Visi dan Misi | Satu visi dan empat misi |
| Program | Enam bidang program |
| Agenda Rutin | Agenda yang telah terverifikasi |
| Berita | Sorotan dokumentasi kegiatan |
| Video | Aftermovie HUT RI 2026 |
| Galeri Sorotan | Cuplikan dokumentasi dengan lightbox |
| CTA | Tautan WhatsApp dan Instagram |
| Footer | Identitas organisasi, navigasi, kontak, dan lokasi |

## 5.2 Halaman Galeri

Lokasi halaman: `pages/galeri`

Konten:
- Arsip 45 foto dokumentasi.
- Dokumentasi kegiatan tahun 2024–2026.
- Satu video aftermovie.
- Filter berdasarkan tahun.
- Filter berdasarkan kategori.
- Lightbox untuk melihat foto.
- Tampilan responsif untuk desktop dan mobile.

Jumlah media merupakan data awal dokumentasi dan perlu diperbarui apabila arsip bertambah.

---

# 6. Konten Resmi Organisasi

## 6.1 Identitas

Nama organisasi: Karang Taruna Muda Bhakti Ngabean.

Ketua: Hafiz Fajar.

Lokasi: Padukuhan Ngabean, Kalurahan Banyurejo, Kapanewon Tempel, Kabupaten Sleman, Daerah Istimewa Yogyakarta.

## 6.2 Visi

> Muda dalam karya, tulus dalam bhakti, dari Ngabean untuk masa depan.

## 6.3 Misi

1. **Kompak dalam Gerak:** Menjaga kerukunan pemuda dan keharmonisan masyarakat.
2. **Peduli dalam Aksi:** Tanggap terhadap sosial dan kelestarian lingkungan.
3. **Inovasi dalam Karya:** Mengasah kreativitas dalam dunia digital, teknologi, seni, dan budaya.
4. **Mandiri dalam Ekonomi:** Mengembangkan potensi desa menjadi peluang usaha masa depan.

Teks visi dan misi merupakan konten resmi. Perubahan hanya boleh dilakukan berdasarkan persetujuan pengurus.

## 6.4 Bidang Program

1. Sosial dan Kemasyarakatan.
2. Kepemudaan.
3. Keagamaan.
4. Olahraga dan Kebersamaan.
5. Kreativitas dan Dokumentasi.
6. Lingkungan dan Gotong Royong.

## 6.5 Agenda Rutin

Pengumpulan dan pemilahan sampah setiap pekan kedua.

Agenda hanya ditampilkan sebagai kegiatan rutin yang telah dikonfirmasi. Jangan menambahkan tanggal, jam, atau lokasi spesifik tanpa informasi yang valid.

## 6.6 Kontak Resmi

| Platform | Informasi |
|---|---|
| WhatsApp | 0882008012345 |
| Email | mudabhaktingabean@gmail.com |
| Instagram | @ngabean_city |
| TikTok | @mudabhaktingabean |

WhatsApp masih perlu dikonfirmasi kembali oleh pengurus sebelum dianggap sebagai kontak resmi final.

Tautan:
- Instagram: https://www.instagram.com/ngabean_city?cnvx=bzNqYnZhNDFtemoy
- TikTok: https://www.tiktok.com/@mudabhaktingabean?is_from_webapp=1&sender_device=pc
- Email: mailto:mudabhaktingabean@gmail.com
- Google Maps: https://maps.app.goo.gl/EGn9qxYMfzz1mheM9

---

# 7. Dokumentasi Kegiatan

Website menggunakan dokumentasi kegiatan sebagai sumber utama konten berita, galeri, dan video.

### Tahun 2024
- Dokumentasi kegiatan 17 Agustus.
- Dua foto grup yang tersedia.

### Tahun 2025
- Bukber.
- Takbiran.
- Kegiatan 17 Agustus.

### Tahun 2026

**HUT RI 2026**
- Foto bersama.
- Pertunjukan panggung.
- Upacara.
- Jalan sehat.
- Senam bersama.
- Perlombaan.
- Pemeriksaan kesehatan.

Seluruh aktivitas tersebut merupakan bagian dari satu rangkaian perayaan HUT RI, bukan tujuh acara yang berdiri sendiri.

**Ramadan dan Bukber**
- Dokumentasi kegiatan Ramadan.
- Bukber internal anggota Karang Taruna.

**Takbiran**
- Dokumentasi kegiatan malam menjelang Idulfitri.

**Kerja Bakti**
- Pengumpulan sampah dan kegiatan kebersihan lingkungan.
- Dilaksanakan secara rutin setiap pekan kedua setiap bulan.

**Piknik**
- Kegiatan rekreasi anggota setelah perayaan 17 Agustus.

**Serba-serbi**
- Sesi foto kartu tanda anggota.
- Dokumentasi proses produksi aftermovie.
- Foto pendukung produksi video.

### Aturan penggunaan dokumentasi

- Tidak mengklaim bahwa seluruh kegiatan masyarakat diselenggarakan sendiri oleh Karang Taruna.
- Gunakan istilah seperti "berpartisipasi", "bersama masyarakat", dan "terlibat dalam rangkaian kegiatan kemasyarakatan" sesuai konteks.
- Tidak membuat tanggal, statistik, atau keterangan foto yang tidak diketahui.
- Foto dan video harus memiliki izin penggunaan yang sesuai.
- Berikan perhatian khusus pada privasi anak di bawah umur.
- Jangan menampilkan data pribadi yang tidak diperlukan.

---

# 8. Kebutuhan Fungsional

## 8.1 Website Publik

- Menampilkan informasi organisasi.
- Menampilkan visi dan misi.
- Menampilkan program dan kegiatan.
- Menampilkan berita dan dokumentasi.
- Menampilkan galeri foto.
- Memutar video aftermovie.
- Menyediakan navigasi ant halaman.
- Menyediakan tautan komunikasi resmi.
- Menampilkan informasi lokasi organisasi.

## 8.2 Interaksi Website

- Navbar desktop.
- Menu navigasi mobile.
- Dropdown navigasi.
- Lightbox foto.
- Filter galeri berdasarkan tahun dan kategori.
- Video player.
- Tautan WhatsApp, email, media sosial, dan Google Maps.

## 8.3 CMS — Rencana Masa Depan

Pada tahap selanjutnya, website akan memiliki CMS yang hanya dapat diakses administrator terotorisasi.

Fitur yang direncanakan:
- Login administrator.
- Dashboard ringkasan.
- Pengelolaan berita.
- Pengelolaan agenda.
- Pengelolaan program.
- Pengelolaan galeri.
- Upload dan pengelolaan media.
- Pengaturan profil organisasi.
- Pengelolaan informasi website.

Tidak ada registrasi administrator secara publik.

---

# 9. Kebutuhan Non-Fungsional

## 9.1 Responsive Design

Website wajib diuji pada ukuran viewport berikut:

| Perangkat | Lebar |
|---|---:|
| Mobile kecil | 360px |
| Mobile | 375px |
| Mobile besar | 430px |
| Tablet | 768px |
| Laptop kecil | 1024px |
| Desktop | 1366px |
| Desktop besar | 1440px |

Kriteria:
- Tidak ada horizontal overflow.
- Seluruh section tampil proporsional.
- Navigasi nyaman digunakan.
- Teks mudah dibaca.
- Gambar tidak terpotong secara tidak sengaja.
- Tombol memiliki area interaksi yang memadai.
- Layout tidak sekadar mengecilkan tampilan desktop.

Mobile harus diperlakukan sebagai pengalaman desain tersendiri.

## 9.2 Konsistensi Warna dan Dark Mode

Website harus mempertahankan identitas visual dalam berbagai pengaturan perangkat.

- Warna brand tidak berubah ketika perangkat menggunakan Dark Mode.
- Browser tidak boleh melakukan automatic darkening yang merusak desain.
- Background, teks, tombol, ilustrasi, dan logo tetap sesuai desain asli.
- Penggunaan `color-scheme: light` dapat diterapkan apabila diperlukan.
- Pengujian dilakukan pada browser mobile dan desktop.

## 9.3 Performa

- Menggunakan gambar WebP.
- Menggunakan thumbnail untuk galeri.
- Menerapkan lazy loading pada media yang sesuai.
- Video tidak boleh diunduh penuh sebelum diputar.
- Mengoptimalkan ukuran aset.
- Menghindari JavaScript yang tidak diperlukan.
- Memperhatikan Core Web Vitals.

## 9.4 Aksesibilitas

- Menggunakan semantic HTML.
- Seluruh gambar informatif memiliki alt text.
- Navigasi dapat digunakan dengan keyboard.
- Kontras teks memadai.
- Ukuran teks label minimal 13px.
- Interaksi memiliki fokus yang terlihat.
- Mendukung `prefers-reduced-motion`.
- Tidak mengandalkan warna sebagai satu-satunya indikator informasi.

## 9.5 SEO

Setiap halaman perlu memiliki:
- Title.
- Meta description.
- Open Graph title.
- Open Graph description.
- Open Graph image menggunakan URL absolut.
- URL halaman yang konsisten.
- Struktur heading yang benar.
- Metadata yang relevan dengan isi halaman.

## 9.6 Privasi dan Keamanan

- Foto dan video ditampilkan dengan persetujuan yang sesuai.
- Data pribadi tidak ditampilkan tanpa kebutuhan dan izin.
- Data anggota dilindungi apabila sistem internal dikembangkan.
- Sistem autentikasi dan otorisasi wajib diuji.
- Semua operasi sensitif dilakukan melalui mekanisme server yang aman.

---

# 10. Arsitektur Sistem Target

Pengembangan jangka panjang menggunakan pemisahan antara website publik dan dashboard administrator.

```text
                    PENGGUNA
                        |
           +------------+------------+
           |                         |
           v                         v
    WEBSITE PUBLIK             ADMIN DASHBOARD
    Tanpa login                Login administrator
           |                         |
           |                         |
           +------------+------------+
                        |
                        v
                NEXT.JS APPLICATION
                        |
                SERVER / DATA ACCESS
                        |
                        v
                    SUPABASE
           +------------+------------+
           |            |            |
           v            v            v
       PostgreSQL    Auth         Storage
       Database    Admin Login    Media
```

### Website Publik

Dapat diakses masyarakat tanpa login.

Konten:
- Profil organisasi.
- Program.
- Berita.
- Agenda.
- Galeri.
- Dokumentasi video.

### Admin Dashboard

Hanya dapat diakses oleh administrator yang telah diberikan hak akses.

Administrator dapat:
- Membuat dan memperbarui berita.
- Mengelola agenda.
- Mengelola program.
- Mengelola galeri.
- Mengunggah dokumentasi.
- Memperbarui informasi website.

### Backend

Supabase digunakan sebagai layanan backend terkelola.

Komponen:
- PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Row Level Security.

---

# 11. Rancangan Database

Database dikembangkan ketika memasuki tahap backend.

Rancangan awal tabel:

| Tabel | Fungsi |
|---|---|
| organization_profile | Profil, visi, misi, ketua, dan identitas |
| programs | Data program organisasi |
| events | Agenda dan kegiatan |
| news | Berita dan artikel |
| galleries | Album dokumentasi |
| gallery_media | Foto dan media dalam album |
| site_settings | Pengaturan konten dan informasi website |
| admin_profiles | Profil administrator dan pemetaan hak akses |

### Hubungan data utama

```text
galleries
    |
    | 1:N
    v
gallery_media

news
    |
    +---- author / admin reference

events
    |
    +---- related news (optional)

programs
    |
    +---- related events (optional)
```

### Ketentuan database

- Menggunakan PostgreSQL.
- Memiliki primary key dan foreign key yang sesuai.
- Memiliki timestamp untuk pencatatan perubahan.
- Memiliki status publikasi, misalnya draft dan published.
- Memiliki validasi data.
- Menghindari duplikasi informasi.
- Menyediakan migration untuk perubahan skema database.
- Konten publik hanya dapat dibaca sesuai status publikasinya.

Struktur database dapat berkembang berdasarkan kebutuhan nyata ketika implementasi dimulai.

---

# 12. Autentikasi dan Hak Akses

Pengelolaan konten hanya diperuntukkan bagi administrator.

### Kebijakan akses

| Pengguna | Website Publik | Admin Dashboard |
|---|---|---|
| Pengunjung | Akses | Tidak |
| Anggota | Akses | Tidak secara otomatis |
| Pengurus | Akses | Tidak secara otomatis |
| Administrator | Akses | Ya |

Hak administrator diberikan secara eksplisit. Status sebagai anggota atau pengurus tidak otomatis memberikan hak administratif.

### Ketentuan keamanan

1. Tidak menyediakan registrasi admin secara publik.
2. Administrator dibuat atau diundang melalui mekanisme yang dikendalikan.
3. Semua tabel yang menyimpan data harus dilindungi RLS.
4. Pengunjung hanya boleh membaca konten yang memang dipublikasikan.
5. Perubahan data hanya dapat dilakukan oleh admin terotorisasi.
6. Validasi dilakukan di server, bukan hanya melalui frontend.
7. Service role key tidak boleh diekspos ke browser.
8. Kebijakan Storage harus membatasi upload, penghapusan, dan akses file sesuai kebutuhan.
9. Hak akses harus tetap diperiksa di server meskipun halaman dashboard telah dilindungi.

---

# 13. Rancangan Struktur Folder Target

Struktur berikut merupakan acuan ketika migrasi Next.js dilakukan. Bukan struktur yang harus diterapkan pada proyek statis Tahap 1.

```text
muda-bhakti-ngabean/
│
├── public/
│   ├── images/
│   ├── videos/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── profil/
│   │   │   ├── program/
│   │   │   ├── berita/
│   │   │   ├── agenda/
│   │   │   └── galeri/
│   │   │
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   └── dashboard/
│   │   │
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── admin/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── utils/
│   │   └── validations/
│   │
│   ├── services/
│   ├── types/
│   └── hooks/
│
├── supabase/
│   ├── migrations/
│   └── seed.sql
│
├── .env.local
├── package.json
└── tsconfig.json
```

Prinsip:
- Halaman dipisahkan berdasarkan fungsi.
- Komponen UI dapat digunakan ulang.
- Logika akses data dipisahkan dari tampilan.
- Tipe data didefinisikan secara konsisten.
- Kode autentikasi dan konfigurasi backend ditempatkan pada bagian yang sesuai.
- Rahasia aplikasi disimpan dalam environment variables.

---

# 14. Roadmap Pengembangan

## Tahap 1 — Website Publik Statis

**Status: TAYANG**

Teknologi:
- HTML5.
- CSS3.
- Vanilla JavaScript.
- Netlify.
- Custom Domain.

Cakupan:
- Beranda.
- Profil organisasi.
- Visi dan misi.
- Program.
- Agenda.
- Berita.
- Video.
- Galeri.
- Kontak.

Target:
Website publik yang informatif, responsif, dan dapat diakses masyarakat.

## Tahap 2 — Audit, Penyempurnaan, dan Migrasi Frontend

**Status: DIRencanakan**

Cakupan:

1. Audit seluruh file dan struktur proyek.
2. Audit tampilan desktop dan mobile.
3. Perbaikan responsive design.
4. Penyempurnaan Dark Mode compatibility.
5. Audit aksesibilitas dan SEO.
6. Optimasi aset gambar dan video.
7. Persiapan Git dan GitHub.
8. Migrasi frontend ke Next.js + TypeScript.
9. Implementasi Tailwind CSS.
10. Pembangunan ulang komponen secara modular.
11. Pengujian kesesuaian tampilan dengan versi yang telah disetujui.

Target:
Frontend modern dan terstruktur tanpa menghilangkan identitas visual yang telah dibangun.

**Strategi migrasi:** proyek lama tetap disimpan sebagai versi stabil. Proyek baru dikembangkan dan diuji secara terpisah sebelum menggantikan website produksi.

## Tahap 3 — Backend dan Database

**Status: DIRencanakan**

Teknologi:
- Supabase.
- PostgreSQL.
- Supabase Auth.
- Supabase Storage.

Cakupan:
1. Membuat proyek Supabase.
2. Merancang database.
3. Membuat tabel dan relasi.
4. Membuat migration.
5. Mengonfigurasi Storage.
6. Menerapkan RLS.
7. Menghubungkan frontend dengan database.
8. Memindahkan konten statis ke database.
9. Menguji pembacaan dan pengelolaan data.

Target:
Website mulai menggunakan data dinamis.

## Tahap 4 — Admin Dashboard dan CMS

**Status: DIRencanakan**

Cakupan:

- Login administrator.
- Dashboard ringkasan.
- Manajemen berita.
- Manajemen agenda.
- Manajemen program.
- Manajemen galeri.
- Upload media.
- Pengaturan profil organisasi.
- Pengelolaan status publikasi.
- Validasi data dan hak akses.

Target:
Pengurus yang ditunjuk dapat mengelola konten website tanpa mengedit source code.

## Tahap 5 — Sistem Digital Internal Organisasi

**Status: Rencana Jangka Panjang**

Fitur potensial:

- Manajemen data anggota.
- Data kepengurusan.
- E-KTA.
- Transparansi kas.
- Pojok UMKM.
- Aspirasi warga.
- Administrasi organisasi.
- Absensi kegiatan.
- Arsip dokumen organisasi.

Fitur ini tidak termasuk dalam ruang lingkup Tahap 1–4 dan hanya dikembangkan setelah kebutuhan, alur kerja, serta kebijakan pengelolaan datanya disepakati.

Data sensitif seperti NIK, foto anggota, dan informasi pribadi wajib memiliki perlindungan tambahan, validasi server, pembatasan hak akses, dan kebijakan privasi yang jelas.

---

# 15. Strategi Deployment dan Migrasi

Website saat ini sudah menggunakan Netlify dan custom domain:

https://mudabhaktingabean.fahryakbar.my.id/

Ketika migrasi dilakukan:

1. Backup source code versi produksi.
2. Simpan versi stabil proyek HTML/CSS/JavaScript.
3. Buat repository GitHub.
4. Kembangkan frontend Next.js secara terpisah.
5. Lakukan pengujian lokal dan staging.
6. Pastikan seluruh halaman dan fitur berjalan.
7. Konfigurasikan environment variables.
8. Siapkan deployment production.
9. Arahkan custom domain ke deployment baru setelah pengujian berhasil.
10. Pertahankan kemampuan rollback ke versi sebelumnya.

Tidak boleh ada perubahan DNS atau deployment produksi tanpa memastikan konfigurasi tujuan sudah benar.

---

# 16. Backlog Penyempurnaan Tahap 1

Daftar berikut berasal dari evaluasi sebelum deployment dan wajib diperiksa ulang pada website yang sudah tayang.

- [ ] Footer: rapikan kontak dan hilangkan lingkaran putih di belakang logo.
- [ ] Visi dan misi: kurangi ruang kosong dan perbesar teks misi.
- [ ] Foto ketua: rapikan latar dan bingkai.
- [ ] Hero: pastikan tidak tampak pucat ketika dimuat.
- [ ] Profil, berita, dan agenda: seimbangkan kolom.
- [ ] Audit desain mobile secara menyeluruh.
- [ ] Pastikan Dark Mode tidak mengubah warna brand.
- [ ] Uji Chrome, Safari, dan Firefox.
- [ ] Uji tampilan pada berbagai ukuran perangkat.
- [ ] Pastikan seluruh tautan berfungsi.
- [ ] Pastikan WhatsApp dan kontak telah dikonfirmasi pengurus.

Backlog ini tidak berarti seluruh masalah masih terjadi. Setiap item harus diverifikasi pada versi produksi sebelum diperbaiki.

---

# 17. Kriteria Selesai

## Tahap 1 — Website Publik

- [ ] Semua section tampil dengan baik.
- [ ] Semua tautan berfungsi.
- [ ] Menu mobile berjalan.
- [ ] Lightbox berjalan.
- [ ] Filter galeri berjalan.
- [ ] Video player berjalan.
- [ ] Tidak ada gambar rusak.
- [ ] Tidak ada error JavaScript.
- [ ] Tidak ada horizontal overflow.
- [ ] Tampilan konsisten pada Light Mode dan Dark Mode perangkat.
- [ ] Lolos pengujian responsive.
- [ ] Memenuhi aksesibilitas dasar.
- [ ] Konten dan kontak disetujui pengurus.

## Tahap 2 — Frontend Baru

- [ ] Struktur Next.js modular.
- [ ] TypeScript berjalan dengan baik.
- [ ] Komponen reusable.
- [ ] Tampilan sesuai desain yang disetujui.
- [ ] Seluruh halaman berfungsi.
- [ ] Responsive dan aksesibilitas diuji.
- [ ] SEO dasar tersedia.
- [ ] Deployment production berhasil.

## Tahap 3 — Backend

- [ ] Database terbentuk.
- [ ] Relasi tabel benar.
- [ ] Migration tersedia.
- [ ] Storage berfungsi.
- [ ] RLS aktif dan teruji.
- [ ] Konten dinamis berjalan.
- [ ] Tidak ada secret yang terekspos.

## Tahap 4 — CMS

- [ ] Login administrator berjalan.
- [ ] Dashboard terlindungi.
- [ ] CRUD berita berjalan.
- [ ] CRUD agenda berjalan.
- [ ] CRUD program berjalan.
- [ ] Pengelolaan galeri berjalan.
- [ ] Upload media berjalan.
- [ ] Hak akses administrator diuji.

---

# 18. Aturan Pengembangan untuk Developer dan AI Coding Agent

Semua pihak yang berkontribusi pada proyek wajib mengikuti ketentuan berikut.

### 18.1 Sebelum Mengubah Kode

- Periksa struktur proyek terlebih dahulu.
- Baca dokumentasi README.
- Pahami implementasi yang sudah ada.
- Periksa komponen dan aset yang dapat digunakan ulang.
- Jangan mengasumsikan nama file, path, atau struktur yang belum diperiksa.

### 18.2 Saat Mengembangkan

- Jangan melakukan redesign total tanpa persetujuan.
- Pertahankan identitas visual Illustrated Community.
- Jangan mengganti konten resmi tanpa persetujuan.
- Hindari duplikasi CSS dan JavaScript.
- Gunakan komponen reusable jika diperlukan.
- Jangan menambahkan library hanya untuk fungsi sederhana.
- Jangan menghapus fitur yang sudah berjalan.
- Jangan membuat data, statistik, atau informasi organisasi fiktif.
- Utamakan kualitas desain mobile, bukan hanya desktop.
- Jangan melakukan migrasi framework tanpa persetujuan dan rencana.

### 18.3 Setelah Mengembangkan

- Periksa seluruh halaman yang terdampak.
- Uji responsive.
- Uji interaksi.
- Periksa console browser.
- Periksa gambar dan tautan.
- Periksa aksesibilitas dasar.
- Laporkan file yang berubah.
- Laporkan fitur yang diperbaiki.
- Jelaskan hal yang masih memerlukan konfirmasi atau pengujian.

### 18.4 Prinsip Utama

**Jangan merusak sesuatu yang sudah berfungsi demi menambahkan sesuatu yang baru.**

Setiap pengembangan harus dilakukan secara terukur, terdokumentasi, dan dapat diuji.

---

# 19. Catatan dan Keputusan Proyek

Dokumen ini menjadi acuan utama pengembangan Muda Bhakti Ngabean.

Keputusan teknis dapat diperbarui berdasarkan kebutuhan proyek, tetapi perubahan harus tetap menjaga tujuan, identitas visual, keamanan, dan kualitas website.

Prioritas pengembangan saat ini:

1. Menyelesaikan evaluasi website publik yang sudah tayang.
2. Memastikan pengalaman mobile benar-benar baik.
3. Menyusun dan mengamankan source code melalui Git.
4. Menyiapkan migrasi ke Next.js.
5. Mengembangkan database dan CMS setelah frontend stabil.

**Target akhir:** Muda Bhakti Ngabean memiliki platform digital organisasi yang profesional, mudah dikelola, aman, dan dapat berkembang sesuai kebutuhan pemuda serta masyarakat Ngabean.

---

<p align="center">
  <strong>MUDA BHAKTI NGABEAN</strong><br/>
  <em>Muda dalam karya, tulus dalam bhakti, dari Ngabean untuk masa depan.</em>
</p>