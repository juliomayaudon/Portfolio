import { FACE } from '../data/portrait.js';

// Entry screen: Julio's portrait in dots. The same dots become a schedule, the layers of an app or a funnel.
export function selector(app, open) {
  let seen = false;
  try {
    seen = !!sessionStorage.getItem('pf-seen');
    sessionStorage.setItem('pf-seen', '1');
  } catch {}
  const cv = app.querySelector('.stage canvas');
  if (!cv) return;
  const c = cv.getContext('2d'),
    box = cv.parentNode,
    list = app.querySelector('.opts'),
    opts = [...app.querySelectorAll('.opt')],
    still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // Dots of the portrait, in random order so every change looks like one cloud rearranging itself.
  // Backdrop: faint dots joined to the top edge. The faint ones inside the face or the hair belong to Julio.
  const bg = new Uint8Array(FACE.d.length),
    st = [];
  for (let x = 0; x < FACE.w; x++) st.push(x);
  while (st.length) {
    const i = st.pop();
    if (i < 0 || i >= bg.length || bg[i] || FACE.d[i] !== '1') continue;
    bg[i] = 1;
    const x = i % FACE.w;
    st.push(i - FACE.w, i + FACE.w);
    if (x) st.push(i - 1);
    if (x < FACE.w - 1) st.push(i + 1);
  }
  const F = [],
    B = [];
  for (let i = 0; i < FACE.d.length; i++) {
    const q = parseInt(FACE.d[i], 16),
      x = i % FACE.w,
      y = (i / FACE.w) | 0;
    if (q > 1) F.push([x / FACE.w - 0.5, y / FACE.w - 0.625, q / 15]);
    else if (q)
      B.push([
        x / FACE.w - 0.5,
        y / FACE.w - 0.625,
        Math.max(0, Math.min(1, x / 12, (FACE.w - 1 - x) / 12, y / 10, (FACE.h - 1 - y) / 22)),
        bg[i],
      ]);
  }
  let sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = F.length - 1; i > 0; i--) {
    const j = (rnd() * (i + 1)) | 0;
    [F[i], F[j]] = [F[j], F[i]];
  }
  const N = F.length,
    px = new Float32Array(N),
    py = new Float32Array(N),
    pr = new Float32Array(N),
    pc = new Uint8Array(N),
    sp = new Float32Array(N),
    u = new Float32Array(N),
    v = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    sp[i] = 0.07 + rnd() * 0.09;
    u[i] = rnd();
    v[i] = rnd();
  }
  const spread = (cells) => {
    for (let i = cells.length - 1; i > 0; i--) {
      const j = (rnd() * (i + 1)) | 0;
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    return Array.from(
      { length: N },
      (_, i) => cells[i] || [...cells[i % cells.length].slice(0, 2), 0, ...cells[i % cells.length].slice(3)],
    );
  };
  // 1. Schedule: bars fill as today's line moves.
  const g = 0.0125,
    plan = [];
  [
    [0, 0.34],
    [0.13, 0.33],
    [0.3, 0.3],
    [0.3, 0.46],
    [0.55, 0.3],
    [0.72, 0.18],
  ].forEach(([x, w], n) => {
    const y = -0.43 + n * 0.165;
    for (let a = 0; a < w; a += g) for (let b = 0; b < 6; b++) plan.push([x + a - 0.5, y + b * g, 1, 0]);
    const mx = x + w - 0.5 + 0.045;
    for (let a = -3; a <= 3; a++)
      for (let b = -3; b <= 3; b++)
        if (Math.abs(a) + Math.abs(b) < 4) plan.push([mx + a * g * 0.8, y + 0.031 + b * g * 0.8, 0.9, 1]);
  });
  for (let n = 0; n <= 8; n++) for (let y = -0.52; y < 0.52; y += 0.026) plan.push([n / 8 - 0.5, y, 0.22, 3]);
  for (let y = -0.56; y < 0.56; y += 0.0085) plan.push([0, y, 0.8, 2]);
  // 2. App in layers: data, services and interface.
  const m = 0.045,
    app3 = [];
  for (let a = -1; a <= 1.001; a += m)
    for (let b = -1; b <= 1.001; b += m) {
      const q = Math.hypot(a, b);
      if (q < 1 && (q > 0.9 || (q < 0.72 && q > 0.62) || (q < 0.42 && q > 0.32) || q < 0.1))
        app3.push([a, b, 0.95, -1]);
      else if (q < 1) app3.push([a, b, 0.28, -1]);
      const e = Math.max(Math.abs(a), Math.abs(b)),
        n1 = Math.abs(((a + 1.1) % 0.7) - 0.35),
        n2 = Math.abs(((b + 1.1) % 0.7) - 0.35);
      app3.push([a, b, n1 < 0.17 && n2 < 0.17 ? 0.95 : n1 < 0.03 || n2 < 0.03 ? 0.5 : 0.12, 0]);
      const ui =
        b < -0.78 ||
        (a < -0.55 && b > -0.66) ||
        (a > -0.42 && b > -0.66 && b < -0.05 && (a < 0.22 || a > 0.36)) ||
        (a > -0.42 &&
          b > 0.1 &&
          (a + 0.42) % 0.24 < 0.14 &&
          b > 0.9 - (0.25 + 0.5 * Math.abs(Math.sin(Math.floor((a + 0.42) / 0.24) * 2.1 + 0.8))));
      app3.push([a, b, ui ? 1 : e > 0.95 ? 0.45 : 0.0, 1]);
    }
  for (let i = 0; i < 150; i++) app3.push([[-0.75, -0.05, 0.65][i % 3], [-0.75, -0.05, 0.65][((i / 3) | 0) % 3], 1, 2]);
  const S1 = spread(plan),
    S2 = spread(app3);
  let w,
    h,
    k,
    dpr,
    act = -1,
    t = 0,
    last = 0,
    back = 1,
    leave = 0,
    back0,
    mouse = null,
    mx = 0,
    my = 0,
    pull = 0,
    cx,
    cy,
    W,
    H;
  const size = () => {
    const b = box.getBoundingClientRect();
    if (!b.width) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    w = b.width;
    h = b.height;
    cv.width = w * dpr;
    cv.height = h * dpr;
    W = w;
    H = h;
    cx = w / 2;
    cy = h / 2;
    k = Math.min(w * 1.02, h / 1.25);
    back0 = document.createElement('canvas');
    back0.width = cv.width;
    back0.height = cv.height;
    const x = back0.getContext('2d');
    x.scale(dpr, dpr);
    x.fillStyle = '#fff';
    B.forEach((d) => {
      x.globalAlpha = d[2] * 0.3;
      const q = k * 0.0016 + 0.25;
      x.fillRect(w / 2 + d[0] * k - q, h / 2 + d[1] * k - q, q * 2, q * 2);
    });
  };
  // Target of dot i: x, y, radius (shares of the portrait's width) and colour (0 white, 1 blue, 2 grey).
  const o = [0, 0, 0, 0];
  const aim = (i) => {
    if (act < 0) {
      const f = F[i];
      o[0] = f[0];
      o[1] = f[1];
      o[2] = 0.0007 + f[2] * 0.00355;
      o[3] = 0;
      return;
    }
    if (act === 0) {
      const d = S1[i],
        now = ((t * 0.13) % 1.25) - 0.6;
      let x = d[0];
      o[1] = d[1];
      o[3] = 0;
      if (d[3] === 2) {
        x = Math.max(-0.5, Math.min(0.5, now));
        o[2] = 0.0034;
        o[3] = 1;
      } else if (d[3] === 3) {
        o[2] = 0.0014;
        o[3] = 2;
      } else {
        const done = x < now;
        o[2] = d[2] ? (done ? 0.0052 : 0.0021) : 0;
        o[3] = d[3] === 1 && done ? 1 : done ? 0 : 2;
      }
      o[0] = x;
      return;
    }
    if (act === 1) {
      const d = S2[i],
        a = t * 0.28 + 0.6,
        ca = Math.cos(a),
        sa = Math.sin(a),
        X = d[0] * ca - d[1] * sa,
        Z = d[0] * sa + d[1] * ca;
      let y = d[3],
        r = d[2],
        col = 0;
      if (y === 2) {
        const q = (t * 0.35 + u[i]) % 1;
        y = q * 2 - 1;
        r = 0.9 * Math.sin(q * Math.PI) + 0.1;
        col = 1;
      } else {
        col = y === 1 ? (d[2] === 1 && d[1] < -0.78 ? 1 : 0) : r < 0.5 ? 2 : 0;
        y += Math.sin(t * 1.1 + y * 1.4) * 0.05;
      }
      const z = 1 / (1 - 0.16 * Z);
      o[0] = X * 0.34 * z;
      o[1] = (Z * 0.17 - y * 0.35) * z;
      o[2] = d[2] ? (0.0009 + r * 0.0032) * z : 0;
      o[3] = col;
      return;
    }
    // 3. Funnel: many contacts enter at the top, clients come out at the bottom.
    const q = (v[i] + t * (0.035 + 0.035 * u[i])) % 1,
      neck = 0.8,
      ring = i % 5 === 0;
    let y, R;
    if (ring) {
      const n = ((i / 5) | 0) % 4;
      y = [-0.5, -0.24, -0.0, 0.2][n];
      R = 0.055 + 0.44 * Math.pow((0.24 - y) / 0.76, 1.35);
    } else if (q < neck) {
      y = -0.52 + (q / neck) * 0.76;
      R = (0.055 + 0.44 * Math.pow((0.24 - y) / 0.76, 1.35)) * (0.9 + 0.1 * u[i]);
    } else {
      const e = (q - neck) / (1 - neck);
      y = 0.24 + e * 0.3;
      R = 0.05 + 0.0 * e;
    }
    const a = u[i] * 6.283 + t * (ring ? 0.25 : 0.35 + 0.9 * Math.max(0, y + 0.5)),
      Z = Math.sin(a);
    o[0] = Math.cos(a) * R;
    o[1] = y + Z * R * 0.24;
    const dp = 0.72 + 0.28 * Z;
    o[2] = (ring ? 0.0026 : 0.0014 + 0.0024 * (y + 0.52)) * dp * (q > 0.97 && !ring ? 0 : 1);
    o[3] = !ring && y > 0.2 ? 1 : Z < -0.2 ? 2 : 0;
  };
  const col = ['#f5f5f4', '#3987e5', '#6f7076'];
  const paint = (snap) => {
    const dt = snap ? 1 : 0,
      f = snap ? 0 : Math.min(3, (performance.now() - last) / 16.7);
    last = performance.now();
    t += f / 60;
    back += ((act < 0 && !leave ? 1 : 0) - back) * (snap ? 1 : 0.08 * f);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    if (back > 0.01 && pull < 0.01) {
      c.globalAlpha = back;
      c.drawImage(back0, (cx - w / 2) * dpr, (cy - h / 2) * dpr);
    }
    pull += ((mouse ? 1 : 0) - pull) * (snap ? 1 : Math.min(1, 0.09 * f));
    if (mouse) {
      const e = pull < 0.05 ? 1 : Math.min(1, 0.2 * f);
      mx += (mouse[0] - mx) * e;
      my += (mouse[1] - my) * e;
    }
    ripple();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const P2 = [new Path2D(), new Path2D(), new Path2D()];
    if (leave) {
      leave += f;
      if (leave > 52) {
        cv.remove();
        return;
      }
    }
    // Leaving: fly through the dots, over the whole window and on into the next page.
    const z = leave ? 1 + Math.pow(leave / 17, 2.3) * 1.6 : 1,
      zr = Math.pow(z, 0.72),
      go = leave ? Math.min(1, leave / 34) : 0,
      X0 = cx + (W / 2 - cx) * go,
      Y0 = cy + (H / 2 - cy) * go;
    c.globalAlpha = leave ? Math.min(1, Math.max(0, (52 - leave) / 30)) : 1;
    for (let i = 0; i < N; i++) {
      aim(i);
      let X = o[0],
        Y = o[1];
      const e = dt || 1 - Math.pow(1 - (act === 0 && S1[i][3] === 2 ? 0.12 : sp[i]), f);
      px[i] += (X - px[i]) * e;
      py[i] += (Y - py[i]) * e;
      pr[i] += (o[2] - pr[i]) * e;
      pc[i] = o[3];
      const R = pr[i] * k * zr;
      if (R < 0.12) continue;
      const x = X0 + px[i] * k * z,
        y = Y0 + py[i] * k * z;
      if (leave && (x < -R || y < -R || x > W + R || y > H + R)) continue;
      const p = P2[pc[i]];
      if (R < 0.9) p.rect(x - R, y - R, R * 2, R * 2);
      else {
        p.moveTo(x + R, y);
        p.arc(x, y, R, 0, 6.2832);
      }
    }
    P2.forEach((p, i) => {
      c.fillStyle = col[i];
      c.fill(p);
    });
  };
  // The mouse opens a gap in the backdrop only. Dots pushed towards Julio go behind the portrait, which never moves.
  const ripple = () => {
    if (back <= 0.01 || pull < 0.01) return;
    const A = Array.from({ length: 21 }, () => new Path2D()),
      q0 = k * 0.0016 + 0.25,
      R = 0.034;
    for (const d of B) {
      let x = d[0],
        y = d[1],
        al = d[2] * 0.3,
        q = q0;
      const a = x - mx,
        b = y - my,
        s = a * a + b * b;
      if (d[3] && s < R) {
        const e = (1 - s / R) ** 2 * pull,
          l = Math.sqrt(s) + 0.03;
        x += (a / l) * e * 0.06;
        y += (b / l) * e * 0.06;
        al += d[2] * e * 0.6;
        q += e * k * 0.0013;
        if (!bg[Math.floor((y + 0.625) * FACE.w + 0.5) * FACE.w + Math.floor((x + 0.5) * FACE.w + 0.5)]) continue;
      }
      const g = Math.min(20, Math.round(al * 20));
      if (g) A[g].rect(w / 2 + x * k - q, h / 2 + y * k - q, q * 2, q * 2);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#fff';
    A.forEach((p, i) => {
      if (i) {
        c.globalAlpha = (back * i) / 20;
        c.fill(p);
      }
    });
    c.globalAlpha = 1;
  };
  const loop = () => {
    if (!cv.isConnected) return;
    paint();
    requestAnimationFrame(loop);
  };
  size();
  // First visit: the dots fly in. Later: the portrait is already there.
  for (let i = 0; i < N; i++) {
    if (seen || still) {
      aim(i);
      px[i] = o[0];
      py[i] = o[1];
      pr[i] = o[2];
    } else {
      const a = u[i] * 6.283,
        q = 0.5 + v[i] * 0.9;
      px[i] = Math.cos(a) * q;
      py[i] = Math.sin(a) * q;
      pr[i] = 0.001;
    }
  }
  if (!seen && !still) back = 0;
  const show = (i) => {
    act = i;
    list.classList.toggle('has', i >= 0);
    opts.forEach((a, n) => a.classList.toggle('on', n === i));
    if (still) {
      t = 4;
      paint(true);
    }
  };
  // One pass through the three options, then it rests on the portrait. Any interaction takes over.
  let timers = [],
    home;
  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
    clearTimeout(home);
  };
  if (!still)
    timers = [
      [2600, 0],
      [5800, 1],
      [9000, 2],
      [12600, -1],
    ].map(([ms, i]) => setTimeout(() => cv.isConnected && show(i), ms));
  opts.forEach((a, i) => {
    const on = () => {
        stop();
        show(i);
      },
      off = () => {
        clearTimeout(home);
        home = setTimeout(() => show(-1), 500);
      };
    a.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') on();
    };
    a.onpointerleave = (e) => {
      if (e.pointerType === 'mouse' && !leave) off();
    };
    a.onfocus = () => {
      if (a.matches(':focus-visible')) on();
    };
    a.onblur = () => {
      if (!leave) off();
    };
    a.onclick = (e) => {
      if (still || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (leave) return;
      stop();
      show(i);
      const q = cv.getBoundingClientRect();
      leave = 0.01;
      mouse = null;
      W = innerWidth;
      H = innerHeight;
      cx = q.left + w / 2;
      cy = q.top + h / 2;
      cv.className = 'fly';
      document.body.append(cv);
      cv.width = W * dpr;
      cv.height = H * dpr;
      last = performance.now();
      paint();
      app.querySelector('.sel').classList.add('go');
      open(a.href, 400);
    };
  });
  if (!still) {
    box.onpointermove = (e) => {
      if (e.pointerType !== 'mouse' || leave) return;
      if (!mouse) {
        stop();
        show(-1);
      }
      const b = cv.getBoundingClientRect();
      mouse = [(e.clientX - b.left - w / 2) / k, (e.clientY - b.top - h / 2) / k];
    };
    box.onpointerleave = () => (mouse = null);
  }
  new ResizeObserver(() => {
    if (!cv.isConnected || leave) return;
    size();
    if (still) paint(true);
  }).observe(box);
  last = performance.now();
  if (still) paint(true);
  else loop();
}
