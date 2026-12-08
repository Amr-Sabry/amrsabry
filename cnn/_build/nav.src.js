/* Shared CNN header for every /cnn page: logo, section tabs (cnn/nav.json) and the latest-update bar (cnn/updates.json).
   GENERATED into cnn/nav.js by cnn/_build/build.py (it inlines the icon sprite). Include on any page with:
   <link rel="stylesheet" href="/cnn/nav.css"><script src="/cnn/nav.js" defer></script>
   Tabs and updates are fetched live, so editing those JSON files needs no rebuild (a new icon does). */
(async function () {
  if (document.querySelector(".cnnnav")) return;
  const SPRITE = `__SPRITE__`;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const I = n => `<svg class="ni" aria-hidden="true"><use href="#ni-${n}"/></svg>`;
  const norm = p => (p || "/").split("#")[0].replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  const here = norm(location.pathname);
  const get = u => fetch(u, {cache: "no-store"}).then(r => r.json()).catch(() => null);
  const [nav, upd] = await Promise.all([get("/cnn/nav.json"), get("/cnn/updates.json")]);
  const tabs = nav?.tabs || [{label: "Overview", href: "/cnn", icon: "layout-grid"}];
  const ups = (upd?.updates || []).slice().sort((a, b) => b.at.localeCompare(a.at));
  const ago = iso => {
    const s = (Date.now() - new Date(iso)) / 1000;
    if (s < 60) return "just now"; if (s < 3600) return Math.floor(s / 60) + " min ago";
    if (s < 86400) return Math.floor(s / 3600) + " h ago"; if (s < 7 * 86400) return Math.floor(s / 86400) + " d ago";
    return new Date(iso).toLocaleDateString("en-GB", {day: "numeric", month: "short"});
  };
  const recent = h => ups.some(u => norm(u.page) === norm(h) && Date.now() - new Date(u.at) < 864e5);
  const L = ups[0];
  const el = document.createElement("header");
  el.className = "cnnnav";
  el.innerHTML = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SPRITE}</svg>
  <div class="nw nrow">
    <a class="nlogo" href="/cnn" aria-label="CNN Business Arabic · Overview"><img src="/cnn/img/cnnba-logo-dark.png" alt="CNN الاقتصادية"></a>
    <nav class="ntabs" aria-label="Sections">${tabs.map(t => `<a class="ntab ${norm(t.href) === here ? "on" : ""}" href="${esc(t.href)}" ${norm(t.href) === here ? 'aria-current="page"' : ""}>${I(t.icon || "layout-grid")}<span>${esc(t.label)}</span>${recent(t.href) && norm(t.href) !== here ? '<i class="ndot" title="Updated in the last 24 h"></i>' : ""}</a>`).join("")}</nav>
    <button class="nshare" type="button">${I("share-2")}<b>Share</b></button>
  </div>
  ${L ? `<div class="nupd"><div class="nw">
    <span class="nlive"><span>Latest update</span></span>
    <a class="nlast" href="${esc(L.page)}"><span class="ntype ${esc(L.type || "update")}">${esc(L.type || "update")}</span><b>${esc(L.title)}</b><span class="npage">${I(L.icon || "history")}${esc(L.pageLabel || "")}</span><span class="ndet">${esc(L.detail || "")}</span></a>
    <span class="ntime">${ago(L.at)}</span>
    <button class="nall" type="button" aria-expanded="false">All updates ${I("chevron-down")}</button>
  </div></div>
  <div class="npanel" role="dialog" aria-label="All updates">${ups.slice(0, 20).map(u => `<a class="nitem" href="${esc(u.page)}"><span class="nic">${I(u.icon || "history")}</span><span><span class="nt"><b>${esc(u.title)}</b><small>${ago(u.at)}</small></span><p>${esc(u.detail || "")}</p><span class="ntype ${esc(u.type || "update")}">${esc(u.type || "update")}</span><span class="np">${esc(u.pageLabel || u.page)}</span></span></a>`).join("")}</div>` : ""}`;
  document.body.prepend(el);
  // hide any older page-level top bar the page still carries
  document.querySelectorAll("body > header.top").forEach(h => h.remove());
  const btn = el.querySelector(".nall");
  btn?.addEventListener("click", e => { e.stopPropagation(); const o = el.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!el.contains(e.target)) el.classList.remove("open"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") el.classList.remove("open"); });
  el.querySelector(".nshare").addEventListener("click", async () => {
    const url = location.origin + location.pathname;
    try { if (navigator.share) await navigator.share({title: document.title, url}); else { await navigator.clipboard.writeText(url); const b = el.querySelector(".nshare b"); if (b) { b.textContent = "Copied"; setTimeout(() => b.textContent = "Share", 1600); } } } catch (e) {}
  });
  el.querySelector(".ntab.on")?.scrollIntoView({inline: "center", block: "nearest"});
})();
