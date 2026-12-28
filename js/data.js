const GALLERY_DIR = 'assets/images/gallery/';

const MEDIA = {
  malam: { src: `${GALLERY_DIR}malam.webp`, w: 1600, h: 900 },
  siang: { src: `${GALLERY_DIR}siang.webp`, w: 1200, h: 800 },
  kiri: { src: `${GALLERY_DIR}kiri.webp`, w: 800, h: 676 },
  kanan: { src: `${GALLERY_DIR}kanan.webp`, w: 800, h: 622 },
  duduk: { src: `${GALLERY_DIR}duduk.webp`, w: 800, h: 512 },
};

const DATA = {
  agenda: [
    {
      title: 'Kerja bakti dusun',
      desc: 'Membersihkan jalan lingkungan dan saluran air bersama warga Padukuhan Ngabean.',
      media: 'siang',
      status: 'Jadwal belum ditentukan',
      location: 'Lokasi menyusul',
      detail: 'Contoh susunan agenda. Waktu pelaksanaan, titik kumpul, dan narahubung menunggu pengumuman resmi pengurus.',
    },
    {
      title: 'Latihan seni pemuda',
      desc: 'Menyiapkan penampilan kreatif bersama untuk agenda kegiatan dusun.',
      media: 'kanan',
      status: 'Jadwal belum ditentukan',
      location: 'Lokasi menyusul',
      detail: 'Contoh susunan agenda. Jadwal latihan dan koordinator kegiatan akan diinformasikan setelah dikonfirmasi pengurus.',
    },
    {
      title: 'Rembuk bulanan',
      desc: 'Menyusun rencana kegiatan bersama dan membagi tugas antaranggota.',
      media: 'kiri',
      status: 'Jadwal belum ditentukan',
      location: 'Lokasi menyusul',
      detail: 'Contoh susunan agenda. Tanggal dan tempat pertemuan menunggu keputusan pengurus Muda Bhakti Ngabean.',
    },
  ],
  news: [
    {
      category: 'Dokumentasi',
      title: 'Merah putih di Dusun Ngabean',
      desc: 'Pemuda Muda Bhakti Ngabean berkumpul dan berfoto bersama dalam peringatan HUT RI ke-81 tahun 2026.',
      media: 'malam',
      variant: 'lead-news',
      detail: 'Foto diambil pada malam puncak peringatan HUT RI ke-81 di Dusun Ngabean. Naskah liputan lengkap akan ditulis oleh pengurus.',
    },
    {
      category: 'Contoh kabar',
      title: 'Belajar menjadi panitia',
      desc: 'Berbagi peran agar kegiatan dusun berjalan tertib dan terasa ringan dikerjakan bersama.',
      media: 'kanan',
      variant: 'row',
      detail: 'Teks contoh untuk tata letak berita pendukung. Artikel resmi menunggu publikasi pengurus.',
    },
    {
      category: 'Contoh pengumuman',
      title: 'Ayo ikut kerja bakti',
      desc: 'Mari hadir membawa peralatan seadanya dan menjaga semangat gotong royong.',
      media: 'kiri',
      variant: 'row',
      detail: 'Teks contoh pengumuman. Tanggal dan lokasi resmi akan diperbarui setelah diumumkan pengurus.',
    },
  ],
};

function renderImg(key, alt) {
  const m = MEDIA[key];
  return `<img src="${m.src}" alt="${alt}" loading="lazy" width="${m.w}" height="${m.h}">`;
}

const agendaEl = document.querySelector('[data-list="agenda"]');
if (agendaEl) {
  agendaEl.innerHTML = DATA.agenda
    .map(
      (item) => `
      <li class="ticket reveal">
        <div class="date">
          <span class="date-badge">Segera</span>
          <b>Belum dijadwalkan</b>
          <span>${item.status}</span>
        </div>
        <div class="ticket-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
          <p class="meta">${item.location} · Contoh agenda</p>
          <details>
            <summary>Lihat detail</summary>
            <p>${item.detail}</p>
          </details>
        </div>
        <div class="ticket-media">
          ${renderImg(item.media, `Dokumentasi terkait: ${item.title}`)}
        </div>
      </li>`
    )
    .join('');
}

const newsEl = document.querySelector('[data-list="news"]');
if (newsEl) {
  const renderNewsCard = (item) => `
    <article class="news ${item.variant} reveal">
      <div class="news-media">
        ${renderImg(item.media, `Dokumentasi: ${item.title}`)}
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
