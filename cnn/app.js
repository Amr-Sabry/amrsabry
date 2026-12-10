(async function () {
const STATUS = {
  "upcoming":    {label: "Upcoming",    c: "var(--s-upcoming)"},
  "in-progress": {label: "In progress", c: "var(--s-in-progress)"},
  "review":      {label: "In review",   c: "var(--s-review)"},
  "approved":    {label: "Approved",    c: "var(--s-approved)"},
  "delivered":   {label: "Delivered",   c: "var(--s-delivered)"}
};
const ORDER = Object.keys(STATUS);
const PHASE_COLORS = {discovery: "#3C3C3C", concept: "#0C4A52", system: "#179CA0", motion: "#00AFAF", pilot: "#252F75", handover: "#632679"};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const I = (n, cls = "") => `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const D = s => new Date(s + "T12:00:00");
const fmt = (s, o = {month: "short", day: "numeric"}) => D(s).toLocaleDateString("en-GB", o);
const now = new Date();
const today = new Date(); today.setHours(12, 0, 0, 0);
const daysTo = s => Math.round((D(s) - today) / 864e5);
const statusHTML = s => `<span class="status ${s}" style="--c:${STATUS[s]?.c || "#888"}">${STATUS[s]?.label || s}</span>`;
const pageProg = document.body.dataset.program || null;

let data;
try { data = await (await fetch("/cnn/data.json", {cache: "no-store"})).json(); }
catch (e) { $("#app").innerHTML = '<div class="tile c12" style="opacity:1">Could not load delivery data.</div>'; return; }
const P = data.programs;
const allTasks = P.flatMap(p => p.tasks.map((t, i) => ({...t, prog: p, idx: i})));

const doneCount = p => p.tasks.filter(t => t.status === "delivered").length;
const pct = p => Math.round(doneCount(p) / p.tasks.length * 100);
const curPhase = p => p.phases.find(ph => daysTo(ph.end) >= 0 && daysTo(ph.start) <= 0) || (daysTo(p.phases[0].start) > 0 ? p.phases[0] : p.phases.at(-1));
const phaseProgress = ph => { const s = D(ph.start), e = D(ph.end); e.setDate(e.getDate() + 1); return Math.max(0, Math.min(1, (now - s) / (e - s))); };
const nextTask = p => p.tasks.filter(t => t.status !== "delivered").sort((a, b) => a.due.localeCompare(b.due))[0];
const msAll = (list) => list.flatMap(p => p.milestones.map(m => ({...m, prog: p}))).sort((a, b) => a.date.localeCompare(b.date));

$("#updated").textContent = "Updated " + fmt(data.project.updated, {day: "numeric", month: "long", year: "numeric"});

function countdownHTML(id) { return `<div class="count num" id="${id}"><div><b>0</b><small>Days</small></div><div><b>0</b><small>Hours</small></div><div><b>0</b><small>Min</small></div><div><b>0</b><small>Sec</small></div></div>`; }
function startCountdown(id, dateStr) {
  const el = document.getElementById(id); if (!el) return;
  const target = new Date(dateStr + "T18:00:00+04:00"); // end of day, Dubai
  const b = el.querySelectorAll("b");
  const tick = () => {
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    v.forEach((x, i) => b[i].textContent = String(x).padStart(2, "0"));
  };
  tick(); setInterval(tick, 1000);
}

function miniTimeline(list) {
  const all = list.flatMap(p => p.phases);
  const s = D(all.reduce((m, x) => x.start < m ? x.start : m, all[0].start));
  const e = D(all.reduce((m, x) => x.end > m ? x.end : m, all[0].end)); e.setDate(e.getDate() + 1);
  const span = (e - s) / 864e5;
  const X = d => (d - s) / 864e5 / span * 100;
  const tX = X(now);
  let axis = "";
  for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) if (d.getDay() === 1) axis += `<span style="left:${X(d)}%">${d.toLocaleDateString("en-GB", {day: "numeric", month: "short"})}</span>`;
  const rows = list.map(p => {
    const cp = curPhase(p);
    return `<div class="mt-row"><div class="n ar" lang="ar">${esc(p.nameAr)}</div><div class="mt-track">${p.phases.map((ph, k) => {
      const a = D(ph.start), b = D(ph.end); b.setDate(b.getDate() + 1);
      return `<div class="mt-seg ${ph === cp ? "now" : ""}" style="--k:${k};left:${X(a)}%;width:${X(b) - X(a)}%;background:${PHASE_COLORS[ph.key]}" title="${esc(ph.title)} · ${fmt(ph.start)} – ${fmt(ph.end)}">${I(ph.icon, "s")}</div>`;
    }).join("")}${tX >= 0 && tX <= 100 ? `<div class="mt-today" style="left:${tX}%"></div>` : ""}</div></div>`;
  }).join("");
  return `<div class="mt">${rows}<div class="mt-axis"><i></i><div>${axis}</div></div></div>`;
}

/* ---------------- HUB ---------------- */
function renderHub() {
  const total = allTasks.length, delivered = allTasks.filter(t => t.status === "delivered").length;
  const active = allTasks.filter(t => ["in-progress", "review"].includes(t.status)).length;
  const ms = msAll(P), next = ms.find(m => daysTo(m.date) >= 0), final = ms.at(-1);
  let d = 0;
  const tiles = [];
  tiles.push(`<section class="tile c8 r2 hero" style="--d:${d++}">
    <div class="eyebrow">CNN Business Arabic · Show Identity System</div>
    <div><h1>Smart Branding<span>for every show.</span></h1></div>
    <p>${esc(data.project.statement)}</p>
    <div class="pills"><span class="pill">${I("fingerprint", "s")}Sub-brand lockups</span><span class="pill">${I("swatch-book", "s")}Color families</span><span class="pill">${I("layout-grid", "s")}Modular templates</span><span class="pill">${I("wand-sparkles", "s")}Motion toolkit</span></div>
  </section>`);
  tiles.push(`<div class="tile c2 stat" style="--d:${d++}"><div class="ico">${I("layers")}</div><div><div class="v num" data-count="${P.length}">0</div><div class="s">Programs</div></div></div>`);
  tiles.push(`<div class="tile c2 stat" style="--d:${d++}"><div class="ico">${I("component")}</div><div><div class="v num" data-count="${total}">0</div><div class="s">Deliverables · ${active} active</div></div></div>`);
  tiles.push(`<div class="tile c2 stat paper" style="--d:${d++}"><div class="ico">${I("circle-check")}</div><div><div class="v num"><span data-count="${delivered}">0</span><small>/${total}</small></div><div class="s">Delivered</div></div></div>`);
  tiles.push(`<div class="tile c2 stat" style="--d:${d++}"><div class="ico">${I("timer")}</div><div><div class="v num" data-count="${final ? Math.max(0, daysTo(final.date)) : 0}">0</div><div class="s">Days to final delivery</div></div></div>`);
  P.forEach(p => {
    const cp = curPhase(p), nt = nextTask(p);
    tiles.push(`<a class="tile link ${P.length % 3 === 0 ? "c4" : "c6"} prog" href="/cnn/${p.id}" style="--d:${d++};--pc:${p.family.tones[0]}">
      <div class="band">${p.family.tones.map(c => `<i style="background:${c}"></i>`).join("")}</div><div class="glow"></div>
      <span class="corner">${I("arrow-up-right", "s")}</span>
      <div class="hd"><div class="ico big">${I(p.icon, "l")}</div><div><div class="en">${esc(p.nameEn)}</div><div style="font-size:13px;color:var(--mute)">Host · ${esc(p.host)}</div></div></div>
      <div class="name ar" lang="ar"><span class="arrow"></span>${esc(p.nameAr)}</div>
      <div class="tl">${esc(p.tagline)}</div>
      <div class="ft"><div class="ring" data-p="${pct(p)}"><b class="num">${pct(p)}%</b></div>
        <div style="display:flex;flex-direction:column;gap:6px"><span class="ph">${I(cp.icon, "s")}<b>${esc(cp.title)}</b></span><span style="font-size:13px;color:var(--mute)">${nt ? `Next: ${esc(nt.title)} · ${fmt(nt.due)}` : "All delivered"}</span></div></div>
    </a>`);
  });
  tiles.push(`<div class="tile c4 paper" style="--d:${d++};display:flex;flex-direction:column;gap:14px">
    <div class="lbl">${I("flag", "s")}Next milestone</div>
    ${next ? `<div><div style="font-size:24px;font-weight:700;line-height:1.15">${esc(next.title)}</div><div style="color:#555;font-size:14px;margin-top:4px">${esc(next.prog.nameEn)} · ${fmt(next.date, {weekday: "long", day: "numeric", month: "long"})}</div></div>${countdownHTML("cd")}` : "<div>All milestones met</div>"}
  </div>`);
  tiles.push(`<div class="tile c8" style="--d:${d++}"><div class="lbl" style="margin-bottom:18px">${I("calendar-clock", "s")}Delivery timeline <span style="margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400">${esc(data.project.note || "")}</span></div>${miniTimeline(P)}</div>`);
  tiles.push(`<div class="tile c5" style="--d:${d++}"><div class="lbl">${I("network", "s")}How the system works</div>
    <div class="chain">
      <div class="node m"><div class="ico">${I("radio")}</div>CNNBA master</div><span class="sep">${I("arrow-right", "s")}</span>
      <div class="node"><div class="ico">${I("fingerprint")}</div>Show sub-brand</div><span class="sep">${I("arrow-right", "s")}</span>
      <div class="node"><div class="ico">${I("layout-grid")}</div>Templates</div><span class="sep">${I("arrow-right", "s")}</span>
      <div class="node"><div class="ico">${I("repeat")}</div>Every episode</div>
    </div><p class="txt">Built once, reused weekly: the pod drops content into ready templates, the brand stays consistent across ${P.reduce((a, p) => a + (parseInt(p.shortsPerWeek.split("–").pop()) || 0), 0)}+ shorts a week.</p></div>`);
  tiles.push(`<div class="tile c4" style="--d:${d++}"><div class="sw">
    <div style="background:#050F18"><b>Midnight</b>#050F18</div><div style="background:#F5F2EA;color:#050F18"><b>Paper</b>#F5F2EA</div>
    <div style="background:#00AFAF;color:#050F18"><b>Teal</b>#00AFAF</div><div style="background:#CC0000"><b>Red</b>#CC0000</div></div></div>`);
  tiles.push(`<div class="tile c3 paper type" style="--d:${d++}"><div class="lbl">${I("type", "s")}URW DIN Arabic</div><div class="big" dir="ltr">Aa <span lang="ar">أب</span> 48</div><div style="font-size:13px;color:#555">One typeface for every word and number.</div></div>`);
  $("#app").innerHTML = `<div class="bento">${tiles.join("")}</div>`;
  if (next) startCountdown("cd", next.date);
}

/* ---------------- PROGRAM ---------------- */
let fStat = "all";
function renderProgram(p) {
  document.documentElement.style.setProperty("--pc", p.family.tones[0]);
  const cp = curPhase(p), nt = nextTask(p), ms = msAll([p]), nextMs = ms.find(m => daysTo(m.date) >= 0);
  let d = 0; const t = [];
  t.push(`<section class="tile c8 r2 phead" style="--d:${d++}">
    <div class="band">${p.family.tones.map(c => `<i style="background:${c}"></i>`).join("")}</div>
    <a class="back" href="/cnn">${I("arrow-left", "s")}All programs</a>
    <div class="name ar" lang="ar"><span class="arrow"></span>${esc(p.nameAr)}</div>
    <div class="sub"><div><div class="en">${esc(p.nameEn)}</div><div style="color:var(--mute);font-size:14px;margin-top:4px">${esc(p.tagline)}</div></div>
    <p class="syn ar" lang="ar">${esc(p.synopsisAr)}</p></div>
  </section>`);
  t.push(`<div class="tile c4 ptile-c" style="--d:${d++}"><div class="lbl">${I("gauge", "s")}Identity progress</div><div class="ring big" data-p="${pct(p)}"><b class="num">${pct(p)}%</b></div><div style="font-size:14px;color:var(--soft)"><b class="num">${doneCount(p)}</b> of ${p.tasks.length} delivered</div><span class="pill">${I(cp.icon, "s")}${esc(cp.title)}</span></div>`);
  t.push(`<div class="tile c4 paper" style="--d:${d++};display:flex;flex-direction:column;gap:12px"><div class="lbl">${I("flag", "s")}Next milestone</div>${nextMs ? `<div style="font-size:20px;font-weight:700;line-height:1.2">${esc(nextMs.title)}<div style="font-weight:400;font-size:13px;color:#555;margin-top:2px">${fmt(nextMs.date, {weekday: "long", day: "numeric", month: "long"})}</div></div>${countdownHTML("cd")}` : "All milestones met"}</div>`);
  t.push(`<div class="tile c12" style="--d:${d++}"><div class="lbl">${I("calendar-clock", "s")}Delivery phases · ${fmt(p.phases[0].start)} → ${fmt(p.phases.at(-1).end, {day: "numeric", month: "short", year: "numeric"})}</div>
    <div class="phases">${p.phases.map(ph => {
      const pr = phaseProgress(ph), cls = ph === cp ? "now" : pr >= 1 ? "done" : "";
      return `<div class="phase ${cls}"><div class="ico">${I(ph.icon, "s")}</div><b>${esc(ph.title)}</b><small>${fmt(ph.start)} – ${fmt(ph.end)}</small><div class="bar"><i data-w="${pr * 100}"></i></div></div>`;
    }).join("")}</div>
    <div class="ms-row">${ms.map(m => `<span class="pill" style="${daysTo(m.date) < 0 ? "opacity:.5" : ""}">${I("milestone", "s")}${esc(m.title)} · ${fmt(m.date)}</span>`).join("")}</div></div>`);
  if (p.blueprint) t.push(`<div class="tile c12 deck" style="--d:${d++}">
    <div class="deck-hd"><div class="lbl">${I("presentation", "s")}Show presentation · ${p.blueprint.pages.length} pages</div>
      <div class="deck-act"><a class="pill" href="#deck">${I("eye", "s")}View</a><a class="pill" href="${esc(p.blueprint.pdf)}" target="_blank" rel="noopener">${I("download", "s")}PDF</a></div></div>
    <div class="deck-row"><a class="deck-cover" href="#deck"><img src="${esc(p.blueprint.pages[0])}" alt="" loading="lazy"><div><b>${esc(p.blueprint.title)}</b><small>${esc(p.blueprint.by)} · ${esc(p.blueprint.date)}</small></div></a>
    <div class="deck-strip">${p.blueprint.pages.slice(1).map((src, k) => `<a href="#deck=${k + 1}"><img src="${esc(src)}" alt="Page ${k + 2}" loading="lazy"><span>${k + 2}</span></a>`).join("")}</div></div>
  </div>`);
  t.push(`<div class="tile c4" style="--d:${d++}"><div class="lbl">${I("users", "s")}The pod</div><div class="pod">
    <div><div class="ico">${I("mic", "s")}</div><div><b>${esc(p.host)}</b><small>Host</small></div></div>
    <div><div class="ico">${I("target", "s")}</div><div><b>${esc(p.lead)}</b><small>Show lead</small></div></div>
    <div><div class="ico">${I("video", "s")}</div><div><b>${esc(p.producer)}</b><small>Video producer</small></div></div></div></div>`);
  t.push(`<div class="tile c4" style="--d:${d++}"><div class="lbl">${I("repeat", "s")}Weekly output</div><div class="cad"><div><b class="num">${esc(p.shortsPerWeek)}</b><small>Shorts · 60–90s</small></div><div><b class="num">${esc(p.carouselsPerWeek)}</b><small>Carousels</small></div></div><div style="display:flex;gap:8px;align-items:center;font-size:13px;color:var(--soft)">${I("smartphone", "s")}${esc(p.homes)}</div></div>`);
  t.push(`<div class="tile c4 paper" style="--d:${d++}"><div class="lbl">${I("swatch-book", "s")}${esc(p.family.name)}</div><div class="fam">${p.family.tones.map(c => `<i style="background:${c}" title="${c}"></i>`).join("")}</div><div style="display:flex;justify-content:space-between;font-size:12px;color:#666;margin-top:8px">${p.family.tones.map(c => `<span>${c}</span>`).join("")}</div></div>`);
  $("#app").innerHTML = `<div class="bento">${t.join("")}</div>
    <div class="sec"><h2>Deliverables</h2><div class="seg" id="fStatus"></div></div>
    <div class="bento" id="tasks"></div>
    <div class="sec"><h2>Show DNA</h2></div>
    <div class="bento">
      <div class="tile c5" style="--d:1"><div class="lbl">${I("users", "s")}Audience</div><p class="txt">${esc(p.audience)}</p><div class="lbl" style="margin-top:18px">${I("megaphone", "s")}Tone &amp; voice</div><p class="txt">${esc(p.tone)}</p></div>
      <div class="tile c4" style="--d:2"><div class="lbl">${I("eye", "s")}Look</div><div class="pills" style="margin-top:14px">${p.look.map(l => `<span class="pill">${I("sparkles", "s")}${esc(l)}</span>`).join("")}</div></div>
      <div class="tile c3" style="--d:3"><div class="lbl">${I("activity", "s")}Episode anatomy</div><div class="anat">${p.anatomy.map((a, k) => `<div><span>${k + 1}</span>${esc(a)}</div>`).join("")}</div></div>
    </div>`;
  renderTasks(p);
  if (nextMs) startCountdown("cd", nextMs.date);
  requestAnimationFrame(() => setTimeout(() => document.querySelectorAll(".phase .bar i").forEach(i => i.style.width = i.dataset.w + "%"), 400));
}
function renderTasks(p) {
  const present = ORDER.filter(s => p.tasks.some(t => t.status === s));
  $("#fStatus").innerHTML = [["all", `All ${p.tasks.length}`], ...present.map(s => [s, STATUS[s].label])].map(([k, l]) => `<button data-k="${k}" class="${fStat === k ? "on" : ""}">${esc(l)}</button>`).join("");
  const list = p.tasks.map((t, i) => ({...t, idx: i})).filter(t => fStat === "all" || t.status === fStat);
  $("#tasks").innerHTML = list.map((t, k) => {
    const img = (t.previews || []).find(x => x.type === "image" || x.poster);
    const feat = fStat === "all" && (t.status === "in-progress" || t.status === "review");
    const [w, h] = (t.ratio || "16/9").split("/").map(Number);
    return `<button class="tile link c3 task ${img ? "has-img" : ""} ${feat ? "feat c6" : ""}" style="--d:${k}" data-key="${p.id}/${t.id}">
      ${img ? `<div class="bgimg" style="background-image:url('${esc(img.poster || img.src)}')"></div>` : ""}
      <div class="top2"><div class="ico">${I(t.icon)}</div>${statusHTML(t.status)}</div>
      <div><div class="no">${String(t.idx + 1).padStart(2, "0")} · ${esc(p.phases.find(x => x.key === t.phase)?.title || "")}</div><h3>${esc(t.title)}</h3>${feat ? `<p class="txt" style="font-size:14px">${esc(t.description)}</p>` : ""}</div>
      <div class="ft"><span class="ratio"><i style="width:${Math.round(12 * w / Math.max(w, h))}px;height:${Math.round(12 * h / Math.max(w, h))}px"></i>${esc(t.format || "")}</span><span class="num">${I("calendar", "s").replace('class="i s"', 'class="i s" style="vertical-align:-3px;margin-right:4px"')}${fmt(t.due)}</span></div>
    </button>`;
  }).join("");
}
document.addEventListener("click", e => {
  const b = e.target.closest("#fStatus button"); if (b) { fStat = b.dataset.k; renderTasks(P.find(p => p.id === pageProg)); return; }
  const c = e.target.closest(".task[data-key]"); if (c) location.hash = "task=" + c.dataset.key.split("/")[1];
});

/* ---------------- MODAL ---------------- */
const modal = $("#modal"); let cur = null;
function mediaHTML(m) {
  if (m.type === "video") return `<video src="${esc(m.src)}" ${m.poster ? `poster="${esc(m.poster)}"` : ""} controls playsinline preload="metadata"></video>`;
  if (m.type === "embed") return `<iframe src="${esc(m.src)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  if (m.type === "link") return `<div class="phframe"><b>${esc(m.caption || "External file")}</b><a class="btn solid" href="${esc(m.src)}" target="_blank" rel="noopener">Open ${I("external-link", "s")}</a></div>`;
  return `<img src="${esc(m.src)}" alt="${esc(m.caption || "")}">`;
}
function showSlide(i) {
  const pv = cur.previews || [];
  if (!pv.length) {
    const [w, h] = (cur.ratio || "16/9").split("/").map(Number);
    $("#mView").innerHTML = `<div class="phframe" style="aspect-ratio:${w}/${h};width:min(100%,${w >= h ? 560 : 300}px);max-height:100%"><div class="ico">${I(cur.icon, "l")}</div><small>${cur.ratio ? cur.ratio.replace("/", " : ") : ""}</small><b>${cur.status === "upcoming" ? "Preview will appear here" : "Work in progress — preview soon"}</b><small>${esc(cur.format || "")}</small></div>`;
    $("#mCap").textContent = ""; $("#mStrip").innerHTML = ""; return;
  }
  $("#mView").innerHTML = mediaHTML(pv[i]);
  $("#mCap").textContent = pv[i].caption || "";
  $("#mStrip").innerHTML = pv.length > 1 ? pv.map((m, k) => `<button class="${k === i ? "on" : ""}" data-i="${k}">${m.type === "image" || m.poster ? `<img src="${esc(m.poster || m.src)}" alt="">` : esc(m.type)}</button>`).join("") : "";
}
$("#mStrip").addEventListener("click", e => { const b = e.target.closest("button"); if (b) showSlide(+b.dataset.i); });
function openTask(tid) {
  const p = P.find(x => x.id === pageProg); const t = p?.tasks.find(x => x.id === tid);
  if (!t) return closeModal(true);
  cur = t; const ph = p.phases.find(x => x.key === t.phase);
  $("#mTags").innerHTML = `<div class="ico">${I(t.icon)}</div>${statusHTML(t.status)}`;
  $("#mTitle").textContent = t.title;
  $("#mDesc").textContent = t.description;
  const si = ORDER.indexOf(t.status);
  $("#mStatus").innerHTML = `<div class="steps">${ORDER.map((s, k) => `<i class="${k <= si ? "on" : ""}"></i>`).join("")}</div><div class="steps-l">${ORDER.map(s => `<span>${STATUS[s].label}</span>`).join("")}</div>`;
  $("#mKv").innerHTML = `
    <div>${I(ph?.icon || "compass", "s")}<div><small>Phase</small><span>${esc(ph?.title || "")}</span></div></div>
    <div>${I("calendar", "s")}<div><small>Due</small><span class="num">${fmt(t.due, {weekday: "short", day: "numeric", month: "short"})}</span></div></div>
    <div>${I("image", "s")}<div><small>Format</small><span>${esc(t.format || "—")}</span></div></div>
    <div>${I("eye", "s")}<div><small>Previews</small><span class="num">${(t.previews || []).length || "None yet"}</span></div></div>`;
  let x = "";
  if (t.notes?.length) x += `<div><h4>Notes</h4><ul>${t.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>`;
  if (t.id === "brief") x += `<div><h4>Synopsis</h4><p class="ar" lang="ar" style="margin:0;font-size:17px;line-height:1.8">${esc(p.synopsisAr)}</p></div><div><h4>Audience</h4><p class="desc" style="margin:0">${esc(p.audience)}</p></div><div><h4>Tone</h4><p class="desc" style="margin:0">${esc(p.tone)}</p></div>`;
  if (t.id === "color-type") x += `<div><h4>${esc(p.family.name)}</h4><div style="display:flex;gap:8px">${p.family.tones.map(c => `<span style="flex:1;height:44px;border-radius:10px;background:${c}"></span>`).join("")}</div></div>`;
  if (t.files?.length) x += `<div><h4>Files</h4><div class="pills">${t.files.map(f => `<a class="pill" href="${esc(f.src)}" target="_blank" rel="noopener">${I("download", "s")}${esc(f.label)}</a>`).join("")}</div></div>`;
  $("#mExtra").innerHTML = `<div style="display:flex;flex-direction:column;gap:16px">${x}</div>`;
  showSlide(0);
  if (!modal.classList.contains("open")) { modal.classList.add("open"); document.body.style.overflow = "hidden"; }
}
function step(dir) { if (cur?.id === "__deck") { const n = cur.previews.length, i = (+(location.hash.split("=")[1] || 0) + dir + n) % n; location.hash = "deck=" + i; return; } const p = P.find(x => x.id === pageProg); const i = p.tasks.findIndex(x => x.id === cur.id); location.hash = "task=" + p.tasks[(i + dir + p.tasks.length) % p.tasks.length].id; }
function closeModal(silent) { modal.classList.remove("open"); document.body.style.overflow = ""; if (!silent && location.hash) history.replaceState(null, "", location.pathname); }
$("#mPrev").onclick = () => step(-1); $("#mNext").onclick = () => step(1); $("#mClose").onclick = () => closeModal();
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
addEventListener("keydown", e => { if (!modal.classList.contains("open")) return; if (e.key === "Escape") closeModal(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
function openDeck(n) {
  const p = P.find(x => x.id === pageProg); if (!p?.blueprint) return closeModal(true);
  cur = {id: "__deck", icon: "presentation", status: "delivered", previews: p.blueprint.pages.map((src, k) => ({type: "image", src, caption: `Page ${k + 1} of ${p.blueprint.pages.length}`}))};
  $("#mTags").innerHTML = `<div class="ico">${I("presentation")}</div><span class="status delivered" style="--c:var(--s-delivered)">Client document</span>`;
  $("#mTitle").textContent = p.blueprint.title;
  $("#mDesc").textContent = "The show blueprint this identity is built on: format, audience, look, workflow and KPIs.";
  $("#mStatus").innerHTML = "";
  $("#mKv").innerHTML = `<div>${I("file-text", "s")}<div><small>Prepared by</small><span>${esc(p.blueprint.by)}</span></div></div><div>${I("calendar", "s")}<div><small>Last update</small><span>${esc(p.blueprint.date)}</span></div></div>`;
  $("#mExtra").innerHTML = `<a class="btn solid" style="width:fit-content" href="${esc(p.blueprint.pdf)}" target="_blank" rel="noopener">${I("download", "s")}Download PDF</a>`;
  showSlide(Math.min(n || 0, p.blueprint.pages.length - 1));
  if (!modal.classList.contains("open")) { modal.classList.add("open"); document.body.style.overflow = "hidden"; }
}
function route() { const h = decodeURIComponent(location.hash); if (pageProg && h.startsWith("#task=")) openTask(h.slice(6)); else if (pageProg && h.startsWith("#deck")) openDeck(+(h.split("=")[1] || 0)); else if (modal.classList.contains("open")) closeModal(true); }

/* ---------------- boot ---------------- */
if (pageProg) { const p = P.find(x => x.id === pageProg); if (p) renderProgram(p); } else renderHub();
addEventListener("hashchange", route); route();

// share button
$("#share")?.addEventListener("click", async () => {
  const url = location.origin + location.pathname;
  try { if (navigator.share) await navigator.share({title: document.title, url}); else { await navigator.clipboard.writeText(url); toast("Link copied"); } } catch (e) {}
});
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }

// counters + rings
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-count]").forEach(el => {
  if (RM) { el.textContent = el.dataset.count; return; }
  const to = +el.dataset.count, t0 = performance.now(), dur = 1100;
  const f = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
});
setTimeout(() => document.querySelectorAll(".ring[data-p]").forEach(r => r.style.setProperty("--p", r.dataset.p)), 300);

// cursor spotlight
document.addEventListener("pointermove", e => {
  const t = e.target.closest?.(".tile"); if (!t) return;
  const r = t.getBoundingClientRect(); t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px");
});
})();
