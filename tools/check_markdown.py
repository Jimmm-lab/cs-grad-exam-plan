"""檢查教材原始檔（notes/src/*.md）裡「Python-Markdown 會排錯、畫面上會露出原始符號」的寫法。
build_notes.py 建完會跑一次；有問題只列出來（不擋建置），也可以單獨執行：python3 tools/check_markdown.py

查的東西（都是真的出過問題的寫法）：
- 段落下一行直接接清單，中間沒有空行：清單不會成立，「- 某某」變成接在段落後面的文字
- 清單縮排不是 4 的倍數（例如編號清單底下的小清單只縮 3 格）：小清單變成上一行的文字，或層次排錯
- 段落下一行直接接提示框（!!!、???）或表格、表格下一行直接接文字
- 表格裡的公式有 |（例如 |E|）：會被當成格子的分隔線，後半格的內容整個不見
- $ 公式開頭後面或結尾前面有空白（例如 $\\lt $）：不會被當成公式，畫面上直接看到 $
- 提示框標題裡寫 \\"：反斜線不會被拿掉，畫面上看得到
- **粗體** 裡有單獨一個 *（例如 **B*-tree**）：粗體會配錯，畫面上露出星號
- $ 公式裡 < 後面直接接字母（例如 $0<A<1$）：會被當成 HTML 標籤，後面的圖、段落整個排錯
"""
import pathlib
import re
import sys

SRC = pathlib.Path(__file__).resolve().parent.parent / "notes" / "src"
LIST = re.compile(r'^(\s*)([-*+]|\d+[.)])\s+\S')
FENCE = re.compile(r'^\s*(```|~~~)')
ADM = re.compile(r'^\s*(!!!|\?\?\?\+?)\s')
DOLLAR = re.compile(r'(?<![\\$])\$(?!\$)([^$\n]+?)(?<!\\)\$(?!\$)')


def indent(s):
    return len(s) - len(s.lstrip(' '))


def table_cells(row):
    """照 Python-Markdown 的規則切表格的一列：反斜線跳脫的 | 和反引號裡的 | 不算分隔。"""
    s = row.strip()
    if s.startswith('|'):
        s = s[1:]
    if s.endswith('|') and not s.endswith('\\|'):
        s = s[:-1]
    cells, cur, i, tick = [], '', 0, 0
    while i < len(s):
        c = s[i]
        if c == '\\' and i + 1 < len(s):
            cur += s[i:i + 2]
            i += 2
            continue
        if c == '`':
            n = len(s[i:]) - len(s[i:].lstrip('`'))
            tick = n if tick == 0 else (0 if tick == n else tick)
            cur += s[i:i + n]
            i += n
            continue
        if c == '|' and not tick:
            cells.append(cur)
            cur = ''
        else:
            cur += c
        i += 1
    cells.append(cur)
    return cells


def pipe_in_math(row):
    """表格的一列裡，$...$ 公式中間有 | 的公式（每個公式只算一次）。"""
    hits, i, inm, tick, start = [], 0, False, False, 0
    while i < len(row):
        c = row[i]
        if c == '\\' and i + 1 < len(row):
            i += 2
            continue
        if c == '`' and not inm:
            tick = not tick
        elif c == '$' and not tick:
            if row[i:i + 2] == '$$':
                i += 2
                continue
            inm, start = (True, i) if not inm else (False, start)
        elif c == '|' and inm and not (hits and hits[-1][0] == start):
            hits.append((start, row[start:i + 12]))
        i += 1
    return [h for _, h in hits]


def star_in_bold(line):
    """**粗體** 裡面有單獨一個 *（例如 **B*-tree**）：粗體會配錯，畫面上露出星號。"""
    s = re.sub(r'`[^`]*`', '', line)
    s = re.sub(r'(?<![\\$])\$(?!\$)[^$\n]+?\$', '', s)
    s = re.sub(r'\*\*\*([^*\n]+?)\*\*\*', r'\1', s)   # ***粗斜體*** 是正常的寫法
    return [m.group(0) for m in re.finditer(r'(?<!\\)\*\*(.+?)(?<!\\)\*\*', s)
            if re.search(r'(?<![\\*])\*(?!\*)', m.group(1))]


def check_block(block, out):
    """一段（空行之間的幾行）裡的清單、提示框、表格接法。"""
    first = block[0][1]
    fi = indent(first)
    first_is_list = bool(LIST.match(first))
    first_is_table = first.strip().startswith('|')
    prev = first
    for k, (no, t) in enumerate(block[1:], 1):
        m = LIST.match(t)
        p = prev.strip()
        # 前一行是標題、提示框開頭或 HTML 標籤的話，Markdown 會自己斷開，不算
        prev_ok = p.startswith('#') or ADM.match(prev) or p.startswith('<') or p.endswith('>')
        # 前面已經有同層或外層的清單項目：這是清單裡的下一項或小清單，沒問題
        in_list = any(LIST.match(x) and indent(x) <= indent(t) for _, x in block[:k])
        # 段落比清單縮得深：段落是上一個清單項目的續行，後面接的是下一項，也沒問題
        if m and not (first_is_list or in_list or prev_ok or first_is_table) and fi <= indent(t) <= fi + 3:
            out.append((no, "段落下一行直接接清單（中間要空一行）", t))
        if ADM.match(t) and indent(t) <= fi + 3:
            out.append((no, "段落下一行直接接提示框（中間要空一行）", t))
        if (not first_is_table and t.strip().startswith('|') and not p.startswith('|')
                and indent(t) <= fi + 3 and not prev_ok and not m):
            out.append((no, "段落下一行直接接表格（中間要空一行）", t))
        if first_is_table and not t.strip().startswith('|') and indent(t) <= fi:
            out.append((no, "表格下一行直接接文字（中間要空一行）", t))
        prev = t
    for no, t in block:
        if LIST.match(t) and indent(t) % 4:
            out.append((no, "清單縮了 %d 格（一層要縮 4 格）" % indent(t), t))


def check_file(path):
    lines = path.read_text(encoding="utf-8").split("\n")
    out, block, infence = [], [], False
    for no, t in enumerate(lines, 1):
        if FENCE.match(t):
            if block:
                check_block(block, out)
            block, infence = [], not infence
            continue
        if infence:
            continue
        if not t.strip():
            if block:
                check_block(block, out)
            block = []
            continue
        block.append((no, t))
        s = t.strip()
        if s.startswith('|'):
            for h in pipe_in_math(s):
                out.append((no, "表格裡的公式有 |（會切斷格子，改用 \\lvert \\rvert 或 \\mid）", h))
        if ADM.match(t) and '\\"' in t:
            out.append((no, "提示框標題裡的 \\\" 會露出反斜線（直接寫 \"）", s))
        for b in star_in_bold(t):
            out.append((no, "粗體裡有單獨的 *（寫成 \\*）", b))
        for m in DOLLAR.finditer(t):
            body = m.group(1)
            if (body[:1].isspace() or body[-1:].isspace()) and re.search(r'\\[a-zA-Z]|[\^_{}=]', body):
                out.append((no, "$ 公式的開頭或結尾有空白，不會被當成公式", m.group(0)))
            if re.search(r'<[A-Za-z/!?]', body):
                out.append((no, "公式裡 < 後面直接接字母，會被當成 HTML 標籤（改寫成 \\lt）", m.group(0)))
    if block:
        check_block(block, out)
    # 表格的一列比表頭多出來的格子：Markdown 會直接丟掉
    i = 0
    while i < len(lines) - 1:
        a, b = lines[i].strip(), lines[i + 1].strip()
        if a.startswith('|') and re.match(r'^\|?\s*:?-{3,}', b):
            n, j = len(table_cells(a)), i + 2
            while j < len(lines) and lines[j].strip().startswith('|'):
                if len(table_cells(lines[j])) > n:
                    out.append((j + 1, "表格這一列的格子比表頭多，多的會不見", lines[j]))
                j += 1
            i = j
        else:
            i += 1
    return sorted(set(out))


def main():
    total = 0
    for path in sorted(SRC.glob("*.md")):
        for no, why, text in check_file(path):
            print(f"排版警告 {path.name}:{no}：{why}｜{text.strip()[:70]}")
            total += 1
    if not total:
        print("排版檢查通過：沒有會露出原始符號的寫法")
    return total


if __name__ == "__main__":
    sys.exit(1 if main() else 0)
