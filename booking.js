/* =====================================================================
   4X Agency — consultation booking (consultation.html only)

   Sends the booking + payment screenshot to SITE_CONFIG.bookingEndpoint
   (a Google Apps Script web app, see ../4x-agency-booking-backend/SETUP.md).
   A success message is shown ONLY when the backend replies { ok: true }.
   Every booking is stored as "Pending verification" until it is checked manually.
   ===================================================================== */
(() => {
  if (/[?&]prerender\b/.test(location.search)) return; // build pass: attached when the built page loads
  const CFG = window.SITE_CONFIG;
  const { PACKAGES } = window.SITE.CONTENT;
  const MAX_BYTES = 5 * 1024 * 1024;
  const TYPES = ['image/png', 'image/jpeg', 'image/webp'];

  const section = document.querySelector('[data-booking]');
  const form = document.getElementById('booking-form');
  const status = document.querySelector('[data-booking-status]');
  const select = form.elements.package;
  const fileInput = form.elements.attachment; // "attachment": the field name FormSubmit documents for files
  const submit = form.querySelector('[type="submit"]');
  const submitLabel = submit.querySelector('[data-label]');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Package options + summary ---------- */
  PACKAGES.forEach((p) => select.add(new Option(`${p.duration} — ${p.price}`, p.id)));

  const pkgById = (id) => PACKAGES.find((p) => p.id === id);
  const updateSummary = () => {
    const p = pkgById(select.value);
    document.querySelector('[data-summary-name]').textContent = p ? p.name : 'No package selected';
    document.querySelector('[data-summary-duration]').textContent = p ? p.duration : '—';
    document.querySelectorAll('[data-summary-price]').forEach((el) => { el.textContent = p ? p.price : 'the package price'; });
  };
  select.addEventListener('change', updateSummary);

  const openBooking = (id, { scroll = true } = {}) => {
    if (pkgById(id)) select.value = id;
    updateSummary();
    clearError('package');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (section.hidden) {
      section.hidden = false;
      // Animate the card inside, so the section's own position stays fixed for scrolling.
      if (!reduced) {
        section.firstElementChild.animate([{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 800, easing: 'cubic-bezier(0.19, 1, 0.22, 1)' });
      }
    }
    form.elements.name.focus({ preventScroll: true });
    if (scroll) scrollToBooking(reduced ? 'auto' : 'smooth');
  };
  // Wait a frame so the newly shown section has its size, then scroll (leaving room for the menu bar).
  function scrollToBooking(behavior = 'auto') {
    requestAnimationFrame(() => {
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 24, behavior });
    });
  }

  document.querySelectorAll('[data-book]').forEach((b) => b.addEventListener('click', () => openBooking(b.dataset.book)));


  /* ---------- Copy buttons ---------- */
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta); ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  };
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const label = b.querySelector('[data-copy-label]');
    const ok = await copyText(b.dataset.copy);
    label.textContent = ok ? 'Copied ✓' : 'Copy failed';
    b.classList.toggle('border-wine', ok);
    b.classList.toggle('bg-wine/30', ok);
    clearTimeout(b._t);
    b._t = setTimeout(() => { label.textContent = 'Copy'; b.classList.remove('border-wine', 'bg-wine/30'); }, 2000);
  }));

  /* ---------- Screenshot upload ---------- */
  const drop = form.querySelector('[data-dropzone]');
  const empty = drop.querySelector('[data-drop-empty]');
  const preview = drop.querySelector('[data-drop-preview]');
  const img = preview.querySelector('img');
  let file = null;

  const fmtSize = (b) => (b > 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB');
  const setFile = (f) => {
    file = f;
    if (img.src) URL.revokeObjectURL(img.src);
    if (!f) {
      fileInput.value = '';
      img.removeAttribute('src');
      preview.hidden = true; empty.hidden = false;
      return;
    }
    img.src = URL.createObjectURL(f);
    preview.querySelector('[data-file-name]').textContent = f.name;
    preview.querySelector('[data-file-size]').textContent = fmtSize(f.size);
    preview.hidden = false; empty.hidden = true;
    validate('screenshot');
  };
  fileInput.addEventListener('change', () => setFile(fileInput.files[0] || null));
  preview.querySelector('[data-file-remove]').addEventListener('click', (e) => { e.preventDefault(); setFile(null); });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('border-wine', 'bg-wine/10'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('border-wine', 'bg-wine/10')));
  drop.addEventListener('drop', (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (!f) return;
    // Put the dropped file into the real file field too, so it is included when the form is sent.
    const dt = new DataTransfer(); dt.items.add(f); fileInput.files = dt.files;
    setFile(f);
  });

  /* ---------- Validation ---------- */
  const RULES = {
    name: () => form.elements.name.value.trim().length >= 2 || 'Please enter your full name.',
    email: () => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.elements.email.value.trim()) || 'Please enter a valid email address.',
    phone: () => {
      const v = form.elements.phone.value.trim(); const digits = v.replace(/\D/g, '');
      return (/^\+?[\d\s\-()]+$/.test(v) && digits.length >= 7 && digits.length <= 15) || 'Please enter a valid WhatsApp or phone number.';
    },
    package: () => !!pkgById(select.value) || 'Please choose a consultation package.',
    message: () => form.elements.message.value.trim().length >= 10 || 'Please tell us briefly what you’d like to discuss (at least 10 characters).',
    paymentMethod: () => !!form.querySelector('[name="paymentMethod"]:checked') || 'Please choose the payment method you used.',
    screenshot: () => {
      if (!file) return 'Please upload a screenshot of your payment.';
      if (!TYPES.includes(file.type)) return 'Please upload a PNG, JPG or WebP image.';
      return file.size <= MAX_BYTES || 'The screenshot is larger than 5 MB. Please upload a smaller image.';
    },
  };
  const fieldFor = (name) => name === 'paymentMethod' ? form.querySelector('[name="paymentMethod"]') : name === 'screenshot' ? drop : form.elements[name];

  function clearError(name) {
    const err = form.querySelector(`.error[data-for="${name}"]`);
    err.textContent = ''; err.classList.add('hidden');
    fieldFor(name).removeAttribute('aria-invalid');
    fieldFor(name).classList.remove('border-[#ff6b8f]');
  }
  function validate(name) {
    const result = RULES[name]();
    const ok = result === true;
    const err = form.querySelector(`.error[data-for="${name}"]`);
    err.textContent = ok ? '' : result;
    err.classList.toggle('hidden', ok);
    const el = fieldFor(name);
    el.setAttribute('aria-invalid', String(!ok));
    el.classList.toggle('border-[#ff6b8f]', !ok);
    return ok;
  }

  ['name', 'email', 'phone', 'message'].forEach((n) => {
    const el = form.elements[n];
    // Only check on leaving a field once something was typed (the name box is focused automatically).
    el.addEventListener('blur', () => { if (el.value.trim() || el.getAttribute('aria-invalid') === 'true') validate(n); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(n); });
  });
  select.addEventListener('change', () => validate('package'));
  form.querySelectorAll('[name="paymentMethod"]').forEach((r) => r.addEventListener('change', () => validate('paymentMethod')));

  /* ---------- Status messages ---------- */
  const show = (kind, html) => {
    const styles = {
      info: 'border-slate/50 bg-night/60 text-snow/85',
      error: 'border-[#ff6b8f]/60 bg-[#ff6b8f]/10 text-snow',
      success: 'border-wine/70 bg-wine/20 text-snow',
    };
    status.className = `mt-8 rounded-2xl border p-6 leading-relaxed ${styles[kind]}`;
    status.innerHTML = html;
    status.hidden = false;
    status.focus({ preventScroll: true });
    status.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const readAsBase64 = (f) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(',')[1]);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(f);
  });

  /* ---------- Submit ---------- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.hidden = true;
    const order = ['name', 'email', 'phone', 'package', 'message', 'paymentMethod', 'screenshot'];
    const results = order.map(validate);
    const firstBad = order[results.indexOf(false)];
    if (firstBad) {
      const el = fieldFor(firstBad);
      (firstBad === 'screenshot' ? fileInput : el).focus({ preventScroll: true });
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (CFG.formsubmit) {
      // FormSubmit: a normal multipart POST (the documented way to send file attachments).
      // The browser goes to formsubmit.co and comes back to ?booking=submitted only once
      // FormSubmit has accepted the booking, so the success message is never shown early.
      const p = pkgById(select.value);
      const back = new URL(location.href);
      back.search = '?booking=submitted'; back.hash = 'booking';
      const extra = {
        'Consultation package': p.name,
        'Duration': p.duration,
        'Price': p.price,
        'Booking status': 'Pending payment verification',
        // Unique subject (name + time of sending), so Gmail never folds two bookings into one conversation.
        _subject: `New consultation booking: ${form.elements.name.value.trim()} — ${p.duration}, ${p.price} — ${new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} — pending verification`,
        _template: 'table',
        _captcha: 'false',
        _next: back.href,
        _url: location.href.split('?')[0],
      };
      form.querySelectorAll('[data-fs-extra]').forEach((el) => el.remove());
      Object.entries(extra).forEach(([name, value]) => {
        const input = Object.assign(document.createElement('input'), { type: 'hidden', name, value });
        input.dataset.fsExtra = '';
        form.append(input);
      });
      // A real person submitted through this page: clear the spam trap in case browser autofill touched it
      // (FormSubmit silently drops submissions where it has a value).
      if (form.elements._honey) form.elements._honey.value = '';
      // One-time token: the success message only shows when coming back from this submission.
      try { sessionStorage.setItem('4x-booking-sent', String(Date.now())); } catch { /* private mode */ }
      form.action = 'https://formsubmit.co/' + CFG.formsubmit.trim();
      form.method = 'post';
      form.enctype = 'multipart/form-data';
      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      submit.classList.add('opacity-70', 'cursor-wait');
      submitLabel.textContent = 'Submitting…';
      HTMLFormElement.prototype.submit.call(form); // native submit; skips the onsubmit guard on purpose
      return;
    }

    if (!CFG.bookingEndpoint) {
      // Honest: nothing is sent or stored until the booking backend is connected.
      show('info', `<p class="font-semibold text-snow">Your booking request has not been submitted.</p>
        <p class="mt-2">Online booking isn’t connected yet, so we can’t receive your details or screenshot.
        Your information is still in the form. Please contact us directly to book your session.</p>`);
      return;
    }

    const p = pkgById(select.value);
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    submit.classList.add('opacity-70', 'cursor-wait');
    const original = submitLabel.textContent;
    submitLabel.textContent = 'Submitting…';

    try {
      const payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        packageId: p.id,
        packageName: p.name,
        duration: p.duration,
        price: p.price,
        message: form.elements.message.value.trim(),
        paymentMethod: form.querySelector('[name="paymentMethod"]:checked').value,
        transactionId: form.elements.transactionId.value.trim(),
        screenshot: { name: file.name, type: file.type, data: await readAsBase64(file) },
      };

      // text/plain avoids a CORS pre-flight, which Google Apps Script doesn't answer.
      const res = await fetch(CFG.bookingEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      let data = null;
      try { data = await res.json(); } catch { /* not JSON = not confirmed */ }
      if (!res.ok || !data || data.ok !== true) throw new Error((data && data.error) || `HTTP ${res.status}`);

      show('success', `<p class="text-lg font-bold">Your booking request has been submitted successfully!</p>
        <p class="mt-2">Your payment and consultation details will be reviewed. You'll receive confirmation once your payment has been verified.</p>
        ${data.bookingId ? `<p class="mt-4 text-sm text-snow/70">Booking reference: <strong class="font-mono text-snow">${esc(data.bookingId)}</strong> · Status: <strong class="text-snow">Pending verification</strong></p>` : ''}`);
      form.reset();
      setFile(null);
      updateSummary();
    } catch (err) {
      show('error', `<p class="font-semibold">Your booking request could not be submitted.</p>
        <p class="mt-2">Nothing was saved. Please check your connection and try again. Your details are still in the form.</p>`);
      console.error('Booking submission failed:', err);
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      submit.classList.remove('opacity-70', 'cursor-wait');
      submitLabel.textContent = original;
    }
  });

  updateSummary();

  // Deep link from Home: consultation.html?package=60-min#booking (runs last, once everything above is set up)
  const params = new URLSearchParams(location.search);
  const wanted = params.get('package');
  let sentAt = 0;
  try { sentAt = Number(sessionStorage.getItem('4x-booking-sent')) || 0; sessionStorage.removeItem('4x-booking-sent'); } catch { /* private mode */ }
  if (params.get('booking') === 'submitted' && (!sentAt || Date.now() - sentAt > 15 * 60 * 1000)) {
    // Reached the "submitted" address without having just submitted (reload, bookmark, history): show the normal page.
    history.replaceState(null, '', location.pathname + '#booking');
  }
  if (params.get('booking') === 'submitted' && sentAt && Date.now() - sentAt <= 15 * 60 * 1000) {
    // Back from FormSubmit after it accepted the booking.
    history.replaceState(null, '', location.pathname + '#booking'); // a reload won't show the message again
    section.hidden = false;
    form.hidden = true;
    document.querySelector('[data-summary-name]').closest('div.flex').hidden = true;
    show('success', `<p class="text-lg font-bold">Your booking request has been submitted successfully!</p>
      <p class="mt-2">Your payment and consultation details will be reviewed. You'll receive confirmation once your payment has been verified.</p>
      <p class="mt-4 text-sm text-snow/70">Status: <strong class="text-snow">Pending payment verification</strong></p>`);
    scrollToBooking();
  } else if (wanted && pkgById(wanted)) { openBooking(wanted, { scroll: false }); scrollToBooking(); }
  else if (location.hash === '#booking') { openBooking('', { scroll: false }); scrollToBooking(); }
})();
