/** Relieve que se ilumina bajo el puntero (solo ratón). */
export function initLit(): void {
  if (matchMedia('(hover: none)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>('[data-lit]').forEach((box) => {
    const svg = box.querySelector('svg.rl');
    if (!svg) return;

    const layer = document.createElement('div');
    layer.className = 'lit';
    layer.setAttribute('aria-hidden', 'true');
    layer.appendChild(svg.cloneNode(true));
    svg.after(layer);

    const radius = 200;
    // x, y, r son los valores actuales; tx, ty, tr, el destino. Cada cuadro se acercan un poco.
    let x = 0, y = 0, r = 0;
    let tx = 0, ty = 0, tr = 0;
    let frame = 0;

    function loop(): void {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      r += (tr - r) * 0.14;
      layer.style.setProperty('--mx', x.toFixed(1) + 'px');
      layer.style.setProperty('--my', y.toFixed(1) + 'px');
      layer.style.setProperty('--lr', r.toFixed(1) + 'px');
      const moving = Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4 || Math.abs(tr - r) > 0.5;
      frame = moving ? requestAnimationFrame(loop) : 0;
    }
    const go = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };

    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = box.getBoundingClientRect();
      if (tr === 0) {
        x = e.clientX - b.left;
        y = e.clientY - b.top;
      }
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      tr = radius;
      go();
    });
    box.addEventListener('pointerleave', () => {
      tr = 0;
      go();
    });
  });
}
