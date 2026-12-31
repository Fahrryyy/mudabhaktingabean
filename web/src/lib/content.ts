export type NewsItem = { slug: string; category: string; title: string; description: string; detail: string; image: string };
export type EventItem = { slug: string; title: string; description: string; recurrence: string; image: string };
export type GalleryAlbum = { slug: string; title: string; description: string; images: { src: string; alt: string }[] };

export const news: NewsItem[] = [
  { slug: "dokumentasi-peringatan-hut-ri-2026", category: "HUT RI 2026 · Masyarakat", title: "Dokumentasi Peringatan HUT RI 2026", description: "Rangkaian kegiatan bersama masyarakat Padukuhan Ngabean: malam puncak, penghormatan, jalan sehat, senam bersama, perlombaan, dan cek kesehatan warga.", detail: "Seluruh rangkaian foto dan video aftermovie peringatan HUT RI 2026 terhimpun dalam satu kategori pada halaman Arsip Galeri.", image: "/images/optimized/2026/agustus-01.webp" },
  { slug: "kebersamaan-kegiatan-ramadan", category: "Ramadan & Bukber · 2026", title: "Kebersamaan dalam Kegiatan Ramadan", description: "Partisipasi pemuda dalam kegiatan Ramadan masyarakat serta agenda buka puasa bersama internal Muda Bhakti Ngabean.", detail: "Momen kegiatan Ramadan bersama masyarakat dibedakan dari kegiatan buka puasa bersama yang bersifat internal pemuda.", image: "/images/optimized/2026/ramadhan-01.webp" },
  { slug: "semangat-gotong-royong", category: "Rutin · Masyarakat", title: "Semangat Gotong Royong melalui Kerja Bakti Rutin", description: "Pengumpulan dan pemilahan sampah bersama warga setiap pekan kedua setiap bulan.", detail: "Kerja bakti rutin menjadi wujud kepedulian sosial dan kelestarian lingkungan yang melibatkan warga lintas usia.", image: "/images/optimized/2026/kerjabakti-02.webp" },
  { slug: "kegiatan-kebersamaan-pemuda", category: "Internal Pemuda · 2026", title: "Kegiatan Kebersamaan Pemuda", description: "Rekreasi pantai bersama anggota Muda Bhakti Ngabean setelah rangkaian peringatan HUT RI 2026.", detail: "Kegiatan internal untuk mempererat kekompakan dan solidaritas antaranggota organisasi.", image: "/images/optimized/2026/piknik-01.webp" },
  { slug: "behind-the-scenes-aftermovie", category: "Behind the Scenes · 2026", title: "Behind the Scenes Pembuatan Aftermovie", description: "Dokumentasi di balik layar produksi video aftermovie peringatan HUT RI 2026.", detail: "Potret proses produksi aftermovie peringatan HUT RI 2026.", image: "/images/optimized/2026/agustus-02.webp" },
];

export const events: EventItem[] = [{ slug: "kerja-bakti-pekan-kedua", title: "Kerja Bakti & Pemilahan Sampah Rutin", description: "Pengumpulan dan pemilahan sampah bersama masyarakat Padukuhan Ngabean.", recurrence: "Setiap pekan kedua tiap bulan", image: "/images/optimized/2026/kerjabakti-02.webp" }];

export const albums: GalleryAlbum[] = [
  { slug: "hut-ri-2026", title: "HUT RI 2026", description: "Dokumentasi rangkaian peringatan HUT RI 2026 bersama masyarakat Padukuhan Ngabean.", images: ["agustus-01", "agustus-02", "agustus-03", "agustus-04"].map((name, index) => ({ src: `/images/optimized/2026/${name}.webp`, alt: `Dokumentasi HUT RI 2026 ${index + 1}` })) },
  { slug: "kegiatan-pemuda-2026", title: "Kegiatan Pemuda 2026", description: "Potret kebersamaan internal pemuda Muda Bhakti Ngabean.", images: ["piknik-01", "piknik-02", "piknik-03", "bukber-01"].map((name, index) => ({ src: `/images/optimized/2026/${name}.webp`, alt: `Kegiatan pemuda 2026 ${index + 1}` })) },
  { slug: "gotong-royong", title: "Gotong Royong", description: "Kerja bakti rutin dan kepedulian lingkungan bersama warga.", images: ["kerjabakti-01", "kerjabakti-02", "cekkesehatan-01"].map((name, index) => ({ src: `/images/optimized/2026/${name}.webp`, alt: `Gotong royong bersama warga ${index + 1}` })) },
];
