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
  // Seksi tambahan yang ikut menyalakan link yang sama (mis. #acara -> "Frozen & Acara").
  const alias: Record<string, string> = {};
  links.forEach((a) => a.dataset.spyAlso && (alias[a.dataset.spyAlso] = a.dataset.spy!));
  const ids = [...new Set([...links].map((a) => a.dataset.spy!)), ...Object.keys(alias)];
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
      const id = ids.find((i) => visible.has(i)) ?? null;
      setActive(id && (alias[id] ?? id));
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
  // Satu slide per gesture sentuh: kibasan cepat yang melewati slide berikutnya dihentikan di sana.
  const step = () => {
    const li = track.querySelectorAll('li');
    return li.length > 1 ? li[1].offsetLeft - li[0].offsetLeft : track.clientWidth;
  };
  let start = 0;
  let locked = false;
  let gesture = false; // hanya selama gesture sentuh dan momentumnya, bukan untuk tombol ‹ ›
  let endTimer = 0;
  track.addEventListener('touchstart', () => {
    start = Math.round(track.scrollLeft / step()) * step();
    locked = false;
    gesture = true;
    clearTimeout(endTimer);
  }, { passive: true });
  track.addEventListener('touchend', () => {
    endTimer = window.setTimeout(() => (gesture = false), 1500);
  }, { passive: true });
  track.addEventListener('scroll', () => {
    const s = step();
    if (!gesture || locked || Math.abs(track.scrollLeft - start) <= s * 1.05) return;
    // Momentum melewati slide berikutnya: tahan di sana. Chrome bisa melanjutkan momentum
    // setelah kunci dilepas, jadi penjagaan tetap aktif sampai gesture selesai (gesture=false).
    locked = true;
    const target = start + Math.sign(track.scrollLeft - start) * s;
    track.style.overflowX = 'hidden';
    track.scrollTo({ left: target, behavior: 'instant' as ScrollBehavior });
    setTimeout(() => {
      track.style.overflowX = '';
      locked = false;
    }, 350);
  }, { passive: true });
  const arrows = document.querySelectorAll<HTMLButtonElement>('[data-slide]');
  const ends = () =>
    arrows.forEach((b) => {
      const back = Number(b.dataset.slide) < 0;
      b.disabled = back ? track.scrollLeft <= 4 : track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
    });
  track.addEventListener('scroll', ends, { passive: true });
  ends();
  arrows.forEach((b) =>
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
  let firstH = 0;

  const render = (fromPager = false) => {
    const cat = menu.querySelector<HTMLInputElement>('input[name="kategori"]:checked')?.value ?? 'andalan';
    const size = wide.matches ? 6 : Infinity;
    const list = items.filter((el) => (el.dataset.cats ?? '').split(' ').includes(cat));
    // Pager hanya untuk daftar panjang (> 9 item); daftar pendek ditampilkan utuh.
    const pages = cat === 'andalan' || cat === 'semua' || list.length <= 9 ? 1 : Math.ceil(list.length / size);
    page = Math.min(Math.max(page, 1), pages);
    items.forEach((el) => el.removeAttribute('data-off'));
    pager.hidden = pages <= 1;
    grid.style.minHeight = '';
    if (pages <= 1) {
      pager.textContent = '';
      return;
    }
    list.forEach((el, i) => {
      if (Math.floor(i / size) + 1 !== page) el.setAttribute('data-off', '');
    });
    // Tinggi grid dikunci setinggi halaman pertama supaya pager tidak melompat di halaman terakhir.
    if (page === 1) firstH = grid.offsetHeight;
    else if (firstH) grid.style.minHeight = `${firstH}px`;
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
    firstH = 0;
    render();
  });
  wide.addEventListener('change', () => render());
  render();
}

// Tombol WA melayang dan gelembung "Ada pertanyaan?".
// - Tombol menyingkir selama ada elemen interaktif di pojok kanan bawah, dan di layar < 1100px
//   juga selama hero masih di atas (sama di portrait dan landscape).
// - Gelembung tampil sekali per sesi: setelah 3 detik atau lewat hero, saat tombol terlihat.
//   Hilang sendiri setelah 7 detik, saat pengguna menggulir lagi, atau saat ditutup.
function waFloat() {
  const float = document.querySelector<HTMLElement>('.wa-float');
  const bubble = document.getElementById('wa-bubble');
  if (!float || !bubble || !('IntersectionObserver' in window)) return;
  const KEY = 'wk-wa-bubble-closed';
  let done = false;
  try {
    done = sessionStorage.getItem(KEY) === '1';
  } catch {}
  const narrow = matchMedia('(max-width: 1099px)');
  const hero = document.querySelector<HTMLElement>('.hero');
  const heroEnd = () => (hero ? hero.offsetTop + hero.offsetHeight * 0.6 : 0);
  const rights = new Map<Element, number>();
  let ready = false;
  let idle = true; // gelembung hanya muncul saat pengguna berhenti menggulir
  let idleTimer = 0;
  let shownAt = -1;
  let hideTimer = 0;

  const dismiss = () => {
    if (bubble.hidden && shownAt < 0) return;
    bubble.hidden = true;
    shownAt = -1;
    clearTimeout(hideTimer);
    done = true;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {}
  };
  const update = () => {
    const f = float.getBoundingClientRect();
    const left = bubble.hidden ? f.left : Math.min(f.left, bubble.getBoundingClientRect().left);
    let tucked = narrow.matches && scrollY < heroEnd();
    for (const r of rights.values()) if (r > left - 8) tucked = true;
    float.classList.toggle('is-tucked', tucked);
    if (tucked) {
      if (!bubble.hidden) dismiss();
    } else if (ready && idle && !done && bubble.hidden) {
      bubble.hidden = false;
      bubble.classList.add('is-in');
      float.classList.add('is-ping');
      shownAt = scrollY;
      hideTimer = window.setTimeout(dismiss, 7000);
      update();
    }
  };

  let io: IntersectionObserver | null = null;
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
        update();
      },
      { rootMargin: `-${Math.max(innerHeight - band, 0)}px 0px 0px 0px` },
    );
    document.querySelectorAll('main a, main button, main summary, main .chip, footer a').forEach((t) => io!.observe(t));
  };
  setup();
  let t = 0;
  addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(setup, 200);
  });
  addEventListener(
    'scroll',
    () => {
      if (shownAt >= 0 && Math.abs(scrollY - shownAt) > 80) dismiss();
      if (!ready && hero && scrollY > hero.offsetTop + hero.offsetHeight) ready = true;
      idle = false;
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        idle = true;
        update();
      }, 900);
      update();
    },
    { passive: true },
  );
  setTimeout(() => {
    ready = true;
    update();
  }, 3000);
  bubble.querySelector('button')?.addEventListener('click', () => {
    dismiss();
    float.querySelector<HTMLElement>('.wa-fab')?.focus();
  });
  update();
}

// Lightbox slide panduan brand (dialog bawaan: Escape menutup, fokus kembali ke slide).
function lightbox() {
  const box = document.getElementById('slide-box') as HTMLDialogElement | null;
  const img = box?.querySelector('img');
  const wrap = box?.querySelector<HTMLElement>('.lb-scroll');
  const full = box?.querySelector<HTMLAnchorElement>('.lb-full');
  if (!box || !img || !wrap) return;
  const opens = [...document.querySelectorAll<HTMLButtonElement>('.slide-open')];
  const count = box.querySelector<HTMLElement>('.lb-count');
  const steps = box.querySelectorAll<HTMLButtonElement>('[data-step]');
  let cur = 0;
  const show = (i: number) => {
    cur = Math.max(0, Math.min(opens.length - 1, i));
    const b = opens[cur];
    img.src = b.dataset.full ?? '';
    img.alt = b.querySelector('img')?.alt ?? '';
    if (full) full.href = img.src;
    if (count) count.textContent = `${cur + 1} / ${opens.length}`;
    steps.forEach((s) => (s.disabled = cur + Number(s.dataset.step) < 0 || cur + Number(s.dataset.step) >= opens.length));
    wrap.classList.remove('is-zoom');
    wrap.scrollLeft = 0;
  };
  opens.forEach((b, i) =>
    b.addEventListener('click', () => {
      show(i);
      box.showModal();
    }),
  );
  steps.forEach((s) => s.addEventListener('click', () => show(cur + Number(s.dataset.step))));
  box.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowRight') show(cur + 1);
    if (ev.key === 'ArrowLeft') show(cur - 1);
  });
  // Saat lightbox ditutup, carousel ikut ke slide terakhir yang dilihat.
  box.addEventListener('close', () => opens[cur]?.scrollIntoView({ block: 'nearest', inline: 'start' }));
  img.addEventListener('click', () => wrap.classList.toggle('is-zoom'));
  box.addEventListener('click', (ev) => {
    if (ev.target === box) box.close();
  });
  box.querySelector('.lb-close')?.addEventListener('click', () => box.close());
}

// Beri giliran ke browser di antara langkah supaya tidak ada satu long task besar.
const yieldMain = () => new Promise<void>((r) => setTimeout(r, 0));

export function boot() {
  // Langkah yang mengubah tampilan awal tetap dijalankan sebelum frame pertama.
  revealFallback();
  menuPager();
  // Sisanya (termasuk Lenis yang membaca ukuran halaman) setelah frame pertama tergambar,
  // supaya tidak memaksa layout sebelum hero tampil.
  requestAnimationFrame(() =>
    setTimeout(async () => {
      for (const step of [startLenis, anchors, navSpy, waFloat, countUp, lightbox, slider]) {
        step();
        await yieldMain();
      }
    }, 0),
  );
}
