/* =====================================================================
   4X Agency — shared site layer
   Load in <head> BEFORE the Tailwind script:
     <script src="site.js"></script>
   It provides the shared theme, the menu bar, the footer and form handling,
   so every page stays consistent.

   ✏️  EDIT HERE: contact details, social links and the form service.
   Leave a value as '' and the site shows a clearly labelled placeholder.
   ===================================================================== */
window.SITE_CONFIG = {
  // The live address. Used for search engines (canonical links, sitemap, schema). Change it when the domain is ready.
  siteUrl: 'https://hafsaashraf1010-commits.github.io/4x-agency/',
  areaServed: 'Worldwide', // where clients can be, for search engines (schema). e.g. 'Worldwide' or 'Pakistan'
  email: '',         // e.g. 'hello@4xagency.com'
  phone: '',          // e.g. '+92 300 1234567'
  instagram: 'https://www.instagram.com/4xagency.co/',
  linkedin: '',       // full URL
  facebook: '',       // full URL
  // FormSubmit (formsubmit.co): every form on the site is emailed here, including consultation bookings
  // with the payment screenshot attached. After you activate it, FormSubmit emails you a random string:
  // paste that string here instead of the address, so the address isn't visible in the website's code.
  formsubmit: 'hafsaashraf1010@gmail.com',
  formEndpoint: '',   // Optional: another form service URL. Leave empty when using formsubmit above.
  bookingEndpoint: '',// Optional alternative for bookings: Google Apps Script URL (../4x-agency-booking-backend/SETUP.md). Not used while formsubmit is set.
};
if (SITE_CONFIG.formsubmit && !SITE_CONFIG.formEndpoint) {
  SITE_CONFIG.formEndpoint = 'https://formsubmit.co/ajax/' + SITE_CONFIG.formsubmit;
}

(() => {
  const script = document.currentScript;
  const ROOT = new URL('.', script.src).href; // site root, so pages in sub-folders link correctly
  const CFG = window.SITE_CONFIG;
  // build/build.ps1 opens each page with ?prerender and saves the finished HTML into docs/.
  // Those built pages carry <html data-static>: their content is already there, so only behaviour is attached here.
  const PRERENDER = /[?&]prerender\b/.test(location.search);
  const STATIC = document.documentElement.hasAttribute('data-static');

  /* ---------- Theme: dark (default) or light, remembered on this device ---------- */
  const THEME_KEY = '4x-theme';
  const THEME_COLOR = { dark: '#0D0907', light: '#F6F4F1' };
  const storedTheme = () => { try { return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch { return 'dark'; } };
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  };
  if (!PRERENDER) setTheme(storedTheme()); // runs in <head>, so the page never flashes the wrong theme

  /* ---------- Pages. ready:false = not built yet: shown as "Soon", not linked ---------- */
  const PAGES = {
    home:            { href: 'index.html',             label: 'Home',                  ready: true },
    about:           { href: 'about.html',             label: 'About Us',              ready: true },
    services:        { href: 'services.html',          label: 'Services',              ready: true  },
    courses:         { href: 'courses.html',           label: 'Courses & Learning',    ready: true  },
    personalBranding:{ href: 'personal-branding.html', label: 'Personal Branding',     ready: true  },
    contentCreative: { href: 'content-creative.html',  label: 'Content & Creative',    ready: true  },
    portfolio:       { href: 'portfolio.html',         label: 'Portfolio',             ready: true  },
    process:         { href: 'process.html',           label: 'Our Process',           ready: true  },
    tools:           { href: 'tools.html',             label: 'Tools & Technologies',  ready: true  },
    whyUs:           { href: 'why-us.html',            label: 'Why Choose Us',         ready: true  },
    results:         { href: 'results.html',           label: 'Results',               ready: true  },
    testimonials:    { href: 'testimonials.html',      label: 'Testimonials',          ready: true  },
    consultation:    { href: 'consultation.html',      label: 'Consultation',          ready: true },
    contact:         { href: 'contact.html',           label: 'Contact',               ready: true },
  };

  const SERVICES = [
    ['performance-marketing', 'Performance Marketing'],
    ['social-media-management', 'Social Media Management'],
    ['website-development', 'Website Development'],
    ['personal-branding', 'Personal Branding'],
    ['content-creation', 'Content Creation'],
    ['content-marketing', 'Content Marketing'],
    ['creative-design', 'Creative & Design Solutions'],
    ['growth-consulting', 'Business & Growth Consulting'],
  ];

  const COURSES = [
    ['digital-marketing', 'Digital Marketing'],
    ['ecommerce', 'E-commerce & Online Business'],
    ['personal-branding', 'Personal Branding'],
    ['content-storytelling', 'Content Creation & Storytelling'],
    ['freelancing', 'Freelancing & Digital Skills'],
  ];

  window.SITE = { ROOT, PAGES, SERVICES, COURSES };

  /* ---------- Shared Tailwind theme (palette, fonts, animations, field style) ---------- */
  const theme = document.createElement('style');
  theme.type = 'text/tailwindcss';
  theme.textContent = `
    @theme {
      --color-ink:   #1A1D24;
      --color-slate: #58707A;
      --color-snow:  #FFFFFF;
      --color-night: #0D0907;
      --color-wine:  #630326;

      --font-display: "Inter", ui-sans-serif, system-ui, sans-serif;

      --animate-float:   float 14s ease-in-out infinite;
      --animate-float-2: float 18s ease-in-out infinite reverse;
      --animate-rise:    rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
      --animate-fade:    fade 1.2s ease-out both;
      --animate-ping-slow: ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;

      @keyframes float {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33%      { transform: translate(6vw, -4vh) scale(1.1); }
        66%      { transform: translate(-4vw, 5vh) scale(0.95); }
      }
      @keyframes rise {
        from { opacity: 0; transform: translateY(0.6em) rotateX(-60deg); filter: blur(8px); }
        to   { opacity: 1; transform: translateY(0) rotateX(0); filter: blur(0); }
      }
      @keyframes shimmer { to { background-position: 200% center; } }
      @keyframes fade {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    }

    /* Form field */
    @utility field {
      @apply w-full rounded-xl border border-slate/40 bg-night/60 px-4 py-3 text-snow placeholder:text-slate
             transition duration-200 outline-none
             focus:border-wine focus:ring-4 focus:ring-wine/30;
    }

    /* Labelled placeholder for content still to be provided */
    @utility ph {
      @apply inline-flex items-center gap-1.5 rounded-md border border-dashed border-slate/60 px-2 py-0.5 text-sm text-slate;
    }

    /* =================================================================
       LIGHT MODE ✏️ (the dark theme above stays the default)
       Every page is built from the five brand colours, so light mode
       swaps their values: night → page, ink → cards, snow → text.
       ================================================================= */
    html[data-theme="light"] {
      --color-night: #F6F4F1;  /* page background: warm off-white */
      --color-ink:   #FFFFFF;  /* cards and surfaces */
      --color-snow:  #1A1D24;  /* text: the brand ink */
      --color-slate: #58707A;
      --color-wine:  #630326;
      color-scheme: light;
    }
    /* Text stays white on solid wine and wine gradients (buttons, numbers, selected filters) */
    html[data-theme="light"] :is(.bg-wine, [class~="from-wine"], [class~="from-wine/70"], [aria-pressed="true"][class~="aria-pressed:bg-wine"]) {
      --color-snow: #FFFFFF; color: #FFFFFF;
    }
    /* Secondary text: ink fades faster on off-white than white does on black, so these sit a step darker */
    html[data-theme="light"] [class~="text-snow/50"]:not(:hover):not([aria-pressed="true"]) { color: color-mix(in oklab, var(--color-snow) 66%, transparent); }
    html[data-theme="light"] [class~="text-snow/60"]:not(:hover):not([aria-pressed="true"]) { color: color-mix(in oklab, var(--color-snow) 72%, transparent); }
    html[data-theme="light"] [class~="text-snow/70"]:not(:hover):not([aria-pressed="true"]) { color: color-mix(in oklab, var(--color-snow) 78%, transparent); }
    /* Cards: soft, layered shadow instead of a glow */
    html[data-theme="light"] :is([class~="bg-ink/70"], [class~="bg-ink/60"]) {
      box-shadow: 0 1px 2px rgb(26 29 36 / 0.04), 0 18px 40px -20px rgb(26 29 36 / 0.16);
    }
    /* Background colour washes: gentle tints on a light page */
    html[data-theme="light"] .blur-3xl[class~="bg-wine/60"] { opacity: 0.2; }
    html[data-theme="light"] .blur-3xl[class~="bg-slate/40"] { opacity: 0.28; }
    /* Menu bar after scrolling */
    html[data-theme="light"] [data-nav].is-scrolled { background-color: rgb(246 244 241 / 0.88); box-shadow: 0 10px 30px -14px rgb(26 29 36 / 0.2); }
    /* Cursor glow on cards, open accordion icon */
    html[data-theme="light"] [data-spotlight]::after { background: radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgb(99 3 38 / 0.09), transparent 70%); }
    html[data-theme="light"] details[data-acc][open] [data-acc-icon] { color: #630326; }
    /* Form errors in wine (the dark theme's pink is too faint on white) */
    html[data-theme="light"] [class~="text-[#ff6b8f]"] { color: #630326; }
    html[data-theme="light"] [class~="border-[#ff6b8f]"] { border-color: #630326; }
    html[data-theme="light"] [class~="border-[#ff6b8f]/60"] { border-color: rgb(99 3 38 / 0.45); }
    html[data-theme="light"] [class~="bg-[#ff6b8f]/10"] { background-color: rgb(99 3 38 / 0.06); }

    /* Logo: dark mode keeps the text "4X"; light mode shows the official 4X mark (black 4, wine X) */
    /* Dark mode: the reversed mark (white 4, wine X; approved 13 Dec 2026). Light mode: the original mark. */
    .logo-text, .logo-mark, .logo-mark-dark { display: none; }
    .logo-mark, .logo-mark-dark { height: 1.5em; width: auto; vertical-align: -0.34em; margin-right: 0.12em; }
    html:not([data-theme="light"]) .logo-mark-dark { display: inline-block; }
    html[data-theme="light"] .logo-mark { display: inline-block; }
    html[data-theme="light"] .logo-mark ~ .text-slate { color: var(--color-snow); letter-spacing: -0.01em; }

    /* Theme button: sun in dark mode (switch to light), moon in light mode */
    [data-theme-toggle] svg { position: absolute; transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.35s ease; }
    html:not([data-theme="light"]) [data-theme-toggle] [data-icon="moon"],
    html[data-theme="light"] [data-theme-toggle] [data-icon="sun"] { opacity: 0; transform: rotate(-90deg) scale(0.4); }
  `;
  if (!STATIC && !PRERENDER) document.head.append(theme); // built pages use the compiled assets/site.css
  // Build pass only: seo.js adds the schema, canonical and social-preview tags, which are saved into the built page.
  if (PRERENDER) document.write(`<script src="${ROOT}seo.js"><\/script>`);

  /* ---------- Motion switch (used by motion.css / motion.js) ---------- */
  if (!PRERENDER && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-motion');
    // If motion.js never loads, show everything rather than leaving it hidden.
    setTimeout(() => { if (!window.__motionReady) document.documentElement.classList.remove('js-motion'); }, 2500);
  }

  /* ---------- Helpers ---------- */
  const here = location.pathname.split('/').pop() || 'index.html';
  const url = (href) => ROOT + href;  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inCourses = /\/courses\//.test(location.pathname);
  const isCurrent = (p) => p.href === here || (here === '' && p.href === 'index.html') || (inCourses && p.href === 'courses.html');
  const fromHtml = (html) => document.createRange().createContextualFragment(html);

  // A link if the page exists, otherwise a muted "Soon" label.
  const pageLink = (p, cls = '', extra = '') => p.ready
    ? `<a href="${url(p.href)}" class="${cls}" ${isCurrent(p) ? 'aria-current="page"' : ''} ${extra}>${p.label}</a>`
    : `<span class="${cls} cursor-default opacity-50">${p.label} <span class="ml-1 rounded-full border border-slate/40 px-1.5 text-[10px] tracking-wider uppercase"><span class="sr-only">(</span>Soon<span class="sr-only">)</span></span></span>`;

  const placeholder = SITE.placeholder = (what) => `<span class="ph"><span aria-hidden="true">✎</span> ${what} — to be added</span>`;

  /* ---------- Line icons (24×24, drawn with the current text colour) ---------- */
  const ICONS = {
    rocket:   '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    mail:     '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    send:     '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    users:    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    heart:    '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>',
    trending: '<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
    cap:      '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M22 10v6"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    book:     '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4"/><path d="M3 5h4"/>',
    star:     '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    video:    '<path d="m22 8-6 4 6 4V8z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    image:    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    folder:   '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2z"/>',
    compass:  '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    arrow:    '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="m12 16 4-4-4-4"/>',
    wrench:   '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
    layers:   '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    bulb:     '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    target:   '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    award:    '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    chart:    '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    message:  '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    help:     '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    phone:    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    cart:     '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    user:     '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    pen:      '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    laptop:   '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
    globe:    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  };

  /* ---------- Page icons ✏️ ----------
     [top label, section above the footer, (extra)] for each page. Pick any name from ICONS above. */
  const PAGE_ICONS = {
    home:              ['rocket', 'mail', 'send'],   // 3rd = "Next step" band on Home (Home also has the contact form)
    about:             ['users', 'heart'],
    services:          ['briefcase', 'trending'],
    courses:           ['cap', 'help'],
    personalBranding:  ['sparkles', 'star'],
    contentCreative:   ['video', 'image'],
    portfolio:         ['folder', 'send'],
    process:           ['compass', 'arrow'],
    tools:             ['wrench', 'layers'],
    whyUs:             ['bulb', 'target'],
    results:           ['award', 'chart'],
    testimonials:      ['message', 'star'],
    consultation:      ['calendar', 'help'],
    contact:           ['mail', 'phone'],
    // individual course pages
    'course:digital-marketing':    ['megaphone', 'send'],
    'course:ecommerce':            ['cart', 'send'],
    'course:personal-branding':    ['user', 'send'],
    'course:content-storytelling': ['pen', 'send'],
    'course:freelancing':          ['laptop', 'globe'],
  };
  // Which page is this? (matches the file name against PAGES, or the course slug)
  const file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  const pageKey = inCourses
    ? 'course:' + file
    : (Object.keys(PAGES).find((k) => PAGES[k].href === file + '.html') || 'home');

  /* Pill label with the page's icon. which = 0 (top of page), 1 (section above the footer), 2 (extra). */
  SITE.badge = (label, which = 0, extra = '') => {
    const set = PAGE_ICONS[pageKey] || ['sparkles', 'send'];
    const icon = ICONS[set[which] || set[1]];
    return `<span class="inline-flex items-center gap-2.5 rounded-full border border-slate/40 bg-ink/60 py-1 pr-4 pl-1 text-xs font-medium tracking-[0.25em] text-slate uppercase backdrop-blur ${extra}">
      <span aria-hidden="true" class="grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-wine to-wine/40 text-snow ring-1 ring-snow/15">
        <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
      </span>${label}</span>`;
  };
  // For hand-written pages: <script>SITE.writeBadge('Welcome', 0, 'mb-8')</script>
  SITE.writeBadge = (...args) => {
    const t = document.createElement('template');
    t.innerHTML = SITE.badge(...args).trim();
    document.currentScript.replaceWith(t.content);
  };

  /* ---------- Menu bar + full-screen menu ---------- */
  SITE.header = () => {
    const short = { courses: 'Courses' }; // shorter labels for the menu bar
    const desktop = ['home', 'about', 'services', 'courses', 'portfolio', 'consultation', 'contact'].map((k) => {
      const p = { ...PAGES[k], label: short[k] || PAGES[k].label };
      const active = isCurrent(p);
      return `<li>${pageLink(p, active
        ? 'text-snow underline decoration-wine decoration-2 underline-offset-8'
        : 'transition hover:text-snow', p.ready ? 'data-link' : '')}</li>`;
    }).join('');

    const group = (title, keys) => `
      <div>
        <p class="mb-4 text-xs font-medium tracking-[0.25em] text-slate uppercase">${title}</p>
        <ul class="space-y-2">
          ${keys.map((k) => `<li class="menu-item">${pageLink(PAGES[k],
            'inline-block text-2xl font-bold tracking-tight text-snow/80 transition hover:translate-x-1 hover:text-snow sm:text-3xl aria-[current=page]:text-snow aria-[current=page]:underline aria-[current=page]:decoration-wine aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8')}</li>`).join('')}
        </ul>
      </div>`;

    const contact = PAGES.contact;
    const html = `
      <header data-nav class="fixed inset-x-0 top-0 z-50 border-b border-slate/20 bg-night/60 backdrop-blur-lg">
        <nav aria-label="Main" class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a href="${url('index.html')}" class="text-lg font-black tracking-tight"><span class="logo-text">4X</span><img class="logo-mark" src="${url('images/brand/4x-logo-mark.png')}" alt="4X" width="169" height="96"><img class="logo-mark-dark" src="${url('images/brand/4x-logo-mark-reversed.png')}" alt="4X" width="169" height="96"><span class="text-slate"> Agency</span></a>
          <ul class="hidden items-center gap-5 text-sm font-medium text-snow/70 xl:flex">${desktop}</ul>
          <div class="flex items-center gap-3">
            <a href="${url(contact.href)}" data-magnetic
               class="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-wine px-5 py-2 text-sm font-semibold text-snow shadow-lg shadow-wine/30 transition duration-300 hover:shadow-wine/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-snow sm:inline-flex">
              <span class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-snow/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"></span>
              <span class="relative">Let’s talk</span>
              <span class="relative transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </a>
            <!-- Dark / light mode -->
            <button type="button" data-theme-toggle aria-label="Switch to light mode" title="Switch to light mode"
                    class="relative grid size-10 place-items-center overflow-hidden rounded-full border border-slate/40 bg-ink/60 text-snow/80 transition hover:border-snow/60 hover:text-snow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow">
              <svg data-icon="sun" aria-hidden="true" viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              <svg data-icon="moon" aria-hidden="true" viewBox="0 0 24 24" class="size-[18px]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            </button>
            <button type="button" data-menu-toggle aria-expanded="false" aria-controls="site-menu"
                    class="group grid size-10 place-items-center rounded-full border border-slate/40 bg-ink/60 transition hover:border-snow/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow">
              <span class="sr-only" data-menu-label>Open menu</span>
              <span aria-hidden="true" class="relative block h-3 w-4">
                <span class="menu-bar absolute top-0 left-0 h-0.5 w-4 rounded bg-snow transition duration-300"></span>
                <span class="menu-bar absolute bottom-0 left-0 h-0.5 w-4 rounded bg-snow transition duration-300"></span>
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div id="site-menu" data-menu hidden
           class="fixed inset-0 z-40 overflow-y-auto bg-night/95 backdrop-blur-xl">
        <div class="mx-auto grid max-w-6xl content-start gap-12 px-6 pt-28 pb-12 sm:grid-cols-2 lg:grid-cols-3">
          ${group('Agency', ['home', 'about', 'process', 'whyUs', 'results', 'testimonials'])}
          ${group('What we do', ['services', 'personalBranding', 'contentCreative', 'portfolio', 'tools'])}
          ${group('Learn & connect', ['courses', 'consultation', 'contact'])}
          <p class="text-xl font-black tracking-tight text-snow/40 sm:col-span-2 lg:col-span-3">Don’t Think 2X. Think 4X.</p>
        </div>
      </div>`;

    script.ownerDocument.currentScript.replaceWith(fromHtml(html));
    if (!PRERENDER) { initMenu(); initTheme(); }
  };
  // Built pages: the menu is already in the HTML, so only its behaviour is attached.
  if (STATIC) document.addEventListener('DOMContentLoaded', () => { if (document.querySelector('[data-menu-toggle]')) { initMenu(); initTheme(); } });

  /* Theme button: the new theme spreads out in a circle from the button (plain cross-fade where unsupported). */
  function initTheme() {
    const btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    const root = document.documentElement;
    const next = () => (root.dataset.theme === 'light' ? 'dark' : 'light');
    const label = () => { const t = `Switch to ${next()} mode`; btn.setAttribute('aria-label', t); btn.title = t; };
    const apply = (theme) => { setTheme(theme); label(); };
    label();

    btn.addEventListener('click', () => {
      const theme = next();
      try { localStorage.setItem(THEME_KEY, theme); } catch { /* private browsing: still switches for this page */ }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(theme);
      if (document.startViewTransition) {
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        root.style.setProperty('--tx', `${x}px`);
        root.style.setProperty('--ty', `${y}px`);
        root.style.setProperty('--tr', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
        root.classList.add('theme-vt');
        document.startViewTransition(() => apply(theme)).finished.finally(() => root.classList.remove('theme-vt'));
      } else {
        root.classList.add('theme-fade');
        apply(theme);
        setTimeout(() => root.classList.remove('theme-fade'), 600);
      }
    });
    // Another open tab switched the theme
    addEventListener('storage', (e) => { if (e.key === THEME_KEY) apply(storedTheme()); });
  }

  function initMenu() {
    const btn = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    const label = btn.querySelector('[data-menu-label]');
    const [barTop, barBottom] = btn.querySelectorAll('.menu-bar');
    const items = () => [...menu.querySelectorAll('.menu-item')];

    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close menu' : 'Open menu';
      barTop.style.transform = open ? 'translateY(5px) rotate(45deg)' : '';
      barBottom.style.transform = open ? 'translateY(-5px) rotate(-45deg)' : '';
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) {
        menu.hidden = false;
        menu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
        items().forEach((el, i) => el.animate(
          [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
          { duration: 700, delay: 60 + i * 35, easing: 'cubic-bezier(0.19, 1, 0.22, 1)', fill: 'backwards' }));
        menu.querySelector('a')?.focus();
      } else {
        const anim = menu.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: 'ease-in' });
        anim.onfinish = () => { menu.hidden = true; };
      }
    };

    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  }

  /* ---------- Footer ---------- */
  SITE.footer = () => {
    const linkCls = 'text-snow/60 transition hover:text-snow';
    const svc = PAGES.services;
    const crs = PAGES.courses;
    const list = (items) => `<ul class="space-y-2.5 text-sm">${items.join('')}</ul>`;
    const heading = (t) => `<h2 class="mb-4 text-xs font-medium tracking-[0.25em] text-slate uppercase">${t}</h2>`;

    const services = SERVICES.map(([id, name]) => `<li>${svc.ready
      ? `<a class="${linkCls}" href="${url(svc.href)}#${id}">${name}</a>`
      : `<span class="text-snow/60">${name}</span>`}</li>`);

    const courses = COURSES.map(([id, name]) => `<li>${crs.ready
      ? `<a class="${linkCls}" href="${url('courses/' + id + '.html')}">${name}</a>`
      : `<span class="text-snow/60">${name}</span>`}</li>`);

    const quick = ['home', 'about', 'portfolio', 'process', 'whyUs', 'consultation', 'contact'].map((k) => `<li>${pageLink(PAGES[k], linkCls)}</li>`);

    const social = [['Instagram', CFG.instagram], ['LinkedIn', CFG.linkedin], ['Facebook', CFG.facebook]].map(([name, href]) => `<li>${href
      ? `<a class="${linkCls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${name}</a>`
      : placeholder(name + ' link')}</li>`);

    const contact = [
      `<li>${CFG.email ? `<a class="${linkCls}" href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a>` : placeholder('Email')}</li>`,
      `<li>${CFG.phone ? `<a class="${linkCls}" href="tel:${esc(CFG.phone.replace(/[^\d+]/g, ''))}">${esc(CFG.phone)}</a>` : placeholder('Phone')}</li>`,
      ...social,
    ];

    const html = `
      <footer class="relative z-10 border-t border-slate/20 bg-night/80 backdrop-blur-xl">
        <div class="mx-auto max-w-6xl px-6 pt-16 pb-10">
          <div class="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr]">
            <div data-stagger>
              <a href="${url('index.html')}" class="text-2xl font-black tracking-tight"><span class="logo-text">4X</span><img class="logo-mark" src="${url('images/brand/4x-logo-mark.png')}" alt="4X" width="169" height="96"><img class="logo-mark-dark" src="${url('images/brand/4x-logo-mark-reversed.png')}" alt="4X" width="169" height="96"><span class="text-slate"> Agency</span></a>
              <p class="mt-4 max-w-xs text-sm leading-relaxed text-snow/60">
                A digital growth agency helping businesses build their digital presence, strengthen their marketing and grow,
                with practical courses for people building digital skills.
              </p>
              <p class="mt-6 text-lg font-black tracking-tight">Don’t Think <span class="text-slate line-through decoration-wine decoration-2">2X</span>. Think <span class="underline decoration-wine decoration-4 underline-offset-4">4X</span>.</p>
            </div>
            <nav aria-label="Quick navigation">${heading('Quick links')}${list(quick)}</nav>
            <div>${heading('Our services')}${list(services)}</div>
            <div>${heading('Courses & learning')}${list(courses)}</div>
            <div>${heading('Contact')}${list(contact)}</div>
          </div>

          <div class="mt-14 flex flex-col gap-3 border-t border-slate/20 pt-6 text-xs text-snow/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© ${new Date().getFullYear()} 4X Agency. All rights reserved.</p>
            <p>Founded by <a class="underline decoration-wine underline-offset-4 transition hover:text-snow" href="https://hafsaashraf.co" target="_blank" rel="noopener noreferrer">Hafsa Ashraf</a></p>
          </div>
        </div>
      </footer>`;

    script.ownerDocument.currentScript.replaceWith(fromHtml(html));
  };

  /* ---------- Contact details block (used on the Contact page) ---------- */
  SITE.contactDetails = () => {
    const row = (label, value) => `
      <div class="border-b border-slate/20 py-4 last:border-0">
        <dt class="text-xs font-medium tracking-[0.2em] text-slate uppercase">${label}</dt>
        <dd class="mt-1.5 text-snow">${value}</dd>
      </div>`;
    const link = (href, text, ext) => `<a class="underline decoration-wine decoration-2 underline-offset-4 transition hover:decoration-slate" href="${esc(href)}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(text)}</a>`;
    const html = `<dl>
      ${row('Email', CFG.email ? link('mailto:' + CFG.email, CFG.email) : placeholder('Email'))}
      ${row('Phone', CFG.phone ? link('tel:' + CFG.phone.replace(/[^\d+]/g, ''), CFG.phone) : placeholder('Phone'))}
      ${row('Instagram', CFG.instagram ? link(CFG.instagram, '@' + CFG.instagram.replace(/\/+$/, '').split('/').pop(), true) : placeholder('Instagram link'))}
      ${row('LinkedIn', CFG.linkedin ? link(CFG.linkedin, 'LinkedIn', true) : placeholder('LinkedIn link'))}
      ${row('Facebook', CFG.facebook ? link(CFG.facebook, 'Facebook', true) : placeholder('Facebook link'))}
    </dl>`;
    script.ownerDocument.currentScript.replaceWith(fromHtml(html));
  };

  /* ---------- Forms: validation + honest submission ---------- */
  const RULES = {
    name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    age: (v) => { const n = Number(v); return (v !== '' && Number.isInteger(n) && n >= 1 && n <= 120) || 'Please enter a valid age (1–120).'; },
    gender: (v) => v !== '' || 'Please select an option.',
    service: (v) => v !== '' || 'Please choose a service.',
    phone: (v) => {
      const digits = v.replace(/\D/g, '');
      return (/^\+?[\d\s\-()]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15) || 'Please enter a valid phone number.';
    },
    // Standard email check: any valid address (Gmail, Outlook, Yahoo, business or custom domains).
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.',
    message: (v) => v.trim().length >= 10 || 'Please write a short message (at least 10 characters).',
  };

  SITE.initForm = (form) => {
    if (PRERENDER) return; // attached when the built page loads, so it isn't saved into the HTML twice
    const fields = [...form.querySelectorAll('input, select, textarea')].filter((f) => RULES[f.name]);
    const status = form.querySelector('[data-form-status]') || form.parentElement.querySelector('[data-form-status]');
    const submit = form.querySelector('[type="submit"]');
    const submitLabel = submit.querySelector('[data-label]');

    // Pre-select the service from a link such as contact.html?service=Website%20Development
    const wanted = new URLSearchParams(location.search).get('service');
    const select = form.querySelector('select[name="service"]');
    if (wanted && select) {
      const match = [...select.options].find((o) => o.value === wanted || o.text === wanted);
      if (match) select.value = match.value;
    }

    const validate = (input) => {
      const result = RULES[input.name](input.value);
      const ok = result === true;
      const err = form.querySelector(`.error[data-for="${input.name}"]`);
      if (err) { err.textContent = ok ? '' : result; err.classList.toggle('hidden', ok); }
      input.setAttribute('aria-invalid', String(!ok));
      input.classList.toggle('border-[#ff6b8f]', !ok);
      return ok;
    };

    fields.forEach((f) => {
      f.addEventListener('blur', () => validate(f));
      f.addEventListener('change', () => validate(f));
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validate(f); });
    });

    const show = (kind, html) => {
      const styles = {
        info: 'border-slate/50 bg-night/60 text-snow/80',
        error: 'border-[#ff6b8f]/60 bg-[#ff6b8f]/10 text-snow',
        success: 'border-wine/70 bg-wine/20 text-snow',
      };
      status.className = `mt-6 rounded-2xl border p-5 text-sm leading-relaxed ${styles[kind]}`;
      status.innerHTML = html;
      status.hidden = false;
      status.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'ease-out' });
    };

    // FormSubmit extras: email subject, table layout, reply-to and a hidden spam trap (bots fill it, people can't see it).
    if (CFG.formsubmit) {
      const hidden = {
        _subject: form.dataset.subject || `New website inquiry — ${document.title.replace(/ — 4X Agency$/, '')}`,
        _template: 'table',
        _captcha: 'false',
        _url: location.href.split('?')[0],
      };
      Object.entries(hidden).forEach(([name, value]) => form.insertAdjacentHTML('beforeend', `<input type="hidden" name="${name}" value="${esc(value)}">`));
      form.insertAdjacentHTML('beforeend', '<input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden">');
    }

    const directContact = () => CFG.email
      ? ` Please email us at <a class="underline decoration-wine underline-offset-4" href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a> instead.`
      : ' Our direct contact details will be added soon.';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.hidden = true;
      const results = fields.map(validate);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); return; }

      if (!CFG.formEndpoint) {
        // Honest: nothing is sent or saved until a form service is connected.
        show('info', `<strong class="font-semibold text-snow">Your message has not been sent.</strong>
          This form isn’t connected yet, so we can’t receive it.${directContact()} Your details are still in the form.`);
        return;
      }

      if (CFG.formsubmit) {
        // Clear the spam trap in case browser autofill touched it (FormSubmit silently drops those).
        if (form.elements._honey) form.elements._honey.value = '';
        // Unique subject with the sender's name, so Gmail doesn't fold messages into one conversation.
        const subj = form.elements._subject;
        if (subj) {
          subj.dataset.base = subj.dataset.base || subj.value;
          const who = (form.elements.name && form.elements.name.value.trim()) || 'website visitor';
          subj.value = `${subj.dataset.base}: ${who}`;
        }
      }

      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      submit.classList.add('opacity-70', 'cursor-wait');
      const original = submitLabel.textContent;
      submitLabel.textContent = 'Sending…';
      try {
        const res = await fetch(CFG.formEndpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        // Only a confirmed "success" counts as sent (FormSubmit replies {success: "true"} — string or boolean).
        let data = null;
        try { data = await res.json(); } catch { /* not JSON */ }
        if (data && 'success' in data && String(data.success) !== 'true') {
          console.warn('Form service did not accept the submission:', data.message);
          throw new Error(data.message || 'not accepted');
        }
        form.reset();
        show('success', '<strong class="font-semibold">Thank you — your message has been sent.</strong> We’ll get back to you soon.');
      } catch (err) {
        console.error('Form not sent:', err); // shows the exact reason in the browser console
        show('error', `<strong class="font-semibold">Something went wrong and your message wasn’t sent.</strong> Please try again.${directContact()}`);
      } finally {
        submit.disabled = false;
        submit.removeAttribute('aria-busy');
        submit.classList.remove('opacity-70', 'cursor-wait');
        submitLabel.textContent = original;
      }
    });
  };
})();
