"""把 notes/src/*.md 轉成 notes/*.html。

用法：python3 tools/build_notes.py
需要：pip install markdown pymdown-extensions beautifulsoup4（最後一個是檢查題目 id 用的，沒裝就跳過檢查）
每次改了 notes/assets 的程式或重新產生 data/ 的行程資料，也要跑一次，網頁上的 ?v= 版本號才會更新。
Markdown 語法：
  - 數學：$...$、$$...$$
  - 例題框：!!! example "標題"（內容縮排 4 格）
  - 重點框：!!! key "標題"；陷阱框：!!! trap "標題"
  - 小考答案（可折疊、可記錄對錯）：??? quiz "看答案"（內容縮排 4 格）
  - 標題錨點：## 單元 1：計數 {#u1}
"""
import hashlib, pathlib, re, sys, html
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "notes" / "src"
OUT = ROOT / "notes"

PAGES = [
    ("method", "學習方法"),
    ("discrete", "離散數學"),
    ("la", "線性代數"),
    ("os", "作業系統"),
    ("ds", "資料結構"),
    ("arch", "計算機結構"),  # 116 年起甲組不考，教材留著
]

TEMPLATE = (ROOT / "tools" / "notes_template.html").read_text(encoding="utf-8")

# 每次更新後，瀏覽器一定載入新版的程式和樣式：網址加上 ?v=檔案內容的雜湊（內容沒變，網址就不變，照樣用快取）
_ASSET = re.compile(r'((?:src|href)=")((?:notes/)?(?:assets|data)/[^"?#]+?)(?:\?v=[0-9a-f]+)?(")')


def bust(text, base):
    def rep(m):
        f = base / m.group(2)
        if not f.is_file():
            return m.group(0)
        return f"{m.group(1)}{m.group(2)}?v={hashlib.sha1(f.read_bytes()).hexdigest()[:8]}{m.group(3)}"
    return _ASSET.sub(rep, text)


# 一次只顯示一個單元的頁面（學習方法頁不用切）
SPLIT = {"discrete", "la", "arch", "os", "ds"}

# 內文裡的 ✓ ✗ ★ 換成自己畫的 SVG 圖示（手機上 emoji 字型長得不一樣）
_SVG = ('<svg class="ico {cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" '
        'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">{d}</svg>')
ICONS = {
    "✓": ("ico-ok", '<path d="M5 12.5l4.5 4.5L19 7.5"/>', "對"),
    "✗": ("ico-no", '<path d="M7 7l10 10M17 7L7 17"/>', "錯"),
    "★": ("ico-star", '<path d="M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.7l5.4-.8z" fill="currentColor" stroke-width="1.2"/>', ""),
}
_SKIP = re.compile(r'(<(script|pre|code|style)\b.*?</\2>|<(span|div) class="arithmatex">.*?</\3>)', re.S)


def iconize(html_text):
    """把數學式、程式碼以外的 ✓ ✗ ★ 換成 SVG。"""
    out, last = [], 0
    for m in _SKIP.finditer(html_text):
        out.append(_icon_text(html_text[last:m.start()]))
        out.append(m.group(0))
        last = m.end()
    out.append(_icon_text(html_text[last:]))
    return "".join(out)


def _icon_text(s):
    for ch, (cls, d, label) in ICONS.items():
        svg = _SVG.format(cls=cls, d=d)
        if label:
            svg = svg.replace('aria-hidden="true"', f'role="img" aria-label="{label}"')
        s = s.replace(ch, svg)
    return s


# 考古題原題的程式（```c-ln 圍起來）：照考卷從 1 開始編行號。每行是一個 block span，
# 行首的空白改成左邊距（--i ＝ 空白數，CSS 在 .en-q pre.code-ln），手機換行時接續的部分
# 對齊這一行程式碼的開頭，也不會在縮排後面先斷一行。
# span 之間不能有換行字元，否則 <pre> 裡會多出空行。
_CODE_LN = re.compile(r'<pre class="highlight"><code class="language-c-ln">(.*?)</code></pre>', re.S)


def number_code_lines(html_text):
    def rep(m):
        spans = []
        for n, line in enumerate(m.group(1).rstrip("\n").split("\n"), 1):
            ind = len(line) - len(line.lstrip(" "))
            spans.append(f'<span class="l" style="--i:{ind}"><i>{n}</i>{line[ind:]}</span>')
        return '<pre class="code-ln"><code class="language-c">' + "".join(spans) + "</code></pre>"
    return _CODE_LN.sub(rep, html_text)


# 寫在 admonition 裡（例如英文原題框）的示意圖：縮排的 HTML 不會被當成區塊，
# Markdown 會把整個 <figure> 包進 <p>，這裡把外面那層 <p> 拿掉。
_FIG_IN_P = re.compile(r'<p>(<figure class="fig">(?:(?!</figure>).)*</figure>)</p>', re.S)


def unwrap_figures(html_text):
    return _FIG_IN_P.sub(r"\1", html_text)


def sectionize(body):
    """每個 <h2> 到下一個 <h2> 之前包成一個 <section class="unit">；h1 和開頭介紹併進第一節。"""
    parts = re.split(r'(?=<h2[ >])', body)
    if len(parts) < 3:
        return body
    head, rest = parts[0], parts[1:]
    out = []
    for i, p in enumerate(rest):
        m = re.match(r'<h2[^>]*\bid="([^"]+)"', p)
        sid = m.group(1) if m else f"s{i}"
        if i == 0:
            p = head + p
        out.append(f'<section class="unit" data-unit="{sid}">\n{p}\n</section>')
    return "\n".join(out)

def pad_display_math(text):
    """單行的 $$...$$ 前後補空行，否則在段落或框內會被當成行內數學。"""
    out = []
    lines = text.split("\n")
    for i, line in enumerate(lines):
        s = line.strip()
        is_block = s.startswith("$$") and s.endswith("$$") and len(s) > 4
        if is_block and out and out[-1].strip():
            out.append("")
        out.append(line)
        if is_block and i + 1 < len(lines) and lines[i + 1].strip():
            out.append("")
    return "\n".join(out)


LIQUID = re.compile(r"\{[{%]")


def liquid_guard(slug, text):
    """GitHub Pages 會用 Jekyll（Liquid）讀整個 repo，notes/src/*.md 也在內：
    出現「{{」或「{%」整個網站就部署失敗。公式裡真的需要時，中間加空格寫成「{ {」。"""
    bad = [str(i + 1) for i, line in enumerate(text.split("\n")) if LIQUID.search(line)]
    if bad:
        sys.exit("%s.md 第 %s 行有「{{」或「{%%」：GitHub Pages 的 Jekyll 會當成 Liquid 語法，部署會失敗。"
                 "請在兩個大括號中間加空格，寫成「{ {」。" % (slug, "、".join(bad[:10])))


def build(slug, label):
    raw = (SRC / f"{slug}.md").read_text(encoding="utf-8")
    liquid_guard(slug, raw)
    src = pad_display_math(raw)
    m = re.match(r"^#\s+(.+)\n", src)
    title = m.group(1).strip() if m else label
    md = markdown.Markdown(extensions=[
        "tables", "attr_list", "md_in_html", "admonition", "toc", "fenced_code",
        "pymdownx.details", "pymdownx.arithmatex", "pymdownx.superfences", "sane_lists",
    ], extension_configs={
        "pymdownx.arithmatex": {"generic": True},
        "toc": {"toc_depth": "2-2", "permalink": False},
    })
    body = unwrap_figures(number_code_lines(iconize(md.convert(src))))
    for m in re.finditer(r'<p><figure class="fig">', body):
        print(f"排版警告 {slug}.html：第 {body.count(chr(10), 0, m.start()) + 1} 行的圖被包進段落（前面可能有沒關好的 HTML 或公式裡的 <）")
    split = slug in SPLIT
    if split:
        body = sectionize(body)
    nav = "".join(
        f'<a href="{s}.html"{" aria-current=\"page\"" if s == slug else ""}>{html.escape(l)}</a>'
        for s, l in PAGES
    )
    page = (TEMPLATE.replace("{{TITLE}}", html.escape(title))
                    .replace("{{SLUG}}", slug)
                    .replace("{{SPLIT}}", "1" if split else "0")
                    .replace("{{NAV}}", nav)
                    .replace("{{TOC}}", md.toc)
                    .replace("{{BODY}}", body))
    (OUT / f"{slug}.html").write_text(bust(page, OUT), encoding="utf-8")
    print("built", slug, len(page))

if __name__ == "__main__":
    for slug, label in PAGES:
        if (SRC / f"{slug}.md").exists():
            build(slug, label)
        else:
            print("skip", slug, file=sys.stderr)
    # 行程表首頁也一樣（它載入 notes/assets 的程式和 data/ 的行程資料）
    idx = ROOT / "index.html"
    t = idx.read_text(encoding="utf-8")
    if bust(t, ROOT) != t:
        idx.write_text(bust(t, ROOT), encoding="utf-8")
        print("updated asset versions in index.html")
    sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
    # 原始檔裡會排錯、畫面上露出原始符號的寫法（清單前少空行、縮排不對、表格裡公式的 | ……）：列出來（tools/check_markdown.py）
    import check_markdown
    check_markdown.main()
    # 手寫筆跡和作答紀錄是用題目 id 存的：建完檢查舊題目的 id 有沒有被挪動（tools/check_quiz_ids.py）
    import check_quiz_ids
    sys.exit(check_quiz_ids.main())
