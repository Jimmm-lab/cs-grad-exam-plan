/* 文章裡的「我的問答」：把問其他 AI 的問與答（.md 檔）插在教材的段落下面。
 *
 * - 右下角的問號按鈕：選 .md 檔 → 點一下要放的段落 → 問答放在那一段的下面（可以一次選好幾個檔）。
 * - 平常收起來，只顯示問號和問題；點一下展開看回答（標題、清單、表格、程式碼、數學式、直接貼的 <svg> 圖都照常排版，
 *   回答裡的 http(s) 連結可以點，在新分頁打開）。
 *   回答下面可以改問題、移動到別的段落、刪除（按兩次才刪）、收起。
 * - 問題怎麼抓：檔案開頭設定的 title／question → 第一個標題（「問題」「You」這種只是標籤的，拿它下面那一段）→
 *   「問：」「Q:」「You said:」開頭的那一段 → 都沒有就拿第一段（這時回答保留全文）。抓錯了按「改問題」。
 * - 存在手寫筆跡同一個資料庫（inkdb.js），key「qa:頁面:id」，跟著帳號同步到雲端（sync.js 不用改）。
 *   資料：{ v, qa: 1, t: 修改時間, c: 建立時間, a: 位置, q: 問題, md: 回答, name: 檔名 }
 * - 位置 a：{ u: 單元, fp: 那一段文字的指紋, ix: 第幾段, tag, ex: 開頭幾個字 }。指紋不算數學式，排版前後都一樣。
 *   教材改版、那段文字改了，就用第幾段、開頭幾個字找；都找不到就放在原本第幾段附近。
 * 這支程式要在 ink.js、viz.js、nav.js 之前執行：那時候單元底下的子元素就是教材本身的段落
 * （之後別的程式插進來的手寫板、換單元按鈕不算段落，也不能當位置）。
 */
window.CGEP_QA = (function () {
  "use strict";
  var X = window.CGEP_INKX, DB = window.CGEP_INKDB, I = window.CGEP_ICON || function () { return ""; };
  var body = document.body, SLUG = body.getAttribute("data-slug") || "";
  if (!X || !DB || !SLUG || typeof WeakMap !== "function") return null;
  var PREFIX = "qa:" + SLUG + ":", MAX = 300000;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- 段落 ---------- */
  var FP = new WeakMap(), hosts = [];
  // 段落的文字（數學式、手機表格補上的欄位名稱不算），去掉空白
  function textOf(el) {
    var out = "";
    (function walk(n) {
      for (var c = n.firstChild; c && out.length < 400; c = c.nextSibling) {
        if (c.nodeType === 3) out += c.data;
        else if (c.nodeType === 1 && !/^(script|style|svg|mjx-container)$/i.test(c.tagName) &&
          !(c.classList && (c.classList.contains("arithmatex") || c.classList.contains("lb")))) walk(c);
      }
    })(el);
    return out.replace(/\s+/g, "");
  }
  function hash(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
    return ("0000000" + h.toString(16)).slice(-8);
  }
  (function scan() {
    var units = document.querySelectorAll("section.unit");
    var list = units.length ? Array.prototype.slice.call(units) : [document.querySelector("article")];
    list.forEach(function (el) {
      if (!el) return;
      var blocks = Array.prototype.filter.call(el.children, function (b) { return !/^(SCRIPT|STYLE)$/.test(b.tagName); });
      blocks.forEach(function (b, i) { var t = textOf(b); FP.set(b, { fp: hash(b.tagName + "|" + t.slice(0, 160)), ex: t.slice(0, 24), i: i }); });
      hosts.push({ u: (el.dataset && el.dataset.unit) || "", el: el, blocks: blocks });
    });
  })();
  function anchorOf(b) {
    var f = FP.get(b), h = hosts.filter(function (x) { return x.el === b.parentNode; })[0];
    return { u: h ? h.u : "", fp: f.fp, ix: f.i, tag: b.tagName, ex: f.ex };
  }
  // 點到的東西在哪一段：往上找到教材本身的段落；點到別的問答，就當成點它所在的那一段
  function blockAt(node) {
    for (var n = node; n && n !== body; n = n.parentNode) {
      if (n.nodeType !== 1) continue;
      if (FP.has(n)) return n;
      if (n.classList.contains("qa") && n._qaBlock) return n._qaBlock;
    }
    return null;
  }
  function resolve(a) {
    a = a || {};
    var h = hosts.filter(function (x) { return x.u === (a.u || ""); })[0] || hosts[hosts.length - 1];
    if (!h) return null;
    var B = h.blocks, best = null, bd = Infinity, i, ix = a.ix || 0;
    for (i = 0; i < B.length; i++) if (FP.get(B[i]).fp === a.fp && Math.abs(i - ix) < bd) { best = B[i]; bd = Math.abs(i - ix); }
    if (!best && B[ix] && B[ix].tagName === a.tag) best = B[ix];
    if (!best && a.ex && a.ex.length >= 6) for (i = 0; i < B.length && !best; i++) if (FP.get(B[i]).ex.slice(0, 10) === a.ex.slice(0, 10)) best = B[i];
    if (!best) best = B[Math.min(ix, B.length - 1)];
    // 被別的程式拿掉的段落：往前找還在的
    for (i = B.indexOf(best); best && !best.isConnected && i > 0; ) best = B[--i];
    return best && best.isConnected ? best : null;
  }

  /* ---------- 從 .md 抓出問題 ---------- */
  var GENERIC = /^(問題|提問|發問|我的問題|問|q|q&a|question|questions|user|you|me|我|你|你說|you said|prompt|使用者|human)\s*[:：]?$/i;
  var LABEL = /^(?:[*_]{1,2})?\s*(?:q|question|user|you|me|我|你|使用者|問|問題|提問|prompt|human)\s*(?:said|說)?\s*(?:[*_]{1,2})?\s*[:：](?:\s*[*_]{1,2}(?=\s|$))?\s*/i;
  // 回答開頭的標記：問題那一段到這裡為止
  var ANSWER = /^ {0,3}>?\s?(?:[*_]{1,2})?\s*(?:a|answer|答|回答|解答|chatgpt|gpt|assistant|ai|gemini|claude|copilot|bard)\s*(?:said|說)?\s*(?:[*_]{1,2})?\s*[:：]/i;
  function plain(s) { return String(s).replace(/[*_`~]+/g, "").replace(/\s+/g, " ").trim(); }
  function base(name) { return String(name || "問答").replace(/\.(md|markdown|txt)$/i, ""); }
  function splitQA(src, name) {
    // 先把被當成跳脫字元弄壞的 LaTeX（\rightarrow 變成換行＋ightarrow 這種）修好，問題和回答都用修好的
    if (X.texFix) src = X.texFix(src);
    var lines = String(src).replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n"), q = "", i, j, m;
    // 開頭的 YAML 設定（--- 包起來、裡面都是「名稱: 值」）：有 title／question 就當問題，整段不放進回答
    if (/^---\s*$/.test(lines[0])) {
      for (j = 1; j < lines.length && j < 80 && !/^(---|\.\.\.)\s*$/.test(lines[j]); j++);
      var meta = lines.slice(1, j);
      if (j < lines.length && j < 80 && meta.some(function (x) { return /^[\wÀ-￿-]+\s*:/.test(x); }) &&
          meta.every(function (x) { return /^\s*$/.test(x) || /^\s*#/.test(x) || /^[\wÀ-￿-]+\s*:/.test(x) || /^\s+\S/.test(x) || /^\s*-\s/.test(x); })) {
        meta.forEach(function (x) { var t = /^(title|question|問題|標題)\s*:\s*(.+)$/i.exec(x); if (t && !q) q = t[2].trim().replace(/^["']|["']$/g, ""); });
        lines = lines.slice(j + 1);
      }
    }
    // 從 k 開始的一段：到空行或下一個區塊（標題、清單、引用、程式碼、表格）為止
    function para(k) {
      var out = [];
      for (var s = k; k < lines.length && !/^\s*$/.test(lines[k]) && (k === s || !(/^ {0,3}(#{1,6}\s|>|```|~~~|[-*+]\s|\d+[.)]\s|\|)/.test(lines[k]) || ANSWER.test(lines[k]))); k++) out.push(lines[k].trim());
      return { text: out.join(" "), end: k };
    }
    function skipBlank(k) { while (k < lines.length && /^\s*$/.test(lines[k])) k++; return k; }
    if (!q) {
      i = skipBlank(0);
      if (i >= lines.length) return { q: base(name), md: "" };
      if ((m = /^ {0,3}#{1,6}\s+(.*?)(?:\s+#+)?\s*$/.exec(lines[i]))) {
        if (!GENERIC.test(plain(m[1]))) { q = m[1]; lines.splice(i, 1); }
        else {
          // 「## 問題」「## You」只是標籤：問題是它下面那一段
          j = skipBlank(i + 1);
          if (j < lines.length && !/^ {0,3}#{1,6}\s/.test(lines[j])) { var p = para(j); q = p.text; lines.splice(i, p.end - i); }
          else lines.splice(i, 1);
        }
      } else if ((m = LABEL.exec(lines[i].replace(/^ {0,3}>\s?/, "")))) {
        // 「問：…」「Q: …」「You said:」：冒號後面（或下一段）是問題
        lines[i] = lines[i].replace(/^ {0,3}>\s?/, "").slice(m[0].length);
        var from = i;
        if (/^\s*$/.test(lines[i])) i = skipBlank(i + 1);
        var p2 = para(i);
        q = p2.text;
        lines.splice(from, p2.end - from);
      } else {
        q = para(i).text;                  // 沒有標記：第一段當問題，回答保留全文
      }
    }
    q = q.replace(/^ {0,3}>\s?/, "").trim();
    if (!q) q = base(name);
    if (q.length > 300) q = q.slice(0, 300) + "…";
    return { q: q, md: lines.join("\n").replace(/^(\s*\n)+/, "") };
  }

  /* ---------- 顯示 ---------- */
  var items = {};                          // key → 資料
  function titleHtml(q) {
    var t = String(q || "").replace(/\s*\n\s*/g, " ").replace(/^\s*(#{1,6}\s+|>\s*|[-*+]\s+|\d+[.)]\s+)/, "");
    return X.mdToHtml(t).replace(/^<p>([\s\S]*)<\/p>$/, "$1") || esc(t);
  }
  // 回答裡的標題換成一般的粗體段落：不會比教材的標題大，目錄也不會把它當成小節。
  // 連結（[文字](網址)、<網址>、直接寫的 http(s) 網址）可以點，在新分頁打開
  function bodyHtml(md) {
    return X.mdToHtml(md || "", { links: true }).replace(/<(\/?)h([1-6])>/g, function (s, close, n) { return close ? "</div>" : '<div class="qa-h qa-h' + n + '">'; });
  }
  function dateOf(t) { var d = new Date(t); return d.getFullYear() + "/" + (d.getMonth() + 1) + "/" + d.getDate(); }
  // 數學式用網頁的 MathJax 排（還沒載入好就等它）；排好再交給 nav.js 調整短公式和手機上的表格
  var waiting = [];
  function settle(el) { if (window.CGEP_LAYOUT) { try { window.CGEP_LAYOUT(el); } catch (e) {} } }
  function typeset(el) {
    if (!el) return;
    if (!el.querySelector(".arithmatex")) { settle(el); return; }
    var MJ = window.MathJax;
    if (MJ && MJ.typesetPromise && MJ.startup && MJ.startup.document) MJ.typesetPromise([el]).then(function () { settle(el); }, function () {});
    else waiting.push(el);
  }
  document.addEventListener("cgep:mathjax", function () { waiting.splice(0).forEach(typeset); });
  function find(k) {
    var all = document.querySelectorAll("details.qa");
    for (var i = 0; i < all.length; i++) if (all[i].dataset.key === k) return all[i];
    return null;
  }
  function render(k, open) {
    var v = items[k], blk = v && resolve(v.a);
    if (!blk) return null;
    var d = document.createElement("details");
    d.className = "qa";
    d.dataset.key = k;
    d.dataset.c = v.c || 0;
    d.innerHTML = '<summary><span class="qa-ico" aria-hidden="true">' + I("qmark") + '</span><span class="qa-q"></span>' +
      '<span class="qa-chev" aria-hidden="true">' + I("chevron") + '</span></summary><div class="qa-body"></div>';
    d.querySelector(".qa-q").innerHTML = titleHtml(v.q);
    d._qaBlock = blk;
    // 同一段下面有好幾則：照建立的先後排
    var n = blk.nextElementSibling;
    while (n && n.classList.contains("qa") && (+n.dataset.c || 0) <= (v.c || 0)) n = n.nextElementSibling;
    blk.parentNode.insertBefore(d, n);
    d.addEventListener("toggle", function () { if (d.open) fill(d); });
    if (open) d.open = true;
    typeset(d.querySelector("summary"));
    return d;
  }
  function btn(act, icon, label) {
    return '<button type="button" data-qa="' + act + '">' + I(icon) + "<span>" + label + "</span></button>";
  }
  // 第一次打開才排回答（很長的回答、數學式不會拖慢開頁面）
  function fill(d) {
    var b = d.querySelector(".qa-body"), v = items[d.dataset.key];
    if (!v || b.dataset.done) return;
    b.dataset.done = "1";
    b.innerHTML = '<div class="qa-md">' + (bodyHtml(v.md) || '<p class="qa-empty">（這個檔案只有問題，沒有回答）</p>') + "</div>" +
      '<div class="qa-foot"><span class="qa-src">' + esc(v.name || "") + (v.c ? "・" + dateOf(v.c) : "") + "</span>" +
      '<span class="qa-acts">' + btn("edit", "edit", "改問題") + btn("move", "move", "移動") + btn("del", "trash", "刪除") + btn("fold", "chevron", "收起") + "</span></div>";
    typeset(b);
  }
  function renderAll() {
    var open = {};
    Array.prototype.forEach.call(document.querySelectorAll("details.qa"), function (d) { if (d.open) open[d.dataset.key] = 1; d.remove(); });
    Object.keys(items).sort(function (a, b) { return (items[a].c || 0) - (items[b].c || 0); }).forEach(function (k) { render(k, open[k]); });
  }
  // 剛放好、剛移過去的：捲到看得到的地方，外框亮一下
  function flash(d) {
    if (!d) return;
    d.classList.remove("qa-new");
    void d.offsetWidth;
    d.classList.add("qa-new");
    var r = d.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight - 20) d.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(function () { d.classList.remove("qa-new"); }, 1800);
  }

  /* ---------- 訊息（跟手寫板一樣的樣式） ---------- */
  var toastEl = null, toastTimer = 0;
  function say(t) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "ink-toast"; toastEl.setAttribute("role", "status"); body.appendChild(toastEl); }
    clearTimeout(toastTimer);
    toastEl.textContent = t;
    toastEl.classList.add("on");
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 4500);
  }
  function save(k, v) { return DB.put(k, v).catch(function () { say("存不了：這個瀏覽器不能存資料（可能是無痕模式），關掉頁面就會消失"); }); }

  /* ---------- 選位置：點一下段落 ---------- */
  var placing = null, bar = null, hot = null;
  function setHot(b) { if (hot) hot.classList.remove("qa-hot"); hot = b; if (b) b.classList.add("qa-hot"); }
  function startPlacing(p) {
    placing = p;
    body.classList.add("qa-placing");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "qa-bar";
      bar.setAttribute("role", "status");
      body.appendChild(bar);
      bar.addEventListener("click", function (e) { if (e.target.closest("button")) stopPlacing(); });
    }
    var what = p.mode === "move" ? "這則問答會移到那一段的下面" :
      p.list.length > 1 ? p.list.length + " 則問答會放在那一段的下面" : "「" + plain(p.list[0].q).slice(0, 40) + "」會放在那一段的下面";
    bar.innerHTML = '<span class="qa-bar-t"><b>點一下要放的段落</b><small>' + esc(what) + '</small></span><button type="button">取消</button>';
    bar.hidden = false;
  }
  function stopPlacing() {
    placing = null;
    body.classList.remove("qa-placing");
    if (bar) bar.hidden = true;
    setHot(null);
  }
  // 只攔文章裡的點擊（目錄、頁首、右下角按鈕照常能用，可以先換單元再點）
  document.addEventListener("click", function (e) {
    if (!placing || !e.target.closest || !e.target.closest("article")) return;
    e.preventDefault();
    e.stopPropagation();
    var b = blockAt(e.target);
    if (!b) return;                        // 點到手寫板之類的：繼續等
    var p = placing;
    stopPlacing();
    if (p.mode === "move") moveTo(p.key, b); else addAll(p.list, b);
  }, true);
  document.addEventListener("pointerdown", function (e) { if (placing && e.target.closest && e.target.closest("article")) setHot(blockAt(e.target)); }, true);
  ["pointerup", "pointercancel", "scroll"].forEach(function (ev) { window.addEventListener(ev, function () { if (hot) setHot(null); }, { passive: true, capture: true }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && placing) stopPlacing(); });

  function addAll(list, b) {
    var a = anchorOf(b), now = Date.now(), first = null;
    list.forEach(function (it, i) {
      var c = now + i, k = PREFIX + c.toString(36) + Math.random().toString(36).slice(2, 6);
      var v = { v: 1, qa: 1, t: c, c: c, a: a, q: it.q, md: it.md, name: it.name };
      items[k] = v;
      var d = render(k, false);
      if (!first) first = d;
      save(k, v);
    });
    flash(first);
  }
  function moveTo(k, b) {
    var v = items[k];
    if (!v) return;
    v.a = anchorOf(b);
    v.t = Date.now();
    var old = find(k), open = !!(old && old.open);
    if (old) old.remove();
    var d = render(k, open);
    save(k, v);
    flash(d);
  }

  /* ---------- 選檔案 ---------- */
  // 不設 accept：有些手機的檔案選擇器認不得 .md，設了反而選不到
  var input = document.createElement("input");
  input.type = "file";
  input.multiple = true;
  input.hidden = true;
  input.setAttribute("aria-hidden", "true");
  body.appendChild(input);
  function readQA(f) {
    if (f.size > MAX) { say(f.name + " 太大（超過 300 KB），請分成幾個小一點的 .md"); return Promise.resolve(null); }
    if (/^image\//.test(f.type || "")) { say(f.name + " 是圖片：問答只能放 .md 或 .txt 的文字檔"); return Promise.resolve(null); }
    return f.text().then(function (t) {
      if (/\u0000/.test(t)) throw new Error("binary");
      var r = splitQA(t, f.name);
      r.name = f.name || "問答.md";
      return r;
    }).catch(function () { say("讀不出 " + (f.name || "這個檔案") + "：請選 .md 或 .txt 的文字檔"); return null; });
  }
  input.addEventListener("change", function () {
    var files = Array.prototype.slice.call(input.files || []);
    input.value = "";
    if (!files.length) return;
    Promise.all(files.map(readQA)).then(function (list) {
      list = list.filter(Boolean);
      if (list.length) startPlacing({ mode: "new", list: list });
    });
  });
  function pick() { stopPlacing(); input.click(); }

  /* ---------- 問答下面的按鈕 ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("details.qa .qa-foot button[data-qa]");
    if (!b) return;
    var d = b.closest("details.qa"), k = d.dataset.key, v = items[k], act = b.dataset.qa;
    if (!v) return;
    if (act === "fold") {
      d.open = false;
      var top = d.getBoundingClientRect().top, hdr = document.querySelector("header.top");
      var line = hdr ? hdr.getBoundingClientRect().bottom + 8 : 8;
      if (top < line) window.scrollBy(0, top - line);
    } else if (act === "move") {
      startPlacing({ mode: "move", key: k });
    } else if (act === "del") {
      var lab = b.querySelector("span");
      if (!b.classList.contains("arm")) {
        b.classList.add("arm");
        lab.textContent = "再按一次刪除";
        setTimeout(function () { if (b.isConnected) { b.classList.remove("arm"); lab.textContent = "刪除"; } }, 4000);
        return;
      }
      delete items[k];
      d.remove();
      DB.remove(k, Date.now()).catch(function () {});
    } else if (act === "edit") {
      var box = d.querySelector(".qa-body");
      if (box.querySelector(".qa-edit")) return;
      var f = document.createElement("form");
      f.className = "qa-edit";
      f.innerHTML = '<input type="text" maxlength="300" aria-label="問題"><button type="submit">儲存</button><button type="button" data-x>取消</button>';
      var inp = f.querySelector("input");
      inp.value = v.q || "";
      box.insertBefore(f, box.firstChild);
      inp.focus();
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = inp.value.trim();
        if (q && q !== v.q) {
          v.q = q;
          v.t = Date.now();
          d.querySelector(".qa-q").innerHTML = titleHtml(q);
          typeset(d.querySelector("summary"));
          save(k, v);
        }
        f.remove();
      });
      f.querySelector("[data-x]").addEventListener("click", function () { f.remove(); });
    }
  });

  /* ---------- 讀出這一頁的問答；別台裝置改了（同步下來）、換帳號時重新放 ---------- */
  function load(keys) {
    return Promise.all(keys.map(function (k) {
      return DB.get(k).then(function (v) { if (v && v.qa) items[k] = v; else delete items[k]; }, function () {});
    }));
  }
  function mine(k) { return String(k).indexOf(PREFIX) === 0; }
  DB.keys().then(function (ks) {
    if (ks) return load(ks.filter(mine));
    return DB.pads().then(function (all) { Object.keys(all).filter(mine).forEach(function (k) { if (all[k] && all[k].qa) items[k] = all[k]; }); });
  }).then(renderAll, function () {});
  document.addEventListener("cgep:ink-remote", function (e) {
    var ks = ((e.detail && e.detail.keys) || []).filter(mine);
    if (ks.length) load(ks).then(renderAll);
  });

  // 右下角的問號按鈕（nav.js 做好的那排按鈕裡，放在「目錄」上面）；選位置時再按一次＝取消
  document.addEventListener("DOMContentLoaded", function () {
    var fab = document.querySelector(".fab"), b = document.createElement("button");
    b.type = "button";
    b.className = "fab-qa";
    b.setAttribute("aria-label", "插入問答（.md 檔）");
    b.title = "插入問答（.md 檔）";
    b.innerHTML = I("question");
    b.addEventListener("click", function () { if (placing) stopPlacing(); else pick(); });
    if (fab) fab.insertBefore(b, fab.querySelector(".fab-toc")); else { b.classList.add("qa-solo"); body.appendChild(b); }
  });

  return { splitQA: splitQA, items: items, resolve: resolve };   // 測試用
})();
