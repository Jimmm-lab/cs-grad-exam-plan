# 離散數學：從中山考古題學

這份教材從中山資工碩甲組的離散數學考古題整理而來，**涵蓋 100–107 年和 110–115 年的每一題**（108、109 留作模考）。每一題都放在教它的那一節，也可以從第 0 節最後的[年份索引](#u0-years)照年份找。每個單元的結構都一樣：

1. **一句話重點**：先抓住這個單元在幹嘛。
2. **工具箱**：要背的公式和判斷流程。
3. **考古題例題**：完整詳解，標註年份和題號。
4. **小考**：自己先寫，再打開答案、按「答對／答錯」。

!!! key "看不懂的時候"
    1. 先讀單元開頭的「觀念課」（每個單元的第 0 節）：用比喻和小例子把每種情況列出來，再推出公式。讀完先做觀念課最後的「換你試試」。
    2. 還是不懂：照[學習方法頁的範本](method.html#ai)問 Gemini 這類 AI 家教，或看[中文開放式課程影片](method.html#videos)。
    3. 懂了以後回來做該單元的小考，確認自己真的會寫。

## 0. 中山離散怎麼考 {#u0}

| 主題 | 111 | 112 | 113 | 114 | 115 | 5 年合計 |
|---|---|---|---|---|---|---|
| 計數（排列組合、分配、字串、函數） | Q4, Q8 | Q1, Q4 | Q1, Q2, Q5 | Q1, Q3 | A1, A2, A5, A6, A8, A9 | **15 題** |
| 生成函數（OGF／EGF） | Q5 | Q5, Q6a | Q1, Q10 | Q7, Q8 | A2, B1 | **10 題** |
| 遞迴關係（建立＋求解） | Q6, Q7 | Q7 | Q9, Q10 | Q6, Q9 | — | **7 題** |
| 排容原理 | — | Q6b | Q8 | — | A3, A9, B1 | **5 題** |
| 數論（gcd、同餘、模反元素） | — | Q2, Q8 | Q3, Q4 | — | A4, A7 | **6 題** |
| 鴿籠、Erdős–Szekeres、Ramsey | Q1 | Q3 | — | Q4 | B3 | **4 題** |
| 關係、函數、二元運算 | Q3 | — | Q6, Q7 | Q3 | A8 | **5 題** |
| 有限狀態機 | Q2 | — | — | Q5 | — | **2 題** |
| 邏輯、證明 | — | — | Q3 | Q2 | B2 | **3 題** |
| 機率、期望值 | Q5 | — | — | Q8 | A10, B1 | **4 題** |

（一題可能同時屬於兩個主題，所以合計會比總題數多。）

!!! key "讀這張表的方法"
    - **計數＋生成函數＋遞迴**每年都佔一半以上的分數，這是你的第一優先。
    - **圖論**：111–115 年只有 115 年的 Ramsey，但 100、101、104、105、106 年都考了證明題（106 年一題 30%），所以補了[單元 10](#u10)。群、環、體 111–115 年沒有出現，但 102、103、104、107 年都考過（107 年一份考卷 40%），補在[單元 11](#u11)。偏序、布林代數、可數性、格子路徑這些只考過一兩次的題型，也補在各單元的最後一節（見下表）。
    - 115 年格式大改：10 題簡答只寫答案（每題 7 分），3 題計算要寫過程。所以**答案正確、算得快**變得更重要。
    - **116 年起離散和線性代數合成第二節，同一張考卷**（簡章沒寫各佔幾分，行程表先假設各半）。如果離散只剩 50 分左右，題數大概也會少一半，能考的就更集中在**計數、生成函數、遞迴**；冷門題型（群論、可數性）的優先順序再往後放。線代的準備見[線性代數教材](la.html#u0)。

**100–110 年還考過的題型**（108、109 留作模考，不列）：

| 題型 | 年份 | 教材 |
|---|---|---|
| 圖論（樹、二分圖、平面圖、證明） | 100、101、104、105、106 | [單元 10](#u10) |
| 群、環、體（生成元、Euler 定理、同構） | 102、103、104、107 | [單元 11](#u11) |
| 鴿籠的經典構造 | 100、101、105、106、110 | [6.4](#u6-4) |
| 二項式係數的證明 | 100、106 | [1.6](#u1-6) |
| 等價關係與分割 | 100、104 | [7.4](#u7-4) |
| 偏序與 Hasse 圖 | 102、104 | [7.5](#u7-poset) |
| 布林代數與卡諾圖 | 100 | [7.6](#u7-bool) |
| 可數與不可數（$\mathbb N\times\mathbb N$ 的 bijection） | 105 | [7.7](#u7-inf) |
| 格子路徑與反射原理 | 101 | [1.7](#u1-path) |
| 整數分割的生成函數 | 103 | [3.4](#u3-part) |
| 分治遞迴（n 每次減半） | 101 | [4.4](#u4-dc) |
| 數長方形、要相鄰的排列 | 100、102、105 | [1.1](#u1-1)、[1.3](#u1-3) |
| 遞迴右邊撞到特徵根 | 100、103、110 | [4.3](#u4-3) |
| 因數個數 | 102 | [5.3](#u5-3) |
| 恆真式 | 101 | [7.3](#u7-3) |
| 有限狀態機化成最少狀態、有限自動機 | 103、104、105 | [8.1](#u8-1) |

<div id="u0-years"></div>

**每一年的題目在哪裡**：點題號直接跳到那一題。兩年考同一題的，連到同一個地方。

| 年 | 題號 |
|---|---|
| 100 | [Q1](#ex-100-q1)、[Q2](#ex-100-q2)、[Q3](#ex-100-q3)、[Q4](#ex-100-q4)、[Q5](#ex-100-q5)、[Q6](#ex-100-q6)、[Q7(a)(b)](#ex-100-q7)、[Q7(c)](#ex-100-q7c)、[Q8](#ex-100-q8) |
| 101 | [Q1](#ex-101-q1)、[Q2](#ex-101-q2)、[Q3](#ex-101-q3)、[Q4](#ex-101-q4)、[Q5](#ex-101-q5)、[Q6](#ex-101-q6)、[Q7](#ex-101-q7)、[Q8](#ex-101-q8)、[Q9](#ex-101-q9) |
| 102 | [Q1](#ex-102-q1)、[Q2](#ex-102-q2)、[Q3](#ex-102-q3)、[Q4](#ex-102-q4)、[Q5](#ex-102-q5)、[Q6](#ex-102-q6)、[Q7](#ex-102-q7)、[Q8](#ex-102-q8)、[Q9](#ex-102-q9) |
| 103 | [Q1](#ex-103-q1)、[Q2](#ex-103-q2)、[Q3](#ex-103-q3)、[Q4](#ex-103-q4)、[Q5](#ex-103-q5)、[Q6](#ex-103-q6)、[Q7](#ex-103-q7)、[Q8](#ex-103-q8) |
| 104 | [Q1(a)](#ex-104-q1a)、[Q1(b)](#ex-104-q1b)、[Q1(c)](#ex-104-q1c)、[Q2](#ex-104-q2)、[Q3](#ex-104-q3)、[Q4](#ex-104-q4)、[Q5](#ex-104-q5)、[Q6](#ex-104-q6)、[Q7](#ex-104-q7) |
| 105 | [Q1](#ex-105-q1)、[Q2](#ex-105-q2)、[Q3](#ex-100-q1)、[Q4](#ex-105-q4)、[Q5](#ex-105-q5)、[Q6](#ex-105-q6)、[Q7](#ex-105-q7) |
| 106 | [Q1](#ex-100-q2)、[Q2](#ex-101-q1)、[Q3](#ex-106-q3)、[Q4](#ex-106-q4)、[Q5](#ex-106-q5)、[Q6](#ex-101-q6)、[Q7](#ex-100-q8) |
| 107 | [Q1](#ex-107-q1)、[Q2](#ex-107-q2)、[Q3](#ex-107-q3)、[Q4](#ex-107-q4)、[Q5](#ex-107-q4)、[Q6](#ex-107-q6) |
| 110 | [Q1](#ex-110-q1)、[Q2](#ex-110-q2)、[Q3](#ex-100-q7c)、[Q4](#ex-110-q4)、[Q5](#ex-110-q5)、[Q6](#ex-110-q6)、[Q7](#ex-110-q7)、[Q8](#ex-110-q8) |
| 111 | [Q1](#ex-111-q1)、[Q2](#ex-111-q2)、[Q3](#ex-111-q3)、[Q4](#ex-111-q4)、[Q5](#ex-111-q5)、[Q6](#ex-111-q6)、[Q7](#ex-111-q7)、[Q8](#ex-111-q8) |
| 112 | [Q1](#ex-112-q1)、[Q2](#ex-112-q2)、[Q3](#ex-112-q3)、[Q4](#ex-112-q4)、[Q5](#ex-112-q5)、[Q6(a)](#ex-112-q6a)、[Q6(b)](#ex-112-q6b)、[Q7](#ex-112-q7)、[Q8](#ex-112-q8) |
| 113 | [Q1](#ex-113-q1)、[Q2](#ex-113-q2)、[Q3](#ex-113-q3)、[Q4](#ex-113-q4)、[Q5](#ex-113-q5)、[Q6](#ex-113-q6)、[Q7](#ex-113-q7)、[Q8](#ex-113-q8)、[Q9](#ex-113-q9)、[Q10](#ex-113-q10) |
| 114 | [Q1](#ex-114-q1)、[Q2](#ex-114-q2)、[Q3](#ex-114-q3)、[Q4](#ex-114-q4)、[Q5](#ex-114-q5)、[Q6](#ex-114-q6)、[Q7](#ex-114-q7)、[Q8](#ex-114-q8)、[Q9](#ex-114-q9) |
| 115 | [A1](#ex-115-a1)、[A2](#ex-115-a2)、[A3](#ex-115-a3)、[A4](#ex-115-a4)、[A5](#ex-115-a5)、[A6](#ex-115-a6)、[A7](#ex-115-a7)、[A8](#ex-115-a8)、[A9](#ex-115-a9)、[A10](#ex-115-a10)、[B1](#ex-115-b1)、[B2](#ex-115-b2)、[B3](#ex-115-b3) |

**變化題**：考古題下面的綠色框是「變化題」，用同一個方法、換了數字或條件，題目一樣用英文。先自己做，可以按「手寫作答」直接寫在題目下面；做完再打開「看答案」，按「答對了」或「答錯了，記錯題」記下來。答錯的題目會列在目錄裡「本頁小考」的錯題清單，之後可以回來重做。

**建議讀的順序**：單元 1 計數 → 2 排容 → 3 生成函數 → 4 遞迴 → 5 數論 → 6 鴿籠 → 7 關係與邏輯 → 8 有限狀態機 → 9 機率 → 10 圖論 → 11 群、環、體。前四個單元環環相扣，一定要照順序。

## 單元 1：計數基本功 {#u1}

!!! key "一句話重點"
    所有計數題都在問兩件事：**東西有沒有區別**、**順序重不重要**。先回答這兩個問題，就知道要用哪個公式。

### 1.0 觀念課：先用小例子把每種情況列出來 {#u1-0}

看公式之前，先用最小的例子把所有可能**一個一個寫出來**。自己數得出來，公式才會有意義；考試時忘了公式，也能用這個方法救回來。

#### 從 A、B、C 選 2 個

把四種規則下的所有結果全部列出來：

| | 不能重複 | 可以重複 |
|---|---|---|
| **順序重要**（AB 和 BA 算不同） | AB、AC、BA、BC、CA、CB → **6** | AA、AB、AC、BA、BB、BC、CA、CB、CC → **9** |
| **順序不重要**（AB 和 BA 算同一個） | {A,B}、{A,C}、{B,C} → **3** | AA、AB、AC、BB、BC、CC → **6** |

再看公式是怎麼從這些數字來的：

- **排列 6**：第一個位置有 3 種選法，選完剩 2 種給第二個位置：$3\times2=6=P(3,2)$。
- **重複排列 9**：每個位置都有 3 種，互不影響：$3\times3=3^2$。
- **組合 3**：看排列的 6 個，{A,B} 被數了兩次（AB 和 BA）。**每一組都被重複數了 $2!$ 次**，所以 $6\div2!=3=\binom32$。
    - 一般來說，選出的 $r$ 個東西有 $r!$ 種排法，所以 **組合 ＝ 排列 ÷ $r!$**，也就是 $\binom nr=\dfrac{P(n,r)}{r!}$。
- **重複組合 6**：這個最不直觀，下面專門講。

#### 重複組合：星星與隔板

「從 A、B、C 可重複選 2 個、不管順序」其實只是在問：**A 拿幾個、B 拿幾個、C 拿幾個，加起來是 2**。

用 ★ 代表拿到的東西，用 ｜ 把三種字母隔開（3 種字母之間要 2 根隔板）：

| 選法 | 星星與隔板 | 讀法 |
|---|---|---|
| AA | ★★ ｜ ｜ | A 拿 2 個 |
| AB | ★ ｜ ★ ｜ | A 拿 1、B 拿 1 |
| AC | ★ ｜ ｜ ★ | A 拿 1、C 拿 1 |
| BB | ｜ ★★ ｜ | B 拿 2 個 |
| BC | ｜ ★ ｜ ★ | B 拿 1、C 拿 1 |
| CC | ｜ ｜ ★★ | C 拿 2 個 |

每一種選法，剛好對應「2 顆星和 2 根隔板排成一列」的一種排法。總共 4 個位置，選 2 個放星星：$\binom42=6$ ✓。

**一般化**：$n$ 種東西可重複選 $r$ 個 → $r$ 顆星、$n-1$ 根隔板，共 $n+r-1$ 個位置，選 $r$ 個放星：

$$\binom{n+r-1}{r}$$

**這跟「相同的球放進不同的箱子」是同一件事**：球是星星，箱子之間的牆是隔板。113 Q1 的「9 顆相同的球放進 3 個桶子」就是 9 顆星、2 根隔板，沒有限制時有 $\binom{11}{2}=55$ 種。

**兩種寫法一樣**：$\binom{n+r-1}{r}=\binom{n+r-1}{n-1}$，一個是選星星的位置，一個是選隔板的位置。**小心字母換人**：這裡 $n$ 是「種類數」（＝箱子數）、$r$ 是「選幾個」（＝球數）；下面球放箱子的表改用 $n$ 個球、$k$ 個箱子，同一個公式就寫成 $\binom{n+k-1}{k-1}$。不管字母怎麼取，記住**隔板數 ＝ 箱子數 − 1**、**星星數 ＝ 球數**就不會錯。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="上面：9 顆相同的球放進 3 個桶子，桶子裡分別是 3、2、4 顆。下面：同一種放法寫成一列，3 顆星、隔板、2 顆星、隔板、4 顆星。9 顆星和 2 根隔板共 11 個位置，選 2 個放隔板，所以有 C(11, 2) = 55 種。">
<path class="ln" d="M30,24 L30,84 L110,84 L110,24"/>
<circle class="fa" cx="46" cy="72" r="9"/>
<circle class="fa" cx="70" cy="72" r="9"/>
<circle class="fa" cx="94" cy="72" r="9"/>
<text x="70" y="100" text-anchor="middle" dominant-baseline="central" class="sm">桶 1：3 顆</text>
<path class="ln" d="M140,24 L140,84 L220,84 L220,24"/>
<circle class="fa" cx="156" cy="72" r="9"/>
<circle class="fa" cx="180" cy="72" r="9"/>
<text x="180" y="100" text-anchor="middle" dominant-baseline="central" class="sm">桶 2：2 顆</text>
<path class="ln" d="M250,24 L250,84 L330,84 L330,24"/>
<circle class="fa" cx="266" cy="72" r="9"/>
<circle class="fa" cx="290" cy="72" r="9"/>
<circle class="fa" cx="314" cy="72" r="9"/>
<circle class="fa" cx="266" cy="50" r="9"/>
<text x="290" y="100" text-anchor="middle" dominant-baseline="central" class="sm">桶 3：4 顆</text>
<circle class="fa" cx="50" cy="146" r="9"/>
<text x="50" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="fa" cx="76" cy="146" r="9"/>
<text x="76" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="fa" cx="102" cy="146" r="9"/>
<text x="102" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<line class="arw-a" x1="128" y1="130" x2="128" y2="162"/>
<text x="128" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="fa" cx="154" cy="146" r="9"/>
<text x="154" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<circle class="fa" cx="180" cy="146" r="9"/>
<text x="180" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<line class="arw-a" x1="206" y1="130" x2="206" y2="162"/>
<text x="206" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<circle class="fa" cx="232" cy="146" r="9"/>
<text x="232" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<circle class="fa" cx="258" cy="146" r="9"/>
<text x="258" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<circle class="fa" cx="284" cy="146" r="9"/>
<text x="284" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<circle class="fa" cx="310" cy="146" r="9"/>
<text x="310" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<text x="8" y="146" text-anchor="start" dominant-baseline="central" class="sm">一列</text>
</svg>
<figcaption>把桶子的牆拿掉、排成一列：每一種放法剛好對應一種「星星和隔板」的排法</figcaption>
</figure>

#### 球放箱子：用 2 顆球、2 個箱子全部列出來

| 情況 | 全部列出 | 個數 | 用公式驗證 |
|---|---|---|---|
| 球不同（a、b）、箱子不同（1 號、2 號） | ab｜空、空｜ab、a｜b、b｜a | 4 | $k^n=2^2=4$ |
| 球相同（●●）、箱子不同 | ●●｜空、●｜●、空｜●● | 3 | $\binom{n+k-1}{k-1}=\binom31=3$ |
| 球不同、箱子相同（箱子沒編號） | {ab}、{a}{b} | 2 | $S(2,1)+S(2,2)=1+1=2$ |
| 球相同、箱子相同 | 2、1＋1 | 2 | 2 的分割數 |

（$S(n,k)$ 是「$n$ 個不同的東西分成 $k$ 個沒有編號的非空堆」的方法數，叫第二類 Stirling 數；「$n$ 的分割數」是把 $n$ 寫成正整數相加、不管順序的方法數。兩個都在 [Stirling 數那一節](#u1-stirling)完整講，這裡先看小例子。）

**怎麼判斷「相不相同」**：問自己「把兩顆球（或兩個箱子）互換，算不算新的放法？」算新的就是不同，不算就是相同。

| 題目裡的說法 | 判斷 |
|---|---|
| 不同顏色的彈珠、編號 1 到 9 的元素、每個人、每個質因數 | 球**不同** |
| 相同的白球、書（不分哪本）、一包一包的糖、買幾盒肉 | 球**相同** |
| 不同的罐子、甲乙丙三組、函數的值 a、b、c、字串的第幾個位置 | 箱子**不同** |
| 分成 3 組（組沒有名字）、因數分解（不計順序） | 箱子**相同** |

#### 「每箱至少一個」為什麼要用排容

3 顆不同的球（a、b、c）放進 2 個不同的箱子，每箱至少一顆：

1. 全部放法：每顆球選一個箱子，$2^3=8$。
2. 不合格的：全在 1 號（1 種）、全在 2 號（1 種）。
3. 答案：$8-2=6$。

箱子多的時候，「1 號空」和「2 號空」這兩種情況會**重疊**（1、2 號都空），直接相減會扣太多，所以要用排容（單元 2）把扣太多的加回來：

$$k^n-\binom k1(k-1)^n+\binom k2(k-2)^n-\cdots$$

每一項的意思：$\binom k1{(k-1)^n}$ 是「先選 1 個箱子規定它空著，所有球只能放進剩下 $k-1$ 個箱子」；$\binom k2{(k-2)^n}$ 是「選 2 個箱子都空著」，這種放法在前一項被扣了兩次，要加回來。檢查 3 顆不同的球放進 3 個箱子、每箱至少一顆：$3^3-3\times2^3+3\times1^3=27-24+3=6$，就是每箱剛好一顆的 $3!=6$ 種 ✓。

把上面那 6 種的箱子編號拿掉（變成「分成 2 組」），a｜bc 和 bc｜a 就變成同一種，每種都被數了 $2!$ 次，所以 $6\div2!=3$，這就是 $S(3,2)$：{a}{bc}、{b}{ac}、{c}{ab}。

**這就是為什麼 Stirling 數 $S(n,k)$ ＝ onto 的個數 ÷ $k!$**，跟「組合 ＝ 排列 ÷ $r!$」是同一個道理：拿掉編號，就要除以編號的排法數。

#### 看到計數題，先問三個問題

1. 被分配的東西（球）有沒有區別？
2. 分配到的地方（箱子）有沒有區別？或是：順序重不重要？
3. 有沒有「至少一個」「最多幾個」「偶數個」這類限制？

前兩個問題決定用表格裡哪一格的公式，第三個問題決定要不要加上排容（單元 2）或生成函數（單元 3）。

!!! trap "常卡住的地方"
    - **字串、排成一列、密碼、信號都是「順序重要」**。把每個位置想成一個箱子，每個箱子放一個字母。
    - **函數 $f:A\to B$ 就是球放箱子**：$A$ 的元素是不同的球，$B$ 的元素是不同的箱子；onto 就是每個箱子至少一顆。
    - **不確定用哪個公式時，把題目的數字改小**（例如改成 2 顆球、2 個箱子），自己列出來數，再看哪個公式算得出一樣的答案。這招考試時也能用。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[基本計數原理](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/01.html)、[排列](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/02.html)、[組合與二項式定理](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/03.html)：公式與定理整理，適合讀完觀念課後對照。
    - **中文文章**：數學傳播〈[一個題目多種解法：談排列組合的教學](https://web.math.sinica.edu.tw/media/pdf/d291/29104.pdf)〉，跟這節一樣用小數量的例子帶你判斷該用哪種算法，並比較排容和分類兩種解法。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 4 個人裡選 2 個當正、副班長，有幾種？選 2 個當代表（沒有職位）呢？

??? quiz "看答案"
    正副班長有順序：$4\times3=12$。代表沒順序：$12\div2!=6=\binom42$。

**T-2.** 買 3 杯飲料，店裡有紅茶、綠茶兩種（可以重複），有幾種買法？用星星與隔板畫出來。

??? quiz "看答案"
    3 顆星、1 根隔板，4 個位置選 1 個放隔板：$\binom41=4$。★★★｜（3 紅）、★★｜★、★｜★★、｜★★★（3 綠）。

**T-3.** 「把 5 本不同的書分給 2 個人，每人至少一本」和「把 5 本不同的書分成 2 堆」差在哪？答案各是多少？

??? quiz "看答案"
    **分給 2 個人**：人有名字 → 箱子不同。每本書選給誰：$2^5=32$；扣掉「全給甲」「全給乙」這 2 種沒人拿到的，得 $32-2=$ **30**（這就是 onto）。

    **分成 2 堆**：堆沒有名字 → 箱子相同。上面 30 種裡，「甲拿 {1,2}、乙拿 {3,4,5}」和「甲拿 {3,4,5}、乙拿 {1,2}」變成同一種分堆，每種被數了 $2!$ 次：$30\div2!=$ **15** ＝ $S(5,2)$。


### 1.1 公式整理：四個基本模型 {#u1-1}

從 $n$ 種東西裡選 $r$ 個：

| | 不可重複 | 可重複 |
|---|---|---|
| **有順序**（排列） | $P(n,r)=\dfrac{n!}{ {(n-r)}!}$ | $n^r$ |
| **沒順序**（組合） | $\binom{n}{r}$ | $\binom{n+r-1}{r}$（重複組合） |

**每個公式怎麼來的**：

- $P(n,r)=n{(n-1)}\cdots{(n-r+1)}$：第 1 個位置有 $n$ 種、第 2 個位置剩 $n-1$ 種……第 $r$ 個位置剩 $n-r+1$ 種，連乘。寫成 $\frac{n!}{ {(n-r)}!}$ 只是把後面沒用到的 ${(n-r)}!$ 約掉。
- $n^r$：每個位置都有 $n$ 種，互不影響。
- $\binom nr=\frac{P(n,r)}{r!}=\frac{n!}{r!\,{(n-r)}!}$：每一組選法在排列裡被數了 $r!$ 次（觀念課的「組合 ＝ 排列 ÷ $r!$」）。
- $\binom{n+r-1}{r}$：星星與隔板，$r$ 顆星、$n-1$ 根隔板，共 $n+r-1$ 個位置選 $r$ 個放星。

**有相同元素的排列**：$n$ 個字母中有 $n_1$ 個一樣、$n_2$ 個一樣…… 排列數是 $\dfrac{n!}{n_1!\,n_2!\cdots}$。

**為什麼要除**：先假裝相同的字母不一樣（貼上編號 $A_1,A_2$），排法有 $n!$ 種。但 $A_1A_2$ 互換以後看起來一樣，每種排法被重複數了 $n_1!$ 次（$n_1$ 個相同字母互相交換的方法數），其他字母也一樣，所以要除掉。例：AAB 有 $\frac{3!}{2!\,1!}=3$ 種：AAB、ABA、BAA。

#### 數長方形：挑邊，不要挑格子

100、105 年都考過：$m$ 條橫線和 $n$ 條直線最多能圍出幾個長方形（長方形可以重疊）。

**直接數格子很容易漏**：長方形有大有小，一格的、兩格並排的、整片的……一種一種數，很難確定有沒有漏掉或重複。

**換個角度：長方形由四條邊決定**。長方形的上邊、下邊各在一條橫線上，左邊、右邊各在一條直線上。所以：

- 每個長方形對應一組「2 條橫線＋2 條直線」（它的四條邊所在的線）。
- 反過來，任挑 2 條橫線、2 條直線，它們剛好圍出一個長方形：上下邊是那 2 條橫線，左右邊是那 2 條直線。

兩邊一一對應，所以「數長方形」可以換成「數挑線的方法」：挑橫線 $\binom m2$ 種、挑直線 $\binom n2$ 種，乘法原理相乘。

$$r(m,n)=\binom m2\binom n2$$

<figure class="fig">
<svg viewBox="0 0 360 200" role="img" aria-label="3 條橫線和 4 條直線交成格子。選上面和最下面兩條橫線當長方形的上下邊，選第 2、第 4 條直線當左右邊，中間塗色的就是它們圍出來的長方形。每一種「2 條橫線加 2 條直線」的選法剛好圍出一個長方形，所以一共 C(3,2)×C(4,2)=3×6=18 個。">
<rect class="ra" x="165" y="56" width="130" height="104"/>
<line class="la" x1="70" y1="56" x2="325" y2="56"/>
<text x="40" y="56" text-anchor="middle" dominant-baseline="central" class="ta">橫 1</text>
<line class="ln" x1="70" y1="108" x2="325" y2="108"/>
<text x="40" y="108" text-anchor="middle" dominant-baseline="central" class="sm">橫 2</text>
<line class="la" x1="70" y1="160" x2="325" y2="160"/>
<text x="40" y="160" text-anchor="middle" dominant-baseline="central" class="ta">橫 3</text>
<line class="ln" x1="100" y1="30" x2="100" y2="186"/>
<text x="100" y="15" text-anchor="middle" dominant-baseline="central" class="sm">直 1</text>
<line class="lb" x1="165" y1="30" x2="165" y2="186"/>
<text x="165" y="15" text-anchor="middle" dominant-baseline="central" class="tb">直 2</text>
<line class="ln" x1="230" y1="30" x2="230" y2="186"/>
<text x="230" y="15" text-anchor="middle" dominant-baseline="central" class="sm">直 3</text>
<line class="lb" x1="295" y1="30" x2="295" y2="186"/>
<text x="295" y="15" text-anchor="middle" dominant-baseline="central" class="tb">直 4</text>
</svg>
<figcaption>挑 2 條橫線當上下邊、2 條直線當左右邊，就決定一個長方形：這張圖有 3 條橫線、4 條直線，共 C(3,2)×C(4,2)=18 個</figcaption>
</figure>

**例子**：2 條橫線、3 條直線（兩個並排的正方形）。橫線只能挑那 2 條（$\binom22=1$ 種），直線挑 2 條有 $\binom32=3$ 種：左格、右格、兩格合起來的大長方形，一共 3 個。

**為什麼題目說「最多」**：線要畫成棋盤格，每條橫線都和每條直線相交，挑出來的四條線才一定圍得成長方形。如果有一條直線畫得太短，碰不到某條橫線，有些組合就圍不起來，個數會變少。

<div id="ex-100-q1"></div>

!!! example "100 Q1（10%）、105 Q3（15）"
    兩年考的是同一題。下面是 100 Q1 的原文；105 Q3 把 maximum 寫成斜體 *maximum*，在 Derive a formula for $r(m,n)$ 後面多了 and justify your answer（要說明理由），配分寫成 (15)。

    <div class="en-q" markdown="1">

    1\. (10%) Let $m\gt1$ and $n\gt1$ be two positive integers. Let $r(m,n)$ denotes the maximum number of rectangles defined by $m$ horizontal lines and $n$ vertical lines in a plane. Derive a formula for $r(m,n)$. Note that rectangles may overlap. For example, let $m=2$ and $n=3$ (<svg viewBox="0 0 46 24" width="46" height="24" style="vertical-align:middle" role="img" aria-label="兩個並排的正方形：2 條橫線、3 條直線"><path d="M2 2H44V22H2ZM23 2V22" style="fill:none;stroke:currentColor;stroke-width:1.5"/></svg>), $r(2,3)=3$, not 2.

    </div>

    **這題在問什麼**　平面上畫 $m$ 條橫線（horizontal lines）、$n$ 條直線（vertical lines），$m,n\ge2$。問這些線**最多**（maximum）能圍出幾個長方形（rectangles），長方形可以互相重疊（may overlap）。題目的例子：2 條橫線、3 條直線畫成兩個並排的正方形，長方形有 3 個（左格、右格、兩格合起來），不是 2 個。要推出 $r(m,n)$ 的公式（derive a formula）。

    **怎麼解**

    1. 不要數格子，改數「長方形的四條邊落在哪幾條線上」（上面的方法）。
    2. 說明「挑 2 條橫線＋2 條直線」和「長方形」一一對應。
    3. 乘法原理：挑橫線 $\binom m2$ 種、挑直線 $\binom n2$ 種。

    **詳解**　線畫成棋盤格（每條橫線都和每條直線相交）時，長方形最多。

    - **長方形 → 線**：每個長方形的上、下邊各落在一條橫線上，左、右邊各落在一條直線上，所以每個長方形決定一組「2 條橫線、2 條直線」；不同的長方形，四條邊所在的線不會完全一樣。
    - **線 → 長方形**：任挑 2 條橫線、2 條直線，它們剛好圍出一個長方形。

    兩邊一一對應：

    $$\begin{aligned}r(m,n)&=\binom m2\binom n2\\&=\frac{m(m-1)\,n(n-1)}{4}\end{aligned}$$

    $m=2$、$n=3$ 時是 $1\times3=3$，跟題目的例子一樣。

    **105 年要 justify**：上面兩個方向的對應就是理由，再加一句「線若沒有全部互相相交，有些組合圍不起來，個數只會更少，所以棋盤格是最多的情況」。

    **答案**：$r(m,n)=\dbinom m2\dbinom n2$，也就是 $\dfrac{m{(m-1)}n{(n-1)}}4$。

<div class="vq" data-qid="v-100-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q1.** 同樣是橫線、直線圍成的棋盤格，這次線的間距都一樣，還要數其中有幾個正方形。

<div class="en-q" markdown="1">

Five horizontal lines and seven vertical lines are drawn so that consecutive lines are one unit apart, forming a grid of ${4\times6}$ unit squares.

(a) How many rectangles (squares included) are formed by these lines?

(b) How many of these rectangles are squares?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 跟原題一樣：挑 2 條橫線、2 條直線。(b) 正方形要求上下兩條橫線的距離，等於左右兩條直線的距離：照邊長 $k$ 分類，每一類用乘法原理。

    **詳解**　(a) 挑 2 條橫線有 $\binom52=10$ 種，挑 2 條直線有 $\binom72=21$ 種：

    $$\binom52\binom72=10\times21=210$$

    (b) 邊長 $k$ 的正方形：上下兩條橫線相距 $k$，5 條橫線裡有 ${5-k}$ 對；左右兩條直線相距 $k$，7 條直線裡有 ${7-k}$ 對。橫的方向只有 4 格，$k$ 最大是 4：

    $$4\cdot6+3\cdot5+2\cdot4+1\cdot3=24+15+8+3=50$$

    **答案**：(a) 210；(b) 50。

</div>

### 1.2 球放進箱子：四種情況 {#u1-2}

這是中山最愛考的模型。$n$ 個球放進 $k$ 個箱子：

| 球 | 箱子 | 允許空箱 | 每箱至少一個 | 考古題 |
|---|---|---|---|---|
| 不同 | 不同 | $k^n$ | $k!\,S(n,k)$（＝ onto 函數數） | [111 Q8](#ex-111-q8)、[114 Q3](#ex-114-q3) |
| 相同 | 不同 | $\binom{n+k-1}{k-1}$ | $\binom{n-1}{k-1}$ | [110 Q8](#ex-110-q8)、[113 Q1](#ex-113-q1)、[115 A2](#ex-115-a2) |
| 不同 | 相同 | $\sum_{i=1}^{k} S(n,i)$ | $S(n,k)$ | [113 Q5](#ex-113-q5) |
| 相同 | 相同 | $p(n,1)+\cdots+p(n,k)$（整數分割） | $p(n,k)$ | — |

**表裡每一格怎麼來的**：

- **不同球、不同箱、可空**：每顆球各自挑一個箱子，$k\times k\times\cdots\times k=k^n$。
- **相同球、不同箱、可空**：星星與隔板，$n$ 顆星、$k-1$ 根隔板 → $\binom{n+k-1}{k-1}$。
- **相同球、不同箱、不可空**：**先每箱放一顆**，剩下 $n-k$ 顆隨便放 → $\binom{ {(n-k)}+k-1}{k-1}=\binom{n-1}{k-1}$。也可以想成 $n$ 顆星排一列有 $n-1$ 個空隙，挑 $k-1$ 個空隙插隔板（同一個空隙不能插兩根，所以每箱至少一顆）。
- **不同球、相同箱**：就是下面的 Stirling 數 $S(n,k)$，[下一節](#u1-stirling)完整講。可以空箱時，依「實際用了幾個箱子」分類相加。
- **不同球、不同箱、不可空**：先分成 $k$ 組（$S(n,k)$ 種），再把 $k$ 組分給 $k$ 個有編號的箱子（$k!$ 種）。
- **相同球、相同箱**：只看「每箱幾顆」，就是整數分割，[下一節最後](#u1-stirling)有。$p(n,k)$ 是把 $n$ 拆成剛好 $k$ 個正整數相加的方法數；可以空箱時，依「實際用了幾個箱子」把 $p(n,1)$ 到 $p(n,k)$ 加起來。

$S(n,k)$ 是**第二類 Stirling 數**：把 $n$ 個不同的東西分成 $k$ 個**沒有編號**的非空群組。常用值：$S(n,2)=2^{n-1}-1$、$S(4,2)=7$、$S(5,3)=25$、$S(6,3)=90$。這些數怎麼算出來的，看[Stirling 數這一節](#u1-stirling)。

onto 函數數（$|A|=n$ 映到 $|B|=k$ 且每個 $B$ 元素都被用到）用排容算：
$$k!\,S(n,k)=\sum_{i=0}^{k}(-1)^i\binom{k}{i}(k-i)^n$$

**這個式子怎麼讀**：$i$ 是「指定哪 $i$ 個 $B$ 元素沒被用到」。$i=0$ 那項 $k^n$ 是全部的函數；指定某 1 個沒被用到，每個 $A$ 元素只能選剩下的 $k-1$ 個，有 ${(k-1)^n}$ 個函數，選哪 1 個有 $\binom k1$ 種，要扣掉；同時 2 個沒被用到的被扣了兩次，加回 $\binom k2{(k-2)^n}$；正負交替，就是排容（單元 2）。

<div id="ex-111-q8"></div>

!!! example "111 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. [10%] How many ways are there to place 20 marbles of the same size in six distinct jars if each marble is a different color?

    </div>

    **這題在問什麼**　把 20 顆彈珠放進 6 個罐子，問有幾種放法。判斷靠兩個形容詞：

    - **each marble is a different color**：每顆彈珠顏色都不一樣，所以彈珠**分得出來**（球不同）。前面的 of the same size（大小一樣）不影響判斷，分不分得出來看的是顏色。
    - **six distinct jars**：distinct 是「不同的、有區別的」，罐子也分得出來（箱子不同）。相反詞是 identical（相同的）。

    題目沒說罐子不能空，所以可以有空罐子。

    **怎麼解**

    1. 判斷：球不同、箱子不同、可以空 → 上面表格第一列的 $k^n$。
    2. 每顆彈珠各自挑一個罐子，用乘法原理。

    **詳解**　第 1 顆彈珠有 6 個罐子可以選，第 2 顆也有 6 個……20 顆彈珠的選擇互不影響：

    $$\underbrace{6\times6\times\cdots\times6}_{20\text{ 個 }6}=6^{20}$$

    **答案**：$6^{20}$（不能用計算機，寫成次方就是答案）。

<div class="vq" data-qid="v-111-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q8.** 同樣是彈珠放進不同的罐子，差別在彈珠分不分得出來、可不可以有空罐。

<div class="en-q" markdown="1">

Ten marbles are to be placed in four distinct jars. In how many ways can this be done if

(a) the marbles all have different colors?

(b) the marbles are identical?

(c) the marbles are identical and every jar must receive at least one marble?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先判斷球（彈珠）分不分得出來、箱子（罐子）分不分得出來，再看能不能有空的。(a) 球不同、箱子不同：每顆球各自挑罐子。(b) 球相同、箱子不同：數 ${x_1+x_2+x_3+x_4=10}$ 的非負整數解（星棒法）。(c) 每個 ${x_i\ge1}$：先每個罐子放 1 顆。

    **詳解**

    - (a) 每顆彈珠有 4 個罐子可以挑，10 顆各自獨立：${4^{10}=1048576}$。
    - (b) 只看每個罐子放幾顆：${x_1+x_2+x_3+x_4=10}$，${x_i\ge0}$。10 顆球和 3 根隔板排成一列：${\binom{13}{3}=286}$。
    - (c) 先在每個罐子放 1 顆，剩下 6 顆隨便放：${y_1+y_2+y_3+y_4=6}$，${\binom{9}{3}=84}$。

    **答案**：(a) ${4^{10}=1048576}$；(b) ${\binom{13}3=286}$；(c) ${\binom93=84}$。

</div>

<div id="ex-113-q1"></div>

!!! example "113 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. [10%] In how many ways can we distribute nine identical white balls into three distinct buckets so that the third bucket has an even number of balls in it?

    </div>

    **這題在問什麼**　9 顆**相同**的白球（identical：分不出來）分到 3 個**不同**的桶子（distinct buckets），條件是**第 3 個桶子**裡的球數是偶數（an even number，0 也算偶數）。前兩個桶子沒有限制，可以是空的。問有幾種分法。

    **怎麼解**

    1. 判斷：球相同、箱子不同 → 星星與隔板。
    2. 只有第 3 桶有限制，就照「第 3 桶放幾顆」分情況，剩下的球放進前兩桶。
    3. 各情況相加。

    **詳解**　第 3 桶放 $0,2,4,6,8$ 顆時，剩下 $9,7,5,3,1$ 顆放進前兩桶。剩 $m$ 顆放進 2 個桶有 $m+1$ 種（第 1 桶放 0 到 $m$ 顆，第 2 桶拿剩下的），所以分別是 10、8、6、4、2 種：
    $$10+8+6+4+2=30$$

    **答案**：30。

<div class="vq" data-qid="v-113-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q1.** 同樣是相同的球分到不同的桶子，條件改成第 3 桶的球數是 3 的倍數。

<div class="en-q" markdown="1">

In how many ways can we distribute ten identical balls into three distinct buckets so that the number of balls in the third bucket is a multiple of 3? (Zero counts as a multiple of 3.)

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照第 3 桶的球數分類：0、3、6、9。每一類把剩下的球分到前兩桶，前兩桶沒有限制。

    **詳解**　第 3 桶放 $c$ 顆，剩下 ${10-c}$ 顆分給前兩桶：${a+b=10-c}$ 的非負整數解有 ${11-c}$ 組（$a$ 可以是 0 到 ${10-c}$）。

    - ${c=0}$：11 組。
    - ${c=3}$：8 組。
    - ${c=6}$：5 組。
    - ${c=9}$：2 組。

    合計 ${11+8+5+2=26}$。

    **答案**：26。

</div>

<div id="ex-110-q8"></div>

!!! example "110 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. [10%] How many integer solutions are there of the equation ${c_1+c_2+c_3+c_4+c_5}=37$ if $0\le c_i$ for all $1\le c_i\le5$?

    </div>

    **這題在問什麼**　$c_1+c_2+c_3+c_4+c_5=37$ 有幾組整數解，條件是每個 $c_i\ge0$。題目最後的 for all $1\le c_i\le5$ 是筆誤，應該是 for all $1\le i\le5$（$i=1$ 到 5 每一個都要 $c_i\ge0$）：如果真的要 $1\le c_i\le5$，5 個數加起來最多 25，不可能等於 37。

    **怎麼解**

    1. 非負整數解 ＝ 相同的球放進不同的箱子、可以空（上面表格第二列）。
    2. 37 顆星、4 根隔板，用星星與隔板。

    **詳解**　37 個相同的 1 分給 5 個變數，每個變數可以是 0：37 顆星和 4 根隔板排成一列，共 41 個位置，選 4 個放隔板：

    $$\begin{aligned}\binom{37+5-1}{5-1}&=\binom{41}{4}\\&=\frac{41\times40\times39\times38}{4\times3\times2\times1}\\&=101270\end{aligned}$$

    **答案**：$\binom{41}4=101270$。

<div class="vq" data-qid="v-110-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q8.** 同樣是數整數解，這次每個變數的下限不一樣，有一個還可以是負的。

<div class="en-q" markdown="1">

How many integer solutions are there of the equation ${c_1+c_2+c_3+c_4=30}$ if ${c_1\ge2}$, ${c_2\ge0}$, ${c_3\ge5}$, and ${c_4\ge-3}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　換變數，讓每個變數的下限都變成 0：${d_1=c_1-2}$、${d_3=c_3-5}$、${d_4=c_4+3}$，再用星棒法。

    **詳解**　代進去：

    $$(d_1+2)+c_2+(d_3+5)+(d_4-3)=30$$

    整理得 ${d_1+c_2+d_3+d_4=26}$，四個變數都 ${\ge0}$。26 顆星、3 根棒：${\binom{29}{3}=3654}$。

    $c_4$ 的下限是負的，換變數時是加 3，右邊反而變大：${30-2-5+3=26}$。

    **答案**：${\binom{29}3=3654}$。

</div>

<div id="ex-113-q5"></div>

!!! example "113 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. [10%] How many three-factor unordered factorizations, where each factor is greater than 1, are there for 389,298?

    </div>

    **這題在問什麼**　把 389,298 寫成 **3 個因數相乘**（three-factor factorization），問有幾種寫法。兩個條件：

    - **unordered**：不計順序，$2\times3\times64883$ 和 $3\times2\times64883$ 算同一種。
    - **each factor is greater than 1**：每個因數都大於 1，不能寫成 $1\times\cdots$。

    **怎麼解**

    1. 先做質因數分解。
    2. 質數都不同的話，每個質數是一顆「不同的球」，3 個因數是 3 個箱子。
    3. unordered → 箱子沒有編號（相同）；每個因數大於 1 → 每個箱子至少一顆球。所以答案是 $S{(n,3)}$。

    **詳解**　**質因數分解**：$389298=2\times3\times7\times13\times23\times31$，剛好 6 個**不同**質數。不能用計算機時，從小的質數一個一個試：是偶數，$\div2=194649$；數字和 $1+9+4+6+4+9=33$ 是 3 的倍數，$\div3=64883$；$64883=7\times9269$；$9269=13\times713$；$713=23\times31$。

    **判斷**：每個質數是「不同的球」，3 個因數「沒有順序」→ 箱子相同；每個因數大於 1 → 不可空箱。

    **答案**：$S{(6,3)}=90$。每一種分組對應一種分解：同一組的質數乘起來就是一個因數，例如 {2,3}{7,13}{23,31} → $6\times91\times713$。質數都不同，不同的分組乘出來一定不同。

    $S{(6,3)}$ 用遞迴 $S{(n,k)}=S{(n-1,k-1)}+{k\,S{(n-1,k)}}$ 算：$S{(5,2)}=15$、$S{(5,3)}=25$，所以 $S{(6,3)}=15+3\times25=90$。

<div class="vq" data-qid="v-113-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q5.** 同樣是把一個數分解成 3 個大於 1 的因數，再問因數有順序時有幾種。

<div class="en-q" markdown="1">

(a) How many three-factor unordered factorizations, where each factor is greater than 1, are there for 2310?

(b) How many are there if the order of the factors matters? (For example, ${2\cdot3\cdot385}$ and ${3\cdot2\cdot385}$ are counted as different.)

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先質因數分解：${2310=2\cdot3\cdot5\cdot7\cdot11}$，5 個不同的質數。(a) 把 5 個質數分成 3 個沒有順序、不能空的組：Stirling 數 ${S(5,3)}$。(b) 有順序就是分好的 3 組再排順序，乘 ${3!}$。

    **詳解**　(a) 每個因數大於 1，所以每組至少一個質數；因數沒有順序，組也沒有順序。5 個質數分成 3 組，組的大小只有兩種：

    - 3、1、1：挑 3 個放同一組，${\binom53=10}$ 種。
    - 2、2、1：先挑單獨的那個（5 種），剩下 4 個配成兩對（3 種），${5\times3=15}$ 種。

    合計 ${10+15=25}$，就是 ${S(5,3)=25}$。

    (b) 質數都不同，每一種分解的 3 個因數都不一樣，排順序有 ${3!=6}$ 種：${25\times6=150}$。

    **答案**：(a) ${S(5,3)=25}$；(b) 150。

</div>

<div id="ex-114-q3"></div>

!!! example "114 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. Let $A=\{1,2,3,4,5,6,7,8,9\}$ and $B=\{a,b,c,d,e,f,g,h\}$. Determine the number of functions $f:A\to B$, where

    (a) [5%] $f(A)=\{a,b,c\}$

    (b) [5%] $|f(A)|=3$

    </div>

    **這題在問什麼**　$A$ 有 9 個元素、$B$ 有 8 個元素，數函數 $f:A\to B$ 有幾個。$f(A)$ 是**像集**（image）：把每個 $f(x)$ 收集起來的集合，也就是「實際被用到的值」。

    - (a) $f(A)=\{a,b,c\}$：實際用到的值**剛好**是 a、b、c，三個都要用到，其他字母都不能用。
    - (b) $|f(A)|=3$：實際用到的值剛好有 3 個，但沒有指定是哪 3 個。

    **怎麼解**

    1. (a) 就是 9 個元素映到 $\{a,b,c\}$ 的 onto 函數（每個值都要被用到），用排容。
    2. (b) 先選像集是哪 3 個字母，每一種選法的函數個數都跟 (a) 一樣。

    **詳解**　(a) 9 個元素映到 $\{a,b,c\}$ 且三個都要用到 → onto：
    $$\begin{aligned}&3^9-\binom31 2^9+\binom32 1^9\\&=19683-1536+3\\&=18150\end{aligned}$$

    $3^9$ 是只用 a、b、c 的所有函數；扣掉「某一個值沒用到」的 $\binom31 2^9$；「兩個值都沒用到」被扣了兩次，加回 $\binom32 1^9$。

    (b) 先從 8 個裡選 3 個當像集，再 onto：$\binom83\times18150=56\times18150=1016400$。

<div class="vq" data-qid="v-114-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q3.** 同樣是數「像集指定好」的函數，換成 7 個元素送到 6 個元素。

<div class="en-q" markdown="1">

Let ${A=\{1,2,3,4,5,6,7\}}$ and ${B=\{a,b,c,d,e,f\}}$. Determine the number of functions ${f:A\to B}$, where

(a) ${f(A)=\{a,b,c,d\}}$

(b) ${|f(A)|=4}$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 像集剛好是 $\{a,b,c,d\}$，就是從 $A$ 映成到 $\{a,b,c,d\}$ 的函數：用排容，所有只用這 4 個字母的函數，扣掉漏掉某些字母的。(b) 先挑像集是哪 4 個字母 ${\binom64}$，每一種的個數都跟 (a) 一樣。

    **詳解**　(a) 只用 $a,b,c,d$ 的函數有 $4^7$ 個。排容扣掉沒用到某些字母的：

    $$4^7-\binom41 3^7+\binom42 2^7-\binom43 1^7=16384-8748+768-4=8400$$

    (b) 像集是 $B$ 的某個 4 元子集，有 ${\binom64=15}$ 種挑法，每一種有 8400 個函數：${15\times8400=126000}$。

    **答案**：(a) 8400；(b) 126000。

</div>

### Stirling 數：定義、公式、遞迴、查表 {#u1-stirling}

上面的表一直用到 $S(n,k)$，這一節把它講完整。中山考的是**第二類 Stirling 數**（113 Q5 的 $S(6,3)$；114 Q3 的 onto 個數也等於 $3!\,S(9,3)$）；最後附上第一類 Stirling 數和「Stirling 公式」，名字很像，但是不同的東西。

#### 定義：分組，組沒有名字

$S(n,k)$ ＝ 把 $n$ 個**不同**的東西分成 $k$ 組，每組至少一個，**組沒有名字**（只看誰跟誰同一組）。

例：$S(4,2)$，把 a、b、c、d 分成 2 組，全部列出來：

| 分法 | 個數 |
|---|---|
| 一組 1 個、一組 3 個：{a}{bcd}、{b}{acd}、{c}{abd}、{d}{abc} | 4 |
| 兩組各 2 個：{ab}{cd}、{ac}{bd}、{ad}{bc} | 3 |
| **合計** | **7** |

{ab}{cd} 和 {cd}{ab} 是同一種，因為組沒有名字。

#### 公式一：onto 個數 ÷ $k!$

$$S(n,k)=\frac{1}{k!}\sum_{i=0}^{k}(-1)^i\binom{k}{i}(k-i)^n$$

- **分子**是 onto 的個數：$n$ 個不同的球放進 $k$ 個**有編號**的箱子、每箱至少一個（上一節的排容式）。
- **除以 $k!$**：把箱子的編號拿掉。同一種分組，給 $k$ 組貼上 1 到 $k$ 號有 $k!$ 種貼法，onto 把它們當成不同的，所以要除掉。跟「組合 ＝ 排列 ÷ $r!$」是同一個道理。

例：

$$\begin{aligned}S(4,2)&=\frac{1}{2!}\Big(2^4-\binom21\cdot1^4\\&\qquad+\binom22\cdot0^4\Big)\\&=\frac{16-2+0}{2}=7\ \checkmark\end{aligned}$$

#### 公式二：遞迴（看最後一個東西）

$$\begin{aligned}S(n,k)&=S(n-1,k-1)\\&\quad+k\cdot S(n-1,k)\end{aligned}$$

看第 $n$ 個東西（叫它 ★）怎麼放，只有兩種情況：

- **★ 自己一組**：其他 $n-1$ 個要分成剩下的 $k-1$ 組 → $S(n-1,k-1)$。
- **★ 跟別人同組**：先把其他 $n-1$ 個分成 $k$ 組（$S(n-1,k)$ 種），★ 再挑一組加進去。這 $k$ 組成員都不一樣、分得出來，★ 加進不同組就是不同的分法 → 乘 $k$。

例：$S(4,2)=S(3,1)+2\cdot S(3,2)=1+2\times3=7$ ✓。

邊界：$S(n,1)=1$（全部一組）、$S(n,n)=1$（每個自己一組）、$k\gt n$ 時 $S(n,k)=0$。

#### 查表：照遞迴一列一列填

每一格 ＝ **左上那格 ＋（這一欄的 $k$）× 正上方那格**：

| $n\backslash k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | | | | | |
| 2 | 1 | 1 | | | | |
| 3 | 1 | 3 | 1 | | | |
| 4 | 1 | 7 | 6 | 1 | | |
| 5 | 1 | 15 | 25 | 10 | 1 | |
| 6 | 1 | 31 | 90 | 65 | 15 | 1 |
| 7 | 1 | 63 | 301 | 350 | 140 | 21 |

例：$S(5,3)$ ＝ 左上 $S(4,2)=7$ ＋ $3\times$ 正上方 $S(4,3)=6$ ＝ $7+18=25$。
$S(6,3)=S(5,2)+3\cdot S(5,3)=15+75=90$，就是 113 Q5 的答案。

考試時 $n$ 不大（7 以內），**畫這張表最快也最不容易錯**；只要一個值時，用公式一也很快。

#### 常用的封閉形式（都可以自己推）

- $S(n,2)=2^{n-1}-1$：onto 到 2 個有編號的箱子是 $2^n-2$（每個東西選一箱，扣掉全在同一箱的 2 種），再除以 $2!$。
- $S(n,n-1)=\binom n2$：$n$ 個分成 $n-1$ 組，一定是「一組 2 個、其他都單獨」，只要選哪 2 個同組。
- $S(n,3)=\dfrac{3^n-3\cdot2^n+3}{6}$：公式一代 $k=3$。

#### 和球放箱子的關係

| 問題 | 答案 |
|---|---|
| $n$ 個不同的球放進 $k$ 個**相同**的箱子，每箱至少一個 | $S(n,k)$ |
| 同上，但可以有空箱 | $S(n,1)+S(n,2)+\cdots+S(n,k)$（依實際用了幾個箱子分類） |
| $n$ 個不同的球放進 $k$ 個**不同**的箱子，每箱至少一個（onto） | $k!\,S(n,k)$ |
| 把 $n$ 個東西分組，組數不限 | Bell 數 $B_n=\sum_k S(n,k)$，例如 $B_4=1+7+6+1=15$ |

#### 整數分割：球相同、箱子也相同

$p(n,k)$ ＝ 把 $n$ 寫成**剛好 $k$ 個**正整數的和、不計順序。例：$p(6,3)=3$：$4+1+1$、$3+2+1$、$2+2+2$。

遞迴 $p(n,k)=p(n-1,k-1)+p(n-k,k)$：有一部分是 1 → 拿掉它，剩 $n-1$ 分成 $k-1$ 份；每部分都 $\ge2$ → 每部分減 1，剩 $n-k$ 分成 $k$ 份。驗算 $p(6,3)=p(5,2)+p(3,3)=2+1=3$ ✓。數字小的時候直接列最快。

#### 名字很像，別搞混

- **第一類 Stirling 數** $\left[{n \atop k}\right]$：$n$ 個人坐 $k$ 張**圓桌**（每桌至少一人）的方法數。遞迴 $\left[{n \atop k}\right]=\left[{n-1 \atop k-1}\right]+{(n-1)}\left[{n-1 \atop k}\right]$：新來的人自己開一桌，或坐到已經坐好的 $n-1$ 人之中某人的左手邊。中山 111–115 沒有考。
- **Stirling 公式** $n!\approx\sqrt{2\pi n}\left(\dfrac ne\right)^n$：估計 $n!$ 有多大，不是計數公式。資料結構會用到它的結果 $\log_2 n!=\Theta(n\log n)$，這就是「用比較來排序至少要 $\Omega(n\log n)$ 次比較」的原因。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[排容原理](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/04.html)的後半有 Stirling Number of The Second Kind 的定理和 $S(m,n)$ 數值表，可以拿來對照上面的表。
    - **中文筆記**：〈[【離散數學】關係和函數](https://hackmd.io/@LukeTseng/rkUVTeKcMl)〉第 5 節「第二型 Stirling 數」，從映成函數講到 Stirling 數，最後整理六種物體分配問題，跟 1.2 的表是同一件事。

#### 換你試試

**S-1.** 用三種方法算 $S(5,2)$：公式一、遞迴、封閉形式。

??? quiz "看答案"
    - 公式一：$\frac{1}{2!}\left(2^5-\binom21\cdot1^5+\binom22\cdot0^5\right)=\frac{32-2+0}{2}=$ **15**
    - 遞迴：$S(5,2)=S(4,1)+2\cdot S(4,2)=1+2\times7=15$
    - 封閉形式：$2^{5-1}-1=16-1=15$

**S-2.** 用查表的規則算 $S(6,4)$。

??? quiz "看答案"
    左上 $S(5,3)=25$ ＋ $4\times$ 正上方 $S(5,4)=10$：$S(6,4)=25+40=$ **65**。

**S-3.** 5 個不同的人住進 3 間一模一樣的房間，可以有空房，有幾種住法？

??? quiz "看答案"
    人不同、房間相同（沒有名字）、可以空 → 依實際用了幾間分類：

    $S(5,1)+S(5,2)+S(5,3)=1+15+25=$ **41**。

**S-4.** 6 本不同的書分給甲、乙、丙，每人至少一本，有幾種？

??? quiz "看答案"
    人有名字 → 箱子不同、不可空 → onto ＝ $3!\cdot S(6,3)=6\times90=$ **540**。

    用排容驗算：$3^6-\binom31 2^6+\binom32 1^6=729-192+3=540$ ✓。

### 1.3 插空法與不相鄰 {#u1-3}

**要某些東西不相鄰**：先排其他的，再把它們插進「空隙」。$m$ 個東西排好有 $m+1$ 個空隙（中間 $m-1$ 個，加上頭尾 2 個），每個空隙最多放一個，被插進去的東西就不會相鄰。

<div id="ex-115-a1"></div>

!!! example "115 A1（7 分）"
    <div class="en-q" markdown="1">

    **Simple-Answer Questions**

    Write down simple answers in answer sheet, e.g. (A1) ***Answer***, with one line for each Question-Answer pair. **7** points per question for a subtotal of **70** points.

    (A1) How many arrangements of the letters in ENGINEERING have no adjacent E's?

    </div>

    **這題在問什麼**　前兩行是 115 年 A 部分的說明：**簡答題**，答案卷上每題寫一行「題號＋答案」就好，不用寫過程，每題 7 分，共 70 分。

    題目問：把 ENGINEERING 這 11 個字母重新排列（arrangements），**任兩個 E 都不排在隔壁**（no adjacent E's）的有幾種。

    **怎麼解**

    1. 數字母：哪些重複、各幾個。
    2. 插空法：先排不是 E 的字母，再把 E 插進空隙，每個空隙最多一個 E。

    **詳解**　字母：E×3、N×3、G×2、I×2、R×1，共 11 個。

    1. 先排 8 個非 E 字母：$\dfrac{8!}{3!\,2!\,2!}=1680$。
    2. 8 個字母有 9 個空隙，選 3 個放 E（E 都一樣，所以用組合）：$\binom93=84$。

    **答案**：$1680\times84=141120$。

<div class="vq" data-qid="v-115-a1" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A1.** 同樣是「某個字母不能相鄰」的排列，換成 MISSISSIPPI 的 S。

<div class="en-q" markdown="1">

How many arrangements of the letters in MISSISSIPPI have no adjacent S's?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　插空法：先排不是 S 的字母，再把 4 個 S 插進空隙，每個空隙最多一個。

    **詳解**　不是 S 的字母是 M、I、I、I、I、P、P 共 7 個（4 個 I、2 個 P），排法 ${\dfrac{7!}{4!\,2!}=105}$。7 個字母的前面、後面和中間一共 8 個空隙，4 個 S 都一樣，挑 4 個空隙各放一個：${\binom84=70}$。

    $$105\times70=7350$$

    **答案**：${105\times70=7350}$。

</div>

<div id="ex-115-a6"></div>

!!! example "115 A6（7 分）"
    <div class="en-q" markdown="1">

    (A6) Let $S=\{1,2,3,4,5,6,7,8,9\}$. What is the total number of 3-member subsets of $S$ without consecutive integers, e.g. $\{1,3,5\}$ but not $\{1,2,8\}$?

    </div>

    **這題在問什麼**　從 1 到 9 選 3 個數組成子集合（3-member subsets：3 個元素的子集，沒有順序），規定**沒有兩個數是連續整數**（without consecutive integers）。題目給的例子：{1, 3, 5} 可以；{1, 2, 8} 不行，因為 1 和 2 連續。簡答題，只寫答案。

    **怎麼解**

    1. 「不能相鄰」想到插空法：沒被選的數排成一列，被選的數插進空隙。
    2. 套公式 $\binom{n-k+1}{k}$，$n=9$、$k=3$。

    **詳解**　**公式**：從 $\{1,\dots,n\}$ 選 $k$ 個互不相鄰的數，共 $\binom{n-k+1}{k}$ 種。

    **原因一（插空法）**：沒被選的 $n-k$ 個數排成一列，有 $n-k+1$ 個空隙；被選的 $k$ 個數各佔一個空隙，就不會相鄰 → $\binom{n-k+1}{k}$。

    **原因二（平移）**：選出的 $a_1\lt a_2\lt\cdots\lt a_k$ 不相鄰 ⇔ $a_{i+1}\ge a_i+2$。令 $b_i=a_i-{(i-1)}$，則 $b_{i+1}\ge b_i+1$，只要嚴格遞增就好，而且 $b_k\le n-{(k-1)}$。所以變成從 $\{1,\dots,n-k+1\}$ 任選 $k$ 個，反過來也一一對應。

    **答案**：$\binom{9-3+1}{3}=\binom{7}{3}=35$。

<div class="vq" data-qid="v-115-a6" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A6.** 同樣是挑子集合、數字不能太靠近，條件從「不相鄰」改成「任兩個數至少差 3」。

<div class="en-q" markdown="1">

Let ${S=\{1,2,\ldots,15\}}$. How many 3-member subsets of $S$ are there in which any two members differ by at least 3, e.g. $\{1,4,9\}$ but not $\{1,3,9\}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　三個數由小排到大 ${a\lt b\lt c}$，條件是 ${b-a\ge3}$、${c-b\ge3}$。把多出來的間隔「壓掉」：令 ${a'=a}$、${b'=b-2}$、${c'=c-4}$，就變成從比較小的範圍裡隨便挑 3 個不同的數。

    **詳解**　令 ${a'=a}$、${b'=b-2}$、${c'=c-4}$：

    - ${b-a\ge3}$ 等於 ${b'-a'\ge1}$，也就是 ${a'\lt b'}$；同理 ${b'\lt c'}$。
    - ${c\le15}$ 等於 ${c'\le11}$，而且 ${a'\ge1}$。

    所以 $\{a,b,c\}$ 和「從 1 到 11 挑 3 個不同的數」一一對應：${\binom{11}{3}=165}$。

    跟原題比：不相鄰是相差至少 2，每個數往前壓 1 格，所以是 ${\binom{9-3+1}3}$；這裡相差至少 3，每個數要多壓 1 格。

    **答案**：${\binom{11}3=165}$。

</div>

#### 要相鄰：先綁成一包

上面的插空法處理「不相鄰」；反過來，題目要某些東西**全部排在一起**（must be next to each other），就先把它們**綁成一包**：

1. **包外**：一包當成一個單位，和其他東西一起排。
2. **包內**：包裡的東西自己再排。
3. 兩步相乘（乘法原理）。

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="6 本 C++ 書和一包 Java 書排成一列：7 本 Java 綁成一包，當成一個單位，和 6 本 C++ 一共 7 個單位排列，有 7! 種；包裡面的 7 本 Java 自己再排，也有 7! 種。">
<rect class="fb" x="8" y="56" width="30" height="40" rx="4"/>
<text x="23" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<rect class="fb" x="42" y="56" width="30" height="40" rx="4"/>
<text x="57" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<rect class="dash" x="75" y="50" width="146" height="52" rx="6"/>
<rect class="fa" x="78" y="56" width="18" height="40" rx="3"/>
<text x="87" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="98" y="56" width="18" height="40" rx="3"/>
<text x="107" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="118" y="56" width="18" height="40" rx="3"/>
<text x="127" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="138" y="56" width="18" height="40" rx="3"/>
<text x="147" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="158" y="56" width="18" height="40" rx="3"/>
<text x="167" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="178" y="56" width="18" height="40" rx="3"/>
<text x="187" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fa" x="198" y="56" width="18" height="40" rx="3"/>
<text x="207" y="76" text-anchor="middle" dominant-baseline="central" class="ta">J</text>
<rect class="fb" x="226" y="56" width="30" height="40" rx="4"/>
<text x="241" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<rect class="fb" x="260" y="56" width="30" height="40" rx="4"/>
<text x="275" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<rect class="fb" x="294" y="56" width="30" height="40" rx="4"/>
<text x="309" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<rect class="fb" x="328" y="56" width="30" height="40" rx="4"/>
<text x="343" y="76" text-anchor="middle" dominant-baseline="central" class="tb">C</text>
<text x="180" y="22" text-anchor="middle" dominant-baseline="central" class="sm">7 個單位（6 本 C++＋1 包 Java）排一列：7!</text>
<text x="140" y="124" text-anchor="middle" dominant-baseline="central" class="ta">包裡 7 本 Java 自己排：7!</text>
</svg>
<figcaption>Java 要全部相鄰：先綁成一包，再算「包外怎麼排」和「包內怎麼排」，相乘得 7!×7!</figcaption>
</figure>

**例子**：A、B、C、D 四個人排成一列，A、B 要相鄰。把 AB 綁成一包，和 C、D 共 3 個單位排列，有 $3!=6$ 種；包內 AB 或 BA 有 $2!=2$ 種，一共 $6\times2=12$ 種。

**有好幾包時**：每一包各自綁好，包外把「包」和剩下的單個東西一起排，再乘上每一包內部的排法。例如 C++ 一包、Java 一包：包外 $2!$ 種，再乘兩包各自的內部排法。

**分段排（一組做完才換下一組）**：規定「這 5 個一定排在最前面」，等於把隊伍切成兩段：前 5 個位置只放那 5 個，後面的位置放其他的。兩段各自排再相乘。跟綁成一包的差別是：包的位置已經固定（在最前面），不用再乘「包外怎麼排」。

**交錯排（alternate）**：兩種東西一個隔一個。先看個數：

- 個數相差 1：多的那種一定站頭尾，模式只有「多少多……少多」一種。
- 個數一樣：「甲乙甲乙……」或「乙甲乙甲……」，模式有 2 種。
- 相差 2 以上：不可能交錯。

模式定好以後，同一種東西在自己的位置上排列，相乘。

<div id="ex-102-q1"></div>

!!! example "102 Q1（9%）"
    <div class="en-q" markdown="1">

    1\. [9%] Ben works as a computer operator at National Sun Yat-sen University. One evening he finds that fifteen computer programs have been submitted earlier that day for batch processing. In how many ways can Ben order the processing of these programs if (a) [3%] there are no restrictions? (b) [3%] he considers five of the programs higher in priority than the others and wants to process those five first? (c) [3%] he first separates the programs into four of top priority, eight of lesser priority, and three of least priority, and he wishes to process the fifteen programs in such a way that the top-priority programs are processed first and the three programs of least priority are processed last?

    </div>

    **這題在問什麼**　Ben 要排 15 個程式（fifteen computer programs）的執行順序，15 個程式都不一樣，問有幾種排法：

    - (a) 沒有限制（no restrictions）。
    - (b) 其中 5 個比較優先（higher in priority），要先執行完這 5 個，再執行其他 10 個。
    - (c) 分成三級：4 個最優先（top priority）、8 個次之（lesser priority）、3 個最不優先（least priority）。最優先的 4 個最先做，最不優先的 3 個放最後，中間是那 8 個。

    **怎麼解**

    1. (a) 15 個不同的東西排一列：$15!$。
    2. (b)(c) 是上面的分段排：每一段放哪些程式已經固定，只有段內的順序可以變，每段各自排再相乘。

    **詳解**

    - **(a)** $15!=1307674368000$。
    - **(b)** 前 5 個位置排那 5 個優先的，$5!$ 種；後 10 個位置排其他的，$10!$ 種。共 $5!\times10!=435456000$。
    - **(c)** 三段各自排：$4!\times8!\times3!=5806080$。

    **答案**：(a) $15!$；(b) $5!\,10!$；(c) $4!\,8!\,3!$。

<div class="vq" data-qid="v-102-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q1.** 同樣是排工作的順序，條件換成「幾個工作要連在一起」和「兩個工作不能相鄰」。

<div class="en-q" markdown="1">

Twelve different jobs have been submitted to a computer for batch processing. In how many ways can the operator order the processing of these jobs if

(a) there are no restrictions?

(b) three particular jobs must be processed consecutively (in any order among themselves)?

(c) two particular jobs, $J_1$ and $J_2$, must not be processed one right after the other?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 全排列。(b) 要連在一起的三個工作綁成一個大工作，再乘它們內部的排法。(c) 反面比較好算：全部扣掉 $J_1$、$J_2$ 相鄰的。

    **詳解**

    - (a) ${12!=479001600}$。
    - (b) 三個工作綁成一包，和其他 9 個工作一共 10 個東西：${10!}$；包裡面三個工作的順序：${3!}$。合計 ${3!\,10!=21772800}$。
    - (c) $J_1$、$J_2$ 相鄰：綁成一包有 ${11!}$ 種，包裡面可以是 $J_1J_2$ 或 $J_2J_1$，再乘 2。不相鄰的個數：

    $$12!-2\cdot11!=11!\,(12-2)=10\cdot11!=399168000$$

    **答案**：(a) ${12!=479001600}$；(b) ${3!\,10!=21772800}$；(c) ${10\cdot11!=399168000}$。

</div>

<div id="ex-102-q2"></div>

!!! example "102 Q2（12%）"
    <div class="en-q" markdown="1">

    2\. [12%] A computer science professor has thirteen different programming books on a bookshelf. Six of the books deal with C++, the others with Java. In how many ways can the professor arrange these books on the shelf (a) [3%] if there are no restrictions? (b) [3%] if the languages should alternate? (c) [3%] if all the Java books must be next to each other? (d) [3%] if all the C++ books must be next to each other and all the Java books must be next to each other?

    </div>

    **這題在問什麼**　書架上有 13 本**不同的**程式書（thirteen different books）：6 本 C++，其他 7 本是 Java。問排成一列有幾種排法：

    - (a) 沒有限制。
    - (b) 兩種語言要交錯（alternate）：C++ 和 Java 一本隔一本。
    - (c) 7 本 Java 全部相鄰（next to each other）。
    - (d) 6 本 C++ 全部相鄰，而且 7 本 Java 也全部相鄰。

    **怎麼解**

    1. (a) 13 本不同的書排一列。
    2. (b) 先定「哪些位置放 Java」的模式，再排每種語言自己的書（上面的交錯排）。
    3. (c)(d) 用上面的綁成一包：包外排列 × 包內排列。

    **詳解**

    - **(a)** $13!=6227020800$。
    - **(b)** Java 7 本、C++ 6 本，相差 1 本，只能是 J C J C … J：Java 站頭尾和中間共 7 個位置，C++ 在 6 個空隙。模式只有 1 種；7 本 Java 在自己的位置排 $7!$ 種、6 本 C++ 排 $6!$ 種：$7!\times6!=3628800$。
    - **(c)** 7 本 Java 綁成一包，和 6 本 C++ 共 7 個單位：$7!$；包內 7 本 Java：$7!$。共 $7!\times7!=25401600$。
    - **(d)** C++ 一包、Java 一包。包外只有「C++ 包在左」或「Java 包在左」：$2!$；包內各自 $6!$、$7!$。共 $2\times6!\times7!=7257600$。

    **常見的錯**：(b) 多乘 2。兩種書數量一樣時才有「C++ 開頭」和「Java 開頭」兩種模式；這題 Java 多一本，C++ 不能站在頭尾。

    **答案**：(a) $13!$；(b) $7!\,6!$；(c) $7!\,7!$；(d) $2\cdot6!\,7!$。

<div class="vq" data-qid="v-102-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q2.** 同樣是不同的書排在書架上，換成三種科目。

<div class="en-q" markdown="1">

A student has twelve different books on a shelf: five mathematics books, four physics books, and three chemistry books. In how many ways can the books be arranged

(a) if books on the same subject must be next to each other?

(b) if only the mathematics books are required to be next to each other?

(c) if no two physics books are next to each other?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 每一科綁成一包：包的順序 × 每包裡面的順序。(b) 只綁數學書，其他書不管。(c) 插空法：先排不是物理的 8 本，物理書再插進空隙。

    **詳解**　(a) 三包排順序 ${3!}$，包裡面各自是 ${5!}$、${4!}$、${3!}$：

    $$3!\cdot5!\cdot4!\cdot3!=6\cdot120\cdot24\cdot6=103680$$

    (b) 5 本數學書綁成一包，和其他 7 本書一共 8 個東西，排法 ${8!}$；包裡面 ${5!}$。合計 ${8!\cdot5!=4838400}$。

    (c) 先排數學、化學共 8 本，有 ${8!}$ 種。8 本書有 9 個空隙，4 本物理書（每本都不同）挑 4 個空隙依序放進去：

    $$P(9,4)=9\cdot8\cdot7\cdot6=3024$$

    合計 ${8!\cdot3024=121927680}$。

    **答案**：(a) 103680；(b) 4838400；(c) 121927680。

</div>

### 1.4 多項式係數 {#u1-4}

${(x_1+\cdots+x_m)^n}$ 中 $x_1^{k_1}\cdots x_m^{k_m}$ 的係數是 $\dfrac{n!}{k_1!\cdots k_m!}$。**有係數的項要把係數的次方一起乘進去**。

**為什麼**：${(x_1+\cdots+x_m)^n}$ 是 $n$ 個括號相乘，乘開時每個括號挑一個變數。要得到 $x_1^{k_1}\cdots x_m^{k_m}$，就是決定「哪 $k_1$ 個括號挑 $x_1$、哪 $k_2$ 個括號挑 $x_2$……」。把每個括號挑的變數依序寫下來，就是一個由 $k_1$ 個 $x_1$、$k_2$ 個 $x_2$… 組成的字串，個數是有相同元素的排列 $\frac{n!}{k_1!\cdots k_m!}$。

例：${(x+y)^3}$ 中 $x^2y$ 的係數：三個括號挑 xxy、xyx、yxx，共 $\frac{3!}{2!\,1!}=3$ 種，所以係數是 3（跟二項式 $\binom31$ 一樣）。

<div id="ex-112-q1"></div>

!!! example "112 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. [10%] What is the coefficient of $ab^6c^8d^5$ in the expansion of ${(3a-b+5c+3d-8)^{25}}$?

    </div>

    **這題在問什麼**　把 ${(3a-b+5c+3d-8)^{25}}$ 乘開（expansion）以後，找 $ab^6c^8d^5$ 這一項前面的數字（coefficient，係數）。括號裡有 5 項：$3a$、$-b$、$5c$、$3d$ 和常數 $-8$。

    **怎麼解**

    1. 乘開時，25 個括號各挑一項相乘，用多項式係數。
    2. 先檢查次方：$a,b,c,d$ 的次方加起來是 20，剩下的 5 個括號挑常數 $-8$。
    3. 每一項前面的係數（3、−1、5、3、−8）要照次方一起乘進去，最後判斷正負號。

    **詳解**　次方加起來 $1+6+8+5=20$，所以常數項 $-8$ 用了 $25-20=5$ 次。

    $$\begin{aligned}&\frac{25!}{1!\,6!\,8!\,5!\,5!}\\&\cdot3^1\cdot(-1)^6\cdot5^8\cdot3^5\cdot(-8)^5\end{aligned}$$

    考試不能用計算機，**寫到這一步就是答案**。正負號要判斷：${(-1)^6}=1$、${(-8)^5}\lt0$，所以整體是負的。整理一下也可以寫成：

    $$-\frac{25!}{6!\,8!\,5!\,5!}\cdot3^6\cdot5^8\cdot8^5$$

<div class="vq" data-qid="v-112-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q1.** 同樣是多項式展開的係數，括號裡換成四項，其中一項是常數。

<div class="en-q" markdown="1">

What is the coefficient of $a^3b^2c^4$ in the expansion of ${(2a-3b+c-1)^{10}}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　多項式定理：10 個括號裡，3 個挑 $2a$、2 個挑 $-3b$、4 個挑 $c$，剩下的 ${10-3-2-4=1}$ 個一定挑常數 $-1$。係數 ＝ 挑法的個數 × 挑到的係數相乘（連正負號）。

    **詳解**　挑法的個數是多項式係數：

    $$\frac{10!}{3!\,2!\,4!\,1!}=\frac{3628800}{6\cdot2\cdot24\cdot1}=12600$$

    挑到的係數相乘：

    $$2^3\cdot(-3)^2\cdot1^4\cdot(-1)^1=8\cdot9\cdot1\cdot(-1)=-72$$

    所以係數是 ${12600\times(-72)=-907200}$。$a,b,c$ 的次方加起來是 9，不到 10，剩下的那個括號挑的 $-1$ 不能忘。

    **答案**：$-907200$。

</div>

!!! trap "陷阱"
    最常見的錯誤是忘了常數項也佔一個位置。看到 ${(\cdots-8)^{25}}$，先檢查次方加總是否等於 25。

### 1.5 字串、回文、迴圈計數 {#u1-5}

<div id="ex-112-q4"></div>

!!! example "112 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] Let $\Sigma=\{t,v,w,x,y,z\}$ and $A=\bigcup_{n=1}^{11}\Sigma^n$. How many strings in $A$ have $xyz$ as a proper prefix?

    </div>

    **這題在問什麼**　$\Sigma$ 是 6 個字母的字母表；$\Sigma^n$ 是長度剛好 $n$ 的所有字串；$A=\bigcup_{n=1}^{11}\Sigma^n$ 就是長度 1 到 11 的所有字串。問 $A$ 裡有幾個字串以 $xyz$ 為 **proper prefix**。

    - **prefix（前綴）**：字串開頭的一段。例如 $xyzw$ 的前綴有 $x$、$xy$、$xyz$、$xyzw$。
    - **proper prefix（真前綴）**：是前綴，而且**不等於整個字串**。所以 $xyz$ 本身不算，字串至少要有 4 個字母。

    **怎麼解**

    1. 長度 $n$ 從 4 到 11，前 3 位固定是 $xyz$，後面 $n-3$ 位每位 6 種。
    2. 把各長度加起來，是等比級數。

    **詳解**　proper prefix 代表字串比 $xyz$ 長，所以長度 $n=4,\dots,11$，後面 $n-3$ 位任意：
    $$\begin{aligned}\sum_{n=4}^{11}6^{n-3}&=6+6^2+\cdots+6^8\\&=\frac{6^9-6}{5}=2015538\end{aligned}$$

    **等比級數怎麼加**：令 $S=6+6^2+\cdots+6^8$，則 $6S=6^2+\cdots+6^8+6^9$。兩式相減，中間全部消掉：$5S=6^9-6$，所以 $S=\frac{6^9-6}{5}=\frac{10077696-6}{5}=2015538$。

<div class="vq" data-qid="v-112-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q4.** 同樣是「某個字串當真前綴」，再多一個結尾的條件。

<div class="en-q" markdown="1">

Let ${\Sigma=\{a,b,c,d\}}$ and ${A=\bigcup_{n=1}^{9}\Sigma^n}$. How many strings in $A$ have $ab$ as a proper prefix and do not end with the letter $a$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　proper prefix（真前綴）表示字串比 $ab$ 長，長度是 3 到 9。照長度分類：前兩個字母固定，最後一個字母不能是 $a$，中間隨便。

    **詳解**　長度 $n$（${3\le n\le9}$）：前兩個字母是 $a,b$；最後一個字母是 $b,c,d$ 其中一個（3 種）；中間 ${n-3}$ 個字母各 4 種。個數是 ${3\cdot4^{n-3}}$：

    $$\sum_{n=3}^{9}3\cdot4^{n-3}=3\,(1+4+4^2+\cdots+4^6)=3\cdot\frac{4^7-1}{3}=4^7-1=16383$$

    長度 3 時中間沒有字母，就是 $abb$、$abc$、$abd$ 三個，公式給 ${3\cdot4^0=3}$，對得上。

    **答案**：${4^7-1=16383}$。

</div>

<div id="ex-110-q4"></div>

!!! example "110 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] Let $\Sigma=\{v,w,x,y,z\}$ and $A=\bigcup_{n=1}^{8}\Sigma^n$. How many strings in $A$ have $xy$ as a proper prefix?

    </div>

    **這題在問什麼**　跟上面的 [112 Q4](#ex-112-q4) 同一種題目，只換了數字：字母表 $\Sigma$ 有 5 個字母，$A$ 是長度 1 到 8 的所有字串。問 $A$ 裡有幾個字串以 $xy$ 開頭，而且比 $xy$ 長（proper prefix：$xy$ 本身不算）。

    **怎麼解**

    1. 長度 $n=3,\dots,8$：前兩位固定是 $xy$，後面 $n-2$ 位每位 5 種。
    2. 各長度相加，是等比級數。

    **詳解**　長度 $n$ 的字串裡，以 $xy$ 開頭的有 $5^{n-2}$ 個。$n=3$ 到 8 相加：

    $$\begin{aligned}\sum_{n=3}^{8}5^{n-2}&=5+5^2+\cdots+5^6\\&=\frac{5^7-5}{4}=19530\end{aligned}$$

    $5^7=78125$，${(78125-5)}\div4=19530$。等比級數怎麼加，見 112 Q4 的說明。

    **答案**：19530。

<div class="vq" data-qid="v-110-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q4.** 同樣是「真」的條件，這次把前綴改成後綴（結尾）。

<div class="en-q" markdown="1">

Let ${\Sigma=\{0,1,2\}}$ and ${A=\bigcup_{n=1}^{10}\Sigma^n}$. How many strings in $A$ have $012$ as a proper suffix?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　proper suffix（真後綴）是「結尾是 012，而且比 012 長」。長度 4 到 10，最後三個字母固定，前面隨便。

    **詳解**　長度 $n$（${4\le n\le10}$）：前面 ${n-3}$ 個字母各 3 種，共 ${3^{n-3}}$ 個。

    $$\sum_{n=4}^{10}3^{n-3}=3+3^2+\cdots+3^7=\frac{3^8-3}{2}=\frac{6561-3}{2}=3279$$

    012 本身（長度 3）不算，因為 proper 要比它長。

    **答案**：3279。

</div>

<div id="ex-113-q2"></div>

!!! example "113 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. [10%] Among the 800 three-digital integers (from 200 to 999) those such as 222, 363, 505, 989, where the integer is the same whether it is read from left to right or from right to left, are called palindromes. Without actually determining all of these three-digital palindromes, what is the sum of them?

    </div>

    **這題在問什麼**　200 到 999 共 800 個三位數（three-digital 是 three-digit 的筆誤）。其中「從左讀到右、從右讀到左都一樣」的叫**回文**（palindromes），例如 222、363、505、989。問這些回文全部加起來是多少，而且**不能一個一個列出來加**（Without actually determining all of these），要用計數的方法算。

    **怎麼解**

    1. 三位數回文長成 $\overline{aba}$（百位和個位相同），寫成 $101a+10b$。
    2. 數每個 $a$、每個 $b$ 各出現幾次，分開加。

    **詳解**　回文 $\overline{aba}=100a+10b+a=101a+10b$，$a\in\{2,\dots,9\}$（8 種）、$b\in\{0,\dots,9\}$（10 種），共 80 個。全部的和 ＝ 每個回文的 $101a$ 加起來 ＋ 每個回文的 $10b$ 加起來：

    - 每個 $a$ 出現 10 次（配上 10 種 $b$）：$101\times10\times{(2+\cdots+9)}=101\times10\times44=44440$
    - 每個 $b$ 出現 8 次（配上 8 種 $a$）：$10\times8\times{(0+\cdots+9)}=10\times8\times45=3600$

    **答案**：$44440+3600=48040$。

<div class="vq" data-qid="v-113-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q2.** 同樣是不把回文數列出來、直接求總和，換成五位數。

<div class="en-q" markdown="1">

Among the five-digit integers from 30000 to 99999, those such as 30003, 45654, 98789, which read the same from left to right and from right to left, are called palindromes. Without actually listing them, find the sum of all these palindromes.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　五位數回文寫成 $abcba$，值是 ${10001a+1010b+100c}$。數每個數字出現幾次，三個部分分開加。

    **詳解**　$a$ 是 3 到 9（7 種），$b$、$c$ 是 0 到 9（各 10 種），一共 ${7\times10\times10=700}$ 個回文。

    - $a$ 的部分：每個 $a$ 出現 100 次，${3+4+\cdots+9=42}$，貢獻 ${10001\times100\times42=42004200}$。
    - $b$ 的部分：每個 $b$ 出現 ${7\times10=70}$ 次，${0+1+\cdots+9=45}$，貢獻 ${1010\times70\times45=3181500}$。
    - $c$ 的部分：每個 $c$ 也出現 70 次，貢獻 ${100\times70\times45=315000}$。

    $$42004200+3181500+315000=45500700$$

    **答案**：45500700。

</div>

<div id="ex-111-q4"></div>

!!! example "111 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] Let $n$ be a (fixed) positive integer, with $n\ge5$. If $1\le t\le\left\lfloor\frac n2\right\rfloor$, how many palindromes of $n$ start with $t$?

    </div>

    **這題在問什麼**　這裡的 **palindromes of $n$** 不是回文數字，而是 $n$ 的**回文組合**（palindromic composition），這是課本的用語：

    - **composition（組合）**：把 $n$ 寫成**有順序**的正整數和，例如 ${4=1+3=3+1=2+2=\cdots}$，$1+3$ 和 $3+1$ 算不同。
    - **palindrome**：正著讀、反著讀都一樣的組合，例如 $7=2+3+2$、$6=1+4+1$。

    題目問：以 $t$ 開頭（第一個加數是 $t$）的回文組合有幾個，答案寫成 $n$ 和 $t$ 的式子。$t\le\lfloor n/2\rfloor$ 保證頭尾兩個 $t$ 放得下。

    **怎麼解**

    1. 開頭是 $t$、又是回文 → 結尾也是 $t$。
    2. 中間剩下 $n-2t$，要是一個回文組合（或是空的）。
    3. 用引理「$m$ 的回文組合有 $2^{\lfloor m/2\rfloor}$ 個」。

    **詳解**　開頭是 $t$、又是回文 → 結尾也是 $t$。中間剩下 $n-2t$，要是一個回文組合（或空的）。

    **引理**：$m\ge1$ 的回文組合有 $2^{\lfloor m/2\rfloor}$ 個。

    理由（插棒法）：$m$ 個點排一列有 $m-1$ 個空隙，每個空隙放不放隔板決定一個組合。回文 ＝ 隔板位置左右對稱，所以空隙兩兩配對（第 $i$ 個和第 $m-i$ 個）。$m$ 是奇數時有 $\frac{m-1}{2}$ 對；$m$ 是偶數時有 $\frac{m-2}{2}$ 對再加正中間 1 個空隙。兩種情況可自由決定的都是 $\lfloor m/2\rfloor$ 個，所以有 $2^{\lfloor m/2\rfloor}$ 種。

    **答案**：$2^{\lfloor {(n-2t)}/2\rfloor}$。$n=2t$ 時只有 $t+t$ 一種，公式剛好也給 $2^0=1$。

<div class="vq" data-qid="v-111-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q4.** 同樣是 $n$ 的回文組合（palindromes of $n$），先數全部，再數以 2 開頭的。

<div class="en-q" markdown="1">

A palindrome of a positive integer $n$ is a composition of $n$ that reads the same from left to right and from right to left, e.g. $12$, ${3+6+3}$, and ${2+1+6+1+2}$ are palindromes of 12.

(a) How many palindromes of 12 are there?

(b) How many palindromes of 12 start with 2?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　回文組合從中間對折，由左半邊決定。(a) 照「有沒有正中間那一項」分兩類。(b) 以 2 開頭就以 2 結尾，拿掉頭尾，中間剩下的也是一個回文組合。

    **詳解**　(a) 12 是偶數。

    - 沒有正中間那一項：左半邊加起來是 6，可以是 6 的任何一種組合，${2^5=32}$ 個。
    - 有正中間那一項 $m$：左半邊加起來是 $h$，${m=12-2h}$。$h=0$ 是 12 自己（1 個）；${h=1,\dots,5}$ 時左半邊是 $h$ 的組合，有 ${2^{h-1}}$ 個。合計 ${1+1+2+4+8+16=32}$ 個。

    一共 ${32+32=64=2^6}$，跟原題的公式 ${2^{\lfloor n/2\rfloor}}$ 一樣。

    (b) 拿掉頭尾的 2，中間加起來是 ${12-4=8}$，而且也要是回文組合。照 (a) 的方法，8 的回文組合有 ${2^4=16}$ 個，就是原題的公式 ${2^{\lfloor(12-4)/2\rfloor}}$。

    **答案**：(a) ${2^6=64}$；(b) ${2^4=16}$。

</div>

<div id="ex-114-q1"></div>

!!! example "114 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. [10%] What is the value of *sum* after the following program segment is executed. (Here *i, j, k, increment,* and *sum* are integer variables.)

    ```
    increment = 0
    sum = 0
    for i = 1 to 12 do
      for j = 1 to i do
        for k = 1 to j do
        begin
          increment = increment + 1
          sum = sum + increment
        end
    ```

    </div>

    **這題在問什麼**　三層迴圈：$i$ 從 1 到 12、$j$ 從 1 到 $i$、$k$ 從 1 到 $j$。最裡面（begin 到 end）每跑一次，increment 先加 1，sum 再加上新的 increment。問程式跑完以後 sum 是多少。

    **怎麼解**

    1. 先算最裡面總共跑幾次（設為 $N$ 次），這是一個計數問題。
    2. increment 依序是 $1,2,\dots,N$，所以 sum ＝ $1+2+\cdots+N$。

    **詳解**　**先算迴圈總共跑幾次**：${(i,j,k)}$ 滿足 $1\le k\le j\le i\le12$，就是從 $\{1,\dots,12\}$ 中可重複選 3 個並排序：可重複地選出 3 個數，由大到小排好，就是唯一的一組 ${(i,j,k)}$；反過來每一組 ${(i,j,k)}$ 也是一種選法。小例子：上限改成 2，迴圈跑 (1,1,1)、(2,1,1)、(2,2,1)、(2,2,2) 共 4 次 ＝ $\binom{2+3-1}{3}=4$。
    $$\binom{12+3-1}{3}=\binom{14}{3}=364$$

    $\binom{14}{3}=\frac{14\times13\times12}{3\times2\times1}=364$。

    increment 依序是 $1,2,\dots,364$，所以 $\text{sum}=1+2+\cdots+364=\dfrac{364\times365}{2}=66430$（$1+\cdots+m=\frac{m{(m+1)}}{2}$：頭尾配對，每對和是 $m+1$，共 $\frac m2$ 對）。

<div class="vq" data-qid="v-114-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q1.** 同樣是三層迴圈裡的累加，這次每一層都從外面那一層的變數開始。

<div class="en-q" markdown="1">

What is the value of *total* after the following program segment is executed? (Here *i, j, k, count,* and *total* are integer variables.)

```
count = 0
total = 0
for i = 1 to 9 do
  for j = i to 9 do
    for k = j to 9 do
    begin
      count = count + 1
      total = total + count
    end
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先數最裡面跑幾次：每跑一次對應一組 ${1\le i\le j\le k\le9}$，就是「從 1 到 9 可以重複地挑 3 個數」。count 依序變成 ${1,2,\dots,N}$，total 是 ${1+2+\cdots+N}$。

    **詳解**　$i\le j\le k$ 的三元組，跟「從 1 到 9 可重複挑 3 個數」一一對應（挑出來由小排到大就是 $i,j,k$）：

    $$N=\binom{9+3-1}{3}=\binom{11}{3}=165$$

    total 是 ${1+2+\cdots+165}$：

    $$\frac{165\cdot166}{2}=13695$$

    **答案**：13695。

</div>

<div id="ex-110-q1"></div>

!!! example "110 Q1（20%）"
    <div class="en-q" markdown="1">

    1\. Consider the following program segment (written in pseudocode):

    ```
    for i := 1 to 567 do
      for j := 1 to i do
        print i*j
    ```

    (a) [10%] How many times is the print statement of the third line executed?

    (b) [10%] Replace $i$ in the second line by $i^2$ and answer the question in part (a).

    </div>

    **這題在問什麼**　兩層迴圈：外層 $i$ 從 1 到 567，內層 $j$ 從 1 到 $i$，內層每跑一次就印一次 $i\cdot j$。

    - (a) 第三行的 print 一共執行幾次？
    - (b) 把第二行的 $i$ 換成 $i^2$（內層變成 for $j$ := 1 to $i^2$），再回答一次。

    **怎麼解**

    1. 固定外層的 $i$，內層跑幾次就印幾次：(a) 是 $i$ 次，(b) 是 $i^2$ 次。
    2. 對 $i=1$ 到 567 加總，用 $\sum i$ 和 $\sum i^2$ 的公式。

    **詳解**　**(a)** 外層第 $i$ 圈，內層印 $i$ 次：

    $$\sum_{i=1}^{567}i=\frac{567\times568}{2}=161028$$

    **(b)** 外層第 $i$ 圈，內層印 $i^2$ 次：

    $$\begin{aligned}\sum_{i=1}^{567}i^2&=\frac{567\times568\times1135}{6}\\&=60922260\end{aligned}$$

    這裡用了平方和公式 $\sum_{i=1}^{n}i^2=\frac{n{(n+1)}{(2n+1)}}{6}$（$n=567$ 時 ${2n+1}=1135$），要背。

    **公式怎麼來**：${(k+1)^3-k^3}={3k^2+3k+1}$。$k=1$ 到 $n$ 全部加起來，左邊前後相消，只剩 ${(n+1)^3-1}$；右邊是 $3\sum k^2+3\sum k+n$。把 $\sum k=\frac{n{(n+1)}}2$ 代進去，移項整理就得到平方和公式。

    **答案**：(a) 161028；(b) 60922260。

<div class="vq" data-qid="v-110-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q1.** 同樣是數 print 執行幾次，內層迴圈的範圍換掉了。

<div class="en-q" markdown="1">

Consider the following program segment (written in pseudocode):

```
for i := 1 to 250 do
  for j := i to 2*i do
    print i+j
```

(a) How many times is the print statement of the third line executed?

(b) Replace 2\*i in the second line by i\*i and answer the question in part (a).

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個 $i$，內層跑「上限 − 下限 + 1」次，再對 $i$ 加總，用 ${\sum i}$ 和 ${\sum i^2}$ 的公式。

    **詳解**　(a) $j$ 從 $i$ 到 $2i$，跑 ${2i-i+1=i+1}$ 次：

    $$\sum_{i=1}^{250}(i+1)=\frac{250\cdot251}{2}+250=31375+250=31625$$

    (b) $j$ 從 $i$ 到 $i^2$，跑 ${i^2-i+1}$ 次（${i=1}$ 時是 1 次，也對）：

    $$\sum_{i=1}^{250}(i^2-i+1)=\frac{250\cdot251\cdot501}{6}-31375+250=5208500$$

    其中 ${\dfrac{250\cdot251\cdot501}{6}=5239625}$。

    **答案**：(a) 31625；(b) 5208500。

</div>

<div id="ex-115-a5"></div>

!!! example "115 A5（7 分）"
    <div class="en-q" markdown="1">

    (A5) Suppose a stone is allowed to move from a square to an adjacent square in the direction of Right, Up, or Right-and-Up. For example, from ${(1,1)}$, it can move to ${(1,2)}$, ${(2,1)}$, or ${(2,2)}$. Consider a board of $5\times5$ squares. What is the number of possible paths that the stone can move from lower-left corner ${(1,1)}$ to upper-right corner ${(5,5)}$?

    </div>

    **這題在問什麼**　5×5 的棋盤，棋子（stone）每一步只能走到相鄰的一格，方向是右（Right）、上（Up）或右上（Right-and-Up，斜著走一格）。問從左下角 (1, 1) 走到右上角 (5, 5) 有幾條路徑。簡答題，只寫答案。

    **怎麼解**　兩種方法都可以：

    1. **分類**：依「右上走了幾步」分類，每一類是有相同元素的排列。
    2. **填表**：走到每一格的路徑數 ＝ 從左邊、下面、左下三個方向來的路徑數相加。

    **詳解**　一共要往右 4 格、往上 4 格，一步「右上」同時完成一格右和一格上。依「右上用了幾步 $d$」分類，剩下右 $4-d$ 步、上 $4-d$ 步，三種步排成一列，就是有相同元素的排列：

    $$\frac{(8-d)!}{(4-d)!\,(4-d)!\,d!}$$

    | 右上 $d$ 步 | 總步數 | 排法 |
    |---|---|---|
    | 0 | 8 | $\frac{8!}{4!\,4!}=70$ |
    | 1 | 7 | $\frac{7!}{3!\,3!\,1!}=140$ |
    | 2 | 6 | $\frac{6!}{2!\,2!\,2!}=90$ |
    | 3 | 5 | $\frac{5!}{1!\,1!\,3!}=20$ |
    | 4 | 4 | $\frac{4!}{0!\,0!\,4!}=1$ |

    **答案**：$70+140+90+20+1=$ **321**。

<div class="vq" data-qid="v-115-a5" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A5.** 同樣可以往右、往上、往右上走，棋盤換成 6 欄 4 列。

<div class="en-q" markdown="1">

Suppose a stone is allowed to move from a square to an adjacent square in the direction of Right, Up, or Right-and-Up. Consider a board of 6 columns and 4 rows, where the square in column $x$ and row $y$ is labeled ${(x,y)}$. What is the number of possible paths that the stone can move from the lower-left corner ${(1,1)}$ to the upper-right corner ${(6,4)}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣，照「斜走幾步」分類。斜走 $k$ 步，就剩 ${5-k}$ 步往右、${3-k}$ 步往上，三種步一共 ${8-k}$ 步，再排順序。

    **詳解**　要往右 5 格、往上 3 格。斜走 $k$ 步（${k=0,1,2,3}$）時，三種步一共 ${8-k}$ 步，排法是

    $$\frac{(8-k)!}{k!\,(5-k)!\,(3-k)!}$$

    - ${k=0}$：${8!/(5!\,3!)=56}$。
    - ${k=1}$：${7!/(1!\,4!\,2!)=105}$。
    - ${k=2}$：${6!/(2!\,3!\,1!)=60}$。
    - ${k=3}$：${5!/(3!\,2!)=10}$。

    合計 ${56+105+60+10=231}$。

    **答案**：231。

</div>

### 1.6 二項式係數的恆等式與證明 {#u1-6}

100、106 年考了三題證明（100 Q8、106 Q3、106 Q7，每題 10–20%）。題目會說「Show that」或「Give combinatorial explanation」，要寫的是推理過程，不是算出數字。

#### 兩種證明方法

1. **代數證明**：把 $\binom nk=\frac{n!}{k!{(n-k)}!}$ 代進去，通分、化簡。
2. **組合證明（combinatorial proof）**：講一個「數東西」的故事，**用兩種方法數同一件事**，所以兩邊相等。題目寫 combinatorial explanation 就是要這種。

#### Pascal 恆等式：$\binom nk=\binom{n-1}k+\binom{n-1}{k-1}$

**組合證明**：從 n 個人裡選 k 個。盯著其中一個人小明：

- 小明**沒被選**：從其他 $n-1$ 人裡選 k 個 → $\binom{n-1}k$
- 小明**被選**：從其他 $n-1$ 人裡再選 $k-1$ 個 → $\binom{n-1}{k-1}$

兩種情況不重疊、合起來是全部，相加就是 $\binom nk$。

**代數證明**：

$$\begin{aligned}&\binom{n-1}{k}+\binom{n-1}{k-1}\\&=\frac{(n-1)!}{k!\,(n-1-k)!}\\&\quad+\frac{(n-1)!}{(k-1)!\,(n-k)!}\\&=\frac{(n-1)!}{k!\,(n-k)!}\big[(n-k)+k\big]\\&=\binom nk\end{aligned}$$

這就是 Pascal 三角形「每個數等於左上和右上相加」的原因。

#### 常用的恆等式和它們的故事

| 恆等式 | 組合故事 |
|---|---|
| $\binom nk=\binom n{n-k}$ | 選 k 個留下 ＝ 選 $n-k$ 個淘汰 |
| $\sum_{k=0}^n\binom nk=2^n$ | 每個人「選或不選」兩種，共 $2^n$ 種子集合 |
| $k\binom nk=n\binom{n-1}{k-1}$ | 選 k 人的委員會再挑一個主席 ＝ 先挑主席，再從其他 $n-1$ 人選 $k-1$ 個 |
| $\sum_{i=k}^{n}\binom ik=\binom{n+1}{k+1}$（曲棍球棒） | 從 $1,\dots,n+1$ 選 $k+1$ 個數，照**最大的那個數**分類 |
| $\binom{m+n}k=\sum_i\binom mi\binom n{k-i}$（Vandermonde） | 男生 m 人、女生 n 人選 k 人，照男生選幾個分類 |

曲棍球棒就是 [1.5](#u1-5) 迴圈計數題（114 Q1）背後的公式：$\sum_{i=1}^{n}i=\sum_{i=1}^{n}\binom i1=\binom{n+1}2$。

**最後兩個故事展開來講**：

- **曲棍球棒**：從 $1,\dots,n+1$ 選 $k+1$ 個數，共 $\binom{n+1}{k+1}$ 種。換個數法：最大的數是 $i+1$ 時，其他 $k$ 個要從 $1,\dots,i$ 裡選，有 $\binom ik$ 種；最大的數可以是 $k+1$ 到 $n+1$，也就是 $i=k,\dots,n$，加起來就是左邊。例：$\binom22+\binom32+\binom42=1+3+6=10=\binom53$。
- **Vandermonde**：男生 $m$ 人、女生 $n$ 人，選 $k$ 人共 $\binom{m+n}k$ 種。換個數法：男生選 $i$ 個（$\binom mi$）、女生選剩下的 $k-i$ 個（$\binom n{k-i}$），$i$ 從 0 加到 $k$。例：$m=2$、$n=3$、$k=2$：$\binom20\binom32+\binom21\binom31+\binom22\binom30=3+6+1=10=\binom52$。

<div id="ex-106-q3"></div>

!!! example "106 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10) Show that $\dbinom nk=\dbinom{n-1}{k}+\dbinom{n-1}{k-1}$. Give combinatorial explanation to the equation.

    </div>

    **這題在問什麼**　(10) 是配分 10 分。題目要做兩件事：

    1. **Show that**：證明這個等式（Pascal 恆等式）。用代數證明就可以。
    2. **Give combinatorial explanation**：用「數東西」的故事解釋為什麼兩邊相等，也就是組合證明。

    **怎麼解**

    1. 代數：把右邊兩項通分，湊出左邊。
    2. 組合：從 $n$ 人選 $k$ 人，照「某一個特定的人有沒有被選」分成兩類。

    **詳解**　寫上面的代數證明，再加上「小明被選、沒被選」的組合解釋。兩個都寫最保險：題目要求 show that 和 combinatorial explanation 兩件事。

<div class="vq" data-qid="v-106-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q3.** 同樣是證明一個二項式係數的恆等式，並給組合解釋。

<div class="en-q" markdown="1">

Show that ${k\dbinom nk=n\dbinom{n-1}{k-1}}$ for ${1\le k\le n}$. Give combinatorial explanation to the equation.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　組合解釋就是「同一件事數兩次」。兩邊都在數：從 $n$ 個人選出 $k$ 人的委員會，再從委員裡指定一位主席。

    **詳解**　代數證明：兩邊都化成同一個式子。

    $$k\binom nk=k\cdot\frac{n!}{k!\,(n-k)!}=\frac{n!}{(k-1)!\,(n-k)!}$$

    $$n\binom{n-1}{k-1}=n\cdot\frac{(n-1)!}{(k-1)!\,(n-k)!}=\frac{n!}{(k-1)!\,(n-k)!}$$

    組合解釋：數「從 $n$ 個人選 $k$ 人的委員會，再指定其中一人當主席」有幾種。

    - 先選委員會再選主席：委員會有 ${\binom nk}$ 種，主席從 $k$ 個委員裡挑 1 個，合計 ${k\binom nk}$。
    - 先選主席再補委員：主席從 $n$ 個人裡挑 1 個，再從剩下 ${n-1}$ 人裡挑 ${k-1}$ 個委員，合計 ${n\binom{n-1}{k-1}}$。

    同一件事數兩次，答案一定一樣，所以兩邊相等。

    **答案**：兩邊都在數「選 $k$ 人的委員會並指定一位主席」的方法數，所以相等。

</div>

<div id="ex-100-q8"></div>

!!! example "100 Q8（20%）、106 Q7（20%）"
    兩年考的是同一題。下面是 100 Q8 的原文；106 Q7 的字完全一樣，只是把 (10) 配分寫在每小題的句尾。

    <div class="en-q" markdown="1">

    8\. (20%) Let $m$ and $n$ be two positive integers, $m\le n$. Define $\binom nm=\dfrac{n!}{m!{(n-m)}!}$.

    (a) (10%) Show that if $n$ is prime, then $n$ divides $\binom ni$ for every $i$, $1\le i\lt n$.

    (b) (10%) Show that if $n$ is composite, then $n$ does not divide $\binom ni$ for some $i$, $1\le i\lt n$.

    </div>

    **這題在問什麼**　第一句只是定義符號 $\binom nm$。要證明兩件事：

    - (a) $n$ 是**質數**（prime）時，$n$ **整除**（divides）每一個 $\binom ni$，$i=1,\dots,n-1$。例：$n=5$ 時 $\binom51,\dots,\binom54$ 是 5、10、10、5，都是 5 的倍數。
    - (b) $n$ 是**合數**（composite）時，**存在**某個 $i$（for some $i$）讓 $n$ 不整除 $\binom ni$。只要找到一個 $i$ 就夠了，所以證明要說清楚 $i$ 取多少。例：$n=4$ 時 $\binom42=6$，4 不整除 6。

    **怎麼解**

    1. (a) 把 $\binom ni$ 寫成乘法 $i!\,{(n-i)}!\binom ni=n!$，再用「質數整除一個乘積，就整除其中一個因數」。
    2. (b) 取 $n$ 的一個質因數 $p$，令 $i=p$，比較 $\binom np$ 的分子、分母各有幾個因數 $p$。

    **詳解**　**(a)** 把公式改寫成乘法：

    $$i!\,(n-i)!\,\binom ni=n!$$

    n 整除右邊的 $n!$。左邊的 $i!$ 和 ${(n-i)}!$ 裡每個因數都 $\le n-1$（因為 $1\le i\le n-1$），質數 n 不整除其中任何一個，所以 n 不整除 $i!\,{(n-i)}!$。質數整除一個乘積，就一定整除其中一個因數，所以 n 整除 $\binom ni$。∎

    **(b)** 取 n 的一個質因數 p（n 是合數，所以 $p\lt n$）。設 n 裡剛好有 a 個 p（$p^a\mid n$、$p^{a+1}\nmid n$）。看 $i=p$：

    $$\binom np=\frac{n(n-1)\cdots(n-p+1)}{p!}$$

    - **分子有幾個 p**：n 有 a 個；$n-1,\dots,n-p+1$ 都不是 p 的倍數（n 是 p 的倍數，往下減 1 到 $p-1$ 就不是了）。共 a 個。
    - **分母有幾個 p**：$p!$ 裡只有 p 本身，1 個。

    所以 $\binom np$ 裡只有 $a-1$ 個 p，$p^a\nmid\binom np$，因此 $n\nmid\binom np$。∎

<div class="vq" data-qid="v-100-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q8.** 用原題 (a) 的結論證明一個同餘式，再用 (b) 的想法找一個不整除的例子。

<div class="en-q" markdown="1">

(a) Let $p$ be a prime. Using the fact that $p$ divides $\binom pi$ for ${1\le i\lt p}$, show that ${(a+b)^p\equiv a^p+b^p\pmod p}$ for all integers $a$ and $b$.

(b) Find the smallest $i$, ${1\le i\lt15}$, such that 15 does not divide $\binom{15}{i}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 用二項式定理展開，中間每一項的係數都是 $p$ 的倍數，mod $p$ 是 0。(b) 從小的 $i$ 開始試；原題 (b) 的想法是挑 15 的質因數 3 當 $i$，算 $\binom{15}3$ 裡還剩幾個因數 3。

    **詳解**　(a) 二項式定理：

    $$(a+b)^p=a^p+\sum_{i=1}^{p-1}\binom pi a^ib^{p-i}+b^p$$

    ${1\le i\le p-1}$ 時 ${p\mid\binom pi}$，中間每一項都是 $p$ 的倍數，mod $p$ 都是 0，所以 ${(a+b)^p\equiv a^p+b^p\pmod p}$。

    (b) 從小的開始試：

    - ${i=1}$：${\binom{15}1=15}$，是 15 的倍數。
    - ${i=2}$：${\binom{15}2=105=15\times7}$，是 15 的倍數。
    - ${i=3}$：${\binom{15}3=455=5\cdot7\cdot13}$，沒有因數 3，所以不是 15 的倍數。

    這就是原題 (b) 的方法：

    $$\binom{15}3=\frac{15\cdot14\cdot13}{3\cdot2\cdot1}$$

    分子裡只有 15 含一個 3，分母 $3!$ 也有一個 3，約掉之後就沒有 3 了。

    **答案**：(a) 證明見詳解；(b) ${i=3}$（${\binom{15}3=455}$ 不是 15 的倍數）。

</div>

#### 觀念小考

<div class="mcq" data-ans="1" markdown="1">

**C-1.** $\binom93+\binom92$ 等於哪一個？

1. $\binom{10}3$
2. $\binom{10}2$
3. $\binom95$
4. $\binom{18}5$

??? quiz "看解析"
    **A**。Pascal 恆等式 $\binom{n-1}k+\binom{n-1}{k-1}=\binom nk$，$n=10$、$k=3$。數字驗算：$84+36=120=\binom{10}3$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** $\binom60+\binom61+\cdots+\binom66$ 是多少？

1. 36
2. 720
3. 64
4. 63

??? quiz "看解析"
    **C. 64**。6 個人每人選或不選，$2^6=64$ 種子集合，就是把選 0 個、1 個……6 個的方法全部加起來。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 下面哪一個 i 可以說明「8 不整除 $\binom8i$」？

1. $i=1$
2. $i=2$
3. $i=7$
4. 不存在，8 整除所有 $\binom8i$

??? quiz "看解析"
    **B**。照 (b) 的方法取 8 的質因數 $p=2$：$\binom82=28$，8 不整除 28。$i=1$、$i=7$ 都是 $\binom81=\binom87=8$，被 8 整除。

</div>

**W-1.** 用組合證明說明 $k\binom nk=n\binom{n-1}{k-1}$。

??? quiz "看參考答案"
    數「從 n 人裡選出 k 人的委員會，再從委員裡指定一位主席」有幾種方法：

    - **先選委員會再選主席**：$\binom nk$ 種委員會，每種有 k 個人可以當主席，共 $k\binom nk$。
    - **先選主席再補委員**：主席有 n 種選法，再從其他 $n-1$ 人選 $k-1$ 個委員，共 $n\binom{n-1}{k-1}$。

    兩種方法數的是同一件事，所以相等。∎

### 1.7 格子路徑與反射原理 {#u1-path}

101 年考過一題 15%：數「從一點走到另一點、不碰到 x 軸」的路徑。這類題目的工具是**反射原理**（reflection principle），資料結構的 Catalan 數（[資結 6.1](ds.html#u6-1)：stack 的輸出順序、二元樹的形狀數）也是用它推出來的。

#### 格子路徑就是在排 R 和 U

從 (0, 0) 走到 (2, 2)，每步往右（R）或往上（U）一格。不管怎麼走，一定是 **2 個 R 和 2 個 U**，差別只在順序：

| 編號 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 路徑 | RRUU | RURU | RUUR | URRU | URUR | UURR |

共 6 條 ＝ 4 個位置選 2 個放 R ＝ $\binom42$。一般來說，走到 $(m,n)$ 有 $\binom{m+n}{m}$ 條。

#### 另一種走法：每步 x 加 1，y 加 1 或減 1

101 Q5 的路徑是這種：每一步 x 一定加 1，y 往上（U）或往下（D）一格。從 $(0,a)$ 走到 $(n,b)$：

- 一共走 n 步：$U+D=n$。
- 高度變化是 $b-a$：$U-D=b-a$。
- 兩式相加：$U=\dfrac{n+{(b-a)}}{2}$，路徑數 $=\dbinom nU$。

例：(0, 1) 走到 (4, 1)：$U+D=4$、$U-D=0$，所以 $U=D=2$，共 $\binom42=6$ 條。（如果 $n+{(b-a)}$ 是奇數，一條路徑都沒有。）

#### 不能碰到 x 軸的有幾條？先列出來看

把 (0, 1) 到 (4, 1) 的 6 條路徑，每一步的高度寫出來：

| 路徑 | 高度 | 碰到 x 軸（高度 0）嗎 |
|---|---|---|
| UUDD | 1→2→3→2→1 | 沒有 |
| UDUD | 1→2→1→2→1 | 沒有 |
| UDDU | 1→2→1→**0**→1 | 第 3 步碰到 |
| DUUD | 1→**0**→1→2→1 | 第 1 步碰到 |
| DUDU | 1→**0**→1→**0**→1 | 第 1 步碰到 |
| DDUU | 1→**0**→−1→0→1 | 第 1 步碰到，還穿過去 |

不碰的有 2 條，碰到的有 4 條。數字一大就不可能這樣列，需要一個公式算「碰到的有幾條」。

#### 為什麼碰到 x 軸的路徑可以「鏡射」？

**反射原理**：起點 $A=(0,a)$、終點 $B=(n,b)$，$a,b\gt 0$。

$$\begin{aligned}&\text{從 }A\text{ 到 }B\text{、碰到 x 軸的路徑數}\\&=\text{從 }A'=(0,-a)\text{ 到 }B\text{ 的路徑數}\end{aligned}$$

**做法**：拿一條碰到 x 軸的路徑，找它**第一次**碰到 x 軸的地方，把**這之前的那一段**上下翻過來（U 換 D、D 換 U），後面不動。起點就從 $a$ 變成 $-a$。

例：UDDU 第一次碰到 x 軸是第 3 步。把前 3 步 UDD 翻成 DUU，得到 DUUU：從 −1 出發，高度 −1→−2→−1→0→1，終點一樣是 1。

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="格線上，原本的路徑 U D D U 從高度 1 出發，第 3 步碰到 x 軸，最後回到高度 1。把碰到 x 軸之前的那一段上下翻轉，變成從高度 −1 出發的 D U U，後面一樣。翻轉後的路徑從 (0,−1) 走到 (4,1)。">
<line class="dash" x1="50" y1="180" x2="310" y2="180"/>
<text x="42" y="180" text-anchor="end" dominant-baseline="central" class="sm mono">-2</text>
<line class="dash" x1="50" y1="146" x2="310" y2="146"/>
<text x="42" y="146" text-anchor="end" dominant-baseline="central" class="sm mono">-1</text>
<line class="ln" x1="50" y1="112" x2="310" y2="112"/>
<text x="42" y="112" text-anchor="end" dominant-baseline="central" class="sm mono">0</text>
<line class="dash" x1="50" y1="78" x2="310" y2="78"/>
<text x="42" y="78" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<line class="dash" x1="50" y1="44" x2="310" y2="44"/>
<text x="42" y="44" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<line class="dash" x1="50" y1="10" x2="310" y2="10"/>
<text x="42" y="10" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<text x="60" y="198" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="120" y="198" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="180" y="198" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="240" y="198" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="300" y="198" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<polyline class="arw" style="stroke-dasharray:6 4" points="60,146 120,180 180,146 240,112"/>
<polyline class="arw-a" points="60,78 120,44 180,78 240,112 300,78"/>
<circle class="ah-a" cx="60" cy="78" r="4.5"/>
<circle class="ah-a" cx="120" cy="44" r="4.5"/>
<circle class="ah-a" cx="180" cy="78" r="4.5"/>
<circle class="ah-a" cx="240" cy="112" r="4.5"/>
<circle class="ah-a" cx="300" cy="78" r="4.5"/>
<circle class="ah" cx="60" cy="146" r="4.5"/>
<circle class="ah" cx="120" cy="180" r="4.5"/>
<circle class="ah" cx="180" cy="146" r="4.5"/>
<circle class="ft" cx="240" cy="112" r="7"/>
<text x="250" y="128" text-anchor="start" dominant-baseline="central" class="sm tt">第一次碰到 x 軸</text>
<text x="246" y="27" text-anchor="start" dominant-baseline="central" class="sm ta">原本：U D D U</text>
<text x="246" y="163" text-anchor="start" dominant-baseline="central" class="sm">翻轉：D U U</text>
</svg>
<figcaption>實線是原本的路徑，虛線是翻過去的那一段：兩條在第一次碰到 x 軸的地方會合，之後完全一樣</figcaption>
</figure>

**為什麼一一對應**：

- 翻過去：每條碰到 x 軸的路徑，都變成一條從 $A'$ 到 B 的路徑。
- 翻回來：從 $A'$（在 x 軸下面）走到 B（在上面），**一定會經過 x 軸**，因為每步只上下一格，不能跳過 0。把第一次碰到 x 軸之前的那段翻回來，就得到原本那條路徑。
- 兩個方向互相還原，所以兩邊一樣多。

驗算上面的例子：從 (0, −1) 走到 (4, 1)，$U-D=2$、$U+D=4$，$U=3$，共 $\binom43=4$ 條，跟列出來的「碰到的 4 條」一樣。不碰的 ＝ $6-4=2$ ✓。

!!! key "解題三步驟"
    1. **全部**：$\binom nU$，$U=\frac{n+{(b-a)}}2$。
    2. **碰到的**：把起點翻到 $(0,-a)$ 再算一次。
    3. **不碰的** ＝ 全部 − 碰到的。

    「碰到或穿過」跟「碰到」是同一件事：每步只走一格，要穿過去一定會先踩到 0。

#### Catalan 數：不能跑到對角線上面

從 (0, 0) 走到 (n, n)，每步 R 或 U，**任何時候 U 都不能比 R 多**（不能走到對角線 $y=x$ 的上面）。

- **全部**：$\binom{2n}{n}$。
- **壞的**（某個時候 U 比 R 多，碰到 $y=x+1$ 這條線）：把第一次碰到之後的那段翻過來（R、U 互換），終點變成 $(n-1,n+1)$，有 $\binom{2n}{n+1}$ 條。
    - **終點為什麼是 $(n-1,n+1)$**：第一次碰到線時在某點 $(j,j+1)$，之後還要走 $n-j$ 個 R、$n-j-1$ 個 U 才到 $(n,n)$。R、U 互換後變成 $n-j-1$ 個 R、$n-j$ 個 U，終點是 $(j+n-j-1,\ j+1+n-j)=(n-1,n+1)$。
    - **反過來**：走到 $(n-1,n+1)$ 的路徑，終點在線的上面，一定會碰到 $y=x+1$；把第一次碰到之後的那段翻回來，就回到原本的壞路徑。所以是一一對應，$2n$ 步裡挑 $n+1$ 步往上：$\binom{2n}{n+1}$。
- **好的**：

$$C_n=\binom{2n}{n}-\binom{2n}{n+1}=\frac{1}{n+1}\binom{2n}{n}$$

化簡：$\binom{2n}{n+1}=\binom{2n}{n}\cdot\frac{n}{n+1}$（分母的 $n!\,n!$ 換成 ${(n+1)}!\,{(n-1)}!$），所以差是 $\binom{2n}n\left(1-\frac n{n+1}\right)=\frac1{n+1}\binom{2n}n$。例：$n=4$，$\binom84-\binom85=70-56=14=C_4$。前幾項 $C_1,\dots,C_7=1,2,5,14,42,132,429$（程式逐條列舉驗證過）。

括號配對、stack 的合法輸出、二元樹的形狀數都是 Catalan 數，原因是它們都能寫成「左括號（R）任何時候都不少於右括號（U）」的序列。

<div id="ex-101-q5"></div>

!!! example "101 Q5（15%）"
    <div class="en-q" markdown="1">

    5\. (15%) A *lattice path* from ${(x_0,y_0)}$ to ${(x_n,y_n)}$ in the $xy$ plane is defined as a sequence of points ${(x_0,y_0)},{(x_1,y_1)},\ldots,{(x_n,y_n)}$ such that each $x_{i+1}=x_i+1$, and each $y_{i+1}=y_i\pm1$, $i=1,2,\ldots,n-1$. How many lattices paths are there from ${(0,1)}$ to ${(10,3)}$? How many of them do not touch or cross the $x$ axis?

    </div>

    **這題在問什麼**　題目自己定義了 lattice path（格子路徑）：每一步 $x$ 加 1，$y$ 加 1 或減 1（$\pm1$）。原文的 $i=1,2,\ldots,n-1$ 應該從 $i=0$ 開始（第一步也要符合規則），lattices paths 也是筆誤，照常理讀就好。兩個問題：

    1. 從 (0, 1) 走到 (10, 3) 有幾條這種路徑？
    2. 其中**不碰到也不穿過** x 軸（do not touch or cross the x axis：高度一直大於 0）的有幾條？

    **怎麼解**

    1. 全部：用步數和高度差算出往上 $U$ 步、往下 $D$ 步，路徑數是 $\binom{10}{D}$。
    2. 碰到 x 軸的：反射原理，把起點翻到 (0, −1) 再算一次。
    3. 不碰的 ＝ 全部 − 碰到的。

    **詳解**　一共 10 步，每步 y 加 1（U）或減 1（D）；起點高度 1、終點高度 3。

    **全部的路徑（210）**：$U+D=10$、$U-D=3-1=2$，所以 $U=6$、$D=4$。在 10 步裡挑 4 步往下：$\binom{10}{4}=210$。

    **碰到或穿過 x 軸的（120）**：用反射原理，把起點翻到 (0, −1)。從 (0, −1) 走到 (10, 3)：$U-D=4$，$U=7$、$D=3$，共 $\binom{10}{3}=120$ 條。

    **不碰 x 軸的（90）**：$210-120=$ **90**。

<div class="vq" data-qid="v-101-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q5.** 同樣是每步 $y$ 加減 1 的格子路徑，換了起點和終點。

<div class="en-q" markdown="1">

Use the definition of a *lattice path* in the problem above: each step increases $x$ by 1 and changes $y$ by $\pm1$. How many lattice paths are there from ${(0,2)}$ to ${(12,4)}$? How many of them do not touch or cross the $x$ axis?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先算往上、往下各幾步，就知道全部有幾條。碰到 $x$ 軸的路徑用反射原理：把第一次碰到 $x$ 軸之前的那一段上下翻過來，起點變成 ${(0,-2)}$。

    **詳解**　12 步，$y$ 從 2 變成 4：往上 $u$ 步、往下 $d$ 步，${u+d=12}$、${u-d=2}$，所以 ${u=7}$、${d=5}$。全部的路徑有 ${\binom{12}{5}=792}$ 條。

    碰到（或穿過）$x$ 軸的路徑：把第一次碰到 $x$ 軸之前的那一段對 $x$ 軸翻過來，起點變成 ${(0,-2)}$，終點不變；反過來，從 ${(0,-2)}$ 出發的路徑一定會穿過 $x$ 軸，翻回去就是一條碰到 $x$ 軸的路徑。所以個數等於從 ${(0,-2)}$ 到 ${(12,4)}$ 的路徑：${u-d=6}$，${u=9}$、${d=3}$，有 ${\binom{12}{3}=220}$ 條。

    不碰 $x$ 軸的：${792-220=572}$ 條。

    **答案**：全部 792 條；不碰 $x$ 軸的有 572 條。

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 每步往右或往上一格，從 (0, 0) 走到 (3, 2) 有幾條路徑？

1. 6
2. 10
3. 20
4. 32

??? quiz "看解析"
    **B. 10**。一定是 3 個 R、2 個 U，5 步裡挑 2 步往上：$\binom52=10$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 每步 x 加 1、y 加 1 或減 1，從 (0, 0) 走到 (6, 2) 有幾條？

1. 6
2. 12
3. 15
4. 20

??? quiz "看解析"
    **C. 15**。$U+D=6$、$U-D=2$，得 $U=4$、$D=2$。6 步裡挑 2 步往下：$\binom62=15$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 同樣的走法，從 (0, 2) 走到 (10, 4)，不碰到 x 軸的有幾條？

1. 45
2. 120
3. 155
4. 165

??? quiz "看解析"
    **D. 165**。

    - 全部：$U-D=2$、$U+D=10$，$U=6$，$\binom{10}{4}=210$。
    - 碰到的：起點翻到 (0, −2)，$U-D=6$，$U=8$，$\binom{10}{2}=45$。
    - 不碰的：$210-45=165$。

    A 是碰到的條數，算到這裡就停了。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 反射原理裡，為什麼從 $(0,-a)$ 出發走到 $(n,b)$（$a,b\gt 0$）的路徑，一定會碰到 x 軸？

1. 每步只上下一格，從負的走到正的，中間一定會經過 0
2. 因為路徑的長度是偶數
3. 因為 $\binom nU$ 是整數
4. 因為起點和終點對稱

??? quiz "看解析"
    **A**。這就是「中間值」的道理：高度每步只變 1，從 −a 變到 b，不可能跳過 0。所以翻回去的那一段一定存在，對應才是一對一。

</div>

**W-1.** 每步 x 加 1、y 加 1 或減 1。從 (0, 1) 走到 (6, 1)，不碰到 x 軸的路徑有幾條？答案跟 Catalan 數有什麼關係？

??? quiz "看參考答案"
    **全部（20）**：$U+D=6$、$U-D=0$，$U=D=3$，$\binom63=20$。

    **碰到的（15）**：起點翻到 (0, −1)，$U-D=2$，$U=4$，$\binom64=15$。

    **不碰的（5）**：$20-15=$ **5**。

    **跟 Catalan 數的關係**：高度一直 ≥ 1，等於把整條路徑往下移 1 之後高度一直 ≥ 0，就是 Catalan 的「不能跑到對角線上面」，長度 6 對應 $n=3$，$C_3=5$ ✓。

**W-2.**（投票問題）甲得 5 票、乙得 3 票，一張一張開票。開票過程中**甲一直領先**（嚴格多於乙）的開票順序有幾種？

??? quiz "看參考答案"
    把開票想成路徑：開到甲 U、開到乙 D，高度 ＝ 甲的票數 − 乙的票數。「甲一直領先」＝ 開出第一張之後，高度一直 > 0。

    **第一張一定是甲**：不然一開始就沒領先。剩下 4 張甲、3 張乙，從高度 1 走 7 步到高度 2。

    - 全部：7 步挑 3 步往下，$\binom73=35$。
    - 碰到 0 的：起點翻到 −1，走到 2 要 $U-D=3$，$U=5$，$\binom75=21$。
    - 一直領先：$35-21=$ **14**。

    公式版（ballot theorem）：$\frac{a-b}{a+b}\binom{a+b}{a}=\frac28\times56=14$ ✓。我用程式列出 $\binom83=56$ 種開票順序，甲一直領先的剛好 14 種。

### 1.8 觀念小考 {#u1-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。這一組綜合 1.0～1.5 的基本模型。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 10 個人選出 3 人當正、副會長和秘書（職位不同），以及選出 3 人小組（沒有職位），各有幾種？

1. 120、720
2. 720、120
3. 1000、120
4. 720、1000

??? quiz "看解析"
    **B**。有職位是排列 $P(10,3)=10\times9\times8=720$；沒職位是組合 $\binom{10}3=720\div3!=120$。C 的 1000 是可以重複選同一個人（$10^3$）。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** $x_1+x_2+x_3+x_4=10$ 的非負整數解有幾組？

1. $\binom{10}{3}=120$
2. $\binom{14}{4}=1001$
3. $\binom{13}{3}=286$
4. $4^{10}$

??? quiz "看解析"
    **C**。10 顆星、3 根隔板（4 個變數之間要 3 根），13 個位置選 3 個放隔板。我用程式把所有解數過，是 286。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** $x_1+x_2+x_3=10$，每個 $x_i\ge2$ 的整數解有幾組？

1. 15
2. 66
3. 28
4. 36

??? quiz "看解析"
    **A**。先每個變數發 2 個：令 $y_i=x_i-2\ge0$，$y_1+y_2+y_3=4$，$\binom{4+2}{2}=15$。B 是沒有下限時的 $\binom{12}2$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** MISSISSIPPI 這 11 個字母有幾種排法？

1. $11!$
2. $\frac{11!}{4!\,4!}$
3. $4^{11}$
4. 34650

??? quiz "看解析"
    **D**。M 1 個、I 4 個、S 4 個、P 2 個：$\frac{11!}{1!\,4!\,4!\,2!}=34650$。B 忘了除 P 的 $2!$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 6 個不同的球放進 3 個**相同**的箱子，每箱至少一個，有幾種？

1. 540
2. 90
3. 729
4. 10

??? quiz "看解析"
    **B**。箱子相同就是分組：$S(6,3)=90$。A 是箱子不同（onto）的 $3!\times90=540$；C 是箱子不同、可以空的 $3^6$；D 是球也相同的 $\binom52$。

</div>

**W-1.** 5 個男生、3 個女生排成一列，女生不能相鄰，有幾種排法？

??? quiz "看參考答案"
    - **先排男生（$5!=120$）**：男生排好後，中間和兩端共有 6 個空位：`_ 男 _ 男 _ 男 _ 男 _ 男 _`。
    - **女生插進空位（$P(6,3)=120$）**：從 6 個空位選 3 個、女生是不同的人要排順序，一個空位最多放一個，就不會相鄰。
    - **相乘（14400）**：$120\times120=14400$。

    我用程式把 $8!$ 種排法全部檢查過，女生都不相鄰的剛好 14400 種。

**W-2.** 從 (0, 0) 走到 (4, 3)，每步往右或往上一格。經過 (2, 1) 的路徑有幾條？全部有幾條？

??? quiz "看參考答案"
    - **(0,0) → (2,1)（3 條）**：3 步裡選 1 步往上，$\binom31$。
    - **(2,1) → (4,3)（6 條）**：4 步裡選 2 步往上，$\binom42$。
    - **經過 (2,1)（18 條）**：前後兩段各自選，相乘 $3\times6$。
    - **全部（35 條）**：7 步裡選 3 步往上，$\binom73$。

### 1.9 換數字練習 {#u1-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：球放箱子（先判斷是哪一種）

**做法**：先問「球有沒有區別、箱子有沒有區別、能不能空」，再套 [1.2](#u1-2) 的表。

**P-1.** 6 本不同的書分給 3 個人（可以有人沒拿到），有幾種分法？

??? quiz "看完整解答"
    - **判斷**：書不同、人不同（箱子不同）、可以空。
    - **每本書各自選人（$3^6$）**：每本書有 3 種選擇，互不影響。
    - **答案**：$3^6=$ **729**。

    我用程式把所有放法列出來數過，答案一樣。


**P-2.** 8 顆相同的糖果分給 3 個小孩，每人至少一顆，有幾種分法？

??? quiz "看完整解答"
    - **判斷**：糖果相同、小孩不同、每人至少一顆。
    - **先每人發 1 顆（剩 5 顆）**：剩下的就沒有限制。
    - **星星與隔板（$\binom{5+2}{2}$）**：5 顆星、2 根隔板。
    - **答案**：$\binom72=$ **21**（等於 $\binom{8-1}{3-1}$）。

    我用程式把所有放法列出來數過，答案一樣。


**P-3.** 7 顆相同的球放進 4 個不同的箱子（可以空），有幾種放法？

??? quiz "看完整解答"
    - **判斷**：球相同、箱子不同、可以空。
    - **星星與隔板（7 顆星、3 根隔板）**：10 個位置選 3 個放隔板。
    - **答案**：$\binom{10}{3}=$ **120**。

    我用程式把所有放法列出來數過，答案一樣。


**P-4.** 5 個不同的球放進 3 個相同的箱子，每箱至少一個，有幾種放法？

??? quiz "看完整解答"
    - **判斷**：球不同、箱子相同、不能空 → 就是分組，$S(5,3)$。
    - **遞迴（$S(n,k)=k\,S(n-1,k)+S(n-1,k-1)$）**：$S(5,3)=3S(4,3)+S(4,2)=3\times6+7$。
    - **答案**：**25**。

    我用程式把所有放法列出來數過，答案一樣。


**P-5.** 6 個不同的球放進 3 個不同的箱子，每箱至少一個，有幾種放法？

??? quiz "看完整解答"
    - **判斷**：球不同、箱子不同、不能空 → onto 函數。
    - **排容（$\sum{(-1)^i}\binom3i{(3-i)^6}$）**：$3^6-3\cdot2^6+3\cdot1^6=729-192+3$。
    - **答案**：**540**（也等於 $3!\,S(6,3)=6\times90$）。

    我用程式把所有放法列出來數過，答案一樣。


**P-6.** 7 顆相同的球放進 3 個相同的箱子（可以空），有幾種放法？

??? quiz "看完整解答"
    - **判斷**：球相同、箱子相同 → 把 7 拆成最多 3 個正整數相加（整數分割），只看組合不看順序。
    - **列出來**：7、6+1、5+2、4+3、5+1+1、4+2+1、3+3+1、3+2+2。
    - **答案**：**8**。

    我用程式把所有放法列出來數過，答案一樣。


### 1.10 考古題變化題 {#u1-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [111 Q8](#ex-111-q8)・改條件）20 顆**相同**的白色彈珠放進 6 個不同的罐子。(a) 罐子可以空 (b) 每個罐子至少一顆。各有幾種放法？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 20 顆彈珠顏色都不同，每顆各自挑罐子，是 $6^{20}$；這題彈珠都一樣，只看「每個罐子裝幾顆」，變成重複組合（星星與隔板）。
    - **(a) 可以空**：20 顆星、5 根隔板排成一列，選隔板的位置：$\binom{25}{5}=53130$。
    - **(b) 每罐至少一顆**：先每罐放 1 顆，剩 14 顆隨便放：$\binom{14+5}{5}=\binom{19}{5}=11628$。
    - **答案**：(a) **53130** (b) **11628**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 2.**（改自 [113 Q1](#ex-113-q1)・改條件）10 顆相同的白球放進 3 個不同的桶子，第 1 桶至少 2 顆、第 3 桶要**奇數**顆，有幾種放法？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只有「第 3 桶偶數」；這題第 3 桶改成奇數，又多一個下限「第 1 桶至少 2 顆」。
    - **先處理下限**：第 1 桶先放 2 顆，剩 8 顆，之後第 1 桶就沒有限制了。
    - **第 3 桶分情況**：第 3 桶放 1、3、5、7 顆，剩下 7、5、3、1 顆放進前兩桶；$m$ 顆放進 2 桶有 $m+1$ 種：$8+6+4+2=20$。
    - **答案**：**20**。
    - （生成函數寫法：前兩桶 $\frac{1}{(1-x)^2}$、第 3 桶奇數 $\frac{x}{1-x^2}$，取 $x^8$ 的係數。單元 3 會教。）

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 3.**（改自 [113 Q5](#ex-113-q5)・改條件）$2310=2\times3\times5\times7\times11$。把 2310 寫成 3 個正整數相乘：(a) 有順序（$1\times2\times1155$ 和 $2\times1\times1155$ 算不同），因數可以是 1 (b) 不計順序，因數可以是 1 (c) 不計順序，每個因數都大於 1。各有幾種？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題就是 (c) 的情況（6 個質數、3 個大於 1 的因數、不計順序）。這題一次問三種，練習判斷「球、箱子、能不能空」。
    - **把質數當成球**：5 個質數都不同 → 5 顆不同的球；3 個因數是箱子；因數可以是 1 ＝ 箱子可以空。
    - **(a) 有順序、可以空**：箱子有編號，每個質數各自挑一個因數：$3^5=243$。
    - **(b) 不計順序、可以空**：箱子沒有編號、可以空，依「實際用了幾個箱子」相加：$S(5,1)+S(5,2)+S(5,3)=1+15+25=41$。
    - **(c) 不計順序、都大於 1**：箱子沒有編號、不能空：$S(5,3)=25$。
    - **答案**：(a) **243** (b) **41** (c) **25**。
    - **小心**：(b) 不能用 $243\div3!$（不是整數），因為像 $1\times1\times2310$ 這種有兩個因數相同的，交換順序不會變出 6 種。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 4.**（改自 [114 Q3](#ex-114-q3)・改數字）$A=\{1,\dots,7\}$、$B=\{a,b,c,d,e,f\}$，函數 $f:A\to B$。(a) $f(A)=\{a,b\}$ (b) $|f(A)|=2$ (c) $|f(A)|\le2$。各有幾個這樣的函數？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問像集剛好 3 個元素；這題換成 2 個，還多問「最多 2 個」。
    - **(a) 映到 {a, b}，兩個都要用到**：7 個元素各選 a 或 b 有 $2^7$ 種，扣掉全部是 a、全部是 b：$2^7-2=126$。
    - **(b) 像集剛好 2 個**：先從 6 個裡選是哪 2 個，再 onto：$\binom62\times126=15\times126=1890$。
    - **(c) 最多 2 個**：再加上像集只有 1 個的（常數函數）6 個：$1890+6=1896$。
    - **答案**：(a) **126** (b) **1890** (c) **1896**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 5.**（改自 [115 A1](#ex-115-a1)・換字）MISSISSIPPI 的所有排列中，4 個 S 都不相鄰的有幾種？

??? quiz "看完整解答"
    - **跟原題差在哪**：字母換了，但「某個字母不能相鄰」的做法一樣：先排其他字母，再把它插進空隙。
    - **字母**：M×1、I×4、S×4、P×2，共 11 個。
    - **先排 7 個非 S 字母**：$\frac{7!}{4!\,2!}=105$。
    - **再插 S**：7 個字母有 8 個空隙，選 4 個放 S（S 都一樣，用組合）：$\binom84=70$。
    - **答案**：$105\times70=$ **7350**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 6.**（改自 [115 A6](#ex-115-a6)・改條件）從 $\{1,\dots,12\}$ 選 3 個數，任兩個數至少差 3（例如 {1, 4, 7} 可以，{1, 3, 8} 不行），有幾種選法？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是「不相鄰」（至少差 2）；這題至少差 3，平移時每一步要多扣一點。
    - **平移**：選出 $a_1\lt a_2\lt a_3$，條件是 $a_{i+1}\ge a_i+3$。令 $b_1=a_1$、$b_2=a_2-2$、$b_3=a_3-4$，條件變成 $b_1\lt b_2\lt b_3$（只要嚴格遞增），而且 $b_3\le12-4=8$。
    - **變成普通的選法**：從 $\{1,\dots,8\}$ 任選 3 個，反過來也一一對應：$\binom83=56$。
    - **一般公式**：從 $n$ 個數選 $k$ 個、任兩個至少差 $d$：$\binom{n-{(d-1)}{(k-1)}}{k}$。$d=2$ 就是原題的 $\binom{n-k+1}{k}$。
    - **答案**：**56**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 7.**（改自 [112 Q1](#ex-112-q1)・換數字）${(2a-b+c+1)^{10}}$ 展開後，$a^2b^3c^4$ 的係數是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣用多項式定理；這題要自己找出常數項用了幾次，負號來自 $-b$。
    - **常數項用幾次**：$2+3+4=9$，所以常數 1 用了 $10-9=1$ 次。
    - **多項式係數**：$\frac{10!}{2!\,3!\,4!\,1!}=12600$。
    - **乘上各項的係數**：$2^2\cdot{(-1)^3}\cdot1^4\cdot1^1=-4$。
    - **答案**：$12600\times{(-4)}=$ **−50400**。

    我用程式把整個式子展開過，係數一樣。


**考古變化 8.**（改自 [112 Q4](#ex-112-q4)・改條件）$\Sigma=\{0,1,2,3\}$。(a) 長度 1 到 8 的字串中，以 12 為 proper prefix 的有幾個？(b) 長度剛好 6 的字串中，以 12 開頭**或**以 3 結尾的有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 只換了字母數和長度；(b) 多了「或」，要用排容扣掉兩個條件同時成立的。
    - **(a)**：proper prefix 代表比 12 長，長度 $n=3,\dots,8$，後面 $n-2$ 位任意：$4+4^2+\cdots+4^6=\frac{4^7-4}{3}=5460$。
    - **(b)**：以 12 開頭（後 4 位任意）$4^4=256$；以 3 結尾（前 5 位任意）$4^5=1024$；兩個都成立（中間 3 位任意）$4^3=64$。$256+1024-64=1216$。
    - **答案**：(a) **5460** (b) **1216**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 9.**（改自 [113 Q2](#ex-113-q2)・改位數）1000–9999 中所有四位數回文（例如 1221、9009）的和是多少？（不能列舉）

??? quiz "看完整解答"
    - **跟原題差在哪**：三位數回文 $\overline{aba}$ 換成四位數 $\overline{abba}$，位值要重新算。
    - **寫成式子**：$\overline{abba}=1000a+100b+10b+a=1001a+110b$，$a\in\{1,\dots,9\}$（9 種）、$b\in\{0,\dots,9\}$（10 種），共 90 個。
    - **每個 $a$ 出現 10 次**：$1001\times10\times{(1+\cdots+9)}=1001\times10\times45=450450$。
    - **每個 $b$ 出現 9 次**：$110\times9\times{(0+\cdots+9)}=110\times9\times45=44550$。
    - **答案**：$450450+44550=$ **495000**。
    - 順便發現：每個四位數回文都是 11 的倍數（$1001=11\times91$、$110=11\times10$）。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 10.**（改自 [111 Q4](#ex-111-q4)・換數字）12 的回文組合（有順序的正整數和、正讀反讀一樣，例如 $3+6+3$）(a) 一共有幾個？(b) 以 3 開頭的有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問「以 $t$ 開頭」；這題先問全部，再代進原題的公式。
    - **(a) 全部**：用原題的引理，$m$ 的回文組合有 $2^{\lfloor m/2\rfloor}$ 個：$2^{6}=64$。
    - **(b) 以 3 開頭**：結尾也一定是 3，中間剩 $12-6=6$，要是 6 的回文組合：$2^{\lfloor 6/2\rfloor}=8$。
    - **答案**：(a) **64** (b) **8**。

    我用程式把所有情況列出來數過，答案一樣。


<div markdown="1">

**考古變化 11.**（改自 [114 Q1](#ex-114-q1)・改條件）下面的程式跑完後，sum 是多少？（注意 j 只到 i − 1、k 只到 j − 1）

```
increment = 0; sum = 0;
for i = 1 to 12
    for j = 1 to i - 1
        for k = 1 to j - 1
            increment = increment + 1
            sum = sum + increment
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 $k\le j\le i$（可以相等），這題是 $k\lt j\lt i$（不能相等），從「可重複的組合」變成「不可重複的組合」。
    - **迴圈跑幾次**：$(i,j,k)$ 滿足 $1\le k\lt j\lt i\le12$，就是從 12 個數選 3 個不同的數（選出來排好大小只有一種方式）：$\binom{12}{3}=220$。
    - **sum**：increment 依序是 $1,2,\dots,220$：$\frac{220\times221}{2}=24310$。
    - **答案**：**24310**。

    我用程式直接跑過這三層迴圈，答案一樣。


**考古變化 12.**（改自 [115 A5](#ex-115-a5)・改大小）棋子每步可以往右、往上或往右上走一格。從 (1, 1) 走到 (4, 6) 有幾條路徑？

??? quiz "看完整解答"
    - **跟原題差在哪**：正方形換成長方形，往右和往上的格數不一樣多。
    - **想法**：要往右 3 格、往上 5 格。依「右上用了幾步 $d$」分類，剩下右 $3-d$ 步、上 $5-d$ 步：$\frac{ {(8-d)}!}{ {(3-d)}!\,{(5-d)}!\,d!}$。
    - **四種情況**：$d=0$：$\frac{8!}{3!\,5!}=56$；$d=1$：$\frac{7!}{2!\,4!\,1!}=105$；$d=2$：$\frac{6!}{1!\,3!\,2!}=60$；$d=3$：$\frac{5!}{0!\,2!\,3!}=10$。
    - **答案**：$56+105+60+10=$ **231**。
    - **用填表驗算**：$f(i,j)=f(i-1,j)+f(i,j-1)+f(i-1,j-1)$，第一列、第一行都是 1，填到 (4, 6) 也是 231。

    我用程式填表算過，答案一樣。


**考古變化 13.**（改自 [101 Q5](#ex-101-q5)・換數字）每一步 $x$ 加 1、$y$ 加 1 或減 1。從 (0, 2) 走到 (12, 4) 有幾條路徑？其中不碰到也不穿過 x 軸的有幾條？

??? quiz "看完整解答"
    - **跟原題差在哪**：起點、終點、步數都換了；做法一樣：先算全部，再用反射原理扣掉碰到 x 軸的。
    - **全部（792）**：$U+D=12$、$U-D=4-2=2$，所以 $U=7$、$D=5$：$\binom{12}{5}=792$。
    - **碰到 x 軸的（220）**：把起點翻到 (0, −2)，走到 (12, 4)：$U-D=6$，$U=9$、$D=3$：$\binom{12}{3}=220$。
    - **答案**：全部 **792** 條，不碰 x 軸的 $792-220=$ **572** 條。

    我用程式把 $2^{12}$ 種走法全部跑過，答案一樣。


**考古變化 14.**（改自 [106 Q3](#ex-106-q3)・換恆等式）證明 $k\binom nk=n\binom{n-1}{k-1}$（$1\le k\le n$），並給一個組合解釋。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是加法型的 Pascal 恆等式（某人選或不選）；這題是乘法型，組合解釋要用「先選一群人、再選代表」。
    - **代數證明**：$k\binom nk=k\cdot\frac{n!}{k!\,{(n-k)}!}=\frac{n!}{ {(k-1)}!\,{(n-k)}!}=n\cdot\frac{ {(n-1)}!}{ {(k-1)}!\,{(n-k)}!}=n\binom{n-1}{k-1}$。∎
    - **組合解釋**：從 $n$ 個人選出 $k$ 人的委員會，再從委員會裡選一位主席。
        - 左邊：先選委員會 $\binom nk$ 種，再從 $k$ 人裡選主席 $k$ 種。
        - 右邊：先選主席 $n$ 種，再從剩下 $n-1$ 人選其他 $k-1$ 位委員 $\binom{n-1}{k-1}$ 種。
        - 兩邊數的是同一件事，所以相等。∎

    我用程式檢查過 $n\le30$ 的所有情況，兩邊都相等。


**考古變化 15.**（改自 [100 Q8、106 Q7](#ex-100-q8)・換數字）照原題 (b) 的證明，$n=25$ 時取 $i=5$。(a) $\binom{25}{5}$ 裡有幾個因數 5？(b) 25 整除 $\binom{25}{5}$ 嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要證明一般的 $n$；這題代一個 $p^2$ 型的合數，親手把證明的每一步跑一次。
    - **找質因數**：$n=25=5^2$，所以 $p=5$、$a=2$。
    - **分子** $25\times24\times23\times22\times21$：只有 25 是 5 的倍數，有 2 個 5。
    - **分母** $5!=120$：只有 5 本身，1 個 5。
    - **(a)**：$\binom{25}{5}$ 裡只剩 $2-1=$ **1** 個 5。
    - **(b)**：要兩個 5 才能被 25 整除，所以**不整除**。實際上 $\binom{25}{5}=53130=25\times2125+5$，餘 5。

    我用程式算過 $\binom{25}{5}=53130$，裡面剛好一個因數 5。


### 單元 1 小考 {#u1-quiz}

**1-1.** 12 顆相同的球放進 4 個不同的箱子，每箱至少一顆，有幾種放法？

??? quiz "看答案"
    球相同、箱子不同、不可空。每箱先放一顆，剩 $12-4=8$ 顆隨便放進 4 個箱子：8 顆星、3 根隔板。

    $$\begin{aligned}&\binom{8+4-1}{3}=\binom{11}{3}\\&=\frac{11\times10\times9}{3\times2\times1}=165\end{aligned}$$

    也可以直接套 $\binom{n-1}{k-1}=\binom{11}{3}$，答案 **165**。

**1-2.** 10 顆不同的球放進 3 個不同的箱子，每箱至少一顆？

??? quiz "看答案"
    球不同、箱子不同、不可空 → onto，用排容：

    - 全部放法：每顆球選一箱，$3^{10}=59049$
    - 扣掉「某 1 箱空」：選哪箱 $\binom31=3$，其他球只能放 2 箱 $2^{10}=1024$ → $3\times1024=3072$
    - 加回「某 2 箱空」：$\binom32=3$，全放剩下那 1 箱 $1^{10}=1$ → $3$

    $59049-3072+3=$ **55980**。

**1-3.** MISSISSIPPI 的排列中，4 個 S 互不相鄰的有幾種？

??? quiz "看答案"
    1. **先排非 S 的 7 個字母**（M×1、I×4、P×2）：有相同元素的排列 $\frac{7!}{1!\,4!\,2!}=\frac{5040}{48}=105$。
    2. **再插 S**：7 個字母有 8 個空隙，選 4 個放 S（S 都一樣，用組合）：$\binom84=70$。

    答案 $105\times70=$ **7350**。

**1-4.** ${(x+2y-z)^8}$ 中 $x^3y^2z^3$ 的係數？

??? quiz "看答案"
    8 個括號 ${(x+2y-z)}$ 各挑一項相乘。要 $x^3y^2z^3$：選哪 3 個括號挑 $x$、哪 2 個挑 $2y$、哪 3 個挑 $-z$：

    $$\frac{8!}{3!\,2!\,3!}=\frac{40320}{6\times2\times6}=560 \text{ 種}$$

    每一種乘出來都是 $x^3\cdot(2y)^2\cdot{(-z)^3}=x^3\cdot4y^2\cdot{(-z^3)}=-4x^3y^2z^3$。

    係數 $560\times{(-4)}=$ **−2240**。

**1-5.** 從 $\{1,\dots,12\}$ 選 4 個互不相鄰的數有幾種？

??? quiz "看答案"
    用 115 A6 的公式 $\binom{n-k+1}{k}$，$n=12$、$k=4$：

    $$\binom{9}{4}=\frac{9\times8\times7\times6}{4\times3\times2\times1}=126$$

    插空法的想法：沒選的 8 個數排好有 9 個空隙，選 4 個空隙放被選的數 → 也是 $\binom94$。答案 **126**。

**1-6.** 字母集 $\{a,b,c\}$，長度 1 到 6 的字串中以 $ab$ 開頭的有幾個？

??? quiz "看答案"
    開頭固定是 $ab$，長度 $n$ 的字串後面 $n-2$ 位任意，有 $3^{n-2}$ 個：

    | 長度 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|
    | 個數 | $3^0=1$ | $3^1=3$ | $3^2=9$ | $3^3=27$ | $3^4=81$ |

    加起來 **121**。這題沒說 proper，所以長度 2 的 $ab$ 本身也算。

## 單元 2：排容原理 {#u2}

!!! key "一句話重點"
    「至少一個」「或」「上限限制」「沒有一個在原位」這幾種字眼，幾乎都是排容。**算「不要的」比算「要的」簡單時，就用排容。**

### 2.0 觀念課：為什麼「或」要扣掉重疊 {#u2-0}

#### 會英文的 6 人、會日文的 5 人，為什麼加起來不是 11 人？

班上 10 人，6 人會英文、5 人會日文、3 人兩種都會。**至少會一種的有幾人？**

直接相加 $6+5=11$，比全班還多，一定哪裡錯了。畫成圖就看得出來：兩個圓重疊的那一塊，**在「會英文」裡數了一次，在「會日文」裡又數了一次**。

<figure class="fig">
<svg viewBox="0 0 360 210" role="img" aria-label="文氏圖：全班 10 人，只會英文 3 人，兩種都會 3 人，只會日文 2 人，都不會 2 人">
<rect class="dash" x="8" y="8" width="344" height="194" rx="10"/>
<circle class="fa" cx="140" cy="112" r="72"/>
<circle class="fb" cx="222" cy="112" r="72"/>
<text x="140" y="30" text-anchor="middle" class="ta">英文 6</text>
<text x="222" y="30" text-anchor="middle" class="tb">日文 5</text>
<text x="105" y="112" text-anchor="middle" dominant-baseline="central">只英 3</text>
<text x="181" y="112" text-anchor="middle" dominant-baseline="central">都會 3</text>
<text x="255" y="112" text-anchor="middle" dominant-baseline="central">只日 2</text>
<text x="20" y="194" class="sm">全班 10 人</text>
<text x="340" y="194" text-anchor="end" class="sm">都不會 2</text>
</svg>
<figcaption>中間那一塊（3 人）在「英文 6」和「日文 5」裡各算了一次</figcaption>
</figure>

把人分成**不重疊**的幾塊就清楚了：

| 區塊 | 人數 |
|---|---|
| 只會英文 | $6-3=3$ |
| 只會日文 | $5-3=2$ |
| 兩種都會 | 3 |
| **至少一種** | $3+2+3=8$ |

也就是 ${|A\cup B|}=|A|+|B|-{|A\cap B|}=6+5-3=8$。**加起來，再把重複數的扣掉**，這就是排容原理（inclusion–exclusion principle）。

#### 三個集合時，為什麼最後要加回來？

$$\begin{aligned}&|A\cup B\cup C|\\&=|A|+|B|+|C|\\&\quad-|A\cap B|-|A\cap C|-|B\cap C|\\&\quad+|A\cap B\cap C|\end{aligned}$$

三個圓把平面切成 7 塊，下圖每一塊的數字是「**這一塊屬於幾個集合**」：

<figure class="fig">
<svg viewBox="0 0 360 260" role="img" aria-label="三個集合的文氏圖：只屬於一個集合的三塊標 1，屬於兩個集合的三塊標 2，正中間屬於三個集合的一塊標 3">
<circle class="fa" cx="150" cy="100" r="70"/>
<circle class="fb" cx="210" cy="100" r="70"/>
<circle class="fc" cx="180" cy="152" r="70"/>
<text x="92" y="44" text-anchor="middle" class="ta">A</text>
<text x="268" y="44" text-anchor="middle" class="tb">B</text>
<text x="180" y="246" text-anchor="middle" class="tc">C</text>
<text x="118" y="86" text-anchor="middle" dominant-baseline="central">1</text>
<text x="242" y="86" text-anchor="middle" dominant-baseline="central">1</text>
<text x="180" y="200" text-anchor="middle" dominant-baseline="central">1</text>
<text x="180" y="72" text-anchor="middle" dominant-baseline="central">2</text>
<text x="148" y="140" text-anchor="middle" dominant-baseline="central">2</text>
<text x="212" y="140" text-anchor="middle" dominant-baseline="central">2</text>
<text x="180" y="118" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
</svg>
<figcaption>數字是這一塊屬於幾個集合；排容的「加、扣、加」讓每一塊最後都剛好算 1 次</figcaption>
</figure>

檢查一個**剛好屬於 $k$ 個集合**的人，在公式裡被算了幾次：

| $k$ | 單獨加（$+$） | 兩兩扣（$-$） | 三個加（$+$） | 總共算了幾次 |
|---|---|---|---|---|
| 1 | 1 | 0 | 0 | 1 |
| 2 | 2 | 1 | 0 | 1 |
| 3 | 3 | 3 | 1 | 1 |

正中間那塊加了 3 次又扣了 3 次，變成 0 次，所以最後要**加回 1 次**。不管屬於幾個集合，排容公式都讓每個人剛好被算 1 次。

#### 「都不是」為什麼用補集算比較快？

「1 到 30 中，**不能**被 2 也不能被 3 整除的有幾個？」

1. **先算「能被 2 或 3 整除」（20）**：2 的倍數 $\lfloor30/2\rfloor=15$ 個、3 的倍數 $\lfloor30/3\rfloor=10$ 個；同時被 2 和 3 整除，就是被 6 整除，有 $\lfloor30/6\rfloor=5$ 個。$15+10-5=20$。（$\lfloor\ \rfloor$ 是無條件捨去，例如 $\lfloor20/3\rfloor=6$：1 到 20 裡 3 的倍數是 3、6、…、18，共 6 個。）
2. **再用全部扣掉（10）**：$30-20=10$。

列出來檢查：1、5、7、11、13、17、19、23、25、29 ✓。

#### 有上限的整數解：為什麼要「先塞 3 個」？

「$x_1+x_2+x_3=5$，每個 $0\le x_i\le2$」有幾組解？

1. **先忽略上限（21）**：5 顆星、2 根隔板，$\binom72=21$ 組。
2. **扣掉超過上限的（18）**：「$x_1\ge3$」的解有幾組？**先硬塞 3 個給 $x_1$**，剩下 2 個隨便分給三個變數：$\binom42=6$ 組。$x_2$、$x_3$ 也一樣，共扣 $3\times6=18$。
3. **加回重複扣的（0）**：兩個變數同時 $\ge3$ 至少要 6，超過 5，不可能。
4. **答案（3）**：$21-18+0=3$。

列出來驗證：(1,2,2)、(2,1,2)、(2,2,1)，剛好 3 組 ✓。

「先塞 3 個」的道理：$x_1\ge3$ 就是 $x_1=3+x_1'$、$x_1'\ge0$，代回去變成 $x_1'+x_2+x_3=2$，又回到沒有上限的星星與隔板。

!!! key "看到什麼字眼，就用什麼方法"
    | 題目裡出現 | 用什麼 | 第一步 |
    |---|---|---|
    | 「至少一個」「A 或 B」 | 排容 | 令 $A_i$ ＝「第 $i$ 個條件成立」 |
    | 「都不」「沒有一個」 | 全部 − 至少一個 | 先算全部有幾種 |
    | 「每個變數最多 $u$」 | 有上限的整數解 | 先忽略上限，違反的變數先塞 $u+1$ 個 |
    | 「沒有人在原位」 | 錯排 $D_n$ | 公式或遞迴（[2.4](#u2-4)） |
    | 「每個至少一個」（映成函數） | 排容 | $\sum_k{(-1)^k}\binom nk{(n-k)^m}$（[單元 1](#u1-2)） |
    | 「含有某個子字串」 | 以「從第 $i$ 位開始出現」當集合 | 先檢查子字串會不會跟自己重疊（[2.5](#u2-5)） |

!!! trap "常卡住的地方"
    - 兩個以上的條件**同時**違反時要加回來。很多考題這一項是 0，但一定要檢查、寫出來，不能直接省略。
    - 「被 4 或 6 整除」的交集是被 **12**（最小公倍數）整除，不是 24。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[排容原理](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/04.html)，後半整理了 onto 個數和 Stirling 數 $S(m,n)=\text{onto}(m,n)/n!$，跟單元 1 觀念課的推法一樣；[亂序（錯排）及禁位問題](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter03/05.html)。
    - **中文文章**：數學傳播〈[排容原理](https://web.math.sinica.edu.tw/media/pdf/d333/33304.pdf)〉（張福春、洪偉誠），從來源講到各種應用。

#### 換你試試

**T-1.** 1 到 20 中能被 2 或 5 整除的有幾個？

??? quiz "看答案"
    - **2 的倍數（10）**：$\lfloor20/2\rfloor=10$。
    - **5 的倍數（4）**：$\lfloor20/5\rfloor=4$。
    - **同時是 2 和 5 的倍數（2）**：最小公倍數 10 的倍數：10、20。

    $10+4-2=$ **12**。

**T-2.** $x_1+x_2=6$，$0\le x_i\le4$ 的解有幾組？先用排容算，再全部列出來檢查。

??? quiz "看答案"
    - **不限上限（7）**：$x_1=0$ 到 6，共 7 組。
    - **$x_1\ge5$（2）**：先塞 5 個，剩 1 個分給 2 個變數，2 組；**$x_2\ge5$** 也是 2 組。
    - **同時 $\ge5$（0）**：至少要 10，不可能。

    $7-4+0=$ **3**。列出來：(2,4)、(3,3)、(4,2) ✓。

**T-3.** A、B、C 三個人重新排座位，**沒有人**坐回原位的排法有幾種？全部列出來。

??? quiz "看答案"
    三個位置坐誰，全部 $3!=6$ 種（寫成「第 1、2、3 個位子坐誰」）：

    | 排法 | ABC | ACB | BAC | BCA | CAB | CBA |
    |---|---|---|---|---|---|---|
    | 坐回原位的人 | A、B、C | A | C | 沒有 | 沒有 | B |

    沒有人坐回原位的是 **BCA、CAB 兩種**。這就是錯排 $D_3=2$。

### 2.1 公式 {#u2-1}

$$\begin{aligned}&|A_1\cup\cdots\cup A_n|\\&=\sum|A_i|-\sum|A_i\cap A_j|\\&\quad+\sum|A_i\cap A_j\cap A_k|-\cdots\end{aligned}$$

**一般式怎麼讀**：第一個 $\sum$ 把每個集合加一次，第二個 $\sum$ 扣掉所有兩兩交集，第三個加回所有三個的交集……正負交替。剛好屬於 $k$ 個集合的元素被算了 $\binom k1-\binom k2+\binom k3-\cdots=1$ 次（觀念課那張表就是 $k=1,2,3$），所以每個元素都剛好算一次。為什麼一定是 1：二項式定理 ${(1-1)^k}=\binom k0-\binom k1+\binom k2-\cdots=0$，而 $\binom k0=1$，移項就得到 $\binom k1-\binom k2+\binom k3-\cdots=1$。

**算「都不是」**：${|\overline{A_1}\cap\cdots\cap\overline{A_n}|}=|U|-{|A_1\cup\cdots\cup A_n|}$，全部減掉「至少一個」。

**對稱的時候最好算**：如果任選 $j$ 個集合的交集大小都一樣（記作 $N_j$），選法有 $\binom nj$ 種，公式變成

$$|\overline{A_1}\cap\cdots\cap\overline{A_n}|=\sum_{j=0}^{n}(-1)^j\binom nj N_j$$

（$j=0$ 那一項的 $N_0$ 就是全部 $|U|$。）有上限的整數解、錯排、映成函數，全都是這個形狀，只是 $N_j$ 不一樣：

| 題型 | $A_i$ 是什麼 | $N_j$（指定 $j$ 個都違反） |
|---|---|---|
| 有上限的整數解（$k$ 個變數、上限 $u$） | $x_i\ge u+1$ | 這 $j$ 個先塞 $u+1$ 個，剩下的用星星與隔板 |
| 錯排（$n$ 個東西） | 第 $i$ 個在原位 | 這 $j$ 個固定，其他隨便排：${(n-j)}!$ |
| 映成（$m$ 個元素送到 $n$ 個） | 第 $i$ 個元素沒被送到 | 只能送到另外 $n-j$ 個：${(n-j)^m}$ |

### 2.2 倍數問題 {#u2-2}

**模板**：1 到 $N$ 中 $d$ 的倍數有 $\lfloor N/d\rfloor$ 個；「同時是 $a$ 和 $b$ 的倍數」＝「$\text{lcm}(a,b)$ 的倍數」。

<div id="ex-115-a3"></div>

!!! example "115 A3（7 分）"
    <div class="en-q" markdown="1">

    (A3) How many 3-digit numbers (i.e. from 100 to 999) are divisible by 3 or 5 or 7?

    </div>

    **這題在問什麼**　3-digit numbers 是三位數，括號說明範圍是 100 到 999。問其中「能被 3 整除、或被 5 整除、或被 7 整除」（divisible by 3 or 5 or 7）的有幾個。這裡的 **or 是「至少一個」**：只要能被其中一個整除就算，像 105 同時被 3、5、7 整除，也只算一次。簡答題，只寫答案。

    **怎麼解**

    1. 「或」用排容：${|A\cup B\cup C|}$ ＝ 單一的和 − 兩兩交集的和 ＋ 三個的交集。
    2. 範圍不是從 1 開始：每個倍數的個數都用「1–999 的個數 − 1–99 的個數」。
    3. 同時被兩個數整除 ＝ 被它們的最小公倍數整除。

    **詳解**　**1. 換成兩段相減**：「100–999 裡 $d$ 的倍數」＝「1–999 的個數」−「1–99 的個數」，因為 $\lfloor N/d\rfloor$ 只會算從 1 開始的。

    **2. 每個除數的個數**：兩兩交集用 15、21、35，三個的交集用 105（都互質，最小公倍數就是相乘）。

    | 除數 | 1–999 | 1–99 | 100–999 |
    |---|---|---|---|
    | 3 | 333 | 33 | 300 |
    | 5 | 199 | 19 | 180 |
    | 7 | 142 | 14 | 128 |
    | 15 | 66 | 6 | 60 |
    | 21 | 47 | 4 | 43 |
    | 35 | 28 | 2 | 26 |
    | 105 | 9 | 0 | 9 |

    **3. 排容（488）**：${(300+180+128)}-{(60+43+26)}+9=608-129+9=$ **488**。

<div class="vq" data-qid="v-115-a3" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A3.** 同樣是「或」的倍數問題，這次三個數不互質，交集要用最小公倍數。

<div class="en-q" markdown="1">

How many integers from 1 to 2000 (inclusive) are

(a) divisible by 4 or 6 or 15?

(b) divisible by none of 4, 6, and 15?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　排容：三個集合的聯集 ＝ 各自的個數 − 兩兩交集 ＋ 三個的交集。「同時被 4 和 6 整除」是被最小公倍數 12 整除，不是被 24 整除。

    **詳解**　$A,B,C$ 是被 4、6、15 整除的數。

    - 各自：${\lfloor2000/4\rfloor=500}$、${\lfloor2000/6\rfloor=333}$、${\lfloor2000/15\rfloor=133}$。
    - 兩兩：${\operatorname{lcm}(4,6)=12}$ 有 166 個；${\operatorname{lcm}(4,15)=60}$ 有 33 個；${\operatorname{lcm}(6,15)=30}$ 有 66 個。
    - 三個：${\operatorname{lcm}(4,6,15)=60}$ 有 33 個。

    $$500+333+133-166-33-66+33=734$$

    (b) 是 (a) 的反面：${2000-734=1266}$。

    **答案**：(a) 734；(b) 1266。

</div>

### 2.3 有上限的整數解 {#u2-3}

$x_1+\cdots+x_k=n$、$0\le x_i\le u$ 的解數：

$$\sum_{j\ge0}(-1)^j\binom{k}{j}\binom{n-j(u+1)+k-1}{k-1}$$

**式子的每一部分**：$j$ 是「指定哪 $j$ 個變數超過上限」。$\binom kj$ 是選哪 $j$ 個；這 $j$ 個先各塞 $u+1$ 個，剩下 $n-j{(u+1)}$ 個再用星星與隔板分給 $k$ 個變數，就是 $\binom{n-j{(u+1)}+k-1}{k-1}$；正負交替是排容。剩下的數變成負的，那一項就是 0，算到那裡停。

**下限不是 0 時**：先把下限「預先發掉」。例如每個 $x_i\ge1$：令 $x_i'=x_i-1\ge0$，等於每個變數先發 1 個，所以**每個變數的上限減 1、總和減 $k$**（$k$ 個變數各發 1 個）。下面的 115 A2 就是這樣：$x+y+z=10$、$1\le x,y,z\le5$ 變成總和 $10-3=7$、上限 4。

<div id="ex-113-q8"></div>

!!! example "113 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. [10%] In how many ways can 2800 identical books be divided, in packages of 50, among 5 student groups so that each group get at least 200, but not more than 600 of the books?

    </div>

    **這題在問什麼**　2800 本**相同**的書（identical books）分給 5 個學生組（組有區別），**以 50 本為一包**（in packages of 50）來發。每組至少 200 本、最多 600 本（at least 200, but not more than 600）。問有幾種分法。

    - 書一包一包發，所以每組拿到的本數一定是 50 的倍數，只要數「每組拿幾包」。
    - group get 是 gets 的筆誤，不影響題意。

    **怎麼解**

    1. 換成包數：總共 56 包，每組 4 到 12 包。
    2. 平移下限：變成每組 0 到 8 包、總和 36。
    3. 總和很接近上限的總和，改數「離上限還差多少」，上限就自動滿足；也可以直接用排容。

    **詳解**　**1. 換成包數（56 包、每組 4–12 包）**：$2800\div50=56$；$200\div50=4$、$600\div50=12$。所以是 $x_1+\cdots+x_5=56$、$4\le x_i\le12$。

    **2. 平移下限（總和 36、上限 8）**：令 $y_i=x_i-4$：${y_1+\cdots+y_5=56-20=36}$、$0\le y_i\le8$。

    **3. 用「離上限還差多少」（總和 4）**：36 很接近上限總和 $5\times8=40$。令 $z_i=8-y_i$（離上限還差幾包），$z_1+\cdots+z_5=40-36=4$、$0\le z_i\le8$，而總和只有 4，上限自動滿足。

    **4. 星星與隔板（70）**：$\binom{4+4}{4}=$ **70**。

<div class="vq" data-qid="v-113-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8.** 同樣是「一包一包」地分，每人有上下限，換成硬幣分給 4 個人。

<div class="en-q" markdown="1">

In how many ways can 3000 identical coins be divided, in bags of 100, among 4 people so that each person gets at least 300, but not more than 1100 of the coins?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 改用「袋」當單位：一共 30 袋，每人 3 到 11 袋。
    2. 先每人發 3 袋，剩下 18 袋，每人再拿 0 到 8 袋。
    3. 上限用排容：扣掉有人多拿 9 袋以上的。

    **詳解**　每人多拿 $y_i$ 袋：${y_1+y_2+y_3+y_4=18}$，${0\le y_i\le8}$。

    - 不管上限：${\binom{21}3=1330}$。
    - 某一人 ${y_i\ge9}$：先給這個人 9 袋，剩 9 袋隨便分，${\binom{12}3=220}$；4 個人選一個：${4\times220=880}$。
    - 某兩人都 ${\ge9}$：先給 18 袋，剩 0 袋，1 種；${\binom42=6}$ 對：6。
    - 三人都 ${\ge9}$ 要 27 袋，比 18 多，不可能。

    $$1330-880+6=456$$

    **答案**：456。

</div>

<div id="ex-115-a2"></div>

!!! example "115 A2（7 分）"
    <div class="en-q" markdown="1">

    (A2) How many triplets ${(x,y,z)}$ satisfy $x+y+z=10$ with $x,y,z\in\{1,2,3,4,5\}$?

    </div>

    **這題在問什麼**　triplets 是三元組 ${(x,y,z)}$，**有順序**：${(1,4,5)}$ 和 ${(5,4,1)}$ 算不同的兩組。三個數都只能是 1 到 5，加起來是 10。問有幾組。簡答題，只寫答案。

    **怎麼解**

    1. 平移下限：每個變數先減 1，下限變成 0。
    2. 上限用排容：扣掉「某一個超過上限」的。

    **詳解**　**1. 平移下限（總和 7、上限 4）**：令 $x'=x-1$ 等，得 $x'+y'+z'=7$、$0\le x',y',z'\le4$。

    **2. 不管上限（36）**：$\binom{7+2}{2}=\binom92=36$。

    **3. 扣掉某個 $\ge5$ 的（18）**：先塞 5 個，剩 2 個分給 3 個變數，$\binom{2+2}{2}=6$；選哪一個有 3 種，共 18。

    **4. 加回兩個同時 $\ge5$ 的（0）**：至少要 10，超過 7，不可能。

    **答案（18）**：$36-18+0=$ **18**。

<div class="vq" data-qid="v-115-a2" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A2.** 同樣是有上下限的整數解，換成 4 個變數、每個 1 到 6（就像擲 4 顆骰子點數和是 15）。

<div class="en-q" markdown="1">

How many 4-tuples ${(w,x,y,z)}$ satisfy ${w+x+y+z=15}$ with ${w,x,y,z\in\{1,2,3,4,5,6\}}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先把下限變成 0：每個變數減 1，總和變成 11，每個在 0 到 5 之間。上限 5 用排容。

    **詳解**　${w'+x'+y'+z'=11}$，每個 ${0\le\cdot\le5}$。

    - 不管上限：${\binom{14}3=364}$。
    - 某一個 ${\ge6}$：先給它 6，剩 5 隨便分，${\binom83=56}$；4 個變數選一個：224。
    - 兩個都 ${\ge6}$ 要 12，比 11 多，不可能。

    $$364-224=140$$

    **答案**：140。

</div>

<div id="ex-112-q6b"></div>

!!! example "112 Q6(b)（10%）"
    <div class="en-q" markdown="1">

    6\. A ship carries 60 flags, 15 each of the colors red, white, blue, and black. Fifteen of these flags are placed on a vertical pole in order to communicate a signal to other ships.

    <div class="dim" markdown="1">

    (a) [10%] How many of these signals use an odd number of black flags and an even number of red flags?

    </div>

    (b) [10%] How many of the signals have at least five white flags or no blue flags at all?

    </div>

    **這題在問什麼**　船上有 60 面旗：紅、白、藍、黑四色各 15 面。挑 15 面**由上到下掛在旗桿上**（placed on a vertical pole）當信號。同一色的旗子長得一樣，所以一個信號就是「由上到下的顏色順序」。淡色的 (a) 問黑旗奇數、紅旗偶數，用指數生成函數，在 [3.2](#ex-112-q6a) 詳解。

    (b) 問：**白旗至少 5 面**（at least five white flags）**或**完全沒有藍旗（no blue flags at all）的信號有幾種。or 是「至少一個成立」，用排容。

    **怎麼解**

    1. 每色 15 面、總共只掛 15 面，任何顏色都不會不夠用 → 信號就是長度 15、4 種字母的字串。
    2. 設 $A$ ＝ 白旗至少 5 面、$B$ ＝ 沒有藍旗，算 ${|A\cup B|}=|A|+|B|-{|A\cap B|}$。
    3. 「至少 5 面」用反面：全部扣掉白旗 0 到 4 面的。

    **詳解**　**題目條件**：信號是**排成一列**，所以有順序；每色 15 面、總共只排 15 面，每一色永遠不會不夠用。所以就是「長度 15、4 種字母的字串」。

    **1. 定集合**：$A$ ＝ 白旗 $\ge5$；$B$ ＝ 沒有藍旗。要算 ${|A\cup B|}=|A|+|B|-{|A\cap B|}$。

    **2. $|A|$（反面比較好算）**：全部 $4^{15}$，扣掉白旗只有 $k=0$ 到 4 面的（選白旗的位置 $\binom{15}{k}$，其他位置 3 色任選）：$|A|=4^{15}-\sum_{k=0}^{4}\binom{15}{k}3^{15-k}$。

    **3. $|B|$**：每個位置只剩 3 色：$3^{15}$。

    **4. ${|A\cap B|}$**：沒有藍旗而且白旗 $\ge5$：同樣用反面，$3^{15}-\sum_{k=0}^{4}\binom{15}{k}2^{15-k}$。

    **答案**：寫成 $|A|+|B|-{|A\cap B|}$ 的式子就可以拿分；數值是 336633157 ＋ 14348907 − 8551019 ＝ **342431045**（程式算的）。

<div class="vq" data-qid="v-112-q6b" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q6(b).** 同樣是旗子信號的「或」，換成掛 12 面旗、兩個新條件。

<div class="en-q" markdown="1">

A ship carries 60 flags, 15 each of the colors red, white, blue, and black. Twelve of these flags are placed on a vertical pole in order to communicate a signal to other ships. How many of the signals have at least three blue flags or no black flags at all?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每色 15 面，只掛 12 面，顏色不會不夠：信號就是長度 12、4 種字母的字串。$A$ ＝ 藍旗至少 3 面，$B$ ＝ 沒有黑旗，算 ${|A|+|B|-|A\cap B|}$；「至少 3 面」用反面，扣掉藍旗剛好 0、1、2 面的。

    **詳解**　藍旗剛好 $k$ 面：挑位置 ${\binom{12}k}$，其他位置用另外 3 色。

    $$|A|=4^{12}-\left(3^{12}+12\cdot3^{11}+66\cdot3^{10}\right)=16777216-6554439=10222777$$

    $|B|$：只用紅、白、藍三色，${3^{12}=531441}$。

    ${|A\cap B|}$：只用紅、白、藍，而且藍旗至少 3 面，同樣用反面（其他位置剩 2 色）：

    $$|A\cap B|=3^{12}-\left(2^{12}+12\cdot2^{11}+66\cdot2^{10}\right)=531441-96256=435185$$

    $$|A\cup B|=10222777+531441-435185=10319033$$

    **答案**：10319033。

</div>

### 2.4 錯排 {#u2-4}

$n$ 個東西都不在原位（derangement）：

$$D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\cdots+\frac{(-1)^n}{n!}\right)$$

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $D_n$ | 0 | 1 | 2 | 9 | 44 | 265 |

**公式怎麼來的（排容）**：令 $A_i$ ＝「第 $i$ 個在原位」。指定某 $j$ 個在原位，其他 $n-j$ 個隨便排，有 ${(n-j)}!$ 種；選哪 $j$ 個有 $\binom nj$ 種。套 [2.1](#u2-1) 的對稱形式：

$$\begin{aligned}D_n&=\sum_{j=0}^{n}(-1)^j\binom nj(n-j)!\\&=\sum_{j=0}^{n}(-1)^j\frac{n!}{j!}\end{aligned}$$

（第二個等號：$\binom nj{(n-j)}!=\frac{n!}{j!\,{(n-j)}!}\cdot{(n-j)}!=\frac{n!}{j!}$。）把 $n!$ 提出來就是上面的式子。例：$D_4=\frac{24}{0!}-\frac{24}{1!}+\frac{24}{2!}-\frac{24}{3!}+\frac{24}{4!}=24-24+12-4+1=9$。

**遞迴 $D_n={(n-1)}{(D_{n-1}+D_{n-2})}$ 怎麼來的**：看第 1 個東西被放到哪個位置 $p$（$p\ne1$，有 $n-1$ 種）。再看第 $p$ 個東西：

- **它放到位置 1**（兩個剛好互換）：剩下 $n-2$ 個自己錯排 → $D_{n-2}$。
- **它不放位置 1**：剩下的是 $n-1$ 個東西（第 1 個以外）和 $n-1$ 個位置（位置 $p$ 以外）。第 $p$ 個東西不能去位置 1（這種情況的條件），其他第 $i$ 個東西不能去位置 $i$。每個東西剛好一個禁區、禁區都不一樣，就跟 $n-1$ 個東西的錯排一模一樣（把位置 1 想成第 $p$ 個東西的新原位）→ $D_{n-1}$。

兩種情況加起來是 $D_{n-1}+D_{n-2}$；$p$ 有 $n-1$ 種選法，每一種都一樣，所以乘 $n-1$。

例：$D_5=4\times{(9+2)}=44$。$n$ 很大時 $D_n\approx\frac{n!}{e}$：公式括號裡的 $1-\frac1{1!}+\frac1{2!}-\cdots$ 就是 $e^{-1}=\sum_k\frac{(-1)^k}{k!}$ 的前幾項，所以隨便亂放，全部放錯的機率大約 $\frac1e\approx0.37$。例：$\frac{D_6}{6!}=\frac{265}{720}\approx0.368$。

### 2.5 字串裡含有某個子字串 {#u2-5}

**做法**：令 $A_i$ ＝「子字串從第 $i$ 位開始出現」，「含有」就是 $A_1\cup A_2\cup\cdots$。交集要看兩個位置的出現會不會打架：子字串**跟自己重疊**時（例如 aba 的頭尾都是 a），交集才可能不是 0。

<div id="ex-115-a9"></div>

!!! example "115 A9（7 分）"
    <div class="en-q" markdown="1">

    (A9) Let $\Sigma=\{a,b,x,y\}$ and $L=\bigcup_{k=1}^{5}\Sigma^k$. How many strings in $L$ have substring *bay*?

    </div>

    **這題在問什麼**　$\Sigma$ 是 4 個字母的字母表，$\Sigma^k$ 是長度剛好 $k$ 的字串，$L$ 就是長度 1 到 5 的所有字串。問 $L$ 裡有幾個字串**含有連在一起的 bay**（substring：字串裡連續的一段，例如 xbayy 含有 bay，bxay 就沒有）。簡答題，只寫答案。

    **怎麼解**

    1. bay 長 3，只有長度 3、4、5 的字串可能含有它，每個長度分開算。
    2. 每個長度用排容：$A_i$ ＝「bay 從第 $i$ 位開始」。
    3. 檢查交集：兩個位置的 bay 會不會打架（同一格要放不同字母）。

    **詳解**　bay 長度 3，只有長度 3、4、5 的字串可能含有它。每個長度分開算。

    **1. 長度 3（1）**：只有 bay 本身。

    **2. 長度 4（8）**：bay 從第 1 位或第 2 位開始，各剩 1 位任意：$4+4=8$。兩個同時發生要「b a y ?」又「? b a y」，第 2 位要同時是 a 和 b，不可能，交集是 0。

    **3. 長度 5（48）**：bay 從第 1、2、3 位開始，各剩 2 位任意：$3\times4^2=48$。兩兩交集：第 1、2 位（或 2、3 位）開始，跟上面一樣打架；第 1、3 位開始，第 3 位要同時是 y 和 b，也不可能。交集全是 0。

    **答案（57）**：$1+8+48=$ **57**。

    **要小心**：bay 不會跟自己重疊，所以交集全是 0。換成 aba，ababa 在第 1、3 位都出現，交集就不是 0，要照排容扣掉。

<div class="vq" data-qid="v-115-a9" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A9.** 同樣是數含有某個子字串的字串，換成三個字母、長度到 6。

<div class="en-q" markdown="1">

Let ${\Sigma=\{a,b,c\}}$ and ${L=\bigcup_{k=1}^{6}\Sigma^k}$. How many strings in $L$ have substring *abc*?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　照長度分開算。abc 不會跟自己重疊（開頭的 a 不是結尾的 c），長度 5 以下最多只出現一次；長度 6 才可能出現兩次（abcabc），要用排容扣掉重複算的。

    **詳解**

    - 長度 1、2：放不下，0 個。
    - 長度 3：只有 abc，1 個。
    - 長度 4：abc 從第 1 或第 2 個字母開始，剩下一個字母 3 種：${2\times3=6}$。
    - 長度 5：從第 1、2、3 個字母開始，剩下兩個字母：${3\times9=27}$。5 個字母放不下兩個 abc，沒有重複算。
    - 長度 6：從第 1 到第 4 個字母開始，剩下三個字母各 3 種，先算 ${4\times27}$ 個；abcabc 在「從第 1 個開始」和「從第 4 個開始」各算了一次，要扣 1：${4\times27-1=107}$。

    $$1+6+27+107=141$$

    **答案**：141。

</div>

### 2.6 觀念小考 {#u2-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** $|A|=12$、$|B|=9$、${|A\cap B|}=4$，${|A\cup B|}$ 是多少？

1. 21
2. 17
3. 13
4. 8

??? quiz "看解析"
    **B. 17**。$12+9-4=17$。A 是忘了扣交集（交集的 4 個被算了兩次）；C 是多扣了一次交集。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 1 到 100 中，「6 的倍數或 9 的倍數」的交集是哪一種數的倍數？

1. 3
2. 54
3. 18
4. 15

??? quiz "看解析"
    **C. 18**。同時是 6 和 9 的倍數 ＝ 最小公倍數 $\text{lcm}(6,9)=18$ 的倍數。B 的 54 是直接相乘，但 6 和 9 不互質，18 本身就同時是兩者的倍數。所以答案是 $16+11-5=22$ 個。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 一個元素同時屬於 A、B、C。在 $|A|+|B|+|C|-{|A\cap B|}-{|A\cap C|}-{|B\cap C|}$ 裡，它被算了幾次？

1. 0 次
2. 1 次
3. 2 次
4. 3 次

??? quiz "看解析"
    **A. 0 次**。單獨加了 3 次，兩兩交集它都在，扣了 3 次，$3-3=0$。所以排容最後要 $+{|A\cap B\cap C|}$ 把它加回來。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** $x_1+x_2+x_3=10$，$0\le x_i\le4$ 的整數解有幾組？

1. 3
2. 6
3. 9
4. 66

??? quiz "看解析"
    **B. 6**。

    - 不管上限：$\binom{12}{2}=66$。
    - 某一個 $\ge5$：先塞 5 個，剩 5 個分給 3 個，$\binom72=21$，乘 3 得 63。
    - 某兩個同時 $\ge5$：先塞 10 個，剩 0 個，$\binom22=1$，乘 $\binom32=3$ 得 3。

    $66-63+3=6$：(2,4,4)、(4,2,4)、(4,4,2)、(3,3,4)、(3,4,3)、(4,3,3)。A 是忘了加回「兩個同時超過」；D 是忘了上限。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-5.** 4 個人交換禮物，每個人都拿到別人的禮物，有幾種拿法？

1. 9
2. 11
3. 15
4. 24

??? quiz "看解析"
    **A. 9**。就是錯排 ${D_4=24-24+12-4+1=9}$，或用遞迴 $D_4=3\times{(D_3+D_2)}=3\times{(2+1)}=9$。D 的 24 是全部的排法。

</div>

**W-1.** 用排容算：從 $\{1,2,3,4,5\}$ 到 $\{a,b,c\}$ 的映成函數（每個 a、b、c 都至少被對到一次）有幾個？說明每一項的意思。

??? quiz "看參考答案"
    令 $A_a$ ＝「a 沒有被對到」，$A_b$、$A_c$ 同理。要算「都沒有發生」。

    - **全部（243）**：每個元素 3 種選擇，$3^5=243$。
    - **指定 1 個沒被對到（每個 32，共 96）**：只能送到另外 2 個，$2^5=32$；選哪一個有 3 種。
    - **指定 2 個沒被對到（每個 1，共 3）**：全部送到剩下那 1 個，$1^5=1$；選哪兩個有 3 種。
    - **3 個都沒被對到（0）**：不可能。

    $243-96+3-0=$ **150**。（跟 $3!\cdot S(5,3)=6\times25=150$ 一樣，見[單元 1](#u1-stirling)。）

**W-2.** 1 到 600 中，不能被 2、3、5 任何一個整除的有幾個？

??? quiz "看參考答案"
    **至少被一個整除**：

    - 單獨：$\lfloor600/2\rfloor+\lfloor600/3\rfloor+\lfloor600/5\rfloor=300+200+120=620$
    - 兩兩（6、10、15）：$100+60+40=200$
    - 三個（30）：$20$

    $620-200+20=440$。

    **都不能整除**：$600-440=$ **160**。

    **另一種算法（學過 Euler 函數 $\varphi$ 可以這樣檢查，[11.0](#u11-0)）**：600 是 30 的倍數，每 30 個數裡，跟 30 互質的有 $\varphi(30)=8$ 個，$600\div30\times8=160$ ✓。

### 2.7 換數字練習 {#u2-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：有上限的整數解

**做法**：先扣掉下限，讓變數從 0 開始；星星與隔板算全部，再用排容扣掉「某幾個超過上限」的（[2.3](#u2-3)）。

**P-1.** $x_1+x_2+x_3=10$，每個 $0\le x_i\le4$，有幾組整數解？

??? quiz "看完整解答"
    - **不管上限（66）**：$\binom{10+2}{2}=66$。
    - **某 1 個 $\ge5$（63）**：先塞 $5$，剩 5，$\binom{3}{1}\binom{7}{2}=3\times21$。
    - **某 2 個 $\ge5$（3）**：先塞 $10$，剩 0，$\binom{3}{2}\binom{2}{2}=3\times1$。
    - **某 3 個 $\ge5$（0）**：要先塞 $15$，超過 10，不可能。
    - **答案**：$66-63+3=$ **6**。

    我用程式把所有解列出來數過，答案一樣。


**P-2.** $x_1+x_2+x_3+x_4=12$，每個 $0\le x_i\le5$，有幾組整數解？

??? quiz "看完整解答"
    - **不管上限（455）**：$\binom{12+3}{3}=455$。
    - **某 1 個 $\ge6$（336）**：先塞 $6$，剩 6，$\binom{4}{1}\binom{9}{3}=4\times84$。
    - **某 2 個 $\ge6$（6）**：先塞 $12$，剩 0，$\binom{4}{2}\binom{3}{3}=6\times1$。
    - **某 3 個 $\ge6$（0）**：要先塞 $18$，超過 12，不可能。
    - **答案**：$455-336+6=$ **125**。

    我用程式把所有解列出來數過，答案一樣。


**P-3.** $x_1+x_2+x_3=15$，每個 $2\le x_i\le7$，有幾組整數解？

??? quiz "看完整解答"
    - **先扣下限**：令 $y_i=x_i-2$，變成 $y_1+y_2+y_3=9$、$0\le y_i\le5$。
    - **不管上限（55）**：$\binom{9+2}{2}=55$。
    - **某 1 個 $\ge6$（30）**：先塞 $6$，剩 3，$\binom{3}{1}\binom{5}{2}=3\times10$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 9，不可能。
    - **答案**：$55-30=$ **25**。

    我用程式把所有解列出來數過，答案一樣。


**P-4.** $x_1+x_2+x_3+x_4=9$，每個 $0\le x_i\le3$，有幾組整數解？

??? quiz "看完整解答"
    - **不管上限（220）**：$\binom{9+3}{3}=220$。
    - **某 1 個 $\ge4$（224）**：先塞 $4$，剩 5，$\binom{4}{1}\binom{8}{3}=4\times56$。
    - **某 2 個 $\ge4$（24）**：先塞 $8$，剩 1，$\binom{4}{2}\binom{4}{3}=6\times4$。
    - **某 3 個 $\ge4$（0）**：要先塞 $12$，超過 9，不可能。
    - **答案**：$220-224+24=$ **20**。

    我用程式把所有解列出來數過，答案一樣。


**P-5.** $x_1+x_2+x_3=12$，每個 $1\le x_i\le6$，有幾組整數解？

??? quiz "看完整解答"
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+y_2+y_3=9$、$0\le y_i\le5$。
    - **不管上限（55）**：$\binom{9+2}{2}=55$。
    - **某 1 個 $\ge6$（30）**：先塞 $6$，剩 3，$\binom{3}{1}\binom{5}{2}=3\times10$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 9，不可能。
    - **答案**：$55-30=$ **25**。

    我用程式把所有解列出來數過，答案一樣。


**P-6.** $x_1+x_2+x_3+x_4+x_5=10$，每個 $0\le x_i\le3$，有幾組整數解？

??? quiz "看完整解答"
    - **不管上限（1001）**：$\binom{10+4}{4}=1001$。
    - **某 1 個 $\ge4$（1050）**：先塞 $4$，剩 6，$\binom{5}{1}\binom{10}{4}=5\times210$。
    - **某 2 個 $\ge4$（150）**：先塞 $8$，剩 2，$\binom{5}{2}\binom{6}{4}=10\times15$。
    - **某 3 個 $\ge4$（0）**：要先塞 $12$，超過 10，不可能。
    - **答案**：$1001-1050+150=$ **101**。

    我用程式把所有解列出來數過，答案一樣。


### 2.8 考古題變化題 {#u2-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 A3](#ex-115-a3)・改條件）100–999 中能被 4、6 或 9 整除的有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 3、5、7 兩兩互質，交集直接相乘；這題 4、6、9 有公因數，交集要用**最小公倍數**：「是 4 的倍數又是 6 的倍數」等於「是 12 的倍數」，不是 24。
    - **1. 換成兩段相減**：100–999 裡的個數 ＝ 1–999 的個數 − 1–99 的個數。
    - **2. 每一項的個數**：

        | 除數 | 1–999 | 1–99 | 100–999 |
        |---|---|---|---|
        | 4 | 249 | 24 | 225 |
        | 6 | 166 | 16 | 150 |
        | 9 | 111 | 11 | 100 |
        | lcm(4,6)=12 | 83 | 8 | 75 |
        | lcm(4,9)=36 | 27 | 2 | 25 |
        | lcm(6,9)=18 | 55 | 5 | 50 |
        | lcm(4,6,9)=36 | 27 | 2 | 25 |

    - **3. 排容**：${(225+150+100)}-{(75+25+50)}+25=350$。
    - **答案**：**350**。
    - **常見錯誤**：交集用乘積 24、36、54、216，會算成 400，是錯的。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 2.**（改自 [113 Q8](#ex-113-q8)・換數字）3800 本書以 100 本為一包，分給 4 組，每組 500–1000 本，有幾種分法？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字全換了，但一樣是「總數很接近上限的總和」，用「離上限還差多少」最快。
    - **1. 換成包數**：$3800\div100=38$ 包；每組 5–10 包：$x_1+\cdots+x_4=38$、$5\le x_i\le10$。
    - **2. 離上限還差多少**：令 $z_i=10-x_i$，$0\le z_i\le5$，$z_1+\cdots+z_4=40-38=2$。總和只有 2，上限 5 自動滿足。
    - **3. 星星與隔板**：$\binom{2+3}{3}=10$。
    - **答案**：**10**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 3.**（改自 [115 A2](#ex-115-a2)・改數字）$x+y+z+w=12$、$x,y,z,w\in\{1,2,3,4\}$ 的整數解有幾組？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題「兩個同時超過上限」那一項是 0；這題換了數字，那一項不是 0，要記得加回來。
    - **1. 平移下限**：令 $x'=x-1$ 等，$x'+y'+z'+w'=8$、$0\le x',y',z',w'\le3$。
    - **2. 不管上限**：$\binom{8+3}{3}=165$。
    - **3. 扣掉某一個 $\ge4$ 的**：先塞 4，剩 4 分給 4 個變數 $\binom{7}{3}=35$；選哪一個有 4 種：$140$。
    - **4. 加回兩個同時 $\ge4$ 的**：先塞 8，剩 0，$\binom{3}{3}=1$；選哪兩個 $\binom42=6$ 種：$6$。
    - **5. 三個同時 $\ge4$**：至少要 12，超過 8，不可能。
    - **答案**：$165-140+6=$ **31**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 4.**（改自 [112 Q6(b)](#ex-112-q6b)・改條件）紅、白、藍、黑旗各 10 面，挑 10 面排成一列當信號。「白旗至少 3 面」**而且**「至少有一面藍旗」的信號有幾種？先寫式子，再算出數值。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是「或」（聯集）；這題是「而且」（交集）。「至少有一面藍旗」的反面是「沒有藍旗」，所以用 $|A|-{|A\cap B|}$。
    - **1. 定集合**：$A$ ＝ 白旗 $\ge3$；$B$ ＝ 沒有藍旗。要算「在 $A$ 裡、不在 $B$ 裡」的：$|A|-{|A\cap B|}$。
    - **2. $|A|$**：全部 $4^{10}$，扣掉白旗只有 0、1、2 面的（選白旗位置，其他位置 3 色任選）：$|A|=4^{10}-\sum_{k=0}^{2}\binom{10}{k}3^{10-k}=1048576-551124=497452$。
    - **3. ${|A\cap B|}$**：只能用紅、白、黑 3 色、白旗 $\ge3$：$3^{10}-\sum_{k=0}^{2}\binom{10}{k}2^{10-k}=59049-17664=41385$。
    - **答案**：$497452-41385=$ **456067**。

    我用程式把 $4^{10}$ 種信號全部列出來數過，答案一樣。


**考古變化 5.**（改自 [115 A9](#ex-115-a9)・改字串）$\Sigma=\{a,b,x,y\}$，長度 1 到 5 的所有字串中，有幾個含有子字串 aba？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 bay 不會跟自己重疊，排容的交集全是 0；aba 頭尾都是 a，**會重疊**（例如 ababa），交集不是 0。
    - **長度 3（1）**：只有 aba。
    - **長度 4（8）**：aba 從第 1 位或第 2 位開始，各剩 1 位任意：$4+4$。兩個同時成立要「aba?」又「?aba」，第 2 位要同時是 b 和 a，不可能，交集 0。
    - **長度 5（47）**：從第 1、2、3 位開始，各剩 2 位任意 $4^2=16$，共 48。第 1、3 位同時成立就是 ababa，有 1 種，要扣掉；第 1、2 位、第 2、3 位同時成立都會打架，是 0：$48-1=47$。
    - **答案**：$1+8+47=$ **56**。

    我用程式把所有情況列出來數過，答案一樣。


### 單元 2 小考 {#u2-quiz}

**2-1.** $x_1+x_2+x_3+x_4=20$，$0\le x_i\le7$ 的整數解數？

??? quiz "看答案"
    **不管上限（1771）**：20 顆星、3 根隔板，$\binom{23}{3}=1771$。

    令 $A_i$ ＝「$x_i\ge8$」（超過上限 7）：

    - **某 1 個 $\ge8$（1820）**：先塞 8 個，剩 12 個分給 4 個變數，$\binom{15}{3}=455$；選哪 1 個有 4 種。
    - **某 2 個 $\ge8$（210）**：先塞 16 個，剩 4 個，$\binom73=35$；選哪 2 個有 $\binom42=6$ 種。
    - **某 3 個 $\ge8$（0）**：要 24 個，超過 20，不可能。

    答案 $1771-1820+210=$ **161**。

**2-2.** 1 到 1000 中不能被 2、3、5 任何一個整除的有幾個？

??? quiz "看答案"
    1 到 $N$ 中 $d$ 的倍數有 $\lfloor N/d\rfloor$ 個：

    | 倍數 | 2 | 3 | 5 | 6 | 10 | 15 | 30 |
    |---|---|---|---|---|---|---|---|
    | 個數 | 500 | 333 | 200 | 166 | 100 | 66 | 33 |

    （兩兩交集是最小公倍數 6、10、15 的倍數，三個的交集是 30 的倍數。）

    至少被一個整除：$500+333+200-166-100-66+33=734$。都不能整除：$1000-734=$ **266**。

**2-3.** 5 封信放進 5 個信封，全部放錯的方法數？

??? quiz "看答案"
    就是錯排 $D_5$。

    **用公式**：$D_5=5!\left(1-1+\frac12-\frac16+\frac1{24}-\frac1{120}\right)=120-120+60-20+5-1=$ **44**。

    **用遞迴**：$D_1=0$、$D_2=1$、$D_3=2\times{(1+0)}=2$、$D_4=3\times{(2+1)}=9$、$D_5=4\times{(9+2)}=44$。

**2-4.** 1 到 100 中能被 4 或 6 整除的有幾個？

??? quiz "看答案"
    4 的倍數 $\lfloor100/4\rfloor=25$、6 的倍數 $\lfloor100/6\rfloor=16$。同時是 4 和 6 的倍數 ＝ 最小公倍數 12 的倍數，$\lfloor100/12\rfloor=8$。

    $25+16-8=$ **33**。（不是 24 的倍數：12 本身就同時是 4 和 6 的倍數。）

## 單元 3：生成函數 {#u3}

!!! key "一句話重點"
    生成函數把「每個變數可以取哪些值」寫成一個多項式，**相乘之後某一項的係數就是答案**。沒有順序用一般生成函數（OGF），有順序（排列、字串）用指數生成函數（EGF）。

### 3.0 觀念課：多項式乘法會自動幫你數 {#u3-0}

#### 從買水果開始

蘋果最多拿 2 個，香蕉拿 0 或 1 個。**總共拿 2 個水果**有幾種拿法？

把每種水果「可以拿幾個」寫成一個多項式，$x$ 的次方代表拿幾個：

- 蘋果：$1+x+x^2$（拿 0、1、2 個）
- 香蕉：$1+x$（拿 0、1 個）

相乘：
$$\begin{aligned}&(1+x+x^2)(1+x)\\&=1+2x+2x^2+x^3\end{aligned}$$

$x^2$ 的係數是 2，**就是答案**：(蘋果 2、香蕉 0)、(蘋果 1、香蕉 1)。

把乘法排成格子就看得出來：每一格是「蘋果選一項 × 香蕉選一項」，同一種顏色的格子次方一樣，有幾格就是有幾種拿法。

<figure class="fig">
<svg viewBox="0 0 340 180" role="img" aria-label="(1+x+x²)(1+x) 乘開成 3 列 2 欄的格子：蘋果 1、x、x² 乘上香蕉 1、x。次方是 2 的格子有兩格（蘋果 x² 配香蕉 1、蘋果 x 配香蕉 x），所以 x² 的係數是 2。">
<text x="170" y="22" text-anchor="middle" class="tb">香蕉 1</text>
<text x="270" y="22" text-anchor="middle" class="tb">香蕉 x</text>
<text x="110" y="62.0" text-anchor="end" dominant-baseline="central" class="ta">蘋果 1</text>
<rect class="box" x="120" y="40" width="100" height="44"/>
<text x="170.0" y="62.0" text-anchor="middle" dominant-baseline="central">1</text>
<rect class="fb" x="220" y="40" width="100" height="44"/>
<text x="270.0" y="62.0" text-anchor="middle" dominant-baseline="central">x</text>
<text x="110" y="106.0" text-anchor="end" dominant-baseline="central" class="ta">蘋果 x</text>
<rect class="fb" x="120" y="84" width="100" height="44"/>
<text x="170.0" y="106.0" text-anchor="middle" dominant-baseline="central">x</text>
<rect class="fc" x="220" y="84" width="100" height="44"/>
<text x="270.0" y="106.0" text-anchor="middle" dominant-baseline="central">x²</text>
<text x="110" y="150.0" text-anchor="end" dominant-baseline="central" class="ta">蘋果 x²</text>
<rect class="fc" x="120" y="128" width="100" height="44"/>
<text x="170.0" y="150.0" text-anchor="middle" dominant-baseline="central">x²</text>
<rect class="ft" x="220" y="128" width="100" height="44"/>
<text x="270.0" y="150.0" text-anchor="middle" dominant-baseline="central">x³</text>
</svg>
<figcaption>x² 有兩格（蘋果 2 香蕉 0、蘋果 1 香蕉 1），所以 x² 的係數是 2</figcaption>
</figure>

為什麼會這樣？乘開時，每一項都是「蘋果選一項 × 香蕉選一項」，例如 $x^1\cdot x^1=x^2$。**次方相加剛好是總個數**，而次方一樣的項合併時，係數就是「有幾種選法得到這個總數」。多項式乘法把所有組合都列出來、而且自動分類好了。

#### 沒有上限、有限制時怎麼寫

| 限制 | 寫法 | 化簡 |
|---|---|---|
| 不限 | $1+x+x^2+\cdots$ | $\dfrac{1}{1-x}$ |
| 偶數個 | $1+x^2+x^4+\cdots$ | $\dfrac{1}{1-x^2}$ |
| 至少 1 個 | $x+x^2+x^3+\cdots$ | $\dfrac{x}{1-x}$ |
| 0 到 $m$ 個 | $1+x+\cdots+x^m$ | $\dfrac{1-x^{m+1}}{1-x}$ |

**$\frac{1}{1-x}$ 是怎麼來的**：它就是無限長的 $1+x+x^2+\cdots$ 換一個寫法。檢查方法很簡單：乘上 $1-x$ 看看。

先看有限長的版本。乘開之後上下對齊，中間的項一正一負全部抵消：

$$\begin{aligned}&(1-x)(1+x+x^2+x^3)\\&=(1+x+x^2+x^3)\\&\quad-(x+x^2+x^3+x^4)\\&=1-x^4\end{aligned}$$

同樣的道理：

$$(1-x)(1+x+\cdots+x^m)=1-x^{m+1}$$

兩邊除以 $1-x$：

$$1+x+x^2+\cdots+x^m=\frac{1-x^{m+1}}{1-x}$$
這就是表格最後一列「0 到 $m$ 個」的化簡。

項數變成無限多的時候，沒有「最後一項」可以剩下來，只剩開頭的 1：
$$(1-x)(1+x+x^2+\cdots)=1$$
「乘上 $1-x$ 會變成 1」的東西就叫做 $\frac{1}{1-x}$，所以 $\frac1{1-x}=1+x+x^2+\cdots$。

- **另一個看法（長除法）**：$1\div{(1-x)}$，商的第一項是 1、餘 $x$；再除，商 $x$、餘 $x^2$；再除，商 $x^2$、餘 $x^3$……商就是 $1+x+x^2+\cdots$，永遠除不完。
- **不用擔心收斂**：生成函數裡的 $x$ 只是用來「標記第幾項」的記號，我們只看係數，從來不把 $x$ 代成數字，所以不需要 $|x|\lt 1$ 這種條件。（真的代 $x=\frac12$ 也對得上：$1+\frac12+\frac14+\cdots=2=\frac{1}{1-\frac12}$。）

**表格的其他列都從它變出來**：

- 把 $x$ 換成 $x^2$：$\frac1{1-x^2}=1+x^2+x^4+\cdots$，只剩偶數次方 → 「偶數個」。
- 整個乘上 $x$：$\frac{x}{1-x}=x+x^2+x^3+\cdots$，每一項往後移一格，少了 $x^0$ → 「至少 1 個」。
- 把 $x$ 換成 $ax$：$\frac1{1-ax}=1+ax+a^2x^2+\cdots$，$x^n$ 的係數是 $a^n$（[3.3](#u3-3) 的部分分式一直用到它）。

**兩種東西都不限**：$\frac1{(1-x)^2}={(1+x+x^2+\cdots)}{(1+x+x^2+\cdots)}$。要湊出 $x^n$，第一個因子挑 $x^i$、第二個因子就要挑 $x^{n-i}$，$i=0,1,\dots,n$ 共 $n+1$ 種挑法，所以

$$\frac1{(1-x)^2}=1+2x+3x^2+4x^3+\cdots$$

$x^n$ 的係數是 $n+1$，跟星星與隔板一樣（$n$ 顆星、1 根隔板，$\binom{n+1}{1}=n+1$）。$k$ 種東西的一般公式在 [3.1](#u3-1)。

#### 指數生成函數：為什麼要除以 $n!$

**有順序**的時候（字串），同樣的字母組成可以排出好幾種字串。例如用 2 個 a、1 個 b 組成的字串：aab、aba、baa，共 3 種 $=\frac{3!}{2!\,1!}$。

EGF 把「某字母用 $k$ 次」寫成 $\frac{x^k}{k!}$，相乘後再看 $\frac{x^n}{n!}$ 的係數：
$$\frac{x^2}{2!}\cdot\frac{x^1}{1!}=\frac{x^3}{2}=3\cdot\frac{x^3}{3!}$$

係數剛好是 3。**分母的 $k!$ 自動幫你除掉相同字母互換的重複**，所以 EGF 專門處理字串、排列。

**一般的情況**：字母 1 用 $k_1$ 次、字母 2 用 $k_2$ 次……，總長 $n=k_1+k_2+\cdots$。把它們的項相乘，分子分母同乘 $n!$：
$$\frac{x^{k_1}}{k_1!}\cdot\frac{x^{k_2}}{k_2!}\cdots=\frac{n!}{k_1!\,k_2!\cdots}\cdot\frac{x^n}{n!}$$
$\frac{n!}{k_1!\,k_2!\cdots}$ 正好是「這些字母排成一列」的排法數（[1.4](#u1-4) 的多項式係數）。各種「各用幾次」的組合全部加起來，$\frac{x^n}{n!}$ 的係數就是長度 $n$ 的字串總數。

**為什麼 OGF 不行**：OGF 裡 $x^2\cdot x^1=x^3$，係數只有 1，只數到「2 個 a、1 個 b」這**一種組成**，數不到 aab、aba、baa 三種**排法**。

#### cosh 和 sinh 從哪裡來

$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$ 代表「這個字母出現任意次」。

$e^{-x}=1-x+\frac{x^2}{2!}-\frac{x^3}{3!}+\cdots$，奇數次方變成負號。

- 相加除以 2：奇數項一正一負抵消，只剩偶數項，$\frac{e^x+e^{-x}}{2}=1+\frac{x^2}{2!}+\frac{x^4}{4!}+\cdots$ → $\cosh x$ ＝「出現**偶數**次」
- 相減除以 2：偶數項抵消，只剩奇數項，$\frac{e^x-e^{-x}}{2}=x+\frac{x^3}{3!}+\frac{x^5}{5!}+\cdots$ → $\sinh x$ ＝「出現**奇數**次」

最後展開成 $e^{ax}$ 的和。**$e^{ax}$ 的係數為什麼是 $a^n$**：把 $e^x$ 展開式裡的 $x$ 換成 $ax$，

$$\begin{aligned}e^{ax}&=1+ax+\frac{(ax)^2}{2!}+\frac{(ax)^3}{3!}+\cdots\\&=\sum_n a^n\,\frac{x^n}{n!}\end{aligned}$$

所以 $\frac{x^n}{n!}$ 的係數就是 $a^n$。用計數的話說：$e^{3x}=e^x\cdot e^x\cdot e^x$ 是「3 個字母都不限次數」，長度 $n$ 的字串本來就有 $3^n$ 個。

**常數只影響 $n=0$**：常數 $c=c\cdot\frac{x^0}{0!}$，只貢獻到 $n=0$ 那一項。算 $n\ge1$ 的答案時，展開後的常數可以直接不管。

**驗證一個小例子**：長度 3 的二進位字串，1 出現偶數次：

1 用 $\cosh x$、0 用 $e^x$：$\cosh x\cdot e^x=\frac{e^x+e^{-x}}{2}\cdot e^x=\frac{e^{2x}+e^0}{2}=\frac{e^{2x}+1}{2}$。$e^{2x}$ 給 $2^n$，常數 1 只影響 $n=0$，所以長度 $n\ge1$ 時個數是 $\frac{2^n}{2}=2^{n-1}$，$n=3$ 是 4。列出來：000、011、101、110 ✓。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[一般生成函數](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter04/01.html)：展開式表和廣義二項式係數。
    - **中文文章**：數學傳播〈[一般生成函數之應用](https://web.math.sinica.edu.tw/media/pdf/d323/32302.pdf)〉講計數、整數分割、解遞迴；〈[生成函數與投信問題的解](https://www.math.sinica.edu.tw/media/pdf/d282/28205.pdf)〉有一個「從 ENGINE 取 4 個字母排列」的指數生成函數例題，跟 115 A1（ENGINEERING）一樣是有重複字母的排列。
    - **影片**：[清大趙啟超・離散數學](https://www.junyiacademy.org/topics/c-nthu-ocw-cid-288) 第 14R–17R 講 Generating Functions。
    - **英文教科書**：MIT《Mathematics for Computer Science》第 15 章：[15.1 Infinite Series](https://eng.libretexts.org/Bookshelves/Computer_Science/Programming_and_Computation_Fundamentals/Mathematics_for_Computer_Science_%28Lehman_Leighton_and_Meyer%29/03%3A_Counting/15%3A_Generating_Functions/15.01%3A_Infinite_Series) 用 $\frac1{1-x}$ 開場，[15.5 Formal Power Series](https://eng.libretexts.org/Bookshelves/Computer_Science/Programming_and_Computation_Fundamentals/Mathematics_for_Computer_Science_%28Lehman_Leighton_and_Meyer%29/03%3A_Counting/15%3A_Generating_Functions/15.05%3A_Formal_Power_Series) 說明為什麼生成函數不用管收斂。

!!! key "生成函數題的四個步驟"
    1. **OGF 還是 EGF**：答案只差在順序算不算不同？算不同（字串、排列、信號）用 EGF，不算（買東西、相同的球、整數解）用 OGF。
    2. **每個變數寫一個因子**：上面的表（OGF）或 [3.2](#u3-2) 的表（EGF）。
    3. **化簡成會展開的形狀**：$\frac1{1-ax}$、$\frac1{(1-x)^k}$、${(1+x)^n}$。
    4. **取係數**：乘 $x^k$ 就是往後移 $k$ 格；分母有好幾個因式就用部分分式（[3.3](#u3-3)）。

#### 換你試試

**T-1.** 兩種糖，每種最多拿 2 顆，總共拿 2 顆有幾種？寫出生成函數，看 $x^2$ 的係數。

??? quiz "看答案"
    ${(1+x+x^2)^2}=1+2x+3x^2+2x^3+x^4$，係數 3：(0,2)、(1,1)、(2,0)。

**T-2.** 長度 2、由 0、1、2 組成的字串，0 出現偶數次的有幾個？用 EGF 算，再列出來。

??? quiz "看答案"
    0 用 $\cosh x$（偶數次），1、2 各用 $e^x$（任意次）：

    $$\begin{aligned}&\cosh x\cdot e^x\cdot e^x\\&=\frac{e^x+e^{-x}}{2}\cdot e^{2x}\\&=\frac{e^{3x}+e^{x}}{2}\end{aligned}$$

    $e^{ax}$ 的 $\frac{x^n}{n!}$ 係數是 $a^n$，所以長度 $n$ 有 $\frac{3^n+1}{2}$ 個；$n=2$：$\frac{9+1}{2}=$ **5**。列出：00、11、12、21、22 ✓（0 出現 0 次或 2 次）。

**T-3.** 「至少拿 1 個、最多拿 3 個」的生成函數因子怎麼寫？

??? quiz "看答案"
    $x+x^2+x^3$。

### 3.1 一般生成函數 OGF {#u3-1}

數列 $a_0,a_1,\dots$ 的 OGF 是 $A(x)=\sum a_nx^n$。

**必背展開**：

| 函數 | 展開 | 係數 $[x^n]$ |
|---|---|---|
| $\frac1{1-x}$ | $1+x+x^2+\cdots$ | 1 |
| $\frac1{1-ax}$ | $1+ax+a^2x^2+\cdots$ | $a^n$ |
| $\frac1{1+x}$ | $1-x+x^2-x^3+\cdots$ | ${(-1)^n}$ |
| $\frac1{1-x^2}$ | $1+x^2+x^4+\cdots$ | $n$ 偶數為 1、奇數為 0 |
| $\frac{1-x^{m+1}}{1-x}$ | $1+x+\cdots+x^m$ | $n\le m$ 時為 1，之後為 0 |
| $\frac1{(1-x)^2}$ | $1+2x+3x^2+4x^3+\cdots$ | $n+1$ |
| $\frac1{(1-x)^k}$ | $1+kx+\binom{k+1}{2}x^2+\binom{k+2}{3}x^3+\cdots$ | $\binom{n+k-1}{n}$ |
| $\frac{x}{(1-x)^2}$ | $x+2x^2+3x^3+\cdots$ | $n$ |
| ${(1+x)^m}$ | $1+mx+\binom m2x^2+\cdots+x^m$ | $\binom mn$（$n\gt m$ 時為 0） |

**這張表怎麼來的**：

- $\frac1{1-x}=1+x+x^2+\cdots$：[3.0](#u3-0) 用乘開驗證過：${(1-x)}{(1+x+x^2+\cdots)}=1$。把 $x$ 換成 $ax$ 得到 $\frac1{1-ax}$；換成 $-x$ 得到 $\frac1{1+x}$（正負交替）；換成 $x^2$ 得到 $\frac1{1-x^2}$（只剩偶數次方）。
- $\frac{1-x^{m+1}}{1-x}$：[3.0](#u3-0) 的有限長版本，${(1-x)}{(1+x+\cdots+x^m)}=1-x^{m+1}$。
- $\frac1{(1-x)^2}$ 和 $\frac1{(1-x)^k}$：下面「必背」那一小節專門講。
- $\frac{x}{(1-x)^2}$：$\frac1{(1-x)^2}=1+2x+3x^2+\cdots$，整個乘上 $x$，每一項往後移一格，$x^n$ 的係數變成 $n$。
- ${(1+x)^m}$：二項式定理。$m$ 個 ${(1+x)}$ 相乘，從其中 $n$ 個挑 $x$、其他挑 1，有 $\binom mn$ 種挑法。

**建模流程**：每個變數寫一個因子，例如「偶數個」寫 $1+x^2+x^4+\cdots=\frac1{1-x^2}$，「0 到 3 個」寫 $1+x+x^2+x^3$，然後全部相乘取係數。

#### 必背：$\frac1{(1-x)^k}$ 的展開

$$\begin{aligned}\frac1{(1-x)^k}&=\sum_{n\ge0}\binom{n+k-1}{n}x^n\\&=1+kx+\binom{k+1}{2}x^2\\&\quad+\binom{k+2}{3}x^3+\cdots\end{aligned}$$

**為什麼（星星與隔板）**：$\frac1{(1-x)^k}$ 是 $k$ 個 ${(1+x+x^2+\cdots)}$ 相乘。第 $i$ 個因子挑 $x^{e_i}$，要湊出 $x^n$，就是要

$$e_1+e_2+\cdots+e_k=n,\qquad e_i\ge0$$

這個方程式的非負整數解有幾組，也就是 [1.2](#u1-2) 的「相同的球放進不同的箱子、可以空」：$n$ 顆星、$k-1$ 根隔板排成一列，選隔板的位置，

$$\binom{n+k-1}{k-1}=\binom{n+k-1}{n}$$

兩種寫法一樣：從 $n+k-1$ 個位置裡選 $k-1$ 個放隔板，等於選 $n$ 個放星星。

**用表格看：每一列是上一列的前綴和**。多乘一個 $\frac1{1-x}$，就是把係數從第 0 項一路加到這一項（理由在下面 112 Q5 的例子），所以：

| | $x^0$ | $x^1$ | $x^2$ | $x^3$ | $x^4$ | $x^5$ |
|---|---|---|---|---|---|---|
| $\frac1{1-x}$ | 1 | 1 | 1 | 1 | 1 | 1 |
| $\frac1{(1-x)^2}$ | 1 | 2 | 3 | 4 | 5 | 6 |
| $\frac1{(1-x)^3}$ | 1 | 3 | 6 | 10 | 15 | 21 |
| $\frac1{(1-x)^4}$ | 1 | 4 | 10 | 20 | 35 | 56 |

例如 $\frac1{(1-x)^4}$ 的 $x^5$：公式給 $\binom{5+3}{3}=\binom83=56$；用表格算，是上一列從 $x^0$ 加到 $x^5$：${1+3+6+10+15+21=56}$，兩種算法一樣。這些數就是巴斯卡三角形的斜線。

**常見的變形**：

- $\frac1{(1-ax)^k}$：把 $x$ 換成 $ax$，係數是 $\binom{n+k-1}{n}a^n$。例：$\frac1{(1-2x)^3}$ 的 $x^2$ 係數是 $\binom42\times2^2=24$。
- $\frac1{(1+x)^k}$：$a=-1$，係數是 $\binom{n+k-1}{n}{(-1)^n}$，正負交替。
- $\frac{x^m}{(1-x)^k}$：先往後移 $m$ 格（[3.3](#u3-3)），$x^n$ 的係數是 $\binom{n-m+k-1}{k-1}$（$n\ge m$；$n\lt m$ 時是 0）。

**怎麼記**：「$k$ 種東西、可以重複、選 $n$ 個」有 $\binom{n+k-1}{n}$ 種。$k$ 是分母的次方（幾種東西），$n$ 是要的次方（選幾個）。

（有些課本用**廣義二項式定理**：${(1-x)^{-k}}=\sum_n\binom{-k}{n}{(-x)^n}$，而 $\binom{-k}{n}{(-1)^n}=\frac{k{(k+1)}\cdots{(k+n-1)}}{n!}=\binom{n+k-1}{n}$，結果一樣。考試寫星星與隔板的理由就夠了。）

#### 三個常用的和

取係數時常常要把一串數加起來。這三個要會推，不要只背：

**1. 連續整數：$1+2+\cdots+m=\frac{m{(m+1)}}{2}$**。正著寫一次、倒著寫一次，上下對齊相加，每一對都是 $m+1$：

$$\begin{aligned}S&=1+2+\cdots+m\\S&=m+(m-1)+\cdots+1\\2S&=\underbrace{(m+1)+\cdots+(m+1)}_{m\text{ 個}}\\&=m(m+1)\end{aligned}$$

**2. 奇數：${1+3+5+\cdots+{(2m-1)}=m^2}$**。把方格排成正方形，一層一層往外包 L 形：

<figure class="fig">
<svg viewBox="0 0 360 184" role="img" aria-label="4 × 4 的方格依 L 形分成四層：左上角 1 格；外面一圈 L 形 3 格，合起來 2 × 2；再一圈 5 格，合起來 3 × 3；最外面 7 格，合起來 4 × 4。所以 1＋3＋5＋7＝4²＝16。">
<rect class="fa" x="12" y="12" width="40" height="40"/>
<rect class="fb" x="52" y="12" width="40" height="40"/>
<rect class="fc" x="92" y="12" width="40" height="40"/>
<rect class="fk" x="132" y="12" width="40" height="40"/>
<rect class="fb" x="12" y="52" width="40" height="40"/>
<rect class="fb" x="52" y="52" width="40" height="40"/>
<rect class="fc" x="92" y="52" width="40" height="40"/>
<rect class="fk" x="132" y="52" width="40" height="40"/>
<rect class="fc" x="12" y="92" width="40" height="40"/>
<rect class="fc" x="52" y="92" width="40" height="40"/>
<rect class="fc" x="92" y="92" width="40" height="40"/>
<rect class="fk" x="132" y="92" width="40" height="40"/>
<rect class="fk" x="12" y="132" width="40" height="40"/>
<rect class="fk" x="52" y="132" width="40" height="40"/>
<rect class="fk" x="92" y="132" width="40" height="40"/>
<rect class="fk" x="132" y="132" width="40" height="40"/>
<text x="32" y="32" text-anchor="middle" dominant-baseline="central" class="ta">1</text>
<text x="72" y="72" text-anchor="middle" dominant-baseline="central" class="tb">3</text>
<text x="112" y="112" text-anchor="middle" dominant-baseline="central" class="tc">5</text>
<text x="152" y="152" text-anchor="middle" dominant-baseline="central" class="tk">7</text>
<text x="196" y="32" text-anchor="start" dominant-baseline="central" class="ta">1 ＝ 1²</text>
<text x="196" y="72" text-anchor="start" dominant-baseline="central" class="tb">1＋3 ＝ 2²</text>
<text x="196" y="112" text-anchor="start" dominant-baseline="central" class="tc">1＋3＋5 ＝ 3²</text>
<text x="196" y="152" text-anchor="start" dominant-baseline="central" class="tk">1＋3＋5＋7 ＝ 4²</text>
</svg>
<figcaption>每多包一層 L 形，正方形的邊長就多 1；第 k 層有 k＋k−1＝2k−1 格（對角線上的數字）</figcaption>
</figure>

邊長 1 的正方形只有 1 格；要變成邊長 2，外面包一層 L 形，L 形有 $2+2-1=3$ 格（右邊一行 2 格、下面一列 2 格，轉角那格算了兩次）；要變成邊長 3，再包 $3+3-1=5$ 格……第 $k$ 層有 $2k-1$ 格。包了 $m$ 層就是 $m\times m$ 的正方形，所以前 $m$ 個奇數加起來是 $m^2$。

也可以用第 1 個和算：$\sum_{k=1}^{m}{(2k-1)}=2\cdot\frac{m{(m+1)}}{2}-m=m^2$。

**3. 等比：$1+r+r^2+\cdots+r^m=\frac{r^{m+1}-1}{r-1}$**（$r\ne1$）。跟 [3.0](#u3-0) 推 $\frac1{1-x}$ 一樣：乘上 $r-1$，中間全部抵消，只剩 $r^{m+1}-1$。

#### 考古題

<div id="ex-114-q7"></div>

!!! example "114 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] In how many ways, can Alice buy $n$ boxes of meat from a supermarket that sells pork, chicken, and beef (each kind of meat is of the same brand and size) if the selection must an even number of beef boxes (beef can buy one and get one free)?

    </div>

    **這題在問什麼**　Alice 在超市買 $n$ 盒肉，超市賣豬肉（pork）、雞肉（chicken）、牛肉（beef）三種。問有幾種買法，答案用 $n$ 表示。

    - **each kind of meat is of the same brand and size**：同一種肉每盒都一樣（同品牌、同大小），分不出來，所以一種買法只看「豬、雞、牛各買幾盒」。
    - **the selection must an even number of beef boxes**：原文少了 have，意思是牛肉要買**偶數盒**（0 盒也算）。括號說牛肉買一送一，所以牛肉總是成對拿。
    - 豬肉、雞肉沒有限制，也可以買 0 盒。

    **怎麼解**

    1. 判斷：同一種肉分不出來、不計順序 → 一般生成函數 OGF。
    2. 每種肉寫一個因子：豬、雞任意盒是 $\frac1{1-x}$；牛只能偶數盒，是 $1+x^2+x^4+\cdots=\frac1{1-x^2}$。
    3. 取 $x^n$ 的係數：依牛肉買幾盒分類，再用上面「三個常用的和」的公式 1、2 加總。

    **詳解**　三個因子乘起來：
    $$A(x)=\frac1{1-x}\cdot\frac1{1-x}\cdot\frac1{1-x^2}$$

    要求 $[x^n]$。直接數比較快：牛肉買 $2k$ 盒，剩下 $n-2k$ 盒分給豬和雞，豬可以是 $0,1,\dots,n-2k$ 盒（雞就是剩下的），有 $n-2k+1$ 種。把 $k=0,1,2,\dots$ 全部加起來。

    - **$n$ 偶數**（例如 $n=4$：$5+3+1$）：每一項 $n-2k+1$ 都是奇數，從 $n+1$ 一路減 2 到 1，也就是 $1+3+\cdots+{(n+1)}$。最後一個奇數 $n+1=2m-1$，所以一共 $m=\frac n2+1$ 個奇數，由上面的公式 2，和是 $\left(\frac n2+1\right)^2$。
    - **$n$ 奇數**（例如 $n=5$：$6+4+2$）：每一項都是偶數，從 $n+1$ 一路減 2 到 2。每一項提出一個 2，括號裡就是 $1+2+\cdots+m$，$m=\frac{n+1}{2}$。由公式 1 是 $\frac{m{(m+1)}}2$，乘回 2 得 $m{(m+1)}=\frac{n+1}{2}\cdot\frac{n+3}{2}=\frac{ {(n+1)}{(n+3)}}{4}$。

    **兩種情況合起來**：$n$ 偶數時 $\left(\frac n2+1\right)^2=\frac{(n+2)^2}{4}$；$n$ 奇數時 $\frac{ {(n+1)}{(n+3)}}{4}=\frac{ {(n+2)^2}-1}{4}$。所以也可以合寫成 $\left\lfloor\frac{(n+2)^2}{4}\right\rfloor$。

<div class="vq" data-qid="v-114-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q7.** 同樣用生成函數數「買 $n$ 個」的方法，條件換成「至少一個」和「最多兩個」。

<div class="en-q" markdown="1">

In how many ways can Bob buy $n$ bottles of drinks from a store that sells tea, coffee, and juice (bottles of the same kind are identical) if he must buy at least one bottle of coffee and at most two bottles of juice? Express the answer in terms of $n$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每種飲料寫一個因式：茶沒有限制 ${\frac1{1-x}}$；咖啡至少 1 瓶 ${x+x^2+\cdots=\frac{x}{1-x}}$；果汁最多 2 瓶 ${1+x+x^2}$。答案是乘積裡 $x^n$ 的係數。

    **詳解**

    $$\frac{1}{1-x}\cdot\frac{x}{1-x}\cdot(1+x+x^2)=\frac{x+x^2+x^3}{(1-x)^2}$$

    ${\frac1{(1-x)^2}=\sum_{m\ge0}(m+1)x^m}$，$x^n$ 的係數是三項加起來：

    - $x$ 那一項：要 $x^{n-1}$ 的係數，是 $n$。
    - $x^2$ 那一項：要 $x^{n-2}$ 的係數，是 ${n-1}$（${n\ge2}$ 才有）。
    - $x^3$ 那一項：要 $x^{n-3}$ 的係數，是 ${n-2}$（${n\ge3}$ 才有；${n=2}$ 時剛好也是 0）。

    ${n\ge2}$ 時合計 ${n+(n-1)+(n-2)=3n-3}$。${n=1}$ 只有「買 1 瓶咖啡」1 種。

    **答案**：${n\ge2}$ 時 ${3n-3}$ 種；${n=1}$ 時 1 種。

</div>

<div id="ex-112-q5"></div>

!!! example "112 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. [10%] Find a formula for the convolution of the following sequences, $a_n={(-1)^n}$, $b_n={(-1)^n}$, $c_n=1^n$, for all $n\in\mathbf N$.

    </div>

    **這題在問什麼**　三個數列：$a_n={(-1)^n}$ 是 $1,-1,1,-1,\dots$，$b_n$ 跟它一樣，$c_n=1^n$ 每一項都是 1。題目要它們的 **convolution（卷積）**：$a*b*c$ 的第 $n$ 項用 $n$ 怎麼表示（for all $n\in\mathbf N$：每個 $n\ge0$ 都要對）。

    **卷積是什麼**：兩個數列的卷積是 $(a*b)_n=\sum_{k=0}^{n}a_kb_{n-k}=a_0b_n+a_1b_{n-1}+\cdots+a_nb_0$，也就是「下標加起來是 $n$ 的乘積，全部加起來」。三個數列就是把下標加起來是 $n$ 的 $a_ib_jc_k$ 全部加起來。

    **怎麼解**

    1. 卷積對應生成函數相乘：$a*b*c$ 的生成函數是 $A(x)B(x)C(x)$。
    2. 寫出三個生成函數：$A(x)=B(x)=\frac1{1+x}$，$C(x)=\frac1{1-x}$。
    3. 先展開 $\frac1{(1+x)^2}$，再乘 $\frac1{1-x}$（就是取前綴和），最後分 $n$ 奇偶整理。

    **詳解**　**為什麼對應生成函數相乘**：$A(x)B(x)$ 乘開時，$x^n$ 這一項是由 $a_kx^k\cdot b_{n-k}x^{n-k}$ 湊出來的（$k=0$ 到 $n$），係數加起來剛好就是卷積的式子。所以 $a*b*c$ 的生成函數是 $A(x)B(x)C(x)$：

    $$\frac1{1+x}\cdot\frac1{1+x}\cdot\frac1{1-x}$$

    先算 $\frac1{(1+x)^2}$：把 $\frac1{(1-x)^2}=\sum{(n+1)}x^n$ 的 $x$ 換成 $-x$，得 $\sum{(n+1)}{(-1)^n}x^n$。

    再乘 $\frac1{1-x}=1+x+x^2+\cdots$。**乘 $\frac1{1-x}$ 就是取前綴和**：${(c_0+c_1x+c_2x^2+\cdots)}$ 乘 ${(1+x+x^2+\cdots)}$ 的 $x^n$，是 $c_k$ 配上 $x^{n-k}$（係數都是 1），$k=0$ 到 $n$ 全部加起來，也就是 $c_0+c_1+\cdots+c_n$：
    $$\begin{aligned}d_n&=\sum_{k=0}^{n}(k+1)(-1)^k\\&=1-2+3-4+\cdots\end{aligned}$$

    兩兩一組，每組 ${(2j+1)}-{(2j+2)}=-1$：

    - $n$ 奇數：剛好 $\frac{n+1}{2}$ 組，$d_n=-\frac{n+1}{2}$
    - $n$ 偶數：$\frac n2$ 組再加最後一項 $n+1$，$d_n=-\frac n2+{(n+1)}=\frac n2+1$

    兩種情況可以合寫成 $d_n={(-1)^n}\left(\left\lfloor\frac n2\right\rfloor+1\right)$，前幾項是 $1,-1,2,-2,3,-3,\dots$。

<div class="vq" data-qid="v-112-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q5.** 同樣是三個數列的卷積，換成 1、1、$2^n$。

<div class="en-q" markdown="1">

Find a formula for the convolution of the following sequences, ${a_n=1}$, ${b_n=1}$, ${c_n=2^n}$, for all ${n\in\mathbf N}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　卷積的生成函數 ＝ 三個生成函數相乘：${\frac1{1-x}\cdot\frac1{1-x}\cdot\frac1{1-2x}}$。再用部分分式拆開，取 $x^n$ 的係數。

    **詳解**

    $$\frac{1}{(1-x)^2(1-2x)}=\frac{A}{1-x}+\frac{B}{(1-x)^2}+\frac{C}{1-2x}$$

    兩邊乘 ${(1-x)^2(1-2x)}$：

    $$1=A(1-x)(1-2x)+B(1-2x)+C(1-x)^2$$

    - 代 ${x=1}$：${1=-B}$，${B=-1}$。
    - 代 ${x=\frac12}$：${1=\frac14C}$，${C=4}$。
    - 代 ${x=0}$：${1=A+B+C}$，${A=-2}$。

    $x^n$ 的係數：

    $$-2+(-1)(n+1)+4\cdot2^n=2^{n+2}-n-3$$

    ${n=1}$ 檢查：三個下標加起來是 1 的只有 3 種，${1+1+2=4}$；公式給 ${8-1-3=4}$。

    **答案**：${2^{n+2}-n-3}$。

</div>

#### 下限是負數：先平移

變數有下限 $c\ge a$ 時，它的因子是 $x^a+x^{a+1}+\cdots$。$a$ 是負數時照寫也可以（會出現 $x^{-3}$ 這種負次方），但取係數比較容易出錯。通常先**平移**：令 $y={c-a}$，$y$ 就從 0 開始；方程式右邊跟著加減，再寫 $1+x+x^2+\cdots$。

**例子**：$c_1+c_2=5$，$c_1\ge-1$、$c_2\ge1$。令 $y_1={c_1+1}$、$y_2={c_2-1}$，兩個都 $\ge0$，方程式變成 ${y_1+y_2}=5$（右邊 ${5+1-1}$）。生成函數 $\frac1{(1-x)^2}$，$x^5$ 的係數是 6：$y_1=0,\dots,5$，也就是 $c_1=-1,\dots,4$。

**有上限**的變數，因子只寫到上限為止，例如 $0\le y\le2$ 寫 $1+x+x^2$。

<div id="ex-102-q5"></div>

!!! example "102 Q5（12%）"
    <div class="en-q" markdown="1">

    5\. [12%] Consider the equation ${c_1+c_2+c_3+c_4}=23$ where $-3\le c_1$, $-2\le c_2$, $-2\le c_3\le0$, and $2\le c_4$. (a) [4%] Find the generating function for the number of integer solutions to the equation. (b) [3%] The number of integer solutions to the above equation equals to the coefficient of $x^n$ of the above generating function. What is $n$? (c) [5%] Please find the coefficient of $x^{100}$ in the above generating function.

    </div>

    **這題在問什麼**　$c_1+c_2+c_3+c_4=23$ 的整數解，每個變數有下限：$c_1\ge-3$、$c_2\ge-2$、$c_4\ge2$；$c_3$ 夾在 $-2$ 和 0 之間（只能是 $-2,-1,0$）。

    - (a) 寫出「整數解個數」的生成函數。
    - (b) 解的個數是這個生成函數 $x^n$ 的係數，$n$ 是多少？
    - (c) 求同一個生成函數 $x^{100}$ 的係數。

    (b)(c) 的答案取決於 (a) 怎麼寫：平移以後寫，$n$ 是平移後的總和；不平移、直接寫負次方，$n$ 就是 23。兩種都可以，但前後要一致。

    **怎麼解**

    1. 平移，讓每個變數從 0 開始：$y_1={c_1+3}$、$y_2={c_2+2}$、$y_3={c_3+2}$、$y_4={c_4-2}$。
    2. 新方程式的右邊：${23+3+2+2-2}=28$；$y_3$ 只能是 0、1、2。
    3. 每個變數一個因子，相乘；$x^{100}$ 的係數用 $\frac1{(1-x)^3}$ 的展開。

    **詳解**　**(a)** 平移後 ${y_1+y_2+y_3+y_4}=28$，$y_1,y_2,y_4\ge0$、$0\le y_3\le2$。$y_1,y_2,y_4$ 各貢獻 $\frac1{1-x}$，$y_3$ 貢獻 $1+x+x^2$：

    $$f(x)=\frac{1+x+x^2}{(1-x)^3}$$

    **(b)** $n=28$：解的個數是 $f(x)$ 的 $x^{28}$ 係數。

    **(c)** $\frac1{(1-x)^3}$ 的 $x^k$ 係數是 $\binom{k+2}{2}$（[3.1](#u3-1) 必背表）。分子 $1+x+x^2$ 的三項，把 $\frac1{(1-x)^3}$ 分別往後移 0、1、2 格：

    $$\begin{aligned}[x^{100}]f&=\binom{102}{2}+\binom{101}{2}+\binom{100}{2}\\&=5151+5050+4950\\&=15151\end{aligned}$$

    用同樣的方法，(b) 的解數是 ${\binom{30}2+\binom{29}2+\binom{28}2}=1219$（${435+406+378}$）。

    **不平移的寫法**：$c_1$ 的因子是 $x^{-3}+x^{-2}+\cdots=\frac{x^{-3}}{1-x}$，四個因子相乘得 $\frac{x^{-5}{(1+x+x^2)}}{(1-x)^3}$，次方往前移了 ${3+2+2-2}=5$ 格。這時 (b) 的答案是 $n=23$；(c) 要的 $x^{100}$ 係數，等於 $f(x)$ 的 $x^{105}$ 係數：$\binom{107}2+\binom{106}2+\binom{105}2=16696$。

    **答案**（平移的寫法）：(a) $\dfrac{1+x+x^2}{(1-x)^3}$；(b) $n=28$；(c) 15151。

<div class="vq" data-qid="v-102-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q5.** 同樣是有下限、有上限的整數解：先寫生成函數，再看要取哪一項的係數。

<div class="en-q" markdown="1">

Consider the equation ${c_1+c_2+c_3=20}$ where ${-2\le c_1}$, ${1\le c_2\le4}$, and ${3\le c_3}$.

(a) Find the generating function for the number of integer solutions, written so that every factor starts from $x^0$.

(b) The number of integer solutions equals the coefficient of $x^n$ of the above generating function. What is $n$?

(c) Find this coefficient.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　平移：${c_1'=c_1+2}$、${c_2'=c_2-1}$、${c_3'=c_3-3}$，都從 0 開始；右邊變成 ${20+2-1-3=18}$。

    **詳解**　(a) ${c_1'\ge0}$ 的因式是 ${\frac1{1-x}}$；${c_2'}$ 是 0 到 3，因式是 ${1+x+x^2+x^3}$；${c_3'\ge0}$ 的因式是 ${\frac1{1-x}}$：

    $$\frac{1+x+x^2+x^3}{(1-x)^2}$$

    (b) ${c_1'+c_2'+c_3'=18}$，所以 ${n=18}$。

    (c) ${\frac1{(1-x)^2}}$ 的 $x^m$ 係數是 ${m+1}$，分子的四項各往後挪 0、1、2、3：

    $$19+18+17+16=70$$

    **答案**：(a) ${\dfrac{1+x+x^2+x^3}{(1-x)^2}}$；(b) ${n=18}$；(c) 70。

</div>

### 3.2 指數生成函數 EGF：處理「有順序」和奇偶限制 {#u3-2}

字串、排列這類**有順序**的問題，要用 EGF：$\sum a_n\frac{x^n}{n!}$。

| 某個字母出現 | EGF 因子 |
|---|---|
| 任意次 | $e^x$ |
| 偶數次 | $\cosh x=\frac{e^x+e^{-x}}2$ |
| 奇數次 | $\sinh x=\frac{e^x-e^{-x}}2$ |
| 至少一次 | $e^x-1$ |

**這張表怎麼來的**：$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$ 裡，$\frac{x^k}{k!}$ 代表「這個字母用 $k$ 次」。偶數次就只留偶數項（$\cosh x$）、奇數次只留奇數項（$\sinh x$）、至少一次就拿掉 $k=0$ 那一項 1（[3.0](#u3-0) 有推導）。

相乘後展開成 $e^{ax}$ 的和，$e^{ax}$ 對 $\frac{x^n}{n!}$ 的係數是 $a^n$。

<div id="ex-114-q8"></div>

!!! example "114 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. [10%] If a 28-digital octal (0,1,2,3,4,5,6,7) sequence is randomly generated, what is the probability that it has an even number of 3's and even number of 7's?

    </div>

    **這題在問什麼**　隨機產生一個長度 28 的八進位（octal）序列：每一位是 0 到 7 其中一個數字，所以一共有 $8^{28}$ 種，每種的機率一樣（28-digital 是 28-digit 的筆誤）。問：數字 3 出現**偶數次**、而且數字 7 也出現**偶數次**的機率（0 次也算偶數）。其他 6 個數字沒有限制。

    **怎麼解**

    1. 機率 ＝ 符合條件的序列數 ÷ $8^{28}$。
    2. 序列有順序 → 用指數生成函數 EGF：3 和 7 各用 $\cosh x$（偶數次），其他 6 個數字各用 $e^x$。
    3. 乘開寫成 $e^{ax}$ 的和，每個 $e^{ax}$ 在 $\frac{x^n}{n!}$ 的係數是 $a^n$。

    **詳解**　3 和 7 各用 $\cosh x$，其他 6 個數字用 $e^x$：
    $$\begin{aligned}&\left(\frac{e^x+e^{-x}}2\right)^2e^{6x}\\&=\frac{e^{2x}+2+e^{-2x}}{4}\cdot e^{6x}\\&=\frac{e^{8x}+2e^{6x}+e^{4x}}{4}\end{aligned}$$

    - **平方展開**：${(e^x+e^{-x})^2}=e^{2x}+2e^x e^{-x}+e^{-2x}=e^{2x}+2+e^{-2x}$（$e^x\cdot e^{-x}=e^0=1$）。
    - **乘 $e^{6x}$**：指數相加，$e^{2x}e^{6x}=e^{8x}$、$2\cdot e^{6x}$、$e^{-2x}e^{6x}=e^{4x}$。
    - **取係數**：$e^{ax}$ 的 $\frac{x^n}{n!}$ 係數是 $a^n$，三項分別給 $8^n$、$2\cdot6^n$、$4^n$，再除以 4。

    長度 $n$ 的個數 $=\frac{8^n+2\cdot6^n+4^n}{4}$，除以全部的 $8^n$ 個字串，機率是：
    $$\frac{8^{28}+2\cdot6^{28}+4^{28}}{4\cdot8^{28}}$$

<div class="vq" data-qid="v-114-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8.** 同樣是用指數生成函數算機率，換成四進位、一個要奇數次、一個要偶數次。

<div class="en-q" markdown="1">

If a 20-digit quaternary (0, 1, 2, 3) sequence is randomly generated, what is the probability that it has an odd number of 0's and an even number of 1's?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　數字有順序，用指數生成函數。0 出現奇數次：${x+\frac{x^3}{3!}+\cdots=\frac{e^x-e^{-x}}2}$；1 出現偶數次：${\frac{e^x+e^{-x}}2}$；2、3 沒有限制，各是 $e^x$。符合的序列數是乘積裡 ${\frac{x^{20}}{20!}}$ 的係數，再除以 ${4^{20}}$。

    **詳解**

    $$\frac{e^x-e^{-x}}{2}\cdot\frac{e^x+e^{-x}}{2}\cdot e^{2x}=\frac{e^{2x}-e^{-2x}}{4}\cdot e^{2x}=\frac{e^{4x}-1}{4}$$

    ${\frac{x^{20}}{20!}}$ 的係數：$e^{4x}$ 給 ${4^{20}}$，常數 1 對 $x^{20}$ 沒有貢獻，所以符合的有 ${\frac{4^{20}}4=4^{19}}$ 個。

    $$\frac{4^{19}}{4^{20}}=\frac14$$

    **答案**：1/4（${4^{19}/4^{20}}$）。

</div>

<div id="ex-111-q5"></div>

!!! example "111 Q5（20%）"
    <div class="en-q" markdown="1">

    5\. If a 26-digital ternary (0,1,2) sequence is randomly generated, what is the probability that:

    (a) [10%] It has an even number of 0's and an even number of 2's?

    (b) [10%] It has an odd number of 0's, an odd number of 1's, and an even number of 2's.

    </div>

    **這題在問什麼**　隨機產生一個長度 26 的三進位（ternary）序列：每一位是 0、1、2 其中一個，一共 $3^{26}$ 種，每種的機率一樣（26-digital 是 26-digit 的筆誤）。

    - (a) 0 出現偶數次、而且 2 出現偶數次（1 不限）的機率。
    - (b) 0 出現奇數次、1 出現奇數次、2 出現偶數次，三個條件同時成立的機率。奇＋奇＋偶是偶數，跟總長 26 不衝突，所以這種序列存在。

    **怎麼解**

    1. 序列有順序 → 用 EGF：偶數次用 $\cosh x$，奇數次用 $\sinh x$，不限用 $e^x$。
    2. 乘開寫成 $e^{ax}$ 的和，取 $\frac{x^{26}}{26!}$ 的係數（$e^{ax}$ 給 $a^{26}$）。
    3. 除以全部 $3^{26}$ 個序列。

    **詳解**　(a) 0、2 用 $\cosh x$，1 用 $e^x$：$\cosh^2x\cdot e^x=\frac{e^{2x}+2+e^{-2x}}{4}\cdot e^x=\frac{e^{3x}+2e^x+e^{-x}}{4}$

    $\frac{x^n}{n!}$ 的係數是 $\frac{3^n+2\cdot1^n+{(-1)^n}}{4}$；$n=26$ 是偶數，個數 $\frac{3^{26}+2+1}{4}$，除以全部 $3^{26}$ 得機率 $\frac{3^{26}+3}{4\cdot3^{26}}$。

    (b) $\sinh^2x\cosh x=\frac{ {(e^{2x}-2+e^{-2x})}{(e^x+e^{-x})}}{8}=\frac{e^{3x}-e^x-e^{-x}+e^{-3x}}{8}$

    （$\sinh^2x=\frac{(e^x-e^{-x})^2}{4}=\frac{e^{2x}-2+e^{-2x}}{4}$，再乘 $\cosh x$ 展開：$e^{3x}+e^{x}-2e^{x}-2e^{-x}+e^{-x}+e^{-3x}$。）

    $n=26$：係數 $\frac{3^{26}-1-{(-1)^{26}}+{(-3)^{26}}}{8}=\frac{3^{26}-1-1+3^{26}}{8}=\frac{3^{26}-1}{4}$，機率 $\frac{3^{26}-1}{4\cdot3^{26}}$。

<div class="vq" data-qid="v-111-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q5.** 同樣是三進位序列的奇偶機率，換成長度 15、條件改成「奇數次」。

<div class="en-q" markdown="1">

If a 15-digit ternary (0, 1, 2) sequence is randomly generated, what is the probability that:

(a) It has an odd number of 0's?

(b) It has an odd number of 0's and an odd number of 1's?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　指數生成函數：奇數次用 ${\frac{e^x-e^{-x}}2}$，沒有限制用 $e^x$。乘開以後 ${\frac{x^{15}}{15!}}$ 的係數就是個數，再除以 ${3^{15}=14348907}$。15 是奇數，${(-1)^{15}=-1}$ 要小心。

    **詳解**　(a)

    $$\frac{e^x-e^{-x}}{2}\cdot e^{2x}=\frac{e^{3x}-e^{x}}{2}$$

    個數 ${\frac{3^{15}-1}2=7174453}$，機率 ${\frac{7174453}{14348907}}$。

    (b)

    $$\left(\frac{e^x-e^{-x}}{2}\right)^2e^{x}=\frac{e^{2x}-2+e^{-2x}}{4}\cdot e^x=\frac{e^{3x}-2e^{x}+e^{-x}}{4}$$

    ${\frac{x^{15}}{15!}}$ 的係數：

    $$\frac{3^{15}-2+(-1)^{15}}{4}=\frac{3^{15}-3}{4}=3587226$$

    機率 ${\frac{3587226}{14348907}}$，約分後是 ${\frac{3^{14}-1}{4\cdot3^{14}}}$。

    **答案**：(a) 7174453/14348907；(b) 3587226/14348907。

</div>

<div id="ex-112-q6a"></div>

!!! example "112 Q6(a)（10%）"
    <div class="en-q" markdown="1">

    6\. A ship carries 60 flags, 15 each of the colors red, white, blue, and black. Fifteen of these flags are placed on a vertical pole in order to communicate a signal to other ships.

    (a) [10%] How many of these signals use an odd number of black flags and an even number of red flags?

    <div class="dim" markdown="1">

    (b) [10%] How many of the signals have at least five white flags or no blue flags at all?

    </div>

    </div>

    **這題在問什麼**　船上有 60 面旗：紅、白、藍、黑四色各 15 面。挑 15 面**由上到下掛在旗桿上**（placed on a vertical pole）當信號。同一色的旗子長得一樣，所以一個信號就是「由上到下的顏色順序」。

    (a) 問：黑旗**奇數**面（odd）、紅旗**偶數**面（even，0 面也算）的信號有幾種，白和藍不限。淡色的 (b) 用排容，在 [2.3](#ex-112-q6b) 詳解。

    **怎麼解**

    1. 每色 15 面、總共只掛 15 面，不會不夠用 → 信號就是長度 15、4 種顏色的序列。有順序，用 EGF。
    2. 黑用 $\sinh x$（奇數次）、紅用 $\cosh x$（偶數次）、白和藍各用 $e^x$。
    3. 乘開取 $\frac{x^{15}}{15!}$ 的係數。

    **詳解**　黑用 $\sinh x$、紅用 $\cosh x$，另外兩色用 $e^x$：

    $\sinh x\cosh x=\frac{ {(e^x-e^{-x})}{(e^x+e^{-x})}}{4}=\frac{e^{2x}-e^{-2x}}{4}$，再乘 $e^{2x}$：$\frac{e^{4x}-1}{4}$

    $e^{4x}$ 貢獻 $\frac{4^n}{4}$；常數 $-\frac14$ 只影響 $n=0$。$n=15$：$\frac{4^{15}}{4}=$ **$4^{14}$**。

<div class="vq" data-qid="v-112-q6a" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q6(a).** 同樣是旗子信號，用指數生成函數處理「偶數面」和「至少一面」。

<div class="en-q" markdown="1">

A ship carries 60 flags, 15 each of the colors red, white, blue, and black. Twelve of these flags are placed on a vertical pole in order to communicate a signal to other ships. How many of these signals use an even number of white flags and at least one blue flag?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　旗子由上到下有順序、同色的旗子一樣：用指數生成函數。每色 15 面，只掛 12 面，不會不夠。白旗偶數面：${\frac{e^x+e^{-x}}2}$；藍旗至少一面：${e^x-1}$；紅、黑沒有限制：${e^{2x}}$。

    **詳解**

    $$\frac{e^x+e^{-x}}{2}\,(e^x-1)\,e^{2x}=\frac{(e^x+e^{-x})(e^{3x}-e^{2x})}{2}=\frac{e^{4x}-e^{3x}+e^{2x}-e^{x}}{2}$$

    ${\frac{x^{12}}{12!}}$ 的係數：

    $$\frac{4^{12}-3^{12}+2^{12}-1}{2}=\frac{16777216-531441+4096-1}{2}=8124935$$

    **答案**：8124935。

</div>

#### 從 EGF 讀出數列

EGF $f(x)=\sum a_n\frac{x^n}{n!}$ 是把數列的第 $n$ 項**先除以 $n!$**，再放到 $x^n$ 前面。所以反過來讀數列時：

1. 先把 $f(x)$ 展開成普通的冪級數 $\sum c_nx^n$。
2. 每一項的係數乘回 $n!$：$a_n={n!\,c_n}$。

$e^{ax}=\sum a^n\frac{x^n}{n!}$ 本來就是 EGF 的樣子，對應的數列直接是 $a^n$。但 $\frac1{1-x}=\sum x^n$ 是普通的冪級數（每項係數 1），當成 EGF 時數列是 $a_n={n!\cdot1}=n!$。

**例子**：$f(x)=x^2$ 當 EGF：只有 $x^2$ 的係數是 1，$a_2={2!\times1}=2$，其他項都是 0。同一個 $x^2$ 當 OGF，數列是 $a_2=1$、其他是 0。

<div id="ex-102-q6"></div>

!!! example "102 Q6（9%）"
    <div class="en-q" markdown="1">

    6\. [9%] Determine the sequence generated by each of the following exponential generating functions. (a) [3%] $f(x)=2e^{2x}$ (b) [3%] $f(x)=5e^{3x}-3e^{2x}$ (c) [3%] $f(x)=1/(1-x)-x^2$.

    </div>

    **這題在問什麼**　給三個指數生成函數（exponential generating functions），問它們各自代表哪個數列 $a_0,a_1,a_2,\dots$。

    **怎麼解**

    1. (a)(b) 用 $e^{ax}=\sum a^n\frac{x^n}{n!}$，直接讀出 $a_n$。
    2. (c) 先展開成普通的冪級數，再把每一項乘回 $n!$（上面的方法）。

    **詳解**

    - **(a)** $2e^{2x}=\sum2\cdot2^n\frac{x^n}{n!}$，$a_n=2^{n+1}$：$2,4,8,16,\dots$。
    - **(b)** $a_n={5\cdot3^n-3\cdot2^n}$：$2,9,33,111,\dots$。
    - **(c)** ${\frac1{1-x}-x^2}$ 展開是 ${1+x+0\cdot x^2+x^3+\cdots}$：$x^2$ 的係數是 ${1-1}=0$，其他都是 1。乘回 $n!$：$a_n=n!$，只有 $a_2=0$。數列是 $1,1,0,6,24,120,\dots$。

    **常見的錯**：(c) 忘了乘回 $n!$，寫成 $1,1,0,1,1,\dots$。

    **答案**：(a) $a_n=2^{n+1}$；(b) $a_n={5\cdot3^n-3\cdot2^n}$；(c) $a_2=0$，其他 $a_n=n!$。

<div class="vq" data-qid="v-102-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q6.** 同樣是由指數生成函數讀出數列，三個函數換掉了。

<div class="en-q" markdown="1">

Determine the sequence generated by each of the following exponential generating functions.

(a) ${f(x)=3e^{-x}}$

(b) ${f(x)=e^{2x}+4e^{x}}$

(c) ${f(x)=xe^{x}}$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　指數生成函數的 $a_n$ 是 ${\frac{x^n}{n!}}$ 前面的係數。記住 ${e^{cx}=\sum_{n\ge0}c^n\frac{x^n}{n!}}$；(c) 乘了 $x$，次方變了，要把分母的階乘調成跟次方一樣。

    **詳解**　(a) ${3e^{-x}=\sum 3(-1)^n\frac{x^n}{n!}}$，${a_n=3(-1)^n}$。

    (b) ${\sum(2^n+4)\frac{x^n}{n!}}$，${a_n=2^n+4}$。

    (c)

    $$xe^x=\sum_{k\ge0}\frac{x^{k+1}}{k!}=\sum_{n\ge1}\frac{x^n}{(n-1)!}=\sum_{n\ge1}n\cdot\frac{x^n}{n!}$$

    最後一步用 ${\frac{n!}{(n-1)!}=n}$。${a_0=0}$ 也符合 ${a_n=n}$。

    **答案**：(a) ${a_n=3(-1)^n}$；(b) ${a_n=2^n+4}$；(c) ${a_n=n}$。

</div>

<div id="ex-104-q4"></div>

!!! example "104 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. Let $f(x)=x/(1-x)$ and $g(x)=1/(1-x^2)$.

    (a) [5%] If $f(x)$ is the generating function of a sequence, what is the sequence?

    (b) [5%] If $g(x)$ is the exponential generating function of a sequence, what is the sequence?

    (c) [5%] Use $f(x)$ and $g(x)$ to express the generating function for the number of integer solutions for the equation, ${c_1+2c_2}=100$ with $c_1\ge0$ and $c_2\ge1$, such that the answer is the coefficient of $x^{100}$.

    </div>

    **這題在問什麼**　$f(x)=\frac x{1-x}$、$g(x)=\frac1{1-x^2}$。

    - (a) 把 $f(x)$ 當一般生成函數（OGF），它是哪個數列？
    - (b) 把 $g(x)$ 當指數生成函數（EGF），它是哪個數列？
    - (c) ${c_1+2c_2}=100$（$c_1\ge0$、$c_2\ge1$）的整數解個數：寫一個生成函數，讓答案是 $x^{100}$ 的係數，而且要用 $f$ 和 $g$ 表示。

    **怎麼解**

    1. (a) $f(x)=x+x^2+x^3+\cdots$，係數直接讀。
    2. (b) $g(x)=1+x^2+x^4+\cdots$，當 EGF 要乘回 $n!$（上面的方法）。
    3. (c) 每個變數一個因子：$c_1$ 每多 1 貢獻 $x^1$；$c_2$ 每多 1，總和多 2，貢獻 $x^2$。再把兩個因子改寫成 $f$、$g$。

    **詳解**

    - **(a)** $f(x)=x+x^2+x^3+\cdots$，數列是 $0,1,1,1,\dots$（$a_0=0$，$n\ge1$ 時 $a_n=1$）。
    - **(b)** $g(x)=1+x^2+x^4+\cdots$：偶數次方的係數是 1、奇數次方是 0。乘回 $n!$：$n$ 偶數時 $a_n=n!$，奇數時 $a_n=0$。數列是 $1,0,2,0,24,0,720,\dots$。
    - **(c)** $c_1\ge0$：$1+x+x^2+\cdots={1+f(x)}$。$c_2\ge1$，每個 $c_2$ 佔 $x^2$：$x^2+x^4+\cdots={g(x)-1}$。生成函數是 ${(1+f(x))}{(g(x)-1)}$。

    答案的數字：$c_2$ 可以是 1 到 50，每個 $c_2$ 決定唯一的 $c_1={100-2c_2}$（一定 $\ge0$），共 50 組。

    **答案**：(a) $0,1,1,1,\dots$；(b) $n$ 偶數 $a_n=n!$、奇數 $a_n=0$；(c) ${(1+f(x))}{(g(x)-1)}$。

<div class="vq" data-qid="v-104-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q4.** 同樣是把一般、指數生成函數讀成數列，再用它們寫出整數解的生成函數。

<div class="en-q" markdown="1">

Let ${f(x)=x^2/(1-x)}$ and ${g(x)=x/(1-x^3)}$.

(a) If $f(x)$ is the generating function of a sequence, what is the sequence?

(b) If $g(x)$ is the exponential generating function of a sequence, what is the sequence?

(c) Use $f(x)$ and $g(x)$ to express the generating function for the number of integer solutions for the equation ${c_1+3c_2=60}$ with ${c_1\ge2}$ and ${c_2\ge0}$, such that the answer is the coefficient of $x^{60}$.

(d) How many integer solutions are there?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 展開 ${x^2(1+x+x^2+\cdots)}$。(b) 展開 ${x(1+x^3+x^6+\cdots)}$，再把 $x^n$ 的係數乘上 $n!$。(c) ${c_1\ge2}$ 對應 ${x^2+x^3+\cdots}$，$3c_2$ 對應 ${1+x^3+x^6+\cdots}$，各自用 $f$、$g$ 寫出來。(d) 直接看 $c_2$ 可以是哪些數。

    **詳解**　(a) ${f(x)=x^2+x^3+x^4+\cdots}$，數列是 ${0,0,1,1,1,\dots}$（${a_0=a_1=0}$，${n\ge2}$ 時 ${a_n=1}$）。

    (b) ${g(x)=x+x^4+x^7+\cdots}$：$n$ 除以 3 餘 1 時 $x^n$ 的係數是 1，其他是 0。指數生成函數的 $a_n$ 要再乘 $n!$：$n$ 除以 3 餘 1 時 ${a_n=n!}$，其他 ${a_n=0}$。

    (c) ${c_1\ge2}$ 的部分剛好是 $f(x)$；$3c_2$（${c_2\ge0}$）的部分是 ${1+x^3+x^6+\cdots=\frac{g(x)}x}$。所以生成函數是 ${\frac{f(x)\,g(x)}{x}}$，答案是 $x^{60}$ 的係數。

    (d) ${c_2=0,1,\dots,19}$ 時 ${c_1=60-3c_2\ge3}$，都符合；${c_2=20}$ 時 ${c_1=0}$，不符合。

    **答案**：(a) ${0,0,1,1,1,\dots}$；(b) $n$ 除以 3 餘 1 時 ${a_n=n!}$，其他是 0；(c) ${f(x)g(x)/x}$；(d) 20 組。

</div>

#### onto 函數的 EGF

[1.2](#u1-2) 用排容算 onto 函數。換成 EGF 的看法：$A$ 有 $n$ 個不同的元素，要分給 $B$ 的 $k$ 個元素（$B$ 的每個元素是一個有名字的箱子），每個箱子**至少收一個**。

- 一個箱子收 $j$ 個元素：用上面表格「至少一次」那一列，因子是 $e^x-1=x+\frac{x^2}{2!}+\cdots$。
- $k$ 個箱子相乘：${(e^x-1)^k}$。onto 函數的個數 ＝ $\frac{x^n}{n!}$ 的係數。

**為什麼可以用 EGF**：把 $A$ 的元素排好順序，「第 $i$ 個元素送到哪裡」就是字串的第 $i$ 位寫哪個字母。所以函數 $A\to B$ 就是長度 $n$、用 $k$ 個字母的字串；onto 就是每個字母至少出現一次。字串是有順序的計數，用 EGF。

**取係數**：二項式定理展開

$$(e^x-1)^k=\sum_{i=0}^{k}\binom ki(-1)^i e^{(k-i)x}$$

$e^{(k-i)x}$ 的 $\frac{x^n}{n!}$ 係數是 ${(k-i)^n}$，所以 onto 函數數是 $\sum_{i}{(-1)^i}\binom ki{(k-i)^n}$，跟排容的公式一樣。

**例子**：$n=3$、$k=2$。${(e^x-1)^2}={e^{2x}-2e^x+1}$，$\frac{x^3}{3!}$ 的係數是 ${2^3-2}=6$。直接數：3 個元素送到 $\{a,b\}$ 共 8 個函數，扣掉全送 $a$、全送 $b$ 的 2 個，剩 6 個。

<div id="ex-107-q2"></div>

!!! example "107 Q2（20%）"
    <div class="en-q" markdown="1">

    2\. Consider the counting of the number of onto functions $H:A\to B$ where $|A|\ge|B|$.

    (a) [10%] Find the exponential generating function for the above counting such that the coefficient of $\dfrac{x^{|A|+2}}{|A|!}$ is the answer of the above counting.

    (b) [10%] Apply the above exponential generating function to find the answer of the above counting where $|A|=10$ and $|B|=3$.

    </div>

    **這題在問什麼**　數 onto 函數 $H:A\to B$（$B$ 的每個元素都被打到）的個數，$|A|\ge|B|$。

    - (a) 找一個指數生成函數，讓 onto 函數的個數剛好是 $\frac{x^{|A|+2}}{|A|!}$ 的係數。注意分子是 $x^{|A|+2}$，分母卻是 $|A|!$：次方比階乘多 2，這是題目故意的變化。
    - (b) 用 (a) 的生成函數算 $|A|=10$、$|B|=3$ 的答案。

    **怎麼解**

    1. 一般的 onto EGF 是 ${(e^x-1)^{|B|}}$，答案在 $\frac{x^{|A|}}{|A|!}$ 的係數（上面的方法）。
    2. 題目要答案搬到 $x^{|A|+2}$ 前面、分母不變：整個乘上 $x^2$，每一項的次方加 2。
    3. (b) 展開 ${(e^x-1)^3}$ 取係數。

    **詳解**　**(a)** 令 $k=|B|$，$T_n$ 是 $|A|=n$ 時 onto 函數的個數。${(e^x-1)^k}=\sum_n T_n\frac{x^n}{n!}$，兩邊乘上 $x^2$：

    $$x^2(e^x-1)^k=\sum_n T_n\frac{x^{n+2}}{n!}$$

    $\frac{x^{n+2}}{n!}$ 的係數正好是 $T_n$，所以答案是 ${x^2(e^x-1)^{|B|}}$。

    只寫 ${(e^x-1)^{|B|}}$ 雖然也是 onto 的 EGF，但答案在 $\frac{x^{|A|}}{|A|!}$ 的係數，不符合題目指定的位置。

    **(b)** ${(e^x-1)^3}={e^{3x}-3e^{2x}+3e^x-1}$，取 $\frac{x^{10}}{10!}$ 的係數：

    $$\begin{aligned}&3^{10}-3\cdot2^{10}+3\\&=59049-3072+3=55980\end{aligned}$$

    **答案**：(a) ${x^2(e^x-1)^{|B|}}$；(b) 55980。

<div class="vq" data-qid="v-107-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q2.** 同樣用指數生成函數數映成函數，換成 ${|A|=8}$、${|B|=3}$。

<div class="en-q" markdown="1">

Consider the counting of the number of onto functions ${H:A\to B}$ where ${|A|=8}$ and ${|B|=3}$.

(a) Find the exponential generating function such that the coefficient of ${\dfrac{x^8}{8!}}$ is the answer of the above counting.

(b) Apply the above exponential generating function to find the answer.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　$B$ 的每個元素至少被打到一次：每個元素一個因式 ${e^x-1}$（至少用一次）。$A$ 的元素有編號，所以用指數生成函數。再用二項式定理把 ${(e^x-1)^3}$ 展開。

    **詳解**　(a) ${(e^x-1)^3}$。

    (b)

    $$(e^x-1)^3=e^{3x}-3e^{2x}+3e^{x}-1$$

    ${\frac{x^8}{8!}}$ 的係數：

    $$3^8-3\cdot2^8+3\cdot1^8=6561-768+3=5796$$

    **答案**：(a) ${(e^x-1)^3}$；(b) 5796。

</div>

!!! trap "陷阱：OGF 還是 EGF？"
    問自己：「兩個答案只差在順序，算不算不同？」算不同就用 EGF（字串、信號、排列），不算就用 OGF（買東西、分配相同的球、整數解）。113 Q1（相同的球）用 OGF，114 Q8（字串）用 EGF。

### 3.3 取係數的工具：平移、部分分式，用生成函數解遞迴 {#u3-3}

#### 乘上 $x^k$：整個數列往後移 $k$ 格

$x^k\cdot F(x)$ 的 $x^n$ 係數，就是 $F(x)$ 的 $x^{n-k}$ 係數（$n\lt k$ 時是 0）。例：$\frac{x^2}{(1-x)^5}$ 的 $x^7$ 係數 ＝ $\frac1{(1-x)^5}$ 的 $x^5$ 係數 ＝ $\binom{5+4}{4}=126$。

#### 部分分式：把分母拆開，每一項都變成等比級數

**為什麼要拆**：$\frac1{1-ax}=1+ax+a^2x^2+\cdots$ 的 $x^n$ 係數就是 $a^n$。分母有兩個以上的因式時，先拆成 $\frac{A}{1-ax}+\frac{B}{1-bx}$，係數就是 $A\,a^n+B\,b^n$。

**例：$\frac{1}{ {(1-2x)}{(1-3x)}}$**

1. **寫成兩項**：$\frac{1}{ {(1-2x)}{(1-3x)}}=\frac{A}{1-2x}+\frac{B}{1-3x}$，兩邊乘分母：${1=A{(1-3x)}+B{(1-2x)}}$。
2. **代讓某一項消失的 $x$（蓋住法）**。上一步乘開分母之後，是對**所有** $x$ 都成立的等式，所以代哪個 $x$ 都可以，挑讓其中一項變成 0 的最省事：
    - $x=\frac12$（讓 $1-2x=0$）：$1=A\left(1-\frac32\right)$，$A=-2$。
    - $x=\frac13$（讓 $1-3x=0$）：$1=B\left(1-\frac23\right)$，$B=3$。
3. **取係數（$3^{n+1}-2^{n+1}$）**：$-2\cdot2^n+3\cdot3^n$。
4. **驗算**：直接乘開 ${(1+2x+4x^2+\cdots)}{(1+3x+9x^2+\cdots)}$，前三項是 1、5、19；公式給 $3-2=1$、$9-4=5$、$27-8=19$ ✓。

**分母寫成 ${(x-a)}$ 的形式時**：先把 $-a$ 提出來，湊成 $\frac1{1-\text{某某}}$ 的樣子：

$$\begin{aligned}\frac1{x-a}&=\frac{1}{-a\left(1-\frac xa\right)}\\&=-\frac1a\cdot\frac1{1-\frac xa}\\&=-\frac1a\left(1+\frac xa+\frac{x^2}{a^2}+\cdots\right)\end{aligned}$$

所以 $x^n$ 的係數是 $-\frac1{a^{n+1}}$。例：$\frac1{x-2}=-\frac12-\frac x4-\frac{x^2}8-\cdots$。

**重根**：$\frac1{(1-ax)^2}$ 的 $x^n$ 係數是 ${(n+1)}a^n$；一般 $\frac1{(1-ax)^k}$ 是 $\binom{n+k-1}{k-1}a^n$（星星與隔板再乘 $a^n$，推導見 [3.1 的必背展開](#u3-1)）。例：$\frac1{(1-2x)^2}=1+4x+12x^2+32x^3+\cdots$。

**分子的次方 ≥ 分母**：先做多項式除法，把多項式的部分分出來（它只影響前幾項）。如果分子只是 $x^m$，用平移更快：例如 $\frac{x^2}{ {(1-x)}{(1-2x)}}$，先算 $\frac1{ {(1-x)}{(1-2x)}}$ 的係數 $2^{n+1}-1$，再往後移 2 格，$x^n$ 的係數是 $2^{n-1}-1$（$n\ge2$；$n\lt 2$ 時是 0）。

<div id="ex-107-q1"></div>

!!! example "107 Q1（20%）"
    <div class="en-q" markdown="1">

    1\. Find the coefficient of $x^7$ in each of the following formulas.

    (a) [10%] $({(x^2-3x)}/{(1-x)^5})+3x^7+5$.

    (b) [10%] $-2/({(x-1)}{(x-2)})$.

    </div>

    **這題在問什麼**　把每個式子展開成 $x$ 的冪級數 $c_0+c_1x+c_2x^2+\cdots$，求 $x^7$ 那一項的係數 $c_7$，答案是一個數。(a) 是 $\frac{x^2-3x}{(1-x)^5}$ 再加上 $3x^7+5$；(b) 是 $\frac{-2}{ {(x-1)}{(x-2)}}$。

    **怎麼解**

    1. (a) 拆成三部分：$\frac{x^2}{(1-x)^5}$、$\frac{-3x}{(1-x)^5}$、$3x^7+5$。分子的 $x^2$、$x$ 用平移；$\frac1{(1-x)^5}$ 的 $x^m$ 係數是 $\binom{m+4}{4}$。
    2. (b) 部分分式拆成兩項，每一項換成等比級數，再代 $n=7$。

    **詳解**　**(a)（−501）**：拆成三部分，各自取 $x^7$ 的係數。

    - **$\frac{x^2}{(1-x)^5}$（126）**：往後移 2 格 → $\frac1{(1-x)^5}$ 的 $x^5$ 係數 $\binom{9}{4}=126$。
    - **$\frac{-3x}{(1-x)^5}$（−630）**：往後移 1 格 → $-3\times\binom{10}{4}=-3\times210=-630$。
    - **$3x^7+5$（3）**：$x^7$ 的係數是 3，常數 5 不影響。

    $126-630+3=$ **−501**。

    **(b)（$-\frac{255}{128}$）**：

    1. **部分分式**：$\frac{-2}{ {(x-1)}{(x-2)}}=\frac{A}{x-1}+\frac{B}{x-2}$，${-2=A{(x-2)}+B{(x-1)}}$。代 $x=1$：$A=2$；代 $x=2$：$B=-2$。
    2. **換成等比級數**：$\frac1{x-1}$ 的 $x^n$ 係數是 $-1$；$\frac1{x-2}$ 的是 $-\frac1{2^{n+1}}$。
    3. **係數**：$2\cdot{(-1)}-2\cdot\left(-\frac1{2^{n+1}}\right)=-2+\frac1{2^n}$。
    4. **$n=7$**：$-2+\frac1{128}=$ **$-\frac{255}{128}$**。

<div class="vq" data-qid="v-107-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q1.** 同樣是求某一項的係數，一題用平移，一題用部分分式。

<div class="en-q" markdown="1">

Find the coefficient of $x^6$ in each of the following formulas.

(a) ${(x^3+2x)/(1-x)^4-x^6+7}$.

(b) ${5/((x-1)(6x-1))}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 用 ${\frac1{(1-x)^4}=\sum_{m\ge0}\binom{m+3}{3}x^m}$，乘 $x^3$、$2x$ 就是把次方往後挪。後面的 $-x^6$ 也要算進去，常數 7 不影響 $x^6$。(b) ${(x-1)(6x-1)=(1-x)(1-6x)}$，拆成部分分式。

    **詳解**　(a)

    - $x^3$ 那一項：要 ${\frac1{(1-x)^4}}$ 的 $x^3$ 係數，${\binom63=20}$。
    - $2x$ 那一項：要 $x^5$ 的係數再乘 2，${2\binom83=112}$。
    - $-x^6$：$-1$。

    合計 ${20+112-1=131}$。

    (b)

    $$\frac{5}{(1-x)(1-6x)}=\frac{6}{1-6x}-\frac{1}{1-x}$$

    $x^6$ 的係數：${6\cdot6^6-1=6^7-1=279935}$。

    **答案**：(a) 131；(b) 279935。

</div>

<div id="ex-103-q5"></div>

!!! example "103 Q5（12%）"
    <div class="en-q" markdown="1">

    5\. [12%] Find the coefficient of $x^n$ in each of the following formulas:

    (a) [2%] ${(2+3x)^{1000}}$;

    (b) [4%] $(x^7+x^8+x^9+\ldots)^9$;

    (c) [6%] $\dfrac{4}{x^2-8x+15}$.

    </div>

    **這題在問什麼**　三個式子各求 $x^n$ 的係數，答案是 $n$ 的公式。

    - (a) 是 1000 次的多項式，$n\gt1000$ 時係數是 0。
    - (b) 每個因子都是從 $x^7$ 開始的無窮級數，九個相乘。
    - (c) 是分式，要先展開成冪級數。配分 6%，三題裡最重。

    **怎麼解**

    1. (a) 二項式定理。
    2. (b) 每個因子提出 $x^7$，變成 $x^{63}\cdot\frac1{(1-x)^9}$，再用平移。
    3. (c) 分母分解成 ${(x-3)}{(x-5)}$，部分分式，每一項換成等比級數。

    **詳解**　**(a)（二項式定理）**：${(2+3x)^{1000}}=\sum_k\binom{1000}{k}2^{1000-k}(3x)^k$，所以 $x^n$ 的係數是 $\binom{1000}{n}2^{1000-n}3^n$（$0\le n\le1000$，其他是 0）。

    **(b)（平移）**：每個因子先提出 $x^7$：$x^7+x^8+\cdots=x^7{(1+x+x^2+\cdots)}=\frac{x^7}{1-x}$，九個相乘得 ${(x^7+x^8+\cdots)^9}=x^{63}\cdot\frac{1}{(1-x)^9}$。所以 $x^n$ 的係數是 $\frac1{(1-x)^9}$ 的 $x^{n-63}$ 係數 $=\binom{ {(n-63)}+8}{8}=\binom{n-55}{8}$（$n\ge63$；$n\lt 63$ 時是 0）。白話：9 個變數各至少 7，總和 $n$ 的整數解數。

    **(c)（部分分式）**：

    1. **分解分母**：${x^2-8x+15={(x-3)}{(x-5)}}$。
    2. **拆開**：$\frac{4}{ {(x-3)}{(x-5)}}=\frac{A}{x-3}+\frac{B}{x-5}$，代 $x=3$：$4=A{(-2)}$，$A=-2$；代 $x=5$：$4=B(2)$，$B=2$。
    3. **換成等比級數**：$\frac1{x-a}$ 的 $x^n$ 係數是 $-\frac1{a^{n+1}}$。
    4. **答案**：$-2\cdot\left(-\frac1{3^{n+1}}\right)+2\cdot\left(-\frac1{5^{n+1}}\right)=\frac{2}{3^{n+1}}-\frac{2}{5^{n+1}}$。

<div class="vq" data-qid="v-103-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q5.** 同樣是三種求 $x^n$ 係數的題型：二項式、平移、部分分式。

<div class="en-q" markdown="1">

Find the coefficient of $x^n$ in each of the following formulas:

(a) ${(3-2x)^{500}}$;

(b) ${(x^3+x^4+x^5+\ldots)^5}$;

(c) ${\dfrac{2}{x^2-5x+6}}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 二項式定理。(b) 每個括號提出 $x^3$，一共提出 $x^{15}$，剩下 ${\frac1{(1-x)^5}}$。(c) 分母分解成 ${(x-2)(x-3)}$，拆部分分式，每一項寫成 ${\frac1{1-x/a}}$ 的樣子再展開。

    **詳解**　(a) ${\binom{500}{n}3^{500-n}(-2)^n}$（${0\le n\le500}$，其他 $n$ 是 0）。

    (b)

    $$(x^3+x^4+\cdots)^5=\frac{x^{15}}{(1-x)^5}$$

    ${\frac1{(1-x)^5}}$ 的 $x^m$ 係數是 ${\binom{m+4}4}$。要 $x^n$，就是 ${m=n-15}$：${n\ge15}$ 時 ${\binom{n-11}{4}}$，${n\lt15}$ 時 0。

    (c)

    $$\frac{2}{(x-2)(x-3)}=\frac{2}{x-3}-\frac{2}{x-2}$$

    用 ${\frac1{x-a}=-\frac1a\cdot\frac1{1-x/a}}$ 展開：

    $$\frac{2}{x-3}=-\frac23\sum_{n\ge0}\frac{x^n}{3^n},\qquad -\frac{2}{x-2}=\sum_{n\ge0}\frac{x^n}{2^n}$$

    $x^n$ 的係數：${\frac{1}{2^n}-\frac{2}{3^{n+1}}}$。${n=0}$ 時是 ${1-\frac23=\frac13}$，就是 ${\frac26}$，對得上。

    **答案**：(a) ${\binom{500}{n}3^{500-n}(-2)^n}$；(b) ${n\ge15}$ 時 ${\binom{n-11}{4}}$，${n\lt15}$ 時 0；(c) ${\frac{1}{2^n}-\frac{2}{3^{n+1}}}$。

</div>

#### 用生成函數解遞迴

<div id="ex-113-q10"></div>

!!! example "113 Q10（10%）"
    <div class="en-q" markdown="1">

    10\. [10%] Solve the recurrence relation, $a_{n+2}-8a_{n+1}+15a_n=0$, $n\ge0$, $a_0=1$, $a_1=6$ by the method of generating functions.

    </div>

    **這題在問什麼**　解遞迴關係，也就是求出 $a_n$ 的一般式（用 $n$ 表示）。遞迴式對所有 $n\ge0$ 成立，初始值 $a_0=1$、$a_1=6$。重點是最後一句 **by the method of generating functions**：指定用生成函數解。只用特徵方程式寫出答案，過程不符合題目要求，可能會被扣分。

    **怎麼解**

    1. 設 $A(x)=\sum_{n\ge0}a_nx^n$。
    2. 遞迴式每一條乘 $x^{n+2}$、對 $n\ge0$ 加總，三個和都換成 $A(x)$。
    3. 解出 $A(x)$，分母分解後部分分式，讀出 $a_n$。

    **詳解**　設 $A(x)=\sum_{n\ge0}a_nx^n=a_0+a_1x+a_2x^2+\cdots$。

    **1. 每一條式子乘 $x^{n+2}$，再全部加起來**（$n=0,1,2,\dots$）。乘 $x^{n+2}$ 是為了讓 $a_{n+2}$ 配上 $x^{n+2}$：下標跟次方一樣，加起來才會是 $A$ 的一部分。
    $$\begin{aligned}&\sum_{n\ge0}a_{n+2}x^{n+2}-8\sum_{n\ge0}a_{n+1}x^{n+2}\\&\quad+15\sum_{n\ge0}a_nx^{n+2}=0\end{aligned}$$

    **2. 三個和都換成 $A$**：

    - $\sum a_{n+2}x^{n+2}=a_2x^2+a_3x^3+\cdots=A-a_0-a_1x$（$A$ 少了前兩項）
    - $\sum a_{n+1}x^{n+2}={x\,(a_1x+a_2x^2+\cdots)}={x\,{(A-a_0)}}$（$A$ 少了第一項，再乘 $x$）
    - $\sum a_nx^{n+2}=x^2{(a_0+a_1x+\cdots)}=x^2A$

    **3. 代入 $a_0=1$、$a_1=6$，把有 $A$ 的項集中**：
    $$\begin{aligned}&(A-1-6x)-8x(A-1)\\&\quad+15x^2A=0\end{aligned}$$
    $$\begin{aligned}A(1-8x+15x^2)&=1+6x-8x\\&=1-2x\end{aligned}$$

    **4. 分母分解、部分分式**（${1-8x+15x^2={(1-3x)}{(1-5x)}}$，對應特徵根 3 和 5）：
    $$\begin{aligned}A&=\frac{1-2x}{(1-3x)(1-5x)}\\&=\frac{-1/2}{1-3x}+\frac{3/2}{1-5x}\end{aligned}$$

    部分分式的係數：令 $1-2x=\alpha{(1-5x)}+\beta{(1-3x)}$，$x=\frac13$ 得 $\alpha=-\frac12$，$x=\frac15$ 得 $\beta=\frac32$。

    **答案**：$a_n=\frac{3\cdot5^n-3^n}{2}$。

<div class="vq" data-qid="v-113-q10" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q10.** 同樣用生成函數解二階齊次遞迴，換了係數和初始值。

<div class="en-q" markdown="1">

Solve the recurrence relation, ${a_{n+2}-5a_{n+1}+6a_n=0}$, ${n\ge0}$, ${a_0=2}$, ${a_1=5}$ by the method of generating functions.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　令 ${A(x)=\sum_{n\ge0}a_nx^n}$。遞迴式乘上 $x^{n+2}$，對 ${n\ge0}$ 加起來，每一個和都寫成 $A(x)$ 扣掉前幾項；解出 $A(x)$，部分分式後取係數。

    **詳解**

    $$\sum_{n\ge0}a_{n+2}x^{n+2}-5x\sum_{n\ge0}a_{n+1}x^{n+1}+6x^2\sum_{n\ge0}a_nx^n=0$$

    $$\bigl(A(x)-2-5x\bigr)-5x\bigl(A(x)-2\bigr)+6x^2A(x)=0$$

    整理得 ${A(x)(1-5x+6x^2)=2-5x}$：

    $$A(x)=\frac{2-5x}{(1-2x)(1-3x)}=\frac{1}{1-2x}+\frac{1}{1-3x}$$

    所以 ${a_n=2^n+3^n}$。檢查：${a_0=2}$、${a_1=5}$、${a_2=5\cdot5-6\cdot2=13=4+9}$。

    **答案**：${a_n=2^n+3^n}$。

</div>

<div id="ex-101-q1"></div>

!!! example "101 Q1（10%）、106 Q2（10）"
    兩年考的是同一題。下面是 101 Q1 的原文；106 Q2 把 Find the generating function 寫成 Find generating function（少了 the），配分寫成 (10)。

    <div class="en-q" markdown="1">

    1\. (10%) Assume that a sequence of numbers is defined by $x_0=0$, $x_1=1$, and $x_n+2x_{n-1}=15x_{n-2}$ for $n\gt1$. Find the generating function for the sequence, and then find an explicit expression for $x_n$.

    </div>

    **這題在問什麼**　數列 $x_0=0$、$x_1=1$，之後每一項滿足 $x_n+2x_{n-1}=15x_{n-2}$（移項就是 $x_n={-2x_{n-1}+15x_{n-2}}$）。要做兩件事：先求這個數列的生成函數，再求 $x_n$ 的公式（explicit expression）。

    數列叫 $x_n$，生成函數的變數習慣也叫 $x$，寫在一起容易看錯，下面把生成函數的變數改叫 $t$：$X(t)=\sum x_nt^n$。

    **怎麼解**

    1. 照 [113 Q10](#ex-113-q10) 的步驟：遞迴的每一條式子乘 $t^n$，對 $n\ge2$ 加總，換成 $X(t)$。
    2. 解出 $X(t)$，分母分解，部分分式。
    3. 讀出 $x_n$。

    **詳解**　設 $X(t)=\sum_{n\ge0}x_nt^n$。遞迴 ${x_n+2x_{n-1}-15x_{n-2}}=0$ 乘 $t^n$，對 $n\ge2$ 加總，三個和分別是：

    - $\sum_{n\ge2}x_nt^n={X-x_0-x_1t}={X-t}$
    - $\sum_{n\ge2}x_{n-1}t^n={t\,(X-x_0)}=tX$
    - $\sum_{n\ge2}x_{n-2}t^n=t^2X$

    所以 ${(X-t)}+2tX-15t^2X=0$：

    $$X(t)=\frac{t}{1+2t-15t^2}=\frac{t}{(1-3t)(1+5t)}$$

    **部分分式**：$\frac{t}{(1-3t)(1+5t)}=\frac{A}{1-3t}+\frac{B}{1+5t}$，也就是 $t={A(1+5t)+B(1-3t)}$。代 $t=\frac13$：$\frac13=\frac83A$，$A=\frac18$；代 $t=-\frac15$：$-\frac15=\frac85B$，$B=-\frac18$。

    $\frac1{1-3t}$ 的 $t^n$ 係數是 $3^n$，$\frac1{1+5t}$ 的是 ${(-5)^n}$：

    $$x_n=\frac18\cdot3^n-\frac18\cdot(-5)^n=\frac{3^n-(-5)^n}{8}$$

    **答案**：生成函數 $\dfrac{t}{1+2t-15t^2}$（變數寫成 $x$ 也可以）；$x_n=\dfrac{3^n-(-5)^n}{8}$。

<div class="vq" data-qid="v-101-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q1.** 同樣是先求生成函數、再求一般式，換了遞迴式和初始值。

<div class="en-q" markdown="1">

Assume that a sequence of numbers is defined by ${y_0=1}$, ${y_1=0}$, and ${y_n-y_{n-1}=6y_{n-2}}$ for ${n\gt1}$. Find the generating function for the sequence, and then find an explicit expression for $y_n$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　令 ${Y(t)=\sum_{n\ge0}y_nt^n}$。${n\ge2}$ 的遞迴式乘 $t^n$ 加起來，每一個和都用 $Y(t)$ 表示，解出 $Y(t)$ 再部分分式。

    **詳解**

    $$\sum_{n\ge2}y_nt^n-t\sum_{n\ge2}y_{n-1}t^{n-1}-6t^2\sum_{n\ge2}y_{n-2}t^{n-2}=0$$

    三個和分別是 ${Y(t)-1}$、${Y(t)-1}$、$Y(t)$（${y_0=1}$、${y_1=0}$）：

    $$\bigl(Y(t)-1\bigr)-t\bigl(Y(t)-1\bigr)-6t^2Y(t)=0$$

    $$Y(t)=\frac{1-t}{1-t-6t^2}=\frac{1-t}{(1-3t)(1+2t)}=\frac{2/5}{1-3t}+\frac{3/5}{1+2t}$$

    所以 ${y_n=\frac25\cdot3^n+\frac35(-2)^n}$。檢查：${y_2=y_1+6y_0=6}$，公式給 ${\frac{18+12}5=6}$。

    **答案**：生成函數 ${\frac{1-t}{1-t-6t^2}}$；${y_n=\frac{2\cdot3^n+3(-2)^n}{5}}$。

</div>

<div id="ex-105-q5"></div>

!!! example "105 Q5（10）"
    <div class="en-q" markdown="1">

    5\. (10) Let the sequence of numbers $g_0,g_1,\dots,g_n,\dots$ be defined by $g_0=0$, $g_1=1$, and, for every $n\gt1$, $g_n=g_{n-1}+g_{n-2}$. Solve $g_n$, in terms of $n$, by the method of generating functions.

    </div>

    **這題在問什麼**　$g_n$ 就是 Fibonacci 數列 0, 1, 1, 2, 3, 5, …。要用生成函數的方法（by the method of generating functions）求出 $g_n$ 的公式；只用特徵方程的解法不符合題目要求。

    **怎麼解**

    1. 設 $G(x)=\sum g_nx^n$，遞迴乘 $x^n$、對 $n\ge2$ 加總，解出 $G(x)$。
    2. 分母 $1-x-x^2$ 分解成 ${(1-\alpha x)}{(1-\beta x)}$，$\alpha,\beta$ 是 $r^2=r+1$ 的兩根。
    3. 部分分式，讀出 $g_n$。

    **詳解**　遞迴乘 $x^n$、對 $n\ge2$ 加總：左邊 ${G-g_0-g_1x}={G-x}$；右邊 $\sum g_{n-1}x^n={x\,(G-g_0)}=xG$、$\sum g_{n-2}x^n=x^2G$。所以

    $$G-x=xG+x^2G$$

    移項整理：

    $$G(x)=\frac{x}{1-x-x^2}$$

    **分解分母**：令 $\alpha=\frac{1+\sqrt5}2$、$\beta=\frac{1-\sqrt5}2$，它們滿足 ${\alpha+\beta}=1$、$\alpha\beta=-1$，所以

    $$\begin{aligned}&(1-\alpha x)(1-\beta x)\\&=1-(\alpha+\beta)x+\alpha\beta x^2\\&=1-x-x^2\end{aligned}$$

    **部分分式**：$\frac{x}{(1-\alpha x)(1-\beta x)}=\frac{A}{1-\alpha x}+\frac{B}{1-\beta x}$，也就是 $x={A(1-\beta x)+B(1-\alpha x)}$。代 $x=\frac1\alpha$：$\frac1\alpha=A\cdot\frac{\alpha-\beta}{\alpha}$，$A=\frac1{\alpha-\beta}=\frac1{\sqrt5}$；代 $x=\frac1\beta$，同理 $B=\frac1{\beta-\alpha}=-\frac1{\sqrt5}$。

    $$g_n=\frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^n-\left(\frac{1-\sqrt5}{2}\right)^n\right]$$

    **答案**：$G(x)=\dfrac{x}{1-x-x^2}$；$g_n=\dfrac1{\sqrt5}{\left(\alpha^n-\beta^n\right)}$，$\alpha,\beta=\dfrac{1\pm\sqrt5}2$。

<div class="vq" data-qid="v-105-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q5.** 同樣是 Fibonacci 型的遞迴，初始值換成 2、1（這個數列叫 Lucas 數）。

<div class="en-q" markdown="1">

Let the sequence of numbers ${h_0,h_1,\dots,h_n,\dots}$ be defined by ${h_0=2}$, ${h_1=1}$, and, for every ${n\gt1}$, ${h_n=h_{n-1}+h_{n-2}}$. Solve $h_n$, in terms of $n$, by the method of generating functions.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣：令 $H(x)$，用遞迴式解出 ${H(x)=\frac{2-x}{1-x-x^2}}$，分母分解成 ${(1-\alpha x)(1-\beta x)}$，再部分分式。

    **詳解**　${n\ge2}$ 的遞迴式乘 $x^n$ 加起來：

    $$H(x)-2-x=x\bigl(H(x)-2\bigr)+x^2H(x)$$

    $$H(x)=\frac{2-x}{1-x-x^2}$$

    ${1-x-x^2=(1-\alpha x)(1-\beta x)}$，其中 ${\alpha+\beta=1}$、${\alpha\beta=-1}$，${\alpha,\beta=\frac{1\pm\sqrt5}2}$。設

    $$\frac{2-x}{(1-\alpha x)(1-\beta x)}=\frac{P}{1-\alpha x}+\frac{Q}{1-\beta x}$$

    ${2-x=P(1-\beta x)+Q(1-\alpha x)}$：常數項 ${P+Q=2}$，$x$ 項 ${P\beta+Q\alpha=1}$。${P=Q=1}$ 剛好符合（${\alpha+\beta=1}$）。

    所以 ${H(x)=\frac1{1-\alpha x}+\frac1{1-\beta x}}$，${h_n=\alpha^n+\beta^n}$。檢查 ${n=2}$：

    $$h_2=\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta=1+2=3=h_1+h_0$$

    **答案**：${H(x)=\frac{2-x}{1-x-x^2}}$，${h_n=\alpha^n+\beta^n}$，${\alpha,\beta=\frac{1\pm\sqrt5}2}$。

</div>

### 3.4 整數分割的生成函數 {#u3-part}

103 年考過一題 8%：寫出「每個加數最多出現兩次」的整數分割生成函數。整數分割在 [Stirling 數那節](#u1-stirling)最後出現過（球相同、箱子也相同），這裡換成生成函數的寫法，任何限制都能套。

#### 為什麼「每種大小的加數」各寫一個因子？

把 4 寫成正整數的和、不計順序，有 5 種：4、3＋1、2＋2、2＋1＋1、1＋1＋1＋1。

換個角度看：一種分割就是決定「**用幾個 1、幾個 2、幾個 3……**」。所以每種大小的加數寫一個因子，$x$ 的次方代表那種加數**總共貢獻多少**：

| 加數 | 可以用幾個 | 因子 |
|---|---|---|
| 1 | 0、1、2、…個 | $1+x+x^2+\cdots=\dfrac1{1-x}$ |
| 2 | 0、1、2、…個（每個貢獻 2） | $1+x^2+x^4+\cdots=\dfrac1{1-x^2}$ |
| 3 | 每個貢獻 3 | $1+x^3+x^6+\cdots=\dfrac1{1-x^3}$ |
| k | 每個貢獻 k | $\dfrac1{1-x^k}$ |

全部乘起來，$x^n$ 的係數就是 n 的分割數：

$$P(x)=\prod_{k=1}^{\infty}\frac{1}{1-x^k}$$

**驗算 $n=4$**：乘開時，每個因子各挑一項，次方加起來是 4 的挑法：

| 挑法（1 的因子・2 的因子・3 的因子・4 的因子） | 對應的分割 |
|---|---|
| $x^4\cdot1\cdot1\cdot1$ | 1＋1＋1＋1 |
| $x^2\cdot x^2\cdot1\cdot1$ | 2＋1＋1 |
| $1\cdot x^4\cdot1\cdot1$ | 2＋2 |
| $x^1\cdot1\cdot x^3\cdot1$ | 3＋1 |
| $1\cdot1\cdot1\cdot x^4$ | 4 |

共 5 種 ✓。算 $x^n$ 的係數時，只有 $k\le n$ 的因子有用（$k\gt n$ 的因子只能挑 1）。

#### 各種限制怎麼改因子

| 限制 | 每個因子 | 生成函數 |
|---|---|---|
| 不限 | $1+x^k+x^{2k}+\cdots$ | $\prod\dfrac1{1-x^k}$ |
| 加數都不一樣（distinct） | $1+x^k$（k 最多用一次） | $\prod{(1+x^k)}$ |
| 加數都是奇數 | 只留 k 是奇數的因子 | $\prod\dfrac1{1-x^{2k-1}}$ |
| 每個加數最多用兩次 | $1+x^k+x^{2k}$ | $\prod{(1+x^k+x^{2k})}$ |
| 加數最大是 m | 只乘到 $k=m$ | $\prod_{k=1}^{m}\dfrac1{1-x^k}$ |

**有用的化簡**：$1+x^k+x^{2k}=\dfrac{1-x^{3k}}{1-x^k}$（有限等比級數），$1+x^k=\dfrac{1-x^{2k}}{1-x^k}$。

**Euler 的定理：「加數都不一樣」和「加數都是奇數」的分割一樣多。**

$$\begin{aligned}&\prod_{k\ge1}(1+x^k)=\prod_{k\ge1}\frac{1-x^{2k}}{1-x^k}\\&=\frac{(1-x^2)(1-x^4)(1-x^6)\cdots}{(1-x)(1-x^2)(1-x^3)\cdots}\\&=\frac{1}{(1-x)(1-x^3)(1-x^5)\cdots}\end{aligned}$$

分子的偶數次方跟分母的偶數次方全部消掉，只剩分母的奇數次方，正好是「加數都是奇數」的生成函數。例：6 的分割，加數都不一樣的有 6、5＋1、4＋2、3＋2＋1，加數都是奇數的有 5＋1、3＋3、3＋1＋1＋1、1＋1＋1＋1＋1＋1，各 4 種 ✓。

<div id="ex-103-q6"></div>

!!! example "103 Q6（8%）"
    <div class="en-q" markdown="1">

    6\. [8%] Consider the number of the partitions of a positive integer into positive summands without regard to order. For example, 4 = 1+1+1+1 = 1+1+2 = 2+2 = 1+3, so the integer 4 has five partitions. Find the generating function for the number of the partitions of a positive integer $n$ into positive summands where each summand appears at most twice in each of the partitions. Please express your generating function in a closed form and indicate how to find the number of the partitions of $n$ from your generating function.

    </div>

    **這題在問什麼**　前兩句先定義整數分割（partition）：把正整數寫成正整數的和（positive summands），不計順序（without regard to order）。例子說 4 有五種分割：4 本身，以及 1＋1＋1＋1、1＋1＋2、2＋2、1＋3。

    題目要的是「**每個加數在一種分割裡最多出現兩次**」（each summand appears at most twice）的分割數的生成函數，並交代兩件事：

    - **closed form**：寫成乘積或分式的封閉形式，不能只寫展開後的級數。
    - **indicate how to find the number**：說明怎麼從生成函數讀出 $n$ 的分割數。

    **怎麼解**

    1. 每種大小的加數 $k$ 寫一個因子：$k$ 用 0、1、2 次 → $1+x^k+x^{2k}$。
    2. 所有 $k$ 乘起來，用有限等比級數寫成 $\frac{1-x^{3k}}{1-x^k}$。
    3. 說明：$n$ 的分割數是 $x^n$ 的係數，只需要乘 $k=1$ 到 $n$ 的因子。

    **詳解**　**生成函數**：每個加數 k 可以用 0、1、2 次，因子是 $1+x^k+x^{2k}$：

    $$\begin{aligned}G(x)&=\prod_{k=1}^{\infty}(1+x^k+x^{2k})\\&=\prod_{k=1}^{\infty}\frac{1-x^{3k}}{1-x^k}\end{aligned}$$

    **再化簡（加分）**：分子的 $1-x^{3k}$ 跟分母 k 是 3 的倍數的因子消掉，只剩分母裡 k **不是 3 的倍數**的因子：

    $$G(x)=\prod_{3\nmid k}\frac{1}{1-x^k}$$

    也就是 $k=1,2,4,5,7,\dots$ 這些因子乘起來。

    意思是：「每個加數最多用兩次」的分割數，等於「加數都不是 3 的倍數」的分割數（跟 Euler 定理同一個道理）。

    **怎麼得到 n 的分割數**：n 的分割數就是 $G(x)$ 展開後 $x^n$ 的係數；只需要乘 $k=1$ 到 $n$ 的因子。

<div class="vq" data-qid="v-103-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q6.** 同樣是整數分割的生成函數，條件換成「每個加數都是奇數」。

<div class="en-q" markdown="1">

Find the generating function for the number of the partitions of a positive integer $n$ into positive summands where every summand is odd (a summand may appear any number of times). Then find the number of such partitions of 10.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每一個可以用的加數 $k$（奇數）寫一個因式：$k$ 用 0 次、1 次、2 次……，就是 ${1+x^k+x^{2k}+\cdots=\frac{1}{1-x^k}}$。偶數不能用，就不寫它的因式。

    **詳解**

    $$P(x)=\prod_{k\text{ odd}}\frac{1}{1-x^k}=\frac{1}{(1-x)(1-x^3)(1-x^5)(1-x^7)\cdots}$$

    10 的奇數分割，照最大的加數列出來：

    - 最大是 9：9＋1。
    - 最大是 7：7＋3、7＋1＋1＋1。
    - 最大是 5：5＋5、5＋3＋1＋1、5＋1＋1＋1＋1＋1。
    - 最大是 3：3＋3＋3＋1、3＋3＋1＋1＋1＋1、3＋七個 1。
    - 全部是 1：十個 1。

    一共 ${1+2+3+3+1=10}$ 種。剛好跟「10 拆成不同加數」的分割一樣多，這是 Euler 的定理：拆成奇數的分割數，等於拆成不同加數的分割數。

    **答案**：${P(x)=\prod_{k\text{ odd}}\frac1{1-x^k}}$；10 的奇數分割有 10 種。

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 5 寫成「加數都不一樣」的正整數和，不計順序，有幾種？

1. 2
2. 3
3. 5
4. 7

??? quiz "看解析"
    **B. 3**：5、4＋1、3＋2。

    用 Euler 定理對答案：加數都是奇數的有 5、3＋1＋1、1＋1＋1＋1＋1，也是 3 種。D 的 7 是不加限制的分割數 $p(5)$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 「加數最大是 3」的整數分割，生成函數是？

1. $\dfrac{1}{(1-x)^3}$
2. ${(1+x)}{(1+x^2)}{(1+x^3)}$
3. $\dfrac{1}{ {(1-x)}{(1-x^2)}{(1-x^3)}}$
4. $\dfrac{1}{1-x^3}$

??? quiz "看解析"
    **C**。只能用 1、2、3 三種加數，每種不限次數。A 是「三種東西不限個數」的重複組合（三種東西沒有大小之分）；B 是每種最多用一次。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 為什麼分割的生成函數裡，加數 2 的因子是 $1+x^2+x^4+\cdots$，而不是 $1+x+x^2+\cdots$？

1. $x$ 的次方代表「總和」，用 j 個 2 貢獻的是 $2j$
2. 因為 2 是偶數
3. 因為 2 最多只能用兩次
4. 兩種寫法都對

??? quiz "看解析"
    **A**。乘開後 $x$ 的次方要加起來等於 n，所以每個因子的次方要寫「這種加數總共貢獻多少」。用 j 個 2，總和多 $2j$，所以是 $x^{2j}$。

</div>

**W-1.** 用生成函數說明：n 寫成「每個加數最多用兩次」的分割數，等於 n 寫成「加數都不是 3 的倍數」的分割數。再用 $n=5$ 列出兩邊驗證。

??? quiz "看參考答案"
    **生成函數相等**：

    $$\begin{aligned}&\prod_{k\ge1}(1+x^k+x^{2k})\\&=\prod_{k\ge1}\frac{1-x^{3k}}{1-x^k}\\&=\frac{(1-x^3)(1-x^6)\cdots}{(1-x)(1-x^2)(1-x^3)\cdots}\\&=\prod_{3\nmid k}\frac1{1-x^k}\end{aligned}$$

    左邊是「每個加數最多兩次」，右邊是「加數不是 3 的倍數」。兩個生成函數一樣，每一項的係數就一樣。

    **n＝5 列出來（各 5 種）**：

    - 每個加數最多兩次：5、4＋1、3＋2、3＋1＋1、2＋2＋1（2＋1＋1＋1 和 1＋1＋1＋1＋1 的 1 太多）
    - 加數不是 3 的倍數：5、4＋1、2＋2＋1、2＋1＋1＋1、1＋1＋1＋1＋1

### 3.5 觀念小考 {#u3-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="1" markdown="1">

**C-1.** $\frac{1}{(1-x)^3}$ 的 $x^4$ 係數是多少？

1. 15
2. 10
3. 20
4. 35

??? quiz "看解析"
    **A. 15**。$\frac1{(1-x)^k}$ 的 $x^n$ 係數是 $\binom{n+k-1}{n}=\binom{6}{4}=15$：3 種東西可重複選 4 個（星星與隔板）。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 下面哪一題應該用 EGF（指數生成函數）？

1. 買 10 顆糖，有 3 種口味
2. 10 顆相同的球放進 3 個箱子
3. $x_1+x_2+x_3=10$ 的非負整數解
4. 長度 10、由 a、b、c 組成、a 出現偶數次的字串

??? quiz "看解析"
    **D**。字串的字母有順序：一樣的組成（例如 2 個 a、8 個 b）可以排出很多種字串，EGF 的 $\frac{x^k}{k!}$ 剛好把這件事算進去。A、B、C 都只在乎「各拿幾個」，用 OGF。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** $\frac{1}{ {(1-x)}{(1-2x)}}$ 的 $x^5$ 係數是多少？

1. 63
2. 31
3. 32
4. 64

??? quiz "看解析"
    **A. 63**。兩種做法：

    - **乘 $\frac1{1-x}$ 是取前綴和**：$\frac1{1-2x}$ 的係數是 $1,2,4,8,16,32$，加起來 63。
    - **部分分式**：$\frac{2}{1-2x}-\frac{1}{1-x}$，係數 $2^{n+1}-1=63$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** $\frac{1}{ {(1-2x)}{(1-3x)}}=\frac{A}{1-2x}+\frac{B}{1-3x}$，$A$ 是多少？

1. 2
2. −2
3. 3
4. −3

??? quiz "看解析"
    **B. −2**。${1=A{(1-3x)}+B{(1-2x)}}$，代 $x=\frac12$ 讓 B 那項消失：$1=A\cdot{(-\frac12)}$，$A=-2$。（B ＝ 3，係數 $3^{n+1}-2^{n+1}$。）

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** $\frac{x^3}{1-x}$ 的 $x^n$ 係數是？

1. 永遠是 1
2. $n-3$
3. $n\ge3$ 時是 1，否則是 0
4. $\binom{n}{3}$

??? quiz "看解析"
    **C**。$\frac1{1-x}=1+x+x^2+\cdots$，乘 $x^3$ 整個往後移 3 格：$x^3+x^4+\cdots$，前面 3 項（$x^0,x^1,x^2$）是 0。

</div>

**W-1.** 求 $\frac{x-2x^2}{(1-x)^3}$ 的 $x^6$ 係數。

??? quiz "看參考答案"
    - **$\frac{x}{(1-x)^3}$（21）**：往後移 1 格 → $\frac1{(1-x)^3}$ 的 $x^5$ 係數 $\binom{7}{2}=21$。
    - **$\frac{-2x^2}{(1-x)^3}$（−30）**：往後移 2 格 → $-2\times\binom{6}{2}=-2\times15=-30$。

    $21-30=$ **−9**。

**W-2.** 用生成函數解 $a_n=5a_{n-1}-6a_{n-2}$（$n\ge2$），$a_0=1$、$a_1=4$。

??? quiz "看參考答案"
    1. **列方程式**：$A(x)=\sum a_nx^n$。$A-a_0-a_1x=5x{(A-a_0)}-6x^2A$，代入初始值：$A{(1-5x+6x^2)}=1+4x-5x=1-x$。
    2. **分母分解**：${1-5x+6x^2={(1-2x)}{(1-3x)}}$，所以 $A=\frac{1-x}{ {(1-2x)}{(1-3x)}}$。
    3. **部分分式**：$1-x=\alpha{(1-3x)}+\beta{(1-2x)}$。$x=\frac12$：$\frac12=-\frac12\alpha$，$\alpha=-1$；$x=\frac13$：$\frac23=\frac13\beta$，$\beta=2$。
    4. **答案**：$a_n=2\cdot3^n-2^n$。驗算 $a_0=1$、$a_1=6-2=4$ ✓、$a_2=18-4=14=5\times4-6\times1$ ✓。

### 3.6 考古題變化題 {#u3-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [114 Q7](#ex-114-q7)・改條件）買 $n$ 盒肉（豬、雞、牛），牛肉必須是偶數盒、雞肉最多 2 盒。(a) 寫出生成函數 (b) $n=10$ 時有幾種買法？

??? quiz "看完整解答"
    - **跟原題差在哪**：多了「雞肉最多 2 盒」，雞肉的因子從 $\frac{1}{1-x}$ 變成只有三項的 $1+x+x^2$。
    - **(a)**：$A(x)=\frac{1}{1-x}\cdot{(1+x+x^2)}\cdot\frac{1}{1-x^2}$（依序是豬、雞、牛）。
    - **(b) 直接數**：雞肉 $c=0,1,2$ 盒時，剩 $10-c$ 盒給豬和牛；牛是偶數 $2k\le10-c$，有 $\lfloor\frac{10-c}{2}\rfloor+1$ 種（豬就是剩下的）：$6+5+5=16$。
    - **答案**：(b) **16**。

    我用程式把所有買法列出來數過，也把生成函數展開到 $x^{12}$ 比對過，都一樣。


**考古變化 2.**（改自 [112 Q5](#ex-112-q5)・換數列）$a_n=2^n$、$b_n={(-1)^n}$，求卷積 $c_n=\sum_{k=0}^{n}a_kb_{n-k}$ 的一般式。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題三個數列相乘後化成前綴和；這題是兩個等比數列，用部分分式拆開最快。
    - **生成函數相乘**：$C(x)=\frac{1}{1-2x}\cdot\frac{1}{1+x}$。
    - **部分分式**：$\frac{1}{ {(1-2x)}{(1+x)}}=\frac{\alpha}{1-2x}+\frac{\beta}{1+x}$，$1=\alpha{(1+x)}+\beta{(1-2x)}$。代 $x=-1$：$1=3\beta$，$\beta=\frac13$；代 $x=\frac12$：$1=\frac32\alpha$，$\alpha=\frac23$。
    - **答案**：$c_n=\frac23\cdot2^n+\frac13{(-1)^n}=\frac{2^{n+1}+{(-1)^n}}{3}$。
    - **驗算**：$c_0=a_0b_0=1$，公式 $\frac{2+1}{3}=1$ ✓；${c_1=a_0b_1+a_1b_0=-1+2=1}$，公式 $\frac{4-1}{3}=1$ ✓。

    我用程式直接算了 $n\le20$ 的卷積，跟公式一樣。


**考古變化 3.**（改自 [114 Q8](#ex-114-q8)・改條件）隨機的 20 位十進位數字串（每位 0–9，可以有前導 0），0 和 1 都出現**奇數**次的機率是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要「偶數次」用 $\cosh x$；這題要「奇數次」，換成 $\sinh x=\frac{e^x-e^{-x}}{2}$。
    - **指數生成函數**：0 和 1 各用 $\sinh x$，其他 8 個數字用 $e^x$：
      $$\sinh^2x\cdot e^{8x}=\frac{e^{2x}-2+e^{-2x}}{4}\cdot e^{8x}=\frac{e^{10x}-2e^{8x}+e^{6x}}{4}$$
    - **長度 $n$ 的個數**：$\frac{10^n-2\cdot8^n+6^n}{4}$。
    - **答案**：$\dfrac{10^{20}-2\cdot8^{20}+6^{20}}{4\cdot10^{20}}$（約 0.2442）。
    - **小例子驗算**：$n=2$：只有 01、10 兩個，公式 $\frac{100-128+36}{4}=2$ ✓。

    我用程式把 $n\le5$ 的字串全部列出來數過，也用動態規劃算了 $n=20$，都跟公式一樣。


**考古變化 4.**（改自 [111 Q5](#ex-111-q5)・改條件）長度 $n$ 的三進位序列（由 0、1、2 組成）中，0 出現偶數次、1 出現奇數次（2 不限）的有幾個？寫出一般式，並求 $n=26$ 時的機率。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 (b) 三個數字都有限制；這題只限制兩個，沒有限制的 2 用 $e^x$。
    - **指數生成函數**：$\cosh x\cdot\sinh x\cdot e^x=\frac{e^{2x}-e^{-2x}}{4}\cdot e^x=\frac{e^{3x}-e^{-x}}{4}$。
      （$\cosh x\sinh x=\frac{ {(e^x+e^{-x})}{(e^x-e^{-x})}}{4}=\frac{e^{2x}-e^{-2x}}{4}$。）
    - **一般式**：$\frac{3^n-{(-1)^n}}{4}$。
    - **$n=26$**：${(-1)^{26}}=1$，個數 $\frac{3^{26}-1}{4}$，機率 $\frac{3^{26}-1}{4\cdot3^{26}}$（差一點點就是 $\frac14$）。
    - **小例子**：$n=1$：只有「1」，公式 $\frac{3+1}{4}=1$ ✓。

    我用程式把 $n\le10$ 的序列全部列出來數過，跟公式一樣。


**考古變化 5.**（改自 [112 Q6(a)](#ex-112-q6a)・改條件）紅、白、藍、黑旗各有很多面，選 15 面排成一列當信號，黑旗和紅旗都要是偶數面（0 也算偶數），有幾種信號？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題黑旗奇數、紅旗偶數，$\sinh x\cosh x$ 剛好消成很簡單的式子；這題兩個都是偶數，用 $\cosh^2x$，會多一項。
    - **指數生成函數**：$\cosh^2x\cdot e^{2x}=\frac{e^{2x}+2+e^{-2x}}{4}\cdot e^{2x}=\frac{e^{4x}+2e^{2x}+1}{4}$。
    - **取係數**：$\frac{x^n}{n!}$ 的係數是 $\frac{4^n+2\cdot2^n}{4}$（$n\ge1$ 時常數項 $\frac14$ 不影響）。
    - **$n=15$**：$\frac{4^{15}+2^{16}}{4}=4^{14}+2^{14}=268435456+16384=$ **268451840**。

    我用程式（記錄黑旗、紅旗奇偶的動態規劃）算過 $n=15$，答案一樣。


**考古變化 6.**（改自 [107 Q1](#ex-107-q1)・換數字）求 $x^6$ 的係數：(a) $\frac{x^3-2x}{(1-x)^4}+2x^6-1$ (b) $\frac{3}{ {(x-1)}{(x-4)}}$

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣是「平移」和「部分分式」兩個技巧，數字換了；(b) 的分母換成 ${(x-1)}{(x-4)}$。
    - **(a) 拆成三部分**（$\frac{1}{(1-x)^4}$ 的 $x^m$ 係數是 $\binom{m+3}{3}$）：
        - $\frac{x^3}{(1-x)^4}$：往後移 3 格 → 取 $x^3$ 的係數 $\binom63=20$。
        - $\frac{-2x}{(1-x)^4}$：往後移 1 格 → $-2\times\binom83=-2\times56=-112$。
        - $2x^6-1$：$x^6$ 的係數是 2，常數 −1 不影響。
        - 合起來 $20-112+2=$ **−90**。
    - **(b) 部分分式**：$\frac{3}{ {(x-1)}{(x-4)}}=\frac{A}{x-1}+\frac{B}{x-4}$，$3=A{(x-4)}+B{(x-1)}$。代 $x=1$：$A=-1$；代 $x=4$：$B=1$。
        - $\frac{1}{x-a}$ 的 $x^n$ 係數是 $-\frac{1}{a^{n+1}}$，所以係數是 ${(-1)}\cdot{(-1)}+1\cdot\left(-\frac{1}{4^{n+1}}\right)=1-\frac{1}{4^{n+1}}$。
        - $n=6$：$1-\frac{1}{4^7}=$ **$\frac{16383}{16384}$**。
        - 驗算 $n=0$：原式在 $x=0$ 是 $\frac{3}{ {(-1)}{(-4)}}=\frac34$，公式給 $1-\frac14=\frac34$ ✓。

    我用程式把兩個式子展開到 $x^8$ 比對過，答案一樣。


**考古變化 7.**（改自 [103 Q5](#ex-103-q5)・換數字）求 $x^n$ 的係數：(a) ${(1-2x)^{50}}$ (b) $(x^3+x^4+x^5+\cdots)^5$ (c) $\frac{6}{x^2-5x+6}$

??? quiz "看完整解答"
    - **跟原題差在哪**：三小題的技巧跟原題一樣（二項式定理、平移、部分分式），數字和符號換了；(a) 有負號要小心。
    - **(a)**：${(1-2x)^{50}}=\sum_k\binom{50}{k}{(-2x)^k}$，所以係數是 $\binom{50}{n}{(-2)^n}$（$0\le n\le50$，其他是 0）。
    - **(b)**：每個因子提出 $x^3$：${(x^3+x^4+\cdots)^5}=x^{15}\cdot\frac{1}{(1-x)^5}$。$x^n$ 的係數是 $\frac{1}{(1-x)^5}$ 的 $x^{n-15}$ 係數 $\binom{ {(n-15)}+4}{4}=\binom{n-11}{4}$（$n\ge15$；$n\lt 15$ 時是 0）。白話：5 個變數各至少 3、總和 $n$ 的整數解數。
    - **(c)**：${x^2-5x+6={(x-2)}{(x-3)}}$。$\frac{6}{ {(x-2)}{(x-3)}}=\frac{A}{x-2}+\frac{B}{x-3}$，代 $x=2$：$6=-A$，$A=-6$；代 $x=3$：$B=6$。係數是 $-6\cdot\left(-\frac{1}{2^{n+1}}\right)+6\cdot\left(-\frac{1}{3^{n+1}}\right)=\frac{3}{2^n}-\frac{2}{3^n}$。
    - **驗算 (c) 的 $n=0$**：原式在 $x=0$ 是 $\frac66=1$，公式給 $3-2=1$ ✓。

    我用程式把三個式子都展開到 $x^{30}$ 比對過，答案一樣。


**考古變化 8.**（改自 [113 Q10](#ex-113-q10)・換數字）用生成函數解 $a_{n+2}-5a_{n+1}+6a_n=0$，$a_0=2$、$a_1=5$。

??? quiz "看完整解答"
    - **跟原題差在哪**：特徵根換成 2 和 3，初始值也換了；步驟完全一樣。
    - **兩邊乘 $x^{n+2}$ 再加總**：${(A-a_0-a_1x)}-5x{(A-a_0)}+6x^2A=0$。
    - **代初始值**：${(A-2-5x)}-5x{(A-2)}+6x^2A=0$，整理成 $A{(1-5x+6x^2)}=2+5x-10x=2-5x$。
    - **部分分式**：$A=\frac{2-5x}{ {(1-2x)}{(1-3x)}}=\frac{\alpha}{1-2x}+\frac{\beta}{1-3x}$，$2-5x=\alpha{(1-3x)}+\beta{(1-2x)}$。代 $x=\frac12$：$-\frac12=-\frac12\alpha$，$\alpha=1$；代 $x=\frac13$：$\frac13=\frac13\beta$，$\beta=1$。
    - **答案**：$a_n=2^n+3^n$。驗算 $a_1=2+3=5$ ✓、$a_2=5\cdot5-6\cdot2=13=4+9$ ✓。

    我用程式把遞迴算到 $n=24$，跟公式一樣。


**考古變化 9.**（改自 [103 Q6](#ex-103-q6)・改條件）整數分割中，每個加數**最多出現一次**（加數都不同）。(a) 寫出生成函數 (b) 證明這種分割的個數等於「加數都是奇數」的分割數 (c) 列出 $n=8$ 的所有這種分割。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題每個加數最多兩次（因子 $1+x^k+x^{2k}$）；這題最多一次，因子變成 $1+x^k$，就是 Euler 定理本身。
    - **(a)**：$G(x)=\prod_{k\ge1}{(1+x^k)}$。
    - **(b)**：$1+x^k=\frac{1-x^{2k}}{1-x^k}$，所以 $G(x)=\prod_{k\ge1}\frac{1-x^{2k}}{1-x^k}$。分子的 $1-x^{2k}$ 會跟分母裡 $k$ 是偶數的因子消掉，只剩 $\prod_{k\text{ 是奇數}}\frac{1}{1-x^k}$，正好是「加數都是奇數」的生成函數。兩個生成函數相同，每一項係數就相同。∎
    - **(c)**：8、7＋1、6＋2、5＋3、5＋2＋1、4＋3＋1，共 **6** 種。對照「加數都是奇數」的也是 6 種：7＋1、5＋3、5＋1＋1＋1、3＋3＋1＋1、3＋1＋1＋1＋1＋1、八個 1。

    我用程式把 $n\le20$ 的分割全部列出來，兩種分割數都一樣。


### 單元 3 小考 {#u3-quiz}

**3-1.** $x_1+x_2+x_3=10$，$x_1$ 是偶數、$0\le x_2\le3$、$x_3\ge0$，用生成函數寫出式子並求解數。

??? quiz "看答案"
    **式子**：$x_1$ 偶數 → $\frac1{1-x^2}$；$0\le x_2\le3$ → $1+x+x^2+x^3$；$x_3$ 不限 → $\frac1{1-x}$。答案是

    $$\begin{aligned}&[x^{10}]\ \frac{1}{1-x^2}\\&\quad\cdot(1+x+x^2+x^3)\cdot\frac{1}{1-x}\end{aligned}$$

    **求係數**（直接數比展開快）：$x_1$ 決定後，$x_2$ 可以是 0 到 $\min(3,\,10-x_1)$，$x_3$ 就是剩下的，所以有 $\min(3,10-x_1)+1$ 種。

    | $x_1$ | 0 | 2 | 4 | 6 | 8 | 10 |
    |---|---|---|---|---|---|---|
    | $x_2$ 的選法 | 4 | 4 | 4 | 4 | 3（0–2） | 1（0） |

    $4+4+4+4+3+1=$ **20**。

**3-2.** 長度 $n$ 的四進位字串（0–3）中，0 出現偶數次且 1 出現奇數次的有幾個？

??? quiz "看答案"
    0 用 $\cosh x$（偶數次）、1 用 $\sinh x$（奇數次）、2 和 3 各用 $e^x$：

    $$\begin{aligned}&\cosh x\sinh x\cdot e^{2x}\\&=\frac{e^{2x}-e^{-2x}}{4}\cdot e^{2x}\\&=\frac{e^{4x}-1}{4}\end{aligned}$$

    $\frac{x^n}{n!}$ 的係數：$e^{4x}$ 給 $\frac{4^n}{4}$；$-\frac14$ 是常數，只在 $n=0$ 有。所以 $n\ge1$ 時有 **$4^{n-1}$** 個（$n=1$：只有「1」一個 ✓）。

**3-3.** $\frac{1}{(1-x)^3}$ 中 $x^n$ 的係數？

??? quiz "看答案"
    $\frac1{(1-x)^3}={(1+x+x^2+\cdots)^3}$：三個因子各挑一個次方、加起來是 $n$ ＝ 3 種東西可重複選 $n$ 個 ＝ $n$ 顆星、2 根隔板：

    $$\binom{n+2}{2}=\frac{(n+2)(n+1)}{2}$$

    檢查 $n=1$：$x$ 可以來自三個因子中的任一個，3 種，$\binom32=3$ ✓。

**3-4.** 用生成函數解 $a_n=5a_{n-1}-6a_{n-2}$，$a_0=1$、$a_1=4$。

??? quiz "看答案"
    設 $A(x)=\sum_{n\ge0}a_nx^n$。遞迴對 $n\ge2$ 成立，兩邊乘 $x^n$ 再對 $n\ge2$ 加總：

    - 左邊：$\sum_{n\ge2}a_nx^n=A-a_0-a_1x=A-1-4x$
    - $5\sum_{n\ge2}a_{n-1}x^n=5x\sum_{n\ge1}a_nx^n=5x{(A-1)}$
    - $6\sum_{n\ge2}a_{n-2}x^n=6x^2A$

    所以 ${A-1-4x=5x{(A-1)}-6x^2A}$，整理：$A{(1-5x+6x^2)}=1-x$，

    $$A=\frac{1-x}{(1-2x)(1-3x)}$$

    **部分分式**：令 $1-x=\alpha{(1-3x)}+\beta{(1-2x)}$。代 $x=\frac12$：$\frac12=-\frac12\alpha$，$\alpha=-1$；代 $x=\frac13$：$\frac23=\frac13\beta$，$\beta=2$。

    $A=\frac{-1}{1-2x}+\frac{2}{1-3x}$，每一項用 $\frac1{1-ax}=\sum a^nx^n$ 展開：**$a_n=2\cdot3^n-2^n$**。

    驗算 $a_1=6-2=4$ ✓、$a_2=18-4=14=5\times4-6\times1$ ✓。

## 單元 4：遞迴關係 {#u4}

!!! key "一句話重點"
    **建立遞迴**：看「最後一步」有幾種可能。**解遞迴**：特徵方程求根，再用初始值解係數。

### 4.0 觀念課：把大問題拆成小問題 {#u4-0}

#### 從爬樓梯開始

每次可以走 1 階或 2 階，爬 4 階有幾種走法？全部列出來：

1+1+1+1、1+1+2、1+2+1、2+1+1、2+2，共 **5 種**。

換一個角度：**看最後一步**。

- 最後一步走 1 階 → 前面是「爬 3 階」的任何走法，有 3 種（111、12、21）
- 最後一步走 2 階 → 前面是「爬 2 階」的任何走法，有 2 種（11、2）

$3+2=5$ ✓。所以 $a_n=a_{n-1}+a_{n-2}$。

| $n$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $a_n$ | 1 | 2 | 3 | 5 | 8 |

**建立遞迴的三步驟**：

1. 定義清楚 $a_n$ 是什麼（「長度 $n$ 的……有幾個」）。
2. 依「最後一步（或第一步）」分類，每一類對應一個較小的 $a_k$。
3. 寫初始值，**用小的 $n$ 全部列出來驗證**。

#### 為什麼解遞迴要用特徵方程

**為什麼猜 $r^n$**：看爬樓梯數列相鄰兩項的比：$\frac21=2$、$\frac32=1.5$、$\frac53\approx1.67$、$\frac85=1.6$、$\frac{13}8=1.625$……越來越接近 1.618。每一項大約是前一項的固定倍數，這就是**等比數列**的樣子，所以猜 $a_n=r^n$，看看 $r$ 要是多少。

**代進去**：$r^n=r^{n-1}+r^{n-2}$。兩邊同除以 $r^{n-2}$（$r\ne0$），次方全部降下來：
$$r^2=r+1$$
這就是**特徵方程**。寫法的規律：$a_n$ 換成 $r^2$、$a_{n-1}$ 換成 $r$、$a_{n-2}$ 換成 1。它的兩個根是 $\frac{1\pm\sqrt5}{2}\approx1.618,\ -0.618$，正好解釋了上面那個比值。

**兩個根為什麼可以加在一起**：設 $r_1$、$r_2$ 都是根，把 $a_n=Ar_1^n+Br_2^n$ 代進遞迴的右邊：
$$\begin{aligned}&a_{n-1}+a_{n-2}\\&=A\,(r_1^{n-1}+r_1^{n-2})\\&\quad+B\,(r_2^{n-1}+r_2^{n-2})\\&=A\,r_1^n+B\,r_2^n=a_n\end{aligned}$$
（第二行用了 $r^2=r+1$ 兩邊乘 $r^{n-2}$ 得到的 $r^{n-1}+r^{n-2}=r^n$。）所以不管 $A$、$B$ 是多少都滿足遞迴，這叫**線性疊加**。

**為什麼這樣就是全部的答案**：二階遞迴只要知道 $a_0$、$a_1$，後面每一項都被決定了。$A$、$B$ 兩個未知數剛好用兩個初始值解出來（兩根不同時一定解得出來）。前兩項對上了、遞迴又一樣，整個數列就一樣。

**完整做一次**：$a_n=3a_{n-1}+4a_{n-2}$，$a_0=2$、$a_1=3$。

1. 特徵方程 $r^2-3r-4=0$，$(r-4)(r+1)=0$，$r=4,-1$。
2. 通解 $a_n=A\cdot4^n+B(-1)^n$。
3. $a_0$：$A+B=2$；$a_1$：$4A-B=3$。相加得 $5A=5$，$A=1$、$B=1$。
4. $a_n=4^n+(-1)^n$。驗算 $a_2=3\times3+4\times2=17=16+1$ ✓。

#### 重根時為什麼要乘 $n$

$a_n=4a_{n-1}-4a_{n-2}$ 的特徵方程是 $(r-2)^2=0$，只有一個根 2。只有 $A\cdot2^n$ 一個式子，配不出兩個初始值，需要第二個解。

試 $n\cdot2^n$，代進右邊的 $4a_{n-1}-4a_{n-2}$：
$$\begin{aligned}&4(n-1)2^{n-1}-4(n-2)2^{n-2}\\&=2(n-1)\cdot2^n-(n-2)\cdot2^n\\&=2^n\,[\,2(n-1)-(n-2)\,]\\&=n\cdot2^n\end{aligned}$$
（第一步用 $4\cdot2^{n-1}=2\cdot2^n$、$4\cdot2^{n-2}=2^n$。）剛好等於左邊的 $a_n=n\cdot2^n$ ✓，所以它也是解。重根時通解是 $(A+Bn)r^n$，兩個係數配兩個初始值。

**直覺**：兩個根很接近時（例如 2 和 2.001），$\frac{r_1^n-r_2^n}{r_1-r_2}$ 也是一個解（兩個解相減再除以常數）；兩根合在一起時，它變成 $n\,r^{n-1}$（就是 $r^n$ 對 $r$ 微分），所以多出來的那個解帶一個 $n$。

#### 右邊多一項（非齊次）：河內塔

$a_n=2a_{n-1}+1$，$a_0=0$（$n$ 個盤子的河內塔步數）。

1. **先找一個特解**（隨便一個滿足遞迴的數列，先不管初始值）：右邊是常數，就猜一個常數數列 $a_n=c$，代進去：$c=2c+1$，$c=-1$。也就是 $-1,-1,-1,\dots$ 滿足 $a_n=2a_{n-1}+1$（$-1=2\times(-1)+1$ ✓）。
2. **加上齊次解**：$a_n=-1+A\cdot2^n$。**為什麼可以這樣加**：任取一個真正的解 $a_n$，令 $d_n=a_n-(-1)=a_n+1$。代進遞迴：$d_n=a_n+1=2a_{n-1}+2=2d_{n-1}$，那個 $+1$ 被消掉了，$d_n$ 滿足齊次的遞迴，所以 $d_n=A\cdot2^n$。也就是說，**任何解都是「特解 ＋ 齊次解」**。
3. **用初始值**：$a_0=0$ → $-1+A=0$，$A=1$，$a_n=2^n-1$。

驗算：0、1、3、7、15 ✓。特解的形式**跟右邊長得像**：右邊是常數就猜常數，是 $n$ 就猜 $An+B$，是 $k^n$ 就猜 $Ak^n$。

!!! trap "常卡住的地方"
    - 初始值要從**題目定義**算，不要硬記。$a_0$ 常常是 1（空的情況算一種）。
    - 求出公式後，一定要代 $n=2$ 或 3，跟遞迴直接算的數字比對。

!!! read "還不懂？看別人怎麼講"
    - **中文文章**：數學傳播〈[線性遞迴關係之求解（上）](https://web.math.sinica.edu.tw/media/pdf/d334/33404.pdf)〉講怎麼建立遞迴；〈[（下）](https://web.math.sinica.edu.tw/media/pdf/d341/34104.pdf)〉講特徵方程、重根和常見的非齊次情況，跟這節的步驟一樣。
    - **影片**：[清大趙啟超・離散數學](https://www.junyiacademy.org/topics/c-nthu-ocw-cid-288) 第 12R–13R 講 Recurrence Relations。

#### 換你試試

**T-1.** 每次可以走 1、2 或 3 階，寫出遞迴與 $a_1,a_2,a_3$，再算 $a_4$。

??? quiz "看答案"
    $a_n=a_{n-1}+a_{n-2}+a_{n-3}$，$a_1=1$、$a_2=2$、$a_3=4$，$a_4=4+2+1=7$。

**T-2.** 解 $a_n=a_{n-1}+2a_{n-2}$，$a_0=2$、$a_1=1$。

??? quiz "看答案"
    $r^2-r-2=0$，$r=2,-1$。$A+B=2$、$2A-B=1$ → $A=B=1$。$a_n=2^n+(-1)^n$。驗算 $a_2=1+4=5$ ✓。

**T-3.** 解 $a_n=3a_{n-1}+2$，$a_0=0$。

??? quiz "看答案"
    特解 $c=3c+2$ → $c=-1$。$a_n=A\cdot3^n-1$，$A=1$。$a_n=3^n-1$（0、2、8、26 ✓）。

### 4.1 建立遞迴：最後一步分類法 {#u4-1}

問自己「長度 $n$ 的東西，最後一塊是什麼？」，每種可能對應一個較短的子問題。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="n 格停車位分兩類。最後一台是機車：佔最後 1 格，前面 n−1 格隨便排，有 a(n−1) 種。最後一台是汽車：佔最後 3 格，有 4 種顏色，前面 n−3 格隨便排，有 4×a(n−3) 種。所以 a(n) = a(n−1) + 4a(n−3)。">
<line class="arw" x1="8" y1="16" x2="270" y2="16"/>
<line class="arw" x1="8" y1="10" x2="8" y2="22"/>
<line class="arw" x1="270" y1="10" x2="270" y2="22"/>
<rect x="117" y="7" width="44" height="18" style="fill:var(--card)"/>
<text x="139" y="16" text-anchor="middle" dominant-baseline="central" class="sm">n 格</text>
<text x="8" y="44" text-anchor="start" dominant-baseline="central" class="sm">最後一台是機車</text>
<rect class="dash" x="8" y="58" width="226" height="40" rx="6"/>
<text x="121" y="78" text-anchor="middle" dominant-baseline="central">前面 n−1 格隨便排</text>
<rect class="fb" x="238" y="58" width="32" height="40" rx="4"/>
<text x="254" y="78" text-anchor="middle" dominant-baseline="central" class="tb">機</text>
<text x="316" y="78" text-anchor="middle" dominant-baseline="central" class="ta">a<tspan font-size="11" dy="4">n−1</tspan></text>
<text x="8" y="122" text-anchor="start" dominant-baseline="central" class="sm">最後一台是汽車（4 種顏色）</text>
<rect class="dash" x="8" y="136" width="162" height="40" rx="6"/>
<text x="89" y="156" text-anchor="middle" dominant-baseline="central">前面 n−3 格</text>
<rect class="fa" x="174" y="136" width="96" height="40" rx="4"/>
<line class="arw-a" x1="206" y1="137" x2="206" y2="145"/>
<line class="arw-a" x1="206" y1="167" x2="206" y2="175"/>
<line class="arw-a" x1="238" y1="137" x2="238" y2="145"/>
<line class="arw-a" x1="238" y1="167" x2="238" y2="175"/>
<text x="222" y="156" text-anchor="middle" dominant-baseline="central" class="ta">汽車</text>
<text x="316" y="156" text-anchor="middle" dominant-baseline="central" class="ta">4a<tspan font-size="11" dy="4">n−3</tspan></text>
</svg>
<figcaption>112 Q7(b)：最後一台是機車 → a<sub>n−1</sub> 種；是汽車（4 種顏色）→ 4a<sub>n−3</sub> 種，兩類加起來</figcaption>
</figure>

<div id="ex-112-q7"></div>

!!! example "112 Q7（20%）"
    <div class="en-q" markdown="1">

    7\. (a) [10%] Find and solve a recurrence relation for the number of ways to park motorcycles and cars in a row of $n$ spaces if each cycle requires one space and each car needs three.

    (b) [10%] Find and solve a recurrence relation for the number of ways to park motorcycles and cars in a row of $n$ spaces if each cycle requires one space, each car needs three, and the cars come in four different colors.

    </div>

    **這題在問什麼**　一排有 $n$ 個停車位，要停機車（motorcycle，題目後面簡稱 cycle）和汽車（car）：機車佔 1 格，汽車佔 3 格。問有幾種停法。

    - **Find and solve**：兩件事都要做。先寫出遞迴式和初始值（find），再解出 $a_n$ 用 $n$ 表示的式子（solve）。
    - 題目沒寫「要停滿」。課本（Grimaldi）同類題的意思是把 $n$ 格剛好停滿，102 Q4 也寫明 use up all the $n$ spaces，所以照停滿來做。
    - 機車都一樣、汽車都一樣，一種停法只看「由左到右是哪種車」。
    - (b) 汽車有 4 種顏色（four different colors），同一個位置停不同顏色的汽車算不同停法。

    **怎麼解**

    1. 看最後一台車（[4.1](#u4-1) 的最後一步分類法）：機車 → 前面 $n-1$ 格任意停滿；汽車 → 前面 $n-3$ 格任意停滿。
    2. 用到 $a_{n-3}$，要給 3 個初始值：不到 3 格只能全停機車，$a_0=a_1=a_2=1$。
    3. 寫特徵方程求解。(a) 的根不好算，寫出通解的樣子；(b) 試出 $r=2$ 再因式分解。

    **詳解**　最後一台是機車 → 前面 $n-1$ 格任意；最後一台是汽車 → 前面 $n-3$ 格任意。

    (a) $a_n={a_{n-1}+a_{n-3}}$，$a_0=a_1=a_2=1$。特徵方程 ${r^3-r^2-1}=0$ 沒有好看的根（試 $r=\pm1$ 都不是），考試寫出遞迴式、初始值和特徵方程，說明 $a_n={c_1r_1^n+c_2r_2^n+c_3r_3^n}$ 即可。（三個根是一個實根 $r_1\approx1.4656$ 和一對長度約 0.826 的複數根；複數根的部分越來越小，所以 n 大時 $a_n\approx{0.6115\times1.4656^n}$。）

    (b) 汽車有 4 色 → $b_n={b_{n-1}+4b_{n-3}}$，$b_0=b_1=b_2=1$。

    特徵方程 ${r^3-r^2-4}=0$，試 $r=2$：${8-4-4}=0$，是根。因式分解 ${(r-2)}{(r^2+r+2)}=0$，另外兩根 $\frac{-1\pm\sqrt7 i}{2}$。

    $b_n=c_1 2^n+c_2\left(\tfrac{-1+\sqrt7i}2\right)^n+c_3\left(\tfrac{-1-\sqrt7i}2\right)^n$，再代 $b_0,b_1,b_2$ 解係數。

    **把係數解出來**：複數根照 [4.2](#u4-2) 的複數根那一列寫成極式。點 ${\left(-\frac12,\frac{\sqrt7}2\right)}$ 的長度 $\rho=\sqrt{\frac14+\frac74}=\sqrt2$，角度 $\theta$ 滿足 $\cos\theta=\frac{-1/2}{\sqrt2}=-\frac{\sqrt2}4$、$\sin\theta=\frac{\sqrt7/2}{\sqrt2}=\frac{\sqrt{14}}4$。通解寫成實數：

    $$b_n=c\cdot2^n+(\sqrt2)^n(A\cos n\theta+B\sin n\theta)$$

    - $n=0$：${c+A}=1$
    - $n=1$：${2c-\frac A2+\frac{\sqrt7}2B}=1$
    - $n=2$：$\cos2\theta=-\frac34$、$\sin2\theta=-\frac{\sqrt7}4$，得 ${4c-\frac{3A}2-\frac{\sqrt7}2B}=1$

    後兩式相加：${6c-2A}=2$；配上 ${c+A}=1$，得 $c=\frac12$、$A=\frac12$，再代回第二式得 $B=\frac{\sqrt7}{14}$：

    $$b_n=2^{n-1}+(\sqrt2)^n\left(\tfrac12\cos n\theta+\tfrac{\sqrt7}{14}\sin n\theta\right)$$

    **另一種寫法（直接數，不用解特徵方程）**：如果停了 $k$ 台汽車，就有 $n-3k$ 台機車，一共 $n-2k$ 台車；從這 $n-2k$ 個位置挑 $k$ 個停汽車，有 $\binom{n-2k}{k}$ 種。所以 $a_n=\sum_{k=0}^{\lfloor n/3\rfloor}\binom{n-2k}{k}$，(b) 每台汽車再乘 4 種顏色，$b_n=\sum_{k=0}^{\lfloor n/3\rfloor}4^k\binom{n-2k}{k}$。特徵根不好算時，這也是一個完整的答案。

<div class="vq" data-qid="v-112-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q7.** 同樣是停車位的遞迴，這次有三種車：1 格、2 格、3 格。

<div class="en-q" markdown="1">

Find a recurrence relation for the number of ways to park motorcycles, compact cars, and buses in a row of $n$ spaces if each motorcycle requires one space, each compact car needs two, and each bus needs three. (Vehicles of the same type are identical, and all $n$ spaces must be used.) Then use it to find the number of ways for ${n=8}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　看最後面停的是什麼車：機車佔最後 1 格，前面 ${n-1}$ 格隨便停，有 $a_{n-1}$ 種；小客車佔最後 2 格，有 $a_{n-2}$ 種；巴士佔最後 3 格，有 $a_{n-3}$ 種。

    **詳解**　${a_n=a_{n-1}+a_{n-2}+a_{n-3}}$（${n\ge4}$）。初始值：

    - ${a_1=1}$：一台機車。
    - ${a_2=2}$：兩台機車，或一台小客車。
    - ${a_3=4}$：三台機車；機車＋小客車、小客車＋機車；一台巴士。

    往下算：

    $$a_4=7,\ a_5=13,\ a_6=24,\ a_7=44,\ a_8=44+24+13=81$$

    特徵方程 ${r^3=r^2+r+1}$ 沒有漂亮的根，所以這題只問 ${n=8}$ 的值。

    **答案**：${a_n=a_{n-1}+a_{n-2}+a_{n-3}}$，${a_1=1}$、${a_2=2}$、${a_3=4}$；${n=8}$ 時有 81 種。

</div>

<div id="ex-102-q4"></div>

!!! example "102 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. [15%] Consider parking motorcycles and compact cars in a row of spaces where each cycle requires one space and each compact needs two. Find and solve a recurrence relation for the number of ways to park motorcycles and compact cars in a row of $n$ spaces (a) [5%] if all cycles are identical in appearance, as are the cars, and we want to use up all the $n$ spaces. (b) [5%] if the motorcycles come in two distinct models and the compact cars come in three different colors, and we want to use up all the $n$ spaces. (c) [5%] if all cycles are identical in appearance and the compact cars come in three different colors, and empty spaces are allowed.

    </div>

    **這題在問什麼**　跟 [112 Q7](#ex-112-q7) 同一個模型，只是汽車換成小型車（compact car），佔 **2 格**；機車（cycle）佔 1 格。每小題都要寫出遞迴式並解出來（find and solve）：

    - (a) 機車都一樣、汽車都一樣（identical in appearance），$n$ 格要停滿（use up all the $n$ spaces）。
    - (b) 機車有 2 種型號（two distinct models）、汽車有 3 種顏色，要停滿。
    - (c) 機車都一樣、汽車有 3 種顏色，**可以留空位**（empty spaces are allowed）。

    **怎麼解**

    1. 看最後一格是什麼（[4.1](#u4-1) 的最後一步分類法）：機車 → 前面 $n-1$ 格；汽車 → 前面 $n-2$ 格。型號、顏色有幾種，就乘幾倍。
    2. (c) 空位也佔 1 格：把「空一格」當成另一種 1 格的東西。
    3. 特徵方程求解，代初始值。

    **詳解**　**(a)** 最後是機車：前面有 $a_{n-1}$ 種停法；最後是汽車：前面有 $a_{n-2}$ 種。

    $a_n={a_{n-1}+a_{n-2}}$，$a_1=1$（只能停一台機車）、$a_2=2$（兩台機車，或一台汽車）。這是 Fibonacci 數往後移一格，$a_n=F_{n+1}$（$F_1=F_2=1$）：

    $$a_n=\frac{\alpha^{n+1}-\beta^{n+1}}{\sqrt5}$$

    其中 $\alpha=\frac{1+\sqrt5}2$、$\beta=\frac{1-\sqrt5}2$（[105 Q5](#ex-105-q5) 用生成函數推過這個公式）。

    **(b)** 最後是機車（2 種型號）：$2a_{n-1}$；最後是汽車（3 種顏色）：$3a_{n-2}$。

    $a_n={2a_{n-1}+3a_{n-2}}$，$a_1=2$、$a_2={2\cdot2+3}=7$（兩台機車有 $2\times2$ 種，或一台汽車有 3 種）。

    特徵方程 ${r^2-2r-3}={(r-3)(r+1)}=0$，$a_n={A\cdot3^n+B(-1)^n}$。為了好算，用 $a_0=1$（0 格只有「什麼都不停」1 種，而且 ${2a_1+3a_0}=7=a_2$，跟遞迴對得上）：

    - $n=0$：${A+B}=1$
    - $n=1$：${3A-B}=2$

    兩式相加 $4A=3$，$A=\frac34$、$B=\frac14$：

    $$a_n=\frac{3^{n+1}+(-1)^n}{4}$$

    **(c)** 最後一格可以是機車（1 種）或空位（1 種），都佔 1 格，合起來 2 種；也可以是汽車（3 種顏色），佔 2 格：

    $a_n={2a_{n-1}+3a_{n-2}}$，$a_1=2$（機車或空）、$a_2=7$（兩格各是機車或空有 4 種，或一台汽車 3 種）。遞迴和初始值都跟 (b) 一樣，所以答案也一樣。

    **答案**：(a) $a_n={a_{n-1}+a_{n-2}}$，$a_1=1$、$a_2=2$，$a_n=F_{n+1}$（上面的公式）；(b)(c) $a_n={2a_{n-1}+3a_{n-2}}$，$a_1=2$、$a_2=7$，$a_n=\dfrac{3^{n+1}+(-1)^n}{4}$。

<div class="vq" data-qid="v-102-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q4.** 同樣是機車 1 格、小型車 2 格，這次兩種車都有好幾種顏色。

<div class="en-q" markdown="1">

Consider parking motorcycles and compact cars in a row of $n$ spaces where each motorcycle requires one space and each compact car needs two. The motorcycles come in three different colors and the compact cars come in four different colors, and we want to use up all the $n$ spaces. Find and solve a recurrence relation for the number of ways $a_n$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　看最後一台車：機車（3 種顏色）佔最後 1 格，有 ${3a_{n-1}}$ 種；小型車（4 種顏色）佔最後 2 格，有 ${4a_{n-2}}$ 種。再解特徵方程。

    **詳解**　${a_n=3a_{n-1}+4a_{n-2}}$（${n\ge2}$），${a_0=1}$（空的一排算一種）、${a_1=3}$。

    特徵方程 ${r^2-3r-4=0}$，${(r-4)(r+1)=0}$，${r=4}$ 或 $-1$。設 ${a_n=A\cdot4^n+B(-1)^n}$：

    - ${a_0=A+B=1}$
    - ${a_1=4A-B=3}$

    ${A=\frac45}$、${B=\frac15}$：

    $$a_n=\frac{4^{n+1}+(-1)^n}{5}$$

    檢查：${a_2=3\cdot3+4\cdot1=13}$，公式給 ${\frac{64+1}5=13}$。

    **答案**：${a_n=3a_{n-1}+4a_{n-2}}$，${a_n=\frac{4^{n+1}+(-1)^n}{5}}$。

</div>

<div id="ex-114-q6"></div>

!!! example "114 Q6（20%）"
    <div class="en-q" markdown="1">

    6\. (a) [10%] Find and solve a recurrence relation for the number of ways to perform two programs P1 and P2 sequently for $n$ seconds if each process of P1 requires one second and P2 needs four seconds.

    (b) [10%] Find and solve a recurrence relation for the number of ways to perform two programs P1 and P2 for $n$ seconds if each process of P1 requires one second and P2 needs four seconds, where the process of P2 for four different tasks and each P2 process with a different task is considered as a different process.

    </div>

    **這題在問什麼**　電腦連續執行 $n$ 秒，一次只跑一個程式，一個接著一個（sequently 是 sequentially 的筆誤）：P1 每跑一次要 1 秒，P2 每跑一次要 4 秒。問有幾種排法把 $n$ 秒排滿，要寫出遞迴並解出來。

    - (b) P2 可以做 4 種不同的任務（four different tasks），做不同任務的 P2 算不同的執行，所以每放一次 P2 有 4 種選擇。P1 只有一種。

    **怎麼解**　跟 [112 Q7](#ex-112-q7) 停車位一模一樣，只是 3 換成 4：

    1. 看最後一個程式：P1 → 前面 $n-1$ 秒；P2 → 前面 $n-4$ 秒。
    2. 用到 $a_{n-4}$，要給 4 個初始值 $a_0=a_1=a_2=a_3=1$（不到 4 秒只能全跑 P1）。
    3. 特徵方程的根不好算，寫出通解的樣子；也可以直接數，寫成組合數的和。

    **詳解**　和 112 Q7 一模一樣，只是 3 換成 4：

    (a) $a_n={a_{n-1}+a_{n-4}}$，$a_0=a_1=a_2=a_3=1$。

    (b) $b_n={b_{n-1}+4b_{n-4}}$，$b_0=b_1=b_2=b_3=1$。

    **解**：特徵方程分別是 ${r^4-r^3-1}=0$ 和 ${r^4-r^3-4}=0$。試 $r=\pm1,\pm2,\pm4$ 都不是根，沒有好算的根，寫成 $a_n=\sum_{i=1}^4c_ir_i^n$（$r_i$ 是四個根，$c_i$ 由 4 個初始值決定）。

    **直接數**：如果 P2 跑了 $k$ 次，P1 就跑 $n-4k$ 次，一共 $n-3k$ 個程式；挑哪 $k$ 個是 P2，有 $\binom{n-3k}{k}$ 種。

    - (a) $a_n=\sum_{k=0}^{\lfloor n/4\rfloor}\binom{n-3k}{k}$
    - (b) 每個 P2 再乘 4 種任務：$b_n=\sum_{k=0}^{\lfloor n/4\rfloor}4^k\binom{n-3k}{k}$

    **連續兩年考同一個模型**，116 年很可能換成「1 格與 2 格」或「三種長度」，一定要練熟。

<div class="vq" data-qid="v-114-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q6.** 同樣是兩個程式排滿 $n$ 秒，這次沒有 1 秒的程式：一個要 2 秒、一個要 3 秒。

<div class="en-q" markdown="1">

Find a recurrence relation for the number of ways to perform two programs P1 and P2 sequentially for exactly $n$ seconds if each process of P1 requires two seconds and each process of P2 requires three seconds. Then find the number of ways for ${n=12}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　看最後執行的是哪個程式：P1 佔最後 2 秒，有 $a_{n-2}$ 種；P2 佔最後 3 秒，有 $a_{n-3}$ 種。初始值要小心：1 秒排不滿，${a_1=0}$。

    **詳解**　${a_n=a_{n-2}+a_{n-3}}$（${n\ge3}$），${a_0=1}$、${a_1=0}$、${a_2=1}$。往下算：

    $$a_3=1,\ a_4=1,\ a_5=2,\ a_6=2,\ a_7=3,\ a_8=4$$

    $$a_9=5,\ a_{10}=7,\ a_{11}=9,\ a_{12}=12$$

    直接數也可以：P1 跑 $x$ 次、P2 跑 $y$ 次，${2x+3y=12}$ 的解是 ${(6,0)}$、${(3,2)}$、${(0,4)}$，排順序各有 1、${\binom52=10}$、1 種，合計 12。

    **答案**：${a_n=a_{n-2}+a_{n-3}}$，${a_0=1}$、${a_1=0}$、${a_2=1}$；${n=12}$ 時有 12 種。

</div>

<div id="ex-111-q6"></div>

!!! example "111 Q6（20%）"
    <div class="en-q" markdown="1">

    6\. (a) [10%] For $n\ge1$, let $a_n$ count the number of binary strings of length $n$, where there are no consecutive 0's. Find and solve a recurrence relation for $a_n$.

    (b) [10%] For $n\ge1$, let $b_n$ count the number of binary strings of length $n$, where there are no consecutive 1's and the last bit of the string is 0. Find and solve a recurrence relation for $b_n$.

    </div>

    **這題在問什麼**　binary string 是只由 0 和 1 組成的字串。

    - (a) $a_n$：長度 $n$、**沒有兩個 0 相鄰**（no consecutive 0's）的字串數。例：長度 3 的 010 可以，100 不行。
    - (b) $b_n$：長度 $n$、**沒有兩個 1 相鄰**，而且**最後一位是 0** 的字串數。例：長度 3 有 000、010、100，$b_3=3$。
    - 兩小題都要 find and solve：寫出遞迴和初始值，再解出公式。

    **怎麼解**

    1. 看字串的結尾分類（[4.1](#u4-1) 最後一步分類法）。結尾是 0 時要多看一位，因為倒數第二位受限制。
    2. 用到兩項，要給兩個初始值（$n=1$、$n=2$ 直接數）。
    3. 遞迴跟費氏數列一樣，特徵根 $\frac{1\pm\sqrt5}2$，用費氏數列的公式平移下標。

    **詳解**　(a) 最後一位是 1 → 前面 $n-1$ 位任意合法；最後一位是 0 → 倒數第二位必須是 1，前面 $n-2$ 位任意合法。

    $a_n={a_{n-1}+a_{n-2}}$，$a_1=2$、$a_2=3$。這是費氏數列：$a_n=F_{n+2}$。（費氏數列 $F_1=F_2=1$、$F_3=2$、$F_4=3$、$F_5=5$……；$a_1=2=F_3$、$a_2=3=F_4$，遞迴又一樣，所以每一項都剛好往後錯兩格。）

    求解：特徵根 $\frac{1\pm\sqrt5}{2}$。費氏數列的公式是 $F_m=\frac{1}{\sqrt5}\left(\varphi^m-\psi^m\right)$（$\varphi=\frac{1+\sqrt5}2$、$\psi=\frac{1-\sqrt5}2$，用 $F_1=F_2=1$ 解出係數），把 $m$ 換成 $n+2$：$a_n=\frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^{n+2}-\left(\frac{1-\sqrt5}{2}\right)^{n+2}\right]$。

    (b) 最後一位固定是 0，前 $n-1$ 位只要沒有連續 1。把 0 和 1 對調，就是 (a) 長度 $n-1$ 的情形，所以 $b_n=F_{n+1}$（(a) 的 $F_{n+2}$ 把 $n$ 換成 $n-1$），遞迴 $b_n={b_{n-1}+b_{n-2}}$，$b_1=1$、$b_2=2$。

    **(b) 的遞迴直接從結尾看**：最後一位是 0。倒數第二位是 0 → 前 $n-1$ 位本身就是「沒有連續 1、結尾是 0」的字串，有 $b_{n-1}$ 個；倒數第二位是 1 → 倒數第三位一定是 0，前 $n-2$ 位是「沒有連續 1、結尾是 0」的字串，有 $b_{n-2}$ 個。

    **(b) 的公式**：$b_n=F_{n+1}$，所以 $b_n=\frac1{\sqrt5}\left[\left(\frac{1+\sqrt5}2\right)^{n+1}-\left(\frac{1-\sqrt5}2\right)^{n+1}\right]$。

<div class="vq" data-qid="v-111-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q6.** 同樣是「沒有連續兩個 0」的字串，換成三進位（0、1、2）。

<div class="en-q" markdown="1">

(a) For ${n\ge1}$, let $a_n$ count the number of ternary strings (using the digits 0, 1, 2) of length $n$, where there are no consecutive 0's. Find and solve a recurrence relation for $a_n$.

(b) Find $a_6$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　看最後一個字元：是 1 或 2，前面 ${n-1}$ 個只要符合條件就好，有 ${2a_{n-1}}$ 種；是 0，倒數第二個一定是 1 或 2，再往前 ${n-2}$ 個符合條件就好，有 ${2a_{n-2}}$ 種。

    **詳解**　(a) ${a_n=2a_{n-1}+2a_{n-2}}$（${n\ge3}$），${a_1=3}$、${a_2=8}$（9 個裡扣掉 00）。補上 ${a_0=1}$ 也符合 ${a_2=2a_1+2a_0}$。

    特徵方程 ${r^2-2r-2=0}$，${r=1\pm\sqrt3}$。設 ${a_n=A(1+\sqrt3)^n+B(1-\sqrt3)^n}$，用 ${a_0=1}$、${a_1=3}$：${A+B=1}$，${(A+B)+\sqrt3(A-B)=3}$，所以 ${A-B=\frac2{\sqrt3}}$：

    $$a_n=\frac{(2+\sqrt3)(1+\sqrt3)^n-(2-\sqrt3)(1-\sqrt3)^n}{2\sqrt3}$$

    (b) 用遞迴算比較快：${a_3=22}$、${a_4=60}$、${a_5=164}$、${a_6=448}$。

    **答案**：(a) ${a_n=2a_{n-1}+2a_{n-2}}$，解如上；(b) ${a_6=448}$。

</div>

#### 用「字」拼成的字串：看最後一個字

$\Sigma=\{0,1\}$ 是字母表，$\Sigma^*$ 是所有 0/1 字串（包含空字串）。給一個字串的集合 $A$（裡面的字串叫「字」），$A^*$ 是**把 $A$ 的字任意接起來**得到的所有字串，接 0 個字就是空字串。

**例子**：$A=\{1,00,10\}$。$1$、$00$、$10$ 接起來是 $10010\in A^*$；單獨一個 $0$ 不在 $A^*$ 裡，因為沒有任何字能拼出它。

**數長度 $n$ 的字串**：用最後一步分類法，看**最後一個字**。

- 最後一個字長度 1（這裡只有「1」）：前面是長度 $n-1$ 的 $A^*$ 字串。
- 最後一個字長度 2（「00」或「10」，2 個）：前面是長度 $n-2$ 的 $A^*$ 字串。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="長度 n 的 A* 字串，照最後一個字分兩類。最後一個字是 1：佔最後 1 格，前面 n−1 格是任意 A* 字串，有 a(n−1) 種。最後一個字是 00 或 10：佔最後 2 格，有 2 種，前面 n−2 格任意，有 2a(n−2) 種。所以 a(n)=a(n−1)+2a(n−2)。">
<line class="arw" x1="8" y1="16" x2="270" y2="16"/>
<line class="arw" x1="8" y1="10" x2="8" y2="22"/>
<line class="arw" x1="270" y1="10" x2="270" y2="22"/>
<rect x="117" y="7" width="44" height="18" style="fill:var(--card)"/>
<text x="139" y="16" text-anchor="middle" dominant-baseline="central" class="sm">n 格</text>
<text x="8" y="44" text-anchor="start" dominant-baseline="central" class="sm">最後一個字是 1</text>
<rect class="dash" x="8" y="58" width="226" height="40" rx="6"/>
<text x="121" y="78" text-anchor="middle" dominant-baseline="central">前面 n−1 格：A* 的字串</text>
<rect class="fb" x="238" y="58" width="32" height="40" rx="4"/>
<text x="254" y="78" text-anchor="middle" dominant-baseline="central" class="tb mono">1</text>
<text x="316" y="78" text-anchor="middle" dominant-baseline="central" class="tb">a<tspan font-size="11" dy="4">n−1</tspan></text>
<text x="8" y="122" text-anchor="start" dominant-baseline="central" class="sm">最後一個字是 00 或 10（2 種）</text>
<rect class="dash" x="8" y="136" width="194" height="40" rx="6"/>
<text x="105" y="156" text-anchor="middle" dominant-baseline="central">前面 n−2 格</text>
<rect class="fa" x="206" y="136" width="64" height="40" rx="4"/>
<line class="arw-a" x1="238" y1="137" x2="238" y2="145"/>
<line class="arw-a" x1="238" y1="167" x2="238" y2="175"/>
<text x="238" y="156" text-anchor="middle" dominant-baseline="central" class="ta mono">00／10</text>
<text x="316" y="156" text-anchor="middle" dominant-baseline="central" class="ta">2a<tspan font-size="11" dy="4">n−2</tspan></text>
</svg>
<figcaption>107 Q3：A 裡有 1 個長度 1 的字、2 個長度 2 的字，所以 a<sub>n</sub>＝a<sub>n−1</sub>＋2a<sub>n−2</sub></figcaption>
</figure>

**要先確認：每個字串只有一種切法**。如果同一個字串能用兩種方法切成字，照「最後一個字」分類就會把它數兩次。$A=\{1,00,10\}$ 從右邊切，每一步都沒得選：

- 最後一個字母是 1：最後一個字一定是「1」（00、10 都以 0 結尾）。
- 最後一個字母是 0：最後一個字一定是倒數兩個字母，倒數第二個是 0 就是「00」、是 1 就是「10」。

所以每個字串最多只有一種切法，分類不會重複。

**反例**：$A=\{0,1,01\}$ 就不行：$01$ 可以切成「0、1」，也可以整個是「01」，照最後一個字分類會數兩次。

<div id="ex-107-q3"></div>

!!! example "107 Q3（20%）"
    <div class="en-q" markdown="1">

    3\. Let $\Sigma=\{0,1\}$ be an alphabet and $A=\{1,00,10\}$ be a subset of $\Sigma^*$.

    (a) [10%] For each integer $n\ge1$, let $a_n$ be the number of strings in $A^*$ of length $n$. Find and solve a recurrence relation for $a_n$.

    (b) [10%] For each integer $n\ge1$, let $b_n$ be the number of strings in $A^*$ which are of length $n$ and exactly divided by 2 when we regard each of the strings as a binary number. Find $b_n$.

    </div>

    **這題在問什麼**　$A$ 有三個字：1、00、10。$A^*$ 是把這些字任意接起來的字串（上面的說明）。

    - (a) $a_n$ ＝ $A^*$ 裡長度 $n$ 的字串個數。求遞迴式並解出來（find and solve）。
    - (b) 把字串當成二進位數，$b_n$ ＝ 長度 $n$、而且能被 2 整除（exactly divided by 2，也就是偶數）的 $A^*$ 字串個數。

    **怎麼解**

    1. 先說明每個字串只有一種切法（從右邊切，每一步都沒得選）。
    2. 看最後一個字：1 → $a_{n-1}$；00 或 10 → $2a_{n-2}$。
    3. (b) 偶數 ＝ 最後一位是 0 ＝ 最後一個字是 00 或 10。

    **詳解**　**(a)** 切法唯一（上面的說明），照最後一個字分類不會重複：

    $a_n={a_{n-1}+2a_{n-2}}$（$n\ge3$），$a_1=1$（1）、$a_2=3$（11、00、10）。

    特徵方程 ${r^2-r-2}={(r-2)(r+1)}=0$，$a_n={A\cdot2^n+B(-1)^n}$。令 $a_0=1$（空字串，而且 ${a_1+2a_0}=3=a_2$ 對得上）：${A+B}=1$、${2A-B}=1$，得 $A=\frac23$、$B=\frac13$：

    $$a_n=\frac{2^{n+1}+(-1)^n}{3}$$

    **(b)** 二進位數是偶數 ⇔ 最後一位是 0 ⇔ 最後一個字是 00 或 10（從右邊切的規則）。前面 $n-2$ 位是任意的 $A^*$ 字串：

    $$b_n=2a_{n-2}=\frac{2^n+2(-1)^n}{3}\quad(n\ge2)$$

    $n=1$ 時只有字串「1」，是奇數，$b_1=0$；公式給 ${(2-2)}/3=0$，也對，所以公式對 $n\ge1$ 都成立。

    如果把 exactly divided by 2 讀成「被 2 整除、但不被 4 整除」，就是二進位結尾 10，只剩最後一個字是「10」的情況：$a_{n-2}=\frac{2^{n-1}+(-1)^n}{3}$（$n\ge2$）。考試時寫清楚你採用的讀法。

    **答案**：(a) $a_n={a_{n-1}+2a_{n-2}}$，$a_n=\dfrac{2^{n+1}+(-1)^n}3$；(b) $b_n=\dfrac{2^n+2(-1)^n}3$。

<div class="vq" data-qid="v-107-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q3.** 同樣是數 $A^*$ 裡的字串，換成 ${A=\{0,10,11\}}$，再問結尾是 1 的有幾個。

<div class="en-q" markdown="1">

Let ${\Sigma=\{0,1\}}$ be an alphabet and ${A=\{0,10,11\}}$ be a subset of $\Sigma^*$.

(a) For each integer ${n\ge1}$, let $a_n$ be the number of strings in $A^*$ of length $n$. Find and solve a recurrence relation for $a_n$.

(b) For each integer ${n\ge1}$, let $c_n$ be the number of strings in $A^*$ which are of length $n$ and represent odd numbers when we regard each of the strings as a binary number. Find $c_n$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 0、10、11 沒有哪一個是另一個的開頭（前綴碼），所以 $A^*$ 裡的字串只有一種拆法，數字串就是數拆法：看最後一個字是 0（1 個字元），還是 10、11（2 個字元）。(b) 二進位是奇數，就是最後一個字元是 1，也就是最後一個字是 11。

    **詳解**　(a) ${a_n=a_{n-1}+2a_{n-2}}$，${a_1=1}$（0）、${a_2=3}$（00、10、11）。特徵方程 ${r^2-r-2=0}$，${r=2}$ 或 $-1$。設 ${a_n=A\cdot2^n+B(-1)^n}$：${2A-B=1}$、${4A+B=3}$，${A=\frac23}$、${B=\frac13}$：

    $$a_n=\frac{2^{n+1}+(-1)^n}{3}$$

    (b) 最後一個字是 11：拿掉它，前面是 $A^*$ 裡長度 ${n-2}$ 的任意字串，所以 ${c_n=a_{n-2}}$（${n\ge3}$），${c_1=0}$、${c_2=1}$。代 (a) 的公式：

    $$c_n=a_{n-2}=\frac{2^{n-1}+(-1)^{n}}{3}$$

    ${n=1,2}$ 時公式給 0、1，也對。

    **答案**：(a) ${a_n=\frac{2^{n+1}+(-1)^n}{3}}$；(b) ${c_n=\frac{2^{n-1}+(-1)^n}{3}}$。

</div>

#### 常見模型：看到題目先對照

用到 $a_{n-1}$ 到 $a_{n-k}$ 的遞迴，要給 **$k$ 個初始值**。

| 題型 | 最後一步怎麼分 | 遞迴 | 初始值 |
|---|---|---|---|
| 每次走 1 或 2 階 | 最後一步走 1 階／2 階 | $a_n=a_{n-1}+a_{n-2}$ | $a_1=1$、$a_2=2$ |
| 1 格和 $k$ 格的東西排滿 $n$ 格，$k$ 格的有 $c$ 種 | 最後一塊是 1 格／$k$ 格 | $a_n=a_{n-1}+c\,a_{n-k}$ | $a_0=\cdots=a_{k-1}=1$ |
| 二進位字串，沒有連續兩個 0 | 結尾是 1／結尾是 10 | $a_n=a_{n-1}+a_{n-2}$ | $a_1=2$、$a_2=3$ |
| 三進位字串，沒有連續兩個 0 | 結尾是 1、2／結尾是 10、20 | $a_n=2a_{n-1}+2a_{n-2}$ | $a_1=3$、$a_2=8$ |
| 河內塔 $n$ 個盤子 | 上面 $n-1$ 個先搬走，搬最大的，再搬回來 | $a_n=2a_{n-1}+1$ | $a_0=0$ |

**為什麼結尾是 0 時要看兩位？** 最後一位是 0，倒數第二位就不能再是 0；拿掉這兩位之後，前面 $n-2$ 位只要合法就好。結尾是 1 就沒有限制，拿掉一位，前面 $n-1$ 位合法即可。

**為什麼 1 格和 $k$ 格的初始值都是 1？** 不到 $k$ 格時，大的東西放不進去，只能全部放 1 格的，剛好 1 種（0 格也算 1 種：什麼都不放）。

### 4.2 解線性齊次遞迴 {#u4-2}

$a_n=c_1a_{n-1}+c_2a_{n-2}$ → 特徵方程 $r^2-c_1r-c_2=0$。

| 根的情況 | 通解 |
|---|---|
| 相異實根 $r_1\ne r_2$ | $A r_1^n+B r_2^n$ |
| 重根 $r$ | $(A+Bn)r^n$ |
| 共軛複數根 $\rho e^{\pm i\theta}$ | $\rho^n(A\cos n\theta+B\sin n\theta)$ |

**複數根那一列怎麼來的**（四步）：

1. **根寫成極式**：根是 $a\pm bi$ 時，把 $a+bi$ 想成平面上的點 $(a,b)$。長度 $\rho=\sqrt{a^2+b^2}$，角度 $\theta$ 滿足 $\cos\theta=\frac a\rho$、$\sin\theta=\frac b\rho$。所以 $a\pm bi=\rho(\cos\theta\pm i\sin\theta)$，常簡寫成 $\rho e^{\pm i\theta}$。
2. **$n$ 次方（De Moivre）**：複數相乘是「長度相乘、角度相加」，所以乘 $n$ 次就是長度 $\rho^n$、角度 $n\theta$：$(a\pm bi)^n=\rho^n(\cos n\theta\pm i\sin n\theta)$。
3. **把虛數消掉**：兩個根的 $n$ 次方都是解，由線性疊加，它們的任何組合也是解：
    - 相加再除以 2：$\frac{(a+bi)^n+(a-bi)^n}{2}=\rho^n\cos n\theta$
    - 相減再除以 $2i$：$\frac{(a+bi)^n-(a-bi)^n}{2i}=\rho^n\sin n\theta$
    - 這兩個都是實數，而且都是解。
4. **通解**：$a_n=\rho^n(A\cos n\theta+B\sin n\theta)$，$A$、$B$ 用兩個初始值解。

**完整做一次**：$a_n=2a_{n-1}-2a_{n-2}$，$a_0=1$、$a_1=2$。

- 特徵方程 $r^2-2r+2=0$，$r=\frac{2\pm\sqrt{4-8}}{2}=1\pm i$。
- 點 $(1,1)$：$\rho=\sqrt{1+1}=\sqrt2$，$\theta=\frac\pi4$（45°）。
- 通解 $a_n=(\sqrt2)^n\left(A\cos\frac{n\pi}4+B\sin\frac{n\pi}4\right)$。
- $a_0=1$：$A=1$。$a_1=2$：$\sqrt2\left(\frac{\sqrt2}2+B\cdot\frac{\sqrt2}2\right)=1+B=2$，$B=1$。
- 答案 $a_n=(\sqrt2)^n\left(\cos\frac{n\pi}4+\sin\frac{n\pi}4\right)$。
- 驗算：遞迴給 $a_2=2\times2-2\times1=2$，公式 $2\left(\cos\frac\pi2+\sin\frac\pi2\right)=2$ ✓；$a_4=-4$，公式 $4(\cos\pi+\sin\pi)=-4$ ✓。

<div id="ex-113-q9"></div>

!!! example "113 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. [10%] Solve the recurrence relation, ${a_{n+2}+a_n}=0$, $n\ge0$, $a_0=1$, $a_1=5$.

    </div>

    **這題在問什麼**　數列滿足 $a_{n+2}=-a_n$：每隔一項就變號。起頭是 $a_0=1$、$a_1=5$。Solve 就是寫出 $a_n$ 用 $n$ 表示的公式。

    **怎麼解**

    1. 特徵方程 ${r^2+1}=0$，根是複數 $\pm i$。
    2. 照 [4.2](#u4-2) 的複數根那一列寫通解：先找長度 $\rho$ 和角度 $\theta$。
    3. 代 $n=0$、$n=1$ 解出兩個係數。

    **詳解**　特徵方程 ${r^2+1}=0$，$r=\pm i$。$i$ 是平面上的點 ${(0,1)}$：長度 $\rho=1$、角度 $\theta=\frac\pi2$（90°）。

    $a_n={A\cos\frac{n\pi}2+B\sin\frac{n\pi}2}$。代 $n=0$：$\cos0=1$、$\sin0=0$，得 $A=1$；代 $n=1$：$\cos\frac\pi2=0$、$\sin\frac\pi2=1$，得 $B=5$。

    **答案**：$a_n={\cos\frac{n\pi}{2}+5\sin\frac{n\pi}{2}}$。$\cos\frac{n\pi}2$ 依序是 $1,0,-1,0$、$\sin\frac{n\pi}2$ 依序是 $0,1,0,-1$，每 4 項循環，所以數列是 $1,5,-1,-5,1,5,\dots$（跟直接用 $a_{n+2}=-a_n$ 算的一樣）。

<div class="vq" data-qid="v-113-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q9.** 同樣是特徵根是虛數的遞迴，換成 ${a_{n+2}+4a_n=0}$。

<div class="en-q" markdown="1">

Solve the recurrence relation, ${a_{n+2}+4a_n=0}$, ${n\ge0}$, ${a_0=2}$, ${a_1=6}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　特徵方程 ${r^2+4=0}$，${r=\pm2i}$：長度 2、角度 $\frac\pi2$。實數形式是 ${a_n=2^n\left(A\cos\frac{n\pi}2+B\sin\frac{n\pi}2\right)}$，再代初始值。

    **詳解**　${r=\pm2i=2\left(\cos\frac\pi2\pm i\sin\frac\pi2\right)}$，所以

    $$a_n=2^n\left(A\cos\frac{n\pi}{2}+B\sin\frac{n\pi}{2}\right)$$

    - ${n=0}$：${a_0=A=2}$。
    - ${n=1}$：${a_1=2(A\cdot0+B\cdot1)=2B=6}$，${B=3}$。

    數列是 ${2,6,-8,-24,32,96,\dots}$，每兩項乘 $-4$，跟直接用 ${a_{n+2}=-4a_n}$ 算的一樣。

    **答案**：${a_n=2^n\left(2\cos\frac{n\pi}{2}+3\sin\frac{n\pi}{2}\right)}$。

</div>

<div id="ex-111-q7"></div>

!!! example "111 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] If a first case of COVID-19 is recorded in a country, let $p_n$ denote the probability that a least one case is reported during the $n$th week after the first recorded case in case that the percentage of the population that has received at least two doses of the COVID-19 vaccine achieves 70%. The country records provide evidence that $p_n={p_{n-1}-(0.3)p_{n-2}}$, where $n\ge2$. Since $p_0=0$ and $p_1=1$, if the first case (of a new outbreak) is recorded on December 27, 2019, when did the probability for the occurrence of a new case decrease to less than 0.01 for the first time?

    </div>

    **這題在問什麼**　題目很長，但要算的只有一件事。

    - **$p_n$ 是什麼**：某國記錄到第一個 COVID-19 病例後，第 $n$ 週**至少**有一例通報的機率（a least 是 at least 的筆誤）。「打完兩劑疫苗的人口達 70%」只是情境，不影響計算。
    - **給的資料**：$p_n={p_{n-1}-0.3\,p_{n-2}}$（$n\ge2$），$p_0=0$、$p_1=1$。
    - **要問的**：第一例是 2019 年 12 月 27 日。哪時候機率**第一次**低於 0.01？答案要換成日期。

    **怎麼解**

    1. 先看特徵根，知道數列怎麼變：複數根、長度小於 1，會一邊正負擺盪一邊變小。
    2. 直接用遞迴一項一項算，找第一個 $p_n\lt0.01$ 的 $n$。
    3. 週數換日期：第 $n$ 週就是第一例之後 $7n$ 天。

    **詳解**　特徵方程 ${r^2-r+0.3}=0$，判別式 ${1-1.2}\lt0$，根 $\frac{1\pm\sqrt{1-1.2}}{2}=\frac{1\pm i\sqrt{0.2}}{2}$ 是複數。長度 $|r|=\sqrt{0.25+0.05}=\sqrt{0.3}\approx0.55\lt1$，所以 $p_n$ 會一邊正負擺盪、一邊越來越小（每一步大約乘 0.55）。

    **考試時直接遞推比解公式快**（每一步都是 $p_n={p_{n-1}-0.3\,p_{n-2}}$）：

    | $n$ | 算式 | $p_n$ |
    |---|---|---|
    | 2 | $1-0.3\times0$ | 1 |
    | 3 | $1-0.3\times1$ | 0.7 |
    | 4 | $0.7-0.3\times1$ | 0.4 |
    | 5 | $0.4-0.3\times0.7$ | 0.19 |
    | 6 | $0.19-0.3\times0.4$ | 0.07 |
    | 7 | $0.07-0.3\times0.19$ | 0.013 |
    | 8 | $0.013-0.3\times0.07$ | −0.008 |

    第 8 週首次 $\lt0.01$，日期 2019/12/27 加 8 週＝**2020/2/21**。

    **日期怎麼加**：8 週是 56 天。12/27 到 12/31 是 4 天，剩 52 天；1 月有 31 天，剩 21 天，落在 2 月 21 日。

    （數值變成負的，代表這個模型只是近似。解題時寫出你的判斷即可。）

<div class="vq" data-qid="v-111-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q7.** 同樣是機率的二階遞迴，係數換成 0.24，特徵根剛好是漂亮的小數。

<div class="en-q" markdown="1">

Let $q_n$ denote the probability that at least one case is reported during the $n$th week after the first recorded case. The records provide evidence that ${q_n=q_{n-1}-(0.24)q_{n-2}}$, where ${n\ge2}$, with ${q_0=0}$ and ${q_1=1}$.

(a) Solve the recurrence relation for $q_n$.

(b) Find the first week $n$ in which $q_n$ is less than 0.01.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　特徵方程 ${r^2-r+0.24=0}$。兩個根都小於 1，$q_n$ 最後會趨近 0。(b) 用 (a) 的公式一週一週代，或直接照遞迴算，看哪一週第一次小於 0.01。

    **詳解**　(a) ${r=\frac{1\pm\sqrt{1-0.96}}2=\frac{1\pm0.2}2}$，${r=0.6}$ 或 0.4。設 ${q_n=A(0.6)^n+B(0.4)^n}$：

    - ${q_0=A+B=0}$
    - ${q_1=0.6A+0.4B=1}$

    ${0.2A=1}$，${A=5}$、${B=-5}$：

    $$q_n=5\left(0.6^n-0.4^n\right)$$

    (b) $0.4^n$ 很快就小到可以不管，主要看 ${5\cdot0.6^n}$：

    - ${n=12}$：${0.6^{12}\approx0.002177}$、${0.4^{12}\approx0.000017}$，${q_{12}\approx0.0108}$，還大於 0.01。
    - ${n=13}$：${0.6^{13}\approx0.001306}$、${0.4^{13}\approx0.000007}$，${q_{13}\approx0.0065}$，小於 0.01。

    ${q_1=q_2=1}$，之後一直變小，所以第一次小於 0.01 是第 13 週。

    **答案**：(a) ${q_n=5(0.6^n-0.4^n)}$；(b) 第 13 週（${n=13}$）。

</div>

### 4.3 非齊次遞迴 {#u4-3}

$a_n=c_1a_{n-1}+c_2a_{n-2}+f(n)$ → 通解 ＝ 齊次解 ＋ 一個特解。

| $f(n)$ | 特解猜 | 注意 |
|---|---|---|
| 常數 $c$ | $A$ | 若 1 是特徵根，改猜 $An$ |
| $n$ | $An+B$ | 若 1 是特徵根，乘上 $n$ |
| $k^n$ | $A k^n$ | 若 $k$ 是特徵根，改猜 $Ank^n$ |

**為什麼「是特徵根」要乘 $n$**：例如右邊是常數、而 1 是特徵根，表示齊次解裡已經有 $A\cdot1^n$（常數）。猜常數代進去，左邊會整個變成 0，配不出右邊的常數，所以要換成 $An$。這跟重根時要乘 $n$ 是同一個道理。

**求特解的步驟**：把猜的形式代進遞迴，展開後比較兩邊 $n$ 的同次項係數，解出 $A$、$B$。

<div id="ex-114-q9"></div>

!!! example "114 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. [10%] Solve the following recurrence relation. ${a_{n+2}^2-7a_{n+1}^2+12a_n^2}=9n$, $n\ge0$, $a_0=a_1=1$.

    </div>

    **這題在問什麼**　遞迴裡出現的是 $a_n$ 的**平方**，不是 $a_n$ 本身；右邊是 $9n$，所以是非齊次遞迴。初始值 $a_0=a_1=1$。Solve：求出 $a_n$ 的公式（先求 $a_n^2$）。

    **怎麼解**

    1. **換元**：令 $b_n=a_n^2$，就變成一般的線性遞迴。
    2. 照 [4.3](#u4-3) 的流程：齊次解 ＋ 特解。右邊是 $9n$，特解猜 $An+B$。
    3. 把整個式子代初始值 $b_0=b_1=1$，最後換回 $a_n=\pm\sqrt{b_n}$。

    **詳解**　**換元**：令 $b_n=a_n^2$，變成線性：${b_{n+2}-7b_{n+1}+12b_n}=9n$。

    齊次：${r^2-7r+12}=0$，$r=3,4$。

    特解猜 $An+B$（右邊是 $9n$，而 1 不是特徵根），代入：

    $$\begin{aligned}&[A(n+2)+B]\\&\quad-7[A(n+1)+B]\\&\quad+12[An+B]\\&=(A-7A+12A)\,n\\&\quad+(2A+B-7A-7B+12B)\\&=6An+(-5A+6B)\end{aligned}$$

    要等於 $9n$：$6A=9$、${-5A+6B}=0$，得 $A=\frac32$、$B=\frac54$。

    $b_n={c_13^n+c_24^n+\frac32n+\frac54}$。代初始值（$b_0=a_0^2=1$、$b_1=a_1^2=1$）：

    - $b_0$：${c_1+c_2+\frac54}=1$ → ${c_1+c_2}=-\frac14$
    - $b_1$：${3c_1+4c_2+\frac32+\frac54}=1$ → ${3c_1+4c_2}=-\frac74$

    第一式乘 3 再相減：$c_2={-\frac74+\frac34}=-1$，$c_1=\frac34$。

    $$b_n=\frac{3^{n+1}-4^{n+1}+6n+5}{4}$$

    **注意**：$b_2=\frac{27-64+12+5}{4}=-5\lt0$，$a_2^2$ 不可能是負數，所以這題在實數範圍其實無解。考試時寫出 $b_n$ 的公式，並註明 $a_n=\pm\sqrt{b_n}$ 只在 $b_n\ge0$ 時有意義，就能拿到換元與求解的分數。

<div class="vq" data-qid="v-114-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q9.** 同樣是遞迴裡出現 $a_n^2$ 的非齊次遞迴，換了係數、右邊和初始值。

<div class="en-q" markdown="1">

Solve the following recurrence relation for ${n\ge0}$, where ${a_0=1}$, ${a_1=2}$, and ${a_n\gt0}$ for all $n$.

$$a_{n+2}^2-5a_{n+1}^2+6a_n^2=4n$$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　令 ${b_n=a_n^2}$，就變成一般的非齊次遞迴 ${b_{n+2}-5b_{n+1}+6b_n=4n}$：齊次解加特解。右邊是一次式，特徵根 2、3 都不是 1，特解猜 ${cn+d}$。最後 ${a_n=\sqrt{b_n}}$。

    **詳解**　${b_0=1}$、${b_1=4}$。齊次：${r^2-5r+6=0}$，${r=2}$ 或 3。

    特解 ${cn+d}$ 代進去：

    $$c(n+2)+d-5\bigl(c(n+1)+d\bigr)+6(cn+d)=2cn+(2d-3c)=4n$$

    ${c=2}$，${2d-6=0}$，${d=3}$。設 ${b_n=A\cdot2^n+B\cdot3^n+2n+3}$：

    - ${b_0=A+B+3=1}$，${A+B=-2}$
    - ${b_1=2A+3B+5=4}$，${2A+3B=-1}$

    ${B=3}$、${A=-5}$：

    $$b_n=3^{n+1}-5\cdot2^n+2n+3$$

    檢查：${b_2=27-20+4+3=14}$，遞迴給 ${5\cdot4-6\cdot1+0=14}$。${a_n\gt0}$，取正的平方根。

    **答案**：${a_n=\sqrt{3^{n+1}-5\cdot2^n+2n+3}}$。

</div>

#### 右邊撞到特徵根：完整的例子

上面的表說「若 $k$ 是特徵根，改猜 $Ank^n$」。這裡用一個例子把整個過程做一次，看清楚為什麼要乘 $n$。

**例子**：$a_n={3a_{n-1}+3^n}$，$a_0=1$。

**第 1 步，齊次解**：特徵根 $r=3$，齊次解是 $A\cdot3^n$。

**第 2 步，照表猜會失敗**：右邊是 $3^n$，如果猜 $C\cdot3^n$，代進去得 ${C\cdot3^n}={3C\cdot3^{n-1}+3^n}={C\cdot3^n+3^n}$，消掉以後變成 $0=3^n$，不可能。原因是 $C\cdot3^n$ 本身就是齊次解，代進「這一項 − 3 倍前一項」一定得 0，配不出右邊的 $3^n$。

**第 3 步，乘 $n$**：改猜 $Cn\cdot3^n$，代進去：

$$\begin{aligned}Cn\cdot3^n&=3C(n-1)3^{n-1}+3^n\\&=Cn\cdot3^n-C\cdot3^n+3^n\end{aligned}$$

兩邊的 $Cn\cdot3^n$ 消掉，剩 $0={-C\cdot3^n+3^n}$，$C=1$。特解是 $n\cdot3^n$。

**第 4 步，最後才代初始值**：$a_n={A\cdot3^n+n\cdot3^n}$，$a_0=A=1$，所以 $a_n={(n+1)3^n}$。

**代幾項看看**：遞迴給 $a_1={3\cdot1+3}=6$、$a_2={18+9}=27$；公式給 ${2\cdot3}=6$、${3\cdot9}=27$，一樣。

**為什麼乘 $n$ 一定配得出來**：把 $Cnk^n$ 代進去，含 $n$ 的部分會因為 $k$ 是特徵根而整個消掉（上面第 3 步的 $Cn\cdot3^n$），剩下「常數 × $k^n$」，正好拿來和右邊比係數。如果 $k$ 是**重根**，乘 $n$ 以後還是會整個消掉，就要乘 $n^2$。

**右邊是常數**：常數就是 $c\cdot1^n$，所以要看 **1 是不是特徵根**；是的話改猜 $Cn$（[110 Q6](#ex-110-q6)）。

**右邊是 $n$ 的多項式**：猜同次數的多項式；1 是特徵根時整個再乘 $n$。[103 Q3](#ex-103-q3)(c) 右邊是 ${10n+11}$，1 不是特徵根，照常猜 ${Cn+D}$。

<div id="ex-110-q6"></div>

!!! example "110 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. [10%] Solve the recurrence relation

    $$\begin{aligned}&a_{n+2}-4a_{n+1}+3a_n=-360,\\&n\ge0,\ a_0=3000,\ a_0=3300.\end{aligned}$$

    </div>

    **這題在問什麼**　解非齊次遞迴，右邊是常數 $-360$。初始值寫了兩次 $a_0$：第二個 $a_0=3300$ 是筆誤，應該是 $a_1=3300$（二階遞迴要 $a_0$、$a_1$ 兩個初始值）。

    **怎麼解**

    1. 齊次：${r^2-4r+3}=0$，$r=1,3$。
    2. 右邊是常數，本來猜 $C$；但 1 是特徵根（撞根），改猜 $Cn$。
    3. 通解 ＝ 齊次解 ＋ 特解，最後代 $a_0$、$a_1$。

    **詳解**　齊次解 ${A+B\cdot3^n}$。

    特解猜 $Cn$，代進左邊：

    $$\begin{aligned}&C(n+2)-4C(n+1)+3Cn\\&=(C-4C+3C)n+(2C-4C)\\&=-2C\end{aligned}$$

    要等於 $-360$：$C=180$。含 $n$ 的項 ${(C-4C+3C)}n$ 剛好是 0，這就是撞根的效果。

    通解 $a_n={A+B\cdot3^n+180n}$：

    - $n=0$：${A+B}=3000$
    - $n=1$：${A+3B+180}=3300$，${A+3B}=3120$

    兩式相減 $2B=120$，$B=60$、$A=2940$。

    **答案**：$a_n={2940+60\cdot3^n+180n}$。

<div class="vq" data-qid="v-110-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q6.** 同樣是右邊是常數、而且 1 是特徵根的非齊次遞迴。

<div class="en-q" markdown="1">

Solve the recurrence relation ${a_{n+2}-3a_{n+1}+2a_n=50}$, ${n\ge0}$, ${a_0=100}$, ${a_1=120}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　特徵根是 1 和 2。右邊是常數（看成 ${50\cdot1^n}$），1 剛好是特徵根，特解不能猜常數，要猜 $cn$。

    **詳解**　${r^2-3r+2=0}$，${r=1}$ 或 2，齊次解 ${A+B\cdot2^n}$。

    特解 $cn$：${c(n+2)-3c(n+1)+2cn=-c=50}$，${c=-50}$。（猜常數 $c$ 的話，${c-3c+2c=0}$，不可能等於 50，所以要乘 $n$。）

    設 ${a_n=A+B\cdot2^n-50n}$：

    - ${a_0=A+B=100}$
    - ${a_1=A+2B-50=120}$，${A+2B=170}$

    ${B=70}$、${A=30}$。檢查：${a_2=3\cdot120-2\cdot100+50=210}$，公式給 ${30+280-100=210}$。

    **答案**：${a_n=30+70\cdot2^n-50n}$。

</div>

<div id="ex-100-q3"></div>

!!! example "100 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Let the sequence of numbers $g_0,g_1,\dots,g_n,\dots$ be defined by $g_0=1$, $g_1=1$ and, for every $n\gt1$, $g_n=g_{n-1}+2g_{n-2}+(-1)^n$. Express $g_n$ in terms of $n$.

    </div>

    **這題在問什麼**　數列從 $g_0=g_1=1$ 開始，之後每一項 ＝ 前一項 ＋ 2 倍的前前項 ＋ ${(-1)^n}$（$n$ 偶數加 1、奇數減 1）。要把 $g_n$ 寫成 $n$ 的公式（express in terms of $n$）。

    **怎麼解**

    1. 齊次：${r^2-r-2}=0$，$r=2,-1$。
    2. 右邊 ${(-1)^n}$，而 $-1$ 是特徵根：撞根，特解猜 $Cn(-1)^n$。
    3. 通解代 $g_0$、$g_1$。

    **詳解**　齊次解 ${A\cdot2^n+B(-1)^n}$。

    特解 $Cn(-1)^n$ 代進 ${g_n-g_{n-1}-2g_{n-2}}={(-1)^n}$。每一項都寫成 ${(-1)^n}$ 的倍數（${(-1)^{n-1}}=-{(-1)^n}$、${(-1)^{n-2}}={(-1)^n}$）：

    $$\begin{aligned}&Cn(-1)^n+C(n-1)(-1)^n\\&\quad-2C(n-2)(-1)^n\\&=C\,[\,n+(n-1)-2(n-2)\,](-1)^n\\&=3C(-1)^n\end{aligned}$$

    要等於 ${(-1)^n}$：$C=\frac13$。含 $n$ 的項 ${n+n-2n}=0$ 消掉了，跟上面的例子一樣。

    通解 $g_n={A\cdot2^n+B(-1)^n+\frac13n(-1)^n}$：

    - $n=0$：${A+B}=1$
    - $n=1$：${2A-B-\frac13}=1$，${2A-B}=\frac43$

    兩式相加 $3A=\frac73$，$A=\frac79$、$B=\frac29$：

    $$\begin{aligned}g_n&=\frac79\cdot2^n+\frac29(-1)^n+\frac n3(-1)^n\\&=\frac{7\cdot2^n+(3n+2)(-1)^n}{9}\end{aligned}$$

    **答案**：$g_n=\dfrac{7\cdot2^n+(3n+2)(-1)^n}{9}$。

<div class="vq" data-qid="v-100-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q3.** 同樣是右邊撞到特徵根的非齊次遞迴，這次撞到的是 3。

<div class="en-q" markdown="1">

Let the sequence of numbers ${g_0,g_1,\dots,g_n,\dots}$ be defined by ${g_0=2}$, ${g_1=0}$ and, for every ${n\gt1}$, ${g_n=g_{n-1}+6g_{n-2}+5\cdot3^n}$. Express $g_n$ in terms of $n$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　特徵方程 ${r^2-r-6=0}$，${r=3}$ 或 $-2$。右邊 ${5\cdot3^n}$ 的 3 是特徵根，特解要猜 ${Cn\cdot3^n}$，不能只猜 ${C\cdot3^n}$。

    **詳解**　齊次解 ${A\cdot3^n+B(-2)^n}$。特解 ${Cn\cdot3^n}$ 代進去，兩邊除以 $3^{n-2}$：

    $$9Cn=3C(n-1)+6C(n-2)+45=9Cn-15C+45$$

    ${C=3}$，特解是 ${3n\cdot3^n=n\cdot3^{n+1}}$。設 ${g_n=A\cdot3^n+B(-2)^n+n\cdot3^{n+1}}$：

    - ${g_0=A+B=2}$
    - ${g_1=3A-2B+9=0}$，${3A-2B=-9}$

    ${B=3}$、${A=-1}$：

    $$g_n=-3^n+3(-2)^n+n\cdot3^{n+1}=(3n-1)3^n+3(-2)^n$$

    檢查：${g_2=0+12+45=57}$，公式給 ${5\cdot9+12=57}$。

    **答案**：${g_n=(3n-1)3^n+3(-2)^n}$。

</div>

<div id="ex-103-q3"></div>

!!! example "103 Q3（15%）"
    <div class="en-q" markdown="1">

    3\. [15%] Solve the following recurrence relations:

    (a) [5%] ${a_n+3a_{n-1}+2a_{n-2}}=0$, $n\ge2$, $a_0=1$, $a_1=4$

    (b) [5%] ${a_n-10a_{n-1}+25a_{n-2}}=0$, $n\ge2$, $a_0=1$, $a_1=0$

    (c) [5%] ${3a_n+5a_{n-1}+2a_{n-2}}={10n+11}$, $n\ge2$, $a_0=10$, $a_1=-10/3$

    </div>

    **這題在問什麼**　三個常係數線性遞迴，各求出 $a_n$ 的公式：(a) 相異根；(b) 重根；(c) 右邊是 $n$ 的一次式（非齊次），而且 $a_n$ 前面的係數是 3，不是 1。

    **怎麼解**

    1. 寫特徵方程，看根的種類寫齊次解（[4.2](#u4-2)）。係數照抄就好，(c) 的 3 不用先除掉。
    2. (c) 右邊 ${10n+11}$ 猜 ${Cn+D}$（1 不是特徵根，不用乘 $n$）。
    3. 齊次解加特解以後，才代初始值解係數。

    **詳解**　**(a)** ${r^2+3r+2}={(r+1)(r+2)}=0$，$a_n={A(-1)^n+B(-2)^n}$。

    - $n=0$：${A+B}=1$
    - $n=1$：${-A-2B}=4$

    兩式相加 $-B=5$，$B=-5$、$A=6$：$a_n={6(-1)^n-5(-2)^n}$。

    **(b)** ${r^2-10r+25}={(r-5)^2}=0$，重根 5，$a_n={(A+Bn)5^n}$。

    - $n=0$：$A=1$
    - $n=1$：${5(A+B)}=0$，$B=-1$

    $a_n={(1-n)5^n}$。

    **(c)** 特徵方程 ${3r^2+5r+2}={(3r+2)(r+1)}=0$，$r=-\frac23$、$-1$。齊次解 ${A(-1)^n+B{\left(-\frac23\right)}^n}$。

    特解猜 ${Cn+D}$，代進左邊：

    $$\begin{aligned}&3(Cn+D)+5\bigl(C(n-1)+D\bigr)\\&\quad+2\bigl(C(n-2)+D\bigr)\\&=10Cn+(10D-9C)\end{aligned}$$

    比係數：$10C=10$、${10D-9C}=11$，得 $C=1$、$D=2$。

    通解 $a_n={A(-1)^n+B{\left(-\frac23\right)}^n+n+2}$：

    - $n=0$：${A+B+2}=10$，${A+B}=8$
    - $n=1$：${-A-\frac23B+3}=-\frac{10}3$，${A+\frac23B}=\frac{19}3$

    兩式相減 $\frac13B=\frac53$，$B=5$、$A=3$。

    **答案**：(a) $a_n={6(-1)^n-5(-2)^n}$；(b) $a_n={(1-n)5^n}$；(c) $a_n={3(-1)^n+5{\left(-\frac23\right)}^n+n+2}$。

<div class="vq" data-qid="v-103-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q3.** 同樣三種遞迴：相異根、重根、右邊是一次式（$a_n$ 前面的係數不是 1）。

<div class="en-q" markdown="1">

Solve the following recurrence relations:

(a) ${a_n-a_{n-1}-12a_{n-2}=0}$, ${n\ge2}$, ${a_0=2}$, ${a_1=1}$

(b) ${a_n-6a_{n-1}+9a_{n-2}=0}$, ${n\ge2}$, ${a_0=2}$, ${a_1=3}$

(c) ${2a_n+3a_{n-1}+a_{n-2}=6n+7}$, ${n\ge2}$, ${a_0=5}$, ${a_1=1}$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 特徵根 4、$-3$。(b) 重根 3，解是 ${(A+Bn)3^n}$。(c) 特徵方程 ${2r^2+3r+1=0}$，根是 $-\frac12$、$-1$，都不是 1，特解猜 ${cn+d}$。

    **詳解**　(a) ${r^2-r-12=(r-4)(r+3)}$，${a_n=A\cdot4^n+B(-3)^n}$。${A+B=2}$、${4A-3B=1}$，${A=B=1}$：${a_n=4^n+(-3)^n}$。

    (b) ${r^2-6r+9=(r-3)^2}$，${a_n=(A+Bn)3^n}$。${A=2}$；${3(A+B)=3}$，${B=-1}$：${a_n=(2-n)3^n}$。

    (c) ${2r^2+3r+1=(2r+1)(r+1)}$，齊次解 ${A\left(-\frac12\right)^n+B(-1)^n}$。特解 ${cn+d}$：

    $$2(cn+d)+3\bigl(c(n-1)+d\bigr)+c(n-2)+d=6cn+(6d-5c)=6n+7$$

    ${c=1}$，${6d-5=7}$，${d=2}$。代初始值：

    - ${a_0=A+B+2=5}$，${A+B=3}$
    - ${a_1=-\frac A2-B+3=1}$，${\frac A2+B=2}$

    ${A=2}$、${B=1}$。

    **答案**：(a) ${a_n=4^n+(-3)^n}$；(b) ${a_n=(2-n)3^n}$；(c) ${a_n=2\left(-\frac12\right)^n+(-1)^n+n+2}$。

</div>

<div id="ex-104-q5"></div>

!!! example "104 Q5（25%）"
    <div class="en-q" markdown="1">

    5\. Solve the following recurrence relations:

    (a) [5%] $a_n={a_{n-1}+2a_{n-2}}$, $n\ge2$, $a_0=-3$, $a_1=0$

    (b) [6%] ${a_n+2a_{n-1}-4a_{n-2}-8a_{n-3}}=0$, $n\ge3$, $a_0=0$, $a_1=-6$, $a_2=8$

    (c) [6%] ${a_n-5a_{n-1}}=2(7^n)$, $n\ge1$, $a_0=10$

    (d) [8%] ${a_n+2a_{n-1}+2a_{n-2}}=0$, $n\ge2$, $a_0=1$, $a_1=1$. Note that the solutions should contain real numbers only or get no credits.

    </div>

    **這題在問什麼**　四個遞迴，各求 $a_n$ 的公式：(a) 相異根；(b) **三階**（用到 $a_{n-3}$，給三個初始值）；(c) 一階非齊次，右邊是 $2\cdot7^n$；(d) 特徵根是複數，題目要求答案**只能出現實數**（should contain real numbers only），寫成含 $i$ 的形式不給分。

    **怎麼解**

    1. (a)(b)(d) 寫特徵方程。(b) 是三次方程，先試 $\pm1$、$\pm2$ 找根，再因式分解。
    2. (c) 齊次根是 5，右邊 $7^n$ 的 7 不是特徵根，特解猜 $C\cdot7^n$。
    3. (d) 複數根寫成極式 $\rho(\cos\theta\pm i\sin\theta)$，齊次解用 $\rho^n{(A\cos n\theta+B\sin n\theta)}$（[4.2](#u4-2)），裡面只有實數。

    **詳解**　**(a)** ${r^2-r-2}={(r-2)(r+1)}=0$，$a_n={A\cdot2^n+B(-1)^n}$。${A+B}=-3$、${2A-B}=0$，相加 $3A=-3$：$A=-1$、$B=-2$。

    $a_n={-2^n-2(-1)^n}$。

    **(b)** 特徵方程分組因式分解：

    $$\begin{aligned}&r^3+2r^2-4r-8\\&=r^2(r+2)-4(r+2)\\&=(r+2)(r^2-4)\\&=(r-2)(r+2)^2\end{aligned}$$

    根是 2 和重根 $-2$：$a_n={A\cdot2^n+(B+Cn)(-2)^n}$。

    - $n=0$：${A+B}=0$
    - $n=1$：${2A-2B-2C}=-6$
    - $n=2$：${4A+4B+8C}=8$

    第三式用 ${A+B}=0$ 得 $8C=8$，$C=1$；第二式變成 ${2A-2B}=-4$，也就是 ${A-B}=-2$，配上 ${A+B}=0$：$A=-1$、$B=1$。

    $a_n={-2^n+(1+n)(-2)^n}$。

    **(c)** 齊次解 $A\cdot5^n$。特解猜 $C\cdot7^n$，代入 ${C\cdot7^n-5C\cdot7^{n-1}}=2\cdot7^n$，兩邊除以 $7^{n-1}$：${7C-5C}=14$，$C=7$，特解是 $7\cdot7^n=7^{n+1}$。

    $a_n={A\cdot5^n+7^{n+1}}$，$a_0={A+7}=10$，$A=3$：$a_n={3\cdot5^n+7^{n+1}}$。

    **(d)** ${r^2+2r+2}=0$，$r={-1\pm i}$。極式：點 ${(-1,1)}$ 的長度 $\rho=\sqrt2$，在第二象限，角度 $\theta=\frac{3\pi}4$。齊次解寫成實數：

    $$a_n=(\sqrt2)^n\left(A\cos\tfrac{3n\pi}4+B\sin\tfrac{3n\pi}4\right)$$

    - $n=0$：$A=1$
    - $n=1$：$\sqrt2{\left(-\frac{\sqrt2}2A+\frac{\sqrt2}2B\right)}={-A+B}=1$，$B=2$

    $a_n={(\sqrt2)^n\left(\cos\frac{3n\pi}4+2\sin\frac{3n\pi}4\right)}$。

    **答案**：(a) $a_n={-2^n-2(-1)^n}$；(b) $a_n={-2^n+(n+1)(-2)^n}$；(c) $a_n={3\cdot5^n+7^{n+1}}$；(d) $a_n={(\sqrt2)^n\left(\cos\frac{3n\pi}4+2\sin\frac{3n\pi}4\right)}$。

<div class="vq" data-qid="v-104-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q5.** 同樣四種遞迴：相異根、三階有重根、一階非齊次、複數根（答案只能有實數）。

<div class="en-q" markdown="1">

Solve the following recurrence relations:

(a) ${a_n=2a_{n-1}+3a_{n-2}}$, ${n\ge2}$, ${a_0=1}$, ${a_1=7}$

(b) ${a_n-3a_{n-1}+4a_{n-3}=0}$, ${n\ge3}$, ${a_0=2}$, ${a_1=3}$, ${a_2=13}$

(c) ${a_n-3a_{n-1}=4(5^n)}$, ${n\ge1}$, ${a_0=6}$

(d) ${a_n-2a_{n-1}+4a_{n-2}=0}$, ${n\ge2}$, ${a_0=1}$, ${a_1=3}$. Note that the solutions should contain real numbers only.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 特徵根 3、$-1$。(b) ${r^3-3r^2+4=0}$，試 ${r=-1}$、2：${(r+1)(r-2)^2}$。(c) 齊次根 3，右邊的 5 沒有撞到，特解猜 ${C\cdot5^n}$。(d) ${r=1\pm\sqrt3\,i}$，寫成 ${2\left(\cos\frac\pi3\pm i\sin\frac\pi3\right)}$。

    **詳解**　(a) ${a_n=A\cdot3^n+B(-1)^n}$，${A+B=1}$、${3A-B=7}$，${A=2}$、${B=-1}$：${a_n=2\cdot3^n-(-1)^n}$。

    (b) ${a_n=A(-1)^n+(B+Cn)2^n}$：

    - ${a_0}$：${A+B=2}$
    - ${a_1}$：${-A+2B+2C=3}$
    - ${a_2}$：${A+4B+8C=13}$

    把 ${A=2-B}$ 代進後兩式：${3B+2C=5}$、${3B+8C=11}$，所以 ${C=1}$、${B=1}$、${A=1}$：${a_n=(-1)^n+(n+1)2^n}$。

    (c) 特解 ${C\cdot5^n}$：${C\cdot5^n-3C\cdot5^{n-1}=4\cdot5^n}$，${C\left(1-\frac35\right)=4}$，${C=10}$。${a_n=A\cdot3^n+10\cdot5^n}$，${a_0=A+10=6}$，${A=-4}$：${a_n=2\cdot5^{n+1}-4\cdot3^n}$。

    (d) ${r^2-2r+4=0}$，${r=1\pm\sqrt3\,i}$，長度 2、角度 $\frac\pi3$：

    $$a_n=2^n\left(A\cos\frac{n\pi}3+B\sin\frac{n\pi}3\right)$$

    ${a_0=A=1}$；${a_1=2\left(\frac A2+\frac{\sqrt3}2B\right)=A+\sqrt3B=3}$，${B=\frac2{\sqrt3}=\frac{2\sqrt3}3}$。

    **答案**：(a) ${a_n=2\cdot3^n-(-1)^n}$；(b) ${a_n=(-1)^n+(n+1)2^n}$；(c) ${a_n=2\cdot5^{n+1}-4\cdot3^n}$；(d) ${a_n=2^n\left(\cos\frac{n\pi}3+\frac{2\sqrt3}3\sin\frac{n\pi}3\right)}$。

</div>

!!! key "解常係數線性遞迴的流程"
    1. **特徵方程**：$a_n=c_1a_{n-1}+c_2a_{n-2}$ → $r^2-c_1r-c_2=0$。
    2. **看根寫齊次解**：相異 $Ar_1^n+Br_2^n$；重根 $(A+Bn)r^n$；複數根 $\rho^n(A\cos n\theta+B\sin n\theta)$。
    3. **右邊多一項，再加特解**：照右邊的樣子猜；猜的形式已經在齊次解裡（撞到特徵根），就乘 $n$。
    4. **最後才代初始值**：代進「齊次解＋特解」整個式子，解出係數。
    5. **驗算**：用遞迴直接算 $a_2$、$a_3$，和公式比。

!!! trap "初始值要代整個式子"
    非齊次的題目，**先**把特解加上去，**再**代初始值。只拿齊次解去代初始值、最後才補特解，係數一定錯。

### 4.4 分治遞迴：n 每次減半 {#u4-dc}

101 年考過一題 10%：$T(n)=T(\lfloor n/2\rfloor)+\log n$。這種「問題每次切一半」的遞迴（divide and conquer）不是常係數線性遞迴，特徵方程不能直接用。做法是**令 $n=2^k$，把它變回普通的遞迴**。資料結構的 binary search、merge sort、quicksort 分析（[資結 2.5](ds.html#u2-theory)）也是同一類。

#### 為什麼令 $n=2^k$ 就能解？

$T(n)=T(n/2)+1$：每次減半、多做 1 單位的工作。

令 $n=2^k$、$a_k=T(2^k)$，遞迴變成 $a_k=a_{k-1}+1$，**k 每次只減 1**，就是普通的遞迴：$a_k=a_0+k$。換回 n：$T(n)=T(1)+\lg n$。（$\lg$ 是以 2 為底的 log。）

#### 用遞迴樹看：每一層做多少、一共幾層

$T(n)=2T(n/2)+n$（merge sort）：

| 層 | 子問題 | 每個的大小 | 這一層的工作 |
|---|---|---|---|
| 0 | 1 個 | $n$ | $n$ |
| 1 | 2 個 | $n/2$ | $2\times\frac n2=n$ |
| 2 | 4 個 | $n/4$ | $4\times\frac n4=n$ |
| … | … | … | … |
| $k-1$ | $2^{k-1}$ 個 | 2 | $n$ |

一共 $k=\lg n$ 層，每層 n，$T(1)=0$ 時 $T(n)=n\lg n$。

#### 主定理（master theorem）：直接看答案

$T(n)=aT(n/b)+f(n)$：每個問題分成 $a$ 個子問題，每個大小 $\frac nb$；分和合的工作是 $f(n)$。

**葉子有幾個**：每往下一層，子問題變 $a$ 倍、大小變 $\frac1b$。大小從 $n$ 變到 1 要 $\log_bn$ 層，所以最下面有 $a^{\log_bn}$ 個葉子。而 $a^{\log_bn}=n^{\log_ba}$（兩邊取 $\log_b$ 都是 $\log_bn\cdot\log_ba$），例如 $a=4$、$b=2$：$4^{\lg n}=n^{\lg4}=n^2$。

**主定理在比什麼**：最上面一層的工作 $f(n)$，跟最下面一層的工作（葉子數 $n^{\log_ba}$）比誰大。哪一邊大，總時間就由那一邊決定；兩邊一樣大，代表每一層的工作都差不多，再乘上層數 $\lg n$：

| 情況 | 誰大 | 答案 | 例子 |
|---|---|---|---|
| 1 | $n^{\log_ba}$ 比 $f(n)$ 大一個多項式倍 | $\Theta(n^{\log_ba})$ | $4T(n/2)+n$：$n^2$ 贏 → $\Theta(n^2)$ |
| 2 | 一樣大：$f(n)=\Theta(n^{\log_ba})$ | $\Theta(n^{\log_ba}\lg n)$ | $2T(n/2)+n$ → $\Theta(n\lg n)$；$T(n/2)+1$ → $\Theta(\lg n)$ |
| 3 | $f(n)$ 比較大（加一個規則性條件） | $\Theta(f(n))$ | $2T(n/2)+n^2$ → $\Theta(n^2)$ |

**延伸的情況 2**：$f(n)=\Theta(n^{\log_ba}\lg^jn)$ 時，答案是 $\Theta(n^{\log_ba}\lg^{j+1}n)$。[101 Q2](#ex-101-q2) 就是 $a=1$、$b=2$、$n^{\log_21}=1$、$f(n)=\lg n$（$j=1$），答案 $\Theta(\lg^2n)$。

!!! trap "主定理只給 Θ"
    題目說 solve（求解），要寫出**準確的式子**時，還是要令 $n=2^k$ 自己算。主定理拿來檢查答案的階數。

<div id="ex-101-q2"></div>

!!! example "101 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Solve the following recurrence equation for $T(n)$, $n\gt0$.

    $$T(n)=\begin{cases}0, & \text{if } n=1\\ T(\lfloor n/2\rfloor)+\log n, & \text{if } n\gt1.\end{cases}$$

    </div>

    **這題在問什麼**　$T(n)$ 分兩段定義：$n=1$ 時是 0；$n\gt1$ 時 $T(n)={T(\lfloor n/2\rfloor)+\log n}$，$\lfloor n/2\rfloor$ 是 $n/2$ 無條件捨去。也就是「問題每次減半，每一層多花 $\log n$」。Solve：求出 $T(n)$ 用 $n$ 表示的式子。log 沒寫底數。

    **怎麼解**

    1. 令 $n=2^k$，把「每次減半」變成「k 每次減 1」的普通遞迴（[4.4](#u4-dc)）。
    2. 一路代下去，得到連續整數的和。
    3. 換回 $n$；$n$ 不是 2 的次方時，再給上下界（加分）。

    **詳解**　**假設**：log 以 2 為底（資工的慣例，寫在答案開頭）。如果是自然對數，下面的答案都乘上 $\ln2$。

    **令 $n=2^k$（答案：$\frac{k{(k+1)}}2$）**：$a_k=T(2^k)$，$\lfloor2^k/2\rfloor=2^{k-1}$，$\log2^k=k$：

    $$a_k=a_{k-1}+k,\qquad a_0=T(1)=0$$

    一路代下去：$a_k={k+{(k-1)}+\cdots+1+0}=\dfrac{k{(k+1)}}{2}$（連續整數的和，見 [3.1](#u3-1) 的「三個常用的和」）。

    **換回 n（答案：$\frac{\lg n{(\lg n+1)}}{2}$）**：$k=\lg n$，

    $$T(n)=\frac{\lg n\,(\lg n+1)}{2}=\Theta(\lg^2n)$$

    **n 不是 2 的次方時（加分）**：設 $2^k\le n\lt2^{k+1}$，$T(n)=\sum_{i=0}^{k-1}\lg\lfloor n/2^i\rfloor$，每一項介於 $k-i$ 和 $k-i+1$ 之間，所以 $\frac{k{(k+1)}}2\le T(n)\lt{\frac{k{(k+1)}}2+k}$，一樣是 $\Theta(\lg^2n)$。

<div class="vq" data-qid="v-101-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q2.** 同樣是 $n$ 每次減半的分治遞迴，換成 ${T(n)=4T(\lfloor n/2\rfloor)+n^2}$。

<div class="en-q" markdown="1">

Solve the following recurrence equation for $T(n)$ when $n$ is a power of 2.

$$T(n)=\begin{cases}1, & \text{if } n=1\\ 4T(\lfloor n/2\rfloor)+n^2, & \text{if } n\gt1.\end{cases}$$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　令 ${n=2^k}$、${a_k=T(2^k)}$，變成 ${a_k=4a_{k-1}+4^k}$。兩邊除以 $4^k$，就變成每次加 1。

    **詳解**　${a_0=T(1)=1}$，${\lfloor2^k/2\rfloor=2^{k-1}}$，${(2^k)^2=4^k}$：

    $$a_k=4a_{k-1}+4^k$$

    令 ${s_k=\frac{a_k}{4^k}}$：兩邊除以 $4^k$ 得 ${s_k=s_{k-1}+1}$，${s_0=1}$，所以 ${s_k=k+1}$，${a_k=(k+1)4^k}$。

    換回 $n$：${k=\lg n}$、${4^k=n^2}$，所以 ${T(n)=n^2(\lg n+1)}$。

    **答案**：${T(2^k)=(k+1)4^k}$，也就是 ${T(n)=n^2(\lg n+1)}$。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** binary search 的遞迴 $T(n)=T(n/2)+1$，答案的階數是？

1. $\Theta(1)$
2. $\Theta(n)$
3. $\Theta(\lg n)$
4. $\Theta(n\lg n)$

??? quiz "看解析"
    **C**。令 $n=2^k$：$a_k=a_{k-1}+1$，$a_k=a_0+k$，k 就是 $\lg n$。每次減半，減到 1 要 $\lg n$ 次。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** $T(n)=4T(n/2)+n$，$T(1)=0$，n 是 2 的次方，準確的答案是？

1. $n\lg n$
2. $2n$
3. $n^2$
4. $n^2-n$

??? quiz "看解析"
    **D**。令 $n=2^k$、$a_k=T(2^k)$：$a_k=4a_{k-1}+2^k$。兩邊除以 $4^k$，令 $b_k=a_k/4^k$：$b_k=b_{k-1}+2^{-k}$，$b_0=0$，所以 $b_k=1-2^{-k}$。

    $a_k=4^k-2^k$，也就是 $T(n)=n^2-n$。驗算：$T(2)=4\cdot0+2=2=4-2$ ✓，$T(4)=4\cdot2+4=12=16-4$ ✓。主定理也給 $\Theta(n^2)$（C 的階數對，但不是準確答案）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 遞迴樹裡，$T(n)=3T(n/2)+n$ 最下面一層大約有幾個葉子？

1. $3n$
2. $n^{\lg3}\approx n^{1.58}$
3. $n^2$
4. $\lg n$

??? quiz "看解析"
    **B**。每往下一層，子問題變 3 倍；一共 $\lg n$ 層，葉子數 $3^{\lg n}=n^{\lg3}$（$a^{\log_bn}=n^{\log_ba}$）。葉子比 $f(n)=n$ 多，是主定理的情況 1，答案 $\Theta(n^{\lg3})$。

</div>

**W-1.** 解 $T(n)=2T(n/2)+n$，$T(1)=0$，n 是 2 的次方。寫出準確答案。

??? quiz "看參考答案"
    令 $n=2^k$、$a_k=T(2^k)$：$a_k=2a_{k-1}+2^k$，$a_0=0$。

    兩邊除以 $2^k$，令 $b_k=a_k/2^k$：$b_k=b_{k-1}+1$，$b_0=0$，所以 $b_k=k$。

    $a_k=k\cdot2^k$，換回 n：$T(n)=$ **$n\lg n$**。驗算：$T(2)=0+2=2=2\times1$ ✓，$T(4)=2\times2+4=8=4\times2$ ✓。

    **技巧**：遇到 $a_k=c\,a_{k-1}+\cdots$，兩邊除以 $c^k$，就變成「前一項加上某個數」，直接加總。

**W-2.** 解 $T(n)=3T(n/2)+n$，$T(1)=0$，n 是 2 的次方。

??? quiz "看參考答案"
    $a_k=3a_{k-1}+2^k$，兩邊除以 $3^k$：$b_k=b_{k-1}+(2/3)^k$，$b_0=0$。

    $b_k=\sum_{i=1}^{k}(2/3)^i=\dfrac{\frac23\left(1-(2/3)^k\right)}{1-\frac23}=2\left(1-(2/3)^k\right)$

    $a_k=3^kb_k=2\cdot3^k-2\cdot2^k$。換回 n（$3^k=3^{\lg n}=n^{\lg3}$）：

    $$\begin{aligned}T(n)&=2n^{\lg3}-2n\\&=\Theta(n^{\lg3})\approx\Theta(n^{1.585})\end{aligned}$$

    驗算：$T(2)=0+2=2=2\cdot3-2\cdot2$ ✓，$T(4)=3\times2+4=10=18-8$ ✓。

### 4.5 觀念小考 {#u4-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 用 $1\times1$ 和 $1\times3$ 的磁磚鋪 $1\times n$ 的走道，$1\times3$ 的有 2 種顏色。遞迴是？

1. $a_n=a_{n-1}+a_{n-3}$
2. $a_n=2a_{n-1}+a_{n-3}$
3. $a_n=a_{n-1}+2a_{n-3}$
4. $a_n=a_{n-1}+2a_{n-2}$

??? quiz "看解析"
    **C**。最後一塊是 $1\times1$ → 前面 $n-1$ 格，$a_{n-1}$ 種；最後一塊是 $1\times3$（2 種顏色）→ 前面 $n-3$ 格，$2a_{n-3}$ 種。顏色數乘在「那一塊」對應的項上。初始值 $a_0=a_1=a_2=1$，接著 $a_3=3$、$a_4=5$、$a_5=7$（我用程式窮舉驗證過）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** $a_n=6a_{n-1}-9a_{n-2}$ 的通解是？

1. $A\cdot3^n+B(-3)^n$
2. $(A+Bn)3^n$
3. $A\cdot3^n$
4. $(A+Bn)(-3)^n$

??? quiz "看解析"
    **B**。特徵方程 $r^2-6r+9=(r-3)^2=0$，重根 3，要乘 $n$ 補出第二個解。C 只有一個係數，配不出兩個初始值。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** $a_n=5a_{n-1}-6a_{n-2}+2^n$ 的特解要猜哪一種形式？

1. $A\cdot2^n$
2. $An+B$
3. $A\cdot3^n$
4. $An\cdot2^n$

??? quiz "看解析"
    **D**。特徵方程 $r^2-5r+6=0$，根是 2 和 3。右邊是 $2^n$，但 2 是特徵根：$A\cdot2^n$ 本身就滿足齊次的遞迴，代進去左邊變成 0，配不出 $2^n$，所以要乘 $n$。代進去可以解出 $A=-2$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 解 $a_n=2a_{n-1}+1$、$a_0=0$。有人先用齊次解 $A\cdot2^n$ 代 $a_0=0$ 得 $A=0$，再加上特解 $-1$，寫出 $a_n=-1$。錯在哪裡？

1. 初始值要代進「齊次解＋特解」整個式子：$A-1=0$，$A=1$
2. 特解應該猜 $An$
3. 特徵根應該是 $-2$
4. 沒有錯

??? quiz "看解析"
    **A**。正確答案是 $a_n=2^n-1$，驗算 $a_1=2\times0+1=1=2^1-1$ ✓；$a_n=-1$ 連 $a_0=0$ 都不滿足。B 只有在 1 是特徵根時才需要，這裡的根是 2。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** $a_n=a_{n-1}+a_{n-4}$ 至少要給幾個初始值，才能算出所有的 $a_n$？

1. 1
2. 2
3. 4
4. 5

??? quiz "看解析"
    **C**。算 $a_4$ 要用到 $a_3$ 和 $a_0$，所以 $a_0$ 到 $a_3$ 都要給（[114 Q6](#ex-114-q6) 就是給 $a_0=a_1=a_2=a_3=1$）。用到 $a_{n-k}$ 的遞迴要 $k$ 個初始值；特徵方程也是 $k$ 次，有 $k$ 個係數要解。

</div>

**W-1.** 用 $1\times1$ 磁磚（2 種顏色）和 $1\times2$ 磁磚（3 種顏色）鋪 $1\times n$ 的走道。寫出遞迴和初始值，並求出 $a_n$。

??? quiz "看參考答案"
    - **建遞迴（$a_n=2a_{n-1}+3a_{n-2}$）**：最後一塊是 $1\times1$（2 色）→ $2a_{n-1}$；最後一塊是 $1\times2$（3 色）→ $3a_{n-2}$。
    - **初始值（$a_0=1$、$a_1=2$）**：空的走道算 1 種；長度 1 只能放一塊 $1\times1$，有 2 種顏色。
    - **特徵根（3、−1）**：$r^2-2r-3=(r-3)(r+1)=0$，$a_n=A\cdot3^n+B(-1)^n$。
    - **代初始值（$A=\frac34$、$B=\frac14$）**：$A+B=1$、$3A-B=2$，相加得 $4A=3$。

    $$a_n=\frac{3^{n+1}+(-1)^n}{4}$$

    驗算：$a_2=2\times2+3\times1=7$，公式 $\frac{27+1}4=7$ ✓；$a_3=2\times7+3\times2=20$，公式 $\frac{81-1}4=20$ ✓。

**W-2.** 平面上畫 $n$ 條直線，任兩條不平行、任三條不交於同一點，平面被分成幾區？寫出遞迴並求解。

??? quiz "看參考答案"
    - **建遞迴（$a_n=a_{n-1}+n$）**：畫第 $n$ 條線時，它和前面 $n-1$ 條各交一次，有 $n-1$ 個交點，把它切成 $n$ 段。每一段都把它經過的那一區分成兩區，所以多了 $n$ 區。
    - **初始值（$a_0=1$）**：沒有線時，整個平面是 1 區。
    - **求解（$a_n=\frac{n(n+1)}2+1$）**：一路加下去，$a_n=1+(1+2+\cdots+n)=1+\frac{n(n+1)}2$。

    用特徵方程也可以：特徵根是 1，右邊是 $n$，1 撞到特徵根，特解要猜 $n(An+B)$；代入比較係數得 $A=B=\frac12$，再加齊次解（常數 $c$），$a_0=1$ 得 $c=1$，答案一樣。

    驗算：1 條線 2 區、2 條 4 區、3 條 7 區 ✓。

### 4.6 換數字練習 {#u4-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：解線性遞迴

**做法**：特徵方程 → 看根寫齊次解 →（右邊有多的項）加特解 → 最後代初始值 → 驗算（[4.3](#u4-3) 的流程）。

**P-1.** 解 $a_n=5a_{n-1}-6a_{n-2}$，$a_0=2$、$a_1=5$。

??? quiz "看完整解答"
    - **特徵根（2、3）**：$r^2-5r+6=(r-2)(r-3)=0$。
    - **通解**：$a_n=A\cdot2^n+B\cdot3^n$。
    - **代初始值（$A=1$、$B=1$）**：$A+B=2$、$2A+3B=5$。
    - **答案**：$a_n=2^n+3^n$。驗算 $a_2=5\times5-6\times2=13=4+9$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


**P-2.** 解 $a_n=a_{n-1}+6a_{n-2}$，$a_0=1$、$a_1=8$。

??? quiz "看完整解答"
    - **特徵根（3、−2）**：$r^2-r-6=(r-3)(r+2)=0$。
    - **通解**：$a_n=A\cdot3^n+B(-2)^n$。
    - **代初始值（$A=2$、$B=-1$）**：$A+B=1$、$3A-2B=8$，相加兩倍得 $5A=10$。
    - **答案**：$a_n=2\cdot3^n-(-2)^n$。驗算 $a_2=8+6=14=18-4$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


**P-3.** 解 $a_n=6a_{n-1}-9a_{n-2}$，$a_0=1$、$a_1=6$。

??? quiz "看完整解答"
    - **特徵根（重根 3）**：$r^2-6r+9=(r-3)^2=0$。
    - **通解**：$a_n=(A+Bn)3^n$。
    - **代初始值（$A=1$、$B=1$）**：$a_0=A=1$；$a_1=3(1+B)=6$。
    - **答案**：$a_n=(n+1)3^n$。驗算 $a_2=36-9=27=3\times9$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


**P-4.** 解 $a_n=-a_{n-1}+12a_{n-2}$，$a_0=0$、$a_1=7$。

??? quiz "看完整解答"
    - **特徵根（3、−4）**：$r^2+r-12=(r-3)(r+4)=0$。
    - **通解**：$a_n=A\cdot3^n+B(-4)^n$。
    - **代初始值（$A=1$、$B=-1$）**：$A+B=0$、$3A-4B=7$，所以 $7A=7$。
    - **答案**：$a_n=3^n-(-4)^n$。驗算 $a_2=-7+0=-7=9-16$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


**P-5.** 解 $a_n=3a_{n-1}+4$，$a_0=1$。

??? quiz "看完整解答"
    - **齊次解**：$c\cdot3^n$。
    - **特解（右邊是常數，1 不是特徵根，猜常數 $d$）**：$d=3d+4$，$d=-2$。
    - **代初始值（$c=3$）**：$a_0=c-2=1$。
    - **答案**：$a_n=3^{n+1}-2$。驗算 $a_1=3+4=7=9-2$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


**P-6.** 解 $a_n=2a_{n-1}+3^n$，$a_0=2$。

??? quiz "看完整解答"
    - **齊次解**：$c\cdot2^n$。
    - **特解（右邊 $3^n$，3 不是特徵根，猜 $A\cdot3^n$）**：$A\cdot3^n=2A\cdot3^{n-1}+3^n$，兩邊除以 $3^{n-1}$：$3A=2A+3$，$A=3$。
    - **代初始值（$c=-1$）**：$a_0=c+3=2$。
    - **答案**：$a_n=3^{n+1}-2^n$。驗算 $a_1=4+3=7=9-2$ ✓

    我用程式把遞迴算到第 12 項，跟公式完全一樣。


### 4.7 考古題變化題 {#u4-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [112 Q7](#ex-112-q7)、[114 Q6](#ex-114-q6)・改條件）$n$ 格停車位排成一排，機車佔 1 格、汽車佔 2 格、公車佔 3 格，要把 $n$ 格剛好停滿。(a) 寫出停法數 $a_n$ 的遞迴式和初始值，並算出 $a_6$ (b) 如果汽車有 2 種顏色（機車、公車只有一種），$b_6$ 是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只有 1 格、3 格兩種車；這題三種長度，「看最後一台」會分成三種情況。原題筆記也提醒過，可能會換成這種考法。
    - **(a) 看最後一台車**：機車 → 前面 $n-1$ 格任意停滿；汽車 → 前面 $n-2$ 格；公車 → 前面 $n-3$ 格。
        - $a_n=a_{n-1}+a_{n-2}+a_{n-3}$，$a_0=1$（空的也算一種）、$a_1=1$、$a_2=2$。
        - $a_3=4$、$a_4=7$、$a_5=13$、$a_6=$ **24**。
    - **(b) 汽車有 2 色**：最後一台是汽車時有 2 種，那一項乘 2：$b_n=b_{n-1}+2b_{n-2}+b_{n-3}$，$b_0=1$、$b_1=1$、$b_2=b_1+2b_0=3$。
        - $b_3=3+2+1=6$、$b_4=6+6+1=13$、$b_5=13+12+3=28$、$b_6=28+26+6=$ **60**。

    我用程式把所有停法列出來數過，答案一樣。


**考古變化 2.**（改自 [114 Q6](#ex-114-q6)・改數字）程式 P1 每次跑 1 秒；P2 每次跑 2 秒，而且有 2 種不同的任務。把 $n$ 秒剛好填滿的排法有 $a_n$ 種，寫出遞迴式，並解出一般式。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 P2 跑 4 秒，特徵方程是 4 次、根不好算；這題 P2 跑 2 秒，特徵根是整數，可以一路解到底。
    - **遞迴**：最後一個是 P1 → $a_{n-1}$；最後一個是 P2（2 種）→ $2a_{n-2}$。$a_n=a_{n-1}+2a_{n-2}$，$a_0=1$、$a_1=1$。
    - **特徵方程**：$r^2-r-2=0$，$(r-2)(r+1)=0$，$r=2,-1$。
    - **代初始值**：$a_n=c_1 2^n+c_2(-1)^n$；$c_1+c_2=1$、$2c_1-c_2=1$，得 $c_1=\frac23$、$c_2=\frac13$。
    - **答案**：$a_n=\frac{2^{n+1}+(-1)^n}{3}$。驗算 $a_2=a_1+2a_0=3$，公式 $\frac{8+1}{3}=3$ ✓。

    我用程式把 $n\le12$ 的排法全部列出來數過，跟公式一樣。


**考古變化 3.**（改自 [111 Q6](#ex-111-q6)・改條件）長度 $n$ 的三進位字串（由 0、1、2 組成）中，沒有兩個 0 相鄰的有 $a_n$ 個。寫出遞迴式和初始值，並求 $a_6$。

??? quiz "看完整解答"
    - **跟原題差在哪**：二進位換成三進位，「最後一位不是 0」的情況從 1 種變成 2 種，遞迴的係數會跟著變。
    - **看最後一位**：
        - 最後一位是 1 或 2（2 種）：前面 $n-1$ 位任意合法 → $2a_{n-1}$。
        - 最後一位是 0：倒數第二位只能是 1 或 2（2 種），再前面 $n-2$ 位任意合法 → $2a_{n-2}$。
    - **遞迴**：$a_n=2a_{n-1}+2a_{n-2}$，$a_1=3$、$a_2=8$（9 個字串扣掉 00）。
    - **往下算**：$a_3=22$、$a_4=60$、$a_5=164$、$a_6=$ **448**。

    我用程式把所有情況列出來數過，答案一樣。


**考古變化 4.**（改自 [113 Q9](#ex-113-q9)・改條件）解 $a_{n+2}+4a_n=0$，$a_0=1$、$a_1=2$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的特徵根 $\pm i$ 長度是 1；這題是 $\pm2i$，長度 $\rho=2$，答案要多乘 $2^n$。
    - **特徵方程**：$r^2+4=0$，$r=\pm2i=2e^{\pm i\pi/2}$，所以 $\rho=2$、$\theta=\frac\pi2$。
    - **一般式**：$a_n=2^n\left(A\cos\frac{n\pi}{2}+B\sin\frac{n\pi}{2}\right)$。
    - **代初始值**：$a_0=A=1$；$a_1=2B=2$，$B=1$。
    - **答案**：$a_n=2^n\left(\cos\frac{n\pi}{2}+\sin\frac{n\pi}{2}\right)$，數列是 $1,2,-4,-8,16,32,\dots$（每兩項變號一次，大小每次乘 2）。

    我用程式把遞迴算到 $n=19$，跟公式一樣。


**考古變化 5.**（改自 [111 Q7](#ex-111-q7)・改數字）$p_n=p_{n-1}-0.2\,p_{n-2}$，$p_0=0$、$p_1=1$。(a) 特徵根是實數還是複數？(b) 第一個讓 $p_n\lt 0.01$ 的 $n$ 是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題係數 0.3，判別式 $1-1.2\lt 0$，特徵根是複數；這題係數 0.2，判別式 $1-0.8=0.2\gt 0$，特徵根是兩個實數 $\frac{1\pm\sqrt{0.2}}{2}\approx0.724,\ 0.276$，都在 0 和 1 之間，數列會一路遞減到 0，不會正負震盪。
    - **(b) 直接遞推比解公式快**（每一步 $p_n=p_{n-1}-0.2\,p_{n-2}$）：

        | $n$ | $p_n$ |
        |---|---|
        | 2 | 1.00000 |
        | 3 | 0.80000 |
        | 4 | 0.60000 |
        | 5 | 0.44000 |
        | 6 | 0.32000 |
        | 7 | 0.23200 |
        | 8 | 0.16800 |
        | 9 | 0.12160 |
        | 10 | 0.08800 |
        | 11 | 0.06368 |
        | 12 | 0.04608 |
        | 13 | 0.03334 |
        | 14 | 0.02413 |
        | 15 | 0.01746 |
        | 16 | 0.01263 |
        | 17 | 0.00914 |

    - **答案**：(a) 兩個相異實根 (b) $n=$ **17**（$p_{16}\approx0.0126$ 還沒低於 0.01）。

    我用程式以分數精確地遞推過，答案一樣。


**考古變化 6.**（改自 [114 Q9](#ex-114-q9)・換數字）$a_n\gt 0$，$a_{n+2}^2-5a_{n+1}^2+6a_n^2=4n$，$a_0=2$、$a_1=3$。求 $a_n$。

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣先換元 $b_n=a_n^2$ 變成線性；特徵根換成 2、3，右邊換成 $4n$。
    - **換元**：$b_{n+2}-5b_{n+1}+6b_n=4n$，$b_0=4$、$b_1=9$。
    - **齊次解**：$r^2-5r+6=0$，$r=2,3$。
    - **特解**：猜 $An+B$（1 不是特徵根）。代入：$[A(n+2)+B]-5[A(n+1)+B]+6[An+B]=2An+(-3A+2B)$。對照 $4n$：$2A=4$、$-3A+2B=0$，得 $A=2$、$B=3$。
    - **一般解**：$b_n=c_1 2^n+c_2 3^n+2n+3$。代 $b_0=4$：$c_1+c_2=1$；代 $b_1=9$：$2c_1+3c_2=4$。解得 $c_1=-1$、$c_2=2$。
    - **答案**：$b_n=2\cdot3^n-2^n+2n+3$，所以 $a_n=\sqrt{2\cdot3^n-2^n+2n+3}$。
    - **驗算**：$b_2=5\cdot9-6\cdot4+4\cdot0=21$，公式 $18-4+4+3=21$ ✓。

    我用程式把遞迴算到 $n=21$，跟公式一樣。


**考古變化 7.**（改自 [101 Q2](#ex-101-q2)・改遞迴）解 $T(1)=1$、$T(n)=4T(n/2)+n^2$（$n=2^k$）。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題每層只加 $\log n$、只遞迴一次；這題遞迴 4 次又加 $n^2$，要先「除掉 $4^k$」才好一路加下去。
    - **令 $n=2^k$**：$a_k=T(2^k)$，$a_k=4a_{k-1}+4^k$，$a_0=1$。
    - **兩邊除以 $4^k$**：令 $c_k=\frac{a_k}{4^k}$，得 $c_k=c_{k-1}+1$，$c_0=1$，所以 $c_k=k+1$。
    - **答案**：$a_k=4^k(k+1)$，也就是 $T(n)=n^2(\log_2n+1)$，$T(n)=\Theta(n^2\log n)$。
    - **驗算**：$T(2)=4\cdot1+4=8$，公式 $4\cdot(1+1)=8$ ✓。
    - **跟 Master Theorem 對照**：$a=4$、$b=2$，$n^{\log_ba}=n^2$ 跟 $f(n)=n^2$ 一樣大，屬於「平手」的情況，多一個 $\log n$。

    我用程式把 $k\le12$ 都算過，跟公式一樣。


### 單元 4 小考 {#u4-quiz}

**4-1.** 長度 $n$ 的三進位字串（0、1、2）中沒有連續兩個 0 的個數，寫出遞迴與初始值。

??? quiz "看答案"
    看最後一位：

    - **最後一位是 1 或 2**（2 種）：前面 $n-1$ 位只要合法 → $2a_{n-1}$
    - **最後一位是 0**：倒數第二位不能是 0，只能是 1 或 2（2 種），再前面 $n-2$ 位合法 → $2a_{n-2}$

    $a_n=2a_{n-1}+2a_{n-2}$。

    初始值：$a_1=3$（0、1、2 都可以）；$a_2=3^2-1=8$（全部 9 個扣掉 00）。

    驗算 $a_3=2\times8+2\times3=22$：全部 27 個，含 00 的有 000、001、002、100、200 共 5 個，$27-5=22$ ✓。

**4-2.** 用 $1\times1$ 磁磚和 $1\times2$ 磁磚鋪 $1\times n$ 的走道，$1\times2$ 磁磚有 2 種顏色。寫出遞迴並求解。

??? quiz "看答案"
    **建遞迴**：最後一塊是 $1\times1$ → $a_{n-1}$；最後一塊是 $1\times2$（2 種顏色）→ $2a_{n-2}$。所以 $a_n=a_{n-1}+2a_{n-2}$。

    **初始值**：$a_1=1$；$a_2=3$（兩塊 $1\times1$，或一塊 $1\times2$ 選 2 種顏色）。

    **求解**：特徵方程 $r^2-r-2=0$，$(r-2)(r+1)=0$，$r=2,-1$，$a_n=A\cdot2^n+B(-1)^n$。

    - $a_1$：$2A-B=1$
    - $a_2$：$4A+B=3$

    相加 $6A=4$，$A=\frac23$、$B=\frac13$。

    **$a_n=\frac{2^{n+1}+(-1)^n}{3}$**。驗算 $a_3=\frac{16-1}{3}=5=a_2+2a_1=3+2$ ✓。

**4-3.** 解 $a_n=4a_{n-1}-4a_{n-2}$，$a_0=1$、$a_1=6$。

??? quiz "看答案"
    特徵方程 $r^2-4r+4=0$，$(r-2)^2=0$，重根 2 → $a_n=(A+Bn)2^n$。

    - $a_0$：$(A+0)\cdot1=1$ → $A=1$
    - $a_1$：$(1+B)\cdot2=6$ → $B=2$

    **$a_n=(1+2n)2^n$**。驗算 $a_2=4\times6-4\times1=20$，公式 $(1+4)\times4=20$ ✓。

**4-4.** 解 $a_n=3a_{n-1}+2^n$，$a_0=1$。

??? quiz "看答案"
    **齊次解**：$a_n=3a_{n-1}$ → $c\cdot3^n$。

    **特解**：右邊是 $2^n$，2 不是特徵根，猜 $A\cdot2^n$。代入：$A\cdot2^n=3A\cdot2^{n-1}+2^n$，兩邊除以 $2^{n-1}$：$2A=3A+2$，$A=-2$。特解 $-2\cdot2^n=-2^{n+1}$。

    **通解**：$a_n=c\cdot3^n-2^{n+1}$。代 $a_0=1$：$c-2=1$，$c=3$。

    **$a_n=3^{n+1}-2^{n+1}$**。驗算 $a_1=9-4=5=3\times1+2$ ✓。

**4-5.** 解 $a_n=2a_{n-1}-2a_{n-2}$，$a_0=a_1=1$。

??? quiz "看答案"
    特徵方程 $r^2-2r+2=0$，$r=\frac{2\pm\sqrt{4-8}}{2}=1\pm i$。

    **換成極式**：$\rho=\sqrt{1^2+1^2}=\sqrt2$；$\cos\theta=\frac{1}{\sqrt2}$、$\sin\theta=\frac1{\sqrt2}$，$\theta=\frac\pi4$。

    通解 $a_n=(\sqrt2)^n\left(A\cos\frac{n\pi}4+B\sin\frac{n\pi}4\right)$。

    - $a_0$：$1\cdot(A\cdot1+0)=1$ → $A=1$
    - $a_1$：$\sqrt2\left(\frac{\sqrt2}{2}+B\frac{\sqrt2}{2}\right)=1+B=1$ → $B=0$

    **$a_n=(\sqrt2)^n\cos\frac{n\pi}{4}$**。驗算 $a_2=2\times1-2\times1=0$，公式 $2\cos\frac\pi2=0$ ✓；$a_3=2\times0-2\times1=-2$，公式 $2\sqrt2\cos\frac{3\pi}4=-2$ ✓。

## 單元 5：數論 {#u5}

!!! key "一句話重點"
    數論題只用到三個工具：**gcd 是線性組合**、**歐幾里得演算法**、**同餘可以加減乘**。

### 5.0 觀念課：整除、gcd 與時鐘算術 {#u5-0}

#### gcd 為什麼是「線性組合」

**線性組合**是 $ax+by$（$x,y$ 是整數，可以是負的）。拿 $a=12$、$b=8$ 試幾組：

| $x$、$y$ | $12x+8y$ |
|---|---|
| 1、0 | 12 |
| 0、1 | 8 |
| 1、−1 | **4** |
| −1、2 | 4 |
| 2、−3 | 0 |
| 1、1 | 20 |

湊得出來的數都是 4 的倍數，而且 4 本身湊得出來。4 剛好就是 $\gcd(12,8)$。這不是巧合，要分兩個方向看：

**關鍵事實（方向一）：公因數一定整除線性組合**。如果 $d$ 同時整除 $a$ 和 $b$，那 $d$ 一定整除 $ax+by$。理由：$a=dp$、$b=dq$，所以 $ax+by=d(px+qy)$。所以 $ax+by$ 湊出來的數全都是 gcd 的倍數，正的線性組合不可能比 gcd 還小。

**方向二：gcd 一定湊得出來**（Bézout 定理）。下一段的歐幾里得演算法，每一步的餘數都是 $a$、$b$ 的線性組合（餘數 ＝ 被除數 − 商 × 除數），最後一個不是 0 的餘數就是 gcd，所以 gcd 也是線性組合。再下一段的「往回代」就是把它的係數找出來。

**合起來**：gcd 是 $ax+by$ 能湊出來的**最小正整數**（[5.1](#u5-1) 的定理）。

**最常用的結論**：只要湊出 $ax+by=1$，任何公因數都要整除 1，只能是 1，所以 $a$、$b$ **互質**。[112 Q2](#ex-112-q2) 就是這樣證的。

#### 歐幾里得演算法為什麼對

設 $a=qb+r$（$r=a\bmod b$）。**$(a,b)$ 和 $(b,r)$ 的公因數完全一樣**，兩個方向都用上面的關鍵事實：

- $d$ 整除 $a$、$b$ ⇒ $d$ 整除 $r=a-qb$。
- $d$ 整除 $b$、$r$ ⇒ $d$ 整除 $a=qb+r$。

公因數一樣，最大的那個當然也一樣：$\gcd(a,b)=\gcd(b,r)$。每做一步數字就變小（$r\lt b$），一定會做到餘數是 0；這時 $\gcd(g,0)=g$（任何數都整除 0），所以最後那個除數 $g$ 就是答案。

$\gcd(48,18)$：

| 算式 | 意思 |
|---|---|
| $48=2\times18+12$ | $\gcd(48,18)=\gcd(18,12)$ |
| $18=1\times12+6$ | $=\gcd(12,6)$ |
| $12=2\times6+0$ | $=6$ |

**用圖看**：$48\times18$ 的長方形一直切掉最大的正方形，就是在做「大的除以小的」。切掉幾個正方形就是商，剩下的那條就是餘數：

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="48 × 18 的長方形先切掉兩個 18 × 18 的正方形，剩下 12 × 18；再切掉一個 12 × 12，剩下 12 × 6；最後兩個 6 × 6 剛好鋪滿。最後的正方形邊長 6 就是 gcd(48, 18)。">
<rect class="fb" x="36" y="30" width="108" height="108"/>
<text x="90" y="84" text-anchor="middle" dominant-baseline="central" class="tb">18 × 18</text>
<rect class="fb" x="144" y="30" width="108" height="108"/>
<text x="198" y="84" text-anchor="middle" dominant-baseline="central" class="tb">18 × 18</text>
<rect class="fc" x="252" y="30" width="72" height="72"/>
<text x="288" y="66" text-anchor="middle" dominant-baseline="central" class="tc">12 × 12</text>
<rect class="fa" x="252" y="102" width="36" height="36"/>
<text x="270" y="120" text-anchor="middle" dominant-baseline="central" class="ta">6</text>
<rect class="fa" x="288" y="102" width="36" height="36"/>
<text x="306" y="120" text-anchor="middle" dominant-baseline="central" class="ta">6</text>
<line class="arw" x1="36" y1="14" x2="324" y2="14"/>
<line class="arw" x1="36" y1="9" x2="36" y2="19"/>
<line class="arw" x1="324" y1="9" x2="324" y2="19"/>
<rect x="165" y="5" width="30" height="18" style="fill:var(--card)"/>
<text x="180" y="14" text-anchor="middle" dominant-baseline="central" class="sm mono">48</text>
<line class="arw" x1="20" y1="30" x2="20" y2="138"/>
<line class="arw" x1="15" y1="30" x2="25" y2="30"/>
<line class="arw" x1="15" y1="138" x2="25" y2="138"/>
<rect x="10" y="75" width="20" height="18" style="fill:var(--card)"/>
<text x="20" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">18</text>
</svg>
<figcaption>切掉 2 個 18 × 18（48 ＝ 2 × 18 ＋ 12）、1 個 12 × 12（18 ＝ 1 × 12 ＋ 6），最後 2 個 6 × 6 剛好鋪滿：gcd ＝ 6</figcaption>
</figure>

#### 往回代：求模反元素

求 $7^{-1}\bmod10$，也就是找 $x$ 使 $7x\equiv1\pmod{10}$。

1. 歐幾里得：$10=1\times7+3$、$7=2\times3+1$。
2. 從最後一式往回代。先把每一式寫成「餘數 ＝ 被除數 − 商 × 除數」：$3=10-1\times7$、$1=7-2\times3$。
    - 從最後一式出發：$1=7-2\times3$
    - 把 3 換成 $10-7$：$1=7-2\times(10-7)$
    - 整理成「幾個 7、幾個 10」：$1=7-2\times10+2\times7=3\times7-2\times10$
3. 兩邊 mod 10：$3\times7\equiv1$，所以 $7^{-1}\equiv3$。驗算 $21=2\times10+1$ ✓。

**往回代的訣竅**：每一步都把「餘數」換成「上一行的被除數 − 商 × 除數」，只保留兩個原始數字。

#### 同餘：時鐘上的算術

$a\equiv b\pmod n$ 就是「$a$ 和 $b$ 除以 $n$ 餘數一樣」，像時鐘上 13 點和 1 點是同一個位置（mod 12）。

- **加、減、乘都可以先 mod 再算**：$(a\times b)\bmod n=((a\bmod n)\times(b\bmod n))\bmod n$。
    - **為什麼**：寫成 $a=nq_1+r_1$、$b=nq_2+r_2$，相乘 $ab=n(nq_1q_2+q_1r_2+q_2r_1)+r_1r_2$。前面那一大串是 $n$ 的倍數，除以 $n$ 的餘數只看 $r_1r_2$。加、減也一樣。
    - **例**：$17\times23\bmod5$：$17\equiv2$、$23\equiv3$，$2\times3=6\equiv1$。直接算 $17\times23=391=78\times5+1$，一樣餘 1。
- **除法不能直接做**：$2\times3\equiv2\times8\pmod{10}$（都是 6），但 $3\not\equiv8\pmod{10}$，所以不能兩邊「除以 2」。要改成**乘反元素**：$a^{-1}$ 是滿足 $a\cdot a^{-1}\equiv1\pmod n$ 的數。
- **誰有反元素**：$ax\equiv1\pmod n$ 等於 $ax+ny=1$ 有整數解，由上面 gcd 的事實，**$\gcd(a,n)=1$ 才有**。2 跟 10 不互質，沒有反元素，上面的「除以 2」才會出錯。

**次方會循環**：3 的次方 mod 7 依序是 3、2、6、4、5、1，然後重複（每次乘 3 再 mod 7，結果只有 1～6 六種可能，遲早會重複）。週期 6 剛好是 $7-1$，這不是巧合，就是下面的 Fermat 小定理。

<figure class="fig">
<svg viewBox="0 0 360 236" role="img" aria-label="1 到 6 排成一圈，每乘一次 3 再 mod 7 就走到下一格：1、3、2、6、4、5，第 6 步回到 1。所以 3 的次方 mod 7 每 6 個循環一次，3 的 6 次方 ≡ 1。">
<path class="arw" d="M198.187,44.5 Q223.373,42.8756 230.3,57.8"/>
<polygon class="ah" points="233.7,65.0 226.2,59.7 234.4,55.8"/>
<path class="arw" d="M252.746,97 Q266.746,118 257.3,131.4"/>
<polygon class="ah" points="252.7,138.0 253.6,128.9 261.0,134.0"/>
<path class="arw" d="M234.56,170.5 Q223.373,193.124 207.0,191.7"/>
<polygon class="ah" points="199.1,191.0 207.4,187.2 206.6,196.2"/>
<path class="arw" d="M161.813,191.5 Q136.627,193.124 129.7,178.2"/>
<polygon class="ah" points="126.3,171.0 133.8,176.3 125.6,180.2"/>
<path class="arw" d="M107.254,139 Q93.2539,118 102.7,104.6"/>
<polygon class="ah" points="107.3,98.0 106.4,107.1 99.0,102.0"/>
<path class="arw-a" d="M125.44,65.5 Q136.627,42.8756 153.0,44.3"/>
<polygon class="ah-a" points="160.9,45.0 152.6,48.8 153.4,39.8"/>
<circle class="fc" cx="180" cy="34" r="19"/>
<text x="180" y="34" text-anchor="middle" dominant-baseline="central" class="mono">1</text>
<text x="180" y="2" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">0</tspan><tspan dy="6">、3</tspan><tspan font-size="10" dy="-6">6</tspan></text>
<circle class="box" cx="252.746" cy="76" r="19"/>
<text x="252.746" y="76" text-anchor="middle" dominant-baseline="central" class="mono">3</text>
<text x="285.655" y="60" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">1</tspan></text>
<circle class="box" cx="252.746" cy="160" r="19"/>
<text x="252.746" y="160" text-anchor="middle" dominant-baseline="central" class="mono">2</text>
<text x="285.655" y="176" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">2</tspan></text>
<circle class="box" cx="180" cy="202" r="19"/>
<text x="180" y="202" text-anchor="middle" dominant-baseline="central" class="mono">6</text>
<text x="180" y="234" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">3</tspan></text>
<circle class="box" cx="107.254" cy="160" r="19"/>
<text x="107.254" y="160" text-anchor="middle" dominant-baseline="central" class="mono">4</text>
<text x="74.3449" y="176" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">4</tspan></text>
<circle class="box" cx="107.254" cy="76" r="19"/>
<text x="107.254" y="76" text-anchor="middle" dominant-baseline="central" class="mono">5</text>
<text x="74.3449" y="60" text-anchor="middle" dominant-baseline="central" class="sm">3<tspan font-size="10" dy="-6">5</tspan></text>
<text x="180" y="110" text-anchor="middle" dominant-baseline="central" class="ta">× 3</text>
<text x="180" y="130" text-anchor="middle" dominant-baseline="central" class="sm mono">mod 7</text>
</svg>
<figcaption>每乘一次 3（再 mod 7）就往下走一格，走 6 步回到 1</figcaption>
</figure>

**Fermat 小定理**：$p$ 是質數、$p\nmid a$ 時，$a^{p-1}\equiv1\pmod p$。

**為什麼（用 $p=7$、$a=3$ 看）**：把 1～6 都乘 3 再 mod 7：

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $3k\bmod7$ | 3 | 6 | 2 | 5 | 1 | 4 |

下面那一列還是 1～6，只是順序打亂。兩列各自乘起來，結果在 mod 7 下相等：
$$\begin{aligned}&(3\cdot1)(3\cdot2)\cdots(3\cdot6)\\&\equiv1\cdot2\cdots6\pmod7\end{aligned}$$
左邊是 $3^6\cdot6!$，右邊是 $6!$。$6!$ 跟 7 互質，有反元素，兩邊可以消掉，得到 $3^6\equiv1\pmod7$。

**一般的 $p$ 也一樣**：$a,2a,\dots,(p-1)a$ 除以 $p$ 的餘數兩兩不同（如果 $ia\equiv ja$，兩邊乘 $a^{-1}$ 得 $i\equiv j$），也都不是 0（$p$ 是質數，不整除 $i$ 也不整除 $a$，就不整除 $ia$），所以剛好是 $1,\dots,p-1$ 重新排列。兩邊相乘再消掉 $(p-1)!$，就是 $a^{p-1}\equiv1$。

**週期不一定剛好是 $p-1$**：2 的次方 mod 7 是 2、4、1，週期 3。Fermat 只保證乘到第 $p-1$ 次一定回到 1，所以週期一定**整除** $p-1$（[115 A7](#ex-115-a7) 會用到）。

**算大次方**：$3^{100}\bmod7$。$100=6\times16+4$，所以 $3^{100}=(3^6)^{16}\cdot3^4\equiv1^{16}\cdot3^4=81\equiv4$（$81=11\times7+4$）。

!!! key "數論題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 證明兩個式子互質 | 交叉乘係數消掉 $n$，湊出線性組合 ＝ 1 |
    | gcd | 歐幾里得：大的 mod 小的，一直做到餘數 0 |
    | 模反元素 $a^{-1}\bmod n$ | 擴展歐幾里得：往回代或往下填表；$\gcd(a,n)=1$ 才有 |
    | 大次方 mod $p$ | 找循環（或用 Fermat：$a^{p-1}\equiv1$），指數 mod 週期 |
    | 最小的 $x$ 使 $a^x\equiv1$ | 答案一定整除 $p-1$，只要試它的因數 |
    | 解 $ax\equiv b\pmod n$ | $d=\gcd(a,n)$；$d\nmid b$ 無解，否則除以 $d$ 再乘反元素（[5.3](#u5-3)） |

    名詞對照：gcd（最大公因數）、linear combination（線性組合）、modular inverse（模反元素）、congruence（同餘）、order（階：最小的 $x$ 使 $a^x\equiv1$）。

!!! read "還不懂？看別人怎麼講"
    - **中文簡報**：成大 ACM [第 14 週數論簡報](https://hackmd.io/@nckuacm/rJhRPee2U)（同餘、gcd、擴展歐幾里得）。它用**往前填表**的方式求 $ax+by=\gcd$（以 786 和 186 為例），跟這節「往回代」是同一件事的另一種寫法，兩種挑一種順手的練熟。
    - **中文筆記**：[數論（模逆元、費馬小定理、歐幾里得、裴蜀定理）](https://hackmd.io/@LeeShoWhaodian/2024-number-theory)，偏程式競賽，證明寫得完整；[歐幾里得演算法為什麼正確](https://hackmd.io/@NTNUCSIE112/DM109-2_3)（師大離散筆記）。
    - **英文講義**：Emory 大學的〈[Fermat's Little Theorem](https://math.oxford.emory.edu/site/math125/fermatsLittleTheorem/)〉，用的就是上面「乘上 $a$ 只是重新排列」的證明。

#### 換你試試

**T-1.** 用歐幾里得演算法算 $\gcd(84,36)$。

??? quiz "看答案"
    $84=2\times36+12$、$36=3\times12+0$，答案 12。

**T-2.** 求 $5^{-1}\bmod12$。

??? quiz "看答案"
    $12=2\times5+2$、$5=2\times2+1$；$1=5-2\times2=5-2(12-2\times5)=5\times5-2\times12$。所以 $5^{-1}\equiv5$（$25=2\times12+1$ ✓）。

**T-3.** $2^{50}\bmod7$？

??? quiz "看答案"
    $2^3=8\equiv1$，$50=3\times16+2$，$2^{50}\equiv2^2=4$。

### 5.1 gcd 與線性組合 {#u5-1}

**定理（Bézout）**：$\gcd(a,b)$ 是 $ax+by$ 能表示的最小正整數。理由在 [5.0](#u5-0)：所有的 $ax+by$ 都是 gcd 的倍數，而 gcd 本身用歐幾里得演算法往回代一定湊得出來。所以只要找到 $ax+by=1$，就證明了 $a,b$ 互質。

**怎麼湊**（證明兩個含 $n$ 的式子互質）：讓 $n$ 互相抵消。下面的 $12n$ 和 $8n$，最小公倍數是 $24n$，所以第一個乘 2、第二個乘 3，再相減，$n$ 就不見了，剩下的常數如果是 1 就證完。

<div id="ex-112-q2"></div>

!!! example "112 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. [10%] Prove that for any $n\in Z^+$, $12n+17$ and $8n+11$ are co-prime.

    </div>

    **這題在問什麼**　co-prime（互質）是「最大公因數是 1」。要證明：不管 $n$ 是哪個正整數（for any $n\in Z^+$），$12n+17$ 和 $8n+11$ 的最大公因數都是 1。例：$n=1$ 時是 29 和 19，$n=2$ 時是 41 和 27，都互質。題目要的是對所有 $n$ 都成立的證明，不能只舉例。

    **怎麼解**

    1. 找兩個係數讓 $n$ 消掉：$12n$ 和 $8n$ 的最小公倍數是 $24n$，所以第一個乘 2、第二個乘 3，再相減。
    2. 相減剩下 1。
    3. 用 [5.1](#u5-1) 的事實：公因數整除任何線性組合，所以公因數整除 1。

    **詳解**　想辦法消掉 $n$：${2{(12n+17)}-3{(8n+11)}}={24n+34-24n-33}=1$。

    設 $d=\gcd{(12n+17,8n+11)}$，則 $d$ 整除兩者的任何線性組合，所以 $d\mid1$，$d=1$。∎

    **為什麼 $d$ 整除線性組合**：$d$ 整除兩個數，就能寫成 ${12n+17}=ds$、${8n+11}=dt$（$s,t$ 是整數）。${2{(12n+17)}-3{(8n+11)}}=d{(2s-3t)}$ 也是 $d$ 的倍數。

<div class="vq" data-qid="v-112-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q2.** 同樣是證明兩個一次式互質，換成 ${21n+4}$ 和 ${14n+3}$。

<div class="en-q" markdown="1">

Prove that for any ${n\in Z^+}$, ${21n+4}$ and ${14n+3}$ are co-prime.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　找整數 $x$、$y$，讓 ${x(21n+4)+y(14n+3)}$ 裡的 $n$ 消掉、剩下 1：21 和 14 的最小公倍數是 42，所以用 ${3(14n+3)-2(21n+4)}$。

    **詳解**　設 $d$ 是兩數的最大公因數。$d$ 整除兩個數，就整除它們的任何整數組合：

    $$3(14n+3)-2(21n+4)=42n+9-42n-8=1$$

    所以 ${d\mid1}$，${d=1}$，兩數互質。

    用歐幾里得演算法也可以：${(21n+4)-(14n+3)=7n+1}$，${(14n+3)-2(7n+1)=1}$，所以 ${\gcd(21n+4,14n+3)=\gcd(7n+1,1)=1}$。

    **答案**：${3(14n+3)-2(21n+4)=1}$，所以最大公因數是 1。

</div>

<div id="ex-112-q8"></div>

!!! example "112 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. [10%] For $a,b,n\in\mathbf Z^+$ and $n\gt1$, prove that $a\equiv b\pmod n\Rightarrow\gcd{(a,n)}=\gcd{(b,n)}$.

    </div>

    **這題在問什麼**　$a,b,n$ 都是正整數，$n\gt1$。$a\equiv b\pmod n$ 是「$a$ 和 $b$ 除以 $n$ 的餘數一樣」。$\Rightarrow$ 是「如果……就……」：要證明只要 $a\equiv b$，$a$ 跟 $n$ 的最大公因數，就等於 $b$ 跟 $n$ 的最大公因數。例：$14\equiv4\pmod{10}$，$\gcd{(14,10)}=2=\gcd{(4,10)}$。

    **怎麼解**

    1. 把同餘寫成等式：$a={b+kn}$（$k$ 是整數）。
    2. 證明 $\gcd{(b,n)}\le\gcd{(a,n)}$：$b,n$ 的公因數也整除 $a$。
    3. 反過來同理，兩邊夾出相等。

    **詳解**　$a\equiv b$ 代表 $a={b+kn}$。

    設 $d=\gcd{(b,n)}$：$d\mid b$ 且 $d\mid n$ → $d\mid {b+kn}=a$，所以 $d$ 是 $a,n$ 的公因數，$d\le\gcd{(a,n)}$。

    同理（$b={a-kn}$）$\gcd{(a,n)}\le\gcd{(b,n)}$。兩邊夾，相等。∎

    **換個角度看**：上面其實證明了「$a,n$ 的公因數」和「$b,n$ 的公因數」是同一批數，所以最大的那個也一樣。這跟歐幾里得演算法 $\gcd{(a,b)}=\gcd{(b,a\bmod b)}$ 是同一個道理（[5.2](#u5-2)）。

<div class="vq" data-qid="v-112-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q8.** 同樣是同餘和最大公因數，這次也要判斷原題反過來成不成立。

<div class="en-q" markdown="1">

Let ${a,b,n\in\mathbf Z^+}$ and ${n\gt1}$.

(a) Prove that if ${a\equiv b\pmod n}$ and $d$ is a positive divisor of $n$, then ${a\equiv b\pmod d}$.

(b) Is the converse of the statement in the problem above true? That is, does ${\gcd(a,n)=\gcd(b,n)}$ imply ${a\equiv b\pmod n}$? Prove it or give a counterexample.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 同餘就是「差是 $n$ 的倍數」，再用整除的遞移性。(b) 找最大公因數一樣、但除以 $n$ 的餘數不一樣的例子：取 $n$ 是質數，$a$、$b$ 都不是 $n$ 的倍數就好。

    **詳解**　(a) ${a\equiv b\pmod n}$ 表示 ${n\mid(a-b)}$。${d\mid n}$ 而且 ${n\mid(a-b)}$，所以 ${d\mid(a-b)}$，也就是 ${a\equiv b\pmod d}$。

    (b) 不成立。反例：${n=5}$、${a=1}$、${b=2}$。${\gcd(1,5)=\gcd(2,5)=1}$，但 ${1-2=-1}$ 不是 5 的倍數，所以 ${1\not\equiv2\pmod5}$。

    原題說的是「同餘就有同樣的最大公因數」，反過來「最大公因數一樣」只告訴你兩個數和 $n$ 的共同因數一樣，餘數可以完全不同。

    **答案**：(a) 證明見詳解；(b) 不成立，例如 ${n=5}$、${a=1}$、${b=2}$。

</div>

### 5.2 歐幾里得演算法與模反元素 {#u5-2}

$\gcd(a,b)=\gcd(b,a\bmod b)$，一直做到餘數為 0。

<div id="ex-115-a4"></div>

!!! example "115 A4（7 分）"
    <div class="en-q" markdown="1">

    (A4) What is the greatest common divisor of 1,066,601 and 343,033?

    </div>

    **這題在問什麼**　求 1066601 和 343033 的最大公因數（greatest common divisor，gcd）。簡答題，只寫答案。數字太大，質因數分解不實際，要用歐幾里得演算法（輾轉相除）。

    **怎麼解**

    1. 大的除以小的，取餘數：$\gcd{(a,b)}=\gcd{(b,a\bmod b)}$。
    2. 換成（除數、餘數）再做一次，一直做到餘數是 0。
    3. 最後一個不是 0 的餘數（也就是最後的除數）就是 gcd。

    **詳解**

    | $a$ | $b$ | 商 | $a\bmod b$ |
    |---|---|---|---|
    | 1066601 | 343033 | 3 | 37502 |
    | 343033 | 37502 | 9 | 5515 |
    | 37502 | 5515 | 6 | 4412 |
    | 5515 | 4412 | 1 | 1103 |
    | 4412 | 1103 | 4 | 0 |

    **答案**：1103。

    **每一列怎麼算**：例如第一列，${343033\times3}=1029099$，${1066601-1029099=37502}$。商大概是多少，先看前幾位估：${1066\div343}\approx3$。

<div class="vq" data-qid="v-115-a4" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A4.** 同樣是兩個大數字的最大公因數，用歐幾里得演算法。

<div class="en-q" markdown="1">

What is the greatest common divisor of 1,005,973 and 611,161?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　輾轉相除：大的除以小的取餘數，再拿除數除以餘數，一直做到餘數是 0；最後一個不是 0 的餘數就是答案。

    **詳解**

    $$\begin{aligned}1005973&=1\times611161+394812\\611161&=1\times394812+216349\\394812&=1\times216349+178463\\216349&=1\times178463+37886\\178463&=4\times37886+26919\\37886&=1\times26919+10967\\26919&=2\times10967+4985\\10967&=2\times4985+997\\4985&=5\times997\end{aligned}$$

    最後一個不是 0 的餘數是 997。其實 ${1005973=997\times1009}$、${611161=997\times613}$，而 1009 和 613 互質。

    **答案**：997。

</div>

<div id="ex-113-q4"></div>

!!! example "113 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] If we can guarantee that $a$ and $b$ are relatively prime, there exists an inverse of $a$ under modulo $b$ as $a^{-1}\ (\text{mod } b)$. How can we find out $a^{-1}$ using Euclidean algorithm? (Hint: If $c$ is the greatest common divisor of $a$ and $b$, there exists a linear equation, $\exists x,y$ such that ${ax+by}=c$.)

    </div>

    **這題在問什麼**　$a$、$b$ 互質（relatively prime）時，$a$ 在 mod $b$ 之下有反元素 $a^{-1}$：${a\cdot a^{-1}}\equiv1\pmod b$。題目問：**怎麼用歐幾里得演算法把 $a^{-1}$ 找出來？**

    - 提示：gcd 一定能寫成 $ax+by$（$x,y$ 是整數）。互質時 gcd 是 1，所以有 ${ax+by}=1$。
    - 這題要的是「方法」：寫出步驟、說明為什麼對，最好再舉一個數字例子。

    **怎麼解**

    1. 對 $a,b$ 做歐幾里得演算法，做到餘數是 1。
    2. 往回代（或用下面的「往下填表」），把 1 寫成 $ax+by$。
    3. 兩邊 mod $b$：$by$ 是 $b$ 的倍數，變成 0，剩下 $ax\equiv1$，所以 $x$ 就是 $a^{-1}$。

    **詳解**

    1. 用歐幾里得演算法算 $\gcd{(a,b)}=1$，記下每一步 $r_{i}={r_{i-2}-q_ir_{i-1}}$。
    2. 從最後一步往回代，把 1 寫成 ${ax+by}=1$（擴展歐幾里得）。
    3. 兩邊 mod $b$：$ax\equiv1$，所以 $a^{-1}\equiv x\pmod b$，若 $x\lt 0$ 加上 $b$。

    **舉例**：求 $17^{-1}\bmod 43$。
    $43={2\cdot17+9}$、$17={1\cdot9+8}$、$9={1\cdot8+1}$。
    往回代：$1={9-8}={9-{(17-9)}}={2\cdot9-17}={2{(43-2\cdot17)}-17}={2\cdot43-5\cdot17}$。
    所以 $17^{-1}\equiv-5\equiv38\pmod{43}$。

    **往回代的訣竅**：每一步只換掉一個餘數。$1={9-8}$ 裡的 8 用 $8={17-9}$ 換掉，整理成 9 和 17 的組合；再把 9 用 $9={43-2\cdot17}$ 換掉，整理成 43 和 17 的組合。不想往回代，可以用下面的「往下填表」，一路往下算就好。

<div class="vq" data-qid="v-113-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q4.** 同樣是模反元素：先說明什麼時候不存在，再用歐幾里得演算法求一個。

<div class="en-q" markdown="1">

(a) Explain why 6 has no inverse under modulo 15.

(b) Use the Euclidean algorithm to find ${11^{-1}\ (\text{mod } 26)}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) $a$ 在 mod $b$ 有反元素，若且唯若 ${\gcd(a,b)=1}$。(b) 先輾轉相除做到餘數 1，再倒回去，把 1 寫成 ${26x+11y}$，$y$ 就是答案（調到 0 到 25 之間）。

    **詳解**　(a) ${\gcd(6,15)=3}$。如果 ${6x\equiv1\pmod{15}}$，就有整數 $k$ 讓 ${6x-15k=1}$；左邊是 3 的倍數、右邊是 1，不可能。所以 6 在 mod 15 沒有反元素。

    (b) 輾轉相除：

    $$\begin{aligned}26&=2\cdot11+4\\11&=2\cdot4+3\\4&=1\cdot3+1\end{aligned}$$

    倒回去：

    $$\begin{aligned}1&=4-3=4-(11-2\cdot4)=3\cdot4-11\\&=3(26-2\cdot11)-11=3\cdot26-7\cdot11\end{aligned}$$

    所以 ${-7\cdot11\equiv1\pmod{26}}$，${11^{-1}\equiv-7\equiv19}$。檢查：${11\cdot19=209=8\cdot26+1}$。

    **答案**：(a) ${\gcd(6,15)=3\ne1}$；(b) ${11^{-1}\equiv19\pmod{26}}$。

</div>

#### 不想往回代：往下填表

每一列都寫成 $r=43x+17y$。前兩列是 43（$x=1$、$y=0$）和 17（$x=0$、$y=1$）；之後每一列 ＝ **上上列 − 商 × 上一列**，商 $q$ 是上上列的 $r$ 除以上一列的 $r$：

| $r$ | 商 $q$ | $x$ | $y$ |
|---|---|---|---|
| 43 | | 1 | 0 |
| 17 | | 0 | 1 |
| 9 | 2 | 1 | −2 |
| 8 | 1 | −1 | 3 |
| 1 | 1 | 2 | −5 |

$r=1$ 那一列：$1=43\times2+17\times(-5)$，所以 $17^{-1}\equiv-5\equiv38$，跟往回代一樣。每一列都能驗算，例如 $43\times(-1)+17\times3=8$ ✓，算錯馬上看得出來。

**為什麼可以這樣算**：上上列和上一列都滿足 $r=43x+17y$，三個欄位一起做「上上列 − 商 × 上一列」，等式還是成立（兩個等式相減、乘倍數，等號不變）。而 $r$ 那一欄做的，正好就是歐幾里得演算法的「被除數 − 商 × 除數 ＝ 餘數」，所以 $r$ 會一路變小，停在 gcd。

<div id="ex-110-q7"></div>

!!! example "110 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] Find $[23]^{-1}$ in $Z_{82}$ by Euclidean algorithm.

    </div>

    **這題在問什麼**　$Z_{82}$ 是 mod 82 的世界，$[23]$ 是 23 所在的同餘類。$[23]^{-1}$ 是 23 的乘法反元素：找 $x$ 讓 ${23x}\equiv1\pmod{82}$。題目指定用歐幾里得演算法（by Euclidean algorithm），要寫出輾轉相除和往回代的過程。

    **怎麼解**

    1. 輾轉相除算 $\gcd{(82,23)}$，確定是 1（是 1 反元素才存在）。
    2. 往回代（或用上面的往下填表），把 1 寫成「82 的倍數 ＋ 23 的倍數」。
    3. 23 的係數就是反元素，化成 0 到 81 之間的數。

    **詳解**　輾轉相除：

    $$\begin{aligned}82&=3\cdot23+13\\23&=1\cdot13+10\\13&=1\cdot10+3\\10&=3\cdot3+1\end{aligned}$$

    gcd 是 1。往回代，每一步只換掉一個餘數：

    $$\begin{aligned}1&=10-3\cdot3\\&=10-3(13-10)\\&=4\cdot10-3\cdot13\\&=4(23-13)-3\cdot13\\&=4\cdot23-7\cdot13\\&=4\cdot23-7(82-3\cdot23)\\&=25\cdot23-7\cdot82\end{aligned}$$

    所以 ${25\cdot23}\equiv1\pmod{82}$。

    **用往下填表**（每一列都寫成 $r={82x+23y}$，做法見上面）：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 82 | | 1 | 0 |
    | 23 | | 0 | 1 |
    | 13 | 3 | 1 | −3 |
    | 10 | 1 | −1 | 4 |
    | 3 | 1 | 2 | −7 |
    | 1 | 3 | −7 | 25 |

    最後一列：$1={82\times(-7)+23\times25}$，一樣得到 25。

    **答案**：$[23]^{-1}=[25]$。

<div class="vq" data-qid="v-110-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q7.** 同樣是用歐幾里得演算法求反元素，換成 $Z_{100}$ 裡的 $[37]$。

<div class="en-q" markdown="1">

Find $[37]^{-1}$ in $Z_{100}$ by Euclidean algorithm.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　輾轉相除做到餘數 1，再一步一步倒回去，每一步把最小的那個餘數換掉，最後寫成 ${100x+37y=1}$。

    **詳解**

    $$\begin{aligned}100&=2\cdot37+26\\37&=1\cdot26+11\\26&=2\cdot11+4\\11&=2\cdot4+3\\4&=1\cdot3+1\end{aligned}$$

    倒回去：

    $$\begin{aligned}1&=4-3=3\cdot4-11\\&=3\cdot26-7\cdot11\\&=10\cdot26-7\cdot37\\&=10\cdot100-27\cdot37\end{aligned}$$

    每一行都是把上一行最小的數用輾轉相除那一行換掉：${3=11-2\cdot4}$、${4=26-2\cdot11}$、${11=37-26}$、${26=100-2\cdot37}$。

    所以 ${-27\cdot37\equiv1\pmod{100}}$，${[37]^{-1}=[-27]=[73]}$。檢查：${37\cdot73=2701=27\cdot100+1}$。

    **答案**：${[37]^{-1}=[73]}$。

</div>

### 5.3 質數與同餘 {#u5-3}

<div id="ex-113-q3"></div>

!!! example "113 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. [10%] Prove that the number of primes is infinite.

    </div>

    **這題在問什麼**　證明質數有無限多個。這是歐幾里得的經典證明，用反證法：假設只有有限多個，推出矛盾。

    **怎麼解**

    1. 反證：假設質數只有 $p_1,\dots,p_k$ 這些。
    2. 造一個新數 $N={p_1p_2\cdots p_k+1}$。
    3. $N$ 一定有質因數，但它除以清單上每個質數都餘 1，所以它的質因數不在清單上，矛盾。

    **詳解**　反證：假設質數只有 $p_1,\dots,p_k$。令 $N={p_1p_2\cdots p_k+1}$。

    $N\gt 1$，所以 $N$ 有某個質因數 $p$。$p$ 一定是某個 $p_i$，但 $N$ 除以任何 $p_i$ 都餘 1，矛盾。∎

    **兩個細節**

    - **為什麼 $N$ 一定有質因數**：$N$ 大於 1 的因數裡，最小的那個一定是質數（它如果能再拆，就有更小的因數）。
    - **常見的錯**：說「$N$ 是質數」。$N$ 不一定是質數，例如 ${2\cdot3\cdot5\cdot7\cdot11\cdot13+1}=30031={59\times509}$。證明只需要「$N$ 的質因數不在清單上」。

<div class="vq" data-qid="v-113-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q3.** 同樣用歐幾里得的反證法，證明「除以 4 餘 3」的質數有無限多個。

<div class="en-q" markdown="1">

Prove that there are infinitely many primes of the form ${4k+3}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　反證法：假設只有有限多個 ${p_1,\dots,p_r}$，造一個數 ${N=4p_1p_2\cdots p_r-1}$。$N$ 除以 4 餘 3，它的質因數裡一定有一個也是 ${4k+3}$ 型，但它不能是任何一個 $p_i$。

    **詳解**　假設 ${4k+3}$ 型的質數只有 ${p_1,p_2,\dots,p_r}$，令

    $$N=4p_1p_2\cdots p_r-1$$

    - $N$ 是奇數，所以它的質因數都是奇數，每一個不是 ${4k+1}$ 型就是 ${4k+3}$ 型。
    - ${4k+1}$ 型的數相乘還是 ${4k+1}$ 型：${(4a+1)(4b+1)=4(4ab+a+b)+1}$。$N$ 除以 4 餘 3，所以 $N$ 的質因數不可能全是 ${4k+1}$ 型，至少有一個 ${4k+3}$ 型的質因數 $q$。
    - 照假設，$q$ 是某一個 $p_i$。但 $p_i$ 整除 ${4p_1\cdots p_r}$，如果也整除 $N$，就整除兩者的差 1，不可能。

    矛盾，所以 ${4k+3}$ 型的質數有無限多個。用 $-1$ 而不用 $+1$：${4p_1\cdots p_r+1}$ 除以 4 餘 1，它的質因數可能全是 ${4k+1}$ 型，推不出矛盾。

    **答案**：假設只有有限多個，${N=4p_1\cdots p_r-1}$ 會有一個不在名單裡的 ${4k+3}$ 型質因數，矛盾。

</div>

<div id="ex-110-q2"></div>

!!! example "110 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. [10%] If $n\in\mathbf Z^+$ and $n$ is composite, then there is a prime $p$ such that $p\mid n$.

    </div>

    **這題在問什麼**　證明：正整數 $n$ 如果是合數（composite：大於 1、不是質數，可以拆成兩個比它小的正整數相乘），就一定有某個質數 $p$ 整除 $n$（$p\mid n$）。題目只寫了敘述，要你證明它。

    **怎麼解**

    1. 看 $n$ 所有大於 1 的正因數，這個集合不是空的（至少有 $n$ 自己）。
    2. 用良序原理取最小的那個，叫 $p$。
    3. 證明 $p$ 是質數：如果 $p$ 不是質數，它就有更小的因數，那個數也是 $n$ 的因數，跟「$p$ 最小」矛盾。

    **詳解**　令 $S=\{d\in\mathbf Z^+ : d\gt1,\ d\mid n\}$。$n\in S$，所以 $S\ne\emptyset$，由良序原理（[7.0](#u7-0)）$S$ 有最小元素 $p$。

    **$p$ 是質數**：假設不是，$p$ 可以寫成 $p=ab$，$1\lt a\lt p$。$a\mid p$、$p\mid n$，所以 $a\mid n$，$a\in S$；但 $a\lt p$，跟 $p$ 是 $S$ 的最小元素矛盾。所以 $p$ 是質數，而且 $p\mid n$。∎

    上面 [113 Q3](#ex-113-q3) 用到的「$N$ 一定有質因數」，就是這個結論。證明裡其實沒用到「合數」，任何大於 1 的正整數都有質因數。

<div class="vq" data-qid="v-110-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q2.** 同樣是合數和質因數，這次要證明一定有一個質因數不超過 $\sqrt n$。

<div class="en-q" markdown="1">

If ${n\in\mathbf Z^+}$ and $n$ is composite, prove that there is a prime $p$ such that ${p\mid n}$ and ${p\le\sqrt n}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　合數可以寫成 ${n=ab}$，${1\lt a\le b\lt n}$。比較小的 $a$ 不超過 $\sqrt n$；再用原題的結論：$a$ 有一個質因數 $p$，${p\le a\le\sqrt n}$，而且 ${p\mid n}$。

    **詳解**　$n$ 是合數，${n=ab}$，$a$、$b$ 都在 1 和 $n$ 之間，可以假設 ${a\le b}$。如果 ${a\gt\sqrt n}$，那 ${b\ge a\gt\sqrt n}$，${ab\gt n}$，矛盾；所以 ${a\le\sqrt n}$。

    ${a\gt1}$：$a$ 是質數就取 ${p=a}$；$a$ 是合數，照原題的結論有質數 ${p\mid a}$。兩種情況都有 ${p\mid a}$、${p\le a\le\sqrt n}$，又 ${a\mid n}$，所以 ${p\mid n}$。

    用途：判斷 $n$ 是不是質數，只要試除到 $\sqrt n$。例如 221：${\sqrt{221}\lt15}$，試 2、3、5、7、11、13，${13\times17=221}$，所以 221 不是質數。

    **答案**：寫成 ${n=ab}$（${a\le b}$），則 ${a\le\sqrt n}$，$a$ 的質因數 $p$ 就符合。

</div>

#### 因數個數：質因數分解後，每個次方各選一個

$n={p_1^{e_1}p_2^{e_2}\cdots p_k^{e_k}}$（質因數分解）。$n$ 的每個正因數都長成 ${p_1^{f_1}\cdots p_k^{f_k}}$，每個 $f_i$ 可以是 $0,1,\dots,e_i$，有 ${e_i+1}$ 種選法；不同的選法給不同的因數（質因數分解唯一）。乘法原理：

$$d(n)=(e_1+1)(e_2+1)\cdots(e_k+1)$$

**例子**：$400={2^4\cdot5^2}$，$d(400)={(4+1)(2+1)}=15$。把 15 個因數排成表，列是 2 的次方、行是 5 的次方：

| | $5^0$ | $5^1$ | $5^2$ |
|---|---|---|---|
| $2^0$ | 1 | 5 | 25 |
| $2^1$ | 2 | 10 | 50 |
| $2^2$ | 4 | 20 | 100 |
| $2^3$ | 8 | 40 | 200 |
| $2^4$ | 16 | 80 | 400 |

5 列 × 3 行 ＝ 15 格，每一格是一個因數，不重複也不遺漏。

**因數個數是奇數 ⇔ $n$ 是完全平方數**：因數兩兩配對 $d\leftrightarrow\frac nd$（例：400 的 2 配 200、16 配 25）。只有 $d=\frac nd$，也就是 $d=\sqrt n$ 時配不成對。所以平方數的因數個數是奇數，其他數是偶數。用公式看也一樣：$d(n)$ 是奇數 ⇔ 每個 ${e_i+1}$ 都是奇數 ⇔ 每個 $e_i$ 都是偶數 ⇔ $n$ 是平方數。

**要讓因數很多**：用小的質數，次方分配得平均。例如 $360={2^3\cdot3^2\cdot5}$ 有 ${4\cdot3\cdot2}=24$ 個因數，比它大的 $400$ 只有 15 個。

<div id="ex-102-q3"></div>

!!! example "102 Q3（12%）"
    <div class="en-q" markdown="1">

    3\. [12%] Four hundred coins numbered 1 to 400 are put in a row across the top of a cafeteria table. Four hundred students are assigned numbers (from 1 to 400) and are asked to turn over certain coins. The student assigned number 1 is supposed to turn over all the coins. The student assigned number 2 is supposed to turn over every other coin, starting with the second coin. In general, the student assigned the number $n$, for each $1\le n\le400$, is supposed to turn over every $n$th coin, starting with the $n$th coin. (a) [4%] How many times will the 400th coin be turned over? (b) [4%] Which coin(s) will be turned over as many times as the 400th coin? (c) [4%] Please show two coins that will be turned over more than 18 times?

    </div>

    **這題在問什麼**　400 枚硬幣編號 1 到 400，400 個學生也編號 1 到 400。第 $n$ 號學生從第 $n$ 枚開始，每隔 $n$ 枚翻一次，也就是翻第 $n,2n,3n,\dots$ 枚。所以第 $c$ 枚硬幣被第 $n$ 號學生翻 ⇔ $n$ 整除 $c$。

    - (a) 第 400 枚被翻幾次？
    - (b) 還有哪些硬幣被翻的次數跟第 400 枚一樣？
    - (c) 舉出兩枚被翻**超過 18 次**的硬幣。

    **怎麼解**

    1. 第 $c$ 枚被翻的次數 ＝ $c$ 的正因數個數 $d(c)$：每個因數對應一個會翻它的學生；$c$ 的因數都不超過 400，學生一個都不缺。
    2. (a) 用上面的公式算 $d(400)$。
    3. (b) 找 1 到 400 裡 $d(c)=15$ 的數：15 拆成「指數加 1」的乘積只有 15 和 ${3\times5}$ 兩種，回推質因數分解的樣子。
    4. (c) 要 $d(c)\ge19$：用小質數、次方分配得平均。

    **詳解**　**(a)** $400={2^4\cdot5^2}$，$d(400)={5\times3}=15$ 次。

    **(b)** $d(c)=15$：

    - $15$ 一個因子：$c=p^{14}$，最小的 $2^{14}=16384$ 已經超過 400，不行。
    - ${3\times5}$：$c={p^2q^4}$（$p\ne q$ 都是質數）。$q=2$：${16p^2}\le400$，$p^2\le25$，$p=3$ 或 5，得 $c=144$ 或 400；$q=3$：${81p^2}\le400$，只有 $p=2$，得 $c=324$；$q\ge5$ 時 $q^4\ge625$，太大。

    $d(c)=15$ 的有 144、324、400。

    **(c)** 要 $d(c)\gt18$：

    - $240={2^4\cdot3\cdot5}$：$d={5\cdot2\cdot2}=20$
    - $336={2^4\cdot3\cdot7}$：$d={5\cdot2\cdot2}=20$
    - $360={2^3\cdot3^2\cdot5}$：$d={4\cdot3\cdot2}=24$

    1 到 400 裡超過 18 次的只有這三枚，任舉兩枚即可。

    **答案**：(a) 15 次；(b) 第 144 枚和第 324 枚（還有第 400 枚自己）；(c) 例如第 240 枚（20 次）和第 360 枚（24 次）。

<div class="vq" data-qid="v-102-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q3.** 同樣是翻硬幣（數因數個數），換成 500 枚硬幣，最後再問有幾枚翻面。

<div class="en-q" markdown="1">

Five hundred coins numbered 1 to 500 are put in a row, all heads up. Five hundred students are assigned numbers from 1 to 500, and the student assigned the number $n$ turns over every $n$th coin, starting with the $n$th coin.

(a) How many times will the 360th coin be turned over?

(b) Which other coin(s) will be turned over as many times as the 360th coin?

(c) After all 500 students have finished, how many coins are tails up?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　第 $c$ 枚硬幣被第 $n$ 號學生翻到，若且唯若 ${n\mid c}$，所以翻的次數就是 $c$ 的正因數個數。${c=p^aq^b\cdots}$ 的因數個數是 ${(a+1)(b+1)\cdots}$。

    **詳解**　(a) ${360=2^3\cdot3^2\cdot5}$，因數個數 ${4\cdot3\cdot2=24}$。

    (b) 要找 500 以內因數個數是 24 的數。把 24 拆成 ${(a+1)(b+1)\cdots}$，每種拆法讓小的質數配大的指數，數字最小：

    - ${4\cdot3\cdot2}$：${2^3\cdot3^2\cdot5=360}$，下一個 ${2^3\cdot3^2\cdot7=504}$ 已經超過 500。
    - ${3\cdot2\cdot2\cdot2}$：${2^2\cdot3\cdot5\cdot7=420}$。
    - ${6\cdot2\cdot2}$：${2^5\cdot3\cdot5=480}$。
    - ${6\cdot4}$、${8\cdot3}$ 等其他拆法：最小的是 ${2^5\cdot3^3=864}$、${2^7\cdot3^2=1152}$，都超過 500。

    (c) 最後是反面 ⟺ 被翻奇數次 ⟺ 因數個數是奇數。因數可以兩兩配對（$k$ 和 $c/k$），只有 ${k=\sqrt c}$ 時配不成對，所以因數個數是奇數 ⟺ $c$ 是完全平方數。500 以內的完全平方數是 ${1^2,2^2,\dots,22^2=484}$（${23^2=529}$），共 22 個。

    **答案**：(a) 24 次；(b) 第 420 枚和第 480 枚；(c) 22 枚。

</div>

<div id="ex-115-a7"></div>

!!! example "115 A7（7 分）"
    <div class="en-q" markdown="1">

    (A7) What is the smallest positive integer $x$ such that $2^x\equiv1\pmod{13}$?

    </div>

    **這題在問什麼**　2 的幾次方除以 13 會**第一次**餘 1？這個最小的 $x$ 叫 2 在 mod 13 的「階」（order）。簡答題，只寫答案。

    **怎麼解**

    1. 13 是質數，Fermat 小定理給 $2^{12}\equiv1$，所以答案不超過 12。
    2. 答案一定整除 12，只要試 12 的因數 1、2、3、4、6。
    3. 都不是 1，答案就是 12。

    **詳解**　Fermat 小定理：$2^{12}\equiv1$，所以答案（2 的「階」）一定整除 12，只要試 $1,2,3,4,6,12$。

    **為什麼一定整除 12**：設最小的是 $x$，把 12 寫成 $12={qx+r}$（$0\le r\lt x$）。$2^{12}={(2^x)^q\cdot2^r}\equiv2^r$，又 $2^{12}\equiv1$，所以 $2^r\equiv1$。$r$ 比 $x$ 小，又不能違反「$x$ 最小」，只能 $r=0$。

    $2^1=2$、$2^2=4$、$2^3=8$、$2^4=16\equiv3$、$2^6=64\equiv12$，都不是 1。**答案 12。**

<div class="vq" data-qid="v-115-a7" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A7.** 同樣是求「階」，換成 2 在 mod 17。

<div class="en-q" markdown="1">

What is the smallest positive integer $x$ such that ${2^x\equiv1\pmod{17}}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　Fermat 小定理：${2^{16}\equiv1\pmod{17}}$，所以答案一定是 16 的因數：1、2、4、8、16，從小的開始試。

    **詳解**　${2^1=2}$、${2^2=4}$、${2^4=16\equiv-1}$、${2^8=(2^4)^2\equiv(-1)^2=1\pmod{17}}$。1、2、4 都不行，8 可以，所以最小的是 8，不是 16。

    **答案**：8。

</div>

#### 解一次同餘 $ax\equiv b\pmod n$

1. 算 $d=\gcd(a,n)$。
2. $d\nmid b$：**無解**。
3. $d=1$：$x\equiv a^{-1}b\pmod n$，只有一個解。例：$7x\equiv4\pmod{10}$，$7^{-1}\equiv3$，$x\equiv3\times4=12\equiv2$。驗算 $7\times2=14\equiv4$ ✓。
4. $d\gt 1$ 且 $d\mid b$：全部除以 $d$ 再解，mod $n$ 會有 $d$ 個解。例：$6x\equiv4\pmod{10}$，$d=2$。
    - **為什麼可以除**：$6x\equiv4\pmod{10}$ 就是 $6x-4=10k$。整個整數等式除以 2：$3x-2=5k$，也就是 $3x\equiv2\pmod5$。**模數也要一起除**。
    - **解**：$3^{-1}\equiv2\pmod5$（$3\times2=6\equiv1$），$x\equiv2\times2=4\pmod5$。
    - **為什麼 mod 10 有 2 個解**：mod 5 餘 4 的數是 4、9、14、19……，在 0～9 裡有 **4 和 9** 兩個。一般來說，mod $\frac nd$ 的一個解，放回 mod $n$ 會變成 $d$ 個。
    - **驗算**：$6\times4=24$、$6\times9=54$，除以 10 都餘 4 ✓。

**為什麼 $d\nmid b$ 就無解**：$ax\equiv b$ 表示 $ax-b=kn$，也就是 $b=ax-kn$ 是 $a,n$ 的線性組合，一定是 $d$ 的倍數（[5.0](#u5-0) 的關鍵事實）。

#### 中國剩餘定理（延伸）

《孫子算經》：「今有物不知其數，三三數之剩二，五五數之剩三，七七數之剩二，問物幾何？」也就是

$$\begin{aligned}x&\equiv2\pmod3\\x&\equiv3\pmod5\\x&\equiv2\pmod7\end{aligned}$$

模數兩兩互質時，mod $M=3\times5\times7=105$ 剛好一個解。**做法**：每個條件做一項，讓它只在自己的模數下有作用，在其他模數下都是 0：

| 條件 | $M_i=M/m_i$ | $M_i$ 在 mod $m_i$ 的反元素 | 這一項 |
|---|---|---|---|
| mod 3 餘 2 | 35 | $35\equiv2$，$2^{-1}\equiv2$ | $2\times35\times2=140$ |
| mod 5 餘 3 | 21 | $21\equiv1$，反元素 1 | $3\times21\times1=63$ |
| mod 7 餘 2 | 15 | $15\equiv1$，反元素 1 | $2\times15\times1=30$ |

加起來 $233\equiv233-210=$ **23**（mod 105）。驗算：23 除以 3 餘 2、除以 5 餘 3、除以 7 餘 2 ✓。

**為什麼這樣湊**：35 是 5 和 7 的倍數，所以 140 在 mod 5、mod 7 下都是 0，不會干擾另外兩個條件；乘上 35 的反元素讓它在 mod 3 下變成 1，再乘 2 就是餘 2。

**另一種做法：一個條件一個條件代**（數字小的時候比較快，也比較不容易算錯）：

1. 第一個條件：$x=2+3t$。
2. 代進第二個：$2+3t\equiv3\pmod5$ → $3t\equiv1$ → $t\equiv2\pmod5$（$3\times2=6\equiv1$）。所以 $t=2+5s$，$x=2+3(2+5s)=8+15s$。
3. 代進第三個：$8+15s\equiv2\pmod7$。$8\equiv1$、$15\equiv1$，變成 $1+s\equiv2$，$s\equiv1$。所以 $x=8+15=$ **23**（再加 105 的倍數也都對）。

### 5.4 觀念小考 {#u5-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 要證明 $4n+3$ 和 $3n+2$ 互質，應該湊出哪一個式子？

1. $(4n+3)+(3n+2)=7n+5$
2. $(4n+3)(3n+2)$
3. $3(4n+3)-4(3n+2)=1$
4. $(4n+3)-(3n+2)=n+1$

??? quiz "看解析"
    **C**。交叉乘 $n$ 的係數，把 $n$ 消掉：$12n+9-12n-8=1$。兩個數的任何公因數都整除這個線性組合，也就是整除 1，所以 gcd 是 1。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** $7^{-1}\bmod26$ 是多少？

1. 4
2. 15
3. 19
4. 不存在

??? quiz "看解析"
    **B. 15**。$26=3\cdot7+5$、$7=1\cdot5+2$、$5=2\cdot2+1$；往回代：$1=5-2\cdot2=3\cdot5-2\cdot7=3\cdot26-11\cdot7$，所以 $7^{-1}\equiv-11\equiv15$。驗算 $7\times15=105=4\times26+1$ ✓。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 下面哪一個數在 mod 12 下**沒有**反元素？

1. 5
2. 7
3. 11
4. 9

??? quiz "看解析"
    **D**。$\gcd(9,12)=3\ne1$，$9x$ 一定是 3 的倍數，不可能 $\equiv1$。其他三個都跟 12 互質，而且剛好都是自己的反元素：$25$、$49$、$121$ 除以 12 都餘 1。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** $5^{2027}\bmod7$ 是多少？

1. 3
2. 5
3. 6
4. 1

??? quiz "看解析"
    **A. 3**。5 的次方 mod 7：5、4、6、2、3、1，週期 6（Fermat：$5^6\equiv1$）。$2027=6\times337+5$，所以 $5^{2027}\equiv5^5\equiv3$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** $6x\equiv4\pmod{10}$ 在 mod 10 下有幾個解？

1. 0
2. 2
3. 1
4. 10

??? quiz "看解析"
    **B**。$d=\gcd(6,10)=2$，而且 $2\mid4$，所以有 2 個解：4 和 9。如果右邊是 5（$2\nmid5$），就是 A，無解。

</div>

**W-1.** 用擴展歐幾里得求 $11^{-1}\bmod30$，並驗算。

??? quiz "看參考答案"
    **往下填表**（每一列 $r=30x+11y$，新的一列 ＝ 上上列 − 商 × 上一列）：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 30 | | 1 | 0 |
    | 11 | | 0 | 1 |
    | 8 | 2 | 1 | −2 |
    | 3 | 1 | −1 | 3 |
    | 2 | 2 | 3 | −8 |
    | 1 | 1 | −4 | 11 |

    $1=30\times(-4)+11\times11$，所以 $11^{-1}\equiv$ **11**（mod 30）。驗算：$11\times11=121=4\times30+1$ ✓。

**W-2.** 一盒蛋，4 個 4 個數剩 1 個、3 個 3 個數剩 2 個、5 個 5 個數剩 3 個。最少有幾個蛋？

??? quiz "看參考答案"
    $x\equiv1\pmod4$、$x\equiv2\pmod3$、$x\equiv3\pmod5$，$M=60$：

    | 條件 | $M_i$ | $M_i$ 的反元素 | 這一項 |
    |---|---|---|---|
    | mod 4 餘 1 | 15 | $15\equiv3$，$3^{-1}\equiv3$ | $1\times15\times3=45$ |
    | mod 3 餘 2 | 20 | $20\equiv2$，$2^{-1}\equiv2$ | $2\times20\times2=80$ |
    | mod 5 餘 3 | 12 | $12\equiv2$，$2^{-1}\equiv3$ | $3\times12\times3=108$ |

    加起來 $233\equiv233-180=$ **53**（mod 60），最少 53 個。驗算：$53=13\times4+1=17\times3+2=10\times5+3$ ✓。

### 5.5 換數字練習 {#u5-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：模反元素

**做法**：往下填表（擴展歐幾里得），做到餘數 1，那一列的 $y$ 就是答案（[5.2](#u5-2)）。

**P-1.** 求 $7^{-1}\bmod 31$。

??? quiz "看完整解答"
    每一列 $r=31 x+7 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 31 |  | 1 | 0 |
    | 7 |  | 0 | 1 |
    | 3 | 4 | 1 | −4 |
    | 1 | 2 | −2 | 9 |

    $1=31\times(-2)+7\times9$，所以 $7^{-1}\equiv9$。

    驗算：$7\times9=63=2\times31+1$ ✓


**P-2.** 求 $11^{-1}\bmod 26$。

??? quiz "看完整解答"
    每一列 $r=26 x+11 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 26 |  | 1 | 0 |
    | 11 |  | 0 | 1 |
    | 4 | 2 | 1 | −2 |
    | 3 | 2 | −2 | 5 |
    | 1 | 1 | 3 | −7 |

    $1=26\times3+11\times(-7)$，所以 $11^{-1}\equiv-7\equiv19$。

    驗算：$11\times19=209=8\times26+1$ ✓


**P-3.** 求 $13^{-1}\bmod 40$。

??? quiz "看完整解答"
    每一列 $r=40 x+13 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 40 |  | 1 | 0 |
    | 13 |  | 0 | 1 |
    | 1 | 3 | 1 | −3 |

    $1=40\times1+13\times(-3)$，所以 $13^{-1}\equiv-3\equiv37$。

    驗算：$13\times37=481=12\times40+1$ ✓


**P-4.** 求 $17^{-1}\bmod 60$。

??? quiz "看完整解答"
    每一列 $r=60 x+17 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 60 |  | 1 | 0 |
    | 17 |  | 0 | 1 |
    | 9 | 3 | 1 | −3 |
    | 8 | 1 | −1 | 4 |
    | 1 | 1 | 2 | −7 |

    $1=60\times2+17\times(-7)$，所以 $17^{-1}\equiv-7\equiv53$。

    驗算：$17\times53=901=15\times60+1$ ✓


**P-5.** 求 $23^{-1}\bmod 50$。

??? quiz "看完整解答"
    每一列 $r=50 x+23 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 50 |  | 1 | 0 |
    | 23 |  | 0 | 1 |
    | 4 | 2 | 1 | −2 |
    | 3 | 5 | −5 | 11 |
    | 1 | 1 | 6 | −13 |

    $1=50\times6+23\times(-13)$，所以 $23^{-1}\equiv-13\equiv37$。

    驗算：$23\times37=851=17\times50+1$ ✓


**P-6.** 求 $9^{-1}\bmod 64$。

??? quiz "看完整解答"
    每一列 $r=64 x+9 y$；新的一列 ＝ 上上列 − 商 × 上一列，做到 $r=1$：

    | $r$ | 商 $q$ | $x$ | $y$ |
    |---|---|---|---|
    | 64 |  | 1 | 0 |
    | 9 |  | 0 | 1 |
    | 1 | 7 | 1 | −7 |

    $1=64\times1+9\times(-7)$，所以 $9^{-1}\equiv-7\equiv57$。

    驗算：$9\times57=513=8\times64+1$ ✓


#### 題型二：很大的次方 mod n

**做法**：確認互質 → 用 Fermat（質數）或 Euler 定理把指數 mod $p-1$ 或 $\varphi(n)$ → 算小的次方。

**P-7.** 求 $2^{100}\bmod 11$。

??? quiz "看完整解答"
    - **可以用 Fermat（$\gcd(2,11)=1$）**：$11-1=10$，所以 $2^{10}\equiv1$。
    - **指數 mod 10（0）**：$100=10\times10+0$，所以 $2^{100}\equiv2^{0}$。
    - **答案**：$2^{100}\equiv2^{0}=1$，所以是 **1**。

    我用程式直接算過，答案一樣。


**P-8.** 求 $3^{2026}\bmod 7$。

??? quiz "看完整解答"
    - **可以用 Fermat（$\gcd(3,7)=1$）**：$7-1=6$，所以 $3^{6}\equiv1$。
    - **指數 mod 6（4）**：$2026=6\times337+4$，所以 $3^{2026}\equiv3^{4}$。
    - **算小的次方**：$3^{4}=81$，除以 7 餘 4。
    - **答案**：**4**。

    我用程式直接算過，答案一樣。


**P-9.** 求 $5^{123}\bmod 13$。

??? quiz "看完整解答"
    - **可以用 Fermat（$\gcd(5,13)=1$）**：$13-1=12$，所以 $5^{12}\equiv1$。
    - **指數 mod 12（3）**：$123=12\times10+3$，所以 $5^{123}\equiv5^{3}$。
    - **算小的次方**：$5^{3}=125$，除以 13 餘 8。
    - **答案**：**8**。

    我用程式直接算過，答案一樣。


**P-10.** 求 $7^{222}\bmod 10$。

??? quiz "看完整解答"
    - **可以用 Euler 定理（$\gcd(7,10)=1$）**：$\varphi(10)=4$，所以 $7^{4}\equiv1$。
    - **指數 mod 4（2）**：$222=4\times55+2$，所以 $7^{222}\equiv7^{2}$。
    - **算小的次方**：$7^{2}=49$，除以 10 餘 9。
    - **答案**：**9**。

    我用程式直接算過，答案一樣。


**P-11.** 求 $4^{77}\bmod 15$。

??? quiz "看完整解答"
    - **可以用 Euler 定理（$\gcd(4,15)=1$）**：$\varphi(15)=8$，所以 $4^{8}\equiv1$。
    - **指數 mod 8（5）**：$77=8\times9+5$，所以 $4^{77}\equiv4^{5}$。
    - **算小的次方**：$4^{5}=1024$，除以 15 餘 4。
    - **答案**：**4**。

    我用程式直接算過，答案一樣。


**P-12.** 求 $11^{1000}\bmod 12$。

??? quiz "看完整解答"
    - **可以用 Euler 定理（$\gcd(11,12)=1$）**：$\varphi(12)=4$，所以 $11^{4}\equiv1$。
    - **指數 mod 4（0）**：$1000=4\times250+0$，所以 $11^{1000}\equiv11^{0}$。
    - **答案**：$11^{1000}\equiv11^{0}=1$，所以是 **1**。

    我用程式直接算過，答案一樣。


### 5.6 考古題變化題 {#u5-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [112 Q2](#ex-112-q2)・換數字）證明對所有整數 $n$，$21n+4$ 與 $14n+3$ 互質。

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣要找一組係數把 $n$ 消掉、剩下 1；這題的係數要自己湊。
    - **消掉 $n$**：$21$ 和 $14$ 的最小公倍數是 42，所以用 $3(14n+3)-2(21n+4)=42n+9-42n-8=1$。
    - **證明**：設 $d=\gcd(21n+4,\,14n+3)$。$d$ 整除兩者，就整除它們的任何整數線性組合，所以 $d\mid1$，$d=1$。∎

    我用程式檢查過 $-2000\le n\lt 2000$，最大公因數都是 1。


**考古變化 2.**（改自 [112 Q8](#ex-112-q8)・反過來問）原題證明了 $a\equiv b\pmod n\Rightarrow\gcd(a,n)=\gcd(b,n)$。反過來，如果 $\gcd(a,n)=\gcd(b,n)$，一定有 $a\equiv b\pmod n$ 嗎？證明或舉反例。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明「同餘 ⇒ 最大公因數相同」；這題問反方向。反方向不成立，**舉一個反例**就夠了。
    - **反例**：$n=4$、$a=1$、$b=3$。$\gcd(1,4)=\gcd(3,4)=1$，但 $1-3=-2$ 不是 4 的倍數，$1\not\equiv3\pmod4$。
    - **結論**：不一定。「同餘」是「gcd 相同」的充分條件，不是必要條件。
    - **為什麼會這樣**：跟 $n$ 互質的數（gcd 都是 1）在 mod $n$ 下通常不只一個，彼此不同餘。


**考古變化 3.**（改自 [115 A4](#ex-115-a4)・換數字）用歐幾里得演算法求 $\gcd(985201,\,315588)$。

??? quiz "看完整解答"
    - **跟原題差在哪**：一樣是輾轉相除，數字換了；每一步寫出商和餘數，餘數變 0 時前一個除數就是答案。
    - **輾轉相除**：

        | $a$ | $b$ | 商 | $a\bmod b$ |
        |---|---|---|---|
        | 985201 | 315588 | 3 | 38437 |
        | 315588 | 38437 | 8 | 8092 |
        | 38437 | 8092 | 4 | 6069 |
        | 8092 | 6069 | 1 | 2023 |
        | 6069 | 2023 | 3 | 0 |

    - **答案**：餘數變 0 時的除數，$\gcd=$ **2023**。
    - **驗算**：$985201=2023\times487$、$315588=2023\times156$，而 487 是質數、不整除 156，所以 gcd 就是 2023。

    我用程式算過，答案一樣。


**考古變化 4.**（改自 [113 Q4](#ex-113-q4)・換數字）用擴展歐幾里得演算法求 $23^{-1}\pmod{61}$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要說明方法；這題直接跑一次，練習「往回代」不要代錯。
    - **輾轉相除**：$61=2\times23+15$；$23=1\times15+8$；$15=1\times8+7$；$8=1\times7+1$。
    - **往回代**（每一步把餘數換成上一行的式子）：
        - $1=8-7$
        - $\phantom{1}=8-(15-8)=2\times8-15$
        - $\phantom{1}=2\times(23-15)-15=2\times23-3\times15$
        - $\phantom{1}=2\times23-3\times(61-2\times23)=8\times23-3\times61$
    - **兩邊 mod 61**：$8\times23\equiv1$，所以 $23^{-1}\equiv$ **8** $\pmod{61}$。
    - **驗算**：$23\times8=184=3\times61+1$ ✓。

    我用程式算過，答案一樣。


**考古變化 5.**（改自 [113 Q3](#ex-113-q3)・改條件）證明「除以 4 餘 3」的質數有無限多個。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題用 $p_1p_2\cdots p_k+1$；這題要保證新找到的質數也是「除以 4 餘 3」，所以式子要改成 $4p_1\cdots p_k-1$，還要多一步論證。
    - **反證**：假設除以 4 餘 3 的質數只有 $p_1,\dots,p_k$。令 $N=4p_1p_2\cdots p_k-1$。
    - **$N$ 除以 4 餘 3**：$N=4(\cdots)-1\equiv3\pmod4$，而且 $N$ 是奇數，所以質因數都是奇數，每個都是「除以 4 餘 1」或「除以 4 餘 3」。
    - **一定有一個質因數除以 4 餘 3**：如果全部都餘 1，乘起來也餘 1（$1\times1\equiv1$），但 $N$ 餘 3，矛盾。
    - **這個質因數 $q$ 不在名單裡**：$N$ 除以任何 $p_i$ 都餘 $p_i-1$（不是 0），所以 $q\ne p_i$。跟「只有 $p_1,\dots,p_k$」矛盾。∎
    - **為什麼不能直接用 $4p_1\cdots p_k+3$**：如果名單裡有 3，$N$ 會是 3 的倍數，找到的質因數可能就是 3 本身，推不出矛盾。

    我用程式拿前幾個這種質數（3、7、11、19、23、31）實際算過 $N$，每次都找得到不在名單裡、除以 4 餘 3 的質因數。


**考古變化 6.**（改自 [115 A7](#ex-115-a7)・換數字）(a) 最小的正整數 $x$ 使 $3^x\equiv1\pmod{17}$ 是多少？(b) 換成 $2^x\equiv1\pmod{17}$ 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：模數換成 17；而且兩小題的答案不一樣，可以看出「階」不一定是 $p-1$。
    - **只要試 16 的因數**：Fermat 小定理 $a^{16}\equiv1\pmod{17}$，所以階一定整除 16，只要試 1、2、4、8、16（理由跟原題一樣）。
    - **(a)**：$3^1=3$、$3^2=9$、$3^4=81\equiv13$、$3^8\equiv13^2=169\equiv16$，都不是 1，所以答案是 **16**（3 是 mod 17 的原根）。
    - **(b)**：$2^1=2$、$2^2=4$、$2^4=16$、$2^8\equiv16^2=256\equiv1$，答案是 **8**。
    - **小技巧**：$16\equiv-1\pmod{17}$，所以 $(-1)^2=1$，平方一次就回到 1。

    我用程式把次方一個一個算過，答案一樣。


### 單元 5 小考 {#u5-quiz}

**5-1.** $\gcd(1071,462)$？

??? quiz "看答案"
    $1071=2\cdot462+147$、$462=3\cdot147+21$、$147=7\cdot21$。答案 21。

**5-2.** 證明對所有正整數 $n$，$3n+2$ 和 $5n+3$ 互質。

??? quiz "看答案"
    想辦法消掉 $n$（$n$ 的係數 3 和 5，交叉相乘）：

    $$\begin{aligned}&5(3n+2)-3(5n+3)\\&=15n+10-15n-9=1\end{aligned}$$

    設 $d=\gcd(3n+2,5n+3)$。$d$ 整除兩者，就整除它們的任何線性組合，所以 $d\mid1$，$d=1$，互質。∎

**5-3.** $3^x\equiv1\pmod7$ 的最小正整數 $x$？

??? quiz "看答案"
    Fermat：$3^6\equiv1\pmod7$，答案一定是 6 的因數 1、2、3、6。

    $3^1=3$、$3^2=9\equiv2$、$3^3\equiv2\times3=6$，都不是 1，所以答案是 **6**。

**5-4.** $2^{100}\bmod7$？

??? quiz "看答案"
    先找循環：$2^1=2$、$2^2=4$、$2^3=8\equiv1\pmod7$，每 3 次方循環一次。

    $100=3\times33+1$，所以 $2^{100}=(2^3)^{33}\cdot2^1\equiv1^{33}\times2=$ **2**。

## 單元 6：鴿籠原理與 Ramsey {#u6}

!!! key "一句話重點"
    證明「一定存在」的題目，先想：**鴿子是什麼？籠子是什麼？** 鴿子比籠子多，就有兩隻擠在一起。

### 6.0 觀念課：鴿子比籠子多 {#u6-0}

#### 最基本的形式

13 個人裡，一定有 2 個人同一個月生日。**鴿子**是人（13 個），**籠子**是月份（12 個），鴿子比籠子多，一定有一個籠子至少 2 隻。

推廣：25 個人裡，一定有至少 $\lceil25/12\rceil=3$ 個人同一個月生日。理由：如果每個月最多 2 人，12 個月全部最多 $2\times12=24$ 人，裝不下 25 人。

（$\lceil x\rceil$ 是**無條件進位**：$\lceil25/12\rceil=\lceil2.08\rceil=3$。後面也會用到 $\lfloor x\rfloor$，是**無條件捨去**：$\lfloor2.08\rfloor=2$。）

#### 真正的難點：設計籠子

題目不會告訴你籠子是什麼，要自己找。

「任選 4 個整數，一定有兩個的差是 3 的倍數。」

- 差是 3 的倍數 ⇔ 兩數除以 3 的**餘數相同**。
- 所以籠子是「餘數 0、1、2」三個，鴿子是 4 個數。4 > 3，一定有兩個數在同一個籠子。

**找籠子的方法**：把要證明的結論改寫成「某兩個東西的某個性質相同」，那個性質的所有可能值就是籠子。

#### Erdős–Szekeres：為什麼 5 個數一定有長度 3 的單調子序列

先看 4 個數可以躲掉：3, 1, 4, 2。遞增的最長只有 2（例如 1, 4），遞減的最長也只有 2（例如 3, 1）。

替每個位置貼一個標籤 (以它結尾的最長遞增長度, 以它結尾的最長遞減長度)：

| 數 | 3 | 1 | 4 | 2 |
|---|---|---|---|---|
| 標籤 | (1,1) | (1,2) | (2,1) | (2,2) |

**標籤怎麼算**：從左到右一個一個算。以某個數結尾的最長遞增，是「前面比它小的數裡，遞增長度最大的那個」再加 1（前面沒有比它小的就是 1）；遞減同理，看前面比它大的。例如 4：前面比它小的有 3、1，遞增長度都是 1，所以 4 是 $1+1=2$；前面沒有比 4 大的，遞減長度是 1，標籤 (2,1)。

**標籤一定兩兩不同**：任取兩個位置，前面的數叫 $a$、後面的叫 $b$（數都不同，所以不是 $a\lt b$ 就是 $a\gt b$）：

- $a\lt b$：任何以 $a$ 結尾的遞增子序列，後面接上 $b$ 還是遞增，所以 $b$ 的遞增長度至少比 $a$ 多 1。
- $a\gt b$：同理，$b$ 的遞減長度至少比 $a$ 多 1。

不管哪一種，兩個標籤至少有一個座標不一樣。例：1 和 4（$1\lt 4$），4 的遞增長度 2 比 1 的遞增長度 1 多；3 和 2（$3\gt 2$），2 的遞減長度 2 比 3 的遞減長度 1 多。

**鴿籠登場**：假設沒有長度 3 的遞增，也沒有長度 3 的遞減，標籤的兩個座標都只能是 1 或 2，只有 $2\times2=4$ 種（籠子）。5 個數（鴿子）的標籤兩兩不同，卻只有 4 種可以用，不可能。所以 5 個數一定有長度 3 的單調子序列。

**一般化**：標籤的兩個座標都 $\le n$ 時只有 $n^2$ 種，所以 $n^2+1$ 個數一定有長度 $n+1$ 的遞增或遞減子序列。

!!! key "鴿籠題怎麼寫"
    1. **改寫結論**：把要證明的東西寫成「有兩個（或 $k$ 個）東西，某個性質相同」。
    2. **籠子 ＝ 那個性質的所有可能值**，數出有幾種；**鴿子 ＝ 那些東西**，數出有幾個。
    3. **鴿子比籠子多**（或多於 $kn$），所以有兩個（或 $k+1$ 個）同籠；再說明同籠為什麼推得到結論（例如同餘的兩個數相減）。
    4. **問「至少要幾個」**：答案是 籠子數 ×（每籠最多幾個）＋ 1，**再舉一個少一個就不成立的例子**，答案才完整。

    名詞對照：pigeonhole principle（鴿籠原理）、generalized pigeonhole principle（推廣的鴿籠原理）、monotone subsequence（單調子序列）、Ramsey number（Ramsey 數）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[鴿籠原理](https://saberliou.github.io/PrepareCSEMaster/DiscreteMathematics/Chapter02/06.html)。
    - **中文文章**：台大數學系〈[鴿籠原理](https://episte.math.ntu.edu.tw/articles/mm/mm_02_4_07/index.html)〉，很多「籠子要自己設計」的例子。
    - **英文**：cut-the-knot〈[Increasing or decreasing subsequence](https://www.cut-the-knot.org/pigeonhole/seq.shtml)〉用跟這節一樣的「標籤」證明 Erdős–Szekeres。
    - **影片**：[清大趙啟超・離散數學](https://www.junyiacademy.org/topics/c-nthu-ocw-cid-288) 第 5R 講 Pigeonhole Principle。

#### 換你試試

**T-1.** 至少要幾個人，才保證有 2 人同一天生日（一年以 366 天計）？

??? quiz "看答案"
    鴿子是人、籠子是 366 天。最壞的情況：前 366 人剛好每天一人，還沒有人同一天。第 367 人一定會撞到某一天 → **367 人**。

**T-2.** 證明：任選 5 個整數，一定有兩個的差是 4 的倍數。

??? quiz "看答案"
    籠子是除以 4 的餘數 0、1、2、3（4 個），5 個數至少兩個餘數相同，它們的差是 4 的倍數。

**T-3.** 17 個相異實數，保證有多長的遞增或遞減子序列？

??? quiz "看答案"
    Erdős–Szekeres：$n^2+1$ 個數保證有長度 $n+1$ 的遞增或遞減子序列。$17=4^2+1$，$n=4$ → 保證長度 **5**。

    （16 個數可以剛好做不到 5：分成 4 段、每段 4 個遞減，段與段之間遞增，例如 4,3,2,1,8,7,6,5,12,11,10,9,16,15,14,13。）

### 6.1 基本鴿籠 {#u6-1}

$n+1$ 隻鴿子放進 $n$ 個籠子，至少一個籠子有 2 隻。推廣：$kn+1$ 隻 → 至少一個籠子有 $k+1$ 隻。

**推廣版為什麼對**：如果每個籠子最多 $k$ 隻，$n$ 個籠子最多 $kn$ 隻，裝不下 $kn+1$ 隻。一般寫法：$m$ 隻鴿子、$n$ 個籠子，一定有一個籠子至少 $\lceil m/n\rceil$ 隻。理由一樣：如果每個籠子都少於 $\frac mn$ 隻，加起來就少於 $n\times\frac mn=m$ 隻，不夠放；所以至少有一個籠子 $\ge\frac mn$ 隻，而隻數是整數，就是 $\ge\lceil m/n\rceil$。

<div id="ex-111-q1"></div>

!!! example "111 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. [10%] Let $S$ be a set of seven positive integers the maximum of which is at most 21. Prove that the sums of the elements in all the nonempty subsets of $S$ cannot all be distinct.

    </div>

    **這題在問什麼**　$S$ 是 7 個**不同**的正整數（set 裡沒有重複），最大的不超過 21（the maximum of which is at most 21）。$S$ 的每個非空子集合（nonempty subset）都可以算一個「元素和」。要證明：這些和**不可能全部不一樣**（cannot all be distinct），也就是一定有兩個不同的子集合，和相同。例：$S=\{1,2,3,4,5,6,7\}$ 時，$\{1,2\}$ 和 $\{3\}$ 的和都是 3。題目要的是對每一種 $S$ 都成立的證明。

    **怎麼解**

    1. 鴿子：非空子集合，數一數有幾個。
    2. 籠子：子集合的和可能是哪些值，算出最小和最大。
    3. 鴿子比籠子多，就有兩個子集合的和相同。

    **詳解**

    - **鴿子**：非空子集，共 ${2^7-1}=127$ 個。
    - **籠子**：可能的和。最小是 1（都是正整數，子集合又不是空的），最大不超過 ${21+20+\cdots+15}=\frac{ {(21+15)}\times7}{2}=126$（7 個相異且 $\le21$ 的數，和最大就是取最大的 7 個；連續整數的和 ＝（頭＋尾）× 個數 ÷ 2，見 [3.1](#u3-1)）。所以和只有 1 到 126 共 126 種可能。

    127 個子集、126 種和 → 一定有兩個子集的和相同。∎

<div class="vq" data-qid="v-111-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q1.** 同樣是子集合的和用鴿籠，這次還要找兩個「不相交」的子集合。

<div class="en-q" markdown="1">

Let $S$ be a set of ten distinct positive integers, each of which is at most 100. Prove that $S$ has two disjoint nonempty subsets whose elements have the same sum.

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 鴿子：$S$ 的非空子集合有 ${2^{10}-1=1023}$ 個。
    2. 籠子：子集合的和最小是 1，最大是 ${91+92+\cdots+100=955}$，最多 955 種值。
    3. ${1023\gt955}$，有兩個不同的子集合和一樣；再把共同的元素拿掉，就變成不相交。

    **詳解**

    - 非空子集合有 ${2^{10}-1=1023}$ 個。
    - 每個子集合的和都在 1 到 955 之間：10 個不超過 100 的相異正整數，和最大是 ${91+92+\cdots+100=955}$。
    - ${1023\gt955}$，鴿籠原理：有兩個不同的子集合 $B$、$C$，和一樣。
    - $B$、$C$ 可能有共同的元素。令 ${B'=B-C}$、${C'=C-B}$：兩邊都扣掉共同的部分，和還是一樣，而且 $B'$、$C'$ 不相交。
    - $B'$ 不是空的：如果是空的，${B\subseteq C}$，又 ${B\ne C}$，$C$ 多出來的都是正數，$C$ 的和會比較大，矛盾。同理 $C'$ 也不是空的。

    **答案**：1023 個非空子集合、和最多 955 種，鴿籠得到兩個和一樣的子集合，再拿掉共同的元素。

</div>

### 6.2 Erdős–Szekeres 定理 {#u6-2}

**任何 $n^2+1$ 個相異實數組成的序列，都含有長度 $n+1$ 的遞增或遞減子序列。** 而且 $n^2$ 個是「剛好做不到」的界線。

<div id="ex-114-q4"></div>

!!! example "114 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] Find a sequence of ten distinct real numbers with no decreasing or increasing subsequence of length 3.

    </div>

    **這題在問什麼**　要找 10 個不同的實數排成一列，裡面**挑不出**長度 3 的遞增子序列，也挑不出長度 3 的遞減子序列。子序列（subsequence）是照原來的順序挑幾個數，不一定相鄰。例：3, 1, 4, 2 這 4 個數就做得到，最長的遞增、遞減都只有 2。

    **陷阱題**：題目叫你「找」，但其實找不到。$n=2$ 時，任何 ${2^2+1}=5$ 個相異數就一定有長度 3 的單調子序列，10 個更不可能。**答案是不存在**，要寫出證明。

    **怎麼解**

    1. 想到 Erdős–Szekeres（[6.2](#u6-2)）：$n^2+1$ 個相異數一定有長度 $n+1$ 的遞增或遞減子序列。長度 3 是 $n=2$，5 個數就夠。
    2. 回答「不存在」，再用 [6.0](#u6-0) 的標籤證明：每個位置貼（以它結尾的最長遞增長度, 最長遞減長度），用鴿籠推出矛盾。

    **詳解**　**證明**：對每個位置 $i$ 記 ${(x_i,y_i)}$＝以它結尾的最長遞增、最長遞減子序列長度。若都 $\le2$，只有 ${2\times2}=4$ 種組合，5 個以上的位置必有 $i\lt j$ 的組合相同。但若 $a_i\lt a_j$，則 $x_j\ge {x_i+1}$；若 $a_i\gt a_j$，則 $y_j\ge {y_i+1}$，矛盾。∎

    **為什麼 $a_i\lt a_j$ 推得到 $x_j\ge {x_i+1}$**：以 $a_i$ 結尾的最長遞增子序列有 $x_i$ 個數，後面接上 $a_j$（位置在後面、又比 $a_i$ 大）還是遞增，長度變成 $x_i+1$。所以以 $a_j$ 結尾的最長遞增至少是 $x_i+1$。$a_i\gt a_j$ 時看遞減，道理一樣。

<div class="vq" data-qid="v-114-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q4.** 同樣是 Erdős–Szekeres，長度換成 4：9 個數做得到，10 個數做不到。

<div class="en-q" markdown="1">

(a) Find a sequence of nine distinct real numbers with no decreasing or increasing subsequence of length 4.

(b) Show that no such sequence of ten distinct real numbers exists.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 分成 3 組，每組 3 個數遞減，組和組之間整體遞增：遞增的每組最多挑 1 個，遞減的只能在同一組裡挑。(b) Erdős–Szekeres：${n^2+1}$ 個相異數一定有長度 ${n+1}$ 的單調子序列；長度 4 是 ${n=3}$，${3^2+1=10}$ 個數就夠。

    **詳解**　(a) 3, 2, 1, 6, 5, 4, 9, 8, 7。

    - 遞增子序列：同一組裡是遞減的，每組最多挑 1 個，最長 3（例如 1, 4, 7）。
    - 遞減子序列：後面的組都比前面的大，不能跨組，只能在同一組裡挑，最長 3。

    (b) 對每個位置 $i$ 記 ${(x_i,y_i)}$：以 $a_i$ 結尾的最長遞增、最長遞減子序列的長度。如果都不超過 3，只有 ${3\times3=9}$ 種組合，10 個位置一定有兩個位置 ${i\lt j}$ 的組合一樣。但 ${a_i\lt a_j}$ 時 ${x_j\ge x_i+1}$，${a_i\gt a_j}$ 時 ${y_j\ge y_i+1}$，不可能一樣，矛盾。

    **答案**：(a) 例如 3, 2, 1, 6, 5, 4, 9, 8, 7；(b) 不存在（${3^2+1=10}$）。

</div>

<div id="ex-112-q3"></div>

!!! example "112 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. [10%] There are 25 warehouses in a company for storing the products and the space of each warehouse is different. Assume that no two warehouses have the same size. How many warehouses at least can be used to consist of a sequence of consecutive logistics collection points, where a previous collection point need to have a larger space than the next one?

    </div>

    **這題在問什麼**　公司有 25 個倉庫，大小都不一樣（no two warehouses have the same size）。要挑一些倉庫，當一條路線上依序經過的物流收集點（logistics collection points），條件是**前一個收集點的空間比下一個大**。問：不管倉庫怎麼排，**至少一定挑得出幾個**（how many ... at least）。

    - 換成數學：25 個相異的數排成一列，一定挑得出多長的遞減子序列（照順序挑、不必相鄰）。
    - 題目的英文不太通順。如果路線只能照固定方向走，倉庫剛好由小排到大時，一個「前大後小」的配對都沒有，答案會是 1，題目就沒有意義。所以要解釋成**路線可以反著走**：遞增的倒過來走就是遞減。這樣問的就是「一定存在的單調（遞增或遞減）子序列有多長」。寫答案時要先寫出這個詮釋。

    **怎麼解**

    1. 套 Erdős–Szekeres（[6.2](#u6-2)）：$n^2+1$ 個相異數一定有長度 $n+1$ 的單調子序列。
    2. 找最大的 $n$ 使 ${n^2+1}\le25$：$n=4$，保證長度 5。
    3. 再說明不保證 6：舉一個 25 個數、最長單調子序列只有 5 的排法。

    **詳解**　題意是保證存在的單調子序列長度。$25\ge{4^2+1}=17$，所以一定有長度 5 的遞增或遞減子序列；但 $25\lt {5^2+1}=26$，不保證長度 6。

    路線可以反著走（遞增反過來就是遞減），所以**答案是 5**。寫答案時要說明這個詮釋。

    **不保證 6 的排法**：把 1 到 25 分成 5 組，組內遞增、組和組之間遞減：$21,\dots,25$，$16,\dots,20$，$11,\dots,15$，$6,\dots,10$，$1,\dots,5$。遞增的只能在同一組裡挑（後面的組都比較小），最長 5；遞減的每組最多挑一個，最長也是 5。

<div class="vq" data-qid="v-112-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q3.** 同樣問「一定挑得出多長的單調子序列」，換成 50 個人排隊。

<div class="en-q" markdown="1">

Fifty students, no two of the same height, stand in a line. What is the largest number $k$ such that, no matter how they stand, we can always pick $k$ students (keeping their order in the line) whose heights are either increasing or decreasing? Justify your answer.

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. Erdős–Szekeres：${n^2+1}$ 個相異數一定有長度 ${n+1}$ 的遞增或遞減子序列。找最大的 $n$ 讓 ${n^2+1\le50}$。
    2. 再舉一個排法，說明不保證更長。

    **詳解**　${7^2+1=50}$，所以一定有長度 8 的遞增或遞減子序列。

    ${8^2+1=65\gt50}$，不保證長度 9。排法：身高 1 到 50 分成 7 組：43–50、35–42、27–34、19–26、11–18、3–10、1–2。組內由矮到高，組和組之間照這個順序（由高的組排到矮的組）：

    $$43,\dots,50,\ 35,\dots,42,\ \dots,\ 3,\dots,10,\ 1,2$$

    遞增的只能在同一組裡挑，最長 8；遞減的每組最多挑 1 個，最長 7。所以 ${k=8}$。

    **答案**：${k=8}$。

</div>

### 6.3 Ramsey：R(3,3)=6 {#u6-3}

<div id="ex-115-b3"></div>

!!! example "115 B3（10 分）"
    <div class="en-q" markdown="1">

    **Computation Questions**

    Write down the answer and the inference/deduction process, e.g. (B1) Answer. Inference/deduction process, for each question attempted. 10 points per question for a subtotal of 30 points.

    (B3) (Proof question) In PleasantVille, every pair of people *either* know each other *or* are strangers. Adam, Bill, Chad, Dan, Elon, and Fred live in PleasantVille. In this group of 6 people, prove that there is a subgroup of 3 people such that *either* they totally know each other *or* they are totally strangers.

    </div>

    **這題在問什麼**　前兩行是 115 年 B 部分的說明：**計算題**，答案卷上每題要寫答案和推導過程（inference/deduction process），每題 10 分，共 30 分。B3 是證明題（proof question）。

    題目：PleasantVille 鎮上任兩個人不是互相認識（know each other），就是陌生人（strangers）。Adam、Bill、Chad、Dan、Elon、Fred 六個人住在這裡。要證明：這 6 個人裡一定挑得出 3 個人，**兩兩都認識**（totally know each other），或**兩兩都是陌生人**（totally strangers）。這就是 Ramsey 數 $R{(3,3)}\le6$。

    **怎麼解**

    1. 任取一個人 A，看他跟其他 5 個人的關係：只有「認識」「不認識」兩種（2 個籠子）。
    2. 推廣的鴿籠（[6.1](#u6-1)）：5 個人放進 2 個籠子，至少 3 個人在同一個籠子。
    3. 看這 3 個人彼此之間的關係，不管怎樣都會出現要的三人組。

    **詳解**　任取一人 A，其他 5 人跟 A 的關係只有「認識」和「不認識」兩種（2 個籠子）。5 個人放進 2 個籠子，由推廣的鴿籠，至少 $\lceil5/2\rceil=3$ 人跟 A 同一種關係。假設是認識，叫他們 B、C、D（如果是不認識，把下面的「認識」和「不認識」全部對調，論證一模一樣，所以只寫一種）。

    - 如果 B、C、D 中有任兩人認識，這兩人加上 A 就是互相認識的三人組。
    - 如果 B、C、D 兩兩都不認識，他們就是互不認識的三人組。∎

<div class="vq" data-qid="v-115-b3" markdown="1">

<div class="exq" markdown="1">

**變化題 115 B3.** 同樣是「認識或陌生」的 Ramsey 問題：先說明 5 個人不夠，再用 6 個人的結果證明 10 個人的情形。

<div class="en-q" markdown="1">

Every pair of people *either* know each other *or* are strangers.

(a) Give an example of 5 people in which there is no subgroup of 3 people who totally know each other, and no subgroup of 3 people who are totally strangers.

(b) Using the result for 6 people, prove that in any group of 10 people, there are *either* 3 people who totally know each other *or* 4 people who are totally strangers.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 5 個人圍成一圈，每個人只認識左右兩個鄰居。(b) 挑一個人 A，看其他 9 個人：A 認識的至少 4 個，或 A 不認識的至少 6 個（不然加起來不到 9）。兩種情況分開討論。

    **詳解**　(a) 5 人圍成一圈，只認識相鄰的兩人。任挑 3 人：圈上 5 個位置挑 3 個，一定有兩人相鄰（認識），也一定有兩人不相鄰（陌生），所以沒有 3 人全認識，也沒有 3 人全陌生。

    (b) 挑一個人 A，其他 9 人分成 A 認識的、A 不認識的。

    - A 認識的有 4 人以上：這 4 人裡如果有兩人互相認識，加上 A 就是 3 人全認識；如果這 4 人兩兩都不認識，就是 4 人全陌生。
    - A 不認識的有 6 人以上：照原題的結果，這 6 人裡有 3 人全認識（完成），或 3 人全陌生，再加上 A 就是 4 人全陌生。

    A 認識的不超過 3 人時，不認識的就有 6 人以上，所以兩種情況一定有一種發生。

    **答案**：(a) 5 人圍成一圈、只認識左右鄰居；(b) 證明見詳解。

</div>

用圖看這個證明（實線是認識、虛線是不認識）：

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="從 A 看其他 5 個人：A 跟 B、C、D 認識（實線），跟 E、F 不認識（虛線），至少 3 條是同一種。右上：如果 B、C 認識，A、B、C 三人互相認識。右下：如果 B、C、D 兩兩都不認識，他們就是互不認識的三人。">
<line class="arw-a" x1="55.8099" y1="97.4697" x2="128.19" y2="34.5303"/>
<line class="arw-a" x1="58.2668" y1="101.696" x2="147.733" y2="70.3041"/>
<line class="arw-a" x1="59" y1="106" x2="155" y2="106"/>
<line class="dash" x1="58.2668" y1="110.304" x2="147.733" y2="141.696"/>
<line class="dash" x1="55.8099" y1="114.53" x2="128.19" y2="177.47"/>
<circle class="fa" cx="46" cy="106" r="13"/>
<text x="46" y="106" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<circle class="fa" cx="138" cy="26" r="13"/>
<text x="138" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<circle class="fa" cx="160" cy="66" r="13"/>
<text x="160" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">C</text>
<circle class="fa" cx="168" cy="106" r="13"/>
<text x="168" y="106" text-anchor="middle" dominant-baseline="central" class="sm mono">D</text>
<circle class="box" cx="160" cy="146" r="13"/>
<text x="160" y="146" text-anchor="middle" dominant-baseline="central" class="sm mono">E</text>
<circle class="box" cx="138" cy="186" r="13"/>
<text x="138" y="186" text-anchor="middle" dominant-baseline="central" class="sm mono">F</text>
<line class="dash" x1="204" y1="14" x2="204" y2="200"/>
<line class="arw-a" x1="261" y1="30" x2="305" y2="30"/>
<line class="arw-a" x1="255.872" y1="40.3458" x2="275.128" y2="65.6542"/>
<line class="arw-a" x1="310.128" y1="40.3458" x2="290.872" y2="65.6542"/>
<circle class="fa" cx="248" cy="30" r="13"/>
<text x="248" y="30" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<circle class="fa" cx="318" cy="30" r="13"/>
<text x="318" y="30" text-anchor="middle" dominant-baseline="central" class="sm mono">C</text>
<circle class="fa" cx="283" cy="76" r="13"/>
<text x="283" y="76" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="283" y="100" text-anchor="middle" dominant-baseline="central" class="sm">B、C 認識</text>
<line class="dash" x1="261" y1="132" x2="305" y2="132"/>
<line class="dash" x1="255.872" y1="142.346" x2="275.128" y2="167.654"/>
<line class="dash" x1="310.128" y1="142.346" x2="290.872" y2="167.654"/>
<circle class="fb" cx="248" cy="132" r="13"/>
<text x="248" y="132" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<circle class="fb" cx="318" cy="132" r="13"/>
<text x="318" y="132" text-anchor="middle" dominant-baseline="central" class="sm mono">C</text>
<circle class="fb" cx="283" cy="178" r="13"/>
<text x="283" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">D</text>
<text x="283" y="204" text-anchor="middle" dominant-baseline="central" class="sm">都不認識</text>
</svg>
<figcaption>A 的 5 條線裡至少 3 條同一種；那 3 個人之間不管怎麼連，都會出現同一種的三角形</figcaption>
</figure>

#### 5 個人為什麼不夠

5 個人可以完全躲掉：排成一圈，相鄰的互相認識、不相鄰的互不認識。

<figure class="fig">
<svg viewBox="0 0 360 176" role="img" aria-label="5 個人排成一圈：相鄰的互相認識（實線，五邊形），不相鄰的互不認識（虛線，星形）。任挑 3 個人，一定同時有實線和虛線，所以沒有 3 人互相認識，也沒有 3 人互不認識。">
<line class="arw-a" x1="219.483" y1="31.6412" x2="177.747" y2="61.9637"/>
<line class="dash" x1="225.983" y1="36.3637" x2="195.223" y2="131.031"/>
<line class="arw-a" x1="171.247" y1="81.9686" x2="187.189" y2="131.031"/>
<line class="dash" x1="177.747" y1="77.2461" x2="258.277" y2="135.754"/>
<line class="arw-a" x1="204.206" y1="143.395" x2="255.794" y2="143.395"/>
<line class="dash" x1="201.723" y1="135.754" x2="282.253" y2="77.2461"/>
<line class="arw-a" x1="272.811" y1="131.031" x2="288.753" y2="81.9686"/>
<line class="dash" x1="264.777" y1="131.031" x2="234.017" y2="36.3637"/>
<line class="arw-a" x1="282.253" y1="61.9637" x2="240.517" y2="31.6412"/>
<line class="dash" x1="279.77" y1="69.6049" x2="180.23" y2="69.6049"/>
<circle class="fa" cx="230" cy="24" r="13"/>
<text x="230" y="24" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="fa" cx="167.23" cy="69.6049" r="13"/>
<text x="167.23" y="69.6049" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="fa" cx="191.206" cy="143.395" r="13"/>
<text x="191.206" y="143.395" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<circle class="fa" cx="268.794" cy="143.395" r="13"/>
<text x="268.794" y="143.395" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="fa" cx="292.77" cy="69.6049" r="13"/>
<text x="292.77" y="69.6049" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<line class="arw-a" x1="14" y1="60" x2="54" y2="60"/>
<text x="62" y="60" text-anchor="start" dominant-baseline="central" class="sm">認識</text>
<line class="dash" x1="14" y1="92" x2="54" y2="92"/>
<text x="62" y="92" text-anchor="start" dominant-baseline="central" class="sm">不認識</text>
</svg>
<figcaption>外圈的五邊形是認識、裡面的星形是不認識：沒有三條同一種的線圍成三角形</figcaption>
</figure>

任挑 3 個人，裡面一定有相鄰的（實線）也有不相鄰的（虛線）：

- **不會兩兩都相鄰**：每個人只跟左右兩人相鄰，而他左右的兩個人彼此不相鄰（例如 1 的鄰居是 2 和 5，2、5 不相鄰）。
- **不會兩兩都不相鄰**：5 個位置的圈上挑 3 個，一定有兩個挨在一起（最多只能隔一個挑兩個）。

所以 6 是**最少**的人數，記作 $R(3,3)=6$。6 個人兩兩之間有 $\binom62=15$ 對，每一對是認識或不認識，一共 $2^{15}$ 種情況；我用程式全部檢查過，每一種都有同一種的三角形。

**一般的 Ramsey 數** $R(m,n)$：保證「有 $m$ 人互相認識，或有 $n$ 人互不認識」的最少人數。已知 $R(3,4)=9$、$R(4,4)=18$，再大一點的，大多連確切的值都還不知道。

<div id="ex-105-q4"></div>

!!! example "105 Q4（15）"
    <div class="en-q" markdown="1">

    4\. (15) A *line segment* in $\mathbf R^2$ is a line joining 2 different points in $\mathbf R^2$. Two lines intersect if they share a common point. Show that in any 6 line segments in $\mathbf R^2$, *either* there are 3 line segments in which any pair of them intersect *or* there are 3 line segments in which no pair of them intersect.

    </div>

    **這題在問什麼**　平面上的線段（line segment）是連接兩個不同點的直線段；兩條線段有共同點就叫相交（intersect）。要證明：任意 6 條線段裡，**一定**找得到下面兩種之一：

    - 3 條線段**兩兩相交**（任兩條都有共同點）；
    - 3 條線段**兩兩不相交**（任兩條都沒有共同點）。

    <figure class="fig">
    <svg viewBox="0 0 360 170" role="img" aria-label="左邊三條線段兩兩相交（每兩條都有共同點）；右邊三條線段互相平行，兩兩都不相交。">
    <line class="la" x1="30" y1="130" x2="150" y2="130"/>
    <line class="la" x1="40" y1="140" x2="100" y2="30"/>
    <line class="la" x1="140" y1="140" x2="80" y2="30"/>
    <text x="90" y="158" text-anchor="middle" dominant-baseline="central" class="ta">兩兩相交</text>
    <line class="lb" x1="220" y1="50" x2="330" y2="30"/>
    <line class="lb" x1="220" y1="85" x2="330" y2="65"/>
    <line class="lb" x1="220" y1="120" x2="330" y2="100"/>
    <text x="275" y="158" text-anchor="middle" dominant-baseline="central" class="tb">兩兩不相交</text>
    </svg>
    <figcaption>6 條線段裡，一定找得到左邊這種三條，或右邊這種三條</figcaption>
    </figure>

    **怎麼解**

    1. 換成上面 R(3,3)=6 的模型（[115 B3](#ex-115-b3)）：線段當成人，「相交」當成「認識」，「不相交」當成「不認識」。
    2. 任兩條線段不是相交就是不相交，就像任兩個人不是認識就是不認識。
    3. 照 R(3,3)=6 的證明寫一次（鴿籠原理）。

    **詳解**　把 6 條線段當成 6 個點，兩條線段相交就在對應的兩點之間連實線，不相交就連虛線。任兩點之間剛好連一種線。

    任取一條線段 $s$，它和其他 5 條線段各連了一條線，不是實線就是虛線。5 條線分成兩種，由鴿籠原理，至少有 3 條是同一種。

    - **至少 3 條實線**：$s$ 和 $a,b,c$ 都相交。如果 $a,b,c$ 裡有某兩條相交，例如 $a,b$，那 $s,a,b$ 三條兩兩相交；如果沒有，$a,b,c$ 就兩兩不相交。
    - **至少 3 條虛線**：$s$ 和 $a,b,c$ 都不相交。如果 $a,b,c$ 裡有某兩條不相交，例如 $a,b$，那 $s,a,b$ 三條兩兩不相交；如果沒有，$a,b,c$ 就兩兩相交。

    每一種情況都找得到題目要的 3 條線段。∎

    **重點**：證明只用到「任兩條線段不是相交就是不相交」，跟線段的位置、長短都無關，所以這題就是 R(3,3)=6 換了一個說法。

<div class="vq" data-qid="v-105-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q4.** 同樣是把問題翻成「兩兩之間塗顏色」，這次有 3 種顏色、17 個人。

<div class="en-q" markdown="1">

Seventeen scientists correspond with each other, and each pair of them discusses exactly one of three topics. Prove that there are at least three scientists who correspond with each other about the same topic.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　科學家當點，兩人討論的主題當邊的顏色（3 種顏色）。挑一個人 A：其他 16 人分成 3 種主題，鴿籠一定有 6 人跟 A 討論同一個主題；再對這 6 人用原題的 ${R(3,3)=6}$。

    **詳解**

    - 挑一位科學家 A。其他 16 位跟 A 討論的主題只有 3 種，${\lceil16/3\rceil=6}$，所以至少 6 位跟 A 討論同一個主題，叫它主題 1。
    - 這 6 位之間如果有兩位也討論主題 1，加上 A 就是 3 人兩兩都討論主題 1。
    - 如果這 6 位之間都不討論主題 1，這 6 位兩兩之間只用主題 2、3。照 ${R(3,3)=6}$，一定有 3 人兩兩都討論主題 2，或兩兩都討論主題 3。

    所以一定有 3 位科學家兩兩討論同一個主題。

    **答案**：鴿籠找到 6 人跟 A 討論同一個主題，再用 ${R(3,3)=6}$。

</div>

### 6.4 鴿籠的經典構造 {#u6-4}

100、101、105、106、110 年一共考了 7 題（每題 10–20%）。鴿籠原理本身很簡單，難的是**想到籠子是什麼**。下面這幾種構造幾乎涵蓋所有考題，直接背起來。

| 要證明 | 鴿子 | 籠子 | 考過 |
|---|---|---|---|
| 有一段連續的數，和是 k 的倍數 | 前綴和 $S_0=0,S_1,\dots,S_k$（k＋1 個） | 除以 k 的餘數（k 種） | [100 Q2、106 Q1](#ex-100-q2) |
| 選夠多個數，一定有一個整除另一個 | 選出來的數 | **奇數部分**（$2^k\cdot m$ 的 m） | [100 Q7(c)、110 Q3](#ex-100-q7c) |
| 選夠多個數，一定有兩個加起來是 n＋1 | 選出來的數 | 配對 {1, n}、{2, n−1}…… | [101 Q7](#ex-101-q7) |
| 存在只由 0、1 組成的 n 的倍數 | 1、11、111…（n＋1 個） | 除以 n 的餘數（n 種） | [105 Q1](#ex-105-q1) |
| 正方形裡的點，有兩點很近 | 點 | 切成小正方形 | [106 Q5](#ex-106-q5) |
| 一群人裡有兩人朋友數一樣 | 人 | 朋友數 | [101 Q3](#ex-101-q3) |

**一個規律**：要證明「兩個數的差（或和）有某種性質」，籠子通常是**餘數**；把兩個同籠的相減，就得到要的東西。

<div id="ex-100-q2"></div>

!!! example "100 Q2（10%）、106 Q1（10%）"
    兩年考的是同一題。下面是 100 Q2 的原文；106 Q1 只把 for some $1\le i\le j\le n$ 寫成 for some $i,j$, $1\le i\le j\le n$，配分寫成 (10)。

    <div class="en-q" markdown="1">

    2\. (10%) Let $x_1,x_2,\dots,x_n$ be a sequence of $n$ integers. A consecutive subsequence of $x_1,x_2,\dots,x_n$ is a subsequence $x_i,x_{i+1},\dots,x_j$ for some $1\le i\le j\le n$. Show that for any $k$, $1\le k\le n$, there is a consecutive subsequence whose sum is divisible by $k$.

    </div>

    **這題在問什麼**　給 $n$ 個整數排成一列。consecutive subsequence（連續子數列）是中間不跳過的一段 $x_i,x_{i+1},\dots,x_j$，可以只有一個數。要證明：不管 $k$ 是 1 到 $n$ 的哪一個，都找得到一段連續的數，和是 $k$ 的倍數（divisible by $k$）。例：3, 5, 2, 7、$k=4$，${3+5}=8$ 是 4 的倍數。

    **怎麼解**

    1. 鴿子：前綴和 $S_0=0,S_1,\dots,S_k$，共 $k+1$ 個。
    2. 籠子：除以 $k$ 的餘數，$k$ 種。
    3. 兩個前綴和同餘，相減就是一段連續的數的和，而且是 $k$ 的倍數。

    **詳解**　令 $S_0=0$、$S_j={x_1+x_2+\cdots+x_j}$。$S_0,S_1,\dots,S_k$ 共 $k+1$ 個（$k\le n$，所以 $S_k$ 存在），除以 k 的餘數只有 k 種。由鴿籠，有 $i\lt j$ 使 $S_i\equiv S_j\pmod k$，相減：

    $$\begin{aligned}S_j-S_i&=x_{i+1}+x_{i+2}+\cdots+x_j\\&\equiv0\pmod k\end{aligned}$$

    這段連續的子數列就是答案。∎

    **為什麼要加 $S_0=0$**：只有 $S_1,\dots,S_k$ 的話是 k 個數、k 種餘數，不一定重複。加了 $S_0$ 才有 $k+1$ 個；而且如果某個 $S_j$ 本身就是 k 的倍數，它就跟 $S_0$ 同餘，答案是從頭到 $x_j$。

    **小例子**：3, 5, 2, 7、$k=4$。前綴和 0, 3, 8, 10, 17，除以 4 的餘數 0, 3, 0, 2, 1。$S_0\equiv S_2$，所以 ${x_1+x_2}=8$ 是 4 的倍數。

<div class="vq" data-qid="v-100-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q2.** 同樣是「前綴和＋鴿籠」找連續的一段，換成讀書時數。

<div class="en-q" markdown="1">

A student studies at least one hour each day for 30 consecutive days, and studies at most 45 hours in total. Studying time is counted in whole hours. Show that there is a period of consecutive days during which the student studies exactly 14 hours.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　令 $s_i$ 是前 $i$ 天的總時數。看 ${s_1,\dots,s_{30}}$ 和 ${s_1+14,\dots,s_{30}+14}$ 這 60 個數，它們都在 1 到 59 之間，鴿籠一定有兩個相等。

    **詳解**

    - 每天至少 1 小時，所以 ${1\le s_1\lt s_2\lt\cdots\lt s_{30}\le45}$。
    - 每個都加 14：${15\le s_1+14\lt\cdots\lt s_{30}+14\le59}$。
    - 這 60 個數都在 1 到 59 之間，只有 59 種值，一定有兩個相等。同一組裡的數都不一樣（嚴格遞增），所以一定是某個 ${s_j=s_i+14}$，而且 ${j\gt i}$。
    - ${s_j-s_i=14}$ 就是第 ${i+1}$ 天到第 $j$ 天的總時數。

    **答案**：第 ${i+1}$ 天到第 $j$ 天剛好讀 14 小時（${s_j=s_i+14}$）。

</div>

<div id="ex-100-q7c"></div>

!!! example "100 Q7(c)（10%）、110 Q3（20%）"
    兩題都是「選夠多個數，一定有一個整除另一個」，下面依序是兩題的原文。

    **100 Q7**

    <div class="en-q" markdown="1">

    7\. (20%) Let $S=\{1,2,\dots,n\}$. Define a relation $\sim$ on $S$, such that $x\sim y$ if and only if $x=2^ky$ for some integer $k$.

    <div class="dim" markdown="1">

    (a) (5%) Show that the relation $\sim$ is an equivalence relation.

    (b) (5%) Show the equivalence classes for $n=20$ and $n=25$, respectively.

    </div>

    (c) (10%) Let $\lfloor x\rfloor$ be the largest integer less than or equal to $x$. Show that if $\lfloor{(n+1)}/2\rfloor+1$ numbers are chosen from the set $S$, then there must be two numbers $a$ and $b$ such that $a$ is divisible by $b$.

    </div>

    **110 Q3**

    <div class="en-q" markdown="1">

    3\. (a) [10%] Prove that if 169 integers are selected from $\{1,2,3,\cdots,336\}$, then the selection must include two integers $x,y$, where $x\mid y$ or $y\mid x$.

    (b) [10%] Write a statement that generalizes the results of part (a).

    </div>

    **這題在問什麼**

    - **100 Q7**：$S=\{1,2,\dots,n\}$。$x\sim y$ 是「$x$ 等於 $y$ 乘上 2 的某個次方」（$k$ 可以是負的，所以 $6\sim3$、$3\sim6$ 都成立）。淡色的 (a)(b) 問這是不是等價關係、寫出等價類，在 [7.4](#ex-100-q7) 詳解。(c) 的 $\lfloor x\rfloor$ 是無條件捨去；要證明：從 $S$ 任選 $\lfloor\frac{n+1}2\rfloor+1$ 個數，一定有兩個數 $a,b$，$a$ 是 $b$ 的倍數（$a$ is divisible by $b$）。
    - **110 Q3**：(a) 從 1 到 336 選 169 個整數，證明一定有兩個數 $x,y$，一個整除另一個（$x\mid y$ 讀作「$x$ 整除 $y$」，$y$ 是 $x$ 的倍數）。(b) 寫一個把 (a) 推廣的敘述（generalizes）：把 336、169 換成一般的數，而且要說明為什麼對。
    - 兩題是同一個想法：$336={2\times168}$、$169={168+1}$，110 Q3(a) 就是 100 Q7(c) 的 $n=336$。

    **怎麼解**

    1. 每個數寫成 ${2^k\cdot m}$（$m$ 是奇數），$m$ 叫奇數部分。籠子是奇數部分。
    2. 數籠子：1 到 $n$ 的數，奇數部分只能是 1 到 $n$ 裡的奇數，共 $\lfloor\frac{n+1}2\rfloor$ 個。
    3. 選的數比籠子多，就有兩個奇數部分相同，小的整除大的。
    4. 推廣要附上「少一個就不行」的例子，敘述才完整。

    **詳解**　每個正整數都能寫成 ${2^k\cdot m}$（m 是奇數，把 2 一直除到除不盡為止），m 叫它的**奇數部分**。例：$24={2^3\times3}$、$12={2^2\times3}$，奇數部分都是 3。

    **為什麼奇數部分一樣就會整除**：設 $a=2^im$、$b=2^jm$、$i\lt j$，則 $\frac ba=2^{j-i}$ 是整數，所以 $a\mid b$（例：$12\mid24$）。

    - **100 Q7(c)**：$1\sim n$ 裡每個數的奇數部分都是 $\le n$ 的奇數，只有 $\lfloor\frac{n+1}2\rfloor$ 種（就是 $1\sim n$ 裡奇數的個數，例如 $n=10$ 有 1、3、5、7、9 五個，$\lfloor\frac{11}2\rfloor=5$）。選 $\lfloor\frac{n+1}2\rfloor+1$ 個，一定有兩個奇數部分相同。∎
    - **110 Q3(a)**：$1\sim336$ 有 168 個奇數，選 169 個就一定有 $x\mid y$。
    - **110 Q3(b) 推廣**：從 $\{1,2,\dots,2n\}$ 任選 $n+1$ 個數，一定有一個整除另一個。而且 n 個不夠：選 $n+1,n+2,\dots,2n$，最小的兩倍已經超過 2n，誰都不整除誰。

    這也是 [7.4](#u7-4) 的等價關係：「奇數部分相同」把 $1\sim n$ 分成幾類，每一類裡任兩個數都有整除關係。

<div class="vq" data-qid="v-100-q7c" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q7(c).** 同樣是「從 $\{1,\dots,2n\}$ 挑 ${n+1}$ 個」的鴿籠，這次要找兩個互質的數。

<div class="en-q" markdown="1">

(a) Prove that if 101 integers are selected from ${\{1,2,3,\cdots,200\}}$, then the selection must include two integers that are relatively prime.

(b) Show that the statement is false if only 100 integers are selected.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 籠子：把 1 到 200 配成 100 對相鄰的數 $\{1,2\}$、$\{3,4\}$、……、$\{199,200\}$。101 個數放進 100 對，一定有一對兩個都被挑到；相鄰的兩個整數一定互質。(b) 挑 100 個偶數。

    **詳解**　(a) 100 個籠子 ${\{2k-1,2k\}}$（${k=1,\dots,100}$），101 個數，鴿籠：某個籠子的兩個數都被挑到。它們是相鄰的整數 $m$ 和 ${m+1}$，任何公因數 $d$ 都整除 ${(m+1)-m=1}$，所以互質。

    (b) 挑 ${2,4,6,\dots,200}$ 這 100 個偶數：任兩個都有公因數 2，沒有互質的一對。

    **答案**：(a) 101 個數放進 100 對相鄰的數，一定有一對都被挑到；(b) 挑 100 個偶數就不成立。

</div>

<div id="ex-101-q7"></div>

!!! example "101 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) Let $S=\{1,2,\dots,n\}$.

    (a) Prove that if $n$ is even then any $n/2+1$ subset of $S$ contains two numbers whose sum is $n+1$.

    (b) In general, determine the value $k$ such that any $k$ subset of $S$ contains two numbers whose sum is $n+1$.

    </div>

    **這題在問什麼**　「$n/2+1$ subset」是「有 $n/2+1$ 個元素的子集合」，「$k$ subset」同理。

    - (a) $n$ 是偶數時，從 1 到 $n$ 任選 $\frac n2+1$ 個不同的數，證明一定有兩個加起來是 $n+1$。例：$n=6$ 選 4 個，像 $\{1,2,3,4\}$ 裡有 ${3+4}=7$。
    - (b) 一般的 $n$（奇數也要算），選幾個（$k$）才保證有兩個加起來是 $n+1$？要的是**最小**的 $k$，所以除了證明 $k$ 個夠，還要說明 $k-1$ 個不夠。

    **怎麼解**

    1. 籠子：加起來是 $n+1$ 的配對 $\{1,n\},{\{2,n-1\}},\dots$。
    2. $n$ 是奇數時，中間的 $\frac{n+1}2$ 配不到別人（自己加自己不算，要兩個不同的數），自己一個籠子。
    3. 選的數比籠子多，就有兩個落在同一對。
    4. 再舉一個少一個就沒有的例子。

    **詳解**　**(a)** 配對 $\{1,n\},{\{2,n-1\}},\dots,{\{\frac n2,\frac n2+1\}}$，每對加起來都是 $n+1$，共 $\frac n2$ 對（籠子）。選 $\frac n2+1$ 個，一定有兩個落在同一對。∎

    **(b)** n 是奇數時，中間的 $\frac{n+1}2$ 沒有伴（要兩個**不同**的數），自己一個籠子，共 $\frac{n-1}2$ 對加 1 個 → $\frac{n+1}2$ 個籠子。合起來：

    $$k=\left\lfloor\frac{n+1}2\right\rfloor+1$$

    而且少一個不行：選 $1,2,\dots,\lfloor\frac{n+1}2\rfloor$，任兩個加起來最多 n，不會是 $n+1$。

    **答案**：(b) $k={\lfloor\frac{n+1}2\rfloor+1}$（$n$ 是偶數時是 $\frac n2+1$，奇數時是 $\frac{n+3}2$）。

<div class="vq" data-qid="v-101-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q7.** 同樣是「一定有兩個數加起來是某個值」，這次和換成 25，有些數配不成對。

<div class="en-q" markdown="1">

Let ${S=\{1,2,\dots,20\}}$. Determine the smallest $k$ such that any $k$-element subset of $S$ contains two numbers whose sum is 25. Justify your answer.

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 列出加起來是 25 的配對：${(5,20)}$、${(6,19)}$、……、${(12,13)}$，共 8 對。
    2. 1、2、3、4 配不到（${25-4=21\gt20}$）。
    3. 不含任何一對的子集合最多 ${4+8=12}$ 個數，所以 ${k=13}$。

    **詳解**　和是 25 的兩個數：${(5,20)}$、${(6,19)}$、${(7,18)}$、${(8,17)}$、${(9,16)}$、${(10,15)}$、${(11,14)}$、${(12,13)}$，共 8 對；1、2、3、4 找不到夥伴。

    - 挑 1、2、3、4，再從每一對各挑一個（例如 5 到 12），一共 12 個數，沒有兩個加起來是 25。所以 ${k\ge13}$。
    - 挑 13 個數：最多 4 個來自 $\{1,2,3,4\}$，至少 9 個落在那 8 對裡，鴿籠：某一對兩個都被挑到。所以 13 個一定有。

    **答案**：${k=13}$。

</div>

<div id="ex-105-q1"></div>

!!! example "105 Q1（15%）"
    <div class="en-q" markdown="1">

    1\. (15) Show that for any positive integer $n$, there exists a *positive integer* $m$ such that $n$ divides $m$ (namely, $m=kn$ for some integer $k$), and the decimal digits of $m$ are only 0 and 1. For example, $n=7$, $m=1001$. In addition to show that this is true in general, use $n=7$ and $n=12$ to show how to find such $m$.

    </div>

    **這題在問什麼**　要證明：任何正整數 $n$，都有一個 $n$ 的倍數 $m$（$m$ 是正整數），十進位寫出來**只有 0 和 1**（the decimal digits of $m$ are only 0 and 1）。例：$n=7$ 時 $m=1001={7\times143}$。除了證明一般的情形，還要用 $n=7$、$n=12$ 示範怎麼找到 $m$（照你的證明一步一步算）。

    **怎麼解**

    1. 鴿子：$1,11,111,\dots$（1 個 1 到 $n+1$ 個 1），共 $n+1$ 個。
    2. 籠子：除以 $n$ 的餘數，$n$ 種。
    3. 有兩個餘數相同，大的減小的就是 $n$ 的倍數，寫出來是一串 1 接一串 0。
    4. 示範時一個一個算餘數：餘數 0 直接就是答案；遇到重複的餘數就相減。

    **詳解**　**鴿子**：$1, 11, 111,\dots,\underbrace{11\cdots1}_{n+1}$，共 $n+1$ 個。**籠子**：除以 n 的餘數，n 種。有兩個餘數相同，大的減小的 $=11\cdots100\cdots0$，只有 0 和 1，而且是 n 的倍數。∎

    | 幾個 1 | 1 | 11 | 111 | 1111 | 11111 | 111111 |
    |---|---|---|---|---|---|---|
    | 除以 7 的餘數 | 1 | 4 | 6 | 5 | 2 | **0** |
    | 除以 12 的餘數 | 1 | **11** | 3 | 7 | **11** | |

    - **n＝7**：111111 的餘數直接是 0，$111111={7\times15873}$。
    - **n＝12**：11 和 11111 的餘數都是 11，${11111-11}=11100={12\times925}$。

    **餘數怎麼算比較快**：下一個數是「上一個 ×10＋1」，所以餘數也這樣算：新餘數 ＝（舊餘數 ×10＋1）除以 $n$ 的餘數。例如除以 7：1 → ${1\times10+1}=11$，餘 4 → ${4\times10+1}=41$，餘 6……不用除大數。

<div class="vq" data-qid="v-105-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q1.** 同樣用鴿籠找只有 1、0 的倍數，這次要「全部是 1」（$n$ 和 10 互質）。

<div class="en-q" markdown="1">

Show that for any positive integer $n$ with ${\gcd(n,10)=1}$, there exists a positive integer $m$ whose decimal digits are all 1 (such as 11111) and $n$ divides $m$. In addition, use ${n=7}$ and ${n=41}$ to find the smallest such $m$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣，看 1、11、111、……（${n+1}$ 個數）除以 $n$ 的餘數，鴿籠找到兩個餘數一樣的；相減得到「一串 1 後面接一串 0」，再用 $n$ 和 10 互質把後面的 0 拿掉。

    **詳解**　令 $R_k$ 是 $k$ 個 1 組成的數。${R_1,\dots,R_{n+1}}$ 共 ${n+1}$ 個數，除以 $n$ 的餘數只有 $n$ 種，所以有 ${i\lt j}$ 讓 ${R_i\equiv R_j\pmod n}$。

    ${R_j-R_i=R_{j-i}\cdot10^i}$（前面 ${j-i}$ 個 1、後面 $i$ 個 0），所以 $n$ 整除 ${R_{j-i}\cdot10^i}$。${\gcd(n,10)=1}$，所以 $n$ 和 $10^i$ 也互質，$n$ 整除 $R_{j-i}$，${m=R_{j-i}}$ 就是要找的數。

    - ${n=7}$：${R_1,\dots,R_6}$ 除以 7 的餘數是 1、4、6、5、2、0，所以 ${m=111111=7\times15873}$。
    - ${n=41}$：${R_1,\dots,R_5}$ 除以 41 的餘數是 1、11、29、4、0，所以 ${m=11111=41\times271}$。

    **答案**：${n=7}$ 時 ${m=111111}$；${n=41}$ 時 ${m=11111}$。

</div>

<div id="ex-106-q5"></div>

!!! example "106 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. (10) Suppose that 5 points are chosen in a square whose sides have length 2. Show that there must be at least two points $p$ and $q$ such that the distance between them is no more than $\sqrt2$.

    </div>

    **這題在問什麼**　邊長 2 的正方形裡（含邊界）任意放 5 個點，要證明一定有兩個點 $p,q$，距離**不超過** $\sqrt2$（no more than，也就是 $\le\sqrt2$）。

    **怎麼解**

    1. 籠子：把正方形切成 4 個邊長 1 的小正方形。
    2. 鴿子：5 個點，一定有兩個在同一個小正方形裡。
    3. 同一個小正方形裡的兩點，距離最多是對角線長 $\sqrt2$。

    **詳解**　把正方形切成 4 個邊長 1 的小正方形（籠子），5 個點（鴿子）裡一定有兩個在同一個小正方形（含邊界）。小正方形裡最遠的兩點是對角，距離 $\sqrt{1^2+1^2}=\sqrt2$。∎

    **點剛好在切線上怎麼辦**：這個點同時屬於兩個（或四個）小正方形，隨便算進其中一個就好。每個小正方形都含邊界，「同一個小正方形裡的兩點距離 $\le\sqrt2$」照樣成立。

    **$\sqrt2$ 不能再小**：4 個角各放一點、中心放一點。中心到每個角剛好 $\sqrt2$，角和角之間至少 2，所以最近的兩點剛好是 $\sqrt2$。

<div class="vq" data-qid="v-106-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q5.** 同樣是正方形裡的點和距離，換成邊長 3、10 個點，再說明 9 個點不夠。

<div class="en-q" markdown="1">

(a) Suppose that 10 points are chosen in a square whose sides have length 3. Show that there must be at least two points such that the distance between them is no more than $\sqrt2$.

(b) Show that 9 points are not enough.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 把正方形切成 9 個邊長 1 的小正方形（對角線是 $\sqrt2$），10 個點放進 9 格，鴿籠。(b) 找 9 個點，兩兩的距離都大於 $\sqrt2$。

    **詳解**　(a) 切成 ${3\times3}$ 個小正方形，每格邊長 1，同一格裡兩點的距離不超過對角線 ${\sqrt{1^2+1^2}=\sqrt2}$（邊界上的點隨便算進其中一格）。10 個點、9 格，一定有一格有兩個點，距離 ${\le\sqrt2}$。

    (b) 9 個點放在間隔 1.5 的 ${3\times3}$ 格點上：$x$、$y$ 座標都從 0、1.5、3 裡挑。最近的兩點距離是 1.5，比 ${\sqrt2\approx1.414}$ 大，所以 9 個點不保證。

    **答案**：(a) 切成 9 個邊長 1 的小正方形，鴿籠；(b) 間隔 1.5 的 ${3\times3}$ 格點，最近的距離 1.5 大於 $\sqrt2$。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 從 $\{1,2,\dots,100\}$ 至少要選幾個數，才保證有一個整除另一個？

1. 50
2. 11
3. 51
4. 64

??? quiz "看解析"
    **C. 51**。1～100 有 50 個奇數，奇數部分有 50 種，選 51 個就有兩個奇數部分相同。選 50 個不夠：51～100 這 50 個數誰都不整除誰。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 從 $\{1,2,\dots,9\}$ 至少要選幾個數，才保證有兩個加起來是 10？

1. 5
2. 6
3. 7
4. 9

??? quiz "看解析"
    **B. 6**。籠子：{1,9}、{2,8}、{3,7}、{4,6}、{5}，共 5 個。選 6 個一定有兩個在同一對（5 自己一個籠子，選到它也湊不出 10）。選 5 個不夠，例如 1、2、3、4、5。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 證明「任選 $n+1$ 個整數，一定有兩個的差是 n 的倍數」時，籠子是什麼？

1. 除以 n 的餘數
2. 這些數的奇數部分
3. 數的大小區間
4. 數的個位數

??? quiz "看解析"
    **A**。除以 n 的餘數只有 n 種，$n+1$ 個數一定有兩個餘數相同，相減就是 n 的倍數。

</div>

**W-1.** 證明：任何 5 個整數裡，一定有 3 個的和是 3 的倍數。（提示：看除以 3 的餘數）

??? quiz "看參考答案"
    除以 3 的餘數只有 0、1、2 三種。

    - **三種餘數都出現**：各挑一個，$0+1+2=3$，和是 3 的倍數。
    - **最多只出現兩種**：5 個數放進 2 種餘數，由鴿籠，有一種至少 3 個，挑那 3 個，和是 3 × 那個餘數，也是 3 的倍數。∎

### 6.5 觀念小考 {#u6-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 一個班 40 人，保證至少有幾個人是同一個星座（12 個星座）？

1. 3
2. 4
3. 5
4. 12

??? quiz "看解析"
    **B**。$\lceil40/12\rceil=4$：如果每個星座最多 3 人，最多只有 36 人，不夠 40。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 至少要幾個人，才保證有 5 個人同一個月出生？

1. 48
2. 60
3. 49
4. 61

??? quiz "看解析"
    **C**。$12\times4+1=49$。48 人不夠：每個月剛好 4 人，就沒有 5 人同月。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 26 個相異實數，保證有多長的遞增或遞減子序列？

1. 6
2. 5
3. 13
4. 26

??? quiz "看解析"
    **A**。$26=5^2+1$，由 Erdős–Szekeres，保證長度 $5+1=6$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 5 個人裡，一定有 3 人互相認識或 3 人互不認識嗎？

1. 一定
2. 只有人數是質數時才一定
3. 一定有 3 人互相認識
4. 不一定：5 人排成一圈、只有相鄰的認識，就是反例

??? quiz "看解析"
    **D**。這就是上面的五邊形。要 6 個人才保證，$R(3,3)=6$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 證明了「從 $\{1,\dots,2n\}$ 選 $n+1$ 個數，一定有一個整除另一個」之後，要說明選 $n$ 個不夠，可以舉哪一組？

1. $1,2,\dots,n$
2. $n+1,n+2,\dots,2n$
3. $2,4,\dots,2n$
4. $1,3,\dots,2n-1$

??? quiz "看解析"
    **B**。最小的 $n+1$ 乘 2 就超過 $2n$，誰都不整除誰。A 和 D 有 1，1 整除每個數；C 裡 2 整除 4。

</div>

**W-1.** 任選 10 個 1～100 之間的相異整數，證明一定能找到兩個**不相交**的非空子集合，元素和相同。

??? quiz "看參考答案"
    - **鴿子**：10 個數的非空子集合，共 $2^{10}-1=1023$ 個。
    - **籠子**：子集合的和，最小 1，最大不超過 $91+92+\cdots+100=955$，只有 955 種。
    - **鴿籠**：1023 ＞ 955，有兩個不同的子集合 $X\ne Y$，和相同。
    - **讓它們不相交**：把共同的元素從兩邊拿掉，兩邊減掉一樣的數，和還是相等。兩邊都不會變成空的：如果 $X\subsetneq Y$，$Y$ 多出來的都是正數，和會比較大，矛盾；反過來也一樣。∎

**W-2.** 一個棋手 30 天內一共下了 45 盤棋，每天至少下 1 盤。證明有連續幾天，剛好一共下了 14 盤。

??? quiz "看參考答案"
    令 $a_i$ ＝ 前 $i$ 天一共下了幾盤。每天至少 1 盤，所以 $1\le a_1\lt a_2\lt \cdots\lt a_{30}=45$。再看 $a_1+14\lt a_2+14\lt \cdots\lt a_{30}+14$，都在 15 到 59 之間。

    - **鴿子**：這 60 個數。
    - **籠子**：1 到 59，共 59 種值。

    60 ＞ 59，有兩個相等。同一組裡的數兩兩不同（嚴格遞增），所以一定是 $a_j=a_i+14$（$i\lt j$）：第 $i+1$ 天到第 $j$ 天，剛好下了 14 盤。∎

    我用程式隨機產生了兩萬種下法，每一種都找得到這樣的連續幾天。

### 6.6 換數字練習 {#u6-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：至少要幾個才保證

**做法**：想最壞的情況：每個籠子都放到「差一個就滿足」，再加 1。指定某一類時，要先把其他類全部拿完。

**P-1.** 一副撲克牌有 4 種花色，至少要抽幾張，才保證有 5 張同花色？

??? quiz "看完整解答"
    - **籠子（4 種花色）**：最壞的情況是每種花色都抽到 4 張，共 16 張還沒有 5 張同花。
    - **再抽 1 張就一定（17）**：$4\times4+1$。
    - **答案**：**17** 張。少一張（16 張）可以每種剛好 4 張，所以 16 不夠。


**P-2.** 至少要幾個整數，才保證有兩個除以 7 的餘數相同？

??? quiz "看完整解答"
    - **籠子（餘數 0～6，7 種）**：7 個整數可以剛好各佔一種餘數。
    - **答案**：**8** 個。


**P-3.** 一年以 366 天計，至少要幾個人，才保證有 3 個人同一天生日？

??? quiz "看完整解答"
    - **最壞的情況**：每一天都剛好 2 個人，$2\times366=732$ 人，還沒有 3 人同天。
    - **答案**：$732+1=$ **733** 人。


**P-4.** 抽屜裡紅、藍、綠襪子各 10 隻，閉著眼睛拿，至少要拿幾隻才保證有兩隻同色？

??? quiz "看完整解答"
    - **籠子（3 種顏色）**：最壞的情況是三種顏色各拿到 1 隻。
    - **答案**：$3+1=$ **4** 隻。


**P-5.** 同上（紅、藍、綠各 10 隻），至少要拿幾隻，才保證拿到 3 隻**紅色**的？

??? quiz "看完整解答"
    - **最壞的情況**：先把藍、綠 20 隻全部拿完，再拿紅色。
    - **答案**：$20+3=$ **23** 隻。指定「哪一種」時，不能用 $(k-1)n+1$，要想最壞的拿法。


**P-6.** 從 1～30 裡至少要選幾個數，才保證有兩個數加起來是 31？

??? quiz "看完整解答"
    - **籠子（15 對）**：{1,30}、{2,29}、…、{15,16}，每對加起來都是 31。
    - **選 16 個一定有兩個同一對**；只選 15 個可以每對拿一個（例如 1～15），任兩個加起來都小於 31。
    - **答案**：**16** 個。


### 6.7 考古題變化題 {#u6-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [111 Q1](#ex-111-q1)・換數字・反過來問）(a) 8 個相異正整數、最大不超過 32，證明一定有兩個不同的非空子集合，元素和相同。(b) 如果改成「6 個相異正整數、最大不超過 14」，同樣的鴿籠論證還能用嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 換數字，練習先數鴿子、再算籠子；(b) 故意讓籠子比鴿子多，看論證在哪裡斷掉。
    - **(a) 鴿子**：非空子集合有 $2^8-1=255$ 個。
    - **(a) 籠子**：子集合的和最小是 1，最大不超過 $32+31+\cdots+25=\frac{(32+25)\times8}{2}=228$，所以只有 1 到 228 共 228 種可能。
    - **(a) 結論**：255 個子集合放進 228 種和，一定有兩個子集合的和相同。∎
    - **(b)**：非空子集合有 $2^6-1=63$ 個，和最大可以到 $14+13+\cdots+9=69$。63 隻鴿子、69 個籠子，**鴿籠原理推不出結論**，這個證法不能用。
    - **注意**：推不出來不代表結論是錯的。我用程式檢查過，1 到 14 裡任選 6 個數，其實都會有兩個子集合的和相同，只是要用別的方法證明。


**考古變化 2.**（改自 [114 Q4](#ex-114-q4)・改條件）(a) 找 9 個相異實數排成一列，沒有長度 4 的遞增子序列，也沒有長度 4 的遞減子序列。(b) 10 個相異實數做得到嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 10 個數超過 $2^2+1=5$，是陷阱（不存在）；這題 9 個剛好是 $3^2$，**做得到**，要會構造。
    - **(a) 構造**：分成 3 組，組內遞增、組和組之間遞減：$7,8,9,\ 4,5,6,\ 1,2,3$。
        - 遞增子序列只能在同一組裡（後面的組都比較小），最長 3。
        - 遞減子序列每組最多拿一個，最長 3。
    - **(b) 做不到**：Erdős–Szekeres 定理，任何 $3^2+1=10$ 個相異實數，一定有長度 4 的遞增或遞減子序列（證明跟原題一樣：每個位置記 $(x_i,y_i)$，若都 $\le3$ 只有 9 種組合，10 個位置一定有兩個相同，矛盾）。
    - **答案**：(a) 例如 7, 8, 9, 4, 5, 6, 1, 2, 3 (b) 做不到。

    我用程式算過這個數列最長的遞增、遞減子序列都是 3。


**考古變化 3.**（改自 [112 Q3](#ex-112-q3)・換數字・反過來問）(a) 50 個大小都不同的倉庫排成一列，一定找得到多長的單調（遞增或遞減）子序列？(b) 至少要幾個倉庫，才保證有長度 10 的單調子序列？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 換數字；(b) 反過來，給長度問最少要幾個。
    - **定理**：$n^2+1$ 個相異的數，一定有長度 $n+1$ 的遞增或遞減子序列；$n^2$ 個不一定。
    - **(a)**：$50\ge7^2+1=50$，所以一定有長度 8 的；$50\lt 8^2+1=65$，不保證長度 9。答案 **8**。
    - **(b)**：要長度 10，取 $n=9$：$9^2+1=$ **82** 個。81 個不夠：把 81 個數分成 9 組，組內遞增、組間遞減（跟上一題同樣的構造），最長的遞增、遞減子序列都只有 9。

    我用程式建了那個 81 個數的反例，最長的單調子序列確實只有 9。


**考古變化 4.**（改自 [115 B3](#ex-115-b3)・改條件）(a) 5 個人時，「一定有 3 人互相認識或 3 人互不認識」還成立嗎？證明或舉反例。(b) 17 個人，每兩人之間的關係是「朋友、敵人、陌生人」三種之一。證明一定有 3 個人，兩兩之間的關係都一樣。

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 少一個人，結論就不成立，要會舉反例；(b) 關係從兩種變三種，要把原題的論證套兩層。
    - **(a) 不成立**：5 個人圍成一圈，每個人只認識左右兩邊的人（五邊形）。
        - 任 3 個人裡，一定有兩人在圈上不相鄰（5 個位置選 3 個，不可能兩兩相鄰），所以沒有 3 人互相認識。
        - 不認識的關係是五角星（也是一個 5 圈），同理沒有 3 人互不認識。
    - **(b) 證明**：任取一人 A，其他 16 人跟 A 的關係有三種。$16=3\times5+1$，由鴿籠，至少 6 人跟 A 是同一種關係，假設是朋友，叫他們 $B_1,\dots,B_6$。
        - 如果 $B_i$ 之中有兩人是朋友，這兩人加上 A 就是三個朋友。
        - 如果 $B_i$ 之中任兩人都不是朋友，這 6 人之間只剩「敵人、陌生人」兩種關係，由原題（6 人兩種關係），一定有 3 人兩兩關係相同。∎

    我用程式檢查過五邊形的例子，任 3 個人都不會兩兩認識或兩兩不認識。


**考古變化 5.**（改自 [100 Q2、106 Q1](#ex-100-q2)・實際操作）數列 $3,5,7,2,9,4$（6 個數），照原題的證明方法，找出一段連續的子數列，和是 6 的倍數。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只證明「一定存在」；這題要照證明的步驟真的找出來，確定自己懂證明在做什麼。
    - **算前綴和**：$S_0=0$、$S_1=3$、$S_2=8$、$S_3=15$、$S_4=17$、$S_5=26$、$S_6=30$。
    - **除以 6 的餘數**：$0,3,2,3,5,2,0$。
    - **找餘數相同的兩個**（7 個前綴和、只有 6 種餘數，一定有）：
        - $S_1\equiv S_3\equiv3$：$S_3-S_1=x_2+x_3=5+7=12$ ✓
        - $S_2\equiv S_5\equiv2$：$S_5-S_2=x_3+x_4+x_5=7+2+9=18$ ✓
        - $S_0\equiv S_6\equiv0$：整個數列 $3+5+7+2+9+4=30$ ✓
    - **答案**：例如 **5, 7**（和 12）。

    我用程式算過所有前綴和，這三段的和都是 6 的倍數。


**考古變化 6.**（改自 [100 Q7(c)、110 Q3](#ex-100-q7c)・換數字）從 $\{1,2,\dots,300\}$ 裡至少要選幾個數，才保證一定有一個數整除另一個？並說明少一個為什麼不行。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給了選幾個要你證明；這題反過來，要自己算出「最少幾個」，還要舉反例說明少一個不夠。
    - **籠子**：每個數寫成 $2^k\cdot m$（$m$ 是奇數），$m$ 只能是 1 到 299 的奇數，共 150 種。
    - **鴿子**：選 151 個數，一定有兩個的奇數部分相同，它們只差一個 2 的次方，小的整除大的。
    - **150 個不夠**：選 $151,152,\dots,300$，最小的數的兩倍 $302\gt 300$，誰都不整除誰。
    - **答案**：**151** 個。

    我用程式數過奇數部分剛好 150 種，也檢查過 151 到 300 裡沒有誰整除誰。


**考古變化 7.**（改自 [101 Q7](#ex-101-q7)・換數字）$S=\{1,2,\dots,15\}$。至少要選幾個數，才保證有兩個數加起來是 16？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 (a) 是偶數的 $n$；這題 $n=15$ 是奇數，要處理「中間那個數沒有伴」。
    - **籠子**：加起來是 16 的配對 $\{1,15\},\{2,14\},\dots,\{7,9\}$ 共 7 對；8 自己一組（要兩個**不同**的數，$8+8$ 不算）。共 8 個籠子。
    - **鴿子**：選 9 個數，一定有兩個在同一對裡，加起來 16。
    - **8 個不夠**：選 $1,2,\dots,8$，任兩個加起來最多 $7+8=15$。
    - **答案**：**9** 個（套原題的公式 $\lfloor\frac{15+1}{2}\rfloor+1=9$）。

    我用程式檢查過所有 9 個數的選法都有一對加起來是 16，而 1 到 8 沒有。


**考古變化 8.**（改自 [105 Q1](#ex-105-q1)・換數字）照原題的鴿籠方法，找出只由 0 和 1 組成的 (a) 13 的倍數 (b) 6 的倍數。

??? quiz "看完整解答"
    - **跟原題差在哪**：換數字，練習照著證明的步驟算；(b) 會遇到「沒有餘數 0、要用兩個餘數相同的相減」的情況。
    - **(a) $n=13$**：$1,11,111,\dots$ 除以 13 的餘數依序是 $1,11,7,6,9,0$。第 6 個 $111111$ 的餘數就是 0：$111111=13\times8547$。答案 **111111**。
    - **(b) $n=6$**：$1,11,111,1111$ 除以 6 的餘數依序是 $1,5,3,1$。$1$ 和 $1111$ 的餘數都是 1，相減：$1111-1=1110=6\times185$。答案 **1110**。
    - **為什麼相減一定只有 0 和 1**：大的 $11\cdots1$ 減小的 $11\cdots1$，前面剩下一串 1、後面補 0。

    我用程式算過每個餘數，答案一樣。


**考古變化 9.**（改自 [106 Q5](#ex-106-q5)・改形狀）邊長 2 的正三角形裡（含邊界）放 5 個點，證明一定有兩點的距離不超過 1。

??? quiz "看完整解答"
    - **跟原題差在哪**：正方形換成正三角形，切法要跟著換。
    - **籠子**：連接三邊的中點，把大三角形切成 4 個邊長 1 的小正三角形。
    - **鴿子**：5 個點放進 4 個小三角形（含邊界），一定有兩個點在同一個小三角形裡。
    - **距離**：邊長 1 的正三角形裡，最遠的兩點就是兩個頂點，距離是 1。所以這兩點距離 $\le1$。∎


### 單元 6 小考 {#u6-quiz}

**6-1.** 至少要幾個相異實數，才保證有長度 4 的遞增或遞減子序列？

??? quiz "看答案"
    要長度 4 ＝ $n+1$，所以 $n=3$，需要 $n^2+1=3^2+1=$ **10** 個。9 個不夠，6-2 就是反例。

**6-2.** 構造 9 個相異數，沒有長度 4 的單調子序列。

??? quiz "看答案"
    $3,2,1,6,5,4,9,8,7$：分成 3 段遞減，段與段之間遞增。最長遞增 3、最長遞減 3。

**6-3.** 證明：從 $\{1,\dots,20\}$ 任選 11 個數，一定有一個整除另一個。

??? quiz "看答案"
    每個數寫成 $2^k\cdot m$，$m$ 是奇數。1 到 20 的奇數部分 $m$ 只有 10 種（1,3,…,19）。11 個數 → 兩個數 $m$ 相同，較小的整除較大的。

## 單元 7：關係、函數、運算與邏輯 {#u7}

!!! key "一句話重點"
    關係計數題就是在數「矩陣裡哪些格子可以自由選」。

### 7.0 觀念課：關係就是一張打勾的表 {#u7-0}

#### 把關係畫成表格

**定義**：$A$ 上的一個**關係** $R$，就是 $A\times A$（所有有序對）的一個子集合。$(x,y)\in R$ 也寫成 $x\,R\,y$，讀作「x 跟 y 有這個關係」。例如 $A=\{1,2,3\}$ 上的「≤」，就是 (1,1)、(1,2)、(1,3)、(2,2)、(2,3)、(3,3) 這 6 個有序對組成的集合。

$A=\{1,2\}$。所有有序對是 (1,1)、(1,2)、(2,1)、(2,2)，排成 $2\times2$ 的表格。一個「關係」就是在這張表裡**勾選一些格子**（第 x 列第 y 欄打勾，就是 $x\,R\,y$）。

| | 1 | 2 |
|---|---|---|
| **1** | (1,1) | (1,2) |
| **2** | (2,1) | (2,2) |

4 個格子各自可勾可不勾 → 關係共 $2^4=16$ 種。$|A|=n$ 時有 $n^2$ 格，所以有 $2^{n^2}$ 種。

#### 每種性質就是「哪些格子被綁住」

- **反身**（每個 $x$ 都有 $x\,R\,x$）：對角線 (1,1)、(2,2) 一定要勾 → 只剩 (1,2)、(2,1) 自由 → $2^2=4$ 種。
- **對稱**（$x\,R\,y$ 就一定 $y\,R\,x$）：(1,2) 勾了，(2,1) 也一定要勾，兩格綁在一起變成一個選擇 → 自由的是 (1,1)、(2,2)、{(1,2),(2,1)} → $2^3=8$ 種。
- **反對稱**（$x\,R\,y$ 而且 $y\,R\,x$，就一定 $x=y$）：換句話說，兩個**不同**的元素不能兩個方向都勾，(1,2) 和 (2,1) 不能同時勾 → 這一對只有 3 種選法（都不勾、只勾 (1,2)、只勾 (2,1)）；對角線不受限制。所以一共 $2^2\times3=12$ 種。
- **遞移**（$x\,R\,y$、$y\,R\,z$ 就一定 $x\,R\,z$）：牽涉三個元素，格子之間的限制會連鎖，沒有「每格獨立」的簡單公式，所以考題幾乎不會問遞移關係有幾個。

**注意**：「反對稱」不是「不對稱」的意思。對角線可以隨便勾，例如「≤」是反對稱的（$1\le1$ 沒問題）；只勾對角線的 $\{(1,1),(2,2)\}$ 甚至同時是對稱又反對稱。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="|A| = 3 的關係是一張 3 × 3 的表。反身：對角線 3 格一定要勾，其他 6 格自由，共 2 的 6 次方種。對稱：(1,2) 和 (2,1) 綁在一起，(1,3) 和 (3,1)、(2,3) 和 (3,2) 也是，加上對角線 3 格，共 6 個自由單位，2 的 6 次方種。反對稱：對角線 3 格自由，每一對有 3 種選法，共 2 的 3 次方乘 3 的 3 次方種。">
<text x="73" y="20" text-anchor="middle" dominant-baseline="central" class="sm">反身</text>
<text x="47" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="26" y="63" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<text x="73" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="26" y="89" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<text x="99" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="26" y="115" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<rect class="fa" x="34" y="50" width="26" height="26"/>
<text x="47" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="60" y="50" width="26" height="26"/>
<text x="73" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="box" x="86" y="50" width="26" height="26"/>
<text x="99" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="box" x="34" y="76" width="26" height="26"/>
<text x="47" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fa" x="60" y="76" width="26" height="26"/>
<text x="73" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="86" y="76" width="26" height="26"/>
<text x="99" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="box" x="34" y="102" width="26" height="26"/>
<text x="47" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="box" x="60" y="102" width="26" height="26"/>
<text x="73" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fa" x="86" y="102" width="26" height="26"/>
<text x="99" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="73" y="148" text-anchor="middle" dominant-baseline="central" class="sm">2<tspan font-size="10" dy="-6">6</tspan></text>
<text x="192" y="20" text-anchor="middle" dominant-baseline="central" class="sm">對稱</text>
<text x="166" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="145" y="63" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<text x="192" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="145" y="89" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<text x="218" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="145" y="115" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="153" y="50" width="26" height="26"/>
<text x="166" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fb" x="179" y="50" width="26" height="26"/>
<text x="192" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="fc" x="205" y="50" width="26" height="26"/>
<text x="218" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="fb" x="153" y="76" width="26" height="26"/>
<text x="166" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="box" x="179" y="76" width="26" height="26"/>
<text x="192" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fk" x="205" y="76" width="26" height="26"/>
<text x="218" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="fc" x="153" y="102" width="26" height="26"/>
<text x="166" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="fk" x="179" y="102" width="26" height="26"/>
<text x="192" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">=</text>
<rect class="box" x="205" y="102" width="26" height="26"/>
<text x="218" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<text x="192" y="148" text-anchor="middle" dominant-baseline="central" class="sm">2<tspan font-size="10" dy="-6">3</tspan><tspan dy="6">·2</tspan><tspan font-size="10" dy="-6">3</tspan></text>
<text x="311" y="20" text-anchor="middle" dominant-baseline="central" class="sm">反對稱</text>
<text x="285" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="264" y="63" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<text x="311" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="264" y="89" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<text x="337" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="264" y="115" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="272" y="50" width="26" height="26"/>
<text x="285" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fb" x="298" y="50" width="26" height="26"/>
<text x="311" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">≤1</text>
<rect class="fc" x="324" y="50" width="26" height="26"/>
<text x="337" y="63" text-anchor="middle" dominant-baseline="central" class="sm mono">≤1</text>
<rect class="fb" x="272" y="76" width="26" height="26"/>
<text x="285" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono"></text>
<rect class="box" x="298" y="76" width="26" height="26"/>
<text x="311" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<rect class="fk" x="324" y="76" width="26" height="26"/>
<text x="337" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono">≤1</text>
<rect class="fc" x="272" y="102" width="26" height="26"/>
<text x="285" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono"></text>
<rect class="fk" x="298" y="102" width="26" height="26"/>
<text x="311" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono"></text>
<rect class="box" x="324" y="102" width="26" height="26"/>
<text x="337" y="115" text-anchor="middle" dominant-baseline="central" class="sm mono">?</text>
<text x="311" y="148" text-anchor="middle" dominant-baseline="central" class="sm">2<tspan font-size="10" dy="-6">3</tspan><tspan dy="6">·3</tspan><tspan font-size="10" dy="-6">3</tspan></text>
<text x="180" y="184" text-anchor="middle" dominant-baseline="central" class="sm">同顏色的兩格綁在一起：對稱要一起勾；反對稱最多勾一格</text>
</svg>
<figcaption>|A|＝3：對角線的每一格、每一對（同顏色的兩格）各是一個獨立的選擇單位</figcaption>
</figure>

所以所有關係計數題的做法都一樣：**數「可以自由決定的單位」有幾個、每個單位有幾種選法**，再相乘。

**一般的 $n$**：$n\times n$ 的表有 $n$ 格對角線；對角線以外的 $n^2-n$ 格兩兩成對（$(i,j)$ 和 $(j,i)$），共 $\frac{n^2-n}{2}=\binom n2$ 對。[7.1](#u7-1) 的公式全部從這兩個數字來，例如對稱：$n$ 格對角線 ＋ $\binom n2$ 對，共 $n+\frac{n(n-1)}2=\frac{n(n+1)}2$ 個自由單位，所以是 $2^{n(n+1)/2}$ 種。

#### 函數與逆像

$f^{-1}(S)$ 讀作「**哪些元素被送進 $S$**」，不是反函數。題目說 $f^{-1}(\{4,6\})=\{1,3,7\}$，意思是：1、3、7 被送到 4 或 6，而且**其他元素都不能**送到 4 或 6。

#### 函數的三種性質：一對一、映成、一一對應

$f:A\to B$，$|A|=m$、$|B|=n$：

| 性質 | 意思 | 個數 | 什麼時候可能有 |
|---|---|---|---|
| 任意函數 | $A$ 的每個元素都送到 $B$ 的某個元素 | $n^m$ | 都可以 |
| 一對一（injective） | 不同的元素送到不同的地方 | $n(n-1)\cdots(n-m+1)$ | $m\le n$ |
| 映成（onto） | $B$ 的每個元素都有人送到 | 排容（[1.2](#u1-2)） | $m\ge n$ |
| 一一對應（bijective） | 一對一而且映成 | $n!$ | $m=n$ |

**數一對一的方法**：$A$ 的第一個元素有 $n$ 個地方可以去，第二個不能跟第一個一樣，剩 $n-1$ 個……就是從 $n$ 個裡排 $m$ 個。

**最後一欄的理由**：$m\gt n$ 時不可能一對一，這就是鴿籠原理（$m$ 隻鴿子放進 $n$ 個籠子，一定有兩隻同籠，也就是有兩個元素送到同一個地方）；$m\lt n$ 時不可能映成（$A$ 只有 $m$ 個元素，最多打到 $m$ 個地方，蓋不滿 $B$）。兩個都要成立，就只能 $m=n$。

#### 邏輯：→ 只有「前真後假」才是假

$p\to q$（若 $p$ 則 $q$）只有在 $p$ 真、$q$ 假時是假的；$p$ 是假的時候，整句一律算真（前提不成立，就沒有違反承諾）。

把它想成一個承諾：「**如果下雨，我就帶傘**」。

| 下雨 $p$ | 帶傘 $q$ | 有沒有違反承諾 | $p\to q$ |
|---|---|---|---|
| T | T | 沒有 | T |
| T | F | **違反了** | **F** |
| F | T | 沒下雨，不算違反 | T |
| F | F | 沒下雨，不算違反 | T |

| 名稱 | 寫法 | 跟 $p\to q$ 等價嗎 |
|---|---|---|
| 原命題 | $p\to q$ | |
| 對偶（contrapositive） | $\neg q\to\neg p$ | **等價**，證明時常改證這個 |
| 逆命題（converse） | $q\to p$ | 不一定 |
| 否命題（inverse） | $\neg p\to\neg q$ | 不一定（它是逆命題的對偶） |

另外三個常用的等價：$p\to q\equiv\neg p\vee q$；De Morgan：$\neg(p\wedge q)\equiv\neg p\vee\neg q$；量詞的否定：$\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$（「不是每個都」等於「有一個不」）。

- **為什麼 $p\to q\equiv\neg p\vee q$**：$p\to q$ 只在「$p$ 真、$q$ 假」那一列是 F；$\neg p\vee q$ 也只在「$\neg p$ 假、$q$ 假」，也就是同一列是 F。兩個式子在每一列都一樣，所以等價。
- **為什麼對偶等價**：$\neg q\to\neg p\equiv\neg(\neg q)\vee\neg p=q\vee\neg p$，跟 $\neg p\vee q$ 一樣。
- **為什麼逆命題不等價**：$q\to p\equiv\neg q\vee p$。沒下雨但帶了傘（$p$ 假、$q$ 真）時，原命題成立，逆命題「如果帶傘，就是下雨」卻不成立。
- **De Morgan 的白話**：「不是（又高又帥）」＝「不高，或不帥」；「不是（高或帥）」＝「不高，而且不帥」。

#### 二元運算：交換律、結合律

把運算想成一張「輸入兩個數、輸出一個數」的表。

- **交換律**：$f(x,y)=f(y,x)$，表格沿對角線對稱。
- **結合律**：$f(f(x,y),z)=f(x,f(y,z))$。

判斷「不成立」只要**舉一個反例**；判斷「成立」要**代數展開**證明。先試小的數（0、1、2）找反例最快。

#### 良序原理和「最小反例」

良序原理：任何非空的正整數集合都有最小元素。證明題常用：假設有反例，取**最小的反例** $m$，再證明比 $m$ 小的某個數也是反例，矛盾。

!!! key "關係、函數、邏輯題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 某種關係有幾個 | 數獨立的選擇單位：對角線每格、每一對 $(i,j),(j,i)$；每個單位幾種選法，相乘（[7.1](#u7-1)） |
    | 恰好含 $k$ 個有序對 | 對角線的一格算 1 個、一對算 2 個，把 $k$ 拆開再組合（[113 Q7](#ex-113-q7)） |
    | 逆像 $f^{-1}(S)$ | 「誰被送進 $S$」，其他元素都不能送進 $S$ |
    | 運算有沒有交換、結合律 | 不成立：舉一個反例；成立：展開證明 |
    | 真值表、等價 | 先算中間欄；$p\to q$ 只有前真後假是假；對偶等價、逆命題不等價 |

    名詞對照：reflexive（反身）、symmetric（對稱）、antisymmetric（反對稱）、transitive（遞移）、injective／surjective／bijective（一對一／映成／一一對應）、contrapositive（對偶）。

!!! read "還不懂？看別人怎麼講"
    - **影片**：[清大趙啟超・離散數學](https://www.junyiacademy.org/topics/c-nthu-ocw-cid-288) 第 6R–8R 講 Relations。
    - **中文筆記**：師大離散〈[遞迴與數學歸納法](https://hackmd.io/@NTNUCSIE112/DM109-2_3)〉，弱歸納、強歸納的寫法，可以配 [114 Q2](#ex-114-q2)「用良序原理證明歸納法」一起看。

#### 換你試試

**T-1.** $A=\{1,2,3\}$ 上的對稱關係有幾個？反身關係呢？

??? quiz "看答案"
    對稱：對角 3 格＋3 對，共 6 個自由單位，$2^6=64$。反身：$9-3=6$ 格自由，$2^6=64$。

**T-2.** 減法 $f(x,y)=x-y$ 在整數上有沒有交換律、結合律？

??? quiz "看答案"
    $1-2\ne2-1$，不交換。$(1-2)-3=-4$、$1-(2-3)=2$，不結合。

### 7.1 關係的計數公式 {#u7-1}

$|A|=n$，關係是 $n\times n$ 矩陣的子集。

| 性質 | 個數 | 理由 |
|---|---|---|
| 任意關係 | $2^{n^2}$ | 每格自由 |
| 反身 | $2^{n^2-n}$ | 對角線固定為 1 |
| 對稱 | $2^{n(n+1)/2}$ | 對角線 $n$ 格＋上三角 $\binom n2$ 格自由，$n+\binom n2=\frac{n(n+1)}2$ |
| 反身且對稱 | $2^{\binom n2}$ | 只剩上三角 |
| 反對稱 | $2^n\cdot3^{\binom n2}$ | 每對 $(i,j)$ 只能選「都不要／只要 ij／只要 ji」 |

<div id="ex-113-q7"></div>

!!! example "113 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. Let $A=\{3,5,9,11,13,17\}$. How many symmetric relations on $A$ contain exactly

    (a) [5%] three ordered pairs?

    (b) [5%] six ordered pairs?

    </div>

    **這題在問什麼**　$A$ 有 6 個元素（數字是多少不重要，只用到「6 個」）。$A$ 上的關係（relation）是一些有序對 ${(x,y)}$ 的集合，也就是 ${A\times A}$ 的子集合。對稱（symmetric）是「有 ${(x,y)}$ 就一定有 ${(y,x)}$」。問：剛好含 (a) 3 個、(b) 6 個有序對的對稱關係，各有幾個。例：$\{(3,3),{(5,9)},{(9,5)}\}$ 是一個含 3 個有序對的對稱關係。

    **怎麼解**

    1. 把 ${6\times6}$ 的表分成兩種格子：對角線的 ${(i,i)}$ 自己一組（1 個有序對）；非對角的 ${(i,j)}$ 和 ${(j,i)}$ 要選就一起選（2 個有序對）。
    2. 對角線選 $d$ 格、非對角選 $p$ 對，有序對一共 $d+2p$ 個。
    3. 把要的個數拆成 $d+2p$ 的每一種方式，每種的選法相乘，再全部加起來。

    **詳解**　對角線上的 ${(i,i)}$ 每個算 1 個有序對；非對角的 $\{i,j\}$ 要選就是 ${(i,j)},{(j,i)}$ 兩個一起，算 2 個。對角線 6 格、非對角 $\binom62=15$ 對。

    **拆法**：對角線選 $d$ 格、非對角選 $p$ 對，有序對一共 $d+2p$ 個，選法有 $\binom6d\binom{15}p$ 種。把要的個數拆成 $d+2p$ 的每一種方式，加起來。

    (a) ${d+2p}=3$：${(d,p)}={(3,0)}$ 或 ${(1,1)}$。${\binom63+\binom61\binom{15}1}={20+90}=110$。

    (b) ${d+2p}=6$：${(d,p)}={(6,0)}$、${(4,1)}$、${(2,2)}$、${(0,3)}$，也就是 6 個對角（$\binom66$）、4 對角＋1 對（$\binom64\binom{15}1$）、2 對角＋2 對（$\binom62\binom{15}2$）、3 對（$\binom{15}3$）。
    其中 $\binom64=\binom62=15$、$\binom{15}2=\frac{15\times14}2=105$、$\binom{15}3=\frac{15\times14\times13}{6}=455$，所以是 ${1+15\times15+15\times105+455}={1+225+1575+455}=2256$。

    **答案**：(a) 110 (b) 2256。

<div class="vq" data-qid="v-113-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q7.** 同樣是數「剛好幾個有序對」的對稱關係，換成 5 個元素。

<div class="en-q" markdown="1">

Let ${A=\{1,2,3,4,5\}}$. How many symmetric relations on $A$ contain exactly

(a) four ordered pairs?

(b) five ordered pairs?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　對稱關係由兩部分決定：對角線上的 ${(x,x)}$（5 個，每個要或不要），和不在對角線上的「一對」${\{(x,y),(y,x)\}}$（${\binom52=10}$ 對，要就兩個一起要，一次貢獻 2 個有序對）。挑 $d$ 個對角線、$e$ 對非對角線，有序對的個數是 ${d+2e}$。

    **詳解**　(a) ${d+2e=4}$：

    - ${d=0}$、${e=2}$：${\binom{10}2=45}$。
    - ${d=2}$、${e=1}$：${\binom52\binom{10}1=10\times10=100}$。
    - ${d=4}$、${e=0}$：${\binom54=5}$。

    合計 ${45+100+5=150}$。

    (b) ${d+2e=5}$：

    - ${d=1}$、${e=2}$：${5\times45=225}$。
    - ${d=3}$、${e=1}$：${\binom53\times10=100}$。
    - ${d=5}$、${e=0}$：1。

    合計 ${225+100+1=326}$。

    **答案**：(a) 150；(b) 326。

</div>

<div id="ex-111-q3"></div>

!!! example "111 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. [10%] Let $n\in Z^+$ with $n\gt1$, and let $A$ be the set of positive integer divisors of $n$. Define the relation $R$ on $A$ by $xRy$ if $x$ (exactly) divides $y$. Determine how many ordered pairs are in the relation $R$ when $n$ is 6680.

    </div>

    **這題在問什麼**　$A$ 是 $n$ 的所有正因數（positive integer divisors）。$xRy$ 的意思是 $x$ 整除 $y$（$y$ 是 $x$ 的倍數）。問：$n=6680$ 時，$R$ 裡有幾個有序對 ${(x,y)}$，也就是「$x,y$ 都是 6680 的因數，而且 $x\mid y$」的配對有幾組。例：$n=6$ 時 $A=\{1,2,3,6\}$，${(1,6)}$、${(2,6)}$、${(3,3)}$ 都在 $R$ 裡，${(2,3)}$ 不在。

    **怎麼解**

    1. 質因數分解：$6680={2^3\times5\times167}$。
    2. 因數寫成 $2^a5^b167^c$；$x\mid y$ 就是每個質數的次方，$x$ 的都不超過 $y$ 的。
    3. 每個質數分開數有幾種，再相乘。

    **詳解**　$6680={2^3\times5\times167}$。$x=2^{a}5^{b}167^{c}$、$y=2^{a'}5^{b'}167^{c'}$，$x\mid y$ 等於每個質數的次方 $a\le a'$。

    對指數 $e$ 的質數，${(a,a')}$ 滿足 $0\le a\le a'\le e$ 有 $\binom{e+2}{2}$ 種。

    **為什麼是 $\binom{e+2}{2}$**：${(a,a')}$ 就是從 $\{0,1,\dots,e\}$（$e+1$ 個值）可重複選 2 個、小的放前面，重複組合 $\binom{ {(e+1)}+2-1}{2}=\binom{e+2}{2}$。例：$e=1$：(0,0)、(0,1)、(1,1) 共 3 種 ＝ $\binom32$。三個質數互不影響，相乘。

    **答案**：$\binom52\binom32\binom32={10\times3\times3}=90$。

<div class="vq" data-qid="v-111-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q3.** 同樣是數「因數裡 $x$ 整除 $y$」的有序對，換成 ${n=3600}$。

<div class="en-q" markdown="1">

Let $A$ be the set of positive integer divisors of $n$. Define the relation $R$ on $A$ by $xRy$ if $x$ (exactly) divides $y$. Determine how many ordered pairs are in the relation $R$ when $n$ is 3600.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　質因數分解 ${3600=2^4\cdot3^2\cdot5^2}$。$x$ 整除 $y$，就是每個質數的指數都是「$x$ 的不超過 $y$ 的」。每個質數各自數「指數 ${a\le b}$」的方法數，再相乘。

    **詳解**　${x=2^{a_1}3^{a_2}5^{a_3}}$、${y=2^{b_1}3^{b_2}5^{b_3}}$，${x\mid y}$ 等於 ${a_1\le b_1}$、${a_2\le b_2}$、${a_3\le b_3}$。指數在 0 到 $e$ 之間、${a\le b}$ 的數對，等於從 ${e+1}$ 個數可重複地挑 2 個，有 ${\binom{e+2}2}$ 種：

    - 2 的指數（0 到 4）：${\binom62=15}$。
    - 3 的指數（0 到 2）：${\binom42=6}$。
    - 5 的指數（0 到 2）：${\binom42=6}$。

    $$15\times6\times6=540$$

    **答案**：540。

</div>

### 7.2 函數與二元運算 {#u7-2}

<div id="ex-115-a8"></div>

!!! example "115 A8（7 分）"
    <div class="en-q" markdown="1">

    (A8) Let $A=\{1,2,3,4,5,6,7,8,9\}$. How many functions $f:A\to A$ satisfy $f^{-1}{(\{1,3\})}=\emptyset$, $f^{-1}{(\{4,6\})}=\{1,3,7\}$, and $f^{-1}{(\{7,9\})}=\{8,9\}$ simultaneously?

    </div>

    **這題在問什麼**　$f^{-1}(B)$ 是逆像（preimage）：$A$ 裡被 $f$ 送進 $B$ 的元素全部收集起來，$f^{-1}(B)={\{a\in A: f(a)\in B\}}$。三個條件要同時成立（simultaneously）：

    - $f^{-1}{(\{1,3\})}=\emptyset$：沒有元素被送到 1 或 3。
    - $f^{-1}{(\{4,6\})}=\{1,3,7\}$：被送到 4 或 6 的，**剛好**是 1、3、7，不多也不少。
    - $f^{-1}{(\{7,9\})}=\{8,9\}$：被送到 7 或 9 的，剛好是 8、9。

    問這樣的函數有幾個。簡答題，答案卷只寫數字。

    **怎麼解**

    1. 「剛好」是兩個方向：1、3、7 一定送到 4 或 6；其他元素一定**不能**送到 4、6。7、9 也一樣。
    2. 每個元素各自有幾種送法，彼此不影響，相乘。

    **詳解**　逆像的意思是「誰會被送到這裡」。

    - 1、3、7 只能送到 4 或 6：$2^3$
    - 8、9 只能送到 7 或 9：$2^2$
    - 剩下 2、4、5、6：1、3 沒有人能送去（逆像是空的）；能送到 4、6 的只有 1、3、7；能送到 7、9 的只有 8、9。所以它們不能送到 $\{1,3,4,6,7,9\}$，只能送到 $\{2,5,8\}$：$3^4$

    **答案**：${8\times4\times81}=2592$。

<div class="vq" data-qid="v-115-a8" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A8.** 同樣是用逆像（preimage）限制函數，換了三個條件。

<div class="en-q" markdown="1">

Let ${A=\{1,2,3,4,5,6,7,8,9\}}$. How many functions ${f:A\to A}$ satisfy ${f^{-1}(\{4,6\})=\{1,2,3\}}$, ${f^{-1}(\{5,7,9\})=\{4\}}$, and ${f^{-1}(\{2\})=\emptyset}$ simultaneously?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　逆像的條件同時說了兩件事：裡面的元素一定要送進那個集合，外面的元素一定不能送進去。把每個元素可以送到哪些值列出來，再相乘。

    **詳解**

    - 1、2、3：一定送到 $\{4,6\}$，各 2 種，${2^3=8}$。
    - 4：一定送到 $\{5,7,9\}$，3 種。
    - 5、6、7、8、9：不能送到 $\{4,6\}$、$\{5,7,9\}$、$\{2\}$，只剩 $\{1,3,8\}$，各 3 種，${3^5=243}$。

    1、2、3 送到 $\{4,6\}$，自動不會碰到 $\{5,7,9\}$ 和 2；4 也一樣，所以條件不會互相衝突。

    **答案**：${8\times3\times243=5832}$。

</div>

<div id="ex-103-q2"></div>

!!! example "103 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. [15%] Let $X=\{x_1,x_2,\dots,x_m\}$ and $Y=\{y_1,y_2,\dots,y_n\}$ with $|X|=m$ and $|Y|=n$.

    (a) [3%] How many functions $f:X\to Y$ satisfy $f(x_1)=f(x_m)=y_n$?

    (b) [3%] Let $m\le n$. How many functions $f:X\to Y$ are one-to-one?

    (c) [3%] Let $m=n$. How many bijective functions $f:X\to Y$ satisfy $f(x_1)\ne y_1$?

    (d) [3%] How many relations are there from $X$ to $Y$?

    (e) [3%] How many relations $R$ from $X$ to $Y$ satisfy $x_1\,R\,y_1$ and $x_2\,R\,y_2$?

    </div>

    **這題在問什麼**　$X$ 有 $m$ 個元素、$Y$ 有 $n$ 個元素，五小題都是數個數：

    - (a) 函數 $f:X\to Y$，而且 $x_1$ 和 $x_m$ 都送到 $y_n$。
    - (b) $m\le n$ 時，一對一（one-to-one）的函數。
    - (c) $m=n$ 時，一一對應（bijective）、而且 $x_1$ 不送到 $y_1$ 的函數。
    - (d) 從 $X$ 到 $Y$ 的關係（relation），也就是 $X\times Y$ 的子集合。
    - (e) 關係 $R$ 裡一定要有 ${(x_1,y_1)}$ 和 ${(x_2,y_2)}$ 這兩對（$x_1\,R\,y_1$ 的意思就是 ${(x_1,y_1)}\in R$）。

    **怎麼解**

    1. 函數：$X$ 的每個元素各選一個 $Y$ 的元素，乘法原理（[7.0](#u7-0) 的表）。
    2. 關係：$X\times Y$ 有 $mn$ 對，每一對「放」或「不放」兩種選擇。
    3. 有條件的，先把固定的部分拿掉，剩下的照算。

    **詳解**

    - **(a)** $x_1$、$x_m$ 已經固定送到 $y_n$，其他 $m-2$ 個元素各有 $n$ 種：$n^{m-2}$（這裡 $m\ge2$；$m=1$ 時 $x_1$ 和 $x_m$ 是同一個元素，答案是 1）。
    - **(b)** $x_1$ 有 $n$ 種，$x_2$ 剩 $n-1$ 種……$x_m$ 剩 ${n-m+1}$ 種：$\frac{n!}{(n-m)!}$。
    - **(c)** 一一對應共 $n!$ 個，其中 $f(x_1)=y_1$ 的有 ${(n-1)}!$ 個（剩下 $n-1$ 個元素互相一一對應）。相減得 ${n!-(n-1)!}$。也可以直接數：$x_1$ 不能選 $y_1$，有 $n-1$ 種；其他 $n-1$ 個元素排剩下的 $n-1$ 個位置，${(n-1)}!$ 種，共 ${(n-1)\cdot(n-1)!}$，跟上面一樣。
    - **(d)** $X\times Y$ 有 $mn$ 對，每對可放可不放：$2^{mn}$。
    - **(e)** ${(x_1,y_1)}$、${(x_2,y_2)}$ 一定要放，剩下 $mn-2$ 對自由：$2^{mn-2}$。

    **答案**：(a) $n^{m-2}$；(b) $\dfrac{n!}{(n-m)!}$；(c) ${n!-(n-1)!}$；(d) $2^{mn}$；(e) $2^{mn-2}$。

<div class="vq" data-qid="v-103-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q2.** 同樣是數函數和關係，五小題的條件都換了。

<div class="en-q" markdown="1">

Let ${X=\{x_1,x_2,\dots,x_m\}}$ and ${Y=\{y_1,y_2,\dots,y_n\}}$ with ${|X|=m\ge2}$ and ${|Y|=n\ge2}$.

(a) How many functions ${f:X\to Y}$ satisfy ${f(x_1)\ne f(x_2)}$?

(b) Let ${m\le n}$. How many one-to-one functions ${f:X\to Y}$ satisfy ${f(x_1)=y_1}$?

(c) Let ${m=n}$. How many bijective functions ${f:X\to Y}$ satisfy ${f(x_1)\ne y_1}$ and ${f(x_2)\ne y_2}$?

(d) How many relations from $X$ to $Y$ contain no ordered pair whose first component is $x_1$?

(e) How many relations $R$ from $X$ to $Y$ contain exactly one of ${(x_1,y_1)}$ and ${(x_2,y_2)}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 先挑 ${f(x_1)}$，再挑和它不一樣的 ${f(x_2)}$，其他隨便。(b) $x_1$ 固定送到 $y_1$，剩下 ${m-1}$ 個一對一送到剩下的 ${n-1}$ 個。(c) 排容：全部 − ${f(x_1)=y_1}$ 的 − ${f(x_2)=y_2}$ 的 ＋ 兩個都成立的。(d) 關係是 ${X\times Y}$ 的子集合；以 $x_1$ 開頭的 $n$ 個有序對都不能要，其他 ${(m-1)n}$ 個隨便。(e) 兩個指定的有序對恰好要一個（2 種），其他 ${mn-2}$ 個隨便。

    **詳解**

    - (a) ${n(n-1)n^{m-2}=(n-1)n^{m-1}}$。
    - (b) 剩下 ${m-1}$ 個元素依序有 ${n-1}$、${n-2}$、……種選擇：

        $$(n-1)(n-2)\cdots(n-m+1)=\frac{(n-1)!}{(n-m)!}$$

    - (c) 排容：

        $$n!-(n-1)!-(n-1)!+(n-2)!=n!-2(n-1)!+(n-2)!$$

    - (d) ${2^{(m-1)n}}$。
    - (e) ${2\cdot2^{mn-2}=2^{mn-1}}$。

    **答案**：(a) ${(n-1)n^{m-1}}$；(b) ${\frac{(n-1)!}{(n-m)!}}$；(c) ${n!-2(n-1)!+(n-2)!}$；(d) ${2^{(m-1)n}}$；(e) ${2^{mn-1}}$。

</div>

<div id="ex-113-q6"></div>

!!! example "113 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. Each of the following functions $f:{\mathbb Z\times\mathbb Z}\to\mathbb Z$ is a closed binary operation on $\mathbb Z$. Determine in each case whether $f$ is commutative and/or associative?

    (a) [5%] $f{(x,y)}={7x+17y-119xy}$

    (b) [5%] $f{(x,y)}={x^{3x+7}+y}$

    </div>

    **這題在問什麼**　$f$ 吃兩個整數、吐一個整數，是整數上的二元運算（binary operation）。(a)、(b) 各判斷兩件事：

    - 交換律（commutative）：對所有 $x,y$ 都有 $f{(x,y)}=f{(y,x)}$ 嗎？
    - 結合律（associative）：對所有 $x,y,z$ 都有 $f(f{(x,y)},z)=f(x,f{(y,z)})$ 嗎？

    and/or 是「兩個都要回答」：可能兩個都有、只有一個，或都沒有。

    **怎麼解**

    1. 先猜：式子對 $x,y$ 不對稱（係數不同，或指數只跟 $x$ 有關），交換律多半不成立。
    2. 「不成立」只要舉一組數字當反例；「成立」要對所有數證明。
    3. 代 0、1 這種小數字最好算。

    **詳解**　(a) $f{(x,y)}={7x+17y-119xy}$：$f{(1,0)}=7$、$f{(0,1)}=17$，**不交換**。$f(f{(1,0)},0)=f{(7,0)}=49$，但 $f(1,f{(0,0)})=f{(1,0)}=7$，**不結合**。

    (b) $f{(x,y)}={x^{3x+7}+y}$：$f{(1,2)}=3$、$f{(2,1)}={2^{13}+1}$，**不交換**。$f(f{(0,0)},1)=f{(0,1)}=1$，$f(0,f{(0,1)})=f{(0,1)}=1$ 相等，要再試：$f(f{(1,0)},0)=f{(1,0)}=1$；$f(1,f{(0,0)})=f{(1,0)}=1$；$f(f{(1,1)},0)=f{(2,0)}=2^{13}$，$f(1,f{(1,0)})=f{(1,1)}=2$，**不結合**。

    **技巧**：判斷「不成立」只要舉一個反例；判斷「成立」要展開證明。

    **題目的小瑕疵**：(b) 在 $x\le-3$ 時指數 $3x+7$ 是負的，例如 $f{(-3,0)}={(-3)^{-2}}=\frac19$，不是整數，所以 (b) 其實不是 $\mathbb Z$ 上封閉的運算。考試照題目說的當它封閉，判斷交換、結合就好；也可以在答案最後補一句指出來。

    **答案**：(a)、(b) 都**不交換、也不結合**。

<div class="vq" data-qid="v-113-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q6.** 同樣判斷二元運算是否交換、結合，這次一個都成立、一個都不成立。

<div class="en-q" markdown="1">

Each of the following functions ${f:\mathbb Z\times\mathbb Z\to\mathbb Z}$ is a closed binary operation on $\mathbb Z$. Determine in each case whether $f$ is commutative and/or associative.

(a) ${f(x,y)=x+y+2xy}$

(b) ${f(x,y)=x^2y}$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　交換：比較 ${f(x,y)}$ 和 ${f(y,x)}$。結合：把 ${f(f(x,y),z)}$ 和 ${f(x,f(y,z))}$ 都展開比較；不成立就舉一組數字。

    **詳解**　(a) ${f(y,x)=y+x+2yx=f(x,y)}$，交換。結合：

    $$f(f(x,y),z)=(x+y+2xy)+z+2(x+y+2xy)z=x+y+z+2xy+2xz+2yz+4xyz$$

    這個式子對 $x,y,z$ 是對稱的，${f(x,f(y,z))}$ 展開也是同一個式子，所以結合。

    (b) ${f(1,2)=2}$、${f(2,1)=4}$，不交換。${f(f(2,1),1)=f(4,1)=16}$，${f(2,f(1,1))=f(2,1)=4}$，不結合。

    **答案**：(a) 交換、也結合；(b) 不交換、也不結合。

</div>

### 7.3 邏輯與證明 {#u7-3}

<div id="ex-115-b2"></div>

!!! example "115 B2（10 分）"
    <div class="en-q" markdown="1">

    (B2) Let $p,q,r$ be primitive statements. Construct the truth table for the statement $p\leftrightarrow[(q\wedge r)\to\neg(p\vee r)]$ (Explanation is not required for this question.)

    </div>

    **這題在問什麼**　$p,q,r$ 是基本命題（primitive statements），每個可以是真（T）或假（F）。要畫出 $p\leftrightarrow[(q\wedge r)\to\neg(p\vee r)]$ 的真值表（truth table）：$p,q,r$ 的 8 種真假組合，每一種都算出整個式子是真還是假。這題不用解釋（explanation is not required），表對就好。

    符號：$\wedge$ 且（and）、$\vee$ 或（or）、$\neg$ 非（not）、$\to$ 若……則（只有「前真後假」才是假，見 [7.0](#u7-0)）、$\leftrightarrow$ 若且唯若（兩邊真假相同才是真）。

    **怎麼解**

    1. 8 列照 TTT、TTF、……、FFF 的順序排。
    2. 由內往外，一欄算一個小式子：$q\wedge r$、$\neg{(p\vee r)}$、中括號 $[\cdots]$，最後才做 $\leftrightarrow$。
    3. 中括號只有在「$q\wedge r$ 真、$\neg{(p\vee r)}$ 假」時是假，其他都是真。

    **詳解**　先算中間欄，最後再做 $\leftrightarrow$：

    | $p$ | $q$ | $r$ | $q\wedge r$ | $\neg(p\vee r)$ | $[\cdots]$ | 結果 |
    |---|---|---|---|---|---|---|
    | T | T | T | T | F | F | F |
    | T | T | F | F | F | T | T |
    | T | F | T | F | F | T | T |
    | T | F | F | F | F | T | T |
    | F | T | T | T | F | F | T |
    | F | T | F | F | T | T | F |
    | F | F | T | F | F | T | F |
    | F | F | F | F | T | T | F |

    **看結果欄**：$p$ 是 T 的 4 列，結果跟中括號一樣；$p$ 是 F 的 4 列，結果跟中括號相反（$\leftrightarrow$ 是「兩邊一樣才真」）。

<div class="vq" data-qid="v-115-b2" markdown="1">

<div class="exq" markdown="1">

**變化題 115 B2.** 同樣是三個命題的真值表，換一個式子。

<div class="en-q" markdown="1">

Let $p,q,r$ be primitive statements. Construct the truth table for the statement ${[p\to(q\vee\neg r)]\leftrightarrow(\neg p\wedge r)}$ (Explanation is not required for this question.)

</div>

</div>

??? quiz "看答案"
    **怎麼解**　一欄一欄算：先算 ${q\vee\neg r}$，再算 ${p\to(q\vee\neg r)}$（只有 $p$ 是 T、後面是 F 時才是 F），再算 ${\neg p\wedge r}$，最後比較兩邊（一樣是 T，不一樣是 F）。8 列照 TTT 到 FFF 的順序排。

    **詳解**

    | p | q | r | q∨¬r | p→(q∨¬r) | ¬p∧r | 整個式子 |
    |---|---|---|---|---|---|---|
    | T | T | T | T | T | F | F |
    | T | T | F | T | T | F | F |
    | T | F | T | F | F | F | T |
    | T | F | F | T | T | F | F |
    | F | T | T | T | T | T | T |
    | F | T | F | T | T | F | F |
    | F | F | T | F | T | T | T |
    | F | F | F | T | T | F | F |

    只有 TFT、FTT、FFT 三列是 T。

    **答案**：最後一欄由上到下是 F、F、T、F、T、F、T、F。

</div>

#### 恆真式：每一列都是 T

一個命題公式如果**不管變數取什麼真假值，結果都是 T**，就叫恆真式（tautology）。考題有時叫它 theorem（定理），意思一樣：永遠成立的命題。每一列都是 F 的叫矛盾式（contradiction）。

**判斷的兩種方法**

1. **真值表**：有 $k$ 個變數就列 $2^k$ 列，看結果欄是不是全部 T。
2. **找反例或反證**：要說明**不是**恆真式，只要找一組真假值讓結果是 F。要說明**是**恆真式，可以先假設結果是 F，推出矛盾。$p\to q$ 是 F 只有一種情況（$p$ 真、$q$ 假），從這裡往下推很快。

**例子**：$p\vee\neg p$ 是恆真式：$p$ 是 T 時左邊是 T，$p$ 是 F 時右邊是 T。$p\wedge\neg p$ 是矛盾式。$p\to q$ 兩者都不是，有 T 也有 F。

**例子（用反證）**：證明 ${[(p\to q)\wedge p]}\to q$ 是恆真式。假設它是 F，則 $\to$ 的前面是 T、後面的 $q$ 是 F。前面是 T，表示 $p$ 是 T、$p\to q$ 也是 T；但 $p$ 真、$q$ 假時 $p\to q$ 是 F，矛盾。所以它永遠是 T。這條規則叫 modus ponens：知道「$p$ 則 $q$」和「$p$」，就能推出 $q$。

<div id="ex-101-q9"></div>

!!! example "101 Q9（15%）"
    <div class="en-q" markdown="1">

    9\. (15%) A *theorem* of a propositional calculus is a proposition that is always true. Determine which of the followings are theorems. Justify your answers.

    (a) $(x\Rightarrow x)$

    (b) $\neg(x\Leftrightarrow x)$

    (c) $(((x\Rightarrow y)\wedge(\neg(x)\Rightarrow y))\Rightarrow y)$

    Note that the symbol $\Rightarrow$ denotes imply, $\Leftrightarrow$ denotes if and only if, $\wedge$ denotes and, $\vee$ denotes or, and $\neg$ denotes not.

    </div>

    **這題在問什麼**　題目先定義：命題演算（propositional calculus）的 theorem 是**永遠為真**的命題，也就是上面說的恆真式。要判斷 (a)(b)(c) 哪些是 theorem，而且要說明理由（justify）。符號：$\Rightarrow$ 是「若……則」、$\Leftrightarrow$ 是「若且唯若」、$\wedge$ 是且、$\vee$ 是或、$\neg$ 是非。

    **怎麼解**

    1. (a)(b) 只有一個變數 $x$，把 $x$ 是 T、F 兩種情況都算出來。
    2. (c) 有兩個變數，列 4 列的真值表。
    3. 不是 theorem 的，指出讓它變成 F 的那一列。

    **詳解**　**(a) 是 theorem**：$x\Rightarrow x$ 只有在「前真後假」時是 F，但前後是同一個 $x$，不可能一真一假，所以永遠是 T。

    **(b) 不是 theorem**：$x\Leftrightarrow x$ 兩邊一定相同，永遠是 T；加上 $\neg$ 就永遠是 F（矛盾式）。例如 $x$ 是 T 時，結果是 F。

    **(c) 是 theorem**：真值表如下，四列都是 T。

    | $x$ | $y$ | $x\Rightarrow y$ | $\neg x\Rightarrow y$ | 兩者且 | 整個式子 |
    |---|---|---|---|---|---|
    | T | T | T | T | T | T |
    | T | F | F | T | F | T |
    | F | T | T | T | T | T |
    | F | F | T | F | F | T |

    **白話**：「如果 $x$ 則 $y$」而且「如果不是 $x$ 也 $y$」，那不管 $x$ 是真是假，$y$ 都成立。這就是分情況證明（proof by cases）背後的邏輯。

    **答案**：(a)、(c) 是 theorem；(b) 不是（它永遠是 F）。

<div class="vq" data-qid="v-101-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q9.** 同樣判斷哪些命題是 theorem（永遠為真），三個式子換掉。

<div class="en-q" markdown="1">

A *theorem* of a propositional calculus is a proposition that is always true. Determine which of the followings are theorems. Justify your answers.

(a) ${((x\wedge(x\Rightarrow y))\Rightarrow y)}$

(b) ${((x\Rightarrow y)\Rightarrow(y\Rightarrow x))}$

(c) ${(((x\Rightarrow y)\wedge(y\Rightarrow z))\Rightarrow(x\Rightarrow z))}$

</div>

</div>

??? quiz "看答案"
    **怎麼解**　「⇒」只有「前面 T、後面 F」時才是 F。要證明是 theorem：假設整個式子是 F，推出矛盾；要說明不是：找一組讓它是 F 的值。

    **詳解**　(a) 要是 F，得要 ${x\wedge(x\Rightarrow y)}$ 是 T、$y$ 是 F。$x$ 是 T、${x\Rightarrow y}$ 也是 T，那 $y$ 一定是 T，矛盾。所以永遠是 T，是 theorem（這就是 modus ponens）。

    (b) ${x=F}$、${y=T}$：${x\Rightarrow y}$ 是 T，${y\Rightarrow x}$ 是 F，整個是「T ⇒ F」，是 F。不是 theorem。

    (c) 要是 F，得要 ${(x\Rightarrow y)\wedge(y\Rightarrow z)}$ 是 T、${x\Rightarrow z}$ 是 F，也就是 $x$ 是 T、$z$ 是 F。${x\Rightarrow y}$ 是 T，所以 $y$ 是 T；${y\Rightarrow z}$ 是 T，所以 $z$ 是 T，跟 $z$ 是 F 矛盾。永遠是 T，是 theorem（三段論）。

    **答案**：(a)、(c) 是 theorem；(b) 不是（${x=F}$、${y=T}$ 時是 F）。

</div>

<div id="ex-103-q1"></div>

<div id="ex-114-q2"></div>

!!! example "103 Q1（10%）、114 Q2（10%）"
    103 Q1(c) 和 114 Q2 問的是同一件事：用良序原理證明數學歸納法。103 年另外要先寫出兩個原理的內容 (a)(b)。下面依序是兩題的原文。

    **103 Q1**

    <div class="en-q" markdown="1">

    1\. [10%] (a) [2%] What is the Well-Ordering Principle? (b) [2%] What is the Principle of Mathematical Induction? (c) [6%] Please use the Well-Ordering Principle to prove that the Principle of Mathematical Induction is true?

    </div>

    **114 Q2**

    <div class="en-q" markdown="1">

    2\. [10%] Please prove the principle of mathematical induction by the well-ordering principle.

    </div>

    **這題在問什麼**　用良序原理（well-ordering principle）證明數學歸納法（principle of mathematical induction）是對的。103 Q1 的 (a)(b) 要先寫出這兩個原理，就是下面這兩條：

    - **良序原理**：正整數的任何非空子集合，一定有最小的元素。
    - **數學歸納法**：如果 $P(1)$ 成立，而且對每個 $k\ge1$，$P(k)$ 成立就推得到 $P{(k+1)}$ 成立，那所有正整數 $n$ 都有 $P(n)$ 成立。

    要先把歸納法寫成「若……則……」的敘述，再用良序原理證明它。

    **怎麼解**

    1. 寫出要證的敘述（假設和結論）。
    2. 反證：假設有正整數讓 $P(n)$ 不成立，把這些數收集成集合 $S$，$S$ 不是空的。
    3. 良序原理給 $S$ 一個最小元素 $m$（最小反例），再用 $P(1)$ 和歸納步驟推出矛盾。

    **詳解**　**要證**：若 $P(1)$ 成立，且 $P(k)\Rightarrow P{(k+1)}$，則所有正整數 $n$ 都滿足 $P(n)$。

    **證明**：假設不是，令 $S={\{n\in\mathbb Z^+ : P(n)\text{ 不成立}\}}\ne\emptyset$。由良序原理，$S$ 有最小元素 $m$。

    $P(1)$ 成立，所以 $m\ne1$，${m-1}\ge1$。$m$ 是最小的反例，所以 $P{(m-1)}$ 成立，再由歸納步驟 $P(m)$ 成立，矛盾。∎

    **為什麼要先說 $m\ne1$**：這樣 $m-1$ 才是正整數，才能說「$m-1$ 比 $m$ 小，不在 $S$ 裡，所以 $P{(m-1)}$ 成立」。

    **103 Q1 的答案**：(a) 良序原理：正整數的任何非空子集合都有最小元素。(b) 數學歸納法：若 $P(1)$ 成立，而且對每個 $k\ge1$，由 $P(k)$ 成立可以推出 $P{(k+1)}$ 成立，則所有正整數 $n$ 都滿足 $P(n)$。(c) 就是上面的證明。

<div class="vq" data-qid="v-114-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q2.** 同樣用良序原理證明，這次證明「每個 ${n\ge2}$ 都能寫成質數的乘積」。

<div class="en-q" markdown="1">

Please use the Well-Ordering Principle to prove that every integer ${n\ge2}$ can be written as a product of (one or more) primes.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　反證法：假設有整數不能寫成質數的乘積，把它們收集成一個非空的集合，良序原理給出最小的那個 $m$，再推出矛盾。

    **詳解**　設 $S$ 是「大於等於 2、不能寫成質數乘積」的整數所成的集合，假設 $S$ 不是空的。$S$ 是正整數的非空子集合，照良序原理有最小元素 $m$。

    - $m$ 不是質數（質數自己就是一個質數的乘積），所以 $m$ 是合數：${m=ab}$，${2\le a,b\lt m}$。
    - $a$、$b$ 都比 $m$ 小，而且 ${\ge2}$，所以不在 $S$ 裡（$m$ 是 $S$ 裡最小的），都能寫成質數的乘積。
    - 兩個乘積接起來，${m=ab}$ 也是質數的乘積，跟 ${m\in S}$ 矛盾。

    所以 $S$ 是空集合，每個 ${n\ge2}$ 都能寫成質數的乘積。

    **答案**：取不能分解的數裡最小的 $m$，$m$ 是合數 $ab$，$a$、$b$ 比較小所以能分解，矛盾。

</div>

#### 歸納法證明怎麼寫

歸納法證明要寫出四個部分，少一個都可能被扣分：

1. **要證的命題** $P(n)$：寫清楚對哪些 $n$ 成立。
2. **基底（basis step）**：說明最小的 $n$ 成立。
3. **歸納假設（inductive hypothesis）**：假設 $P(k)$ 成立。強歸納則假設 $P(1),\dots,P(k)$ 都成立。
4. **歸納步驟（inductive step）**：用假設推出 $P{(k+1)}$，最後寫「由數學歸納法，所有 $n$ 都成立」。

**例子**：證明 $1+2+\cdots+n=\frac{n(n+1)}2$。

- **基底**：$n=1$，左邊是 1，右邊是 $\frac{1\cdot2}2=1$。
- **假設**：$1+\cdots+k=\frac{k(k+1)}2$。
- **步驟**：左邊多加 ${k+1}$：$\frac{k(k+1)}2+(k+1)=\frac{(k+1)(k+2)}2$，正好是 $P{(k+1)}$。

**數列的性質**：像「$f_{3k}$ 是偶數」這種跟遞迴有關的題目，關鍵是把 $f_{3(k+1)}$ 用遞迴往回展開，一直展到出現 $f_{3k}$ 為止，再套用假設。

<div id="ex-101-q6"></div>

!!! example "101 Q6（10%）、106 Q6（10）"
    兩年考的是同一題。下面是 101 Q6 的原文；106 Q6 的字完全一樣，只是配分寫成 (10)。

    <div class="en-q" markdown="1">

    6\. (10%) Fibonacci numbers are defined as $f_0=0$, $f_1=1$ and $f_n=f_{n-1}+f_{n-2}$ for $n\gt1$. Show that $f_{3k}$ is even, for every positive integer $k$.

    </div>

    **這題在問什麼**　Fibonacci 數 $f_0=0$、$f_1=1$，之後每項是前兩項的和：0, 1, 1, 2, 3, 5, 8, 13, 21, 34, …。要證明每隔三項的 $f_3=2$、$f_6=8$、$f_9=34$……都是偶數，也就是對每個正整數 $k$，$f_{3k}$ 都是偶數。

    **怎麼解**

    1. 先觀察奇偶：偶、奇、奇、偶、奇、奇……每三個一循環。
    2. 用歸納法：把 $f_{3k+3}$ 用遞迴展開兩次，寫成「$f_{3k}$ 加上 2 的倍數」。
    3. 歸納假設 $f_{3k}$ 是偶數，所以 $f_{3k+3}$ 也是偶數。

    **詳解**　對 $k$ 做歸納。

    **基底**：$k=1$，$f_3=2$，是偶數。

    **歸納假設**：$f_{3k}$ 是偶數。

    **歸納步驟**：用遞迴展開兩次：

    $$\begin{aligned}f_{3k+3}&=f_{3k+2}+f_{3k+1}\\&=(f_{3k+1}+f_{3k})+f_{3k+1}\\&=2f_{3k+1}+f_{3k}\end{aligned}$$

    $2f_{3k+1}$ 是偶數，$f_{3k}$ 由假設是偶數，偶數加偶數還是偶數，所以 $f_{3(k+1)}$ 是偶數。由數學歸納法，所有正整數 $k$ 都成立。∎

    **另一種寫法**：只看奇偶，每一項的奇偶由前兩項決定。前三項是「偶、奇、奇」，接著 奇＋奇＝偶、奇＋偶＝奇、偶＋奇＝奇，又回到「偶、奇、奇」，所以奇偶每 3 項重複一次，$f_{3k}$ 跟 $f_0$ 一樣是偶數。這個寫法也要用歸納說清楚「每 3 項重複」。

<div class="vq" data-qid="v-101-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q6.** 同樣是 Fibonacci 數的整除性質，換成「每隔四項是 3 的倍數」。

<div class="en-q" markdown="1">

Fibonacci numbers are defined as ${f_0=0}$, ${f_1=1}$ and ${f_n=f_{n-1}+f_{n-2}}$ for ${n\gt1}$. Show that $f_{4k}$ is divisible by 3, for every positive integer $k$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　用遞迴式把 $f_{n+4}$ 寫成 $f_{n+1}$ 和 $f_n$ 的組合：${f_{n+4}=3f_{n+1}+2f_n}$，再對 $k$ 做數學歸納法。

    **詳解**　

    $$f_{n+4}=f_{n+3}+f_{n+2}=2f_{n+2}+f_{n+1}=3f_{n+1}+2f_n$$

    - 基底：${f_4=3}$，是 3 的倍數。
    - 歸納：假設 3 整除 $f_{4k}$。取 ${n=4k}$：${f_{4k+4}=3f_{4k+1}+2f_{4k}}$，第一項是 3 的倍數，第二項照假設也是，所以 3 整除 ${f_{4(k+1)}}$。

    **答案**：用 ${f_{n+4}=3f_{n+1}+2f_n}$ 做數學歸納法。

</div>

### 7.4 等價關係與分割 {#u7-4}

100、104 年考過（一共 30%）：證明一個關係是等價關係、寫出等價類、由分割寫出關係、數等價關係的個數。

#### 等價關係：把東西分類

關係 R（記作 $x\sim y$）滿足三個條件，就是**等價關係**（equivalence relation）：

| 條件 | 意思 | 「同一班」的例子 |
|---|---|---|
| 反身（reflexive） | 每個 x 都有 $x\sim x$ | 自己跟自己同班 |
| 對稱（symmetric） | $x\sim y\Rightarrow y\sim x$ | 你跟我同班，我就跟你同班 |
| 遞移（transitive） | $x\sim y$、$y\sim z\Rightarrow x\sim z$ | 你跟我同班、我跟他同班，你就跟他同班 |

- **等價類**（equivalence class）$[x]=\{y: y\sim x\}$：x 所在的那一班。
- **等價關係和分割是同一件事**：等價類兩兩不相交、合起來是全部，所以是一個分割（partition）；反過來，給一個分割，「在同一塊」就是等價關係。
- **由分割算 $|R|$**：同一塊裡任兩個（含自己跟自己、有順序）都有關係，所以 $|R|=\sum_i|A_i|^2$。
- **等價關係有幾個 ＝ 分割有幾種 ＝ Bell 數 $B_n$**（[Stirling 數](#u1-stirling) 那節）：$B_1,\dots,B_8=1,2,5,15,52,203,877,4140$。

#### 偏序：用來比較大小

**偏序**（partial order）是**反身、反對稱、遞移**的關係。反對稱：$x\preceq y$ 且 $y\preceq x$ 就一定 $x=y$。例：數的 ≤、集合的 ⊆、正整數的整除。

| | 反身 | 對稱 | 反對稱 | 遞移 |
|---|---|---|---|---|
| 等價關係（分類用） | ✓ | ✓ | | ✓ |
| 偏序（比較用） | ✓ | | ✓ | ✓ |

<div id="ex-100-q7"></div>

!!! example "100 Q7(a)(b)（10%）"
    <div class="en-q" markdown="1">

    7\. (20%) Let $S=\{1,2,\dots,n\}$. Define a relation $\sim$ on $S$, such that $x\sim y$ if and only if $x=2^ky$ for some integer $k$.

    (a) (5%) Show that the relation $\sim$ is an equivalence relation.

    (b) (5%) Show the equivalence classes for $n=20$ and $n=25$, respectively.

    <div class="dim" markdown="1">

    (c) (10%) Let $\lfloor x\rfloor$ be the largest integer less than or equal to $x$. Show that if $\lfloor{(n+1)}/2\rfloor+1$ numbers are chosen from the set $S$, then there must be two numbers $a$ and $b$ such that $a$ is divisible by $b$.

    </div>

    </div>

    **這題在問什麼**　$S=\{1,2,\dots,n\}$。$x\sim y$ 的意思是「$x$ 等於 $y$ 乘上 2 的某個次方」，$k$ 是整數、可以是負的。例：$12\sim3$（$12={2^2\times3}$），$3\sim12$（$3={2^{-2}\times12}$），但 6 和 9 沒有關係。

    - (a) 證明 $\sim$ 是等價關係（equivalence relation）：反身、對稱、遞移三個都要證。
    - (b) 寫出 $n=20$ 和 $n=25$ 時的所有等價類（equivalence classes），也就是把 1 到 $n$ 分成的每一班。
    - 淡色的 (c) 是鴿籠題，在 [6.4](#ex-100-q7c) 詳解。

    **怎麼解**

    1. (a) 照定義一條一條驗：反身用 $k=0$，對稱用 $-k$，遞移把兩個次方相加。
    2. (b) 看出 $x\sim y$ 就是「奇數部分相同」（把 2 一直除掉，剩下的奇數）。每一類用它的奇數代表，從那個奇數一直乘 2，乘到超過 $n$ 為止。

    **詳解**　**(a)**

    - 反身：$x=2^0x$。
    - 對稱：$x=2^ky\Rightarrow y=2^{-k}x$。
    - 遞移：$x=2^ky$、$y=2^lz\Rightarrow x=2^{k+l}z$。∎

    **(b)** $x\sim y$ 就是「奇數部分相同」（[6.4](#u6-4)），每一類用它的奇數來代表。

    - **n＝20（10 類）**：{1, 2, 4, 8, 16}、{3, 6, 12}、{5, 10, 20}、{7, 14}、{9, 18}、{11}、{13}、{15}、{17}、{19}
    - **n＝25（13 類）**：{1, 2, 4, 8, 16}、{3, 6, 12, 24}、{5, 10, 20}、{7, 14}、{9, 18}、{11, 22}、{13}、{15}、{17}、{19}、{21}、{23}、{25}

    類的個數 ＝ $1\sim n$ 的奇數個數 $\lfloor\frac{n+1}2\rfloor$，[(c)](#ex-100-q7c) 就是用這個當籠子。

<div class="vq" data-qid="v-100-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q7(a)(b).** 同樣是「差一個次方」的等價關係，把 2 換成 3。

<div class="en-q" markdown="1">

Let ${S=\{1,2,\dots,n\}}$. Define a relation $\sim$ on $S$, such that ${x\sim y}$ if and only if ${x=3^ky}$ for some integer $k$.

(a) Show that the relation $\sim$ is an equivalence relation.

(b) Show the equivalence classes for ${n=15}$, and find the number of equivalence classes for ${n=30}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 檢查反身、對稱、遞移，$k$ 可以是 0 和負數。(b) 每個數寫成 ${3^a\cdot m}$（$m$ 不是 3 的倍數），同一類的數 $m$ 都一樣，$m$ 就是那一類的代表。

    **詳解**　(a) 反身：${x=3^0x}$。對稱：${x=3^ky}$ 推出 ${y=3^{-k}x}$。遞移：${x=3^ky}$、${y=3^jz}$ 推出 ${x=3^{k+j}z}$。所以是等價關係。

    (b) ${n=15}$，照「去掉所有因數 3 之後剩下的數」分類：

    $$\{1,3,9\},\ \{2,6\},\ \{4,12\},\ \{5,15\},\ \{7\},\ \{8\},\ \{10\},\ \{11\},\ \{13\},\ \{14\}$$

    共 10 類。${n=30}$：每一類剛好對應一個「不是 3 的倍數」的代表 $m$，1 到 30 裡有 ${30-10=20}$ 個，所以是 20 類。

    **答案**：(b) ${n=15}$ 有 10 類（如上）；${n=30}$ 有 20 類。

</div>

<div id="ex-104-q2"></div>

!!! example "104 Q2（20%）"
    <div class="en-q" markdown="1">

    2\. Let $A=\{a,b,c,d,e,f,g,h\}$ and $R$ is the equivalence relation on $A$.

    (a) [6%] If $R$ induces the partition $A={\{a\}\cup\{b,c\}\cup\{d,e\}\cup\{f,g,h\}}$, what is $R$?

    (b) [6%] If $R$ induces the partition $A={A_1\cup A_2\cup\dots\cup A_n}$ where $n$ is a positive integer, then $|R|=$ ?

    (c) [8%] How many relations on $A$ are equivalence relations that satisfy $b\in[h]$?

    </div>

    **這題在問什麼**　$A$ 有 8 個元素，$R$ 是 $A$ 上的等價關係。等價關係和分割（partition）是同一件事：$R$ 把 $A$ 分成幾塊，同一塊的兩個元素才有關係（induces the partition）。

    - (a) 給分割 $\{a\}$、$\{b,c\}$、$\{d,e\}$、$\{f,g,h\}$，寫出 $R$ 的所有有序對。
    - (b) 分割成 $A_1,\dots,A_n$ 時，$R$ 有幾個有序對（$|R|$），用 $|A_i|$ 表示。
    - (c) $[h]$ 是 $h$ 所在的等價類。問：滿足「$b$ 跟 $h$ 同一類」的等價關係有幾個。

    **怎麼解**

    1. (a)(b) 同一塊裡任兩個元素（含自己跟自己、兩種順序）都有關係：一塊有 $k$ 個元素，就有 $k^2$ 個有序對。
    2. (c) 等價關係的個數 ＝ 分割的個數（Bell 數）。$b,h$ 一定同一塊，就把它們黏成一個元素。

    **詳解**　**(a) R 誘導出分割 $\{a\}\cup\{b,c\}\cup\{d,e\}\cup\{f,g,h\}$，R 是什麼？**

    $R=\{(a,a)\}\cup\{b,c\}^2\cup\{d,e\}^2\cup\{f,g,h\}^2$，寫出來：

    (a,a)；(b,b)、(b,c)、(c,b)、(c,c)；(d,d)、(d,e)、(e,d)、(e,e)；(f,f)、(f,g)、(f,h)、(g,f)、(g,g)、(g,h)、(h,f)、(h,g)、(h,h)。共 ${1+4+4+9}=18$ 個序對。

    **(b) 分割成 $A_1,\dots,A_n$ 時，$|R|$ ＝ ?** $|R|=\sum_{i=1}^{n}|A_i|^2$。

    **(c) 滿足 $b\in[h]$ 的等價關係有幾個？（877）** b 和 h 一定要在同一類，把它們黏成一個元素，等於數 7 個元素的分割方法：$B_7=877$。

    **$B_7$ 怎麼來**：Bell 數 $B_n$ 是 $n$ 個元素的分割總數（[Stirling 數](#u1-stirling) 那節）：$B_1,\dots,B_8=1,2,5,15,52,203,877,4140$。

<div class="vq" data-qid="v-104-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q2.** 同樣是等價關係和分割：算 $|R|$、數有幾種等價關係。

<div class="en-q" markdown="1">

Let ${A=\{1,2,3,4,5,6,7\}}$.

(a) If an equivalence relation $R$ on $A$ induces the partition ${A=\{1,2\}\cup\{3\}\cup\{4,5,6,7\}}$, then ${|R|=}$ ?

(b) How many equivalence relations on $A$ have exactly three equivalence classes?

(c) How many equivalence relations on $A$ satisfy ${1\in[2]}$ and ${3\notin[1]}$?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 每一塊 $A_i$ 貢獻 ${|A_i|^2}$ 個有序對。(b) 等價關係和分割一一對應；剛好 3 塊是 Stirling 數 ${S(7,3)}$。(c) 1、2 在同一塊：把 1、2 綁成一個元素；再扣掉 3 也跟它們同一塊的。分割的總數用 Bell 數。

    **詳解**　(a) ${2^2+1^2+4^2=4+1+16=21}$。

    (b) 用 ${S(n,k)=S(n-1,k-1)+k\,S(n-1,k)}$：

    $$S(7,3)=S(6,2)+3S(6,3)=31+3\times90=301$$

    (c) 1、2 在同一塊：把 $\{1,2\}$ 看成一個元素，剩下 6 個元素，分割有 ${B_6=203}$ 種。其中 3 也跟 $\{1,2\}$ 同一塊的：再把 3 綁進去，5 個元素，${B_5=52}$ 種。所以 ${203-52=151}$。

    **答案**：(a) 21；(b) 301；(c) 151。

</div>

<div id="ex-104-q1a"></div>

!!! example "104 Q1(a)（3%）"
    <div class="en-q" markdown="1">

    1\. Explain the following terminologies.

    (a) [3%] Partial ordering relation

    <div class="dim" markdown="1">

    (b) [3%] Planar graph

    (c) [4%] Left coset

    </div>

    </div>

    **這題在問什麼**　解釋名詞（terminologies）。(a) 問 partial ordering relation（偏序關係）是什麼。淡色的 (b) 平面圖在 [10.3](#ex-104-q1b)，(c) 左陪集在 [11.1](#ex-104-q1c)。

    解釋名詞要寫三樣：**定義**（精確的條件）、**例子**，最好再加**一個容易搞混的地方**。

    **怎麼解**

    1. 寫出三個條件：反身、反對稱、遞移，每個都用符號寫清楚。
    2. 舉一兩個例子：$(\mathcal P(S),\subseteq)$、正整數的整除。
    3. 補一句跟全序（total order）的差別：不一定任兩個元素都能比較。

    **詳解**　集合 A 上反身、反對稱、遞移的關係 R 叫偏序，${(A,R)}$ 叫偏序集（poset）。例：$(\mathcal P(S),\subseteq)$、正整數的整除關係。跟全序不同的地方是，不一定任兩個元素都能比較（例如 {1} 和 {2} 誰也不包含誰）。

    **反對稱不是「不對稱」**：反對稱（antisymmetric）是「$xRy$ 而且 $yRx$，就一定 $x=y$」，允許 $xRx$。例：整除關係裡 $2\mid4$ 但 $4\nmid2$；$3\mid3$ 也沒問題。

<div class="vq" data-qid="v-104-q1a" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q1(a).** 同樣是偏序的觀念，這次比較偏序和全序，再判斷一個例子。

<div class="en-q" markdown="1">

(a) Explain the terminology *total ordering relation*, and how it differs from a partial ordering relation.

(b) Let ${S=\{1,2,3,4,6,12\}}$. Is the relation "$x$ divides $y$" on $S$ a partial ordering? Is it a total ordering? Justify your answers.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　偏序：反身、反對稱、遞移。全序：是偏序，而且任兩個元素都能比較。(b) 逐條檢查三個性質，再找兩個不能比較的元素。

    **詳解**　(a) 全序（total ordering）是偏序再多一個條件：任兩個元素 $a$、$b$，$aRb$ 或 $bRa$ 至少一個成立（都能比較）。偏序允許有些元素不能比較，例如集合的包含 $\subseteq$；全序像數字的 $\le$，全部排成一條線，Hasse 圖是一條直線。

    (b)

    - 反身：$x$ 整除 $x$。
    - 反對稱：$x$ 整除 $y$ 而且 $y$ 整除 $x$，正整數只能 ${x=y}$。
    - 遞移：$x$ 整除 $y$、$y$ 整除 $z$，則 $x$ 整除 $z$。

    所以是偏序。但 2 不整除 3、3 也不整除 2，2 和 3 不能比較，所以不是全序。

    **答案**：(a) 全序是任兩個元素都能比較的偏序；(b) 是偏序，不是全序（2 和 3 不能比較）。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 整數上的關係「$x\sim y$ 若且唯若 $x-y$ 是 3 的倍數」有幾個等價類？

1. 1
2. 2
3. 3
4. 無限多

??? quiz "看解析"
    **C. 3**。$x-y$ 是 3 的倍數 ⇔ 除以 3 的餘數相同，所以分成餘 0、餘 1、餘 2 三類。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** $\{1,2,3\}$ 上有幾個不同的等價關係？

1. 3
2. 5
3. 8
4. 27

??? quiz "看解析"
    **B. 5**。等價關係 ＝ 分割：{1}{2}{3}、{1,2}{3}、{1,3}{2}、{2,3}{1}、{1,2,3}，共 $B_3=5$ 種。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 分割 $\{1,2\}\cup\{3\}\cup\{4,5,6\}$ 對應的等價關係有幾個序對？

1. 6
2. 3
3. 9
4. 14

??? quiz "看解析"
    **D. 14**。$|R|=2^2+1^2+3^2=4+1+9=14$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 下面哪一個是偏序，但不是等價關係？

1. 正整數上的「a 整除 b」
2. 整數上的「除以 5 的餘數相同」
3. 人群中的「同姓」
4. 整數上的「a < b」

??? quiz "看解析"
    **A**。整除是反身（a 整除 a）、反對稱（a 整除 b、b 整除 a ⇒ a＝b）、遞移，是偏序；但不對稱（2 整除 4，4 不整除 2），不是等價關係。B、C 是等價關係。D 不反身（a < a 不成立），連偏序都不是。

</div>

**W-1.** 證明：同一個等價關係的兩個等價類，要嘛完全一樣，要嘛完全不相交。

??? quiz "看參考答案"
    假設 $[x]$ 和 $[y]$ 有共同元素 z：$z\sim x$、$z\sim y$。對任何 $w\in[x]$：$w\sim x$；由對稱 $x\sim z$；由遞移 $w\sim z$，再由 $z\sim y$ 得 $w\sim y$，所以 $w\in[y]$。因此 $[x]\subseteq[y]$，同理 $[y]\subseteq[x]$，兩個一樣。∎

    所以等價類不是完全一樣就是完全不相交，才能把集合「切成」不重疊的幾塊。

### 7.5 偏序與 Hasse 圖 {#u7-poset}

102 年考過一題 10%（數 Hasse 圖的邊），104 年考過偏序的名詞解釋（在 [7.4](#ex-104-q1a) 最後）。偏序的定義很短，考題重點是**畫 Hasse 圖**和從圖上讀出最大、最小、上界、下界。

#### 偏序在比什麼？

[7.4](#u7-4) 講過：偏序（partial order）$\preceq$ 是**反身、反對稱、遞移**的關係，$(A,\preceq)$ 叫偏序集（poset）。

- **可比較**（comparable）：$a\preceq b$ 或 $b\preceq a$。
- **偏**的意思是：**不一定任兩個都能比**。例如整除：2 和 3 誰也不整除誰。
- 任兩個都能比的叫**全序**（total order），也叫鏈（chain），例如數的 ≤。

#### Hasse 圖：把多餘的線都擦掉

偏序的關係圖線太多了（每個點有自己指向自己的迴圈、還有遞移推得出來的線）。**Hasse 圖**只留必要的線：

1. **不畫迴圈**：反身性大家都知道。
2. **不畫遞移推得出來的線**：$a\preceq b\preceq c$ 時，不畫 $a$ 到 $c$。
3. **不畫箭頭**：小的放下面、大的放上面，往上就是變大。

留下來的線叫 **cover**：b 蓋住 a（$a\prec b$），而且中間沒有別的元素。

**例：12 的正因數，用整除比大小**。$D_{12}=\{1,2,3,4,6,12\}$。2 整除 12，但中間有 4（2 整除 4、4 整除 12），所以 2 和 12 之間不畫線。留下 7 條：1–2、1–3、2–4、2–6、3–6、4–12、6–12。

<div class="viz" data-viz="graph" data-edges="1-2, 1-3, 2-4, 2-6, 3-6, 4-12, 6-12" data-algo="show" data-static data-pos="1:1,3 2:0.4,2 3:1.8,2 4:0,1 6:1.2,1 12:0.6,0" data-title="D₁₂ 用整除比較的 Hasse 圖（往上是變大）"></div>

#### 最大、最小、上界、下界：這幾個名詞差在哪？

用 $\{2,3,4,6,8,12\}$、整除來看。Hasse 圖的線是 2–4、2–6、3–6、4–8、4–12、6–12。

| 名詞 | 意思 | 這個例子 |
|---|---|---|
| maximal（極大） | 沒有人比它大 | 8、12 |
| minimal（極小） | 沒有人比它小 | 2、3 |
| greatest（最大） | 比**每一個**都大，只能有一個 | 沒有（8 和 12 不能比） |
| least（最小） | 比每一個都小 | 沒有（2 和 3 不能比） |
| 上界（upper bound） | 子集合 S 的上界：比 S 的每一個都大 | $\{4,6\}$ 的上界：12 |
| 最小上界 lub（join，$\vee$） | 上界裡最小的 | $\{4,6\}$：12 |
| 最大下界 glb（meet，$\wedge$） | 下界裡最大的 | $\{4,6\}$：2 |

**記法**：極大是「上面沒有人」，最大是「所有人都在它下面」。最大一定是極大，極大不一定是最大。

**格**（lattice）：**任兩個元素都有 lub 和 glb** 的偏序。$D_{12}$ 是格：lub 就是最小公倍數、glb 就是最大公因數。$\{2,3,4,6,8,12\}$ 不是格：2 和 3 沒有下界。

**拓撲排序**（topological sort）：把偏序排成一列，小的一定排在大的前面（一個全序）。做法：每次拿走一個 minimal 元素。

#### 子集合的 Hasse 圖長什麼樣？

$(\mathcal P(\{a,b,c\}),\subseteq)$：8 個子集合，A 被 B 蓋住 ⇔ B 比 A **多一個元素**。每個子集合寫成 3 個位元（依序表示 a、b、c 在不在），就是 3-cube（[10.2](#u10-2) 的 $Q_3$）：

<div class="viz" data-viz="graph" data-edges="000-100, 000-010, 000-001, 100-110, 100-101, 010-110, 010-011, 001-101, 001-011, 110-111, 101-111, 011-111" data-algo="show" data-static data-pos="111:1,0 110:0,1 101:1,1 011:2,1 100:0,2 010:1,2 001:2,2 000:1,3" data-title="P({a,b,c}) 的 Hasse 圖：000 是空集合，111 是 {a,b,c}，110 ＝ {a,b}"></div>

<div id="ex-102-q7"></div>

!!! example "102 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] For $n\ge1$, let $X_n=\{1,2,3,\dots,n\}$. $P(X_n)$ denotes the power set of $X_n$.

    (a) [8%] Let $e_n$ be the number of edges in the Hasse diagram for the partial order $(P(X_n),\subseteq)$. Please find a recurrence relation for $e_n$ and then solve the recurrence relation to get $e_n$.

    (b) [2%] Please find $v_n$, the number of vertices of the diagram in (a).

    </div>

    **這題在問什麼**　$P(X_n)$ 是 $X_n$ 的冪集合（power set），也就是所有子集合。用 $\subseteq$（包含於）當偏序，畫成 Hasse 圖（[7.5](#u7-poset)：只畫「直接上一層」的線，由遞移推得出來的線都擦掉）。

    - (a) $e_n$ 是這張圖有幾條線（edges）。先找遞迴關係（$e_{n+1}$ 和 $e_n$ 的關係），再解出公式。
    - (b) $v_n$ 是有幾個點（vertices）。

    例：$n=2$ 時子集合是 $\emptyset,\{1\},\{2\},\{1,2\}$，圖是一個正方形，$e_2=4$、$v_2=4$。

    **怎麼解**

    1. 先確定哪兩個子集合之間有線：大的剛好多一個元素才有。
    2. 遞迴：把 $X_{n+1}$ 的子集合依「有沒有 $n+1$」分兩群，各自數線，再數兩群之間的線。
    3. 解遞迴：兩邊除以 $2^{n+1}$，變成每次加 $\frac12$ 的等差數列（[4.4](#u4-dc) 的招）。

    **詳解**　**題目條件**：A 和 B 之間有線 ⇔ $B={A\cup\{x\}}$，$x\notin A$（多一個元素，中間不可能還有別的子集合）。

    **(a) 遞迴（$e_{n+1}={2e_n+2^n}$）**：把 $X_{n+1}$ 的子集合依「有沒有 $n+1$」分兩群：

    - 沒有 $n+1$ 的：就是 $\mathcal P(X_n)$，裡面有 $e_n$ 條線。
    - 有 $n+1$ 的：每個都是「$\mathcal P(X_n)$ 的子集合再加 $n+1$」，形狀一樣，也是 $e_n$ 條線。
    - 兩群之間：A 連到 $A\cup{\{n+1\}}$，每個 $A\in\mathcal P(X_n)$ 一條，共 $2^n$ 條。

    初始值 $e_1=1$（$\emptyset$ 到 $\{1\}$）。

    **(a) 解遞迴（$e_n={n\cdot2^{n-1}}$）**：$e_{n+1}={2e_n+2^n}$ 兩邊除以 $2^{n+1}$，得 $\frac{e_{n+1}}{2^{n+1}}={\frac{e_n}{2^n}+\frac12}$。令 $b_n=e_n/2^n$（跟 [4.4](#u4-dc) 的「兩邊除以 $c^k$」同一招）：

    $$\begin{aligned}&b_{n+1}=b_n+\frac12,\quad b_1=\frac12\\&\Rightarrow\ b_n=\frac n2\\&\Rightarrow\ e_n=n\cdot2^{n-1}\end{aligned}$$

    **直接數也可以**：每條線 ＝「挑一個元素 x」＋「其他 $n-1$ 個元素各自要不要放進 A」，${n\cdot2^{n-1}}$。

    **(b) 頂點數（$v_n=2^n$）**：每個子集合是一個點，共 $2^n$ 個。

<div class="vq" data-qid="v-102-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q7.** 同樣是 Hasse 圖的邊數遞迴，換成 $6^n$ 的因數用整除排序。

<div class="en-q" markdown="1">

For ${n\ge1}$, let $D_n$ be the set of positive divisors of $6^n$, partially ordered by divisibility.

(a) Let $e_n$ be the number of edges in the Hasse diagram for ${(D_n,\mid)}$. Please find a recurrence relation for $e_n$ and then solve the recurrence relation to get $e_n$.

(b) Please find $v_n$, the number of vertices of the diagram in (a).

</div>

</div>

??? quiz "看答案"
    **怎麼解**　${6^n=2^n3^n}$，因數是 ${2^a3^b}$（${0\le a,b\le n}$），排成 ${(n+1)\times(n+1)}$ 的格子。Hasse 圖的邊就是「乘一個 2」或「乘一個 3」（只差一個質數）。從 $D_{n-1}$ 到 $D_n$，數多出來的邊。

    **詳解**　(b) $a$、$b$ 各有 ${n+1}$ 種，${v_n=(n+1)^2}$。

    (a) 從 $D_{n-1}$（${a,b\le n-1}$）到 $D_n$，多了 ${a=n}$ 的一排和 ${b=n}$ 的一排點。多出來的邊：

    - 乘 2 連到 ${a=n}$ 的邊：$b$ 從 0 到 $n$，${n+1}$ 條。
    - ${b=n}$ 那一排裡乘 2 的其他邊：$a$ 從 0 到 ${n-2}$，${n-1}$ 條。
    - 乘 3 連到 ${b=n}$ 的邊：${n+1}$ 條。
    - ${a=n}$ 那一排裡乘 3 的其他邊：${n-1}$ 條。

    合計 $4n$ 條，所以 ${e_n=e_{n-1}+4n}$，${e_1=4}$（6 的因數 1、2、3、6 排成一個菱形）。解：

    $$e_n=4(1+2+\cdots+n)=2n(n+1)$$

    直接數也一樣：乘 2 的邊有 ${n(n+1)}$ 條、乘 3 的邊也有 ${n(n+1)}$ 條。

    **答案**：(a) ${e_n=e_{n-1}+4n}$，${e_n=2n(n+1)}$；(b) ${v_n=(n+1)^2}$。

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 30 的正因數用整除比較，Hasse 圖有幾條線？

1. 8
2. 12
3. 19
4. 27

??? quiz "看解析"
    **B. 12**。$30=2\times3\times5$，每個因數就是「2、3、5 各用不用」，跟 $\mathcal P(\{2,3,5\})$ 一樣，是 3-cube：$e_3=3\times2^2=12$。C 的 19 是把遞移推得出來的線也算進去（全部 27 個「a 整除 b」的序對，扣掉 8 個自己整除自己）。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** $\{2,3,4,6,8,12\}$ 用整除比較，下面哪一句對？

1. 12 是最大元素（greatest）
2. 2 是最小元素（least）
3. 8 和 12 都是極大元素（maximal）
4. $\{2,3\}$ 的最大下界是 1

??? quiz "看解析"
    **C**。8 和 12 上面都沒有人。A 錯：8 不整除 12，12 沒有比 8 大。B 錯：2 不整除 3。D 錯：1 不在這個集合裡，$\{2,3\}$ 根本沒有下界。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 下面哪一個**不是**偏序？

1. 整數上的「$a\lt b$」
2. 整數上的「$a\le b$」
3. 集合上的「$A\subseteq B$」
4. 正整數上的「a 整除 b」

??? quiz "看解析"
    **A**。$\lt$ 不反身（$a\lt a$ 不成立）。它叫嚴格偏序（strict order），Hasse 圖畫的就是它，但偏序的定義要求反身。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 偏序集 $(A,\preceq)$ 是一個「格」（lattice），條件是？

1. 每個元素都可以比較
2. 有最大元素和最小元素
3. Hasse 圖沒有交叉的線
4. 任兩個元素都有最小上界和最大下界

??? quiz "看解析"
    **D**。這就是格的定義。A 是全序（全序一定是格，但格不一定是全序，例如 $D_{12}$ 裡 4 和 6 不能比）。B 不夠：有最大、最小元素的偏序，中間的兩個元素還是可能沒有「最小的」上界。

</div>

**W-1.** 畫出 $D_{36}$（36 的正因數，用整除比較）的 Hasse 圖，數出線的條數。$\{4,6\}$ 的 lub 和 glb 是什麼？

??? quiz "看參考答案"
    $36=2^2\times3^2$，因數是 $2^a3^b$（$0\le a,b\le2$），9 個點排成 $3\times3$ 的格子：往右多一個 2、往上多一個 3。

    | | $a=0$ | $a=1$ | $a=2$ |
    |---|---|---|---|
    | $b=2$ | 9 | 18 | 36 |
    | $b=1$ | 3 | 6 | 12 |
    | $b=0$ | 1 | 2 | 4 |

    **線**：每一列左右相鄰 2 條 × 3 列 ＝ 6，每一行上下相鄰 2 條 × 3 行 ＝ 6，共 **12 條**（1–2、2–4、3–6、6–12、9–18、18–36、1–3、3–9、2–6、6–18、4–12、12–36）。

    **lub(4, 6)** ＝ 最小公倍數 **12**；**glb(4, 6)** ＝ 最大公因數 **2**。

### 7.6 布林代數與卡諾圖 {#u7-bool}

100 年考過一題 10%：同一個布林函數，(a) 用布林代數的定律化簡 (b) 用卡諾圖（Karnaugh map）化簡。計算機結構的加法器（[計結 9.4](arch.html#u9-alu)）也是在寫布林式，兩邊一起學。

#### 布林代數跟一般代數哪裡不一樣？

變數只有 0、1 兩種值。$+$ 是 OR、$\cdot$（常省略）是 AND、$\bar x$ 是 NOT。大部分定律跟一般代數長得一樣，**不一樣的幾條才是考點**：

| 定律 | 加法形式 | 乘法形式 | 一般代數成立嗎 |
|---|---|---|---|
| 冪等（idempotent） | $x+x=x$ | $xx=x$ | 不成立 |
| 補元（complement） | $x+\bar x=1$ | $x\bar x=0$ | — |
| 支配（domination） | $x+1=1$ | $x\cdot0=0$ | 只有乘法成立 |
| 吸收（absorption） | $x+xy=x$ | $x(x+y)=x$ | 不成立 |
| 分配（distributive） | $x+yz=(x+y)(x+z)$ | $x(y+z)=xy+xz$ | **只有乘法成立** |
| De Morgan | $\overline{x+y}=\bar x\,\bar y$ | $\overline{xy}=\bar x+\bar y$ | — |

**兩條「一般代數沒有」的定律為什麼成立**：

- **吸收** $x+xy=x$：$x+xy=x(1+y)=x\cdot1=x$（$1+y=1$，支配律）。白話：$x=1$ 時整句已經是 1；$x=0$ 時 $xy$ 也是 0。
- **加法形式的分配律** $x+yz=(x+y)(x+z)$：把右邊乘開，$(x+y)(x+z)=x+xz+xy+yz$（$xx=x$），前三項 $x+xz+xy=x(1+z+y)=x$，所以等於 $x+yz$。

**最常用的兩個變形**：

- $x+\bar xy=x+y$：$x+\bar xy=(x+\bar x)(x+y)=1\cdot(x+y)$（用加法形式的分配律）。
- **consensus**：$xy+\bar xz+yz=xy+\bar xz$。yz 是多的：$y=z=1$ 時，不管 x 是 0 或 1，前兩項總有一項是 1。

**對偶原理**（duality）：把一條定律的 $+$ 和 $\cdot$ 互換、0 和 1 互換，還是一條定律。上表每一列的兩種形式就是彼此的對偶，所以只要記一半。

#### 最小項、最大項：用 0 和 1 的位置寫函數

三個變數 f、g、h（依序是最高位到最低位）：

- **最小項** $m_i$：三個變數都出現的乘積，**只在第 i 列是 1**。例：$m_3=\bar fgh$（011）。
- **最大項** $M_i$：三個變數都出現的和，**只在第 i 列是 0**。例：$M_1=f+g+\bar h$，只有 $f=0$、$g=0$、$h=1$（001）時三項全是 0。
- **寫法口訣**：最小項是「那一列是 1 的變數寫原樣、是 0 的寫補數」，再乘起來（例：011 → $\bar fgh$）；最大項剛好相反，「是 0 的寫原樣、是 1 的寫補數」，再加起來（例：001 → $f+g+\bar h$）。

任何函數都可以寫成「是 1 的那些列的最小項加起來」（積之和，SOP，$\sum m$），或「是 0 的那些列的最大項乘起來」（和之積，POS，$\prod M$）。三個變數的真值表有 8 列、每列可 0 可 1，所以一共有 $2^8=256$ 種布林函數（n 個變數有 $2^{2^n}$ 種）。

#### 卡諾圖：把「只差一個位元」的格子排在一起

把真值表排成表格，**相鄰的格子只差一個位元**。三個變數：列是 f，欄是 gh，欄的順序是 **00、01、11、10**（Gray code，不是 00、01、10、11）。

**為什麼要這樣排**：只差一個位元的兩個最小項，加起來可以消掉那個變數。例如 001 和 011（只差 g）：$\bar f\bar gh+\bar fgh=\bar fh(\bar g+g)=\bar fh$。卡諾圖把這種「可以合併」的格子排在隔壁，圈起來就是在做這個化簡，用眼睛就看得出來。如果照 00、01、10、11 排，01 和 10 會變成隔壁，但它們差了兩個位元，不能這樣合併。

**圈的規則**：

1. 只能圈 1（化成 SOP）；每圈的格數是 1、2、4、8，形狀是長方形。
2. 左右邊緣是相鄰的（10 和 00 只差一位），四個角也是。
3. 每圈越大越好、圈數越少越好；同一格可以被圈好幾次。
4. 圈了 $2^k$ 格，就消掉 k 個變數：圈裡**有變化的變數消掉**，沒變的留下來（1 寫原變數，0 寫補數）。

<div id="ex-100-q5"></div>

!!! example "100 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. (10%) Simplify the Boolean function ${(f+g+h)}{(f+g+\bar h)}{(f+\bar g+h)}$, by using

    (a) (5%) the laws of Boolean algebra, and

    (b) (5%) the method of Karnaugh maps.

    </div>

    **這題在問什麼**　化簡（simplify）這個布林函數，兩種方法各做一次：(a) 用布林代數的定律（laws of Boolean algebra），寫出每一步用了哪條定律；(b) 用卡諾圖（Karnaugh maps）。兩種方法的答案應該一樣。符號：$+$ 是 OR、乘起來是 AND、$\bar h$ 是 NOT $h$。

    **怎麼解**

    1. (a) 前兩個括號只差 $h$ 和 $\bar h$，用分配律倒過來合併；再跟第三個括號合併。
    2. (b) 三個括號各是一個最大項（讓函數等於 0 的那一格）。卡諾圖上那三格填 0、其他填 1，再圈 1。

    **詳解**　**(a) 定律（答案：$f+gh$）**

    1. **前兩項**：${(f+g+h)}{(f+g+\bar h)}={ {(f+g)}+h\bar h}={f+g}$。用的是加法形式的分配律 ${x+yz}={(x+y)}{(x+z)}$，倒過來用，$x={f+g}$；再用 $h\bar h=0$。
    2. **再乘第三項**：${(f+g)}{(f+\bar g+h)}={f+g{(\bar g+h)}}$。一樣是分配律倒過來用，$x=f$。
    3. **展開**：$g{(\bar g+h)}={g\bar g+gh}={0+gh}$。

    $$F=f+gh$$

    **(b) 卡諾圖（答案：$f+gh$）**

    三個括號都是最大項：${f+g+h}=M_0$（000）、${f+g+\bar h}=M_1$（001）、${f+\bar g+h}=M_2$（010）。F 只在 000、001、010 是 0，其他 5 格是 1：

    | f＼gh | 00 | 01 | 11 | 10 |
    |---|---|---|---|---|
    | 0 | 0 | 0 | 1 | 0 |
    | 1 | 1 | 1 | 1 | 1 |

    - **圈 f＝1 的整列**（4 格）：g、h 都在變，消掉，剩 **f**。
    - **圈 gh＝11 的整欄**（2 格）：f 在變，消掉，剩 **gh**。

    $F={f+gh}$，跟 (a) 一樣。

    **也可以圈 0（化成 POS）**：000 和 001 一圈（$f=0$、$g=0$ 不變）→ 括號 ${(f+g)}$；000 和 010 一圈 → ${(f+h)}$。$F={(f+g)}{(f+h)}$，展開就是 $f+gh$（分配律）。

<div class="vq" data-qid="v-100-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q5.** 同樣是三個和項相乘的布林函數，用定律和卡諾圖各化簡一次。

<div class="en-q" markdown="1">

Simplify the Boolean function ${(x+y+\bar z)(x+\bar y+\bar z)(\bar x+y+\bar z)}$, by using

(a) the laws of Boolean algebra, and

(b) the method of Karnaugh maps.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 前兩個括號只差 $y$ 和 $\bar y$，用分配律合併；再跟第三個合併。(b) 函數是 0 的地方，就是某個括號是 0 的地方；在卡諾圖填好 0 和 1，再圈 1。

    **詳解**　(a) 分配律 ${(a+b)(a+c)=a+bc}$，取 ${a=x+\bar z}$，再用 ${y\bar y=0}$：

    $$(x+y+\bar z)(x+\bar y+\bar z)=(x+\bar z)+y\bar y=x+\bar z$$

    再用一次分配律（取 ${a=\bar z}$）和 ${x\bar x=0}$：

    $$(x+\bar z)(\bar x+y+\bar z)=\bar z+x(\bar x+y)=\bar z+x\bar x+xy=\bar z+xy$$

    (b) 每個括號是 0 的地方：${x+y+\bar z=0}$ 是 ${xyz=001}$；${x+\bar y+\bar z=0}$ 是 011；${\bar x+y+\bar z=0}$ 是 101。所以函數只在這 3 格是 0，其他 5 格是 1：

    | | yz=00 | yz=01 | yz=11 | yz=10 |
    |---|---|---|---|---|
    | x=0 | 1 | 0 | 0 | 1 |
    | x=1 | 1 | 0 | 1 | 1 |

    圈法：$z$ 是 0 的四格（第 1、4 欄，左右相鄰）是 $\bar z$；${x=1}$、${y=1}$ 的兩格是 $xy$。所以 ${f=\bar z+xy}$，兩種方法一樣。

    **答案**：${xy+\bar z}$。

</div>

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** $x+\bar xy$ 化簡後是？

1. $x$
2. $xy$
3. $x+y$
4. $1$

??? quiz "看解析"
    **C**。$x+\bar xy=(x+\bar x)(x+y)=x+y$。用列的也可以：$x=1$ 時是 1；$x=0$ 時剩 $y$。跟 $x+y$ 一樣。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 四個變數的卡諾圖（列 ab、欄 cd，順序都是 00、01、11、10），$F=\sum m(0,2,5,7,8,10,13,15)$ 化簡後是？

1. $\bar a\bar b+ab$
2. $bd+\bar b\bar d$
3. $b+d$
4. $\bar c\bar d+cd$

??? quiz "看解析"
    **B**。

    - $m_5,m_7,m_{13},m_{15}$（0101、0111、1101、1111）：b＝1、d＝1，a、c 在變 → $bd$（中間 4 格）。
    - $m_0,m_2,m_8,m_{10}$（0000、0010、1000、1010）：b＝0、d＝0 → $\bar b\bar d$。這 4 格是卡諾圖的**四個角**，角也相鄰，可以圈在一起。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 吸收律 $x+xy=x$ 的對偶是？

1. $x(x+y)=x$
2. $x+x=x$
3. $\overline{x+y}=\bar x\bar y$
4. $x\cdot1=x$

??? quiz "看解析"
    **A**。$+$ 和 $\cdot$ 互換：$x+xy$ 變成 $x\cdot(x+y)$。對偶原理保證它也成立：$x(x+y)=x+xy=x$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 兩個變數的布林函數一共有幾種？

1. 4
2. 8
3. 12
4. 16

??? quiz "看解析"
    **D**。真值表有 $2^2=4$ 列，每列的輸出可以是 0 或 1，$2^4=16$ 種（AND、OR、XOR、NAND……都在裡面）。A 的 4 是真值表的列數。

</div>

**W-1.** 用卡諾圖化簡 $F(x,y,z)=\sum m(1,3,4,5,7)$。

??? quiz "看參考答案"
    | x＼yz | 00 | 01 | 11 | 10 |
    |---|---|---|---|---|
    | 0 | 0 | 1 | 1 | 0 |
    | 1 | 1 | 1 | 1 | 0 |

    - **z＝1 的兩欄**（01、11 兩欄共 4 格：1、3、5、7）：x、y 在變 → **z**。
    - **剩下 $m_4$（100）**：跟旁邊的 $m_5$（101）一圈：x＝1、y＝0 → **$x\bar y$**。

    $$F=z+x\bar y$$

    用定律檢查：$\sum m(1,3,5,7)=z$，再加 $m_4=x\bar y\bar z$：$z+x\bar y\bar z=z+x\bar y$（用 $a+\bar ab=a+b$，$a=z$）✓。

### 7.7 可數與不可數：無限集合怎麼比大小 {#u7-inf}

105 年考過一題 15%：證明 $\mathbb N\times\mathbb N$ 到 $\mathbb N$ 有沒有 bijection。核心只有一句話：**兩個集合一樣大，就是它們之間有一對一且映成的函數**（bijection），無限集合也一樣。

#### 無限集合怎麼「數」？

有限集合數個數就好。無限集合沒辦法數完，改成**配對**：能一個對一個、剛好配完，就算一樣大（cardinality 相同）。

**例：偶數跟正整數一樣多**。$f(n)=2n$：1→2、2→4、3→6……每個正整數配到一個偶數，每個偶數也都被配到。偶數明明是正整數的一部分，卻一樣多，這就是無限集合跟有限集合不一樣的地方。

#### 可數：能排成一列

**可數**（countable）：有限，或者跟 $\mathbb N=\{1,2,3,\dots\}$ 一樣大。白話就是：**能把所有元素排成第 1 個、第 2 個、第 3 個……，每個元素都排得到**。

| 集合 | 可數嗎 | 怎麼排成一列 |
|---|---|---|
| 整數 $\mathbb Z$ | 可數 | 0、1、−1、2、−2、3、… |
| $\mathbb N\times\mathbb N$ | 可數 | 沿著斜線排（下面的例題） |
| 有理數 $\mathbb Q$ | 可數 | 正有理數 $p/q$ 對應到 $(p,q)$，再沿斜線排，跳過重複的（2/4 跟 1/2 一樣）；0 和負的有理數像 $\mathbb Z$ 一樣交錯插進去 |
| 所有有限長度的 0／1 字串 | 可數 | 先排長度 0、再排長度 1、長度 2……每種長度只有有限個 |
| (0, 1) 之間的實數 | **不可數** | 對角線論證（下面） |
| $\mathcal P(\mathbb N)$、無限長的 0／1 序列 | **不可數** | 對角線論證 |

**陷阱**：$\mathbb Z$ 不能排成「…、−2、−1、0、1、2、…」，因為這樣沒有第 1 個；也不能先排完所有正數再排負數，因為正數排不完，負數永遠輪不到。要**交錯著排**，每個數都在有限的位置。

#### 為什麼實數不能排成一列？（對角線論證）

**反證**：假設 (0, 1) 的實數能排成一列 $r_1,r_2,r_3,\dots$，寫成小數：

| | 第 1 位 | 第 2 位 | 第 3 位 | … |
|---|---|---|---|---|
| $r_1$ | **5** | 1 | 7 | … |
| $r_2$ | 3 | **3** | 0 | … |
| $r_3$ | 9 | 2 | **8** | … |

造一個新的數 d：**第 i 位故意跟 $r_i$ 的第 i 位不一樣**（例如那一位是 5 就填 4，不是 5 就填 5）。上表的 d ＝ 0.455…

- d 跟 $r_1$ 第 1 位不一樣，所以 $d\ne r_1$；跟 $r_2$ 第 2 位不一樣，所以 $d\ne r_2$；……
- d 不等於表上任何一個數，但 d 在 (0, 1) 之間（每一位都是 4 或 5，所以 $0.444\ldots\le d\le0.555\ldots$），跟「全部都排進來了」矛盾。∎

（只用 4 和 5，是為了避開 0.4999… ＝ 0.5 這種一個數兩種寫法的情況。）

**$\mathcal P(\mathbb N)$ 為什麼也不可數**：每個子集合對應一個無限長的 0／1 序列，第 i 位是 1 代表 i 在子集合裡。例如偶數的集合 ↔ 0101…，$\{1,3\}$ ↔ 1010000…。這是一對一而且映成的配對，所以兩者一樣大。對 0／1 序列做同一招：假設排成一列，造一個第 i 位跟第 i 個序列相反（0 變 1、1 變 0）的序列，它不在表上。

<div id="ex-105-q2"></div>

!!! example "105 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. (15) Let $N$ be the set of all positive integers, and $S={N\times N}$, (namely, $S=\{(x,y)\mid x,y\in N\}$). Show that there is a bijection (one-one and onto) function $f:S\to N$, or show that no such function exists.

    </div>

    **這題在問什麼**　$N$ 是所有正整數，$S={N\times N}$ 是所有正整數有序對 ${(x,y)}$。問：有沒有從 $S$ 到 $N$ 的一一對應（bijection：one-one 一對一，而且 onto 映成）？有的話要寫出函數並證明；沒有的話要證明不存在。這就是在問「${N\times N}$ 和 $N$ 一樣大嗎」（[7.7](#u7-inf) 可數）。

    **怎麼解**

    1. 答案是存在。給一個明確的公式。
    2. 證明一對一：$f{(x,y)}=f{(x',y')}$ 推得到 ${(x,y)}={(x',y')}$。
    3. 證明映成：任給正整數 $m$，都找得到 ${(x,y)}$ 讓 $f{(x,y)}=m$。

    **詳解**　**答案：存在**。給一個明確的公式，再證明它一對一、映成。

    **公式**：$f{(x,y)}=2^{x-1}{(2y-1)}$。

    | (x, y) | (1,1) | (1,2) | (2,1) | (1,3) | (2,2) | (3,1) |
    |---|---|---|---|---|---|---|
    | f(x, y) | 1 | 3 | 2 | 5 | 6 | 4 |

    **想法**：每個正整數都能**唯一地**寫成「2 的次方 × 奇數」，例如 $40={2^3\times5}$。x 決定 2 的次方，y 決定是第幾個奇數（$2y-1$ 是第 y 個奇數）。

    **一對一**：若 $2^{x-1}{(2y-1)}=2^{x'-1}{(2y'-1)}$，兩邊的奇數部分和 2 的次方都要一樣（質因數分解唯一），所以 $x=x'$、${2y-1}={2y'-1}$，$y=y'$。

    **映成**：任給正整數 m，把 2 一直除到變奇數：$m={2^a\cdot o}$，o 是奇數。取 $x={a+1}$、$y=\frac{o+1}2$（o 是奇數，所以 y 是正整數），就有 $f{(x,y)}=m$。例：$m=40={2^3\times5}$ → ${(4,3)}$；$m=7={2^0\times7}$ → ${(1,4)}$。

    所以 f 是 bijection，${\mathbb N\times\mathbb N}$ 跟 $\mathbb N$ 一樣大。∎

    **另一種寫法（Cantor 的斜線排法）**：把 (x, y) 排成表格，沿著 ${x+y}=2,3,4,\dots$ 的斜線一條一條排：(1,1)、(1,2)、(2,1)、(1,3)、(2,2)、(3,1)、……每條斜線只有有限個點，所以每個點都排得到。寫成公式：

    $$\begin{aligned}f(x,y)&=\frac{(x+y-1)(x+y-2)}{2}\\&\quad+x\end{aligned}$$

    **公式怎麼來**：${x+y}=s$ 那條斜線上有 $s-1$ 個點（$x=1,2,\dots,s-1$），同一條斜線照 x 由小到大排。(x, y) 在第 $s={x+y}$ 條，它前面的斜線是 $s=2,3,\dots,x+y-1$，點數加起來是

    $$\begin{aligned}&1+2+\cdots+(x+y-2)\\&=\frac{(x+y-2)(x+y-1)}{2}\end{aligned}$$

    （[3.1](#u3-1) 的「三個常用的和」），這就是前面那項；再加上自己在這條斜線上是第 x 個。例：${(2,3)}$ 在 ${x+y}=5$ 那條，前面 1＋2＋3 ＝ 6 個，它是第 2 個，$f=8$。

<div class="vq" data-qid="v-105-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q2.** 同樣是 ${N\times N}$ 到 $N$ 的一一對應，這次證明一個指定的公式。

<div class="en-q" markdown="1">

Let $N$ be the set of all positive integers. Show that the function ${f:N\times N\to N}$ defined by ${f(x,y)=2^{x-1}(2y-1)}$ is a bijection (one-one and onto).

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個正整數都可以唯一寫成「2 的次方 × 奇數」：${x-1}$ 是 2 的次方數，${2y-1}$ 是那個奇數。映成：任何正整數拆開就能反推 $x$、$y$；一對一：寫法唯一。

    **詳解**

    - 映成：任給 ${m\in N}$，把 $m$ 的因數 2 全部提出來：${m=2^a\cdot b}$，${a\ge0}$，$b$ 是奇數。令 ${x=a+1}$、${y=\frac{b+1}2}$（$b$ 是奇數，所以 $y$ 是正整數），就有 ${f(x,y)=m}$。
    - 一對一：設 ${2^{x-1}(2y-1)=2^{x'-1}(2y'-1)}$。如果 ${x\lt x'}$，兩邊除以 $2^{x-1}$，左邊 ${2y-1}$ 是奇數，右邊 ${2^{x'-x}(2y'-1)}$ 是偶數，矛盾；同理 ${x\gt x'}$ 也不行，所以 ${x=x'}$。約掉以後 ${2y-1=2y'-1}$，${y=y'}$。

    所以 $f$ 是一一對應。前幾個值：${f(1,1)=1}$、${f(2,1)=2}$、${f(1,2)=3}$、${f(3,1)=4}$、${f(1,3)=5}$、${f(2,2)=6}$。

    **答案**：每個正整數唯一寫成「2 的次方 × 奇數」，所以 ${f(x,y)=2^{x-1}(2y-1)}$ 是一一對應。

</div>

#### 觀念小考

<div class="mcq" data-ans="4" markdown="1">

**C-1.** 下面哪一個集合是**不可數**的？

1. 所有有理數
2. 所有有限長度的英文字串
3. $\mathbb Z\times\mathbb Z$
4. 所有無限長的 0／1 序列

??? quiz "看解析"
    **D**。無限長的 0／1 序列可以用對角線論證：假設排成一列，造一個第 i 位跟第 i 個序列相反的序列，它不在表上。A、B、C 都能排成一列：B 先排長度 1、再排長度 2……；C 跟 $\mathbb N\times\mathbb N$ 一樣沿斜線排。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 用 $f(x,y)=2^{x-1}(2y-1)$，哪一個 (x, y) 會對到 96？

1. (5, 3)
2. (6, 2)
3. (3, 6)
4. (2, 12)

??? quiz "看解析"
    **B**。$96=2^5\times3$：2 的次方是 5 → $x=6$；奇數部分 3 是第 2 個奇數 → $y=2$。驗算 $2^5\times3=96$ ✓。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** 證明 $\mathbb Z$ 可數時，為什麼不能「先排 1、2、3、…，再排 0、−1、−2、…」？

1. 因為負數比正數多
2. 因為 0 不是正整數
3. 因為正數排不完，0 和負數永遠不會被排到某個有限的位置
4. 因為這樣不是一對一

??? quiz "看解析"
    **C**。可數的意思是每個元素都在第 n 個（n 是有限的數）。正數有無限多個，排在它們後面的 0 沒有對應的位置。要交錯著排：0、1、−1、2、−2、……

</div>

**W-1.** 寫出一個 bijection $g:\mathbb N\to\mathbb Z$（$\mathbb N=\{1,2,3,\dots\}$），並說明為什麼是一對一、映成。

??? quiz "看參考答案"
    $$g(n)=\begin{cases}\dfrac n2,& n\text{ 是偶數}\\[2mm] -\dfrac{n-1}{2},& n\text{ 是奇數}\end{cases}$$

    $g(1)=0$、$g(2)=1$、$g(3)=-1$、$g(4)=2$、$g(5)=-2$……

    - **一對一**：偶數 n 對到正數，奇數 n 對到 0 和負數，兩邊不會撞。同一邊裡，$\frac n2$ 和 $-\frac{n-1}2$ 都是 n 的一次函數，不同的 n 得到不同的值。
    - **映成**：正整數 k 由 $n=2k$ 對到；0 和負整數 $-k$（$k\ge0$）由 $n=2k+1$ 對到。∎

### 7.8 觀念小考 {#u7-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** $|A|=4$ 上的反對稱關係有幾個？

1. $2^{16}$
2. $2^{10}$
3. $2^4\times3^6$
4. $3^{16}$

??? quiz "看解析"
    **C**（11664）。對角線 4 格各自可勾可不勾：$2^4$；非對角的 $\binom42=6$ 對，每對 3 種（都不勾、只勾一格、只勾另一格）：$3^6$。B 是對稱關係的個數 $2^{4+6}$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** $|A|=4$ 上「反身而且對稱」的關係有幾個？

1. 64
2. 1024
3. 4096
4. 16

??? quiz "看解析"
    **A**。對角線全部固定要勾，只剩 $\binom42=6$ 對可以選勾或不勾：$2^6=64$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** $p\to q$ 什麼時候是假的？

1. $p$ 假、$q$ 真
2. $p$、$q$ 都假
3. $p$、$q$ 都真
4. $p$ 真、$q$ 假

??? quiz "看解析"
    **D**。只有「前提成立、結論不成立」才違反了「若 $p$ 則 $q$」。$p$ 是假的時候，不管 $q$ 怎樣都算真。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 「若 $n^2$ 是偶數，則 $n$ 是偶數」的對偶（contrapositive）是？

1. 若 $n$ 是偶數，則 $n^2$ 是偶數
2. 若 $n$ 是奇數，則 $n^2$ 是奇數
3. 若 $n^2$ 是奇數，則 $n$ 是奇數
4. $n^2$ 是偶數而且 $n$ 是奇數

??? quiz "看解析"
    **B**。對偶是「結論的否定 → 前提的否定」，跟原命題等價，所以證明原題時常改證「奇數的平方是奇數」。A 是逆命題、C 是否命題，D 是原命題的否定。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** $f:\{1,2,3\}\to\{a,b,c,d\}$，一對一的函數有幾個？

1. 64
2. 81
3. 24
4. 36

??? quiz "看解析"
    **C**。$4\times3\times2=24$：1 有 4 個地方去，2 剩 3 個，3 剩 2 個。A 是全部的函數 $4^3$。這裡不可能映成：3 個元素蓋不滿 4 個。

</div>

**W-1.** $|A|=3$ 上，同時是「反身」和「反對稱」的關係有幾個？寫出怎麼數。

??? quiz "看參考答案"
    - **對角線（1 種）**：反身規定 (1,1)、(2,2)、(3,3) 都要勾，沒有選擇。
    - **每一對（3 種）**：$\{(1,2),(2,1)\}$、$\{(1,3),(3,1)\}$、$\{(2,3),(3,2)\}$ 三對，反對稱規定每對最多勾一格：都不勾、只勾前面、只勾後面。

    共 $1\times3^3=$ **27** 個。我用程式把 $2^9=512$ 個關係全部檢查過，剛好 27 個。

**W-2.** 整數上的運算 $f(x,y)=x+y-xy$ 有沒有交換律、結合律？成立的要證明。

??? quiz "看參考答案"
    **交換律成立**：$f(y,x)=y+x-yx=f(x,y)$。

    **結合律成立**：

    $$\begin{aligned}&f(f(x,y),z)\\&=(x+y-xy)+z\\&\quad-(x+y-xy)z\\&=x+y+z-xy\\&\quad-xz-yz+xyz\end{aligned}$$

    這個式子對 $x,y,z$ 完全對稱，所以 $f(x,f(y,z))$ 展開也一樣。

    **更快的看法**：$1-f(x,y)=1-x-y+xy=(1-x)(1-y)$，$f$ 其實是把 $1-x$ 和 $1-y$ 相乘，乘法有交換律、結合律，$f$ 也就有。

### 7.9 換數字練習 {#u7-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：某種關係有幾個

**做法**：數獨立的選擇單位：對角線每一格、每一對 $(i,j),(j,i)$，看每個單位有幾種選法再相乘（[7.1](#u7-1)）。

**P-1.** $|A|=4$ 上的反身關係有幾個？

??? quiz "看完整解答"
    - **對角線 4 格固定要勾**，其他 $16-4=12$ 格自由。
    - **答案**：$2^{12}=$ **4096**。


**P-2.** $|A|=4$ 上的對稱關係有幾個？

??? quiz "看完整解答"
    - **自由單位**：對角線 4 格 ＋ $\binom42=6$ 對（每對綁在一起），共 10 個。
    - **答案**：$2^{10}=$ **1024**。


**P-3.** $|A|=5$ 上「反身而且對稱」的關係有幾個？

??? quiz "看完整解答"
    - **對角線全部固定要勾**，只剩 $\binom52=10$ 對可以選。
    - **答案**：$2^{10}=$ **1024**。


**P-4.** $|A|=3$ 上的反對稱關係有幾個？

??? quiz "看完整解答"
    - **對角線 3 格**：各自可勾可不勾，$2^3$。
    - **3 對**：每對 3 種（都不勾、只勾一格、只勾另一格），$3^3$。
    - **答案**：$2^3\times3^3=$ **216**。


**P-5.** $|A|=4$ 上「反身而且反對稱」的關係有幾個？

??? quiz "看完整解答"
    - **對角線固定要勾**：1 種。
    - **6 對**：每對 3 種，$3^6$。
    - **答案**：**729**。


**P-6.** $|A|=4$ 上「對稱而且反對稱」的關係有幾個？

??? quiz "看完整解答"
    - **非對角的格子都不能勾**：勾了 $(i,j)$，對稱要求也勾 $(j,i)$，反對稱又不允許兩個都勾。
    - **只剩對角線 4 格自由**：$2^4=$ **16**。


### 7.10 考古題變化題 {#u7-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [113 Q7](#ex-113-q7)・換數字）$|A|=5$，$A$ 上恰好含 4 個有序對的對稱關係有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：集合變小、有序對的個數換成 4；拆法要重新列，別漏掉「全部用對角線」的情況。
    - **先分清楚兩種格子**：對角線 $(i,i)$ 有 5 格，每格算 1 個有序對；非對角的 $\{i,j\}$ 有 $\binom52=10$ 對，對稱關係要選就是 $(i,j),(j,i)$ 一起選，算 2 個。
    - **4 的拆法**：
        - 4 個對角：$\binom54=5$
        - 2 個對角 ＋ 1 對：$\binom52\binom{10}1=10\times10=100$
        - 0 個對角 ＋ 2 對：$\binom{10}{2}=45$
    - **答案**：$5+100+45=$ **150**。

    我用程式把所有對稱關係列出來數過，答案一樣。


**考古變化 2.**（改自 [111 Q3](#ex-111-q3)・換數字）$n=360$ 的正因數集合上，「$x$ 整除 $y$」的有序對 $(x,y)$ 有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 $6680=2^3\times5\times167$；這題 $360=2^3\times3^2\times5$，多了一個二次方的質數。
    - **拆成每個質數**：$x\mid y$ 等於每個質數的次方都是 $x$ 的 $\le$ $y$ 的。
    - **每個質數各自數**：指數上限 $e$ 的質數，$(a,a')$ 滿足 $0\le a\le a'\le e$ 有 $\binom{e+2}{2}$ 種。
        - 2（$e=3$）：$\binom52=10$
        - 3（$e=2$）：$\binom42=6$
        - 5（$e=1$）：$\binom32=3$
    - **答案**：$10\times6\times3=$ **180**。

    我用程式把 360 的 24 個因數兩兩檢查過，答案一樣。


**考古變化 3.**（改自 [115 A8](#ex-115-a8)・換條件）$A=\{1,\dots,8\}$，函數 $f:A\to A$ 滿足 $f^{-1}(\{2,4\})=\emptyset$、$f^{-1}(\{1,3\})=\{5,6,7\}$、$f^{-1}(\{8\})=\{8\}$。這樣的 $f$ 有幾個？

??? quiz "看完整解答"
    - **跟原題差在哪**：集合和條件都換了，但想法一樣：逆像說的是「誰會被送到這裡」，每個元素各自決定能去哪裡。
    - **5、6、7**：只能送到 1 或 3：$2^3=8$ 種。
    - **8**：$f^{-1}(\{8\})=\{8\}$，所以 8 一定送到 8：1 種。
    - **1、2、3、4**：不能送到 2、4（沒有人會被送去那裡）、不能送到 1、3（只有 5、6、7 會）、不能送到 8（只有 8 會），只剩 $\{5,6,7\}$：$3^4=81$ 種。
    - **答案**：$8\times1\times81=$ **648**。

    我用程式列出所有符合條件的函數，逐一檢查三個逆像，剛好 648 個。


**考古變化 4.**（改自 [113 Q6](#ex-113-q6)・換函數）判斷 $f:\mathbb Z\times\mathbb Z\to\mathbb Z$ 是否有交換律、結合律：(a) $f(x,y)=x+y-3xy$ (b) $f(x,y)=x-y+xy$

??? quiz "看完整解答"
    - **跟原題差在哪**：原題兩個都不交換；這題 (a) 兩個性質**都成立**，要展開證明，不能只舉例。
    - **(a) 交換**：$x+y-3xy$ 把 $x,y$ 對調完全一樣，成立。
    - **(a) 結合**：展開兩邊——
        - $f(f(x,y),z)=(x+y-3xy)+z-3(x+y-3xy)z=x+y+z-3xy-3xz-3yz+9xyz$
        - $f(x,f(y,z))=x+(y+z-3yz)-3x(y+z-3yz)=x+y+z-3xy-3xz-3yz+9xyz$
        - 兩邊相同，成立。
    - **(b) 不交換**：$f(1,0)=1$、$f(0,1)=-1$。
    - **(b) 不結合**：$f(f(0,0),1)=f(0,1)=-1$，但 $f(0,f(0,1))=f(0,-1)=0+1+0=1$。
    - **答案**：(a) 交換、結合都成立 (b) 都不成立。

    我用程式在 $-6$ 到 6 的範圍內把所有組合檢查過，結果一樣。


**考古變化 5.**（改自 [115 B2](#ex-115-b2)・換式子）寫出 $\neg p\leftrightarrow[(q\vee r)\to(p\wedge\neg r)]$ 的真值表，並說明它什麼時候為真。

??? quiz "看完整解答"
    - **跟原題差在哪**：式子換了，但做法一樣：先算中間欄，最後再做 $\leftrightarrow$。注意 $\to$ 只有「前真後假」時是假的。
    - **真值表**：

        | $p$ | $q$ | $r$ | $q\vee r$ | $p\wedge\neg r$ | $[\cdots]$ | 結果 |
        |---|---|---|---|---|---|---|
        | T | T | T | T | F | F | T |
        | T | T | F | T | T | T | F |
        | T | F | T | T | F | F | T |
        | T | F | F | F | T | T | F |
        | F | T | T | T | F | F | F |
        | F | T | F | T | F | F | F |
        | F | F | T | T | F | F | F |
        | F | F | F | F | F | T | T |

    - **什麼時候為真**：$(p,q,r)=$ (T,T,T)、(T,F,T)、(F,F,F)，共 3 種。

    我用程式把 8 種情況都算過，答案一樣。


**考古變化 6.**（改自 [114 Q2](#ex-114-q2)・反過來問）原題用良序原理證明數學歸納法。反過來，用（強）數學歸納法證明良序原理：$\mathbb Z^+$ 的每個非空子集合都有最小元素。

??? quiz "看完整解答"
    - **跟原題差在哪**：方向反過來。原題假設良序原理成立；這題只能用歸納法。兩題合起來，說明這兩個原理等價。
    - **反證**：假設 $S\subseteq\mathbb Z^+$ 不是空的，但沒有最小元素。
    - **要證的敘述**：$P(n)$：「$1,2,\dots,n$ 都不在 $S$ 裡」。
    - **基底**：如果 $1\in S$，1 就是 $S$ 的最小元素（沒有更小的正整數），矛盾。所以 $1\notin S$，$P(1)$ 成立。
    - **歸納步驟**：假設 $P(k)$ 成立（$1,\dots,k$ 都不在 $S$）。如果 $k+1\in S$，比它小的正整數都不在 $S$，$k+1$ 就是最小元素，矛盾。所以 $k+1\notin S$，$P(k+1)$ 成立。
    - **結論**：所有 $P(n)$ 都成立，也就是沒有任何正整數在 $S$ 裡，$S$ 是空集合，跟假設矛盾。∎


**考古變化 7.**（改自 [100 Q7(a)(b)](#ex-100-q7)・換關係）$S=\{1,\dots,30\}$，$x\sim y$ 若且唯若 $x=3^ky$（$k$ 是整數，可以是負的）。(a) 證明 $\sim$ 是等價關係 (b) 一共有幾個等價類？寫出元素超過一個的等價類。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題用 2 的次方，這題換成 3 的次方；等價類的代表元從「奇數部分」變成「拿掉所有因數 3 之後剩下的數」。
    - **(a)**：反身 $x=3^0x$；對稱 $x=3^ky\Rightarrow y=3^{-k}x$；遞移 $x=3^ky$、$y=3^lz\Rightarrow x=3^{k+l}z$。∎
    - **(b) 代表元**：每個數寫成 $3^a\cdot m$（$3\nmid m$），同一類的 $m$ 相同。1 到 30 裡不是 3 的倍數的有 $30-10=20$ 個，所以有 **20** 個等價類。
    - **元素超過一個的**：{1, 3, 9, 27}、{2, 6, 18}、{4, 12}、{5, 15}、{7, 21}、{8, 24}、{10, 30}。其他 13 類都只有一個元素（例如 {11}、{29}）。

    我用程式把 1 到 30 分好類，答案一樣。


**考古變化 8.**（改自 [104 Q2](#ex-104-q2)・反過來問）$A$ 有 7 個元素，$R$ 是 $A$ 上的等價關係。(a) $|R|$ 最少、最多各是多少？(b) 如果 $|R|=17$，$R$ 誘導的分割裡，各組的大小是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給分割求 $|R|$；這題反過來，給 $|R|$ 求分割的樣子。
    - **公式**：分割成大小 $a_1,\dots,a_k$ 的組，$|R|=a_1^2+\cdots+a_k^2$（每組內任兩個元素都有關係，包含自己跟自己）。
    - **(a)**：最少是每個元素自己一組，$1^2\times7=7$；最多是全部一組，$7^2=49$。
    - **(b)**：要找 $a_1+\cdots+a_k=7$ 而且 $a_1^2+\cdots+a_k^2=17$。
        - 有 4 的話，$16$ 加上剩下 3 個元素至少 $1+1+1$，超過 17，不行。
        - 試含 3 的：$3+2+2$ → $9+4+4=17$ ✓；$3+2+1+1$ → $15$；$3+3+1$ → $19$；$3+1+1+1+1$ → $13$。
        - 全部 $\le2$ 的：最多 $2+2+2+1$ → $13$，不夠。
    - **答案**：(a) 最少 **7**、最多 **49** (b) 只有一種：**3、2、2**。

    我用程式把 7 的所有分割列出來，平方和是 17 的只有 3＋2＋2。


**考古變化 9.**（改自 [104 Q1(a)](#ex-104-q1a)・延伸判斷）下面哪些是偏序？不是的話，說出哪個性質不成立。(a) $\mathbb Z$ 上的 $\le$ (b) $\mathbb Z$ 上的 $\lt$ (c) $\mathbb Z^+$ 上的整除 (d) $\mathbb Z-\{0\}$ 上的整除

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問定義；這題要拿定義（反身、反對稱、遞移）一個一個檢查。
    - **(a) 是**：$x\le x$；$x\le y$、$y\le x$ 推得 $x=y$；$\le$ 可以遞移。而且任兩個都能比，是全序。
    - **(b) 不是**：不反身，$x\lt x$ 不成立。
    - **(c) 是**：$x\mid x$；正整數 $x\mid y$、$y\mid x$ 推得 $x=y$；$x\mid y$、$y\mid z$ 推得 $x\mid z$。但不是全序（2 和 3 不能比）。
    - **(d) 不是**：反對稱不成立，$2\mid-2$ 而且 $-2\mid2$，但 $2\ne-2$。
    - **答案**：(a)、(c) 是偏序。

    我用程式在小範圍內把三個性質都檢查過，結果一樣。


**考古變化 10.**（改自 [102 Q7](#ex-102-q7)・換集合）72 的所有正因數，在整除關係下的 Hasse 圖有幾個頂點、幾條邊？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是子集合在 $\subseteq$ 下（每個元素選或不選）；這題是因數在整除下，指數可以是 0 到 $e$，不只兩種。
    - **頂點**：$72=2^3\times3^2$，因數 $2^a3^b$，$a$ 有 4 種、$b$ 有 3 種：$4\times3=12$ 個。
    - **邊**：Hasse 圖的邊連「多乘一個質數」的兩個因數（中間不能再插別的因數）。
        - 乘 2：$a$ 從 0、1、2 往上加 1（3 種），$b$ 任意（3 種）：$3\times3=9$ 條。
        - 乘 3：$b$ 從 0、1 往上加 1（2 種），$a$ 任意（4 種）：$2\times4=8$ 條。
    - **答案**：**12** 個頂點、**17** 條邊。圖畫出來是 $4\times3$ 的格子。

    我用程式列出所有「相除剛好是一個質數」的配對，答案一樣。


**考古變化 11.**（改自 [100 Q5](#ex-100-q5)・換式子）用卡諾圖化簡 $F(w,x,y,z)=\sum m(0,2,5,7,8,10,13,15)$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給乘積和的式子；這題直接給 minterm，要自己填卡諾圖，還會用到「四個角」這種不明顯的相鄰。
    - **填表**：把 8 個 minterm 填 1（列是 $wx$、行是 $yz$，都照 00、01、11、10 的順序）。
    - **找最大的方塊**：
        - $m(0,2,8,10)$：四個角，$x=0$、$z=0$ → $\bar x\bar z$。
        - $m(5,7,13,15)$：正中間的 $2\times2$，$x=1$、$z=1$ → $xz$。
    - **答案**：$F=$ **$\bar x\bar z+xz$**（也就是 $x$ 和 $z$ 相同，$\overline{x\oplus z}$）。$w$、$y$ 都沒用到。

    我用程式把 16 種輸入都代進去比對過，答案一樣。


**考古變化 12.**（改自 [105 Q2](#ex-105-q2)・換集合）證明 $\mathbb Z$（所有整數）和 $\mathbb Z^+$ 之間存在 bijection。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 $\mathbb N\times\mathbb N$ 對到 $\mathbb N$；這題是比較簡單的 $\mathbb Z$ 對到 $\mathbb Z^+$，但一樣要給公式、證明一對一和映成。
    - **想法**：正整數送到偶數，0 和負數送到奇數：$0,1,-1,2,-2,\dots$ 依序對到 $1,2,3,4,5,\dots$。
    - **公式**：$f(n)=2n$（$n\gt 0$）；$f(n)=-2n+1$（$n\le0$）。
    - **一對一**：兩個正數 $2m=2n$ ⇒ $m=n$；兩個非正數 $-2m+1=-2n+1$ ⇒ $m=n$；一正一非正的話，一個是偶數、一個是奇數，不可能相等。
    - **映成**：偶數 $2k$ 是 $f(k)$；奇數 $2k+1$（$k\ge0$）是 $f(-k)$。∎

    我用程式檢查過 $-500$ 到 500 的值都不重複，而且 1 到 1000 全部被對到。


### 單元 7 小考 {#u7-quiz}

**7-1.** $|A|=4$：反身關係、對稱關係、反身且對稱的關係各有幾個？

??? quiz "看答案"
    $4\times4$ 的表共 16 格。

    - **反身**：對角線 4 格一定要勾，剩 $16-4=12$ 格自由 → $2^{12}=$ **4096**
    - **對稱**：對角線 4 格 ＋ 上三角 $\binom42=6$ 格（下三角跟著上三角）＝ 10 個自由單位 → $2^{10}=$ **1024**
    - **反身且對稱**：對角線固定，只剩上三角 6 格 → $2^6=$ **64**

**7-2.** 360 的正因數集合上，整除關係有幾個有序對？

??? quiz "看答案"
    $360=2^3\cdot3^2\cdot5^1$。$x\mid y$ ⇔ 每個質數的次方 $x$ 都不超過 $y$。

    - 2 的次方 $0\le a\le a'\le3$：$\binom{3+2}{2}=10$
    - 3 的次方 $0\le b\le b'\le2$：$\binom{2+2}{2}=6$
    - 5 的次方 $0\le c\le c'\le1$：$\binom{1+2}{2}=3$

    相乘 $10\times6\times3=$ **180**。

**7-3.** $f(x,y)=x+y-xy$ 在整數上是否交換、結合？

??? quiz "看答案"
    **交換**：$f(y,x)=y+x-yx=f(x,y)$ ✓。

    **結合**：兩邊都展開。

    - $f(f(x,y),z)=(x+y-xy)+z-(x+y-xy)z=x+y+z-xy-xz-yz+xyz$
    - $f(x,f(y,z))=x+(y+z-yz)-x(y+z-yz)=x+y+z-yz-xy-xz+xyz$

    兩式相同，所以**交換且結合**。（小技巧：$1-f(x,y)=(1-x)(1-y)$，乘法本來就交換又結合。）

**7-4.** $|A|=5$、$|B|=3$，onto 函數有幾個？

??? quiz "看答案"
    onto，用排容：

    - 全部函數 $3^5=243$
    - 扣掉某 1 個 $B$ 元素沒被用到：$\binom31\cdot2^5=96$
    - 加回某 2 個沒被用到：$\binom32\cdot1^5=3$

    $243-96+3=$ **150**。也等於 $3!\cdot S(5,3)=6\times25=150$ ✓。

## 單元 8：有限狀態機 {#u8}

!!! key "一句話重點"
    狀態代表「到目前為止，**為了判斷未來還需要記住什麼**」。辨識「以某字串結尾」的機器，狀態就是「目前末尾吻合了幾個字元」。

### 8.0 觀念課：機器只記住「需要記的事」 {#u8-0}

#### 比喻：自動販賣機

一瓶飲料 15 元，只收 5 元硬幣。販賣機不需要記住你投了哪幾枚硬幣，只需要記住「**目前投了多少錢**」：0、5、10 元三種狀態。投第三枚時就吐出飲料，然後回到 0 元。不管你是怎麼湊到 10 元的，接下來會發生的事都一樣，所以只要一個「10 元」狀態就夠了。

有限狀態機（FSM）就是這樣：**狀態 ＝ 為了判斷未來，需要記住的資訊**。

#### 做一台辨識「以 01 結尾」的機器

**第一步：需要記住什麼？** 要知道「最後兩個字元是不是 01」，只要記住「上一個字元是不是 0」。因為讀到新的字元 c 時，最後兩個字元就是「上一個字元」接上 c：上一個是 0、c 是 1，就剛好是 01。更早以前的字元都用不到。

**第二步：每種記憶一個狀態。**

- $s_0$：上一個字元不是 0（或還沒讀任何字元）
- $s_1$：上一個字元是 0

**第三步：寫轉移與輸出**（輸出 1 代表「讀到這裡為止，字串在語言裡」）。

| 狀態 | 讀 0 | 讀 1 |
|---|---|---|
| $s_0$ | → $s_1$ / 0 | → $s_0$ / 0 |
| $s_1$ | → $s_1$ / 0 | → $s_0$ / **1**（剛好讀到 01） |

**表格怎麼填**：讀完 c 以後，「上一個字元」就變成 c，所以下一個狀態只看 c：讀 0 一律到 $s_1$，讀 1 一律到 $s_0$。輸出只有「在 $s_1$（上一個是 0）讀到 1」這一格是 1。

畫成狀態圖，每條邊標「輸入／輸出」：

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="辨識「以 01 結尾」的機器：s0 讀 1 留在 s0、輸出 0；s0 讀 0 到 s1、輸出 0；s1 讀 0 留在 s1、輸出 0；s1 讀 1 回到 s0、輸出 1。">
<circle class="box" cx="110" cy="110" r="20"/>
<text x="110" y="110" text-anchor="middle" dominant-baseline="central" class="mono">s0</text>
<line class="arw" x1="60" y1="110" x2="81.0" y2="110.0"/>
<polygon class="ah" points="89.0,110.0 81.0,114.5 81.0,105.5"/>
<circle class="box" cx="250" cy="110" r="20"/>
<text x="250" y="110" text-anchor="middle" dominant-baseline="central" class="mono">s1</text>
<path class="arw" d="M101,92 Q110,40 117.8,85.1"/>
<polygon class="ah" points="119.0,92.0 113.9,85.8 121.7,84.4"/>
<rect x="94" y="51.5" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="110" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">1/0</text>
<path class="arw" d="M241,92 Q250,40 257.8,85.1"/>
<polygon class="ah" points="259.0,92.0 253.9,85.8 261.7,84.4"/>
<rect x="234" y="51.5" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="250" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
<path class="arw" d="M128.89,100.825 Q180,76 223.9,97.3"/>
<polygon class="ah" points="231.1,100.8 221.9,101.4 225.9,93.3"/>
<rect x="164" y="79.9125" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="180" y="88.4125" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
<path class="arw-a" d="M231.11,119.175 Q180,144 136.1,122.7"/>
<polygon class="ah-a" points="128.9,119.2 138.1,118.6 134.1,126.7"/>
<rect x="164" y="123.087" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="180" y="131.587" text-anchor="middle" dominant-baseline="central" class="sm mono ta">1/1</text>
<text x="110" y="166" text-anchor="middle" dominant-baseline="central" class="sm">上一個不是 0</text>
<text x="250" y="166" text-anchor="middle" dominant-baseline="central" class="sm">上一個是 0</text>
</svg>
<figcaption>只有 s1 讀到 1 的那條邊輸出 1：上一個是 0、這一個是 1，剛好是 01</figcaption>
</figure>

**第四步：用字串驗證。** 讀 1001：

| 讀入 | 1 | 0 | 0 | 1 |
|---|---|---|---|---|
| 狀態變化 | $s_0\to s_0$ | $s_0\to s_1$ | $s_1\to s_1$ | $s_1\to s_0$ |
| 輸出 | 0 | 0 | 0 | 1 |

最後輸出 1，1001 以 01 結尾 ✓。

!!! trap "常卡住的地方"
    - 狀態數不是越多越好。先問「需要記住什麼」，記憶相同的情況就是同一個狀態。
    - 題目的語言先**用中文翻譯一遍**（例如「結尾是 11 或 01」＝「長度至少 2 且最後是 1」），常常會發現比看起來簡單。

#### 字串有重疊時：讀完要退回哪裡？

辨識「以 101 結尾」，狀態是「末尾吻合了 101 的前幾個字」。關鍵在**讀完 101 之後**：最後那個 1 剛好又是下一個 101 的開頭，所以不是回到 $s_0$，而是回到 $s_1$。

<figure class="fig">
<svg viewBox="0 0 360 204" role="img" aria-label="辨識「以 101 結尾」的機器，狀態是末尾吻合了 101 的前幾個字。s0 沒有吻合、s1 吻合 1、s2 吻合 10。s2 讀 1 輸出 1，而且剛讀到的 1 又是下一個 101 的開頭，所以回到 s1；s2 讀 0 回到 s0。">
<circle class="box" cx="60" cy="104" r="20"/>
<text x="60" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s0</text>
<circle class="box" cx="180" cy="104" r="20"/>
<text x="180" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s1</text>
<circle class="box" cx="300" cy="104" r="20"/>
<text x="300" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s2</text>
<line class="arw" x1="60" y1="154" x2="60.0" y2="133.0"/>
<polygon class="ah" points="60.0,125.0 64.5,133.0 55.5,133.0"/>
<path class="arw" d="M51,86 Q60,34 67.8,79.1"/>
<polygon class="ah" points="69.0,86.0 63.9,79.8 71.7,78.4"/>
<rect x="44" y="45.5" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="60" y="54" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
<path class="arw" d="M171,86 Q180,34 187.8,79.1"/>
<polygon class="ah" points="189.0,86.0 183.9,79.8 191.7,78.4"/>
<rect x="164" y="45.5" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="180" y="54" text-anchor="middle" dominant-baseline="central" class="sm mono">1/0</text>
<path class="arw" d="M79.7164,96.7707 Q120,82 152.8,94.0"/>
<polygon class="ah" points="160.3,96.8 151.2,98.2 154.3,89.8"/>
<rect x="104" y="80.8853" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="120" y="89.3853" text-anchor="middle" dominant-baseline="central" class="sm mono">1/0</text>
<path class="arw" d="M199.716,96.7707 Q240,82 272.8,94.0"/>
<polygon class="ah" points="280.3,96.8 271.2,98.2 274.3,89.8"/>
<rect x="224" y="80.8853" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="240" y="89.3853" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
<path class="arw-a" d="M280.284,111.229 Q240,126 207.2,114.0"/>
<polygon class="ah-a" points="199.7,111.2 208.8,109.8 205.7,118.2"/>
<rect x="224" y="110.115" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="240" y="118.615" text-anchor="middle" dominant-baseline="central" class="sm mono ta">1/1</text>
<path class="arw" d="M281.861,114.581 Q180,174 85.0,118.6"/>
<polygon class="ah" points="78.1,114.6 87.3,114.7 82.8,122.5"/>
<rect x="164" y="135.791" width="32" height="17" rx="3" style="fill:var(--card)"/>
<text x="180" y="144.291" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
<text x="180" y="192" text-anchor="middle" dominant-baseline="central" class="sm">末尾吻合：s0 沒有　s1「1」　s2「10」</text>
</svg>
<figcaption>s2 讀到 1 時輸出 1，但不回到起點：剛讀的 1 已經是下一個 101 的第一個字</figcaption>
</figure>

**退回規則**：吻合失敗（或剛好吻合完）時，看「目前讀到的末尾」，找出**最長的、同時也是 101 開頭**的那一段，退回那個狀態。例如在 $s_2$（末尾 10）讀 0，末尾變成 100，沒有任何一段是 101 的開頭 → $s_0$。

六條邊全部用這個規則算一次（「接上新字」＝目前吻合的部分再接上讀到的字）：

| 目前狀態 | 讀 | 接上新字 | 最長、又是 101 開頭的末尾 | 下一個／輸出 |
|---|---|---|---|---|
| $s_0$（沒有） | 0 | 0 | 沒有 | $s_0$ / 0 |
| $s_0$ | 1 | 1 | 1 | $s_1$ / 0 |
| $s_1$（1） | 0 | 10 | 10 | $s_2$ / 0 |
| $s_1$ | 1 | 11 | 1 | $s_1$ / 0 |
| $s_2$（10） | 0 | 100 | 沒有 | $s_0$ / 0 |
| $s_2$ | 1 | 101 | 1 | $s_1$ / **1** |

最後一列：讀完一整個 101，輸出 1；下一個狀態要找「比 101 短、又是開頭」的末尾，就是最後那個 1，所以回到 $s_1$。第四列也常錯：11 不是開頭，但它最後的 1 是，所以留在 $s_1$，不是回 $s_0$。

讀 10101：$s_0\to s_1\to s_2\to s_1$（輸出 1）$\to s_2\to s_1$（輸出 1），輸出 **00101**：第 3 個字和第 5 個字都剛好讀完一個 101。我用程式把長度 10 以內的所有字串都跑過，輸出全部正確。

!!! key "FSM 題怎麼做"
    1. **先翻譯語言**：把集合的寫法翻成一句話（例如「結尾是 11 或 01」＝「長度至少 2、最後是 1」）。
    2. **決定要記什麼**：每一種「需要記住的情況」是一個狀態；「以某字串結尾」就記「末尾吻合了前幾個字」。
    3. **每個狀態、每個輸入都要有一條邊**，寫上「輸入／輸出」。吻合失敗時，退回「末尾裡最長、又是開頭的那一段」。
    4. **拿幾個字串驗證**：包含會重疊的（例如 10101）和很短的（一個字）。

    名詞對照：finite state machine（有限狀態機）、transition（轉移）、Mealy／Moore machine、accepting state（接受狀態）。

!!! read "還不懂？看別人怎麼講"
    - **中文投影片**：中山資工編譯器課程的 [FSM 投影片](https://db.cse.nsysu.edu.tw/~changyi/slides/compiler-en/teacher/FSM.pdf)。它用「接受狀態」（雙圈）表示字串被接受，Grimaldi 和中山考題則用「輸出 1」表示，寫法不同，但**狀態要記住什麼**的設計方法完全一樣。
    - **中文筆記**：〈[DFA 確定有限自動機](https://shihlonchen.gitbooks.io/automata/content/dfa.html)〉：轉移表的寫法。

#### 換你試試

**T-1.** 畫出辨識「以 11 結尾」的 FSM（輸入、輸出都是 {0,1}）。

??? quiz "看答案"
    要記住「末尾連續幾個 1」：0 個（$s_0$）、1 個（$s_1$）、至少 2 個（$s_2$）。
    $s_0$：0→$s_0$/0、1→$s_1$/0；$s_1$：0→$s_0$/0、1→$s_2$/1；$s_2$：0→$s_0$/0、1→$s_2$/1。

**T-2.** 用 T-1 的機器讀 0110，輸出是什麼？

??? quiz "看答案"
    $s_0\to s_0\to s_1\to s_2\to s_0$，輸出 0010。讀到 011 時輸出 1，最後的 0 讓它回到 $s_0$。

### 8.1 考古題與重點整理 {#u8-1}

Grimaldi 的 FSM 是 Mealy 型：每條邊標「輸入／輸出」，輸出 1 代表**讀完這個字元時，到目前為止的字串屬於該語言**。

| | Mealy | Moore |
|---|---|---|
| 輸出跟著什麼 | 轉移（目前狀態 ＋ 這次的輸入），寫在邊上 | 狀態，寫在圓圈裡 |
| 辨識字串時 | 讀最後一個字的那條邊輸出 1 | 停在接受狀態（雙圈）就算接受 |
| 狀態數 | 通常比較少 | 可能多一些（輸出不同的狀態要分開） |

中山考題（Grimaldi 的寫法）用 Mealy；編譯器、自動機課本常用接受狀態（DFA）。兩種設計狀態的方法一樣。

**例：Moore 為什麼要多一個狀態**。同樣辨識「以 01 結尾」，Mealy 只要 2 個狀態（8.0 的圖），輸出 1 寫在「$s_1$ 讀 1」那條邊上。Moore 的輸出寫在狀態裡，「剛讀完 01」（要輸出 1）和「上一個是 1，但不是剛讀完 01」（要輸出 0）就得分成兩個狀態：

| Moore 狀態 | 意義 | 輸出 | 讀 0 | 讀 1 |
|---|---|---|---|---|
| $A$（起始） | 上一個不是 0，也不是剛讀完 01 | 0 | $B$ | $A$ |
| $B$ | 上一個是 0 | 0 | $B$ | $C$ |
| $C$ | 剛讀完 01 | **1** | $B$ | $A$ |

讀 1001：$A\to A\to B\to B\to C$，每讀一個字後所在狀態的輸出是 0、0、0、1，跟 Mealy 一樣，只是多了一個狀態。

<div id="ex-111-q2"></div>

!!! example "111 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. [10%] Construct a state diagram for a finite state machine with $I=O=\{0,1\}$ that recognizes all strings in the language $\{0,1\}^*\{11\}\cup\{0,1\}^*\{01\}$.

    </div>

    **這題在問什麼**　畫出一台有限狀態機（finite state machine）的狀態圖（state diagram）。輸入和輸出都只有 0、1（$I=O=\{0,1\}$）。「辨識（recognize）語言」的意思是：機器每讀一個字元就輸出一次，到目前為止讀到的字串在語言裡就輸出 1，不在就輸出 0（Mealy 型，輸出寫在邊上，見 [8.1](#u8-1) 開頭）。

    語言的寫法：$\{0,1\}^*$ 是任意長度（可以是空字串）的 0/1 字串，$\{0,1\}^*\{11\}$ 是「任意字串後面接 11」，也就是以 11 結尾的字串；$\cup$ 是聯集。所以要辨識的是「以 11 或 01 結尾」的字串。例：101、0011 在語言裡；10、1 不在（1 只有一個字，沒有「結尾兩個字」）。

    **怎麼解**

    1. 先把語言化簡成一句話：以 11 或 01 結尾，就是「長度至少 2、最後一個字是 1」。
    2. 想清楚每讀一個字元、要決定輸出時，需要記住什麼（[8.0](#u8-0) 的方法），每種要記的事一個狀態。
    3. 寫出轉移表（每個狀態讀 0、讀 1 各到哪裡、輸出什麼），再畫成圖。

    **詳解**　**先化簡語言**：結尾是 11 或 01 ＝ 長度至少 2 且最後一位是 1（倒數第二位是 1 或 0 都可以，等於沒有限制，只要有倒數第二位就好）。

    需要記住的只有「是否已經讀過至少一個字元」：讀到一個字元 x 時，要輸出 1，必須「x 是 1」而且「長度至少 2，也就是 x 之前讀過字元」。x 是當下讀到的，不用記，所以狀態只要記後面那件事。

    | 狀態 | 意義 | 輸入 0 | 輸入 1 |
    |---|---|---|---|
    | $s_0$（起始） | 還沒讀任何字元 | → $s_1$ / 0 | → $s_1$ / 0 |
    | $s_1$ | 讀過至少一個字元 | → $s_1$ / 0 | → $s_1$ / **1** |

    畫圖時就把這張表畫成兩個圓圈和四條邊。

<div class="vq" data-qid="v-111-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q2.** 同樣是辨識「結尾」的有限狀態機，換成最後兩個字元不一樣。

<div class="en-q" markdown="1">

Construct a state diagram for a finite state machine with ${I=O=\{0,1\}}$ that recognizes all strings in the language ${\{0,1\}^*\{01\}\cup\{0,1\}^*\{10\}}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　這個語言就是「長度至少 2，而且最後兩個字元不一樣」。機器只要記住三種情況：還沒讀、上一個讀的是 0、上一個讀的是 1；讀到跟上一個不一樣的字元就輸出 1。

    **詳解**　三個狀態：$s_0$（起始，還沒讀）、$s_1$（上一個字元是 0）、$s_2$（上一個字元是 1）。

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $s_0$ | 到 $s_1$，輸出 0 | 到 $s_2$，輸出 0 |
    | $s_1$ | 到 $s_1$，輸出 0 | 到 $s_2$，輸出 1 |
    | $s_2$ | 到 $s_1$，輸出 1 | 到 $s_2$，輸出 0 |

    畫圖時每條邊標「輸入/輸出」，例如 $s_1$ 到 $s_2$ 的邊標 1/1。檢查：讀 0110，依序經過 $s_1$、$s_2$、$s_2$、$s_1$，最後一步輸出 1（以 10 結尾）。

    **答案**：3 個狀態，轉移和輸出如上表。

</div>

<div id="ex-114-q5"></div>

!!! example "114 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. [10%] Construct a state diagram for a finite state machine with $I=O=\{0,1\}$ that recognizes all strings in the language $\{0,0\}^*\{1,0\}$U$\{0,1\}^*\{00\}$.

    </div>

    **這題在問什麼**　跟 [111 Q2](#ex-111-q2) 同一種題目：畫一台 $I=O=\{0,1\}$ 的有限狀態機的狀態圖，每讀一個字元輸出一次，讀到目前為止的字串在語言裡就輸出 1。原題的 U 是聯集 $\cup$。

    難的是讀懂語言。花括號裡用逗號隔開的是集合的元素：

    - $\{0,0\}$ 把 0 列了兩次，集合裡重複的元素只算一個，所以就是 $\{0\}$；$\{0,0\}^*$ 是「若干個 0」（可以是 0 個）。
    - $\{1,0\}$ 有兩個元素，都是一個字的字串：1 和 0。所以 $\{0,0\}^*\{1,0\}$ 是「若干個 0，後面再接一個 1 或 0」。
    - $\{0,1\}^*\{00\}$ 是以 00 結尾的字串。

    例：0001、000、1100、0、1 在語言裡；10、101 不在。

    **怎麼解**

    1. 把語言翻成白話：「$0^k1$（若干個 0 再一個 1）」、「全部是 0（至少一個）」、「以 00 結尾」三種之一。
    2. 照字面一步一步記，列出需要的狀態，寫轉移表。
    3. 把「以後的反應完全一樣」的狀態合併，化成最少的狀態再畫圖。

    **詳解**　**先讀懂語言**：$\{0,0\}$ 這個集合其實只有一個元素 0，所以 $\{0,0\}^*\{1,0\}$ 是「若干個 0 再接一個 0 或 1」，也就是 $0^k1$ 或 $0^{k+1}$。另一半是「以 00 結尾」。

    （如果你認為題目本意是 $\{00\}^*\{10\}$，要在答案開頭寫出你的解讀，再照那個解讀設計。）

    照字面意思一步一步記，可以用這 7 個狀態：$s_0$ 起始、$s_A$ 目前全是 0（長度 1）、$s_B$ 目前全是 0（長度 ≥2）、$s_C$ 剛好是 $0^k1$、$s_D$ 已離開前綴、末尾是 0、$s_E$ 已離開前綴、末尾是 00、$s_F$ 已離開前綴、末尾是 1。每次轉移後輸出 1 的條件是：落在 $s_A,s_B,s_C$ 或 $s_E$。

    | 狀態 | 輸入 0 | 輸入 1 |
    |---|---|---|
    | $s_0$ | $s_A$/1 | $s_C$/1 |
    | $s_A$ | $s_B$/1 | $s_C$/1 |
    | $s_B$ | $s_B$/1 | $s_C$/1 |
    | $s_C$ | $s_D$/0 | $s_F$/0 |
    | $s_D$ | $s_E$/1 | $s_F$/0 |
    | $s_E$ | $s_E$/1 | $s_F$/0 |
    | $s_F$ | $s_D$/0 | $s_F$/0 |

    **還可以再化簡**：Mealy 機器的輸出寫在邊上。幾個狀態如果「讀到同一個字元時，輸出一樣，而且下一個狀態落在同一組」，它們對以後的反應就完全一樣，可以合併成一個。把上表分成三組：$s_0,s_A,s_B$（讀過的全部是 0）、$s_C,s_F$（出現過 1、最後一個字是 1）、$s_D,s_E$（出現過 1、最後一個字是 0），逐組檢查：

    - **第一組**：讀 0 都輸出 1、到 $s_A$ 或 $s_B$（還在第一組）；讀 1 都輸出 1、到 $s_C$（第二組）。
    - **第二組**：讀 0 都輸出 0、到 $s_D$（第三組）；讀 1 都輸出 0、到 $s_F$（第二組）。
    - **第三組**：讀 0 都輸出 1、到 $s_E$（第三組）；讀 1 都輸出 0、到 $s_F$（第二組）。

    三組都通過，各自合併，最少只要 3 個狀態：

    | 狀態 | 意義 | 輸入 0 | 輸入 1 |
    |---|---|---|---|
    | $q_0$（起始） | 讀過的全部是 0（包含還沒讀） | $q_0$/1 | $q_1$/1 |
    | $q_1$ | 出現過 1，最後一個字是 1 | $q_2$/0 | $q_1$/0 |
    | $q_2$ | 出現過 1，最後一個字是 0 | $q_2$/1 | $q_1$/0 |

    題目沒有要求最少狀態，寫 7 個的版本也對；但狀態越少，畫圖越不容易出錯。

<div class="vq" data-qid="v-114-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q5.** 同樣是「某種開頭的字串」聯集「某種結尾」的語言，化簡後只要 3 個狀態。

<div class="en-q" markdown="1">

Construct a state diagram for a finite state machine with ${I=O=\{0,1\}}$ that recognizes all strings in the language ${\{1\}^*\{0\}\cup\{0,1\}^*\{00\}}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　語言是「前面全是 1、最後一個是 0」（$1^k0$），或「以 00 結尾」。先想機器要記什麼：目前讀到的是不是全部是 1、最後一個字元是 0 還是 1。再把「之後的輸出完全一樣」的狀態合併。

    **詳解**

    - $s_0$：起始，或目前讀到的全是 1。讀 0 變成 $1^k0$，在語言裡，輸出 1，到 $s_1$；讀 1 還是全是 1，輸出 0，留在 $s_0$。
    - $s_1$：最後一個字元是 0。讀 0 就以 00 結尾，輸出 1，留在 $s_1$；讀 1 輸出 0，到 $s_2$。
    - $s_2$：最後一個字元是 1，而且前面出現過 0。讀 0 結尾是 10，前面也不全是 1，輸出 0，到 $s_1$；讀 1 輸出 0，留在 $s_2$。

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $s_0$ | 到 $s_1$，輸出 1 | 到 $s_0$，輸出 0 |
    | $s_1$ | 到 $s_1$，輸出 1 | 到 $s_2$，輸出 0 |
    | $s_2$ | 到 $s_1$，輸出 0 | 到 $s_2$，輸出 0 |

    「$1^k0$」和「……10」、「……00」可以共用 $s_1$：這幾種字串之後不管再讀什麼，輸出都一樣（再讀 0 就以 00 結尾、輸出 1；再讀 1 輸出 0）。$s_0$ 和 $s_2$ 不能合併：讀 0 時 $s_0$ 輸出 1、$s_2$ 輸出 0。

    **答案**：3 個狀態，轉移和輸出如上表。

</div>

#### 化成最少狀態：一次一次分組

[114 Q5](#ex-114-q5) 用「以後的反應完全一樣就合併」化簡。這裡把它整理成一個固定的步驟，照做一定會停，而且停下來就是最少的狀態數（課本的 $P_1,P_2,\dots$ 分組法）。

兩個狀態**等價**：從它們出發，讀**任何**輸入字串，輸出的字串都一樣。等價的狀態可以合併成一個。

1. **$P_1$**：照「讀每個字元時的輸出」分組。Mealy 機器就看狀態表的輸出：讀 0 的輸出、讀 1 的輸出都一樣的，放同一組。
2. **$P_{k+1}$**：在 $P_k$ 的每一組裡，再看「讀每個字元，下一個狀態落在 $P_k$ 的哪一組」。落點完全一樣的才留在同一組，不一樣的拆開。
3. 某一次分組跟上一次一樣（沒有任何一組被拆開），就停。最後每一組合併成一個狀態。

**為什麼這樣對**：$P_k$ 的同一組，代表「讀任何長度不超過 $k$ 的字串，輸出都一樣」。分組不再變，表示再長的字串也分不出它們，它們就等價。狀態只有有限個，每一輪至少拆開一組，不然就停了，所以一定會停。

**例子**：下面這台 Mealy 機器（輸入 0、1），格子裡寫「下一個狀態／輸出」：

| 狀態 | 讀 0 | 讀 1 |
|---|---|---|
| $A$（起始） | $B$/0 | $A$/0 |
| $B$ | $B$/0 | $C$/1 |
| $C$ | $D$/0 | $A$/0 |
| $D$ | $D$/0 | $C$/1 |

- **$P_1$**：輸出是（0, 0）的有 $A,C$；（0, 1）的有 $B,D$。所以 $P_1$ 分成 $\{A,C\}$、$\{B,D\}$ 兩組。
- **$P_2$**：$A$ 讀 0 到 $B$（第二組）、讀 1 到 $A$（第一組）；$C$ 讀 0 到 $D$（第二組）、讀 1 到 $A$（第一組），落點一樣，不拆。$B$ 讀 0 到 $B$、讀 1 到 $C$；$D$ 讀 0 到 $D$、讀 1 到 $C$，落點都是（第二組、第一組），也不拆。
- $P_2$ 跟 $P_1$ 一樣，停。$A,C$ 合併、$B,D$ 合併，只剩 2 個狀態。

這台機器辨識的是「以 01 結尾」，合併以後就是 [8.0](#u8-0) 那台 2 個狀態的機器。

<div id="ex-103-q4"></div>

!!! example "103 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. [10%] Let $I=\{0,1\}$ be the input alphabet and $O=\{0,1\}$ be the output aplphabet of a finite state machine that recognizes all strings in the language $\{0,1\}^*\{01\}\{0,1\}^+$. Please draw a state diagram for the finite state machine after minimization.

    </div>

    **這題在問什麼**　輸入、輸出都是 $\{0,1\}$ 的有限狀態機（aplphabet 是 alphabet 的筆誤），辨識語言 $\{0,1\}^*\{01\}\{0,1\}^+$。要畫出**化成最少狀態以後**（after minimization）的狀態圖。

    讀語言：先是 $\{0,1\}^*$（任意字串，可以是空的），接著 01，最後接 $\{0,1\}^+$（**至少一個**字元；$^+$ 和 $^*$ 的差別就是不能空）。所以語言是「出現過 01，而且那個 01 後面至少還有一個字元」。例：010、0111、1011 在語言裡；01、001 不在（01 後面沒有字元）；1110 也不在（沒有 01）。

    **怎麼解**

    1. 想清楚每讀一個字元要記住什麼：還沒讀到 0／讀過 0 但還沒有 01／已經出現 01。
    2. 寫轉移表：只有「已經出現 01」之後再讀到字元，才輸出 1。
    3. 用上面的分組法確認不能再少。

    **詳解**　狀態設計：

    | 狀態 | 意義 | 讀 0 | 讀 1 |
    |---|---|---|---|
    | $s_0$（起始） | 還沒讀到 0 | $s_1$/0 | $s_0$/0 |
    | $s_1$ | 讀過 0，還沒出現 01 | $s_1$/0 | $s_2$/0 |
    | $s_2$ | 01 已經出現過 | $s_2$/1 | $s_2$/1 |

    - $s_1$ 讀 1：剛剛湊出 01，但 01 後面還沒有字元，字串還不在語言裡，所以輸出 **0**，再到 $s_2$。
    - $s_2$：之後不管讀什麼，01 後面都有字元了，輸出 1。

    <figure class="fig">
    <svg viewBox="0 0 360 176" role="img" aria-label="辨識 {0,1}*{01}{0,1}+ 的最少狀態 Mealy 機器。s0 是起始狀態，讀 1 留在 s0、輸出 0，讀 0 到 s1、輸出 0；s1 讀 0 留在 s1、輸出 0，讀 1 到 s2、輸出 0；s2 讀 0 或 1 都留在 s2、輸出 1。">
    <polygon class="ah" points="50,104 41,109 41,99"/>
    <line class="arw" x1="22" y1="104" x2="41" y2="104"/>
    <polygon class="ah" points="79.4,86.3 73,78.3 82.7,76.6"/>
    <path class="arw" d="M60.6,86.3 Q70,32 77.9,77.5"/>
    <rect x="53.7" y="36.2" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="70" y="44.7" text-anchor="middle" dominant-baseline="central" class="sm mono">1/0</text>
    <polygon class="ah" points="160,104 151,109 151,99"/>
    <path class="arw" d="M90,104 Q125,104 151,104"/>
    <rect x="108.7" y="83.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="125" y="92" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
    <polygon class="ah" points="189.4,86.3 183,78.3 192.7,76.6"/>
    <path class="arw" d="M170.6,86.3 Q180,32 187.9,77.5"/>
    <rect x="163.7" y="36.2" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="180" y="44.7" text-anchor="middle" dominant-baseline="central" class="sm mono">0/0</text>
    <polygon class="ah" points="270,104 261,109 261,99"/>
    <path class="arw" d="M200,104 Q235,104 261,104"/>
    <rect x="218.7" y="83.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="235" y="92" text-anchor="middle" dominant-baseline="central" class="sm mono">1/0</text>
    <polygon class="ah-a" points="299.4,86.3 293,78.3 302.7,76.6"/>
    <path class="arw-a" d="M280.6,86.3 Q290,32 297.9,77.5"/>
    <rect x="265.5" y="36.2" width="49" height="17" rx="3" style="fill:var(--card)"/>
    <text x="290" y="44.7" text-anchor="middle" dominant-baseline="central" class="sm mono ta">0,1/1</text>
    <text x="70" y="146" text-anchor="middle" dominant-baseline="central" class="sm">還沒讀到 0</text>
    <text x="180" y="146" text-anchor="middle" dominant-baseline="central" class="sm">有 0，還沒 01</text>
    <text x="290" y="146" text-anchor="middle" dominant-baseline="central" class="sm">出現過 01</text>
    <circle class="box" cx="70" cy="104" r="20"/>
    <text x="70" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s0</text>
    <circle class="box" cx="180" cy="104" r="20"/>
    <text x="180" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s1</text>
    <circle class="box" cx="290" cy="104" r="20"/>
    <text x="290" y="104" text-anchor="middle" dominant-baseline="central" class="mono">s2</text>
    </svg>
    <figcaption>s2 的意思是「01 已經出現過」：之後只要再讀到任何一個字，字串就在語言裡，所以 s2 的兩條邊都輸出 1</figcaption>
    </figure>

    **確認是最少狀態**：$P_1$ 看輸出，$s_0,s_1$ 都是（0, 0），$s_2$ 是（1, 1），分成 $\{s_0,s_1\}$、$\{s_2\}$。$P_2$：$s_0$ 讀 1 留在 $s_0$（第一組），$s_1$ 讀 1 到 $s_2$（第二組），落點不同，拆開。三個狀態各自一組，所以 3 個就是最少。

    **如果先畫了 4 個狀態**：常見的畫法是把「剛讀完 01」和「01 之後又讀了字元」分成兩個狀態。它們讀 0、讀 1 都輸出 1、都到「01 之後又讀了字元」那個狀態，分組法分不開，要合併成一個，這就是題目要的 minimization。

    **答案**：3 個狀態：$s_0$ 讀 1 留在 $s_0$、讀 0 到 $s_1$；$s_1$ 讀 0 留在 $s_1$、讀 1 到 $s_2$，這四條邊都輸出 0；$s_2$ 讀 0、1 都留在 $s_2$，輸出 1。

<div class="vq" data-qid="v-103-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q4.** 同樣要畫化成最少狀態的機器，語言換成 ${\{0,1\}^*\{11\}\{0,1\}^+}$。

<div class="en-q" markdown="1">

Let ${I=\{0,1\}}$ be the input alphabet and ${O=\{0,1\}}$ be the output alphabet of a finite state machine that recognizes all strings in the language ${\{0,1\}^*\{11\}\{0,1\}^+}$. Please draw a state diagram for the finite state machine after minimization.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　語言是「出現過 11，而且 11 後面至少還有一個字元」。機器要記：還沒有進度、剛讀到一個 1、已經讀到 11。讀到 11 以後，再讀任何字元都輸出 1，而且一直留在那裡。

    **詳解**

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $s_0$（還沒有進度） | 到 $s_0$，輸出 0 | 到 $s_1$，輸出 0 |
    | $s_1$（剛讀到一個 1） | 到 $s_0$，輸出 0 | 到 $s_2$，輸出 0 |
    | $s_2$（已經讀到 11） | 到 $s_2$，輸出 1 | 到 $s_2$，輸出 1 |

    讀到 11 的那一步輸出 0（11 後面還沒有字元，$\{0,1\}^+$ 至少要一個）；之後每一步都輸出 1。

    為什麼最少就是 3 個：$s_2$ 讀任何字元都輸出 1，$s_0$、$s_1$ 讀 0 都輸出 0，所以 $s_2$ 跟它們分得開；$s_1$ 讀「1 再讀 0」最後輸出 1，$s_0$ 讀同樣的字串最後輸出 0，所以 $s_0$、$s_1$ 也分得開。

    **答案**：3 個狀態，轉移和輸出如上表。

</div>

<div id="ex-104-q3"></div>

!!! example "104 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. [10%] Construct a state diagram for a finite state machine with the input alphabet $I=\{a,b\}$ and the output alphabet $O=\{0,1\}$ that recognizes all strings in $\{b,a\}^*\{bb\}\cup\{a,b\}^*\{aa\}$. Note that the state diagram should contain 3 states only or get no credits.

    </div>

    **這題在問什麼**　輸入字母是 $a,b$，輸出是 0、1。語言 $\{b,a\}^*\{bb\}\cup\{a,b\}^*\{aa\}$：$\{b,a\}$ 和 $\{a,b\}$ 是同一個集合（集合不管順序），所以是「以 bb 結尾，或以 aa 結尾」的字串，也就是**最後兩個字一樣**。題目規定狀態圖**只能有 3 個狀態**，否則不給分（get no credits）。

    **怎麼解**

    1. 要判斷「最後兩個字一樣」，只要記住**上一個字**是 $a$ 還是 $b$。
    2. 再加上「還沒讀任何字」的起始狀態，剛好 3 個。
    3. 讀到的字跟上一個字一樣就輸出 1。

    **詳解**　只要三個狀態：

    | 狀態 | 意義 | 讀 $a$ | 讀 $b$ |
    |---|---|---|---|
    | $s_0$（起始） | 還沒讀任何字 | $s_a$/0 | $s_b$/0 |
    | $s_a$ | 上一個字是 $a$ | $s_a$/**1** | $s_b$/0 |
    | $s_b$ | 上一個字是 $b$ | $s_a$/0 | $s_b$/**1** |

    <figure class="fig">
    <svg viewBox="0 0 360 224" role="img" aria-label="辨識以 aa 或 bb 結尾的字串，只用 3 個狀態。s0 是起始狀態，讀 a 到 sa、讀 b 到 sb，都輸出 0。sa 表示上一個字是 a：再讀 a 留在 sa、輸出 1；讀 b 到 sb、輸出 0。sb 表示上一個字是 b：再讀 b 留在 sb、輸出 1；讀 a 到 sa、輸出 0。">
    <polygon class="ah" points="50,112 41,117 41,107"/>
    <line class="arw" x1="24" y1="112" x2="41" y2="112"/>
    <polygon class="ah" points="200.6,54.9 193.1,61.8 190.7,52.2"/>
    <path class="arw" d="M87.2,101.7 Q140.4,69.9 191.9,57"/>
    <rect x="122.6" y="57.7" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="138.9" y="66.2" text-anchor="middle" dominant-baseline="central" class="sm mono">a/0</text>
    <polygon class="ah" points="200.6,169.1 190.7,171.8 193.1,162.2"/>
    <path class="arw" d="M87.2,122.3 Q140.4,154.1 191.9,167"/>
    <rect x="122.6" y="149.3" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="138.9" y="157.8" text-anchor="middle" dominant-baseline="central" class="sm mono">b/0</text>
    <polygon class="ah" points="233.9,159.6 236.6,149.7 243.7,156.6"/>
    <path class="arw" d="M233.9,64.4 Q280,112 240.2,153.2"/>
    <rect x="225.7" y="103.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="242" y="112" text-anchor="middle" dominant-baseline="central" class="sm mono">b/0</text>
    <polygon class="ah" points="206.1,64.4 203.4,74.3 196.3,67.4"/>
    <path class="arw" d="M206.1,159.6 Q160,112 199.8,70.8"/>
    <rect x="181.7" y="103.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="198" y="112" text-anchor="middle" dominant-baseline="central" class="sm mono">a/0</text>
    <polygon class="ah-a" points="237.7,59.4 245.7,53 247.4,62.7"/>
    <path class="arw-a" d="M237.7,40.6 Q292,50 246.5,57.9"/>
    <rect x="270.8" y="41.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="287.1" y="50" text-anchor="middle" dominant-baseline="central" class="sm mono ta">a/1</text>
    <polygon class="ah-a" points="237.7,183.4 245.7,177 247.4,186.7"/>
    <path class="arw-a" d="M237.7,164.6 Q292,174 246.5,181.9"/>
    <rect x="270.8" y="165.5" width="32.6" height="17" rx="3" style="fill:var(--card)"/>
    <text x="287.1" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono ta">b/1</text>
    <text x="220" y="14" text-anchor="middle" dominant-baseline="central" class="sm">上一個字是 a</text>
    <text x="220" y="212" text-anchor="middle" dominant-baseline="central" class="sm">上一個字是 b</text>
    <circle class="box" cx="70" cy="112" r="20"/>
    <text x="70" y="112" text-anchor="middle" dominant-baseline="central" class="mono">s0</text>
    <circle class="box" cx="220" cy="50" r="20"/>
    <text x="220" y="50" text-anchor="middle" dominant-baseline="central" class="mono">sa</text>
    <circle class="box" cx="220" cy="174" r="20"/>
    <text x="220" y="174" text-anchor="middle" dominant-baseline="central" class="mono">sb</text>
    </svg>
    <figcaption>只要記住「上一個字」：跟上一個字一樣就輸出 1（剛好讀到 aa 或 bb）</figcaption>
    </figure>

    **為什麼不能更少**：$s_0$ 和 $s_a$ 讀 $a$ 的輸出不同（0 和 1）；$s_0$ 和 $s_b$ 讀 $b$ 的輸出不同；$s_a$ 和 $s_b$ 讀 $a$ 的輸出也不同。三個狀態兩兩分得開，不能合併，所以剛好 3 個。

    **答案**：上面這張 3 個狀態的圖。

<div class="vq" data-qid="v-104-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q3.** 同樣是輸入 $a,b$、限定 3 個狀態的有限狀態機，語言換成以 abb 結尾。

<div class="en-q" markdown="1">

Construct a state diagram for a finite state machine with the input alphabet ${I=\{a,b\}}$ and the output alphabet ${O=\{0,1\}}$ that recognizes all strings in ${\{a,b\}^*\{abb\}}$. Note that the state diagram should contain 3 states only.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　記住「目前的結尾跟 abb 的開頭對上了幾個字元」：0 個、a、ab。讀到 abb 的最後一個 b 時輸出 1，然後回到「0 個」。

    **詳解**

    | 狀態 | 讀 a | 讀 b |
    |---|---|---|
    | $s_0$（沒有對上） | 到 $s_1$，輸出 0 | 到 $s_0$，輸出 0 |
    | $s_1$（結尾是 a） | 到 $s_1$，輸出 0 | 到 $s_2$，輸出 0 |
    | $s_2$（結尾是 ab） | 到 $s_1$，輸出 0 | 到 $s_0$，輸出 1 |

    重點：$s_1$ 讀 a 還是留在 $s_1$（aa 的最後一個 a 可以當新的開頭）；$s_2$ 讀 a 回到 $s_1$，不是回到 $s_0$（aba 的最後一個 a 是新的開頭）。檢查：讀 aabb，依序經過 $s_1$、$s_1$、$s_2$、$s_0$，最後一步輸出 1。

    **答案**：3 個狀態，轉移和輸出如上表。

</div>

#### 用接受狀態辨識：有限自動機的五元組

Grimaldi 的 Mealy 機器用輸出 1 表示「目前的字串在語言裡」。另一種常見的寫法（自動機課本、105 年考題）是**有限自動機**（finite automaton），寫成五元組 $M={(Q,\Sigma,\delta,q_0,F)}$：

| 符號 | 意思 |
|---|---|
| $Q$ | 狀態的集合（有限個） |
| $\Sigma$ | 輸入的字母（這裡是 $\{0,1\}$） |
| $\delta$ | 轉移函數：$\delta(q,a)$ 是在狀態 $q$ 讀到 $a$ 以後去的狀態 |
| $q_0$ | 起始狀態 |
| $F$ | 接受狀態（final states）的集合，圖上畫雙圈 |

讀完整個字串後停在 $F$ 裡的狀態，就**接受**這個字串；停在其他狀態就拒絕。沒有輸出，只看最後停在哪裡。

**記住餘數的機器**：要辨識「二進位值是 7 的倍數」，不能記住整個數（數字可以無限大，狀態卻只有有限個），只要記**目前讀到的值除以 7 的餘數**就夠了。

二進位從左邊讀：目前的值是 $v$，再讀一個位元 $b$，新的值是 ${2v+b}$（全部往左移一位，再加上 $b$）。例：讀 1、1、0，值依序是 1、${2\cdot1+1}=3$、${2\cdot3+0}=6$，也就是 $110_2=6$。

餘數也照這樣算：如果 $v\equiv r\pmod7$，則 ${2v+b}\equiv{2r+b}\pmod7$。所以新的餘數只要用舊的餘數算：$\delta(r,b)={(2r+b)\bmod7}$。

<div id="ex-105-q7"></div>

!!! example "105 Q7（15）"
    <div class="en-q" markdown="1">

    7\. (15) Let $L$ be the set of binary strings whose values are multiple of 7, (namely, $L=\{0,111,1110,10101,\dots\}$). Design a finite state machine $M=(Q,\Sigma,\delta,q_0,F)$ to recognize the language $L$. Although no formal proof is required, you should explain why your machine $M$ accepts only strings in $L$, and every binary string in $L$ is accepted by $M$.

    </div>

    **這題在問什麼**　$L$ 是「二進位值是 7 的倍數」的 0/1 字串：0（值 0）、111（7）、1110（14）、10101（21）……要設計一台有限自動機 $M={(Q,\Sigma,\delta,q_0,F)}$（上面的五元組）辨識 $L$，並說明兩件事：$M$ 接受的字串都在 $L$ 裡（accepts only strings in $L$），而且 $L$ 的每個字串都會被 $M$ 接受。不用正式證明，但要解釋清楚。

    **怎麼解**

    1. 狀態記「目前的值 mod 7」：$Q=\{q_0,\dots,q_6\}$，$q_r$ 表示餘數是 $r$。
    2. 讀一個位元 $b$：值變成 ${2v+b}$，餘數變成 ${(2r+b)\bmod7}$。
    3. 還沒讀的時候值當成 0，起始狀態 $q_0$；接受狀態是餘數 0。
    4. 解釋：讀完以後所在的狀態，剛好是整個字串的值 mod 7。

    **詳解**　$Q=\{q_0,q_1,\dots,q_6\}$，$\Sigma=\{0,1\}$，起始狀態 $q_0$，$F=\{q_0\}$，$\delta{(q_r,b)}=q_{(2r+b)\bmod7}$：

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $q_0$（起始、接受） | $q_0$ | $q_1$ |
    | $q_1$ | $q_2$ | $q_3$ |
    | $q_2$ | $q_4$ | $q_5$ |
    | $q_3$ | $q_6$ | $q_0$ |
    | $q_4$ | $q_1$ | $q_2$ |
    | $q_5$ | $q_3$ | $q_4$ |
    | $q_6$ | $q_5$ | $q_6$ |

    **走一次題目的例子** 10101（值 21）：

    $$q_0\xrightarrow{1}q_1\xrightarrow{0}q_2\xrightarrow{1}q_5\xrightarrow{0}q_3\xrightarrow{1}q_0$$

    停在 $q_0$，接受。

    **為什麼正確**：每讀一個位元，狀態的下標都等於「到目前為止讀到的值 mod 7」。一開始還沒讀，值當成 0，機器在 $q_0$；如果讀到值 $v$ 時在 $q_r$（$r=v\bmod7$），再讀 $b$，值變成 ${2v+b}$，機器到 $q_{(2r+b)\bmod7}$，下標正好是 ${(2v+b)\bmod7}$。所以讀完整個字串時，停在 $q_0$ ⇔ 值是 7 的倍數：

    - **接受的都在 $L$ 裡**：停在 $q_0$，表示值 mod 7 是 0，是 7 的倍數。
    - **$L$ 的都會被接受**：值是 7 的倍數，mod 7 是 0，一定停在 $q_0$。

    **空字串**：這台機器什麼都沒讀時就在 $q_0$，會接受空字串。空字串不算二進位數；如果要排除它，另外加一個起始狀態 $s$（不是接受狀態），$\delta(s,0)=q_0$、$\delta(s,1)=q_1$。

    **答案**：上面 7 個狀態的機器，$q_0$ 是起始狀態，也是唯一的接受狀態。

<div class="vq" data-qid="v-105-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q7.** 同樣是辨識「二進位值是某數的倍數」的自動機，換成 5 的倍數。

<div class="en-q" markdown="1">

Let $L$ be the set of binary strings whose values are multiple of 5 (namely, ${L=\{0,101,1010,1111,\dots\}}$). Design a finite state machine ${M=(Q,\Sigma,\delta,q_0,F)}$ to recognize the language $L$, and explain why your machine accepts exactly the strings in $L$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　狀態記「目前讀到的二進位值除以 5 的餘數」。讀進一個位元 $b$，值從 $v$ 變成 ${2v+b}$，所以餘數從 $r$ 變成 ${(2r+b)\bmod5}$。

    **詳解**　${Q=\{q_0,q_1,q_2,q_3,q_4\}}$（$q_r$ 表示餘數是 $r$），${\Sigma=\{0,1\}}$，起始狀態 $q_0$，${F=\{q_0\}}$，${\delta(q_r,b)=q_{(2r+b)\bmod5}}$：

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $q_0$ | $q_0$ | $q_1$ |
    | $q_1$ | $q_2$ | $q_3$ |
    | $q_2$ | $q_4$ | $q_0$ |
    | $q_3$ | $q_1$ | $q_2$ |
    | $q_4$ | $q_3$ | $q_4$ |

    為什麼對：用歸納法，讀完字串 $w$ 時機器停在 $q_r$，$r$ 就是 $w$ 的值除以 5 的餘數（每一步都照 ${v\to2v+b}$ 更新）。所以停在 $q_0$ 若且唯若值是 5 的倍數：$L$ 裡的字串一定被接受，被接受的一定在 $L$ 裡。檢查：1111（值 15）依序經過 $q_1$、$q_3$、$q_2$、$q_0$，被接受。

    **答案**：5 個狀態 $q_0$ 到 $q_4$（記餘數），${q_0}$ 是起始狀態也是唯一的接受狀態，${\delta(q_r,b)=q_{(2r+b)\bmod5}}$。

</div>

### 8.2 觀念小考 {#u8-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** Mealy 型的機器辨識「以 0110 結尾」（輸出 1 表示到目前為止以 0110 結尾），最少要幾個狀態？

1. 3
2. 4
3. 5
4. 8

??? quiz "看解析"
    **B**。記住末尾吻合了 0110 的前 0、1、2、3 個字，共 4 個狀態。吻合完第 4 個字的那一刻，輸出寫在邊上，不用另一個狀態；而且讀完 0110 之後，末尾的 0 又是開頭，退回「吻合 1 個字」的狀態。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** Mealy 機器和 Moore 機器最主要的差別是？

1. Mealy 沒有起始狀態
2. Moore 不能有自己指向自己的邊
3. 兩個完全一樣
4. Mealy 的輸出跟著轉移（狀態 ＋ 輸入），Moore 的輸出只看狀態

??? quiz "看解析"
    **D**。Mealy 把輸出寫在邊上，Moore 寫在狀態裡。同一個語言，Moore 通常要多一些狀態。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 用上面「以 101 結尾」的機器讀 10101，輸出是？

1. 00101
2. 00100
3. 00111
4. 10101

??? quiz "看解析"
    **A**。第 3 個字讀完 101 輸出 1，回到 $s_1$；再讀 0、1，第 5 個字又讀完一個 101。B 是讀完一次就回到 $s_0$ 的錯誤做法，漏掉了重疊。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 辨識「1 的個數是偶數」的字串，最少要幾個狀態？

1. 1
2. 3
3. 2
4. 無限多個

??? quiz "看解析"
    **C**。只要記住「目前 1 的個數是奇數還是偶數」：兩個狀態，讀 1 就互換，讀 0 不動。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 為什麼有限狀態機辨識不了「0 的個數等於 1 的個數」？

1. 輸入的字串太長
2. 要記住兩者差多少，差距可以任意大，有限個狀態記不住
3. 只要兩個狀態就能辨識
4. 因為輸出只有 0 和 1

??? quiz "看解析"
    **B**。差距 $0,1,2,\dots$ 每一種都要不同的狀態，狀態數會無限多。只要記得住「有限多種情況」的語言，才做得出有限狀態機。

</div>

**W-1.** 設計辨識「以 011 結尾」的 Mealy 機器，寫出轉移表，再讀 0011011，寫出輸出。

??? quiz "看參考答案"
    狀態：$s_0$ 沒有吻合、$s_1$ 末尾吻合「0」、$s_2$ 末尾吻合「01」。

    | 狀態 | 讀 0 | 讀 1 |
    |---|---|---|
    | $s_0$ | → $s_1$ / 0 | → $s_0$ / 0 |
    | $s_1$ | → $s_1$ / 0（00 的末尾還是 0） | → $s_2$ / 0 |
    | $s_2$ | → $s_1$ / 0（010 的末尾是 0） | → $s_0$ / **1**（011 的末尾沒有 0 開頭的段） |

    讀 0011011：$s_0\to s_1\to s_1\to s_2\to s_0$（1）$\to s_1\to s_2\to s_0$（1），輸出 **0001001**。我用程式跑過，結果一樣。

**W-2.** 飲料 15 元，販賣機收 5 元和 10 元硬幣，投滿 15 元以上就出貨（多投的不找零，回到 0 元）。用狀態「目前投了多少錢」設計這台機器。

??? quiz "看參考答案"
    狀態 0、5、10 元三個（投滿就出貨歸零，不需要 15 這個狀態）：

    | 狀態 | 投 5 元 | 投 10 元 |
    |---|---|---|
    | 0 元 | → 5 元 / 不出貨 | → 10 元 / 不出貨 |
    | 5 元 | → 10 元 / 不出貨 | → 0 元 / **出貨** |
    | 10 元 | → 0 元 / **出貨** | → 0 元 / **出貨**（多投 5 元不找） |

    這就是 Mealy 機器：輸出（出不出貨）跟著「目前狀態 ＋ 這次投的硬幣」。

### 8.3 考古題變化題 {#u8-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [111 Q2](#ex-111-q2)・換語言）$I=O=\{0,1\}$，設計一個有限狀態機（Mealy，輸出 1 代表讀到目前為止的字串屬於語言）辨識 $\{1\}\{0,1\}^*\cup\{0,1\}^*\{01\}$。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只看結尾；這題多了「以 1 開頭」，一旦第一個字是 1，之後不管讀什麼都屬於語言，要有一個「永遠輸出 1」的狀態。
    - **先讀懂語言**：以 1 開頭，**或**以 01 結尾。
    - **需要記住的事**：第一個字是什麼；如果第一個字是 0，還要記住最後一個字是 0 還是 1。
    - **狀態表**（格子裡是「下一個狀態／輸出」）：

        | 狀態 | 意義 | 輸入 0 | 輸入 1 |
        |---|---|---|---|
        | $s_0$（起始） | 還沒讀任何字元 | $s_B$/0 | $s_A$/**1** |
        | $s_A$ | 以 1 開頭 | $s_A$/**1** | $s_A$/**1** |
        | $s_B$ | 以 0 開頭，最後一個字是 0 | $s_B$/0 | $s_C$/**1** |
        | $s_C$ | 以 0 開頭，最後一個字是 1 | $s_B$/0 | $s_C$/0 |

    - **檢查**：讀 0、1、1：輸出 0、1、0（「01」屬於語言，「011」以 0 開頭、以 11 結尾，不屬於）。

    我用程式把長度 1 到 10 的字串全部丟進這台機器，每一步的輸出都跟語言的定義一樣；也確認過 4 個狀態不能再少。


**考古變化 2.**（改自 [114 Q5](#ex-114-q5)・換字母）$I=O=\{0,1\}$，設計一個有限狀態機（Mealy）辨識 $\{1,1\}^*\{0\}\cup\{0,1\}^*\{11\}$。

??? quiz "看完整解答"
    - **跟原題差在哪**：同一個陷阱換了字母：$\{1,1\}$ 這個集合其實只有一個元素 1，所以 $\{1,1\}^*\{0\}$ 是「若干個 1 再接一個 0」，也就是 $1^k0$（$k\ge0$）。另一半是「以 11 結尾」。
    - **需要記住的事**：目前是不是「全部都是 1」；如果已經出現過 0，還要記住最後一個字是 0 還是 1。
    - **狀態表**（「下一個狀態／輸出」）：

        | 狀態 | 意義 | 輸入 0 | 輸入 1 |
        |---|---|---|---|
        | $s_0$（起始） | 還沒讀任何字元 | $s_D$/**1** | $s_P$/0 |
        | $s_P$ | 讀過的全部是 1（至少一個） | $s_D$/**1** | $s_P$/**1** |
        | $s_D$ | 出現過 0，最後一個字是 0 | $s_D$/0 | $s_X$/0 |
        | $s_X$ | 出現過 0，最後一個字是 1 | $s_D$/0 | $s_X$/**1** |

    - **為什麼這麼少**：Mealy 的輸出寫在邊上，「字串本身屬不屬於語言」已經在剛剛那條邊輸出了，狀態只要記住「以後會怎樣」。例如「1」和「11」以後的行為完全一樣，可以是同一個狀態 $s_P$。
    - **檢查**：讀 1、1、0：輸出 0、1、1（「11」以 11 結尾；「110」是 $1^20$）。

    我用程式把長度 1 到 10 的字串全部丟進這台機器，每一步的輸出都跟語言的定義一樣；也確認過 4 個狀態不能再少。


### 單元 8 小考 {#u8-quiz}

**8-1.** 畫出辨識「以 00 結尾」字串的 FSM（$I=O=\{0,1\}$）。

??? quiz "看答案"
    3 個狀態：$s_0$（末尾不是 0）、$s_1$（末尾剛好一個 0）、$s_2$（末尾至少 00）。
    $s_0$：0→$s_1$/0、1→$s_0$/0；$s_1$：0→$s_2$/1、1→$s_0$/0；$s_2$：0→$s_2$/1、1→$s_0$/0。

## 單元 9：機率與期望值 {#u9}

!!! key "一句話重點"
    離散的機率題就是「好的個數 ÷ 全部個數」，難的是分子，分子用前面的計數和生成函數算。

### 9.0 觀念課：機率就是兩次計數 {#u9-0}

#### 機率 ＝ 好的情況 ÷ 全部情況

前提是每種情況**一樣可能**。擲兩顆骰子，總和是 7 的機率：

- 全部情況：$(\text{第一顆},\text{第二顆})$ 共 $6\times6=36$ 種，每種機率相同。
- 好的情況：(1,6)、(2,5)、(3,4)、(4,3)、(5,2)、(6,1)，共 6 種。
- 機率 $\frac{6}{36}=\frac16$。

<figure class="fig">
<svg viewBox="0 0 360 252" role="img" aria-label="兩顆骰子的 36 種結果排成 6 乘 6 的表，列是第一顆、欄是第二顆。總和是 7 的 6 格排成一條斜線，機率 6/36。">
<text x="124" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="100" y="66" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<text x="152" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="100" y="94" text-anchor="end" dominant-baseline="central" class="sm mono">2</text>
<text x="180" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="100" y="122" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<text x="208" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="100" y="150" text-anchor="end" dominant-baseline="central" class="sm mono">4</text>
<text x="236" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="100" y="178" text-anchor="end" dominant-baseline="central" class="sm mono">5</text>
<text x="264" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<text x="100" y="206" text-anchor="end" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="110" y="52" width="28" height="28"/>
<text x="124" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="138" y="52" width="28" height="28"/>
<text x="152" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="166" y="52" width="28" height="28"/>
<text x="180" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="box" x="194" y="52" width="28" height="28"/>
<text x="208" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="222" y="52" width="28" height="28"/>
<text x="236" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fa" x="250" y="52" width="28" height="28"/>
<text x="264" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="110" y="80" width="28" height="28"/>
<text x="124" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="138" y="80" width="28" height="28"/>
<text x="152" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="box" x="166" y="80" width="28" height="28"/>
<text x="180" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="194" y="80" width="28" height="28"/>
<text x="208" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fa" x="222" y="80" width="28" height="28"/>
<text x="236" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="250" y="80" width="28" height="28"/>
<text x="264" y="94" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="110" y="108" width="28" height="28"/>
<text x="124" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="box" x="138" y="108" width="28" height="28"/>
<text x="152" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="166" y="108" width="28" height="28"/>
<text x="180" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fa" x="194" y="108" width="28" height="28"/>
<text x="208" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="222" y="108" width="28" height="28"/>
<text x="236" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="250" y="108" width="28" height="28"/>
<text x="264" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<rect class="box" x="110" y="136" width="28" height="28"/>
<text x="124" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="138" y="136" width="28" height="28"/>
<text x="152" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fa" x="166" y="136" width="28" height="28"/>
<text x="180" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="194" y="136" width="28" height="28"/>
<text x="208" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="222" y="136" width="28" height="28"/>
<text x="236" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<rect class="box" x="250" y="136" width="28" height="28"/>
<text x="264" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="110" y="164" width="28" height="28"/>
<text x="124" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fa" x="138" y="164" width="28" height="28"/>
<text x="152" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="166" y="164" width="28" height="28"/>
<text x="180" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="194" y="164" width="28" height="28"/>
<text x="208" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<rect class="box" x="222" y="164" width="28" height="28"/>
<text x="236" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="250" y="164" width="28" height="28"/>
<text x="264" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<rect class="fa" x="110" y="192" width="28" height="28"/>
<text x="124" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono ta">7</text>
<rect class="box" x="138" y="192" width="28" height="28"/>
<text x="152" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="166" y="192" width="28" height="28"/>
<text x="180" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<rect class="box" x="194" y="192" width="28" height="28"/>
<text x="208" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="222" y="192" width="28" height="28"/>
<text x="236" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<rect class="box" x="250" y="192" width="28" height="28"/>
<text x="264" y="206" text-anchor="middle" dominant-baseline="central" class="sm mono">12</text>
<text x="194" y="14" text-anchor="middle" dominant-baseline="central" class="sm">第二顆</text>
<text x="76" y="136" text-anchor="end" dominant-baseline="central" class="sm">第一顆</text>
<text x="194" y="240" text-anchor="middle" dominant-baseline="central" class="sm ta">總和 7：6 格 ÷ 36 格 ＝ 1/6</text>
</svg>
<figcaption>36 格每格一樣可能；格子裡寫的是總和，總和 7 的剛好是一條斜線</figcaption>
</figure>

**為什麼兩顆骰子長得一樣，還要分「第一顆」「第二顆」？** 因為 (3,4) 和 (4,3) 是兩種不同的結果，各有 $\frac1{36}$ 的機率。如果把它們當成同一種，各種情況就不再一樣可能，機率會算錯。所以機率題的分母，通常用「有順序、東西都不同」的方式數。

#### 期望值：加權平均

**定義**：$E[X]=\sum_x x\cdot P(X=x)$，每個可能的值乘上它的機率，全部加起來。擲一顆骰子，每個點數的機率都是 $\frac16$：

$$\begin{aligned}E[X]&=1\cdot\tfrac16+\cdots+6\cdot\tfrac16\\&=\frac{1+2+3+4+5+6}{6}\\&=3.5\end{aligned}$$

機率不一樣時，就是**加權平均**：例如擲一枚硬幣，正面得 10 元、反面得 0 元，期望值是 $10\times\frac12+0\times\frac12=5$ 元。期望值不一定是真的會出現的值（骰子擲不出 3.5），它是擲很多次以後的平均。

**線性**：$E[X+Y]=E[X]+E[Y]$，就算 $X$、$Y$ 不獨立也成立。擲兩顆骰子總和的期望值直接是 $3.5+3.5=7$。

**為什麼不用獨立**：用上面 36 格的表來想，每格機率 $\frac1{36}$。$E[X+Y]$ 是把每一格的「$X+Y$」乘 $\frac1{36}$ 加起來，可以拆成「每一格的 $X$」加起來，再加上「每一格的 $Y$」加起來，就是 $E[X]+E[Y]$。整個過程只是把加法拆開，沒用到 $X$、$Y$ 有沒有關係。例如 $Y=X$（完全相關）：$E[2X]=7=3.5+3.5$，一樣對。

#### 條件機率：已知某件事發生了

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

意思是：知道 $B$ 發生了，就只在 $B$ 的那些情況裡面數。例：已知兩顆骰子總和是 8（5 種），其中第一顆是 3 的只有 (3,5)，所以機率是 $\frac15$，不是 $\frac16$。用公式算也一樣：$P(A\cap B)=\frac1{36}$、$P(B)=\frac5{36}$，相除得 $\frac15$。分子分母的 36 會消掉，剩下的就是「在 B 的 5 格裡，A 佔幾格」。

- **獨立**：$P(A\cap B)=P(A)\,P(B)$，也就是「知道 $B$ 發生，不會改變 $A$ 的機率」。例：「第一顆是 3」和「總和是 7」獨立，$\frac1{36}=\frac16\times\frac6{36}$（已知總和是 7，第一顆是 3 的機率還是 $\frac16$）；「第一顆是 3」和「總和是 8」就不獨立，已知總和是 8，機率變成 $\frac15$。
- **Bayes**：反過來算 $P(B\mid A)=\dfrac{P(A\mid B)\,P(B)}{P(A)}$，分母把情況分開加：$P(A)=P(A\mid B)P(B)+P(A\mid\overline B)P(\overline B)$。

**Bayes 的例子**：甲盒有 2 紅 1 白、乙盒有 1 紅 2 白。擲硬幣選一盒，再從裡面抽一顆，抽到紅色。是甲盒的機率？

- **用公式**：$P(\text{紅})=\frac23\times\frac12+\frac13\times\frac12=\frac12$，$P(\text{甲}\mid\text{紅})=\dfrac{\frac23\times\frac12}{\frac12}=\frac23$。
- **數格子**：（盒, 球）一共 6 種，每種機率都是 $\frac12\times\frac13=\frac16$。紅球有 3 種（甲盒 2 顆、乙盒 1 顆），其中甲盒 2 種，所以是 $\frac23$。Bayes 公式做的事，就是「只在抽到紅色的那些情況裡數」。

#### 指示變數：期望值的捷徑

想算「平均有幾個○○」，就替每一個可能的○○設一個**指示變數** $I_j$（發生是 1、沒發生是 0），$E[I_j]$ 就是它發生的機率。再用線性全部加起來，**不用管它們獨不獨立**。

例：$n$ 封信隨機放進 $n$ 個信封，平均幾封放對？第 $j$ 封信落在每個信封的機會都一樣，放對的機率是 $\frac1n$，所以 $E[I_j]=1\times\frac1n+0\times\frac{n-1}n=\frac1n$。共 $n$ 封：$n\times\frac1n=1$。不管 $n$ 多大，平均都是 1 封。

這些 $I_j$ 不獨立（前 $n-1$ 封都放對，最後一封一定也對），但線性不在乎。直接算「恰好 $k$ 封放對」的機率要用錯排，很麻煩；指示變數完全跳過這一步。

#### 賭徒破產：用遞迴算期望值

一共 $N$ 元，你有 $k$ 元，每局公平地贏 1 元或輸 1 元，到 0 或 $N$ 停止。令 $E_k$ 為還要玩幾局的期望值：

$$\begin{aligned}&E_k=1+\frac12E_{k-1}+\frac12E_{k+1}\\&E_0=E_N=0\end{aligned}$$

意思是：先玩 1 局，之後一半機會變成 $k-1$ 元、一半變成 $k+1$ 元。

**小例子**：兩人各 1 元（$N=2$）：$E_1=1+\frac12\times0+\frac12\times0=1$，一局就結束 ✓。

你 1 元、對方 2 元（$N=3$）：$E_1=1+\frac12E_2$、$E_2=1+\frac12E_1$（$E_0=E_3=0$ 的那一項不見了）。把第二式代進第一式：$E_1=1+\frac12\left(1+\frac12E_1\right)=\frac32+\frac14E_1$，所以 $\frac34E_1=\frac32$，$E_1=2=1\times2$。

一般解是 $E_k=k(N-k)$，也就是**兩人錢數相乘**。

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="賭徒破產畫成一條線上的隨機漫步：位置是你的錢 0 到 5，每局往左或往右一步，機率各一半，碰到 0 或 5 就停。每個位置下面寫的是還要玩幾局的期望值：0、4、6、6、4、0，等於 k 乘以 5 減 k。">
<line class="ln" x1="53" y1="60" x2="83" y2="60"/>
<line class="ln" x1="109" y1="60" x2="139" y2="60"/>
<line class="ln" x1="165" y1="60" x2="195" y2="60"/>
<line class="ln" x1="221" y1="60" x2="251" y2="60"/>
<line class="ln" x1="277" y1="60" x2="307" y2="60"/>
<circle class="ft" cx="40" cy="60" r="13"/>
<text x="40" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="40" y="94" text-anchor="middle" dominant-baseline="central" class="mono tt">0</text>
<circle class="box" cx="96" cy="60" r="13"/>
<text x="96" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="96" y="94" text-anchor="middle" dominant-baseline="central" class="mono ta">4</text>
<circle class="box" cx="152" cy="60" r="13"/>
<text x="152" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="152" y="94" text-anchor="middle" dominant-baseline="central" class="mono ta">6</text>
<circle class="box" cx="208" cy="60" r="13"/>
<text x="208" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="208" y="94" text-anchor="middle" dominant-baseline="central" class="mono ta">6</text>
<circle class="box" cx="264" cy="60" r="13"/>
<text x="264" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="264" y="94" text-anchor="middle" dominant-baseline="central" class="mono ta">4</text>
<circle class="ft" cx="320" cy="60" r="13"/>
<text x="320" y="60" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="320" y="94" text-anchor="middle" dominant-baseline="central" class="mono tt">0</text>
<path class="arw" d="M148,45 Q124,20 104.8,40.0"/>
<polygon class="ah" points="100.0,45.0 102.0,37.2 107.7,42.7"/>
<path class="arw" d="M156,45 Q180,20 199.2,40.0"/>
<polygon class="ah" points="204.0,45.0 196.3,42.7 202.0,37.2"/>
<text x="124" y="18" text-anchor="middle" dominant-baseline="central" class="sm">½</text>
<text x="180" y="18" text-anchor="middle" dominant-baseline="central" class="sm">½</text>
<text x="14" y="94" text-anchor="start" dominant-baseline="central" class="sm mono ta">E</text>
<text x="180" y="134" text-anchor="middle" dominant-baseline="central" class="sm">碰到 0 或 5 就停；E = k(5 − k)</text>
</svg>
<figcaption>N＝5：位置是你的錢，每局往左或往右一步；中間最久（6 局），越靠近兩端越快結束</figcaption>
</figure>

**怎麼得到的**（一步一步）：

1. **看相鄰的差**：遞迴兩邊乘 2，$2E_k=2+E_{k-1}+E_{k+1}$，移項得 $E_{k+1}-E_k=(E_k-E_{k-1})-2$。也就是相鄰兩項的差，每往右一格就少 2。上圖 $N=5$：$E$ 是 0、4、6、6、4、0，差是 4、2、0、−2、−4 ✓。
2. **把差加起來**：令第一個差 $d=E_1-E_0$，之後的差是 $d,\ d-2,\ d-4,\dots$，第 $i$ 個差是 $d-2(i-1)$。$E_0=0$，所以 $E_k$ 就是前 $k$ 個差的和（$0+1+\cdots+(k-1)$ 用 [3.1](#u3-1) 的公式）：

    $$\begin{aligned}E_k&=kd\\&\quad-2\big(0+1+\cdots+(k-1)\big)\\&=kd-k(k-1)\end{aligned}$$

3. **用另一端定出 d**：$E_N=0$，$Nd-N(N-1)=0$，$d=N-1$。代回：$E_k=k(N-1)-k(k-1)=k(N-k)$。

**驗算**：$(k-1)(N-k+1)+(k+1)(N-k-1)=2k(N-k)-2$，所以 $1+\frac12E_{k-1}+\frac12E_{k+1}=1+\frac12\big(2k(N-k)-2\big)=k(N-k)=E_k$ ✓。

!!! key "機率題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 某件事的機率 | 好的個數 ÷ 全部個數；分母用「有順序、東西都不同」的方式數，每種才一樣可能 |
    | 骰子總和、有上限的分配 | 變成整數解，用排容扣掉超過上限的（[115 B1](#ex-115-b1)） |
    | 已知某件事發生了 | 條件機率：只在已知的那些情況裡數 |
    | 平均有幾個 | 指示變數 ＋ 期望值的線性 |
    | 賭到一方輸光的期望局數 | $E_k=1+\frac12E_{k-1}+\frac12E_{k+1}$，答案是兩人錢數相乘 |

    名詞對照：sample space（樣本空間）、conditional probability（條件機率）、independent（獨立）、expected value（期望值）、indicator variable（指示變數）、linearity of expectation（期望值的線性）。

!!! read "還不懂？看別人怎麼講"
    - **中文文章**：中研院數學媒體[談賭徒輸光問題的文章](https://www.math.sinica.edu.tw/mathmedia/journals/4363)，把它看成有兩道吸收牆的隨機漫步；科學教育月刊〈[跌跌撞撞的機率](https://www.sec.ntnu.edu.tw/uploads/asset/data/6256414d381784d09345be0d/42%E8%B7%8C%E8%B7%8C%E6%92%9E%E6%92%9E%E7%9A%84%E6%A9%9F%E7%8E%87.pdf)〉用「下一步走到哪」建立遞迴，跟這節推 $E_k$ 的方法一樣。
    - **英文課本**：[MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/) 的機率章節（免費 PDF）。

#### 換你試試

**T-1.** 擲兩顆骰子，總和是 8 的機率？

??? quiz "看答案"
    (2,6)、(3,5)、(4,4)、(5,3)、(6,2)，$\frac{5}{36}$。注意 (4,4) 只有一種。

**T-2.** 擲兩枚硬幣，至少一個正面的機率？

??? quiz "看答案"
    全部 4 種（正正、正反、反正、反反），只有反反不行，$\frac34$。

**T-3.** 兩人各有 2 元，公平賭局直到一人輸光，期望局數？

??? quiz "看答案"
    兩人錢數相乘：$2\times2=$ **4**。

    用遞迴驗算：$N=4$，$E_0=E_4=0$。由對稱 $E_1=E_3$。$E_1=1+\frac12E_0+\frac12E_2=1+\frac12E_2$；$E_2=1+\frac12E_1+\frac12E_3=1+E_1=2+\frac12E_2$，解得 $E_2=4$ ✓。

### 9.1 考古題與重點整理 {#u9-1}

<div id="ex-115-b1"></div>

!!! example "115 B1（10 分）"
    <div class="en-q" markdown="1">

    (B1) A fair die has 6 faces $1,\dots,6$. Find the probability that the sum of 5 throws of this die is 15.

    </div>

    **這題在問什麼**　公平的骰子（fair die）有 6 面，點數是 1 到 6，每面出現的機會一樣。擲 5 次（5 throws），問 5 次點數加起來剛好是 15 的機率。例：3、3、3、3、3 和 6、1、2、5、1 的總和都是 15。這是 115 年 B 部分的計算題，答案卷要先寫答案，再寫推導過程（說明見 [115 B3](#ex-115-b3) 原題開頭的兩行）。

    **怎麼解**

    1. 分母：5 次擲骰的全部結果，有順序，$6^5$ 種，每種機率一樣。
    2. 分子：${x_1+\cdots+x_5}=15$、$1\le x_i\le6$ 的整數解個數。先令 $y_i={x_i-1}$，把下限變成 0。
    3. 上限用排容扣掉（[2.3](#u2-3)）：不管上限的解數，減去「某一個超過上限」的，再加回「某兩個都超過」的……

    **詳解**　${x_1+\cdots+x_5}=15$、$1\le x_i\le6$。令 $y_i={x_i-1}$：${y_1+\cdots+y_5}=10$、$0\le y_i\le5$。

    排容（上限 5，超過就是 $\ge6$；方法見 [2.3](#u2-3)）：好的 ＝ 全部 − 至少一個超過 ＋ 至少兩個超過 − ……

    - 不管上限：10 顆星、4 根隔板，$\binom{14}{4}=1001$
    - 某 1 個 $y_i\ge6$：先塞 6，剩 4 分給 5 個，$\binom{8}{4}=70$；選哪個 $\binom51=5$ → 350
    - 某 2 個 $\ge6$：兩個各先塞 6 就要 12，超過 10，不可能（0 種）

    ${1001-350+0}=651$。分母是 5 次擲骰的全部結果 $6^5=7776$（每次 6 種、有順序）。

    **答案**：$\dfrac{651}{6^5}=\dfrac{651}{7776}$，約分是 $\dfrac{217}{2592}\approx0.0837$。

<div class="vq" data-qid="v-115-b1" markdown="1">

<div class="exq" markdown="1">

**變化題 115 B1.** 同樣是擲骰子點數和的機率，換成擲 6 次、點數和是 20。

<div class="en-q" markdown="1">

A fair die has 6 faces ${1,\dots,6}$. Find the probability that the sum of 6 throws of this die is 20.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　數 ${x_1+\cdots+x_6=20}$、每個 ${1\le x_i\le6}$ 的解：先每個減 1，變成 0 到 5、總和 14，再用排容扣掉超過 5 的。用生成函數 ${(x+x^2+\cdots+x^6)^6}$ 取 $x^{20}$ 的係數，算式也一樣。

    **詳解**　令 ${y_i=x_i-1}$，${0\le y_i\le5}$，${y_1+\cdots+y_6=14}$。

    - 不管上限：${\binom{19}5=11628}$。
    - 某一個 ${y_i\ge6}$：先給它 6，剩 8 隨便分，${\binom{13}5=1287}$；6 個選一個：${6\times1287=7722}$。
    - 某兩個都 ${\ge6}$：剩 2，${\binom75=21}$；${\binom62=15}$ 對：315。
    - 三個都 ${\ge6}$ 要 18，比 14 多，不可能。

    $$11628-7722+315=4221$$

    機率 ${\frac{4221}{6^6}=\frac{4221}{46656}}$，分子分母都除以 9 是 ${\frac{469}{5184}\approx0.0905}$。

    **答案**：${\frac{4221}{6^6}=\frac{4221}{46656}=\frac{469}{5184}}$。

</div>

<div id="ex-110-q5"></div>

!!! example "110 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. [10%] If a fair die is rolled 11 times, what is the probability that the sum of the rolls is 35?

    </div>

    **這題在問什麼**　公平的骰子擲 11 次，點數總和剛好是 35 的機率。跟上面的 [115 B1](#ex-115-b1) 同一種題目，只是次數和總和變大，排容要做更多項。

    **怎麼解**

    1. 分母：11 次擲骰的全部結果，$6^{11}$ 種。
    2. 分子：${x_1+\cdots+x_{11}}=35$、$1\le x_i\le6$ 的解數。令 $y_i={x_i-1}$：${y_1+\cdots+y_{11}}=24$、$0\le y_i\le5$。
    3. 排容：指定 $k$ 個 $y_i\ge6$，先各塞 6，剩下 ${24-6k}$ 分給 11 個變數；$6\times4=24$，所以 $k$ 最多到 4。

    **詳解**　指定 $k$ 個變數超過上限，剩下 ${24-6k}$ 顆星、10 根隔板，有 $\binom{34-6k}{10}$ 種；挑哪 $k$ 個有 $\binom{11}{k}$ 種：

    | $k$ | $\binom{11}{k}$ | $\binom{34-6k}{10}$ | 乘積 |
    |---|---|---|---|
    | 0 | 1 | 131128140 | 131128140 |
    | 1 | 11 | 13123110 | 144354210 |
    | 2 | 55 | 646646 | 35565530 |
    | 3 | 165 | 8008 | 1321320 |
    | 4 | 330 | 1 | 330 |

    正負交替相加：

    $$\begin{aligned}&131128140-144354210\\&\quad+35565530-1321320+330\\&=21018470\end{aligned}$$

    **答案**：$\dfrac{21018470}{6^{11}}=\dfrac{10509235}{181398528}\approx0.0579$。

<div class="vq" data-qid="v-110-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q5.** 同樣是擲很多次骰子的點數和，排容要做好幾項：擲 8 次、點數和是 30。

<div class="en-q" markdown="1">

If a fair die is rolled 8 times, what is the probability that the sum of the rolls is 30?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣：每次點數減 1，變成 8 個 0 到 5 的數加起來是 22。排容：有 $k$ 個超過 5 的，先各給 6，剩下的用星棒法，正負號交錯。

    **詳解**

    $$\sum_{k}(-1)^k\binom8k\binom{22-6k+7}{7}$$

    - ${k=0}$：${\binom{29}7=1560780}$。
    - ${k=1}$：${-8\binom{23}7=-8\times245157=-1961256}$。
    - ${k=2}$：${28\binom{17}7=28\times19448=544544}$。
    - ${k=3}$：${-56\binom{11}7=-56\times330=-18480}$。
    - ${k=4}$：${22-24\lt0}$，沒有了。

    合計 125588。機率 ${\frac{125588}{6^8}=\frac{125588}{1679616}}$，約分是 ${\frac{31397}{419904}\approx0.0748}$。

    **答案**：${\frac{125588}{1679616}=\frac{31397}{419904}}$。

</div>

<div id="ex-115-a10"></div>

!!! example "115 A10（7 分）"
    <div class="en-q" markdown="1">

    (A10) Adam and Eve gamble with fair games. The winner takes 1 dollar from the loser in each game. Initially, each has 5 dollars. What is the expected number of games until the first time that one of them has no money left?

    </div>

    **這題在問什麼**　Adam 和 Eve 一直賭下去。每局是公平的（fair games），兩人贏的機率都是 $\frac12$；贏的人從輸的人那裡拿 1 元。一開始兩人各有 5 元。問：玩到其中一人第一次輸光（no money left）為止，平均要玩幾局，也就是局數的期望值（expected number of games）。簡答題，答案卷只寫數字。

    **怎麼解**

    1. 兩人的錢加起來一直是 10 元，所以只要看 Adam 有幾元：每局多 1 元或少 1 元，碰到 0 或 10 就停（賭徒破產，gambler's ruin）。
    2. 令 $E_k$ 為 Adam 有 $k$ 元時還要玩幾局的期望值：先玩 1 局，之後一半機會剩 $k-1$ 元、一半變成 $k+1$ 元。
    3. 解遞迴得 $E_k=k{(10-k)}$（[9.0](#u9-0) 有一步一步的推導），代 $k=5$。

    **詳解**　賭徒破產問題：兩人分別有 $a$、$b$ 元，期望局數是 $ab$。

    **答案**：${5\times5}=25$。

    推導：令 $E_k$ 為一方有 $k$ 元時的期望局數，$E_k={1+\frac12E_{k-1}+\frac12E_{k+1}}$，$E_0=E_{10}=0$，解得 $E_k=k{(10-k)}$，$E_5=25$。

<div class="vq" data-qid="v-115-a10" markdown="1">

<div class="exq" markdown="1">

**變化題 115 A10.** 同樣是公平賭局玩到一方輸光，這次兩人的本錢不一樣，再多問一個贏光的機率。

<div class="en-q" markdown="1">

Adam and Eve gamble with fair games. The winner takes 1 dollar from the loser in each game. Initially, Adam has 3 dollars and Eve has 7 dollars.

(a) What is the expected number of games until the first time that one of them has no money left?

(b) What is the probability that Adam ends up with all 10 dollars?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣列遞迴：令 $E_i$ 是 Adam 有 $i$ 元時還要玩的期望局數，${E_i=1+\frac{E_{i-1}+E_{i+1}}2}$，${E_0=E_{10}=0}$。(b) 令 $P_i$ 是 Adam 有 $i$ 元時最後贏光的機率，${P_i=\frac{P_{i-1}+P_{i+1}}2}$，${P_0=0}$、${P_{10}=1}$。

    **詳解**　(a) 遞迴整理成 ${E_{i+1}-E_i=(E_i-E_{i-1})-2}$：相鄰兩項的差每次少 2，所以 $E_i$ 是 $i$ 的二次式。代入 ${E_0=E_{10}=0}$，得 ${E_i=i(10-i)}$。代回去檢查：

    $$1+\frac{(i-1)(11-i)+(i+1)(9-i)}{2}=1+\frac{-2i^2+20i-2}{2}=i(10-i)$$

    所以 ${E_3=3\times7=21}$。

    (b) ${P_{i+1}-P_i=P_i-P_{i-1}}$，$P_i$ 是等差數列。${P_0=0}$、${P_{10}=1}$，所以 ${P_i=\frac{i}{10}}$，${P_3=\frac3{10}}$。

    **答案**：(a) 21 局；(b) 3/10。

</div>

### 9.2 觀念小考 {#u9-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 擲兩顆骰子，至少一顆是 6 的機率？

1. $\frac16$
2. $\frac13$
3. $\frac{11}{36}$
4. $\frac{12}{36}$

??? quiz "看解析"
    **C**。反過來算：兩顆都不是 6 有 $5\times5=25$ 種，$1-\frac{25}{36}=\frac{11}{36}$。D 把 (6,6) 算了兩次（第一顆是 6 的 6 種 ＋ 第二顆是 6 的 6 種）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 已知兩顆骰子的總和是 8，第一顆是 3 的機率？

1. $\frac15$
2. $\frac16$
3. $\frac1{36}$
4. $\frac5{36}$

??? quiz "看解析"
    **A**。總和是 8 的只有 5 種：(2,6)、(3,5)、(4,4)、(5,3)、(6,2)，其中第一顆是 3 的 1 種。已知條件把分母從 36 縮成 5。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 10 封信隨機放進 10 個信封，平均有幾封放對？

1. 0
2. 0.1
3. 10
4. 1

??? quiz "看解析"
    **D**。每一封放對的機率 $\frac1{10}$，10 封加起來 $10\times\frac1{10}=1$。我用程式把 4、5、6 封的所有放法都列出來平均過，都是 1。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 擲一顆公平的骰子，直到出現 6 為止，平均要擲幾次？

1. 3.5
2. 6
3. 5
4. 36

??? quiz "看解析"
    **B**。每次成功的機率 $p=\frac16$，平均要 $\frac1p=6$ 次。用遞迴想：先擲 1 次；$\frac16$ 的機會成功，不用再擲；$\frac56$ 的機會失敗，跟從頭開始一模一樣，平均還要 $E$ 次。所以 $E=1+\frac16\times0+\frac56E$，移項 $\frac16E=1$，$E=6$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** 兩人分別有 4 元和 6 元，每局公平地賭 1 元，直到一人輸光，期望局數是？

1. 10
2. 20
3. 24
4. 25

??? quiz "看解析"
    **C**。兩人錢數相乘：$4\times6=24$。D 是兩人各 5 元的答案。

</div>

**W-1.** 某種病的盛行率是 1%。檢驗時，有病的人 99% 會驗出陽性，沒病的人也有 5% 會驗出陽性。一個人驗出陽性，他真的有病的機率是多少？

??? quiz "看參考答案"
    令 $D$ ＝ 有病、$+$ ＝ 陽性。

    - **陽性裡有病的（0.0099）**：$P(+\mid D)P(D)=0.99\times0.01$。
    - **陽性裡沒病的（0.0495）**：$P(+\mid\overline D)P(\overline D)=0.05\times0.99$。
    - **Bayes（$\frac16$）**：$P(D\mid+)=\dfrac{0.0099}{0.0099+0.0495}=\dfrac{0.0099}{0.0594}=\dfrac16\approx16.7\%$。

    **換成人數來想**：假設 10000 人，有病 100 人，其中 99 人陽性；沒病 9900 人，其中 5% ＝ 495 人陽性。陽性一共 $99+495=594$ 人，真的有病的只有 99 人：$\frac{99}{594}=\frac16$。

    檢驗看起來很準，但病很少見，陽性的人大多是「沒病卻驗出陽性」的那 5%。

**W-2.** 擲一枚公平的硬幣 10 次，平均會出現幾次「連續兩次正面」（相鄰的兩次都是正面，算一次；HHH 算兩次）？

??? quiz "看參考答案"
    相鄰的位置有 9 對：(1,2)、(2,3)、…、(9,10)。令 $I_j$ ＝ 第 $j$ 對都是正面，$E[I_j]=\frac14$。

    $$E\Big[\sum_{j=1}^9I_j\Big]=9\times\frac14=\frac94=2.25$$

    相鄰的兩對會共用一次（例如 (1,2) 和 (2,3)），所以它們不獨立，但期望值的線性不需要獨立。我用程式把 $2^{10}$ 種結果全部數過，平均剛好是 $\frac94$。

### 9.3 換數字練習 {#u9-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：骰子總和的機率

**做法**：分母 $6^k$（每顆 6 種、有順序）；分子變成 $1\le x_i\le6$ 的整數解，用排容算（[2.3](#u2-3) 有上限的整數解）：

1. 令 $y_i=x_i-1$：下限變成 0、上限變成 5、總和減 $k$。
2. 不管上限：星星與隔板。
3. 扣掉「某 1 個 $y_i\ge6$」：選哪一個（$\binom k1$ 種）×（先塞 6 給它，剩下的再用星星與隔板分）。
4. 加回「某 2 個 $\ge6$」……剩下的數變成負的，那一項就是 0，算到那裡停。

**P-1.** 擲 2 顆骰子，總和是 9 的機率？

??? quiz "看完整解答"
    - **變成整數解**：$x_1+x_2=9$、$1\le x_i\le6$。
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+y_2=7$、$0\le y_i\le5$。
    - **不管上限（8）**：$\binom{7+1}{1}=8$。
    - **某 1 個 $\ge6$（4）**：先塞 $6$，剩 1，$\binom{2}{1}\binom{2}{1}=2\times2$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 7，不可能。
    - **好的情況**：$8-4=$ **4**。
    - **機率**：$\frac{4}{6^2}=\frac{4}{36}=$ **$\frac{1}{9}$**。

    我用程式把 $6^2$ 種結果全部數過，答案一樣。


**P-2.** 擲 3 顆骰子，總和是 7 的機率？

??? quiz "看完整解答"
    - **變成整數解**：$x_1+x_2+x_3=7$、$1\le x_i\le6$。
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+y_2+y_3=4$、$0\le y_i\le5$。
    - **不管上限（15）**：$\binom{4+2}{2}=15$。
    - **某 1 個 $\ge6$（0）**：要先塞 $6$，超過 4，不可能。
    - **好的情況**：上限碰不到，就是 **15**。
    - **機率**：$\frac{15}{6^3}=\frac{15}{216}=$ **$\frac{5}{72}$**。

    我用程式把 $6^3$ 種結果全部數過，答案一樣。


**P-3.** 擲 3 顆骰子，總和是 12 的機率？

??? quiz "看完整解答"
    - **變成整數解**：$x_1+x_2+x_3=12$、$1\le x_i\le6$。
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+y_2+y_3=9$、$0\le y_i\le5$。
    - **不管上限（55）**：$\binom{9+2}{2}=55$。
    - **某 1 個 $\ge6$（30）**：先塞 $6$，剩 3，$\binom{3}{1}\binom{5}{2}=3\times10$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 9，不可能。
    - **好的情況**：$55-30=$ **25**。
    - **機率**：$\frac{25}{6^3}=$ **$\frac{25}{216}$**。

    我用程式把 $6^3$ 種結果全部數過，答案一樣。


**P-4.** 擲 4 顆骰子，總和是 10 的機率？

??? quiz "看完整解答"
    - **變成整數解**：$x_1+\cdots+x_4=10$、$1\le x_i\le6$。
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+\cdots+y_4=6$、$0\le y_i\le5$。
    - **不管上限（84）**：$\binom{6+3}{3}=84$。
    - **某 1 個 $\ge6$（4）**：先塞 $6$，剩 0，$\binom{4}{1}\binom{3}{3}=4\times1$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 6，不可能。
    - **好的情況**：$84-4=$ **80**。
    - **機率**：$\frac{80}{6^4}=\frac{80}{1296}=$ **$\frac{5}{81}$**。

    我用程式把 $6^4$ 種結果全部數過，答案一樣。


**P-5.** 擲 4 顆骰子，總和是 14 的機率？

??? quiz "看完整解答"
    - **變成整數解**：$x_1+\cdots+x_4=14$、$1\le x_i\le6$。
    - **先扣下限**：令 $y_i=x_i-1$，變成 $y_1+\cdots+y_4=10$、$0\le y_i\le5$。
    - **不管上限（286）**：$\binom{10+3}{3}=286$。
    - **某 1 個 $\ge6$（140）**：先塞 $6$，剩 4，$\binom{4}{1}\binom{7}{3}=4\times35$。
    - **某 2 個 $\ge6$（0）**：要先塞 $12$，超過 10，不可能。
    - **好的情況**：$286-140=$ **146**。
    - **機率**：$\frac{146}{6^4}=\frac{146}{1296}=$ **$\frac{73}{648}$**。

    我用程式把 $6^4$ 種結果全部數過，答案一樣。


**P-6.** 擲 3 顆骰子，總和至少 16 的機率？

??? quiz "看完整解答"
    - **總和 16、17、18 分開數**：18 只有 (6,6,6) 1 種；17 是兩個 6 一個 5，3 種；16 是 (6,6,4) 3 種加 (6,5,5) 3 種，共 6 種。
    - **好的（10 種）**：$1+3+6$。
    - **答案**：$\frac{10}{216}=$ **$\frac{5}{108}$**。

    我用程式把 $6^3$ 種結果全部數過，答案一樣。


### 9.4 考古題變化題 {#u9-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [115 B1](#ex-115-b1)・換數字）公平骰子擲 4 次，總和為 14 的機率是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：次數和總和都換了；排容的做法一樣，先平移下限、再扣掉超過上限的。
    - **平移下限**：$x_1+\cdots+x_4=14$、$1\le x_i\le6$。令 $y_i=x_i-1$：$y_1+\cdots+y_4=10$、$0\le y_i\le5$。
    - **不管上限**：$\binom{10+3}{3}=\binom{13}{3}=286$。
    - **扣掉某一個 $y_i\ge6$**：先塞 6，剩 4 分給 4 個：$\binom{7}{3}=35$；選哪一個 4 種：$140$。
    - **兩個同時 $\ge6$**：至少 12，超過 10，不可能。
    - **個數**：$286-140=146$。
    - **答案**：$\frac{146}{6^4}=\frac{146}{1296}=$ **$\frac{73}{648}$**（約 0.113）。

    我用程式把 $6^4$ 種結果全部列出來數過，答案一樣。


**考古變化 2.**（改自 [115 A10](#ex-115-a10)・改條件）甲有 3 元、乙有 7 元，每局公平地賭 1 元，直到一人輸光。(a) 期望要賭幾局？(b) 甲最後贏走全部 10 元的機率是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：兩人的錢不一樣多，還多問了「誰贏」的機率。
    - **(a)**：賭徒破產問題的期望局數是 $ab$：$3\times7=$ **21** 局。推導跟原題一樣：$E_k=1+\frac12E_{k-1}+\frac12E_{k+1}$，$E_0=E_{10}=0$，解得 $E_k=k(10-k)$，$E_3=21$。
    - **(b)**：令 $W_k$ ＝ 甲有 $k$ 元時最後贏光的機率。$W_k=\frac12W_{k-1}+\frac12W_{k+1}$，$W_0=0$、$W_{10}=1$。
        - 這個式子說 $W_k$ 是左右兩個的平均。兩邊乘 2 再移項：$W_{k+1}-W_k=W_k-W_{k-1}$，相鄰的差都一樣，是等差數列（畫出來是一條直線）。從 $W_0=0$ 走 10 步到 $W_{10}=1$，每步加 $\frac1{10}$：$W_k=\frac{k}{10}$。
        - $W_3=$ **$\frac{3}{10}$**。
    - **直覺**：公平的賭局，期望的錢不會變。最後甲只會是 0 元或 10 元，$10\times W_3=3$，所以 $W_3=\frac3{10}$。

    我用程式把這些方程式用分數精確地解過，答案一樣。


**考古變化 3.**（改自 [115 A10](#ex-115-a10)・改條件）甲、乙各有 5 元，每局甲贏的機率是 $\frac23$、乙贏的機率是 $\frac13$，每局賭 1 元，直到一人輸光。甲最後贏光的機率是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：賭局不公平了，「$W_k$ 是一條直線」不再成立，要解遞迴。
    - **列式**：$W_k=\frac23W_{k+1}+\frac13W_{k-1}$，$W_0=0$、$W_{10}=1$。
    - **特徵方程**（[4.2](#u4-2)）：代 $W_k=r^k$，兩邊除以 $r^{k-1}$：$r=\frac23r^2+\frac13$，即 $\frac23r^2-r+\frac13=0$。乘 3：$2r^2-3r+1=(2r-1)(r-1)=0$，$r=1,\ \frac12$。所以 $W_k=A\cdot1^k+B\left(\frac12\right)^k=A+B\left(\frac12\right)^k$。
    - **代邊界**：$W_0=A+B=0$，所以 $B=-A$；$W_{10}=A+\frac{B}{1024}=A\left(1-\frac1{1024}\right)=\frac{1023}{1024}A=1$。得 $A=\frac{1024}{1023}$、$B=-\frac{1024}{1023}$。
    - **$k=5$**：$W_5=\frac{1024}{1023}\left(1-\frac{1}{32}\right)=\frac{1024}{1023}\cdot\frac{31}{32}=\frac{32\times31}{1023}=$ **$\frac{32}{33}$**（$1023=33\times31$，約掉 31）。
    - **一般公式**：$W_k=\frac{1-(q/p)^k}{1-(q/p)^N}$，這裡 $\frac qp=\frac12$、$N=10$。

    我用程式把這些方程式用分數精確地解過，答案一樣。


### 單元 9 小考 {#u9-quiz}

**9-1.** 擲 3 顆骰子，總和為 10 的機率？

??? quiz "看答案"
    $x_1+x_2+x_3=10$、$1\le x_i\le6$。令 $y_i=x_i-1$：$y_1+y_2+y_3=7$、$0\le y_i\le5$。

    - 不管上限：$\binom{7+2}{2}=\binom92=36$
    - 某 1 個 $y_i\ge6$：先塞 6，剩 1，$\binom{1+2}{2}=3$；選哪個 3 種 → 9
    - 某 2 個 $\ge6$：要 12 ＞ 7，不可能

    $36-9=27$ 種。機率 $\frac{27}{6^3}=\frac{27}{216}=$ **$\frac18$**。

**9-2.** 兩人分別有 3 元和 7 元，公平賭局直到一人輸光，期望局數？

??? quiz "看答案"
    $3\times7=21$。

## 單元 10：圖論基礎 {#u10}

!!! key "一句話重點"
    100、101、104、105、106 年都考過圖論（106 年一題就 30%），107、110–115 年只考過 115 年的 Ramsey（在 [6.3](#u6-3)）。題目**幾乎都是證明題**，常用的套路只有三種：看最長的路徑、數度數、反證法。先把名詞看懂（每個名詞都配了圖），再記三個公式：握手定理、樹有 $n-1$ 條邊、Euler 公式 $v-e+f=2$。

### 10.0 觀念課：點和線 {#u10-0}

圖論的「圖」不是函數圖形，而是**一些點，加上把某些點兩兩連起來的線**。它只記錄「誰跟誰有關係」：人和朋友、城市和道路、網頁和超連結，都能畫成這種圖。這一節把考題會用到的名詞一個一個配圖講清楚，後面的證明都在用這些名詞。

#### 點、邊、相鄰

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="一個有 5 個點、6 條邊的圖：1 連到 2、3；2 連到 3、4；3 連到 4；4 連到 5。">
<line class="ln" x1="83.7" y1="59" x2="156.3" y2="43"/>
<line class="ln" x1="77.4" y1="73.9" x2="112.6" y2="130.1"/>
<line class="ln" x1="163.8" y1="52.6" x2="126.2" y2="129.4"/>
<line class="ln" x1="179.8" y1="50" x2="230.2" y2="102"/>
<line class="ln" x1="133.6" y1="138.6" x2="226.4" y2="115.4"/>
<line class="ln" x1="252.1" y1="119.1" x2="309.9" y2="152.9"/>
<circle class="box" cx="70" cy="62" r="14"/>
<text x="70" y="62" text-anchor="middle" dominant-baseline="central">1</text>
<circle class="box" cx="170" cy="40" r="14"/>
<text x="170" y="40" text-anchor="middle" dominant-baseline="central">2</text>
<circle class="box" cx="120" cy="142" r="14"/>
<text x="120" y="142" text-anchor="middle" dominant-baseline="central">3</text>
<circle class="box" cx="240" cy="112" r="14"/>
<text x="240" y="112" text-anchor="middle" dominant-baseline="central">4</text>
<circle class="box" cx="322" cy="160" r="14"/>
<text x="322" y="160" text-anchor="middle" dominant-baseline="central">5</text>
<text x="300" y="40" text-anchor="middle" dominant-baseline="central" class="sm ta">點（vertex）</text>
<line class="arw-a" x1="296" y1="52" x2="258.4" y2="93.1"/>
<polygon class="ah-a" points="253,99 255.2,90.1 261.6,96.1"/>
<text x="22" y="182" text-anchor="start" dominant-baseline="central" class="sm tb">邊（edge）</text>
<line class="arw-b" x1="58" y1="170" x2="88.1" y2="117"/>
<polygon class="ah-b" points="92,110 91.9,119.1 84.2,114.8"/>
</svg>
<figcaption>5 個點、6 條邊：V＝{1, 2, 3, 4, 5}，E＝{12, 13, 23, 24, 34, 45}</figcaption>
</figure>

- **圖（graph）** 寫成 $G=(V,E)$：$V$ 是點（vertex，也叫頂點、節點）的集合，$E$ 是邊（edge）的集合。
- 每條邊連接兩個點，用兩個端點的名字來叫它：上圖的邊 24 連接點 2 和點 4。
- 兩點之間有邊，就說它們**相鄰（adjacent）**，互為**鄰居（neighbor）**。上圖 4 的鄰居是 2、3、5；1 和 4 不相鄰。
- 一條邊和它的兩個端點**相接（incident）**。「edges incident to v」就是一端在 v 的邊（[101 Q4](#ex-101-q4) 的題目用這個字）。
- 點數常寫成 $n$ 或 $|V|$，邊數常寫成 $m$、$e$ 或 $|E|$。

**圖只記錄誰跟誰相連**。點擺在哪裡、邊畫直的還是彎的、畫得長還是短、有沒有交叉，都不重要：

<figure class="fig">
<svg viewBox="0 0 360 190" role="img" aria-label="同一個圖的兩種畫法：左邊照上一張的位置，右邊把 5 個點排成五邊形，誰跟誰相連完全一樣。">
<line class="ln" x1="42.5" y1="46.5" x2="89.5" y2="33.5"/>
<line class="ln" x1="35.3" y1="61.9" x2="56.7" y2="110.1"/>
<line class="ln" x1="96.8" y1="41.9" x2="67.2" y2="110.1"/>
<line class="ln" x1="106.7" y1="42.1" x2="125.3" y2="89.9"/>
<line class="ln" x1="74.5" y1="118.3" x2="117.5" y2="105.7"/>
<line class="ln" x1="136.1" y1="113.5" x2="155.9" y2="150.5"/>
<circle class="box" cx="30" cy="50" r="13"/>
<text x="30" y="50" text-anchor="middle" dominant-baseline="central">1</text>
<circle class="box" cx="102" cy="30" r="13"/>
<text x="102" y="30" text-anchor="middle" dominant-baseline="central">2</text>
<circle class="box" cx="62" cy="122" r="13"/>
<text x="62" y="122" text-anchor="middle" dominant-baseline="central">3</text>
<circle class="box" cx="130" cy="102" r="13"/>
<text x="130" y="102" text-anchor="middle" dominant-baseline="central">4</text>
<circle class="box" cx="162" cy="162" r="13"/>
<text x="162" y="162" text-anchor="middle" dominant-baseline="central">5</text>
<line class="ln" x1="292.5" y1="41.6" x2="334.3" y2="72"/>
<line class="ln" x1="286" y1="46.4" x2="316.8" y2="141"/>
<line class="ln" x1="340.8" y1="92" x2="324.8" y2="141"/>
<line class="ln" x1="334.3" y1="87.2" x2="253.7" y2="145.8"/>
<line class="ln" x1="307.8" y1="153.4" x2="256.2" y2="153.4"/>
<line class="ln" x1="239.2" y1="141" x2="223.2" y2="92"/>
<circle class="box" cx="282" cy="34" r="13"/>
<text x="282" y="34" text-anchor="middle" dominant-baseline="central">1</text>
<circle class="box" cx="344.8" cy="79.6" r="13"/>
<text x="344.8" y="79.6" text-anchor="middle" dominant-baseline="central">2</text>
<circle class="box" cx="320.8" cy="153.4" r="13"/>
<text x="320.8" y="153.4" text-anchor="middle" dominant-baseline="central">3</text>
<circle class="box" cx="243.2" cy="153.4" r="13"/>
<text x="243.2" y="153.4" text-anchor="middle" dominant-baseline="central">4</text>
<circle class="box" cx="219.2" cy="79.6" r="13"/>
<text x="219.2" y="79.6" text-anchor="middle" dominant-baseline="central">5</text>
<text x="196" y="104" text-anchor="middle" dominant-baseline="central" class="ta">＝</text>
</svg>
<figcaption>左右是同一個圖：只看「誰跟誰相連」，點擺在哪裡、邊畫多長、有沒有交叉都沒關係</figcaption>
</figure>

所以判斷兩張圖是不是同一個，要比的是「每個點的鄰居是誰」，不是看長相。

#### loop、重邊、簡單圖

<figure class="fig">
<svg viewBox="0 0 360 186" role="img" aria-label="左邊的圖在 A 有一條自己連到自己的 loop，B、C 之間有兩條邊，不是簡單圖；右邊的三角形是簡單圖。">
<path class="la" d="M79,100 C36,62 30,150 79,113"/>
<path class="la" d="M165.2,70.3 Q146,105 165.2,139.7"/>
<path class="la" d="M178.8,70.3 Q198,105 178.8,139.7"/>
<line class="ln" x1="104" y1="98.8" x2="160" y2="65.2"/>
<line class="ln" x1="104.1" y1="113" x2="159.9" y2="145"/>
<circle class="box" cx="92" cy="106" r="14"/>
<text x="92" y="106" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="172" cy="58" r="14"/>
<text x="172" y="58" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="172" cy="152" r="14"/>
<text x="172" y="152" text-anchor="middle" dominant-baseline="central">C</text>
<text x="42" y="66" text-anchor="middle" dominant-baseline="central" class="sm ta">loop</text>
<text x="196" y="106" text-anchor="start" dominant-baseline="central" class="sm ta">重邊</text>
<text x="110" y="14" text-anchor="middle" dominant-baseline="central" class="sm">不是簡單圖</text>
<line class="ln" x1="293.8" y1="64.6" x2="260.2" y2="133.4"/>
<line class="ln" x1="306.2" y1="64.6" x2="339.8" y2="133.4"/>
<line class="ln" x1="268" y1="146" x2="332" y2="146"/>
<circle class="box" cx="300" cy="52" r="14"/>
<text x="300" y="52" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="box" cx="254" cy="146" r="14"/>
<text x="254" y="146" text-anchor="middle" dominant-baseline="central">E</text>
<circle class="box" cx="346" cy="146" r="14"/>
<text x="346" y="146" text-anchor="middle" dominant-baseline="central">F</text>
<text x="300" y="14" text-anchor="middle" dominant-baseline="central" class="sm tc">簡單圖</text>
</svg>
<figcaption>左：A 有 loop（自己連自己）、B 和 C 之間有兩條邊（重邊），不是簡單圖。右：沒有 loop、兩點之間最多一條邊，是簡單圖</figcaption>
</figure>

- **loop**：兩端是同一個點的邊（自己連自己）。
- **重邊（multiple edges）**：同樣兩個點之間有兩條以上的邊。
- **簡單圖（simple graph）**：沒有 loop、也沒有重邊。題目沒特別說，通常就是簡單圖。注意 loop-free 只保證沒有 loop，沒說沒有重邊（[104 Q6](#ex-104-q6) 會碰到）。

**簡單圖的兩個上限**（證明題常用）：

- 每個點最多連到**其他** $n-1$ 個點，所以度數（下一段）最多是 $n-1$。
- 每兩個點最多一條邊，所以整個圖最多 $\binom n2$ 條邊。

#### 度數

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="圖 1 到 5 加上沒有邊的點 6。度數：1 是 2，2 是 3，3 是 3，4 是 3，5 是 1，6 是 0。">
<line class="ln" x1="83.7" y1="59" x2="156.3" y2="43"/>
<line class="ln" x1="77.4" y1="73.9" x2="112.6" y2="130.1"/>
<line class="ln" x1="163.8" y1="52.6" x2="126.2" y2="129.4"/>
<line class="ln" x1="179.8" y1="50" x2="230.2" y2="102"/>
<line class="ln" x1="133.6" y1="138.6" x2="226.4" y2="115.4"/>
<line class="ln" x1="252.1" y1="119.1" x2="309.9" y2="152.9"/>
<circle class="box" cx="70" cy="62" r="14"/>
<text x="70" y="62" text-anchor="middle" dominant-baseline="central">1</text>
<circle class="box" cx="170" cy="40" r="14"/>
<text x="170" y="40" text-anchor="middle" dominant-baseline="central">2</text>
<circle class="box" cx="120" cy="142" r="14"/>
<text x="120" y="142" text-anchor="middle" dominant-baseline="central">3</text>
<circle class="box" cx="240" cy="112" r="14"/>
<text x="240" y="112" text-anchor="middle" dominant-baseline="central">4</text>
<circle class="box" cx="322" cy="160" r="14"/>
<text x="322" y="160" text-anchor="middle" dominant-baseline="central">5</text>
<circle class="box" cx="318" cy="54" r="14"/>
<text x="318" y="54" text-anchor="middle" dominant-baseline="central">6</text>
<text x="44" y="50" text-anchor="middle" dominant-baseline="central" class="tb">2</text>
<text x="194" y="24" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="94" y="154" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="242" y="84" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="346" y="174" text-anchor="middle" dominant-baseline="central" class="ta">1</text>
<text x="318" y="82" text-anchor="middle" dominant-baseline="central" class="tb">0</text>
<text x="180" y="200" text-anchor="middle" dominant-baseline="central" class="sm">2＋3＋3＋3＋1＋0 ＝ 12 ＝ 2 × 6 條邊</text>
</svg>
<figcaption>點旁邊的數字是度數（紅色是奇數、藍色是偶數）。6 沒有邊，度數 0，叫孤立點；5 只有一條邊，度數 1</figcaption>
</figure>

**度數（degree）** $\deg(v)$：一端在 v 的邊有幾條（loop 的兩端都在 v，算 2）。看點旁邊伸出幾條線就好。

- 度數 0 的點叫**孤立點（isolated vertex）**，上圖的 6。
- 度數 1 的點叫**葉子（leaf）**，上圖的 5。樹的題目一直在用這個名詞。
- 最小度數寫成 $\delta(G)$，最大度數寫成 $\Delta(G)$。上圖 $\delta=0$、$\Delta=3$。「minimum degree ≥ k」（[101 Q4](#ex-101-q4)）就是每個點都至少連出 k 條邊。

#### 握手定理：度數加起來是邊數的兩倍

$$\sum_{v\in V}\deg(v)=2|E|$$

<figure class="fig">
<svg viewBox="0 0 360 206" role="img" aria-label="同一個圖，每條邊靠近兩個端點的地方各畫一個紅點，一共 12 個紅點。">
<line class="ln" x1="83.7" y1="59" x2="156.3" y2="43"/>
<line class="ln" x1="77.4" y1="73.9" x2="112.6" y2="130.1"/>
<line class="ln" x1="163.8" y1="52.6" x2="126.2" y2="129.4"/>
<line class="ln" x1="179.8" y1="50" x2="230.2" y2="102"/>
<line class="ln" x1="133.6" y1="138.6" x2="226.4" y2="115.4"/>
<line class="ln" x1="252.1" y1="119.1" x2="309.9" y2="152.9"/>
<circle class="box" cx="70" cy="62" r="14"/>
<text x="70" y="62" text-anchor="middle" dominant-baseline="central">1</text>
<circle class="box" cx="170" cy="40" r="14"/>
<text x="170" y="40" text-anchor="middle" dominant-baseline="central">2</text>
<circle class="box" cx="120" cy="142" r="14"/>
<text x="120" y="142" text-anchor="middle" dominant-baseline="central">3</text>
<circle class="box" cx="240" cy="112" r="14"/>
<text x="240" y="112" text-anchor="middle" dominant-baseline="central">4</text>
<circle class="box" cx="322" cy="160" r="14"/>
<text x="322" y="160" text-anchor="middle" dominant-baseline="central">5</text>
<circle class="ah-a" cx="91.5" cy="57.3" r="4"/>
<circle class="ah-a" cx="148.5" cy="44.7" r="4"/>
<circle class="ah-a" cx="81.7" cy="80.7" r="4"/>
<circle class="ah-a" cx="108.3" cy="123.3" r="4"/>
<circle class="ah-a" cx="160.3" cy="59.8" r="4"/>
<circle class="ah-a" cx="129.7" cy="122.2" r="4"/>
<circle class="ah-a" cx="185.3" cy="55.8" r="4"/>
<circle class="ah-a" cx="224.7" cy="96.2" r="4"/>
<circle class="ah-a" cx="141.3" cy="136.7" r="4"/>
<circle class="ah-a" cx="218.7" cy="117.3" r="4"/>
<circle class="ah-a" cx="259" cy="123.1" r="4"/>
<circle class="ah-a" cx="303" cy="148.9" r="4"/>
<text x="180" y="194" text-anchor="middle" dominant-baseline="central" class="sm">紅點一共 12 個 ＝ 6 條邊 × 每條 2 個</text>
</svg>
<figcaption>每條邊在兩端各點一個紅點：一個點旁邊有幾個紅點，度數就是多少。所以度數全部加起來，就是紅點的總數 2 × 邊數</figcaption>
</figure>

**為什麼**：在每條邊的兩端各畫一個紅點。一個點的度數，就是它旁邊有幾個紅點，所以全部的度數加起來 ＝ 紅點總數。另一方面，每條邊剛好 2 個紅點，紅點總數 ＝ $2|E|$。同一堆紅點用兩種方法數，結果一定一樣。

名字的由來：一群人互相握手，每握一次手，兩個人各算一次，所以「每個人握手次數的總和」是握手次數的兩倍。

**推論：度數是奇數的點一定有偶數個。** 度數總和是偶數。度數是偶數的那些點加起來是偶數，所以度數是奇數的那些點加起來也是偶數；一堆奇數加起來要是偶數，個數一定是偶數。上圖奇數度的點是 2、3、4、5，四個。

**常見用法**：

- 知道度數求邊數：邊數 ＝ 度數總和 ÷ 2。
- 判斷一組度數畫不畫得出來：總和是奇數就一定畫不出來。
- 算特殊圖的邊數（下面的 $K_n$、$Q_k$）。

**T-1.** 一個圖有 5 個點，度數分別是 3、3、2、2、1，畫得出來嗎？

??? quiz "看答案"
    **畫不出來**。度數加起來 $3+3+2+2+1=11$ 是奇數，但握手定理說總和一定是 $2|E|$（偶數）。換個說法：度數是奇數的點有 3、3、1 三個，奇數個，不可能。

#### 走法、路徑、環

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="三個同樣的梯子形圖。左邊標出路徑 A B C D E；中間標出環 B C D E B；右邊標出走法 A B E D C B，B 走了兩次。">
<line class="la" x1="31" y1="42" x2="49" y2="42"/>
<line class="la" x1="71" y1="42" x2="89" y2="42"/>
<line class="la" x1="100" y1="53" x2="100" y2="83"/>
<line class="la" x1="89" y1="94" x2="71" y2="94"/>
<line class="ln" x1="49" y1="94" x2="31" y2="94"/>
<line class="ln" x1="20" y1="83" x2="20" y2="53"/>
<line class="ln" x1="60" y1="53" x2="60" y2="83"/>
<circle class="box" cx="20" cy="42" r="11"/>
<text x="20" y="42" text-anchor="middle" dominant-baseline="central" class="k">A</text>
<circle class="box" cx="60" cy="42" r="11"/>
<text x="60" y="42" text-anchor="middle" dominant-baseline="central" class="k">B</text>
<circle class="box" cx="100" cy="42" r="11"/>
<text x="100" y="42" text-anchor="middle" dominant-baseline="central" class="k">C</text>
<circle class="box" cx="20" cy="94" r="11"/>
<text x="20" y="94" text-anchor="middle" dominant-baseline="central" class="k">F</text>
<circle class="box" cx="60" cy="94" r="11"/>
<text x="60" y="94" text-anchor="middle" dominant-baseline="central" class="k">E</text>
<circle class="box" cx="100" cy="94" r="11"/>
<text x="100" y="94" text-anchor="middle" dominant-baseline="central" class="k">D</text>
<text x="60" y="12" text-anchor="middle" dominant-baseline="central" class="sm">路徑（path）</text>
<text x="60" y="126" text-anchor="middle" dominant-baseline="central" class="sm mono">A→B→C→D→E</text>
<text x="60" y="143" text-anchor="middle" dominant-baseline="central" class="sm">長度 4</text>
<line class="ln" x1="151" y1="42" x2="169" y2="42"/>
<line class="lb" x1="191" y1="42" x2="209" y2="42"/>
<line class="lb" x1="220" y1="53" x2="220" y2="83"/>
<line class="lb" x1="209" y1="94" x2="191" y2="94"/>
<line class="ln" x1="169" y1="94" x2="151" y2="94"/>
<line class="ln" x1="140" y1="83" x2="140" y2="53"/>
<line class="lb" x1="180" y1="53" x2="180" y2="83"/>
<circle class="box" cx="140" cy="42" r="11"/>
<text x="140" y="42" text-anchor="middle" dominant-baseline="central" class="k">A</text>
<circle class="box" cx="180" cy="42" r="11"/>
<text x="180" y="42" text-anchor="middle" dominant-baseline="central" class="k">B</text>
<circle class="box" cx="220" cy="42" r="11"/>
<text x="220" y="42" text-anchor="middle" dominant-baseline="central" class="k">C</text>
<circle class="box" cx="140" cy="94" r="11"/>
<text x="140" y="94" text-anchor="middle" dominant-baseline="central" class="k">F</text>
<circle class="box" cx="180" cy="94" r="11"/>
<text x="180" y="94" text-anchor="middle" dominant-baseline="central" class="k">E</text>
<circle class="box" cx="220" cy="94" r="11"/>
<text x="220" y="94" text-anchor="middle" dominant-baseline="central" class="k">D</text>
<text x="180" y="12" text-anchor="middle" dominant-baseline="central" class="sm">環（cycle）</text>
<text x="180" y="126" text-anchor="middle" dominant-baseline="central" class="sm mono">B→C→D→E→B</text>
<text x="180" y="143" text-anchor="middle" dominant-baseline="central" class="sm">長度 4</text>
<line class="lt" x1="271" y1="42" x2="289" y2="42"/>
<line class="lt" x1="311" y1="42" x2="329" y2="42"/>
<line class="lt" x1="340" y1="53" x2="340" y2="83"/>
<line class="lt" x1="329" y1="94" x2="311" y2="94"/>
<line class="ln" x1="289" y1="94" x2="271" y2="94"/>
<line class="ln" x1="260" y1="83" x2="260" y2="53"/>
<line class="lt" x1="300" y1="53" x2="300" y2="83"/>
<text x="280" y="42" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
<text x="320" y="42" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
<text x="340" y="68" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
<text x="320" y="94" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
<text x="300" y="68" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
<circle class="box" cx="260" cy="42" r="11"/>
<text x="260" y="42" text-anchor="middle" dominant-baseline="central" class="k">A</text>
<circle class="ft" cx="300" cy="42" r="11"/>
<text x="300" y="42" text-anchor="middle" dominant-baseline="central" class="k">B</text>
<circle class="box" cx="340" cy="42" r="11"/>
<text x="340" y="42" text-anchor="middle" dominant-baseline="central" class="k">C</text>
<circle class="box" cx="260" cy="94" r="11"/>
<text x="260" y="94" text-anchor="middle" dominant-baseline="central" class="k">F</text>
<circle class="box" cx="300" cy="94" r="11"/>
<text x="300" y="94" text-anchor="middle" dominant-baseline="central" class="k">E</text>
<circle class="box" cx="340" cy="94" r="11"/>
<text x="340" y="94" text-anchor="middle" dominant-baseline="central" class="k">D</text>
<text x="300" y="12" text-anchor="middle" dominant-baseline="central" class="sm">走法（walk）</text>
<text x="300" y="126" text-anchor="middle" dominant-baseline="central" class="sm mono">A→B→E→D→C→B</text>
<text x="300" y="143" text-anchor="middle" dominant-baseline="central" class="sm tt">B 經過兩次</text>
</svg>
<figcaption>左：路徑，點都不重複；中：環，繞一圈回到起點；右：走法可以重複（B 經過兩次，邊上的數字是順序），所以不是路徑。長度都是數邊數</figcaption>
</figure>

沿著邊從一個點走到另一個點，依照「能不能重複」分成三種。上圖三張是同一個圖（6 個點、7 條邊，長得像梯子），各標一種：

- **走法（walk）**：沿著邊一步一步走，點和邊都可以重複。右圖 A→B→E→D→C→B，B 經過兩次。
- **路徑（path）**：**點都不重複**的走法。左圖 A→B→C→D→E。
- **環（cycle）**：走一圈回到起點，除了起點＝終點，其他點都不重複。中圖 B→C→D→E→B。簡單圖的環至少 3 個點（兩個點之間只有一條邊，繞不回來）。

**長度（length）** 是走過幾條**邊**，不是幾個點：路徑 $v_0,v_1,\dots,v_k$ 有 $k+1$ 個點，長度是 $k$。上圖的路徑和環長度都是 4，走法是 5。

頭尾是同一點的走法叫**封閉走法（closed walk）**；環就是「中間沒有重複的點」的封閉走法（[106 Q4](#ex-106-q4) 會用到）。

#### 連通、連通分量

<figure class="fig">
<svg viewBox="0 0 360 192" role="img" aria-label="一個不連通的圖：A、B、C 連成三角形；D、E 一條邊；F 單獨一個點。">
<ellipse class="rb" cx="86" cy="86" rx="74" ry="64"/>
<ellipse class="rc" cx="224" cy="92" rx="52" ry="62"/>
<circle class="rk" cx="322" cy="92" r="30"/>
<line class="ln" x1="57.6" y1="66.9" x2="108.4" y2="55.1"/>
<line class="ln" x1="117.2" y1="65.1" x2="98.8" y2="114.9"/>
<line class="ln" x1="84.9" y1="117.4" x2="53.1" y2="80.6"/>
<line class="ln" x1="208.4" y1="71.2" x2="239.6" y2="112.8"/>
<circle class="box" cx="44" cy="70" r="14"/>
<text x="44" y="70" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="122" cy="52" r="14"/>
<text x="122" y="52" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="94" cy="128" r="14"/>
<text x="94" y="128" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="200" cy="60" r="14"/>
<text x="200" y="60" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="box" cx="248" cy="124" r="14"/>
<text x="248" y="124" text-anchor="middle" dominant-baseline="central">E</text>
<circle class="box" cx="322" cy="92" r="14"/>
<text x="322" y="92" text-anchor="middle" dominant-baseline="central">F</text>
<text x="86" y="172" text-anchor="middle" dominant-baseline="central" class="sm tb">{A, B, C}</text>
<text x="224" y="172" text-anchor="middle" dominant-baseline="central" class="sm tc">{D, E}</text>
<text x="322" y="172" text-anchor="middle" dominant-baseline="central" class="sm tk">{F}</text>
</svg>
<figcaption>這個圖不連通，分成 3 個連通分量：{A, B, C}、{D, E}、{F}。同一塊裡互相走得到，不同塊之間沒有任何邊</figcaption>
</figure>

- **連通（connected）**：任兩點之間都有路徑（走得到）。
- 不連通的圖會分成好幾塊，每一塊叫一個**連通分量（connected component）**：同一塊裡的點互相走得到，不同塊之間**沒有任何邊**。上圖有 3 個連通分量；單獨一個點（F）也算一塊。

證明題常這樣用：「假設 G 不連通」→ 取兩個在不同分量的點 x、y → x 的鄰居只能在 x 自己那一塊（[104 Q6](#ex-104-q6)）。

#### 常見的圖

**完全圖 $K_n$**：n 個點，每兩點之間都有一條邊。

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="完全圖 K1 到 K5：K1 一個點；K2 兩點一條邊；K3 三角形；K4 正方形加兩條對角線；K5 五邊形加五角星。">
<circle class="dot" cx="24" cy="64" r="5"/>
<text x="24" y="118" text-anchor="middle" dominant-baseline="central">K₁</text>
<text x="24" y="140" text-anchor="middle" dominant-baseline="central" class="sm">0 條</text>
<line class="ln" x1="67" y1="64" x2="93" y2="64"/>
<circle class="dot" cx="62" cy="64" r="5"/>
<circle class="dot" cx="98" cy="64" r="5"/>
<text x="80" y="118" text-anchor="middle" dominant-baseline="central">K₂</text>
<text x="80" y="140" text-anchor="middle" dominant-baseline="central" class="sm">1 條</text>
<line class="ln" x1="154.5" y1="44.3" x2="173.7" y2="77.7"/>
<line class="ln" x1="149.5" y1="44.3" x2="130.3" y2="77.7"/>
<line class="ln" x1="171.2" y1="82" x2="132.8" y2="82"/>
<circle class="dot" cx="152" cy="40" r="5"/>
<circle class="dot" cx="176.2" cy="82" r="5"/>
<circle class="dot" cx="127.8" cy="82" r="5"/>
<text x="152" y="118" text-anchor="middle" dominant-baseline="central">K₃</text>
<text x="152" y="140" text-anchor="middle" dominant-baseline="central" class="sm">3 條</text>
<line class="ln" x1="216.4" y1="41.4" x2="251.6" y2="41.4"/>
<line class="ln" x1="214.9" y1="44.9" x2="253.1" y2="83.1"/>
<line class="ln" x1="211.4" y1="46.4" x2="211.4" y2="81.6"/>
<line class="ln" x1="256.6" y1="46.4" x2="256.6" y2="81.6"/>
<line class="ln" x1="253.1" y1="44.9" x2="214.9" y2="83.1"/>
<line class="ln" x1="251.6" y1="86.6" x2="216.4" y2="86.6"/>
<circle class="dot" cx="211.4" cy="41.4" r="5"/>
<circle class="dot" cx="256.6" cy="41.4" r="5"/>
<circle class="dot" cx="256.6" cy="86.6" r="5"/>
<circle class="dot" cx="211.4" cy="86.6" r="5"/>
<text x="234" y="118" text-anchor="middle" dominant-baseline="central">K₄</text>
<text x="234" y="140" text-anchor="middle" dominant-baseline="central" class="sm">6 條</text>
<line class="ln" x1="322" y1="34.9" x2="346.3" y2="52.6"/>
<line class="ln" x1="319.5" y1="36.8" x2="336.4" y2="88.8"/>
<line class="ln" x1="316.5" y1="36.8" x2="299.6" y2="88.8"/>
<line class="ln" x1="314" y1="34.9" x2="289.7" y2="52.6"/>
<line class="ln" x1="348.8" y1="60.2" x2="339.5" y2="88.8"/>
<line class="ln" x1="346.3" y1="58.4" x2="302.1" y2="90.6"/>
<line class="ln" x1="345.3" y1="55.5" x2="290.7" y2="55.5"/>
<line class="ln" x1="333" y1="93.5" x2="303" y2="93.5"/>
<line class="ln" x1="333.9" y1="90.6" x2="289.7" y2="58.4"/>
<line class="ln" x1="296.5" y1="88.8" x2="287.2" y2="60.2"/>
<circle class="dot" cx="318" cy="32" r="5"/>
<circle class="dot" cx="350.3" cy="55.5" r="5"/>
<circle class="dot" cx="338" cy="93.5" r="5"/>
<circle class="dot" cx="298" cy="93.5" r="5"/>
<circle class="dot" cx="285.7" cy="55.5" r="5"/>
<text x="318" y="118" text-anchor="middle" dominant-baseline="central">K₅</text>
<text x="318" y="140" text-anchor="middle" dominant-baseline="central" class="sm">10 條</text>
</svg>
<figcaption>完全圖 Kₙ：每兩點都連一條邊。n 個點挑 2 個，共 C(n,2)＝n(n−1)/2 條邊</figcaption>
</figure>

**完全二分圖 $K_{m,n}$**：點分成兩群，一群 m 個、一群 n 個；**不同群**的每兩點都有邊，**同一群**裡完全沒有邊。

<figure class="fig">
<svg viewBox="0 0 360 172" role="img" aria-label="完全二分圖 K2,3 和 K3,3：上排的點連到下排的每一個點，同一排的點不相連。">
<line class="ln" x1="53.7" y1="52.3" x2="32.3" y2="113.7"/>
<line class="ln" x1="62.3" y1="52.3" x2="83.7" y2="113.7"/>
<line class="ln" x1="67.4" y1="49" x2="138.6" y2="117"/>
<line class="ln" x1="108.6" y1="49" x2="37.4" y2="117"/>
<line class="ln" x1="113.7" y1="52.3" x2="92.3" y2="113.7"/>
<line class="ln" x1="122.3" y1="52.3" x2="143.7" y2="113.7"/>
<circle class="fb" cx="58" cy="40" r="13"/>
<text x="58" y="40" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
<circle class="fb" cx="118" cy="40" r="13"/>
<text x="118" y="40" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
<circle class="fc" cx="28" cy="126" r="13"/>
<text x="28" y="126" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
<circle class="fc" cx="88" cy="126" r="13"/>
<text x="88" y="126" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
<circle class="fc" cx="148" cy="126" r="13"/>
<text x="148" y="126" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
<line class="ln" x1="216" y1="53" x2="216" y2="113"/>
<line class="ln" x1="223.4" y1="50.7" x2="268.6" y2="115.3"/>
<line class="ln" x1="226.6" y1="47.6" x2="325.4" y2="118.4"/>
<line class="ln" x1="268.6" y1="50.7" x2="223.4" y2="115.3"/>
<line class="ln" x1="276" y1="53" x2="276" y2="113"/>
<line class="ln" x1="283.4" y1="50.7" x2="328.6" y2="115.3"/>
<line class="ln" x1="325.4" y1="47.6" x2="226.6" y2="118.4"/>
<line class="ln" x1="328.6" y1="50.7" x2="283.4" y2="115.3"/>
<line class="ln" x1="336" y1="53" x2="336" y2="113"/>
<circle class="fb" cx="216" cy="40" r="13"/>
<text x="216" y="40" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
<circle class="fb" cx="276" cy="40" r="13"/>
<text x="276" y="40" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
<circle class="fb" cx="336" cy="40" r="13"/>
<text x="336" y="40" text-anchor="middle" dominant-baseline="central" class="k">a3</text>
<circle class="fc" cx="216" cy="126" r="13"/>
<text x="216" y="126" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
<circle class="fc" cx="276" cy="126" r="13"/>
<text x="276" y="126" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
<circle class="fc" cx="336" cy="126" r="13"/>
<text x="336" y="126" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
<text x="88" y="160" text-anchor="middle" dominant-baseline="central" class="sm">K₂,₃：2 × 3 ＝ 6 條</text>
<text x="276" y="160" text-anchor="middle" dominant-baseline="central" class="sm">K₃,₃：3 × 3 ＝ 9 條</text>
</svg>
<figcaption>完全二分圖 Kₘ,ₙ：點分成兩群（藍 m 個、綠 n 個），不同群的每兩點都相連，同一群完全不連</figcaption>
</figure>

**路徑 $P_n$、環 $C_n$**：n 個點排成一直線，或圍成一圈。

<figure class="fig">
<svg viewBox="0 0 360 172" role="img" aria-label="左邊是路徑圖 P5：5 個點排成一條線。右邊是環圖 C6：6 個點圍成一圈。">
<line class="ln" x1="33" y1="78" x2="45" y2="78"/>
<line class="ln" x1="67" y1="78" x2="79" y2="78"/>
<line class="ln" x1="101" y1="78" x2="113" y2="78"/>
<line class="ln" x1="135" y1="78" x2="147" y2="78"/>
<circle class="box" cx="22" cy="78" r="11"/>
<circle class="box" cx="56" cy="78" r="11"/>
<circle class="box" cx="90" cy="78" r="11"/>
<circle class="box" cx="124" cy="78" r="11"/>
<circle class="box" cx="158" cy="78" r="11"/>
<line class="ln" x1="285.5" y1="29.5" x2="313.2" y2="45.5"/>
<line class="ln" x1="322.8" y1="62" x2="322.8" y2="94"/>
<line class="ln" x1="313.2" y1="110.5" x2="285.5" y2="126.5"/>
<line class="ln" x1="266.5" y1="126.5" x2="238.8" y2="110.5"/>
<line class="ln" x1="229.2" y1="94" x2="229.2" y2="62"/>
<line class="ln" x1="238.8" y1="45.5" x2="266.5" y2="29.5"/>
<circle class="box" cx="276" cy="24" r="11"/>
<circle class="box" cx="322.8" cy="51" r="11"/>
<circle class="box" cx="322.8" cy="105" r="11"/>
<circle class="box" cx="276" cy="132" r="11"/>
<circle class="box" cx="229.2" cy="105" r="11"/>
<circle class="box" cx="229.2" cy="51" r="11"/>
<text x="90" y="156" text-anchor="middle" dominant-baseline="central" class="sm">P₅：5 個點、4 條邊</text>
<text x="276" y="156" text-anchor="middle" dominant-baseline="central" class="sm">C₆：6 個點、6 條邊</text>
</svg>
<figcaption>路徑圖 Pₙ：n 個點排成一條線，n−1 條邊。環圖 Cₙ：n 個點圍成一圈，n 條邊</figcaption>
</figure>

**k-cube $Q_k$**（超立方體）：點是長度 k 的 0/1 字串，兩個字串**剛好差一個位元**就相連。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="Q1 是兩個點 0、1 一條邊；Q2 是 00、10、11、01 圍成的正方形；Q3 是 8 個 3 位元字串組成的立方體。">
<line class="ln" x1="26" y1="65" x2="26" y2="121"/>
<circle class="box" cx="26" cy="52" r="13"/>
<text x="26" y="52" text-anchor="middle" dominant-baseline="central" class="k">0</text>
<circle class="box" cx="26" cy="134" r="13"/>
<text x="26" y="134" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<line class="ln" x1="92" y1="52" x2="136" y2="52"/>
<line class="ln" x1="78" y1="66" x2="78" y2="120"/>
<line class="ln" x1="150" y1="66" x2="150" y2="120"/>
<line class="ln" x1="92" y1="134" x2="136" y2="134"/>
<circle class="box" cx="78" cy="52" r="14"/>
<text x="78" y="52" text-anchor="middle" dominant-baseline="central" class="k">00</text>
<circle class="box" cx="150" cy="52" r="14"/>
<text x="150" y="52" text-anchor="middle" dominant-baseline="central" class="k">10</text>
<circle class="box" cx="78" cy="134" r="14"/>
<text x="78" y="134" text-anchor="middle" dominant-baseline="central" class="k">01</text>
<circle class="box" cx="150" cy="134" r="14"/>
<text x="150" y="134" text-anchor="middle" dominant-baseline="central" class="k">11</text>
<line class="ln" x1="211" y1="160" x2="269" y2="160"/>
<line class="ln" x1="196" y1="145" x2="196" y2="87"/>
<line class="ln" x1="208.7" y1="152.1" x2="241.3" y2="131.9"/>
<line class="ln" x1="284" y1="145" x2="284" y2="87"/>
<line class="ln" x1="296.7" y1="152.1" x2="329.3" y2="131.9"/>
<line class="ln" x1="211" y1="72" x2="269" y2="72"/>
<line class="ln" x1="208.7" y1="64.1" x2="241.3" y2="43.9"/>
<line class="ln" x1="269" y1="124" x2="327" y2="124"/>
<line class="ln" x1="254" y1="109" x2="254" y2="51"/>
<line class="ln" x1="296.7" y1="64.1" x2="329.3" y2="43.9"/>
<line class="ln" x1="342" y1="109" x2="342" y2="51"/>
<line class="ln" x1="269" y1="36" x2="327" y2="36"/>
<circle class="box" cx="196" cy="160" r="15"/>
<text x="196" y="160" text-anchor="middle" dominant-baseline="central" class="k">000</text>
<circle class="box" cx="284" cy="160" r="15"/>
<text x="284" y="160" text-anchor="middle" dominant-baseline="central" class="k">100</text>
<circle class="box" cx="196" cy="72" r="15"/>
<text x="196" y="72" text-anchor="middle" dominant-baseline="central" class="k">010</text>
<circle class="box" cx="284" cy="72" r="15"/>
<text x="284" y="72" text-anchor="middle" dominant-baseline="central" class="k">110</text>
<circle class="box" cx="254" cy="124" r="15"/>
<text x="254" y="124" text-anchor="middle" dominant-baseline="central" class="k">001</text>
<circle class="box" cx="342" cy="124" r="15"/>
<text x="342" y="124" text-anchor="middle" dominant-baseline="central" class="k">101</text>
<circle class="box" cx="254" cy="36" r="15"/>
<text x="254" y="36" text-anchor="middle" dominant-baseline="central" class="k">011</text>
<circle class="box" cx="342" cy="36" r="15"/>
<text x="342" y="36" text-anchor="middle" dominant-baseline="central" class="k">111</text>
<text x="26" y="180" text-anchor="middle" dominant-baseline="central" class="sm">Q₁</text>
<text x="114" y="180" text-anchor="middle" dominant-baseline="central" class="sm">Q₂</text>
<text x="270" y="186" text-anchor="middle" dominant-baseline="central" class="sm">Q₃</text>
</svg>
<figcaption>Qₖ 的點是長度 k 的 0/1 字串，剛好差一個位元就相連。Q₃ 有 2³＝8 個點、12 條邊，畫出來就是一個立方體</figcaption>
</figure>

| 圖 | 點數 | 邊數 |
|---|---|---|
| 完全圖 $K_n$ | $n$ | $\binom n2=\frac{n(n-1)}2$ |
| 完全二分圖 $K_{m,n}$ | $m+n$ | $mn$ |
| 路徑 $P_n$ | $n$ | $n-1$ |
| 環 $C_n$（$n\ge3$） | $n$ | $n$ |
| k-cube $Q_k$ | $2^k$ | $k\cdot2^{k-1}$ |

**邊數怎麼來的**：

- **$K_n$**：每兩點一條邊，等於從 n 個點挑 2 個：$\binom n2$。用握手定理也行：每個點連到其他 $n-1$ 個點，度數總和 $n(n-1)=2|E|$。
- **$K_{m,n}$**：每條邊是「第一群挑一個、第二群挑一個」，共 $m\times n$ 種挑法。
- **$Q_k$**：一個字串有 k 個位元，改掉其中任何一個就得到一個鄰居，所以每個點度數 k。度數總和 $k\cdot2^k=2|E|$，所以 $|E|=k\cdot2^{k-1}$。例：$Q_3$ 有 8 個點、12 條邊，剛好是立方體的 8 個角、12 條稜。

（有些書的 $P_n$ 下標是邊數，看題目怎麼定義。）

**T-2.** $K_{m,12}$ 有 72 條邊，m 是多少？$K_{3,4}$ 有幾個點、幾條邊？

??? quiz "看答案"
    $K_{m,n}$ 有 $mn$ 條邊：$12m=72$，**m ＝ 6**。$K_{3,4}$ 有 $3+4=$ **7 個點**、$3\times4=$ **12 條邊**。

#### 補圖

<figure class="fig">
<svg viewBox="0 0 360 192" role="img" aria-label="左邊是 5 個點的環（五邊形），右邊是它的補圖（五角星），也是 5 個點的環。">
<line class="ln" x1="94.5" y1="39.6" x2="132.4" y2="67.2"/>
<line class="ln" x1="138.9" y1="87.2" x2="124.5" y2="131.8"/>
<line class="ln" x1="107.4" y1="144.2" x2="60.6" y2="144.2"/>
<line class="ln" x1="43.5" y1="131.8" x2="29.1" y2="87.2"/>
<line class="ln" x1="35.6" y1="67.2" x2="73.5" y2="39.6"/>
<circle class="box" cx="84" cy="32" r="13"/>
<text x="84" y="32" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="143" cy="74.8" r="13"/>
<text x="143" y="74.8" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="120.4" cy="144.2" r="13"/>
<text x="120.4" y="144.2" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="47.6" cy="144.2" r="13"/>
<text x="47.6" y="144.2" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="25" cy="74.8" r="13"/>
<text x="25" y="74.8" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<line class="la" x1="280" y1="44.4" x2="308.4" y2="131.8"/>
<line class="la" x1="324.4" y1="82.5" x2="250.1" y2="136.5"/>
<line class="la" x1="301.9" y1="136.5" x2="227.6" y2="82.5"/>
<line class="la" x1="243.6" y1="131.8" x2="272" y2="44.4"/>
<line class="la" x1="230" y1="74.8" x2="322" y2="74.8"/>
<circle class="box" cx="276" cy="32" r="13"/>
<text x="276" y="32" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="335" cy="74.8" r="13"/>
<text x="335" y="74.8" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="312.4" cy="144.2" r="13"/>
<text x="312.4" y="144.2" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="239.6" cy="144.2" r="13"/>
<text x="239.6" y="144.2" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="217" cy="74.8" r="13"/>
<text x="217" y="74.8" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<line class="arw" x1="160" y1="94" x2="188" y2="94"/>
<polygon class="ah" points="196,94 188,98.4 188,89.6"/>
<text x="178" y="78" text-anchor="middle" dominant-baseline="central" class="sm">補圖</text>
<text x="84" y="180" text-anchor="middle" dominant-baseline="central" class="sm">C₅：5 條邊</text>
<text x="276" y="180" text-anchor="middle" dominant-baseline="central" class="sm ta">補圖：另外 5 條</text>
</svg>
<figcaption>C₅ 的補圖：原本的 5 條邊拿掉，原本沒連的 5 對補上，剛好是五角星（也是一個 5 點的環）。兩張的邊合起來就是 K₅ 的 10 條</figcaption>
</figure>

**補圖（complement）** $\bar G$（也寫成 $G^c$）：點跟 G 一樣；G 裡沒有邊的兩點，$\bar G$ 就連起來；G 裡有邊的，$\bar G$ 就不連。所以 G 和 $\bar G$ 的邊合起來，剛好是 $K_n$ 的全部邊，一條不多、一條不少：

$$|E(G)|+|E(\bar G)|=\binom n2$$

上圖 $C_5$ 有 5 條邊，補圖也是 5 條，$5+5=10=\binom52$。[100 Q4](#ex-100-q4) 的 (b) 就是靠這個等式。

#### 樹

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="三個圖：左邊是樹；中間多一條邊出現環，不是樹；右邊分成兩塊，不連通，也不是樹。">
<line class="ln" x1="54.6" y1="29.2" x2="35.4" y2="54.8"/>
<line class="ln" x1="65.4" y1="29.2" x2="84.6" y2="54.8"/>
<line class="ln" x1="26.7" y1="70.4" x2="17.3" y2="93.6"/>
<line class="ln" x1="33.3" y1="70.4" x2="42.7" y2="93.6"/>
<line class="ln" x1="92.2" y1="70.7" x2="97.8" y2="93.3"/>
<circle class="box" cx="60" cy="22" r="9"/>
<circle class="box" cx="30" cy="62" r="9"/>
<circle class="box" cx="90" cy="62" r="9"/>
<circle class="box" cx="14" cy="102" r="9"/>
<circle class="box" cx="46" cy="102" r="9"/>
<circle class="box" cx="100" cy="102" r="9"/>
<line class="ln" x1="174.6" y1="29.2" x2="155.4" y2="54.8"/>
<line class="ln" x1="185.4" y1="29.2" x2="204.6" y2="54.8"/>
<line class="la" x1="146.7" y1="70.4" x2="137.3" y2="93.6"/>
<line class="la" x1="153.3" y1="70.4" x2="162.7" y2="93.6"/>
<line class="ln" x1="212.2" y1="70.7" x2="217.8" y2="93.3"/>
<line class="la" x1="143" y1="102" x2="157" y2="102"/>
<circle class="box" cx="180" cy="22" r="9"/>
<circle class="box" cx="150" cy="62" r="9"/>
<circle class="box" cx="210" cy="62" r="9"/>
<circle class="box" cx="134" cy="102" r="9"/>
<circle class="box" cx="166" cy="102" r="9"/>
<circle class="box" cx="220" cy="102" r="9"/>
<line class="ln" x1="263.1" y1="33.4" x2="278.9" y2="56.6"/>
<line class="ln" x1="278.9" y1="71.4" x2="263.1" y2="94.6"/>
<line class="ln" x1="323.1" y1="33.4" x2="338.9" y2="56.6"/>
<line class="ln" x1="338.9" y1="71.4" x2="323.1" y2="94.6"/>
<circle class="box" cx="258" cy="26" r="9"/>
<circle class="box" cx="284" cy="64" r="9"/>
<circle class="box" cx="258" cy="102" r="9"/>
<circle class="box" cx="318" cy="26" r="9"/>
<circle class="box" cx="344" cy="64" r="9"/>
<circle class="box" cx="318" cy="102" r="9"/>
<text x="60" y="136" text-anchor="middle" dominant-baseline="central" class="sm tc">是樹</text>
<text x="180" y="136" text-anchor="middle" dominant-baseline="central" class="sm ta">有環：不是樹</text>
<text x="300" y="136" text-anchor="middle" dominant-baseline="central" class="sm ta">不連通：不是樹</text>
</svg>
<figcaption>樹＝連通、而且沒有環。中間多一條邊就繞出一個環（紅）；右邊分成兩塊，不連通（好幾棵樹放在一起叫森林 forest）</figcaption>
</figure>

**樹（tree）**：連通、而且沒有環。中間的圖多一條邊就繞出環，右邊的圖斷成兩塊，都不是樹。沒有環、但不一定連通的圖叫**森林（forest）**，也就是好幾棵樹放在一起。

樹的性質在 [10.1](#u10-1) 一條一條配圖講，先記住最常用的一條：**n 個點的樹剛好有 n−1 條邊**。

#### 證明的三種套路

考古題的證明幾乎都是下面三種之一。先有個印象，做 [10.1](#u10-1) 的考古題時再回來看：

1. **看最長的路徑**：最長路徑的端點，鄰居一定都在這條路徑上，不然路徑還可以再延長。（[100 Q6](#ex-100-q6)、[101 Q4](#ex-101-q4)）
2. **數度數**：握手定理加上不等式。（[100 Q6](#ex-100-q6) 的第二種證法）
3. **反證法**：假設不連通（或兩個都是平面圖），算出矛盾。（[104 Q6](#ex-104-q6)、[100 Q4](#ex-100-q4)）

套路 1 的關鍵是「最長」：端點 $v_0$ 如果有路徑以外的鄰居 w，把 w 接在前面就更長，跟「最長」矛盾。在樹裡，鄰居如果在路徑上又會繞成環。兩種都不行，所以樹的最長路徑，兩端一定是葉子：

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="最長路徑 v0、v1、…、v4。情況一：v0 的另一個鄰居 w 在路徑上，例如 v3，就會繞成一個環。情況二：w 不在路徑上，w 接在 v0 前面得到更長的路徑。兩種都不行，所以在樹裡 v0 的度數是 1。">
<text x="8" y="24" text-anchor="start" dominant-baseline="central" class="sm">鄰居 w 在路徑上：繞成環</text>
<line class="ln" x1="102" y1="58" x2="138" y2="58"/>
<line class="ln" x1="162" y1="58" x2="198" y2="58"/>
<line class="ln" x1="222" y1="58" x2="258" y2="58"/>
<line class="ln" x1="282" y1="58" x2="318" y2="58"/>
<circle class="fa" cx="90" cy="58" r="12"/>
<text x="90" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">v0</text>
<circle class="box" cx="150" cy="58" r="12"/>
<text x="150" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">v1</text>
<circle class="box" cx="210" cy="58" r="12"/>
<text x="210" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">v2</text>
<circle class="box" cx="270" cy="58" r="12"/>
<text x="270" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">v3</text>
<circle class="box" cx="330" cy="58" r="12"/>
<text x="330" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">v4</text>
<path class="dash" d="M96,68 Q180,102 263.1,68.4"/>
<polygon class="ah" points="264.0,68.0 263.1,68.5 263.0,68.3"/>
<text x="180" y="92" text-anchor="middle" dominant-baseline="central" class="sm tt">多一條邊 → 環</text>
<text x="8" y="124" text-anchor="start" dominant-baseline="central" class="sm">鄰居 w 不在路徑上：路徑更長</text>
<line class="ln" x1="102" y1="158" x2="138" y2="158"/>
<line class="ln" x1="162" y1="158" x2="198" y2="158"/>
<line class="ln" x1="222" y1="158" x2="258" y2="158"/>
<line class="ln" x1="282" y1="158" x2="318" y2="158"/>
<circle class="fa" cx="90" cy="158" r="12"/>
<text x="90" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">v0</text>
<circle class="box" cx="150" cy="158" r="12"/>
<text x="150" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">v1</text>
<circle class="box" cx="210" cy="158" r="12"/>
<text x="210" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">v2</text>
<circle class="box" cx="270" cy="158" r="12"/>
<text x="270" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">v3</text>
<circle class="box" cx="330" cy="158" r="12"/>
<text x="330" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">v4</text>
<circle class="fc" cx="30" cy="158" r="12"/>
<text x="30" y="158" text-anchor="middle" dominant-baseline="central" class="sm mono">w</text>
<line class="dash" x1="42" y1="158" x2="78" y2="158"/>
<text x="30" y="188" text-anchor="middle" dominant-baseline="central" class="sm tc">更長</text>
</svg>
<figcaption>套路 1 的兩種情況：最長路徑的端點如果還有別的鄰居，不是繞成環，就是路徑還能再變長</figcaption>
</figure>

鴿籠也常出現：度數的可能值比點數少，就有兩點度數一樣（[101 Q3](#ex-101-q3)）。

!!! key "圖論題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 邊數、度數 | 握手定理 $\sum\deg=2\lvert E\rvert$；奇數度的點有偶數個 |
    | 樹 | $n$ 個點 $n-1$ 條邊；連通、沒有環、$n-1$ 條邊，任兩個成立就推得出第三個 |
    | 證明有某種路徑或葉子 | 取最長的路徑，看端點的鄰居 |
    | 二分圖 | 塗兩種顏色（BFS 分層）；⇔ 沒有奇數環 |
    | 平面圖 | $v-e+f=2$；簡單平面圖 $e\le3v-6$，沒有三角形時 $e\le2v-4$ |
    | 一筆畫 | 奇數度的點 0 個 → Euler 迴路；2 個 → Euler 路徑（[10.4](#u10-euler)） |

    名詞對照：degree（度數）、handshaking lemma（握手定理）、bipartite（二分）、planar（平面）、Euler circuit（Euler 迴路）、Hamiltonian cycle（Hamilton 環）。

#### 換你試試

<div class="exq" markdown="1">

**T-3.** 用上面「走法、路徑、環」那個梯子形的圖（邊是 AB、BC、CD、DE、EF、FA、BE）。下面各是走法、路徑、環，還是都不是？長度多少？

- (a) A→B→C→D→E→F
- (b) A→B→E→F→A
- (c) F→E→B→C→D→E
- (d) A→B→D

</div>

??? quiz "看答案"
    - **(a) 路徑，長度 5**：每一步都有邊（AB、BC、CD、DE、EF），6 個點都不重複。
    - **(b) 環，長度 4**：AB、BE、EF、FA 都是邊，最後回到起點 A，中間的 B、E、F 不重複。
    - **(c) 走法，長度 5**：每一步都有邊，但 E 經過兩次，所以不是路徑。
    - **(d) 都不是**：B 和 D 之間沒有邊，連走法都不算。

**T-4.** 一個圖有 3 個連通分量。最少要加幾條邊，整個圖才會連通？

??? quiz "看答案"
    **2 條**。加一條邊最多把兩塊接成一塊，分量數最多少 1，從 3 塊變成 1 塊至少要 2 條；在第一、二塊之間和第二、三塊之間各加一條就夠了。一般來說，k 塊最少要加 $k-1$ 條。

**T-5.** 簡單圖 G 有 6 個點、8 條邊，補圖 $\bar G$ 有幾條邊？

??? quiz "看答案"
    $\binom62=15$，$15-8=$ **7 條**。G 和 $\bar G$ 的邊合起來剛好是 $K_6$ 的 15 條。

**T-6.** $Q_3$ 有幾個點、幾條邊？點 000 的鄰居是哪幾個？$Q_4$ 有幾條邊？

??? quiz "看答案"
    $Q_3$ 有 $2^3=$ **8 個點**、$3\times2^2=$ **12 條邊**。000 改一個位元得到 **001、010、100**，三個鄰居（度數 3）。$Q_4$ 有 $4\times2^3=$ **32 條邊**。

### 10.1 樹與連通 {#u10-1}

這一節先把樹的性質一條一條配圖講清楚，再做考古題。考古題的證明都在用這些性質。

#### 樹長什麼樣子

<figure class="fig">
<svg viewBox="0 0 360 246" role="img" aria-label="四棵樹，葉子塗成綠色：路徑 2 片、星形 5 片、三隻腳的樹 3 片、二元樹 4 片。">
<line class="ln" x1="36" y1="48" x2="48" y2="48"/>
<line class="ln" x1="68" y1="48" x2="80" y2="48"/>
<line class="ln" x1="100" y1="48" x2="112" y2="48"/>
<line class="ln" x1="132" y1="48" x2="144" y2="48"/>
<circle class="fc" cx="26" cy="48" r="10"/>
<circle class="box" cx="58" cy="48" r="10"/>
<circle class="box" cx="90" cy="48" r="10"/>
<circle class="box" cx="122" cy="48" r="10"/>
<circle class="fc" cx="154" cy="48" r="10"/>
<line class="ln" x1="272" y1="42" x2="272" y2="24"/>
<line class="ln" x1="281.5" y1="48.9" x2="298.6" y2="43.3"/>
<line class="ln" x1="277.9" y1="60.1" x2="288.5" y2="74.7"/>
<line class="ln" x1="266.1" y1="60.1" x2="255.5" y2="74.7"/>
<line class="ln" x1="262.5" y1="48.9" x2="245.4" y2="43.3"/>
<circle class="fc" cx="272" cy="14" r="10"/>
<circle class="fc" cx="308.1" cy="40.3" r="10"/>
<circle class="fc" cx="294.3" cy="82.7" r="10"/>
<circle class="fc" cx="249.7" cy="82.7" r="10"/>
<circle class="fc" cx="235.9" cy="40.3" r="10"/>
<circle class="box" cx="272" cy="52" r="10"/>
<line class="ln" x1="82.1" y1="161.9" x2="63.9" y2="148.1"/>
<line class="ln" x1="46.8" y1="138.2" x2="31.2" y2="131.8"/>
<line class="ln" x1="97.9" y1="161.9" x2="116.1" y2="148.1"/>
<line class="ln" x1="133.2" y1="138.2" x2="148.8" y2="131.8"/>
<line class="ln" x1="90" y1="178" x2="90" y2="196"/>
<circle class="box" cx="90" cy="168" r="10"/>
<circle class="box" cx="56" cy="142" r="10"/>
<circle class="fc" cx="22" cy="128" r="10"/>
<circle class="box" cx="124" cy="142" r="10"/>
<circle class="fc" cx="158" cy="128" r="10"/>
<circle class="fc" cx="90" cy="206" r="10"/>
<line class="ln" x1="262.4" y1="138.4" x2="239.6" y2="157.6"/>
<line class="ln" x1="277.6" y1="138.4" x2="300.4" y2="157.6"/>
<line class="ln" x1="227.3" y1="172.8" x2="216.7" y2="193.2"/>
<line class="ln" x1="236.7" y1="172.8" x2="247.3" y2="193.2"/>
<line class="ln" x1="303.3" y1="172.8" x2="292.7" y2="193.2"/>
<line class="ln" x1="312.7" y1="172.8" x2="323.3" y2="193.2"/>
<circle class="box" cx="270" cy="132" r="10"/>
<circle class="box" cx="232" cy="164" r="10"/>
<circle class="box" cx="308" cy="164" r="10"/>
<circle class="fc" cx="212" cy="202" r="10"/>
<circle class="fc" cx="252" cy="202" r="10"/>
<circle class="fc" cx="288" cy="202" r="10"/>
<circle class="fc" cx="328" cy="202" r="10"/>
<text x="90" y="100" text-anchor="middle" dominant-baseline="central" class="sm tc">2 片葉子</text>
<text x="272" y="108" text-anchor="middle" dominant-baseline="central" class="sm tc">5 片葉子</text>
<text x="90" y="234" text-anchor="middle" dominant-baseline="central" class="sm tc">3 片葉子</text>
<text x="270" y="234" text-anchor="middle" dominant-baseline="central" class="sm tc">4 片葉子</text>
</svg>
<figcaption>四棵樹，綠色是葉子（度數 1 的點）。形狀差很多，但只要至少 2 個點，葉子就至少 2 片</figcaption>
</figure>

樹的形狀可以差很多：一直線、星形、一層一層往下分岔。但只要至少 2 個點，**葉子（度數 1 的點）至少 2 片**；一直線的樹只有兩端是葉子，就是最少的情形。[100 Q6](#ex-100-q6) 要證明的就是這件事。

#### 任兩點之間剛好一條路徑

<figure class="fig">
<svg viewBox="0 0 360 192" role="img" aria-label="x 到 y 有兩條不同的路徑：上面一條經過 a、b，下面一條經過 c，兩條在 p 分開、在 q 會合，中間圍成一個環。">
<polygon class="ra" points="86,96 142,40 220,40 276,96 180,152"/>
<line class="ln" x1="38" y1="96" x2="72" y2="96"/>
<line class="la" x1="95.9" y1="86.1" x2="132.1" y2="49.9"/>
<line class="la" x1="156" y1="40" x2="206" y2="40"/>
<line class="la" x1="229.9" y1="49.9" x2="266.1" y2="86.1"/>
<line class="ln" x1="290" y1="96" x2="322" y2="96"/>
<line class="lb" x1="98" y1="103.2" x2="168" y2="144.8"/>
<line class="lb" x1="192.1" y1="144.9" x2="263.9" y2="103.1"/>
<circle class="box" cx="24" cy="96" r="14"/>
<text x="24" y="96" text-anchor="middle" dominant-baseline="central">x</text>
<circle class="box" cx="86" cy="96" r="14"/>
<text x="86" y="96" text-anchor="middle" dominant-baseline="central">p</text>
<circle class="box" cx="142" cy="40" r="14"/>
<text x="142" y="40" text-anchor="middle" dominant-baseline="central">a</text>
<circle class="box" cx="220" cy="40" r="14"/>
<text x="220" y="40" text-anchor="middle" dominant-baseline="central">b</text>
<circle class="box" cx="276" cy="96" r="14"/>
<text x="276" y="96" text-anchor="middle" dominant-baseline="central">q</text>
<circle class="box" cx="180" cy="152" r="14"/>
<text x="180" y="152" text-anchor="middle" dominant-baseline="central">c</text>
<circle class="box" cx="336" cy="96" r="14"/>
<text x="336" y="96" text-anchor="middle" dominant-baseline="central">y</text>
<text x="180" y="16" text-anchor="middle" dominant-baseline="central" class="sm ta">第一條</text>
<text x="180" y="182" text-anchor="middle" dominant-baseline="central" class="sm tb">第二條</text>
<text x="72" y="128" text-anchor="middle" dominant-baseline="central" class="sm">分開</text>
<text x="292" y="128" text-anchor="middle" dominant-baseline="central" class="sm">會合</text>
</svg>
<figcaption>如果 x 到 y 有兩條不同的路徑，它們會在某個點 p 分開、在 q 會合，中間兩段接起來就是一個環（淡紅色）。樹沒有環，所以任兩點之間只有一條路徑</figcaption>
</figure>

- **至少一條**：樹連通，任兩點都走得到。
- **最多一條**：如果 x 到 y 有兩條不同的路徑，它們一開始走一樣的路，在某個點 p 分開；之後第二條路徑第一次碰回第一條路徑的地方叫 q（最晚在 y 一定會碰到）。p 到 q 的這兩段中間沒有共同的點，接起來就是一個環（上圖淡紅色），跟「樹沒有環」矛盾。

反過來也對：任兩點之間都剛好一條路徑的圖，一定是樹。

#### 邊一條不能少、一條不能多

<figure class="fig">
<svg viewBox="0 0 360 166" role="img" aria-label="左：一棵樹拿掉 r 到 b 的邊，斷成兩塊。右：同一棵樹加上 d 到 e 的邊，出現環 d a r b e。">
<ellipse class="rb" cx="54" cy="78" rx="58" ry="56"/>
<ellipse class="rc" cx="127" cy="96" rx="40" ry="38"/>
<line class="ln" x1="77.4" y1="36" x2="52.6" y2="62"/>
<line class="da" x1="92.6" y1="36" x2="117.4" y2="62"/>
<line class="ln" x1="39.4" y1="79.5" x2="25.6" y2="102.5"/>
<line class="ln" x1="49.9" y1="79.8" x2="61.1" y2="102.2"/>
<line class="ln" x1="120.1" y1="79.8" x2="108.9" y2="102.2"/>
<line class="ln" x1="130.6" y1="79.5" x2="144.4" y2="102.5"/>
<circle class="box" cx="85" cy="28" r="11"/>
<text x="85" y="28" text-anchor="middle" dominant-baseline="central" class="k">r</text>
<circle class="box" cx="45" cy="70" r="11"/>
<text x="45" y="70" text-anchor="middle" dominant-baseline="central" class="k">a</text>
<circle class="box" cx="125" cy="70" r="11"/>
<text x="125" y="70" text-anchor="middle" dominant-baseline="central" class="k">b</text>
<circle class="box" cx="20" cy="112" r="11"/>
<text x="20" y="112" text-anchor="middle" dominant-baseline="central" class="k">c</text>
<circle class="box" cx="66" cy="112" r="11"/>
<text x="66" y="112" text-anchor="middle" dominant-baseline="central" class="k">d</text>
<circle class="box" cx="104" cy="112" r="11"/>
<text x="104" y="112" text-anchor="middle" dominant-baseline="central" class="k">e</text>
<circle class="box" cx="150" cy="112" r="11"/>
<text x="150" y="112" text-anchor="middle" dominant-baseline="central" class="k">f</text>
<line class="la" x1="111" y1="35" x2="121" y2="45"/>
<line class="la" x1="111" y1="45" x2="121" y2="35"/>
<polygon class="ra" points="256,112 235,70 275,28 315,70 294,112"/>
<line class="la" x1="267.4" y1="36" x2="242.6" y2="62"/>
<line class="la" x1="282.6" y1="36" x2="307.4" y2="62"/>
<line class="ln" x1="229.4" y1="79.5" x2="215.6" y2="102.5"/>
<line class="la" x1="239.9" y1="79.8" x2="251.1" y2="102.2"/>
<line class="la" x1="310.1" y1="79.8" x2="298.9" y2="102.2"/>
<line class="ln" x1="320.6" y1="79.5" x2="334.4" y2="102.5"/>
<line class="db" x1="267" y1="112" x2="283" y2="112"/>
<circle class="box" cx="275" cy="28" r="11"/>
<text x="275" y="28" text-anchor="middle" dominant-baseline="central" class="k">r</text>
<circle class="box" cx="235" cy="70" r="11"/>
<text x="235" y="70" text-anchor="middle" dominant-baseline="central" class="k">a</text>
<circle class="box" cx="315" cy="70" r="11"/>
<text x="315" y="70" text-anchor="middle" dominant-baseline="central" class="k">b</text>
<circle class="box" cx="210" cy="112" r="11"/>
<text x="210" y="112" text-anchor="middle" dominant-baseline="central" class="k">c</text>
<circle class="box" cx="256" cy="112" r="11"/>
<text x="256" y="112" text-anchor="middle" dominant-baseline="central" class="k">d</text>
<circle class="box" cx="294" cy="112" r="11"/>
<text x="294" y="112" text-anchor="middle" dominant-baseline="central" class="k">e</text>
<circle class="box" cx="340" cy="112" r="11"/>
<text x="340" y="112" text-anchor="middle" dominant-baseline="central" class="k">f</text>
<text x="85" y="152" text-anchor="middle" dominant-baseline="central" class="sm">拿掉一條邊：斷成兩塊</text>
<text x="275" y="152" text-anchor="middle" dominant-baseline="central" class="sm">加一條邊：出現環</text>
</svg>
<figcaption>樹的邊一條都不能少：拿掉任何一條就斷成兩塊。也一條都不能多：加上任何一條（藍虛線）就會繞出一個環（紅）</figcaption>
</figure>

- **拿掉任何一條邊就不連通**：邊 uv 拿掉之後，u 到 v 唯一的路徑就是這條邊本身，已經沒了，所以 u、v 走不到。
- **加上任何一條邊就有環**：新加的邊 uv，加上原本 u 到 v 的那條路徑，就是一個環。

所以樹是「剛好連通」的圖：少一條就斷，多一條就有環。

#### n 個點剛好 n−1 條邊

<figure class="fig">
<svg viewBox="0 0 360 142" role="img" aria-label="一棵 5 個點的樹，每次拿掉一片葉子和它的邊，從 5 點 4 邊一路變成 1 點 0 邊。">
<line class="ln" x1="31.6" y1="30.7" x2="20.4" y2="47.3"/>
<line class="ln" x1="40.4" y1="30.7" x2="51.6" y2="47.3"/>
<line class="ln" x1="16" y1="62" x2="16" y2="78"/>
<line class="da" x1="56" y1="62" x2="56" y2="78"/>
<circle class="box" cx="36" cy="24" r="8"/>
<circle class="box" cx="16" cy="54" r="8"/>
<circle class="box" cx="56" cy="54" r="8"/>
<circle class="box" cx="16" cy="86" r="8"/>
<circle class="fa" cx="56" cy="86" r="8"/>
<text x="36" y="112" text-anchor="middle" dominant-baseline="central" class="sm">5 點</text>
<text x="36" y="130" text-anchor="middle" dominant-baseline="central" class="sm">4 邊</text>
<line class="ln" x1="103.6" y1="30.7" x2="92.4" y2="47.3"/>
<line class="ln" x1="112.4" y1="30.7" x2="123.6" y2="47.3"/>
<line class="da" x1="88" y1="62" x2="88" y2="78"/>
<circle class="box" cx="108" cy="24" r="8"/>
<circle class="box" cx="88" cy="54" r="8"/>
<circle class="box" cx="128" cy="54" r="8"/>
<circle class="fa" cx="88" cy="86" r="8"/>
<text x="108" y="112" text-anchor="middle" dominant-baseline="central" class="sm">4 點</text>
<text x="108" y="130" text-anchor="middle" dominant-baseline="central" class="sm">3 邊</text>
<text x="72" y="56" text-anchor="middle" dominant-baseline="central" class="sm">→</text>
<line class="ln" x1="175.6" y1="30.7" x2="164.4" y2="47.3"/>
<line class="da" x1="184.4" y1="30.7" x2="195.6" y2="47.3"/>
<circle class="box" cx="180" cy="24" r="8"/>
<circle class="box" cx="160" cy="54" r="8"/>
<circle class="fa" cx="200" cy="54" r="8"/>
<text x="180" y="112" text-anchor="middle" dominant-baseline="central" class="sm">3 點</text>
<text x="180" y="130" text-anchor="middle" dominant-baseline="central" class="sm">2 邊</text>
<text x="144" y="56" text-anchor="middle" dominant-baseline="central" class="sm">→</text>
<line class="da" x1="247.6" y1="30.7" x2="236.4" y2="47.3"/>
<circle class="box" cx="252" cy="24" r="8"/>
<circle class="fa" cx="232" cy="54" r="8"/>
<text x="252" y="112" text-anchor="middle" dominant-baseline="central" class="sm">2 點</text>
<text x="252" y="130" text-anchor="middle" dominant-baseline="central" class="sm">1 邊</text>
<text x="216" y="56" text-anchor="middle" dominant-baseline="central" class="sm">→</text>
<circle class="box" cx="324" cy="24" r="8"/>
<text x="324" y="112" text-anchor="middle" dominant-baseline="central" class="sm">1 點</text>
<text x="324" y="130" text-anchor="middle" dominant-baseline="central" class="sm">0 邊</text>
<text x="288" y="56" text-anchor="middle" dominant-baseline="central" class="sm">→</text>
</svg>
<figcaption>每次拿掉一片葉子（紅）和連著它的邊：點、邊各少 1，剩下的還是一棵樹。一路拿到剩 1 個點、0 條邊，所以邊數永遠比點數少 1</figcaption>
</figure>

**為什麼**：至少 2 個點的樹一定有葉子。拿掉一片葉子和連著它的那條邊：

- 剩下的還是連通：葉子只連一條邊，其他兩點之間的路徑不會經過它（路徑經過一個點，要進來一條、出去一條，至少用到兩條邊）。
- 剩下的還是沒有環：拿掉東西不會變出環。

所以剩下的還是一棵樹，點和邊各少 1，「邊數 ＝ 點數 − 1」這件事不會變。一路拿到剩 1 個點、0 條邊，$0=1-1$ 成立，所以一開始也成立。

**三個條件任兩個推第三個**：n 個點的圖，「連通」「沒有環」「剛好 $n-1$ 條邊」只要任兩個成立，第三個就成立（三個都成立就是樹）。

- **連通、$n-1$ 條邊 ⇒ 沒有環**：如果有環，拿掉環上一條邊還是連通（環上的兩點可以繞另一邊走）；一直拿到沒有環，得到一棵樹。樹要有 $n-1$ 條邊，但已經拿掉至少一條，邊不夠，矛盾。
- **沒有環、$n-1$ 條邊 ⇒ 連通**：沒有環的圖是森林。森林有 k 棵樹時，每棵樹的邊數 ＝ 點數 − 1，加起來邊數是 $n-k$。$n-k=n-1$，所以 $k=1$，只有一棵，連通。

#### 生成樹

<figure class="fig">
<svg viewBox="0 0 360 180" role="img" aria-label="6 個點、9 條邊的連通圖，其中 5 條紅色的邊組成一棵生成樹，其他邊畫成虛線。">
<line class="la" x1="54" y1="40" x2="166" y2="40"/>
<line class="la" x1="194" y1="40" x2="306" y2="40"/>
<line class="la" x1="54" y1="140" x2="166" y2="140"/>
<line class="dash" x1="194" y1="140" x2="306" y2="140"/>
<line class="dash" x1="40" y1="54" x2="40" y2="126"/>
<line class="la" x1="180" y1="54" x2="180" y2="126"/>
<line class="la" x1="320" y1="54" x2="320" y2="126"/>
<line class="dash" x1="51.4" y1="48.1" x2="168.6" y2="131.9"/>
<line class="dash" x1="191.4" y1="48.1" x2="308.6" y2="131.9"/>
<circle class="box" cx="40" cy="40" r="14"/>
<text x="40" y="40" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="180" cy="40" r="14"/>
<text x="180" y="40" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="320" cy="40" r="14"/>
<text x="320" y="40" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="40" cy="140" r="14"/>
<text x="40" y="140" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="box" cx="180" cy="140" r="14"/>
<text x="180" y="140" text-anchor="middle" dominant-baseline="central">E</text>
<circle class="box" cx="320" cy="140" r="14"/>
<text x="320" y="140" text-anchor="middle" dominant-baseline="central">F</text>
</svg>
<figcaption>紅色 5 條邊是一棵生成樹（spanning tree）：6 個點全部連在一起、沒有環；虛線是沒選的邊。連通圖一定有生成樹：有環就拿掉環上一條邊，拿到沒有環為止</figcaption>
</figure>

**生成樹（spanning tree）**：從連通圖 G 挑出一些邊，讓**所有的點**都連在一起、又沒有環，就是 G 的一棵生成樹。它包含 G 的全部 n 個點，所以剛好 $n-1$ 條邊。

**每個連通圖都有生成樹**：G 有環，就拿掉環上任何一條邊，圖還是連通；一直拿到沒有環為止，剩下的就是生成樹。[10.3](#u10-3) 證明 Euler 公式會用到它；資料結構的 Prim、Kruskal（[DS 5.1](ds.html#u5-1)）是在找邊的權重總和最小的生成樹。

#### 換你試試

**T-7.** 一個森林有 20 個點、3 棵樹，有幾條邊？

??? quiz "看答案"
    每棵樹的邊數 ＝ 點數 − 1，三棵加起來：$20-3=$ **17 條**。

**T-8.** (a) 連通圖有 n 個點、$n-1$ 條邊，一定是樹嗎？(b) 有 n 個點、$n-1$ 條邊，卻不連通，可能嗎？

??? quiz "看答案"
    - **(a) 一定是**：連通加上 $n-1$ 條邊，就推得出沒有環。
    - **(b) 可能**：三角形加一個孤立點，4 個點、3 條邊，有環、不連通。不連通又有 $n-1$ 條邊時一定有環：沒有環的話它是 k 棵樹的森林（$k\ge2$），邊數只有 $n-k\lt n-1$。

#### 考古題

<div id="ex-100-q6"></div>

!!! example "100 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) A *tree* is a connected graph without cycles.

    (a) (5%) Show that if $G$ is a tree of more than 1 vertex, then $G$ has at least 2 vertices of degree 1.

    (b) (5%) Can there be a stronger theorem:

    If $G$ is a tree of more than $\alpha$ vertices, then $G$ has at least $\beta$ vertices of degree 1.

    for some $\alpha$ and $\beta\gt2$. Justify your answer.

    </div>

    **這題在問什麼**　樹（tree）是連通、沒有環的圖。度數 1 的點就是只連出一條邊的點（樹的葉子）。

    - (a) 證明：超過 1 個點的樹，至少有 2 個度數 1 的點。
    - (b) 問能不能把 (a) 加強成「點數超過 $\alpha$ 的樹，至少有 $\beta$ 個度數 1 的點」，而且 $\beta\gt2$。例如「超過 100 個點的樹，至少有 3 個度數 1 的點」對不對？要回答能或不能，並說明理由（justify）。

    **怎麼解**

    1. (a) 兩種想法任選一種：看樹裡最長的路徑，它的兩個端點一定是度數 1；或用度數總和 $2n-2$ 反證。
    2. (b) 想想有沒有「點很多、度數 1 的點卻很少」的樹：把點排成一直線就是。一個反例就能說明「不能」。

    **詳解**　**(a) 證法一：看最長的路徑**。在樹裡取一條最長的路徑 $v_0,v_1,\dots,v_k$（樹連通、至少 2 個點，所以 $k\ge1$）。假設 $\deg(v_0)\ge2$，$v_0$ 除了 $v_1$ 還有另一個鄰居 w：

    - w 在路徑上：$v_0$ 經過路徑走到 w，再走邊 $wv_0$ 回來，形成環，但樹沒有環，矛盾。
    - w 不在路徑上：$w,v_0,\dots,v_k$ 是更長的路徑，跟「最長」矛盾。

    所以 $\deg(v_0)=1$；同理 $\deg(v_k)=1$。$v_0\ne v_k$，所以至少 2 個。∎

    <figure class="fig">
    <svg viewBox="0 0 360 196" role="img" aria-label="一棵樹，紅色是最長的路徑 v0 到 v5，兩端 v0、v5 都是葉子；另外還有三個分支的葉子。">
    <line class="la" x1="40" y1="112" x2="72" y2="112"/>
    <line class="la" x1="100" y1="112" x2="132" y2="112"/>
    <line class="la" x1="160" y1="112" x2="192" y2="112"/>
    <line class="la" x1="220" y1="112" x2="252" y2="112"/>
    <line class="la" x1="280" y1="112" x2="312" y2="112"/>
    <line class="ln" x1="146" y1="98" x2="146" y2="64"/>
    <line class="ln" x1="266" y1="98" x2="266" y2="64"/>
    <line class="ln" x1="206" y1="126" x2="206" y2="156"/>
    <circle class="fc" cx="26" cy="112" r="14"/>
    <text x="26" y="112" text-anchor="middle" dominant-baseline="central" class="k">v0</text>
    <circle class="box" cx="86" cy="112" r="14"/>
    <text x="86" y="112" text-anchor="middle" dominant-baseline="central" class="k">v1</text>
    <circle class="box" cx="146" cy="112" r="14"/>
    <text x="146" y="112" text-anchor="middle" dominant-baseline="central" class="k">v2</text>
    <circle class="box" cx="206" cy="112" r="14"/>
    <text x="206" y="112" text-anchor="middle" dominant-baseline="central" class="k">v3</text>
    <circle class="box" cx="266" cy="112" r="14"/>
    <text x="266" y="112" text-anchor="middle" dominant-baseline="central" class="k">v4</text>
    <circle class="fc" cx="326" cy="112" r="14"/>
    <text x="326" y="112" text-anchor="middle" dominant-baseline="central" class="k">v5</text>
    <circle class="fc" cx="146" cy="50" r="14"/>
    <text x="146" y="50" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="fc" cx="266" cy="50" r="14"/>
    <text x="266" y="50" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="fc" cx="206" cy="170" r="14"/>
    <text x="206" y="170" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <text x="26" y="144" text-anchor="middle" dominant-baseline="central" class="sm tc">端點</text>
    <text x="326" y="144" text-anchor="middle" dominant-baseline="central" class="sm tc">端點</text>
    </svg>
    <figcaption>紅色是這棵樹最長的路徑 v0…v5。兩端 v0、v5 一定是葉子（綠色）：v0 如果還有別的鄰居，不是繞成環，就是路徑還能更長</figcaption>
    </figure>

    **(a) 證法二：數度數**。n 個點的樹有 $n-1$ 條邊，度數總和 $2n-2$。樹連通、$n\ge2$，每個點度數至少 1。如果度數 1 的點最多只有 1 個，其他 $n-1$ 個點度數都至少 2，總和至少 ${1+2{(n-1)}}={2n-1}\gt {2n-2}$，矛盾。∎

    **(b) 不能**。路徑 $P_n$（n 個點排成一直線）是一棵樹，不管 n 多大都**只有 2 個**度數 1 的點（兩端）。所以不論 α 多大，「至少 β＞2 個」都有反例。

    <figure class="fig">
    <svg viewBox="0 0 360 108" role="img" aria-label="一條很長的路徑 v1 到 vn，圓圈裡寫度數：頭尾是 1，中間都是 2。">
    <line class="ln" x1="38" y1="44" x2="62" y2="44"/>
    <line class="ln" x1="90" y1="44" x2="114" y2="44"/>
    <line class="ln" x1="246" y1="44" x2="270" y2="44"/>
    <line class="ln" x1="298" y1="44" x2="322" y2="44"/>
    <line class="dash" x1="142" y1="44" x2="164" y2="44"/>
    <line class="dash" x1="196" y1="44" x2="218" y2="44"/>
    <text x="180" y="44" text-anchor="middle" dominant-baseline="central">⋯</text>
    <circle class="fc" cx="24" cy="44" r="14"/>
    <text x="24" y="44" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <text x="24" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">v1</text>
    <circle class="box" cx="76" cy="44" r="14"/>
    <text x="76" y="44" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <text x="76" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">v2</text>
    <circle class="box" cx="128" cy="44" r="14"/>
    <text x="128" y="44" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <text x="128" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">v3</text>
    <circle class="box" cx="232" cy="44" r="14"/>
    <text x="232" y="44" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <text x="232" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">vn−2</text>
    <circle class="box" cx="284" cy="44" r="14"/>
    <text x="284" y="44" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <text x="284" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">vn−1</text>
    <circle class="fc" cx="336" cy="44" r="14"/>
    <text x="336" y="44" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <text x="336" y="80" text-anchor="middle" dominant-baseline="central" class="sm mono">vn</text>
    </svg>
    <figcaption>路徑 Pₙ（圓圈裡是度數）：不管 n 多大，度數 1 的點只有頭尾 2 個，中間全部是 2</figcaption>
    </figure>

<div class="vq" data-qid="v-100-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q6.** 同樣是樹的葉子：用原題 (a) 證明更強的結論，再用握手定理算葉子數。

<div class="en-q" markdown="1">

(a) Show that if a tree $G$ has a vertex of degree $k$ (${k\ge1}$), then $G$ has at least $k$ vertices of degree 1.

(b) A tree has exactly four vertices of degree 3 and two vertices of degree 4, and every other vertex has degree 1. How many vertices of degree 1 does it have?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 拿掉那個度數 $k$ 的點 $v$，樹斷成 $k$ 塊，每塊還是樹，每一塊至少貢獻一個原圖的葉子。(b) 樹的邊數 ＝ 點數 − 1，再用握手定理：度數加起來 ＝ 2 × 邊數。

    **詳解**　(a) 拿掉 $v$ 和它的 $k$ 條邊，剩下 $k$ 個連通塊 ${T_1,\dots,T_k}$，每塊都是樹，而且每塊只有一個點 $u_i$ 跟 $v$ 相鄰。

    - $T_i$ 只有一個點：那個點就是 $u_i$，在原圖只跟 $v$ 相連，度數 1。
    - $T_i$ 至少兩個點：照原題 (a)，$T_i$ 至少有 2 個葉子，最多一個是 $u_i$；另一個葉子不跟 $v$ 相連，在原圖的度數跟在 $T_i$ 裡一樣是 1。

    每一塊至少一個原圖的葉子，所以至少 $k$ 個。

    (b) 設葉子有 $L$ 個，點數 ${L+6}$，邊數 ${L+5}$。握手定理：

    $$L+4\cdot3+2\cdot4=2(L+5)$$

    ${L+20=2L+10}$，${L=10}$。

    **答案**：(a) 證明見詳解；(b) 10 個。

</div>

<div id="ex-101-q4"></div>

!!! example "101 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (10%) Let $G$ be a simple graph. A *path* of $G$ is a sequence of distinct vertices $v_0,v_1,\dots,v_k$ such that $v_{i-1}$ and $v_i$ are adjacent for each $i=1,2,\dots,k$. The *length* of the path $v_0,v_1,\dots,v_k$ is $k$. The *degree* of a vertex is the number of edges incident to that vertex. Show that if the minimum degree of $G$ is greater than or equal to $k$, then $G$ has a path whose length is at least $k$.

    </div>

    **這題在問什麼**　$G$ 是簡單圖（simple graph：沒有 loop，兩點之間最多一條邊）。題目先定義三個名詞：

    - 路徑（path）：一串**互不相同**的點 $v_0,v_1,\dots,v_k$，相鄰兩個之間有邊。
    - 路徑的長度（length）是 $k$，也就是邊數，不是點數。
    - 度數（degree）：碰到這個點的邊數。

    要證明：如果每個點的度數都至少 $k$（最小度數 ≥ k），圖裡一定有一條長度至少 $k$ 的路徑。例：$k=2$ 時，每個點至少連出 2 條邊，就一定找得到 3 個不同的點 $v_0,v_1,v_2$ 連成的路徑。

    **怎麼解**

    1. 取一條**最長**的路徑（點數有限，一定有最長的）。
    2. 看路徑的起點 $v_0$：它的鄰居都在路徑上，不然可以接在前面，得到更長的路徑。
    3. $v_0$ 至少有 $k$ 個鄰居，都在 $v_1,\dots,v_\ell$ 裡面，所以 $\ell\ge k$。

    **詳解**　取一條最長的路徑 $v_0,v_1,\dots,v_\ell$。$v_0$ 的鄰居都在這條路徑上，不然可以接在前面變得更長。$v_0$ 至少有 k 個鄰居，簡單圖沒有 loop，鄰居不會是 $v_0$ 自己，所以這 k 個鄰居都在 $\{v_1,\dots,v_\ell\}$ 裡，因此 $\ell\ge k$。∎

    <figure class="fig">
    <svg viewBox="0 0 360 172" role="img" aria-label="路徑 v0 到 v6 排成一列，v0 的鄰居是 v1、v3、v5，用紅色的邊連起來；最遠的鄰居是 v5。">
    <path class="la" d="M33.8,110 Q102,40 170.2,110"/>
    <path class="la" d="M33.4,109.6 Q154,-24 274.6,109.6"/>
    <line class="la" x1="38" y1="120" x2="62" y2="120"/>
    <line class="ln" x1="90" y1="120" x2="114" y2="120"/>
    <line class="ln" x1="142" y1="120" x2="166" y2="120"/>
    <line class="ln" x1="194" y1="120" x2="218" y2="120"/>
    <line class="ln" x1="246" y1="120" x2="270" y2="120"/>
    <line class="ln" x1="298" y1="120" x2="322" y2="120"/>
    <circle class="fa" cx="24" cy="120" r="14"/>
    <text x="24" y="120" text-anchor="middle" dominant-baseline="central" class="k">v0</text>
    <circle class="box" cx="76" cy="120" r="14"/>
    <text x="76" y="120" text-anchor="middle" dominant-baseline="central" class="k">v1</text>
    <circle class="box" cx="128" cy="120" r="14"/>
    <text x="128" y="120" text-anchor="middle" dominant-baseline="central" class="k">v2</text>
    <circle class="box" cx="180" cy="120" r="14"/>
    <text x="180" y="120" text-anchor="middle" dominant-baseline="central" class="k">v3</text>
    <circle class="box" cx="232" cy="120" r="14"/>
    <text x="232" y="120" text-anchor="middle" dominant-baseline="central" class="k">v4</text>
    <circle class="fk" cx="284" cy="120" r="14"/>
    <text x="284" y="120" text-anchor="middle" dominant-baseline="central" class="k">v5</text>
    <circle class="box" cx="336" cy="120" r="14"/>
    <text x="336" y="120" text-anchor="middle" dominant-baseline="central" class="k">v6</text>
    <text x="232" y="160" text-anchor="start" dominant-baseline="central" class="sm tk">最遠的鄰居 vj</text>
    </svg>
    <figcaption>最長路徑 v0…vℓ：v0 的鄰居（紅線）全部在路徑上。v0 至少有 k 個鄰居，最遠的那個 vj 至少排在第 k 個，所以長度 ℓ ≥ j ≥ k</figcaption>
    </figure>

<div class="vq" data-qid="v-101-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q4.** 同樣用「最長的路徑」：最小度數夠大的圖，一定有夠長的環。

<div class="en-q" markdown="1">

Let $G$ be a simple graph whose minimum degree is greater than or equal to $k$, where ${k\ge2}$. Show that $G$ has a cycle whose length is at least ${k+1}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　跟原題一樣，拿一條最長的路徑 ${v_0,v_1,\dots,v_m}$。$v_0$ 的鄰居全部在這條路徑上（不然路徑可以再延長）；$v_0$ 至少有 $k$ 個鄰居，最遠的那個 $v_j$ 的 ${j\ge k}$。從 $v_0$ 沿路徑走到 $v_j$，再走回 $v_0$，就是長度 ${j+1}$ 的環。

    **詳解**　設 ${v_0,v_1,\dots,v_m}$ 是 $G$ 裡最長的路徑。

    - $v_0$ 的每個鄰居都在這條路徑上：如果有鄰居 $u$ 不在路徑上，${u,v_0,v_1,\dots,v_m}$ 是更長的路徑，矛盾。
    - $v_0$ 至少有 $k$ 個鄰居，下標都不同、都在 1 到 $m$ 之間；取下標最大的鄰居 $v_j$，就有 ${j\ge k}$。
    - ${v_0,v_1,\dots,v_j,v_0}$ 是一個環（$v_0$ 和 $v_j$ 相鄰），長度 ${j+1\ge k+1}$。

    **答案**：最長路徑起點 $v_0$ 的鄰居都在路徑上，最遠的鄰居 $v_j$（${j\ge k}$）和路徑圍成長度至少 ${k+1}$ 的環。

</div>

<div id="ex-104-q6"></div>

!!! example "104 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. [10%] Let $G={(V,E)}$ be a loop-free graph with $|V|=n\ge2$. For all $x,y\in V$ and $x\ne y$, ${\deg(x)+\deg(y)}\ge {n-1}$. Prove that $G$ is connected.

    </div>

    **這題在問什麼**　$G$ 沒有 loop（自己連到自己的邊），有 $n\ge2$ 個點。條件是：任挑兩個不同的點，它們的度數加起來至少 $n-1$。要證明 $G$ 連通（connected：任兩點之間都有路走得到）。例：$n=4$ 時，任兩點的度數和至少 3。

    **怎麼解**

    1. 反證：假設不連通，就有兩個點 x、y 在不同的連通分量（connected component，圖裡互相走得到的一塊）。
    2. x 的鄰居只能在 x 自己那一塊，y 也是，所以兩個度數都受「自己那一塊的點數 − 1」限制。
    3. 兩塊加起來最多 n 個點，推出度數和最多 $n-2$，跟條件矛盾。

    **詳解**　**假設**：題目只說沒有 loop，答案要補上「兩點之間最多一條邊」。不然一對點之間畫很多條邊，度數可以很大，圖卻不連通。

    **反證**：假設 G 不連通，取 x、y 在不同的連通分量（connected component），兩個分量的點數是 a、b，${a+b}\le n$。x 的鄰居只能在自己的分量裡，最多 $a-1$ 個；y 最多 $b-1$ 個。

    <figure class="fig">
    <svg viewBox="0 0 360 176" role="img" aria-label="兩個分開的連通分量：左邊 a 個點，含 x；右邊 b 個點，含 y；兩塊之間沒有邊。">
    <ellipse class="rb" cx="92" cy="84" rx="80" ry="64"/>
    <ellipse class="rc" cx="272" cy="84" rx="74" ry="60"/>
    <line class="ln" x1="71.5" y1="58.7" x2="110.5" y2="47.3"/>
    <line class="ln" x1="70.7" y1="67.5" x2="131.3" y2="98.5"/>
    <line class="ln" x1="63.1" y1="73.6" x2="72.9" y2="110.4"/>
    <line class="ln" x1="125.8" y1="55.4" x2="138.2" y2="92.6"/>
    <circle class="box" cx="60" cy="62" r="12"/>
    <text x="60" y="62" text-anchor="middle" dominant-baseline="central">x</text>
    <circle class="box" cx="122" cy="44" r="12"/>
    <text x="122" y="44" text-anchor="middle" dominant-baseline="central"></text>
    <circle class="box" cx="142" cy="104" r="12"/>
    <text x="142" y="104" text-anchor="middle" dominant-baseline="central"></text>
    <circle class="box" cx="76" cy="122" r="12"/>
    <text x="76" y="122" text-anchor="middle" dominant-baseline="central"></text>
    <line class="ln" x1="261.4" y1="66.3" x2="294.6" y2="55.7"/>
    <line class="ln" x1="259" y1="78" x2="293" y2="108"/>
    <line class="ln" x1="305.3" y1="64" x2="302.7" y2="104"/>
    <circle class="box" cx="250" cy="70" r="12"/>
    <text x="250" y="70" text-anchor="middle" dominant-baseline="central">y</text>
    <circle class="box" cx="306" cy="52" r="12"/>
    <text x="306" y="52" text-anchor="middle" dominant-baseline="central"></text>
    <circle class="box" cx="302" cy="116" r="12"/>
    <text x="302" y="116" text-anchor="middle" dominant-baseline="central"></text>
    <line class="da" x1="176" y1="84" x2="196" y2="84"/>
    <line class="la" x1="181" y1="61" x2="191" y2="71"/>
    <line class="la" x1="181" y1="71" x2="191" y2="61"/>
    <text x="92" y="162" text-anchor="middle" dominant-baseline="central" class="sm tb">a 個點</text>
    <text x="272" y="162" text-anchor="middle" dominant-baseline="central" class="sm tc">b 個點</text>
    </svg>
    <figcaption>假設不連通：x、y 在不同的連通分量，兩塊之間沒有邊。x 的鄰居只能在自己這塊，最多 a−1 個；y 的鄰居最多 b−1 個</figcaption>
    </figure>

    $$\begin{aligned}&\deg(x)+\deg(y)\\&\le(a-1)+(b-1)\\&\le n-2\lt n-1\end{aligned}$$

    跟題目矛盾，所以 G 連通。∎

<div class="vq" data-qid="v-104-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q6.** 同樣是「度數夠大就連通」，換成每點度數至少 ${(n-1)/2}$，再說明條件不能再放寬。

<div class="en-q" markdown="1">

(a) Let $G$ be a simple graph with ${n\ge2}$ vertices in which every vertex has degree at least ${(n-1)/2}$. Prove that $G$ is connected.

(b) Show that for every even ${n\ge4}$, there is a disconnected simple graph with $n$ vertices in which every vertex has degree ${(n-2)/2}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 任兩點 $x$、$y$：相鄰就連通；不相鄰時，兩人的鄰居都在其他 ${n-2}$ 個點裡，鄰居數加起來至少 ${n-1}$，比 ${n-2}$ 多，鴿籠一定有共同的鄰居。(b) 兩個分開的完全圖。

    **詳解**　(a) 任取兩點 ${x\ne y}$。相鄰就已經連通。如果不相鄰，$x$ 的鄰居和 $y$ 的鄰居都在「$x$、$y$ 以外的 ${n-2}$ 個點」裡，而

    $$\deg x+\deg y\ge\frac{n-1}2+\frac{n-1}2=n-1\gt n-2$$

    所以至少有一個點 $z$ 同時是兩人的鄰居，$x$–$z$–$y$ 是一條路。任兩點都有路，$G$ 連通。這其實就是原題的條件 ${\deg x+\deg y\ge n-1}$。

    (b) 取兩個分開的 $K_{n/2}$：每個點跟自己那一塊的其他 ${n/2-1}$ 個點相連，度數 ${\frac n2-1=\frac{n-2}2}$，但兩塊之間沒有邊，不連通。例如 ${n=8}$：兩個 $K_4$，每點度數 3。

    **答案**：(a) 證明見詳解；(b) 兩個分開的 ${K_{n/2}}$。

</div>

<div id="ex-101-q3"></div>

!!! example "101 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Assume that, for any two people $x$ and $y$, $x$ is a friend of $y$ if and only if $y$ is a friend of $x$. Show that, in any group of two or more people, there are always two people with exactly the same number of friends inside the group.

    </div>

    **這題在問什麼**　朋友關係是對稱的：$x$ 是 $y$ 的朋友，若且唯若 $y$ 是 $x$ 的朋友。要證明：任何兩人以上的團體裡，一定有兩個人在團體裡的朋友數**剛好一樣多**。只算團體裡的朋友，自己不算自己的朋友。

    **怎麼解**

    1. 換成圖：人當點、朋友當邊，朋友數就是度數。要證明：簡單圖至少 2 個點時，一定有兩個點度數相同。
    2. n 個點的度數只能是 $0,1,\dots,n-1$，共 n 種。
    3. 0 和 $n-1$ 不會同時出現，所以實際上最多 $n-1$ 種；n 個點放進 $n-1$ 種度數，用鴿籠（[6.1](#u6-1)）。

    **詳解**　人當點、朋友當邊，要證明：**簡單圖至少 2 個點時，一定有兩個點度數相同**。

    n 個點，每個點的度數可能是 $0,1,\dots,n-1$，共 n 種。但 0 和 $n-1$ **不會同時出現**：度數 $n-1$ 的人跟每個人都是朋友，就不會有人朋友數是 0。所以實際上最多 $n-1$ 種值。n 個人放進 $n-1$ 種度數，由鴿籠，一定有兩人一樣。∎

    <figure class="fig">
    <svg viewBox="0 0 360 168" role="img" aria-label="左邊是 5 個人的朋友關係圖，度數 A 4、B 3、C 2、D 2、E 1。右邊是度數 0 到 4 的五個格子，C、D 在同一格，0 號格沒人。">
    <line class="ln" x1="52.6" y1="48.8" x2="99.4" y2="37.2"/>
    <line class="ln" x1="52.1" y1="56.8" x2="139.9" y2="91.2"/>
    <line class="ln" x1="47.2" y1="62.9" x2="90.8" y2="129.1"/>
    <line class="ln" x1="38" y1="64.8" x2="30" y2="115.2"/>
    <line class="ln" x1="119" y1="44.9" x2="145" y2="85.1"/>
    <line class="ln" x1="110.3" y1="46.9" x2="99.7" y2="127.1"/>
    <circle class="box" cx="40" cy="52" r="13"/>
    <text x="40" y="52" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="box" cx="112" cy="34" r="13"/>
    <text x="112" y="34" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="fk" cx="152" cy="96" r="13"/>
    <text x="152" y="96" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="fk" cx="98" cy="140" r="13"/>
    <text x="98" y="140" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="box" cx="28" cy="128" r="13"/>
    <text x="28" y="128" text-anchor="middle" dominant-baseline="central">E</text>
    <text x="40" y="22" text-anchor="middle" dominant-baseline="central" class="sm">4</text>
    <text x="138" y="22" text-anchor="middle" dominant-baseline="central" class="sm">3</text>
    <text x="176" y="108" text-anchor="middle" dominant-baseline="central" class="sm tk">2</text>
    <text x="124" y="152" text-anchor="middle" dominant-baseline="central" class="sm tk">2</text>
    <text x="28" y="158" text-anchor="middle" dominant-baseline="central" class="sm">1</text>
    <rect class="box" x="200" y="58" width="31" height="36"/>
    <text x="215.5" y="76" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <text x="215.5" y="108" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
    <rect class="box" x="231" y="58" width="31" height="36"/>
    <text x="246.5" y="76" text-anchor="middle" dominant-baseline="central" class="k">E</text>
    <text x="246.5" y="108" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
    <rect class="fk" x="262" y="58" width="31" height="36"/>
    <text x="277.5" y="76" text-anchor="middle" dominant-baseline="central" class="k">C D</text>
    <text x="277.5" y="108" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
    <rect class="box" x="293" y="58" width="31" height="36"/>
    <text x="308.5" y="76" text-anchor="middle" dominant-baseline="central" class="k">B</text>
    <text x="308.5" y="108" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
    <rect class="box" x="324" y="58" width="31" height="36"/>
    <text x="339.5" y="76" text-anchor="middle" dominant-baseline="central" class="k">A</text>
    <text x="339.5" y="108" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
    <text x="277" y="40" text-anchor="middle" dominant-baseline="central" class="sm">度數</text>
    <line class="dash" x1="205" y1="96" x2="205" y2="126"/>
    <text x="205" y="140" text-anchor="start" dominant-baseline="central" class="sm ta">有人是 4 就沒人是 0</text>
    </svg>
    <figcaption>5 個人（左）的度數只可能是 0～4。但 A 跟每個人都是朋友（度數 4），就不會有人是 0，實際只剩 4 格：5 個人放進 4 格，一定有兩個人同一格（C、D 都是 2）</figcaption>
    </figure>

<div class="vq" data-qid="v-101-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q3.** 同樣是「朋友數」用鴿籠和度數的經典題：派對上的握手問題。

<div class="en-q" markdown="1">

Mr. and Mrs. Smith invite four other married couples to a party. Some people shake hands, but no one shakes hands with their own spouse, and no one shakes hands with the same person twice. At the end of the party, Mr. Smith asks the other nine people how many hands they shook, and receives nine different answers. How many hands did Mrs. Smith shake?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個人最多握 8 次手（10 人扣掉自己和配偶），9 個不同的答案只能是 0、1、……、8。握 8 次的人跟配偶以外的每個人都握過，所以握 0 次的人一定是這個人的配偶。把這對夫妻拿掉，剩下的人每人少握 1 次，再重複同樣的推理。

    **詳解**

    - 9 個答案是 0 到 8 各一個。握 8 次的人 A 跟配偶以外的 8 個人都握了；握 0 次的人 B 誰都沒握，所以 B 一定是 A 的配偶（不然 A 也跟 B 握過）。
    - 拿掉 A、B：其他每個人都剛好跟 A 握過、跟 B 沒握過，所以每人的次數都少 1。剩下 7 個被問的人原本是 1 到 7，現在變成 0 到 6，還是全部不同，可以重複同樣的推理。
    - 這樣一層一層剝下去：原本握 7 次和 1 次的是夫妻，6 次和 2 次的是夫妻，5 次和 3 次的是夫妻。
    - 被問的 9 個人裡，另外 4 對夫妻已經全部配完（8、0）（7、1）（6、2）（5、3），剩下原本握 4 次的那一個人，只能是 Mrs. Smith（Mrs. Smith 的配偶就是 Mr. Smith，不在被問的人裡）。

    **答案**：4 次。

</div>

### 10.2 二分圖 {#u10-2}

**二分圖（bipartite graph）**：點可以分成兩群 X、Y，**每條邊都是一端在 X、一端在 Y**，同一群裡的點之間沒有邊。

<figure class="fig">
<svg viewBox="0 0 360 188" role="img" aria-label="同一個 6 點的環的兩種畫法。左邊 x1、x2、x3 在左排，y1、y2、y3 在右排，邊都橫跨兩排；右邊排成六邊形，藍綠相間。">
<line class="ln" x1="53" y1="44" x2="127" y2="44"/>
<line class="ln" x1="51.3" y1="50.4" x2="128.7" y2="93.6"/>
<line class="ln" x1="53" y1="100" x2="127" y2="100"/>
<line class="ln" x1="51.3" y1="106.4" x2="128.7" y2="149.6"/>
<line class="ln" x1="48.7" y1="146.3" x2="131.3" y2="53.7"/>
<line class="ln" x1="53" y1="156" x2="127" y2="156"/>
<circle class="fb" cx="40" cy="44" r="13"/>
<text x="40" y="44" text-anchor="middle" dominant-baseline="central" class="k">x1</text>
<circle class="fb" cx="40" cy="100" r="13"/>
<text x="40" y="100" text-anchor="middle" dominant-baseline="central" class="k">x2</text>
<circle class="fb" cx="40" cy="156" r="13"/>
<text x="40" y="156" text-anchor="middle" dominant-baseline="central" class="k">x3</text>
<circle class="fc" cx="140" cy="44" r="13"/>
<text x="140" y="44" text-anchor="middle" dominant-baseline="central" class="k">y1</text>
<circle class="fc" cx="140" cy="100" r="13"/>
<text x="140" y="100" text-anchor="middle" dominant-baseline="central" class="k">y2</text>
<circle class="fc" cx="140" cy="156" r="13"/>
<text x="140" y="156" text-anchor="middle" dominant-baseline="central" class="k">y3</text>
<text x="40" y="14" text-anchor="middle" dominant-baseline="central" class="tb">X</text>
<text x="140" y="14" text-anchor="middle" dominant-baseline="central" class="tc">Y</text>
<line class="ln" x1="289.3" y1="40.5" x2="322.2" y2="59.5"/>
<line class="ln" x1="266.7" y1="40.5" x2="233.8" y2="59.5"/>
<line class="ln" x1="222.6" y1="117" x2="222.6" y2="79"/>
<line class="ln" x1="233.8" y1="136.5" x2="266.7" y2="155.5"/>
<line class="ln" x1="333.4" y1="117" x2="333.4" y2="79"/>
<line class="ln" x1="322.2" y1="136.5" x2="289.3" y2="155.5"/>
<circle class="fb" cx="278" cy="34" r="13"/>
<text x="278" y="34" text-anchor="middle" dominant-baseline="central" class="k">x1</text>
<circle class="fc" cx="333.4" cy="66" r="13"/>
<text x="333.4" y="66" text-anchor="middle" dominant-baseline="central" class="k">y1</text>
<circle class="fb" cx="333.4" cy="130" r="13"/>
<text x="333.4" y="130" text-anchor="middle" dominant-baseline="central" class="k">x3</text>
<circle class="fc" cx="278" cy="162" r="13"/>
<text x="278" y="162" text-anchor="middle" dominant-baseline="central" class="k">y3</text>
<circle class="fb" cx="222.6" cy="130" r="13"/>
<text x="222.6" y="130" text-anchor="middle" dominant-baseline="central" class="k">x2</text>
<circle class="fc" cx="222.6" cy="66" r="13"/>
<text x="222.6" y="66" text-anchor="middle" dominant-baseline="central" class="k">y2</text>
<text x="196" y="102" text-anchor="middle" dominant-baseline="central" class="ta">＝</text>
</svg>
<figcaption>同一個圖（6 個點的環）的兩種看法。左：點分成 X、Y 兩排，每條邊都一端在 X、一端在 Y；右：塗兩種顏色，相鄰的點顏色都不同</figcaption>
</figure>

左右兩張是同一個圖（6 個點的環 $C_6$）：左邊照 X、Y 排成兩排，邊全部在兩排之間；右邊照原來的樣子畫成一圈，把 X 塗藍、Y 塗綠，相鄰的點都不同色。所以**二分圖 ＝ 點能塗兩種顏色，每條邊的兩端顏色都不同**。

[10.0](#u10-0) 的完全二分圖 $K_{m,n}$ 當然是二分圖；一般的二分圖，就是 $K_{m,n}$ 拿掉一些邊。

#### 塗兩種顏色：偶數環可以，奇數環不行

<figure class="fig">
<svg viewBox="0 0 360 186" role="img" aria-label="左邊 6 個點的環藍綠相間塗完；右邊 5 個點的環照樣塗，最後一條邊 5 到 1 兩端都是藍色。">
<line class="ln" x1="99.3" y1="36.5" x2="127" y2="52.5"/>
<line class="ln" x1="138.2" y1="72" x2="138.2" y2="104"/>
<line class="ln" x1="127" y1="123.5" x2="99.3" y2="139.5"/>
<line class="ln" x1="76.7" y1="139.5" x2="49" y2="123.5"/>
<line class="ln" x1="37.8" y1="104" x2="37.8" y2="72"/>
<line class="ln" x1="49" y1="52.5" x2="76.7" y2="36.5"/>
<circle class="fb" cx="88" cy="30" r="13"/>
<text x="88" y="30" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="fc" cx="138.2" cy="59" r="13"/>
<text x="138.2" y="59" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="fb" cx="138.2" cy="117" r="13"/>
<text x="138.2" y="117" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="fc" cx="88" cy="146" r="13"/>
<text x="88" y="146" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="fb" cx="37.8" cy="117" r="13"/>
<text x="37.8" y="117" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<circle class="fc" cx="37.8" cy="59" r="13"/>
<text x="37.8" y="59" text-anchor="middle" dominant-baseline="central" class="k">6</text>
<line class="ln" x1="288.5" y1="39.6" x2="322.6" y2="64.4"/>
<line class="ln" x1="329.1" y1="84.4" x2="316.1" y2="124.6"/>
<line class="ln" x1="299.1" y1="136.9" x2="256.9" y2="136.9"/>
<line class="ln" x1="239.9" y1="124.6" x2="226.9" y2="84.4"/>
<line class="la" x1="233.4" y1="64.4" x2="267.5" y2="39.6"/>
<circle class="fb" cx="278" cy="32" r="13"/>
<text x="278" y="32" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="fc" cx="333.2" cy="72.1" r="13"/>
<text x="333.2" y="72.1" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="fb" cx="312.1" cy="136.9" r="13"/>
<text x="312.1" y="136.9" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="fc" cx="243.9" cy="136.9" r="13"/>
<text x="243.9" y="136.9" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="fb" cx="222.8" cy="72.1" r="13"/>
<text x="222.8" y="72.1" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<text x="244" y="30" text-anchor="end" dominant-baseline="central" class="sm ta">兩端同色</text>
<text x="88" y="174" text-anchor="middle" dominant-baseline="central" class="sm tc">C₆：塗得完</text>
<text x="278" y="174" text-anchor="middle" dominant-baseline="central" class="sm ta">C₅：最後一條邊兩端同色</text>
</svg>
<figcaption>沿著環輪流塗藍、綠：6 個點的環剛好塗完；5 個點的環繞一圈回來，最後一條邊 5–1 兩端都是藍色，怎麼塗都不行</figcaption>
</figure>

沿著環輪流塗藍、綠。6 個點的環剛好塗完；5 個點的環塗到最後，最後一個點和第一個點相鄰，卻是同一個顏色，怎麼換都不行。原因是環上的顏色一定藍綠交替，繞一圈回到起點的顏色，要走偶數步；奇數長度的環繞不回來。

**定理：G 是二分圖 ⇔ G 沒有奇數長度的環。**

- ⇒：二分圖裡的環一定是偶數長度（[106 Q4](#ex-106-q4) 的 (b)）。
- ⇐：沒有奇數環，就一定塗得出來（[106 Q4](#ex-106-q4) 的 (c)，用下面的 BFS 分層）。

所以要證明「是二分圖」，就**寫出 X、Y 怎麼分**；要證明「不是」，就**找出一個奇數環**。

#### 怎麼檢查：BFS 一層一層塗

<figure class="fig">
<svg viewBox="0 0 360 198" role="img" aria-label="左右兩個圖都從 r 開始一層一層往外排，偶數層藍、奇數層綠。左邊的邊都在相鄰兩層之間；右邊多了一條 c 到 d 的邊在同一層。">
<line class="ln" x1="74.7" y1="37.6" x2="51.3" y2="68.4"/>
<line class="ln" x1="89.3" y1="37.6" x2="112.7" y2="68.4"/>
<line class="ln" x1="39.2" y1="89" x2="26.8" y2="117"/>
<line class="ln" x1="51.3" y1="87.6" x2="74.7" y2="118.4"/>
<line class="ln" x1="112.7" y1="87.6" x2="89.3" y2="118.4"/>
<line class="ln" x1="124.8" y1="89" x2="137.2" y2="117"/>
<line class="ln" x1="82" y1="140" x2="82" y2="166"/>
<line class="ln" x1="132.8" y1="135.7" x2="91.2" y2="170.3"/>
<circle class="fb" cx="82" cy="28" r="12"/>
<text x="82" y="28" text-anchor="middle" dominant-baseline="central" class="k">r</text>
<circle class="fc" cx="44" cy="78" r="12"/>
<text x="44" y="78" text-anchor="middle" dominant-baseline="central" class="k">a</text>
<circle class="fc" cx="120" cy="78" r="12"/>
<text x="120" y="78" text-anchor="middle" dominant-baseline="central" class="k">b</text>
<circle class="fb" cx="22" cy="128" r="12"/>
<text x="22" y="128" text-anchor="middle" dominant-baseline="central" class="k">c</text>
<circle class="fb" cx="82" cy="128" r="12"/>
<text x="82" y="128" text-anchor="middle" dominant-baseline="central" class="k">d</text>
<circle class="fb" cx="142" cy="128" r="12"/>
<text x="142" y="128" text-anchor="middle" dominant-baseline="central" class="k">e</text>
<circle class="fc" cx="82" cy="178" r="12"/>
<text x="82" y="178" text-anchor="middle" dominant-baseline="central" class="k">f</text>
<line class="la" x1="270.7" y1="37.6" x2="247.3" y2="68.4"/>
<line class="la" x1="285.3" y1="37.6" x2="308.7" y2="68.4"/>
<line class="la" x1="235.2" y1="89" x2="222.8" y2="117"/>
<line class="ln" x1="247.3" y1="87.6" x2="270.7" y2="118.4"/>
<line class="la" x1="308.7" y1="87.6" x2="285.3" y2="118.4"/>
<line class="ln" x1="320.8" y1="89" x2="333.2" y2="117"/>
<line class="ln" x1="278" y1="140" x2="278" y2="166"/>
<line class="ln" x1="328.8" y1="135.7" x2="287.2" y2="170.3"/>
<line class="la" x1="230" y1="128" x2="266" y2="128"/>
<circle class="fb" cx="278" cy="28" r="12"/>
<text x="278" y="28" text-anchor="middle" dominant-baseline="central" class="k">r</text>
<circle class="fc" cx="240" cy="78" r="12"/>
<text x="240" y="78" text-anchor="middle" dominant-baseline="central" class="k">a</text>
<circle class="fc" cx="316" cy="78" r="12"/>
<text x="316" y="78" text-anchor="middle" dominant-baseline="central" class="k">b</text>
<circle class="fb" cx="218" cy="128" r="12"/>
<text x="218" y="128" text-anchor="middle" dominant-baseline="central" class="k">c</text>
<circle class="fb" cx="278" cy="128" r="12"/>
<text x="278" y="128" text-anchor="middle" dominant-baseline="central" class="k">d</text>
<circle class="fb" cx="338" cy="128" r="12"/>
<text x="338" y="128" text-anchor="middle" dominant-baseline="central" class="k">e</text>
<circle class="fc" cx="278" cy="178" r="12"/>
<text x="278" y="178" text-anchor="middle" dominant-baseline="central" class="k">f</text>
<text x="180" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="180" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="180" y="128" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="180" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
</svg>
<figcaption>從 r 開始一層一層往外（BFS），中間的數字是層數：偶數層塗藍、奇數層塗綠。左：每條邊都連在相鄰兩層，塗得完。右：c–d 在同一層，湊出奇數環 r→a→c→d→b→r（長度 5），不是二分圖</figcaption>
</figure>

1. 挑一個點 r 當第 0 層。
2. r 的鄰居是第 1 層；第 1 層的點還沒分到層的鄰居是第 2 層；以此類推。這就是資料結構的 BFS（[DS 5.2](ds.html#u5-bfs)），第 k 層的點到 r 的最短距離剛好是 k。
3. 偶數層塗藍、奇數層塗綠。

每條邊的兩端，層數最多差 1（差 2 以上的話，比較遠的那一端應該早一點被分到層）。所以邊只有兩種：

- **連在相鄰兩層**：一藍一綠，沒問題。左圖的邊全部是這種，所以是二分圖。
- **連在同一層**（右圖的 c–d）：兩端同色。r 走到 c、走 c–d、再從 d 走回 r，長度 $2+1+2=5$，湊出奇數環 r→a→c→d→b→r，所以不是二分圖。

下面的工具會一步一步做 BFS 塗色，$Q_3$ 塗得完；把邊改成 5 個點的環試試看：

<div class="viz" data-viz="graph" data-edges="000-001, 000-010, 000-100, 001-011, 001-101, 010-011, 010-110, 100-101, 100-110, 011-111, 101-111, 110-111" data-algo="bip" data-start="000" data-pos="010:0,0 110:2.2,0 000:0,2.2 100:2.2,2.2 011:0.7,0.7 111:1.5,0.7 001:0.7,1.5 101:1.5,1.5" data-title="Q₃ 是二分圖（把邊改成 A-B, B-C, C-D, D-E, E-A 看看 5 個點的環）"></div>

#### 換你試試

**T-9.** 下面哪些是二分圖？(a) $K_3$ (b) $C_8$ (c) $K_{1,5}$ (d) 任何一棵樹

??? quiz "看答案"
    - **(a) 不是**：本身就是長度 3 的環。
    - **(b) 是**：偶數長度的環，輪流塗兩色。
    - **(c) 是**：本來就分成 1 個點和 5 個點兩群（星形）。
    - **(d) 是**：樹沒有環，當然沒有奇數環；也可以直接 BFS 分層，偶數層一群、奇數層一群。

**T-10.** 二分圖的兩群分別有 3 個和 4 個點，最多有幾條邊？最多的時候是什麼圖？

??? quiz "看答案"
    每條邊一端在 3 個點那群、一端在 4 個點那群，最多 $3\times4=$ **12 條**，就是 $K_{3,4}$。

#### 考古題

<div id="ex-106-q4"></div>

!!! example "106 Q4（30%）"
    <div class="en-q" markdown="1">

    4\. (30) A *bipartite graph* is a graph whose vertices can be partitioned into two subsets $X$ and $Y$ so that each edge has one end in $X$ and the other end in $Y$. A *cycle* of $G$ is a sequence of vertices $v_0,v_1,\dots,v_l$ such that each vertex $v_i$ is distinct, except $v_0=v_l$, and $v_{i-1}$ and $v_i$ are adjacent for each $i=1,2,\dots,l$. The *length of the cycle* is $l$. A *k-cube* is a graph whose vertices are binary strings of length $k$, for some integer $k\gt0$. Two vertices are adjacent if and only if they differ in exactly one bit.

    (a) Show that every k-cube is bipartite by partitioning its vertexes into $X$ and $Y$, and then show that every edge connects some vertex in $X$ and another vertex in $Y$. (10)

    (b) Show that a bipartite graph has no cycles of odd length. (10)

    (c) Show that if a graph has no cycles of odd length then it is bipartite. (10)

    </div>

    **這題在問什麼**　題目先定義三個名詞：

    - 二分圖（bipartite graph）：點可以分成兩群 X、Y，每條邊都一端在 X、一端在 Y。
    - 環（cycle）：$v_0,v_1,\dots,v_l$，除了 $v_0=v_l$ 以外的點都不同，相鄰兩個之間有邊；長度是 $l$。
    - k-cube（記作 $Q_k$）：點是長度 k 的 0/1 字串，兩個字串剛好差一個位元就相連。例：$Q_2$ 的點是 00、01、11、10，依序相連圍成一個正方形。

    要證三件事：(a) 每個 $Q_k$ 都是二分圖：要**寫出** X、Y 怎麼分，再證每條邊兩端在不同群。(b) 二分圖沒有奇數長度的環。(c) 反過來，沒有奇數長度的環的圖，一定是二分圖。(b)(c) 合起來就是 [10.2](#u10-2) 的定理：G 是二分圖 ⇔ G 沒有奇數長度的環。

    **怎麼解**

    1. (a) 用「1 的個數」的奇偶分群：改一個位元，1 的個數就加 1 或減 1，奇偶一定改變。
    2. (b) 沿著環走，每走一條邊就換一群；要回到起點那一群，步數一定是偶數。
    3. (c) 從一點 r 出發，依「到 r 的最短距離」是奇數還是偶數分群。如果有一條邊兩端奇偶相同，就湊得出奇數長度的環，矛盾。

    **詳解**　**(a)** 令 X ＝「1 的個數是偶數」的字串，Y ＝「1 的個數是奇數」的字串。相鄰的兩個字串剛好差一個位元，1 的個數差 1，奇偶性一定不同，所以每條邊都是一端在 X、一端在 Y。∎

    <figure class="fig">
    <svg viewBox="0 0 360 220" role="img" aria-label="Q3 的立方體，1 的個數是偶數的 000、011、101、110 塗藍，奇數的 001、010、100、111 塗綠，每條邊都一藍一綠。">
    <line class="ln" x1="113" y1="176" x2="189" y2="176"/>
    <line class="ln" x1="96" y1="159" x2="96" y2="83"/>
    <line class="ln" x1="110.5" y1="167.1" x2="153.5" y2="140.9"/>
    <line class="ln" x1="206" y1="159" x2="206" y2="83"/>
    <line class="ln" x1="220.5" y1="167.1" x2="263.5" y2="140.9"/>
    <line class="ln" x1="113" y1="66" x2="189" y2="66"/>
    <line class="ln" x1="110.5" y1="57.1" x2="153.5" y2="30.9"/>
    <line class="ln" x1="185" y1="132" x2="261" y2="132"/>
    <line class="ln" x1="168" y1="115" x2="168" y2="39"/>
    <line class="ln" x1="220.5" y1="57.1" x2="263.5" y2="30.9"/>
    <line class="ln" x1="278" y1="115" x2="278" y2="39"/>
    <line class="ln" x1="185" y1="22" x2="261" y2="22"/>
    <circle class="fb" cx="96" cy="176" r="17"/>
    <text x="96" y="176" text-anchor="middle" dominant-baseline="central" class="k">000</text>
    <circle class="fc" cx="206" cy="176" r="17"/>
    <text x="206" y="176" text-anchor="middle" dominant-baseline="central" class="k">100</text>
    <circle class="fc" cx="96" cy="66" r="17"/>
    <text x="96" y="66" text-anchor="middle" dominant-baseline="central" class="k">010</text>
    <circle class="fb" cx="206" cy="66" r="17"/>
    <text x="206" y="66" text-anchor="middle" dominant-baseline="central" class="k">110</text>
    <circle class="fc" cx="168" cy="132" r="17"/>
    <text x="168" y="132" text-anchor="middle" dominant-baseline="central" class="k">001</text>
    <circle class="fb" cx="278" cy="132" r="17"/>
    <text x="278" y="132" text-anchor="middle" dominant-baseline="central" class="k">101</text>
    <circle class="fb" cx="168" cy="22" r="17"/>
    <text x="168" y="22" text-anchor="middle" dominant-baseline="central" class="k">011</text>
    <circle class="fc" cx="278" cy="22" r="17"/>
    <text x="278" y="22" text-anchor="middle" dominant-baseline="central" class="k">111</text>
    <text x="180" y="208" text-anchor="middle" dominant-baseline="central" class="sm">藍：偶數個 1　綠：奇數個 1</text>
    </svg>
    <figcaption>Q₃ 照「1 的個數」分兩群：偶數個（藍：000、011、101、110）、奇數個（綠：001、010、100、111）。每條邊只改一個位元，1 的個數差 1，兩端一定一藍一綠</figcaption>
    </figure>

    **(b)** 設環是 $v_0,v_1,\dots,v_\ell=v_0$。沿著環每走一條邊就換一群（X → Y → X → …），走了 ℓ 步回到起點那一群，所以 ℓ 一定是偶數。∎

    <figure class="fig">
    <svg viewBox="0 0 360 196" role="img" aria-label="一個 6 點的環，沿著箭頭走，點依序是 X、Y、X、Y、X、Y，走 6 步回到起點。">
    <line class="arw" x1="193" y1="41.5" x2="214.6" y2="54"/>
    <polygon class="ah" points="221.6,58 212.4,57.8 216.8,50.2"/>
    <line class="arw" x1="235.4" y1="81" x2="235.4" y2="106"/>
    <polygon class="ah" points="235.4,114 231,106 239.8,106"/>
    <line class="arw" x1="222.4" y1="137.5" x2="200.8" y2="150"/>
    <polygon class="ah" points="193.9,154 198.6,146.2 203,153.8"/>
    <line class="arw" x1="167" y1="154.5" x2="145.4" y2="142"/>
    <polygon class="ah" points="138.4,138 147.6,138.2 143.2,145.8"/>
    <line class="arw" x1="124.6" y1="115" x2="124.6" y2="90"/>
    <polygon class="ah" points="124.6,82 129,90 120.2,90"/>
    <line class="arw" x1="137.6" y1="58.5" x2="159.2" y2="46"/>
    <polygon class="ah" points="166.1,42 161.4,49.8 157,42.2"/>
    <circle class="fb" cx="180" cy="34" r="14"/>
    <text x="180" y="34" text-anchor="middle" dominant-baseline="central" class="k">v0</text>
    <text x="180" y="4" text-anchor="middle" dominant-baseline="central" class="tb">X</text>
    <circle class="fc" cx="235.4" cy="66" r="14"/>
    <text x="235.4" y="66" text-anchor="middle" dominant-baseline="central" class="k">v1</text>
    <text x="261.4" y="51" text-anchor="middle" dominant-baseline="central" class="tc">Y</text>
    <circle class="fb" cx="235.4" cy="130" r="14"/>
    <text x="235.4" y="130" text-anchor="middle" dominant-baseline="central" class="k">v2</text>
    <text x="261.4" y="145" text-anchor="middle" dominant-baseline="central" class="tb">X</text>
    <circle class="fc" cx="180" cy="162" r="14"/>
    <text x="180" y="162" text-anchor="middle" dominant-baseline="central" class="k">v3</text>
    <text x="180" y="192" text-anchor="middle" dominant-baseline="central" class="tc">Y</text>
    <circle class="fb" cx="124.6" cy="130" r="14"/>
    <text x="124.6" y="130" text-anchor="middle" dominant-baseline="central" class="k">v4</text>
    <text x="98.6" y="145" text-anchor="middle" dominant-baseline="central" class="tb">X</text>
    <circle class="fc" cx="124.6" cy="66" r="14"/>
    <text x="124.6" y="66" text-anchor="middle" dominant-baseline="central" class="k">v5</text>
    <text x="98.6" y="51" text-anchor="middle" dominant-baseline="central" class="tc">Y</text>
    </svg>
    <figcaption>沿著環走一圈：每走一條邊就換一群（X→Y→X→…）。要回到起點那一群，走的步數一定是偶數，所以二分圖裡的環長度都是偶數</figcaption>
    </figure>

    **(c)** 不同的連通分量之間沒有邊，可以各自分好再合起來，所以假設 G 連通。選一點 r，令 $d(v)$ ＝ r 到 v 的最短距離（邊數）；X ＝ d 是偶數的點、Y ＝ d 是奇數的點。

    要證每條邊 uw 的兩端奇偶不同。假設 $d(u)$、$d(w)$ 奇偶相同：r 到 u 的最短路徑、邊 uw、w 回到 r 的最短路徑，接起來是一條長度 $d(u)+1+d(w)$ 的**封閉路線（closed walk）**，長度是奇數。

    **奇數長度的封閉路線一定包含奇數環**：如果路線上沒有重複的點，它本身就是奇數環；如果有重複的點，就在那裡切成兩條比較短的封閉路線，兩段長度加起來是奇數，其中一段一定是奇數，對它繼續切，直到沒有重複的點。這跟「沒有奇數環」矛盾，所以 X、Y 是一個二分的分法。∎

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="左：r 到 u、r 到 w 的最短路徑長度都是 2，再加上邊 uw，繞一圈長度 5。右：在重複的點 p 把封閉走法切成長度 3 和 4 的兩圈。">
    <line class="lb" x1="91.8" y1="36.1" x2="64.2" y2="69.9"/>
    <line class="lb" x1="56" y1="93" x2="56" y2="123"/>
    <line class="lc" x1="108.2" y1="36.1" x2="135.8" y2="69.9"/>
    <line class="lc" x1="144" y1="93" x2="144" y2="123"/>
    <line class="la" x1="69" y1="136" x2="131" y2="136"/>
    <circle class="box" cx="100" cy="26" r="13"/>
    <text x="100" y="26" text-anchor="middle" dominant-baseline="central" class="k">r</text>
    <circle class="box" cx="56" cy="80" r="13"/>
    <text x="56" y="80" text-anchor="middle" dominant-baseline="central" class="k">a</text>
    <circle class="box" cx="144" cy="80" r="13"/>
    <text x="144" y="80" text-anchor="middle" dominant-baseline="central" class="k">b</text>
    <circle class="box" cx="56" cy="136" r="13"/>
    <text x="56" y="136" text-anchor="middle" dominant-baseline="central" class="k">u</text>
    <circle class="box" cx="144" cy="136" r="13"/>
    <text x="144" y="136" text-anchor="middle" dominant-baseline="central" class="k">w</text>
    <text x="56" y="166" text-anchor="middle" dominant-baseline="central" class="sm tb">d(u)＝2</text>
    <text x="144" y="166" text-anchor="middle" dominant-baseline="central" class="sm tc">d(w)＝2</text>
    <text x="100" y="188" text-anchor="middle" dominant-baseline="central" class="sm ta">2 ＋ 1 ＋ 2 ＝ 5</text>
    <line class="la" x1="271.8" y1="86.2" x2="240.2" y2="63.8"/>
    <line class="la" x1="232" y1="68" x2="232" y2="116"/>
    <line class="la" x1="240.2" y1="120.2" x2="271.8" y2="97.8"/>
    <line class="lb" x1="286.9" y1="84.7" x2="305.1" y2="65.3"/>
    <line class="lb" x1="319.1" y1="65.1" x2="338.9" y2="84.9"/>
    <line class="lb" x1="338.9" y1="99.1" x2="319.1" y2="118.9"/>
    <line class="lb" x1="305.1" y1="118.7" x2="286.9" y2="99.3"/>
    <circle class="box" cx="280" cy="92" r="10"/>
    <text x="280" y="92" text-anchor="middle" dominant-baseline="central" class="k">p</text>
    <circle class="box" cx="232" cy="58" r="10"/>
    <text x="232" y="58" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="box" cx="232" cy="126" r="10"/>
    <text x="232" y="126" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="box" cx="312" cy="58" r="10"/>
    <text x="312" y="58" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="box" cx="346" cy="92" r="10"/>
    <text x="346" y="92" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <circle class="box" cx="312" cy="126" r="10"/>
    <text x="312" y="126" text-anchor="middle" dominant-baseline="central" class="k"></text>
    <text x="285" y="166" text-anchor="middle" dominant-baseline="central" class="sm">3 ＋ 4 ＝ 7</text>
    <text x="285" y="188" text-anchor="middle" dominant-baseline="central" class="sm ta">切開：3 那圈是奇數環</text>
    </svg>
    <figcaption>左：d(u)、d(w) 奇偶相同時，r→u（藍）、邊 uw（紅）、w→r（綠）接起來是長度 d(u)+1+d(w) 的封閉走法，是奇數。右：封閉走法經過同一點 p 兩次，就在 p 切成兩圈，長度加起來是奇數，其中一圈一定是奇數</figcaption>
    </figure>

<div class="vq" data-qid="v-106-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q4.** 同樣是二分圖和奇數長的環：用原題的結論判斷幾種常見的圖。

<div class="en-q" markdown="1">

Use the results of the problem above: a graph is bipartite if and only if it has no cycles of odd length.

(a) For which ${n\ge3}$ is the cycle $C_n$ bipartite?

(b) For which ${n\ge1}$ is the complete graph $K_n$ bipartite?

(c) Show that every tree is bipartite.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　二分圖若且唯若沒有奇數長的環。(a) $C_n$ 本身就是一個長度 $n$ 的環。(b) ${n\ge3}$ 時 $K_n$ 有三角形。(c) 樹沒有環。

    **詳解**　(a) $C_n$ 唯一的環就是它自己，長度 $n$。$n$ 是偶數時沒有奇數長的環，是二分圖（點交錯分到 $X$、$Y$）；$n$ 是奇數時不是。

    (b) ${n\ge3}$：任挑三個點就是長度 3 的環，不是二分圖。${n=1,2}$：沒有環（$K_2$ 只有一條邊），是二分圖。

    (c) 樹沒有環，當然沒有奇數長的環，照原題 (c) 是二分圖。也可以直接分：挑一個點當根，深度是偶數的放 $X$、奇數的放 $Y$，每條邊都連接相鄰的兩層。

    **答案**：(a) $n$ 是偶數；(b) ${n\le2}$；(c) 樹沒有環，所以是二分圖。

</div>

### 10.3 平面圖 {#u10-3}

**平面圖（planar graph）**：**能夠**畫在平面上，而且邊只在端點相碰、不在中間交叉。重點是「能夠」：只要找得到**一種**不交叉的畫法就算，平常的畫法有交叉沒關係。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="同一個 K4 的兩種畫法：左邊正方形加兩條交叉的對角線；右邊把 D 畫在三角形 ABC 裡面，沒有交叉。">
<line class="ln" x1="44" y1="34" x2="136" y2="34"/>
<line class="ln" x1="39.9" y1="43.9" x2="140.1" y2="144.1"/>
<line class="ln" x1="30" y1="48" x2="30" y2="140"/>
<line class="ln" x1="150" y1="48" x2="150" y2="140"/>
<line class="ln" x1="140.1" y1="43.9" x2="39.9" y2="144.1"/>
<line class="ln" x1="136" y1="154" x2="44" y2="154"/>
<circle class="box" cx="30" cy="34" r="14"/>
<text x="30" y="34" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="150" cy="34" r="14"/>
<text x="150" y="34" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="150" cy="154" r="14"/>
<text x="150" y="154" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="30" cy="154" r="14"/>
<text x="30" y="154" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="fa" cx="90" cy="94" r="7"/>
<line class="ln" x1="265.8" y1="36.6" x2="212.2" y2="145.4"/>
<line class="ln" x1="278.2" y1="36.6" x2="331.8" y2="145.4"/>
<line class="ln" x1="272" y1="38" x2="272" y2="98"/>
<line class="ln" x1="220" y1="158" x2="324" y2="158"/>
<line class="ln" x1="217.5" y1="150" x2="260.5" y2="120"/>
<line class="ln" x1="326.5" y1="150" x2="283.5" y2="120"/>
<circle class="box" cx="272" cy="24" r="14"/>
<text x="272" y="24" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="206" cy="158" r="14"/>
<text x="206" y="158" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="338" cy="158" r="14"/>
<text x="338" y="158" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="272" cy="112" r="14"/>
<text x="272" y="112" text-anchor="middle" dominant-baseline="central">D</text>
<text x="90" y="184" text-anchor="middle" dominant-baseline="central" class="sm ta">有交叉</text>
<text x="272" y="184" text-anchor="middle" dominant-baseline="central" class="sm tc">沒有交叉</text>
</svg>
<figcaption>同一個 K₄：左邊的畫法對角線交叉；右邊把 D 移到三角形裡面就沒有交叉。只要找得到一種不交叉的畫法，就是平面圖</figcaption>
</figure>

$K_4$ 平常畫成正方形加兩條對角線，對角線會交叉；但把 D 移到三角形 ABC 裡面，就一個交叉都沒有，所以 $K_4$ 是平面圖。這種不交叉的畫法叫**平面嵌入（plane embedding）**，題目寫 embedded in a plane（[101 Q8](#ex-101-q8)）就是這個意思。

#### 面

<figure class="fig">
<svg viewBox="0 0 360 212" role="img" aria-label="K4 的平面畫法，三個三角形面分別塗淡紅、淡藍、淡綠，標 f1、f2、f3；外面的區域標 f4。">
<polygon class="ra" points="180,24 58,190 180,134"/>
<polygon class="rb" points="180,24 180,134 302,190"/>
<polygon class="rc" points="58,190 180,134 302,190"/>
<line class="ln" x1="171.7" y1="35.3" x2="66.3" y2="178.7"/>
<line class="ln" x1="188.3" y1="35.3" x2="293.7" y2="178.7"/>
<line class="ln" x1="180" y1="38" x2="180" y2="120"/>
<line class="ln" x1="72" y1="190" x2="288" y2="190"/>
<line class="ln" x1="70.7" y1="184.2" x2="167.3" y2="139.8"/>
<line class="ln" x1="289.3" y1="184.2" x2="192.7" y2="139.8"/>
<circle class="box" cx="180" cy="24" r="14"/>
<text x="180" y="24" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="58" cy="190" r="14"/>
<text x="58" y="190" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="302" cy="190" r="14"/>
<text x="302" y="190" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="180" cy="134" r="14"/>
<text x="180" y="134" text-anchor="middle" dominant-baseline="central">D</text>
<text x="142" y="118" text-anchor="middle" dominant-baseline="central" class="ta">f1</text>
<text x="218" y="118" text-anchor="middle" dominant-baseline="central" class="tb">f2</text>
<text x="180" y="170" text-anchor="middle" dominant-baseline="central" class="tc">f3</text>
<text x="300" y="62" text-anchor="middle" dominant-baseline="central" class="tk">f4（外面）</text>
</svg>
<figcaption>K₄ 的平面畫法把平面切成 4 個面：三個三角形 f1、f2、f3，加上外面那一大塊 f4。外面也算一個面</figcaption>
</figure>

**面（face）**：平面圖畫成不交叉的樣子之後，邊把平面切成好幾塊，每一塊叫一個面。**外面那一大塊也算一個面**。上圖 $K_4$ 有 4 個面：三個三角形 f1、f2、f3，加上外面的 f4。

面的個數記作 f。能畫在平面上不交叉的圖，也能畫在球面上不交叉，反過來也對（[101 Q8](#ex-101-q8)）；畫在球面上時，外面那一塊跟其他的面看起來沒有兩樣。

#### Euler 公式

連通的平面圖，畫成不交叉的樣子，點數 v、邊數 e、面數 f 一定滿足

$$v-e+f=2$$

<figure class="fig">
<svg viewBox="0 0 360 132" role="img" aria-label="四個連通的平面圖：三角形、5 個點的樹、K4、立方體，下面寫 v 減 e 加 f，都等於 2。">
<polygon class="rb" points="45,20 16,72 74,72"/>
<line class="ln" x1="42.8" y1="23.9" x2="18.2" y2="68.1"/>
<line class="ln" x1="20.5" y1="72" x2="69.5" y2="72"/>
<line class="ln" x1="71.8" y1="68.1" x2="47.2" y2="23.9"/>
<circle class="dot" cx="45" cy="20" r="4.5"/>
<circle class="dot" cx="16" cy="72" r="4.5"/>
<circle class="dot" cx="74" cy="72" r="4.5"/>
<line class="ln" x1="132.1" y1="21.5" x2="114.9" y2="42.5"/>
<line class="ln" x1="137.9" y1="21.5" x2="155.1" y2="42.5"/>
<line class="ln" x1="110.6" y1="50.3" x2="103.4" y2="71.7"/>
<line class="ln" x1="113.7" y1="50.2" x2="122.3" y2="71.8"/>
<circle class="dot" cx="135" cy="18" r="4.5"/>
<circle class="dot" cx="112" cy="46" r="4.5"/>
<circle class="dot" cx="158" cy="46" r="4.5"/>
<circle class="dot" cx="102" cy="76" r="4.5"/>
<circle class="dot" cx="124" cy="76" r="4.5"/>
<polygon class="rb" points="225,14 194,78 225,56"/>
<polygon class="rc" points="225,14 225,56 256,78"/>
<polygon class="rk" points="194,78 225,56 256,78"/>
<line class="ln" x1="223" y1="18" x2="196" y2="74"/>
<line class="ln" x1="227" y1="18" x2="254" y2="74"/>
<line class="ln" x1="225" y1="18.5" x2="225" y2="51.5"/>
<line class="ln" x1="198.5" y1="78" x2="251.5" y2="78"/>
<line class="ln" x1="197.7" y1="75.4" x2="221.3" y2="58.6"/>
<line class="ln" x1="252.3" y1="75.4" x2="228.7" y2="58.6"/>
<circle class="dot" cx="225" cy="14" r="4.5"/>
<circle class="dot" cx="194" cy="78" r="4.5"/>
<circle class="dot" cx="256" cy="78" r="4.5"/>
<circle class="dot" cx="225" cy="56" r="4.5"/>
<polygon class="rb" points="302,32 328,32 328,58 302,58"/>
<line class="ln" x1="286.5" y1="12" x2="343.5" y2="12"/>
<line class="ln" x1="348" y1="16.5" x2="348" y2="73.5"/>
<line class="ln" x1="343.5" y1="78" x2="286.5" y2="78"/>
<line class="ln" x1="282" y1="73.5" x2="282" y2="16.5"/>
<line class="ln" x1="306.5" y1="32" x2="323.5" y2="32"/>
<line class="ln" x1="328" y1="36.5" x2="328" y2="53.5"/>
<line class="ln" x1="323.5" y1="58" x2="306.5" y2="58"/>
<line class="ln" x1="302" y1="53.5" x2="302" y2="36.5"/>
<line class="ln" x1="285.2" y1="15.2" x2="298.8" y2="28.8"/>
<line class="ln" x1="344.8" y1="15.2" x2="331.2" y2="28.8"/>
<line class="ln" x1="344.8" y1="74.8" x2="331.2" y2="61.2"/>
<line class="ln" x1="285.2" y1="74.8" x2="298.8" y2="61.2"/>
<circle class="dot" cx="282" cy="12" r="4.5"/>
<circle class="dot" cx="348" cy="12" r="4.5"/>
<circle class="dot" cx="348" cy="78" r="4.5"/>
<circle class="dot" cx="282" cy="78" r="4.5"/>
<circle class="dot" cx="302" cy="32" r="4.5"/>
<circle class="dot" cx="328" cy="32" r="4.5"/>
<circle class="dot" cx="328" cy="58" r="4.5"/>
<circle class="dot" cx="302" cy="58" r="4.5"/>
<text x="45" y="100" text-anchor="middle" dominant-baseline="central" class="sm mono">3 − 3 + 2</text>
<text x="45" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">＝ 2</text>
<text x="135" y="100" text-anchor="middle" dominant-baseline="central" class="sm mono">5 − 4 + 1</text>
<text x="135" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">＝ 2</text>
<text x="225" y="100" text-anchor="middle" dominant-baseline="central" class="sm mono">4 − 6 + 4</text>
<text x="225" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">＝ 2</text>
<text x="315" y="100" text-anchor="middle" dominant-baseline="central" class="sm mono">8 − 12 + 6</text>
<text x="315" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">＝ 2</text>
</svg>
<figcaption>四個連通的平面圖，下面是 v − e + f：三角形、樹（只有外面一個面）、K₄、立方體，算出來都是 2</figcaption>
</figure>

**例子**：三角形 $3-3+2=2$（裡面、外面兩個面）；樹沒有環，只有外面一個面，$v-(v-1)+1=2$；$K_4$：$4-6+4=2$；立方體 $Q_3$：$8-12+6=2$。

**為什麼一定是 2**：

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="同樣 5 個點：左邊是一棵樹；中間加一條藍邊，圍出一個新的面；右邊再加一條綠邊，把那個面切成兩個。">
<line class="ln" x1="26.6" y1="27.7" x2="53.4" y2="18.3"/>
<line class="ln" x1="66.3" y1="19.1" x2="93.7" y2="32.9"/>
<line class="ln" x1="20.9" y1="36.9" x2="27.1" y2="83.1"/>
<line class="ln" x1="35" y1="90.5" x2="81" y2="93.5"/>
<circle class="box" cx="20" cy="30" r="7"/>
<circle class="box" cx="60" cy="16" r="7"/>
<circle class="box" cx="100" cy="36" r="7"/>
<circle class="box" cx="28" cy="90" r="7"/>
<circle class="box" cx="88" cy="94" r="7"/>
<polygon class="rb" points="140,30 180,16 220,36 208,94 148,90"/>
<line class="ln" x1="146.6" y1="27.7" x2="173.4" y2="18.3"/>
<line class="ln" x1="186.3" y1="19.1" x2="213.7" y2="32.9"/>
<line class="ln" x1="140.9" y1="36.9" x2="147.1" y2="83.1"/>
<line class="ln" x1="155" y1="90.5" x2="201" y2="93.5"/>
<line class="lb" x1="218.6" y1="42.9" x2="209.4" y2="87.1"/>
<circle class="box" cx="140" cy="30" r="7"/>
<circle class="box" cx="180" cy="16" r="7"/>
<circle class="box" cx="220" cy="36" r="7"/>
<circle class="box" cx="148" cy="90" r="7"/>
<circle class="box" cx="208" cy="94" r="7"/>
<polygon class="rb" points="260,30 300,16 328,94 268,90"/>
<polygon class="rc" points="300,16 340,36 328,94"/>
<line class="ln" x1="266.6" y1="27.7" x2="293.4" y2="18.3"/>
<line class="ln" x1="306.3" y1="19.1" x2="333.7" y2="32.9"/>
<line class="ln" x1="260.9" y1="36.9" x2="267.1" y2="83.1"/>
<line class="ln" x1="275" y1="90.5" x2="321" y2="93.5"/>
<line class="lb" x1="338.6" y1="42.9" x2="329.4" y2="87.1"/>
<line class="lc" x1="302.4" y1="22.6" x2="325.6" y2="87.4"/>
<circle class="box" cx="260" cy="30" r="7"/>
<circle class="box" cx="300" cy="16" r="7"/>
<circle class="box" cx="340" cy="36" r="7"/>
<circle class="box" cx="268" cy="90" r="7"/>
<circle class="box" cx="328" cy="94" r="7"/>
<text x="60" y="120" text-anchor="middle" dominant-baseline="central" class="sm mono">5 − 4 + 1</text>
<text x="60" y="140" text-anchor="middle" dominant-baseline="central" class="sm">生成樹</text>
<text x="180" y="120" text-anchor="middle" dominant-baseline="central" class="sm mono">5 − 5 + 2</text>
<text x="180" y="140" text-anchor="middle" dominant-baseline="central" class="sm">邊 +1、面 +1</text>
<text x="300" y="120" text-anchor="middle" dominant-baseline="central" class="sm mono">5 − 6 + 3</text>
<text x="300" y="140" text-anchor="middle" dominant-baseline="central" class="sm">邊 +1、面 +1</text>
</svg>
<figcaption>先看一棵生成樹：只有外面一個面，5−4+1＝2。每加回一條邊（藍、綠），它的兩端本來就連通，會把一個面切成兩個：e 多 1、f 也多 1，v−e+f 一直是 2</figcaption>
</figure>

1. 先從圖裡挑一棵生成樹（[10.1](#u10-1)）。樹圍不出任何區域，只有外面一個面：$v-(v-1)+1=2$，成立。
2. 把其他的邊一條一條加回來。每加一條邊，它的兩端本來就在樹上連通，新邊和樹上的路徑圍成一圈，把原本的一個面切成兩個：e 多 1、f 也多 1，$v-e+f$ 不變。
3. 全部加完就是原本的圖，所以還是 2。

**不連通時**：有 k 個連通分量的平面圖，$v-e+f=1+k$（外面那一塊大家共用，只算一次）。

#### 邊數上限：$e\le3v-6$

簡單平面圖、$v\ge3$ 時

$$e\le3v-6$$

<figure class="fig">
<svg viewBox="0 0 360 208" role="img" aria-label="正方形 ABCD 加一條對角線 AC：兩個三角形面各 3 條邊，外面的面 4 條邊，加起來 10，等於 2 乘 5 條邊。">
<polygon class="rb" points="40,36 200,36 200,166"/>
<polygon class="rc" points="40,36 200,166 40,166"/>
<line class="ln" x1="54" y1="36" x2="186" y2="36"/>
<line class="ln" x1="200" y1="50" x2="200" y2="152"/>
<line class="ln" x1="186" y1="166" x2="54" y2="166"/>
<line class="ln" x1="40" y1="152" x2="40" y2="50"/>
<line class="la" x1="50.9" y1="44.8" x2="189.1" y2="157.2"/>
<circle class="box" cx="40" cy="36" r="14"/>
<text x="40" y="36" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="200" cy="36" r="14"/>
<text x="200" y="36" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="200" cy="166" r="14"/>
<text x="200" y="166" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="40" cy="166" r="14"/>
<text x="40" y="166" text-anchor="middle" dominant-baseline="central">D</text>
<text x="148" y="78" text-anchor="middle" dominant-baseline="central" class="tb">3</text>
<text x="92" y="126" text-anchor="middle" dominant-baseline="central" class="tc">3</text>
<text x="120" y="194" text-anchor="middle" dominant-baseline="central" class="sm tk">外面的面：4 條</text>
<text x="232" y="62" text-anchor="start" dominant-baseline="central" class="sm">3 ＋ 3 ＋ 4</text>
<text x="232" y="86" text-anchor="start" dominant-baseline="central" class="sm">＝ 10</text>
<text x="232" y="110" text-anchor="start" dominant-baseline="central" class="sm">＝ 2 × 5 條邊</text>
<text x="232" y="146" text-anchor="start" dominant-baseline="central" class="sm ta">紅邊被兩邊</text>
<text x="232" y="166" text-anchor="start" dominant-baseline="central" class="sm ta">各算一次</text>
</svg>
<figcaption>把每個面的邊數加起來：兩個三角形各 3，外面 4，共 10＝2×5。每條邊兩側各被算一次，所以總和永遠是 2e；每個面至少 3 條，總和又至少 3f，所以 3f ≤ 2e</figcaption>
</figure>

**為什麼**：把「每個面被幾條邊圍住」全部加起來（上圖 $3+3+4=10$）：

- **每條邊被算兩次**：一條邊兩側各有一個面，各算一次，所以總和 ＝ $2e$。（像樹枝那樣兩側是同一個面的邊，就被這個面算兩次，總和還是 $2e$。）
- **每個面至少 3 條**：簡單圖沒有 loop、沒有重邊，圍不出只有 1 條或 2 條邊的面，所以總和 $\ge3f$。

所以 $3f\le2e$，也就是 $f\le\frac{2e}3$。代進 Euler 公式：

$$\begin{aligned}2=v-e+f&\le v-e+\frac{2e}3\\&=v-\frac e3\end{aligned}$$

移項 $\frac e3\le v-2$，乘 3 得 $e\le3v-6$。這是連通的情況；不連通時，在分量之間加邊連起來，還是簡單平面圖，邊只變多，原本的邊數也符合。

**沒有三角形時更緊：$e\le2v-4$**。例如二分圖，最短的環至少 4，每個面至少被 4 條邊圍住：$4f\le2e$，$f\le\frac e2$，代進 Euler 公式得 $e\le2v-4$。

**一般化：girth**。圖裡最短的環的長度叫 **girth**，記作 g。每個面至少 g 條邊，$gf\le2e$，$f\le\frac{2e}g$。代進 Euler 公式：

$$\begin{aligned}2&\le v-e+\frac{2e}g\\e\left(1-\frac2g\right)&\le v-2\\e&\le\frac{g}{g-2}(v-2)\end{aligned}$$

$g=3$ 就是 $3v-6$，$g=4$ 就是 $2v-4$。[105 Q6](#ex-105-q6) 直接給這個公式。

#### $K_5$ 和 $K_{3,3}$ 不是平面圖

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="左邊是 K5：5 個點兩兩相連，10 條邊。右邊是 K3,3：上排 3 點、下排 3 點，上下兩兩相連，9 條邊。">
<line class="ln" x1="100.5" y1="33.6" x2="146.1" y2="66.7"/>
<line class="ln" x1="94" y1="38.4" x2="127.1" y2="140.3"/>
<line class="ln" x1="86" y1="38.4" x2="52.9" y2="140.3"/>
<line class="ln" x1="79.5" y1="33.6" x2="33.9" y2="66.7"/>
<line class="ln" x1="152.6" y1="86.7" x2="135.2" y2="140.3"/>
<line class="ln" x1="146.1" y1="82" x2="59.4" y2="145"/>
<line class="ln" x1="143.6" y1="74.4" x2="36.4" y2="74.4"/>
<line class="ln" x1="118.1" y1="152.6" x2="61.9" y2="152.6"/>
<line class="ln" x1="120.6" y1="145" x2="33.9" y2="82"/>
<line class="ln" x1="44.8" y1="140.3" x2="27.4" y2="86.7"/>
<circle class="box" cx="90" cy="26" r="13"/>
<text x="90" y="26" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<circle class="box" cx="156.6" cy="74.4" r="13"/>
<text x="156.6" y="74.4" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<circle class="box" cx="131.1" cy="152.6" r="13"/>
<text x="131.1" y="152.6" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<circle class="box" cx="48.9" cy="152.6" r="13"/>
<text x="48.9" y="152.6" text-anchor="middle" dominant-baseline="central" class="k">4</text>
<circle class="box" cx="23.4" cy="74.4" r="13"/>
<text x="23.4" y="74.4" text-anchor="middle" dominant-baseline="central" class="k">5</text>
<line class="ln" x1="216" y1="53" x2="216" y2="137"/>
<line class="ln" x1="222.2" y1="51.4" x2="269.8" y2="138.6"/>
<line class="ln" x1="225.6" y1="48.8" x2="326.4" y2="141.2"/>
<line class="ln" x1="269.8" y1="51.4" x2="222.2" y2="138.6"/>
<line class="ln" x1="276" y1="53" x2="276" y2="137"/>
<line class="ln" x1="282.2" y1="51.4" x2="329.8" y2="138.6"/>
<line class="ln" x1="326.4" y1="48.8" x2="225.6" y2="141.2"/>
<line class="ln" x1="329.8" y1="51.4" x2="282.2" y2="138.6"/>
<line class="ln" x1="336" y1="53" x2="336" y2="137"/>
<circle class="fb" cx="216" cy="40" r="13"/>
<text x="216" y="40" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
<circle class="fb" cx="276" cy="40" r="13"/>
<text x="276" y="40" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
<circle class="fb" cx="336" cy="40" r="13"/>
<text x="336" y="40" text-anchor="middle" dominant-baseline="central" class="k">a3</text>
<circle class="fc" cx="216" cy="150" r="13"/>
<text x="216" y="150" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
<circle class="fc" cx="276" cy="150" r="13"/>
<text x="276" y="150" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
<circle class="fc" cx="336" cy="150" r="13"/>
<text x="336" y="150" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
<text x="90" y="186" text-anchor="middle" dominant-baseline="central" class="sm">K₅：5 點、10 邊</text>
<text x="276" y="186" text-anchor="middle" dominant-baseline="central" class="sm">K₃,₃：6 點、9 邊</text>
</svg>
<figcaption>K₅ 和 K₃,₃：怎麼畫都一定有邊交叉，是最常拿來當例子的兩個「不是平面圖」的圖</figcaption>
</figure>

- **$K_5$**：$v=5$、$e=10$。平面圖最多 $3v-6=9$ 條，$10\gt9$，不是平面圖。
- **$K_{3,3}$**：$v=6$、$e=9$。$3v-6=12$，9 沒有超過，**這個不等式判斷不出來**。但 $K_{3,3}$ 是二分圖、沒有三角形，可以用比較嚴的 $2v-4=8$：$9\gt8$，不是平面圖。

**直接畫畫看，為什麼 $K_{3,3}$ 一定會交叉**：

<figure class="fig">
<svg viewBox="0 0 360 244" role="img" aria-label="想把 K3,3 畫平：先畫成六邊形 a1 b1 a2 b2 a3 b3，對角線 a1 b2 畫在裡面，a2 b3 繞到外面，第 9 條 a3 b1 不管怎麼畫都會交叉。">
<path class="lc" d="M259.0,161.9 C300,160 330,100 300,60 C270,20 200,15 150,30 C120,40 105,60 110.2,74.4"/>
<line class="ln" x1="192.1" y1="57" x2="232.8" y2="80.5"/>
<line class="ln" x1="245" y1="101.5" x2="245" y2="148.5"/>
<line class="ln" x1="232.8" y1="169.5" x2="192.1" y2="193"/>
<line class="ln" x1="167.9" y1="193" x2="127.2" y2="169.5"/>
<line class="ln" x1="115" y1="148.5" x2="115" y2="101.5"/>
<line class="ln" x1="127.2" y1="80.5" x2="167.9" y2="57"/>
<line class="lb" x1="180" y1="64" x2="180" y2="186"/>
<line class="da" x1="127.2" y1="155.5" x2="232.8" y2="94.5"/>
<circle class="fb" cx="180" cy="50" r="14"/>
<text x="180" y="50" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
<circle class="fc" cx="245" cy="87.5" r="14"/>
<text x="245" y="87.5" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
<circle class="fb" cx="245" cy="162.5" r="14"/>
<text x="245" y="162.5" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
<circle class="fc" cx="180" cy="200" r="14"/>
<text x="180" y="200" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
<circle class="fb" cx="115" cy="162.5" r="14"/>
<text x="115" y="162.5" text-anchor="middle" dominant-baseline="central" class="k">a3</text>
<circle class="fc" cx="115" cy="87.5" r="14"/>
<text x="115" y="87.5" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
<circle class="fa" cx="180" cy="125" r="7"/>
<text x="180" y="230" text-anchor="middle" dominant-baseline="central" class="sm ta">第 9 條（紅虛線）一定會交叉</text>
</svg>
<figcaption>想把 K₃,₃ 畫平：先畫成六邊形 a1→b1→a2→b2→a3→b3（6 條邊），對角線 a1–b2 畫在裡面（藍）、a2–b3 繞到外面（綠）。第 9 條 a3–b1 走裡面會撞到藍線，走外面會撞到綠線</figcaption>
</figure>

$K_{3,3}$ 裡有一個 6 個點的環 a1→b1→a2→b2→a3→b3→a1，先把它畫成六邊形。剩下 3 條邊 a1–b2、a2–b3、a3–b1，每一條都連接六邊形上正對面的兩個點，只能畫在六邊形裡面或外面。三條分到兩邊，一定有兩條在同一邊，而同一邊的兩條正對面連線一定交叉。這就是有名的謎題「三間房子各接水、電、瓦斯三種管線，管線不能交叉」做不到的原因。

**$e\le3v-6$ 只是必要條件**：邊數超過，一定不是平面圖；沒超過，**不代表**是平面圖，$K_{3,3}$ 就是例子。

**Kuratowski 定理**（知道名字就好）：一個圖是平面圖，若且唯若它裡面找不到 $K_5$ 或 $K_{3,3}$ 的細分（在邊上多插幾個點的版本）。也就是說，不是平面圖的圖，裡面都藏著 $K_5$ 或 $K_{3,3}$。

#### 換你試試

**T-11.** 一個連通的平面圖有 8 個點、12 條邊，畫成不交叉的樣子有幾個面？舉一個這樣的圖。

??? quiz "看答案"
    $8-12+f=2$，$f=$ **6**。例：立方體 $Q_3$，6 個面就是立方體的 6 面（上面 Euler 公式例子的第四張圖：裡面 5 塊、外面 1 塊）。

**T-12.** 10 個點的簡單平面圖最多幾條邊？如果沒有三角形呢？

??? quiz "看答案"
    $3\times10-6=$ **24 條**；沒有三角形時 $2\times10-4=$ **16 條**。兩個上限都達得到，例如 $K_{2,8}$ 是平面圖、沒有三角形，剛好 16 條邊。

#### 考古題

<div id="ex-104-q1b"></div>

!!! example "104 Q1(b)（3%）"
    <div class="en-q" markdown="1">

    1\. Explain the following terminologies.

    <div class="dim" markdown="1">

    (a) [3%] Partial ordering relation

    </div>

    (b) [3%] Planar graph

    <div class="dim" markdown="1">

    (c) [4%] Left coset

    </div>

    </div>

    **這題在問什麼**　解釋名詞（terminologies）。(b) 問 planar graph（平面圖）是什麼。淡色的 (a) 偏序在 [7.4](#ex-104-q1a)，(c) 左陪集在 [11.1](#ex-104-q1c)。

    解釋名詞要寫三樣：**定義**、**例子**，最好再加一個**容易搞混的地方**。

    **怎麼解**

    1. 寫出定義：能畫在平面上、邊不交叉的圖。重點是「**能**」：找得到一種不交叉的畫法就算。
    2. 舉例：$K_4$ 換個畫法就不交叉，是平面圖；$K_5$、$K_{3,3}$ 怎麼畫都會交叉，不是。
    3. 補一個性質：連通平面圖 $v-e+f=2$；簡單平面圖 $e\le3v-6$，可以用來證明某個圖不是平面圖。

    **詳解**　如果圖 G **能**畫在平面上，而且任兩條邊只在共同的端點相碰、不在其他地方交叉，G 就叫**平面圖（planar graph）**，這樣的畫法叫平面嵌入（plane embedding）。

    **容易搞混的地方**：看的是「能不能」，不是「現在這張圖有沒有交叉」。例：$K_4$ 畫成正方形加兩條對角線會交叉，但把一個點移到三角形裡面就不交叉（[10.3](#u10-3) 的第一張圖），所以 $K_4$ 是平面圖；$K_5$、$K_{3,3}$ 不管怎麼畫都會交叉，不是平面圖。

    **性質**：連通的平面圖滿足 Euler 公式 $v-e+f=2$（f 是面數，外面那一塊也算）；簡單平面圖在 $v\ge3$ 時 $e\le3v-6$。

<div class="vq" data-qid="v-104-q1b" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q1(b).** 同樣是平面圖的名詞：解釋「面」和 Euler 公式，再用它算邊數、面數。

<div class="en-q" markdown="1">

(a) Explain the terminology *face* of a planar graph, and state Euler's formula for connected planar graphs.

(b) A connected planar graph has 10 vertices, and every face (including the unbounded face) is bounded by exactly 3 edges. How many edges and faces does it have?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　面是平面圖畫好以後，被邊圍出來的區域（外面無限大的那一塊也算）。Euler 公式：${v-e+f=2}$。(b) 每個面 3 條邊、每條邊被 2 個面共用：${3f=2e}$，再代進 Euler 公式。

    **詳解**　(a) 把連通的平面圖畫在平面上、邊不交叉，平面被邊切成好幾塊區域，每一塊叫一個面（face），包括外面無限大的那一塊。Euler 公式：${v-e+f=2}$，$v$、$e$、$f$ 是點數、邊數、面數。

    (b) 每個面由 3 條邊圍成，每條邊剛好被 2 個面用到：${3f=2e}$，${f=\frac{2e}3}$。代進 Euler 公式：

    $$10-e+\frac{2e}{3}=2$$

    ${\frac e3=8}$，${e=24}$、${f=16}$。這就是 ${e=3v-6}$ 剛好等號成立的情況（每個面都是三角形）。

    **答案**：(b) 24 條邊、16 個面。

</div>

<div id="ex-100-q4"></div>

!!! example "100 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (10%) A *planar* graph is a graph which can be embedded in a plane without crossing edges. Let $G={(V,E)}$ be a simple graph with $n$ vertices and $m$ edges.

    (a) (5%) Show that if $G$ is planar with $n\gt2$, then $m\le{3n-6}$.

    (b) (5%) Define $G^c$, the complement of $G$, to be the graph with the vertex set $V$. For every pair of vertices $x$ and $y$, the edge $xy$ is in $G^c$ if and only if $xy$ is not in $G$. Show that if $G$ is planar with $n\gt10$, then $G^c$ is not planar.

    </div>

    **這題在問什麼**　平面圖（planar graph）是能畫在平面上、邊不交叉的圖（[10.3](#u10-3)）。$G$ 是簡單圖，有 $n$ 個點、$m$ 條邊。

    - (a) 證明：$G$ 是平面圖、$n\gt2$ 時，$m\le{3n-6}$。
    - (b) 補圖（complement）$G^c$：點跟 $G$ 一樣；$G$ 裡沒有的邊，$G^c$ 都有，$G$ 裡有的邊，$G^c$ 都沒有（下面寫成 $\bar G$）。例：$G$ 是 4 個點圍成的正方形，$\bar G$ 就是兩條對角線。要證明：$n\gt10$ 時，$G$ 是平面圖的話，$\bar G$ 一定不是平面圖。

    <figure class="fig">
    <svg viewBox="0 0 360 190" role="img" aria-label="左邊 G 是正方形 1 2 3 4；右邊是它的補圖，只有兩條對角線 1 3 和 2 4。">
    <line class="ln" x1="44" y1="40" x2="116" y2="40"/>
    <line class="ln" x1="130" y1="54" x2="130" y2="126"/>
    <line class="ln" x1="116" y1="140" x2="44" y2="140"/>
    <line class="ln" x1="30" y1="126" x2="30" y2="54"/>
    <circle class="box" cx="30" cy="40" r="14"/>
    <text x="30" y="40" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="box" cx="130" cy="40" r="14"/>
    <text x="130" y="40" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <circle class="box" cx="130" cy="140" r="14"/>
    <text x="130" y="140" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="box" cx="30" cy="140" r="14"/>
    <text x="30" y="140" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <line class="arw" x1="160" y1="90" x2="188" y2="90"/>
    <polygon class="ah" points="196,90 188,94.4 188,85.6"/>
    <text x="178" y="74" text-anchor="middle" dominant-baseline="central" class="sm">補圖</text>
    <line class="la" x1="239.9" y1="49.9" x2="320.1" y2="130.1"/>
    <line class="la" x1="320.1" y1="49.9" x2="239.9" y2="130.1"/>
    <circle class="box" cx="230" cy="40" r="14"/>
    <text x="230" y="40" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="box" cx="330" cy="40" r="14"/>
    <text x="330" y="40" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <circle class="box" cx="330" cy="140" r="14"/>
    <text x="330" y="140" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="box" cx="230" cy="140" r="14"/>
    <text x="230" y="140" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <text x="80" y="176" text-anchor="middle" dominant-baseline="central" class="sm">G：4 條邊</text>
    <text x="280" y="176" text-anchor="middle" dominant-baseline="central" class="sm ta">補圖：2 條邊</text>
    </svg>
    <figcaption>G 是正方形（4 條邊），補圖只剩兩條對角線（2 條）。4＋2＝6＝C(4,2)：G 和補圖的邊合起來剛好是 K₄</figcaption>
    </figure>

    **怎麼解**

    1. (a) 用 Euler 公式 ${n-m+f}=2$，再用「每個面至少被 3 條邊圍住、每條邊最多碰到 2 個面」得到 $3f\le2m$；不連通的情況另外處理。
    2. (b) 反證：假設 $G$ 和 $\bar G$ 都是平面圖，兩個都符合 (a)，邊數加起來最多 $2{(3n-6)}$。
    3. 但 $G$ 和 $\bar G$ 的邊合起來剛好是所有的點對，共 $\binom n2$ 條。比較兩邊，$n\ge11$ 時不可能。

    **詳解**　**(a)** 如果 $m\lt 3$，${3n-6}\ge3\gt m$，直接成立。$m\ge3$ 時，先處理連通的情況：每個面至少被 3 條邊圍住、每條邊最多碰到 2 個面，所以 $3f\le2m$；代進 Euler 公式 ${n-m+f}=2$，得 $2\le {n-m+\frac{2m}3}$，也就是 $m\le{3n-6}$。

    G 不連通時，在不同的連通分量之間加邊把它們連起來，仍然是簡單平面圖，邊只變多；加邊後的圖符合 $m'\le{3n-6}$，原本的 $m\le m'$ 也符合。∎

    **(b)** 反證：假設 G 和 $\bar G$ 都是平面圖。兩個的邊數加起來是 $\binom n2$，各自又不超過 $3n-6$：

    $$\begin{aligned}&\frac{n(n-1)}2=m+\bar m\le2(3n-6)\\&\Rightarrow\ n^2-13n+24\le0\end{aligned}$$

    （兩邊乘 2：${n^2-n}\le{12n-24}$，移項得 ${n^2-13n+24}\le0$。）

    $n=11$ 時 ${121-143+24}=2\gt 0$；這個二次式的對稱軸在 $n=6.5$，$n\ge11$ 之後只會越來越大，一直大於 0。所以 $n\ge11$ 時不可能兩個都是平面圖，$\bar G$ 不是平面圖。∎

    **另一種寫法**：把式子拆成 $(n-11)(n-2)+2$。$n\ge11$ 時 ${(n-11)}{(n-2)}\ge0$，整個式子至少是 2，一定大於 0。

<div class="vq" data-qid="v-100-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q4.** 同樣用 ${m\le3n-6}$：證明平面圖一定有度數不超過 5 的點，再判斷一個圖能不能是平面圖。

<div class="en-q" markdown="1">

Let ${G=(V,E)}$ be a simple planar graph with $n$ vertices and $m$ edges.

(a) Use the fact that ${m\le3n-6}$ for ${n\gt2}$ to show that $G$ has a vertex of degree at most 5.

(b) Is there a simple planar graph with 8 vertices and 19 edges? Justify your answer.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 反證：如果每個點度數都至少 6，度數加起來至少 $6n$；但度數加起來是 $2m$，最多 ${6n-12}$。(b) 直接代 ${3n-6}$。

    **詳解**　(a) ${n\le2}$ 時每個點度數最多 1，成立。${n\ge3}$：假設每個點度數都至少 6，握手定理 ${2m=\sum\deg\ge6n}$；但平面圖 ${m\le3n-6}$，所以 ${2m\le6n-12\lt6n}$，矛盾。所以至少有一個點度數不超過 5。

    (b) 不可能：${n=8}$ 時 ${3n-6=18}$，簡單平面圖最多 18 條邊，19 條超過了。

    **答案**：(a) 證明見詳解；(b) 不可能，最多只能有 18 條邊。

</div>

<div id="ex-105-q6"></div>

!!! example "105 Q6（15%）"
    <div class="en-q" markdown="1">

    6\. (15) The girth of a graph $G$ is the length of the shortest cycle in $G$. Let $G$ be a simple graph with $\nu$ vertices, $\epsilon$ edges, and girth $g$. It is known that if $G$ is planar, then $\epsilon\le\frac{g}{g-2}{(\nu-2)}$. Let $K_5$ be a complete graph with 5 vertices, and $K_{3,3}$ be a complete bipartite graph with 3 vertices in each partition. Draw $K_5$ and $K_{3,3}$, and show that they are not planar.

    </div>

    **這題在問什麼**　girth（圍長）$g$ 是圖裡最短的環的長度。題目直接給一個已知的結果：簡單平面圖如果有 $\nu$ 個點、$\epsilon$ 條邊、girth 是 $g$，就有 $\epsilon\le\frac{g}{g-2}{(\nu-2)}$（[10.3](#u10-3) 有推導）。$K_5$ 是 5 個點的完全圖（complete graph，每兩點都相連）；$K_{3,3}$ 是完全二分圖（complete bipartite graph）：兩邊各 3 個點，一邊的每個點都連到另一邊的每個點。要畫出 $K_5$ 和 $K_{3,3}$，再用這個不等式證明它們都不是平面圖。

    **怎麼解**

    1. 算每個圖的點數、邊數和 girth：$K_5$ 有三角形，$g=3$；$K_{3,3}$ 是二分圖、沒有奇數環（[10.2](#u10-2)），又有 4 個點的環，$g=4$。
    2. 代進不等式，算出平面圖最多能有幾條邊。
    3. 實際的邊數比上限多，所以不是平面圖（反證）。

    **詳解**　先照題目要求畫出兩個圖：

    <figure class="fig">
    <svg viewBox="0 0 360 196" role="img" aria-label="左邊是 K5：5 個點兩兩相連，10 條邊。右邊是 K3,3：上排 3 點、下排 3 點，上下兩兩相連，9 條邊。">
    <line class="ln" x1="100.5" y1="33.6" x2="146.1" y2="66.7"/>
    <line class="ln" x1="94" y1="38.4" x2="127.1" y2="140.3"/>
    <line class="ln" x1="86" y1="38.4" x2="52.9" y2="140.3"/>
    <line class="ln" x1="79.5" y1="33.6" x2="33.9" y2="66.7"/>
    <line class="ln" x1="152.6" y1="86.7" x2="135.2" y2="140.3"/>
    <line class="ln" x1="146.1" y1="82" x2="59.4" y2="145"/>
    <line class="ln" x1="143.6" y1="74.4" x2="36.4" y2="74.4"/>
    <line class="ln" x1="118.1" y1="152.6" x2="61.9" y2="152.6"/>
    <line class="ln" x1="120.6" y1="145" x2="33.9" y2="82"/>
    <line class="ln" x1="44.8" y1="140.3" x2="27.4" y2="86.7"/>
    <circle class="box" cx="90" cy="26" r="13"/>
    <text x="90" y="26" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="box" cx="156.6" cy="74.4" r="13"/>
    <text x="156.6" y="74.4" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <circle class="box" cx="131.1" cy="152.6" r="13"/>
    <text x="131.1" y="152.6" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="box" cx="48.9" cy="152.6" r="13"/>
    <text x="48.9" y="152.6" text-anchor="middle" dominant-baseline="central" class="k">4</text>
    <circle class="box" cx="23.4" cy="74.4" r="13"/>
    <text x="23.4" y="74.4" text-anchor="middle" dominant-baseline="central" class="k">5</text>
    <line class="ln" x1="216" y1="53" x2="216" y2="137"/>
    <line class="ln" x1="222.2" y1="51.4" x2="269.8" y2="138.6"/>
    <line class="ln" x1="225.6" y1="48.8" x2="326.4" y2="141.2"/>
    <line class="ln" x1="269.8" y1="51.4" x2="222.2" y2="138.6"/>
    <line class="ln" x1="276" y1="53" x2="276" y2="137"/>
    <line class="ln" x1="282.2" y1="51.4" x2="329.8" y2="138.6"/>
    <line class="ln" x1="326.4" y1="48.8" x2="225.6" y2="141.2"/>
    <line class="ln" x1="329.8" y1="51.4" x2="282.2" y2="138.6"/>
    <line class="ln" x1="336" y1="53" x2="336" y2="137"/>
    <circle class="fb" cx="216" cy="40" r="13"/>
    <text x="216" y="40" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
    <circle class="fb" cx="276" cy="40" r="13"/>
    <text x="276" y="40" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
    <circle class="fb" cx="336" cy="40" r="13"/>
    <text x="336" y="40" text-anchor="middle" dominant-baseline="central" class="k">a3</text>
    <circle class="fc" cx="216" cy="150" r="13"/>
    <text x="216" y="150" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
    <circle class="fc" cx="276" cy="150" r="13"/>
    <text x="276" y="150" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
    <circle class="fc" cx="336" cy="150" r="13"/>
    <text x="336" y="150" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
    <text x="90" y="186" text-anchor="middle" dominant-baseline="central" class="sm">K₅：5 點、10 邊</text>
    <text x="276" y="186" text-anchor="middle" dominant-baseline="central" class="sm">K₃,₃：6 點、9 邊</text>
    </svg>
    <figcaption>K₅ 和 K₃,₃：怎麼畫都一定有邊交叉，是最常拿來當例子的兩個「不是平面圖」的圖</figcaption>
    </figure>

    再用題目給的不等式反證：

    - **$K_5$**：最短的環是三角形，$g=3$。如果是平面圖，$\epsilon\le\frac31{(5-2)}=9$，但 $K_5$ 有 10 條邊，矛盾。
    - **$K_{3,3}$**：二分圖沒有奇數環，最短的環是 4，$g=4$。如果是平面圖，$\epsilon\le\frac42{(6-2)}=8$，但 $K_{3,3}$ 有 9 條邊，矛盾。∎

<div class="vq" data-qid="v-105-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q6.** 同樣用 girth 的不等式證明圖不是平面圖，換成 Petersen 圖。

<div class="en-q" markdown="1">

The girth of a graph $G$ is the length of the shortest cycle in $G$. It is known that if a simple graph $G$ with $\nu$ vertices, $\epsilon$ edges, and girth $g$ is planar, then ${\epsilon\le\frac{g}{g-2}(\nu-2)}$. The Petersen graph has 10 vertices, 15 edges, and girth 5. Show that the Petersen graph is not planar.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　代公式：${g=5}$ 時 ${\frac{g}{g-2}=\frac53}$，右邊比 15 小，不等式不成立，所以不是平面圖。

    **詳解**

    $$\frac{g}{g-2}(\nu-2)=\frac{5}{3}\times8=\frac{40}{3}\approx13.3$$

    ${\epsilon=15\gt\frac{40}3}$，違反平面圖一定要滿足的不等式，所以 Petersen 圖不是平面圖。

    只用 ${\epsilon\le3\nu-6}$ 證不出來：${3\times10-6=24\ge15}$，不等式成立，推不出任何東西。要用 girth 是 5（沒有三角形，也沒有四邊形）這個資訊，界線才夠緊。

    **答案**：${15\gt\frac{40}{3}}$，所以不是平面圖。

</div>

<div id="ex-101-q8"></div>

!!! example "101 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. (10%) A graph $G$ can be embedded in a plane if it can be drawn in the plane in such a way that no edges intersect. Similarly, a graph $G$ can be embedded in the surface of a sphere if it can be drawn in the surface in such a way that no edges intersect. Show that, for any graph $G$, $G$ can be embedded in a plane if and only if $G$ can be embedded in the surface of a sphere.

    </div>

    **這題在問什麼**　「嵌入（embed）平面」是能畫在平面上、邊不相交；「嵌入球面」是能畫在球的表面上、邊不相交。要證明：任何圖能嵌入平面，若且唯若（if and only if）能嵌入球面。若且唯若要證兩個方向：平面 → 球面，球面 → 平面。

    **怎麼解**

    1. 找一個「球面少一點」和「平面」之間的一對一、連續的對應：球極投影（stereographic projection）。
    2. 平面 → 球面：把平面上的畫法投影到球面上。
    3. 球面 → 平面：先在球面上找一個圖沒經過的點，讓它當投影的頂點 N，再投影到平面上。

    **詳解**　用**球極投影（stereographic projection）**：把球放在平面上，從球的最高點 N 往外照，球面上 N 以外的每一點，都對到平面上剛好一點；反過來也是。這個對應是一對一而且連續的，交不交叉不會改變。

    <figure class="fig">
    <svg viewBox="0 0 360 200" role="img" aria-label="球放在平面上，從最高點 N 拉直線：穿過球面上的 P 打到平面上的 P′；穿過靠近 N 的 Q 打到很遠的 Q′。">
    <line class="ax" x1="8" y1="170" x2="352" y2="170"/>
    <circle class="box" cx="130" cy="110" r="60"/>
    <line class="da" x1="130" y1="50" x2="214.1" y2="170"/>
    <line class="db" x1="130" y1="50" x2="338" y2="170"/>
    <circle class="dot" cx="130" cy="50" r="4.5"/>
    <circle class="ah-a" cx="186.4" cy="130.5" r="4.5"/>
    <circle class="ah-a" cx="214.1" cy="170" r="4.5"/>
    <circle class="ah-b" cx="182" cy="80" r="4.5"/>
    <circle class="ah-b" cx="338" cy="170" r="4.5"/>
    <text x="130" y="34" text-anchor="middle" dominant-baseline="central" class="sm">N</text>
    <text x="172" y="138" text-anchor="middle" dominant-baseline="central" class="ta">P</text>
    <text x="214" y="188" text-anchor="middle" dominant-baseline="central" class="ta">P′</text>
    <text x="186" y="64" text-anchor="middle" dominant-baseline="central" class="tb">Q</text>
    <text x="338" y="188" text-anchor="middle" dominant-baseline="central" class="tb">Q′</text>
    <text x="52" y="66" text-anchor="middle" dominant-baseline="central" class="sm">球面</text>
    <text x="40" y="186" text-anchor="middle" dominant-baseline="central" class="sm">平面</text>
    </svg>
    <figcaption>球極投影：球放在平面上，從最高點 N 拉直線穿過球面上的 P，打到平面上的 P′。球面上 N 以外的點和平面上的點一對一對應，越靠近 N 的點（Q）打得越遠</figcaption>
    </figure>

    - **平面 → 球面**：把平面上的畫法投影到球面上，邊還是不交叉。
    - **球面 → 平面**：圖在球面上只佔有限的線條，一定找得到一點不在任何點或邊上。把球轉一下，讓這一點當 N，再投影到平面上。∎

<div class="vq" data-qid="v-101-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q8.** 同樣用「平面和球面互相轉換」：證明任何一個面都可以畫成外面的面。

<div class="en-q" markdown="1">

Let $G$ be a graph drawn in the plane in such a way that no edges intersect, and let $F$ be any face of this drawing. Show that $G$ can be redrawn in the plane, again with no edges intersecting, so that $F$ becomes the unbounded face.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　用原題的工具：把平面上的圖投影到球面（立體投影），在球面上轉動球，讓 $F$ 裡面的一個點轉到北極，再從北極投影回平面。北極附近的區域，投影回平面以後就是外面無限大的那一塊。

    **詳解**

    1. 立體投影：球放在平面上，從北極 $N$ 畫直線穿過球面上的點 $P$、打到平面上，球面上 $N$ 以外的點和平面上的點一一對應。把平面上的圖照這個對應搬到球面上，邊還是不交叉。
    2. 在面 $F$ 裡面挑一個不在圖上的點 $Q$，轉動球，讓 $Q$ 轉到北極的位置。轉動不會讓邊交叉。
    3. 再從北極投影回平面。北極在 $F$ 裡面，$F$ 包含北極附近的整塊區域；投影回平面時，越靠近北極的點跑得越遠，所以 $F$ 變成外面那個無限大的面。

    **答案**：投影到球面，把 $F$ 裡的一點轉到北極，再投影回平面。

</div>

### 10.4 一筆畫：Euler 路徑與 Hamilton 環 {#u10-euler}

**一筆畫**：筆不離開紙，把圖上每一條邊剛好畫一次。圖論就是從這個問題開始的。

#### Königsberg 七橋

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="左邊是 Königsberg 的示意地圖：河把陸地分成北岸 C、南岸 B、島 A、東邊 D，共 7 座橋。右邊把陸地畫成點、橋畫成邊，A 的度數 5，B、C、D 都是 3。">
<rect class="rb" x="0" y="52" width="170" height="90"/>
<rect class="box" x="0" y="12" width="170" height="40"/>
<rect class="box" x="0" y="142" width="170" height="40"/>
<ellipse class="box" cx="62" cy="97" rx="36" ry="22"/>
<rect class="box" x="122" y="74" width="48" height="46"/>
<rect class="ft" x="41" y="52" width="8" height="24"/>
<rect class="ft" x="76" y="52" width="8" height="24"/>
<rect class="ft" x="41" y="118" width="8" height="24"/>
<rect class="ft" x="76" y="118" width="8" height="24"/>
<rect class="ft" x="142" y="52" width="8" height="22"/>
<rect class="ft" x="142" y="120" width="8" height="22"/>
<rect class="ft" x="98" y="93" width="24" height="8"/>
<text x="85" y="32" text-anchor="middle" dominant-baseline="central">C</text>
<text x="85" y="162" text-anchor="middle" dominant-baseline="central">B</text>
<text x="62" y="97" text-anchor="middle" dominant-baseline="central">A</text>
<text x="146" y="97" text-anchor="middle" dominant-baseline="central">D</text>
<line class="arw" x1="176" y1="97" x2="194" y2="97"/>
<polygon class="ah" points="202,97 194,101.4 194,92.6"/>
<path class="ln" d="M248.3,93.3 Q278.7,76.6 276.8,42"/>
<path class="ln" d="M235.2,86 Q233.3,51.4 263.7,34.7"/>
<path class="ln" d="M235.2,114 Q233.3,148.6 263.7,165.3"/>
<path class="ln" d="M248.3,106.7 Q278.7,123.4 276.8,158"/>
<line class="ln" x1="250" y1="100" x2="320" y2="100"/>
<line class="ln" x1="284.8" y1="38.9" x2="325.2" y2="89.1"/>
<line class="ln" x1="284.8" y1="161.1" x2="325.2" y2="110.9"/>
<circle class="fa" cx="276" cy="28" r="14"/>
<text x="276" y="28" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="fa" cx="236" cy="100" r="14"/>
<text x="236" y="100" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="fa" cx="334" cy="100" r="14"/>
<text x="334" y="100" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="fa" cx="276" cy="172" r="14"/>
<text x="276" y="172" text-anchor="middle" dominant-baseline="central">B</text>
<text x="212" y="100" text-anchor="middle" dominant-baseline="central" class="ta">5</text>
<text x="302" y="22" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="302" y="178" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="348" y="72" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
</svg>
<figcaption>Königsberg 七橋：每塊陸地當成一個點、每座橋當成一條邊（右）。度數是 5、3、3、3，四個都是奇數，所以不可能每座橋剛好走一次</figcaption>
</figure>

18 世紀的 Königsberg（現在是俄羅斯的加里寧格勒）有一條河穿過城市，河中有兩個島，島和兩岸之間一共有 7 座橋。居民想知道：能不能出門散步，**每座橋剛好走一次**？

Euler 在 1736 年把問題換成圖：每塊陸地當一個點、每座橋當一條邊（右圖）。每座橋剛好走一次，就是在這個圖上一筆畫完。他證明這做不到，而且理由只看度數：四個點的度數是 5、3、3、3，全部是奇數。下面說明為什麼。

#### Euler 路徑、Euler 迴路

- **Euler 路徑（Euler path）**：每條**邊**剛好走一次（點可以重複經過）。
- **Euler 迴路（Euler circuit）**：每條邊剛好走一次，而且最後回到起點。

**判斷方法**（圖要連通，孤立點不算）：

| 奇數度的點 | 結果 |
|---|---|
| 0 個 | 有 Euler 迴路，從哪一點出發都可以 |
| 2 個 | 沒有迴路，但有 Euler 路徑：從一個奇數度的點出發，停在另一個 |
| 4 個以上 | 一筆畫不完 |

奇數度的點一定是偶數個（握手定理），所以不會有 1 個、3 個的情形。

#### 為什麼：中途的點進一次、出一次

<figure class="fig">
<svg viewBox="0 0 360 186" role="img" aria-label="中途的點 v 有 4 條邊：第一次經過從左上進、右上出；第二次經過從左下進、右下出。">
<circle class="box" cx="66" cy="36" r="12"/>
<circle class="box" cx="294" cy="36" r="12"/>
<circle class="box" cx="66" cy="150" r="12"/>
<circle class="box" cx="294" cy="150" r="12"/>
<line class="arw-a" x1="77.7" y1="41.7" x2="155.8" y2="80.1"/>
<polygon class="ah-a" points="163.8,84.1 153.6,84.5 157.9,75.7"/>
<line class="arw-a" x1="195.3" y1="84.5" x2="273.4" y2="46.1"/>
<polygon class="ah-a" points="281.4,42.2 275.5,50.6 271.2,41.7"/>
<line class="arw-b" x1="77.6" y1="144.1" x2="155.9" y2="104.2"/>
<polygon class="ah-b" points="164,100.2 158.2,108.7 153.7,99.8"/>
<line class="arw-b" x1="195.2" y1="99.7" x2="273.5" y2="139.6"/>
<polygon class="ah-b" points="281.5,143.7 271.3,144 275.7,135.2"/>
<circle class="fk" cx="180" cy="92" r="16"/>
<text x="180" y="92" text-anchor="middle" dominant-baseline="central">v</text>
<text x="120" y="52" text-anchor="middle" dominant-baseline="central" class="sm ta">進</text>
<text x="240" y="52" text-anchor="middle" dominant-baseline="central" class="sm ta">出</text>
<text x="120" y="134" text-anchor="middle" dominant-baseline="central" class="sm tb">進</text>
<text x="240" y="134" text-anchor="middle" dominant-baseline="central" class="sm tb">出</text>
<text x="180" y="18" text-anchor="middle" dominant-baseline="central" class="sm ta">第 1 次經過</text>
<text x="180" y="176" text-anchor="middle" dominant-baseline="central" class="sm tb">第 2 次經過</text>
</svg>
<figcaption>走到中途的點 v：每經過一次，用掉一條進來的邊、一條出去的邊（同色的一對）。所以中途的點度數一定是偶數，只有起點、終點可以是奇數</figcaption>
</figure>

一筆畫的路線經過一個**中途的點**（不是起點也不是終點）時，一定是走一條邊進來、再走另一條邊出去，每經過一次用掉這個點的 2 條邊。每條邊都要剛好用一次，所以這個點的度數 ＝ 2 × 經過的次數，是**偶數**。

只有起點和終點例外：起點一開始只出去一條，終點最後只進來一條，所以它們可以是奇數。如果起點和終點是同一點（迴路），一開始出去的那條和最後進來的那條湊成一對，也是偶數。

所以奇數度的點只可能是起點和終點：Euler 路徑最多 2 個，Euler 迴路一個都不能有。Königsberg 有 4 個，畫不完。

#### 例子：房子圖

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="房子形狀的圖：A 左下、B 右下、C 右上、D 左上、E 是屋頂。邊上的數字是一筆畫的順序 A B C A D C E D B；點旁邊的數字是度數，A、B 是 3，C、D 是 4，E 是 2。">
<line class="la" x1="124" y1="190" x2="216" y2="190"/>
<line class="la" x1="230" y1="176" x2="230" y2="104"/>
<line class="la" x1="219.2" y1="99" x2="120.8" y2="181"/>
<line class="la" x1="110" y1="176" x2="110" y2="104"/>
<line class="la" x1="124" y1="90" x2="216" y2="90"/>
<line class="la" x1="220.1" y1="80.1" x2="179.9" y2="39.9"/>
<line class="la" x1="160.1" y1="39.9" x2="119.9" y2="80.1"/>
<line class="la" x1="120.8" y1="99" x2="219.2" y2="181"/>
<text x="170" y="190" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
<text x="230" y="140" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
<text x="196.4" y="118" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
<text x="110" y="140" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
<text x="170" y="90" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
<text x="200" y="60" text-anchor="middle" dominant-baseline="central" class="wt on">6</text>
<text x="140" y="60" text-anchor="middle" dominant-baseline="central" class="wt on">7</text>
<text x="143.6" y="118" text-anchor="middle" dominant-baseline="central" class="wt on">8</text>
<circle class="fa" cx="110" cy="190" r="14"/>
<text x="110" y="190" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="fa" cx="230" cy="190" r="14"/>
<text x="230" y="190" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="box" cx="230" cy="90" r="14"/>
<text x="230" y="90" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="110" cy="90" r="14"/>
<text x="110" y="90" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="box" cx="170" cy="30" r="14"/>
<text x="170" y="30" text-anchor="middle" dominant-baseline="central">E</text>
<text x="86" y="190" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="254" y="190" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
<text x="254" y="90" text-anchor="middle" dominant-baseline="central" class="tb">4</text>
<text x="86" y="90" text-anchor="middle" dominant-baseline="central" class="tb">4</text>
<text x="196" y="22" text-anchor="middle" dominant-baseline="central" class="tb">2</text>
<text x="306" y="124" text-anchor="middle" dominant-baseline="central" class="sm ta">奇數度：A、B</text>
<text x="306" y="146" text-anchor="middle" dominant-baseline="central" class="sm">從 A 畫到 B</text>
</svg>
<figcaption>點旁邊的數字是度數，邊上的數字是畫的順序：只有 A、B 是奇數度，從 A 出發 A→B→C→A→D→C→E→D→B，8 條邊各走一次，停在 B</figcaption>
</figure>

度數是 A 3、B 3、C 4、D 4、E 2，奇數度的只有 A、B 兩個，所以有 Euler 路徑，要從 A 出發、停在 B（或反過來）。照邊上的數字走一次就是一種畫法。從 C 出發試試看：最後一定會卡住，還剩邊沒畫到。

#### 反過來：度數都對，就一定畫得完

反過來也成立：**連通、奇數度的點 0 個，就有 Euler 迴路；剛好 2 個，就有 Euler 路徑**。考試直接引用就可以，想法是這樣：

<figure class="fig">
<svg viewBox="0 0 360 192" role="img" aria-label="兩個三角形在 C 接在一起：紅圈 A B C，藍圈 C D E。邊上的數字是接好之後的順序 A B C D E C A。">
<line class="la" x1="40" y1="58" x2="40" y2="130"/>
<line class="la" x1="52.9" y1="138.6" x2="147.1" y2="99.4"/>
<line class="lb" x1="172.9" y1="88.6" x2="267.1" y2="49.4"/>
<line class="lb" x1="280" y1="58" x2="280" y2="130"/>
<line class="lb" x1="267.1" y1="138.6" x2="172.9" y2="99.4"/>
<line class="la" x1="147.1" y1="88.6" x2="52.9" y2="49.4"/>
<text x="40" y="94" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
<text x="100" y="119" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
<text x="220" y="69" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
<text x="280" y="94" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
<text x="220" y="119" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
<text x="100" y="69" text-anchor="middle" dominant-baseline="central" class="wt on">6</text>
<circle class="box" cx="40" cy="44" r="14"/>
<text x="40" y="44" text-anchor="middle" dominant-baseline="central">A</text>
<circle class="box" cx="40" cy="144" r="14"/>
<text x="40" y="144" text-anchor="middle" dominant-baseline="central">B</text>
<circle class="fk" cx="160" cy="94" r="14"/>
<text x="160" y="94" text-anchor="middle" dominant-baseline="central">C</text>
<circle class="box" cx="280" cy="44" r="14"/>
<text x="280" y="44" text-anchor="middle" dominant-baseline="central">D</text>
<circle class="box" cx="280" cy="144" r="14"/>
<text x="280" y="144" text-anchor="middle" dominant-baseline="central">E</text>
<text x="82" y="98" text-anchor="middle" dominant-baseline="central" class="sm ta">紅圈</text>
<text x="238" y="98" text-anchor="middle" dominant-baseline="central" class="sm tb">藍圈</text>
<text x="180" y="180" text-anchor="middle" dominant-baseline="central" class="sm">接起來：A→B→C→D→E→C→A</text>
</svg>
<figcaption>全部偶數度時怎麼一筆畫完：先走出一圈（紅 A→B→C→A），C 還有沒走的邊，就從 C 再繞一圈（藍 C→D→E→C），把藍圈插進紅圈經過 C 的地方</figcaption>
</figure>

1. 從任一點出發隨便走，走過的邊不再走。每個點度數都是偶數，走進一個不是起點的點時，用掉的邊數是奇數，一定還剩一條可以出去，所以只會在起點停下來：走出一個圈（上圖紅圈 A→B→C→A）。
2. 如果還有邊沒走到，因為圖連通，圈上一定有某個點（上圖的 C）還有沒走過的邊。從那個點再走出一個圈（藍圈 C→D→E→C）。
3. 把新的圈插進舊的圈經過那個點的地方：A→B→**C→D→E→C**→A。重複到所有的邊都走過。

剛好 2 個奇數度的點時，先在這兩點之間加一條邊，全部變成偶數；找出迴路之後再把那條邊拿掉，就是從一個奇數度的點走到另一個的 Euler 路徑。

#### Hamilton 環

**Hamilton 環（Hamiltonian cycle）**：經過每個**點**剛好一次，再回到起點的環。不用回到起點的叫 Hamilton 路徑。

<figure class="fig">
<svg viewBox="0 0 360 200" role="img" aria-label="左邊是 Q3，紅色的 8 條邊是一個 Hamilton 環；右邊是 K2,3，沒有 Hamilton 環。">
<line class="la" x1="55" y1="156" x2="117" y2="156"/>
<line class="dash" x1="40" y1="141" x2="40" y2="79"/>
<line class="la" x1="52.3" y1="147.5" x2="79.7" y2="128.5"/>
<line class="dash" x1="132" y1="141" x2="132" y2="79"/>
<line class="la" x1="144.3" y1="147.5" x2="171.7" y2="128.5"/>
<line class="la" x1="55" y1="64" x2="117" y2="64"/>
<line class="la" x1="52.3" y1="55.5" x2="79.7" y2="36.5"/>
<line class="dash" x1="107" y1="120" x2="169" y2="120"/>
<line class="la" x1="92" y1="105" x2="92" y2="43"/>
<line class="la" x1="144.3" y1="55.5" x2="171.7" y2="36.5"/>
<line class="la" x1="184" y1="105" x2="184" y2="43"/>
<line class="dash" x1="107" y1="28" x2="169" y2="28"/>
<circle class="box" cx="40" cy="156" r="15"/>
<text x="40" y="156" text-anchor="middle" dominant-baseline="central" class="k">000</text>
<circle class="box" cx="132" cy="156" r="15"/>
<text x="132" y="156" text-anchor="middle" dominant-baseline="central" class="k">100</text>
<circle class="box" cx="40" cy="64" r="15"/>
<text x="40" y="64" text-anchor="middle" dominant-baseline="central" class="k">010</text>
<circle class="box" cx="132" cy="64" r="15"/>
<text x="132" y="64" text-anchor="middle" dominant-baseline="central" class="k">110</text>
<circle class="box" cx="92" cy="120" r="15"/>
<text x="92" y="120" text-anchor="middle" dominant-baseline="central" class="k">001</text>
<circle class="box" cx="184" cy="120" r="15"/>
<text x="184" y="120" text-anchor="middle" dominant-baseline="central" class="k">101</text>
<circle class="box" cx="92" cy="28" r="15"/>
<text x="92" y="28" text-anchor="middle" dominant-baseline="central" class="k">011</text>
<circle class="box" cx="184" cy="28" r="15"/>
<text x="184" y="28" text-anchor="middle" dominant-baseline="central" class="k">111</text>
<line class="ln" x1="258.4" y1="61.5" x2="237.6" y2="128.5"/>
<line class="ln" x1="265.6" y1="61.5" x2="286.4" y2="128.5"/>
<line class="ln" x1="270.1" y1="58.9" x2="335.9" y2="131.1"/>
<line class="ln" x1="309.8" y1="58.8" x2="242.2" y2="131.2"/>
<line class="ln" x1="314.4" y1="61.5" x2="293.6" y2="128.5"/>
<line class="ln" x1="321.3" y1="61.5" x2="340.7" y2="128.5"/>
<circle class="fb" cx="262" cy="50" r="12"/>
<text x="262" y="50" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
<circle class="fb" cx="318" cy="50" r="12"/>
<text x="318" y="50" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
<circle class="fc" cx="234" cy="140" r="12"/>
<text x="234" y="140" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
<circle class="fc" cx="290" cy="140" r="12"/>
<text x="290" y="140" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
<circle class="fc" cx="344" cy="140" r="12"/>
<text x="344" y="140" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
<text x="110" y="190" text-anchor="middle" dominant-baseline="central" class="sm tc">Q₃：有 Hamilton 環</text>
<text x="290" y="190" text-anchor="middle" dominant-baseline="central" class="sm ta">K₂,₃：沒有</text>
</svg>
<figcaption>左：Q₃ 的一個 Hamilton 環 000→001→011→010→110→111→101→100→000（紅），每個點剛好一次。右：K₂,₃ 是二分圖，環要藍綠輪流走，兩群點數得一樣多，2≠3，所以沒有</figcaption>
</figure>

跟 Euler 只差一個字（點、邊），難度卻差很多：Euler 看度數就能判斷，Hamilton 環**沒有簡單的判斷方法**（判斷有沒有是 NP-complete 問題）。題目通常這樣做：

- **證明有**：直接找出一個（左圖 $Q_3$ 照紅線走），或用下面的 Dirac 定理。
- **證明沒有**：找一個理由。例如二分圖的環一定藍綠交替，環上藍綠一樣多；$K_{2,3}$ 藍 2 個、綠 3 個，不可能每個點都經過（右圖）。

**Dirac 定理**：$n\ge3$ 個點的簡單圖，每個點的度數都 $\ge\frac n2$，就有 Hamilton 環。這只是充分條件：環 $C_n$ 每個點度數只有 2，也有 Hamilton 環（它自己就是）。

| 比較 | Euler 迴路 | Hamilton 環 |
|---|---|---|
| 剛好一次的是 | 每條邊 | 每個點 |
| 怎麼判斷 | 連通、度數全是偶數 | 沒有簡單的條件 |
| 常用定理 | 看度數（充要條件） | Dirac（只是充分條件） |

#### 換你試試

**T-13.** 下面各有 Euler 迴路、只有 Euler 路徑，還是都沒有？(a) $C_5$ (b) $K_4$ (c) $K_{2,4}$ (d) $P_4$

??? quiz "看答案"
    - **(a) 有迴路**：每個點度數 2。
    - **(b) 都沒有**：4 個點的度數都是 3，奇數度的點有 4 個。
    - **(c) 有迴路**：2 個點那群度數 4，4 個點那群度數 2，全部是偶數，而且連通。
    - **(d) 只有路徑**：兩端度數 1，奇數度的點剛好 2 個，從一端畫到另一端。

**T-14.** $Q_3$ 有 Euler 迴路嗎？有 Hamilton 環嗎？

??? quiz "看答案"
    **沒有 Euler 迴路**，連 Euler 路徑都沒有：8 個點度數都是 3，奇數度的點有 8 個。**有 Hamilton 環**：上面的圖 000→001→011→010→110→111→101→100→000。一個圖有沒有 Euler 迴路、有沒有 Hamilton 環，兩件事沒有關係。

### 10.5 觀念小考 {#u10-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 下面哪一個圖有 Euler 迴路？

1. $K_4$
2. $K_5$
3. $K_{3,3}$
4. 路徑 $P_4$

??? quiz "看解析"
    **B**。$K_5$ 每個點度數 4，全部是偶數，而且連通。$K_4$、$K_{3,3}$ 每個點度數 3（奇數）；$P_4$ 兩端度數 1，只有 Euler 路徑，沒有迴路。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** Königsberg 七橋問題：四塊陸地的度數是 5、3、3、3。為什麼不可能每座橋剛好走一次？

1. 橋太多了
2. 這個圖不連通
3. 有一塊陸地的度數是 5
4. 奇數度的點有 4 個，一筆畫最多只能有 2 個

??? quiz "看解析"
    **D**。只有起點和終點的度數可以是奇數，所以奇數度的點最多 2 個。度數 5 本身不是問題，問題是奇數度的點太多。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 完全二分圖 $K_{m,n}$ 什麼時候有 Euler 迴路？

1. $m$、$n$ 都是偶數
2. $m=n$
3. $m$、$n$ 都是奇數
4. $m+n$ 是偶數

??? quiz "看解析"
    **A**。$m$ 那一邊的點度數是 $n$，$n$ 那一邊的點度數是 $m$，兩個都要是偶數。C 的例子 $K_{3,3}$ 每個點度數 3，不行。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** Euler 迴路和 Hamilton 環差在哪？

1. 兩個是同一件事
2. Hamilton 要經過每一條邊
3. Euler 是每條邊剛好一次；Hamilton 是每個點剛好一次，而且沒有簡單的判斷條件
4. Hamilton 環只會出現在樹裡

??? quiz "看解析"
    **C**。Euler 看度數就能判斷；Hamilton 只有充分條件（例如 Dirac 定理）。D 剛好相反：樹沒有環，當然沒有 Hamilton 環。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 取一條最長的路徑 $v_0,v_1,\dots,v_k$。為什麼 $v_0$ 的鄰居一定都在這條路徑上？

1. 因為這個圖是樹
2. 如果有鄰居 $w$ 不在路徑上，$w,v_0,\dots,v_k$ 更長，跟「最長」矛盾
3. 因為 $v_0$ 的度數一定是 1
4. 因為最長的路徑一定是環

??? quiz "看解析"
    **B**。這一步不需要圖是樹，任何圖都成立（[101 Q4](#ex-101-q4) 就是用這個）。是樹的時候，再加上「鄰居在路徑上就會繞成環」，才推得出 $v_0$ 的度數是 1。

</div>

**W-1.** 圖的邊是 AB、AC、BC、BD、CD、CE、DE、DF、EF。能不能一筆畫（每條邊剛好一次）？能的話從哪裡開始、寫出一種畫法。

??? quiz "看參考答案"
    - **度數**：A 2、B 3、C 4、D 4、E 3、F 2。
    - **奇數度的點（B、E）**：剛好 2 個，圖又連通，所以有 Euler 路徑，沒有 Euler 迴路。
    - **畫法**：從 B 出發、到 E 結束，例如 B → A → C → B → D → C → E → D → F → E，9 條邊各一次。

    <figure class="fig">
    <svg viewBox="0 0 360 196" role="img" aria-label="W-1 的圖：邊 AB、AC、BC、BD、CD、CE、DE、DF、EF。度數 A 2、B 3、C 4、D 4、E 3、F 2；邊上的數字是一筆畫的順序 B A C B D C E D F E。">
    <line class="la" x1="104.4" y1="49.8" x2="47.6" y2="88.2"/>
    <line class="la" x1="47.6" y1="103.8" x2="104.4" y2="142.2"/>
    <line class="la" x1="116" y1="136" x2="116" y2="56"/>
    <line class="la" x1="130" y1="42" x2="212" y2="42"/>
    <line class="la" x1="216" y1="51.8" x2="126" y2="140.2"/>
    <line class="la" x1="130" y1="150" x2="212" y2="150"/>
    <line class="la" x1="226" y1="136" x2="226" y2="56"/>
    <line class="la" x1="238" y1="49.2" x2="304" y2="88.8"/>
    <line class="la" x1="304" y1="103.2" x2="238" y2="142.8"/>
    <text x="76" y="69" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="76" y="123" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
    <text x="116" y="96" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="171" y="42" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
    <text x="171" y="96" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
    <text x="171" y="150" text-anchor="middle" dominant-baseline="central" class="wt on">6</text>
    <text x="226" y="96" text-anchor="middle" dominant-baseline="central" class="wt on">7</text>
    <text x="271" y="69" text-anchor="middle" dominant-baseline="central" class="wt on">8</text>
    <text x="271" y="123" text-anchor="middle" dominant-baseline="central" class="wt on">9</text>
    <circle class="box" cx="36" cy="96" r="14"/>
    <text x="36" y="96" text-anchor="middle" dominant-baseline="central">A</text>
    <circle class="fa" cx="116" cy="42" r="14"/>
    <text x="116" y="42" text-anchor="middle" dominant-baseline="central">B</text>
    <circle class="box" cx="116" cy="150" r="14"/>
    <text x="116" y="150" text-anchor="middle" dominant-baseline="central">C</text>
    <circle class="box" cx="226" cy="42" r="14"/>
    <text x="226" y="42" text-anchor="middle" dominant-baseline="central">D</text>
    <circle class="fa" cx="226" cy="150" r="14"/>
    <text x="226" y="150" text-anchor="middle" dominant-baseline="central">E</text>
    <circle class="box" cx="316" cy="96" r="14"/>
    <text x="316" y="96" text-anchor="middle" dominant-baseline="central">F</text>
    <text x="12" y="96" text-anchor="middle" dominant-baseline="central" class="tb">2</text>
    <text x="116" y="14" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
    <text x="116" y="182" text-anchor="middle" dominant-baseline="central" class="tb">4</text>
    <text x="226" y="14" text-anchor="middle" dominant-baseline="central" class="tb">4</text>
    <text x="226" y="182" text-anchor="middle" dominant-baseline="central" class="ta">3</text>
    <text x="342" y="96" text-anchor="middle" dominant-baseline="central" class="tb">2</text>
    </svg>
    <figcaption>點旁邊是度數：只有 B、E 是奇數。邊上的數字是一種畫法的順序 B→A→C→B→D→C→E→D→F→E</figcaption>
    </figure>

    我用程式檢查過這條路線，9 條邊剛好都用到一次。

**W-2.** 6 個點、每個點度數至少 3 的簡單圖，一定有 Hamilton 環嗎？用 $K_{3,3}$ 驗證，並找出一個 Hamilton 環。

??? quiz "看參考答案"
    **一定有**：$n=6$，每個點度數 $\ge3=\frac n2$，符合 Dirac 定理。

    $K_{3,3}$ 的兩群是 $\{a_1,a_2,a_3\}$、$\{b_1,b_2,b_3\}$，每個點度數 3。一個 Hamilton 環：

    $$a_1\to b_1\to a_2\to b_2\to a_3\to b_3\to a_1$$

    6 個點各一次、相鄰的都在不同群（都有邊）。注意 $K_{3,3}$ 每個點度數 3 是奇數，**沒有** Euler 迴路，兩件事沒有關係。

    <figure class="fig">
    <svg viewBox="0 0 360 184" role="img" aria-label="K3,3：上排 a1、a2、a3，下排 b1、b2、b3。紅色的 6 條邊是 Hamilton 環 a1 b1 a2 b2 a3 b3 a1，其他 3 條是虛線。">
    <line class="la" x1="60" y1="50" x2="60" y2="136"/>
    <line class="dash" x1="70.1" y1="45.6" x2="169.9" y2="140.4"/>
    <line class="la" x1="72.6" y1="42" x2="287.4" y2="144"/>
    <line class="la" x1="169.9" y1="45.6" x2="70.1" y2="140.4"/>
    <line class="la" x1="180" y1="50" x2="180" y2="136"/>
    <line class="dash" x1="190.1" y1="45.6" x2="289.9" y2="140.4"/>
    <line class="dash" x1="287.4" y1="42" x2="72.6" y2="144"/>
    <line class="la" x1="289.9" y1="45.6" x2="190.1" y2="140.4"/>
    <line class="la" x1="300" y1="50" x2="300" y2="136"/>
    <text x="60" y="70.2" text-anchor="middle" dominant-baseline="central" class="wt on">1</text>
    <text x="252" y="127.2" text-anchor="middle" dominant-baseline="central" class="wt on">6</text>
    <text x="96" y="115.8" text-anchor="middle" dominant-baseline="central" class="wt on">2</text>
    <text x="180" y="70.2" text-anchor="middle" dominant-baseline="central" class="wt on">3</text>
    <text x="216" y="115.8" text-anchor="middle" dominant-baseline="central" class="wt on">4</text>
    <text x="300" y="70.2" text-anchor="middle" dominant-baseline="central" class="wt on">5</text>
    <circle class="fb" cx="60" cy="36" r="14"/>
    <text x="60" y="36" text-anchor="middle" dominant-baseline="central" class="k">a1</text>
    <circle class="fb" cx="180" cy="36" r="14"/>
    <text x="180" y="36" text-anchor="middle" dominant-baseline="central" class="k">a2</text>
    <circle class="fb" cx="300" cy="36" r="14"/>
    <text x="300" y="36" text-anchor="middle" dominant-baseline="central" class="k">a3</text>
    <circle class="fc" cx="60" cy="150" r="14"/>
    <text x="60" y="150" text-anchor="middle" dominant-baseline="central" class="k">b1</text>
    <circle class="fc" cx="180" cy="150" r="14"/>
    <text x="180" y="150" text-anchor="middle" dominant-baseline="central" class="k">b2</text>
    <circle class="fc" cx="300" cy="150" r="14"/>
    <text x="300" y="150" text-anchor="middle" dominant-baseline="central" class="k">b3</text>
    </svg>
    <figcaption>K₃,₃ 的一個 Hamilton 環（紅）：a1→b1→a2→b2→a3→b3→a1，邊上的數字是順序；虛線是沒用到的 3 條邊</figcaption>
    </figure>

### 10.6 考古題變化題 {#u10-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [100 Q6](#ex-100-q6)・延伸）一棵樹有 3 個度數 3 的點、2 個度數 2 的點，其他的點度數都是 1。這棵樹一共有幾個點？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明「至少 2 個葉子」；這題用同樣的工具（握手定理＋樹的邊數）把葉子數精確算出來。
    - **設葉子有 $L$ 個**：點數 $n=3+2+L=5+L$，邊數 $n-1=4+L$。
    - **握手定理**：度數和 ＝ 2 × 邊數：$3\times3+2\times2+L=2(4+L)$，即 $13+L=8+2L$，$L=5$。
    - **答案**：$n=5+5=$ **10** 個點。
    - **一般公式**：葉子數 $=2+\sum_{k\ge3}(k-2)\,n_k$（$n_k$ 是度數 $k$ 的點數）。這題 $2+1\times3=5$，對得上。度數 2 的點不影響葉子數。推法跟上面一樣：點數 $n=L+n_2+\sum_{k\ge3}n_k$，握手定理寫成

        $$L+2n_2+\sum_{k\ge3}k\,n_k=2(n-1)$$

        把 $n$ 代進去，$n_2$ 兩邊消掉，整理就得到這個式子。

    <figure class="fig">
    <svg viewBox="0 0 360 160" role="img" aria-label="一棵 10 個點的樹：中間一排 5 個點度數依序 3、2、3、2、3，另外 5 片葉子。">
    <line class="ln" x1="50.6" y1="69.6" x2="31.4" y2="48.4"/>
    <line class="ln" x1="50.6" y1="90.4" x2="31.4" y2="111.6"/>
    <line class="ln" x1="74" y1="80" x2="106" y2="80"/>
    <line class="ln" x1="134" y1="80" x2="166" y2="80"/>
    <line class="ln" x1="180" y1="94" x2="180" y2="122"/>
    <line class="ln" x1="194" y1="80" x2="226" y2="80"/>
    <line class="ln" x1="254" y1="80" x2="286" y2="80"/>
    <line class="ln" x1="309.4" y1="69.6" x2="328.6" y2="48.4"/>
    <line class="ln" x1="309.4" y1="90.4" x2="328.6" y2="111.6"/>
    <circle class="fb" cx="60" cy="80" r="14"/>
    <text x="60" y="80" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="box" cx="120" cy="80" r="14"/>
    <text x="120" y="80" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <circle class="fb" cx="180" cy="80" r="14"/>
    <text x="180" y="80" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="box" cx="240" cy="80" r="14"/>
    <text x="240" y="80" text-anchor="middle" dominant-baseline="central" class="k">2</text>
    <circle class="fb" cx="300" cy="80" r="14"/>
    <text x="300" y="80" text-anchor="middle" dominant-baseline="central" class="k">3</text>
    <circle class="fc" cx="22" cy="38" r="14"/>
    <text x="22" y="38" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="fc" cx="22" cy="122" r="14"/>
    <text x="22" y="122" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="fc" cx="180" cy="136" r="14"/>
    <text x="180" y="136" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="fc" cx="338" cy="38" r="14"/>
    <text x="338" y="38" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    <circle class="fc" cx="338" cy="122" r="14"/>
    <text x="338" y="122" text-anchor="middle" dominant-baseline="central" class="k">1</text>
    </svg>
    <figcaption>照題目的度數畫得出來（圓圈裡是度數）：度數 3 的點 3 個（藍）、度數 2 的點 2 個，葉子（綠）剛好 5 片，共 10 個點、9 條邊</figcaption>
    </figure>

    我用程式依這組度數真的建出一棵樹（10 個點、9 條邊），度數跟題目一樣。


**考古變化 2.**（改自 [101 Q4](#ex-101-q4)・延伸）簡單圖 $G$ 的最小度數 $\delta\ge k\ge2$。證明 $G$ 有一個長度至少 $k+1$ 的環。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明有長度 $\ge k$ 的**路徑**；這題用同一條最長路徑，再多走一步把它接成**環**。
    - **取最長路徑** $v_0,v_1,\dots,v_\ell$。跟原題一樣，$v_0$ 的鄰居全部都在這條路徑上（不然可以接在前面變得更長）。
    - **最遠的鄰居**：$v_0$ 至少有 $k$ 個鄰居，都在 $\{v_1,\dots,v_\ell\}$ 裡，所以裡面編號最大的那個 $v_j$ 滿足 $j\ge k$。
    - **接成環**：$v_0,v_1,\dots,v_j$ 再走邊 $v_jv_0$ 回到 $v_0$，是一個環，長度 $j+1\ge k+1$。（$k\ge2$ 保證 $j\ge2$，環至少 3 個點，是真正的環。）∎

    我用程式隨機產生 300 個最小度數至少 2 的圖，找出最長的環，每一個都符合。


**考古變化 3.**（改自 [104 Q6](#ex-104-q6)・改條件）簡單圖 $G$ 有 $n\ge2$ 個點、$m$ 條邊。證明：如果 $m\gt \binom{n-1}{2}$，$G$ 一定連通。再說明 $m=\binom{n-1}{2}$ 時為什麼不一定。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題用「度數和」當條件；這題改用「邊數」，一樣用反證法：不連通時邊數最多能有多少。
    - **反證**：假設 $G$ 不連通，把點分成兩群：一個連通分量（$a$ 個點）和其他的點（$b$ 個點），$a+b=n$、$a,b\ge1$。兩群之間沒有邊，所以 $m\le\binom a2+\binom b2$。
    - **$\binom a2+\binom b2$ 最大是多少**：$a,b$ 越不平均越大，最大是 $a=n-1$、$b=1$（或反過來）：$\binom{n-1}{2}+0$。
        - 理由：$\binom a2+\binom b2=\frac{a^2+b^2-n}{2}$，$a+b$ 固定時 $a^2+b^2$ 在兩端最大。
    - **矛盾**：$m\le\binom{n-1}{2}$，跟 $m\gt \binom{n-1}{2}$ 矛盾，所以 $G$ 連通。∎
    - **剛好等於時不一定**：$K_{n-1}$ 加上一個孤立點，邊數剛好 $\binom{n-1}{2}$，但不連通。

    我用程式把 $n\le6$ 的所有簡單圖都檢查過，邊數超過 $\binom{n-1}{2}$ 的都連通。


**考古變化 4.**（改自 [101 Q3](#ex-101-q3)・反過來問）原題證明了「簡單圖至少 2 個點時，一定有兩個點度數相同」。如果允許兩點之間有很多條邊（多重圖，但沒有 loop），還成立嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的證明用到「度數最多 $n-1$」和「0 和 $n-1$ 不會同時出現」，兩件事都靠「兩點之間最多一條邊」。拿掉這個條件，證明就斷了。
    - **反例**：3 個點 a、b、c。a–b 一條邊，b–c 兩條邊。度數：a 是 1、b 是 3、c 是 2，三個都不一樣。
    - **答案**：**不成立**。
    - **哪一步壞掉**：b 有 3 條邊，但只有 2 個鄰居，度數超過了 $n-1=2$，可能的度數不再只有 $n$ 種。


**考古變化 5.**（改自 [106 Q4](#ex-106-q4)・換圖）下面哪些是二分圖？(a) $C_6$ (b) $C_7$ (c) $K_{2,3}$ (d) $Q_3$ 拿掉一個點 (e) Petersen 圖

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明「二分圖 ⇔ 沒有奇數環」；這題拿這個定理去判斷具體的圖：找到奇數環就不是，找到分法就是。
    - **(a) 是**：偶數長度的環，點輪流塗兩色就好。
    - **(b) 不是**：本身就是長度 7 的奇數環。
    - **(c) 是**：本來就分成 2 個點和 3 個點兩群。
    - **(d) 是**：$Q_3$ 是二分圖（1 的個數奇偶分群，原題 (a)），拿掉點不會產生新的環，還是二分圖。
    - **(e) 不是**：外圈就是一個長度 5 的環。
    - **答案**：(a)、(c)、(d) 是二分圖。

    <figure class="fig">
    <svg viewBox="0 0 360 300" role="img" aria-label="五個小圖：(a) 6 點的環塗藍綠相間；(b) 7 點的環，最後一條邊兩端同色；(c) K2,3；(d) Q3 拿掉 000；(e) Petersen 圖，外圈 5 點的環標紅。">
    <line class="ln" x1="66.9" y1="20" x2="87.7" y2="32"/>
    <line class="ln" x1="94.6" y1="44" x2="94.6" y2="68"/>
    <line class="ln" x1="87.7" y1="80" x2="66.9" y2="92"/>
    <line class="ln" x1="53.1" y1="92" x2="32.3" y2="80"/>
    <line class="ln" x1="25.4" y1="68" x2="25.4" y2="44"/>
    <line class="ln" x1="32.3" y1="32" x2="53.1" y2="20"/>
    <circle class="fb" cx="60" cy="16" r="8"/>
    <circle class="fc" cx="94.6" cy="36" r="8"/>
    <circle class="fb" cx="94.6" cy="76" r="8"/>
    <circle class="fc" cx="60" cy="96" r="8"/>
    <circle class="fb" cx="25.4" cy="76" r="8"/>
    <circle class="fc" cx="25.4" cy="36" r="8"/>
    <line class="ln" x1="187.2" y1="19.5" x2="204.1" y2="27.6"/>
    <line class="ln" x1="213.1" y1="38.9" x2="217.2" y2="57.1"/>
    <line class="ln" x1="214" y1="71.2" x2="202.3" y2="85.8"/>
    <line class="ln" x1="189.4" y1="92" x2="170.6" y2="92"/>
    <line class="ln" x1="157.7" y1="85.8" x2="146" y2="71.2"/>
    <line class="ln" x1="142.8" y1="57.1" x2="146.9" y2="38.9"/>
    <line class="la" x1="155.9" y1="27.6" x2="172.8" y2="19.5"/>
    <circle class="fb" cx="180" cy="16" r="8"/>
    <circle class="fc" cx="211.3" cy="31.1" r="8"/>
    <circle class="fb" cx="219" cy="64.9" r="8"/>
    <circle class="fc" cx="197.4" cy="92" r="8"/>
    <circle class="fb" cx="162.6" cy="92" r="8"/>
    <circle class="fc" cx="141" cy="64.9" r="8"/>
    <circle class="fb" cx="148.7" cy="31.1" r="8"/>
    <line class="ln" x1="275.8" y1="29.7" x2="260.2" y2="84.3"/>
    <line class="ln" x1="280.4" y1="29.6" x2="297.6" y2="84.4"/>
    <line class="ln" x1="283.4" y1="27.9" x2="336.6" y2="86.1"/>
    <line class="ln" x1="316.6" y1="27.9" x2="263.4" y2="86.1"/>
    <line class="ln" x1="319.6" y1="29.6" x2="302.4" y2="84.4"/>
    <line class="ln" x1="324.2" y1="29.7" x2="339.8" y2="84.3"/>
    <circle class="fb" cx="278" cy="22" r="8"/>
    <circle class="fb" cx="322" cy="22" r="8"/>
    <circle class="fc" cx="258" cy="92" r="8"/>
    <circle class="fc" cx="300" cy="92" r="8"/>
    <circle class="fc" cx="342" cy="92" r="8"/>
    <line class="dash" x1="36" y1="248" x2="100" y2="248"/>
    <line class="dash" x1="28" y1="240" x2="28" y2="176"/>
    <line class="dash" x1="34.4" y1="243.2" x2="61.6" y2="222.8"/>
    <line class="ln" x1="108" y1="240" x2="108" y2="176"/>
    <line class="ln" x1="114.4" y1="243.2" x2="141.6" y2="222.8"/>
    <line class="ln" x1="36" y1="168" x2="100" y2="168"/>
    <line class="ln" x1="34.4" y1="163.2" x2="61.6" y2="142.8"/>
    <line class="ln" x1="76" y1="218" x2="140" y2="218"/>
    <line class="ln" x1="68" y1="210" x2="68" y2="146"/>
    <line class="ln" x1="114.4" y1="163.2" x2="141.6" y2="142.8"/>
    <line class="ln" x1="148" y1="210" x2="148" y2="146"/>
    <line class="ln" x1="76" y1="138" x2="140" y2="138"/>
    <circle class="dash" cx="28" cy="248" r="8"/>
    <circle class="fc" cx="108" cy="248" r="8"/>
    <circle class="fc" cx="28" cy="168" r="8"/>
    <circle class="fb" cx="108" cy="168" r="8"/>
    <circle class="fc" cx="68" cy="218" r="8"/>
    <circle class="fb" cx="148" cy="218" r="8"/>
    <circle class="fb" cx="68" cy="138" r="8"/>
    <circle class="fc" cx="148" cy="138" r="8"/>
    <line class="la" x1="275.3" y1="149.8" x2="318" y2="180.9"/>
    <line class="la" x1="321.3" y1="190.9" x2="304.9" y2="241.1"/>
    <line class="la" x1="296.4" y1="247.3" x2="243.6" y2="247.3"/>
    <line class="la" x1="235.1" y1="241.1" x2="218.7" y2="190.9"/>
    <line class="la" x1="222" y1="180.9" x2="264.7" y2="149.8"/>
    <line class="ln" x1="270" y1="152.5" x2="270" y2="169.5"/>
    <line class="ln" x1="317.1" y1="186.7" x2="300.9" y2="192"/>
    <line class="ln" x1="299.1" y1="242" x2="289.1" y2="228.3"/>
    <line class="ln" x1="240.9" y1="242" x2="250.9" y2="228.3"/>
    <line class="ln" x1="222.9" y1="186.7" x2="239.1" y2="192"/>
    <line class="ln" x1="272" y1="182.2" x2="283.3" y2="216.9"/>
    <line class="ln" x1="289.5" y1="197.8" x2="260" y2="219.2"/>
    <line class="ln" x1="280" y1="219.2" x2="250.5" y2="197.8"/>
    <line class="ln" x1="256.7" y1="216.9" x2="268" y2="182.2"/>
    <line class="ln" x1="251.8" y1="194" x2="288.2" y2="194"/>
    <circle class="box" cx="270" cy="146" r="6.5"/>
    <circle class="box" cx="323.3" cy="184.7" r="6.5"/>
    <circle class="box" cx="302.9" cy="247.3" r="6.5"/>
    <circle class="box" cx="237.1" cy="247.3" r="6.5"/>
    <circle class="box" cx="216.7" cy="184.7" r="6.5"/>
    <circle class="box" cx="270" cy="176" r="6.5"/>
    <circle class="box" cx="294.7" cy="194" r="6.5"/>
    <circle class="box" cx="285.3" cy="223" r="6.5"/>
    <circle class="box" cx="254.7" cy="223" r="6.5"/>
    <circle class="box" cx="245.3" cy="194" r="6.5"/>
    <text x="60" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">(a) 是</text>
    <text x="180" y="120" text-anchor="middle" dominant-baseline="central" class="sm ta">(b) 不是</text>
    <text x="300" y="120" text-anchor="middle" dominant-baseline="central" class="sm tc">(c) 是</text>
    <text x="90" y="284" text-anchor="middle" dominant-baseline="central" class="sm tc">(d) 是</text>
    <text x="270" y="284" text-anchor="middle" dominant-baseline="central" class="sm ta">(e) 不是</text>
    </svg>
    <figcaption>(a) C₆、(c) K₂,₃、(d) Q₃ 拿掉 000（虛線）都能塗成藍綠相間；(b) C₇ 本身是奇數環，(e) Petersen 圖的外圈是長度 5 的環（紅），都不是二分圖</figcaption>
    </figure>

    我用程式對每個圖做兩色塗色（BFS），結果一樣。


**考古變化 6.**（改自 [100 Q4](#ex-100-q4)・改條件）(a) 證明：簡單平面圖如果**沒有三角形**、點數 $n\ge3$，則邊數 $m\le2n-4$。(b) 用 (a) 證明 $K_{3,3}$ 不是平面圖。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 $m\le3n-6$（每個面至少 3 條邊）；沒有三角形時，每個面至少 4 條邊，界線更緊。
    - **(a)**：先假設連通、$m\ge3$（$m\lt 3$ 時 $2n-4\ge2\gt m$ 直接成立）。沒有三角形，每個面至少被 4 條邊圍住；每條邊最多碰到 2 個面，所以 $4f\le2m$，$f\le\frac m2$。代進 Euler 公式 $n-m+f=2$：$2\le n-m+\frac m2$，得 $m\le2n-4$。不連通時，在分量之間加邊（不會產生三角形，也還是平面圖）再套用，原本的邊數更少。∎
    - **(b)**：$K_{3,3}$ 是二分圖，沒有奇數環，當然沒有三角形；$n=6$、$m=9$。如果是平面圖，$9\le2\times6-4=8$，矛盾。∎


**考古變化 7.**（改自 [105 Q6](#ex-105-q6)・換圖）用原題的不等式 $\epsilon\le\frac{g}{g-2}(\nu-2)$ 證明 Petersen 圖不是平面圖。（Petersen 圖：外圈 5 個點連成五邊形，內圈 5 個點連成五角星，內外對應的點相連。）

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 $K_5$、$K_{3,3}$ 的 girth 一看就知道；Petersen 圖要自己說明最短的環是 5。
    - **點和邊**：$\nu=10$；外圈 5 條、內圈 5 條、內外 5 條，$\epsilon=15$。
    - **girth 是 5**：外圈本身就是長度 5 的環。沒有更短的：內外圈各自沒有長度 3、4 的環；要用到內外連線的環，至少要走兩條連線，再加上內圈、外圈各至少一段，算下來長度至少 5。
    - **代進不等式**：如果是平面圖，$\epsilon\le\frac{5}{3}(10-2)=\frac{40}{3}\approx13.3$，但 $\epsilon=15$，矛盾。∎

    <figure class="fig">
    <svg viewBox="0 0 360 210" role="img" aria-label="Petersen 圖：外圈 5 個點連成五邊形（紅），內圈 5 個點連成五角星，內外對應的點相連。">
    <line class="la" x1="188.1" y1="25.9" x2="255.6" y2="74.9"/>
    <line class="la" x1="260.6" y1="90.3" x2="234.8" y2="169.7"/>
    <line class="la" x1="221.7" y1="179.2" x2="138.3" y2="179.2"/>
    <line class="la" x1="125.2" y1="169.7" x2="99.4" y2="90.3"/>
    <line class="la" x1="104.4" y1="74.9" x2="171.9" y2="25.9"/>
    <line class="ln" x1="180" y1="30" x2="180" y2="56"/>
    <line class="ln" x1="254.2" y1="83.9" x2="229.5" y2="91.9"/>
    <line class="ln" x1="225.8" y1="171.1" x2="210.6" y2="150.1"/>
    <line class="ln" x1="134.2" y1="171.1" x2="149.4" y2="150.1"/>
    <line class="ln" x1="105.8" y1="83.9" x2="130.5" y2="91.9"/>
    <line class="ln" x1="183.1" y1="75.5" x2="201.6" y2="132.5"/>
    <line class="ln" x1="211.9" y1="100.9" x2="163.4" y2="136.1"/>
    <line class="ln" x1="196.6" y1="136.1" x2="148.1" y2="100.9"/>
    <line class="ln" x1="158.4" y1="132.5" x2="176.9" y2="75.5"/>
    <line class="ln" x1="150.1" y1="95" x2="209.9" y2="95"/>
    <circle class="box" cx="180" cy="20" r="10"/>
    <circle class="box" cx="263.7" cy="80.8" r="10"/>
    <circle class="box" cx="231.7" cy="179.2" r="10"/>
    <circle class="box" cx="128.3" cy="179.2" r="10"/>
    <circle class="box" cx="96.3" cy="80.8" r="10"/>
    <circle class="box" cx="180" cy="66" r="10"/>
    <circle class="box" cx="219.9" cy="95" r="10"/>
    <circle class="box" cx="204.7" cy="142" r="10"/>
    <circle class="box" cx="155.3" cy="142" r="10"/>
    <circle class="box" cx="140.1" cy="95" r="10"/>
    </svg>
    <figcaption>Petersen 圖：外圈五邊形（紅）、內圈五角星，內外對應的點相連，10 個點、15 條邊。最短的環長度是 5，例如外圈</figcaption>
    </figure>

    我用程式算過 Petersen 圖的 girth 是 5、邊數 15。

### 單元 10 小考 {#u10-quiz}

<div class="mcq" data-ans="3" markdown="1">

**10-1.** 一棵樹有 10 個點，有幾條邊？

1. 10
2. 11
3. 9
4. 不一定

??? quiz "看解析"
    **C. 9**。樹有 n 個點就剛好 $n-1$ 條邊。少一條就不連通，多一條就會有環。

</div>

<div class="mcq" data-ans="2" markdown="1">

**10-2.** $K_{4,6}$ 有幾條邊？

1. 10
2. 24
3. 45
4. 12

??? quiz "看解析"
    **B. 24**。一群 4 個點、一群 6 個點，不同群的每兩點都有邊：$4\times6=24$。45 是 $K_{10}$ 的邊數 $\binom{10}2$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**10-3.** 下面哪一個是二分圖？

1. $K_3$（三角形）
2. $C_5$（5 個點的環）
3. $C_6$（6 個點的環）
4. $K_4$

??? quiz "看解析"
    **C**。二分圖 ⇔ 沒有奇數長度的環。$C_6$ 是偶數環，塗色時一路交替就塗得完。$K_3$、$C_5$ 本身就是奇數環，$K_4$ 裡有三角形。

</div>

<div class="mcq" data-ans="4" markdown="1">

**10-4.** 一個連通的平面圖有 6 個點、10 條邊，畫成平面圖時有幾個面？

1. 4
2. 5
3. 16
4. 6

??? quiz "看解析"
    **D. 6**。Euler 公式 $v-e+f=2$：$6-10+f=2$，$f=6$。別忘了外面那一塊也算一個面。

</div>

<div class="mcq" data-ans="2" markdown="1">

**10-5.** $K_6$ 是平面圖嗎？

1. 是，因為 $K_4$ 是平面圖
2. 不是，因為 15 條邊超過 $3v-6=12$
3. 是，因為 15 ≤ 3 × 6
4. 不一定，要畫畫看

??? quiz "看解析"
    **B**。$K_6$ 有 $\binom62=15$ 條邊，但 6 個點的簡單平面圖最多 $3\times6-6=12$ 條，所以不是平面圖。（$K_6$ 裡面也含有 $K_5$。）

</div>

**10-6.** 證明：任何圖中，度數是奇數的點一定有偶數個。

??? quiz "看參考答案"
    由握手定理，$\sum\deg(v)=2|E|$ 是偶數。把點分成度數偶數的、度數奇數的兩群：偶數那群的度數總和是偶數，所以奇數那群的度數總和 ＝ 偶數 − 偶數 ＝ 偶數。一堆奇數加起來是偶數，個數一定是偶數。∎

**10-7.** 簡單圖有 n 個點，每個點的度數都至少 $\frac n2$。證明 G 連通。

??? quiz "看參考答案"
    任兩點 x、y 的度數和至少 $\frac n2+\frac n2=n$，比 $n-1$ 大，套 [104 Q6](#ex-104-q6) 的結論就連通。

    也可以直接證：如果 x、y 不相鄰，它們各自至少有 $\frac n2$ 個鄰居，都在其他 $n-2$ 個點裡。$\frac n2+\frac n2=n\gt n-2$，由鴿籠一定有共同的鄰居，x、y 之間有長度 2 的路徑。∎

**10-8.** 說明 $K_{3,3}$ 為什麼要用 $e\le2v-4$，而不能用 $e\le3v-6$ 判斷它不是平面圖。

??? quiz "看參考答案"
    $K_{3,3}$ 有 6 個點、9 條邊。$3v-6=12\ge9$，沒有超過，**判斷不出來**（這個條件只是必要條件）。但 $K_{3,3}$ 是二分圖，沒有三角形，每個面至少被 4 條邊圍住，可以用比較嚴格的 $e\le2v-4=8$。$9\gt 8$，所以不是平面圖。

## 單元 11：群、環、體入門 {#u11}

!!! key "一句話重點"
    102、103、104、107 年都考過（107 年一份考卷 40%），111–115 年沒考。題目幾乎都繞著同幾個東西：$\mathbb Z_n$ 的加法、$\mathbb Z_n^*$ 的乘法、生成元、元素的 order、Euler 函數 $\varphi$、Euler 定理。這些搞懂，大部分分數就拿得到。

### 11.0 觀念課：時鐘上的加法 {#u11-0}

#### 群（group）：一個集合加上一種運算

時鐘是最好的例子：11 點再過 3 小時是 2 點，也就是 $11+3=14\equiv2\pmod{12}$。$\{0,1,\dots,11\}$ 配上「加完除以 12 取餘數」，就是 $(\mathbb Z_{12},+)$。

一個集合 G 和運算 $*$ 要滿足四個條件，才叫**群**：

| 條件 | 意思 | 時鐘的例子 |
|---|---|---|
| 封閉（closure） | 算出來還在 G 裡 | 加完取餘數，還是 0～11 |
| 結合律（associative） | $(a*b)*c=a*(b*c)$ | 加法本來就有 |
| 單位元素（identity）e | $a*e=e*a=a$ | 0：過 0 小時不變 |
| 反元素（inverse） | 每個 a 都有 $a^{-1}$，$a*a^{-1}=e$ | 5 的反元素是 7：$5+7\equiv0$ |

再加上**交換律**（$a*b=b*a$），叫**交換群**（commutative group，又叫 abelian group）。

#### 兩個最常考的群

| 群 | 元素 | 運算 | 單位元素 | a 的反元素 | 有幾個元素 |
|---|---|---|---|---|---|
| $(\mathbb Z_n,+)$ | $0,1,\dots,n-1$ | 加完 mod n | 0 | $n-a$（a＝0 時是 0） | n |
| $(\mathbb Z_n^*,\times)$ | 1～n−1 中**跟 n 互質**的 | 乘完 mod n | 1 | 模反元素（[5.2](#u5-2) 用歐幾里得算） | $\varphi(n)$ |

**為什麼乘法只留互質的**：$\mathbb Z_6$ 裡的 2，乘任何數 mod 6 都是偶數，永遠得不到 1，沒有反元素。跟 n 互質的數才有模反元素，所以 $\mathbb Z_n^*$ 只收它們。n 是質數 p 時，1～p−1 全部都跟 p 互質，$\mathbb Z_p^*=\{1,\dots,p-1\}$。

#### Euler 函數 $\varphi(n)$：1～n 裡跟 n 互質的有幾個

- 質數：$\varphi(p)=p-1$
- 質數的次方：$\varphi(p^k)=p^k-p^{k-1}$（1～$p^k$ 裡跟 $p^k$ 不互質的，就是 p 的倍數 $p,2p,\dots,p^{k-1}\cdot p$，共 $p^{k-1}$ 個，扣掉）
- 互質的兩數相乘：$\varphi(mn)=\varphi(m)\varphi(n)$（理由是中國剩餘定理：跟 mn 互質的數，剛好對應到「除以 m 的餘數跟 m 互質、除以 n 的餘數跟 n 互質」的一組餘數，見 [11.1](#u11-1) 的 [103 Q8](#ex-103-q8)）

合起來：$\varphi(n)=n\prod_{p\mid n}\left(1-\frac1p\right)$（每個質因數那一塊 $p^k-p^{k-1}=p^k\left(1-\frac1p\right)$，再全部乘起來）。例：$\varphi(8)=4$（1、3、5、7）；$\varphi(196)=196\cdot\frac12\cdot\frac67=84$；$\varphi(385)=\varphi(5)\varphi(7)\varphi(11)=4\cdot6\cdot10=240$。

#### 元素的 order 和生成元（generator）

- **a 的 order**：最小的 $k\ge1$ 使得 a 自己運算 k 次回到單位元素。加法裡就是 $ka\equiv0$；乘法裡就是 $a^k\equiv1$。
- 在 $(\mathbb Z_n,+)$ 裡，**a 的 order ＝ $\frac{n}{\gcd(a,n)}$**。例：$\mathbb Z_8$ 裡的 6：6、12≡4、18≡2、24≡0，order 是 4 ＝ $\frac{8}{\gcd(6,8)}$。
    - **為什麼**：令 $d=\gcd(a,n)$。$ka\equiv0$ 就是 $n\mid ka$，兩邊同除以 d：$\frac nd\mid k\cdot\frac ad$。$\frac nd$ 和 $\frac ad$ 已經互質，所以 $\frac nd$ 一定整除 k，最小的 k 就是 $\frac nd$。例：$8\mid6k$ ⇔ $4\mid3k$ ⇔ $4\mid k$，最小是 4。
- **生成元**：一直運算下去能得到群裡**每一個**元素，也就是 order 等於群的大小。有生成元的群叫**循環群**（cyclic group）。
- $(\mathbb Z_n,+)$ 裡，a 是生成元 ⇔ $\gcd(a,n)=1$（order $\frac{n}{\gcd(a,n)}$ 等於 n，就是 gcd ＝ 1），所以有 $\varphi(n)$ 個生成元。**任何 n 個元素的循環群都有 $\varphi(n)$ 個生成元。**
- $\mathbb Z_p^*$（p 是質數）一定是循環群，它的生成元叫**原根**（primitive root），要一個一個試：例如 $\mathbb Z_5^*$ 裡 2 的次方是 2、4、3、1，全部都有，所以 2 是生成元。

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="兩個 12 小時的時鐘。左邊每次加 5：0、5、10、3、8、1、6、11、4、9、2、7，走遍 12 格才回到 0，所以 5 是生成元。右邊每次加 4：0、4、8，三步就回到 0，只走到 3 格，order 是 3。">
<line class="arw-a" x1="94.847" y1="42.6252" x2="120.6" y2="138.7"/>
<polygon class="ah-a" points="122.2,144.5 117.5,139.6 123.7,137.9"/>
<line class="arw-a" x1="117.222" y1="147.38" x2="46.9" y2="77.0"/>
<polygon class="ah-a" points="42.6,72.8 49.1,74.8 44.6,79.3"/>
<line class="arw-a" x1="45.4675" y1="67.847" x2="141.6" y2="93.6"/>
<polygon class="ah-a" points="147.4,95.2 140.8,96.7 142.4,90.5"/>
<line class="arw-a" x1="147.375" y1="100.847" x2="51.3" y2="126.6"/>
<polygon class="ah-a" points="45.5,128.2 50.4,123.5 52.1,129.7"/>
<line class="arw-a" x1="42.6205" y1="123.222" x2="113.0" y2="52.9"/>
<polygon class="ah-a" points="117.2,48.6 115.2,55.1 110.7,50.6"/>
<line class="arw-a" x1="122.153" y1="51.4675" x2="96.4" y2="147.6"/>
<polygon class="ah-a" points="94.8,153.4 93.3,146.8 99.5,148.4"/>
<line class="arw-a" x1="89.153" y1="153.375" x2="63.4" y2="57.3"/>
<polygon class="ah-a" points="61.8,51.5 66.5,56.4 60.3,58.1"/>
<line class="arw-a" x1="66.7782" y1="48.6205" x2="137.1" y2="119.0"/>
<polygon class="ah-a" points="141.4,123.2 134.9,121.2 139.4,116.7"/>
<line class="arw-a" x1="138.532" y1="128.153" x2="42.4" y2="102.4"/>
<polygon class="ah-a" points="36.6,100.8 43.2,99.3 41.6,105.5"/>
<line class="arw-a" x1="36.6252" y1="95.153" x2="132.7" y2="69.4"/>
<polygon class="ah-a" points="138.5,67.8 133.6,72.5 131.9,66.3"/>
<line class="arw-a" x1="141.38" y1="72.7782" x2="71.0" y2="143.1"/>
<polygon class="ah-a" points="66.8,147.4 68.8,140.9 73.3,145.4"/>
<line class="arw-a" x1="61.847" y1="144.532" x2="87.6" y2="48.4"/>
<polygon class="ah-a" points="89.2,42.6 90.7,49.2 84.5,47.6"/>
<circle class="box" cx="92" cy="32" r="10"/>
<text x="92" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<circle class="box" cx="125" cy="40.8423" r="10"/>
<text x="125" y="40.8423" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="box" cx="149.158" cy="65" r="10"/>
<text x="149.158" y="65" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="box" cx="158" cy="98" r="10"/>
<text x="158" y="98" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<circle class="box" cx="149.158" cy="131" r="10"/>
<text x="149.158" y="131" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="box" cx="125" cy="155.158" r="10"/>
<text x="125" y="155.158" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<circle class="box" cx="92" cy="164" r="10"/>
<text x="92" y="164" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<circle class="box" cx="59" cy="155.158" r="10"/>
<text x="59" y="155.158" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<circle class="box" cx="34.8423" cy="131" r="10"/>
<text x="34.8423" y="131" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<circle class="box" cx="26" cy="98" r="10"/>
<text x="26" y="98" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<circle class="box" cx="34.8423" cy="65" r="10"/>
<text x="34.8423" y="65" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<circle class="box" cx="59" cy="40.8423" r="10"/>
<text x="59" y="40.8423" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<text x="92" y="194" text-anchor="middle" dominant-baseline="central" class="sm">每次加 5：走遍 12 格</text>
<line class="arw" x1="273.5" y1="41.5263" x2="316.7" y2="116.3"/>
<polygon class="ah" points="319.7,121.5 313.9,117.9 319.4,114.7"/>
<line class="arw" x1="314.158" y1="131" x2="227.8" y2="131.0"/>
<polygon class="ah" points="221.8,131.0 227.8,127.8 227.8,134.2"/>
<line class="arw" x1="216.342" y1="121.474" x2="259.5" y2="46.7"/>
<polygon class="ah" points="262.5,41.5 262.3,48.3 256.7,45.1"/>
<circle class="fb" cx="268" cy="32" r="10"/>
<text x="268" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<circle class="box" cx="301" cy="40.8423" r="10"/>
<text x="301" y="40.8423" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="box" cx="325.158" cy="65" r="10"/>
<text x="325.158" y="65" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="box" cx="334" cy="98" r="10"/>
<text x="334" y="98" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<circle class="fb" cx="325.158" cy="131" r="10"/>
<text x="325.158" y="131" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="box" cx="301" cy="155.158" r="10"/>
<text x="301" y="155.158" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<circle class="box" cx="268" cy="164" r="10"/>
<text x="268" y="164" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<circle class="box" cx="235" cy="155.158" r="10"/>
<text x="235" y="155.158" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<circle class="fb" cx="210.842" cy="131" r="10"/>
<text x="210.842" y="131" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<circle class="box" cx="202" cy="98" r="10"/>
<text x="202" y="98" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<circle class="box" cx="210.842" cy="65" r="10"/>
<text x="210.842" y="65" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<circle class="box" cx="235" cy="40.8423" r="10"/>
<text x="235" y="40.8423" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<text x="268" y="194" text-anchor="middle" dominant-baseline="central" class="sm">每次加 4：只走 3 格</text>
</svg>
<figcaption>(ℤ₁₂, ＋)：5 跟 12 互質，一步一步走會經過每一格；4 跟 12 的 gcd 是 4，只走得到 12 ÷ 4 ＝ 3 格</figcaption>
</figure>

#### Lagrange 定理與 Euler 定理

- **子群**（subgroup）H：G 的子集合，自己也是一個群。
- **陪集**（coset）：$aH=\{a*h: h\in H\}$（左陪集）。例：$G=\mathbb Z_8$、$H=\{0,4\}$，陪集是 $\{0,4\}$、$\{1,5\}$、$\{2,6\}$、$\{3,7\}$。
- 陪集把 G **切成大小一樣的幾塊**（每塊都有 $|H|$ 個），所以 **$|H|$ 整除 $|G|$**，這就是 **Lagrange 定理**。
    - **每塊一樣大**：$aH$ 的元素是 $a*h$，不同的 h 得到不同的 $a*h$（$a*h_1=a*h_2$ 兩邊左邊乘 $a^{-1}$，得 $h_1=h_2$），所以 $|aH|=|H|$。
    - **不會部分重疊**：如果 $a*h_1=b*h_2$，則 $a=b*(h_2*h_1^{-1})$，而 $h_2*h_1^{-1}$ 在 H 裡，所以 $aH$ 的每個元素 $a*h=b*(h_2*h_1^{-1}*h)$ 都在 $bH$ 裡；反過來也一樣，兩個陪集完全相同。每個元素 a 都在自己的 $aH$ 裡，所以這些陪集剛好把 G 分完。
- 元素 a 能生成一個大小 ＝ order(a) 的子群 $\{e,a,a^2,\dots,a^{k-1}\}$（k 是 order），所以 **order(a) 整除 $|G|$**。
- 套到 $\mathbb Z_n^*$（大小 $\varphi(n)$）：**Euler 定理** $\gcd(a,n)=1\Rightarrow a^{\varphi(n)}\equiv1\pmod n$。理由：a 的 order k 整除 $\varphi(n)$，$a^{\varphi(n)}=(a^k)^{\varphi(n)/k}=1$。n 是質數時就是 Fermat 小定理（[5.3](#u5-3)）。

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="Z8 的 8 個元素排成一圈，子群 H = {0, 4}。陪集 {0,4}、{1,5}、{2,6}、{3,7} 用四種顏色表示，每一組都是 2 個，把 8 個元素平均切成 4 組。">
<line class="dash" x1="120" y1="45" x2="120" y2="151"/>
<line class="dash" x1="157.477" y1="60.5233" x2="82.5233" y2="135.477"/>
<line class="dash" x1="173" y1="98" x2="67" y2="98"/>
<line class="dash" x1="157.477" y1="135.477" x2="82.5233" y2="60.5233"/>
<circle class="fa" cx="120" cy="30" r="14"/>
<text x="120" y="30" text-anchor="middle" dominant-baseline="central" class="mono">0</text>
<circle class="fb" cx="168.083" cy="49.9167" r="14"/>
<text x="168.083" y="49.9167" text-anchor="middle" dominant-baseline="central" class="mono">1</text>
<circle class="fc" cx="188" cy="98" r="14"/>
<text x="188" y="98" text-anchor="middle" dominant-baseline="central" class="mono">2</text>
<circle class="fk" cx="168.083" cy="146.083" r="14"/>
<text x="168.083" y="146.083" text-anchor="middle" dominant-baseline="central" class="mono">3</text>
<circle class="fa" cx="120" cy="166" r="14"/>
<text x="120" y="166" text-anchor="middle" dominant-baseline="central" class="mono">4</text>
<circle class="fb" cx="71.9167" cy="146.083" r="14"/>
<text x="71.9167" y="146.083" text-anchor="middle" dominant-baseline="central" class="mono">5</text>
<circle class="fc" cx="52" cy="98" r="14"/>
<text x="52" y="98" text-anchor="middle" dominant-baseline="central" class="mono">6</text>
<circle class="fk" cx="71.9167" cy="49.9167" r="14"/>
<text x="71.9167" y="49.9167" text-anchor="middle" dominant-baseline="central" class="mono">7</text>
<rect class="fa" x="222" y="36" width="16" height="16" rx="3"/>
<text x="246" y="44" text-anchor="start" dominant-baseline="central" class="sm mono">{0, 4} ＝ H</text>
<rect class="fb" x="222" y="66" width="16" height="16" rx="3"/>
<text x="246" y="74" text-anchor="start" dominant-baseline="central" class="sm mono">{1, 5} ＝ 1＋H</text>
<rect class="fc" x="222" y="96" width="16" height="16" rx="3"/>
<text x="246" y="104" text-anchor="start" dominant-baseline="central" class="sm mono">{2, 6} ＝ 2＋H</text>
<rect class="fk" x="222" y="126" width="16" height="16" rx="3"/>
<text x="246" y="134" text-anchor="start" dominant-baseline="central" class="sm mono">{3, 7} ＝ 3＋H</text>
<text x="180" y="204" text-anchor="middle" dominant-baseline="central" class="sm">每組都是 |H| ＝ 2 個：4 × 2 ＝ 8，所以 |H| 整除 |G|</text>
</svg>
<figcaption>陪集把 ℤ₈ 平均切成 4 塊，每塊都跟 H 一樣大：這就是 Lagrange 定理的證明</figcaption>
</figure>

**算很大的次方 $a^e\bmod n$**：

1. 先把 a 換成 $a\bmod n$。
2. 如果 $\gcd(a,n)=1$，把 e 換成 $e\bmod\varphi(n)$：寫成 $e=q\varphi(n)+r$，$a^e=(a^{\varphi(n)})^q\cdot a^r\equiv1^q\cdot a^r=a^r$。
3. 剩下的用**重複平方**：算 $a^2, a^4, a^8,\dots$，再把 e 拆成 2 的次方相加。

#### 同態與同構

- **同態**（homomorphism）$f:G\to H$：$f(a*b)=f(a)\circ f(b)$，運算的結果先算再對應、先對應再算都一樣。所以 $f(e_G)=e_H$（$f(e_G)=f(e_G*e_G)=f(e_G)\circ f(e_G)$，兩邊消掉一個 $f(e_G)$）、$f(a^k)=f(a)^k$（$a^k$ 是 k 個 a 運算，f 一個一個對過去）。
- **同構**（isomorphism）：一對一而且映成的同態。兩個群同構，就是「同一個群換了名字」。

#### 環與體

- **環**（ring）$(R,+,\cdot)$：$(R,+)$ 是交換群，乘法有結合律，而且有分配律。例：整數 $\mathbb Z$、$\mathbb Z_n$。
- **整環**（integral domain）：有乘法單位 1 的交換環，而且**沒有零因子**（$ab=0$ 就一定 $a=0$ 或 $b=0$）。$\mathbb Z_6$ 不是：$2\cdot3=0$。
- **體**（field）：每個不是 0 的元素都有乘法反元素。例：有理數 $\mathbb Q$、$\mathbb Z_p$（p 是質數：1～p−1 都跟 p 互質，都有模反元素）。$\mathbb Z$ 是整環但不是體（2 沒有整數的倒數）。
- **$\mathbb Z_n$ 是體 ⇔ n 是質數**：n 是合數時寫成 $n=ab$（$1\lt a,b\lt n$），$a\cdot b\equiv0$，有零因子。a 如果有反元素 c，$b=(ca)b=c(ab)=c\cdot0=0$，矛盾，所以不是體。

!!! key "群、環、體題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 是不是群 | 檢查封閉、結合律、單位元素、反元素；交換群再加交換律 |
    | $\mathbb Z_n^*$ 有幾個元素 | $\varphi(n)=n\prod_{p\mid n}(1-\frac1p)$ |
    | $(\mathbb Z_n,+)$ 裡 a 的 order、是不是生成元 | order ＝ $\frac{n}{\gcd(a,n)}$；生成元 ⇔ $\gcd(a,n)=1$，共 $\varphi(n)$ 個 |
    | $\mathbb Z_p^*$ 的生成元 | 一個一個算次方，第一次回到 1 的次方等於 $p-1$ 才是 |
    | 子群可能多大 | Lagrange：要整除群的大小 |
    | 很大的次方 mod n | 互質時指數先 mod $\varphi(n)$，再重複平方 |
    | 是不是體 | 每個非 0 元素都有乘法反元素；$\mathbb Z_n$ 是體 ⇔ n 是質數 |

    名詞對照：group（群）、abelian（交換）、order（階）、generator（生成元）、cyclic group（循環群）、coset（陪集）、homomorphism／isomorphism（同態／同構）、ring（環）、field（體）。

#### 換你試試

**T-1.** $(\mathbb Z_{12},+)$ 的生成元有哪些？

??? quiz "看答案"
    跟 12 互質的：**1、5、7、11**，共 $\varphi(12)=4$ 個。例如 5：5、10、3、8、1、6、11、4、9、2、7、0，全部都有。

**T-2.** 在 $\mathbb Z_7^*$ 裡，3 的反元素是多少？3 的 order 是多少？

??? quiz "看答案"
    $3\times5=15\equiv1$，反元素是 **5**。3 的次方：3、2、6、4、5、1，第 6 次才回到 1，order 是 **6**（等於 $|\mathbb Z_7^*|$），所以 3 是 $\mathbb Z_7^*$ 的生成元。

### 11.1 考古題 {#u11-1}

<div id="ex-102-q8"></div>

!!! example "102 Q8（11%）"
    <div class="en-q" markdown="1">

    8\. [11%] Please answer the following questions.

    (a) [4%] Find all generators of the cyclic group ${(Z_8,+)}$.

    (b) [4%] Find all generators of the cyclic group ${(Z_5-\{0\},*)}$.

    (c) [3%] If $G$ is a cyclic group of order $n$, how many distinct generators does it have?

    </div>

    **這題在問什麼**　循環群（cyclic group）是「整個群都能由某一個元素一直做運算得到」的群，那個元素叫生成元（generator，見 [11.0](#u11-0)）。

    - (a) ${(Z_8,+)}$ 是 $\{0,1,\dots,7\}$ 做加法 mod 8，找出所有生成元。
    - (b) ${(Z_5-\{0\},*)}$ 是 $\{1,2,3,4\}$ 做乘法 mod 5，找出所有生成元。
    - (c) 有 $n$ 個元素的循環群（order $n$），有幾個不同的生成元？

    例：在 ${(Z_8,+)}$ 裡從 2 開始一直加 2，只得到 2、4、6、0，到不了 1，所以 2 不是生成元。

    **怎麼解**

    1. (a) 加法群 $Z_n$ 裡，$a$ 是生成元 ⇔ $\gcd{(a,n)}=1$。也可以直接一直加 $a$，看會不會經過全部 8 個數。
    2. (b) 乘法要一個一個算次方：$a,a^2,a^3,a^4$（mod 5），4 個值都出現就是生成元。
    3. (c) 設 $G=\langle g\rangle$，看 $g^k$ 的 order 什麼時候等於 $n$：剛好是 $\gcd{(k,n)}=1$ 的時候，共 $\varphi(n)$ 個。

    **詳解**

    - **(a)（1、3、5、7）**：${(\mathbb Z_n,+)}$ 裡 a 是生成元 ⇔ $\gcd{(a,8)}=1$。例如 3：3、6、1、4、7、2、5、0。
    - **(b)（2、3）**：一個一個算次方。

    | a | 次方（mod 5） | order | 生成元？ |
    |---|---|---|---|
    | 1 | 1 | 1 | 否 |
    | 2 | 2、4、3、1 | 4 | **是** |
    | 3 | 3、4、2、1 | 4 | **是** |
    | 4 | 4、1 | 2 | 否 |

    - **(c)（$\varphi(n)$ 個）**：設 $G=\langle g\rangle$。$g^k$ 的 order 是 $\frac{n}{\gcd{(k,n)}}$，等於 n ⇔ $\gcd{(k,n)}=1$。$0\le k\lt n$ 裡跟 n 互質的有 $\varphi(n)$ 個。

<div class="vq" data-qid="v-102-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q8.** 同樣是找循環群的生成元，換成 $Z_{12}$、${Z_7-\{0\}}$ 和 20 階的循環群。

<div class="en-q" markdown="1">

Please answer the following questions.

(a) Find all generators of the cyclic group ${(Z_{12},+)}$.

(b) Find all generators of the cyclic group ${(Z_7-\{0\},*)}$.

(c) If $G$ is a cyclic group of order 20, how many distinct generators does it have?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 加法群 $Z_n$ 裡，$k$ 是生成元若且唯若 ${\gcd(k,n)=1}$。(b) 乘法群逐個算次方，看能不能跑遍 1 到 6。(c) $n$ 階循環群的生成元有 ${\varphi(n)}$ 個。

    **詳解**　(a) ${\gcd(k,12)=1}$ 的 $k$：1、5、7、11。

    (b)

    - 3 的次方：3、2、6、4、5、1，跑遍 6 個，是生成元。
    - 5 的次方：5、4、6、2、3、1，是生成元。
    - 2 的次方：2、4、1；4 的次方：4、2、1；6 的次方：6、1；1 只有自己。都跑不遍，不是。

    (c) ${\varphi(20)=20\left(1-\frac12\right)\left(1-\frac15\right)=8}$。

    **答案**：(a) 1、5、7、11；(b) 3、5；(c) 8 個。

</div>

<div id="ex-107-q4"></div>

!!! example "107 Q4、Q5（各 10%）"
    **107 Q4**

    <div class="en-q" markdown="1">

    4\. Consider the additive group ${(Z_8,+)}$.

    (a) [5%] What is the order of 6? Why?

    (b) [5%] Find all generators of the group.

    </div>

    **107 Q5**

    <div class="en-q" markdown="1">

    5\. Consider the multiplicative group ${(Z^*_{196},\cdot)}$.

    (a) [5%] What is the order of the group? Why?

    (b) [5%] Find the inverse of 25.

    </div>

    **這題在問什麼**　兩題都是基本的群計算，每小題都要寫理由（Why?）。

    - **Q4**：${(Z_8,+)}$ 是 $\{0,1,\dots,7\}$ 做加法 mod 8。(a) 6 的 order：一直加 6，第一次回到單位元素 0 要加幾次。(b) 找出所有生成元（跟 [102 Q8](#ex-102-q8)(a) 一樣）。
    - **Q5**：$Z^*_{196}$ 是 1 到 195 裡跟 196 互質的數，做乘法 mod 196。(a) 群的 order 是**群有幾個元素**，跟 Q4 問的「元素的 order」是兩件事。(b) 25 的反元素：找 $x$ 讓 $25x\equiv1\pmod{196}$。

    **怎麼解**

    1. Q4(a) 直接一直加 6（mod 8），或用公式 $\frac{8}{\gcd{(6,8)}}$。
    2. Q5(a) 群的大小是 $\varphi(196)$：先質因數分解 $196={2^2\cdot7^2}$。
    3. Q5(b) 用歐幾里得演算法算 $\gcd{(196,25)}=1$，再倒回去把 1 寫成「196 的倍數 ＋ 25 的倍數」，25 的係數就是反元素（[5.2](#u5-2)）。

    **詳解**

    - **Q4(a) 6 的 order（4）**：6、12≡4、18≡2、24≡0，加 4 次才回到 0；也可以用 $\frac{8}{\gcd{(6,8)}}=4$。
    - **Q4(b) 生成元（1、3、5、7）**：同 [102 Q8](#ex-102-q8)(a)。
    - **Q5(a) 大小（84）**：$|\mathbb Z_{196}^*|=\varphi(196)$。$196={2^2\cdot7^2}$，$\varphi(196)={(4-2)}{(49-7)}={2\cdot42}=84$。
    - **Q5(b) 25 的反元素（149）**：用歐幾里得演算法：

        $196={7\cdot25+21}$，$25={1\cdot21+4}$，$21={5\cdot4+1}$。

        倒回去：$1={21-5\cdot4}={21-5{(25-21)}}={6\cdot21-5\cdot25}={6{(196-7\cdot25)}-5\cdot25}={6\cdot196-47\cdot25}$。

        所以 ${25\cdot{(-47)}}\equiv1$，反元素是 ${-47+196}=149$。

<div class="vq" data-qid="v-107-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q4、Q5.** 同樣是加法群的階、生成元，和乘法群 $Z^*_n$ 的階、反元素。

<div class="en-q" markdown="1">

4\. Consider the additive group ${(Z_{10},+)}$.

(a) What is the order of 4? Why?

(b) Find all generators of the group.

5\. Consider the multiplicative group ${(Z^*_{150},\cdot)}$.

(a) What is the order of the group? Why?

(b) Find the inverse of 7.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　4(a) $k$ 在 $Z_n$ 裡的階是 ${\frac{n}{\gcd(k,n)}}$。4(b) ${\gcd(k,10)=1}$。5(a) ${|Z^*_n|=\varphi(n)}$。5(b) 用歐幾里得演算法解 ${7x\equiv1\pmod{150}}$。

    **詳解**　4(a) 4 一直加：4、8、2、6、0，加 5 次回到 0，所以階是 5，也就是 ${\frac{10}{\gcd(4,10)}}$。

    4(b) 1、3、7、9。

    5(a) ${150=2\cdot3\cdot5^2}$，${\varphi(150)=150\cdot\frac12\cdot\frac23\cdot\frac45=40}$：群的元素是 1 到 149 裡跟 150 互質的數，共 40 個。

    5(b) ${150=21\cdot7+3}$、${7=2\cdot3+1}$，倒回去：

    $$1=7-2\cdot3=7-2(150-21\cdot7)=43\cdot7-2\cdot150$$

    所以 ${7^{-1}=43}$。檢查：${7\cdot43=301=2\cdot150+1}$。

    **答案**：4(a) 5；4(b) 1、3、7、9；5(a) 40；5(b) 43。

</div>

<div id="ex-103-q7"></div>

!!! example "103 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] Please compute $w={(995^{1010}\bmod97)}$, $x={(3866^{2402}\bmod385)}$, and $y={({(w-x)}\bmod17)}$, and then output ${(w,x,y)}$.

    </div>

    **這題在問什麼**　算三個數：$w$ 是 $995^{1010}$ 除以 97 的餘數，$x$ 是 $3866^{2402}$ 除以 385 的餘數，$y$ 是 $w-x$ 除以 17 的餘數（負數要調成 0 到 16 之間），最後寫成 ${(w,x,y)}$。次方太大不能直接算，要用 Fermat 小定理（[5.0](#u5-0)）或 Euler 定理（[11.0](#u11-0)）把次方縮小。

    **怎麼解**

    1. 先把底數縮小：算 $995\bmod97$、$3866\bmod385$。
    2. 再把次方縮小：97 是質數，用 Fermat（$a^{96}\equiv1$）；$385={5\cdot7\cdot11}$ 不是質數，用 Euler（$a^{\varphi(385)}\equiv1$，要先確定底數跟 385 互質）。
    3. 剩下的次方用重複平方算；最後 $y$ 記得把負數調成正的餘數。

    **詳解**　**w（43）**：97 是質數，$995\equiv25\pmod{97}$（${995-10\times97}=25$）。Fermat：$25^{96}\equiv1$，$1010={96\times10+50}$，所以只要算 $25^{50}$。重複平方（mod 97）：

    | 次方 | $25^1$ | $25^2$ | $25^4$ | $25^8$ | $25^{16}$ | $25^{32}$ |
    |---|---|---|---|---|---|---|
    | 值 | 25 | 625≡43 | 43²≡6 | 36 | 1296≡35 | 35²≡61 |

    （每一格是前一格平方再除以 97 取餘數：$625={6\times97+43}$、$43^2=1849={19\times97+6}$、$6^2=36$、$36^2=1296={13\times97+35}$、$35^2=1225={12\times97+61}$。）

    $50={32+16+2}$：$25^{50}={25^{32}\cdot25^{16}\cdot25^2}\equiv{61\times35\times43}$。${61\times35}=2135={22\times97+1}\equiv1$，所以 $w=43$。

    **x（256）**：$385={5\cdot7\cdot11}$，$3866\equiv16\pmod{385}$（${3866-10\times385}=16$），$\gcd{(16,385)}=1$。$\varphi(385)=240$，$2402={240\times10+2}$，所以 $x=16^2=256$。

    **y（8）**：${43-256}=-213={-13\times17+8}$，$y=8$。

    **答案 (w, x, y) ＝ (43, 256, 8)**。

<div class="vq" data-qid="v-103-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q7.** 同樣是大次方取餘數，用 Fermat 小定理和中國剩餘定理一步一步化簡。

<div class="en-q" markdown="1">

Please compute ${w=(1234^{1000}\bmod97)}$, ${x=(2000^{1500}\bmod221)}$, and ${y=((w-x)\bmod11)}$, and then output ${(w,x,y)}$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　$w$：97 是質數，底數先 mod 97、次方先 mod 96（Fermat）。$x$：${221=13\times17}$，分別 mod 13、mod 17 算，再用中國剩餘定理合起來。$y$：負數要調到 0 到 10 之間。

    **詳解**　$w$：${1234\equiv70\pmod{97}}$，${1000=10\times96+40}$，所以 ${w\equiv70^{40}}$。連續平方：${70^2\equiv50}$、${70^4\equiv75}$、${70^8\equiv96\equiv-1}$，所以 ${70^{16}\equiv1}$：

    $$70^{40}=70^{32}\cdot70^8\equiv1\cdot(-1)\equiv96\pmod{97}$$

    $x$：

    - mod 13：${2000\equiv11}$，1500 是 12 的倍數，Fermat 得 ${x\equiv1}$。
    - mod 17：${2000\equiv11}$，${1500=93\times16+12}$。${11^2\equiv2}$、${11^4\equiv4}$、${11^8\equiv16\equiv-1}$，所以 ${11^{12}=11^8\cdot11^4\equiv-4\equiv13}$。
    - 合起來：${x=13+17t}$，${13+17t\equiv4t\equiv1\pmod{13}}$，${t\equiv10}$（${4\times10=40=3\times13+1}$），${x=13+170=183}$。

    $y$：${96-183=-87}$，${-87+88=1}$，所以 ${y=1}$。

    **答案**：${(w,x,y)=(96,183,1)}$。

</div>

<div id="ex-103-q8"></div>

!!! example "103 Q8（20%）"
    <div class="en-q" markdown="1">

    8\. [20%] Let $p$ and $q$ be two distinct prime numbers and $n=p*q$ be the product of $p$ and $q$. For any $u_1,u_2$ in $Z^*_p$ and any $v_1,v_2$ in $Z^*_q$, define ${(u_1,v_1)*{(u_2,v_2)}}={(u_1*u_2\bmod p,\ v_1*v_2\bmod q)}$.

    (a) [5%] Please show that ${(Z^*_p\times Z^*_q,*)}$ is a commutative group.

    (b) [15%] Prove that ${(Z^*_p\times Z^*_q,*)}$ is isomorphic to ${(Z^*_n,*)}$.

    </div>

    **這題在問什麼**　$Z^*_p$ 是 1 到 $p-1$ 做乘法 mod $p$。把 $Z^*_p$ 和 $Z^*_q$ 的元素配成數對 ${(u,v)}$，運算是兩個分量各自相乘、各自取餘數。例：$p=3$、$q=5$ 時，${(2,3)*{(2,4)}}={(4\bmod3,\ 12\bmod5)}={(1,2)}$。

    - (a) 證明這是交換群（commutative group）：封閉、結合律、單位元素、反元素，再加上交換律。
    - (b) 證明它跟 ${(Z^*_n,*)}$ 同構（isomorphic）：要找一個一對一、映成，而且保持運算的函數（[11.0](#u11-0) 的「同態與同構」）。

    **怎麼解**

    1. (a) 每個分量都只是 $Z^*_p$ 或 $Z^*_q$ 裡的乘法，每個條件都分量各自檢查。
    2. (b) 最自然的函數：$f(a)={(a\bmod p,\ a\bmod q)}$，也就是一個數除以 $p$、除以 $q$ 的餘數。
    3. 依序證明 $f$ 對應得過去（值真的在 ${Z^*_p\times Z^*_q}$ 裡）、保持乘法、一對一、映成（兩邊一樣大）。

    **詳解**　**(a)** 每個分量各自在 $\mathbb Z_p^*$、$\mathbb Z_q^*$ 裡運算，所以：

    - 封閉：兩個跟 p 互質的數相乘還是跟 p 互質（q 同理）。
    - 結合律、交換律：整數乘法本來就有，取餘數不影響。
    - 單位元素 ${(1,1)}$；反元素 ${(u^{-1}\bmod p,\ v^{-1}\bmod q)}$，模反元素存在因為 u 跟 p 互質。∎

    **(b)** 令 $f:\mathbb Z_n^*\to{\mathbb Z_p^*\times\mathbb Z_q^*}$，$f(a)={(a\bmod p,\ a\bmod q)}$。

    1. **對應得過去**：$\gcd{(a,n)}=1$，所以 p、q 都不整除 a，${a\bmod p}\in\mathbb Z_p^*$、${a\bmod q}\in\mathbb Z_q^*$。
    2. **同態**：$f{(ab\bmod n)}={(ab\bmod p,\ ab\bmod q)}={f(a)*f(b)}$（p 整除 n，先 mod n 再 mod p 跟直接 mod p 一樣）。
    3. **一對一**：$f(a)=f(b)$ ⇒ $p\mid {a-b}$ 且 $q\mid {a-b}$ ⇒ $pq\mid {a-b}$（p、q 是相異質數）⇒ 在 $\mathbb Z_n$ 裡 $a=b$。
    4. **映成**：兩邊一樣大，$|\mathbb Z_n^*|=\varphi(pq)={(p-1)}{(q-1)}=|\mathbb Z_p^*|\cdot|\mathbb Z_q^*|$，有限集合之間一對一就是映成。

    所以 f 是同構。∎ 這就是**中國剩餘定理**：知道一個數除以 p、除以 q 的餘數，就能唯一決定它除以 pq 的餘數。

<div class="vq" data-qid="v-103-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q8.** 同樣是 ${Z^*_p\times Z^*_q}$ 和 $Z^*_n$ 的同構，用 ${p=3}$、${q=5}$ 實際算一次。

<div class="en-q" markdown="1">

Let ${p=3}$, ${q=5}$ and ${n=15}$.

(a) List the elements of $Z^*_{15}$ and of ${Z^*_3\times Z^*_5}$.

(b) Define ${\varphi:Z^*_{15}\to Z^*_3\times Z^*_5}$ by ${\varphi(x)=(x\bmod3,\ x\bmod5)}$. Verify that $\varphi$ is a bijection, and check that ${\varphi(7*11\bmod15)=\varphi(7)*\varphi(11)}$.

(c) Is ${(Z^*_{15},*)}$ a cyclic group? Why?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) $Z^*_{15}$ 是 1 到 14 裡跟 15 互質的數。(b) 逐個算 $\varphi$，看 8 個值是不是剛好不重複地填滿 ${Z^*_3\times Z^*_5}$。(c) 循環群要有一個元素的階是 8；用同構看 ${Z^*_3\times Z^*_5}$ 裡元素的階最大是多少。

    **詳解**　(a) ${Z^*_{15}=\{1,2,4,7,8,11,13,14\}}$，8 個；${Z^*_3\times Z^*_5=\{1,2\}\times\{1,2,3,4\}}$，也是 8 個。

    (b) $\varphi$ 的值：

    | $x$ | $\varphi(x)$ |
    |---|---|
    | 1 | (1, 1) |
    | 2 | (2, 2) |
    | 4 | (1, 4) |
    | 7 | (1, 2) |
    | 8 | (2, 3) |
    | 11 | (2, 1) |
    | 13 | (1, 3) |
    | 14 | (2, 4) |

    8 個值都不同，剛好是 ${Z^*_3\times Z^*_5}$ 的 8 個元素，所以是一一對應（這就是中國剩餘定理）。${7\cdot11=77\equiv2\pmod{15}}$，${\varphi(2)=(2,2)}$；另一邊：

    $$\varphi(7)*\varphi(11)=(1\cdot2\bmod3,\ 2\cdot1\bmod5)=(2,2)$$

    兩邊一樣。

    (c) 不是。${Z^*_3\times Z^*_5}$ 裡，第一個分量的階是 1 或 2，第二個分量的階最多 4，所以每個元素的階最多 ${\operatorname{lcm}(2,4)=4\lt8}$，沒有元素能生成全部 8 個。同構保持階，$Z^*_{15}$ 也一樣，例如 2 的次方是 2、4、8、1，階是 4。

    **答案**：(b) ${\varphi(2)=(2,2)}$，兩邊一樣；(c) 不是循環群（每個元素的階最多 4）。

</div>

<div id="ex-107-q6"></div>

!!! example "107 Q6（20%）"
    <div class="en-q" markdown="1">

    6\. Let ${(Z\times Z,\oplus)}$ be the group with ${ {(a,b)}\oplus{(c,d)}}={(a+c+2,\ b+d-2)}$ for any ${(a,b)},{(c,d)}\in {Z\times Z}$ where $a+c+2$ and $b+d-2$ are computed using ordinary addition and subtraction in $Z$.

    (a) [2%] $3{(4,5)}={ {(4,5)}\oplus{(4,5)}\oplus{(4,5)}}=$ ?

    (b) [5%] What is the identity of the group?

    (c) [5%] What is the inverse of ${(a,b)}$?

    (d) [8%] Let ${(G,+)}$ be an additive group and let $h:{Z\times Z}\to G$ be a group homomorphism where $h{(3,2)}=u$ and $h{(-2,6)}=v$. Please express $h{(18,22)}$ in terms of $u$ and $v$.

    </div>

    **這題在問什麼**　在整數數對的集合 ${Z\times Z}$ 上定義一個新的運算 ⊕：兩個分量各自相加，第一個分量再加 2、第二個分量再減 2。例：${ {(1,1)}\oplus{(0,0)}}={(3,-1)}$。題目告訴你這是一個群。

    - (a) $3{(4,5)}$ 是三個 ${(4,5)}$ 用 ⊕ 加起來，不是普通的乘 3。
    - (b) 單位元素（identity）$e$：對每個 ${(a,b)}$ 都有 ${ {(a,b)}\oplus e}={(a,b)}$。
    - (c) ${(a,b)}$ 的反元素（inverse）：跟 ${(a,b)}$ 做 ⊕ 會得到單位元素的那個數對。
    - (d) ${(G,+)}$ 是加法群，$h$ 是群同態（homomorphism）：$h{(P\oplus Q)}={h(P)+h(Q)}$。已知 $h{(3,2)}=u$、$h{(-2,6)}=v$，用 $u$、$v$ 表示 $h{(18,22)}$。

    **怎麼解**

    1. (a) 照定義一次加一個：先算 ${(4,5)}\oplus{(4,5)}$，再 ⊕ 一次。
    2. (b)(c) 列方程式：${(a+e_1+2,\ b+e_2-2)}={(a,b)}$ 解出 $e$；反元素一樣列方程式，右邊換成單位元素。
    3. (d) 要把 ${(18,22)}$ 寫成「幾個 ${(3,2)}$ ⊕ 幾個 ${(-2,6)}$」。⊕ 不好直接算，先換座標 $\phi{(a,b)}={(a+2,\ b-2)}$，把 ⊕ 變成普通的加法，再解聯立方程式。

    **詳解**

    - **(a)（16, 11）**：${ {(4,5)}\oplus{(4,5)}}={(10,8)}$，再 $\oplus{(4,5)}={(16,11)}$。
    - **(b)（−2, 2）**：要 ${(a+e_1+2,\ b+e_2-2)}={(a,b)}$，得 $e_1=-2$、$e_2=2$。
    - **(c)（−a−4, 4−b）**：要 ${(a+c+2,\ b+d-2)}={(-2,2)}$，得 $c={-a-4}$、$d={4-b}$。
    - **(d)（4u＋5v）**：**換座標**讓 ⊕ 變成普通的加法：令 $\phi{(a,b)}={(a+2,\ b-2)}$，則 $\phi{({(a,b)}\oplus{(c,d)})}={(a+c+4,\ b+d-4)}={\phi{(a,b)}+\phi{(c,d)}}$。

        $\phi{(3,2)}={(5,0)}$、$\phi{(-2,6)}={(0,4)}$、$\phi{(18,22)}={(20,20)}={4\cdot{(5,0)}+5\cdot{(0,4)}}$。

        所以 ${(18,22)}={4{(3,2)}\oplus5{(-2,6)}}$。同態保持運算：$h{(18,22)}={4u+5v}$（G 是加法群，$h(4{(3,2)})=4h{(3,2)}=4u$）。

<div class="vq" data-qid="v-107-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q6.** 同樣是 ${Z\times Z}$ 上自己定義運算的群，換一個運算。

<div class="en-q" markdown="1">

Let ${(Z\times Z,\odot)}$ be the group with ${(a,b)\odot(c,d)=(a+c-1,\ b+d+3)}$ for any ${(a,b),(c,d)\in Z\times Z}$.

(a) ${3(2,1)=(2,1)\odot(2,1)\odot(2,1)=}$ ?

(b) What is the identity of the group?

(c) What is the inverse of ${(a,b)}$?

(d) Let ${(G,+)}$ be an additive group and let ${h:Z\times Z\to G}$ be a group homomorphism where ${h(3,-1)=u}$ and ${h(0,1)=v}$. Please express ${h(5,11)}$ in terms of $u$ and $v$.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 照定義一步一步算。(b) 解 ${(a,b)\odot(x,y)=(a,b)}$。(c) 解 ${(a,b)\odot(x,y)=}$ 單位元素。(d) 把 ${(5,11)}$ 寫成 $m$ 個 ${(3,-1)}$ 和 $n$ 個 ${(0,1)}$ 用 $\odot$ 合起來；$h$ 保持運算，所以 ${h(5,11)=mu+nv}$。

    **詳解**　(a) ${(2,1)\odot(2,1)=(3,5)}$，${(3,5)\odot(2,1)=(4,9)}$。

    (b) ${a+x-1=a}$ 得 ${x=1}$；${b+y+3=b}$ 得 ${y=-3}$。單位元素是 ${(1,-3)}$。

    (c) ${a+x-1=1}$ 得 ${x=2-a}$；${b+y+3=-3}$ 得 ${y=-6-b}$。反元素是 ${(2-a,-6-b)}$。

    (d) $k$ 個 ${(a,b)}$ 合起來：每多一次 $\odot$，第一個分量多 ${a-1}$、第二個分量多 ${b+3}$，所以

    $$k(a,b)=\bigl(ka-(k-1),\ kb+3(k-1)\bigr)$$

    ${m(3,-1)=(2m+1,\ 2m-3)}$，${n(0,1)=(1-n,\ 4n-3)}$，合起來是 ${(2m-n+1,\ 2m+4n-3)}$。令它等於 ${(5,11)}$：${2m-n=4}$、${2m+4n=14}$，所以 ${n=2}$、${m=3}$。

    檢查：${3(3,-1)=(7,3)}$、${2(0,1)=(-1,5)}$，${(7,3)\odot(-1,5)=(5,11)}$。所以 ${h(5,11)=3h(3,-1)+2h(0,1)=3u+2v}$。

    **答案**：(a) ${(4,9)}$；(b) ${(1,-3)}$；(c) ${(2-a,-6-b)}$；(d) ${3u+2v}$。

</div>

<div id="ex-102-q9"></div>

!!! example "102 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. [10%] Please find an encryption function $E$: $\{1,2,3,\dots,26\}$ −> $Z$ such that ${E(m_1)+E(m_2)}=E{(m_1+m_2)}$ for every $m_1,m_2$ in $\{1,2,3,\dots,26\}$ and please also find the decryption function corresponding to $E$.

    </div>

    **這題在問什麼**　把 26 個字母編成 1 到 26。要找一個加密函數（encryption function）$E$，把每個數對應到一個整數，而且「先相加再加密」和「先加密再相加」結果一樣：${E(m_1)+E(m_2)}=E{(m_1+m_2)}$。還要找出對應的解密函數（decryption function）$D$，把 $E(m)$ 變回 $m$。題目沒說清楚 $m_1+m_2$ 超過 26 時怎麼辦，答案要寫出你的解讀。

    **怎麼解**

    1. 條件就是「保持加法」（同態）。把 $m$ 拆成 $1+1+\cdots+1$，推出 $E(m)={m\cdot E(1)}$，只能是 $E(m)=km$ 的形式。
    2. 選一個 $k$ 寫出解密：在整數上就是除以 $k$；在 $Z_{26}$ 上要乘 $k$ 的模反元素，所以 $k$ 要跟 26 互質。

    **詳解**　E 要保持加法（同態），所以 $E(m)=E{(1+1+\cdots+1)}={m\cdot E(1)}$，一定是 $E(m)=km$ 的形式。

    - **直接在整數上**：取任何 $k\ne0$，例如 $E(m)=3m$，解密 $D(c)=c/3$。
    - **把 26 個字母當成 $\mathbb Z_{26}$**（$m_1+m_2$ 超過 26 時取餘數，比較符合加密的用法）：$E(m)={km\bmod26}$，k 必須跟 26 互質才解得回來。例如 $k=3$：${3\times9}=27\equiv1$，解密 $D(c)={9c\bmod26}$。

    答案寫出一組 E、D，並說明 k 為什麼要跟 26 互質（k 有模反元素才能解密）。

<div class="vq" data-qid="v-102-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q9.** 同樣是「先相加再加密」等於「先加密再相加」的加密函數，這次在 $Z_{26}$ 裡，還要找解密函數。

<div class="en-q" markdown="1">

Let ${E:Z_{26}\to Z_{26}}$ be defined by ${E(m)=7m\bmod26}$.

(a) Show that ${E(m_1+m_2)=E(m_1)+E(m_2)}$ in $Z_{26}$ for every $m_1,m_2$.

(b) Find the decryption function $D$ such that ${D(E(m))=m}$ for every ${m\in Z_{26}}$.

(c) Explain why ${E(m)=13m\bmod26}$ cannot be used.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 分配律。(b) 要乘上 7 在 mod 26 的反元素。(c) 13 和 26 不互質，不同的明文會加密成同一個密文。

    **詳解**　(a) 全部都在 mod 26 下計算：

    $$E(m_1+m_2)=7(m_1+m_2)=7m_1+7m_2=E(m_1)+E(m_2)$$

    (b) ${7\cdot15=105=4\cdot26+1}$，所以 ${7^{-1}\equiv15\pmod{26}}$。取 ${D(c)=15c\bmod26}$：${D(E(m))=15\cdot7m=105m\equiv m}$。

    (c) ${\gcd(13,26)=13\ne1}$：例如 ${E(0)=0}$、${E(2)=26\equiv0}$，兩個不同的明文得到同一個密文，沒辦法解密。

    **答案**：(b) ${D(c)=15c\bmod26}$；(c) 13 和 26 不互質，$E$ 不是一對一。

</div>

<div id="ex-104-q1c"></div>

!!! example "104 Q1(c)（4%）"
    <div class="en-q" markdown="1">

    1\. Explain the following terminologies.

    <div class="dim" markdown="1">

    (a) [3%] Partial ordering relation

    (b) [3%] Planar graph

    </div>

    (c) [4%] Left coset

    </div>

    **這題在問什麼**　解釋名詞（terminologies）。(c) 問 left coset（左陪集）是什麼。淡色的 (a) 偏序在 [7.4](#ex-104-q1a)，(b) 平面圖在 [10.3](#ex-104-q1b)。

    解釋名詞要寫三樣：**定義**、**例子**，最好再加一個**重要的性質**。

    **怎麼解**

    1. 寫出定義：$H$ 是群 $G$ 的子群、$a\in G$，$aH={\{a*h: h\in H\}}$。
    2. 舉一個小例子，把左陪集全部列出來：$Z_8$、$H=\{0,4\}$。
    3. 補一句最重要的性質：左陪集兩兩不是一樣就是不相交，大小都是 $|H|$，所以把 $G$ 分成一樣大的幾塊（Lagrange 定理）。

    **詳解**　H 是群 G 的子群、$a\in G$，**左陪集** $aH={\{a*h: h\in H\}}$。同一個 H 的左陪集兩兩**不是完全一樣就是完全不相交**，而且大小都是 $|H|$，所以它們把 G 分成大小相同的幾塊（Lagrange 定理的證明就靠這個）。例：$\mathbb Z_8$、$H=\{0,4\}$：${1+H}=\{1,5\}$。

    全部列出來：${0+H}=\{0,4\}$、${1+H}=\{1,5\}$、${2+H}=\{2,6\}$、${3+H}=\{3,7\}$（$4+H$ 又是 $\{0,4\}$，以此類推）。8 個元素剛好分成 4 塊、每塊 2 個，$8={4\times2}$。

<div class="vq" data-qid="v-104-q1c" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q1(c).** 同樣是陪集：解釋右陪集和 Lagrange 定理，再實際列出陪集。

<div class="en-q" markdown="1">

(a) Explain the terminology *right coset*, and state Lagrange's theorem.

(b) Let ${G=(Z_{12},+)}$ and ${H=\{0,4,8\}}$. List all the left cosets of $H$ in $G$. How many are there?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　右陪集 ${Hg=\{hg:h\in H\}}$。Lagrange 定理：有限群的子群的階整除群的階，陪集的個數是 ${|G|/|H|}$。(b) 加法群裡左陪集寫成 ${g+H}$。

    **詳解**　(a) $H$ 是 $G$ 的子群、${g\in G}$，右陪集是 ${Hg=\{hg:h\in H\}}$（左陪集是 $gH$）。同一個子群的陪集兩兩不相交、大小都是 $|H|$，把 $G$ 分成好幾塊。Lagrange 定理：$G$ 是有限群時，$|H|$ 整除 $|G|$，陪集的個數是 ${|G|/|H|}$。

    (b)

    - ${0+H=\{0,4,8\}}$
    - ${1+H=\{1,5,9\}}$
    - ${2+H=\{2,6,10\}}$
    - ${3+H=\{3,7,11\}}$

    ${4+H=H}$，又回到第一個，所以一共 4 個，就是 ${12/3}$。加法群是交換群，左陪集和右陪集一樣。

    **答案**：(b) 4 個：$\{0,4,8\}$、$\{1,5,9\}$、$\{2,6,10\}$、$\{3,7,11\}$。

</div>

<div id="ex-104-q7"></div>

!!! example "104 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. [10%] Prove that an integral domain ${(T,+,\cdot)}$ is a field if it is finite.

    </div>

    **這題在問什麼**　整環（integral domain）是有乘法單位元素 1 的交換環，而且**沒有零因子**（$ab=0$ 就一定 $a=0$ 或 $b=0$）；體（field）是每個不是 0 的元素都有乘法反元素（[11.0](#u11-0) 的「環與體」）。要證明：整環 $T$ 如果只有有限個元素，它一定是體。原題把整環記作 $T$，下面的詳解寫成 $D$。

    **怎麼解**

    1. 任取 $a\ne0$，要找 $x$ 讓 $ax=1$。
    2. 看函數 $f(x)=ax$：用「沒有零因子」證明它一對一。
    3. 有限集合到自己的一對一函數一定映成，所以 1 也會被對到。

    **詳解**　D 是有限整環，取任何 $a\ne0$，要找到 a 的乘法反元素。

    看函數 $f(x)=ax$（$x\in D$）：

    - **一對一**：$ax=ay$ ⇒ $a{(x-y)}=0$。整環沒有零因子、$a\ne0$，所以 ${x-y}=0$，$x=y$。
    - **D 是有限集合**，一對一的 $f:D\to D$ 一定是映成。所以存在 x 使得 $ax=1$，x 就是 a 的反元素。

    每個不是 0 的元素都有反元素，D 是體。∎ 推論：$\mathbb Z_p$（p 是質數）沒有零因子，又是有限的，所以是體。

<div class="vq" data-qid="v-104-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q7.** 同樣是整環和體：判斷 $Z_n$ 什麼時候是整環，再找 $Z_{12}$ 的零因子。

<div class="en-q" markdown="1">

(a) Prove that ${(Z_n,+,\cdot)}$, ${n\ge2}$, is an integral domain if and only if $n$ is prime.

(b) Find a zero divisor in $Z_{12}$, and explain why $Z_{12}$ is not a field.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) $n$ 是合數，就有 ${n=ab}$ 造出零因子；$n$ 是質數時，${ab\equiv0}$ 推出 $n$ 整除 $a$ 或 $b$（質數的性質）。(b) ${12=3\times4}$。

    **詳解**　(a) $Z_n$ 是有 1 的交換環，只要看有沒有零因子。

    - $n$ 是合數：${n=ab}$，${1\lt a,b\lt n}$。$a$、$b$ 在 $Z_n$ 裡都不是 0，但 ${ab\equiv0}$，有零因子，不是整環。
    - $n$ 是質數：如果 ${ab\equiv0\pmod n}$，$n$ 整除 $ab$；質數整除乘積就整除其中一個，所以 ${a\equiv0}$ 或 ${b\equiv0}$，沒有零因子，是整環。$Z_n$ 是有限的，照原題的結論它還是體。

    (b) ${3\cdot4=12\equiv0\pmod{12}}$，3 和 4 都不是 0，所以 3（和 4）是零因子。體裡每個非零元素都有反元素；如果 3 有反元素，${4=3^{-1}(3\cdot4)=3^{-1}\cdot0=0}$，矛盾。所以 $Z_{12}$ 不是體。

    **答案**：(b) 例如 ${3\cdot4}$ ＝ 12 ≡ 0，3 是零因子，所以 $Z_{12}$ 不是體。

</div>

### 11.2 觀念小考 {#u11-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 在 $(\mathbb Z_{12},+)$ 裡，8 的 order 是多少？

1. 8
2. 4
3. 3
4. 12

??? quiz "看解析"
    **C**。$\frac{12}{\gcd(8,12)}=\frac{12}4=3$：8、16≡4、24≡0，三步回到 0。B 是 gcd 本身。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** $\mathbb Z_{15}^*$ 有幾個元素？

1. 8
2. 14
3. 15
4. 10

??? quiz "看解析"
    **A**。$\varphi(15)=\varphi(3)\varphi(5)=2\times4=8$：1、2、4、7、8、11、13、14。B 是把 1 到 14 全部算進去，但 3、5、6、9、10、12 跟 15 不互質，沒有乘法反元素。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 一個有 12 個元素的群，下面哪一個**不可能**是某個子群的大小？

1. 4
2. 6
3. 3
4. 5

??? quiz "看解析"
    **D**。Lagrange 定理：子群的大小要整除 12，可能的只有 1、2、3、4、6、12。5 不整除 12。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** $7^{100}\bmod15$ 是多少？

1. 7
2. 1
3. 4
4. 13

??? quiz "看解析"
    **B**。$\gcd(7,15)=1$、$\varphi(15)=8$，$100=8\times12+4$，所以 $7^{100}\equiv7^4$。$7^2=49\equiv4$，$7^4\equiv16\equiv1$。其實 7 的 order 是 4（7、4、13、1），整除 8，跟 Lagrange 一致。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-5.** 下面哪一個是體（field）？

1. $\mathbb Z_6$
2. 整數 $\mathbb Z$
3. $\mathbb Z_7$
4. $\mathbb Z_8$

??? quiz "看解析"
    **C**。7 是質數，1 到 6 都跟 7 互質，每個都有乘法反元素。$\mathbb Z_6$、$\mathbb Z_8$ 有零因子（$2\cdot3\equiv0$、$2\cdot4\equiv0$）；$\mathbb Z$ 裡 2 沒有整數的倒數。

</div>

**W-1.** 寫出 $\mathbb Z_9^*$ 的所有元素和大小。2 是不是它的生成元？

??? quiz "看參考答案"
    - **元素（6 個）**：1～8 裡跟 9 互質的：1、2、4、5、7、8；$\varphi(9)=9-3=6$。
    - **2 的次方**：$2,4,8,16\equiv7,14\equiv5,10\equiv1$，第 6 次才回到 1。
    - **是生成元**：2 的 order 是 6，等於群的大小，次方跑遍了全部 6 個元素，所以 $\mathbb Z_9^*$ 是循環群，2 是生成元。

**W-2.** 用 Euler 定理算 $3^{2027}\bmod20$。

??? quiz "看參考答案"
    - **可以用 Euler 定理**：$\gcd(3,20)=1$，$\varphi(20)=20\cdot\frac12\cdot\frac45=8$，所以 $3^8\equiv1$。
    - **指數 mod 8**：$2027=8\times253+3$，所以 $3^{2027}\equiv3^3=27$。
    - **答案（7）**：$27\bmod20=7$。

    我用程式直接算 $3^{2027}\bmod20$，也是 7。

### 11.3 考古題變化題 {#u11-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 [102 Q8](#ex-102-q8)・換數字）(a) $(\mathbb Z_{12},+)$ 的所有生成元 (b) $(\mathbb Z_7-\{0\},\times)$ 的所有生成元 (c) 12 個元素的循環群有幾個生成元？

??? quiz "看完整解答"
    - **跟原題差在哪**：群的大小換了。(b) 的 7 是質數，乘法群有 6 個元素，要一個一個算次方。
    - **(a)**：$a$ 是生成元 ⇔ $\gcd(a,12)=1$：**1、5、7、11**。
    - **(b)**：算每個元素的次方（mod 7），看第一次回到 1 是第幾次：
        - 2：2、4、1 → order 3，不是
        - 3：3、2、6、4、5、1 → order 6，**是**
        - 4：4、2、1 → order 3；6：6、1 → order 2
        - 5：5、4、6、2、3、1 → order 6，**是**
        - 答案 **3、5**。
    - **(c)**：$\varphi(12)=$ **4** 個（跟 (a) 一樣，12 個元素的循環群都跟 $\mathbb Z_{12}$ 同構）。

    我用程式把每個元素的次方都算過，答案一樣。


**考古變化 2.**（改自 [107 Q4、Q5](#ex-107-q4)・換數字）(a) $(\mathbb Z_{12},+)$ 中 8 的 order (b) $|\mathbb Z_{100}^*|$ (c) 37 在 $\mathbb Z_{100}^*$ 裡的反元素

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，三小題的方法都一樣。
    - **(a)**：$8,16\equiv4,12\equiv0$，加 3 次回到 0；或用公式 $\frac{12}{\gcd(8,12)}=\frac{12}{4}=3$。答案 **3**。
    - **(b)**：$100=2^2\times5^2$，$\varphi(100)=(4-2)(25-5)=2\times20=$ **40**。
    - **(c)** 歐幾里得：$100=2\times37+26$、$37=1\times26+11$、$26=2\times11+4$、$11=2\times4+3$、$4=1\times3+1$。往回代：
        - $1=4-3=4-(11-2\times4)=3\times4-11$
        - $\phantom{1}=3\times(26-2\times11)-11=3\times26-7\times11$
        - $\phantom{1}=3\times26-7\times(37-26)=10\times26-7\times37$
        - $\phantom{1}=10\times(100-2\times37)-7\times37=10\times100-27\times37$
        - 所以 $37^{-1}\equiv-27\equiv$ **73** $\pmod{100}$。驗算 $37\times73=2701=27\times100+1$ ✓。

    我用程式算過，答案一樣。


**考古變化 3.**（改自 [103 Q7](#ex-103-q7)・換數字）算 (a) $7^{2023}\bmod13$ (b) $11^{100}\bmod35$

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 跟原題一樣用 Fermat；(b) 的 35 不是質數，要改用 Euler 定理 $a^{\varphi(n)}\equiv1$（$\gcd(a,n)=1$）。
    - **(a)**：13 是質數，$7^{12}\equiv1$。$2023=12\times168+7$，只要算 $7^7$：
        - $7^2=49\equiv10$、$7^4\equiv10^2=100\equiv9$
        - $7^7=7^4\cdot7^2\cdot7\equiv9\times10\times7=630\equiv630-48\times13=6$
        - 答案 **6**。
    - **(b)**：$\varphi(35)=(5-1)(7-1)=24$，$\gcd(11,35)=1$，所以 $11^{24}\equiv1$。$100=24\times4+4$，只要算 $11^4$：
        - $11^2=121\equiv121-105=16$、$11^4\equiv16^2=256\equiv256-245=11$
        - 答案 **11**。

    我用程式直接算過這兩個次方的餘數，答案一樣。


**考古變化 4.**（改自 [103 Q8](#ex-103-q8)・換數字）$p=3$、$q=5$。寫出 $\mathbb Z_3^*\times\mathbb Z_5^*$ 和 $\mathbb Z_{15}^*$ 之間的同構對應，並驗證一組乘法。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題證明一般的 $p,q$；這題代具體的數字，把對應表真的寫出來，看懂同構在做什麼。
    - **對應方式**：$x\in\mathbb Z_{15}^*$ 對到 $(x\bmod3,\ x\bmod5)$。中國剩餘定理保證這是一對一、映成。
    - **對應表**（兩邊都有 $2\times4=8=\varphi(15)$ 個元素）：

        | $(u,v)$ | $x$ |
        |---|---|
        | (1, 1) | 1 |
        | (1, 2) | 7 |
        | (1, 3) | 13 |
        | (1, 4) | 4 |
        | (2, 1) | 11 |
        | (2, 2) | 2 |
        | (2, 3) | 8 |
        | (2, 4) | 14 |

    - **驗證保持乘法**：$(2,3)*(2,4)=(4\bmod3,\ 12\bmod5)=(1,2)$，對到 7；另一邊 $8\times14=112=7\times15+7\equiv7$ ✓。

    我用程式把 8 × 8 種乘法全部對照過，兩邊都一樣。


**考古變化 5.**（改自 [107 Q6](#ex-107-q6)・換運算）在 $\mathbb Z\times\mathbb Z$ 上定義 $(a,b)\oplus(c,d)=(a+c-1,\ b+d+3)$。求 (a) $3(2,1)$（三個 $(2,1)$ 相加）(b) 單位元素 (c) $(a,b)$ 的反元素

??? quiz "看完整解答"
    - **跟原題差在哪**：常數換了（$-1$、$+3$），單位元素和反元素要重新解，不能背原題的答案。
    - **(a)**：$(2,1)\oplus(2,1)=(3,5)$，再 $\oplus(2,1)=(4,9)$。答案 **(4, 9)**。
    - **(b)**：要 $(a+e_1-1,\ b+e_2+3)=(a,b)$，得 $e_1=1$、$e_2=-3$。答案 **(1, −3)**。
    - **(c)**：要 $(a+c-1,\ b+d+3)=(1,-3)$，得 $c=2-a$、$d=-6-b$。答案 **$(2-a,\ -6-b)$**。
    - **驗算**：$(2,1)\oplus(0,-7)=(2+0-1,\ 1-7+3)=(1,-3)$ ✓。

    我用程式在小範圍內檢查過單位元素和反元素，答案一樣。


**考古變化 6.**（改自 [102 Q9](#ex-102-q9)・換數字）把 26 個字母當成 $\mathbb Z_{26}$，加密函數 $E(m)=7m\bmod26$。(a) 找出解密函數 (b) 為什麼不能用 $E(m)=13m\bmod26$？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要你自己找 $k$；這題給了 $k=7$，要算出模反元素，再說明「$k$ 跟 26 不互質」會出什麼事。
    - **(a)**：要找 $7^{-1}\bmod26$。$26=3\times7+5$、$7=1\times5+2$、$5=2\times2+1$，往回代：$1=5-2\times2=5-2(7-5)=3\times5-2\times7=3(26-3\times7)-2\times7=3\times26-11\times7$。所以 $7^{-1}\equiv-11\equiv15$。解密 **$D(c)=15c\bmod26$**。驗算 $7\times15=105=4\times26+1$ ✓。
    - **(b)**：$\gcd(13,26)=13\ne1$，13 沒有模反元素，解不回來。例如 $E(1)=13$、$E(3)=39\equiv13$，兩個不同的字母加密成同一個，收到 13 不知道原本是哪一個。

    我用程式把 26 個字母加密再解密過，都回到原本的字母。


**考古變化 7.**（改自 [104 Q1(c)](#ex-104-q1c)・換群）$G=(\mathbb Z_{12},+)$、$H=\{0,4,8\}$。寫出 $H$ 的所有左陪集，並用它們說明 Lagrange 定理。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問定義；這題實際算出陪集，看「大小相同、互不相交、剛好分完」。
    - **先確認 $H$ 是子群**：$4+4=8$、$4+8=12\equiv0$、$8+8=16\equiv4$，加法封閉，0 在裡面，4 和 8 互為反元素。
    - **左陪集** $a+H$：
        - $0+H=\{0,4,8\}$
        - $1+H=\{1,5,9\}$
        - $2+H=\{2,6,10\}$
        - $3+H=\{3,7,11\}$
        - （$4+H$ 又回到 $\{4,8,0\}$，跟 $0+H$ 一樣。）
    - **Lagrange**：4 個陪集大小都是 3、兩兩不相交，剛好把 12 個元素分完，所以 $|G|=4\times|H|$，$|H|$ 整除 $|G|$。

    我用程式把 12 個元素各自加上 $H$，答案一樣。


**考古變化 8.**（改自 [104 Q7](#ex-104-q7)・反過來問）原題證明「有限的整環一定是體」。(a) 拿掉「有限」，整環還一定是體嗎？(b) $\mathbb Z_6$ 是整環嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：看證明裡哪個條件不能少。原題用到「有限集合上一對一的函數一定映成」，無限集合不一定。
    - **(a) 不一定**：整數 $\mathbb Z$ 是整環（交換、有 1、沒有零因子），但 2 沒有乘法反元素（沒有整數 $x$ 使 $2x=1$），所以不是體。原題的函數 $f(x)=2x$ 在 $\mathbb Z$ 上一對一，但不映成（打不到奇數）。
    - **(b) 不是**：$2\times3=6\equiv0$，但 2、3 都不是 0，有零因子。所以 $\mathbb Z_6$ 不是整環，也不是體。
    - **一般結論**：$\mathbb Z_n$ 是整環 ⇔ $n$ 是質數 ⇔ $\mathbb Z_n$ 是體。


### 單元 11 小考 {#u11-quiz}

<div class="mcq" data-ans="2" markdown="1">

**11-1.** $(\mathbb Z_{10},+)$ 的生成元是？

1. 1、2、5
2. 1、3、7、9
3. 只有 1
4. 2、4、6、8

??? quiz "看解析"
    **B**。a 是生成元 ⇔ $\gcd(a,10)=1$，共 $\varphi(10)=4$ 個。2 不行：2、4、6、8、0，永遠是偶數。

</div>

<div class="mcq" data-ans="3" markdown="1">

**11-2.** $\varphi(36)$ 是多少？

1. 6
2. 18
3. 12
4. 24

??? quiz "看解析"
    **C. 12**。$36=2^2\cdot3^2$，$\varphi(36)=36\cdot\frac12\cdot\frac23=12$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**11-3.** $3^{100}\bmod7$ 是多少？

1. 1
2. 3
3. 2
4. 4

??? quiz "看解析"
    **D. 4**。Fermat：$3^6\equiv1\pmod7$。$100=6\times16+4$，所以 $3^{100}\equiv3^4=81=11\times7+4\equiv4$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**11-4.** $\mathbb Z_6$ 為什麼不是體？

1. $2\cdot3\equiv0$，2 和 3 是零因子，沒有乘法反元素
2. $\mathbb Z_6$ 沒有加法反元素
3. $\mathbb Z_6$ 是無限集合
4. $\mathbb Z_6$ 的乘法沒有交換律

??? quiz "看解析"
    **A**。體裡不是 0 的元素都要有乘法反元素。如果 2 有反元素 b，$3=3\cdot(2b)=(3\cdot2)b=0$，矛盾。有零因子就不可能是體（也不是整環）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**11-5.** 在 $\mathbb Z_7^*$ 裡，2 的 order 是多少？

1. 6
2. 3
3. 2
4. 7

??? quiz "看解析"
    **B. 3**。2、4、8≡1，第 3 次就回到 1。3 整除 $|\mathbb Z_7^*|=6$，符合 Lagrange 定理。2 不是生成元，3 和 5 才是。

</div>

**11-6.** 證明：在 $(\mathbb Z_n,+)$ 中，a 是生成元若且唯若 $\gcd(a,n)=1$。

??? quiz "看參考答案"
    a 能生成全部 ⇔ 1 在 a 的倍數裡 ⇔ 存在 k 使 $ka\equiv1\pmod n$ ⇔ a 在 mod n 下有反元素 ⇔ $\gcd(a,n)=1$（[5.2](#u5-2)：$ka+tn=1$ 有整數解若且唯若 $\gcd(a,n)=1$）。

    反過來，能得到 1，就能得到 $1+1+\cdots$ 也就是每一個元素，所以是生成元。∎

**11-7.** 用 Euler 定理算 $7^{222}\bmod10$。

??? quiz "看參考答案"
    $\gcd(7,10)=1$，$\varphi(10)=4$，$7^4\equiv1$。$222=4\times55+2$，所以 $7^{222}\equiv7^2=49\equiv$ **9**。

## 綜合小考：混合題型 {#mix}

這一節故意把題型打散，練習「先判斷要用哪個工具」。建議在複習日限時 40 分鐘做完。

**M-1.** 8 個不同的人分成 3 組（組沒有名字），每組至少 1 人？

??? quiz "看答案"
    人不同（球不同）、組沒有名字（箱子相同）、每組至少 1 人（不空）→ $S(8,3)$。

    用 Stirling 的公式一：先算 onto 到 3 個有編號的組，再除以 $3!$：

    $$\begin{aligned}S(8,3)&=\frac{3^8-3\cdot2^8+3\cdot1^8}{3!}\\&=\frac{6561-768+3}{6}\\&=\frac{5796}{6}=966\end{aligned}$$

    答案 **966**（也可以把 Stirling 表多填一列：$S(8,3)=S(7,2)+3S(7,3)=63+903=966$）。

**M-2.** 長度 10 的二進位字串中，1 出現偶數次的機率？

??? quiz "看答案"
    字串（有順序）→ EGF。1 出現偶數次用 $\cosh x$，0 不限用 $e^x$：

    $$\begin{aligned}&\cosh x\cdot e^x\\&=\frac{e^x+e^{-x}}{2}\cdot e^x\\&=\frac{e^{2x}+1}{2}\end{aligned}$$

    $n=10$：個數 $\frac{2^{10}+0}{2}=512$（常數 $\frac12$ 只影響 $n=0$），全部 $2^{10}=1024$ 個，機率 **$\frac12$**。

**M-3.** 買 12 顆糖，口味有 4 種，每種至多 5 顆？

??? quiz "看答案"
    $x_1+x_2+x_3+x_4=12$、$0\le x_i\le5$（糖相同、口味不同 → 重複組合）。

    - 不管上限：$\binom{12+3}{3}=\binom{15}{3}=455$
    - 某 1 種 $\ge6$：先塞 6，剩 6，$\binom{6+3}{3}=\binom93=84$；選哪種 4 → 336
    - 某 2 種 $\ge6$：先塞 12，剩 0，$\binom33=1$；選哪兩種 $\binom42=6$ → 6
    - 某 3 種 $\ge6$：要 18 ＞ 12，不可能

    $455-336+6=$ **125**。

**M-4.** $a_n=6a_{n-1}-9a_{n-2}$，$a_0=2$、$a_1=3$？

??? quiz "看答案"
    特徵方程 $r^2-6r+9=(r-3)^2=0$，重根 3 → $a_n=(A+Bn)3^n$。

    - $a_0$：$A=2$
    - $a_1$：$(2+B)\times3=3$ → $B=-1$

    **$a_n=(2-n)3^n$**。驗算 $a_2=6\times3-9\times2=0$，公式 $(2-2)\times9=0$ ✓。

**M-5.** 求 $11^{-1}\bmod 26$。

??? quiz "看答案"
    $26=2\cdot11+4$、$11=2\cdot4+3$、$4=3+1$。$1=4-3=4-(11-2\cdot4)=3\cdot4-11=3(26-2\cdot11)-11=3\cdot26-7\cdot11$。$11^{-1}\equiv-7\equiv19$。驗算 $11\times19=209=8\times26+1$ ✓。

**M-6.** 用 $1\times1$、$1\times3$ 的磁磚鋪 $1\times n$，寫出遞迴與初始值。

??? quiz "看答案"
    看最後一塊：$1\times1$ → 前面 $n-1$ 格 $a_{n-1}$；$1\times3$ → 前面 $n-3$ 格 $a_{n-3}$。

    $a_n=a_{n-1}+a_{n-3}$，初始值 $a_0=1$（空的走道，什麼都不放算一種）、$a_1=1$、$a_2=1$（只能全用 $1\times1$）。

    檢查 $a_3=a_2+a_0=2$：三塊 $1\times1$，或一塊 $1\times3$ ✓。

## 資源 {#res}

- **Grimaldi《Discrete and Combinatorial Mathematics》**：中山題目的風格最接近這本，第 1、5、8、9、10 章（計數、函數、排容、生成函數、遞迴）最重要。
- **[MIT 6.042J Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)**：免費課本和影片，計數、生成函數、數論、機率講得很清楚，可以補觀念。
- **中山歷屆考古題**：[圖資處碩士班考古題頁](https://lis.nsysu.edu.tw/p/412-1001-6014.php?Lang=zh-tw)，資工系 PDF 檔名是 `infoe_年度.pdf`。
