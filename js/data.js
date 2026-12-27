// Konten contoh: ganti isi objek ini dengan data resmi.
const G = "assets/images/gallery/";
const DATA = {
  stats: [
    ["Anggota", "45"],
    ["Kegiatan per tahun", "12"],
    ["Program", "6"],
  ],
  agenda: [
    [
      "Kerja bakti dusun",
      "Membersihkan jalan dan saluran air bersama warga.",
      "siang",
    ],
    [
      "Latihan seni pemuda",
      "Menyiapkan penampilan untuk acara dusun.",
      "kanan",
    ],
    ["Rembuk bulanan", "Menyusun rencana dan membagi tugas.", "kiri"],
  ],
  news: [
    [
      "Cerita kegiatan",
      "Merah putih di Dusun Ngabean",
      "Pemuda berkumpul dalam peringatan HUT RI ke-81.",
      "malam",
      "lead-news",
    ],
    [
      "Contoh kabar",
      "Belajar menjadi panitia",
      "Membagi peran agar acara berjalan lancar.",
      "duduk",
      "row",
    ],
    [
      "Contoh pengumuman",
      "Ayo ikut kerja bakti",
      "Bawa alat seadanya dan semangat.",
      "kiri",
      "row",
    ],
  ],
};
const img = (f) => `<img src="${G}${f}.webp" alt="" loading="lazy">`;
const list = (name) => document.querySelector(`[data-list="${name}"]`);

list("stats").innerHTML = DATA.stats
  .map(([t, n]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`)
  .join("");
list("agenda").innerHTML = DATA.agenda
  .map(
    ([t, d, f]) =>
      `<li class="ticket reveal"><div class="date"><b>??</b>Tanggal menyusul</div><div><h3>${t}</h3><p>${d}</p><p>Lokasi belum ditentukan</p><details><summary>Lihat detail</summary><p>Contoh agenda. Waktu dan narahubung menyusul.</p></details></div>${img(f)}</li>`,
  )
  .join("");
const card = ([k, t, d, f, c]) =>
  `<article class="news ${c} reveal">${img(f)}<div><p class="meta">${k}</p><h3>${t}</h3><p>${d}</p><details><summary>Baca selengkapnya</summary><p>Teks contoh. Cerita lengkap akan ditulis pengurus.</p></details></div></article>`;
list("news").innerHTML =
  card(DATA.news[0]) + `<div>${DATA.news.slice(1).map(card).join("")}</div>`;
