/** Logo: va del centro del hero a su sitio a la izquierda al desplazarse (solo con riel, ≥1280px). */
export function initLogo(): void {
  const logo = document.querySelector<HTMLElement>('.nav--split .nav__logo');
  if (!logo) return;

  const wide = matchMedia('(min-width: 1280px)');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dx = 0;
  let ticking = false;

  function update(): void {
    ticking = false;
    if (!wide.matches || reduceMotion) {
      logo!.style.transform = '';
      return;
    }
    const p = Math.max(0, Math.min(1, scrollY / (innerHeight * 0.9)));
    const eased = 1 - Math.pow(1 - p, 3);
    logo!.style.transform = `translateX(${(dx * (1 - eased)).toFixed(1)}px)`;
  }

  function measure(): void {
    logo!.style.transform = 'none';
    const r = logo!.getBoundingClientRect();
    dx = innerWidth / 2 - r.width / 2 - r.left;
    update();
  }

  function request(): void {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', measure);
  // El ancho del logo depende de la fuente: se mide otra vez cuando carga.
  void document.fonts?.ready.then(measure);
  measure();
}
