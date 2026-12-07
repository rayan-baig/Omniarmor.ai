"""1.30.0: the moving graphics.

The home page's signature shield (a 3D scene, hand-written WebGL in static/gx/shield3d.js) paints a poster first and
loads the scene only later, only where motion is welcome; the app's real screens sit in devices that lean and drift;
the Academy's tracks are glass badges with rings; Home's totals fill a ring and count up. These tests read the files
and the pages: no browser, so they stay fast. tools/gx_render.py measures the real thing in a browser (frames per
second, script bytes, overflow at 320, 375 and 1440 pixels)."""

import gzip
import os
import re
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from test_webapp import AppTestCase  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC = os.path.join(ROOT, "omniarmor_app", "static")
GX = os.path.join(STATIC, "gx")
sys.path.insert(0, ROOT)
from omniarmor_app.security import CSP  # noqa: E402
from omniarmor_app.shots import _size  # noqa: E402


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


POSTERS = {"shield-start-480": 480, "shield-start-960": 960, "shield-done-480": 480, "shield-done-960": 960,
           "badge-launchpad": 224, "badge-trailblazer": 224, "badge-summit": 224, "badge-titan": 224}
SHOTS = {"app-overview": (1280, 800), "app-summary": (1000, 644), "app-lesson": (600, 1298)}


class TestThePictures(unittest.TestCase):
    def test_the_posters_and_badges_are_small_square_webp_files(self):
        for name, side in POSTERS.items():
            path = os.path.join(GX, f"{name}.webp")
            self.assertTrue(os.path.exists(path), name)
            self.assertEqual(_size(path), (side, side), name)
            self.assertLess(os.path.getsize(path), 100_000, name)

    def test_the_app_screens_are_real_screens_at_twice_their_size(self):
        for name, size in SHOTS.items():
            path = os.path.join(GX, f"{name}.webp")
            self.assertEqual(_size(path), size, name)
            self.assertLess(os.path.getsize(path), 100_000, name)

    def test_every_file_in_the_folder_is_known(self):
        names = {n for n in os.listdir(GX)}
        expected = {f"{n}.webp" for n in list(POSTERS) + list(SHOTS)} | {"gx.js", "shield3d.js"}
        self.assertEqual(names, expected)


class TestTheScripts(unittest.TestCase):
    def setUp(self):
        self.loader = read("omniarmor_app", "static", "gx", "gx.js")
        self.scene = read("omniarmor_app", "static", "gx", "shield3d.js")

    def test_the_budget_holds(self):
        # The shared rule is at most about 200 KB gzipped of extra script per page; this stays far under it.
        total = sum(len(gzip.compress(s.encode(), 9)) for s in (self.loader, self.scene))
        self.assertLess(total, 30_000)

    def test_the_scene_is_loaded_lazily_after_the_first_paint_near_the_screen(self):
        self.assertIn('import(stage.getAttribute("data-gx-module"))', self.loader)
        self.assertIn('rootMargin: "200px"', self.loader)
        self.assertIn('window.addEventListener("load", later', self.loader)
        self.assertIn("requestAnimationFrame(function () { setTimeout(start, 0); })", self.loader)

    def test_reduced_motion_save_data_low_memory_and_no_webgl_keep_the_poster(self):
        first = self.loader.index('matchMedia("(prefers-reduced-motion: reduce)")')
        self.assertLess(first, self.loader.index('querySelectorAll("[data-gx-count], .totals b")'))      # before anything moves
        self.assertIn("if (reduce || !(\"IntersectionObserver\" in window)) return;", self.loader)
        self.assertIn("conn.saveData", self.loader)
        self.assertIn("navigator.deviceMemory < 4", self.loader)
        self.assertIn('getContext("webgl")', self.loader)
        css = read("omniarmor_app", "static", "app.css")
        self.assertIn("@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation:none!important;transition:none!important}}", css)
        moving = css[css.index("@media screen and (prefers-reduced-motion:no-preference){"):]
        self.assertIn("gx-ring-in", moving)

    def test_the_loop_is_capped_paused_and_disposed(self):
        self.assertIn("options.dpr || (phone ? 1.5 : 2)", self.scene)
        self.assertIn("new IntersectionObserver", self.scene)
        self.assertIn('"visibilitychange"', self.scene)
        self.assertIn('"pagehide", dispose', self.scene)
        self.assertIn("loseContext()", self.scene)

    def test_nothing_from_another_company_and_no_eval(self):
        for text in (self.loader, self.scene, read("omniarmor_app", "templates", "_gx.html")):
            self.assertNotRegex(text, r"https?://")
            self.assertNotRegex(text, r"\beval\(|new Function")
        self.assertIn("script-src 'self';", CSP)
        self.assertNotIn("unsafe", CSP)

    def test_the_canvas_is_decorative_and_never_takes_a_touch(self):
        self.assertIn('canvas.setAttribute("aria-hidden", "true")', self.scene)
        self.assertIn(".gx-stage{position:relative;pointer-events:none}", read("omniarmor_app", "static", "app.css"))

    def test_pilot_keeps_off_the_shield_and_the_screens(self):
        self.assertIn('".gx-stage", ".gx-scene"', read("omniarmor_app", "static", "pilot-omniarmor.js"))

    def test_the_tools_script_makes_the_posters_from_the_scene_itself(self):
        tool = read("tools", "gx_render.py")
        self.assertIn('import { mount } from "./shield3d.js"', tool)
        for name in POSTERS:
            self.assertIn(name.rsplit("-", 1)[0] if name.startswith("shield") else name, tool)


class TestThePhone(unittest.TestCase):
    def test_nothing_spills_past_a_320_pixel_screen(self):
        css = read("omniarmor_app", "static", "app.css")
        gx = css[css.index("/* The moving graphics (1.30.0)"):]
        # The phone's shield is small and inside the column, beside the line above the headline, never on it.
        self.assertIn(".gx-stage-phone{position:absolute;top:72px;right:0;width:120px;height:120px}", gx)
        small = gx[gx.index("@media (max-width:359px){"):]
        small = small[:small.index("\n}")]
        self.assertIn(".gx-stage-phone{width:88px;height:88px}", small)
        self.assertIn(".gx-stage-phone + .eyebrow{padding-right:94px}", small)
        # The big one (and its step past the column's edge) only on a wide screen.
        self.assertIn("@media (min-width:1320px){.gx-stage-side{right:-48px", gx)
        self.assertRegex(gx, r"@media \(max-width:959px\)\{\n  \.gx-hero-side\{display:none\}")
        self.assertEqual(re.findall(r"right:-\d+px", gx), ["right:-48px"])    # nothing else steps past an edge


class TestThePages(AppTestCase):
    def test_the_home_page_paints_the_poster_where_the_canvas_goes(self):
        page = self.client.get("/").data.decode()
        stages = re.findall(r'<div class="gx-stage ([\w-]+)" data-gx-stage data-gx-module="(/static/gx/shield3d\.js\?v=\d+)" aria-hidden="true">(.*?)</div>', page, re.S)
        self.assertEqual([s[0] for s in stages], ["gx-stage-phone", "gx-stage-side"])
        for _, module, inner in stages:
            self.assertIn('<source media="(prefers-reduced-motion: reduce)" srcset="/static/gx/shield-done-480.webp', inner)
            self.assertRegex(inner, r'<img class="gx-poster" src="/static/gx/shield-start-480\.webp\?v=\d+" srcset="[^"]+960w"')
            self.assertIn('alt=""', inner)
        # The scene is never a script tag of its own: gx.js imports it later.
        self.assertNotRegex(page, r'<script[^>]+shield3d')
        self.assertRegex(page, r'<script src="/static/gx/gx\.js\?v=\d+" defer></script>')
        self.assertNotIn("<canvas", page)
        # The headline, its words and buttons are as they were.
        self.assertIn('<h1><span class="blend-text">Catch the fine</span> before it catches you.</h1>', page)
        self.assertIn('<a class="btn" href="/signup">Start your free trial</a>', page)

    def test_the_home_page_shows_the_real_app_in_devices(self):
        page = self.client.get("/").data.decode()
        show = page[page.index("data-gx-showcase"):page.index("data-how-it-works")]
        imgs = re.findall(r'<img src="/static/gx/([\w-]+)\.webp\?v=\d+" width="(\d+)" height="(\d+)" alt="([^"]+)" loading="lazy"', show)
        self.assertEqual({i[0] for i in imgs}, set(SHOTS))
        for name, width, height, alt in imgs:
            self.assertEqual(SHOTS[name], (int(width), int(height)))
            self.assertGreater(len(alt), 40)
        self.assertIn('data-gx-tilt="3"', show)
        self.assertEqual(show.count("data-gx-depth"), 2)

    def test_home_s_totals_fill_a_ring_and_count_up(self):
        self.signup()
        page = self.client.get("/app").data.decode()
        head = page[page.index('<div class="page-head">'):page.index('<div class="totals"')]
        self.assertIn('class="gx-ring" viewBox="0 0 120 120" width="96" height="96" aria-hidden="true"', head)
        self.assertEqual(head.count('pathLength="100"'), 1 + len(re.findall(r'class="gx-ring-seg ', head)))
        self.assertRegex(page, r'<b>\d+</b>blocked')
        self.assertIn('querySelectorAll("[data-gx-count], .totals b")', read("omniarmor_app", "static", "gx", "gx.js"))

    def test_the_academy_shows_glass_badges_rings_and_count_ups(self):
        self.signup()
        self.post("/app/academy/learners", {"nickname": "Sam", "avatar": "rocket", "track": "launchpad"})
        home = self.client.get("/app/academy").data.decode()
        for key in ("launchpad", "trailblazer", "summit", "titan"):
            self.assertRegex(home, rf'<span class="gx-badge gx-badge-{key} gx-s44" aria-hidden="true">')
            self.assertIn(f"/static/gx/badge-{key}.webp", home)
        self.assertIn('<span class="gx-pic-ring" aria-hidden="true">', home)
        self.assertIn("data-gx-count>", home)
        with self.db() as conn:
            learner = conn.execute("SELECT id FROM learners").fetchone()[0]
        track = self.client.get(f"/app/academy/{learner}/track").data.decode()
        self.assertEqual(track.count('class="gx-badge gx-badge-'), 4)
        self.assertNotIn('class="emblem ', track)

    def test_a_first_pass_shows_the_badge_earned_moment(self):
        result = read("omniarmor_app", "templates", "academy", "result.html")
        moment = result[result.index("{% if first_clear and summary.track.lessons %}"):]
        moment = moment[:moment.index("{% endif %}")]
        self.assertIn("badge(summary.track.key, 56, summary.done * 100.0 / summary.track.lessons)", moment)
        css = read("omniarmor_app", "static", "app.css")
        self.assertIn(".gx-earned .gx-badge::before{animation:gx-halo 1.3s 1s", css)

    def test_templates_keep_the_strict_policy(self):
        for name in ("_gx.html", "home.html", os.path.join("app", "overview.html"), os.path.join("academy", "_art.html")):
            self.assertNotRegex(read("omniarmor_app", "templates", name), r"\sstyle=|<script(?![^>]*\bsrc=)", name)


class TestVersion(unittest.TestCase):
    def test_version_and_changelog(self):
        from omniarmor_app.version import __version__
        self.assertEqual(__version__, "1.30.0")
        log = read("CHANGELOG.md")
        self.assertIn("## 1.30.0 (7 December 2026)", log)
        self.assertLess(log.index("## 1.30.0"), log.index("## 1.29.0"))


if __name__ == "__main__":
    unittest.main()
