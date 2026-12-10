#!/usr/bin/env python3
"""Build the CNNBA delivery room from cnn/data.json.

Writes:
  cnn.html                    hub page            -> amrsabry.com/cnn
  cnn/<program-id>.html       one page per program -> amrsabry.com/cnn/<program-id>
  cnn/og/<name>-<hash>.jpg    a fresh link-preview image per page (WhatsApp, iMessage, X, LinkedIn)

The preview file name changes whenever what it shows changes (progress, phase, next milestone),
so messaging apps fetch the new image instead of a cached one.

Run from the repo root:  python3 cnn/_build/build.py
Needs Pillow with libraqm (for Arabic shaping).
"""
import datetime as dt, hashlib, html, json, os, re, sys
from PIL import Image, ImageDraw, ImageFont, features

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CNN = os.path.join(ROOT, "cnn")
BUILD = os.path.join(CNN, "_build")
SITE = "https://amrsabry.com"
FONT = lambda w: os.path.join(CNN, "fonts", f"din-{w}.woff2")
TODAY = dt.date.today()

if not features.check("raqm"):
    sys.exit("Pillow needs libraqm for Arabic text shaping.")

data = json.load(open(os.path.join(CNN, "data.json"), encoding="utf-8"))
P = data["programs"]
D = lambda s: dt.date.fromisoformat(s)
fmt = lambda s: f"{D(s).day} {D(s):%b}"


def cur_phase(p):
    for ph in p["phases"]:
        if D(ph["start"]) <= TODAY <= D(ph["end"]):
            return ph
    return p["phases"][0] if TODAY < D(p["phases"][0]["start"]) else p["phases"][-1]


def done(p): return sum(t["status"] == "delivered" for t in p["tasks"])


def next_ms(ps):
    ms = sorted((m["date"], m["title"], p) for p in ps for m in p["milestones"] if D(m["date"]) >= TODAY)
    return ms[0] if ms else None


# ---------- icons sprite ----------
def sprite():
    used = set(re.findall(r'I\("([a-z0-9-]+)"', open(os.path.join(CNN, "app.js"), encoding="utf-8").read()))
    used |= set(re.findall(r'#i-([a-z0-9-]+)', open(os.path.join(BUILD, "template.html"), encoding="utf-8").read()))
    for p in P:
        used.add(p["icon"])
        used |= {x["icon"] for x in p["phases"]} | {t["icon"] for t in p["tasks"]}
    out, missing = [], []
    for n in sorted(used):
        f = os.path.join(BUILD, "icons", n + ".svg")
        if not os.path.exists(f):
            missing.append(n); continue
        body = re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", open(f).read(), flags=re.S)
        body = re.sub(r"\s+", " ", body).strip()
        out.append(f'<symbol id="i-{n}" viewBox="0 0 24 24">{body}</symbol>')
    if missing:
        sys.exit("Missing icons in cnn/_build/icons: " + ", ".join(missing) + "  (copy from lucide-static)")
    return "".join(out)


# ---------- preview images ----------
W, H = 1200, 630
MID, PAPER, TEAL, RED = (5, 15, 24), (245, 242, 234), (0, 175, 175), (204, 0, 0)


def hexrgb(h): h = h.lstrip("#"); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def canvas(glow=(12, 74, 82)):
    im = Image.new("RGB", (W, H), MID)
    g = Image.new("L", (W, H), 0)
    ImageDraw.Draw(g).ellipse((W - 620, -420, W + 380, 480), fill=200)
    from PIL import ImageFilter
    g = g.filter(ImageFilter.GaussianBlur(140))
    im = Image.composite(Image.new("RGB", (W, H), glow), im, g)
    return im.convert("RGBA")


def font(w, s): return ImageFont.truetype(FONT(w), s, layout_engine=ImageFont.Layout.RAQM)


def logo(im, x, y, width):
    lg = Image.open(os.path.join(CNN, "img", "cnnba-logo-dark.png")).convert("RGBA")
    lg = lg.resize((width, round(lg.height * width / lg.width)), Image.LANCZOS)
    im.alpha_composite(lg, (x, y))


def bar(d, x, y, w, h, frac, color=TEAL):
    d.rounded_rectangle((x, y, x + w, y + h), h // 2, fill=(28, 40, 52))
    if frac > 0:
        d.rounded_rectangle((x, y, x + max(h, int(w * frac)), y + h), h // 2, fill=color)


def arabic(d, right_x, y, text, f, fill=PAPER, arrow=True):
    tw = d.textlength(text, font=f, direction="rtl", language="ar")
    d.text((right_x - tw, y), text, font=f, fill=fill, direction="rtl", language="ar")
    if arrow:  # CNNBA Arrow: equilateral, points left, Signal Teal, 0.22x headline size, in the right margin
        s = f.size * 0.22; cy = y + f.size * 0.55; ax = right_x + s * 0.7
        d.polygon([(ax, cy), (ax + s * 0.866 * 1.15, cy - s / 2 * 1.15), (ax + s * 0.866 * 1.15, cy + s / 2 * 1.15)], fill=TEAL)
    return tw


def og_program(p):
    tones = [hexrgb(c) for c in p["family"]["tones"]]
    im = canvas(tuple(int(a * .55 + b * .45) for a, b in zip(tones[0], (12, 74, 82))))
    d = ImageDraw.Draw(im)
    seg = W / len(tones)
    for i, c in enumerate(tones):
        d.rectangle((int(i * seg), 0, int((i + 1) * seg), 10), fill=c)
    logo(im, 64, 58, 250)
    d.text((W - 64, 66), "SHOW IDENTITY", font=font("Demi", 22), fill=(245, 242, 234, 150), anchor="ra")
    arabic(d, W - 110, 150, p["nameAr"], font("Bold", 150))
    d.text((W - 110, 345), p["nameEn"].upper(), font=font("Light", 36), fill=PAPER, anchor="ra")
    n, tot = done(p), len(p["tasks"])
    ph = cur_phase(p)
    d.text((64, 448), f"{n}/{tot}", font=font("Bold", 64), fill=PAPER)
    d.text((64 + d.textlength(f"{n}/{tot}", font=font("Bold", 64)) + 16, 478), "DELIVERED", font=font("Demi", 22), fill=(170, 175, 180))
    bar(d, 64, 530, W - 128, 14, n / tot)
    nm = next_ms([p])
    left = f"Now: {ph['title']}"
    right = f"Next: {nm[1]} · {fmt(nm[0])}" if nm else "All milestones met"
    d.text((64, 566), left, font=font("SmReg", 26), fill=PAPER)
    d.text((W - 64, 566), right, font=font("SmReg", 26), fill=(190, 195, 200), anchor="ra")
    return im.convert("RGB")


def og_hub():
    im = canvas(); d = ImageDraw.Draw(im)
    logo(im, 64, 58, 280)
    d.rectangle((64, 168, 112, 173), fill=RED)
    d.text((64, 190), "Smart Branding", font=font("Bold", 76), fill=PAPER)
    d.text((64, 272), "Show Identity Delivery Room", font=font("Light", 44), fill=(190, 195, 200))
    y = 378
    for p in P[:3]:
        n, tot = done(p), len(p["tasks"])
        arabic(d, W - 110, y - 6, p["nameAr"], font("Bold", 50))
        d.text((64, y + 4), f"{p['nameEn']}  ·  {cur_phase(p)['title']}", font=font("SmReg", 28), fill=PAPER)
        bar(d, 64, y + 56, W - 128, 10, n / tot)
        d.text((W - 64, y + 74), f"{n}/{tot} delivered", font=font("SmReg", 20), fill=(160, 165, 170), anchor="ra")
        y += 112
    return im.convert("RGB")


def save_og(name, img, key):
    h = hashlib.md5((key + str(TODAY)).encode()).hexdigest()[:10]
    os.makedirs(os.path.join(CNN, "og"), exist_ok=True)
    for f in os.listdir(os.path.join(CNN, "og")):
        if f.startswith(name + "-"):
            os.remove(os.path.join(CNN, "og", f))
    fn = f"{name}-{h}.jpg"
    img.save(os.path.join(CNN, "og", fn), quality=86, optimize=True, progressive=True)
    return f"{SITE}/cnn/og/{fn}"


# ---------- pages ----------
tpl = open(os.path.join(BUILD, "template.html"), encoding="utf-8").read()
SPRITE = sprite()

# ---------- shared header (cnn/nav.js) ----------
def nav_js():
    """Inline every icon in cnn/_build/icons as #ni-<name> symbols so tabs and updates can use any of them."""
    syms = []
    for f in sorted(os.listdir(os.path.join(BUILD, "icons"))):
        if f.endswith(".svg"):
            body = re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", open(os.path.join(BUILD, "icons", f)).read(), flags=re.S)
            syms.append(f'<symbol id="ni-{f[:-4]}" viewBox="0 0 24 24">{re.sub(r"\s+", " ", body).strip()}</symbol>')
    src = open(os.path.join(BUILD, "nav.src.js"), encoding="utf-8").read().replace("__SPRITE__", "".join(syms))
    open(os.path.join(CNN, "nav.js"), "w", encoding="utf-8").write(src)
    for j in ("nav.json", "updates.json"):
        doc = json.load(open(os.path.join(CNN, j), encoding="utf-8"))
        names = [t.get("icon") for t in doc.get("tabs", [])] + [u.get("icon") for u in doc.get("updates", [])]
        miss = [n for n in names if n and not os.path.exists(os.path.join(BUILD, "icons", n + ".svg"))]
        if miss: sys.exit(f"cnn/{j}: missing icons {miss} (copy from lucide-static into cnn/_build/icons)")
    print("wrote cnn/nav.js")
nav_js()
NAV_TAGS = '<link rel="stylesheet" href="/cnn/nav.css"><script src="/cnn/nav.js" defer></script>'
V = hashlib.md5((open(os.path.join(CNN, "app.css"), "rb").read() + open(os.path.join(CNN, "app.js"), "rb").read())).hexdigest()[:8]


def page(path, title, desc, og, crumb, prog=None):
    out = tpl
    for k, v in {"TITLE": html.escape(title), "DESC": html.escape(desc), "OG_IMAGE": og, "URL": SITE + "/" + path.replace(".html", ""),
                 "SPRITE": SPRITE, "V": V, "CRUMB": crumb, "PROGRAM_ATTR": f' data-program="{prog}"' if prog else ""}.items():
        out = out.replace("{{" + k + "}}", v)
    open(os.path.join(ROOT, path), "w", encoding="utf-8").write(out)
    print("wrote", path)


tot = sum(len(p["tasks"]) for p in P); dn = sum(done(p) for p in P)
nm = next_ms(P)
hub_desc = f"{len(P)} shows · {dn}/{tot} deliverables delivered" + (f" · Next: {nm[1]} ({nm[2]['nameEn']}), {fmt(nm[0])}" if nm else "")
hub_key = json.dumps([[p["id"], done(p), cur_phase(p)["key"]] for p in P]) + hub_desc
page("cnn.html", "CNN Business Arabic · Smart Branding Delivery Room", hub_desc, save_og("hub", og_hub(), hub_key),
     '<span class="hide-s">Show Identity</span>')

for p in P:
    ph = cur_phase(p); m = next_ms([p])
    desc = f"{done(p)}/{len(p['tasks'])} delivered · Now: {ph['title']}" + (f" · Next: {m[1]}, {fmt(m[0])}" if m else "")
    key = json.dumps([p["nameAr"], p["family"], done(p), len(p["tasks"]), ph["key"]]) + desc
    page(f"cnn/{p['id']}.html", f"{p['nameAr']} · {p['nameEn']} — Identity Delivery | CNNBA", desc,
         save_og(p["id"], og_program(p), key),
         f'<a href="/cnn" class="hide-s">Show Identity</a><span class="hide-s">/</span><b style="color:var(--paper)">{html.escape(p["nameEn"])}</b>', p["id"])


# ---------- tool pages (motion templates, kashida) ----------
# Each tool page carries its own link preview, made from fresh frames of the tool itself
# (cnn/_build/shots/*.png, written by `node cnn/_build/shoot_tools.cjs`). The preview is
# injected between <!--OG--> and <!--/OG--> in the page, and its file name changes whenever
# the tool or its frames change, so WhatsApp always fetches the new one.
SHOTS = os.path.join(BUILD, "shots")


def shot(name):
    f = os.path.join(SHOTS, name + ".png")
    return Image.open(f).convert("RGBA") if os.path.exists(f) else None


def thumb(im, h):
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def og_tool_head(title_ar, label):
    im = canvas(); d = ImageDraw.Draw(im)
    logo(im, 64, 58, 250)
    d.text((W - 64, 66), label, font=font("Demi", 22), fill=(245, 242, 234, 150), anchor="ra")
    arabic(d, W - 100, 118, title_ar, font("Bold", 66))
    return im, d


def og_motion():
    im, d = og_tool_head("مولّد قوالب الموشن", "MOTION TEMPLATES · 9:16")
    frames = [s for s in (shot("motion-" + i) for i in ["g-cut", "g-number", "g-bars", "g-scan", "g-paper", "headline"]) if s]
    x, y, h = 64, 236, 340
    for fimg in frames[:6]:
        t = thumb(fimg, h)
        if x + t.width > W - 64: break
        im.alpha_composite(t, (x, y)); x += t.width + 14
    d.text((64, 140), f"{len(frames)} frames from the live tool · Grid + Standard", font=font("Light", 26), fill=(190, 195, 200))
    return im.convert("RGB")


def og_kashida():
    im, d = og_tool_head("الضبط بالكشيدة", "KASHIDA JUSTIFICATION")
    y, h = 282, 326
    for i, (name, lab, col) in enumerate([("kashida-spaces", "Justify بالمسافات", (190, 195, 200)), ("kashida-kashida", "Justify بالكشيدة", TEAL)]):
        s = shot(name)
        if not s: continue
        t = thumb(s, h)
        x = W - 64 - t.width if i == 0 else W - 64 - t.width * 2 - 40
        im.alpha_composite(t, (x, y))
        arabic(d, x + t.width, y - 46, lab, font("Demi", 28), fill=col, arrow=False)
    d.text((64, 140), "Arabic justified by stretching letters, not word gaps", font=font("Light", 26), fill=(190, 195, 200))
    return im.convert("RGB")


def og_photography():
    im, d = og_tool_head("مكتبة صور البراند", "BRAND PHOTOGRAPHY · 16 FRAMES")
    base = os.path.join(ROOT, "cnn/media/photography/thumbs")
    names = ["t01-factory-steel-foundry", "t05-tech-robotics-lab", "t10-economy-trading-floor", "t13-portrait-man-16x9",
             "t08-tech-data-center", "t02-factory-assembly-line", "t12-economy-boardroom", "t15-portrait-woman-16x9"]
    tw, th, gap = 262, 147, 14
    for i, n in enumerate(names):
        f = os.path.join(base, n + ".jpg")
        if not os.path.exists(f): continue
        t = Image.open(f).convert("RGBA").resize((tw, th), Image.LANCZOS)
        im.alpha_composite(t, (64 + (i % 4) * (tw + gap), 236 + (i // 4) * (th + gap)))
    d.text((64, 140), "Industry · Technology · Economy · Leadership", font=font("Light", 26), fill=(190, 195, 200))
    return im.convert("RGB")


TOOLS = [
    {"id": "motion", "file": "cnn/motion.html", "make": og_motion, "deps": ["cnn/lib/kashida.js"],
     "title": "CNNBA · مولّد قوالب الموشن", "desc": "قوالب موشن 9:16 بهوية CNN Business Arabic: Grid من وحي البورد + Standard حسب الدليل. تصدير MP4 و PNG."},
    {"id": "kashida", "file": "cnn/kashida.html", "make": og_kashida, "deps": ["cnn/lib/kashida.js"],
     "title": "CNNBA · الضبط بالكشيدة", "desc": "ضبط النص العربي (Justify) بمدّ الحروف بالكشيدة بدلًا من توسيع المسافات، بخط URW DIN Arabic."},
    {"id": "photography", "file": "cnn/photography.html", "make": og_photography,
     "deps": ["cnn/media/photography/thumbs/" + n for n in sorted(os.listdir(os.path.join(ROOT, "cnn/media/photography/thumbs")))],
     "title": "CNNBA · Brand Photography", "desc": "مكتبة صور البراند: 16 صورة سينمائية للصناعة والتكنولوجيا والاقتصاد والشخصيات القيادية، بدرجتي Teal و Vermilion."},
]
OG_RE = re.compile(r"<!--OG-->.*?<!--/OG-->", re.S)
for t in TOOLS:
    fp = os.path.join(ROOT, t["file"])
    src = open(fp, encoding="utf-8").read()
    h = hashlib.md5(re.sub(r"<!--(OG|HEADER|SPRITE)-->.*?<!--/\1-->\n?", "", src, flags=re.S).encode())
    for dep in t["deps"] + ["cnn/_build/build.py"]:
        h.update(open(os.path.join(ROOT, dep), "rb").read())
    for f in sorted(os.listdir(SHOTS)) if os.path.isdir(SHOTS) else []:
        if f.startswith(t["id"]):
            h.update(open(os.path.join(SHOTS, f), "rb").read())
    og = save_og(t["id"], t["make"](), h.hexdigest())
    url = SITE + "/" + t["file"].replace(".html", "")
    e = html.escape
    block = ("<!--OG-->\n"
             f'<meta name="description" content="{e(t["desc"])}">\n'
             '<meta property="og:type" content="website">\n'
             '<meta property="og:site_name" content="CNN Business Arabic · Smart Branding">\n'
             f'<meta property="og:url" content="{url}">\n'
             f'<meta property="og:title" content="{e(t["title"])}">\n'
             f'<meta property="og:description" content="{e(t["desc"])}">\n'
             f'<meta property="og:image" content="{og}">\n'
             f'<meta property="og:image:secure_url" content="{og}">\n'
             '<meta property="og:image:type" content="image/jpeg">\n'
             '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
             '<meta name="twitter:card" content="summary_large_image">\n'
             f'<meta name="twitter:image" content="{og}">\n'
             "<!--/OG-->")
    if "<!--OG-->" not in src:
        src = src.replace("<meta name=\"robots\"", block + "\n<meta name=\"robots\"", 1)
    else:
        src = OG_RE.sub(lambda m: block, src)
    open(fp, "w", encoding="utf-8").write(src)
    print("wrote", t["file"], "->", og)


# Shared header slot in tool pages (motion / kashida): <!--HEADER--><!--/HEADER--> right after <body>.
for t in TOOLS:
    fp = os.path.join(ROOT, t["file"])
    src = open(fp, encoding="utf-8").read()
    if "<!--HEADER-->" in src:
        src = re.sub(r"<!--HEADER-->.*?<!--/HEADER-->", lambda m: "<!--HEADER-->" + NAV_TAGS + "<!--/HEADER-->", src, flags=re.S)
        open(fp, "w", encoding="utf-8").write(src)
        print("header ->", t["file"])

# Icon sprite slot in tool pages: <!--SPRITE--><!--/SPRITE-->. Collects every #i-<name> and ico('<name>') used in the page.
def tool_sprite(src):
    used = set(re.findall(r"#i-([a-z0-9-]+)", src)) | set(re.findall(r"ico\('([a-z0-9-]+)'\)", src))
    out = []
    for n in sorted(used):
        f = os.path.join(BUILD, "icons", n + ".svg")
        if not os.path.exists(f):
            sys.exit(f"Missing icon {n} in cnn/_build/icons (copy from lucide-static)")
        body = re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", open(f).read(), flags=re.S)
        out.append(f'<symbol id="i-{n}" viewBox="0 0 24 24">{re.sub(chr(92)+"s+", " ", body).strip()}</symbol>')
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + "".join(out) + "</svg>"


for t in TOOLS:
    fp = os.path.join(ROOT, t["file"])
    src = open(fp, encoding="utf-8").read()
    if "<!--SPRITE-->" in src:
        bare = re.sub(r"<!--SPRITE-->.*?<!--/SPRITE-->", "", src, flags=re.S)
        src = re.sub(r"<!--SPRITE-->.*?<!--/SPRITE-->", lambda m: "<!--SPRITE-->" + tool_sprite(bare) + "<!--/SPRITE-->", src, flags=re.S)
        open(fp, "w", encoding="utf-8").write(src)
        print("sprite ->", t["file"])
