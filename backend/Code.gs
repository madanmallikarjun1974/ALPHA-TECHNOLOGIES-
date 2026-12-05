/**
 * ALPHA TECHNOLOGIES — free live database (Google Sheets + Google Drive).
 * Deploy: Extensions → Apps Script in a new Google Sheet → paste this file → Deploy → New deployment
 *         → Web app → Execute as: Me, Who has access: Anyone → copy the URL into assets/js/config.js (backendUrl).
 * First owner password = alpha@2026 (change it from the Owner console → Settings).
 */
const PHOTO_FOLDER = 'Alpha Technologies Website Photos';

function doGet(e) { return handle_(e.parameter.action, e.parameter, null); }
function doPost(e) { const b = JSON.parse(e.postData.contents || '{}'); return handle_(b.action, b.payload || {}, b.token); }

function handle_(action, p, token) {
  try {
    const open = { products: 1, testimonials: 1, addLead: 1, addReview: 1, track: 1, login: 1 };
    if (!open[action] && !authed_(token)) return out_({ ok: false, error: 'Not authorised — please log in again.' });
    switch (action) {
      case 'products': return out_({ ok: true, products: readAll_('Products') });
      case 'testimonials': return out_({ ok: true, testimonials: readAll_('Testimonials') });
      case 'addReview': {
        const t = { id: String(p.id || Utilities.getUuid()), name: String(p.name || '').slice(0, 60), place: String(p.place || '').slice(0, 60), about: String(p.about || '').slice(0, 40), rating: Math.min(5, Math.max(1, +p.rating || 5)), text: String(p.text || '').slice(0, 600), at: new Date().toISOString(), source: 'Website' };
        if (!t.name || t.text.length < 5) return out_({ ok: false, error: 'Name and review required' });
        upsert_('Testimonials', t); return out_({ ok: true });
      }
      case 'addLead': p.status = p.status || 'New'; upsert_('Leads', p); return out_({ ok: true });
      case 'track': track_(p); return out_({ ok: true });
      case 'login': return login_(p.password);
      case 'changePassword': {
        if (hash_(p.oldPassword) !== pwHash_()) return out_({ ok: false, error: 'Wrong password' });
        PropertiesService.getScriptProperties().setProperty('PW', hash_(p.newPassword)); return out_({ ok: true });
      }
      case 'saveProduct': upsert_('Products', p); return out_({ ok: true, product: p });
      case 'deleteProduct': remove_('Products', p.id); return out_({ ok: true });
      case 'publishAll': writeAll_('Products', p.products || []); return out_({ ok: true });
      case 'uploadImage': return out_({ ok: true, url: saveImage_(p.dataUrl, p.name) });
      case 'leads': return out_({ ok: true, leads: readAll_('Leads').sort((a, b) => (a.at < b.at ? 1 : -1)) });
      case 'updateLead': { const l = readAll_('Leads').find(x => x.id === p.id); if (l) { Object.assign(l, p.patch); upsert_('Leads', l); } return out_({ ok: true }); }
      case 'deleteLead': remove_('Leads', p.id); return out_({ ok: true });
      case 'saveTestimonials': writeAll_('Testimonials', p.testimonials || []); return out_({ ok: true });
      case 'stats': return out_(Object.assign({ ok: true }, stats_()));
    }
    return out_({ ok: false, error: 'Unknown action ' + action });
  } catch (err) { return out_({ ok: false, error: String(err) }); }
}

/* ---------- storage: one JSON object per row (id | json) ---------- */
function sheet_(name) { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName(name) || ss.insertSheet(name); }
function readAll_(name) { const v = sheet_(name).getDataRange().getValues(); return v.filter(r => r[1]).map(r => { try { return JSON.parse(r[1]); } catch (e) { return null; } }).filter(Boolean); }
function upsert_(name, obj) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = sheet_(name), ids = sh.getRange(1, 1, Math.max(1, sh.getLastRow()), 1).getValues().map(r => r[0]);
    const i = ids.indexOf(obj.id), row = [obj.id, JSON.stringify(obj), obj.name || '', obj.phone || obj.brand || '', obj.at || obj.updated || new Date().toISOString(), obj.status || (obj.active === false ? 'Removed' : '')];
    if (i >= 0 && obj.id) sh.getRange(i + 1, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  } finally { lock.releaseLock(); }
}
function remove_(name, id) { const sh = sheet_(name), ids = sh.getRange(1, 1, Math.max(1, sh.getLastRow()), 1).getValues().map(r => r[0]); const i = ids.indexOf(id); if (i >= 0) sh.deleteRow(i + 1); }
function writeAll_(name, list) { const sh = sheet_(name); sh.clearContents(); if (!list.length) return; sh.getRange(1, 1, list.length, 2).setValues(list.map((o, i) => [o.id || ('row' + i), JSON.stringify(o)])); }

/* ---------- photos → Google Drive ---------- */
function saveImage_(dataUrl, name) {
  const m = String(dataUrl).match(/^data:(image\/[a-z+]+);base64,(.*)$/); if (!m) return dataUrl;
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER), folder = it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
  const blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], (name || 'product') + '-' + Date.now() + '.' + m[1].split('/')[1]);
  const f = folder.createFile(blob); f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + f.getId();
}

/* ---------- analytics ---------- */
function track_(p) {
  const sh = sheet_('Stats'), key = p.type === 'view' ? 'view:' + p.id : 'visit:' + Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  const v = sh.getDataRange().getValues(), i = v.findIndex(r => r[0] === key);
  if (i >= 0) sh.getRange(i + 1, 2).setValue((+v[i][1] || 0) + 1); else sh.appendRow([key, 1]);
}
function stats_() { const views = {}, visits = {}; sheet_('Stats').getDataRange().getValues().forEach(r => { const k = String(r[0]); if (k.indexOf('view:') === 0) views[k.slice(5)] = +r[1]; if (k.indexOf('visit:') === 0) visits[k.slice(6)] = +r[1]; }); return { views, visits }; }

/* ---------- owner auth ---------- */
function hash_(s) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'alpha::' + s)); }
function pwHash_() { return PropertiesService.getScriptProperties().getProperty('PW') || hash_('alpha@2026'); }
function login_(pw) {
  if (hash_(pw) !== pwHash_()) return out_({ ok: false, error: 'Wrong password' });
  const t = Utilities.getUuid(); CacheService.getScriptCache().put('tok:' + t, '1', 21600); return out_({ ok: true, token: t });
}
function authed_(t) { return !!t && CacheService.getScriptCache().get('tok:' + t) === '1'; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
