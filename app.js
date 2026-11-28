/* ===== Helpers ===== */
const $app = document.getElementById("app");
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)){
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "html") el.innerHTML = v; /* only used for our own static SVG icons */
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()){ if (c == null || c === false) continue; el.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return el;
}
/* **bold** markup for our own lesson text, built with text nodes */
function rich(text){
  const frag = document.createDocumentFragment();
  String(text).split(/(\*\*[^*]+\*\*)/).forEach(part => {
    if (part.startsWith("**") && part.endsWith("**")) frag.append(h("b", null, part.slice(2, -2)));
    else if (part) frag.append(document.createTextNode(part));
  });
  return frag;
}
/* links in Max's posts: only https, built as nodes */
function linkify(text){
  const frag = document.createDocumentFragment();
  String(text).split(/(https:\/\/[^\s<>"']+)/).forEach(part => {
    if (/^https:\/\//.test(part)) frag.append(h("a", {href: part, target: "_blank", rel: "noopener"}, part));
    else if (part) frag.append(document.createTextNode(part));
  });
  return frag;
}
const ICON = {
  speak: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 21V11l2-4 2 4v10M16 21V11l2-4 2 4v10M8 21v-7h8v7M8 14l4-3 4 3M3 21h18"/><path d="M11 21v-3a1 1 0 0 1 2 0v3"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M12 6.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 7l9 7 9-7"/><circle cx="12" cy="14.5" r="2.4" fill="currentColor"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M7 4h12v14a2 2 0 0 1-2 2H6"/><path d="M7 4a2 2 0 0 0-2 2v12a2 2 0 1 0 4 0V6a2 2 0 0 0-2-2z"/><path d="M11 9h5M11 13h5"/></svg>'
};
const LOGO = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2585"/><stop offset="1" stop-color="#1A1142"/></linearGradient></defs><rect width="40" height="40" rx="12" fill="url(#lg)" stroke="#F7D774" stroke-opacity=".6"/><path d="M24 9a11 11 0 1 0 8 18 9 9 0 1 1-8-18z" fill="#F7D774"/><path d="M15 12l1.2 3 3 1.2-3 1.2L15 20.4l-1.2-3-3-1.2 3-1.2z" fill="#FFF6D8"/></svg>';

const DAYS_UZ = ["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
const MONTHS_UZ = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentyabr","oktyabr","noyabr","dekabr"];
const pad = n => String(n).padStart(2, "0");
const dkey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDate = ts => { const d = new Date(ts); return `${d.getDate()}-${MONTHS_UZ[d.getMonth()]}, ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const isWeekend = (d = new Date()) => d.getDay() === 0 || d.getDay() === 6;
function norm(s){
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[-–—]/g, " ").replace(/[.,!?;:"]/g, "").replace(/\s+/g, " ").trim();
}
/* ===== Magic: stars, sparkles, XP and ranks ===== */
function skyEl(){
  if (skyEl.el) return skyEl.el;
  const sky = h("div", {class: "sky", "aria-hidden": "true"});
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 46; i++){
    const s = (rnd() * 2 + 1).toFixed(1);
    sky.append(h("i", {style: `left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 100).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(rnd() * 4).toFixed(1)}s`}));
  }
  for (let i = 0; i < 7; i++) sky.append(h("b", {style: `left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 90).toFixed(1)}%;animation-delay:${(rnd() * 5).toFixed(1)}s;font-size:${(rnd() * 8 + 9).toFixed(0)}px`}, "✦"));
  return (skyEl.el = sky);
}
function burst(x, y, n){
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const chars = ["✦", "✧", "★", "✨"];
  for (let i = 0; i < n; i++){
    const ang = Math.PI * 2 * i / n + Math.random() * .5, dist = 60 + Math.random() * 70;
    const sp = h("span", {class: "spark", style: `left:${x}px;top:${y}px;--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist}px;font-size:${12 + Math.random() * 12}px`}, chars[i % chars.length]);
    document.body.append(sp); setTimeout(() => sp.remove(), 1200);
  }
}
function magic(n = 16){ burst(innerWidth / 2, innerHeight * .45, n); }
function sparkleAt(e){ if (e && e.clientX) burst(e.clientX, e.clientY, 10); }
function xp(){
  const lessons = Object.keys(P.done || {}).length * 10;
  const habits = Object.values(P.habits || {}).reduce((s, l) => s + (l ? l.length : 0), 0) * 3;
  const trials = Object.values(P.quiz || {}).reduce((s, q) => s + (q && q.best >= 70 ? 30 : 0), 0);
  return lessons + habits + trials;
}
const RANKS = [[0, "Yangi shogird"], [60, "Sehrgar shogirdi"], [200, "Yosh sehrgar"], [500, "Aqlli sehrgar"], [1000, "Buyuk sehrgar"], [1800, "Akademiya ustasi"]];
function rank(){
  const v = xp(); let i = 0;
  RANKS.forEach((r, k) => { if (v >= r[0]) i = k; });
  const nx = RANKS[i + 1];
  return {name: RANKS[i][1], next: nx ? nx[1] : null, need: nx ? nx[0] : 0};
}
function toast(msg){
  const t = h("div", {class: "toast", role: "status"}, msg);
  document.body.append(t); setTimeout(() => t.remove(), 2200);
}

/* ===== Speech (browser voice) ===== */
function speak(text){
  const clean = String(text).replace(/\s*\([^)]*\)/g, "").replace(/ — /g, ". ");
  try {
    if (!("speechSynthesis" in window)) return toast("Bu qurilmada ovoz yo'q");
    const u = new SpeechSynthesisUtterance(clean); u.lang = "en-US"; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(x => /^en(-|_)(US|GB)/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch { toast("Bu qurilmada ovoz yo'q"); }
}
const sayBtn = text => h("button", {class: "say", "aria-label": "Tinglash: " + text, html: ICON.speak, onclick: e => { e.stopPropagation(); speak(text); }});

/* ===== Progress state ===== */
const LS = "jasmina-english-v1";
const blank = () => ({ done: {}, quiz: {}, habits: {}, active: [], writings: {}, readPosts: [], updatedAt: 0 });
function loadLocal(){ try { const s = JSON.parse(localStorage.getItem(LS)); return s ? Object.assign(blank(), s) : blank(); } catch { return blank(); } }
function saveLocal(){ try { localStorage.setItem(LS, JSON.stringify(P)); } catch {} }
let P = loadLocal();

function merge(a, b){
  const out = blank();
  out.done = Object.assign({}, b.done, a.done);
  for (const k of Object.keys(b.done || {})) if (a.done && a.done[k] && b.done[k] < a.done[k]) out.done[k] = b.done[k];
  const qk = new Set([...Object.keys(a.quiz || {}), ...Object.keys(b.quiz || {})]);
  for (const k of qk){ const x = (a.quiz || {})[k], y = (b.quiz || {})[k];
    if (!x || !y){ out.quiz[k] = x || y; continue; }
    const latest = (x.date || "") >= (y.date || "") ? x : y;
    out.quiz[k] = Object.assign({}, latest, {best: Math.max(x.best || 0, y.best || 0)});
  }
  const hk = new Set([...Object.keys(a.habits || {}), ...Object.keys(b.habits || {})]);
  for (const k of hk) out.habits[k] = [...new Set([...((a.habits || {})[k] || []), ...((b.habits || {})[k] || [])])];
  out.active = [...new Set([...(a.active || []), ...(b.active || [])])].sort().slice(-120);
  out.writings = Object.assign({}, b.writings, a.writings);
  out.readPosts = [...new Set([...(a.readPosts || []), ...(b.readPosts || [])])].slice(-300);
  out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
  return out;
}

/* ===== Cloud (Firebase: Firestore + Auth) ===== */
const FB_VER = "10.12.2";
const S = { cloud: false, isOwner: false, email: "", sync: "loading", posts: [], postsLoaded: false, others: [], tab: "home", view: null, install: null };
const API = {}; /* filled in boot(): addPost, delPost, pinPost, saveProgress, signInMax, signOut */
let saveTimer = null, saving = false, savePending = false;
function persist(){
  P.updatedAt = Date.now(); saveLocal();
  if (!S.cloud || S.isOwner) return; /* Max's own clicks never overwrite Jasmina's progress */
  clearTimeout(saveTimer); saveTimer = setTimeout(flush, 900);
}
async function flush(){
  if (saving){ savePending = true; return; }
  saving = true;
  try { await API.saveProgress(JSON.parse(JSON.stringify(P))); if (S.sync !== "on"){ S.sync = "on"; paintSync(); } }
  catch { S.sync = "local"; paintSync(); }
  saving = false;
  if (savePending){ savePending = false; flush(); }
}
function markActive(){ const t = dkey(); if (!P.active.includes(t)){ P.active.push(t); P.active = P.active.slice(-120); } }

const cfgReady = () => window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey && !/PASTE|YOUR/i.test(window.FIREBASE_CONFIG.apiKey);
async function boot(){
  if (!cfgReady()){
    S.sync = "local";
    try { const r = await fetch("posts.json", {cache: "no-cache"}); const j = await r.json(); S.posts = Array.isArray(j) ? j : []; S.postsLoaded = true; }
    catch { S.postsLoaded = true; }
    render(); return;
  }
  let A, F, Au;
  try {
    [A, F, Au] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-firestore.js`),
      import(`https://www.gstatic.com/firebasejs/${FB_VER}/firebase-auth.js`)
    ]);
  } catch { S.sync = "local"; S.postsLoaded = "slow"; render(); return; }
  const app = A.initializeApp(window.FIREBASE_CONFIG);
  const db = F.getFirestore(app), auth = Au.getAuth(app);
  const progRef = F.doc(db, "progress", "jasmina");
  API.saveProgress = data => F.setDoc(progRef, data);
  API.addPost = data => F.addDoc(F.collection(db, "posts"), data);
  API.delPost = id => F.deleteDoc(F.doc(db, "posts", id));
  API.pinPost = (id, v) => F.updateDoc(F.doc(db, "posts", id), {pinned: v});
  API.signInMax = () => Au.signInWithPopup(auth, new Au.GoogleAuthProvider());
  API.signOut = () => Au.signOut(auth).then(() => Au.signInAnonymously(auth));

  /* posts: readable by everyone */
  const postTimer = setTimeout(() => { if (!S.postsLoaded){ S.postsLoaded = "slow"; render(); } }, 10000);
  F.onSnapshot(F.query(F.collection(db, "posts"), F.orderBy("createdAt", "desc"), F.limit(200)), snap => {
    clearTimeout(postTimer);
    S.posts = snap.docs.map(d => Object.assign({id: d.id}, d.data()));
    S.postsLoaded = true; render();
  }, () => { clearTimeout(postTimer); S.postsLoaded = "slow"; render(); });

  let unsubProg = null;
  Au.onAuthStateChanged(auth, user => {
    if (!user){ Au.signInAnonymously(auth).catch(() => { S.sync = "local"; paintSync(); }); return; }
    S.cloud = true;
    S.isOwner = !user.isAnonymous;
    S.email = user.email || "";
    if (unsubProg) unsubProg();
    let first = true;
    unsubProg = F.onSnapshot(progRef, snap => {
      if (snap.metadata.hasPendingWrites) return;
      const remote = snap.exists() ? Object.assign(blank(), snap.data()) : null;
      if (S.isOwner){ S.others = remote ? [Object.assign({id: "jasmina"}, remote)] : []; S.sync = "on"; render(); return; }
      if (remote){
        const before = JSON.stringify(P);
        P = merge(P, remote); saveLocal();
        if (first && JSON.stringify(P) !== JSON.stringify(remote)) persist();
        if (JSON.stringify(P) !== before) render();
      } else if (first && (Object.keys(P.done).length || P.active.length)) persist();
      if (first){ first = false; S.sync = "on"; paintSync(); }
    }, () => { S.sync = "local"; paintSync(); });
    render();
  });
}

/* install prompt (Android Chrome) */
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); S.install = e; if (S.tab === "home" && !S.view) render(); });
window.addEventListener("appinstalled", () => { S.install = null; toast("Ilova o'rnatildi!"); render(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

/* ===== Course helpers ===== */
const contentWeeks = WEEKS.filter(w => w.c);
const key = (w, d) => `${w}-${d}`;
function nextLesson(){
  for (const w of contentWeeks) for (let d = 1; d <= w.c.days.length; d++) if (!P.done[key(w.n, d)]) return {w: w.n, d};
  return null;
}
const weekDone = n => { const w = WEEKS[n - 1]; return w.c ? w.c.days.filter((_, i) => P.done[key(n, i + 1)]).length : 0; };
function streak(){
  const set = new Set(P.active); let n = 0; const d = new Date();
  if (!set.has(dkey(d))) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 400; i++){
    if (set.has(dkey(d))) n++;
    else if (!isWeekend(d)) break;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
function quizDue(){
  /* first content week whose lessons are all done and quiz not passed yet, else the current week */
  for (const w of contentWeeks){ const q = P.quiz[w.n]; if (weekDone(w.n) === w.c.days.length && !(q && q.best >= 70)) return w.n; }
  const nl = nextLesson(); return nl ? nl.w : contentWeeks[contentWeeks.length - 1].n;
}

/* ===== Render ===== */
function go(tab, view = null){ S.tab = tab; S.view = view; render(); window.scrollTo(0, 0); }
function paintSync(){ const el = document.getElementById("sync"); if (el) el.replaceWith(syncEl()); }
function syncEl(){
  const txt = S.sync === "on" ? "Saqlanmoqda" : S.sync === "local" ? "Shu qurilmada" : "Ulanmoqda…";
  const title = S.sync === "local" ? "Natijalar hozircha faqat shu telefonda saqlanadi." : "";
  return h("span", {id: "sync", class: "sync " + S.sync, title}, h("i"), txt);
}
function render(){
  $app.replaceChildren();
  const unread = S.posts.filter(p => !P.readPosts.includes(p.id)).length;
  const now = new Date();
  const top = h("header", {class: "top"},
    h("span", {html: LOGO}),
    h("div", {class: "t"}, h("b", null, "Sehrli Akademiya"), h("span", null, `${DAYS_UZ[now.getDay()]}, ${now.getDate()}-${MONTHS_UZ[now.getMonth()]}`)),
    h("span", {class: "spacer"}), h("span", {class: "xp", title: "Sehr yulduzlari: darslar, vazifalar va sinovlar uchun"}, "✦ " + xp()));
  let main;
  if (S.view) main = renderView(S.view);
  else main = ({home: renderHome, lessons: renderLessons, posts: renderPosts, info: renderInfo})[S.tab]();
  const tabs = [["home","Akademiya",ICON.home],["lessons","Sehrlar",ICON.book],["posts","Maktublar",ICON.mail],["info","Kutubxona",ICON.info]];
  const nav = h("nav", {class: "tabs", "aria-label": "Bo'limlar"}, h("div", {class: "in"}, tabs.map(([id, label, ic]) =>
    h("button", {"aria-current": S.tab === id ? "page" : null, onclick: () => go(id)},
      h("span", {html: ic}), label, id === "posts" && unread ? h("span", {class: "dot"}, unread) : null))));
  $app.append(skyEl(), h("div", {class: "wrap"}, top, main), nav);
}

/* ----- Home ----- */
function renderHome(){
  const out = h("div", {class: "stack"});
  const st = streak(), nl = nextLesson(), today = dkey();
  const doneToday = Object.entries(P.done).filter(([, d]) => d === today).map(([k]) => k);
  out.append(h("div", {class: "card banner"}, h("div", {html: ILL.registan}),
    h("div", {class: "cap"}, h("div", {class: "row"}, h("h1", null, "Xush kelibsiz, Jasmina!"), h("span", {class: "spacer"}),
      h("span", {class: "chip streak", title: "Ketma-ket kunlar (dam olish kunlari hisobga olinmaydi)"}, `🔥 ${st} kun`)),
      h("div", {class: "row"}, h("span", {class: "rank"}, "🎓 " + rank().name), rank().next ? h("span", {class: "small muted"}, `Keyingi unvon: ${rank().next} (${rank().need} ✦)`) : null),
      h("p", {class: "muted small"}, st >= 3 ? "Zo'r ketyapsiz, aqlli sehrgar! Bugun yana bitta yangi sehr." : "Akademiyaning eng aqlli talabasi. Har kuni bitta sehr, va 9 oyda B1!"))));

  const HAT = ["Men ko'p talabalarni ko'rganman, lekin sendek aqllisini kam ko'rganman!", "Bugun bitta sehr o'rgansang, ertaga ikki barobar kuchli bo'lasan.", "Haqiqiy sehrgar xato qilishdan qo'rqmaydi. Baland ovozda gapir!", "Har bir yangi so'z sehrli tayoqchangga yana bir uchqun qo'shadi.", "Dam olish kuni qo'riqchi seni kutadi. Tayyorlan, sen uni yengasan!", "Kichik qadamlar bilan eng baland minoraga ham chiqiladi.", "Max seni juda yaxshi ko'radi va sen bilan faxrlanadi!"];
  out.append(h("div", {class: "card hero art-row"}, h("span", {html: ILL.hat}), h("div", {class: "grow"}, h("span", {class: "eyebrow"}, "Sehrli qalpoq gapiradi"), h("p", null, HAT[(new Date().getDate()) % HAT.length]))));

  if (S.install) out.append(h("div", {class: "card row"}, h("div", {style: "flex:1;min-width:0"}, h("b", null, "Ilovani telefonga o'rnating"), h("div", {class: "muted small"}, "Bosh ekrandan bir bosishda ochiladi")),
    h("button", {class: "btn", onclick: async () => { const e = S.install; S.install = null; e.prompt(); try { await e.userChoice; } catch {} render(); }}, "O'rnatish")));

  if (isWeekend()){
    const qn = quizDue(), q = P.quiz[qn];
    out.append(h("div", {class: "card weekend art-row"}, h("span", {html: q && q.best >= 70 ? ILL.sword : guard(qn).ill()}), h("div", {class: "grow"},
      h("span", {class: "eyebrow"}, "Dam olish kuni · sehrgarlik sinovi"),
      h("h2", null, `${qn}-hafta sinovi: ${guard(qn).name}`),
      h("p", null, q ? `Oxirgi natija: ${q.last}%. Eng yaxshisi: ${q.best}%. Yana urinib ko'ring!` : "Qo'riqchini yengish uchun 70% va undan ko'p to'g'ri javob bering. Sehrlaringiz tayyor!"),
      h("div", null, h("button", {class: "btn", onclick: () => go("lessons", {type: "quiz", w: qn})}, "Sinovni boshlash ✦")))));
  }

  if (nl){
    const w = WEEKS[nl.w - 1], day = w.c.days[nl.d - 1];
    const already = doneToday.length > 0;
    out.append(h("div", {class: "card hero stack"}, h("div", {class: "art-row"}, h("div", {class: "grow"},
      h("span", {class: "eyebrow"}, already ? "Bugungi sehr o'rganildi ✦ xohlasangiz keyingisi" : `Bugungi sehr · ${nl.w}-hafta, ${nl.d}-kun`),
      h("h2", null, day.title),
      h("p", {class: "muted small"}, `${w.grammar} · ${w.vocab}`)), h("span", {html: weekIll(nl.w)})),
      h("div", {class: "bar", "aria-hidden": "true"}, h("i", {style: `width:${(weekDone(nl.w) / w.c.days.length) * 100}%`})),
      h("div", null, h("button", {class: "btn onhero", onclick: () => go("lessons", {type: "day", w: nl.w, d: nl.d})}, already ? "Keyingi sehrni ochish" : "Sehrni boshlash ✦"))));
  } else {
    out.append(h("div", {class: "card hero stack"}, h("span", {html: ILL.cheer}), h("h2", null, "Barcha tayyor sehrlar o'rganildi!"),
      h("p", null, "Ajoyib natija. Yangi haftalar tez orada qo'shiladi. Hozircha so'zlarni takrorlang va testlarni qayta topshiring.")));
  }

  if (!isWeekend()){
    const qn = quizDue();
    if (weekDone(qn) === (WEEKS[qn - 1].c || {days: []}).days.length && !(P.quiz[qn] && P.quiz[qn].best >= 70)){
      out.append(h("div", {class: "card row"}, h("div", {class: "stack", style: "gap:2px;flex:1;min-width:0"},
        h("b", null, `${qn}-hafta sinovi tayyor`), h("span", {class: "muted small"}, "Odatda dam olish kuni topshiriladi, lekin hozir ham bo'ladi.")),
        h("button", {class: "btn alt", onclick: () => go("lessons", {type: "quiz", w: qn})}, "Boshlash")));
    }
  }

  /* daily habits */
  const todays = P.habits[today] || [];
  const lessonDone = doneToday.length > 0;
  const doneCount = HABITS.filter(x => x.auto ? lessonDone : todays.includes(x.id)).length;
  const card = h("div", {class: "card"}, h("div", {class: "row", style: "margin-bottom:6px"}, h("h2", null, "Kundalik sehrli vazifalar"), h("span", {class: "spacer"}),
    h("span", {class: "chip" + (doneCount === HABITS.length ? " ok" : "")}, `${doneCount} / ${HABITS.length}`)));
  HABITS.forEach(x => {
    const checked = x.auto ? lessonDone : todays.includes(x.id);
    const input = h("input", {type: "checkbox", id: "habit-" + x.id, checked, disabled: x.auto});
    input.checked = checked;
    if (!x.auto) input.addEventListener("change", () => {
      const list = new Set(P.habits[today] || []); input.checked ? list.add(x.id) : list.delete(x.id);
      P.habits[today] = [...list]; markActive(); persist(); if (input.checked) magic(8); render();
    });
    card.append(h("label", {class: "check" + (checked ? " done" : ""), for: "habit-" + x.id}, input, h("span", {class: "box"}),
      h("span", {class: "lbl"}, x.label, x.auto ? h("span", {class: "muted small"}, " (dars tugaganda belgilanadi)") : null)));
  });
  out.append(card);

  out.append(h("button", {class: "card row", style: "text-align:left;width:100%", onclick: () => go("lessons", {type: "cards"})},
    h("div", {style: "flex:1;min-width:0"}, h("b", null, "🧹 Supurgi poygasi"), h("div", {class: "muted small"}, "So'z kartalari bilan 5 daqiqalik tezkor uchish")),
    h("span", {class: "chip lvl"}, "Uchish")));

  /* latest post */
  const latest = S.posts.find(p => p.pinned) || S.posts[0];
  if (latest){
    out.append(h("div", {class: "card stack", style: "gap:6px"}, h("span", {class: "eyebrow"}, latest.pinned ? "🦉 Max'dan · muhim maktub" : "🦉 Max'dan boyqush maktubi"),
      h("h3", null, latest.title || "Xabar"), h("p", {class: "muted", style: "display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden"}, latest.body || ""),
      h("div", null, h("button", {class: "btn ghost", onclick: () => go("posts")}, "Maktublarni o'qish →"))));
  }

  /* overall progress */
  const total = 36 * 5, doneN = Object.keys(P.done).length;
  const curW = nl ? nl.w : contentWeeks.length;
  const lvl = curW <= 12 ? "A1" : curW <= 24 ? "A2" : "B1";
  out.append(h("div", {class: "card stack", style: "gap:8px"},
    h("div", {class: "row"}, h("h2", null, "Sehrgarlik yo'li: A1 → B1"), h("span", {class: "spacer"}), h("span", {class: "chip lvl"}, `Hozir: ${lvl}`)),
    h("div", {class: "bar"}, h("i", {style: `width:${Math.max(1.5, doneN / total * 100)}%`})),
    h("p", {class: "muted small"}, `${doneN} / ${total} dars · ${curW}-hafta / 36`)));

  if (S.isOwner) out.append(renderOwnerPanel());
  return out;
}

function renderOwnerPanel(){
  const box = h("div", {class: "card stack"}, h("span", {class: "eyebrow"}, "Faqat Max ko'radi"), h("h2", null, "Jasminaning natijalari"));
  if (!S.others.length){
    box.append(h("p", {class: "muted small"}, "Jasmina hali dars boshlamagan. Unga sayt havolasini yuboring: u darsni boshlashi bilan natijalari shu yerda ko'rinadi."));
    return box;
  }
  const ids = S.others.map(o => o.id);
  const list = h("div", {class: "stack"});
  box.append(list);
  const paint = names => {
    list.replaceChildren();
    S.others.forEach(o => {
      const last = (o.active || []).slice().sort().pop();
      const quizzes = Object.entries(o.quiz || {}).map(([w, q]) => `${w}-hafta: ${q.best}%`).join(" · ");
      const writ = Object.entries(o.writings || {}).filter(([, t]) => t && t.trim()).slice(-2);
      list.append(h("div", {class: "stack", style: "gap:4px"},
        h("b", null, (names[o.id] && names[o.id].name) || "Jasmina"),
        h("span", {class: "small"}, `${Object.keys(o.done || {}).length} ta dars bajarilgan · oxirgi faollik: ${last || "—"}`),
        quizzes ? h("span", {class: "small muted"}, "Testlar: " + quizzes) : null,
        ...writ.map(([k, t]) => h("div", {class: "note small"}, h("b", null, `${k.replace("-", "-hafta, ")}-kun yozuvi: `), t))));
    });
  };
  paint({});
  return box;
}

/* ----- Lessons list ----- */
function renderLessons(){
  const out = h("div", {class: "stack"}, h("h1", null, "Sehr kitobi"),
    h("p", {class: "muted"}, "36 haftalik yo'l: har hafta 5 ta dars (dushanba–juma) va dam olish kuni sinov."));
  const nl = nextLesson();
  ["A1","A2","B1"].forEach(L => {
    out.append(h("div", {class: "lvlhead"}, h("h2", null, L), h("span", {class: "muted small"}, L === "A1" ? "1–12-haftalar · boshlang'ich" : L === "A2" ? "13–24-haftalar · elementar" : "25–36-haftalar · o'rta")));
    WEEKS.filter(w => w.lvl === L).forEach(w => {
      const open = !!w.c, dn = weekDone(w.n), q = P.quiz[w.n];
      out.append(h("button", {class: "week" + (open ? " open" : "") + (nl && nl.w === w.n ? " cur" : ""), onclick: () => go("lessons", {type: "week", w: w.n})},
        h("span", {class: "num"}, w.n),
        h("span", {class: "meta"}, h("b", null, open ? w.c.title : w.grammar), h("span", null, open ? w.grammar : w.vocab)),
        h("span", {class: "side"}, open ? h("span", {class: "pips", "aria-label": `${dn} / 5 dars`}, [1,2,3,4,5].map(i => h("i", {class: i <= dn ? "on" : ""}))) : h("span", {class: "muted small"}, "tez orada"),
          q ? h("span", {class: "chip" + (q.best >= 70 ? " ok" : ""), style: "font-size:.72rem;padding:2px 8px"}, `${q.best}%`) : null)));
    });
  });
  return out;
}

/* ----- Sub views ----- */
function backBtn(label, fn){ return h("button", {class: "btn ghost back", onclick: fn}, "← " + label); }
function renderView(v){
  if (v.type === "week") return renderWeek(v.w);
  if (v.type === "day") return renderDay(v.w, v.d);
  if (v.type === "quiz") return renderQuiz(v.w);
  if (v.type === "cards") return renderCards();
  return h("div");
}
function renderWeek(n){
  const w = WEEKS[n - 1];
  const out = h("div", {class: "stack"}, h("div", null, backBtn("Sehr kitobi", () => go("lessons"))),
    h("div", {class: "art-row"}, h("div", {class: "grow"}, h("span", {class: "eyebrow"}, `${w.lvl} · ${n}-hafta`), h("h1", null, w.c ? w.c.title : w.grammar)), h("span", {html: weekIll(n)})),
    h("div", {class: "card stack", style: "gap:6px"},
      h("div", null, h("span", {class: "muted small"}, "Grammatika: "), h("b", null, w.grammar)),
      h("div", null, h("span", {class: "muted small"}, "Lug'at: "), h("b", null, w.vocab)),
      h("div", null, h("span", {class: "muted small"}, "Hafta oxirida: "), h("b", null, w.cando))));
  if (!w.c){
    out.append(h("div", {class: "card empty"}, h("p", null, "Bu haftaning darslari hali tayyor emas. Oldingi haftalarni tugatguningizcha qo'shiladi.")));
    return out;
  }
  w.c.days.forEach((d, i) => {
    const done = P.done[key(n, i + 1)];
    out.append(h("button", {class: "day" + (done ? " done" : ""), onclick: () => go("lessons", {type: "day", w: n, d: i + 1})},
      h("span", {class: "n"}, done ? "✓" : i + 1), h("span", null, h("b", null, d.title), h("div", {class: "muted small"}, DAYS_UZ[(i + 1) % 7])), h("span", {class: "muted"}, "›")));
  });
  const q = P.quiz[n];
  out.append(h("div", {class: "card weekend row"}, h("div", {style: "flex:1;min-width:0"}, h("b", null, n === 4 ? "1-oy katta sinovi (shanba / yakshanba)" : "Hafta sinovi (shanba / yakshanba)"),
    h("div", {class: "small muted"}, q ? `Eng yaxshi natija: ${q.best}%` : `${w.c.quiz.length} ta savol · maqsad 70%`)),
    h("button", {class: "btn", onclick: () => go("lessons", {type: "quiz", w: n})}, q ? "Qayta" : "Boshlash")));
  return out;
}

function renderDay(n, d){
  const w = WEEKS[n - 1], day = w.c.days[d - 1], k = key(n, d);
  const out = h("div", {class: "stack"}, h("div", null, backBtn(`${n}-hafta`, () => go("lessons", {type: "week", w: n}))),
    h("div", {class: "art-row"}, h("div", {class: "grow"}, h("span", {class: "eyebrow"}, `${n}-hafta · ${d}-kun`), h("h1", null, day.title)), h("span", {html: weekIll(n)})));
  day.blocks.forEach((b, bi) => out.append(renderBlock(b, `${k}-${bi}`)));
  const done = P.done[k];
  const nextD = d < w.c.days.length ? {w: n, d: d + 1} : null;
  out.append(h("div", {class: "card stack", style: "margin-top:6px"},
    done ? h("p", {class: "fb ok"}, `✓ Bu dars bajarilgan (${done})`) : h("p", {class: "muted small"}, "Hamma mashqlarni bajarib bo'lgach, darsni tugating."),
    done ? null : h("button", {class: "btn wide", onclick: () => { P.done[k] = dkey(); markActive(); persist(); toast("Barakalla! Yangi sehr o'rganildi ✦ +10"); magic(); go("lessons", nextD ? {type: "week", w: n} : {type: "quiz", w: n}); }}, "Sehrni o'rgandim ✦"),
    done && nextD ? h("button", {class: "btn alt wide", onclick: () => go("lessons", {type: "day", w: n, d: d + 1})}, "Keyingi dars →") : null,
    done && !nextD ? h("button", {class: "btn alt wide", onclick: () => go("lessons", {type: "quiz", w: n})}, "Hafta sinoviga o'tish →") : null));
  return out;
}

function renderBlock(b, bk){
  const box = h("section", {class: "block"});
  if (b.title) box.append(h("h3", null, b.title));
  switch (b.t){
    case "p": box.append(h("p", {class: "prose"}, rich(b.text))); break;
    case "note": box.append(h("div", {class: "note"}, rich(b.text))); break;
    case "vocab": box.append(h("div", {class: "vocab"}, b.items.map(([en, pr, uz]) =>
      h("div", {class: "vrow"}, sayBtn(en), h("span", {class: "en"}, en, h("small", null, pr)), h("span", {class: "uz"}, uz))))); break;
    case "table": {
      const t = h("table", null, h("thead", null, h("tr", null, b.head.map(x => h("th", null, x)))),
        h("tbody", null, b.rows.map(r => h("tr", null, r.map((c, ci) => h("td", null,
          ci === b.speakCol ? h("span", {class: "spk"}, sayBtn(c), c) : (b.speakCol === -1 && ci > 0 ? h("span", {class: "spk"}, sayBtn(c.replace(/\s*\(.*\)/, "").split(",")[0].split("→")[0]), c) : c)))))));
      box.append(h("div", {class: "tablewrap"}, t)); break;
    }
    case "list": box.append(h("div", {class: "stack", style: "gap:8px"}, b.items.map(x => h("div", {class: "spk"}, b.speak ? sayBtn(x) : null, h("span", null, x))))); break;
    case "alphabet": box.append(h("div", {class: "abc"}, ALPHABET.map(([l, r]) => h("button", {"aria-label": `${l}: ${r}`, onclick: () => speak(l)}, h("b", null, l + l.toLowerCase()), h("span", null, r))))); break;
    case "dialog": {
      box.append(h("div", null, h("button", {class: "btn alt", onclick: () => speak(b.lines.map(l => l[1]).join(" "))}, h("span", {html: ICON.speak, style: "width:18px;height:18px;display:inline-flex"}), "Butun suhbatni tinglash")));
      box.append(h("div", {class: "dialog"}, b.lines.map(([who, txt]) => h("div", {class: "line" + (who === "Jasmina" ? " j" : "")}, sayBtn(txt), h("div", {class: "bub"}, h("span", {class: "who"}, who), txt))))); break;
    }
    case "fill": box.append(fillEx(b.items, b.soft)); break;
    case "mcq": box.append(mcqEx(b.items)); break;
    case "tasks": box.append(h("ul", {class: "plain"}, b.items.map(x => h("li", null, x)))); break;
    case "write": {
      const ta = h("textarea", {class: "inp", id: "w-" + bk, placeholder: b.prompt, "aria-label": b.title});
      ta.value = P.writings[bk] || "";
      let tmr; ta.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => { P.writings[bk] = ta.value.slice(0, 4000); markActive(); persist(); }, 700); });
      const sample = h("div", {class: "note", hidden: true}, h("b", null, "Namuna: "), b.sample);
      box.append(h("p", {class: "muted small"}, b.prompt), ta,
        h("div", {class: "row"}, h("span", {class: "muted small"}, S.cloud ? "Avtomatik saqlanadi. Max o'qiy oladi." : "Avtomatik saqlanadi."), h("span", {class: "spacer"}),
          h("button", {class: "btn ghost", onclick: () => { sample.hidden = !sample.hidden; }}, "Namunani ko'rish")), sample);
      break;
    }
  }
  return box;
}

function fillEx(items, soft){
  const wrap = h("div", {class: "ex card"});
  const rows = items.map((it, i) => {
    const id = "f" + Math.random().toString(36).slice(2, 8);
    const inp = h("input", {class: "inp", id, autocomplete: "off", autocapitalize: "off", spellcheck: "false"});
    const fb = h("div", {class: "fb", "aria-live": "polite"});
    inp.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    wrap.append(h("div", {class: "q"}, h("label", {for: id}, `${i + 1}. ${it.q}`), inp, fb));
    return {it, inp, fb};
  });
  const res = h("span", {class: "small muted"});
  function check(){
    let ok = 0;
    rows.forEach(({it, inp, fb}) => {
      if (!inp.value.trim()){ inp.className = "inp"; fb.textContent = ""; return; }
      const good = it.a.some(a => norm(a) === norm(inp.value));
      if (good) ok++;
      inp.className = "inp " + (good ? "ok" : "bad");
      fb.className = "fb " + (good ? "ok" : "bad");
      fb.textContent = good ? "✓ To'g'ri" : (soft ? "Namunadan farq qiladi. Namuna: " : "To'g'ri javob: ") + it.a[0];
    });
    res.textContent = `${ok} / ${rows.length} to'g'ri`;
    markActive(); persist();
  }
  wrap.append(h("div", {class: "row"}, h("button", {class: "btn", onclick: check}, "Tekshirish"), res));
  return wrap;
}
function mcqEx(items){
  const wrap = h("div", {class: "ex card"});
  items.forEach((it, i) => {
    const fb = h("div", {class: "fb", "aria-live": "polite"});
    const btns = it.o.map((o, oi) => h("button", {class: "opt", onclick: () => {
      btns.forEach((b, bi) => { b.className = "opt" + (bi === it.a ? " ok" : bi === oi ? " bad" : ""); });
      fb.className = "fb " + (oi === it.a ? "ok" : "bad");
      fb.textContent = oi === it.a ? "✓ To'g'ri" : "To'g'ri javob: " + it.o[it.a];
    }}, o));
    wrap.append(h("div", {class: "q"}, h("b", null, `${i + 1}. ${it.q}`), h("div", {class: "opts"}, btns), fb));
  });
  return wrap;
}

/* ----- Weekend quiz ----- */
function renderQuiz(n){
  const w = WEEKS[n - 1], qs = w.c.quiz;
  const out = h("div", {class: "stack"}, h("div", null, backBtn(`${n}-hafta`, () => go("lessons", {type: "week", w: n}))),
    h("div", {class: "art-row"}, h("div", {class: "grow"}, h("span", {class: "eyebrow"}, "Sehrgarlik sinovi"), h("h1", null, n === 4 ? "1-oy katta sinovi" : `${n}-hafta sinovi`),
      h("span", {class: "rank"}, "Qo'riqchi: " + guard(n).name)), h("span", {html: guard(n).ill()})),
    h("p", {class: "muted"}, `Qo'riqchini yengish uchun kamida 70% kerak. ${qs.length} ta savol. Javoblarni belgilang, oxirida \"Natijani ko'rish\" ni bosing.`));
  const answers = qs.map(() => null);
  const els = qs.map((q, i) => {
    const card = h("div", {class: "card q"}, h("b", null, `${i + 1}. ${q.q || q.f}`));
    const fb = h("div", {class: "fb"});
    let ctl;
    if (q.o){
      const btns = q.o.map((o, oi) => h("button", {class: "opt", onclick: () => { answers[i] = oi; btns.forEach((b, bi) => b.className = "opt" + (bi === oi ? " sel" : "")); }}, o));
      ctl = {kind: "o", btns}; card.append(h("div", {class: "opts"}, btns));
    } else {
      const id = "qz" + i, inp = h("input", {class: "inp", id, autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": q.f});
      inp.addEventListener("input", () => { answers[i] = inp.value; });
      ctl = {kind: "f", inp}; card.append(inp);
    }
    card.append(fb); out.append(card);
    return {q, ctl, fb};
  });
  const result = h("div", {class: "card stack", hidden: true});
  const submit = h("button", {class: "btn wide", onclick: () => {
    let ok = 0;
    els.forEach(({q, ctl, fb}, i) => {
      let good;
      if (ctl.kind === "o"){ good = answers[i] === q.a; ctl.btns.forEach((b, bi) => { b.className = "opt" + (bi === q.a ? " ok" : bi === answers[i] ? " bad" : ""); b.disabled = true; }); }
      else { good = q.a.some(a => norm(a) === norm(answers[i] || "")); ctl.inp.className = "inp " + (good ? "ok" : "bad"); ctl.inp.disabled = true; }
      if (good) ok++;
      fb.className = "fb " + (good ? "ok" : "bad");
      fb.textContent = good ? "✓ To'g'ri" : "To'g'ri javob: " + (q.o ? q.o[q.a] : q.a[0]);
    });
    const pct = Math.round(ok / qs.length * 100), prev = P.quiz[n];
    P.quiz[n] = {best: Math.max(pct, prev ? prev.best : 0), last: pct, date: dkey(), tries: (prev && prev.tries || 0) + 1};
    if (pct >= 70) setTimeout(() => magic(26), 150);
    markActive(); persist();
    result.hidden = false; submit.hidden = true;
    result.replaceChildren(h("div", {class: "art-row"}, h("div", {class: "grow"}, h("span", {class: "eyebrow"}, pct >= 70 ? "Qo'riqchi yengildi! ⚔" : "Qo'riqchi hali turibdi"), h("div", {class: "score"}, pct + "%")), h("span", {html: pct >= 70 ? ILL.sword : guard(n).ill()})),
      h("p", null, `${ok} / ${qs.length} to'g'ri. ` + (pct >= 90 ? "Zo'r! Siz bu mavzuni juda yaxshi bilasiz." : pct >= 70 ? "Yaxshi natija! Keyingi haftaga o'tishingiz mumkin." : "Yomon emas. Xatolarni ko'rib chiqing, darslarni takrorlang va yana urinib ko'ring.")),
      h("div", {class: "row"}, h("button", {class: "btn alt", onclick: () => { S.view = {type: "quiz", w: n}; render(); window.scrollTo(0, 0); }}, "Qayta topshirish"),
        h("button", {class: "btn", onclick: () => go("home")}, "Bosh sahifa")));
    result.scrollIntoView({behavior: "smooth", block: "center"});
  }}, "Natijani ko'rish");
  out.append(submit, result);
  return out;
}

/* ----- Flashcards ----- */
function renderCards(){
  const nl = nextLesson(), upto = nl ? nl.w : contentWeeks.length;
  let deck = contentWeeks.filter(w => w.n <= Math.max(1, upto) && w.n !== 4).flatMap(w => w.c.days.flatMap(d => d.blocks.filter(b => b.t === "vocab").flatMap(b => b.items)));
  deck = deck.filter(([en, , uz]) => !/^\d+$/.test(uz)).sort(() => Math.random() - 0.5);
  let i = 0, shown = false, known = 0;
  const out = h("div", {class: "stack"}, h("div", null, backBtn("Akademiya", () => go("home"))), h("div", {class: "art-row"}, h("div", {class: "grow"}, h("h1", null, "Supurgi poygasi"),
    h("p", {class: "muted"}, "Supurgida uching! Inglizcha so'zni ko'ring, ma'nosini eslang, keyin kartani bosing. Qanchalik tez bo'lsangiz, shuncha yaxshi.")), h("span", {html: ILL.broom})));
  const t0 = Date.now();
  const stage = h("div", {class: "stack"});
  out.append(stage);
  function paint(){
    stage.replaceChildren();
    if (i >= deck.length){
      stage.append(h("div", {class: "card stack", style: "text-align:center;align-items:center"}, h("span", {html: ILL.cheer}), h("div", {class: "score"}, `${known} / ${deck.length}`), h("p", null, `Marraga ${Math.round((Date.now() - t0) / 1000)} soniyada uchib keldingiz! Bilmagan so'zlarni daftarga yana bir bor yozing.`),
        h("button", {class: "btn", onclick: () => { const t = dkey(), l = new Set(P.habits[t] || []); l.add("cards"); P.habits[t] = [...l]; markActive(); persist(); go("home"); }}, "Tugatdim, vazifani belgilash")));
      return;
    }
    const [en, pr, uz] = deck[i];
    const card = h("button", {class: "flash", "aria-label": shown ? `${en}: ${uz}` : `${en}. Ma'nosini ko'rish uchun bosing`, onclick: () => { shown = true; speak(en); paint(); }},
      h("span", {class: "muted small"}, `${i + 1} / ${deck.length}`), h("span", {class: "big"}, en),
      shown ? h("span", {class: "muted"}, pr) : null, shown ? h("b", {style: "font-size:1.15rem"}, uz) : h("span", {class: "muted small"}, "Bosing"));
    stage.append(card);
    if (shown) stage.append(h("div", {class: "row"},
      h("button", {class: "btn alt", style: "flex:1", onclick: () => { i++; shown = false; paint(); }}, "Bilmadim"),
      h("button", {class: "btn", style: "flex:1", onclick: e => { i++; known++; shown = false; sparkleAt(e); paint(); }}, "Bildim ✦")));
  }
  paint();
  return out;
}

/* ----- Posts ----- */
function renderPosts(){
  const out = h("div", {class: "stack"}, h("div", {class: "art-row"}, h("div", {class: "grow"}, h("h1", null, "Boyqush maktublari"),
    h("p", {class: "muted"}, S.isOwner ? "Jasmina uchun eslatma, maslahat, yangi so'zlar yoki shunchaki yaxshi so'z yozing." : "Max boyqush orqali yuborgan maktublar: eslatmalar, maslahatlar va iliq so'zlar.")), h("span", {html: ILL.mail})));
  if (S.isOwner) out.append(composer());
  if (!S.postsLoaded) out.append(h("div", {class: "card empty"}, "Yuklanmoqda…"));
  else if (S.postsLoaded === "nocfg") out.append(h("div", {class: "card empty stack"}, h("p", null, "Xabarlar bo'limi hali ulanmagan."), h("p", {class: "small"}, "Max sozlamani tugatgach, uning xabarlari shu yerda chiqadi.")));
  else if (S.postsLoaded === "slow" && !S.posts.length) out.append(h("div", {class: "card empty"}, "Xabarlar hozircha yuklanmadi. Internetni tekshiring."));
  else if (!S.posts.length) out.append(h("div", {class: "card empty"}, S.isOwner ? "Hali xabar yo'q. Birinchi xabaringizni yuqorida yozing." : "Hali maktub yo'q. Boyqush yo'lda!"));
  const sorted = S.posts.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdAt || 0) - (a.createdAt || 0));
  sorted.forEach(p => {
    const unread = !P.readPosts.includes(p.id) && !S.isOwner;
    const card = h("article", {class: "card post" + (unread ? " unread" : "")},
      h("div", {class: "row"}, p.pinned ? h("span", {class: "pin"}, "MUHIM") : null, h("span", {class: "muted small"}, p.createdAt ? fmtDate(p.createdAt) : ""), unread ? h("span", {class: "chip streak", style: "font-size:.7rem;padding:2px 8px"}, "yangi") : null),
      p.title ? h("h3", null, p.title) : null, h("div", {class: "body"}, linkify(p.body || "")));
    if (S.isOwner){
      const confirmRow = h("div", {class: "row", hidden: true}, h("span", {class: "small"}, "O'chirilsinmi?"),
        h("button", {class: "btn danger", onclick: async () => { try { await API.delPost(p.id); toast("O'chirildi"); } catch { toast("O'chirib bo'lmadi"); } }}, "Ha, o'chirish"),
        h("button", {class: "btn ghost", onclick: () => { confirmRow.hidden = true; }}, "Bekor qilish"));
      card.append(h("div", {class: "row"},
        h("button", {class: "btn ghost", onclick: async () => { try { await API.pinPost(p.id, !p.pinned); } catch { toast("Saqlab bo'lmadi"); } }}, p.pinned ? "Muhimdan olish" : "Muhim qilish"),
        h("button", {class: "btn ghost", style: "color:var(--bad)", onclick: () => { confirmRow.hidden = false; }}, "O'chirish")), confirmRow);
    }
    out.append(card);
  });
  /* mark as read once shown */
  const newIds = S.posts.map(p => p.id).filter(id => !P.readPosts.includes(id));
  if (newIds.length && !S.isOwner){ P.readPosts = [...P.readPosts, ...newIds].slice(-300); persist(); setTimeout(() => { if (S.tab === "posts") { const d = document.querySelector("nav .dot"); if (d) d.remove(); } }, 0); }
  return out;
}
function composer(){
  const title = h("input", {class: "inp", id: "post-title", placeholder: "Sarlavha (masalan: Bugungi maslahat)", maxlength: "120"});
  const body = h("textarea", {class: "inp", id: "post-body", placeholder: "Xabar matni. Havolalar (https://...) bosiladigan bo'ladi.", maxlength: "8000"});
  const pin = h("input", {type: "checkbox", id: "post-pin"});
  const btn = h("button", {class: "btn", onclick: async () => {
    if (!body.value.trim()) return toast("Xabar matnini yozing");
    btn.disabled = true;
    try {
      await API.addPost({title: title.value.trim().slice(0, 120), body: body.value.trim().slice(0, 8000), pinned: pin.checked, createdAt: Date.now()});
      title.value = ""; body.value = ""; pin.checked = false; toast("Yuborildi");
    } catch (e){ toast(e && e.code === "permission-denied" ? "Ruxsat yo'q: Firebase qoidalarida emailingizni tekshiring" : "Yuborib bo'lmadi, qayta urinib ko'ring"); }
    btn.disabled = false;
  }}, "Yuborish");
  return h("div", {class: "card stack"}, h("span", {class: "eyebrow"}, "Yangi xabar · bu oynani faqat siz ko'rasiz"), title, body,
    h("div", {class: "row"}, h("label", {class: "row", for: "post-pin", style: "gap:8px;cursor:pointer"}, pin, h("span", {class: "small"}, "Muhim (tepada tursin)")), h("span", {class: "spacer"}), btn));
}

/* ----- Info ----- */
function renderInfo(){
  const out = h("div", {class: "stack"}, h("h1", null, "Kutubxona"));
  const sec = (title, ...kids) => h("section", {class: "card stack"}, h("h2", null, title), ...kids);
  out.append(sec("Bir soatlik dars tartibi",
    h("p", {class: "muted small"}, "Har kuni bir xil tartib: takrorlash, yangi mavzu, mashq, tinglash, gapirish."),
    h("div", {class: "tablewrap"}, h("table", null, h("tbody", null, [
      ["10 daqiqa","Kechagi so'zlarni takrorlash (kartochkalar)"],["15 daqiqa","Yangi grammatika yoki so'zlar (bugungi dars)"],
      ["15 daqiqa","Yozma mashqlar"],["10 daqiqa","Tinglash: qisqa audio yoki video"],["10 daqiqa","Gapirish: Max bilan suhbat yoki ovozli yozib olish"]
    ].map(r => h("tr", null, h("td", {style: "white-space:nowrap;font-weight:800"}, r[0]), h("td", null, r[1]))))))));
  out.append(sec("Kundalik odatlar (10–15 daqiqa)", h("ul", {class: "plain"}, [
    "Har kuni 10 ta yangi so'z yozing: so'z, tarjima, misol gap.","Telefon tilini ingliz tiliga o'zgartiring.",
    "Inglizcha subtitrli multfilm yoki qisqa video ko'ring.","Har kuni kechqurun 3 ta gap yozing: bugun nima qildim."].map(x => h("li", null, x)))));
  out.append(sec("O'zbeklar uchun qiyin tovushlar",
    h("p", {class: "muted small"}, "Bu tovushlar o'zbek tilida yo'q. Tinglang va oynaga qarab takrorlang."),
    ...[["th (yumshoq)","Til uchini tishlar orasiga qo'yib \"s\" deng.","think, three, thanks"],
       ["th (jarangli)","Xuddi shunday, lekin \"z\" deng.","this, mother, brother"],
       ["w","Lablarni dumaloq qilib \"u\" deng, \"v\" emas!","we, window, what"],
       ["Uzun va qisqa unlilar","Uzun tovushni cho'zib ayting: ship (qisqa) va sheep (uzun).","ship – sheep, live – leave"],
       ["Yozilib o'qilmaydigan harflar","Ba'zi harflar o'qilmaydi.","hour, know, write"]
      ].map(([t, d, ex]) => h("div", {class: "stack", style: "gap:4px;border-top:1px solid var(--line);padding-top:10px"}, h("b", null, t), h("span", {class: "small"}, d), h("div", {class: "spk"}, sayBtn(ex), h("span", {class: "muted"}, ex))))));
  out.append(sec("Darsda kerakli iboralar", h("div", {class: "stack", style: "gap:8px"}, [
    ["Can you repeat, please?","Qaytarib yuborasizmi?"],["I don't understand.","Tushunmadim."],["How do you say ... in English?","...ni inglizcha qanday deyiladi?"],
    ["What does ... mean?","... nimani anglatadi?"],["Can you speak slowly, please?","Sekinroq gapira olasizmi?"],["How do you spell it?","Qanday yoziladi (harflab)?"]
  ].map(([en, uz]) => h("div", {class: "spk"}, sayBtn(en), h("span", {style: "min-width:0"}, h("b", null, en), h("div", {class: "muted small"}, uz)))))));
  out.append(sec("Foydali manbalar (bepul)", h("div", null, [
    ["BBC Learning English","https://www.bbc.co.uk/learningenglish","Qisqa videolar, talaffuz, boshlang'ich kurslar."],
    ["British Council: LearnEnglish","https://learnenglish.britishcouncil.org","Daraja bo'yicha grammatika va tinglash mashqlari."],
    ["Cambridge Dictionary","https://dictionary.cambridge.org","So'z ma'nosi va ikki xil (UK / US) talaffuz."],
    ["Quizlet","https://quizlet.com","O'z so'z kartochkalaringizni yarating."],
    ["Anki","https://apps.ankiweb.net","So'zlarni uzoq eslab qolish uchun kartochka ilovasi."]
  ].map(([t, u, d]) => h("div", {class: "resource"}, h("a", {href: u, target: "_blank", rel: "noopener"}, t + " ↗"), h("span", {class: "small muted"}, d))))));
  out.append(sec("Sertifikat: keyingi qadam",
    h("p", {class: "small"}, "B1 ga yetgach (taxminan 9-oyda) qaysi imtihonni topshirishni hal qilamiz."),
    h("div", {class: "tablewrap"}, h("table", null, h("thead", null, h("tr", null, h("th", null, "Imtihon"), h("th", null, "Kimga mos"), h("th", null, "Tayyorgarlik"))),
      h("tbody", null, h("tr", null, h("td", null, h("b", null, "Milliy CEFR")), h("td", null, "O'zbekistonda o'qish, ish, imtiyozlar"), h("td", null, "B1 dan keyin 2–3 oy")),
        h("tr", null, h("td", null, h("b", null, "IELTS")), h("td", null, "Chet elda o'qish, xalqaro sertifikat (odatda 5.5–6.5)"), h("td", null, "B1 dan keyin B2 uchun 4–6 oy")))))));
  out.append(sec("Telefonga o'rnatish (Android)", h("ul", {class: "plain"}, [
    "Saytni Chrome brauzerida oching.","O'ng yuqoridagi ⋮ menyusini bosing.","\"Ilovani o'rnatish\" yoki \"Bosh ekranga qo'shish\" ni tanlang.","Endi u telefonda oddiy ilova kabi ochiladi, internet bo'lmasa ham darslar ishlaydi."
  ].map(x => h("li", null, x)))));
  const maxSec = sec("Max uchun");
  if (!S.cloud) maxSec.append(h("p", {class: "small muted"}, cfgReady() ? "Ulanmoqda…" : "Xabarlar va natijalarni ko'rish hali sozlanmagan (Firebase)."));
  else if (S.isOwner) maxSec.append(h("p", {class: "small"}, "Siz kirdingiz: " + S.email + ". Xabarlar bo'limida yozishingiz, bosh sahifada Jasminaning natijalarini ko'rishingiz mumkin."),
    h("div", null, h("button", {class: "btn alt", onclick: () => API.signOut().then(() => { S.isOwner = false; render(); })}, "Chiqish")));
  else maxSec.append(h("p", {class: "small muted"}, "Xabar yozish va natijalarni ko'rish uchun Google orqali kiring. Jasminaga bu shart emas."),
    h("div", null, h("button", {class: "btn alt", onclick: () => API.signInMax().catch(e => toast(e && e.code === "auth/unauthorized-domain" ? "Bu sayt manzili Firebase'da ruxsat etilmagan" : "Kirib bo'lmadi"))}, "Max sifatida kirish")));
  out.append(maxSec);
  return out;
}

render();
boot();
