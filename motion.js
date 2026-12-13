/* =====================================================================
   4X Agency — motion layer (shared by every page)
   Hook elements up with data attributes:
     data-nav          menu bar (hide on scroll down, show on scroll up)
     data-split        heading: words slide up from behind a mask
     data-stagger      group: children enter one after another
     data-draw         line that draws itself
     data-stack        card that rises and settles as it scrolls in
     data-scrub        text that lights up word by word while scrolling
     data-hero-out     hero content that blurs and lifts away on scroll
     data-img-reveal   image wrapper: wipe-up reveal + scroll parallax
     data-tilt         3D tilt toward the cursor
     data-spotlight    soft glow that follows the cursor
     data-magnetic     button that leans toward the cursor
     data-depth="n"    background layer that drifts with the mouse
     data-wave         <canvas> for the interactive dot wave
   ===================================================================== */
(() => {
  const root = document.documentElement;
  window.__motionReady = true;
  if (!root.classList.contains('js-motion')) return; // reduced motion: leave everything still

  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- Split headings into masked words ---------- */
  $$('[data-split]').forEach((el) => {
    if (!el.querySelector('.m-mask')) {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((w, i) => {
        const mask = document.createElement('span');
        mask.className = 'm-mask';
        const word = document.createElement('span');
        word.className = 'm-word';
        word.textContent = w;
        mask.append(word);
        el.append(mask);
        if (i < words.length - 1) el.append(' ');
      });
    }
    const base = parseFloat(el.dataset.splitDelay || 0);
    $$('.m-word', el).forEach((w, i) => w.style.setProperty('--d', `${base + i * 0.09}s`));
  });

  /* ---------- Stagger: number the children ---------- */
  $$('[data-stagger]').forEach((el) => {
    [...el.children].forEach((c, i) => c.style.setProperty('--i', i));
  });

  /* ---------- Reveal when scrolled into view ----------
     Checked by position on every scroll frame, so anything the visitor jumps past
     (a fast scroll, a #link) is revealed too instead of being left hidden. */
  let pendingReveals = $$('[data-split], [data-stagger], [data-draw], [data-img-reveal]');
  const reveal = (el) => {
    el.classList.add('is-in');
    if (el.hasAttribute('data-stagger')) {
      // Once each child has arrived, hand it back to its own hover transitions.
      [...el.children].forEach((c, i) => setTimeout(() => c.setAttribute('data-done', ''), 1000 + i * 90));
    }
  };
  const checkReveals = (vh) => {
    if (!pendingReveals.length) return;
    pendingReveals = pendingReveals.filter((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) { reveal(el); return false; }
      return true;
    });
  };

  /* ---------- Scroll-lit words: wrap each word, keep links and bold text intact ---------- */
  const scrubs = $$('[data-scrub]').map((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(part); return; }
        const s = document.createElement('span');
        s.className = 'sw';
        s.textContent = part;
        frag.append(s);
      });
      n.replaceWith(frag);
    });
    return { el, words: $$('.sw', el), last: -1 };
  });

  /* ---------- Scroll progress bar ---------- */
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);

  const nav = document.querySelector('[data-nav]');
  const heroOut = document.querySelector('[data-hero-out]');
  const stacks = $$('[data-stack]');
  const parallaxImgs = $$('[data-img-reveal] img');
  const fills = $$('[data-fill]'); // timeline lines that fill as you scroll
  let lastY = scrollY;

  /* ---------- Everything tied to scroll position, run once per frame ---------- */
  function onScroll() {
    const y = scrollY;
    const vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;

    bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    checkReveals(vh);

    if (nav) {
      nav.classList.toggle('is-scrolled', y > 20);
      const goingDown = y > lastY;
      if (Math.abs(y - lastY) > 4) {
        nav.classList.toggle('is-hidden', goingDown && y > 160 && !nav.matches(':focus-within'));
      }
    }
    lastY = y;

    if (heroOut) {
      const p = clamp(y / (vh * 0.9));
      if (p <= 0) {
        heroOut.style.transform = heroOut.style.opacity = heroOut.style.filter = '';
      } else {
        heroOut.style.transform = `translateY(${-p * 70}px) scale(${1 - p * 0.07})`;
        heroOut.style.opacity = String(1 - p * 0.9);
        heroOut.style.filter = `blur(${p * 8}px)`;
      }
    }

    stacks.forEach((el) => {
      const r = el.getBoundingClientRect();
      const q = clamp((vh - r.top) / (vh * 0.65));
      const e = 1 - Math.pow(1 - q, 3);
      if (q >= 1) {
        el.style.transform = el.style.opacity = '';
      } else {
        el.style.transform = `translateY(${(1 - e) * 90}px) scale(${0.88 + 0.12 * e})`;
        el.style.opacity = String(0.2 + 0.8 * e);
      }
    });

    scrubs.forEach((s) => {
      const r = s.el.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.3 + r.height));
      const n = s.words.length;
      const head = p * (n + 6);
      if (Math.abs(head - s.last) < 0.05) return;
      s.last = head;
      s.words.forEach((w, i) => { w.style.opacity = String(0.15 + 0.85 * clamp((head - i) / 6)); });
    });

    fills.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      el.style.transform = `scaleY(${clamp((vh * 0.6 - r.top) / r.height)})`;
    });

    parallaxImgs.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1 around the screen centre
      img.style.setProperty('--py', `${clamp(offset, -1, 1) * -22}px`);
    });
  }

  let ticking = false;
  const requestScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; onScroll(); });
  };
  addEventListener('scroll', requestScroll, { passive: true });
  addEventListener('resize', requestScroll);
  onScroll();

  /* ---------- Pointer-driven effects (desktop only) ---------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / innerWidth * 2 - 1;
    mouse.ny = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });

  if (finePointer) {
    // Spotlight on cards
    $$('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // 3D tilt
    $$('[data-tilt]').forEach((el) => {
      const max = parseFloat(el.dataset.tilt || 8);
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 0.15s ease-out';
        el.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transition = 'transform 0.8s cubic-bezier(0.19, 1, 0.22, 1)';
        el.style.transform = '';
      });
    });
  }

  // Magnetic buttons + mouse-depth background, eased every frame
  const magnets = finePointer ? $$('[data-magnetic]').map((el) => {
    // A finished entrance animation would otherwise hold the transform in place.
    el.addEventListener('animationend', () => { el.style.animation = 'none'; }, { once: true });
    return { el, x: 0, y: 0, tx: 0, ty: 0 };
  }) : [];
  magnets.forEach((m) => {
    m.el.addEventListener('pointermove', (e) => {
      const r = m.el.getBoundingClientRect();
      m.tx = (e.clientX - (r.left + r.width / 2)) * 0.3;
      m.ty = (e.clientY - (r.top + r.height / 2)) * 0.4;
    });
    m.el.addEventListener('pointerleave', () => { m.tx = 0; m.ty = 0; });
  });

  const layers = finePointer ? $$('[data-depth]').map((el) => ({ el, d: parseFloat(el.dataset.depth) || 20, x: 0, y: 0 })) : [];

  (function loop() {
    magnets.forEach((m) => {
      m.x = lerp(m.x, m.tx, 0.18);
      m.y = lerp(m.y, m.ty, 0.18);
      if (Math.abs(m.x) < 0.05 && Math.abs(m.y) < 0.05 && m.tx === 0 && m.ty === 0) {
        if (m.el.style.transform) m.el.style.transform = '';
      } else {
        m.el.style.transform = `translate(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px)`;
      }
    });
    layers.forEach((l) => {
      l.x = lerp(l.x, mouse.nx * l.d, 0.05);
      l.y = lerp(l.y, mouse.ny * l.d, 0.05);
      l.el.style.transform = `translate3d(${l.x.toFixed(2)}px, ${l.y.toFixed(2)}px, 0)`;
    });
    if (magnets.length || layers.length) requestAnimationFrame(loop);
  })();

  /* ---------- Interactive dot wave ---------- */
  const canvas = document.querySelector('canvas[data-wave]');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const COLS = 72, ROWS = 26;
    let w = 0, h = 0, visible = true;
    const cur = { x: -999, y: -999, s: 0 };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', resize);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

    const start = performance.now();
    const draw = (now) => {
      requestAnimationFrame(draw);
      if (!visible || !w) return;
      const t = (now - start) / 1000;
      const r = canvas.getBoundingClientRect();
      const inside = mouse.x >= r.left && mouse.x <= r.right && mouse.y >= r.top && mouse.y <= r.bottom;
      const mx = mouse.x - r.left, my = mouse.y - r.top;
      if (cur.x === -999) { cur.x = mx; cur.y = my; }
      cur.x = lerp(cur.x, mx, 0.1);
      cur.y = lerp(cur.y, my, 0.1);
      cur.s = lerp(cur.s, inside && finePointer ? 1 : 0, 0.06);

      ctx.clearRect(0, 0, w, h);
      const light = root.dataset.theme === 'light';

      // Wine glow that follows the cursor
      if (cur.s > 0.01) {
        const g = ctx.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, 220);
        g.addColorStop(0, `rgba(99, 3, 38, ${(light ? 0.16 : 0.45) * cur.s})`);
        g.addColorStop(1, 'rgba(99, 3, 38, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      for (let j = 0; j < ROWS; j++) {
        const z = 0.7 + (j / (ROWS - 1)) * 3.6;          // distance from the viewer
        for (let i = 0; i < COLS; i++) {
          const x = -3 + (i / (COLS - 1)) * 6;
          const y = 0.13 * Math.sin(x * 1.5 + t * 0.7) * Math.cos(z * 1.7 - t * 0.5)
                  + 0.05 * Math.sin((x + z) * 3 + t * 1.1);
          let sx = w / 2 + (x / z) * w * 0.5;
          let sy = h * 0.08 + ((0.95 - y) / z) * h * 0.62;
          if (sx < -10 || sx > w + 10) continue;
          const dx = sx - cur.x, dy = sy - cur.y;
          const bump = Math.exp(-(dx * dx + dy * dy) / (2 * 95 * 95)) * cur.s;
          sy -= bump * 26;
          const size = (1.5 / z) * (1 + bump * 1.4);
          const a = clamp(1.15 / z, 0.1, 0.85) * 0.6 + bump * 0.4;
          // slate (#58707A) warming toward white under the cursor (toward wine #630326 in light mode)
          const cr = Math.round(88 + (light ? 11 : 167) * bump), cg = Math.round(112 + (light ? -109 : 143) * bump), cb = Math.round(122 + (light ? -84 : 133) * bump);
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${a})`;
          ctx.beginPath();
          ctx.arc(sx, sy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    requestAnimationFrame(draw);
  }
})();
