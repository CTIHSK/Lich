// ===== Lớp dữ liệu web thật: đăng nhập + đọc/ghi Google Sheet qua Apps Script =====
// Giáo viên / trợ giảng chỉ nhận dữ liệu lớp của chính mình (Apps Script lọc trước khi trả).
const API = window.LGD_API || "";
const SKEY = "lgd_ses";
let SES = null; try { SES = JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) {}
let TGN = [];          // tên trợ giảng (cho ô gõ tìm)
let LAST = {};         // ảnh chụp dữ liệu đã lưu, để biết phần nào thay đổi
let saving = null, saveTimer = null, booting = true;

async function api(action, payload) {
  if (!API) throw new Error("Chưa cấu hình link Apps Script (config.js).");
  const r = await fetch(API, { method: "POST", body: JSON.stringify(Object.assign({ action }, payload || {})) });
  return r.json();
}
function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function okDate(s) { return /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(String(s).trim()); }
function setObj(o, n) { Object.keys(o).forEach(k => delete o[k]); Object.assign(o, n || {}); }
let BAD = [], BADROWS = [];
function applyData(d) {
  BAD = []; BADROWS = [];
  const rows = (d.classes || []).map(r => r.slice(0, 8).map(x => String(x || "").trim())).filter(r => r[0]);
  const good = rows.filter(r => { const ok = okDate(r[4]) && (LT[r[2]] || []).length && /^[2-7CN]+$/.test(r[3]) && /\d+:\d+\s*-\s*\d+:\d+/.test(r[5]); if (!ok) { BAD.push(r[0]); BADROWS.push(r); } return ok; });
  CLASSES.splice(0, CLASSES.length, ...good);
  setObj(SUBS, d.subs); setObj(CHANGES, d.changes); setObj(CLASS_OFF, d.off); setObj(LEAVE, d.leave);
  Object.assign(HOLIDAYS, d.holidays || {});
  FEEDBACK = (d.fb || []).slice().reverse();
  const w = d.win || {}; CONG_WIN.from = +w.from || 1; CONG_WIN.to = +w.to || 5; CONG_WIN.extra = w.extra || {};
  CLASSES.forEach(c => { if (!SITE_COLOR[c[1]]) SITE_COLOR[c[1]] = "#5b6b63"; if (!REGION[c[1]]) REGION[c[1]] = /onl/i.test(c[1]) ? "ONL" : /hà nội|hn|cầu giấy|đống đa/i.test(c[1]) ? "HN" : "HCM"; });
  rebuild(); LAST = snaps();
}
// ----- ảnh chụp từng phần để chỉ gửi phần thay đổi -----
function snaps() {
  return {
    classes: JSON.stringify(CLASSES), subs: JSON.stringify(SUBS), changes: JSON.stringify(CHANGES),
    off: JSON.stringify(CLASS_OFF), fbDone: JSON.stringify(FEEDBACK.filter(f => f.done && f.id).map(f => f.id).sort()), win: JSON.stringify(CONG_WIN),
    leave: JSON.stringify(SES && SES.role === "gv" ? Object.entries(LEAVE).filter(([k, v]) => v.gv === SES.name).sort() : [])
  };
}
function status(t, cls) { let el = document.getElementById("lvst"); if (!el) { el = document.createElement("div"); el.id = "lvst"; document.body.appendChild(el); } el.className = cls || ""; el.textContent = t; el.style.display = t ? "" : "none"; }
function queueSave() { clearTimeout(saveTimer); saveTimer = setTimeout(doSave, 700); }
async function doSave() {
  if (!SES || saving) { if (saving) queueSave(); return; }
  const now = snaps(), r = SES.role;
  try {
    if (r === "admin") {
      const d = {}; let any = false;
      for (const k of ["classes", "subs", "changes", "off", "fbDone", "win"]) if (now[k] !== LAST[k]) { any = true; d[k] = k === "classes" ? CLASSES.concat(BADROWS) : k === "subs" ? SUBS : k === "changes" ? CHANGES : k === "off" ? CLASS_OFF : k === "win" ? CONG_WIN : FEEDBACK.filter(f => f.done && f.id).map(f => f.id); }
      if (!any) return;
      status("Đang lưu…", "busy"); saving = api("adminSave", { t: SES.t, d }); const res = await saving;
      if (!res.ok) throw new Error(res.err); LAST = now; status("Đã lưu vào Google Sheet ✓", "ok");
    } else if (r === "gv") {
      if (now.leave === LAST.leave) return;
      const list = Object.entries(LEAVE).filter(([k, v]) => v.gv === SES.name).map(([k, v]) => { const [code, date] = k.split("|"); return { code, date, reason: v.reason, at: v.at }; });
      status("Đang gửi…", "busy"); saving = api("gvLeave", { t: SES.t, list }); const res = await saving;
      if (!res.ok) throw new Error(res.err); LAST = now; status("Đã gửi cho điều tiết ✓", "ok");
    } else if (r === "tg") {
      const fresh = FEEDBACK.filter(f => !f.id && !f.sent);
      if (!fresh.length) return;
      status("Đang gửi…", "busy");
      for (const f of fresh) { f.sent = true; saving = api("tgFeedback", { t: SES.t, fb: { type: f.type, code: f.code, gv: f.gv, text: f.text, from: f.from } }); const res = await saving; if (!res.ok) { f.sent = false; throw new Error(res.err); } }
      status("Đã gửi cho điều tiết ✓", "ok");
    }
    setTimeout(() => status(""), 2500);
  } catch (e) {
    if (String(e.message) === "auth") return logout("Phiên đăng nhập đã hết hạn, Thầy/Cô đăng nhập lại giúp em.");
    status("Chưa lưu được: " + e.message + " · bấm để thử lại", "err"); document.getElementById("lvst").onclick = () => doSave();
  } finally { saving = null; }
}
// ----- bọc render: sau mỗi lần vẽ, nếu dữ liệu đổi thì tự lưu -----
const _render = render;
render = function () {
  _render();
  if (!SES || booting) return;
  if (SES.role === "admin") adminExtras();
  const now = snaps();
  const changed = SES.role === "admin" ? ["classes", "subs", "changes", "off", "fbDone", "win"].some(k => now[k] !== LAST[k]) : SES.role === "gv" ? now.leave !== LAST.leave : FEEDBACK.some(f => !f.id && !f.sent);
  if (changed) queueSave();
};
demoBar = function () {};
go = function (r, n) { if (r === "login") return logout(); state.role = r; state.name = n; state.mineTab = state.mineTab || "lich"; render(); window.scrollTo(0, 0); };
function logout(msg) { SES = null; localStorage.removeItem(SKEY); CLASSES.splice(0); [SUBS, CHANGES, CLASS_OFF, LEAVE].forEach(o => setObj(o, {})); FEEDBACK = []; rebuild(); state.role = "login"; state.mineTab = "lich"; renderLogin2(); if (msg) { const e = document.getElementById("lerr"); if (e) e.textContent = msg; } }
// ----- điều tiết: thêm lớp thật, gợi ý tên, cảnh báo dòng lỗi -----
function adminExtras() {
  const hd = document.querySelector("header .brand p"); if (hd && SES) hd.innerHTML = `Điều tiết · ${esc(SES.name)} · ${state.region ? REGIONS.find(r => r[0] === state.region)[1] : "Tất cả khu vực"}`;
  if (BAD.length && !document.getElementById("badw")) document.querySelector("header").insertAdjacentHTML("afterend", `<div id="badw" class="note" style="margin:10px 24px;background:#fdecea;color:#9c1c13;padding:10px 14px;border-radius:8px">Có ${BAD.length} dòng lớp trong Sheet sai định dạng nên chưa hiện lên lịch: <b>${BAD.map(esc).join(", ")}</b>. Kiểm tra cột Khoá, Lịch, Ngày KG (dd/mm/yyyy), Giờ (vd 18:00 - 20:00) ở trang "Lop".</div>`);
}
function fillLists() {
  const gv = allGV(), tg = [...new Set(CLASSES.map(c => c[7]))].sort();
  let dl = document.getElementById("gvl"); if (!dl) { dl = document.createElement("datalist"); dl.id = "gvl"; document.body.appendChild(dl); }
  dl.innerHTML = gv.map(n => `<option value="${esc(n)}">`).join("");
  let dt = document.getElementById("tgl"); if (!dt) { dt = document.createElement("datalist"); dt.id = "tgl"; document.body.appendChild(dt); }
  dt.innerHTML = tg.map(n => `<option value="${esc(n)}">`).join("");
}
(function () {
  const f = document.getElementById("frm"), sv = f.querySelector(".save");
  let msg = document.createElement("div"); msg.id = "fmsg"; msg.className = "noc"; msg.style.margin = "8px 0"; sv.parentNode.before(msg);
  sv.onclick = () => {
    const code = f.code.value.trim(), kg = f.kg.value, gv = f.gv.value.trim(), tg = f.tg.value.trim();
    if (!code || !kg || !gv || !tg) { msg.textContent = "Điền đủ mã lớp, ngày khai giảng, giáo viên và trợ giảng."; return; }
    if (CLASSES.some(c => c[0].toLowerCase() === code.toLowerCase())) { msg.textContent = "Mã lớp này đã có trong lịch."; return; }
    CLASSES.push([code, f.site.value, f.course.value, f.pat.value, kg.split("-").reverse().join("/"), f.time.value, gv, tg]);
    rebuild(); msg.textContent = ""; f.code.value = ""; document.getElementById("modal").classList.remove("show");
    state.view = "list"; fillLists(); render();
  };
  document.querySelector("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.currentTarget.classList.remove("show"); });
})();
// ----- đăng nhập 3 vai trò qua Apps Script -----
renderLogin2 = function () {
  state.lr = state.lr || "gv"; const r = state.lr;
  document.getElementById("app").innerHTML = `<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>${r === "admin" ? "Đăng nhập tài khoản điều tiết" : "Đăng nhập để xem lịch của Thầy/Cô"}</p>
 <div class="role"><button data-lr="gv" class="${r === "gv" ? "on" : ""}">Giáo viên</button><button data-lr="tg" class="${r === "tg" ? "on" : ""}">Trợ giảng</button><button data-lr="admin" class="${r === "admin" ? "on" : ""}">Điều tiết</button></div>
 ${r === "admin" ? `<label>Tài khoản<input id="l1" autocomplete="username" placeholder="Tài khoản điều tiết"></label><label>Mật khẩu<input id="l2" type="password" autocomplete="current-password" placeholder="Mật khẩu"></label>`
   : r === "gv" ? `<label>Họ và tên<input id="l1" autocomplete="name" placeholder="Họ tên như trong Sổ tay giáo viên"></label><label>Email<input id="l2" type="email" autocomplete="email" placeholder="Email đã đăng nhập Sổ tay"></label>`
   : `<label>Tên trợ giảng<input id="l1" list="tgn" autocomplete="off" placeholder="Gõ để tìm, vd: LoanNHM"><datalist id="tgn">${TGN.map(n => `<option value="${esc(n)}">`).join("")}</datalist></label>`}
 <button class="go">${r === "admin" ? "Vào lịch tổng" : "Xem lịch của tôi"}</button><small id="lerr" class="noc"></small>
 ${r === "gv" ? `<small>Họ tên và email được đối chiếu với Danh sách GV của Sổ tay giáo viên. Thầy/Cô chỉ thấy lịch và công của chính mình.</small>` : ""}
 <small class="muted">Bản thử nghiệm · dữ liệu lưu ở Google Sheet thử</small></div></div>`;
  document.querySelectorAll("[data-lr]").forEach(b => b.onclick = () => { state.lr = b.dataset.lr; renderLogin2(); });
  const go1 = document.querySelector(".go"), err = document.getElementById("lerr");
  document.querySelectorAll(".lbox input").forEach(i => i.onkeydown = e => { if (e.key === "Enter") go1.click(); });
  go1.onclick = async () => {
    const v1 = document.getElementById("l1").value.trim(), e2 = document.getElementById("l2"), v2 = e2 ? e2.value : "";
    if (!v1 || (e2 && !v2.trim())) { err.textContent = r === "admin" ? "Nhập tài khoản và mật khẩu." : "Nhập đủ họ tên và email."; return; }
    if (r === "gv" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v2.trim())) { err.textContent = "Email chưa đúng, Thầy/Cô kiểm tra lại giúp em."; return; }
    go1.disabled = true; go1.textContent = "Đang kiểm tra…"; err.textContent = "";
    try {
      const res = r === "admin" ? await api("adminLogin", { u: v1, p: v2 }) : r === "gv" ? await api("gvLogin", { n: v1, m: v2.trim() }) : await api("tgLogin", { n: v1 });
      if (!res.ok) throw new Error(res.err);
      SES = { t: res.t, role: res.role, name: res.name, info: res.info || null }; localStorage.setItem(SKEY, JSON.stringify(SES));
      await loadMe();
    } catch (e) { err.textContent = e.message; go1.disabled = false; go1.textContent = r === "admin" ? "Vào lịch tổng" : "Xem lịch của tôi"; }
  };
};
async function loadMe() {
  booting = true;
  const res = await api("me", { t: SES.t });
  if (!res.ok) { if (res.err === "auth") return logout("Phiên đăng nhập đã hết hạn, Thầy/Cô đăng nhập lại giúp em."); throw new Error(res.err); }
  applyData(res.data); fillLists();
  state.gvInfo = SES.role === "gv" ? { code: "", site: (SES.info && SES.info.site) || "" } : null;
  state.role = SES.role; state.name = SES.name; state.mineTab = "lich";
  booting = false; render();
}
// ----- khởi động -----
(async function boot() {
  const st = document.createElement("style");
  st.textContent = "#lvst{position:fixed;right:16px;bottom:16px;padding:9px 14px;border-radius:8px;background:#0f3a22;color:#fff;font-size:13px;z-index:99;box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:default}#lvst.busy{background:#b8730a}#lvst.err{background:#9c1c13;cursor:pointer}.lbox .muted{display:block;margin-top:6px;color:#7a8a80}";
  document.head.appendChild(st);
  document.getElementById("app").innerHTML = '<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK"><p>Đang tải…</p></div></div>';
  if (!API) { state.role = "login"; renderLogin2(); document.getElementById("lerr").textContent = "Web chưa nối Google Sheet: cần dán link Apps Script vào config.js."; return; }
  api("meta").then(m => { TGN = (m && m.tg) || []; if (state.role === "login" && state.lr === "tg") renderLogin2(); }).catch(() => {});
  if (SES && SES.t) { try { await loadMe(); return; } catch (e) { status("Không tải được dữ liệu: " + e.message, "err"); } }
  booting = false; state.role = "login"; renderLogin2();
})();
