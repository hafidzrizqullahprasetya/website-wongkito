import Lenis from 'lenis';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollDriven = () => CSS.supports('animation-timeline: view()');

let lenis: Lenis | null = null;

function startLenis() {
  if (lenis || reduced()) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.12 });
}

// Tautan ke #id di halaman yang sama: gulir (halus bila Lenis aktif) lalu pindahkan fokus
// ke target, supaya skip link dan menu navbar juga berguna bagi pengguna keyboard.
function anchors() {
  document.addEventListener('click', (ev) => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = (ev.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || !a.hash || a.origin !== location.origin || a.pathname !== location.pathname) return;
    const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!target) return;
    ev.preventDefault();
    history.pushState(null, '', a.hash);
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
      target.setAttribute('data-anchor-target', '');
    }
    // Jarak navbar sticky diambil dari scroll-padding-top di CSS (Lenis dan scrollIntoView sama-sama membacanya).
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ block: 'start' });
    target.focus({ preventScroll: true });
  });
}

// Fallback IntersectionObserver bila animation-timeline: view() belum didukung.
function revealFallback() {
  if (scrollDriven() || reduced()) return;
  document.documentElement.classList.add('io');
  const items = document.querySelectorAll('.reveal, .stagger > *, .shift-dark');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  items.forEach((el) => io.observe(el));
}

// Navbar: garis bawah saat menggulir + tautan seksi aktif.
function navSpy() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const links = nav.querySelectorAll<HTMLAnchorElement>('[data-spy]');
  const ids = [...new Set([...links].map((a) => a.dataset.spy!))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  if (!sections.length) return;
  const setActive = (id: string | null) =>
    links.forEach((a) => {
      const on = a.dataset.spy === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  const visible = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
      setActive(ids.find((id) => visible.has(id)) ?? null);
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  sections.forEach((s) => io.observe(s));

  const pop = document.getElementById('nav-pop');
  pop?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => pop.hidePopover?.()));
}

// Angka rating naik dari 0 saat terlihat.
function countUp() {
  if (reduced()) return;
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const target = parseFloat(el.dataset.count!);
        const prefix = el.dataset.prefix ?? '';
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min((t - t0) / 1100, 1);
          const v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = prefix + v.toFixed(1).replace('.', ',');
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => io.observe(el));
}

// Tombol geser carousel panduan brand.
function slider() {
  const track = document.getElementById('slides');
  if (!track) return;
  document.querySelectorAll<HTMLButtonElement>('[data-slide]').forEach((b) =>
    b.addEventListener('click', () => {
      const card = track.querySelector('li');
      const dx = (card?.getBoundingClientRect().width ?? 300) + 24;
      track.scrollBy({ left: Number(b.dataset.slide) * dx, behavior: reduced() ? 'auto' : 'smooth' });
    }),
  );
}

function init() {
  anchors();
  revealFallback();
  navSpy();
  countUp();
  slider();
}

export function boot() {
  startLenis();
  init();
}
