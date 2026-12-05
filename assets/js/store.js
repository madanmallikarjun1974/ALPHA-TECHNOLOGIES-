/* ALPHA TECHNOLOGIES — data layer shared by the customer site and /owner.
   Demo mode  : localStorage (same browser only).
   Live mode  : Google Apps Script web app (set ALPHA_CONFIG.backendUrl) — shared by every device. */
(function () {
  const CFG = window.ALPHA_CONFIG || {};
  const SEED = window.ALPHA_SEED;
  const K = { products: 'alpha.products', seedv: 'alpha.seedVersion', leads: 'alpha.leads', tests: 'alpha.testimonials', views: 'alpha.views', visits: 'alpha.visits', pw: 'alpha.ownerPw', token: 'alpha.ownerToken' };
  const live = !!CFG.backendUrl;
  const jget = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { console.warn('storage full', e); return false; } };
  const uid = (p) => (p || 'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const nowIso = () => new Date().toISOString();

  async function api(action, payload, method) {
    const url = CFG.backendUrl;
    if (method === 'GET') {
      const q = new URLSearchParams(Object.assign({ action }, payload || {}));
      const r = await fetch(url + (url.includes('?') ? '&' : '?') + q.toString());
      return r.json();
    }
    const r = await fetch(url, { method: 'POST', body: JSON.stringify({ action, payload, token: sessionStorage.getItem(K.token) || '' }) });
    return r.json();
  }

  function localProducts() {
    let list = jget(K.products, null);
    const v = jget(K.seedv, 0);
    if (!list) { list = SEED.products.slice(); jset(K.products, list); jset(K.seedv, SEED.version); return list; }
    if (v < SEED.version) { // add new seed items without overwriting owner edits
      const ids = new Set(list.map(p => p.id));
      SEED.products.forEach(p => { if (!ids.has(p.id)) list.push(p); });
      jset(K.products, list); jset(K.seedv, SEED.version);
    }
    return list;
  }

  const Store = {
    live,
    brands: SEED.brands,
    uid,
    async products() {
      if (live) { try { const r = await api('products', {}, 'GET'); if (r && r.products && r.products.length) return r.products; } catch (e) { console.warn('backend offline, using local', e); } }
      return localProducts();
    },
    async saveProduct(p) {
      p = Object.assign({}, p); if (!p.id) p.id = uid('p'); p.updated = nowIso(); if (!p.created) p.created = nowIso().slice(0, 10);
      if (live) { const r = await api('saveProduct', p); if (!r.ok) throw new Error(r.error || 'save failed'); return r.product || p; }
      const list = localProducts(); const i = list.findIndex(x => x.id === p.id);
      if (i >= 0) list[i] = p; else list.unshift(p);
      if (!jset(K.products, list)) throw new Error('Browser storage is full — use smaller photos or connect the live backend.');
      return p;
    },
    async setActive(id, active) {
      const list = await this.products(); const p = list.find(x => x.id === id); if (!p) return;
      p.active = active; if (!active) p.removedAt = nowIso(); else delete p.removedAt;
      return this.saveProduct(p);
    },
    async deleteProduct(id) {
      if (live) { const r = await api('deleteProduct', { id }); if (!r.ok) throw new Error(r.error); return; }
      jset(K.products, localProducts().filter(p => p.id !== id));
    },
    async publishAll(list) { if (!live) return; const r = await api('publishAll', { products: list }); if (!r.ok) throw new Error(r.error); },
    async uploadImage(dataUrl, name) {
      if (live) { const r = await api('uploadImage', { dataUrl, name }); if (!r.ok) throw new Error(r.error); return r.url; }
      return dataUrl;
    },
    /* ---------- leads / enquiries ---------- */
    async addLead(l) {
      const lead = Object.assign({ id: uid('L'), at: nowIso(), status: 'New' }, l);
      if (live) { try { await api('addLead', lead); } catch (e) { console.warn(e); } }
      const all = jget(K.leads, []); all.unshift(lead); jset(K.leads, all.slice(0, 2000));
      return lead;
    },
    async leads() {
      if (live) { const r = await api('leads', {}); if (r.ok) return r.leads; throw new Error(r.error || 'Not authorised'); }
      return jget(K.leads, []);
    },
    async updateLead(id, patch) {
      if (live) { await api('updateLead', { id, patch }); }
      const all = jget(K.leads, []); const l = all.find(x => x.id === id); if (l) Object.assign(l, patch); jset(K.leads, all);
    },
    async deleteLead(id) {
      if (live) { await api('deleteLead', { id }); }
      jset(K.leads, jget(K.leads, []).filter(x => x.id !== id));
    },
    /* ---------- testimonials ---------- */
    async testimonials() {
      if (live) { try { const r = await api('testimonials', {}, 'GET'); if (r && r.testimonials) return r.testimonials.filter(t => !t.sample).sort((a, b) => (a.at || '') < (b.at || '') ? 1 : -1); } catch (e) { } }
      return (jget(K.tests, null) || SEED.testimonials.slice()).filter(t => !t.sample);
    },
    async addReview(t) {
      if (live) { const r = await api('addReview', t); if (!r.ok) throw new Error(r.error || 'failed'); return t; }
      const all = (jget(K.tests, null) || []).filter(x => !x.sample); all.unshift(t); jset(K.tests, all.slice(0, 500)); return t;
    },
    async saveTestimonials(list) {
      if (live) { const r = await api('saveTestimonials', { testimonials: list }); if (!r.ok) throw new Error(r.error); }
      jset(K.tests, list);
    },
    /* ---------- analytics (lightweight) ---------- */
    trackView(id) { const v = jget(K.views, {}); v[id] = (v[id] || 0) + 1; jset(K.views, v); if (live) api('track', { type: 'view', id }).catch(() => { }); },
    trackVisit() { const d = nowIso().slice(0, 10); const v = jget(K.visits, {}); v[d] = (v[d] || 0) + 1; jset(K.visits, v); if (live) api('track', { type: 'visit' }).catch(() => { }); },
    async stats() {
      if (live) { try { const r = await api('stats', {}); if (r.ok) return r; } catch (e) { } }
      return { views: jget(K.views, {}), visits: jget(K.visits, {}) };
    },
    /* ---------- owner auth (client-side gate; real protection comes from the backend key) ---------- */
    async hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('alpha::' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); },
    async login(pw) {
      if (live) { const r = await api('login', { password: pw }); if (r.ok) { sessionStorage.setItem(K.token, r.token); return true; } return false; }
      const stored = jget(K.pw, null) || await this.hash(CFG.defaultOwnerPassword || 'alpha@2026');
      const ok = (await this.hash(pw)) === stored; if (ok) sessionStorage.setItem(K.token, 'local'); return ok;
    },
    async changePassword(oldPw, newPw) {
      if (live) { const r = await api('changePassword', { oldPassword: oldPw, newPassword: newPw }); return !!r.ok; }
      if (!(await this.login(oldPw))) return false; jset(K.pw, await this.hash(newPw)); return true;
    },
    loggedIn() { return !!sessionStorage.getItem(K.token); },
    logout() { sessionStorage.removeItem(K.token); },
    resetCatalogue() { localStorage.removeItem(K.products); localStorage.removeItem(K.seedv); },
    exportBackup() { return { products: jget(K.products, []), leads: jget(K.leads, []), testimonials: jget(K.tests, []), at: nowIso() }; },
    importBackup(o) { if (o.products) jset(K.products, o.products); if (o.leads) jset(K.leads, o.leads); if (o.testimonials) jset(K.tests, o.testimonials); }
  };

  /* ---------- open / closed (IST) ---------- */
  Store.hoursNow = function () {
    const H = CFG.hours || {};
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date());
    const g = t => (parts.find(p => p.type === t) || {}).value;
    const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    const mins = (+g('hour') % 24) * 60 + (+g('minute')) + (+g('second')) / 60;
    const today = H[dayIdx];
    const fmt = h => { const ap = h >= 12 ? 'PM' : 'AM'; const hh = ((h + 11) % 12) + 1; return hh + ':00 ' + ap; };
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let open = false, msg = '', left = 0;
    if (today && mins >= today[0] * 60 && mins < today[1] * 60) { open = true; left = today[1] * 60 - mins; msg = 'Closes at ' + fmt(today[1]); }
    else {
      let d = dayIdx, add = 0;
      if (today && mins < today[0] * 60) { left = today[0] * 60 - mins; msg = 'Opens today at ' + fmt(today[0]); }
      else {
        for (let i = 1; i <= 7; i++) { const n = (dayIdx + i) % 7; if (H[n]) { d = n; add = i; break; } }
        left = (24 * 60 - mins) + (add - 1) * 24 * 60 + H[d][0] * 60;
        msg = 'Opens ' + (add === 1 ? 'tomorrow' : days[d]) + ' at ' + fmt(H[d][0]);
      }
    }
    const hrs = Math.floor(left / 60), m = Math.floor(left % 60), s = Math.floor((left * 60) % 60);
    return { open, msg, dayIdx, countdown: (hrs ? hrs + 'h ' : '') + m + 'm ' + String(s).padStart(2, '0') + 's', fmt, days };
  };

  window.AlphaStore = Store;
})();
