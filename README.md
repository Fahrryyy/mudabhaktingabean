# Muda Bhakti Ngabean

Website publik komunitas pemuda Muda Bhakti Ngabean, sebagai pusat informasi, dokumentasi kegiatan, dan media komunikasi dengan masyarakat.

## Status

Tahap 1 (website statis), redesign beranda. Masih dalam pengembangan dan akan direvisi. Sebagian konten masih berupa contoh.

## Teknologi

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Plus Jakarta Sans)
- SVG untuk ikon dan ilustrasi

Tanpa framework, backend, database, atau proses build.

## Menjalankan

Unduh atau clone repository, lalu buka `index.html` di browser. Koneksi internet hanya diperlukan untuk memuat font.

## Fitur

- Top bar informasi dan navbar sticky
- Menu dropdown dan menu mobile
- Penanda menu aktif saat halaman di-scroll
- Animasi scroll yang mendukung *reduced motion*
- Galeri dengan lightbox (tombol dan keyboard)
- Tampilan responsif untuk desktop, tablet, dan mobile

## Isi Beranda

1. Hero dengan ilustrasi SVG
2. Sambutan ketua
3. Profil komunitas dan statistik
4. Program dan kegiatan
5. Agenda
6. Berita dan informasi
7. Galeri dokumentasi
8. Ajakan bergabung
9. Footer

## Struktur Folder

```text
.
├── index.html
├── assets/
│   └── images/
│       └── logo/
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── layout.css
│   ├── components.css
│   ├── sections.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── navigation.js
│   ├── animation.js
│   └── gallery.js
├── PRD.md
├── CLAUDE.md
└── README.md
```

## Warna

| Warna | Hex |
|---|---|
| Deep Red | `#C63D2F` |
| Coral Red | `#E25E3E` |
| Orange | `#FF9B50` |
| Orange Yellow | `#FFBB5C` |
| White | `#FFFFFF` |
| Teks gelap | `#2B1512` |

## Konten yang Perlu Diganti

- [ ] Nama, foto, dan sambutan ketua
- [ ] Sejarah, program kerja, dan statistik
- [ ] Agenda dan berita
- [ ] Foto galeri
- [ ] Alamat, kontak, dan media sosial

## Rencana Berikutnya

- [ ] Revisi desain beranda
- [ ] Halaman tambahan di `pages/`
- [ ] Pengujian di Safari dan Firefox
- [ ] Tahap 2: React
- [ ] Tahap 3: Next.js dan Supabase
- [ ] Tahap 4: CMS dan sistem manajemen organisasi

## Dokumentasi

Kebutuhan proyek ada di `PRD.md`, dan aturan pengembangan ada di `CLAUDE.md`.