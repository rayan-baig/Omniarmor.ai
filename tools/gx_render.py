# -*- coding: utf-8 -*-
"""Makes the pictures behind the moving graphics (1.30.0), and measures them.

    pip install playwright pillow && python -m playwright install chromium   # not needed to run the app
    python tools/gx_render.py posters      # static/gx/shield-*.webp and badge-*.webp, from shield3d.js itself
    python tools/gx_render.py shots        # static/gx/app-*.webp: the real app, from a seeded demo database
    python tools/gx_render.py measure URL  # frames per second, script bytes and overflow of a running copy

Posters are frames of the real scene (static/gx/shield3d.js) drawn in a headless browser, so the picture a page
shows first is exactly what the canvas then takes over from: "start" is its first frame (the checks still in
orbit), "done" the scene after the checks have locked in (shown to people who ask for less motion), and a badge
is the shield alone in a track's colours. The app pictures are the app's own pages, signed in to the demo that
`flask seed-demo` makes (made-up names), with Pilot and Armo left out of the picture. Nothing here runs in the
app or in the tests; CHROME= picks a browser if Playwright's own is not installed.
"""

import http.server
import io
import os
import shutil
import sys
import tempfile
import threading

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GX = os.path.join(ROOT, "omniarmor_app", "static", "gx")
PASSWORD = "Demo-pass-2026x"
OWNER = "avery@juniperlane.example"

HARNESS = """<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}
#box{position:relative} #box canvas{position:absolute;inset:0;width:100%;height:100%}</style>
<div id="box"></div><script type="module">
import { mount } from "./shield3d.js";
const q = new URLSearchParams(location.search), box = document.getElementById("box");
box.style.width = q.get("w") + "px"; box.style.height = q.get("h") + "px";
const opt = { still: parseFloat(q.get("still")), dpr: parseFloat(q.get("dpr")) };
if (q.get("mode")) opt.mode = q.get("mode");
if (q.get("palette")) opt.palette = q.get("palette");
mount(box, opt); window.ready = true;
</script>"""

# name: (css size, device pixel ratios to save, query)
POSTERS = {
    "shield-start": (480, (1, 2), "still=0"),
    "shield-done": (480, (1, 2), "still=6"),
    "badge-launchpad": (112, (2,), "still=0&mode=badge&palette=launchpad"),
    "badge-trailblazer": (112, (2,), "still=0&mode=badge&palette=trailblazer"),
    "badge-summit": (112, (2,), "still=0&mode=badge&palette=summit"),
    "badge-titan": (112, (2,), "still=0&mode=badge&palette=titan"),
}


def _browser(p):
    args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
    chrome = os.environ.get("CHROME")
    return p.chromium.launch(executable_path=chrome, args=args) if chrome else p.chromium.launch(args=args)


def _webp(png_bytes, path, quality=82, width=None):
    from PIL import Image
    im = Image.open(io.BytesIO(png_bytes))
    if width and im.width != width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=quality, method=6)
    print(f"{os.path.relpath(path, ROOT)}  {im.width}x{im.height}  {os.path.getsize(path):,} bytes")


def posters():
    from playwright.sync_api import sync_playwright
    folder = tempfile.mkdtemp()
    shutil.copy(os.path.join(GX, "shield3d.js"), folder)
    with open(os.path.join(folder, "index.html"), "w") as f:
        f.write(HARNESS)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=folder, **kwargs)

        def log_message(self, *args):
            pass

    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Quiet)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/index.html"
    try:
        with sync_playwright() as p:
            browser = _browser(p)
            for name, (size, ratios, query) in POSTERS.items():
                for dpr in ratios:
                    page = browser.new_page(viewport={"width": size, "height": size}, device_scale_factor=dpr)
                    page.goto(f"{base}?w={size}&h={size}&dpr={dpr}&{query}")
                    page.wait_for_function("window.ready")
                    png = page.locator("#box").screenshot(omit_background=True)
                    suffix = f"-{size * dpr}" if name.startswith("shield") else ""
                    _webp(png, os.path.join(GX, f"{name}{suffix}.webp"), quality=84)
                    page.close()
            browser.close()
    finally:
        server.shutdown()
        shutil.rmtree(folder, ignore_errors=True)


HIDE = ".pilot-root, .companion, [data-companion] { display: none !important; }"


def shots():
    from playwright.sync_api import sync_playwright
    from werkzeug.serving import make_server
    folder = tempfile.mkdtemp()
    os.environ["DATABASE_PATH"] = os.path.join(folder, "demo.db")
    os.environ["BACKUP_DIR"] = os.path.join(folder, "backups")
    os.environ.setdefault("SECRET_KEY", "gx-render-only")
    sys.path.insert(0, ROOT)
    from omniarmor_app import create_app
    from omniarmor_app.demo import seed
    app = create_app()
    seed(dict(app.config), password=PASSWORD)
    server = make_server("127.0.0.1", 0, app, threaded=True)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}"
    try:
        with sync_playwright() as p:
            browser = _browser(p)

            def signed_in(width, height, dpr):
                ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=dpr,
                                          reduced_motion="reduce", bypass_csp=True)
                page = ctx.new_page()
                page.goto(base + "/login")
                page.fill("input[name=email]", OWNER)
                page.fill("input[name=password]", PASSWORD)
                page.click("button[type=submit]")
                page.wait_for_load_state()
                return ctx, page

            def snap(page, path, name, quality=80, width=None, nexts=0):
                page.goto(base + path)
                page.add_style_tag(content=HIDE)
                for _ in range(nexts):     # past the lesson's opening card, to its first lesson card
                    page.get_by_role("button", name="Next").first.click()
                    page.wait_for_timeout(250)
                page.wait_for_timeout(400)
                _webp(page.screenshot(), os.path.join(GX, f"{name}.webp"), quality=quality, width=width)

            ctx, page = signed_in(1280, 800, 1)
            snap(page, "/app", "app-overview")
            ctx.close()
            ctx, page = signed_in(1180, 760, 1)
            snap(page, "/app/report/summary", "app-summary", width=1000)
            ctx.close()
            ctx, page = signed_in(390, 844, 2)
            page.goto(base + "/app/academy/1")
            lesson = page.eval_on_selector("a[href*='/stage/']", "a => new URL(a.href).pathname")
            snap(page, lesson, "app-lesson", width=600, nexts=1)
            ctx.close()
            browser.close()
    finally:
        server.shutdown()
        shutil.rmtree(folder, ignore_errors=True)


FPS = """() => new Promise(done => { const times = []; let start = 0;
  function tick(now) { if (!start) start = now; times.push(now); if (now - start < 3000) requestAnimationFrame(tick);
    else { const gaps = times.slice(1).map((t, i) => t - times[i]); gaps.sort((a, b) => a - b);
      done({ fps: (times.length - 1) / ((now - start) / 1000), p95: gaps[Math.floor(gaps.length * 0.95)] }); } }
  requestAnimationFrame(tick); })"""


def measure(url):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = _browser(p)
        for width, height in ((1440, 900), (375, 812), (320, 640)):
            page = browser.new_page(viewport={"width": width, "height": height})
            sizes = {}
            page.on("response", lambda r: sizes.__setitem__(r.url, r) if r.request.resource_type == "script" else None)
            page.goto(url)
            page.wait_for_timeout(2500)
            live = page.evaluate("!!document.querySelector('.gx-live canvas')")
            fps = page.evaluate(FPS)
            over = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            total = graphics = 0
            for u, r in sizes.items():
                n = int(r.headers.get("content-length") or len(r.body()))
                total += n
                graphics += n if "/static/gx/" in u else 0
            print(f"{width}x{height}: canvas live {live}, {fps['fps']:.1f} fps (95th percentile frame {fps['p95']:.1f} ms),"
                  f" overflow {over}px, scripts {total:,} bytes over the wire in {len(sizes)} files,"
                  f" {graphics:,} of them the graphics' (static/gx)")
            page.close()
        browser.close()


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else ""
    if what == "posters":
        posters()
    elif what == "shots":
        shots()
    elif what == "measure" and len(sys.argv) > 2:
        measure(sys.argv[2])
    else:
        print(__doc__)
