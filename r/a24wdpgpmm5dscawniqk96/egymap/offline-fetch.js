/* offline package (file://): the browser will not fetch() files beside the page, so each one ships as <file>.js that hands
   its bytes over (__offPut); fetch() of a local path is answered from it. A Range header gets a 206 slice (the photo packs are
   read picture by picture, as on the hub), and only the last 6 packs stay decoded in memory. */
(function(){
  /* hosted copy (Aroma Hub): the same wrapped files are used over https, so the package runs online exactly as it does from a folder */
  var PEND = {}, KEEP = [], BYTES = {}, F = window.fetch.bind(window), MAXK = 6;
  var TYPES = {json: "application/json", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", svg: "image/svg+xml", txt: "text/plain", bin: "application/octet-stream"};
  window.__offPut = function(k, b64){ var p = PEND[k]; if (p && !p.done) { p.done = true; p.res(b64); } };
  function dec(b){ var bin = atob(b), n = bin.length, u8 = new Uint8Array(n); for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i); return u8; }
  function keep(k, u8){ if (!/\.bin$/.test(k)) return; BYTES[k] = u8; var i = KEEP.indexOf(k); if (i >= 0) KEEP.splice(i, 1); KEEP.push(k); while (KEEP.length > MAXK) delete BYTES[KEEP.shift()]; }
  function load(k){                       /* one script per file at a time; every caller waiting on it gets the same bytes */
    if (BYTES[k]) { keep(k, BYTES[k]); return Promise.resolve(BYTES[k]); }
    var p = PEND[k]; if (p) return p.pr;
    p = PEND[k] = {done: false}; p.pr = new Promise(function(res, rej){ p.res = function(b){ var u = dec(b); keep(k, u); res(u); }; p.rej = rej; });
    var s = document.createElement("script"); s.src = k.split("/").map(encodeURIComponent).join("/") + ".js"; s.async = true;
    var end = function(){ s.remove(); if (!p.done) { p.done = true; p.rej(new TypeError("offline: missing " + k)); } setTimeout(function(){ if (PEND[k] === p) delete PEND[k]; }, 0); };
    s.onload = end; s.onerror = end; document.head.appendChild(s);
    return p.pr;
  }
  function hdr(init, input){ var h = (init && init.headers) || (input && input.headers); if (!h) return null;
    if (typeof h.get === "function") return h.get("Range") || h.get("range"); return h.Range || h.range || null; }
  window.fetch = function(input, init){
    var u = typeof input === "string" ? input : (input && input.url) || String(input);
    if (/^(blob|data):/i.test(u)) return F(input, init);
    var abs = new URL(u, location.href); if (abs.origin !== location.origin) return F(input, init);
    var base = location.href.split(/[?#]/)[0].replace(/[^\/]*$/, ""), href = abs.href.split(/[?#]/)[0];
    if (href.indexOf(base) !== 0) return location.protocol === "file:" ? Promise.reject(new TypeError("offline: " + u)) : F(input, init);
    var k = decodeURIComponent(href.slice(base.length)), rg = hdr(init, input);
    var type = TYPES[(k.split(".").pop() || "").toLowerCase()] || "application/octet-stream";
    return load(k).then(function(u8){
      var m = rg && /bytes=(\d+)-(\d*)/.exec(rg);
      if (m) { var a = +m[1], b = m[2] ? Math.min(+m[2], u8.length - 1) : u8.length - 1;
        return new Response(u8.slice(a, b + 1), {status: 206, headers: {"content-type": type, "content-range": "bytes " + a + "-" + b + "/" + u8.length}}); }
      return new Response(u8, {status: 200, headers: {"content-type": type}}); });
  };
})();
