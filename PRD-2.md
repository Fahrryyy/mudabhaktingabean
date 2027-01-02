# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# MUDA BHAKTI NGABEAN
## DEVELOPMENT PHASE 2 — WEBSITE MODERNIZATION & CONTENT MANAGEMENT SYSTEM

**Versi:** 2.0  
**Status:** Development Planning  
**Platform:** Web Application  
**Bahasa:** Indonesia  
**Development Focus:** UI/UX Improvement, Stack Migration, Database Integration & CMS

---

# 1. PROJECT OVERVIEW

## 1.1 Nama Produk

MUDA BHAKTI NGABEAN

## 1.2 Deskripsi Produk

Pengembangan tahap kedua merupakan kelanjutan dari website publik Muda Bhakti Ngabean yang sebelumnya dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript.

Pada tahap ini, website akan dimodernisasi menggunakan Next.js dan React, dilengkapi database Supabase serta sistem manajemen konten (CMS).

Tujuan utamanya adalah mengubah website statis menjadi website dinamis yang memungkinkan pengurus mengelola informasi dan dokumentasi organisasi melalui dashboard admin tanpa harus mengubah source code.

## 1.3 Website Existing

Website sebelumnya:
https://mudabhaktingabean.fahryakbar.my.id/

Website tersebut menjadi referensi utama dalam proses evaluasi dan migrasi.

Seluruh konten, fitur, aset, dan identitas visual yang masih relevan harus dipertahankan.

## 1.4 Tujuan Pengembangan

1. Meningkatkan kualitas UI/UX website sebelumnya.
2. Memperbaiki pengalaman pengguna pada perangkat mobile.
3. Memperbaiki konsistensi Light Mode dan Dark Mode.
4. Memigrasikan website ke Next.js dan React.
5. Mengimplementasikan database Supabase.
6. Mengembangkan dashboard admin sederhana.
7. Memungkinkan pengelolaan konten melalui dashboard.
8. Menambahkan fitur Pesan & Kesan.
9. Meningkatkan maintainability, keamanan, dan performa website.

---

# 2. DEVELOPMENT SCOPE

## 2.1 Ruang Lingkup Pengembangan

Pengembangan tahap kedua mencakup:

- UI/UX Audit & Redesign.
- Frontend Migration.
- Responsive Optimization.
- Dark Mode & Light Mode Improvement.
- Next.js Application Architecture.
- Supabase Database Integration.
- Supabase Storage.
- Supabase Authentication.
- Content Management System.
- Admin Dashboard.
- Pesan & Kesan.
- SEO dan Performance Optimization.

## 2.2 Di Luar Ruang Lingkup

Fitur berikut tidak termasuk pengembangan tahap kedua:

- Manajemen anggota organisasi.
- Manajemen kepengurusan.
- Manajemen jabatan.
- E-KTA.
- Absensi anggota.
- Manajemen keuangan.
- Transparansi kas.
- Sistem administrasi organisasi.
- Multi-role organisasi yang kompleks.

Fitur tersebut direncanakan untuk pengembangan tahap ketiga.

---

# 3. TECHNOLOGY STACK

Gunakan teknologi berikut:

| Teknologi | Fungsi |
|---|---|
| Next.js | Framework utama |
| React.js | Component-based UI |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animasi |
| Lucide React | Ikon |
| Supabase | Backend dan database |
| PostgreSQL | Database relational |
| Supabase Auth | Autentikasi admin |
| Supabase Storage | Penyimpanan media |
| Vercel | Deployment |

## 3.1 Development Principles

- Component-based architecture.
- Modular dan reusable.
- Separation of concerns.
- Type-safe development.
- Server-side validation.
- Secure database access.
- Responsive-first development.
- Performance-oriented implementation.

Gunakan teknologi secara proporsional dan hindari dependency yang tidak diperlukan.

---

# 4. BRAND IDENTITY & DESIGN SYSTEM

## 4.1 Design Direction

Tema utama:

**Modern Youth Community — Warm, Creative, Friendly & Professional.**

Karakter visual:
- Modern dan profesional.
- Hangat dan kekeluargaan.
- Kreatif dan dinamis.
- Memiliki identitas lokal.
- Tidak terlihat seperti template website generik.

## 4.2 Color Palette

Pertahankan identitas warna Muda Bhakti Ngabean.

| Warna | Hex | Penggunaan |
|---|---|---|
| Deep Red | #C63D2F | Primary |
| Coral Red | #E25E3E | Secondary |
| Orange | #FF9B50 | Accent |
| Orange Yellow | #FFBB5C | Highlight |
| White | #FFFFFF | Supporting |

Ketentuan:
- Tidak menggunakan warna biru dan hijau.
- Warna harus digunakan secara proporsional.
- Pertahankan karakter identitas Karang Taruna.
- Buat design tokens untuk seluruh warna.

## 4.3 Typography

Gunakan tipografi modern dan mudah dibaca.

Rekomendasi:
- Plus Jakarta Sans.
- Poppins.

Atur hierarki typography secara konsisten untuk heading, subheading, body, label, dan button.

## 4.4 Anti AI-Slop Design Rules

Hindari:
- Layout landing page generik.
- Card grid berulang pada setiap section.
- Gradient berlebihan.
- Glassmorphism yang tidak diperlukan.
- Animasi dekoratif berlebihan.
- Komposisi layout yang monoton.
- Penggunaan ikon tanpa fungsi.

Prioritaskan:
- Visual hierarchy.
- Editorial layout.
- Whitespace.
- Komposisi asimetris yang terarah.
- Tipografi yang memiliki karakter.
- Penggunaan foto asli organisasi.
- Identitas visual yang konsisten.

---

# 5. UI/UX AUDIT & REDESIGN

Sebelum migrasi, lakukan audit terhadap website existing.

## 5.1 Audit Existing Website

Evaluasi:
- Struktur navigasi.
- Komposisi setiap section.
- Hierarki informasi.
- Konsistensi typography.
- Penggunaan warna.
- Spacing dan alignment.
- Interaksi komponen.
- Responsivitas.
- Dark Mode.
- Light Mode.
- Performa.

Jangan langsung memindahkan desain lama ke Next.js tanpa evaluasi.

## 5.2 Desktop Improvement

Prioritas:
- Komposisi layout.
- Navbar dan navigasi.
- Hero section.
- Typography.
- Visual hierarchy.
- Konsistensi antar-section.
- Penggunaan whitespace.
- Interaksi dan animasi.

## 5.3 Mobile Improvement

Mobile menjadi salah satu prioritas utama.

Evaluasi:
- Mobile navigation.
- Hero section dan posisi gambar.
- Ukuran heading.
- Ukuran teks.
- Spacing antar-section.
- Proporsi gambar.
- Layout berita.
- Layout galeri.
- Ukuran tombol.
- Form input.
- Footer.
- Horizontal overflow.

Target breakpoint:
- 360px.
- 375px.
- 390px.
- 480px.
- 768px.
- 1024px.
- 1440px ke atas.

Pastikan tidak ada komponen yang terpotong atau sulit digunakan.

## 5.4 Dark Mode & Light Mode

Perbaiki seluruh inkonsistensi tema pada website sebelumnya.

Ketentuan:

1. Seluruh komponen mengikuti tema aktif.
2. Background dan foreground memiliki kontras yang baik.
3. Navbar konsisten.
4. Card dan section tidak memiliki warna yang bertabrakan.
5. Input dan form memiliki styling sesuai tema.
6. Footer mengikuti tema.
7. Ikon dan ilustrasi tetap terlihat.
8. Tidak ada warna hardcoded yang merusak konsistensi.
9. Preferensi tema disimpan.
10. Hindari flash perubahan tema saat halaman dimuat.

Buat sistem design tokens untuk kedua tema.

Hormati pengaturan tema perangkat apabila pengguna belum memilih preferensi secara manual.

---

# 6. WEBSITE PUBLIC — REQUIREMENTS

Website publik tetap menjadi bagian utama aplikasi.

Pertahankan struktur dan konten yang sudah ada selama masih relevan.

## 6.1 Homepage

Section yang dipertahankan dan ditingkatkan:

1. Top Bar.
2. Main Navigation.
3. Hero Section.
4. Sambutan Ketua.
5. Profil Komunitas.
6. Visi dan Misi.
7. Program dan Kegiatan.
8. Agenda Kegiatan.
9. Berita dan Informasi.
10. Featured Video.
11. Galeri Dokumentasi.
12. Pesan & Kesan.
13. Kontak dan Media Sosial.
14. Footer.

## 6.2 Content Requirements

Konten yang sebelumnya menggunakan HTML atau JavaScript statis secara bertahap dipindahkan menjadi data dari Supabase.

Contohnya:
- Sambutan ketua.
- Profil organisasi.
- Program kerja.
- Berita.
- Agenda.
- Galeri.
- Video.
- Informasi kontak.

Jangan mengarang informasi organisasi.

Gunakan konten dan aset dari website sebelumnya sebagai sumber migrasi.

Jika terdapat informasi yang belum tersedia, gunakan placeholder atau minta konfirmasi pemilik proyek.

## 6.3 Dynamic Content

Ketentuan:
- Website mengambil data dari database.
- Konten yang berstatus draft tidak ditampilkan kepada publik.
- Konten yang sudah dipublikasikan dapat diakses pengunjung.
- Konten yang tidak tersedia memiliki empty state.
- Loading state dan error state harus disediakan.

---

# 7. CONTENT MANAGEMENT SYSTEM (CMS)

## 7.1 Tujuan

Membuat sistem pengelolaan konten yang sederhana agar pengurus dapat memperbarui website tanpa mengubah source code.

## 7.2 Admin Authentication

Gunakan Supabase Authentication.

Fitur:
- Login admin.
- Logout.
- Protected admin routes.
- Session management.
- Validasi autentikasi.
- Akses dashboard khusus admin.

Ketentuan:
- Tidak menyediakan registrasi admin publik.
- Admin dibuat melalui proses yang terkontrol.
- Pengunjung tidak dapat mengakses dashboard.
- Gunakan authorization dan RLS.

## 7.3 Admin Dashboard

Buat dashboard yang sederhana, bersih, dan mudah digunakan.

Komponen dashboard:

- Sidebar navigation.
- Header dashboard.
- Informasi admin.
- Ringkasan konten.
- Daftar konten terbaru.
- Notifikasi pesan & kesan yang menunggu moderasi.

Statistik:
- Jumlah berita.
- Jumlah agenda.
- Jumlah galeri.
- Jumlah pesan & kesan pending.

Tidak perlu analytics pengunjung atau visualisasi data yang kompleks.

## 7.4 Content Management Modules

Admin dapat mengelola:

| Modul | Fitur |
|---|---|
| Profil | Edit informasi organisasi |
| Sambutan | Edit sambutan ketua |
| Visi & Misi | Edit visi dan misi |
| Program | CRUD program kerja |
| Berita | CRUD artikel |
| Agenda | CRUD kegiatan |
| Galeri | CRUD dokumentasi |
| Video | Mengelola featured video |
| Kontak | Edit informasi kontak |
| Pesan & Kesan | Moderasi pesan |

CRUD meliputi:
- Create.
- Read.
- Update.
- Delete.

## 7.5 Content Publishing

Setiap konten yang mendukung publikasi memiliki status:

- Draft.
- Published.
- Archived (jika diperlukan).

Admin dapat:
- Membuat konten.
- Menyimpan draft.
- Mengedit konten.
- Mempublikasikan konten.
- Mengarsipkan konten.
- Menghapus konten.

Konten yang belum dipublikasikan tidak boleh dapat diakses melalui halaman publik.

---

# 8. FITUR PESAN & KESAN

## 8.1 Deskripsi

Pesan & Kesan merupakan fitur interaksi antara masyarakat, anggota, alumni, dan pengunjung dengan Muda Bhakti Ngabean.

Pengunjung dapat memberikan:
- Pesan.
- Kesan.
- Apresiasi.
- Ucapan.
- Tanggapan terhadap kegiatan komunitas.

## 8.2 Public Interface

Sediakan section Pesan & Kesan pada website publik.

Formulir terdiri dari:

| Field | Keterangan |
|---|---|
| Nama | Wajib |
| Asal / Instansi | Opsional |
| Pesan & Kesan | Wajib |

Fitur:
- Tombol kirim.
- Validasi input.
- Loading state.
- Success notification.
- Error notification.
- Batas karakter pesan.
- Proteksi spam.

## 8.3 Message Moderation

Pesan yang dikirim pengunjung tidak langsung ditampilkan.

Alur:
1. Pengunjung mengirim pesan.
2. Sistem memvalidasi input.
3. Pesan disimpan ke database.
4. Status awal menjadi Pending.
5. Admin memeriksa pesan.
6. Admin menyetujui atau menolak pesan.
7. Pesan yang disetujui ditampilkan di website publik.

Status pesan:
- Pending.
- Approved.
- Rejected.

Admin dapat:
- Melihat daftar pesan.
- Melihat detail.
- Menyetujui pesan.
- Menolak pesan.
- Menghapus pesan.

## 8.4 Public Display

Tampilkan pesan yang sudah disetujui.

Desain:
- Kutipan pesan.
- Nama pengirim.
- Asal atau instansi jika tersedia.
- Layout editorial yang menarik.
- Tampilan responsif.

Hindari menampilkan data pribadi yang tidak diperlukan.

---

# 9. DATABASE ARCHITECTURE

Gunakan Supabase PostgreSQL.

## 9.1 Proposed Tables

| Tabel | Fungsi |
|---|---|
| admin_profiles | Profil admin |
| site_settings | Pengaturan website |
| messages | Pesan & kesan |
| programs | Program kerja |
| articles | Berita dan artikel |
| events | Agenda kegiatan |
| galleries | Album dokumentasi |
| gallery_images | Foto dalam album |
| featured_videos | Video unggulan |

Data profil, sambutan, visi, dan misi dapat disimpan dalam struktur yang sesuai dengan kebutuhan konten.

Struktur final ditentukan setelah analisis kebutuhan dan relasi data.

## 9.2 Database Requirements

Setiap tabel yang relevan menggunakan:
- Primary key.
- Foreign key.
- Created_at.
- Updated_at.
- Status.
- Slug untuk konten yang memiliki halaman detail.

Gunakan relasi database yang jelas.

Hindari duplikasi data.

## 9.3 Row Level Security

Aktifkan RLS pada seluruh tabel yang terekspos melalui Supabase API.

Aturan dasar:

**Public**
- Dapat membaca konten published.
- Dapat mengirim pesan.
- Tidak dapat mengedit atau menghapus konten.
- Tidak dapat membaca pesan pending atau rejected.

**Admin**
- Dapat mengelola konten.
- Dapat memoderasi pesan.
- Dapat mengelola media.
- Dapat mengubah pengaturan website.

Jangan pernah mengekspos service role key pada frontend.

Validasi dan pembatasan akses harus diterapkan secara aman.

---

# 10. MEDIA MANAGEMENT

Gunakan Supabase Storage.

Media yang dikelola:
- Foto berita.
- Foto kegiatan.
- Foto galeri.
- Foto profil organisasi.
- Thumbnail video.

Fitur admin:
- Upload gambar.
- Preview gambar.
- Mengganti gambar.
- Menghapus gambar.
- Menampilkan informasi file.

Ketentuan:
- Batasi format file yang diperbolehkan.
- Batasi ukuran file.
- Validasi file.
- Optimalkan gambar.
- Gunakan nama file yang terstruktur.
- Jangan membiarkan file yatim setelah penghapusan konten.

---

# 11. APPLICATION ARCHITECTURE

Gunakan Next.js App Router.

Struktur project harus modular.

Contoh:

```text
muda-bhakti-ngabean/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── profil/
│   │   │   ├── berita/
│   │   │   ├── kegiatan/
│   │   │   ├── galeri/
│   │   │   └── kontak/
│   │   │
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   ├── berita/
│   │   │   ├── agenda/
│   │   │   ├── galeri/
│   │   │   ├── program/
│   │   │   └── pesan/
│   │   │
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── public/
│   │   └── admin/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   ├── utils/
│   │   └── validations/
│   │
│   ├── services/
│   ├── hooks/
│   ├── types/
│   └── styles/
│
├── supabase/
│   └── migrations/
│
├── .env.example
├── package.json
└── README.md
```

Struktur dapat disesuaikan dengan kebutuhan implementasi.

Jangan memaksakan struktur yang terlalu kompleks.

---

# 12. PERFORMANCE, SEO & ACCESSIBILITY

## 12.1 Performance

- Optimasi gambar.
- Gunakan Next.js Image.
- Lazy loading.
- Minimalkan client-side JavaScript.
- Gunakan Server Components jika sesuai.
- Hindari rendering yang tidak diperlukan.
- Optimalkan query database.
- Sediakan loading dan error states.

## 12.2 SEO

- Metadata setiap halaman.
- Meta description.
- Open Graph.
- Semantic HTML.
- SEO-friendly slug.
- Sitemap.
- Robots.txt.

## 12.3 Accessibility

- Navigasi keyboard.
- Alt text gambar.
- Label input.
- Kontras warna.
- Focus states.
- Semantic structure.
- Reduced motion support.

---

# 13. SECURITY REQUIREMENTS

- Gunakan HTTPS.
- Gunakan Supabase Authentication.
- Gunakan Row Level Security.
- Validasi input di server.
- Proteksi admin routes.
- Hindari penyimpanan kredensial di source code.
- Gunakan environment variables.
- Lindungi data pesan pengunjung.
- Terapkan rate limiting pada pengiriman pesan.
- Batasi jenis dan ukuran upload.
- Pastikan akses Storage sesuai kebijakan.

---

# 14. DEVELOPMENT WORKFLOW

Pengembangan dilakukan secara bertahap.

## PHASE 1 — AUDIT & ANALYSIS

- Periksa project lama.
- Inventarisasi seluruh fitur.
- Inventarisasi konten dan aset.
- Evaluasi UI/UX.
- Evaluasi mobile responsiveness.
- Evaluasi dark mode.
- Identifikasi masalah teknis.
- Buat laporan audit.

Output: Audit report dan migration plan.

## PHASE 2 — UI/UX REDESIGN

- Susun design system.
- Perbaiki layout.
- Perbaiki typography.
- Perbaiki responsive design.
- Perbaiki dark/light mode.
- Buat rancangan dashboard admin.
- Rancang tampilan Pesan & Kesan.

Output: Desain dan komponen UI yang siap diimplementasikan.

## PHASE 3 — STACK MIGRATION

- Siapkan Next.js.
- Implementasikan TypeScript.
- Implementasikan Tailwind CSS.
- Migrasikan halaman.
- Pecah UI menjadi reusable components.
- Migrasikan interaksi.
- Implementasikan animasi.
- Pertahankan seluruh konten relevan.

Output: Website publik berbasis Next.js.

## PHASE 4 — DATABASE INTEGRATION

- Siapkan Supabase.
- Rancang database.
- Buat migration SQL.
- Konfigurasikan RLS.
- Konfigurasikan Storage.
- Implementasikan autentikasi admin.
- Hubungkan website publik dengan database.

Output: Website dinamis berbasis Supabase.

## PHASE 5 — CMS DEVELOPMENT

- Buat login admin.
- Buat dashboard.
- Buat modul pengelolaan konten.
- Buat upload media.
- Buat moderasi Pesan & Kesan.
- Implementasikan validasi.

Output: CMS sederhana yang berfungsi.

## PHASE 6 — TESTING & DEPLOYMENT

- Uji seluruh halaman publik.
- Uji CRUD.
- Uji autentikasi.
- Uji RLS.
- Uji upload media.
- Uji moderasi pesan.
- Uji mobile.
- Uji dark/light mode.
- Uji performa.
- Uji SEO.
- Deploy ke production.

Output: Website Muda Bhakti Ngabean Development Phase 2.

---

# 15. ACCEPTANCE CRITERIA

Pengembangan tahap kedua dinyatakan selesai apabila:

## Website Publik
- [ ] Seluruh section utama tersedia.
- [ ] Konten berasal dari database.
- [ ] Navigasi berfungsi.
- [ ] Halaman detail konten berfungsi.
- [ ] Pesan & Kesan tersedia.
- [ ] Konten draft tidak terlihat publik.
- [ ] Loading dan error state tersedia.

## UI/UX
- [ ] Desain lebih baik dari website sebelumnya.
- [ ] Identitas visual dipertahankan.
- [ ] Dark Mode konsisten.
- [ ] Light Mode konsisten.
- [ ] Mobile layout optimal.
- [ ] Tidak ada horizontal overflow.
- [ ] Animasi ringan.
- [ ] Tidak ada elemen yang terpotong.

## CMS
- [ ] Admin dapat login.
- [ ] Admin dapat logout.
- [ ] Protected routes berfungsi.
- [ ] Dashboard dapat diakses admin.
- [ ] CRUD konten berjalan.
- [ ] Upload media berjalan.
- [ ] Admin dapat memoderasi pesan.
- [ ] Data tersimpan di Supabase.

## Security
- [ ] RLS aktif.
- [ ] Pengunjung tidak dapat mengakses dashboard.
- [ ] Pengunjung tidak dapat mengubah konten.
- [ ] Pesan pending tidak dapat dibaca publik.
- [ ] Secret key tidak terekspos.
- [ ] Input divalidasi.

## Deployment
- [ ] Build production berhasil.
- [ ] Tidak ada error kritis.
- [ ] Website berjalan pada domain production.
- [ ] Environment variables terkonfigurasi.
- [ ] Database production berjalan.

---

# 16. FUTURE DEVELOPMENT — PHASE 3

Setelah pengembangan tahap kedua selesai, proyek dapat dilanjutkan menuju sistem manajemen organisasi.

Rencana fitur:

1. Manajemen anggota.
2. Manajemen kepengurusan.
3. Manajemen jabatan.
4. Database anggota.
5. E-KTA.
6. Administrasi organisasi.
7. Manajemen keuangan.
8. Transparansi kas.
9. Sistem kehadiran.
10. Pengelolaan hak akses berdasarkan jabatan.

Fitur tersebut tidak boleh mengganggu fokus pengembangan tahap kedua.

---

# 17. FINAL PROJECT DIRECTION

Pengembangan tahap kedua bertujuan mengubah website Muda Bhakti Ngabean dari website statis menjadi platform informasi komunitas yang dinamis dan dapat dikelola secara mandiri.

Prioritas utama:

1. Kualitas UI/UX.
2. Pengalaman mobile.
3. Konsistensi visual.
4. Migrasi Next.js dan React.
5. Integrasi Supabase.
6. CMS sederhana.
7. Fitur Pesan & Kesan.
8. Keamanan dan performa.

Website harus tetap mempertahankan karakter hangat, kreatif, profesional, dan kekeluargaan.

Jangan membuat sistem yang terlalu kompleks sebelum kebutuhan organisasi benar-benar diperlukan.

**FINAL GOAL:**

Membangun website Muda Bhakti Ngabean yang modern, responsif, dinamis, mudah dikelola, dan siap dikembangkan menjadi ekosistem digital organisasi pada tahap berikutnya.

---

**END OF PRD — DEVELOPMENT PHASE 2**