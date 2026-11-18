/**
 * Hero: calcula el progreso de scroll (--p, 0 a 1) y lo escribe en #hero; casi todo lo demás es CSS.
 * Además mueve el efecto de grano del fondo (su API `__fx`) de verde a amarillo: los destellos
 * crecen y luego el fondo los alcanza.
 */

type Palette = Record<'bg' | 'surface' | 'ink' | 'accent', string>;
type Params = Record<'tint' | 'softness' | 'calm' | 'contrast', number>;

interface Fx {
  palette: Palette;
  params: Params;
  set(params: Params): void;
  setPalette(palette: Palette): void;
}

type FxStage = HTMLElement & { __fx?: Fx };

const YELLOW: Palette = { bg: '#e2aa33', surface: '#d39a2a', ink: '#0d1a17', accent: '#1d5c41' };
const YELLOW_MAX = 0.75;

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function hexToRgb(hex: string): number[] {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

function mixColors(a: string, b: string, t: number): string {
  const from = hexToRgb(a);
  const to = hexToRgb(b);
  const channels = from.map((v, i) => Math.round(v + (to[i] - v) * t).toString(16).padStart(2, '0'));
  return '#' + channels.join('');
}

export function initHero(): void {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const stage = hero.querySelector<FxStage>('.hero__stage');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let current = -1;
  let frame = 0;
  let base: { palette: Palette; params: Params } | null = null;

  function paint(p: number): void {
    const g = clamp01((p - 0.06) / 0.5);
    const bump = Math.sin(Math.PI * g);
    const t = clamp01((g - 0.15) / 0.85);
    const yellow = t * t * (3 - 2 * t) * YELLOW_MAX;

    // shortcut: en teléfonos el fondo es una imagen fija sin API; ahí entra un amarillo liso. Mejorar si el efecto llega a móvil
    const fx = stage?.__fx;
    if (!stage || !fx?.palette || !fx.params) {
      stage?.style.setProperty('--y', yellow.toFixed(3));
      return;
    }
    stage.style.setProperty('--y', '0');

    // Se guarda el estado inicial del efecto para interpolar siempre desde el mismo punto.
    base ??= {
      palette: { ...fx.palette },
      params: {
        tint: fx.params.tint,
        softness: fx.params.softness,
        calm: fx.params.calm,
        contrast: fx.params.contrast,
      },
    };
    const { palette, params } = base;

    fx.set({
      tint: params.tint + (1 - params.tint) * bump,
      softness: params.softness + (0.95 - params.softness) * bump,
      calm: params.calm + (0.15 - params.calm) * g,
      contrast: params.contrast + (0.45 - params.contrast) * g,
    });

    const mixed = {} as Palette;
    for (const key of Object.keys(YELLOW) as (keyof Palette)[]) {
      mixed[key] = mixColors(palette[key], YELLOW[key], yellow);
    }
    fx.setPalette(mixed);
  }

  function setProgress(p: number): void {
    p = clamp01(p);
    if (Math.abs(p - current) < 0.001) return;
    current = p;
    hero!.style.setProperty('--p', p.toFixed(3));
    paint(p);
  }

  function scrollProgress(): number {
    const rect = hero!.getBoundingClientRect();
    const travel = rect.height - innerHeight;
    return travel > 0 ? -rect.top / travel : 0;
  }

  function tick(): void {
    frame = 0;
    setProgress(scrollProgress());
  }

  function schedule(): void {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  // El efecto del fondo puede tardar en estar listo: se repinta unas veces al inicio.
  [400, 1200, 2500].forEach((ms) => setTimeout(() => paint(Math.max(current, 0)), ms));

  if (reduceMotion) {
    setProgress(0);
    return;
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  setProgress(0);
  schedule();
}
