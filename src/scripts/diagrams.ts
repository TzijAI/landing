/** Carga el módulo que dibuja los [data-diagram] cuando están por entrar en pantalla: diagram.js (91 KB) no se descarga antes. */
export function initDiagrams(): void {
  if (!document.querySelector('[data-diagram]')) return;

  // Una etiqueta <script> y no import(): Vite no deja importar archivos de public/ desde el código.
  const load = () => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/assets/diagrams/mount.js`;
    document.head.append(script);
  };

  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      load();
    },
    { rootMargin: '800px 0px' },
  );
  document.querySelectorAll('[data-diagram]').forEach((el) => observer.observe(el));
}
