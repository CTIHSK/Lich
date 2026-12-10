const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const LT={};
LT["HSK1-3"]=["H1 - KG + Ngữ âm",...range(1,15).map(i=>"H1 - Bài "+i),...range(1,15).map(i=>"H2 - Bài "+i),"H2 - Ôn tập + TEST",...range(1,17).map(i=>"H3 - Bài "+i),"H3 - Ôn tập + TEST"];
LT["N.HSK1-3"]=["H1 - KG + Ngữ âm 1","H1 - KG + Ngữ âm 2",...range(1,15).map(i=>"H1 - Bài "+i),"H1 - Ôn tập",...range(1,15).map(i=>"H2 - Bài "+i),"H2 - Ôn tập","H2 - TEST",...range(1,18).map(i=>"H3 - Bài "+i),"H3 - Ôn tập","H3 - TEST"];
LT["HSK4"]=["H4 - KG + Bài 1 (I)","H4 - Bài 1 (II)","H4 - Bài 2 (I)","H4 - Bài 2 (II)","H4 - Bài 3 (I)","H4 - Bài 3 (II)","H4 - Bài 4 (I)","H4 - Bài 4 (II)","H4 - Bài 5 (I)","H4 - Bài 5 (II)","H4 - Ôn tập (1)","H4 - Bài 6 (I)","H4 - Bài 6 (II)","H4 - Bài 7 (I)","H4 - Bài 7 (II)","H4 - Bài 8 (I)","H4 - Bài 8 (II)","H4 - Bài 9 (I)","H4 - Bài 9 (II)","H4 - Bài 10 (I)","H4 - Bài 10 (II)","H4 - HSKK Trung cấp","H4 - Bài 11 (I)","H4 - Bài 11 (II)","H4 - Bài 12 (I)","H4 - Bài 12 (II)","H4 - Bài 13 (I)","H4 - Bài 13 (II)","H4 - Bài 14 (I)","H4 - Bài 14 (II)","H4 - Bài 15 (I)","H4 - Bài 15 (II)","H4 - Ôn tập (2)","H4 - Bài 16 (I)","H4 - Bài 16 (II)","H4 - Bài 17 (I)","H4 - Bài 17 (II)","H4 - Bài 18 (I)","H4 - Bài 18 (II)","H4 - Bài 19 (I)","H4 - Bài 19 (II)","H4 - Bài 20 (I)","H4 - Bài 20 (II)","H4 - Hướng dẫn làm bài HSK 4","H4 - Kiểm tra cuối khoá"];
LT["N.HSK4"]=["H4 - KG + Bài 1 (I)","H4 - Bài 1 (II)","H4 - Bài 2 (I)","H4 - Bài 2 (II)","H4 - Bài 3 (I)","H4 - Bài 3 (II)","H4 - Bài 4 (I)","H4 - Bài 4 (II)","H4 - Bài 5 (I)","H4 - Bài 5 (II)","H4 - Ôn tập (1)","H4 - Bài 6 (I)","H4 - Bài 6 (II)","H4 - Bài 7 (I)","H4 - Bài 7 (II)","H4 - Bài 8 (I)","H4 - Bài 8 (II)","H4 - Bài 9 (I)","H4 - Bài 9 (II)","H4 - Bài 10 (I)","H4 - Bài 10 (II)","H4 - Ôn tập (2)","H4 - Kiểm tra giữa khoá","H4 - Bài 11 (I)","H4 - Bài 11 (II)","H4 - Bài 12 (I)","H4 - Bài 12 (II)","H4 - Bài 13 (I)","H4 - Bài 13 (II)","H4 - Bài 14 (I)","H4 - Bài 14 (II)","H4 - Bài 15 (I)","H4 - Bài 15 (II)","H4 - Ôn tập (3)","H4 - Bài 16 (I)","H4 - Bài 16 (II)","H4 - Bài 17 (I)","H4 - Bài 17 (II)","H4 - Bài 18 (I)","H4 - Bài 18 (II)","H4 - Bài 19 (I)","H4 - Bài 19 (II)","H4 - Bài 20 (I)","H4 - Bài 20 (II)","H4 - Ôn tập (4)","H4 - HSKK Trung cấp","H4 - Hướng dẫn làm bài HSK 4","H4 - Kiểm tra cuối khoá"];
LT["HSK5"]=["KG + Bài 1 (I)","Bài 1 (II) + Bài 2 (I)","Bài 2 (II)","Bài 3 (I)","Bài 3 (II) + Bài 4 (I)","Bài 4 (II)","Bài 5 (I)","Bài 5 (II) + Bài 6 (I)","Bài 6 (II)","Bài 7 (I)","Bài 7 (II) + Bài 8 (I)","Bài 8 (II)","Ôn tập","Bài 9 (I)","Bài 9 (II) + Bài 10 (I)","Bài 10 (II)","Bài 11 (I)","Bài 11 (II) + Bài 12 (I)","Bài 12 (II)","Bài 13 (I)","Bài 13 (II) + Bài 14 (I)","Bài 14 (II)","Bài 15 (I)","Bài 15 (II) + Bài 16 (I)","Bài 16 (II)","HSKK Cao cấp","Bài 17 (I)","Bài 17 (II) + Bài 18 (I)","Bài 18 (II)","Bài 19 (I)","Bài 19 (II) + Bài 20 (I)","Bài 20 (II)","Bài 21 (I)","Bài 21 (II) + Bài 22 (I)","Bài 22 (II)","Bài 23 (I)","Bài 23 (II) + Bài 24 (I)","Bài 24 (II)","Bài 25 (I)","Bài 25 (II) + Bài 26 (I)","Bài 26 (II)","Bài 27 (I)","Bài 27 (II) + Bài 28 (I)","Bài 28 (II)","Bài 29 (I)","Bài 29 (II) + Bài 30 (I)","Bài 30 (II)","Bài 31 (I)","Bài 31 (II) + Bài 32 (I)","Bài 32 (II)","Hướng dẫn làm bài HSK 5","Kiểm tra cuối khoá"];
// Ngày nghỉ chung (mẫu – phòng Đào tạo sẽ tự nhập)
const HOLIDAYS={"2026-09-02":"Quốc khánh","2027-01-01":"Tết Dương lịch"};
for(let d=1;d<=14;d++)HOLIDAYS["2027-02-"+String(d).padStart(2,"0")]="Nghỉ Tết Nguyên đán";
// Lộ trình mặc định theo khoá (HSK 3.0): HSK1-3 = 55 buổi, HSK4 = 48 buổi
LT["HSK1-3 (cũ)"]=LT["HSK1-3"];LT["HSK1-3"]=LT["N.HSK1-3"];LT["HSK4 (cũ)"]=LT["HSK4"];LT["HSK4"]=LT["N.HSK4"];
const DAYMAP={"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"CN":0};
const parsePattern=p=>{const out=[];let s=p.replace("CN","");if(p.includes("CN"))out.push(0);for(const ch of s)out.push(DAYMAP[ch]);return out;};
const pd=s=>{const[d,m,y]=s.split("/").map(Number);return new Date(y,m-1,d)};
const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmt=d=>String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0");
const REGION={"Quận 3":"HCM","Quận 7":"HCM","Quận 10":"HCM","Bình Thạnh":"HCM"};const REGIONS=[["HCM","Hồ Chí Minh"],["HN","Hà Nội"],["ONL","Online"]];
const SITE_COLOR={"Quận 3":"#2467a3","Quận 7":"#328043","Quận 10":"#b8730a","Bình Thạnh":"#8e44ad"};
// Ngoại lệ do điều tiết nhập (sau này lưu ở Sheet "Ngoại lệ")
const SUBS={};



const CHANGES={}; // đổi hẳn GV từ 1 ngày: CHANGES[code]=[{from:"2026-12-14",gv:"..."}]
const CLASS_OFF={};
let FEEDBACK=[]; // phản hồi của TG
// GV xin nghỉ: "mã lớp|ngày" -> {gv, reason, at}. Chưa có GV thay thì ô tô đỏ ở lịch điều tiết.
const LEAVE={};
const CONG_WIN={from:1,to:5,extra:{}};
function applyEx(s){const k=s.code+"|"+key(s.date);
  for(const ch of (CHANGES[s.code]||[]))if(key(s.date)>=ch.from){s.gv=ch.gv;s.changed=true}
  if(SUBS[k]){s.subFor=s.gv;s.gv=SUBS[k].gv;s.reason=SUBS[k].reason}
  if(LEAVE[k]&&!SUBS[k]&&s.gv===LEAVE[k].gv)s.leave=LEAVE[k];return s}
function buildSessions(c){
  const [code,site,course,pat,kg,time,gv,tg]=c;const lt=LT[course]||[];const days=parsePattern(pat);
  const res=[];let d=pd(kg);let n=0;let guard=0;
  while(n<lt.length&&guard<800){guard++;
    if(days.includes(d.getDay())){const k=key(d);
      const off=HOLIDAYS[k]||CLASS_OFF[code+"|"+k];if(off)res.push({date:new Date(d),off,code,site,time,gv,tg,course});
      else{n++;res.push(applyEx({date:new Date(d),n,lesson:lt[n-1],code,site,time,gv,tg,course,total:lt.length}));}}
    d.setDate(d.getDate()+1);}
  return res;}
let ALL=[];function rebuild(){ALL=CLASSES.map(c=>({c,s:buildSessions(c)}))}rebuild();
let TODAY=(()=>{const d=new Date();d.setHours(0,0,0,0);return d})();
let state={view:"week",weekStart:monday(TODAY),region:"",site:"",gv:"",tg:""};
function monday(d){const x=new Date(d);const w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);x.setHours(0,0,0,0);return x}
function filt(s){return(!state.region||REGION[s.site]===state.region)&&(!state.site||s.site===state.site)&&(!state.gv||s.gv===state.gv)&&(!state.tg||s.tg===state.tg)}
const DN=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ nhật"];
function sessionsOn(k){const r=[];for(const a of ALL)for(const s of a.s)if(key(s.date)===k&&filt(s))r.push(s);return r}
function conflicts(){const m={};for(const a of ALL)for(const s of a.s){if(s.off)continue;const k=s.gv+"|"+key(s.date)+"|"+s.time;(m[k]=m[k]||[]).push(s)}return Object.values(m).filter(v=>v.length>1)}
const SLOT_COLOR={"9:00 - 11:00":"#2e7d32","18:00 - 20:00":"#1b5e20","18:30 - 20:30":"#7cb342","20:00 - 22:00":"#4a2c82"};
function renderSheet(){
  const days=range(0,6).map(i=>{const d=new Date(state.weekStart);d.setDate(d.getDate()+i);return d});
  const sites=[...new Set(CLASSES.map(c=>c[1]))].filter(s=>(!state.site||s===state.site)&&(!state.region||REGION[s]===state.region));
  let h='<div class="sh"><table class="lgd"><thead><tr><th class="c0">STT</th><th class="c1">Lớp</th><th>Khoá học</th><th>Lịch học</th><th>Ngày KG</th><th>Ngày KT</th><th>Thời gian</th>'+days.map((d,i)=>`<th class="dh ${i===6?"cn":""} ${key(d)===key(TODAY)?"td":""}">${DN[i]}<br><small>${d.getDate()}/${d.getMonth()+1}</small></th>`).join("")+'</tr></thead><tbody>';
  for(const site of sites){
    const rows=ALL.filter(a=>a.c[1]===site&&a.s.some(s=>filt(s)));
    if(!rows.length)continue;
    h+=`<tr class="grp"><td colspan="14">${site.toUpperCase()}</td></tr>`;
    rows.forEach((a,i)=>{const c=a.c,last=a.s[a.s.length-1].date,ended=last<TODAY;
      h+=`<tr><td class="c0">${i+1}</td><td class="c1"><b>${c[0]}</b></td><td><span class="pill kh">${c[2]}</span></td><td><span class="pill lh ${c[3]==="357"?"l357":c[3]==="246"?"l246":"lcn"}">${c[3]}</span></td><td>${c[4]}</td><td class="${ended?"":"ktd"}">${fmt(last)}/${last.getFullYear()}<br><small>dự kiến</small></td><td><span class="pill tmp" style="background:${SLOT_COLOR[c[5]]||"#2e7d32"}">${c[5].replace(" - ","<br>")}</span></td>`;
      days.forEach((d,j)=>{const s=a.s.find(x=>key(x.date)===key(d));
        if(!s||!filt(s)){h+=`<td class="${j===6?"cnc":""}"></td>`;return}
        if(s.off){h+=`<td class="offc">NGHỈ<br><small>${s.off}</small></td>`;return}
        const red=/Ôn tập|TEST|Kiểm tra/.test(s.lesson);
        h+=`<td class="ss ${s.subFor?"subc":""} ${s.leave?"leavec":""} ${key(d)===key(TODAY)?"tdc":""}" data-k="${s.code}|${key(d)}" title="${s.leave?"GV xin nghỉ: "+s.leave.reason+" · bấm để xếp dạy thay":"Bấm để đổi GV / dạy thay"}">Buổi ${s.n}<br><span class="${red?"rd":""}">${s.lesson}</span><br><span class="gvn">${s.gv}</span>${s.subFor?`<br><small>thay ${s.subFor}</small>`:""}${s.leave?`<br><small class="lvt">XIN NGHỈ · chưa có GV thay</small>`:""}</td>`});
      h+='</tr>'});
  }
  return h+'</tbody></table></div>'}
function renderWeek(){
  const slots=["9:00 - 11:00","18:00 - 20:00","18:30 - 20:30","20:00 - 22:00"];
  const days=range(0,6).map(i=>{const d=new Date(state.weekStart);d.setDate(d.getDate()+i);return d});
  let h='<div class="grid"><div class="gh corner">Ca học</div>';
  days.forEach((d,i)=>{const t=key(d)===key(TODAY);h+=`<div class="gh ${t?"today":""}">${DN[i]}<b>${fmt(d)}</b></div>`});
  for(const sl of slots){h+=`<div class="slot">${sl.replace(" - ","<br>–<br>")}</div>`;
    for(const d of days){const list=sessionsOn(key(d)).filter(s=>s.time===sl);
      h+=`<div class="cell ${key(d)===key(TODAY)?"tcol":""}">`+list.map(card).join("")+"</div>";}}
  return h+"</div>";}
function card(s){
  if(s.off)return `<div class="card off"><div class="cc">${s.code}</div><div class="les">NGHỈ · ${s.off}</div></div>`;
  const last=s.n===s.total,first=s.n===1,test=/TEST|Kiểm tra/.test(s.lesson);
  return `<div class="card ${s.subFor?"hassub":""} ${s.leave?"hasleave":""}" data-k="${s.code}|${key(s.date)}" style="--c:${SITE_COLOR[s.site]}"><div class="cc">${s.code}${first?'<span class="tag kg">Khai giảng</span>':""}${last?'<span class="tag kt">Buổi cuối</span>':""}${test&&!last?'<span class="tag ts">Test</span>':""}${s.subFor?'<span class="tag sb">Dạy thay</span>':""}${s.leave?'<span class="tag lv">GV xin nghỉ</span>':""}</div><div class="les"><b>Buổi ${s.n}/${s.total}</b> · ${s.lesson}</div>${s.subFor?`<div class="who sub">🔁 ${s.gv} <small>dạy thay ${s.subFor}</small></div>`:`<div class="who">👩‍🏫 ${s.gv}</div>`}<div class="who tg">🤝 ${s.tg}</div></div>`}
function emptyRegion(){const l=REGIONS.find(r=>r[0]===state.region)[1];return `<div class="empty"><b>Chưa có lớp nào ở khu vực ${l}</b><p>Giai đoạn 1 làm cho Hồ Chí Minh trước. Khi mở rộng, điều tiết ${l} nhập lớp như HCM là lịch tự hiện ở đây.</p></div>`}
function renderList(){
  let h='<table class="tbl"><thead><tr><th>Mã lớp</th><th>Cơ sở</th><th>Khoá</th><th>Lịch</th><th>Giờ</th><th>Giáo viên</th><th>TG</th><th>Khai giảng</th><th>Tiến độ (đến hôm nay)</th><th>Dự kiến kết thúc</th></tr></thead><tbody>';
  for(const a of ALL){const c=a.c;const st={site:c[1],gv:c[6],tg:c[7]};if(!filt(st))continue;
    const done=a.s.filter(s=>!s.off&&s.date<TODAY).length;const tot=(LT[c[2]]||[]).length;const end=a.s[a.s.length-1].date;
    const pct=Math.round(done/tot*100);
    h+=`<tr><td><b>${c[0]}</b></td><td><span class="dot" style="background:${SITE_COLOR[c[1]]}"></span>${c[1]}</td><td>${c[2]}</td><td>${c[3]}</td><td>${c[5]}</td><td>${c[6]}</td><td>${c[7]}</td><td>${c[4]}</td><td><div class="bar"><i style="width:${pct}%"></i></div><small>${done}/${tot} buổi</small></td><td>${fmt(end)}/${end.getFullYear()}</td></tr>`}
  return h+"</tbody></table>"}
function opts(arr,cur,label){return `<option value="">${label}</option>`+[...new Set(arr)].sort((a,b)=>a.localeCompare(b,"vi")).map(v=>`<option ${v===cur?"selected":""}>${v}</option>`).join("")}
function render(){if(state.role&&state.role!=="admin"){return state.role==="login"?renderLogin2():renderMine2(state.name,state.role)}
  const we=new Date(state.weekStart);we.setDate(we.getDate()+6);
  const cf=conflicts().filter(v=>v[0].date>=state.weekStart&&v[0].date<=we);
  let total=0,kg=0,kt=0;for(let i=0;i<7;i++){const d=new Date(state.weekStart);d.setDate(d.getDate()+i);for(const s of sessionsOn(key(d))){if(s.off)continue;total++;if(s.n===1)kg++;if(s.n===s.total)kt++;}}
  document.getElementById("app").innerHTML=`
  <header><div class="brand"><div class="logo"><img src="img/logo-mark.png" alt="CTI HSK"></div><div><h1>Lịch giảng dạy</h1><p>Tài khoản điều tiết · ${state.region?REGIONS.find(r=>r[0]===state.region)[1]:"Tất cả khu vực"}</p></div></div>
  <div class="tabs"><button class="${state.view==="week"?"on":""}" data-v="week">Lịch tuần</button><button class="${state.view==="list"?"on":""}" data-v="list">Danh sách lớp</button><button class="${state.view==="pay"?"on":""}" data-v="pay">Chấm công</button><button class="${state.view==="fb"?"on":""}" data-v="fb">Phản hồi TG${FEEDBACK.filter(f=>!f.done).length?` <span class="bdg">${FEEDBACK.filter(f=>!f.done).length}</span>`:""}</button><button class="add">＋ Thêm lớp</button><button id="aout">Đăng xuất</button></div></header>
  ${state.view==="pay"?renderPay():state.view==="fb"?renderFb():`<div class="bar2"><div class="nav">${state.view==="week"?`<button id="prev">‹</button><span>Tuần ${fmt(state.weekStart)} – ${fmt(we)}/${we.getFullYear()}</span><button id="next">›</button><button id="tod" class="ghost">Hôm nay</button><span class="seg"><button id="lyS" class="${state.layout!=="card"?"on":""}">Dạng bảng</button><button id="lyC" class="${state.layout==="card"?"on":""}">Dạng thẻ</button></span>`:`<span>${ALL.length} lớp đang chạy</span>`}</div>
  <div class="filters"><select id="fr"><option value="">Tất cả khu vực</option>${REGIONS.map(([v,l])=>`<option value="${v}" ${state.region===v?"selected":""}>${l}</option>`).join("")}</select><select id="fs">${opts(CLASSES.map(c=>c[1]).filter(x=>!state.region||REGION[x]===state.region),state.site,"Tất cả cơ sở")}</select><select id="fg">${opts(CLASSES.map(c=>c[6]),state.gv,"Tất cả giáo viên")}</select><select id="ft">${opts(CLASSES.map(c=>c[7]),state.tg,"Tất cả trợ giảng")}</select></div></div>
  ${state.view==="week"?`<div class="stats"><div><b>${total}</b>buổi dạy trong tuần</div><div><b>${kg}</b>lớp khai giảng</div><div><b>${kt}</b>lớp kết thúc</div><div class="${cf.length?"warn":"ok"}"><b>${cf.length}</b>${cf.length?"GV bị trùng giờ":"không trùng lịch GV"}</div>${(()=>{const p=pendingLeaves();return `<div class="${p.length?"lvst":"ok"}" ${p.length?`id="golv" title="Bấm để tới tuần có buổi xin nghỉ gần nhất"`:""}><b>${p.length}</b>${p.length?"buổi GV xin nghỉ chờ xếp dạy thay":"không có đơn xin nghỉ chờ xử lý"}</div>`})()}<div class="legend">${Object.entries(SITE_COLOR).map(([k,v])=>`<span><i style="background:${v}"></i>${k}</span>`).join("")}</div></div>`+(state.region&&state.region!=="HCM"?emptyRegion():(state.layout==="card"?renderWeek():renderSheet())):(state.region&&state.region!=="HCM"?emptyRegion():renderList())}`}`;
  document.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{state.view=b.dataset.v;render()});
  const g=id=>document.getElementById(id);g("aout").onclick=()=>go("login");
  if(state.view==="pay")return bindPay();if(state.view==="fb")return bindFb();
  if(g("prev")){g("prev").onclick=()=>{state.weekStart.setDate(state.weekStart.getDate()-7);render()};g("next").onclick=()=>{state.weekStart.setDate(state.weekStart.getDate()+7);render()};g("tod").onclick=()=>{state.weekStart=monday(TODAY);render()};g("lyS").onclick=()=>{state.layout="sheet";render()};g("lyC").onclick=()=>{state.layout="card";render()}}
  if(g("golv"))g("golv").onclick=()=>{const p=pendingLeaves();if(p.length){state.weekStart=monday(p[0].date);state.view="week";render()}};
  g("fr").onchange=e=>{state.region=e.target.value;state.site="";render()};g("fs").onchange=e=>{state.site=e.target.value;render()};g("fg").onchange=e=>{state.gv=e.target.value;render()};g("ft").onchange=e=>{state.tg=e.target.value;render()};
  document.querySelectorAll(".card[data-k],td.ss[data-k]").forEach(el=>el.onclick=()=>openSub(el.dataset.k));
  document.querySelector(".add").onclick=()=>document.getElementById("modal").classList.add("show");
}

// Form thêm lớp: xem trước lịch tự sinh
function previewForm(){const f=document.getElementById("frm");const c=[f.code.value||"Mã lớp",f.site.value,f.course.value,f.pat.value,f.kg.value.split("-").reverse().join("/"),f.time.value,f.gv.value||"(chưa chọn)",f.tg.value||"(chưa chọn)"];
  if(!f.kg.value)return;document.getElementById("nb").value=(LT[f.course.value]||[]).length+" buổi (tự lấy từ Lộ trình)";const s=buildSessions(c).filter(x=>!x.off);
  document.getElementById("pv").innerHTML=`<p>Web tự tạo <b>${s.length} buổi</b>, dự kiến kết thúc <b>${fmt(s[s.length-1].date)}/${s[s.length-1].date.getFullYear()}</b>.</p><ol>`+s.slice(0,6).map(x=>`<li>${DN[(x.date.getDay()+6)%7]} ${fmt(x.date)} · Buổi ${x.n}: ${x.lesson}</li>`).join("")+`<li class="more">… và ${s.length-6} buổi tiếp theo</li></ol>`}
document.getElementById("frm").oninput=previewForm;previewForm();
document.getElementById("close").onclick=()=>document.getElementById("modal").classList.remove("show");
// ===== Trang GV/TG: đăng nhập + Lịch của tôi =====
var renderLogin=function(){document.getElementById("app").innerHTML=`<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>Chọn tên để xem lịch của Thầy/Cô</p>
<div class="role"><button class="on">Giáo viên</button><button>Trợ giảng</button></div>
<label>Gõ để tìm tên<input id="lq" list="lnames" placeholder="vd: Khưu Minh Tiến" autocomplete="off"><datalist id="lnames"></datalist></label>
<button class="go">Xem lịch của tôi</button><small id="lerr"></small><small>Chuyên viên điều tiết đăng nhập bằng tài khoản quản trị để nhập lớp.</small></div></div>`}
var renderMine=function(name,role){
  const mine=[];for(const a of ALL)for(const s of a.s){if(s.date<TODAY)continue;if((role==="gv"?s.gv:s.tg)===name)mine.push(s);else if(role==="gv"&&s.subFor===name)mine.push({...s,givenAway:true})}
  mine.sort((a,b)=>a.date-b.date||parseInt(a.time)-parseInt(b.time));
  const end=new Date(TODAY);end.setDate(end.getDate()+13);
  const next=mine.filter(s=>s.date<=end);const byDay={};next.forEach(s=>(byDay[key(s.date)]=byDay[key(s.date)]||[]).push(s));
  const classes=ALL.filter(a=>(role==="gv"?a.c[6]:a.c[7])===name);
  const nx=next.find(s=>!s.off&&!s.givenAway);
  document.getElementById("app").innerHTML=`
  <header><div class="brand"><div class="logo"><img src="img/logo-mark.png" alt="CTI HSK"></div><div><h1>Lịch của tôi</h1><p>${role==="gv"?"Giáo viên":"Trợ giảng"} · ${name}</p></div></div><div class="tabs"><button class="on">2 tuần tới</button><button>Cả khoá</button><button>Đăng xuất</button></div></header>
  <div class="mine">
   <div class="side">
    ${nx?`<div class="nextc"><small>BUỔI ${role==="gv"?"DẠY":"HỌC"} TIẾP THEO</small><h3>${DN[(nx.date.getDay()+6)%7]}, ${fmt(nx.date)}</h3><div class="big2">${nx.time}</div><div><b>${nx.code}</b> · ${nx.site}</div><div>Buổi ${nx.n}/${nx.total} · ${nx.lesson}</div><div class="muted">${role==="gv"?"Trợ giảng: "+nx.tg:"Giáo viên: "+nx.gv}</div></div>`:""}
    <h4>Lớp đang phụ trách (${classes.length})</h4>
    ${classes.map(a=>{const done=a.s.filter(s=>!s.off&&s.date<TODAY).length,tot=a.s.filter(s=>!s.off).length;return `<div class="cl" style="--c:${SITE_COLOR[a.c[1]]}"><b>${a.c[0]}</b><span>${a.c[1]} · ${a.c[3].replace("CN",",CN").split("").join("-").replace("-,-C-N",",CN")} · ${a.c[5]}</span><div class="bar"><i style="width:${Math.round(done/tot*100)}%"></i></div><small>Đã dạy ${done}/${tot} buổi · KT dự kiến ${fmt(a.s[a.s.length-1].date)}/${a.s[a.s.length-1].date.getFullYear()}</small></div>`}).join("")}
   </div>
   <div class="agenda"><h4>Lịch 2 tuần tới (${fmt(TODAY)} – ${fmt(end)})</h4>
    ${Object.entries(byDay).map(([k,list])=>{const d=list[0].date;const t=k===key(TODAY);return `<div class="day ${t?"t":""}"><div class="dl"><b>${fmt(d)}</b>${DN[(d.getDay()+6)%7]}${t?"<em>Hôm nay</em>":""}</div><div class="dr">${list.map(s=>`<div class="row ${s.givenAway?"away":""}" style="--c:${SITE_COLOR[s.site]}"><div class="tm">${s.time}</div><div><b>${s.code}</b> · ${s.site}<br>${s.off?"NGHỈ · "+s.off:`Buổi ${s.n}/${s.total} · <span class="ls">${s.lesson}</span>`}${s.givenAway?`<div class="gave">Thầy/Cô nghỉ buổi này · ${s.gv} dạy thay</div>`:s.subFor?`<div class="tsub">Dạy thay cho ${s.subFor}</div>`:""}</div><div class="muted">${role==="gv"?"TG: "+s.tg:"GV: "+s.gv}</div></div>`).join("")}</div></div>`}).join("")}
   </div></div>`}

// ===== Dạy thay / đổi GV / lớp nghỉ =====
const tmin=t=>{const[h,m]=t.trim().split(":").map(Number);return h*60+(m||0)};
const overlap=(a,b)=>{const[a1,a2]=a.split("-").map(tmin),[b1,b2]=b.split("-").map(tmin);return a1<b2&&b1<a2};
function busy(gv,date,time,exceptCode){for(const a of ALL)for(const s of a.s)if(!s.off&&s.gv===gv&&key(s.date)===date&&s.code!==exceptCode&&overlap(s.time,time))return s;return null}
function findS(k){const[code,d]=k.split("|");for(const a of ALL)for(const s of a.s)if(s.code===code&&key(s.date)===d)return s}
function openSub(k){const s=findS(k);if(!s||s.off)return;const orig=s.subFor||s.gv;const d=key(s.date);
  const gvs=[...new Set(CLASSES.map(c=>c[6]))].filter(g=>g!==orig).sort((a,b)=>a.localeCompare(b,"vi"));
  const free=gvs.filter(g=>!busy(g,d,s.time,s.code)),bz=gvs.filter(g=>busy(g,d,s.time,s.code));
  const m=document.getElementById("smodal");
  m.innerHTML=`<div class="sbox"><h2>Đổi giáo viên buổi học</h2>
  <div class="sinfo"><b>${s.code}</b> · ${s.site}<br>${DN[(s.date.getDay()+6)%7]}, ${fmt(s.date)}/${s.date.getFullYear()} · ${s.time}<br>Buổi ${s.n}/${s.total} · ${s.lesson}<br>GV phụ trách: <b>${orig}</b>${s.leave?`<div class="lvinfo">GV đã xin nghỉ lúc ${s.leave.at} · Lý do: ${s.leave.reason}</div>`:""}</div>
  <div class="opt"><label><input type="radio" name="kind" value="sub" checked> GV xin nghỉ, có GV <b>dạy thay buổi này</b></label>
  <label><input type="radio" name="kind" value="change"> <b>Đổi hẳn GV</b> từ buổi này đến hết khoá</label>
  <label><input type="radio" name="kind" value="off"> <b>Lớp nghỉ</b> buổi này (các buổi sau tự lùi 1 buổi)</label></div>
  <label class="f">Giáo viên dạy thay<select id="sgv">${free.map(g=>`<option ${SUBS[k]&&SUBS[k].gv===g?"selected":""}>${g}</option>`).join("")}<optgroup label="Đang có lớp trùng giờ">${bz.map(g=>`<option disabled>${g} – bận ${busy(g,d,s.time,s.code).code}</option>`).join("")}</optgroup></select><small>Web chỉ cho chọn GV đang rảnh ca ${s.time} ngày ${fmt(s.date)} (${free.length} GV rảnh, ${bz.length} GV bận).</small></label>
  <label class="f">Lý do<input id="srs" value="${SUBS[k]?SUBS[k].reason:s.leave?"GV xin nghỉ: "+s.leave.reason:"GV xin nghỉ phép"}"></label>
  <div class="btns">${SUBS[k]?'<button type="button" id="sdel">Huỷ dạy thay</button>':""}<button type="button" id="scl">Đóng</button><button class="save" id="ssv">Lưu thay đổi</button></div></div>`;
  m.classList.add("show");
  m.querySelectorAll("[name=kind]").forEach(r=>r.onchange=()=>{const off=m.querySelector("[name=kind]:checked").value==="off";m.querySelectorAll(".f").forEach(x=>x.style.display=off?"none":"")});
  document.getElementById("scl").onclick=()=>m.classList.remove("show");
  if(document.getElementById("sdel"))document.getElementById("sdel").onclick=()=>{delete SUBS[k];rebuild();m.classList.remove("show");render()};
  document.getElementById("ssv").onclick=()=>{const kind=m.querySelector("[name=kind]:checked").value,g=document.getElementById("sgv").value,r=document.getElementById("srs").value;
    if(kind==="sub")SUBS[k]={gv:g,reason:r};else if(kind==="change")(CHANGES[s.code]=CHANGES[s.code]||[]).push({from:d,gv:g});else CLASS_OFF[k]=r||"Lớp nghỉ";
    rebuild();m.classList.remove("show");render()};}

// ===== Thanh chuyển vai trò (chỉ có ở bản xem trước) =====
function demoBar(){const gvs=[...new Set(CLASSES.map(c=>c[6]))].sort((a,b)=>a.localeCompare(b,"vi")),tgs=[...new Set(CLASSES.map(c=>c[7]))].sort();
 const b=document.getElementById("demo");b.innerHTML=`<span><b>Bản xem trước</b> · dữ liệu 48 lớp HCM + lớp mẫu · GV mẫu: Nguyễn Văn A · Xem với vai trò:</span>
 <button data-r="admin" class="${state.role==="admin"?"on":""}">Điều tiết (xem + sửa)</button>
 <select id="dgv" class="${state.role==="gv"?"on":""}"><option value="">Chọn tên giáo viên để xem lịch…</option>${gvs.map(g=>`<option ${state.role==="gv"&&state.name===g?"selected":""}>${g}</option>`).join("")}</select>
 <select id="dtg" class="${state.role==="tg"?"on":""}"><option value="">Chọn tên trợ giảng để xem lịch…</option>${tgs.map(g=>`<option ${state.role==="tg"&&state.name===g?"selected":""}>${g}</option>`).join("")}</select>
 <button data-r="login" class="${state.role==="login"?"on":""}">Trang đăng nhập</button>`;
 b.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>go(x.dataset.r));
 b.querySelector("#dgv").onchange=e=>e.target.value&&go("gv",e.target.value);b.querySelector("#dtg").onchange=e=>e.target.value&&go("tg",e.target.value);}
function go(r,n){state.role=r;state.name=n;state.mineTab='lich';render();demoBar();window.scrollTo(0,0)}

// ===== Công (buổi chính + dạy thay) =====
const MONTHS=(()=>{const r=[];for(let i=2;i>=0;i--){const d=new Date(TODAY.getFullYear(),TODAY.getMonth()-i,1);r.push([d.getFullYear(),d.getMonth()+1])}return r})();
const mlabel=(y,m)=>`Tháng ${m}/${y}`;
function cong(gv,y,m){const r={main:0,sub:0,away:0,byClass:{},detail:[]};
  for(const a of ALL)for(const s of a.s){if(s.off||s.date.getFullYear()!==y||s.date.getMonth()+1!==m||s.date>TODAY)continue;
    if(s.gv===gv){const t=s.subFor?"sub":"main";r[t]++;const b=r.byClass[s.code]=r.byClass[s.code]||{main:0,sub:0};b[t]++;r.detail.push({s,t})}
    else if(s.subFor===gv){r.away++;r.detail.push({s,t:"away"})}}
  r.detail.sort((x,y)=>x.s.date-y.s.date||parseInt(x.s.time)-parseInt(y.s.time));return r}
function congOpen(y,m){if(CONG_WIN.extra[y+"-"+m])return true;const ny=m===12?y+1:y,nm=m===12?1:m+1;const f=new Date(ny,nm-1,CONG_WIN.from),t=new Date(ny,nm-1,CONG_WIN.to,23,59);return TODAY>=f&&TODAY<=t}
function winPast(y,m){const ny=m===12?y+1:y,nm=m===12?1:m+1;return TODAY>new Date(ny,nm-1,CONG_WIN.to,23,59)}
function winText(y,m){const ny=m===12?y+1:y,nm=m===12?1:m+1;return `${String(CONG_WIN.from).padStart(2,"0")}/${String(nm).padStart(2,"0")} – ${String(CONG_WIN.to).padStart(2,"0")}/${String(nm).padStart(2,"0")}/${ny}`}
const allGV=()=>[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)))].sort((a,b)=>a.localeCompare(b,"vi"));
state.payM=state.payM||(()=>{const d=new Date(TODAY.getFullYear(),TODAY.getMonth()-1,1);return d.getFullYear()+"-"+(d.getMonth()+1)})();
function payRows(){const[y,m]=state.payM.split("-").map(Number);return allGV().map(g=>{const c=cong(g,y,m);const site=[...new Set(CLASSES.filter(x=>x[6]===g).map(x=>x[1]))].join(", ");return {g,site,c}}).filter(r=>r.c.main+r.c.sub>0&&(!state.region||state.region==="HCM"))}
function renderPay(){const[y,m]=state.payM.split("-").map(Number);const rows=payRows();const partial=y===TODAY.getFullYear()&&m===TODAY.getMonth()+1;
 const tot=rows.reduce((t,r)=>[t[0]+r.c.main,t[1]+r.c.sub],[0,0]);
 return `<div class="bar2"><div class="nav"><span>Bảng chấm công giáo viên</span><select id="pm">${MONTHS.map(([yy,mm])=>`<option value="${yy}-${mm}" ${state.payM===yy+"-"+mm?"selected":""}>${mlabel(yy,mm)}</option>`).join("")}</select>${partial?'<span class="muted">tạm tính đến hôm nay</span>':""}</div>
 <div class="filters"><button id="cp" class="pbtn">Sao chép bảng</button><button id="xs" class="pbtn dk">Xuất ra trang tính</button></div></div>
 <div class="paywrap"><div class="psum"><div><b>${rows.length}</b>giáo viên có công</div><div><b>${tot[0]}</b>buổi dạy chính</div><div><b>${tot[1]}</b>buổi dạy thay</div><div><b>${tot[0]+tot[1]}</b>tổng buổi</div>
 <div class="win"><b>Mở cho GV xem công</b>Công tháng trước mở từ ngày <input id="wf" type="number" min="1" max="28" value="${CONG_WIN.from}"> đến ngày <input id="wt" type="number" min="1" max="28" value="${CONG_WIN.to}"> hằng tháng.<br>${mlabel(y,m)}: GV xem được ${winText(y,m)} · <label class="ck"><input type="checkbox" id="wx" ${CONG_WIN.extra[y+"-"+m]?"checked":""}> mở thêm ngay</label> · hiện <b class="${congOpen(y,m)?"okc":"noc"}">${congOpen(y,m)?"ĐANG MỞ":"ĐANG ĐÓNG"}</b></div></div>
 <div id="xsmsg"></div>
 <table class="tbl pay"><thead><tr><th>STT</th><th>Giáo viên</th><th>Cơ sở</th><th class="r">Buổi dạy chính</th><th class="r">Buổi dạy thay</th><th class="r">Tổng buổi</th><th>Chi tiết theo lớp</th></tr></thead><tbody>
 ${rows.map((r,i)=>`<tr><td>${i+1}</td><td><b>${r.g}</b></td><td>${r.site||"—"}</td><td class="r">${r.c.main}</td><td class="r">${r.c.sub?`<span class="subn">${r.c.sub}</span>`:0}</td><td class="r"><b>${r.c.main+r.c.sub}</b></td><td class="dt">${Object.entries(r.c.byClass).map(([k,v])=>`${k}: ${v.main}${v.sub?` + ${v.sub} thay`:""}`).join(" · ")}</td></tr>`).join("")}
 </tbody></table></div>`}
function payTSV(){const[y,m]=state.payM.split("-").map(Number);return [["STT","Giáo viên","Cơ sở","Buổi dạy chính","Buổi dạy thay","Tổng buổi","Chi tiết theo lớp"].join("\t")].concat(payRows().map((r,i)=>[i+1,r.g,r.site,r.c.main,r.c.sub,r.c.main+r.c.sub,Object.entries(r.c.byClass).map(([k,v])=>`${k}: ${v.main}${v.sub?` + ${v.sub} thay`:""}`).join("; ")].join("\t"))).join("\n")}
function bindPay(){const g=id=>document.getElementById(id);
 g("pm").onchange=e=>{state.payM=e.target.value;render()};
 g("wf").onchange=e=>{CONG_WIN.from=+e.target.value||1;render()};g("wt").onchange=e=>{CONG_WIN.to=+e.target.value||5;render()};
 g("wx").onchange=e=>{CONG_WIN.extra[state.payM]=e.target.checked;render()};
 g("cp").onclick=async()=>{try{await navigator.clipboard.writeText(payTSV());g("cp").textContent="Đã sao chép ✓ – dán vào Google Sheet"}catch(e){g("cp").textContent="Trình duyệt chặn sao chép"}};
 g("xs").onclick=()=>{const[y,m]=state.payM.split("-");g("xsmsg").innerHTML=`<div class="note">Trên web thật, nút này tạo trang tính <b>"Chấm công T${m}/${y}"</b> trong Google Sheet dữ liệu (mỗi GV 1 dòng như bảng dưới, kèm 1 trang chi tiết từng buổi). Bản xem trước chưa nối Sheet nên Thầy dùng nút "Sao chép bảng" rồi dán vào Sheet để xem thử.</div>`}}
// ===== Phản hồi của TG =====
function renderFb(){return `<div class="paywrap"><h3 class="ttl">Phản hồi từ trợ giảng</h3>${FEEDBACK.length?FEEDBACK.map((f,i)=>`<div class="fb ${f.done?"done":""}"><div class="fbh"><span class="ftag ${f.type==="stop"?"stop":"gv"}">${f.type==="stop"?"Lớp ngừng vận hành":"Phản hồi về giáo viên"}</span><b>${f.code}</b>${f.gv?` · GV ${f.gv}`:""} · gửi bởi TG ${f.tg} · ${f.at}</div><div class="fbb">${f.text.replace(/</g,"&lt;")}</div>${f.type==="stop"&&f.from?`<div class="muted">Ngừng từ ngày ${f.from}</div>`:""}<div class="fba">${f.done?`<span class="okc">Đã xử lý</span>`:`<button data-i="${i}" class="pbtn dk fdone">Đánh dấu đã xử lý</button>`}${f.type==="stop"&&!f.done?`<button data-i="${i}" class="pbtn fstop">Dừng lớp từ ngày này</button>`:""}</div></div>`).join(""):`<div class="empty"><b>Chưa có phản hồi nào</b><p>Khi trợ giảng gửi phản hồi về giáo viên hoặc báo lớp ngừng vận hành, phản hồi sẽ hiện ở đây. Bản xem trước: chọn một trợ giảng trên thanh vàng, vào tab "Gửi phản hồi" để thử.</p></div>`}</div>`}
function bindFb(){document.querySelectorAll(".fdone").forEach(b=>b.onclick=()=>{FEEDBACK[b.dataset.i].done=true;render()});
 document.querySelectorAll(".fstop").forEach(b=>b.onclick=()=>{const f=FEEDBACK[b.dataset.i];const c=CLASSES.find(x=>x[0]===f.code);if(c){const fr=f.fromKey;for(const a of ALL)if(a.c===c)for(const s of a.s)if(key(s.date)>=fr)CLASS_OFF[c[0]+"|"+key(s.date)]="Lớp ngừng vận hành";}f.done=true;rebuild();render()})}
// ===== Trang GV / TG =====
function renderMine2(name,role){state.mineTab=state.mineTab||"lich";
 renderMine(name,role);
 if(role==="gv"&&state.gvInfo){const p=document.querySelector("header .brand p");if(p)p.innerHTML+=` · ${state.gvInfo.site||""}`}
 if(!document.querySelector(".mine .cl")&&!document.querySelector(".mine .row")){const sd=document.querySelector(".mine .side");if(sd)sd.insertAdjacentHTML("beforeend",'<div class="nolop">Thầy/Cô có trong Danh sách GV của Sổ tay nhưng hiện chưa được xếp lớp nào trong lịch HCM. Khi điều tiết xếp lớp hoặc dạy thay, lịch sẽ tự hiện ở đây.</div>')}
 const tabs=document.querySelector("header .tabs");
 tabs.innerHTML=`<button data-t="lich" class="${state.mineTab==="lich"?"on":""}">Lịch của tôi</button>${role==="gv"?`<button data-t="nghi" class="${state.mineTab==="nghi"?"on":""}">Xin nghỉ${myLeaves(name).filter(x=>x.pending).length?` <span class="bdg">${myLeaves(name).filter(x=>x.pending).length}</span>`:""}</button>`:""}<button data-t="${role==="gv"?"cong":"fb"}" class="${state.mineTab===(role==="gv"?"cong":"fb")?"on":""}">${role==="gv"?"Công của tôi":"Gửi phản hồi"}</button><button id="out">Đăng xuất</button>`;
 tabs.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{state.mineTab=b.dataset.t;render()});document.getElementById("out").onclick=()=>go("login");
 if(state.mineTab==="cong")document.querySelector(".mine").outerHTML=renderMyCong(name);
 if(state.mineTab==="nghi"){document.querySelector(".mine").outerHTML=renderLeave(name);bindLeave(name)}
 if(state.mineTab==="fb"){document.querySelector(".mine").outerHTML=renderTgFb(name);bindTgFb(name)}}
function renderMyCong(gv){return `<div class="paywrap"><h3 class="ttl">Công của tôi</h3><p class="muted">Công tháng trước được mở xem từ ngày ${CONG_WIN.from} đến ngày ${CONG_WIN.to} hằng tháng. Ngoài khung này, công được ẩn.</p>
 ${MONTHS.map(([y,m])=>{const open=congOpen(y,m);if(!open)return `<div class="cmon lock"><b>${mlabel(y,m)}</b><span>🔒 ${winPast(y,m)?`Đã hết thời gian xem (mở ${winText(y,m)}). Cần xem lại, Thầy/Cô liên hệ điều tiết.`:`Chưa đến thời gian xem. Mở từ ${winText(y,m)}.`}</span></div>`;
  const c=cong(gv,y,m);return `<div class="cmon"><div class="cmh"><b>${mlabel(y,m)}</b><span class="okc">Đang mở xem</span></div><div class="psum"><div><b>${c.main}</b>buổi dạy chính</div><div><b>${c.sub}</b>buổi dạy thay</div><div><b>${c.main+c.sub}</b>tổng buổi tính công</div>${c.away?`<div><b>${c.away}</b>buổi nghỉ có người thay</div>`:""}</div>
  <table class="tbl"><thead><tr><th>Ngày</th><th>Lớp</th><th>Ca</th><th>Buổi</th><th>Loại</th></tr></thead><tbody>${c.detail.map(({s,t})=>`<tr class="${t==="away"?"awayr":""}"><td>${DN[(s.date.getDay()+6)%7]} ${fmt(s.date)}</td><td>${s.code}</td><td>${s.time}</td><td>Buổi ${s.n} · ${s.lesson}</td><td>${t==="main"?"Dạy chính":t==="sub"?`<span class="subn">Dạy thay cho ${s.subFor}</span>`:`Nghỉ, ${s.gv} dạy thay`}</td></tr>`).join("")}</tbody></table></div>`}).join("")}</div>`}
function renderTgFb(tg){const cls=CLASSES.filter(c=>c[7]===tg);const mine=FEEDBACK.filter(f=>f.tg===tg);
 return `<div class="paywrap"><h3 class="ttl">Gửi phản hồi cho điều tiết</h3><form id="tf" class="tform" onsubmit="return false">
 <label>Loại phản hồi<select id="tt"><option value="gv">Phản hồi về giáo viên</option><option value="stop">Lớp ngừng vận hành</option></select></label>
 <label>Lớp<select id="tc">${cls.map(c=>`<option value="${c[0]}">${c[0]} · GV ${c[6]}</option>`).join("")}</select></label>
 <label id="tdl" style="display:none">Ngừng từ ngày<input type="date" id="td" value="${key(TODAY)}"></label>
 <label class="wide">Nội dung<textarea id="tx" rows="4" placeholder="Ghi rõ sự việc, buổi nào, ngày nào…"></textarea></label>
 <div class="btns wide"><button class="save" id="ts">Gửi phản hồi</button></div><div id="tmsg" class="wide"></div></form>
 ${mine.length?`<h4>Đã gửi (${mine.length})</h4>`+mine.map(f=>`<div class="fb ${f.done?"done":""}"><div class="fbh"><span class="ftag ${f.type==="stop"?"stop":"gv"}">${f.type==="stop"?"Lớp ngừng vận hành":"Về giáo viên"}</span><b>${f.code}</b> · ${f.at} · ${f.done?'<span class="okc">Điều tiết đã xử lý</span>':"Đang chờ xử lý"}</div><div class="fbb">${f.text.replace(/</g,"&lt;")}</div></div>`).join(""):""}</div>`}
function bindTgFb(tg){const g=id=>document.getElementById(id);g("tt").onchange=()=>g("tdl").style.display=g("tt").value==="stop"?"":"none";
 g("ts").onclick=()=>{const tx=g("tx").value.trim();if(!tx){g("tmsg").innerHTML='<span class="noc">Thầy/Cô ghi nội dung giúp em.</span>';return}
  const c=CLASSES.find(x=>x[0]===g("tc").value);const now=new Date();const td=g("td").value;
  FEEDBACK.unshift({type:g("tt").value,code:c[0],gv:c[6],tg,text:tx,at:`${fmt(TODAY)} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`,from:td.split("-").reverse().join("/"),fromKey:td});render();}}
// ===== Đăng nhập 3 vai trò =====
function renderLogin2(){state.lr=state.lr||"gv";const r=state.lr;
 document.getElementById("app").innerHTML=`<div class="login"><div class="lbox"><img class="lfull" src="img/logo-full.webp" alt="CTI HSK Việt Nam"><h2>Lịch giảng dạy</h2><p>${r==="admin"?"Đăng nhập tài khoản điều tiết":"Đăng nhập để xem lịch của Thầy/Cô"}</p>
 <div class="role"><button data-lr="gv" class="${r==="gv"?"on":""}">Giáo viên</button><button data-lr="tg" class="${r==="tg"?"on":""}">Trợ giảng</button><button data-lr="admin" class="${r==="admin"?"on":""}">Điều tiết</button></div>
 ${r==="admin"?`<label>Tài khoản<input id="l1" placeholder="Tài khoản điều tiết"></label><label>Mật khẩu<input id="l2" type="password" placeholder="Mật khẩu"></label>`:
 `<label>Họ và tên<input id="l1" list="lnames" autocomplete="off" placeholder="${r==="gv"?"Gõ để tìm, vd: Khưu Minh Tiến":"Gõ để tìm, vd: LoanNHM"}"><datalist id="lnames">${(r==="gv"?[...new Set(ROSTER.map(x=>x[0]).concat(DEMO_GV))]:[...new Set(CLASSES.map(c=>c[7]))]).sort((a,b)=>a.localeCompare(b,"vi")).map(n=>`<option value="${n}">`).join("")}</datalist></label>${r==="gv"?`<label>Email đã đăng ký với trung tâm<input id="l2" type="email" placeholder="vd: tengiaovien@gmail.com"></label>`:""}`}
 <button class="go">${r==="admin"?"Vào lịch tổng":"Xem lịch của tôi"}</button><small id="lerr" class="noc"></small>
 ${r==="gv"?`<small>Họ tên và email được đối chiếu với trang <b>Danh sách GV</b> của Sổ tay giáo viên (${ROSTER.length} người). Bản xem trước chỉ giữ mã băm của email, không lưu email thật. GV mẫu Nguyễn Văn A vào bằng email bất kỳ.</small>`:""}</div></div>`;
 document.querySelectorAll("[data-lr]").forEach(b=>b.onclick=()=>{state.lr=b.dataset.lr;renderLogin2()});
 document.querySelector(".go").onclick=()=>{const v1=document.getElementById("l1").value.trim(),e2=document.getElementById("l2"),err=document.getElementById("lerr");
  if(r==="admin"){if(!v1||!e2.value){err.textContent="Nhập tài khoản và mật khẩu.";return}return go("admin")}
  if(r==="tg"){const names=[...new Set(CLASSES.map(c=>c[7]))];if(!names.includes(v1)){err.textContent="Không tìm thấy tên này, Thầy/Cô chọn lại trong danh sách giúp em.";return}state.gvInfo=null;return go(r,v1)}
  const em=e2.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){err.textContent="Email chưa đúng, Thầy/Cô kiểm tra lại giúp em.";return}
  if(DEMO_GV.some(n=>nk(n)===nk(v1))){state.gvInfo={code:"HSK000",site:"GV mẫu"};return go("gv",DEMO_GV[0])}
  const rows=ROSTER.filter(x=>nk(x[0])===nk(v1));if(!rows.length){err.textContent="Tên này chưa có trong Danh sách GV của Sổ tay. Thầy/Cô kiểm tra lại họ tên, hoặc báo Phòng Đào tạo bổ sung.";return}
  rhash(v1,em).then(h=>{const row=rows.find(x=>x[3]===h);if(!row){err.textContent="Email không khớp với email đã đăng ký trong Danh sách GV. Thầy/Cô dùng email đã đăng nhập Sổ tay giáo viên.";return}
   state.gvInfo={code:row[1],site:row[2]};const cn=[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)))].find(n=>nk(n)===nk(row[0]));go("gv",cn||row[0])})}}
const DEMO_GV=["Nguyễn Văn A"];
const nk=s=>s.normalize("NFD").toLowerCase().replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim().replace(/\s+/g," ");
async function rhash(n,e){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("cti-lgd|"+nk(n)+"|"+e.trim().toLowerCase()));return [...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,"0")).join("")}


// ===== GV xin nghỉ =====
function pendingLeaves(){return Object.keys(LEAVE).map(k=>findS(k)).filter(s=>s&&s.leave&&s.date>=TODAY).sort((a,b)=>a.date-b.date)}
function myLeaves(gv){return Object.entries(LEAVE).filter(([k,v])=>v.gv===gv).map(([k,v])=>{const s=findS(k);return {k,v,s,pending:!!(s&&s.leave)}}).filter(x=>x.s).sort((a,b)=>a.s.date-b.s.date)}
function renderLeave(gv){const end=new Date(TODAY);end.setDate(end.getDate()+45);
 const up=[];for(const a of ALL)for(const s of a.s){if(s.date<TODAY||s.date>end||s.off||s.gv!==gv)continue;const k=s.code+"|"+key(s.date);if(LEAVE[k])continue;up.push(s)}
 up.sort((a,b)=>a.date-b.date||parseInt(a.time)-parseInt(b.time));const L=myLeaves(gv);
 return `<div class="paywrap"><h3 class="ttl">Xin nghỉ</h3><p class="muted">Chọn buổi Thầy/Cô cần nghỉ và ghi lý do. Điều tiết sẽ thấy ô buổi đó chuyển đỏ trên lịch tổng và xếp giáo viên dạy thay. Khi đã có người thay, trạng thái bên dưới tự cập nhật.</p>
 <form class="tgf" onsubmit="return false"><label class="wide">Buổi xin nghỉ<select id="lvs">${up.length?up.map(s=>`<option value="${s.code}|${key(s.date)}">${DN[(s.date.getDay()+6)%7]} ${fmt(s.date)} · ${s.time} · ${s.code} · Buổi ${s.n}/${s.total}</option>`).join(""):'<option value="">Không có buổi nào trong 45 ngày tới</option>'}</select></label>
 <label class="wide">Lý do<textarea id="lvr" rows="3" placeholder="vd: Việc gia đình, đi khám sức khoẻ…"></textarea></label>
 <div class="btns wide"><button class="save" id="lvb">Gửi đơn xin nghỉ</button></div><div id="lvm" class="wide"></div></form>
 ${L.length?`<h4>Đơn đã gửi (${L.length})</h4>`+L.map(x=>`<div class="fb ${x.pending?"":"done"}"><div class="fbh"><span class="ftag ${x.pending?"stop":"gv"}">${x.pending?"Chờ xếp dạy thay":x.s.off?"Lớp nghỉ buổi này":"Đã có GV dạy thay"}</span><b>${x.s.code}</b> · ${DN[(x.s.date.getDay()+6)%7]} ${fmt(x.s.date)} · ${x.s.time} · gửi ${x.v.at}${!x.pending&&x.s.subFor?` · <span class="okc">${x.s.gv} dạy thay</span>`:""}${x.pending?` <button class="lvx" data-k="${x.k}">Huỷ đơn</button>`:""}</div><div class="fbb">${x.v.reason.replace(/</g,"&lt;")}</div></div>`).join(""):""}</div>`}
function bindLeave(gv){const g=id=>document.getElementById(id);
 g("lvb").onclick=()=>{const k=g("lvs").value,r=g("lvr").value.trim();if(!k)return;if(!r){g("lvm").innerHTML='<span class="noc">Thầy/Cô ghi lý do giúp em.</span>';return}
  const now=new Date();LEAVE[k]={gv,reason:r,at:`${fmt(TODAY)} ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`};rebuild();render()};
 document.querySelectorAll(".lvx").forEach(b=>b.onclick=()=>{delete LEAVE[b.dataset.k];rebuild();render()})}
// ===== Nhúng vào Sổ tay (bản review tích hợp) =====
if(window.EMBED){const dm=document.getElementById("demo");if(dm)dm.remove();demoBar=function(){};
 const st=document.createElement("style");st.textContent="#out,#aout{display:none!important}"+(EMBED.role==="admin"?".role{display:none!important}":"");document.head.appendChild(st);
 if(EMBED.role==="gv"){const all=[...new Set(CLASSES.map(c=>c[6]).concat(Object.values(SUBS).map(x=>x.gv)).concat(Object.values(LEAVE).map(x=>x.gv)))];
  state.gvInfo=EMBED.info||null;state.role="gv";state.name=all.find(n=>nk(n)===nk(EMBED.name))||EMBED.name;state.mineTab=EMBED.tab||"lich";render()}
 else{state.role="login";state.lr="admin";render()}}
