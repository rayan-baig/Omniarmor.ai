/* The moving pictures (1.30.0), on every page with the top bar (base.html). Everything works and reads the same
   without this file: it only adds motion on top of what the page already shows.

   - [data-gx-stage]: the signature shield. The page paints its poster (a picture of the scene's first frame) in
     the box the canvas will use; once the page has painted and the box is near the screen, this imports the 3D
     scene (shield3d.js, the box's data-gx-module) and lays its canvas over the poster. Not with
     prefers-reduced-motion, Save-Data, less than 4 GB of memory or no WebGL: then the poster stays.
   - [data-gx-tilt]: a device frame or a card leans a few degrees toward the pointer; [data-gx-depth] layers in
     it move a little with the scroll (parallax).
   - [data-gx-count] and the status totals' numbers: count up once from 0 when they come into view. The page's own
     text is the number.
   Less motion asked for (prefers-reduced-motion): nothing here moves. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  var ease = function (x) { return 1 - Math.pow(1 - x, 3); };

  // --- Count-ups -----------------------------------------------------------------------------------------
  function countUp(el) {
    var text = el.textContent, m = /^(\D*)([\d,]+)(.*)$/.exec(text.trim());
    if (!m) return;
    var end = parseInt(m[2].replace(/,/g, ""), 10), commas = m[2].indexOf(",") >= 0;
    if (!(end > 0)) return;
    var t0 = 0, dur = Math.min(1100, 500 + end * 12);
    var fmt = function (n) { return commas ? n.toLocaleString("en-US") : String(n); };
    function step(now) {
      if (!t0) t0 = now;
      var u = Math.min(1, (now - t0) / dur);
      el.textContent = m[1] + fmt(Math.round(end * ease(u))) + m[3];
      if (u < 1) requestAnimationFrame(step); else el.textContent = text;
    }
    el.textContent = m[1] + "0" + m[3];
    requestAnimationFrame(step);
  }
  // Also the status totals (app/_totals.html: Home, the Report).
  var counts = document.querySelectorAll("[data-gx-count], .totals b");
  if (counts.length) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        countUp(e.target);
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(counts, function (el) { seen.observe(el); });
  }

  // --- Tilt and parallax -----------------------------------------------------------------------------------
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var tilts = document.querySelectorAll("[data-gx-tilt]");
  Array.prototype.forEach.call(tilts, function (el) {
    var max = parseFloat(el.getAttribute("data-gx-tilt")) || 6, raf = 0, rx = 0, ry = 0;
    // app.css turns --rx and --ry into the frame's lean, on top of its resting angle.
    function apply() { raf = 0; el.style.setProperty("--rx", rx.toFixed(2) + "deg"); el.style.setProperty("--ry", ry.toFixed(2) + "deg"); }
    if (!fine) return;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      ry = ((e.clientX - r.left) / r.width - 0.5) * 2 * max;
      rx = -((e.clientY - r.top) / r.height - 0.5) * 2 * max;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener("pointerleave", function () { rx = 0; ry = 0; if (!raf) raf = requestAnimationFrame(apply); });
  });
  var layers = document.querySelectorAll("[data-gx-depth]");
  if (layers.length) {
    var ticking = false, onScreen = new Set();
    var watch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) onScreen.add(e.target); else onScreen.delete(e.target); });
      move();
    });
    Array.prototype.forEach.call(layers, function (el) { watch.observe(el); });
    var move = function () {
      ticking = false;
      var vh = window.innerHeight;
      onScreen.forEach(function (el) {
        var r = el.getBoundingClientRect(), k = parseFloat(el.getAttribute("data-gx-depth")) || 0;
        var off = ((r.top + r.height / 2) - vh / 2) / vh;
        el.style.translate = "0 " + (-off * k).toFixed(1) + "px";
      });
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  // --- The signature shield ------------------------------------------------------------------------------------
  var stages = document.querySelectorAll("[data-gx-stage]");
  if (!stages.length) return;
  var conn = navigator.connection;
  if ((conn && conn.saveData) || (navigator.deviceMemory && navigator.deviceMemory < 4)) return;
  function hasWebGL() {
    try {
      var c = document.createElement("canvas"), gl = c.getContext("webgl");
      if (!gl) return false;
      var lose = gl.getExtension("WEBGL_lose_context");
      if (lose) lose.loseContext();
      return true;
    } catch (e) { return false; }
  }
  var shown = function (el) { return el.getClientRects().length > 0; };
  // One canvas at a time: the stage that shows (beside the headline on a computer, by it on a phone).
  var active = null, handle = null, near = null;
  function mountVisible() {
    var stage = null;
    Array.prototype.forEach.call(stages, function (s) { if (!stage && shown(s)) stage = s; });
    if (stage === active) return;
    if (near) { near.disconnect(); near = null; }
    if (handle) { handle.dispose(); handle = null; }
    active = stage;
    if (!stage) return;
    near = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      near.disconnect(); near = null;
      import(stage.getAttribute("data-gx-module")).then(function (mod) {
        if (active !== stage || handle) return;
        handle = mod.mount(stage, { palette: stage.getAttribute("data-gx-palette") || "brand" });
      }).catch(function () { /* the poster stays */ });
    }, { rootMargin: "200px" });
    near.observe(stage);
  }
  function start() {
    if (!hasWebGL()) return;
    mountVisible();
    var timer = 0;
    window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(mountVisible, 250); });
  }
  // After the first paint, so the poster and the words come first.
  var later = function () { requestAnimationFrame(function () { setTimeout(start, 0); }); };
  if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
})();
