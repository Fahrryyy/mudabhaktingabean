const shots = [...document.querySelectorAll('.shot')];
const lightbox = document.querySelector('.lightbox');

if (shots.length && lightbox) {
  const stage = lightbox.querySelector('.stage');
  const captionEl = lightbox.querySelector('.lb-caption');
  const countEl = lightbox.querySelector('.lb-count');
  let current = 0;
  let lastTrigger = null;

  const show = (index) => {
    current = (index + shots.length) % shots.length;
    const btn = shots[current];
    const source = btn.querySelector('img');
    const img = document.createElement('img');
    img.src = btn.dataset.full || source.currentSrc || source.src;
    img.alt = source.alt || '';
    stage.replaceChildren(img);
    captionEl.textContent = btn.dataset.caption || source.alt || '';
    countEl.textContent = `${current + 1} / ${shots.length}`;
  };

  shots.forEach((shot, i) => {
    shot.addEventListener('click', () => {
      lastTrigger = shot;
      show(i);
      lightbox.showModal();
    });
  });

  lightbox.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => show(current + Number(btn.dataset.step)));
  });

  lightbox.querySelector('[data-close]')?.addEventListener('click', () => lightbox.close());

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  lightbox.addEventListener('close', () => {
    lastTrigger?.focus();
  });
}
