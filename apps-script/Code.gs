/**
 * LỊCH GIẢNG DẠY CTI HSK – Apps Script (bản thử nghiệm)
 * Gắn vào Google Sheet "Lịch giảng dạy – dữ liệu thử". Triển khai: Deploy > New deployment > Web app,
 * Execute as: Me, Who has access: Anyone. Khi sửa mã: Manage deployments > Edit > New version (giữ nguyên URL).
 * Nguyên tắc: giáo viên/trợ giảng chỉ nhận dữ liệu các lớp của chính mình; lịch tổng chỉ trả cho tài khoản điều tiết.
 */
var SOTAY_ID = '19DVVTOnFX9AcNRiZcSbrjEOjam1Z2Wv4gKaKnSsBDPo'; // Sheet nhật ký Sổ tay, trang "Danh sách GV"
var ROSTER_TAB = 'Danh sách GV';
var TOKEN_HOURS = 12;

var T = { lop:'Lop', thay:'DayThay', doi:'DoiGV', nghi:'LopNghi', xin:'XinNghi', fb:'PhanHoiTG', le:'NgayNghi', ch:'CauHinh', tk:'TaiKhoan' };
var HEAD = {
  Lop:['Mã lớp','Cơ sở','Khoá','Lịch (246/357/35CN)','Ngày KG (dd/mm/yyyy)','Giờ','Giáo viên','Trợ giảng'],
  DayThay:['Mã lớp','Ngày (yyyy-mm-dd)','GV dạy thay','Lý do'],
  DoiGV:['Mã lớp','Từ ngày (yyyy-mm-dd)','GV mới'],
  LopNghi:['Mã lớp','Ngày (yyyy-mm-dd)','Lý do'],
  XinNghi:['Gửi lúc','Giáo viên','Mã lớp','Ngày (yyyy-mm-dd)','Lý do'],
  PhanHoiTG:['ID','Gửi lúc','Trợ giảng','Loại','Mã lớp','Giáo viên','Nội dung','Từ ngày','Đã xử lý'],
  NgayNghi:['Ngày (yyyy-mm-dd)','Tên ngày nghỉ'],
  CauHinh:['Khoá','Giá trị'],
  TaiKhoan:['Tài khoản điều tiết','Mật khẩu']
};

function doGet(e) {
  var p = e && e.parameter ? e.parameter : {};
  var out;
  try { out = route_(p); } catch (err) { out = { ok:false, err:String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  var p = {};
  try { p = JSON.parse(e.postData.contents); } catch (x) {}
  var out;
  try { out = route_(p); } catch (err) { out = { ok:false, err:String(err && err.message || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function route_(p) {
  var a = p.action;
  if (a === 'meta') return { ok:true, tg: tgNames_() };
  if (a === 'gvLogin') return gvLogin_(p.n, p.m);
  if (a === 'tgLogin') return tgLogin_(p.n);
  if (a === 'adminLogin') return adminLogin_(p.u, p.p);
  var s = verify_(p.t);
  if (!s) return { ok:false, err:'auth' };
  if (a === 'me') return { ok:true, role:s.r, name:s.n, data: dataFor_(s) };
  if (a === 'gvLeave' && s.r === 'gv') return gvLeave_(s.n, p.list);
  if (a === 'tgFeedback' && s.r === 'tg') return tgFeedback_(s.n, p.fb);
  if (a === 'adminSave' && s.r === 'admin') return adminSave_(p.d);
  return { ok:false, err:'action' };
}

/* ---------- tiện ích ---------- */
function ss_() { return SpreadsheetApp.getActive(); }
function sh_(name) {
  var s = ss_().getSheetByName(name);
  if (!s) { s = ss_().insertSheet(name); s.getRange(1,1,1,HEAD[name].length).setValues([HEAD[name]]).setFontWeight('bold'); s.setFrozenRows(1); s.getRange('A:Z').setNumberFormat('@'); }
  return s;
}
function rows_(name) {
  var s = sh_(name), n = s.getLastRow();
  if (n < 2) return [];
  return s.getRange(2,1,n-1,HEAD[name].length).getDisplayValues().filter(function(r){ return r.join('').trim() !== ''; });
}
function write_(name, rows) {
  var s = sh_(name), w = HEAD[name].length, n = s.getLastRow();
  if (n > 1) s.getRange(2,1,n-1,w).clearContent();
  if (rows.length) { s.getRange(2,1,rows.length,w).setNumberFormat('@'); s.getRange(2,1,rows.length,w).setValues(rows); }
}
function nk_(x) {
  return String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/\s+/g,' ').trim();
}
function secret_() {
  var pr = PropertiesService.getScriptProperties(), k = pr.getProperty('LGD_SECRET');
  if (!k) { k = Utilities.getUuid() + Utilities.getUuid(); pr.setProperty('LGD_SECRET', k); }
  return k;
}
function sign_(s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, secret_()));
}
function token_(role, name) {
  var body = Utilities.base64EncodeWebSafe(JSON.stringify({ r:role, n:name, x:Date.now() + TOKEN_HOURS*3600e3 }), Utilities.Charset.UTF_8);
  return body + '.' + sign_(body);
}
function verify_(t) {
  if (!t) return null;
  var i = String(t).lastIndexOf('.'); if (i < 0) return null;
  var body = t.slice(0,i), sig = t.slice(i+1);
  if (sign_(body) !== sig) return null;
  var o = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(body)).getDataAsString('UTF-8'));
  return o.x > Date.now() ? o : null;
}
function now_() { return Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM HH:mm'); }

/* ---------- đăng nhập ---------- */
function gvLogin_(n, m) {
  if (!n || !m) return { ok:false, err:'Vui lòng nhập họ tên và email.' };
  var r = SpreadsheetApp.openById(SOTAY_ID).getSheetByName(ROSTER_TAB).getDataRange().getDisplayValues();
  var kn = nk_(n), km = String(m).trim().toLowerCase(), hit = null;
  for (var i = 1; i < r.length; i++) if (nk_(r[i][0]) === kn && String(r[i][1]).trim().toLowerCase() === km) { hit = r[i]; break; }
  if (!hit) return { ok:false, err:'Họ tên hoặc email chưa có trong danh sách giáo viên. Vui lòng kiểm tra lại hoặc liên hệ Phòng Đào tạo.' };
  var name = canon_(hit[0], 6);
  return { ok:true, role:'gv', name:name, info:{ code:hit[2]||'', site:hit[3]||'' }, t: token_('gv', name) };
}
function tgLogin_(n) {
  var name = canon_(n, 7);
  if (tgNames_().indexOf(name) < 0) return { ok:false, err:'Không tìm thấy tên trợ giảng này.' };
  return { ok:true, role:'tg', name:name, t: token_('tg', name) };
}
function adminLogin_(u, p) {
  var ok = rows_(T.tk).some(function(r){ return r[0] && r[0].trim() === String(u||'').trim() && r[1] === String(p||''); });
  if (!ok) return { ok:false, err:'Sai tài khoản hoặc mật khẩu điều tiết.' };
  return { ok:true, role:'admin', name:String(u).trim(), t: token_('admin', String(u).trim()) };
}
// tên đúng chính tả như trong lịch (so khớp bỏ dấu)
function canon_(n, col) {
  var all = rows_(T.lop).map(function(r){ return r[col]; }).concat(rows_(T.thay).map(function(r){ return r[2]; }));
  var k = nk_(n);
  for (var i = 0; i < all.length; i++) if (nk_(all[i]) === k) return all[i];
  return String(n).trim();
}
function tgNames_() {
  var o = {}; rows_(T.lop).forEach(function(r){ if (r[7]) o[r[7]] = 1; });
  return Object.keys(o).sort();
}

/* ---------- dữ liệu theo vai trò ---------- */
function allData_() {
  var d = { classes: rows_(T.lop), subs:{}, changes:{}, off:{}, leave:{}, fb:[], holidays:{}, win:{ from:1, to:5, extra:{} } };
  rows_(T.thay).forEach(function(r){ d.subs[r[0]+'|'+r[1]] = { gv:r[2], reason:r[3] }; });
  rows_(T.doi).forEach(function(r){ (d.changes[r[0]] = d.changes[r[0]] || []).push({ from:r[1], gv:r[2] }); });
  rows_(T.nghi).forEach(function(r){ d.off[r[0]+'|'+r[1]] = r[2] || 'Lớp nghỉ'; });
  rows_(T.xin).forEach(function(r){ d.leave[r[2]+'|'+r[3]] = { gv:r[1], reason:r[4], at:r[0] }; });
  rows_(T.fb).forEach(function(r){ d.fb.push({ id:r[0], at:r[1], tg:r[2], type:r[3], code:r[4], gv:r[5], text:r[6], from:r[7], fromKey: r[7] ? r[7].split('/').reverse().join('-') : '', done: r[8] === 'x' }); });
  rows_(T.le).forEach(function(r){ d.holidays[r[0]] = r[1] || 'Nghỉ'; });
  rows_(T.ch).forEach(function(r){ if (r[0] === 'congFrom') d.win.from = +r[1] || 1; if (r[0] === 'congTo') d.win.to = +r[1] || 5; if (r[0] === 'congMo' && r[1]) r[1].split(',').forEach(function(m){ d.win.extra[m.trim()] = true; }); });
  return d;
}
function dataFor_(s) {
  var d = allData_();
  if (s.r === 'admin') return d;
  var k = nk_(s.n), keep = {};
  var col = s.r === 'gv' ? 6 : 7;
  d.classes.forEach(function(c){ if (nk_(c[col]) === k) keep[c[0]] = 1; });
  if (s.r === 'gv') {
    Object.keys(d.subs).forEach(function(x){ if (nk_(d.subs[x].gv) === k) keep[x.split('|')[0]] = 1; });
    Object.keys(d.changes).forEach(function(c){ d.changes[c].forEach(function(ch){ if (nk_(ch.gv) === k) keep[c] = 1; }); });
  }
  var pick = function(obj){ var o = {}; Object.keys(obj).forEach(function(x){ if (keep[x.split('|')[0]]) o[x] = obj[x]; }); return o; };
  return {
    classes: d.classes.filter(function(c){ return keep[c[0]]; }),
    subs: pick(d.subs), changes: pick(d.changes), off: pick(d.off),
    leave: s.r === 'gv' ? pick(d.leave) : {},
    fb: s.r === 'tg' ? d.fb.filter(function(f){ return nk_(f.tg) === k; }) : [],
    holidays: d.holidays, win: d.win
  };
}

/* ---------- ghi dữ liệu ---------- */
function gvLeave_(name, list) {
  list = typeof list === 'string' ? JSON.parse(list) : (list || []);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var k = nk_(name), my = {};
    dataFor_({ r:'gv', n:name }).classes.forEach(function(c){ my[c[0]] = 1; });
    var other = rows_(T.xin).filter(function(r){ return nk_(r[1]) !== k; });
    var mine = list.filter(function(x){ return my[x.code]; }).map(function(x){ return [x.at || now_(), name, x.code, x.date, String(x.reason||'').slice(0,500)]; });
    write_(T.xin, other.concat(mine));
  } finally { lock.releaseLock(); }
  return { ok:true };
}
function tgFeedback_(name, fb) {
  fb = typeof fb === 'string' ? JSON.parse(fb) : fb;
  var mine = dataFor_({ r:'tg', n:name }).classes.map(function(c){ return c[0]; });
  if (mine.indexOf(fb.code) < 0) return { ok:false, err:'Lớp không thuộc trợ giảng này.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { sh_(T.fb).appendRow([Utilities.getUuid().slice(0,8), now_(), name, fb.type, fb.code, fb.gv, String(fb.text||'').slice(0,2000), fb.from || '', '']); } finally { lock.releaseLock(); }
  return { ok:true };
}
function adminSave_(d) {
  d = typeof d === 'string' ? JSON.parse(d) : d;
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    // chỉ ghi phần điều tiết vừa thay đổi, để không đè lên chỗ khác đang sửa trực tiếp trong Sheet
    if (d.classes) write_(T.lop, d.classes.map(function(r){ return r.slice(0,8).map(String); }));
    if (d.subs) write_(T.thay, Object.keys(d.subs).map(function(x){ var a = x.split('|'); return [a[0], a[1], d.subs[x].gv, d.subs[x].reason || '']; }));
    if (d.changes) { var ch = []; Object.keys(d.changes).forEach(function(c){ d.changes[c].forEach(function(o){ ch.push([c, o.from, o.gv]); }); }); write_(T.doi, ch); }
    if (d.off) write_(T.nghi, Object.keys(d.off).map(function(x){ var a = x.split('|'); return [a[0], a[1], d.off[x]]; }));
    if (d.fbDone) { var done = {}; d.fbDone.forEach(function(id){ done[id] = 1; });
      write_(T.fb, rows_(T.fb).map(function(r){ if (done[r[0]]) r[8] = 'x'; return r; })); }
    if (d.win) write_(T.ch, [['congFrom', String(d.win.from)], ['congTo', String(d.win.to)], ['congMo', Object.keys(d.win.extra || {}).filter(function(m){ return d.win.extra[m]; }).join(',')]]);
  } finally { lock.releaseLock(); }
  return { ok:true };
}

/* Chạy 1 lần trong trình soạn thảo để tạo đủ các trang và cấp quyền (Run > khoiTao). */
function khoiTao() {
  Object.keys(HEAD).forEach(sh_);
  SpreadsheetApp.openById(SOTAY_ID).getSheetByName(ROSTER_TAB).getLastRow();
  secret_();
}
