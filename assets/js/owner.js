/* ALPHA TECHNOLOGIES — owner console */
(function () {
  const C = window.ALPHA_CONFIG, S = window.AlphaStore;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2600); };
  const src = u => !u ? '../assets/img/products/sp-cabinet.webp' : (/^(data:|https?:|blob:)/.test(u) ? u : '../' + u);
  const ist = iso => new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const istDate = iso => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const CATS = ['Water Purifier', 'Commercial Purifier', 'RO Plant', 'DM Plant', 'Water Softener', 'Water Level Sensor', 'Heat Pump', 'Spare Part'];
  const SPEC_PRESETS = ['Technology', 'Filtration stages', 'Storage', 'Purification capacity', 'Dimensions (W×D×H)', 'Length', 'Width', 'Height', 'Weight', 'Suitable TDS', 'Input voltage', 'Power (max)', 'Mounting', 'Warranty'];
  /* in-page confirm (works everywhere, unlike window.confirm in embedded previews) */
  function ask(msg) { return new Promise(res => { const m = document.createElement('div'); m.className = 'modal on'; m.innerHTML = `<div class="box" style="width:min(440px,100%);padding:28px"><p style="font-weight:700;line-height:1.5;white-space:pre-line">${esc(msg)}</p><div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn btn-ghost btn-sm" data-r="0">Cancel</button><button class="btn btn-primary btn-sm" data-r="1">Yes, continue</button></div></div>`; document.body.appendChild(m); m.onclick = e => { const b = e.target.closest('[data-r]'); if (b || e.target === m) { m.remove(); res(!!(b && b.dataset.r === '1')); } }; }); }
  let products = [], leads = [], tests = [], stats = { views: {}, visits: {} }, editing = null, photos = [];

  /* ---------- auth ---------- */
  async function boot() {
    $('#login').hidden = true; $('#app').hidden = false;
    $('#demoBanner').hidden = S.live; const mb = $('#modeBadge'); mb.textContent = S.live ? '● Live database connected' : '● Demo mode (this browser)'; mb.classList.toggle('live', S.live);
    $('#liveInfo').textContent = S.live ? 'Connected. Products, photos and enquiries are shared across every device.' : 'Not connected yet — currently using this browser\'s storage. Follow these 4 steps (about 5 minutes, free):';
    await reload(); show('dash');
  }
  $('#loginForm').onsubmit = async e => { e.preventDefault(); const ok = await S.login($('#pw').value); if (ok) boot(); else { $('#loginErr').textContent = 'Wrong password. Please try again.'; $('#pw').select(); } };
  $('#logout').onclick = () => { S.logout(); location.reload(); };
  if (S.loggedIn()) boot(); else $('#pw').focus();

  async function reload() {
    products = await S.products();
    try { leads = await S.leads(); } catch (e) { leads = []; toast(e.message); }
    tests = await S.testimonials(); stats = await S.stats();
    $('#newCount').textContent = leads.filter(l => l.status === 'New').length || '';
    renderDash(); renderProducts(); renderLeads(); renderTests();
  }

  /* ---------- nav ---------- */
  function show(v) { $$('.view').forEach(x => x.classList.toggle('on', x.id === 'v-' + v)); $$('#sideNav button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); scrollTo(0, 0); if (v === 'edit' && !editing) startEdit(null); }
  $('#sideNav').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.v === 'edit') editing = null; show(b.dataset.v); };
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { if (g.dataset.go === 'edit') editing = null; show(g.dataset.go); } });

  /* ---------- dashboard ---------- */
  function renderDash() {
    const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }).format(new Date());
    $('#greet').textContent = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
    const hrs = S.hoursNow(); $('#todayLine').textContent = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' }) + ' · Shop is ' + (hrs.open ? 'OPEN — ' : 'CLOSED — ') + hrs.msg;
    const live = products.filter(p => p.active !== false), removed = products.length - live.length;
    const today = istDate(new Date().toISOString());
    const wk = Date.now() - 7 * 864e5;
    const lt = leads.filter(l => istDate(l.at) === today).length, lw = leads.filter(l => new Date(l.at) > wk).length;
    const conv = leads.filter(l => l.status === 'Converted').length;
    const visits = Object.values(stats.visits || {}).reduce((a, b) => a + b, 0);
    $('#kpis').innerHTML = [
      ['Live products', live.length, removed + ' removed / expired', 1], ['Enquiries today', lt, lw + ' this week'], ['New (to call)', leads.filter(l => l.status === 'New').length, leads.length + ' total enquiries'],
      ['Converted', conv, leads.length ? Math.round(conv / leads.length * 100) + '% conversion' : '—'], ['Site visits', visits, 'recorded visits'], ['Brands', new Set(live.map(p => p.brand)).size, CATS.length + ' categories']
    ].map(k => `<div class="kpi ${k[3] ? 'hl' : ''}"><small>${k[0]}</small><b>${k[1]}</b><span>${k[2]}</span></div>`).join('');
    // leads chart (14 days)
    const days = [...Array(14)].map((_, i) => istDate(new Date(Date.now() - (13 - i) * 864e5).toISOString()));
    const counts = days.map(d => leads.filter(l => istDate(l.at) === d).length); const mx = Math.max(1, ...counts);
    $('#leadChart').innerHTML = `<svg viewBox="0 0 560 190" style="width:100%">${counts.map((c, i) => { const h = c / mx * 140; return `<rect x="${i * 40 + 6}" y="${160 - h}" width="28" height="${Math.max(h, 2)}" rx="6" fill="${i === 13 ? '#00d1ff' : '#2f7bff'}" opacity="${i === 13 ? 1 : .75}"/><text x="${i * 40 + 20}" y="${152 - h}" text-anchor="middle" font-size="11" font-weight="700" fill="#0b1a2e">${c || ''}</text><text x="${i * 40 + 20}" y="180" text-anchor="middle" font-size="10" fill="#51657e">${days[i].slice(8)}</text>`; }).join('')}</svg>`;
    const by = {}; live.forEach(p => by[p.brand] = (by[p.brand] || 0) + 1); const bm = Math.max(1, ...Object.values(by));
    $('#brandChart').innerHTML = Object.entries(by).sort((a, b) => b[1] - a[1]).map(([b, n]) => `<div class="bar"><span>${esc(b)}</span><i style="width:${n / bm * 100}%"></i><em>${n}</em></div>`).join('');
    $('#latestLeads').innerHTML = leads.slice(0, 6).map(l => `<div class="mini"><div><b>${esc(l.name)}</b> · ${esc(l.phone)}<br><small>${esc(l.interest || l.type)}${l.product ? ' · ' + esc(l.product) : ''}</small></div><div style="text-align:right"><small>${ist(l.at)}</small><br><b class="st-${esc(l.status)}">${esc(l.status)}</b></div></div>`).join('') || '<p>No enquiries yet. They appear here as soon as a customer submits the pop-up or contact form.</p>';
    const v = Object.entries(stats.views || {}).sort((a, b) => b[1] - a[1]).slice(0, 6);
    $('#topViews').innerHTML = v.map(([id, n]) => { const p = products.find(x => x.id === id); return `<div class="mini"><span>${esc(p ? p.brand + ' — ' + p.name : id)}</span><b>${n} views</b></div>`; }).join('') || '<p>No product views recorded yet.</p>';
  }

  /* ---------- products ---------- */
  function fillSelects() {
    const brands = [...new Set(Object.keys(S.brands).concat(products.map(p => p.brand)))];
    $('#pBrand').innerHTML = '<option value="">All brands</option>' + brands.filter(b => b !== 'Universal Spares').map(b => `<option>${esc(b)}</option>`).join('');
    $('#pCat').innerHTML = '<option value="">All categories</option>' + CATS.map(c => `<option>${c}</option>`).join('');
    $('#eBrand').innerHTML = brands.filter(b => b !== 'Universal Spares').map(b => `<option>${esc(b)}</option>`).join('') + '<option value="__new">＋ New brand…</option>';
    $('#eCat').innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
    const sb = brands.filter(b => !['Alpha Technologies', 'Universal Spares'].includes(b));
    $('#compat').innerHTML = sb.map(b => `<label><input type="checkbox" value="${esc(b)}" checked><span>${esc(b)}</span></label>`).join('');
  }
  function renderProducts() {
    fillSelects();
    const q = ($('#pq').value || '').toLowerCase(), b = $('#pBrand').value, c = $('#pCat').value, st = $('#pStatus').value;
    const list = products.filter(p => (!b || p.brand === b) && (!c || p.category === c) && (st === 'all' || (st === 'live' ? p.active !== false : p.active === false)) && (!q || (p.name + p.brand + p.tech).toLowerCase().includes(q)));
    $('#plist').innerHTML = list.map(p => `<div class="pi ${p.active === false ? 'off' : ''}"><div class="im"><img class="${p.uploaded ? 'upl' : ''}" src="${esc(src(p.image))}" loading="lazy" alt=""><span class="st">${p.active === false ? 'REMOVED' : 'LIVE'}</span></div><div class="bd"><small>${esc(p.category === 'Spare Part' ? 'Spare part' : p.brand + ' · ' + p.category)}</small><b>${esc(p.name)}</b><small style="letter-spacing:0;text-transform:none;font-family:var(--body)">${(stats.views || {})[p.id] || 0} views${p.removedAt ? ' · removed ' + ist(p.removedAt) : ''}</small></div><div class="ac"><button data-a="edit" data-id="${esc(p.id)}">Edit</button>${p.active === false ? `<button class="rs" data-a="restore" data-id="${esc(p.id)}">Restore</button><button class="rm" data-a="delete" data-id="${esc(p.id)}">Delete forever</button>` : `<button class="rm" data-a="remove" data-id="${esc(p.id)}">Remove from site</button><a href="../#p=${encodeURIComponent(p.id)}" target="_blank">View ↗</a>`}</div></div>`).join('') || '<div class="empty">No products match.</div>';
  }
  ['#pq', '#pBrand', '#pCat', '#pStatus'].forEach(s => $(s).addEventListener('input', renderProducts));
  $('#plist').onclick = async e => {
    const b = e.target.closest('button[data-a]'); if (!b) return; const id = b.dataset.id, p = products.find(x => x.id === id);
    if (b.dataset.a === 'edit') { editing = p; show('edit'); startEdit(p); }
    if (b.dataset.a === 'remove') { if (!await ask(`Remove "${p.name}" from the customer website?\nYou can restore it later from Products → Removed.`)) return; await S.setActive(id, false); toast('Removed from website'); await reload(); }
    if (b.dataset.a === 'restore') { await S.setActive(id, true); toast('Restored — live again'); await reload(); }
    if (b.dataset.a === 'delete') { if (!await ask(`Permanently delete "${p.name}"? This cannot be undone.`)) return; await S.deleteProduct(id); toast('Deleted'); await reload(); }
  };

  /* ---------- editor ---------- */
  function specRow(k = '', v = '') { const d = document.createElement('div'); d.className = 'specrow'; d.innerHTML = `<input placeholder="Label (e.g. Height)" value="${esc(k)}"><input placeholder="Value (e.g. 482 mm)" value="${esc(v)}"><button type="button" title="Remove">✕</button>`; d.querySelector('button').onclick = () => d.remove(); $('#specRows').appendChild(d); return d; }
  $('#addSpec').onclick = () => specRow().querySelector('input').focus();
  $('#presets').innerHTML = SPEC_PRESETS.map(p => `<button type="button">${p}</button>`).join('');
  $('#presets').onclick = e => { const b = e.target.closest('button'); if (b) specRow(b.textContent).querySelectorAll('input')[1].focus(); };
  $('#eBrand').onchange = () => { $('#newBrandF').hidden = $('#eBrand').value !== '__new'; };
  $('#eCat').onchange = () => { const sp = $('#eCat').value === 'Spare Part'; $('#eBrand').closest('.fld').hidden = sp; if (sp) $('#newBrandF').hidden = true; };
  function startEdit(p) {
    fillSelects(); const f = $('#editor'); f.reset(); $('#specRows').innerHTML = ''; photos = [];
    $('#editTitle').textContent = p ? 'Edit: ' + p.name : 'Add a new product';
    if (p) {
      f.name.value = p.name || ''; f.tech.value = p.tech || ''; f.note.value = p.note || ''; f.features.value = (p.features || []).join('\n');
      if (![...$('#eBrand').options].some(o => o.value === p.brand)) $('#eBrand').insertAdjacentHTML('afterbegin', `<option>${esc(p.brand)}</option>`);
      $('#eBrand').value = p.brand; $('#eCat').value = p.category; f.featured.checked = !!p.featured; f.active.checked = p.active !== false;
      Object.entries(p.specs || {}).forEach(([k, v]) => specRow(k, v));
      photos = (p.images && p.images.length ? p.images : [p.image]).filter(Boolean).map(u => ({ url: u, uploaded: !!p.uploaded }));
      if (p.compat) $$('#compat input').forEach(i => i.checked = p.compat.includes(i.value));
      $('#previewLink').hidden = false; $('#previewLink').href = '../#p=' + encodeURIComponent(p.id);
    } else { ['Technology', 'Dimensions (W×D×H)', 'Storage', 'Suitable TDS', 'Warranty'].forEach(k => specRow(k)); $('#previewLink').hidden = true; }
    $('#newBrandF').hidden = true; $('#eBrand').closest('.fld').hidden = $('#eCat').value === 'Spare Part'; renderThumbs();
  }
  function renderThumbs() {
    const d = $('#drop'); d.querySelector('img') && d.querySelector('img').remove();
    if (photos[0]) { const im = new Image(); im.src = src(photos[0].url); d.prepend(im); $('#dropIn').style.opacity = 0; } else $('#dropIn').style.opacity = 1;
    $('#thumbs').innerHTML = photos.map((p, i) => `<div class="${i ? '' : 'cover'}" data-i="${i}" title="${i ? 'Click to make cover' : 'Cover photo'}"><img src="${esc(src(p.url))}"><button type="button" data-x="${i}">✕</button></div>`).join('');
  }
  $('#thumbs').onclick = e => { const x = e.target.closest('[data-x]'); if (x) { photos.splice(+x.dataset.x, 1); renderThumbs(); return; } const t = e.target.closest('[data-i]'); if (t) { const [p] = photos.splice(+t.dataset.i, 1); photos.unshift(p); renderThumbs(); } };
  const drop = $('#drop'); drop.onclick = () => $('#file').click();
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); };
  $('#file').onchange = e => addFiles(e.target.files);
  async function addFiles(files) {
    for (const f of [...files].filter(f => f.type.startsWith('image/')).slice(0, 6)) { toast('Processing photo…'); const url = await processPhoto(f, $('#studio').checked); photos.push({ url, uploaded: false, fresh: true }); renderThumbs(); }
    toast('Photo ready ✓');
  }
  /* auto studio: lifts the product off a plain background and places it on a soft studio sweep with reflection */
  function processPhoto(file, studio) {
    return new Promise((res, rej) => {
      const img = new Image(); img.onload = () => {
        const N = 1000, cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d');
        const drawStudio = () => { const gr = g.createLinearGradient(0, 0, 0, N); gr.addColorStop(0, '#e7ecf2'); gr.addColorStop(.7, '#e3e9f0'); gr.addColorStop(.72, '#d6dde6'); gr.addColorStop(1, '#cfd6e0'); g.fillStyle = gr; g.fillRect(0, 0, N, N); const rg = g.createRadialGradient(N / 2, N * .42, 50, N / 2, N * .42, N * .55); rg.addColorStop(0, 'rgba(255,255,255,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, N, N); };
        let cut = null;
        if (studio) cut = cutout(img);
        if (cut) {
          drawStudio();
          const s = Math.min(N * .64 / cut.width, N * .62 / cut.height), w = cut.width * s, h = cut.height * s, x = (N - w) / 2, floor = N * .81, y = floor - h;
          const sh = g.createRadialGradient(N / 2, floor + 4, 2, N / 2, floor + 4, w * .62); sh.addColorStop(0, 'rgba(10,25,45,.45)'); sh.addColorStop(1, 'rgba(10,25,45,0)');
          g.save(); g.translate(N / 2, floor + 4); g.scale(1, .09); g.translate(-N / 2, -(floor + 4)); g.fillStyle = sh; g.beginPath(); g.arc(N / 2, floor + 4, w * .62, 0, 7); g.fill(); g.restore();
          g.save(); g.globalAlpha = .18; g.translate(0, floor * 2); g.scale(1, -1); g.drawImage(cut, x, y, w, h); g.restore();
          const fade = g.createLinearGradient(0, floor, 0, floor + h * .45); fade.addColorStop(0, 'rgba(214,221,230,0)'); fade.addColorStop(1, 'rgba(208,215,225,1)'); g.fillStyle = fade; g.fillRect(0, floor, N, N - floor);
          g.filter = 'contrast(1.06) saturate(1.05)'; g.drawImage(cut, x, y, w, h); g.filter = 'none';
        } else {
          const s = Math.max(N / img.width, N / img.height); g.filter = studio ? 'contrast(1.06) saturate(1.06) brightness(1.02)' : 'none'; g.drawImage(img, (N - img.width * s) / 2, (N - img.height * s) / 2, img.width * s, img.height * s); g.filter = 'none';
          if (studio) { const v = g.createRadialGradient(N / 2, N / 2, N * .35, N / 2, N / 2, N * .75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = v; g.fillRect(0, 0, N, N); }
        }
        let out = cv.toDataURL('image/webp', .86); if (!out.startsWith('data:image/webp')) out = cv.toDataURL('image/jpeg', .86);
        URL.revokeObjectURL(img.src); res(out);
      }; img.onerror = rej; img.src = URL.createObjectURL(file);
    });
  }
  function cutout(img) {
    const W = 420, sc = W / Math.max(img.width, img.height), w = Math.round(img.width * sc), h = Math.round(img.height * sc);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data; const at = (x, y) => (y * w + x) * 4;
    const border = []; for (let x = 0; x < w; x += 3) { border.push(at(x, 0), at(x, h - 1)); } for (let y = 0; y < h; y += 3) { border.push(at(0, y), at(w - 1, y)); }
    const med = k => { const v = border.map(i => d[i + k]).sort((a, b) => a - b); return v[v.length >> 1]; }; const bg = [med(0), med(1), med(2)];
    const spread = border.reduce((a, i) => a + Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]), 0) / border.length;
    if (spread > 45) return null; // busy background → keep the photo as-is
    const T = 34, bgm = new Uint8Array(w * h), q = [];
    const push = (x, y) => { const k = y * w + x; if (bgm[k]) return; const i = k * 4; if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) < T * 1.6) { bgm[k] = 1; q.push(k); } };
    for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); } for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
    while (q.length) { const k = q.pop(), x = k % w, y = (k / w) | 0; if (x > 0) push(x - 1, y); if (x < w - 1) push(x + 1, y); if (y > 0) push(x, y - 1); if (y < h - 1) push(x, y + 1); }
    let fg = 0, minx = w, miny = h, maxx = 0, maxy = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!bgm[y * w + x]) { fg++; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
    const ratio = fg / (w * h); if (ratio < .06 || ratio > .92) return null;
    // full-resolution cutout using the low-res mask (smoothed)
    const S2 = Math.min(1, 1400 / Math.max(img.width, img.height)), FW = Math.round(img.width * S2), FH = Math.round(img.height * S2);
    const m = document.createElement('canvas'); m.width = w; m.height = h; const mg = m.getContext('2d'); const md = mg.createImageData(w, h);
    for (let k = 0; k < w * h; k++) { md.data[k * 4 + 3] = bgm[k] ? 0 : 255; } mg.putImageData(md, 0, 0);
    const out = document.createElement('canvas'); out.width = FW; out.height = FH; const og = out.getContext('2d');
    og.drawImage(img, 0, 0, FW, FH); og.globalCompositeOperation = 'destination-in'; og.filter = 'blur(1.2px)'; og.drawImage(m, 0, 0, FW, FH); og.filter = 'none';
    const f = FW / w, cx = Math.max(0, (minx - 2) * f), cy = Math.max(0, (miny - 2) * f), cw = Math.min(FW - cx, (maxx - minx + 4) * f), ch = Math.min(FH - cy, (maxy - miny + 4) * f);
    const fin = document.createElement('canvas'); fin.width = cw; fin.height = ch; fin.getContext('2d').drawImage(out, cx, cy, cw, ch, 0, 0, cw, ch); return fin;
  }
  $('#cancelEdit').onclick = () => { editing = null; show('products'); };
  $('#editor').onsubmit = async e => {
    e.preventDefault(); const f = e.target;
    let brand = $('#eBrand').value; if ($('#eCat').value === 'Spare Part') brand = 'Universal Spares'; else if (brand === '__new') { brand = f.newBrand.value.trim(); if (!brand) return toast('Enter the new brand name'); }
    if (!f.name.value.trim()) return toast('Enter the model name');
    if (!photos.length && !(editing && editing.image)) { if (!await ask('No photo added. Save without a photo?')) return; }
    const specs = {}; $$('.specrow').forEach(r => { const [k, v] = r.querySelectorAll('input'); if (k.value.trim() && v.value.trim()) specs[k.value.trim()] = v.value.trim(); });
    const btn = f.querySelector('[type=submit]'); btn.disabled = true; btn.textContent = 'Saving…';
    try {
      const imgs = [];
      for (const ph of photos) imgs.push(ph.fresh ? await S.uploadImage(ph.url, f.name.value) : ph.url);
      const p = Object.assign({}, editing || {}, {
        brand, category: $('#eCat').value, name: f.name.value.trim(), tech: f.tech.value.trim(), specs,
        features: f.features.value.split('\n').map(s => s.trim()).filter(Boolean), note: f.note.value.trim() || undefined,
        featured: f.featured.checked, active: f.active.checked, image: imgs[0] || (editing && editing.image) || '', images: imgs, uploaded: photos[0] ? !!photos[0].uploaded : !!(editing && editing.uploaded)
      });
      delete p.compat;
      if (!p.id) p.created = new Date().toISOString().slice(0, 10);
      const saved = await S.saveProduct(p);
      toast(p.active ? 'Saved — now live on the customer website ✓' : 'Saved (hidden from website)');
      editing = null; await reload(); show('products');
      if (saved && saved.id) { $('#pStatus').value = p.active ? 'live' : 'removed'; renderProducts(); }
    } catch (err) { toast(err.message); }
    btn.disabled = false; btn.textContent = 'Save & publish';
  };

  /* ---------- leads ---------- */
  function renderLeads() {
    const types = [...new Set(leads.map(l => l.type))];
    const cur = $('#lType').value; $('#lType').innerHTML = '<option value="">All sources</option>' + types.map(t => `<option ${t === cur ? 'selected' : ''}>${esc(t)}</option>`).join('');
    const q = ($('#lq').value || '').toLowerCase(), st = $('#lStatus').value, ty = $('#lType').value;
    const list = leads.filter(l => (!st || l.status === st) && (!ty || l.type === ty) && (!q || JSON.stringify(l).toLowerCase().includes(q)));
    $('#ltbl').innerHTML = '<tr><th>Date (IST)</th><th>Customer</th><th>Interest / product</th><th>Water</th><th>Question</th><th>Source</th><th>Status</th><th></th></tr>' + (list.map(l => `<tr><td>${ist(l.at)}</td><td><b>${esc(l.name)}</b><br><a href="tel:${esc(l.phone)}">${esc(l.phone)}</a>${l.email ? '<br>' + esc(l.email) : ''}${l.area ? '<br><small>' + esc(l.area) + '</small>' : ''}</td><td>${esc(l.interest || '')}${l.product ? '<br><small>' + esc(l.product) + '</small>' : ''}</td><td>${esc(l.source || '')}${l.time ? '<br><small>Call: ' + esc(l.time) + '</small>' : ''}</td><td class="q">${esc(l.message || '')}</td><td>${esc(l.type)}</td><td><select data-st="${esc(l.id)}">${['New', 'Contacted', 'Converted', 'Closed'].map(s => `<option ${s === l.status ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td><div class="acts"><a target="_blank" rel="noopener" href="https://wa.me/${esc(String(l.phone).replace(/\D/g, '').replace(/^(\d{10})$/, '91$1'))}?text=${encodeURIComponent('Hello ' + l.name + ', this is ALPHA TECHNOLOGIES regarding your enquiry.')}">WhatsApp</a><button data-del="${esc(l.id)}">✕</button></div></td></tr>`).join('') || '<tr><td colspan="8" style="text-align:center;padding:40px;color:#51657e">No enquiries yet.</td></tr>');
  }
  ['#lq', '#lStatus', '#lType'].forEach(s => $(s).addEventListener('input', renderLeads));
  $('#ltbl').addEventListener('change', async e => { const s = e.target.closest('[data-st]'); if (!s) return; await S.updateLead(s.dataset.st, { status: s.value }); const l = leads.find(x => x.id === s.dataset.st); if (l) l.status = s.value; renderDash(); $('#newCount').textContent = leads.filter(l => l.status === 'New').length || ''; toast('Status updated'); });
  $('#ltbl').addEventListener('click', async e => { const b = e.target.closest('[data-del]'); if (!b) return; if (!await ask('Delete this enquiry?')) return; await S.deleteLead(b.dataset.del); await reload(); });

  /* ---------- testimonials ---------- */
  let tEdit = null;
  function renderTests() {
    tests = tests.filter(t => !t.sample);
    $('#revCount').textContent = tests.length || '';
    $('#tlist').innerHTML = tests.map((t, i) => `<div class="tc"><div class="row" style="justify-content:space-between"><span class="stars">${'★'.repeat(t.rating || 5)}${'☆'.repeat(5 - (t.rating || 5))}</span><small style="color:#51657e">${t.at ? ist(t.at) : ''}</small></div><p>“${esc(t.text)}”</p><b>${esc(t.name)} <small style="color:#51657e;font-weight:600">${esc([t.place, t.about].filter(Boolean).join(' · '))}</small></b><small style="color:#51657e">${esc(t.source === 'Website' ? 'Posted by customer on website' : 'Added by owner')}</small><div class="row"><button class="btn btn-ghost btn-sm" data-te="${i}">Edit</button><button class="btn btn-ghost btn-sm" style="color:var(--red)" data-td="${i}">Delete</button></div></div>`).join('') || '<div class="empty">No reviews yet. When customers post a review on the website, it shows up here.</div>';
  }
  const tModal = $('#tModal'); tModal.onclick = e => { if (e.target === tModal || e.target.closest('[data-close]')) tModal.classList.remove('on'); };
  $('#addTest').onclick = () => { tEdit = null; $('#tForm').reset(); tModal.classList.add('on'); };
  $('#tlist').onclick = async e => { const ed = e.target.closest('[data-te]'), dl = e.target.closest('[data-td]'); if (ed) { tEdit = +ed.dataset.te; const t = tests[tEdit], f = $('#tForm'); f.name.value = t.sample ? '' : t.name; f.place.value = t.place || ''; f.rating.value = t.rating || 5; f.text.value = t.sample ? '' : t.text; tModal.classList.add('on'); } if (dl) { if (!await ask('Delete this review? It will be removed from the website.')) return; tests.splice(+dl.dataset.td, 1); await S.saveTestimonials(tests); renderTests(); } };
  $('#tForm').onsubmit = async e => { e.preventDefault(); const f = e.target; const t = { id: tEdit != null ? tests[tEdit].id : S.uid('t'), name: f.name.value.trim(), place: f.place.value.trim(), rating: +f.rating.value, text: f.text.value.trim(), at: tEdit != null ? tests[tEdit].at : new Date().toISOString(), source: tEdit != null ? tests[tEdit].source : 'Owner' }; if (tEdit != null) tests[tEdit] = Object.assign(tests[tEdit], t, { sample: false }); else tests.unshift(t); await S.saveTestimonials(tests); tModal.classList.remove('on'); renderTests(); toast('Review saved — live on website'); };

  /* ---------- reports (Excel) ---------- */
  const specStr = p => Object.entries(p.specs || {}).map(([k, v]) => k + ': ' + v).join(' | ');
  const prodRows = list => [['ID', 'Brand', 'Category', 'Model', 'Technology', 'Status', 'Bestseller', 'Views', 'Added', 'Last updated', 'Removed on', 'Specifications', 'Features']].concat(list.map(p => [p.id, p.category === 'Spare Part' ? '—' : p.brand, p.category, p.name, p.tech || '', p.active === false ? 'Removed' : 'Live', p.featured ? 'Yes' : '', (stats.views || {})[p.id] || 0, p.created || '', p.updated ? ist(p.updated) : '', p.removedAt ? ist(p.removedAt) : '', specStr(p), (p.features || []).join('; ')]));
  const leadRows = list => [['Date & time (IST)', 'Source', 'Name', 'Phone', 'Email', 'Area / pincode', 'Interested in', 'Product', 'Water source', 'Best time', 'Question / message', 'Status']].concat(list.map(l => [ist(l.at), l.type, l.name, l.phone, l.email || '', l.area || '', l.interest || '', l.product || '', l.source || '', l.time || '', l.message || '', l.status]));
  const stamp = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  function fullReport() {
    const live = products.filter(p => p.active !== false), rem = products.filter(p => p.active === false);
    const byStatus = s => leads.filter(l => l.status === s).length;
    const byBrand = {}; live.forEach(p => byBrand[p.brand] = (byBrand[p.brand] || 0) + 1);
    const byInt = {}; leads.forEach(l => { const k = l.interest || 'Not specified'; byInt[k] = (byInt[k] || 0) + 1; });
    const summary = [['ALPHA TECHNOLOGIES — Business report', ''], ['Generated (IST)', ist(new Date().toISOString())], ['Mode', S.live ? 'Live database' : 'Demo (this browser)'], ['', ''], ['Live products', live.length], ['Removed / expired products', rem.length], ['Total enquiries', leads.length], ['New', byStatus('New')], ['Contacted', byStatus('Contacted')], ['Converted', byStatus('Converted')], ['Closed', byStatus('Closed')], ['Site visits recorded', Object.values(stats.visits || {}).reduce((a, b) => a + b, 0)], ['', ''], ['Live products by brand', '']].concat(Object.entries(byBrand)).concat([['', ''], ['Enquiries by interest', '']]).concat(Object.entries(byInt));
    XLSXLite.download(`Alpha-Technologies-Report-${stamp()}.xlsx`, [
      { name: 'Summary', rows: summary }, { name: 'Live products', rows: prodRows(live) }, { name: 'Removed products', rows: prodRows(rem) }, { name: 'Enquiries', rows: leadRows(leads) },
      { name: 'Product views', rows: [['Brand', 'Model', 'Views']].concat(Object.entries(stats.views || {}).sort((a, b) => b[1] - a[1]).map(([id, n]) => { const p = products.find(x => x.id === id) || {}; return [p.brand || '', p.name || id, n]; })) },
      { name: 'Reviews', rows: [['Date (IST)', 'Name', 'Area', 'About', 'Rating', 'Review', 'Source']].concat(tests.map(t => [t.at ? ist(t.at) : '', t.name, t.place || '', t.about || '', t.rating || 5, t.text, t.source || ''])) },
      { name: 'Daily visits', rows: [['Date', 'Visits']].concat(Object.entries(stats.visits || {}).sort()) }
    ]);
    toast('Excel report downloaded');
  }
  $('#repFull').onclick = fullReport; $('#quickXlsx').onclick = fullReport;
  $('#repProducts').onclick = () => XLSXLite.download(`Alpha-Products-${stamp()}.xlsx`, [{ name: 'Products', rows: prodRows(products) }]);
  const leadsX = () => XLSXLite.download(`Alpha-Enquiries-${stamp()}.xlsx`, [{ name: 'Enquiries', rows: leadRows(leads) }]);
  $('#repLeads').onclick = leadsX; $('#leadsXlsx').onclick = leadsX;
  $('#repRange').onclick = () => { const a = $('#dFrom').value, b = $('#dTo').value; if (!a || !b) return toast('Pick both dates'); const list = leads.filter(l => { const d = istDate(l.at); return d >= a && d <= b; }); XLSXLite.download(`Alpha-Enquiries-${a}-to-${b}.xlsx`, [{ name: 'Enquiries', rows: leadRows(list) }]); };

  /* ---------- settings ---------- */
  $('#pwForm').onsubmit = async e => { e.preventDefault(); const f = e.target; if (f.nw.value.length < 8) return toast('Use at least 8 characters'); const ok = await S.changePassword(f.old.value, f.nw.value); toast(ok ? 'Password updated ✓' : 'Current password is wrong'); if (ok) f.reset(); };
  $('#publishAll').onclick = async () => { if (!S.live) return toast('Add your backendUrl in assets/js/config.js first (see backend/README.md).'); try { await S.publishAll(products); toast('Catalogue published to live database ✓'); } catch (e) { toast(e.message); } };
  $('#backup').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S.exportBackup())], { type: 'application/json' })); a.download = `alpha-backup-${stamp()}.json`; a.click(); };
  $('#restore').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { S.importBackup(JSON.parse(await f.text())); toast('Backup restored'); await reload(); } catch (err) { toast('Not a valid backup file'); } };
  $('#resetCat').onclick = async () => { if (!await ask('Reset the product catalogue to the original brochure list? Products you added will be removed.')) return; S.resetCatalogue(); await reload(); toast('Catalogue reset'); };
})();
