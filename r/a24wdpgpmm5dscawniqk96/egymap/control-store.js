/* map 4 ram control — the save folder (data/).
   data/control-data.js (window.EG_CONTROL_DATA) holds this copy's saved settings: projects, coordinates, model files, show scenario, logos,
   and the list of photos and videos kept in data/media. Both pages load it before the map program and copy it into this browser's storage
   whenever the folder has changed since they last took it in. settings.html writes every change back into the folder (Chrome's File System
   Access API: the folder is chosen once and remembered). The map page reloads by itself when the settings page saves in the same browser. */
(function(){
  "use strict";
  var KEYS = ["egc-admin-v1", "egc-show-v1", "egc-logos-v1", "egc-photos-v1", "egc-lists-v1"], AP = "egc-applied", MAP = "egc-media-applied", ST = "egc-stamp", UNS = "egc-unsaved";
  var LS = null; try { LS = window.localStorage; } catch (e) {}
  var D = window.EG_CONTROL_DATA || null, ADMIN = !!window.EG_ADMIN_PAGE;
  var rawSet = Storage.prototype.setItem, rawDel = Storage.prototype.removeItem, rawGet = Storage.prototype.getItem;
  function get(k){ try { return rawGet.call(LS, k); } catch (e) { return null; } }
  function put(k, v){ try { if (v == null) rawDel.call(LS, k); else rawSet.call(LS, k, String(v)); } catch (e) {} }
  var CTL = window.EGC_STORE = {data: D, ready: false};

  /* 1 — folder → this browser */
  if (D && D.stamp && LS && get(AP) !== D.stamp) {
    KEYS.forEach(function(k){ put(k, D.ls && Object.prototype.hasOwnProperty.call(D.ls, k) ? D.ls[k] : null); }); put(AP, D.stamp); }
  function idb(name, up){ return new Promise(function(res){ try { var rq = indexedDB.open(name, 1); rq.onupgradeneeded = function(){ up(rq.result); };
    rq.onsuccess = function(){ res(rq.result); }; rq.onerror = function(){ res(null); }; } catch (e) { res(null); } }); }
  function mediaDb(){ return idb("egc-media", function(db){ var s = db.createObjectStore("m", {keyPath: "id", autoIncrement: true}); s.createIndex("pid", "pid"); }); }
  function txDone(tx){ return new Promise(function(r){ tx.oncomplete = r; tx.onerror = r; tx.onabort = r; }); }
  CTL.mediaIn = (D && D.mediaStamp && get(MAP) !== D.mediaStamp) ? mediaDb().then(function(db){ if (!db) return;
    var tx = db.transaction("m", "readwrite"); tx.objectStore("m").clear();
    return txDone(tx).then(function(){ return (D.media || []).reduce(function(p, e){ return p.then(function(){
      return fetch("data/media/" + e.f).then(function(r){ return r.blob(); }).then(function(b){ var t = db.transaction("m", "readwrite");
        t.objectStore("m").put({id: e.id, pid: e.pid, type: e.type, name: e.name, blob: new Blob([b], {type: e.type || b.type})}); return txDone(t); }).catch(function(){}); }); }, Promise.resolve()); })
    .then(function(){ put(MAP, D.mediaStamp); }); }) : Promise.resolve();

  /* 2 — the map page follows the settings page */
  if (!ADMIN) { addEventListener("storage", function(e){ if (e.key === ST && e.newValue) setTimeout(function(){ location.reload(); }, 400); }); return; }

  /* 3 — settings page: every change goes to the folder */
  var dir = null, dirty = !!get(UNS), mdirty = !!get(UNS), timer = 0, chain = Promise.resolve(), last = null;
  Storage.prototype.setItem = function(k, v){ rawSet.call(this, k, v); if (this === LS && KEYS.indexOf(k) >= 0) mark(); };
  Storage.prototype.removeItem = function(k){ rawDel.call(this, k); if (this === LS && KEYS.indexOf(k) >= 0) mark(); };
  function mark(m){ dirty = true; if (m) mdirty = true; put(UNS, "1"); chip("wait"); clearTimeout(timer); timer = setTimeout(flush, 300); }
  function flush(){ clearTimeout(timer); chain = chain.then(write, write); return chain; }
  window.__egCtlFlush = flush; window.__egCtlMedia = function(){ mark(true); };
  async function writeFile(d, name, data){ var fh = await d.getFileHandle(name, {create: true}), w = await fh.createWritable(); await w.write(data); await w.close(); }
  function b64(blob){ return new Promise(function(res, rej){ var r = new FileReader(); r.onload = function(){ var s = String(r.result); res(s.slice(s.indexOf(",") + 1)); }; r.onerror = rej; r.readAsDataURL(blob); }); }
  async function writeOff(d, key, name, blob){ await writeFile(d, name, new Blob(["__offPut(" + JSON.stringify(key) + ",\"", await b64(blob), "\");"], {type: "text/javascript"})); }
  async function names(d){ var a = []; for await (var e of d.values()) if (e.kind === "file") a.push(e.name); return a; }
  function hash(s){ var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + "-" + s.length; }
  async function syncMedia(){
    var db = await mediaDb(), rows = !db ? [] : await new Promise(function(res){ var rq = db.transaction("m").objectStore("m").getAll(); rq.onsuccess = function(){ res(rq.result || []); }; rq.onerror = function(){ res([]); }; });
    var md = await dir.getDirectoryHandle("media", {create: true}), have = await names(md), want = {};
    var list = rows.map(function(r){ var ext = (String(r.name || "").split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || (/video/.test(r.type) ? "mp4" : "jpg");
      var e = {id: r.id, pid: r.pid, type: r.type || (r.blob && r.blob.type) || "", name: r.name || "", f: "m" + r.id + "-p" + r.pid + "." + ext}; want[e.f + ".js"] = r; return e; });
    for (var i = 0; i < list.length; i++) if (have.indexOf(list[i].f + ".js") < 0) await writeOff(md, "data/media/" + list[i].f, list[i].f + ".js", want[list[i].f + ".js"].blob);
    for (var j = 0; j < have.length; j++) if (!want[have[j]]) { try { await md.removeEntry(have[j]); } catch (e) {} }
    return {list: list, stamp: hash(JSON.stringify(list))};
  }
  async function write(){
    if (!dirty) return true; if (!dir) { chip("off"); return false; }
    try { dirty = false; var ls = {}; KEYS.forEach(function(k){ var v = get(k); if (v != null) ls[k] = v; });
      var md = (mdirty || !D || !D.mediaStamp) ? await syncMedia() : {list: D.media || [], stamp: D.mediaStamp}; mdirty = false;
      var now = new Date(), data = {v: 1, folder: D && D.folder, stamp: now.toISOString() + "." + Math.random().toString(36).slice(2, 7), saved: now.toISOString(), ls: ls, media: md.list, mediaStamp: md.stamp};
      await writeFile(dir, "control-data.js", "/* map 4 ram control — saved settings of this copy, written by settings.html. Do not edit by hand. */\nwindow.EG_CONTROL_DATA = " + JSON.stringify(data) + ";\n");
      D = CTL.data = data; put(AP, data.stamp); put(MAP, data.mediaStamp); put(UNS, null); put(ST, data.stamp); last = now; chip("ok"); return true;
    } catch (e) { dirty = true; console.warn("control: save", e); chip("err"); return false; }
  }
  /* model files: raw copy + a script copy the map reads offline (offline-fetch.js) */
  window.__egCtlPutModel = async function(name, buf){ if (!dir) throw new Error("folder"); var md = await dir.getDirectoryHandle("models", {create: true});
    await writeFile(md, name, new Blob([buf])); await writeOff(md, "data/models/" + name, name + ".js", new Blob([buf])); };
  /* any other file (Settings → «الصور»: data/photos/<sha>.<ext>) */
  window.__egCtlPutFile = async function(sub, name, blob){ if (!dir) throw new Error("folder"); var d = await dir.getDirectoryHandle(sub, {create: true});
    await writeFile(d, name, blob); await writeOff(d, "data/" + sub + "/" + name, name + ".js", blob); };
  window.__egCtlDelModel = async function(name){ try { var md = await dir.getDirectoryHandle("models"); try { await md.removeEntry(name); } catch (e) {} try { await md.removeEntry(name + ".js"); } catch (e) {} } catch (e) {} };

  /* the folder: chosen once (the data folder inside «map 4 ram control»), remembered in this browser */
  function kv(){ return idb("egc-control", function(db){ db.createObjectStore("kv"); }); }
  async function saveH(h){ var db = await kv(); if (!db) return; var tx = db.transaction("kv", "readwrite"); tx.objectStore("kv").put(h, "dir"); await txDone(tx); }
  async function loadH(){ var db = await kv(); if (!db) return null; return new Promise(function(r){ var rq = db.transaction("kv").objectStore("kv").get("dir"); rq.onsuccess = function(){ r(rq.result || null); }; rq.onerror = function(){ r(null); }; }); }
  async function hasFile(d, n){ try { await d.getFileHandle(n); return true; } catch (e) { return false; } }
  async function check(h){
    var d = h; if (!(await hasFile(d, "control-data.js"))) { var sub = null; try { sub = await d.getDirectoryHandle("data"); } catch (e) {} if (sub && await hasFile(sub, "control-data.js")) d = sub; else throw new Error("wrong"); }
    var txt = await (await (await d.getFileHandle("control-data.js")).getFile()).text(), m = /"folder":\s*"([^"]+)"/.exec(txt);
    if (D && D.folder && (!m || m[1] !== D.folder)) throw new Error("other"); return d; }
  async function use(h){ dir = await check(h); CTL.ready = true; chip(dirty ? "wait" : "ok"); if (dirty) flush(); return "ok"; }
  CTL.supported = typeof window.showDirectoryPicker === "function";
  CTL.resume = async function(){ if (!CTL.supported) return "unsupported"; var h = await loadH(); if (!h) return "none";
    try { if ((await h.queryPermission({mode: "readwrite"})) === "granted") return await use(h); } catch (e) { return "none"; } return "ask"; };
  CTL.ask = async function(){ var h = await loadH(); if (!h) return "none"; if ((await h.requestPermission({mode: "readwrite"})) !== "granted") return "denied"; try { return await use(h); } catch (e) { return e.message === "other" ? "other" : "wrong"; } };
  CTL.pick = async function(){ var h; try { h = await window.showDirectoryPicker({id: "egc-data", mode: "readwrite"}); } catch (e) { return "cancel"; }
    try { await use(h); } catch (e) { return e.message === "other" ? "other" : "wrong"; } try { await saveH(h); } catch (e) {} return "ok"; };

  /* status strip at the bottom of the settings page */
  var chipEl = null, chipState = "off";
  function chip(st){ chipState = st; if (!chipEl) return;
    var t = {ok: "✓ محفوظ في فولدر data" + (last ? " · " + last.toLocaleTimeString("ar-EG", {hour: "2-digit", minute: "2-digit"}) : ""), wait: "… جارٍ الحفظ في فولدر data",
      err: "⚠ تعذّر الحفظ في فولدر data — اضغط لإعادة الربط", off: "⚠ فولدر الحفظ غير متصل — اضغط لربطه"}[st];
    chipEl.textContent = t; chipEl.className = "egc-chip " + st; }
  function mountChip(){ if (chipEl || !document.body) return; chipEl = document.createElement("button"); chipEl.type = "button"; document.body.appendChild(chipEl); chip(chipState);
    chipEl.addEventListener("click", async function(){ if (chipState !== "err" && chipState !== "off") return; var r = await CTL.ask(); if (r !== "ok") r = await CTL.pick(); if (r === "ok") flush(); }); }
  CTL.mountChip = mountChip;
})();
