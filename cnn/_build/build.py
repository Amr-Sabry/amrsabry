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
