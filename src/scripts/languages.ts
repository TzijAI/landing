/** Idiomas: el nombre del idioma cambia con una transición de pixeleado. */

const LANGUAGES = [
  'Kʼicheʼ', 'Achiʼ', 'Akateko', 'Awakateko', 'Chʼortiʼ', 'Chuj', 'Itzaʼ', 'Ixil', 'Poptiʼ',
  'Kaqchikel', 'Mam', 'Mopan', 'Poqomam', 'Poqomchiʼ', 'Qʼanjobʼal', 'Qʼeqchiʼ', 'Sakapulteco',
  'Sipakapense', 'Tektiteko', 'Tzʼutujil', 'Uspanteko', 'Chalchiteko', 'Tseltal', 'Tsotsil',
  'Chʼol', 'Huasteco', 'Tojolabʼal', 'Chontal de Tabasco', 'Lacandón', 'Qatoʼk', 'Maayatʼaan',
];

const INTERVAL_MS = 3400;
const FRAME_MS = 42;
// Tamaño del "pixel" en cada cuadro: sube hasta 16 y baja a 1.
const PIXEL_SIZES = [2, 3, 5, 8, 12, 16, 12, 8, 5, 3, 2, 1];

const dpr = Math.min(2, window.devicePixelRatio || 1);

/** Cambia el texto de `el` a `next` con el efecto de pixeleado y llama a `done` al terminar. */
function pixelate(el: HTMLElement, next: string, done: () => void): void {
  const style = getComputedStyle(el);
  const old = el.textContent ?? '';

  const measure = document.createElement('canvas').getContext('2d')!;
  measure.font = style.font;
  const w = Math.ceil(Math.max(measure.measureText(old).width, measure.measureText(next).width)) + 2;
  const h = Math.ceil(el.getBoundingClientRect().height) || 24;

  // `off` tiene el texto nítido; `small` lo reduce; `visible` lo vuelve a ampliar sin suavizar.
  const off = document.createElement('canvas');
  off.width = w * dpr;
  off.height = h * dpr;
  const offCtx = off.getContext('2d')!;
  offCtx.scale(dpr, dpr);
  offCtx.font = style.font;
  offCtx.fillStyle = style.color;
  offCtx.textBaseline = 'middle';

  const visible = document.createElement('canvas');
  visible.width = w * dpr;
  visible.height = h * dpr;
  visible.setAttribute('aria-hidden', 'true');
  visible.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;image-rendering:pixelated;pointer-events:none`;
  const visibleCtx = visible.getContext('2d')!;
  visibleCtx.imageSmoothingEnabled = false;

  const small = document.createElement('canvas');
  const smallCtx = small.getContext('2d')!;

  const previous = { color: el.style.color };
  el.style.position = 'relative';
  el.style.display = 'inline-block';
  el.style.minWidth = w + 'px';
  el.style.color = 'transparent';
  el.appendChild(visible);

  let step = 0;
  function frame(): void {
    const size = PIXEL_SIZES[step];
    offCtx.clearRect(0, 0, w, h);
    // A mitad de la animación el texto viejo se cambia por el nuevo.
    offCtx.fillText(step < PIXEL_SIZES.length / 2 ? old : next, 0, h / 2 + 1);

    small.width = Math.max(1, Math.ceil(w / size));
    small.height = Math.max(1, Math.ceil(h / size));
    smallCtx.imageSmoothingEnabled = true;
    smallCtx.drawImage(off, 0, 0, small.width, small.height);

    visibleCtx.clearRect(0, 0, visible.width, visible.height);
    visibleCtx.drawImage(small, 0, 0, visible.width, visible.height);

    step++;
    if (step < PIXEL_SIZES.length) {
      setTimeout(frame, FRAME_MS);
      return;
    }
    visible.remove();
    el.textContent = next;
    el.style.color = previous.color;
    el.style.minWidth = '';
    el.style.display = '';
    el.style.position = '';
    done();
  }
  frame();
}

export function initLanguages(): void {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-lang]')];
  if (!targets.length) return;
  // Con movimiento reducido se queda el primer idioma.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let index = 0;
  let busy = false;

  setInterval(() => {
    if (busy || document.hidden) return;
    busy = true;
    index = (index + 1) % LANGUAGES.length;
    let pending = targets.length;
    const finished = () => {
      if (--pending === 0) busy = false;
    };
    targets.forEach((el) => pixelate(el, LANGUAGES[index], finished));
  }, INTERVAL_MS);
}
