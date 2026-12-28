const pano = document.querySelector('.pano');
const canMove = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

if (pano) {
  let x = 0;
  let y = 0;
  let frame = 0;

  const paint = () => {
    frame = 0;
    pano.style.setProperty('--x', x.toFixed(3));
    pano.style.setProperty('--y', y.toFixed(3));
  };

  const queue = () => {
    if (canMove.matches && !frame) frame = requestAnimationFrame(paint);
  };

  pano.addEventListener('pointermove', (e) => {
    if (!canMove.matches || window.innerWidth < 1024) return;
    const box = pano.getBoundingClientRect();
    x = (e.clientX - box.left) / box.width - 0.5;
    y = (e.clientY - box.top) / box.height - 0.5;
    queue();
  });

  pano.addEventListener('pointerleave', () => {
    x = 0;
    y = 0;
    queue();
  });
}
