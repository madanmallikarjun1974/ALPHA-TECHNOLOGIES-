/* ALPHA TECHNOLOGIES — customer site */
(async function () {
  const C = window.ALPHA_CONFIG, S = window.AlphaStore;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wa = text => 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(text);
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2600); };
  S.trackVisit();

  let products = (await S.products()).filter(p => p.active !== false);
  const BR = S.brands;
  const brandOrder = ['KENT', 'AO Smith', 'Aquaguard', 'Livpure', 'Blue Star', 'Havells', 'Pureit', 'V-Guard'];
  const isSpare = p => p.category === 'Spare Part';
  const isPlant = p => ['RO Plant', 'DM Plant', 'Water Softener', 'Water Level Sensor', 'Heat Pump'].includes(p.category);
  const imgTag = (p, cls = '') => `<img class="${p.uploaded ? 'upl' : ''} ${cls}" src="${esc(p.image || 'assets/img/products/sp-cabinet.webp')}" alt="${esc(p.name)}" loading="lazy" decoding="async">`;

  /* ---------- header / nav ---------- */
  const top = $('#top');
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 40), { passive: true });
  $('#menuBtn').onclick = () => $('#mnav').classList.toggle('on');
  $$('#mnav a').forEach(a => a.onclick = () => $('#mnav').classList.remove('on'));
  $('#yr').textContent = new Date().getFullYear();
  ['#fabWa', '#heroWa'].forEach(s => { const a = $(s); if (!a) return; a.href = wa('Hello ALPHA TECHNOLOGIES, I would like to know more about water purifiers.'); a.target = '_blank'; a.rel = 'noopener'; });
  $('#mapLink').href = C.mapLink;
  $('#mapFrame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(C.mapEmbedQuery) + '&output=embed';

  /* ---------- live open / closed (IST) ---------- */
  function tickHours() {
    const h = S.hoursNow();
    $$('.status-pill').forEach(p => { p.classList.toggle('open', h.open); $('.lbl', p).textContent = h.open ? 'Open now' : 'Closed now'; $('.sub', p).textContent = '· ' + h.msg; });
    const hl = $('#heroLive'); if (hl) { hl.classList.toggle('open', h.open); $('b', hl).textContent = (h.open ? 'Open now · ' : 'Closed now · ') + h.msg; $('.cd', hl).textContent = (h.open ? 'closes in ' : 'opens in ') + h.countdown; }
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], idx = [1, 2, 3, 4, 5, 6, 0];
    $('#hrs').innerHTML = idx.map((d, i) => { const r = C.hours[d]; return `<div class="${d === h.dayIdx ? 'today' : ''} ${r ? '' : 'closed'}"><span>${days[i]}${d === h.dayIdx ? ' · Today' : ''}</span><span>${r ? h.fmt(r[0]) + ' – ' + h.fmt(r[1]) : 'Closed'}</span></div>`; }).join('');
  }
  tickHours(); setInterval(tickHours, 1000);

  /* ---------- hero: rotating ring of real purifiers ---------- */
  const hero = $('#hero'), ringEl = $('#ring');
  const RING = ['ao-p7', 'aq-eden', 'bs-stella', 'kent-grandplus', 'hv-graciamax', 'aq-blaze', 'bs-regalia', 'ao-z2pro', 'aq-astor', 'bs-imperia', 'kent-supremeextra', 'ao-x6plus'].map(id => products.find(p => p.id === id)).filter(Boolean);
  const N = RING.length, STEP = Math.PI * 2 / N;
  ringEl.innerHTML = RING.map((p, i) => `<div class="ri" data-i="${i}" data-id="${esc(p.id)}"><div class="gl"></div><div class="sh"></div><img class="r" src="assets/img/ring/${esc(p.id)}.webp" alt="" aria-hidden="true"><img class="p" src="assets/img/ring/${esc(p.id)}.webp" alt="${esc(p.brand + ' ' + p.name)}"></div>`).join('');
  $('#ringDots').innerHTML = RING.map(() => '<i></i>').join('');
  const items = $$('.ri', ringEl), dots = $$('#ringDots i');
  let target = 0, cur = 0, front = -1, mx = 0, mxs = 0, lastScrollIdx = 0;
  const heroP = () => { const r = hero.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
  function setFront(k) {
    if (k === front) return; front = k; const p = RING[k], t = $('.ri-txt');
    t.classList.add('sw'); setTimeout(() => { $('#riCount').textContent = String(k + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0'); $('#riBrand').textContent = p.brand; $('#riName').textContent = p.name; $('#riTags').innerHTML = (p.tech || '').split(/\s*\+\s*/).filter(Boolean).map(x => `<span>${esc(x)}</span>`).join(''); t.classList.remove('sw'); }, 180);
    dots.forEach((d, i) => d.classList.toggle('on', i === k));
  }
  function layout() {
    cur += (target - cur) * .09; mxs += (mx - mxs) * .06;
    const W = innerWidth, R = W < 760 ? W * .6 : Math.min(W * .43, 640);
    items.forEach((el, i) => {
      const a = i * STEP - cur * STEP + mxs * .25;
      const c = Math.cos(a), s = Math.sin(a), d = (c + 1) / 2;
      const x = s * R, z = (c - 1) * R * .9, sc = .4 + .6 * d * d;
      el.style.transform = `translateX(-50%) translate3d(${x}px, ${-(1 - d) * 26}px, ${z}px) scale(${sc.toFixed(3)})`;
      el.style.zIndex = Math.round(d * 100);
      el.style.opacity = (.18 + .82 * Math.pow(d, 1.4)).toFixed(3);
      el.style.filter = `brightness(${(.35 + .65 * d).toFixed(3)}) blur(${((1 - d) * 2.6).toFixed(2)}px)`;
      el.style.setProperty('--front', Math.max(0, (d - .9) * 10).toFixed(2));
    });
    let k = Math.round(cur) % N; if (k < 0) k += N; setFront(k);
    requestAnimationFrame(layout);
  }
  function onHeroScroll() {
    const p = heroP(); const idx = p * (N - 1);
    if (Math.abs(idx - lastScrollIdx) > .001) { target = idx; lastScrollIdx = idx; }
    $('#heroProg').style.width = (p * 100) + '%'; $('#scrollHint').style.opacity = p > .02 ? 0 : .8;
  }
  addEventListener('scroll', onHeroScroll, { passive: true }); onHeroScroll(); cur = target; requestAnimationFrame(layout);
  addEventListener('pointermove', e => { if (e.clientY < innerHeight) mx = (e.clientX / innerWidth - .5); }, { passive: true });
  const goTo = k => { const p = k / (N - 1); scrollTo({ top: hero.offsetTop + (hero.offsetHeight - innerHeight) * p, behavior: 'smooth' }); };
  $('#ringPrev').onclick = () => goTo(Math.max(0, front - 1)); $('#ringNext').onclick = () => goTo(Math.min(N - 1, front + 1));
  dots.forEach((d, i) => d.onclick = () => goTo(i));
  items.forEach(el => el.onclick = () => { const i = +el.dataset.i; if (i === front) openProduct(el.dataset.id); else goTo(i); });
  $('#riView').onclick = () => openProduct(RING[front].id);


  /* ---------- marquee ---------- */
  const names = brandOrder.concat(['RO Plants', 'DM Plants', 'Water Softeners', 'Level Sensors', 'Heat Pumps', 'Spare Parts']);
  $('#marquee').innerHTML = [...names, ...names].map(n => `<span>${n}</span>`).join('');
  $('#fBrands').innerHTML = brandOrder.map(b => `<a href="#brand-${BR[b].key}">${b}</a>`).join('');

  /* ---------- solutions bento ---------- */
  const tiles = [
    ['t-a', 'Water Purifiers', 'RO · UV · UF · Alkaline · Copper — 8 brands', 'assets/img/products/aq-eden.webp', '#brands'],
    ['t-b dark', 'RO Plants', '100 – 5,000 LPH', 'assets/img/products/cat-roplant.webp', '#industrial'],
    ['t-c', 'Water Softeners', 'Home to industrial', 'assets/img/products/cat-softener.webp', '#industrial'],
    ['t-d', 'DM Plants', 'Ion-exchange', 'assets/img/products/cat-dmplant.webp', '#industrial'],
    ['t-e dark', 'Commercial RO', 'Offices & kitchens', 'assets/img/products/kent-elite2plus.webp', '#brands'],
    ['t-f', 'Water Level Sensors', 'Auto motor control', 'assets/img/products/cat-levelcontroller.webp', '#industrial'],
    ['t-g', 'Heat Pumps', 'Efficient hot water', 'assets/img/products/cat-heatpump.webp', '#industrial'],
    ['t-h', 'Spare Parts', 'Every brand', 'assets/img/products/sp-pump.webp', '#spares']
  ];
  $('#bento').innerHTML = tiles.map(t => `<a class="tile ${t[0]} rv" href="${t[4]}"><img src="${t[3]}" alt="${t[1]}" loading="lazy"><div class="lbl"><div><h3>${t[1]}</h3><p>${t[2]}</p></div><span class="go"><svg width="18" height="18"><use href="#i-arrow"/></svg></span></div></a>`).join('');

  /* ---------- cards ---------- */
  const techTags = t => (t || '').split(/\s*\+\s*/).filter(Boolean).slice(0, 4).map(x => `<span>${esc(x)}</span>`).join('');
  const isNew = p => p.created && (Date.now() - new Date(p.created).getTime()) < 1000 * 60 * 60 * 24 * 21 && !String(p.id).match(/^(ao|kent|aq|lp|bs|hv|pu|vg|at|sp)-/);
  const card = p => `<article class="card" data-id="${esc(p.id)}" tabindex="0"><div class="ph">${imgTag(p)}${isNew(p) ? '<span class="badge new">NEW</span>' : (p.featured ? '<span class="badge">BESTSELLER</span>' : '')}<div class="shine"></div></div><div class="bd"><div class="br">${esc(isSpare(p) ? 'Spare part' : p.brand)}</div><h4>${esc(p.name)}</h4><div class="tags">${techTags(p.tech)}</div><div class="more">View details<i><svg width="16" height="16"><use href="#i-arrow"/></svg></i></div></div></article>`;

  /* ---------- brand sections ---------- */
  const FILTERS = [['All', () => true], ['RO', p => /\bRO\b/.test(p.tech)], ['UV / UF only', p => !/\bRO\b/.test(p.tech) && /UV|UF/.test(p.tech)], ['Alkaline', p => /alkal/i.test(p.tech + p.name)], ['Copper', p => /copper|kop/i.test(p.tech + p.name)], ['Hot water', p => /hot/i.test(p.tech + p.name)], ['Under-counter', p => /under|utc/i.test(p.name + JSON.stringify(p.specs || {}))], ['Commercial', p => /commercial/i.test(p.category)]];
  let fIdx = 0, query = '';
  $('#filters').innerHTML = FILTERS.map((f, i) => `<button class="${i ? '' : 'on'}" data-f="${i}">${f[0]}</button>`).join('');
  $('#filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; fIdx = +b.dataset.f; $$('#filters button').forEach(x => x.classList.toggle('on', x === b)); renderBrands(); };
  $('#q').oninput = e => { query = e.target.value.trim().toLowerCase(); renderBrands(); };
  const matches = p => FILTERS[fIdx][1](p) && (!query || (p.name + ' ' + p.brand + ' ' + p.tech + ' ' + JSON.stringify(p.specs || {}) + ' ' + (p.features || []).join(' ')).toLowerCase().includes(query));
  const sparesFor = b => products.filter(p => isSpare(p) && (!p.compat || p.compat.includes(b) || p.brand === b));
  function renderBrands() {
    const extraBrands = [...new Set(products.filter(p => !isSpare(p) && !isPlant(p)).map(p => p.brand))].filter(b => !brandOrder.includes(b) && b !== 'Universal Spares' && b !== 'Alpha Technologies');
    const order = brandOrder.concat(extraBrands);
    $('#brandbar').innerHTML = order.map(b => `<a href="#brand-${(BR[b] || {}).key || b.toLowerCase().replace(/\W+/g, '')}">${esc(b)}</a>`).join('');
    $('#brandSections').innerHTML = order.map(b => {
      const meta = BR[b] || { key: b.toLowerCase().replace(/\W+/g, ''), tone: '#2f7bff', blurb: '' };
      const list = products.filter(p => p.brand === b && !isSpare(p) && matches(p));
            const initials = b.replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
      return `<div class="brand-sec" id="brand-${meta.key}"><div class="brand-head"><div class="brand-mono" style="--tone:${meta.tone}">${initials}</div><div><h3>${esc(b)} <span class="grad-text">water purifiers</span></h3><p>${esc(meta.blurb)}</p></div><div class="count">${list.length} models</div></div>
        ${list.length ? `<div class="rail-x">${list.map(card).join('')}</div>` : `<div class="empty">No ${esc(b)} models match this filter.</div>`}
        </div>`;
    }).join('');
    bindCards($('#brandSections'));
  }
  renderBrands();
  // highlight brand in bar
  const bio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('#brandbar a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); } }), { rootMargin: '-45% 0px -50% 0px' });
  const observeBrands = () => $$('.brand-sec').forEach(s => bio.observe(s)); observeBrands();

  /* ---------- industrial ---------- */
  const plants = products.filter(isPlant);
  $('#ind').innerHTML = plants.map(p => `<div class="ind-card rv" data-id="${esc(p.id)}">${imgTag(p)}<div><h4>${esc(p.name)}</h4><p>${esc(p.tech)}</p></div></div>`).join('');
  $$('#ind .ind-card').forEach(el => el.onclick = () => openProduct(el.dataset.id));

  /* ---------- spares ---------- */
  const SPT = [['All parts', () => true], ['Membranes & filters', p => /membrane|filter|cartridge|kit|carbon|alkaline|mineral|sediment/i.test(p.name)], ['Pumps & electricals', p => /pump|smps|adapter|solenoid|valve|uv|lamp|sensor|switch/i.test(p.name)], ['Taps, cabinets & fittings', p => /tap|faucet|cabinet|fitting|tube|pipe/i.test(p.name)]];
  let spF = 0;
  function renderSpares() {
    const list = products.filter(p => isSpare(p) && SPT[spF][1](p));
    $('#spareGrid').innerHTML = list.map(card).join('') || '<div class="empty">No spare parts listed in this group yet.</div>';
    bindCards($('#spareGrid'));
  }
  $('#spareFilters').innerHTML = SPT.map((t, i) => `<button class="${i ? '' : 'on'}" data-t="${i}">${t[0]}</button>`).join('');
  $('#spareFilters').onclick = e => { const b = e.target.closest('button'); if (!b) return; spF = +b.dataset.t; $$('#spareFilters button').forEach(x => x.classList.toggle('on', x === b)); renderSpares(); };
  renderSpares();

  /* ---------- how it works ---------- */
  const FLOW = [['Sediment', 'Traps sand, rust & silt down to ~5 micron.', 'i-box'], ['Pre-carbon', 'Removes chlorine, odour & colour.', 'i-flask'], ['RO membrane', 'Rejects dissolved salts, heavy metals, hardness.', 'i-shield'], ['UV', 'Inactivates bacteria & viruses.', 'i-drop'], ['UF', 'Hollow-fibre barrier for cysts & particles.', 'i-shield'], ['Post-carbon', 'Polishes taste before you drink.', 'i-flask'], ['Minerals / pH', 'Adds calcium, magnesium, copper, zinc.', 'i-drop']];
  $('#flow').innerHTML = FLOW.map((f, i) => `<div class="st"><span class="ic"><svg width="22" height="22"><use href="#${f[2]}"/></svg></span><span class="n" style="display:block;margin-top:16px">0${i + 1}</span><h4>${f[0]}</h4><p>${f[1]}</p></div>`).join('');
  new IntersectionObserver(es => es.forEach(en => en.isIntersecting && en.target.classList.add('on')), { threshold: .3 }).observe($('#flow'));

  /* ---------- services ---------- */
  const SVC = [['i-tool', 'Installation', 'Wall, counter or under-sink installation with proper plumbing, pressure checks and a TDS reading before we leave.'], ['i-shield', 'Repair & service', 'All major brands — low flow, leakage, noise, bad taste, error lights. Genuine & compatible spares carried in the van.'], ['i-cal', 'AMC plans', 'Annual maintenance with scheduled filter changes, membrane checks and priority visits.'], ['i-flask', 'Water testing', 'TDS, hardness and pH testing so you buy only the technology your water needs.'], ['i-factory', 'Plant commissioning', 'RO, DM and softener plants for apartments, hotels, hospitals and industries — designed, installed, maintained.'], ['i-box', 'Wholesale & dealers', 'Bulk supply of purifiers, filters, membranes and spares for dealers and service technicians.']];
  $('#svc').innerHTML = SVC.map(s => `<div class="s rv"><div class="ic"><svg width="26" height="26"><use href="#${s[0]}"/></svg></div><h4>${s[1]}</h4><p>${s[2]}</p></div>`).join('');

  /* ---------- showroom wall ---------- */
  const pics = products.filter(p => p.image && !isSpare(p)); const cols = 5;
  $('#wallCols').innerHTML = Array.from({ length: cols }, (_, c) => `<div class="wall-col" data-speed="${[.25, -.15, .35, -.1, .2][c]}">${pics.filter((_, i) => i % cols === c).concat(pics.filter((_, i) => i % cols === (c + 2) % cols)).slice(0, 8).map(p => `<img src="${esc(p.image)}" alt="${esc(p.name)}" data-id="${esc(p.id)}" loading="lazy">`).join('')}</div>`).join('');
  $('#wallCount').textContent = Math.floor(products.filter(p => !isSpare(p)).length / 5) * 5 + '+ models.';
  $$('#wallCols img').forEach(i => i.onclick = () => openProduct(i.dataset.id));
  const wall = $('#wall');
  addEventListener('scroll', () => { const r = wall.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = (innerHeight - r.top) / (innerHeight + r.height); $$('.wall-col', wall).forEach(c => c.style.transform = `translateY(${(k - .5) * +c.dataset.speed * -600}px)`); }, { passive: true });

  /* ---------- customer reviews ---------- */
  let tests = (await S.testimonials()).filter(t => !t.sample);
  function renderReviews() {
    const has = tests.length > 0;
    $('#rvEmpty').style.display = has ? 'none' : '';
    $('#tst').style.display = has ? '' : 'none';
    $('#tst').innerHTML = tests.map(t => `<div class="t"><div class="stars">${'★'.repeat(t.rating || 5)}${'☆'.repeat(5 - (t.rating || 5))}</div><p>“${esc(t.text)}”</p><div class="who"><span class="av">${esc((t.name || '?').trim()[0] || '?')}</span><div><b>${esc(t.name)}</b><br><small>${esc([t.place, t.about].filter(Boolean).join(' · '))}${t.at ? ' · ' + new Date(t.at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : ''}</small></div></div></div>`).join('');
    const avg = has ? tests.reduce((a, t) => a + (+t.rating || 5), 0) / tests.length : 0;
    $('#rvSum').innerHTML = has ? `<b>${avg.toFixed(1)}</b><span class="stars">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))}</span><small>${tests.length} review${tests.length > 1 ? 's' : ''}</small>` : '<small>Be the first to review us</small>';
  }
  renderReviews();
  let tsi = 0; setInterval(() => { const el = $('#tst'); if (tests.length > 1 && !el.matches(':hover') && el.scrollWidth > el.clientWidth) { tsi = (tsi + 1) % tests.length; el.scrollTo({ left: tsi * 400, behavior: 'smooth' }); } }, 4500);
  const starBtns = $$('#starsIn button');
  const setStars = n => { $('#reviewForm [name=rating]').value = n; starBtns.forEach(b => b.classList.toggle('on', +b.dataset.s <= n)); };
  starBtns.forEach(b => b.onclick = () => setStars(+b.dataset.s)); setStars(5);
  $('#reviewForm').onsubmit = async e => {
    e.preventDefault(); const f = e.target; const d = Object.fromEntries(new FormData(f).entries());
    if (!d.name.trim() || d.text.trim().length < 5) { toast('Please enter your name and a short review.'); return; }
    const t = { id: S.uid('r'), name: d.name.trim().slice(0, 60), place: d.place.trim().slice(0, 60), about: d.about, rating: Math.min(5, Math.max(1, +d.rating || 5)), text: d.text.trim().slice(0, 600), at: new Date().toISOString(), source: 'Website' };
    try { await S.addReview(t); tests.unshift(t); renderReviews(); f.reset(); setStars(5); toast('Thank you! Your review is now live.'); $('#tst').scrollTo({ left: 0 }); }
    catch (err) { toast('Could not post your review right now — please try again.'); }
  };

  /* ---------- contact form ---------- */
  const interests = ['Water purifier (home)', 'Commercial purifier', 'RO plant', 'DM plant', 'Water softener', 'Water level sensor', 'Heat pump', 'Spare parts', 'Service / repair', 'AMC', 'Dealer / wholesale', 'Other'];
  $('#interestSel').innerHTML = interests.map(i => `<option>${i}</option>`).join('');
  const formData = f => Object.fromEntries(new FormData(f).entries());
  const validPhone = s => /^[+\d][\d\s-]{8,}$/.test((s || '').trim());
  const leadText = d => `New enquiry — ALPHA TECHNOLOGIES website\nName: ${d.name}\nPhone: ${d.phone}${d.area ? '\nArea: ' + d.area : ''}${d.interest ? '\nInterested in: ' + d.interest : ''}${d.product ? '\nProduct: ' + d.product : ''}${d.source ? '\nWater source: ' + d.source : ''}${d.time ? '\nCall time: ' + d.time : ''}${d.message ? '\nQuestion: ' + d.message : ''}`;
  function check(f) { const d = formData(f); let ok = true; $$('[required]', f).forEach(i => { const bad = !i.value.trim() || (i.name === 'phone' && !validPhone(i.value)); i.style.borderColor = bad ? 'var(--red)' : ''; if (bad) ok = false; }); if (!ok) toast('Please fill your name, a valid phone number and your question.'); return ok ? d : null; }
  $('#contactForm').onsubmit = async e => { e.preventDefault(); const d = check(e.target); if (!d) return; await S.addLead(Object.assign({ type: 'Contact form' }, d)); $('#cfOk').classList.add('on'); e.target.reset(); toast('Question sent ✓'); };
  $('#cfWa').onclick = async () => { const f = $('#contactForm'); const d = check(f); if (!d) return; await S.addLead(Object.assign({ type: 'Contact form (WhatsApp)' }, d)); open(wa(leadText(d)), '_blank'); };

  /* ---------- modals ---------- */
  function openModal(m) { m.classList.add('on'); document.body.style.overflow = 'hidden'; }
  function closeModal(m) { m.classList.remove('on'); document.body.style.overflow = ''; if (m.id === 'wModal') sessionStorage.setItem('alpha.welSeen', '1'); }
  $$('.modal').forEach(m => { m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); }); });
  addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal.on').forEach(closeModal); });

  /* welcome popup — first thing on open, skippable */
  const needs = ['New purifier', 'Service / repair', 'RO / DM plant', 'Water softener', 'Spare parts', 'Other'];
  $('#welNeed').innerHTML = needs.map((n, i) => `<label><input type="radio" name="interest" value="${n}" ${i ? '' : 'checked'}><span>${n}</span></label>`).join('');
  const welDone = localStorage.getItem('alpha.welDone'), welSeen = sessionStorage.getItem('alpha.welSeen');
  if (!welDone && !welSeen) setTimeout(() => openModal($('#wModal')), 900);
  $('#welForm').onsubmit = async e => { e.preventDefault(); const d = check(e.target); if (!d) return; await S.addLead(Object.assign({ type: 'Welcome pop-up', product: e.target.dataset.product || '' }, d)); delete e.target.dataset.product; localStorage.setItem('alpha.welDone', Date.now()); $('#welOk').classList.add('on'); e.target.style.display = 'none'; setTimeout(() => closeModal($('#wModal')), 2200); };
  function enquire(topic) { const m = $('#wModal'); $('#welForm').style.display = ''; $('#welOk').classList.remove('on'); $('#wTitle').textContent = topic || 'Quick enquiry'; const ta = $('#welForm textarea'); if (topic) ta.value = topic + ' — '; openModal(m); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-enquire]'); if (b) enquire(b.dataset.enquire); });

  /* ---------- product modal ---------- */
  function processFor(p) {
    const t = (p.tech + ' ' + p.name).toUpperCase();
    if (p.category === 'RO Plant') return [['Raw-water pump', 'Feeds water from sump to the plant at steady pressure.'], ['Sand filter', 'Multi-grade media removes suspended solids & turbidity.'], ['Activated-carbon filter', 'Removes chlorine, odour and organics.'], ['Antiscalant dosing', 'Protects membranes from scaling.'], ['Micron cartridge', '5-micron guard filter before the high-pressure pump.'], ['High-pressure pump + RO membranes', 'Membranes reject dissolved salts and impurities.'], ['UV + storage', 'Treated water is sterilised and stored for use.']];
    if (p.category === 'DM Plant') return [['Cation exchanger', 'Swaps calcium, magnesium & sodium for hydrogen ions.'], ['Anion exchanger', 'Swaps chlorides, sulphates & nitrates for hydroxyl ions.'], ['Mixed bed (optional)', 'Polishes water to very low conductivity.'], ['Conductivity check', 'Panel meter confirms outlet quality.'], ['Regeneration', 'Acid & alkali restore the resins periodically.']];
    if (p.category === 'Water Softener') return [['Service', 'Hard water passes through softening resin — calcium & magnesium are captured.'], ['Backwash', 'Loosens the resin bed and flushes dirt.'], ['Brine draw', 'Salt solution from the brine tank regenerates the resin.'], ['Rinse', 'Excess salt is rinsed out; soft water resumes.']];
    if (p.category === 'Water Level Sensor') return [['Sense', 'Probes / floats detect the water level in sump and overhead tank.'], ['Decide', 'Controller logic checks levels and dry-run conditions.'], ['Act', 'Motor switches ON when the tank is low and OFF when full.'], ['Protect', 'No overflow, no dry running — saves water and power.']];
    if (p.category === 'Heat Pump') return [['Evaporate', 'Refrigerant absorbs heat from the surrounding air.'], ['Compress', 'Compressor raises the refrigerant temperature.'], ['Condense', 'Heat transfers into the stored water.'], ['Expand & repeat', 'Refrigerant cools and the cycle continues.']];
    if (p.category === 'Spare Part') return [['Inspect', 'Technician checks flow, TDS and the part condition.'], ['Replace', 'Old part removed; new part fitted with correct fittings.'], ['Flush & test', 'System flushed, leak-checked and output TDS tested.']];
    const s = [];
    if (/UF\b/.test(t) && !/\bRO\b/.test(t) && !/UV/.test(t)) return [['Sediment + UF', 'Gravity pushes water through an ultra-filtration membrane that holds back dirt, bacteria and cysts — no electricity needed.'], ['Storage', 'Purified water collects in the transparent storage chamber.']];
    s.push(['Sediment pre-filter', 'Removes sand, rust, silt and suspended particles.']);
    if (/\bRO\b/.test(t)) s.push(['Activated carbon', 'Adsorbs chlorine, bad odour, colour and organic chemicals.']);
    if (/\bRO\b/.test(t)) s.push(['RO membrane' + (/SCMT/.test(t) ? ' + SCMT' : ''), 'Removes dissolved salts (TDS), heavy metals and hardness' + (/SCMT/.test(t) ? '; Silver Charged Membrane Technology keeps the membrane surface hygienic.' : '.')]);
    if (/UV/.test(t)) s.push(['UV sterilisation' + (/LED/.test(t) ? ' (UV LED)' : ''), 'Ultraviolet light inactivates bacteria and viruses.' + (/IN TANK|UV IN/.test(t) ? ' Extra UV inside the storage tank keeps stored water pure.' : '')]);
    if (/UF/.test(t)) s.push(['UF membrane', 'Hollow-fibre ultra-filtration removes cysts and fine particles.']);
    if (/TDS/.test(t)) s.push(['TDS control', 'Blends in essential natural minerals so taste stays natural.']);
    if (/MIN|MINERAL|\bMC\b|\bMP\b|\bMF\b|CFM|TA\b/.test(t)) s.push(['Mineraliser / taste adjuster', 'Adds calcium & magnesium and balances taste.']);
    if (/COPPER|KOP|CFM|\bCU\b/.test(t) || p.brand === 'Aquaguard') s.push(['Copper' + (p.brand === 'Aquaguard' ? ' + Zinc booster' : ''), 'Infuses copper' + (p.brand === 'Aquaguard' ? ' and zinc' : '') + ' within safe limits for its health goodness.']);
    if (/ALKAL/.test(t)) s.push(['Alkaline boost', 'Raises pH (around 8) for smooth, refreshing water.']);
    if (/SS\b/.test(t) || /stainless/i.test(JSON.stringify(p.specs || {}))) s.push(['Stainless-steel storage', 'Hygienic steel tank — no plastic contact for stored water.']);
    if (/HOT/.test(t)) s.push(['Hot water', 'Dedicated heater dispenses hot water on demand.']);
    s.push(['Pure water out', 'Safe, great-tasting drinking water — ready at the tap.']);
    return s;
  }
  function dimsSvg(p) {
    const e = Object.entries(p.specs || {}).find(([k]) => /dimension/i.test(k)); if (!e) return '';
    const nums = (e[1].match(/[\d.]+/g) || []).map(Number); if (nums.length < 3) return '';
    const order = (e[0].match(/\(([^)]*)\)/) || [, 'W×D×H'])[1].toUpperCase().replace(/[^LWDH]/g, '').split('');
    const v = {}; order.forEach((k, i) => v[k === 'L' ? 'W' : k] = nums[i]);
    const unit = (e[1].match(/mm|cm|in/) || ['mm'])[0];
    let W = v.W || nums[0], D = v.D || nums[1], Hh = v.H || nums[2];
    const m = Math.max(W, D, Hh), s = 170 / m; const w = W * s, d = D * s * .55, h = Hh * s;
    const x0 = 120, y0 = 250, c = .866;
    const P = (x, y) => `${x.toFixed(1)},${y.toFixed(1)}`;
    const A = [x0, y0], B = [x0 + w * c, y0 + w * .5], Cc = [x0 + w * c + d * c, y0 + w * .5 - d * .5], Dd = [x0 + d * c, y0 - d * .5];
    const up = q => [q[0], q[1] - h];
    return `<svg class="dimsvg" viewBox="0 0 420 330"><defs><linearGradient id="gF" x1="0" x2="1"><stop offset="0" stop-color="#2f7bff" stop-opacity=".2"/><stop offset="1" stop-color="#00d1ff" stop-opacity=".08"/></linearGradient></defs>
      <polygon points="${P(...A)} ${P(...B)} ${P(...up(B))} ${P(...up(A))}" fill="url(#gF)" stroke="#2f7bff" stroke-width="1.6"/>
      <polygon points="${P(...B)} ${P(...Cc)} ${P(...up(Cc))} ${P(...up(B))}" fill="rgba(47,123,255,.06)" stroke="#2f7bff" stroke-width="1.6"/>
      <polygon points="${P(...up(A))} ${P(...up(B))} ${P(...up(Cc))} ${P(...up(Dd))}" fill="rgba(0,209,255,.12)" stroke="#2f7bff" stroke-width="1.6"/>
      <line x1="${A[0]}" y1="${A[1] + 18}" x2="${B[0]}" y2="${B[1] + 18}" stroke="#51657e" stroke-dasharray="4 4"/><text x="${(A[0] + B[0]) / 2 - 10}" y="${(A[1] + B[1]) / 2 + 42}" font-family="Sora" font-weight="700" font-size="14" fill="#0b1a2e">W ${W} ${unit}</text>
      <line x1="${B[0] + 14}" y1="${B[1] + 8}" x2="${Cc[0] + 14}" y2="${Cc[1] + 8}" stroke="#51657e" stroke-dasharray="4 4"/><text x="${(B[0] + Cc[0]) / 2 + 18}" y="${(B[1] + Cc[1]) / 2 + 26}" font-family="Sora" font-weight="700" font-size="14" fill="#0b1a2e">D ${D} ${unit}</text>
      <line x1="${A[0] - 18}" y1="${A[1]}" x2="${A[0] - 18}" y2="${A[1] - h}" stroke="#51657e" stroke-dasharray="4 4"/><text x="${A[0] - 30}" y="${A[1] - h / 2}" font-family="Sora" font-weight="700" font-size="14" fill="#0b1a2e" text-anchor="end">H ${Hh} ${unit}</text></svg>
      <p class="note" style="text-align:center">${esc(e[0])}: <b>${esc(e[1])}</b></p>`;
  }
  function openProduct(id) {
    const p = products.find(x => x.id === id); if (!p) return; S.trackView(id);
    const specs = Object.entries(p.specs || {});
    const proc = processFor(p);
    const dims = dimsSvg(p);
    const compat = isSpare(p) ? '<p class="note">Sizes and fittings vary by purifier model — tell us your model and we\'ll supply the right part.</p>' : '';
    $('#pBody').innerHTML = `<div class="pm"><div><div class="pm-ph" id="pmPh">${imgTag(p)}<span class="hint">MOVE TO ZOOM · 3D TILT</span></div>${(p.images || []).length > 1 ? `<div class="pm-th">${p.images.map((u, i) => `<img src="${esc(u)}" data-u="${esc(u)}" class="${i ? '' : 'on'}" alt="">`).join('')}</div>` : ''}</div><div class="pm-bd">
      <div class="br">${esc(isSpare(p) ? 'Spare part' : p.brand + ' · ' + p.category)}</div><h3>${esc(p.name)}</h3>
      <div class="tags" style="display:flex;gap:6px;flex-wrap:wrap">${(p.tech || '').split(/\s*\+\s*/).filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join('')}</div>
      <div class="tabs"><button class="on" data-t="0">Specifications</button><button data-t="1">How it purifies</button>${dims ? '<button data-t="2">Dimensions</button>' : ''}<button data-t="3">Features</button></div>
      <div class="tabp on" data-p="0"><table class="spec">${specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('') || '<tr><td>Details</td><td>Ask our expert for the full specification sheet.</td></tr>'}</table>${compat}${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}</div>
      <div class="tabp" data-p="1"><div class="proc">${proc.map((s, i) => `<div style="animation-delay:${i * .08}s"><i>${String(i + 1).padStart(2, '0')}</i><span><b>${esc(s[0])}</b><small>${esc(s[1])}</small></span></div>`).join('')}</div></div>
      ${dims ? `<div class="tabp" data-p="2">${dims}</div>` : ''}
      <div class="tabp" data-p="3"><ul class="feat">${(p.features || []).concat(['Supply, installation & after-sales service by ALPHA TECHNOLOGIES']).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
      <div class="pm-cta"><button class="btn btn-primary" id="pmEnq">Enquire about this <svg><use href="#i-arrow"/></svg></button><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa('Hello ALPHA TECHNOLOGIES, I am interested in ' + p.brand + ' ' + p.name + '. Please share details and best price.')}"><svg><use href="#i-wa"/></svg>WhatsApp</a><a class="btn btn-ghost" href="tel:+918050234914"><svg><use href="#i-phone"/></svg>Call</a></div>
      <p class="note">Price on request — call or WhatsApp for our best wholesale / retail offer.</p></div></div>`;
    const tabs = $$('.tabs button', $('#pBody'));
    tabs.forEach(b => b.onclick = () => { tabs.forEach(x => x.classList.toggle('on', x === b)); $$('.tabp', $('#pBody')).forEach(x => x.classList.toggle('on', x.dataset.p === b.dataset.t)); if (b.dataset.t === '1') $$('.proc div', $('#pBody')).forEach(d => { d.style.animation = 'none'; d.offsetHeight; d.style.animation = ''; }); });
    const ph = $('#pmPh'), im = $('img', ph);
    $$('.pm-th img', $('#pBody')).forEach(t => t.onclick = () => { im.src = t.dataset.u; $$('.pm-th img', $('#pBody')).forEach(x => x.classList.toggle('on', x === t)); });
    ph.onmousemove = e => { const r = ph.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; im.style.transformOrigin = `${x * 100}% ${y * 100}%`; im.style.transform = `perspective(900px) rotateY(${(x - .5) * 10}deg) rotateX(${(.5 - y) * 10}deg) scale(1.55)`; };
    ph.onmouseleave = () => { im.style.transform = ''; };
    $('#pmEnq').onclick = () => { closeModal($('#pModal')); setTimeout(() => { enquire('Enquiry: ' + p.brand + ' ' + p.name); $('#welForm').dataset.product = p.name; }, 250); };
    openModal($('#pModal'));
  }
  function bindCards(root) {
    $$('.card', root).forEach(c => {
      c.onclick = () => openProduct(c.dataset.id);
      c.onkeydown = e => { if (e.key === 'Enter') openProduct(c.dataset.id); };
      c.onmousemove = e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.transform = `perspective(800px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg) translateY(-4px)`; c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); };
      c.onmouseleave = () => c.style.transform = '';
    });
  }
  // deep link: #p=<id>
  if (location.hash.startsWith('#p=')) openProduct(decodeURIComponent(location.hash.slice(3)));

  /* ---------- stats ---------- */
  const nP = products.filter(p => !isSpare(p) && !isPlant(p)).length;
  $('#stats').innerHTML = [[brandOrder.length, 'Purifier brands'], [nP + '+', 'Purifier models'], [products.filter(isSpare).length + '+', 'Spare-part types'], ['6', 'Solution categories'], ['6 days', 'Open Mon–Sat, 9–8']].map(x => `<div class="rv"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');

  /* ---------- water advisor ---------- */
  const SRC = ['Borewell', 'Municipal / Cauvery', 'Tanker', 'Mixed / not sure'], WANT = ['Best purity', 'Alkaline / pH', 'Copper / minerals', 'Hot water', 'Hidden under sink', 'Office / commercial'];
  const radios = (id, name, arr, def) => $(id).innerHTML = arr.map((v, i) => `<label><input type="radio" name="${name}" value="${v}" ${i === def ? 'checked' : ''}><span>${v}</span></label>`).join('');
  radios('#advSrc', 'asrc', SRC, 0); radios('#advWant', 'awant', WANT, 0);
  $('#advTdsPre').innerHTML = [['< 200', 150], ['200–500', 350], ['500–1000', 750], ['1000–2000', 1500], ['> 2000', 2300], ['Not sure', -1]].map(([l, v]) => `<label><input type="radio" name="atds" value="${v}"><span>${l}</span></label>`).join('');
  function advise() {
    const src = ($('input[name=asrc]:checked') || {}).value, want = ($('input[name=awant]:checked') || {}).value;
    let tds = +$('#advTds').value; const pre = $('input[name=atds]:checked'); const unsure = pre && pre.value === '-1';
    if (pre && !unsure) { tds = +pre.value; $('#advTds').value = tds; }
    $('#advTdsVal').textContent = unsure ? '?' : tds;
    let tech, why = [], filt;
    if (unsure) { tech = src === 'Municipal / Cauvery' ? 'UV + UF (test recommended)' : 'RO + UV (test recommended)'; why = ['Book our free water test — we measure TDS and hardness at your tap', 'Borewell and tanker water in Bengaluru usually needs RO']; filt = p => /\bRO\b/.test(p.tech); }
    else if (tds > 2000) { tech = 'Commercial / high-TDS RO with pre-treatment'; why = ['Above 2000 ppm is beyond most home purifiers', 'Needs high-TDS membrane or an RO plant with softener', 'Talk to us for a site test']; filt = p => /RO Plant|Commercial/.test(p.category); }
    else if (tds > 500 || src === 'Borewell' || src === 'Tanker') { tech = 'RO + UV' + (tds > 1000 ? ' with TDS control' : ''); why = [`TDS ${tds} ppm is ${tds > 500 ? 'above' : 'near'} the IS 10500 acceptable limit (500 mg/L)`, 'RO removes dissolved salts, hardness and heavy metals', 'UV keeps the stored water microbe-free']; filt = p => /\bRO\b/.test(p.tech) && p.category === 'Water Purifier'; }
    else if (tds >= 200) { tech = 'RO + UV with TDS control / mineraliser'; why = ['Moderate TDS — RO with mineral retention keeps taste natural', 'Avoids over-purified, flat-tasting water']; filt = p => /\bRO\b/.test(p.tech) && /TDS|MIN|Mineral|SCMT|CFM/i.test(p.tech); }
    else { tech = 'UV + UF (no RO needed)'; why = [`Low TDS (${tds} ppm) — typical of treated municipal water`, 'UV + UF removes germs without wasting water', 'Keeps natural minerals']; filt = p => !/\bRO\b/.test(p.tech) && /UV|UF/.test(p.tech) && p.category === 'Water Purifier'; }
    const wf = { 'Alkaline / pH': p => /alkal/i.test(p.tech + p.name), 'Copper / minerals': p => /copper|kop|min|mineral/i.test(p.tech + p.name), 'Hot water': p => /hot/i.test(p.tech + p.name), 'Hidden under sink': p => /under|utc/i.test(p.name + JSON.stringify(p.specs)), 'Office / commercial': p => /Commercial|RO Plant/.test(p.category) }[want];
    let list = products.filter(p => filt(p) && (!wf || wf(p)));
    if (list.length < 3) list = list.concat(products.filter(p => filt(p) && !list.includes(p)));
    list = list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)).slice(0, 6);
    $('#advOut').innerHTML = `<span class="eyebrow" style="color:var(--aqua)">Our recommendation</span><div class="rec">${esc(tech)}</div><ul class="why">${why.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
      <div class="mini-p">${list.map(p => `<div data-id="${esc(p.id)}">${imgTag(p)}<small>${esc(p.brand === 'Alpha Technologies' ? '' : p.brand)} ${esc(p.name)}</small></div>`).join('') || '<p>Talk to us — we will suggest the right system.</p>'}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-primary" data-enquire="Water advisor: ${esc(src)}, TDS ${unsure ? 'not sure' : tds}, wants ${esc(want)} → ${esc(tech)}">Get expert advice <svg><use href="#i-arrow"/></svg></button><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa('Hi ALPHA TECHNOLOGIES, my water source is ' + src + ', TDS ' + (unsure ? 'not known' : tds + ' ppm') + ', I want ' + want + '. Suggested: ' + tech + '. Please advise.')}"><svg><use href="#i-wa"/></svg>WhatsApp</a></div>`;
    $$('.mini-p div', $('#advOut')).forEach(d => d.onclick = () => openProduct(d.dataset.id));
  }
  $('#advisor').addEventListener('input', e => { if (e.target.id === 'advTds') { const pr = $('input[name=atds]:checked'); if (pr) pr.checked = false; } advise(); });
  advise();

  /* ---------- technology comparison ---------- */
  const CMP = [['Bacteria & viruses', 'y', 'y', 'y', 'p'], ['Cysts & fine particles', 'y', '—', 'y', 'y'], ['Dissolved salts (TDS)', 'y', '—', '—', '—'], ['Hardness', 'y', '—', '—', '—'], ['Heavy metals (lead, arsenic)', 'y', '—', '—', '—'], ['Fluoride & nitrates', 'y', '—', '—', '—'], ['Chlorine, odour, taste', 'y', 'p', 'p', 'p'], ['Needs electricity', 'Yes', 'Yes', 'No / Yes', 'No'], ['Best for', 'Borewell, tanker, TDS > 300', 'Municipal, TDS < 200', 'Municipal, low turbidity', 'Low-TDS, no power']];
  $('#cmpt').innerHTML = '<tr><th>Removes</th><th>RO</th><th>UV</th><th>UF</th><th>Gravity (UF)</th></tr>' + CMP.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => v === 'y' ? '<td class="y">✓</td>' : v === 'p' ? '<td class="p">◐</td>' : `<td>${esc(v)}</td>`).join('')}</tr>`).join('');

  /* ---------- TDS guide ---------- */
  const TDS = [['0 – 200', 'Low', '#2fd5ff', 'Typical of treated municipal (Cauvery) water.', 'UV + UF is usually enough'], ['200 – 500', 'Acceptable', '#33e08a', 'Within the IS 10500 acceptable limit.', 'UV + UF, or RO with TDS control'], ['500 – 1000', 'High', '#ffb547', 'Salty / hard taste, scaling on vessels. Common in borewells.', 'RO + UV with mineraliser'], ['1000 – 2000', 'Very high', '#ff8a3d', 'Only permissible when no alternate source exists.', 'RO + UV (high-TDS membrane)'], ['2000 +', 'Unfit', '#ff5d6c', 'Not suitable for drinking without heavy treatment.', 'Commercial RO plant + softener']];
  $('#tdsGuide').innerHTML = TDS.map(t => `<div style="--c:${t[2]}"><b>${t[0]}</b><em>ppm · ${t[1]}</em><p>${t[3]}</p><div class="tech">→ ${t[4]}</div></div>`).join('');

  /* ---------- maintenance ---------- */
  $('#maint').innerHTML = [['Sediment filter', '6 mo', 'Turns brown first — protects everything after it.'], ['Carbon filters', '6–12 mo', 'Removes chlorine & odour; taste drops when exhausted.'], ['RO membrane', '2–3 yrs', 'Check when TDS output rises or flow slows.'], ['UV lamp', '12 mo', 'Lamp may glow but loses germ-killing power over time.'], ['Full service / AMC', 'Every 6 mo', 'Tank cleaning, leak check, TDS & flow test.']].map(m => `<div><b>${m[0]}</b><span>${m[1]}</span><small>${m[2]}</small></div>`).join('');

  /* ---------- why ---------- */
  $('#whyG').innerHTML = [['Every major brand, one counter', 'KENT, AO Smith, Aquaguard, Livpure, Blue Star, Havells, Pureit and V-Guard — compare side by side and choose on facts, not on a salesman\'s brand.'], ['Wholesale supply', 'Dealers, builders and technicians buy purifiers, membranes, filters and spares from us in bulk.'], ['Test first, then recommend', 'We check TDS and hardness before suggesting a model — so you never pay for RO you don\'t need.'], ['Installation done right', 'Proper plumbing, pressure checks, wall-mount or under-sink fitting and a TDS reading before we leave.'], ['Plants & systems too', 'RO plants, DM plants, softeners, level controllers and heat pumps for apartments, hotels and industries.'], ['Service that stays', 'Repairs for all brands, AMC plans and filter-change reminders from a team based in Mathikere.']].map((w, i) => `<div class="rv" data-n="0${i + 1}"><h4>${w[0]}</h4><p>${w[1]}</p></div>`).join('');

  /* ---------- FAQ ---------- */
  const FAQ = [['Do I need RO or is UV enough?', 'It depends on TDS. If your water is below about 200 ppm (usually treated Cauvery water), UV + UF is generally enough. Borewell and tanker water is often above 500 ppm and needs RO. Use the Water Advisor above or book our free water test.'], ['Does RO remove good minerals?', 'RO removes most dissolved solids, including some minerals. That is why many models add a TDS controller, mineraliser, copper or alkaline stage to restore taste and minerals.'], ['How much water does an RO waste?', 'It varies by model and input TDS. Newer models recover much more — for example, the AO Smith ProPlanet series is rated above 60% recovery. We can also suggest reuse of reject water for cleaning or plants.'], ['How often should filters be changed?', 'Typically sediment every 6 months, carbon every 6–12 months, RO membrane every 2–3 years and UV lamp every year — but it depends on your water and usage.'], ['Do you service brands you did not sell?', 'Yes. We repair and service all major brands — tell us the brand and model when you call or WhatsApp.'], ['Can you install under the kitchen sink?', 'Yes. We stock under-the-counter models such as AO Smith Z2 Pro, KENT Excell+ / Sterling+, Aquaguard Designo UTC and Havells Max UTC, and do the plumbing and dedicated tap.'], ['Do you install RO plants for apartments or offices?', 'Yes — commercial and industrial RO plants from 100 LPH upwards, DM plants and softeners, designed after testing your raw water.'], ['Why don\'t you show prices online?', 'Prices change with offers, models and installation needs. Call or WhatsApp us and we\'ll share our best wholesale / retail price.'], ['What are your working hours?', 'Monday to Saturday, 9:00 AM to 8:00 PM IST. Sunday closed. The live status at the top of the site shows whether we are open right now.'], ['Do you supply dealers and technicians?', 'Yes, we are wholesalers for purifiers, membranes, filter kits, pumps and other spares. Contact Mr. Ambarish G for dealer pricing.']];
  $('#faqList').innerHTML = FAQ.map((f, i) => `<details ${i ? '' : 'open'}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('');

  /* ---------- areas ---------- */
  $('#areas').innerHTML = ['Mathikere', 'HMT Layout', 'Yeshwanthpur', 'Malleshwaram', 'Sanjay Nagar', 'RMV Extension', 'Gokula', 'BEL Road', 'Hebbal', 'RT Nagar', 'Jalahalli', 'Vidyaranyapura', 'Peenya', 'Rajajinagar'].map(a => `<span>${a}</span>`).join('');

  /* ---------- reveal ---------- */
  const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => rio.observe(el));
})();
