/** Riel de índice: marca la sección activa y su progreso. */
export function initRail(): void {
  const rail = document.getElementById('rail');
  if (!rail) return;

  const links = [...rail.querySelectorAll<HTMLAnchorElement>('a')];
  const sections = links.map((a) => document.getElementById(a.dataset.s ?? ''));
  const hero = document.getElementById('hero');
  let ticking = false;

  function update(): void {
    ticking = false;
    const vh = innerHeight;
    const line = vh * 0.45;

    const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    rail!.classList.toggle('rail--on', heroBottom < vh * 0.6);

    let active = -1;
    sections.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top <= line) active = i;
    });

    links.forEach((a, i) => {
      if (i === active) {
        a.setAttribute('aria-current', 'true');
        const r = sections[i]!.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (line - r.top) / Math.max(r.height - vh * 0.1, 1)));
        a.style.setProperty('--rp', progress.toFixed(3));
      } else {
        a.removeAttribute('aria-current');
        a.style.setProperty('--rp', i < active ? '1' : '0');
      }
    });
  }

  function request(): void {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}
