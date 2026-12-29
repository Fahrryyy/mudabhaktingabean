const archive = window.MBN_ARCHIVE;
const gridEl = document.getElementById('archive-grid');
const videoWrap = document.getElementById('archive-video');
const countEl = document.getElementById('archive-count');
const yearBtns = [...document.querySelectorAll('[data-year]')];
const catBtns = [...document.querySelectorAll('[data-cat]')];
const lightbox = document.querySelector('.lightbox');

if (archive && gridEl) {
  let activeYear = 'all';
  let activeCat = 'all';
  let visiblePhotos = [];
  let currentIndex = 0;
  let lastTrigger = null;

  const stage = lightbox?.querySelector('.stage');
  const captionEl = lightbox?.querySelector('.lb-caption');
  const lbCountEl = lightbox?.querySelector('.lb-count');
  const lbTagsEl = lightbox?.querySelector('.lb-tags');

  function openPhoto(idx, trigger) {
    if (!lightbox || !visiblePhotos.length) return;
    lastTrigger = trigger;
    showPhoto(idx);
    lightbox.showModal();
  }

  function showPhoto(idx) {
    currentIndex = (idx + visiblePhotos.length) % visiblePhotos.length;
    const item = visiblePhotos[currentIndex];
    const img = document.createElement('img');
    img.src = item.full;
    img.alt = item.title;
    img.width = item.w;
    img.height = item.h;
    stage.replaceChildren(img);
    captionEl.textContent = item.caption;
    lbCountEl.textContent = `${currentIndex + 1} / ${visiblePhotos.length}`;
    if (lbTagsEl) {
      lbTagsEl.innerHTML = `<span class="status-tag">${item.year}</span><span class="status-tag">${item.categoryLabel}</span><span class="scope-tag">${item.scope}</span>`;
    }
  }

  function renderVideoSection() {
    if (!videoWrap) return;
    const showVideo =
      (activeYear === 'all' || activeYear === archive.video.year) &&
      (activeCat === 'all' || activeCat === 'video');
    videoWrap.hidden = !showVideo;
  }

  function render() {
    renderVideoSection();
    const showPhotos = activeCat !== 'video';
    visiblePhotos = showPhotos
      ? archive.photos.filter(
          (p) =>
            (activeYear === 'all' || p.year === activeYear) &&
            (activeCat === 'all' || p.category === activeCat)
        )
      : [];

    const videoShown = !videoWrap?.hidden ? 1 : 0;
    const totalShown = visiblePhotos.length + videoShown;
    if (countEl) {
      const parts = [];
      if (visiblePhotos.length) parts.push(`${visiblePhotos.length} foto`);
      if (videoShown) parts.push('1 video');
      countEl.textContent = totalShown
        ? `Menampilkan ${parts.join(' & ')}`
        : 'Tidak ada dokumentasi pada filter ini';
    }

    if (!showPhotos) {
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      return;
    }

    gridEl.hidden = false;
    if (!visiblePhotos.length) {
      gridEl.innerHTML = `
        <div class="archive-empty" style="grid-column:1 / -1">
          <h3>Dokumentasi belum tersedia</h3>
          <p>Belum ada arsip foto untuk kombinasi tahun dan kategori yang dipilih. Coba pilih filter lain atau tampilkan semua.</p>
        </div>`;
      return;
    }

    gridEl.innerHTML = visiblePhotos
      .map(
        (p, i) => `
      <button type="button" class="arch-card" data-idx="${i}">
        <span class="arch-media">
          <img src="${p.thumb}" alt="${p.title}" loading="lazy" width="${p.tw}" height="${p.th}">
          <span class="arch-year">${p.year}</span>
        </span>
        <span class="arch-info">
          <span class="arch-tags">
            <span class="status-tag">${p.categoryLabel}</span>
            <span class="scope-tag">${p.scope}</span>
          </span>
          <h3>${p.title}</h3>
          <p>${p.caption}</p>
        </span>
      </button>`
      )
      .join('');

    gridEl.querySelectorAll('.arch-card').forEach((card) => {
      card.addEventListener('click', () => openPhoto(Number(card.dataset.idx), card));
    });
  }

  yearBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeYear = btn.dataset.year;
      yearBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      render();
    });
  });

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      catBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      render();
    });
  });

  lightbox?.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => showPhoto(currentIndex + Number(btn.dataset.step)));
  });

  lightbox?.querySelector('[data-close]')?.addEventListener('click', () => lightbox.close());
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  lightbox?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
    if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  });
  lightbox?.addEventListener('close', () => {
    lastTrigger?.focus();
  });

  // Allow direct hash jump e.g. #video
  if (window.location.hash === '#video') {
    activeCat = 'video';
    catBtns.forEach((b) => {
      const isActive = b.dataset.cat === 'video';
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', String(isActive));
    });
  }

  render();
}
