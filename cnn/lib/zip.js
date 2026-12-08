/* Minimal store-only ZIP writer (no compression) — enough for PNG sequences. */
(function (root) {
  'use strict';
  var table = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    return t;
  })();
  function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = table[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function Zip() { this.parts = []; this.central = []; this.offset = 0; }
  Zip.prototype.add = function (name, u8) {
    var nameU8 = new TextEncoder().encode(name), crc = crc32(u8), size = u8.length;
    var h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, 0, true); h.setUint16(12, 0x21, true); h.setUint32(14, crc, true); h.setUint32(18, size, true);
    h.setUint32(22, size, true); h.setUint16(26, nameU8.length, true); h.setUint16(28, 0, true);
    this.parts.push(new Uint8Array(h.buffer), nameU8, u8);
    var c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true); c.setUint32(16, crc, true);
    c.setUint32(20, size, true); c.setUint32(24, size, true); c.setUint16(28, nameU8.length, true);
    c.setUint32(42, this.offset, true);
    this.central.push(new Uint8Array(c.buffer), nameU8);
    this.offset += 30 + nameU8.length + size;
  };
  Zip.prototype.blob = function () {
    var cdSize = this.central.reduce(function (a, p) { return a + p.length; }, 0);
    var count = this.central.length / 2;
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, count, true); e.setUint16(10, count, true);
    e.setUint32(12, cdSize, true); e.setUint32(16, this.offset, true);
    return new Blob(this.parts.concat(this.central, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
  };
  root.MiniZip = Zip;
})(window);
