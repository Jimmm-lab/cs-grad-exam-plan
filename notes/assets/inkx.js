/* 手寫板的附加功能，給 ink.js 用：
 * - fitShape、shapePoints：筆停住時認出畫的是直線、圓、橢圓、三角形、矩形還是多邊形，換成標準的圖形
 * - scribble、inHull：認出「在字上畫圈圈、來回亂畫」（畫圈塗掉），和它蓋住的範圍
 * - mdToHtml：把 .md 筆記轉成 HTML（標題、清單、表格、程式碼、引用、數學式、直接貼的 <svg> 圖）；原文裡其他的 HTML
 *   除了 <br>、幾個不帶屬性的格式標籤（上下標、粗體…）和字元寫法（&nbsp; 這種），一律當成文字顯示
 * - renderCard：把 .md 排版成一張卡片圖（數學式用網頁上的 MathJax 排），手寫板把它畫在紙上
 * - prepImage：插入的圖片縮到最長邊 1600 px、壓成 JPEG 或 PNG，再用內容算出 id（同一張圖只存一份）
 */
window.CGEP_INKX = (function () {
  "use strict";
  var hyp = Math.hypot;
  var DEG = Math.PI / 180;

  /* ====================== 圖形辨識 ====================== */
  function distSeg(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = 0;
    if (L > 0) t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L));
    return hyp(ax + t * dx - px, ay + t * dy - py);
  }
  // 沿著路徑等距取 N 個點（closed：最後一點接回第一點也算一段）
  function resample(xs, ys, N, closed) {
    var n = xs.length, m = closed ? n : n - 1, segs = [], L = 0, i;
    for (i = 0; i < m; i++) { var j = (i + 1) % n, d = hyp(xs[j] - xs[i], ys[j] - ys[i]); segs.push(d); L += d; }
    var rx = [], ry = [], k = 0, acc = 0;
    for (var q = 0; q < N; q++) {
      var target = q * L / N;
      while (k < m - 1 && acc + segs[k] < target) { acc += segs[k]; k++; }
      var f = segs[k] > 0 ? Math.max(0, Math.min(1, (target - acc) / segs[k])) : 0, k2 = (k + 1) % n;
      rx.push(xs[k] + (xs[k2] - xs[k]) * f); ry.push(ys[k] + (ys[k2] - ys[k]) * f);
    }
    return { x: rx, y: ry, L: L };
  }
  function mean(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; }
  // 橢圓：主軸方向用共變異數算，長短半軸用兩個方向上的範圍；誤差是每一點「離橢圓多遠」的相對值
  function fitEllipse(R) {
    var n = R.x.length, cx = mean(R.x), cy = mean(R.y), sxx = 0, syy = 0, sxy = 0, i;
    for (i = 0; i < n; i++) { var dx = R.x[i] - cx, dy = R.y[i] - cy; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
    var th = 0.5 * Math.atan2(2 * sxy, sxx - syy), c = Math.cos(th), s = Math.sin(th);
    var us = [], vs = [];
    for (i = 0; i < n; i++) { var ex = R.x[i] - cx, ey = R.y[i] - cy; us.push(ex * c + ey * s); vs.push(-ex * s + ey * c); }
    var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs);
    var a = (u1 - u0) / 2, b = (v1 - v0) / 2, cu = (u1 + u0) / 2, cv = (v1 + v0) / 2;
    if (a < 1e-6 || b < 1e-6) return { err: Infinity };
    var err = 0;
    for (i = 0; i < n; i++) { var uu = (us[i] - cu) / a, vv = (vs[i] - cv) / b; err += Math.abs(Math.sqrt(uu * uu + vv * vv) - 1); }
    return { cx: cx + cu * c - cv * s, cy: cy + cu * s + cv * c, a: a, b: b, rot: th, err: err / n };
  }
  // Douglas–Peucker：只留下離「頭尾連線」夠遠的轉折點
  function rdpChain(R, chain, eps, keep) {
    var a = chain[0], b = chain[chain.length - 1], best = -1, bi = -1;
    for (var t = 1; t < chain.length - 1; t++) {
      var d = distSeg(R.x[chain[t]], R.y[chain[t]], R.x[a], R.y[a], R.x[b], R.y[b]);
      if (d > best) { best = d; bi = t; }
    }
    if (best > eps) { rdpChain(R, chain.slice(0, bi + 1), eps, keep); keep.push(chain[bi]); rdpChain(R, chain.slice(bi), eps, keep); }
  }
  function turn(A, B, C) {
    var ux = B[0] - A[0], uy = B[1] - A[1], vx = C[0] - B[0], vy = C[1] - B[1];
    return Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  }
  function fitLine(R, idx) {
    var xs = idx.map(function (j) { return R.x[j]; }), ys = idx.map(function (j) { return R.y[j]; });
    var cx = mean(xs), cy = mean(ys), sxx = 0, syy = 0, sxy = 0;
    for (var i = 0; i < xs.length; i++) { var dx = xs[i] - cx, dy = ys[i] - cy; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
    var th = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    return { x: cx, y: cy, dx: Math.cos(th), dy: Math.sin(th) };
  }
  function intersect(A, B) {
    var den = A.dx * B.dy - A.dy * B.dx;
    if (Math.abs(den) < 0.05) return null;            // 幾乎平行
    var t = ((B.x - A.x) * B.dy - (B.y - A.y) * B.dx) / den;
    return [A.x + t * A.dx, A.y + t * A.dy];
  }
  // 多邊形：在封閉的路徑上找轉角，每條邊各自擬合成直線，相鄰兩條的交點就是新的頂點
  function fitPolygon(R, cx, cy) {
    var n = R.x.length, i, i0 = 0, i1 = 0, d0 = -1, d1 = -1;
    for (i = 0; i < n; i++) { var d = hyp(R.x[i] - cx, R.y[i] - cy); if (d > d0) { d0 = d; i0 = i; } }
    for (i = 0; i < n; i++) { var dd = hyp(R.x[i] - R.x[i0], R.y[i] - R.y[i0]); if (dd > d1) { d1 = dd; i1 = i; } }
    var c1 = [], c2 = [];
    for (i = i0; ; i = (i + 1) % n) { c1.push(i); if (i === i1) break; }
    for (i = i1; ; i = (i + 1) % n) { c2.push(i); if (i === i0) break; }
    var keep = [i0];
    rdpChain(R, c1, 0.04 * R.L, keep); keep.push(i1); rdpChain(R, c2, 0.04 * R.L, keep);
    var V = keep.map(function (j) { return [R.x[j], R.y[j], j]; });
    // 轉不到 28° 的不算轉角；離前一個轉角太近的也拿掉
    for (var again = true; again && V.length > 3;) {
      again = false;
      for (i = 0; i < V.length; i++) {
        var A = V[(i + V.length - 1) % V.length], B = V[i], C = V[(i + 1) % V.length];
        if (Math.abs(turn(A, B, C)) < 28 * DEG || hyp(B[0] - A[0], B[1] - A[1]) < 0.06 * R.L) { V.splice(i, 1); again = true; break; }
      }
    }
    var nv = V.length;
    if (nv < 3 || nv > 6) return { n: nv, err: Infinity };
    var lines = [];
    for (i = 0; i < nv; i++) {
      var s0 = V[i][2], s1 = V[(i + 1) % nv][2], idx = [];
      for (var j = s0; j !== s1; j = (j + 1) % n) idx.push(j);
      idx.push(s1);
      var cut = Math.floor(idx.length * 0.15), mid = idx.slice(cut, idx.length - cut);
      lines.push(fitLine(R, mid.length >= 2 ? mid : idx));
    }
    var P = [];
    for (i = 0; i < nv; i++) {
      var X = intersect(lines[(i + nv - 1) % nv], lines[i]);
      if (!X || hyp(X[0] - V[i][0], X[1] - V[i][1]) > 0.15 * R.L) X = [V[i][0], V[i][1]];
      P.push(X);
    }
    var err = 0, rad = 0;
    for (i = 0; i < n; i++) {
      var best = Infinity;
      for (var e = 0; e < nv; e++) { var Q = P[e], Q2 = P[(e + 1) % nv]; best = Math.min(best, distSeg(R.x[i], R.y[i], Q[0], Q[1], Q2[0], Q2[1])); }
      err += best; rad += hyp(R.x[i] - cx, R.y[i] - cy);
    }
    return { n: nv, pts: P, err: rad > 0 ? err / rad : Infinity };
  }
  function cornerAngle(P, i) {
    var n = P.length, A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n];
    var ux = A[0] - B[0], uy = A[1] - B[1], vx = C[0] - B[0], vy = C[1] - B[1];
    return Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / (hyp(ux, uy) * hyp(vx, vy) || 1))));
  }
  function rotate(P, cx, cy, a) {
    var c = Math.cos(a), s = Math.sin(a);
    return P.map(function (q) { var x = q[0] - cx, y = q[1] - cy; return [cx + x * c - y * s, cy + x * s + y * c]; });
  }
  // 四個角都接近直角就是矩形（邊長差不多就是正方形）；其他多邊形把接近水平、垂直的邊拉正
  function regularize(poly) {
    var P = poly.pts, n = P.length, i;
    if (n === 4) {
      var right = true;
      for (i = 0; i < 4; i++) if (Math.abs(cornerAngle(P, i) - 90 * DEG) > 16 * DEG) right = false;
      if (right) {
        var bestL = -1, ang = 0;
        for (i = 0; i < 4; i++) {
          var Q = P[(i + 1) % 4], L = hyp(Q[0] - P[i][0], Q[1] - P[i][1]);
          if (L > bestL) { bestL = L; ang = Math.atan2(Q[1] - P[i][1], Q[0] - P[i][0]); }
        }
        ang = ang - Math.round(ang / (Math.PI / 2)) * (Math.PI / 2);   // 化成 -45°～45°
        if (Math.abs(ang) < 8 * DEG) ang = 0;
        var cx = mean(P.map(function (q) { return q[0]; })), cy = mean(P.map(function (q) { return q[1]; }));
        var U = rotate(P, cx, cy, -ang);
        var x0 = Math.min.apply(null, U.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, U.map(function (q) { return q[0]; }));
        var y0 = Math.min.apply(null, U.map(function (q) { return q[1]; })), y1 = Math.max.apply(null, U.map(function (q) { return q[1]; }));
        var w = x1 - x0, h = y1 - y0, sq = Math.abs(w - h) <= 0.1 * Math.max(w, h);
        if (sq) { var m = (w + h) / 2, mx = (x0 + x1) / 2, my = (y0 + y1) / 2; x0 = mx - m / 2; x1 = mx + m / 2; y0 = my - m / 2; y1 = my + m / 2; }
        return { kind: "poly", name: sq ? "square" : "rectangle", pts: rotate([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], cx, cy, ang) };
      }
    }
    P = P.map(function (q) { return q.slice(); });
    for (i = 0; i < n; i++) {
      var A = P[i], B = P[(i + 1) % n], a = Math.atan2(B[1] - A[1], B[0] - A[0]) / DEG, r = ((a % 180) + 180) % 180;
      if (r < 5 || r > 175) { var yy = (A[1] + B[1]) / 2; A[1] = B[1] = yy; }
      else if (Math.abs(r - 90) < 5) { var xx = (A[0] + B[0]) / 2; A[0] = B[0] = xx; }
    }
    return { kind: "poly", name: n === 3 ? "triangle" : n === 4 ? "quad" : n === 5 ? "pentagon" : "hexagon", pts: P };
  }

  /* fitShape(p, m, k)：p 是筆畫的點 [x, y, 壓力, ...]，只看前 m 個點；k 是紙上 1 單位在螢幕上幾個像素。
   * 回傳 null（不是圖形）、{ kind: "line" }、{ kind: "ellipse", name: "circle"|"ellipse", cx, cy, a, b, rot }
   * 或 { kind: "poly", name, pts: [[x, y], ...] } */
  function fitShape(p, m, k) {
    var xs = [], ys = [], i;
    for (i = 0; i < m; i++) { xs.push(p[3 * i]); ys.push(p[3 * i + 1]); }
    var n = xs.length;
    if (n < 2) return null;
    var len = 0;
    for (i = 1; i < n; i++) len += hyp(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
    var C = hyp(xs[n - 1] - xs[0], ys[n - 1] - ys[0]);
    // 直線：路徑沒有比頭尾連線長多少，每一點也都離那條線不遠
    if (C * k >= 16) {
      var dev = 0;
      for (i = 0; i < n; i++) dev = Math.max(dev, distSeg(xs[i], ys[i], xs[0], ys[0], xs[n - 1], ys[n - 1]));
      if (len <= C * 1.2 && dev <= C * 0.15 + 4 / k) return { kind: "line" };
    }
    // 封閉的圖形要夠大（寫字的 o、口 不會被換掉）
    var w = Math.max.apply(null, xs) - Math.min.apply(null, xs), h = Math.max.apply(null, ys) - Math.min.apply(null, ys);
    var big = Math.max(w, h), small = Math.min(w, h);
    if (n < 8 || big * k < 44 || small * k < 14 || len * k < 120) return null;
    // 終點要回到起點附近；畫過頭的那一段剪掉
    var tol = Math.max(0.22 * big, 14 / k), cut = -1, best = Infinity;
    for (i = Math.floor(n * 0.55); i < n; i++) { var d = hyp(xs[i] - xs[0], ys[i] - ys[0]); if (d < best) { best = d; cut = i; } }
    if (best > tol) return null;
    xs = xs.slice(0, cut + 1); ys = ys.slice(0, cut + 1);
    var R = resample(xs, ys, 72, true);
    if (R.L * k < 120) return null;
    // 只繞一圈、沒有交叉（像 8 字、繞兩圈的螺旋都不算）：沿路轉過的角度加起來要接近 360°
    var tot = 0, nR = R.x.length;
    for (i = 0; i < nR; i++) tot += turn([R.x[(i + nR - 1) % nR], R.y[(i + nR - 1) % nR]], [R.x[i], R.y[i]], [R.x[(i + 1) % nR], R.y[(i + 1) % nR]]);
    if (Math.abs(Math.abs(tot) - 2 * Math.PI) > 0.6 * Math.PI) return null;
    var el = fitEllipse(R), pg = el.err < Infinity ? fitPolygon(R, mean(R.x), mean(R.y)) : { err: Infinity };
    var shape = null;
    if (el.err < 0.075) shape = "ellipse";
    else if (pg.n >= 3 && pg.n <= 6 && pg.err < 0.06) shape = "poly";
    else if (el.err < 0.1) shape = "ellipse";
    if (shape === "poly") return regularize(pg);
    if (shape !== "ellipse") return null;
    var a = el.a, b = el.b, rot = el.rot;
    if (b > a) { var t = a; a = b; b = t; rot += Math.PI / 2; }
    if (b / a >= 0.85) return { kind: "ellipse", name: "circle", cx: el.cx, cy: el.cy, a: (a + b) / 2, b: (a + b) / 2, rot: 0 };
    rot = rot - Math.round(rot / Math.PI) * Math.PI;                       // -90°～90°
    if (Math.abs(rot) < 10 * DEG) rot = 0;
    else if (Math.abs(Math.abs(rot) - 90 * DEG) < 10 * DEG) rot = 90 * DEG;
    return { kind: "ellipse", name: "ellipse", cx: el.cx, cy: el.cy, a: a, b: b, rot: rot };
  }
  // 圖形換成一串點（約每 step 單位一點，封閉圖形最後回到起點）；轉角一定是其中一點，角才會尖
  function shapePoints(f, step) {
    var out = [], i;
    if (f.kind === "ellipse") {
      var a = f.a, b = f.b, per = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
      var N = Math.max(24, Math.min(240, Math.round(per / step))), c = Math.cos(f.rot), s = Math.sin(f.rot);
      for (i = 0; i <= N; i++) {
        var t = 2 * Math.PI * i / N, x = a * Math.cos(t), y = b * Math.sin(t);
        out.push(f.cx + x * c - y * s, f.cy + x * s + y * c);
      }
      return out;
    }
    var P = f.pts, n = P.length;
    for (i = 0; i < n; i++) {
      var A = P[i], B = P[(i + 1) % n], L = hyp(B[0] - A[0], B[1] - A[1]), k = Math.max(1, Math.round(L / step));
      for (var j = 0; j < k; j++) out.push(A[0] + (B[0] - A[0]) * j / k, A[1] + (B[1] - A[1]) * j / k);
    }
    out.push(P[0][0], P[0][1]);
    return out;
  }
  var SHAPE_NAME = { circle: "圓形", ellipse: "橢圓", triangle: "三角形", rectangle: "長方形", square: "正方形", quad: "四邊形", pentagon: "五邊形", hexagon: "六邊形" };

  /* ====================== 畫圈塗掉 ====================== */
  // 沿著一個方向來回幾次：往回走超過 h 才算一次（停頓、手抖不算）
  function swings(v, h) {
    var n = 0, d = 0, e = v[0];
    for (var i = 1; i < v.length; i++) {
      var x = v[i];
      if (d === 0) { if (Math.abs(x - e) > h) { d = x > e ? 1 : -1; e = x; } }
      else if (d > 0) { if (x > e) e = x; else if (e - x > h) { n++; d = -1; e = x; } }
      else if (x < e) e = x;
      else if (x - e > h) { n++; d = 1; e = x; }
    }
    return n;
  }
  // 凸包（Andrew 單調鏈），回傳頂點 [[x, y], ...]
  function hullOf(xs, ys) {
    var P = xs.map(function (x, i) { return [x, ys[i]]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    if (P.length < 3) return P;
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [], i;
    for (i = 0; i < P.length; i++) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], P[i]) <= 0) lo.pop(); lo.push(P[i]); }
    for (i = P.length - 1; i >= 0; i--) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], P[i]) <= 0) up.pop(); up.push(P[i]); }
    lo.pop(); up.pop();
    return lo.concat(up);
  }
  // (x, y) 在凸包裡，或離凸包不到 m
  function inHull(H, x, y, m) {
    var n = H.length;
    if (!n) return false;
    if (n < 3) return distSeg(x, y, H[0][0], H[0][1], H[n - 1][0], H[n - 1][1]) <= m;
    for (var i = 0; i < n; i++) {
      var a = H[i], b = H[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], L = hyp(ex, ey) || 1;
      if ((ex * (y - a[1]) - ey * (x - a[0])) / L < -m) return false;
    }
    return true;
  }
  /* scribble(p, k)：這一筆像不像「寫錯字時在上面亂畫塗掉」。p＝[x, y, 壓力, ...]，k＝紙上 1 單位是幾個螢幕像素。
   * 兩種畫法：在同一個地方繞圈圈（同一個方向轉了快兩圈以上），或來回亂畫（往返 6 次以上）；
   * 兩種都要畫得夠密（路徑長度比範圍大很多），一般寫字（m、w、8、∞、@ 以外的字）不會符合。
   * 像的話回傳 { hull: 凸包, box: 範圍 }，ink.js 再看它有沒有蓋住寫好的字 */
  function scribble(p, k) {
    var n = p.length / 3, xs = [], ys = [], i;
    if (n < 10) return null;
    for (i = 0; i < n; i++) { xs.push(p[3 * i]); ys.push(p[3 * i + 1]); }
    var L = 0;
    for (i = 1; i < n; i++) L += hyp(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
    // 主軸方向（共變異數）上的範圍；只沿一條線來回時，寬度至少算長度的 15%
    var cx = mean(xs), cy = mean(ys), sxx = 0, syy = 0, sxy = 0;
    for (i = 0; i < n; i++) { var dx = xs[i] - cx, dy = ys[i] - cy; sxx += dx * dx; syy += dy * dy; sxy += dx * dy; }
    var th = 0.5 * Math.atan2(2 * sxy, sxx - syy), c = Math.cos(th), s = Math.sin(th), us = [], vs = [];
    var u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    for (i = 0; i < n; i++) {
      var u = xs[i] * c + ys[i] * s, v = -xs[i] * s + ys[i] * c;
      us.push(u); vs.push(v);
      if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v;
    }
    var eu = u1 - u0, ev = v1 - v0;
    if (Math.max(eu, ev) * k < 14) return null;                       // 太小：一個點、一小撇
    var dens = L / Math.sqrt(Math.max(eu, 1e-6) * Math.max(ev, 0.15 * eu, 1e-6));
    if (dens < 4.5) return null;
    // 繞圈：沿路轉過的角度（有正負，手抖會互相抵消）加起來超過 1.75 圈
    var R = resample(xs, ys, Math.max(12, Math.min(300, Math.round(L * k / 4))), false), tot = 0;
    for (i = 1; i < R.x.length - 1; i++) tot += turn([R.x[i - 1], R.y[i - 1]], [R.x[i], R.y[i]], [R.x[i + 1], R.y[i + 1]]);
    var loops = Math.abs(tot) / (2 * Math.PI);
    // 來回：沿主軸或垂直主軸的方向，往回走超過範圍的 30% 才算一次
    var back = Math.max(swings(us, Math.max(0.3 * eu, 3 / k)), swings(vs, Math.max(0.3 * ev, 3 / k)));
    if (loops < 1.75 && back < 6) return null;
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    return { hull: hullOf(xs, ys), box: { x0: x0, y0: y0, x1: x1, y1: y1 }, loops: loops, back: back, dens: dens };
  }

  /* ====================== .md 轉 HTML ====================== */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function mathSpan(tex, display) {
    return display ? '<div class="arithmatex">\\[' + esc(tex) + "\\]</div>" : '<span class="arithmatex">\\(' + esc(tex) + "\\)</span>";
  }
  /* 直接貼在回答裡的 SVG 圖（AI 畫示意圖常這樣給）：轉成 <img>（data 網址）顯示。
   * 當成圖片顯示，SVG 裡就算有 <script>、onload 也不會執行，也不會去載入外面的東西。
   * 原文先用瀏覽器的 HTML 解析器讀（只是讀，不會執行；寫法鬆散的也讀得懂，例如沒寫 xmlns、用了 &nbsp;），
   * 再存成標準的 SVG。圖的大小：有寫寬就照寫的；寫 100% 的話用 max-width，再沒有就用 viewBox 的寬，
   * 畫面放不下再縮小。讀不懂就回傳空字串 */
  var SVGNS = "http://www.w3.org/2000/svg";
  function svgFigure(src) {
    var svg = null;
    try { svg = new DOMParser().parseFromString(src, "text/html").querySelector("svg"); } catch (e) {}
    if (!svg || svg.namespaceURI !== SVGNS) return "";
    Array.prototype.forEach.call(svg.querySelectorAll("script"), function (n) { n.remove(); });
    [svg].concat(Array.prototype.slice.call(svg.querySelectorAll("*"))).forEach(function (n) {
      Array.prototype.slice.call(n.attributes).forEach(function (a) { if (/^on/i.test(a.name)) n.removeAttribute(a.name); });
    });
    function px(v) { var m = /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/i.exec(v || ""); return m ? parseFloat(m[1]) : 0; }
    var st = svg.getAttribute("style") || "", w = px(svg.getAttribute("width")), h = px(svg.getAttribute("height"));
    var vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    if (!(vb.length === 4 && vb.every(isFinite) && vb[2] > 0 && vb[3] > 0)) {
      vb = [0, 0, w || 600, h || Math.round((w || 600) * 0.75)];
      svg.setAttribute("viewBox", vb.join(" "));
    }
    var mw = /(?:^|;)\s*max-width\s*:\s*(\d+(?:\.\d+)?)px/i.exec(st);
    var W = w || (mw ? parseFloat(mw[1]) : vb[2]), H = w && h ? h : W * vb[3] / vb[2];
    svg.setAttribute("width", String(Math.round(W)));
    svg.setAttribute("height", String(Math.round(H)));
    // 外框寫的寬高（100%、max-width）拿掉，大小照上面算的；框線、圓角、留白也拿掉（在圖片裡會超出邊界、
    // 只畫出一半），外框改由網頁統一畫。背景色、字型這些照留
    st = st.split(";").filter(function (d) {
      return d.trim() && !/^\s*((max-|min-)?(width|height)|border[\w-]*|margin[\w-]*|padding[\w-]*|outline[\w-]*|box-shadow)\s*:/i.test(d);
    }).join(";");
    if (st) svg.setAttribute("style", st); else svg.removeAttribute("style");
    var t = svg.querySelector(":scope > title");
    var alt = (svg.getAttribute("aria-label") || (t ? t.textContent : "")).replace(/\s+/g, " ").trim() || "示意圖";
    return '<img class="md-svg" alt="' + esc(alt.slice(0, 200)) + '" width="' + Math.round(W) + '" height="' + Math.round(H) +
      '" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)) + '">';
  }
  // 從第 i 行的 <svg 收到對應的 </svg>（中間可以有空行，裡面可以再包 <svg>），回傳 { html, next：下一個要看的行 }。
  // 找不到結尾就回傳 null，照一般文字處理，不會把後面的內容吃掉。</svg> 後面同一行還有字的話，那些字照常排
  function svgBlock(lines, i) {
    var text = lines.slice(i).join("\n"), re = /<svg(?=[\s>])|<\/svg\s*>/gi, depth = 0, m;
    while ((m = re.exec(text))) {
      depth += m[0].charAt(1) === "/" ? -1 : 1;
      if (depth > 0) continue;
      var end = m.index + m[0].length, src = text.slice(0, end);
      var last = i + src.split("\n").length - 1, after = text.slice(end).split("\n")[0].trim();
      var html = svgFigure(src) || "<pre><code>" + esc(src.trim()) + "</code></pre>";
      if (after) { lines[last] = after; return { html: html, next: last }; }
      return { html: html, next: last + 1 };
    }
    return null;
  }
  // 粗體、斜體、刪除線、螢光標記
  function emph(s) {
    s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, "<strong>$1</strong>").replace(/__(?=\S)([\s\S]*?\S)__/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*(?=[^\s*])([^*]*?[^\s*])\*(?!\*)/g, "$1<em>$2</em>");
    s = s.replace(/(^|[^\w])_(?=[^\s_])([^_]*?[^\s_])_(?![\w])/g, "$1<em>$2</em>");
    s = s.replace(/~~(?=\S)([\s\S]*?\S)~~/g, "<del>$1</del>");
    return s.replace(/==(?=\S)([\s\S]*?\S)==/g, "<mark>$1</mark>");
  }
  // 網址最後面的標點（句點、逗號、右括號…）通常不是網址的一部分；右括號要成對才留著（例如維基百科的網址）
  function trimUrl(u) {
    var rest = "";
    for (;;) {
      var c = u.charAt(u.length - 1);
      if (/[.,;:!?'\]}*_~]/.test(c) || (c === ")" && (u.match(/\(/g) || []).length < (u.match(/\)/g) || []).length)) { rest = c + rest; u = u.slice(0, -1); }
      else return [u, rest];
    }
  }
  var LINKS = false;                     // mdToHtml(src, { links: true })：http(s) 連結可以點（文章裡的問答用）
  function anchor(href, html) { return '<a class="md-a" href="' + href + '" target="_blank" rel="noopener noreferrer">' + html + "</a>"; }
  // 行內：程式碼、數學式先收起來（裡面的 * _ 不能被當成粗體），其他文字跳脫後再處理粗體、斜體、連結
  function inline(s) {
    var kept = [];
    function keep(html) { kept.push(html); return "\u0001" + (kept.length - 1) + "\u0002"; }
    s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, function (m, t, c) { return keep("<code>" + esc(c.replace(/^ (.*) $/, "$1")) + "</code>"); });
    s = s.replace(/\\\(([\s\S]+?)\\\)/g, function (m, c) { return keep(mathSpan(c, false)); });
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, function (m, c) { return keep(mathSpan(c, false)); });
    s = s.replace(/(^|[^\\$])\$(?=\S)([^$\n]*?\S)\$(?!\d)/g, function (m, pre, c) { return pre + keep(mathSpan(c, false)); });
    s = s.replace(/\\([\\`*_{}\[\]()#+\-.!|~$>])/g, function (m, c) { return keep(esc(c)); });
    // 原文裡的 HTML 大多當成文字顯示，只有這幾種安全又常用的照常排：<br>（AI 在表格格子裡換行都用它）、
    // 不帶屬性的格式標籤（上下標、粗體、斜體、底線、螢光、刪除線、按鍵）、常見的字元寫法（&nbsp; &lt; &#169; 這種）
    s = s.replace(/<br\s*\/?>/gi, function () { return keep("<br>"); });
    s = s.replace(/<(\/?)(sup|sub|b|strong|i|em|u|mark|s|del|ins|kbd|small)>/gi, function (m, c, t) { return keep("<" + c + t.toLowerCase() + ">"); });
    s = s.replace(/&(nbsp|lt|gt|amp|quot|apos|#\d{1,7}|#x[0-9a-f]{1,6});/gi, function (m) { return keep(m); });
    s = esc(s);
    // 網址裡可以有一層成對的括號（例如維基百科的網址）
    s = s.replace(/!\[([^\]]*)\]\((?:[^()\s]|\([^()\s]*\))*(?:\s+&quot;[^&]*&quot;)?\)/g, function (m, alt) { return '<span class="md-img">［圖片' + (alt ? "：" + alt : "") + "］</span>"; });
    // 連結：[文字](網址)。網址只接受 http(s)（javascript: 之類的一律當成文字）；整個連結先收起來，
    // 後面找「直接寫出來的網址」時才不會在裡面再包一層
    s = s.replace(/\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))*)(?:\s+&quot;[^&]*&quot;)?\)/g, function (m, text, url) {
      return LINKS && /^https?:\/\/[^\/]/i.test(url) ? keep(anchor(url, emph(text))) : '<span class="md-a">' + text + "</span>";
    });
    if (LINKS) {
      // <https://…> 和直接寫在文字裡的網址（只認英數字和網址符號，後面緊接的中文不算）
      s = s.replace(/&lt;(https?:\/\/[^\s]+?)&gt;/gi, function (m, url) { return keep(anchor(url, url)); });
      s = s.replace(/https?:\/\/[A-Za-z0-9\-._~:\/?#\[\]@!$&'()*+,;=%]+/g, function (m) {
        var cut = m.search(/&(quot|lt|gt);/), tail = cut >= 0 ? m.slice(cut) : "", t = trimUrl(cut >= 0 ? m.slice(0, cut) : m);
        if (!/^https?:\/\/[^\/]/i.test(t[0])) return m;
        return keep(anchor(t[0], t[0])) + t[1] + tail;
      });
    }
    s = emph(s);
    for (var g = 0; g < 3 && /\u0001\d+\u0002/.test(s); g++) s = s.replace(/\u0001(\d+)\u0002/g, function (m, i) { return kept[+i]; });
    return s;
  }
  function indentOf(l) { return /^ */.exec(l)[0].length; }
  var LIST = /^( *)([-*+]|\d{1,9}[.)])[ \t]+(.*)$/;
  var FENCE = /^ *(`{3,}|~{3,})/;
  function splitRow(row) {
    row = row.trim();
    if (row[0] === "|") row = row.slice(1);
    if (row[row.length - 1] === "|" && row[row.length - 2] !== "\\") row = row.slice(0, -1);
    var cells = [], cur = "", code = false;
    for (var i = 0; i < row.length; i++) {
      var ch = row[i];
      if (ch === "\\" && row[i + 1] === "|") { cur += "|"; i++; continue; }
      if (ch === "`") code = !code;
      if (ch === "|" && !code) { cells.push(cur.trim()); cur = ""; } else cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  }
  var SVGLINE = /^\s*<svg(?=[\s>])/i;
  function isBlockStart(l) {
    return /^ {0,3}#{1,6}\s/.test(l) || FENCE.test(l) || /^ {0,3}>/.test(l) || LIST.test(l) || /^ *(\$\$|\\\[)/.test(l) ||
      /^ {0,3}([-*_])( *\1){2,} *$/.test(l) || SVGLINE.test(l);
  }
  function blocks(lines) {
    var out = [], i = 0, m;
    while (i < lines.length) {
      var l = lines[i];
      if (/^\s*$/.test(l)) { i++; continue; }
      if ((m = FENCE.exec(l))) {
        var fence = m[1], body = [];
        for (i++; i < lines.length && !(new RegExp("^ *" + fence[0] + "{" + fence.length + ",} *$")).test(lines[i]); i++) body.push(lines[i]);
        i++;
        out.push("<pre><code>" + esc(body.join("\n")) + "</code></pre>");
        continue;
      }
      if (SVGLINE.test(l) && (m = svgBlock(lines, i))) { out.push(m.html); i = m.next; continue; }
      if (/^ *(\$\$|\\\[)/.test(l)) {
        // 獨立一行的公式；結尾 $$ 後面同一行還有字的話，那些字照常排成下一段（不能丟掉）
        var open = /^ *\$\$/.test(l) ? "$$" : "\\[", close = open === "$$" ? "$$" : "\\]";
        var rest = l.trim().slice(2), tex = [], after = "", at = rest.indexOf(close);
        if (at >= 0) { tex.push(rest.slice(0, at)); after = rest.slice(at + 2); }
        else {
          tex.push(rest);
          for (i++; i < lines.length && lines[i].indexOf(close) < 0; i++) tex.push(lines[i]);
          if (i < lines.length) { at = lines[i].indexOf(close); tex.push(lines[i].slice(0, at)); after = lines[i].slice(at + 2); }
        }
        out.push(mathSpan(tex.join("\n").trim(), true));
        if (after.trim()) lines[i] = after.trim();
        else i++;
        continue;
      }
      if ((m = /^ {0,3}(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/.exec(l))) { var hn = m[1].length; out.push("<h" + hn + ">" + inline(m[2]) + "</h" + hn + ">"); i++; continue; }
      if (/^ {0,3}([-*_])( *\1){2,} *$/.test(l)) { out.push("<hr>"); i++; continue; }
      if (l.indexOf("|") >= 0 && i + 1 < lines.length && /^ *\|? *:?-{1,}:? *(\| *:?-{1,}:? *)*\|? *$/.test(lines[i + 1]) && lines[i + 1].indexOf("-") >= 0) {
        var head = splitRow(l), al = splitRow(lines[i + 1]).map(function (c) { return /^:-+:$/.test(c) ? "center" : /-:$/.test(c) ? "right" : ""; });
        var th = head.map(function (c, j) { return "<th" + (al[j] ? ' style="text-align:' + al[j] + '"' : "") + ">" + inline(c) + "</th>"; }).join("");
        var rows = [];
        for (i += 2; i < lines.length && lines[i].indexOf("|") >= 0 && !/^\s*$/.test(lines[i]); i++) {
          var cs = splitRow(lines[i]);
          rows.push("<tr>" + head.map(function (x, j) { return "<td" + (al[j] ? ' style="text-align:' + al[j] + '"' : "") + ">" + inline(cs[j] || "") + "</td>"; }).join("") + "</tr>");
        }
        out.push("<table><thead><tr>" + th + "</tr></thead><tbody>" + rows.join("") + "</tbody></table>");
        continue;
      }
      if (/^ {0,3}>/.test(l)) {
        var q = [];
        for (; i < lines.length && /^ {0,3}>/.test(lines[i]); i++) q.push(lines[i].replace(/^ {0,3}> ?/, ""));
        out.push("<blockquote>" + blocks(q) + "</blockquote>");
        continue;
      }
      if ((m = LIST.exec(l))) { i = list(lines, i, out); continue; }
      var para = [];
      for (; i < lines.length && !/^\s*$/.test(lines[i]) && (!para.length || !isBlockStart(lines[i])); i++) para.push(lines[i].trim());
      out.push("<p>" + para.map(inline).join("<br>") + "</p>");
    }
    return out.join("");
  }
  // 清單：同一層的項目縮排一樣；縮排比較多的行屬於上一個項目（內容或下一層清單）
  function list(lines, i, out) {
    var m = LIST.exec(lines[i]), base = m[1].length, ordered = /\d/.test(m[2]), start = ordered ? parseInt(m[2], 10) : 1;
    var items = [];
    while (i < lines.length && (m = LIST.exec(lines[i])) && m[1].length === base && /\d/.test(m[2]) === ordered) {
      var body = [m[3]], inner = base + m[2].length + 1;
      for (i++; i < lines.length; i++) {
        var L = lines[i];
        if (/^\s*$/.test(L)) {
          var j = i + 1;
          while (j < lines.length && /^\s*$/.test(lines[j])) j++;
          if (j < lines.length && indentOf(lines[j]) > base) { body.push(""); continue; }
          break;
        }
        if (indentOf(L) > base) { body.push(L.slice(Math.min(indentOf(L), inner))); continue; }
        if (!isBlockStart(L) && body[body.length - 1] !== "") { body.push(L.trim()); continue; }   // 沒有縮排的續行
        break;
      }
      items.push(body);
    }
    var tag = ordered ? "ol" : "ul";
    out.push("<" + tag + (ordered && start !== 1 ? ' start="' + start + '"' : "") + ">" + items.map(function (body) {
      var first = body[0], cb = /^\[([ xX])\]\s+/.exec(first);
      if (cb) first = first.slice(cb[0].length);
      var html = blocks([first].concat(body.slice(1)));
      html = html.replace(/^<p>([\s\S]*?)<\/p>/, "$1");                                         // 第一段不要多一層段落的空白
      return "<li" + (cb ? ' class="md-task"' : "") + ">" + (cb ? '<span class="md-cb' + (cb[1] !== " " ? " on" : "") + '"></span>' : "") + html + "</li>";
    }).join("") + "</" + tag + ">");
    return i;
  }
  /* AI 用程式寫 .md 檔時，常把 LaTeX 的反斜線當成跳脫字元：\rightarrow 的 \r 變成換行、\times 的 \t 變成 Tab、
   * \neq 的 \n 變成換行，\frac \beta \vec \alpha 的 \f \b \v \a 變成看不見的控制字元，公式就壞掉了。
   * texFix 把它們換回「反斜線＋字母」：
   * - 控制字元（一般文字裡不會出現）：一律換回來。
   * - 換行、Tab：只有後面接的字母剛好湊成一個 LaTeX 指令（例如 ightarrow → \rightarrow、imes → \times），
   *   而且是在數學式裡（上一行停在還沒結束的 $…、在 $$ 區塊裡），或指令夠長、不可能是一般文字時才換。
   *   程式碼區塊裡的 Tab 不動。 */
  function cmdSet(str) { var o = {}; str.split(" ").forEach(function (w) { o[w] = 1; }); return o; }
  var TEXCMD = {
    r: cmdSet("right rightarrow rightharpoonup rightharpoondown rightleftharpoons rightrightarrows rho rangle rfloor rceil rbrace rbrack rm rvert rVert restriction"),
    n: cmdSet("neq ne nabla nu neg not notin nmid newline nexists nleq ngeq nless ngtr natural nearrow nwarrow nsubseteq nsupseteq nparallel ni nolimits"),
    t: cmdSet("times theta tau text textbf textit textrm texttt textsf textstyle textnormal tan tanh to top triangle triangleq triangleleft triangleright tilde therefore tfrac tbinom tiny twoheadrightarrow")
  };
  // 這一行最後是不是停在還沒結束的行內公式裡（單獨的 $ 有單數個，或 \( 比 \) 多）
  function openInline(L) {
    var t = L.replace(/\\\\/g, "").replace(/\\\$/g, "").replace(/\$\$/g, "");
    return (t.match(/\$/g) || []).length % 2 === 1 || (t.match(/\\\(/g) || []).length > (t.match(/\\\)/g) || []).length;
  }
  function texFix(src) {
    var s = String(src);
    if (!/[\x07\x08\x09\x0b\x0c\r]/.test(s) && !/\$|\\\(|\\\[/.test(s)) return s;
    s = s.replace(/\x07/g, "\\a").replace(/\x08/g, "\\b").replace(/\x0b/g, "\\v").replace(/\x0c/g, "\\f");
    // 單獨的 \r（後面不是 \n）：檔案本身用 \n 換行時，它不會是真的換行
    if (s.indexOf("\n") >= 0) s = s.replace(/\r(?!\n)([A-Za-z]+)/g, function (m, w) { return TEXCMD.r["r" + w] ? "\\r" + w : m; });
    var lines = s.replace(/\r\n?/g, "\n").split("\n"), out = [], fence = null, disp = false, m;
    for (var i = 0; i < lines.length; i++) {
      var L = lines[i], f = /^ {0,3}(`{3,}|~{3,})/.exec(L), merged = false;
      if (fence) { out.push(L); if (f && f[1][0] === fence[0] && f[1].length >= fence.length) fence = null; continue; }
      if (f) { fence = f[1]; out.push(L); continue; }
      // 上一行停在行內公式裡（或在顯示公式的區塊裡），這一行開頭的字母湊成 \r… 或 \n… 指令：
      // 本來是同一行，接回去
      var prev = out.length ? out[out.length - 1] : null;
      if (prev != null && (m = /^([A-Za-z]+)/.exec(L))) {
        var inl = openInline(prev);
        if (inl || disp) {
          var c = TEXCMD.r["r" + m[1]] ? "r" : TEXCMD.n["n" + m[1]] ? "n" : "";
          // 行內公式要在這一行收尾（有 $ 或 \)）才接：「花了 $5」下一行剛好是 ho… 這種一般文字不會被接起來
          // 區塊裡一個字母的（\nu、\ne、\rm）要上一行是空白結尾（原本反斜線前面的空格）才接
          if (c && (inl ? /\$|\\\)/.test(L) : m[1].length >= 2 || (/\S[ \t]$/.test(prev) && !/^\s*(\$\$|\\\[)\s*$/.test(prev)))) { L = fixTabs(L, true); out[out.length - 1] = prev + "\\" + c + L; merged = true; }
        }
      }
      if (!merged) L = fixTabs(L, disp);
      // 進出顯示公式的區塊：$$ 有單數個，或一行開頭是 \[、結尾是 \]
      if ((L.replace(/\\\$/g, "").match(/\$\$/g) || []).length % 2 === 1) disp = !disp;
      else if (/^\s*\\\[/.test(L) && !/\\\]/.test(L)) disp = true;
      else if (/\\\]\s*$/.test(L) && !/\\\[/.test(L)) disp = false;
      if (!merged) out.push(L);
    }
    return out.join("\n");
  }
  // Tab 後面的字母湊成 \t… 指令：在數學式裡，或指令有 4 個字母以上（\text、\times、\theta…）才換回 \t
  function fixTabs(L, disp) {
    if (L.indexOf("\t") < 0) return L;
    return L.replace(/\t([A-Za-z]+)/g, function (m, w, at) {
      var cmd = "t" + w;
      if (!TEXCMD.t[cmd]) return m;
      return disp || cmd.length >= 4 || openInline(L.slice(0, at)) ? "\\t" + w : m;
    });
  }
  function mdToHtml(src, opt) {
    LINKS = !!(opt && opt.links);
    try { return mdBlocks(src); } finally { LINKS = false; }
  }
  function mdBlocks(src) {
    var lines = texFix(src).replace(/^﻿/, "").replace(/\r\n?/g, "\n").replace(/\t/g, "    ").split("\n");
    // 開頭的 YAML 設定（--- 包起來、裡面都是「名稱: 值」）不顯示。
    // 只是拿 --- 當分隔線的話（裡面有一般文字），照常顯示，不能把第一節吃掉
    if (/^---\s*$/.test(lines[0])) {
      for (var e = 1; e < lines.length && e < 80; e++) {
        if (/^(---|\.\.\.)\s*$/.test(lines[e])) {
          var meta = lines.slice(1, e), keys = meta.filter(function (x) { return /^[\wÀ-￿-]+\s*:/.test(x); });
          var yaml = keys.length && meta.every(function (x) { return /^\s*$/.test(x) || /^\s*#/.test(x) || /^[\wÀ-￿-]+\s*:/.test(x) || /^\s+\S/.test(x) || /^\s*-\s/.test(x); });
          if (yaml) lines = lines.slice(e + 1);
          break;
        }
      }
    }
    return blocks(lines);
  }

  /* ====================== .md 卡片：排版後畫成一張圖 ====================== */
  var MD_W = 940, MD_FONT = 34;
  var FONT = "system-ui,-apple-system,'Segoe UI',Roboto,'PingFang TC','Microsoft JhengHei','Noto Sans CJK TC',sans-serif";
  var MONO = "ui-monospace,'SFMono-Regular',Menlo,Consolas,'Noto Sans Mono','Liberation Mono',monospace";
  function cardCss(dark) {
    var c = dark ? { bg: "#1c2330", fg: "#e7eaf0", mute: "#9aa4b5", line: "#3a4558", soft: "#262f3f", acc: "#ff8f95", mark: "rgba(255,212,59,.35)" }
                 : { bg: "#fffdf7", fg: "#1a2130", mute: "#5f6878", line: "#dcd4bf", soft: "#f2eee2", acc: "#c42f3d", mark: "rgba(255,212,59,.55)" };
    return ".mdc{box-sizing:border-box;width:" + MD_W + "px;margin:0;padding:34px 42px 30px;background:" + c.bg + ";color:" + c.fg + ";border:3px solid " + c.line +
      ";border-radius:20px;font:" + MD_FONT + "px/1.62 " + FONT + ";overflow-wrap:anywhere;word-break:normal;text-align:left;-webkit-text-size-adjust:none;text-size-adjust:none}" +
      ".mdc *{box-sizing:border-box}" +
      ".mdc .mdc-name{margin:-8px 0 16px;padding-bottom:8px;border-bottom:2px solid " + c.line + ";font-size:22px;line-height:1.4;color:" + c.mute + "}" +
      ".mdc h1,.mdc h2,.mdc h3,.mdc h4,.mdc h5,.mdc h6{margin:.9em 0 .4em;line-height:1.3;font-weight:700}" +
      ".mdc h1{font-size:1.55em}.mdc h2{font-size:1.35em}.mdc h3{font-size:1.18em}.mdc h4,.mdc h5,.mdc h6{font-size:1.05em}" +
      ".mdc>:first-child,.mdc .mdc-name+*{margin-top:0}" +
      ".mdc p{margin:0 0 .6em}.mdc ul,.mdc ol{margin:0 0 .6em;padding-left:1.35em}.mdc li{margin:.12em 0}.mdc li>ul,.mdc li>ol{margin:.1em 0 .2em}" +
      ".mdc li.md-task{list-style:none;margin-left:-1.1em}" +
      ".mdc .md-cb{display:inline-block;width:.8em;height:.8em;margin:0 .35em -.05em 0;border:3px solid " + c.mute + ";border-radius:5px}" +
      ".mdc .md-cb.on{background:" + c.mute + "}" +
      ".mdc blockquote{margin:0 0 .6em;padding:.15em 0 .15em .8em;border-left:7px solid " + c.line + ";color:" + c.mute + "}" +
      ".mdc code{font:.86em/1.4 " + MONO + ";background:" + c.soft + ";padding:.06em .3em;border-radius:6px}" +
      ".mdc pre{margin:0 0 .7em;padding:16px 20px;background:" + c.soft + ";border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere}" +
      ".mdc pre code{background:none;padding:0;font-size:.84em;line-height:1.5}" +
      ".mdc table{border-collapse:collapse;margin:0 0 .7em;font-size:.92em}" +
      ".mdc th,.mdc td{border:2px solid " + c.line + ";padding:.25em .6em;vertical-align:top}.mdc th{background:" + c.soft + ";font-weight:700}" +
      ".mdc hr{border:0;border-top:3px solid " + c.line + ";margin:.9em 0}" +
      ".mdc strong{font-weight:700}.mdc del{opacity:.7}.mdc mark{background:" + c.mark + ";color:inherit;padding:0 .1em}" +
      ".mdc .md-a{color:" + c.acc + ";text-decoration:underline;text-underline-offset:.15em}.mdc .md-img{color:" + c.mute + "}" +
      // 回答裡的 SVG 圖：卡片的字很大，圖放滿整個寬度；底色固定白色（AI 的圖多半是白底黑字，深色卡片上才看得到）
      ".mdc img.md-svg{display:block;width:100%;height:auto;margin:.3em 0 .8em;background:#fff;border:2px solid " + c.line + ";border-radius:12px}" +
      ".mdc mjx-container{color:inherit}.mdc mjx-container svg{overflow:visible}" +
      '.mdc mjx-container[display="true"]{display:block;text-align:center;margin:.5em 0;max-width:100%}' +
      '.mdc mjx-container[display="true"] svg{max-width:100%}';
  }
  // MathJax 是延後載入的：頁面剛打開就插入有數學式的筆記時，等它載好（最多 30 秒），不要直接算排版失敗
  function mathJaxReady() {
    var t0 = Date.now();
    return new Promise(function (res, rej) {
      (function poll() {
        var MJ = window.MathJax;
        if (MJ && MJ.typesetPromise && MJ.startup && MJ.startup.promise) return MJ.startup.promise.then(res, rej);
        if (Date.now() - t0 > 30000) return rej(new Error("MathJax 還沒載入"));
        setTimeout(poll, 150);
      })();
    });
  }
  // 量高度用的獨立小頁面：網站自己的樣式（例如程式碼區塊比較小的字）不會套進去，
  // 跟卡片畫成圖時的環境一樣，量出來的高度才不會比圖短（以前就是這樣把卡片下面切掉的）
  var isoReady = null;
  function isoDoc() {
    if (isoReady) return isoReady;
    var fr = document.createElement("iframe");
    fr.setAttribute("aria-hidden", "true");
    fr.tabIndex = -1;
    fr.style.cssText = "position:absolute;left:-30000px;top:0;width:" + (MD_W + 60) + "px;height:200px;border:0;visibility:hidden;pointer-events:none";
    isoReady = new Promise(function (res, rej) {
      fr.onload = function () { res(fr.contentDocument); };
      fr.onerror = rej;
    });
    fr.srcdoc = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
      "<style>html,body{margin:0;padding:0;-webkit-text-size-adjust:none;text-size-adjust:none}</style></head><body></body></html>";
    document.body.appendChild(fr);
    return isoReady;
  }
  // MathJax 自己的樣式（換行、顯示公式的排法）也放進卡片，圖裡的公式才會跟網頁上排得一樣
  function mathCss() {
    return ["MJX-SVG-styles", "MJX-lb-styles", "MJX-hb-styles", "MJX-ab-styles"].map(function (id) {
      var s = document.getElementById(id);
      return s ? s.textContent : "";
    }).join("\n");
  }
  // 排版：數學式先在網頁裡排好（MathJax 在這裡），整張卡片複製一份（連同用到的公式字形），
  // 在獨立小頁面量高度，再轉成 XHTML 字串。之後要畫哪一段都用這份（drawCard）
  // fv：檢查高度用的清晰度（每單位幾個像素，跟紙上畫的一樣）；沒給就只用 1/8 小圖量
  function layoutCard(md, name, dark, fv) {
    var box = document.createElement("div");
    box.className = "mdc";
    box.innerHTML = '<style>' + cardCss(dark) + "</style>" + (name ? '<div class="mdc-name">' + esc(name) + "</div>" : "") + mdToHtml(md);
    box.style.cssText = "position:absolute;left:-30000px;top:0;visibility:hidden;pointer-events:none";
    document.body.appendChild(box);
    var hasMath = !!box.querySelector(".arithmatex");
    var job = hasMath ? mathJaxReady().then(function () { return window.MathJax.typesetPromise([box]); }) : Promise.resolve();
    return job.then(function () {
      var copy = box.cloneNode(true);
      copy.removeAttribute("style");
      var ids = {}, defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      copy.querySelectorAll("use").forEach(function (u) {
        var href = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
        if (href[0] === "#" && !ids[href]) { ids[href] = 1; var g = document.getElementById(href.slice(1)); if (g) defs.appendChild(g.cloneNode(true)); }
      });
      if (defs.childNodes.length) {
        var holder = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        holder.setAttribute("width", "0"); holder.setAttribute("height", "0");
        holder.setAttribute("style", "position:absolute;width:0;height:0;overflow:hidden");
        holder.appendChild(defs);
        copy.insertBefore(holder, copy.firstChild);
      }
      if (hasMath) { var st = copy.querySelector("style"); st.textContent = mathCss() + "\n" + st.textContent; }
      return isoDoc().then(function (d) {
        var el = d.importNode(copy, true);
        d.body.appendChild(el);
        var lh = Math.ceil(el.getBoundingClientRect().height) + 2;
        el.remove();
        var xhtml = new XMLSerializer().serializeToString(copy);
        return imgHeight({ lh: lh, enc: encodeURIComponent(xhtml) }).then(function (lay) { return fv ? fitBottom(lay, fv) : lay; });
      });
    }).then(function (r) { box.remove(); return r; }, function (e) { box.remove(); throw e; });
  }
  // 畫出卡片的一段：卡片座標 y0 開始、高 h（單位跟 MD_W 一樣），每單位 f 個像素。
  // 整份照常排版，再用 transform 把內容往上推到這一段，外框只有這一段高。
  // （不用 SVG viewBox 往下移：卡片裡有數學式時，Chrome 會把位置算歪幾十個像素，段與段接不起來）
  // 暖身：Chrome 閒置一下（幾十毫秒）之後畫的第一批圖，字型還沒備好，會用別的字型排（換行不同），
  // 段與段就接不起來；剛畫完一張接著畫就正常。所以閒置後要畫之前，先畫一張很小的圖丟掉，馬上再畫真的
  var lastDone = 0, drawing = 0, warming = null;
  function drawCard(lay, f, y0, h) {
    function go() {
      drawing++;
      return rawDraw(lay, f, y0, h).then(function (cv) { drawing--; lastDone = Date.now(); return cv; },
        function (e) { drawing--; lastDone = Date.now(); throw e; });
    }
    if (warming) return warming.then(go);
    if (!drawing && Date.now() - lastDone > 15) {
      warming = rawDraw(lay, 0.05, 0, Math.min(lay.lh, 2000)).then(function () {}, function () {})
        .then(function () { warming = null; lastDone = Date.now(); });
      return warming.then(go);
    }
    return go();
  }
  function rawDraw(lay, f, y0, h) {
    var W2 = Math.max(1, Math.round(MD_W * f)), H2 = Math.max(1, Math.round(h * f));
    var head = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W2 + '" height="' + H2 + '" viewBox="0 0 ' + MD_W + " " + h + '">' +
      '<foreignObject x="0" y="0" width="' + MD_W + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" style="transform:translateY(-' + y0 + 'px)">';
    var img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(head) + lay.enc + encodeURIComponent("</div></foreignObject></svg>");
    return img.decode().then(function () {
      var cv = document.createElement("canvas");
      cv.width = W2; cv.height = H2;
      cv.getContext("2d").drawImage(img, 0, 0, W2, H2);
      return cv;
    });
  }
  // 卡片真正的高度用畫出來的圖量：先畫一張比預估高一些的小圖（每 8 個單位 1 像素），
  // 從下往上找卡片底色出現的那一列。網頁和圖片的排版在某些手機上會有差（字型、文字放大設定），
  // 只用網頁量的高度的話，圖比較高時卡片最下面（邊框和圓角）會被切掉
  function imgHeight(lay, tries) {
    var f = 0.125, H = Math.ceil(lay.lh * 1.3) + 400;
    return drawCard(lay, f, 0, H).then(function (cv) {
      var d = cv.getContext("2d").getImageData(Math.floor(cv.width / 2), 0, 1, cv.height).data, last = -1;
      for (var y = cv.height - 1; y >= 0; y--) if (d[y * 4 + 3] > 0) { last = y; break; }
      if (last < 0) return lay;
      lay.lh = Math.ceil((last + 2) / f);
      // 量的範圍最底下還是卡片：圖比預估高很多，放大範圍再量一次
      if (last >= cv.height - 2 && (tries || 0) < 3) return imgHeight(lay, (tries || 0) + 1);
      return lay;
    }, function () { return lay; });
  }
  // 最後再用紙上實際的清晰度把卡片最後一段畫出來，找卡片真正的底：有些手機上，小圖和紙上的排版會差一點點，
  // 這樣量出來的高度就跟看到的一模一樣，下面不會多出空白，也不會切到邊框。
  // 這一段全空＝卡片在更上面就結束了，往上找；畫到最下面還是卡片＝往下找（各最多 4 次）
  function fitBottom(lay, f, n) {
    n = n || 0;
    var y0 = Math.max(0, lay.lh - 400), h = lay.lh - y0 + 300;
    return drawCard(lay, f, y0, h).then(function (cv) {
      var g = cv.getContext("2d"), H2 = cv.height, last = -1;
      [0.25, 0.5, 0.75].forEach(function (c) {
        var d = g.getImageData(Math.floor(cv.width * c), 0, 1, H2).data;
        for (var y = H2 - 1; y > last; y--) if (d[y * 4 + 3] > 0) { last = y; break; }
      });
      if (last < 0 && y0 > 0 && n < 4) { lay.lh = y0; return fitBottom(lay, f, n + 1); }
      if (last >= H2 - 1 && n < 4) { lay.lh = Math.ceil(y0 + h); return fitBottom(lay, f, n + 1); }
      if (last >= 0) lay.lh = Math.ceil(y0 + (last + 1) / f);
      return lay;
    }, function () { return lay; });
  }
  // 整張卡片畫成一張圖（存成圖片、測試用）
  function renderCard(md, name, dark, f) {
    return layoutCard(md, name, dark).then(function (lay) {
      return drawCard(lay, f, 0, lay.lh).then(function (cv) { return { cv: cv, lh: lay.lh }; });
    });
  }
  // 還沒排版前，用字數粗估卡片的高度（插入時先佔好位置）
  // 一行大約 25 個中文字（英數字算半個多一點）；空行只是段落間距，表格分隔線、公式的 $$ 行不佔一行
  function guessCardH(md) {
    var lines = String(md).replace(/\r\n?/g, "\n").split("\n"), h = 110, LH = MD_FONT * 1.62;
    lines.forEach(function (l) {
      if (/^\s*$/.test(l)) { h += LH * 0.35; return; }
      if (/^\s*(\|?\s*:?-{2,}:?\s*)+\|?\s*$/.test(l) || /^\s*(\$\$|\\\[|\\\]|```|~~~)\s*$/.test(l)) { h += LH * 0.3; return; }
      var w = 0;
      for (var i = 0; i < l.length; i++) w += l.charCodeAt(i) > 0x2e7f ? 1 : 0.55;
      h += Math.max(1, Math.ceil(w / 25)) * LH * (/^\s*#/.test(l) ? 1.6 : 1);
    });
    return Math.round(h);
  }

  /* ====================== 圖片 ====================== */
  var IMG_MAX = 1600;
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b + 256).toString(16).slice(1); }).join(""); }
  function hashOf(str) {
    try {
      if (window.crypto && crypto.subtle && window.TextEncoder) return crypto.subtle.digest("SHA-256", new TextEncoder().encode(str)).then(function (b) { return hex(b).slice(0, 24); });
    } catch (e) {}
    var h1 = 0x811c9dc5, h2 = 0x1505;
    for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = (Math.imul(h2, 33) + c) >>> 0; }
    return Promise.resolve(("0000000" + h1.toString(16)).slice(-8) + ("0000000" + h2.toString(16)).slice(-8));
  }
  function prepImage(blob) {
    var url = URL.createObjectURL(blob), im = new Image();
    im.src = url;
    return im.decode().then(function () {
      var w = im.naturalWidth, h = im.naturalHeight;
      if (!w || !h) throw new Error("empty image");
      var s = Math.min(1, IMG_MAX / Math.max(w, h)), cw = Math.max(1, Math.round(w * s)), ch = Math.max(1, Math.round(h * s));
      var cv = document.createElement("canvas");
      cv.width = cw; cv.height = ch;
      var x = cv.getContext("2d");
      x.drawImage(im, 0, 0, cw, ch);
      var jpegIn = /jpe?g/i.test(blob.type), alpha = false;
      if (!jpegIn) {
        var d = x.getImageData(0, 0, cw, ch).data, stride = Math.max(4, Math.floor(d.length / 4 / 40000) * 4);
        for (var i = 3; i < d.length; i += stride) if (d[i] < 250) { alpha = true; break; }
      }
      var png = jpegIn ? "" : cv.toDataURL("image/png");
      var cj = document.createElement("canvas");
      cj.width = cw; cj.height = ch;
      var y = cj.getContext("2d");
      y.fillStyle = "#ffffff"; y.fillRect(0, 0, cw, ch); y.drawImage(cv, 0, 0);
      var jpg = cj.toDataURL("image/jpeg", 0.86);
      var out = (alpha && png.length < 3e6) ? png : (png && png.length <= jpg.length * 1.25 ? png : jpg);
      return hashOf(out).then(function (id) { return { url: out, w: cw, h: ch, id: id }; });
    }).then(function (r) { URL.revokeObjectURL(url); return r; }, function (e) { URL.revokeObjectURL(url); throw e; });
  }

  return { fitShape: fitShape, shapePoints: shapePoints, SHAPE_NAME: SHAPE_NAME, scribble: scribble, inHull: inHull, mdToHtml: mdToHtml, texFix: texFix, renderCard: renderCard,
    layoutCard: layoutCard, drawCard: drawCard, guessCardH: guessCardH, MD_W: MD_W, prepImage: prepImage };
})();
