# 資料結構：從中山考古題學

「作業系統與資料結構」的另一半。中山的資料結構題目有一個很明顯的特色：**每年第 1 題都是「這段 C 程式印出什麼」**，其他題目則是要你**手動模擬**排序、樹、雜湊、圖的演算法。這份教材把 100–115 年的資結題目（108、109 留作模考）全部拆進各單元，所有程式題的答案都實際編譯執行驗證過。

!!! key "看不懂的時候"
    1. 先讀單元開頭的「觀念課」（每個單元的第 0 節）：用比喻和小例子把每種情況列出來，再推出公式。讀完先做觀念課最後的「換你試試」。
    2. 還是不懂：照[學習方法頁的範本](method.html#ai)問 Gemini 這類 AI 家教，或看[中文開放式課程影片](method.html#videos)。
    3. 懂了以後回來做該單元的小考，確認自己真的會寫。

## 0. 中山資結怎麼考 {#u0}

| 主題 | 111 | 112 | 113 | 114 | 115 |
|---|---|---|---|---|---|
| C 程式追蹤（指標、位元運算、遞迴） | [Q1](#ex-111-q1a)（15%） | [Q1](#ex-112-q1a)（15%） | [Q1](#ex-113-q1a)（15%） | [Q1](#ex-114-q1)（15%） | [Q5](#ex-115-q5a)（10%） |
| 排序 | [Q4](#ex-111-q4) heap sort | [Q2](#ex-112-q2) insertion | [Q3](#ex-113-q3) 穩定性 | [Q2](#ex-114-q2) radix | [Q9](#ex-115-q9) 複雜度 |
| 樹（BST、heap、AVL、走訪、optimal BST） | [Q3](#ex-111-q3), [Q4](#ex-111-q4) | [Q3](#ex-112-q3) | — | [Q3](#ex-114-q3) | [Q6](#ex-115-q6) |
| 遞迴計數與 DP（Catalan、硬幣、鋪磚、陣列規律） | [Q2](#ex-111-q2) | [Q4](#ex-112-q4) | [Q2](#ex-113-q2), [Q4](#ex-113-q4) | [Q4](#ex-114-q4) | — |
| 雜湊 | — | — | — | — | [Q7](#ex-115-q7) |
| 圖（MST） | — | — | — | — | [Q8](#ex-115-q8) |

!!! key "一句話重點"
    資結題不考你「寫程式」，考你**一步一步模擬**。準備方法是：每個演算法都要能在紙上畫出每一步的狀態，而且畫得又快又不會錯。

**100–110 年還常考的題型**（108、109 留作模考，不列）：

| 題型 | 年份 | 教材 |
|---|---|---|
| C 程式追蹤（位元運算、指標、遞迴） | 102、106、110 | [單元 1](#u1) |
| 運算式：前序、中序、後序互換，用 stack 求值 | 100、102、103、104、106、107 | [3.5](#u3-expr) |
| 二元樹：BST、AVL、heap、由走訪畫回樹 | 100、102、110 | [2.3](#u2-3)、[單元 3](#u3) |
| BFS、DFS 的走訪順序，由 BFS＋DFS 畫回樹 | 103、104、105、107 | [5.2](#u5-bfs) |
| 最小生成樹（Prim、Kruskal） | 101、104、105 | [5.1](#u5-1) |
| 雜湊：依序插入（linear probing、rehash） | 100、110 | [4.1](#u4-1) |
| 雜湊的理論（chaining、universal、perfect hashing） | 103、104、105 | [4.2](#u4-theory) |
| Huffman 編碼 | 101、102 | [3.6](#u3-huff) |
| 紅黑樹、B-tree、binomial／Fibonacci heap | 101、103、104、105、107 | [單元 7](#u7) |
| 比較排序的下界、quicksort 的分析、解遞迴式 | 101、104、105、106、107 | [2.5](#u2-theory) |
| treap（BST 加上 heap） | 103 | [7.5](#u7-treap) |

**每一年的每一題在哪裡**（點題號跳到英文原題和解法；108、109 留作模考，不列）：

- **100**：[Q5](#ex-100-q5) max heap、[Q6](#ex-100-q6) 雜湊 linear probing、[Q7](#ex-100-q7) 運算式樹
- **101**：[Q7](#ex-101-q7) 排序的複雜度、[Q8](#ex-101-q8) Huffman、[Q9](#ex-101-q9) B-tree 插入、[Q10](#ex-101-q10) 最小生成樹
- **102**：Q1 複選題（[(1)](#ex-102-q1-1) BST、[(2)](#ex-102-q1-2) AVL、[(3)](#ex-102-q1-3) stack、[(4)](#ex-102-q1-4) 二元搜尋、[(5)](#ex-102-q1-5) 運算式）、[Q2](#ex-102-q2) C 程式、[Q3](#ex-102-q3) two-way insertion sort、[Q4](#ex-102-q4) Huffman
- **103**：[Q6](#ex-103-q6) 紅黑樹、Q7（[(1)](#ex-103-q7-1) 由 BFS＋DFS 畫回樹、[(2)](#ex-103-q7-2) 後序式）、[Q8](#ex-103-q8) treap、[Q9](#ex-103-q9) 雜湊、[Q10](#ex-103-q10) binomial／Fibonacci heap
- **104**：[Q1](#ex-104-q1) 比較排序的下界、Q2（[(1)(2)](#ex-104-q2-2) 前序式、[(3)](#ex-104-q2-3) chaining）、[Q3](#ex-104-q3) BFS／DFS／Prim、Q4（[(1)](#ex-104-q4-1) binomial tree、[(2)](#ex-104-q4-2) Fibonacci heap、[(3)](#ex-104-q4-3) B-tree）
- **105**：Q5（[(1)](#ex-105-q5-1) universal hashing、[(2)](#ex-105-q5-2) binomial heap）、[Q6](#ex-105-q6-3) BST／heap／quicksort、Q7（[(1)(2)](#ex-105-q7-2) 紅黑樹的高度、[(3)](#ex-105-q7-3) B-tree 的變形）、[Q8](#ex-105-q8) BFS／DFS／MST
- **106**：[Q6](#ex-106-q6) 指標、[Q7](#ex-106-q7) Ackermann 函數、[Q8](#ex-106-q8) 解遞迴式、[Q9](#ex-106-q9) quicksort、[Q10](#ex-106-q10) 運算式
- **107**：Q5（[(1)](#ex-107-q5-1) 由 BFS＋DFS 畫回樹、[(2)](#ex-107-q5-2) 後序式、[(5)](#ex-107-q5-5) quicksort 最壞）、Q6（[(1)](#ex-107-q6-1) B-tree 的高度、[(2)](#ex-107-q6-2) B\*-tree、[(3)](#ex-107-q6-3) binomial tree）、[Q7](#ex-107-q7) 是非題
- **110**：[Q6](#ex-110-q6) 位元運算、[Q7](#ex-110-q7) 走訪、[Q8](#ex-110-q8) rehash、[Q9](#ex-110-q9) AVL
- **111**：Q1 C 程式（[(a)](#ex-111-q1a)、[(b)](#ex-111-q1b)）、[Q2](#ex-111-q2) stack 輸出、[Q3](#ex-111-q3) BST 刪除、[Q4](#ex-111-q4) heap sort
- **112**：Q1 C 程式（[(a)](#ex-112-q1a)、[(b)](#ex-112-q1b)）、[Q2](#ex-112-q2) insertion sort、[Q3](#ex-112-q3) optimal BST、[Q4](#ex-112-q4) 郵票組合
- **113**：Q1 C 程式（[(a)](#ex-113-q1a)、[(b)](#ex-113-q1b)）、[Q2](#ex-113-q2) 陣列的規律、[Q3](#ex-113-q3) 穩定排序、[Q4](#ex-113-q4) 方塊切法
- **114**：[Q1](#ex-114-q1) C 程式、[Q2](#ex-114-q2) radix sort、[Q3](#ex-114-q3) AVL、[Q4](#ex-114-q4) 括號 Catalan
- **115**：Q5 C 程式（[(a)](#ex-115-q5a)、[(b)](#ex-115-q5b)）、[Q6](#ex-115-q6) 走訪、[Q7](#ex-115-q7) double hashing、[Q8](#ex-115-q8) Prim、[Q9](#ex-115-q9) 排序的複雜度

**變化題**：考古題下面的綠色框是「變化題」，用同一個觀念、換了數字或條件，題目一樣用英文；程式題的輸出都用 gcc 實際編譯執行過。是非題和選擇題直接點選項就會對答案；其他題可以按「手寫作答」寫在題目下面，做完再打開「看答案」，按「答對了」或「答錯了，記錯題」記下來。答錯的題目會列在目錄裡「本頁小考」的錯題清單。各單元的「考古題變化題」那一節還有更多中文的變化題。

**建議讀的順序**：單元 1 C 程式追蹤 → 2 排序 → 3 樹 → 4 雜湊 → 5 圖 → 6 遞迴計數與 DP → 7 進階資料結構。

## 單元 1：C 程式追蹤 {#u1}

!!! key "一句話重點"
    追蹤程式時**畫表格**：每一行是一步，每一欄是一個變數或陣列元素。遞迴就畫**呼叫樹**，標出每次呼叫印了什麼、回傳什麼。

### 1.0 觀念課：把記憶體畫成一排格子 {#u1-0}

#### 陣列與指標

記憶體是一排有編號的格子。`int a[4] = {10, 20, 30, 40};` 佔了連續 4 格：

| | a[0] | a[1] | a[2] | a[3] |
|---|---|---|---|---|
| 值 | 10 | 20 | 30 | 40 |

**指標就是「存放格子編號的變數」**。`int *p = &a[1];` 表示 p 指向 a[1] 那一格。

- `*p` ＝ p 指的那格的值 ＝ 20
- `p + 2` ＝ 往後數 2 格（是 2 個 int，不是 2 個 byte）→ 指向 a[3]，`*(p+2)` ＝ 40
- `p[1]` 就是 `*(p+1)` ＝ a[2] ＝ 30
- `p - a` ＝ 兩個指標差幾格 ＝ 1

<figure class="fig">
<svg viewBox="0 0 360 172" role="img" aria-label="陣列 a 的四格在位址 1000、1004、1008、1012，值是 10、20、30、40。p 存的是 1004，指向 a[1]；p+2 是 1012，指向 a[3]，因為一個 int 佔 4 個 byte。">
<rect class="box" x="60" y="80" width="70" height="40"/>
<text x="95" y="100" text-anchor="middle" dominant-baseline="central">10</text>
<text x="95" y="136" text-anchor="middle" dominant-baseline="central" class="sm mono">a[0]</text>
<text x="95" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">1000</text>
<rect class="fb" x="130" y="80" width="70" height="40"/>
<text x="165" y="100" text-anchor="middle" dominant-baseline="central">20</text>
<text x="165" y="136" text-anchor="middle" dominant-baseline="central" class="sm mono">a[1]</text>
<text x="165" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">1004</text>
<rect class="box" x="200" y="80" width="70" height="40"/>
<text x="235" y="100" text-anchor="middle" dominant-baseline="central">30</text>
<text x="235" y="136" text-anchor="middle" dominant-baseline="central" class="sm mono">a[2]</text>
<text x="235" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">1008</text>
<rect class="fb" x="270" y="80" width="70" height="40"/>
<text x="305" y="100" text-anchor="middle" dominant-baseline="central">40</text>
<text x="305" y="136" text-anchor="middle" dominant-baseline="central" class="sm mono">a[3]</text>
<text x="305" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">1012</text>
<text x="52" y="100" text-anchor="end" dominant-baseline="central" class="mono">a</text>
<text x="52" y="156" text-anchor="end" dominant-baseline="central" class="sm">位址</text>
<rect class="fa" x="112" y="12" width="106" height="32" rx="6"/>
<text x="165" y="28" text-anchor="middle" dominant-baseline="central" class="mono">p = 1004</text>
<line class="arw" x1="165" y1="44" x2="165.0" y2="71.0"/>
<polygon class="ah" points="165.0,80.0 160.0,71.0 170.0,71.0"/>
<rect class="fa" x="246" y="12" width="110" height="32" rx="6"/>
<text x="301" y="28" text-anchor="middle" dominant-baseline="central" class="mono">p+2 = 1012</text>
<line class="arw" x1="305" y1="44" x2="305.0" y2="71.0"/>
<polygon class="ah" points="305.0,80.0 300.0,71.0 310.0,71.0"/>
</svg>
<figcaption>指標存的是「格子的位址」；p＋2 是往後 2 格（2 個 int ＝ 8 bytes），不是位址加 2</figcaption>
</figure>

**為什麼 `p + 2` 是往後 2 格，不是位址加 2？** 編譯器知道 p 指的是 int（4 bytes），所以 `p + 2` 會自動算成位址 $1004+2\times4=1012$。這樣 `p[k]` 才會剛好是「往後第 k 個元素」。

**追蹤指標題的方法**：把每個指標換成「它指向原陣列的第幾格」，之後 `p[k]` 一律換成「原陣列第（那格＋k）格」。

#### 位元運算：對齊後一位一位算

以 6（`0110`）和 3（`0011`）為例：

| 運算 | 規則 | `0110` 和 `0011` | 結果 |
|---|---|---|---|
| `&` AND | 兩個都是 1 才是 1 | `0010` | 2 |
| <code>&#124;</code> OR | 有一個是 1 就是 1 | `0111` | 7 |
| `^` XOR | 不一樣才是 1 | `0101` | 5 |
| `<< 1` | 全部左移一位，等於 ×2 | `1100` | 12 |
| `>> 1` | 全部右移一位，等於 ÷2（取整數） | `0011` | 3 |

`~x` 是每一位反相。因為二補數裡 $x+\sim x=-1$，所以 **`-x` 等於 `~x + 1`**，考題常用這個陷阱。

#### 遞迴：畫出呼叫的過程

```c
void f(int n) {
    if (n == 0) return;
    printf("%d ", n);   // 進去之前印
    f(n - 1);
    printf("%d ", n);   // 回來之後印
}
```

`f(2)` 的過程，用縮排表示「呼叫裡面的呼叫」：

```text
f(2): 印 2
   f(1): 印 1
      f(0): 直接 return
   f(1): 回來，印 1
f(2): 回來，印 2
```

輸出 `2 1 1 2`。**每一層呼叫都有自己的 n**，回來之後 n 還是原本的值。為什麼？每呼叫一次，就在 stack 上疊一塊新的記憶體（stack frame）放這一次的參數和區域變數；return 時把這塊拿掉，回到下面那一塊，裡面的 n 沒被動過：

<figure class="fig">
<svg viewBox="0 0 356 214" role="img" aria-label="呼叫 f(2) 時的 stack：第 1 步只有 f(2)，印 2；第 2 步疊上 f(1)，印 1；第 3 步疊上 f(0)，直接 return；第 4 步 f(0) 拿掉，回到 f(1)，印 1；第 5 步回到 f(2)，印 2。每一層都有自己的 n。">
<rect class="fb" x="4" y="120" width="62" height="36" rx="4"/>
<text x="35.0" y="132" text-anchor="middle" dominant-baseline="central" class="mono">f(2)</text>
<text x="35.0" y="147" text-anchor="middle" dominant-baseline="central" class="sm mono">n=2</text>
<text x="35.0" y="180" text-anchor="middle" dominant-baseline="central">印 2</text>
<text x="35.0" y="204" text-anchor="middle" dominant-baseline="central" class="sm">第 1 步</text>
<rect class="fb" x="74" y="120" width="62" height="36" rx="4"/>
<text x="105.0" y="132" text-anchor="middle" dominant-baseline="central" class="mono">f(2)</text>
<text x="105.0" y="147" text-anchor="middle" dominant-baseline="central" class="sm mono">n=2</text>
<rect class="fc" x="74" y="80" width="62" height="36" rx="4"/>
<text x="105.0" y="92" text-anchor="middle" dominant-baseline="central" class="mono">f(1)</text>
<text x="105.0" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono">n=1</text>
<text x="105.0" y="180" text-anchor="middle" dominant-baseline="central">印 1</text>
<text x="105.0" y="204" text-anchor="middle" dominant-baseline="central" class="sm">第 2 步</text>
<rect class="fb" x="144" y="120" width="62" height="36" rx="4"/>
<text x="175.0" y="132" text-anchor="middle" dominant-baseline="central" class="mono">f(2)</text>
<text x="175.0" y="147" text-anchor="middle" dominant-baseline="central" class="sm mono">n=2</text>
<rect class="fc" x="144" y="80" width="62" height="36" rx="4"/>
<text x="175.0" y="92" text-anchor="middle" dominant-baseline="central" class="mono">f(1)</text>
<text x="175.0" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono">n=1</text>
<rect class="ft" x="144" y="40" width="62" height="36" rx="4"/>
<text x="175.0" y="52" text-anchor="middle" dominant-baseline="central" class="mono">f(0)</text>
<text x="175.0" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono">n=0</text>
<text x="175.0" y="180" text-anchor="middle" dominant-baseline="central">return</text>
<text x="175.0" y="204" text-anchor="middle" dominant-baseline="central" class="sm">第 3 步</text>
<rect class="fb" x="214" y="120" width="62" height="36" rx="4"/>
<text x="245.0" y="132" text-anchor="middle" dominant-baseline="central" class="mono">f(2)</text>
<text x="245.0" y="147" text-anchor="middle" dominant-baseline="central" class="sm mono">n=2</text>
<rect class="fc" x="214" y="80" width="62" height="36" rx="4"/>
<text x="245.0" y="92" text-anchor="middle" dominant-baseline="central" class="mono">f(1)</text>
<text x="245.0" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono">n=1</text>
<text x="245.0" y="180" text-anchor="middle" dominant-baseline="central">印 1</text>
<text x="245.0" y="204" text-anchor="middle" dominant-baseline="central" class="sm">第 4 步</text>
<rect class="fb" x="284" y="120" width="62" height="36" rx="4"/>
<text x="315.0" y="132" text-anchor="middle" dominant-baseline="central" class="mono">f(2)</text>
<text x="315.0" y="147" text-anchor="middle" dominant-baseline="central" class="sm mono">n=2</text>
<text x="315.0" y="180" text-anchor="middle" dominant-baseline="central">印 2</text>
<text x="315.0" y="204" text-anchor="middle" dominant-baseline="central" class="sm">第 5 步</text>
<line class="dash" x1="0" y1="163" x2="356" y2="163"/>
</svg>
<figcaption>每次呼叫疊一塊、return 拿掉一塊；每一塊都有自己的 n</figcaption>
</figure>

**static 變數**不一樣：整個程式只有一份，每次呼叫都看到同一個，而且只在第一次初始化。一般的區域變數每次呼叫都重新建立。

#### 考題最愛的幾個陷阱

| 陷阱 | 例子 | 結果 | 為什麼 |
|---|---|---|---|
| 後置和前置 `++` | `i=5; j=i++;`／`i=5; j=++i;` | j＝5、i＝6／j＝6、i＝6 | 後置先拿舊值去用，再加 1；前置先加 1 再用 |
| `*p++` | p 指向 3，`v=*p++;` | v＝3，之後 p 指向下一格 | 後置 `++` 比 `*` 先結合，等於 `*(p++)`：取的是舊位置的值 |
| 整數除法、`%` | `7/2`、`-7/2`、`-7%3` | 3、−3、−1 | 整數除法往 0 截斷；`%` 的正負號跟著被除數 |
| 短路求值 | `if (a != 0 && b / a > 1)` | a 是 0 時不會算 `b / a` | `&&` 左邊是假就不看右邊；<code>&#124;&#124;</code> 左邊是真就不看右邊 |
| 傳值 | `void sw(int x, int y)` 裡交換 x、y | 呼叫端的變數沒變 | 參數是複製一份；要改呼叫端的變數，要傳指標 `sw(&a, &b)` |
| `sizeof` | `int a[10];`，`sizeof(a)`；傳進函式的 `int *p`，`sizeof(p)` | 40；8（64 位元） | 陣列傳進函式就只剩一個指標 |
| 字元是數字 | `'a' + 1` | 98（就是 'b'） | 字元存的是 ASCII 碼 |
| `=` 和 `==` | `if (x = 0)` | 條件永遠是假，x 還被改成 0 | 指定運算的值就是被指定的值 |
| 參數的計算順序 | `printf("%d %d", f(), f());` | 不一定，gcc 會先算右邊那個 | C 沒有規定參數由左到右算；考題遇到要寫成好幾行 |

!!! read "還不懂？看別人怎麼講"
    - **完整的優先順序表**：cppreference〈[C 運算子優先順序](https://zh.cppreference.com/w/c/language/operator_precedence)〉（中文）。
    - **中文文章**：iThome 鐵人賽[講指標算術的文章](https://ithelp.ithome.com.tw/articles/10369199)：用指標加減存取陣列元素。
    - **自己驗證**：把考古題的程式打進電腦跑一次，是最快抓到「自以為懂」的方法。

#### 換你試試

**T-1.** `6 & 3`、`6 | 3`、`6 ^ 3`、`6 << 1` 各是多少？

??? quiz "看答案"
    先寫成二進位，一位一位對齊：6 ＝ `0110`、3 ＝ `0011`。

    - `6 & 3`：兩個都是 1 的位 → `0010` ＝ **2**
    - `6 | 3`：至少一個是 1 的位 → `0111` ＝ **7**
    - `6 ^ 3`：兩個不一樣的位 → `0101` ＝ **5**
    - `6 << 1`：全部往左移一位 → `1100` ＝ **12**（左移一位就是 ×2）

**T-2.** 上面的 `f(3)` 印出什麼？

??? quiz "看答案"
    照觀念課的縮排畫法，每一層呼叫都有自己的 n：

    ```text
    f(3): 印 3
       f(2): 印 2
          f(1): 印 1
             f(0): 直接 return
          f(1) 回來，印 1
       f(2) 回來，印 2
    f(3) 回來，印 3
    ```

    輸出 `3 2 1 1 2 3`：進去時由大到小印，回來時由小到大印。

**T-3.** `int b[] = {1,3,5,7}; int *q = b + 3;`，`*(q-1)` 和 `q[-3]` 是多少？

??? quiz "看答案"
    q 指向 b[3]。`*(q-1)` ＝ b[2] ＝ 5；`q[-3]` ＝ b[0] ＝ 1。

### 1.1 運算子優先順序 {#u1-1}

中山 110、112、113、115 年都考了位元運算題（102 年也考過位移），優先順序一定要背：

| 優先順序（高 → 低） | 運算子 |
|---|---|
| 1 | `()` `[]` `->` 後置 `++` `--` |
| 2 | 前置 `++` `--`、`!` `~`、一元 `-`、`*`（取值）、`&`（取址）、`sizeof` |
| 3 | `*` `/` `%` |
| 4 | `+` `-` |
| 5 | `<<` `>>` |
| 6 | `<` `<=` `>` `>=` |
| 7 | `==` `!=` |
| 8 | `&` |
| 9 | `^` |
| 10 | <code>&#124;</code> |
| 11 | `&&` |
| 12 | <code>&#124;&#124;</code> |
| 13 | `?:`、指定運算 |

**口訣**：算術（乘除先於加減）→ 位移 → 比較 → `&` → `^` → `|` → 邏輯。

<div id="ex-115-q5a"></div>

!!! example "115 Q5a（5%）"
    <div class="en-q" markdown="1">

    5\. What is printed by each of the following C programs?

    (a) (5%)

    ```c
    int x = 12;
    int y = 25;
    printf("%d\n", x ^ y & ~x | y << 2);
    // ^: bitwise XOR; &: bitwise AND; ~: bitwise NOT; |: bitwise OR; <<: left shift
    ```

    </div>

    **這題在問什麼**　第 5 題問每段 C 程式印出什麼，(b) 在 [1.3](#ex-115-q5b)。(a) 只有一行運算式，註解已經說明每個符號：`^` 是 XOR、`&` 是 AND、`~` 是 NOT（每個位元反過來）、`|` 是 OR、`<<` 是左移（left shift）。式子**沒有加括號**，考的是這五個運算子誰先算。

    **怎麼解**　照上面的優先順序表加括號：一元的 `~` 最先，再來是 `<<`，然後 `&` → `^` → `|`，式子其實是 `(x ^ (y & ~x)) | (y << 2)`。再把 12、25 寫成二進位，一段一段算。

    **詳解**　12 ＝ `01100`，25 ＝ `11001`。

    - `y << 2` ＝ 25 × 4 ＝ 100（`1100100`）
    - `~x` ＝ …11110011，y 只有低 5 位，看低 5 位 `10011` 就好：`y & ~x` ＝ `11001 & 10011` ＝ `10001` ＝ 17
    - `x ^ 17` ＝ `01100 ^ 10001` ＝ `11101` ＝ 29
    - `29 | 100` ＝ `0011101 | 1100100` ＝ `1111101` ＝ 125

    印出 **125**。

<div class="vq" data-qid="v-115-q5a" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q5a.** 同樣是位元運算子的優先順序，改成混進加法和左移。另外 [1.7 考古變化 1](#q-u1-exam-1) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int x = 5;
int y = 14;
printf("%d\n", x << 1 + 1 ^ y & 7 | x);
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先照優先順序加括號：`+` ＞ `<<` ＞ `&` ＞ `^` ＞ `|`。`1 + 1` 先算，所以是 `x << 2`，不是 `(x << 1) + 1`。

    **詳解**

    - 加括號：`((x << (1 + 1)) ^ (y & 7)) | x`。
    - `x << 2` ＝ 5 × 4 ＝ 20（`10100`）。
    - `y & 7` ＝ `1110 & 0111` ＝ `0110` ＝ 6。
    - `20 ^ 6` ＝ `10100 ^ 00110` ＝ `10010` ＝ 18。
    - `18 | 5` ＝ `10010 | 00101` ＝ `10111` ＝ 23。

    gcc 編譯時還會警告「suggest parentheses around '+' inside '<<'」，提醒這種寫法很容易看錯。這段程式用 gcc 實際編譯執行過，輸出 23。

    **答案**：23。

</div>

<div id="ex-112-q1a"></div>

!!! example "112 Q1a（5%）"
    <div class="en-q" markdown="1">

    1\. What are printed by each of the following C program?

    (a) (5%)

    ```c
    int a=40, b=24;
    printf("%d \n",(a&(~b))|((~a)& b));
        // ~: bitwise NOT; &: bitwise AND; |: bitwise OR
    ```

    </div>

    **這題在問什麼**　第 1 題問每段 C 程式印出什麼，(b) 在 [1.3](#ex-112-q1b)。(a) 的式子已經加滿括號，不用管優先順序；要看出 `(a & ~b) | (~a & b)` 這個組合在做什麼。

    **怎麼解**　一個位元一個位元看：`a & ~b` 留下「a 是 1、b 是 0」的位元，`~a & b` 留下「a 是 0、b 是 1」的位元，兩個 OR 起來就是「a、b 不一樣」的位元，也就是 **XOR**。所以直接算 `40 ^ 24`。

    **詳解**　40 ＝ `101000`，24 ＝ `011000`，`101000 ^ 011000` ＝ `110000` ＝ 32 ＋ 16 ＝ 48。

    沒認出是 XOR 也可以照式子算：`a & ~b` ＝ `101000 & 100111` ＝ `100000` ＝ 32，`~a & b` ＝ `010111 & 011000` ＝ `010000` ＝ 16，OR 起來一樣是 48。

    印出 **48**。

<div class="vq" data-qid="v-112-q1a" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q1a.** 同樣是 XOR 的性質，改成用 XOR 交換兩個變數，再加一個位元恆等式。另外 [1.7 考古變化 2](#q-u1-exam-2) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int a = 37, b = 22;
a = a ^ b;
b = a ^ b;
a = a ^ b;
printf("%d %d %d\n", a, b,
       (a & b) + (a | b));
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　XOR 的兩個性質：自己 XOR 自己是 0，XOR 0 不變。三行連起來看 a、b 各變成什麼。最後一項：同一位兩個都是 1 時，`&` 和 `|` 各算到一次；只有一個是 1 時，只有 `|` 算到。所以 `(a & b) + (a | b)` 等於 a ＋ b。

    **詳解**　把原本的值記成 $a_0=37$、$b_0=22$：

    - 第一行：${a=a_0\oplus b_0}$。
    - 第二行：${b=(a_0\oplus b_0)\oplus b_0=a_0}$，b 變成 37。
    - 第三行：${a=(a_0\oplus b_0)\oplus a_0=b_0}$，a 變成 22。

    兩個數交換了，不用暫存變數。最後一項是 ${22+37=59}$。用二進位再算一次：22 ＝ `010110`、37 ＝ `100101`，`&` 是 `000100` ＝ 4，`|` 是 `110111` ＝ 55，加起來 59。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：22 37 59。

</div>

<div id="ex-113-q1a"></div>

!!! example "113 Q1a（5%）"
    <div class="en-q" markdown="1">

    1\. What is printed by each of the following C program?

    (a) (5%)

    ```c
    int d=48;
    printf("%d \n", (d&(-d+1)) + 3); // &: bitwise AND;
    ```

    </div>

    **這題在問什麼**　第 1 題問每段 C 程式印出什麼，(b) 在 [1.3](#ex-113-q1b)。(a) 要算 `(d & (-d+1)) + 3`。負數在電腦裡用**二補數**表示，要先寫出 `-d+1` 的位元，才能跟 d 做 AND。

    **怎麼解**　二補數：`-d` ＝ `~d + 1`（每個位元反過來再加 1）。寫出 `-48`，加 1，跟 48 逐位元 AND，最後加 3。看 8 個位元就夠了：48 更高的位元都是 0，AND 完也是 0。

    **詳解**

    - 48 ＝ `00110000`
    - `-48` ＝ `~48 + 1` ＝ `11001111 + 1` ＝ `11010000`
    - `-48 + 1` ＝ `11010001`
    - `00110000 & 11010001` ＝ `00010000` ＝ 16

    16 ＋ 3，印出 **19**。

    `d & -d` 是「取出最低位的 1」的常用技巧（48 的最低位的 1 是 16）。這題多加了 1：`-48` 的最低位是 0，加 1 只把它變成 1、不會進位；48 的最低位也是 0，所以 AND 的結果還是 16。看到 `+1` 不要急著套公式，自己寫出位元算一次。

<div class="vq" data-qid="v-113-q1a" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q1a.** 同樣是 -d 的補數技巧，改用另外兩個式子：只留最低位的 1、把最低位的 1 以下全部變成 1。另外 [1.7 考古變化 3](#q-u1-exam-3) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int d = 52;
printf("%d %d\n", d & ~(d - 1),
       d ^ (d - 1));
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　d − 1 會把 d 最低位的 1 變成 0、它右邊的 0 全變成 1，左邊不變。拿這個結果跟 d 做 `&`、`^`，看看留下什麼。

    **詳解**

    - 52 ＝ `110100`，d − 1 ＝ 51 ＝ `110011`。
    - `~(d - 1)` 的低 6 位是 `001100`，`d & ~(d - 1)` ＝ `110100 & 001100` ＝ `000100` ＝ 4：只留下最低位的 1。它跟 `d & -d` 一樣，因為 `-d` ＝ `~d + 1` ＝ `~(d - 1)`。
    - `d ^ (d - 1)` ＝ `110100 ^ 110011` ＝ `000111` ＝ 7：最低位的 1 和它右邊的位元都變成 1。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：4 7。

</div>

<div id="ex-110-q6"></div>

!!! example "110 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) What are printed by each of the following program segments?

    (a) (5%)

    ```c
    int a=48;
    printf("%d \n", (a&(-a)) >>2);
    ```

    (b) (5%)

    ```c
    int a=68, b=34, c=25;
    printf("%d %d \n",a^a^a^b^a, (a^b^c^b^a^c^a)+17 ); //^:XOR
    ```

    </div>

    **這題在問什麼**　兩段程式各印出什麼。(a) 先算 `a & (-a)`，再右移 2 位。(b) 程式最後的註解說 `^` 是 XOR（互斥或：兩個位元不同得 1、相同得 0），要算兩串 XOR。

    **怎麼解**　(a) `a & -a` 會取出 a 最低位的那個 1（[113 Q1a](#ex-113-q1a) 用過同一招）；右移 2 位等於除以 4 取整數。(b) 不用把 68、34、25 化成二進位，用 XOR 的三個性質：`x ^ x` ＝ 0、`x ^ 0` ＝ x，而且順序可以任意交換。所以同一個數出現偶數次會全部消掉，出現奇數次會剩下一個。

    **詳解**

    (a)

    - 48 ＝ `00110000`，`-48` ＝ `~48 + 1` ＝ `11001111 + 1` ＝ `11010000`
    - `00110000 & 11010000` ＝ `00010000` ＝ 16
    - `16 >> 2` ＝ 4

    印出 **4**（後面是一個空格再換行）。

    (b)

    - `a^a^a^b^a`：a 出現 4 次，兩兩消掉，剩下 b ＝ **34**。
    - `a^b^c^b^a^c^a`：a 出現 3 次，消掉兩個還剩一個 a；b、c 各 2 次，全部消掉。結果是 a ＝ 68，再加 17 ＝ **85**。

    印出 **34 85**。注意括號：`+` 的優先順序比 `^` 高，沒有括號的話 `c^a+17` 會先算 `a+17`。這題有括號，所以是 XOR 全部算完才加 17。

<div class="vq" data-qid="v-110-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q6.** 同樣是最低位的 1 和 XOR 互相抵消，換數字，三個值一起印。

<div class="en-q" markdown="1">

What is printed by the following program segment?

```c
int a = 72, b = 45, c = 60;
printf("%d %d %d\n",
       (a & (-a)) >> 1,
       a ^ b ^ a ^ c ^ b,
       (c ^ a ^ c ^ b ^ a) - 5);
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　`a & (-a)` 留下 a 最低位的 1。XOR 可以任意交換順序，出現偶數次的變數會互相抵消，剩下出現奇數次的那個。

    **詳解**

    - 72 ＝ `1001000`，最低位的 1 是 8，`8 >> 1` ＝ 4。
    - `a ^ b ^ a ^ c ^ b`：a 兩次、b 兩次都抵消，剩 c ＝ 60。
    - `c ^ a ^ c ^ b ^ a`：c 兩次、a 兩次都抵消，剩 b ＝ 45，減 5 是 40。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：4 60 40。

</div>

### 1.2 指標與陣列 {#u1-2}

`p[i]` 等於 `*(p+i)`。把每個指標換成「它指向原陣列的第幾格」，就不會亂。

<div id="ex-111-q1a"></div>

!!! example "111 Q1a（5%）"
    <div class="en-q" markdown="1">

    1\. What are printed by each of the following C program?

    (a) (5%)

    ```c
    void f(int v[ ], int *w, int *x, int y[ ], int z[ ])
    {
       w[2] += 4;
       printf("%d  %d  %d  %d %d \n", v[0], w[2],x[5],*(y+3),z[2]);
    }
    int main( )
    {
       int e[ ]={10,11,12,13,14,15,16,17,18,19,20};
       f(&e[2]+4, &e[2+4], e, e+4, &e[2]);
    }
    ```

    </div>

    **這題在問什麼**　第 1 題問每段程式印出什麼，(b) 在 [1.3](#ex-111-q1b)。(a) 把同一個陣列 e 的五個位置傳進 f。f 的五個參數 v、w、x、y、z 都是指標：參數寫成 `int v[ ]` 跟 `int *v` 完全一樣。f 先透過 w 改掉陣列裡的一格，再透過五個指標各印一格。

    **怎麼解**　把每個參數換成「它指向 e 的第幾格」：`&e[2]+4` 是 e[2] 的位址再往後 4 格，也就是 e[6]；`e` 就是 e[0]；`e+4` 是 e[4]。之後 `p[k]` 和 `*(p+k)` 都是「往後 k 格」，全部換成 e 的 index 再查值。e[i] 的值剛好是 10 ＋ i。

    **詳解**

    | 參數 | 傳進去的 | 指向 | 所以 `p[k]` 是 |
    |---|---|---|---|
    | v | `&e[2]+4` | e[6] | e[6+k] |
    | w | `&e[2+4]` | e[6] | e[6+k] |
    | x | `e` | e[0] | e[k] |
    | y | `e+4` | e[4] | e[4+k] |
    | z | `&e[2]` | e[2] | e[2+k] |

    `w[2] += 4` 改的是 e[8]：18 變 22。

    - `v[0]` ＝ e[6] ＝ 16
    - `w[2]` ＝ e[8] ＝ 22（剛改過）
    - `x[5]` ＝ e[5] ＝ 15
    - `*(y+3)` ＝ e[7] ＝ 17
    - `z[2]` ＝ e[4] ＝ 14

    印出 **16 22 15 17 14**。數字之間的空白照格式字串，前四個數後面各有兩個空格。

<div class="vq" data-qid="v-111-q1a" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q1a.** 同樣是把陣列元素的位址傳進函式，改成兩個參數指到同一格，看修改會不會互相影響。另外 [1.7 考古變化 4](#q-u1-exam-4) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
void f(int *p, int q[], int *r)
{
    p[1] += 10;
    q[1] *= 2;
    r[-2] = p[1] + q[0];
    printf("%d %d %d\n",
           p[1], q[1], r[-2]);
}
int main()
{
    int e[] = {10, 11, 12, 13, 14,
               15, 16, 17, 18, 19};
    f(e + 4, &e[2] + 2, &e[9]);
    printf("%d %d\n", e[5], e[7]);
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先算每個參數指到哪一格，把 `p[k]` 換成 `e[…]`。參數寫成 `int q[]` 其實就是指標，跟 `int *q` 一樣。

    **詳解**

    | 參數 | 傳進去的 | 指向 | `p[k]` 是 |
    |---|---|---|---|
    | p | `e + 4` | e[4] | e[4+k] |
    | q | `&e[2] + 2` | e[4] | e[4+k] |
    | r | `&e[9]` | e[9] | e[9+k] |

    p 和 q 指到同一格：

    - `p[1] += 10`：e[5] 從 15 變成 25。
    - `q[1] *= 2`：q[1] 也是 e[5]，25 變成 50。
    - `r[-2] = p[1] + q[0]`：e[7] ＝ e[5] ＋ e[4] ＝ 50 ＋ 14 ＝ 64。
    - 函式裡印 p[1]、q[1]、r[-2]：50 50 64；回到 main 印 e[5]、e[7]：50 64。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：第一行 50 50 64，第二行 50 64。

</div>

<div id="ex-102-q2"></div>

!!! example "102 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. **Printed results in C codes (total 10%; each subquestion deserves 5%):**

    What are printed in each of the following program segments?

    (1)

    ```c
    int a[]={5,7,9,11,13};
    int *p;
    int i=2;
    p=a;
    *(p++) = ++i;
    printf("%d %d %d %d %d",a[0],a[1],a[i++],*p,*(p+1));
    ```

    (2)

    ```c
    int b=26;
    printf("%d", ((b >> 3) << 2) & ((b <<2) >> 3));
    ```

    </div>

    **這題在問什麼**　兩段程式各印出什麼。(1) 指標 p 一開始指向陣列 a 的開頭，`*(p++) = ++i;` 這一行同時改了 p、i 和陣列，要算出 printf 的五個值。(2) 對 26 做左移、右移，再做 AND。

    **怎麼解**　(1) 把 `*(p++) = ++i;` 拆開看：`++i` 是**前置**，先把 i 加 1 再拿來用；`p++` 是**後置**，先用「舊的 p」，用完 p 才往後移一格。所以這行是「把 3 寫進 p 原本指的 a[0]，然後 p 改指 a[1]」。之後用 [1.2](#u1-2) 的方法，把每個指標換成它指向第幾格。(2) 右移 k 位是砍掉最右邊 k 個位元（等於除以 $2^k$ 取整數），左移 k 位是右邊補 k 個 0（等於乘 $2^k$）。

    **詳解**

    (1)

    - `++i`：i 變成 3。
    - `*(p++) = 3`：寫進 a[0]，之後 p 指向 a[1]。陣列變成 {3, 7, 9, 11, 13}。
    - `a[0]` ＝ 3，`a[1]` ＝ 7。
    - `a[i++]`：用現在的 i ＝ 3，是 a[3] ＝ 11（用完 i 才變 4）。
    - `*p` ＝ a[1] ＝ 7，`*(p+1)` ＝ a[2] ＝ 9。

    印出 **3 7 11 7 9**。

    (2)

    - 26 ＝ `11010`
    - `b >> 3` ＝ `11` ＝ 3，再 `<< 2` ＝ `1100` ＝ 12
    - `b << 2` ＝ `1101000` ＝ 104，再 `>> 3` ＝ `1101` ＝ 13
    - `12 & 13` ＝ `1100 & 1101` ＝ `1100` ＝ 12

    印出 **12**。

<div class="vq" data-qid="v-102-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q2.** 同樣是指標的遞增和位元移位，換一組陣列和數字。

<div class="en-q" markdown="1">

What is printed by each of the following program segments?

(a)

```c
int a[] = {4, 8, 15, 16, 23, 42};
int *p = a + 1;
int i = 3;
*(++p) = i--;
printf("%d %d %d %d\n",
       a[2], *p, *(p - 1), a[i]);
```

(b)

```c
int b = 45;
printf("%d\n",
       ((b >> 2) << 3) | ((b << 3) >> 4));
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 分清楚前置和後置：`++p` 先移動再用，`i--` 先用再減。(b) 右移會把最右邊的位元丟掉，再左移只補 0，所以 `(b >> 2) << 3` 不等於 `b << 1`。

    **詳解**

    **(a)**

    - `++p`：p 從 a+1 移到 a+2。
    - `i--`：這一步的值是 3，之後 i 變成 2。
    - `*(++p) = i--`：a[2] ＝ 3，陣列變成 {4, 8, 3, 16, 23, 42}。
    - 印出 a[2] ＝ 3、`*p` ＝ a[2] ＝ 3、`*(p - 1)` ＝ a[1] ＝ 8、a[i] ＝ a[2] ＝ 3。

    **(b)** 45 ＝ `101101`。

    - `b >> 2` ＝ `1011` ＝ 11，再 `<< 3` ＝ `1011000` ＝ 88。
    - `b << 3` ＝ 360 ＝ `101101000`，再 `>> 4` ＝ `10110` ＝ 22。
    - `88 | 22` ＝ `1011000 | 0010110` ＝ `1011110` ＝ 94。

    這兩段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：(a) 3 3 8 3；(b) 94。

</div>

<div id="ex-106-q6"></div>

!!! example "106 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) *Declare* in a single statement in C a pointer “p” to the array “`int a[256];`” so that `p[1]` is an alias of `a[0]`, `p[2]` is an alias of `a[1]`, and so on, all the way up so that `p[256]` is an alias of `a[255]`.

    </div>

    **這題在問什麼**　用**一行** C 宣告一個指標 p，讓 p 從 1 開始編號：`p[1]` 就是 `a[0]`、`p[2]` 就是 `a[1]`……`p[256]` 就是 `a[255]`。alias 是「同一個記憶體位置的另一個名字」，改 `p[1]` 就等於改 `a[0]`。

    **怎麼解**　`p[k]` 就是 `*(p+k)`。要讓 `p+k` 和 `a+(k-1)` 是同一個位置，也就是 `p+k` ＝ `a+k-1`，所以 `p` ＝ `a-1`：讓 p 指在 a 的前一格。

    **詳解**

    ```c
    int *p = a - 1;
    ```

    代進去看：`p[1]` ＝ `*(a-1+1)` ＝ `a[0]`；`p[256]` ＝ `*(a-1+256)` ＝ `a[255]`。

    補充兩件事：

    - C 標準只保證指標可以指在陣列裡，或最後一格的下一格。`a - 1` 指到陣列前面，照標準是未定義行為（undefined behavior），不過一般編譯器都照預期運作，這也是這題要的答案（有些數值計算的書就用這招讓陣列從 1 開始編號）。
    - 不要寫成 `int (*p)[256] = &a;`。這是「指向整個陣列」的指標，`p[1]` 會跳過一整個 256 格的陣列，不是 `a[0]`。

<div class="vq" data-qid="v-106-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q6.** 同樣是用一個指標當陣列的別名，改成倒過來，用負的索引。

<div class="en-q" markdown="1">

Given `int b[100];`, *declare* in a single statement in C a pointer `q` so that `q[0]` is an alias of `b[99]`, `q[-1]` is an alias of `b[98]`, and so on, all the way down so that `q[-99]` is an alias of `b[0]`. Then answer:

(a) Which element of `b` is `q[-40]`?

(b) What is the value of `q - b`?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　`q[k]` 就是 `*(q + k)`。要 `q[0]` 是 b[99]，q 就要指到 b[99]。

    **詳解**

    ```c
    int *q = b + 99;  /* 或 &b[99] */
    ```

    代進去看：`q[-1]` ＝ `*(b + 98)` ＝ b[98]；`q[-99]` ＝ `*(b + 0)` ＝ b[0]。

    - **(a)** `q[-40]` ＝ `*(b + 59)` ＝ **b[59]**。
    - **(b)** 兩個指標相減，得到中間差幾個元素（不是幾個 bytes）：`q - b` ＝ **99**。

    原題的 `int *p = a - 1;` 指到陣列前面一格；這題的 q 指在陣列裡面，用負的索引往前找。這段程式用 gcc 實際編譯執行過，`q[-40]` 和 `q - b` 跟上面一樣。

    **答案**：`int *q = b + 99;`；(a) b[59]；(b) 99。

</div>

### 1.3 遞迴 {#u1-3}

<div id="ex-111-q1b"></div>

!!! example "111 Q1b（10%）"
    <div class="en-q" markdown="1">

    1\. What are printed by each of the following C program?

    (b) (10%)

    ```c
    void g(char a[ ], int k, int m)
    {
       if (k == m) {
          for (int i = 0; i <= m; i++) cout << a[i] << " ";
             cout << endl;
       }
       else
          for (int i = k; i <= m; i++) {
            swap(a[k], a[i]); // exchange
            g(a, k+1, m);
            swap(a[k], a[i]);
          }
    }
    int main( )
    {
       char a[ ]="abcde";
       g(a,0,2);
    }
    ```

    </div>

    **這題在問什麼**　(a) 在 [1.2](#ex-111-q1a)。(b) 的 g 是遞迴：k 等於 m 時印出 a[0..m]；否則讓位置 k 輪流跟位置 k..m 的每一個交換（swap，exchange 是互換），遞迴處理 k+1，回來後再換回去。`cout << x` 是 C++ 的輸出，跟 printf 一樣是把東西印出來，`endl` 是換行。for 後面沒有大括號，迴圈只包含 `cout << a[i] << " ";` 這一句；下一行的 `cout << endl;` 縮排比較深，但在迴圈**外面**，印完一整組才換一次行。

    **怎麼解**　這是**產生排列**的經典寫法：g(a, 0, 2) 會印出前 3 個字母的全部排列，共 $3!=6$ 行。順序要照遞迴真正執行的順序追，不能直接寫字典序。畫呼叫樹：第一層決定位置 0 放誰，第二層決定位置 1 放誰，k ＝ 2 ＝ m 時印出來。

    **詳解**　m ＝ 2，只動 a[0..2]，後面的 d、e 不會印出來。

    - k ＝ 0，i ＝ 0：a↔a 不變（abc）
        - k ＝ 1，i ＝ 1：b↔b → 印 `a b c`
        - k ＝ 1，i ＝ 2：b↔c → 印 `a c b`，再換回 abc
    - k ＝ 0，i ＝ 1：a↔b，變成 bac
        - 印 `b a c`、`b c a`，第一層再換回 abc
    - k ＝ 0，i ＝ 2：a↔c，變成 cba
        - 印 `c b a`、`c a b`

    印出 6 行（每個字母後面都跟著一個空白）：

    ```text
    a b c
    a c b
    b a c
    b c a
    c b a
    c a b
    ```

    最後兩行是 `c b a`、`c a b`，不是字典序的 `c a b`、`c b a`：位置 0 和位置 2 交換後陣列是 cba，第二層是從 cba 開始排的。

<div class="vq" data-qid="v-111-q1b" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q1b.** 同樣是用交換產生排列的遞迴，改成少了「換回來」那一行，看結果哪裡不對。另外 [1.7 考古變化 5](#q-u1-exam-5) 也改自這題。

<div class="en-q" markdown="1">

The following program is the permutation generator with the second swap (the one that restores the array) removed. What does it print?

```c
void swap(char *x, char *y)
{
    char t = *x; *x = *y; *y = t;
}
void g(char a[], int k, int m)
{
    if (k == m) {
        for (int i = 0; i <= m; i++)
            printf("%c ", a[i]);
        printf("\n");
    }
    else
        for (int i = k; i <= m; i++) {
            swap(&a[k], &a[i]);
            g(a, k + 1, m);
        }
}
int main()
{
    char a[] = "abc";
    g(a, 0, 2);
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　原本的程式每次遞迴回來都把陣列換回原樣，下一輪的交換才會從原本的順序出發。少了換回來，陣列會一路被改下去，要追蹤陣列**目前**長什麼樣子。

    **詳解**

    | 這一步的交換 | 陣列 | 印出 |
    |---|---|---|
    | k ＝ 0，i ＝ 0：a[0]↔a[0] | abc | |
    | 　k ＝ 1，i ＝ 1 | abc | `a b c` |
    | 　k ＝ 1，i ＝ 2：b↔c | acb | `a c b` |
    | k ＝ 0，i ＝ 1：a[0]↔a[1] | cab | |
    | 　k ＝ 1，i ＝ 1 | cab | `c a b` |
    | 　k ＝ 1，i ＝ 2：a↔b | cba | `c b a` |
    | k ＝ 0，i ＝ 2：a[0]↔a[2] | abc | |
    | 　k ＝ 1，i ＝ 1 | abc | `a b c` |
    | 　k ＝ 1，i ＝ 2：b↔c | acb | `a c b` |

    k ＝ 0、i ＝ 1 時陣列已經是 acb（沒有換回來），交換 a[0]、a[1] 得到 cab；k ＝ 0、i ＝ 2 時陣列是 cba，交換 a[0]、a[2] 又回到 abc。印出 6 行，但 `a b c`、`a c b` 各出現兩次，`b a c`、`b c a` 都沒出現：少了換回來，就不是所有的排列。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：a b c、a c b、c a b、c b a、a b c、a c b（各一行）。

</div>

<div id="ex-112-q1b"></div>

!!! example "112 Q1b（10%）"
    <div class="en-q" markdown="1">

    1\. What are printed by each of the following C program?

    (b) (10%)

    ```c
    int b[ ]={ 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42};
    int h(int i) {
      if (i==1)  {
        printf("%d  ", b[i]);
        return (b[1]);
      }
      else  if (i % 2 == 0) {
        printf("%d   ", b[i]);
        b[i/2] += i/2;
        return (h(i/2));
      }
      else {
        b[i+1] ++;
        return (h(i+1));
      }
    }
    int main( )
    {
        h(9);
    }
    ```

    </div>

    **這題在問什麼**　(a) 在 [1.1](#ex-112-q1a)。(b) 的 h 是遞迴，依 i 分三種情況：i 是 1 就印 b[1] 結束；i 是偶數就印 b[i]、把 b[i/2] 加上 i/2，再呼叫 h(i/2)；i 是奇數就把 b[i+1] 加 1，再呼叫 h(i+1)。b[i] 一開始是 30 ＋ i。陷阱是前面的呼叫會**改掉陣列**，後面印出的是改過的值。

    **怎麼解**　畫一張表，一列是一次呼叫：寫下 i、做了什麼（哪一格從多少變成多少）、印出什麼。每次要印之前，先查這一格有沒有被前面改過。

    **詳解**

    | 呼叫 | 動作 | 印出 |
    |---|---|---|
    | h(9) | 奇數，b[10] 40→41 | |
    | h(10) | 印 b[10]；b[5] 35→40 | 41 |
    | h(5) | 奇數，b[6] 36→37 | |
    | h(6) | 印 b[6]；b[3] 33→36 | 37 |
    | h(3) | 奇數，b[4] 34→35 | |
    | h(4) | 印 b[4]；b[2] 32→34 | 35 |
    | h(2) | 印 b[2]；b[1] 31→32 | 34 |
    | h(1) | 印 b[1] | 32 |

    印出 **41 37 35 34 32**。格式字串裡 `%d` 後面有好幾個空格，所以數字之間不只一格空白。

<div class="vq" data-qid="v-112-q1b" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q1b.** 同樣的遞迴 h(i)，陣列不變，改成從 h(11) 開始，還要寫出回傳值。另外 [1.7 考古變化 6](#q-u1-exam-6) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int b[ ] = {30, 31, 32, 33, 34, 35, 36,
            37, 38, 39, 40, 41, 42};
int h(int i) {
  if (i == 1) {
    printf("%d ", b[i]);
    return (b[1]);
  }
  else if (i % 2 == 0) {
    printf("%d ", b[i]);
    b[i/2] += i/2;
    return (h(i/2));
  }
  else {
    b[i+1] ++;
    return (h(i+1));
  }
}
int main( )
{
    int r = h(11);
    printf("\n%d\n", r);
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照三種情況一步一步追：奇數先把 b[i+1] 加 1，再呼叫 h(i+1)；偶數先印 b[i]，再把 b[i/2] 加 i/2，呼叫 h(i/2)；i 是 1 就印 b[1] 並回傳。

    **詳解**

    | 呼叫 | 動作 | 印出 |
    |---|---|---|
    | h(11) | 奇數，b[12] 42→43 | |
    | h(12) | 印 b[12]；b[6] 36→42 | 43 |
    | h(6) | 印 b[6]；b[3] 33→36 | 42 |
    | h(3) | 奇數，b[4] 34→35 | |
    | h(4) | 印 b[4]；b[2] 32→34 | 35 |
    | h(2) | 印 b[2]；b[1] 31→32 | 34 |
    | h(1) | 印 b[1]，回傳 32 | 32 |

    每一層都把下一層的回傳值直接 return，所以 r ＝ 32，換行後再印一次。這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：第一行 43 42 35 34 32，第二行 32。

</div>

<div id="ex-113-q1b"></div>

!!! example "113 Q1b（10%）"
    <div class="en-q" markdown="1">

    1\. What is printed by each of the following C program?

    (b) (10%)

    ```c
    int x[ ]={ 8, 5, 3, 9, 7, 4, 6, 2};
    int max(int left, int right) {
       int mid=(int) (left+right)/2;       // e.g. 7/2=3, 6/2=3
       int b;
       if (left==right)
          b=x[mid];
       else {
          int c=max(left, mid);
          if (c > max(mid+1, right))
             b=c;
          else
             b=max(mid+1, right);
       }
       cout << b << endl;
       return b;
    }
    int main( ) {
       max(1,5);
    }
    ```

    </div>

    **這題在問什麼**　(a) 在 [1.1](#ex-113-q1a)。(b) 的 max(left, right) 用分治法找 x[left..right] 的最大值：切成左右兩半，各自遞迴求最大值再比較。`cout << b << endl` 是印出 b 再換行，**每一次呼叫在 return 之前都會印出自己的 b**，所以要寫出所有呼叫印的值，順序也要對。x 從 index 0 開始，max(1,5) 只看 x[1..5] ＝ 5, 3, 9, 7, 4，x[0] 的 8 不在範圍裡。

    **怎麼解**　畫遞迴樹，照執行順序寫下每次呼叫印出的值。**陷阱**：`if (c > max(mid+1, right))` 已經呼叫過一次右半邊；條件不成立時，`else` 又呼叫一次 `max(mid+1, right)`，右半邊會**整個再執行一次、再印一次**。

    **詳解**　x[1..5] ＝ 5, 3, 9, 7, 4。

    - max(1,5)：mid 3
        - max(1,3)：mid 2
            - max(1,2)：mid 1 → max(1,1) 印 **5**、max(2,2) 印 **3**；5 > 3 成立，b ＝ 5，印 **5**
            - if 裡的 max(3,3) 印 **9**；5 > 9 不成立 → else 再呼叫 max(3,3)，又印 **9**；b ＝ 9，印 **9**
        - if 裡的 max(4,5)：mid 4 → max(4,4) 印 **7**、max(5,5) 印 **4**；7 > 4 成立，印 **7**
        - 9 > 7 成立，b ＝ 9，印 **9**（這次不用再跑右半邊）

    一個數一行，依序印出 **5 3 5 9 9 9 7 4 7 9**。

<div class="vq" data-qid="v-113-q1b" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q1b.** 同樣的分治求最大值，陣列不變，改成呼叫 max(0, 3)；注意 else 那一行會再呼叫一次。另外 [1.7 考古變化 7](#q-u1-exam-7) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int x[ ] = {8, 5, 3, 9, 7, 4, 6, 2};
int max(int left, int right) {
   int mid = (left + right) / 2;
   int b;
   if (left == right)
      b = x[mid];
   else {
      int c = max(left, mid);
      if (c > max(mid+1, right))
         b = c;
      else
         b = max(mid+1, right);
   }
   printf("%d\n", b);
   return b;
}
int main( ) {
   max(0, 3);
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一次呼叫結束都印一行。if 的條件裡會呼叫一次 `max(mid+1, right)`；條件不成立時，else 又呼叫一次，右半邊的所有呼叫會整組再印一遍。

    **詳解**　x[0..3] ＝ 8, 5, 3, 9。

    - max(0,3)：mid 是 1，先算 c ＝ max(0,1)：max(0,0) 印 **8**；條件裡的 max(1,1) 印 **5**；8 ＞ 5，b ＝ 8，印 **8**。
    - 條件 `8 > max(2,3)`，先算 max(2,3)：max(2,2) 印 **3**；條件裡的 max(3,3) 印 **9**；3 ＞ 9 不成立，else 再呼叫 max(3,3)，又印 **9**；b ＝ 9，印 **9**。
    - 8 ＞ 9 不成立，else 再呼叫一次 max(2,3)，又印 **3、9、9、9**。
    - b ＝ 9，max(0,3) 最後印 **9**。

    一共 12 行。這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：8 5 8 3 9 9 9 3 9 9 9 9（每個數字一行）。

</div>

<div id="ex-115-q5b"></div>

!!! example "115 Q5b（5%）"
    <div class="en-q" markdown="1">

    5\. What is printed by each of the following C programs?

    (b) (5%)

    ```c
    int mystery(int *p, int n) {
      static int count = 0;
      count++;
      if (n <= 0) return count;
      if (*p > 10)
        return *p + mystery (p + 1, n - 1);
      else
        return mystery(p + 1, n - 1);
    }
    int main() {
      int arr[] = {15, 5, 20, 8, 30};
      printf("%d\n", mystery(arr, 3));
      return 0;
    }
    ```

    </div>

    **這題在問什麼**　(a) 在 [1.1](#ex-115-q5a)。(b) 的 mystery 從 p 指的位置往後看 n 個數，大於 10 的就加進回傳值；看完（n ≤ 0）時回傳 count。count 是 `static` 變數，這題考的就是它。

    **怎麼解**　`static` 區域變數只在第一次執行時初始化成 0，之後**所有呼叫共用同一份**，值會一直累加，不會每次呼叫都歸零。所以 count 等於「到目前為止 mystery 被呼叫了幾次」。一層一層往下追，記下每一層的 count、`*p` 和回傳的式子，最後從最底層往回加。

    **詳解**

    | 呼叫 | count | `*p` | 回傳 |
    |---|---|---|---|
    | mystery(arr, 3) | 1 | 15 > 10 | 15 ＋ 下一層 |
    | mystery(arr+1, 2) | 2 | 5 | 下一層 |
    | mystery(arr+2, 1) | 3 | 20 > 10 | 20 ＋ 下一層 |
    | mystery(arr+3, 0) | 4 | 不看 | n ≤ 0，回傳 count ＝ 4 |

    往回加：$15+20+4=39$，印出 **39**。後面的 8、30 都沒有看到，因為 n 只有 3。

<div class="vq" data-qid="v-115-q5b" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q5b.** 同樣是有 static 變數的遞迴，改成偶數才加、奇數跳兩格。另外 [1.7 考古變化 8](#q-u1-exam-8) 也改自這題。

<div class="en-q" markdown="1">

What is printed by the following C program?

```c
int mystery(int *p, int n) {
  static int count = 0;
  count += 2;
  if (n <= 0) return count;
  if (*p % 2 == 0)
    return *p + mystery(p + 1, n - 1);
  else
    return mystery(p + 2, n - 1);
}
int main() {
  int arr[] = {4, 7, 10, 3, 6, 8, 5};
  printf("%d\n", mystery(arr, 3));
  return 0;
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　`static` 的 count 只初始化一次，每一層呼叫都在同一個變數上加 2。最底層回傳的是那個時候的 count。

    **詳解**

    | 呼叫 | count | `*p` | 回傳 |
    |---|---|---|---|
    | mystery(arr, 3) | 2 | 4，偶數 | 4 ＋ 下一層 |
    | mystery(arr+1, 2) | 4 | 7，奇數 | 下一層（跳到 arr+3） |
    | mystery(arr+3, 1) | 6 | 3，奇數 | 下一層（跳到 arr+5） |
    | mystery(arr+5, 0) | 8 | n ≤ 0 | 8 |

    總共 ${4+8=12}$。這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：12。

</div>

<div id="ex-106-q7"></div>

!!! example "106 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) The Ackermann function $A(m,n)$ is defined recursively for non-negative integers $m$ and $n$ as follows:

    $$A(m,n)=\begin{cases}n+1\\ \quad\text{if } m=0,\\ A(m-1,1)\\ \quad\text{if } m>0 \text{ and } n=0,\\ A(m-1,A(m,n-1))\\ \quad\text{if } m>0 \text{ and } n>0.\end{cases}$$

    Its value grows very quickly, even for small values of $m$ and $n$. For instance, $A(4,1)=65533$. What would be the value of $A(2,3)$?

    </div>

    **這題在問什麼**　Ackermann 函數用三條規則遞迴定義（原題每條規則的條件寫在同一行右邊，這裡放到下一行），問 $A(2,3)$ 是多少。題目說它長得非常快，例如 $A(4,1)$ 就已經是 65533。（掃描檔上 $A(4,1)$ 的 4 很模糊，看起來像 1；照定義 $A(1,1)=3$，65533 是 $A(4,1)$。）

    **怎麼解**　硬展開要遞迴呼叫好幾十次，很容易算錯。比較快的方法是先找出 $m=1$、$m=2$ 的公式。$m=0$ 時直接是 $A(0,n)=n+1$。

    $m=1$：$A(1,0)=A(0,1)=2$；$n>0$ 時

    $$\begin{aligned}A(1,n)&=A\big(0,\,A(1,n-1)\big)\\&=A(1,n-1)+1\end{aligned}$$

    從 2 開始每次加 1，所以 $A(1,n)=n+2$。

    $m=2$：$A(2,0)=A(1,1)=3$；$n>0$ 時

    $$\begin{aligned}A(2,n)&=A\big(1,\,A(2,n-1)\big)\\&=A(2,n-1)+2\end{aligned}$$

    從 3 開始每次加 2，所以 $A(2,n)=2n+3$。

    **詳解**

    $A(2,3)=2\times3+3=$ **9**。

    一層一層代也一樣：

    $$\begin{aligned}A(2,0)&=A(1,1)=3\\A(2,1)&=A(1,3)=5\\A(2,2)&=A(1,5)=7\\A(2,3)&=A(1,7)=9\end{aligned}$$

    同樣的方法再往上一層：$A(3,0)=A(2,1)=5$，$n>0$ 時每次乘 2 加 3，得到 $A(3,n)=2^{n+3}-3$。所以

    $$\begin{aligned}A(4,1)&=A\big(3,\,A(4,0)\big)\\&=A\big(3,\,A(3,1)\big)\\&=A(3,13)\\&=2^{16}-3=65533\end{aligned}$$

    就是題目給的數字。

<div class="vq" data-qid="v-106-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q7.** 同樣是 Ackermann 函數，改問其他幾個值；先找出每一層的公式。

<div class="en-q" markdown="1">

The Ackermann function $A(m,n)$ is defined for non-negative integers $m$ and $n$ by

$$A(m,n)=\begin{cases}n+1\\ \quad\text{if } m=0,\\ A(m-1,1)\\ \quad\text{if } m>0 \text{ and } n=0,\\ A(m-1,A(m,n-1))\\ \quad\text{if } m>0 \text{ and } n>0.\end{cases}$$

What are (a) $A(1,5)$, (b) $A(2,10)$ and (c) $A(3,2)$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　一層一層找規律：$m=0$ 是加 1；$m=1$ 時每次加 1；$m=2$ 時每次加 2；$m=3$ 時每次乘 2 再加 3。

    **詳解**

    $m=1$：$A(1,0)=A(0,1)=2$，而且

    $$A(1,n)=A\big(0,A(1,n-1)\big)=A(1,n-1)+1$$

    所以 ${A(1,n)=n+2}$，**(a)** ${A(1,5)=7}$。

    $m=2$：$A(2,0)=A(1,1)=3$，而且

    $$A(2,n)=A\big(1,A(2,n-1)\big)=A(2,n-1)+2$$

    所以 ${A(2,n)=2n+3}$，**(b)** ${A(2,10)=23}$。

    $m=3$：$A(3,0)=A(2,1)=5$，而且

    $$A(3,n)=A\big(2,A(3,n-1)\big)=2A(3,n-1)+3$$

    所以 ${A(3,1)=13}$、${A(3,2)=29}$，**(c)** 是 29，也等於 ${2^{2+3}-3}$。

    我用程式照定義遞迴算過這三個值，跟上面一樣。

    **答案**：(a) 7；(b) 23；(c) 29。

</div>

### 1.4 迴圈 {#u1-4}

<div id="ex-114-q1"></div>

!!! example "114 Q1（15%）"
    <div class="en-q" markdown="1">

    1\. What is printed by each of the following C program?

    (a) (6%)

    ```c
    int a=2, b=13, c;
    for (c=1; b>0; b = b>>1) {
       if (b%2 == 1) c = c*a;
       a = a*a;
    }
    printf("%d \n", c);
    ```

    (b) (9%)

    ```c
    int a[64]={0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15};
    int c=1;
    for (int i=1; i<=3; i++) {
        for(int j=0; j<=15; j++)
            a[j] = a[j]+a[j+c];
        c *= 2;
    }
    printf("%d %d %d \n", a[0], a[5], a[14]);
    ```

    </div>

    **這題在問什麼**　兩段迴圈各印出什麼。(a) 每一輪看 b 是不是奇數（`b%2 == 1`），是就把 c 乘上 a；接著 a 自乘、b 右移一位（`b>>1` 等於除以 2 取整數），b 變成 0 時停。(b) 陣列宣告 64 格、只給前 16 個初值 0～15，**其餘自動補 0**；外層跑 3 輪，c 依序是 1、2、4，每一輪把 `a[j]` 換成 `a[j]+a[j+c]`，最後印 a[0]、a[5]、a[14]。

    **怎麼解**　(a) 列表追每一輪的 b、c、a。(b) 不用硬算 3 × 16 次，先想通「一輪做了什麼」：j 由小到大，算 `a[j]` 時用到的 `a[j+c]` 在 j 的右邊，這一輪**還沒被改過**，所以每一輪都是「舊的 a[j] ＋ 舊的 a[j+c]」。

    **(a) 詳解**

    | 這輪的 b | b 是奇數？ | c | 這輪結束時 a |
    |---|---|---|---|
    | 13（`1101`） | 是 → c ＝ 1 × 2 | 2 | 4 |
    | 6（`110`） | 否 | 2 | 16 |
    | 3（`11`） | 是 → c ＝ 2 × 16 | 32 | 256 |
    | 1（`1`） | 是 → c ＝ 32 × 256 | 8192 | 65536 |

    b 變成 0 停止，印出 **8192**。a 依序是 $2^1, 2^2, 2^4, 2^8$；13 ＝ `1101` 的 1 在第 0、2、3 位，所以 c ＝ $2^1\cdot2^4\cdot2^8=2^{13}$。這個寫法叫 exponentiation by squaring（快速冪），只要跑 $\log_2 b$ 輪左右。

    **(b) 詳解**

    - 第 1 輪（c ＝ 1）：`a[j]` ＝ 原 `a[j]+a[j+1]`，連續 2 個的和。
    - 第 2 輪（c ＝ 2）：`a[j]+a[j+2]` ＝（原 j、j+1）＋（原 j+2、j+3），連續 4 個的和。
    - 第 3 輪（c ＝ 4）：同理變成連續 8 個的和。

    所以三輪後 `a[j]` ＝ 原 `a[j..j+7]` 的和，index 超過 15 的都是 0：

    - a[0] ＝ 0 ＋ 1 ＋ … ＋ 7 ＝ 28
    - a[5] ＝ 5 ＋ 6 ＋ … ＋ 12 ＝ 68
    - a[14] ＝ 14 ＋ 15 ＝ 29

    印出 **28 68 29**。

<div class="vq" data-qid="v-114-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q1.** 同樣是快速冪和倍增的迴圈，改成取餘數的快速冪，以及全部是 1 的陣列跑四輪。另外 [1.7 考古變化 9](#q-u1-exam-9) 也改自這題。

<div class="en-q" markdown="1">

What is printed by each of the following C program segments?

(a)

```c
int a = 7, b = 10, c, rounds = 0;
for (c = 1; b > 0; b = b >> 1) {
   if (b % 2 == 1) c = c * a % 1000;
   a = a * a % 1000;
   rounds++;
}
printf("%d %d\n", c, rounds);
```

(b)

```c
int s[64] = {0};
for (int j = 0; j < 16; j++) s[j] = 1;
int d = 1;
for (int i = 1; i <= 4; i++) {
    for (int j = 0; j <= 15; j++)
        s[j] = s[j] + s[j + d];
    d *= 2;
}
printf("%d %d %d\n", s[0], s[5], s[14]);
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 把 b 寫成二進位，迴圈每一輪看一個位元：是 1 就把目前的 a 乘進 c；每一輪 a 自己平方。全部對 1000 取餘數，所以算的是 $7^{10}$ 的末三位。(b) 每一輪 `s[j]` 加上後面第 d 格的 `s[j+d]`，而 `s[j+d]` 這一輪還沒被改，所以一輪後 `s[j]` 是 2 格的和，兩輪後 4 格，三輪後 8 格，四輪後 16 格。

    **詳解**

    **(a)** 10 ＝ `1010`，迴圈跑 4 輪：

    | 輪 | b 的最低位 | c | a（平方後取餘數） |
    |---|---|---|---|
    | 1 | 0 | 1 | 49 |
    | 2 | 1 | 49 | 401 |
    | 3 | 0 | 49 | 801 |
    | 4 | 1 | 49 × 801 ＝ 39249 → 249 | 601 |

    c ＝ 249，就是 $7^{10}=282475249$ 的末三位，rounds ＝ 4。

    **(b)** 四輪之後 `s[j]` 是原本 s[j] 到 s[j+15] 的和，也就是第 j 到 j+15 格裡有幾個 1（只有 s[0..15] 是 1）：

    - s[0]：0～15 全部是 1，16。
    - s[5]：5～20，其中 5～15 是 1，11。
    - s[14]：14～29，其中 14、15 是 1，2。

    這兩段程式用 gcc 實際編譯執行過，輸出跟上面一樣。

    **答案**：(a) 249 4；(b) 16 11 2。

</div>

### 1.5 觀念小考 {#u1-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** `int x = 3; int y = x++ * 2;` 執行完後，x 和 y 是多少？

1. x＝4、y＝8
2. x＝4、y＝6
3. x＝3、y＝6
4. x＝3、y＝8

??? quiz "看解析"
    **B**。後置 `x++` 先拿舊值 3 去算 $3\times2=6$，算完 x 才變成 4。如果寫 `++x * 2`，就是 x＝4、y＝8（A）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** `int b[5] = {1,2,3,4,5}; int *p = b + 2; int v = *p++;` 之後 v 是多少？p 指向哪裡？

1. v＝3，p 指向 b[3]
2. v＝4，p 指向 b[3]
3. v＝4，p 指向 b[2]
4. v＝3，p 指向 b[2]

??? quiz "看解析"
    **A**。`*p++` 等於 `*(p++)`：先取 p 現在指的 b[2]＝3，然後 p 往後一格。要先移再取，要寫 `*++p`。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** `x & (x - 1)` 的效果是？試 x＝12。

1. 把 x 變成 0
2. 取出最低位的 1
3. 把最低位的 1 清掉
4. 把 x 減 1

??? quiz "看解析"
    **C**。12 ＝ `1100`、11 ＝ `1011`，AND 得 `1000` ＝ 8：最右邊那個 1 不見了。原因是 x − 1 會把最低位的 1 變 0、它右邊的 0 全變 1，AND 之後這幾位都是 0。B 是 `x & -x`（[1.1](#u1-1) 的 113 Q1a）。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 函式 `int c(void) { static int k = 0; return ++k; }` 用 `for` 迴圈呼叫 3 次、每次印出回傳值，會印出什麼？

1. 1 1 1
2. 0 1 2
3. 3 2 1
4. 1 2 3

??? quiz "看解析"
    **D**。`static` 變數只在第一次初始化、之後一直保留，每呼叫一次加 1。如果把三次呼叫寫在同一個 `printf` 的參數裡，計算順序沒有規定，gcc 實際會印出 C 的 `3 2 1`，所以要拆成三行或用迴圈。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 在 C 裡，`-7 / 2` 和 `-7 % 2` 各是多少？

1. −4、1
2. −3、−1
3. −3、1
4. −4、−1

??? quiz "看解析"
    **B**。整數除法往 0 截斷：−3.5 → −3；`%` 要滿足 $(a/b)\times b+a\%b=a$：$-3\times2+(-1)=-7$，所以是 −1。

</div>

<div markdown="1">

**W-1.** 下面兩個函式都想交換 m、n。呼叫 `swapv(m, n)` 和 `swapp(&m, &n)` 之後（m＝1、n＝2），m、n 各是多少？為什麼？

```c
void swapv(int x, int y) { int t = x; x = y; y = t; }
void swapp(int *x, int *y) { int t = *x; *x = *y; *y = t; }
```

</div>

??? quiz "看參考答案"
    - **swapv(m, n) 之後（m＝1、n＝2，沒換）**：x、y 是 m、n 的**複本**，函式裡換的是複本，return 之後複本就丟掉了。
    - **swapp(&m, &n) 之後（m＝2、n＝1）**：傳進去的是 m、n 的**位址**，`*x`、`*y` 改的就是 m、n 本身。

    我把這兩個函式實際編譯執行過，結果一樣。

**W-2.** `int g(int n) { if (n <= 0) return 0; return n % 10 + g(n / 10); }`，`g(1234)` 是多少？畫出每一層的 n 和回傳值。

??? quiz "看參考答案"
    | 呼叫 | n % 10 | 回傳 |
    |---|---|---|
    | g(1234) | 4 | 4 ＋ g(123) ＝ 10 |
    | g(123) | 3 | 3 ＋ g(12) ＝ 6 |
    | g(12) | 2 | 2 ＋ g(1) ＝ 3 |
    | g(1) | 1 | 1 ＋ g(0) ＝ 1 |
    | g(0) | — | 0 |

    由下往上算回去：**10**，就是各位數字的和。

### 1.6 換數字練習 {#u1-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：位元運算的值

**做法**：先照優先順序加括號（[1.1](#u1-1)），再把每一步寫成二進位算。`~`、`-x` 用二補數。

**P-1.** `int x = 10, y = 22;`，求 `x ^ y & ~x | y << 1` 的值。

??? quiz "看完整解答"
    - **加括號**：`(x ^ (y & ~x)) | (y << 1)`。順序是 `~` → `<<` → `&` → `^` → `|`。
    - **`y << 1`（44）**：`10110` 左移一位變 `101100`。
    - **`y & ~x`（20）**：`~x` 的低 5 位是 `10101`，`10110 & 10101` ＝ `10100`。
    - **`x ^ 20`（30）**：`01010 ^ 10100` ＝ `11110`。
    - **`30 | 44`（62）**：`011110 | 101100` ＝ `111110`。
    - **答案**：**62**


**P-2.** `int a = 45, b = 27;`，求 `(a & ~b) | (~a & b)` 的值。

??? quiz "看完整解答"
    - **看出來它是 XOR**：「a 有 b 沒有」或「b 有 a 沒有」的位元，就是 `a ^ b`。
    - **`a & ~b`（36）**：`~b` 的低 6 位是 `100100`，`101101 & 100100` ＝ `100100`。
    - **`~a & b`（18）**：`~a` 的低 6 位是 `010010`，`010010 & 011011` ＝ `010010`。
    - **合起來（54）**：`100100 | 010010` ＝ `110110`，跟 `101101 ^ 011011` 一樣。
    - **答案**：**54**


**P-3.** `int x = 13;`，求 `x << 2 + 1` 的值。

??? quiz "看完整解答"
    - **陷阱：`+` 比 `<<` 高**，所以是 `x << (2 + 1)`，不是 `(x << 2) + 1`。
    - **`13 << 3`（104）**：左移 3 位 ＝ 乘以 $2^3$，$13\times8=104$。
    - **看錯的話**：`(x << 2) + 1` ＝ 53。
    - **答案**：**104**


**P-4.** `int x = 6, y = 3;`，求 `x & y == 2` 的值。

??? quiz "看完整解答"
    - **陷阱：`==` 比 `&` 高**，所以是 `x & (y == 2)`。
    - **`y == 2`（0）**：3 不等於 2，比較的結果是 0。
    - **`6 & 0`（0）**：任何數 `&` 0 都是 0。
    - **看錯的話**：`(x & y) == 2` 是 `2 == 2`，會得到 1。
    - **答案**：**0**


**P-5.** `int d = 40;`，求 `(d & -d) + (d & (d - 1))` 的值。

??? quiz "看完整解答"
    - **`-d`**：二補數 `-d` ＝ `~d + 1`。8 位元寫：$40$ ＝ `00101000`，$-40$ ＝ `11011000`。
    - **`d & -d`（8）**：`00101000 & 11011000` ＝ `00001000`，取出最低位的 1。
    - **`d & (d - 1)`（32）**：`00101000 & 00100111` ＝ `00100000`，把最低位的 1 清掉。
    - **相加（40）**：一個是最低位的 1、一個是其他的 1，加起來剛好是 d。
    - **答案**：**40**


**P-6.** `int x = 0x5A;`，求 `x >> 4 | x << 4 & 0xFF` 的值。

??? quiz "看完整解答"
    - **加括號**：`(x >> 4) | ((x << 4) & 0xFF)`。位移最高，再來 `&`，最後 `|`。
    - **`x >> 4`（5）**：`0101 1010` 右移 4 位 ＝ `0000 0101`。
    - **`x << 4 & 0xFF`（160）**：`0101 1010 0000` 只留低 8 位 ＝ `1010 0000`。
    - **`5 | 160`（165）**：`1010 0101` ＝ 0xA5，前後 4 位元互換了。
    - **答案**：**165**


#### 題型二：遞迴印出什麼、回傳什麼

**做法**：畫出呼叫的順序；遞迴呼叫「之前」的動作照往下的順序做，「之後」的動作照往回的順序做。`static` 變數所有呼叫共用一份。

<div markdown="1">

**P-7.** 下面的函式，`f(6)` 回傳多少？總共呼叫了幾次 f（含 f(6) 自己）？

```c
int f(int n) {
  if (n <= 1) return n;
  return f(n-1) + f(n-2);
}
```

</div>

??? quiz "看完整解答"
    - **由小算到大**：f(0)～f(6) 是 0、1、1、2、3、5、8。
    - **呼叫次數 $c(n)=c(n-1)+c(n-2)+1$**：自己一次，加上兩個子呼叫；$c(0)=c(1)=1$，所以 $c(0)$～$c(6)$ 是 1、1、3、5、9、15、25。
    - **答案**：f(6) ＝ **8**，呼叫 **25** 次。同一個 f(k) 被重算很多次，這就是為什麼要用 DP 記起來（[6.0](#u6-0)）。


<div markdown="1">

**P-8.** 下面的函式，呼叫 `p(3)` 會印出什麼？

```c
void p(int n) {
  if (n == 0) return;
  printf("%d ", n);
  p(n - 1);
  printf("%d ", n);
}
```

</div>

??? quiz "看完整解答"
    - **進去的時候印一次**：p(3) → p(2) → p(1) 依序印 3、2、1，p(0) 直接返回。
    - **回來的時候再印一次**：p(1) 先回來印 1，再 p(2) 印 2、p(3) 印 3。
    - **答案**：`3 2 1 1 2 3`。遞迴呼叫前印的是「往下」的順序，呼叫後印的是「往回」的順序（倒過來）。


<div markdown="1">

**P-9.** 下面的函式，呼叫 `b(22)` 會印出什麼？

```c
void b(int n) {
  if (n > 1) b(n / 2);
  printf("%d", n % 2);
}
```

</div>

??? quiz "看完整解答"
    - **先一路呼叫下去**：b(22) → b(11) → b(5) → b(2) → b(1)，到 1 停。
    - **回來時才印**：最深的先印。b(1) 印 1、b(2) 印 0、b(5) 印 1、b(11) 印 1、b(22) 印 0。
    - **答案**：`10110`，就是 22 的二進位（先算出來的餘數最後印）。


<div markdown="1">

**P-10.** 下面的函式，`m(98)` 回傳多少？總共呼叫了幾次 m？

```c
int m(int n) {
  if (n > 100) return n - 10;
  return m(m(n + 11));
}
```

</div>

??? quiz "看完整解答"
    - **一層一層展開**：m(98) ＝ m(m(109))，m(109) ＝ 99 → m(99) ＝ m(m(110))，m(110) ＝ 100 → m(100) ＝ m(m(111))，m(111) ＝ 101 → m(101) ＝ 91。
    - **呼叫的順序**：m(98)、m(109)、m(99)、m(110)、m(100)、m(111)、m(101)，共 7 次。
    - **答案**：回傳 **91**，呼叫 **7** 次。這是 McCarthy 91 函數：n ≤ 100 時答案都是 91。


<div markdown="1">

**P-11.** 下面的程式印出什麼？

```c
int g(int n) {
  static int c = 0;
  c++;
  if (n <= 1) return c;
  return g(n - 1) + n;
}
/* main: */
printf("%d ", g(3));
printf("%d", g(3));
```

</div>

??? quiz "看完整解答"
    - **`static` 只初始化一次**：c 在所有呼叫之間共用，第二次呼叫 g(3) 時 c 不會歸零。
    - **第一次 g(3)**：g(3)、g(2)、g(1) 讓 c 變 1、2、3；g(1) 回傳 3，g(2) ＝ 3 ＋ 2 ＝ 5，g(3) ＝ 5 ＋ 3 ＝ 8。
    - **第二次 g(3)**：c 接著變 4、5、6；g(1) 回傳 6，g(2) ＝ 8，g(3) ＝ 11。
    - **答案**：`8 11`。


<div markdown="1">

**P-12.** 下面的函式，`c(5, 2)` 回傳多少？總共呼叫了幾次 c？

```c
int c(int n, int k) {
  if (k == 0 || k == n)
    return 1;
  return c(n-1, k-1)
       + c(n-1, k);
}
```

</div>

??? quiz "看完整解答"
    - **它在算組合數**：這就是巴斯卡公式 $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$，所以 c(5, 2) ＝ $\binom52=10$。
    - **呼叫次數（19）**：呼叫樹的每片葉子都回傳 1，加起來是 10，所以有 10 片葉子；每個內部呼叫剛好有 2 個孩子，內部有 $10-1=9$ 個。共 $10+9=19$ 次。
    - **答案**：回傳 **10**，呼叫 **19** 次。


#### 題型三：指標與陣列

**做法**：把每個指標換成「指向原陣列第幾格」，`p[k]` 就是那一格往後 k 格（[1.2](#u1-2)）。

<div markdown="1">

**P-13.** 呼叫 `f(a + 2, &a[4])` 會印出什麼？

```c
int a[] = {10, 11, 12, 13, 14,
           15, 16, 17, 18, 19};
void f(int *p, int *q) {
  q[1] += 5;
  printf("%d %d %d\n",
         p[1], *(q + 1), q[-2]);
}
```

</div>

??? quiz "看完整解答"
    - **先換成第幾格**：p 指向 a[2]，所以 `p[k]` 是 a[2+k]；q 指向 a[4]，`q[k]` 是 a[4+k]（k 可以是負的）。
    - **`q[1] += 5`**：a[5] 從 15 變 20。
    - **`p[1]`、`*(q + 1)`、`q[-2]`**：a[3] ＝ 13、a[5] ＝ 20、a[2] ＝ 12。
    - **答案**：`13 20 12`


<div markdown="1">

**P-14.** 下面的程式印出什麼？

```c
int a[] = {5, 8, 3, 9, 4};
int *p = a;
int x = *p++;
int y = (*p)++;
int z = *++p;
printf("%d %d %d %d",
       x, y, z, a[1]);
```

</div>

??? quiz "看完整解答"
    - **`*p++`**：後置 `++` 比 `*` 高，但後置是「先用再加」：取 a[0] ＝ 5，然後 p 移到 a[1]。x ＝ 5。
    - **`(*p)++`**：加的是 p 指到的值：先取 a[1] ＝ 8 給 y，a[1] 再變 9；p 不動。
    - **`*++p`**：p 先移到 a[2]，再取值，z ＝ 3。
    - **答案**：`5 8 3 9`（a[1] 已經被改成 9）。


<div markdown="1">

**P-15.** 下面的程式印出什麼？

```c
int m[3][4] = {
  {1, 2, 3, 4},
  {5, 6, 7, 8},
  {9, 10, 11, 12}};
int *p = &m[0][0];
printf("%d %d %d",
  *(*(m+1)+2), p[9], *(m[2]-1));
```

</div>

??? quiz "看完整解答"
    - **`*(*(m+1)+2)`**：`m+1` 是第 1 列，`*(m+1)+2` 是那一列的第 2 個，就是 m[1][2] ＝ 7。
    - **`p[9]`**：二維陣列在記憶體裡是一列接一列攤平的，第 9 格（從 0 算）：$9\div4=2$ 餘 1，所以是第 2 列第 1 個，m[2][1] ＝ 10。
    - **`*(m[2]-1)`**：m[2] 指向 m[2][0]，往前一格是上一列的最後一個 m[1][3] ＝ 8。
    - **答案**：`7 10 8`


<div markdown="1">

**P-16.** 執行完下面三次呼叫，a 的內容是什麼？

```c
void s(int *x, int *y) {
  int t = *x; *x = *y; *y = t;
}
int a[] = {1, 2, 3, 4, 5};
s(a, a + 4);
s(&a[1], a + 3);
s(a + 2, &a[2]);
```

</div>

??? quiz "看完整解答"
    - **`s(a, a + 4)`**：交換 a[0] 和 a[4] → 5, 2, 3, 4, 1。
    - **`s(&a[1], a + 3)`**：交換 a[1] 和 a[3] → 5, 4, 3, 2, 1。
    - **`s(a + 2, &a[2])`**：兩個指標都指向 a[2]，自己跟自己交換，不變。
    - **答案**：`5 4 3 2 1`


<div markdown="1">

**P-17.** 下面的程式印出什麼？

```c
char s[] = "program";
char *p = s + 3;
*(p + 1) = 'o';
printf("%c %c %s",
       *p, p[2], p - 1);
```

</div>

??? quiz "看完整解答"
    - **先標 index**：p0 r1 o2 g3 r4 a5 m6，p 指向 s[3]（g）。
    - **`*(p + 1) = 'o'`**：s[4] 從 r 改成 o，字串變成 progoam。
    - **`*p`、`p[2]`**：s[3] ＝ g、s[5] ＝ a。
    - **`p - 1`**：指向 s[2]，用 `%s` 從那裡印到結尾：ogoam。
    - **答案**：`g a ogoam`


### 1.7 考古題變化題 {#u1-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 Q5a](#ex-115-q5a)・換數字・換運算子）`int x = 21, y = 10;` 印出 `x | y & ~x ^ y >> 1` 的值。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，運算子的組合也換了，關鍵一樣是**優先順序**：`~` ＞ `>>` ＞ `&` ＞ `^` ＞ `|`。
    - **加括號**：`x | ((y & ~x) ^ (y >> 1))`。
    - **一步一步算**（x ＝ `10101`、y ＝ `01010`）：
        - `y >> 1` ＝ `00101` ＝ 5
        - `~x` 的低 5 位是 `01010`，`y & ~x` ＝ `01010 & 01010` ＝ `01010` ＝ 10
        - `10 ^ 5` ＝ `01010 ^ 00101` ＝ `01111` ＝ 15
        - `x | 15` ＝ `10101 | 01111` ＝ `11111` ＝ **31**
    - **常見錯誤**：把 `|` 當成比 `^` 先算，或把 `>>` 放到最後才算。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


**考古變化 2.**（改自 [112 Q1a](#ex-112-q1a)・換式子）`int a = 45, b = 27;` 求 (a) `(a | b) & ~(a & b)` (b) `a & ~b` (c) `(a ^ b) ^ b`

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的式子是 XOR 的一種寫法；這題換另一種寫法，再多問兩個常見的位元技巧。
    - **二進位**：a ＝ `101101`、b ＝ `011011`。
    - **(a)**：「有一個是 1」而且「不是兩個都是 1」＝ 剛好一個是 1，也是 **XOR**：`101101 ^ 011011` ＝ `110110` ＝ **54**。
    - **(b)**：把 b 是 1 的位置清掉：`101101 & 100100` ＝ `100100` ＝ **36**。
    - **(c)**：XOR 兩次同一個數會還原：$a\oplus b\oplus b=a$ ＝ **45**。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


**考古變化 3.**（改自 [113 Q1a](#ex-113-q1a)・換式子）`int d = 40;` 求 `(d & -d) + (d & (d - 1))`。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題故意寫成 `-d+1` 讓你算錯；這題是兩個標準技巧相加。
    - **40 ＝ `00101000`**。
    - **`d & -d`**：取出最低位的 1。`-d` ＝ `~d + 1` ＝ `11011000`，`00101000 & 11011000` ＝ `00001000` ＝ 8。
    - **`d & (d - 1)`**：把最低位的 1 清掉。`d - 1` ＝ 39 ＝ `00100111`，`00101000 & 00100111` ＝ `00100000` ＝ 32。
    - **答案**：$8+32=$ **40**。兩個合起來剛好就是 d 本身：一個只留最低位的 1，一個只去掉它。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 4.**（改自 [111 Q1a](#ex-111-q1a)・換參數）下面的程式印出什麼？

```c
void f(int *v, int *w, int *x, int *y, int *z) {
    w[1] += 5;
    printf("%d %d %d %d %d\n", v[1], w[0], x[-2], *(y + 2), z[4]);
}
int main(void) {
    int e[] = {10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20};
    f(e + 3, &e[1] + 2, e + 5, &e[5] - 2, e);
    return 0;
}
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣是好幾個指標指到同一個陣列的不同位置，這次還有負的索引 `x[-2]`。
    - **先算每個參數指到哪**：

        | 參數 | 指向 | 所以 `p[k]` 是 |
        |---|---|---|
        | v | `e + 3` → e[3] | e[3+k] |
        | w | `&e[1] + 2` → e[3] | e[3+k] |
        | x | `e + 5` → e[5] | e[5+k] |
        | y | `&e[5] - 2` → e[3] | e[3+k] |
        | z | e[0] | e[k] |

    - **`w[1] += 5`**：改的是 e[4]，從 14 變 19。v、w、y 都指到同一個地方，大家都看得到。
    - **印出**：v[1] ＝ e[4] ＝ 19；w[0] ＝ e[3] ＝ 13；x[-2] ＝ e[3] ＝ 13；`*(y+2)` ＝ e[5] ＝ 15；z[4] ＝ e[4] ＝ 19。
        ```text
        19 13 13 15 19
        ```

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 5.**（改自 [111 Q1b](#ex-111-q1b)・換參數）同一個排列產生程式，改成呼叫 `g(s, 1, 3)`，`s` 是 "abcd"。印出什麼？

```c
void swap(char *a, int i, int j) { char t = a[i]; a[i] = a[j]; a[j] = t; }
void g(char *a, int k, int m) {
    if (k == m) {
        for (int i = 0; i <= m; i++) printf("%c ", a[i]);
        printf("\n");
    } else {
        for (int i = k; i <= m; i++) {
            swap(a, k, i);
            g(a, k + 1, m);
            swap(a, k, i);
        }
    }
}
int main(void) { char s[] = "abcd"; g(s, 1, 3); return 0; }
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題從位置 0 開始排、只排前 3 個；這題從位置 1 開始，第 0 個字母 a 固定不動，排後面 3 個。
    - **呼叫樹**（k＝1 輪流跟 1、2、3 交換）：
        - 換 b↔b：k＝2 再排 c、d → `a b c d`、`a b d c`
        - 換 b↔c（變 acbd）：→ `a c b d`、`a c d b`
        - 換 b↔d（變 adcb）：→ `a d c b`、`a d b c`
    - **答案**（每組一行，共 $3!=6$ 行）：
        ```text
        a b c d
        a b d c
        a c b d
        a c d b
        a d c b
        a d b c
        ```
    - **小心**：第三組是 `a d c b` 不是 `a d b c`，因為是 b 和 d 交換（c 留在原位），而不是把 d 插到最前面。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 6.**（改自 [112 Q1b](#ex-112-q1b)・換數字）同一個遞迴 `h(i)`（奇數 → `b[i+1]++` 後呼叫 `h(i+1)`；偶數 → 印 `b[i]`、`b[i/2] += i/2` 後呼叫 `h(i/2)`；`i==1` → 印 `b[1]`），改成 `b[k] = 50 + k`（k ＝ 0..15），呼叫 `h(11)`。印出什麼？

```c
int b[16];
void h(int i) {
    if (i == 1) { printf("%d ", b[1]); return; }
    if (i % 2 == 1) { b[i + 1]++; h(i + 1); }
    else { printf("%d ", b[i]); b[i / 2] += i / 2; h(i / 2); }
}
int main(void) { for (int k = 0; k < 16; k++) b[k] = 50 + k; h(11); return 0; }
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：起點和陣列換了，路徑也不同；做法一樣，用表格一行一行追。

        | 呼叫 | 動作 | 印出 |
        |---|---|---|
        | h(11) | 奇數，b[12] 62→63 | |
        | h(12) | 印 b[12]；b[6] 56→62 | 63 |
        | h(6) | 印 b[6]；b[3] 53→56 | 62 |
        | h(3) | 奇數，b[4] 54→55 | |
        | h(4) | 印 b[4]；b[2] 52→54 | 55 |
        | h(2) | 印 b[2]；b[1] 51→52 | 54 |
        | h(1) | 印 b[1] | 52 |

    - **答案**：`63 62 55 54 52`。印出來的都是被前一步改過的值，所以不能直接用 50 ＋ k。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 7.**（改自 [113 Q1b](#ex-113-q1b)・換數字）同一個分治求最大值的程式（每次呼叫結束都印 b），x[1..5] 改成 3, 1, 2, 8, 5，呼叫 `max(1, 5)`。印出什麼？

```c
int x[6] = {0, 3, 1, 2, 8, 5};
int max(int left, int right) {
    int b;
    if (left == right) b = x[left];
    else {
        int mid = (left + right) / 2;
        int c = max(left, mid);
        if (c > max(mid + 1, right)) b = c;
        else b = max(mid + 1, right);
    }
    printf("%d ", b);
    return b;
}
int main(void) { max(1, 5); return 0; }
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題被重複執行的是一個葉子；這題最大值在右半邊，最上層的比較不成立，**整個右子樹 max(4,5) 會被執行兩次**。
    - **追蹤**：
        - max(1,5)：mid 3
            - max(1,3)：mid 2
                - max(1,2)：max(1,1) 印 **3**、max(2,2) 印 **1**，3＞1 → 印 **3**
                - max(3,3) 印 **2**；3＞2 成立 → 印 **3**
            - 比較 3 ＞ max(4,5)：max(4,4) 印 **8**、max(5,5) 印 **5**，8＞5 → 印 **8**
            - 3＞8 不成立 → else 再呼叫一次 max(4,5)：又印 **8 5 8**
            - 最後印 **8**
    - **答案**：`3 1 3 2 3 8 5 8 8 5 8 8`（12 個數）。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 8.**（改自 [115 Q5b](#ex-115-q5b)・改條件）同一個有 `static int count` 的遞迴，連續呼叫兩次。印出什麼？

```c
int mystery(int *p, int n) {
    static int count = 0;
    count++;
    if (n <= 0) return count;
    if (*p > 10) return *p + mystery(p + 1, n - 1);
    return mystery(p + 1, n - 1);
}
int main(void) {
    int arr[] = {12, 7, 30, 9, 11};
    printf("%d\n", mystery(arr, 4));
    printf("%d\n", mystery(arr + 1, 2));
    return 0;
}
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只呼叫一次；這題呼叫兩次，`static` 的 count **不會重新歸零**，第二次接著第一次往上加。
    - **第一次 `mystery(arr, 4)`**：

        | 呼叫 | count | `*p` | 回傳 |
        |---|---|---|---|
        | mystery(arr, 4) | 1 | 12 ＞ 10 | 12 ＋ 下一層 |
        | mystery(arr+1, 3) | 2 | 7 | 下一層 |
        | mystery(arr+2, 2) | 3 | 30 ＞ 10 | 30 ＋ 下一層 |
        | mystery(arr+3, 1) | 4 | 9 | 下一層 |
        | mystery(arr+4, 0) | 5 | — | 回傳 count ＝ 5 |

        $12+30+5=$ **47**。
    - **第二次 `mystery(arr+1, 2)`**：count 從 5 接著加：7（count 6）→ 30（count 7）→ n ＝ 0（count 8）。$30+8=$ **38**。
    - **答案**：
        ```text
        47
        38
        ```

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


<div markdown="1">

**考古變化 9.**（改自 [114 Q1](#ex-114-q1)・換數字・改順序）(a) 快速冪 `for (c = 1; b > 0; b = b >> 1) { if (b % 2 == 1) c = c * a; a = a * a; }`，`a = 3, b = 11`，印出 c (b) 陣列 `s[j] = j`（j ＝ 0..15，其餘 0），只做一輪 `s[j] += s[j+1]`，但 **j 由 15 往 0**。印出 s[0]、s[5]、s[14]。

```c
int main(void) {
    int a = 3, b = 11, c;
    for (c = 1; b > 0; b = b >> 1) {
        if (b % 2 == 1) c = c * a;
        a = a * a;
    }
    printf("%d\n", c);
    int s[64] = {0};
    for (int j = 0; j < 16; j++) s[j] = j;
    for (int j = 15; j >= 0; j--) s[j] += s[j + 1];   /* 由大到小 */
    printf("%d %d %d\n", s[0], s[5], s[14]);
    return 0;
}
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 換數字；(b) 迴圈方向反過來，`s[j+1]` 在這一輪**已經被改過了**，結果完全不同。
    - **(a)**：

        | 這輪的 b | b 是奇數？ | c | 這輪結束時 a |
        |---|---|---|---|
        | 11（`1011`） | 是 → c ＝ 1 × 3 | 3 | 9 |
        | 5（`101`） | 是 → c ＝ 3 × 9 | 27 | 81 |
        | 2（`10`） | 否 | 27 | 6561 |
        | 1（`1`） | 是 → c ＝ 27 × 6561 | 177147 | 43046721 |

        印出 **177147** ＝ $3^{11}$（11 ＝ `1011`，所以是 $3^1\cdot3^2\cdot3^8$）。
    - **(b)**：j 從大到小，s[15] 先變成 15＋0，s[14] 加的是**新的** s[15]，以此類推，一輪就變成「從 j 加到 15」的**後綴和**：
        - s[14] ＝ 14＋15 ＝ **29**
        - s[5] ＝ 5＋6＋…＋15 ＝ **110**
        - s[0] ＝ 0＋1＋…＋15 ＝ **120**
    - **對照原題**：j 由小到大時，s[j+1] 還是舊的值，每一輪只把相鄰兩個加起來。迴圈的方向決定了讀到的是舊值還是新值。

    這段程式用 gcc 實際編譯執行過，輸出跟上面一樣。


### 單元 1 小考 {#u1-quiz}

**1-1.** `printf("%d", 5 & 3 | 4 ^ 6);`

??? quiz "看答案"
    **先加括號**：優先順序 `&` ＞ `^` ＞ `|`，所以是 `(5 & 3) | (4 ^ 6)`。

    - `5 & 3`：`101 & 011` ＝ `001` ＝ 1
    - `4 ^ 6`：`100 ^ 110` ＝ `010` ＝ 2
    - `1 | 2`：`01 | 10` ＝ `11` ＝ **3**

**1-2.** `int x = 10; printf("%d", x >> 1 + 1);`

??? quiz "看答案"
    `+` 的優先順序比 `>>` 高，所以是 `x >> (1 + 1)` ＝ `10 >> 2`，不是 `(10 >> 1) + 1`。

    10 ＝ `1010`，右移 2 位變成 `10` ＝ **2**（右移 2 位等於除以 $2^2$ 取整數：$\lfloor10/4\rfloor=2$）。

**1-3.** `int a[]={1,2,3,4,5}; int *p=a+1;` 印出 `*(p+2)` 和 `p[-1] + *p`？

??? quiz "看答案"
    p 指向 a[1]，所以 `p[k]` 就是 a[1+k]。

    - `*(p+2)` ＝ `p[2]` ＝ a[3] ＝ **4**
    - `p[-1] + *p` ＝ a[0] ＋ a[1] ＝ 1 ＋ 2 ＝ **3**

**1-4.** `f(n)` 在 `n<=1` 回傳 1，否則回傳 `f(n-1)+f(n-2)`。呼叫 `f(5)` 時 `f` 總共被呼叫幾次？

??? quiz "看答案"
    令 $C(n)$ ＝ 呼叫 `f(n)` 時，`f` 總共被呼叫幾次（包含這一次自己）。

    - $n\le1$：只有自己這一次，$C(0)=C(1)=1$。
    - $n\ge2$：自己 1 次，加上裡面 `f(n-1)` 引起的全部呼叫，再加上 `f(n-2)` 引起的全部呼叫：$C(n)=1+C(n-1)+C(n-2)$。

    | $n$ | 0 | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|---|
    | $C(n)$ | 1 | 1 | 1＋1＋1＝3 | 1＋3＋1＝5 | 1＋5＋3＝9 | 1＋9＋5＝**15** |

    單元 6 觀念課有這題的[呼叫樹動畫](#u6-0)，可以看到 f(2) 被重算了 3 次。

## 單元 2：排序 {#u2}

!!! key "一句話重點"
    排序題考三件事：**複雜度表**、**穩定性**、**手動模擬某一輪後的結果**。

### 2.0 觀念課：整理撲克牌的幾種方法 {#u2-0}

#### insertion sort：像整理手上的牌

一張一張拿起來，插到已經排好的那部分的正確位置。排 3, 1, 2：

| 步驟 | 手上（已排好） | 動作 | swap 次數 |
|---|---|---|---|
| 1 | 3 | 拿 3 | 0 |
| 2 | 1, 3 | 1 比 3 小，換一次 | 1 |
| 3 | 1, 2, 3 | 2 比 3 小換一次，比 1 大停下 | 1 |

共 2 次 swap。3, 1, 2 的**逆序對**（前面比後面大的組合）是 (3,1)、(3,2)，也是 2 個。每次相鄰交換剛好消掉一個逆序對，所以 **swap 次數 ＝ 逆序對數**。

已經排好的資料沒有逆序對，insertion sort 只要 $O(n)$（每個數只比一次就停）；完全反序時任兩個數都是逆序對，共 $\binom n2=\frac{n(n-1)}{2}$ 個，要 $O(n^2)$。

下面的動畫可以改成任何數列，按「下一步」看每一次比較和交換，右下角的 swap 次數最後一定等於逆序對數：

<div class="viz" data-viz="insertion" data-nums="5,2,4,6,1,3"></div>

#### quick sort 和 merge sort

- **quick sort**：選一個 pivot，比它小的放左邊、大的放右邊，再各自遞迴。pivot 剛好在中間時每次切一半，$O(n\log n)$；資料已經排好又每次選第一個當 pivot，每次只切掉一個，變成 $O(n^2)$。
- **merge sort**：切成兩半各自排好，再**合併**兩個排好的序列。合併 [1, 4, 7] 和 [2, 3, 9]：每次比較兩邊最前面的，小的拿出來 → 1, 2, 3, 4, 7, 9。這裡比較了 5 次：每比一次就輸出一個數，左邊用完之後，剩下的 9 直接接上去。長度 $m$、$n$ 的兩個序列最多比較 $m+n-1$ 次。

**為什麼 merge sort 是 $O(n\log n)$**：把 8 個數一直對半切：

```text
第 0 層：[5 2 4 7 1 3 2 6]
第 1 層：[5 2 4 7] [1 3 2 6]
第 2 層：[5 2] [4 7] [1 3] [2 6]
第 3 層：[5][2][4][7][1][3][2][6]
```

每一層分別是 1、2、4、8 段，每段 8、4、2、1 個數。

$n$ 個數每次減半，切 $\log_2 n$ 次才剩 1 個（$8\to4\to2\to1$ 是 3 次）。合併回去時，**每一層**的所有段加起來剛好是 $n$ 個數，每個數搬一次，所以一層 $O(n)$、共 $\log_2n$ 層 → $O(n\log n)$。不管資料長什麼樣都要切這麼多層，所以最差也一樣。

<figure class="fig">
<svg viewBox="0 0 360 246" role="img" aria-label="merge sort 合併的過程：5 2 4 7 1 3 2 6 先是 8 段各 1 個數，兩兩合併成 4 段（2 5、4 7、1 3、2 6），再合併成 2 段（2 4 5 7、1 2 3 6），最後合併成 1 段 1 2 2 3 4 5 6 7。每一層都是 8 個數，共合併 3 層。">
<rect class="box" x="52" y="10" width="30" height="30"/>
<text x="67" y="25" text-anchor="middle" dominant-baseline="central">5</text>
<rect class="box" x="90.5714" y="10" width="30" height="30"/>
<text x="105.571" y="25" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="box" x="129.143" y="10" width="30" height="30"/>
<text x="144.143" y="25" text-anchor="middle" dominant-baseline="central">4</text>
<rect class="box" x="167.714" y="10" width="30" height="30"/>
<text x="182.714" y="25" text-anchor="middle" dominant-baseline="central">7</text>
<rect class="box" x="206.286" y="10" width="30" height="30"/>
<text x="221.286" y="25" text-anchor="middle" dominant-baseline="central">1</text>
<rect class="box" x="244.857" y="10" width="30" height="30"/>
<text x="259.857" y="25" text-anchor="middle" dominant-baseline="central">3</text>
<rect class="box" x="283.429" y="10" width="30" height="30"/>
<text x="298.429" y="25" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="box" x="322" y="10" width="30" height="30"/>
<text x="337" y="25" text-anchor="middle" dominant-baseline="central">6</text>
<text x="42" y="25" text-anchor="end" dominant-baseline="central" class="sm">8 段</text>
<rect class="fa" x="52" y="76" width="30" height="30"/>
<text x="67" y="91" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fa" x="82" y="76" width="30" height="30"/>
<text x="97" y="91" text-anchor="middle" dominant-baseline="central">5</text>
<rect class="fa" x="132" y="76" width="30" height="30"/>
<text x="147" y="91" text-anchor="middle" dominant-baseline="central">4</text>
<rect class="fa" x="162" y="76" width="30" height="30"/>
<text x="177" y="91" text-anchor="middle" dominant-baseline="central">7</text>
<rect class="fa" x="212" y="76" width="30" height="30"/>
<text x="227" y="91" text-anchor="middle" dominant-baseline="central">1</text>
<rect class="fa" x="242" y="76" width="30" height="30"/>
<text x="257" y="91" text-anchor="middle" dominant-baseline="central">3</text>
<rect class="fa" x="292" y="76" width="30" height="30"/>
<text x="307" y="91" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fa" x="322" y="76" width="30" height="30"/>
<text x="337" y="91" text-anchor="middle" dominant-baseline="central">6</text>
<text x="42" y="91" text-anchor="end" dominant-baseline="central" class="sm">4 段</text>
<rect class="fa" x="52" y="142" width="30" height="30"/>
<text x="67" y="157" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fa" x="82" y="142" width="30" height="30"/>
<text x="97" y="157" text-anchor="middle" dominant-baseline="central">4</text>
<rect class="fa" x="112" y="142" width="30" height="30"/>
<text x="127" y="157" text-anchor="middle" dominant-baseline="central">5</text>
<rect class="fa" x="142" y="142" width="30" height="30"/>
<text x="157" y="157" text-anchor="middle" dominant-baseline="central">7</text>
<rect class="fa" x="232" y="142" width="30" height="30"/>
<text x="247" y="157" text-anchor="middle" dominant-baseline="central">1</text>
<rect class="fa" x="262" y="142" width="30" height="30"/>
<text x="277" y="157" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fa" x="292" y="142" width="30" height="30"/>
<text x="307" y="157" text-anchor="middle" dominant-baseline="central">3</text>
<rect class="fa" x="322" y="142" width="30" height="30"/>
<text x="337" y="157" text-anchor="middle" dominant-baseline="central">6</text>
<text x="42" y="157" text-anchor="end" dominant-baseline="central" class="sm">2 段</text>
<rect class="fc" x="82" y="208" width="30" height="30"/>
<text x="97" y="223" text-anchor="middle" dominant-baseline="central">1</text>
<rect class="fc" x="112" y="208" width="30" height="30"/>
<text x="127" y="223" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fc" x="142" y="208" width="30" height="30"/>
<text x="157" y="223" text-anchor="middle" dominant-baseline="central">2</text>
<rect class="fc" x="172" y="208" width="30" height="30"/>
<text x="187" y="223" text-anchor="middle" dominant-baseline="central">3</text>
<rect class="fc" x="202" y="208" width="30" height="30"/>
<text x="217" y="223" text-anchor="middle" dominant-baseline="central">4</text>
<rect class="fc" x="232" y="208" width="30" height="30"/>
<text x="247" y="223" text-anchor="middle" dominant-baseline="central">5</text>
<rect class="fc" x="262" y="208" width="30" height="30"/>
<text x="277" y="223" text-anchor="middle" dominant-baseline="central">6</text>
<rect class="fc" x="292" y="208" width="30" height="30"/>
<text x="307" y="223" text-anchor="middle" dominant-baseline="central">7</text>
<text x="42" y="223" text-anchor="end" dominant-baseline="central" class="sm">1 段</text>
<line class="arw" x1="67" y1="43" x2="75.1" y2="64.6"/>
<polygon class="ah" points="78.2,73.0 70.4,66.3 79.8,62.8"/>
<line class="arw" x1="105.571" y1="43" x2="92.5" y2="65.2"/>
<polygon class="ah" points="87.9,73.0 88.2,62.7 96.8,67.8"/>
<line class="arw" x1="144.143" y1="43" x2="153.9" y2="64.8"/>
<polygon class="ah" points="157.5,73.0 149.3,66.8 158.4,62.7"/>
<line class="arw" x1="182.714" y1="43" x2="171.3" y2="65.0"/>
<polygon class="ah" points="167.2,73.0 166.9,62.7 175.8,67.3"/>
<line class="arw" x1="221.286" y1="43" x2="232.7" y2="65.0"/>
<polygon class="ah" points="236.8,73.0 228.2,67.3 237.1,62.7"/>
<line class="arw" x1="259.857" y1="43" x2="250.1" y2="64.8"/>
<polygon class="ah" points="246.5,73.0 245.6,62.7 254.7,66.8"/>
<line class="arw" x1="298.429" y1="43" x2="311.5" y2="65.2"/>
<polygon class="ah" points="316.1,73.0 307.2,67.8 315.8,62.7"/>
<line class="arw" x1="337" y1="43" x2="328.9" y2="64.6"/>
<polygon class="ah" points="325.8,73.0 324.2,62.8 333.6,66.3"/>
<line class="arw" x1="82" y1="109" x2="99.1" y2="131.8"/>
<polygon class="ah" points="104.5,139.0 95.1,134.8 103.1,128.8"/>
<line class="arw" x1="162" y1="109" x2="131.5" y2="133.4"/>
<polygon class="ah" points="124.5,139.0 128.4,129.5 134.7,137.3"/>
<line class="arw" x1="242" y1="109" x2="272.5" y2="133.4"/>
<polygon class="ah" points="279.5,139.0 269.3,137.3 275.6,129.5"/>
<line class="arw" x1="322" y1="109" x2="304.9" y2="131.8"/>
<polygon class="ah" points="299.5,139.0 300.9,128.8 308.9,134.8"/>
<line class="arw" x1="112" y1="175" x2="171.3" y2="201.3"/>
<polygon class="ah" points="179.5,205.0 169.2,205.9 173.3,196.8"/>
<line class="arw" x1="292" y1="175" x2="232.7" y2="201.3"/>
<polygon class="ah" points="224.5,205.0 230.7,196.8 234.8,205.9"/>
</svg>
<figcaption>合併回去：每一層都把 8 個數各搬一次；8 段 → 4 段 → 2 段 → 1 段，共合併 3 層</figcaption>
</figure>

quick sort 平均也是這個道理：pivot 大概在中間時，每層把資料切成兩半、每層 partition 總共掃 $n$ 個。

#### partition：怎麼把資料分成兩邊？

quick sort 的核心是 **partition**：選一個 pivot，把比它小的換到左邊、比它大的換到右邊，pivot 放在兩邊中間。做完之後 **pivot 就在它排好之後的位置**，左右兩邊再各自遞迴。

**CLRS 的寫法（pivot 取最後一個）**：

```c
x = A[r];          /* pivot */
i = p - 1;
for (j = p; j < r; j++)
    if (A[j] <= x) {
        i++;
        swap(A[i], A[j]);
    }
swap(A[i + 1], A[r]);
```

**白話**：i 指著「≤ pivot 區」的最後一格。j 從左掃到右，看到 ≤ pivot 的數，就把它換到這一區的下一格（i 先加 1 再交換）。掃完之後，pivot 和 i＋1 那格交換。

排 5, 8, 1, 7, 3, 6, 2, 4（pivot 4）：

| j | A[j] | ≤ 4？ | 動作 | 陣列 |
|---|---|---|---|---|
| 0 | 5 | 否 | 不動 | 5, 8, 1, 7, 3, 6, 2, 4 |
| 1 | 8 | 否 | 不動 | 同上 |
| 2 | 1 | 是 | i＝0，交換 A[0]、A[2] | **1**, 8, **5**, 7, 3, 6, 2, 4 |
| 3 | 7 | 否 | 不動 | 同上 |
| 4 | 3 | 是 | i＝1，交換 A[1]、A[4] | 1, **3**, 5, 7, **8**, 6, 2, 4 |
| 5 | 6 | 否 | 不動 | 同上 |
| 6 | 2 | 是 | i＝2，交換 A[2]、A[6] | 1, 3, **2**, 7, 8, 6, **5**, 4 |
| 結束 | | | pivot 和 A[3] 交換 | 1, 3, 2, **4**, 8, 6, 5, 7 |

pivot 4 停在 index 3：左邊 1, 3, 2 都 ≤ 4，右邊 8, 6, 5, 7 都 ＞ 4。**兩邊都還沒排好**，接著各自遞迴。

**另一種寫法（pivot 取第一個，左右夾擊）**：很多資料結構課本用這種。i 從左往右找 **≥ pivot** 的數，j 從右往左找 **≤ pivot** 的數；兩個都停下、而且 i ＜ j 就交換，再繼續找；i、j 交錯（i ＞ j）就停，最後 pivot 和 A[j] 交換。同一組資料（pivot 5）：

| 回合 | i 停在 | j 停在 | 動作 | 陣列 |
|---|---|---|---|---|
| 1 | 8（index 1） | 4（index 7） | 交換 | 5, **4**, 1, 7, 3, 6, 2, **8** |
| 2 | 7（index 3） | 2（index 6） | 交換 | 5, 4, 1, **2**, 3, 6, **7**, 8 |
| 3 | 6（index 5） | 3（index 4） | i ＞ j，停 | 同上 |
| 結束 | | | pivot 和 A[4] 交換 | **3**, 4, 1, 2, **5**, 6, 7, 8 |

!!! trap "兩種寫法的中間過程不一樣"
    pivot 選誰、怎麼掃，partition 之後的陣列都不同（上面兩個表的結果就不一樣）。題目有指定就照題目；沒指定的話，**先寫出你用哪一種**（pivot 是誰、怎麼交換），再一步一步寫陣列。

#### heap：用陣列存的完全二元樹

完全二元樹可以一層一層放進陣列，不需要指標。0-based 時：

- 節點 $i$ 的左子節點 $2i+1$、右子節點 $2i+2$
- 父節點 $\lfloor(i-1)/2\rfloor$

**為什麼是 $2i+1$、$2i+2$**：一層一層、由左到右編號，每個節點在下一層佔兩個位置。根 0 的子節點是 1、2；1 的是 3、4；2 的是 5、6……節點 $i$ 前面有 $i$ 個節點（0 到 $i-1$），它們的子節點已經用掉 index 1 到 $2i$，所以 $i$ 的子節點從 $2i+1$ 開始。父節點的公式就是把這個反過來解。

<figure class="fig">
<svg viewBox="0 0 360 306" role="img" aria-label="一個 max heap 畫成樹，也存成陣列 9 7 8 3 5 6 4。index 1 的值 7，子節點在 index 2×1+1 = 3（值 3）和 2×1+2 = 4（值 5），樹上和陣列裡是同一組格子。">
<line class="ln" x1="166.237" y1="33.9784" x2="113.763" y2="72.0216"/>
<line class="ln" x1="193.763" y1="33.9784" x2="246.237" y2="72.0216"/>
<line class="ln" x1="89.579" y1="95.4314" x2="65.421" y2="126.569"/>
<line class="ln" x1="110.421" y1="95.4314" x2="134.579" y2="126.569"/>
<line class="ln" x1="249.579" y1="95.4314" x2="225.421" y2="126.569"/>
<line class="ln" x1="270.421" y1="95.4314" x2="294.579" y2="126.569"/>
<circle class="box" cx="180" cy="24" r="17"/>
<text x="180" y="24" text-anchor="middle" dominant-baseline="central">9</text>
<text x="206" y="9" text-anchor="middle" dominant-baseline="central" class="sm mono ">0</text>
<circle class="fa" cx="100" cy="82" r="17"/>
<text x="100" y="82" text-anchor="middle" dominant-baseline="central">7</text>
<text x="126" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ta">1</text>
<circle class="box" cx="260" cy="82" r="17"/>
<text x="260" y="82" text-anchor="middle" dominant-baseline="central">8</text>
<text x="286" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ">2</text>
<circle class="fb" cx="55" cy="140" r="17"/>
<text x="55" y="140" text-anchor="middle" dominant-baseline="central">3</text>
<text x="81" y="125" text-anchor="middle" dominant-baseline="central" class="sm mono tb">3</text>
<circle class="fb" cx="145" cy="140" r="17"/>
<text x="145" y="140" text-anchor="middle" dominant-baseline="central">5</text>
<text x="171" y="125" text-anchor="middle" dominant-baseline="central" class="sm mono tb">4</text>
<circle class="box" cx="215" cy="140" r="17"/>
<text x="215" y="140" text-anchor="middle" dominant-baseline="central">6</text>
<text x="241" y="125" text-anchor="middle" dominant-baseline="central" class="sm mono ">5</text>
<circle class="box" cx="305" cy="140" r="17"/>
<text x="305" y="140" text-anchor="middle" dominant-baseline="central">4</text>
<text x="331" y="125" text-anchor="middle" dominant-baseline="central" class="sm mono ">6</text>
<rect class="box" x="40" y="206" width="40" height="32"/>
<text x="60" y="222" text-anchor="middle" dominant-baseline="central">9</text>
<text x="60" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="fa" x="80" y="206" width="40" height="32"/>
<text x="100" y="222" text-anchor="middle" dominant-baseline="central">7</text>
<text x="100" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="120" y="206" width="40" height="32"/>
<text x="140" y="222" text-anchor="middle" dominant-baseline="central">8</text>
<text x="140" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="fb" x="160" y="206" width="40" height="32"/>
<text x="180" y="222" text-anchor="middle" dominant-baseline="central">3</text>
<text x="180" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="fb" x="200" y="206" width="40" height="32"/>
<text x="220" y="222" text-anchor="middle" dominant-baseline="central">5</text>
<text x="220" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="box" x="240" y="206" width="40" height="32"/>
<text x="260" y="222" text-anchor="middle" dominant-baseline="central">6</text>
<text x="260" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="280" y="206" width="40" height="32"/>
<text x="300" y="222" text-anchor="middle" dominant-baseline="central">4</text>
<text x="300" y="251" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<path class="arw-a" d="M100,204 Q140,176 168.9,198.5"/>
<polygon class="ah-a" points="176.0,204.0 165.8,202.4 172.0,194.5"/>
<text x="142" y="180" text-anchor="middle" dominant-baseline="central" class="sm mono ta">2i+1</text>
<path class="arw-a" d="M100,263 Q160,299 212.3,267.6"/>
<polygon class="ah-a" points="220.0,263.0 214.9,271.9 209.7,263.3"/>
<text x="160" y="291" text-anchor="middle" dominant-baseline="central" class="sm mono ta">2i+2</text>
<text x="32" y="222" text-anchor="end" dominant-baseline="central" class="sm">陣列</text>
<text x="32" y="251" text-anchor="end" dominant-baseline="central" class="sm mono">i</text>
</svg>
<figcaption>樹上的第 i 個節點就是陣列的第 i 格：子節點在 2i+1、2i+2，不用存指標</figcaption>
</figure>

（有些課本用 1-based：子節點 $2i$、$2i+1$，父節點 $\lfloor i/2\rfloor$。考試要看題目用哪一種。）

max heap 的規則：**每個節點都比它的子節點大**，所以最大的一定在根（陣列第 0 格）。heap sort 就是一直把根拿出來。

動畫上面是樹、下面是同一個陣列，交換時兩邊會一起動。「做到哪裡」改成「繼續做 heap sort」可以看完整排序：

<div class="viz" data-viz="heap" data-nums="5,3,8,1,9,6"></div>

#### 穩定性為什麼重要

**穩定（stable）**：值相同的元素，排序後保持原本的先後順序。

例如先依姓名排好，再依成績排序。如果用穩定的排序，同分的人還會維持姓名順序；不穩定的排序可能把同分的人打亂。radix sort 從個位數排到最高位，每一輪都**必須穩定**，前一輪排好的順序才不會被破壞。

#### 哪些排序不穩定？用同一組資料試試

把兩個 2 標成 $2_a$、$2_b$（$2_a$ 在前面），排 $2_a, 2_b, 1$：

| 排序 | 過程 | 結果 |
|---|---|---|
| insertion | $2_b$ 不比 $2_a$ 小，不動；1 一路往前插 | $1, 2_a, 2_b$，穩定 |
| merge | 右半先排成 $1, 2_b$；合併時 $2_a$、$2_b$ 一樣大，先拿左邊的 $2_a$ | $1, 2_a, 2_b$，穩定 |
| selection | 最小的 1 和第一格的 $2_a$ 交換，$2_a$ 被丟到最後 | $1, 2_b, 2_a$，**不穩定** |
| quick（CLRS） | pivot 是 1，沒有數比它小，最後 1 和第一格的 $2_a$ 交換 | $1, 2_b, 2_a$，**不穩定** |
| heap | 根 $2_a$ 和最後一格的 1 交換，$2_a$ 直接跑到最後 | $1, 2_b, 2_a$，**不穩定** |

**規律**：不穩定的排序都有**跳過中間元素的遠距離交換**，可能把一個值丟到另一個相同值的後面。insertion、bubble 只交換相鄰的兩個，而且只在前面「比較大」時才換；merge 遇到一樣大時先拿左邊的，所以都穩定。

!!! key "排序題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | insertion sort 的 swap 次數 | 數逆序對（[2.2](#u2-2)） |
    | heap sort 建 heap | bottom-up：從 index $\lfloor n/2\rfloor-1$ 往前，每個做 sift-down（[2.3](#u2-3)） |
    | heap sort 輸出一個之後 | 根和最後一格交換，heap 少一格，新的根往下 sift-down |
    | radix sort 第 k 輪 | 照第 k 位放進桶子，桶內保持上一輪的順序（[2.4](#u2-4)） |
    | quick sort 做一次 partition | 先寫用哪一種 partition、pivot 是誰，再一步一步寫陣列 |
    | 誰穩定 | 穩定：bubble、insertion、merge、radix；不穩定：selection、quick、heap |
    | 最差複雜度 | quick 最差 $O(n^2)$；merge、heap 都是 $O(n\log n)$（[2.1](#u2-1)） |

    名詞對照：pivot（基準）、partition（分割）、inversion（逆序對）、stable（穩定）、in-place（原地：不另開陣列，只用少量額外空間）。

!!! read "還不懂？看別人怎麼講"
    - **動畫**：[VisuAlgo 排序（中文）](https://visualgo.net/zh/sorting)：選一種排序、輸入考古題的數字，一步一步看每次比較和交換。insertion、quick、merge、radix 都有。

#### 換你試試

**T-1.** 2, 4, 1, 3 用 insertion sort 要 swap 幾次？

??? quiz "看答案"
    數逆序對（前面比後面大的組合）：2 後面比它小的有 1 → 1 個；4 後面比它小的有 1、3 → 2 個；1 後面沒有比它小的。共 3 個逆序對 → swap **3 次**。

**T-2.** 0-based heap 陣列中，index 5 的父節點是幾號？index 1 的子節點呢？

??? quiz "看答案"
    父節點 $\lfloor(5-1)/2\rfloor=\lfloor4/2\rfloor=$ **2**；index 1 的子節點是 $2\cdot1+1=$ **3** 和 $2\cdot1+2=$ **4**。檢查：index 2 的子節點是 $5$、$6$，所以 5 的父節點確實是 2。

**T-3.** 為什麼 quick sort 對「已經排好」的資料最慢？

??? quiz "看答案"
    每次選第一個當 pivot，它剛好是最小的，切出來一邊 0 個、一邊 $n-1$ 個，只少了一個。第一層比較 $n-1$ 次、第二層 $n-2$ 次……總共 $(n-1)+(n-2)+\cdots+1=\frac{n(n-1)}{2}$ 次，所以是 $O(n^2)$。

### 2.1 比較表（必背） {#u2-1}

| 演算法 | 最佳 | 平均 | 最差 | 穩定 | 額外空間 |
|---|---|---|---|---|---|
| bubble | $O(n)$ | $O(n^2)$ | $O(n^2)$ | ✓ | $O(1)$ |
| insertion | $O(n)$ | $O(n^2)$ | $O(n^2)$ | ✓ | $O(1)$ |
| selection | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | ✗ | $O(1)$ |
| quick | $O(n\log n)$ | $O(n\log n)$ | $O(n^2)$ | ✗ | $O(\log n)$ |
| merge | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | ✓ | $O(n)$ |
| heap | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | ✗ | $O(1)$ |
| radix（$d$ 位數、基數 $r$） | $O(d(n+r))$ | | | ✓ | $O(n+r)$ |

**這張表的每一格是怎麼來的**：

- bubble、insertion **最佳 $O(n)$**：資料已排好時，每個數只比一次就知道不用動（bubble 要加「這一輪沒交換就停」）。
- selection **永遠 $O(n^2)$**：每一輪都要掃過剩下的全部元素才知道誰最小，比較次數固定是 $(n-1)+(n-2)+\cdots+1=\frac{n(n-1)}{2}$，跟資料長什麼樣無關。
- quick 的**額外空間 $O(\log n)$**：是遞迴的深度（平均切 $\log n$ 層）；最差情況深度是 $n$。
- heap **$O(n\log n)$**：建 heap $O(n)$，之後拿 $n$ 次根，每次 sift-down 最多走樹高 $\log n$ 層。
- radix **$O(d(n+r))$**：做 $d$ 輪（位數），每輪把 $n$ 個數分進 $r$ 個桶子再收回。

<div id="ex-115-q9"></div>

!!! example "115 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. For each of the following sorting algorithms, state its worst-case time complexity using Big-O notation (e.g., $O(n)$).

    (a) (2%) Bubble sort

    (b) (2%) Insertion sort

    (c) (2%) Quick sort

    (d) (2%) Merge sort

    (e) (2%) Heap sort

    </div>

    **這題在問什麼**　寫出五種排序的最壞情況（worst-case）時間複雜度，用 Big-O 表示，例如 $O(n)$。只問最壞，不用寫平均和最好。

    **怎麼解**　查上面比較表的「最差」那一欄。最容易錯的是 quick sort：它平均很快，最壞卻是 $O(n^2)$。

    **詳解**

    - (a) Bubble sort：**$O(n^2)$**
    - (b) Insertion sort：**$O(n^2)$**
    - (c) Quick sort：**$O(n^2)$**，pivot 每次都選到最大或最小的時候（例如資料已經排好、每次選最後一個當 pivot）
    - (d) Merge sort：**$O(n\log n)$**
    - (e) Heap sort：**$O(n\log n)$**

<div class="vq" data-qid="v-115-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q9.** 同樣是五種排序的時間複雜度，改問最好的情況，以及什麼樣的輸入會達到。

<div class="en-q" markdown="1">

For each of the following sorting algorithms, state its best-case time complexity using Big-O notation, and describe an input that achieves it. Assume that the keys are distinct, and that bubble sort stops as soon as a pass makes no swaps.

(a) Bubble sort (b) Insertion sort (c) Quick sort (d) Merge sort (e) Heap sort

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一種都問自己：資料長什麼樣子時，這個演算法做最少的事？能不能少到只看每個元素一次？

    **詳解**

    - **(a) Bubble sort：$O(n)$**。輸入已經排好時，第一輪比較 $n-1$ 次、一次都沒交換，就停了。
    - **(b) Insertion sort：$O(n)$**。輸入已經排好時，每個新元素只跟前一個比一次就停，共 $n-1$ 次比較。
    - **(c) Quick sort：$O(n\log n)$**。每次 pivot 都剛好把陣列切成一半，遞迴樹有 $\log n$ 層，每層的 partition 加起來做 $O(n)$ 的事。
    - **(d) Merge sort：$O(n\log n)$**。不管輸入長什麼樣子，都要切成一半、一層一層合併；就算已經排好，每一層合併還是要比較大約 $n/2$ 次，共 $\log n$ 層。
    - **(e) Heap sort：$O(n\log n)$**。建 heap 是 $O(n)$，但之後每拿出一個最大值，換到根的元素都要往下 sift-down 大約 $\log n$ 層；鍵值都不同時省不掉。

    只有 bubble sort 和 insertion sort 能利用「已經排好」做到線性時間。

    **答案**：(a) $O(n)$；(b) $O(n)$；(c) $O(n\log n)$；(d) $O(n\log n)$；(e) $O(n\log n)$。

</div>

<div id="ex-113-q3"></div>

!!! example "113 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Please indicate whether each of the following sorting algorithms is a stable sort or not: bubble sort, heap sort, quick sort, merge sort, radix sort.

    </div>

    **這題在問什麼**　判斷五種排序各是不是 stable sort（穩定排序）。穩定的意思是：**值相同的兩筆資料，排序後的前後順序跟排序前一樣**。例如依成績排序，甲、乙都考 80 分，原本甲在乙前面，穩定的排序保證排完甲還在乙前面。

    **怎麼解**　看演算法會不會讓相同的值「跳過彼此」：只交換相鄰的元素，或合併時相同的值先拿左邊的，就是穩定；會把元素一次搬很遠（跟遠處的元素交換）的，通常不穩定。說它不穩定時，舉一個反例最清楚。

    **詳解**　下面用 $2_a$、$2_b$ 標出兩個相同的 2，原本 $2_a$ 在前面。

    | 演算法 | 穩定？ | 理由 |
    |---|---|---|
    | bubble sort | **stable** | 只交換相鄰的兩個，相等時不交換 |
    | heap sort | **not stable** | 根和最後一個交換，元素一次搬很遠。$2_a, 2_b, 1$ 本身就是 max heap，第一步 $2_a$ 就被換到最後，結果是 $1, 2_b, 2_a$ |
    | quick sort | **not stable** | partition 時跟遠處的元素交換。$2_a, 2_b, 1$ 用最後一個當 pivot，第一次 partition 就把 $2_a$ 換到最後，結果也是 $1, 2_b, 2_a$ |
    | merge sort | **stable** | 合併時兩邊相等，就先拿左半邊的 |
    | radix sort | **stable** | 每一輪都用穩定的方法分桶，否則上一輪排好的順序會被打亂（[2.4](#u2-4)） |

<div class="vq" data-qid="v-113-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q3.** 同樣是判斷排序方法穩不穩定，換另外四種方法，不穩定的要舉例子。

<div class="en-q" markdown="1">

Indicate whether each of the following sorting algorithms is a stable sort or not: insertion sort, selection sort, shell sort (with gaps 2 and then 1), counting sort. For each one that is not stable, give a small input that shows it.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　穩定（stable）是說相同的鍵值，排完之後還保持原本的先後。看每種方法會不會讓一個元素「跳過」和它相等的元素。下面用 $2_a$、$2_b$ 標出兩個相同的 2，原本 $2_a$ 在前面。

    **詳解**

    | 演算法 | 穩定？ |
    |---|---|
    | insertion sort | **stable** |
    | selection sort | **not stable** |
    | shell sort | **not stable** |
    | counting sort | **stable** |

    - **insertion sort**：新的數只往前越過比它**大**的數，遇到相等的就停，不會跑到相同的數前面。
    - **selection sort**：把最小的換到前面時，被換走的數一次跳很遠。例：$2_a,2_b,1$，第一步把 1 和 $2_a$ 交換，得到 $1,2_b,2_a$，兩個 2 的順序反了。
    - **shell sort**：間隔大的時候，交換會跨過中間的數。例：$3,2_a,2_b,1$，gap 2 時 3 和 $2_b$ 交換、$2_a$ 和 1 交換，變成 $2_b,1,3,2_a$；gap 1 再排一次，得到 $1,2_b,2_a,3$。
    - **counting sort**：數完每個鍵值有幾個之後，從輸入的**最後一個往前**一個一個放到輸出的位置，相同的鍵值放進去的順序跟原本一樣。

    我用程式照上面的例子實際排過，結果一樣。

    **答案**：insertion sort、counting sort 是 stable；selection sort、shell sort 不是。

</div>

!!! trap "陷阱"
    quick sort 的**最差**是 $O(n^2)$（已排序的資料、每次選到最大或最小當 pivot）。考最差複雜度時很多人寫成 $O(n\log n)$。

### 2.2 insertion sort 與逆序數 {#u2-2}

**insertion sort 的 swap 次數 ＝ 逆序對（inversion）數**：每次 swap 剛好消掉一個逆序對。

<div id="ex-112-q2"></div>

!!! example "112 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. The pseudo code for the insertion sort is given as follows.

    ```text
    Read input elements into a[ ]; //stored in a[1], a[2], ..., a[n]
    for i = 2 to n do
    {
       j = i;
       while (j >= 2) and  (a[j] < a[j-1]) do
       {
           Swap(a[j], a[j-1]); // exchange a[j] and a[j-1]
           j = j-1;
       }
    }
    ```

    (a) (5%) Suppose that the input elements are 3, 9, 6, 5, 8, 2. How many times (counts) are needed for the execution of `Swap( )`?

    (b) (5%) Suppose that the input is a permutation of $\{1,2,3,\dots,n\}$. What permutation will make `Swap( )` be executed the least times? How many times?

    (c) (5%) Suppose that the input is a permutation of $\{1,2,3,\dots,n\}$. What permutation will make `Swap( )` be executed the most times? How many times?

    </div>

    **這題在問什麼**　題目給 insertion sort 的虛擬碼（pseudo code）：第 i 個數一路往左跟前一個比，比前一個小就交換（Swap，exchange 是互換），直到不比前一個小為止。三小題都問 Swap 執行幾次：(a) 輸入 3, 9, 6, 5, 8, 2 時是幾次；(b)(c) 輸入是 1～n 的某一種排列（permutation），哪一種排列交換**最少**、哪一種**最多**，各是幾次。

    **怎麼解**　每次 Swap 交換相鄰的兩個、而且是前面比後面大，剛好消掉一個**逆序對**（inversion：前面的數比後面的數大的一對），其他數對的前後關係都不變。排好時逆序對是 0，所以 **Swap 的次數 ＝ 一開始的逆序對個數**。(a) 直接數逆序對；(b)(c) 找逆序對最少、最多的排列。

    **(a) 詳解**　每個數，數它後面有幾個比它小：

    - 3：後面的 2 → 1 個
    - 9：6, 5, 8, 2 → 4 個
    - 6：5, 2 → 2 個
    - 5：2 → 1 個
    - 8：2 → 1 個

    共 $1+4+2+1+1=9$，Swap 執行 **9 次**。

    **(b) 詳解**　已經排好的 **$1,2,\dots,n$** 沒有逆序對，while 每次第一個比較就停，Swap **0 次**。

    **(c) 詳解**　完全反過來的 **$n,n-1,\dots,1$**，任兩個數都是逆序對，共 $\binom n2$ 個，Swap **$\frac{n(n-1)}{2}$ 次**。也可以這樣看：第 i 個數要一路換到最前面，換 $i-1$ 次，$1+2+\cdots+(n-1)=\frac{n(n-1)}2$。

<div class="vq" data-qid="v-112-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q2.** 同樣的 insertion sort，換一組輸入，除了 swap 次數，也算比較次數和隨機輸入的平均。另外 [2.8 考古變化 1](#q-u2-exam-1) 也改自這題。

<div class="en-q" markdown="1">

The pseudo code for the insertion sort is given as follows.

```text
for i = 2 to n do
{
   j = i;
   while (j >= 2) and (a[j] < a[j-1]) do
   {
       Swap(a[j], a[j-1]);
       j = j-1;
   }
}
```

(a) For the input 5, 1, 4, 2, 6, 3 (stored in a[1..6]), how many times is `Swap( )` executed?

(b) How many times is the comparison `a[j] < a[j-1]` evaluated? (When `j >= 2` is false, the comparison is not evaluated.)

(c) If the input is a random permutation of $\{1,2,\dots,n\}$, with all permutations equally likely, what is the expected number of `Swap( )` calls? Give its value for $n=6$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 每次 Swap 剛好消掉一對逆序（前面的比後面的大），所以 Swap 的次數 ＝ 逆序數。
    2. 比較次數：每一輪 i，每次 Swap 前都比較一次；最後一次比較不成立才停，除非新的數一路換到 a[1]（那時是 `j >= 2` 不成立，不用比較）。
    3. 隨機排列裡，任何一對數是逆序的機率都是 1/2。

    **詳解**

    | i | 新的數 | Swap | 比較 | 之後 |
    |---|---|---|---|---|
    | 2 | 1 | 1 | 1 | 1 5 4 2 6 3 |
    | 3 | 4 | 1 | 2 | 1 4 5 2 6 3 |
    | 4 | 2 | 2 | 3 | 1 2 4 5 6 3 |
    | 5 | 6 | 0 | 1 | 1 2 4 5 6 3 |
    | 6 | 3 | 3 | 4 | 1 2 3 4 5 6 |

    **(a)** ${1+1+2+0+3=7}$ 次。逆序對是 (5,1)、(5,4)、(5,2)、(5,3)、(4,2)、(4,3)、(6,3)，也是 7 對。

    **(b)** ${1+2+3+1+4=11}$ 次。i ＝ 2 時 1 一路換到 a[1]，迴圈因為 `j >= 2` 不成立而停，沒有多比一次；其他四輪都多比了一次不成立的比較。

    **(c)** 一共有 $\binom n2$ 對數，每一對是逆序的機率是 1/2，期望值是

    $$\frac12\binom n2=\frac{n(n-1)}4$$

    $n=6$ 時是 ${30\div4=7.5}$ 次。我用程式把 6 個數的 720 種排列全部跑過，平均也是 7.5。

    **答案**：(a) 7 次；(b) 11 次；(c) $\frac{n(n-1)}4$，$n=6$ 時 7.5 次。

</div>

<div class="viz" data-viz="insertion" data-nums="3,9,6,5,8,2" data-title="112 Q2 的數列：swap 次數 ＝ 逆序對數"></div>

#### two-way insertion sort：往兩邊挪（102 Q3）

普通 insertion sort 插入新的數時，只能把比它大的數一個一個往右挪。two-way insertion sort 把輸出陣列想成**頭尾相接的一圈**，已經排好的數在圈上連成一段；新的數進來時，可以把**比它小的全部往左挪一格**，也可以把**比它大的全部往右挪一格**，挑要挪比較少的那一邊。兩邊都能挪，平均的移動次數大約少一半，但比較次數一樣，所以時間複雜度還是 $O(n^2)$。

<div id="ex-102-q3"></div>

!!! example "102 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. **Two-way insertion sort (total 10%):**

    Suppose the output sorted sequence is increasing. The two-way insertion sort is a modification of the simple insertion sort (straightforward insertion sort), described as follows. After read the input elements, a separate output array `a[0]`, `a[1]`, `a[2]`, … `a[n-1]` is used to store the sorted sequence. This output array acts as a circular structure, that is, the right position of `a[i]` is `a[i+1]` if 0 ≤ i ≤ n-2, and the right position of `a[n-1]` is `a[0]`. The first input element is put into `a[0]` initially. Once a contiguous group of elements are in the array, room for a new input element is made by shifting all smaller elements one step to the left or all larger element one step to the right. The choice of left-shift or right-shift to perform depends on which would cause the smallest amount of shifts. Use the following 6 input elements to illustrate how this algorithm works. You have to show the content of the output array after each input element is inserted into the array.

    27, 35, 43, 31, 29, 33.

    </div>

    **這題在問什麼**　題目先介紹 two-way insertion sort，再要你用 27, 35, 43, 31, 29, 33 示範，寫出**每放進一個數之後**輸出陣列的內容。規則整理成四條：

    1. 輸出陣列 a[0]～a[5] 頭尾相接：a[5] 的右邊是 a[0]，a[0] 的左邊是 a[5]。
    2. 第一個數放在 a[0]。
    3. 已經放好的數在圈上連成一段，由小到大。新的數進來時，把比它小的全部往左挪一格，或把比它大的全部往右挪一格，空出位置給它。
    4. 挑要挪比較少的那一邊。

    **怎麼解**　每一步先數「比新的數小的有幾個」和「比它大的有幾個」，往少的那一邊挪。往左挪時，最左邊的數會繞到 a[5]、a[4]……這些格子。題目沒有規定兩邊一樣多時怎麼辦，這組數字剛好沒有平手；遇到平手時，寫清楚自己選哪一邊即可。

    **詳解**

    - 27：放在 a[0]。
    - 35：比它小的 1 個、比它大的 0 個。往右挪 0 個最少，等於直接放在 27 右邊的 a[1]。
    - 43：小 2 個、大 0 個，直接放在 a[2]。
    - 31：小 1 個（27）、大 2 個（35、43），往左挪比較少：27 從 a[0] 挪到 a[5]，31 放進 a[0]。
    - 29：小 1 個（27）、大 3 個，27 從 a[5] 挪到 a[4]，29 放進 a[5]。
    - 33：小 3 個（27、29、31）、大 2 個（35、43），往右挪比較少：43 挪到 a[3]、35 挪到 a[2]，33 放進 a[1]。

    每放進一個數之後的陣列（空白表示那一格還沒放數）：

    | 放入 | a[0] | a[1] | a[2] | a[3] | a[4] | a[5] |
    |---|---|---|---|---|---|---|
    | 27 | 27 | | | | | |
    | 35 | 27 | 35 | | | | |
    | 43 | 27 | 35 | 43 | | | |
    | 31 | 31 | 35 | 43 | | | 27 |
    | 29 | 31 | 35 | 43 | | 27 | 29 |
    | 33 | 31 | 33 | 35 | 43 | 27 | 29 |

    最後從 a[4] 開始繞一圈讀：27, 29, 31, 33, 35, 43，排好了。

    一共只挪了 $0+0+0+1+1+2=4$ 次；普通 insertion sort 要挪 $0+0+0+2+3+2=7$ 次（31 要讓 35、43 往右，29 要讓 31、35、43 往右，33 要讓 35、43 往右）。

<div class="vq" data-qid="v-102-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q3.** 同樣是 two-way insertion sort，換一組輸入，算總共挪了幾次。

<div class="en-q" markdown="1">

Use the two-way insertion sort to sort the input 50, 20, 70, 60, 10, 30 into increasing order. As in the original question, the output array `a[0]`, …, `a[5]` is circular (the right position of `a[5]` is `a[0]`), the first element is put into `a[0]`, and room for each new element is made by shifting all smaller elements one step to the left or all larger elements one step to the right, whichever needs fewer shifts.

Show the output array after each element is inserted. How many shifts are made in total, and how many would the simple insertion sort make?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一步先數「比新的數小的有幾個」和「比它大的有幾個」，往少的那一邊挪。往左挪時，最左邊的數會繞到 a[5]、a[4]……這些格子。這組數字沒有兩邊一樣多的情況。

    **詳解**

    - 50：放在 a[0]。
    - 20：小 0 個、大 1 個，往左挪 0 個：直接放在 50 左邊，也就是繞到 a[5]。
    - 70：小 2 個、大 0 個，直接放在 50 右邊的 a[1]。
    - 60：小 2 個（20、50）、大 1 個（70），往右挪：70 從 a[1] 挪到 a[2]，60 放進 a[1]。
    - 10：小 0 個、大 4 個，直接放在 20 左邊的 a[4]。
    - 30：小 2 個（10、20）、大 3 個（50、60、70），往左挪：10 從 a[4] 挪到 a[3]、20 從 a[5] 挪到 a[4]，30 放進 a[5]。

    | 放入 | a[0] | a[1] | a[2] | a[3] | a[4] | a[5] |
    |---|---|---|---|---|---|---|
    | 50 | 50 | | | | | |
    | 20 | 50 | | | | | 20 |
    | 70 | 50 | 70 | | | | 20 |
    | 60 | 50 | 60 | 70 | | | 20 |
    | 10 | 50 | 60 | 70 | | 10 | 20 |
    | 30 | 50 | 60 | 70 | 10 | 20 | 30 |

    最後從 a[3] 開始繞一圈讀：10, 20, 30, 50, 60, 70。

    總共挪了 ${0+0+1+0+2=3}$ 次。普通 insertion sort 每挪一次消掉一對逆序，這組輸入有 9 對逆序，要挪 9 次。我用程式照同樣的規則模擬過（也用它重算了原題，結果跟原題一樣）。

    **答案**：最後的陣列是 50, 60, 70, 10, 20, 30（從 a[3] 開始讀）；two-way 挪 3 次，普通 insertion sort 挪 9 次。

</div>

### 2.3 heap sort {#u2-3}

**建 heap**：從最後一個非葉節點往前，每個做 sift-down。最後一個非葉節點在 0-based 是 index $\lfloor n/2\rfloor-1$（1-based 是 $\lfloor n/2\rfloor$），因為它後面的節點 $2i+1\ge n$，都沒有子節點。

**為什麼建 heap 只要 $O(n)$**：一半的節點是葉子，不用動；四分之一的節點最多往下 1 層；八分之一最多 2 層……加起來 $\frac n4\cdot1+\frac n8\cdot2+\frac n{16}\cdot3+\cdots$ 不超過 $n$。

**輸出**：把根（最大）和最後一個交換，heap 大小減 1，對根做 sift-down。

<div id="ex-111-q4"></div>

!!! example "111 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. (a) (10%) If we use the heap sort method to sort 14, 4, 19, 2, 18, 7, 17, 9, 16, 13 into increasing order, the first phase is to build a maximum heap. Please draw the heap tree after the first phase finishes.

    (b) (5%) The second phase of the heap sort is to output the solution. Please draw the heap tree after the first maximum is output and the heap is restored.

    </div>

    **這題在問什麼**　用 heap sort 把 10 個數排成遞增（increasing order）。heap sort 分兩個階段（phase）：(a) 第一階段建一個 max heap，畫出建好的 heap；(b) 第二階段開始輸出，畫出輸出第一個最大值、heap 恢復（restored）成 max heap 之後的樣子。

    **怎麼解**　(a) 用 bottom-up 建 heap：從最後一個非葉節點往前，每個做 sift-down（跟較大的子節點交換，一路往下，直到比兩個子節點都大）。(b) 根（最大值）和最後一個交換，heap 大小減 1，再對新的根做 sift-down。

    **(a) 詳解**　$n=10$，最後一個非葉節點是 index $\lfloor10/2\rfloor-1=4$（值 18），從 index 4 往前做：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 4（18） | 子節點 13，18 較大，不動 | 14, 4, 19, 2, 18, 7, 17, 9, 16, 13 |
    | index 3（2） | 子節點 9、16，和 16 交換 | 14, 4, 19, **16**, 18, 7, 17, 9, **2**, 13 |
    | index 2（19） | 子節點 7、17，19 較大，不動 | 同上 |
    | index 1（4） | 子節點 16、18，和 18 交換；4 到 index 4，子節點 13，再交換 | 14, **18**, 19, 16, **13**, 7, 17, 9, 2, **4** |
    | index 0（14） | 子節點 18、19，和 19 交換；14 到 index 2，子節點 7、17，再和 17 交換 | **19**, 18, **17**, 16, 13, 7, **14**, 9, 2, 4 |

    建好的 max heap 是 `19, 18, 17, 16, 13, 7, 14, 9, 2, 4`：

    ```text
                19
             /       \
          18           17
        /    \        /   \
      16      13     7     14
     /  \    /
    9    2  4
    ```

    **(b) 詳解**　輸出 19：19 和最後的 4 交換，heap 剩 9 個，對根的 4 做 sift-down：

    - 4 的子節點 18、17 → 和 18 交換
    - 4 到 index 1，子節點 16、13 → 和 16 交換
    - 4 到 index 3，子節點 9、2 → 和 9 交換

    恢復後的 heap 是 `18, 16, 17, 9, 13, 7, 14, 4, 2`（19 已經排好，留在陣列最後，不算在 heap 裡）：

    ```text
                18
             /       \
          16           17
        /    \        /   \
       9      13     7     14
     /  \
    4    2
    ```

    建 heap 要用 **bottom-up**（從 index 4 往前 sift-down），不是一個一個插入。兩種方法的結果可能不同；題目說的是 heap sort 的第一階段，就用 bottom-up。

<div class="vq" data-qid="v-111-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q4.** 同樣是建 max heap，改成比較「一個一個插入」和「bottom-up」兩種建法。另外 [2.8 考古變化 2](#q-u2-exam-2) 也改自這題。

<div class="en-q" markdown="1">

Build a max heap from the elements 4, 9, 2, 11, 7, 15, 13 in two ways:

(a) Insert the elements one at a time, in the given order (each insertion sifts the new element up).

(b) Bottom-up: put the elements into an array in the given order, then sift down from the last non-leaf node back to the root.

Give the resulting array and the number of swaps for each method. Are the two heaps the same?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　陣列從 index 0 開始，index i 的孩子是 2i＋1、2i＋2，父親是 ⌊(i−1)/2⌋。(a) 新元素放在最後，比父親大就交換，一路往上。(b) 最後一個非葉節點是 index ⌊7/2⌋−1 ＝ 2，從 2、1、0 依序 sift-down（跟比較大的孩子交換，直到兩個孩子都比它小）。

    **詳解**

    **(a) 一個一個插入**：

    | 插入 | 交換 | 之後的陣列 |
    |---|---|---|
    | 4 | 0 | 4 |
    | 9 | 1 | 9, 4 |
    | 2 | 0 | 9, 4, 2 |
    | 11 | 2 | 11, 9, 2, 4 |
    | 7 | 0 | 11, 9, 2, 4, 7 |
    | 15 | 2 | 15, 9, 11, 4, 7, 2 |
    | 13 | 1 | 15, 9, 13, 4, 7, 2, 11 |

    結果是 **15, 9, 13, 4, 7, 2, 11**，交換 6 次。

    **(b) bottom-up**：

    | 處理 | 動作 | 之後的陣列 |
    |---|---|---|
    | index 2（2） | 孩子 15、13，和 15 交換 | 4, 9, 15, 11, 7, 2, 13 |
    | index 1（9） | 孩子 11、7，和 11 交換 | 4, 11, 15, 9, 7, 2, 13 |
    | index 0（4） | 孩子 11、15，和 15 交換；到 index 2，孩子 2、13，再和 13 交換 | 15, 11, 13, 9, 7, 2, 4 |

    結果是 **15, 11, 13, 9, 7, 2, 4**，交換 4 次。

    兩個都是合法的 max heap，但**不一樣**：建法不同，結果可能不同。bottom-up 的總時間是 $O(n)$，一個一個插入最壞是 $O(n\log n)$。我用程式照兩種方法建過，結果跟上面一樣。

    **答案**：(a) 15, 9, 13, 4, 7, 2, 11，交換 6 次；(b) 15, 11, 13, 9, 7, 2, 4，交換 4 次；兩個不一樣。

</div>

<div class="viz" data-viz="heap" data-nums="14,4,19,2,18,7,17,9,16,13" data-sort="sort" data-title="111 Q4：建 heap 再做 heap sort"></div>

<div id="ex-100-q5"></div>

!!! example "100 Q5（20%）"
    <div class="en-q" markdown="1">

    [Search & Sort 20%]

    5\. (a). Is this tree a Max Heap? Explain why. (10%)

    (b). Assume the tree is Max Heap, Draw the Max Heap after deleting Max element twice. (10%)

    ```text
          ___33___
         /        \
        20        _14
       /  \      /   \
      8    4    10    11
     /
    7
    ```

    </div>

    **這題在問什麼**　(a) 判斷圖上這棵樹是不是 max heap，並說明理由。(b) 假設它是 max heap，連續刪除最大值兩次，畫出最後的 heap。

    **怎麼解**　max heap 要同時滿足兩個條件：

    1. **形狀**：是 complete binary tree，除了最後一層，每一層都是滿的，最後一層的節點從左邊開始排。
    2. **大小**：每個節點都大於或等於它的孩子，所以根最大。

    刪除最大值：拿走根，把**最後一個節點**（最下層最右邊）搬到根，再往下 sift-down：跟比較大的那個孩子交換，直到它比兩個孩子都大，或已經沒有孩子。這跟 heap sort 每一輪做的事一樣。

    **詳解**

    (a) **是 max heap**。

    - 形狀：前三層 33；20、14；8、4、10、11 都是滿的，第四層只有 7，在最左邊，所以是 complete binary tree。
    - 大小：33 ≥ 20、14；20 ≥ 8、4；14 ≥ 10、11；8 ≥ 7，每個節點都不小於它的孩子。

    用陣列存就是 `[33, 20, 14, 8, 4, 10, 11, 7]`。

    (b) 第一次刪除：拿走 33，最後一個 7 搬到根。7 的孩子 20、14，跟較大的 20 換；再跟較大的孩子 8 換，下面沒有孩子了，停。

    ```text
        __20___
       /       \
      8        _14
     / \      /   \
    7   4    10    11
    ```

    第二次刪除：拿走 20，最後一個 11 搬到根。11 的孩子 8、14，跟較大的 14 換；11 比它的孩子 10 大，停。

    ```text
        __14___
       /       \
      8        _11
     / \      /
    7   4    10
    ```

    最後的陣列是 `[14, 8, 11, 7, 4, 10]`。

<div class="vq" data-qid="v-100-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q5.** 同樣是判斷 max heap 和刪除最大值，改用陣列表示，再加一次插入。

<div class="en-q" markdown="1">

(a) Is the array [40, 25, 32, 18, 26, 30, 12] (a complete binary tree stored level by level) a max heap? Explain why.

(b) Starting from the max heap [40, 26, 32, 18, 25, 30, 12], insert 35, and then delete the maximum element twice. Show the array after each operation.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　陣列從 index 0 開始，index i 的孩子是 2i＋1、2i＋2。max heap 要檢查每個節點都不小於它的孩子。插入：放在最後，往上換。刪除：拿走根，把最後一個搬到根，往下換（跟比較大的孩子交換）。

    **詳解**

    **(a) 不是**。index 1 的 25，孩子是 index 3 的 18 和 index 4 的 **26**，26 ＞ 25，違反 max heap 的條件。形狀（complete binary tree）沒有問題，問題在大小。

    **(b)**

    - **插入 35**：放在 index 7，父親是 index 3 的 18，交換；到 index 3，父親是 index 1 的 26，交換；到 index 1，父親 40 比較大，停。陣列是 **[40, 35, 32, 26, 25, 30, 12, 18]**。
    - **第一次刪除**：拿走 40，最後的 18 搬到根。18 的孩子 35、32，和 35 交換；到 index 1，孩子 26、25，和 26 交換；到 index 3，沒有孩子了。陣列是 **[35, 26, 32, 18, 25, 30, 12]**。
    - **第二次刪除**：拿走 35，最後的 12 搬到根。12 的孩子 26、32，和 32 交換；到 index 2，孩子只有 30，再交換。陣列是 **[32, 26, 30, 18, 25, 12]**。

    最後的 heap 畫出來是：

    ```text
          32
        /    \
      26      30
     /  \    /
    18  25  12
    ```

    我用程式照同樣的步驟做過，每一步的陣列都一樣。

    **答案**：(a) 不是，25 的孩子 26 比它大；(b) [40, 35, 32, 26, 25, 30, 12, 18] → [35, 26, 32, 18, 25, 30, 12] → [32, 26, 30, 18, 25, 12]。

</div>

<div class="viz" data-viz="heap" data-nums="33,20,14,8,4,10,11,7" data-sort="sort" data-title="100 Q5：heap sort 的前兩輪就是刪兩次最大值"></div>

### 2.4 radix sort {#u2-4}

LSD radix sort：從個位數開始，每一輪依該位數**穩定地**分到 0–9 的桶子，再依序收回。

<div id="ex-114-q2"></div>

!!! example "114 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. The input elements for radix sort are 642, 374, 73, 29, 284, 252. Assume the radix base is 10.

    (a) (5%) What is the sequence after the first pass finishes?

    (b) (5%) What is the sequence after the second pass finishes?

    </div>

    **這題在問什麼**　用 radix sort 排 6 個數，基數（radix base）是 10，也就是一位一位看十進位的數字。radix sort 要做好幾輪（pass），每一輪依一個位數分桶；問第一輪、第二輪做完後的順序。

    **怎麼解**　題目沒說從哪一位開始，用最常見的 LSD（least significant digit）radix sort：第一輪看個位數、第二輪看十位數，作答時寫一句這個假設。每一輪把數字依那一位分到 0～9 號桶子，**同一個桶子裡保持上一輪的順序**，再從 0 號桶依序收回。位數不夠的前面補 0（73 ＝ 073、29 ＝ 029）。

    **(a) 詳解**　看個位數：

    - 2 號桶：642, 252
    - 3 號桶：73
    - 4 號桶：374, 284
    - 9 號桶：29

    第一輪後是 **642, 252, 73, 374, 284, 29**。

    **(b) 詳解**　拿第一輪的結果，看十位數：

    - 2 號桶：29
    - 4 號桶：642
    - 5 號桶：252
    - 7 號桶：73, 374（第一輪 73 排在 374 前面，保持這個順序）
    - 8 號桶：284

    第二輪後是 **29, 642, 252, 73, 374, 284**。

    同一個桶子裡保持上一輪的順序，這就是 radix sort 每一輪都要用**穩定**方法的原因：十位數一樣的數，要靠上一輪排好的個位數決定先後。

<div class="vq" data-qid="v-114-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q2.** 同樣是 radix sort，換一組三位數，再看如果從最高位開始排會怎樣。另外 [2.8 考古變化 3](#q-u2-exam-3) 也改自這題。

<div class="en-q" markdown="1">

The input elements for radix sort are 318, 52, 497, 126, 83, 245, 61. Assume the radix base is 10.

(a) Using LSD radix sort (ones digit first), show the sequence after each pass.

(b) Suppose the passes are done in the opposite order: hundreds digit first, then tens, then ones, each pass still distributing the elements into buckets stably. What is the final sequence? Is it sorted?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一輪照某一位數放進 0～9 號桶子，再從 0 號桶依序收回來；同一個桶子裡保持上一輪的順序。52、83、61 當成 052、083、061，百位數是 0。

    **詳解**

    **(a)**

    - 第一輪（個位）：1 號 61；2 號 52；3 號 83；5 號 245；6 號 126；7 號 497；8 號 318。→ **61, 52, 83, 245, 126, 497, 318**
    - 第二輪（十位）：1 號 318；2 號 126；4 號 245；5 號 52；6 號 61；8 號 83；9 號 497。→ **318, 126, 245, 52, 61, 83, 497**
    - 第三輪（百位）：0 號 52, 61, 83；1 號 126；2 號 245；3 號 318；4 號 497。→ **52, 61, 83, 126, 245, 318, 497**

    **(b)**

    - 百位：52, 83, 61, 126, 245, 318, 497
    - 十位：318, 126, 245, 52, 61, 83, 497
    - 個位：61, 52, 83, 245, 126, 497, 318

    結果**沒有排好**：最後一輪決定了主要的順序，所以結果只照個位數排好。LSD radix sort 要從最低位開始，最後一輪才看最高位；而每一輪都要穩定，前幾輪排好的低位數才不會被打亂。

    我用程式照兩種順序做過，每一輪的結果跟上面一樣。

    **答案**：(a) 61, 52, 83, 245, 126, 497, 318 → 318, 126, 245, 52, 61, 83, 497 → 52, 61, 83, 126, 245, 318, 497；(b) 61, 52, 83, 245, 126, 497, 318，沒有排好。

</div>

<div class="viz" data-viz="radix" data-nums="642,374,73,29,284,252" data-title="114 Q2：每個數飛進桶子、再依序收回"></div>

### 2.5 排序的理論：下界與 quicksort 分析 {#u2-theory}

101、104、105、106、107 年都考過：證明比較排序至少要 $\Omega(n\log n)$、分析 quicksort 最好、最壞、好壞交替的時間。

#### 比較排序最快也要 $\Omega(n\log n)$

**比較排序**：只能靠「$a_i\le a_j$ 嗎？」這種比較來決定順序（bubble、insertion、merge、heap、quick 都是）。

**決策樹（decision tree）**：把演算法的每一次比較畫成一個節點，答「是」（Y）走左邊、「否」（N）走右邊，每片葉子是一種最後的排列。3 個數 a、b、c 的例子：

```text
                a≤b?
             Y /    \ N
           b≤c?      a≤c?
         Y /  \ N   Y /  \ N
      a b c   a≤c?  b a c  b≤c?
            Y /  \ N     Y /  \ N
         a c b   c a b  b c a   c b a
```

**證明**：

1. n 個數有 $n!$ 種可能的輸入順序，每一種都要排對，所以決策樹至少有 $n!$ 片葉子。
2. 高度 h 的二元樹最多 $2^h$ 片葉子，所以 $2^h\ge n!$，$h\ge\lg(n!)$。
3. 最壞情況的比較次數 ＝ 樹高 h。而 $n!\ge(\frac n2)^{n/2}$（後一半的 $\frac n2$ 個因數都 $\ge\frac n2$），所以

$$h\ge\lg(n!)\ge\frac n2\lg\frac n2=\Omega(n\log n)$$

**3 個數最少要 3 次比較**：$3!=6$ 片葉子，$2^2=4<6$，樹高至少 3。

**radix sort、counting sort 為什麼可以更快**：它們不是靠比較，而是直接看數字的位數、大小去分桶，不受這個下界限制（但要假設位數或範圍有限）。

#### quicksort 的三種情況

每一層 partition 要掃過所有元素，花 $\Theta(n)$。時間取決於 pivot 切得平不平均：

| 情況 | 遞迴式 | 結果 | 什麼時候發生 |
|---|---|---|---|
| 最好：每次切一半 | $T(n)=2T(n/2)+\Theta(n)$ | $\Theta(n\log n)$ | pivot 剛好是中位數 |
| 最壞：每次切成 0 和 $n-1$ | $T(n)=T(n-1)+\Theta(n)$ | $\Theta(n^2)$ | 已排好的資料、每次選第一個或最後一個當 pivot |
| 平均（隨機 pivot） | | $\Theta(n\log n)$ | |

- **最好**：遞迴樹有 $\lg n$ 層，每層加起來都是 n，總共 $n\lg n$。
- **最壞**：$n+(n-1)+\cdots+1=\frac{n(n+1)}2=\Theta(n^2)$。

<div id="ex-104-q1"></div>

!!! example "104 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. **[Sorting: 10%]**

    Please prove that any comparison-based sorting algorithm requires $O(n\lg n)$ computation time in the worst case, where $n$ is the number of objects to be sorted.

    </div>

    **這題在問什麼**　證明：只靠比較來排序的演算法（comparison-based sorting algorithm），在最壞情況（worst case）下一定要花 $n\lg n$ 這個量級的時間，$n$ 是要排序的個數。題目寫 $O$，但「至少要花多少」是**下界**，正確的符號是 $\Omega$（$O$ 是上界）。作答時寫成 $\Omega(n\lg n)$，可以順便註明題目的 $O$ 應該是 $\Omega$。

    **怎麼解**　用上面的決策樹：任何比較排序都可以畫成一棵決策樹，最壞情況的比較次數就是樹高。證明樹高至少 $\lg(n!)$，再證明 $\lg(n!)=\Omega(n\lg n)$。

    **詳解**

    1. 把演算法對 $n$ 個數做的比較畫成決策樹：每個內部節點是一次比較，兩種結果各走一邊，每片葉子是一種排好的順序。$n$ 個數有 $n!$ 種排列，每一種都要排對，不同的排列要走到不同的葉子，所以至少有 $n!$ 片葉子。
    2. 高度 $h$ 的二元樹最多 $2^h$ 片葉子，所以 $2^h\ge n!$，$h\ge\lg(n!)$。
    3. $n!$ 的後一半 $\frac n2$ 個因數都 $\ge\frac n2$，所以 $n!\ge(\frac n2)^{n/2}$：

    $$h\ge\lg(n!)\ge\frac n2\lg\frac n2=\Omega(n\lg n)$$

    最壞情況的比較次數就是樹高 $h$，每次比較至少花常數時間，所以任何比較排序在最壞情況下都需要 **$\Omega(n\lg n)$** 的時間。∎

<div class="vq" data-qid="v-104-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q1.** 同樣用決策樹證明下界，改成在排好的陣列裡搜尋。另外 [2.8 考古變化 4](#q-u2-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Use a decision-tree argument to prove that any algorithm that searches a sorted array of $n$ elements, using only comparisons between the search key and array elements, needs at least $\lceil\log_2(n+1)\rceil$ comparisons in the worst case. Assume that each comparison has two outcomes and that the algorithm must report either the position of the key or that the key is absent. How many comparisons are needed in the worst case when $n=1000$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照原題的三步：(1) 把演算法畫成決策樹，數至少要幾片葉子；(2) 高度 $h$ 的二元樹最多 $2^h$ 片葉子；(3) 解出 $h$。

    **詳解**

    1. 決策樹的每個內部節點是一次比較，兩種結果各走一邊；每片葉子是一個答案。可能的答案有 $n+1$ 種：在第 1、2、…、$n$ 個位置，或不在陣列裡。每一種都必須回答得出來，所以至少有 $n+1$ 片葉子。
    2. 最壞情況的比較次數就是樹的高度 $h$，而高度 $h$ 的二元樹最多有 $2^h$ 片葉子，所以 ${2^h\ge n+1}$。
    3. 取對數：${h\ge\log_2(n+1)}$，$h$ 是整數，所以 ${h\ge\lceil\log_2(n+1)\rceil}$。∎

    $n=1000$：${2^9=512<1001\le1024=2^{10}}$，至少要 **10** 次。binary search 最壞剛好比較 10 次，已經是最好的了。

    **答案**：至少 $\lceil\log_2(n+1)\rceil$ 次；$n=1000$ 時 10 次。

</div>

<div id="ex-101-q7"></div>

!!! example "101 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (a) (8%) Given $n$ objects to be sorted, please give the worst-case and the average-case running time of the following algorithms: Insertion sort, merge sort, heap sort, and quick sort.

    (b) (2%) One guy said that he has invented a comparison-based sorting algorithm, called Supersort, with the worst-case running time of $O(n)$. Do you think that Supersort is possible? Please give your reason.

    </div>

    **這題在問什麼**　(a) 排 $n$ 個東西，寫出四種排序的最壞情況（worst-case）和平均情況（average-case）執行時間。(b) 有人說他發明了一種比較排序（comparison-based），叫 Supersort，最壞情況只要 $O(n)$。問你覺得可不可能，要說理由。

    **怎麼解**　(a) 查 [2.1](#u2-1) 的比較表。(b) 用上面的下界：比較排序在最壞情況下至少要 $\Omega(n\lg n)$。

    **(a) 詳解**

    | 演算法 | 最壞 | 平均 |
    |---|---|---|
    | insertion sort | $O(n^2)$ | $O(n^2)$ |
    | merge sort | $O(n\lg n)$ | $O(n\lg n)$ |
    | heap sort | $O(n\lg n)$ | $O(n\lg n)$ |
    | quick sort | $O(n^2)$ | $O(n\lg n)$ |

    **(b) 詳解**　**不可能**。任何比較排序在最壞情況下都至少要做 $\lg(n!)=\Omega(n\lg n)$ 次比較（[104 Q1](#ex-104-q1) 的決策樹證明），$O(n)$ 比這個下界還低。除非它不是只靠比較（例如 radix sort 直接看每一位數字），那就不是題目說的比較排序。

<div class="vq mcq" data-ans="2" data-qid="v-101-q7" markdown="1">

**變化題 101 Q7.** 同樣是判斷一種「超快」的比較排序可不可能，改成給確切的數字。另外 [2.8 考古變化 5](#q-u2-exam-5) 也改自這題。

<div class="en-q" markdown="1">

True or false: Someone claims to have a comparison-based algorithm that sorts every input of 6 distinct numbers using at most 9 comparisons. This is possible.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　用決策樹算：6 個數有幾種排列？最多比較 9 次的決策樹，最多有幾片葉子？

    **詳解**　6 個不同的數有 ${6!=720}$ 種排列，每一種都要排對，決策樹至少要有 720 片葉子。最多比較 9 次表示樹高最多 9，最多只有 ${2^9=512}$ 片葉子，比 720 少，一定有兩種排列走到同一片葉子、被排成同一個順序，其中一個就錯了。所以不可能。最壞情況至少要 ${\lceil\log_2720\rceil=10}$ 次比較。

    **答案**：X（False）。

</div>

<div id="ex-105-q6-3"></div>

<div id="ex-107-q5-5"></div>

!!! example "105 Q6(3)（3%）、107 Q5(5)（3%）"
    <div class="en-q" markdown="1">

    6\. **[Search and Sort: 10%]**

    <div class="dim" markdown="1">

    (1) What is the major property of a binary search tree? (2%)

    (2) Given a set of numbers 8, 2, 7, 9, 14, 16, 3, 1, 4, and 10, draw the heap used by the heapsort method. (5%)

    </div>

    (3) Prove that the best-case complexity of the quicksort method is $O(n\lg n)$. (3%)

    </div>

    <div class="en-q" markdown="1">

    5\. **[Basic Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Consider a binary tree. Suppose that its DFS result is “c, b, e, f, d, h, i, g, k, a, j” while BFS result is “c, b, g, e, d, k, j, f, h, i, a”. Please draw the tree. (3%)

    (2) Given the postfix of an equation “2 4 + 6 × 9 8 − 3 5 + × −”, please compute its result. List your calculation. (3%)

    (3) What is a binary search tree? Explain its property. (2%)

    (4) Except that every node is either red or black, how can you make a binary search tree become a red-black tree? (4%)

    </div>

    (5) Show that the worst-case complexity of quicksort is $O(n^2)$. (3%)

    </div>

    **這題在問什麼**　兩個框依序是 105 Q6 和 107 Q5，各用到一小題：105 Q6(3) 要證明 quicksort 的最好情況（best-case）是 $O(n\lg n)$，107 Q5(5) 要證明最壞情況（worst-case）是 $O(n^2)$。Prove、Show 都是「證明」，要寫出推導，不能只寫答案。

    其他小題：105 Q6(1)、107 Q5(3) 問 BST 的定義和性質，就是 [3.0](#u3-0) 的「左子樹所有值 < 節點 < 右子樹所有值」，每個節點都成立；105 Q6(2) 建 heap 的做法同 [111 Q4](#ex-111-q4)，bottom-up 建出來是 16, 14, 8, 9, 10, 7, 3, 1, 4, 2。107 Q5(1) 在 [5.2](#ex-107-q5-1)，(2) 在 [3.5](#ex-107-q5-2)，(4) 在 [7.1](#u7-1)。

    **怎麼解**　每一層 partition 都要把這一段的元素和 pivot 比一次，花 $cn$ 的時間。時間取決於 pivot 每次把陣列切成多大的兩段：寫出遞迴式，用遞迴樹把每一層的工作加起來。

    **詳解**

    - **最好（105 Q6(3)）**：每次 pivot 剛好切成一半，$T(n)=2T(n/2)+cn$。遞迴樹每一層的工作加起來都是 $cn$，共 $\lg n$ 層，$T(n)=cn\lg n=$ **$O(n\lg n)$**。
    - **最壞（107 Q5(5)）**：每次 pivot 都是最大或最小（例如資料已經排好、每次選最後一個當 pivot），切成 $n-1$ 和 0 個，$T(n)=T(n-1)+cn=c(n+(n-1)+\cdots+1)=c\frac{n(n+1)}2=$ **$O(n^2)$**。

<div class="vq" data-qid="v-105-q6-3" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q6(3).** 同樣是 quicksort 的最好和最壞情況，改成實際數比較次數。另外 [2.8 考古變化 6](#q-u2-exam-6) 也改自這題。

<div class="en-q" markdown="1">

Quicksort uses the last element of each subarray as the pivot and partitions with the Lomuto scheme, which compares the pivot with every other element of the subarray exactly once.

(a) How many comparisons are made when sorting the already-sorted input 1, 2, …, 10?

(b) For $n=7$, what is the smallest possible number of comparisons? Check that the input 1, 3, 2, 6, 5, 7, 4 achieves it.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　大小為 $m$ 的子陣列做一次 partition，要比較 $m-1$ 次。最壞是每次都切成 $m-1$ 和 0；最好是每次 pivot 都是中位數，切成兩半。

    **詳解**

    **(a)** 已經排好時，最後一個永遠是最大的，每次只切掉 pivot 自己：

    $$9+8+7+\cdots+1=\frac{9\times10}2=45$$

    **(b)** 每次都切成一樣大時最少：$C(1)=0$，$C(3)=2+2C(1)=2$，${C(7)=6+2C(3)=10}$。用 1, 3, 2, 6, 5, 7, 4 跑一次：

    - pivot 4：比較 6 次，比 4 小的 1, 3, 2 留在左邊，陣列變成 1, 3, 2, **4**, 5, 7, 6。
    - 左邊 1, 3, 2，pivot 2：比較 2 次，變成 1, **2**, 3。
    - 右邊 5, 7, 6，pivot 6：比較 2 次，變成 5, **6**, 7。

    共 ${6+2+2=10}$ 次。我用程式把 7 個數的 5040 種排列全部跑過，最少 10 次、最多 21 次（就是已經排好的情況）。

    **答案**：(a) 45 次；(b) 10 次。

</div>

<div id="ex-106-q9"></div>

!!! example "106 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. (10%) Analyze the behavior of QUICKSORT in the case where a schizophrenic adversary picks the best possible splitter (partitioning element) instead of the worst, every other time (i.e., he alternates between best and worst). What running time is induced by this “adversary?”

    </div>

    **這題在問什麼**　adversary 是「對手」：想像有個對手替 quicksort 挑 pivot（splitter、partitioning element 都是 pivot 的意思）。一般的對手每次都挑最差的，quicksort 就變成 $O(n^2)$；這個對手精神分裂（schizophrenic），每隔一次（every other time）改挑最好的，也就是最好、最差輪流（alternates between best and worst）。問這樣 quicksort 要花多少時間（running time）。

    **怎麼解**　把「這一層切得好」和「這一層切得差」分開寫成兩個遞迴式，互相代入消掉一個，剩一個遞迴式，再跟最好情況的遞迴式比較。

    **詳解**　設 $L(n)$ 是「這一層切得好」的時間、$U(n)$ 是「這一層切得差」的時間，partition 一次花 $\Theta(n)$：

    $$\begin{aligned}L(n)&=2U(n/2)+\Theta(n)\\U(n)&=L(n-1)+\Theta(n)\end{aligned}$$

    切得好：切成兩個 $n/2$，下一層輪到切得差；切得差：切成 0 和 $n-1$，下一層輪到切得好。把 U 代進 L：

    $$L(n)=2\big[L(n/2-1)+\Theta(n/2)\big]+\Theta(n)=2L(n/2-1)+\Theta(n)$$

    跟最好情況的 $T(n)=2T(n/2)+\Theta(n)$ 幾乎一樣，所以結果還是 **$\Theta(n\lg n)$**。

    **直覺**：切得差的那一層只多花 $\Theta(n)$，下一層切得好時就把它吸收掉了。層數大約多一倍、常數變大，但不會變成 $n^2$。

<div class="vq" data-qid="v-106-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q9.** 同樣是 quicksort 遇到故意挑 pivot 的對手，改成「兩次最差、一次最好」，再看最差的次數太多會怎樣。另外 [2.8 考古變化 7](#q-u2-exam-7) 也改自這題。

<div class="en-q" markdown="1">

(a) Analyze the behavior of QUICKSORT when an adversary picks the worst possible splitter twice, then the best possible splitter once, and keeps repeating this pattern. What running time is induced?

(b) What if, instead, the adversary picks the worst splitter for the first $n/2$ levels of recursion, and the best splitter after that?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照原題的方法：把連續的幾層合在一起看，算這幾層總共做多少事、問題變成多大。

    **詳解**

    **(a)** 一次「最差、最差、最好」：partition 的工作是 $n$、$n-1$、$n-2$，合起來大約 $3n$；做完之後剩下兩個大約 $n/2$ 的問題。所以

    $$T(n)=2T(n/2)+\Theta(n)$$

    跟 merge sort 一樣，是 **$\Theta(n\log n)$**，只是常數大約變成 3 倍。最差的切法只要隔幾次就被一次好的切法打斷，就不會變成 $n^2$。我用程式照這個規則算到 $n=2^{20}$，$T(n)/(n\log_2n)$ 一直小於 3。

    **(b)** 前 $n/2$ 層每層只切掉一個元素，這些層的工作是

    $$n+(n-1)+\cdots+\left(\frac n2+1\right)\approx\frac38n^2$$

    光是這一段就是 **$\Theta(n^2)$**，之後剩下的 $n/2$ 個元素再好好切，也只是 $O(n\log n)$，不影響結果。

    **答案**：(a) $\Theta(n\log n)$；(b) $\Theta(n^2)$。

</div>

#### 解遞迴式：一層一層展開（106 Q8）

分治法的時間常寫成「$T(n)$ ＝ 幾個 $T(n/2)$ ＋ 每層多做的事」。最直接的解法是**展開**：把 $T(n/2)$ 用同一條式子代進去，再代 $T(n/4)$……一直代到題目給的最小情況，最後把每一層多做的事加起來。例如 $T(n)=2T(n/2)+n$ 每一層都多做 $n$，總共 $\lg n$ 層，得到 $T(n)=\Theta(n\log n)$，就是 merge sort 和平均情況 quicksort 的時間。更多解法（例如主定理）在離散數學的 [4.4](discrete.html#u4-dc)。

<div id="ex-106-q8"></div>

!!! example "106 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. (10%) Assuming $n=2^m$, write out the closed form solution for the recurrence relation

    $$T(n)=\begin{cases}1 & \text{for } n=2,\\ 2T(n/2)+2 & \text{for } n>2.\end{cases}$$

    </div>

    **這題在問什麼**　遞迴式 $T(n)$：$n=2$ 時是 1，$n>2$ 時是 $2T(n/2)+2$。假設 $n$ 是 2 的次方（$n=2^m$），寫出 $T(n)$ 的 closed form，也就是不含 $T$ 的公式。

    **怎麼解**　用上面的展開法，一直代到 $T(2)$。最後剩下一個等比級數 $2+4+8+\cdots$，用 $2+4+\cdots+2^k=2^{k+1}-2$ 加起來。

    **詳解**

    $$\begin{aligned}T(n)&=2T(n/2)+2\\&=4T(n/4)+4+2\\&=8T(n/8)+8+4+2\\&\;\;\vdots\\&=2^kT(n/2^k)+(2^k+\cdots+4+2)\end{aligned}$$

    代到 $n/2^k=2$ 為止，這時 $2^k=n/2$。前面一項是 $\frac n2\cdot T(2)=\frac n2$；後面的等比級數 $2+4+\cdots+\frac n2=n-2$。所以

    $$T(n)=\frac n2+(n-2)=\frac{3n}{2}-2$$

    答案 $T(n)=\frac{3n}{2}-2$，用 $m$ 寫是 $3\cdot2^{m-1}-2$。$n=2,4,8,16$ 時分別是 1、4、10、22。

    這條遞迴式是「**同時找最大值和最小值**」要比較幾次：把資料切兩半，各自找出最大、最小，再比 2 次合併（兩個最大比一次、兩個最小比一次）；只剩 2 個數時比 1 次就知道誰大誰小。總共 $\frac{3n}2-2$ 次，比分開找最大、最小的 $2n-2$ 次少。

<div class="vq" data-qid="v-106-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q8.** 同樣是 $n=2^m$ 的遞迴式求封閉式，改成每次分成 4 個子問題。

<div class="en-q" markdown="1">

Assuming $n=2^m$, write out the closed-form solution for the recurrence relation

$$T(n)=\begin{cases}1 & \text{for } n=1,\\ 4T(n/2)+n & \text{for } n>1.\end{cases}$$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　一層一層展開，找出第 $k$ 層的樣子，代到 $n/2^k=1$ 為止。

    **詳解**

    $$\begin{aligned}T(n)&=4T(n/2)+n\\&=16T(n/4)+2n+n\\&=64T(n/8)+4n+2n+n\\&\;\;\vdots\\&=4^kT(n/2^k)+n(2^k-1)\end{aligned}$$

    代 $2^k=n$：$4^k=n^2$、$T(1)=1$，所以

    $$T(n)=n^2+n(n-1)=2n^2-n$$

    用 $m$ 寫是 ${2\cdot4^m-2^m}$。代回去看：$T(2)=4\cdot1+2=6=2\cdot4-2$；$T(4)=4\cdot6+4=28=2\cdot16-4$。我用程式算到 $n=2^{11}$，都符合這個公式。

    **答案**：$T(n)=2n^2-n$（也就是 $2\cdot4^m-2^m$）。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 用比較排序排 4 個數，最壞情況至少要幾次比較？

1. 3
2. 4
3. 5
4. 6

??? quiz "看解析"
    **C. 5**。$4!=24$ 片葉子，$2^4=16<24\le32=2^5$，樹高至少 $\lceil\lg24\rceil=5$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** radix sort 為什麼可以比 $O(n\log n)$ 快？

1. 它用了更好的比較方法
2. 它不是比較排序，不受比較排序的下界限制
3. 它只能排很少的資料
4. 它其實也是 $O(n\log n)$

??? quiz "看解析"
    **B**。$\Omega(n\log n)$ 只限制「只靠比較」的排序。radix sort 直接看每一位的數字分桶，d 位數時是 $O(d(n+r))$，d、r 固定就是線性。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** quicksort 每次都切成 1:9（不平均但比例固定），時間是？

1. $\Theta(n\log n)$
2. $\Theta(n^2)$
3. $\Theta(n)$
4. $\Theta(n^{1.5})$

??? quiz "看解析"
    **A**。比例固定時，遞迴樹的高度是 $\log_{10/9}n=\Theta(\log n)$，每層最多 n，總共 $\Theta(n\log n)$。只有每次切成 0 和 $n-1$ 這種「比例越來越差」的情況才會 $\Theta(n^2)$。

</div>

**W-1.** 用自己的話說明，為什麼比較排序的最壞情況至少要 $\lg(n!)$ 次比較。

??? quiz "看參考答案"
    每次比較只有兩種結果，k 次比較最多分出 $2^k$ 種情況。n 個數有 $n!$ 種排列，每種排列需要不同的處理方式（不然一定有一種會排錯），所以 $2^k\ge n!$，$k\ge\lg(n!)$。$\lg(n!)$ 約等於 $n\lg n$，所以至少 $\Omega(n\log n)$。

### 2.6 觀念小考 {#u2-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="1" markdown="1">

**C-1.** 用 CLRS 的 partition（pivot 取最後一個）處理 3, 8, 2, 5, 1, 4，結果是？

1. 3, 2, 1, 4, 8, 5
2. 1, 2, 3, 4, 5, 8
3. 3, 2, 1, 4, 5, 8
4. 2, 3, 1, 4, 8, 5

??? quiz "看解析"
    **A**。pivot 4；j 依序看到 3（≤ 4，換到 index 0，原地不動）、2（換到 index 1）、1（換到 index 2），8 和 5 不動；最後 pivot 和 index 3 的 5 交換。B 是全部排好，但 partition 只保證「左邊 ≤ pivot ＜ 右邊」，兩邊都還沒排。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 合併兩個已經排好的序列，長度分別是 m 和 n，最多要比較幾次？

1. m × n
2. m ＋ n
3. m ＋ n − 1
4. min(m, n)

??? quiz "看解析"
    **C**。每比較一次就輸出一個數；其中一邊用完時，另一邊剩下的直接接上去，不用再比。最後至少剩一個數不用比，所以最多 m＋n−1 次。D 是最少的情況：短的那一邊全部比較小，比完它就用完了。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 下面哪一種排序，不管輸入長什麼樣，比較次數都一樣？

1. insertion sort
2. bubble sort（一輪沒交換就提早停）
3. quick sort
4. selection sort

??? quiz "看解析"
    **D**。selection sort 每一輪都要掃完剩下的全部才知道誰最小，比較次數固定是 $\frac{n(n-1)}{2}$。A、B 遇到已經排好的資料只要 $n-1$ 次；C 要看 pivot 切得好不好。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 下面哪一種動作，最可能讓排序變得**不穩定**？

1. 只交換相鄰、而且前面比較大的兩個數
2. 跳過中間元素的遠距離交換
3. 合併時兩邊一樣大，先拿左邊的
4. 照順序把數放進桶子，再照順序收回

??? quiz "看解析"
    **B**。遠距離交換可能把一個值丟到另一個相同值的後面（selection、quick、heap 都是）。A 是 insertion、bubble 的做法；C 是 merge；D 是 radix 的每一輪，這三種都會保持相同值的先後順序。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** 0-based 的 max heap 陣列 9, 7, 8, 3, 5, 6, 4，插入 10 之後變成？

1. 10, 9, 8, 3, 5, 6, 4, 7
2. 10, 7, 8, 9, 5, 6, 4, 3
3. 10, 9, 8, 7, 5, 6, 4, 3
4. 9, 7, 8, 3, 5, 6, 4, 10

??? quiz "看解析"
    **C**。10 先放在最後（index 7），再一路和父節點比：index 7 的父節點是 index 3（值 3）→ 換；index 3 的父節點是 index 1（值 7）→ 換；index 1 的父節點是 index 0（值 9）→ 換。路徑上的 3、7、9 各往下一層。D 是放進去之後忘了往上換。

</div>

**W-1.** 用 CLRS 的 partition（pivot 取最後一個）處理 6, 3, 9, 1, 7, 2, 5，寫出每一步的 i 和陣列。pivot 最後在哪個 index？

??? quiz "看參考答案"
    | j | A[j] | ≤ 5？ | 動作 | 陣列 |
    |---|---|---|---|---|
    | 0 | 6 | 否 | 不動 | 6, 3, 9, 1, 7, 2, 5 |
    | 1 | 3 | 是 | i＝0，交換 A[0]、A[1] | **3**, **6**, 9, 1, 7, 2, 5 |
    | 2 | 9 | 否 | 不動 | 同上 |
    | 3 | 1 | 是 | i＝1，交換 A[1]、A[3] | 3, **1**, 9, **6**, 7, 2, 5 |
    | 4 | 7 | 否 | 不動 | 同上 |
    | 5 | 2 | 是 | i＝2，交換 A[2]、A[5] | 3, 1, **2**, 6, 7, **9**, 5 |
    | 結束 | | | pivot 和 A[3] 交換 | 3, 1, 2, **5**, 7, 9, 6 |

    pivot 5 在 **index 3**：左邊 3, 1, 2 都 ≤ 5，右邊 7, 9, 6 都 ＞ 5。我用程式跑過，結果一樣。

**W-2.** 用 1, 2, 3, 4, 5, 6, 7 建 max heap：(a) 一個一個插入（每次放在最後再往上換）(b) bottom-up（從 index 2 往前做 sift-down）。兩種結果一樣嗎？各交換幾次？

??? quiz "看參考答案"
    **(a) 一個一個插入**：

    | 插入 | 往上換幾次 | 陣列 |
    |---|---|---|
    | 1 | 0 | 1 |
    | 2 | 1 | 2, 1 |
    | 3 | 1 | 3, 1, 2 |
    | 4 | 2 | 4, 3, 2, 1 |
    | 5 | 2 | 5, 4, 2, 1, 3 |
    | 6 | 2 | 6, 4, 5, 1, 3, 2 |
    | 7 | 2 | 7, 4, 6, 1, 3, 2, 5 |

    共 **10 次**，結果 `7, 4, 6, 1, 3, 2, 5`。

    **(b) bottom-up**：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 2（3） | 子節點 6、7，和 7 交換 | 1, 2, 7, 4, 5, 6, 3 |
    | index 1（2） | 子節點 4、5，和 5 交換 | 1, 5, 7, 4, 2, 6, 3 |
    | index 0（1） | 和 7 交換；1 到 index 2，子節點 6、3，再和 6 交換 | 7, 5, 6, 4, 2, 1, 3 |

    共 **4 次**，結果 `7, 5, 6, 4, 2, 1, 3`。

    **結果不一樣**，但兩個都是合法的 max heap。遞增的輸入對「一個一個插入」最不利：每個新的數都是目前最大的，要一路換到根，總共 $O(n\log n)$；bottom-up 一定是 $O(n)$（[2.3](#u2-3)）。題目說「heap sort 的建 heap」就用 bottom-up。

### 2.7 換數字練習 {#u2-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：insertion sort 的每一輪與 swap 次數

**做法**：拿起 a[i] 往前換到定位；總 swap 次數 ＝ 逆序對數，可以先數逆序對驗算（[2.2](#u2-2)）。

**P-1.** 用 insertion sort 由小排到大：4, 7, 2, 9, 1, 6。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（8）**：每個數後面有幾個比它小的。4：2、1 → 2；7：2、1、6 → 3；2：1 → 1；9：1、6 → 2。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 7 | 0 | 4, 7, 2, 9, 1, 6 |
    | 2 | 2 | 2, 4, 7, 9, 1, 6 |
    | 9 | 0 | 2, 4, 7, 9, 1, 6 |
    | 1 | 4 | 1, 2, 4, 7, 9, 6 |
    | 6 | 2 | 1, 2, 4, 6, 7, 9 |

    **答案**：swap 共 **8 次**，等於逆序對數。

    用動畫對答案：把 `4,7,2,9,1,6` 貼進 [2.2 的動畫](#u2-2)。


**P-2.** 用 insertion sort 由小排到大：8, 3, 5, 1, 7, 2。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（10）**：每個數後面有幾個比它小的。8：3、5、1、7、2 → 5；3：1、2 → 2；5：1、2 → 2；7：2 → 1。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 3 | 1 | 3, 8, 5, 1, 7, 2 |
    | 5 | 1 | 3, 5, 8, 1, 7, 2 |
    | 1 | 3 | 1, 3, 5, 8, 7, 2 |
    | 7 | 1 | 1, 3, 5, 7, 8, 2 |
    | 2 | 4 | 1, 2, 3, 5, 7, 8 |

    **答案**：swap 共 **10 次**，等於逆序對數。

    用動畫對答案：把 `8,3,5,1,7,2` 貼進 [2.2 的動畫](#u2-2)。


**P-3.** 用 insertion sort 由小排到大：2, 6, 1, 8, 5, 3, 7。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（8）**：每個數後面有幾個比它小的。2：1 → 1；6：1、5、3 → 3；8：5、3、7 → 3；5：3 → 1。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 6 | 0 | 2, 6, 1, 8, 5, 3, 7 |
    | 1 | 2 | 1, 2, 6, 8, 5, 3, 7 |
    | 8 | 0 | 1, 2, 6, 8, 5, 3, 7 |
    | 5 | 2 | 1, 2, 5, 6, 8, 3, 7 |
    | 3 | 3 | 1, 2, 3, 5, 6, 8, 7 |
    | 7 | 1 | 1, 2, 3, 5, 6, 7, 8 |

    **答案**：swap 共 **8 次**，等於逆序對數。

    用動畫對答案：把 `2,6,1,8,5,3,7` 貼進 [2.2 的動畫](#u2-2)。


**P-4.** 用 insertion sort 由小排到大：9, 8, 7, 1, 2, 3。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（12）**：每個數後面有幾個比它小的。9：8、7、1、2、3 → 5；8：7、1、2、3 → 4；7：1、2、3 → 3。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 8 | 1 | 8, 9, 7, 1, 2, 3 |
    | 7 | 2 | 7, 8, 9, 1, 2, 3 |
    | 1 | 3 | 1, 7, 8, 9, 2, 3 |
    | 2 | 3 | 1, 2, 7, 8, 9, 3 |
    | 3 | 3 | 1, 2, 3, 7, 8, 9 |

    **答案**：swap 共 **12 次**，等於逆序對數。

    用動畫對答案：把 `9,8,7,1,2,3` 貼進 [2.2 的動畫](#u2-2)。


**P-5.** 用 insertion sort 由小排到大：5, 1, 4, 2, 8, 6, 3。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（9）**：每個數後面有幾個比它小的。5：1、4、2、3 → 4；4：2、3 → 2；8：6、3 → 2；6：3 → 1。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 1 | 1 | 1, 5, 4, 2, 8, 6, 3 |
    | 4 | 1 | 1, 4, 5, 2, 8, 6, 3 |
    | 2 | 2 | 1, 2, 4, 5, 8, 6, 3 |
    | 8 | 0 | 1, 2, 4, 5, 8, 6, 3 |
    | 6 | 1 | 1, 2, 4, 5, 6, 8, 3 |
    | 3 | 4 | 1, 2, 3, 4, 5, 6, 8 |

    **答案**：swap 共 **9 次**，等於逆序對數。

    用動畫對答案：把 `5,1,4,2,8,6,3` 貼進 [2.2 的動畫](#u2-2)。


**P-6.** 用 insertion sort 由小排到大：3, 1, 2, 7, 6, 4, 5, 8。寫出每一輪結束後的陣列，總共 swap 幾次？

??? quiz "看完整解答"
    **數逆序對（7）**：每個數後面有幾個比它小的。3：1、2 → 2；7：6、4、5 → 3；6：4、5 → 2。

    | 拿起 | 往前換幾次 | 這一輪結束後 |
    |---|---|---|
    | 1 | 1 | 1, 3, 2, 7, 6, 4, 5, 8 |
    | 2 | 1 | 1, 2, 3, 7, 6, 4, 5, 8 |
    | 7 | 0 | 1, 2, 3, 7, 6, 4, 5, 8 |
    | 6 | 1 | 1, 2, 3, 6, 7, 4, 5, 8 |
    | 4 | 2 | 1, 2, 3, 4, 6, 7, 5, 8 |
    | 5 | 2 | 1, 2, 3, 4, 5, 6, 7, 8 |
    | 8 | 0 | 1, 2, 3, 4, 5, 6, 7, 8 |

    **答案**：swap 共 **7 次**，等於逆序對數。

    用動畫對答案：把 `3,1,2,7,6,4,5,8` 貼進 [2.2 的動畫](#u2-2)。


#### 題型二：建 max heap 與 heap sort

**做法**：從 index $\lfloor n/2\rfloor-1$ 往前，每個做 sift-down（和比較大的子節點交換，一路往下）；輸出時根和最後一個交換，再對根 sift-down（[2.3](#u2-3)）。

**P-7.** 用 bottom-up 的方法把 3, 9, 2, 1, 4, 5 建成 max heap（陣列 index 從 0 開始），寫出每一步和結果。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=6$，index $\lfloor 6/2\rfloor-1=2$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 2（2） | 子節點 5，和 5 交換；2 到 index 5，沒有子節點，停 | 3, 9, 5, 1, 4, 2 |
    | index 1（9） | 子節點 1、4，9 較大，不動 | 3, 9, 5, 1, 4, 2 |
    | index 0（3） | 子節點 9、5，和 9 交換；3 到 index 1，子節點 1、4，再和 4 交換；3 到 index 4，沒有子節點，停 | 9, 4, 5, 1, 3, 2 |

    **max heap**：`9, 4, 5, 1, 3, 2`

    用動畫對答案：把 `3,9,2,1,4,5` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up、只建 heap。


**P-8.** 用 bottom-up 的方法把 5, 12, 8, 20, 15, 3, 9 建成 max heap（陣列 index 從 0 開始），寫出每一步和結果。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=7$，index $\lfloor 7/2\rfloor-1=2$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 2（8） | 子節點 3、9，和 9 交換；8 到 index 6，沒有子節點，停 | 5, 12, 9, 20, 15, 3, 8 |
    | index 1（12） | 子節點 20、15，和 20 交換；12 到 index 3，沒有子節點，停 | 5, 20, 9, 12, 15, 3, 8 |
    | index 0（5） | 子節點 20、9，和 20 交換；5 到 index 1，子節點 12、15，再和 15 交換；5 到 index 4，沒有子節點，停 | 20, 15, 9, 12, 5, 3, 8 |

    **max heap**：`20, 15, 9, 12, 5, 3, 8`

    用動畫對答案：把 `5,12,8,20,15,3,9` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up、只建 heap。


**P-9.** 用 bottom-up 的方法把 1, 2, 3, 4, 5, 6, 7, 8 建成 max heap（陣列 index 從 0 開始），寫出每一步和結果。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=8$，index $\lfloor 8/2\rfloor-1=3$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 3（4） | 子節點 8，和 8 交換；4 到 index 7，沒有子節點，停 | 1, 2, 3, 8, 5, 6, 7, 4 |
    | index 2（3） | 子節點 6、7，和 7 交換；3 到 index 6，沒有子節點，停 | 1, 2, 7, 8, 5, 6, 3, 4 |
    | index 1（2） | 子節點 8、5，和 8 交換；2 到 index 3，子節點 4，再和 4 交換；2 到 index 7，沒有子節點，停 | 1, 8, 7, 4, 5, 6, 3, 2 |
    | index 0（1） | 子節點 8、7，和 8 交換；1 到 index 1，子節點 4、5，再和 5 交換；1 到 index 4，沒有子節點，停 | 8, 5, 7, 4, 1, 6, 3, 2 |

    **max heap**：`8, 5, 7, 4, 1, 6, 3, 2`

    用動畫對答案：把 `1,2,3,4,5,6,7,8` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up、只建 heap。


**P-10.** 用 bottom-up 的方法把 10, 4, 16, 7, 23, 1, 12, 9, 30 建成 max heap（陣列 index 從 0 開始），寫出每一步和結果。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=9$，index $\lfloor 9/2\rfloor-1=3$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 3（7） | 子節點 9、30，和 30 交換；7 到 index 8，沒有子節點，停 | 10, 4, 16, 30, 23, 1, 12, 9, 7 |
    | index 2（16） | 子節點 1、12，16 較大，不動 | 10, 4, 16, 30, 23, 1, 12, 9, 7 |
    | index 1（4） | 子節點 30、23，和 30 交換；4 到 index 3，子節點 9、7，再和 9 交換；4 到 index 7，沒有子節點，停 | 10, 30, 16, 9, 23, 1, 12, 4, 7 |
    | index 0（10） | 子節點 30、16，和 30 交換；10 到 index 1，子節點 9、23，再和 23 交換；10 到 index 4，沒有子節點，停 | 30, 23, 16, 9, 10, 1, 12, 4, 7 |

    **max heap**：`30, 23, 16, 9, 10, 1, 12, 4, 7`

    用動畫對答案：把 `10,4,16,7,23,1,12,9,30` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up、只建 heap。


**P-11.** 把 6, 17, 3, 22, 9, 14, 27, 5, 11, 2 做 heap sort（由小到大）：先用 bottom-up 建 max heap，再寫出前 2 次「輸出最大值」後的陣列。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=10$，index $\lfloor 10/2\rfloor-1=4$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 4（9） | 子節點 2，9 較大，不動 | 6, 17, 3, 22, 9, 14, 27, 5, 11, 2 |
    | index 3（22） | 子節點 5、11，22 較大，不動 | 6, 17, 3, 22, 9, 14, 27, 5, 11, 2 |
    | index 2（3） | 子節點 14、27，和 27 交換；3 到 index 6，沒有子節點，停 | 6, 17, 27, 22, 9, 14, 3, 5, 11, 2 |
    | index 1（17） | 子節點 22、9，和 22 交換；17 到 index 3，子節點 5、11，停 | 6, 22, 27, 17, 9, 14, 3, 5, 11, 2 |
    | index 0（6） | 子節點 22、27，和 27 交換；6 到 index 2，子節點 14、3，再和 14 交換；6 到 index 5，沒有子節點，停 | 27, 22, 14, 17, 9, 6, 3, 5, 11, 2 |

    **max heap**：`27, 22, 14, 17, 9, 6, 3, 5, 11, 2`

    **輸出 27**：和最後的 2 交換，heap 剩 9 個，對根的 2 做 sift-down（子節點 22、14，和 22 交換；2 到 index 1，子節點 17、9，再和 17 交換；2 到 index 3，子節點 5、11，再和 11 交換；2 到 index 8，沒有子節點，停）：`22, 17, 14, 11, 9, 6, 3, 5, 2`（後面的 27 已經排好）

    **輸出 22**：和最後的 2 交換，heap 剩 8 個，對根的 2 做 sift-down（子節點 17、14，和 17 交換；2 到 index 1，子節點 11、9，再和 11 交換；2 到 index 3，子節點 5，再和 5 交換；2 到 index 7，沒有子節點，停）：`17, 11, 14, 5, 9, 6, 3, 2`（後面的 22, 27 已經排好）

    用動畫對答案：把 `6,17,3,22,9,14,27,5,11,2` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up，做到「heap sort」。


**P-12.** 把 42, 18, 30, 7, 25, 12, 35, 3 做 heap sort（由小到大）：先用 bottom-up 建 max heap，再寫出前 2 次「輸出最大值」後的陣列。

??? quiz "看完整解答"
    **最後一個非葉節點**：$n=8$，index $\lfloor 8/2\rfloor-1=3$。從它往前，每個做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 3（7） | 子節點 3，7 較大，不動 | 42, 18, 30, 7, 25, 12, 35, 3 |
    | index 2（30） | 子節點 12、35，和 35 交換；30 到 index 6，沒有子節點，停 | 42, 18, 35, 7, 25, 12, 30, 3 |
    | index 1（18） | 子節點 7、25，和 25 交換；18 到 index 4，沒有子節點，停 | 42, 25, 35, 7, 18, 12, 30, 3 |
    | index 0（42） | 子節點 25、35，42 較大，不動 | 42, 25, 35, 7, 18, 12, 30, 3 |

    **max heap**：`42, 25, 35, 7, 18, 12, 30, 3`

    **輸出 42**：和最後的 3 交換，heap 剩 7 個，對根的 3 做 sift-down（子節點 25、35，和 35 交換；3 到 index 2，子節點 12、30，再和 30 交換；3 到 index 6，沒有子節點，停）：`35, 25, 30, 7, 18, 12, 3`（後面的 42 已經排好）

    **輸出 35**：和最後的 3 交換，heap 剩 6 個，對根的 3 做 sift-down（子節點 25、30，和 30 交換；3 到 index 2，子節點 12，再和 12 交換；3 到 index 5，沒有子節點，停）：`30, 25, 12, 7, 18, 3`（後面的 35, 42 已經排好）

    用動畫對答案：把 `42,18,30,7,25,12,35,3` 貼進 [2.3 的動畫](#u2-3)，建 heap 選 bottom-up，做到「heap sort」。


#### 題型三：radix sort 每一輪

**做法**：從個位數開始，依那一位放進 0–9 號桶，同一桶保持原順序，再依序收回（[2.4](#u2-4)）。

**P-13.** 用 LSD radix sort（基數 10）排序 170, 45, 75, 90, 802, 24, 2, 66，寫出每一輪的結果。

??? quiz "看完整解答"
    - **第 1 輪（個位數）**：0 → 170、90；2 → 802、2；4 → 24；5 → 45、75；6 → 66 → `170, 90, 802, 2, 24, 45, 75, 66`
    - **第 2 輪（十位數）**：0 → 802、2；2 → 24；4 → 45；6 → 66；7 → 170、75；9 → 90 → `802, 2, 24, 45, 66, 170, 75, 90`
    - **第 3 輪（百位數）**：0 → 2、24、45、66、75、90；1 → 170；8 → 802 → `2, 24, 45, 66, 75, 90, 170, 802`
    - **為什麼對**：每一輪都穩定，同一個桶子裡保持上一輪的順序；最後一輪排好最高位，前面幾輪已經把低位排好了。

    用動畫對答案：把 `170,45,75,90,802,24,2,66` 貼進 [2.4 的動畫](#u2-4)。


**P-14.** 用 LSD radix sort（基數 10）排序 329, 457, 657, 839, 436, 720, 355，寫出每一輪的結果。

??? quiz "看完整解答"
    - **第 1 輪（個位數）**：0 → 720；5 → 355；6 → 436；7 → 457、657；9 → 329、839 → `720, 355, 436, 457, 657, 329, 839`
    - **第 2 輪（十位數）**：2 → 720、329；3 → 436、839；5 → 355、457、657 → `720, 329, 436, 839, 355, 457, 657`
    - **第 3 輪（百位數）**：3 → 329、355；4 → 436、457；6 → 657；7 → 720；8 → 839 → `329, 355, 436, 457, 657, 720, 839`
    - **為什麼對**：每一輪都穩定，同一個桶子裡保持上一輪的順序；最後一輪排好最高位，前面幾輪已經把低位排好了。

    用動畫對答案：把 `329,457,657,839,436,720,355` 貼進 [2.4 的動畫](#u2-4)。


**P-15.** 用 LSD radix sort（基數 10）排序 53, 89, 150, 36, 633, 233，寫出每一輪的結果。

??? quiz "看完整解答"
    - **第 1 輪（個位數）**：0 → 150；3 → 53、633、233；6 → 36；9 → 89 → `150, 53, 633, 233, 36, 89`
    - **第 2 輪（十位數）**：3 → 633、233、36；5 → 150、53；8 → 89 → `633, 233, 36, 150, 53, 89`
    - **第 3 輪（百位數）**：0 → 36、53、89；1 → 150；2 → 233；6 → 633 → `36, 53, 89, 150, 233, 633`
    - **為什麼對**：每一輪都穩定，同一個桶子裡保持上一輪的順序；最後一輪排好最高位，前面幾輪已經把低位排好了。

    用動畫對答案：把 `53,89,150,36,633,233` 貼進 [2.4 的動畫](#u2-4)。


**P-16.** 用 LSD radix sort（基數 10）排序 25, 7, 31, 112, 98, 4, 61，寫出每一輪的結果。

??? quiz "看完整解答"
    - **第 1 輪（個位數）**：1 → 31、61；2 → 112；4 → 4；5 → 25；7 → 7；8 → 98 → `31, 61, 112, 4, 25, 7, 98`
    - **第 2 輪（十位數）**：0 → 4、7；1 → 112；2 → 25；3 → 31；6 → 61；9 → 98 → `4, 7, 112, 25, 31, 61, 98`
    - **第 3 輪（百位數）**：0 → 4、7、25、31、61、98；1 → 112 → `4, 7, 25, 31, 61, 98, 112`
    - **為什麼對**：每一輪都穩定，同一個桶子裡保持上一輪的順序；最後一輪排好最高位，前面幾輪已經把低位排好了。

    用動畫對答案：把 `25,7,31,112,98,4,61` 貼進 [2.4 的動畫](#u2-4)。


**P-17.** 用 LSD radix sort（基數 10）排序 504, 81, 9, 470, 65, 18, 300，寫出每一輪的結果。

??? quiz "看完整解答"
    - **第 1 輪（個位數）**：0 → 470、300；1 → 81；4 → 504；5 → 65；8 → 18；9 → 9 → `470, 300, 81, 504, 65, 18, 9`
    - **第 2 輪（十位數）**：0 → 300、504、9；1 → 18；6 → 65；7 → 470；8 → 81 → `300, 504, 9, 18, 65, 470, 81`
    - **第 3 輪（百位數）**：0 → 9、18、65、81；3 → 300；4 → 470；5 → 504 → `9, 18, 65, 81, 300, 470, 504`
    - **為什麼對**：每一輪都穩定，同一個桶子裡保持上一輪的順序；最後一輪排好最高位，前面幾輪已經把低位排好了。

    用動畫對答案：把 `504,81,9,470,65,18,300` 貼進 [2.4 的動畫](#u2-4)。


### 2.8 考古題變化題 {#u2-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [112 Q2](#ex-112-q2)・換數字・延伸）(a) insertion sort 排 7, 2, 9, 4, 1, 8（由小到大），一共 swap 幾次？(b) 6 個不同的數，swap 次數最多是多少？什麼樣的輸入會達到？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；(b) 問最壞情況，連到逆序對的最大值。
    - **(a) 數逆序對**（前面比後面大的對數；insertion sort 每次 swap 剛好消掉一個）：
        - 7 後面比它小的：2、4、1 → 3
        - 2：1 → 1
        - 9：4、1、8 → 3
        - 4：1 → 1
        - 1：0；8：0
        - 合計 **8 次**。
    - **(b)**：任兩個數最多形成一個逆序對，6 個數最多 $\binom62=$ **15** 次，輸入是**完全反過來排**（由大到小）的時候。

    我用程式實際跑 insertion sort 數 swap，也把 6 個數的 720 種排列都試過，最多就是 15 次。


**考古變化 2.**（改自 [111 Q4](#ex-111-q4)・換數字）heap sort 排 6, 15, 3, 12, 9, 20, 1, 17（由小到大）。(a) 用 bottom-up 建 max-heap，寫出每一步之後的陣列 (b) 再做兩次「最大值換到最後、heap 縮小、sift-down」之後的陣列

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，個數變成 8 個（最後一個非葉節點換了位置）。
    - **(a)**：$n=8$，最後一個非葉節點是 index $\lfloor8/2\rfloor-1=3$。從 index 3 往前，每個做 sift-down（跟比較大的孩子換，一路往下）：

        | 處理 | 之後的陣列 |
        |---|---|
        | index 3（12） | 6, 15, 3, 17, 9, 20, 1, 12 |
        | index 2（3） | 6, 15, 20, 17, 9, 3, 1, 12 |
        | index 1（15） | 6, 17, 20, 15, 9, 3, 1, 12 |
        | index 0（6） | 20, 17, 6, 15, 9, 3, 1, 12 |

        max-heap：**20, 17, 6, 15, 9, 3, 1, 12**。
    - **(b)**：
        - 第 1 次：20 和最後的 12 交換，heap 剩前 7 個，12 往下沉 → **17, 15, 6, 12, 9, 3, 1｜20**
        - 第 2 次：17 和 1 交換，heap 剩前 6 個，1 往下沉 → **15, 12, 6, 1, 9, 3｜17, 20**

    我用程式照 bottom-up 建 heap 和 sift-down 跑過，每一步都一樣。


**考古變化 3.**（改自 [114 Q2](#ex-114-q2)・換數字）用 LSD radix sort（基數 10）排 523, 158, 46, 307, 891, 72, 260。寫出每一輪之後的順序。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，而且有兩位數、三位數混在一起，位數不夠的當成前面補 0（46 ＝ 046）。
    - **第 1 輪（個位數）**：0 → 260；1 → 891；2 → 72；3 → 523；6 → 46；7 → 307；8 → 158
        `260, 891, 72, 523, 46, 307, 158`
    - **第 2 輪（十位數）**：0 → 307；2 → 523；4 → 46；5 → 158；6 → 260；7 → 72；9 → 891
        `307, 523, 46, 158, 260, 72, 891`
    - **第 3 輪（百位數）**：0 → 46, 72（照上一輪的順序）；1 → 158；2 → 260；3 → 307；5 → 523；8 → 891
        `46, 72, 158, 260, 307, 523, 891`
    - **重點**：同一個桶子裡保持上一輪的順序（穩定），第 3 輪的 46 和 72 才會排對。

    我用程式模擬過三輪分配，答案一樣。


**考古變化 4.**（改自 [104 Q1](#ex-104-q1)・量化）用原題的決策樹論證：比較排序在最壞情況下，(a) 排 5 個數至少要比較幾次？(b) 排 12 個數呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明 $\Omega(n\lg n)$；這題把同一個論證代具體的數字，得到精確的下界。
    - **論證**：決策樹至少要有 $n!$ 片葉子（每一種排列都要有一片），高度 $h$ 的二元樹最多 $2^h$ 片葉子，所以 $2^h\ge n!$，$h\ge\lceil\lg n!\rceil$。
    - **(a)**：$5!=120$，$2^6=64<120\le128=2^7$，至少 **7 次**。
    - **(b)**：$12!=479001600$，$2^{28}\approx2.7\times10^8<12!<2^{29}\approx5.4\times10^8$，至少 **29 次**。
    - **補充**：merge sort 排 12 個數最壞要 33 次比較，比下界多一點；比較次數真的能達到下界的演算法很少。

    我用程式重算過每一步，答案一樣。


**考古變化 5.**（改自 [101 Q7](#ex-101-q7)・反過來問）有人說他能在 $O(n)$ 時間內排好 $n$ 個介於 0 到 $n^2-1$ 之間的整數。這跟原題「比較排序最壞至少 $\Omega(n\lg n)$」矛盾嗎？說明怎麼做到。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 Supersort 是比較排序，不可能；這題的資料有範圍限制，可以不用比較。
    - **不矛盾**：$\Omega(n\lg n)$ 只限制「只靠比較」的排序。知道數字的範圍時，可以用數字本身當索引（counting sort、radix sort），不受這個下界限制。
    - **做法**：把每個數寫成 $n$ 進位的兩位數（$0\le x\lt n^2$ ⇒ $x=a\cdot n+b$，$0\le a,b\lt n$），做兩輪 counting sort（先按 $b$、再按 $a$，每輪都穩定）。每輪 $O(n+n)=O(n)$，兩輪還是 $O(n)$。
    - **對照**：如果直接對 0 到 $n^2-1$ 做 counting sort，要開 $n^2$ 個桶子，是 $O(n^2)$，反而慢。


**考古變化 6.**（改自 [105 Q6(3)](#ex-105-q6-3)、[107 Q5(5)](#ex-107-q5-5)・實際算）quicksort 用「最後一個元素當 pivot」（Lomuto partition，每次分割比較 pivot 以外的每個元素一次）。排 8 個數 1, 2, …, 8（已經排好），一共比較幾次？如果輸入是 8, 7, …, 1 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要證明最壞是 $O(n^2)$；這題把最壞情況的比較次數真的數出來。
    - **已排好的輸入**：pivot 永遠是最大的，每次只切掉 pivot 自己，剩下 $n-1$ 個：比較 $7+6+\cdots+1=\frac{8\times7}{2}=$ **28 次**。
    - **反過來的輸入**：pivot 永遠是最小的，一樣只切掉自己，也是 **28 次**。
    - **一般式**：最壞 $\frac{n(n-1)}{2}=\Theta(n^2)$。所以「已經排好」對這個版本的 quicksort 反而是最壞情況；隨機選 pivot 或取三個數的中位數可以避開。

    我用程式實際跑了這個版本的 quicksort，數到的比較次數一樣。


**考古變化 7.**（改自 [106 Q9](#ex-106-q9)・換條件）如果 quicksort 的 pivot 每次都把陣列切成 1 : 9（一邊 10%、一邊 90%），時間複雜度是多少？$n=10^6$ 時，遞迴樹大約有幾層？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是「好壞輪流」；這題每次都切得很不平均，但比例固定。
    - **遞迴式**：$T(n)=T(n/10)+T(9n/10)+cn$。
    - **遞迴樹**：每一層的工作加起來最多 $cn$；最長的路徑是一直走 90% 那邊，長度 $\log_{10/9}n$。
    - **答案**：$T(n)=\Theta(n\lg n)$。只要每次切掉固定的**比例**，不管比例多難看，都是 $n\lg n$，只是常數比較大。
    - **$n=10^6$**：$\log_{10/9}10^6=\frac{6}{\log_{10}(10/9)}\approx\frac{6}{0.0458}\approx$ **131 層**（切一半的話只要 $\lg10^6\approx20$ 層）。

    我用程式重算過每一步，答案一樣。


### 單元 2 小考 {#u2-quiz}

**2-1.** 5, 1, 4, 2, 3 用 insertion sort 要 swap 幾次？

??? quiz "看答案"
    逆序對：(5,1)(5,4)(5,2)(5,3)(4,2)(4,3)，**6 次**。

**2-2.** 對 3, 1, 6, 5, 2, 4 建 max heap（bottom-up）的結果？

??? quiz "看答案"
    $n=6$，最後一個非葉節點是 index $\lfloor6/2\rfloor-1=2$，從它往前做 sift-down：

    | 處理 | 動作 | 陣列 |
    |---|---|---|
    | index 2（6） | 子節點只有 index 5 的 4，6 ＞ 4，不動 | 3, 1, 6, 5, 2, 4 |
    | index 1（1） | 子節點 5、2，較大的 5 ＞ 1，交換 | 3, 5, 6, 1, 2, 4 |
    | index 0（3） | 子節點 5、6，較大的 6 ＞ 3，交換 | 6, 5, 3, 1, 2, 4 |
    | 3 到了 index 2 | 子節點 4 ＞ 3，再交換 | 6, 5, 4, 1, 2, 3 |

    結果 **`6, 5, 4, 1, 2, 3`**。

**2-3.** 170, 45, 75, 90, 802, 24, 2, 66 做 LSD radix sort 第一輪的結果？

??? quiz "看答案"
    第一輪看個位數：170→0、45→5、75→5、90→0、802→2、24→4、2→2、66→6。照原本的順序放進桶子：

    | 桶 | 0 | 2 | 4 | 5 | 6 |
    |---|---|---|---|---|---|
    | 內容 | 170, 90 | 802, 2 | 24 | 45, 75 | 66 |

    依桶子 0→9 收回：**`170, 90, 802, 2, 24, 45, 75, 66`**

**2-4.** selection sort 為什麼不穩定？舉例。

??? quiz "看答案"
    交換會把前面的元素丟到後面，越過相同的值。例如 $2_a, 2_b, 1$：第一輪把 1 和 $2_a$ 交換，得到 $1, 2_b, 2_a$，兩個 2 的順序反了。

## 單元 3：樹 {#u3}

### 3.0 觀念課：三種走訪只差「根」放在哪裡 {#u3-0}

#### 三種走訪

最小的樹：根 A，左子 B，右子 C。

| 走訪 | 順序 | 結果 |
|---|---|---|
| preorder | **根**、左、右 | A B C |
| inorder | 左、**根**、右 | B A C |
| postorder | 左、右、**根** | B C A |

名字裡的 pre／in／post 就是「根在前面、中間、後面」。大一點的樹，對每棵子樹遞迴套用同一個規則。

動畫裡藍色是「現在在哪個節點」，虛線圈是「還沒走完、等著回來的祖先」，綠色是已經輸出的。換一種走訪比較看看，樹也可以自己改（一層一層從左到右寫，`#` 表示那個位置是空的）：

<div class="viz" data-viz="traverse" data-tree="A,B,C,D,E,#,F"></div>

#### 為什麼可以由走訪結果重建樹

- preorder 的**第一個**、postorder 的**最後一個**一定是根。
- 在 inorder 中找到根，**左邊全是左子樹、右邊全是右子樹**。
- 知道左子樹有幾個節點，就能把 preorder／postorder 也切開，對左右子樹遞迴。

只有 preorder ＋ postorder 時，沒辦法知道「只有一個子節點時是左還是右」，所以不能唯一決定。最小的例子：A 的**左**子節點是 B，和 A 的**右**子節點是 B，兩棵樹的 preorder 都是 AB、postorder 都是 BA；只有 inorder（BA 和 AB）分得出來。

#### 二元樹的數量關係（常考填空）

- 第 $i$ 層最多 $2^{i-1}$ 個節點（根是第 1 層）；高度 $h$ 的二元樹最多 $2^h-1$ 個節點。
- $n$ 個節點的二元樹，高度最少 $\lceil\lg(n+1)\rceil$、最多 $n$（一條斜線）。
- **葉節點數 $n_0$ ＝ 有兩個子節點的節點數 $n_2$ ＋ 1**。

**為什麼 $n_0=n_2+1$？** 用兩種方法數邊：除了根，每個節點都有一條往上的邊，共 $n-1$ 條；從上往下數，有一個子節點的貢獻 1 條、兩個子節點的貢獻 2 條，共 $n_1+2n_2$ 條。所以 $n_0+n_1+n_2-1=n_1+2n_2$，消掉得 $n_0=n_2+1$。

**名詞**：complete binary tree（完全二元樹）是除了最後一層都滿、最後一層靠左排，可以直接放進陣列（[2.0](#u2-0) 的 heap）。full binary tree 各課本定義不同：有的指每一層都滿（高度 $h$ 剛好 $2^h-1$ 個節點），有的指每個節點都是 0 或 2 個子節點。題目沒有定義時，寫出你用的那一種。

#### BST：左小右大

二元搜尋樹的規則：**左子樹所有值 < 節點 < 右子樹所有值**。所以 BST 的 inorder 走訪一定是**由小到大**排好的，這可以用來檢查自己畫的 BST 對不對。

#### AVL：不讓樹長歪

依序插入 1、2、3 到普通的 BST，會變成一條斜線，搜尋要 $O(n)$。AVL 規定每個節點左右子樹高度差不超過 1，超過就**旋轉**。

插入 3、2、1：

```text
插入後          右旋（以 3 為軸）
    3                 2
   /                 / \
  2         →       1   3
 /
1
```

3 的左邊高 2、右邊高 0，不平衡；新節點在「左子樹的左邊」→ LL 情況 → 對 3 右旋。旋轉後中間值 2 變成根，**inorder 仍然是 1, 2, 3**，旋轉不會破壞 BST 的順序。

如果插入順序是 1、3、2，新節點在「右子樹的左邊」（RL），要轉兩次，結果一樣是 2 當根、1 和 3 在兩邊。

**旋轉到底動了什麼**：右旋 $z$（左子節點是 $y$）時只改兩條線：$y$ 升上去當這棵子樹的根、$z$ 變成 $y$ 的右子節點；$y$ 原本的右子樹（比 $y$ 大、比 $z$ 小）改接到 $z$ 的左邊。三個部分的大小順序都沒變，所以 inorder 不變。左旋左右對調。

<figure class="fig">
<svg viewBox="0 0 360 204" role="img" aria-label="右旋 z：左邊是旋轉前，z 的左子節點是 y，y 的子樹是 T1、T2，z 的右子樹是 T3。右邊是旋轉後，y 升上來當根，z 變成 y 的右子節點，原本 y 的右子樹 T2 改接到 z 的左邊。兩邊的 inorder 都是 T1 y T2 z T3。">
<line class="ln" x1="93.1475" y1="41.7569" x2="66.8525" y2="70.2431"/>
<line class="ln" x1="116.292" y1="40.243" x2="140" y2="60"/>
<line class="ln" x1="45.5211" y1="94.091" x2="30" y2="112"/>
<line class="ln" x1="66.4789" y1="94.091" x2="82" y2="112"/>
<polygon class="box" points="30,112 9,158 51,158"/>
<text x="30" y="143" text-anchor="middle" dominant-baseline="central" class="sm mono">T1</text>
<polygon class="fa" points="82,112 61,158 103,158"/>
<text x="82" y="143" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T2</text>
<polygon class="box" points="140,60 119,106 161,106"/>
<text x="140" y="91" text-anchor="middle" dominant-baseline="central" class="sm mono">T3</text>
<circle class="fb" cx="104" cy="30" r="16"/>
<text x="104" y="30" text-anchor="middle" dominant-baseline="central" class="mono">z</text>
<circle class="fc" cx="56" cy="82" r="16"/>
<text x="56" y="82" text-anchor="middle" dominant-baseline="central" class="mono">y</text>
<line class="arw-a" x1="164" y1="96" x2="182.0" y2="96.0"/>
<polygon class="ah-a" points="191.0,96.0 182.0,101.0 182.0,91.0"/>
<text x="177" y="78" text-anchor="middle" dominant-baseline="central" class="sm ta">右旋</text>
<line class="ln" x1="266.852" y1="41.7569" x2="293.148" y2="70.2431"/>
<line class="ln" x1="243.708" y1="40.243" x2="220" y2="60"/>
<line class="ln" x1="293.521" y1="94.091" x2="278" y2="112"/>
<line class="ln" x1="314.479" y1="94.091" x2="330" y2="112"/>
<polygon class="box" points="220,60 199,106 241,106"/>
<text x="220" y="91" text-anchor="middle" dominant-baseline="central" class="sm mono">T1</text>
<polygon class="fa" points="278,112 257,158 299,158"/>
<text x="278" y="143" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T2</text>
<polygon class="box" points="330,112 309,158 351,158"/>
<text x="330" y="143" text-anchor="middle" dominant-baseline="central" class="sm mono">T3</text>
<circle class="fb" cx="304" cy="82" r="16"/>
<text x="304" y="82" text-anchor="middle" dominant-baseline="central" class="mono">z</text>
<circle class="fc" cx="256" cy="30" r="16"/>
<text x="256" y="30" text-anchor="middle" dominant-baseline="central" class="mono">y</text>
<text x="180" y="190" text-anchor="middle" dominant-baseline="central" class="sm">inorder 兩邊都是 T1 y T2 z T3</text>
</svg>
<figcaption>右旋只改兩條線：y 升上去，T2（比 y 大、比 z 小）從 y 的右邊改接到 z 的左邊</figcaption>
</figure>

動畫裡節點右上角的數字是**平衡因子 bf ＝ 左子樹高 − 右子樹高**，變成 ±2 就要轉。把「要插入的數」改成 1,3,2 或 1,2,3 看看另外兩種情況：

<div class="viz" data-viz="avl" data-keys="3,2,1"></div>

!!! key "樹的題目要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 三種走訪 | 根放在前、中、後；每棵子樹遞迴套用 |
    | 由走訪重建 | preorder 第一個（postorder 最後一個）是根，在 inorder 切成左右，再照個數切另一個走訪 |
    | BST 插入 | 一路比大小往下，放在第一個空位 |
    | BST 刪除 | 葉節點直接刪；一個子節點就接上；兩個子節點用 inorder successor（或 predecessor）取代 |
    | AVL 插入 | 從新節點往上找第一個 bf ＝ ±2 的節點，看新節點在它哪一側：LL、RR、LR、RL |
    | 節點數 | $n_0=n_2+1$；高度 $h$ 最多 $2^h-1$ 個節點 |
    | Optimal BST | $c(i,j)=\min_r\{c(i,r-1)+c(r+1,j)\}+w(i,j)$，從短的區間填到長的 |

    名詞對照：traversal（走訪）、inorder successor（中序後繼：右子樹最小的）、balance factor（平衡因子）、rotation（旋轉）。

!!! read "還不懂？看別人怎麼講"
    - **動畫**：[VisuAlgo BST／AVL](https://visualgo.net/en/bst)：可以切換成 AVL tree，插入數字時會標出哪個節點不平衡、做了哪種旋轉。
    - **中文筆記**：〈[AVL Tree library](https://hackmd.io/@erictsai1224tw/AVL_tree)〉分別寫出 LL、RR、LR、RL 四種情況的旋轉程式碼。

#### 換你試試

**T-1.** 樹：A 的左子 B、右子 C；B 的左子 D、右子 E。寫出 preorder、inorder、postorder。

??? quiz "看答案"
    對每棵子樹套同一個規則，B 那棵子樹（B、D、E）當成一整塊：

    - preorder（根左右）：A → 左子樹（B D E）→ 右子樹（C）＝ **A B D E C**
    - inorder（左根右）：左子樹（D B E）→ A → 右子樹（C）＝ **D B E A C**
    - postorder（左右根）：左子樹（D E B）→ 右子樹（C）→ A ＝ **D E B C A**

**T-2.** 依序插入 5, 3, 8, 4 到空的 BST，inorder 走訪是什麼？

??? quiz "看答案"
    插入過程：5 當根；3 ＜ 5 放左邊；8 ＞ 5 放右邊；4 ＜ 5 往左、4 ＞ 3 放 3 的右邊。

    ```text
        5
       / \
      3   8
       \
        4
    ```

    inorder（左根右）：**3 4 5 8**。BST 的 inorder 一定由小到大，不用畫樹也知道答案。

**T-3.** 依序插入 1, 3, 2 到空的 AVL tree，結果是什麼？屬於哪種旋轉？

??? quiz "看答案"
    插入 1、3：1 是根，3 在 1 的右邊。插入 2：2 ＞ 1 往右、2 ＜ 3 往左，放在 3 的左邊。

    這時 1 的左子樹高 0、右子樹高 2，bf ＝ −2，不平衡。新節點在 1 的**右**子樹（3）的**左**邊 → **RL**：先對 3 右旋（2 升上來，變成 1→2→3 一直線），再對 1 左旋。結果**根 2，左 1、右 3**。

### 3.1 走訪與重建 {#u3-1}

- preorder：根、左、右；inorder：左、根、右；postorder：左、右、根。
- **inorder ＋ preorder 或 postorder 可以唯一決定一棵二元樹**；只有 preorder ＋ postorder 不行。
- 重建方法：preorder 的第一個（或 postorder 的最後一個）是根，在 inorder 中找到根，左邊是左子樹、右邊是右子樹，遞迴。

<div id="ex-115-q6"></div>

!!! example "115 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) Given the inorder traversal ABCDEFGHIJ and the postorder traversal ABDCGIHJFE of a binary tree, determine the preorder traversal.

    </div>

    **這題在問什麼**　給一棵二元樹的 inorder（中序：左、根、右）和 postorder（後序：左、右、根）走訪（traversal）結果，求出（determine）它的 preorder（前序：根、左、右）。

    **怎麼解**　inorder 加上 postorder 可以唯一決定一棵二元樹，先把樹重建出來，再做 preorder。postorder 的**最後一個**是根；在 inorder 裡找到根，左邊是左子樹、右邊是右子樹；兩邊各自用同樣的方法遞迴。

    **詳解**

    1. postorder 最後是 **E** → 根。inorder 切成左 ABCD、右 FGHIJ。
    2. 左子樹的 postorder 是 ABDC（postorder 的前 4 個），根 **C**；inorder ABCD 切成左 AB、右 D。
        - AB 的 postorder 是 AB，根 **B**，左子節點 A。
    3. 右子樹的 postorder 是 GIHJF，根 **F**；inorder FGHIJ → 左邊空、右邊 GHIJ。
        - GHIJ 的 postorder 是 GIHJ，根 **J**；inorder 中 J 的左邊是 GHI。
        - GHI 的 postorder 是 GIH，根 **H**，左 G、右 I。

    重建出來的樹：

    ```text
            E
          /   \
         C     F
        / \     \
       B   D     J
      /         /
     A         H
              / \
             G   I
    ```

    preorder（根、左、右）是 **E C B A D F J H G I**。

<div class="vq" data-qid="v-115-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q6.** 同樣是由兩種走訪重建二元樹，改成給 inorder 和 level order。另外 [3.9 考古變化 1](#q-u3-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Given the inorder traversal D B H E A F C G and the level-order traversal A B C D E F G H of a binary tree, reconstruct the tree and give its preorder and postorder traversals.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　level order 是一層一層由左往右，所以任何一組節點裡，level order 最先出現的就是這一組的根。找到根之後，跟原題一樣用 inorder 切成左右兩邊，再對每一邊重複。

    **詳解**

    1. level order 第一個是 **A** → 根。inorder 切成左 D B H E、右 F C G。
    2. 左邊 {D, B, H, E}：level order 裡最先出現的是 **B** → 根。inorder D B H E 切成左 D、右 H E。
        - {H, E}：level order 裡 E 比 H 先出現，根是 **E**；inorder H E，所以 H 是 E 的左孩子。
    3. 右邊 {F, C, G}：level order 裡最先出現的是 **C** → 根，左 F、右 G。

    ```text
            A
          /   \
         B     C
        / \   / \
       D   E F   G
          /
         H
    ```

    - **preorder**（根左右）：A B D E H C F G。
    - **postorder**（左右根）：D H E B F G C A。

    我用程式由 inorder 和 level order 重建這棵樹，再輸出兩種走訪，答案一樣。

    **答案**：preorder A B D E H C F G；postorder D H E B F G C A。

</div>

<div class="viz" data-viz="rebuild" data-inorder="ABCDEFGHIJ" data-other="ABDCGIHJFE" data-kind="post" data-title="115 Q6：一步一步切開 inorder"></div>

動畫裡青綠色是左子樹、橘色是右子樹（下面的圖例也有標）。節點畫在它的 inorder 字母正下方，所以樹的左右位置一定跟 inorder 一致。

<div id="ex-110-q7"></div>

!!! example "110 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) Suppose that the preorder sequence of a binary tree is ABCDEFGH, and the inorder sequence is ABDAFGHE. What is the postorder sequence of the binary tree ?

    </div>

    **這題在問什麼**　給一棵二元樹的 preorder（前序：根、左、右）和 inorder（中序：左、根、右），求 postorder（後序：左、右、根）。**原題的 inorder 印錯了**：ABDAFGHE 裡 A 出現兩次、沒有 C，不可能是 8 個不同節點的走訪。110 年的考卷開頭寫著「題目不清楚或需要假設時，在答案開頭寫清楚你的假設」，所以作答時先指出筆誤、寫出假設再解。

    **怎麼解**　只改一個字母，又要跟 preorder 對得上，只有兩種改法：第一個 A 改成 C（CBDAFGHE），或第二個 A 改成 C（ABDCFGHE）。兩種都說得通，下面用 CBDAFGHE（根 A 在中間、左右都有子樹），另一種的答案附在最後。重建的方法跟 [115 Q6](#ex-115-q6) 一樣：preorder 的第一個是根，在 inorder 找到根，左邊是左子樹、右邊是右子樹，兩邊各自用同樣的方法遞迴。

    **詳解**　假設 inorder 是 CBDAFGHE。

    1. preorder 第一個是 **A** → 根。inorder 切成左 CBD、右 FGHE。
    2. 左子樹有 3 個點，preorder 接下來 3 個是 BCD，根 **B**；inorder CBD → B 的左邊 C、右邊 D。
    3. 右子樹的 preorder 是 EFGH，根 **E**；inorder FGHE 裡 E 在最後 → FGH 全在 E 的左邊，右邊空的。
        - FGH 的根是 **F**；inorder FGH 裡 F 在最前面 → 左邊空的，右邊是 GH。
        - GH 的根是 **G**，H 在 G 的右邊。

    ```text
        __A______
       /         \
      B       ____E
     / \     /
    C   D   F
             \
              G
               \
                H
    ```

    postorder（左、右、根）是 **C D B H G F E A**。

    如果假設 inorder 是 ABDCFGHE：A 沒有左子樹，A 的右邊是 B，B 的右邊是 C，C 的左邊是 D、右邊是 E，E 下面跟上圖一樣是 F → G → H。postorder 是 **D H G F E C B A**。

<div class="vq" data-qid="v-110-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q7.** 同樣是由 preorder 求 postorder，改成二元搜尋樹：inorder 不用給，自己就知道。

<div class="en-q" markdown="1">

The preorder traversal of a binary search tree whose keys are letters, ordered alphabetically, is E B A D C G F H. What is its postorder traversal?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　二元搜尋樹的 inorder 一定是由小到大：A B C D E F G H。有了 preorder 和 inorder，就跟原題一樣重建。也可以直接用「比根小的在左、比根大的在右」來切 preorder。

    **詳解**

    1. preorder 第一個 **E** 是根。後面比 E 小的 B A D C 是左子樹，比 E 大的 G F H 是右子樹。
    2. 左子樹 B A D C：根 **B**；比 B 小的 A 在左，比 B 大的 D C 在右，D C 的根是 **D**，C 是 D 的左孩子。
    3. 右子樹 G F H：根 **G**，左 F、右 H。

    ```text
            E
          /   \
         B     G
        / \   / \
       A   D F   H
          /
         C
    ```

    postorder（左右根）：A C D B F H G E。

    **答案**：A C D B F H G E。

</div>

<div class="viz" data-viz="rebuild" data-inorder="CBDAFGHE" data-other="ABCDEFGH" data-kind="pre" data-title="110 Q7（假設 inorder 是 CBDAFGHE）：一步一步重建"></div>

### 3.2 BST {#u3-2}

刪除節點的三種情況：葉節點直接刪；只有一個子節點就讓子節點接上；有兩個子節點就用 **inorder successor**（右子樹最小）或 predecessor 取代。

<div id="ex-111-q3"></div>

!!! example "111 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) The following numbers are input into an empty binary search tree sequentially: 3, 6, 4, 5, 2, 7, 1. And, then 3 is deleted from the tree. When a nonleaf node is deleted, its inorder successor will replace its position. Please draw the tree after the deletion of 3.

    </div>

    **這題在問什麼**　把 3, 6, 4, 5, 2, 7, 1 依序（sequentially）插入一棵空的 BST，再刪除 3。題目規定：刪除非葉節點（nonleaf node）時，用它的 inorder successor 取代它的位置。inorder successor 是 inorder 走訪時排在它下一個的節點，也就是比它大的數裡最小的那個。畫出刪除 3 之後的樹。

    **怎麼解**　先一個一個插入，畫出 BST。3 是根、有兩個子節點，它的 inorder successor 是**右子樹裡最小的**：從右子節點開始一直往左走，走到不能再走。把那個節點搬上來取代 3，它原本的位置由它的右子節點接上（successor 不會有左子節點）。

    **詳解**　插入後的樹：

    ```text
          3
        /   \
       2     6
      /     / \
     1     4   7
            \
             5
    ```

    3 的右子節點是 6，往左走到 4，4 沒有左子節點，所以 inorder successor 是 **4**。4 搬到根；4 原本的位置由它的右子節點 5 接上：

    ```text
          4
        /   \
       2     6
      /     / \
     1     5   7
    ```

    刪除後的樹：根 **4**，左子樹 2（左子 1），右子樹 6（左子 5、右子 7）。

<div class="vq" data-qid="v-111-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q3.** 同樣是二元搜尋樹的刪除，改成用 inorder predecessor 取代，而且 predecessor 本身有孩子。另外 [3.9 考古變化 2](#q-u3-exam-2) 也改自這題。

<div class="en-q" markdown="1">

The numbers 50, 30, 70, 20, 40, 60, 80, 25, 35, 65 are inserted into an empty binary search tree in this order. Then 30 is deleted, and then 50 is deleted. When a node with two children is deleted, its **inorder predecessor** replaces its position. Draw the tree after each deletion.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　inorder predecessor 是左子樹裡最大的那個：從左孩子出發，一直往右走到底。它一定沒有右孩子，但可能有左孩子；把它搬走時，它的左孩子接到它原本的位置。

    **詳解**　插入後的樹：

    ```text
              50
           /      \
         30        70
        /  \      /  \
      20    40  60    80
        \   /     \
        25 35      65
    ```

    **刪除 30**：左子樹是 20、25，最大的是 **25**（葉子）。25 搬到 30 的位置，直接拿掉原本的 25：

    ```text
              50
           /      \
         25        70
        /  \      /  \
      20    40  60    80
            /     \
           35      65
    ```

    **刪除 50**：左子樹最大的是 **40**，它有左孩子 35。40 搬到根，35 接到 40 原本的位置：

    ```text
              40
           /      \
         25        70
        /  \      /  \
      20    35  60    80
                  \
                   65
    ```

    inorder 走一次是 20, 25, 35, 40, 60, 65, 70, 80，由小到大，還是合法的二元搜尋樹。我用程式照同樣的規則插入、刪除，每一步的樹都一樣。

    **答案**：刪 30 後是 50（左 25：20、40(35)；右 70：60(65)、80）；刪 50 後根是 40（左 25：20、35；右 70：60(65)、80）。

</div>

<div class="viz" data-viz="bst" data-keys="3,6,4,5,2,7,1" data-del="3" data-title="111 Q3：插入後刪除 3"></div>

把「有兩個子節點時用」改成 predecessor，會變成用左子樹最大的 2 取代 3。

<div id="ex-102-q1-1"></div>

!!! example "102 Q1(1)（4%）"
    <div class="en-q" markdown="1">

    1\. **Multiple-choice questions (total 20%; each subquestion deserves 4%):**

    There may be **ZERO or MORE correct answers** in each subquestion. If there is no correct answer, please give the answer “None”.

    (1) Build a binary search tree for the input sequence 12, 5, 7, 18, 19, 15, 14, 6, 13. It is assumed that the tree root is on level 1. (A) There are five levels in the tree. (B) 14 is on level 3. (C) If we want to search 16, the number of required node comparisons is 3. (D) The subtree rooted at 15 has 3 nodes (including 15).

    </div>

    **這題在問什麼**　102 Q1 是 5 小題複選題，每小題 4%，正確答案**可能沒有、也可能好幾個**，都不對要寫 None。五小題各自獨立：(1) BST（這一題）、(2) AVL tree 在 [3.3](#ex-102-q1-2)、(3) stack 在 [6.1](#ex-102-q1-3)、(4) binary search 在[下面](#ex-102-q1-4)、(5) 運算式在 [3.5](#ex-102-q1-5)。(1) 把 12, 5, 7, 18, 19, 15, 14, 6, 13 依序插入一棵空的二元搜尋樹（BST），根算第 1 層，判斷四個敘述：(A) 樹有 5 層；(B) 14 在第 3 層；(C) 搜尋 16 要跟 3 個節點比較；(D) 以 15 為根的子樹有 3 個節點（含 15）。

    **怎麼解**　照順序插入：每個數從根開始比，比較小往左、比較大往右，走到空的位置就放下。畫出樹，再一個一個檢查敘述。16 不在樹上，搜尋會一路比到空的位置才知道找不到，比過幾個節點就算幾次。

    **詳解**

    ```text
      ____12_________
     /               \
    5__              _18
       \            /   \
        7         _15    19
       /         /
      6        _14
              /
             13
    ```

    第 1 層 12；第 2 層 5、18；第 3 層 7、15、19；第 4 層 6、14；第 5 層 13。

    - **(A) 對**：一共 5 層。
    - **(B) 錯**：14 在第 4 層（12 → 18 → 15 → 14）。
    - **(C) 對**：16 比 12 大往右 → 比 18 小往左 → 比 15 大往右，15 的右邊是空的，找不到。比較了 12、18、15 三個節點。
    - **(D) 對**：15 的子樹是 15、14、13，共 3 個。

    答案 **A、C、D**。

<div class="vq" data-qid="v-102-q1-1" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1(1).** 同樣是建二元搜尋樹再判斷敘述，換一組數字。

<div class="en-q" markdown="1">

Build a binary search tree for the input sequence 40, 20, 60, 10, 30, 50, 70, 25, 35, 33. It is assumed that the tree root is on level 1. Which statement(s) are correct? There may be **ZERO or MORE** correct answers.

(A) There are five levels in the tree.

(B) 33 is on level 4.

(C) If we want to search 34, the number of required node comparisons is 5.

(D) The subtree rooted at 30 has 3 nodes (including 30).

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先照順序插入畫出樹，再一句一句對照。搜尋一個不在樹裡的數，要一路比到走出葉子為止。

    **詳解**

    ```text
              40
           /      \
         20        60
        /  \      /  \
      10    30  50    70
           /  \
         25    35
              /
            33
    ```

    - **(A) 對**：40；20、60；10、30、50、70；25、35；33，一共 5 層。
    - **(B) 錯**：33 在第 **5** 層（40 → 20 → 30 → 35 → 33）。
    - **(C) 對**：找 34 依序比較 40（往左）、20（往右）、30（往右）、35（往左）、33（往右，沒有了），共 5 次。
    - **(D) 錯**：30 的子樹有 30、25、35、33，共 **4** 個節點。

    我用程式建這棵樹，算出層數、33 的層、找 34 的比較次數、30 的子樹大小，都跟上面一樣。

    **答案**：(A)、(C)。

</div>

<div class="viz" data-viz="bst" data-keys="12,5,7,18,19,15,14,6,13" data-del="" data-title="102 Q1(1)：依序插入建 BST"></div>

#### 二元搜尋（binary search）

在**排好序**的陣列裡找一個值：每次看中間那一格，要找的值比較小就只留左半、比較大就只留右半。一次砍掉一半，所以最多看 $\lfloor\lg n\rfloor+1$ 格，時間 $O(\log n)$。

```c
int binsearch(int a[], int n, int x) {  /* a[0..n-1] 由小到大 */
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (x < a[mid]) hi = mid - 1;    /* 只留左半 */
        else lo = mid + 1;               /* 只留右半 */
    }
    return -1;                           /* 找不到 */
}
```

例如在 2, 5, 8, 12, 16, 23, 38, 56 裡找 23：先看 index 3 的 12，23 比較大，留 index 4～7；再看 index 5 的 23，找到了，只看了 2 格。

二元搜尋需要兩個條件：**資料排好序**，而且**能直接跳到中間那一格**（陣列的 `a[mid]` 是 $O(1)$）。BST 就是把「每次跟中間比」做成一棵樹：根就是中間值，往左往右就是丟掉一半。

<div id="ex-102-q1-4"></div>

!!! example "102 Q1(4)（4%）"
    <div class="en-q" markdown="1">

    1\. **Multiple-choice questions (total 20%; each subquestion deserves 4%):**

    There may be **ZERO or MORE correct answers** in each subquestion. If there is no correct answer, please give the answer “None”.

    (4) Which statement(s) is correct for binary search on a sequence? (A) The sequence must be sorted. (B) Binary search can be implemented by an array. (C) Binary search can be implemented by a linked list. (D) The hashing technique is an implementation of binary search.

    </div>

    **這題在問什麼**　(4) 關於在一個序列上做二元搜尋的四個敘述，哪些對：(A) 序列一定要排好序；(B) 可以用陣列實作；(C) 可以用鏈結串列（linked list）實作；(D) 雜湊（hashing）是二元搜尋的一種實作。(1) 在上面，其他小題的位置見 [102 Q1(1)](#ex-102-q1-1)。

    **怎麼解**　回到二元搜尋的兩個條件：排好序、能直接拿到中間那一格。

    **詳解**

    - **(A) 對**：沒有排序，就不能用「比中間大或小」決定丟掉哪一半。
    - **(B) 對**：陣列用 index 直接拿到 `a[mid]`，每一步 $O(1)$，總共 $O(\log n)$。
    - **(C) 錯**：linked list 不能直接跳到中間，要從頭一個一個走過去。硬寫的話，每次找中點都要走過一半的長度，加起來 $\frac n2+\frac n4+\cdots\approx n$ 步，跟從頭找一遍一樣慢，失去二元搜尋的意義，所以一般認定不能用 linked list 實作。
    - **(D) 錯**：hashing 是用雜湊函數直接算出位置（平均 $O(1)$），不是每次砍一半，跟二元搜尋是不同的方法（[單元 4](#u4)）。

    答案 **A、B**。

<div class="vq" data-qid="v-102-q1-4" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1(4).** 同樣是 binary search 的敘述題，改問比較次數、能不能寫成迴圈和平均複雜度。

<div class="en-q" markdown="1">

Which statement(s) are correct for binary search on a sorted array? There may be **ZERO or MORE** correct answers.

(A) Searching an array of 100 elements needs at most 7 comparisons of the key with array elements (each comparison tells <, = or >).

(B) Binary search also works on an unsorted array if we first look at the middle element.

(C) Binary search can be written as a loop, without recursion and without an explicit stack.

(D) The average number of comparisons of binary search is $\Theta(n)$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　binary search 每比較一次，剩下的範圍至少少一半。最壞的比較次數是 $\lfloor\log_2n\rfloor+1$。

    **詳解**

    - **(A) 對**：${2^6=64\le100<128=2^7}$，${\lfloor\log_2100\rfloor+1=7}$。範圍依序最多剩 50、25、12、6、3、1，第 7 次一定有結果。
    - **(B) 錯**：沒排序就不能用「比中間大或小」決定丟掉哪一半，看中間那一個沒有幫助。
    - **(C) 對**：每一層只遞迴呼叫一次，而且直接回傳它的結果（tail recursion），改成用 low、high 兩個變數的 while 迴圈就好，不需要 stack。
    - **(D) 錯**：平均也是 $\Theta(\log n)$。

    **答案**：(A)、(C)。

</div>

### 3.3 AVL tree {#u3-3}

插入後從新節點往上找**第一個不平衡（左右高度差 > 1）的節點**，依新節點在它的哪一側決定旋轉：

| 情況 | 新節點位置 | 處理 |
|---|---|---|
| LL | 左子樹的左邊 | 對不平衡點**右旋** |
| RR | 右子樹的右邊 | 對不平衡點**左旋** |
| LR | 左子樹的右邊 | 先對左子節點左旋，再對不平衡點右旋 |
| RL | 右子樹的左邊 | 先對右子節點右旋，再對不平衡點左旋 |

<div id="ex-114-q3"></div>

!!! example "114 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. The following figure is an AVL tree.

    (a) (5%) Draw the AVL tree after a new element 1 is inserted.

    (b) (5%) Draw the AVL tree after a new element 4 is inserted (1 is not inserted).

    ```text
          8
        /   \
       3     9
      / \
     2   6
    ```

    </div>

    **這題在問什麼**　圖是一棵 AVL tree（每個節點左右子樹的高度差都不超過 1 的 BST）。(a) 插入 1 之後要變成什麼樣子；(b) 從原本的樹重新開始，改成插入 4（1 沒有插入），變成什麼樣子。兩小題都從題目的圖開始，互不影響。

    **怎麼解**　先照 BST 的規則插入，再從新節點往上找第一個不平衡（左右高度差 > 1）的節點，看新節點在它的哪一側，用上面的表決定旋轉（LL、RR、LR、RL）。

    **(a) 詳解**　1 比 8、3、2 都小，插在 2 的左邊。往上檢查：2、3 都還平衡；8 的左子樹高 3、右子樹高 1，不平衡。新節點在 8 的**左**子樹（3）的**左**邊（2 那一側），是 **LL** → 對 8 右旋：3 變成根，8 變成 3 的右子節點，3 原本的右子樹 6 改接到 8 的左邊。

    ```text
          3
        /   \
       2     8
      /     / \
     1     6   9
    ```

    **(b) 詳解**　4 比 8 小、比 3 大、比 6 小，插在 6 的左邊。8 不平衡（左高 3、右高 1）。新節點在 8 的**左**子樹（3）的**右**邊（6 那一側），是 **LR** → 先對 3 左旋：6 上來，3 變成 6 的左子節點，6 原本的左子節點 4 改接到 3 的右邊；再對 8 右旋，6 變成根：

    ```text
          6
        /   \
       3     8
      / \     \
     2   4     9
    ```

<div class="vq" data-qid="v-114-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q3.** 同樣是 AVL tree 的調整，改成刪除一個節點，而且需要雙旋轉。另外 [3.9 考古變化 3](#q-u3-exam-3) 也改自這題。

<div class="en-q" markdown="1">

The following figure is an AVL tree. Draw the AVL tree after the element 10 is deleted.

```text
        30
      /    \
    20      40
   /       /  \
  10      35   50
         /
        33
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　刪除之後，從被刪的位置往上，檢查每個祖先的左右高度差。找到第一個高度差 2 的節點，看高的那一邊的孩子往哪邊偏：同一邊用單旋轉，反方向用雙旋轉。

    **詳解**　刪掉 10 之後：

    - 20 的高度變成 1；30 的左子樹高 1、右子樹（40）高 3，差 2，**30 不平衡**。
    - 高的是右邊，看右孩子 40：它的左子樹（35、33）高 2、右子樹（50）高 1，往**左**偏。右邊的孩子往左偏，是 **RL** 情況：先對 40 右旋，再對 30 左旋。
    - 對 40 右旋：35 上來，40 變成 35 的右孩子（40 的右孩子還是 50）。
    - 對 30 左旋：35 變成根，30 變成 35 的左孩子，35 原本的左孩子 33 接到 30 的右邊。

    ```text
            35
          /    \
        30      40
       /  \       \
     20    33      50
    ```

    每個節點的左右高度差都不超過 1，inorder 是 20, 30, 33, 35, 40, 50。我用程式做同樣的刪除和旋轉，結果一樣。

    **答案**：RL 雙旋轉，結果是根 35，左 30（20、33），右 40（右孩子 50）。

</div>

<div class="viz" data-viz="avl" data-base="8,3,9,2,6" data-keys="1" data-title="114 Q3(a)：插入 1（LL）"></div>

<div class="viz" data-viz="avl" data-base="8,3,9,2,6" data-keys="4" data-title="114 Q3(b)：插入 4（LR）"></div>

<div id="ex-110-q9"></div>

!!! example "110 Q9（15%）"
    <div class="en-q" markdown="1">

    9\. (a) (5%) Please give the definition of an AVL binary search tree.

    (b) (5%) Assume that the initial AVL tree is empty. Please draw the AVL tree after the numbers 8, 9, 6, 3 and 2 are inserted into the tree sequentially.

    (c) (5%) Please draw the AVL tree after the number 5 is inserted into the above AVL obtained in (b).

    </div>

    **這題在問什麼**　(a) 寫出 AVL tree 的定義。(b) 從空樹開始依序插入 8, 9, 6, 3, 2，畫出結果。(c) 在 (b) 的樹再插入 5，畫出結果。過程中只要不平衡就要旋轉。

    **怎麼解**　每插入一個數，先照 BST 的規則放好，再從新節點往上找**第一個**左右高度差大於 1 的節點，看新節點在它的哪一邊，用上面的表決定 LL、RR、LR、RL 怎麼轉。

    **詳解**

    (a) AVL tree 是一棵二元搜尋樹，而且**每一個節點**的左子樹和右子樹高度差不超過 1，也就是 $|h_L-h_R|\le1$（空樹的高度算 0）。

    (b) 插入 8、9、6 後是 8（左 6、右 9），平衡。插入 3：放在 6 的左邊，還是平衡。插入 2：放在 3 的左邊，往上看，3 的左右高度是 1、0，6 的左右高度是 2、0，**6 不平衡**。2 在 6 的左子樹的左邊，是 **LL**，對 6 右旋，3 上來：

    ```text
        __8
       /   \
      3     9
     / \
    2   6
    ```

    (c) 插入 5：比 8 小往左到 3，比 3 大往右到 6，比 6 小，放在 6 的左邊。往上看：6 的左右高度 1、0，平衡；3 的左右高度 1、2，差 1，平衡；8 的左右高度 3、1，**8 不平衡**。5 在 8 的左子樹（3）的右邊，是 **LR**：先對 3 左旋，再對 8 右旋，6 變成根，5 接到 3 的右邊：

    ```text
        __6
       /   \
      3     8
     / \     \
    2   5     9
    ```

<div class="vq" data-qid="v-110-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q9.** 同樣是從空的 AVL tree 依序插入，改成插入遞增的數，數數看要旋轉幾次。

<div class="en-q" markdown="1">

(a) Assume that the initial AVL tree is empty. Insert the numbers 1, 2, 3, 4, 5, 6, 7 sequentially. Draw the final tree, and give the number of rotations performed.

(b) Then insert 15 and 14 into the tree obtained in (a). Which kind of rotation is needed, and what is the final tree?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每插入一個數，就從新節點往上找第一個不平衡的節點，判斷是 LL、RR、LR 還是 RL。遞增的數一直往右邊加，會一直出現 RR。

    **詳解**

    **(a)**

    - 插入 3：1 不平衡（RR），對 1 左旋 → 2（1、3）。
    - 插入 4：放在 3 的右邊，平衡。
    - 插入 5：3 不平衡（RR），對 3 左旋 → 2（1、4（3、5））。
    - 插入 6：根 2 不平衡（右子樹高 3、左子樹高 1，RR），對 2 左旋 → 4（2（1、3）、5（右孩子 6））。
    - 插入 7：5 不平衡（RR），對 5 左旋 → 4（2（1、3）、6（5、7））。

    一共 **4 次**單旋轉，最後是一棵完全平衡的樹：

    ```text
            4
          /   \
         2     6
        / \   / \
       1   3 5   7
    ```

    **(b)** 插入 15：放在 7 的右邊，平衡。插入 14：放在 15 的左邊，**7 不平衡**；右孩子 15 往左偏，是 **RL**：先對 15 右旋，再對 7 左旋，14 上來：

    ```text
            4
          /   \
         2     6
        / \   / \
       1   3 5   14
                /  \
               7    15
    ```

    我用程式依序插入，旋轉的種類、次數和最後的樹都跟上面一樣。

    **答案**：(a) 旋轉 4 次（都是 RR 的單旋轉），結果是 4（2（1、3）、6（5、7））；(b) RL 雙旋轉，14 取代 7 的位置，左 7、右 15。

</div>

<div class="viz" data-viz="avl" data-base="" data-keys="8,9,6,3,2,5" data-title="110 Q9：依序插入 8, 9, 6, 3, 2，再插入 5"></div>

#### AVL 的高度為什麼是 $O(\log n)$？

問反過來：高度 $h$ 的 AVL tree **最少**有幾個節點？設為 $N(h)$（只有根時高度 1）。要讓節點最少，根的兩棵子樹高度要差 1：一棵高 $h-1$、一棵高 $h-2$，各自也用最少的節點：

$$\begin{aligned}N(h)&=N(h-1)+N(h-2)+1\\N(1)&=1,\quad N(2)=2\end{aligned}$$

| $h$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $N(h)$ | 1 | 2 | 4 | 7 | 12 | 20 | 33 |

這跟費氏數列一樣是指數成長（$N(h)=F_{h+2}-1$），所以 $n$ 個節點的 AVL tree 高度是 $O(\log n)$，大約不超過 $1.44\lg n$。搜尋、插入、刪除都是 $O(\log n)$。

#### AVL 只管「同一個節點的兩棵子樹」（102 Q1(2)）

<div id="ex-102-q1-2"></div>

!!! example "102 Q1(2)（4%）"
    <div class="en-q" markdown="1">

    1\. **Multiple-choice questions (total 20%; each subquestion deserves 4%):**

    There may be **ZERO or MORE correct answers** in each subquestion. If there is no correct answer, please give the answer “None”.

    (2) Which statement(s) is correct for an AVL tree? (A) The absolute value of the level difference of any two leaves is at most one. (B) The absolute value of the height difference of any two subtrees on the same level is at most one. (C) A deletion needs at most two rotation operations to preserve an AVL tree to be a height-balanced tree. (D) After a new node is inserted, the tree height will not increase if rotation operations are performed.

    </div>

    **這題在問什麼**　(2) 關於 AVL tree 的四個敘述，哪些對：(A) 任兩個葉子的層數差最多 1；(B) 同一層的任兩棵子樹，高度差最多 1；(C) 刪除一個節點後，最多做兩次旋轉就能恢復平衡；(D) 插入新節點後如果有做旋轉，整棵樹的高度不會增加。其他小題的位置見 [102 Q1(1)](#ex-102-q1-1)。

    **怎麼解**　AVL 的定義只管「**同一個節點**的左、右子樹高度差 ≤ 1」，不管葉子在第幾層，也不管不同父節點底下的子樹。(A)(B) 用上面 $N(5)=12$ 那棵最瘦的 AVL tree 當反例；(C)(D) 看旋轉之後，那棵子樹的高度會不會變。

    **詳解**　下面是高度 5、節點最少（12 個）的 AVL tree，每個節點左右高度差都 ≤ 1：

    ```text
              ____8_____
             /          \
          __5__         _11
         /     \       /   \
        3       7     10    12
       / \     /     /
      2   4   6     9
     /
    1
    ```

    - **(A) 錯**：葉子 12 在第 3 層，葉子 1 在第 5 層，差 2。
    - **(B) 錯**：第 3 層以 3 為根的子樹高度 3，以 12 為根的子樹高度 1，差 2。它們不是同一個節點的左右子樹，AVL 不管。
    - **(C) 錯**：刪除後子樹可能變矮，變矮的影響會往上傳，祖先也可能跟著不平衡，最壞每一層都要轉，共 $O(\log n)$ 次。例如下面這棵刪掉 8（用 inorder successor 9 取代）：9 的左邊高 2、右邊 0，先做一次 LR 雙旋轉（2 次旋轉）；轉完這棵子樹變矮，根 14 又不平衡（左高 2、右高 4），再左旋一次，一共 3 次旋轉。

    ```text
          __14______
         /          \
      __8           _25___
     /   \         /      \
    4     9      _23      _28
     \          /        /   \
      7        17       27    34
                                \
                                 38
    ```

    刪掉 8 之後：

    ```text
            _______25___
           /            \
        __14___         _28
       /       \       /   \
      7        _23    27    34
     / \      /               \
    4   9    17                38
    ```

    - **(D) 對**：插入後如果不平衡，旋轉完那棵子樹的高度剛好回到插入前，上面祖先的高度都不變，整棵樹的高度也不會增加。只有不需要旋轉時，高度才可能加 1。這也是為什麼插入最多只要一次單旋轉或一次雙旋轉，刪除卻可能要轉很多次。

    答案 **D**。

<div class="vq" data-qid="v-102-q1-2" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1(2).** 同樣是 AVL tree 的敘述題，改問最少節點數、跟完全二元樹的關係和旋轉次數。

<div class="en-q" markdown="1">

Which statement(s) are correct for an AVL tree? There may be **ZERO or MORE** correct answers.

(A) An AVL tree of height 6 (a single node has height 1) has at least 20 nodes.

(B) Every AVL tree is a complete binary tree.

(C) After an insertion, at most one single or double rotation is needed to restore the balance of an AVL tree.

(D) Every complete binary search tree is height-balanced in the AVL sense.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　高度 $h$ 的 AVL tree 節點最少時，根的一邊高 $h-1$、另一邊高 $h-2$，兩邊也都是最少的，所以 ${N(h)=N(h-1)+N(h-2)+1}$。

    **詳解**

    - **(A) 對**：$N(1)=1$、$N(2)=2$，接著是 4、7、12、20，所以 $N(6)=20$。
    - **(B) 錯**：例如根 2、左孩子 1、右孩子 3、3 的右孩子 4。每個節點的高度差都不超過 1，是 AVL tree；但第三層只有最右邊的位置有節點，不是完全二元樹。
    - **(C) 對**：插入後找到最低的不平衡節點，做一次單旋轉或雙旋轉之後，這棵子樹的高度會恢復成插入前的高度，上面的祖先就都平衡了。刪除就不一定，可能要一路旋轉到根。
    - **(D) 對**：完全二元樹每個節點的左右子樹高度最多差 1（只有最後一層可能沒滿，而且是從左邊開始放）。我用程式檢查了 1 到 40 個節點的完全二元搜尋樹，每一棵都符合。

    **答案**：(A)、(C)、(D)。

</div>

### 3.4 Optimal BST（動態規劃） {#u3-4}

$$\begin{aligned}&c(i,j)\\&=\min_{i\le r\le j}\{c(i,r-1)+c(r+1,j)\}\\&\quad+w(i,j)\end{aligned}$$

$w(i,j)$ 是 $i..j$ 的頻率總和。這樣算出的是 $\sum(\text{頻率}\times\text{深度})$，根的深度算 1。

**這個式子怎麼來的**：$c(i,j)$ ＝ 只用第 $i$ 到第 $j$ 個鍵建 BST，$\sum(\text{頻率}\times\text{深度})$ 最小是多少。

- 選第 $r$ 個鍵當根：左子樹只能是 $i..r-1$、右子樹只能是 $r+1..j$（BST 左小右大），各自用最好的建法，成本是 $c(i,r-1)$ 和 $c(r+1,j)$。
- 子樹接到 $r$ 下面以後，**子樹裡每個節點的深度都多 1**，成本要再加一次子樹全部的頻率；根 $r$ 自己深度 1，也算一次它的頻率。合起來剛好是 $i..j$ 全部的頻率和 $w(i,j)$。
- 每個 $r$ 都試，取最小。空的區間 $c(i,i-1)=0$。

所以填表要**從短的區間填到長的**：算長度 3 的區間時，會用到長度 0、1、2 的答案。

<div id="ex-112-q3"></div>

!!! example "112 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Suppose that there are 6 data elements $A, B, C, D, E, F$ with their searching frequencies 4, 9, 1, 6, 8, 7, respectively, where $A\lt B\lt C\lt D\lt E\lt F$. Please present the optimal binary search tree built with these 6 elements such that the searching cost is minimized.

    </div>

    **這題在問什麼**　6 個資料 A～F 照字母由小到大排（$A\lt B\lt\cdots\lt F$），各自被搜尋的頻率（searching frequencies）依序是 4, 9, 1, 6, 8, 7。要你畫出 optimal binary search tree：用這 6 個資料建 BST，讓搜尋成本 $\sum(\text{頻率}\times\text{深度})$ 最小（根的深度算 1）。題目只給搜尋成功的頻率，沒有搜尋失敗的機率，用上面的遞迴式就可以。

    **怎麼解**　不能只把頻率最高的放在根（這種貪心法不一定最好），要用上面的動態規劃：從長度 1 的區間開始，算出每個區間的最小成本 $c(i,j)$ 和它的根，一路填到 A～F。

    **詳解**　頻率 A 4、B 9、C 1、D 6、E 8、F 7。每一格寫「最小成本（根）」：

    | 長度 | 各區間的 $c$（根） |
    |---|---|
    | 1 | A 4（A）、B 9（B）、C 1（C）、D 6（D）、E 8（E）、F 7（F） |
    | 2 | AB 17（B）、BC 11（B）、CD 8（D）、DE 20（E）、EF 22（E） |
    | 3 | AC 19（B）、BD 24（B）、CE 23（E）、DF 34（E） |
    | 4 | AD 32（B）、BE 43（D）、CF 37（E） |
    | 5 | AE 55（B）、BF 62（E） |
    | 6 | AF **74**（E） |

    **算一格給你看**：CD（頻率 1、6，$w=7$）。根是 C：$0+c(D)=6$，加 7 得 13；根是 D：$c(C)+0=1$，加 7 得 8。取小的，$c(C,D)=8$、根 D。

    **最後一格** AF（$w=35$），六種根都試：

    | 根 | 左子樹 ＋ 右子樹 | ＋35 |
    |---|---|---|
    | A | 0 ＋ $c(B..F)$ 62 | 97 |
    | B | $c(A)$ 4 ＋ $c(C..F)$ 37 | 76 |
    | C | $c(A..B)$ 17 ＋ $c(D..F)$ 34 | 86 |
    | D | $c(A..C)$ 19 ＋ $c(E..F)$ 22 | 76 |
    | E | $c(A..D)$ 32 ＋ $c(F)$ 7 | **74** |
    | F | $c(A..E)$ 55 ＋ 0 | 90 |

    最小總成本 **74**，根是 **E**。再查表往下拆：E 的左邊是 A～D，AD 的根是 B（左 A、右 CD）；CD 的根是 D（左 C）；E 的右邊只有 F。

    ```text
          E
        /   \
       B     F
      / \
     A   D
        /
       C
    ```

    深度 E 1、B 2、F 2、A 3、D 3、C 4，成本 $8\times1+9\times2+7\times2+4\times3+6\times3+1\times4=74$。

    考試時 DP 表很大，至少要寫出遞迴式、填表順序和最後的樹，就能拿到大部分分數。

<div class="vq" data-qid="v-112-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q3.** 同樣是 optimal BST，換成 4 個元素，再跟「最常用的放在根」的貪心法比較。另外 [3.9 考古變化 4](#q-u3-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Suppose that there are 4 data elements $A, B, C, D$ with their searching frequencies 8, 1, 7, 5, respectively, where $A\lt B\lt C\lt D$.

(a) Present the optimal binary search tree such that the searching cost (the sum of frequency × depth, where the root has depth 1) is minimized. What is the minimum cost?

(b) A greedy method puts the most frequent element at the root and repeats this on each side. What cost does the greedy tree have?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣用動態規劃：$c(i,j)$ 是元素 $i..j$ 的最小成本，$w(i,j)$ 是這些元素的頻率和。

    $$c(i,j)=\min_{i\le r\le j}\big[c(i,r-1)+c(r+1,j)\big]+w(i,j)$$

    整棵子樹放到根下面，每個元素的深度都加 1，所以要加上 $w(i,j)$。

    **詳解**

    **(a)** 每一格寫「最小成本（根）」：

    | 長度 | 各區間 |
    |---|---|
    | 1 | A 8（A）、B 1（B）、C 7（C）、D 5（D） |
    | 2 | AB 10（A）、BC 9（C）、CD 17（C） |
    | 3 | ABC 25（A）、BCD 19（C） |
    | 4 | ABCD 36（C） |

    以 ABCD 為例（$w=21$）：根 A 是 ${0+19+21=40}$，根 B 是 ${8+17+21=46}$，根 C 是 ${10+5+21=36}$，根 D 是 ${25+0+21=46}$，選 C。左邊 AB 的根是 A，B 在 A 的右邊。

    ```text
          C
         / \
        A   D
         \
          B
    ```

    成本 ＝ ${7\cdot1+8\cdot2+5\cdot2+1\cdot3=36}$。

    **(b)** 貪心法：最常用的 A（8）當根；剩下的 B、C、D 都在右邊，其中 C（7）最常用，當 A 的右孩子，B、D 分別是 C 的左右孩子。成本 ＝ ${8\cdot1+7\cdot2+1\cdot3+5\cdot3=40}$，比最佳的 36 差。把最常用的放在根，會讓其他元素全擠在一邊，整棵樹變深。

    我用程式跑同樣的動態規劃，表格和最佳樹都一樣。

    **答案**：(a) 根 C，左 A（A 的右孩子 B），右 D，最小成本 36；(b) 貪心法的成本是 40。

</div>

### 3.5 運算式樹：前序、中序、後序式 {#u3-expr}

100、102、103、104、106、107 年都考過（六年），題型只有三種：由運算式樹寫出三種式子、中序式轉前序／後序、用 stack 算出後序式（或前序式）的值。

#### 運算式就是一棵樹

運算子（＋ − × ÷）是內部節點，運算元（數字、變數）是葉子。$(A+B)\times C$ 的樹：根是 ×，左子樹是 A＋B，右子樹是 C。

對這棵樹做 [3.0](#u3-0) 的三種走訪，就得到三種寫法：

| 走訪 | 結果 | 名稱 |
|---|---|---|
| preorder（根、左、右） | × ＋ A B C | 前序式（prefix，又叫波蘭式） |
| inorder（左、根、右） | A ＋ B × C，要加括號才對：(A ＋ B) × C | 中序式（infix），平常的寫法 |
| postorder（左、右、根） | A B ＋ C × | 後序式（postfix，又叫逆波蘭式） |

**前序式和後序式不需要括號**：運算子放在哪裡，就決定了它算哪兩個東西。中序式一定要括號：A ＋ B × C 會被當成 A ＋ (B × C)。

#### 用 stack 算後序式

**由左往右讀**：遇到數字就 push；遇到運算子就 pop 兩個，**先 pop 出來的是右邊的運算元**，算完再 push 回去。讀完時 stack 裡剩下的那一個就是答案。

小例子 `2 3 4 × +`：push 2、3、4；讀到 ×，pop 出 4、3，算 3 × 4 ＝ 12，push；讀到 ＋，pop 出 12、2，算 2 ＋ 12 ＝ 14。

**前序式反過來**：由**右往左**讀，規則一樣，但**先 pop 出來的是左邊的運算元**。

減法和除法要特別注意左右：後序式 `8 5 −` 是 8 − 5 ＝ 3，不是 5 − 8。

#### 中序式轉前序、後序：加括號法最快

1. 照優先順序（先乘除、後加減；**同優先順序由左往右**）把每一個運算都加上括號。
2. 後序式：把每個運算子搬到**它那組括號的右括號位置**；前序式：搬到**左括號位置**。
3. 拿掉所有括號。

例：A − B ＋ C，同優先順序由左往右算，是 (A − B) ＋ C，所以後序式是 **A B − C ＋**，不是 A B C ＋ −。

另一種方法是先畫運算式樹再走訪。電腦的做法是用一個**運算子 stack**：運算元直接輸出；讀到運算子時，先把 stack 頂端優先順序**大於或等於**它的運算子 pop 出來輸出，再 push 它；左括號直接 push，右括號就一直 pop 到左括號為止。下面的動畫可以切換成「中序式轉後序式」看這個過程。

<div id="ex-100-q7"></div>

!!! example "100 Q7（15%）"
    <div class="en-q" markdown="1">

    [Tree 15%]

    7\. Use the expression tree

    ```text
                 [/]
              /       \
           [-]         [+]
          /   \       /   \
       [/]     [*]  [B]   [F]
       / \     / \
     [A] [C] [D] [E]
    ```

    (a). find postfix expressions. (5%)

    (b). find infix expressions. (5%)

    (c). find prefix expressions. (5%)

    </div>

    **這題在問什麼**　給一棵運算式樹（expression tree），寫出它的 (a) 後序式（postfix）、(b) 中序式（infix）、(c) 前序式（prefix）。方括號裡的是節點：`/` 是除法、`*` 是乘法、`-` 是減法（原圖沒有方括號，這裡加上去，免得和樹枝的斜線混在一起）。

    **怎麼解**　對樹做 postorder（左、右、根）、inorder（左、根、右）、preorder（根、左、右）走訪。中序式要加括號：子樹的運算子優先順序比父節點低，就要括起來。

    **詳解**　樹的根是 `/`；左子樹是 `-`，它的左邊是 `A / C`、右邊是 `D * E`；右子樹是 `B + F`。下面的動畫就是這棵樹，可以切換三種走訪對照。

    - **(a) 後序式**：`A C / D E * - B F + /`
    - **(b) 中序式**：`((A / C) - (D * E)) / (B + F)`，括號可以省成 `(A / C - D * E) / (B + F)`
    - **(c) 前序式**：`/ - / A C * D E + B F`

    **中序式的括號怎麼決定**：根是 `/`，左子樹的 `-` 比 `/` 低，所以 `A / C - D * E` 整段要括起來；右子樹的 `+` 也比 `/` 低，也要括。

<div class="vq" data-qid="v-100-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q7.** 同樣是運算式樹的三種寫法，改成先從後序式把樹建出來。另外 [3.9 考古變化 5](#q-u3-exam-5) 也改自這題。

<div class="en-q" markdown="1">

The postfix expression of an expression tree is A B C * + D E - F / -.

(a) Draw the expression tree.

(b) Find the prefix expression.

(c) Find the infix expression, using as few parentheses as possible.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　由左往右讀後序式：遇到運算元就做一個節點放進 stack；遇到運算子就拿出兩個節點，先拿出的當右孩子、後拿出的當左孩子，接成一棵小樹再放回去。

    **詳解**

    **(a)** B C * 接成 `*`(B, C)；A 和它接成 `+`；D E 接成 `-`；再和 F 接成 `/`；最後兩棵接成根 `-`：

    ```text
              -
           /     \
          +       /
         / \     / \
        A   *   -   F
           / \ / \
          B  C D  E
    ```

    **(b)** 前序（根左右）：`- + A * B C / - D E F`。

    **(c)** 中序要看優先順序加括號：A + B * C 的乘法本來就先算，不用括號；右邊的 D − E 要先算，必須加括號：`A + B * C - (D - E) / F`。

    我用程式從後序式建樹，再輸出前序和中序，答案一樣。

    **答案**：(b) - + A * B C / - D E F；(c) A + B * C - (D - E) / F。

</div>

<div class="viz" data-viz="traverse" data-tree="/,−,+,/,*,B,F,A,C,D,E" data-order="post" data-title="100 Q7 的運算式樹：切換 preorder、inorder、postorder"></div>

<div id="ex-106-q10"></div>

!!! example "106 Q10（10%）"
    <div class="en-q" markdown="1">

    10\. (10%) Transform the following expression to prefix and postfix.

    $$(A+B)*(C+D-E)*F$$

    </div>

    **這題在問什麼**　把平常寫法（中序式）的 $(A+B)*(C+D-E)*F$ 轉成前序式（prefix）和後序式（postfix），式子裡的 $*$ 是乘法。

    **怎麼解**　用上面的加括號法：照優先順序、同優先順序由左往右，把每個運算都加上括號；再把運算子搬到它那組括號的左括號（前序）或右括號（後序）位置，拿掉括號。

    **詳解**　C ＋ D − E 同優先順序由左往右，是 (C ＋ D) − E；兩個乘法也由左往右，先算左邊那個。全部加上括號：

    $$((A+B)*((C+D)-E))*F$$

    - **前序式**：`* * + A B - + C D E F`
    - **後序式**：`A B + C D + E - * F *`

    兩種寫法裡運算元的順序都跟原式一樣（A B C D E F），變的只有運算子的位置。

<div class="vq" data-qid="v-106-q10" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q10.** 同樣是中序式轉前序和後序，改成有右結合的次方運算。另外 [3.9 考古變化 5](#q-u3-exam-5) 也改自這題。

<div class="en-q" markdown="1">

Transform the following expression to prefix and postfix, where ^ denotes exponentiation, which has the highest precedence and is **right-associative**:

```text
A - B - C ^ D ^ E * F
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先照優先順序和結合方向加上全部的括號：^ 最先算，而且由右往左結合，所以 C ^ D ^ E 是 C ^ (D ^ E)；兩個減號由左往右結合。

    **詳解**　全部加上括號：

    ```text
    ((A - B) - ((C ^ (D ^ E)) * F))
    ```

    - **後序式**：`A B - C D E ^ ^ F * -`
    - **前序式**：`- - A B * ^ C ^ D E F`

    右結合的影響在 `C D E ^ ^`：先算 D ^ E，再算 C 的那個次方；如果誤當成左結合，會寫成 `C D ^ E ^`，是 (C ^ D) ^ E，值完全不同。兩個減號是左結合，所以 A − B 先算，後序式是 `A B -` 在前面。

    我用程式（運算子 stack，^ 用右結合的規則）轉一次，結果一樣。

    **答案**：後序式 A B - C D E ^ ^ F * -；前序式 - - A B * ^ C ^ D E F。

</div>

<div class="viz" data-viz="expr" data-expr="(A+B)*(C+D-E)*F" data-mode="in2post" data-title="106 Q10：用運算子 stack 把中序式轉成後序式"></div>

<div id="ex-103-q7-2"></div>

!!! example "103 Q7(2)（4%）"
    <div class="en-q" markdown="1">

    7\. **Tree Search & Expression Tree (10%):**

    <div class="dim" markdown="1">

    (1) (6%) Suppose that each internal node of a tree has at most three children. Given the BFS sequence “iceodlmfhjbgna” and the DFS sequence “icdbglemnofhaj” of the tree, please draw that tree.

    </div>

    (2) (4%) Given a postfix expression “8 3 2 + - 4 9 3 / + \* 3 \* 7 +”, please translate it into an infix expression and give the calculation result.

    </div>

    **這題在問什麼**　(2) 給一個後序式（postfix expression），轉成中序式（infix expression），並算出結果（calculation result）。`/` 是除法、`*` 是乘法。(1) 由 BFS、DFS 畫回樹，在 [5.2](#ex-103-q7-1)。

    **怎麼解**　由左往右讀，用 stack：數字 push；運算子 pop 兩個，**先 pop 出來的是右運算元**，算完 push 回去。每次 push 回去時順便記下「它是由哪兩個東西組成的」並加上括號，讀完就同時得到中序式和結果。

    **詳解**

    | 讀到 | 動作 | stack（右邊是 top） |
    |---|---|---|
    | 8 3 2 | push | 8 3 2 |
    | ＋ | 3 ＋ 2 ＝ 5 | 8 5 |
    | − | 8 − 5 ＝ 3 | 3 |
    | 4 9 3 | push | 3 4 9 3 |
    | ÷ | 9 ÷ 3 ＝ 3 | 3 4 3 |
    | ＋ | 4 ＋ 3 ＝ 7 | 3 7 |
    | × | 3 × 7 ＝ 21 | 21 |
    | 3 | push | 21 3 |
    | × | 21 × 3 ＝ 63 | 63 |
    | 7 | push | 63 7 |
    | ＋ | 63 ＋ 7 ＝ 70 | 70 |

    - **中序式**：`(8 - (3 + 2)) * (4 + 9 / 3) * 3 + 7`
    - **結果**：**70**

<div class="vq" data-qid="v-103-q7-2" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q7(2).** 同樣是後序式轉中序再算值，多問 stack 最多同時放幾個數。另外 [3.9 考古變化 6](#q-u3-exam-6) 也改自這題。

<div class="en-q" markdown="1">

Given a postfix expression “4 8 2 / 3 \* + 6 5 2 - / -”, please translate it into an infix expression and give the calculation result. What is the largest number of operands on the stack at any time during the evaluation?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　由左往右，運算元 push；運算子 pop 兩個（先 pop 的是右邊的運算元），算完 push 回去。同時記下 stack 裡最多有幾個數。

    **詳解**

    | 讀到 | 動作 | stack（右邊是 top） |
    |---|---|---|
    | 4 8 2 | push | 4 8 2 |
    | / | 8 / 2 ＝ 4 | 4 4 |
    | 3 | push | 4 4 3 |
    | * | 4 * 3 ＝ 12 | 4 12 |
    | + | 4 + 12 ＝ 16 | 16 |
    | 6 5 2 | push | 16 6 5 2 |
    | - | 5 − 2 ＝ 3 | 16 6 3 |
    | / | 6 / 3 ＝ 2 | 16 2 |
    | - | 16 − 2 ＝ 14 | 14 |

    中序式：`4 + 8 / 2 * 3 - 6 / (5 - 2)`，結果是 **14**。stack 最多同時有 **4** 個數（讀完 6 5 2 的時候）。

    **答案**：4 + 8 / 2 * 3 - 6 / (5 - 2) ＝ 14；stack 最多 4 個。

</div>

<div class="viz" data-viz="expr" data-expr="8 3 2 + - 4 9 3 / + * 3 * 7 +" data-mode="post" data-title="103 Q7(2)：用 stack 算後序式"></div>

<div id="ex-107-q5-2"></div>

!!! example "107 Q5(2)（3%）"
    <div class="en-q" markdown="1">

    5\. **[Basic Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Consider a binary tree. Suppose that its DFS result is “c, b, e, f, d, h, i, g, k, a, j” while BFS result is “c, b, g, e, d, k, j, f, h, i, a”. Please draw the tree. (3%)

    </div>

    (2) Given the postfix of an equation “2 4 + 6 × 9 8 − 3 5 + × −”, please compute its result. List your calculation. (3%)

    <div class="dim" markdown="1">

    (3) What is a binary search tree? Explain its property. (2%)

    (4) Except that every node is either red or black, how can you make a binary search tree become a red-black tree? (4%)

    (5) Show that the worst-case complexity of quicksort is $O(n^2)$. (3%)

    </div>

    </div>

    **這題在問什麼**　107 Q5 是五小題基本資料結構，這裡是 (2)：給一個式子（equation）的後序式（postfix），算出結果，而且要列出計算過程（List your calculation）。(1) 在 [5.2](#ex-107-q5-1)，(3) 是 [3.0](#u3-0) 的 BST 定義，(4) 在 [7.1](#u7-1)，(5) 在 [2.5](#ex-107-q5-5)。

    **怎麼解**　由左往右讀，用 stack：數字 push；運算子 pop 兩個，**先 pop 出來的是右運算元**，算完 push 回去。

    **詳解**

    - 2 4 ＋ → 6；6 6 × → 36
    - 9 8 − → 1（9 − 8，不是 8 − 9）
    - 3 5 ＋ → 8；1 8 × → 8
    - 36 8 − → 28

    結果是 **28**。對應的中序式是 $(2+4)\times6-(9-8)\times(3+5)=36-8=28$。

<div class="vq" data-qid="v-107-q5-2" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q5(2).** 同樣是算後序式的值，再把它轉成前序式。另外 [3.9 考古變化 6](#q-u3-exam-6) 也改自這題。

<div class="en-q" markdown="1">

Given the postfix of an equation “7 2 3 × − 4 1 + 6 × +”, please compute its result and list your calculation. Then convert it into prefix. Which operator is applied last?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　用 stack 由左往右算。轉前序式時，先建運算式樹（最後算的運算子是根），再照「根左右」寫出來。

    **詳解**

    - 2 3 × → 6；7 6 − → 1（7 − 6，不是 6 − 7）
    - 4 1 ＋ → 5；5 6 × → 30
    - 1 30 ＋ → 31

    結果是 **31**，中序式是 ${7-2\times3+(4+1)\times6}$。

    最後做的是最右邊的 ＋，它是運算式樹的根；左子樹是 7 − 2 × 3，右子樹是 (4 ＋ 1) × 6。前序式：`+ − 7 × 2 3 × + 4 1 6`。

    我用程式算值、建樹、輸出前序，結果一樣。

    **答案**：31；前序式 + − 7 × 2 3 × + 4 1 6；最後做的是最右邊的 ＋。

</div>

<div id="ex-104-q2-2"></div>

!!! example "104 Q2(2)（2%）"
    <div class="en-q" markdown="1">

    2\. **[Basic Data Structures: 10%]**

    <div class="dim" markdown="1">

    (1) From the viewpoint of an operating system, please give practical applications of using a stack, queue, and linked list. (3%)

    </div>

    (2) Given a prefix expression “+ + (2) × (3) (4) × + × (5) (6) (7) (8)”, please convert it to the infix expression and calculate the result. (2%)

    <div class="dim" markdown="1">

    (3) What is the assumption of simple uniform hashing? Under this assumption, given a hash table with $m$ slots that stores $n$ elements, what is the expected time taken by an unsuccessful search when the hash collisions are resolved by chaining? (3%)

    (4) Please explain the property of a binary search tree. (2%)

    </div>

    </div>

    **這題在問什麼**　(2) 給一個前序式（prefix expression），轉成中序式（infix expression）並算出結果。括號裡的是運算元，寫成 (2) 只是為了跟運算子分清楚，不是加括號的意思。

    其他小題：(1) 問作業系統裡用到 stack、queue、linked list 的例子，例如 stack 存函式呼叫的參數和區域變數（每個 thread 一個）、queue 是排程用的 ready queue 和等 I/O 的 device queue、linked list 把 PCB 串起來，或記錄還沒用到的記憶體區塊、磁碟區塊；(3) 在 [4.2](#ex-104-q2-3)；(4) 是 [3.0](#u3-0) 的 BST 性質。

    **怎麼解**　前序式**由右往左**讀，用 stack：數字 push；運算子 pop 兩個，**先 pop 出來的是左運算元**（跟後序式相反）。也可以由左往右切：每個運算子後面接著它的兩個運算元。

    **詳解**　由右往左：8、7、6、5 push；× → 5 × 6 ＝ 30；＋ → 30 ＋ 7 ＝ 37；× → 37 × 8 ＝ 296；4、3 push；× → 3 × 4 ＝ 12；2 push；＋ → 2 ＋ 12 ＝ 14；＋ → 14 ＋ 296 ＝ 310。

    由左往右切也可以：最前面的 ＋ 有兩個運算元，第一個是「＋ 2 × 3 4」＝ 2 ＋ 3 × 4，第二個是「× ＋ × 5 6 7 8」＝ (5 × 6 ＋ 7) × 8。

    中序式是 $(2+3\times4)+(5\times6+7)\times8$，結果 **310**。

<div class="vq" data-qid="v-104-q2-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q2(2).** 同樣是前序式轉中序再算值，換一個有減法、除法的式子，注意運算元的順序。另外 [3.9 考古變化 7](#q-u3-exam-7) 也改自這題。

<div class="en-q" markdown="1">

Given a prefix expression “− ÷ × (6) + (1) (3) (4) − (9) × (2) (3)”, please convert it to the infix expression and calculate the result.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　前序式由右往左掃：運算元 push；運算子 pop 兩個，**先 pop 的是左邊的運算元**，算完 push 回去。也可以由左往右切：每個運算子後面接著它的兩個運算元。

    **詳解**　由右往左：

    - 3、2 push；× → 2 × 3 ＝ 6；9 push；− → 9 − 6 ＝ 3。
    - 4、3、1 push；＋ → 1 ＋ 3 ＝ 4；6 push；× → 6 × 4 ＝ 24。
    - ÷ → 24 ÷ 4 ＝ 6（先 pop 的 24 在左邊）。
    - − → 6 − 3 ＝ 3。

    中序式：

    $$6\times(1+3)\div4-(9-2\times3)$$

    結果是 **3**。減法和除法要注意左右：最前面的 − 的兩個運算元是「÷ × 6 ＋ 1 3 4」和「− 9 × 2 3」，前一個在左邊。

    我用程式算過，結果一樣。

    **答案**：6 × (1 + 3) ÷ 4 − (9 − 2 × 3) ＝ 3。

</div>

<div class="viz" data-viz="expr" data-expr="+ + 2 × 3 4 × + × 5 6 7 8" data-mode="pre" data-title="104 Q2(2)：前序式由右往左讀"></div>

<div id="ex-102-q1-5"></div>

!!! example "102 Q1(5)（4%）"
    <div class="en-q" markdown="1">

    1\. **Multiple-choice questions (total 20%; each subquestion deserves 4%):**

    There may be **ZERO or MORE correct answers** in each subquestion. If there is no correct answer, please give the answer “None”.

    (5) Which statement(s) is correct for arithmetic expressions? (A) There is no parenthesis in a postfix expression. (B) The first symbol in a prefix expression must be an operator. (C) The first symbol in a postfix expression must be an operator. (D) The amount of operands in a prefix is more than that of operators.

    </div>

    **這題在問什麼**　102 Q1 是 5 小題選擇題，每小題 4%，正確答案**可能沒有、也可能好幾個**，都不對要寫 None。(1)～(4) 問 BST（[3.2](#ex-102-q1-1)）、AVL tree（[3.3](#ex-102-q1-2)）、stack（[6.1](#ex-102-q1-3)）、binary search（[3.2](#ex-102-q1-4)），各自獨立。(5) 問關於運算式（arithmetic expressions）的四個敘述哪些對：(A) 後序式（postfix）沒有括號；(B) 前序式（prefix）的第一個符號一定是運算子（operator）；(C) 後序式的第一個符號一定是運算子；(D) 前序式裡運算元（operand）的個數比運算子多。

    **怎麼解**　每個敘述都想成「運算式樹的走訪」：前序式的第一個是根、後序式的最後一個是根；根是最後算的運算子，葉子是運算元。

    **詳解**

    - **(A) 對**。後序式的運算子出現時，它的兩個運算元已經在前面，運算順序被位置固定住了，不需要括號。
    - **(B) 對**。前序式的第一個符號是樹根，根是最後算的運算子。只有一個運算元、沒有運算子的式子是例外，作答時可以註明。
    - **(C) 錯**。後序式的第一個符號一定是運算元：運算子前面要先有兩個東西給它算。
    - **(D) 對**。都是二元運算子時，運算子是內部節點、運算元是葉子，葉子剛好比內部節點多 1 個，所以運算元比運算子多 1 個。

    答案 **A、B、D**。

<div class="vq" data-qid="v-102-q1-5" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1(5).** 同樣是運算式的敘述題，換四句敘述。另外 [3.9 考古變化 8](#q-u3-exam-8) 也改自這題。

<div class="en-q" markdown="1">

Which statement(s) are correct for arithmetic expressions that use only binary operators? There may be **ZERO or MORE** correct answers.

(A) In a postfix expression, the number of operands is always one more than the number of operators.

(B) When a postfix expression is evaluated with a stack, the stack never holds more than two operands at the same time.

(C) The last symbol of a prefix expression must be an operand.

(D) An infix expression with $n$ operators always needs $n-1$ pairs of parentheses.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　想成運算式樹：運算元是葉子，二元運算子是有兩個孩子的內部節點。前序式最後一個符號，是前序走訪最後經過的節點。

    **詳解**

    - **(A) 對**：每個二元運算子把兩個數變成一個，數量少 1。算完只剩 1 個，所以運算元比運算子多 1。（等於「滿二元樹的葉子比內部節點多 1」。）
    - **(B) 錯**：例如 `1 2 3 4 + + +`，讀完 4 時 stack 裡有 4 個數。
    - **(C) 對**：前序是根、左、右，最後經過的是最右邊那一片葉子，一定是運算元。
    - **(D) 錯**：例如 A + B * C 有 2 個運算子，一對括號都不用。

    我用程式算了幾個後序式的運算元和運算子個數，也實際跑了 (B) 的例子。

    **答案**：(A)、(C)。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 後序式 `5 1 2 + 4 × + 3 −` 的值是多少？

1. 18
2. 12
3. 14
4. 9

??? quiz "看解析"
    **C. 14**。1 2 ＋ → 3；3 4 × → 12；5 12 ＋ → 17；17 3 − → 14。對應的中序式是 $5+(1+2)\times4-3$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 中序式 A − B ＋ C 的後序式是？

1. A B − C ＋
2. A B C ＋ −
3. − A ＋ B C
4. A B C − ＋

??? quiz "看解析"
    **A**。− 和 ＋ 優先順序一樣，由左往右算：(A − B) ＋ C。先算的 A − B 寫成 A B −，再跟 C 相加，A B − C ＋。B 是 A − (B ＋ C) 的後序式，意思不一樣。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 用 stack 算**後序式**時，遇到運算子 pop 出兩個數，先 pop 出來的那個是？

1. 左運算元
2. 右運算元
3. 看是哪一種運算子
4. 左右都可以

??? quiz "看解析"
    **B**。右運算元比較晚 push，所以在比較上面，先被 pop。`8 5 −` 是 8 − 5。前序式由右往左讀時剛好相反，先 pop 出來的是左運算元。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** A × (B ＋ C) − D 的前序式是？

1. × A − ＋ B C D
2. − × A B ＋ C D
3. ＋ × A B C − D
4. − × A ＋ B C D

??? quiz "看解析"
    **D**。全部加括號：$((A\times(B+C))-D)$。最後算的是 −，放最前面；它的左邊是 A × (B ＋ C)，前序式 × A ＋ B C；右邊是 D。合起來 − × A ＋ B C D。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-5.** 對運算式樹做哪一種走訪，會得到後序式？

1. postorder
2. preorder
3. inorder
4. level order

??? quiz "看解析"
    **A**。postorder 是左、右、根：先把兩個運算元寫完，最後才寫運算子，就是後序式。preorder 得到前序式，inorder 得到（沒有括號的）中序式。

</div>

**W-1.** 用自己的話說明：為什麼前序式和後序式不需要括號，中序式卻需要？

??? quiz "看參考答案"
    中序式的運算子夾在兩個運算元中間，A ＋ B × C 可以讀成 (A ＋ B) × C 或 A ＋ (B × C)，只好靠括號和優先順序決定。後序式的運算子出現時，它要用的兩個運算元已經算好、放在 stack 最上面，算的順序被寫法固定住了，沒有別的讀法；前序式同理。

    **自我檢查**：有沒有提到「運算子出現的位置就決定了它算哪兩個東西」？

### 3.6 Huffman 編碼 {#u3-huff}

101、102 年各考一題 10%：給每個符號出現的次數，畫出 Huffman 樹、寫出編碼。

#### 觀念：常用的字給短的編碼

- **固定長度**：6 個符號要 3 位元（$2^2=4<6\le8=2^3$），每個字都用 3 位元。
- **變動長度**：常出現的字用短編碼、少見的用長編碼，總長度就變短。摩斯電碼就是這樣：最常用的 E 只有一點。

**問題**：編碼長短不一，怎麼知道一個字在哪裡結束？答案是用**前綴碼（prefix code）**：沒有任何一個編碼是另一個編碼的開頭。例如 A＝0、B＝10、C＝11，「01011」只有一種切法：0｜10｜11 → A B C。

**把編碼畫成二元樹**：往左寫 0、往右寫 1，每個符號都放在**葉子**上。走到葉子就停，所以一定是前綴碼。編碼長度 ＝ 葉子的深度。

#### Huffman 演算法：每次合併最小的兩個

1. 每個符號自己是一棵只有一個點的樹，權重是出現次數（頻率）。
2. 拿出頻率**最小的兩棵**，合併成一棵新樹，新的根 ＝ 兩個頻率相加。
3. 重複第 2 步，直到只剩一棵。

用 min-heap（priority queue）挑最小的兩個，n 個符號要 $O(n\log n)$。

**為什麼先合併最小的**：合併一次，等於這兩棵樹底下所有符號的編碼都**多一位**，多出來的總位元數就是新根的頻率。先合併最小的兩個，每次多付的代價最小。

**驗算捷徑**：總位元數 ＝ Σ（頻率 × 編碼長度）＝ **每次合併產生的新頻率全部加起來**。

#### 考試要注意的規則

- 頻率相同時挑哪一個、誰放左邊，會改變**樹的樣子和個別編碼**，但**不會改變總位元數**。
- 題目有給規則就照規則（102 Q4）；沒給就寫出自己的規則，例如「頻率小的放左邊，相同時字母小的放左邊」。

<div id="ex-101-q8"></div>

!!! example "101 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. (10%) Suppose that a 12000-character article is composed of only alphabets I, J, K, L, M, and N, which appear 5400, 1560, 1440, 1920, 1080, and 600 times, respectively. Please draw the Huffman coding trees for fixed-length codeword and variable-length codeword.

    </div>

    **這題在問什麼**　一篇 12000 個字元的文章只用到 I、J、K、L、M、N 六個字母，依序出現 5400、1560、1440、1920、1080、600 次。要你畫兩棵編碼樹：固定長度編碼（fixed-length codeword，每個字母的編碼一樣長）和變動長度編碼（variable-length codeword，就是 Huffman 編碼）。

    **怎麼解**　固定長度：6 個符號要 $\lceil\lg6\rceil=3$ 位元，畫三層的二元樹。變動長度：用 Huffman 演算法，每次合併頻率最小的兩棵。題目沒規定平手時挑誰、左右怎麼擺，自己訂一個規則寫在答案上，這裡用「頻率小的放左邊」。

    **詳解**

    **固定長度（36000 位元）**：往左是 0、往右是 1，前 6 片葉子放 I～N，110、111 沒用到：

    ```text
                  o
            _____/ \_____
           o             o
         /   \          /
       o       o       o
      / \     / \     / \
     I   J   K   L   M   N
    ```

    I＝000、J＝001、K＝010、L＝011、M＝100、N＝101，共 $12000\times3=36000$ 位元。

    **變動長度（Huffman，26880 位元）**：

    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | N 600、M 1080 | 1680 |
    | 2 | K 1440、J 1560 | 3000 |
    | 3 | (NM) 1680、L 1920 | 3600 |
    | 4 | (KJ) 3000、(NML) 3600 | 6600 |
    | 5 | I 5400、6600 | 12000 |

    ```text
                 (12000)
                /       \
          I 5400         (6600)
                        /      \
                  (3000)        (3600)
                  /    \        /     \
              K 1440 J 1560 (1680)   L 1920
                            /    \
                         N 600  M 1080
    ```

    - **編碼**：I＝0、K＝100、J＝101、N＝1100、M＝1101、L＝111。
    - **總位元數**：$5400\times1+(1440+1560+1920)\times3+(600+1080)\times4=26880$，也等於每次合併產生的新頻率加起來：$1680+3000+3600+6600+12000=26880$。
    - **比固定長度少約 25%**：$\frac{36000-26880}{36000}\approx25\%$。

    這組數字剛好是 CLRS 課本範例（a 45、b 13、c 12、d 16、e 9、f 5）的 120 倍。

<div class="vq" data-qid="v-101-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q8.** 同樣是 Huffman 編碼，改成寫出每個字元的碼、算平均長度，再解碼一串位元。另外 [3.9 考古變化 9](#q-u3-exam-9) 也改自這題。

<div class="en-q" markdown="1">

A file contains only the characters P, Q, R, S and T, which appear 40, 25, 15, 12 and 8 times, respectively.

(a) Build a Huffman tree. When two nodes are merged, put the one with the smaller weight on the left, and label left edges 0 and right edges 1. Give the codeword of each character.

(b) What is the average number of bits per character? How many bits per character does a fixed-length code need?

(c) Decode the bit string 0101101111.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每次拿權重最小的兩個合併，新節點的權重是兩個的和，直到剩一個。從根走到每片葉子，左 0 右 1，就是那個字元的碼。Huffman 碼是 prefix code，解碼時由左往右讀，一湊成某個碼就輸出。

    **詳解**

    **(a)** 合併的順序：

    1. T 8 ＋ S 12 → 20（T 在左）
    2. R 15 ＋ 20 → 35（R 在左）
    3. Q 25 ＋ 35 → 60（Q 在左）
    4. P 40 ＋ 60 → 100（P 在左）

    ```text
          100
         /   \
        P     60
             /  \
            Q    35
                /  \
               R    20
                   /  \
                  T    S
    ```

    碼：P ＝ 0、Q ＝ 10、R ＝ 110、T ＝ 1110、S ＝ 1111。

    **(b)** 總位元數 ${40\cdot1+25\cdot2+15\cdot3+8\cdot4+12\cdot4=215}$，平均每個字元 ${215\div100=2.15}$ 位元。5 個字元的固定長度碼要 $\lceil\log_25\rceil=3$ 位元。

    **(c)** 0 → P；10 → Q；110 → R；1111 → S，解出 **PQRS**。

    我用程式建 Huffman 樹、編碼再解碼，結果一樣。

    **答案**：(a) P 0、Q 10、R 110、T 1110、S 1111；(b) 平均 2.15 位元，固定長度要 3 位元；(c) PQRS。

</div>

<div class="viz" data-viz="huffman" data-freq="I 5400, J 1560, K 1440, L 1920, M 1080, N 600" data-left="freq" data-title="101 Q8：一步一步合併"></div>

<div id="ex-102-q4"></div>

!!! example "102 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. **Huffman tree (total 10%):**

    Huffman algorithm is a variable-length encoding method, in which a Huffman tree is constructed. Suppose seven symbols A, B, C, D, E, F, G with frequencies 8, 15, 1, 6, 15, 3, 7, respectively, are given. You have to obey the following rules for constructing the Huffman tree:

    (1) The label of each leaf node is a single symbol. The label of each internal node is the concatenation of the labels of its left child and right child.

    (2) When two nodes are merged, always set the node of label with less lexical order as the left child, and the other as the right child.

    (3) If more than two nodes have the same least frequency, then you have to merge the two that have the least and the second least label in lexical order.

    Please draw the full Huffman tree.

    </div>

    **這題在問什麼**　七個符號 A～G 的頻率依序是 8, 15, 1, 6, 15, 3, 7，畫出完整的 Huffman 樹，而且要遵守三條規則：(1) 葉子的標籤（label）是一個符號，內部節點的標籤是左子、右子的標籤接起來（concatenation）；(2) 合併兩個節點時，標籤字典序（lexical order）比較小的當左子；(3) 如果超過兩個節點的頻率同樣是最小，挑標籤字典序最小和第二小的兩個合併。

    **怎麼解**　照 Huffman 演算法，每次挑頻率最小的兩個合併，用規則 (2) 決定左右、規則 (3) 處理平手。比較標籤的字典序是從第一個字母開始比：AG 比 B 小，因為 A 在 B 前面；CF 比 D 小，因為 C 在 D 前面。

    **詳解**

    | 步 | 最小的兩個 | 合併（左＋右） | 說明 |
    |---|---|---|---|
    | 1 | C 1、F 3 | CF 4 | C ＜ F，C 放左邊 |
    | 2 | CF 4、D 6 | CFD 10 | 比字母：C ＜ D，所以 CF 放左邊 |
    | 3 | G 7、A 8 | AG 15 | A ＜ G，A 放左邊 |
    | 4 | CFD 10、AG 15 | AGCFD 25 | 15 有 AG、B、E 三個一樣，照規則挑字母最小的 AG；AG ＜ CFD，AG 放左邊 |
    | 5 | B 15、E 15 | BE 30 | |
    | 6 | AGCFD 25、BE 30 | AGCFDBE 55 | |

    ```text
                    AGCFDBE 55
                   /          \
             AGCFD 25          BE 30
             /      \          /    \
          AG 15    CFD 10    B 15   E 15
          /   \    /    \
        A 8  G 7  CF 4  D 6
                  /  \
                C 1  F 3
    ```

    - **編碼**：A＝000、G＝001、C＝0100、F＝0101、D＝011、B＝10、E＝11。
    - **總位元數（139）**：$4+10+15+25+30+55=139$。
    - **第 4 步的假設**：規則 (3) 只說「最小頻率相同」時怎麼挑；第 4 步最小的 CFD 只有一個，相同的是第二小的 15。把同一條規則延伸到第二個，挑 AG，答案寫出這個假設。

<div class="vq" data-qid="v-102-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q4.** 同樣是照標籤規則建 Huffman tree，換一組有平手的頻率，再寫出每個碼和總位元數。另外 [3.9 考古變化 10](#q-u3-exam-10) 也改自這題。

<div class="en-q" markdown="1">

Five symbols A, B, C, D, E have frequencies 5, 5, 3, 3, 4, respectively. Construct the Huffman tree with the following rules:

(1) The label of each leaf node is a single symbol. The label of each internal node is the concatenation of the labels of its left child and right child.

(2) When two nodes are merged, always set the node whose label comes first in lexical order as the left child, and the other as the right child.

(3) Whenever several nodes have the same frequency, the ones with smaller labels in lexical order are chosen first.

Draw the full Huffman tree, give the codeword of each symbol (left = 0, right = 1), and find the total number of bits.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一步挑頻率最小的兩個；頻率一樣時，照規則 (3) 挑標籤字母順序小的。合併時照規則 (2) 決定左右：比的是**標籤**，不是頻率。

    **詳解**

    | 步 | 最小的兩個 | 合併（左＋右） | 說明 |
    |---|---|---|---|
    | 1 | C 3、D 3 | CD 6 | C ＜ D，C 放左邊 |
    | 2 | E 4、A 5 | AE 9 | A、B 都是 5，挑 A；A ＜ E，A 放左邊 |
    | 3 | B 5、CD 6 | BCD 11 | B ＜ CD，B 放左邊 |
    | 4 | AE 9、BCD 11 | AEBCD 20 | AE ＜ BCD，AE 放左邊 |

    ```text
             AEBCD
            /     \
          AE       BCD
         /  \     /   \
        A    E   B     CD
                      /  \
                     C    D
    ```

    碼：A ＝ 00、E ＝ 01、B ＝ 10、C ＝ 110、D ＝ 111。總位元數 ${5\cdot2+4\cdot2+5\cdot2+3\cdot3+3\cdot3=46}$。

    我用程式照同樣的規則合併，順序、樹和碼都一樣。

    **答案**：A 00、E 01、B 10、C 110、D 111；總共 46 位元。

</div>

<div class="viz" data-viz="huffman" data-freq="A 8, B 15, C 1, D 6, E 15, F 3, G 7" data-left="lex" data-title="102 Q4：照題目的規則合併"></div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 下面哪一組**不是**前綴碼？

1. 0、10、11
2. 0、01、11
3. 00、01、1
4. 1、01、001

??? quiz "看解析"
    **B**。0 是 01 的開頭。讀到「0」時不知道要停下來（是 0）還是繼續讀（可能是 01），解碼會有歧義。其他三組沒有任何一個是別人的開頭。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 四個符號的頻率是 1、1、2、4，Huffman 編碼的總位元數是多少？

1. 14
2. 16
3. 12
4. 8

??? quiz "看解析"
    **A. 14**。合併 1＋1＝2；再合併 2＋2＝4；最後 4＋4＝8。總位元數 ＝ 2＋4＋8 ＝ 14。驗算：頻率 4 的編碼長 1、頻率 2 的長 2、兩個 1 各長 3：$4+4+3+3=14$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 頻率相同時換一種挑法，會改變什麼？

1. 總位元數
2. 樹的樣子和個別編碼，但總位元數不變
3. 什麼都不變
4. 符號的個數

??? quiz "看解析"
    **B**。每次合併的新頻率都一樣（挑到的兩個頻率一樣），所以「新頻率加起來」的總位元數不變；但挑到哪一棵、誰放左邊不同，樹的形狀和每個符號的編碼就不同。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 8 個符號出現的次數都一樣，Huffman 編碼的長度是？

1. 每個都是 3 位元
2. 1 到 7 位元
3. 每個都是 8 位元
4. 不一定

??? quiz "看解析"
    **A**。頻率都一樣時，會兩兩合併成 4 棵、再合併成 2 棵、最後 1 棵，是一棵完全平衡的樹，每片葉子深度 3。頻率一樣，變動長度就沒有好處，跟固定長度相同。

</div>

**W-1.** 用自己的話說明：為什麼總位元數等於「每次合併產生的新頻率加起來」？

??? quiz "看參考答案"
    每合併一次，新根底下的所有符號都往下多一層，也就是編碼都多一位。多出來的位元數 ＝ 這些符號的頻率加起來 ＝ 新根的頻率。從全部是單點開始，一路合併到一棵樹，每個符號的編碼長度就是它被「往下壓」的次數，所以全部合併的新頻率加起來，就是 Σ 頻率 × 編碼長度。

### 3.7 觀念小考 {#u3-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 只知道一棵二元樹的 preorder 是 AB、postorder 是 BA，這棵樹是？

1. A 的左子節點是 B
2. 沒辦法確定：B 可能是 A 的左子節點，也可能是右子節點
3. A 的右子節點是 B
4. B 是根

??? quiz "看解析"
    **B**。兩種樹的 preorder 都是 AB、postorder 都是 BA。只有 preorder ＋ postorder 時，「只有一個子節點」分不出左右；有 inorder（BA 或 AB）就能確定。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 一棵二元樹有 10 個葉節點、5 個「只有一個子節點」的節點，總共有幾個節點？

1. 19
2. 25
3. 24
4. 20

??? quiz "看解析"
    **C. 24**。$n_2=n_0-1=9$，總數 $n_0+n_1+n_2=10+5+9=24$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** BST 刪除一個有兩個子節點的節點，用 inorder successor 取代。inorder successor 是？

1. 左子樹最大的
2. 父節點
3. 右子節點本身
4. 右子樹最小的：從右子節點一直往左走到底

??? quiz "看解析"
    **D**。它是比被刪的節點大的數裡最小的，放上來之後左小右大還是成立。它一定沒有左子節點，所以從原本的位置拿走很簡單（最多接上它的右子節點）。A 是 predecessor。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 依序插入 10、20、30、25、28 到空的 AVL tree，插入 28 時要做哪一種旋轉？

1. LR：先對 25 左旋，再對 30 右旋
2. LL：對 30 右旋
3. RR：對 20 左旋
4. RL：先對 25 右旋，再對 30 左旋

??? quiz "看解析"
    **A**。插入 30 時已經對 10 左旋（RR），樹變成 20（左 10、右 30）。25 放在 30 的左邊，28 放在 25 的右邊。往上找第一個不平衡的是 30（左高 2、右高 0），新節點在它**左**子樹的**右**邊 → LR。轉完 28 當這棵子樹的根，左 25、右 30。我用程式跑過，結果一樣。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 高度 4 的 AVL tree（只有根時高度 1）最少有幾個節點？

1. 4
2. 7
3. 8
4. 15

??? quiz "看解析"
    **B. 7**。$N(h)=N(h-1)+N(h-2)+1$：$N(1)=1$、$N(2)=2$、$N(3)=4$、$N(4)=7$。D 是高度 4 最多的節點數 $2^4-1$。

</div>

**W-1.** inorder 是 D B G E A C F、postorder 是 D G E B F C A，畫出這棵樹，寫出 preorder。

??? quiz "看參考答案"
    1. postorder 最後的 **A** 是根。inorder `D B G E | A | C F`：左子樹 4 個、右子樹 2 個。
    2. postorder 照個數切：左子樹 D G E B、右子樹 F C。
    3. 左子樹：postorder 最後的 **B** 是根；inorder `D | B | G E` → 左 D、右邊是 G E。G E 的 postorder 是 G E，根 **E**，inorder `G E` → G 是 E 的左子節點。
    4. 右子樹：postorder F C，根 **C**；inorder `C F` → F 是 C 的右子節點。

    ```text
          A
        /   \
       B     C
      / \     \
     D   E     F
        /
       G
    ```

    preorder（根左右）：**A B D E G C F**。

**W-2.** 依序插入 50、30、70、20、40、60、80、35、45 到空的 BST，再刪除 30（用 inorder successor），畫出刪除前後的樹。

??? quiz "看參考答案"
    **刪除前**：

    ```text
            50
          /    \
        30      70
       /  \    /  \
      20  40  60  80
         /  \
        35  45
    ```

    **刪除 30**：有兩個子節點，inorder successor 是右子樹（40 那棵）最小的 **35**。35 搬到 30 的位置；35 原本是葉節點，直接拿掉。

    ```text
            50
          /    \
        35      70
       /  \    /  \
      20  40  60  80
            \
            45
    ```

    檢查：inorder 是 20 35 40 45 50 60 70 80，由小到大 ✓。

### 3.8 換數字練習 {#u3-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：由兩種走訪重建二元樹

**做法**：postorder 的最後一個（或 preorder 的第一個）是根，在 inorder 裡切成左右兩半，對每一半重複（[3.1](#u3-1)）。

**P-1.** inorder 是 A B C D E F G H I、postorder 是 A B D C F I H G E，畫出這棵二元樹，寫出 preorder。

??? quiz "看完整解答"
    - **根 E**：這段 postorder 的最後一個是 E；inorder ABCDEFGHI 切成左 ABCD、右 FGHI。
    - **根 C**：這段 postorder 的最後一個是 C；inorder ABCD 切成左 AB、右 D。
    - **根 B**：這段 postorder 的最後一個是 B；inorder AB 切成左 A、右（空）。
    - **根 G**：這段 postorder 的最後一個是 G；inorder FGHI 切成左 F、右 HI。
    - **根 H**：這段 postorder 的最後一個是 H；inorder HI 切成左（空）、右 I。

    ```text
    E
    +-- L: C
    |   +-- L: B
    |   |   `-- L: A
    |   `-- R: D
    `-- R: G
        +-- L: F
        `-- R: H
            `-- R: I
    ```

    **答案**：preorder 是 **E C B A D G F H I**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `ABCDEFGHI`、另一個走訪 `ABDCFIHGE`，選 postorder。


**P-2.** inorder 是 A B C D E F G H I、preorder 是 D B A C F E H G I，畫出這棵二元樹，寫出 postorder。

??? quiz "看完整解答"
    - **根 D**：這段 preorder 的第一個是 D；inorder ABCDEFGHI 切成左 ABC、右 EFGHI。
    - **根 B**：這段 preorder 的第一個是 B；inorder ABC 切成左 A、右 C。
    - **根 F**：這段 preorder 的第一個是 F；inorder EFGHI 切成左 E、右 GHI。
    - **根 H**：這段 preorder 的第一個是 H；inorder GHI 切成左 G、右 I。

    ```text
    D
    +-- L: B
    |   +-- L: A
    |   `-- R: C
    `-- R: F
        +-- L: E
        `-- R: H
            +-- L: G
            `-- R: I
    ```

    **答案**：postorder 是 **A C B E G I H F D**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `ABCDEFGHI`、另一個走訪 `DBACFEHGI`，選 preorder。


**P-3.** inorder 是 K Q P M R T W、postorder 是 Q P K R W T M，畫出這棵二元樹，寫出 preorder。

??? quiz "看完整解答"
    - **根 M**：這段 postorder 的最後一個是 M；inorder KQPMRTW 切成左 KQP、右 RTW。
    - **根 K**：這段 postorder 的最後一個是 K；inorder KQP 切成左（空）、右 QP。
    - **根 P**：這段 postorder 的最後一個是 P；inorder QP 切成左 Q、右（空）。
    - **根 T**：這段 postorder 的最後一個是 T；inorder RTW 切成左 R、右 W。

    ```text
    M
    +-- L: K
    |   `-- R: P
    |       `-- L: Q
    `-- R: T
        +-- L: R
        `-- R: W
    ```

    **答案**：preorder 是 **M K P Q T R W**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `KQPMRTW`、另一個走訪 `QPKRWTM`，選 postorder。


**P-4.** inorder 是 N A D S O R Y Z、preorder 是 S A N D Y R O Z，畫出這棵二元樹，寫出 postorder。

??? quiz "看完整解答"
    - **根 S**：這段 preorder 的第一個是 S；inorder NADSORYZ 切成左 NAD、右 ORYZ。
    - **根 A**：這段 preorder 的第一個是 A；inorder NAD 切成左 N、右 D。
    - **根 Y**：這段 preorder 的第一個是 Y；inorder ORYZ 切成左 OR、右 Z。
    - **根 R**：這段 preorder 的第一個是 R；inorder OR 切成左 O、右（空）。

    ```text
    S
    +-- L: A
    |   +-- L: N
    |   `-- R: D
    `-- R: Y
        +-- L: R
        |   `-- L: O
        `-- R: Z
    ```

    **答案**：postorder 是 **N D A O R Z Y S**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `NADSORYZ`、另一個走訪 `SANDYROZ`，選 preorder。


**P-5.** inorder 是 H D B E A C F G、postorder 是 H D E B G F C A，畫出這棵二元樹，寫出 preorder。

??? quiz "看完整解答"
    - **根 A**：這段 postorder 的最後一個是 A；inorder HDBEACFG 切成左 HDBE、右 CFG。
    - **根 B**：這段 postorder 的最後一個是 B；inorder HDBE 切成左 HD、右 E。
    - **根 D**：這段 postorder 的最後一個是 D；inorder HD 切成左 H、右（空）。
    - **根 C**：這段 postorder 的最後一個是 C；inorder CFG 切成左（空）、右 FG。
    - **根 F**：這段 postorder 的最後一個是 F；inorder FG 切成左（空）、右 G。

    ```text
    A
    +-- L: B
    |   +-- L: D
    |   |   `-- L: H
    |   `-- R: E
    `-- R: C
        `-- R: F
            `-- R: G
    ```

    **答案**：preorder 是 **A B D H E C F G**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `HDBEACFG`、另一個走訪 `HDEBGFCA`，選 postorder。


**P-6.** inorder 是 A B C D E F G H I、preorder 是 F B A D C E G I H，畫出這棵二元樹，寫出 postorder。

??? quiz "看完整解答"
    - **根 F**：這段 preorder 的第一個是 F；inorder ABCDEFGHI 切成左 ABCDE、右 GHI。
    - **根 B**：這段 preorder 的第一個是 B；inorder ABCDE 切成左 A、右 CDE。
    - **根 D**：這段 preorder 的第一個是 D；inorder CDE 切成左 C、右 E。
    - **根 G**：這段 preorder 的第一個是 G；inorder GHI 切成左（空）、右 HI。
    - **根 I**：這段 preorder 的第一個是 I；inorder HI 切成左 H、右（空）。

    ```text
    F
    +-- L: B
    |   +-- L: A
    |   `-- R: D
    |       +-- L: C
    |       `-- R: E
    `-- R: G
        `-- R: I
            `-- L: H
    ```

    **答案**：postorder 是 **A C E D B H I G F**。

    用動畫對答案：在 [3.1 的動畫](#u3-1) 填 inorder `ABCDEFGHI`、另一個走訪 `FBADCEGIH`，選 preorder。


#### 題型二：AVL tree 依序插入

**做法**：每插入一個，從新節點往上找第一個 |bf| ≥ 2 的點，看新節點在它的哪一側決定 LL、RR、LR、RL（[3.3](#u3-3)）。

**P-7.** 依序把 10, 20, 30, 40, 50, 25 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 10、20、40 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 30（RR）**：從 30 往上找，第一個不平衡的是 10；對 10 左旋，20 升上來。
    - **插入 50（RR）**：從 50 往上找，第一個不平衡的是 30；對 30 左旋，40 升上來。
    - **插入 25（RL）**：從 25 往上找，第一個不平衡的是 20；先對右子節點右旋、再對 20 左旋，30 升上來。

    最後的樹：

    ```text
    30
    +-- L: 20
    |   +-- L: 10
    |   `-- R: 25
    `-- R: 40
        `-- R: 50
    ```

    **答案**：preorder 是 30 20 10 25 40 50，共轉了 3 次（RR、RR、RL）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `10,20,30,40,50,25`。


**P-8.** 依序把 50, 40, 30, 20, 10, 5 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 50、40、20 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 30（LL）**：從 30 往上找，第一個不平衡的是 50；對 50 右旋，40 升上來。
    - **插入 10（LL）**：從 10 往上找，第一個不平衡的是 30；對 30 右旋，20 升上來。
    - **插入 5（LL）**：從 5 往上找，第一個不平衡的是 40；對 40 右旋，20 升上來。

    最後的樹：

    ```text
    20
    +-- L: 10
    |   `-- L: 5
    `-- R: 40
        +-- L: 30
        `-- R: 50
    ```

    **答案**：preorder 是 20 10 5 40 30 50，共轉了 3 次（LL、LL、LL）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `50,40,30,20,10,5`。


**P-9.** 依序把 30, 10, 20, 40, 50, 45 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 30、10、40 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 20（LR）**：從 20 往上找，第一個不平衡的是 30；先對左子節點左旋、再對 30 右旋，20 升上來。
    - **插入 50（RR）**：從 50 往上找，第一個不平衡的是 30；對 30 左旋，40 升上來。
    - **插入 45（RR）**：從 45 往上找，第一個不平衡的是 20；對 20 左旋，40 升上來。

    最後的樹：

    ```text
    40
    +-- L: 20
    |   +-- L: 10
    |   `-- R: 30
    `-- R: 50
        `-- L: 45
    ```

    **答案**：preorder 是 40 20 10 30 50 45，共轉了 3 次（LR、RR、RR）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `30,10,20,40,50,45`。


**P-10.** 依序把 15, 20, 24, 10, 13, 7, 30, 36, 25 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 15、20、10、30 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 24（RR）**：從 24 往上找，第一個不平衡的是 15；對 15 左旋，20 升上來。
    - **插入 13（LR）**：從 13 往上找，第一個不平衡的是 15；先對左子節點左旋、再對 15 右旋，13 升上來。
    - **插入 7（LL）**：從 7 往上找，第一個不平衡的是 20；對 20 右旋，13 升上來。
    - **插入 36（RR）**：從 36 往上找，第一個不平衡的是 24；對 24 左旋，30 升上來。
    - **插入 25（RL）**：從 25 往上找，第一個不平衡的是 20；先對右子節點右旋、再對 20 左旋，24 升上來。

    最後的樹：

    ```text
    13
    +-- L: 10
    |   `-- L: 7
    `-- R: 24
        +-- L: 20
        |   `-- L: 15
        `-- R: 30
            +-- L: 25
            `-- R: 36
    ```

    **答案**：preorder 是 13 10 7 24 20 15 30 25 36，共轉了 5 次（RR、LR、LL、RR、RL）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `15,20,24,10,13,7,30,36,25`。


**P-11.** 依序把 8, 4, 12, 2, 6, 5 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 8、4、12、2、6 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 5（LR）**：從 5 往上找，第一個不平衡的是 8；先對左子節點左旋、再對 8 右旋，6 升上來。

    最後的樹：

    ```text
    6
    +-- L: 4
    |   +-- L: 2
    |   `-- R: 5
    `-- R: 8
        `-- R: 12
    ```

    **答案**：preorder 是 6 4 2 5 8 12，共轉了 1 次（LR）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `8,4,12,2,6,5`。


**P-12.** 依序把 1, 2, 3, 4, 5, 6, 7 插入空的 AVL tree。哪幾次要旋轉、是哪一種？畫出最後的樹。

??? quiz "看完整解答"
    - **不用轉的**：插入 1、2、4 時，路徑上每個節點的 |bf| 都 ≤ 1。
    - **插入 3（RR）**：從 3 往上找，第一個不平衡的是 1；對 1 左旋，2 升上來。
    - **插入 5（RR）**：從 5 往上找，第一個不平衡的是 3；對 3 左旋，4 升上來。
    - **插入 6（RR）**：從 6 往上找，第一個不平衡的是 2；對 2 左旋，4 升上來。
    - **插入 7（RR）**：從 7 往上找，第一個不平衡的是 5；對 5 左旋，6 升上來。

    最後的樹：

    ```text
    4
    +-- L: 2
    |   +-- L: 1
    |   `-- R: 3
    `-- R: 6
        +-- L: 5
        `-- R: 7
    ```

    **答案**：preorder 是 4 2 1 3 6 5 7，共轉了 4 次（RR、RR、RR、RR）。

    用動畫對答案：在 [3.3 的動畫](#u3-3) 把「先建好的樹」清空，「要一步一步插入的數」填 `1,2,3,4,5,6,7`。


#### 題型三：中序、前序、後序互換與求值

**做法**：轉換用加括號法；求值用 stack，後序由左往右、前序由右往左（[3.5](#u3-expr)）。

**P-13.** 把中序式 A ＋ B × (C − D) ÷ E 轉成後序式和前序式。

??? quiz "看完整解答"
    - **全部加括號**：(A ＋ ((B × (C − D)) ÷ E))（先乘除後加減，同級由左往右）。
    - **後序式**：每個運算子搬到它那組括號的右括號 → **A B C D − × E ÷ ＋**。
    - **前序式**：搬到左括號 → **＋ A ÷ × B − C D E**。

    用動畫對答案：把 `A+B*(C-D)/E` 貼進 [3.5 的動畫](#u3-expr)，選「中序式轉後序式」。


**P-14.** 把中序式 (A ＋ B) × C − (D − E) × (F ＋ G) 轉成後序式和前序式。

??? quiz "看完整解答"
    - **全部加括號**：(((A ＋ B) × C) − ((D − E) × (F ＋ G)))（先乘除後加減，同級由左往右）。
    - **後序式**：每個運算子搬到它那組括號的右括號 → **A B ＋ C × D E − F G ＋ × −**。
    - **前序式**：搬到左括號 → **− × ＋ A B C × − D E ＋ F G**。

    用動畫對答案：把 `(A+B)*C-(D-E)*(F+G)` 貼進 [3.5 的動畫](#u3-expr)，選「中序式轉後序式」。


**P-15.** 把中序式 A − B ＋ C × D ÷ E − F 轉成後序式和前序式。

??? quiz "看完整解答"
    - **全部加括號**：(((A − B) ＋ ((C × D) ÷ E)) − F)（先乘除後加減，同級由左往右）。
    - **後序式**：每個運算子搬到它那組括號的右括號 → **A B − C D × E ÷ ＋ F −**。
    - **前序式**：搬到左括號 → **− ＋ − A B ÷ × C D E F**。

    用動畫對答案：把 `A-B+C*D/E-F` 貼進 [3.5 的動畫](#u3-expr)，選「中序式轉後序式」。


**P-16.** 用 stack 算後序式 5 1 2 ＋ 4 × ＋ 3 − 的值，寫出每一步 stack 的內容。

??? quiz "看完整解答"
    由左往右讀，數字 push；運算子 pop 兩個，**先 pop 出來的是右邊**。

    | 讀到 | 動作 | stack（右邊是 top） |
    |---|---|---|
    | 5 | push | 5 |
    | 1 | push | 5 1 |
    | 2 | push | 5 1 2 |
    | ＋ | pop 出 2、1，算 1 ＋ 2 ＝ 3 | 5 3 |
    | 4 | push | 5 3 4 |
    | × | pop 出 4、3，算 3 × 4 ＝ 12 | 5 12 |
    | ＋ | pop 出 12、5，算 5 ＋ 12 ＝ 17 | 17 |
    | 3 | push | 17 3 |
    | − | pop 出 3、17，算 17 − 3 ＝ 14 | 14 |

    **答案**：**14**

    用動畫對答案：把 `5 1 2 + 4 * + 3 -` 貼進 [3.5 的動畫](#u3-expr)，選「後序式求值」。


**P-17.** 用 stack 算後序式 8 2 3 × − 4 2 ÷ ＋ 5 × 的值，寫出每一步 stack 的內容。

??? quiz "看完整解答"
    由左往右讀，數字 push；運算子 pop 兩個，**先 pop 出來的是右邊**。

    | 讀到 | 動作 | stack（右邊是 top） |
    |---|---|---|
    | 8 | push | 8 |
    | 2 | push | 8 2 |
    | 3 | push | 8 2 3 |
    | × | pop 出 3、2，算 2 × 3 ＝ 6 | 8 6 |
    | − | pop 出 6、8，算 8 − 6 ＝ 2 | 2 |
    | 4 | push | 2 4 |
    | 2 | push | 2 4 2 |
    | ÷ | pop 出 2、4，算 4 ÷ 2 ＝ 2 | 2 2 |
    | ＋ | pop 出 2、2，算 2 ＋ 2 ＝ 4 | 4 |
    | 5 | push | 4 5 |
    | × | pop 出 5、4，算 4 × 5 ＝ 20 | 20 |

    **答案**：**20**

    用動畫對答案：把 `8 2 3 * - 4 2 / + 5 *` 貼進 [3.5 的動畫](#u3-expr)，選「後序式求值」。


**P-18.** 用 stack 算前序式 − × ＋ 2 3 4 ÷ 8 2 的值。

??? quiz "看完整解答"
    由**右往左**讀，數字 push；運算子 pop 兩個，**先 pop 出來的是左邊**。

    | 讀到 | 動作 | stack（右邊是 top） |
    |---|---|---|
    | 2 | push | 2 |
    | 8 | push | 2 8 |
    | ÷ | pop 出 8、2，算 8 ÷ 2 ＝ 4 | 4 |
    | 4 | push | 4 4 |
    | 3 | push | 4 4 3 |
    | 2 | push | 4 4 3 2 |
    | ＋ | pop 出 2、3，算 2 ＋ 3 ＝ 5 | 4 4 5 |
    | × | pop 出 5、4，算 5 × 4 ＝ 20 | 4 20 |
    | − | pop 出 20、4，算 20 − 4 ＝ 16 | 16 |

    **答案**：**16**，就是 $(2+3)\times4-8\div2$。

    用動畫對答案：把 `- * + 2 3 4 / 8 2` 貼進 [3.5 的動畫](#u3-expr)，選「前序式求值」。


#### 題型四：Huffman 編碼

**做法**：每次拿最小的兩個合併；總位元數 ＝ 每次合併的新頻率加起來（[3.6](#u3-huff)）。

**P-19.** 符號和出現次數是 A 5、B 9、C 12、D 13、E 16、F 45。用 Huffman 編碼（頻率小的放左邊），每個符號的編碼是什麼？總共幾個位元？固定長度編碼要幾個位元？

??? quiz "看完整解答"
    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | A 5、B 9 | 14 |
    | 2 | C 12、D 13 | 25 |
    | 3 | AB 14、E 16 | 30 |
    | 4 | CD 25、ABE 30 | 55 |
    | 5 | F 45、CDABE 55 | 100 |

    - **編碼（頻率小的放左邊，左 0 右 1）**：A＝1100、B＝1101、C＝100、D＝101、E＝111、F＝0。
    - **總位元數（224）**：Σ 頻率 × 編碼長度；用捷徑驗算，每次合併的新頻率加起來 14 ＋ 25 ＋ 30 ＋ 55 ＋ 100 ＝ 224 ✓
    - **固定長度要 300**：6 個符號要 3 位元，$100\times3=300$，Huffman 省了 76。

    用動畫對答案：把 `A 5, B 9, C 12, D 13, E 16, F 45` 貼進 [3.6 的動畫](#u3-huff)，選「頻率小的放左邊」。


**P-20.** 符號和出現次數是 A 2、B 3、C 7、D 10、E 4、F 19。用 Huffman 編碼（頻率小的放左邊），每個符號的編碼是什麼？總共幾個位元？固定長度編碼要幾個位元？

??? quiz "看完整解答"
    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | A 2、B 3 | 5 |
    | 2 | E 4、AB 5 | 9 |
    | 3 | C 7、EAB 9 | 16 |
    | 4 | D 10、CEAB 16 | 26 |
    | 5 | F 19、DCEAB 26 | 45 |

    - **編碼（頻率小的放左邊，左 0 右 1）**：A＝11110、B＝11111、C＝110、D＝10、E＝1110、F＝0。
    - **總位元數（101）**：Σ 頻率 × 編碼長度；用捷徑驗算，每次合併的新頻率加起來 5 ＋ 9 ＋ 16 ＋ 26 ＋ 45 ＝ 101 ✓
    - **固定長度要 135**：6 個符號要 3 位元，$45\times3=135$，Huffman 省了 34。

    用動畫對答案：把 `A 2, B 3, C 7, D 10, E 4, F 19` 貼進 [3.6 的動畫](#u3-huff)，選「頻率小的放左邊」。


**P-21.** 符號和出現次數是 P 22、Q 6、R 11、S 3、T 17。用 Huffman 編碼（頻率小的放左邊），每個符號的編碼是什麼？總共幾個位元？固定長度編碼要幾個位元？

??? quiz "看完整解答"
    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | S 3、Q 6 | 9 |
    | 2 | SQ 9、R 11 | 20 |
    | 3 | T 17、SQR 20 | 37 |
    | 4 | P 22、TSQR 37 | 59 |

    - **編碼（頻率小的放左邊，左 0 右 1）**：P＝0、Q＝1101、R＝111、S＝1100、T＝10。
    - **總位元數（125）**：Σ 頻率 × 編碼長度；用捷徑驗算，每次合併的新頻率加起來 9 ＋ 20 ＋ 37 ＋ 59 ＝ 125 ✓
    - **固定長度要 177**：5 個符號要 3 位元，$59\times3=177$，Huffman 省了 52。

    用動畫對答案：把 `P 22, Q 6, R 11, S 3, T 17` 貼進 [3.6 的動畫](#u3-huff)，選「頻率小的放左邊」。


**P-22.** 符號和出現次數是 A 30、B 8、C 12、D 5、E 21、F 2、G 14。用 Huffman 編碼（頻率小的放左邊），每個符號的編碼是什麼？總共幾個位元？固定長度編碼要幾個位元？

??? quiz "看完整解答"
    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | F 2、D 5 | 7 |
    | 2 | FD 7、B 8 | 15 |
    | 3 | C 12、G 14 | 26 |
    | 4 | FDB 15、E 21 | 36 |
    | 5 | CG 26、A 30 | 56 |
    | 6 | FDBE 36、CGA 56 | 92 |

    - **編碼（頻率小的放左邊，左 0 右 1）**：A＝11、B＝001、C＝100、D＝0001、E＝01、F＝0000、G＝101。
    - **總位元數（232）**：Σ 頻率 × 編碼長度；用捷徑驗算，每次合併的新頻率加起來 7 ＋ 15 ＋ 26 ＋ 36 ＋ 56 ＋ 92 ＝ 232 ✓
    - **固定長度要 276**：7 個符號要 3 位元，$92\times3=276$，Huffman 省了 44。

    用動畫對答案：把 `A 30, B 8, C 12, D 5, E 21, F 2, G 14` 貼進 [3.6 的動畫](#u3-huff)，選「頻率小的放左邊」。


**P-23.** 符號和出現次數是 W 40、X 25、Y 9、Z 13、V 4、U 6。用 Huffman 編碼（頻率小的放左邊），每個符號的編碼是什麼？總共幾個位元？固定長度編碼要幾個位元？

??? quiz "看完整解答"
    | 步 | 最小的兩個 | 合併成 |
    |---|---|---|
    | 1 | V 4、U 6 | 10 |
    | 2 | Y 9、VU 10 | 19 |
    | 3 | Z 13、YVU 19 | 32 |
    | 4 | X 25、ZYVU 32 | 57 |
    | 5 | W 40、XZYVU 57 | 97 |

    - **編碼（頻率小的放左邊，左 0 右 1）**：U＝11111、V＝11110、W＝0、X＝10、Y＝1110、Z＝110。
    - **總位元數（215）**：Σ 頻率 × 編碼長度；用捷徑驗算，每次合併的新頻率加起來 10 ＋ 19 ＋ 32 ＋ 57 ＋ 97 ＝ 215 ✓
    - **固定長度要 291**：6 個符號要 3 位元，$97\times3=291$，Huffman 省了 76。

    用動畫對答案：把 `W 40, X 25, Y 9, Z 13, V 4, U 6` 貼進 [3.6 的動畫](#u3-huff)，選「頻率小的放左邊」。


### 3.9 考古題變化題 {#u3-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 Q6](#ex-115-q6)・換資料・換組合）inorder 是 H D I B E A F C G，**preorder** 是 A B D H I E C F G，求 postorder。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給 inorder ＋ postorder；這題給 inorder ＋ **preorder**，根改從 preorder 的**最前面**拿。
    - **1. 整棵樹**：preorder 第一個 **A** 是根。inorder 切成左 H D I B E、右 F C G。
    - **2. 左子樹**（preorder B D H I E）：根 **B**；inorder H D I B E → 左 H D I、右 E。
        - H D I 的 preorder 是 D H I，根 **D**，左 H、右 I。
    - **3. 右子樹**（preorder C F G）：根 **C**；inorder F C G → 左 F、右 G。
    - **4. postorder（左右根）**：左子樹 H I D E B，右子樹 F G C，最後 A：**H I D E B F G C A**。

    我用程式由兩種走訪重建這棵樹，再輸出 postorder，答案一樣。


**考古變化 2.**（改自 [111 Q3](#ex-111-q3)・換數字）依序插入 8, 3, 10, 1, 6, 14, 4, 7, 13 建 BST，再刪除 3、接著刪除 8（刪除有兩個孩子的點時，用 inorder successor 取代）。寫出每次刪除後的樹。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；第二次刪的是**根**，而且 successor 沒有左孩子、只有右子樹，要看清楚誰接上去。
    - **插入後**：根 8；左邊 3（左子 1、右子 6；6 的左子 4、右子 7）；右邊 10（右子 14；14 的左子 13）。
    - **刪除 3**：兩個孩子 → successor 是右子樹最小的 **4**。4 搬到 3 的位置；4 原本是葉子，直接拿掉。
        - 結果：根 8；左邊 4（左子 1、右子 6；6 只剩右子 7）；右邊 10（右子 14、14 的左子 13）。
    - **刪除 8**：successor 是右子樹最小的 **10**（10 沒有左孩子）。10 搬到根，10 原本的位置由它的右子樹 14 接上。
        - 結果：根 **10**；左邊 4（左子 1、右子 6、6 的右子 7）；右邊 **14**（左子 13）。
    - **檢查**：中序走訪 1, 4, 6, 7, 10, 13, 14 由小到大，是合法的 BST。

    我用程式照同樣的規則插入、刪除，每一步的樹都一樣。


**考古變化 3.**（改自 [114 Q3](#ex-114-q3)・換數字）AVL 樹：根 20，左子 10（10 的孩子 5、15），右子 30。(a) 插入 12 (b) 插入 3（不插 12）。各需要哪一種旋轉？寫出結果。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，兩小題剛好又是 LR 和 LL 兩種情況，練習判斷。
    - **(a) 插入 12**：12 ＜ 20 往左、12 ＞ 10 往右、12 ＜ 15 往左，放在 15 的左邊。
        - 20 的左子樹高 3、右子樹高 1，不平衡。新節點在左子樹（10）的**右邊**（15）→ **LR**：先對 10 左旋、再對 20 右旋。
        - 結果：根 **15**，左子樹 10（5、12），右子樹 20（右子 30）。
    - **(b) 插入 3**：放在 5 的左邊。20 不平衡，新節點在左子樹（10）的**左邊**（5）→ **LL**：對 20 右旋。
        - 結果：根 **10**，左子樹 5（左子 3），右子樹 20（15、30）。

    我用程式實作 AVL 插入（含四種旋轉）跑過，兩題的結果都一樣。


**考古變化 4.**（改自 [112 Q3](#ex-112-q3)・換數字）A～E 的搜尋頻率是 3, 1, 4, 2, 5。用動態規劃建 optimal BST（成本 ＝ 每個節點的頻率 × 深度，根的深度是 1），寫出每個區間的最小成本和根，以及整棵樹。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了、節點少一個，但表一樣要從長度 1 填到全部。
    - **遞迴式**：$c(i,j)=\min_{i\le r\le j}\{c(i,r-1)+c(r+1,j)\}+w(i,j)$，$w(i,j)$ 是區間裡頻率的總和（整棵子樹往下一層，每個點都多算一次）。
    - **表**（每一格寫「最小成本（根）」，區間用頭尾字母表示）：

        | 長度 | 各區間 |
        |---|---|
        | 1 | A 3（A）、B 1（B）、C 4（C）、D 2（D）、E 5（E） |
        | 2 | AB 5（A）、BC 6（C）、CD 8（C）、DE 9（E） |
        | 3 | AC 13（C）、BD 10（C）、CE 19（E） |
        | 4 | AD 17（C）、BE 22（C） |
        | 5 | AE 29（C） |

    - **答案**：最小成本 **29**，根是 **C**。左邊 AB 的根是 A（B 在 A 的右邊），右邊 DE 的根是 E（D 在 E 的左邊）：$5+9+15=29$。
    - **平手**：區間 B～E 用 C 或 E 當根都是 22，表裡寫哪一個都可以，不影響整棵樹的答案。
    - **直覺**：頻率最高的 E 不一定當根；C 放中間能把兩邊分得比較平均，總成本最小。

    我用程式跑過這個動態規劃，也把所有可能的 BST 都算過成本，最小值一樣是 29。


**考古變化 5.**（改自 [106 Q10](#ex-106-q10)、[100 Q7](#ex-100-q7)・換式子）把 A × (B ＋ C) − D ÷ (E − F) 轉成後序式和前序式，並說明運算式樹的根是哪個運算子。

??? quiz "看完整解答"
    - **跟原題差在哪**：式子換了；這題的根是最後算的 −，左右兩邊各有一組括號。
    - **全部加括號**：$(A\times(B+C))-(D\div(E-F))$。最後算的是中間的 −，它就是運算式樹的**根**；左子樹是 $A\times(B+C)$、右子樹是 $D\div(E-F)$。
    - **後序式（左右根）**：**A B C ＋ × D E F − ÷ −**
    - **前序式（根左右）**：**− × A ＋ B C ÷ D − E F**
    - **驗算**：兩個式子裡運算元的順序都是 A B C D E F，跟原式一樣，只有運算子的位置不同。

    我用程式（stack 版的中序轉後序）轉換過，再由後序式建樹輸出前序式，答案一樣。


**考古變化 6.**（改自 [103 Q7(2)](#ex-103-q7-2)、[107 Q5(2)](#ex-107-q5-2)・換式子）算出後序式的值，並寫出中序式：(a) 5 1 2 ＋ 4 × ＋ 3 − (b) 9 3 − 2 ÷ 4 6 × ＋

??? quiz "看完整解答"
    - **跟原題差在哪**：式子換了；(b) 有減法和除法，要注意先 pop 出來的是**右**運算元。
    - **(a)** 用 stack（右邊是 top）：
        - 5 1 2 → push；＋ → 1 ＋ 2 ＝ 3（stack：5 3）
        - 4 → push；× → 3 × 4 ＝ 12（stack：5 12）
        - ＋ → 5 ＋ 12 ＝ 17；3 → push；− → 17 − 3 ＝ **14**
        - 中序式：$5+(1+2)\times4-3$
    - **(b)**：
        - 9 3 − → 9 − 3 ＝ 6（不是 3 − 9）
        - 2 ÷ → 6 ÷ 2 ＝ 3
        - 4 6 × → 24；＋ → 3 ＋ 24 ＝ **27**
        - 中序式：$(9-3)\div2+4\times6$

    我用程式（stack）算過兩個後序式，答案一樣。


**考古變化 7.**（改自 [104 Q2(2)](#ex-104-q2-2)・換式子）前序式 − × ＋ 2 3 4 ÷ 8 2 轉成中序式並算出結果。

??? quiz "看完整解答"
    - **跟原題差在哪**：換成有減法和除法的前序式，由右往左用 stack 時，**先 pop 出來的是左運算元**（跟後序式相反）。
    - **由右往左**：2、8 push；÷ → pop 出 8（左）、2（右）→ 8 ÷ 2 ＝ 4；4 push；3、2 push；＋ → 2 ＋ 3 ＝ 5；× → 5 × 4 ＝ 20；− → 20 − 4 ＝ **16**。
    - **或由左往右切**：最前面的 − 有兩個運算元：第一個是「× ＋ 2 3 4」＝ (2 ＋ 3) × 4，第二個是「÷ 8 2」＝ 8 ÷ 2。
    - **中序式**：$(2+3)\times4-8\div2=20-4=16$。

    我用程式（由右往左的 stack）算過，答案一樣。


**考古變化 8.**（改自 [102 Q1(5)](#ex-102-q1-5)・換敘述）關於運算式的敘述，哪些對？(A) 同一個運算式的前序式和後序式，運算元的出現順序一樣 (B) 把後序式整串反過來，就是前序式 (C) 後序式的最後一個符號一定是運算子（式子裡至少一個運算子時）(D) 中序式不加括號，有些運算順序表示不出來

??? quiz "看完整解答"
    - **跟原題差在哪**：同樣是判斷題，換成四個常被搞混的性質。
    - **(A) 對**：三種走訪都是「左子樹的東西在右子樹的東西前面」，運算元（葉子）的相對順序不會變。
    - **(B) 錯**：反過來的後序式是「根右左」，前序式是「根左右」，左右顛倒了。例如 $A\times(B+C)-D\div(E-F)$ 的後序式反過來是 − ÷ − F E D × ＋ C B A，跟前序式 − × A ＋ B C ÷ D − E F 不一樣。
    - **(C) 對**：根（最後算的運算子）在後序式的最後一個位置。
    - **(D) 對**：例如 $(A+B)\times C$，不加括號寫成 $A+B\times C$ 就變成另一個式子；前序式、後序式都不需要括號。
    - **答案**：**A、C、D**。

    我用程式拿上一題的式子檢查過 (A)、(B)。


**考古變化 9.**（改自 [101 Q8](#ex-101-q8)・換數字）10000 個字元的文章只有 A～F 六種字元，各出現 4000、2000、1500、1500、600、400 次。固定長度編碼和 Huffman 編碼各要幾個位元？

??? quiz "看完整解答"
    - **跟原題差在哪**：頻率換了，而且有兩個 1500 一樣大；不管平手時選哪一個，總位元數都一樣。
    - **固定長度**：6 種要 3 位元，$10000\times3=$ **30000** 位元。
    - **Huffman**（每次合併最小的兩個）：
        - 400 ＋ 600 ＝ 1000
        - 1000 ＋ 1500 ＝ 2500
        - 1500 ＋ 2000 ＝ 3500
        - 2500 ＋ 3500 ＝ 6000
        - 4000 ＋ 6000 ＝ 10000
    - **總位元數 ＝ 所有合併出來的節點加總**（每合併一次，底下的字元都多一個位元）：$1000+2500+3500+6000+10000=$ **23000** 位元，比固定長度省了約 23%。
    - **碼長**：A 1 位元；B、C、D 各 3 位元；E、F 各 4 位元。驗算 $4000\times1+2000\times3+1500\times3+1500\times3+600\times4+400\times4=23000$ ✓。

    我用程式跑過 Huffman，總位元數一樣。


**考古變化 10.**（改自 [102 Q4](#ex-102-q4)・換數字）A～F 的頻率是 4、7、4、2、7、10。照原題的規則：內部節點的標籤是左右子標籤接起來；合併時標籤字母順序小的當左子；最小頻率相同時，挑標籤字母順序小的。寫出每一步，並求每個字元的碼。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，平手的情況更多（兩個 4、兩個 7、兩個 10），規則每一步都會用到。
    - **合併過程**（「左、右」照標籤字母順序）：

        | 步 | 合併（左、右） | 新節點 |
        |---|---|---|
        | 1 | A 4、D 2 | AD 6 |
        | 2 | AD 6、C 4 | ADC 10 |
        | 3 | B 7、E 7 | BE 14 |
        | 4 | ADC 10、F 10 | ADCF 20 |
        | 5 | ADCF 20、BE 14 | ADCFBE 34 |

    - **每一步的理由**：
        - 第 1 步：最小的是 D 2，再來 A 4 和 C 4 平手，挑字母小的 A。標籤 A ＜ D，A 放左邊。
        - 第 2 步：剩 C 4、AD 6；AD ＜ C（比第一個字母 A ＜ C），AD 放左邊。
        - 第 3 步：B 7、E 7 最小。第 4 步：ADC 10 和 F 10。第 5 步：ADCF 20 和 BE 14，ADCF ＜ BE 放左邊。
    - **碼**（左 0、右 1）：A ＝ 0000、D ＝ 0001、C ＝ 001、F ＝ 01、B ＝ 10、E ＝ 11。
    - **檢查**：總位元數 $4\times4+2\times4+4\times3+10\times2+7\times2+7\times2=84$，等於所有合併節點的加總 $6+10+14+20+34=84$ ✓。

    我用程式照這三條規則跑過，每一步都一樣。


### 單元 3 小考 {#u3-quiz}

**3-1.** preorder ABDECF、inorder DBEAFC，postorder 是什麼？

??? quiz "看答案"
    1. preorder 第一個 **A** 是根。inorder `DBE A FC`：左子樹 DBE（3 個）、右子樹 FC（2 個）。
    2. preorder 也照個數切：A 後面 3 個 BDE 是左子樹、最後 2 個 CF 是右子樹。
    3. 左子樹：preorder BDE 的第一個 **B** 是根；inorder `D B E` → 左 D、右 E。
    4. 右子樹：preorder CF 的第一個 **C** 是根；inorder `F C` → 左 F。
    5. postorder（左右根）：左子樹 D E B，右子樹 F C，最後根 A → **D E B F C A**。

    可以把這兩個走訪貼進 [3.1 的動畫](#u3-1)，另一個走訪選 preorder 檢查。

**3-2.** 依序插入 1, 2, 3 到空的 AVL 樹，結果？

??? quiz "看答案"
    插入 1、2：2 在 1 的右邊。插入 3：3 ＞ 1 往右、3 ＞ 2 放 2 的右邊，變成一條往右的斜線。

    1 的左子樹高 0、右子樹高 2，不平衡；新節點在 1 的**右**子樹的**右**邊 → **RR**，對 1 左旋：2 升上來，**根 2，左 1、右 3**。

**3-3.** 4 個不同的鍵可以組成幾種不同形狀的 BST？

??? quiz "看答案"
    就是 4 個節點的二元樹形狀數，Catalan 數 $C_4=\frac{1}{4+1}\binom84=\frac{70}{5}=$ **14**。

    用遞迴驗算：根是第 1、2、3、4 小的鍵時，左右子樹分別有 (0,3)、(1,2)、(2,1)、(3,0) 個鍵：$C_0C_3+C_1C_2+C_2C_1+C_3C_0=5+2+2+5=14$ ✓。

## 單元 4：雜湊 {#u4}

### 4.0 觀念課：依學號尾數分配置物櫃 {#u4-0}

#### 雜湊的想法

有 5 個置物櫃（編號 0–4），每個學號放到「學號 mod 5」那一格。要找人時直接算出櫃子號碼，不用一個個翻，平均 $O(1)$。

**碰撞（collision）**：兩個學號算出同一格，例如 7 和 12 都是 mod 5 ＝ 2。

#### linear probing：被佔了就往下一格

$M=5$，依序放 7、12、2：

| key | $k \bmod 5$ | 過程 | 放在 |
|---|---|---|---|
| 7 | 2 | 空的 | 2 |
| 12 | 2 | 2 被佔 → 3 | 3 |
| 2 | 2 | 2、3 被佔 → 4 | 4 |

問題：被佔的格子會連成一大塊，之後算到這一塊的 key 都要走很久，越來越長，這叫 **primary clustering**。

<div class="viz" data-viz="hash" data-keys="7,12,2" data-m="5" data-method="linear"></div>

#### double hashing：每個 key 的步伐不一樣

碰撞時不是固定走 1 格，而是走 $h_2(k)$ 格：第 $i$ 次探測位置是 $(h_1(k)+i\cdot h_2(k))\bmod M$。不同的 key 就算第一次撞在同一格，之後走的路線也不同，不會擠成一團。

$h_2$ 不能是 0（不然永遠原地踏步），而且最好和 $M$ 互質，$M$ 取質數最簡單。

**load factor** $\alpha=\frac{\text{放了幾個}}{M}$。$\alpha$ 越接近 1，碰撞越多、越慢。

#### 刪除：為什麼不能直接清空？

open addressing 搜尋時，是沿著探測路線一直走，**走到空格就停**（空格代表「這個 key 從來沒放進來過」）。刪除時如果直接把格子清空，路線就被切斷了：

<figure class="fig">
<svg viewBox="0 0 360 224" role="img" aria-label="M＝5、linear probing，7、12、2 都算到第 2 格，放在 2、3、4。刪除 12 時如果直接清空第 3 格，找 2 會在第 3 格遇到空格就停下來，以為 2 不存在。改成把第 3 格標成「已刪除」，搜尋會跳過它繼續找，在第 4 格找到 2。">
<text x="92" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="144" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="196" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="248" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="300" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="8" y="14" text-anchor="start" dominant-baseline="central" class="sm">直接清空第 3 格：找不到 2（錯）</text>
<rect class="box" x="66" y="54" width="52" height="34"/>
<text x="92" y="71" text-anchor="middle" dominant-baseline="central" class="mono"></text>
<rect class="box" x="118" y="54" width="52" height="34"/>
<text x="144" y="71" text-anchor="middle" dominant-baseline="central" class="mono"></text>
<rect class="box" x="170" y="54" width="52" height="34"/>
<text x="196" y="71" text-anchor="middle" dominant-baseline="central" class="mono">7</text>
<rect class="box" x="222" y="54" width="52" height="34"/>
<text x="248" y="71" text-anchor="middle" dominant-baseline="central" class="sm"></text>
<rect class="box" x="274" y="54" width="52" height="34"/>
<text x="300" y="71" text-anchor="middle" dominant-baseline="central" class="mono">2</text>
<text x="58" y="71" text-anchor="end" dominant-baseline="central" class="sm">找 2</text>
<path class="arw-a" d="M196,90 Q222,108 242.2,94.0"/>
<polygon class="ah-a" points="248.0,90.0 244.5,97.3 240.0,90.7"/>
<text x="248" y="114" text-anchor="middle" dominant-baseline="central" class="sm tt">空格：停</text>
<text x="8" y="122" text-anchor="start" dominant-baseline="central" class="sm">標成「已刪除」：跳過它繼續找</text>
<rect class="box" x="66" y="162" width="52" height="34"/>
<text x="92" y="179" text-anchor="middle" dominant-baseline="central" class="mono"></text>
<rect class="box" x="118" y="162" width="52" height="34"/>
<text x="144" y="179" text-anchor="middle" dominant-baseline="central" class="mono"></text>
<rect class="box" x="170" y="162" width="52" height="34"/>
<text x="196" y="179" text-anchor="middle" dominant-baseline="central" class="mono">7</text>
<rect class="fk" x="222" y="162" width="52" height="34"/>
<text x="248" y="179" text-anchor="middle" dominant-baseline="central" class="sm">已刪除</text>
<rect class="fc" x="274" y="162" width="52" height="34"/>
<text x="300" y="179" text-anchor="middle" dominant-baseline="central" class="mono">2</text>
<text x="58" y="179" text-anchor="end" dominant-baseline="central" class="sm">找 2</text>
<path class="arw-a" d="M196,198 Q222,216 242.2,202.0"/>
<polygon class="ah-a" points="248.0,198.0 244.5,205.3 240.0,198.7"/>
<path class="arw-a" d="M248,198 Q274,216 294.2,202.0"/>
<polygon class="ah-a" points="300.0,198.0 296.5,205.3 292.0,198.7"/>
<text x="334" y="179" text-anchor="start" dominant-baseline="central" class="sm tc">找到</text>
</svg>
<figcaption>7、12、2 都算到第 2 格；刪掉 12 之後要找 2，第 3 格必須「還連著」</figcaption>
</figure>

所以刪除時要把格子標成「**已刪除**」（tombstone）：搜尋遇到它要**繼續走**；插入遇到它可以**直接用**。已刪除的格子太多，搜尋會變慢，就重建整張表（rehash）。chaining 沒有這個問題，直接從串列拿掉就好。

!!! key "雜湊題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | linear／quadratic／double hashing 放在哪 | 列表：key、$h$（和 $h_2$）、探測過的位置、最後放在哪（[4.1](#u4-1)） |
    | 刪除後再搜尋 | open addressing 要標「已刪除」，搜尋跳過它繼續走 |
    | chaining 平均搜尋時間 | 失敗、成功都是 $\Theta(1+\alpha)$，$\alpha=n/m$（[4.2](#u4-theory)） |
    | open addressing 探測幾次 | 失敗最多 $\frac1{1-\alpha}$、成功最多 $\frac1\alpha\ln\frac1{1-\alpha}$ |
    | 三種探測的缺點 | linear：primary clustering；quadratic：secondary clustering；double：$h_2$ 要選好 |

    名詞對照：collision（碰撞）、open addressing（開放定址）、chaining（鏈結）、load factor（負載因子）、probe（探測）、clustering（群聚）。

!!! read "還不懂？看別人怎麼講"
    - **動畫**：[VisuAlgo Hash Table](https://visualgo.net/en/hashtable)：linear probing、quadratic probing、double hashing 都能自己輸入 key 看探測路線，可以直接拿 115 Q7 的數字試。

#### 換你試試

**T-1.** $M=7$、linear probing、$h(k)=k\bmod7$，依序插入 14、21、7，各放在哪裡？

??? quiz "看答案"
    $14\bmod7=0$、$21\bmod7=0$、$7\bmod7=0$，三個都撞在 0。

    - 14：位置 0 空的 → 放 **0**
    - 21：0 被佔 → $(0+1)\bmod7=1$ 空的 → 放 **1**
    - 7：0、1 被佔 → $(0+2)\bmod7=2$ 空的 → 放 **2**

**T-2.** $M=7$、double hashing、$h_1=k\bmod7$、$h_2=5-(k\bmod5)$，依序插入 14、21？

??? quiz "看答案"
    - 14：$h_1=14\bmod7=0$，位置 0 空的 → 放 **0**。
    - 21：$h_1=21\bmod7=0$，被 14 佔了。$h_2=5-(21\bmod5)=5-1=4$，下一個位置 $(0+1\times4)\bmod7=4$，空的 → 放 **4**。

### 4.1 考古題與重點整理 {#u4-1}

100、110、115 年都考「依序插入幾個 key，畫出最後的表」，差別只在碰撞時往哪裡找：

| 方法 | 第 $i$ 次探測位置 |
|---|---|
| linear probing | $(h(k)+i)\bmod M$ |
| quadratic probing | $(h(k)+i^2)\bmod M$ |
| double hashing | $(h_1(k)+i\cdot h_2(k))\bmod M$ |

- linear probing 會造成 **primary clustering**（連續佔用的區塊越來越長）。
- quadratic probing 依序跳 $1,4,9,\dots$ 格，越跳越遠，不會擠成一整塊；但 $h(k)$ 相同的 key 走的路線完全一樣（**secondary clustering**）。double hashing 連這個都避開，因為不同 key 的 $h_2$ 不同。
- double hashing 的 $h_2(k)$ 不能是 0，而且最好和 $M$ 互質（$M$ 取質數最簡單）。

<div id="ex-115-q7"></div>

!!! example "115 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) Consider a hash table of size $M=11$, where each bucket can hold only one key. The table uses double hashing. The primary hash function is $h_1(k)=(k\bmod 11)$, and the secondary hash function is $h_2(k)=7-(k\bmod 7)$. Insert the keys 11, 33, 66, 7, 77 (in this order) into the empty hash table. Show the final state of the hash table after all insertions.

    </div>

    **這題在問什麼**　雜湊表（hash table）有 $M=11$ 格，每格（bucket）只放一個 key。碰撞時用 double hashing：主要的雜湊函數（primary hash function）$h_1$ 決定第一個位置，第二個雜湊函數（secondary hash function）$h_2$ 決定撞了之後每次往後跳幾格。依序插入 11, 33, 66, 7, 77，寫出最後的表（final state）。

    **怎麼解**　第 $i$ 次探測（$i=0,1,2,\dots$）的位置是 $(h_1(k)+i\cdot h_2(k))\bmod11$：先試 $h_1(k)$，被佔了就加一次 $h_2(k)$，再被佔就再加一次，每次都要 mod 11。

    **詳解**

    | key | $h_1$ | $h_2$ | 探測 | 放在 |
    |---|---|---|---|---|
    | 11 | 0 | 3 | 0 | 0 |
    | 33 | 0 | 2 | 0 佔用 → 2 | 2 |
    | 66 | 0 | 4 | 0 佔用 → 4 | 4 |
    | 7 | 7 | 7 | 7 | 7 |
    | 77 | 0 | 7 | 0、7 佔用 → 3 | 3 |

    $h_2$ 的算法：例如 33，$33\bmod7=5$，$h_2=7-5=2$；第 1 次探測 $(0+1\times2)\bmod11=2$。77 的 $h_2=7-0=7$：$(0+7)\bmod11=7$ 被 7 佔了，$(0+2\times7)\bmod11=14\bmod11=3$ 是空的。

    最後的表：`[0]=11, [2]=33, [3]=77, [4]=66, [7]=7`，其他格空。

<div class="vq" data-qid="v-115-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q7.** 同樣是大小 11 的 double hashing，換一組 key，再問失敗的搜尋要看幾格、為什麼 $h_2$ 不能是 0。另外 [4.5 考古變化 1](#q-u4-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Consider a hash table of size $M=11$, where each bucket can hold only one key. The table uses double hashing with $h_1(k)=k\bmod11$ and $h_2(k)=7-(k\bmod7)$; the $i$-th probe ($i=0,1,2,\dots$) examines bucket $(h_1(k)+i\cdot h_2(k))\bmod11$.

(a) Insert the keys 74, 44, 41, 99, 75, 55 (in this order) into the empty hash table. Show the final state of the table.

(b) How many buckets are examined in an unsuccessful search for 33?

(c) Why must $h_2(k)$ never be 0?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個 key 先算 $h_1$；那一格被佔，就每次往後跳 $h_2$ 格（超過 10 就 mod 11），直到空格。搜尋也是走同一串位置，遇到空格才能確定不在表裡。

    **詳解**

    **(a)**

    | key | $h_1$ | $h_2$ | 探測 | 放在 |
    |---|---|---|---|---|
    | 74 | 8 | 3 | 8 | 8 |
    | 44 | 0 | 5 | 0 | 0 |
    | 41 | 8 | 1 | 8 佔用 → 9 | 9 |
    | 99 | 0 | 6 | 0 佔用 → 6 | 6 |
    | 75 | 9 | 2 | 9、0 佔用 → 2 | 2 |
    | 55 | 0 | 1 | 0 佔用 → 1 | 1 |

    75 最麻煩：$h_1=9$ 被 41 佔，$9+2=11\equiv0$ 被 44 佔，再加 2 是 2，空的。

    最後的表：`[0]=44, [1]=55, [2]=75, [6]=99, [8]=74, [9]=41`，其他格空。

    **(b)** 33：$h_1=0$、$h_2=7-5=2$。看 0（44）、2（75）、4（空的），共 **3 格**才確定 33 不在表裡。

    **(c)** $h_2(k)=0$ 時每次都跳 0 格，探測永遠停在 $h_1(k)$ 那一格，那一格被佔就永遠找不到空位。所以 $h_2$ 寫成 $7-(k\bmod7)$，值是 1～7；表的大小 11 是質數，跳 1～7 格都能走遍每一格。

    我用程式照同樣的規則插入、搜尋，結果一樣。

    **答案**：(a) [0]=44, [1]=55, [2]=75, [6]=99, [8]=74, [9]=41；(b) 3 格（0、2、4）；(c) $h_2=0$ 會一直停在同一格。

</div>

<div class="viz" data-viz="hash" data-keys="11,33,66,7,77" data-m="11" data-method="double" data-r="7" data-title="115 Q7：double hashing"></div>

<div id="ex-100-q6"></div>

!!! example "100 Q6（10%）"
    <div class="en-q" markdown="1">

    [Hash Method 10%]

    6\. Use ( x MOD 8 ) to be the hashing function and show the final hash table with linear probing ( where every bucket has only one slot ) after inserting keys 10, 32, 15, 58, 18, 21, 9 into an initially empty hash table.

    </div>

    **這題在問什麼**　雜湊函數（hashing function）是 $h(x)=x\bmod8$，所以表有 8 格（0～7），每格（bucket）只放一個 key（only one slot）。碰撞用 linear probing 解決。依序插入 10, 32, 15, 58, 18, 21, 9，畫出最後的表。

    **怎麼解**　每個 key 先算 $x\bmod8$；那一格被佔了就往下一格找（第 7 格的下一格繞回第 0 格），直到找到空格。

    **詳解**

    | key | $x\bmod8$ | 探測 | 放在 |
    |---|---|---|---|
    | 10 | 2 | 2 | 2 |
    | 32 | 0 | 0 | 0 |
    | 15 | 7 | 7 | 7 |
    | 58 | 2 | 2 佔用 → 3 | 3 |
    | 18 | 2 | 2、3 佔用 → 4 | 4 |
    | 21 | 5 | 5 | 5 |
    | 9 | 1 | 1 | 1 |

    最後的表：`[0]=32, [1]=9, [2]=10, [3]=58, [4]=18, [5]=21, [7]=15`，第 6 格空。

    58、18 都算到 2，只好排在 10 後面，2～5 連成一整塊（primary clustering）。之後只要算到 2～5 的 key，都要走到第 6 格才放得下。

<div class="vq" data-qid="v-100-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q6.** 同樣是開放定址，改成比較 linear probing 和 quadratic probing 各要探測幾次。

<div class="en-q" markdown="1">

Use $h(x)=x\bmod11$ for a hash table with 11 buckets, where every bucket has only one slot. Insert the keys 14, 25, 4, 36, 15, 5, 27 into an initially empty table

(a) with linear probing, $(h(x)+i)\bmod11$ for $i=0,1,2,\dots$;

(b) with quadratic probing, $(h(x)+i^2)\bmod11$ for $i=0,1,2,\dots$.

Show the final table and the total number of probes for each method.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先算每個 key 的 $h(x)$：14、25、36 是 3；4、15 是 4；5、27 是 5。linear probing 每次往後一格；quadratic probing 依序試 $h$、$h+1$、$h+4$、$h+9$……

    **詳解**

    **(a) linear probing**

    | key | $h$ | 試過的格子 | 次數 |
    |---|---|---|---|
    | 14 | 3 | 3 | 1 |
    | 25 | 3 | 3、4 | 2 |
    | 4 | 4 | 4、5 | 2 |
    | 36 | 3 | 3、4、5、6 | 4 |
    | 15 | 4 | 4、5、6、7 | 4 |
    | 5 | 5 | 5、6、7、8 | 4 |
    | 27 | 5 | 5、6、7、8、9 | 5 |

    表：`[3]=14, [4]=25, [5]=4, [6]=36, [7]=15, [8]=5, [9]=27`，共探測 **22** 次。

    **(b) quadratic probing**

    | key | $h$ | 試過的格子 | 次數 |
    |---|---|---|---|
    | 14 | 3 | 3 | 1 |
    | 25 | 3 | 3、4 | 2 |
    | 4 | 4 | 4、5 | 2 |
    | 36 | 3 | 3、4、7 | 3 |
    | 15 | 4 | 4、5、8 | 3 |
    | 5 | 5 | 5、6 | 2 |
    | 27 | 5 | 5、6、9 | 3 |

    表：`[3]=14, [4]=25, [5]=4, [6]=5, [7]=36, [8]=15, [9]=27`，共探測 **16** 次。

    linear probing 會把相鄰的格子連成一大串（primary clustering），本來雜湊到 4、5 的 key 也要從頭走過整串；quadratic probing 跳得越來越遠，比較快離開這一串。我用程式照兩種方法插入，次數一樣。

    **答案**：(a) linear 共 22 次；(b) quadratic 共 16 次（兩個表見上面）。

</div>

<div class="viz" data-viz="hash" data-keys="10,32,15,58,18,21,9" data-m="8" data-method="linear" data-title="100 Q6：linear probing"></div>

#### rehashing：撞了就換下一個雜湊函數（110 Q8）

有些課本把 open addressing 寫成「準備一串雜湊函數 $h_1,h_2,h_3,\dots$」：先用 $h_1$，撞了改用 $h_2$，再撞就用 $h_3$……這串函數叫 **rehash function**。它其實就是探測順序的另一種寫法：

- $h_i(x)=(x+i)\bmod M$：每次往後一格，就是 linear probing。
- $h_i(x)=(x+c\cdot i)\bmod M$：每次往後跳 $c$ 格。$c$ 和 $M$ 互質時（例如 $M$ 是質數），連跳 $M$ 次剛好每一格都走過一次，只要表還有空格就一定找得到。
- 注意 $i$ 從 1 開始的話，**第一次就要加 $c$**，不是直接 $x\bmod M$。

<div id="ex-110-q8"></div>

!!! example "110 Q8（15%）"
    <div class="en-q" markdown="1">

    8\. (15%) In the hash method, suppose that a rehash function $h_i(x)=(5i+x)\bmod 13$ is applied sequentially when a new element is inserted into the hash table, but a hash collision occurs. In other words, $h_1(\ )$ is applied for the first time; $h_2(\ )$ is applied if a hash collision occurs; $h_3(\ )$ is applied if a hash collision occurs again; and so on. What is the content of the hash table after the elements 35, 22, 9, 24, 16, 19, 3, are inserted sequentially into an empty hash table of size 13, indexed as 0 through 12?

    </div>

    **這題在問什麼**　雜湊表有 13 格（編號 0～12）。插入一個元素時先用 $h_1(x)=(5+x)\bmod13$；那一格已經有東西（碰撞）就改用 $h_2(x)=(10+x)\bmod13$，再撞就用 $h_3$，依此類推。依序插入 35, 22, 9, 24, 16, 19, 3，寫出最後每一格的內容（content）。

    **怎麼解**　$h_{i+1}(x)$ 比 $h_i(x)$ 多 5，所以撞了就**往後跳 5 格**（超過 12 就繞回去，也就是 mod 13）。每個元素先算 $h_1$，被佔就一直加 5，直到空格。5 和 13 互質，跳 13 次會走遍每一格，一定找得到空位。

    **詳解**

    | 元素 | $h_1$ | 撞了就加 5 | 放在 |
    |---|---|---|---|
    | 35 | 1 | | 1 |
    | 22 | 1 | 1 佔用 → 6 | 6 |
    | 9 | 1 | 1、6 佔用 → 11 | 11 |
    | 24 | 3 | | 3 |
    | 16 | 8 | | 8 |
    | 19 | 11 | 11、3、8 佔用 → 0 | 0 |
    | 3 | 8 | 8、0 佔用 → 5 | 5 |

    $h_1$ 的算法：例如 35：$5+35=40$，$40\bmod13=1$。最麻煩的是 19：$h_1=24\bmod13=11$（被 9 佔）→ $h_2=29\bmod13=3$（被 24 佔）→ $h_3=34\bmod13=8$（被 16 佔）→ $h_4=39\bmod13=0$，空的。

    最後的表：`[0]=19, [1]=35, [3]=24, [5]=3, [6]=22, [8]=16, [11]=9`，第 2、4、7、9、10、12 格空。

<div class="vq" data-qid="v-110-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q8.** 同樣是撞了就跳固定步長的 rehash，改成步長跟表的大小不互質，看會發生什麼事。

<div class="en-q" markdown="1">

Suppose that a hash table of size 12, indexed 0 through 11, uses the rehash function $h_i(x)=(4i+x)\bmod12$: $h_1$ is applied first, $h_2$ is applied if a hash collision occurs, and so on.

(a) Insert 5, 17, 29 sequentially into the empty table. Where does each element go?

(b) Then try to insert 41. What happens, even though 9 buckets are still empty?

(c) For a table of size 12, which step sizes $s$ ($1\le s\le11$) in $h_i(x)=(s\cdot i+x)\bmod12$ can reach every bucket?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　$h_{i+1}(x)$ 比 $h_i(x)$ 多 4，撞了就往後跳 4 格。跳的步長和表的大小有公因數時，只會在其中幾格之間打轉。

    **詳解**

    **(a)**

    - 5：$h_1=9$，空的，放 9。
    - 17：$h_1=21\bmod12=9$，被佔；$h_2=25\bmod12=1$，放 1。
    - 29：$h_1=33\bmod12=9$、$h_2=37\bmod12=1$ 都被佔；$h_3=41\bmod12=5$，放 5。

    **(b)** 41：$h_1=45\bmod12=9$、$h_2=1$、$h_3=5$、$h_4=57\bmod12=9$……一直在 9、1、5 三格之間打轉，三格都被佔，**永遠放不進去**，雖然還有 9 格是空的。因為 $\gcd(4,12)=4$，從 9 出發每次加 4，只走得到 $12\div4=3$ 格。

    **(c)** 步長要和 12 互質，跳 12 次才會走遍每一格：**1、5、7、11**。原題用 13 格、步長 5，13 是質數，任何步長 1～12 都可以。

    我用程式照同樣的規則插入，也列出 41 會試的格子，結果一樣。

    **答案**：(a) 5 放 9、17 放 1、29 放 5；(b) 41 只會在 9、1、5 之間打轉，放不進去；(c) 1、5、7、11。

</div>

#### quadratic probing 算一次

$M=11$、$h(k)=k\bmod11$，插入 22、33、44、55（全部算到 0）：

| key | 第幾次探測 $i$ | 位置 $(0+i^2)\bmod11$ | linear probing 會放在 |
|---|---|---|---|
| 22 | 0 | 0 | 0 |
| 33 | 1 | 1 | 1 |
| 44 | 2 | 4 | 2 |
| 55 | 3 | 9 | 3 |

linear probing 擠成 0–3 一整塊；quadratic 跳開了，但四個 key 走的是**同一條路線** 0 → 1 → 4 → 9（secondary clustering）。另外，quadratic probing 不一定走得遍每一格：$M$ 取質數、而且 $\alpha\le\frac12$ 時，才保證找得到空格。

#### 雜湊函數怎麼設計

- **除法（division）**：$h(k)=k\bmod M$，$M$ 選**不靠近 2 的次方的質數**。$M=2^p$ 時只看得到 $k$ 的最低 $p$ 個位元，其他位元完全沒用到；$M=100$ 也只看最後兩位數。
- **乘法（multiplication）**：$h(k)=\lfloor M\cdot(kA\bmod1)\rfloor$，$0\lt A\lt 1$（常用 $A\approx\frac{\sqrt5-1}2\approx0.618$）。$M$ 不挑，常取 2 的次方。
- **其他課本常見的**：mid-square（平方後取中間幾位）、folding（切成幾段相加）、digit analysis（挑分布最平均的幾位數字）。

### 4.2 雜湊的理論：chaining、universal、perfect hashing {#u4-theory}

103、104、105 年各考一題觀念或證明：chaining 搜尋要多久、universal hashing 的碰撞機率、perfect hashing、用在認證的雜湊函數要有什麼性質。

#### chaining：每一格掛一條串列

除了 [4.0](#u4-0) 的 open addressing（被佔就往別格放），另一種處理碰撞的方法是 **chaining**：每一格放一條 linked list，算到同一格的 key 全部串在一起。

<figure class="fig">
<svg viewBox="0 0 360 186" role="img" aria-label="M＝5 的 chaining 雜湊表，依序插入 7、12、2、10、15，新的放在串列最前面。第 0 格串著 15、10；第 2 格串著 2、12、7；第 1、3、4 格是空的。">
<text x="24" y="27" text-anchor="end" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="34" y="12" width="40" height="30"/>
<circle class="ah" cx="54" cy="27" r="3.5"/>
<line class="arw" x1="58" y1="27" x2="90.0" y2="27.0"/>
<polygon class="ah" points="99.0,27.0 90.0,32.0 90.0,22.0"/>
<rect class="fc" x="100" y="14" width="40" height="26" rx="4"/>
<text x="120" y="27" text-anchor="middle" dominant-baseline="central" class="mono">15</text>
<rect class="box" x="140" y="14" width="14" height="26"/>
<line class="arw" x1="147" y1="27" x2="170.0" y2="27.0"/>
<polygon class="ah" points="179.0,27.0 170.0,32.0 170.0,22.0"/>
<rect class="fc" x="180" y="14" width="40" height="26" rx="4"/>
<text x="200" y="27" text-anchor="middle" dominant-baseline="central" class="mono">10</text>
<rect class="box" x="220" y="14" width="14" height="26"/>
<line class="dash" x1="222" y1="38" x2="232" y2="16"/>
<text x="24" y="61" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="34" y="46" width="40" height="30"/>
<line class="dash" x1="40" y1="70" x2="68" y2="52"/>
<text x="24" y="95" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="34" y="80" width="40" height="30"/>
<circle class="ah" cx="54" cy="95" r="3.5"/>
<line class="arw" x1="58" y1="95" x2="90.0" y2="95.0"/>
<polygon class="ah" points="99.0,95.0 90.0,100.0 90.0,90.0"/>
<rect class="fb" x="100" y="82" width="40" height="26" rx="4"/>
<text x="120" y="95" text-anchor="middle" dominant-baseline="central" class="mono">2</text>
<rect class="box" x="140" y="82" width="14" height="26"/>
<line class="arw" x1="147" y1="95" x2="170.0" y2="95.0"/>
<polygon class="ah" points="179.0,95.0 170.0,100.0 170.0,90.0"/>
<rect class="fb" x="180" y="82" width="40" height="26" rx="4"/>
<text x="200" y="95" text-anchor="middle" dominant-baseline="central" class="mono">12</text>
<rect class="box" x="220" y="82" width="14" height="26"/>
<line class="arw" x1="227" y1="95" x2="250.0" y2="95.0"/>
<polygon class="ah" points="259.0,95.0 250.0,100.0 250.0,90.0"/>
<rect class="fb" x="260" y="82" width="40" height="26" rx="4"/>
<text x="280" y="95" text-anchor="middle" dominant-baseline="central" class="mono">7</text>
<rect class="box" x="300" y="82" width="14" height="26"/>
<line class="dash" x1="302" y1="106" x2="312" y2="84"/>
<text x="24" y="129" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="34" y="114" width="40" height="30"/>
<line class="dash" x1="40" y1="138" x2="68" y2="120"/>
<text x="24" y="163" text-anchor="end" dominant-baseline="central" class="sm mono">4</text>
<rect class="box" x="34" y="148" width="40" height="30"/>
<line class="dash" x1="40" y1="172" x2="68" y2="154"/>
<text x="220" y="140" text-anchor="middle" dominant-baseline="central" class="sm">新的 key 插在串列最前面：O(1)</text>
</svg>
<figcaption>M＝5，依序插入 7、12、2、10、15：撞在同一格的 key 串成一條，表永遠不會「滿」</figcaption>
</figure>

**simple uniform hashing（簡單均勻雜湊）假設**：每個 key **等機率**落在 m 格中的任一格，而且跟其他 key 落在哪裡**無關**。

在這個假設下，n 個 key、m 格，每條串列平均長 $\alpha=\frac nm$（load factor）：

| 搜尋 | 要做什麼 | 平均時間 |
|---|---|---|
| 失敗（找不到） | 算出格子，把那一整條串列走完 | $\Theta(1+\alpha)$ |
| 成功（找得到） | 平均走到串列的一半 | $\Theta(1+\frac\alpha2)$，也是 $\Theta(1+\alpha)$ |

$1$ 是算雜湊值的時間，$\alpha$ 是走串列的時間。只要 m 跟 n 成正比，$\alpha$ 是常數，搜尋就是 $O(1)$。

#### universal hashing：隨機挑雜湊函數

任何一個**固定**的雜湊函數，都有人能故意挑一堆 key 讓它們全部撞在同一格，變成 $O(n)$。解法是準備一**族**雜湊函數 $\mathcal H$，每次執行時**隨機挑一個**。

**universal**：對任何兩個不同的 key $x\ne y$，隨機挑一個 $h\in\mathcal H$，撞在一起的機率 $\Pr[h(x)=h(y)]\le\frac1m$。

常見的一族：$h_{a,b}(k)=((ak+b)\bmod p)\bmod m$，p 是比所有 key 大的質數，a、b 隨機挑。

#### perfect hashing：最壞也是 $O(1)$

key 的集合**固定不變**（例如程式語言的保留字）時，可以做到最壞情況 $O(1)$ 的搜尋：

1. 第一層：用 universal hashing 把 n 個 key 分到 n 格。
2. 第二層：第 j 格有 $n_j$ 個 key，就給它一個大小 $n_j^2$ 的小表，再挑一個雜湊函數讓這 $n_j$ 個 key **完全不碰撞**（下面 [105 Q5(1)](#ex-105-q5-1) 證明隨機挑成功的機率超過一半，試幾次就成功）。

總空間期望值仍然是 $O(n)$，每次搜尋只算兩次雜湊。

#### 用在認證的雜湊函數

密碼學用的雜湊函數（例如 SHA-256）把任意長的訊息壓成固定長度的摘要，還要滿足：

- **單向（one-way）**：知道 $h(m)$，很難找出 m。
- **抗碰撞（collision resistant）**：很難找到兩個不同的訊息 $m\ne m'$ 使 $h(m)=h(m')$。

所以傳訊息時附上摘要，對方重算一次比對，訊息被改過就對不上（搭配金鑰就是 [OS 6.2](os.html#u6-more) 的 MAC 和數位簽章）。

<div id="ex-104-q2-3"></div>

!!! example "104 Q2(3)（3%）"
    <div class="en-q" markdown="1">

    2\. **[Basic Data Structures: 10%]**

    <div class="dim" markdown="1">

    (1) From the viewpoint of an operating system, please give practical applications of using a stack, queue, and linked list. (3%)

    (2) Given a prefix expression “+ + (2) × (3) (4) × + × (5) (6) (7) (8)”, please convert it to the infix expression and calculate the result. (2%)

    </div>

    (3) What is the assumption of simple uniform hashing? Under this assumption, given a hash table with $m$ slots that stores $n$ elements, what is the expected time taken by an unsuccessful search when the hash collisions are resolved by chaining? (3%)

    <div class="dim" markdown="1">

    (4) Please explain the property of a binary search tree. (2%)

    </div>

    </div>

    **這題在問什麼**　104 Q2 是四小題基本資料結構，這裡是 (3)：什麼是 simple uniform hashing（簡單均勻雜湊）假設？在這個假設下，有 $m$ 格（slot）的雜湊表放了 $n$ 個元素，碰撞用 chaining 解決，一次失敗的搜尋（unsuccessful search，要找的 key 不在表裡）平均要多久（expected time）？(1)、(2) 在 [3.5](#ex-104-q2-2)，(4) 是 [3.0](#u3-0) 的 BST 性質。

    **怎麼解**　先寫出假設的兩個重點：等機率、互相獨立。再算時間：失敗的搜尋要把那一格的串列整條走完，串列的平均長度就是 load factor $\alpha=\frac nm$。

    **詳解**

    - **假設**：每個 key **等機率**被雜湊到 $m$ 格中的任何一格，而且跟其他 key 落在哪一格**無關**。
    - **失敗的搜尋：$\Theta(1+\alpha)$，$\alpha=\frac nm$**。算雜湊值要 $O(1)$；要確定 key 不在，得把那一格的串列整條走完。$n$ 個 key 平均分到 $m$ 格，每條串列平均長 $\alpha$，所以期望時間是 $\Theta(1+\alpha)$。
    - $m$ 跟 $n$ 成正比時（例如 $m=n$），$\alpha$ 是常數，失敗的搜尋也只要 $O(1)$。

<div class="vq" data-qid="v-104-q2-3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q2(3).** 同樣是雜湊的期望搜尋時間，改成開放定址（open addressing）。另外 [4.5 考古變化 2](#q-u4-exam-2) 也改自這題。

<div class="en-q" markdown="1">

Assume uniform hashing (every probe sequence is equally likely) in an open-addressing hash table with load factor $\alpha=n/m<1$. The expected number of probes is at most $\dfrac1{1-\alpha}$ for an unsuccessful search and at most $\dfrac1\alpha\ln\dfrac1{1-\alpha}$ for a successful search.

(a) Compute both bounds for $\alpha=0.5$ and for $\alpha=0.9$.

(b) Why can $\alpha$ never exceed 1 for open addressing, while it can for chaining?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　把 $\alpha$ 代進公式。失敗的搜尋要一直探測到空格為止；每次探測碰到被佔的格子的機率大約是 $\alpha$，所以期望次數是 $1+\alpha+\alpha^2+\cdots=\frac1{1-\alpha}$。

    **詳解**

    **(a)**

    | $\alpha$ | 失敗 $\frac1{1-\alpha}$ | 成功 $\frac1\alpha\ln\frac1{1-\alpha}$ |
    |---|---|---|
    | 0.5 | 2 | $2\ln2\approx1.39$ |
    | 0.9 | 10 | $\frac{10}9\ln10\approx2.56$ |

    表越滿，失敗的搜尋越慢：$\alpha$ 從 0.5 變成 0.9，失敗的搜尋從 2 次變成 10 次。所以開放定址的表通常在 $\alpha$ 超過 0.5～0.75 時就重新配置一個更大的表（rehash）。

    **(b)** 開放定址每一格只放一個 key，$n$ 個 key 至少要 $n$ 格，所以 ${\alpha=n/m\le1}$。chaining 每一格掛一條串列，可以放任意多個，$\alpha$ 大於 1 只是串列平均比較長（平均 $\alpha$ 個）。

    **答案**：(a) $\alpha=0.5$：失敗 2 次、成功約 1.39 次；$\alpha=0.9$：失敗 10 次、成功約 2.56 次；(b) 開放定址一格只放一個 key。

</div>

<div id="ex-105-q5-1"></div>

!!! example "105 Q5(1)（5%）"
    <div class="en-q" markdown="1">

    5\. **[Hash and Heap: 10%]**

    (1) Supposing that we store $n$ keys in a hash table with size of $n^2$ by a universal hash function, prove that the collision probability is less than 0.5. (5%)

    <div class="dim" markdown="1">

    (2) Given a binomial heap below, please show the result of extracting the node with minimum key. (5%)

    </div>

    </div>

    **這題在問什麼**　用 universal hash function 把 $n$ 個 key 放進大小 $n^2$ 的雜湊表，證明「發生碰撞」（至少有兩個 key 撞在同一格）的機率小於 0.5。prove 是證明，要寫出推導。(2) 的 binomial heap 圖和解法在 [7.3](#ex-105-q5-2)。

    **怎麼解**　universal 的定義：任兩個不同的 key 撞在一起的機率最多 $\frac1m$。先算「平均有幾對 key 撞在一起」（期望值），再說明期望值小於 $\frac12$ 時，至少撞一次的機率也小於 $\frac12$。

    **詳解**　$n$ 個 key 共有 $\binom n2$ 對。表的大小 $m=n^2$，由 universal 的定義，每一對碰撞的機率最多 $\frac1{n^2}$。令 $X$ ＝ 碰撞的對數，期望值是每一對碰撞機率的總和：

    $$E[X]\le\binom n2\cdot\frac1{n^2}=\frac{n(n-1)}{2n^2}<\frac12$$

    **為什麼這樣就夠**：$X$ 是非負整數，只要有碰撞，$X$ 至少是 1，所以 $E[X]\ge1\cdot\Pr[X\ge1]$（這就是 Markov 不等式）。因此

    $$\Pr[X\ge1]\le E[X]<\frac12$$

    也就是至少發生一次碰撞的機率小於 0.5。∎

    這就是 perfect hashing 第二層用大小 $n_j^2$ 的表的原因：隨機挑一個雜湊函數，超過一半的機會完全不碰撞，平均試不到兩次就成功。

<div class="vq" data-qid="v-105-q5-1" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q5(1).** 同樣是 universal hashing 的碰撞機率，反過來問表要多大。另外 [4.5 考古變化 3](#q-u4-exam-3) 也改自這題。

<div class="en-q" markdown="1">

$n=100$ keys are stored in a hash table of size $m$ with a hash function chosen at random from a universal family, so that any two distinct keys collide with probability at most $1/m$. How large must $m$ be so that the expected number of colliding pairs is at most 0.1? With such an $m$, give an upper bound on the probability that at least one collision occurs.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣：碰撞的對數 $X$ 的期望值 ＝ 每一對碰撞機率的總和 ≤ $\binom n2\cdot\frac1m$。再用「$X$ 是非負整數，$\Pr[X\ge1]\le E[X]$」。

    **詳解**　100 個 key 有 ${\binom{100}2=4950}$ 對：

    $$E[X]\le\frac{4950}m\le0.1\quad\Longrightarrow\quad m\ge49500$$

    表至少要 **49,500** 格。這時

    $$\Pr[\text{至少一次碰撞}]=\Pr[X\ge1]\le E[X]\le0.1$$

    也就是至少有 90% 的機會完全沒有碰撞。原題用 $m=n^2=10000$ 格，保證的是碰撞機率小於 0.5；要把保證降到 0.1，表要再大 5 倍左右。

    **答案**：$m\ge49{,}500$；至少一次碰撞的機率不超過 0.1。

</div>

<div id="ex-103-q9"></div>

!!! example "103 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. **Hash Functions (10%):**

    (1) (4%) What are the two major characteristics of hash functions to make them be widely adopted in authentication applications?

    (2) (4%) What is a hash collision? How can you solve this problem by chaining?

    (3) (2%) What is a perfect hashing?

    </div>

    **這題在問什麼**　三小題觀念：(1) 雜湊函數被廣泛用在認證（authentication，確認訊息沒被改過、確認是誰傳的），靠的是哪兩個主要特性（characteristics）？(2) 什麼是雜湊碰撞（hash collision）？怎麼用 chaining 解決？(3) 什麼是 perfect hashing？

    **怎麼解**　(1) 是密碼學用的雜湊函數，見上面「用在認證的雜湊函數」。(2)、(3) 是上面 chaining 和 perfect hashing 的定義，用自己的話寫出來，附一個小例子最清楚。

    **詳解**

    1. **單向（one-way）**：從摘要 $h(m)$ 推不回原本的訊息 $m$。**抗碰撞（collision resistant）**：很難找到兩個不同的訊息 $m\ne m'$ 使 $h(m)=h(m')$，所以訊息被改過，摘要一定對不上。
    2. **碰撞**：兩個不同的 key 算出同一個雜湊值，要放進同一格。**chaining**：每一格掛一條 linked list，撞在同一格的 key 都串在那條串列上（像上圖 $M=5$ 時，7、12、2 都串在第 2 格）；搜尋時先算出格子，再走那一條串列。
    3. **perfect hashing**：key 的集合固定不變時，用兩層雜湊：第一層把 key 分到 $n$ 格，第二層每一格用大小 $n_j^2$ 的小表，挑一個讓這 $n_j$ 個 key 完全不碰撞的雜湊函數。最壞情況搜尋也只要 $O(1)$（算兩次雜湊），總空間期望值仍是 $O(n)$。

<div class="vq" data-qid="v-103-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q9.** 同樣是用 chaining 解決碰撞，改成實際插入，算 load factor 和平均比較次數。另外 [4.5 考古變化 4](#q-u4-exam-4) 也改自這題。

<div class="en-q" markdown="1">

A hash table with $m=7$ buckets uses $h(k)=k\bmod7$ and resolves collisions by chaining; a new key is inserted at the **front** of its list.

(a) Insert 15, 22, 9, 30, 4, 18, 25, 6 and draw the lists.

(b) What is the load factor?

(c) If each key is searched for once, what is the average number of key comparisons in a successful search?

(d) How many key comparisons does an unsuccessful search for 11 need?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　新的 key 插在串列最前面，所以後插入的排在前面。成功的搜尋要比到那個 key 為止；失敗的搜尋要把那一格的串列整條比完。

    **詳解**

    **(a)** 15、22 → 1；9、30 → 2；4、18、25 → 4；6 → 6：

    ```text
    [1] → 22 → 15
    [2] → 30 → 9
    [4] → 25 → 18 → 4
    [6] → 6
    ```

    **(b)** ${\alpha=8/7\approx1.14}$。chaining 的 load factor 可以大於 1。

    **(c)** 每個 key 在串列裡的位置就是它的比較次數：22、30、25、6 各 1 次；15、9、18 各 2 次；4 是 3 次。共 ${4\cdot1+3\cdot2+3=13}$ 次，平均 ${13\div8=1.625}$ 次。

    **(d)** 11 → 第 4 格，要把 25、18、4 都比完才知道不在，**3 次**。

    我用程式照同樣的規則插入、算比較次數，結果一樣。

    **答案**：(a) [1] 22→15、[2] 30→9、[4] 25→18→4、[6] 6；(b) 8/7；(c) 13/8 ＝ 1.625 次；(d) 3 次。

</div>

#### open addressing 要探測幾次

假設每個 key 的探測順序都是隨機的（uniform hashing），load factor $\alpha<1$：

| 搜尋 | 平均探測次數最多 | $\alpha=0.5$ | $\alpha=0.75$ | $\alpha=0.9$ |
|---|---|---|---|---|
| 失敗 | $\frac1{1-\alpha}$ | 2 | 4 | 10 |
| 成功 | $\frac1\alpha\ln\frac1{1-\alpha}$ | 1.39 | 1.85 | 2.56 |

**失敗的直覺**：每探測一格，有 $\alpha$ 的機率是佔用的、要繼續。第 1 次一定要探測，要探測第 2 次的機率是 $\alpha$、第 3 次是 $\alpha^2$……加起來 $1+\alpha+\alpha^2+\cdots=\frac1{1-\alpha}$。$\alpha$ 接近 1 時急速變大，所以 open addressing 的表不能放太滿。

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 用 chaining，m ＝ 100 格放 n ＝ 300 個 key，在 simple uniform hashing 下，失敗的搜尋平均要走多長的串列？

1. 1
2. 3
3. 300
4. 100

??? quiz "看解析"
    **B. 3**。load factor $\alpha=\frac{300}{100}=3$，失敗的搜尋要把一整條串列走完，平均長度就是 3。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** universal hashing 為什麼要「隨機挑」雜湊函數？

1. 讓雜湊值更大
2. 讓每次執行結果都一樣
3. 讓別人沒辦法事先挑出一組會全部碰撞的 key
4. 讓表的大小可以變小

??? quiz "看解析"
    **C**。固定的雜湊函數一定有一組「最壞的 key」。隨機挑的話，攻擊者不知道會用哪一個，任何一組 key 的期望表現都很好。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 用來檢查訊息有沒有被竄改的雜湊函數，最重要的性質是？

1. 很難找到兩個不同的訊息有相同的雜湊值
2. 雜湊值越長越好
3. 計算要很慢
4. 雜湊值要能還原出訊息

??? quiz "看解析"
    **A**。抗碰撞：如果找得到另一個訊息有同樣的摘要，攻擊者就能換掉訊息而不被發現。D 剛好相反，雜湊函數應該是單向的。

</div>

**W-1.** 105 Q5(1) 的證明裡，為什麼「碰撞次數的期望值小於 1/2」就能推出「發生碰撞的機率小於 1/2」？

??? quiz "看參考答案"
    碰撞次數 X 只能是 0, 1, 2, …。$E[X]=\sum_k k\Pr[X=k]\ge\sum_{k\ge1}\Pr[X=k]=\Pr[X\ge1]$，因為每個 $k\ge1$ 時 $k\Pr[X=k]\ge\Pr[X=k]$。所以 $\Pr[X\ge1]\le E[X]<\frac12$（這就是 Markov 不等式）。

### 4.3 觀念小考 {#u4-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** open addressing 刪除一個 key 時，為什麼不能直接把格子清空？

1. 會浪費空間
2. 雜湊函數會跟著改變
3. 之後的搜尋走到空格就停，找不到排在後面的 key
4. load factor 會變大

??? quiz "看解析"
    **C**。空格的意思是「路線到這裡就結束」。直接清空會切斷其他 key 的探測路線，所以要標成「已刪除」，搜尋時跳過、插入時可以重用。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** quadratic probing 的 secondary clustering 是指？

1. $h(k)$ 相同的 key，探測路線完全一樣
2. 被佔的格子連成一大塊
3. 所有 key 的雜湊值都一樣
4. 表滿了插不進去

??? quiz "看解析"
    **A**。探測位置只跟 $h(k)$ 和 $i$ 有關，起點一樣的 key 就走同一條路。B 是 linear probing 的 primary clustering。double hashing 的步伐 $h_2(k)$ 跟 key 有關，兩種都能避開。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 用除法 $h(k)=k\bmod M$，$M$ 選哪一個比較好？

1. 64
2. 100
3. 128
4. 97

??? quiz "看解析"
    **D**。97 是質數，又不靠近 2 的次方。64、128 只看 key 的最低 6、7 個位元；100 只看最後兩位十進位數字，其他部分完全沒用到。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** open addressing（uniform hashing 假設），load factor 0.75 時，失敗的搜尋平均最多探測幾次？

1. 1.33
2. 4
3. 0.75
4. 3

??? quiz "看解析"
    **B**。$\frac1{1-\alpha}=\frac1{0.25}=4$。A 是 $\frac1\alpha$，不是這個公式。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** $M=7$、quadratic probing、$h(k)=k\bmod7$，依序插入 14、21、7、28，28 放在哪一格？

1. 3
2. 0
3. 2
4. 5

??? quiz "看解析"
    **C**。四個都算到 0。14 放 0；21 探測 0、1 → 1；7 探測 0、1、4 → 4；28 探測 0、1、4，再來是 $9\bmod7=2$，空的 → **2**。A 是用 linear probing 的答案。

</div>

**W-1.** $M=7$、$h(k)=k\bmod7$、linear probing，依序插入 15、8、22、4，再刪除 8。(a) 用「已刪除」標記時，搜尋 22 會探測哪些格子？(b) 接著插入 29，放在哪一格？(c) 如果刪除時直接清空，搜尋 22 會怎樣？

??? quiz "看參考答案"
    **插入**：15 → 1；8 → 1 被佔 → 2；22 → 1、2 被佔 → 3；4 → 4。

    - **(a) 探測 1、2、3**：1 是 15，不是；2 是已刪除，繼續；3 找到 22。
    - **(b) 放在 2**：$29\bmod7=1$，1 被佔；2 是已刪除，可以重用。（嚴格來說要先確定 29 不在表裡：沿路線找到空格 5 才確定，再放回第一個已刪除的格子 2。）
    - **(c) 找不到**：1 是 15；2 是空格，搜尋停下來，回答「22 不在表裡」，錯了。

**W-2.** $M=5$、chaining、$h(k)=k\bmod5$，依序插入 3、8、13、4、9、20（新的插在串列最前面）。每個 key 被找的機率一樣時，成功的搜尋平均比較幾次？要找的 key 平均落在 5 格中任一格時，失敗的搜尋平均比較幾次？

??? quiz "看參考答案"
    **表**：第 0 格 20；第 3 格 13 → 8 → 3；第 4 格 9 → 4；第 1、2 格空的。

    - **成功（平均 $\frac{10}6\approx1.67$ 次）**：13、9、20 各比 1 次，8、4 各 2 次，3 要 3 次，共 10 次。
    - **失敗（平均 $\frac65=1.2$ 次）**：落在第 0、1、2、3、4 格，要把整條串列比完：1、0、0、3、2 次，平均 1.2，剛好等於 $\alpha=\frac65$，跟 [4.2](#u4-theory) 的 $\Theta(1+\alpha)$ 一致。

### 4.4 換數字練習 {#u4-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：開放定址的插入

**做法**：先算 $h(k)$；被佔用就照公式算第 1、2、3… 次探測，直到空格。每遇到一個佔用的格子算一次碰撞（[4.1](#u4-1)）。

**P-1.** 表大小 $M=10$、$h(k)=k\bmod 10$，用 linear probing 依序插入 89, 18, 49, 58, 69。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h(k)+i)\bmod 10$。

    | key | $h(k)$ | 探測 | 放在 |
    |---|---|---|---|
    | 89 | 9 | 9 | 9 |
    | 18 | 8 | 8 | 8 |
    | 49 | 9 | 9 佔用 → 0 | 0 |
    | 58 | 8 | 8 佔用 → 9 佔用 → 0 佔用 → 1 | 1 |
    | 69 | 9 | 9 佔用 → 0 佔用 → 1 佔用 → 2 | 2 |

    **答案**：[0]=49、[1]=58、[2]=69、[8]=18、[9]=89，其他是空的；共碰撞 **7** 次。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `89,18,49,58,69`、M ＝ 10，碰撞時選 linear probing。


**P-2.** 表大小 $M=11$、$h(k)=k\bmod 11$，用 linear probing 依序插入 26, 42, 5, 44, 92, 59, 40, 36, 12。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h(k)+i)\bmod 11$。

    | key | $h(k)$ | 探測 | 放在 |
    |---|---|---|---|
    | 26 | 4 | 4 | 4 |
    | 42 | 9 | 9 | 9 |
    | 5 | 5 | 5 | 5 |
    | 44 | 0 | 0 | 0 |
    | 92 | 4 | 4 佔用 → 5 佔用 → 6 | 6 |
    | 59 | 4 | 4 佔用 → 5 佔用 → 6 佔用 → 7 | 7 |
    | 40 | 7 | 7 佔用 → 8 | 8 |
    | 36 | 3 | 3 | 3 |
    | 12 | 1 | 1 | 1 |

    **答案**：[0]=44、[1]=12、[3]=36、[4]=26、[5]=5、[6]=92、[7]=59、[8]=40、[9]=42，其他是空的；共碰撞 **6** 次。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `26,42,5,44,92,59,40,36,12`、M ＝ 11，碰撞時選 linear probing。


**P-3.** 表大小 $M=10$、$h(k)=k\bmod 10$，用 quadratic probing 依序插入 89, 18, 49, 58, 69。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h(k)+i^2)\bmod 10$。

    | key | $h(k)$ | 探測 | 放在 |
    |---|---|---|---|
    | 89 | 9 | 9 | 9 |
    | 18 | 8 | 8 | 8 |
    | 49 | 9 | 9 佔用 → 0 | 0 |
    | 58 | 8 | 8 佔用 → 9 佔用 → 2 | 2 |
    | 69 | 9 | 9 佔用 → 0 佔用 → 3 | 3 |

    **答案**：[0]=49、[2]=58、[3]=69、[8]=18、[9]=89，其他是空的；共碰撞 **5** 次。

    58 和 69 跳 1、4 格就跳開了，不像 linear probing 一格一格往下擠。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `89,18,49,58,69`、M ＝ 10，碰撞時選 quadratic probing。


**P-4.** 表大小 $M=11$、$h(k)=k\bmod 11$，用 quadratic probing 依序插入 14, 25, 3, 36, 47, 9。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h(k)+i^2)\bmod 11$。

    | key | $h(k)$ | 探測 | 放在 |
    |---|---|---|---|
    | 14 | 3 | 3 | 3 |
    | 25 | 3 | 3 佔用 → 4 | 4 |
    | 3 | 3 | 3 佔用 → 4 佔用 → 7 | 7 |
    | 36 | 3 | 3 佔用 → 4 佔用 → 7 佔用 → 1 | 1 |
    | 47 | 3 | 3 佔用 → 4 佔用 → 7 佔用 → 1 佔用 → 8 | 8 |
    | 9 | 9 | 9 | 9 |

    **答案**：[1]=36、[3]=14、[4]=25、[7]=3、[8]=47、[9]=9，其他是空的；共碰撞 **10** 次。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `14,25,3,36,47,9`、M ＝ 11，碰撞時選 quadratic probing。


**P-5.** 表大小 $M=10$、$h_1(k)=k\bmod 10$，用 double hashing（$h_2(k)=7-(k\bmod 7)$）依序插入 89, 18, 49, 58, 69。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h_1(k)+i\cdot h_2(k))\bmod 10$。

    | key | $h_1(k)$ | $h_2(k)$ | 探測 | 放在 |
    |---|---|---|---|---|
    | 89 | 9 | 2 | 9 | 9 |
    | 18 | 8 | 3 | 8 | 8 |
    | 49 | 9 | 7 | 9 佔用 → 6 | 6 |
    | 58 | 8 | 5 | 8 佔用 → 3 | 3 |
    | 69 | 9 | 1 | 9 佔用 → 0 | 0 |

    **答案**：[0]=69、[3]=58、[6]=49、[8]=18、[9]=89，其他是空的；共碰撞 **3** 次。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `89,18,49,58,69`、M ＝ 10，碰撞時選 double hashing、R ＝ 7。


**P-6.** 表大小 $M=13$、$h_1(k)=k\bmod 13$，用 double hashing（$h_2(k)=7-(k\bmod 7)$）依序插入 18, 41, 22, 44, 59, 32, 31, 73。最後的表是什麼？總共碰撞幾次？

??? quiz "看完整解答"
    第 $i$ 次探測的位置是 $(h_1(k)+i\cdot h_2(k))\bmod 13$。

    | key | $h_1(k)$ | $h_2(k)$ | 探測 | 放在 |
    |---|---|---|---|---|
    | 18 | 5 | 3 | 5 | 5 |
    | 41 | 2 | 1 | 2 | 2 |
    | 22 | 9 | 6 | 9 | 9 |
    | 44 | 5 | 5 | 5 佔用 → 10 | 10 |
    | 59 | 7 | 4 | 7 | 7 |
    | 32 | 6 | 3 | 6 | 6 |
    | 31 | 5 | 4 | 5 佔用 → 9 佔用 → 0 | 0 |
    | 73 | 8 | 4 | 8 | 8 |

    **答案**：[0]=31、[2]=41、[5]=18、[6]=32、[7]=59、[8]=73、[9]=22、[10]=44，其他是空的；共碰撞 **3** 次。

    用動畫對答案：在 [4.1 的動畫](#u4-1) 填 key `18,41,22,44,59,32,31,73`、M ＝ 13，碰撞時選 double hashing、R ＝ 7。


### 4.5 考古題變化題 {#u4-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 Q7](#ex-115-q7)・換數字）表的大小 $M=13$，double hashing：$h_1=k\bmod13$、$h_2=7-(k\bmod7)$，第 $i$ 次探測的位置是 $(h_1+i\cdot h_2)\bmod13$。依序插入 18, 41, 22, 44, 59, 32, 31, 73，每個 key 放在哪？

??? quiz "看完整解答"
    - **跟原題差在哪**：表變大、key 變多，會出現探測兩次以上的情況（31）。
    - **逐一插入**：

        | key | $h_1$ | $h_2$ | 探測 | 放在 |
        |---|---|---|---|---|
        | 18 | 5 | 3 | 5 | 5 |
        | 41 | 2 | 1 | 2 | 2 |
        | 22 | 9 | 6 | 9 | 9 |
        | 44 | 5 | 5 | 5 佔用 → 10 | 10 |
        | 59 | 7 | 4 | 7 | 7 |
        | 32 | 6 | 3 | 6 | 6 |
        | 31 | 5 | 4 | 5 佔用 → 9 佔用 → 0 | 0 |
        | 73 | 8 | 4 | 8 | 8 |

    - **31 怎麼來的**：$h_1=5$ 被 18 佔了；$h_2=7-3=4$，下一個是 9，被 22 佔了；再下一個是 $5+2\times4=13\equiv0$，空的。
    - **為什麼 $h_2$ 不能是 0**：$h_2=0$ 會一直探測同一格。這裡 $7-(k\bmod7)$ 的範圍是 1～7，永遠不是 0；而 13 是質數，任何 $h_2$ 都能走遍整張表。

    我用程式照同樣的公式插入過，每個 key 的位置都一樣。


**考古變化 2.**（改自 [104 Q2(3)](#ex-104-q2-3)・量化）用 chaining，表有 $m=1000$ 格，放了 $n=2000$ 個 key（simple uniform hashing）。(a) 失敗的搜尋平均要檢查幾個元素？(b) 成功的搜尋呢？(c) 想讓失敗的搜尋平均只檢查 0.5 個元素，表至少要幾格？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說出 $\Theta(1+\alpha)$；這題代數字，並反過來問表的大小。
    - **load factor**：$\alpha=\frac nm=2$。
    - **(a)**：失敗的搜尋要把那一格的串列整條走完，平均長度 $\alpha$：檢查 **2 個**元素（加上算雜湊值，$\Theta(1+\alpha)$）。
    - **(b)**：成功的搜尋平均檢查 $1+\frac{\alpha}{2}-\frac{\alpha}{2n}\approx$ **2 個**元素（要找的那個 key 平均排在串列中間，再加上它自己）。
    - **(c)**：要 $\alpha=\frac{2000}{m}\le0.5$，$m\ge$ **4000** 格。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 [105 Q5(1)](#ex-105-q5-1)・改條件）用 universal hashing 把 $n$ 個 key 放進表裡。(a) 表的大小是 $2n^2$ 時，至少發生一次碰撞的機率上限是多少？(b) 表的大小只有 $n$ 時，碰撞的對數期望值是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題表的大小是 $n^2$、上限 $\frac12$；這題換兩種大小，看出表越大越不容易碰撞。
    - **共同的步驟**：$n$ 個 key 有 $\binom n2$ 對，universal 保證每一對碰撞的機率 $\le\frac1m$；令 $X$ 是碰撞的對數，$E[X]\le\binom n2\cdot\frac1m$。
    - **(a)** $m=2n^2$：$E[X]\le\frac{n(n-1)}{2}\cdot\frac{1}{2n^2}<\frac14$。由 Markov 不等式，$\Pr[X\ge1]\le E[X]<$ **$\frac14$**。
    - **(b)** $m=n$：$E[X]\le\frac{n(n-1)}{2}\cdot\frac1n=$ **$\frac{n-1}{2}$**，幾乎一定會碰撞，只能用 chaining 處理。
    - **用途**：perfect hashing 的第二層選平方大小，就是為了讓「完全不碰撞」的機率夠高，試幾次就找得到。


**考古變化 4.**（改自 [103 Q9](#ex-103-q9)・延伸）用 linear probing（$h(k)=k\bmod10$）依序插入 5、15、25。如果刪除 15 時直接把那一格清空，接著搜尋 25 會發生什麼事？應該怎麼刪除？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問 chaining 怎麼解決碰撞；這題換成 open addressing，看它刪除時的麻煩。
    - **插入**：5 放在第 5 格；15 撞到第 5 格，往後放第 6 格；25 撞到第 5、6 格，放第 7 格。
    - **直接清空第 6 格**：搜尋 25 時從第 5 格開始，不是 25；第 6 格是空的，就以為「25 不在表裡」而停下來。但 25 明明在第 7 格，**找不到了**。
    - **正確做法**：刪除時不清空，而是標成 **DELETED**（墓碑）。搜尋時遇到 DELETED 繼續往下找；插入時可以把新 key 放進 DELETED 的格子。
    - **代價**：DELETED 一多，搜尋變慢，所以刪除很多的情況比較適合 chaining。

    我用程式模擬過：直接清空之後，搜尋 25 會回報找不到。


### 單元 4 小考 {#u4-quiz}

**4-1.** $M=7$、linear probing、$h=k\bmod7$，插入 10, 3, 17, 24 的結果？

??? quiz "看答案"
    先算 $h$：$10\bmod7=3$、$3\bmod7=3$、$17\bmod7=3$、$24\bmod7=3$，四個全部撞在 3。

    | key | $h$ | 探測 | 放在 |
    |---|---|---|---|
    | 10 | 3 | 3 空 | 3 |
    | 3 | 3 | 3 佔 → 4 空 | 4 |
    | 17 | 3 | 3、4 佔 → 5 空 | 5 |
    | 24 | 3 | 3、4、5 佔 → 6 空 | 6 |

    結果 **`[3]=10, [4]=3, [5]=17, [6]=24`**。被佔的區塊越長，後面的 key 走越久，這就是 primary clustering。

**4-2.** $M=13$、$h_1=k\bmod13$、$h_2=7-(k\bmod7)$，插入 18, 41, 22, 44, 59, 32？

??? quiz "看答案"
    | key | $h_1=k\bmod13$ | 探測 | 放在 |
    |---|---|---|---|
    | 18 | $18-13=5$ | 空 | 5 |
    | 41 | $41-39=2$ | 空 | 2 |
    | 22 | $22-13=9$ | 空 | 9 |
    | 44 | $44-39=5$ | 5 被 18 佔；$h_2=7-(44\bmod7)=7-2=5$，$(5+5)\bmod13=10$ 空 | 10 |
    | 59 | $59-52=7$ | 空 | 7 |
    | 32 | $32-26=6$ | 空 | 6 |

    結果 **`[2]=41, [5]=18, [6]=32, [7]=59, [9]=22, [10]=44`**。可以把數字填進上面的動畫（M 改 13）檢查。

## 單元 5：圖 {#u5}

### 5.0 觀念課：用最少的電線連起所有城市 {#u5-0}

#### 圖怎麼存

三個點 A、B、C，邊 A–B（權重 1）、B–C（權重 2）、A–C（權重 3）：

**鄰接矩陣**（$V\times V$ 的表，適合邊很多的圖）：

| | A | B | C |
|---|---|---|---|
| A | 0 | 1 | 3 |
| B | 1 | 0 | 2 |
| C | 3 | 2 | 0 |

**鄰接串列**（每個點只記鄰居，適合邊少的圖）：A: B(1), C(3)；B: A(1), C(2)；C: A(3), B(2)。

#### 最小生成樹（MST）

要用電線把所有城市連起來，總長度最短。**不需要環**（有環就能拆掉一條還是連通），所以答案一定是一棵樹，$V$ 個點用 $V-1$ 條邊。

上面三個點的 MST：A–B（1）＋ B–C（2），總長 3。A–C（3）會成環，不要。

**為什麼「挑最便宜的」是對的**：把點分成兩群，跨兩群的邊裡最便宜的那條，一定可以出現在某個 MST 裡（換成別的跨群邊只會更貴）。兩種演算法都是重複利用這件事：

- **Prim**：從一個點開始長大，每次加「樹內連到樹外最便宜的邊」。
- **Kruskal**：所有邊由便宜到貴排好，依序加入，**會成環的跳過**。

<figure class="fig">
<svg viewBox="0 0 360 206" role="img" aria-label="左邊一群 A、B、C，右邊一群 D、E。跨兩群的邊有 B–D 5、C–D 2、C–E 7，最便宜的是 C–D 2，它一定可以放進某個最小生成樹。">
<rect class="fc" x="8" y="22" width="150" height="160" rx="14"/>
<text x="83" y="12" text-anchor="middle" dominant-baseline="central" class="sm tc">第一群</text>
<rect class="fb" x="222" y="22" width="130" height="160" rx="14"/>
<text x="287" y="12" text-anchor="middle" dominant-baseline="central" class="sm tb">第二群</text>
<line class="arw" x1="58.4085" y1="65.8291" x2="105.592" y2="52.1709"/>
<line class="arw" x1="52.4703" y1="82.3796" x2="87.5297" y2="133.62"/>
<line class="arw" x1="116.432" y1="62.5695" x2="99.568" y2="131.431"/>
<line class="arw" x1="272.986" y1="83.2738" x2="299.014" y2="132.726"/>
<line class="ln" x1="134.833" y1="50.235" x2="251.167" y2="67.765"/>
<line class="arw-a" x1="109.694" y1="139.878" x2="252.306" y2="76.122"/>
<line class="ln" x1="111" y1="146" x2="291" y2="146"/>
<rect x="73" y="50" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="82" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect x="61" y="99" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="70" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect x="99" y="88" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="108" y="96" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect x="277" y="99" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="286" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect x="184" y="50" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="193" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect x="172" y="99" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="181" y="107" text-anchor="middle" dominant-baseline="central" class="sm mono ta">2</text>
<rect x="192" y="137" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="201" y="145" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<circle class="box" cx="44" cy="70" r="15"/>
<text x="44" y="70" text-anchor="middle" dominant-baseline="central" class="mono">A</text>
<circle class="box" cx="120" cy="48" r="15"/>
<text x="120" y="48" text-anchor="middle" dominant-baseline="central" class="mono">B</text>
<circle class="box" cx="96" cy="146" r="15"/>
<text x="96" y="146" text-anchor="middle" dominant-baseline="central" class="mono">C</text>
<circle class="box" cx="266" cy="70" r="15"/>
<text x="266" y="70" text-anchor="middle" dominant-baseline="central" class="mono">D</text>
<circle class="box" cx="306" cy="146" r="15"/>
<text x="306" y="146" text-anchor="middle" dominant-baseline="central" class="mono">E</text>
<text x="190" y="198" text-anchor="middle" dominant-baseline="central" class="sm">跨過去的邊：粗線；最便宜的是 C–D</text>
</svg>
<figcaption>不管怎麼分兩群，跨過去最便宜的那條邊都可以放進最小生成樹（這張圖的 MST 是 D–E、C–D、A–B、B–C，總權重 10）</figcaption>
</figure>

#### 最短路徑：Dijkstra

從起點出發，每次挑「目前離起點最近、還沒確定」的點，確定它的距離，再用它更新鄰居的距離。前提是**邊的權重不能是負的**，不然「已經確定的最短距離」可能被後來的負邊推翻。

**為什麼「目前最近的」可以直接確定**：假設 $u$ 是還沒確定的點裡距離最小的。任何其他走法要到 $u$，都得先經過某個還沒確定的點 $x$，光到 $x$ 就已經 $\ge d(u)$，邊又不是負的，後面只會更長。所以 $d(u)$ 不可能再變小。

**負的邊為什麼不行**：

<figure class="fig">
<svg viewBox="0 0 360 168" role="img" aria-label="有向圖：A 到 B 權重 2、A 到 C 權重 3、C 到 B 權重 −2。Dijkstra 從 A 出發，先把 B 確定成 2；但走 A→C→B 只要 3 + (−2) = 1，比較短。">
<line class="arw" x1="54.5907" y1="77.4342" x2="137.2" y2="40.3"/>
<polygon class="ah" points="144.5,37.0 139.0,44.4 135.4,36.2"/>
<rect x="91" y="49" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="100" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<line class="arw" x1="54.5907" y1="90.5658" x2="137.2" y2="127.7"/>
<polygon class="ah" points="144.5,131.0 135.4,131.8 139.0,123.6"/>
<rect x="91" y="103" width="18" height="16" rx="3" style="fill:var(--card)"/>
<text x="100" y="111" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<line class="arw-a" x1="160" y1="122" x2="160.0" y2="55.0"/>
<polygon class="ah-a" points="160.0,47.0 164.5,55.0 155.5,55.0"/>
<rect x="158" y="76" width="24" height="16" rx="3" style="fill:var(--card)"/>
<text x="170" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono ta">-2</text>
<circle class="box" cx="40" cy="84" r="15"/>
<text x="40" y="84" text-anchor="middle" dominant-baseline="central" class="mono">A</text>
<circle class="fa" cx="160" cy="30" r="15"/>
<text x="160" y="30" text-anchor="middle" dominant-baseline="central" class="mono">B</text>
<circle class="box" cx="160" cy="138" r="15"/>
<text x="160" y="138" text-anchor="middle" dominant-baseline="central" class="mono">C</text>
<text x="204" y="40" text-anchor="start" dominant-baseline="central" class="sm">Dijkstra：</text>
<text x="204" y="60" text-anchor="start" dominant-baseline="central" class="sm tt">先確定 B ＝ 2</text>
<text x="204" y="100" text-anchor="start" dominant-baseline="central" class="sm">其實：A→C→B</text>
<text x="204" y="120" text-anchor="start" dominant-baseline="central" class="sm ta">3 ＋（−2）＝ 1</text>
</svg>
<figcaption>B 一被確定就不再更新，後來發現的更短路線（經過負邊）就被漏掉了</figcaption>
</figure>

有負邊時要用 **Bellman–Ford**：每條邊反覆放鬆 $V-1$ 輪，$O(VE)$，還能偵測負環。

下面的動畫可以切換三種演算法。圖可以自己改（`A-B 4` 表示 A、B 之間有一條權重 4 的邊）：

<div class="viz" data-viz="graph" data-edges="A-B 3, A-C 1, B-C 1, B-D 2, C-D 6, C-E 4, D-E 1" data-algo="dijkstra" data-start="A"></div>

!!! key "圖的題目要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | BFS／DFS 順序 | BFS 用 queue 一層一層；DFS 一看到沒走過的鄰居就立刻走下去（[5.2](#u5-bfs)） |
    | Prim | 從起點長大，每次加「樹內連到樹外」最便宜的邊 |
    | Kruskal | 邊由小到大，會成環就跳過（用 union-find 判斷，[5.1](#u5-1)） |
    | Dijkstra | 每次確定「還沒確定的點裡距離最小」的那個，再更新它的鄰居；不能有負邊 |
    | 拓撲排序 | 一直拿掉入度 0 的點（[5.3](#u5-topo)） |
    | 複雜度 | 鄰接串列：BFS／DFS $O(V+E)$；heap 版 Prim、Dijkstra $O(E\log V)$；Kruskal $O(E\log E)$ |

    名詞對照：adjacency matrix／list（鄰接矩陣／串列）、minimum spanning tree（最小生成樹）、cut（切割）、shortest path（最短路徑）、topological sort（拓撲排序）、in-degree（入度）。

!!! read "還不懂？看別人怎麼講"
    - **動畫**：[VisuAlgo 最小生成樹（中文）](https://visualgo.net/zh/mst)：Kruskal 和 Prim 一步一步加邊，還有 Kruskal 為什麼正確的說明；[VisuAlgo 最短路徑](https://visualgo.net/en/sssp)：Dijkstra 的過程。

#### 換你試試

圖：A–B 4、A–C 1、B–C 2、B–D 5、C–D 8。

**T-1.** 從 A 開始用 Prim，依序加入哪些邊？總權重？

??? quiz "看答案"
    | 步驟 | 樹內 | 跨出去的邊 | 選 |
    |---|---|---|---|
    | 1 | A | AB 4、AC 1 | **AC 1** |
    | 2 | A, C | AB 4、CB 2、CD 8 | **CB 2** |
    | 3 | A, B, C | BD 5、CD 8 | **BD 5** |

    依序加入 A–C、C–B、B–D，總權重 $1+2+5=$ **8**。

**T-2.** 從 A 到 D 的最短路徑和距離？

??? quiz "看答案"
    Dijkstra，每一步確定一個點：

    | 步驟 | 確定 | 更新 | 距離 A, B, C, D |
    |---|---|---|---|
    | 0 | — | 起點 | 0, ∞, ∞, ∞ |
    | 1 | A（0） | B：0＋4＝4、C：0＋1＝1 | 0, 4, 1, ∞ |
    | 2 | C（1） | B：1＋2＝3 ＜ 4 更新、D：1＋8＝9 | 0, 3, 1, 9 |
    | 3 | B（3） | D：3＋5＝8 ＜ 9 更新 | 0, 3, 1, 8 |
    | 4 | D（8） | — | 0, 3, 1, 8 |

    最短路徑 **A → C → B → D**，距離 $1+2+5=$ **8**（A→B→D 是 9，A→C→D 也是 9）。

### 5.1 考古題與重點整理 {#u5-1}

| 演算法 | 用途 | 複雜度 |
|---|---|---|
| BFS／DFS | 走訪 | $O(V+E)$（adjacency list） |
| Prim | MST，從一點長出去 | binary heap ＋ adjacency list：$O(E\log V)$；陣列：$O(V^2)$ |
| Kruskal | MST，依邊權排序加邊，用 union-find 避免環 | $O(E\log E)$ |
| Dijkstra | 單源最短路徑（非負權） | binary heap：$O((V+E)\log V)$ |

**這些複雜度怎麼來的**（$V$ 個點、$E$ 條邊）：

- **BFS／DFS**：每個點進出一次（$V$），每條邊在鄰接串列裡被看一次（無向圖是兩次），合起來 $O(V+E)$。改用鄰接矩陣，每個點都要把整列 $V$ 格看完，變成 $O(V^2)$。
- **Prim**：用 binary heap 時，每條邊最多讓 heap 更新一次，每次 $O(\log V)$ → $O(E\log V)$。用陣列時每一步花 $O(V)$ 找最小、做 $V$ 步 → $O(V^2)$，邊很多（$E$ 接近 $V^2$）時陣列反而比較快。
- **Kruskal**：主要時間是把 $E$ 條邊排序，$O(E\log E)$。因為 $E\le V^2$，$\log E\le2\log V$，也可以寫成 $O(E\log V)$。
- **Dijkstra**：結構跟 Prim 一樣，只是 heap 裡放「到起點的距離」。

#### Kruskal 怎麼知道會不會成環：union-find

把已經連在一起的點看成一群，每群選一個代表（根）。

- **find(x)**：沿著「爸爸」指標一路往上走到根，就是 x 那一群的代表。
- **union(x, y)**：把一群的根接到另一群的根下面。
- **判斷成環**：考慮邊 (u, v) 時，find(u) ＝ find(v) 表示 u、v 已經連通，再加就成環，跳過；不然就加入，再 union(u, v)。

再加兩個技巧：**union by rank**（矮的樹接到高的樹下面）和 **path compression**（find 時把路上的點直接接到根），每次操作幾乎是常數時間，所以 Kruskal 的時間主要花在排序。

<div id="ex-115-q8"></div>

!!! example "115 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. Consider the adjacency matrix of an undirected graph as follows:

    | | A | B | C | D | E | F |
    |---|---|---|---|---|---|---|
    | **A** | 0 | 2 | 4 | 0 | 5 | 0 |
    | **B** | 2 | 0 | 1 | 9 | 0 | 7 |
    | **C** | 4 | 1 | 0 | 0 | 6 | 10 |
    | **D** | 0 | 9 | 0 | 0 | 0 | 8 |
    | **E** | 5 | 0 | 6 | 0 | 0 | 3 |
    | **F** | 0 | 7 | 10 | 8 | 3 | 0 |

    (a) (8%) Starting from vertex A, show the order in which the edges are added into the minimum spanning tree using Prim’s algorithm. Use the weight to represent edges in your answer.

    (b) (2%) Let $V$ and $E$ denote the number of vertices and edges in a graph, respectively. What is the time complexity of Prim’s algorithm when it is implemented using an adjacency list and a binary heap?

    </div>

    **這題在問什麼**　給一張無向圖（undirected graph）的鄰接矩陣（adjacency matrix）：第 X 列第 Y 欄的數字是邊 X–Y 的權重，0 表示沒有這條邊。(a) 從 A 開始用 Prim 演算法建最小生成樹（minimum spanning tree），依序寫出加進樹裡的邊，用權重代表邊。(b) $V$ 個點、$E$ 條邊，用鄰接串列（adjacency list）加 binary heap 實作 Prim，時間複雜度是多少？

    **怎麼解**　先把矩陣畫成圖：只看右上半，每條邊只出現一次。Prim 的樹一開始只有 A；每一步在「一端在樹內、一端在樹外」的邊裡選最小的加進去，6 個點要選 $V-1=5$ 條邊。

    **詳解**　矩陣裡的邊：AB 2、AC 4、AE 5、BC 1、BD 9、BF 7、CE 6、CF 10、DF 8、EF 3。

    <figure class="fig">
    <svg viewBox="0 0 360 240" role="img" aria-label="115 Q8 的鄰接矩陣畫成圖：A–B 2、A–C 4、A–E 5、B–C 1、B–D 9、B–F 7、C–E 6、C–F 10、D–F 8、E–F 3。粗線是 Prim 從 A 開始選到的 5 條邊。">
    <line class="la" x1="58.4" y1="109.6" x2="157.6" y2="42.4"/>
    <line class="ln" x1="61" y1="119.2" x2="155" y2="126.8"/>
    <line class="la" x1="53.8" y1="130.8" x2="96.2" y2="201.2"/>
    <line class="la" x1="170" y1="49" x2="170" y2="113"/>
    <line class="ln" x1="184" y1="39.5" x2="304" y2="86.5"/>
    <line class="ln" x1="176.2" y1="47.7" x2="245.8" y2="200.3"/>
    <line class="ln" x1="160.9" y1="139.9" x2="113.1" y2="202.1"/>
    <line class="ln" x1="180.4" y1="138.9" x2="241.6" y2="203.1"/>
    <line class="la" x1="310.9" y1="105.2" x2="259.1" y2="200.8"/>
    <line class="la" x1="119" y1="214" x2="237" y2="214"/>
    <text x="108" y="76" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
    <text x="108" y="123" text-anchor="middle" dominant-baseline="central" class="wt">4</text>
    <text x="75" y="166" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
    <text x="170" y="81" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="244" y="63" text-anchor="middle" dominant-baseline="central" class="wt">9</text>
    <text x="204.4" y="109.6" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="137" y="171" text-anchor="middle" dominant-baseline="central" class="wt">6</text>
    <text x="215.1" y="175.3" text-anchor="middle" dominant-baseline="central" class="wt">10</text>
    <text x="285" y="153" text-anchor="middle" dominant-baseline="central" class="wt on">8</text>
    <text x="178" y="214" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <circle class="box" cx="46" cy="118" r="15"/>
    <text x="46" y="118" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="170" cy="34" r="15"/>
    <text x="170" y="34" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="170" cy="128" r="15"/>
    <text x="170" y="128" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="318" cy="92" r="15"/>
    <text x="318" y="92" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="104" cy="214" r="15"/>
    <text x="104" y="214" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="252" cy="214" r="15"/>
    <text x="252" y="214" text-anchor="middle" dominant-baseline="central">F</text>
    </svg>
    <figcaption>粗線是 Prim 從 A 開始依序選到的 2、1、5、3、8，總權重 19</figcaption>
    </figure>

    從 A 開始，每一步的候選邊（一端在樹內、一端在樹外）：

    1. 樹內 {A}：候選 AB 2、AC 4、AE 5 → 選 **2**（A–B）。
    2. 樹內 {A, B}：候選 AC 4、AE 5、BC 1、BD 9、BF 7 → 選 **1**（B–C）。
    3. 樹內 {A, B, C}：AC 4 雖然最小，但 A、C 都已經在樹裡，加了會成環，不算候選；候選 AE 5、BD 9、BF 7、CE 6、CF 10 → 選 **5**（A–E）。
    4. 樹內 {A, B, C, E}：候選 BD 9、BF 7、CF 10、EF 3 → 選 **3**（E–F）。
    5. 樹內 {A, B, C, E, F}：只剩 D，候選 BD 9、DF 8 → 選 **8**（D–F）。

    - **(a)** 加入順序：**2, 1, 5, 3, 8**，總權重 19。
    - **(b)** **$O(E\log V)$**。每個點從 heap 拿出來一次（$V$ 次 extract-min），每條邊最多讓 heap 更新一次（$E$ 次 decrease-key），每次 $O(\log V)$，合起來 $O((V+E)\log V)$；圖連通時 $E\ge V-1$，可以寫成 $O(E\log V)$。

<div class="vq" data-qid="v-115-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q8.** 同樣是用 Prim 找最小生成樹，換一張圖、換起點，再問用鄰接矩陣實作的複雜度。另外 [5.6 考古變化 1](#q-u5-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Consider the adjacency matrix of an undirected graph as follows (0 means no edge):

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| **A** | 0 | 6 | 0 | 4 | 0 | 0 |
| **B** | 6 | 0 | 3 | 5 | 7 | 0 |
| **C** | 0 | 3 | 0 | 0 | 2 | 8 |
| **D** | 4 | 5 | 0 | 0 | 9 | 0 |
| **E** | 0 | 7 | 2 | 9 | 0 | 1 |
| **F** | 0 | 0 | 8 | 0 | 1 | 0 |

(a) Starting from vertex D, show the order in which the edges are added into the minimum spanning tree using Prim's algorithm. Use the weight to represent edges in your answer. What is the total weight?

(b) What is the time complexity of Prim's algorithm when it is implemented with the adjacency matrix and a simple array of distances (no heap)?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先把矩陣右上半的邊列出來：AB 6、AD 4、BC 3、BD 5、BE 7、CE 2、CF 8、DE 9、EF 1。Prim 從 D 開始，每一步在「一端在樹裡、一端不在」的邊裡挑最小的。

    **詳解**

    **(a)**

    | 步 | 樹裡的點 | 候選的邊 | 加入 |
    |---|---|---|---|
    | 1 | D | DA 4、DB 5、DE 9 | **DA 4** |
    | 2 | D A | DB 5、AB 6、DE 9 | **DB 5** |
    | 3 | D A B | BC 3、BE 7、DE 9 | **BC 3** |
    | 4 | D A B C | CE 2、BE 7、CF 8、DE 9 | **CE 2** |
    | 5 | D A B C E | EF 1、CF 8 | **EF 1** |

    加入的順序是 **4, 5, 3, 2, 1**，總權重 ${4+5+3+2+1=15}$。權重越來越小，是因為小的邊都在離 D 比較遠的地方；Kruskal 會依 1, 2, 3, 4, 5 的順序挑到同樣的 5 條邊。

    **(b)** **$O(V^2)$**。每一步要在陣列裡找距離最小的點（$O(V)$），再用矩陣的一列更新其他點的距離（$O(V)$），共 $V$ 步。邊很多的稠密圖（$E$ 接近 $V^2$）用這種寫法，比 binary heap 的 $O(E\log V)$ 好。

    我用程式從 D 跑 Prim，加入的順序和總權重一樣。

    **答案**：(a) 4, 5, 3, 2, 1，總權重 15；(b) $O(V^2)$。

</div>

<div class="viz" data-viz="graph" data-edges="A-B 2, A-C 4, A-E 5, B-C 1, B-D 9, B-F 7, C-E 6, C-F 10, D-F 8, E-F 3" data-order="A,B,D,F,E,C" data-algo="prim" data-start="A" data-title="115 Q8：Prim（可以切換成 Kruskal 對照 5-1）"></div>

<div id="ex-101-q10"></div>

!!! example "101 Q10（10%）"
    <div class="en-q" markdown="1">

    10\. Consider the adjacency matrix of an undirected graph as follows:

    | | A | B | C | D | E | F |
    |---|---|---|---|---|---|---|
    | **A** | 0 | 36 | 0 | 0 | 0 | 25 |
    | **B** | 36 | 0 | 12 | 0 | 6 | 11 |
    | **C** | 0 | 12 | 0 | 15 | 3 | 0 |
    | **D** | 0 | 0 | 15 | 0 | 20 | 0 |
    | **E** | 0 | 6 | 3 | 20 | 0 | 9 |
    | **F** | 25 | 11 | 0 | 0 | 9 | 0 |

    (a) (5%) Please show the order in which the edges are added to the minimum spanning tree using the Kruskal’s algorithm.

    (b) (5%) Assuming that vertex A is the root, please show the order in which the edges are added to the minimum spanning tree using the Prim’s algorithm.

    *(Notice: In your answer, you can use weights to represent edges.)*

    </div>

    **這題在問什麼**　給一張無向圖的鄰接矩陣（0 表示沒有邊）。(a) 用 Kruskal 演算法、(b) 以 A 為根（從 A 開始）用 Prim 演算法建最小生成樹，分別寫出邊加進去的順序。答案可以用權重代表邊。

    **怎麼解**　先把矩陣畫成圖。Kruskal：所有邊由小到大排好，一條一條看，**不會成環就加**，加滿 $V-1=5$ 條為止。Prim：從 A 開始，每一步選「一端在樹內、一端在樹外」最小的邊。

    **詳解**　矩陣裡的邊：AB 36、AF 25、BC 12、BE 6、BF 11、CD 15、CE 3、DE 20、EF 9。

    <figure class="fig">
    <svg viewBox="0 0 360 210" role="img" aria-label="101 Q10 的鄰接矩陣畫成圖：A–B 36、A–F 25、B–C 12、B–E 6、B–F 11、C–D 15、C–E 3、D–E 20、E–F 9。粗線是最小生成樹的 5 條邊，總權重 58。">
    <line class="ln" x1="61" y1="40" x2="165" y2="40"/>
    <line class="la" x1="46" y1="55" x2="46" y2="155"/>
    <line class="ln" x1="195" y1="40" x2="299" y2="40"/>
    <line class="la" x1="180" y1="55" x2="180" y2="155"/>
    <line class="ln" x1="169.2" y1="50.4" x2="56.8" y2="159.6"/>
    <line class="la" x1="314" y1="55" x2="314" y2="155"/>
    <line class="la" x1="303.2" y1="50.4" x2="190.8" y2="159.6"/>
    <line class="ln" x1="299" y1="170" x2="195" y2="170"/>
    <line class="la" x1="165" y1="170" x2="61" y2="170"/>
    <text x="113" y="40" text-anchor="middle" dominant-baseline="central" class="wt">36</text>
    <text x="46" y="105" text-anchor="middle" dominant-baseline="central" class="wt on">25</text>
    <text x="247" y="40" text-anchor="middle" dominant-baseline="central" class="wt">12</text>
    <text x="180" y="105" text-anchor="middle" dominant-baseline="central" class="wt on">6</text>
    <text x="126.4" y="92" text-anchor="middle" dominant-baseline="central" class="wt">11</text>
    <text x="314" y="105" text-anchor="middle" dominant-baseline="central" class="wt on">15</text>
    <text x="260.4" y="92" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="247" y="170" text-anchor="middle" dominant-baseline="central" class="wt">20</text>
    <text x="113" y="170" text-anchor="middle" dominant-baseline="central" class="wt on">9</text>
    <circle class="box" cx="46" cy="40" r="15"/>
    <text x="46" y="40" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="180" cy="40" r="15"/>
    <text x="180" y="40" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="314" cy="40" r="15"/>
    <text x="314" y="40" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="46" cy="170" r="15"/>
    <text x="46" y="170" text-anchor="middle" dominant-baseline="central">F</text>
    <circle class="box" cx="180" cy="170" r="15"/>
    <text x="180" y="170" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="314" cy="170" r="15"/>
    <text x="314" y="170" text-anchor="middle" dominant-baseline="central">D</text>
    </svg>
    <figcaption>粗線是最小生成樹的 5 條邊：Kruskal 和 Prim 選到的是同一棵，總權重 58</figcaption>
    </figure>

    **(a) Kruskal：3, 6, 9, 15, 25**

    邊由小到大一條一條看：

    - **C–E 3**：加
    - **B–E 6**：加
    - **E–F 9**：加
    - B–F 11：跳過，B、F 已經透過 E 連通，加了會成環 B–E–F
    - B–C 12：跳過，會成環 B–E–C
    - **C–D 15**：加
    - D–E 20：跳過，會成環 C–D–E
    - **A–F 25**：加，已經 5 條，完成

    **(b) Prim（從 A）：25, 9, 3, 6, 15**

    1. 樹內 {A}：候選 AB 36、AF 25 → 選 **25**（A–F）。
    2. 樹內 {A, F}：候選 AB 36、FB 11、FE 9 → 選 **9**（F–E）。
    3. 樹內 {A, F, E}：候選 AB 36、FB 11、EB 6、EC 3、ED 20 → 選 **3**（E–C）。
    4. 樹內 {A, F, E, C}：候選 EB 6、FB 11、CB 12、CD 15、ED 20、AB 36 → 選 **6**（E–B）。
    5. 樹內 {A, F, E, C, B}：只剩 D，候選 CD 15、ED 20 → 選 **15**（C–D）。

    兩種方法選到同一棵樹（每條邊的權重都不一樣時，最小生成樹只有一棵），總權重 $3+6+9+15+25=58$，只是加入的順序不同。

<div class="vq" data-qid="v-101-q10" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q10.** 同樣是 Kruskal，改成有權重一樣的邊，看最小生成樹是不是唯一。

<div class="en-q" markdown="1">

An undirected graph has the edges (A, B) 1, (D, E) 1, (A, C) 2, (B, C) 2, (B, D) 3, (C, D) 3, (C, E) 4.

(a) Show the order in which Kruskal's algorithm adds or rejects the edges (break ties alphabetically by edge name). What is the total weight of the minimum spanning tree?

(b) Is the minimum spanning tree unique? How many different minimum spanning trees are there?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　Kruskal 照權重由小到大看每條邊：兩端已經連通就跳過（會形成環），不然就加入。權重一樣的邊可以任選，不同的選法可能得到不同的樹。

    **詳解**

    **(a)**

    | 邊 | 權重 | 結果 |
    |---|---|---|
    | AB | 1 | 加入 |
    | DE | 1 | 加入 |
    | AC | 2 | 加入 |
    | BC | 2 | 跳過（A、B、C 已連通） |
    | BD | 3 | 加入 |
    | CD | 3 | 跳過（已連通） |
    | CE | 4 | 跳過 |

    總權重 ${1+1+2+3=7}$。

    **(b)** **不唯一**，一共 **4 棵**。兩條權重 1 的邊一定要選；接著要把 C 接上 {A, B}：AC 或 BC 都是 2，任選一條；再把 {D, E} 接上來：BD 或 CD 都是 3，任選一條。${2\times2=4}$ 棵，總權重都是 7。只有每條邊的權重都不同時，才保證最小生成樹唯一。

    我用程式把所有生成樹列出來，最小總權重是 7，剛好 4 棵。

    **答案**：(a) AB、DE、AC 加入，BC 跳過，BD 加入，CD、CE 跳過，總權重 7；(b) 不唯一，共 4 棵。

</div>

<div class="viz" data-viz="graph" data-edges="A-B 36, A-F 25, B-C 12, B-E 6, B-F 11, C-D 15, C-E 3, D-E 20, E-F 9" data-algo="kruskal" data-start="A" data-pos="A:0,0 B:1,0 C:2,0 F:0,1 E:1,1 D:2,1" data-title="101 Q10：Kruskal（可以切換成 Prim，起點 A）"></div>

### 5.2 BFS 與 DFS 的走訪順序 {#u5-bfs}

103、104、105、107 年都考過（每次 3–8%）：給一張圖（或鄰接矩陣），照字母順序寫出 BFS、DFS 拜訪的順序；或反過來，給 BFS 和 DFS 的結果，畫回原本的樹。

#### 觀念：BFS 像水波，DFS 像走迷宮

- **BFS（breadth-first search，廣度優先）**：先拜訪起點的所有鄰居，再拜訪鄰居的鄰居，一圈一圈往外，像丟石頭激起的水波。用 **queue**（先進先出）。
- **DFS（depth-first search，深度優先）**：一直往下走，走到沒有路才退回上一個岔路換別條，像走迷宮。用 **stack**（或遞迴）。

BFS 一層一層往外，所以第幾層就是「離起點幾條邊」，**無權重的圖可以用 BFS 找最短路徑**。DFS 走的路不一定是最短的。

#### 手算規則（照字母順序）

**BFS**：

1. 起點標成「發現了」，放進 queue。
2. 從 queue **前面**拿出一個點，寫進答案；把它**還沒發現**的鄰居照字母順序標成發現了、放到 queue **後面**。
3. 重複到 queue 空了。

**DFS（遞迴的想法，考試最常用）**：

1. 寫下目前的點，標成拜訪過。
2. 照字母順序看它的鄰居，遇到**第一個還沒拜訪的就立刻走過去**，從那裡重複第 1 步。
3. 所有鄰居都拜訪過了，才退回上一個點，看它的下一個鄰居。

**常見錯誤**：DFS 不是「把鄰居全部記下來再一個一個走」，那是 BFS。DFS 每次只往下走一步，回來時才看下一個鄰居。

**鄰接矩陣怎麼讀**：第 X 列裡不是 0 的欄，就是 X 的鄰居（數字是權重，BFS、DFS 不管權重）。

<div id="ex-104-q3"></div>

!!! example "104 Q3（15%）"
    <div class="en-q" markdown="1">

    3\. **[Graph: 15%]**

    You are given the adjacency matrix of an undirected graph:

    | | A | B | C | D | E | F | S |
    |---|---|---|---|---|---|---|---|
    | **A** | 0 | 4 | 7 | 0 | 0 | 0 | 0 |
    | **B** | 4 | 0 | 9 | 8 | 0 | 0 | 0 |
    | **C** | 7 | 9 | 0 | 11 | 6 | 1 | 0 |
    | **D** | 0 | 8 | 11 | 0 | 0 | 10 | 0 |
    | **E** | 0 | 0 | 6 | 0 | 0 | 3 | 5 |
    | **F** | 0 | 0 | 1 | 10 | 3 | 0 | 2 |
    | **S** | 0 | 0 | 0 | 0 | 5 | 2 | 0 |

    Starting from node S, please answer the following questions.

    (1) Draw the corresponding graph. (3%)

    (2) Write down the sequence of nodes that you visit by using breadth-first search. If there are multiple choices to select nodes, just follow the alphabetical order. (4%)

    (3) Write down the sequence of nodes that you visit by using depth-first search. If there are multiple choices to select nodes, just follow the alphabetical order. (4%)

    (4) Show the sequence of edges added to the minimum spanning tree based on the Prim’s algorithm. Please use the edge weight to represent each edge in your answer. (4%)

    </div>

    **這題在問什麼**　給一張無向圖的鄰接矩陣，從 S 出發：(1) 畫出這張圖 (2) 寫出 BFS（breadth-first search，廣度優先）拜訪點的順序 (3) 寫出 DFS（depth-first search，深度優先）拜訪點的順序；有好幾個點可以選時，照字母順序 (4) 用 Prim 演算法建最小生成樹，依序寫出加進去的邊，用權重代表邊。

    **怎麼解**　矩陣第 X 列不是 0 的欄就是 X 的鄰居（BFS、DFS 不管權重）。BFS 用 queue 一層一層往外；DFS 遇到第一個還沒拜訪的鄰居就立刻走過去，走不下去才退回。兩種都照字母順序看鄰居（上面的手算規則）。Prim 從 S 開始。

    **詳解**

    **(1)** 只看矩陣的右上半，每條邊出現一次：A–B 4、A–C 7、B–C 9、B–D 8、C–D 11、C–E 6、C–F 1、D–F 10、E–F 3、E–S 5、F–S 2。

    <figure class="fig">
    <svg viewBox="0 0 360 262" role="img" aria-label="104 Q3 的鄰接矩陣畫成圖：A–B 4、A–C 7、B–C 9、B–D 8、C–D 11、C–E 6、C–F 1、D–F 10、E–F 3、E–S 5、F–S 2。粗線是 Prim 從 S 開始選到的 6 條邊。">
    <line class="la" x1="85" y1="26" x2="195" y2="26"/>
    <line class="la" x1="80.6" y1="36.6" x2="129.4" y2="85.4"/>
    <line class="ln" x1="199.4" y1="36.6" x2="150.6" y2="85.4"/>
    <line class="la" x1="221.8" y1="35.2" x2="288.2" y2="86.8"/>
    <line class="ln" x1="155" y1="96" x2="285" y2="96"/>
    <line class="ln" x1="129.4" y1="106.6" x2="80.6" y2="155.4"/>
    <line class="la" x1="150.6" y1="106.6" x2="199.4" y2="155.4"/>
    <line class="ln" x1="288.2" y1="105.2" x2="221.8" y2="156.8"/>
    <line class="la" x1="85" y1="166" x2="195" y2="166"/>
    <line class="ln" x1="80.6" y1="176.6" x2="129.4" y2="225.4"/>
    <line class="la" x1="199.4" y1="176.6" x2="150.6" y2="225.4"/>
    <text x="140" y="26" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
    <text x="105" y="61" text-anchor="middle" dominant-baseline="central" class="wt on">7</text>
    <text x="175" y="61" text-anchor="middle" dominant-baseline="central" class="wt">9</text>
    <text x="255" y="61" text-anchor="middle" dominant-baseline="central" class="wt on">8</text>
    <text x="220" y="96" text-anchor="middle" dominant-baseline="central" class="wt">11</text>
    <text x="105" y="131" text-anchor="middle" dominant-baseline="central" class="wt">6</text>
    <text x="175" y="131" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="255" y="131" text-anchor="middle" dominant-baseline="central" class="wt">10</text>
    <text x="140" y="166" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="105" y="201" text-anchor="middle" dominant-baseline="central" class="wt">5</text>
    <text x="175" y="201" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
    <circle class="box" cx="70" cy="26" r="15"/>
    <text x="70" y="26" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="210" cy="26" r="15"/>
    <text x="210" y="26" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="140" cy="96" r="15"/>
    <text x="140" y="96" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="300" cy="96" r="15"/>
    <text x="300" y="96" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="70" cy="166" r="15"/>
    <text x="70" y="166" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="210" cy="166" r="15"/>
    <text x="210" y="166" text-anchor="middle" dominant-baseline="central">F</text>
    <circle class="box" cx="140" cy="236" r="15"/>
    <text x="140" y="236" text-anchor="middle" dominant-baseline="central">S</text>
    </svg>
    <figcaption>(1) 畫出來的圖；粗線是 (4) Prim 從 S 開始選到的 6 條邊，總權重 25</figcaption>
    </figure>

    **(2) BFS：S, E, F, C, D, A, B**

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | S | E, F | E, F | E F |
    | E | C, F, S | C | F C |
    | F | C, D, E, S | D | C D |
    | C | A, B, D, E, F | A, B | D A B |
    | D | B, C, F | — | A B |
    | A | B, C | — | B |
    | B | A, C, D | — | （空） |

    **(3) DFS：S, E, C, A, B, D, F**

    S 的鄰居 E、F，先走 E；E 的鄰居 C、F、S，走 C；C 的鄰居 A、B、D、E、F，走 A；A 的鄰居 B、C，走 B；B 的鄰居 A、C 拜訪過了，走 D；D 的鄰居 B、C 拜訪過了，走 F。F 的鄰居全部拜訪過，一路退回 S，結束。

    **(4) Prim（從 S）：2, 1, 3, 7, 4, 8**

    1. 樹內 {S}：S–E 5、S–F 2 → 選 **2**（S–F）。
    2. 加入 F：候選多了 F–C 1、F–D 10、F–E 3 → 選 **1**（F–C）。
    3. 加入 C：候選 S–E 5、F–E 3、C–E 6、C–A 7、C–B 9、F–D 10、C–D 11 → 選 **3**（F–E）。
    4. 加入 E：E 已經在樹裡，S–E、C–E 不算了；候選 C–A 7、C–B 9、F–D 10、C–D 11 → 選 **7**（C–A）。
    5. 加入 A：多了 A–B 4 → 選 **4**（A–B）。
    6. 加入 B：只剩 D，候選 B–D 8、F–D 10、C–D 11 → 選 **8**（B–D）。

    總權重 $2+1+3+7+4+8=25$。

<div class="vq" data-qid="v-104-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q3.** 同一張圖，改成從 S 跑 Dijkstra 找最短路徑。

<div class="en-q" markdown="1">

Use the same graph as in the original question, whose edges are A–B 4, A–C 7, B–C 9, B–D 8, C–D 11, C–E 6, C–F 1, D–F 10, E–F 3, E–S 5, F–S 2. Starting from node S, run Dijkstra's algorithm. Give the order in which the nodes are finalized together with their shortest distances (break ties alphabetically), and the shortest path from S to D.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一步從還沒確定的點裡，挑目前距離最小的確定下來，再用它更新鄰居：新距離 ＝ 它的距離 ＋ 邊的權重，比原本的小才更新。

    **詳解**

    | 確定 | 距離 | 更新 |
    |---|---|---|
    | S | 0 | E 5、F 2 |
    | F | 2 | C 3、D 12（E 2＋3 ＝ 5，沒有變小） |
    | C | 3 | A 10、B 12 |
    | E | 5 | 沒有變小的 |
    | A | 10 | B 經過 A 是 14，沒有變小 |
    | B | 12 | D 經過 B 是 20，沒有變小 |
    | D | 12 | |

    B、D 都是 12，照字母先確定 B。到 D 的最短路徑是 **S → F → D**（2 ＋ 10 ＝ 12）。其他的路徑：S → F → C → A（10）、S → F → C → B（12）。

    我用程式跑 Dijkstra，順序和距離一樣。

    **答案**：S 0、F 2、C 3、E 5、A 10、B 12、D 12；S 到 D 是 S → F → D，長度 12。

</div>

<div class="viz" data-viz="graph" data-edges="A-B 4, A-C 7, B-C 9, B-D 8, C-D 11, C-E 6, C-F 1, D-F 10, E-F 3, E-S 5, F-S 2" data-algo="bfs" data-start="S" data-pos="A:0,0 B:1.5,0 C:0.75,1 D:2.4,0.9 E:0.2,2 F:1.6,1.9 S:0.9,2.9" data-title="104 Q3：BFS（可以切換成 DFS、Prim）"></div>

<div id="ex-105-q8"></div>

!!! example "105 Q8（15%）"
    <div class="en-q" markdown="1">

    8\. **[Graphs: 15%]**

    Given a graph below, please answer the following questions, where you should denote an edge between two vertices $i$ and $j$ by $(i, j)$.

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="105 Q8 的圖：A 到 I 九個點，邊上的數字是權重。A–B 10、A–C 9、B–C 14、B–D 3、B–E 5、C–E 7、D–F 6、D–G 1、E–F 2、E–H 8、F–G 7、G–H 11、G–I 8、H–I 4。">
    <line class="ln" x1="32.6" y1="89.4" x2="77.4" y2="44.6"/>
    <line class="ln" x1="32.6" y1="110.6" x2="77.4" y2="155.4"/>
    <line class="ln" x1="88" y1="49" x2="88" y2="151"/>
    <line class="ln" x1="103" y1="34" x2="145" y2="34"/>
    <line class="ln" x1="95.2" y1="47.2" x2="152.8" y2="152.8"/>
    <line class="ln" x1="103" y1="166" x2="145" y2="166"/>
    <line class="ln" x1="170.4" y1="44.8" x2="213.6" y2="89.2"/>
    <line class="ln" x1="175" y1="34" x2="275" y2="34"/>
    <line class="ln" x1="170.4" y1="155.2" x2="213.6" y2="110.8"/>
    <line class="ln" x1="175" y1="166" x2="275" y2="166"/>
    <line class="ln" x1="234.6" y1="89.4" x2="279.4" y2="44.6"/>
    <line class="ln" x1="290" y1="49" x2="290" y2="151"/>
    <line class="ln" x1="298.8" y1="46.1" x2="329.2" y2="87.9"/>
    <line class="ln" x1="298.8" y1="153.9" x2="329.2" y2="112.1"/>
    <text x="55" y="67" text-anchor="middle" dominant-baseline="central" class="wt">10</text>
    <text x="55" y="133" text-anchor="middle" dominant-baseline="central" class="wt">9</text>
    <text x="88" y="100" text-anchor="middle" dominant-baseline="central" class="wt">14</text>
    <text x="124" y="34" text-anchor="middle" dominant-baseline="central" class="wt">3</text>
    <text x="124" y="100" text-anchor="middle" dominant-baseline="central" class="wt">5</text>
    <text x="124" y="166" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="192" y="67" text-anchor="middle" dominant-baseline="central" class="wt">6</text>
    <text x="225" y="34" text-anchor="middle" dominant-baseline="central" class="wt">1</text>
    <text x="192" y="133" text-anchor="middle" dominant-baseline="central" class="wt">2</text>
    <text x="225" y="166" text-anchor="middle" dominant-baseline="central" class="wt">8</text>
    <text x="257" y="67" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="290" y="100" text-anchor="middle" dominant-baseline="central" class="wt">11</text>
    <text x="314" y="67" text-anchor="middle" dominant-baseline="central" class="wt">8</text>
    <text x="314" y="133" text-anchor="middle" dominant-baseline="central" class="wt">4</text>
    <circle class="box" cx="22" cy="100" r="15"/>
    <text x="22" y="100" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="88" cy="34" r="15"/>
    <text x="88" y="34" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="88" cy="166" r="15"/>
    <text x="88" y="166" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="160" cy="34" r="15"/>
    <text x="160" y="34" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="160" cy="166" r="15"/>
    <text x="160" y="166" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="224" cy="100" r="15"/>
    <text x="224" y="100" text-anchor="middle" dominant-baseline="central">F</text>
    <circle class="box" cx="290" cy="34" r="15"/>
    <text x="290" y="34" text-anchor="middle" dominant-baseline="central">G</text>
    <circle class="box" cx="290" cy="166" r="15"/>
    <text x="290" y="166" text-anchor="middle" dominant-baseline="central">H</text>
    <circle class="box" cx="338" cy="100" r="15"/>
    <text x="338" y="100" text-anchor="middle" dominant-baseline="central">I</text>
    </svg>
    </figure>

    (1) Starting from node E, give the sequence by bread-first-search. If you have multiple choices, just follow the alphabetical order. (3%)

    (2) Starting from node D, give the sequence by depth-first-search. If you have multiple choices, just follow the alphabetical order. (3%)

    (3) Show the result by the Kruskal’s algorithm. (3%)

    (4) Starting from node I, show the result by the Prim’s algorithm. (3%)

    (5) Show the minimum connected dominating set. (3%)

    </div>

    **這題在問什麼**　照圖回答，邊要寫成 $(i, j)$。(1) 從 E 開始做 BFS（原題的 bread-first-search 是 breadth-first search 的筆誤），寫出拜訪順序 (2) 從 D 開始做 DFS (3) 用 Kruskal 求最小生成樹 (4) 從 I 開始用 Prim 求最小生成樹 (5) 找出最小的 connected dominating set（連通支配集）。有好幾個選擇時照字母順序。

    **怎麼解**　(1)、(2) 照上面的手算規則。(3)、(4) 寫出加邊的順序和最後的樹。(5) **dominating set（支配集）**：挑一群點，圖上**每個點不是在這群裡，就是跟這群裡的某個點相鄰**；**connected** 是這群點自己要連得起來。先看度數大的點能「管」到幾個點，找出一組，再說明更少的點做不到。

    **詳解**

    **(1) BFS：E, B, C, F, H, A, D, G, I**

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | E | B, C, F, H | B, C, F, H | B C F H |
    | B | A, C, D, E | A, D | C F H A D |
    | C | A, B, E | — | F H A D |
    | F | D, E, G | G | H A D G |
    | H | E, G, I | I | A D G I |
    | A、D、G、I | 鄰居都發現過了 | — | （空） |

    **(2) DFS：D, B, A, C, E, F, G, H, I**

    D 的鄰居 B、F、G，走 B；B 的鄰居 A、C、D、E，走 A；A 的鄰居 B、C，走 C；C 的鄰居 A、B、E，走 E；E 的鄰居 B、C、F、H，走 F；F 的鄰居 D、E、G，走 G；G 的鄰居 D、F、H、I，走 H；H 的鄰居 E、G、I，走 I。全部拜訪過，一路退回 D。

    **(3) Kruskal（總權重 39）**：由小到大考慮：(D,G) 1、(E,F) 2、(B,D) 3、(H,I) 4、(B,E) 5 加入；(D,F) 6 會成環，跳過；(C,E) 7 加入；(F,G) 7 成環，跳過；(E,H) 8 加入；(G,I) 8 成環，跳過；(A,C) 9 加入，已經 8 條邊（9 個點），完成。

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="105 Q8 的圖，粗線是 Kruskal 選到的 8 條邊：(D,G) 1、(E,F) 2、(B,D) 3、(H,I) 4、(B,E) 5、(C,E) 7、(E,H) 8、(A,C) 9，總權重 39。">
    <line class="ln" x1="32.6" y1="89.4" x2="77.4" y2="44.6"/>
    <line class="la" x1="32.6" y1="110.6" x2="77.4" y2="155.4"/>
    <line class="ln" x1="88" y1="49" x2="88" y2="151"/>
    <line class="la" x1="103" y1="34" x2="145" y2="34"/>
    <line class="la" x1="95.2" y1="47.2" x2="152.8" y2="152.8"/>
    <line class="la" x1="103" y1="166" x2="145" y2="166"/>
    <line class="ln" x1="170.4" y1="44.8" x2="213.6" y2="89.2"/>
    <line class="la" x1="175" y1="34" x2="275" y2="34"/>
    <line class="la" x1="170.4" y1="155.2" x2="213.6" y2="110.8"/>
    <line class="la" x1="175" y1="166" x2="275" y2="166"/>
    <line class="ln" x1="234.6" y1="89.4" x2="279.4" y2="44.6"/>
    <line class="ln" x1="290" y1="49" x2="290" y2="151"/>
    <line class="ln" x1="298.8" y1="46.1" x2="329.2" y2="87.9"/>
    <line class="la" x1="298.8" y1="153.9" x2="329.2" y2="112.1"/>
    <text x="55" y="67" text-anchor="middle" dominant-baseline="central" class="wt">10</text>
    <text x="55" y="133" text-anchor="middle" dominant-baseline="central" class="wt on">9</text>
    <text x="88" y="100" text-anchor="middle" dominant-baseline="central" class="wt">14</text>
    <text x="124" y="34" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="124" y="100" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
    <text x="124" y="166" text-anchor="middle" dominant-baseline="central" class="wt on">7</text>
    <text x="192" y="67" text-anchor="middle" dominant-baseline="central" class="wt">6</text>
    <text x="225" y="34" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="192" y="133" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
    <text x="225" y="166" text-anchor="middle" dominant-baseline="central" class="wt on">8</text>
    <text x="257" y="67" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="290" y="100" text-anchor="middle" dominant-baseline="central" class="wt">11</text>
    <text x="314" y="67" text-anchor="middle" dominant-baseline="central" class="wt">8</text>
    <text x="314" y="133" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
    <circle class="box" cx="22" cy="100" r="15"/>
    <text x="22" y="100" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="88" cy="34" r="15"/>
    <text x="88" y="34" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="88" cy="166" r="15"/>
    <text x="88" y="166" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="160" cy="34" r="15"/>
    <text x="160" y="34" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="160" cy="166" r="15"/>
    <text x="160" y="166" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="224" cy="100" r="15"/>
    <text x="224" y="100" text-anchor="middle" dominant-baseline="central">F</text>
    <circle class="box" cx="290" cy="34" r="15"/>
    <text x="290" y="34" text-anchor="middle" dominant-baseline="central">G</text>
    <circle class="box" cx="290" cy="166" r="15"/>
    <text x="290" y="166" text-anchor="middle" dominant-baseline="central">H</text>
    <circle class="box" cx="338" cy="100" r="15"/>
    <text x="338" y="100" text-anchor="middle" dominant-baseline="central">I</text>
    </svg>
    <figcaption>粗線是 Kruskal 選到的 8 條邊，總權重 39；(4) 的 Prim 選到的也是這一棵</figcaption>
    </figure>

    **最小生成樹不唯一**：(E,H) 和 (G,I) 權重都是 8。Kruskal 如果先考慮 (G,I)，就會加 (G,I)、跳過 (E,H)，樹不一樣，但總權重一樣是 39。考試寫出你在同權重時怎麼挑就好。

    **(4) Prim（從 I，總權重 39）**：依序加入 (H,I) 4、(E,H) 8、(E,F) 2、(B,E) 5、(B,D) 3、(D,G) 1、(C,E) 7、(A,C) 9。第 2 步 (E,H) 和 (G,I) 都是 8，照字母順序先選 (E,H)，得到的就是上圖那一棵。

    **(5) 最小連通支配集：3 個點，例如 {B, D, G}**

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="{B, D, G} 三個點塗色，B–D、D–G 兩條邊是粗線：三個點連成一條，其他六個點都跟其中一個相鄰。">
    <line class="ln" x1="32.6" y1="89.4" x2="77.4" y2="44.6"/>
    <line class="ln" x1="32.6" y1="110.6" x2="77.4" y2="155.4"/>
    <line class="ln" x1="88" y1="49" x2="88" y2="151"/>
    <line class="la" x1="103" y1="34" x2="145" y2="34"/>
    <line class="ln" x1="95.2" y1="47.2" x2="152.8" y2="152.8"/>
    <line class="ln" x1="103" y1="166" x2="145" y2="166"/>
    <line class="ln" x1="170.4" y1="44.8" x2="213.6" y2="89.2"/>
    <line class="la" x1="175" y1="34" x2="275" y2="34"/>
    <line class="ln" x1="170.4" y1="155.2" x2="213.6" y2="110.8"/>
    <line class="ln" x1="175" y1="166" x2="275" y2="166"/>
    <line class="ln" x1="234.6" y1="89.4" x2="279.4" y2="44.6"/>
    <line class="ln" x1="290" y1="49" x2="290" y2="151"/>
    <line class="ln" x1="298.8" y1="46.1" x2="329.2" y2="87.9"/>
    <line class="ln" x1="298.8" y1="153.9" x2="329.2" y2="112.1"/>
    <text x="55" y="67" text-anchor="middle" dominant-baseline="central" class="wt">10</text>
    <text x="55" y="133" text-anchor="middle" dominant-baseline="central" class="wt">9</text>
    <text x="88" y="100" text-anchor="middle" dominant-baseline="central" class="wt">14</text>
    <text x="124" y="34" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="124" y="100" text-anchor="middle" dominant-baseline="central" class="wt">5</text>
    <text x="124" y="166" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="192" y="67" text-anchor="middle" dominant-baseline="central" class="wt">6</text>
    <text x="225" y="34" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="192" y="133" text-anchor="middle" dominant-baseline="central" class="wt">2</text>
    <text x="225" y="166" text-anchor="middle" dominant-baseline="central" class="wt">8</text>
    <text x="257" y="67" text-anchor="middle" dominant-baseline="central" class="wt">7</text>
    <text x="290" y="100" text-anchor="middle" dominant-baseline="central" class="wt">11</text>
    <text x="314" y="67" text-anchor="middle" dominant-baseline="central" class="wt">8</text>
    <text x="314" y="133" text-anchor="middle" dominant-baseline="central" class="wt">4</text>
    <circle class="box" cx="22" cy="100" r="15"/>
    <text x="22" y="100" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="fa" cx="88" cy="34" r="15"/>
    <text x="88" y="34" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="88" cy="166" r="15"/>
    <text x="88" y="166" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="fa" cx="160" cy="34" r="15"/>
    <text x="160" y="34" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="160" cy="166" r="15"/>
    <text x="160" y="166" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="224" cy="100" r="15"/>
    <text x="224" y="100" text-anchor="middle" dominant-baseline="central">F</text>
    <circle class="fa" cx="290" cy="34" r="15"/>
    <text x="290" y="34" text-anchor="middle" dominant-baseline="central">G</text>
    <circle class="box" cx="290" cy="166" r="15"/>
    <text x="290" y="166" text-anchor="middle" dominant-baseline="central">H</text>
    <circle class="box" cx="338" cy="100" r="15"/>
    <text x="338" y="100" text-anchor="middle" dominant-baseline="central">I</text>
    </svg>
    <figcaption>{B, D, G}：自己連成一條（粗線），B 管 A、C、E，D 管 F，G 管 H、I</figcaption>
    </figure>

    - **{B, D, G} 可以**：B–D–G 連成一條；B 管 A、C、E，D 管 F，G 管 H、I，九個點都管到了。（{B, E, H} 也可以：B–E–H 相連，B 管 A、C、D，E 管 F，H 管 G、I。）
    - **2 個點不夠**：一個點「管得到」的是自己加上鄰居，度數最大的 B、E、G 各管 5 個點。兩個點要連通就一定相鄰，互相都算在對方的 5 個裡，合起來最多 $5+5-2=8<9$ 個。1 個點更不夠。

<div class="vq" data-qid="v-105-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q8.** 同樣是 minimum connected dominating set，換一棵小樹，跟一般的 dominating set 比較。另外 [5.6 考古變化 2](#q-u5-exam-2) 也改自這題。

<div class="en-q" markdown="1">

A graph has the vertices A, B, C, D, E, F, G and the edges $(A, B)$, $(B, C)$, $(C, D)$, $(D, E)$, $(B, F)$, $(D, G)$.

(a) Find a minimum dominating set, that is, a smallest set $S$ such that every vertex is in $S$ or adjacent to a vertex in $S$.

(b) Find a minimum connected dominating set, that is, a smallest dominating set whose vertices induce a connected subgraph.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先看葉子 A、F、E、G：每片葉子要嘛自己在集合裡，要嘛它唯一的鄰居在集合裡，選鄰居一定不吃虧。

    **詳解**

    **(a)** A、F 只連到 B，E、G 只連到 D，所以選 B 和 D 最划算。B 管到 A、B、C、F，D 管到 C、D、E、G，全部都被管到。一個點最多管到自己加 3 個鄰居（共 4 個），7 個點至少要 2 個，所以 **$\{B,D\}$** 就是最小的，大小 2。

    **(b)** $\{B,D\}$ 不連通（B、D 不相鄰），要再加中間的 **C**：$\{B,C,D\}$ 連通，也管到所有點，大小 3。只用 2 個點的 dominating set 只有 $\{B,D\}$，它不連通，所以 3 就是最小的。

    我用程式把所有子集合檢查過，大小 2 的 dominating set 只有 $\{B,D\}$，最小的 connected dominating set 是 $\{B,C,D\}$。

    **答案**：(a) $\{B,D\}$；(b) $\{B,C,D\}$。

</div>

<div class="viz" data-viz="graph" data-edges="A-B 10, A-C 9, B-C 14, B-D 3, B-E 5, C-E 7, D-F 6, D-G 1, E-F 2, E-H 8, F-G 7, G-H 11, G-I 8, H-I 4" data-algo="bfs" data-start="E" data-pos="A:0,1 B:1,0 C:1,2 D:2,0 E:2,2 F:3,1 G:4,0 H:4,2 I:5,1" data-title="105 Q8：從 E 做 BFS（起點改成 D、切換成 DFS 對照 (2)）"></div>

#### 由 BFS 和 DFS 畫回樹

這裡的 DFS 結果就是 **preorder**（根、再一棵一棵子樹），BFS 是**一層一層**由左到右。

**方法：照 DFS 的順序一個一個把點接上去，用 BFS 判斷「往下」還是「往旁邊」**：

1. 根 ＝ 兩個序列的第一個。
2. 目前接到 x，DFS 的下一個是 y。從 x 開始往上看每個祖先 z（不含根）：**如果 BFS 裡緊接在 z 後面的就是 y，y 就是 z 的下一個兄弟**（同一個爸爸的孩子在 BFS 裡一定排在一起）。
3. 都不是，y 就是 x 的**第一個孩子**。
4. 畫完自己做一次 BFS 和 DFS 驗算，也要符合「每個點最多幾個孩子」。少數情況兩種畫法都對得上（例如 BFS 和 DFS 都是 r a b c），考題會避開。

<div id="ex-107-q5-1"></div>

!!! example "107 Q5(1)（3%）"
    <div class="en-q" markdown="1">

    5\. **[Basic Data Structures: 15%]**

    (1) Consider a binary tree. Suppose that its DFS result is “c, b, e, f, d, h, i, g, k, a, j” while BFS result is “c, b, g, e, d, k, j, f, h, i, a”. Please draw the tree. (3%)

    <div class="dim" markdown="1">

    (2) Given the postfix of an equation “2 4 + 6 × 9 8 − 3 5 + × −”, please compute its result. List your calculation. (3%)

    (3) What is a binary search tree? Explain its property. (2%)

    (4) Except that every node is either red or black, how can you make a binary search tree become a red-black tree? (4%)

    (5) Show that the worst-case complexity of quicksort is $O(n^2)$. (3%)

    </div>

    </div>

    **這題在問什麼**　107 Q5 是五小題基本資料結構，這裡是 (1)：一棵二元樹的 DFS 結果（這裡就是 preorder：根、左子樹、右子樹）是 c, b, e, f, d, h, i, g, k, a, j，BFS 結果（一層一層、由左到右）是 c, b, g, e, d, k, j, f, h, i, a，畫出這棵樹。(2) 在 [3.5](#ex-107-q5-2)，(3) 是 [3.0](#u3-0) 的 BST 定義，(4) 在 [7.1](#u7-1)，(5) 在 [2.5](#ex-107-q5-5)。

    **怎麼解**　用上面「由 BFS 和 DFS 畫回樹」的方法：照 DFS 的順序一個一個把點接上去；每接一個點，用 BFS 判斷它是往下（當孩子）還是往旁邊（當某個祖先的兄弟）。

    **詳解**

    | DFS 的下一個 | 檢查（BFS 裡誰後面接它） | 結果 |
    |---|---|---|
    | b | 根 c 沒有兄弟 | c 的孩子 |
    | e | b 後面是 g，不是 e | b 的孩子 |
    | f | e 後面是 d、b 後面是 g | e 的孩子 |
    | d | e 後面是 **d** | e 的兄弟（b 的孩子） |
    | h | d 後面是 k、b 後面是 g | d 的孩子 |
    | i | h 後面是 **i** | h 的兄弟（d 的孩子） |
    | g | i 後面是 a、d 後面是 k、b 後面是 **g** | b 的兄弟（c 的孩子） |
    | k | g 後面是 e | g 的孩子 |
    | a | k 後面是 j、g 後面是 e | k 的孩子 |
    | j | a 是最後一個、k 後面是 **j** | k 的兄弟（g 的孩子） |

    ```text
                c
             /     \
           b         g
          / \       / \
         e   d     k   j
        /   / \   /
       f   h   i a
    ```

    一層一層讀是 c｜b g｜e d k j｜f h i a，就是題目的 BFS。e 和 k 都只有一個孩子，只看 BFS、DFS 分不出是左邊還是右邊，畫在左邊並註明就好。

<div class="vq" data-qid="v-107-q5-1" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q5(1).** 同樣是由 DFS 和 BFS 畫回二元樹，換一組資料，再說哪裡決定不了。另外 [5.6 考古變化 3](#q-u5-exam-3) 也改自這題。

<div class="en-q" markdown="1">

Consider a binary tree. Suppose that its DFS (preorder) result is “w, e, x, p, h, a, b, s, q, z” while its BFS result is “w, e, b, x, a, s, q, p, h, z”. Please draw the tree. Which part of the tree cannot be determined from these two results?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照原題的方法：照 DFS 的順序把點接上去；每接一個點，看 BFS 裡它是不是緊接在目前的點或某個祖先後面：是的話它是那個點的兄弟，否則是目前這個點的孩子。

    **詳解**　BFS 裡每個字母的下一個：w→e、e→b、b→x、x→a、a→s、s→q、q→p、p→h、h→z。

    | DFS 的下一個 | 看 BFS | 結果 |
    |---|---|---|
    | e | 根 w 沒有兄弟 | w 的孩子 |
    | x | e 後面是 b | e 的孩子 |
    | p | x 後面是 a、e 後面是 b | x 的孩子 |
    | h | p 後面是 **h** | p 的兄弟（x 的孩子） |
    | a | h 後面是 z、x 後面是 **a** | x 的兄弟（e 的孩子） |
    | b | a 後面是 s、e 後面是 **b** | e 的兄弟（w 的孩子） |
    | s | b 後面是 x | b 的孩子 |
    | q | s 後面是 **q** | s 的兄弟（b 的孩子） |
    | z | q 後面是 p、b 後面是 x、w 後面是 e | q 的孩子 |

    ```text
              w
           /     \
          e       b
         / \     / \
        x   a   s   q
       / \         /
      p   h       z
    ```

    一層一層讀是 w｜e b｜x a s q｜p h z，就是題目的 BFS。**z 是 q 唯一的孩子**，兩種走訪都分不出它在左邊還是右邊。我用程式列出所有 10 個節點的二元樹，符合這兩種走訪的只有 2 棵，差別就在 z 的左右。

    **答案**：w 的孩子 e、b；e 的孩子 x、a；x 的孩子 p、h；b 的孩子 s、q；z 是 q 唯一的孩子，左右決定不了。

</div>

<div class="viz" data-viz="traverse" data-tree="c,b,g,e,d,k,j,f,#,h,i,a" data-order="pre" data-title="107 Q5(1) 的答案：切換 preorder、level order 驗算"></div>

<div id="ex-103-q7-1"></div>

!!! example "103 Q7(1)（6%）"
    <div class="en-q" markdown="1">

    7\. **Tree Search & Expression Tree (10%):**

    (1) (6%) Suppose that each internal node of a tree has at most three children. Given the BFS sequence “iceodlmfhjbgna” and the DFS sequence “icdbglemnofhaj” of the tree, please draw that tree.

    <div class="dim" markdown="1">

    (2) (4%) Given a postfix expression “8 3 2 + - 4 9 3 / + \* 3 \* 7 +”, please translate it into an infix expression and give the calculation result.

    </div>

    </div>

    **這題在問什麼**　(1) 一棵樹的每個內部節點最多有 3 個孩子（不是二元樹）。BFS 結果是 iceodlmfhjbgna，DFS 結果是 icdbglemnofhaj（每個字母是一個節點），畫出這棵樹。(2) 在 [3.5](#ex-103-q7-2)。

    **怎麼解**　跟上面 107 Q5(1) 一樣：照 DFS 的順序接上去，用 BFS 判斷往下還是往旁邊。孩子可以有 3 個，所以「兄弟」可能接很多次。

    **詳解**　BFS 裡每個字母的下一個：i→c、c→e、e→o、o→d、d→l、l→m、m→f、f→h、h→j、j→b、b→g、g→n、n→a。

    | DFS 的下一個 | 檢查（從目前的點往上看） | 結果 |
    |---|---|---|
    | c | 目前在根 i | i 的孩子 |
    | d | c 後面是 e | c 的孩子 |
    | b | d 後面是 l、c 後面是 e | d 的孩子 |
    | g | b 後面是 **g** | b 的兄弟（d 的孩子） |
    | l | g 後面是 n、d 後面是 **l** | d 的兄弟（c 的孩子） |
    | e | l 後面是 m、c 後面是 **e** | c 的兄弟（i 的孩子） |
    | m | e 後面是 o | e 的孩子 |
    | n | m 後面是 f、e 後面是 o | m 的孩子 |
    | o | n 後面是 a、m 後面是 f、e 後面是 **o** | e 的兄弟（i 的孩子） |
    | f | o 後面是 d | o 的孩子 |
    | h | f 後面是 **h** | f 的兄弟（o 的孩子） |
    | a | h 後面是 j、o 後面是 d | h 的孩子 |
    | j | a 是最後一個、h 後面是 **j** | h 的兄弟（o 的孩子） |

    ```text
                  i
            /     |     \
           c      e      o
          / \     |    / | \
         d   l    m   f  h  j
        / \       |      |
       b   g      n      a
    ```

    一層一層讀是 i｜c e o｜d l m f h j｜b g n a，就是題目的 BFS；preorder 是 i c d b g l e m n o f h a j，就是題目的 DFS。每個點最多 3 個孩子的限制下，兩個序列只對得上這一棵樹。

<div class="vq" data-qid="v-103-q7-1" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q7(1).** 同樣是由 BFS 和 DFS 畫回每個節點最多三個孩子的樹，再轉成二元樹。另外 [5.6 考古變化 3](#q-u5-exam-3) 也改自這題。

<div class="en-q" markdown="1">

Suppose that each internal node of a tree has at most three children. Given the BFS sequence “ijhfsemncp” and the DFS sequence “ijsehmpnfc” of the tree,

(a) please draw the tree;

(b) convert it into a binary tree using the left-child, right-sibling representation, and give the inorder traversal of the binary tree. Which traversal of the original tree is it equal to?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 跟原題一樣，照 DFS 的順序接上去，用 BFS 判斷是孩子還是兄弟。(b) 左孩子右兄弟：每個點的左指標指到它的第一個孩子，右指標指到它的下一個兄弟。

    **詳解**

    **(a)** BFS 裡每個字母的下一個：i→j、j→h、h→f、f→s、s→e、e→m、m→n、n→c、c→p。

    | DFS 的下一個 | 看 BFS | 結果 |
    |---|---|---|
    | j | 目前在根 i | i 的孩子 |
    | s | j 後面是 h | j 的孩子 |
    | e | s 後面是 **e** | s 的兄弟（j 的孩子） |
    | h | e 後面是 m、j 後面是 **h** | j 的兄弟（i 的孩子） |
    | m | h 後面是 f | h 的孩子 |
    | p | m 後面是 n | m 的孩子 |
    | n | p 是最後一個、m 後面是 **n** | m 的兄弟（h 的孩子） |
    | f | n 後面是 c、h 後面是 **f** | h 的兄弟（i 的孩子） |
    | c | f 後面是 s | f 的孩子 |

    ```text
              i
          /   |   \
         j    h    f
        / \  / \   |
       s  e m   n  c
            |
            p
    ```

    我用程式列出所有 10 個節點、每點最多 3 個孩子的有序樹，符合這兩個序列的只有這一棵。

    **(b)** 左孩子右兄弟：i 的左是 j；j 的左是 s、右是 h；s 的右是 e；h 的左是 m、右是 f；m 的左是 p、右是 n；f 的左是 c。這棵二元樹的 inorder 是 **s e j p m n h c f i**，剛好等於原本那棵樹的 **postorder**（每個點都在它所有孩子之後）。另外，二元樹的 preorder 也等於原本那棵樹的 preorder。

    **答案**：(a) i 的孩子 j、h、f；j 的孩子 s、e；h 的孩子 m、n；m 的孩子 p；f 的孩子 c。(b) inorder 是 s e j p m n h c f i，等於原本那棵樹的 postorder。

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** BFS 用哪一種資料結構，記住接下來要拜訪的點？

1. stack
2. queue
3. heap
4. hash table

??? quiz "看解析"
    **B. queue**。先發現的點先拜訪（先進先出），才會一層一層往外。DFS 用 stack（或遞迴，遞迴本身就是用 stack 實作的）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 無向圖的邊是 A–B、A–C、B–D、C–D、D–E。從 A 出發、照字母順序的 DFS 是？

1. A, B, D, C, E
2. A, B, C, D, E
3. A, B, D, E, C
4. A, C, D, B, E

??? quiz "看解析"
    **A**。A → B（A 的鄰居 B、C 裡最小）→ D（B 的鄰居只剩 D）→ C（D 的鄰居 B、C、E 裡，還沒拜訪的最小是 C）→ C 的鄰居都拜訪過，退回 D → E。B 是 BFS 的順序。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** 為什麼 BFS 可以找出無權重圖從起點到每個點的最短路徑？

1. 因為 BFS 照字母順序走
2. 因為 BFS 會走過每一條邊
3. 因為 BFS 一層一層往外，第一次發現某個點時，走的就是最少的邊數
4. 因為 BFS 用 stack

??? quiz "看解析"
    **C**。BFS 先處理完所有距離 1 的點，才處理距離 2 的點，依此類推。一個點第一次被發現時，它的距離就是最小的。DFS 可能繞一大圈才走到某個點，所以不能用來找最短路徑。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** V 個點、E 條邊的圖，用 adjacency list 存，BFS 的時間複雜度是？

1. $O(V)$
2. $O(E)$
3. $O(V^2)$
4. $O(V+E)$

??? quiz "看解析"
    **D**。每個點進出 queue 一次（$V$），每條邊從兩端各看一次（$2E$）。如果用鄰接矩陣，找鄰居要掃一整列，變成 $O(V^2)$。

</div>

**W-1.** 用自己的話說明 BFS 和 DFS 的差別，各舉一個適合的用途。

??? quiz "看參考答案"
    - **BFS**：用 queue，一層一層往外，離起點近的先拜訪。適合找**無權重圖的最短路徑**（例如走迷宮最少幾步）。
    - **DFS**：用 stack 或遞迴，一路走到底再退回來。適合**檢查連通、找環、拓樸排序**，以及需要「試完一條路再換下一條」的問題。

### 5.3 拓撲排序 {#u5-topo}

**問題**：有些事情有先後關係（修課的擋修、程式的編譯順序），要排出一個順序，讓每條邊 $u\to v$ 的 $u$ 都排在 $v$ 前面。課本也叫它 AOV 網路（activity on vertex）。只有**沒有環的有向圖（DAG）**才排得出來。

**做法（Kahn）**：

1. 算每個點的**入度**（有幾條邊指向它）。
2. 從入度 0 的點裡挑一個（題目要求照字母順序，就挑最小的），寫進答案；把它指出去的邊拿掉，鄰居的入度減 1。
3. 重複到所有點都寫完。如果還有點沒寫，卻找不到入度 0 的點，就是有環。

邊：C→A、C→B、A→D、B→D、B→E、D→F、E→F。

| 步驟 | 入度 0、可以挑的 | 挑 | 拿掉它的邊之後，誰的入度變 0 |
|---|---|---|---|
| 1 | C | C | A、B |
| 2 | A、B | A | 沒有（D 還有 B 指向它） |
| 3 | B | B | D、E |
| 4 | D、E | D | 沒有 |
| 5 | E | E | F |
| 6 | F | F | |

答案 **C, A, B, D, E, F**。拓撲排序通常不唯一，例如 C, B, A, E, D, F 也對。

另一種做法是 DFS：每個點**做完**（後代都走完）時記下來，最後把這個順序反過來。兩種都是 $O(V+E)$。

### 5.4 觀念小考 {#u5-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** $V$ 個點、$E$ 條邊的稀疏圖（$E$ 遠小於 $V^2$），用哪一種方式存比較省空間？

1. 鄰接矩陣
2. 鄰接串列
3. 兩種一樣
4. 都要 $O(E^2)$

??? quiz "看解析"
    **B**。鄰接矩陣不管有沒有邊都要 $V^2$ 格；鄰接串列只記真的存在的邊，$O(V+E)$。邊很多（接近 $V^2$）時，矩陣查「u、v 之間有沒有邊」只要 $O(1)$，反而方便。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** Dijkstra 遇到權重是負的邊，會怎樣？

1. 一樣正確
2. 永遠跑不完
3. 只要沒有負環就一定正確
4. 可能算錯：已經確定的點，後來可能經過負邊得到更短的距離

??? quiz "看解析"
    **D**。Dijkstra 確定一個點之後就不再改它（上面的圖：B 先被確定成 2，其實是 1）。C 是 Bellman–Ford 的性質，不是 Dijkstra 的。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** Kruskal 考慮邊 (u, v) 時，怎麼知道加進去會不會成環？

1. 用 union-find 看 u、v 是不是已經在同一群
2. 看 u、v 的度數
3. 看這條邊的權重是不是比前一條大
4. 跑一次 Dijkstra

??? quiz "看解析"
    **A**。u、v 已經連通，再加 (u, v) 就會形成環；find(u) 和 find(v) 一樣就是已經連通。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 下面哪一張有向圖做不出拓撲排序？

1. 一條鏈 A→B→C
2. 沒有任何邊的 3 個點
3. 有環 A→B→C→A
4. 一棵所有邊都從爸爸指向孩子的樹

??? quiz "看解析"
    **C**。環上的點互相要排在對方前面，不可能。用 Kahn 做的話，環上每個點的入度都至少是 1，永遠等不到入度 0。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 沒有權重的圖，要找起點到每個點最少要走幾條邊，最簡單的方法是？

1. DFS
2. BFS
3. Prim
4. Kruskal

??? quiz "看解析"
    **B**。BFS 一層一層往外，第 $k$ 層的點就是離起點 $k$ 條邊，第一次被發現時的層數就是最短距離。DFS 走的路不一定最短；Prim、Kruskal 是在找最小生成樹。

</div>

**W-1.** 照字母順序（每次從入度 0 的點挑字母最小的），對這張圖做拓撲排序：B→A、B→D、C→A、A→E、D→E、E→F、C→F。

??? quiz "看參考答案"
    | 步驟 | 入度 0、可以挑的 | 挑 | 誰的入度變 0 |
    |---|---|---|---|
    | 1 | B、C | B | D（A 還有 C 指向它） |
    | 2 | C、D | C | A（F 還有 E 指向它） |
    | 3 | A、D | A | 沒有（E 還有 D） |
    | 4 | D | D | E |
    | 5 | E | E | F |
    | 6 | F | F | |

    答案 **B, C, A, D, E, F**。這張圖一共有 5 種合法的順序。注意：如果用普通的 queue（先進先出），步驟 3 會先拿 D，得到 B, C, D, A, E, F；題目說「照字母順序」時，要每次挑最小的。我用程式跑過兩種做法，也列出了全部合法順序。

**W-2.** 有向圖 S→A 1、S→B 5、A→C 3、B→C −4。用 Dijkstra 從 S 出發，依序確定哪些點？算出來的 d(C) 是多少？真正的最短距離呢？

??? quiz "看參考答案"
    | 步驟 | 確定 | 更新 | d(A), d(B), d(C) |
    |---|---|---|---|
    | 1 | S（0） | A：1、B：5 | 1, 5, ∞ |
    | 2 | A（1） | C：1＋3＝4 | 1, 5, 4 |
    | 3 | C（4） | — | 1, 5, 4 |
    | 4 | B（5） | B→C 可以變成 1，但 C 已經確定了，不再改 | 1, 5, 4 |

    Dijkstra 算出 **d(C) ＝ 4**；真正最短的是 S→B→C，$5+(-4)=$ **1**。C 在步驟 3 就被確定，因為那時 4 比 B 的 5 小；Dijkstra 假設「後面的路只會更長」，負邊破壞了這個假設。用 Bellman–Ford 才會得到 1。

### 5.5 換數字練習 {#u5-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：最小生成樹（Prim、Kruskal）

**做法**：Prim 每次挑「一端在樹內」最小的邊；Kruskal 把邊由小到大排，會成環就跳過（[5.0](#u5-0)）。權重都不同時，兩種方法得到同一棵樹。

**P-1.** 無向圖的邊和權重是 A–B 16、A–C 1、A–E 3、A–F 15、B–C 9、B–E 7、B–F 20、C–D 2、D–E 12。用 Prim 從 A 開始找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **從 A 開始**：每次挑「一端在樹內、一端在樹外」最小的邊。
    - **加入 A–C 1**：樹內變成 {A, C}。
    - **加入 C–D 2**：樹內變成 {A, C, D}。
    - **加入 A–E 3**：樹內變成 {A, C, D, E}。
    - **加入 B–E 7**：樹內變成 {A, C, D, E, B}。
    - **加入 A–F 15**：樹內變成 {A, C, D, E, B, F}。
    - **答案**：總權重 **28**。

    用動畫對答案：把 `A-B 16, A-C 1, A-E 3, A-F 15, B-C 9, B-E 7, B-F 20, C-D 2, D-E 12` 貼進 [5.0 的動畫](#u5-0)，演算法選 Prim、起點 A。


**P-2.** 無向圖的邊和權重是 A–B 7、A–C 2、A–D 12、A–F 6、B–C 20、B–D 18、B–F 17、C–D 10、D–E 14、E–F 13。用 Kruskal 找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **邊由小到大**：2、6、7、10、12、13、14、17、18、20。
    - **2（A–C）**：兩端還沒連通，加入。
    - **6（A–F）**：兩端還沒連通，加入。
    - **7（A–B）**：兩端還沒連通，加入。
    - **10（C–D）**：兩端還沒連通，加入。
    - **12（A–D）**：兩端已經連通，加了會成環，跳過。
    - **13（E–F）**：兩端還沒連通，加入。
    - **停**：已經有 $V-1=5$ 條邊。
    - **答案**：總權重 **38**。

    用動畫對答案：把 `A-B 7, A-C 2, A-D 12, A-F 6, B-C 20, B-D 18, B-F 17, C-D 10, D-E 14, E-F 13` 貼進 [5.0 的動畫](#u5-0)，演算法選 Kruskal。


**P-3.** 無向圖的邊和權重是 A–B 14、A–D 19、A–E 12、A–G 2、B–D 7、C–D 9、C–F 16、C–G 17、D–F 1、D–G 18、F–G 15。用 Prim 從 A 開始找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **從 A 開始**：每次挑「一端在樹內、一端在樹外」最小的邊。
    - **加入 A–G 2**：樹內變成 {A, G}。
    - **加入 A–E 12**：樹內變成 {A, G, E}。
    - **加入 A–B 14**：樹內變成 {A, G, E, B}。
    - **加入 B–D 7**：樹內變成 {A, G, E, B, D}。
    - **加入 D–F 1**：樹內變成 {A, G, E, B, D, F}。
    - **加入 C–D 9**：樹內變成 {A, G, E, B, D, F, C}。
    - **答案**：總權重 **45**。

    用動畫對答案：把 `A-B 14, A-D 19, A-E 12, A-G 2, B-D 7, C-D 9, C-F 16, C-G 17, D-F 1, D-G 18, F-G 15` 貼進 [5.0 的動畫](#u5-0)，演算法選 Prim、起點 A。


**P-4.** 無向圖的邊和權重是 A–B 9、A–F 19、A–G 2、B–C 4、B–D 18、B–F 7、C–D 14、C–F 5、E–G 12、F–G 17。用 Kruskal 找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **邊由小到大**：2、4、5、7、9、12、14、17、18、19。
    - **2（A–G）**：兩端還沒連通，加入。
    - **4（B–C）**：兩端還沒連通，加入。
    - **5（C–F）**：兩端還沒連通，加入。
    - **7（B–F）**：兩端已經連通，加了會成環，跳過。
    - **9（A–B）**：兩端還沒連通，加入。
    - **12（E–G）**：兩端還沒連通，加入。
    - **14（C–D）**：兩端還沒連通，加入。
    - **停**：已經有 $V-1=6$ 條邊。
    - **答案**：總權重 **46**。

    用動畫對答案：把 `A-B 9, A-F 19, A-G 2, B-C 4, B-D 18, B-F 7, C-D 14, C-F 5, E-G 12, F-G 17` 貼進 [5.0 的動畫](#u5-0)，演算法選 Kruskal。


**P-5.** 無向圖的邊和權重是 A–B 8、A–C 5、A–E 19、A–F 12、B–C 11、B–D 9、B–F 16、C–D 7、C–F 1。用 Prim 從 A 開始找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **從 A 開始**：每次挑「一端在樹內、一端在樹外」最小的邊。
    - **加入 A–C 5**：樹內變成 {A, C}。
    - **加入 C–F 1**：樹內變成 {A, C, F}。
    - **加入 C–D 7**：樹內變成 {A, C, F, D}。
    - **加入 A–B 8**：樹內變成 {A, C, F, D, B}。
    - **加入 A–E 19**：樹內變成 {A, C, F, D, B, E}。
    - **答案**：總權重 **40**。

    用動畫對答案：把 `A-B 8, A-C 5, A-E 19, A-F 12, B-C 11, B-D 9, B-F 16, C-D 7, C-F 1` 貼進 [5.0 的動畫](#u5-0)，演算法選 Prim、起點 A。


**P-6.** 無向圖的邊和權重是 A–B 6、A–D 5、A–E 12、A–F 17、A–G 1、B–C 18、B–D 8、B–E 13、C–F 15、C–G 4、D–F 7、E–F 16。用 Kruskal 找最小生成樹，寫出加入邊的順序和總權重。

??? quiz "看完整解答"
    - **邊由小到大**：1、4、5、6、7、8、12、13、15、16、17、18。
    - **1（A–G）**：兩端還沒連通，加入。
    - **4（C–G）**：兩端還沒連通，加入。
    - **5（A–D）**：兩端還沒連通，加入。
    - **6（A–B）**：兩端還沒連通，加入。
    - **7（D–F）**：兩端還沒連通，加入。
    - **8（B–D）**：兩端已經連通，加了會成環，跳過。
    - **12（A–E）**：兩端還沒連通，加入。
    - **停**：已經有 $V-1=6$ 條邊。
    - **答案**：總權重 **35**。

    用動畫對答案：把 `A-B 6, A-D 5, A-E 12, A-F 17, A-G 1, B-C 18, B-D 8, B-E 13, C-F 15, C-G 4, D-F 7, E-F 16` 貼進 [5.0 的動畫](#u5-0)，演算法選 Kruskal。


#### 題型二：Dijkstra 最短路徑

**做法**：每次確定「目前距離最小、還沒確定」的點，用它更新鄰居：新距離 ＝ 它的距離 ＋ 邊權重，比較小才換（[5.0](#u5-0)）。

**P-7.** 無向圖的邊和權重是 A–B 11、A–C 6、A–F 10、B–C 14、B–E 2、C–D 8、C–F 15、D–F 9、E–F 4。用 Dijkstra 從 A 出發，寫出每個點被確定的順序、最短距離和路徑。

??? quiz "看完整解答"
    - **一開始**：A 是 0，其他是 ∞。
    - **確定 A（0）**：更新 B 變 11、C 變 6、F 變 10。
    - **確定 C（6）**：更新 D 變 14。
    - **確定 F（10）**：更新 E 變 14。
    - **確定 B（11）**：更新 E 變 13。
    - **確定 E（13）**：沒有可以更新的。
    - **確定 D（14）**：沒有可以更新的。
    - **答案**：B：11（A→B）；C：6（A→C）；D：14（A→C→D）；E：13（A→B→E）；F：10（A→F）。

    用動畫對答案：把 `A-B 11, A-C 6, A-F 10, B-C 14, B-E 2, C-D 8, C-F 15, D-F 9, E-F 4` 貼進 [5.0 的動畫](#u5-0)，演算法選 Dijkstra、起點 A。


**P-8.** 無向圖的邊和權重是 A–B 14、A–C 9、B–C 7、B–D 18、B–E 1、C–D 16、C–E 8、C–F 3、D–E 15、D–F 10。用 Dijkstra 從 A 出發，寫出每個點被確定的順序、最短距離和路徑。

??? quiz "看完整解答"
    - **一開始**：A 是 0，其他是 ∞。
    - **確定 A（0）**：更新 B 變 14、C 變 9。
    - **確定 C（9）**：更新 D 變 25、E 變 17、F 變 12。
    - **確定 F（12）**：更新 D 變 22。
    - **確定 B（14）**：更新 E 變 15。
    - **確定 E（15）**：沒有可以更新的。
    - **確定 D（22）**：沒有可以更新的。
    - **答案**：B：14（A→B）；C：9（A→C）；D：22（A→C→F→D）；E：15（A→B→E）；F：12（A→C→F）。

    用動畫對答案：把 `A-B 14, A-C 9, B-C 7, B-D 18, B-E 1, C-D 16, C-E 8, C-F 3, D-E 15, D-F 10` 貼進 [5.0 的動畫](#u5-0)，演算法選 Dijkstra、起點 A。


**P-9.** 無向圖的邊和權重是 A–B 9、A–C 3、A–D 14、B–D 2、B–E 8、B–F 10、B–G 19、C–D 17、C–G 4、D–E 16、D–F 1。用 Dijkstra 從 A 出發，寫出每個點被確定的順序、最短距離和路徑。

??? quiz "看完整解答"
    - **一開始**：A 是 0，其他是 ∞。
    - **確定 A（0）**：更新 B 變 9、C 變 3、D 變 14。
    - **確定 C（3）**：更新 G 變 7。
    - **確定 G（7）**：沒有可以更新的。
    - **確定 B（9）**：更新 D 變 11、E 變 17、F 變 19。
    - **確定 D（11）**：更新 F 變 12。
    - **確定 F（12）**：沒有可以更新的。
    - **確定 E（17）**：沒有可以更新的。
    - **答案**：B：9（A→B）；C：3（A→C）；D：11（A→B→D）；E：17（A→B→E）；F：12（A→B→D→F）；G：7（A→C→G）。

    用動畫對答案：把 `A-B 9, A-C 3, A-D 14, B-D 2, B-E 8, B-F 10, B-G 19, C-D 17, C-G 4, D-E 16, D-F 1` 貼進 [5.0 的動畫](#u5-0)，演算法選 Dijkstra、起點 A。


**P-10.** 無向圖的邊和權重是 A–C 17、A–G 13、B–C 10、B–D 18、B–F 11、C–F 20、C–G 1、D–E 2、D–F 7、E–F 4、E–G 16、F–G 3。用 Dijkstra 從 A 出發，寫出每個點被確定的順序、最短距離和路徑。

??? quiz "看完整解答"
    - **一開始**：A 是 0，其他是 ∞。
    - **確定 A（0）**：更新 C 變 17、G 變 13。
    - **確定 G（13）**：更新 C 變 14、E 變 29、F 變 16。
    - **確定 C（14）**：更新 B 變 24。
    - **確定 F（16）**：更新 D 變 23、E 變 20。
    - **確定 E（20）**：更新 D 變 22。
    - **確定 D（22）**：沒有可以更新的。
    - **確定 B（24）**：沒有可以更新的。
    - **答案**：B：24（A→G→C→B）；C：14（A→G→C）；D：22（A→G→F→E→D）；E：20（A→G→F→E）；F：16（A→G→F）；G：13（A→G）。

    用動畫對答案：把 `A-C 17, A-G 13, B-C 10, B-D 18, B-F 11, C-F 20, C-G 1, D-E 2, D-F 7, E-F 4, E-G 16, F-G 3` 貼進 [5.0 的動畫](#u5-0)，演算法選 Dijkstra、起點 A。


**P-11.** 無向圖的邊和權重是 A–C 18、A–D 4、A–E 5、B–C 20、B–D 10、B–F 14、C–E 3、C–F 12、D–F 15。用 Dijkstra 從 A 出發，寫出每個點被確定的順序、最短距離和路徑。

??? quiz "看完整解答"
    - **一開始**：A 是 0，其他是 ∞。
    - **確定 A（0）**：更新 C 變 18、D 變 4、E 變 5。
    - **確定 D（4）**：更新 B 變 14、F 變 19。
    - **確定 E（5）**：更新 C 變 8。
    - **確定 C（8）**：沒有可以更新的。
    - **確定 B（14）**：沒有可以更新的。
    - **確定 F（19）**：沒有可以更新的。
    - **答案**：B：14（A→D→B）；C：8（A→E→C）；D：4（A→D）；E：5（A→E）；F：19（A→D→F）。

    用動畫對答案：把 `A-C 18, A-D 4, A-E 5, B-C 20, B-D 10, B-F 14, C-E 3, C-F 12, D-F 15` 貼進 [5.0 的動畫](#u5-0)，演算法選 Dijkstra、起點 A。


#### 題型三：BFS 與 DFS 的順序

**做法**：BFS 用 queue 一層一層往外；DFS 遇到第一個沒拜訪的鄰居就走過去，走不下去才退回（[5.2](#u5-bfs)）。

**P-12.** 無向圖的邊是 A–D、B–E、B–F、B–G、C–G、D–E、D–F、D–G、E–G。從 A 出發，鄰居照字母順序，寫出 BFS 和 DFS 的拜訪順序。

??? quiz "看完整解答"
    **BFS（A, D, E, F, G, B, C）**：

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | A | D | D | D |
    | D | A, E, F, G | E, F, G | E F G |
    | E | B, D, G | B | F G B |
    | F | B, D | — | G B |
    | G | B, C, D, E | C | B C |
    | B | E, F, G | — | C |
    | C | G | — | （空） |

    **DFS（A, D, E, B, F, G, C）**：每次走到第一個還沒拜訪的鄰居，走不下去才退回。往下走的邊依序是 A→D、D→E、E→B、B→F、B→G、G→C。

    用動畫對答案：把 `A-D, B-E, B-F, B-G, C-G, D-E, D-F, D-G, E-G` 貼進 [5.2 的動畫](#u5-bfs)，起點 A，演算法選 BFS、DFS 各跑一次。


**P-13.** 無向圖的邊是 A–B、A–G、B–C、B–D、B–F、B–G、C–E、D–F、E–F、F–G。從 C 出發，鄰居照字母順序，寫出 BFS 和 DFS 的拜訪順序。

??? quiz "看完整解答"
    **BFS（C, B, E, A, D, F, G）**：

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | C | B, E | B, E | B E |
    | B | A, C, D, F, G | A, D, F, G | E A D F G |
    | E | C, F | — | A D F G |
    | A | B, G | — | D F G |
    | D | B, F | — | F G |
    | F | B, D, E, G | — | G |
    | G | A, B, F | — | （空） |

    **DFS（C, B, A, G, F, D, E）**：每次走到第一個還沒拜訪的鄰居，走不下去才退回。往下走的邊依序是 C→B、B→A、A→G、G→F、F→D、F→E。

    用動畫對答案：把 `A-B, A-G, B-C, B-D, B-F, B-G, C-E, D-F, E-F, F-G` 貼進 [5.2 的動畫](#u5-bfs)，起點 C，演算法選 BFS、DFS 各跑一次。


**P-14.** 無向圖的邊是 A–E、A–G、B–E、B–G、C–E、C–F、C–G、D–E、D–G、F–G、G–H。從 A 出發，鄰居照字母順序，寫出 BFS 和 DFS 的拜訪順序。

??? quiz "看完整解答"
    **BFS（A, E, G, B, C, D, F, H）**：

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | A | E, G | E, G | E G |
    | E | A, B, C, D | B, C, D | G B C D |
    | G | A, B, C, D, F, H | F, H | B C D F H |
    | B | E, G | — | C D F H |
    | C | E, F, G | — | D F H |
    | D | E, G | — | F H |
    | F | C, G | — | H |
    | H | G | — | （空） |

    **DFS（A, E, B, G, C, F, D, H）**：每次走到第一個還沒拜訪的鄰居，走不下去才退回。往下走的邊依序是 A→E、E→B、B→G、G→C、C→F、G→D、G→H。

    用動畫對答案：把 `A-E, A-G, B-E, B-G, C-E, C-F, C-G, D-E, D-G, F-G, G-H` 貼進 [5.2 的動畫](#u5-bfs)，起點 A，演算法選 BFS、DFS 各跑一次。


**P-15.** 無向圖的邊是 A–B、A–D、A–E、B–D、B–F、C–E、C–F、D–E、D–H、F–G。從 D 出發，鄰居照字母順序，寫出 BFS 和 DFS 的拜訪順序。

??? quiz "看完整解答"
    **BFS（D, A, B, E, H, F, C, G）**：

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | D | A, B, E, H | A, B, E, H | A B E H |
    | A | B, D, E | — | B E H |
    | B | A, D, F | F | E H F |
    | E | A, C, D | C | H F C |
    | H | D | — | F C |
    | F | B, C, G | G | C G |
    | C | E, F | — | G |
    | G | F | — | （空） |

    **DFS（D, A, B, F, C, E, G, H）**：每次走到第一個還沒拜訪的鄰居，走不下去才退回。往下走的邊依序是 D→A、A→B、B→F、F→C、C→E、F→G、D→H。

    用動畫對答案：把 `A-B, A-D, A-E, B-D, B-F, C-E, C-F, D-E, D-H, F-G` 貼進 [5.2 的動畫](#u5-bfs)，起點 D，演算法選 BFS、DFS 各跑一次。


**P-16.** 無向圖的邊是 A–B、A–C、A–E、A–G、B–C、B–G、C–F、D–F、D–G、E–F、F–G。從 B 出發，鄰居照字母順序，寫出 BFS 和 DFS 的拜訪順序。

??? quiz "看完整解答"
    **BFS（B, A, C, G, E, F, D）**：

    | 拿出 | 鄰居（字母順序） | 放進 queue | queue（左邊先出） |
    |---|---|---|---|
    | B | A, C, G | A, C, G | A C G |
    | A | B, C, E, G | E | C G E |
    | C | A, B, F | F | G E F |
    | G | A, B, D, F | D | E F D |
    | E | A, F | — | F D |
    | F | C, D, E, G | — | D |
    | D | F, G | — | （空） |

    **DFS（B, A, C, F, D, G, E）**：每次走到第一個還沒拜訪的鄰居，走不下去才退回。往下走的邊依序是 B→A、A→C、C→F、F→D、D→G、F→E。

    用動畫對答案：把 `A-B, A-C, A-E, A-G, B-C, B-G, C-F, D-F, D-G, E-F, F-G` 貼進 [5.2 的動畫](#u5-bfs)，起點 B，演算法選 BFS、DFS 各跑一次。


### 5.6 考古題變化題 {#u5-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 Q8](#ex-115-q8)・換起點・換演算法）同一張圖（邊：AB 2、AC 4、AE 5、BC 1、BD 9、BF 7、CE 6、CF 10、DF 8、EF 3）。(a) 用 Kruskal 找最小生成樹，寫出每條邊加入或跳過的理由 (b) 改從 D 開始用 Prim，邊的加入順序是什麼？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題從 A 用 Prim；這題換 Kruskal，再換起點，確認兩種方法得到同樣的總權重。
    - **(a) Kruskal**（由小到大）：
        - BC 1 加入；AB 2 加入；EF 3 加入。
        - AC 4：A、C 已經透過 B 連在一起，**會成環，跳過**。
        - AE 5 加入（把 {A,B,C} 和 {E,F} 連起來）。
        - CE 6、BF 7：都會成環，跳過。
        - DF 8 加入，已經 5 條邊（6 個點），結束。總權重 $1+2+3+5+8=$ **19**。
    - **(b) Prim 從 D**：D 只有 BD 9、DF 8 → **DF 8**；從 {D,F} 出去最小的是 **FE 3**；再來是 **EA 5**（比 CE 6、BF 7 小）；接著 **AB 2**、**BC 1**。總權重一樣是 **19**。
    - **觀察**：Prim 從 D 開始時，第一條邊就是 8，但最後的樹跟 Kruskal 完全一樣（這張圖的權重都不同，最小生成樹唯一）。

    我用程式跑過 Kruskal 和 Prim，加入的邊和總權重都一樣。


**考古變化 2.**（改自 [105 Q8](#ex-105-q8)・換起點）同一張圖（(A,B) 10、(A,C) 9、(B,C) 14、(B,D) 3、(B,E) 5、(C,E) 7、(D,F) 6、(D,G) 1、(E,F) 2、(E,H) 8、(F,G) 7、(G,H) 11、(G,I) 8、(H,I) 4），鄰居照字母順序。(1) 從 A 做 BFS (2) 從 I 做 DFS (3) 從 A 做 Prim

??? quiz "看完整解答"
    - **跟原題差在哪**：起點全部換了；DFS 從 I 出發會一路往深處走，跟 BFS 的順序差很多。
    - **(1) BFS 從 A**：A 的鄰居 B、C；B 帶出 D、E；C 沒有新的；D 帶出 F、G；E 帶出 H；G 帶出 I。
        - 順序：**A, B, C, D, E, F, G, H, I**。
    - **(2) DFS 從 I**：I 的鄰居 G、H，先走 G；G 的鄰居 D、F、H、I，先走 D；D → B；B → A；A → C；C → E；E → F；F 都走過了，退回 E → H。
        - 順序：**I, G, D, B, A, C, E, F, H**。
    - **(3) Prim 從 A**：AC 9 → CE 7 → EF 2 → EB 5 → BD 3 → DG 1 → EH 8 → HI 4，總權重 **39**（跟原題的 Kruskal、從 I 的 Prim 一樣）。
        - 第一步只能在 AB 10、AC 9 裡選，所以先選 9；之後每一步都選「樹內連到樹外」最小的邊。

    我用程式跑過 BFS、DFS（鄰居照字母順序）和 Prim，答案一樣。


**考古變化 3.**（改自 [107 Q5(1)](#ex-107-q5-1)、[103 Q7(1)](#ex-103-q7-1)・換資料）一棵二元樹（每個內部節點都有兩個孩子）的 BFS 是 a, b, c, d, e, f, g, h, i，DFS（preorder）是 a, b, d, e, h, i, c, f, g。畫出這棵樹。

??? quiz "看完整解答"
    - **跟原題差在哪**：資料換了；這題每個內部節點都有兩個孩子，左右不會有歧義。
    - **方法**：照 DFS 的順序一個一個放。DFS 的下一個點，要嘛是目前這個點的孩子，要嘛是某個祖先的孩子；用 BFS 判斷它跟誰同一層（BFS 裡兄弟會排在一起）。
    - **逐步**：
        - a 是根。b 是 a 的孩子；d 是 b 的孩子。
        - e：BFS 裡 e 緊接在 d 後面、都排在 c 後面，跟 d 在同一層，所以 e 不是 d 的孩子，而是 d 的兄弟，也就是 b 的右孩子。
        - h、i：BFS 裡排在最後一層，DFS 接在 e 後面 → e 的兩個孩子。
        - c：BFS 裡 b 後面是 c → c 是 b 的兄弟，a 的右孩子；f、g 是 c 的孩子。
    - **答案**：
        ```text
                a
              /   \
             b     c
            / \   / \
           d   e f   g
              / \
             h   i
        ```

    我用程式由這棵樹算出 BFS 和 DFS，跟題目給的一樣。


### 單元 5 小考 {#u5-quiz}

**5-1.** 同一張圖用 Kruskal，加邊的順序？

??? quiz "看答案"
    先把邊照權重排好：BC 1、AB 2、EF 3、AC 4、AE 5、CE 6、BF 7、DF 8、BD 9、CF 10。依序考慮：

    | 邊 | 判斷 | 目前連通的群 |
    |---|---|---|
    | BC 1 | 加入 | {B,C} |
    | AB 2 | 加入 | {A,B,C} |
    | EF 3 | 加入 | {A,B,C}、{E,F} |
    | AC 4 | A、C 已連通，成環，跳過 | |
    | AE 5 | 加入，兩群合併 | {A,B,C,E,F} |
    | CE 6 | 已連通，跳過 | |
    | BF 7 | 已連通，跳過 | |
    | DF 8 | 加入 | 全部 6 個點，已有 5 條邊，結束 |

    加入順序 **1, 2, 3, 5, 8**，總權重 19，跟 Prim 一樣（MST 的權重唯一）。

## 單元 6：遞迴計數與 DP {#u6}

!!! key "一句話重點"
    這類題和離散數學的「建立遞迴」是同一件事：**看最後一步（或第一步）有幾種可能**。

### 6.0 觀念課：遞迴＋記住算過的答案 {#u6-0}

#### 為什麼需要 DP

費氏數列 $f(n)=f(n-1)+f(n-2)$ 直接遞迴，$f(5)$ 會呼叫 15 次，因為 $f(3)$、$f(2)$ 被重複算了好幾次。如果算過就**記在表裡**，$f(0)$ 到 $f(5)$ 每個只算一次。

**動態規劃（DP）＝ 遞迴的拆法 ＋ 把子問題的答案記下來**。所以 DP 題的核心，其實是寫出正確的遞迴式。

先看直接遞迴的呼叫樹（橘色是「之前算過、又重算一次」的），再把寫法切換成「算過就記在表裡」比較：

<div class="viz" data-viz="calltree" data-n="5"></div>

#### 寫遞迴式的四步

1. **定義狀態**：用一句話說清楚 $g(i,j)$ 是什麼，例如「只用前 $i$ 種硬幣湊出 $j$ 元的方法數」。
2. **看最後一步（或第一步）分類**：「有沒有用到第 $i$ 種硬幣」。
3. **寫邊界**：$j=0$ 時有 1 種（什麼都不放）；$j<0$ 時 0 種。
4. **用小數字驗證**：列出來數，跟遞迴算的比。

**例子**：用 1 元、2 元湊 4 元，不計順序。

$g(i,j)=g(i-1,j)+g(i,j-c_i)$：不用第 $i$ 種，或至少用一個第 $i$ 種（用掉一個後還可以再用，所以第一個參數還是 $i$）。

| | $j=0$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 只用 1 元 | 1 | 1 | 1 | 1 | 1 |
| 用 1、2 元 | 1 | 1 | 2 | 2 | 3 |

答案 3：1+1+1+1、1+1+2、2+2 ✓。表格每一格 ＝ 上面一格 ＋ 同一列往左 2 格。

#### Catalan 數：看第一對括號

3 對括號的合法排法：`((()))`、`(()())`、`(())()`、`()(())`、`()()()`，共 5 種。

看**第一個左括號跟哪個右括號配對**：它們中間有 $k$ 對，右邊還有 $n-1-k$ 對，兩邊各自任意合法排列。
$$C_n=\sum_{k=0}^{n-1}C_kC_{n-1-k}$$

$C_3=C_0C_2+C_1C_1+C_2C_0=2+1+2=5$ ✓。同樣的拆法也適用在「$n$ 個節點的二元樹有幾種形狀」（根的左子樹有 $k$ 個節點）和 stack 的輸出順序。

!!! key "DP 題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 寫遞迴式 | 定義狀態 → 看最後一步分類 → 寫邊界 → 用小數字驗證 |
    | 組合數（硬幣、郵票） | $g(i,j)=g(i-1,j)+g(i,j-c_i)$，表格從左上往右下填 |
    | 鋪磚、括號、BST 形狀 | 看最後一塊（或第一對括號、根）怎麼放；Catalan：$C_n=\sum C_kC_{n-1-k}$ |
    | stack 輸出合不合法 | 輸出 X 時，比 X 早進去、還沒出來的，之後要倒序出來 |
    | LCS、0/1 背包 | 填二維表，右下角是答案，再從右下角往回走找出解（[6.3](#u6-classic)） |

    名詞對照：dynamic programming（動態規劃）、memoization（記表）、optimal substructure（最佳子結構）、overlapping subproblems（子問題重疊）、Catalan number（卡塔蘭數）。

!!! read "還不懂？看別人怎麼講"
    - **中文投影片**：台大資訊之芽〈[動態規劃](https://www.csie.ntu.edu.tw/~sprout/algo2019/ppt_pdf/week07/dynamic_programming_1.pdf)〉從鋪骨牌推出費氏數列，跟這節 T-3 是同一題；台大演算法設計與分析（陳縕儂）的 [DP 投影片](https://www.csie.ntu.edu.tw/~yvchen/f111-ada/doc/220929_Dynamic-Programming-1.pdf)。
    - **中文文章**：iThome 鐵人賽[談硬幣問題的文章](https://ithelp.ithome.com.tw/articles/10221988)（面額 1、2、5 湊 11 元）。注意它算的是「最少幾枚硬幣」，這節和 112 Q4 算的是「有幾種組合」，遞迴式不一樣，可以兩個對照著看。

#### 換你試試

**T-1.** 用 1、2、3 元湊 4 元（不計順序），有幾種？

??? quiz "看答案"
    填表，每格 ＝ 上一列同一格（不用新硬幣）＋ 同一列往左「硬幣面額」格（至少用一個）：

    | | $j=0$ | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|---|
    | 只用 1 元 | 1 | 1 | 1 | 1 | 1 |
    | 用 1、2 元 | 1 | 1 | 2 | 2 | 3 |
    | 用 1、2、3 元 | 1 | 1 | 2 | 3 | **4** |

    最後一格：$3+g(3\text{ 種},1)=3+1=4$。列出來：1+1+1+1、1+1+2、2+2、1+3 ✓。

**T-2.** 3 個不同的鍵可以組成幾種形狀的 BST？

??? quiz "看答案"
    看哪個鍵當根（鍵 1 ＜ 2 ＜ 3）：

    - 根 1：左邊 0 個、右邊 2 個 → $C_0C_2=1\times2=2$
    - 根 2：左右各 1 個 → $C_1C_1=1$
    - 根 3：左邊 2 個 → $C_2C_0=2$

    共 $C_3=2+1+2=$ **5** 種。

**T-3.** 用 $2\times1$ 骨牌鋪滿 $2\times3$，有幾種？

??? quiz "看答案"
    看最右邊：一張直放，前面是 $2\times(n-1)$ → $a_{n-1}$；兩張橫放疊在一起，前面是 $2\times(n-2)$ → $a_{n-2}$。

    $a_n=a_{n-1}+a_{n-2}$，$a_1=1$（一張直放）、$a_2=2$（兩直或兩橫），$a_3=2+1=$ **3**。

    列出來（｜是直放、＝是兩張橫放疊起來）：｜｜｜、｜＝、＝｜ ✓。

### 6.1 Catalan 數 {#u6-1}

$C_n=\frac{1}{n+1}\binom{2n}{n}$：1, 1, 2, 5, 14, 42, …，遞迴 $C_n=\sum_{k=0}^{n-1}C_kC_{n-1-k}$。

以下都是 $C_n$：$n$ 對合法括號、$n$ 個節點的二元樹形狀數、$n$ 個元素的 stack 輸出排列數。

**公式 $\frac{1}{n+1}\binom{2n}{n}$ 從哪裡來**：把左括號看成「往右上走一步」、右括號看成「往右下走一步」。$n$ 對括號是一條走 $2n$ 步、最後回到地面的路線，合法 ⇔ 路線從來沒有掉到地面以下。

1. **不管合不合法**：$2n$ 步裡選 $n$ 步往上，共 $\binom{2n}{n}$ 條。
2. **不合法的**：找到第一次掉到 $-1$ 的地方，把**之後**的每一步上下翻轉，終點會從 0 變成 $-2$。反過來，每條終點在 $-2$ 的路線也都翻得回來，所以兩邊一樣多。終點在 $-2$ ＝ $2n$ 步裡只有 $n-1$ 步往上，共 $\binom{2n}{n-1}$ 條。
3. 相減：$C_n=\binom{2n}{n}-\binom{2n}{n-1}=\binom{2n}{n}\left(1-\frac{n}{n+1}\right)=\frac{1}{n+1}\binom{2n}{n}$。

檢查 $n=3$：$\binom63-\binom62=20-15=5$ ✓。

<div id="ex-114-q4"></div>

!!! example "114 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. A simple rule for the valid parenthesis format in a string consisting of left and right parentheses is that, for each pair of left parenthesis and right parenthesis, the left should appear first, followed by the right, possibly interrupted by zero or more pairs of left and right parentheses. For example, `()()`, `(())`, and `(())()` are valid. But, `)(`, `())(`, and `))()((` are invalid. Let $p(n)$, $n\ge0$, denote the number of valid parenthesis strings for $n$ pairs of left and right parentheses. It is assumed that $p(0)=1$. Additionally, $p(1)=1$; $p(2)=2$, representing `()()` and `(())`.

    (a) (5%) What is the value of $p(3)$?

    (b) (10%) Please give the recurrence relation for calculating $p(n)$, for $n\ge3$.

    </div>

    **這題在問什麼**　合法的括號字串：每一對括號都是左括號在前、右括號在後，中間可以夾 0 對或好幾對括號。$p(n)$ 是 $n$ 對括號能排出幾種合法字串，已知 $p(0)=1$、$p(1)=1$、$p(2)=2$。(a) 求 $p(3)$。(b) 寫出計算 $p(n)$（$n\ge3$）的遞迴式（recurrence relation）。

    **怎麼解**　(a) 直接列出來。(b) 看**第一個左括號和跟它配對的右括號**：這一對把字串切成「括號裡面」和「括號後面」兩段，兩段各自都是合法字串。裡面有 $k$ 對、後面就有 $n-1-k$ 對，$k$ 從 0 到 $n-1$ 全部加起來。

    **詳解**

    **(a)** $p(3)=$ **5**：`((()))`、`(()())`、`(())()`、`()(())`、`()()()`。

    **(b)** 合法字串一定長成 `(A)B`：最前面的左括號和它配對的右括號包住 A，後面接 B，A、B 都是合法字串（可以是空的）。A 有 $k$ 對（$p(k)$ 種）、B 有 $n-1-k$ 對（$p(n-1-k)$ 種）：

    $$p(n)=\sum_{k=0}^{n-1}p(k)\,p(n-1-k)$$

    用 $n=3$ 看看每一項對應哪些字串：

    - $k=0$（A 空的、B 有 2 對）：`()(())`、`()()()`，$p(0)p(2)=2$ 個
    - $k=1$（A 有 1 對、B 有 1 對）：`(())()`，$p(1)p(1)=1$ 個
    - $k=2$（A 有 2 對、B 空的）：`((()))`、`(()())`，$p(2)p(0)=2$ 個

    合起來 $2+1+2=5$，就是 (a) 列出來的 5 個。這個數列是 Catalan 數。

<div class="vq" data-qid="v-114-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q4.** 同樣是 Catalan 數的遞迴，改成數 $n$ 個節點的二元樹有幾種形狀。另外 [6.6 考古變化 1](#q-u6-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Let $b(n)$ denote the number of structurally different binary trees with $n$ nodes, where $b(0)=1$ counts the empty tree.

(a) Give a recurrence relation for $b(n)$, $n\ge1$.

(b) Compute $b(4)$.

(c) Explain why $b(n)$ is equal to $p(n)$, the number of valid strings of $n$ pairs of parentheses in the original question.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題「`(A)B` 拆開」一樣：二元樹拿掉根之後，剩下左子樹和右子樹，兩邊的節點數加起來是 $n-1$。

    **詳解**

    **(a)** 左子樹有 $k$ 個節點（$b(k)$ 種）、右子樹有 $n-1-k$ 個（$b(n-1-k)$ 種），兩邊獨立選：

    $$b(n)=\sum_{k=0}^{n-1}b(k)\,b(n-1-k)$$

    **(b)** $b(0)=1$、$b(1)=1$、$b(2)=2$、$b(3)=5$，

    $$\begin{aligned}b(4)&=b(0)b(3)+b(1)b(2)\\&\quad+b(2)b(1)+b(3)b(0)\\&=5+2+2+5=14\end{aligned}$$

    **(c)** 兩邊是同一個遞迴式、同樣的初始值 $b(0)=p(0)=1$，所以每一項都相等。也可以直接對應：左子樹 L、右子樹 R 的樹，對應括號字串 `(L)R`，其中 L、R 是兩棵子樹各自對應的字串。這是一對一的對應。

    我用程式把 4 個節點的二元樹全部列出來，剛好 14 種。

    **答案**：(a) $b(n)=\sum_{k=0}^{n-1}b(k)\,b(n-1-k)$；(b) $b(4)=14$；(c) 同一個遞迴式和初始值，左子樹 L、右子樹 R 對應字串 (L)R。

</div>

<div id="ex-111-q2"></div>

!!! example "111 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Suppose four symbols A, B, C, D are input into a stack sequentially. Four PUSH operations and four POP operations are used for the stack. There are some sequences are impossible output from the all possible combinations of PUSH and POP. Please give the number of each impossible case with AXXX, BXXX, CXXX, DXXX separately.

    </div>

    **這題在問什麼**　A, B, C, D 依序 push 進 stack，中間可以隨時 pop，總共 4 次 PUSH、4 次 POP，pop 出來的順序就是輸出。4 個字母的排列有 24 種，有些是不可能的輸出。分別回答：A 開頭（AXXX）、B 開頭、C 開頭、D 開頭的排列裡，各有幾個不可能？

    **怎麼解**　判斷一個輸出可不可能：輸出某個字母 X 的時候，比 X 早 push、但還沒輸出的字母都壓在 stack 裡，之後一定要**倒過來**（後 push 的先出來）。每種開頭各有 6 個排列，照這個規則逐一檢查。

    **詳解**　可能的輸出共 $C_4=14$ 個，24 個排列裡不可能的有 10 個。依開頭字母：

    | 開頭 | 不可能的序列 | 個數 |
    |---|---|---|
    | A | ADBC | 1 |
    | B | BDAC | 1 |
    | C | CABD、CADB、CDAB | 3 |
    | D | 除了 DCBA 以外的 5 個 | 5 |

    - **A 開頭**：A push 了馬上 pop，剩下 B、C、D 就是 3 個字母的同一個問題，可能的有 $C_3=5$ 個。不可能的是 ADBC：D 出來時 B、C 都還在 stack 裡（C 在上面），C 要比 B 早出來。
    - **B 開頭**：A 壓在 stack 底下。BDAC 不可能：D 出來時 A、C 都在 stack 裡（C 在上面），要先 C 後 A。其他 5 個都做得到。
    - **C 開頭**：A、B 都在 stack 裡，B 在上面，B 一定要比 A 早出來：CA 開頭的 CABD、CADB 都不可能；CD 開頭時 A、B 還在裡面，只能 CDBA，CDAB 不可能。
    - **D 開頭**：A、B、C 全部在 stack 裡，只能照 C、B、A 的順序出來，6 個裡只有 DCBA 做得到。

    答案：AXXX **1** 個、BXXX **1** 個、CXXX **3** 個、DXXX **5** 個，共 10 個。

<div class="vq" data-qid="v-111-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q2.** 同樣是 stack 能產生哪些輸出，改成給 5 個數的序列，判斷可不可能，可能的要寫出 push、pop 的順序。另外 [6.6 考古變化 2](#q-u6-exam-2) 也改自這題。

<div class="en-q" markdown="1">

The numbers 1, 2, 3, 4, 5 are pushed onto a stack in this order, and POP operations may be performed at any time. For each output sequence below, decide whether it is possible. If it is, give the sequence of operations, writing u for PUSH and o for POP.

(a) 3 2 5 4 1 (b) 3 1 2 5 4 (c) 4 5 3 2 1 (d) 2 5 3 1 4

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照輸出一個一個模擬：要輸出 $x$，就先把還沒 push 的數 push 到 $x$ 為止，這時 $x$ 必須在 stack 的最上面才能 pop；如果 $x$ 已經在 stack 裡、但不在最上面，就不可能。

    **詳解**

    - **(a) 可能**：push 1、2、3，pop 3、pop 2；push 4、5，pop 5、pop 4、pop 1。操作是 `uuuoouuooo`。
    - **(b) 不可能**：輸出 3 之後，stack 裡是 1、2（2 在上面），下一個要輸出 1，但 1 被 2 壓著。
    - **(c) 可能**：push 1、2、3、4，pop 4；push 5，pop 5；再 pop 3、2、1。操作是 `uuuuouoooo`。
    - **(d) 不可能**：輸出 2（push 1、2，pop 2），輸出 5（push 3、4、5，pop 5），這時最上面是 4，要輸出的 3 被 4 壓著。

    判斷的規則：不可能的序列裡，一定有某三個數 $i\lt j\lt k$ 依「$k$、$i$、$j$」的順序出現（先出大的，再出最小的，再出中間的）。(b) 的 3、1、2，(d) 的 5、3、4 都是這種樣子。

    我用程式模擬過這四個序列，結果一樣。

    **答案**：(a) 可能，uuuoouuooo；(b) 不可能；(c) 可能，uuuuouoooo；(d) 不可能。

</div>

<div class="viz" data-viz="stack" data-input="ABCD" data-output="CABD" data-title="111 Q2：CABD 為什麼不可能（改成 CBDA 看看做得到的）"></div>

<div id="ex-102-q1-3"></div>

!!! example "102 Q1(3)（4%）"
    <div class="en-q" markdown="1">

    1\. **Multiple-choice questions (total 20%; each subquestion deserves 4%):**

    There may be **ZERO or MORE correct answers** in each subquestion. If there is no correct answer, please give the answer “None”.

    (3) In a stack structure, let u denote a push operation and o denote a pop operation. After a sequence of stack operations, consisting of 3 pushes and 3 pops, an input sequence 123 may change its order. For example, after uouuoo is performed, 123 will become 132. Which sequence(s) cannot be obtained from input 123 by stack operations? (A) 213 (B) 231 (C) 312 (D) 321.

    </div>

    **這題在問什麼**　102 Q1 是 5 小題複選題（其他小題在 [3.2](#ex-102-q1-1)、[3.3](#ex-102-q1-2)、[3.5](#ex-102-q1-5)）。(3) 1、2、3 依序進 stack，u 表示 push、o 表示 pop，一共 3 次 push、3 次 pop，pop 出來的順序就是輸出。例如 uouuoo：push 1、pop 1、push 2、push 3、pop 3、pop 2，輸出 132。問 213、231、312、321 哪些**做不到**。

    **怎麼解**　用上面 [111 Q2](#ex-111-q2) 的判斷技巧：輸出某個數 X 的時候，比 X 早 push、但還沒輸出的數都還壓在 stack 裡，之後一定要**倒過來**輸出。做得到的，直接寫出 u、o 的順序；做不到的，指出哪裡卡住。

    **詳解**

    - (A) 213：uuooou（push 1、push 2、pop 2、pop 1、push 3、pop 3），做得到。
    - (B) 231：uuouoo（push 1、push 2、pop 2、push 3、pop 3、pop 1），做得到。
    - (C) 312：要先輸出 3，1 和 2 一定已經 push 進去，而且 2 壓在 1 上面，下一個 pop 出來的只能是 2，不可能是 1。**做不到**。
    - (D) 321：uuuooo（三個都 push 再 pop 三次），做得到。

    答案 **C**。3 個數一共 $3!=6$ 種排列，做得到的是 $C_3=5$ 種，只有 312 做不到。

<div class="vq" data-qid="v-102-q1-3" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1(3).** 同樣用 u 表示 push、o 表示 pop，改成給操作字串，判斷合不合法、輸出是什麼。

<div class="en-q" markdown="1">

In a stack structure, let u denote a push operation and o denote a pop operation. The input sequence is 1234. For each operation string below, give the output sequence, or say that the string is invalid because it pops from an empty stack.

(A) uuouoouo (B) uoouuouo (C) uuuoouoo (D) uuooouuo

How many valid operation strings consisting of 4 pushes and 4 pops are there?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照字串一步一步做：u 就把下一個數 push 進去，o 就 pop 最上面的數輸出。任何時候 o 的個數超過 u 的個數，就是從空的 stack pop，不合法。

    **詳解**

    - **(A)** push 1、push 2、pop **2**、push 3、pop **3**、pop **1**、push 4、pop **4** → 輸出 **2314**。
    - **(B)** push 1、pop **1**、再 pop 時 stack 是空的 → **不合法**。
    - **(C)** push 1、2、3，pop **3**、pop **2**，push 4、pop **4**、pop **1** → 輸出 **3241**。
    - **(D)** push 1、2，pop **2**、pop **1**，再 pop 時 stack 是空的 → **不合法**。

    合法的字串要滿足：從頭讀到任何位置，u 的個數都不少於 o 的個數，最後各 4 個。這種字串的個數是 Catalan 數 ${C_4=\frac15\binom84=14}$，也就是原題說的「4 個數一共 14 種輸出」。

    我用程式把 $2^8$ 種字串全部試過，合法的剛好 14 個。

    **答案**：(A) 2314；(B) 不合法；(C) 3241；(D) 不合法；合法的字串共 14 個。

</div>

<div class="viz" data-viz="stack" data-input="123" data-output="312" data-title="102 Q1(3)：312 為什麼做不到（改成 231 看看做得到的）"></div>

### 6.2 寫遞迴式 {#u6-2}

<div id="ex-112-q4"></div>

!!! example "112 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (10%) The stamp cost problem (SCP) is to stick the exact cost of stamps on an envelope. In the post office, there are five types of stamps: 1, 2, 3, 4, 5 dollars. You are asked to calculate all possible combination ways for getting $j$ dollars. Let $g(i,j)$ denote the number of combination ways for $j$ dollars, where only stamps with $1, 2, \dots, i$ dollars are used. Note that $i$ and $j$ are both positive integers, $1\le i\le5$ and $1\le j\le n$ (an integer constant). For example, $g(2,3)=2$, since there are two ways for constituting 3 dollars with 1-dollar and 2-dollar stamps: 1+1+1 and 1+2. As another example, $g(3,4)=4$, since four ways can be used to get 4 dollars with 1-dollar, 2-dollar and 3-dollar stamps: 1+1+1+1, 1+1+2, 2+2 and 1+3. However, the stamps with 3-dollar and 4-dollar have been sold out (no such stamps) today. Other stamps are assumed to be unlimited. Please give the recursive formula to calculate $g(i,j)$. You can assume that $g(i,0)=1$, $g(i,j)=0$ for $1\le i\le5$ and $j\le-1$.

    </div>

    **這題在問什麼**　郵局有 1、2、3、4、5 元五種郵票，要貼出剛好 $j$ 元。$g(i,j)$ ＝ 只用 1 到 $i$ 元的郵票湊出 $j$ 元的組合數，不計順序（1+2 和 2+1 算同一種）。例子 $g(2,3)=2$、$g(3,4)=4$ 是還沒賣完時的算法；但**今天 3 元和 4 元的郵票賣完了**，其他郵票無限量。寫出計算 $g(i,j)$ 的遞迴式；可以假設 $g(i,0)=1$（湊 0 元只有「什麼都不貼」一種），$j<0$ 時 $g(i,j)=0$。

    **怎麼解**　把組合分成兩類：**完全沒用到 $i$ 元郵票**的，和**至少用了一張 $i$ 元郵票**的。第一類就是 $g(i-1,j)$；第二類先拿掉一張 $i$ 元，剩下的 $j-i$ 元還是可以用 1 到 $i$ 元，所以是 $g(i,j-i)$。3 元、4 元賣完了，$i=3,4$ 時沒有第二類。

    **詳解**

    $$g(i,j)=\begin{cases}g(i-1,j)+g(i,j-i)\\\quad\text{if } i=2\text{ or }5\\[2pt]g(i-1,j)\\\quad\text{if } i=3\text{ or }4\\[2pt]1\\\quad\text{if } i=1\end{cases}$$

    加上題目給的邊界：$g(i,0)=1$，$j<0$ 時 $g(i,j)=0$。$i=1$ 時只有 1 元郵票，湊任何 $j\ge0$ 元都只有一種（全部貼 1 元）。

    **代一個數字**：湊 5 元，可以用 1、2、5 元，答案應該是 4 種（5；2+2+1；2+1+1+1；1+1+1+1+1）。用遞迴式：

    $$\begin{aligned}g(5,5)&=g(4,5)+g(5,0)\\&=g(2,5)+1\\&=g(1,5)+g(2,3)+1\\&=1+2+1=4\end{aligned}$$

    其中 $g(4,5)=g(3,5)=g(2,5)$，因為 4 元、3 元都沒有。這就是經典的**硬幣找零（coin change）**組合數。

<div class="vq" data-qid="v-112-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q4.** 同樣是用郵票湊出金額，改成「貼的順序不同算不同」，跟原題不計順序比較。另外 [6.6 考古變化 3](#q-u6-exam-3) 也改自這題。

<div class="en-q" markdown="1">

Stamps of 1, 2 and 3 dollars are available. Let $f(j)$ be the number of ways to stick stamps in a row on an envelope so that the total is exactly $j$ dollars, where the order matters (so 1 + 2 and 2 + 1 are different).

(a) Give a recurrence relation for $f(j)$, together with the initial values.

(b) Compute $f(5)$.

(c) How many ways are there to make 5 dollars if the order does not matter, as in the original question?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　有順序時看「最後一張」：最後一張是 1、2 或 3 元，前面要湊 $j-1$、$j-2$ 或 $j-3$ 元。沒有順序時要避免重複計算，所以原題用 $g(i,j)$ 限制「只用前 $i$ 種郵票」。

    **詳解**

    **(a)**

    $$f(j)=f(j-1)+f(j-2)+f(j-3)$$

    初始值 $f(0)=1$（什麼都不貼也是一種），$j<0$ 時 $f(j)=0$。

    **(b)** $f(1)=1$、$f(2)=2$、$f(3)=1+1+2=4$、$f(4)=4+2+1=7$、

    $$f(5)=7+4+2=13$$

    **(c)** 不計順序只有 **5 種**：3＋2、3＋1＋1、2＋2＋1、2＋1＋1＋1、1＋1＋1＋1＋1。也就是原題的 $g(3,5)$。有順序時同一組郵票的不同排列都分開算，例如 3＋2 和 2＋3 是兩種，所以多很多。

    我用程式把所有排法列出來，有順序的 13 種，不計順序的 5 種。

    **答案**：(a) $f(j)=f(j-1)+f(j-2)+f(j-3)$，$f(0)=1$；(b) $f(5)=13$；(c) 5 種。

</div>

<div id="ex-113-q4"></div>

!!! example "113 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. A large block with a height of 2 units and a width of $m$ units, denoted by $2\times m$, can be decomposed into small pieces of two possible types: L-shape (with three units) and square (with one unit). For example, a block of $2\times1$ has only one decomposition method, which is decomposed into two squares. A block of $2\times2$ has five decomposition methods, as shown in the following figure. Let $d(m)$ represent the number of decomposition methods for a block of $2\times m$, $m\ge0$. For initialization, we have $d(1)=1$ and $d(2)=5$. We also assume that $d(0)=1$.

    (a) (5%) What is the value of $d(3)$?

    (b) (10%) We can express $d(m)$ with a recurrence formula:

    $$\begin{aligned}d(m)&=a\times d(m-1)\\&\quad+b\times d(m-2)\\&\quad+c\times d(m-3)\end{aligned}$$

    for $m\ge4$. What are the values of $a$, $b$ and $c$?

    <figure class="fig">
    <svg viewBox="0 0 360 70" role="img" aria-label="2 × 2 的方塊有 5 種分法：前 4 種是一個 L 形加一個正方形，正方形分別在右下、左下、右上、左上；第 5 種是 4 個正方形。">
    <polygon class="fa" points="11.6,58.4 34.4,58.4 34.4,32.4 60.4,32.4 60.4,9.6 11.6,9.6"/>
    <rect class="fc" x="37.6" y="35.6" width="22.8" height="22.8"/>
    <polygon class="fa" points="130.4,58.4 107.6,58.4 107.6,32.4 81.6,32.4 81.6,9.6 130.4,9.6"/>
    <rect class="fc" x="81.6" y="35.6" width="22.8" height="22.8"/>
    <polygon class="fa" points="151.6,9.6 174.4,9.6 174.4,35.6 200.4,35.6 200.4,58.4 151.6,58.4"/>
    <rect class="fc" x="177.6" y="9.6" width="22.8" height="22.8"/>
    <polygon class="fa" points="270.4,9.6 247.6,9.6 247.6,35.6 221.6,35.6 221.6,58.4 270.4,58.4"/>
    <rect class="fc" x="221.6" y="9.6" width="22.8" height="22.8"/>
    <rect class="fc" x="291.6" y="9.6" width="22.8" height="22.8"/>
    <rect class="fc" x="317.6" y="9.6" width="22.8" height="22.8"/>
    <rect class="fc" x="291.6" y="35.6" width="22.8" height="22.8"/>
    <rect class="fc" x="317.6" y="35.6" width="22.8" height="22.8"/>
    </svg>
    </figure>

    </div>

    **這題在問什麼**　高 2、寬 $m$ 的方塊（$2\times m$），要切成兩種小塊：L 形（3 格）和正方形（1 格）。$d(m)$ 是 $2\times m$ 方塊的切法數：$d(0)=1$、$d(1)=1$（兩個正方形）、$d(2)=5$（圖上的 5 種）。(a) 求 $d(3)$。(b) 求 $a$、$b$、$c$，讓 $m\ge4$ 時下面的遞迴式成立：

    $$\begin{aligned}d(m)&=a\,d(m-1)+b\,d(m-2)\\&\quad+c\,d(m-3)\end{aligned}$$

    **怎麼解**　只看**最右邊**是怎麼被蓋住的：把最右邊那幾行拿掉，剩下的左邊就是更小的同一個問題。把所有「結束方式」分類，看每一類拿掉幾行、有幾種，就是 $d(m-1)$、$d(m-2)$、$d(m-3)$ 前面的係數。

    **詳解**　最右邊只有三種結束方式（下面的圖）：

    - 最右一行是兩個正方形 → 左邊剩 $2\times(m-1)$：$d(m-1)$
    - 最右兩行是「L 形 ＋ 1 個正方形」，L 有 4 種擺法（就是題目圖的前 4 種）→ $4\,d(m-2)$
    - 最右三行是兩個 L 形互相咬在一起，有 2 種 → $2\,d(m-3)$

    其他蓋法都可以在中間切一刀分開，會被上面三類算到。所以

    $$\begin{aligned}d(m)&=d(m-1)+4d(m-2)\\&\quad+2d(m-3)\end{aligned}$$

    - **(a)** $d(3)=d(2)+4d(1)+2d(0)$，也就是 $5+4+2=$ **11**
    - **(b)** $a=1$、$b=4$、$c=2$

<div class="vq" data-qid="v-113-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q4.** 同樣是 $2\times m$ 的方塊有幾種切法，改用 $1\times2$ 骨牌和 $2\times2$ 方塊，找遞迴式。另外 [6.6 考古變化 4](#q-u6-exam-4) 也改自這題。

<div class="en-q" markdown="1">

A board of height 2 and width $m$ ($2\times m$) is to be covered, without overlapping, by $1\times2$ dominoes (placed vertically or horizontally) and $2\times2$ squares. Let $t(m)$ be the number of ways, with $t(0)=1$.

(a) Find $t(1)$, $t(2)$ and $t(3)$.

(b) Give a recurrence relation $t(m)=a\cdot t(m-1)+b\cdot t(m-2)$ for $m\ge2$, and compute $t(5)$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣看最右邊怎麼結束：最右邊那一行的兩格，被哪些塊蓋住？

    **詳解**

    最右邊只有三種結束方式：

    - 一個直的骨牌蓋住最右一行 → 左邊剩 $2\times(m-1)$：$t(m-1)$ 種。
    - 最右兩行由兩個橫的骨牌上下疊著蓋住 → 左邊剩 $2\times(m-2)$。
    - 最右兩行由一個 $2\times2$ 方塊蓋住 → 左邊也剩 $2\times(m-2)$。

    最右一行的上面那格如果被橫的骨牌蓋住，下面那格就只能也用橫的骨牌，所以沒有別的情況。

    **(a)** $t(1)=1$（一個直的）；$t(2)=3$（兩個直的、兩個橫的、一個方塊）；$t(3)=t(2)+2t(1)=5$。

    **(b)** $a=1$、$b=2$：

    $$t(m)=t(m-1)+2t(m-2)$$

    $t(4)=5+2\cdot3=11$，$t(5)=11+2\cdot5=$ **21**。一般式是 $t(m)=\frac{2^{m+1}+(-1)^m}3$。

    我用程式把 $m=1$ 到 6 的所有蓋法暴力列舉出來，個數是 1、3、5、11、21、43，跟遞迴式一樣。

    **答案**：(a) 1、3、5；(b) $t(m)=t(m-1)+2t(m-2)$，$t(5)=21$。

</div>

113 Q4 的三種結束方式畫出來（同一個顏色的三格是一個 L 形，單獨一格的綠色是正方形）：

<figure class="fig">
<svg viewBox="0 0 360 232" role="img" aria-label="2 × m 的方塊最右邊有三種結束方式。第一種：最右一行是兩個正方形。第二種：最右兩行是一個 L 形加一個正方形，正方形可以在四個位置之一，共 4 種。第三種：最右三行是兩個 L 形互相咬合，共 2 種。">
<text x="8" y="24" text-anchor="start" dominant-baseline="central" class="sm">最右一行：兩個正方形　<tspan class="ta">d(m−1)</tspan></text>
<text x="30" y="56" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
<rect class="fc" x="44" y="36" width="20" height="20"/>
<rect class="fc" x="44" y="56" width="20" height="20"/>
<text x="8" y="98" text-anchor="start" dominant-baseline="central" class="sm">最右兩行：L ＋ 一個正方形（4 種）　<tspan class="ta">4·d(m−2)</tspan></text>
<text x="30" y="130" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
<rect class="fc" x="44" y="110" width="20" height="20"/>
<rect class="fa" x="44" y="130" width="20" height="20"/>
<rect class="fa" x="64" y="110" width="20" height="20"/>
<rect class="fa" x="64" y="130" width="20" height="20"/>
<rect class="fa" x="108" y="110" width="20" height="20"/>
<rect class="fa" x="108" y="130" width="20" height="20"/>
<rect class="fc" x="128" y="110" width="20" height="20"/>
<rect class="fa" x="128" y="130" width="20" height="20"/>
<rect class="fa" x="172" y="110" width="20" height="20"/>
<rect class="fc" x="172" y="130" width="20" height="20"/>
<rect class="fa" x="192" y="110" width="20" height="20"/>
<rect class="fa" x="192" y="130" width="20" height="20"/>
<rect class="fa" x="236" y="110" width="20" height="20"/>
<rect class="fa" x="236" y="130" width="20" height="20"/>
<rect class="fa" x="256" y="110" width="20" height="20"/>
<rect class="fc" x="256" y="130" width="20" height="20"/>
<text x="8" y="172" text-anchor="start" dominant-baseline="central" class="sm">最右三行：兩個 L 咬在一起（2 種）　<tspan class="ta">2·d(m−3)</tspan></text>
<text x="30" y="204" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
<rect class="fa" x="44" y="184" width="20" height="20"/>
<rect class="fa" x="44" y="204" width="20" height="20"/>
<rect class="fa" x="64" y="184" width="20" height="20"/>
<rect class="fb" x="64" y="204" width="20" height="20"/>
<rect class="fb" x="84" y="184" width="20" height="20"/>
<rect class="fb" x="84" y="204" width="20" height="20"/>
<rect class="fa" x="140" y="184" width="20" height="20"/>
<rect class="fa" x="140" y="204" width="20" height="20"/>
<rect class="fb" x="160" y="184" width="20" height="20"/>
<rect class="fa" x="160" y="204" width="20" height="20"/>
<rect class="fb" x="180" y="184" width="20" height="20"/>
<rect class="fb" x="180" y="204" width="20" height="20"/>
</svg>
<figcaption>只看最右邊被什麼蓋住：剩下左邊的部分，就是更小的同一個問題</figcaption>
</figure>

照這個遞迴式往下算，$d(1)$ 到 $d(6)$ 是 1, 5, 11, 33, 87, 241：例如 $d(4)=11+4\times5+2\times1=33$。

<div id="ex-113-q2"></div>

!!! example "113 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) A two-dimensional array $N$ stores the nonnegative integers with the style shown in the following table. For example, $N[0][0]=0$, then $N[0][1]=3$, $N[0][2]=4$, $N[1][0]=2$, and so on. Please present a formula for the value stored in $N[i][j]$, expressed in terms of $i$ and $j$.

    <figure class="fig">
    <svg viewBox="0 0 360 276" role="img" aria-label="二維陣列 N 的前 5 列 5 行：第 0 列 0 3 4 15 16，第 1 列 1 2 5 14 17，第 2 列 8 7 6 13 18，第 3 列 9 10 11 12 19，第 4 列 24 23 22 21 20，後面還有。">
    <rect class="box" x="30" y="6" width="44" height="44"/>
    <text x="52" y="28" text-anchor="middle" dominant-baseline="central" class="k">0</text>
    <rect class="box" x="74" y="6" width="44" height="44"/>
    <text x="96" y="28" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <rect class="box" x="118" y="6" width="44" height="44"/>
    <text x="140" y="28" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <rect class="box" x="162" y="6" width="44" height="44"/>
    <text x="184" y="28" text-anchor="middle" dominant-baseline="central" class="k">15</text>
    <rect class="box" x="206" y="6" width="44" height="44"/>
    <text x="228" y="28" text-anchor="middle" dominant-baseline="central" class="k">16</text>
    <rect class="box" x="250" y="6" width="44" height="44"/>
    <text x="272" y="28" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="30" y="50" width="44" height="44"/>
    <text x="52" y="72" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <rect class="box" x="74" y="50" width="44" height="44"/>
    <text x="96" y="72" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <rect class="box" x="118" y="50" width="44" height="44"/>
    <text x="140" y="72" text-anchor="middle" dominant-baseline="central" class="k">5</text>
    <rect class="box" x="162" y="50" width="44" height="44"/>
    <text x="184" y="72" text-anchor="middle" dominant-baseline="central" class="k">14</text>
    <rect class="box" x="206" y="50" width="44" height="44"/>
    <text x="228" y="72" text-anchor="middle" dominant-baseline="central" class="k">17</text>
    <rect class="box" x="250" y="50" width="44" height="44"/>
    <text x="272" y="72" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="30" y="94" width="44" height="44"/>
    <text x="52" y="116" text-anchor="middle" dominant-baseline="central" class="k">8</text>
    <rect class="box" x="74" y="94" width="44" height="44"/>
    <text x="96" y="116" text-anchor="middle" dominant-baseline="central" class="k">7</text>
    <rect class="box" x="118" y="94" width="44" height="44"/>
    <text x="140" y="116" text-anchor="middle" dominant-baseline="central" class="k">6</text>
    <rect class="box" x="162" y="94" width="44" height="44"/>
    <text x="184" y="116" text-anchor="middle" dominant-baseline="central" class="k">13</text>
    <rect class="box" x="206" y="94" width="44" height="44"/>
    <text x="228" y="116" text-anchor="middle" dominant-baseline="central" class="k">18</text>
    <rect class="box" x="250" y="94" width="44" height="44"/>
    <text x="272" y="116" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="30" y="138" width="44" height="44"/>
    <text x="52" y="160" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <rect class="box" x="74" y="138" width="44" height="44"/>
    <text x="96" y="160" text-anchor="middle" dominant-baseline="central" class="k">10</text>
    <rect class="box" x="118" y="138" width="44" height="44"/>
    <text x="140" y="160" text-anchor="middle" dominant-baseline="central" class="k">11</text>
    <rect class="box" x="162" y="138" width="44" height="44"/>
    <text x="184" y="160" text-anchor="middle" dominant-baseline="central" class="k">12</text>
    <rect class="box" x="206" y="138" width="44" height="44"/>
    <text x="228" y="160" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <rect class="box" x="250" y="138" width="44" height="44"/>
    <text x="272" y="160" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="30" y="182" width="44" height="44"/>
    <text x="52" y="204" text-anchor="middle" dominant-baseline="central" class="k">24</text>
    <rect class="box" x="74" y="182" width="44" height="44"/>
    <text x="96" y="204" text-anchor="middle" dominant-baseline="central" class="k">23</text>
    <rect class="box" x="118" y="182" width="44" height="44"/>
    <text x="140" y="204" text-anchor="middle" dominant-baseline="central" class="k">22</text>
    <rect class="box" x="162" y="182" width="44" height="44"/>
    <text x="184" y="204" text-anchor="middle" dominant-baseline="central" class="k">21</text>
    <rect class="box" x="206" y="182" width="44" height="44"/>
    <text x="228" y="204" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <rect class="box" x="250" y="182" width="44" height="44"/>
    <text x="272" y="204" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="30" y="226" width="44" height="44"/>
    <text x="52" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="74" y="226" width="44" height="44"/>
    <text x="96" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="118" y="226" width="44" height="44"/>
    <text x="140" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="162" y="226" width="44" height="44"/>
    <text x="184" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="206" y="226" width="44" height="44"/>
    <text x="228" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="250" y="226" width="44" height="44"/>
    <text x="272" y="248" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    </svg>
    </figure>

    </div>

    **這題在問什麼**　二維陣列 $N$ 照表上的規律放非負整數，第 $i$ 列第 $j$ 行就是 $N[i][j]$：$N[0][0]=0$、$N[0][1]=3$、$N[0][2]=4$……寫出 $N[i][j]$ 的公式，用 $i$、$j$ 表示。（題目寫 $N[1][0]=2$，但表上第 1 列第 0 行是 1，2 在 $N[1][1]$，應該是筆誤，照表來做。）

    **怎麼解**　把 $m=\max(i,j)$ 一樣的格子圈起來，會是一層一層的 L 形（下圖同一個顏色）。第 $m$ 層有 $2m+1$ 格；裡面的 $m$ 層一共 $m^2$ 格，放的是 0 到 $m^2-1$，所以第 $m$ 層放 $m^2$ 到 $m^2+2m$。再看每一層從哪裡開始、往哪個方向走。

    **詳解**

    <figure class="fig">
    <svg viewBox="0 0 360 296" role="img" aria-label="二維陣列 N 的前 5 列 5 行：第 0 列 0 3 4 15 16，第 1 列 1 2 5 14 17，第 2 列 8 7 6 13 18，第 3 列 9 10 11 12 19，第 4 列 24 23 22 21 20，後面還有。同一個 max(i, j) 的格子塗同一種顏色，形成一層一層的 L 形。">
    <text x="68" y="12" text-anchor="middle" dominant-baseline="central" class="sm">j=0</text>
    <text x="112" y="12" text-anchor="middle" dominant-baseline="central" class="sm">1</text>
    <text x="156" y="12" text-anchor="middle" dominant-baseline="central" class="sm">2</text>
    <text x="200" y="12" text-anchor="middle" dominant-baseline="central" class="sm">3</text>
    <text x="244" y="12" text-anchor="middle" dominant-baseline="central" class="sm">4</text>
    <text x="38" y="48" text-anchor="end" dominant-baseline="central" class="sm">i=0</text>
    <text x="38" y="92" text-anchor="end" dominant-baseline="central" class="sm">1</text>
    <text x="38" y="136" text-anchor="end" dominant-baseline="central" class="sm">2</text>
    <text x="38" y="180" text-anchor="end" dominant-baseline="central" class="sm">3</text>
    <text x="38" y="224" text-anchor="end" dominant-baseline="central" class="sm">4</text>
    <rect class="fa" x="46" y="26" width="44" height="44"/>
    <text x="68" y="48" text-anchor="middle" dominant-baseline="central" class="k">0</text>
    <rect class="fb" x="90" y="26" width="44" height="44"/>
    <text x="112" y="48" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <rect class="fc" x="134" y="26" width="44" height="44"/>
    <text x="156" y="48" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <rect class="fk" x="178" y="26" width="44" height="44"/>
    <text x="200" y="48" text-anchor="middle" dominant-baseline="central" class="k">15</text>
    <rect class="ft" x="222" y="26" width="44" height="44"/>
    <text x="244" y="48" text-anchor="middle" dominant-baseline="central" class="k">16</text>
    <rect class="box" x="266" y="26" width="44" height="44"/>
    <text x="288" y="48" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="fb" x="46" y="70" width="44" height="44"/>
    <text x="68" y="92" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <rect class="fb" x="90" y="70" width="44" height="44"/>
    <text x="112" y="92" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <rect class="fc" x="134" y="70" width="44" height="44"/>
    <text x="156" y="92" text-anchor="middle" dominant-baseline="central" class="k">5</text>
    <rect class="fk" x="178" y="70" width="44" height="44"/>
    <text x="200" y="92" text-anchor="middle" dominant-baseline="central" class="k">14</text>
    <rect class="ft" x="222" y="70" width="44" height="44"/>
    <text x="244" y="92" text-anchor="middle" dominant-baseline="central" class="k">17</text>
    <rect class="box" x="266" y="70" width="44" height="44"/>
    <text x="288" y="92" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="fc" x="46" y="114" width="44" height="44"/>
    <text x="68" y="136" text-anchor="middle" dominant-baseline="central" class="k">8</text>
    <rect class="fc" x="90" y="114" width="44" height="44"/>
    <text x="112" y="136" text-anchor="middle" dominant-baseline="central" class="k">7</text>
    <rect class="fc" x="134" y="114" width="44" height="44"/>
    <text x="156" y="136" text-anchor="middle" dominant-baseline="central" class="k">6</text>
    <rect class="fk" x="178" y="114" width="44" height="44"/>
    <text x="200" y="136" text-anchor="middle" dominant-baseline="central" class="k">13</text>
    <rect class="ft" x="222" y="114" width="44" height="44"/>
    <text x="244" y="136" text-anchor="middle" dominant-baseline="central" class="k">18</text>
    <rect class="box" x="266" y="114" width="44" height="44"/>
    <text x="288" y="136" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="fk" x="46" y="158" width="44" height="44"/>
    <text x="68" y="180" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <rect class="fk" x="90" y="158" width="44" height="44"/>
    <text x="112" y="180" text-anchor="middle" dominant-baseline="central" class="k">10</text>
    <rect class="fk" x="134" y="158" width="44" height="44"/>
    <text x="156" y="180" text-anchor="middle" dominant-baseline="central" class="k">11</text>
    <rect class="fk" x="178" y="158" width="44" height="44"/>
    <text x="200" y="180" text-anchor="middle" dominant-baseline="central" class="k">12</text>
    <rect class="ft" x="222" y="158" width="44" height="44"/>
    <text x="244" y="180" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <rect class="box" x="266" y="158" width="44" height="44"/>
    <text x="288" y="180" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="ft" x="46" y="202" width="44" height="44"/>
    <text x="68" y="224" text-anchor="middle" dominant-baseline="central" class="k">24</text>
    <rect class="ft" x="90" y="202" width="44" height="44"/>
    <text x="112" y="224" text-anchor="middle" dominant-baseline="central" class="k">23</text>
    <rect class="ft" x="134" y="202" width="44" height="44"/>
    <text x="156" y="224" text-anchor="middle" dominant-baseline="central" class="k">22</text>
    <rect class="ft" x="178" y="202" width="44" height="44"/>
    <text x="200" y="224" text-anchor="middle" dominant-baseline="central" class="k">21</text>
    <rect class="ft" x="222" y="202" width="44" height="44"/>
    <text x="244" y="224" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <rect class="box" x="266" y="202" width="44" height="44"/>
    <text x="288" y="224" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="46" y="246" width="44" height="44"/>
    <text x="68" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="90" y="246" width="44" height="44"/>
    <text x="112" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="134" y="246" width="44" height="44"/>
    <text x="156" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="178" y="246" width="44" height="44"/>
    <text x="200" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="222" y="246" width="44" height="44"/>
    <text x="244" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    <rect class="box" x="266" y="246" width="44" height="44"/>
    <text x="288" y="268" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
    </svg>
    <figcaption>同一個顏色是同一層（m ＝ max(i, j) 一樣），第 m 層放 m² 到 m² ＋ 2m</figcaption>
    </figure>

    - $m$ 是**偶數**：從右上角 $(0,m)$ 開始往下走到 $(m,m)$，再往左走到 $(m,0)$。例如 $m=2$：4、5、6 往下，7、8 往左。
    - $m$ 是**奇數**：從左下角 $(m,0)$ 開始往右走到 $(m,m)$，再往上走到 $(0,m)$。例如 $m=3$：9、10、11、12 往右，13、14、15 往上。

    往下或往右走的那一段，第幾格就加幾；往回走的那一段，從最大的 $m^2+2m$ 倒著減：

    $$\begin{aligned}&N[i][j]=\\&m\text{ 偶數：}\begin{cases}m^2+i & j=m\\ m^2+2m-j & i=m\end{cases}\\[4pt]&m\text{ 奇數：}\begin{cases}m^2+j & i=m\\ m^2+2m-i & j=m\end{cases}\end{aligned}$$

    其中 $m=\max(i,j)$。對角線上的格子 $(m,m)$ 兩種寫法都是 $m^2+m$。代幾格看看：$N[0][2]$（$m=2$，$j=m$）$=4+0=4$；$N[2][0]$（$i=m$）$=4+4-0=8$；$N[3][3]=9+3=12$；$N[0][3]$（$j=m$）$=9+6-0=15$，都跟表一樣。

<div class="vq" data-qid="v-113-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q2.** 同樣的蛇形陣列，反過來問：某個數字放在哪一格。另外 [6.6 考古變化 5](#q-u6-exam-5) 也改自這題。

<div class="en-q" markdown="1">

The two-dimensional array $N$ stores the nonnegative integers in the same pattern as in the original question: $N[0][0]=0$, $N[1][0]=1$, $N[1][1]=2$, $N[0][1]=3$, $N[0][2]=4$, $N[1][2]=5$, and so on.

(a) In which cell $N[i][j]$ is the number 40 stored?

(b) In which cell is the number 57 stored?

(c) Describe a general method to find the cell of a number $v$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　原題的規律：$m=\max(i,j)$ 的那一圈 L 形，放的是 $m^2$ 到 $m^2+2m$。$m$ 是偶數時從 $N[0][m]$ 開始往下走到 $N[m][m]$，再往左走到 $N[m][0]$；$m$ 是奇數時從 $N[m][0]$ 往右走到 $N[m][m]$，再往上走到 $N[0][m]$。反過來找：先找 $v$ 在哪一圈，再看它是這一圈的第幾個。

    **詳解**

    **(a)** ${6^2=36\le40\le48}$，在 $m=6$ 那一圈，是第 ${t=40-36=4}$ 個（從 0 算）。$m$ 是偶數，從 $N[0][6]$ 往下走 4 格：**$N[4][6]$**。

    **(b)** ${7^2=49\le57\le63}$，$m=7$，${t=57-49=8}$。$m$ 是奇數：$N[7][0]$ 到 $N[7][7]$ 是第 0～7 個，第 8 個是從 $N[7][7]$ 往上一格：**$N[6][7]$**。

    **(c)** $m=\lfloor\sqrt v\rfloor$，$t=v-m^2$（$0\le t\le2m$）：

    - $m$ 偶數：$t\le m$ 時是 $N[t][m]$，否則是 $N[m][2m-t]$。
    - $m$ 奇數：$t\le m$ 時是 $N[m][t]$，否則是 $N[2m-t][m]$。

    我用程式照原題的規律把 $12\times12$ 的陣列填出來，這個方法對 0 到 143 的每個數都找得對。

    **答案**：(a) $N[4][6]$；(b) $N[6][7]$；(c) 見上面的方法。

</div>

### 6.3 經典 DP：LCS 與 0/1 背包 {#u6-classic}

這兩題是演算法課本最常拿來出 DP 填表題的例子，做法都是「填一張二維表」。

#### LCS：兩個字串最長的共同子序列

子序列可以跳著取，不用連續。$c[i][j]$ ＝ $X$ 的前 $i$ 個字和 $Y$ 的前 $j$ 個字的 LCS 長度：

$$\begin{aligned}&c[i][j]=\\&\begin{cases}0 & i=0\text{ 或 }j=0\\ c[i-1][j-1]+1 & x_i=y_j\\ \max\big(c[i-1][j], & x_i\ne y_j\\ \qquad c[i][j-1]\big) & \end{cases}\end{aligned}$$

**為什麼**：看兩個字串的最後一個字。一樣的話，它一定可以當 LCS 的最後一個字，剩下的就是兩邊都去掉它的問題；不一樣的話，LCS 不會同時用到這兩個字，去掉其中一個，取比較好的那邊。

$X$ ＝ ABCBD（列）、$Y$ ＝ BDCB（欄）：

| | | B | D | C | B |
|---|---|---|---|---|---|
| | 0 | 0 | 0 | 0 | 0 |
| A | 0 | 0 | 0 | 0 | 0 |
| B | 0 | 1 | 1 | 1 | 1 |
| C | 0 | 1 | 1 | 2 | 2 |
| B | 0 | 1 | 1 | 2 | 3 |
| D | 0 | 1 | 2 | 2 | **3** |

**往回找出 LCS**：從右下角開始，兩個字一樣就收下這個字、往左上走；不一樣就往值比較大的那邊（上或左）走。這裡依序收到 B、C、B，倒過來就是 **BCB**。時間 $O(mn)$。

#### 0/1 背包：每個物品拿或不拿

容量 $W$，每個物品只能拿一次。$K[i][w]$ ＝ 只考慮前 $i$ 個物品、容量 $w$ 時的最大價值：

$$\begin{aligned}&K[i][w]=\max\big(K[i-1][w],\\&\qquad K[i-1][w-w_i]+v_i\big)\end{aligned}$$

第二項只在 $w_i\le w$ 時才有。看第 $i$ 個物品：不拿；或拿，容量少 $w_i$、價值多 $v_i$。

容量 5，物品（重量, 價值）：(2, 3)、(3, 4)、(4, 5)、(5, 6)：

| 物品＼容量 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 沒有物品 | 0 | 0 | 0 | 0 | 0 | 0 |
| ＋(2, 3) | 0 | 0 | 3 | 3 | 3 | 3 |
| ＋(3, 4) | 0 | 0 | 3 | 4 | 4 | **7** |
| ＋(4, 5) | 0 | 0 | 3 | 4 | 5 | 7 |
| ＋(5, 6) | 0 | 0 | 3 | 4 | 5 | 7 |

答案 7：拿 (2, 3) 和 (3, 4)。例如 $K[2][5]=\max(K[1][5],\ K[1][2]+4)=\max(3,7)=7$。時間 $O(nW)$。我用程式填過這兩張表，結果一樣。

**跟硬幣的差別**：硬幣可以重複用，第二項是**同一列**的 $g(i,\ j-c_i)$；背包的物品只能用一次，第二項要回到**上一列** $K[i-1][\cdots]$。

### 6.4 觀念小考 {#u6-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 直接遞迴算 $f(n)=f(n-1)+f(n-2)$（不記表），呼叫次數大約怎麼成長？

1. $O(n)$
2. $O(n\log n)$
3. 指數成長（大約 $1.618^n$）
4. $O(n^2)$

??? quiz "看解析"
    **C**。呼叫次數本身也滿足類似的遞迴，跟費氏數列一樣指數成長（$f(5)$ 就要 15 次呼叫）。記表之後每個 $f(k)$ 只算一次，變成 $O(n)$（A）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 一個問題適合用 DP，通常要有哪兩個性質？

1. 最佳子結構、子問題重疊
2. 貪婪選擇、子問題互相獨立
3. 只有一個子問題、輸入已經排好
4. 輸入很小、答案唯一

??? quiz "看解析"
    **A**。最佳子結構：大問題的最佳解由子問題的最佳解組成；子問題重疊：同一個子問題會被用很多次，記下來才有省到。子問題互相獨立、不重疊時，直接分治（例如 merge sort）就好。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 4 對括號的合法排法有幾種？

1. 5
2. 10
3. 16
4. 14

??? quiz "看解析"
    **D**。$C_4=C_0C_3+C_1C_2+C_2C_1+C_3C_0=5+2+2+5=14$，也等於 $\frac15\binom84=14$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 硬幣湊錢（不計順序）的 $g(i,j)=g(i-1,j)+g(i,j-c_i)$，為什麼第二項是 $g(i,\dots)$，不是 $g(i-1,\dots)$？

1. 只是寫法不同，結果一樣
2. 用了一枚第 $i$ 種之後，還可以再用第 $i$ 種
3. 為了讓表格小一點
4. 因為 $c_i$ 一定是 1

??? quiz "看解析"
    **B**。寫成 $g(i-1,\ j-c_i)$ 就變成「第 $i$ 種最多用一枚」，那是 0/1 背包的寫法，答案會少算。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** LCS 的表格裡，$x_i=y_j$ 時 $c[i][j]$ 等於？

1. $\max(c[i-1][j],\ c[i][j-1])$
2. $c[i-1][j-1]$
3. $c[i-1][j-1]+1$
4. $c[i][j-1]+1$

??? quiz "看解析"
    **C**。最後一個字一樣，就收下它，剩下兩邊都去掉這個字：左上那格再加 1。A 是兩個字不一樣的時候。

</div>

**W-1.** 用 $2\times1$ 骨牌（可以直放、橫放）和 $2\times2$ 方塊鋪滿 $2\times n$。寫出遞迴和初始值，算出 $2\times4$ 有幾種。

??? quiz "看參考答案"
    - **看最右邊（$a_n=a_{n-1}+2a_{n-2}$）**：一張直放 → 前面 $2\times(n-1)$，$a_{n-1}$；兩張橫放疊起來 → $a_{n-2}$；一個 $2\times2$ 方塊 → 也是 $a_{n-2}$。
    - **初始值（$a_1=1$、$a_2=3$）**：$2\times2$ 可以兩張直放、兩張橫放、或一個方塊。
    - **算到 4**：$a_3=3+2\times1=5$，$a_4=5+2\times3=$ **11**。

    我用程式把所有鋪法列出來數過：1, 3, 5, 11, 21，跟遞迴一樣。

**W-2.** 求 $X$ ＝ ACBAD 和 $Y$ ＝ ABCD 的 LCS 長度，並找出所有的 LCS。

??? quiz "看參考答案"
    | | | A | B | C | D |
    |---|---|---|---|---|---|
    | | 0 | 0 | 0 | 0 | 0 |
    | A | 0 | 1 | 1 | 1 | 1 |
    | C | 0 | 1 | 1 | 2 | 2 |
    | B | 0 | 1 | 2 | 2 | 2 |
    | A | 0 | 1 | 2 | 2 | 2 |
    | D | 0 | 1 | 2 | 2 | **3** |

    長度 **3**。往回走時遇到上、左一樣大的格子，兩邊都能走，所以 LCS 不只一個：**ACD** 和 **ABD**。考試寫出一個就好，但要知道 LCS 可能不唯一。

### 6.5 換數字練習 {#u6-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：認出 Catalan 數

**做法**：先找出「切成左右兩塊、兩塊各自是更小的同一個問題」的結構，或對應到合法括號；答案是 $C_n=\frac{1}{n+1}\binom{2n}{n}$：1, 1, 2, 5, 14, 42, 132（[6.1](#u6-1)）。

**P-1.** 4 個節點的二元樹，有幾種不同的形狀？

??? quiz "看完整解答"
    - **對應**：根的左子樹 $k$ 個點、右子樹 $n-1-k$ 個點，$T(n)=\sum_{k=0}^{n-1}T(k)T(n-1-k)$，就是 Catalan 的遞迴。
    - **公式**：$C_{4}=\frac{1}{5}\binom{8}{4}=\frac{70}{5}=14$。
    - **答案**：**14**。我用程式全部列出來數過，也是 14。


**P-2.** 1, 2, 3, 4, 5 依序 push 進 stack（中間隨時可以 pop），可能的輸出順序有幾種？

??? quiz "看完整解答"
    - **對應**：push 看成左括號、pop 看成右括號，合法的操作序列就是 5 對合法括號。
    - **公式**：$C_{5}=\frac{1}{6}\binom{10}{5}=\frac{252}{6}=42$。
    - **答案**：**42**。我用程式全部列出來數過，也是 42。


**P-3.** key 是 1～6 的 BST 有幾棵不同的？

??? quiz "看完整解答"
    - **對應**：BST 的形狀決定了 key 放哪裡（inorder 一定是 1～6），所以 ＝ 6 個節點的二元樹形狀數。
    - **公式**：$C_{6}=\frac{1}{7}\binom{12}{6}=\frac{924}{7}=132$。
    - **答案**：**132**。我用程式全部列出來數過，也是 132。


**P-4.** 凸六邊形用不相交的對角線切成三角形，有幾種切法？

??? quiz "看完整解答"
    - **對應**：凸 $n+2$ 邊形的三角剖分數是 $C_n$；六邊形 $n=4$。固定一條邊，看它和哪個頂點組成三角形，剩下兩邊是較小的多邊形。
    - **公式**：$C_{4}=\frac{1}{5}\binom{8}{4}=\frac{70}{5}=14$。
    - **答案**：**14**。我用程式全部列出來數過，也是 14。


**P-5.** 矩陣連乘 $A_1A_2A_3A_4A_5A_6$ 有幾種加括號的方式？

??? quiz "看完整解答"
    - **對應**：$k$ 個矩陣的加括號數是 $C_{k-1}$：最後一次乘法把它切成前 $i$ 個和後 $k-i$ 個。6 個矩陣是 $C_5$。
    - **公式**：$C_{5}=\frac{1}{6}\binom{10}{5}=\frac{252}{6}=42$。
    - **答案**：**42**。我用程式全部列出來數過，也是 42。


**P-6.** 從 $(0,0)$ 走到 $(3,3)$，每步往右或往上一格，而且不能走到對角線 $y=x$ 的上方，有幾條路？

??? quiz "看完整解答"
    - **對應**：往右是左括號、往上是右括號，「不超過對角線」就是任何時候右括號不比左括號多。
    - **公式**：$C_{3}=\frac{1}{4}\binom{6}{3}=\frac{20}{4}=5$。
    - **答案**：**5**。我用程式全部列出來數過，也是 5。


#### 題型二：寫遞迴式再往上算

**做法**：問自己「最後一步（或最右邊）有哪幾種可能」，每一種剩下的都是更小的同一個問題（[6.2](#u6-2)）。

**P-7.** 用 1、2、5 元的硬幣（每種數量不限、不管順序）湊出 10 元，有幾種方法？

??? quiz "看完整解答"
    $g(i,j)$ ＝ 只用前 $i$ 種硬幣湊 $j$ 元的方法數。$g(i,j)=g(i-1,j)+g(i,j-c_i)$：不用第 $i$ 種，或至少用一個。下表每一欄由上往下填：左邊那一欄的同一列，加上同一欄裡金額少 $c_i$ 的那一列。

    | $j$ | 用 1 | 用 1、2 | 用 1、2、5 |
    |---|---|---|---|
    | 0 | 1 | 1 | 1 |
    | 1 | 1 | 1 | 1 |
    | 2 | 1 | 2 | 2 |
    | 3 | 1 | 2 | 2 |
    | 4 | 1 | 3 | 3 |
    | 5 | 1 | 3 | 4 |
    | 6 | 1 | 4 | 5 |
    | 7 | 1 | 4 | 6 |
    | 8 | 1 | 5 | 7 |
    | 9 | 1 | 5 | 8 |
    | 10 | 1 | 6 | 10 |

    **答案**：**10** 種。我用程式把所有組合列出來數過，也是 10。


**P-8.** 用 1、5、10 元的硬幣（每種數量不限、不管順序）湊出 25 元，有幾種方法？

??? quiz "看完整解答"
    $g(i,j)$ ＝ 只用前 $i$ 種硬幣湊 $j$ 元的方法數。$g(i,j)=g(i-1,j)+g(i,j-c_i)$：不用第 $i$ 種，或至少用一個。下表每一欄由上往下填：左邊那一欄的同一列，加上同一欄裡金額少 $c_i$ 的那一列。

    | $j$ | 用 1 | 用 1、5 | 用 1、5、10 |
    |---|---|---|---|
    | 0 | 1 | 1 | 1 |
    | 5 | 1 | 2 | 2 |
    | 10 | 1 | 3 | 4 |
    | 15 | 1 | 4 | 6 |
    | 20 | 1 | 5 | 9 |
    | 25 | 1 | 6 | 12 |

    金額不是 5 的倍數時，零頭只能用 1 元補，方法數跟往下最近的 5 的倍數一樣，所以表只列 5 的倍數。

    **答案**：**12** 種。我用程式把所有組合列出來數過，也是 12。


**P-9.** 用 2、3、5 元的硬幣（每種數量不限、不管順序）湊出 12 元，有幾種方法？

??? quiz "看完整解答"
    $g(i,j)$ ＝ 只用前 $i$ 種硬幣湊 $j$ 元的方法數。$g(i,j)=g(i-1,j)+g(i,j-c_i)$：不用第 $i$ 種，或至少用一個。下表每一欄由上往下填：左邊那一欄的同一列，加上同一欄裡金額少 $c_i$ 的那一列。

    | $j$ | 用 2 | 用 2、3 | 用 2、3、5 |
    |---|---|---|---|
    | 0 | 1 | 1 | 1 |
    | 1 | 0 | 0 | 0 |
    | 2 | 1 | 1 | 1 |
    | 3 | 0 | 1 | 1 |
    | 4 | 1 | 1 | 1 |
    | 5 | 0 | 1 | 2 |
    | 6 | 1 | 2 | 2 |
    | 7 | 0 | 1 | 2 |
    | 8 | 1 | 2 | 3 |
    | 9 | 0 | 2 | 3 |
    | 10 | 1 | 2 | 4 |
    | 11 | 0 | 2 | 4 |
    | 12 | 1 | 3 | 5 |

    **答案**：**5** 種。我用程式把所有組合列出來數過，也是 5。


**P-10.** $2\times8$ 的長方形用 $1\times2$ 的骨牌鋪滿（可以直放或橫放），有幾種鋪法？

??? quiz "看完整解答"
    - **看最右邊**：最右一行是一張直放的 → 剩 $2\times(n-1)$；最右兩行是兩張疊起來橫放的 → 剩 $2\times(n-2)$。
    - **遞迴**：$T(n)=T(n-1)+T(n-2)$，$T(1)=1$、$T(2)=2$，就是費氏數列。
    - **往上算**：$T(1)$～$T(8)$ ＝ 1、2、3、5、8、13、21、34。
    - **答案**：**34**。我用程式把所有鋪法列出來數過，也是 34。


**P-11.** $2\times6$ 的長方形用 $1\times2$ 骨牌和 $2\times2$ 方塊鋪滿，有幾種鋪法？

??? quiz "看完整解答"
    - **看最右邊**：一張直放的骨牌 → $T(n-1)$；最右兩行是兩張橫放的骨牌，或一個 $2\times2$ 方塊 → 兩種，各剩 $T(n-2)$。
    - **遞迴**：$T(n)=T(n-1)+2T(n-2)$，$T(0)=1$、$T(1)=1$。
    - **往上算**：$T(0)$～$T(6)$ ＝ 1、1、3、5、11、21、43。
    - **答案**：**43**。我用程式把所有鋪法列出來數過，也是 43。


**P-12.** 爬 10 階樓梯，每一步可以走 1、2 或 3 階（順序不同算不同走法），有幾種走法？

??? quiz "看完整解答"
    - **看最後一步**：最後一步走 1、2 或 3 階，前面分別是爬 $n-1$、$n-2$、$n-3$ 階。
    - **遞迴**：$S(n)=S(n-1)+S(n-2)+S(n-3)$，$S(0)=1$、$S(1)=1$、$S(2)=2$。
    - **往上算**：$S(0)$～$S(10)$ ＝ 1、1、2、4、7、13、24、44、81、149、274。
    - **答案**：**274**。跟硬幣題不同，這裡**順序不同算不同**，所以是看「最後一步」，不是看「用了哪種」。


#### 題型三：LCS 與 0/1 背包填表

**做法**：照遞迴式一列一列填二維表，答案在右下角；再往回走找出是哪些字、哪些物品（[6.3](#u6-classic)）。

**P-13.** 求 $X$ ＝ ABCBDA 和 $Y$ ＝ BDCAB 的最長共同子序列（LCS）長度，並寫出一個 LCS。

??? quiz "看完整解答"
    | | | B | D | C | A | B |
    |---|---|---|---|---|---|---|
    | | 0 | 0 | 0 | 0 | 0 | 0 |
    | A | 0 | 0 | 0 | 0 | 1 | 1 |
    | B | 0 | 1 | 1 | 1 | 1 | 2 |
    | C | 0 | 1 | 1 | 2 | 2 | 2 |
    | B | 0 | 1 | 1 | 2 | 2 | 3 |
    | D | 0 | 1 | 2 | 2 | 2 | 3 |
    | A | 0 | 1 | 2 | 2 | 3 | 3 |

    - **填法**：兩個字一樣 → 左上 ＋1；不一樣 → 取上面和左邊比較大的。
    - **往回找**：從右下角開始，一樣就收下、往左上走；不一樣就往值比較大的那邊走。收到的倒過來是 **BCB**。
    - **答案**：LCS 長度 **3**，例如 BCB。


**P-14.** 求 $X$ ＝ STONE 和 $Y$ ＝ LONGEST 的最長共同子序列（LCS）長度，並寫出一個 LCS。

??? quiz "看完整解答"
    | | | L | O | N | G | E | S | T |
    |---|---|---|---|---|---|---|---|---|
    | | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
    | S | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
    | T | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 2 |
    | O | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 2 |
    | N | 0 | 0 | 1 | 2 | 2 | 2 | 2 | 2 |
    | E | 0 | 0 | 1 | 2 | 2 | 3 | 3 | 3 |

    - **填法**：兩個字一樣 → 左上 ＋1；不一樣 → 取上面和左邊比較大的。
    - **往回找**：從右下角開始，一樣就收下、往左上走；不一樣就往值比較大的那邊走。收到的倒過來是 **ONE**。
    - **答案**：LCS 長度 **3**，例如 ONE。


**P-15.** 求 $X$ ＝ AGGTAB 和 $Y$ ＝ GXTXAB 的最長共同子序列（LCS）長度，並寫出一個 LCS。

??? quiz "看完整解答"
    | | | G | X | T | X | A | B |
    |---|---|---|---|---|---|---|---|
    | | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
    | A | 0 | 0 | 0 | 0 | 0 | 1 | 1 |
    | G | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
    | G | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
    | T | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
    | A | 0 | 1 | 1 | 2 | 2 | 3 | 3 |
    | B | 0 | 1 | 1 | 2 | 2 | 3 | 4 |

    - **填法**：兩個字一樣 → 左上 ＋1；不一樣 → 取上面和左邊比較大的。
    - **往回找**：從右下角開始，一樣就收下、往左上走；不一樣就往值比較大的那邊走。收到的倒過來是 **GTAB**。
    - **答案**：LCS 長度 **4**，例如 GTAB。


**P-16.** 0/1 背包：容量 7，物品（重量, 價值）是 (1, 1)、(3, 4)、(4, 5)、(5, 7)。最大價值是多少？拿哪些？

??? quiz "看完整解答"
    | 物品＼容量 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|---|
    | 沒有物品 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
    | ＋(1, 1) | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
    | ＋(3, 4) | 0 | 1 | 1 | 4 | 5 | 5 | 5 | 5 |
    | ＋(4, 5) | 0 | 1 | 1 | 4 | 5 | 6 | 6 | 9 |
    | ＋(5, 7) | 0 | 1 | 1 | 4 | 5 | 7 | 8 | 9 |

    - **填法**：$K[i][w]$ 取兩個裡面大的：不拿第 $i$ 個是 $K[i-1][w]$；拿（$w_i\le w$ 才可以）是 $K[i-1][w-w_i]+v_i$。
    - **答案**：最大價值 **9**，拿 (3, 4)、(4, 5)。

    我用程式把所有拿法都試過，最大也是 9。


**P-17.** 0/1 背包：容量 6，物品（重量, 價值）是 (2, 3)、(3, 4)、(4, 6)、(5, 8)。最大價值是多少？拿哪些？

??? quiz "看完整解答"
    | 物品＼容量 | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|---|---|
    | 沒有物品 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
    | ＋(2, 3) | 0 | 0 | 3 | 3 | 3 | 3 | 3 |
    | ＋(3, 4) | 0 | 0 | 3 | 4 | 4 | 7 | 7 |
    | ＋(4, 6) | 0 | 0 | 3 | 4 | 6 | 7 | 9 |
    | ＋(5, 8) | 0 | 0 | 3 | 4 | 6 | 8 | 9 |

    - **填法**：$K[i][w]$ 取兩個裡面大的：不拿第 $i$ 個是 $K[i-1][w]$；拿（$w_i\le w$ 才可以）是 $K[i-1][w-w_i]+v_i$。
    - **答案**：最大價值 **9**，拿 (2, 3)、(4, 6)。

    我用程式把所有拿法都試過，最大也是 9。


**P-18.** 0/1 背包：容量 5，物品（重量, 價值）是 (3, 5)、(2, 3)、(4, 7)、(1, 2)。最大價值是多少？拿哪些？

??? quiz "看完整解答"
    | 物品＼容量 | 0 | 1 | 2 | 3 | 4 | 5 |
    |---|---|---|---|---|---|---|
    | 沒有物品 | 0 | 0 | 0 | 0 | 0 | 0 |
    | ＋(3, 5) | 0 | 0 | 0 | 5 | 5 | 5 |
    | ＋(2, 3) | 0 | 0 | 3 | 5 | 5 | 8 |
    | ＋(4, 7) | 0 | 0 | 3 | 5 | 7 | 8 |
    | ＋(1, 2) | 0 | 2 | 3 | 5 | 7 | 9 |

    - **填法**：$K[i][w]$ 取兩個裡面大的：不拿第 $i$ 個是 $K[i-1][w]$；拿（$w_i\le w$ 才可以）是 $K[i-1][w-w_i]+v_i$。
    - **答案**：最大價值 **9**，拿 (4, 7)、(1, 2)。

    我用程式把所有拿法都試過，最大也是 9。


### 6.6 考古題變化題 {#u6-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [114 Q4](#ex-114-q4)・換數字・改條件）(a) 用原題的遞迴式算 $p(4)$、$p(5)$ (b) 4 對括號的合法序列中，有幾個**不是**「整串被一對括號包起來」的形式（也就是不能寫成 `(S)`）？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 往下多算兩項；(b) 改條件，要用原題「看第一個左括號配對的右括號」的想法拆解。
    - **(a)**：$p(n)=\sum_{k=0}^{n-1}p(k)\,p(n-1-k)$，$p(0)=1$、$p(1)=1$、$p(2)=2$、$p(3)=5$：
        - $p(4)=p(0)p(3)+p(1)p(2)+p(2)p(1)+p(3)p(0)=5+2+2+5=$ **14**
        - $p(5)=14+5+4+5+14=$ **42**（就是 Catalan 數）
    - **(b)**：「整串被包起來」＝ 第一個左括號配對的是最後一個右括號，裡面是任意 3 對的合法序列，有 $p(3)=5$ 個。其他的就是答案：$14-5=$ **9**。

    我用程式把 4 對、5 對括號的合法序列全部列出來數過，答案一樣。


**考古變化 2.**（改自 [111 Q2](#ex-111-q2)・換數字）A, B, C, D, E 依序 push（中間可以隨時 pop）。(a) 合法的輸出序列有幾個？不可能的有幾個？(b) 不可能的序列依開頭字母分別有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：4 個字母換成 5 個，總數變大，要用公式和「開頭字母決定 stack 裡剩什麼」的想法數，不能一個一個列。
    - **(a)**：合法的是 Catalan 數 $C_5=\frac{1}{6}\binom{10}{5}=$ **42**；全部 $5!=120$ 種，不可能的 **78** 種。
    - **(b) 以某個字母開頭**：要先把它前面的字母都 push 進去，它才能第一個出來。開頭是第 $k$ 個字母時，stack 裡由下到上是前 $k-1$ 個，後面還有 $5-k$ 個沒 push。
        - 合法的個數 ＝ 「stack 裡的 $k-1$ 個只能照反順序出來，中間可以穿插還沒 push 的」，依序是 14、14、9、4、1（加起來 42）。
        - 不可能的 ＝ $24-$ 合法：開頭 A **10**、B **10**、C **15**、D **20**、E **23**（加起來 78）。
    - **檢查開頭 E**：E 出來時 A、B、C、D 都在 stack 裡，接下來只能 D、C、B、A，只有 1 種合法，其他 23 種都不可能。

    我用程式模擬 stack，把 120 種排列逐一檢查過，答案一樣。


**考古變化 3.**（改自 [112 Q4](#ex-112-q4)・換數字）郵局有 1 到 6 元的郵票，但 2 元和 5 元賣完了。湊出剛好 10 元有幾種組合（不計順序）？用原題的 $g(i,j)$ 遞迴式的想法說明。

??? quiz "看完整解答"
    - **跟原題差在哪**：缺貨的面額和總額都換了；遞迴式的寫法一樣，缺貨的面額只能走「不用它」那條路。
    - **遞迴式**：$g(i,j)=g(i-1,j)+g(i,j-i)$（$i\in\{1,3,4,6\}$）；$g(i,j)=g(i-1,j)$（$i\in\{2,5\}$）。邊界 $g(i,0)=1$、$j<0$ 時是 0、$g(0,j)=0$（$j>0$）。
    - **照「最大的面額用幾張」分類**（跟遞迴式一樣，一次決定一種面額）：
        - **用 1 張 6 元**，剩 4 元用 1、3、4：4、3＋1、1×4 → 3 種
        - **不用 6 元、用 2 張 4 元**，剩 2：1×2 → 1 種
        - **不用 6 元、用 1 張 4 元**，剩 6 用 1、3：3×2、3＋1×3、1×6 → 3 種
        - **只用 1、3 元**湊 10：3×3＋1、3×2＋1×4、3＋1×7、1×10 → 4 種
    - **答案**：$3+1+3+4=$ **11** 種。

    我用動態規劃算過，也把所有張數組合列出來數過，都是 11 種。


**考古變化 4.**（改自 [113 Q4](#ex-113-q4)・往下算）$2\times m$ 的方塊用 L 形（3 格，4 種方向）和 $1\times1$ 正方形填滿，$d(1)=1$、$d(2)=5$、$d(3)=11$。用原題的遞迴式算 $d(4)$、$d(5)$，並說明最後一項為什麼是 $2\,d(m-3)$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要寫出遞迴式；這題要用它往下算，並解釋最難想到的那一項。
    - **遞迴式**：$d(m)=d(m-1)+4\,d(m-2)+2\,d(m-3)$，令 $d(0)=1$。
    - **往下算**：
        - $d(4)=d(3)+4d(2)+2d(1)=11+20+2=$ **33**
        - $d(5)=d(4)+4d(3)+2d(2)=33+44+10=$ **87**
    - **$2\,d(m-3)$ 的意思**：最右邊三行可以用**兩個 L 形互相咬合**剛好填滿一個 $2\times3$ 的長方形（一個缺口朝上、一個缺口朝下，有 2 種擺法），而且這個長方形不能從中間切成更小的塊，所以要單獨算一項。

    我用程式把 $m\le6$ 的所有填法暴力列出來數過，跟遞迴式算的完全一樣（1、5、11、33、87、241）。


**考古變化 5.**（改自 [113 Q2](#ex-113-q2)・換數字）同一個蛇形編號（$m=\max(i,j)$ 的 L 形殼裡放 $m^2$ 到 $m^2+2m$；$m$ 偶數時從右上往下再往左，$m$ 奇數時從左下往右再往上）。求 $N[4][1]$、$N[2][5]$、$N[5][5]$、$N[3][6]$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要你推出公式；這題用公式代值，四個格子剛好涵蓋公式的四種情況。
    - **公式**：
        - $m$ 偶數：$j=m$ 時 $m^2+i$；$i=m$ 時 $m^2+2m-j$
        - $m$ 奇數：$i=m$ 時 $m^2+j$；$j=m$ 時 $m^2+2m-i$
    - **$N[4][1]$**：$m=4$ 偶數、$i=m$ → $16+8-1=$ **23**。
    - **$N[2][5]$**：$m=5$ 奇數、$j=m$ → $25+10-2=$ **33**。
    - **$N[5][5]$**：$m=5$ 奇數、$i=m$ → $25+5=$ **30**（角落兩個公式都適用，用 $j=m$ 的也是 $25+10-5=30$）。
    - **$N[3][6]$**：$m=6$ 偶數、$j=m$ → $36+3=$ **39**。

    我用程式照規則把 8 × 8 的編號一格一格填出來，跟公式算的全部一樣。


### 單元 6 小考 {#u6-quiz}

**6-1.** 1, 2, 3, 4, 5 依序 push，可能的輸出有幾種？

??? quiz "看答案"
    stack 的合法輸出數是 Catalan 數：$C_5=\frac{1}{5+1}\binom{10}{5}=\frac{252}{6}=$ **42**。

    用遞迴驗算：$C_5=C_0C_4+C_1C_3+C_2C_2+C_3C_1+C_4C_0=14+5+4+5+14=42$ ✓。

**6-2.** 用 1、2、5 元湊 10 元的組合數（不計順序）？

??? quiz "看答案"
    **方法一：填表**（每格 ＝ 上一列同一格 ＋ 同一列往左「面額」格）：

    | | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
    |---|---|---|---|---|---|---|---|---|---|---|---|
    | 只用 1 元 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
    | 用 1、2 元 | 1 | 1 | 2 | 2 | 3 | 3 | 4 | 4 | 5 | 5 | 6 |
    | 用 1、2、5 元 | 1 | 1 | 2 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | **10** |

    例如最後一格：$g(\{1,2,5\},10)=g(\{1,2\},10)+g(\{1,2,5\},5)=6+4=10$。

    **方法二：依 5 元的張數分類**：5 元用 0、1、2 張，剩下 10、5、0 元用 1、2 元湊。湊 $m$ 元的方法是「2 元用 0 到 $\lfloor m/2\rfloor$ 張」，共 $\lfloor m/2\rfloor+1$ 種：$6+3+1=$ **10**。

**6-3.** 用 $2\times1$ 骨牌鋪滿 $2\times n$，寫出遞迴。

??? quiz "看答案"
    最右邊一張直放 → $a_{n-1}$；兩張橫放疊在一起 → $a_{n-2}$。$a_n=a_{n-1}+a_{n-2}$，$a_1=1$、$a_2=2$（費氏數列）。

## 單元 7：進階資料結構：紅黑樹、B-tree、heap 家族、treap {#u7}

!!! key "一句話重點"
    103、104、105、107 年每年都有 15–30% 考這幾種 CLRS 課本的結構（111–115 年沒考）。題目多半是**定義、性質、證明**，少數要手畫操作（B-tree 插入、heap 的 extract-min、decrease-key）。先背每種結構「解決什麼問題」和它的性質，證明照課本的套路寫。

### 7.0 觀念課：為什麼需要這些結構 {#u7-0}

#### 先看問題：普通的 BST 會長歪

二元搜尋樹（BST，[3.2](#u3-2)）找一個 key，要從根往下一層一層比，**比較的次數 ＝ 走過的層數**，所以樹越矮越快。

但 BST 長什麼形狀，完全看插入的順序。資料剛好排好時（例如 1, 2, …, 7），每個新的數都比前面的大，一直接在右邊，樹就退化成一條鏈：

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="左：依序插入 1 到 7，每個新的數都比前面的大，一直接在右邊，變成一條往右下斜的鏈，高度 6。右：同樣 7 個數排成平衡的 BST，根是 4，第二層 2、6，第三層 1、3、5、7，高度 2。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">依序插入 1, 2, …, 7</text>
<line class="ln" x1="28.6" y1="41.8" x2="38.8" y2="52.2"/>
<line class="ln" x1="54.3" y1="67.8" x2="64.6" y2="78.2"/>
<line class="ln" x1="80" y1="93.8" x2="90.3" y2="104.2"/>
<line class="ln" x1="105.7" y1="119.8" x2="116" y2="130.2"/>
<line class="ln" x1="131.4" y1="145.8" x2="141.7" y2="156.2"/>
<line class="ln" x1="157.2" y1="171.8" x2="167.4" y2="182.2"/>
<circle class="box" cx="20.9" cy="34" r="11"/>
<text x="20.9" y="34" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="46.6" cy="60" r="11"/>
<text x="46.6" y="60" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="72.3" cy="86" r="11"/>
<text x="72.3" y="86" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="98" cy="112" r="11"/>
<text x="98" y="112" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="123.7" cy="138" r="11"/>
<text x="123.7" y="138" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="149.4" cy="164" r="11"/>
<text x="149.4" y="164" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="175.1" cy="190" r="11"/>
<text x="175.1" y="190" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<text x="100" y="204" text-anchor="middle" dominant-baseline="central" class="sm ta">高度 6：找 7 要比 7 次</text>
<text x="206" y="12" text-anchor="start" dominant-baseline="central" class="sm">同樣 7 個數，平衡</text>
<line class="ln" x1="225.1" y1="96.1" x2="211.5" y2="127.9"/>
<line class="ln" x1="266.8" y1="42.4" x2="236.6" y2="77.6"/>
<line class="ln" x1="233.8" y1="96.1" x2="247.4" y2="127.9"/>
<line class="ln" x1="314.2" y1="96.1" x2="300.6" y2="127.9"/>
<line class="ln" x1="281.2" y1="42.4" x2="311.4" y2="77.6"/>
<line class="ln" x1="322.9" y1="96.1" x2="336.5" y2="127.9"/>
<circle class="box" cx="207.1" cy="138" r="11"/>
<text x="207.1" y="138" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="229.4" cy="86" r="11"/>
<text x="229.4" y="86" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="251.7" cy="138" r="11"/>
<text x="251.7" y="138" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="274" cy="34" r="11"/>
<text x="274" y="34" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="296.3" cy="138" r="11"/>
<text x="296.3" y="138" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="318.6" cy="86" r="11"/>
<text x="318.6" y="86" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="340.9" cy="138" r="11"/>
<text x="340.9" y="138" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<text x="274" y="204" text-anchor="middle" dominant-baseline="central" class="sm tc">高度 2：最多比 3 次</text>
</svg>
<figcaption>BST 的形狀由插入順序決定：資料剛好排好時，BST 退化成一條鏈，搜尋變成 O(n)</figcaption>
</figure>

$n$ 個點的鏈，高度是 ${n-1}$，搜尋、插入、刪除都變成 $O(n)$，跟用串列一樣慢。平衡的 BST 高度只有 $\lfloor\lg n\rfloor$：一百萬個點也只有 20 層左右。

**這個單元的紅黑樹、B-tree、treap 都在解決這件事**：插入、刪除以後用一些規則把樹「扶正」，讓高度一直是 $O(\log n)$。

- **紅黑樹**：每個節點塗紅色或黑色，用顏色規則讓最長的路徑不超過最短的兩倍。
- **B-tree**：一個節點放很多個 key，而且所有葉子一定在同一層。
- **treap**：每個節點另外抽一個隨機的 priority，用 heap 的規則決定上下，平均來說樹會很矮。

**binomial heap、Fibonacci heap 則是 heap 的升級版**。[2.3](#u2-3) 的 binary heap 存在陣列裡，插入、拿出最小值都是 $O(\log n)$，但有兩件事做不好：

- **合併兩個 heap**（union）：兩個陣列只能接起來重建，要 $O(n)$。binomial heap 把 heap 拆成幾棵大小是 2 的次方的樹，合併只要 $O(\log n)$。
- **大量的 decrease-key**（把某個 key 改小）：Dijkstra、Prim 會做很多次（[5.0](#u5-0)）。Fibonacci heap 很「懶」，平時不整理，均攤下來 decrease-key 只要 $O(1)$。

| 結構 | 解決什麼問題 | 主要操作的時間 |
|---|---|---|
| 紅黑樹（red-black tree） | 普通 BST 會長歪變成 $O(n)$；用顏色規則讓高度保持 $O(\log n)$ | 搜尋、插入、刪除 $O(\log n)$ |
| B-tree | 資料放在磁碟上，讀一次磁碟要幾毫秒；每個節點放很多 key，讓樹很矮、讀很少次磁碟 | 讀 $O(\log_tn)$ 個節點 |
| binomial heap | 兩個 heap 要**合併**（union）；普通的 binary heap 合併要 $O(n)$ | 插入、extract-min、合併 $O(\log n)$ |
| Fibonacci heap | 很多次 decrease-key（Dijkstra、Prim） | 插入、合併、decrease-key 均攤 $O(1)$；extract-min 均攤 $O(\log n)$ |
| treap | 用隨機的 priority 讓 BST 不長歪，寫起來比紅黑樹簡單 | 搜尋、插入、刪除期望 $O(\log n)$ |

#### 「均攤」（amortized）是什麼意思

表裡 Fibonacci heap 的時間寫「均攤」：**不是每一次都這麼快，而是一連串操作的總時間平均分給每一次**。偶爾有一次很慢沒關係，只要它的成本被很多次便宜的操作分攤掉。

最簡單的例子是**二進位計數器加 1**。從 0000 開始一直加 1：0001、0010、0011、0100、…、1000，每次要翻轉的位元數是：

| 第幾次加 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| 翻幾個位元 | 1 | 2 | 1 | 3 | 1 | 2 | 1 | 4 |

最壞的一次（0111 → 1000）要翻 4 個，但 8 次總共只翻了 15 個，**平均每次不到 2 個**。原因是最右邊的位元每次都翻、第二位每 2 次翻一次、第三位每 4 次翻一次……加起來 ${n+\frac n2+\frac n4+\cdots}\lt 2n$。所以「加 1」均攤是 $O(1)$，雖然單獨一次最壞要 $O(\log n)$。

這個計數器在 [7.3](#u7-3) 會再出現：binomial heap 的插入就是在做「加 1」。

**B-tree 有多矮**：每個節點放 1000 個 key（1001 個孩子），高度 2 的 B-tree 就能放超過 10 億個 key，找任何一個最多讀 3 次磁碟。

**樹的兩個基本性質**（[105 Q7(1)](#ex-105-q7-2)）：(1) 有一個特別的節點叫根；(2) 其他節點分成 $n\ge0$ 個互不相交的集合，每一個也是一棵樹（子樹）。用圖論的說法就是**連通、沒有環**（[離散 10.0](discrete.html#u10-0)）。

!!! key "進階結構題要做什麼"
    | 題目問 | 怎麼答 |
    |---|---|
    | 紅黑樹的性質、高度 | 性質 2～5；$h\le2\lg(n+1)$，證明先證子樹至少有 $2^{bh}-1$ 個內部節點 |
    | B-tree 插入 | 往下走遇到滿的（$2t-1$ 個 key）就先切：中間的 key 上去，左右各剩 $t-1$ 個 |
    | B-tree 高度 | $h\le\log_t\frac{n+1}2$ |
    | binomial heap 有哪些樹 | 看 $n$ 的二進位；合併就像二進位加法的進位 |
    | Fibonacci heap 的操作 | 插入、合併只串 root list；decrease-key 剪下來，再看 mark 做 cascading cut |
    | treap | BST 照 key、heap 照 priority，插入後往上轉（[7.5](#u7-treap)） |

    名詞對照：red-black tree（紅黑樹）、black-height（黑高）、minimum degree（最小分支度）、binomial heap（二項堆積）、amortized（均攤）。

### 7.1 紅黑樹 {#u7-1}

#### 五個性質（CLRS 的定義）

1. 每個節點是紅色或黑色。
2. 根是黑色。
3. 每片葉子（NIL，空指標）是黑色。
4. **紅色節點的兩個孩子都是黑色**（不能有兩個紅色連在一起）。
5. 從任何一個節點往下走到每片葉子，經過的**黑色節點數都一樣**（叫這個節點的 black-height，$bh(x)$）。

題目說「除了每個點是紅或黑之外，還有哪四個性質」（103 Q6(1)、107 Q5(4)），就是 2～5。

**NIL 是什麼**：CLRS 把每個空指標都當成一片「黑色的葉子」，叫 NIL。真正存資料的節點叫**內部節點**（internal node），$n$ 個內部節點就有 ${n+1}$ 個 NIL。平常畫圖會省略 NIL，但數黑色節點的時候要算它。

<figure class="fig">
<svg viewBox="0 0 360 232" role="img" aria-label="同一棵紅黑樹，把空指標畫成黑色小方塊 NIL。根 20 黑色；10 黑色，它的左孩子 5 紅色；30 紅色，孩子 25、40 都是黑色；40 的左孩子 35 紅色。每個節點旁邊標了 black-height：20 和 30 是 2，其他都是 1。">
<line class="ln" x1="78.5" y1="85.7" x2="49.5" y2="118.3"/>
<line class="ln" x1="124.9" y1="33.7" x2="95.9" y2="66.3"/>
<line class="ln" x1="217.7" y1="85.7" x2="188.7" y2="118.3"/>
<line class="ln" x1="144.9" y1="30.4" x2="215.1" y2="69.6"/>
<line class="ln" x1="310.5" y1="137.7" x2="281.5" y2="170.3"/>
<line class="ln" x1="237.7" y1="82.4" x2="307.9" y2="121.6"/>
<line class="ln" x1="33.2" y1="138.6" x2="20.5" y2="156.2"/>
<rect x="12.6" y="155.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="48.4" y1="138.6" x2="61.1" y2="156.2"/>
<rect x="59" y="155.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="94.8" y1="86.6" x2="107.5" y2="104.2"/>
<rect x="105.4" y="103.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="172.4" y1="138.6" x2="159.7" y2="156.2"/>
<rect x="151.8" y="155.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="187.6" y1="138.6" x2="200.3" y2="156.2"/>
<rect x="198.2" y="155.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="265.2" y1="190.6" x2="252.5" y2="208.2"/>
<rect x="244.6" y="207.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="280.4" y1="190.6" x2="293.1" y2="208.2"/>
<rect x="291" y="207.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<line class="ln" x1="326.8" y1="138.6" x2="339.5" y2="156.2"/>
<rect x="337.4" y="155.2" width="10" height="10" style="fill:#2b2d31;stroke:var(--ink);stroke-width:1.2"/>
<circle cx="40.8" cy="128" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="40.8" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">5</text>
<text x="55.8" y="116" text-anchor="start" dominant-baseline="central" class="sm">bh=1</text>
<circle cx="87.2" cy="76" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="87.2" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<text x="102.2" y="64" text-anchor="start" dominant-baseline="central" class="sm">bh=1</text>
<circle cx="133.6" cy="24" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="133.6" y="24" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<text x="148.6" y="12" text-anchor="start" dominant-baseline="central" class="sm">bh=2</text>
<circle cx="180" cy="128" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="180" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">25</text>
<text x="195" y="116" text-anchor="start" dominant-baseline="central" class="sm">bh=1</text>
<circle cx="226.4" cy="76" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="226.4" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<text x="241.4" y="64" text-anchor="start" dominant-baseline="central" class="sm">bh=2</text>
<circle cx="272.8" cy="180" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="272.8" y="180" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">35</text>
<text x="287.8" y="168" text-anchor="start" dominant-baseline="central" class="sm">bh=1</text>
<circle cx="319.2" cy="128" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="319.2" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">40</text>
<text x="334.2" y="116" text-anchor="start" dominant-baseline="central" class="sm">bh=1</text>
</svg>
<figcaption>黑色小方塊是 NIL 葉子（空指標）。bh = 從這個節點往下走到 NIL，經過幾個黑色節點（不算自己，算 NIL）：每條路都一樣多，這就是性質 5</figcaption>
</figure>

**black-height 怎麼數**：從 $x$ 往下走到任何一個 NIL，數經過幾個黑色節點，**不算 $x$ 自己，算 NIL**。例如 $bh(10)$：10 → NIL 經過 1 個黑色（NIL 本身）；10 → 5 → NIL 也是 1 個（5 是紅色，不算），所以 $bh(10)=1$。性質 5 說的就是「不管走哪一條，數出來都一樣」。

#### 為什麼這樣就平衡

看從根走到 NIL 的任何一條路：

- **最短**：路上全是黑色，經過 $bh(\text{root})$ 個節點。
- **最長**：性質 4 不准紅紅相連，紅色最多只能插在黑色和黑色之間，黑、紅交錯，最多 ${2\cdot bh(\text{root})}$ 個。

性質 5 讓每條路的黑色一樣多，所以**最長的路徑最多是最短的兩倍**，樹不會長歪。上圖最長的 20 → 30 → 40 → 35 → NIL 走 4 步，最短的 20 → 10 → NIL 走 2 步。

這是直覺；嚴格的「高度 ${\le2\lg(n+1)}$」證明在下面的 105 Q7(2)。

#### 另一種看法：紅黑樹就是 2-3-4 樹

把每個紅色節點「併進」它的黑色父親，一個黑色節點連同它的紅色孩子就變成一個大節點：

<figure class="fig">
<svg viewBox="0 0 360 284" role="img" aria-label="上：紅黑樹，每個紅色節點和它的黑色父親用淡色底圈在一起：20 和 30、10 和 5、40 和 35，25 自己一組。下：把每一組併成一個節點，得到一棵 2-3-4 樹：根是 20 30，三個孩子 5 10、25、35 40，葉子都在同一層。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">紅黑樹：紅色節點併進黑色父親</text>
<line x1="134.3" y1="40" x2="225.7" y2="84" style="stroke:var(--key);stroke-opacity:.22;stroke-width:34;stroke-linecap:round"/>
<line x1="88.6" y1="84" x2="42.9" y2="128" style="stroke:var(--key);stroke-opacity:.22;stroke-width:34;stroke-linecap:round"/>
<line x1="317.1" y1="128" x2="271.4" y2="172" style="stroke:var(--key);stroke-opacity:.22;stroke-width:34;stroke-linecap:round"/>
<line x1="180" y1="128" x2="180" y2="128" style="stroke:var(--key);stroke-opacity:.22;stroke-width:34;stroke-linecap:round"/>
<line class="ln" x1="79.2" y1="93" x2="52.2" y2="119"/>
<line class="ln" x1="124.9" y1="49" x2="97.9" y2="75"/>
<line class="ln" x1="216.3" y1="93" x2="189.4" y2="119"/>
<line class="ln" x1="146" y1="45.6" x2="214" y2="78.4"/>
<line class="ln" x1="307.8" y1="137" x2="280.8" y2="163"/>
<line class="ln" x1="237.4" y1="89.6" x2="305.4" y2="122.4"/>
<circle cx="42.9" cy="128" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="42.9" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">5</text>
<circle cx="88.6" cy="84" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="88.6" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="134.3" cy="40" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="134.3" y="40" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="180" cy="128" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="180" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">25</text>
<circle cx="225.7" cy="84" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="225.7" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<circle cx="271.4" cy="172" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="271.4" y="172" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">35</text>
<circle cx="317.1" cy="128" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="317.1" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">40</text>
<line class="arw" x1="180" y1="186" x2="180" y2="197"/>
<polygon class="ah" points="180,204 176.2,197 183.8,197"/>
<text x="8" y="196" text-anchor="start" dominant-baseline="central" class="sm">2-3-4 樹（t = 2 的 B-tree）</text>
<rect class="box" x="156" y="210" width="24" height="22"/>
<text x="168" y="221" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="box" x="180" y="210" width="24" height="22"/>
<text x="192" y="221" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="156" y1="232" x2="136" y2="254"/>
<rect class="box" x="112" y="254" width="24" height="22"/>
<text x="124" y="265" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<rect class="box" x="136" y="254" width="24" height="22"/>
<text x="148" y="265" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="180" y1="232" x2="180" y2="254"/>
<rect class="box" x="168" y="254" width="24" height="22"/>
<text x="180" y="265" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<line class="ln" x1="204" y1="232" x2="224" y2="254"/>
<rect class="box" x="200" y="254" width="24" height="22"/>
<text x="212" y="265" text-anchor="middle" dominant-baseline="central" class="k">35</text>
<rect class="box" x="224" y="254" width="24" height="22"/>
<text x="236" y="265" text-anchor="middle" dominant-baseline="central" class="k">40</text>
</svg>
<figcaption>一個黑色節點連同它的紅色孩子，就是 2-3-4 樹的一個節點（1～3 個 key）。性質 5 讓每條路徑的黑色一樣多，所以 2-3-4 樹的葉子全在同一層：紅黑樹其實就是用二元樹來存 2-3-4 樹</figcaption>
</figure>

- 黑色節點最多有 2 個紅色孩子，所以大節點有 1～3 個 key，正好是 2-3-4 樹（${t=2}$ 的 B-tree，[7.2](#u7-2)）的節點。
- 每條路的黑色一樣多 ⟺ 2-3-4 樹的葉子全在同一層。

所以紅黑樹的插入，其實是在模仿 B-tree 的「節點滿了就切開」。105 Q7(3) 的 2-3-4 tree 也用得到這個對應。

#### 高度最多 $2\lg(n+1)$

<div id="ex-105-q7-2"></div>

!!! example "105 Q7(2)（10%）"
    <div class="en-q" markdown="1">

    7\. **[Trees: 15%]**

    <div class="dim" markdown="1">

    (1) What are the two major properties of a tree? (2%)

    </div>

    (2) Prove that any red-black tree with $k$ internal nodes can have a height no more than $2\lg(k+1)$. (10%)

    <div class="dim" markdown="1">

    (3) Explain three variants of a B-tree: B⁺-tree, B\*-tree, and 2-3-4 tree. (3%)

    </div>

    </div>

    **這題在問什麼**　105 Q7 三小題都跟樹有關，這裡是 (2)：證明任何有 $k$ 個內部節點（internal node，不算 NIL 葉子）的紅黑樹，高度不超過 $2\lg(k+1)$。(1) 樹的兩個主要性質在 [7.0](#u7-0)，(3) 在 [7.2](#ex-105-q7-3)。

    **怎麼解**　分兩步（CLRS 的證法）。$bh(x)$ 是 x 的 black-height：從 x 往下走到葉子，經過幾個黑色節點（不算 x 自己）。

    1. 用歸納法證「以 x 為根的子樹至少有 $2^{bh(x)}-1$ 個內部節點」。
    2. 用性質 4（紅色不連續）說明根的 black-height 至少是高度的一半。

    兩個合起來移項。

    **詳解**　**第一步：以 x 為根的子樹至少有 $2^{bh(x)}-1$ 個內部節點**。對 x 的高度做歸納：

    - x 是葉子（NIL）：$bh(x)=0$，子樹有 $0=2^0-1$ 個內部節點，成立。
    - 否則 x 的每個孩子的 black-height 至少是 $bh(x)-1$（孩子是紅色時一樣是 $bh(x)$，是黑色時少 1）。由歸納假設，每個孩子的子樹至少 $2^{bh(x)-1}-1$ 個內部節點，兩個孩子加上 x 自己：

    $$\ge2\left(2^{bh(x)-1}-1\right)+1=2^{bh(x)}-1$$

    **第二步：$bh(\text{root})\ge\frac h2$**。取一條最長的、從根走到葉子的路徑，長度是 $h$。性質 4 說紅色節點的孩子一定是黑色，紅色不能連續，所以這條路徑上至少一半是黑色。

    **合起來**：$k\ge2^{bh(\text{root})}-1\ge2^{h/2}-1$，移項得 $2^{h/2}\le k+1$，兩邊取 $\lg$：$h\le2\lg(k+1)$。∎

<div class="vq" data-qid="v-105-q7-2" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q7(2).** 同樣是紅黑樹高度的上界，改成代數字，再跟最矮的可能高度比較。另外 [7.8 考古變化 1](#q-u7-exam-1) 也改自這題。

<div class="en-q" markdown="1">

A red-black tree stores $n=1{,}000{,}000$ keys (internal nodes). The height is the number of edges on the longest path from the root down to a leaf (NIL).

(a) Use the bound $h\le2\lg(n+1)$ to give an upper bound on its height.

(b) What is the smallest possible height of any binary search tree with $n$ internal nodes?

(c) Explain why searching a red-black tree takes $O(\lg n)$ time.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 直接代公式，高度是整數，取整數部分。(b) 每個內部節點有兩個孩子（缺的用 NIL 補），$n$ 個內部節點就有 $n+1$ 片葉子（NIL）；高度 $h$ 的二元樹最多 $2^h$ 片葉子。

    **詳解**

    **(a)** ${2\lg(1000001)\approx2\times19.93=39.86}$，高度最多 **39**。

    **(b)** ${n+1\le2^h}$，所以 ${h\ge\lg(n+1)}$。

    $$2^{19}=524288<1000001\le1048576=2^{20}$$

    最矮也要 **20**。紅黑樹最多只比最矮的高大約一倍。

    **(c)** 搜尋只走一條從根往下的路，比較的次數不超過高度，而高度 ≤ $2\lg(n+1)$，所以是 $O(\lg n)$。不平衡的 BST（例如照順序插入）高度可能是 $n-1$，搜尋就變成 $O(n)$。

    **答案**：(a) 最多 39；(b) 20；(c) 搜尋只走一條路，長度不超過 $2\lg(n+1)$。

</div>

<div id="ex-103-q6"></div>

!!! example "103 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. **Red-Black Tree (10%):**

    (1) (4%) A red-black tree is a binary search tree where every node is either red or black. What are the four properties of a red-black tree?

    (2) (3%) Suppose that a red-black tree contains $n$ internal nodes. What is its maximum height? What is the time to search one value? What is the time to find the maximum value?

    (3) (3%) Do you think whether a red-black tree is balanced or not? Please give your reason.

    </div>

    **這題在問什麼**　(1) 紅黑樹是每個節點都是紅色或黑色的 BST，除了這一點，還有哪四個性質？(2) 有 $n$ 個內部節點的紅黑樹，最大高度是多少？搜尋一個值要多久？找最大值要多久？(3) 紅黑樹算不算平衡（balanced）？說明理由。

    **怎麼解**　(1) 就是上面五個性質的 2～5。(2) 用 [105 Q7(2)](#ex-105-q7-2) 證明的高度上界；搜尋和找最大值都是從根往下走一條路，時間跟高度成正比。(3) 由性質 4、5 推出「最長的路徑不超過最短的兩倍」。

    **詳解**

    **(1)** 根是黑色；每片葉子（NIL）是黑色；紅色節點的兩個孩子都是黑色；從任何一個節點往下走到每片葉子，經過的黑色節點數都一樣。

    **(2)**

    - 最大高度：**$2\lg(n+1)$**（105 Q7(2) 證明的上界）。
    - 搜尋一個值：從根往下比較，最多走高度那麼多步，**$O(\lg n)$**。
    - 找最大值：從根一直往右走到底，也是 **$O(\lg n)$**。

    這個上界不一定碰得到：例如 $n=7$ 時上界是 $2\lg8=6$，但 7 個點的紅黑樹，最長的路徑最多只有 4 個點（高度 3），上圖就是一棵（20 → 30 → 40 → 35）。

    **(3) 算平衡**：性質 5 讓每條往下的路徑黑色節點一樣多；性質 4 讓紅色不能連續，紅色最多跟黑色一樣多。所以**最長的路徑不超過最短的兩倍**，高度一直是 $O(\lg n)$。它沒有 AVL 那麼嚴格（AVL 要求左右子樹高度差 ≤ 1），搜尋可能多走幾步，但插入、刪除需要的旋轉比較少（插入最多 2 次、刪除最多 3 次）。

<div class="vq" data-qid="v-103-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q6.** 同樣是紅黑樹的四個性質，改成實際插入幾個數，看每一步怎麼重新著色和旋轉。另外 [7.8 考古變化 1](#q-u7-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Insert 10, 20, 30, 15 in this order into an empty red-black tree, using the standard insertion algorithm: the new node is colored red, and violations are fixed by recoloring and rotations. Show the tree with its colors after each insertion. Which property is violated right after 30 is inserted, before the fix-up?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　新節點一律是紅色。如果它的父親也是紅色，就違反「紅色節點的孩子都是黑色」，看**叔叔**（父親的兄弟）的顏色：叔叔是紅色就重新著色、問題往上移；叔叔是黑色（NIL 也算黑色）就旋轉。最後根一定塗黑。

    **詳解**

    - **插入 10**：根，塗黑 → 10（黑）。
    - **插入 20**：10 的右孩子，紅色；父親 10 是黑色，沒有違反。
    - **插入 30**：20 的右孩子，紅色。父親 20 是紅色 → 違反**紅色節點的孩子都是黑色**。叔叔（10 的左邊）是 NIL，黑色；30 是右孩子的右孩子，對祖父 10 **左旋**，再把 20 塗黑、10 塗紅：根 20（黑），左 10（紅）、右 30（紅）。
    - **插入 15**：20 → 左邊 10 → 右邊，15 是 10 的右孩子，紅色。父親 10 是紅色，叔叔 30 也是紅色 → **重新著色**：10、30 塗黑，20 塗紅；20 是根，再塗回黑色。

    ```text
          20(黑)
         /      \
      10(黑)   30(黑)
         \
        15(紅)
    ```

    從根到每個 NIL 都經過 2 個黑色節點（不算根），四個性質都成立。我用程式照 CLRS 的插入演算法跑過，每一步的顏色和形狀都一樣。

    **答案**：插入 30 時違反「紅色節點的孩子都是黑色」，左旋後根 20（黑），左 10（紅）、右 30（紅）；插入 15 後是 20（黑），左 10（黑，右孩子 15 紅）、右 30（黑）。

</div>

#### 旋轉：插入、刪除都靠它 {#u7-rot}

紅黑樹（還有 AVL、treap）修正形狀的基本動作是**旋轉**（rotation）：

<figure class="fig">
<svg viewBox="0 0 360 186" role="img" aria-label="旋轉。左邊：y 是根，左孩子是 x，x 的兩棵子樹是 α、β，y 的右子樹是 γ。對 y 右旋，變成右邊：x 是根，左子樹 α，右孩子 y，y 的兩棵子樹是 β、γ。對 x 左旋就變回左邊。兩邊的中序都是 α x β y γ。">
<line class="ln" x1="87.3" y1="44.9" x2="64.7" y2="73.1"/>
<line class="ln" x1="106" y1="44" x2="124" y2="120"/>
<line class="ln" x1="47" y1="94" x2="34" y2="130"/>
<line class="ln" x1="65" y1="94" x2="78" y2="130"/>
<circle class="box" cx="96" cy="34" r="14"/>
<text x="96" y="34" text-anchor="middle" dominant-baseline="central" class="k">y</text>
<circle class="fa" cx="56" cy="84" r="14"/>
<text x="56" y="84" text-anchor="middle" dominant-baseline="central" class="k">x</text>
<polygon class="box" points="124,120 109,150 139,150"/>
<text x="124" y="139.8" text-anchor="middle" dominant-baseline="central" class="sm">γ</text>
<polygon class="box" points="34,130 19,160 49,160"/>
<text x="34" y="149.8" text-anchor="middle" dominant-baseline="central" class="sm">α</text>
<polygon class="box" points="78,130 63,160 93,160"/>
<text x="78" y="149.8" text-anchor="middle" dominant-baseline="central" class="sm">β</text>
<line class="ln" x1="270.7" y1="44.9" x2="293.3" y2="73.1"/>
<line class="ln" x1="252" y1="44" x2="234" y2="120"/>
<line class="ln" x1="293" y1="94" x2="280" y2="130"/>
<line class="ln" x1="311" y1="94" x2="324" y2="130"/>
<circle class="fa" cx="262" cy="34" r="14"/>
<text x="262" y="34" text-anchor="middle" dominant-baseline="central" class="k">x</text>
<circle class="box" cx="302" cy="84" r="14"/>
<text x="302" y="84" text-anchor="middle" dominant-baseline="central" class="k">y</text>
<polygon class="box" points="234,120 219,150 249,150"/>
<text x="234" y="139.8" text-anchor="middle" dominant-baseline="central" class="sm">α</text>
<polygon class="box" points="280,130 265,160 295,160"/>
<text x="280" y="149.8" text-anchor="middle" dominant-baseline="central" class="sm">β</text>
<polygon class="box" points="324,130 309,160 339,160"/>
<text x="324" y="149.8" text-anchor="middle" dominant-baseline="central" class="sm">γ</text>
<line class="arw-a" x1="150" y1="56" x2="203" y2="56"/>
<polygon class="ah-a" points="210,56 203,59.9 203,52.1"/>
<text x="180" y="42" text-anchor="middle" dominant-baseline="central" class="sm ta">對 y 右旋</text>
<line class="arw-c" x1="210" y1="84" x2="157" y2="84"/>
<polygon class="ah-c" points="150,84 157,80.2 157,87.8"/>
<text x="180" y="100" text-anchor="middle" dominant-baseline="central" class="sm tc">對 x 左旋</text>
<text x="80" y="178" text-anchor="middle" dominant-baseline="central" class="sm">中序：α x β y γ</text>
<text x="280" y="178" text-anchor="middle" dominant-baseline="central" class="sm">中序：α x β y γ</text>
</svg>
<figcaption>旋轉只改 3 個指標（O(1)）：β 從 x 的右邊換到 y 的左邊。中序（由小到大）不變，所以 BST 的順序不會壞</figcaption>
</figure>

- **對 $y$ 右旋**：$y$ 的左孩子 $x$ 轉上去當這棵子樹的根，$y$ 變成 $x$ 的右孩子；$x$ 原本的右子樹 $\beta$ 改掛到 $y$ 的左邊。
- **對 $x$ 左旋**：反過來。
- 只改 3 個指標，$O(1)$。兩邊的中序都是 $\alpha\ x\ \beta\ y\ \gamma$，所以**旋轉完還是 BST**。
- 轉上去的那一邊少一層、另一邊多一層：用旋轉就能調整左右的高度。

#### 插入：先塗紅色，再修「紅紅相連」

**第 1 步：照 BST 插入，新節點 $z$ 塗紅色。** 塗紅色不會改變任何一條路的黑色數，性質 5 不會壞。可能壞掉的只有兩條：

- $z$ 是根 → 性質 2 壞了，把它塗黑就好。
- $z$ 的父親 $p$ 也是紅色 → 性質 4 壞了（**紅紅相連**），要修。

**第 2 步：看叔叔。** $p$ 是紅色，所以 $p$ 不是根，祖父 $g$ 一定存在，而且是黑色（不然原本就紅紅相連了）。$g$ 的另一個孩子叫**叔叔** $u$。分三種情況（下面畫的是 $p$ 在 $g$ 左邊；$p$ 在右邊時左右對調）：

**情況 1：叔叔 $u$ 是紅色 → 只改顏色。**

<figure class="fig">
<svg viewBox="0 0 360 172" role="img" aria-label="情況 1：z 和父親 p 都是紅色，叔叔 u 也是紅色。把 p、u 改成黑色，祖父 g 改成紅色，然後把 g 當成新的 z 繼續往上檢查。">
<text x="90" y="11" text-anchor="middle" dominant-baseline="central" class="sm">情況 1：叔叔 u 是紅色</text>
<line class="ln" x1="61.3" y1="93.6" x2="38.7" y2="118.4"/>
<line class="ln" x1="101.3" y1="49.6" x2="78.7" y2="74.4"/>
<line class="ln" x1="118.7" y1="49.6" x2="141.3" y2="74.4"/>
<circle cx="30" cy="128" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="30" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">z</text>
<circle cx="70" cy="84" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="70" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">p</text>
<circle cx="110" cy="40" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="110" y="40" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">g</text>
<circle cx="150" cy="84" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="150" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">u</text>
<line class="arw-a" x1="170" y1="84" x2="189" y2="84"/>
<polygon class="ah-a" points="196,84 189,87.8 189,80.2"/>
<text x="272" y="11" text-anchor="middle" dominant-baseline="central" class="sm">p、u 改黑，g 改紅</text>
<line class="ln" x1="245.2" y1="93.8" x2="223.8" y2="118.2"/>
<line class="ln" x1="283.7" y1="49.8" x2="262.3" y2="74.2"/>
<line class="ln" x1="300.8" y1="49.8" x2="322.2" y2="74.2"/>
<circle cx="215.2" cy="128" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="215.2" y="128" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">z</text>
<circle cx="253.8" cy="84" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="253.8" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">p</text>
<circle cx="292.2" cy="40" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="292.2" y="40" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">g</text>
<circle cx="330.8" cy="84" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="330.8" y="84" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">u</text>
<text x="272" y="162" text-anchor="middle" dominant-baseline="central" class="sm ta">g 變成新的 z，往上再檢查</text>
</svg>
<figcaption>情況 1 只改顏色、不旋轉。每條路徑的黑色數不變；但 g 變紅了，它的父親如果也是紅色，問題就往上搬兩層</figcaption>
</figure>

$p$、$u$ 改黑，$g$ 改紅。對經過這裡的每條路來說，黑色只是從 $g$ 搬到下一層，黑色數不變。但 $g$ 變紅以後，$g$ 的父親也可能是紅色，所以**把 $g$ 當成新的 $z$，往上繼續檢查**。

**情況 2、3：叔叔 $u$ 是黑色（NIL 也算黑色）→ 旋轉。**

<figure class="fig">
<svg viewBox="0 0 360 176" role="img" aria-label="情況 2 和 3：叔叔 u 是黑色。左：z 是 p 的右孩子、p 是 g 的左孩子，形成拐彎。中：在 p 左旋，變成一直線，原本的 p 在最下面。右：在 g 右旋，再把新的子樹根改黑、g 改紅，修好了。">
<text x="60" y="11" text-anchor="middle" dominant-baseline="central" class="sm">情況 2：拐彎</text>
<line class="ln" x1="64.3" y1="50.1" x2="26.7" y2="79.9"/>
<line class="ln" x1="23.4" y1="99" x2="38.6" y2="123"/>
<line class="ln" x1="81.4" y1="53" x2="96.6" y2="77"/>
<circle cx="16.5" cy="88" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="16.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">p</text>
<circle cx="45.5" cy="134" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="45.5" y="134" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">z</text>
<circle cx="74.5" cy="42" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="74.5" y="42" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">g</text>
<circle cx="103.5" cy="88" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="103.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">u</text>
<text x="60" y="166" text-anchor="middle" dominant-baseline="central" class="sm ta">在 p 左旋</text>
<line class="dash" x1="120" y1="24" x2="120" y2="172"/>
<text x="180" y="11" text-anchor="middle" dominant-baseline="central" class="sm">情況 3：一直線</text>
<line class="ln" x1="158.6" y1="99" x2="143.4" y2="123"/>
<line class="ln" x1="187.6" y1="53" x2="172.4" y2="77"/>
<line class="ln" x1="201.4" y1="53" x2="216.6" y2="77"/>
<circle cx="136.5" cy="134" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="136.5" y="134" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">p</text>
<circle cx="165.5" cy="88" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="165.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">z</text>
<circle cx="194.5" cy="42" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="194.5" y="42" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">g</text>
<circle cx="223.5" cy="88" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="223.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">u</text>
<text x="180" y="166" text-anchor="middle" dominant-baseline="central" class="sm ta">在 g 右旋＋換色</text>
<line class="dash" x1="240" y1="24" x2="240" y2="172"/>
<text x="300" y="11" text-anchor="middle" dominant-baseline="central" class="sm">修好了</text>
<line class="ln" x1="278.6" y1="53" x2="263.4" y2="77"/>
<line class="ln" x1="292.4" y1="53" x2="307.6" y2="77"/>
<line class="ln" x1="321.4" y1="99" x2="336.6" y2="123"/>
<circle cx="256.5" cy="88" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="256.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">p</text>
<circle cx="285.5" cy="42" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="285.5" y="42" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">z</text>
<circle cx="314.5" cy="88" r="13" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="314.5" y="88" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">g</text>
<circle cx="343.5" cy="134" r="13" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="343.5" y="134" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">u</text>
</svg>
<figcaption>叔叔是黑色時要旋轉。拐彎（情況 2）先轉一次變成一直線（情況 3），再在祖父轉一次、換顏色。旋轉以後子樹的根是黑色，上面不會再有紅紅相連，所以修完就結束</figcaption>
</figure>

- **情況 2（拐彎）**：$p$ 是左孩子、$z$ 卻是右孩子（或反過來）。在 $p$ 轉一次，拉成一直線，就變成情況 3。這時原本的 $p$ 在最下面，把它當成新的 $z$。
- **情況 3（一直線）**：$z$、$p$ 在同一邊。在 $g$ 轉一次，讓中間那個上來當子樹的根，再把它改黑、$g$ 改紅。子樹的根是黑色，上面不可能再紅紅相連，**修完就結束**。

**第 3 步：根塗黑。**

**時間**：情況 1 每次往上兩層，最多 $O(\lg n)$ 次；旋轉最多 2 次（情況 2、3 各一次）。所以插入是 $O(\lg n)$。

#### 例子：依序插入 10、20、30、15、13、5

**插入 10**：樹是空的，10 當根，塗黑。**插入 20**：接在 10 的右邊，紅色；父親 10 是黑色，沒事。

**插入 30**：接在 20 的右邊。20、30 都是紅色，叔叔（10 的左邊）是 NIL，黑色。10 → 20 → 30 一直往右，是**情況 3**：在 10 左旋，20 上來改黑，10 改紅。

<figure class="fig">
<svg viewBox="0 0 360 136" role="img" aria-label="插入 30：10 黑、20 紅、30 紅排成往右下的一直線，叔叔是 NIL（黑色）。在 10 左旋、換色以後，20 是黑色的根，孩子 10、30 都是紅色。">
<text x="90" y="11" text-anchor="middle" dominant-baseline="central" class="sm">插入 30：紅紅相連</text>
<line class="ln" x1="42.5" y1="42.9" x2="80.2" y2="69.1"/>
<line class="ln" x1="99.8" y1="82.9" x2="137.5" y2="109.1"/>
<circle cx="32.7" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="32.7" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="90" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="90" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="147.3" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="147.3" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<circle class="da" cx="147.3" cy="116" r="16"/>
<text x="270" y="11" text-anchor="middle" dominant-baseline="central" class="sm">在 10 左旋，20、10 換色</text>
<line class="ln" x1="260.2" y1="42.9" x2="222.5" y2="69.1"/>
<line class="ln" x1="279.8" y1="42.9" x2="317.5" y2="69.1"/>
<circle cx="212.7" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="212.7" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="270" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="270" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="327.3" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="327.3" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<line class="dash" x1="180" y1="24" x2="180" y2="124"/>
</svg>
<figcaption>情況 3（一直線的鏡像：都往右）：叔叔是 NIL，旋轉一次就修好</figcaption>
</figure>

**插入 15**：15 < 20 往左，15 > 10 往右，接在 10 的右邊。父親 10 紅、叔叔 30 也紅，是**情況 1**：10、30 改黑，20 改紅。20 是根，最後塗回黑色。

<figure class="fig">
<svg viewBox="0 0 360 136" role="img" aria-label="插入 15：15 接在 10 的右邊，10、15 都是紅色，叔叔 30 也是紅色。10、30 改黑、20 改紅；20 是根，最後塗回黑色。">
<text x="90" y="11" text-anchor="middle" dominant-baseline="central" class="sm">插入 15：叔叔 30 是紅色</text>
<line class="ln" x1="100.6" y1="41.1" x2="36.4" y2="70.9"/>
<line class="ln" x1="34.3" y1="84.2" x2="59.7" y2="107.8"/>
<line class="ln" x1="120.3" y1="44.2" x2="145.7" y2="67.8"/>
<circle cx="25.5" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="25.5" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="68.5" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="68.5" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="111.5" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="111.5" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="154.5" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="154.5" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<circle class="da" cx="68.5" cy="116" r="16"/>
<text x="270" y="11" text-anchor="middle" dominant-baseline="central" class="sm">10、30 改黑；根塗黑</text>
<line class="ln" x1="280.6" y1="41.1" x2="216.4" y2="70.9"/>
<line class="ln" x1="214.3" y1="84.2" x2="239.7" y2="107.8"/>
<line class="ln" x1="300.3" y1="44.2" x2="325.7" y2="67.8"/>
<circle cx="205.5" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="205.5" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="248.5" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="248.5" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="291.5" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="291.5" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="334.5" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="334.5" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<line class="dash" x1="180" y1="24" x2="180" y2="124"/>
</svg>
<figcaption>情況 1：只改顏色。20 被改紅以後它是根，最後一步把根塗黑，整棵樹的黑高加 1</figcaption>
</figure>

**插入 13**：13 < 20、13 > 10、13 < 15，接在 15 的左邊。父親 15 紅，叔叔（10 的左邊）是 NIL。15 是右孩子、13 是左孩子，拐彎，是**情況 2**：在 15 右旋，變成 10 → 13 → 15 一直往右；接著是**情況 3**：在 10 左旋，13 上來改黑，10 改紅。

<figure class="fig">
<svg viewBox="0 0 360 176" role="img" aria-label="插入 13：13 是 15 的左孩子，15 是 10 的右孩子，叔叔是 NIL。先在 15 右旋，變成 10、13、15 往右下一直線；再在 10 左旋、換色，13 黑色，10、15 紅色。">
<text x="60" y="11" text-anchor="middle" dominant-baseline="central" class="sm">插入 13：拐彎</text>
<line class="ln" x1="72.1" y1="42.1" x2="25.5" y2="69.9"/>
<line class="ln" x1="54.1" y1="126.5" x2="43.5" y2="145.5"/>
<line class="ln" x1="24.2" y1="84" x2="51" y2="108"/>
<line class="ln" x1="88.3" y1="46.5" x2="98.9" y2="65.5"/>
<circle cx="15.2" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="15.2" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="37.6" cy="156" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="37.6" y="156" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">13</text>
<circle cx="60" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="60" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="82.4" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="82.4" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="104.8" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="104.8" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<circle class="da" cx="37.6" cy="156" r="16"/>
<text x="180" y="11" text-anchor="middle" dominant-baseline="central" class="sm">在 15 右旋</text>
<line class="ln" x1="192.1" y1="42.1" x2="145.5" y2="69.9"/>
<line class="ln" x1="141.1" y1="86.5" x2="151.7" y2="105.5"/>
<line class="ln" x1="163.5" y1="126.5" x2="174.1" y2="145.5"/>
<line class="ln" x1="208.3" y1="46.5" x2="218.9" y2="65.5"/>
<circle cx="135.2" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="135.2" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="157.6" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="157.6" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">13</text>
<circle cx="180" cy="156" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="180" y="156" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="202.4" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="202.4" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="224.8" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="224.8" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<line class="dash" x1="120" y1="24" x2="120" y2="164"/>
<text x="300" y="11" text-anchor="middle" dominant-baseline="central" class="sm">在 10 左旋＋換色</text>
<line class="ln" x1="271.7" y1="86.5" x2="261.1" y2="105.5"/>
<line class="ln" x1="313.4" y1="44" x2="286.6" y2="68"/>
<line class="ln" x1="283.5" y1="86.5" x2="294.1" y2="105.5"/>
<line class="ln" x1="328.3" y1="46.5" x2="338.9" y2="65.5"/>
<circle cx="255.2" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="255.2" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="277.6" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="277.6" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">13</text>
<circle cx="300" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="300" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="322.4" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="322.4" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="344.8" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="344.8" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<line class="dash" x1="240" y1="24" x2="240" y2="164"/>
</svg>
<figcaption>情況 2 → 情況 3（都是左右相反的鏡像）：拐彎先轉成一直線，再轉一次、換色</figcaption>
</figure>

**插入 5**：接在 10 的左邊。父親 10 紅、叔叔 15 也紅，是**情況 1**：10、15 改黑，13 改紅。13 的父親 20 是黑色，結束。

<figure class="fig">
<svg viewBox="0 0 360 176" role="img" aria-label="插入 5：5 接在 10 的左邊，叔叔 15 是紅色。10、15 改黑，13 改紅；13 的父親 20 是黑色，結束。">
<text x="90" y="11" text-anchor="middle" dominant-baseline="central" class="sm">插入 5：叔叔 15 是紅色</text>
<line class="ln" x1="40" y1="125.8" x2="25.3" y2="146.2"/>
<line class="ln" x1="68.7" y1="85.8" x2="54" y2="106.2"/>
<line class="ln" x1="123.2" y1="42.9" x2="85.5" y2="69.1"/>
<line class="ln" x1="82.7" y1="85.8" x2="97.3" y2="106.2"/>
<line class="ln" x1="140" y1="45.8" x2="154.7" y2="66.2"/>
<circle cx="18.3" cy="156" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="18.3" y="156" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">5</text>
<circle cx="47" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="47" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="75.7" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="75.7" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">13</text>
<circle cx="104.3" cy="116" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="104.3" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="133" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="133" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="161.7" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="161.7" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<circle class="da" cx="18.3" cy="156" r="16"/>
<text x="270" y="11" text-anchor="middle" dominant-baseline="central" class="sm">10、15 改黑，13 改紅</text>
<line class="ln" x1="220" y1="125.8" x2="205.3" y2="146.2"/>
<line class="ln" x1="248.7" y1="85.8" x2="234" y2="106.2"/>
<line class="ln" x1="303.2" y1="42.9" x2="265.5" y2="69.1"/>
<line class="ln" x1="262.7" y1="85.8" x2="277.3" y2="106.2"/>
<line class="ln" x1="320" y1="45.8" x2="334.7" y2="66.2"/>
<circle cx="198.3" cy="156" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="198.3" y="156" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">5</text>
<circle cx="227" cy="116" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="227" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">10</text>
<circle cx="255.7" cy="76" r="12" style="fill:#d64545;stroke:#d64545;stroke-width:2"/>
<text x="255.7" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">13</text>
<circle cx="284.3" cy="116" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="284.3" y="116" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">15</text>
<circle cx="313" cy="36" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="313" y="36" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">20</text>
<circle cx="341.7" cy="76" r="12" style="fill:#2b2d31;stroke:var(--ink);stroke-width:2"/>
<text x="341.7" y="76" text-anchor="middle" dominant-baseline="central" style="fill:#fff" class="k">30</text>
<line class="dash" x1="180" y1="24" x2="180" y2="164"/>
</svg>
<figcaption>情況 1：13 變紅以後，它的父親 20 是黑色，沒有紅紅相連，結束</figcaption>
</figure>

每一步做完，從根往下每條路都經過一樣多的黑色節點，也沒有紅紅相連。

#### 刪除：了解流程就好

考古題沒有考過紅黑樹刪除的細節，知道想法就好：

1. 照 BST 刪除（有兩個孩子時，用後繼頂替）。
2. 真正被拿掉的節點如果是**紅色**，黑色數沒變，結束。
3. 如果是**黑色**，經過那裡的路少了一個黑色。把「少掉的黑色」先記在頂替上來的節點 $x$ 上（叫 double black），再看 $x$ 的兄弟 $w$：

| 情況 | 兄弟 $w$ | 做法 |
|---|---|---|
| 1 | 紅色 | 在父親旋轉、換色，變成 $w$ 是黑色的情況 |
| 2 | 黑色，兩個孩子都黑 | $w$ 改紅，多的黑色往上推給父親，繼續往上修 |
| 3 | 黑色，近的孩子紅、遠的黑 | 在 $w$ 旋轉、換色，變成情況 4 |
| 4 | 黑色，遠的孩子紅 | 在父親旋轉、換色，多的黑色消掉，結束 |

刪除最多旋轉 3 次，時間也是 $O(\lg n)$。

<div id="ex-107-q7"></div>

!!! example "107 Q7(1)～(5)（各 1%）"
    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (1) The average-case time complexity of selection sort is $O(n\lg n)$. (1%)

    (2) LIFO and FIFO policies can be implemented by queues and stacks, respectively. (1%)

    (3) A hash has no inverse functions. (1%)

    (4) A red-black tree with $k$ internal nodes has height no more than $2\lg(k-1)$. (1%)

    (5) A tree contains no cycles. (1%)

    <div class="dim" markdown="1">

    (6) Threads in the same process can directly share memory and common variables. (1%)

    (7) In any case, a user process is prohibited to use kernel data structures. (1%)

    (8) A hard real-time OS can be implemented by preemptive, priority-based scheduling. (1%)

    (9) The wait-die scheme is a preemptive-based solution for deadlock prevention. (1%)

    (10) Write-through policy is more reliable than write-back policy for caches. (1%)

    </div>

    </div>

    **這題在問什麼**　10 小題是非，每題 1 分，對的標 O、錯的標 X，各小題互不相關。(1)～(5) 是資料結構：(1) selection sort 的平均時間複雜度是 $O(n\lg n)$ (2) LIFO（後進先出）和 FIFO（先進先出）可以分別（respectively）用 queue 和 stack 實作 (3) 雜湊函數沒有反函數（inverse function） (4) 有 $k$ 個內部節點的紅黑樹，高度不超過 $2\lg(k-1)$ (5) 樹沒有環（cycle）。(6)～(10) 是作業系統，在 OS 筆記：[(6)](os.html#ex-107-q7-6)、[(7)](os.html#ex-107-q7-7)、[(8)](os.html#ex-107-q7-8)、[(9)](os.html#ex-104-q8-2)、[(10)](os.html#ex-107-q7-10)。

    **怎麼解**　是非題要看清楚每個字：數字（$k+1$ 還是 $k-1$）、順序（respectively 是「照順序一一對應」）最常出陷阱。拿不準時找一個反例。

    **詳解**

    - **(1) X**：selection sort 不管資料長怎樣，每一輪都要把剩下的全部看一遍找最小值，比較次數固定是 $\frac{n(n-1)}2$，平均（也是最好、最壞）都是 $O(n^2)$。
    - **(2) X**：順序反了。LIFO（last in, first out）用 **stack**，FIFO（first in, first out）用 **queue**。
    - **(3) O**：雜湊函數把很多不同的 key 對到同一個值（多對一），所以沒有反函數；用在密碼學時還要求單向（one-way），從雜湊值推不回原本的資料（[4.2](#u4-theory)）。
    - **(4) X**：正確的上界是 $2\lg(k+1)$（[105 Q7(2)](#ex-105-q7-2)）。$2\lg(k-1)$ 太小：$k=1$ 時 $\lg0$ 沒有定義；$k=2$ 時是 $2\lg1=0$，但兩個節點的紅黑樹高度是 1。
    - **(5) O**：樹的定義就是**連通、沒有環**的圖（[離散 10.0](discrete.html#u10-0)）。

<div class="vq" data-qid="v-107-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q7.** 同樣是五句是非，換成另外五句排序、stack／queue、雜湊、紅黑樹和樹的敘述。

<div class="en-q" markdown="1">

Please mark ‘O’ or ‘X’ to answer each question.

(1) The average-case time complexity of heap sort is $O(n\lg n)$.

(2) A stack can be implemented by using two queues.

(3) A good hash function never maps two different keys to the same bucket.

(4) In a red-black tree, a red node may have a red child.

(5) A connected undirected graph with $n$ vertices and $n-1$ edges contains no cycles.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一句都找出關鍵的名詞，對照定義或舉一個例子。

    **詳解**

    - **(1) O**：heap sort 不管資料長怎樣，建 heap $O(n)$，之後 $n$ 次取出最大值各 $O(\lg n)$，最好、平均、最壞都是 $O(n\lg n)$。
    - **(2) O**：push 時放進 queue 1；pop 時把 queue 1 前面的 $n-1$ 個搬到 queue 2，剩下的最後一個就是最後放進去的，拿出來，再把兩個 queue 的角色交換。pop 要 $O(n)$，但做得到。
    - **(3) X**：可能的 key 比格子多得多（鴿籠原理），碰撞一定會發生。好的雜湊函數只是讓 key 平均分散、碰撞少。
    - **(4) X**：紅黑樹的性質規定紅色節點的兩個孩子都是黑色。
    - **(5) O**：如果有環，拿掉環上的一條邊，圖還是連通，但只剩 $n-2$ 條邊；$n$ 個點的連通圖至少要 $n-1$ 條邊，矛盾。所以沒有環，它是一棵樹。我用程式把 2 到 5 個點的所有這種圖都檢查過。

    **答案**：(1) O；(2) O；(3) X；(4) X；(5) O。

</div>

### 7.2 B-tree 與它的變形 {#u7-2}

#### 為什麼需要 B-tree：讀磁碟很慢

資料多到放不進記憶體時，樹要放在磁碟上。讀磁碟有兩個特點（[OS 5.0](os.html#u5-0)）：

- **一次讀一整塊**（block，例如 4 KB）：讀 1 個 key 和讀 1000 個 key 花的時間差不多。
- **每讀一次都很慢**：要等讀寫頭移過去，比讀記憶體慢上萬倍。

所以要省的不是「比較幾次」，而是「**讀幾次磁碟**」，也就是樹有幾層。B-tree 的做法是**一個節點 ＝ 一個磁碟區塊，裡面塞很多個 key**。每個節點有很多個孩子，樹就很矮。

#### 一個節點長什麼樣子

<figure class="fig">
<svg viewBox="0 0 360 138" role="img" aria-label="一個 B-tree 節點放了 4 個 key：G、M、P、X，由小到大。key 之間和兩端共有 5 個孩子指標，第 1 個孩子放比 G 小的，第 2 個放 G 和 M 之間的，依此類推，最後一個放比 X 大的。">
<rect class="box" x="120" y="14" width="30" height="28"/>
<text x="135" y="28" text-anchor="middle" dominant-baseline="central" class="k">G</text>
<rect class="box" x="150" y="14" width="30" height="28"/>
<text x="165" y="28" text-anchor="middle" dominant-baseline="central" class="k">M</text>
<rect class="box" x="180" y="14" width="30" height="28"/>
<text x="195" y="28" text-anchor="middle" dominant-baseline="central" class="k">P</text>
<rect class="box" x="210" y="14" width="30" height="28"/>
<text x="225" y="28" text-anchor="middle" dominant-baseline="central" class="k">X</text>
<circle class="dot" cx="120" cy="42" r="3"/>
<line class="ln" x1="120" y1="44" x2="48" y2="84"/>
<rect class="fb" x="19" y="84" width="58" height="30" rx="6"/>
<text x="48" y="99" text-anchor="middle" dominant-baseline="central" class="sm">&lt; G</text>
<circle class="dot" cx="150" cy="42" r="3"/>
<line class="ln" x1="150" y1="44" x2="114" y2="84"/>
<rect class="fb" x="85" y="84" width="58" height="30" rx="6"/>
<text x="114" y="99" text-anchor="middle" dominant-baseline="central" class="sm">G～M</text>
<circle class="dot" cx="180" cy="42" r="3"/>
<line class="ln" x1="180" y1="44" x2="180" y2="84"/>
<rect class="fb" x="151" y="84" width="58" height="30" rx="6"/>
<text x="180" y="99" text-anchor="middle" dominant-baseline="central" class="sm">M～P</text>
<circle class="dot" cx="210" cy="42" r="3"/>
<line class="ln" x1="210" y1="44" x2="246" y2="84"/>
<rect class="fb" x="217" y="84" width="58" height="30" rx="6"/>
<text x="246" y="99" text-anchor="middle" dominant-baseline="central" class="sm">P～X</text>
<circle class="dot" cx="240" cy="42" r="3"/>
<line class="ln" x1="240" y1="44" x2="312" y2="84"/>
<rect class="fb" x="283" y="84" width="58" height="30" rx="6"/>
<text x="312" y="99" text-anchor="middle" dominant-baseline="central" class="sm">&gt; X</text>
<text x="180" y="128" text-anchor="middle" dominant-baseline="central" class="sm">4 個 key → 5 個孩子</text>
</svg>
<figcaption>B-tree 的節點像一把「多段的尺」：n 個 key 把數線切成 n + 1 段，每段接一個孩子。二元搜尋樹就是每個節點只有 1 個 key、2 個孩子的特例</figcaption>
</figure>

- 節點裡的 key **由小到大**排好：$k_1\lt k_2\lt\cdots\lt k_m$。
- $m$ 個 key 有 ${m+1}$ 個孩子，第 $i$ 個孩子裡的 key 都夾在 $k_{i-1}$ 和 $k_i$ 之間。
- **搜尋**：在節點裡找 key，找到就結束；沒找到就看它夾在哪兩個 key 之間，往那個孩子走。走到葉子還沒找到，就是不存在。例如在下面 101 Q9 的樹找 R：根 [G M P X] 裡沒有，R 夾在 P 和 X 之間，往第 4 個孩子 [R S T U V] 走，找到。

#### 定義（minimum degree $t\ge2$）

CLRS 用 **minimum degree（最小分支度）$t$** 規定每個節點的大小：

- 每個節點最多 ${2t-1}$ 個 key（最多 $2t$ 個孩子）。
- 根以外的節點至少 ${t-1}$ 個 key（內部節點至少 $t$ 個孩子）；根至少 1 個 key。
- 節點裡的 key 由小到大排好，孩子夾在 key 之間（左邊的都比較小、右邊的都比較大）。
- **所有葉子在同一層**。

| $t$ | 每個節點的 key 數 | 內部節點的孩子數 | 例子 |
|---|---|---|---|
| 2 | 1～3 | 2～4 | 2-3-4 樹 |
| 3 | 2～5 | 3～6 | 101 Q9 的樹 |
| $t$ | ${t-1}$～${2t-1}$ | $t$～$2t$ | |

**為什麼上限是 ${2t-1}$、下限是 ${t-1}$**：一個滿的節點（${2t-1}$ 個 key）切開時，中間 1 個上去，左右各剩 ${t-1}$ 個，**剛好都合法**。下限讓每個節點至少半滿，樹才不會太高（高度的證明在下面的 107 Q6(1)）。

#### 插入：一律放在葉子，滿了就切開

B-tree 不能像 BST 那樣在下面長出新的一層（所有葉子要在同一層），所以新的 key **一律放進葉子**。葉子滿了就**切開**（split）：

- 滿的節點有 ${2t-1}$ 個 key，把**中間那個**搬到父親，剩下的左右各 ${t-1}$ 個，變成兩個節點。
- 父親多了一個 key，也可能變滿。CLRS 的做法是**往下走的時候，遇到滿的節點就先切開**，這樣中間的 key 搬上去時，父親一定有空位，不用再往回調整。
- **根滿了**：切開以後，中間的 key 變成新的根，**樹長高一層**。這是 B-tree 唯一變高的方式，所以葉子永遠在同一層。

看一個 ${t=2}$（每個節點最多 3 個 key）的例子，依序插入 10、20、…、90：

<figure class="fig">
<svg viewBox="0 0 360 292" role="img" aria-label="t = 2 的 B-tree，依序插入 10 到 60。插入 10、20、30 以後根是 10 20 30，滿了。插入 40：根滿了先切開，20 上去變成新的根，左右是 10 和 30，40 放進 30 那個節點。再插入 50、60：往右走時 30 40 50 滿了，先切開，40 上去，根變成 20 40，60 放進 50 那個節點。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">① 插入 10、20、30：根滿了（2t − 1 ＝ 3 個）</text>
<rect class="box" x="144" y="24" width="24" height="22"/>
<text x="156" y="35" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<rect class="box" x="168" y="24" width="24" height="22"/>
<text x="180" y="35" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="box" x="192" y="24" width="24" height="22"/>
<text x="204" y="35" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="dash" x1="10" y1="62" x2="350" y2="62"/>
<text x="8" y="76" text-anchor="start" dominant-baseline="central" class="sm">② 插入 40：根滿了 → 先切開，20 上去，樹長高一層</text>
<rect class="fa" x="168" y="88" width="24" height="22"/>
<text x="180" y="99" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<line class="ln" x1="168" y1="110" x2="152" y2="134"/>
<rect class="box" x="140" y="134" width="24" height="22"/>
<text x="152" y="145" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="192" y1="110" x2="196" y2="134"/>
<rect class="box" x="172" y="134" width="24" height="22"/>
<text x="184" y="145" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<rect class="fc" x="196" y="134" width="24" height="22"/>
<text x="208" y="145" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="dash" x1="10" y1="172" x2="350" y2="172"/>
<text x="8" y="186" text-anchor="start" dominant-baseline="central" class="sm">③ 插入 50、60：30 40 50 滿了 → 先切開，40 上去</text>
<rect class="box" x="156" y="198" width="24" height="22"/>
<text x="168" y="209" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="fa" x="180" y="198" width="24" height="22"/>
<text x="192" y="209" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="156" y1="220" x2="136" y2="244"/>
<rect class="box" x="124" y="244" width="24" height="22"/>
<text x="136" y="255" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="180" y1="220" x2="168" y2="244"/>
<rect class="box" x="156" y="244" width="24" height="22"/>
<text x="168" y="255" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="204" y1="220" x2="212" y2="244"/>
<rect class="box" x="188" y="244" width="24" height="22"/>
<text x="200" y="255" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<rect class="fc" x="212" y="244" width="24" height="22"/>
<text x="224" y="255" text-anchor="middle" dominant-baseline="central" class="k">60</text>
</svg>
<figcaption>紅色是被擠上去的中間 key，綠色是剛插入的 key。新的 key 一律放在葉子</figcaption>
</figure>

<figure class="fig">
<svg viewBox="0 0 360 236" role="img" aria-label="接著插入 70、80：往右走時 50 60 70 滿了，先切開，60 上去，根變成 20 40 60，80 放進 70 那個節點。再插入 90：根 20 40 60 滿了，先切開，40 變成新的根，左邊 20、右邊 60，90 放進 70 80 那個節點。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">④ 插入 70、80：50 60 70 滿了 → 先切開，60 上去</text>
<rect class="box" x="144" y="24" width="24" height="22"/>
<text x="156" y="35" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="box" x="168" y="24" width="24" height="22"/>
<text x="180" y="35" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<rect class="fa" x="192" y="24" width="24" height="22"/>
<text x="204" y="35" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<line class="ln" x1="144" y1="46" x2="120" y2="70"/>
<rect class="box" x="108" y="70" width="24" height="22"/>
<text x="120" y="81" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="168" y1="46" x2="152" y2="70"/>
<rect class="box" x="140" y="70" width="24" height="22"/>
<text x="152" y="81" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="192" y1="46" x2="184" y2="70"/>
<rect class="box" x="172" y="70" width="24" height="22"/>
<text x="184" y="81" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<line class="ln" x1="216" y1="46" x2="228" y2="70"/>
<rect class="box" x="204" y="70" width="24" height="22"/>
<text x="216" y="81" text-anchor="middle" dominant-baseline="central" class="k">70</text>
<rect class="fc" x="228" y="70" width="24" height="22"/>
<text x="240" y="81" text-anchor="middle" dominant-baseline="central" class="k">80</text>
<line class="dash" x1="10" y1="108" x2="350" y2="108"/>
<text x="8" y="122" text-anchor="start" dominant-baseline="central" class="sm">⑤ 插入 90：根滿了 → 先切開，40 變成新的根</text>
<rect class="fa" x="168" y="134" width="24" height="22"/>
<text x="180" y="145" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="168" y1="156" x2="124" y2="180"/>
<rect class="box" x="112" y="180" width="24" height="22"/>
<text x="124" y="191" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<line class="ln" x1="112" y1="202" x2="108" y2="226"/>
<rect class="box" x="96" y="226" width="24" height="22"/>
<text x="108" y="237" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="136" y1="202" x2="140" y2="226"/>
<rect class="box" x="128" y="226" width="24" height="22"/>
<text x="140" y="237" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="192" y1="156" x2="212" y2="180"/>
<rect class="box" x="200" y="180" width="24" height="22"/>
<text x="212" y="191" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<line class="ln" x1="200" y1="202" x2="172" y2="226"/>
<rect class="box" x="160" y="226" width="24" height="22"/>
<text x="172" y="237" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<line class="ln" x1="224" y1="202" x2="228" y2="226"/>
<rect class="box" x="192" y="226" width="24" height="22"/>
<text x="204" y="237" text-anchor="middle" dominant-baseline="central" class="k">70</text>
<rect class="box" x="216" y="226" width="24" height="22"/>
<text x="228" y="237" text-anchor="middle" dominant-baseline="central" class="k">80</text>
<rect class="fc" x="240" y="226" width="24" height="22"/>
<text x="252" y="237" text-anchor="middle" dominant-baseline="central" class="k">90</text>
</svg>
<figcaption>B-tree 是從根往上長高的：只有根被切開時，樹才多一層，所以所有葉子永遠在同一層</figcaption>
</figure>

② 和 ⑤ 插入時根是滿的，**還沒往下走就先切開根**，樹長高一層；③、④ 是往下走時遇到滿的葉子，先切開再放。

下面是 101 Q9(c) 裡的一次切開（${t=3}$，滿 ＝ 5 個 key）：

<figure class="fig">
<svg viewBox="0 0 360 236" role="img" aria-label="t＝3 的 B-tree，往下走時遇到滿的節點 R S T U V 先切開：中間的 T 搬到父親，父親從 G M P X 變成 G M P T X，原本的節點切成 R S 和 U V 兩個，各剩 2 個 key。">
<text x="8" y="14" text-anchor="start" dominant-baseline="central" class="sm">切之前</text>
<rect class="box" x="132" y="22" width="24" height="26"/>
<text x="144" y="35" text-anchor="middle" dominant-baseline="central" class="sm mono">G</text>
<rect class="box" x="156" y="22" width="24" height="26"/>
<text x="168" y="35" text-anchor="middle" dominant-baseline="central" class="sm mono">M</text>
<rect class="box" x="180" y="22" width="24" height="26"/>
<text x="192" y="35" text-anchor="middle" dominant-baseline="central" class="sm mono">P</text>
<rect class="box" x="204" y="22" width="24" height="26"/>
<text x="216" y="35" text-anchor="middle" dominant-baseline="central" class="sm mono">X</text>
<rect class="box" x="186" y="82" width="24" height="26"/>
<text x="198" y="95" text-anchor="middle" dominant-baseline="central" class="sm mono">R</text>
<rect class="box" x="210" y="82" width="24" height="26"/>
<text x="222" y="95" text-anchor="middle" dominant-baseline="central" class="sm mono">S</text>
<rect class="fa" x="234" y="82" width="24" height="26"/>
<text x="246" y="95" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<rect class="box" x="258" y="82" width="24" height="26"/>
<text x="270" y="95" text-anchor="middle" dominant-baseline="central" class="sm mono">U</text>
<rect class="box" x="282" y="82" width="24" height="26"/>
<text x="294" y="95" text-anchor="middle" dominant-baseline="central" class="sm mono">V</text>
<line class="ln" x1="204" y1="48" x2="246" y2="82"/>
<text x="170" y="136" text-anchor="middle" dominant-baseline="central" class="sm ta">滿了（2t−1 ＝ 5 個）：中間的 T 往上</text>
<text x="8" y="160" text-anchor="start" dominant-baseline="central" class="sm">切之後</text>
<rect class="box" x="120" y="166" width="24" height="26"/>
<text x="132" y="179" text-anchor="middle" dominant-baseline="central" class="sm mono">G</text>
<rect class="box" x="144" y="166" width="24" height="26"/>
<text x="156" y="179" text-anchor="middle" dominant-baseline="central" class="sm mono">M</text>
<rect class="box" x="168" y="166" width="24" height="26"/>
<text x="180" y="179" text-anchor="middle" dominant-baseline="central" class="sm mono">P</text>
<rect class="fa" x="192" y="166" width="24" height="26"/>
<text x="204" y="179" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<rect class="box" x="216" y="166" width="24" height="26"/>
<text x="228" y="179" text-anchor="middle" dominant-baseline="central" class="sm mono">X</text>
<rect class="box" x="130" y="214" width="24" height="26"/>
<text x="142" y="227" text-anchor="middle" dominant-baseline="central" class="sm mono">R</text>
<rect class="box" x="154" y="214" width="24" height="26"/>
<text x="166" y="227" text-anchor="middle" dominant-baseline="central" class="sm mono">S</text>
<rect class="box" x="214" y="214" width="24" height="26"/>
<text x="226" y="227" text-anchor="middle" dominant-baseline="central" class="sm mono">U</text>
<rect class="box" x="238" y="214" width="24" height="26"/>
<text x="250" y="227" text-anchor="middle" dominant-baseline="central" class="sm mono">V</text>
<line class="ln" x1="192" y1="192" x2="154" y2="214"/>
<line class="ln" x1="216" y1="192" x2="238" y2="214"/>
</svg>
<figcaption>101 Q9(c) 插入 Q 時的那一次切開：父親一定還有空位，因為走下來的路上，滿的節點都已經先切過了</figcaption>
</figure>

<div id="ex-101-q9"></div>

!!! example "101 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. Consider a B-tree as follows, where the minimum degree $t$ for this B-tree is three.

    (a) (2%) How many keys can be held in each node? Please give your calculation.

    (b) (2%) Please draw the new tree by inserting B.

    (c) (2%) Please draw the new tree by inserting Q in the tree formed by question (b).

    (d) (2%) Please draw the new tree by inserting L in the tree formed by question (c).

    (e) (2%) Please draw the new tree by inserting F in the tree formed by question (d).

    <figure class="fig">
    <svg viewBox="0 0 360 94" role="img" aria-label="101 Q9 的 B-tree：根是 G M P X，五個孩子依序是 A C D E、J K、N O、R S T U V、Y Z。">
    <rect class="box" x="144" y="6" width="18" height="24"/>
    <text x="153" y="18" text-anchor="middle" dominant-baseline="central" class="k">G</text>
    <rect class="box" x="162" y="6" width="18" height="24"/>
    <text x="171" y="18" text-anchor="middle" dominant-baseline="central" class="k">M</text>
    <rect class="box" x="180" y="6" width="18" height="24"/>
    <text x="189" y="18" text-anchor="middle" dominant-baseline="central" class="k">P</text>
    <rect class="box" x="198" y="6" width="18" height="24"/>
    <text x="207" y="18" text-anchor="middle" dominant-baseline="central" class="k">X</text>
    <line class="ln" x1="144" y1="30" x2="61" y2="64"/>
    <rect class="box" x="25" y="64" width="18" height="24"/>
    <text x="34" y="76" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <rect class="box" x="43" y="64" width="18" height="24"/>
    <text x="52" y="76" text-anchor="middle" dominant-baseline="central" class="k">C</text>
    <rect class="box" x="61" y="64" width="18" height="24"/>
    <text x="70" y="76" text-anchor="middle" dominant-baseline="central" class="k">D</text>
    <rect class="box" x="79" y="64" width="18" height="24"/>
    <text x="88" y="76" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <line class="ln" x1="162" y1="30" x2="125" y2="64"/>
    <rect class="box" x="107" y="64" width="18" height="24"/>
    <text x="116" y="76" text-anchor="middle" dominant-baseline="central" class="k">J</text>
    <rect class="box" x="125" y="64" width="18" height="24"/>
    <text x="134" y="76" text-anchor="middle" dominant-baseline="central" class="k">K</text>
    <line class="ln" x1="180" y1="30" x2="171" y2="64"/>
    <rect class="box" x="153" y="64" width="18" height="24"/>
    <text x="162" y="76" text-anchor="middle" dominant-baseline="central" class="k">N</text>
    <rect class="box" x="171" y="64" width="18" height="24"/>
    <text x="180" y="76" text-anchor="middle" dominant-baseline="central" class="k">O</text>
    <line class="ln" x1="198" y1="30" x2="244" y2="64"/>
    <rect class="box" x="199" y="64" width="18" height="24"/>
    <text x="208" y="76" text-anchor="middle" dominant-baseline="central" class="k">R</text>
    <rect class="box" x="217" y="64" width="18" height="24"/>
    <text x="226" y="76" text-anchor="middle" dominant-baseline="central" class="k">S</text>
    <rect class="box" x="235" y="64" width="18" height="24"/>
    <text x="244" y="76" text-anchor="middle" dominant-baseline="central" class="k">T</text>
    <rect class="box" x="253" y="64" width="18" height="24"/>
    <text x="262" y="76" text-anchor="middle" dominant-baseline="central" class="k">U</text>
    <rect class="box" x="271" y="64" width="18" height="24"/>
    <text x="280" y="76" text-anchor="middle" dominant-baseline="central" class="k">V</text>
    <line class="ln" x1="216" y1="30" x2="317" y2="64"/>
    <rect class="box" x="299" y="64" width="18" height="24"/>
    <text x="308" y="76" text-anchor="middle" dominant-baseline="central" class="k">Y</text>
    <rect class="box" x="317" y="64" width="18" height="24"/>
    <text x="326" y="76" text-anchor="middle" dominant-baseline="central" class="k">Z</text>
    </svg>
    </figure>

    </div>

    **這題在問什麼**　圖上是一棵 minimum degree（最小分支度）$t=3$ 的 B-tree（這就是 CLRS 課本 B-tree 那一章的範例）。(a) 每個節點可以放幾個 key？寫出算法。(b)～(e) 依序插入 B、Q、L、F，每一步都在上一步的結果上做，各畫出新的樹。

    **怎麼解**　用上面 CLRS 的插入法：從根往下走，**路上遇到滿的節點（$2t-1=5$ 個 key）就先切開**，中間的 key 搬到父親，左右各剩 $t-1=2$ 個；走到葉子再把新的 key 放進去。根滿了切開時，樹長高一層。

    **詳解**

    **(a) 2～5 個**：根以外的節點至少 $t-1=2$ 個、最多 $2t-1=5$ 個 key；根至少 1 個、最多 5 個。

    **(b) 插入 B**：根 [G M P X] 沒滿，B < G 往最左邊走到 [A C D E]，只有 4 個沒滿，直接放進去 → [A B C D E]。

    <figure class="fig">
    <svg viewBox="0 0 360 94" role="img" aria-label="插入 B 之後：第一個孩子變成 A B C D E，其他不變。">
    <rect class="box" x="144" y="6" width="18" height="24"/>
    <text x="153" y="18" text-anchor="middle" dominant-baseline="central" class="k">G</text>
    <rect class="box" x="162" y="6" width="18" height="24"/>
    <text x="171" y="18" text-anchor="middle" dominant-baseline="central" class="k">M</text>
    <rect class="box" x="180" y="6" width="18" height="24"/>
    <text x="189" y="18" text-anchor="middle" dominant-baseline="central" class="k">P</text>
    <rect class="box" x="198" y="6" width="18" height="24"/>
    <text x="207" y="18" text-anchor="middle" dominant-baseline="central" class="k">X</text>
    <line class="ln" x1="144" y1="30" x2="61" y2="64"/>
    <rect class="box" x="16" y="64" width="18" height="24"/>
    <text x="25" y="76" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <rect class="fa" x="34" y="64" width="18" height="24"/>
    <text x="43" y="76" text-anchor="middle" dominant-baseline="central" class="k">B</text>
    <rect class="box" x="52" y="64" width="18" height="24"/>
    <text x="61" y="76" text-anchor="middle" dominant-baseline="central" class="k">C</text>
    <rect class="box" x="70" y="64" width="18" height="24"/>
    <text x="79" y="76" text-anchor="middle" dominant-baseline="central" class="k">D</text>
    <rect class="box" x="88" y="64" width="18" height="24"/>
    <text x="97" y="76" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <line class="ln" x1="162" y1="30" x2="134" y2="64"/>
    <rect class="box" x="116" y="64" width="18" height="24"/>
    <text x="125" y="76" text-anchor="middle" dominant-baseline="central" class="k">J</text>
    <rect class="box" x="134" y="64" width="18" height="24"/>
    <text x="143" y="76" text-anchor="middle" dominant-baseline="central" class="k">K</text>
    <line class="ln" x1="180" y1="30" x2="180" y2="64"/>
    <rect class="box" x="162" y="64" width="18" height="24"/>
    <text x="171" y="76" text-anchor="middle" dominant-baseline="central" class="k">N</text>
    <rect class="box" x="180" y="64" width="18" height="24"/>
    <text x="189" y="76" text-anchor="middle" dominant-baseline="central" class="k">O</text>
    <line class="ln" x1="198" y1="30" x2="253" y2="64"/>
    <rect class="box" x="208" y="64" width="18" height="24"/>
    <text x="217" y="76" text-anchor="middle" dominant-baseline="central" class="k">R</text>
    <rect class="box" x="226" y="64" width="18" height="24"/>
    <text x="235" y="76" text-anchor="middle" dominant-baseline="central" class="k">S</text>
    <rect class="box" x="244" y="64" width="18" height="24"/>
    <text x="253" y="76" text-anchor="middle" dominant-baseline="central" class="k">T</text>
    <rect class="box" x="262" y="64" width="18" height="24"/>
    <text x="271" y="76" text-anchor="middle" dominant-baseline="central" class="k">U</text>
    <rect class="box" x="280" y="64" width="18" height="24"/>
    <text x="289" y="76" text-anchor="middle" dominant-baseline="central" class="k">V</text>
    <line class="ln" x1="216" y1="30" x2="326" y2="64"/>
    <rect class="box" x="308" y="64" width="18" height="24"/>
    <text x="317" y="76" text-anchor="middle" dominant-baseline="central" class="k">Y</text>
    <rect class="box" x="326" y="64" width="18" height="24"/>
    <text x="335" y="76" text-anchor="middle" dominant-baseline="central" class="k">Z</text>
    </svg>
    <figcaption>(b) 插入 B</figcaption>
    </figure>

    **(c) 插入 Q**：根 [G M P X] 有 4 個，沒滿。Q 在 P 和 X 之間，要往 [R S T U V] 走，它有 5 個（滿了），先切開：中間的 **T 搬到根**，切成 [R S] 和 [U V]；Q 放進 [R S]。

    <figure class="fig">
    <svg viewBox="0 0 360 94" role="img" aria-label="插入 Q 之後：根變成 G M P T X，孩子依序是 A B C D E、J K、N O、Q R S、U V、Y Z。">
    <rect class="box" x="135" y="6" width="18" height="24"/>
    <text x="144" y="18" text-anchor="middle" dominant-baseline="central" class="k">G</text>
    <rect class="box" x="153" y="6" width="18" height="24"/>
    <text x="162" y="18" text-anchor="middle" dominant-baseline="central" class="k">M</text>
    <rect class="box" x="171" y="6" width="18" height="24"/>
    <text x="180" y="18" text-anchor="middle" dominant-baseline="central" class="k">P</text>
    <rect class="fa" x="189" y="6" width="18" height="24"/>
    <text x="198" y="18" text-anchor="middle" dominant-baseline="central" class="k">T</text>
    <rect class="box" x="207" y="6" width="18" height="24"/>
    <text x="216" y="18" text-anchor="middle" dominant-baseline="central" class="k">X</text>
    <line class="ln" x1="135" y1="30" x2="56" y2="64"/>
    <rect class="box" x="11" y="64" width="18" height="24"/>
    <text x="20" y="76" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <rect class="box" x="29" y="64" width="18" height="24"/>
    <text x="38" y="76" text-anchor="middle" dominant-baseline="central" class="k">B</text>
    <rect class="box" x="47" y="64" width="18" height="24"/>
    <text x="56" y="76" text-anchor="middle" dominant-baseline="central" class="k">C</text>
    <rect class="box" x="65" y="64" width="18" height="24"/>
    <text x="74" y="76" text-anchor="middle" dominant-baseline="central" class="k">D</text>
    <rect class="box" x="83" y="64" width="18" height="24"/>
    <text x="92" y="76" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <line class="ln" x1="153" y1="30" x2="129" y2="64"/>
    <rect class="box" x="111" y="64" width="18" height="24"/>
    <text x="120" y="76" text-anchor="middle" dominant-baseline="central" class="k">J</text>
    <rect class="box" x="129" y="64" width="18" height="24"/>
    <text x="138" y="76" text-anchor="middle" dominant-baseline="central" class="k">K</text>
    <line class="ln" x1="171" y1="30" x2="175" y2="64"/>
    <rect class="box" x="157" y="64" width="18" height="24"/>
    <text x="166" y="76" text-anchor="middle" dominant-baseline="central" class="k">N</text>
    <rect class="box" x="175" y="64" width="18" height="24"/>
    <text x="184" y="76" text-anchor="middle" dominant-baseline="central" class="k">O</text>
    <line class="ln" x1="189" y1="30" x2="230" y2="64"/>
    <rect class="fa" x="203" y="64" width="18" height="24"/>
    <text x="212" y="76" text-anchor="middle" dominant-baseline="central" class="k">Q</text>
    <rect class="box" x="221" y="64" width="18" height="24"/>
    <text x="230" y="76" text-anchor="middle" dominant-baseline="central" class="k">R</text>
    <rect class="box" x="239" y="64" width="18" height="24"/>
    <text x="248" y="76" text-anchor="middle" dominant-baseline="central" class="k">S</text>
    <line class="ln" x1="207" y1="30" x2="285" y2="64"/>
    <rect class="box" x="267" y="64" width="18" height="24"/>
    <text x="276" y="76" text-anchor="middle" dominant-baseline="central" class="k">U</text>
    <rect class="box" x="285" y="64" width="18" height="24"/>
    <text x="294" y="76" text-anchor="middle" dominant-baseline="central" class="k">V</text>
    <line class="ln" x1="225" y1="30" x2="331" y2="64"/>
    <rect class="box" x="313" y="64" width="18" height="24"/>
    <text x="322" y="76" text-anchor="middle" dominant-baseline="central" class="k">Y</text>
    <rect class="box" x="331" y="64" width="18" height="24"/>
    <text x="340" y="76" text-anchor="middle" dominant-baseline="central" class="k">Z</text>
    </svg>
    <figcaption>(c) 插入 Q：先把滿的 R S T U V 切開，T 上去</figcaption>
    </figure>

    **(d) 插入 L**：根 [G M P T X] 滿了，先切開：**P 變成新的根**，左邊 [G M]、右邊 [T X]，樹長高一層。L 在 G 和 M 之間，往 [J K] 走，放進去 → [J K L]。

    <figure class="fig">
    <svg viewBox="0 0 360 152" role="img" aria-label="插入 L 之後：根只剩 P；左孩子 G M（底下 A B C D E、J K L、N O），右孩子 T X（底下 Q R S、U V、Y Z）。">
    <rect class="fa" x="171" y="6" width="18" height="24"/>
    <text x="180" y="18" text-anchor="middle" dominant-baseline="central" class="k">P</text>
    <line class="ln" x1="171" y1="30" x2="102" y2="64"/>
    <rect class="box" x="84" y="64" width="18" height="24"/>
    <text x="93" y="76" text-anchor="middle" dominant-baseline="central" class="k">G</text>
    <rect class="box" x="102" y="64" width="18" height="24"/>
    <text x="111" y="76" text-anchor="middle" dominant-baseline="central" class="k">M</text>
    <line class="ln" x1="84" y1="88" x2="47" y2="122"/>
    <rect class="box" x="2" y="122" width="18" height="24"/>
    <text x="11" y="134" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <rect class="box" x="20" y="122" width="18" height="24"/>
    <text x="29" y="134" text-anchor="middle" dominant-baseline="central" class="k">B</text>
    <rect class="box" x="38" y="122" width="18" height="24"/>
    <text x="47" y="134" text-anchor="middle" dominant-baseline="central" class="k">C</text>
    <rect class="box" x="56" y="122" width="18" height="24"/>
    <text x="65" y="134" text-anchor="middle" dominant-baseline="central" class="k">D</text>
    <rect class="box" x="74" y="122" width="18" height="24"/>
    <text x="83" y="134" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <line class="ln" x1="102" y1="88" x2="129" y2="122"/>
    <rect class="box" x="102" y="122" width="18" height="24"/>
    <text x="111" y="134" text-anchor="middle" dominant-baseline="central" class="k">J</text>
    <rect class="box" x="120" y="122" width="18" height="24"/>
    <text x="129" y="134" text-anchor="middle" dominant-baseline="central" class="k">K</text>
    <rect class="fa" x="138" y="122" width="18" height="24"/>
    <text x="147" y="134" text-anchor="middle" dominant-baseline="central" class="k">L</text>
    <line class="ln" x1="120" y1="88" x2="184" y2="122"/>
    <rect class="box" x="166" y="122" width="18" height="24"/>
    <text x="175" y="134" text-anchor="middle" dominant-baseline="central" class="k">N</text>
    <rect class="box" x="184" y="122" width="18" height="24"/>
    <text x="193" y="134" text-anchor="middle" dominant-baseline="central" class="k">O</text>
    <line class="ln" x1="189" y1="30" x2="285" y2="64"/>
    <rect class="box" x="267" y="64" width="18" height="24"/>
    <text x="276" y="76" text-anchor="middle" dominant-baseline="central" class="k">T</text>
    <rect class="box" x="285" y="64" width="18" height="24"/>
    <text x="294" y="76" text-anchor="middle" dominant-baseline="central" class="k">X</text>
    <line class="ln" x1="267" y1="88" x2="239" y2="122"/>
    <rect class="box" x="212" y="122" width="18" height="24"/>
    <text x="221" y="134" text-anchor="middle" dominant-baseline="central" class="k">Q</text>
    <rect class="box" x="230" y="122" width="18" height="24"/>
    <text x="239" y="134" text-anchor="middle" dominant-baseline="central" class="k">R</text>
    <rect class="box" x="248" y="122" width="18" height="24"/>
    <text x="257" y="134" text-anchor="middle" dominant-baseline="central" class="k">S</text>
    <line class="ln" x1="285" y1="88" x2="294" y2="122"/>
    <rect class="box" x="276" y="122" width="18" height="24"/>
    <text x="285" y="134" text-anchor="middle" dominant-baseline="central" class="k">U</text>
    <rect class="box" x="294" y="122" width="18" height="24"/>
    <text x="303" y="134" text-anchor="middle" dominant-baseline="central" class="k">V</text>
    <line class="ln" x1="303" y1="88" x2="340" y2="122"/>
    <rect class="box" x="322" y="122" width="18" height="24"/>
    <text x="331" y="134" text-anchor="middle" dominant-baseline="central" class="k">Y</text>
    <rect class="box" x="340" y="122" width="18" height="24"/>
    <text x="349" y="134" text-anchor="middle" dominant-baseline="central" class="k">Z</text>
    </svg>
    <figcaption>(d) 插入 L：根滿了先切開，P 變成新的根</figcaption>
    </figure>

    **(e) 插入 F**：往左走到 [G M]（沒滿）；F 比 G 小，要去 [A B C D E]，它滿了，先切開：**C 搬到 [G M]** 變成 [C G M]，切成 [A B] 和 [D E]；F 比 C 大，放進 [D E] → [D E F]。

    <figure class="fig">
    <svg viewBox="0 0 360 152" role="img" aria-label="插入 F 之後：根 P；左孩子 C G M（底下 A B、D E F、J K L、N O），右孩子 T X（底下 Q R S、U V、Y Z）。">
    <rect class="box" x="171" y="6" width="18" height="24"/>
    <text x="180" y="18" text-anchor="middle" dominant-baseline="central" class="k">P</text>
    <line class="ln" x1="171" y1="30" x2="102" y2="64"/>
    <rect class="fa" x="75" y="64" width="18" height="24"/>
    <text x="84" y="76" text-anchor="middle" dominant-baseline="central" class="k">C</text>
    <rect class="box" x="93" y="64" width="18" height="24"/>
    <text x="102" y="76" text-anchor="middle" dominant-baseline="central" class="k">G</text>
    <rect class="box" x="111" y="64" width="18" height="24"/>
    <text x="120" y="76" text-anchor="middle" dominant-baseline="central" class="k">M</text>
    <line class="ln" x1="75" y1="88" x2="15" y2="122"/>
    <rect class="box" x="-3" y="122" width="18" height="24"/>
    <text x="6" y="134" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <rect class="box" x="15" y="122" width="18" height="24"/>
    <text x="24" y="134" text-anchor="middle" dominant-baseline="central" class="k">B</text>
    <line class="ln" x1="93" y1="88" x2="70" y2="122"/>
    <rect class="box" x="43" y="122" width="18" height="24"/>
    <text x="52" y="134" text-anchor="middle" dominant-baseline="central" class="k">D</text>
    <rect class="box" x="61" y="122" width="18" height="24"/>
    <text x="70" y="134" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <rect class="fa" x="79" y="122" width="18" height="24"/>
    <text x="88" y="134" text-anchor="middle" dominant-baseline="central" class="k">F</text>
    <line class="ln" x1="111" y1="88" x2="134" y2="122"/>
    <rect class="box" x="107" y="122" width="18" height="24"/>
    <text x="116" y="134" text-anchor="middle" dominant-baseline="central" class="k">J</text>
    <rect class="box" x="125" y="122" width="18" height="24"/>
    <text x="134" y="134" text-anchor="middle" dominant-baseline="central" class="k">K</text>
    <rect class="box" x="143" y="122" width="18" height="24"/>
    <text x="152" y="134" text-anchor="middle" dominant-baseline="central" class="k">L</text>
    <line class="ln" x1="129" y1="88" x2="189" y2="122"/>
    <rect class="box" x="171" y="122" width="18" height="24"/>
    <text x="180" y="134" text-anchor="middle" dominant-baseline="central" class="k">N</text>
    <rect class="box" x="189" y="122" width="18" height="24"/>
    <text x="198" y="134" text-anchor="middle" dominant-baseline="central" class="k">O</text>
    <line class="ln" x1="189" y1="30" x2="290" y2="64"/>
    <rect class="box" x="272" y="64" width="18" height="24"/>
    <text x="281" y="76" text-anchor="middle" dominant-baseline="central" class="k">T</text>
    <rect class="box" x="290" y="64" width="18" height="24"/>
    <text x="299" y="76" text-anchor="middle" dominant-baseline="central" class="k">X</text>
    <line class="ln" x1="272" y1="88" x2="244" y2="122"/>
    <rect class="box" x="217" y="122" width="18" height="24"/>
    <text x="226" y="134" text-anchor="middle" dominant-baseline="central" class="k">Q</text>
    <rect class="box" x="235" y="122" width="18" height="24"/>
    <text x="244" y="134" text-anchor="middle" dominant-baseline="central" class="k">R</text>
    <rect class="box" x="253" y="122" width="18" height="24"/>
    <text x="262" y="134" text-anchor="middle" dominant-baseline="central" class="k">S</text>
    <line class="ln" x1="290" y1="88" x2="299" y2="122"/>
    <rect class="box" x="281" y="122" width="18" height="24"/>
    <text x="290" y="134" text-anchor="middle" dominant-baseline="central" class="k">U</text>
    <rect class="box" x="299" y="122" width="18" height="24"/>
    <text x="308" y="134" text-anchor="middle" dominant-baseline="central" class="k">V</text>
    <line class="ln" x1="308" y1="88" x2="345" y2="122"/>
    <rect class="box" x="327" y="122" width="18" height="24"/>
    <text x="336" y="134" text-anchor="middle" dominant-baseline="central" class="k">Y</text>
    <rect class="box" x="345" y="122" width="18" height="24"/>
    <text x="354" y="134" text-anchor="middle" dominant-baseline="central" class="k">Z</text>
    </svg>
    <figcaption>(e) 插入 F：先把滿的 A B C D E 切開，C 上去</figcaption>
    </figure>

<div class="vq" data-qid="v-101-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q9.** 同樣是 minimum degree 3 的 B-tree 插入，換一棵樹和一串 key，會遇到根分裂。另外 [7.8 考古變化 7](#q-u7-exam-7) 也改自這題。

<div class="en-q" markdown="1">

Consider a B-tree with minimum degree $t=3$. Its root holds F K P, and its four children hold A B C D E, G H, L M N O and Q R S T U. Using the insertion algorithm that splits every full node on the way down (as in CLRS), insert X, Y, Z, W, V in this order. Draw the tree after X is inserted, after W is inserted, and after V is inserted.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　$t=3$ 時每個節點最多 $2t-1=5$ 個 key。往下走之前，如果要進去的孩子已經滿了（5 個），先把它分裂：中間第 3 個 key 往上搬到父親，左右各剩 2 個。根滿了的話，插入一開始就先分裂根，樹長高一層。

    **詳解**

    - **插入 X**：根 [F K P] 沒滿。X ＞ P，要去 [Q R S T U]，它滿了 → 分裂，中間的 S 搬到根：根 [F K P S]，孩子 [Q R]、[T U]。X ＞ S，放進 [T U] → [T U X]。
    - **插入 Y、Z**：都放進 [T U X]，變成 [T U X Y Z]（滿了）。
    - **插入 W**：根 [F K P S] 沒滿。W ＞ S，要去的 [T U X Y Z] 滿了 → 分裂，中間的 X 搬到根：根 [F K P S X]（滿了），孩子 [T U]、[Y Z]。W ＜ X，放進 [T U] → [T U W]。
    - **插入 V**：根 [F K P S X] 滿了 → 先分裂根，中間的 P 變成新的根，左邊 [F K]、右邊 [S X]。V ＞ P 往右，S ＜ V ＜ X，放進 [T U W] → [T U V W]。

    插入 X 之後：根 [F K P S]，孩子 [A B C D E]、[G H]、[L M N O]、[Q R]、[T U X]。

    插入 W 之後：根 [F K P S X]，孩子 [A B C D E]、[G H]、[L M N O]、[Q R]、[T U W]、[Y Z]。

    插入 V 之後：

    ```text
                  [P]
              /         \
         [F K]           [S X]
        /  |  \         /  |  \
    [ABCDE][GH][LMNO][QR][TUVW][YZ]
    ```

    我用程式照同樣的演算法插入，每一步的樹都一樣。

    **答案**：插入 X 後根是 [F K P S]；插入 W 後根是 [F K P S X]；插入 V 後根 [P] 分成 [F K]（A B C D E、G H、L M N O）和 [S X]（Q R、T U V W、Y Z）。

</div>

#### 高度上界

<div id="ex-107-q6-1"></div>

!!! example "107 Q6(1)（8%）"
    <div class="en-q" markdown="1">

    6\. **[Advanced Data Structures: 15%]**

    (1) Given an $n$-key B-tree with minimum degree $t$, what is the upper bound of tree height? Prove the correctness of your answer. (8%)

    <div class="dim" markdown="1">

    (2) What is a B\*-tree? (2%)

    (3) Given a binomial tree $B_k$, show that there are exactly $C(k, i)$ nodes at depth $i$, where $C(k, i)$ denotes a combination function. (5%)

    </div>

    </div>

    **這題在問什麼**　107 Q6 三小題進階資料結構，這裡是 (1)：有 $n$ 個 key、minimum degree $t$ 的 B-tree，高度最多是多少（upper bound）？證明你的答案。(2) B\*-tree 在 [下面](#ex-105-q7-3)，(3) 在 [7.3](#ex-107-q6-3)。

    **怎麼解**　要樹「最高」，每個節點就放**最少**的 key：根至少 1 個 key（2 個孩子），其他節點至少 $t-1$ 個 key（$t$ 個孩子）。數出高度 $h$ 時最少有幾個 key，再反過來解 $h$。高度是根到葉子的邊數，根在深度 0。

    **詳解**　**答案**：$h\le\log_t\frac{n+1}2$。

    **證明**：深度 1 至少 2 個節點（根的 2 個孩子），之後每個節點至少 $t$ 個孩子，所以深度 $i$（$i\ge1$）至少 $2t^{i-1}$ 個節點，每個至少 $t-1$ 個 key。加上根的 1 個：

    $$\begin{aligned}n&\ge1+(t-1)\sum_{i=1}^{h}2t^{i-1}\\&=1+2(t-1)\cdot\frac{t^h-1}{t-1}\\&=2t^h-1\end{aligned}$$

    所以 $t^h\le\frac{n+1}2$，兩邊取 $\log_t$：$h\le\log_t\frac{n+1}2$。∎

<div class="vq" data-qid="v-107-q6-1" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q6(1).** 同樣是 B-tree 的高度，除了上界，也求下界，再代 $t=3$、$n=1000$。另外 [7.8 考古變化 2](#q-u7-exam-2) 也改自這題。

<div class="en-q" markdown="1">

Consider an $n$-key B-tree with minimum degree $t$, whose height $h$ is the number of edges from the root to a leaf.

(a) Show that $n\le(2t)^{h+1}-1$, and derive a lower bound on $h$.

(b) For $t=3$ and $n=1000$, use this lower bound and the upper bound $h\le\log_t\frac{n+1}2$ from the original question to find the possible heights.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　上界是「每個節點都最空」的情況（原題），下界是「每個節點都最滿」的情況：每個節點最多 $2t-1$ 個 key、$2t$ 個孩子。

    **詳解**

    **(a)** 深度 $i$ 最多 $(2t)^i$ 個節點，每個最多 $2t-1$ 個 key：

    $$\begin{aligned}n&\le(2t-1)\sum_{i=0}^{h}(2t)^i\\&=(2t-1)\cdot\frac{(2t)^{h+1}-1}{2t-1}\\&=(2t)^{h+1}-1\end{aligned}$$

    所以 ${(2t)^{h+1}\ge n+1}$，

    $$h\ge\log_{2t}(n+1)-1$$

    **(b)** 下界：${6^{h+1}\ge1001}$。$6^3=216$ 不夠、$6^4=1296$ 夠，所以 ${h+1\ge4}$，${h\ge3}$。上界：${h\le\log_3500.5\approx5.66}$，所以 ${h\le5}$。高度一定在 **3 到 5** 之間。

    我用程式算過：高度 2 最多只放得下 215 個 key，高度 6 至少要 1457 個 key，所以 1000 個 key 的高度只能是 3、4、5。

    **答案**：(a) $h\ge\log_{2t}(n+1)-1$；(b) 高度在 3 到 5 之間。

</div>

<div id="ex-104-q4-3"></div>

!!! example "104 Q4(3)（5%）"
    <div class="en-q" markdown="1">

    4\. **[Advanced Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Please give the five properties of a binomial tree. (5%)

    (2) Consider a Fibonacci heap as follows:（圖在 [7.4](#ex-104-q4-2)）The number in each node indicates its key value. Suppose that we decrease key 48 to 17 and then decrease key 37 to 7. Please show the final result of the revised heap. (5%)

    </div>

    (3) Why does a B-tree can help reduce the cost of disk access? (5%)

    </div>

    **這題在問什麼**　104 Q4 三小題進階資料結構，這裡是 (3)：為什麼 B-tree 能降低讀磁碟的成本（cost of disk access）？（原文 Why does a B-tree can help 文法不對，意思是 why can a B-tree help。）(1) 在 [7.3](#ex-104-q4-1)，(2) 在 [7.4](#ex-104-q4-2)。

    **怎麼解**　先說讀磁碟慢在哪裡（每次讀一整個區塊，而且要移動讀寫頭），再說 B-tree 怎麼配合：一個節點剛好放一個磁碟區塊。

    **詳解**　讀磁碟的時間主要花在 seek 和 rotational latency（[OS 5.0](os.html#u5-0)），而且一次讀一整個區塊（page），讀幾個 byte 和讀一整頁差不多慢。B-tree 的一個節點就是一頁，裡面放很多 key，所以**分支數很大、樹很矮**（高度約 $\log_tn$），找一個 key 只要讀很少頁。讀進記憶體之後，在節點裡找 key 很快。

    例如每個節點放 1000 個 key，高度 2 的 B-tree 就放得下超過 10 億個 key，找任何一個最多讀 3 次磁碟；同樣的資料放在二元搜尋樹，每讀一個節點才往下一層，要讀大約 30 次。

<div class="vq" data-qid="v-104-q4-3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q4(3).** 同樣是 B-tree 為什麼能減少讀磁碟，改成實際算要讀幾次。另外 [7.8 考古變化 3](#q-u7-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A file holds $10^9$ keys, and every node that is read from the disk costs one disk access (about 10 ms).

(a) If the keys are stored in a perfectly balanced binary search tree, one node per disk page, how many disk accesses does a search need in the worst case?

(b) If the keys are stored in a B-tree with minimum degree $t=500$, at most how many disk accesses does a search need? Use $h\le\log_t\frac{n+1}2$.

(c) Compare the search times.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　找一個 key 要從根讀到葉子，讀幾次就是路徑上有幾個節點。平衡的二元樹每一層只分兩邊；B-tree 每個節點有幾百個孩子，層數少很多。

    **詳解**

    **(a)** 平衡的二元搜尋樹大約有 ${\lceil\lg(10^9+1)\rceil=30}$ 層，最壞要讀 **30 次**。

    **(b)** 

    $$h\le\log_{500}\frac{10^9+1}2\approx3.2$$

    高度最多 3，從根到葉子最多 **4 個節點**，讀 4 次。根通常一直放在記憶體裡，實際只要讀 3 次。

    **(c)** 二元樹大約 ${30\times10=300}$ ms；B-tree 大約 ${4\times10=40}$ ms，快了 7 倍以上。磁碟一次讀一整頁，讀一個 key 和讀 999 個 key 差不多慢，所以讓每個節點裝滿一頁、分支數變大，樹就矮，讀磁碟的次數就少。

    **答案**：(a) 30 次；(b) 最多 4 次（根在記憶體裡的話 3 次）；(c) 大約 300 ms 對 40 ms。

</div>

#### 刪除：往下走之前，先讓孩子夠胖

刪除比插入麻煩：key 可能在內部節點，刪掉以後節點也可能少於 ${t-1}$ 個。CLRS 用跟插入一樣的想法，**一路往下、不回頭**：**準備走進某個孩子之前，先確定它至少有 $t$ 個 key**（比下限多 1 個），這樣在它裡面刪掉一個也不會違規。

**要刪的 key $k$ 就在目前的節點 $x$ 裡：**

- **情況 1：$x$ 是葉子** → 直接刪掉。
- **情況 2：$x$ 是內部節點** → 不能直接拿掉（兩邊的孩子會少一個夾在中間的 key），改用前一個或後一個 key 頂替：
    - **2a**：$k$ 左邊的孩子至少 $t$ 個 key → 用左子樹最大的 key（前一個，predecessor）取代 $k$，再到左子樹去刪那個 key。
    - **2b**：左邊不夠、右邊的孩子至少 $t$ 個 → 用右子樹最小的 key（後一個，successor）取代 $k$，再到右子樹去刪。
    - **2c**：兩邊都只有 ${t-1}$ 個 → 把 $k$ 和右邊的孩子整個**併進左邊的孩子**（${t-1}$ 個 ＋ $k$ ＋ ${t-1}$ 個 ＝ ${2t-1}$ 個，剛好滿），再到合併的節點裡刪 $k$。

**$k$ 不在 $x$ 裡，要往孩子 $c$ 走，而 $c$ 只有 ${t-1}$ 個 key：**

- **情況 3a：旁邊的兄弟至少 $t$ 個 → 借一個**。父親夾在中間的 key 下來給 $c$，兄弟最靠近的 key 上去補父親的位置（像旋轉）；兄弟那一邊的孩子指標也跟著搬過來。
- **情況 3b：兩邊的兄弟都只有 ${t-1}$ 個 → 合併**。$c$、一個兄弟、父親夾在中間的 key 併成一個節點（${2t-1}$ 個）。

合併如果用掉了根的最後一個 key，根就變空，讓它唯一的孩子當新的根，**樹變矮一層**。B-tree 只在根這裡變高、變矮，所以葉子永遠在同一層。

<figure class="fig">
<svg viewBox="0 0 360 306" role="img" aria-label="t = 2 的 B-tree，根 20 40，三個孩子 10、30、50 60。下面四格分別從這棵樹刪掉一個 key：刪 10，合併成 20 30，根剩 40。刪 30，向右兄弟借：40 下來、50 上去，結果根 20 50，孩子 10、40、60。刪 40，用後繼 50 取代，結果根 20 50，孩子 10、30、60。刪 20，左右孩子合併成 10 20 30 再刪 20，結果根 40，孩子 10 30、50 60。">
<text x="180" y="12" text-anchor="middle" dominant-baseline="central" class="sm">原本的樹（t ＝ 2：每個節點 1～3 個 key）</text>
<rect class="box" x="156" y="24" width="24" height="22"/>
<text x="168" y="35" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="box" x="180" y="24" width="24" height="22"/>
<text x="192" y="35" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="156" y1="46" x2="136" y2="68"/>
<rect class="box" x="124" y="68" width="24" height="22"/>
<text x="136" y="79" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="180" y1="46" x2="168" y2="68"/>
<rect class="box" x="156" y="68" width="24" height="22"/>
<text x="168" y="79" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="204" y1="46" x2="212" y2="68"/>
<rect class="box" x="188" y="68" width="24" height="22"/>
<text x="200" y="79" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<rect class="box" x="212" y="68" width="24" height="22"/>
<text x="224" y="79" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<line class="dash" x1="10" y1="86" x2="350" y2="86"/>
<text x="90" y="100" text-anchor="middle" dominant-baseline="central" class="sm">刪 10：合併（情況 3b）</text>
<rect class="box" x="79" y="114" width="22" height="22"/>
<text x="90" y="125" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="79" y1="136" x2="65" y2="158"/>
<rect class="fa" x="43" y="158" width="22" height="22"/>
<text x="54" y="169" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="fa" x="65" y="158" width="22" height="22"/>
<text x="76" y="169" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="101" y1="136" x2="115" y2="158"/>
<rect class="box" x="93" y="158" width="22" height="22"/>
<text x="104" y="169" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<rect class="box" x="115" y="158" width="22" height="22"/>
<text x="126" y="169" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<text x="270" y="100" text-anchor="middle" dominant-baseline="central" class="sm">刪 30：借一個（情況 3a）</text>
<rect class="box" x="248" y="114" width="22" height="22"/>
<text x="259" y="125" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="fa" x="270" y="114" width="22" height="22"/>
<text x="281" y="125" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<line class="ln" x1="248" y1="136" x2="242" y2="158"/>
<rect class="box" x="231" y="158" width="22" height="22"/>
<text x="242" y="169" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="270" y1="136" x2="270" y2="158"/>
<rect class="fa" x="259" y="158" width="22" height="22"/>
<text x="270" y="169" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="292" y1="136" x2="298" y2="158"/>
<rect class="box" x="287" y="158" width="22" height="22"/>
<text x="298" y="169" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<text x="90" y="206" text-anchor="middle" dominant-baseline="central" class="sm">刪 40：換成後繼（情況 2b）</text>
<rect class="box" x="68" y="220" width="22" height="22"/>
<text x="79" y="231" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="fa" x="90" y="220" width="22" height="22"/>
<text x="101" y="231" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<line class="ln" x1="68" y1="242" x2="62" y2="264"/>
<rect class="box" x="51" y="264" width="22" height="22"/>
<text x="62" y="275" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<line class="ln" x1="90" y1="242" x2="90" y2="264"/>
<rect class="box" x="79" y="264" width="22" height="22"/>
<text x="90" y="275" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="112" y1="242" x2="118" y2="264"/>
<rect class="box" x="107" y="264" width="22" height="22"/>
<text x="118" y="275" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<text x="270" y="206" text-anchor="middle" dominant-baseline="central" class="sm">刪 20：先合併再刪（2c）</text>
<rect class="box" x="259" y="220" width="22" height="22"/>
<text x="270" y="231" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<line class="ln" x1="259" y1="242" x2="245" y2="264"/>
<rect class="fa" x="223" y="264" width="22" height="22"/>
<text x="234" y="275" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<rect class="fa" x="245" y="264" width="22" height="22"/>
<text x="256" y="275" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="281" y1="242" x2="295" y2="264"/>
<rect class="box" x="273" y="264" width="22" height="22"/>
<text x="284" y="275" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<rect class="box" x="295" y="264" width="22" height="22"/>
<text x="306" y="275" text-anchor="middle" dominant-baseline="central" class="k">60</text>
<line class="dash" x1="180" y1="92" x2="180" y2="300"/>
<line class="dash" x1="10" y1="196" x2="350" y2="196"/>
</svg>
<figcaption>四格都是從最上面那棵樹刪一個 key。紅色是搬動過的 key。往下走之前，先讓要進去的孩子至少有 t 個 key</figcaption>
</figure>

上圖都是 ${t=2}$，從同一棵樹刪一個 key：

- **刪 10**：從根往 [10] 走，[10] 只有 1 個（${t-1}$），右兄弟 [30] 也只有 1 個，借不到 → **3b 合併**：[10]、20、[30] 併成 [10 20 30]，根剩 [40]；再到葉子刪 10，剩 [20 30]。
- **刪 30**：往 [30] 走，它只有 1 個；左兄弟 [10] 也只有 1 個，右兄弟 [50 60] 有 2 個 → **3a 借**：父親的 40 下來（[30 40]），兄弟的 50 上去（根變成 [20 50]）；再刪 30，剩 [40]。
- **刪 40**：40 在根裡（內部節點）。左邊的孩子 [30] 只有 1 個，右邊的 [50 60] 有 2 個 → **2b**：用後繼 50 取代 40，再到右邊刪 50，剩 [60]。
- **刪 20**：20 在根裡，左右的孩子 [10]、[30] 都只有 1 個 → **2c**：併成 [10 20 30]，根剩 [40]，再從合併的節點刪 20，剩 [10 30]。

#### 三種變形

B-tree 有幾種變形（105 Q7(3)、107 Q6(2) 考過，答案在下面）。最常用的是 B⁺-tree，資料庫的索引幾乎都是它：

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="B⁺-tree：根是 20 40，只當索引。三個葉子 5 10 15、20 25 30、40 45 50 放全部的資料，葉子之間用箭頭由左到右串起來。找 12 到 27 的範圍：先往下找到 12 所在的葉子，再順著箭頭往右讀。">
<rect class="box" x="156" y="12" width="24" height="24"/>
<text x="168" y="24" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="box" x="180" y="12" width="24" height="24"/>
<text x="192" y="24" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<rect class="box" x="14" y="82" width="24" height="24"/>
<text x="26" y="94" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<rect class="box" x="38" y="82" width="24" height="24"/>
<text x="50" y="94" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<rect class="fc" x="62" y="82" width="24" height="24"/>
<text x="74" y="94" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<line class="ln" x1="156" y1="36" x2="50" y2="82"/>
<rect class="fc" x="134" y="82" width="24" height="24"/>
<text x="146" y="94" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<rect class="fc" x="158" y="82" width="24" height="24"/>
<text x="170" y="94" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<rect class="box" x="182" y="82" width="24" height="24"/>
<text x="194" y="94" text-anchor="middle" dominant-baseline="central" class="k">30</text>
<line class="ln" x1="180" y1="36" x2="170" y2="82"/>
<rect class="box" x="254" y="82" width="24" height="24"/>
<text x="266" y="94" text-anchor="middle" dominant-baseline="central" class="k">40</text>
<rect class="box" x="278" y="82" width="24" height="24"/>
<text x="290" y="94" text-anchor="middle" dominant-baseline="central" class="k">45</text>
<rect class="box" x="302" y="82" width="24" height="24"/>
<text x="314" y="94" text-anchor="middle" dominant-baseline="central" class="k">50</text>
<line class="ln" x1="204" y1="36" x2="290" y2="82"/>
<line class="arw-a" x1="89" y1="94" x2="125" y2="94"/>
<polygon class="ah-a" points="131,94 125,97.3 125,90.7"/>
<line class="arw-a" x1="209" y1="94" x2="245" y2="94"/>
<polygon class="ah-a" points="251,94 245,97.3 245,90.7"/>
<text x="236" y="24" text-anchor="start" dominant-baseline="central" class="sm">← 內部節點：只放索引</text>
<text x="180" y="128" text-anchor="middle" dominant-baseline="central" class="sm">葉子：放全部資料，串成一條</text>
<text x="180" y="144" text-anchor="middle" dominant-baseline="central" class="sm tc">綠色：範圍查詢 12～27 讀到的資料</text>
</svg>
<figcaption>B⁺-tree：資料全部在葉子、葉子串成串列。範圍查詢只要找到起點，再沿著葉子往右讀，不用回到上面的節點。資料庫的索引幾乎都用它</figcaption>
</figure>

2-3-4 tree 就是 ${t=2}$ 的 B-tree，和紅黑樹一一對應（[7.1](#u7-1) 的圖）。

<div id="ex-105-q7-3"></div>

<div id="ex-107-q6-2"></div>

!!! example "105 Q7(3)（3%）、107 Q6(2)（2%）"
    <div class="en-q" markdown="1">

    7\. **[Trees: 15%]**

    <div class="dim" markdown="1">

    (1) What are the two major properties of a tree? (2%)

    (2) Prove that any red-black tree with $k$ internal nodes can have a height no more than $2\lg(k+1)$. (10%)

    </div>

    (3) Explain three variants of a B-tree: B⁺-tree, B\*-tree, and 2-3-4 tree. (3%)

    </div>

    <div class="en-q" markdown="1">

    6\. **[Advanced Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Given an $n$-key B-tree with minimum degree $t$, what is the upper bound of tree height? Prove the correctness of your answer. (8%)

    </div>

    (2) What is a B\*-tree? (2%)

    <div class="dim" markdown="1">

    (3) Given a binomial tree $B_k$, show that there are exactly $C(k, i)$ nodes at depth $i$, where $C(k, i)$ denotes a combination function. (5%)

    </div>

    </div>

    **這題在問什麼**　兩個框依序是 105 Q7 和 107 Q6，各用到一小題：105 Q7(3) 要說明 B-tree 的三種變形：B⁺-tree、B\*-tree、2-3-4 tree；107 Q6(2) 只問 B\*-tree。105 Q7 的 (1) 在 [7.0](#u7-0)、(2) 在 [7.1](#ex-105-q7-2)；107 Q6 的 (1) 在 [上面](#ex-107-q6-1)、(3) 在 [7.3](#ex-107-q6-3)。

    **怎麼解**　每一種都寫出「跟一般 B-tree 哪裡不一樣」和「好處是什麼」。

    **詳解**

    - **B⁺-tree**：所有資料都放在**葉子**，內部節點只放 key 的副本當索引，所以一個節點放得下更多 key、分支數更大；葉子用指標串成一條，**範圍查詢、依序讀取**很快。資料庫和檔案系統最常用。
    - **B\*-tree**：節點至少要 **2/3 滿**（一般 B-tree 是 1/2）。節點滿了先把 key 分給旁邊的兄弟，兄弟也滿了才把兩個節點切成三個。空間利用率比較高、樹比較矮。
    - **2-3-4 tree**：$t=2$ 的 B-tree，每個節點 1～3 個 key、2～4 個孩子。它跟紅黑樹可以互相轉換：一個 2-3-4 節點 ＝ 一個黑色節點加上最多兩個紅色孩子。

<div class="vq mcq" data-ans="2" data-qid="v-105-q7-3" markdown="1">

**變化題 105 Q7(3).** 同樣是 B-tree 的變形，改成選出正確的敘述。

<div class="en-q" markdown="1">

Which statement about variants of the B-tree is correct?

</div>

1. In a B⁺-tree, the internal nodes store the data records, and the leaves store only copies of the keys.
2. A B\*-tree keeps every non-root node at least two-thirds full by sharing keys with a sibling before splitting.
3. A 2-3-4 tree is a B-tree with minimum degree $t=3$.
4. A B⁺-tree cannot answer range queries efficiently.

??? quiz "看答案"
    **怎麼解**　逐句對照三種變形的定義：B⁺-tree 資料放在哪裡、B\*-tree 多滿、2-3-4 tree 對應哪個 $t$。

    **詳解**　答案是 B。B\*-tree 的節點滿了，先把 key 分給旁邊的兄弟；兄弟也滿了，才把兩個節點分成三個，所以每個節點至少 2/3 滿。A 說反了：B⁺-tree 的資料都在**葉子**，內部節點只放 key 的副本當索引。C 錯：2-3-4 tree 每個節點有 2～4 個孩子，是 $t=2$ 的 B-tree（$t=3$ 的節點有 3～6 個孩子）。D 錯：B⁺-tree 的葉子用指標串成一條，找到範圍的開頭之後沿著葉子往後讀就好，範圍查詢正是它的強項。

    **答案**：B（B\*-tree 每個節點至少 2/3 滿）。

</div>

### 7.3 binomial heap {#u7-3}

#### 為什麼需要 binomial heap

binary heap 存在陣列裡，要合併兩個 heap，只能把兩個陣列接起來重新 build-heap，要 $O(n)$。binomial heap 換一個存法：**把 $n$ 個元素拆成幾棵樹，每棵樹的大小都是 2 的次方**。合併兩個 heap 就像兩個二進位數相加，只要 $O(\lg n)$。

#### binomial tree $B_k$

$B_0$ 是一個點；$B_k$ 是兩棵 $B_{k-1}$ 連起來：其中一棵的根變成另一棵的根的**最左邊的孩子**。

<figure class="fig">
<svg viewBox="0 0 360 182" role="img" aria-label="B0 是一個點。B1 是兩個 B0：一個接在另一個下面。B2 是兩個 B1，B3 是兩個 B2：每次都把其中一棵的根接到另一棵的根下面，當最左邊的孩子。紅色是被接上去的那一棵。">
<circle class="box" cx="14" cy="30" r="8"/>
<text x="14" y="12" text-anchor="middle" dominant-baseline="central">B₀</text>
<text x="14" y="172" text-anchor="middle" dominant-baseline="central" class="sm">1 個點</text>
<line class="la" x1="74" y1="38" x2="74" y2="58"/>
<circle class="fa" cx="74" cy="66" r="8"/>
<circle class="box" cx="74" cy="30" r="8"/>
<text x="74" y="12" text-anchor="middle" dominant-baseline="central">B₁</text>
<text x="74" y="172" text-anchor="middle" dominant-baseline="central" class="sm">2 個點</text>
<line class="ln" x1="134" y1="74" x2="134" y2="94"/>
<line class="la" x1="144.3" y1="37.5" x2="136.7" y2="58.5"/>
<line class="ln" x1="149.7" y1="37.5" x2="157.3" y2="58.5"/>
<circle class="fa" cx="134" cy="102" r="8"/>
<circle class="fa" cx="134" cy="66" r="8"/>
<circle class="box" cx="160" cy="66" r="8"/>
<circle class="box" cx="147" cy="30" r="8"/>
<text x="147" y="12" text-anchor="middle" dominant-baseline="central">B₂</text>
<text x="147" y="172" text-anchor="middle" dominant-baseline="central" class="sm">4 個點</text>
<line class="ln" x1="220" y1="110" x2="220" y2="130"/>
<line class="ln" x1="230.3" y1="73.5" x2="222.7" y2="94.5"/>
<line class="ln" x1="235.7" y1="73.5" x2="243.3" y2="94.5"/>
<line class="la" x1="260.1" y1="35.9" x2="238.4" y2="60.1"/>
<line class="ln" x1="272" y1="74" x2="272" y2="94"/>
<line class="ln" x1="266.9" y1="37.9" x2="270.6" y2="58.1"/>
<line class="ln" x1="270.9" y1="35.9" x2="292.6" y2="60.1"/>
<circle class="fa" cx="220" cy="138" r="8"/>
<circle class="fa" cx="220" cy="102" r="8"/>
<circle class="fa" cx="246" cy="102" r="8"/>
<circle class="fa" cx="233" cy="66" r="8"/>
<circle class="box" cx="272" cy="102" r="8"/>
<circle class="box" cx="272" cy="66" r="8"/>
<circle class="box" cx="298" cy="66" r="8"/>
<circle class="box" cx="265.5" cy="30" r="8"/>
<text x="265.5" y="12" text-anchor="middle" dominant-baseline="central">B₃</text>
<text x="265.5" y="172" text-anchor="middle" dominant-baseline="central" class="sm">8 個點</text>
</svg>
<figcaption>B_k ＝ 兩棵 B_(k−1)：紅色那棵整棵接到另一棵的根下面（紅線），當最左邊的孩子。所以點數每次加倍、高度每次加 1</figcaption>
</figure>

從這個做法直接看得出來：每連一次，點數加倍（$2^k$ 個）、高度加 1（高度 $k$）、根多一個孩子（根的度數是 $k$）。換個角度看，**$B_k$ 的根有 $k$ 個孩子，從左到右分別是 $B_{k-1},B_{k-2},\dots,B_0$ 的根**。下圖的 $B_3$，根的孩子由左到右是 $B_2$、$B_1$、$B_0$：

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="binomial tree B0 到 B3。B0 是一個點；B1 是兩個點；B2 的根有兩個孩子，分別是 B1 和 B0 的根；B3 的根有三個孩子，分別是 B2、B1、B0 的根。B3 各深度的節點數是 1、3、3、1。">
<circle class="box" cx="26" cy="28" r="9"/>
<line class="ln" x1="70" y1="37" x2="70" y2="59"/>
<circle class="box" cx="70" cy="28" r="9"/>
<circle class="box" cx="70" cy="68" r="9"/>
<line class="ln" x1="125.975" y1="36.0498" x2="114.025" y2="59.9502"/>
<line class="ln" x1="134.025" y1="36.0498" x2="145.975" y2="59.9502"/>
<line class="ln" x1="110" y1="77" x2="110" y2="99"/>
<circle class="box" cx="130" cy="28" r="9"/>
<circle class="box" cx="110" cy="68" r="9"/>
<circle class="box" cx="150" cy="68" r="9"/>
<circle class="box" cx="110" cy="108" r="9"/>
<line class="ln" x1="237.341" y1="34.0541" x2="206.659" y2="61.9459"/>
<line class="ln" x1="247.343" y1="36.3563" x2="256.657" y2="59.6437"/>
<line class="ln" x1="251.324" y1="33.2311" x2="292.676" y2="62.7689"/>
<line class="ln" x1="195.975" y1="76.0498" x2="184.025" y2="99.9502"/>
<line class="ln" x1="204.025" y1="76.0498" x2="215.975" y2="99.9502"/>
<line class="ln" x1="260" y1="77" x2="260" y2="99"/>
<line class="ln" x1="180" y1="117" x2="180" y2="139"/>
<circle class="fb" cx="244" cy="28" r="9"/>
<circle class="fb" cx="200" cy="68" r="9"/>
<circle class="fb" cx="260" cy="68" r="9"/>
<circle class="fb" cx="300" cy="68" r="9"/>
<circle class="fb" cx="180" cy="108" r="9"/>
<circle class="fb" cx="220" cy="108" r="9"/>
<circle class="fb" cx="260" cy="108" r="9"/>
<circle class="fb" cx="180" cy="148" r="9"/>
<text x="26" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">B₀</text>
<text x="70" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">B₁</text>
<text x="130" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">B₂</text>
<text x="244" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">B₃</text>
<text x="350" y="28" text-anchor="end" dominant-baseline="central" class="sm tb">1 個</text>
<text x="350" y="68" text-anchor="end" dominant-baseline="central" class="sm tb">3 個</text>
<text x="350" y="108" text-anchor="end" dominant-baseline="central" class="sm tb">3 個</text>
<text x="350" y="148" text-anchor="end" dominant-baseline="central" class="sm tb">1 個</text>
</svg>
<figcaption>B₃ 有 8 ＝ 2³ 個點、高度 3；各深度的點數 1、3、3、1 就是 C(3, i)</figcaption>
</figure>

<div id="ex-104-q4-1"></div>

!!! example "104 Q4(1)（5%）"
    <div class="en-q" markdown="1">

    4\. **[Advanced Data Structures: 15%]**

    (1) Please give the five properties of a binomial tree. (5%)

    <div class="dim" markdown="1">

    (2) Consider a Fibonacci heap as follows:（圖在 [7.4](#ex-104-q4-2)）The number in each node indicates its key value. Suppose that we decrease key 48 to 17 and then decrease key 37 to 7. Please show the final result of the revised heap. (5%)

    (3) Why does a B-tree can help reduce the cost of disk access? (5%)

    </div>

    </div>

    **這題在問什麼**　104 Q4 三小題進階資料結構，這裡是 (1)：寫出 binomial tree 的五個性質。(2) 的 Fibonacci heap 圖和解法在 [7.4](#ex-104-q4-2)，(3) 在 [7.2](#ex-104-q4-3)。

    **怎麼解**　從定義推：$B_k$ 是兩棵 $B_{k-1}$ 連起來（一棵的根變成另一棵的根最左邊的孩子）。每個性質都能從 $B_{k-1}$ 推到 $B_k$，對照上面 $B_0$～$B_3$ 的圖。

    **詳解**

    1. **有 $2^k$ 個節點**：兩棵 $B_{k-1}$ 各 $2^{k-1}$ 個。
    2. **高度是 $k$**：接在下面的那一棵整棵往下移一層，高度 $(k-1)+1$。
    3. **深度 $i$ 剛好有 $\binom ki$ 個節點**（證明在 [107 Q6(3)](#ex-107-q6-3)）。
    4. **根的度數是 $k$，比其他所有節點都大**：每連一次，根就多一個孩子。
    5. **根的孩子從左到右依序是 $B_{k-1},B_{k-2},\dots,B_0$ 的根**。

<div class="vq" data-qid="v-104-q4-1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q4(1).** 同樣是 binomial tree 的性質，改問每種度數的節點各有幾個、有幾片葉子。另外 [7.8 考古變化 4](#q-u7-exam-4) 也改自這題。

<div class="en-q" markdown="1">

For the binomial tree $B_k$ with $k\ge1$:

(a) How many leaves does it have?

(b) For $0\le d\lt k$, how many nodes have degree (number of children) exactly $d$?

(c) Check your answers for $B_4$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　用 $B_k$ 的定義：兩棵 $B_{k-1}$，其中一棵的根接到另一棵的根底下。看接上去之後，哪些節點的度數變了。

    **詳解**

    接上去之後，只有兩個節點的度數變了：當根的那一個多了一個孩子，變成度數 $k$；被接上去的那一個的根，度數還是 $k-1$。其他節點都跟原本一樣，而且有兩份。所以度數 $d\le k-2$ 的節點數每升一級就變 2 倍，度數 $k-1$ 的只有 1 個（被接上去的那一個根）。

    **(b)** 度數 $d$（$d\lt k$）的節點有 $2^{k-1-d}$ 個；另外根的度數是 $k$。

    **(a)** 葉子就是度數 0 的節點：$2^{k-1}$ 個，剛好一半。

    **(c)** $B_4$ 有 16 個節點：度數 0 有 8 個、度數 1 有 4 個、度數 2 有 2 個、度數 3 有 1 個，再加上度數 4 的根，${8+4+2+1+1=16}$。

    我用程式照定義建出 $B_1$ 到 $B_8$，葉子都是 $2^{k-1}$ 個，$B_4$ 各度數的個數也跟上面一樣。

    **答案**：(a) $2^{k-1}$ 片；(b) $2^{k-1-d}$ 個；(c) $B_4$ 是 8、4、2、1，加上度數 4 的根。

</div>

<div id="ex-107-q6-3"></div>

!!! example "107 Q6(3)（5%）"
    <div class="en-q" markdown="1">

    6\. **[Advanced Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Given an $n$-key B-tree with minimum degree $t$, what is the upper bound of tree height? Prove the correctness of your answer. (8%)

    (2) What is a B\*-tree? (2%)

    </div>

    (3) Given a binomial tree $B_k$, show that there are exactly $C(k, i)$ nodes at depth $i$, where $C(k, i)$ denotes a combination function. (5%)

    </div>

    **這題在問什麼**　107 Q6 這裡是 (3)：證明 binomial tree $B_k$ 在深度 $i$ 剛好有 $C(k,i)$ 個節點，$C(k,i)$ 就是組合數 $\binom ki$。show 是證明。(1)、(2) 在 [7.2](#ex-107-q6-1)。

    **怎麼解**　對 $k$ 做歸納法：$B_k$ 由兩棵 $B_{k-1}$ 組成，深度 $i$ 的節點分別從這兩棵的哪一層來？最後用 Pascal 恆等式 $\binom{k-1}i+\binom{k-1}{i-1}=\binom ki$。

    **詳解**　令 $D(k,i)$ 是 $B_k$ 在深度 $i$ 的節點數。$k=0$ 時只有根：$D(0,0)=1=\binom00$，成立。

    $B_k$ 由兩棵 $B_{k-1}$ 組成：當根的那一棵，深度 $i$ 的節點還在深度 $i$；接在下面的那一棵，所有節點都往下移一層，它原本深度 $i-1$ 的節點現在在深度 $i$。所以

    $$\begin{aligned}&D(k,i)\\&=D(k-1,i)+D(k-1,i-1)\\&=\binom{k-1}i+\binom{k-1}{i-1}=\binom ki\end{aligned}$$

    最後一步是 Pascal 恆等式（[離散 1.6](discrete.html#u1-6)）。$i=0$ 或 $i=k$ 時，其中一項的節點數是 0（$\binom{k-1}{-1}=\binom{k-1}k=0$），式子一樣成立。∎

<div class="vq" data-qid="v-107-q6-3" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q6(3).** 同樣用「深度 $i$ 有 $C(k,i)$ 個節點」，改成算所有節點的深度總和和平均深度。另外 [7.8 考古變化 4](#q-u7-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Using the fact that the binomial tree $B_k$ has exactly $C(k,i)$ nodes at depth $i$:

(a) Find the sum of the depths of all nodes of $B_k$.

(b) Find the average depth of a node of $B_k$.

(c) Compute both values for $B_4$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　總和 ＝ 每一層的深度乘上那一層的節點數，再加起來。用恆等式 $i\binom ki=k\binom{k-1}{i-1}$（從 $k$ 個裡選 $i$ 個、再從中選一個當代表，等於先選代表、再從剩下的選 $i-1$ 個）。

    **詳解**

    **(a)**

    $$\sum_{i=0}^{k}i\binom ki=k\sum_{i=1}^{k}\binom{k-1}{i-1}=k\cdot2^{k-1}$$

    **(b)** 共 $2^k$ 個節點，平均深度 ${k\cdot2^{k-1}\div2^k=k/2}$，剛好是高度的一半。

    **(c)** $B_4$ 每一層有 1、4、6、4、1 個節點：

    $$0\cdot1+1\cdot4+2\cdot6+3\cdot4+4\cdot1=32=4\cdot2^3$$

    平均深度 ${32\div16=2=4/2}$。我用程式建出 $B_0$ 到 $B_8$，深度總和都是 $k\cdot2^{k-1}$。

    **答案**：(a) $k\cdot2^{k-1}$；(b) $k/2$；(c) 總和 32，平均 2。

</div>

#### binomial heap

一群 binomial tree，滿足兩個性質（103 Q10(2)）：

1. 每一棵都是 **min-heap**（父親 ≤ 孩子）。
2. 每種度數**最多一棵**。

所有的根用一條串列（root list）照度數由小到大串起來，head 指向第一棵。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="13 個節點的 binomial heap：head 指向第一棵樹，root list 依度數由小到大是 12（B0）、7（B2）、3（B3）。13 的二進位是 1101，剛好是 B3、B2、B0 各一棵。每一棵都是 min-heap，整個 heap 的最小值 3 在某一棵的根。">
<line class="ln" x1="82" y1="101" x2="82" y2="115"/>
<line class="ln" x1="93.9" y1="60" x2="87.1" y2="76"/>
<line class="ln" x1="104.1" y1="60" x2="110.9" y2="76"/>
<line class="ln" x1="158" y1="141" x2="158" y2="155"/>
<line class="ln" x1="169.9" y1="100" x2="163.1" y2="116"/>
<line class="ln" x1="180.1" y1="100" x2="186.9" y2="116"/>
<line class="ln" x1="208" y1="56.9" x2="184.5" y2="79.1"/>
<line class="ln" x1="226" y1="101" x2="226" y2="115"/>
<line class="ln" x1="220.2" y1="60.7" x2="223.3" y2="75.3"/>
<line class="ln" x1="227" y1="56.9" x2="250.5" y2="79.1"/>
<line class="arw" x1="54" y1="48" x2="79" y2="48"/>
<polygon class="ah" points="85,48 79,51.3 79,44.7"/>
<line class="arw" x1="113" y1="48" x2="197.5" y2="48"/>
<polygon class="ah" points="203.5,48 197.5,51.3 197.5,44.7"/>
<circle class="box" cx="40" cy="48" r="13"/>
<text x="40" y="48" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="82" cy="128" r="13"/>
<text x="82" y="128" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="82" cy="88" r="13"/>
<text x="82" y="88" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="116" cy="88" r="13"/>
<text x="116" y="88" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="99" cy="48" r="13"/>
<text x="99" y="48" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="158" cy="168" r="13"/>
<text x="158" y="168" text-anchor="middle" dominant-baseline="central" class="k">14</text>
<circle class="box" cx="158" cy="128" r="13"/>
<text x="158" y="128" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="192" cy="128" r="13"/>
<text x="192" y="128" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="175" cy="88" r="13"/>
<text x="175" y="88" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="226" cy="128" r="13"/>
<text x="226" y="128" text-anchor="middle" dominant-baseline="central" class="k">17</text>
<circle class="box" cx="226" cy="88" r="13"/>
<text x="226" y="88" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="260" cy="88" r="13"/>
<text x="260" y="88" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="fc" cx="217.5" cy="48" r="13"/>
<text x="217.5" y="48" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<text x="40" y="10" text-anchor="middle" dominant-baseline="central" class="sm">head</text>
<line class="arw" x1="40" y1="18" x2="40" y2="28"/>
<polygon class="ah" points="40,34 36.7,28 43.3,28"/>
<text x="40" y="186" text-anchor="middle" dominant-baseline="central" class="sm">B₀</text>
<text x="99" y="186" text-anchor="middle" dominant-baseline="central" class="sm">B₂</text>
<text x="237.5" y="186" text-anchor="middle" dominant-baseline="central" class="sm">B₃</text>
<text x="340" y="120" text-anchor="end" dominant-baseline="central" class="sm ta">13 ＝ 1101₂</text>
</svg>
<figcaption>n 的二進位哪幾位是 1，就有哪幾種度數的樹：13 ＝ 8 ＋ 4 ＋ 1。樹最多 ⌊lg n⌋ ＋ 1 棵，所以找最小值要比較 O(lg n) 個根</figcaption>
</figure>

**$n$ 個節點有哪幾棵樹，就看 $n$ 的二進位**：$B_k$ 有 $2^k$ 個點，每種最多一棵，等於把 $n$ 寫成 2 的次方相加。13 ＝ 1101₂ ＝ 8 ＋ 4 ＋ 1，所以是 $B_3$、$B_2$、$B_0$ 各一棵。樹最多 ${\lfloor\lg n\rfloor+1}$ 棵。

**找最小值**：每棵都是 min-heap，最小值一定在某一棵的根，比較所有的根就好，$O(\lg n)$。

#### 合併（union）＝ 二進位加法

1. 把兩條 root list 照度數**排在一起**（像合併兩個排好的串列）。
2. 由小到大掃過去，**度數一樣的兩棵就連起來**：key 比較大的根接到比較小的根下面，當最左邊的孩子，變成高一級的樹。這就是二進位加法的**進位**。
3. 連出來的新樹可能又跟下一棵度數一樣，就繼續連。（CLRS 的細節：連續三棵度數一樣時，留下第一棵，連後面兩棵。）

例子：5 個點的 $H_1$ 和 3 個點的 $H_2$ 合併。用二進位算是 ${101+011}$，每一位都會進位：

<figure class="fig">
<svg viewBox="0 0 360 266" role="img" aria-label="合併兩個 binomial heap。H1 有 5 個點：9（B0）、4（B2）。H2 有 3 個點：7（B0）、2（B1）。第一步把兩條 root list 照度數排在一起：9、7、2、4。第二步 9 和 7 都是 B0，7 比較小，9 接到 7 下面，變成 B1，像二進位的進位。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">H1：5 ＝ 101₂</text>
<line class="ln" x1="70" y1="90" x2="70" y2="104"/>
<line class="ln" x1="80.6" y1="51.2" x2="74.4" y2="66.8"/>
<line class="ln" x1="89.4" y1="51.2" x2="95.6" y2="66.8"/>
<line class="arw" x1="37" y1="40" x2="66" y2="40"/>
<polygon class="ah" points="72,40 66,43.3 66,36.7"/>
<circle class="box" cx="24" cy="40" r="12"/>
<text x="24" y="40" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="70" cy="116" r="12"/>
<text x="70" y="116" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="70" cy="78" r="12"/>
<text x="70" y="78" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="100" cy="78" r="12"/>
<text x="100" y="78" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="85" cy="40" r="12"/>
<text x="85" y="40" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<text x="196" y="12" text-anchor="start" dominant-baseline="central" class="sm">H2：3 ＝ 011₂</text>
<line class="ln" x1="258" y1="52" x2="258" y2="66"/>
<line class="arw" x1="225" y1="40" x2="239" y2="40"/>
<polygon class="ah" points="245,40 239,43.3 239,36.7"/>
<circle class="box" cx="212" cy="40" r="12"/>
<text x="212" y="40" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="258" cy="78" r="12"/>
<text x="258" y="78" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="258" cy="40" r="12"/>
<text x="258" y="40" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<line class="dash" x1="10" y1="138" x2="350" y2="138"/>
<text x="8" y="152" text-anchor="start" dominant-baseline="central" class="sm">① 照度數排在一起</text>
<line class="ln" x1="234" y1="188" x2="234" y2="200"/>
<line class="ln" x1="276" y1="224" x2="276" y2="236"/>
<line class="ln" x1="286.4" y1="187.1" x2="280.6" y2="200.9"/>
<line class="ln" x1="295.6" y1="187.1" x2="301.4" y2="200.9"/>
<line class="arw" x1="163" y1="176" x2="173" y2="176"/>
<polygon class="ah" points="179,176 173,179.3 173,172.7"/>
<line class="arw" x1="205" y1="176" x2="215" y2="176"/>
<polygon class="ah" points="221,176 215,179.3 215,172.7"/>
<line class="arw" x1="247" y1="176" x2="272" y2="176"/>
<polygon class="ah" points="278,176 272,179.3 272,172.7"/>
<circle class="fa" cx="150" cy="176" r="12"/>
<text x="150" y="176" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="fa" cx="192" cy="176" r="12"/>
<text x="192" y="176" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="234" cy="212" r="12"/>
<text x="234" y="212" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="234" cy="176" r="12"/>
<text x="234" y="176" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="276" cy="248" r="12"/>
<text x="276" y="248" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="276" cy="212" r="12"/>
<text x="276" y="212" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="306" cy="212" r="12"/>
<text x="306" y="212" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="291" cy="176" r="12"/>
<text x="291" y="176" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<text x="8" y="176" text-anchor="start" dominant-baseline="central" class="sm">B₀、B₀、B₁、B₂</text>
</svg>
<figcaption>兩個 heap 的樹照度數排好。紅色的兩棵都是 B₀：度數一樣，就要連起來</figcaption>
</figure>

<figure class="fig">
<svg viewBox="0 0 360 262" role="img" aria-label="接著：7 和 9 連成 B1（7 當根），跟 2 那棵 B1 度數一樣，2 比較小，7 接到 2 下面變成 B2；它又跟 4 那棵 B2 度數一樣，2 比較小，4 接到 2 下面，最後只剩一棵 B3，根是 2，共 8 個點。二進位：101 ＋ 011 ＝ 1000，每一位都進位。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">② 9、7 連起來（7 小，當根）→ B₁，進位</text>
<line class="la" x1="150" y1="52" x2="150" y2="64"/>
<line class="ln" x1="194" y1="52" x2="194" y2="64"/>
<line class="ln" x1="238" y1="88" x2="238" y2="100"/>
<line class="ln" x1="248.4" y1="51.1" x2="242.6" y2="64.9"/>
<line class="ln" x1="257.6" y1="51.1" x2="263.4" y2="64.9"/>
<line class="arw" x1="163" y1="40" x2="175" y2="40"/>
<polygon class="ah" points="181,40 175,43.3 175,36.7"/>
<line class="arw" x1="207" y1="40" x2="234" y2="40"/>
<polygon class="ah" points="240,40 234,43.3 234,36.7"/>
<circle class="box" cx="150" cy="76" r="12"/>
<text x="150" y="76" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="fa" cx="150" cy="40" r="12"/>
<text x="150" y="40" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="194" cy="76" r="12"/>
<text x="194" y="76" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="fa" cx="194" cy="40" r="12"/>
<text x="194" y="40" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="238" cy="112" r="12"/>
<text x="238" y="112" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="238" cy="76" r="12"/>
<text x="238" y="76" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="268" cy="76" r="12"/>
<text x="268" y="76" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="253" cy="40" r="12"/>
<text x="253" y="40" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<line class="dash" x1="10" y1="132" x2="350" y2="132"/>
<text x="8" y="146" text-anchor="start" dominant-baseline="central" class="sm">③ 7、2 連起來（2 小）→ B₂，又進位</text>
<line class="ln" x1="170" y1="220" x2="170" y2="232"/>
<line class="la" x1="180.4" y1="183.1" x2="174.6" y2="196.9"/>
<line class="ln" x1="189.6" y1="183.1" x2="195.4" y2="196.9"/>
<line class="ln" x1="244" y1="220" x2="244" y2="232"/>
<line class="ln" x1="254.4" y1="183.1" x2="248.6" y2="196.9"/>
<line class="ln" x1="263.6" y1="183.1" x2="269.4" y2="196.9"/>
<line class="arw" x1="198" y1="172" x2="240" y2="172"/>
<polygon class="ah" points="246,172 240,175.3 240,168.7"/>
<circle class="box" cx="170" cy="244" r="12"/>
<text x="170" y="244" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="170" cy="208" r="12"/>
<text x="170" y="208" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="200" cy="208" r="12"/>
<text x="200" y="208" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="fa" cx="185" cy="172" r="12"/>
<text x="185" y="172" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="244" cy="244" r="12"/>
<text x="244" y="244" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="244" cy="208" r="12"/>
<text x="244" y="208" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="274" cy="208" r="12"/>
<text x="274" y="208" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="fa" cx="259" cy="172" r="12"/>
<text x="259" y="172" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<text x="8" y="196" text-anchor="start" dominant-baseline="central" class="sm">④ 2、4 連起來 → B₃</text>
<text x="8" y="214" text-anchor="start" dominant-baseline="central" class="sm ta">101 ＋ 011 ＝ 1000</text>
</svg>
<figcaption>紅線是剛連上的邊。合併就是兩個二進位數相加：度數一樣的兩棵連成高一級的樹，就是進位</figcaption>
</figure>

<figure class="fig">
<svg viewBox="0 0 360 176" role="img" aria-label="合併的結果：一棵 B3，根是 2。2 的孩子從左到右是 4（B2：孩子 6、8，6 的孩子 11）、7（B1：孩子 9）、5（B0）。">
<line class="ln" x1="110" y1="121" x2="110" y2="137"/>
<line class="ln" x1="122.1" y1="78.1" x2="114.9" y2="95.9"/>
<line class="ln" x1="131.9" y1="78.1" x2="139.1" y2="95.9"/>
<line class="la" x1="160.3" y1="33.1" x2="136.2" y2="56.9"/>
<line class="ln" x1="178" y1="79" x2="178" y2="95"/>
<line class="ln" x1="172.1" y1="36.7" x2="175.4" y2="53.3"/>
<line class="ln" x1="178.7" y1="33.1" x2="202.8" y2="56.9"/>
<circle class="box" cx="110" cy="150" r="13"/>
<text x="110" y="150" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="110" cy="108" r="13"/>
<text x="110" y="108" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="144" cy="108" r="13"/>
<text x="144" y="108" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="127" cy="66" r="13"/>
<text x="127" y="66" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="178" cy="108" r="13"/>
<text x="178" y="108" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="178" cy="66" r="13"/>
<text x="178" y="66" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="box" cx="212" cy="66" r="13"/>
<text x="212" y="66" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="169.5" cy="24" r="13"/>
<text x="169.5" y="24" text-anchor="middle" dominant-baseline="central" class="k">2</text>
</svg>
<figcaption>④ 2 和 4 連起來（紅線），結果是一棵 B₃，共 8 個點，最小值 2 在根</figcaption>
</figure>

最後只剩一棵 $B_3$，因為 ${5+3}=8=1000_2$。每一種度數最多連一次，總共 $O(\lg n)$。

#### 其他操作都靠 union

- **insert**：新的 key 自己當一個只有 $B_0$ 的 heap，跟原本的 heap union。就是計數器**加 1**（[7.0](#u7-0) 的均攤），最壞 $O(\lg n)$，均攤 $O(1)$。
- **extract-min**：最小值一定在某個根，找出來拿掉；它的孩子（倒過來排）自己形成一個 heap，再跟剩下的 union，$O(\lg n)$。完整的例子在下面的 [105 Q5(2)](#ex-105-q5-2)。
- **decrease-key**：把 key 改小以後，跟 binary heap 一樣**往上冒泡**，比父親小就交換：

<figure class="fig">
<svg viewBox="0 0 360 188" role="img" aria-label="decrease-key：左邊是 13 個點那個 heap 裡的 B3，把 14 改成 1。1 比父親 8 小，交換；比 5 小，再交換；比 3 小，再交換，最後 1 到了根。右邊是結果：根 1，路上的 3、5、8 各往下移一層。">
<text x="90" y="12" text-anchor="middle" dominant-baseline="central" class="sm">把 14 改成 1</text>
<line class="la" x1="20" y1="131" x2="20" y2="145"/>
<line class="la" x1="31.9" y1="90" x2="25.1" y2="106"/>
<line class="ln" x1="42.1" y1="90" x2="48.9" y2="106"/>
<line class="la" x1="70" y1="46.9" x2="46.5" y2="69.1"/>
<line class="ln" x1="88" y1="91" x2="88" y2="105"/>
<line class="ln" x1="82.2" y1="50.7" x2="85.3" y2="65.3"/>
<line class="ln" x1="89" y1="46.9" x2="112.5" y2="69.1"/>
<circle class="fa" cx="20" cy="158" r="13"/>
<text x="20" y="158" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="fb" cx="20" cy="118" r="13"/>
<text x="20" y="118" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="54" cy="118" r="13"/>
<text x="54" y="118" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="fb" cx="37" cy="78" r="13"/>
<text x="37" y="78" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="88" cy="118" r="13"/>
<text x="88" y="118" text-anchor="middle" dominant-baseline="central" class="k">17</text>
<circle class="box" cx="88" cy="78" r="13"/>
<text x="88" y="78" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="122" cy="78" r="13"/>
<text x="122" y="78" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="fb" cx="79.5" cy="38" r="13"/>
<text x="79.5" y="38" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<line class="dash" x1="180" y1="20" x2="180" y2="180"/>
<text x="270" y="12" text-anchor="middle" dominant-baseline="central" class="sm">一路往上換到根</text>
<line class="ln" x1="200" y1="131" x2="200" y2="145"/>
<line class="ln" x1="211.9" y1="90" x2="205.1" y2="106"/>
<line class="ln" x1="222.1" y1="90" x2="228.9" y2="106"/>
<line class="ln" x1="250" y1="46.9" x2="226.5" y2="69.1"/>
<line class="ln" x1="268" y1="91" x2="268" y2="105"/>
<line class="ln" x1="262.2" y1="50.7" x2="265.3" y2="65.3"/>
<line class="ln" x1="269" y1="46.9" x2="292.5" y2="69.1"/>
<circle class="box" cx="200" cy="158" r="13"/>
<text x="200" y="158" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="200" cy="118" r="13"/>
<text x="200" y="118" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="box" cx="234" cy="118" r="13"/>
<text x="234" y="118" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<circle class="box" cx="217" cy="78" r="13"/>
<text x="217" y="78" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="268" cy="118" r="13"/>
<text x="268" y="118" text-anchor="middle" dominant-baseline="central" class="k">17</text>
<circle class="box" cx="268" cy="78" r="13"/>
<text x="268" y="78" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="302" cy="78" r="13"/>
<text x="302" y="78" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="fa" cx="259.5" cy="38" r="13"/>
<text x="259.5" y="38" text-anchor="middle" dominant-baseline="central" class="k">1</text>
</svg>
<figcaption>跟 binary heap 一樣「往上冒泡」：比父親小就交換。B_k 的高度是 k ≤ lg n，所以最多換 O(lg n) 次</figcaption>
</figure>

- **delete**：先 decrease-key 成 $-\infty$，它就冒到根；再做一次 extract-min。

| 操作 | binary heap | binomial heap |
|---|---|---|
| insert | $O(\lg n)$ | $O(\lg n)$，均攤 $O(1)$ |
| find-min | $O(1)$ | $O(\lg n)$ |
| extract-min | $O(\lg n)$ | $O(\lg n)$ |
| union | $O(n)$ | $O(\lg n)$ |
| decrease-key | $O(\lg n)$ | $O(\lg n)$ |

<div id="ex-105-q5-2"></div>

!!! example "105 Q5(2)（5%）"
    <div class="en-q" markdown="1">

    5\. **[Hash and Heap: 10%]**

    <div class="dim" markdown="1">

    (1) Supposing that we store $n$ keys in a hash table with size of $n^2$ by a universal hash function, prove that the collision probability is less than 0.5. (5%)

    </div>

    (2) Given a binomial heap below, please show the result of extracting the node with minimum key. (5%)

    <figure class="fig">
    <svg viewBox="0 0 360 244" role="img" aria-label="105 Q5 的 binomial heap：head 指向 40 → 13 → 4 三棵樹。40 底下是 44；13 底下是 31（31 底下 80）和 16；4 底下是 9、19、15、28；9 底下是 11、17、32，11 底下是 14（14 底下 30）和 20，17 底下 41；19 底下是 29（29 底下 45）和 26；15 底下 21。">
    <line class="ln" x1="34" y1="60" x2="34" y2="82"/>
    <line class="ln" x1="76" y1="106" x2="76" y2="128"/>
    <line class="ln" x1="86.5" y1="59.5" x2="79.5" y2="82.5"/>
    <line class="ln" x1="93.5" y1="59.5" x2="100.5" y2="82.5"/>
    <line class="ln" x1="146" y1="198" x2="146" y2="220"/>
    <line class="ln" x1="156.5" y1="151.5" x2="149.5" y2="174.5"/>
    <line class="ln" x1="163.5" y1="151.5" x2="170.5" y2="174.5"/>
    <line class="ln" x1="187.7" y1="103.5" x2="167.3" y2="130.5"/>
    <line class="ln" x1="202" y1="152" x2="202" y2="174"/>
    <line class="ln" x1="196.8" y1="105.9" x2="200.2" y2="128.1"/>
    <line class="ln" x1="202.3" y1="103.5" x2="222.7" y2="130.5"/>
    <line class="ln" x1="258.3" y1="54.4" x2="205.2" y2="87.6"/>
    <line class="ln" x1="258" y1="152" x2="258" y2="174"/>
    <line class="ln" x1="268.5" y1="105.5" x2="261.5" y2="128.5"/>
    <line class="ln" x1="275.5" y1="105.5" x2="282.5" y2="128.5"/>
    <line class="ln" x1="269.4" y1="60" x2="271.1" y2="82"/>
    <line class="ln" x1="314" y1="106" x2="314" y2="128"/>
    <line class="ln" x1="276.9" y1="56.5" x2="305.6" y2="85.5"/>
    <line class="ln" x1="278.7" y1="54.4" x2="331.8" y2="87.6"/>
    <circle class="box" cx="34" cy="94" r="12"/>
    <text x="34" y="94" text-anchor="middle" dominant-baseline="central" class="k">44</text>
    <circle class="box" cx="34" cy="48" r="12"/>
    <text x="34" y="48" text-anchor="middle" dominant-baseline="central" class="k">40</text>
    <circle class="box" cx="76" cy="140" r="12"/>
    <text x="76" y="140" text-anchor="middle" dominant-baseline="central" class="k">80</text>
    <circle class="box" cx="76" cy="94" r="12"/>
    <text x="76" y="94" text-anchor="middle" dominant-baseline="central" class="k">31</text>
    <circle class="box" cx="104" cy="94" r="12"/>
    <text x="104" y="94" text-anchor="middle" dominant-baseline="central" class="k">16</text>
    <circle class="box" cx="90" cy="48" r="12"/>
    <text x="90" y="48" text-anchor="middle" dominant-baseline="central" class="k">13</text>
    <circle class="box" cx="146" cy="232" r="12"/>
    <text x="146" y="232" text-anchor="middle" dominant-baseline="central" class="k">30</text>
    <circle class="box" cx="146" cy="186" r="12"/>
    <text x="146" y="186" text-anchor="middle" dominant-baseline="central" class="k">14</text>
    <circle class="box" cx="174" cy="186" r="12"/>
    <text x="174" y="186" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <circle class="box" cx="160" cy="140" r="12"/>
    <text x="160" y="140" text-anchor="middle" dominant-baseline="central" class="k">11</text>
    <circle class="box" cx="202" cy="186" r="12"/>
    <text x="202" y="186" text-anchor="middle" dominant-baseline="central" class="k">41</text>
    <circle class="box" cx="202" cy="140" r="12"/>
    <text x="202" y="140" text-anchor="middle" dominant-baseline="central" class="k">17</text>
    <circle class="box" cx="230" cy="140" r="12"/>
    <text x="230" y="140" text-anchor="middle" dominant-baseline="central" class="k">32</text>
    <circle class="box" cx="195" cy="94" r="12"/>
    <text x="195" y="94" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <circle class="box" cx="258" cy="186" r="12"/>
    <text x="258" y="186" text-anchor="middle" dominant-baseline="central" class="k">45</text>
    <circle class="box" cx="258" cy="140" r="12"/>
    <text x="258" y="140" text-anchor="middle" dominant-baseline="central" class="k">29</text>
    <circle class="box" cx="286" cy="140" r="12"/>
    <text x="286" y="140" text-anchor="middle" dominant-baseline="central" class="k">26</text>
    <circle class="box" cx="272" cy="94" r="12"/>
    <text x="272" y="94" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <circle class="box" cx="314" cy="140" r="12"/>
    <text x="314" y="140" text-anchor="middle" dominant-baseline="central" class="k">21</text>
    <circle class="box" cx="314" cy="94" r="12"/>
    <text x="314" y="94" text-anchor="middle" dominant-baseline="central" class="k">15</text>
    <circle class="box" cx="342" cy="94" r="12"/>
    <text x="342" y="94" text-anchor="middle" dominant-baseline="central" class="k">28</text>
    <circle class="box" cx="268.5" cy="48" r="12"/>
    <text x="268.5" y="48" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <text x="34" y="9" text-anchor="middle" dominant-baseline="central" class="sm">head</text>
    <line class="arw" x1="34" y1="17" x2="34" y2="28"/>
    <polygon class="ah" points="34,35 30.1,28 37.9,28"/>
    <line class="arw" x1="47" y1="48" x2="70" y2="48"/>
    <polygon class="ah" points="77,48 70,51.9 70,44.1"/>
    <line class="arw" x1="103" y1="48" x2="248.5" y2="48"/>
    <polygon class="ah" points="255.5,48 248.5,51.9 248.5,44.1"/>
    </svg>
    </figure>

    </div>

    **這題在問什麼**　105 Q5 這裡是 (2)：對圖上的 binomial heap 做 extract-min（拿掉 key 最小的節點），畫出結果。head 指向 root list：三棵樹的根 40 → 13 → 4，分別是 $B_1$、$B_2$、$B_4$。(1) 在 [4.2](#ex-105-q5-1)。

    **怎麼解**　三步：

    1. 最小值一定在某一棵樹的根，比較 root list 找出最小的。
    2. 拿掉它，它的孩子倒過來排，自己形成一個 binomial heap。
    3. 這個 heap 跟剩下的樹做 union：照度數排在一起，度數一樣的兩棵連起來（key 小的當根），像二進位加法的進位。

    **詳解**

    **1. 找最小**：40、13、4 裡最小是 **4**。

    **2. 拿掉 4**：它的孩子 9、19、15、28 倒過來排，成為新的 heap：28（$B_0$）、15（$B_1$）、19（$B_2$）、9（$B_3$）。

    **3. union**：兩邊照度數排在一起：28（$B_0$）、40（$B_1$）、15（$B_1$）、13（$B_2$）、19（$B_2$）、9（$B_3$）。

    1. 40、15 都是 $B_1$：15 比較小，40 接到 15 下面，15 變成 $B_2$。
    2. 現在 15、13、19 三棵都是 $B_2$。CLRS 的規則：三棵一樣時留下第一棵（15），連後面兩棵；13 比較小，19 接到 13 下面，13 變成 $B_3$。
    3. 13、9 都是 $B_3$：9 比較小，13 接到 9 下面，9 變成 $B_4$。

    **結果**：head → 28 → 15 → 9。

    <figure class="fig">
    <svg viewBox="0 0 360 244" role="img" aria-label="extract-min 之後：head 指向 28 → 15 → 9。15 底下是 40（40 底下 44）和 21；9 底下是 13、11、17、32；13 底下是 19、31、16，19 底下 29、26，29 底下 45，31 底下 80；11 底下 14、20，14 底下 30；17 底下 41。">
    <line class="ln" x1="76" y1="106" x2="76" y2="128"/>
    <line class="ln" x1="86.5" y1="59.5" x2="79.5" y2="82.5"/>
    <line class="ln" x1="93.5" y1="59.5" x2="100.5" y2="82.5"/>
    <line class="ln" x1="146" y1="198" x2="146" y2="220"/>
    <line class="ln" x1="156.5" y1="151.5" x2="149.5" y2="174.5"/>
    <line class="ln" x1="163.5" y1="151.5" x2="170.5" y2="174.5"/>
    <line class="ln" x1="187.7" y1="103.5" x2="167.3" y2="130.5"/>
    <line class="ln" x1="202" y1="152" x2="202" y2="174"/>
    <line class="ln" x1="196.8" y1="105.9" x2="200.2" y2="128.1"/>
    <line class="ln" x1="202.3" y1="103.5" x2="222.7" y2="130.5"/>
    <line class="ln" x1="258.3" y1="54.4" x2="205.2" y2="87.6"/>
    <line class="ln" x1="258" y1="152" x2="258" y2="174"/>
    <line class="ln" x1="268.5" y1="105.5" x2="261.5" y2="128.5"/>
    <line class="ln" x1="275.5" y1="105.5" x2="282.5" y2="128.5"/>
    <line class="ln" x1="269.4" y1="60" x2="271.1" y2="82"/>
    <line class="ln" x1="314" y1="106" x2="314" y2="128"/>
    <line class="ln" x1="276.9" y1="56.5" x2="305.6" y2="85.5"/>
    <line class="ln" x1="278.7" y1="54.4" x2="331.8" y2="87.6"/>
    <circle class="box" cx="34" cy="48" r="12"/>
    <text x="34" y="48" text-anchor="middle" dominant-baseline="central" class="k">28</text>
    <circle class="box" cx="76" cy="140" r="12"/>
    <text x="76" y="140" text-anchor="middle" dominant-baseline="central" class="k">44</text>
    <circle class="box" cx="76" cy="94" r="12"/>
    <text x="76" y="94" text-anchor="middle" dominant-baseline="central" class="k">40</text>
    <circle class="box" cx="104" cy="94" r="12"/>
    <text x="104" y="94" text-anchor="middle" dominant-baseline="central" class="k">21</text>
    <circle class="box" cx="90" cy="48" r="12"/>
    <text x="90" y="48" text-anchor="middle" dominant-baseline="central" class="k">15</text>
    <circle class="box" cx="146" cy="232" r="12"/>
    <text x="146" y="232" text-anchor="middle" dominant-baseline="central" class="k">45</text>
    <circle class="box" cx="146" cy="186" r="12"/>
    <text x="146" y="186" text-anchor="middle" dominant-baseline="central" class="k">29</text>
    <circle class="box" cx="174" cy="186" r="12"/>
    <text x="174" y="186" text-anchor="middle" dominant-baseline="central" class="k">26</text>
    <circle class="box" cx="160" cy="140" r="12"/>
    <text x="160" y="140" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <circle class="box" cx="202" cy="186" r="12"/>
    <text x="202" y="186" text-anchor="middle" dominant-baseline="central" class="k">80</text>
    <circle class="box" cx="202" cy="140" r="12"/>
    <text x="202" y="140" text-anchor="middle" dominant-baseline="central" class="k">31</text>
    <circle class="box" cx="230" cy="140" r="12"/>
    <text x="230" y="140" text-anchor="middle" dominant-baseline="central" class="k">16</text>
    <circle class="box" cx="195" cy="94" r="12"/>
    <text x="195" y="94" text-anchor="middle" dominant-baseline="central" class="k">13</text>
    <circle class="box" cx="258" cy="186" r="12"/>
    <text x="258" y="186" text-anchor="middle" dominant-baseline="central" class="k">30</text>
    <circle class="box" cx="258" cy="140" r="12"/>
    <text x="258" y="140" text-anchor="middle" dominant-baseline="central" class="k">14</text>
    <circle class="box" cx="286" cy="140" r="12"/>
    <text x="286" y="140" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <circle class="box" cx="272" cy="94" r="12"/>
    <text x="272" y="94" text-anchor="middle" dominant-baseline="central" class="k">11</text>
    <circle class="box" cx="314" cy="140" r="12"/>
    <text x="314" y="140" text-anchor="middle" dominant-baseline="central" class="k">41</text>
    <circle class="box" cx="314" cy="94" r="12"/>
    <text x="314" y="94" text-anchor="middle" dominant-baseline="central" class="k">17</text>
    <circle class="box" cx="342" cy="94" r="12"/>
    <text x="342" y="94" text-anchor="middle" dominant-baseline="central" class="k">32</text>
    <circle class="box" cx="268.5" cy="48" r="12"/>
    <text x="268.5" y="48" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <text x="34" y="9" text-anchor="middle" dominant-baseline="central" class="sm">head</text>
    <line class="arw" x1="34" y1="17" x2="34" y2="28"/>
    <polygon class="ah" points="34,35 30.1,28 37.9,28"/>
    <line class="arw" x1="47" y1="48" x2="70" y2="48"/>
    <polygon class="ah" points="77,48 70,51.9 70,44.1"/>
    <line class="arw" x1="103" y1="48" x2="248.5" y2="48"/>
    <polygon class="ah" points="255.5,48 248.5,51.9 248.5,44.1"/>
    </svg>
    <figcaption>結果：28（B₀）、15（B₂）、9（B₄），共 21 個節點</figcaption>
    </figure>

    剩下 21 個節點，$21=10101_2$，所以結果一定是 $B_0$、$B_2$、$B_4$ 各一棵：28、15、9 剛好是這三種。

<div class="vq" data-qid="v-105-q5-2" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q5(2).** 同樣是 binomial heap 的操作，改成插入一個 key，看要合併（link）幾次。另外 [7.8 考古變化 5](#q-u7-exam-5) 也改自這題。

<div class="en-q" markdown="1">

A binomial heap has 11 nodes and consists of $B_0$ (root 5), $B_1$ (root 3 with a child 8) and $B_3$ (root 1).

(a) Insert a new key 4. Show which trees are linked, and the resulting heap.

(b) In general, how many links does inserting into a binomial heap of $n$ nodes perform?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　插入就是和「只有一個節點的 heap」做 union。兩棵一樣度數的樹要 link：根比較小的當根，另一棵整棵接到它底下，度數加 1。跟二進位加 1 的進位一模一樣。

    **詳解**

    **(a)** 11 ＝ 1011（二進位），有 $B_0$、$B_1$、$B_3$。

    1. 新的 [4] 和 $B_0$ [5] 度數一樣 → link，4 ＜ 5，4 當根：$B_1$（4，孩子 5）。
    2. 現在有兩棵 $B_1$：（4→5）和（3→8）→ link，3 ＜ 4，3 當根：$B_2$（3，孩子 8 和 4，4 底下是 5）。
    3. $B_2$ 和 $B_3$ 度數不同，停。

    一共 **2 次** link，結果是 $B_2$（根 3）和 $B_3$（根 1）；12 ＝ 1100，剛好是這兩棵。

    **(b)** link 的次數等於 $n$ 的二進位**尾端連續的 1** 的個數（加 1 時的進位次數）。最壞是 $O(\lg n)$，例如 $n=2^k-1$；但連續插入時平均每次只要 $O(1)$。

    我用程式照同樣的規則 link 過，結果一樣。

    **答案**：(a) link 2 次，結果是 $B_2$（根 3）和 $B_3$（根 1）；(b) 等於 $n$ 的二進位尾端連續的 1 的個數。

</div>

<div id="ex-103-q10"></div>

!!! example "103 Q10（10%）"
    <div class="en-q" markdown="1">

    10\. **Heaps (10%):**

    (1) (2%) What is a binomial heap?

    (2) (4%) Please explain the two binomial-heap properties.

    (3) (2%) Suppose that two binomial heap $H_1$ and $H_2$ have $n_1$ and $n_2$ nodes, respectively. Then, what is the worst-case running time to unite $H_1$ and $H_2$?

    (4) (2%) What is a Fibonacci heap?

    </div>

    **這題在問什麼**　四小題觀念：(1) 什麼是 binomial heap？(2) 說明 binomial heap 的兩個性質 (3) 兩個 binomial heap $H_1$、$H_2$ 分別有 $n_1$、$n_2$ 個節點，合併（unite）最壞要多久？(4) 什麼是 Fibonacci heap？

    **怎麼解**　(1)、(2) 是上面 binomial heap 的定義和兩個性質；(3) 合併就像二進位加法，看兩邊最多各有幾棵樹；(4) 見 [7.4](#u7-4)。

    **詳解**

    1. **binomial heap**：一群 binomial tree 組成的 heap（每棵樹的節點數都是 2 的次方），特點是兩個 heap 可以很快合併。
    2. **兩個性質**：(a) 每一棵都是 min-heap（父親的 key ≤ 孩子）；(b) 每種度數最多一棵（$B_k$ 最多一棵）。所以 $n$ 個節點時有哪幾棵樹，看 $n$ 的二進位就知道。
    3. **$O(\lg n)$**，$n=n_1+n_2$：每個 heap 最多 $\lfloor\lg n\rfloor+1$ 棵樹，合併時照度數走一遍，度數一樣的連起來（像二進位加法的進位），每次連接 $O(1)$。
    4. **Fibonacci heap**：一群 min-heap 樹，根串成一條 root list，有指標指向最小的根。它很「懶」：插入、合併只是把串列接起來（$O(1)$），整理留到 extract-min 才做；decrease-key 均攤 $O(1)$，適合 Dijkstra、Prim 這種要做很多次 decrease-key 的演算法。

<div class="vq mcq" data-ans="2" data-qid="v-103-q10" markdown="1">

**變化題 103 Q10.** 同樣是 binomial heap 和 Fibonacci heap，改成比較兩種 heap 各操作的時間。另外 [7.8 考古變化 5](#q-u7-exam-5) 也改自這題。

<div class="en-q" markdown="1">

Which operation takes $O(1)$ amortized time in a Fibonacci heap but $O(\lg n)$ worst-case time in a binomial heap?

</div>

1. Extract-min
2. Decrease-key
3. Delete
4. None of them

??? quiz "看答案"
    **怎麼解**　Fibonacci heap 把整理的工作延後：大部分操作只把節點丟到 root list，等到 extract-min 時才一起整理。想想哪個操作只需要「剪下來丟到 root list」。

    **詳解**　答案是 B。Fibonacci heap 的 decrease-key 只要把節點剪下來放到 root list（必要時 cascading cut），amortized $O(1)$；binomial heap 要把變小的 key 一路往上換，$O(\lg n)$。extract-min 和 delete 在兩種 heap 都是 $O(\lg n)$（Fibonacci heap 是 amortized）。另外 insert 和 union 在 Fibonacci heap 也是 $O(1)$，但不在選項裡。

    **答案**：B（decrease-key）。

</div>

### 7.4 Fibonacci heap {#u7-4}

#### 長什麼樣子

<figure class="fig">
<svg viewBox="0 0 360 312" role="img" aria-label="Fibonacci heap：root list 有五棵樹，根依序是 15、4、20、9、31，用虛線串成一圈，min 指標指向最小的根 4。4 的孩子是 8（孩子 12）和 10；20 的孩子 25 被 mark（青綠色）；9 的孩子 13，13 的孩子 18。下面是插入 6 以後：6 直接放進 root list，其他什麼都不動，min 還是 4。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">root list：虛線串起來，最後一棵接回第一棵</text>
<line class="ln" x1="82" y1="105" x2="82" y2="119"/>
<line class="ln" x1="94.7" y1="63.9" x2="87.3" y2="80.1"/>
<line class="ln" x1="105.3" y1="63.9" x2="112.7" y2="80.1"/>
<line class="ln" x1="166" y1="65" x2="166" y2="79"/>
<line class="ln" x1="214" y1="105" x2="214" y2="119"/>
<line class="ln" x1="214" y1="65" x2="214" y2="79"/>
<line class="dash" x1="47" y1="52" x2="87" y2="52"/>
<line class="dash" x1="113" y1="52" x2="153" y2="52"/>
<line class="dash" x1="179" y1="52" x2="201" y2="52"/>
<line class="dash" x1="227" y1="52" x2="249" y2="52"/>
<circle class="box" cx="34" cy="52" r="13"/>
<text x="34" y="52" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="82" cy="132" r="13"/>
<text x="82" y="132" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="82" cy="92" r="13"/>
<text x="82" y="92" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="118" cy="92" r="13"/>
<text x="118" y="92" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="100" cy="52" r="13"/>
<text x="100" y="52" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="fk" cx="166" cy="92" r="13"/>
<text x="166" y="92" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="166" cy="52" r="13"/>
<text x="166" y="52" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="214" cy="132" r="13"/>
<text x="214" y="132" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="214" cy="92" r="13"/>
<text x="214" y="92" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="box" cx="214" cy="52" r="13"/>
<text x="214" y="52" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="262" cy="52" r="13"/>
<text x="262" y="52" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<text x="134" y="26" text-anchor="middle" dominant-baseline="central" class="sm ta">min</text>
<line class="arw-a" x1="122" y1="30" x2="114.1" y2="34.9"/>
<polygon class="ah-a" points="109,38 112.4,32 115.8,37.7"/>
<line class="dash" x1="10" y1="166" x2="350" y2="166"/>
<text x="8" y="180" text-anchor="start" dominant-baseline="central" class="sm">insert(6)：丟進 root list 就好</text>
<line class="ln" x1="70" y1="267" x2="70" y2="281"/>
<line class="ln" x1="81.9" y1="226" x2="75.1" y2="242"/>
<line class="ln" x1="92.1" y1="226" x2="98.9" y2="242"/>
<line class="ln" x1="148" y1="227" x2="148" y2="241"/>
<line class="ln" x1="192" y1="267" x2="192" y2="281"/>
<line class="ln" x1="192" y1="227" x2="192" y2="241"/>
<line class="dash" x1="39" y1="214" x2="74" y2="214"/>
<line class="dash" x1="100" y1="214" x2="135" y2="214"/>
<line class="dash" x1="161" y1="214" x2="179" y2="214"/>
<line class="dash" x1="205" y1="214" x2="223" y2="214"/>
<line class="dash" x1="249" y1="214" x2="267" y2="214"/>
<circle class="box" cx="26" cy="214" r="13"/>
<text x="26" y="214" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="70" cy="294" r="13"/>
<text x="70" y="294" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="70" cy="254" r="13"/>
<text x="70" y="254" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="104" cy="254" r="13"/>
<text x="104" y="254" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="87" cy="214" r="13"/>
<text x="87" y="214" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="fk" cx="148" cy="254" r="13"/>
<text x="148" y="254" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="148" cy="214" r="13"/>
<text x="148" y="214" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="192" cy="294" r="13"/>
<text x="192" y="294" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="192" cy="254" r="13"/>
<text x="192" y="254" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="box" cx="192" cy="214" r="13"/>
<text x="192" y="214" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="236" cy="214" r="13"/>
<text x="236" y="214" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<circle class="fa" cx="280" cy="214" r="13"/>
<text x="280" y="214" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<line class="arw-a" x1="87" y1="196" x2="87" y2="194"/>
<polygon class="ah-a" points="87,200 83.7,194 90.3,194"/>
<text x="91" y="190" text-anchor="start" dominant-baseline="central" class="sm ta">min</text>
</svg>
<figcaption>上：一個 Fibonacci heap，青綠色的 25 被 mark（它當孩子以後失去過一個孩子）。下：insert 只把新節點丟進 root list，O(1)；union 也只是把兩圈 root list 接起來</figcaption>
</figure>

- 一群 min-heap 樹，根串成一圈（root list，雙向環狀串列），有一個 **min 指標**指向最小的根。
- 樹的形狀**沒有限制**（不一定是 binomial tree），也不要求每種度數只有一棵。
- 每個節點有一個 **mark**：它當了別人的孩子以後，**有沒有失去過孩子**。根不需要 mark。

Fibonacci heap 的精神是**能拖就拖**：平常只把樹丟進 root list，不整理；等到 extract-min 不得不找下一個最小值時，才一次整理乾淨。

#### insert、union：串起來就好

- **insert**：新節點自己是一棵樹，丟進 root list；比 min 小就改 min 指標。$O(1)$。
- **union**：兩圈 root list 剪開、接成一圈，min 取兩邊比較小的。$O(1)$。
- **find-min**：看 min 指標，$O(1)$。

#### extract-min：拿掉最小值，再整理（consolidate）

1. 拿掉 min 指的根，**它的孩子全部搬進 root list**（變成根）。
2. **整理**：準備一張表 $A$，$A[d]$ 記住「目前看到的、度數 $d$ 的那棵樹」。照 root list 一棵一棵看：
    - $A[d]$ 是空的 → 把這棵放進 $A[d]$。
    - $A[d]$ 已經有一棵 → 兩棵**連起來**（key 大的根接到 key 小的根下面），度數變 ${d+1}$，$A[d]$ 清空，再拿新的樹去查 $A[d+1]$，直到放得進去為止。
3. 全部看完，表 $A$ 裡的樹就是新的 root list，每種度數最多一棵；從這些根裡找出新的 min。

接著上面的例子（已經插入 6），做一次 extract-min：

<figure class="fig">
<svg viewBox="0 0 360 384" role="img" aria-label="extract-min 第一步：拿掉最小的 4，它的孩子 8（孩子 12）和 10 搬進 root list，root list 變成 15、8、10、20、9、31、6。表 A 是空的。接著一棵一棵看：15 放進 A[0]，8 放進 A[1]；10 是度數 0，跟 A[0] 的 15 連，10 當根，變度數 1，又跟 A[1] 的 8 連，8 當根，變度數 2，放進 A[2]。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">① 拿掉 4，孩子 8、10 搬進 root list</text>
<line class="ln" x1="68" y1="59" x2="68" y2="71"/>
<line class="ln" x1="160" y1="59" x2="160" y2="71"/>
<line class="ln" x1="206" y1="97" x2="206" y2="109"/>
<line class="ln" x1="206" y1="59" x2="206" y2="71"/>
<line class="dash" x1="35" y1="46" x2="55" y2="46"/>
<line class="dash" x1="81" y1="46" x2="101" y2="46"/>
<line class="dash" x1="127" y1="46" x2="147" y2="46"/>
<line class="dash" x1="173" y1="46" x2="193" y2="46"/>
<line class="dash" x1="219" y1="46" x2="239" y2="46"/>
<line class="dash" x1="265" y1="46" x2="285" y2="46"/>
<circle class="box" cx="22" cy="46" r="13"/>
<text x="22" y="46" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="68" cy="84" r="13"/>
<text x="68" y="84" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="fa" cx="68" cy="46" r="13"/>
<text x="68" y="46" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="fa" cx="114" cy="46" r="13"/>
<text x="114" y="46" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="fk" cx="160" cy="84" r="13"/>
<text x="160" y="84" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="160" cy="46" r="13"/>
<text x="160" y="46" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="206" cy="122" r="13"/>
<text x="206" y="122" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="206" cy="84" r="13"/>
<text x="206" y="84" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="box" cx="206" cy="46" r="13"/>
<text x="206" y="46" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="252" cy="46" r="13"/>
<text x="252" y="46" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<circle class="box" cx="298" cy="46" r="13"/>
<text x="298" y="46" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<text x="106" y="158" text-anchor="end" dominant-baseline="central" class="sm">A</text>
<rect class="box" x="112" y="146" width="34" height="24"/>
<text x="129" y="158" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="129" y="180" text-anchor="middle" dominant-baseline="central" class="sm">[0]</text>
<rect class="box" x="146" y="146" width="34" height="24"/>
<text x="163" y="158" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="163" y="180" text-anchor="middle" dominant-baseline="central" class="sm">[1]</text>
<rect class="box" x="180" y="146" width="34" height="24"/>
<text x="197" y="158" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="197" y="180" text-anchor="middle" dominant-baseline="central" class="sm">[2]</text>
<rect class="box" x="214" y="146" width="34" height="24"/>
<text x="231" y="158" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="231" y="180" text-anchor="middle" dominant-baseline="central" class="sm">[3]</text>
<line class="dash" x1="10" y1="196" x2="350" y2="196"/>
<text x="8" y="210" text-anchor="start" dominant-baseline="central" class="sm">② 看完 15、8、10：10＋15 → 度數 1，再＋8 → 度數 2</text>
<line class="ln" x1="32.2" y1="256.1" x2="26.8" y2="269.9"/>
<line class="la" x1="52" y1="295" x2="52" y2="307"/>
<line class="la" x1="41.8" y1="256.1" x2="47.2" y2="269.9"/>
<line class="ln" x1="94" y1="257" x2="94" y2="269"/>
<line class="ln" x1="136" y1="295" x2="136" y2="307"/>
<line class="ln" x1="136" y1="257" x2="136" y2="269"/>
<line class="dash" x1="50" y1="244" x2="81" y2="244"/>
<line class="dash" x1="107" y1="244" x2="123" y2="244"/>
<line class="dash" x1="149" y1="244" x2="165" y2="244"/>
<line class="dash" x1="191" y1="244" x2="207" y2="244"/>
<circle class="box" cx="22" cy="282" r="13"/>
<text x="22" y="282" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="52" cy="320" r="13"/>
<text x="52" y="320" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="52" cy="282" r="13"/>
<text x="52" y="282" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="37" cy="244" r="13"/>
<text x="37" y="244" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="fk" cx="94" cy="282" r="13"/>
<text x="94" y="282" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="94" cy="244" r="13"/>
<text x="94" y="244" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="136" cy="320" r="13"/>
<text x="136" y="320" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="136" cy="282" r="13"/>
<text x="136" y="282" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="box" cx="136" cy="244" r="13"/>
<text x="136" y="244" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="178" cy="244" r="13"/>
<text x="178" y="244" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<circle class="box" cx="220" cy="244" r="13"/>
<text x="220" y="244" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<text x="204" y="312" text-anchor="end" dominant-baseline="central" class="sm">A</text>
<rect class="box" x="210" y="300" width="34" height="24"/>
<text x="227" y="312" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="227" y="334" text-anchor="middle" dominant-baseline="central" class="sm">[0]</text>
<rect class="box" x="244" y="300" width="34" height="24"/>
<text x="261" y="312" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="261" y="334" text-anchor="middle" dominant-baseline="central" class="sm">[1]</text>
<rect class="fa" x="278" y="300" width="34" height="24"/>
<text x="295" y="312" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<text x="295" y="334" text-anchor="middle" dominant-baseline="central" class="sm">[2]</text>
<rect class="box" x="312" y="300" width="34" height="24"/>
<text x="329" y="312" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="329" y="334" text-anchor="middle" dominant-baseline="central" class="sm">[3]</text>
</svg>
<figcaption>表 A[d] 記住「目前看過的、度數 d 的那棵樹」。遇到度數一樣的就連起來（key 小的當根），連完度數加 1，再查一次表</figcaption>
</figure>

<figure class="fig">
<svg viewBox="0 0 360 452" role="img" aria-label="接著看 20：度數 1，放進 A[1]。看 9：度數 1，跟 A[1] 的 20 連，9 當根，度數 2；再跟 A[2] 的 8 連，8 當根，度數 3，放進 A[3]。最後看 31 放進 A[0]，看 6 跟 31 連，6 當根，度數 1，放進 A[1]。結束時 root list 只剩 6（孩子 31）和 8 兩棵，min 指向 6。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">③ 看完 20、9：9＋20 → 度數 2，再＋8 → 度數 3</text>
<line class="ln" x1="68.1" y1="49" x2="49.4" y2="67"/>
<line class="ln" x1="70" y1="89" x2="70" y2="99"/>
<line class="ln" x1="74.8" y1="52.7" x2="72.7" y2="63.3"/>
<line class="ln" x1="100" y1="125" x2="100" y2="135"/>
<line class="ln" x1="110" y1="88" x2="105" y2="100"/>
<line class="ln" x1="130" y1="125" x2="130" y2="135"/>
<line class="la" x1="120" y1="88" x2="125" y2="100"/>
<line class="la" x1="86.9" y1="49" x2="105.6" y2="67"/>
<line class="dash" x1="90.5" y1="40" x2="165" y2="40"/>
<line class="dash" x1="191" y1="40" x2="213" y2="40"/>
<circle class="box" cx="40" cy="76" r="13"/>
<text x="40" y="76" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="70" cy="112" r="13"/>
<text x="70" y="112" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="70" cy="76" r="13"/>
<text x="70" y="76" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="100" cy="148" r="13"/>
<text x="100" y="148" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="100" cy="112" r="13"/>
<text x="100" y="112" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="fk" cx="130" cy="148" r="13"/>
<text x="130" y="148" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="130" cy="112" r="13"/>
<text x="130" y="112" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="115" cy="76" r="13"/>
<text x="115" y="76" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="77.5" cy="40" r="13"/>
<text x="77.5" y="40" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="178" cy="40" r="13"/>
<text x="178" y="40" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<circle class="box" cx="226" cy="40" r="13"/>
<text x="226" y="40" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<text x="106" y="184" text-anchor="end" dominant-baseline="central" class="sm">A</text>
<rect class="box" x="112" y="172" width="34" height="24"/>
<text x="129" y="184" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="129" y="206" text-anchor="middle" dominant-baseline="central" class="sm">[0]</text>
<rect class="box" x="146" y="172" width="34" height="24"/>
<text x="163" y="184" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="163" y="206" text-anchor="middle" dominant-baseline="central" class="sm">[1]</text>
<rect class="box" x="180" y="172" width="34" height="24"/>
<text x="197" y="184" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="197" y="206" text-anchor="middle" dominant-baseline="central" class="sm">[2]</text>
<rect class="fa" x="214" y="172" width="34" height="24"/>
<text x="231" y="184" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<text x="231" y="206" text-anchor="middle" dominant-baseline="central" class="sm">[3]</text>
<line class="dash" x1="10" y1="222" x2="350" y2="222"/>
<text x="8" y="236" text-anchor="start" dominant-baseline="central" class="sm">④ 看完 31、6：6＋31 → 度數 1。整理完，min 改指 6</text>
<line class="la" x1="60" y1="289" x2="60" y2="299"/>
<line class="ln" x1="142.1" y1="285" x2="123.4" y2="303"/>
<line class="ln" x1="144" y1="325" x2="144" y2="335"/>
<line class="ln" x1="148.8" y1="288.7" x2="146.7" y2="299.3"/>
<line class="ln" x1="174" y1="361" x2="174" y2="371"/>
<line class="ln" x1="184" y1="324" x2="179" y2="336"/>
<line class="ln" x1="204" y1="361" x2="204" y2="371"/>
<line class="ln" x1="194" y1="324" x2="199" y2="336"/>
<line class="ln" x1="160.9" y1="285" x2="179.6" y2="303"/>
<line class="dash" x1="73" y1="276" x2="138.5" y2="276"/>
<circle class="box" cx="60" cy="312" r="13"/>
<text x="60" y="312" text-anchor="middle" dominant-baseline="central" class="k">31</text>
<circle class="fc" cx="60" cy="276" r="13"/>
<text x="60" y="276" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="114" cy="312" r="13"/>
<text x="114" y="312" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="144" cy="348" r="13"/>
<text x="144" y="348" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="box" cx="144" cy="312" r="13"/>
<text x="144" y="312" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="174" cy="384" r="13"/>
<text x="174" y="384" text-anchor="middle" dominant-baseline="central" class="k">18</text>
<circle class="box" cx="174" cy="348" r="13"/>
<text x="174" y="348" text-anchor="middle" dominant-baseline="central" class="k">13</text>
<circle class="fk" cx="204" cy="384" r="13"/>
<text x="204" y="384" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="204" cy="348" r="13"/>
<text x="204" y="348" text-anchor="middle" dominant-baseline="central" class="k">20</text>
<circle class="box" cx="189" cy="312" r="13"/>
<text x="189" y="312" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="151.5" cy="276" r="13"/>
<text x="151.5" y="276" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<text x="30" y="252" text-anchor="middle" dominant-baseline="central" class="sm ta">min</text>
<line class="arw-a" x1="38" y1="258" x2="45.4" y2="260.8"/>
<polygon class="ah-a" points="51,263 44.2,263.9 46.6,257.8"/>
<text x="106" y="420" text-anchor="end" dominant-baseline="central" class="sm">A</text>
<rect class="box" x="112" y="408" width="34" height="24"/>
<text x="129" y="420" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="129" y="442" text-anchor="middle" dominant-baseline="central" class="sm">[0]</text>
<rect class="fa" x="146" y="408" width="34" height="24"/>
<text x="163" y="420" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<text x="163" y="442" text-anchor="middle" dominant-baseline="central" class="sm">[1]</text>
<rect class="box" x="180" y="408" width="34" height="24"/>
<text x="197" y="420" text-anchor="middle" dominant-baseline="central" class="k">—</text>
<text x="197" y="442" text-anchor="middle" dominant-baseline="central" class="sm">[2]</text>
<rect class="fa" x="214" y="408" width="34" height="24"/>
<text x="231" y="420" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<text x="231" y="442" text-anchor="middle" dominant-baseline="central" class="sm">[3]</text>
</svg>
<figcaption>整理完，每種度數最多一棵（這裡是度數 1 和 3），root list 從 7 棵變 2 棵。6 比 8 小，所以新的 min 是 6</figcaption>
</figure>

整理的工作量跟 root list 的長度成正比。前面每次 insert 都偷懶多放一棵樹，這筆工作留到整理時一次還；均攤下來 extract-min 是 $O(\lg n)$。

#### decrease-key：剪下來放到 root list

把 x 的 key 改小之後，如果比父親 y 還小（違反 heap 順序）：

1. **cut**：把 x 從 y 剪下來，放到 root list，x 的 mark 清掉。
2. **cascading cut**：看 y——y 是根就停；y 沒被 mark → mark 它（記住它失去過一個孩子）；y 已經被 mark → 把 y 也剪下來放到 root list，再對 y 的父親做同樣的檢查，一路往上。
3. 更新 min 指標。

<figure class="fig">
<svg viewBox="0 0 360 340" role="img" aria-label="cascading cut。上：2 的孩子 6，6 的孩子 12（已 mark），12 的孩子 17（已 mark），17 的孩子 25。把 25 改成 1：1 比父親 17 小，剪下來放進 root list；17 已經 mark，也剪下來；12 已經 mark，也剪下來；6 沒有 mark，把 6 mark 起來，停。下：root list 變成 2、7、1、17、12，min 指向 1，被剪下來的 17、12 的 mark 清掉，6 變成 mark。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">把 25 改成 1（青綠色＝已經 mark）</text>
<line class="da" x1="100" y1="160" x2="95" y2="172"/>
<line class="ln" x1="110" y1="160" x2="115" y2="172"/>
<line class="da" x1="120.6" y1="123" x2="111.9" y2="137"/>
<line class="ln" x1="134.4" y1="123" x2="143.1" y2="137"/>
<line class="da" x1="146.1" y1="86.5" x2="135.2" y2="101.5"/>
<line class="ln" x1="161.4" y1="86.5" x2="172.3" y2="101.5"/>
<line class="ln" x1="173.9" y1="50.2" x2="161.8" y2="65.8"/>
<line class="ln" x1="189.9" y1="50.2" x2="202" y2="65.8"/>
<line class="dash" x1="194.9" y1="40" x2="267" y2="40"/>
<circle class="fa" cx="90" cy="184" r="13"/>
<text x="90" y="184" text-anchor="middle" dominant-baseline="central" class="k">25</text>
<circle class="box" cx="120" cy="184" r="13"/>
<text x="120" y="184" text-anchor="middle" dominant-baseline="central" class="k">21</text>
<circle class="fk" cx="105" cy="148" r="13"/>
<text x="105" y="148" text-anchor="middle" dominant-baseline="central" class="k">17</text>
<circle class="box" cx="150" cy="148" r="13"/>
<text x="150" y="148" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="fk" cx="127.5" cy="112" r="13"/>
<text x="127.5" y="112" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<circle class="box" cx="180" cy="112" r="13"/>
<text x="180" y="112" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="box" cx="153.8" cy="76" r="13"/>
<text x="153.8" y="76" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="210" cy="76" r="13"/>
<text x="210" y="76" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="181.9" cy="40" r="13"/>
<text x="181.9" y="40" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="280" cy="40" r="13"/>
<text x="280" y="40" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<text x="300" y="70" text-anchor="end" dominant-baseline="central" class="sm ta">1 ＜ 17：剪</text>
<text x="300" y="90" text-anchor="end" dominant-baseline="central" class="sm ta">17 有 mark：剪</text>
<text x="300" y="110" text-anchor="end" dominant-baseline="central" class="sm ta">12 有 mark：剪</text>
<text x="300" y="130" text-anchor="end" dominant-baseline="central" class="sm tk">6 沒有 mark：</text>
<text x="300" y="148" text-anchor="end" dominant-baseline="central" class="sm tk">mark 6，停</text>
<line class="dash" x1="10" y1="200" x2="350" y2="200"/>
<text x="8" y="214" text-anchor="start" dominant-baseline="central" class="sm">結果：剪下來的三個都進 root list</text>
<line class="ln" x1="30" y1="305" x2="30" y2="315"/>
<line class="ln" x1="41.4" y1="267.8" x2="35.6" y2="280.2"/>
<line class="ln" x1="52.6" y1="267.8" x2="58.4" y2="280.2"/>
<line class="ln" x1="202" y1="269" x2="202" y2="279"/>
<line class="ln" x1="248" y1="269" x2="248" y2="279"/>
<line class="dash" x1="60" y1="256" x2="97" y2="256"/>
<line class="dash" x1="123" y1="256" x2="143" y2="256"/>
<line class="dash" x1="169" y1="256" x2="189" y2="256"/>
<line class="dash" x1="215" y1="256" x2="235" y2="256"/>
<circle class="box" cx="30" cy="328" r="13"/>
<text x="30" y="328" text-anchor="middle" dominant-baseline="central" class="k">8</text>
<circle class="fk" cx="30" cy="292" r="13"/>
<text x="30" y="292" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<circle class="box" cx="64" cy="292" r="13"/>
<text x="64" y="292" text-anchor="middle" dominant-baseline="central" class="k">9</text>
<circle class="box" cx="47" cy="256" r="13"/>
<text x="47" y="256" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="110" cy="256" r="13"/>
<text x="110" y="256" text-anchor="middle" dominant-baseline="central" class="k">7</text>
<circle class="fa" cx="156" cy="256" r="13"/>
<text x="156" y="256" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="202" cy="292" r="13"/>
<text x="202" y="292" text-anchor="middle" dominant-baseline="central" class="k">21</text>
<circle class="fc" cx="202" cy="256" r="13"/>
<text x="202" y="256" text-anchor="middle" dominant-baseline="central" class="k">17</text>
<circle class="box" cx="248" cy="292" r="13"/>
<text x="248" y="292" text-anchor="middle" dominant-baseline="central" class="k">15</text>
<circle class="fc" cx="248" cy="256" r="13"/>
<text x="248" y="256" text-anchor="middle" dominant-baseline="central" class="k">12</text>
<line class="arw-a" x1="178" y1="234" x2="169.6" y2="241.1"/>
<polygon class="ah-a" points="165,245 167.4,238.6 171.7,243.6"/>
<text x="180" y="230" text-anchor="start" dominant-baseline="central" class="sm ta">min</text>
</svg>
<figcaption>虛線是被剪掉的邊。一個節點當孩子以後第二次失去孩子，就連它也剪掉，一路往上；遇到沒有 mark 的就 mark 它、停下來（根不用 mark）</figcaption>
</figure>

**為什麼要 mark**：一個節點失去兩個孩子就被剪掉，樹才不會變得太稀疏，度數才能保持 $O(\lg n)$。

**delete**：先 decrease-key 成 $-\infty$，再 extract-min，均攤 $O(\lg n)$。

#### 為什麼叫 Fibonacci

可以證明：度數 $k$ 的節點，它的子樹至少有 $F_{k+2}$ 個點（$F$ 是費氏數列 1, 1, 2, 3, 5, 8, …），而 ${F_{k+2}}\ge\phi^k$，$\phi=\frac{1+\sqrt5}2\approx1.618$。所以 $n$ 個點的 heap，度數最多 ${\log_\phi n}=O(\lg n)$，整理用的表 $A$ 只要 $O(\lg n)$ 格。名字就是從這裡來的。

均攤分析用的位能函數是 ${\Phi=t(H)+2m(H)}$：$t$ 是 root list 有幾棵樹，$m$ 是有幾個被 mark 的節點。insert 讓 $t$ 多 1，先存下一點位能，整理時拿來付；cascading cut 每剪掉一個被 mark 的節點，$t$ 多 1、$m$ 少 1，$\Phi$ 淨減 1，剛好付掉這一剪的成本。

| 操作 | binary heap | binomial heap | Fibonacci heap（均攤） |
|---|---|---|---|
| insert | $O(\lg n)$ | $O(\lg n)$ | $O(1)$ |
| find-min | $O(1)$ | $O(\lg n)$ | $O(1)$ |
| extract-min | $O(\lg n)$ | $O(\lg n)$ | $O(\lg n)$ |
| union | $O(n)$ | $O(\lg n)$ | $O(1)$ |
| decrease-key | $O(\lg n)$ | $O(\lg n)$ | $O(1)$ |

Dijkstra、Prim 要做很多次 decrease-key，用 Fibonacci heap 可以做到 ${O(E+V\lg V)}$。

<div id="ex-104-q4-2"></div>

!!! example "104 Q4(2)（5%）"
    <div class="en-q" markdown="1">

    4\. **[Advanced Data Structures: 15%]**

    <div class="dim" markdown="1">

    (1) Please give the five properties of a binomial tree. (5%)

    </div>

    (2) Consider a Fibonacci heap as follows:

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="104 Q4 的 Fibonacci heap：root list 是 9、20、40（虛線）。9 底下是 26、19、25；26 底下是 28 和 48，28 底下是 37；19 底下是 32。20 底下是 23 和 41，23 底下是 54。40 底下是 43。">
    <line class="ln" x1="28" y1="150" x2="28" y2="170"/>
    <line class="ln" x1="42.6" y1="100.9" x2="33.4" y2="123.1"/>
    <line class="ln" x1="53.4" y1="100.9" x2="62.6" y2="123.1"/>
    <line class="ln" x1="87.9" y1="49.7" x2="58.1" y2="78.3"/>
    <line class="ln" x1="108" y1="102" x2="108" y2="122"/>
    <line class="ln" x1="100.9" y1="53.7" x2="105.1" y2="74.3"/>
    <line class="ln" x1="108.1" y1="49.7" x2="137.9" y2="78.3"/>
    <line class="ln" x1="194" y1="102" x2="194" y2="122"/>
    <line class="ln" x1="208.6" y1="52.9" x2="199.4" y2="75.1"/>
    <line class="ln" x1="219.4" y1="52.9" x2="228.6" y2="75.1"/>
    <line class="ln" x1="280" y1="54" x2="280" y2="74"/>
    <circle class="box" cx="28" cy="184" r="14"/>
    <text x="28" y="184" text-anchor="middle" dominant-baseline="central" class="k">37</text>
    <circle class="box" cx="28" cy="136" r="14"/>
    <text x="28" y="136" text-anchor="middle" dominant-baseline="central" class="k">28</text>
    <circle class="box" cx="68" cy="136" r="14"/>
    <text x="68" y="136" text-anchor="middle" dominant-baseline="central" class="k">48</text>
    <circle class="box" cx="48" cy="88" r="14"/>
    <text x="48" y="88" text-anchor="middle" dominant-baseline="central" class="k">26</text>
    <circle class="box" cx="108" cy="136" r="14"/>
    <text x="108" y="136" text-anchor="middle" dominant-baseline="central" class="k">32</text>
    <circle class="box" cx="108" cy="88" r="14"/>
    <text x="108" y="88" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <circle class="box" cx="148" cy="88" r="14"/>
    <text x="148" y="88" text-anchor="middle" dominant-baseline="central" class="k">25</text>
    <circle class="box" cx="98" cy="40" r="14"/>
    <text x="98" y="40" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <circle class="box" cx="194" cy="136" r="14"/>
    <text x="194" y="136" text-anchor="middle" dominant-baseline="central" class="k">54</text>
    <circle class="box" cx="194" cy="88" r="14"/>
    <text x="194" y="88" text-anchor="middle" dominant-baseline="central" class="k">23</text>
    <circle class="box" cx="234" cy="88" r="14"/>
    <text x="234" y="88" text-anchor="middle" dominant-baseline="central" class="k">41</text>
    <circle class="box" cx="214" cy="40" r="14"/>
    <text x="214" y="40" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <circle class="box" cx="280" cy="88" r="14"/>
    <text x="280" y="88" text-anchor="middle" dominant-baseline="central" class="k">43</text>
    <circle class="box" cx="280" cy="40" r="14"/>
    <text x="280" y="40" text-anchor="middle" dominant-baseline="central" class="k">40</text>
    <line class="dash" x1="112" y1="40" x2="200" y2="40"/>
    <line class="dash" x1="228" y1="40" x2="266" y2="40"/>
    </svg>
    </figure>

    The number in each node indicates its key value. Suppose that we decrease key 48 to 17 and then decrease key 37 to 7. Please show the final result of the revised heap. (5%)

    <div class="dim" markdown="1">

    (3) Why does a B-tree can help reduce the cost of disk access? (5%)

    </div>

    </div>

    **這題在問什麼**　104 Q4 這裡是 (2)：圖上是一個 Fibonacci heap，節點裡的數字是 key。先把 48 減成（decrease key）17，再把 37 減成 7，畫出最後的 heap。root list 是 9、20、40（虛線串起來），min 指向 9；圖上沒有被 mark 的節點。(1) 在 [7.3](#ex-104-q4-1)，(3) 在 [7.2](#ex-104-q4-3)。

    **怎麼解**　上面的 decrease-key：改完如果比父親小，就把它剪到 root list（cut）；再看原本的父親：是根就停，沒被 mark 就 mark 它，已經被 mark 就連它也剪掉、繼續往上（cascading cut）。最後更新 min。

    **詳解**

    **48 → 17**：17 比父親 26 小，違反 heap 順序 → 把 17 剪到 root list。26 不是根、還沒被 mark → **mark 26**。

    **37 → 7**：7 比父親 28 小 → 把 7 剪到 root list。28 不是根、還沒被 mark → **mark 28**。7 比原本的 min 9 小，min 改成 **7**。

    **結果**（root list：9、20、40、17、7，min 指向 7）：

    <figure class="fig">
    <svg viewBox="0 0 360 214" role="img" aria-label="結果：root list 是 9、20、40、17、7，min 指向 7。9 底下是 26、19、25，26 底下只剩 28；26 和 28 被 mark。20、40 底下不變。">
    <line class="ln" x1="28" y1="116" x2="28" y2="136"/>
    <line class="ln" x1="59" y1="64.8" x2="37" y2="91.2"/>
    <line class="ln" x1="68" y1="116" x2="68" y2="136"/>
    <line class="ln" x1="68" y1="68" x2="68" y2="88"/>
    <line class="ln" x1="77" y1="64.8" x2="99" y2="91.2"/>
    <line class="ln" x1="154" y1="116" x2="154" y2="136"/>
    <line class="ln" x1="168.6" y1="66.9" x2="159.4" y2="89.1"/>
    <line class="ln" x1="179.4" y1="66.9" x2="188.6" y2="89.1"/>
    <line class="ln" x1="240" y1="68" x2="240" y2="88"/>
    <circle class="fk" cx="28" cy="150" r="14"/>
    <text x="28" y="150" text-anchor="middle" dominant-baseline="central" class="k">28</text>
    <circle class="fk" cx="28" cy="102" r="14"/>
    <text x="28" y="102" text-anchor="middle" dominant-baseline="central" class="k">26</text>
    <circle class="box" cx="68" cy="150" r="14"/>
    <text x="68" y="150" text-anchor="middle" dominant-baseline="central" class="k">32</text>
    <circle class="box" cx="68" cy="102" r="14"/>
    <text x="68" y="102" text-anchor="middle" dominant-baseline="central" class="k">19</text>
    <circle class="box" cx="108" cy="102" r="14"/>
    <text x="108" y="102" text-anchor="middle" dominant-baseline="central" class="k">25</text>
    <circle class="box" cx="68" cy="54" r="14"/>
    <text x="68" y="54" text-anchor="middle" dominant-baseline="central" class="k">9</text>
    <circle class="box" cx="154" cy="150" r="14"/>
    <text x="154" y="150" text-anchor="middle" dominant-baseline="central" class="k">54</text>
    <circle class="box" cx="154" cy="102" r="14"/>
    <text x="154" y="102" text-anchor="middle" dominant-baseline="central" class="k">23</text>
    <circle class="box" cx="194" cy="102" r="14"/>
    <text x="194" y="102" text-anchor="middle" dominant-baseline="central" class="k">41</text>
    <circle class="box" cx="174" cy="54" r="14"/>
    <text x="174" y="54" text-anchor="middle" dominant-baseline="central" class="k">20</text>
    <circle class="box" cx="240" cy="102" r="14"/>
    <text x="240" y="102" text-anchor="middle" dominant-baseline="central" class="k">43</text>
    <circle class="box" cx="240" cy="54" r="14"/>
    <text x="240" y="54" text-anchor="middle" dominant-baseline="central" class="k">40</text>
    <circle class="fa" cx="286" cy="54" r="14"/>
    <text x="286" y="54" text-anchor="middle" dominant-baseline="central" class="k">17</text>
    <circle class="fa" cx="332" cy="54" r="14"/>
    <text x="332" y="54" text-anchor="middle" dominant-baseline="central" class="k">7</text>
    <line class="dash" x1="82" y1="54" x2="160" y2="54"/>
    <line class="dash" x1="188" y1="54" x2="226" y2="54"/>
    <line class="dash" x1="254" y1="54" x2="272" y2="54"/>
    <line class="dash" x1="300" y1="54" x2="318" y2="54"/>
    <text x="332" y="12" text-anchor="middle" dominant-baseline="central" class="sm">min</text>
    <line class="arw-a" x1="332" y1="20" x2="332" y2="32"/>
    <polygon class="ah-a" points="332,39 328.1,32 335.9,32"/>
    </svg>
    <figcaption>紅色是剪到 root list 的 17、7；青綠色是被 mark 的 26、28；min 指向 7</figcaption>
    </figure>

    如果題目的 26 原本就被 mark 了，第一步還會再把 26 也剪到 root list（cascading cut）。

<div class="vq" data-qid="v-104-q4-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q4(2).** 同樣是 Fibonacci heap 的 decrease-key，改成會引發 cascading cut 的情況。

<div class="en-q" markdown="1">

Consider a Fibonacci heap whose root list holds 3 and 10, with the min pointer at 3. Node 3 has the children 6 and 4; node 6 is **marked** and has the children 13 and 7; node 13 has a child 18. No other node is marked.

Decrease key 18 to 2, and then decrease key 7 to 1. After each operation, show the root list, the marked nodes and the min pointer.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　decrease-key 之後，如果新的 key 比父親小，就把它剪下來放到 root list（清掉它的 mark）。接著看父親：父親不是根而且還沒 mark，就 mark 它；父親已經 mark 了，就把父親也剪下來（cascading cut），再看父親的父親，一直往上。

    **詳解**

    **18 → 2**：2 比父親 13 小 → 把 2 剪到 root list。13 不是根、還沒 mark → **mark 13**。2 比原本的 min 3 小，min 改成 **2**。

    - root list：3、10、2；marked：6、13；min → 2。

    **7 → 1**：1 比父親 6 小 → 把 1 剪到 root list。父親 6 **已經 mark** → cascading cut：把 6 也剪到 root list，清掉它的 mark。6 的父親 3 是根，停。min 改成 **1**。

    - root list：3、10、2、1、6；marked：13；min → 1。
    - 3 只剩孩子 4；6 帶著孩子 13 到 root list，13 現在沒有孩子（18 已經被剪走了）。

    mark 的意思是「這個節點已經被剪掉過一個孩子」；再被剪一個，就連它自己一起剪下來，這樣每棵子樹都不會被剪得太稀，Fibonacci heap 的度數才能保持在 $O(\lg n)$。我用程式照 CLRS 的 CUT 和 CASCADING-CUT 做過，過程一樣。

    **答案**：最後 root list 是 3, 10, 2, 1, 6，min 指向 1，只有 13 有 mark。

</div>

### 7.5 treap：BST 加上 heap {#u7-treap}

103 年考過一題 10%：在一棵 treap 上連續插入兩個節點，畫出結果。treap 的規則只有兩條，插入就是「先照 BST 放、再往上轉」，旋轉跟 [AVL tree](#u3-3) 一樣。

#### treap 是什麼？

每個節點有兩個值：**key**（要找的資料）和 **priority**（優先權，通常是隨機抽的數字），寫成 key:priority。

1. **看 key，是一棵 BST**：左子樹的 key 都比較小，右子樹的都比較大。
2. **看 priority，是一個 min-heap**：每個節點的 priority 都比孩子小，所以 priority **最小的在根**。

名字就是 tree ＋ heap。（CLRS 習題 13-4 用 min-heap；有些課本用 max-heap，規則反過來，做法一樣。）

<figure class="fig">
<svg viewBox="0 0 360 158" role="img" aria-label="一棵 treap，每個節點寫成 key:priority。根 C:1；左孩子 A:4，A 的右孩子 B:7；右孩子 E:2，E 的左孩子 D:5。看 key：A &lt; B &lt; C &lt; D &lt; E，是 BST。看 priority：每個節點都比孩子小，1 在最上面，是 min-heap。">
<line class="ln" x1="180" y1="35" x2="60" y2="57"/>
<line class="ln" x1="60" y1="83" x2="120" y2="105"/>
<line class="ln" x1="300" y1="83" x2="240" y2="105"/>
<line class="ln" x1="180" y1="35" x2="300" y2="57"/>
<ellipse class="box" cx="60" cy="70" rx="24" ry="13"/>
<text x="60" y="70" text-anchor="middle" dominant-baseline="central" class="k">A:4</text>
<ellipse class="box" cx="120" cy="118" rx="24" ry="13"/>
<text x="120" y="118" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
<ellipse class="fa" cx="180" cy="22" rx="24" ry="13"/>
<text x="180" y="22" text-anchor="middle" dominant-baseline="central" class="k">C:1</text>
<ellipse class="box" cx="240" cy="118" rx="24" ry="13"/>
<text x="240" y="118" text-anchor="middle" dominant-baseline="central" class="k">D:5</text>
<ellipse class="box" cx="300" cy="70" rx="24" ry="13"/>
<text x="300" y="70" text-anchor="middle" dominant-baseline="central" class="k">E:2</text>
<text x="180" y="150" text-anchor="middle" dominant-baseline="central" class="sm">左右看 key；上下看 priority（越小越上面）</text>
</svg>
<figcaption>treap ＝ tree ＋ heap：key 決定左右，priority 決定上下</figcaption>
</figure>

**為什麼要隨機的 priority**：同一組 key 和 priority，treap 的形狀**只有一種**（priority 最小的當根，比它小的 key 去左邊、大的去右邊，兩邊再各自這樣做）。priority 隨機抽，就好像把 key 用隨機的順序插入 BST，**期望高度 $O(\log n)$**，不會長歪。

#### 插入：先照 BST 放，再往上轉

1. 照 key 走 BST，放在葉子的位置（暫時不管 priority）。
2. 如果它的 priority **比父親小**，違反 heap 的規則，就**旋轉**（[7.1](#u7-rot) 的圖）把它轉上去：
    - 它是父親的**左**孩子 → 在父親**右旋**（right rotation）。
    - 它是父親的**右**孩子 → 在父親**左旋**（left rotation）。
3. 一直轉到父親的 priority 比它小，或它變成根。

**旋轉不會破壞 BST 的順序**：右旋時，x 是 y 的左孩子，x 轉上去、y 變成 x 的右孩子，原本 x 的右子樹（比 x 大、比 y 小）改掛到 y 的左邊。中序走訪的順序完全不變。

#### 刪除：把它轉到下面再拿掉

要刪的節點有兩個孩子時，跟 **priority 比較小的那個孩子**旋轉（讓那個孩子上來當父親，heap 規則才會對），一直轉到它只剩一個孩子或沒有孩子，再直接拿掉。

<div id="ex-103-q8"></div>

!!! example "103 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. **Treap (10%):**

    (1) (5%) Given the following treap, please show the final result after inserting a node (D:9).

    (2) (5%) Following (1), please show the final result after inserting a node (F:2).

    <figure class="fig">
    <svg viewBox="0 0 360 182" role="img" aria-label="103 Q8 的 treap：根 G:4；G 的左孩子 B:7、右孩子 H:5；B 的左孩子 A:10、右孩子 E:23；E 的左孩子 C:25；H 的右孩子 K:65；K 的左孩子 I:73。">
    <line class="ln" x1="180" y1="33" x2="104" y2="53"/>
    <line class="ln" x1="180" y1="33" x2="256" y2="53"/>
    <line class="ln" x1="104" y1="79" x2="52" y2="99"/>
    <line class="ln" x1="104" y1="79" x2="156" y2="99"/>
    <line class="ln" x1="156" y1="125" x2="124" y2="145"/>
    <line class="ln" x1="256" y1="79" x2="308" y2="99"/>
    <line class="ln" x1="308" y1="125" x2="276" y2="145"/>
    <ellipse class="box" cx="180" cy="20" rx="25" ry="13"/>
    <text x="180" y="20" text-anchor="middle" dominant-baseline="central" class="k">G:4</text>
    <ellipse class="box" cx="104" cy="66" rx="25" ry="13"/>
    <text x="104" y="66" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
    <ellipse class="box" cx="256" cy="66" rx="25" ry="13"/>
    <text x="256" y="66" text-anchor="middle" dominant-baseline="central" class="k">H:5</text>
    <ellipse class="box" cx="52" cy="112" rx="25" ry="13"/>
    <text x="52" y="112" text-anchor="middle" dominant-baseline="central" class="k">A:10</text>
    <ellipse class="box" cx="156" cy="112" rx="25" ry="13"/>
    <text x="156" y="112" text-anchor="middle" dominant-baseline="central" class="k">E:23</text>
    <ellipse class="box" cx="308" cy="112" rx="25" ry="13"/>
    <text x="308" y="112" text-anchor="middle" dominant-baseline="central" class="k">K:65</text>
    <ellipse class="box" cx="124" cy="158" rx="25" ry="13"/>
    <text x="124" y="158" text-anchor="middle" dominant-baseline="central" class="k">C:25</text>
    <ellipse class="box" cx="276" cy="158" rx="25" ry="13"/>
    <text x="276" y="158" text-anchor="middle" dominant-baseline="central" class="k">I:73</text>
    </svg>
    </figure>

    </div>

    **這題在問什麼**　treap 的每個節點寫成 key:priority，例如 G:4 的 key 是 G、priority 是 4。圖上的 treap 看 key 是 BST（字母順序），看 priority 是 min-heap（數字小的在上面）。(1) 插入 (D:9)，畫出最後的結果。(2) 接著在 (1) 的結果上插入 (F:2)。

    **怎麼解**　上面的插入法：先照 key 走 BST，放在葉子的位置；priority 比父親小就旋轉上去（它是左孩子就在父親右旋、右孩子就左旋），直到父親的 priority 比它小，或它變成根。

    **詳解**

    **(1) 插入 D:9**

    - **BST 的位置**：D < G 往左 → D > B 往右 → D < E 往左 → D > C 往右，放在 **C 的右孩子**。
    - **第 1 次旋轉**：9 < 25（父親 C），D 是右孩子 → 在 C **左旋**，D 上來，C 變成 D 的左孩子。
    - **第 2 次旋轉**：9 < 23（父親 E），D 是左孩子 → 在 E **右旋**，D 上來，E 變成 D 的右孩子。
    - **停**：9 > 7（父親 B），heap 的規則滿足了。

    <figure class="fig">
    <svg viewBox="0 0 360 382" role="img" aria-label="103 Q8(1) 的過程。先照 key 走 BST：D 放在 C 的右孩子（紅色）。9 比父親 C 的 25 小，D 是右孩子，在 C 左旋，D 上去，C 變成 D 的左孩子。">
    <text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">① 照 key 走 BST：D 放在 C 的右孩子</text>
    <line class="ln" x1="62.7" y1="86" x2="23.6" y2="98"/>
    <line class="ln" x1="219.1" y1="50" x2="62.7" y2="62"/>
    <line class="ln" x1="180" y1="122" x2="101.8" y2="134"/>
    <line class="ln" x1="101.8" y1="158" x2="140.9" y2="170"/>
    <line class="ln" x1="62.7" y1="86" x2="180" y2="98"/>
    <line class="ln" x1="219.1" y1="50" x2="258.2" y2="62"/>
    <line class="ln" x1="336.4" y1="122" x2="297.3" y2="134"/>
    <line class="ln" x1="258.2" y1="86" x2="336.4" y2="98"/>
    <ellipse class="box" cx="23.6" cy="110" rx="20" ry="12"/>
    <text x="23.6" y="110" text-anchor="middle" dominant-baseline="central" class="k">A:10</text>
    <ellipse class="box" cx="62.7" cy="74" rx="20" ry="12"/>
    <text x="62.7" y="74" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
    <ellipse class="box" cx="101.8" cy="146" rx="20" ry="12"/>
    <text x="101.8" y="146" text-anchor="middle" dominant-baseline="central" class="k">C:25</text>
    <ellipse class="fa" cx="140.9" cy="182" rx="20" ry="12"/>
    <text x="140.9" y="182" text-anchor="middle" dominant-baseline="central" class="k">D:9</text>
    <ellipse class="box" cx="180" cy="110" rx="20" ry="12"/>
    <text x="180" y="110" text-anchor="middle" dominant-baseline="central" class="k">E:23</text>
    <ellipse class="box" cx="219.1" cy="38" rx="20" ry="12"/>
    <text x="219.1" y="38" text-anchor="middle" dominant-baseline="central" class="k">G:4</text>
    <ellipse class="box" cx="258.2" cy="74" rx="20" ry="12"/>
    <text x="258.2" y="74" text-anchor="middle" dominant-baseline="central" class="k">H:5</text>
    <ellipse class="box" cx="297.3" cy="146" rx="20" ry="12"/>
    <text x="297.3" y="146" text-anchor="middle" dominant-baseline="central" class="k">I:73</text>
    <ellipse class="box" cx="336.4" cy="110" rx="20" ry="12"/>
    <text x="336.4" y="110" text-anchor="middle" dominant-baseline="central" class="k">K:65</text>
    <line class="dash" x1="10" y1="192" x2="350" y2="192"/>
    <text x="8" y="206" text-anchor="start" dominant-baseline="central" class="sm">② 9 ＜ 25（父親 C）：D 是右孩子，在 C 左旋</text>
    <line class="ln" x1="62.7" y1="280" x2="23.6" y2="292"/>
    <line class="ln" x1="219.1" y1="244" x2="62.7" y2="256"/>
    <line class="ln" x1="140.9" y1="352" x2="101.8" y2="364"/>
    <line class="ln" x1="180" y1="316" x2="140.9" y2="328"/>
    <line class="ln" x1="62.7" y1="280" x2="180" y2="292"/>
    <line class="ln" x1="219.1" y1="244" x2="258.2" y2="256"/>
    <line class="ln" x1="336.4" y1="316" x2="297.3" y2="328"/>
    <line class="ln" x1="258.2" y1="280" x2="336.4" y2="292"/>
    <ellipse class="box" cx="23.6" cy="304" rx="20" ry="12"/>
    <text x="23.6" y="304" text-anchor="middle" dominant-baseline="central" class="k">A:10</text>
    <ellipse class="box" cx="62.7" cy="268" rx="20" ry="12"/>
    <text x="62.7" y="268" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
    <ellipse class="box" cx="101.8" cy="376" rx="20" ry="12"/>
    <text x="101.8" y="376" text-anchor="middle" dominant-baseline="central" class="k">C:25</text>
    <ellipse class="fa" cx="140.9" cy="340" rx="20" ry="12"/>
    <text x="140.9" y="340" text-anchor="middle" dominant-baseline="central" class="k">D:9</text>
    <ellipse class="box" cx="180" cy="304" rx="20" ry="12"/>
    <text x="180" y="304" text-anchor="middle" dominant-baseline="central" class="k">E:23</text>
    <ellipse class="box" cx="219.1" cy="232" rx="20" ry="12"/>
    <text x="219.1" y="232" text-anchor="middle" dominant-baseline="central" class="k">G:4</text>
    <ellipse class="box" cx="258.2" cy="268" rx="20" ry="12"/>
    <text x="258.2" y="268" text-anchor="middle" dominant-baseline="central" class="k">H:5</text>
    <ellipse class="box" cx="297.3" cy="340" rx="20" ry="12"/>
    <text x="297.3" y="340" text-anchor="middle" dominant-baseline="central" class="k">I:73</text>
    <ellipse class="box" cx="336.4" cy="304" rx="20" ry="12"/>
    <text x="336.4" y="304" text-anchor="middle" dominant-baseline="central" class="k">K:65</text>
    </svg>
    <figcaption>② 之後 9 還是比父親 E 的 23 小，D 是左孩子，在 E 右旋，就是下面 (1) 的答案</figcaption>
    </figure>

    <figure class="fig">
    <svg viewBox="0 0 360 182" role="img" aria-label="插入 D:9 之後：B:7 的右孩子變成 D:9，D 的左孩子 C:25、右孩子 E:23；其他不變。">
    <line class="ln" x1="180" y1="33" x2="100" y2="53"/>
    <line class="ln" x1="180" y1="33" x2="256" y2="53"/>
    <line class="ln" x1="100" y1="79" x2="44" y2="99"/>
    <line class="ln" x1="100" y1="79" x2="156" y2="99"/>
    <line class="ln" x1="156" y1="125" x2="124" y2="145"/>
    <line class="ln" x1="156" y1="125" x2="188" y2="145"/>
    <line class="ln" x1="256" y1="79" x2="308" y2="99"/>
    <line class="ln" x1="308" y1="125" x2="276" y2="145"/>
    <ellipse class="box" cx="180" cy="20" rx="25" ry="13"/>
    <text x="180" y="20" text-anchor="middle" dominant-baseline="central" class="k">G:4</text>
    <ellipse class="box" cx="100" cy="66" rx="25" ry="13"/>
    <text x="100" y="66" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
    <ellipse class="box" cx="256" cy="66" rx="25" ry="13"/>
    <text x="256" y="66" text-anchor="middle" dominant-baseline="central" class="k">H:5</text>
    <ellipse class="box" cx="44" cy="112" rx="25" ry="13"/>
    <text x="44" y="112" text-anchor="middle" dominant-baseline="central" class="k">A:10</text>
    <ellipse class="fa" cx="156" cy="112" rx="25" ry="13"/>
    <text x="156" y="112" text-anchor="middle" dominant-baseline="central" class="k">D:9</text>
    <ellipse class="box" cx="308" cy="112" rx="25" ry="13"/>
    <text x="308" y="112" text-anchor="middle" dominant-baseline="central" class="k">K:65</text>
    <ellipse class="box" cx="124" cy="158" rx="25" ry="13"/>
    <text x="124" y="158" text-anchor="middle" dominant-baseline="central" class="k">C:25</text>
    <ellipse class="box" cx="188" cy="158" rx="25" ry="13"/>
    <text x="188" y="158" text-anchor="middle" dominant-baseline="central" class="k">E:23</text>
    <ellipse class="box" cx="276" cy="158" rx="25" ry="13"/>
    <text x="276" y="158" text-anchor="middle" dominant-baseline="central" class="k">I:73</text>
    </svg>
    <figcaption>(1) 插入 D:9 之後</figcaption>
    </figure>

    **(2) 插入 F:2**

    - **BST 的位置**：F < G 往左 → F > B 往右 → F > D 往右 → F > E 往右，放在 **E 的右孩子**。
    - **一路轉上去**（2 比每個祖先的 priority 都小）：

    1. 父親 E:23，F 是右孩子 → 在 E 左旋，E 變成 F 的左孩子。
    2. 父親 D:9，F 是右孩子 → 在 D 左旋，D 變成 F 的左孩子，F 原本的左子樹（E）改掛到 D 的右邊。
    3. 父親 B:7，F 是右孩子 → 在 B 左旋，B 變成 F 的左孩子，D 改掛到 B 的右邊。
    4. 父親 G:4，F 是左孩子 → 在 G 右旋，F 變成根，G 變成 F 的右孩子。

    <figure class="fig">
    <svg viewBox="0 0 360 228" role="img" aria-label="插入 F:2 之後：F:2 是根；左孩子 B:7（A:10、D:9，D 底下 C:25、E:23）；右孩子 G:4，G 的右孩子 H:5，H 的右孩子 K:65，K 的左孩子 I:73。">
    <line class="ln" x1="160" y1="33" x2="88" y2="53"/>
    <line class="ln" x1="160" y1="33" x2="236" y2="53"/>
    <line class="ln" x1="88" y1="79" x2="36" y2="99"/>
    <line class="ln" x1="88" y1="79" x2="140" y2="99"/>
    <line class="ln" x1="140" y1="125" x2="108" y2="145"/>
    <line class="ln" x1="140" y1="125" x2="172" y2="145"/>
    <line class="ln" x1="236" y1="79" x2="282" y2="99"/>
    <line class="ln" x1="282" y1="125" x2="318" y2="145"/>
    <line class="ln" x1="318" y1="171" x2="286" y2="191"/>
    <ellipse class="fa" cx="160" cy="20" rx="25" ry="13"/>
    <text x="160" y="20" text-anchor="middle" dominant-baseline="central" class="k">F:2</text>
    <ellipse class="box" cx="88" cy="66" rx="25" ry="13"/>
    <text x="88" y="66" text-anchor="middle" dominant-baseline="central" class="k">B:7</text>
    <ellipse class="box" cx="236" cy="66" rx="25" ry="13"/>
    <text x="236" y="66" text-anchor="middle" dominant-baseline="central" class="k">G:4</text>
    <ellipse class="box" cx="36" cy="112" rx="25" ry="13"/>
    <text x="36" y="112" text-anchor="middle" dominant-baseline="central" class="k">A:10</text>
    <ellipse class="box" cx="140" cy="112" rx="25" ry="13"/>
    <text x="140" y="112" text-anchor="middle" dominant-baseline="central" class="k">D:9</text>
    <ellipse class="box" cx="282" cy="112" rx="25" ry="13"/>
    <text x="282" y="112" text-anchor="middle" dominant-baseline="central" class="k">H:5</text>
    <ellipse class="box" cx="108" cy="158" rx="25" ry="13"/>
    <text x="108" y="158" text-anchor="middle" dominant-baseline="central" class="k">C:25</text>
    <ellipse class="box" cx="172" cy="158" rx="25" ry="13"/>
    <text x="172" y="158" text-anchor="middle" dominant-baseline="central" class="k">E:23</text>
    <ellipse class="box" cx="318" cy="158" rx="25" ry="13"/>
    <text x="318" y="158" text-anchor="middle" dominant-baseline="central" class="k">K:65</text>
    <ellipse class="box" cx="286" cy="204" rx="25" ry="13"/>
    <text x="286" y="204" text-anchor="middle" dominant-baseline="central" class="k">I:73</text>
    </svg>
    <figcaption>(2) 插入 F:2 之後：F 一路轉成根</figcaption>
    </figure>

    最後的樹，中序走訪是 A、B、C、D、E、F、G、H、I、K，照字母排好（BST 的規則還在）；每個節點的 priority 都比孩子小（heap 的規則也在）。

<div class="vq" data-qid="v-103-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q8.** 同樣是 treap 的插入和旋轉，改成從空的 treap 一個一個插入。另外 [7.8 考古變化 6](#q-u7-exam-6) 也改自這題。

<div class="en-q" markdown="1">

Insert the following (key : priority) pairs, in this order, into an empty treap, where a smaller number means a higher priority (the node with the smallest number is at the root): M:5, D:8, S:3, B:9, P:1, E:4. Show the treap after P:1 is inserted and the final treap, and list the rotations performed.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣：先照 key 用 BST 的方法放到葉子，再看 priority：比父親小（優先順序比較高）就往上轉。新節點是左孩子就對父親右旋，是右孩子就左旋，一直轉到父親的數字比它小為止。

    **詳解**

    - **M:5**：根。
    - **D:8**：M 的左孩子，8 ＞ 5，不用轉。
    - **S:3**：M 的右孩子，3 ＜ 5 → 對 M **左旋**，S 變成根，M（帶著 D）變成 S 的左孩子。
    - **B:9**：S → M → D → 左邊，9 ＞ 8，不用轉。
    - **P:1**：S → 左邊 M → 右邊，放在 M 的右孩子。1 ＜ 5 → 對 M **左旋**，P 上來；1 ＜ 3 → 對 S **右旋**，P 變成根：

    ```text
            P:1
           /   \
         M:5   S:3
         /
       D:8
       /
     B:9
    ```

    - **E:4**：P → 左邊 M → 左邊 D → 右邊，放在 D 的右孩子。4 ＜ 8 → 對 D **左旋**，E 上來，D（帶著 B）變成 E 的左孩子；4 ＜ 5 → 對 M **右旋**，E 再上來，M 變成 E 的右孩子；4 ＞ 1，停：

    ```text
             P:1
            /   \
         E:4     S:3
         /  \
       D:8  M:5
       /
     B:9
    ```

    轉完之後，key 照中序是 B D E M P S，還是合法的 BST；每個節點的數字都比孩子小，是合法的 heap。我用程式照同樣的規則插入，旋轉的順序和最後的樹都一樣。

    **答案**：插入 P:1 時對 M 左旋、對 S 右旋，P:1 變成根（左 M:5、右 S:3）；插入 E:4 時對 D 左旋、對 M 右旋，最後是 P:1，左 E:4（左 D:8、右 M:5，D 的左孩子 B:9），右 S:3。

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 用 min-heap 規則的 treap，根是哪一個節點？

1. key 最小的
2. priority 最小的
3. key 在中間的（中位數）
4. 最早插入的

??? quiz "看解析"
    **B**。heap 規則讓每個節點的 priority 都比孩子小，所以整棵樹 priority 最小的在最上面。key 只決定左右（BST）。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 依序插入 (5:30)、(2:10)、(8:20)、(1:40)、(9:5)，最後的根是？

1. 5:30
2. 2:10
3. 8:20
4. 9:5

??? quiz "看解析"
    **D**。priority 最小的是 5，根一定是 9:5，不用一步一步插。

    一步一步做也可以驗算：插入 2:10 後轉成根（右孩子 5:30）；8:20 放在 5 的右邊、比 30 小，轉上去變成 2 的右孩子；1:40 放在 2 的左邊，不用轉；9:5 放在 8 的右邊，連轉兩次變成根。最後 9:5 的左孩子是 2:10，2 的左邊是 1、右邊是 8，8 的左邊是 5。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 插入時，新節點是父親的**右**孩子而且 priority 比父親小，要怎麼轉？

1. 在父親左旋
2. 在父親右旋
3. 在祖父右旋
4. 不用轉，交換兩個節點的 priority

??? quiz "看解析"
    **A**。右孩子要上來，就是左旋（父親往左下掉）。D 錯：priority 是跟著節點走的，交換 priority 會讓 key 和 priority 的配對亂掉。

</div>

**W-1.** 從 103 Q8 最後那棵樹（根是 F:2）把 F 刪掉，畫出結果。跟插入 F 之前的樹比較，你發現什麼？

??? quiz "看參考答案"
    **步驟**：F 有兩個孩子 B:7 和 G:4，跟 priority **比較小的 G** 旋轉：在 F 左旋，G 變成根，F 變成 G 的左孩子。F 現在只剩左孩子 B，直接把 F 拿掉，B 接上 G 的左邊。

    ```text
    G:4
    +-- L B:7
    |   +-- L A:10
    |   `-- R D:9
    |       +-- L C:25
    |       `-- R E:23
    `-- R H:5
        `-- R K:65
            `-- L I:73
    ```

    **發現**：跟插入 F 之前（(1) 的答案）一模一樣。因為同一組 key 和 priority 的 treap 只有一種形狀，刪掉 F 之後，剩下的節點就只能排成那個樣子。

### 7.6 觀念小考 {#u7-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 下面哪一種情況違反紅黑樹的規則？

1. 黑色節點的孩子是黑色
2. 紅色節點的孩子是紅色
3. 根是黑色
4. 紅色節點有兩個黑色的孩子

??? quiz "看解析"
    **B**。性質 4：紅色節點的孩子都要是黑色，不能有兩個紅色連在一起。黑色連黑色是可以的。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 有 15 個內部節點的紅黑樹，高度最多是多少（照定理的上界）？

1. 4
2. 15
3. 6
4. 8

??? quiz "看解析"
    **D**。$h\le2\lg(15+1)=2\times4=8$。A 是完全平衡時的高度，紅黑樹沒有那麼嚴格。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** minimum degree $t=4$ 的 B-tree，根以外的節點最少、最多各放幾個 key？

1. 3 到 7
2. 4 到 8
3. 2 到 7
4. 3 到 8

??? quiz "看解析"
    **A**。最少 $t-1=3$、最多 $2t-1=7$。孩子數是 key 數加 1：4 到 8 個孩子（B 是孩子數）。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 22 個節點的 binomial heap，由哪幾棵 binomial tree 組成？

1. $B_4$、$B_3$
2. $B_3$、$B_2$、$B_1$
3. $B_4$、$B_2$、$B_1$
4. $B_4$、$B_1$、$B_0$

??? quiz "看解析"
    **C**。$22=10110_2=16+4+2$，每個 1 對應一棵 $B_k$（$2^k$ 個點）：$B_4$、$B_2$、$B_1$。每種度數最多一棵，所以樹的組合是唯一的。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** Fibonacci heap 的 decrease-key 為什麼均攤只要 $O(1)$？

1. 它不用維持 heap 的順序
2. 只把節點剪到 root list，整理留到 extract-min 再做；cascading cut 的總次數被 mark 限制住
3. 它用陣列存，可以直接改
4. 它只允許每次減 1

??? quiz "看解析"
    **B**。一般情況只剪一刀；連鎖剪下去的節點都是之前被 mark 過的，每次 mark 只付一次錢，所以平均下來每次 decrease-key 是常數。heap 順序（A）還是要維持，剪到 root list 就是為了不違反它。

</div>

**W-1.** $t=2$（2-3-4 tree），依序插入 10、20、30、40、50、60 到空的 B-tree（CLRS 的做法：往下走遇到滿的就先切），畫出最後的樹。

??? quiz "看參考答案"
    - **10、20、30**：都放在根，[10 20 30]，滿了（$2t-1=3$）。
    - **插入 40**：根滿了先切，20 上去變成新根，左 [10]、右 [30]；40 放進 [30] → [30 40]。
    - **插入 50**：[30 40] 沒滿，放進去 → [30 40 50]。
    - **插入 60**：往右走，[30 40 50] 滿了先切，40 上去 → 根 [20 40]，孩子 [10]、[30]、[50]；60 放進 [50]。

    ```text
    [20 40]
    +-- [10]
    +-- [30]
    `-- [50 60]
    ```

    我用程式照 CLRS 的插入演算法跑過，結果一樣。

**W-2.** 一個 binomial heap 有 3 個節點、另一個有 5 個，合併之後是哪幾棵樹？用二進位加法說明。

??? quiz "看參考答案"
    $3=011_2$（$B_1$、$B_0$）、$5=101_2$（$B_2$、$B_0$）。照度數由小到大合併：

    - **$B_0$**：兩邊各一棵，連成一棵 $B_1$（進位）。
    - **$B_1$**：原本的 $B_1$ ＋ 進位的 $B_1$，連成 $B_2$（進位）。
    - **$B_2$**：原本的 $B_2$ ＋ 進位的 $B_2$，連成 $B_3$。

    結果只有一棵 **$B_3$**，跟 $011+101=1000_2$（8）一樣。

### 7.7 換數字練習 {#u7-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：B-tree 依序插入

**做法**：滿的節點有 $2t-1$ 個 key；往下走時遇到就先切開，中間的 key 搬到父親，根被切開時樹長高一層（[7.2](#u7-2)）。

**P-1.** minimum degree $t=2$ 的 B-tree，從空樹開始依序插入 1, 2, 3, 4, 5, 6, 7, 8, 9, 10（照 CLRS：往下走時遇到滿的節點就先切開）。畫出最後的樹，過程中切開了幾次？

??? quiz "看完整解答"
    - **每個節點最多 3 個 key**：$2t-1=3$；往下走時遇到滿的節點就先切開，中間的 key 往上搬。
    - **插入 4 時切開 1 次**：往上搬的是 2。
    - **插入 6 時切開 1 次**：往上搬的是 4。
    - **插入 8 時切開 1 次**：往上搬的是 6。
    - **插入 9 時切開 1 次**：往上搬的是 4。
    - **插入 10 時切開 1 次**：往上搬的是 8。

    最後的樹：

    ```text
    [4]
    +-- [2]
    |   +-- [1]
    |   `-- [3]
    `-- [6 8]
        +-- [5]
        +-- [7]
        `-- [9 10]
    ```

    **答案**：共切開 **5** 次，樹高 2（根在第 0 層）。我用程式照 CLRS 的插入演算法跑過，也檢查了每個節點的 key 數和葉子都在同一層。


**P-2.** minimum degree $t=2$ 的 B-tree，從空樹開始依序插入 F, S, Q, K, C, L, H, T, V, W, M, R（照 CLRS：往下走時遇到滿的節點就先切開）。畫出最後的樹，過程中切開了幾次？

??? quiz "看完整解答"
    - **每個節點最多 3 個 key**：$2t-1=3$；往下走時遇到滿的節點就先切開，中間的 key 往上搬。
    - **插入 K 時切開 1 次**：往上搬的是 Q。
    - **插入 L 時切開 1 次**：往上搬的是 F。
    - **插入 W 時切開 1 次**：往上搬的是 T。
    - **插入 M 時切開 2 次**：往上搬的依序是 Q、K。

    最後的樹：

    ```text
    [Q]
    +-- [F K]
    |   +-- [C]
    |   +-- [H]
    |   `-- [L M]
    `-- [T]
        +-- [R S]
        `-- [V W]
    ```

    **答案**：共切開 **5** 次，樹高 2（根在第 0 層）。我用程式照 CLRS 的插入演算法跑過，也檢查了每個節點的 key 數和葉子都在同一層。


**P-3.** minimum degree $t=3$ 的 B-tree，從空樹開始依序插入 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120（照 CLRS：往下走時遇到滿的節點就先切開）。畫出最後的樹，過程中切開了幾次？

??? quiz "看完整解答"
    - **每個節點最多 5 個 key**：$2t-1=5$；往下走時遇到滿的節點就先切開，中間的 key 往上搬。
    - **插入 60 時切開 1 次**：往上搬的是 30。
    - **插入 90 時切開 1 次**：往上搬的是 60。
    - **插入 120 時切開 1 次**：往上搬的是 90。

    最後的樹：

    ```text
    [30 60 90]
    +-- [10 20]
    +-- [40 50]
    +-- [70 80]
    `-- [100 110 120]
    ```

    **答案**：共切開 **3** 次，樹高 1（根在第 0 層）。我用程式照 CLRS 的插入演算法跑過，也檢查了每個節點的 key 數和葉子都在同一層。


**P-4.** minimum degree $t=3$ 的 B-tree，從空樹開始依序插入 C, N, G, A, H, E, K, Q, M, F, W, L, T（照 CLRS：往下走時遇到滿的節點就先切開）。畫出最後的樹，過程中切開了幾次？

??? quiz "看完整解答"
    - **每個節點最多 5 個 key**：$2t-1=5$；往下走時遇到滿的節點就先切開，中間的 key 往上搬。
    - **插入 E 時切開 1 次**：往上搬的是 G。
    - **插入 W 時切開 1 次**：往上搬的是 M。

    最後的樹：

    ```text
    [G M]
    +-- [A C E F]
    +-- [H K L]
    `-- [N Q T W]
    ```

    **答案**：共切開 **2** 次，樹高 1（根在第 0 層）。我用程式照 CLRS 的插入演算法跑過，也檢查了每個節點的 key 數和葉子都在同一層。


**P-5.** minimum degree $t=2$ 的 B-tree，從空樹開始依序插入 50, 20, 70, 10, 30, 60, 80, 25, 35, 5（照 CLRS：往下走時遇到滿的節點就先切開）。畫出最後的樹，過程中切開了幾次？

??? quiz "看完整解答"
    - **每個節點最多 3 個 key**：$2t-1=3$；往下走時遇到滿的節點就先切開，中間的 key 往上搬。
    - **插入 10 時切開 1 次**：往上搬的是 50。
    - **插入 25 時切開 1 次**：往上搬的是 20。

    最後的樹：

    ```text
    [20 50]
    +-- [5 10]
    +-- [25 30 35]
    `-- [60 70 80]
    ```

    **答案**：共切開 **2** 次，樹高 1（根在第 0 層）。我用程式照 CLRS 的插入演算法跑過，也檢查了每個節點的 key 數和葉子都在同一層。


#### 題型二：binomial heap 的形狀

**做法**：n 個節點的 heap 有哪些樹看 n 的二進位；union 就是二進位加法，每次進位連一次（[7.3](#u7-3)）。

**P-6.** 13 個節點的 binomial heap 由哪幾棵 binomial tree 組成？共幾棵？最高的那棵高度多少？

??? quiz "看完整解答"
    - **看二進位**：13 ＝ 1101₂。
    - **組成**：$B_3$、$B_2$、$B_0$，大小 8 ＋ 4 ＋ 1，加起來 13 ✓
    - **答案**：共 **3** 棵（二進位裡 1 的個數）；最高的是 $B_3$，高度 **3**。


**P-7.** 22 個節點的 binomial heap 由哪幾棵 binomial tree 組成？共幾棵？最高的那棵高度多少？

??? quiz "看完整解答"
    - **看二進位**：22 ＝ 10110₂。
    - **組成**：$B_4$、$B_2$、$B_1$，大小 16 ＋ 4 ＋ 2，加起來 22 ✓
    - **答案**：共 **3** 棵（二進位裡 1 的個數）；最高的是 $B_4$，高度 **4**。


**P-8.** 31 個節點的 binomial heap 由哪幾棵 binomial tree 組成？共幾棵？最高的那棵高度多少？

??? quiz "看完整解答"
    - **看二進位**：31 ＝ 11111₂。
    - **組成**：$B_4$、$B_3$、$B_2$、$B_1$、$B_0$，大小 16 ＋ 8 ＋ 4 ＋ 2 ＋ 1，加起來 31 ✓
    - **答案**：共 **5** 棵（二進位裡 1 的個數）；最高的是 $B_4$，高度 **4**。


**P-9.** 把 13 個節點和 7 個節點的兩個 binomial heap 合併（union）。結果由哪幾棵樹組成？過程中做了幾次「兩棵一樣大的樹連成一棵」？

??? quiz "看完整解答"
    - **像二進位加法**：1101₂ ＋ 111₂ ＝ 10100₂，每次進位就是把兩棵 $B_k$ 連成一棵 $B_{k+1}$。
    - **結果**：$B_4$、$B_2$。
    - **答案**：連了 **4** 次（進位的次數）。


**P-10.** 把 15 個節點和 1 個節點的兩個 binomial heap 合併（union）。結果由哪幾棵樹組成？過程中做了幾次「兩棵一樣大的樹連成一棵」？

??? quiz "看完整解答"
    - **像二進位加法**：1111₂ ＋ 1₂ ＝ 10000₂，每次進位就是把兩棵 $B_k$ 連成一棵 $B_{k+1}$。
    - **結果**：$B_4$。
    - **答案**：連了 **4** 次（進位的次數）。


#### 題型三：紅黑樹插入（CLRS）

**做法**：新節點塗紅；父親也是紅時看叔叔：叔叔紅（case 1）→ 父親、叔叔改黑，祖父改紅，往上看；叔叔黑 → 內側先轉成外側（case 2），再對祖父旋轉、交換顏色（case 3）。最後根塗黑（[7.1](#u7-1)）。

**P-11.** 從空的紅黑樹開始，照 CLRS 的方法依序插入 10, 20, 30, 15, 25, 5。寫出每一次插入是哪一種情況，畫出最後的樹（標出顏色）。

??? quiz "看完整解答"
    - **插入 10**：樹是空的，10 當根，塗黑。
    - **插入 20**：接在 10 的右邊，塗紅；父親 10 是黑色，不用調整。
    - **插入 30**：接在 20 的右邊，塗紅；父親 20 也是紅色，要調整。叔叔（NIL）是黑色，30 在外側（case 3）：20 改黑、10 改紅，對 10 左旋。
    - **插入 15**：接在 10 的右邊，塗紅；父親 10 也是紅色，要調整。叔叔 30 是紅色（case 1）：10、30 改黑，祖父 20 改紅，接著看 20。根 20 變成紅色了，改回黑色。
    - **插入 25**：接在 30 的左邊，塗紅；父親 30 是黑色，不用調整。
    - **插入 5**：接在 10 的左邊，塗紅；父親 10 是黑色，不用調整。

    最後的樹（B 黑、R 紅）：

    ```text
    20(B)
    +-- L 10(B)
    |   +-- L 5(R)
    |   `-- R 15(R)
    `-- R 30(B)
        `-- L 25(R)
    ```

    **答案**：共旋轉 **1** 次；根的 black-height 是 2（不算 NIL），每條路徑上的黑色節點一樣多、沒有連續的紅色。我用程式照 CLRS 的 RB-INSERT 跑過，也檢查了五個性質。


**P-12.** 從空的紅黑樹開始，照 CLRS 的方法依序插入 41, 38, 31, 12, 19, 8。寫出每一次插入是哪一種情況，畫出最後的樹（標出顏色）。

??? quiz "看完整解答"
    - **插入 41**：樹是空的，41 當根，塗黑。
    - **插入 38**：接在 41 的左邊，塗紅；父親 41 是黑色，不用調整。
    - **插入 31**：接在 38 的左邊，塗紅；父親 38 也是紅色，要調整。叔叔（NIL）是黑色，31 在外側（case 3）：38 改黑、41 改紅，對 41 右旋。
    - **插入 12**：接在 31 的左邊，塗紅；父親 31 也是紅色，要調整。叔叔 41 是紅色（case 1）：31、41 改黑，祖父 38 改紅，接著看 38。根 38 變成紅色了，改回黑色。
    - **插入 19**：接在 12 的右邊，塗紅；父親 12 也是紅色，要調整。叔叔（NIL）是黑色，19 在內側（case 2）：先對 12 左旋，變成 case 3。case 3：19 改黑、31 改紅，對 31 右旋。
    - **插入 8**：接在 12 的左邊，塗紅；父親 12 也是紅色，要調整。叔叔 31 是紅色（case 1）：12、31 改黑，祖父 19 改紅，接著看 19。

    最後的樹（B 黑、R 紅）：

    ```text
    38(B)
    +-- L 19(R)
    |   +-- L 12(B)
    |   |   `-- L 8(R)
    |   `-- R 31(B)
    `-- R 41(B)
    ```

    **答案**：共旋轉 **3** 次；根的 black-height 是 2（不算 NIL），每條路徑上的黑色節點一樣多、沒有連續的紅色。我用程式照 CLRS 的 RB-INSERT 跑過，也檢查了五個性質。


**P-13.** 從空的紅黑樹開始，照 CLRS 的方法依序插入 1, 2, 3, 4, 5, 6, 7, 8。寫出每一次插入是哪一種情況，畫出最後的樹（標出顏色）。

??? quiz "看完整解答"
    - **插入 1**：樹是空的，1 當根，塗黑。
    - **插入 2**：接在 1 的右邊，塗紅；父親 1 是黑色，不用調整。
    - **插入 3**：接在 2 的右邊，塗紅；父親 2 也是紅色，要調整。叔叔（NIL）是黑色，3 在外側（case 3）：2 改黑、1 改紅，對 1 左旋。
    - **插入 4**：接在 3 的右邊，塗紅；父親 3 也是紅色，要調整。叔叔 1 是紅色（case 1）：3、1 改黑，祖父 2 改紅，接著看 2。根 2 變成紅色了，改回黑色。
    - **插入 5**：接在 4 的右邊，塗紅；父親 4 也是紅色，要調整。叔叔（NIL）是黑色，5 在外側（case 3）：4 改黑、3 改紅，對 3 左旋。
    - **插入 6**：接在 5 的右邊，塗紅；父親 5 也是紅色，要調整。叔叔 3 是紅色（case 1）：5、3 改黑，祖父 4 改紅，接著看 4。
    - **插入 7**：接在 6 的右邊，塗紅；父親 6 也是紅色，要調整。叔叔（NIL）是黑色，7 在外側（case 3）：6 改黑、5 改紅，對 5 左旋。
    - **插入 8**：接在 7 的右邊，塗紅；父親 7 也是紅色，要調整。叔叔 5 是紅色（case 1）：7、5 改黑，祖父 6 改紅，接著看 6。叔叔 1 是黑色，6 在外側（case 3）：4 改黑、2 改紅，對 2 左旋。

    最後的樹（B 黑、R 紅）：

    ```text
    4(B)
    +-- L 2(R)
    |   +-- L 1(B)
    |   `-- R 3(B)
    `-- R 6(R)
        +-- L 5(B)
        `-- R 7(B)
            `-- R 8(R)
    ```

    **答案**：共旋轉 **4** 次；根的 black-height 是 2（不算 NIL），每條路徑上的黑色節點一樣多、沒有連續的紅色。我用程式照 CLRS 的 RB-INSERT 跑過，也檢查了五個性質。


**P-14.** 從空的紅黑樹開始，照 CLRS 的方法依序插入 50, 30, 70, 20, 40, 35, 45。寫出每一次插入是哪一種情況，畫出最後的樹（標出顏色）。

??? quiz "看完整解答"
    - **插入 50**：樹是空的，50 當根，塗黑。
    - **插入 30**：接在 50 的左邊，塗紅；父親 50 是黑色，不用調整。
    - **插入 70**：接在 50 的右邊，塗紅；父親 50 是黑色，不用調整。
    - **插入 20**：接在 30 的左邊，塗紅；父親 30 也是紅色，要調整。叔叔 70 是紅色（case 1）：30、70 改黑，祖父 50 改紅，接著看 50。根 50 變成紅色了，改回黑色。
    - **插入 40**：接在 30 的右邊，塗紅；父親 30 是黑色，不用調整。
    - **插入 35**：接在 40 的左邊，塗紅；父親 40 也是紅色，要調整。叔叔 20 是紅色（case 1）：40、20 改黑，祖父 30 改紅，接著看 30。
    - **插入 45**：接在 40 的右邊，塗紅；父親 40 是黑色，不用調整。

    最後的樹（B 黑、R 紅）：

    ```text
    50(B)
    +-- L 30(R)
    |   +-- L 20(B)
    |   `-- R 40(B)
    |       +-- L 35(R)
    |       `-- R 45(R)
    `-- R 70(B)
    ```

    **答案**：共旋轉 **0** 次；根的 black-height 是 2（不算 NIL），每條路徑上的黑色節點一樣多、沒有連續的紅色。我用程式照 CLRS 的 RB-INSERT 跑過，也檢查了五個性質。


**P-15.** 從空的紅黑樹開始，照 CLRS 的方法依序插入 8, 18, 5, 15, 17, 25, 40, 80。寫出每一次插入是哪一種情況，畫出最後的樹（標出顏色）。

??? quiz "看完整解答"
    - **插入 8**：樹是空的，8 當根，塗黑。
    - **插入 18**：接在 8 的右邊，塗紅；父親 8 是黑色，不用調整。
    - **插入 5**：接在 8 的左邊，塗紅；父親 8 是黑色，不用調整。
    - **插入 15**：接在 18 的左邊，塗紅；父親 18 也是紅色，要調整。叔叔 5 是紅色（case 1）：18、5 改黑，祖父 8 改紅，接著看 8。根 8 變成紅色了，改回黑色。
    - **插入 17**：接在 15 的右邊，塗紅；父親 15 也是紅色，要調整。叔叔（NIL）是黑色，17 在內側（case 2）：先對 15 左旋，變成 case 3。case 3：17 改黑、18 改紅，對 18 右旋。
    - **插入 25**：接在 18 的右邊，塗紅；父親 18 也是紅色，要調整。叔叔 15 是紅色（case 1）：18、15 改黑，祖父 17 改紅，接著看 17。
    - **插入 40**：接在 25 的右邊，塗紅；父親 25 也是紅色，要調整。叔叔（NIL）是黑色，40 在外側（case 3）：25 改黑、18 改紅，對 18 左旋。
    - **插入 80**：接在 40 的右邊，塗紅；父親 40 也是紅色，要調整。叔叔 18 是紅色（case 1）：40、18 改黑，祖父 25 改紅，接著看 25。叔叔 5 是黑色，25 在外側（case 3）：17 改黑、8 改紅，對 8 左旋。

    最後的樹（B 黑、R 紅）：

    ```text
    17(B)
    +-- L 8(R)
    |   +-- L 5(B)
    |   `-- R 15(B)
    `-- R 25(R)
        +-- L 18(B)
        `-- R 40(B)
            `-- R 80(R)
    ```

    **答案**：共旋轉 **4** 次；根的 black-height 是 2（不算 NIL），每條路徑上的黑色節點一樣多、沒有連續的紅色。我用程式照 CLRS 的 RB-INSERT 跑過，也檢查了五個性質。


#### 題型四：Fibonacci heap

**做法**：decrease-key：比父親小就剪到 root list；父親沒被 mark 就 mark 它，已經被 mark 就連它也剪（cascading cut）。extract-min 之後 consolidate，度數一樣的樹兩兩合併（[7.4](#u7-4)）。

<div markdown="1">

**P-16.** 下面的 Fibonacci heap（* 是被 mark 的節點），依序做 decrease-key(46 → 15)、decrease-key(35 → 5)。寫出每一步，畫出結果。

```text
3   <- min
+-- 18
|   `-- 39
+-- 52
`-- 38
    `-- 41
17
`-- 30
24
+-- 26*
|   `-- 35
`-- 46
```

</div>

??? quiz "看完整解答"
    - **46 改成 15**：比父親 24 小 → 把 15 剪到 root list（mark 清掉）；24 是根，停。
    - **35 改成 5**：比父親 26 小 → 把 5 剪到 root list（mark 清掉）；26 已經被 mark → 也剪到 root list（cascading cut）；24 是根，停。

    結果（root list 照順序；* 是被 mark 的節點）：

    ```text
    3   <- min
    +-- 18
    |   `-- 39
    +-- 52
    `-- 38
        `-- 41
    17
    `-- 30
    24
    15
    5
    26
    ```

    **答案**：root list 有 6 棵，最小值是 **3**，被 mark 的節點 0 個。位能 $\Phi=t+2m$ 從 $3+2\times1=5$ 變成 $6+2\times0=6$。


<div markdown="1">

**P-17.** 下面的 Fibonacci heap（* 是被 mark 的節點），依序做 decrease-key(52 → 10)、decrease-key(41 → 2)。寫出每一步，畫出結果。

```text
7   <- min
+-- 24
|   +-- 26*
|   |   `-- 35
|   `-- 46
+-- 17
|   `-- 30
`-- 23
18*
+-- 21*
|   `-- 52
`-- 39
38
`-- 41
```

</div>

??? quiz "看完整解答"
    - **52 改成 10**：比父親 21 小 → 把 10 剪到 root list（mark 清掉）；21 已經被 mark → 也剪到 root list（cascading cut）；18 是根，停。
    - **41 改成 2**：比父親 38 小 → 把 2 剪到 root list（mark 清掉）；38 是根，停。

    結果（root list 照順序；* 是被 mark 的節點）：

    ```text
    7
    +-- 24
    |   +-- 26*
    |   |   `-- 35
    |   `-- 46
    +-- 17
    |   `-- 30
    `-- 23
    18*
    `-- 39
    38
    10
    21
    2   <- min
    ```

    **答案**：root list 有 6 棵，最小值是 **2**，被 mark 的節點 2 個。位能 $\Phi=t+2m$ 從 $3+2\times3=9$ 變成 $6+2\times2=10$。


<div markdown="1">

**P-18.** 下面的 Fibonacci heap（* 是被 mark 的節點），依序做 decrease-key(31 → 8)、decrease-key(25 → 4)。寫出每一步，畫出結果。

```text
5   <- min
+-- 12*
|   +-- 20*
|   |   `-- 31
|   `-- 25
`-- 9
    `-- 15
40
`-- 44
```

</div>

??? quiz "看完整解答"
    - **31 改成 8**：比父親 20 小 → 把 8 剪到 root list（mark 清掉）；20 已經被 mark → 也剪到 root list（cascading cut）；12 已經被 mark → 也剪到 root list（cascading cut）；5 是根，停。
    - **25 改成 4**：比父親 12 小 → 把 4 剪到 root list（mark 清掉）；12 是根，停。

    結果（root list 照順序；* 是被 mark 的節點）：

    ```text
    5
    `-- 9
        `-- 15
    40
    `-- 44
    8
    20
    12
    4   <- min
    ```

    **答案**：root list 有 6 棵，最小值是 **4**，被 mark 的節點 0 個。位能 $\Phi=t+2m$ 從 $2+2\times2=6$ 變成 $6+2\times0=6$。


<div markdown="1">

**P-19.** 下面的 Fibonacci heap（* 是被 mark 的節點），依序做 decrease-key(22 → 1)、decrease-key(16 → 13)。寫出每一步，畫出結果。

```text
2   <- min
+-- 10
|   +-- 14*
|   |   `-- 18*
|   |       `-- 22
|   `-- 16
`-- 6
    `-- 8
30
```

</div>

??? quiz "看完整解答"
    - **22 改成 1**：比父親 18 小 → 把 1 剪到 root list（mark 清掉）；18 已經被 mark → 也剪到 root list（cascading cut）；14 已經被 mark → 也剪到 root list（cascading cut）；10 還沒被 mark → mark 它，停。
    - **16 改成 13**：沒有比父親 10 小，heap 順序沒壞，不用剪。

    結果（root list 照順序；* 是被 mark 的節點）：

    ```text
    2
    +-- 10*
    |   `-- 13
    `-- 6
        `-- 8
    30
    1   <- min
    18
    14
    ```

    **答案**：root list 有 5 棵，最小值是 **1**，被 mark 的節點 1 個。位能 $\Phi=t+2m$ 從 $2+2\times2=6$ 變成 $5+2\times1=7$。


**P-20.** 空的 Fibonacci heap 依序 insert 12 個不同的 key，再做一次 extract-min。做完之後 root list 有幾棵樹？各是幾度（根有幾個孩子）？

??? quiz "看完整解答"
    - **insert 只是丟進 root list**：12 次 insert 後是 12 棵只有一個點的樹，還沒整理。
    - **extract-min**：拿掉最小的那個（它沒有孩子），剩 11 個點，接著 consolidate：度數一樣的兩棵就連起來（key 小的當根），一直做到每種度數最多一棵。
    - **像二進位進位**：從單點開始兩兩合併，每棵樹都是 $2^d$ 個點的 binomial tree，所以有哪些度數就看 11 的二進位 1011₂。
    - **答案**：3 棵，度數 0、1、3（大小 1、2、8）。


**P-21.** 空的 Fibonacci heap 依序 insert 20 個不同的 key，再做一次 extract-min。做完之後 root list 有幾棵樹？各是幾度（根有幾個孩子）？

??? quiz "看完整解答"
    - **insert 只是丟進 root list**：20 次 insert 後是 20 棵只有一個點的樹，還沒整理。
    - **extract-min**：拿掉最小的那個（它沒有孩子），剩 19 個點，接著 consolidate：度數一樣的兩棵就連起來（key 小的當根），一直做到每種度數最多一棵。
    - **像二進位進位**：從單點開始兩兩合併，每棵樹都是 $2^d$ 個點的 binomial tree，所以有哪些度數就看 19 的二進位 10011₂。
    - **答案**：3 棵，度數 0、1、4（大小 1、2、16）。


#### 題型五：treap

**做法**：插入先照 key 放到 BST 的葉子，priority 比父親小就往上轉（左孩子右旋、右孩子左旋）；刪除時跟 priority 比較小的孩子旋轉，轉到只剩一個孩子再拿掉（[7.5](#u7-treap)）。

**P-22.** 從空的 treap 開始（priority 是 min-heap：小的在上面），依序插入 M:30、D:50、T:20、B:70、G:10。畫出每一次插入的旋轉和最後的樹。

??? quiz "看完整解答"
    - **插入 M:30**：樹是空的，M:30 當根。
    - **插入 D:50**：BST 的位置是 M:30 的左孩子；50 > 30（父親 M），停。
    - **插入 T:20**：BST 的位置是 M:30 的右孩子；20 < 30，在 M 左旋；轉到根了。
    - **插入 B:70**：BST 的位置是 D:50 的左孩子；70 > 50（父親 D），停。
    - **插入 G:10**：BST 的位置是 D:50 的右孩子；10 < 50，在 D 左旋；10 < 30，在 M 右旋；10 < 20，在 T 右旋；轉到根了。

    最後的 treap：

    ```text
    G:10
    +-- L D:50
    |   `-- L B:70
    `-- R T:20
        `-- L M:30
    ```

    **驗算**：priority 最小的 G:10 一定是根；同一組 key 和 priority，不管插入順序，treap 的形狀都一樣。我用程式另外照「最小的當根、左右遞迴」建一次，結果相同。


**P-23.** 從空的 treap 開始（priority 是 min-heap：小的在上面），依序插入 E:9、B:4、H:6、A:12、C:2、K:7。畫出每一次插入的旋轉和最後的樹。

??? quiz "看完整解答"
    - **插入 E:9**：樹是空的，E:9 當根。
    - **插入 B:4**：BST 的位置是 E:9 的左孩子；4 < 9，在 E 右旋；轉到根了。
    - **插入 H:6**：BST 的位置是 E:9 的右孩子；6 < 9，在 E 左旋；6 > 4（父親 B），停。
    - **插入 A:12**：BST 的位置是 B:4 的左孩子；12 > 4（父親 B），停。
    - **插入 C:2**：BST 的位置是 E:9 的左孩子；2 < 9，在 E 右旋；2 < 6，在 H 右旋；2 < 4，在 B 左旋；轉到根了。
    - **插入 K:7**：BST 的位置是 H:6 的右孩子；7 > 6（父親 H），停。

    最後的 treap：

    ```text
    C:2
    +-- L B:4
    |   `-- L A:12
    `-- R H:6
        +-- L E:9
        `-- R K:7
    ```

    **驗算**：priority 最小的 C:2 一定是根；同一組 key 和 priority，不管插入順序，treap 的形狀都一樣。我用程式另外照「最小的當根、左右遞迴」建一次，結果相同。


**P-24.** 從空的 treap 開始（priority 是 min-heap：小的在上面），依序插入 50:12、30:25、70:30、20:40、40:8、60:5。畫出每一次插入的旋轉和最後的樹。

??? quiz "看完整解答"
    - **插入 50:12**：樹是空的，50:12 當根。
    - **插入 30:25**：BST 的位置是 50:12 的左孩子；25 > 12（父親 50），停。
    - **插入 70:30**：BST 的位置是 50:12 的右孩子；30 > 12（父親 50），停。
    - **插入 20:40**：BST 的位置是 30:25 的左孩子；40 > 25（父親 30），停。
    - **插入 40:8**：BST 的位置是 30:25 的右孩子；8 < 25，在 30 左旋；8 < 12，在 50 右旋；轉到根了。
    - **插入 60:5**：BST 的位置是 70:30 的左孩子；5 < 30，在 70 右旋；5 < 12，在 50 左旋；5 < 8，在 40 左旋；轉到根了。

    最後的 treap：

    ```text
    60:5
    +-- L 40:8
    |   +-- L 30:25
    |   |   `-- L 20:40
    |   `-- R 50:12
    `-- R 70:30
    ```

    **驗算**：priority 最小的 60:5 一定是根；同一組 key 和 priority，不管插入順序，treap 的形狀都一樣。我用程式另外照「最小的當根、左右遞迴」建一次，結果相同。


**P-25.** 從空的 treap 開始（priority 是 min-heap：小的在上面），依序插入 G:4、B:7、H:5、A:10、E:23、K:65、C:25、I:73。再刪除 B（有兩個孩子時，跟 priority 比較小的孩子旋轉，轉到下面再拿掉）。

??? quiz "看完整解答"
    - **插入 G:4**：樹是空的，G:4 當根。
    - **插入 B:7**：BST 的位置是 G:4 的左孩子；7 > 4（父親 G），停。
    - **插入 H:5**：BST 的位置是 G:4 的右孩子；5 > 4（父親 G），停。
    - **插入 A:10**：BST 的位置是 B:7 的左孩子；10 > 7（父親 B），停。
    - **插入 E:23**：BST 的位置是 B:7 的右孩子；23 > 7（父親 B），停。
    - **插入 K:65**：BST 的位置是 H:5 的右孩子；65 > 5（父親 H），停。
    - **插入 C:25**：BST 的位置是 E:23 的左孩子；25 > 23（父親 E），停。
    - **插入 I:73**：BST 的位置是 K:65 的左孩子；73 > 65（父親 K），停。

    插入完的 treap：

    ```text
    G:4
    +-- L B:7
    |   +-- L A:10
    |   `-- R E:23
    |       `-- L C:25
    `-- R H:5
        `-- R K:65
            `-- L I:73
    ```

    - **刪除 B**：孩子裡 priority 小的是 A:10 → 在 B 右旋，A 上來；只剩一個孩子 E:23，直接接上去。

    刪除後：

    ```text
    G:4
    +-- L A:10
    |   `-- R E:23
    |       `-- L C:25
    `-- R H:5
        `-- R K:65
            `-- L I:73
    ```

    **驗算**：刪除後的形狀，跟只用剩下的節點直接建出來的 treap 一樣（我用程式比對過）。


**P-26.** 從空的 treap 開始（priority 是 min-heap：小的在上面），依序插入 40:3、20:9、60:7、10:15、30:11、50:20、70:12。再刪除 40（有兩個孩子時，跟 priority 比較小的孩子旋轉，轉到下面再拿掉）。

??? quiz "看完整解答"
    - **插入 40:3**：樹是空的，40:3 當根。
    - **插入 20:9**：BST 的位置是 40:3 的左孩子；9 > 3（父親 40），停。
    - **插入 60:7**：BST 的位置是 40:3 的右孩子；7 > 3（父親 40），停。
    - **插入 10:15**：BST 的位置是 20:9 的左孩子；15 > 9（父親 20），停。
    - **插入 30:11**：BST 的位置是 20:9 的右孩子；11 > 9（父親 20），停。
    - **插入 50:20**：BST 的位置是 60:7 的左孩子；20 > 7（父親 60），停。
    - **插入 70:12**：BST 的位置是 60:7 的右孩子；12 > 7（父親 60），停。

    插入完的 treap：

    ```text
    40:3
    +-- L 20:9
    |   +-- L 10:15
    |   `-- R 30:11
    `-- R 60:7
        +-- L 50:20
        `-- R 70:12
    ```

    - **刪除 40**：孩子裡 priority 小的是 60:7 → 在 40 左旋，60 上來；孩子裡 priority 小的是 20:9 → 在 40 右旋，20 上來；孩子裡 priority 小的是 30:11 → 在 40 右旋，30 上來；只剩一個孩子 50:20，直接接上去。

    刪除後：

    ```text
    60:7
    +-- L 20:9
    |   +-- L 10:15
    |   `-- R 30:11
    |       `-- R 50:20
    `-- R 70:12
    ```

    **驗算**：刪除後的形狀，跟只用剩下的節點直接建出來的 treap 一樣（我用程式比對過）。


### 7.8 考古題變化題 {#u7-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [105 Q7(2)](#ex-105-q7-2)、[103 Q6](#ex-103-q6)・反過來問）一棵紅黑樹的 black-height（從根往下到葉子 NIL、不算根自己的黑色節點數）是 3。它最少、最多有幾個內部節點？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題用節點數推高度的上界；這題反過來，固定 black-height，問節點數的範圍。
    - **最少**：原題證明過，black-height 是 $b$ 的子樹至少有 $2^b-1$ 個內部節點。$b=3$ 時最少 **7** 個：一棵全黑、完全平衡的三層樹。
    - **最多**：紅色不能連續，所以從根到葉子最多「黑紅黑紅…」，高度最多 $2b=6$。高度 6 的二元樹最多 $2^6-1=$ **63** 個節點：一棵完全平衡的六層樹，一層黑、一層紅交錯（根是黑的），每條路徑剛好 3 個黑色節點。
    - **結論**：節點數在 7 到 63 之間都有可能，差了 9 倍，但高度只差 2 倍，這就是紅黑樹「大致平衡」的意思。

    我用程式建出這兩棵樹，檢查過紅黑樹的性質和 black-height。


**考古變化 2.**（改自 [107 Q6(1)](#ex-107-q6-1)・代數字）用原題的結論 $h\le\log_t\frac{n+1}{2}$：minimum degree $t=100$ 的 B-tree 放 $n=2{,}000{,}000$ 個 key，高度最多多少？找一個 key 最多要讀幾個節點？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要證明上界；這題代數字，感受 B-tree 有多矮。
    - **代入**：$\frac{n+1}{2}=1{,}000{,}000.5$，$\log_{100}10^6=3$，所以 $h\le3$（只比 3 多一點點，高度是整數）。
    - **讀幾個節點**：高度 3 代表根下面還有 3 層，從根走到葉子最多讀 **4 個節點**。如果根一直放在記憶體裡，只要讀 3 次磁碟。
    - **對照**：同樣兩百萬個 key 放在平衡的二元搜尋樹，高度大約 $\lg(2\times10^6)\approx21$。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 [104 Q4(3)](#ex-104-q4-3)・量化）磁碟一頁 4096 bytes，B-tree 的一個節點剛好放一頁。每個 key 8 bytes、每個孩子指標 8 bytes（其他欄位忽略）。(a) minimum degree $t$ 最大可以設多少？(b) 放 $10^9$ 個 key 時，高度最多多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 B-tree 為什麼省磁碟；這題把「一個節點 ＝ 一頁」算出來。
    - **(a)**：節點最多 $2t-1$ 個 key、$2t$ 個指標：$(2t-1)\times8+2t\times8\le4096$ → $32t-8\le4096$ → $t\le128.25$，取 **$t=128$**（最多 255 個 key、256 個孩子）。
    - **(b)**：$h\le\log_{128}\frac{10^9+1}{2}\approx\log_{128}(5\times10^8)\approx4.1$，所以高度最多 **4**。找一個 key 最多讀 5 個節點，根常駐記憶體的話只要 4 次磁碟。

    我用程式重算過每一步，答案一樣。


**考古變化 4.**（改自 [104 Q4(1)](#ex-104-q4-1)、[107 Q6(3)](#ex-107-q6-3)・代數字）binomial tree $B_5$：(a) 有幾個節點？高度多少？(b) 每一層各有幾個節點？(c) 根的度數是多少？根的孩子分別是哪幾種 binomial tree？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題列性質、證明深度 $i$ 有 $\binom ki$ 個；這題代 $k=5$ 實際算。
    - **(a)**：$2^5=$ **32** 個節點，高度 **5**。
    - **(b)**：深度 $i$ 有 $\binom5i$ 個：1、5、10、10、5、1（加起來 32）。
    - **(c)**：根的度數 **5**，孩子從左到右是 $B_4,B_3,B_2,B_1,B_0$ 的根（$16+8+4+2+1=31$，加上根自己 32）。

    我用程式照「兩棵 $B_{k-1}$ 接起來」的定義建出 $B_5$，每一層的節點數都一樣。


**考古變化 5.**（改自 [103 Q10](#ex-103-q10)、[105 Q5(2)](#ex-105-q5-2)・代數字）一個 binomial heap 有 13 個節點，另一個有 11 個節點。(a) 兩個 heap 各由哪幾棵 binomial tree 組成？(b) 合併後由哪幾棵組成？合併時一共做了幾次「把兩棵一樣大的樹接成一棵」？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問合併要多久；這題實際做一次，看出合併就是**二進位加法**。
    - **(a)**：節點數寫成二進位，第 $k$ 位是 1 就有一棵 $B_k$。
        - $13=1101_2$ → $B_3$、$B_2$、$B_0$
        - $11=1011_2$ → $B_3$、$B_1$、$B_0$
    - **(b)** 由小到大合併（像加法進位）：
        - $B_0+B_0$ → 接成 $B_1$（進位）
        - $B_1$（11 的）＋ $B_1$（進位）→ 接成 $B_2$（進位）
        - $B_2$（13 的）＋ $B_2$（進位）→ 接成 $B_3$（進位）
        - $B_3$、$B_3$、$B_3$（進位）三棵：兩棵接成 $B_4$（進位），留一棵 $B_3$
        - 結果：**$B_4$ 和 $B_3$**（$24=11000_2$），一共接了 **4 次**。
    - **每次接**：比較兩個根，大的那個變成小的的最左孩子（維持 min-heap），$O(1)$。

    我用程式模擬過這個進位的過程，結果一樣。


**考古變化 6.**（改自 [103 Q8](#ex-103-q8)・換操作）用原題的 treap（G:4 為根；左子 B:7，B 的左子 A:10、右子 E:23，E 的左子 C:25；右子 H:5，H 的右子 K:65，K 的左子 I:73；數字小的 priority 高）。(1) 插入 (J:6) (2) 接著刪除 B

??? quiz "看完整解答"
    - **跟原題差在哪**：插入的位置在右半邊；還多了**刪除**：要把 B 一路往下轉到葉子再拿掉。
    - **(1) 插入 J:6**：
        - **BST 的位置**：J ＞ G 往右 → J ＞ H 往右 → J ＜ K 往左 → J ＞ I 往右，放在 **I 的右孩子**。
        - 6 ＜ 73（父親 I），J 是右孩子 → 在 I **左旋**，I 變成 J 的左孩子。
        - 6 ＜ 65（父親 K），J 是左孩子 → 在 K **右旋**，K 變成 J 的右孩子。
        - 6 ＞ 5（父親 H），停。結果 H 的右子是 **J:6**，J 的左子 I:73、右子 K:65。
    - **(2) 刪除 B:7**：每次把 priority 比較高（數字小）的孩子轉上來，B 往下沉，直到變成葉子：
        - B 的孩子 A:10、E:23，A 比較高 → 在 B **右旋**，A 上來；B 變成 A 的右孩子，B 只剩右子 E。
        - B 只有右子 E → 在 B **左旋**，E 上來；B 變成 E 的左孩子，E 原本的左子 C 改掛到 B 的右邊。
        - B 只有右子 C → 在 B **左旋**，C 上來；B 變成葉子，**直接刪掉**。
    - **最後的 treap**：
        ```text
        G:4
        +-- L A:10
        |   `-- R E:23
        |       `-- L C:25
        `-- R H:5
            `-- R J:6
                +-- L I:73
                `-- R K:65
        ```
    - **檢查**：中序 A、C、E、G、H、I、J、K 照字母順序；每個節點的 priority 都比孩子小。

    我用程式照同樣的旋轉規則插入、刪除，結果一樣。


**考古變化 7.**（改自 [101 Q9](#ex-101-q9)・換數字）minimum degree $t=2$（2-3-4 tree）的 B-tree，一開始是空的，用 CLRS 的插入法（往下走的時候遇到滿的節點就先分裂）依序插入 10、20、5、6、12、30、7、17。寫出最後的樹。

??? quiz "看完整解答"
    - **跟原題差在哪**：$t$ 換成 2（每個節點最多 3 個 key），從空樹開始，會遇到根分裂和「往下走時先分裂」兩種情況。
    - **10、20、5**：根 [5 10 20]，滿了。
    - **插入 6**：根是滿的，先分裂：中間的 10 往上變成新的根，左 [5]、右 [20]。6 ＜ 10 往左 → **[5 6]**。
    - **12、30**：放進右邊 → [12 20 30]（滿了，但還沒有人要經過它，先不用分裂）。
    - **7**：往左 → [5 6 7]。
    - **插入 17**：17 ＞ 10，要往右走，右邊的 [12 20 30] 是滿的 → **先分裂**：20 往上到根 [10 20]，右邊分成 [12] 和 [30]。17 介於 10、20 之間 → 放進 **[12 17]**。
    - **最後**：
        ```text
        [10 20]
        +-- [5 6 7]
        +-- [12 17]
        `-- [30]
        ```
    - **小心**：插入 7 之後左邊的 [5 6 7] 也是滿的，但 17 沒有經過它，所以不分裂。CLRS 的方法只分裂「路上」的滿節點。

    我用程式照 CLRS 的 B-TREE-INSERT 跑過，最後的樹一樣。


### 單元 7 小考 {#u7-quiz}

<div class="mcq" data-ans="2" markdown="1">

**7-1.** 紅黑樹裡，一條路徑上可以有兩個紅色節點連在一起嗎？

1. 可以，只要黑色數量一樣
2. 不可以，紅色節點的孩子一定是黑色
3. 只有在根附近可以
4. 只有葉子可以

??? quiz "看解析"
    **B**。性質 4：紅色節點的兩個孩子都是黑色。這條規則加上「每條路徑黑色一樣多」，最長路徑才不會超過最短的兩倍。

</div>

<div class="mcq" data-ans="3" markdown="1">

**7-2.** minimum degree $t=4$ 的 B-tree，根以外的節點最少、最多各幾個 key？

1. 2、4
2. 4、8
3. 3、7
4. 1、7

??? quiz "看解析"
    **C**。最少 $t-1=3$、最多 $2t-1=7$。根可以只有 1 個 key。

</div>

<div class="mcq" data-ans="1" markdown="1">

**7-3.** binomial tree $B_4$ 在深度 2 有幾個節點？

1. 6
2. 4
3. 8
4. 2

??? quiz "看解析"
    **A. 6**。深度 i 有 $\binom ki$ 個，$\binom42=6$。整棵 $B_4$：1、4、6、4、1，共 16 ＝ $2^4$ 個。

</div>

<div class="mcq" data-ans="4" markdown="1">

**7-4.** 13 個節點的 binomial heap 由哪幾棵 binomial tree 組成？

1. $B_3$、$B_2$、$B_1$
2. $B_3$、$B_1$、$B_0$
3. $B_2$、$B_2$、$B_0$
4. $B_3$、$B_2$、$B_0$

??? quiz "看解析"
    **D**。$13=8+4+1=1101_2$，所以是 $B_3$（8 個）、$B_2$（4 個）、$B_0$（1 個）。每種度數最多一棵，所以 C 不可能。

</div>

<div class="mcq" data-ans="2" markdown="1">

**7-5.** Fibonacci heap 的哪一個操作，均攤時間**不是** $O(1)$？

1. insert
2. extract-min
3. decrease-key
4. union

??? quiz "看解析"
    **B**。extract-min 要把 root list 上度數一樣的樹連起來整理，均攤 $O(\lg n)$。其他三個都很「懶」，只做常數的工作。

</div>

<div class="mcq" data-ans="3" markdown="1">

**7-6.** 2-3-4 tree 是 minimum degree 多少的 B-tree？

1. 4
2. 3
3. 2
4. 1

??? quiz "看解析"
    **C. 2**。$t=2$ 時每個節點 $t-1=1$ 到 $2t-1=3$ 個 key、2 到 4 個孩子，所以叫 2-3-4 tree。

</div>

**7-7.** 用自己的話說明：為什麼紅黑樹的高度是 $O(\log n)$？

??? quiz "看參考答案"
    每條從根到葉子的路徑，黑色節點一樣多（假設是 b 個）；紅色不能連續，所以路徑長度最多 2b。另一方面，黑色有 b 層的樹，光是黑色節點就至少有 $2^b-1$ 個（每一層都是滿的），所以 $n\ge2^b-1$，$b\le\lg(n+1)$。高度最多 $2b\le2\lg(n+1)$。

**7-8.** B-tree 的 minimum degree 通常設得很大（例如幾百），為什麼？

??? quiz "看參考答案"
    一個節點對應磁碟的一頁，t 越大，一個節點放越多 key、分支越多，樹就越矮，找一個 key 要讀的頁數（$\log_tn$）越少。讀磁碟是最慢的部分，在節點裡多比較幾個 key 不算什麼。

## 資源 {#res}

- **Horowitz《Fundamentals of Data Structures in C》**：中山的題目風格（C 語言、手動模擬）和這本最接近。
- **自己編譯驗證**：C 程式題做完後，把程式打進電腦跑一次，確認答案。這是最快抓到「自以為懂」的方法。
- **[VisuAlgo](https://visualgo.net/)**：排序、BST、AVL、heap、雜湊、MST 都有動畫，可以一步一步看。
