/* map 4 ram control — settings page helpers (settings.html only).
   1) a character count under every text field of the settings page: «45 / 200», orange near the limit, red at it. */
(function(){
  "use strict";
  var SEL = 'input[type="text"], input:not([type]), input[type="url"], textarea';
  function skip(el){ return el.closest("#egcLogin") || el.type === "search" || /Q$/.test(el.id || "") || el.dataset.egcNoCount != null; }
  function paint(el){
    var c = el.__egcCnt; if (!c) return;
    var n = (el.value || "").length, mx = +el.getAttribute("maxlength") || 0;
    c.textContent = mx > 0 ? n + " / " + mx : String(n);
    c.className = "egc-cnt" + (mx > 0 && n >= mx ? " full" : mx > 0 && n >= 0.9 * mx ? " near" : "");
  }
  function attach(el){
    if (el.__egcCnt || skip(el)) return;
    var c = document.createElement("span"); c.setAttribute("aria-hidden", "true"); el.__egcCnt = c;
    el.insertAdjacentElement("afterend", c); paint(el);
  }
  function scan(root){ if (!root || !root.querySelectorAll) return; if (root.matches && root.matches(SEL)) attach(root); root.querySelectorAll(SEL).forEach(attach); }
  document.addEventListener("input", function(e){ if (e.target && e.target.__egcCnt) paint(e.target); }, true);
  document.addEventListener("change", function(e){ if (e.target && e.target.__egcCnt) paint(e.target); }, true);
  /* values written by the page itself (a Google Maps link filling the coordinates, a form opened on a project) */
  setInterval(function(){ document.querySelectorAll(SEL).forEach(function(el){ if (el.__egcCnt) { if (el.__egcLast !== el.value) { el.__egcLast = el.value; paint(el); } } else if (el.isConnected) attach(el); }); }, 700);
  new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){ if (n.nodeType === 1) scan(n); }); }); }).observe(document.documentElement, {childList: true, subtree: true});
  var st = document.createElement("style");
  st.textContent = ".egc-cnt{display:block;margin-top:.25rem;font-size:.72rem;line-height:1.2;color:#7d8c9a;text-align:left;direction:ltr;font-variant-numeric:tabular-nums}" +
    ".egc-cnt.near{color:#d9822b}.egc-cnt.full{color:#c8402a;font-weight:700}";
  document.head.appendChild(st);
})();
