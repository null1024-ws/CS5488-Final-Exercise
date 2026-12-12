const LETTERS = ["A","B","C","D","E","F","G","H"];
const STORE_KEY = "cs5488_quiz_v2";

function norm(s){
  return String(s == null ? "" : s)
    .normalize("NFKC").toLowerCase()
    .replace(/[\s\u3000]+/g, "")
    .replace(/[。，、；：;!?！？"'`’“”()（）\[\]【】]/g, "")
    .replace(/[.。]+$/g, "")
    .replace(/%/g, "");
}

function shuffle(a){
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeHTML(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function byId(id){ return QUESTIONS.find(q => q.id === id); }

function exLabel(ex){ return ex <= 8 ? "Exercise " + ex : "Lecture"; }
function exShort(ex){ return ex <= 8 ? "Ex" + ex : "Lec"; }
function isLecture(q){ return q.ex > 8; }

// Origin badge: which document the question came from.
function originOf(q){
  return isLecture(q)
    ? { label: "Lecture", cls: "lecture" }
    : { label: "Exercise " + q.ex, cls: "src" };
}

/* =========================================================
   State
   ========================================================= */
function freshState(){
  return { stats:{}, history:[], round:null, size:10, scope:"all", best:null };
}
function loadState(){
  let st = null;
  try { st = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch(e){ st = null; }
  if (!st || typeof st !== "object" || !st.stats) st = freshState();
  st.stats = st.stats || {};
  st.history = Array.isArray(st.history) ? st.history : [];
  st.size = [5,8,10].indexOf(st.size) >= 0 ? st.size : 10;
  st.scope = ["all","word","lecture"].indexOf(st.scope) >= 0 ? st.scope : "all";
  return st;
}
const state = loadState();

function save(){
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch(e){}
}

/* =========================================================
   Round selection
   ========================================================= */
function stratified(pool, size){
  const byEx = new Map();
  pool.forEach(q => {
    if (!byEx.has(q.ex)) byEx.set(q.ex, []);
    byEx.get(q.ex).push(q);
  });
  const exs = shuffle([...byEx.keys()]);
  byEx.forEach(a => { const s = shuffle(a); a.length = 0; s.forEach(x => a.push(x)); });

  const out = [];
  let guard = 0;
  while (out.length < size && guard++ < 400){
    let added = false;
    for (const ex of exs){
      const arr = byEx.get(ex);
      if (arr && arr.length){
        out.push(arr.shift());
        added = true;
        if (out.length >= size) break;
      }
    }
    if (!added) break;
  }
  return out;
}

function scopePool(scope){
  if (scope === "word") return QUESTIONS.filter(q => !isLecture(q));
  if (scope === "lecture") return QUESTIONS.filter(isLecture);
  return QUESTIONS.slice();
}

function pickIds(kind, size, scope){
  scope = scope || state.scope || "all";
  const pool = scopePool(scope);
  size = Math.min(size, pool.length);
  if (kind === "wrong"){
    const wrongPool = pool.filter(stillMissed);
    wrongPool.sort((a, b) => (state.stats[b.id].w || 0) - (state.stats[a.id].w || 0));
    return wrongPool.slice(0, size).map(q => q.id);
  }
  const unseen = pool.filter(q => !state.stats[q.id]);
  const base = unseen.length ? unseen : pool;
  let picked = stratified(base, size);
  if (picked.length < size){
    const rest = shuffle(pool.filter(q => picked.indexOf(q) < 0));
    picked = picked.concat(rest.slice(0, size - picked.length));
  }
  return picked.map(q => q.id);
}

function resetProgress(){
  const hasProgress = Object.keys(state.stats).length > 0 || state.history.length > 0 || state.best != null;
  const unsaved = state.round && answeredCount() > 0 && !state.round.submitted;
  if ((hasProgress || unsaved) && !confirm("Clear seen questions, accuracy, and the wrong list, then start again from round 1?")) return;
  const size = state.size;
  const scope = state.scope;
  state.stats = {};
  state.history = [];
  state.best = null;
  state.bestTotal = null;
  state.size = size;
  state.scope = scope;
  state.round = null;
  save();
  if (bankKind()) location.hash = "#practice";
  startRound("new");
  showToast("Started again from round 1");
}

function stillMissed(q){
  const s = state.stats[q.id];
  return !!(s && s.miss);
}

function repairMiss(){
  Object.keys(state.stats).forEach(id => {
    const s = state.stats[id];
    if (typeof s.miss !== "boolean") s.miss = s.w > 0;
  });
  const r = state.round;
  if (!r || !r.submitted) return;
  r.ids.forEach(id => {
    const q = byId(id);
    if (q && state.stats[id]) state.stats[id].miss = !grade(q).ok;
  });
}

function startRound(kind, advance){
  if (kind === "wrong" && state.round && state.round.kind === "wrong" && !state.round.submitted) return;
  const ids = pickIds(kind || "new", state.size, state.scope);
  if (kind === "wrong" && !ids.length){
    showToast("Nothing left to retry");
    return;
  }
  const n = advance ? ((state.round && state.round.n) || 0) + 1
                    : ((state.round && state.round.n) || 1);
  state.round = { n, ids, answers:{}, submitted:false, score:null, kind: kind || "new", scope: state.scope || "all" };
  save();
  document.getElementById("summary").classList.remove("show");
  renderAll();
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

/* =========================================================
   Grading
   ========================================================= */
function grade(q){
  const a = state.round.answers[q.id];
  if (q.type === "mcq") return { ok: a === q.answer, answered: !!a };
  if (q.type === "multi"){
    const sel = Array.isArray(a) ? a : [];
    const ans = q.answer;
    const ok = sel.length === ans.length && ans.every(k => sel.indexOf(k) >= 0);
    return {
      ok, answered: sel.length > 0,
      missed: ans.filter(k => sel.indexOf(k) < 0),
      extra: sel.filter(k => ans.indexOf(k) < 0)
    };
  }
  const vals = Array.isArray(a) ? a : [];
  const per = q.blanks.map((b, i) => norm(vals[i] || "") !== "" && b.accept.some(acc => norm(acc) === norm(vals[i] || "")));
  return { ok: per.length > 0 && per.every(Boolean), answered: per.some(Boolean), per, vals };
}

function isAnswered(id){
  const q = byId(id), a = state.round.answers[id];
  if (!q) return false;
  if (q.type === "mcq") return !!a;
  if (q.type === "multi") return Array.isArray(a) && a.length > 0;
  return Array.isArray(a) && a.some(v => norm(v) !== "");
}

function answeredCount(){
  return state.round.ids.filter(isAnswered).length;
}

/* =========================================================
   Rendering
   ========================================================= */
const qRoot = document.getElementById("questions");

function el(tag, cls, html){
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

function buildQuestion(q, idx){
  const card = el("div", "q");
  card.id = q.id;

  const head = el("div", "q-head");
  head.appendChild(el("span", "num", String(idx + 1)));
  const org = originOf(q);
  head.appendChild(el("span", "tag " + org.cls, org.label));
  if (q.type === "multi") head.appendChild(el("span", "tag multi", "Select all that apply"));
  head.appendChild(el("span", "tag", q.topic));
  card.appendChild(head);
  card.appendChild(el("p", "stem", q.stem));

  if (q.type === "mcq" || q.type === "multi"){
    const wrap = el("div", "opts");
    const cur = state.round.answers[q.id];
    const sel = q.type === "multi" ? (Array.isArray(cur) ? cur.slice() : []) : null;

    q.options.forEach((o, di) => {
      const b = el("button", "opt" + (q.type === "multi" ? " multi" : ""));
      b.type = "button";
      b.dataset.k = o.k;
      b.innerHTML = '<span class="k">' + (q.type === "multi" ? "&#9679;" : LETTERS[di]) + '</span><span class="t"></span>';
      b.querySelector(".t").innerHTML = o.t;

      const isOn = q.type === "multi" ? sel.indexOf(o.k) >= 0 : cur === o.k;
      if (isOn) b.classList.add("sel");

      b.addEventListener("click", () => {
        if (state.round.submitted) return;
        if (q.type === "multi"){
          const i = sel.indexOf(o.k);
          if (i >= 0) sel.splice(i, 1); else sel.push(o.k);
          b.classList.toggle("sel", sel.indexOf(o.k) >= 0);
          state.round.answers[q.id] = sel.slice();
        } else {
          state.round.answers[q.id] = o.k;
          wrap.querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x.dataset.k === o.k));
        }
        save(); updateBar();
      });
      wrap.appendChild(b);
    });
    card.appendChild(wrap);
  } else {
    const wrap = el("div", "blanks");
    q.blanks.forEach((b, i) => {
      const row = el("div", "blank-row");
      row.appendChild(el("span", "blank-label", b.label));
      const inp = document.createElement("input");
      inp.type = "text"; inp.autocomplete = "off"; inp.spellcheck = false;
      inp.placeholder = b.hint || "";
      inp.dataset.i = String(i);
      const prev = Array.isArray(state.round.answers[q.id]) ? state.round.answers[q.id][i] : "";
      if (prev) inp.value = prev;
      inp.addEventListener("input", () => {
        if (state.round.submitted) return;
        const arr = Array.isArray(state.round.answers[q.id]) ? state.round.answers[q.id].slice() : [];
        while (arr.length < q.blanks.length) arr.push("");
        arr[i] = inp.value;
        state.round.answers[q.id] = arr;
        save(); updateBar();
      });
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter"){
          e.preventDefault();
          const all = Array.from(wrap.querySelectorAll("input"));
          const nx = all[all.indexOf(inp) + 1];
          if (nx) nx.focus(); else document.getElementById("submitBtn").focus();
        }
      });
      row.appendChild(inp);
      wrap.appendChild(row);
    });
    card.appendChild(wrap);
  }

  const fb = el("div", "fb");
  fb.hidden = true;
  card.appendChild(fb);

  if (state.round.submitted) applyGrade(q, card);
  return card;
}

function whereHTML(q){
  let h = '<aside class="sources"><p><span class="k">From</span><span>' + escapeHTML(q.ref) + "</span></p>";
  if (q.slide && q.slide.length){
    h += '<p><span class="k">Slides</span><span>' + q.slide.map(s =>
      escapeHTML(s.deck + " \u00b7 " + s.page) + ' <span class="file">' + escapeHTML(s.file) + "</span>"
    ).join("<br>") + "</span></p>";
  }
  return h + "</aside>";
}

function optionText(q, k){
  const o = q.options.find(x => x.k === k);
  return o ? o.t : k;
}

function applyGrade(q, card){
  const g = grade(q);
  const fb = card.querySelector(".fb");
  const opts = Array.prototype.slice.call(card.querySelectorAll(".opt"));
  const inputs = card.querySelectorAll(".blank-row input");

  if (q.type === "mcq" || q.type === "multi"){
    opts.forEach(b => {
      b.disabled = true;
      b.classList.remove("sel", "right", "wrong", "missed");
      if (q.type === "mcq"){
        if (b.dataset.k === q.answer) b.classList.add("right");
        else if (b.dataset.k === state.round.answers[q.id]) b.classList.add("wrong");
      } else {
        const chosen = (state.round.answers[q.id] || []).indexOf(b.dataset.k) >= 0;
        const correct = q.answer.indexOf(b.dataset.k) >= 0;
        if (correct && chosen) b.classList.add("right");
        else if (correct && !chosen) b.classList.add("missed");
        else if (!correct && chosen) b.classList.add("wrong");
      }
    });
  } else {
    inputs.forEach((inp, i) => {
      inp.disabled = true;
      inp.classList.remove("right", "wrong");
      if (norm(inp.value) === "") return;
      inp.classList.add(g.per[i] ? "right" : "wrong");
    });
  }

  fb.hidden = false;
  fb.className = "fb " + (g.ok ? "ok" : "bad");

  let h = "";

  if (g.ok){
    h += "<p>" + q.why + "</p>";
    if (q.tip) h += '<p><span class="label">Remember:</span> ' + q.tip + "</p>";
    if (q.extra) h += '<div class="warnbox"><b>Also worth knowing</b>&nbsp; ' + q.extra + "</div>";
  } else {
    if (q.type === "mcq"){
      const chosen = state.round.answers[q.id];
      const co = q.options.find(o => o.k === chosen);
      const ao = q.options.find(o => o.k === q.answer);
      if (!chosen){
        h += '<p><span class="label">You did not answer.</span> The correct choice is <b>' + ao.t + "</b>.</p>";
      } else {
        h += '<p><span class="label">You picked “' + co.t + '”. Here is what is wrong with it:</span></p>';
        if (co.fb) h += "<p>" + co.fb + "</p>";
        h += '<p><span class="label">The correct answer is “' + ao.t + '”.</span></p>';
      }
    } else if (q.type === "multi"){
      const chosen = state.round.answers[q.id] || [];
      if (!chosen.length){
        h += "<p><span class=\"label\">You did not select anything.</span> The correct set is:</p><ul>";
        q.answer.forEach(k => { h += "<li>" + optionText(q, k) + "</li>"; });
        h += "</ul>";
      } else {
        if (g.missed.length){
          h += '<p><span class="label">You missed ' + g.missed.length + " of the required options:</span></p><ul>";
          g.missed.forEach(k => {
            const o = q.options.find(x => x.k === k);
            h += "<li>" + optionText(q, k) + (o && o.fb ? " — " + o.fb : "") + "</li>";
          });
          h += "</ul>";
        }
        if (g.extra.length){
          h += '<p><span class="label">You also selected ' + g.extra.length + " that should not be there:</span></p><ul>";
          g.extra.forEach(k => {
            const o = q.options.find(x => x.k === k);
            h += "<li>" + optionText(q, k) + (o && o.fb ? " — " + o.fb : "") + "</li>";
          });
          h += "</ul>";
        }
        h += '<p><span class="label">The correct set is:</span> ' + q.answer.map(k => "“" + optionText(q, k) + "”").join(", ") + ".</p>";
      }
    } else {
      const per = g.per, vals = g.vals || [];
      const wrongIdx = per.map((p, i) => p ? -1 : i).filter(i => i >= 0);
      h += '<p><span class="label">' + wrongIdx.length + " blank(s) are wrong:</span></p><ul>";
      wrongIdx.forEach(i => {
        const given = (vals[i] || "").trim();
        h += "<li>" + escapeHTML(q.blanks[i].label.replace(/\s*=\s*$/, "")) + " should be <b>"
           + escapeHTML(q.blanks[i].accept[0]) + "</b>; you wrote "
           + (given ? "“" + escapeHTML(given) + "”" : "<i>nothing</i>") + ".</li>";
      });
      h += "</ul>";
    }
    h += '<p><span class="label">The reasoning:</span> ' + q.why + "</p>";
    if (q.tip) h += '<p><span class="label">Remember:</span> ' + q.tip + "</p>";
    if (q.extra) h += '<div class="warnbox"><b>Also worth knowing</b>&nbsp; ' + q.extra + "</div>";
  }
  h = '<div class="note">' + h + "</div>" + whereHTML(q);
  fb.innerHTML =
    '<div class="acc"><button type="button" class="acc-btn" aria-expanded="false">' +
    (g.ok ? "Correct" : "Not quite") +
    '</button><div class="acc-panel"><div class="acc-in">' + h + "</div></div></div>";
  const acc = fb.querySelector(".acc");
  const btn = acc.querySelector("button");
  btn.addEventListener("click", () => {
    const open = acc.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  const openAcc = () => {
    acc.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) openAcc();
  else requestAnimationFrame(() => requestAnimationFrame(openAcc));
}

function renderAll(){
  if (!state.round) startRoundFirst();
  renderCards();
  renderCoverage();
  updateHeader();
  updateBar();
  updateRoundCard();
  document.querySelectorAll("#segSize button").forEach(b => {
    b.classList.toggle("on", Number(b.dataset.size) === state.size);
  });
  document.querySelectorAll("#segScope button").forEach(b => {
    b.classList.toggle("on", b.dataset.scope === (state.scope || "all"));
  });
  syncWrong();
  if (state.round.submitted) showSummary();
  syncSegs();
}

function updateRoundCard(){
  document.getElementById("rcRound").textContent = "Round " + state.round.n;
  const total = state.round.ids.length;
  const scopeNote = state.scope === "word" ? " · Exercises"
                  : state.scope === "lecture" ? " · Lecture" : "";
  const pool = scopePool(state.scope);
  const repeating = state.round.kind !== "wrong" && pool.length > 0 && pool.every(q => state.stats[q.id]);
  document.getElementById("rcSub").textContent = total + " question" + (total === 1 ? "" : "s")
    + (state.round.kind === "wrong" ? " · retry wrong" : "")
    + scopeNote
    + " · bank " + Object.keys(state.stats).length + "/" + QUESTIONS.length
    + (repeating ? " · repeating seen questions" : "");
}

function startRoundFirst(){
  const ids = pickIds("new", state.size, state.scope);
  state.round = { n: 1, ids, answers:{}, submitted:false, score:null, kind:"new", scope: state.scope || "all" };
  save();
}

function renderCards(){
  qRoot.innerHTML = "";
  state.round.ids.forEach((id, i) => {
    const q = byId(id);
    if (q) qRoot.appendChild(buildQuestion(q, i));
  });
}

function renderCoverage(){
  const host = document.getElementById("cover");
  host.innerHTML = "";
  const groups = [...new Set(QUESTIONS.map(q => q.ex))].sort((a, b) => a - b);
  groups.forEach(ex => {
    const qs = QUESTIONS.filter(q => q.ex === ex);
    const seen = qs.filter(q => state.stats[q.id]).length;
    const r = qs.reduce((s, q) => s + ((state.stats[q.id] || {}).r || 0), 0);
    const w = qs.reduce((s, q) => s + ((state.stats[q.id] || {}).w || 0), 0);
    const cls = seen === qs.length ? "done" : (seen ? "started" : "");
    const d = el("div", "cv " + cls);
    d.innerHTML = '<div class="cv-top"><span>' + exShort(ex) + "</span><b>" + seen + "/" + qs.length + "</b></div>"
      + '<div class="cv-bar"><i style="width:' + (seen / qs.length * 100) + '%"></i></div>';
    d.title = exLabel(ex) + ": " + seen + "/" + qs.length + " seen"
      + (r + w ? " · " + (r + w) + " attempts, " + Math.round(r / (r + w) * 100) + "% correct" : "");
    host.appendChild(d);
  });
}

function updateHeader(){
  document.getElementById("pBank").textContent = QUESTIONS.length;
  document.getElementById("pSeen").textContent = Object.keys(state.stats).length;
  const r = Object.values(state.stats).reduce((s, x) => s + (x.r || 0), 0);
  const w = Object.values(state.stats).reduce((s, x) => s + (x.w || 0), 0);
  document.getElementById("pAcc").textContent = (r + w) ? Math.round(r / (r + w) * 100) + "%" : "—";
  const bw = document.getElementById("pBestWrap");
  if (state.best != null){
    bw.hidden = false;
    document.getElementById("pBest").textContent = state.best + " / " + (state.bestTotal || 10);
  } else {
    bw.hidden = true;
  }
}

function updateBar(){
  const total = state.round.ids.length;
  const n = answeredCount();
  document.getElementById("doneCount").textContent = n;
  document.getElementById("roundTotal").textContent = total;
  document.getElementById("trackFill").style.width = (total ? n / total * 100 : 0) + "%";
  const sb = document.getElementById("submitBtn");
  sb.textContent = state.round.submitted ? "Submitted" : "Submit";
  sb.disabled = state.round.submitted;
  renderSteps();
}

/* =========================================================
   Submit / summary
   ========================================================= */
function submit(){
  const r = state.round;
  if (r.submitted){
    r.ids.forEach(id => {
      const card = document.getElementById(id), q = byId(id);
      if (card && q) applyGrade(q, card);
    });
    showSummary();
    return;
  }
  r.submitted = true;
  let score = 0;
  r.ids.forEach(id => {
    const q = byId(id);
    if (!q) return;
    const ok = grade(q).ok;
    if (ok) score++;
    const s = state.stats[id] || (state.stats[id] = { r:0, w:0 });
    if (ok) s.r++; else s.w++;
    s.miss = !ok;
  });
  r.score = score;
  state.history.push({ n: r.n, ids: r.ids.slice(), score, total: r.ids.length });
  if (state.best == null || score > state.best){ state.best = score; state.bestTotal = r.ids.length; }
  save();

  r.ids.forEach(id => {
    const card = document.getElementById(id), q = byId(id);
    if (card && q) applyGrade(q, card);
  });

  updateBar(); renderCoverage(); updateHeader(); showSummary(); updateRoundCard();
  showToast(score, r.ids.length);
  syncWrong();
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

function syncWrong(){
  const off = !scopePool(state.scope).some(stillMissed);
  document.getElementById("wrongBtn").disabled = off;
  document.getElementById("againWrongBtn").disabled = off;
}

function showSummary(){
  const r = state.round;
  const total = r.ids.length;
  const score = r.score == null ? 0 : r.score;
  document.getElementById("scoreNum").textContent = score;
  document.getElementById("scoreTotal").textContent = total;

  const pct = total ? score / total : 0;
  const verdicts = [
    [1,    "All correct. That round's material is solid — start the next one."],
    [0.8,  "Solid. Skim the questions listed below against the original exercise and move on."],
    [0.6,  "Just over half. Nail down the items below before starting a new round."],
    [0.4,  "The shape is there but the details are loose. Rework the cited questions."],
    [0,    "A rough round. Work through the sources below — these are variants of the same few definitions."]
  ];
  const v = verdicts.find(x => pct >= x[0]);
  document.getElementById("verdict").textContent = v ? v[1] : "";

  const box = document.getElementById("reviewBox");
  box.innerHTML = "";
  const wrong = r.ids.map(byId).filter(q => q && !grade(q).ok);

  if (wrong.length === 0){
    box.appendChild(el("p", "allgood", "Nothing wrong this round."));
  } else {
    const ul = el("ul", "review-list");
    wrong.forEach(q => {
      const li = document.createElement("li");
      li.innerHTML = '<span class="rn">' + (r.ids.indexOf(q.id) + 1) + "</span>"
        + "<span><b>" + exLabel(q.ex) + "</b> · " + escapeHTML(q.topic)
        + ' — <a href="#' + q.id + '">jump to the explanation</a><br>'
        + '<span class="srcnote">Source: ' + escapeHTML(q.ref) + "</span></span>";
      ul.appendChild(li);
    });
    box.appendChild(ul);
  }
  document.getElementById("summary").classList.add("show");
}

/* =========================================================
   Bank browser — the two source sets, listed in full
   ========================================================= */
function bankKind(){
  const h = location.hash.slice(1);
  return h === "bank" || h === "exercises" || h === "lecture" ? h : "";
}

function buildBankCard(q, idx){
  const card = el("div", "q");
  const head = el("div", "q-head");
  head.appendChild(el("span", "num", String(idx)));
  head.appendChild(el("span", "tag", q.topic));
  if (q.type === "multi") head.appendChild(el("span", "tag multi", "Select all that apply"));
  if (q.type === "fill") head.appendChild(el("span", "tag", "Fill in"));
  card.appendChild(head);
  card.appendChild(el("p", "stem", q.stem));

  if (q.type === "mcq" || q.type === "multi"){
    const wrap = el("div", "opts");
    q.options.forEach((o, di) => {
      const row = el("div", "opt");
      row.innerHTML = '<span class="k">' + (q.type === "multi" ? "&#9679;" : LETTERS[di]) + '</span><span class="t"></span>';
      row.querySelector(".t").innerHTML = o.t;
      wrap.appendChild(row);
    });
    card.appendChild(wrap);
  } else {
    const wrap = el("div", "blanks");
    q.blanks.forEach(b => {
      const row = el("div", "blank-row");
      row.appendChild(el("span", "blank-label", b.label));
      row.appendChild(el("span", "blank-line"));
      wrap.appendChild(row);
    });
    card.appendChild(wrap);
  }
  return card;
}

function renderBank(kind){
  const pool = kind === "lecture" ? QUESTIONS.filter(isLecture) : QUESTIONS.filter(q => !isLecture(q));
  document.getElementById("bankNote").textContent = kind === "lecture"
    ? pool.length + " questions from the in-class quiz."
    : pool.length + " questions from the Canvas exercise documents.";
  document.querySelectorAll("#bankSeg a").forEach(a => {
    a.classList.toggle("on", a.dataset.bank === kind);
  });
  const host = document.getElementById("bankList");
  host.innerHTML = "";
  const groups = [...new Set(pool.map(q => q.ex))];
  groups.forEach(ex => {
    const qs = pool.filter(q => q.ex === ex);
    if (kind !== "lecture") host.appendChild(el("h2", "bank-h", "Exercise " + ex));
    qs.forEach((q, i) => host.appendChild(buildBankCard(q, i + 1)));
  });
}

function syncView(){
  const kind = bankKind();
  document.body.classList.toggle("bank", !!kind);
  document.getElementById("kicker").textContent = kind ? "Bank" : "Practice";
  document.getElementById("bankView").hidden = !kind;
  const listing = kind === "exercises" || kind === "lecture";
  document.getElementById("bankPicks").hidden = listing;
  document.getElementById("bankListWrap").hidden = !listing;
  if (listing) renderBank(kind);
  if (kind) window.scrollTo(0, 0);
  syncSegs();
}

function scrollBehavior(){
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function syncSegs(){
  document.querySelectorAll(".seg").forEach(seg => {
    const items = [...seg.querySelectorAll("button, a")];
    const i = items.findIndex(el => el.classList.contains("on"));
    seg.style.setProperty("--i", String(i < 0 ? 0 : i));
    seg.classList.toggle("idle", i < 0);
  });
}

function renderSteps(){
  const host = document.getElementById("steps");
  if (!host || !state.round) return;
  host.innerHTML = "";
  const ids = state.round.ids;
  const current = state.round.submitted ? -1 : ids.findIndex(id => !isAnswered(id));
  ids.forEach((id, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dot";
    b.setAttribute("aria-label", "Question " + (i + 1));
    const q = byId(id);
    if (state.round.submitted && q) b.classList.add(grade(q).ok ? "ok" : "no");
    else if (isAnswered(id)) b.classList.add("on");
    else if (i === current) b.classList.add("cur");
    b.addEventListener("click", () => {
      const card = document.getElementById(id);
      if (card) card.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    });
    host.appendChild(b);
  });
}

let toastTimer = 0;
function showToast(n, m){
  const t = document.getElementById("toast");
  t.textContent = m == null ? n : n + " of " + m;
  t.classList.remove("show");
  void t.offsetWidth;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* =========================================================
   Wiring
   ========================================================= */
document.getElementById("submitBtn").addEventListener("click", submit);
document.getElementById("resetBtn").addEventListener("click", resetProgress);
document.getElementById("resetSummaryBtn").addEventListener("click", resetProgress);
document.getElementById("nextBtn").addEventListener("click", () => startRound("new", true));
document.getElementById("wrongBtn").addEventListener("click", () => startRound("wrong", true));
document.getElementById("againWrongBtn").addEventListener("click", () => startRound("wrong", true));
document.querySelectorAll("#segSize button").forEach(b => {
  b.addEventListener("click", () => {
    const size = Number(b.dataset.size);
    if (size === state.size) return;
    const hasAnswers = state.round && answeredCount() > 0 && !state.round.submitted;
    if (hasAnswers && !confirm("This round has answers you have not submitted. Changing the size starts a new round — continue?")) return;
    state.size = size;
    save();
    startRound("new");
  });
});

document.querySelectorAll("#segScope button").forEach(b => {
  b.addEventListener("click", () => {
    const scope = b.dataset.scope;
    if (scope === (state.scope || "all")) return;
    const hasAnswers = state.round && answeredCount() > 0 && !state.round.submitted;
    if (hasAnswers && !confirm("This round has answers you have not submitted. Changing the source filter starts a new round — continue?")) return;
    state.scope = scope;
    save();
    startRound("new");
  });
});

document.getElementById("exCount").textContent = QUESTIONS.filter(q => !isLecture(q)).length;
document.getElementById("lecCount").textContent = QUESTIONS.filter(isLecture).length;
repairMiss();
renderCoverage();
if (!state.round) startRoundFirst();
renderAll();
syncView();
window.addEventListener("hashchange", syncView);
window.addEventListener("beforeunload", save);
