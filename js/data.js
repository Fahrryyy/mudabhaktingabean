const G = 'assets/images/gallery/';
const DATA = {
  agenda: [
    ['Kerja bakti dusun', 'Membersihkan jalan dan saluran air bersama warga.', 'siang'],
    ['Latihan seni pemuda', 'Menyiapkan penampilan untuk acara dusun.', 'kanan'],
    ['Rembuk bulanan', 'Menyusun rencana dan membagi tugas.', 'kiri'],
  ],
  news: [
    ['Dokumentasi', 'Merah putih di Dusun Ngabean', 'Pemuda berkumpul dalam peringatan HUT RI ke-81.', 'malam', 'lead-news'],
    ['Contoh kabar', 'Belajar menjadi panitia', 'Membagi peran agar acara berjalan lancar.', 'kanan', 'row'],
    ['Contoh pengumuman', 'Ayo ikut kerja bakti', 'Bawa alat seadanya dan semangat.', 'kiri', 'row'],
  ],
};
const img = (f, alt) => `<img src="${G}${f}.webp" alt="${alt}" loading="lazy" width="800" height="520">`;
const list = (name) => document.querySelector(`[data-list="${name}"]`);

list('agenda').innerHTML = DATA.agenda.map(([t, d, f]) => `<li class="ticket reveal"><div class="date"><b>Segera</b><span>Jadwal belum ditentukan</span></div><div><h3>${t}</h3><p>${d}</p><p class="meta">Lokasi menyusul · contoh agenda</p><details><summary>Lihat detail</summary><p>Contoh agenda. Waktu dan narahubung menyusul dari pengurus.</p></details></div>${img(f, `Dokumentasi terkait: ${t}`)}</li>`).join('');

const card = ([k, t, d, f, c]) => `<article class="news ${c} reveal">${img(f, `Dokumentasi: ${t}`)}<div><p class="meta">${k}</p><h3>${t}</h3><p>${d}</p><details><summary>Baca selengkapnya</summary><p>Teks contoh. Cerita lengkap akan ditulis pengurus.</p></details></div></article>`;
list('news').innerHTML = card(DATA.news[0]) + `<div>${DATA.news.slice(1).map(card).join('')}</div>`;
