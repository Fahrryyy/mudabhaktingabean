const OPT_DIR = 'assets/images/optimized/';
const THUMB_DIR = 'assets/images/thumbnails/';

const MEDIA = {
  hutMalam: { full: `${OPT_DIR}2026/agustus-01.webp`, thumb: `${THUMB_DIR}2026/agustus-01.webp`, w: 1400, h: 788 },
  hutUpacara: { full: `${OPT_DIR}2026/agustus-02.webp`, thumb: `${THUMB_DIR}2026/agustus-02.webp`, w: 1400, h: 933 },
  hutJalan: { full: `${OPT_DIR}2026/jalansehat-02.webp`, thumb: `${THUMB_DIR}2026/jalansehat-02.webp`, w: 1400, h: 933 },
  hutGroup: { full: `${OPT_DIR}2026/jalansehat-01.webp`, thumb: `${THUMB_DIR}2026/jalansehat-01.webp`, w: 1200, h: 800 },
  ramadhan: { full: `${OPT_DIR}2026/ramadhan-01.webp`, thumb: `${THUMB_DIR}2026/ramadhan-01.webp`, w: 960, h: 1280 },
  bukber: { full: `${OPT_DIR}2026/bukber-01.webp`, thumb: `${THUMB_DIR}2026/bukber-01.webp`, w: 1050, h: 1400 },
  kerjaBakti: { full: `${OPT_DIR}2026/kerjabakti-02.webp`, thumb: `${THUMB_DIR}2026/kerjabakti-02.webp`, w: 788, h: 1400 },
  piknik: { full: `${OPT_DIR}2026/piknik-01.webp`, thumb: `${THUMB_DIR}2026/piknik-01.webp`, w: 960, h: 1280 },
  bts: { full: `${OPT_DIR}2026/serbaserbi-03.webp`, thumb: `${THUMB_DIR}2026/serbaserbi-03.webp`, w: 788, h: 1400 },
};

const DATA = {
  agenda: [
    {
      badge: 'Rutin Bulanan',
      headline: 'Pekan ke-2',
      sub: 'Setiap bulan',
      title: 'Kerja Bakti & Pemilahan Sampah Rutin',
      desc: 'Kegiatan rutin pengumpulan serta pemilahan sampah dan bersih lingkungan bersama masyarakat Padukuhan Ngabean.',
      media: 'kerjaBakti',
      meta: 'Kegiatan kemasyarakatan · Rutin bulanan',
      detail: 'Agenda kemasyarakatan rutin yang berlangsung setiap pekan kedua tiap bulan. Waktu kumpul dan teknis pelaksanaan diinformasikan melalui koordinasi warga dan pengurus.',
    },
  ],
  news: [
    {
      category: 'HUT RI 2026 · Masyarakat',
      title: 'Dokumentasi Peringatan HUT RI 2026',
      desc: 'Rangkaian kegiatan bersama masyarakat Padukuhan Ngabean: malam puncak, penghormatan, jalan sehat, senam bersama, perlombaan, dan cek kesehatan warga.',
      media: 'hutMalam',
      variant: 'lead-news',
      detail: 'Seluruh rangkaian foto dan video aftermovie peringatan HUT RI 2026 terhimpun dalam satu kategori pada halaman Arsip Galeri.',
    },
    {
      category: 'Ramadan & Bukber · 2026',
      title: 'Kebersamaan dalam Kegiatan Ramadan',
      desc: 'Partisipasi pemuda dalam kegiatan Ramadan masyarakat serta agenda buka puasa bersama internal Muda Bhakti Ngabean.',
      media: 'ramadhan',
      variant: 'row',
      detail: 'Momen kegiatan Ramadan bersama masyarakat dibedakan dari kegiatan buka puasa bersama yang bersifat internal pemuda.',
    },
    {
      category: 'Rutin · Masyarakat',
      title: 'Semangat Gotong Royong melalui Kerja Bakti Rutin',
      desc: 'Pengumpulan dan pemilahan sampah bersama warga setiap pekan kedua setiap bulan.',
      media: 'kerjaBakti',
      variant: 'row',
      detail: 'Kerja bakti rutin menjadi wujud kepedulian sosial dan kelestarian lingkungan yang melibatkan warga lintas usia.',
    },
    {
      category: 'Internal Pemuda · 2026',
      title: 'Kegiatan Kebersamaan Pemuda',
      desc: 'Rekreasi pantai bersama anggota Muda Bhakti Ngabean setelah rangkaian peringatan HUT RI 2026.',
      media: 'piknik',
      variant: 'row',
      detail: 'Kegiatan internal untuk mempererat kekompakan dan solidaritas antaranggota organisasi.',
    },
    {
      category: 'Kreativitas · Internal',
      title: 'Behind the Scenes Pembuatan Aftermovie',
      desc: 'Dokumentasi di balik layar produksi video rekap HUT RI 2026 oleh tim dokumentasi pemuda.',
      media: 'bts',
      variant: 'row',
      detail: 'Mencerminkan semangat inovasi digital, kolaborasi kreatif, dan dokumentasi mandiri generasi muda Ngabean.',
    },
  ],
};

function renderThumb(key, alt) {
  const m = MEDIA[key];
  return `<img src="${m.thumb}" alt="${alt}" loading="lazy" width="${m.w}" height="${m.h}">`;
}

const agendaEl = document.querySelector('[data-list="agenda"]');
if (agendaEl) {
  agendaEl.innerHTML =
    DATA.agenda
      .map(
        (item) => `
      <li class="ticket reveal">
        <div class="date">
          <span class="date-badge">${item.badge}</span>
          <b>${item.headline}</b>
          <span>${item.sub}</span>
        </div>
        <div class="ticket-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <p class="meta">${item.meta}</p>
          <details>
            <summary>Lihat detail</summary>
            <p>${item.detail}</p>
          </details>
        </div>
        <div class="ticket-media">
          ${renderThumb(item.media, `Dokumentasi: ${item.title}`)}
        </div>
      </li>`
      )
      .join('') +
    `<li class="agenda-empty reveal">
      <div>
        <strong>Agenda mendatang lainnya belum diumumkan</strong>
        <p>Untuk menjaga akurasi informasi, kegiatan terdahulu ditempatkan di bagian Berita dan Arsip Galeri. Ikuti Instagram, TikTok, atau hubungi WhatsApp resmi untuk informasi agenda terbaru.</p>
      </div>
      <a class="btn btn-light" href="#kontak">Lihat Kanal Resmi</a>
    </li>`;
}

const newsEl = document.querySelector('[data-list="news"]');
if (newsEl) {
  const renderNewsCard = (item) => `
    <article class="news ${item.variant} reveal">
      <div class="news-media">
        ${renderThumb(item.media, `Dokumentasi: ${item.title}`)}
      </div>
      <div>
        <p class="meta">${item.category}</p>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <details>
          <summary>Baca selengkapnya</summary>
          <p>${item.detail}</p>
        </details>
      </div>
    </article>`;

  newsEl.innerHTML =
    renderNewsCard(DATA.news[0]) +
    `<div class="news-side">${DATA.news.slice(1).map(renderNewsCard).join('')}</div>`;
}
