/* CNNBA · Kashida justification engine
 * Justifies Arabic lines by inserting tatweel (U+0640) at the joints where
 * Arabic calligraphy allows it, instead of widening word spaces.
 * Any leftover smaller than one tatweel is spread over the word gaps.
 *
 *   const L = Kashida.layout(text, { measure, width, maxPerSite, lastLine, wrap })
 *   L.lines -> [{ words:[...], text, natural, width, extra, kashidas, justified }]
 *
 * measure(str) must return the rendered width in px for the current font.
 */
(function (root) {
  'use strict';
  var TATWEEL = 'ـ';
  var MARK = /[ؐ-ًؚ-ٰٟۖ-ۜ۟-۪ۤۧۨ-ۭ]/;
  var LETTER = /[ؠ-يـٮ-ۓەۮۯۺ-ۼۿ]/;
  // letters that join only to the previous letter (never to the next one)
  var RIGHT_ONLY = 'آأؤإاةدذرزوٱٲٳٵٶٷڈډڊڋڌڍڎڏڐڑڒړڔڕږڗژڙۀۃۄۅۆۇۈۉۊۋۍۏےۓەۮۯ';
  var NON_JOIN = 'ء';
  var ALEFS = 'آأإاٱ';
  var LAM = 'ل';

  function isLetter(c) { return LETTER.test(c); }
  function joinsNext(c) { return isLetter(c) && RIGHT_ONLY.indexOf(c) < 0 && NON_JOIN.indexOf(c) < 0; }
  function joinsPrev(c) { return isLetter(c) && NON_JOIN.indexOf(c) < 0; }

  // Priority of a kashida site between letter a and the following letter b
  // (1 = best). Follows the classical order used by Arabic typesetters.
  function priority(a, b, bFinal, aInitial) {
    if (b === TATWEEL) return 0;                       // user already put a kashida here
    if ('سشصض'.indexOf(a) >= 0) return 1;        // after seen / sad
    if (bFinal && 'ةهدذ'.indexOf(b) >= 0) return 2; // before final taa marbuta, haa, dal
    if (bFinal && 'اأإآطظلكگ'.indexOf(b) >= 0) return 3; // final alef, tah, lam, kaf
    if (bFinal && 'وؤرزعغقفم'.indexOf(b) >= 0) return 4; // final waw, reh, ain, qaf, feh, meem
    if (!bFinal) return aInitial ? 6 : 5;              // medial joints
    return 7;                                          // before final yeh / noon / beh: last resort
  }

  // Best kashida site of one word: { at: insert index, p: priority } or null
  function sites(word) {
    var L = [];                                        // letters: {c, i (index), end (index after its marks)}
    for (var i = 0; i < word.length; i++) {
      var c = word[i];
      if (MARK.test(c)) { if (L.length) L[L.length - 1].end = i + 1; continue; }
      if (isLetter(c)) L.push({ c: c, i: i, end: i + 1 });
      else L.push({ c: c, i: i, end: i + 1, other: true });
    }
    var out = [];
    for (var k = 0; k < L.length - 1; k++) {
      var a = L[k], b = L[k + 1];
      if (a.other || b.other) continue;
      if (a.c === TATWEEL) continue;
      if (!joinsNext(a.c) || !joinsPrev(b.c)) continue;
      if (a.c === LAM && ALEFS.indexOf(b.c) >= 0) continue;          // never break the lam-alef ligature
      var bFinal = true;
      for (var m = k + 2; m < L.length; m++) if (!L[m].other && L[m].c !== TATWEEL) { bFinal = false; break; }
      if (b.c === TATWEEL) bFinal = false;
      var aInitial = k === 0 || L[k - 1].other || !joinsNext(L[k - 1].c);
      out.push({ at: a.end, p: priority(a.c, b.c, bFinal, aInitial) });
    }
    out.sort(function (x, y) { return x.p - y.p || y.at - x.at; });
    return out;
  }

  function insertAt(word, at, n) {
    return n ? word.slice(0, at) + TATWEEL.repeat(n) + word.slice(at) : word;
  }

  // Wrap a paragraph greedily to width
  function wrap(words, width, measure) {
    var lines = [], cur = [];
    for (var i = 0; i < words.length; i++) {
      var next = cur.concat(words[i]);
      if (cur.length && measure(next.join(' ')) > width) { lines.push(cur); cur = [words[i]]; }
      else cur = next;
    }
    if (cur.length) lines.push(cur);
    return lines;
  }

  // Justify one line of words to target width
  function justifyLine(words, width, measure, opt) {
    var text = words.join(' ');
    var natural = measure(text);
    var gaps = words.length - 1;
    var res = { words: words.slice(), text: text, natural: natural, width: natural, extra: 0, kashidas: 0, justified: false, marks: [] };
    var deficit = width - natural;
    if (deficit <= 0.5) return res;
    res.justified = true;
    if (opt.mode === 'space') {
      res.extra = gaps ? deficit / gaps : 0;
      res.width = gaps ? width : natural;
      return res;
    }
    var unit = opt.unit;                                // width of one tatweel
    var want = Math.floor(deficit / unit);
    // one site per word (the best one) gets kashidas first, round by round, so they spread over the line;
    // only when the line still needs more, words with 4+ letters open a second site.
    var S = [], S2 = [];
    words.forEach(function (w, wi) {
      var s = sites(w);
      if (!s.length) return;
      S.push({ wi: wi, at: s[0].at, p: s[0].p, n: 0 });
      if (opt.second && s.length > 1 && w.replace(/[^\u0620-\u064A]/g, '').length >= 4) {
        var s2 = s.filter(function (x) { return Math.abs(x.at - s[0].at) > 1; })[0];
        if (s2) S2.push({ wi: wi, at: s2.at, p: s2.p, n: 0 });
      }
    });
    S.sort(function (a, b) { return a.p - b.p || b.wi - a.wi; });
    S2.sort(function (a, b) { return a.p - b.p || b.wi - a.wi; });
    var given = 0;
    function fill(list) {
      for (var r = 0; r < opt.maxPerSite && given < want; r++)
        for (var j = 0; j < list.length && given < want; j++) { list[j].n++; given++; }
    }
    // primary sites up to 2 each, then second sites, then primaries up to the max
    var cap = opt.maxPerSite; opt.maxPerSite = Math.min(2, cap); fill(S);
    opt.maxPerSite = Math.min(2, cap); fill(S2);
    opt.maxPerSite = cap;
    for (var r2 = 0; r2 < cap && given < want; r2++)
      for (var j2 = 0; j2 < S.length && given < want; j2++) if (S[j2].n < cap) { S[j2].n++; given++; }
    for (var r3 = 0; r3 < cap && given < want; r3++)
      for (var j3 = 0; j3 < S2.length && given < want; j3++) if (S2[j3].n < cap) { S2[j3].n++; given++; }
    S = S.concat(S2);

    function build() {
      var nw = words.slice();
      // insert from the right-most index so earlier indices stay valid
      var byWord = {};
      S.forEach(function (s) { if (s.n) (byWord[s.wi] = byWord[s.wi] || []).push(s); });
      Object.keys(byWord).forEach(function (wi) {
        byWord[wi].sort(function (a, b) { return b.at - a.at; }).forEach(function (s) { nw[wi] = insertAt(nw[wi], s.at, s.n); });
      });
      return nw;
    }
    var nw = build(), w = measure(nw.join(' '));
    // shaping can make the real width differ a little: take kashidas back if we overshoot
    var guard = 50;
    while (w > width + 0.5 && given > 0 && guard--) {
      var last = null;
      for (var q = S.length - 1; q >= 0; q--) if (S[q].n) { if (!last || S[q].n >= last.n) last = S[q]; }
      last.n--; given--;
      nw = build(); w = measure(nw.join(' '));
    }
    var extra = gaps ? Math.max(0, (width - w) / gaps) : 0;
    // no rivers: if the kashidas could not fill the line and the word gaps would open too wide, leave the line ragged
    if (gaps && extra > opt.maxSpace * measure(' ')) return Object.assign(res, { justified: false });
    res.words = nw;
    res.text = nw.join(' ');
    res.kashidas = given;
    res.extra = gaps ? Math.max(0, (width - w) / gaps) : 0;
    res.width = gaps ? width : w;
    return res;
  }

  /* text: string with optional \n line breaks
   * opt.width        target width (px). If opt.fit is true the width shrinks to the longest line.
   * opt.wrap         wrap long paragraphs to width (default true)
   * opt.mode         'kashida' | 'space' | 'none'
   * opt.maxPerSite   max tatweels at one joint (default 4)
   * opt.lastLine     'never' | 'always' | 'auto' (justify last line when it is ≥ 70% full)
   * opt.everyLine    treat each \n line as part of one block (headlines) – true by default
   */
  function layout(text, opt) {
    opt = Object.assign({ wrap: true, mode: 'kashida', maxPerSite: 4, lastLine: 'auto', fit: false, second: true, threshold: 0.7, minFill: 0.6, maxSpace: 0.9 }, opt || {});
    var measure = opt.measure;
    opt.unit = measure(TATWEEL.repeat(20)) / 20;
    var paras = String(text || '').replace(/\r/g, '').split('\n').map(function (s) { return s.trim(); });
    var rows = [];                                     // {words, lastOfPara}
    paras.forEach(function (p) {
      if (!p) return;
      var words = p.split(/\s+/);
      var ls = opt.wrap ? wrap(words, opt.width, measure) : [words];
      ls.forEach(function (l, i) { rows.push({ words: l, lastOfPara: i === ls.length - 1 }); });
    });
    var naturals = rows.map(function (r) { return measure(r.words.join(' ')); });
    var target = opt.fit ? Math.min(opt.width, Math.max.apply(null, naturals.concat([0]))) : opt.width;
    var block = opt.everyLine !== false;               // headline style: each line is a sense unit, all justified to the block
    var lines = rows.map(function (r, i) {
      var isLast = block ? i === rows.length - 1 : r.lastOfPara;
      var full = naturals[i] / target;
      var go = opt.mode !== 'none' && ((!isLast && full >= opt.minFill) || opt.lastLine === 'always' || (opt.lastLine === 'auto' && full >= opt.threshold));
      if (!go) return { words: r.words, text: r.words.join(' '), natural: naturals[i], width: naturals[i], extra: 0, kashidas: 0, justified: false };
      return justifyLine(r.words, target, measure, opt);
    });
    return { lines: lines, width: target, unit: opt.unit, kashidas: lines.reduce(function (a, l) { return a + l.kashidas; }, 0) };
  }

  root.Kashida = { layout: layout, sites: sites, justifyLine: justifyLine, TATWEEL: TATWEEL };
})(typeof window !== 'undefined' ? window : this);
