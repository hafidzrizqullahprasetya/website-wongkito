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
  const toggle = document.querySelector<HTMLElement>('.nav-toggle');
  pop?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => pop.hidePopover?.()));
  // Ikon hamburger jadi X; Escape dan ketuk di luar menutup lewat popover bawaan browser.
  pop?.addEventListener('toggle', (ev) => {
    const open = (ev as ToggleEvent).newState === 'open';
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  });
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

// Pagination grid menu: 6 kartu per halaman mulai 2 kolom; di mobile daftar biasa tanpa halaman.
// Kategori Andalan tidak dipecah karena tata letaknya kartu unggulan + 4 kartu.
function menuPager() {
  const menu = document.querySelector<HTMLElement>('.menu');
  const grid = menu?.querySelector<HTMLElement>('.menu-grid');
  const pager = menu?.querySelector<HTMLElement>('[data-pager]');
  const status = menu?.querySelector<HTMLElement>('[data-pager-status]');
  if (!menu || !grid || !pager || !status) return;
  const items = [...grid.children] as HTMLElement[];
  const wide = matchMedia('(min-width: 640px)');
  let page = 1;

  const render = (fromPager = false) => {
    const cat = menu.querySelector<HTMLInputElement>('input[name="kategori"]:checked')?.value ?? 'andalan';
    const size = wide.matches ? 6 : Infinity;
    const list = items.filter((el) => (el.dataset.cats ?? '').split(' ').includes(cat));
    const pages = cat === 'andalan' ? 1 : Math.ceil(list.length / size);
    page = Math.min(Math.max(page, 1), pages);
    items.forEach((el) => el.removeAttribute('data-off'));
    pager.hidden = pages <= 1;
    if (pages <= 1) {
      pager.textContent = '';
      return;
    }
    list.forEach((el, i) => {
      if (Math.floor(i / size) + 1 !== page) el.setAttribute('data-off', '');
    });
    const from = (page - 1) * size + 1;
    const to = Math.min(page * size, list.length);
    const btn = (label: string, go: number, aria: string, extra = '') =>
      `<button type="button" data-go="${go}" aria-label="${aria}"${extra}>${label}</button>`;
    let html = btn('‹', page - 1, 'Halaman sebelumnya', page === 1 ? ' disabled' : '');
    for (let n = 1; n <= pages; n++) html += btn(String(n), n, `Halaman ${n}`, n === page ? ' aria-current="page"' : '');
    html += btn('›', page + 1, 'Halaman berikutnya', page === pages ? ' disabled' : '');
    html += `<span class="count" aria-hidden="true">${from}–${to} dari ${list.length}</span>`;
    pager.innerHTML = html;
    if (fromPager) status.textContent = `Menampilkan menu ${from} sampai ${to} dari ${list.length}`;
  };

  pager.addEventListener('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLButtonElement>('button[data-go]');
    if (!b || b.disabled) return;
    page = Number(b.dataset.go);
    render(true);
    // Tombol lama sudah diganti: kembalikan fokus ke panah yang sama (bila masih aktif) atau ke halaman aktif.
    const aria = b.getAttribute('aria-label') ?? '';
    const arrow = aria.startsWith('Halaman s') || aria.startsWith('Halaman b')
      ? pager.querySelector<HTMLButtonElement>(`button[aria-label="${aria}"]:not(:disabled)`)
      : null;
    (arrow ?? pager.querySelector<HTMLButtonElement>('button[aria-current]'))?.focus({ preventScroll: true });
    // Kembali ke atas grid kalau bagian atasnya sudah tergulir lewat.
    const navH = document.querySelector<HTMLElement>('[data-nav]')?.offsetHeight ?? 0;
    const top = menu.querySelector<HTMLElement>('.filter')?.getBoundingClientRect().top ?? 0;
    if (top < navH) {
      const target = menu.querySelector<HTMLElement>('.filter')!;
      if (lenis) lenis.scrollTo(target);
      else target.scrollIntoView({ block: 'start' });
    }
  });
  menu.addEventListener('change', (ev) => {
    if ((ev.target as HTMLInputElement).name !== 'kategori') return;
    page = 1;
    render();
  });
  wide.addEventListener('change', () => render());
  render();
}

// Gelembung "Ada pertanyaan?" di samping tombol WA: muncul setelah 3 detik atau setelah
// melewati hero, bisa ditutup (diingat selama sesi). Tanpa JS hanya tombolnya yang tampil.
function waBubble() {
  const bubble = document.getElementById('wa-bubble');
  if (!bubble) return;
  const KEY = 'wk-wa-bubble-closed';
  try {
    if (sessionStorage.getItem(KEY) === '1') return;
  } catch {}
  const hero = document.querySelector<HTMLElement>('.hero');
  const limit = hero ? hero.offsetTop + hero.offsetHeight : innerHeight / 2;
  const show = () => {
    clearTimeout(timer);
    removeEventListener('scroll', onScroll);
    bubble.hidden = false;
    bubble.classList.add('is-in');
    bubble.parentElement?.classList.add('is-ping');
    refreshTuck();
  };
  const onScroll = () => {
    if (scrollY > limit) show();
  };
  const timer = setTimeout(show, 3000);
  addEventListener('scroll', onScroll, { passive: true });
  bubble.querySelector('button')?.addEventListener('click', () => {
    bubble.hidden = true;
    refreshTuck();
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
    bubble.parentElement?.querySelector<HTMLElement>('.wa-fab')?.focus();
  });
}

// Tombol WA menyingkir selama ada tombol halaman di area pojok kanan bawah,
// supaya CTA lebar penuh di layar sempit tidak tertutup.
let refreshTuck = () => {};
function waTuck() {
  const float = document.querySelector<HTMLElement>('.wa-float');
  if (!float || !('IntersectionObserver' in window)) return;
  const bubble = document.getElementById('wa-bubble');
  const targets = document.querySelectorAll<HTMLElement>('main .btn, main .chip, main button, footer .btn');
  // Tombol yang sedang berada di pita bawah layar, dengan tepi kanannya (tidak berubah saat scroll vertikal).
  const rights = new Map<Element, number>();
  let io: IntersectionObserver | null = null;
  refreshTuck = () => {
    const f = float.getBoundingClientRect();
    const left = bubble && !bubble.hidden ? Math.min(f.left, bubble.getBoundingClientRect().left) : f.left;
    let hit = false;
    for (const r of rights.values()) if (r > left - 8) hit = true;
    float.classList.toggle('is-tucked', hit);
  };
  const setup = () => {
    io?.disconnect();
    rights.clear();
    const band = 16 + 56 + 16; // tinggi zona tombol WA
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) rights.set(e.target, e.boundingClientRect.right);
          else rights.delete(e.target);
        }
        refreshTuck();
      },
      { rootMargin: `-${Math.max(innerHeight - band, 0)}px 0px 0px 0px` },
    );
    targets.forEach((t) => io!.observe(t));
  };
  setup();
  let t = 0;
  addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(setup, 200);
  });
}

// Lightbox slide panduan brand (dialog bawaan: Escape menutup, fokus kembali ke slide).
function lightbox() {
  const box = document.getElementById('slide-box') as HTMLDialogElement | null;
  const img = box?.querySelector('img');
  if (!box || !img) return;
  document.querySelectorAll<HTMLButtonElement>('.slide-open').forEach((b) =>
    b.addEventListener('click', () => {
      img.src = b.dataset.full ?? '';
      img.alt = b.querySelector('img')?.alt ?? '';
      box.showModal();
    }),
  );
  box.addEventListener('click', (ev) => {
    if (ev.target === box) box.close();
  });
  box.querySelector('.lb-close')?.addEventListener('click', () => box.close());
}

function init() {
  anchors();
  lightbox();
  waBubble();
  waTuck();
  menuPager();
  revealFallback();
  navSpy();
  countUp();
  slider();
}

export function boot() {
  startLenis();
  init();
}
