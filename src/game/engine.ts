import * as THREE from "three";
import { AKM } from "./models/ak47";
import { AWM } from "./models/awm";
import { P320 } from "./models/p320";
import { SHOTGUN } from "./models/shotgun";
import { SOLD } from "./models/soldier";

const $ = (id: string): any => document.getElementById(id),
  R = Math.random,
  H = Math.hypot;
const S = {
  name: "You",
  vol: 80,
  sens: 100,
  aa: false,
  ff: false,
  nt: 4,
  ns: 4,
  side: 0,
  diff: 1,
  bw: [true, true, true, true, true],
};
function aw(i) {
  return S.bw[i] ? i : [0, 1, 4, 3, 2].find((j) => S.bw[j]);
}
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ec8e6);
scene.fog = new THREE.Fog(0xcdb98f, 40, 115);
const cam = new THREE.PerspectiveCamera(
  75,
  innerWidth / innerHeight,
  0.05,
  200,
);
cam.rotation.order = "YXZ";
scene.add(cam);
const rend = new THREE.WebGLRenderer({ antialias: true });
rend.setSize(innerWidth, innerHeight);
document.body.appendChild(rend.domElement);
scene.add(new THREE.HemisphereLight(0xfff2d6, 0x8a7650, 0.95));
const sun = new THREE.DirectionalLight(0xffffff, 0.55);
sun.position.set(30, 50, 20);
scene.add(sun);
addEventListener("resize", () => {
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
  rend.setSize(innerWidth, innerHeight);
});

/* ---------- MAP ---------- */
const B = [];
let MG: any, MAP: any;
const TAN = 0xd6b87e,
  DK = 0xa8834a,
  CR = 0x8a5a2b,
  BL = 0x3f6ea8;
function mkTex(f) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const q = c.getContext("2d");
  f(q);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function nz(q, col, n, a, sz = 4) {
  for (let i = 0; i < n; i++) {
    q.fillStyle = `rgba(${col},${R() * a})`;
    q.fillRect(R() * 128, R() * 128, 1 + R() * sz, 1 + R() * sz);
  }
}
const TX = {
  sand: mkTex((q) => {
    q.fillStyle = "#d3b57e";
    q.fillRect(0, 0, 128, 128);
    nz(q, "110,80,40", 300, 0.3);
    q.strokeStyle = "#9a7a46";
    q.lineWidth = 2;
    for (let y = 0; y < 128; y += 32) {
      q.beginPath();
      q.moveTo(0, y);
      q.lineTo(128, y);
      q.stroke();
      for (let x = ((y / 32) % 2) * 32; x < 128; x += 64) {
        q.beginPath();
        q.moveTo(x, y);
        q.lineTo(x, y + 32);
        q.stroke();
      }
    }
  }),
  crate: mkTex((q) => {
    q.fillStyle = "#9a6a35";
    q.fillRect(0, 0, 128, 128);
    nz(q, "60,35,10", 200, 0.35);
    q.strokeStyle = "#5a3a18";
    q.lineWidth = 3;
    for (let y = 0; y < 128; y += 32) {
      q.beginPath();
      q.moveTo(0, y);
      q.lineTo(128, y);
      q.stroke();
    }
    q.lineWidth = 8;
    q.strokeRect(4, 4, 120, 120);
    q.lineWidth = 5;
    q.beginPath();
    q.moveTo(8, 8);
    q.lineTo(120, 120);
    q.moveTo(120, 8);
    q.lineTo(8, 120);
    q.stroke();
  }),
  house: mkTex((q) => {
    q.fillStyle = "#e8d6ab";
    q.fillRect(0, 0, 128, 128);
    nz(q, "120,90,50", 160, 0.15);
    q.fillStyle = "#7a5a3a";
    q.fillRect(0, 112, 128, 16);
    [
      [18, 34],
      [84, 34],
    ].forEach(([x, y]) => {
      q.fillStyle = "#6a4a2a";
      q.fillRect(x - 4, y - 4, 36, 46);
      q.fillStyle = "#4a7ea8";
      q.fillRect(x, y, 28, 38);
      q.fillStyle = "#6a4a2a";
      q.fillRect(x + 12, y, 4, 38);
      q.fillRect(x, y + 17, 28, 4);
    });
  }),
  door: mkTex((q) => {
    q.fillStyle = "#3f6ea8";
    q.fillRect(0, 0, 128, 128);
    nz(q, "20,30,60", 120, 0.3);
    q.strokeStyle = "#26466e";
    q.lineWidth = 4;
    q.strokeRect(6, 6, 116, 116);
    q.strokeRect(20, 20, 88, 88);
  }),
  roof: mkTex((q) => {
    q.fillStyle = "#a5482f";
    q.fillRect(0, 0, 128, 128);
    nz(q, "60,20,10", 200, 0.3);
    q.strokeStyle = "#6a2a18";
    q.lineWidth = 3;
    for (let y = 0; y < 128; y += 16) {
      q.beginPath();
      q.moveTo(0, y);
      q.lineTo(128, y);
      q.stroke();
    }
  }),
  grass: mkTex((q) => {
    q.fillStyle = "#5a9440";
    q.fillRect(0, 0, 128, 128);
    nz(q, "30,80,20", 400, 0.5, 3);
    nz(q, "120,170,70", 300, 0.4, 2);
    q.strokeStyle = "#3f7a2c";
    for (let i = 0; i < 120; i++) {
      const x = R() * 128,
        y = R() * 128;
      q.beginPath();
      q.moveTo(x, y);
      q.lineTo(x + R() * 4 - 2, y - 4 - R() * 4);
      q.stroke();
    }
  }),
};
const MC = {};
let bi = 0;
function tx(k, rx, ry) {
  const t = TX[k].clone();
  t.needsUpdate = true;
  t.repeat.set(rx, ry);
  return t;
}
function fm(k, a, b, sc) {
  const rx = k == "crate" ? 1 : a / sc,
    ry = k == "crate" ? 1 : b / sc,
    key = k + rx.toFixed(2) + ry.toFixed(2);
  return (
    MC[key] ||
    (MC[key] = new THREE.MeshLambertMaterial({
      map: tx(k, rx, ry),
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    }))
  );
}
function box(x, z, w, d, h, c) {
  const big =
      c != CR &&
      c != BL &&
      w >= 8 &&
      d >= 8 &&
      w <= 24 &&
      d <= 24 &&
      h >= 3 &&
      h <= 5,
    k = c == CR ? "crate" : c == BL ? "door" : big ? "house" : "sand",
    sc = k == "house" ? 6 : 4,
    vw = w - 0.03,
    vd = d - 0.03,
    vh = h - 0.01 - (bi++ % 7) * 0.004;
  const m = new THREE.Mesh(new THREE.BoxGeometry(vw, vh, vd), [
    fm(k, vd, vh, sc),
    fm(k, vd, vh, sc),
    fm(k, vw, vd, sc),
    fm(k, vw, vd, sc),
    fm(k, vw, vh, sc),
    fm(k, vw, vh, sc),
  ]);
  m.position.set(x, vh / 2 + 0.005, z);
  MG.add(m);
  if (big) {
    const r = new THREE.Mesh(
      new THREE.ConeGeometry(0.5, 1, 4).rotateY(Math.PI / 4),
      fm("roof", 6, 6, 6),
    );
    r.scale.set((w + 1) / 0.707, 2.2, (d + 1) / 0.707);
    r.material = r.material.clone();
    r.material.color.setHex([0xffffff, 0xc8d8e8, 0xe8c898, 0xb8d8b8][bi % 4]);
    r.position.set(x, h + 1.1, z);
    MG.add(r);
  }
  deco(x, z, w, d, h, k, big);
  B.push({
    x0: x - w / 2,
    x1: x + w / 2,
    z0: z - d / 2,
    z1: z + d / 2,
    top: h,
  });
}
const DCUB = [],
  DSPH = [],
  PAL = [
    [0xe6cf9c, 0x8a6a3c, 0xb8955a],
    [0xd9c2a0, 0x7a5a3a, 0xa8855a],
    [0xefd9a8, 0x9a7a4a, 0xc09a60],
  ];
function cub(x, y, z, w, h, d, c) {
  DCUB.push([x, y, z, w, h, d, c]);
}
function sph(x, y, z, r, c) {
  DSPH.push([x, y, z, r, c]);
}
function flushDecor() {
  const q0 = new THREE.Quaternion(),
    M4 = new THREE.Matrix4(),
    col = new THREE.Color();
  const mk = (geo, mt, L, f) => {
    if (!L.length) return;
    const m = new THREE.InstancedMesh(geo, mt, L.length);
    L.forEach((a, i) => {
      M4.compose(new THREE.Vector3(a[0], a[1], a[2]), q0, f(a));
      m.setMatrixAt(i, M4);
      m.setColorAt(i, col.setHex(a[a.length - 1]));
    });
    m.frustumCulled = false;
    MG.add(m);
  };
  mk(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshLambertMaterial(),
    DCUB,
    (a) => new THREE.Vector3(a[3], a[4], a[5]),
  );
  mk(
    new THREE.SphereGeometry(1, 8, 6),
    new THREE.MeshLambertMaterial({ flatShading: true }),
    DSPH,
    (a) => new THREE.Vector3(a[3], a[3], a[3]),
  );
}
function bush(x, z) {
  const c = [0x3f7a32, 0x4c8c3a, 0x356b2b, 0x5a9a40];
  for (let i = 0; i < 4; i++) {
    const r = 0.45 + R() * 0.4;
    sph(x + (R() - 0.5) * 1.1, r * 0.8, z + (R() - 0.5) * 1.1, r, c[i]);
  }
  if (R() < 0.5)
    for (let i = 0; i < 3; i++)
      sph(
        x + (R() - 0.5) * 1.2,
        0.5 + R() * 0.5,
        z + (R() - 0.5) * 1.2,
        0.07,
        0xd03a3a,
      );
}
function tree(x, z) {
  const tr = 0x6a4a2a;
  cub(x, 0.1, z, 1.2, 0.2, 1.2, 0x5a3a1c);
  cub(x, 0.7, z, 0.8, 1.4, 0.8, tr);
  cub(x, 2.1, z, 0.65, 1.4, 0.65, 0x7a5a36);
  cub(x, 3.4, z, 0.5, 1.3, 0.5, tr);
  [
    [0, 4.6, 0, 1.2],
    [1, 4.2, 0.4, 0.85],
    [-0.9, 4.3, -0.3, 0.85],
    [0.3, 4.4, -1, 0.8],
    [-0.4, 4.1, 0.9, 0.8],
  ].forEach(([a, b, c, r], i) =>
    sph(x + a, b, z + c, r, [0x3a8a3a, 0x4aa044, 0x2f7a34][i % 3]),
  );
  B.push({ x0: x - 0.45, x1: x + 0.45, z0: z - 0.45, z1: z + 0.45, top: 5.5 });
}
function deco(x, z, w, d, h, k, big) {
  const sx = [-1, 1],
    [qc, pc, cc] = PAL[bi % 3];
  if (k == "crate") {
    for (const a of sx)
      for (const b of sx) {
        cub(x + (a * w) / 2, 0.14, z + (b * d) / 2, 0.28, 0.28, 0.28, 0x4a2f14);
        cub(
          x + (a * w) / 2,
          h - 0.14,
          z + (b * d) / 2,
          0.28,
          0.28,
          0.28,
          0x4a2f14,
        );
        sph(
          x + a * (w / 2 - 0.1),
          h + 0.04,
          z + b * (d / 2 - 0.1),
          0.1,
          0xd8b040,
        );
      }
    cub(x, h + 0.03, z, w * 0.7, 0.06, d * 0.7, 0xa8743a);
    cub(x, h * 0.5, z, w + 0.05, 0.12, d + 0.05, 0x5a3a18);
    return;
  }
  if (k == "door") {
    cub(x, h / 2, z, w + 0.25, h + 0.25, d + 0.25, 0x24466e);
    sph(x + w / 2 + 0.2, h * 0.4, z, 0.12, 0xe0b040);
    return;
  }
  const L = Math.max(w, d);
  cub(x, 0.17, z, w + 0.3, 0.34, d + 0.3, pc);
  for (const a of sx)
    for (const b of sx) {
      cub(
        x + (a * w) / 2,
        (h + 0.2) / 2,
        z + (b * d) / 2,
        0.7,
        h + 0.2,
        0.7,
        qc,
      );
      sph(x + (a * w) / 2, h + 0.22, z + (b * d) / 2, 0.38, cc);
    }
  if (!big && h >= 4) cub(x, h + 0.12, z, w + 0.3, 0.24, d + 0.3, cc);
  if (L > 10)
    for (let t = -L / 2 + 6; t < L / 2 - 2; t += 6) {
      if (w >= d) {
        cub(x + t, h / 2, z + d / 2, 0.7, h, 0.5, qc);
        cub(x + t, h / 2, z - d / 2, 0.7, h, 0.5, qc);
      } else {
        cub(x + w / 2, h / 2, z + t, 0.5, h, 0.7, qc);
        cub(x - w / 2, h / 2, z + t, 0.5, h, 0.7, qc);
      }
    }
  if (big) {
    const dc = [0x5a3a1c, 0x3a5a7a, 0x7a3a3a, 0x3a6a4a][bi % 4];
    cub(x, 1.2, z + d / 2 + 0.05, 1.5, 2.4, 0.14, dc);
    cub(x, 1.3, z + d / 2 + 0.03, 1.9, 2.6, 0.1, qc);
    cub(x, 0.1, z + d / 2 + 0.4, 2.4, 0.2, 0.7, 0x9a9a9a);
    sph(x + 0.5, 1.2, z + d / 2 + 0.17, 0.09, 0xe0b040);
    cub(x, h + 0.1, z, w + 1.1, 0.2, d + 1.1, 0x7a3a22);
    cub(x + w * 0.25, h + 1.6, z - d * 0.2, 0.9, 1.8, 0.9, 0x9a5a3a);
    cub(x + w * 0.25, h + 2.55, z - d * 0.2, 1.15, 0.15, 1.15, 0x6a6a6a);
    sph(x, h + 2.3, z, 0.28, 0xe0b040);
  }
}
function scatter(S) {
  const T = (n, r, f) => {
    for (let i = 0; i < n; i++)
      for (let k = 0; k < 20; k++) {
        const x = (R() * 2 - 1) * (S - 2),
          z = (R() * 2 - 1) * (S - 2);
        if (free(x, z, r)) {
          f(x, z);
          break;
        }
      }
  };
  T(Math.round(S * 0.9), 2, bush);
  T(Math.round(S * 0.14), 3.5, tree);
  T(Math.round(S * 0.5), 1.2, (x, z) => {
    const r = 0.25 + R() * 0.4;
    sph(x, r * 0.5, z, r, [0x8a8478, 0x77705f, 0xa09a88][(R() * 3) | 0]);
  });
  T(S * 3, 0.8, (x, z) => {
    for (let j = 0; j < 3; j++) {
      const h = 0.25 + R() * 0.25;
      cub(
        x + (R() - 0.5) * 0.4,
        h / 2,
        z + (R() - 0.5) * 0.4,
        0.07,
        h,
        0.07,
        [0x3f7a2c, 0x58a03a, 0x2f6a24][j],
      );
    }
  });
  T(Math.round(S * 0.7), 0.8, (x, z) => {
    cub(x, 0.15, z, 0.04, 0.3, 0.04, 0x2f6a24);
    sph(
      x,
      0.34,
      z,
      0.09,
      [0xf2d23a, 0xffffff, 0xe0507a, 0xb070e0][(R() * 4) | 0],
    );
  });
}

function label(t, x, z) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const q = c.getContext("2d");
  q.fillStyle = "#b5894a";
  q.fillRect(0, 0, 64, 64);
  q.fillStyle = "#e8d29a";
  q.font = "bold 52px Verdana";
  q.textAlign = "center";
  q.fillText(t, 32, 52);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 9),
    new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(c) }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.02, z);
  MG.add(m);
}
let NV = null;
function carveMap(rects, cs, S) {
  const n = (2 * S) / cs,
    G = Array.from({ length: n }, () => Array(n).fill(1)),
    W = [];
  rects.forEach(([a, b, c, d, f]) => {
    for (let r = b; r <= d; r++)
      for (let k = a; k <= c; k++) G[r][k] = f ? 1 : 0;
  });
  let act = {};
  for (let r = 0; r <= n; r++) {
    const nk = {};
    if (r < n) {
      for (let k = 0; k < n; ) {
        if (G[r][k]) {
          const a = k;
          while (k < n && G[r][k]) k++;
          const key = a + "-" + (k - 1);
          nk[key] = act[key] || { a, b: k - 1, r0: r };
        } else k++;
      }
    }
    for (const key in act)
      if (!nk[key]) {
        const q = act[key],
          w = (q.b - q.a + 1) * cs,
          d = (r - q.r0) * cs;
        W.push([
          ((q.a + q.b + 1) / 2) * cs - S,
          ((q.r0 + r) / 2) * cs - S,
          w,
          d,
          w * d <= 500 ? 4.5 : 6,
        ]);
      }
    act = nk;
  }
  return W;
}
function spz(t) {
  const q = MAP.sp && MAP.sp[t],
    S = MAP.S;
  return (
    q ||
    (t
      ? [-(S - 5), S - 5, -S * 0.9, -S * 0.5]
      : [-(S - 5), S - 5, S * 0.5, S * 0.9])
  );
}
function tsp(t) {
  let p;
  const q = spz(t);
  for (let i = 0; i < 20; i++) {
    p = { x: q[0] + R() * (q[1] - q[0]), z: q[2] + R() * (q[3] - q[2]) };
    if (free(p.x, p.z, 1)) return p;
  }
  return p;
}
function buildNav() {
  const S = MAP.S,
    cs = 2.5,
    n = Math.round((2 * S) / cs),
    g = new Uint8Array(n * n);
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      g[r * n + c] = free(c * cs - S + cs / 2, r * cs - S + cs / 2, 0.6)
        ? 0
        : 1;
  NV = { S, cs, n, g };
}
function clear(a, b) {
  const d = H(b.x - a.x, b.z - a.z),
    n = Math.ceil(d / 0.8);
  for (let k = 1; k <= n; k++)
    if (
      blocked(a.x + ((b.x - a.x) * k) / n, a.z + ((b.z - a.z) * k) / n, 0, 0.5)
    )
      return false;
  return true;
}
function path(x0, z0, x1, z1) {
  const { S, cs, n, g } = NV,
    cl = (v) => Math.max(0, Math.min(n - 1, Math.floor((v + S) / cs))),
    st = cl(z0) * n + cl(x0),
    t = cl(z1) * n + cl(x1);
  if (g[t]) return null;
  const pv = new Int32Array(n * n).fill(-2);
  pv[st] = -1;
  const q = [st];
  for (let i = 0; i < q.length && pv[t] == -2; i++) {
    const u = q[i],
      ux = u % n,
      uz = (u / n) | 0;
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const x = ux + dx,
        z = uz + dz;
      if (x < 0 || z < 0 || x >= n || z >= n) continue;
      const v = z * n + x;
      if (g[v] || pv[v] != -2) continue;
      pv[v] = u;
      q.push(v);
    }
  }
  if (pv[t] == -2) return null;
  const o = [];
  for (let v = t; v != -1; v = pv[v])
    o.push({
      x: (v % n) * cs - S + cs / 2,
      z: ((v / n) | 0) * cs - S + cs / 2,
    });
  o.reverse();
  const sm = [];
  let a = { x: x0, z: z0 },
    i = 0;
  while (i < o.length) {
    let j = o.length - 1;
    while (j > i && !clear(a, o[j])) j--;
    sm.push(o[j]);
    a = o[j];
    i = j + 1;
  }
  return sm;
}
const cr = (c, r, w, d, h) => [c * 5 - 60, r * 5 - 60, w, d, h],
  cr4 = (c, r, w, d, h) => [c * 4 - 80, r * 4 - 80, w, d, h];
const MAPS = [
  {
    S: 40,
    sky: 0x9ec8e6,
    fog: 0xcdb98f,
    floor: 0xc9aa6c,
    walls: [
      [-34, 0, 12, 2, 5],
      [-14, 0, 20, 2, 5],
      [16, 0, 24, 2, 5],
      [36, 0, 8, 2, 5],
      [-14, 20, 8, 10, 4],
      [14, 20, 8, 10, 4],
      [-30, 18, 6, 6, 3.5],
      [30, 16, 6, 10, 3.5],
      [-20, 10, 2, 8, 3.5],
      [-26, -18, 12, 8, 4.5],
      [26, -20, 10, 10, 4.5],
      [0, -22, 10, 3, 3],
      [-8, 8, 2, 6, 3],
      [8, -8, 2, 6, 3],
    ],
    crates: [
      [34, -8, 3, 3, 1.2],
      [34, -11, 3, 3, 2.4],
      [30, -12, 2, 2, 1.2],
      [-34, -8, 3, 3, 2.4],
      [-31, -6, 2, 2, 1.2],
      [-36, -12, 3, 3, 1.2],
      [0, -4, 3, 1, 1.2],
      [-4, 24, 3, 3, 1.2],
      [5, 28, 2, 2, 1.2],
    ],
    doors: [
      [-2, 0, 1, 2.4, 6],
      [2, 0, 1, 2.4, 6],
    ],
    labels: [
      ["A", 33, -9],
      ["B", -33, -9],
    ],
  },
  {
    S: 55,
    sky: 0xa9d0ee,
    fog: 0xd8c08e,
    floor: 0xd2b784,
    walls: [
      [-47.5, 36, 15, 3, 6],
      [-20, 36, 28, 3, 6],
      [19, 36, 30, 3, 6],
      [48.5, 36, 13, 3, 6],
      [-50.5, -38, 9, 3, 6],
      [-20, -38, 32, 3, 6],
      [20, -38, 28, 3, 6],
      [49.5, -38, 11, 3, 6],
      [-41, 22, 2, 24, 5],
      [-33, 24, 2, 20, 5],
      [-7, 12, 2, 40, 5],
      [5, 20, 2, 24, 5],
      [5, -4, 2, 8, 5],
      [-24, 10, 20, 14, 4.5],
      [-48, 4, 14, 2, 5],
      [-22, -8, 10, 10, 4],
      [-20, -20, 12, 2, 4],
      [20, 22, 24, 22, 4.5],
      [20, -4, 20, 8, 4.5],
      [33, 24, 2, 20, 5],
      [47, 20, 2, 24, 5],
      [-25, -48, 10, 6, 3],
      [25, -48, 10, 6, 3],
    ],
    crates: [
      [-44, -24, 4, 4, 2.4],
      [-38, -20, 3, 3, 1.2],
      [-46, -30, 3, 3, 1.2],
      [-34, -28, 4, 4, 2.4],
      [-40, -30, 2, 2, 1.2],
      [42, -24, 4, 4, 2.4],
      [36, -18, 3, 3, 1.2],
      [47, -30, 3, 3, 1.2],
      [38, -30, 4, 4, 2.4],
      [50, -16, 3, 3, 1.2],
      [-14, -24, 3, 3, 1.2],
      [14, -20, 3, 3, 1.2],
      [0, -28, 6, 2, 2.4],
      [-20, 46, 3, 3, 1.2],
      [20, 46, 3, 3, 1.2],
      [12, 43, 2, 2, 1.2],
      [-2, -2, 3, 3, 1.2],
    ],
    doors: [
      [-4, -14, 1.5, 7, 6],
      [6, -14, 1.5, 7, 6],
    ],
    labels: [
      ["A", 42, -22],
      ["B", -40, -22],
    ],
  },
  {
    S: 80,
    sky: 0xa9d0ee,
    fog: 0xd8c08e,
    floor: 0xd2b784,
    sp: { 0: [-20, 24, 58, 74], 1: [-8, 12, -66, -46] },
    walls: carveMap(
      [
        [14, 34, 26, 38],
        [16, 30, 24, 33],
        [19, 16, 21, 33],
        [14, 14, 25, 17],
        [19, 10, 21, 13],
        [17, 3, 23, 9],
        [24, 5, 26, 6],
        [16, 5, 16, 6],
        [27, 3, 38, 13],
        [4, 3, 15, 13],
        [10, 14, 13, 18],
        [11, 18, 13, 25],
        [6, 25, 12, 27],
        [6, 27, 8, 36],
        [8, 35, 13, 37],
        [11, 28, 11, 34],
        [2, 17, 8, 22],
        [9, 17, 9, 18],
        [14, 20, 17, 23],
        [18, 21, 18, 22],
        [22, 19, 26, 20],
        [25, 12, 26, 20],
        [23, 24, 28, 28],
        [22, 26, 22, 27],
        [29, 26, 32, 27],
        [33, 26, 36, 36],
        [31, 14, 34, 26],
        [27, 35, 32, 37],
        [30, 27, 30, 34],
        [37, 28, 39, 29],
        [17, 15, 17, 16, 1],
        [22, 15, 22, 16, 1],
        [31, 8, 32, 9, 1],
        [35, 10, 36, 11, 1],
        [7, 6, 8, 7, 1],
        [11, 10, 12, 10, 1],
        [19, 36, 21, 36, 1],
      ],
      4,
      80,
    ),
    crates: [
      cr4(29, 6, 4, 4, 2.4),
      cr4(33, 8, 3, 3, 1.2),
      cr4(36, 5, 3, 3, 1.2),
      cr4(30, 11, 3, 3, 1.2),
      cr4(34, 12, 2, 2, 1.2),
      cr4(6, 5, 4, 4, 2.4),
      cr4(9, 8, 3, 3, 1.2),
      cr4(12, 5, 3, 3, 1.2),
      cr4(5, 11, 3, 3, 1.2),
      cr4(20, 15.5, 3, 3, 1.2),
      cr4(20, 24, 3, 3, 1.2),
      cr4(20, 29, 3, 3, 1.2),
      cr4(17, 36, 3, 3, 1.2),
      cr4(23, 35.5, 3, 3, 1.2),
      cr4(18, 6, 3, 3, 1.2),
      cr4(22, 7, 2, 2, 1.2),
      cr4(15.5, 21.5, 2, 2, 1.2),
      cr4(26, 26, 3, 3, 1.2),
      cr4(4, 19.5, 3, 3, 1.2),
      cr4(34, 30, 3, 3, 1.2),
      cr4(32.5, 20, 3, 3, 2.4),
      cr4(38, 28.5, 2, 2, 1.2),
      cr4(7, 31, 2, 2, 1.2),
      cr4(12, 21, 2, 2, 1.2),
    ],
    doors: [cr4(19.3, 16.5, 1.5, 6, 6), cr4(20.7, 16.5, 1.5, 6, 6)],
    labels: [
      ["A", 48, -48],
      ["B", -44, -48],
    ],
  },
];
function buildMap(i) {
  if (MG) scene.remove(MG);
  MG = new THREE.Group();
  DCUB.length = DSPH.length = 0;
  scene.add(MG);
  B.length = 0;
  MAP = MAPS[i];
  const S = MAP.S;
  scene.background.setHex(MAP.sky);
  scene.fog.color.setHex(MAP.fog);
  scene.fog.near = S;
  scene.fog.far = S * 2.6;
  const g = new THREE.Mesh(
    new THREE.PlaneGeometry(2 * S + 10, 2 * S + 10),
    new THREE.MeshLambertMaterial({
      map: tx("grass", (2 * S + 10) / 5, (2 * S + 10) / 5),
    }),
  );
  g.rotation.x = -Math.PI / 2;
  MG.add(g);
  [
    [0, -S - 0.5, 2 * S + 2, 1],
    [0, S + 0.5, 2 * S + 2, 1],
    [-S - 0.5, 0, 1, 2 * S + 2],
    [S + 0.5, 0, 1, 2 * S + 2],
  ].forEach(([x, z, w, d]) => box(x, z, w, d, 7, DK));
  MAP.walls.forEach(([x, z, w, d, h]) => box(x, z, w, d, h, x % 2 ? TAN : DK));
  MAP.crates.forEach(([x, z, w, d, h]) => box(x, z, w, d, h, CR));
  MAP.doors.forEach(([x, z, w, d, h]) => box(x, z, w, d, h, BL));
  MAP.labels.forEach(([t, x, z]) => label(t, x, z));
  scatter(S);
  flushDecor();
  buildNav();
}
buildMap(0);
function free(x, z, r = 0.6) {
  return !B.some(
    (b) =>
      b.top > 0.5 &&
      x > b.x0 - r &&
      x < b.x1 + r &&
      z > b.z0 - r &&
      z < b.z1 + r,
  );
}
function rpt() {
  for (let i = 0; i < 40; i++) {
    const x = (R() * 2 - 1) * (MAP.S - 3),
      z = (R() * 2 - 1) * (MAP.S - 3);
    if (free(x, z, 1)) return { x, z };
  }
  return { x: 0, z: MAP.S - 8 };
}
const blocked = (x, z, y, r) =>
  B.some(
    (b) =>
      y < b.top - 0.1 &&
      x > b.x0 - r &&
      x < b.x1 + r &&
      z > b.z0 - r &&
      z < b.z1 + r,
  );
function mv(o, dx, dz, r) {
  if (!blocked(o.x + dx, o.z, o.y, r)) o.x += dx;
  if (!blocked(o.x, o.z + dz, o.y, r)) o.z += dz;
}
function ground(x, z, y) {
  let h = 0;
  for (const b of B)
    if (
      x > b.x0 - 0.3 &&
      x < b.x1 + 0.3 &&
      z > b.z0 - 0.3 &&
      z < b.z1 + 0.3 &&
      b.top <= y + 0.15
    )
      h = Math.max(h, b.top);
  return h;
}
function rbox(o, d, x0, x1, y0, y1, z0, z1) {
  let tn = 0,
    tf = 1e9;
  const a = [o.x, o.y, o.z],
    v = [d.x, d.y, d.z],
    lo = [x0, y0, z0],
    hi = [x1, y1, z1];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(v[i]) < 1e-9) {
      if (a[i] < lo[i] || a[i] > hi[i]) return -1;
    } else {
      let s = (lo[i] - a[i]) / v[i],
        t = (hi[i] - a[i]) / v[i];
      if (s > t) [s, t] = [t, s];
      tn = Math.max(tn, s);
      tf = Math.min(tf, t);
      if (tn > tf) return -1;
    }
  }
  return tn;
}
const SMK = [];
function rworld(o, d, max, ns?) {
  let m = max;
  for (const b of B) {
    const t = rbox(o, d, b.x0, b.x1, 0, b.top, b.z0, b.z1);
    if (t >= 0 && t < m) m = t;
  }
  if (d.y < 0) {
    const t = -o.y / d.y;
    if (t > 0 && t < m) m = t;
  }
  if (!ns)
    for (const q of SMK) {
      const ox = q.x - o.x,
        oy = q.y - o.y,
        oz = q.z - o.z,
        tc = ox * d.x + oy * d.y + oz * d.z,
        d2 = ox * ox + oy * oy + oz * oz - tc * tc;
      if (tc > 0 && d2 < q.r * q.r) {
        const t = Math.max(0, tc - Math.sqrt(q.r * q.r - d2));
        if (t < m) m = t;
      }
    }
  return m;
}

/* ---------- AUDIO / FX ---------- */
let AC, NB;
function aud() {
  if (AC && AC.state == "suspended") AC.resume();
  if (!AC) {
    AC = new (window.AudioContext || (window as any).webkitAudioContext)();
    NB = AC.createBuffer(1, AC.sampleRate * 0.3, AC.sampleRate);
    const d = NB.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
  }
}
function snd(v, dur, f, ty?) {
  v *= S.vol / 100;
  if (!AC || v < 0.02) return;
  const s = AC.createBufferSource();
  s.buffer = NB;
  const fl = AC.createBiquadFilter();
  fl.type = ty || "lowpass";
  fl.frequency.value = f;
  const q = AC.createGain();
  q.gain.setValueAtTime(v, AC.currentTime);
  q.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
  s.connect(fl);
  fl.connect(q);
  q.connect(AC.destination);
  s.start();
}
function tone(f, d, ty, v, f2?) {
  v *= S.vol / 100;
  if (!AC || v < 0.01) return;
  const o = AC.createOscillator(),
    g = AC.createGain(),
    t = AC.currentTime;
  o.type = ty || "sine";
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g);
  g.connect(AC.destination);
  o.start(t);
  o.stop(t + d + 0.02);
}
function wsnd(w, v) {
  if (w == 0) {
    snd(0.4 * v, 0.12, 2400);
    snd(0.2 * v, 0.3, 500);
    tone(120, 0.1, "square", 0.1 * v, 50);
  } else if (w == 1) {
    snd(0.5 * v, 0.09, 4200, "bandpass");
    snd(0.15 * v, 0.2, 900);
    tone(260, 0.06, "square", 0.08 * v, 90);
  } else if (w == 2) {
    snd(0.18 * v, 0.18, 2200, "bandpass");
  } else if (w == 4) {
    snd(0.8 * v, 0.28, 1500);
    snd(0.4 * v, 0.55, 380);
    tone(95, 0.3, "square", 0.3 * v, 38);
    setTimeout(() => {
      tone(180, 0.05, "square", 0.1 * v, 120);
      snd(0.12 * v, 0.06, 1800, "bandpass");
    }, 380);
  } else {
    snd(0.9 * v, 0.5, 1000);
    snd(0.3 * v, 1, 300);
    tone(75, 0.45, "sine", 0.5 * v, 30);
  }
}
function rsnd(T) {
  [
    [0, 300],
    [0.4, 180],
    [0.8, 420],
  ].forEach(([k, f]) =>
    setTimeout(
      () => {
        tone(f, 0.05, "square", 0.12);
        snd(0.1, 0.04, 2500);
      },
      k * T * 1000,
    ),
  );
}
function dsnd(v) {
  tone(220, 0.4, "sawtooth", 0.14 * v, 60);
  snd(0.25 * v, 0.3, 500);
}
function jingle(k) {
  const q = {
      win: [
        [523, 0],
        [659, 150],
        [784, 300],
        [1047, 450],
        [784, 700],
        [1047, 850],
      ],
      lose: [
        [392, 0],
        [349, 300],
        [311, 600],
        [220, 900],
      ],
      draw: [
        [440, 0],
        [440, 300],
      ],
    }[k],
    l = k == "lose";
  q.forEach(([f, d]) =>
    setTimeout(
      () =>
        tone(
          f,
          l ? 0.5 : 0.35,
          l ? "sawtooth" : "triangle",
          0.2,
          l ? f * 0.9 : 0,
        ),
      d,
    ),
  );
}
/* menu music: procedural phrygian-dominant loop */
let mus = null,
  quiet = false,
  lastSec = 0;
const MEL = [
    12,
    13,
    16,
    13,
    12,
    13,
    16,
    17,
    19,
    17,
    16,
    13,
    12,
    10,
    12,
    null,
    12,
    13,
    16,
    13,
    12,
    13,
    16,
    17,
    20,
    19,
    17,
    16,
    13,
    12,
    13,
    null,
  ],
  fr = (n) => 220 * Math.pow(2, n / 12);
function nt(f, t, d, ty, v) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = ty;
  o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime((v * S.vol) / 100, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0008, t + d);
  o.connect(g);
  g.connect(mus.f);
  o.start(t);
  o.stop(t + d + 0.05);
}
function kick(t) {
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(45, t + 0.15);
  g.gain.setValueAtTime((0.35 * S.vol) / 100, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
  o.connect(g);
  g.connect(mus.f);
  o.start(t);
  o.stop(t + 0.25);
}
function hat(t) {
  const s = AC.createBufferSource(),
    g = AC.createGain(),
    h = AC.createBiquadFilter();
  s.buffer = NB;
  h.type = "highpass";
  h.frequency.value = 6000;
  g.gain.setValueAtTime((0.08 * S.vol) / 100, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  s.connect(h);
  h.connect(g);
  g.connect(mus.f);
  s.start(t);
  s.stop(t + 0.06);
}
function sched() {
  if (!mus) return;
  while (mus.t < AC.currentTime + 0.4) {
    const t = mus.t,
      n = mus.n % 32,
      m = MEL[n];
    if (m != null) {
      nt(fr(m), t, 0.35, "triangle", 0.16);
      nt(fr(m) * 2, t, 0.2, "sine", 0.05);
    }
    if (n % 4 == 0) {
      nt(fr(n % 16 == 8 ? 7 : 0) / 2, t, 0.9, "sine", 0.22);
      kick(t);
    }
    if (n % 4 == 2) hat(t);
    mus.t += 0.24;
    mus.n++;
  }
}
function startMusic() {
  if (!AC || mus || locked || quiet || $("s-shop").style.display == "flex")
    return;
  const g = AC.createGain(),
    f = AC.createBiquadFilter();
  f.frequency.value = 9000;
  g.gain.setValueAtTime(0, AC.currentTime);
  g.gain.linearRampToValueAtTime(1, AC.currentTime + 1.5);
  f.connect(g);
  g.connect(AC.destination);
  mus = { g, f, t: AC.currentTime + 0.1, n: 0 };
  mus.iv = setInterval(sched, 100);
}
function stopMusic() {
  if (!mus) return;
  const m = mus;
  mus = null;
  clearInterval(m.iv);
  m.g.gain.cancelScheduledValues(AC.currentTime);
  m.g.gain.setValueAtTime(m.g.gain.value, AC.currentTime);
  m.g.gain.linearRampToValueAtTime(0, AC.currentTime + 0.5);
  setTimeout(() => m.g.disconnect(), 700);
}
const TR = [];
/* weapon models (AK-47, SIG P320, AWM, shotgun): CC BY 4.0, baked into ./models/ak47.ts, ./models/p320.ts, ./models/awm.ts and ./models/shotgun.ts (see README) */
function mgun(M) {
  if (!M.c) {
    const pos = new Float32Array(M.p.length),
      uv = new Float32Array(M.t.length);
    M.p.forEach((v, i) => (pos[i] = v * 1e-4));
    M.t.forEach((v, i) => (uv[i] = v * 1e-4));
    const mk = (ix) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
      g.setIndex(ix);
      g.computeVertexNormals();
      g.computeBoundingBox();
      return g;
    };
    const raw = Uint8Array.from(atob(M.tex), (c) => c.charCodeAt(0)),
      tx = new THREE.DataTexture(raw, M.w || 32, M.h || 32, THREE.RGBAFormat);
    tx.magFilter = tx.minFilter = THREE.NearestFilter;
    tx.needsUpdate = true;
    M.c = {
      body: mk(M.b),
      // optional detachable magazine (hidden while reloading) and pump slide (animated on every shot)
      mag: M.m ? mk(M.m) : null,
      slide: M.s ? mk(M.s) : null,
      mat: new THREE.MeshLambertMaterial({
        map: tx,
        side: THREE.DoubleSide,
        alphaTest: M.at || 0,
      }),
    };
  }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(M.c.body, M.c.mat));
  g.bb = M.c.body.boundingBox.clone();
  if (M.c.mag) {
    g.mag = new THREE.Mesh(M.c.mag, M.c.mat);
    g.add(g.mag);
    g.bb.union(M.c.mag.boundingBox);
  }
  if (M.c.slide) {
    g.slide = new THREE.Mesh(M.c.slide, M.c.mat);
    g.add(g.slide);
    g.bb.union(M.c.slide.boundingBox);
  }
  return g;
}
/* weapons are built from the same small cubes as the soldiers (0.05 m) */
const GS = 0.05,
  GGEO = new THREE.BoxGeometry(GS, GS, GS),
  GMAT = new THREE.MeshLambertMaterial();
function gmesh(b) {
  const L = [];
  for (const [key, c] of b.m) {
    const [x, y, z] = key.split(",").map(Number);
    if (
      [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
      ].some(([a, d, e]) => !b.m.has(x + a + "," + (y + d) + "," + (z + e)))
    )
      L.push([x, y, z, c]);
  }
  const im = new THREE.InstancedMesh(GGEO, GMAT, L.length),
    M4 = new THREE.Matrix4(),
    col = new THREE.Color();
  L.forEach((a, i) => {
    M4.makeTranslation((a[0] + 0.5) * GS, a[1] * GS, a[2] * GS);
    im.setMatrixAt(i, M4);
    im.setColorAt(i, col.setHex(a[3]).multiplyScalar(0.9 + R() * 0.16));
  });
  im.frustumCulled = false;
  return im;
}
function gun(i) {
  if (i == 0) return mgun(AKM);
  if (i == 1) return mgun(P320);
  if (i == 3) return mgun(AWM);
  if (i == 4) return mgun(SHOTGUN);
  const b = vb(),
    mg = vb();
  if (i == 0) {
    // AK-47
    const ME = 0x2b2b2b, DK = 0x1a1a1a, TP = 0x3c3c3c, WD = 0x8b5a2b, W2 = 0x6a3f1c, ST = 0x8a8f95, BR = 0xd8b040;
    b.f(-1, -1, -6, 0, 1, 2, ME);
    b.f(-1, 2, -6, 0, 2, -1, TP);
    b.f(-1, 2, -3, 0, 3, -2, DK);
    b.f(-1, -1, -14, 0, 1, -7, WD);
    b.f(-1, -2, -13, 0, -2, -8, W2);
    b.f(-1, 2, -13, 0, 2, -8, ST);
    b.f(-1, 0, -19, 0, 1, -15, DK);
    b.f(-1, 2, -16, 0, 3, -15, ME);
    b.f(-1, 2, -19, 0, 4, -19, DK);
    b.f(-1, -1, -20, 0, 2, -20, DK);
    b.f(-1, -2, 3, 0, 0, 3, WD);
    b.f(-1, -3, 4, 0, 0, 4, WD);
    b.f(-1, -4, 5, 0, -1, 5, DK);
    b.f(-1, -3, -1, 0, -2, 0, W2);
    b.f(-1, -5, 0, 0, -4, 1, W2);
    b.f(-1, -6, 0, 0, -6, 1, W2);
    b.f(-1, -3, -5, 0, -3, -2, ME);
    b.f(-1, -2, -5, 0, -2, -5, ME);
    b.f(1, 0, -4, 1, 0, -3, ST);
    b.f(1, -1, -2, 1, -1, -2, BR);
    b.f(-1, 0, -9, -1, 0, -9, BR);
    mg.f(-1, -2, -8, 0, -3, -5, 0x3a3026);
    mg.f(-1, -4, -9, 0, -5, -6, 0x4a3a2c);
    mg.f(-1, -6, -10, 0, -6, -7, 0x3a3026);
  } else if (i == 1) {
    // pistol
    const SL = 0x4a4a52, S2 = 0x6a6a72, FR = 0x33333a, WH = 0xeeeeee;
    b.f(-1, 0, -6, 0, 1, 0, SL);
    b.f(-1, 2, -5, 0, 2, -1, S2);
    b.f(-1, 2, -6, 0, 2, -6, WH);
    b.f(-1, 2, 0, 0, 2, 0, WH);
    b.f(-1, 0, -2, 0, 1, -2, 0x2a2a30);
    b.f(-1, 0, 0, 0, 1, 0, 0x2a2a30);
    b.f(-1, -1, -5, 0, -1, -1, FR);
    b.f(-1, -2, -5, 0, -2, -3, FR);
    b.f(-1, 2, 1, 0, 2, 1, 0x1a1a1a);
    mg.f(-1, -2, -2, 0, -3, 0, 0x6a4a2a);
    mg.f(-1, -4, -1, 0, -4, 1, 0x6a4a2a);
    mg.f(-1, -5, -1, 0, -5, 1, 0x777777);
  } else if (i == 2) {
    // knife
    const BL = 0xcfd3d8;
    b.f(0, 0, -6, 0, 2, -2, BL);
    b.f(0, 1, -8, 0, 2, -7, BL);
    b.f(0, 2, -9, 0, 2, -9, BL);
    b.f(0, 0, -6, 0, 0, -2, 0xeef1f4);
    b.f(0, 2, -9, 0, 2, -2, 0x8a8f95);
    b.f(0, 1, -6, 0, 1, -3, 0xb0b5ba);
    b.f(-2, -1, -1, 1, 1, -1, 0x3a3a3a);
    b.f(-1, -1, 0, 0, 0, 3, 0x5a3a1c);
    b.f(-1, -1, 1, 0, 0, 1, 0x3a2410);
    b.f(-1, -1, 3, 0, 0, 3, 0x3a2410);
    b.f(-1, -1, 4, 0, 0, 4, 0xd8b040);
  } else {
    // sniper rifle
    const BO = 0x4a4a3a, B2 = 0x3a3a2c, BA = 0x222222, SC = 0x15151a, LN = 0x4a7ab0, MT = 0x333333, CK = 0x2b2b2b;
    b.f(-1, -1, -10, 0, 1, 3, BO);
    b.f(-1, -3, 0, 0, 0, 4, B2);
    b.f(-1, 1, 3, 0, 1, 4, CK);
    b.f(-1, -3, 5, 0, 0, 5, CK);
    b.f(-1, -4, 0, 0, -2, 1, B2);
    b.f(-1, -2, -18, 0, 1, -11, B2);
    b.f(-1, 0, -27, 0, 1, -19, BA);
    b.f(-1, -1, -27, 0, 2, -25, 0x333333);
    b.f(-2, -4, -16, -2, -2, -15, MT);
    b.f(1, -4, -16, 1, -2, -15, MT);
    b.f(-1, -3, -16, 0, -3, -15, MT);
    b.f(-1, 2, -9, 0, 2, -8, MT);
    b.f(-1, 2, -5, 0, 2, -4, MT);
    for (let z = -12; z <= -4; z++) {
      b.f(-1, 3, z, 0, 3, z, SC);
      b.f(-2, 4, z, 1, 4, z, SC);
      b.f(-1, 5, z, 0, 5, z, SC);
    }
    for (let z = -15; z <= -13; z++) {
      b.f(-1, 2, z, 0, 2, z, SC);
      b.f(-2, 3, z, 1, 3, z, SC);
      b.f(-3, 4, z, 2, 4, z, SC);
      b.f(-2, 5, z, 1, 5, z, SC);
      b.f(-1, 6, z, 0, 6, z, SC);
    }
    b.f(-2, 3, -15, 1, 5, -15, LN);
    b.f(-1, 4, -3, 0, 4, -3, SC);
    b.f(-1, 4, -2, 0, 4, -2, LN);
    b.f(1, 0, -6, 2, 0, -6, 0x777777);
    b.f(3, -1, -7, 3, 1, -5, 0x555555);
    mg.f(-1, -4, -9, 0, -2, -6, 0x222222);
  }
  const g = new THREE.Group();
  g.add(gmesh(b));
  if (mg.m.size) {
    g.mag = gmesh(mg);
    g.add(g.mag);
  }
  const V = THREE.Vector3;
  g.bb = [
    new THREE.Box3(new V(-0.12, -0.32, -1.05), new V(0.12, 0.2, 0.3)),
    new THREE.Box3(new V(-0.1, -0.28, -0.35), new V(0.1, 0.12, 0.1)),
    new THREE.Box3(new V(-0.12, -0.1, -0.5), new V(0.12, 0.12, 0.25)),
    new THREE.Box3(new V(-0.18, -0.25, -1.4), new V(0.18, 0.32, 0.3)),
  ][i];
  return g;
}
const MZ = [-1.45, -0.8, 0, -1.95, -1.3],
  TG = new THREE.BoxGeometry(0.03, 0.03, 1.4),
  TMt = new THREE.MeshBasicMaterial({ color: 0xfff0b0 });
function tracer(a, b) {
  const d = a.distanceTo(b);
  if (d < 2) return;
  const m = new THREE.Mesh(TG, TMt);
  m.position.copy(a);
  m.lookAt(b);
  scene.add(m);
  TR.push({ l: m, a: a.clone(), b: b.clone(), t: 0, d });
}
const PT = [],
  PG = new THREE.BoxGeometry(1, 1, 1),
  PM = {};
function fx(pos, dir, n, c, spd, size, life, smoke?) {
  const k = c + (smoke ? "s" : "");
  const mt =
    PM[k] ||
    (PM[k] = new THREE.MeshBasicMaterial({
      color: c,
      transparent: !!smoke,
      opacity: smoke ? 0.35 : 1,
      depthWrite: false,
    }));
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(PG, mt),
      s = size * (0.6 + R() * 0.8);
    m.position.copy(pos);
    m.scale.setScalar(s);
    scene.add(m);
    PT.push({
      m,
      v: new THREE.Vector3(
        dir.x * spd + (R() - 0.5) * spd * 0.6,
        dir.y * spd + (R() - 0.5) * spd * 0.6 + (smoke ? 0.6 : 0),
        dir.z * spd + (R() - 0.5) * spd * 0.6,
      ),
      t: life * (0.6 + R() * 0.6),
      l: life,
      s,
      g: smoke ? 0 : 9,
    });
  }
}
function feed(t) {
  const d = document.createElement("div");
  d.textContent = t;
  $("feed").prepend(d);
  setTimeout(() => d.remove(), 3500);
}

/* ---------- PLAYER / WEAPONS ---------- */
const EYE = 1.6,
  P: any = {
    team: 0,
    x: 0,
    y: 0,
    z: 34,
    vy: 0,
    yaw: 0,
    pitch: 0,
    hp: 100,
    alive: true,
    kills: 0,
    deaths: 0,
    rt: 0,
  };
const WS: any[] = [
  { n: "AK-47", mag: 30, res: 90, rl: 2.2 },
  { n: "PISTOL", mag: 12, res: 48, rl: 1.4 },
  { n: "KNIFE" },
  { n: "SNIPER", mag: 5, res: 20, rl: 2.2 },
  { n: "SHOTGUN", mag: 8, res: 32, rl: 2.6 },
];
function resetAmmo() {
  WS.forEach((w) => {
    w.ammo = w.mag;
    w.res = 0;
  });
}
resetAmmo();
let mvA = 0,
  bobT = 0,
  stepA = 0,
  gsel = 0,
  own = [false, true, true, false, false];
const SP: any = { mode: 0, pm: 0, t: null, fx: 0, fy: 0, fz: 0 };
let cur = 0,
  cd = 0,
  rl = 0,
  spin = 0,
  aim = 0,
  lmb = false,
  rmb = false,
  swing = 0,
  recoil = 0,
  pump = 0,
  fl = 0,
  hitT = 0,
  locked = false;
const K: Record<string, boolean> = {};
function mat(c) {
  return new THREE.MeshLambertMaterial({ color: c });
}
function part(p, w, h, d, c, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c));
  m.position.set(x, y, z);
  p.add(m);
  return m;
}
const vr = new THREE.Group();
cam.add(vr);
const vm = [0, 1, 2, 3, 4].map((i) => {
  const g = new THREE.Group(),
    w = gun(i);
  g.add(w);
  g.w = w;
  g.position.set(0.26, -0.26, -0.45);
  vr.add(g);
  return g;
});
vm[2].position.set(0.3, -0.28, -0.6);
vm[2].rotation.set(0.3, -0.4, 0);
const barrels = new THREE.Group(),
  akMag = vm[0].w.mag;
const FPM = [];
vm.forEach((v, i) => {
  const mk = (pos) => {
    const h = new THREE.Group();
    h.position.set(...pos);
    part(h, 0.075, 0.08, 0.1, 0x1e1e22, 0, 0, 0);
    part(h, 0.07, 0.02, 0.07, 0x2a2a2e, 0, 0.05, -0.01);
    const m = part(h, 0.085, 0.085, 0.5, 0x6a5c38, 0, -0.03, 0.3);
    m.rotation.x = 0.25;
    FPM.push(m);
    v.add(h);
    return h;
  };
  const H = [
    [
      [0, -0.11, -0.21],
      [0, -0.08, -0.6],
    ],
    [
      [0, -0.1, -0.03],
      [-0.045, -0.09, -0.1],
    ],
    [[0, 0, 0.05], null],
    [
      [0, -0.08, -0.12],
      [0, -0.04, -0.5],
    ],
    [
      [0, -0.07, -0.08],
      [0, -0.06, -0.56],
    ],
  ][i];
  v.rh = mk(H[0]);
  if (H[1]) {
    v.lh = mk(H[1]);
    v.lh.rest = v.lh.position.clone();
    v.lh.hm = part(v.lh, 0.05, 0.12, 0.07, 0x222222, 0, -0.09, 0);
    v.lh.hm.visible = false;
  }
});
const mf = part(vr, 0.12, 0.12, 0.12, 0xffd45a, 0.26, -0.22, -1.2);
mf.visible = false;
const fll = new THREE.PointLight(0xffc060, 0, 7);
fll.position.set(0.26, -0.2, -1.2);
vr.add(fll);
/* one main weapon at a time (AK-47, sniper or shotgun); key 1 always selects it */
const MAINS = [0, 3, 4];
const mainW = (): number | undefined => MAINS.find((i) => own[i]);
/* G: drop the weapon in hand (only main weapons; pistol and knife are the default gear) */
function dropHeld() {
  if (!P.alive || specOn() || gsel || !MAINS.includes(cur) || !own[cur]) return;
  dropMain(cur, true);
  sel(1);
}
/* Q: back to the weapon (or grenade) used before this one */
function swapLast() {
  if (!P.alive || specOn()) return;
  const t = lastSlot;
  if (t >= 5) {
    if (gsel != t) selG(t);
  } else sel(t);
}
function selMain() {
  const m = mainW();
  if (m !== undefined) sel(m);
}
/* buying another main weapon puts the old one (and its spare ammo) on the ground */
function dropMain(i: number, ahead = false) {
  let q = spot(P.x, P.z);
  if (ahead) {
    // thrown a couple of metres in front of the player when there is room
    const fx = P.x - Math.sin(P.yaw) * 2.2,
      fz = P.z - Math.cos(P.yaw) * 2.2;
    if (Math.abs(fx) < MAP.S - 1 && Math.abs(fz) < MAP.S - 1 && free(fx, fz, 0.3) && clear({ x: P.x, z: P.z }, { x: fx, z: fz }))
      q = { x: fx, z: fz };
  }
  const am = [0, 0, 0, 0, 0];
  addLoot("w", i, q.x, q.z, WS[i].ammo || 0);
  if (ahead) LOOT[LOOT.length - 1].nt = 2; // the dropper can not grab it straight back
  am[i] = WS[i].res || 0;
  if (am[i] > 0) CORP.push({ o: P, x: q.x, z: q.z, am, life: 30 });
  own[i] = false;
  WS[i].ammo = 0;
  WS[i].res = 0;
  rl = 0;
}
/* slot used before the current one: weapon index (0-4) or grenade (5-7); Q switches back to it */
let lastSlot = 1;
const slotNow = () => gsel || cur;
function sel(i) {
  if (!own[i]) return;
  if (slotNow() !== i) lastSlot = slotNow();
  cur = i;
  gsel = 0;
  vm.forEach((v) => {
    if (v.lh) {
      v.lh.position.copy(v.lh.rest);
      v.lh.hm.visible = false;
    }
    if (v.w.mag) v.w.mag.visible = true;
  });
  tone(520, 0.04, "triangle", 0.1);
  rl = 0;
  vm.forEach((v, j) => (v.visible = j == i));
}
sel(1);

function ray(range, spread) {
  const d = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  d.x += (R() - 0.5) * spread * 2;
  d.y += (R() - 0.5) * spread * 2;
  d.z += (R() - 0.5) * spread * 2;
  d.normalize();
  const o = { x: cam.position.x, y: cam.position.y, z: cam.position.z };
  if (S.aa) {
    let bc = 0.996,
      bt = null;
    for (const b of bots) {
      if (b.dead || !hostile(P, b)) continue;
      const vx = b.x - o.x,
        vy = b.y + 1.3 - o.y,
        vz = b.z - o.z,
        L = Math.hypot(vx, vy, vz),
        c = (d.x * vx + d.y * vy + d.z * vz) / L;
      if (
        c > bc &&
        rworld(o, { x: vx / L, y: vy / L, z: vz / L }, L) >= L - 0.01
      ) {
        bc = c;
        bt = [vx / L, vy / L, vz / L];
      }
    }
    if (bt)
      d.set(
        d.x * 0.2 + bt[0] * 0.8,
        d.y * 0.2 + bt[1] * 0.8,
        d.z * 0.2 + bt[2] * 0.8,
      ).normalize();
  }
  let t = rworld(o, d, range, true),
    hit = null;
  for (const b of bots) {
    if (b.dead || (!hostile(P, b) && !S.ff)) continue;
    const s = rbox(
      o,
      d,
      b.x - 0.35,
      b.x + 0.35,
      b.y,
      b.y + 2.0 - b.ch * 0.6,
      b.z - 0.35,
      b.z + 0.35,
    );
    if (s >= 0 && s < t) {
      t = s;
      hit = b;
    }
  }
  return { o, d, t, hit, hy: o.y + d.y * t };
}
function dealt(r, dmg, quiet?) {
  if (!r.hit) return;
  const b = r.hit,
    head = r.hy > 1.38 - (b.ch || 0) * 0.6;
  hurtBot(b, dmg * (head ? 2 : 1), P, head);
  hitT = 0.12;
  if (!quiet) tone(head ? 1800 : 1100, 0.06, "sine", 0.15);
  if (cur == 2) tone(120, 0.1, "sawtooth", 0.2, 50);
  $("cross").classList.add("hit");
  b.seen = 9;
}
function fire() {
  if (!P.alive || M.re > 0 || M.rb > 0) return;
  const w = WS[cur],
    aimed = aim > 0.5;
  if (cur == 2) {
    if (cd > 0) return;
    cd = 0.55;
    swing = 1;
    wsnd(2, 1);
    dealt(ray(2.6, 0.02), 60);
    return;
  }
  if (rl > 0 || cd > 0) return;
  if (w.ammo <= 0) {
    cd = 0.3;
    tone(1200, 0.03, "square", 0.08);
    reload();
    return;
  }
  w.ammo--;
  fl = 0.04;
  if (cur == 4) return fireShotgun(aimed);
  const mini = cur == 0,
    r = ray(
      300,
      cur == 3
        ? aimed
          ? 0
          : 0.06
        : mini
          ? aimed
            ? 0.006
            : 0.025
          : aimed
            ? 0.003
            : 0.012,
    );
  cd = [0.1, 0.28, 0, 1.3][cur];
  recoil = [0.05, 0.09, 0, 0.15][cur];
  wsnd(cur, 1);
  const from = cam.localToWorld(new THREE.Vector3(0.26, -0.24, MZ[cur])),
    to = new THREE.Vector3(
      r.o.x + r.d.x * r.t,
      r.o.y + r.d.y * r.t,
      r.o.z + r.d.z * r.t,
    );
  tracer(from, to);
  fx(from, r.d, 10, 0xffb030, 9, 0.04, 0.18);
  fx(from, r.d, 3, 0x999999, 1.5, 0.12, 0.6, 1);
  fx(
    to,
    { x: -r.d.x * 0.4, y: 0.6, z: -r.d.z * 0.4 },
    6,
    r.hit ? 0xcc2222 : 0xd8c090,
    3,
    0.05,
    0.35,
  );
  P.pitch += [0.004, 0.02, 0, 0.06][cur] * (aimed ? 0.5 : 1);
  dealt(r, [32, 28, 0, 95][cur]);
}
/* shotgun: every shell fires several pellets; damage drops with distance and the pump is worked between shots */
const SG = { pellets: 8, dmg: 15, range: 60, falloff: 45, spread: 0.075, aimSpread: 0.045, cd: 0.95 };
function fireShotgun(aimed: boolean) {
  cd = SG.cd;
  pump = 1;
  recoil = 0.14;
  wsnd(4, 1);
  const from = cam.localToWorld(new THREE.Vector3(0.26, -0.24, MZ[4]));
  let hit = false;
  for (let i = 0; i < SG.pellets; i++) {
    const r = ray(SG.range, aimed ? SG.aimSpread : SG.spread),
      to = new THREE.Vector3(
        r.o.x + r.d.x * r.t,
        r.o.y + r.d.y * r.t,
        r.o.z + r.d.z * r.t,
      );
    if (i == 0) {
      fx(from, r.d, 12, 0xffb030, 9, 0.05, 0.2);
      fx(from, r.d, 4, 0x999999, 1.5, 0.14, 0.7, 1);
    }
    tracer(from, to);
    fx(
      to,
      { x: -r.d.x * 0.4, y: 0.6, z: -r.d.z * 0.4 },
      2,
      r.hit ? 0xcc2222 : 0xd8c090,
      3,
      0.05,
      0.35,
    );
    if (r.hit) {
      hit = true;
      dealt(r, SG.dmg * Math.max(0.15, 1 - r.t / SG.falloff), true);
    }
  }
  if (hit) tone(1100, 0.06, "sine", 0.15);
  P.pitch += 0.05 * (aimed ? 0.5 : 1);
}
function reload() {
  const w = WS[cur];
  if (cur != 2 && !rl && w.ammo < w.mag && w.res > 0) {
    rl = w.rl;
    rsnd(w.rl);
  }
}
/* ---------- BOTS ---------- */
const DIFF = [
  { hp: 60, spd: 2.6, react: 0.9, rate: 0.8, dmg: 5, acc: 0.45 },
  { hp: 100, spd: 3.6, react: 0.5, rate: 0.5, dmg: 8, acc: 0.65 },
  { hp: 120, spd: 4.6, react: 0.25, rate: 0.3, dmg: 11, acc: 0.85 },
];
let diff = 1;
const bots = [];
let bid = 1;
const M = {
    mode: 0,
    on: false,
    over: false,
    t: 180,
    ts: [0, 0],
    mt: 0,
    shopT: 0,
    round: 1,
    rb: 0,
    re: 0,
    rw: -1,
  },
  MK = [];
const hostile = (a, b) => M.mode == 1 || a.team != b.team;
const hpCap = (o) =>
  o === P ? (M.mode ? 150 : 100) : DIFF[diff].hp + (M.mode ? 50 : 0);
const nm = (o) => (o === P ? S.name : o.name);
const NAMES = [
  "Viper",
  "Ghost",
  "Rogue",
  "Nova",
  "Blaze",
  "Falcon",
  "Raven",
  "Hunter",
  "Shadow",
  "Titan",
  "Echo",
  "Maverick",
  "Cobra",
  "Storm",
  "Jinx",
  "Ranger",
  "Phantom",
  "Bolt",
  "Crash",
  "Dagger",
  "Fang",
  "Gunner",
  "Havoc",
  "Ivory",
  "Kilo",
  "Lynx",
  "Mako",
  "Nitro",
  "Onyx",
  "Pike",
  "Quake",
  "Rex",
  "Scout",
  "Talon",
  "Ultra",
  "Vortex",
  "Wraith",
  "Xeno",
  "Yeti",
  "Zeus",
];
function pickName() {
  const u = bots.map((b) => b.name),
    f = NAMES.filter((n) => !u.includes(n));
  return f.length ? f[Math.floor(R() * f.length)] : "Bot" + bid;
}
function tag(b) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const q = c.getContext("2d");
  q.font = "bold 34px Verdana";
  q.textAlign = "center";
  q.lineWidth = 6;
  q.strokeStyle = "#000";
  q.strokeText(b.name, 128, 44);
  q.fillStyle = "#fff";
  q.fillText(b.name, 128, 44);
  const m = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      depthWrite: false,
    }),
  );
  m.scale.set(1.6, 0.4, 1);
  m.position.y = 2.4;
  b.g.add(m);
  b.tag = m;
}
/* voxel soldiers: every part is built from identical small cubes (instanced) */
const VS = 0.1,
  VG = new THREE.BoxGeometry(VS / 2, VS / 2, VS / 2),
  VM = new THREE.MeshLambertMaterial();
function vb() {
  const m = new Map(),
    k = (x, y, z) => x + "," + y + "," + z;
  return {
    m,
    f(x0, y0, z0, x1, y1, z1, c) {
      for (let x = x0; x <= x1; x++)
        for (let y = y0; y <= y1; y++)
          for (let z = z0; z <= z1; z++) m.set(k(x, y, z), c);
    },
    s(x, y, z, c) {
      m.set(k(x, y, z), c);
    },
  };
}
function vmesh(b, px, py, pz) {
  // every cube is split into 2x2x2 smaller cubes (half size); only the visible surface is kept
  const F = new Map();
  for (const [key, c] of b.m) {
    const [x, y, z] = key.split(",").map(Number);
    for (let a = 0; a < 2; a++)
      for (let d = 0; d < 2; d++)
        for (let e = 0; e < 2; e++)
          F.set(2 * x + a + "," + (2 * y + d) + "," + (2 * z + e), c);
  }
  const L = [];
  for (const [key, c] of F) {
    const [x, y, z] = key.split(",").map(Number);
    if (
      [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1],
      ].some(([a, d, e]) => !F.has(x + a + "," + (y + d) + "," + (z + e)))
    )
      L.push([x, y, z, c]);
  }
  const im = new THREE.InstancedMesh(VG, VM, L.length),
    M4 = new THREE.Matrix4(),
    col = new THREE.Color();
  im.ud = { k: L.map((a) => a[3]), j: L.map(() => 0.9 + R() * 0.16) };
  L.forEach((a, i) => {
    M4.makeTranslation(
      (a[0] / 2 - 0.25 - px) * VS,
      (a[1] / 2 - 0.25 - py) * VS,
      (a[2] / 2 - 0.25 - pz) * VS,
    );
    im.setMatrixAt(i, M4);
    im.setColorAt(i, col.setHex(0xffffff));
  });
  im.frustumCulled = false;
  return im;
}
function VPAL(team, dm) {
  const t = team == 0;
  return {
    S: 0xe0b48a,
    D: 0xc4966a,
    W: 0xffffff,
    K: 0x151515,
    M: 0x8a2a2a,
    Y: 0xd8b040,
    G: 0x1e1e22,
    B: 0x1a1a1a,
    b: 0x4a3320,
    N: t ? 0x5a4a30 : 0x4a5568,
    T: 0x7a5c34,
    e: 0x3a2418,
    q: 0x3a2a1a,
    O: dm ? 0xd08a1e : t ? 0x8a7a4a : 0x2a4a8a,
    o: dm ? 0xa86a10 : t ? 0x6a5c38 : 0x1c3366,
    P: t ? 0x4a3f2a : 0x1c2638,
    V: t ? 0x5a4a30 : 0x1c2638,
    v: t ? 0x3a3326 : 0x141c2a,
    A: t ? 0x8a7a4a : 0x2a3a5a,
    a: t ? 0x6a5c38 : 0x1a2438,
    E: 0xb8442c,
    L: 0x6ab0e0,
    C: 0x222226,
  };
}
/* soldiers: "U.S. Soldier" model by samkoque (CC BY 4.0), baked into ./models/soldier.ts; terrorists use a recolored adaptation of its texture */
let SOLDC = null;
function soldInit() {
  if (SOLDC) return SOLDC;
  const idx = Uint8Array.from(atob(SOLD.idx), (c) => c.charCodeAt(0)),
    geo = {};
  for (const k in SOLD.g) {
    const d = SOLD.g[k],
      g = new THREE.BufferGeometry(),
      pos = new Float32Array(d.p.length),
      uv = new Float32Array(d.t.length);
    d.p.forEach((v, i) => (pos[i] = v * 1e-4));
    d.t.forEach((v, i) => (uv[i] = v * 1e-4));
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    g.setIndex(d.i);
    g.computeVertexNormals();
    geo[k] = g;
  }
  const mats = ["sf", "t", "dm"].map((k) => {
    const pal = SOLD.pal[k],
      raw = new Uint8Array(64 * 64 * 4);
    for (let i = 0; i < 4096; i++) {
      const c = pal[idx[i]];
      raw[i * 4] = c[0];
      raw[i * 4 + 1] = c[1];
      raw[i * 4 + 2] = c[2];
      raw[i * 4 + 3] = 255;
    }
    const tx = new THREE.DataTexture(raw, 64, 64, THREE.RGBAFormat);
    tx.magFilter = tx.minFilter = THREE.NearestFilter;
    tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
    tx.needsUpdate = true;
    return new THREE.MeshLambertMaterial({ map: tx, side: THREE.DoubleSide });
  });
  return (SOLDC = { geo, mats });
}
function recolor(g, team, dm) {
  const m = soldInit().mats[dm ? 2 : team ? 0 : 1];
  g.parts.forEach((p) => (p.material = m));
}
/* where each weapon is held (soldier hip space): hold point, right-hand grip, left-hand grip, magazine well */
const HT = [
  { h: [0.06, 0.56, -0.05], r: [0, -0.11, -0.21], l: [0, -0.08, -0.6], m: [0, -0.18, -0.42] },
  { h: [0.12, 0.5, -0.3], r: [0, -0.097, -0.025], l: [-0.03, -0.07, -0.08], m: [0, -0.17, 0] },
  { h: [0.25, 0.4, -0.35], r: [0, 0, 0.05], l: null, m: null },
  { h: [0.06, 0.55, -0.1], r: [0, -0.08, -0.12], l: [0, -0.04, -0.5], m: [0, -0.1, -0.3] },
  { h: [0.06, 0.55, -0.08], r: [0, -0.07, -0.08], l: [0, -0.06, -0.56], m: [0, -0.1, -0.22] },
];
const _F = new THREE.Vector3(0, 0, -1),
  _D = new THREE.Vector3();
function armTo(arm, tx, ty, tz) {
  const dx = tx - arm.position.x,
    dy = ty - arm.position.y,
    dz = tz - arm.position.z,
    d = Math.hypot(dx, dy, dz) || 1;
  arm.quaternion.setFromUnitVectors(_F, _D.set(dx / d, dy / d, dz / d));
  arm.scale.set(1, 1, Math.max(0.55, Math.min(1.5, d / SOLD.L)));
}
function holdPose(g, w, kl?) {
  const T = HT[w],
    h = T.h;
  g.hold.position.set(h[0], h[1], h[2]);
  armTo(g.arm2, h[0] + T.r[0], h[1] + T.r[1], h[2] + T.r[2]);
  const l = kl || (T.l ? [h[0] + T.l[0], h[1] + T.l[1], h[2] + T.l[2]] : [-0.34, 0.35, -0.2]);
  armTo(g.arm, l[0], l[1], l[2]);
}
const RK = [0, 0.2, 0.4, 0.6, 0.85, 1];
function rlPose(w, rp) {
  const T = HT[w],
    h = T.h,
    rest = T.l ? [h[0] + T.l[0], h[1] + T.l[1], h[2] + T.l[2]] : [-0.34, 0.35, -0.2],
    mw = T.m ? [h[0] + T.m[0], h[1] + T.m[1], h[2] + T.m[2]] : rest,
    po = [mw[0] - 0.06, mw[1] - 0.3, mw[2] + 0.1],
    pc = [-0.15, 0.2, -0.28],
    K = [rest, mw, po, pc, mw, rest];
  let i = 0;
  while (i < 4 && rp > RK[i + 1]) i++;
  const t = (rp - RK[i]) / (RK[i + 1] - RK[i]),
    e = t * t * (3 - 2 * t),
    a = K[i],
    b = K[i + 1];
  return [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
}
function mkBot(team) {
  const g = new THREE.Group(),
    C = soldInit();
  g.rotation.order = "YXZ";
  g.parts = [];
  g.kn = [];
  const mesh = (k) => {
    const m = new THREE.Mesh(C.geo[k], C.mats[1]);
    g.parts.push(m);
    return m;
  };
  g.lg = [-1, 1].map((sd) => {
    const p = new THREE.Group();
    p.position.set(sd * SOLD.hx, SOLD.hip, 0);
    g.add(p);
    p.add(mesh(sd < 0 ? "thL" : "thR"));
    const k = new THREE.Group();
    k.position.set(0, SOLD.knee - SOLD.hip, 0);
    p.add(k);
    k.add(mesh(sd < 0 ? "shL" : "shR"));
    g.kn.push(k);
    return p;
  });
  const u = new THREE.Group();
  u.position.y = SOLD.hip;
  g.add(u);
  g.up = u;
  g.bodyMesh = mesh("body");
  u.add(g.bodyMesh);
  g.arm = new THREE.Group();
  g.arm.position.set(-SOLD.sx, SOLD.sy, 0);
  u.add(g.arm);
  g.arm.add(mesh("armL"));
  g.arm2 = new THREE.Group();
  g.arm2.position.set(SOLD.sx, SOLD.sy, 0);
  u.add(g.arm2);
  g.arm2.add(mesh("armR"));
  g.hm = new THREE.Group();
  g.hm.position.set(0, 0, -SOLD.L);
  part(g.hm, 0.06, 0.14, 0.08, 0x222222, 0, 0, 0);
  part(g.hm, 0.062, 0.03, 0.082, 0xd8b040, 0, 0.08, 0);
  g.hm.visible = false;
  g.arm.add(g.hm);
  g.hold = new THREE.Group();
  g.guns = [0, 1, 2, 3, 4].map((i) => {
    const w = gun(i);
    g.hold.add(w);
    return w;
  });
  u.add(g.hold);
  holdPose(g, 0);
  recolor(g, team, false);
  scene.add(g);
  return g;
}
function skin(b) {
  recolor(b.g, b.team, M.mode == 1);
}
function spawnBot(b) {
  let p;
  for (let i = 0; i < 30; i++) {
    p = M.mode ? rpt() : tsp(b.team);
    if (free(p.x, p.z, 1) && (!M.mode || H(p.x - P.x, p.z - P.z) > 20)) break;
  }
  Object.assign(b, {
    x: p.x,
    y: 0,
    z: p.z,
    hp: DIFF[diff].hp,
    dead: false,
    yaw: R() * 6,
    hasT: false,
    wp: null,
    stuck: 0,
    seen: 0,
    cd: 0,
    scan: 0,
    tg: null,
    rlT: 0,
    swT: 0,
    ph: 0,
    ch: 0,
    cw: 0,
    crT: 0,
    gt: 2 + R() * 3,
    nl: 0,
  });
  loadout(b);
  CORP = CORP.filter((c) => c.o !== b);
  b.g.visible = true;
  b.g.rotation.x = b.g.rotation.z = 0;
  b.g.scale.y = 1;
  b.g.up.rotation.set(0, 0, 0);
  b.g.arm.rotation.set(0, 0, 0);
  b.g.hold.rotation.set(0, 0, 0);
  b.g.kn.forEach((k) => (k.rotation.x = 0));
  b.rd = 0;
  if (b.tag) b.tag.visible = true;
  skin(b);
}
function setBots(na, ne) {
  [na, ne].forEach((n, t) => {
    const l = bots.filter((b) => b.team == t);
    for (let i = l.length; i < n; i++) {
      const b = {
        g: mkBot(t),
        id: bid++,
        team: t,
        kills: 0,
        deaths: 0,
        name: pickName(),
      };
      tag(b);
      bots.push(b);
      spawnBot(b);
    }
    for (let i = l.length - 1; i >= n; i--) {
      scene.remove(l[i].g);
      bots.splice(bots.indexOf(l[i]), 1);
    }
  });
}
function award(k, v, head?) {
  const tk = M.mode == 0 && k.team == v.team;
  k.kills = (k.kills || 0) + (tk ? -1 : 1);
  if (M.mode == 1) k.hp = Math.min(hpCap(k), k.hp + 30);
  if (k === P)
    P.money = Math.max(0, Math.min(16000, P.money + (tk ? -300 : 300)));
  feed(nm(k) + " killed " + nm(v) + (head ? " (HS)" : ""));
}
function hurtBot(b, n, k, head) {
  if (b.dead || M.over) return;
  b.hp -= n;
  if (b.hp <= 0) {
    b.dead = true;
    b.dt = 0;
    b.dv = R() < 0.5 ? -1 : 1;
    if (b.tag) b.tag.visible = false;
    b.rt = 3 + R() * 3;
    b.deaths = (b.deaths || 0) + 1;
    dropLoot(b);
    dsnd(1 - Math.min(H(b.x - P.x, b.z - P.z), 60) / 60);
    award(k, b, head);
  }
}
function damageP(n, k) {
  if (!P.alive || M.over) return;
  P.hp -= n;
  $("flash").style.opacity = 0.5;
  tone(110, 0.15, "sawtooth", 0.2, 60);
  snd(0.2, 0.12, 400);
  if (P.hp <= 0) {
    P.hp = 0;
    P.alive = false;
    P.deaths++;
    dropLoot(P);
    P.rt = 3;
    P.dd = 0;
    $("msg").textContent = "YOU DIED";
    $("flash").style.opacity = 0.85;
    dsnd(1.5);
    tone(80, 0.8, "sine", 0.3, 35);
    if (k !== P) award(k, P);
  }
}
function respawn() {
  P.swap = false;
  if (P.spec) {
    P.alive = false;
    P.hp = 0;
    P.dd = P.dd || 2;
    M.shopT = 0;
    $("msg").textContent = "";
    return;
  }
  M.shopT = 15;
  P.dd = 0;
  P.alive = true;
  P.hp = 100;
  P.vy = 0;
  Object.assign(P, M.mode ? rpt() : tsp(P.team));
  P.y = 0;
  WS.forEach((w) => {
    if (w.mag) w.ammo = w.mag;
  });
  rl = 0;
  gsel = 0;
  if (!own[cur]) sel(1);
  $("msg").textContent = "";
}
const BW = [
    { r: 1, d: 1, m: 20 },
    { r: 1.4, d: 0.8, m: 9 },
    { r: 1.2, d: 2.5, m: 99 },
    { r: 3.5, d: 4.5, m: 4 },
    { r: 2.2, d: 3.2, m: 8 },
  ],
  BZ = [1, 0.3, 0, 1.3, 0.85];
function botShoot(b, t, dist) {
  b.sh = performance.now();
  const D = DIFF[diff],
    W = BW[b.w],
    kn = b.w == 2,
    rng = b.w == 4 ? 30 : 80;
  if (kn && dist > 3) return;
  if (!kn && b.am[b.w] <= 0) {
    if (b.rs[b.w] > 0 && !b.rlT) b.rlT = 2;
    return;
  }
  const hit =
      kn ||
      R() <
        Math.min(
          1,
          (1 - Math.min(dist, rng) / rng) *
            D.acc *
            (b.w == 3 ? 1.6 : b.w == 4 ? 1.3 : 1),
        ),
    dmg = D.dmg * W.d;
  if (!kn) {
    b.am[b.w]--;
    if (b.am[b.w] <= 0 && b.rs[b.w] > 0) b.rlT = 2;
    const m = b.g.hold.localToWorld(new THREE.Vector3(0, 0, -BZ[b.w])),
      e = new THREE.Vector3(
        t.x + (hit ? 0 : (R() - 0.5) * 3),
        t.y + 1.2 - (t.ch || 0) * 0.5 + (hit ? 0 : (R() - 0.5) * 1.5),
        t.z + (hit ? 0 : (R() - 0.5) * 3),
      ),
      d = e.clone().sub(m).normalize();
    tracer(m, e);
    fx(m, d, 6, 0xffb030, 8, 0.04, 0.15);
    fx(m, d, 2, 0x999999, 1.2, 0.1, 0.5, 1);
    wsnd(b.w, 0.55 * (1 - Math.min(H(b.x - P.x, b.z - P.z), 60) / 60));
  } else snd(0.1, 0.08, 3000);
  if (hit) {
    t === P ? damageP(dmg, b) : hurtBot(t, dmg, b, false);
  }
}
function updBot(b, dt) {
  if (b.dead) {
    b.dt += dt;
    const q = Math.min(1, b.dt * 2.2),
      e = 1 - (1 - q) * (1 - q),
      g = b.g;
    g.rotation.x = e * 1.5;
    g.rotation.z = b.dv * 0.5 * e;
    g.rotation.y = b.yaw + b.dv * 0.9 * e;
    g.position.y = Math.sin(Math.min(1, q * 1.6) * Math.PI) * 0.35;
    g.up.rotation.x = 0.5 * Math.sin(q * Math.PI);
    g.lg[0].rotation.x = -0.9 * e;
    g.lg[1].rotation.x = 0.6 * e;
    g.kn[0].rotation.x = -0.5 * e;
    g.kn[1].rotation.x = -1.2 * e;
    g.lg.forEach((l) => (l.position.y = SOLD.hip));
    g.up.position.y = SOLD.hip;
    g.arm.scale.set(1, 1, 1);
    g.arm2.scale.set(1, 1, 1);
    g.arm.rotation.set(0.4 * e, 0, -1.9 * e);
    g.arm2.rotation.set(0.3 * e, 0, 1.6 * e);
    g.hold.rotation.x = 1.4 * e;
    b.rt -= dt;
    if (b.rt <= 0 && !M.over && M.mode == 1) spawnBot(b);
    return;
  }
  const D = DIFF[diff];
  if (b.kits > 0 && b.hp < hpCap(b) * 0.5) {
    b.kits--;
    b.hp = Math.min(hpCap(b), b.hp + 50);
  }
  let t = b.tg;
  if (t && (t.dead || (t === P && !P.alive))) t = b.tg = null;
  if (b.blind > 0) {
    b.blind -= dt;
    t = b.tg = null;
    b.scan = 0.3;
  }
  b.scan -= dt;
  b.nl -= dt;
  if (b.scan <= 0) {
    b.scan = 0.25;
    t = b.tg = null;
    let bd = 65;
    for (const c of [P, ...bots]) {
      if (c === b || c.dead || (c === P && !P.alive) || !hostile(b, c))
        continue;
      const d = H(c.x - b.x, c.z - b.z);
      if (d >= bd) continue;
      const dy = c.y + 1.4 - (c.ch || 0) * 0.5 - 1.6,
        L = H(d, dy);
      if (
        rworld(
          { x: b.x, y: 1.6, z: b.z },
          { x: (c.x - b.x) / L, y: dy / L, z: (c.z - b.z) / L },
          L,
        ) >=
        L - 0.01
      ) {
        bd = d;
        t = b.tg = c;
      }
    }
  }
  let sp = 0;
  if (t) {
    const dx = t.x - b.x,
      dz = t.z - b.z,
      dist = H(dx, dz);
    b.seen += dt;
    b.crT -= dt;
    if (b.crT <= 0) {
      b.crT = 1 + R() * 2;
      b.cw = dist > 10 && R() < 0.5 ? 1 : 0;
    }
    b.yaw = Math.atan2(-dx, -dz);
    if (b.seen > D.react) {
      b.cd -= dt;
      b.gt -= dt;
      if (b.gt <= 0) {
        b.gt = 3 + R() * 4;
        botNade(b, t, dist);
      }
      const dw = bpick(
        b,
        dist > 38 ? 3 : dist < 4 ? 2 : dist < 14 && b.own[4] ? 4 : b.pref,
      );
      if (dw != b.w && !b.swT) {
        b.swT = 0.5;
        b.nw = dw;
      }
      if (b.cd <= 0 && !b.rlT && !b.swT && !(M.re > 0)) {
        b.cd = D.rate * BW[b.w].r * (0.8 + R() * 0.4);
        botShoot(b, t, dist);
      }
      sp = b.w == 2 ? (dist > 2 ? D.spd : 0) : dist > 16 ? D.spd * 0.5 : 0;
    }
  } else {
    b.seen = 0;
    b.cw = 0;
    if (!b.wp || !b.wp.length || b.stuck > 1) {
      let p = b.nl > 0 ? null : lootGoal(b),
        w = p && path(b.x, b.z, p.x, p.z);
      if (p && !w) b.nl = 5;
      if (!w) {
        p = !M.mode && R() < 0.6 ? tsp(b.team ? 0 : 1) : rpt();
        w = path(b.x, b.z, p.x, p.z) || [];
      }
      b.wp = w;
      b.stuck = 0;
    }
    while (b.wp.length && H(b.wp[0].x - b.x, b.wp[0].z - b.z) < 1) b.wp.shift();
    if (b.wp.length) {
      b.yaw = Math.atan2(-(b.wp[0].x - b.x), -(b.wp[0].z - b.z));
      sp = D.spd;
    }
  }
  sp *= 1 - 0.5 * b.ch;
  if (sp) {
    const ox = b.x,
      oz = b.z;
    mv(b, -Math.sin(b.yaw) * sp * dt, -Math.cos(b.yaw) * sp * dt, 0.4);
    if (!t) b.stuck = H(b.x - ox, b.z - oz) < sp * dt * 0.3 ? b.stuck + dt : 0;
  }
  if (b.rlT > 0) {
    b.rlT -= dt;
    if (b.rlT <= 0) {
      b.rlT = 0;
      const i = b.w;
      if (i != 2) {
        const k = Math.min(BW[i].m - b.am[i], b.rs[i]);
        b.am[i] += k;
        b.rs[i] -= k;
      }
    }
  }
  if (b.swT > 0) {
    b.swT -= dt;
    if (b.swT <= 0) {
      b.swT = 0;
      b.w = b.nw;
    }
  }
  b.ph += sp ? dt * sp * 2.4 : 0;
  const mvf = Math.min(1, sp / 3),
    sw = Math.sin(b.ph) * 0.9 * mvf,
    g = b.g,
    u = g.up,
    rlo = b.rlT > 0,
    sho = b.swT > 0,
    tm = performance.now() / 1000;
  b.ch += (b.cw - b.ch) * Math.min(1, dt * 8);
  const c = b.ch,
    rp = rlo ? 1 - b.rlT / 2 : 0,
    dr = 0.25 * c;
  g.lg[0].rotation.x = sw + 0.9 * c;
  g.lg[1].rotation.x = -sw + 0.9 * c;
  g.kn[0].rotation.x = -(Math.max(0, Math.cos(b.ph)) * 0.8 * mvf + 1.7 * c);
  g.kn[1].rotation.x = -(Math.max(0, -Math.cos(b.ph)) * 0.8 * mvf + 1.7 * c);
  g.lg.forEach((l) => (l.position.y = SOLD.hip - dr));
  u.position.y = SOLD.hip - dr;
  u.rotation.set(
    -0.12 * mvf - 0.25 * c,
    sw * 0.12 + (rlo ? 0.2 : 0),
    Math.sin(b.ph) * 0.04 * mvf,
  );
  if (rlo) {
    holdPose(g, b.w, rlPose(b.w, rp));
    g.hm.visible = (rp > 0.2 && rp < 0.4) || (rp > 0.6 && rp < 0.85);
  } else {
    holdPose(g, b.w);
    g.hm.visible = false;
  }
  const gm = g.guns[b.w].mag;
  if (gm) gm.visible = !(rlo && rp > 0.2 && rp < 0.85);
  if (rlo && rp > 0.4 && !b.rd) {
    b.rd = 1;
    fx(
      g.arm.localToWorld(new THREE.Vector3(0, 0, -SOLD.L)),
      { x: 0, y: 0, z: 0 },
      1,
      0x2a2a2a,
      0.3,
      0.14,
      1.1,
    );
  }
  if (!rlo) b.rd = 0;
  g.hold.rotation.set(
    rlo ? -0.3 : sho ? -0.6 : 0,
    rlo ? 0.3 : 0,
    rlo ? 0.35 : 0,
  );
  g.guns.forEach((w, i) => (w.visible = i == b.w));
  g.position.set(b.x, Math.abs(Math.sin(b.ph)) * 0.07 * mvf, b.z);
  g.rotation.y = b.yaw;
}
/* ---------- LOOT: weapons, grenades, medkits drop around a body; ammo stays on the body ---------- */
let CORP = [];
const LOOT = [],
  LN = ["AK-47", "PISTOL", "KNIFE", "SNIPER", "SHOTGUN"],
  GN = { 5: "Frag grenade", 6: "Flashbang", 7: "Smoke grenade" };
function bpick(b, i) {
  const ok = (j) => b.own[j] && (j == 2 || b.am[j] + b.rs[j] > 0);
  if (ok(i)) return i;
  for (const j of [0, 4, 1, 3, 2]) if (ok(j)) return j;
  return 2;
}
function loadout(b) {
  const o = [
    !!S.bw[0],
    !!S.bw[1],
    !!S.bw[2],
    !!S.bw[3] && R() < 0.35,
    !!S.bw[4] && R() < 0.5,
  ];
  if (!o.some(Boolean)) o[aw(0)] = true;
  Object.assign(b, {
    own: o,
    am: BW.map((w) => w.m),
    rs: BW.map((w, i) => (i == 2 ? 0 : w.m * 2)),
    gr: { 5: R() < 0.25 ? 1 : 0, 6: R() < 0.2 ? 1 : 0, 7: R() < 0.15 ? 1 : 0 },
    kits: R() < 0.3 ? 1 : 0,
    pref: R() < 0.25 ? 1 : 0,
  });
  b.w = b.nw = bpick(b, b.pref);
}
function killLoot(l) {
  scene.remove(l.g);
  l.g.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
}
function clearLoot() {
  LOOT.forEach(killLoot);
  LOOT.length = 0;
  CORP = [];
}
function addLoot(t, v, x, z, mag) {
  const g = new THREE.Group(),
    m = new THREE.Group();
  let it;
  if (t == "w") {
    it = gun(v);
    it.scale.setScalar(1.25);
    it.position.z = [0.5, 0.2, 0.1, 0.65, 0.38][v];
  } else if (t == "k") {
    it = mdl("kit");
    it.scale.setScalar(1.3);
  } else {
    it = mdl({ 5: "frag", 6: "flash", 7: "smoke" }[v]);
    it.scale.setScalar(2.2);
  }
  m.add(it);
  m.position.y = 0.4;
  g.add(m);
  const d = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.02, 16),
    new THREE.MeshBasicMaterial({
      color: t == "w" ? 0xffb43a : t == "k" ? 0x2fbf4a : 0xdddddd,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
  );
  d.position.y = 0.03;
  g.add(d);
  g.position.set(x, 0, z);
  scene.add(g);
  LOOT.push({ g, m, t, w: v, x, z, mag: mag || 0, life: 60, ph: R() * 6 });
  if (LOOT.length > 60) {
    killLoot(LOOT[0]);
    LOOT.shift();
  }
}
function spot(x, z) {
  for (let i = 0; i < 10; i++) {
    const a = R() * 6.283,
      r = 0.8 + R() * 1.3,
      px = x + Math.cos(a) * r,
      pz = z + Math.sin(a) * r;
    if (
      Math.abs(px) < MAP.S - 1 &&
      Math.abs(pz) < MAP.S - 1 &&
      free(px, pz, 0.3) &&
      clear({ x, z }, { x: px, z: pz })
    )
      return { x: px, z: pz };
  }
  return { x, z };
}
function dropLoot(o) {
  const isP = o === P,
    it = [],
    am = [0, 0, 0, 0, 0];
  if (isP) {
    [0, 3, 4].forEach((i) => own[i] && it.push(["w", i, WS[i].ammo || 0]));
    [5, 6, 7].forEach((k) => {
      for (let j = 0; j < gr[k]; j++) it.push(["g", k]);
    });
    for (let j = 0; j < kits; j++) it.push(["k", 0]);
    am[0] = WS[0].res || 0;
    am[3] = WS[3].res || 0;
    am[4] = WS[4].res || 0;
    am[1] = (WS[1].ammo || 0) + (WS[1].res || 0);
    WS.forEach((w) => {
      if (w.mag) {
        w.ammo = 0;
        w.res = 0;
      }
    });
    own = [false, true, true, false, false];
    gr = { 5: 0, 6: 0, 7: 0 };
    kits = 0;
  } else {
    [0, 3, 4].forEach((i) => o.own[i] && it.push(["w", i, o.am[i]]));
    [5, 6, 7].forEach((k) => {
      for (let j = 0; j < o.gr[k]; j++) it.push(["g", k]);
    });
    for (let j = 0; j < o.kits; j++) it.push(["k", 0]);
    am[0] = o.rs[0];
    am[3] = o.rs[3];
    am[4] = o.rs[4];
    am[1] = o.am[1] + o.rs[1];
    o.own = [false, false, false, false, false];
    o.gr = { 5: 0, 6: 0, 7: 0 };
    o.kits = 0;
  }
  it.forEach(([t, v, mg]) => {
    const q = spot(o.x, o.z);
    addLoot(t, v, q.x, q.z, mg);
  });
  if (am.some((n) => n > 0)) CORP.push({ o, x: o.x, z: o.z, am, life: 30 });
}
function giveAmmo(o, i, n) {
  const ip = o === P,
    mag = ip ? WS[i].mag : BW[i].m;
  let am = ip ? WS[i].ammo : o.am[i],
    rs = ip ? WS[i].res : o.rs[i],
    t = 0;
  if (am <= 0 && !(ip && rl)) {
    const k = Math.min(mag, n);
    am = k;
    n -= k;
    t += k;
  }
  const k = Math.max(0, Math.min(n, mag * 3 - rs));
  rs += k;
  t += k;
  if (ip) {
    WS[i].ammo = am;
    WS[i].res = rs;
  } else {
    o.am[i] = am;
    o.rs[i] = rs;
  }
  return t;
}
function takeLoot(o, l) {
  const ip = o === P,
    v = l.w;
  if (l.t == "w") {
    if (ip ? own[v] : o.own[v]) return false;
    if (ip && MAINS.includes(v) && mainW() !== undefined) return false;
    if (ip) {
      own[v] = true;
      WS[v].ammo = Math.min(l.mag, WS[v].mag);
      WS[v].res = 0;
      if (cur == 1 || cur == 2) sel(v);
      feed("Picked up " + LN[v]);
      tone(700, 0.08, "triangle", 0.15);
    } else {
      o.own[v] = true;
      o.am[v] = Math.min(l.mag, BW[v].m);
      o.rs[v] = 0;
    }
    return true;
  }
  if (l.t == "k") {
    if (ip ? kits >= 3 : o.kits >= 3) return false;
    if (ip) {
      kits++;
      feed("Picked up medkit");
      tone(660, 0.1, "sine", 0.15);
    } else o.kits++;
    return true;
  }
  if (ip ? gr[v] >= CAP[v] : o.gr[v] >= CAP[v]) return false;
  if (ip) {
    gr[v]++;
    feed("Picked up " + GN[v]);
    tone(500, 0.08, "triangle", 0.15);
  } else o.gr[v]++;
  return true;
}
function useful(b, l) {
  return l.t == "w"
    ? !b.own[l.w]
    : l.t == "k"
      ? b.kits < 3
      : b.gr[l.w] < CAP[l.w];
}
function lootGoal(b) {
  let best = null,
    bd = 30;
  for (const l of LOOT) {
    if (!useful(b, l)) continue;
    const d = H(l.x - b.x, l.z - b.z);
    if (d < bd) {
      bd = d;
      best = l;
    }
  }
  for (const c of CORP) {
    if (c.o === b) continue;
    const d = H(c.x - b.x, c.z - b.z);
    if (
      d < bd &&
      [0, 1, 3, 4].some((i) => b.own[i] && c.am[i] > 0 && b.rs[i] < BW[i].m * 2)
    ) {
      bd = d;
      best = c;
    }
  }
  return best;
}
function updLoot(dt) {
  if (!M.on) return;
  const tm = performance.now() / 1000,
    cs = [];
  if (P.alive) cs.push(P);
  bots.forEach((b) => {
    if (!b.dead) cs.push(b);
  });
  for (let i = LOOT.length - 1; i >= 0; i--) {
    const l = LOOT[i];
    l.life -= dt;
    if (l.life <= 0) {
      killLoot(l);
      LOOT.splice(i, 1);
      continue;
    }
    l.nt = Math.max(0, (l.nt || 0) - dt);
    l.m.rotation.y += dt * 1.6;
    l.m.position.y = 0.4 + Math.sin(tm * 2 + l.ph) * 0.08;
    l.g.visible = l.life > 5 || Math.floor(l.life * 6) % 2 == 0;
    for (const o of cs) {
      if (o.y > 1.2 || H(o.x - l.x, o.z - l.z) > 1.1 || (o === P && l.nt > 0)) continue;
      if (takeLoot(o, l)) {
        killLoot(l);
        LOOT.splice(i, 1);
        break;
      }
    }
  }
  for (let i = CORP.length - 1; i >= 0; i--) {
    const c = CORP[i];
    c.life -= dt;
    for (const o of cs) {
      if (o.y > 1.2 || H(o.x - c.x, o.z - c.z) > 2.4) continue;
      const ow = o === P ? own : o.own;
      for (const w of [0, 1, 3, 4]) {
        if (c.am[w] <= 0 || !ow[w]) continue;
        const n = giveAmmo(o, w, c.am[w]);
        if (n > 0) {
          c.am[w] -= n;
          if (o === P) {
            feed("+" + n + " " + LN[w] + " ammo");
            tone(600, 0.06, "square", 0.08);
          }
        }
      }
    }
    if (c.life <= 0 || !c.am.some((n) => n > 0)) CORP.splice(i, 1);
  }
}
function botNade(b, t, dist) {
  const k =
    b.gr[5] > 0 && dist > 8 && dist < 30
      ? 5
      : b.gr[6] > 0 && dist > 6 && dist < 26
        ? 6
        : b.gr[7] > 0 && b.hp < 50 && dist > 5
          ? 7
          : 0;
  if (!k) return;
  b.gr[k]--;
  const dx = t.x - b.x,
    dz = t.z - b.z,
    Lh = H(dx, dz) || 1,
    ux = dx / Lh,
    uz = dz / Lh,
    L = Math.max(2, Lh * (k == 7 ? 0.4 : 1)),
    T = Math.max(0.5, Math.min(1.6, L / 14)),
    sp = L / T,
    vy = (11 * T * T - 1.28) / T;
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 6),
    mat({ 5: 0x3a5a2a, 6: 0xe8e8e8, 7: 0x888888 }[k]),
  );
  m.position.set(b.x + ux * 0.5, 1.4, b.z + uz * 0.5);
  scene.add(m);
  GRS.push({
    m,
    k,
    o: b,
    v: new THREE.Vector3(ux * sp, vy, uz * sp),
    t: T + (k == 5 ? 0.5 : 0.3),
  });
}
function addMed() {
  let p;
  for (let i = 0; i < 40; i++) {
    const c = rpt();
    if (MK.every((m) => H(m.x - c.x, m.z - c.z) > 14)) {
      p = c;
      break;
    }
  }
  if (!p) return;
  const g = new THREE.Group();
  part(g, 0.5, 0.5, 0.5, 0xf4f4f4, 0, 0.25, 0);
  part(g, 0.36, 0.04, 0.1, 0x2fbf4a, 0, 0.52, 0);
  part(g, 0.1, 0.04, 0.36, 0x2fbf4a, 0, 0.52, 0);
  g.position.set(p.x, 0, p.z);
  scene.add(g);
  MK.push({ g, x: p.x, z: p.z, life: 20 });
}
function tick(dt) {
  if (!M.on || M.over) return;
  if (M.mode == 0 && M.rb > 0) {
    M.rb -= dt;
    if (M.rb <= 0) {
      if (M.round >= 7) endMatch();
      else newRound();
    }
    return;
  }
  if (M.re > 0) {
    M.re -= dt;
    if (M.re <= 0) {
      M.re = 0;
      endRound();
    }
    return;
  }
  M.t -= dt;
  M.mt -= dt;
  if (M.t <= 10 && M.t > 0 && Math.ceil(M.t) != lastSec) {
    lastSec = Math.ceil(M.t);
    tone(880, 0.08, "square", 0.1);
  }
  if (M.shopT > 0) M.shopT -= dt;
  for (let i = MK.length - 1; i >= 0; i--) {
    const m = MK[i];
    m.life -= dt;
    if (m.life <= 0) {
      addMed();
      scene.remove(m.g);
      MK.splice(i, 1);
      continue;
    }
    m.g.visible = m.life > 3 || Math.floor(m.life * 6) % 2 == 0;
    m.g.rotation.y += dt * 2;
    for (const o of [P, ...bots]) {
      if (
        o.dead ||
        (o === P && !P.alive) ||
        o.hp >= hpCap(o) ||
        H(o.x - m.x, o.z - m.z) > 1.1
      )
        continue;
      o.hp = Math.min(hpCap(o), o.hp + 40);
      if (o === P) {
        feed("+40 HP");
        tone(660, 0.12, "sine", 0.18);
        setTimeout(() => tone(990, 0.2, "sine", 0.18), 90);
      }
      scene.remove(m.g);
      MK.splice(i, 1);
      break;
    }
  }
  if (M.mode == 1) {
    if (M.t <= 0) endMatch();
  } else if (
    [0, 1].some(
      (t) =>
        (bots.some((b) => b.team == t) || (!P.spec && P.team == t)) &&
        alive(t) == 0,
    ) ||
    M.t <= 0
  )
    startEnd();
}
function endMatch() {
  M.over = true;
  let r;
  if (M.mode == 0)
    r =
      (M.ts[0] == M.ts[1]
        ? "DRAW"
        : M.ts[0] > M.ts[1]
          ? "TERRORISTS WIN!"
          : "SPECIAL FORCES WIN!") + ` T ${M.ts[0]} : ${M.ts[1]} SF`;
  else {
    let w = P.spec ? null : P;
    bots.forEach((b) => {
      if (!w || b.kills > w.kills) w = b;
    });
    r = w
      ? (w === P ? "YOU WIN!" : nm(w) + " WINS!") + ` (${w.kills} kills)`
      : "NO WINNER";
  }
  menuState(
    P.spec
      ? "draw"
      : M.mode == 0
        ? M.ts[0] == M.ts[1]
          ? "draw"
          : M.ts[P.team] > M.ts[1 - P.team]
            ? "win"
            : "lose"
        : r.startsWith("YOU")
          ? "win"
          : "lose",
    r,
    P.spec ? "MATCH OVER" : 0,
  );
  document.exitPointerLock();
}
function startMatch() {
  aud();
  stopMusic();
  tone(660, 0.15, "square", 0.12);
  setTimeout(() => tone(880, 0.3, "square", 0.12), 200);
  P.spec = selSide == 2;
  if (P.spec) P.team = 0;
  else P.team = S.side = selSide ?? S.side;
  SP.t = null;
  SP.mode = SP.pm = 0;
  const mi = selMap ?? 0;
  if (MAPS[mi] !== MAP) buildMap(mi);
  diff = S.diff;
  M.mode = selMode ?? 0;
  M.on = true;
  M.over = false;
  M.t = M.mode ? 120 : 60;
  M.ts = [0, 0];
  M.round = 1;
  M.rb = 0;
  M.re = 0;
  M.mt = 6;
  P.kills = P.deaths = 0;
  MK.forEach((m) => scene.remove(m.g));
  MK.length = 0;
  clearLoot();
  setBots(S.nt, S.ns);
  bots.forEach((b) => {
    b.kills = 0;
    b.deaths = 0;
    spawnBot(b);
  });
  resetInv();
  respawn();
  if (P.spec) {
    M.shopT = 0;
    shopOpen = false;
    rend.domElement.requestPointerLock();
  } else {
    M.shopT = 15;
    shopOpen = true;
    scr("shop");
  }
}
function menuState(k, sub, ti) {
  quiet = true;
  stopMusic();
  jingle(k);
  setTimeout(() => {
    quiet = false;
    startMusic();
  }, 4500);
  $("menu").className = "m-" + k;
  $("ttl2").textContent =
    ti || { win: "VICTORY", lose: "DEFEAT", draw: "DRAW" }[k];
  $("res2").textContent = sub;
  $("endb").innerHTML = endBoard();
  show("end");
}
const MAPN = ["Dust", "Desert", "Dust II"];
let tabOn = false,
  tc = "";
function showTab(on) {
  tabOn = on && locked;
  $("tab").style.display = tabOn ? "block" : "none";
  if (tabOn) renderTab();
}
addEventListener("keydown", (e) => {
  if (e.code == "Tab") {
    e.preventDefault();
    if (specOn() && !P.spec) {
      if (!e.repeat) specNext();
    } else showTab(true);
  }
});
addEventListener("keyup", (e) => {
  if (e.code == "Tab") showTab(false);
});
function rows(l) {
  return l
    .map(
      (o, i) =>
        `<tr class="${o === P ? "me" : ""}${(o === P ? !P.alive : o.dead) ? " dd" : ""}"><td>${i + 1}</td><td class="nm">${nm(o)}</td><td>${(o === P ? P.alive : !o.dead) ? "&#9679;" : "&#10006;"}</td><td>${o.kills || 0}</td><td>${o.deaths || 0}</td><td>${(o.kills || 0) * 2}</td></tr>`,
    )
    .join("");
}
function renderTab() {
  const all = P.spec ? bots.slice() : [P, ...bots],
    srt = (l) =>
      l
        .slice()
        .sort(
          (a, b) =>
            (b.kills || 0) - (a.kills || 0) ||
            (a.deaths || 0) - (b.deaths || 0),
        ),
    th = "<tr><th>#<th>Player<th><th>K<th>D<th>Score</tr>",
    t = Math.max(0, Math.ceil(M.t)),
    tm = Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  let h = `<div class="th"><span>${MAPN[MAPS.indexOf(MAP)]}</span><span>${M.mode ? "Deadly Fight" : "Team Fight"}</span><span>${tm}</span></div>`;
  if (M.mode == 0)
    [
      [0, "TERRORISTS", "#e8a33a"],
      [1, "SPECIAL FORCES", "#4a8cff"],
    ].forEach(([k, n, c]) => {
      h += `<div class="tt" style="--c:${c}"><b>${n}</b><b>${M.ts[k]}</b></div><table>${th}${rows(srt(all.filter((o) => o.team == k)))}</table>`;
    });
  else
    h += `<div class="tt" style="--c:#ffb43a"><b>LEADERBOARD</b><b>${P.kills}</b></div><table>${th}${rows(srt(all))}</table>`;
  if (h !== tc) {
    tc = h;
    $("tab").innerHTML = h;
  }
}
let hc = "";
function hudRender() {
  const t = Math.max(0, Math.ceil(M.t)),
    tm = Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  let a, b, an, bn, ca, cb;
  if (M.mode == 0) {
    a = M.ts[0];
    b = M.ts[1];
    an = "Terrorists";
    bn = "Special Forces";
    ca = "#e8a33a";
    cb = "#4a8cff";
  } else {
    let w = null;
    bots.forEach((x) => {
      if (!w || x.kills > w.kills) w = x;
    });
    a = P.kills;
    b = w ? w.kills : 0;
    an = P.spec ? "Spectator" : S.name;
    bn = w ? "Top: " + nm(w) : "-";
    ca = "#ffb43a";
    cb = "#d08a1e";
  }
  const h = `<div class="tb l" style="--c:${ca}"><small>${an}</small><b>${a}</b></div><div id="tm" class="${t <= 10 && M.on ? "low" : ""}">${tm}<small>${M.mode ? "DEADLY FIGHT" : "ROUND " + M.round + "/7 · " + alive(0) + " v " + alive(1)}</small></div><div class="tb r" style="--c:${cb}"><b>${b}</b><small>${bn}</small></div><div id="kd">K ${P.kills} &nbsp; D ${P.deaths}</div>`;
  if (h !== hc) {
    hc = h;
    $("score").innerHTML = h;
  }
  if (tabOn) renderTab();
}

function alive(t) {
  return (
    bots.filter((b) => !b.dead && b.team == t).length +
    (t == P.team && (P.alive || P.swap) ? 1 : 0)
  );
}
function startEnd() {
  const a = alive(0),
    b = alive(1);
  M.rw = a > b ? 0 : b > a ? 1 : -1;
  M.re = 2;
}
function endRound() {
  const w = M.rw;
  if (w >= 0) M.ts[w]++;
  M.rb = 4;
  $("msg").textContent =
    (w < 0
      ? "ROUND DRAW"
      : P.spec
        ? (w ? "SPECIAL FORCES" : "TERRORISTS") + " WIN THE ROUND"
        : w == P.team
          ? "ROUND WON"
          : "ROUND LOST") +
    " \u00b7 T " +
    M.ts[0] +
    " : " +
    M.ts[1] +
    " SF";
  P.money = Math.min(16000, P.money + (w == P.team ? 2500 : 1500));
  tone(w == P.team ? 880 : w < 0 ? 600 : 300, 0.4, "triangle", 0.2);
}
function changeSide() {
  if (P.alive) {
    P.alive = false;
    P.hp = 0;
    P.dd = 0;
    $("msg").textContent = "SWITCHING SIDES";
    dsnd(1.5);
    tone(80, 0.8, "sine", 0.3, 35);
  }
  P.team = S.side = 1 - P.team;
  P.swap = true;
  P.rt = 2.2;
  feed("You joined " + (P.team ? "Special Forces" : "Terrorists"));
}
function newRound() {
  M.round++;
  M.t = 60;
  M.rb = 0;
  M.re = 0;
  clearLoot();
  bots.forEach(spawnBot);
  respawn();
}
function endBoard() {
  const all = P.spec ? bots.slice() : [P, ...bots],
    li = (l) =>
      l
        .slice()
        .sort((a, b) => (b.kills || 0) - (a.kills || 0))
        .map(
          (o, i) =>
            `<div class="er${o === P ? " me" : ""}"><span>${i + 1}</span><span>${nm(o)}</span><span>${o.kills || 0}</span></div>`,
        )
        .join("");
  return M.mode == 0
    ? [
        [0, "TERRORISTS", "#e8a33a"],
        [1, "SPECIAL FORCES", "#4a8cff"],
      ]
        .map(
          ([k, n, c]) =>
            `<div class="ec" style="--c:${c}"><div class="eh"><b>${n}</b><b>${M.ts[k]}</b></div>${li(all.filter((o) => o.team == k))}</div>`,
        )
        .join("")
    : `<div class="ec" style="--c:#ffb43a"><div class="eh"><b>LEADERBOARD</b><b>${P.kills}</b></div>${li(all)}</div>`;
}
function specList() {
  const a = bots.filter(
    (b) => !b.dead && (M.mode || P.spec || b.team == P.team),
  );
  return a.length ? a : bots.filter((b) => !b.dead);
}
function specOn() {
  return (
    M.on &&
    !M.over &&
    !P.alive &&
    !P.swap &&
    (P.spec || ((P.dd || 0) > 1.3 && bots.some((b) => !b.dead)))
  );
}
function specNext() {
  const l = specList();
  if (l.length) SP.t = l[(l.indexOf(SP.t) + 1) % l.length];
}
/* looking through a soldier's eyes: hide its own body (head, helmet, torso) and name tag so the camera is not inside the head */
function specHide(t, on) {
  const back = (b) => {
    b.g.bodyMesh.visible = true;
    if (b.tag) b.tag.visible = !b.dead;
  };
  if (SP.hid && SP.hid !== t) {
    back(SP.hid);
    SP.hid = null;
  }
  if (t && on) {
    t.g.bodyMesh.visible = false;
    if (t.tag) t.tag.visible = false;
    SP.hid = t;
  } else if (t && SP.hid === t) {
    back(t);
    SP.hid = null;
  }
}
function specCam(dt) {
  if (!specOn()) {
    specHide(null, false);
    SP.t = null;
    SP.mode = 0;
    SP.pm = 0;
    return;
  }
  const l = specList();
  let t = SP.t;
  if (!t || t.dead || !l.includes(t)) t = SP.t = l[0];
  aim = 0;
  cam.fov = 75;
  cam.updateProjectionMatrix();
  const m = t ? SP.mode : 2;
  specHide(t, m == 0);
  if (m != SP.pm) {
    if (m == 2) {
      SP.fx = cam.position.x;
      SP.fy = Math.max(cam.position.y, 2.5);
      SP.fz = cam.position.z;
      if (t) P.yaw = t.yaw;
      P.pitch = -0.25;
    }
    SP.pm = m;
  }
  const sy = t ? Math.sin(t.yaw) : 0,
    cy = t ? Math.cos(t.yaw) : 1,
    eye = 1.72 - 0.3 * ((t && t.ch) || 0);
  if (m == 0) {
    const g = t.tg && !t.tg.dead ? t.tg : null;
    cam.position.set(t.x - sy * 0.1, eye, t.z - cy * 0.1);
    cam.rotation.set(
      g ? Math.atan2((g.y || 0) + 1.3 - eye, H(g.x - t.x, g.z - t.z)) : 0,
      t.yaw,
      0,
    );
  } else if (m == 1) {
    const o = { x: t.x, y: 1.6, z: t.z },
      L = Math.hypot(sy, 0.45, cy),
      d = { x: sy / L, y: 0.45 / L, z: cy / L },
      td = Math.max(0.6, Math.min(3.6, rworld(o, d, 4, true) - 0.3));
    cam.position.set(o.x + d.x * td, o.y + d.y * td, o.z + d.z * td);
    cam.lookAt(t.x, 1.4, t.z);
  } else {
    const cp = Math.cos(P.pitch),
      sp = (K.ShiftLeft ? 32 : 15) * dt,
      f = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0),
      r = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0),
      u = (K.KeyE ? 1 : 0) - (K.KeyQ ? 1 : 0);
    SP.fx += (-Math.sin(P.yaw) * cp * f + Math.cos(P.yaw) * r) * sp;
    SP.fz += (-Math.cos(P.yaw) * cp * f - Math.sin(P.yaw) * r) * sp;
    SP.fy += (Math.sin(P.pitch) * f + u) * sp;
    SP.fx = Math.max(-MAP.S + 1, Math.min(MAP.S - 1, SP.fx));
    SP.fz = Math.max(-MAP.S + 1, Math.min(MAP.S - 1, SP.fz));
    SP.fy = Math.max(0.5, Math.min(45, SP.fy));
    cam.position.set(SP.fx, SP.fy, SP.fz);
    cam.rotation.set(P.pitch, P.yaw, 0);
  }
}
const AG = (dx, dy, dz) => {
    const L = Math.hypot(dx, dy, dz);
    return [Math.atan2(-dz, -dy), Math.asin(dx / L)];
  },
  RP: any[] = [
    [0, [0, 0]],
    [0.2, AG(0.73, -0.32, -0.1)],
    [0.4, AG(0.45, -0.75, -0.25)],
    [0.6, AG(0.15, -0.3, -0.25)],
    [0.85, AG(0.73, -0.32, -0.1)],
    [1, [0, 0]],
  ];
function rarm(rp) {
  let i = 0;
  while (i < 4 && rp > RP[i + 1][0]) i++;
  const a = RP[i],
    b = RP[i + 1],
    t = (rp - a[0]) / (b[0] - a[0]),
    e = t * t * (3 - 2 * t);
  return [
    a[1][0] + (b[1][0] - a[1][0]) * e,
    a[1][1] + (b[1][1] - a[1][1]) * e,
    (rp > 0.2 && rp < 0.4) || (rp > 0.6 && rp < 0.85),
  ];
}
const FPR = [[0, -0.18, -0.42], [0, -0.17, 0], null, [0, -0.1, -0.3], [0, -0.1, -0.22]];
let fpd = false;
function fpReload(rp) {
  FPM.forEach((m) => m.material.color.setHex(P.team ? 0x2a4a8a : 0x8a7a4a));
  const v = vm[cur],
    lh = v.lh,
    mg = v.w.mag;
  if (mg) mg.visible = !(rp > 0.2 && rp < 0.85);
  if (!lh) return;
  const V = THREE.Vector3,
    M = new V(...FPR[cur]),
    Pp = M.clone().add(new V(-0.08, -0.22, 0.12)),
    Q = new V(-0.35, -0.5, 0.3),
    R0 = lh.rest,
    K = [
      [0, R0],
      [0.2, M],
      [0.4, Pp],
      [0.6, Q],
      [0.85, M],
      [1, R0],
    ];
  if (rp <= 0) {
    lh.position.copy(R0);
    lh.hm.visible = false;
    fpd = false;
    return;
  }
  let i = 0;
  while (i < 4 && rp > K[i + 1][0]) i++;
  const t = (rp - K[i][0]) / (K[i + 1][0] - K[i][0]),
    e = t * t * (3 - 2 * t);
  lh.position.lerpVectors(K[i][1], K[i + 1][1], e);
  lh.hm.visible = (rp > 0.2 && rp < 0.4) || (rp > 0.6 && rp < 0.85);
  if (rp > 0.4 && !fpd) {
    fpd = true;
    fx(
      lh.localToWorld(new V(0, -0.1, 0)),
      { x: 0, y: 0, z: 0 },
      1,
      0x2a2a2a,
      0.3,
      0.1,
      1,
    );
  }
}
function bnc(x) {
  x = Math.min(1, x);
  return x < 0.7
    ? (x / 0.7) * (x / 0.7)
    : 1 - 0.12 * Math.sin(((x - 0.7) / 0.3) * Math.PI);
}
/* ---------- SHOP / GRENADES / MINIMAP ---------- */
let gr = { 5: 0, 6: 0, 7: 0 },
  kits = 0,
  shopOpen = false;
const GRS = [];
const IR = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  preserveDrawingBuffer: true,
});
IR.setSize(220, 120);
function icon(g, k?, fb?) {
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xffffff, 0x665544, 1.1));
  const l = new THREE.DirectionalLight(0xffffff, 0.8);
  l.position.set(3, 4, 2);
  sc.add(l, g);
  const bb = fb || g.bb || new THREE.Box3().setFromObject(g),
    c = bb.getCenter(new THREE.Vector3()),
    z = bb.getSize(new THREE.Vector3()),
    m = Math.max(z.x, z.y, z.z),
    cm = new THREE.PerspectiveCamera(30, 220 / 120, 0.1, 50);
  cm.position.set(c.x + m * (k || 1.6), c.y + m * 0.1, c.z);
  cm.lookAt(c);
  IR.render(sc, cm);
  return IR.domElement.toDataURL();
}
const mm = (geo, c, x, y, z) => {
  const m = new THREE.Mesh(geo, mat(c));
  m.position.set(x, y, z);
  return m;
};
function mdl(k) {
  const g = new THREE.Group(),
    C = THREE.CylinderGeometry;
  if (k == "frag")
    g.add(
      mm(new THREE.SphereGeometry(0.12, 12, 8), 0x3f5a2c, 0, 0, 0),
      mm(new C(0.04, 0.04, 0.07, 8), 0x999999, 0, 0.14, 0),
      mm(new THREE.BoxGeometry(0.03, 0.16, 0.04), 0x999999, 0.09, 0.1, 0),
      mm(new THREE.SphereGeometry(0.03, 6, 4), 0xd8b040, 0.04, 0.2, 0),
    );
  else if (k == "flash" || k == "smoke") {
    g.add(
      mm(
        new C(0.07, 0.07, 0.24, 12),
        k == "flash" ? 0xdddddd : 0x7f8a78,
        0,
        0,
        0,
      ),
      mm(new C(0.04, 0.04, 0.05, 8), 0x999999, 0, 0.15, 0),
    );
    if (k == "flash")
      g.add(mm(new C(0.075, 0.075, 0.05, 12), 0xcc3333, 0, 0, 0));
  } else if (k == "kit") {
    part(g, 0.5, 0.35, 0.2, 0xf4f4f4, 0, 0, 0);
    part(g, 0.3, 0.06, 0.205, 0x2fbf4a, 0, 0, 0);
    part(g, 0.06, 0.3, 0.205, 0x2fbf4a, 0, 0, 0);
    g.rotation.y = Math.PI / 2;
  } else {
    part(g, 0.4, 0.2, 0.25, 0x55603a, 0, 0, 0);
    for (let i = 0; i < 5; i++)
      g.add(
        mm(new C(0.025, 0.025, 0.14, 8), 0xd8b040, -0.14 + i * 0.07, 0.17, 0),
      );
    g.rotation.y = 0.9;
  }
  return g;
}
const SHOP: any[] = [
  {
    t: "w",
    w: 0,
    n: "AK-47",
    p: 2700,
    d: "Rifle · 30 rounds · full auto",
    mk: () => gun(0),
  },
  {
    t: "w",
    w: 4,
    n: "Shotgun",
    p: 2200,
    d: "Pump action · 8 shells · deadly up close",
    mk: () => gun(4),
  },
  {
    t: "w",
    w: 3,
    n: "Sniper",
    p: 4750,
    d: "Bolt action · 5 rounds · one-shot headshot",
    mk: () => gun(3),
  },
  {
    t: "a",
    w: 1,
    n: "Pistol ammo",
    p: 100,
    amt: 12,
    d: "+12 rounds",
    mk: () => mdl("ammo"),
  },
  {
    t: "a",
    w: 0,
    n: "AK-47 ammo",
    p: 250,
    amt: 30,
    d: "+30 rounds",
    mk: () => mdl("ammo"),
  },
  {
    t: "a",
    w: 4,
    n: "Shotgun shells",
    p: 150,
    amt: 8,
    d: "+8 shells",
    mk: () => mdl("ammo"),
  },
  {
    t: "a",
    w: 3,
    n: "Sniper ammo",
    p: 300,
    amt: 5,
    d: "+5 rounds",
    mk: () => mdl("ammo"),
  },
  {
    t: "k",
    n: "Medkit",
    p: 400,
    d: "Heals 50 HP · press H",
    mk: () => mdl("kit"),
  },
  {
    t: "g",
    g: 5,
    n: "Frag grenade",
    p: 300,
    d: "Explodes · key 5",
    mk: () => mdl("frag"),
  },
  {
    t: "g",
    g: 6,
    n: "Flashbang",
    p: 200,
    d: "Blinds · key 6",
    mk: () => mdl("flash"),
  },
  {
    t: "g",
    g: 7,
    n: "Smoke grenade",
    p: 300,
    d: "Blocks sight · key 7",
    mk: () => mdl("smoke"),
  },
];
SHOP.forEach((it) => (it.img = icon(it.mk())));
const CAP = { 5: 1, 6: 2, 7: 1 },
  GM = {};
[
  [5, "frag"],
  [6, "flash"],
  [7, "smoke"],
].forEach(([k, n]) => {
  const m = mdl(n);
  m.scale.setScalar(1.8);
  m.position.set(0.28, -0.28, -0.5);
  m.visible = false;
  vr.add(m);
  GM[k] = m;
});
function selG(k) {
  if (gr[k] > 0 && P.alive) {
    const was = slotNow();
    gsel = gsel == k ? 0 : k;
    lastSlot = was;
    tone(520, 0.04, "triangle", 0.1);
  }
}
function throwSel() {
  const k = gsel;
  gsel = 0;
  lmb = false;
  throwG(k);
  recoil = 0.08;
}
const CATS = { w: "WEAPONS", a: "AMMO", k: "HEALTH", g: "GRENADES" };
function resetInv() {
  resetAmmo();
  own = [false, true, true, false, false];
  gr = { 5: 0, 6: 0, 7: 0 };
  kits = 0;
  P.money = 5000;
  sel(1);
}
function renderShop() {
  const g = $("shopgrid");
  g.innerHTML = ["w", "a", "k", "g"]
    .map(
      (c) =>
        `<div class="lbl" style="grid-column:1/-1">${CATS[c]}</div>` +
        SHOP.map((it, i) =>
          it.t != c
            ? ""
            : `<div class="card it${it.t == "w" && own[it.w] ? " own" : ""}${it.t == "a" && !own[it.w] ? " dim" : ""}" data-i="${i}"><img src="${it.img}"><b>${it.n}</b><small>${it.t == "w" && own[it.w] ? "OWNED" : it.d}</small><span class="pr">$${it.p}</span></div>`,
        ).join(""),
    )
    .join("");
  g.querySelectorAll(".it").forEach(
    (c) => (c.onclick = () => buy(+c.dataset.i)),
  );
  $("money").textContent = "$" + (P.money | 0);
  $("shopt").textContent = "Closes after " + Math.ceil(M.shopT) + "s of play";
}
function buy(i) {
  const it = SHOP[i];
  let msg = "";
  if (M.shopT <= 0) msg = "Shop closed";
  else if (P.money < it.p) msg = "Not enough money";
  else if (it.t == "w") {
    if (own[it.w]) msg = "Already owned";
    else {
      const old = mainW();
      if (old !== undefined) dropMain(old);
      own[it.w] = true;
      WS[it.w].ammo = WS[it.w].mag;
      WS[it.w].res = 0;
      sel(it.w);
    }
  } else if (it.t == "a") {
    const w = WS[it.w];
    if (!own[it.w]) msg = "Buy the weapon first";
    else if (w.res >= w.mag * 3) msg = "Ammo full";
    else w.res += it.amt;
  } else if (it.t == "k") {
    if (kits >= 3) msg = "Max 3 medkits";
    else kits++;
  } else {
    if (gr[it.g] >= CAP[it.g]) msg = "Max " + CAP[it.g];
    else gr[it.g]++;
  }
  if (!msg) {
    P.money -= it.p;
    tone(880, 0.1, "triangle", 0.18);
    setTimeout(() => tone(1320, 0.15, "triangle", 0.18), 80);
  } else tone(200, 0.12, "square", 0.1);
  $("shopmsg").textContent = msg || "\u00a0";
  renderShop();
}
$("shopdone").onclick = () => {
  shopOpen = false;
  aud();
  rend.domElement.requestPointerLock();
};
addEventListener("keydown", (e) => {
  if (e.code == "KeyB" && !locked && $("s-shop").style.display == "flex")
    $("shopdone").click();
});
function nextW(d) {
  const slots = [mainW(), 1, 2].filter((i) => i !== undefined && own[i]),
    at = slots.indexOf(cur);
  if (slots.length) sel(slots[(Math.max(at, 0) + d + slots.length) % slots.length]);
}
function useKit() {
  if (kits > 0 && P.alive && P.hp < hpCap(P)) {
    kits--;
    P.hp = Math.min(hpCap(P), P.hp + 50);
    tone(660, 0.12, "sine", 0.18);
    setTimeout(() => tone(990, 0.2, "sine", 0.18), 90);
  }
}
function throwG(k) {
  if (!P.alive || gr[k] <= 0) return;
  gr[k]--;
  const d = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 6),
    mat({ 5: 0x3a5a2a, 6: 0xe8e8e8, 7: 0x888888 }[k]),
  );
  m.position.copy(cam.position).addScaledVector(d, 0.6);
  scene.add(m);
  GRS.push({
    m,
    k,
    o: P,
    v: d
      .clone()
      .multiplyScalar(16)
      .add(new THREE.Vector3(0, 3, 0)),
    t: k == 5 ? 2.2 : k == 6 ? 1.6 : 1.4,
  });
  tone(300, 0.08, "triangle", 0.1);
}
function updG(dt) {
  P.fl = Math.max(0, (P.fl || 0) - dt * 0.5);
  for (let i = GRS.length - 1; i >= 0; i--) {
    const g = GRS[i],
      p = g.m.position;
    g.t -= dt;
    g.v.y -= 22 * dt;
    const nx = p.x + g.v.x * dt,
      nz = p.z + g.v.z * dt;
    if (blocked(nx, p.z, p.y, 0.15)) g.v.x *= -0.5;
    else p.x = nx;
    if (blocked(p.x, nz, p.y, 0.15)) g.v.z *= -0.5;
    else p.z = nz;
    p.y += g.v.y * dt;
    const gh = ground(p.x, p.z, p.y);
    if (p.y < gh + 0.12) {
      p.y = gh + 0.12;
      g.v.y *= -0.4;
      g.v.x *= 0.7;
      g.v.z *= 0.7;
      if (Math.abs(g.v.y) < 1) g.v.y = 0;
    }
    if (g.t <= 0) {
      boom(g);
      scene.remove(g.m);
      GRS.splice(i, 1);
    }
  }
  for (let i = SMK.length - 1; i >= 0; i--) {
    const q = SMK[i];
    q.t -= dt;
    q.m.material.opacity = Math.min(0.92, q.t / 2);
    if (q.t <= 0) {
      scene.remove(q.m);
      SMK.splice(i, 1);
    }
  }
}
function boom(g) {
  const p = g.m.position,
    k = g.k;
  if (k == 7) {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 14, 10),
      new THREE.MeshBasicMaterial({
        color: 0xb4b4b4,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(p.x, p.y + 1.6, p.z);
    scene.add(m);
    SMK.push({ m, x: p.x, y: p.y + 1.6, z: p.z, r: 3.2, t: 12 });
    fx(p, { x: 0, y: 0.3, z: 0 }, 14, 0xcccccc, 2, 0.5, 1.5, 1);
    snd(0.3, 0.5, 800);
    return;
  }
  const O = { x: p.x, y: p.y + 0.3, z: p.z },
    see = (x, y, z) => {
      const dx = x - O.x,
        dy = y - O.y,
        dz = z - O.z,
        L = Math.hypot(dx, dy, dz) || 0.01;
      return [
        L,
        rworld(O, { x: dx / L, y: dy / L, z: dz / L }, L, true) >= L - 0.05,
      ] as [number, boolean];
    };
  const cp = cam.position,
    [LP, vP] = see(cp.x, cp.y, cp.z);
  if (k == 6) {
    if (LP < 30 && vP) {
      const f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion),
        dd =
          (f.x * (O.x - cp.x) + f.y * (O.y - cp.y) + f.z * (O.z - cp.z)) / LP;
      P.fl = Math.max(P.fl || 0, 4 * (1 - LP / 30) * (dd > 0 ? 1 : 0.3));
    }
    bots.forEach((b) => {
      if (b.dead) return;
      const [L, v] = see(b.x, 1.5, b.z);
      if (L < 30 && v) b.blind = Math.max(b.blind || 0, 1 + 4 * (1 - L / 30));
    });
    fx(p, { x: 0, y: 1, z: 0 }, 20, 0xffffff, 6, 0.1, 0.3);
    snd(0.6, 0.3, 6000, "highpass");
    tone(2500, 0.4, "sine", 0.1);
    return;
  }
  const ow = g.o || P;
  [P, ...bots].forEach((o) => {
    const ip = o === P;
    if (ip ? !P.alive : o.dead) return;
    if (!(hostile(ow, o) || o === ow || S.ff)) return;
    const [L, v] = ip ? [LP, vP] : see(o.x, 1.2, o.z);
    if (L < 7 && v) {
      if (ip) damageP(100 * (1 - L / 7), ow);
      else hurtBot(o, 130 * (1 - L / 7), ow, false);
    }
  });
  fx(p, { x: 0, y: 1, z: 0 }, 40, 0xffa030, 10, 0.15, 0.5);
  fx(p, { x: 0, y: 0.5, z: 0 }, 6, 0x777777, 2, 0.4, 0.9, 1);
  snd(1, 0.7, 600);
  tone(55, 0.5, "sine", 0.6, 25);
}
let mmL = null,
  mmM = null;
function drawMini() {
  const q = $("mini").getContext("2d"),
    T = MAP.S + 4,
    k = 150 / (2 * T);
  if (mmM !== MAP) {
    mmM = MAP;
    mmL = document.createElement("canvas");
    mmL.width = mmL.height = 150;
    const l = mmL.getContext("2d");
    l.fillStyle = "#2a3a22";
    l.fillRect(0, 0, 150, 150);
    l.fillStyle = "#b9a070";
    B.forEach((b) =>
      l.fillRect(
        (b.x0 + T) * k,
        (b.z0 + T) * k,
        (b.x1 - b.x0) * k,
        (b.z1 - b.z0) * k,
      ),
    );
  }
  q.drawImage(mmL, 0, 0);
  if (M.mode == 0)
    [0, 1].forEach((t) => {
      const z = spz(t),
        c = t ? "#4a8cff" : "#e8a33a",
        x0 = (z[0] + T) * k,
        y0 = (z[2] + T) * k,
        w = (z[1] - z[0]) * k,
        h = (z[3] - z[2]) * k;
      q.globalAlpha = t == P.team ? 0.5 : 0.25;
      q.fillStyle = c;
      q.fillRect(x0, y0, w, h);
      q.globalAlpha = 1;
      q.strokeStyle = c;
      q.lineWidth = 1;
      q.strokeRect(x0, y0, w, h);
      q.fillStyle = "#fff";
      q.font = "bold 8px Verdana";
      q.textAlign = "center";
      q.fillText(t ? "SF" : "T", x0 + w / 2, y0 + h / 2 + 3);
    });
  const now = performance.now();
  bots.forEach((b) => {
    const en = hostile(P, b) && !P.spec,
      ago = now - (b.sh || -1e9);
    if (b.dead || (en && ago > 5000)) return;
    q.globalAlpha = en ? Math.min(1, (5000 - ago) / 1200) : 1;
    q.fillStyle = M.mode ? "#ffa030" : b.team ? "#4a8cff" : "#e8a33a";
    q.beginPath();
    q.arc((b.x + T) * k, (b.z + T) * k, 3, 0, 7);
    q.fill();
  });
  q.globalAlpha = 1;
  if (!P.spec) {
    q.save();
    q.translate((P.x + T) * k, (P.z + T) * k);
    q.rotate(-P.yaw);
    q.fillStyle = "#fff";
    q.beginPath();
    q.moveTo(0, -6);
    q.lineTo(4, 4);
    q.lineTo(-4, 4);
    q.fill();
    q.restore();
  }
}
function hudExtra() {
  $("inv").innerHTML = `<b>$${P.money | 0}</b>`;
  $("hint").textContent =
    M.on && !M.over && P.alive && M.shopT > 0
      ? `SHOP OPEN ${Math.ceil(M.shopT)}s \u2013 PRESS B`
      : "";
  $("fb").style.opacity = Math.min(1, P.fl || 0);
  const spo = specOn();
  $("spec").textContent = spo
    ? `SPECTATING ${SP.t ? nm(SP.t) : ""} \u00b7 ${P.spec ? "CLICK next player \u00b7 TAB scoreboard" : "TAB next player"} \u00b7 SPACE view: ${["First person", "Third person", "Free camera"][SP.t ? SP.mode : 2]}${!SP.t || SP.mode == 2 ? " \u00b7 WASD + Q/E fly" : ""}`
    : "";
  $("msg").style.visibility =
    spo && !(M.mode == 0 && (M.rb > 0 || M.re > 0)) ? "hidden" : "visible";
  if (spo) $("cross").style.visibility = "hidden";
  ["hp", "wp", "inv"].forEach(
    (i) => ($(i).style.display = P.spec ? "none" : ""),
  );
  drawMini();
}

function cv(f) {
  const c = document.createElement("canvas");
  c.width = 220;
  c.height = 120;
  const q = c.getContext("2d");
  f(q);
  return c.toDataURL();
}
function mapImg(m) {
  return cv((q) => {
    q.fillStyle = "#17130c";
    q.fillRect(0, 0, 220, 120);
    const sz = 112,
      ox = 54,
      oy = 4,
      k = sz / (2 * m.S),
      X = (x) => ox + (x + m.S) * k,
      Z = (z) => oy + (z + m.S) * k;
    q.fillStyle = "#3d6b2f";
    q.fillRect(ox, oy, sz, sz);
    m.walls.forEach(([x, z, w, d, h]) => {
      const hs = w >= 8 && d >= 8 && w <= 24 && d <= 24 && h >= 3 && h <= 5;
      q.fillStyle = hs ? "#c8a26c" : "#d6b87e";
      q.fillRect(X(x - w / 2), Z(z - d / 2), w * k, d * k);
      if (hs) {
        q.fillStyle = "#a5482f";
        q.fillRect(X(x - w / 2) + 1, Z(z - d / 2) + 1, w * k - 2, d * k - 2);
      }
    });
    q.fillStyle = "#8a5a2b";
    m.crates.forEach(([x, z, w, d]) =>
      q.fillRect(
        X(x - w / 2),
        Z(z - d / 2),
        Math.max(1.5, w * k),
        Math.max(1.5, d * k),
      ),
    );
    q.fillStyle = "#3f6ea8";
    m.doors.forEach(([x, z, w, d]) =>
      q.fillRect(
        X(x - w / 2),
        Z(z - d / 2),
        Math.max(1.5, w * k),
        Math.max(1.5, d * k),
      ),
    );
    q.font = "bold 11px Verdana";
    q.textAlign = "center";
    q.fillStyle = "#fff";
    m.labels.forEach(([t, x, z]) => q.fillText(t, X(x), Z(z) + 4));
    q.strokeStyle = "#5a4a2a";
    q.strokeRect(ox, oy, sz, sz);
  });
}
function fig(q, x, y, c) {
  q.fillStyle = c;
  q.fillRect(x, y, 10, 16);
  q.fillStyle = "#e0b48a";
  q.fillRect(x + 1, y - 8, 8, 8);
  q.fillStyle = "#222";
  q.fillRect(x + 10, y + 4, 8, 3);
}
const modeImg = [
  cv((q) => {
    q.fillStyle = "#17130c";
    q.fillRect(0, 0, 220, 120);
    q.fillStyle = "#e8a33a33";
    q.fillRect(0, 0, 108, 120);
    q.fillStyle = "#4a8cff33";
    q.fillRect(112, 0, 108, 120);
    [
      [20, 30],
      [50, 60],
      [30, 90],
      [75, 40],
      [80, 85],
    ].forEach(([x, y]) => fig(q, x, y, "#e8a33a"));
    [
      [190, 30],
      [160, 60],
      [180, 90],
      [135, 40],
      [130, 85],
    ].forEach(([x, y]) => fig(q, x, y, "#4a8cff"));
    q.fillStyle = "#fff";
    q.textAlign = "center";
    q.font = "bold 24px Impact,Arial";
    q.fillText("VS", 110, 66);
    q.font = "bold 10px Verdana";
    q.fillText("7 ROUNDS", 110, 110);
  }),
  cv((q) => {
    q.fillStyle = "#1c0f0a";
    q.fillRect(0, 0, 220, 120);
    const P8 = [
      [20, 25],
      [90, 15],
      [170, 25],
      [190, 70],
      [150, 100],
      [80, 95],
      [25, 80],
      [60, 55],
    ];
    q.strokeStyle = "#e24b3a88";
    q.lineWidth = 1;
    P8.forEach(([x, y]) => {
      q.beginPath();
      q.moveTo(x + 5, y + 8);
      q.lineTo(110, 60);
      q.stroke();
    });
    P8.forEach(([x, y]) => fig(q, x, y, "#d08a1e"));
    q.strokeStyle = "#e24b3a";
    q.lineWidth = 2;
    q.beginPath();
    q.arc(110, 60, 12, 0, 7);
    q.moveTo(110, 42);
    q.lineTo(110, 78);
    q.moveTo(92, 60);
    q.lineTo(128, 60);
    q.stroke();
    q.fillStyle = "#fff";
    q.textAlign = "center";
    q.font = "bold 10px Verdana";
    q.fillText("FREE-FOR-ALL \u00b7 KILLS HEAL", 110, 114);
  }),
];
function sideImg(c, t) {
  const g = mkBot(t ? 0 : 1);
  g.guns.forEach((w, i) => (w.visible = i == 0));
  holdPose(g, 0);
  g.rotation.y = -1;
  return icon(
    g,
    3.6,
    new THREE.Box3(
      new THREE.Vector3(-0.7, 0, -0.7),
      new THREE.Vector3(0.7, 2.0, 0.7),
    ),
  );
}
function setImg(id, im) {
  document
    .querySelectorAll("#" + id + " .card")
    .forEach((c, i) =>
      c.insertAdjacentHTML("afterbegin", `<img src="${im[i]}">`),
    );
}
setImg("maps", MAPS.map(mapImg));
setImg("modes", modeImg);
setImg("sides", [
  sideImg(0x8a7a4a, 1),
  sideImg(0x2a4a8a, 0),
  cv((q) => {
    q.fillStyle = "#17130c";
    q.fillRect(0, 0, 220, 120);
    q.strokeStyle = "#cfc6ad";
    q.lineWidth = 4;
    q.beginPath();
    q.ellipse(110, 60, 52, 28, 0, 0, 7);
    q.stroke();
    q.fillStyle = "#ffb43a";
    q.beginPath();
    q.arc(110, 60, 18, 0, 7);
    q.fill();
    q.fillStyle = "#000";
    q.beginPath();
    q.arc(110, 60, 8, 0, 7);
    q.fill();
  }),
]);
/* ---------- INPUT ---------- */
addEventListener("keydown", (e) => {
  K[e.code] = true;
  if (!locked) return;
  if (e.code == "Digit1") selMain();
  if (e.code == "Digit2") sel(1);
  if (e.code == "Digit3") sel(2);
  if (e.code == "KeyR") reload();
  if (e.code == "Space" && !e.repeat && specOn()) SP.mode = (SP.mode + 1) % 3;
  if (e.code == "Digit5") selG(5);
  if (e.code == "Digit6") selG(6);
  if (e.code == "Digit7") selG(7);
  if (e.code == "KeyH") useKit();
  if (e.code == "KeyQ") swapLast();
  if (e.code == "KeyG") dropHeld();
  if (e.code == "KeyB" && M.shopT > 0 && M.on && !M.over && P.alive) {
    shopOpen = true;
    document.exitPointerLock();
  }
});
addEventListener("keyup", (e) => (K[e.code] = false));
addEventListener("mousedown", (e) => {
  if (!locked) return;
  aud();
  if (e.button == 0) {
    lmb = true;
    if (specOn()) specNext();
    else if (gsel) throwSel();
    else if (cur != 0) fire();
  }
  if (e.button == 2) rmb = true;
});
addEventListener("mouseup", (e) => {
  if (e.button == 0) lmb = false;
  if (e.button == 2) rmb = false;
});
addEventListener("contextmenu", (e) => e.preventDefault());
addEventListener("wheel", (e) => {
  if (locked) nextW(e.deltaY > 0 ? 1 : -1);
});
addEventListener("mousemove", (e) => {
  if (!locked) return;
  const s = ((0.0022 * S.sens) / 100) * (cam.fov / 75);
  P.yaw -= e.movementX * s;
  P.pitch = Math.max(-1.5, Math.min(1.5, P.pitch - e.movementY * s));
});

let selMap = null,
  selMode = null,
  selSide = null,
  frm = "main";
addEventListener("pointerdown", () => {
  aud();
  startMusic();
});
document.addEventListener("click", (e) => {
  const b = (e.target as any).closest && (e.target as any).closest("#menu button,.card");
  if (b) {
    aud();
    tone(b.classList.contains("card") ? 700 : 520, 0.07, "triangle", 0.15);
  }
});
document.addEventListener("mouseover", (e) => {
  if ((e.target as any).closest && (e.target as any).closest("#menu button,.card"))
    tone(900, 0.025, "sine", 0.04);
});
function show(n) {
  document
    .querySelectorAll<HTMLElement>(".scr")
    .forEach((e) => (e.style.display = e.id == "s-" + n ? "flex" : "none"));
}
function scr(n) {
  $("menu").className = n == "pause" ? "m-pause" : "m-land";
  show(n);
  if (n == "pause") {
    $("p-side").style.display = M.mode || P.spec ? "none" : "";
    $("p-side").textContent =
      "JOIN " + (P.team ? "TERRORISTS" : "SPECIAL FORCES");
  }
  if (n == "shop") renderShop();
  else startMusic();
}
function opn(n) {
  if (n == "start") {
    selMap = selMode = selSide = null;
    document
      .querySelectorAll(".card")
      .forEach((c) => c.classList.remove("sel"));
  }
  frm = $("s-pause").style.display == "flex" ? "pause" : "main";
  scr(n);
}
function toMain() {
  M.on = false;
  M.over = false;
  scr("main");
}
function applySet() {
  setBots(S.nt, S.ns);
  if (S.diff != diff) {
    diff = S.diff;
    bots.forEach(spawnBot);
  }
}
$("m-start").onclick = () => opn("start");
$("m-set").onclick = () => opn("set");
$("m-multi").onclick = () => opn("multi");
document.querySelectorAll<any>(".back").forEach((b) => (b.onclick = () => scr(frm)));
$("b-go").onclick = startMatch;
$("p-res").onclick = () => {
  aud();
  stopMusic();
  applySet();
  rend.domElement.requestPointerLock();
};
$("p-set").onclick = () => opn("set");
$("p-new").onclick = () => opn("start");
$("p-main").onclick = toMain;
$("p-side").onclick = () => {
  changeSide();
  aud();
  stopMusic();
  rend.domElement.requestPointerLock();
};
$("e-again").onclick = () => {
  frm = "main";
  opn("start");
};
$("e-main").onclick = toMain;
document.querySelectorAll<any>(".cards").forEach((g) =>
  g.querySelectorAll(".card").forEach(
    (c) =>
      (c.onclick = () => {
        g.querySelectorAll(".card").forEach((x) => x.classList.remove("sel"));
        c.classList.add("sel");
        if (g.id == "maps") selMap = +c.dataset.v;
        else if (g.id == "sides") selSide = +c.dataset.v;
        else selMode = +c.dataset.v;
      }),
  ),
);
document.querySelectorAll<any>("[data-k]").forEach((el) => {
  const k = el.dataset.k;
  el.oninput = el.onchange = () => {
    const v =
      el.type == "checkbox"
        ? el.checked
        : el.type == "text"
          ? el.value.replace(/[<>&"'`]/g, "").trim() || "You"
          : +el.value;
    S[k] = v;
    const o = $("v-" + k);
    if (o) o.textContent = v;
  };
});
document.querySelectorAll<any>("[data-w]").forEach(
  (el) =>
    (el.onchange = () => {
      S.bw[+el.dataset.w] = el.checked;
      if (!S.bw.some(Boolean)) {
        S.bw[0] = true;
        document.querySelector<HTMLInputElement>('[data-w="0"]').checked = true;
      }
    }),
);
document.addEventListener("pointerlockchange", () => {
  locked = document.pointerLockElement === rend.domElement;
  $("menu").style.display = locked ? "none" : "flex";
  document.body.classList.toggle("paused", !locked);
  if (locked) stopMusic();
  if (!locked) {
    lmb = rmb = false;
    showTab(false);
    if (M.on && !M.over) scr(shopOpen ? "shop" : "pause");
    else startMusic();
  }
});
document.addEventListener("pointerlockerror", () => {
  if (M.on && !M.over) scr("pause");
});

/* ---------- LOOP ---------- */
let last = performance.now();
setBots(2, 6);
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (locked) {
    if (P.alive) {
      const w = WS[cur];
      aim += ((rmb ? 1 : 0) - aim) * Math.min(1, dt * 12);
      const f = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0),
        r = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0),
        n = H(f, r) || 1;
      let sp = cur == 2 ? 7 : cur == 0 ? 5.4 : cur == 3 ? 5 : cur == 4 ? 5.6 : 6;
      P.ch =
        (P.ch || 0) +
        ((K.ShiftLeft || K.ShiftRight ? 1 : 0) - (P.ch || 0)) *
          Math.min(1, dt * 12);
      sp *= (1 - aim * 0.45) * (1 - P.ch * 0.5);
      const s = Math.sin(P.yaw),
        c = Math.cos(P.yaw);
      mv(
        P,
        ((-s * f + c * r) / n) * sp * dt,
        ((-c * f - s * r) / n) * sp * dt,
        0.4,
      );
      mvA +=
        (((f || r) && P.y <= ground(P.x, P.z, P.y) + 0.02 ? 1 : 0) - mvA) *
        Math.min(1, dt * 10);
      bobT += dt * sp * 2.2 * mvA;
      stepA += dt * sp * mvA;
      if (stepA > 2.2) {
        stepA = 0;
        snd(0.08 * (1 - P.ch * 0.6), 0.07, 300 + R() * 200);
      }
      const gh = ground(P.x, P.z, P.y);
      P.vy -= 25 * dt;
      P.y += P.vy * dt;
      if (P.y <= gh) {
        if (P.vy < -6) snd(0.2, 0.1, 250);
        P.y = gh;
        P.vy = 0;
        if (K.Space) {
          P.vy = 8.5;
          tone(250, 0.1, "sine", 0.08, 450);
        }
      }
      spin = cur == 0 && lmb && !rl ? 1 : Math.max(0, spin - dt * 1.5);
      cd -= dt;
      if (rl > 0) {
        rl -= dt;
        if (rl <= 0) {
          rl = 0;
          const k = Math.min(w.mag - w.ammo, w.res);
          w.ammo += k;
          w.res -= k;
        }
      }
      if (cur == 0 && lmb && spin >= 1 && !gsel) fire();
      if (cur != 2 && w.ammo <= 0 && w.res > 0 && !rl) reload();
    } else {
      P.dd = (P.dd || 0) + dt;
      P.rt -= dt;
      if (P.rt <= 0 && (M.mode || P.swap)) respawn();
    }
    if (!(M.mode == 0 && M.rb > 0)) bots.forEach((b) => updBot(b, dt));
    tick(dt);
    updG(dt);
    updLoot(dt);
  }
  const tf = cur == 0 ? 55 : cur == 1 ? 58 : cur == 3 ? 12 : cur == 4 ? 62 : 70;
  cam.fov += ((aim > 0.01 ? tf : 75) - cam.fov) * Math.min(1, dt * 12);
  cam.updateProjectionMatrix();
  cam.position.set(
    P.x,
    P.y +
      (P.alive
        ? EYE - 0.5 * (P.ch || 0) + Math.abs(Math.sin(bobT * 0.5)) * 0.04 * mvA
        : EYE - 1.3 * bnc((P.dd || 0) * 1.8)),
    P.z,
  );
  cam.rotation.set(
    P.pitch + (P.alive ? 0 : 0.45 * Math.min(1, (P.dd || 0) * 2)),
    P.yaw + (P.alive ? 0 : 0.3 * Math.min(1, (P.dd || 0) * 2)),
    P.alive
      ? Math.sin(bobT * 0.5) * 0.012 * mvA
      : 1.1 * Math.min(1, (P.dd || 0) * 2),
  );
  specCam(dt);
  recoil = Math.max(0, recoil - dt * 0.4);
  swing = Math.max(0, swing - dt * 4);
  pump = Math.max(0, pump - dt / SG.cd);
  // pump action: after the shot the forend slides back and forward again
  const pk = Math.min(1, Math.max(0, ((1 - pump) - 0.25) / 0.6));
  vm[4].w.slide.position.z = pump > 0 ? Math.sin(pk * Math.PI) * 0.12 : 0;
  fl = Math.max(0, fl - dt);
  const rp = rl > 0 && WS[cur].rl ? 1 - rl / WS[cur].rl : 0,
    rs = Math.sin(rp * Math.PI),
    bb = (1 - aim * 0.7) * mvA;
  const e = rp < 0.2 ? rp / 0.2 : rp > 0.8 ? (1 - rp) / 0.2 : 1,
    pull =
      rp > 0.75 && rp < 0.92
        ? 0.12 * Math.sin(((rp - 0.75) / 0.17) * Math.PI)
        : 0,
    sw = Math.sin(bobT * 0.5);
  vr.position.set(
    -aim * 0.24 + Math.cos(bobT * 0.5) * 0.012 * bb - e * 0.1,
    aim * 0.05 - Math.abs(sw) * 0.03 * bb - e * 0.12,
    recoil * 2 + pull,
  );
  vr.rotation.set(
    -e * 0.7 + recoil * 2.5 + Math.abs(sw) * 0.02 * bb,
    e * 0.35 + Math.cos(bobT * 0.5) * 0.03 * bb,
    e * 0.5 + sw * 0.03 * bb,
  );
  fpReload(rp);
  mf.visible = fl > 0;
  mf.scale.setScalar(1 + R() * 1.5);
  mf.rotation.z = R() * 6;
  mf.position.set(0.26, -0.24, MZ[cur]);
  fll.intensity = fl > 0 ? 3 : 0;
  const sc = cur == 3 && aim > 0.6;
  $("scope").style.display = sc ? "block" : "none";
  vr.visible = !sc && P.alive;
  vm.forEach((v, j) => (v.visible = j == cur && !gsel));
  for (const k in GM) GM[k].visible = gsel == +k;
  $("cross").style.visibility = sc ? "hidden" : "visible";
  barrels.rotation.z += spin * dt * 30;
  vm[2].rotation.x = 0.3 - swing * 1.3;
  vm[2].rotation.y = -0.4 + swing * 0.6;
  hitT -= dt;
  if (hitT <= 0) $("cross").classList.remove("hit");
  for (let i = TR.length - 1; i >= 0; i--) {
    const q = TR[i];
    q.t += dt * 260;
    if (q.t >= q.d) {
      scene.remove(q.l);
      TR.splice(i, 1);
    } else q.l.position.lerpVectors(q.a, q.b, q.t / q.d);
  }
  for (let i = PT.length - 1; i >= 0; i--) {
    const q = PT[i];
    q.t -= dt;
    if (q.t <= 0) {
      scene.remove(q.m);
      PT.splice(i, 1);
      continue;
    }
    q.m.position.addScaledVector(q.v, dt);
    q.v.y -= q.g * dt;
    const k = q.t / q.l;
    q.m.scale.setScalar(q.s * (q.g ? k : 2 - k));
  }
  const fo = +$("flash").style.opacity || 0;
  $("flash").style.opacity = Math.max(0, fo - dt * 1.5);
  const w = WS[cur];
  $("hp").textContent = "\u2764 " + Math.ceil(P.hp);
  $("hp").style.color = P.hp < 30 ? "#e24b3a" : "";
  $("wp").innerHTML = gsel
    ? `<small>CLICK TO THROW</small>${gr[gsel]}`
    : `<small>${rl > 0 ? "RELOADING" : spin > 0 && spin < 1 ? "SPINNING UP" : "\u00a0"}</small>${cur == 2 ? "\u221E" : w.ammo + " / " + w.res}`;
  hudRender();
  hudExtra();
  rend.render(scene, cam);
}
requestAnimationFrame(loop);

// The engine owns the renderer, the audio context, global listeners and the
// animation loop, so during development a change here reloads the page
// instead of hot-swapping (which would start a second game on top of the first).
if (import.meta.hot) import.meta.hot.accept(() => location.reload());
