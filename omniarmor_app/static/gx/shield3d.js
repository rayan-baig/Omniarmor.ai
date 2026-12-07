/* OmniArmor's signature object (1.30.0): a faceted glass shield, with check marks orbiting it that lock into
   its ring one by one, the ring filling as each one lands, and then a slow idle float.

   Hand-written WebGL (no library, no downloaded model: every shape is built here in code). gx.js imports this
   file only when the hero is near the screen, after the page has painted its poster (a picture of this same
   scene at its first frame, static/gx/shield-*.webp), and only when motion is welcome (not prefers-reduced-motion,
   not Save-Data, enough memory, WebGL present). The canvas is decorative (aria-hidden): the page's words carry
   the meaning.

   mount(box, options) draws into a canvas laid over the poster inside `box` and returns { dispose }.
   options.still = a time in seconds draws that one frame and stops (tools/gx_render.py uses it to make the
   posters), options.mode = "badge" draws only the shield, in options.palette's colours (the Academy's tracks). */

const PALETTES = {
  brand: [[0.898, 0.149, 0.110], [0.961, 0.573, 0.204]],     // #E5261C → #F59234, the logo's blend
  launchpad: [[0.898, 0.149, 0.110], [1.0, 0.541, 0.361]],
  trailblazer: [[0.898, 0.149, 0.110], [0.961, 0.573, 0.204]],
  summit: [[0.961, 0.573, 0.204], [1.0, 0.878, 0.541]],
  titan: [[0.353, 0.690, 0.941], [0.498, 0.906, 1.0]],
};

// --- Small matrix helpers (column-major 4x4) ------------------------------------------------------------
function ident() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; }
function mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
    o[c * 4 + r] = s;
  }
  return o;
}
function perspective(fov, aspect, near, far) {
  const t = 1 / Math.tan(fov / 2), m = new Float32Array(16);
  m[0] = t / aspect; m[5] = t; m[10] = (far + near) / (near - far); m[11] = -1; m[14] = (2 * far * near) / (near - far);
  return m;
}
function translate(x, y, z) { const m = ident(); m[12] = x; m[13] = y; m[14] = z; return m; }
function scale(s) { const m = ident(); m[0] = m[5] = m[10] = s; return m; }
function rotX(a) { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[5] = c; m[6] = s; m[9] = -s; m[10] = c; return m; }
function rotY(a) { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[2] = -s; m[8] = s; m[10] = c; return m; }
function rotZ(a) { const m = ident(), c = Math.cos(a), s = Math.sin(a); m[0] = c; m[1] = s; m[4] = -s; m[5] = c; return m; }
function chain(...ms) { return ms.reduce((acc, m) => mul(acc, m)); }
function apply(m, p) {
  return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14], m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]];
}

// The UI easing, cubic-bezier(.2,.8,.2,1), solved for x by Newton's method.
function ease(x) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bx = (t) => 3 * (1 - t) * (1 - t) * t * 0.2 + 3 * (1 - t) * t * t * 0.2 + t * t * t;
  const by = (t) => 3 * (1 - t) * (1 - t) * t * 0.8 + 3 * (1 - t) * t * t * 1.0 + t * t * t;
  let t = x;
  for (let i = 0; i < 6; i++) {
    const d = (bx(t + 1e-4) - bx(t - 1e-4)) / 2e-4;
    if (!d) break;
    t -= (bx(t) - x) / d;
    t = Math.min(1, Math.max(0, t));
  }
  return by(t);
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, u) => a + (b - a) * u;

// --- Geometry: interleaved [x y z  nx ny nz  aux0 aux1] ------------------------------------------------
function Builder() { this.v = []; }
Builder.prototype.tri = function (a, b, c, auxA, auxB, auxC, ref) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  nx /= len; ny /= len; nz /= len;
  // Face outward: away from the reference point inside the solid.
  const cx = (a[0] + b[0] + c[0]) / 3 - ref[0], cy = (a[1] + b[1] + c[1]) / 3 - ref[1], cz = (a[2] + b[2] + c[2]) / 3 - ref[2];
  if (nx * cx + ny * cy + nz * cz < 0) { nx = -nx; ny = -ny; nz = -nz; }
  for (const [p, aux] of [[a, auxA], [b, auxB], [c, auxC]]) this.v.push(p[0], p[1], p[2], nx, ny, nz, aux[0], aux[1]);
};

const CENTER = [0, 0.05];

function shieldOutline() {
  const right = [];
  const topN = 4, sideN = 10;
  for (let i = 0; i < topN; i++) { const u = i / topN; right.push([0.84 * u, 1.0 - 0.1 * u * u]); }
  for (let i = 0; i <= sideN; i++) {
    const s = i / sideN;
    right.push([0.86 * Math.pow(Math.max(0, 1 - Math.pow(s, 2.3)), 0.55), 0.9 - s * 1.95]);
  }
  const left = right.slice(1, -1).reverse().map(([x, y]) => [-x, y]);
  return right.concat(left);
}

function buildShield() {
  const b = new Builder(), out = shieldOutline(), n = out.length;
  const rings = [[1.0, 0.0, 0], [0.8, 0.15, 0.035], [0.6, 0.255, 0.012], [0.56, 0.27, 0]];    // scale, height, facet jitter
  const at = (k, i) => {
    const [s, z, j] = rings[k], p = out[i % n];
    return [CENTER[0] + (p[0] - CENTER[0]) * s, CENTER[1] + (p[1] - CENTER[1]) * s, z + (i % 2 ? j : -j)];
  };
  const ref = [0, 0.05, 0.02];
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const a = at(k, i), bb = at(k, i + 1), c = at(k + 1, i), d = at(k + 1, i + 1);
      const ra = [rings[k][0], 0], rc = [rings[k + 1][0], 0];
      b.tri(a, bb, d, ra, ra, rc, ref);
      b.tri(a, d, c, ra, rc, rc, ref);
    }
  }
  // A flat, polished plate in the middle, where the ring sits.
  const top = [CENTER[0], CENTER[1], 0.27];
  for (let i = 0; i < n; i++) b.tri(at(3, i), at(3, i + 1), top, [0.56, 0], [0.56, 0], [0, 0], [0, 0.05, 0]);
  // The rim: a bevel out and back, then the flat back.
  const rim = (s, z) => (i) => { const p = out[i % n]; return [CENTER[0] + (p[0] - CENTER[0]) * s, CENTER[1] + (p[1] - CENTER[1]) * s, z]; };
  const bands = [rim(1.0, 0), rim(1.035, -0.07), rim(1.0, -0.2)];
  for (let k = 0; k < bands.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const a = bands[k](i), bb = bands[k](i + 1), c = bands[k + 1](i), d = bands[k + 1](i + 1);
      b.tri(a, bb, d, [1, 1], [1, 1], [1, 1], ref);
      b.tri(a, d, c, [1, 1], [1, 1], [1, 1], ref);
    }
  }
  const back = [CENTER[0], CENTER[1], -0.2];
  for (let i = 0; i < n; i++) b.tri(bands[2](i), bands[2](i + 1), back, [1, 1], [1, 1], [1, 1], [0, 0.05, 0.3]);
  return new Float32Array(b.v);
}

const RING_R = 0.4, RING_Z = 0.29;

function buildRing() {
  // A smooth glass tube: aux0 = how far round it is from the top, clockwise (0..1), so it can fill like a gauge.
  const v = [], seg = 72, side = 12, r = 0.05;
  const pt = (i, j) => {
    const a = (i / seg) * Math.PI * 2, b = (j / side) * Math.PI * 2;
    const dx = Math.sin(a), dy = Math.cos(a);
    const x = CENTER[0] + (RING_R + r * Math.cos(b)) * dx, y = CENTER[1] + (RING_R + r * Math.cos(b)) * dy, z = RING_Z + r * Math.sin(b);
    return [x, y, z, Math.cos(b) * dx, Math.cos(b) * dy, Math.sin(b), i / seg, 0];
  };
  for (let i = 0; i < seg; i++) for (let j = 0; j < side; j++) {
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i, j + 1), d = pt(i + 1, j + 1);
    if (i + 1 === seg) { b[6] = 1; d[6] = 1; }
    v.push(...a, ...b, ...d, ...a, ...d, ...c);
  }
  return new Float32Array(v);
}

function buildCheck() {
  // A check mark: two bevelled bars, short then long, as a solid.
  const b = new Builder(), w = 0.1, d = 0.075;
  const bar = (p, q, ref) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), px = -dy / L * w, py = dx / L * w;
    const ex = dx / L * w * 0.9, ey = dy / L * w * 0.9;
    const P = [p[0] - ex, p[1] - ey], Q = [q[0] + ex, q[1] + ey];
    const c = [[P[0] + px, P[1] + py], [Q[0] + px, Q[1] + py], [Q[0] - px, Q[1] - py], [P[0] - px, P[1] - py]];
    const f = c.map(([x, y]) => [x, y, d]), k = c.map(([x, y]) => [x, y, -d]);
    const quad = (a, bb, cc, dd) => { b.tri(a, bb, cc, [0, 0], [0, 0], [0, 0], ref); b.tri(a, cc, dd, [0, 0], [0, 0], [0, 0], ref); };
    quad(f[0], f[1], f[2], f[3]); quad(k[0], k[1], k[2], k[3]);
    for (let i = 0; i < 4; i++) quad(f[i], f[(i + 1) % 4], k[(i + 1) % 4], k[i]);
  };
  const A = [-0.42, 0.02], B = [-0.13, -0.27], C = [0.46, 0.34];
  bar(A, B, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, 0]);
  bar(B, C, [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2, 0]);
  return new Float32Array(b.v);
}

// --- Shaders -------------------------------------------------------------------------------------------
const MESH_VS = `
attribute vec3 aPos; attribute vec3 aNor; attribute vec2 aAux;
uniform mat4 uModel; uniform mat4 uVP;
varying vec3 vW; varying vec3 vN; varying vec2 vAux; varying vec3 vL;
void main(){ vec4 w = uModel * vec4(aPos, 1.0); vW = w.xyz; vN = mat3(uModel) * aNor; vAux = aAux; vL = aPos; gl_Position = uVP * w; }`;

const MESH_FS = `
precision highp float;
varying vec3 vW; varying vec3 vN; varying vec2 vAux; varying vec3 vL;
uniform vec3 uCam; uniform float uKind; uniform vec3 uTint; uniform vec3 uTint2;
uniform float uGlow; uniform float uFill; uniform float uLit; uniform float uFlash; uniform float uAlpha;
vec3 env(vec3 r){
  float top = smoothstep(0.55, 0.9, r.y) * smoothstep(0.9, 0.3, abs(r.x));
  float stripL = exp(-pow((r.x + 0.7) * 6.0, 2.0)) * smoothstep(-0.5, 0.4, r.y);
  float stripR = exp(-pow((r.x - 0.8) * 7.0, 2.0)) * smoothstep(-0.6, 0.3, r.y);
  float low = smoothstep(0.1, -0.9, r.y);
  return mix(vec3(1.0, 0.93, 0.86), uTint2, 0.45) * top * 0.95 + vec3(1.0, 0.86, 0.74) * stripL * 0.75 + uTint2 * stripR * 1.1 + uTint * low * 0.7;
}
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(uCam - vW);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 3.0);
  vec3 R = reflect(-V, N);
  vec3 L = normalize(vec3(-0.45, 0.8, 0.75)); vec3 H = normalize(L + V);
  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, H), 0.0), 70.0);
  vec3 Lr = normalize(vec3(0.85, 0.35, -0.5));
  float rim = pow(1.0 - ndv, 2.0) * clamp(dot(N, Lr) + 0.55, 0.0, 1.0);
  vec3 col;
  if (uKind < 0.5) {
    float rad = vAux.x;
    float edge = vAux.y;
    vec3 ember = mix(uTint, uTint2, 0.4);
    vec3 inner = mix(ember, uTint * 0.6, smoothstep(0.1, 1.0, rad));
    float fall = max(1.0 - rad * 0.95, 0.0);
    vec3 body = vec3(0.028, 0.016, 0.016) + inner * (0.1 + 1.2 * uGlow) * pow(fall, 2.4)
        + uTint2 * pow(fall, 7.0) * uGlow * 0.9;
    col = body * (0.6 + 0.5 * diff) + env(R) * (0.05 + 0.9 * fres) * (1.0 - edge * 0.4) + spec * vec3(1.0, 0.95, 0.88) * 1.3
        + rim * mix(uTint, uTint2, 0.6) * (0.9 + 1.1 * uGlow) + edge * uTint * (0.05 + 0.12 * uGlow)
        + fres * uTint * (0.35 + 0.5 * uGlow);
  } else if (uKind < 1.5) {
    float a = vAux.x;
    float on = smoothstep(uFill + 0.004, uFill - 0.012, a) * step(0.001, uFill);
    vec3 dim = vec3(0.07, 0.045, 0.04);
    vec3 hot = mix(uTint, uTint2, a) * (1.7 + 0.6 * uGlow);
    col = mix(dim, hot, on) + env(R) * (0.18 + 0.8 * fres) + spec * 1.1;
  } else if (uKind < 2.5) {
    vec3 dim = mix(uTint, uTint2, 0.5) * 0.5 + vec3(0.04, 0.02, 0.01);
    vec3 hot = mix(uTint2, vec3(1.0, 0.9, 0.7), 0.15) * 1.5;
    col = mix(dim, hot, uLit) * (0.62 + 0.45 * diff) + env(R) * (0.14 + 0.7 * fres) + spec * 1.2
        + uFlash * vec3(1.0, 0.86, 0.62) * 1.8;
  } else {
    // A track badge: bright tinted glass, lit from the top left.
    float g = clamp((vL.y + 1.05) / 2.1, 0.0, 1.0);
    vec3 base = mix(uTint, uTint2, g);
    col = base * (0.5 + 0.6 * diff) * (1.0 - vAux.y * 0.3) + env(R) * 0.35 * fres + spec * 0.8
        + rim * uTint2 * 0.5;
    gl_FragColor = vec4(clamp(col, 0.0, 1.0) * uAlpha, uAlpha);
    return;
  }
  col = vec3(1.0) - exp(-col * 1.35);
  gl_FragColor = vec4(col * uAlpha, uAlpha);
}`;

const GLOW_VS = `
attribute vec2 aCorner; uniform vec4 uCenter; uniform vec2 uSize;
varying vec2 vC;
void main(){ vC = aCorner; gl_Position = vec4(uCenter.xy / uCenter.w + aCorner * uSize, 0.0, 1.0); }`;

const GLOW_FS = `
precision mediump float; varying vec2 vC; uniform vec3 uColor; uniform float uPower; uniform float uSharp;
void main(){ float d = dot(vC, vC); float g = exp(-d * uSharp) * uPower * (1.0 - smoothstep(0.7, 1.0, d));
  vec3 c = uColor * g; gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0)); }`;

const DOT_VS = `
attribute vec4 aDot; uniform mat4 uVP; uniform float uTime; uniform float uPx;
varying float vA;
void main(){
  float s = aDot.w;
  vec3 p = aDot.xyz + vec3(sin(uTime * 0.21 + s * 40.0) * 0.12, mod(uTime * 0.05 + s * 3.0, 1.0) * 0.6 - 0.3, cos(uTime * 0.17 + s * 25.0) * 0.12);
  vec4 c = uVP * vec4(p, 1.0);
  gl_Position = c;
  float blur = abs(c.w - 6.2) * 0.9;
  gl_PointSize = uPx * (1.4 + blur * 2.2 + fract(s * 13.0)) ;
  vA = (0.55 / (1.0 + blur * 2.5)) * (0.4 + 0.6 * fract(s * 7.0));
}`;

const DOT_FS = `
precision mediump float; varying float vA; uniform vec3 uColor;
void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); float a = smoothstep(1.0, 0.0, d) * vA;
  gl_FragColor = vec4(uColor * a, a); }`;

function compile(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
  return { p, u };
}

// --- The scene's timeline ------------------------------------------------------------------------------
const LOCKS = 5, ORBITERS = 3;
const LOCK_START = 0.1, LOCK_GAP = 0.17, LOCK_DUR = 0.42;
const DONE_AT = LOCK_START + LOCK_GAP * (LOCKS - 1) + LOCK_DUR;     // 1.20 s: the last check lands

function orbitPos(theta, radius, tiltX, tiltZ, lift) {
  const p = [Math.cos(theta) * radius, lift, Math.sin(theta) * radius, 1];
  const q = apply(mul(rotZ(tiltZ), rotX(tiltX)), p);
  return [q[0], q[1] + 0.02, q[2]];
}
const SLOT_R = 0.66;
function slot(i) {
  const a = (i / LOCKS) * Math.PI * 2;
  return [CENTER[0] + SLOT_R * Math.sin(a), CENTER[1] + SLOT_R * Math.cos(a), 0.3];
}

export function sceneAt(t) {
  const checks = [];
  for (let i = 0; i < LOCKS; i++) {
    // Spread round the front of the orbit, so each one's flight in is seen.
    const theta = 0.35 + i * 1.05 + t * 0.62;
    const o = orbitPos(theta, 1.36, -0.32, 0.16, 0);
    const tumble = [0.35 * Math.sin(t * 1.1 + i), 0.9 * Math.sin(t * 0.8 + i * 2.1), 0.25 * Math.sin(t + i)];
    const start = LOCK_START + i * LOCK_GAP;
    const u = ease(clamp01((t - start) / LOCK_DUR));
    const s = slot(i);
    const landed = t - (start + LOCK_DUR);
    checks.push({
      pos: [mix(o[0], s[0], u), mix(o[1], s[1], u), mix(o[2], s[2], u)],
      rot: [mix(tumble[0], 0, u), mix(tumble[1], 0, u), mix(tumble[2], 0, u)],
      size: mix(0.27, 0.19, u), lit: mix(0.88, 1, u), flash: landed >= 0 ? Math.exp(-landed * 7) : 0,
    });
  }
  for (let i = 0; i < ORBITERS; i++) {
    const theta = 2.2 + i * (Math.PI * 2 / ORBITERS) + t * 0.42;
    const o = orbitPos(theta, 1.5, -0.3, 0.16, 0.05);
    checks.push({ pos: o, rot: [0.25 * Math.sin(t * 0.6 + i), 0.6 * Math.sin(t * 0.7 + i * 2), 0.2], size: 0.17, lit: 0.7, flash: 0 });
  }
  let fill = 0;
  for (let i = 0; i < LOCKS; i++) fill += ease(clamp01((t - (LOCK_START + i * LOCK_GAP + LOCK_DUR)) / 0.22)) / LOCKS;
  const after = t - DONE_AT;
  const pulse = after > 0 ? Math.min(1, after / 0.12) * Math.exp(-Math.max(0, after - 0.12) * 2.6) : 0;
  const idle = 0.5 + 0.06 * Math.sin(t * Math.PI * 2 / 6);
  const glow = mix(0.32, idle, clamp01(after / 0.6)) + pulse * 0.6;
  const big = ease(clamp01((t - DONE_AT + 0.05) / 0.45));
  return { checks, fill, glow, big, flare: pulse };
}

// --- Mounting ------------------------------------------------------------------------------------------
export function mount(box, options = {}) {
  const badge = options.mode === "badge";
  const pal = PALETTES[options.palette] || PALETTES.brand;
  const canvas = document.createElement("canvas");
  canvas.className = "gx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.setAttribute("role", "presentation");
  // A sharp screen (2x and up) needs no multisampling, which costs the most on a weak graphics chip.
  const gl = canvas.getContext("webgl", { alpha: true, antialias: (window.devicePixelRatio || 1) < 1.75 || options.still != null, premultipliedAlpha: true,
    preserveDrawingBuffer: options.still != null, powerPreference: "low-power" });
  if (!gl) return null;
  box.appendChild(canvas);

  const mesh = compile(gl, MESH_VS, MESH_FS), glowP = compile(gl, GLOW_VS, GLOW_FS), dotP = compile(gl, DOT_VS, DOT_FS);
  const buffer = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return { b, count: data.length / 8, data }; };
  const shield = buffer(buildShield()), ring = buffer(buildRing()), check = buffer(buildCheck());
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const dots = [];
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2, r = 1.0 + rnd() * 1.4;
    dots.push(Math.cos(a) * r, (rnd() - 0.5) * 2.6, Math.sin(a) * r - 0.3, rnd());
  }
  const dotBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dots), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(mesh.p, "aPos"), aNor = gl.getAttribLocation(mesh.p, "aNor"), aAux = gl.getAttribLocation(mesh.p, "aAux");
  const aCorner = gl.getAttribLocation(glowP.p, "aCorner"), aDot = gl.getAttribLocation(dotP.p, "aDot");

  let width = 0, height = 0, dpr = 1;
  const phone = window.matchMedia("(max-width: 600px), (pointer: coarse)").matches;
  function resize() {
    const r = box.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, options.dpr || (phone ? 1.5 : 2));
    // And at most about 0.8 million pixels: a soft, glowing object looks the same, and a laptop stays at 60 fps.
    if (!options.dpr) dpr = Math.min(dpr, Math.sqrt(800000 / Math.max(1, r.width * r.height)));
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (w !== width || h !== height) { width = w; height = h; canvas.width = w; canvas.height = h; }
  }
  resize();

  // Pointer and scroll parallax: a few degrees, eased.
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  function onPointer(e) {
    const r = box.getBoundingClientRect();
    look.tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
    look.ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
  }
  if (options.still == null) window.addEventListener("pointermove", onPointer, { passive: true });

  const CAM = [0, 0, 6.2];
  function drawMesh(buf, model, kind, extra) {
    gl.useProgram(mesh.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf.b);
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(aNor); gl.vertexAttribPointer(aNor, 3, gl.FLOAT, false, 32, 12);
    gl.enableVertexAttribArray(aAux); gl.vertexAttribPointer(aAux, 2, gl.FLOAT, false, 32, 24);
    gl.uniformMatrix4fv(mesh.u.uModel, false, model);
    gl.uniform1f(mesh.u.uKind, kind);
    gl.uniform1f(mesh.u.uLit, extra.lit || 0);
    gl.uniform1f(mesh.u.uFlash, extra.flash || 0);
    gl.uniform1f(mesh.u.uAlpha, extra.alpha == null ? 1 : extra.alpha);
    gl.drawArrays(gl.TRIANGLES, 0, buf.count);
  }
  function drawGlow(vp, at, size, color, power, sharp) {
    gl.useProgram(glowP.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.enableVertexAttribArray(aCorner); gl.vertexAttribPointer(aCorner, 2, gl.FLOAT, false, 0, 0);
    gl.uniform4fv(glowP.u.uCenter, apply(vp, [at[0], at[1], at[2], 1]));
    gl.uniform2f(glowP.u.uSize, size * height / width, size);
    gl.uniform3fv(glowP.u.uColor, color);
    gl.uniform1f(glowP.u.uPower, power);
    gl.uniform1f(glowP.u.uSharp, sharp);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function frame(t) {
    resize();
    look.x += (look.tx - look.x) * 0.06;
    look.y += (look.ty - look.y) * 0.06;
    const s = badge ? null : sceneAt(t);
    const idleT = Math.max(0, t - (badge ? 0 : DONE_AT));
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const aspect = width / height;
    // Keep the whole scene in frame in a tall or a wide box.
    const fov = aspect < 1 ? 2 * Math.atan(Math.tan(0.26) / aspect) : 0.52;
    const vp = mul(perspective(fov, aspect, 0.1, 30), translate(-CAM[0], -CAM[1], -CAM[2]));
    const sway = badge ? (options.yaw || -0.16) : -0.18 + 0.2 * Math.sin(idleT * Math.PI * 2 / 10) + look.x * 0.07;
    const pitch = badge ? 0.06 : 0.05 + 0.05 * Math.sin(idleT * Math.PI * 2 / 8) + look.y * 0.05 - scrollTilt * 0.04;
    const bob = badge ? 0 : 0.05 * Math.sin(idleT * Math.PI * 2 / 7);
    const size = badge ? 1.18 : 1.0;
    const model = chain(translate(0, bob, 0), rotY(sway), rotX(pitch), scale(size));

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (!badge) {
      // The big glow behind the shield is the stage's own CSS (app.css, .gx-stage::before), under the poster and
      // the canvas alike: the browser composites it for free. The scene only sets how bright it is.
      if (s.glow !== lastGlow) { lastGlow = s.glow; box.style.setProperty("--gx-glow", s.glow.toFixed(3)); }
    } else {
      drawGlow(vp, [0, 0, -0.6], 0.9, pal[0], 0.35, 4.5);
    }

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.useProgram(mesh.p);
    gl.uniformMatrix4fv(mesh.u.uVP, false, vp);
    gl.uniform3fv(mesh.u.uCam, CAM);
    gl.uniform3fv(mesh.u.uTint, pal[0]);
    gl.uniform3fv(mesh.u.uTint2, pal[1]);
    gl.uniform1f(mesh.u.uGlow, badge ? 0.4 : s.glow);
    gl.uniform1f(mesh.u.uFill, badge ? 0 : s.fill);
    drawMesh(shield, model, badge ? 3 : 0, {});
    if (!badge) {
      drawMesh(ring, model, 1, {});
      for (const c of s.checks) {
        const m = mul(model, chain(translate(c.pos[0], c.pos[1], c.pos[2]), rotY(c.rot[1]), rotX(c.rot[0]), rotZ(c.rot[2]), scale(c.size)));
        drawMesh(check, m, 2, c);
      }
      if (s.big > 0) {
        const m = mul(model, chain(translate(CENTER[0] + 0.015, CENTER[1] + 0.0, 0.34), scale(0.46 * s.big)));
        drawMesh(check, m, 2, { lit: 1, flash: s.flare * 0.8 });
      }
      // Drifting motes, soft and out of focus away from the shield: depth without a blur pass.
      gl.depthMask(false);
      gl.useProgram(dotP.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf);
      gl.enableVertexAttribArray(aDot); gl.vertexAttribPointer(aDot, 4, gl.FLOAT, false, 0, 0);
      gl.uniformMatrix4fv(dotP.u.uVP, false, vp);
      gl.uniform1f(dotP.u.uTime, t);
      gl.uniform1f(dotP.u.uPx, dpr * Math.max(1, height / dpr / 260));
      gl.uniform3fv(dotP.u.uColor, pal[1]);
      gl.drawArrays(gl.POINTS, 0, dots.length / 4);
      gl.depthMask(true);
      if (s.flare > 0.01) {
        gl.disable(gl.DEPTH_TEST);
        drawGlow(vp, apply(model, [CENTER[0], CENTER[1], 0.4, 1]), 0.5, [1, 0.8, 0.55], s.flare * 0.5, 6.0);
      }
    }
  }

  let scrollTilt = 0, lastGlow = -1;
  let raf = 0, running = false, visible = true, startAt = 0, elapsed = 0, last = 0;
  function loop(now) {
    raf = 0;
    if (!running) return;
    if (!startAt) startAt = now;
    elapsed += Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const r = box.getBoundingClientRect();
    scrollTilt = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
    frame(elapsed);
    if (!box.classList.contains("gx-live")) box.classList.add("gx-live");
    raf = requestAnimationFrame(loop);
  }
  function play() { if (!running && visible && !document.hidden) { running = true; last = 0; raf = requestAnimationFrame(loop); } }
  function pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

  if (options.still != null) {
    frame(options.still);
    box.classList.add("gx-live");
    return { dispose() { canvas.remove(); }, canvas };
  }
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible) play(); else pause();
  });
  io.observe(box);
  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVis);
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => { if (!running) frame(elapsed); }) : null;
  if (ro) ro.observe(box);
  function dispose() {
    pause();
    io.disconnect();
    if (ro) ro.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("pagehide", dispose);
    const lose = gl.getExtension("WEBGL_lose_context");
    if (lose) lose.loseContext();
    canvas.remove();
    box.classList.remove("gx-live");
  }
  window.addEventListener("pagehide", dispose);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dispose(); });
  play();
  return { dispose, canvas };
}
