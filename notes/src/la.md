# 線性代數：從中山與中正考古題學

116 學年度起，中山資工碩甲組第二節改考「**離散數學與線性代數**」，線代第一次出現在甲組，沒有考古題。這份教材用最接近的兩份考卷來準備：

1. **中山資工系自己出的線代題**：乙組「工程數學」100–115 年每年都有 2–3 題線代，是資工系老師出的，最能看出中山的出題風格。
2. **中正資工「數學」108–115 年**：前 50 分線代、後 50 分離散，**跟中山新考卷的格式一模一樣**。
3. 中興資工甲組也考「離散數學與線性代數」，但試題沒有公開在網路上，只能到中興圖書館查。

每個單元的結構都一樣：

1. **觀念課**（每個單元的第 0 節）：用小例子和圖像從頭講，不假設你記得大學教過的東西。
2. **做法**：每種題型一個步驟模板，照著做就不會漏。
3. **考古題詳解**：標註學校、年份、題號和配分。
4. **換你試試**：先自己寫（可以用手寫作答板），再打開答案。
5. **觀念小考**：選擇題，練是非題和觀念題的判斷。

!!! key "看不懂的時候"
    1. 先讀單元開頭的觀念課，做完觀念課最後的「換你試試」。
    2. 還是不懂：照[學習方法頁的範本](method.html#ai)問 AI 家教，或看每個單元的「還不懂？看別人怎麼講」。
    3. 懂了以後回來做考古題，確認自己真的會算。考試不能用計算機，**手算要練到又快又準**。

## 0. 線代怎麼考、怎麼準備 {#u0}

| 主題 | 中山乙組（100–115） | 中正（108–115） | 教材 |
|---|---|---|---|
| 解方程組、通解、LU、Cramer | 101、102、104、110、114 | 112、115 | [單元 1](#u1) |
| 反矩陣、行列式、矩陣代數 | 100、102、106、109、111–114 | 109、112 | [單元 2](#u2) |
| 向量空間、基底、rank、四大子空間 | 100、102、108、109 | **108–115 每年** | [單元 3](#u3) |
| 線性轉換（矩陣表示、旋轉、kernel） | 102、105、109、111 | 110、112、114、115 | [單元 4](#u4) |
| 特徵值、對角化、$A^n$ | **100、102–111、113、115** | 109、111–114 | [單元 5](#u5) |
| 內積、投影、Gram–Schmidt、最小平方 | 100、103、112 | 108–113、115 | [單元 6](#u6) |
| 對稱矩陣、正交對角化、SVD | 104、107、115 | 108、109、110、112、115 | [單元 7](#u7) |
| 是非題、選擇題（觀念判斷） | 108、109 | 112、113 | [單元 8](#u8) |

!!! key "讀這張表的方法"
    - **中山偏計算**：16 年裡有 13 年考特徵值或對角化，其次是解方程組、反矩陣、行列式。題目幾乎都是課本例題的難度，**只要步驟熟就拿得到分**。
    - **中正偏觀念**：向量空間（子空間、基底、rank、維度）每年都考，內積和投影也幾乎每年考，還常出選擇題、是非題。
    - 新考卷是中山老師出題、中正的格式，所以**兩種都要準備**：先把計算題型練熟（單元 1、2、5），再補觀念（單元 3、4、6），最後做單元 8 的是非題。
    - **中山乙組 103 Q4 和中正 111 Q4 是同一個矩陣**（Anton《Elementary Linear Algebra》的例題）。兩校都大量用課本例題，所以多做課本例題是最有效的練習。

**建議讀的順序**：單元 1 解方程組 → 2 反矩陣與行列式 → 3 向量空間 → 4 線性轉換 → 5 特徵值與對角化 → 6 內積與正交 → 7 對稱矩陣與 SVD → 8 是非題總整理。前面的單元是後面的工具（例如求特徵向量就是單元 1 的「解齊次方程組」），一定要照順序。

!!! trap "考試時間怎麼抓"
    新考卷離散和線代在同一節，如果各半，線代大約 50 分鐘。中正的線代部分通常 5–7 題，等於**每題 7–10 分鐘**。所以 3×3 的反矩陣、行列式、特徵值都要能在 5 分鐘內算完，而且**每一題都要驗算**（代回去看看對不對），這是不能用計算機時最重要的習慣。

## 單元 1：矩陣與線性方程組 {#u1}

!!! key "一句話重點"
    解方程組只有一個方法：**列運算化簡到「階梯形」，再從最下面往上讀答案**。會不會有解、有幾個解，看化簡後的形狀就知道。

#### 考卷上的英文：先看懂題目在問什麼

考卷是英文的。題目看不懂，會算也拿不到分。先認得這些字（右欄是考古題的原句）：

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| system of linear equations | 線性方程組 | find all solutions to the following system of linear equations（中山 114） |
| unknowns | 未知數 | a system of linear equations in five unknowns（中山 110） |
| augmented matrix | 增廣矩陣：係數和常數排在一起 | The following matrix describes a system of linear equations（中山 110） |
| Gaussian elimination | 高斯消去法：化到階梯形，再往上代 | Using Gaussian elimination, find all solutions（中山 114） |
| Gauss–Jordan elimination | 高斯–喬登消去法：一路化到 RREF | by using Gauss-Jordon elimination（中山 102，原題把 Jordan 拼錯了） |
| (reduced) row echelon form | （簡化）列階梯形 | its reduced row echelon form（中正 110） |
| general solution | 通解：把所有的解用參數寫出來 | What is the general solution to this system?（中山 110） |
| homogeneous | 齊次：等號右邊全是 0 | Consider the homogeneous linear system Ax = 0（中正 112） |
| trivial solution | 零解：未知數全部是 0 | Ax = 0 has only the trivial solution（中山 109） |
| consistent | 有解（inconsistent 是無解） | the equation Ax = b is consistent for every b（中山 109） |
| LU-factorization | LU 分解 | Find the LU-factorization of the matrix A（中山 101） |
| Cramer's rule | Cramer 法則 | only by Cramer's law（中山 104，原題寫成 law） |

題目的**動詞**決定你要交出什麼：

| 動詞 | 要你做的事 |
|---|---|
| Find / Compute / Solve | 算出答案，過程要寫 |
| find **all** solutions | 全部的解：無解寫「無解」，無限多解寫通解 |
| Show that / Prove | 證明 |
| Determine whether | 判斷是或不是，再說理由 |
| Prove or disprove | 對的就證明，錯的就舉一個反例 |
| Justify your answer / Explain | 一定要寫理由，只寫答案會被扣分 |
| Please show step-by-step operations | 每一步列運算都要寫出來，否則不給分 |

### 1.0 觀念課：方程組其實在問「線交在哪裡」 {#u1-0}

#### 同一個方程組，兩種看法

MIT 線代課（Strang 教授的 18.06）第一堂就用這個例子：

$$\begin{cases}2x-y=0\\-x+2y=3\end{cases}$$

**看法一：一列一列看（row picture）**。每一條方程式（矩陣的一列）是平面上的一條直線。解就是**兩條線的交點**。畫出來，兩條線交在 $(1,2)$。

**看法二：一欄一欄看（column picture）**。把 $x$ 的係數排成一個向量、$y$ 的係數排成另一個向量：

$$x\begin{bmatrix}2\\-1\end{bmatrix}+y\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}0\\3\end{bmatrix}$$

問題變成：**第 1 欄要取幾倍、第 2 欄要取幾倍，加起來才會剛好等於右邊的向量？** 答案是 1 倍和 2 倍：$1\cdot(2,-1)+2\cdot(-1,2)=(0,3)$。所以 $x=1$、$y=2$，跟看法一的答案一樣。

<figure class="fig">
<svg viewBox="0 0 270 262" style="max-width:330px" role="img" aria-label="列的圖：直線 2x−y=0 和直線 −x+2y=3 交在點 (1,2)。">
<path class="ax" d="M8,200 H262 M60,256 V6"/>
<path class="ax" d="M100,196 v8 M140,196 v8 M180,196 v8 M220,196 v8 M56,160 h8 M56,120 h8 M56,80 h8 M56,40 h8"/>
<text class="sm" x="100" y="218" text-anchor="middle">1</text>
<text class="sm" x="140" y="218" text-anchor="middle">2</text>
<text class="sm" x="180" y="218" text-anchor="middle">3</text>
<text class="sm" x="220" y="218" text-anchor="middle">4</text>
<text class="sm" x="48" y="164" text-anchor="end">1</text>
<text class="sm" x="48" y="124" text-anchor="end">2</text>
<text class="sm" x="48" y="84" text-anchor="end">3</text>
<text class="sm" x="48" y="44" text-anchor="end">4</text>
<path class="lb" d="M40,240 L156,8"/>
<path class="lc" d="M12,164 L252,44"/>
<circle cx="100" cy="120" r="6" class="dot"/>
<text x="110" y="146">(1, 2)</text>
<text x="152" y="30" class="tb">2x − y = 0</text>
<text x="262" y="112" class="tc" text-anchor="end">−x + 2y = 3</text>
</svg>
<svg viewBox="0 0 270 262" style="max-width:330px;margin-top:10px" role="img" aria-label="欄的圖：從原點先走 1 倍的第 1 欄 (2,−1)，再走 2 倍的第 2 欄 (−1,2)，剛好走到右邊的向量 (0,3)。">
<path class="ax" d="M8,200 H262 M120,256 V6"/>
<path class="dash" d="M120,200 L83.6,127.2"/>
<path class="ah" d="M80,120 L88.9,126.7 L80,131.2 Z"/>
<path class="arw-b" d="M120,200 L192.8,236.4"/>
<path class="ah-b" d="M200,240 L188.8,240 L193.3,231.1 Z"/>
<path class="arw-b" d="M200,240 L123.6,87.2"/>
<path class="ah-b" d="M120,80 L128.9,86.7 L120,91.2 Z"/>
<path class="arw-a" d="M120,200 L120,88"/>
<path class="ah-a" d="M120,80 L125,90 L115,90 Z"/>
<text x="146" y="257" class="tb" text-anchor="middle">1 × (2, −1)</text>
<text x="168" y="164" class="tb">2 × (−1, 2)</text>
<text x="128" y="66" class="ta">(0, 3)</text>
<text x="74" y="110" class="sm" text-anchor="end">第 2 欄</text>
<text x="112" y="216" class="sm" text-anchor="end">原點</text>
</svg>
<figcaption>上：列的圖，兩條直線交在 (1, 2)。下：欄的圖，1 倍的第 1 欄（藍）接上 2 倍的第 2 欄（藍），剛好走到右邊的 (0, 3)（紅）。兩種看法得到同一個答案。</figcaption>
</figure>

兩種看法以後都會用到：

- **列的圖**用來想「有沒有解、有幾個解」（線會不會交、交在哪）。
- **欄的圖**是單元 3 的主角：$A\mathbf x=\mathbf b$ 有解，等於「$\mathbf b$ 能用 $A$ 的各欄組出來」。

#### 兩條直線只有三種情況

| 情況 | 例子 | 解 |
|---|---|---|
| 交在一點 | ${x+y=3}$<br>${x-y=1}$ | 唯一解 $(2,1)$ |
| 平行不相交 | ${x+y=3}$<br>${x+y=5}$ | **無解**（一個數不可能同時加起來是 3 又是 5） |
| 重合 | ${x+y=3}$<br>${2x+2y=6}$ | **無限多解**（第二條其實就是第一條） |

所以**解的個數只可能是 0、1 或無限多**，不可能剛好 2 個。三個未知數時，每條方程式是空間中的一個平面，道理一樣：三個平面可能交在一點、交在一條線（無限多解），或沒有共同的點（無解）。

#### 增廣矩陣：只寫係數

解方程組時，$x_1$、$x_2$ 這些符號一直抄很浪費時間。方程組

$$\begin{cases}x_1-x_2+x_3=4\\3x_1+2x_2+x_3=2\\4x_1+2x_2+2x_3=8\end{cases}$$

只把係數和等號右邊的數抄下來，寫成**增廣矩陣**（augmented matrix）：

$$\left[\begin{array}{ccc|c}1&-1&1&4\\3&2&1&2\\4&2&2&8\end{array}\right]$$

- 每一**列**（橫的）是一條方程式。
- 每一**欄**（直的）是一個未知數的係數：第 1 欄是 $x_1$、第 2 欄是 $x_2$、第 3 欄是 $x_3$。
- 直線 $|$ 右邊是等號右邊的常數。有的考卷不畫直線（例如中山 110 Q1），要自己看出最後一欄是常數。

#### 三種列運算不會改變解

| 列運算 | 英文 | 寫法 | 對應到方程式 |
|---|---|---|---|
| 交換兩列 | row swap（interchange） | ${R_1\leftrightarrow R_2}$ | 兩條方程式換順序寫 |
| 某一列乘上不是 0 的數 | scaling | ${R_2\div5}$、${-R_3}$ | 方程式兩邊同乘一個數 |
| 把某一列的倍數加到另一列 | row replacement | ${R_2-3R_1}$ | 兩條方程式相減，消掉一個未知數 |

**為什麼解不會變？** 每一種動作都可以「反過來做」回到原來的樣子：換回來、除回來、加回來。所以化簡前的解一定滿足化簡後的方程式，反過來也一樣，兩邊的解完全相同。

**不能乘 0**：乘 0 會把一條方程式變成 $0=0$，等於丟掉一個條件，解會變多，而且沒辦法復原。

$R_2-3R_1$ 的意思是「**新的第 2 列 ＝ 舊的第 2 列 − 3 × 第 1 列**」，第 1 列不動。

#### 化簡的目標：階梯形

用列運算，把左下角的數一個一個消成 0。上面的例子：

**第 1 步**：用第 1 列的 1，把它下面的 3 和 4 消成 0。

$$\left[\begin{array}{ccc|c}1&-1&1&4\\3&2&1&2\\4&2&2&8\end{array}\right]\xrightarrow[R_3-4R_1]{R_2-3R_1}\left[\begin{array}{ccc|c}1&-1&1&4\\0&5&-2&-10\\0&6&-2&-8\end{array}\right]$$

（$R_2-3R_1$：$(3,2,1,2)-3(1,-1,1,4)=(0,5,-2,-10)$。每一個數都要算，**包含直線右邊的數**。）

**第 2 步**：第 2 欄要消掉第 3 列的 6。直接用 5 去消會出現分數；觀察到 $6-5=1$，先做 $R_3-R_2$ 得到 $(0,1,0,2)$，再把它換到第 2 列：

$$\xrightarrow{R_3-R_2}\left[\begin{array}{ccc|c}1&-1&1&4\\0&5&-2&-10\\0&1&0&2\end{array}\right]\xrightarrow{R_2\leftrightarrow R_3}\left[\begin{array}{ccc|c}1&-1&1&4\\0&1&0&2\\0&5&-2&-10\end{array}\right]\xrightarrow{R_3-5R_2}\left[\begin{array}{ccc|c}1&-1&1&4\\0&1&0&2\\0&0&-2&-20\end{array}\right]$$

**第 3 步：從最下面往上代（back substitution）**。最後一列是 $-2x_3=-20$，所以 $x_3=10$；第 2 列是 $x_2=2$；第 1 列 $x_1-2+10=4$，$x_1=-4$。

**驗算**（代回原本的三條方程式）：$-4-2+10=4$ ✓，$3(-4)+2(2)+10=2$ ✓，$4(-4)+2(2)+2(10)=8$ ✓。

這組方程式就是中山乙組 102 Q3(b)。題目指定用 Gauss–Jordan 消去法，要一路化到 RREF，完整原題和寫法在 [1.1](#u1-1)。

!!! key "名詞"
    - **pivot（樞紐）**：每一列從左邊數來第一個不是 0 的數。上面化簡完的 pivot 是 1、1、$-2$。
    - **階梯形（REF，row echelon form）**：每一列的 pivot 都在上一列 pivot 的**右邊**，pivot 下面全是 0，全是 0 的列放最下面。
    - **簡化階梯形（RREF，reduced row echelon form）**：再多做兩件事：pivot 都化成 1、pivot 的**上面**也清成 0。做到 RREF 就能直接讀出答案，不用往上代。
    - **rank（秩）**：化成階梯形以後，不是全 0 的列有幾列，也就是 pivot 有幾個。

階梯形長得像樓梯。下面 ■ 是 pivot（不是 0 的數），$*$ 是什麼數都可以：

$$\text{REF：}\begin{bmatrix}\blacksquare&*&*&*&*\\0&\blacksquare&*&*&*\\0&0&0&\blacksquare&*\\0&0&0&0&0\end{bmatrix}$$

$$\text{RREF：}\begin{bmatrix}1&0&*&0&*\\0&1&*&0&*\\0&0&0&1&*\\0&0&0&0&0\end{bmatrix}$$

RREF 裡，每個 pivot 是 1，而且 **pivot 所在的那一欄，除了 pivot 自己，其他全是 0**。一個矩陣的階梯形有很多種，但 **RREF 只有一種**：不管你用什麼順序化簡，最後的 RREF 都一樣，所以可以拿來對答案。

#### 自由變數：沒有 pivot 的欄可以隨便填

$$\left[\begin{array}{ccc|c}1&2&0&3\\0&0&1&4\end{array}\right]$$

第 1 欄（$x_1$）和第 3 欄（$x_3$）有 pivot，第 2 欄（$x_2$）沒有。

- 有 pivot 的變數叫 **pivot 變數**（basic variable），它的值由方程式決定。
- 沒有 pivot 的變數叫**自由變數**（free variable），沒有任何條件綁住它，**可以隨便填一個數**。

令 $x_2=t$（$t$ 是任意實數），兩條方程式是 $x_1+2t=3$、$x_3=4$：

$$x_1=3-2t,\quad x_2=t,\quad x_3=4$$

寫成向量（這叫**參數式**，parametric form）：

$$\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}3\\0\\4\end{bmatrix}+t\begin{bmatrix}-2\\1\\0\end{bmatrix}$$

$t=0$ 得到 $(3,0,4)$，$t=1$ 得到 $(1,1,4)$，$t=-5$ 得到 $(13,-5,4)$……每一個 $t$ 都是一個解，所以有無限多解。

#### 通解 ＝ 特解 ＋ 齊次解

上面的答案拆成兩塊來看：

- $(3,0,4)$ 是**一個特定的解**（特解，particular solution）：代進原方程式成立。
- $t(-2,1,0)$ 代進「右邊全改成 0」的方程組（**齊次方程組** $A\mathbf x=\mathbf 0$）會得到 0：$-2t+2t=0$、$0=0$。

把一個「代進去得到 0」的東西加到一個解上，等號還是成立。所以：

$$\text{所有的解}=\text{一個特解}+\text{齊次方程組的所有解}$$

畫成圖：齊次方程組的解是**通過原點**的直線（或平面），原方程組的解是把它**平移**到特解那裡的平行線。

<figure class="fig">
<svg viewBox="0 0 300 220" style="max-width:360px" role="img" aria-label="直線 x+2y=0 通過原點；直線 x+2y=3 跟它平行，通過點 p=(3,0)。從 p 沿著方向 (−2,1) 走，都還在 x+2y=3 上。">
<path class="ax" d="M8,140 H292 M80,214 V8"/>
<path class="lb" d="M8,104 L200,200"/>
<path class="la" d="M8,44 L290,185"/>
<path class="arw-a" d="M80,140 L192,140"/>
<path class="ah-a" d="M200,140 L190,135 L190,145 Z"/>
<path class="arw-b" d="M200,140 L127.2,103.6"/>
<path class="ah-b" d="M120,100 L131.2,100 L126.7,108.9 Z"/>
<circle cx="200" cy="140" r="5" class="dot"/>
<text x="14" y="32" class="ta">x + 2y = 3（所有的解）</text>
<text x="196" y="214" class="tb" text-anchor="end">x + 2y = 0（齊次）</text>
<text x="206" y="130">p = (3, 0)</text>
<text x="146" y="96" class="tb" text-anchor="middle">t(−2, 1)</text>
<text x="72" y="156" class="sm" text-anchor="end">原點</text>
</svg>
<figcaption>方程式 x + 2y = 3 的通解是 (3, 0) + t(−2, 1)。藍線是齊次方程式 x + 2y = 0 的解（通過原點），紅線是把藍線平移到特解 p = (3, 0) 得到的平行線。</figcaption>
</figure>

!!! trap "常卡住的地方"
    - **算錯一步就全錯**：每做一次列運算，把新的一列完整寫下來，不要在腦中一次做兩步。最後一定要把答案代回**原本的**方程式驗算。
    - **直線右邊的數也要算**：$R_2-3R_1$ 是整列相減，常數那一格最常忘記。
    - **避免分數**：pivot 不是 1 的時候，先找找看有沒有別的列可以交換，或像上面 $R_3-R_2$ 那樣先湊出 1。真的要除的時候，留到最後再除。
    - **自由變數選哪一個**：選**沒有 pivot** 的那一欄。不要隨便挑一個有 pivot 的變數當參數。

!!! read "還不懂？看別人怎麼講"
    - **MIT 線代課（英文，有字幕）**：Strang 教授〈[Lecture 1: The Geometry of Linear Equations](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/index.html)〉，就是上面「列的圖、欄的圖」的出處。
    - **互動教科書（英文）**：Georgia Tech 的〈[Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/)〉第 1 章 Row Reduction、Parametric Form 兩節，有可以拖拉的圖，把解集合畫出來。
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉（官方雙語字幕）第 1–3 集，用動畫看向量和矩陣在做什麼。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **中文筆記（資工所考生整理）**：[矩陣與線性方程組](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter01/)：定義和定理整理，讀完觀念課後對照。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 解 $x+2y=5$、$3x-y=1$，並說明幾何意義（用列的圖）。

??? quiz "看答案"
    $R_2-3R_1$：$(3,-1,1)-3(1,2,5)=(0,-7,-14)$，也就是 $-7y=-14$，$y=2$；代回第一式 $x+4=5$，$x=1$。

    幾何意義：兩條直線交在一點 $(1,2)$。驗算：$1+4=5$ ✓，$3-2=1$ ✓。

**T-2.** 化簡後得到 $\left[\begin{array}{cc|c}1&3&2\\0&0&5\end{array}\right]$，原方程組有幾個解？

??? quiz "看答案"
    **無解**。第二列是 $0x+0y=5$，也就是 $0=5$，不可能成立。只要化簡後出現「左邊全 0、右邊不是 0」的列，就無解（inconsistent）。

    用列的圖想：原本兩條方程式是兩條**平行**的直線，永遠不會相交。

**T-3.** 化簡後得到 $\left[\begin{array}{cccc|c}1&0&2&-1&3\\0&1&-1&4&0\end{array}\right]$，寫出通解。

??? quiz "看答案"
    pivot 在第 1、2 欄，所以 $x_3$、$x_4$ 是自由變數，令 $x_3=s$、$x_4=t$。

    第 1 列：$x_1+2s-t=3$，$x_1=3-2s+t$。第 2 列：$x_2-s+4t=0$，$x_2=s-4t$。

    $$\mathbf x=\begin{bmatrix}3\\0\\0\\0\end{bmatrix}+s\begin{bmatrix}-2\\1\\1\\0\end{bmatrix}+t\begin{bmatrix}1\\-4\\0\\1\end{bmatrix}$$

    檢查：$s$ 那個向量的第 3 個分量是 1、$t$ 那個向量的第 4 個分量是 1，自由變數自己的位置一定是「1 和 0」。

### 1.1 做法：化簡到 RREF、判斷解的個數 {#u1-1}

**步驟模板（Gauss–Jordan 消去法）**

1. 寫成增廣矩陣 $[A\mid\mathbf b]$。
2. 第 1 欄找一個不是 0 的數當 pivot（最好是 1，必要時交換列），把它**下面**全部消成 0。
3. 蓋住第 1 列，往右下移一格，對剩下的部分重複第 2 步，直到變成階梯形（**到這裡是高斯消去法**，接著可以往上代）。
4. 要 RREF 的話（**Gauss–Jordan**）：從最下面的 pivot 開始，把每個 pivot **上面**消成 0，再把 pivot 除成 1。
5. 判斷解的個數（下表），有解就寫答案，**代回原式驗算**。

| 化簡後看到的 | 結論 | 用 rank 說 |
|---|---|---|
| 有一列是 ${[0\ \cdots\ 0\mid c]}$，${c\ne0}$ | **無解** | ${\operatorname{rank}A<\operatorname{rank}[A\mid b]}$ |
| 沒有上面那種列，每個變數都有 pivot | **唯一解** | ${\operatorname{rank}A=\operatorname{rank}[A\mid b]=n}$（變數個數） |
| 沒有上面那種列，有自由變數 | **無限多解**，自由變數有 ${n-\operatorname{rank}A}$ 個 | ${\operatorname{rank}A=\operatorname{rank}[A\mid b]\lt n}$ |

**從 RREF 寫通解的四個動作**（Interactive Linear Algebra 的寫法）：

1. 把 RREF 的每一列寫回方程式（全 0 的列丟掉）。
2. 每條方程式只留 pivot 變數在左邊，**自由變數移到右邊**。
3. 自由變數各給一個參數，並補上「$x_2=x_2$」這種自己等於自己的式子。
4. 排成「常數向量 ＋ 參數 × 向量」，就是通解。

!!! key "兩個不用算就知道的結論"
    - **齊次方程組** $A\mathbf x=\mathbf 0$ 一定有解（全部填 0，叫零解）。所以它只有兩種情況：只有零解（唯一解），或無限多解。
    - **未知數比方程式多**的齊次方程組（例如 3 條方程式、5 個未知數）一定有無限多解：pivot 最多 3 個（一列最多一個），5 個變數至少剩 2 個自由變數。

!!! example "中山乙組 110 Q1（15%）"
    <div class="en-q" markdown="1">

    1\. (15%) The following matrix describes a system of linear equations in five unknowns: *v*, *w*, *x*, *y*, *z*. What is the general solution to this system?

    $$\left[\begin{array}{ccccc|c}1&5&0&2&-2&4\\0&1&0&0&4&8\\0&0&0&1&7&-2\end{array}\right]$$

    </div>

    **這題在問什麼**　矩陣是一個方程組的增廣矩陣：五個未知數 $v,w,x,y,z$ 依序對應前五欄，直線右邊是常數。general solution 是「通解」：把所有的解用參數寫出來。

    **怎麼解**

    1. 矩陣已經是階梯形了，找出 pivot 和自由變數。
    2. 繼續化到 RREF（把 pivot 上面清成 0），再照「四個動作」寫通解。

    **詳解**　pivot 在第 1、2、4 欄（$v$、$w$、$y$），第 3、5 欄（$x$、$z$）沒有 pivot，是自由變數。**$x$ 那一欄全是 0，表示沒有任何方程式限制 $x$**，它也是自由變數，最容易漏掉。

    化到 RREF：用第 2 列消掉第 1 列的 5，再用第 3 列消掉第 1 列的 2：

    $$\xrightarrow{R_1-5R_2}\left[\begin{array}{ccccc|c}1&0&0&2&-22&-36\\0&1&0&0&4&8\\0&0&0&1&7&-2\end{array}\right]\xrightarrow{R_1-2R_3}\left[\begin{array}{ccccc|c}1&0&0&0&-36&-32\\0&1&0&0&4&8\\0&0&0&1&7&-2\end{array}\right]$$

    寫回方程式，自由變數移到右邊（令 $x=s$、$z=t$）：

    - $v-36t=-32$，$v=-32+36t$
    - $w+4t=8$，$w=8-4t$
    - $y+7t=-2$，$y=-2-7t$

    $$\begin{bmatrix}v\\w\\x\\y\\z\end{bmatrix}=\begin{bmatrix}-32\\8\\0\\-2\\0\end{bmatrix}+s\begin{bmatrix}0\\0\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}36\\-4\\0\\-7\\1\end{bmatrix},\quad s,t\in\mathbb R$$

!!! example "中山乙組 102 Q3（25%）"
    <div class="en-q" markdown="1">

    3\. (25%) Matrices and Linear Systems

    <div class="dim" markdown="1">

    (a) (5%) Given $\mathbf A^{-1}=\begin{bmatrix}1&2&-1\\3&4&2\\0&1&-2\end{bmatrix}$, $\mathbf B^{-1}=\begin{bmatrix}0&1&1\\1&0&1\\-2&3&2\end{bmatrix}$, find $(\mathbf{AB})^{-1}$

    </div>

    (b) (10%) Solve the following linear system by using Gauss-Jordon elimination:

    $$\begin{cases}x_1-x_2+x_3=4\\3x_1+2x_2+x_3=2\\4x_1+2x_2+2x_3=8\end{cases}$$

    Please show step-by-step operations; otherwise, no points will be given.

    (c) (5%) Find Rank(**A**), $\mathbf A=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$

    <div class="dim" markdown="1">

    (d) (5%) Find matrix **A** representing the linear transformation that maps $(x_1, x_2)$ onto $(2x_1-5x_2,\ 3x_1+4x_2)$

    </div>

    </div>

    **這題在問什麼**　一大題分四小題，**每一小題各自獨立**：(a)、(c)、(d) 都叫 $\mathbf A$，但是三個不同的矩陣。這一節做 (b) 和 (c)；淡色的 (a) 用到反矩陣，在 [2.2](#u2-2) 詳解；(d) 是線性轉換，在 [4.1](#u4-1) 詳解。

    - (b) 指定 Gauss–Jordan：要一路化到 **RREF**，而且每一步列運算都要寫出來（otherwise, no points will be given）。
    - (c) 問 rank：化成階梯形，數 pivot。

    **(b) 詳解**　每一步只做一種列運算，並且寫在箭頭上：

    $$\left[\begin{array}{ccc|c}1&-1&1&4\\3&2&1&2\\4&2&2&8\end{array}\right]\xrightarrow[R_3-4R_1]{R_2-3R_1}\left[\begin{array}{ccc|c}1&-1&1&4\\0&5&-2&-10\\0&6&-2&-8\end{array}\right]\xrightarrow{R_3-R_2}\left[\begin{array}{ccc|c}1&-1&1&4\\0&5&-2&-10\\0&1&0&2\end{array}\right]$$

    $$\xrightarrow{R_2\leftrightarrow R_3}\left[\begin{array}{ccc|c}1&-1&1&4\\0&1&0&2\\0&5&-2&-10\end{array}\right]\xrightarrow{R_3-5R_2}\left[\begin{array}{ccc|c}1&-1&1&4\\0&1&0&2\\0&0&-2&-20\end{array}\right]\xrightarrow{R_3\div(-2)}\left[\begin{array}{ccc|c}1&-1&1&4\\0&1&0&2\\0&0&1&10\end{array}\right]$$

    到這裡是階梯形，Gauss–Jordan 還要把 pivot **上面**清成 0：

    $$\xrightarrow{R_1+R_2}\left[\begin{array}{ccc|c}1&0&1&6\\0&1&0&2\\0&0&1&10\end{array}\right]\xrightarrow{R_1-R_3}\left[\begin{array}{ccc|c}1&0&0&-4\\0&1&0&2\\0&0&1&10\end{array}\right]$$

    左邊變成 $I$，右邊直接讀出 $x_1=-4$、$x_2=2$、$x_3=10$。

    **(c) 詳解**　第 2 列開頭是 1，換到最上面當 pivot：

    $$\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{bmatrix}1&0&1&-2\\3&1&4&0\\2&1&3&2\end{bmatrix}\xrightarrow[R_3-2R_1]{R_2-3R_1}\begin{bmatrix}1&0&1&-2\\0&1&1&6\\0&1&1&6\end{bmatrix}\xrightarrow{R_3-R_2}\begin{bmatrix}1&0&1&-2\\0&1&1&6\\0&0&0&0\end{bmatrix}$$

    兩個 pivot，所以 $\operatorname{Rank}(\mathbf A)=2$。

    **看得出來的話更快**：第 1 列 ＝ 第 2 列 ＋ 第 3 列（$(1,0,1,-2)+(2,1,3,2)=(3,1,4,0)$），第 1 列是多餘的；第 2、3 列不成比例，所以 rank 是 2。中山 100 Q3.3 也考了這個矩陣（[3.4](#u3-4)）。

#### 換你試試

**T-1.**（中山乙組 114 Q1，16%）題目指定 Gaussian elimination（化成階梯形再往上代），而且要 find **all** solutions：先判斷有幾個解，無限多解就寫通解。

<div class="en-q" markdown="1">

1\. (16 %) Using Gaussian elimination, find all solutions to the following system of linear equations.

$$\begin{cases}2x_2+3x_3+4x_4=1\\x_1-3x_2+4x_3+5x_4=2\\-3x_1+10x_2-6x_3-7x_4=-4\end{cases}$$

</div>

??? quiz "看答案"
    **怎麼解**：第一條方程式沒有 $x_1$，pivot 不能放在 0 上，先交換列；化成階梯形後數 pivot：4 個未知數、3 個 pivot，會有 1 個自由變數。

    **詳解**　第 1、2 列交換，再用新的第 1 列消掉第 3 列的 $-3$：

    $$\left[\begin{array}{cccc|c}0&2&3&4&1\\1&-3&4&5&2\\-3&10&-6&-7&-4\end{array}\right]\xrightarrow{R_1\leftrightarrow R_2}\left[\begin{array}{cccc|c}1&-3&4&5&2\\0&2&3&4&1\\-3&10&-6&-7&-4\end{array}\right]\xrightarrow{R_3+3R_1}\left[\begin{array}{cccc|c}1&-3&4&5&2\\0&2&3&4&1\\0&1&6&8&2\end{array}\right]$$

    第 3 列的開頭是 1，換到第 2 列當 pivot，再消掉下面的 2：

    $$\xrightarrow{R_2\leftrightarrow R_3}\left[\begin{array}{cccc|c}1&-3&4&5&2\\0&1&6&8&2\\0&2&3&4&1\end{array}\right]\xrightarrow{R_3-2R_2}\left[\begin{array}{cccc|c}1&-3&4&5&2\\0&1&6&8&2\\0&0&-9&-12&-3\end{array}\right]\xrightarrow{R_3\div(-3)}\left[\begin{array}{cccc|c}1&-3&4&5&2\\0&1&6&8&2\\0&0&3&4&1\end{array}\right]$$

    沒有 $[0\ 0\ 0\ 0\mid c]$ 的列，有解；pivot 在第 1、2、3 欄，$x_4$ 是自由變數，令 $x_4=t$。從下往上代：

    - 第 3 列：$3x_3+4t=1$，$x_3=\dfrac{1-4t}3$。
    - 第 2 列：$x_2+6x_3+8t=2$，${x_2=2-2(1-4t)-8t=0}$。
    - 第 1 列：$x_1-3(0)+4x_3+5t=2$，$x_1=2-\dfrac{4-16t}3-5t=\dfrac{2+t}3$。

    $$(x_1,x_2,x_3,x_4)=\left(\tfrac23,\ 0,\ \tfrac13,\ 0\right)+t\left(\tfrac13,\ 0,\ -\tfrac43,\ 1\right),\quad t\in\mathbb R$$

    **驗算**（$t=1$，得 $(1,0,-1,1)$）：$0-3+4=1$ ✓，$1+0-4+5=2$ ✓，$-3+0+6-7=-4$ ✓。

    **答案的寫法不唯一**：令 $t=3s+1$ 代進去，得到同一組解的另一種寫法 ${(1,0,-1,1)+s(1,0,-4,3)}$，沒有分數。兩種都對，因為 $s$ 跑遍所有實數時，$t$ 也跑遍所有實數。

**T-2.**（變化題，練英文題目）For which values of $k$ and $m$ does the system $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=m$ have (a) a unique solution, (b) infinitely many solutions, (c) no solution? 中文：$k$、$m$ 是多少時，方程組有唯一解、無限多解、無解？

??? quiz "看答案"
    **怎麼解**：照常化簡，參數 $k$、$m$ 跟著算；最後一列的 pivot 會變成含 $k$ 的式子，討論它是不是 0。

    $$\left[\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\\1&3&k&m\end{array}\right]\xrightarrow[R_3-R_1]{R_2-R_1}\left[\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&2&k-1&m-1\end{array}\right]\xrightarrow{R_3-2R_2}\left[\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&0&k-5&m-3\end{array}\right]$$

    - (a) $k\ne5$：三個 pivot，**唯一解**。
    - (b) $k=5$、$m=3$：最後一列是 $0=0$，$z$ 自由，**無限多解** $(z,\,1-2z,\,z)$。
    - (c) $k=5$、$m\ne3$：最後一列是 $0=m-3\ne0$，**無解**。

    這種「討論參數」的題目，就是看最後一列的 pivot 會不會變成 0。

### 1.2 LU 分解：消去的過程存起來 {#u1-2}

高斯消去把 $A$ 化成上三角 $U$。把每一步「第 $i$ 列減掉第 $j$ 列的幾倍」的倍數 $\ell_{ij}$ 記下來，放進下三角矩陣 $L$（對角線是 1），就得到 $A=LU$。

- $L$：**L**ower triangular，下三角，放消去用的倍數。
- $U$：**U**pper triangular，上三角，就是消去完的結果。

**為什麼有用**：要解很多個 $A\mathbf x=\mathbf b$（同一個 $A$、不同的 $\mathbf b$）時，消去只要做一次，之後每個 $\mathbf b$ 只要做兩次「代入」：

1. 解 $L\mathbf y=\mathbf b$（$L$ 是下三角：**從上往下**代）。
2. 解 $U\mathbf x=\mathbf y$（$U$ 是上三角：**從下往上**代）。

因為 $A\mathbf x=L(U\mathbf x)=L\mathbf y=\mathbf b$。

**為什麼倍數可以直接放進 $L$**（Strang 的說法）：每一步 $R_i-\ell R_j$ 等於左乘一個「單位矩陣在 $(i,j)$ 位置放 $-\ell$」的矩陣 $E$。全部做完是 $E_k\cdots E_1A=U$，所以 $A=E_1^{-1}\cdots E_k^{-1}U$。而 $E^{-1}$ 就是把 $-\ell$ 改回 $+\ell$（減掉的再加回來），這些反矩陣乘起來，倍數剛好**原封不動**地落在各自的位置。所以 $L$ 不用另外算，消去時記下倍數就好。

!!! example "中山乙組 101 Q6（20%）"
    <div class="en-q" markdown="1">

    6\. (20%)

    6.1 (10%) Find the LU-factorization of the matrix $A=\begin{bmatrix}1&-3&0\\0&1&3\\2&-10&2\end{bmatrix}$,

    6.2 (10%) Use the result of 6.1 to solve

    $$\begin{bmatrix}1&-3&0\\0&1&3\\2&-10&2\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}-5\\11\\-12\end{bmatrix}$$

    </div>

    **這題在問什麼**　6.1 要把 $A$ 拆成「下三角 $L$ × 上三角 $U$」。6.2 指定 Use the result of 6.1：要用 $L$、$U$ 兩次代入來解，不能重新消去或用別的方法。

    **怎麼解**

    1. 對 $A$ 做高斯消去（只用「減掉某列的倍數」，不交換列），每一步記下倍數 $\ell_{ij}$。
    2. 倍數放進 $L$ 的 $(i,j)$ 位置，消完的結果就是 $U$。
    3. 先解 $L\mathbf y=\mathbf b$（從上往下），再解 $U\mathbf x=\mathbf y$（從下往上）。

    **6.1 詳解**

    - 第 2 列第一個數已經是 0，不用消：$\ell_{21}=0$。
    - $R_3-2R_1$：$\ell_{31}=2$，第 3 列變成 $(2,-10,2)-2(1,-3,0)=(0,-4,2)$。
    - 用第 2 列的 1 消掉第 3 列的 $-4$：做 $R_3+4R_2$，也就是 $R_3-(-4)R_2$，所以 $\ell_{32}=-4$。第 3 列變成 $(0,-4,2)+4(0,1,3)=(0,0,14)$。

    $$L=\begin{bmatrix}1&0&0\\0&1&0\\2&-4&1\end{bmatrix},\qquad U=\begin{bmatrix}1&-3&0\\0&1&3\\0&0&14\end{bmatrix}$$

    **注意符號**：$L$ 裡放的是「**減掉**幾倍」的那個數。做的是 $R_3+4R_2$，就是減掉 $-4$ 倍，所以放 $-4$。

    **6.2 詳解**

    解 $L\mathbf y=\mathbf b$（從上往下）：$y_1=-5$；$y_2=11$；$2y_1-4y_2+y_3=-12$，$y_3=-12+10+44=42$。

    解 $U\mathbf x=\mathbf y$（從下往上）：$14x_3=42$，$x_3=3$；$x_2+3x_3=11$，$x_2=2$；$x_1-3x_2=-5$，$x_1=1$。

#### 換你試試

**T-1.**（變化題）Find the LU-factorization of $A=\begin{bmatrix}2&1&1\\4&3&3\\8&7&9\end{bmatrix}$, and use it to solve $A\mathbf x=(4,10,24)^T$.

??? quiz "看答案"
    消去並記倍數：$R_2-2R_1$（$\ell_{21}=2$）得 $(0,1,1)$；$R_3-4R_1$（$\ell_{31}=4$）得 $(0,3,5)$；再 $R_3-3R_2$（$\ell_{32}=3$）得 $(0,0,2)$。

    $$L=\begin{bmatrix}1&0&0\\2&1&0\\4&3&1\end{bmatrix},\qquad U=\begin{bmatrix}2&1&1\\0&1&1\\0&0&2\end{bmatrix}$$

    $L\mathbf y=\mathbf b$：$y_1=4$，$y_2=10-2(4)=2$，$y_3=24-4(4)-3(2)=2$。

    $U\mathbf x=\mathbf y$：$2x_3=2$，$x_3=1$；$x_2+1=2$，$x_2=1$；$2x_1+1+1=4$，$x_1=1$。驗算 $A(1,1,1)=(4,10,24)$ ✓。

### 1.3 Cramer 法則 {#u1-3}

$A$ 是 $n\times n$ 方陣、$\det A\ne0$ 時，$A\mathbf x=\mathbf b$ 的唯一解是

$$x_i=\frac{\det A_i}{\det A},\qquad A_i=\text{把 }A\text{ 的第 }i\text{ 欄換成 }\mathbf b$$

**為什麼**（3Blue1Brown 第 12 集用面積解釋同一件事）：把單位矩陣 $I$ 的第 $i$ 欄換成 $\mathbf x$，叫它 $X_i$。$A$ 乘上 $X_i$，第 $i$ 欄變成 $A\mathbf x=\mathbf b$，其他欄還是 $A$ 的欄，所以 $AX_i=A_i$。兩邊取行列式：$\det A\cdot\det X_i=\det A_i$。而 $\det X_i=x_i$（沿第 $i$ 列展開就看得出來），所以 $x_i=\det A_i/\det A$。

行列式的算法在[單元 2.3](#u2-3)，還沒讀的話先跳過這節，讀完 2.3 再回來。手算 3×3 要算 4 個行列式，比消去法慢，**題目指定用 Cramer 才用**。

!!! example "中山乙組 104 Q4（9%）"
    <div class="en-q" markdown="1">

    4\. (9%) Find the solution of the following equations only by Cramer's law.

    $$\begin{cases}8x_1-4x_2+3x_3=0\\x_1+5x_2-x_3=-5\\-2x_1+6x_2+x_3=-4\end{cases}$$

    </div>

    **這題在問什麼**　解方程組，但 only by Cramer's law（就是 Cramer's rule）：**只能用 Cramer 法則**，用消去法算出答案不給分。

    **怎麼解**

    1. 算係數矩陣的行列式 $\det A$，確定不是 0。
    2. 第 1、2、3 欄輪流換成右邊的 $\mathbf b=(0,-5,-4)$，各算一個行列式。
    3. 各除以 $\det A$，得到 $x_1$、$x_2$、$x_3$。

    **詳解**　沿第 1 列展開（正負號 $+,-,+$）：

    $$\det A=\begin{vmatrix}8&-4&3\\1&5&-1\\-2&6&1\end{vmatrix}=8(5+6)-(-4)(1-2)+3(6+10)=88-4+48=132$$

    第 1 欄換成 $\mathbf b$（第 1 列有個 0，少算一項）：

    $$\det A_1=\begin{vmatrix}0&-4&3\\-5&5&-1\\-4&6&1\end{vmatrix}=0-(-4)(-5-4)+3(-30+20)=-36-30=-66$$

    第 2 欄換成 $\mathbf b$：

    $$\det A_2=\begin{vmatrix}8&0&3\\1&-5&-1\\-2&-4&1\end{vmatrix}=8(-5-4)-0+3(-4-10)=-72-42=-114$$

    第 3 欄換成 $\mathbf b$：

    $$\det A_3=\begin{vmatrix}8&-4&0\\1&5&-5\\-2&6&-4\end{vmatrix}=8(-20+30)-(-4)(-4-10)+0=80-56=24$$

    $$x_1=\frac{-66}{132}=-\frac12,\quad x_2=\frac{-114}{132}=-\frac{19}{22},\quad x_3=\frac{24}{132}=\frac2{11}$$

#### 換你試試

**T-1.** 用 Cramer 法則解 $2x+y=5$、$x-3y=-1$。

??? quiz "看答案"
    $\det A=\begin{vmatrix}2&1\\1&-3\end{vmatrix}=-6-1=-7$。

    $x=\dfrac{\begin{vmatrix}5&1\\-1&-3\end{vmatrix}}{-7}=\dfrac{-15+1}{-7}=2$，$y=\dfrac{\begin{vmatrix}2&5\\1&-1\end{vmatrix}}{-7}=\dfrac{-2-5}{-7}=1$。

    驗算：$4+1=5$ ✓，$2-3=-1$ ✓。

### 1.4 反過來：從通解推回矩陣 {#u1-4}

中正很喜歡把題目反過來問：給你解，問矩陣。只要記住三件事：

- 通解裡**參數前面的向量**都是齊次方程組的解：$A\mathbf n=\mathbf 0$。
- **常數向量**（特解）$\mathbf x_p$ 滿足 $A\mathbf x_p=\mathbf b$。
- $A\mathbf x$ 就是把 $A$ 的各欄照 $\mathbf x$ 的分量加起來（欄的圖，[2.0](#u2-0)），例如 $A(1,1,0)=\mathbf c_1+\mathbf c_2$。

!!! example "中正 115 Q5（5 分）"
    <div class="en-q" markdown="1">

    5\. Suppose we know that $Ax=\begin{bmatrix}2\\4\\2\end{bmatrix}$ and the general solution of $x$ is $\begin{bmatrix}2\\0\\0\end{bmatrix}+s\begin{bmatrix}1\\1\\0\end{bmatrix}+t\begin{bmatrix}0\\0\\1\end{bmatrix}$.

    (1) (1 pt) What is the dimension of the row space of $A$?

    (2) (4 pt) What is $A$?

    </div>

    **這題在問什麼**　告訴你 $A\mathbf x=(2,4,2)$ 的**所有解**長什麼樣子，要你反推 $A$。(1) 問 row space（各列組出來的空間）的維度，(2) 問 $A$ 的每一個數。

    **怎麼解**

    1. $\mathbf x$ 有 3 個分量、右邊也是 3 個分量，所以 $A$ 是 3×3，令三個欄是 $\mathbf c_1,\mathbf c_2,\mathbf c_3$。
    2. 特解代進去：$A\mathbf x_p=\mathbf b$；參數前面的向量代進去：$A\mathbf n=\mathbf 0$。每個式子都會變成「欄的組合」，一個一個解出欄。
    3. (1) 用「自由參數有幾個」算 rank（[3.4](#u3-4) 的 rank–nullity）。

    **(2) 詳解**

    - $A(2,0,0)=2\mathbf c_1=(2,4,2)$，所以 $\mathbf c_1=(1,2,1)$。
    - $A(1,1,0)=\mathbf c_1+\mathbf c_2=\mathbf 0$，所以 $\mathbf c_2=-\mathbf c_1=(-1,-2,-1)$。
    - $A(0,0,1)=\mathbf c_3=\mathbf 0$。

    $$A=\begin{bmatrix}1&-1&0\\2&-2&0\\1&-1&0\end{bmatrix}$$

    **(1) 詳解**　通解有 2 個自由參數，齊次方程組的解是 2 維（nullity $=2$），所以 $\operatorname{rank}A=3-2=1$，**row space 的維度是 1**。也可以直接看 (2) 的答案：三列都是 $(1,-1,0)$ 的倍數。

#### 換你試試

**T-1.**（變化題）3×3 矩陣 $A$ 滿足：$A\mathbf x=(3,-3,6)$ 的通解是 $(0,1,0)+s(1,0,-1)+t(0,1,1)$。求 $A$。

??? quiz "看答案"
    $A(0,1,0)=\mathbf c_2=(3,-3,6)$。$A(1,0,-1)=\mathbf c_1-\mathbf c_3=\mathbf 0$，所以 $\mathbf c_1=\mathbf c_3$。$A(0,1,1)=\mathbf c_2+\mathbf c_3=\mathbf 0$，所以 $\mathbf c_3=(-3,3,-6)$。

    $$A=\begin{bmatrix}-3&3&-3\\3&-3&3\\-6&6&-6\end{bmatrix}$$

    驗算：$A(0,1,0)=(3,-3,6)$ ✓，$A(1,0,-1)=\mathbf 0$ ✓，$A(0,1,1)=\mathbf 0$ ✓。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** $A$ 是 3×5 矩陣，$A\mathbf x=\mathbf 0$ 的解：

1. 只有 $\mathbf x=\mathbf 0$
2. 可能無解
3. 一定有無限多解
4. 要看 $A$ 的數字才知道有沒有無限多解

??? quiz "看解析"
    **C**。齊次方程組一定有解（全 0），所以不會無解。5 個未知數、最多 3 個 pivot（一列最多一個），至少 2 個自由變數，所以一定無限多解。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 下面哪一個**不是**合法的列運算（會改變解）？

1. 交換第 1 列和第 3 列
2. 第 2 列乘以 0
3. 第 3 列加上第 1 列的 $-5$ 倍
4. 第 1 列乘以 $\frac13$

??? quiz "看解析"
    **B**。乘 0 會把那條方程式整個變成 $0=0$，等於刪掉一個條件，解會變多，而且無法反過來復原。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 4 個未知數的方程組，化簡後 $\operatorname{rank}A=\operatorname{rank}[A\mid b]=2$。解的情況是：

1. 唯一解
2. 無解
3. 無限多解，1 個自由變數
4. 無限多解，2 個自由變數

??? quiz "看解析"
    **D**。兩個 rank 相等所以有解；自由變數有 $n-\operatorname{rank}A=4-2=2$ 個。

</div>

## 單元 2：矩陣運算、反矩陣、行列式 {#u2}

!!! key "一句話重點"
    反矩陣用 $[A\mid I]$ 列運算求；行列式用「列運算化成三角形」或「挑 0 多的列展開」求。兩個都要練到 3×3 五分鐘內算完，而且算完一定要驗算。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| inverse (matrix) | 反矩陣 | Find the inverse of the following matrix?（中山 111） |
| invertible / nonsingular | 可逆 | Show A is invertible.（中山 112） |
| singular | 不可逆（奇異矩陣） | All 2 × 2 singular matrices（中正 112） |
| determinant, det(A) | 行列式 | Compute the determinant in each of the following matrices.（中山 114） |
| transpose, $A^T$ | 轉置：列變成欄 | Show that if A is idempotent, then $A^T$ is idempotent.（中山 106） |
| idempotent | 冪等：$A^2=A$ | A is called idempotent if $A^2 = A$（中山 106） |
| elementary matrix | 基本矩陣：對 $I$ 做一次列運算得到的矩陣 | each $E_i$ is a 4 × 4 elementary matrix（中正 112） |
| row equivalent | 列等價：用列運算可以從一個變成另一個 | Prove or disprove that A is row equivalent to I.（中正 115） |

### 2.0 觀念課：矩陣乘法在做什麼 {#u2-0}

#### 矩陣是一種「變換」：看 $\mathbf e_1$、$\mathbf e_2$ 被送到哪裡

3Blue1Brown 的看法：把矩陣 $A$ 想成一台機器，丟一個向量 $\mathbf x$ 進去，吐出另一個向量 $A\mathbf x$。平面上的每一點都被搬到新的位置。

要知道 $A$ 怎麼搬，只要看兩個向量 $\mathbf e_1=(1,0)$、$\mathbf e_2=(0,1)$ 被送到哪裡：

$$A=\begin{bmatrix}3&1\\1&2\end{bmatrix}:\quad A\mathbf e_1=\begin{bmatrix}3\\1\end{bmatrix},\quad A\mathbf e_2=\begin{bmatrix}1\\2\end{bmatrix}$$

**矩陣的第 $j$ 欄，就是 $\mathbf e_j$ 被送到的位置。** 其他向量都是 $\mathbf e_1$、$\mathbf e_2$ 組出來的，例如 $(1,1)=\mathbf e_1+\mathbf e_2$，所以它被送到 $(3,1)+(1,2)=(4,3)$。邊長 1 的正方形被拉成一個平行四邊形：

<figure class="fig">
<svg viewBox="0 0 260 240" style="max-width:320px" role="img" aria-label="矩陣 A 把 e1 送到 (3,1)、把 e2 送到 (1,2)，邊長 1 的正方形變成以 (3,1)、(1,2) 為兩邊的平行四邊形，面積 5。">
<path class="ax" d="M12,200 H252 M40,232 V20"/>
<path class="fc" d="M40,200 L160,160 L200,80 L80,120 Z"/>
<path class="fb" d="M40,200 L80,200 L80,160 L40,160 Z"/>
<path class="arw-a" d="M40,200 L152.4,162.5"/>
<path class="ah-a" d="M160,160 L152.1,167.9 L148.9,158.4 Z"/>
<path class="arw-a" d="M40,200 L76.4,127.2"/>
<path class="ah-a" d="M80,120 L80,131.2 L71.1,126.7 Z"/>
<text x="60" y="219" class="tb" text-anchor="middle">e₁</text>
<text x="32" y="184" class="tb" text-anchor="end">e₂</text>
<text x="166" y="178" class="ta">Ae₁ = (3, 1)</text>
<text x="46" y="104" class="ta">Ae₂ = (1, 2)</text>
<text x="132" y="138" class="tc" text-anchor="middle">面積 5</text>
<text x="206" y="76" class="sm">(4, 3)</text>
</svg>
<figcaption>藍色：邊長 1 的正方形（面積 1）。綠色：它被 A 送到的平行四邊形，兩條邊就是 A 的兩個欄 (3, 1)、(1, 2)。</figcaption>
</figure>

這張圖在 [2.3](#u2-3) 還會用到：面積從 1 變成 5，這個 5 就是 $\det A$。

#### 矩陣乘向量：把各欄加起來

$$\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}5\\6\end{bmatrix}=5\begin{bmatrix}1\\3\end{bmatrix}+6\begin{bmatrix}2\\4\end{bmatrix}=\begin{bmatrix}17\\39\end{bmatrix}$$

$A\mathbf x$ 就是「第 1 欄乘 $x_1$，加上第 2 欄乘 $x_2$……」。這就是上面「$\mathbf e_1$ 送到第 1 欄」的意思：$\mathbf x=x_1\mathbf e_1+x_2\mathbf e_2$，送過去就是 $x_1(\text{第 1 欄})+x_2(\text{第 2 欄})$。你也可以用「列乘欄」算：$1\cdot5+2\cdot6=17$、$3\cdot5+4\cdot6=39$，答案一樣。

**為什麼要會「欄的組合」這個看法**：$A\mathbf x=\mathbf b$ 有沒有解，就是在問「$\mathbf b$ 能不能用 $A$ 的各欄組出來」（[1.0](#u1-0) 的欄的圖）。單元 3 的 column space、[1.4](#u1-4) 從通解推回矩陣，都是用這個看法。

#### 矩陣乘矩陣：連續做兩次變換

$AB$ 的意思是「**先做 $B$，再做 $A$**」：$(AB)\mathbf x=A(B\mathbf x)$。從右邊讀到左邊，跟函數的 $f(g(x))$ 一樣。

**怎麼算**：$AB$ 的第 $j$ 欄 ＝ $A$ 乘上 $B$ 的第 $j$ 欄；第 $(i,j)$ 個數 ＝ $A$ 的第 $i$ 列和 $B$ 的第 $j$ 欄對應相乘再相加。

- **大小**：$(m\times n)(n\times p)=m\times p$。中間的 $n$ 要一樣才能乘。
- **順序不能換**：拿兩個「推擠」（shear）來試。$H=\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 把平面往**水平**方向推（$\mathbf e_2$ 被推到 $(1,1)$），$W=\begin{bmatrix}1&0\\1&1\end{bmatrix}$ 往**垂直**方向推（$\mathbf e_1$ 被推到 $(1,1)$）。先垂直再水平、先水平再垂直，結果不一樣：

$$HW=\begin{bmatrix}2&1\\1&1\end{bmatrix},\qquad WH=\begin{bmatrix}1&1\\1&2\end{bmatrix}$$

- **單位矩陣** $I$：對角線是 1、其他是 0，什麼都不動的變換。$AI=IA=A$，就像數字的 1。
- **轉置** $A^T$：列變欄、欄變列。$(AB)^T=B^TA^T$（順序會反過來）。

#### 反矩陣：把 A 做的事情復原

$A^{-1}$ 是「把 $A$ 搬過去的東西搬回來」的矩陣：$A^{-1}A=AA^{-1}=I$。有了它，$A\mathbf x=\mathbf b$ 兩邊左乘 $A^{-1}$ 就得到 $\mathbf x=A^{-1}\mathbf b$。

**不是每個方陣都有反矩陣**。$\begin{bmatrix}1&2\\2&4\end{bmatrix}$ 的第 2 欄是第 1 欄的 2 倍，乘上任何向量都只會落在 $(1,2)$ 這條直線上：整個平面被壓扁成一條線。很多點被壓到同一個位置，沒辦法知道原本是哪一點，所以沒辦法復原。這種矩陣叫**奇異矩陣（singular）**，它的行列式是 0（[2.3](#u2-3)）。

**2×2 反矩陣公式**（一定要背）：

$$\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}\qquad(ad-bc\ne0)$$

口訣：**主對角線交換，副對角線變號，除以行列式**。

**$(AB)^{-1}=B^{-1}A^{-1}$**：先穿襪子再穿鞋，脫的時候要先脫鞋再脫襪子。驗證：$B^{-1}A^{-1}\cdot AB=B^{-1}(A^{-1}A)B=B^{-1}B=I$。

!!! example "中山乙組 109 #16、#20（各 2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    16\. (2%) If $A$ and $B$ are invertible 2×2 matrices, then $(AB)^{-1}=A^{-1}B^{-1}$.

    20\. (2%) If $A$ and $B$ are any 2×2 matrices, then $AB = BA$.

    </div>

    **這題在問什麼**　是非題：敘述對就選 A（True），錯就選 B（False）。兩題都在問「矩陣相乘可不可以像數字一樣隨便換順序」。any 是「任意的、不管哪一對都」。

    **怎麼解**　「對所有矩陣都成立」的敘述，要推翻只需要**一個反例**。拿上面的 $H$、$W$ 試。

    **詳解**

    - **#20 錯（B）**：$HW\ne WH$。
    - **#16 錯（B）**：正確的是 $(AB)^{-1}=B^{-1}A^{-1}$。用 $H$、$W$ 來看：$(HW)^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}=W^{-1}H^{-1}$，但 $H^{-1}W^{-1}=\begin{bmatrix}2&-1\\-1&1\end{bmatrix}$，不一樣。

    **小心**：有些矩陣剛好可以交換（例如 $B=A$ 或 $B=I$），所以舉一個「成立的例子」不能證明它對；但舉一個「不成立的例子」就能證明它錯。

!!! trap "常卡住的地方"
    - $AB=AC$ **不能**直接消掉 $A$ 得到 $B=C$，除非 $A$ 可逆。$AB=0$ 也**不代表** $A=0$ 或 $B=0$：$\begin{bmatrix}0&1\\0&0\end{bmatrix}^2=0$。
    - $(A+B)^{-1}\ne A^{-1}+B^{-1}$。反矩陣沒有加法公式。
    - 反矩陣只有方陣才談。$2\times3$ 的矩陣沒有反矩陣。

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 3 集「矩陣是一種變換」、第 4 集「矩陣相乘是連續做兩個變換」、第 7 集反矩陣。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **互動教科書（英文）**：〈[Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/)〉第 3 章 Matrix Transformations、Matrix Multiplication 兩節，可以拖拉向量看矩陣怎麼搬動平面。
    - **中文筆記（資工所考生整理）**：[矩陣與線性方程組](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter01/)，有反矩陣的性質整理。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 用「欄的組合」算 $\begin{bmatrix}2&-1\\0&3\\1&1\end{bmatrix}\begin{bmatrix}4\\2\end{bmatrix}$。

??? quiz "看答案"
    $4(2,0,1)+2(-1,3,1)=(8-2,\ 0+6,\ 4+2)=(6,6,6)$。

**T-2.** 求 $\begin{bmatrix}2&1\\5&3\end{bmatrix}^{-1}$，並驗算。

??? quiz "看答案"
    $ad-bc=6-5=1$，所以 $\begin{bmatrix}3&-1\\-5&2\end{bmatrix}$。驗算：$\begin{bmatrix}2&1\\5&3\end{bmatrix}\begin{bmatrix}3&-1\\-5&2\end{bmatrix}=\begin{bmatrix}6-5&-2+2\\15-15&-5+6\end{bmatrix}=I$ ✓。

**T-3.** $A$ 是 $3\times2$、$B$ 是 $2\times4$，$AB$ 和 $BA$ 哪個可以算？大小是多少？

??? quiz "看答案"
    $AB$ 可以算，是 $3\times4$。$BA$ 是 $(2\times4)(3\times2)$，中間 4 和 3 不一樣，不能乘。

### 2.1 反矩陣：[A | I] 列運算法 {#u2-1}

**步驟模板**

1. 在 $A$ 右邊接上單位矩陣，寫成 $[A\mid I]$。
2. 用列運算把左邊化成 $I$（和單元 1 一樣：先把 pivot 下面清成 0，再把上面清成 0，最後 pivot 除成 1）。**每個列運算都要對整列做**，包含右半邊。
3. 左邊變成 $I$ 時，右邊就是 $A^{-1}$。
4. 如果左邊化出一整列 0，$A$ **不可逆**，停下來回答「不存在」。
5. **驗算**：算 $AA^{-1}$ 的一兩個位置，看是不是 1 和 0。

**為什麼有效**（Interactive Linear Algebra〈Matrix Inverses〉一節的說法）：

- 對 $I$ 做一次列運算得到的矩陣叫**基本矩陣**（elementary matrix）。例如 3×3 的 $R_2-2R_1$ 對應

    $$E=\begin{bmatrix}1&0&0\\-2&1&0\\0&0&1\end{bmatrix}$$

- 對 $A$ 做這個列運算，等於算 $EA$。（乘乘看：$EA$ 的第 2 列是 $-2\times$（$A$ 的第 1 列）$+$（$A$ 的第 2 列）。）
- 把 $A$ 化成 $I$ 用了 $k$ 次列運算：$E_k\cdots E_2E_1A=I$，所以 $E_k\cdots E_1$ 就是 $A^{-1}$。
- 右半邊的 $I$ 也被做了一模一樣的運算：$E_k\cdots E_1I=A^{-1}$。所以左邊變成 $I$ 的那一刻，右邊剛好是 $A^{-1}$。

!!! example "中山乙組 111 Q1（18%）"
    <div class="en-q" markdown="1">

    1\. (18%) Find the inverse of the following matrix?

    $$A=\begin{bmatrix}1&-1&0\\2&1&3\\0&2&1\end{bmatrix}$$

    </div>

    **這題在問什麼**　求 $A^{-1}$。句尾的問號是原題的寫法，意思就是「求反矩陣」。18% 是大題，每一步列運算都要寫出來。

    **怎麼解**

    1. 寫出 $[A\mid I]$。
    2. 第 1 欄：用第 1 列的 1 消掉下面的 2。
    3. 第 2 欄：想辦法讓 pivot 變成 1（避開分數），再消掉下面的數。
    4. 第 3 欄：pivot 除成 1，再由下往上把 pivot 上面清成 0。
    5. 讀右半邊，就是反矩陣。

    **詳解**

    $$\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\2&1&3&0&1&0\\0&2&1&0&0&1\end{array}\right]\xrightarrow{R_2-2R_1}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&3&3&-2&1&0\\0&2&1&0&0&1\end{array}\right]$$

    第 2 列的 pivot 是 3，直接除會出現分數。觀察到 $3-2=1$，先做 $R_2-R_3$，再用新的第 2 列消掉下面的 2：

    $$\xrightarrow{R_2-R_3}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&1&2&-2&1&-1\\0&2&1&0&0&1\end{array}\right]\xrightarrow{R_3-2R_2}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&1&2&-2&1&-1\\0&0&-3&4&-2&3\end{array}\right]$$

    左邊是階梯形了。第 3 列除以 $-3$，再往上清：

    $$\xrightarrow{R_3\div(-3)}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&1&2&-2&1&-1\\0&0&1&-\frac43&\frac23&-1\end{array}\right]\xrightarrow{R_2-2R_3}\left[\begin{array}{ccc|ccc}1&-1&0&1&0&0\\0&1&0&\frac23&-\frac13&1\\0&0&1&-\frac43&\frac23&-1\end{array}\right]$$

    $$\xrightarrow{R_1+R_2}\left[\begin{array}{ccc|ccc}1&0&0&\frac53&-\frac13&1\\0&1&0&\frac23&-\frac13&1\\0&0&1&-\frac43&\frac23&-1\end{array}\right]$$

    左邊變成 $I$，右邊就是答案。分數提出來，比較不容易抄錯：

    $$A^{-1}=\frac13\begin{bmatrix}5&-1&3\\2&-1&3\\-4&2&-3\end{bmatrix}$$

#### 換你試試

<div class="exq" markdown="1">

**T-1.**（中山乙組 113 Q2，15%）Let B denote the matrix 是「令 $B$ 代表下面這個矩陣」，要求 $B^{-1}$。

<div class="en-q" markdown="1">

2\. (15%) Let $B$ denote the matrix. Compute the inverse matrix of $B$.

$$B=\begin{bmatrix}-4&0&5\\-3&3&5\\-1&2&2\end{bmatrix}$$

</div>

</div>

??? quiz "看答案"
    **怎麼解**：第 1 欄沒有 1 可以當 pivot，但第 3 列開頭是 $-1$：把第 3 列換到最上面，再乘 $-1$。之後一樣「先清下面、再清上面」。

    **詳解**

    $$\left[\begin{array}{ccc|ccc}-4&0&5&1&0&0\\-3&3&5&0&1&0\\-1&2&2&0&0&1\end{array}\right]\xrightarrow[-R_1]{R_1\leftrightarrow R_3}\left[\begin{array}{ccc|ccc}1&-2&-2&0&0&-1\\-3&3&5&0&1&0\\-4&0&5&1&0&0\end{array}\right]$$

    $$\xrightarrow[R_3+4R_1]{R_2+3R_1}\left[\begin{array}{ccc|ccc}1&-2&-2&0&0&-1\\0&-3&-1&0&1&-3\\0&-8&-3&1&0&-4\end{array}\right]\xrightarrow{R_3-3R_2}\left[\begin{array}{ccc|ccc}1&-2&-2&0&0&-1\\0&-3&-1&0&1&-3\\0&1&0&1&-3&5\end{array}\right]$$

    第 3 列變成乾淨的 $(0,1,0)$，把它換到第 2 列當 pivot，再消掉下面的 $-3$：

    $$\xrightarrow{R_2\leftrightarrow R_3}\left[\begin{array}{ccc|ccc}1&-2&-2&0&0&-1\\0&1&0&1&-3&5\\0&-3&-1&0&1&-3\end{array}\right]\xrightarrow[-R_3]{R_3+3R_2}\left[\begin{array}{ccc|ccc}1&-2&-2&0&0&-1\\0&1&0&1&-3&5\\0&0&1&-3&8&-12\end{array}\right]$$

    最後一步清第 1 列：$R_1+2R_2+2R_3$，右半邊是 $(0,0,-1)+2(1,-3,5)+2(-3,8,-12)=(-4,10,-15)$：

    $$B^{-1}=\begin{bmatrix}-4&10&-15\\1&-3&5\\-3&8&-12\end{bmatrix}$$

    答案全是整數，因為 $\det B=1$（[2.2](#u2-2) 的公式：$B^{-1}=\frac1{\det B}\operatorname{adj}B$）。

    **驗算**：$B$ 的第 1 列 $(-4,0,5)$ 乘第 1 欄 $(-4,1,-3)$：$16+0-15=1$ ✓；乘第 2 欄 $(10,-3,8)$：$-40+0+40=0$ ✓。

**T-2.** 判斷 $\begin{bmatrix}1&2&3\\2&4&7\\3&6&10\end{bmatrix}$ 是否可逆。

??? quiz "看答案"
    $R_2-2R_1=(0,0,1)$，$R_3-3R_1=(0,0,1)$，再 $R_3-R_2=(0,0,0)$：出現整列 0，**不可逆**。原因是第 2 欄是第 1 欄的 2 倍。

### 2.2 伴隨矩陣、$(AB)^{-1}$、證明題 {#u2-2}

#### 伴隨矩陣法

$$A^{-1}=\frac1{\det A}\operatorname{adj}A,\qquad \operatorname{adj}A=(\text{餘因子矩陣})^T$$

- **子行列式**（minor）$M_{ij}$：刪掉第 $i$ 列、第 $j$ 欄後剩下的行列式。
- **餘因子**（cofactor）$C_{ij}=(-1)^{i+j}M_{ij}$。正負號像棋盤，左上角是 $+$：$\begin{bmatrix}+&-&+\\-&+&-\\+&-&+\end{bmatrix}$。
- **伴隨矩陣**（adjugate，有的課本叫 adjoint）$\operatorname{adj}A$：把 9 個餘因子排成矩陣，再**轉置**。最常錯的就是忘記轉置。

**為什麼成立**：$A\operatorname{adj}A$ 的對角線位置，是「$A$ 的第 $i$ 列乘上第 $i$ 列的餘因子」，就是沿第 $i$ 列展開的 $\det A$；其他位置是「第 $i$ 列乘上第 $j$ 列的餘因子」，等於一個有兩列相同的行列式，是 0。所以 $A\operatorname{adj}A=(\det A)I$，兩邊除以 $\det A$ 就是公式。

3×3 要算 9 個 2×2 行列式，時間和列運算法差不多。題目問 $\operatorname{adj}A$、或 $\det A$ 很好算的時候用這個方法。

!!! example "中山乙組 100 Q3（25%）"
    <div class="en-q" markdown="1">

    3\. (25%)

    <div class="dim" markdown="1">

    3.1 (10%) Given $f(x)=x$, $g(x)=x^2$, find the *Inner Product* and *norms* of $f(x)$ and $g(x)$ on the interval $0\le x\le 1$.

    </div>

    3.2 (5%) Let $B=\begin{bmatrix}2&1&-1\\1&-3&1\\1&3&-3\end{bmatrix}$, find $B^{-1}$.

    <div class="dim" markdown="1">

    3.3 (5%) Find the rank of matrix $B$, *Rank*$(B)$, where $B=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$.

    3.4 (5%) An $n\times n$ matrix $B$ is orthogonal if $B^{-1}= B^T$. Determine whether $B=\begin{bmatrix}\frac{\sqrt3}{2}&\frac{1}{-2}\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$ is orthogonal and find $B^{-1}$.

    </div>

    </div>

    **這題在問什麼**　四小題各自獨立。3.2、3.3、3.4 都把矩陣叫 $B$，但它們是**三個不同的矩陣**。這一節做 3.2：求 $3\times3$ 的反矩陣。其他小題（淡色）：

    - 3.1 是函數的內積，在 [6.5](#u6-5)。
    - 3.3 和中山 102 Q3(c) 是同一個矩陣，[1.1](#u1-1) 解過，rank 是 2。
    - 3.4 是正交矩陣，在 [7.1](#u7-1)。矩陣右上角印成 $\frac1{-2}$，就是 $-\frac12$。

    **怎麼解（3.2，用伴隨矩陣法）**

    1. 算 9 個餘因子，注意棋盤正負號。
    2. 用第 1 列和它的餘因子算 $\det B$（不用另外展開）。
    3. 餘因子矩陣轉置，除以 $\det B$。

    **詳解**　每個餘因子是「刪掉那一列、那一欄，剩下的 2×2 行列式，再配上正負號」。例如 $C_{12}$ 刪掉第 1 列、第 2 欄：

    $$C_{12}=-\begin{vmatrix}1&1\\1&-3\end{vmatrix}=-(-3-1)=4$$

    九個全部列出來：

    - 第 1 列：$C_{11}=+(9-3)=6$，$C_{12}=-(-3-1)=4$，$C_{13}=+(3+3)=6$
    - 第 2 列：$C_{21}=-(-3+3)=0$，$C_{22}=+(-6+1)=-5$，$C_{23}=-(6-1)=-5$
    - 第 3 列：$C_{31}=+(1-3)=-2$，$C_{32}=-(2+1)=-3$，$C_{33}=+(-6-1)=-7$

    **行列式**（沿第 1 列展開，直接用上面算好的 $C_{11},C_{12},C_{13}$）：${\det B=2\cdot6+1\cdot4+(-1)\cdot6=10}$。

    **轉置再除以 10**：

    $$C=\begin{bmatrix}6&4&6\\0&-5&-5\\-2&-3&-7\end{bmatrix},\qquad B^{-1}=\frac1{10}C^T=\frac1{10}\begin{bmatrix}6&0&-2\\4&-5&-3\\6&-5&-7\end{bmatrix}$$

#### $(AB)^{-1}$：不用把 A、B 算出來

!!! example "中山乙組 102 Q3(a)（5%）"
    <div class="en-q" markdown="1">

    3\. (25%) Matrices and Linear Systems

    (a) (5%) Given $\mathbf A^{-1}=\begin{bmatrix}1&2&-1\\3&4&2\\0&1&-2\end{bmatrix}$, $\mathbf B^{-1}=\begin{bmatrix}0&1&1\\1&0&1\\-2&3&2\end{bmatrix}$, find $(\mathbf{AB})^{-1}$

    <div class="dim" markdown="1">

    (b) (10%) Solve the following linear system by using Gauss-Jordon elimination: $x_1-x_2+x_3=4$, $3x_1+2x_2+x_3=2$, $4x_1+2x_2+2x_3=8$. Please show step-by-step operations; otherwise, no points will be given.

    (c) (5%) Find Rank(**A**), $\mathbf A=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$

    (d) (5%) Find matrix **A** representing the linear transformation that maps $(x_1, x_2)$ onto $(2x_1-5x_2,\ 3x_1+4x_2)$

    </div>

    </div>

    **這題在問什麼**　題目給的是 $A^{-1}$ 和 $B^{-1}$（不是 $A$、$B$），要你求乘積 $AB$ 的反矩陣。(b)(c) 在 [1.1](#u1-1)，(d) 在 [4.1](#u4-1)。

    **怎麼解**　用 $(AB)^{-1}=B^{-1}A^{-1}$，**$B^{-1}$ 在左邊**，直接相乘。把 $A$、$B$ 先求出來再相乘，是浪費時間又容易錯。

    **詳解**

    $$B^{-1}A^{-1}=\begin{bmatrix}0&1&1\\1&0&1\\-2&3&2\end{bmatrix}\begin{bmatrix}1&2&-1\\3&4&2\\0&1&-2\end{bmatrix}=\begin{bmatrix}3&5&0\\1&3&-3\\7&10&4\end{bmatrix}$$

    每一格都是「左邊的列」乘「右邊的欄」。例如第 3 列第 1 欄：${(-2)(1)+3(3)+2(0)=7}$；第 1 列第 2 欄：$0\cdot2+1\cdot4+1\cdot1=5$。

    **常見錯誤**：寫成 $A^{-1}B^{-1}$，會得到完全不同的矩陣（這題 $A^{-1}B^{-1}$ 的第 1 列是 $(4,-2,1)$）。

#### 證明題：用定義代進去

證明題不用想得很難：**把要證的東西照定義展開，用題目給的條件一步一步換掉**。每一步等號後面，寫出用了哪個條件。

!!! example "中山乙組 106 Q1（16%）"
    <div class="en-q" markdown="1">

    1\. (16%) If $A$ is an $n\times n$ matrix, then $A$ is called **idempotent** if $A^2 = A$. Let $A$ and $B$ be $n\times n$ idempotent matrices.

    1.1 (4%) Show that $AB$ is idempotent if $AB = BA$.

    1.2 (4%) Show that if $A$ is idempotent, then $A^T$ is idempotent.

    1.3 (4%) Is $A+B$ idempotent? Justify your answer.

    1.4 (4%) Find all values of $k$ for which $kA$ is also idempotent.

    </div>

    **這題在問什麼**　題目先定義一個新名詞：$A^2=A$ 叫 idempotent（冪等，「做兩次跟做一次一樣」）。$A$、$B$ 都滿足 $A^2=A$、$B^2=B$，然後問四件事：

    - 1.1 Show：證明「$AB=BA$ 的時候，$AB$ 也是 idempotent」，也就是證明 $(AB)^2=AB$。
    - 1.2 Show：證明 $(A^T)^2=A^T$。
    - 1.3 問 $A+B$ 是不是一定 idempotent。Justify your answer：要說理由，答「不一定」就要舉反例。
    - 1.4 Find all values of $k$：$k$ 是多少時 $(kA)^2=kA$，**全部**的 $k$ 都要找出來。

    **怎麼解**　每一小題都是：寫出要證的式子的左邊，用 $A^2=A$、$B^2=B$、題目給的條件化簡，看能不能化成右邊。

    **1.1 詳解**

    $$(AB)^2=(AB)(AB)=A(BA)B=A(AB)B=(AA)(BB)=A^2B^2=AB$$

    第三個等號用了題目給的 $BA=AB$，最後一個等號用了 $A^2=A$、$B^2=B$。

    **1.2 詳解**

    $$(A^T)^2=A^TA^T=(AA)^T=(A^2)^T=A^T$$

    第二個等號用了 $(XY)^T=Y^TX^T$（這裡 $X=Y=A$）。

    **1.3 詳解**　**不一定**。展開：

    $$(A+B)^2=A^2+AB+BA+B^2=A+B+(AB+BA)$$

    要 $AB+BA=0$ 才會等於 $A+B$。注意 $AB$ 和 $BA$ **不能**合併成 $2AB$。

    - **反例**（不成立）：$A=B=I$。$I^2=I$ 是 idempotent，但 $(2I)^2=4I\ne2I$。
    - **成立的例子**：$A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$、$B=\begin{bmatrix}0&0\\0&1\end{bmatrix}$，$AB=BA=0$，$A+B=I$ 是 idempotent。

    所以答案是「不一定」，寫出上面的反例就有理由了。

    **1.4 詳解**　$(kA)^2=k^2A^2=k^2A$，要等於 $kA$：

    $$k^2A=kA\iff(k^2-k)A=0$$

    - $A\ne0$ 時，要 $k^2-k=0$，所以 $k=0$ 或 $k=1$。
    - $A=0$（零矩陣也是 idempotent）時，任何 $k$ 都可以。

#### 換你試試

**T-1.** 求 $A=\begin{bmatrix}1&2&1\\0&1&2\\1&3&4\end{bmatrix}$ 的 $\det A$、$\operatorname{adj}A$、$A^{-1}$。

??? quiz "看答案"
    $\det A=1(4-6)-2(0-2)+1(0-1)=-2+4-1=1$。

    餘因子矩陣 $\begin{bmatrix}-2&2&-1\\-5&3&-1\\3&-2&1\end{bmatrix}$，轉置得

    $$\operatorname{adj}A=A^{-1}=\begin{bmatrix}-2&-5&3\\2&3&-2\\-1&-1&1\end{bmatrix}$$

    驗算：第 3 列 $(1,3,4)$ 乘第 3 欄 $(3,-2,1)$：$3-6+4=1$ ✓。

**T-2.** $A$ 是 $n\times n$，$A^2=A$。證明 $(I-A)^2=I-A$。

??? quiz "看答案"
    $(I-A)^2=I-A-A+A^2=I-2A+A=I-A$。$I$ 和任何矩陣都可以交換，所以這裡可以合併成 $2A$。

### 2.3 行列式 {#u2-3}

#### 行列式是什麼：面積放大幾倍

回到 [2.0](#u2-0) 的圖：$A=\begin{bmatrix}3&1\\1&2\end{bmatrix}$ 把面積 1 的正方形變成面積 5 的平行四邊形。**$\det A$ 就是 $A$ 把面積放大的倍數**（3Blue1Brown 第 6 集）。任何形狀被 $A$ 送過去，面積都乘上 $|\det A|$。

$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc,\qquad\det\begin{bmatrix}3&1\\1&2\end{bmatrix}=6-1=5$$

為什麼是 $ad-bc$：把兩個欄 $(a,c)$、$(b,d)$ 圍成的平行四邊形放進 $(a+b)\times(c+d)$ 的長方形，扣掉四個直角三角形和兩個小長方形，剩下的面積剛好是 $ad-bc$。

- **正負號**：$\det A<0$ 表示平面被「翻面」了（像照鏡子），面積還是 $|\det A|$。
- **$\det A=0$**：面積變成 0，平面被壓成一條線或一個點。這正是 2.0 說的「被壓扁、沒辦法復原」，所以 **$\det A=0\iff A$ 不可逆**。這是行列式最重要的用途。
- **3×3**：$\det A$ 是三個欄向量圍成的平行六面體體積，也就是體積放大的倍數。

#### 三種算法

1. **2×2**：$ad-bc$。
2. **餘因子展開**（cofactor expansion）：沿任何一列或一欄展開，$\det A=\sum_j a_{ij}C_{ij}$，正負號照棋盤。**挑 0 最多的列或欄**，0 的項不用算。
3. **列運算化成三角形**：三角矩陣的行列式 ＝ 對角線相乘。列運算對行列式的影響：

| 列運算 | 行列式變成 | 用面積想 |
|---|---|---|
| 交換兩列 | 乘 ${-1}$ | 翻面 |
| 某一列乘 $k$ | 乘 $k$ | 一條邊拉長 $k$ 倍 |
| 某一列加上另一列的倍數 | **不變** | 推擠：底和高都沒變（下圖） |

行列式也等於**各列**圍成的面積（因為 $\det A^T=\det A$）。把第 1 列的倍數加到第 2 列，第 2 列這條邊沿著第 1 列的方向滑過去，底和高都沒變：

<figure class="fig">
<svg viewBox="0 0 370 135" style="max-width:420px" role="img" aria-label="左：兩列 (3,0) 和 (0,2) 圍成長方形，面積 6。右：第 2 列加上第 1 列的三分之一倍變成 (1,2)，圍成平行四邊形，底 3、高 2，面積還是 6。">
<path class="fb" d="M50,100 L140,100 L140,40 L50,40 Z"/>
<path class="dash" d="M225,100 L315,100 L315,40 L225,40 Z"/>
<path class="fc" d="M225,100 L315,100 L345,40 L255,40 Z"/>
<path class="arw" d="M155,72 H183"/>
<path class="ah" d="M191,72 L181,67 L181,77 Z"/>
<text x="172" y="58" class="sm" text-anchor="middle">R₂ + R₁/3</text>
<text x="95" y="76" class="tb" text-anchor="middle">面積 6</text>
<text x="285" y="76" class="tc" text-anchor="middle">面積 6</text>
<text x="95" y="120" class="sm" text-anchor="middle">(3, 0)</text>
<text x="270" y="120" class="sm" text-anchor="middle">(3, 0)</text>
<text x="44" y="74" class="sm" text-anchor="end">(0, 2)</text>
<text x="252" y="30" class="sm" text-anchor="end">(1, 2)</text>
</svg>
<figcaption>左：兩列 (3, 0)、(0, 2) 圍成長方形，行列式 6。右：做 R₂ + R₁/3 後，第 2 列變成 (1, 2)，上邊往右滑（虛線是原來的位置），底還是 3、高還是 2，行列式還是 6。</figcaption>
</figure>

!!! trap "Sarrus 斜線法只能用在 3×3"
    「往右下斜三條相乘加起來、往左下斜三條相乘減掉」只對 3×3 有效。4×4 以上用這個方法一定錯。

#### 行列式的性質（是非題常考）

| 性質 | 說明 |
|---|---|
| ${\det(AB)=\det A\cdot\det B}$ | 先放大 $\det B$ 倍、再放大 $\det A$ 倍 |
| ${\det(A^T)=\det A}$ | 所以「列」的性質對「欄」也成立 |
| ${\det(A^{-1})=\dfrac1{\det A}}$ | 由 ${AA^{-1}=I}$ 推得 |
| ${\det(kA)=k^n\det A}$ | ${n\times n}$ 矩陣，**每一列**都乘了 $k$ |
| ${\det(A+B)\ne\det A+\det B}$ | 加法不能拆 |
| 有一整列 0、兩列相同、兩列成比例 | ${\det=0}$ |
| 三角矩陣、對角矩陣 | 對角線相乘 |
| 區塊三角 $\begin{bmatrix}B&C\\0&D\end{bmatrix}$ | ${\det B\cdot\det D}$ |
| $\det(\operatorname{adj}A)=(\det A)^{n-1}$ | 由 ${A\operatorname{adj}A=(\det A)I}$ 推得 |

!!! example "中正 109 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. (10%) Compute the determinant of

    $$A=\begin{bmatrix}0&1&5\\3&-6&9\\2&6&1\end{bmatrix}$$

    </div>

    **這題在問什麼**　算一個 3×3 行列式。10% 的分數，過程要寫。

    **怎麼解**　兩種方法都要會：列運算化成上三角（記得交換列要變號、提出公因數要乘回去），或沿 0 最多的列展開。

    **方法一：列運算**

    $$\begin{vmatrix}0&1&5\\3&-6&9\\2&6&1\end{vmatrix}\overset{R_1\leftrightarrow R_2}{=}-\begin{vmatrix}3&-6&9\\0&1&5\\2&6&1\end{vmatrix}=-3\begin{vmatrix}1&-2&3\\0&1&5\\2&6&1\end{vmatrix}$$

    （交換兩列要變號；第 1 列的 $(3,-6,9)$ 提出公因數 3。）再 $R_3-2R_1$ 得 $(0,10,-5)$，$R_3-10R_2$ 得 $(0,0,-55)$，這兩步不改變行列式：

    $$=-3\begin{vmatrix}1&-2&3\\0&1&5\\0&0&-55\end{vmatrix}=-3\cdot1\cdot1\cdot(-55)=165$$

    **方法二：沿第 1 列展開**（第一個是 0，少算一項）：

    $$0\cdot C_{11}+1\cdot\left(-\begin{vmatrix}3&9\\2&1\end{vmatrix}\right)+5\cdot\begin{vmatrix}3&-6\\2&6\end{vmatrix}=-(3-18)+5(18+12)=15+150=165$$

    兩種方法都得到 165。

!!! example "中山乙組 114 Q2（16%）"
    <div class="en-q" markdown="1">

    2\. (16%) Compute the determinant in each of the following matrices. Indicate clearly the method being used.

    2.1 (8%)

    $$\begin{bmatrix}2&0&0&-3&1\\0&0&0&0&7\\-3&2&0&-1&-6\\2&-2&-1&1&4\\0&0&0&4&3\end{bmatrix}$$

    2.2 (8%)

    $$\begin{bmatrix}1&b&b^2\\b&b^2&b^3\\b^2&b^3&b^4\end{bmatrix}$$

    </div>

    **這題在問什麼**　算兩個行列式。Indicate clearly the method being used：**要寫出用了什麼方法**，例如「沿第 2 列做餘因子展開」「列運算化成上三角」。只寫答案會被扣分。

    **怎麼解**

    - 2.1 是 5×5，不能用 Sarrus。找**只有一個非 0 數**的列或欄做餘因子展開，一次縮小一階，一直縮到 3×3 或三角矩陣。
    - 2.2 有規律：先找列和列之間的倍數關係，不用硬展開。

    **2.1 詳解**（方法：一直挑只有一個非 0 數的列展開）

    1. 第 2 列只有 $a_{25}=7$。位置 $(2,5)$ 的正負號是 $(-1)^{2+5}=-1$，所以 $\det A=-7\det M$，$M$ 是刪掉第 2 列、第 5 欄的 4×4：

        $$M=\begin{bmatrix}2&0&0&-3\\-3&2&0&-1\\2&-2&-1&1\\0&0&0&4\end{bmatrix}$$

    2. $M$ 的最後一列只有 4，位置 $(4,4)$ 是正號：$\det M=4\begin{vmatrix}2&0&0\\-3&2&0\\2&-2&-1\end{vmatrix}$。
    3. 剩下的是下三角，對角線相乘：$2\cdot2\cdot(-1)=-4$。

    $\det M=4(-4)=-16$，$\det A=-7(-16)=112$。

    **2.2 詳解**（方法：列運算）第 2 列 ＝ 第 1 列 × $b$，第 3 列 ＝ 第 1 列 × $b^2$。做 $R_2-bR_1$ 得到整列 0：

    $$\begin{vmatrix}1&b&b^2\\b&b^2&b^3\\b^2&b^3&b^4\end{vmatrix}\overset{R_2-bR_1}{=}\begin{vmatrix}1&b&b^2\\0&0&0\\b^2&b^3&b^4\end{vmatrix}=0$$

    不管 $b$ 是多少，行列式都是 0。

!!! example "中山乙組 112 Q1（16%）"
    <div class="en-q" markdown="1">

    1\. (16%) The matrix $A$ is shown below.

    $$A=\begin{bmatrix}1&2&3&4&5\\-1&6&7&8&9\\0&0&1&11&12\\0&0&0&3&14\\0&0&0&0&5\end{bmatrix}$$

    1.1 (8%) Show $A$ is invertible.

    1.2 (8%) Find $\det(A^{-1})$.

    </div>

    **這題在問什麼**　1.1 是證明題：要寫出「為什麼可逆」，不能只寫「可逆」。1.2 求 $A^{-1}$ 的行列式。

    **怎麼解**

    - 1.1：用「$\det A\ne0\iff A$ 可逆」（[2.4](#u2-4)）。$A$ 只差第 2 列的 $-1$ 就是上三角，一次列運算就能化成三角形。
    - 1.2：**不用求 $A^{-1}$**。$AA^{-1}=I$ 兩邊取行列式：$\det A\cdot\det(A^{-1})=\det I=1$，所以 $\det(A^{-1})=1/\det A$。

    **詳解**　$R_2+R_1$（不改變行列式）：第 2 列變成 $(0,8,10,12,14)$，矩陣變成上三角，對角線是 $1,8,1,3,5$：

    $$\det A=1\cdot8\cdot1\cdot3\cdot5=120\ne0$$

    1.1：$\det A=120\ne0$，所以 $A$ 可逆。

    1.2：$\det(A^{-1})=\dfrac1{\det A}=\dfrac1{120}$。

#### 換你試試

**T-1.** 計算 $\det\begin{bmatrix}1&2&3\\2&5&7\\3&7&11\end{bmatrix}$。

??? quiz "看答案"
    $R_2-2R_1=(0,1,1)$，$R_3-3R_1=(0,1,2)$，$R_3-R_2=(0,0,1)$。都是「加上另一列的倍數」，行列式不變。上三角，對角線 $1,1,1$，$\det=1$。

**T-2.** 計算 $\det\begin{bmatrix}1&2&0&0\\3&4&0&0\\0&0&2&1\\0&0&5&3\end{bmatrix}$。

??? quiz "看答案"
    區塊對角：$\begin{vmatrix}1&2\\3&4\end{vmatrix}\cdot\begin{vmatrix}2&1\\5&3\end{vmatrix}=(4-6)(6-5)=-2$。

**T-3.** $A$ 是 3×3，$\det A=5$。求 $\det(2A)$、$\det(A^{-1})$、$\det(A^TA)$、$\det(\operatorname{adj}A)$。

??? quiz "看答案"
    $\det(2A)=2^3\cdot5=40$（不是 10，三列各乘了 2）；$\det(A^{-1})=\frac15$；$\det(A^TA)=5\cdot5=25$；$\det(\operatorname{adj}A)=5^{3-1}=25$。

### 2.4 可逆矩陣定理：是非題的總開關 {#u2-4}

$A$ 是 $n\times n$ 方陣。下面這些敘述**全部等價**：只要一個成立，其他全部成立；只要一個不成立，其他全部不成立。

1. $A$ 可逆。
2. $\det A\ne0$。
3. $A$ 的 RREF 是 $I$（$A$ 和 $I$ 列等價）。
4. $\operatorname{rank}A=n$。
5. $A\mathbf x=\mathbf 0$ 只有 $\mathbf x=\mathbf 0$ 一個解（null space $=\{\mathbf 0\}$）。
6. 對每個 $\mathbf b$，$A\mathbf x=\mathbf b$ 都恰好有一個解。
7. $A$ 的各欄線性獨立；各欄生成 $\mathbb R^n$；各欄是 $\mathbb R^n$ 的基底。各列也一樣。
8. 0 不是 $A$ 的特徵值。
9. $A$ 可以寫成基本矩陣（elementary matrix）的乘積。
10. $T(\mathbf x)=A\mathbf x$ 是一對一，也是映成。

**為什麼全部綁在一起**：這些都在說同一件事：**$A$ 沒有把空間壓扁**。用 pivot 來看最清楚：$n\times n$ 的 $A$ 化簡後，

- 如果**每一欄都有 pivot**（$n$ 個）：RREF 是 $I$、rank $=n$、沒有自由變數（$A\mathbf x=\mathbf 0$ 只有零解）、每一列也都有 pivot（不會出現 $[0\ \cdots\ 0\mid c]$，每個 $\mathbf b$ 都有解）、三角形的對角線都不是 0（$\det\ne0$）。
- 如果**少了一個 pivot**：出現整列 0、有自由變數、$\det=0$，上面每一條都不成立。

Interactive Linear Algebra 把它整理成〈The Invertible Matrix Theorem〉一節。

**用法**：題目問其中一個，就挑最好檢查的另一個來回答。最好檢查的通常是**行列式**（三角矩陣一眼看出來）或**化簡看 pivot**。

!!! example "中正 115 Q1（5 分）"
    <div class="en-q" markdown="1">

    1 (5 pt) Prove or disprove that $A$ is row equivalent to $I$.

    $$A=\begin{bmatrix}\pi&0&0&0\\13&2&0&0\\5&105&1&0\\e&3&11&7.7\end{bmatrix}$$

    </div>

    **這題在問什麼**　row equivalent to $I$：$A$ 能不能用列運算化成單位矩陣 $I$。Prove or disprove：如果對，就證明；如果錯，就說明為什麼不行。

    **怎麼解**　由可逆矩陣定理，「$A$ 和 $I$ 列等價」$\iff$ $A$ 可逆 $\iff$ $\det A\ne0$。$A$ 是下三角，行列式就是對角線相乘。

    **詳解**　$\det A=\pi\cdot2\cdot1\cdot7.7=15.4\pi\ne0$，所以 $A$ 可逆。由可逆矩陣定理，$A$ 和 $I$ 列等價（敘述正確，要 prove）。

    題目放 $\pi$、$e$、105 這些數字是要嚇你，其實只要看對角線。

!!! example "中山乙組 109 #17（2%，是非題）"
    <div class="en-q" markdown="1">

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    17\. (2%) If $A$ is a 3×3 matrix such that the system $A\mathbf x = \mathbf 0$ has only the trivial solution, then the equation $A\mathbf x = \mathbf b$ is consistent for every $\mathbf b$ in $\mathbb R^3$.

    </div>

    **這題在問什麼**　trivial solution 是零解，consistent 是有解。問：3×3 的 $A$，如果 $A\mathbf x=\mathbf 0$ 只有零解，是不是每個 $\mathbf b$ 都讓 $A\mathbf x=\mathbf b$ 有解？

    **怎麼解**　「只有零解」是定理的第 5 條，「每個 $\mathbf b$ 都有解」是第 6 條。

    **詳解**　**對（A）**。只有零解 → 沒有自由變數 → 3 欄都有 pivot → 3 列也都有 pivot → 化簡後不會出現 $[0\ 0\ 0\mid c]$，所以每個 $\mathbf b$ 都有解。

    **小心**：這要靠 $A$ 是**方陣**。如果 $A$ 是 4×3，3 欄都有 pivot 但第 4 列沒有，有些 $\mathbf b$ 會無解。

學完這節，可以做 [8.2](#u8-2) 的 C-1（中正 112 Q1(c)），它考的就是這張清單。

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** $A$、$B$ 都可逆，$(AB)^{-1}$ 等於？

1. $A^{-1}B^{-1}$
2. $B^{-1}A^{-1}$
3. $(BA)^{-1}$ 的轉置
4. 不一定存在

??? quiz "看解析"
    **B**。可逆矩陣的乘積一定可逆，反矩陣順序相反（先脫鞋再脫襪子）。中山 109 #16 就考「$(AB)^{-1}=A^{-1}B^{-1}$」，答案是錯。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** $A$ 是 4×4，$\det A=3$，$\det(-2A)$ 是多少？

1. $-6$
2. $-24$
3. $48$
4. $-48$

??? quiz "看解析"
    **C**。$\det(kA)=k^n\det A=(-2)^4\cdot3=48$。四列各提出一個 $-2$，負號被抵消了。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** $A$ 是 $n\times n$。下面哪一個**不能**保證 $A$ 可逆？

1. $\det A=-7$
2. $A\mathbf x=\mathbf 0$ 只有零解
3. $A$ 的各欄線性獨立
4. $A$ 是對稱矩陣

??? quiz "看解析"
    **D**。對稱矩陣可以不可逆，例如零矩陣、$\begin{bmatrix}1&1\\1&1\end{bmatrix}$。其他三個都是可逆矩陣定理裡的敘述。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 下面哪一個敘述**一定對**？（$A$、$B$ 是 $n\times n$）

1. $\det(AB)=\det(BA)$
2. $AB=BA$
3. $\det(A+B)=\det A+\det B$
4. $AB=0$ 則 $A=0$ 或 $B=0$

??? quiz "看解析"
    **A**。$\det(AB)=\det A\det B=\det B\det A=\det(BA)$，就算 $AB\ne BA$，兩個的行列式還是一樣。其他三個都是中山 109 是非題考過的錯誤敘述。

</div>

## 單元 3：向量空間、基底、rank {#u3}

!!! key "一句話重點"
    這個單元的題目都在問同一件事：**這些向量能組出哪些向量？裡面有沒有多餘的？** 回答的方法也只有一個：把向量排成矩陣的欄，化簡，看 pivot。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| span | 生成：所有線性組合 | Determine whether the polynomial p … is in the span of $p_1$, $p_2$, and $p_3$.（中正 115） |
| subspace | 子空間 | Which of the following are subspaces of $\mathbb R^3$ ?（中正 113） |
| linearly independent | 線性獨立 | $v_1$, $v_5$, $v_6$ are linear independent（中山 108，原題少了 -ly） |
| basis（複數 bases） | 基底 | Find bases for the row space and the column space of the matrix（中正 114） |
| dimension | 維度 | Find the dimensions of the following subspaces of $\mathbb R^4$.（中正 109） |
| All vectors of the form … | 所有長成 … 這樣的向量 | All vectors of the form $(a, b, c, 0)$.（中正 109） |
| null space / row space / column space | 零空間／列空間／欄空間（台灣課本常叫「行空間」） | Find a basis for the null space of A.（中正 110） |
| rank / nullity | 秩／零度（null space 的維度） | Find the rank and the nullity of A.（中正 110） |
| extend … to a basis | 補成基底 | Extend this basis to a basis for $\mathbb R^3$.（中正 110） |
| coordinate vector | 座標向量 | Find the coordinate vector of v … relative to the basis S（中正 111） |
| transition matrix | 轉移矩陣（換底矩陣） | Find the transition matrix from B to S.（中正 108） |

### 3.0 觀念課：span、獨立、基底、維度 {#u3-0}

#### 先複習：向量是一串數字，也是一支箭頭

$\mathbb R^2$ 裡的向量是兩個數 $(x,y)$，畫成從原點指到點 $(x,y)$ 的箭頭；$\mathbb R^3$ 的向量是三個數，$\mathbb R^n$ 的向量是 $n$ 個數。同一個向量有兩種看法：

- **一串數字**：$\mathbf u=(1,2)$，計算的時候用這個。
- **一支箭頭**：往右 1、往上 2，想像的時候用這個。

這個單元的所有觀念，只用到向量的兩種運算：

1. **相加**：對應的位置相加，${(1,2)+(3,1)=(4,3)}$。畫成箭頭就是**頭接尾**：先走 $\mathbf u$，再從它的終點接著走 $\mathbf v$。
2. **乘倍數**（純量乘法）：每個位置都乘同一個數，${2(2,1)=(4,2)}$。方向不變、長度變 2 倍；乘負數就反向。「純量」（scalar）就是一個普通的數，用來和向量區分。

<figure class="fig">
<svg viewBox="0 0 360 196" style="max-width:440px" role="img" aria-label="左：u=(1,2) 加 v=(3,1)。先走 u 再從 u 的終點走 v，到達 (4,3)；先走 v 再走 u 也到同一點，所以 u+v=(4,3)。右：v=(2,1)、2v=(4,2)、−v=(−2,−1) 都在通過原點的同一條直線上。">
<path class="ax" style="stroke-opacity:.38" d="M26,165 L26,36 M56,165 L56,36 M86,165 L86,36 M116,165 L116,36 M146,165 L146,36 M11,150 L173,150 M11,120 L173,120 M11,90 L173,90 M11,60 L173,60"/>
<path class="ax" d="M11,150 L173,150 M26,165 L26,36"/>
<path class="db" d="M56,90 L146,60"/>
<path class="da" d="M116,120 L146,60"/>
<path class="arw-a" d="M26,150 L52,98"/>
<polygon class="ah-a" points="56,90 56.4,100.3 47.5,95.8"/>
<path class="arw-b" d="M26,150 L107.5,122.8"/>
<polygon class="ah-b" points="116,120 109,127.5 105.9,118.2"/>
<path class="arw-c" d="M26,150 L138.8,65.4"/>
<polygon class="ah-c" points="146,60 141.8,69.4 135.8,61.4"/>
<text x="47" y="86" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="124" y="126" text-anchor="start" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="146" y="46" text-anchor="middle" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u + v</text>
<text x="101" y="64" text-anchor="middle" dominant-baseline="central" class="tb sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="142" y="90" text-anchor="start" dominant-baseline="central" class="ta sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="90" y="176" text-anchor="middle" dominant-baseline="central">相加：頭接尾</text>
<path class="ax" d="M190,98 L358,98 M272,154 L272,40"/>
<path class="dash" d="M190,139 L358,55"/>
<path class="arw-c" d="M268.9,91.7 L340.9,55.7"/>
<polygon class="ah-c" points="348.9,51.7 343.1,60.2 338.6,51.3"/>
<path class="arw-b" d="M272,98 L304,82"/>
<polygon class="ah-b" points="312,78 306.2,86.5 301.7,77.6"/>
<path class="arw-a" d="M272,98 L240,114"/>
<polygon class="ah-a" points="232,118 237.8,109.5 242.3,118.4"/>
<text x="338" y="42" text-anchor="middle" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">2v</text>
<text x="316" y="91" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="234" y="132" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">−v</text>
<text x="272" y="176" text-anchor="middle" dominant-baseline="central">乘倍數：同一條線上伸縮</text>
</svg>
<figcaption>左：u + v 就是「先走 u，再接著走 v」（虛線是另一種順序，終點一樣）。右：乘 2 變兩倍長、乘 −1 反向，乘倍數永遠留在 v 所在的那條直線上。</figcaption>
</figure>

#### 線性組合與 span

向量 $\mathbf v_1,\dots,\mathbf v_k$ 的**線性組合**是 $c_1\mathbf v_1+\cdots+c_k\mathbf v_k$（$c_i$ 是任意實數）。所有線性組合放在一起，叫做它們的 **span**：「用這些向量組得出來的所有向量」。

白話：線性組合就是「每個向量各拿幾份，加起來」。$c_i$ 叫做**係數**，可以是負數（反方向走）、0（不用它）或小數。

**例**：$\mathbf u=(1,2)$、$\mathbf v=(3,1)$。拿 2 份 $\mathbf u$、1 份 $\mathbf v$：

$$2\mathbf u+\mathbf v=(2,4)+(3,1)=(5,5)$$

所以 $(5,5)$ 是 $\mathbf u$、$\mathbf v$ 的一個線性組合。畫成箭頭：沿著 $\mathbf u$ 走兩步，再接著走一步 $\mathbf v$。

<figure class="fig">
<svg viewBox="0 0 360 222" style="max-width:440px" role="img" aria-label="u=(1,2)、v=(3,1)。沿 u 走兩次到 (2,4)，再走一次 v 到 (5,5)，所以 (5,5)=2u+v。虛線是先走 v 再走兩次 u，終點一樣。">
<path class="ax" style="stroke-opacity:.38" d="M30,209.5 L30,42.1 M57,209.5 L57,42.1 M84,209.5 L84,42.1 M111,209.5 L111,42.1 M138,209.5 L138,42.1 M165,209.5 L165,42.1 M192,209.5 L192,42.1 M16.5,196 L200.1,196 M16.5,169 L200.1,169 M16.5,142 L200.1,142 M16.5,115 L200.1,115 M16.5,88 L200.1,88 M16.5,61 L200.1,61"/>
<path class="ax" d="M16.5,196 L200.1,196 M30,209.5 L30,42.1"/>
<path class="db" d="M30,196 L111,169"/>
<path class="da" d="M111,169 L165,61"/>
<path class="arw-a" d="M30,196 L53,150"/>
<polygon class="ah-a" points="57,142 57.4,152.3 48.5,147.8"/>
<path class="arw-a" d="M57,142 L80,96"/>
<polygon class="ah-a" points="84,88 84.4,98.3 75.5,93.8"/>
<path class="arw-b" d="M84,88 L156.5,63.8"/>
<polygon class="ah-b" points="165,61 158,68.5 154.9,59.2"/>
<path class="arw-c" d="M30,196 L158.6,67.4"/>
<polygon class="ah-c" points="165,61 162.1,70.9 155.1,63.9"/>
<text x="34.5" y="169" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="61.5" y="115" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="122.5" y="61.5" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="175" y="55" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">w</text>
<text x="226" y="62" text-anchor="start" dominant-baseline="central" class="ta">u = (1, 2)</text>
<text x="226" y="88" text-anchor="start" dominant-baseline="central" class="tb">v = (3, 1)</text>
<text x="226" y="114" text-anchor="start" dominant-baseline="central" class="tc">w = (5, 5)</text>
<text x="226" y="150" text-anchor="start" dominant-baseline="central" class="tc">w = 2u + v</text>
<text x="226" y="172" text-anchor="start" dominant-baseline="central" class="sm">先走 2 個 u，</text>
<text x="226" y="191" text-anchor="start" dominant-baseline="central" class="sm">再走 1 個 v</text>
</svg>
<figcaption>(5, 5) = 2u + v：沿著 u 走兩步，再接一步 v。虛線是先走 v、再走兩步 u，終點一樣。</figcaption>
</figure>

**反過來問**：$(5,5)$ 要用幾份 $\mathbf u$、幾份 $\mathbf v$？令份數是 $c_1$、$c_2$：

$$c_1\begin{bmatrix}1\\2\end{bmatrix}+c_2\begin{bmatrix}3\\1\end{bmatrix}=\begin{bmatrix}5\\5\end{bmatrix}$$

每個位置分開寫，就是單元 1 的方程組：

$$\begin{cases}c_1+3c_2=5\\2c_1+c_2=5\end{cases}$$

第一式乘 2 減第二式：$5c_2=5$，$c_2=1$，再代回去 $c_1=2$。**「組不組得出來」永遠是解方程組**：有解就組得出來，無解就組不出來。

3Blue1Brown 第 2 集的想法：每個 $c_i$ 是一個旋鈕，轉動所有旋鈕，箭頭的尖端能走到的所有地方，就是 span。先看平面 $\mathbb R^2$，只有這幾種情況：

<figure class="fig">
<svg viewBox="0 0 360 178" role="img" aria-label="三個小圖。左：只有一個向量 v，span 是通過原點的一條直線。中：w 和 v 平行，span 還是那條直線。右：u 和 v 不平行，各走整數步的格子已經鋪滿，span 是整個平面。">
<path class="ax" d="M6,72 L114,72 M60,129 L60,15"/>
<path class="lc" style="stroke-width:3;stroke-opacity:.55" d="M6,99 L114,45"/>
<path class="arw-b" d="M60,72 L82,61"/>
<polygon class="ah-b" points="90,57 84.2,65.5 79.7,56.6"/>
<text x="92" y="45" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="60" y="145" text-anchor="middle" dominant-baseline="central">直線</text>
<text x="60" y="164" text-anchor="middle" dominant-baseline="central" class="sm">span{v}</text>
<path class="ax" d="M126,72 L234,72 M180,129 L180,15"/>
<path class="lc" style="stroke-width:3;stroke-opacity:.55" d="M126,99 L234,45"/>
<path class="arw-b" d="M180,72 L202,61"/>
<polygon class="ah-b" points="210,57 204.2,65.5 199.7,56.6"/>
<text x="212" y="45" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<path class="arw-a" d="M180,72 L165.5,79.2"/>
<polygon class="ah-a" points="157.5,83.2 163.3,74.8 167.8,83.7"/>
<text x="153.5" y="95.2" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">w</text>
<text x="180" y="145" text-anchor="middle" dominant-baseline="central">還是直線</text>
<text x="180" y="164" text-anchor="middle" dominant-baseline="central" class="sm">w 和 v 平行</text>
<polygon class="rc" points="246,129 354,129 354,15 246,15"/>
<path class="ax" style="stroke-opacity:.45" d="M279,129 L354,104 M246,115 L354,79 M246,90 L354,54 M246,65 L354,29 M246,40 L321,15 M246,30 L253.5,15 M246,105 L291,15 M271.5,129 L328.5,15 M309,129 L354,39 M346.5,129 L354,114"/>
<path class="ax" d="M246,72 L354,72 M300,129 L300,15"/>
<path class="arw-a" d="M300,72 L311,50"/>
<polygon class="ah-a" points="315,42 315.4,52.3 306.5,47.8"/>
<path class="arw-b" d="M300,72 L336.5,59.8"/>
<polygon class="ah-b" points="345,57 338,64.5 334.9,55.2"/>
<text x="307" y="38" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="335" y="69" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="300" y="145" text-anchor="middle" dominant-baseline="central">整個平面</text>
<text x="300" y="164" text-anchor="middle" dominant-baseline="central" class="sm">u、v 不平行</text>
</svg>
<figcaption>綠色是 span。左：一個向量只能走自己的倍數，是一條直線。中：w 和 v 平行，沒有帶來新方向，還是同一條直線。右：u、v 不平行，各走整數步就鋪出斜格子，配上小數倍，整個平面都走得到。</figcaption>
</figure>

（只有零向量的話，span 就只有原點 $\{\mathbf 0\}$ 一個點。）再到 $\mathbb R^3$ 裡想像：

| 向量 | span 長什麼樣子 |
|---|---|
| 一個非零向量 $(1,2,0)$ | 通過原點、方向 $(1,2,0)$ 的**直線** |
| 兩個不平行的向量 | 通過原點的**平面** |
| 兩個平行的向量，例如 $(1,2,0)$、$(2,4,0)$ | 還是一條直線：第二個是多餘的 |
| 三個「不在同一平面」的向量 | 整個 $\mathbb R^3$ |

<figure class="fig">
<svg viewBox="0 0 360 250" style="max-width:420px" role="img" aria-label="立體圖：藍色的 a、b 不平行，張出一個通過原點的平面（綠色）。橘色的 c 不在這個平面上。a、b、c 三個的 span 是整個 R³。">
<polygon class="fc" style="fill-opacity:.12;stroke-width:1.2" points="243.9,70.2 312.1,185.8 92.1,185.8 23.9,70.2"/>
<path class="ax" d="M203.5,102.3 L108,171.6"/>
<path class="ax" d="M40.4,128 L326.4,128"/>
<path class="ax" d="M168,211.6 L168,26.8"/>
<text x="102.5" y="175.5" text-anchor="middle" dominant-baseline="central" class="sm">x</text>
<text x="337.4" y="128" text-anchor="middle" dominant-baseline="central" class="sm">y</text>
<text x="168" y="15.8" text-anchor="middle" dominant-baseline="central" class="sm">z</text>
<path class="arw-b" d="M168,128 L207.9,108.8"/>
<polygon class="ah-b" points="216,104.9 210,113.3 205.7,104.3"/>
<path class="arw-b" d="M168,128 L121.1,87.7"/>
<polygon class="ah-b" points="114.3,81.8 124.4,83.9 117.9,91.5"/>
<path class="dash" style="stroke-width:1.2" d="M168,128 L252,151.1"/>
<path class="dash" style="stroke-width:1.2" d="M252,151.1 L252,34.5"/>
<path class="lt" d="M168,128 L246,41.2"/>
<polygon class="tt" points="252,34.5 249.7,44.5 242.3,37.9"/>
<text x="226" y="102.9" text-anchor="start" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">a</text>
<text x="104.3" y="77.8" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b</text>
<text x="262" y="34.5" text-anchor="start" dominant-baseline="central" class="tt" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">c</text>
<text x="282.1" y="171.8" text-anchor="end" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">a、b 的 span</text>
</svg>
<figcaption>a、b（藍）不平行，張出通過原點的平面（綠）。c（橘）不在這個平面上，帶來第三個方向，所以 a、b、c 的 span 是整個 R³。如果 c 也躺在綠色平面上，span 就還是那個平面。</figcaption>
</figure>

規律：**每多一個「帶來新方向」的向量，span 就多一個維度**（點 → 線 → 面 → 整個空間）。新向量如果只是舊方向的組合，span 不會變大。

**跟單元 1 的關係**：把向量排成矩陣 $A$ 的欄，$A\mathbf x$ 就是各欄的線性組合（[2.0](#u2-0)）。所以

$$A\mathbf x=\mathbf b\ \text{有解}\iff\mathbf b\ \text{在}\ A\ \text{各欄的 span 裡}$$

「$\mathbf p$ 在不在 span 裡」的題目，就是解一個方程組。

#### 線性獨立：沒有多餘的向量

把向量一個一個加進來：如果每個新向量都帶來**新的方向**（不在前面那些向量的 span 裡），span 就一直變大，這組向量**線性獨立**。如果某個向量已經能用其他向量組出來，它就是多餘的，這組向量**線性相依**。

<figure class="fig">
<svg viewBox="0 0 360 180" role="img" aria-label="三個小圖。左：u、v 不平行，線性獨立。中：w=2u 和 u 平行，相依。右：w=(5,5)=2u+v，可以用 u、v 組出來，相依。">
<path class="ax" d="M9.4,124 L122.5,124 M18,132.6 L18,21.4"/>
<path class="arw-a" d="M18,124 L33,94"/>
<polygon class="ah-a" points="37,86 37.4,96.3 28.5,91.8"/>
<path class="arw-b" d="M18,124 L66.5,107.8"/>
<polygon class="ah-b" points="75,105 68,112.5 64.9,103.2"/>
<text x="77" y="117" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="29" y="83" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="60" y="150" text-anchor="middle" dominant-baseline="central" class="tc">獨立</text>
<text x="60" y="168" text-anchor="middle" dominant-baseline="central" class="sm">u、v 不平行</text>
<path class="ax" d="M129.4,124 L242.5,124 M138,132.6 L138,21.4"/>
<path class="arw-a" d="M138,124 L153,94"/>
<polygon class="ah-a" points="157,86 157.4,96.3 148.5,91.8"/>
<path class="arw-c" d="M145,120.5 L179,52.5"/>
<polygon class="ah-c" points="183,44.5 183.4,54.8 174.5,50.3"/>
<text x="192" y="48" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">w</text>
<text x="149" y="83" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="180" y="150" text-anchor="middle" dominant-baseline="central" class="ta">相依</text>
<text x="180" y="168" text-anchor="middle" dominant-baseline="central" class="sm">w = 2u</text>
<path class="ax" d="M249.4,124 L362.5,124 M258,132.6 L258,21.4"/>
<path class="arw-a" d="M258,124 L273,94"/>
<polygon class="ah-a" points="277,86 277.4,96.3 268.5,91.8"/>
<path class="da" d="M277,86 L296,48"/>
<path class="db" d="M296,48 L353,29"/>
<path class="arw-b" d="M258,124 L306.5,107.8"/>
<polygon class="ah-b" points="315,105 308,112.5 304.9,103.2"/>
<path class="arw-c" d="M258,124 L346.6,35.4"/>
<polygon class="ah-c" points="353,29 350.1,38.9 343.1,31.9"/>
<text x="317" y="117" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="351" y="17" text-anchor="middle" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">w</text>
<text x="269" y="83" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="300" y="150" text-anchor="middle" dominant-baseline="central" class="ta">相依</text>
<text x="300" y="168" text-anchor="middle" dominant-baseline="central" class="sm">w = 2u + v</text>
</svg>
<figcaption>左：兩個不平行的向量，誰都不是誰的倍數，獨立。中：w 只是 u 的 2 倍，多餘。右：w 可以用 2 個 u 加 1 個 v 組出來（虛線），也是多餘的。R² 裡放 3 個向量一定會有多餘的。</figcaption>
</figure>

考試證明用的定義：

$$c_1\mathbf v_1+\cdots+c_k\mathbf v_k=\mathbf 0\ \text{只有}\ c_1=\cdots=c_k=0\ \text{這組解}$$

如果有不全為 0 的 $c$ 讓它等於 $\mathbf 0$，就是相依：例如 $2(1,2,0)-(2,4,0)=\mathbf 0$，所以 $(2,4,0)=2(1,2,0)$ 是多餘的。

**為什麼「有多餘的」和「有不全為 0 的解」是同一件事**：用上圖右邊的例子，$\mathbf w=(5,5)=2\mathbf u+\mathbf v$。

- **有多餘的 ⟹ 有不全為 0 的解**：把 $\mathbf w$ 移到同一邊，${2\mathbf u+\mathbf v-\mathbf w=\mathbf 0}$，係數 $(2,1,-1)$ 不全為 0。
- **有不全為 0 的解 ⟹ 有多餘的**：反過來，從 ${2\mathbf u+\mathbf v-\mathbf w=\mathbf 0}$ 可以解出 ${\mathbf w=2\mathbf u+\mathbf v}$。只要某個係數不是 0，那個向量就能移項、除掉係數，寫成其他向量的組合。

所以定義說「只有全部係數都是 0，才湊得出 $\mathbf 0$」，意思就是「沒有任何一個向量能用其他的組出來」。

用單元 1 的話說：向量排成 $A$ 的欄，**$A\mathbf x=\mathbf 0$ 只有零解（沒有自由變數）⟺ 獨立**。

**例**：$\mathbf u=(1,2)$、$\mathbf v=(3,1)$ 獨立嗎？解 ${c_1\mathbf u+c_2\mathbf v=\mathbf 0}$：

$$\begin{cases}c_1+3c_2=0\\2c_1+c_2=0\end{cases}$$

第一式乘 2 減第二式：$5c_2=0$，所以 $c_2=0$，代回去 $c_1=0$。只有零解，**獨立**，和上圖左邊一致：兩支箭頭不平行，誰都不是誰的倍數。

#### 子空間：加來加去、乘來乘去都跑不出去

$\mathbb R^n$ 裡的一個集合 $W$，如果同時滿足

- $W$ 裡任兩個向量相加，結果還在 $W$ 裡；
- $W$ 裡任何一個向量乘任何倍數，結果還在 $W$ 裡；

$W$ 就叫做**子空間**（subspace）。乘 0 倍會得到 $\mathbf 0$，所以子空間一定包含原點。

$\mathbb R^2$ 的子空間只有三種：$\{\mathbf 0\}$、通過原點的直線、整個 $\mathbb R^2$。$\mathbb R^3$ 的有四種：$\{\mathbf 0\}$、通過原點的直線、通過原點的平面、整個 $\mathbb R^3$。**沒通過原點的直線或平面不是子空間**，第一象限、兩條座標軸合起來也不是（[3.1](#u3-1) 有圖）。

**任何一組向量的 span 都是子空間**：兩個線性組合相加，還是線性組合；線性組合乘倍數，也還是線性組合。反過來，每個子空間也都是某幾個向量的 span（例如通過原點的平面，就是平面上兩個不平行向量的 span）。所以可以把子空間想成：**通過原點、平平直直的線、面或整個空間**。

#### 基底：剛好夠用，沒有多餘

子空間 $V$ 的**基底**（basis）是一組向量，同時滿足：

1. **span 是整個 $V$**：$V$ 裡每個向量都組得出來，夠用；
2. **線性獨立**：沒有多餘的向量。

基底就像一套座標格子。下圖的兩組都是 $\mathbb R^2$ 的基底：

<figure class="fig">
<svg viewBox="0 0 360 190" style="max-width:440px" role="img" aria-label="左：標準基底 e1=(1,0)、e2=(0,1) 的方格。右：基底 b1=(2,1)、b2=(−1,1) 的斜格子。兩種格子都鋪滿整個平面。">
<path class="ax" style="stroke-opacity:.5" d="M15,151.5 L15,16.5 M40,151.5 L40,16.5 M65,151.5 L65,16.5 M90,151.5 L90,16.5 M115,151.5 L115,16.5 M140,151.5 L140,16.5 M165,151.5 L165,16.5 M10,134 L170,134 M10,109 L170,109 M10,84 L170,84 M10,59 L170,59 M10,34 L170,34"/>
<path class="ax" d="M10,84 L170,84 M90,151.5 L90,16.5"/>
<path class="arw-a" d="M90,84 L106,84"/>
<polygon class="ah-a" points="115,84 106,89 106,79"/>
<path class="arw-b" d="M90,84 L90,68"/>
<polygon class="ah-b" points="90,59 95,68 85,68"/>
<text x="121" y="96" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₁</text>
<text x="84" y="49" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₂</text>
<text x="90" y="172" text-anchor="middle" dominant-baseline="central">標準基底 e₁、e₂</text>
<path class="ax" style="stroke-opacity:.5" d="M262.5,151.5 L190,79 M337.5,151.5 L202.5,16.5 M350,89 L277.5,16.5 M285,151.5 L350,119 M210,151.5 L350,81.5 M190,124 L350,44 M190,86.5 L330,16.5 M190,49 L255,16.5"/>
<path class="ax" d="M190,84 L350,84 M270,151.5 L270,16.5"/>
<path class="arw-a" d="M270,84 L312,63"/>
<polygon class="ah-a" points="320,59 314.2,67.5 309.7,58.6"/>
<path class="arw-b" d="M270,84 L251.4,65.4"/>
<polygon class="ah-b" points="245,59 254.9,61.9 247.9,68.9"/>
<text x="326" y="71" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₁</text>
<text x="239" y="49" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₂</text>
<text x="270" y="172" text-anchor="middle" dominant-baseline="central">另一組基底 b₁、b₂</text>
</svg>
<figcaption>兩組都是 R² 的基底。左邊是平常的方格；右邊是 b₁、b₂ 拉出來的斜格子。兩種格子都鋪滿整個平面，而且每個點都只落在一個「格子座標」上。</figcaption>
</figure>

基底最重要的性質：**$V$ 裡每個向量的組法只有一種**。假設 $\mathbf x$ 有兩種組法：

$$\mathbf x=a_1\mathbf b_1+a_2\mathbf b_2=c_1\mathbf b_1+c_2\mathbf b_2$$

兩式相減得到 ${(a_1-c_1)\mathbf b_1+(a_2-c_2)\mathbf b_2=\mathbf 0}$。$\mathbf b_1$、$\mathbf b_2$ 獨立，係數只能都是 0，所以 $a_1=c_1$、$a_2=c_2$，兩種組法其實是同一種。這組唯一的「份數」，就是 $\mathbf x$ 的**座標**（[3.5](#u3-5)）。

#### 維度：需要幾個旋鈕

同一個空間可以有很多組基底（上圖就是兩組），但**每一組的向量個數都一樣**。這個個數叫做**維度**（dimension），記作 $\dim V$：

| 子空間 | 一組基底 | 維度 |
|---|---|---|
| $\{\mathbf 0\}$ | 沒有向量（空集合） | 0 |
| 通過原點的直線 | 直線上一個非零向量 | 1 |
| 通過原點的平面 | 平面上兩個不平行的向量 | 2 |
| $\mathbb R^n$ | $\mathbf e_1,\dots,\mathbf e_n$（標準基底） | $n$ |

白話：維度就是「描述這個空間裡的一個點，需要幾個數」，也就是需要幾個旋鈕。標準基底 $\mathbf e_i$ 是第 $i$ 個位置是 1、其他是 0 的向量，例如 $\mathbb R^3$ 的 ${\mathbf e_2=(0,1,0)}$。

在 $n$ 維的空間裡，有三個常用的結論（選擇題、是非題很常考）：

- **超過 $n$ 個向量，一定相依**：例如 $\mathbb R^2$ 裡放 3 個向量，一定有一個是多餘的（上面獨立的圖，右邊那組）。
- **少於 $n$ 個向量，一定 span 不了整個空間**：$\mathbb R^3$ 裡 2 個向量最多張出一個平面。
- **剛好 $n$ 個向量：獨立 ⟺ span 整個空間**。兩個條件只要檢查一個，另一個自動成立。所以要判斷「$n$ 個向量是不是 $\mathbb R^n$ 的基底」，排成方陣算行列式（[2.3](#u2-3)）就好：$\det\ne0$ 就是基底。

#### 不只是箭頭：多項式、矩陣也是向量

只要能相加、能乘倍數，就能當向量（3Blue1Brown 第 16 集）。考試常見：

- $P_3$（次數 $\le3$ 的多項式）：$a+bx+cx^2+dx^3$ 對應到 $(a,b,c,d)$，維度 4。$P_n$ 的維度是 $n+1$。
- $2\times2$ 矩陣：$\begin{bmatrix}a&b\\c&d\end{bmatrix}$ 對應到 $(a,b,c,d)$，維度 4。
- 2×2 對稱矩陣：$\begin{bmatrix}a&b\\b&d\end{bmatrix}$ 只有 3 個自由的數，維度 3。

**把它們換成座標 $(a,b,c,\dots)$，就變回 $\mathbb R^n$ 的問題**，一樣用矩陣化簡解。

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 2 集講 span 和基底，第 7 集講 column space、null space，第 16 集講「多項式也是向量」。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **互動教科書（英文）**：〈[Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/)〉的 Vector Equations and Spans、Linear Independence、Subspaces、Basis and Dimension 四節，可以拖拉向量看 span 怎麼變。
    - **中文筆記（資工所考生整理）**：[向量空間](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter03/01.html)、[子空間](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter03/02.html)、[生成與線性獨立](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter03/03.html)、[基底與維度](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter03/04.html)。

#### 換你試試（答案就在下面，先遮住）

**T-1.** $(1,2,3)$、$(2,4,6)$、$(0,1,1)$ 的 span 是直線、平面還是 $\mathbb R^3$？

??? quiz "看答案"
    **平面**。$(2,4,6)=2(1,2,3)$ 是多餘的；剩下 $(1,2,3)$ 和 $(0,1,1)$ 不平行，span 是通過原點的平面。

**T-2.** $\mathbb R^2$ 裡，$\{(1,0),(0,1),(1,1)\}$ 是基底嗎？

??? quiz "看答案"
    **不是**。它 span 整個 $\mathbb R^2$，但 $(1,1)=(1,0)+(0,1)$ 是多餘的，不獨立。$\mathbb R^2$ 的基底一定剛好 2 個向量。

### 3.1 判斷子空間 {#u3-1}

**步驟模板**：$W$ 是 $V$ 的子集合，檢查三件事：

1. $\mathbf 0\in W$。
2. $\mathbf u,\mathbf v\in W\Rightarrow\mathbf u+\mathbf v\in W$（加法封閉）。
3. $\mathbf u\in W\Rightarrow c\mathbf u\in W$（純量乘法封閉）。

**為什麼一定要過原點**：第 3 條取 $c=0$，$0\cdot\mathbf u=\mathbf 0$ 就一定要在 $W$ 裡。所以先檢查 $\mathbf 0$，不在就直接淘汰。

<figure class="fig">
<svg viewBox="0 0 290 200" style="max-width:340px" role="img" aria-label="藍線 W：x−2y=0 通過原點。紅線 L：x−2y=−2 不通過原點。u=(0,1) 和 v=(2,2) 都在 L 上，但 u+v=(2,3) 不在 L 上。">
<path class="ax" d="M10,160 H285 M60,195 V8"/>
<path class="lb" d="M20,180 L260,60"/>
<path class="la" d="M20,140 L220,40"/>
<path class="arw" d="M60,160 L60,128"/>
<path class="ah" d="M60,120 L55,130 L65,130 Z"/>
<path class="arw" d="M60,160 L134.3,85.7"/>
<path class="ah" d="M140,80 L136.5,90.6 L129.4,83.5 Z"/>
<path class="arw-c" d="M60,160 L135.6,46.7"/>
<path class="ah-c" d="M140,40 L138.6,51.1 L130.3,45.5 Z"/>
<text x="52" y="132" text-anchor="end">u</text>
<text x="148" y="94">v</text>
<text x="148" y="44" class="tc">u + v</text>
<text x="266" y="62" class="tb">W</text>
<text x="226" y="40" class="ta">L</text>
<text x="54" y="178" class="sm" text-anchor="end">0</text>
</svg>
<figcaption>藍線 W：x − 2y = 0，通過原點，是子空間。紅線 L：x − 2y = −2，沒有通過原點：u = (0, 1)、v = (2, 2) 都在 L 上，u + v = (2, 3) 卻不在 L 上（綠色），所以 L 不是子空間。</figcaption>
</figure>

**快速判斷**：

- 條件是「**齊次線性方程式**」（等號右邊是 0，沒有平方、絕對值、變數相乘、常數項）的，一定是子空間。可以寫成「參數 × 固定向量」相加，也就是某些向量的 span。
- 有常數、平方、「可逆」「不可逆」這類條件的，通常不是，**舉一個反例**就好。

#### 兩種常見的「不是」

含 $\mathbf 0$ 只是第一關，加法、乘倍數兩條都要檢查。下面兩個集合都含原點，卻都不是子空間：

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="左：第一象限含原點、加法封閉，但 u=(2,1) 乘 −1 變成 (−2,−1)，跑出第一象限。右：x 軸和 y 軸的聯集含原點、乘倍數封閉，但 u=(2,0) 加 v=(0,1.5) 得 (2,1.5)，不在任何一條軸上。">
<polygon class="rb" points="92,92 173.2,92 173.2,22 92,22"/>
<path class="ax" d="M10.8,92 L173.2,92 M92,150.8 L92,22"/>
<path class="arw-b" d="M92,92 L140,68"/>
<polygon class="ah-b" points="148,64 142.2,72.5 137.7,63.6"/>
<path class="arw-a" d="M92,92 L44,116"/>
<polygon class="ah-a" points="36,120 41.8,111.5 46.3,120.4"/>
<text x="150" y="52" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="40" y="134" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">−u</text>
<text x="92" y="170" text-anchor="middle" dominant-baseline="central">第一象限</text>
<text x="92" y="188" text-anchor="middle" dominant-baseline="central" class="sm">乘 −1 跑出去</text>
<path class="ax" d="M188.8,92 L351.2,92 M270,150.8 L270,22"/>
<path class="lb" style="stroke-width:7;stroke-opacity:.28" d="M188.8,92 L351.2,92 M270,150.8 L270,22"/>
<path class="db" d="M326,92 L326,50"/>
<path class="db" d="M270,50 L326,50"/>
<path class="arw-b" d="M270,92 L317,92"/>
<polygon class="ah-b" points="326,92 317,97 317,87"/>
<path class="arw-b" d="M270,92 L270,59"/>
<polygon class="ah-b" points="270,50 274.9,59 265.1,59"/>
<path class="arw-a" d="M270,92 L318.8,55.4"/>
<polygon class="ah-a" points="326,50 321.8,59.4 315.8,51.4"/>
<text x="326" y="105" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u</text>
<text x="261" y="50" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="328" y="37" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">u + v</text>
<text x="270" y="170" text-anchor="middle" dominant-baseline="central">x 軸 ∪ y 軸</text>
<text x="270" y="188" text-anchor="middle" dominant-baseline="central" class="sm">相加跑出去</text>
</svg>
<figcaption>兩個都含原點，但都不是子空間。左：第一象限（藍色）裡的 u 乘 −1，跑到第三象限。右：只有兩條座標軸（藍色粗線），u 在 x 軸、v 在 y 軸，u + v 卻兩條軸都不在。</figcaption>
</figure>

#### 證明「是子空間」的完整寫法

**例**：證明 $W=\{(x,y,z):x-2y+z=0\}$ 是 $\mathbb R^3$ 的子空間。

1. **含 $\mathbf 0$**：${0-2\cdot0+0=0}$，所以 $(0,0,0)\in W$。
2. **加法封閉**：設 ${\mathbf u=(u_1,u_2,u_3)}$、${\mathbf v=(v_1,v_2,v_3)}$ 都在 $W$ 裡，也就是 ${u_1-2u_2+u_3=0}$、${v_1-2v_2+v_3=0}$。把 $\mathbf u+\mathbf v$ 代進條件：

    $$(u_1+v_1)-2(u_2+v_2)+(u_3+v_3)$$

    $$=(u_1-2u_2+u_3)+(v_1-2v_2+v_3)$$

    $$=0+0=0$$

    所以 ${\mathbf u+\mathbf v\in W}$。

3. **乘倍數封閉**：${(cu_1)-2(cu_2)+(cu_3)}$ ${=c(u_1-2u_2+u_3)=c\cdot0=0}$，所以 ${c\mathbf u\in W}$。

三條都成立，$W$ 是子空間。

**套路**：條件寫成「某個式子 $=0$」，相加以後式子可以拆回兩個原本的式子，乘倍數以後可以提出 $c$，所以結果還是 0。條件右邊如果是 1，這一步就會變成 ${1+1=2\ne1}$，證不下去，這時就該找反例。

**更快的寫法**：用條件把 $z$ 換掉，$z=-x+2y$，所以

$$(x,y,z)=x(1,0,-1)+y(0,1,2)$$

$W$ 是兩個向量的 span，一定是子空間（[3.0](#u3-0)）。

#### 考古題

!!! example "中正 113 Q2（10 分）"
    <div class="en-q" markdown="1">

    2\. (10 points) Which of the following are subspaces of $\mathbb R^3$ ? Note that there may be *multiple* answers to this question.

    (a) All vectors of the form $(a, 0, 0)$.

    (b) All vectors of the form $(a, 1, 0)$.

    (c) All vectors of the form $(a, b, c)$ where $b = a + c$.

    (d) All vectors of the form $(a, b, c)$ where $c = a - b$.

    (e) All vectors of the form $(a, -a, 0)$.

    </div>

    **這題在問什麼**　五個集合，哪些是 $\mathbb R^3$ 的子空間。*multiple* answers：答案可能不只一個，要全部選出來。「All vectors of the form $(a,0,0)$」是「所有長成 $(a,0,0)$ 的向量」，$a$ 可以是任何實數。

    **怎麼解**　先看 $\mathbf 0$ 在不在裡面，不在就淘汰；在的話，試著寫成「參數 × 固定向量」相加，寫得出來就是某些向量的 span，一定是子空間。

    **詳解**

    | 選項 | 判斷 | 理由 |
    |---|---|---|
    | (a) $(a,0,0)$ | 是 | $=a(1,0,0)$，就是 $x$ 軸 |
    | (b) $(a,1,0)$ | **不是** | 第二個分量永遠是 1，$\mathbf 0$ 不在裡面 |
    | (c) ${b=a+c}$ | 是 | ${(a,a+c,c)}$ ${=a(1,1,0)+c(0,1,1)}$，通過原點的平面 |
    | (d) ${c=a-b}$ | 是 | ${(a,b,a-b)}$ ${=a(1,0,1)+b(0,1,-1)}$，同上 |
    | (e) ${(a,-a,0)}$ | 是 | $=a(1,-1,0)$，通過原點的直線 |

    答案 **(a)(c)(d)(e)**。

!!! example "中正 112 Q1(b)（2 分）"
    <div class="en-q" markdown="1">

    1\. (20 points) Multiple choices questions, gain two points for each correct answer.

    (b) Which one of the following subset of all 2 × 2 real matrices is a vector subspace.

    (1). All 2 × 2 anti-symmetric matrices that is $A^T = -A$.

    (2). All 2 × 2 invertible matrices.

    (3). All 2 × 2 singular matrices.

    (4). All 2 × 2 matrices that satisfy the property $A^2 = 0$.

    </div>

    **這題在問什麼**　所有 2×2 實矩陣是一個向量空間。四個子集合裡，哪一個是子空間（單選）。anti-symmetric 是「反對稱」（$A^T=-A$），invertible 是可逆，singular 是不可逆。

    **怎麼解**　一個一個檢查三個條件。「是」要說明三個條件都成立，「不是」舉一個反例。

    **詳解**

    1. 反對稱 $A^T=-A$：**是**。零矩陣滿足；$(A+B)^T=A^T+B^T=-A-B=-(A+B)$；$(cA)^T=cA^T=-cA$。
    2. 可逆矩陣：不是。零矩陣不可逆，$\mathbf 0$ 不在裡面。
    3. 不可逆矩陣：不是，加法不封閉。$\begin{bmatrix}1&0\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\0&1\end{bmatrix}=I$，兩個不可逆的加起來變成可逆。
    4. $A^2=0$ 的矩陣：不是。$\begin{bmatrix}0&1\\0&0\end{bmatrix}$、$\begin{bmatrix}0&0\\1&0\end{bmatrix}$ 的平方都是 0，但相加得 $\begin{bmatrix}0&1\\1&0\end{bmatrix}$，平方是 $I\ne0$。

    答案 **(1)**。

!!! example "中山乙組 109 #23（2%，是非題）"
    <div class="en-q" markdown="1">

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    23\. (2%) If $V$ is a set that contains the 0-vector, and such that whenever $\mathbf u$ and $\mathbf v$ are in $V$, then $\mathbf u + \mathbf v$ is in $V$, then $V$ is a vector space.

    </div>

    **這題在問什麼**　一個集合 $V$ 含零向量，而且加法封閉。問：這樣就能說 $V$ 是向量空間嗎？

    **怎麼解**　對照三個條件：題目只給了第 1、2 條，少了第 3 條（乘倍數封閉）。找一個「含 $\mathbf 0$、加法封閉，但乘倍數會跑出去」的集合。

    **詳解**　**錯（B）**。反例：第一象限 $\{(x,y):x\ge0,\ y\ge0\}$。它含 $\mathbf 0$，兩個第一象限的向量相加還在第一象限，但 $(-1)(1,1)=(-1,-1)$ 跑出去了。

#### 換你試試

**T-1.** 判斷是不是 $\mathbb R^3$ 的子空間：(a) $x+y+z=0$；(b) $x+y+z=1$；(c) $xy=0$；(d) $x=2y$ 且 $z=0$。

??? quiz "看答案"
    (a) 是：齊次線性。(b) 不是：$\mathbf 0$ 不滿足。(c) 不是：$(1,0,0)$ 和 $(0,1,0)$ 都滿足，相加 $(1,1,0)$ 不滿足。(d) 是：兩條齊次線性條件，是一條通過原點的直線。

### 3.2 線性獨立與 span 的計算 {#u3-2}

**步驟模板**

- **獨立嗎？** 把向量排成矩陣的**欄**，化簡。**每一欄都有 pivot** ⟺ 獨立（沒有自由變數，$A\mathbf x=\mathbf 0$ 只有零解）。方陣的話也可以算行列式：$\det\ne0$ ⟺ 獨立。
- **$\mathbf p$ 在 span 裡嗎？** 解 $c_1\mathbf v_1+\cdots+c_k\mathbf v_k=\mathbf p$，也就是化簡 $[\mathbf v_1\ \cdots\ \mathbf v_k\mid\mathbf p]$。有解 ⟺ 在 span 裡。
- **快速結論**：$\mathbb R^n$ 裡超過 $n$ 個向量一定相依；含零向量一定相依；兩個向量相依 ⟺ 互為倍數。

#### 為什麼「每一欄都有 pivot」就是獨立

$\mathbf v_1,\dots,\mathbf v_k$ 排成 $A$ 的欄，${c_1\mathbf v_1+\cdots+c_k\mathbf v_k}$ 就是 $A\mathbf c$（[2.0](#u2-0)：矩陣乘向量 ＝ 各欄的線性組合）。所以「只有 $\mathbf c=\mathbf 0$ 才湊得出 $\mathbf 0$」就是「$A\mathbf c=\mathbf 0$ 只有零解」。化簡以後：

- **每一欄都有 pivot**：沒有自由變數，只有零解 → **獨立**。
- **有一欄沒有 pivot**：那個變數是自由的，令它是 1，就得到不全為 0 的解 → **相依**。解出來的 $\mathbf c$ 還直接告訴你誰是多餘的。

#### 例 1：判斷獨立，並找出多餘的向量

$\mathbf v_1=(1,2,1)$、$\mathbf v_2=(2,1,0)$、$\mathbf v_3=(1,-1,-1)$ 獨立嗎？

排成欄，用第 1 列消掉下面的數：

$$\begin{bmatrix}1&2&1\\2&1&-1\\1&0&-1\end{bmatrix}\xrightarrow[R_3-R_1]{R_2-2R_1}\begin{bmatrix}1&2&1\\0&-3&-3\\0&-2&-2\end{bmatrix}$$

第 2 列除以 $-3$ 得 $(0,1,1)$，再用它消掉第 3 列和第 1 列的 2：

$$\to\begin{bmatrix}1&2&1\\0&1&1\\0&0&0\end{bmatrix}\xrightarrow{R_1-2R_2}\begin{bmatrix}1&0&-1\\0&1&1\\0&0&0\end{bmatrix}$$

第 3 欄沒有 pivot，**相依**。寫回方程式：${c_1-c_3=0}$、${c_2+c_3=0}$。令 $c_3=1$，得 $c_1=1$、$c_2=-1$：

$$\mathbf v_1-\mathbf v_2+\mathbf v_3=\mathbf 0\quad\Longrightarrow\quad\mathbf v_3=\mathbf v_2-\mathbf v_1$$

代數字看：${(2,1,0)-(1,2,1)=(1,-1,-1)}$，正是 $\mathbf v_3$。三個向量其實都在 $\mathbf v_1$、$\mathbf v_2$ 張出的平面上。

#### 例 2：判斷在不在 span 裡

一樣用 $\mathbf v_1=(1,2,1)$、$\mathbf v_2=(2,1,0)$。

**(a)** $\mathbf p=(3,3,1)$ 在 span 裡嗎？化簡增廣矩陣 $[\,\mathbf v_1\ \mathbf v_2\mid\mathbf p\,]$：

$$\left[\begin{array}{cc|c}1&2&3\\2&1&3\\1&0&1\end{array}\right]\xrightarrow[R_3-R_1]{R_2-2R_1}\left[\begin{array}{cc|c}1&2&3\\0&-3&-3\\0&-2&-2\end{array}\right]$$

第 2 列說 $-3c_2=-3$，第 3 列說 $-2c_2=-2$，都是 $c_2=1$，沒有矛盾；再由第 1 列 ${c_1+2=3}$ 得 $c_1=1$。所以 ${\mathbf p=\mathbf v_1+\mathbf v_2}$，**在** span 裡。

**(b)** $\mathbf q=(1,0,0)$ 呢？

$$\left[\begin{array}{cc|c}1&2&1\\2&1&0\\1&0&0\end{array}\right]\xrightarrow[R_3-R_1]{R_2-2R_1}\left[\begin{array}{cc|c}1&2&1\\0&-3&-2\\0&-2&-1\end{array}\right]$$

第 2 列說 $c_2=\frac23$，第 3 列說 $c_2=\frac12$，**矛盾**（繼續化簡會出現 $[\,0\ \ 0\mid\text{非零}\,]$ 這種列），所以 $\mathbf q$ **不在** span 裡。

用 rank 的說法：加上 $\mathbf p$ 這一欄，rank 還是 2 → 在 span 裡；加上 $\mathbf q$，rank 從 2 變成 3 → 不在。

#### 考古題

!!! example "中山乙組 108 Q5（10%）"
    <div class="en-q" markdown="1">

    I. All the following questions are multiple-choice questions.

    5\. (10%)There are six vectors shown below. Please determine the right description

    $$\vec v_1=\begin{bmatrix}0\\1\\-1\\0\end{bmatrix},\ \vec v_2=\begin{bmatrix}0\\1\\0\\-1\end{bmatrix},\ \vec v_3=\begin{bmatrix}1\\0\\0\\-1\end{bmatrix}$$

    $$\vec v_4=\begin{bmatrix}0\\0\\1\\-1\end{bmatrix},\ \vec v_5=\begin{bmatrix}1\\0\\-1\\0\end{bmatrix},\ \vec v_6=\begin{bmatrix}1\\-1\\0\\0\end{bmatrix}$$

    (A) $\vec v_1$, $\vec v_5$, $\vec v_6$ are linear independent

    (B) $\vec v_1$, $\vec v_3$, $\vec v_4$ are linear independent

    (C) $\vec v_4$, $\vec v_5$, $\vec v_6$ are linear independent

    (D) $\vec v_1$, $\vec v_2$, $\vec v_3$ are linear independent

    </div>

    **這題在問什麼**　六個 $\mathbb R^4$ 的向量。(A)–(D) 各說某三個向量「線性獨立」（原題寫 linear independent，少了 -ly），選出正確的描述。正確的不只一個，都要選。

    **怎麼解**　先觀察有沒有「一個向量是另外兩個的和或差」，有就相依；看不出來就把三個向量排成 4×3 矩陣化簡，3 個 pivot 就獨立。

    **詳解**　**(A) 相依**：$\vec v_1+\vec v_6=(1,0,-1,0)=\vec v_5$。

    (B) 排成欄化簡：

    $$\begin{bmatrix}0&1&0\\1&0&0\\-1&0&1\\0&-1&-1\end{bmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{bmatrix}1&0&0\\0&1&0\\-1&0&1\\0&-1&-1\end{bmatrix}\xrightarrow[R_4+R_2]{R_3+R_1}\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\\0&0&-1\end{bmatrix}\xrightarrow{R_4+R_3}\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\\0&0&0\end{bmatrix}$$

    3 個 pivot，**(B) 獨立**。(C)、(D) 照樣化簡，也都有 3 個 pivot，**都獨立**。答案 **(B)(C)(D)**。

    **捷徑（離散數學的圖）**：每個向量都是「一個位置 $+1$、另一個位置 $-1$」，可以看成 4 個點之間的一條邊：$\vec v_1$ 是 2–3、$\vec v_5$ 是 1–3、$\vec v_6$ 是 1–2。**這種向量相依 ⟺ 邊圍成一個圈**。(A) 的三條邊 1–2、2–3、1–3 是三角形，所以相依；(B) 是 2–3、3–4、1–4 這條路徑，沒有圈，所以獨立。

!!! example "中正 115 Q3（10 分）"
    <div class="en-q" markdown="1">

    3 (10 pt) Determine whether the polynomial

    $$p = 1 + x + x^2 + x^3$$

    is in the span of $p_1 = 8 - 2x + x^2 - 4x^3$, $p_2 = -3 + 9x + 11x^2 + 6x^3$, and $p_3 = 13 - x + 2x^2 + 4x^3$.

    </div>

    **這題在問什麼**　Determine whether：判斷是或不是，再寫理由。問 $p$ 能不能寫成 $c_1p_1+c_2p_2+c_3p_3$。

    **怎麼解**

    1. 多項式換成係數向量（照 $1,x,x^2,x^3$ 的順序）。
    2. 令 $c_1p_1+c_2p_2+c_3p_3=p$，比較每個次方的係數，得到 4 條方程式（一列一個次方，一欄一個 $p_i$）。
    3. 化簡增廣矩陣：有解就在 span 裡，出現矛盾就不在。

    **詳解**

    $$\left[\begin{array}{ccc|c}8&-3&13&1\\-2&9&-1&1\\1&11&2&1\\-4&6&4&1\end{array}\right]\begin{matrix}\leftarrow 1\\\leftarrow x\\\leftarrow x^2\\\leftarrow x^3\end{matrix}$$

    $x^2$ 那一列開頭是 1，換到最上面當 pivot，消掉其他列的第一個數：

    $$\xrightarrow[R_4+4R_1]{R_1\leftrightarrow R_3,\ R_2+2R_1,\ R_3-8R_1}\left[\begin{array}{ccc|c}1&11&2&1\\0&31&3&3\\0&-91&-3&-7\\0&50&12&5\end{array}\right]$$

    （第 2 列是原本的 $x$ 列 $+2\times$，第 3 列是原本的常數列 $-8\times$，第 4 列是 $x^3$ 列 $+4\times$。）

    剩下三條只有 $c_2$、$c_3$ 的方程式：

    - $31c_2+3c_3=3$
    - $-91c_2-3c_3=-7$
    - $50c_2+12c_3=5$

    前兩條相加，$c_3$ 消掉：$-60c_2=-4$，$c_2=\frac1{15}$；代回第一條：$3c_3=3-\frac{31}{15}=\frac{14}{15}$，$c_3=\frac{14}{45}$。

    代進第三條：$50\cdot\frac1{15}+12\cdot\frac{14}{45}=\frac{150+168}{45}=\frac{318}{45}\ne5$。**矛盾，無解**，所以 $p$ **不在** span 裡。

    （用 rank 說：$[p_1\ p_2\ p_3]$ 的 rank 是 3，加上 $p$ 這一欄之後 rank 變 4。也可以用行列式看：四個係數向量排成的 4×4 行列式是 372，不是 0，所以四個獨立，$p$ 不可能用另外三個組出來。）

!!! example "中正 112 Q1(e)（2 分）"
    <div class="en-q" markdown="1">

    1\. (20 points) Multiple choices questions, gain two points for each correct answer.

    (e) Which one of the following statements is not a basis for the vector space of all symmetric 2 × 2 matrices.

    (1). $A=\begin{bmatrix}1&0\\0&0\end{bmatrix},\begin{bmatrix}0&1\\1&0\end{bmatrix},\begin{bmatrix}0&0\\0&1\end{bmatrix}$.

    (2). $A=\begin{bmatrix}3&3\\3&3\end{bmatrix},\begin{bmatrix}0&1\\1&0\end{bmatrix},\begin{bmatrix}1&1\\1&0\end{bmatrix}$.

    (3). $A=\begin{bmatrix}1&1\\1&1\end{bmatrix},\begin{bmatrix}1&1\\1&0\end{bmatrix},\begin{bmatrix}-2&-2\\-2&1\end{bmatrix}$.

    (4). $A=\begin{bmatrix}1&0\\0&0\end{bmatrix},\begin{bmatrix}-1&2\\2&-1\end{bmatrix},\begin{bmatrix}1&0\\0&1\end{bmatrix}$.

    </div>

    **這題在問什麼**　所有 2×2 對稱矩陣組成一個向量空間。四組矩陣裡，哪一組**不是**它的基底。（原文寫 statements，指的是這四組矩陣。）

    **怎麼解**　對稱矩陣 $\begin{bmatrix}a&b\\b&d\end{bmatrix}$ 用座標 $(a,b,d)$ 表示，空間是 3 維。每個選項剛好 3 個矩陣，所以只要檢查**獨立**：三個座標向量排成 3×3，行列式不是 0 就是基底。

    **詳解**

    | 選項 | 座標 $(a,b,d)$ | 行列式 |
    |---|---|---|
    | (1) | ${(1,0,0)}$、${(0,1,0)}$、${(0,0,1)}$ | 1 |
    | (2) | ${(3,3,3)}$、${(0,1,0)}$、${(1,1,0)}$ | $-3$ |
    | (3) | ${(1,1,1)}$、${(1,1,0)}$、${(-2,-2,1)}$ | **0** |
    | (4) | ${(1,0,0)}$、${(-1,2,-1)}$、${(1,0,1)}$ | 2 |

    (3) 的三個座標向量排成欄，第 1、2 列都是 $(1,1,-2)$，兩列相同，行列式是 0，相依。確實 $-\begin{bmatrix}1&1\\1&1\end{bmatrix}+3\begin{bmatrix}1&1\\1&0\end{bmatrix}+\begin{bmatrix}-2&-2\\-2&1\end{bmatrix}=0$。答案 **(3)**。

#### 換你試試

**T-1.** $(1,1,0)$、$(0,1,1)$、$(1,0,1)$ 獨立嗎？$(1,2,3)$ 用它們怎麼組？

??? quiz "看答案"
    $\det\begin{bmatrix}1&0&1\\1&1&0\\0&1&1\end{bmatrix}=1(1-0)-0+1(1-0)=2\ne0$，獨立。

    解 $c_1+c_3=1$、$c_1+c_2=2$、$c_2+c_3=3$：三式相加 $2(c_1+c_2+c_3)=6$，和是 3，所以 $c_3=1$、$c_1=0$、$c_2=2$。驗算：$0+2(0,1,1)+(1,0,1)=(1,2,3)$ ✓。

### 3.3 基底與維度的計算 {#u3-3}

- **維度 ＝ 自由參數的個數**。把集合裡的向量寫成「參數 × 固定向量」相加，那些固定向量就是一組基底（它們一定獨立：每個參數自己的位置只有自己有）。
- **從一堆向量挑出基底**：排成欄、化簡，**原本的** pivot 欄就是基底。
- **把基底補成整個空間的基底**：加入不在 span 裡的向量（例如標準基底向量），用行列式或化簡確認獨立。

**為什麼挑「原本的」pivot 欄**：列運算不會改變「欄和欄之間的關係」。化簡後如果第 2 欄 ＝ $-$第 1 欄，原本的矩陣也是第 2 欄 ＝ $-$第 1 欄（因為 $A\mathbf x=\mathbf 0$ 和 $R\mathbf x=\mathbf 0$ 的解一樣）。所以 $R$ 告訴你哪幾欄是多餘的，但基底要拿 $A$ 自己的欄。

#### 例 1：用參數算維度

$W=\{(a,b,c):a+b+c=0\}$。條件只有一條，用它把 $c$ 換掉：$c=-a-b$，

$$(a,b,c)=(a,\ b,\ -a-b)$$

$$=a(1,0,-1)+b(0,1,-1)$$

$a$、$b$ 可以隨便選，是兩個旋鈕，所以 $\dim W=2$（$\mathbb R^3$ 裡通過原點的平面），基底是 $\{(1,0,-1),(0,1,-1)\}$。

為什麼這兩個一定獨立：第 1 個位置只有 $(1,0,-1)$ 有東西，第 2 個位置只有 $(0,1,-1)$ 有東西。要湊出 $\mathbf 0$，第 1 個位置逼 $a=0$，第 2 個位置逼 $b=0$。

**算維度的捷徑**：變數個數 $-$ 獨立條件的個數。這裡是 ${3-1=2}$。

#### 例 2：從一堆向量挑出基底

$\mathbf v_1=(1,2,1)$、$\mathbf v_2=(2,4,2)$、$\mathbf v_3=(0,1,0)$、$\mathbf v_4=(1,3,1)$。求 $V=\operatorname{span}\{\mathbf v_1,\mathbf v_2,\mathbf v_3,\mathbf v_4\}$ 的一組基底。

排成欄化簡：

$$\begin{bmatrix}1&2&0&1\\2&4&1&3\\1&2&0&1\end{bmatrix}\xrightarrow[R_3-R_1]{R_2-2R_1}\begin{bmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{bmatrix}=R$$

pivot 在第 1、3 欄，所以**基底是 $\{\mathbf v_1,\mathbf v_3\}$**，$\dim V=2$。$R$ 也告訴你多餘的向量怎麼組：

- $R$ 的第 2 欄 $=2\times$ 第 1 欄，所以 ${\mathbf v_2=2\mathbf v_1}$；
- $R$ 的第 4 欄 $=$ 第 1 欄 $+$ 第 3 欄，所以 ${\mathbf v_4=\mathbf v_1+\mathbf v_3}$。

**為什麼不能拿 $R$ 的欄**：$V$ 裡的向量都長成 ${a(1,2,1)+b(0,1,0)}$ ${=(a,\ 2a+b,\ a)}$，第 1 和第 3 個位置一定相等。$R$ 的第 1 欄 $(1,0,0)$ 不滿足，根本不在 $V$ 裡，當然不能當 $V$ 的基底。

#### 例 3：補成整個空間的基底

把例 2 的 $\{\mathbf v_1,\mathbf v_3\}$ 補成 $\mathbb R^3$ 的基底。$V$ 是一個平面（第 1、3 個位置相等的向量），找一個不在平面上的向量，例如 $\mathbf e_1=(1,0,0)$。三個排成欄算行列式（沿第 3 列展開）：

$$\det\begin{bmatrix}1&0&1\\2&1&0\\1&0&0\end{bmatrix}=1\cdot\det\begin{bmatrix}0&1\\1&0\end{bmatrix}=-1\ne0$$

獨立，而且剛好 3 個，所以 $\{\mathbf v_1,\mathbf v_3,\mathbf e_1\}$ 是 $\mathbb R^3$ 的基底（[3.0](#u3-0) 的結論：$n$ 維空間裡 $n$ 個獨立的向量就是基底）。幾何上就是 [3.0](#u3-0) 的立體圖：一個平面，加上一支不在平面上的箭頭，就能到達整個空間。

#### 考古題

!!! example "中正 109 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. Find the dimensions of the following subspaces of $\mathbb R^4$.

    (a) (5%) All vectors of the form $(a, b, c, 0)$.

    (b) (5%) All vectors of the form $(a, b, c, d)$, where $d = a + b$ and $c = a - b$.

    (c) (5%) All vectors of the form $(a, b, c, d)$, where $a = b = c = d$.

    </div>

    **這題在問什麼**　三個 $\mathbb R^4$ 的子空間，各問維度是多少。

    **怎麼解**　用條件把變數消到最少，剩下的變數是自由參數；寫成「參數 × 固定向量」相加，參數有幾個，維度就是多少。

    **詳解**

    (a) $(a,b,c,0)=a(1,0,0,0)+b(0,1,0,0)+c(0,0,1,0)$，三個參數，**維度 3**。

    (b) 用條件把 $c$、$d$ 換掉：$(a,b,a-b,a+b)=a(1,0,1,1)+b(0,1,-1,1)$，兩個參數，**維度 2**。

    (c) 只剩一個自由的數：$(a,a,a,a)=a(1,1,1,1)$，**維度 1**。

    **常見錯誤**：(b) 看到 4 個字母 $a,b,c,d$ 就答 4。要先扣掉條件：4 個變數、2 條獨立的條件，$4-2=2$。

!!! example "中正 110 Q2（8 分）"
    <div class="en-q" markdown="1">

    2\. (8 points) The following vectors

    $$\vec v_1=\begin{bmatrix}1\\0\\2\end{bmatrix},\ \vec v_2=\begin{bmatrix}-1\\0\\-2\end{bmatrix},\ \vec v_3=\begin{bmatrix}1\\2\\6\end{bmatrix},\ \vec v_4=\begin{bmatrix}0\\1\\2\end{bmatrix}$$

    span a subspace $V$ of $\mathbb R^3$, but not a basis for $V$. Answer the following questions:

    (a) (4 points) Choose a subset of $\{\vec v_1, \vec v_2, \vec v_3, \vec v_4\}$ which forms a basis for $V$.

    (b) (4 points) Extend this basis to a basis for $\mathbb R^3$.

    </div>

    **這題在問什麼**　四個向量生成子空間 $V$，但裡面有多餘的，所以不是基底。(a) 從這四個裡面**挑**出一組 $V$ 的基底（subset：只能用原本的向量）。(b) 再補向量，變成 $\mathbb R^3$ 的基底（Extend：原本的要留著）。

    **怎麼解**　(a) 排成欄化簡，原本的 pivot 欄就是基底。(b) 加一個不在 $V$ 裡的向量，用行列式確認三個向量獨立。

    **(a) 詳解**

    $$\begin{bmatrix}1&-1&1&0\\0&0&2&1\\2&-2&6&2\end{bmatrix}\xrightarrow{R_3-2R_1}\begin{bmatrix}1&-1&1&0\\0&0&2&1\\0&0&4&2\end{bmatrix}\xrightarrow{R_3-2R_2}\begin{bmatrix}1&-1&1&0\\0&0&2&1\\0&0&0&0\end{bmatrix}$$

    pivot 在第 1、3 欄，基底是 $\{\vec v_1,\vec v_3\}$（**用原本的向量**），$\dim V=2$。多餘的兩個：$\vec v_2=-\vec v_1$、$\vec v_4=-\frac12\vec v_1+\frac12\vec v_3$。

    **(b) 詳解**　$V$ 是平面，再補一個不在平面上的向量就好。試 $\mathbf e_3=(0,0,1)$：

    $$\det\begin{bmatrix}1&1&0\\0&2&0\\2&6&1\end{bmatrix}=1\cdot(2-0)-1\cdot(0-0)+0=2\ne0$$

    三個獨立，所以 $\{\vec v_1,\vec v_3,\mathbf e_3\}$ 是 $\mathbb R^3$ 的基底。答案不唯一，只要行列式不是 0 都對。

!!! example "中正 114 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Let $V$ be the subspace of $P_4$ spanned by $S = \{\mathbf v_1, \mathbf v_2, \mathbf v_3, \mathbf v_4\}$, where $\mathbf v_1 = t^4 + t^2 + 2t + 1$, $\mathbf v_2 = t^4 + t^2 + 2t + 2$, $\mathbf v_3 = 2t^4 + t^3 + t + 2$, and $\mathbf v_4 = t^4 + t^3 - t^2 - t$. Find a basis for $V$.

    </div>

    **這題在問什麼**　$P_4$ 是次數 $\le4$ 的多項式（5 維，係數是 $t^4,t^3,t^2,t,1$ 前面的五個數）。四個多項式生成 $V$，要找 $V$ 的一組基底。

    **怎麼解**　多項式換成係數向量，排成欄，化簡；pivot 欄對應的**原本的多項式**就是基底。

    **詳解**　照 $t^4,t^3,t^2,t,1$ 的順序寫係數，一欄一個多項式（注意 $\mathbf v_3$ 沒有 $t^2$，$\mathbf v_4$ 沒有常數項，那一格是 0）：

    $$\begin{bmatrix}1&1&2&1\\0&0&1&1\\1&1&0&-1\\2&2&1&-1\\1&2&2&0\end{bmatrix}\xrightarrow[R_5-R_1]{R_3-R_1,\ R_4-2R_1}\begin{bmatrix}1&1&2&1\\0&0&1&1\\0&0&-2&-2\\0&0&-3&-3\\0&1&0&-1\end{bmatrix}$$

    第 5 列 $(0,1,0,-1)$ 換到第 2 列當 pivot；$(0,0,-2,-2)$、$(0,0,-3,-3)$ 都是 $(0,0,1,1)$ 的倍數，消成 0：

    $$\to\begin{bmatrix}1&1&2&1\\0&1&0&-1\\0&0&1&1\\0&0&0&0\\0&0&0&0\end{bmatrix}\xrightarrow{R_1-R_2-2R_3}\begin{bmatrix}1&0&0&0\\0&1&0&-1\\0&0&1&1\\0&0&0&0\\0&0&0&0\end{bmatrix}$$

    pivot 在第 1、2、3 欄：**基底 $\{\mathbf v_1,\mathbf v_2,\mathbf v_3\}$**，$\dim V=3$。

#### 換你試試

**T-1.** $W=\{(a,b,c,d):a+b=0,\ c=2d\}$ 的維度和一組基底？

??? quiz "看答案"
    $b=-a$、$c=2d$，自由參數 $a$、$d$：$(a,-a,2d,d)=a(1,-1,0,0)+d(0,0,2,1)$。**維度 2**，基底 $\{(1,-1,0,0),(0,0,2,1)\}$。

### 3.4 四大子空間與 rank–nullity {#u3-4}

$A$ 是 $m\times n$ 矩陣。先用一句話記住每個子空間是什麼（3Blue1Brown 第 7 集）：

- **column space** $C(A)$：$A$ 的各欄的 span，也就是「$A\mathbf x$ 能到達的所有地方」，也就是讓 $A\mathbf x=\mathbf b$ **有解**的所有 $\mathbf b$。
- **null space** $N(A)$：被 $A$ 送到 $\mathbf 0$ 的所有向量，也就是 $A\mathbf x=\mathbf 0$ 的所有解。
- **row space**：$A$ 的各列的 span。
- **left null space** $N(A^T)$：$A^T\mathbf y=\mathbf 0$ 的所有解。考題比較少直接問，但「四大子空間」指的就是這四個。

#### 先用一個小例子看懂

$A=\begin{bmatrix}1&1\\2&2\end{bmatrix}$。兩欄都是 $(1,2)$，所以

$$A\mathbf x=x_1\begin{bmatrix}1\\2\end{bmatrix}+x_2\begin{bmatrix}1\\2\end{bmatrix}=(x_1+x_2)\begin{bmatrix}1\\2\end{bmatrix}$$

不管輸入什麼 $\mathbf x$，輸出都是 $(1,2)$ 的倍數。一個一個看：

- **column space**：所有輸出，也就是 $(1,2)$ 的倍數，是輸出平面上的一條直線，1 維。所以 ${A\mathbf x=(3,6)}$ 有解（在線上），${A\mathbf x=(1,0)}$ 無解（不在線上）。
- **null space**：$A\mathbf x=\mathbf 0$ ⟺ ${x_1+x_2=0}$，解是 $t(-1,1)$，輸入平面上的一條直線，1 維。這條線上的點全部被送到原點。
- **row space**：兩列 $(1,1)$、$(2,2)$ 的 span，是 $(1,1)$ 方向的直線，1 維。
- **left null space**：$A^T\mathbf y=\mathbf 0$ ⟺ ${y_1+2y_2=0}$，解是 $t(-2,1)$，1 維。

<figure class="fig">
<svg viewBox="0 0 360 204" role="img" aria-label="A=[[1,1],[2,2]] 的四個子空間。左邊是輸入平面：row space 是 (1,1) 方向的直線，null space 是 (−1,1) 方向的直線，兩條互相垂直。右邊是輸出平面：column space 是 (1,2) 方向的直線，left null space 是 (−2,1) 方向的直線，也互相垂直。">
<path class="ax" d="M10.8,88 L169.2,88 M90,158.4 L90,17.6"/>
<path class="lb" d="M19.6,158.4 L160.4,17.6"/>
<path class="la" d="M160.4,158.4 L19.6,17.6"/>
<path class="ln" style="stroke-width:1.2" d="M96.4,81.6 L90,75.3 L83.6,81.6"/>
<text x="62.5" y="141.9" text-anchor="start" dominant-baseline="central" class="tb sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">row space</text>
<text x="42" y="56" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">N(A)</text>
<path class="ax" d="M190.8,88 L349.2,88 M270,158.4 L270,17.6"/>
<path class="lc" d="M234.8,158.4 L305.2,17.6"/>
<path class="lt" d="M349.2,127.6 L190.8,48.4"/>
<path class="ln" style="stroke-width:1.2" d="M274,80 L266,75.9 L262,84"/>
<text x="311" y="24" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">C(A)</text>
<text x="348.1" y="138.6" text-anchor="end" dominant-baseline="central" class="tt" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">N(Aᵀ)</text>
<text x="90" y="176" text-anchor="middle" dominant-baseline="central">輸入 R²（x）</text>
<text x="270" y="176" text-anchor="middle" dominant-baseline="central">輸出 R²（Ax）</text>
<line class="arw" x1="158" y1="176" x2="193" y2="176"/>
<polygon class="ah" points="202,176 193,180.9 193,171.1"/>
<text x="180" y="194" text-anchor="middle" dominant-baseline="central" class="sm">乘 A</text>
</svg>
<figcaption>左（輸入）：row space（藍）和 null space（紅）互相垂直；紅線上的點都被送到 0。右（輸出）：所有 Ax 都落在 column space（綠）上；left null space（橘）和它垂直。</figcaption>
</figure>

圖上看得出兩件事：

1. **row space 和 null space 互相垂直**：${(1,1)\cdot(-1,1)=0}$。這不是巧合：$A\mathbf x=\mathbf 0$ 的意思是「$A$ 的每一列和 $\mathbf x$ 的內積都是 0」，也就是 $\mathbf x$ 和每一列都垂直（內積在 [6.0](#u6-0)）。同理，column space 和 left null space 也互相垂直。
2. **維度剛好分完**：輸入有 2 個方向，1 個方向（row space）被送出去，變成 column space；另 1 個方向（null space）被壓成 $\mathbf 0$。這就是下面的 rank–nullity：${1+1=2}$。

一般的 $m\times n$ 矩陣，rank 是 $r$ 的話（MIT Strang 教授的「四大子空間」圖）：

| 子空間 | 住在哪裡 | 維度 |
|---|---|---|
| row space | $\mathbb R^n$（輸入） | $r$ |
| null space $N(A)$ | $\mathbb R^n$（輸入） | ${n-r}$ |
| column space $C(A)$ | $\mathbb R^m$（輸出） | $r$ |
| left null space $N(A^T)$ | $\mathbb R^m$（輸出） | ${m-r}$ |

**rank 到底是什麼**：pivot 的個數 ＝ 真正有用（獨立）的欄有幾個 ＝ column space 的維度 ＝ row space 的維度。上面的例子兩欄一樣，只有一欄有用，rank 是 1。

#### 一般的矩陣：化簡以後讀答案

化簡成 RREF $R$ 以後，基底這樣讀：

| 子空間 | 基底怎麼找 | 維度 |
|---|---|---|
| null space $N(A)$ | 自由變數輪流令 1（其他令 0），解出的向量（[單元 1](#u1-0) 的通解寫法） | 自由變數個數（nullity） |
| row space | **$R$ 的非零列** | rank |
| column space $C(A)$ | **原本 $A$ 的** pivot 欄 | rank |

$$\operatorname{rank}A+\operatorname{nullity}A=n\quad(\text{欄數，也就是未知數個數})$$

意思是：每個未知數不是有 pivot（算進 rank），就是自由變數（算進 nullity）。

!!! trap "column space 要用原本的欄"
    列運算會**改變** column space（例如 $\begin{bmatrix}1\\1\end{bmatrix}$ 化簡成 $\begin{bmatrix}1\\0\end{bmatrix}$，兩個 span 不一樣），但**不會**改變 row space 和 null space：

    - row space 不變：新的列都是舊的列的組合，而且列運算可以反過來做。
    - null space 不變：列運算不會改變 $A\mathbf x=\mathbf 0$ 的解（[1.0](#u1-0)）。

    所以 column space 的基底要回去拿 $A$ 的欄，row space 可以直接用 $R$ 的列。中山 109 #11–#15 就是考這件事。

#### 考古題

!!! example "中正 110 Q1（12 分）"
    <div class="en-q" markdown="1">

    1\. (12 points) For the matrix $A$ and its reduced row echelon form are given below:

    $$A=\begin{bmatrix}5&15&5&0&4\\4&12&4&5&-3\\-2&-6&-2&0&-2\\-2&-6&-2&1&-5\end{bmatrix},\qquad R=\begin{bmatrix}1&3&1&0&0\\0&0&0&1&0\\0&0&0&0&1\\0&0&0&0&0\end{bmatrix}$$

    Answer the following questions:

    (a) (3 points) Find a basis for the null space of $A$.

    (b) (3 points) Find a basis for the row space of $A$.

    (c) (3 points) Find a basis for the column space of $A$.

    (d) (3 points) Find the rank and the nullity of $A$.

    </div>

    **這題在問什麼**　題目已經給了 RREF $R$（不用自己化簡），問三個子空間的基底，以及 rank、nullity。

    **怎麼解**　先找 pivot 在哪幾欄（第 1、4、5 欄），其他欄（第 2、3 欄）是自由變數。然後照上面的表讀答案。

    **詳解**

    (a) **null space**：$R$ 寫回方程式：$x_1+3x_2+x_3=0$、$x_4=0$、$x_5=0$，所以 $x_1=-3x_2-x_3$。令 $(x_2,x_3)=(1,0)$ 和 $(0,1)$：

    $$\begin{bmatrix}-3\\1\\0\\0\\0\end{bmatrix},\ \begin{bmatrix}-1\\0\\1\\0\\0\end{bmatrix}$$

    (b) **row space**：$R$ 的非零列 $(1,3,1,0,0)$、$(0,0,0,1,0)$、$(0,0,0,0,1)$。

    (c) **column space**：**$A$ 的**第 1、4、5 欄 $(5,4,-2,-2)$、$(0,5,0,1)$、$(4,-3,-2,-5)$。

    (d) rank $=3$（3 個 pivot），nullity $=2$（2 個自由變數）。

!!! example "中正 114 Q3（15%）"
    <div class="en-q" markdown="1">

    3\. (15%) Find bases for the row space and the column space of the matrix:

    $$A=\begin{bmatrix}1&-2&5&0&3\\-2&5&-7&0&-6\\-1&3&-2&1&-3\\-3&8&-9&1&-9\end{bmatrix}.$$

    </div>

    **這題在問什麼**　bases 是 basis 的複數：要兩組基底，row space 一組、column space 一組。這次 RREF 要自己化。

    **怎麼解**　化成 RREF，記下 pivot 在哪幾欄。row space 用 $R$ 的非零列；column space 用 $A$ 的 pivot 欄。

    **詳解**　用第 1 列消掉第 1 欄下面的數：

    $$\xrightarrow[R_4+3R_1]{R_2+2R_1,\ R_3+R_1}\begin{bmatrix}1&-2&5&0&3\\0&1&3&0&0\\0&1&3&1&0\\0&2&6&1&0\end{bmatrix}\xrightarrow[R_4-2R_2]{R_3-R_2}\begin{bmatrix}1&-2&5&0&3\\0&1&3&0&0\\0&0&0&1&0\\0&0&0&1&0\end{bmatrix}$$

    $R_4-R_3$ 得到整列 0；再 $R_1+2R_2$ 清掉第 1 列的 $-2$：

    $$R=\begin{bmatrix}1&0&11&0&3\\0&1&3&0&0\\0&0&0&1&0\\0&0&0&0&0\end{bmatrix}$$

    pivot 在第 1、2、4 欄。

    - **row space** 基底：$(1,0,11,0,3)$、$(0,1,3,0,0)$、$(0,0,0,1,0)$。
    - **column space** 基底：**$A$ 的**第 1、2、4 欄 $(1,-2,-1,-3)$、$(-2,5,3,8)$、$(0,0,1,1)$。

    兩個都是 3 個向量，因為 row space 和 column space 的維度都等於 rank。

中山 100 Q3.3 和 102 Q3(c) 求的是同一個 3×4 矩陣的 rank（答案 2），完整的題目和解法在 [1.1](#u1-1)。

!!! example "中山乙組 109 #11–#15（各 2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    III\. (10%) If matrix $A$ and matrix $B$ are row equivalent. Please determine the correctness of the following descriptions.

    11\. (2%) The row space of $A$ is equal to the row space of $B$.

    12\. (2%) The column space of $A$ is equal to the column space of $B$.

    13\. (2%) The null space of $A$ is equal to the null space of $B$.

    14\. (2%) The rank($A$) is equal to the rank($B$).

    15\. (2%) The determinant of $A$ is equal to the determinant of $B$.

    </div>

    **這題在問什麼**　$A$、$B$ 列等價：$A$ 做一連串列運算可以變成 $B$。五個敘述各問：這樣東西在列運算之下會不會變？

    **怎麼解**　對照上面的 trap 框：row space、null space、rank 不變；column space 會變。行列式則看三種列運算各自怎麼影響（[2.3](#u2-3)）。「會變」的要能舉出例子。

    **詳解**

    | 敘述 | 答案 | 理由 |
    |---|---|---|
    | 11. row space 相同 | **對（A）** | 新的列都是舊的列的組合，而且可以反過來 |
    | 12. column space 相同 | **錯（B）** | ${\begin{bmatrix}1\\1\end{bmatrix}\xrightarrow{R_2-R_1}\begin{bmatrix}1\\0\end{bmatrix}}$，欄的 span 變了 |
    | 13. null space 相同 | **對（A）** | 列運算不改變 ${A\mathbf x=\mathbf 0}$ 的解 |
    | 14. rank 相同 | **對（A）** | pivot 個數一樣 |
    | 15. 行列式相同 | **錯（B）** | 交換列會變號、某列乘 $k$ 會變 $k$ 倍；例如 $I$ 和 ${2R_1}$ 之後的矩陣 |

學完這節，可以做 [8.2](#u8-2) 的 C-3（中正 113 Q3，求 $\mathbf u\mathbf v^T$ 的 rank）。

#### 換你試試

<div class="exq" markdown="1">

**T-1.**（中正 112 Q1(a)，2 分）單選題：選出**正確**的敘述。homogeneous linear system 是齊次方程組（右邊全是 0）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(a) Consider the homogeneous linear system $Ax = 0$ , where $A=\begin{bmatrix}1&4&0&1\\1&4&-3&-3\\0&0&3&4\end{bmatrix}$, which one of the following statements is correct?

(1). $Ax = 0$ has no solution.

(2). Dimension of null space of $A$ is 2.

(3). Dimension of null space of $A$ is 3.

(4). For any vector $b\in\mathbb R^3$, $Ax = b$ has at least one solution.

</div>

</div>

??? quiz "看答案"
    **怎麼解**：化簡算 rank，用 rank–nullity 算 null space 的維度；(4) 問的是 column space 是不是整個 $\mathbb R^3$。

    **詳解**　$R_2-R_1=(0,0,-3,-4)$，$R_3+R_2=\mathbf 0$。2 個 pivot：rank $=2$，nullity $=4-2=2$。答案 **(2)**。

    - (1) 錯：齊次方程組一定有零解。
    - (3) 錯：nullity 是 2。
    - (4) 錯：column space 只有 2 維（rank），是 $\mathbb R^3$ 裡的一個平面，不是每個 $\mathbf b$ 都有解。例如化簡 $[A\mid\mathbf b]$ 會得到最後一列 $[0\ 0\ 0\ 0\mid b_3+b_2-b_1]$，取 $\mathbf b=(1,0,0)$ 就無解。

<div class="exq" markdown="1">

**T-2.**（中正 112 Q1(f)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(f) Let $A$ be a 4 × 7 matrix. Which one of the following statements is incorrect?

(1). The maximum possible value of rank($A$) is 4.

(2). If rank($A$) = 3, then dimension of column space of $A$ is 4.

(3). If rank($A$) = 4, then $Ax = 0$ has infinite number of solutions.

(4). Rank($A$) + Nullity($A$) = 7

</div>

</div>

??? quiz "看答案"
    **怎麼解**：4×7 是 4 列、7 欄。rank 不會超過列數也不會超過欄數；rank–nullity 的 $n$ 是**欄數** 7。

    **詳解**　答案 **(2)**：column space 的維度**就是** rank，rank 3 就是 3 維，不是 4 維。

    - (1) 對：每一列最多一個 pivot，4 列最多 4 個。
    - (3) 對：rank 4 時 nullity $=7-4=3>0$，有自由變數，$A\mathbf x=\mathbf 0$ 有無限多解。
    - (4) 對：rank–nullity，$n=7$ 是欄數。

### 3.5 座標與換底 {#u3-5}

#### 座標：用基底當格子

$B=\{\mathbf b_1,\dots,\mathbf b_n\}$ 是基底，$\mathbf v=c_1\mathbf b_1+\cdots+c_n\mathbf b_n$，則 $\mathbf v$ 相對於 $B$ 的**座標**是 $[\mathbf v]_B=(c_1,\dots,c_n)$。

**座標就是一份配方**（3Blue1Brown 第 13 集）：$[\mathbf v]_B=(3,-2)$ 的意思是「拿 3 份 $\mathbf b_1$、$-2$ 份 $\mathbf b_2$，加起來就是 $\mathbf v$」。同一個向量，換一組基底，配方就不一樣。

**例**：[3.0](#u3-0) 圖裡的那組基底 $B=\{\mathbf b_1,\mathbf b_2\}$，$\mathbf b_1=(2,1)$、$\mathbf b_2=(-1,1)$。向量 $\mathbf v=(1,5)$ 的 $B$ 座標是多少？

解 ${c_1(2,1)+c_2(-1,1)=(1,5)}$，每個位置分開寫：

$$\begin{cases}2c_1-c_2=1\\c_1+c_2=5\end{cases}$$

兩式相加 $3c_1=6$，$c_1=2$，$c_2=3$。所以 $[\mathbf v]_B=(2,3)$：同一個點，用標準格子是「右 1、上 5」，用 $B$ 的格子是「$\mathbf b_1$ 走 2 步、$\mathbf b_2$ 走 3 步」。

<figure class="fig">
<svg viewBox="0 0 360 216" style="max-width:440px" role="img" aria-label="同一個點 v=(1,5)。左：標準格子，往右 1 步、往上 5 步。右：b1=(2,1)、b2=(−1,1) 的斜格子，沿 b1 走 2 步到 (4,2)，再沿 b2 走 3 步到 (1,5)，所以 B 座標是 (2,3)。">
<path class="ax" style="stroke-opacity:.38" d="M22,173.2 L22,25.6 M46,173.2 L46,25.6 M70,173.2 L70,25.6 M94,173.2 L94,25.6 M118,173.2 L118,25.6 M142,173.2 L142,25.6 M7.6,160 L158.8,160 M7.6,136 L158.8,136 M7.6,112 L158.8,112 M7.6,88 L158.8,88 M7.6,64 L158.8,64 M7.6,40 L158.8,40"/>
<path class="ax" d="M7.6,160 L158.8,160 M46,173.2 L46,25.6"/>
<path class="da" d="M46,160 L70,160"/>
<path class="db" d="M70,160 L70,40"/>
<circle class="dot" cx="70" cy="160" r="2.4"/>
<circle class="dot" cx="70" cy="136" r="2.4"/>
<circle class="dot" cx="70" cy="112" r="2.4"/>
<circle class="dot" cx="70" cy="88" r="2.4"/>
<circle class="dot" cx="70" cy="64" r="2.4"/>
<circle class="dot" cx="70" cy="40" r="2.4"/>
<path class="arw-c" d="M46,160 L68.2,48.8"/>
<polygon class="ah-c" points="70,40 73.1,49.8 63.4,47.9"/>
<path class="arw-a" d="M46,160 L61,160"/>
<polygon class="ah-a" points="70,160 61,164.9 61,155.1"/>
<path class="arw-b" d="M46,160 L46,145"/>
<polygon class="ah-b" points="46,136 51,145 41,145"/>
<text x="74" y="172" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₁</text>
<text x="40" y="128" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₂</text>
<text x="80" y="42" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<path class="ax" style="stroke-opacity:.5" d="M239.2,173.2 L187.6,121.6 M311.2,173.2 L187.6,49.6 M338.8,128.8 L235.6,25.6 M338.8,56.8 L307.6,25.6 M271.6,173.2 L338.8,139.6 M199.6,173.2 L338.8,103.6 M187.6,143.2 L338.8,67.6 M187.6,107.2 L338.8,31.6 M187.6,71.2 L278.8,25.6 M187.6,35.2 L206.8,25.6"/>
<path class="ax" d="M187.6,160 L338.8,160 M226,173.2 L226,25.6"/>
<path class="da" d="M226,160 L322,112"/>
<path class="db" d="M322,112 L250,40"/>
<circle class="dot" cx="274" cy="136" r="2.4"/>
<circle class="dot" cx="322" cy="112" r="2.4"/>
<circle class="dot" cx="298" cy="88" r="2.4"/>
<circle class="dot" cx="274" cy="64" r="2.4"/>
<circle class="dot" cx="250" cy="40" r="2.4"/>
<path class="arw-c" d="M226,160 L248.2,48.8"/>
<polygon class="ah-c" points="250,40 253.1,49.8 243.4,47.9"/>
<path class="arw-a" d="M226,160 L266,140"/>
<polygon class="ah-a" points="274,136 268.2,144.5 263.7,135.6"/>
<path class="arw-b" d="M226,160 L208.4,142.4"/>
<polygon class="ah-b" points="202,136 211.9,138.9 204.9,145.9"/>
<text x="278" y="148" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₁</text>
<text x="196" y="128" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₂</text>
<text x="260" y="42" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v</text>
<text x="91" y="200" text-anchor="middle" dominant-baseline="central">標準座標 (1, 5)</text>
<text x="271" y="200" text-anchor="middle" dominant-baseline="central">B 座標 (2, 3)</text>
</svg>
<figcaption>同一個點 v。左：標準格子，e₁ 方向 1 步、e₂ 方向 5 步，座標 (1, 5)。右：B 的斜格子，b₁ 方向 2 步（紅虛線）、b₂ 方向 3 步（藍虛線），座標 (2, 3)。</figcaption>
</figure>

$[\mathbf v]_B$ 習慣寫成直的：$[\mathbf v]_B=\begin{bmatrix}2\\3\end{bmatrix}$。標準基底 $S=\{\mathbf e_1,\dots,\mathbf e_n\}$ 的座標就是向量本身的數字，${[\mathbf v]_S=(1,5)}$。

#### 轉移矩陣：在兩種座標之間翻譯

- **求座標**：解 $c_1\mathbf b_1+\cdots+c_n\mathbf b_n=\mathbf v$，也就是化簡 $[\mathbf b_1\ \cdots\ \mathbf b_n\mid\mathbf v]$。
- **轉移矩陣**：從 $B$ 到標準基底 $S$ 的轉移矩陣是 $P_{B\to S}=[\mathbf b_1\ \cdots\ \mathbf b_n]$（基底向量直接排成欄），滿足 $[\mathbf v]_S=P_{B\to S}[\mathbf v]_B$。為什麼：$P_{B\to S}[\mathbf v]_B=c_1\mathbf b_1+\cdots+c_n\mathbf b_n$，照著配方加起來，得到的就是 $\mathbf v$ 的標準座標。
- **反方向**：$P_{S\to B}=P_{B\to S}^{-1}$。

用上面的例子走一遍。基底向量直接排成欄：

$$P_{B\to S}=\big[\,\mathbf b_1\ \ \mathbf b_2\,\big]=\begin{bmatrix}2&-1\\1&1\end{bmatrix}$$

輸入 $B$ 座標 $(2,3)$。矩陣乘向量就是「第 1 欄乘 2、第 2 欄乘 3，加起來」（[2.0](#u2-0)），剛好照著配方組出 $\mathbf v$ 的標準座標：

$$\begin{bmatrix}2&-1\\1&1\end{bmatrix}\begin{bmatrix}2\\3\end{bmatrix}=2\begin{bmatrix}2\\1\end{bmatrix}+3\begin{bmatrix}-1\\1\end{bmatrix}=\begin{bmatrix}1\\5\end{bmatrix}$$

反方向用反矩陣（2×2 的口訣在 [2.0](#u2-0)，行列式是 ${2\cdot1-(-1)\cdot1=3}$）：

$$P_{S\to B}=\begin{bmatrix}2&-1\\1&1\end{bmatrix}^{-1}=\frac13\begin{bmatrix}1&1\\-1&2\end{bmatrix}$$

$$P_{S\to B}\begin{bmatrix}1\\5\end{bmatrix}=\frac13\begin{bmatrix}1+5\\-1+10\end{bmatrix}=\begin{bmatrix}2\\3\end{bmatrix}$$

又翻回 $B$ 座標 $(2,3)$。

!!! trap "方向不要搞反"
    「from $B$ to $S$」是**輸入 $B$ 座標、輸出 $S$ 座標**的矩陣，它的欄是「$B$ 的向量用 $S$ 座標寫」。記法：轉移矩陣乘在**舊**座標上，算出**新**座標。

#### 考古題

!!! example "中正 111 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Find the coordinate vector of $\mathbf v = (3, 4, 3)$ relative to the basis $S = \{(3,2,1), (-2,1,0), (5,0,0)\}$.

    </div>

    **這題在問什麼**　$\mathbf v$ 要用幾份 $(3,2,1)$、幾份 $(-2,1,0)$、幾份 $(5,0,0)$ 組出來？那三個數就是座標向量。**注意**：這題的 $S$ 只是這組基底的名字，**不是**標準基底。

    **怎麼解**　解 $c_1(3,2,1)+c_2(-2,1,0)+c_3(5,0,0)=(3,4,3)$。這組向量有很多 0，從只有一個未知數的分量開始解，不用化簡整個矩陣。

    **詳解**　逐個分量比較：

    - 第三個分量只有 $c_1$：$c_1=3$。
    - 第二個分量：$2c_1+c_2=4$，$c_2=-2$。
    - 第一個分量：$3c_1-2c_2+5c_3=3$，$9+4+5c_3=3$，$c_3=-2$。

    $[\mathbf v]_S=(3,-2,-2)$。

!!! example "中正 108 Q1（15%）"
    <div class="en-q" markdown="1">

    1\. Let $S$ be the standard basis for $\mathbb R^3$, and let $B = \{\mathbf u_1, \mathbf u_2, \mathbf u_3\}$ be another basis for $\mathbb R^3$ in which $\mathbf u_1 = (1, 2, 1)^T$, $\mathbf u_2 = (2, 5, 0)^T$, and $\mathbf u_3 = (3, 3, 8)^T$.

    a) (5%) Find the transition matrix from $B$ to $S$.

    b) (5%) Find the transition matrix from $S$ to $B$.

    c) (5%) Let $(5, -3, 1)^T$ be the coordinate vector of $\mathbf w$ relative to $S$. Find the coordinate vector of $\mathbf w$ relative to $B$.

    </div>

    **這題在問什麼**　這題的 $S$ 才是標準基底。a) 輸入 $B$ 座標、輸出標準座標的矩陣；b) 反方向；c) 已知 $\mathbf w$ 的標準座標是 $(5,-3,1)$，求它的 $B$ 座標（用幾份 $\mathbf u_1,\mathbf u_2,\mathbf u_3$ 組出 $\mathbf w$）。

    **怎麼解**　a) $\mathbf u_1,\mathbf u_2,\mathbf u_3$ 直接排成欄。b) 求 a) 的反矩陣（[2.1](#u2-1) 的 $[A\mid I]$）。c) 用 b) 的矩陣乘 $(5,-3,1)$。

    **a) 詳解**

    $$P_{B\to S}=\begin{bmatrix}1&2&3\\2&5&3\\1&0&8\end{bmatrix}$$

    **b) 詳解**

    $$\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\2&5&3&0&1&0\\1&0&8&0&0&1\end{array}\right]\xrightarrow[R_3-R_1]{R_2-2R_1}\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&-3&-2&1&0\\0&-2&5&-1&0&1\end{array}\right]$$

    $$\xrightarrow[-R_3]{R_3+2R_2}\left[\begin{array}{ccc|ccc}1&2&3&1&0&0\\0&1&-3&-2&1&0\\0&0&1&5&-2&-1\end{array}\right]\xrightarrow[R_1-3R_3]{R_2+3R_3}\left[\begin{array}{ccc|ccc}1&2&0&-14&6&3\\0&1&0&13&-5&-3\\0&0&1&5&-2&-1\end{array}\right]$$

    最後 $R_1-2R_2$ 得 $(1,0,0\mid-40,16,9)$：

    $$P_{S\to B}=\begin{bmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{bmatrix}$$

    **c) 詳解**

    $$[\mathbf w]_B=P_{S\to B}\begin{bmatrix}5\\-3\\1\end{bmatrix}=\begin{bmatrix}-200-48+9\\65+15-3\\25+6-1\end{bmatrix}=\begin{bmatrix}-239\\77\\30\end{bmatrix}$$

#### 換你試試

**T-1.** $B=\{(1,1),(1,-1)\}$，求 $P_{B\to S}$、$P_{S\to B}$，以及 $(5,1)$ 的 $B$ 座標。

??? quiz "看答案"
    $P_{B\to S}=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$，$P_{S\to B}=\frac1{-2}\begin{bmatrix}-1&-1\\-1&1\end{bmatrix}=\begin{bmatrix}\frac12&\frac12\\\frac12&-\frac12\end{bmatrix}$。

    $[(5,1)]_B=(3,2)$。驗算：${3(1,1)+2(1,-1)=(5,1)}$ ✓。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 下面哪一個是 $\mathbb R^3$ 的子空間？

1. $\{(x,y,z):x+y+z=1\}$
2. $\{(x,y,z):x\ge0\}$
3. $\{(x,y,z):x-2y=0,\ z=3x\}$
4. $\{(x,y,z):x^2=y\}$

??? quiz "看解析"
    **C**。兩條齊次線性方程式，是通過原點的直線。(A) 不含 $\mathbf 0$；(B) 乘 $-1$ 會跑出去；(D) 有平方，$(1,1,0)$ 在裡面但 $2(1,1,0)=(2,2,0)$ 不在。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** $\mathbb R^3$ 裡的 4 個向量：

1. 一定獨立
2. 一定 span $\mathbb R^3$
3. 可能是基底
4. 一定相依

??? quiz "看解析"
    **D**。$\mathbb R^3$ 最多只能有 3 個獨立向量（3×4 矩陣最多 3 個 pivot，至少有 1 個自由變數）。不一定 span $\mathbb R^3$，例如 4 個都在同一條線上。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** $A$ 化簡成 RREF $R$。下面哪一個說法**錯**？

1. $R$ 的非零列是 row space 的基底
2. $R$ 的 pivot 欄是 column space 的基底
3. $A$ 和 $R$ 的 null space 相同
4. rank 等於 pivot 的個數

??? quiz "看解析"
    **B**。column space 的基底要拿**原本 $A$ 的** pivot 欄，$R$ 的欄張出來的空間不一樣。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** $5\times8$ 矩陣 $A$ 的 null space 是 5 維，rank 是多少？

1. 3
2. 5
3. 0
4. 8

??? quiz "看解析"
    **A**。rank $+$ nullity $=$ 欄數 8，rank $=8-5=3$。注意是**欄數**不是列數。

</div>

## 單元 4：線性轉換 {#u4}

!!! key "一句話重點"
    線性轉換就是「乘上一個矩陣」。要找這個矩陣，看**基底向量被送到哪裡**，把結果排成欄。題目給的如果是別的向量被送到哪裡，就把向量拆成那些向量的組合，或直接用公式 ${A=[\,T(\mathbf v_1)\ T(\mathbf v_2)\,][\,\mathbf v_1\ \mathbf v_2\,]^{-1}}$。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| linear transformation | 線性轉換 | Let $T:\mathbb R^2\to\mathbb R^2$ be the linear transformation given by ${T(\vec x)=A\vec x}$.（中山 111） |
| standard matrix | 標準矩陣：${T(\mathbf x)=A\mathbf x}$ 的那個 $A$ | Find the standard matrix $A$ for the linear transformation …（中正 114） |
| linear operator | 線性算子：送回同一個空間的線性轉換 | let $T:\mathbb R^2\to\mathbb R^2$ be the linear operator for which …（中正 112） |
| map … onto … | 把…送到…（這裡的 onto 只是「到」，不是「映成」） | the linear transformation that maps ${(x_1, x_2)}$ onto …（中山 102） |
| describe … geometrically | 用幾何說明：旋轉幾度、對哪條線鏡射、投影到哪裡 | Describe $T$ geometrically.（中山 111） |
| reflect … about the $x$-axis | 對 $x$ 軸鏡射 | reflects points about the x-axis and then about the y-axis（中山 109） |
| rotate … counterclockwise | 逆時針旋轉（clockwise 是順時針） | rotates points about the origin by 180 degrees counterclockwise（中山 109） |
| Null($T$)、kernel | 核：被送到 $\mathbf 0$ 的所有向量 | then Null($T$) = span{…}（中山 109） |
| image（of $P$ under $T$） | 像：$P$ 被 $T$ 送過去以後的樣子 | the images of $P$ and $Q$ under $T$ are overlapped（中正 115） |
| invertible | 可逆 | an invertible matrix transformation（中正 115） |
| the matrix of $T$ with respect to the basis $B$ | $T$ 在基底 $B$ 下的矩陣 $[T]_B$ | Write down $[T]_B$, the matrix of $T$ with respect to the basis $B$.（中正 110） |
| interchange | 互換 | the linear transformation that interchanges $v_1$ and $v_3$（中正 110） |
| conjecture／prove or disprove | 猜測／證明或推翻 | Conjecture the form of a simple expression for $A^k$ …（中山 105） |

### 4.0 觀念課：轉換、矩陣、基底的去向 {#u4-0}

#### 轉換：輸入一個向量，輸出一個向量

$T:\mathbb R^n\to\mathbb R^m$ 讀作「$T$ 從 $\mathbb R^n$ 送到 $\mathbb R^m$」：輸入一個 $n$ 維向量，輸出一個 $m$ 維向量，就像函數 $f(x)$ 輸入一個數、輸出一個數。輸出的向量叫做**像**（image）。

例如 $T{(x_1,x_2)}={(x_1+x_2,\ 2x_2)}$ 是 $\mathbb R^2\to\mathbb R^2$，$T{(3,1)}={(4,2)}$：點 ${(3,1)}$ 被搬到 ${(4,2)}$。

3Blue1Brown 第 3 集建議這樣想：不要只看一個點，想像**整個平面的每個點同時被搬家**。平面上畫滿格子線，看格子被搬成什麼樣子。

#### 什麼叫「線性」

用看的（3Blue1Brown 的說法）：搬完以後

1. **原點不動**；
2. **格子線還是直線，而且互相平行、間隔相等**。格子可以被拉長、壓扁、轉動、翻面，但不能彎曲。

<figure class="fig">
<svg viewBox="0 0 360 150" style="max-width:440px" role="img" aria-label="左：原本的方格。中：線性轉換以後，格線還是直線、互相平行、間隔相等，原點不動。右：平移以後，原點被搬走了，所以平移不是線性轉換。">
<path class="ax" d="M4,66 H116 M60,118 V14"/>
<path class="grid" d="M28,98 L28,34 M28,98 L92,98 M44,98 L44,34 M28,82 L92,82 M60,98 L60,34 M28,66 L92,66 M76,98 L76,34 M28,50 L92,50 M92,98 L92,34 M28,34 L92,34"/>
<circle class="dot" cx="60" cy="66" r="3.2"/>
<path class="ax" d="M124,66 H236 M180,118 V14"/>
<path class="grid" d="M132,107.6 L164,43.6 M132,107.6 L196,88.4 M148,102.8 L180,38.8 M140,91.6 L204,72.4 M164,98 L196,34 M148,75.6 L212,56.4 M180,93.2 L212,29.2 M156,59.6 L220,40.4 M196,88.4 L228,24.4 M164,43.6 L228,24.4"/>
<circle class="dot" cx="180" cy="66" r="3.2"/>
<path class="ax" d="M244,66 H356 M300,118 V14"/>
<path class="grid" d="M284,82 L284,18 M284,82 L348,82 M300,82 L300,18 M284,66 L348,66 M316,82 L316,18 M284,50 L348,50 M332,82 L332,18 M284,34 L348,34 M348,82 L348,18 M284,18 L348,18"/>
<path class="arw-a" d="M300,66 L312.1,53.9"/>
<path class="ah-a" d="M316,50 L313.5,57.4 L308.6,52.5 Z"/>
<circle class="dot" cx="300" cy="66" r="2.4"/>
<circle class="ta" cx="316" cy="50" r="3.6"/>
<text x="60" y="144" text-anchor="middle">原本</text>
<text x="180" y="144" text-anchor="middle">線性</text>
<text x="300" y="144" text-anchor="middle" class="ta">平移：不是線性</text>
</svg>
<figcaption>左：原本的格子。中：線性轉換把正方形格子變成平行四邊形格子，線還是直的、平行、等距，原點（黑點）不動。右：整個平面往右上平移，格子沒有變形，但原點被搬到紅點的位置，所以平移不是線性轉換。</figcaption>
</figure>

**考試用的定義**：對所有向量 $\mathbf u$、$\mathbf v$ 和所有數字 $c$，

$$T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v)$$

$$T(c\mathbf u)=cT(\mathbf u)$$

白話：「先相加再送」和「先送再相加」結果一樣；「先放大再送」和「先送再放大」結果一樣。

**判斷步驟**

1. 先算 $T(\mathbf 0)$。**不是 $\mathbf 0$ 就一定不是線性**：第二條取 $c=0$，${T(\mathbf 0)=T(0\mathbf u)=0\,T(\mathbf u)=\mathbf 0}$。平移 $T{(x,y)}={(x+1,\ y)}$ 就在這裡出局：${T(0,0)=(1,0)}$。
2. 再看公式：每個輸出分量都是「輸入的常數倍相加」，例如 $2x_1-5x_2$，**沒有常數項、平方、變數相乘、$\sin$、絕對值**，就是線性的。
3. 要說「不是線性」，舉一個反例就夠了。

$T(\mathbf 0)=\mathbf 0$ 只是**必要條件**：$T{(x,y)}={(xy,\ y)}$ 把原點送到原點，但 ${T(2,2)=(4,2)}$，${2T(1,1)=(2,2)}$，兩個不一樣，所以不是線性。

#### 每個線性轉換都是一個矩陣

[2.0](#u2-0) 看過：矩陣的第 $j$ 欄，就是 $\mathbf e_j$ 被送到的位置。反過來也成立：**任何線性轉換都是「乘上一個矩陣」**。理由只有一行。任何向量都能拆成 $\mathbf x=x_1\mathbf e_1+x_2\mathbf e_2$，用線性的兩個條件：

$$T(\mathbf x)=x_1T(\mathbf e_1)+x_2T(\mathbf e_2)=\big[\,T(\mathbf e_1)\ \ T(\mathbf e_2)\,\big]\begin{bmatrix}x_1\\x_2\end{bmatrix}$$

用前面的 ${T(x_1,x_2)=(x_1+x_2,\ 2x_2)}$ 一步一步看。$\mathbf x=(3,2)$ 拆成 ${3\mathbf e_1+2\mathbf e_2}$：

$$T(3\mathbf e_1+2\mathbf e_2)=T(3\mathbf e_1)+T(2\mathbf e_2)$$

$$=3T(\mathbf e_1)+2T(\mathbf e_2)$$

第一個等號用「先加再送 ＝ 先送再加」，第二個等號用「先放大再送 ＝ 先送再放大」。代入 ${T(\mathbf e_1)=(1,0)}$、${T(\mathbf e_2)=(1,2)}$：

$$T(\mathbf x)=3(1,0)+2(1,2)=(5,4)$$

和直接代公式 ${(3+2,\ 2\cdot2)=(5,4)}$ 一樣。圖上看：$\mathbf x$ 在原本的格子是「$\mathbf e_1$ 方向走 3 步、$\mathbf e_2$ 方向走 2 步」；搬家以後，格子變成 $T(\mathbf e_1)$、$T(\mathbf e_2)$ 拉出來的斜格子，$T(\mathbf x)$ 還是「走 3 步、走 2 步」，只是改在新的格子上走。

<figure class="fig">
<svg viewBox="0 0 360 214" style="max-width:440px" role="img" aria-label="T(x1,x2)=(x1+x2, 2x2)。左：原本的方格，x=(3,2) 是 e1 走 3 步、e2 走 2 步。右：T 把方格搬成斜格子，T(e1)=(1,0)、T(e2)=(1,2)，T(x)=(5,4) 是 T(e1) 走 3 步、T(e2) 走 2 步。">
<path class="ax" style="stroke-opacity:.38" d="M22,157 L22,27 M47,157 L47,27 M72,157 L72,27 M97,157 L97,27 M122,157 L122,27 M147,157 L147,27 M5.8,142 L165.8,142 M5.8,117 L165.8,117 M5.8,92 L165.8,92 M5.8,67 L165.8,67 M5.8,42 L165.8,42"/>
<path class="ax" d="M5.8,142 L165.8,142 M22,157 L22,27"/>
<path class="da" d="M22,142 L97,142"/>
<path class="db" d="M97,142 L97,92"/>
<path class="arw-c" d="M22,142 L89.5,97"/>
<polygon class="ah-c" points="97,92 92.3,101.1 86.8,92.9"/>
<path class="arw-a" d="M22,142 L38,142"/>
<polygon class="ah-a" points="47,142 38,146.9 38,137.1"/>
<path class="arw-b" d="M22,142 L22,126"/>
<polygon class="ah-b" points="22,117 26.9,126 17.1,126"/>
<text x="47" y="155" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₁</text>
<text x="16" y="111" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₂</text>
<text x="97" y="79" text-anchor="middle" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">x</text>
<path class="ax" style="stroke-opacity:.5" d="M185.8,74.5 L209.5,27 M185.8,124.5 L234.5,27 M194.5,157 L259.5,27 M219.5,157 L284.5,27 M244.5,157 L309.5,27 M269.5,157 L334.5,27 M294.5,157 L345.8,54.5 M319.5,157 L345.8,104.5 M344.5,157 L345.8,154.5 M185.8,142 L345.8,142 M185.8,92 L345.8,92 M185.8,42 L345.8,42"/>
<path class="ax" d="M185.8,142 L345.8,142 M202,157 L202,27"/>
<path class="da" d="M202,142 L277,142"/>
<path class="db" d="M277,142 L327,42"/>
<path class="arw-c" d="M202,142 L320,47.6"/>
<polygon class="ah-c" points="327,42 323.1,51.5 316.9,43.8"/>
<path class="arw-a" d="M202,142 L218,142"/>
<polygon class="ah-a" points="227,142 218,146.9 218,137.1"/>
<path class="arw-b" d="M202,142 L223,100"/>
<polygon class="ah-b" points="227,92 227.4,102.3 218.5,97.8"/>
<text x="227" y="155" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(e₁)</text>
<text x="221" y="86" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(e₂)</text>
<text x="327" y="29" text-anchor="middle" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(x)</text>
<text x="91" y="182" text-anchor="middle" dominant-baseline="central">原本的格子</text>
<text x="91" y="200" text-anchor="middle" dominant-baseline="central" class="sm">x = 3e₁ + 2e₂</text>
<text x="271" y="182" text-anchor="middle" dominant-baseline="central">T 搬完以後</text>
<text x="271" y="200" text-anchor="middle" dominant-baseline="central" class="sm">T(x) = 3T(e₁) + 2T(e₂)</text>
</svg>
<figcaption>T(x₁, x₂) = (x₁ + x₂, 2x₂)。左：x = (3, 2) 是「e₁ 走 3 步、e₂ 走 2 步」。右：格子被搬成 T(e₁)、T(e₂) 的斜格子，T(x) 還是「走 3 步、走 2 步」，只是換成新格子走，到達 (5, 4)。</figcaption>
</figure>

所以只要知道**基底向量去哪裡**，就知道每個向量去哪裡。$n$ 維也一樣：

$$A=\big[\,T(\mathbf e_1)\ \ T(\mathbf e_2)\ \cdots\ T(\mathbf e_n)\,\big]$$

這個 $A$ 叫做 $T$ 的**標準矩陣**（standard matrix），$T(\mathbf x)=A\mathbf x$。$T:\mathbb R^n\to\mathbb R^m$ 的標準矩陣是 $m\times n$：輸入幾維就有幾欄，輸出幾維每欄就有幾個數。

**例**：$T{(x_1,x_2,x_3)}={(x_1+2x_3,\ x_2-x_3)}$ 是 $\mathbb R^3\to\mathbb R^2$。

- $T(\mathbf e_1)=T{(1,0,0)}={(1,0)}$
- $T(\mathbf e_2)=T{(0,1,0)}={(0,1)}$
- $T(\mathbf e_3)=T{(0,0,1)}={(2,-1)}$

排成欄：$A=\begin{bmatrix}1&0&2\\0&1&-1\end{bmatrix}$，是 $2\times3$。你會發現**公式的係數直接抄成矩陣的每一列**就是答案：第 1 列是 $x_1+0x_2+2x_3$ 的係數 $1,0,2$。

#### 平面上常見的轉換

只要看 $\mathbf e_1={(1,0)}$ 和 $\mathbf e_2={(0,1)}$ 被送到哪裡，就能寫出矩陣。下圖用一個 F 字看每種轉換在做什麼（F 左右不對稱，翻面看得出來）：

<figure class="fig">
<svg viewBox="0 0 340 320" style="max-width:400px" role="img" aria-label="灰色虛線是原本的 F，紅色是轉換以後的 F。逆時針轉 90 度：F 躺下來朝左。對 x 軸鏡射：F 上下顛倒。對 y=x 鏡射：F 躺下來朝右而且翻面。投影到 x 軸：整個 F 被壓扁成 x 軸上的一小段。">
<path class="ax" d="M12,84 H158 M85,150 V24"/>
<path class="dash" d="M85,84 L85,28 L118.6,28 M85,56 L107.4,56"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round" d="M85,84 L29,84 L29,50.4 M57,84 L57,61.6"/>
<text x="8" y="18">逆時針轉 90°</text>
<path class="ax" d="M182,84 H328 M255,150 V24"/>
<path class="dash" d="M255,84 L255,28 L288.6,28 M255,56 L277.4,56"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round" d="M255,84 L255,140 L288.6,140 M255,112 L277.4,112"/>
<text x="178" y="18">對 x 軸鏡射</text>
<path class="ax" d="M12,244 H158 M85,310 V184"/>
<path class="lc" style="stroke-width:1.4" d="M37.4,291.6 L149.4,179.6"/>
<text x="43.4" y="293.6" class="tc sm">y = x</text>
<path class="dash" d="M85,244 L85,188 L118.6,188 M85,216 L107.4,216"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round" d="M85,244 L141,244 L141,210.4 M113,244 L113,221.6"/>
<text x="8" y="178">對 y = x 鏡射</text>
<path class="ax" d="M182,244 H328 M255,310 V184"/>
<path class="dash" d="M255,244 L255,188 L288.6,188 M255,216 L277.4,216"/>
<path class="dash" style="stroke-width:1" d="M288.6,188 L288.6,244 M277.4,216 L277.4,244"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round" d="M255,244 L288.6,244"/>
<text x="178" y="178">投影到 x 軸</text>
</svg>
<figcaption>灰色虛線是原本的 F，紅色是轉換以後的 F。投影把整個 F 壓扁成 x 軸上的一小段：直的那一劃整條被壓成一個點。</figcaption>
</figure>

| 轉換 | $\mathbf e_1\to$ | $\mathbf e_2\to$ | 矩陣 |
|---|---|---|---|
| 逆時針旋轉 $\theta$ | ${(\cos\theta,\sin\theta)}$ | ${(-\sin\theta,\cos\theta)}$ | $\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$ |
| 對 $x$ 軸鏡射 | ${(1,0)}$ | ${(0,-1)}$ | $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$ |
| 對 $y$ 軸鏡射 | ${(-1,0)}$ | ${(0,1)}$ | $\begin{bmatrix}-1&0\\0&1\end{bmatrix}$ |
| 對 ${y=x}$ 鏡射 | ${(0,1)}$ | ${(1,0)}$ | $\begin{bmatrix}0&1\\1&0\end{bmatrix}$ |
| 投影到 $x$ 軸 | ${(1,0)}$ | ${(0,0)}$ | $\begin{bmatrix}1&0\\0&0\end{bmatrix}$ |
| 投影到單位向量 ${\mathbf u=(u_1,u_2)}$ 的方向 | $u_1\mathbf u$ | $u_2\mathbf u$ | $\mathbf u\mathbf u^T$ |

**旋轉矩陣怎麼來的**：$\mathbf e_1$ 在單位圓上 $0^\circ$ 的位置，逆時針轉 $\theta$ 以後到 ${(\cos\theta,\sin\theta)}$。$\mathbf e_2$ 本來在 $90^\circ$，轉完在 $90^\circ+\theta$，座標是 ${(\cos(90^\circ+\theta),\ \sin(90^\circ+\theta))}$ $={(-\sin\theta,\ \cos\theta)}$。兩個排成欄就是旋轉矩陣。**順時針**轉 $\theta$ 就是逆時針轉 $-\theta$，矩陣是 $\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$（中山 105 Q4 就是它，在 [4.2](#u4-2)）。

**投影矩陣怎麼來的**：把 $\mathbf x$ 投影到單位向量 $\mathbf u$ 的方向，結果是 $(\mathbf u\cdot\mathbf x)\,\mathbf u$（[6.2](#u6-2) 會細講）。$\mathbf e_1$ 的投影是 ${(\mathbf u\cdot\mathbf e_1)\mathbf u=u_1\mathbf u}$，$\mathbf e_2$ 的是 $u_2\mathbf u$，排成欄就是 $\mathbf u\mathbf u^T$。

#### 連續做兩個轉換 ＝ 矩陣相乘（右邊先做）

「先做 $S$，再做 $T$」是 ${T(S(\mathbf x))=[T]\,[S]\,\mathbf x}$。**先做的寫在右邊**，跟函數合成 $f(g(x))$ 先算 $g$ 一樣（3Blue1Brown 第 4 集）。順序通常不能換：[2.0](#u2-0) 的兩個推移是一個例子，[4.1](#u4-1) 的 T-2 會看到「先鏡射再轉」和「先轉再鏡射」也不一樣。

**例**：$R$ 是逆時針轉 90°，$M$ 是對 $x$ 軸鏡射（矩陣從上面的表查）：

$$R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\qquad M=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$$

- **先轉再鏡射**：$MR=\begin{bmatrix}0&-1\\-1&0\end{bmatrix}$。點的去向 ${(x,y)\to(-y,x)\to(-y,-x)}$。
- **先鏡射再轉**：$RM=\begin{bmatrix}0&1\\1&0\end{bmatrix}$。點的去向 ${(x,y)\to(x,-y)\to(y,x)}$。

<figure class="fig">
<svg viewBox="0 0 360 300" role="img" aria-label="上排：F 先逆時針轉 90 度，再對 x 軸鏡射，結果等於對 y=−x 鏡射。下排：F 先對 x 軸鏡射，再逆時針轉 90 度，結果等於對 y=x 鏡射。兩排的最後結果不一樣。">
<text x="180" y="12" text-anchor="middle" dominant-baseline="central">先轉 90°，再對 x 軸鏡射</text>
<path class="ax" d="M6.6,76 L105.4,76 M56,123.5 L56,28.5"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M56,76 L56,38 M56,38 L78.8,38 M56,57 L71.2,57"/>
<text x="56" y="136" text-anchor="middle" dominant-baseline="central" class="sm">原本</text>
<path class="ax" d="M130.6,76 L229.4,76 M180,123.5 L180,28.5"/>
<path class="ln" style="stroke-opacity:.22;stroke-width:3.4;stroke-linecap:round" d="M180,76 L180,38 M180,38 L202.8,38 M180,57 L195.2,57"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M180,76 L142,76 M142,76 L142,53.2 M161,76 L161,60.8"/>
<text x="180" y="136" text-anchor="middle" dominant-baseline="central" class="sm">① 轉 90° 之後</text>
<path class="ax" d="M254.6,76 L353.4,76 M304,123.5 L304,28.5"/>
<path class="ln" style="stroke-opacity:.22;stroke-width:3.4;stroke-linecap:round" d="M304,76 L304,38 M304,38 L326.8,38 M304,57 L319.2,57"/>
<path class="lc" style="stroke-width:1.3" d="M351.5,123.5 L256.5,28.5"/>
<text x="273.1" y="44.1" text-anchor="start" dominant-baseline="central" class="tc sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">y = −x</text>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M304,76 L266,76 M266,76 L266,98.8 M285,76 L285,91.2"/>
<text x="304" y="136" text-anchor="middle" dominant-baseline="central" class="sm">② 再鏡射之後</text>
<text x="180" y="162" text-anchor="middle" dominant-baseline="central">先對 x 軸鏡射，再轉 90°</text>
<path class="ax" d="M6.6,226 L105.4,226 M56,273.5 L56,178.5"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M56,226 L56,188 M56,188 L78.8,188 M56,207 L71.2,207"/>
<text x="56" y="286" text-anchor="middle" dominant-baseline="central" class="sm">原本</text>
<path class="ax" d="M130.6,226 L229.4,226 M180,273.5 L180,178.5"/>
<path class="ln" style="stroke-opacity:.22;stroke-width:3.4;stroke-linecap:round" d="M180,226 L180,188 M180,188 L202.8,188 M180,207 L195.2,207"/>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M180,226 L180,264 M180,264 L202.8,264 M180,245 L195.2,245"/>
<text x="180" y="286" text-anchor="middle" dominant-baseline="central" class="sm">① 鏡射之後</text>
<path class="ax" d="M254.6,226 L353.4,226 M304,273.5 L304,178.5"/>
<path class="ln" style="stroke-opacity:.22;stroke-width:3.4;stroke-linecap:round" d="M304,226 L304,188 M304,188 L326.8,188 M304,207 L319.2,207"/>
<path class="lc" style="stroke-width:1.3" d="M256.5,273.5 L351.5,178.5"/>
<text x="334.9" y="194.2" text-anchor="end" dominant-baseline="central" class="tc sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">y = x</text>
<path class="la" style="stroke-width:3.4;stroke-linecap:round" d="M304,226 L342,226 M342,226 L342,203.2 M323,226 L323,210.8"/>
<text x="304" y="286" text-anchor="middle" dominant-baseline="central" class="sm">② 再轉 90° 之後</text>
</svg>
<figcaption>淡灰色是原本的 F，紅色是做完的樣子。上排：先轉再鏡射，最後是對 y = −x 鏡射。下排：先鏡射再轉，最後是對 y = x 鏡射。同樣兩個動作，順序不同，結果就不同。</figcaption>
</figure>

兩個結果不一樣，$MR\ne RM$：$RM$ 是「對 $y=x$ 鏡射」，$MR$ 是「對 ${y=-x}$ 鏡射」。

#### kernel 和 range

- **kernel**（核，也寫成 $\ker T$ 或 $\operatorname{Null}(T)$）：所有被送到 $\mathbf 0$ 的向量。就是 $A\mathbf x=\mathbf 0$ 的解，也就是 $A$ 的 null space。
- **range**（值域）：所有送得到的 $T(\mathbf x)$。$A\mathbf x$ 是 $A$ 各欄的組合，所以 range 就是 $A$ 的 column space。
- **一對一**（one-to-one）：不同的向量一定送到不同的地方 ⟺ kernel 只有 $\mathbf 0$。
- **映成**（onto）：range 是整個 $\mathbb R^m$，每個向量都送得到。
- ${\dim\ker T+\dim\operatorname{range}T=n}$（輸入的維度），就是 [3.4](#u3-4) 的 rank–nullity。

[4.3](#u4-3) 有圖和考古題。

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 3 集「矩陣就是線性轉換」（本單元最重要的一集，上面的格子圖就是它的看法）、第 4 集「矩陣乘法是合成」、第 13 集「換基底」（4.4 用得到）。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [Linear Transformations](https://textbooks.math.gatech.edu/ila/linear-transformations.html) 一節，有很多「轉換前、轉換後」的互動圖，也有 one-to-one、onto 的例子（[LibreTexts 版](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/03%3A_Linear_Transformations_and_Matrix_Algebra/3.03%3A_Linear_Transformations)）。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 30 講 Linear Transformations and Their Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-30-linear-transformations-and-their-matrices/) 用投影當例子，講「不用座標也能描述轉換」；[第 31 講 Change of Basis](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-31-change-of-basis-image-compression/) 講換基底。
    - **中文筆記（資工所考生整理）**：[線性映射](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter04/01.html)、[矩陣表示法與換底公式](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter04/03.html)、[核空間與像集](https://saberliou.github.io/PrepareCSEMaster/LinearAlgebra/Chapter04/04.html)。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 哪些是線性轉換？(a) $T{(x,y)}={(2x-y,\ 3y)}$；(b) $T{(x,y)}={(x,\ y+2)}$；(c) $T{(x,y)}={(x^2,\ y)}$；(d) $T{(x,y,z)}=x+y+z$。

??? quiz "看答案"
    (a) 是：每個分量都是常數倍相加，矩陣 $\begin{bmatrix}2&-1\\0&3\end{bmatrix}$。

    (b) 不是：$T{(0,0)}={(0,2)}\ne\mathbf 0$。

    (c) 不是：$T{(0,0)}=\mathbf 0$ 過了第一關，但有平方。反例 ${T(2,0)=(4,0)}$，${2T(1,0)=(2,0)}$，不相等。

    (d) 是：$\mathbb R^3\to\mathbb R$，矩陣是 $1\times3$ 的 $[1\ 1\ 1]$。

**T-2.** 寫出「逆時針轉 90°」的矩陣，並算出 ${(3,1)}$ 轉完的位置。

??? quiz "看答案"
    $\theta=90^\circ$：$\begin{bmatrix}\cos90^\circ&-\sin90^\circ\\\sin90^\circ&\cos90^\circ\end{bmatrix}=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$。

    ${(3,1)}\to\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}3\\1\end{bmatrix}=\begin{bmatrix}-1\\3\end{bmatrix}$。畫圖檢查：${(3,1)}$ 在第一象限、靠近 $x$ 軸，轉 90° 後應該在第二象限、靠近 $y$ 軸，${(-1,3)}$ 正是如此 ✓。

### 4.1 找標準矩陣 {#u4-1}

題目會用兩種方式告訴你 $T$：

**題型 1：給公式** $T{(x_1,x_2)}=(\dots)$。把每個輸出分量的係數抄成矩陣的一列；或代 $\mathbf e_1$、$\mathbf e_2$，把結果排成欄。兩種做法答案一樣。

**為什麼兩種做法一樣**：矩陣乘向量有兩種讀法。

- **欄的讀法**：$A\mathbf x$ ＝ 各欄的組合，第 $j$ 欄乘 $x_j$（[2.0](#u2-0)）。代 $\mathbf e_j$ 只留下第 $j$ 欄，所以第 $j$ 欄就是 $T(\mathbf e_j)$。
- **列的讀法**：$A\mathbf x$ 的第 $i$ 個數 ＝ 第 $i$ 列和 $\mathbf x$ 對應位置相乘再相加。所以第 $i$ 列就是「第 $i$ 個輸出」的係數。

例如 ${T(x_1,x_2)=(x_1-3x_2,\ 4x_1+x_2)}$：第 1 個輸出的係數是 $1,-3$，第 2 個是 $4,1$，抄成列得 $\begin{bmatrix}1&-3\\4&1\end{bmatrix}$；代 ${\mathbf e_1}$ 得 ${(1,4)}$、代 ${\mathbf e_2}$ 得 ${(-3,1)}$，排成欄也是同一個矩陣。

**題型 2：給「別的向量」被送到哪裡**，例如只告訴你 $T(\mathbf v_1)$、$T(\mathbf v_2)$。有兩種做法：

- **做法一：拆向量。** 把要算的向量（例如 $\mathbf e_1$）寫成 $c_1\mathbf v_1+c_2\mathbf v_2$，再用線性：${T(\mathbf e_1)=c_1T(\mathbf v_1)+c_2T(\mathbf v_2)}$。
- **做法二：一條公式。** $A\mathbf v_1=T(\mathbf v_1)$、$A\mathbf v_2=T(\mathbf v_2)$ 兩條並排寫成一條，

$$A\big[\,\mathbf v_1\ \ \mathbf v_2\,\big]=\big[\,T(\mathbf v_1)\ \ T(\mathbf v_2)\,\big]$$

兩邊**右乘**反矩陣（$\mathbf v$ 排成的矩陣本來就在 $A$ 的右邊）：

$$A=\big[\,T(\mathbf v_1)\ \ T(\mathbf v_2)\,\big]\,\big[\,\mathbf v_1\ \ \mathbf v_2\,\big]^{-1}$$

$\mathbf v_1$、$\mathbf v_2$ 必須線性獨立，反矩陣才存在；不獨立的話，資訊不夠決定 $T$。

#### 為什麼可以「拆向量」：配方會被保留

線性轉換最好用的性質：**$\mathbf x$ 用什麼配方組出來，$T(\mathbf x)$ 就用同一個配方，從 $T(\mathbf v_1)$、$T(\mathbf v_2)$ 組出來**。

$$\mathbf x=c_1\mathbf v_1+c_2\mathbf v_2$$

$$\Longrightarrow\ T(\mathbf x)=c_1T(\mathbf v_1)+c_2T(\mathbf v_2)$$

**例**：已知 ${T(1,2)=(2,1)}$、${T(1,1)=(1,1)}$，求標準矩陣。令 ${\mathbf v_1=(1,2)}$、${\mathbf v_2=(1,1)}$。

1. **拆 $\mathbf e_1$**：解 ${c_1(1,2)+c_2(1,1)=(1,0)}$，也就是 ${c_1+c_2=1}$、${2c_1+c_2=0}$，得 $c_1=-1$、$c_2=2$：${\mathbf e_1=-\mathbf v_1+2\mathbf v_2}$。
2. **照同一個配方**：${T(\mathbf e_1)=-(2,1)+2(1,1)=(0,1)}$。
3. **拆 $\mathbf e_2$**：同樣解出 ${\mathbf e_2=\mathbf v_1-\mathbf v_2}$，所以 ${T(\mathbf e_2)=(2,1)-(1,1)=(1,0)}$。
4. **排成欄**：$A=\begin{bmatrix}0&1\\1&0\end{bmatrix}$。

<figure class="fig">
<svg viewBox="0 0 360 214" style="max-width:440px" role="img" aria-label="左：v1=(1,2)、v2=(1,1)，e1=(1,0)=−v1+2v2。右：T(v1)=(2,1)、T(v2)=(1,1)，用同一個配方 T(e1)=−T(v1)+2T(v2)=(0,1)。">
<path class="ax" style="stroke-opacity:.38" d="M30,163.5 L30,13.5 M60,163.5 L60,13.5 M90,163.5 L90,13.5 M120,163.5 L120,13.5 M150,163.5 L150,13.5 M13.5,150 L168,150 M13.5,120 L168,120 M13.5,90 L168,90 M13.5,60 L168,60 M13.5,30 L168,30"/>
<path class="ax" d="M13.5,90 L168,90 M90,163.5 L90,13.5"/>
<path class="da" d="M90,90 L60,150"/>
<path class="db" d="M60,150 L120,90"/>
<path class="arw-a" d="M90,90 L116,38"/>
<polygon class="ah-a" points="120,30 120.4,40.3 111.5,35.8"/>
<path class="arw-b" d="M90,90 L113.6,66.4"/>
<polygon class="ah-b" points="120,60 117.1,69.9 110.1,62.9"/>
<path class="arw-c" d="M90,90 L111,90"/>
<polygon class="ah-c" points="120,90 111,95 111,85"/>
<circle class="dot" cx="60" cy="150" r="2.4"/>
<text x="114" y="24" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v₁</text>
<text x="128" y="58" text-anchor="start" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">v₂</text>
<text x="126" y="102" text-anchor="start" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₁</text>
<text x="66" y="160" text-anchor="start" dominant-baseline="central" class="ta sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">−v₁</text>
<path class="ax" style="stroke-opacity:.38" d="M210,163.5 L210,13.5 M240,163.5 L240,13.5 M270,163.5 L270,13.5 M300,163.5 L300,13.5 M330,163.5 L330,13.5 M193.5,150 L348,150 M193.5,120 L348,120 M193.5,90 L348,90 M193.5,60 L348,60 M193.5,30 L348,30"/>
<path class="ax" d="M193.5,90 L348,90 M270,163.5 L270,13.5"/>
<path class="da" d="M270,90 L210,120"/>
<path class="db" d="M210,120 L270,60"/>
<path class="arw-a" d="M270,90 L322,64"/>
<polygon class="ah-a" points="330,60 324.2,68.5 319.7,59.6"/>
<path class="arw-b" d="M270,90 L293.6,66.4"/>
<polygon class="ah-b" points="300,60 297.1,69.9 290.1,62.9"/>
<path class="arw-c" d="M270,90 L270,69"/>
<polygon class="ah-c" points="270,60 274.9,69 265.1,69"/>
<circle class="dot" cx="210" cy="120" r="2.4"/>
<text x="332" y="73" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(v₁)</text>
<text x="306" y="52" text-anchor="start" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(v₂)</text>
<text x="264" y="54" text-anchor="end" dominant-baseline="central" class="tc" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">T(e₁)</text>
<text x="206" y="132" text-anchor="end" dominant-baseline="central" class="ta sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">−T(v₁)</text>
<text x="90" y="182" text-anchor="middle" dominant-baseline="central">原本</text>
<text x="90" y="201" text-anchor="middle" dominant-baseline="central" class="sm">e₁ = −v₁ + 2v₂</text>
<text x="270" y="182" text-anchor="middle" dominant-baseline="central">T 之後</text>
<text x="270" y="201" text-anchor="middle" dominant-baseline="central" class="sm">T(e₁) = −T(v₁) + 2T(v₂)</text>
</svg>
<figcaption>左：e₁ = −v₁ + 2v₂（先反著走一個 v₁，再走兩個 v₂）。右：T 之後照同一份配方走，就得到 T(e₁) = (0, 1)。</figcaption>
</figure>

這個 $A$ 正是 [4.0](#u4-0) 表裡的「對 $y=x$ 鏡射」：$(1,1)$ 在直線 $y=x$ 上，鏡射後不動；$(1,2)$ 被翻成 $(2,1)$。和題目給的兩個條件對得上。

#### 考古題

!!! example "中山乙組 102 Q3(d)（5%）"
    <div class="en-q" markdown="1">

    3\. (25%) Matrices and Linear Systems

    <div class="dim" markdown="1">

    (a) (5%) Given $\mathbf A^{-1}=\begin{bmatrix}1&2&-1\\3&4&2\\0&1&-2\end{bmatrix}$, $\mathbf B^{-1}=\begin{bmatrix}0&1&1\\1&0&1\\-2&3&2\end{bmatrix}$, find $(\mathbf{AB})^{-1}$

    (b) (10%) Solve the following linear system by using Gauss-Jordon elimination:

    $$\begin{cases}x_1-x_2+x_3=4\\3x_1+2x_2+x_3=2\\4x_1+2x_2+2x_3=8\end{cases}$$

    Please show step-by-step operations; otherwise, no points will be given.

    (c) (5%) Find Rank(**A**), $\mathbf A=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$

    </div>

    (d) (5%) Find matrix **A** representing the linear transformation that maps ${(x_1, x_2)}$ onto ${(2x_1-5x_2,\ 3x_1+4x_2)}$

    </div>

    **這題在問什麼**　(d) 和前三小題無關（淡色的 (a) 在 [2.2](#u2-2)，(b)(c) 在 [1.1](#u1-1)）。要找一個矩陣 $\mathbf A$，讓

    $$\mathbf A\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}2x_1-5x_2\\3x_1+4x_2\end{bmatrix}$$

    maps … onto … 在這裡只是「把…送到…」。

    **怎麼解**　題型 1：係數抄成列，或代 $\mathbf e_1$、$\mathbf e_2$ 排成欄。

    **詳解**　$T(\mathbf e_1)=T{(1,0)}={(2,3)}$，$T(\mathbf e_2)=T{(0,1)}={(-5,4)}$，排成欄：

    $$\mathbf A=\begin{bmatrix}2&-5\\3&4\end{bmatrix}$$

!!! example "中正 114 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. (10%) Find the standard matrix $A$ for the linear transformation $T:\mathbb R^2\to\mathbb R^2$ for which $T\left(\begin{bmatrix}1\\1\end{bmatrix}\right)=\begin{bmatrix}1\\-2\end{bmatrix}$ and $T\left(\begin{bmatrix}2\\3\end{bmatrix}\right)=\begin{bmatrix}-2\\5\end{bmatrix}$.

    </div>

    **這題在問什麼**　沒有給 $T$ 的公式，只告訴你兩個向量 $\mathbf v_1={(1,1)}$、$\mathbf v_2={(2,3)}$ 被送到哪裡。要找標準矩陣 $A$，也就是滿足 $T(\mathbf x)=A\mathbf x$ 的矩陣。

    **怎麼解**　題型 2。兩種做法都寫出來，考試選一種就好。

    **詳解（做法一：拆向量）**　把 $\mathbf e_1$ 寫成 $c_1{(1,1)}+c_2{(2,3)}$：

    $$\begin{cases}c_1+2c_2=1\\c_1+3c_2=0\end{cases}\Rightarrow c_2=-1,\ c_1=3$$

    所以 $\mathbf e_1=3\mathbf v_1-\mathbf v_2$，${T(\mathbf e_1)=3(1,-2)-(-2,5)=(5,-11)}$。同樣解出 $\mathbf e_2=-2\mathbf v_1+\mathbf v_2$，${T(\mathbf e_2)=-2(1,-2)+(-2,5)=(-4,9)}$。排成欄：

    $$A=\begin{bmatrix}5&-4\\-11&9\end{bmatrix}$$

    **詳解（做法二：公式）**　$\begin{bmatrix}1&2\\1&3\end{bmatrix}$ 的行列式是 $3-2=1$，用 2×2 反矩陣的口訣（[2.0](#u2-0)：主對角線交換、副對角線變號、除以行列式）：

    $$A=\begin{bmatrix}1&-2\\-2&5\end{bmatrix}\begin{bmatrix}1&2\\1&3\end{bmatrix}^{-1}$$

    $$=\begin{bmatrix}1&-2\\-2&5\end{bmatrix}\begin{bmatrix}3&-2\\-1&1\end{bmatrix}=\begin{bmatrix}5&-4\\-11&9\end{bmatrix}$$

!!! example "中正 112 Q4（10 分）"
    <div class="en-q" markdown="1">

    4\. (10 points) Consider the basis $S=\{\mathbf v_1,\mathbf v_2\}$ for $\mathbb R^2$, where $\mathbf v_1={(1,1)}^T$ and $\mathbf v_2={(1,0)}^T$, and let $T:\mathbb R^2\to\mathbb R^2$ be the linear operator for which : $T(\mathbf v_1)={(1,-2)}^T$ and $T(\mathbf v_1)={(-4,1)}^T$.

    (a) (4 points) Compute $T{(5,-3)}$.

    (b) (6 points) Find a formula for $T{(x_1, x_2)}$.

    </div>

    **這題在問什麼**　和上一題同一型：只知道 $\mathbf v_1={(1,1)}$、$\mathbf v_2={(1,0)}$ 被送到哪裡。(a) 算 ${(5,-3)}$ 被送到哪裡；(b) 寫出 $T$ 的一般公式，等於是找標準矩陣。linear operator 是「從 $\mathbb R^2$ 送回 $\mathbb R^2$」的線性轉換。

    **題目印錯了**：兩個都寫 $T(\mathbf v_1)$。同一個向量不可能被送到兩個地方，第二個應該是 $T(\mathbf v_2)={(-4,1)}$，下面照這個算。

    **怎麼解**　(a) 用做法一：把 ${(5,-3)}$ 拆成 $\mathbf v_1$、$\mathbf v_2$ 的組合，不必先求矩陣。(b) 把一般的 ${(x_1,x_2)}$ 也照樣拆。

    **詳解 (a)**　解 ${c_1(1,1)+c_2(1,0)=(5,-3)}$：看第二個分量，$c_1=-3$；第一個分量 $c_1+c_2=5$，$c_2=8$。

    $$T(5,-3)=-3\,T(\mathbf v_1)+8\,T(\mathbf v_2)$$

    $$=-3(1,-2)+8(-4,1)=(-35,\ 14)$$

    **詳解 (b)**　一樣拆：${c_1(1,1)+c_2(1,0)=(x_1,x_2)}$，得 $c_1=x_2$、$c_2=x_1-x_2$。

    $$T(x_1,x_2)=x_2(1,-2)+(x_1-x_2)(-4,1)$$

    $$=(-4x_1+5x_2,\ x_1-3x_2)$$

    寫成矩陣是 $T(\mathbf x)=\begin{bmatrix}-4&5\\1&-3\end{bmatrix}\mathbf x$。用做法二的公式也會得到同一個矩陣：

    $$\begin{bmatrix}1&-4\\-2&1\end{bmatrix}\begin{bmatrix}1&1\\1&0\end{bmatrix}^{-1}=\begin{bmatrix}1&-4\\-2&1\end{bmatrix}\begin{bmatrix}0&1\\1&-1\end{bmatrix}$$

    $$=\begin{bmatrix}-4&5\\1&-3\end{bmatrix}$$

!!! example "中山乙組 109 #22（2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    22\. (2%) The matrix of the linear transformation $T$ which reflects points about the $x$-axis and then about the $y$-axis is the same as the matrix of the linear transformation $S$ which rotates points about the origin by 180 degrees counterclockwise.

    </div>

    **這題在問什麼**　$T$：先對 $x$ 軸鏡射，再對 $y$ 軸鏡射。$S$：繞原點逆時針轉 180°。問兩個轉換的矩陣是不是一樣。對選 A，錯選 B。

    **怎麼解**　用 [4.0](#u4-0) 的表寫出三個矩陣。$T$ 是兩個轉換連續做，**先做的寫在右邊**。

    **詳解**

    $$[T]=\underbrace{\begin{bmatrix}-1&0\\0&1\end{bmatrix}}_{\text{後：對 }y\text{ 軸}}\underbrace{\begin{bmatrix}1&0\\0&-1\end{bmatrix}}_{\text{先：對 }x\text{ 軸}}=\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$$

    $$[S]=\begin{bmatrix}\cos180^\circ&-\sin180^\circ\\\sin180^\circ&\cos180^\circ\end{bmatrix}=\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$$

    兩個一樣，答案**對（A）**。

#### 換你試試

**T-1.** 求「投影到直線 $y=2x$」的矩陣。

??? quiz "看答案"
    直線的方向是 ${(1,2)}$，長度 $\sqrt5$，單位方向 $\mathbf u=\frac1{\sqrt5}{(1,2)}$。用表上的公式：

    $$\mathbf u\mathbf u^T=\frac15\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}=\frac15\begin{bmatrix}1&2\\2&4\end{bmatrix}$$

    **檢查**：直線上的 ${(1,2)}$ 投影後應該不動，$\frac15{(1+4,\ 2+8)}={(1,2)}$ ✓；和直線垂直的 ${(2,-1)}$ 應該被壓成 $\mathbf 0$，$\frac15{(2-2,\ 4-4)}=\mathbf 0$ ✓。

**T-2.** 先對 $y=x$ 鏡射、再逆時針轉 90°，合起來是什麼矩陣？是什麼轉換？

??? quiz "看答案"
    先做的放右邊：

    $$\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}0&1\\1&0\end{bmatrix}=\begin{bmatrix}-1&0\\0&1\end{bmatrix}$$

    這是**對 $y$ 軸鏡射**。順序反過來，${\begin{bmatrix}0&1\\1&0\end{bmatrix}\begin{bmatrix}0&-1\\1&0\end{bmatrix}=\begin{bmatrix}1&0\\0&-1\end{bmatrix}}$，是對 $x$ 軸鏡射。所以順序很重要。

### 4.2 旋轉矩陣與它的次方 {#u4-2}

#### 先複習：單位圓上的 cos、sin

從原點出發、長度 1、和 $x$ 軸正向夾角 $\theta$（逆時針量）的箭頭，終點座標就是 ${(\cos\theta,\sin\theta)}$。這其實就是 cos、sin 的定義：**cos 是終點的 $x$ 座標，sin 是 $y$ 座標**。

<figure class="fig">
<svg viewBox="0 0 340 250" style="max-width:400px" role="img" aria-label="單位圓。e1=(1,0) 逆時針轉 θ 到 (cos θ, sin θ)；e2=(0,1) 轉 θ 到 (−sin θ, cos θ)。">
<path class="ax" d="M37,138 H305 M165,242 V14"/>
<circle class="dash" cx="165" cy="138" r="96"/>
<path class="dash" style="stroke-width:1.2" d="M248.1,90 V138"/>
<line class="arw" x1="165" y1="138" x2="252" y2="138"/>
<polygon class="ah" points="261,138 252,142.9 252,133.1"/>
<line class="arw" x1="165" y1="138" x2="165" y2="51"/>
<polygon class="ah" points="165,42 169.9,51 160.1,51"/>
<line class="arw-a" x1="165" y1="138" x2="240.3" y2="94.5"/>
<polygon class="ah-a" points="248.1,90 242.8,98.8 237.9,90.2"/>
<line class="arw-b" x1="165" y1="138" x2="121.5" y2="62.7"/>
<polygon class="ah-b" points="117,54.9 125.8,60.2 117.2,65.1"/>
<path class="la" d="M199,138 A34,34 0 0 0 194.4,121"/>
<path class="lb" d="M165,104 A34,34 0 0 0 148,108.6"/>
<text x="211" y="126" text-anchor="middle" dominant-baseline="central" class="ta">θ</text>
<text x="151" y="91" text-anchor="middle" dominant-baseline="central" class="tb">θ</text>
<text x="265" y="151" text-anchor="start" dominant-baseline="central" class="sm">e₁</text>
<text x="173" y="36" text-anchor="start" dominant-baseline="central" class="sm">e₂</text>
<text x="230.1" y="74" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">(cos θ, sin θ)</text>
<text x="111" y="42.9" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">(−sin θ, cos θ)</text>
<text x="206.6" y="152" text-anchor="middle" dominant-baseline="central" class="sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">cos θ</text>
<text x="254.1" y="114" text-anchor="start" dominant-baseline="central" class="sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">sin θ</text>
</svg>
<figcaption>半徑 1 的圓。紅：e₁ 逆時針轉 θ，終點 (cos θ, sin θ)，橫的長度是 cos θ、直的高度是 sin θ。藍：e₂ 本來在 90°，轉完在 90° + θ，終點 (−sin θ, cos θ)。</figcaption>
</figure>

所以逆時針轉 $\theta$ 的時候：

- $\mathbf e_1=(1,0)$ 本來在 $0^\circ$，轉完在 $\theta$，到 ${(\cos\theta,\sin\theta)}$；
- $\mathbf e_2=(0,1)$ 本來在 $90^\circ$，轉完在 ${90^\circ+\theta}$，到 ${(-\sin\theta,\cos\theta)}$。圖上看：藍色箭頭就是紅色箭頭再轉 $90^\circ$，兩個座標交換、前面那個變號。

兩個排成欄，就是旋轉矩陣（[4.0](#u4-0) 的表）。

**常用角度**：只要記 $30^\circ$、$45^\circ$、$60^\circ$，其他角度用象限決定正負號。

| $\theta$ | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\cos\theta$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ |
| $\sin\theta$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ |

例如 ${150^\circ=180^\circ-30^\circ}$ 在第二象限（$x$ 負、$y$ 正）：${\cos150^\circ=-\frac{\sqrt3}2}$、${\sin150^\circ=\frac12}$。${330^\circ=360^\circ-30^\circ}$ 在第四象限（$x$ 正、$y$ 負）：${\cos330^\circ=\frac{\sqrt3}2}$、${\sin330^\circ=-\frac12}$。

#### 旋轉矩陣的次方

**想法**：轉 $\theta$ 再轉 $\theta$，就是轉 $2\theta$；轉 $n$ 次就是轉 $n\theta$。用 $R(\theta)$ 表示逆時針轉 $\theta$ 的矩陣：

$$R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$$

$$R(\theta)^n=R(n\theta)$$

**步驟模板：旋轉矩陣的高次方**

1. **認出旋轉矩陣**：長成 $\begin{bmatrix}a&-b\\b&a\end{bmatrix}$（對角線兩格相同，另外兩格互為相反數），而且 $a^2+b^2=1$。
2. **找角度**：第一欄 ${(a,b)}={(\cos\theta,\sin\theta)}$，用 $a$、$b$ 的正負號決定象限。例如 $a<0$、$b>0$ 在第二象限。
3. **找週期**：找最小的 $k$，讓 $k\theta$ 是 $360^\circ$ 的倍數，這時 $A^k=I$（轉一整圈回到原位）。
4. **次方取餘數**：$n$ 除以 $k$ 的餘數是 $r$，$A^n=A^r$。也可以直接算 $n\theta$，減掉 $360^\circ$ 的倍數。

**為什麼會有週期**：例如 $A$ 是轉 $45^\circ$ 的矩陣，${\cos45^\circ=\sin45^\circ=\frac{\sqrt2}2}$。每乘一次 $A$，箭頭就再逆時針轉 $45^\circ$；乘 8 次轉了 $360^\circ$，回到原位，所以 $A^8=I$。之後就開始重複：${A^9=A}$、${A^{10}=A^2}$……所以 $A^n$ 只要看 $n$ 除以 8 的餘數。

<figure class="fig">
<svg viewBox="0 0 360 252" style="max-width:420px" role="img" aria-label="轉 45 度的矩陣 A。從 e1 出發，每乘一次 A 就再轉 45 度：Ae1、A²e1……A⁷e1，乘 8 次轉一整圈回到 e1。">
<circle class="dash" cx="172" cy="126" r="80"/>
<line class="arw-a" x1="172" y1="126" x2="244" y2="126"/>
<polygon class="ah-a" points="252,126 244,130.4 244,121.6"/>
<text x="268" y="126" text-anchor="start" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">e₁ = A⁸e₁</text>
<line class="arw" x1="172" y1="126" x2="222.9" y2="75.1"/>
<polygon class="ah" points="228.6,69.4 226,78.2 219.8,72"/>
<text x="239.9" y="59.5" text-anchor="start" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">Ae₁</text>
<line class="arw" x1="172" y1="126" x2="172" y2="54"/>
<polygon class="ah" points="172,46 176.4,54 167.6,54"/>
<text x="172" y="32" text-anchor="middle" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A²e₁</text>
<line class="arw" x1="172" y1="126" x2="121.1" y2="75.1"/>
<polygon class="ah" points="115.4,69.4 124.2,72 118,78.2"/>
<text x="104.1" y="59.5" text-anchor="end" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A³e₁</text>
<line class="arw" x1="172" y1="126" x2="100" y2="126"/>
<polygon class="ah" points="92,126 100,121.6 100,130.4"/>
<text x="76" y="126" text-anchor="end" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A⁴e₁</text>
<line class="arw" x1="172" y1="126" x2="121.1" y2="176.9"/>
<polygon class="ah" points="115.4,182.6 118,173.8 124.2,180"/>
<text x="104.1" y="192.5" text-anchor="end" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A⁵e₁</text>
<line class="arw" x1="172" y1="126" x2="172" y2="198"/>
<polygon class="ah" points="172,206 167.6,198 176.4,198"/>
<text x="172" y="220" text-anchor="middle" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A⁶e₁</text>
<line class="arw" x1="172" y1="126" x2="222.9" y2="176.9"/>
<polygon class="ah" points="228.6,182.6 219.8,180 226,173.8"/>
<text x="239.9" y="192.5" text-anchor="start" dominant-baseline="central" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">A⁷e₁</text>
<path class="la" d="M213.9,123.1 A42,42 0 0 0 203.7,98.4"/>
<polygon class="ah-a" points="203.7,98.4 211.2,101.2 205.4,106.3"/>
<text x="224" y="106" text-anchor="start" dominant-baseline="central" class="ta sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">45°</text>
</svg>
<figcaption>A 是逆時針轉 45° 的矩陣。從 e₁ 出發，每乘一次 A 就再轉 45°；乘 8 次剛好轉 360°，回到 e₁，所以 A⁸ = I，之後的次方開始重複。</figcaption>
</figure>

#### 考古題

!!! example "中山乙組 111 Q2（14%）"
    <div class="en-q" markdown="1">

    2\. (14%) Let $A$ denote the matrix

    $$A=\begin{bmatrix}-\frac{\sqrt3}{2}&-\frac12\\\frac12&-\frac{\sqrt3}{2}\end{bmatrix}$$

    Let $T:\mathbb R^2\to\mathbb R^2$ be the linear transformation given by $T(\vec x)=A\vec x$.

    2.1 (6%) Describe $T$ geometrically.

    2.2 (8%) Compute $A^{2011}$.

    </div>

    **這題在問什麼**　2.1：$T$ 對平面做了什麼事？要回答「繞原點逆時針旋轉幾度」或「對哪條線鏡射」這類幾何描述。2.2：$A$ 的 2011 次方，當然不能真的乘 2011 次。

    **怎麼解**　照步驟模板：認出旋轉矩陣 → 找角度 → 找週期 → 次方取餘數。

    **詳解 2.1**　對角線兩格都是 $-\frac{\sqrt3}2$，另外兩格 $-\frac12$、$\frac12$ 互為相反數，而且 ${\big(\frac{\sqrt3}2\big)^2+\big(\frac12\big)^2=1}$，是旋轉矩陣。第一欄 ${(\cos\theta,\sin\theta)=\big(-\frac{\sqrt3}2,\frac12\big)}$：cos 負、sin 正，在第二象限，${\theta=180^\circ-30^\circ=150^\circ}$。

    **詳解 2.2**　轉幾次會回到原位？$150^\circ\times k$ 要是 $360^\circ$ 的倍數，最小的是 $k=12$（${12\times150^\circ=1800^\circ=5\times360^\circ}$），所以 $A^{12}=I$。$2011=12\times167+7$，

    $$A^{2011}=(A^{12})^{167}A^7=A^7=R(1050^\circ)=R(330^\circ)$$

    （${1050^\circ-2\times360^\circ=330^\circ}$。）

    $$A^{2011}=\begin{bmatrix}\cos330^\circ&-\sin330^\circ\\\sin330^\circ&\cos330^\circ\end{bmatrix}=\begin{bmatrix}\frac{\sqrt3}2&\frac12\\-\frac12&\frac{\sqrt3}2\end{bmatrix}$$

!!! example "中山乙組 105 Q4（20%）"
    <div class="en-q" markdown="1">

    4\. (20%) Let $A=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$

    4.1 (4%) Determine a simple expression for $A^2$ and show the detail of your calculations.

    4.2 (6%) Determine a simple expression for $A^3$ and show the detail of your calculations.

    4.3 (4%) Conjecture the form of a simple expression for $A^k$, $k$ is a positive integer.

    4.4 (6%) Prove or disprove your conjecture in 4.3.

    </div>

    **這題在問什麼**　4.1、4.2：把 $A^2$、$A^3$ 乘出來，化簡成「簡單的式子」，而且要寫出計算過程（show the detail）。4.3：猜 $A^k$ 長什麼樣子。4.4：證明你的猜測（或推翻它）。

    **怎麼解**　這個 $A$ 是**順時針**轉 $\theta$，也就是 $R(-\theta)$，所以答案一定是 $\cos k\theta$、$\sin k\theta$ 的樣子。但題目要過程，所以要真的乘，再用三角函數的和角公式化簡：

    - $\cos(a+b)=\cos a\cos b-\sin a\sin b$
    - $\sin(a+b)=\sin a\cos b+\cos a\sin b$

    4.4 這種「對所有正整數 $k$ 都成立」的證明，用**數學歸納法**。

    **詳解 4.1**　左上角是「第 1 列乘第 1 欄」：${\cos\theta\cdot\cos\theta+\sin\theta\cdot(-\sin\theta)}$。四格都這樣算：

    $$A^2=\begin{bmatrix}\cos^2\theta-\sin^2\theta&2\sin\theta\cos\theta\\-2\sin\theta\cos\theta&\cos^2\theta-\sin^2\theta\end{bmatrix}$$

    再用倍角公式 ${\cos2\theta=\cos^2\theta-\sin^2\theta}$、${\sin2\theta=2\sin\theta\cos\theta}$：

    $$A^2=\begin{bmatrix}\cos2\theta&\sin2\theta\\-\sin2\theta&\cos2\theta\end{bmatrix}$$

    **詳解 4.2**　$A^3=A^2A$，每一格用和角公式（$a=2\theta$、$b=\theta$）：

    - 左上：${\cos2\theta\cos\theta-\sin2\theta\sin\theta=\cos3\theta}$
    - 右上：${\cos2\theta\sin\theta+\sin2\theta\cos\theta=\sin3\theta}$
    - 左下：${-\sin2\theta\cos\theta-\cos2\theta\sin\theta=-\sin3\theta}$
    - 右下：${-\sin2\theta\sin\theta+\cos2\theta\cos\theta=\cos3\theta}$

    $$A^3=\begin{bmatrix}\cos3\theta&\sin3\theta\\-\sin3\theta&\cos3\theta\end{bmatrix}$$

    **詳解 4.3**　猜

    $$A^k=\begin{bmatrix}\cos k\theta&\sin k\theta\\-\sin k\theta&\cos k\theta\end{bmatrix}$$

    幾何上就是：順時針轉 $\theta$ 做 $k$ 次，等於順時針轉 $k\theta$。

    **詳解 4.4（數學歸納法）**

    1. $k=1$：就是 $A$ 本身，成立。
    2. 假設 $k$ 成立，算 $A^{k+1}=A^kA$。和 4.2 一樣，每一格用和角公式（$a=k\theta$、$b=\theta$）：
        - 左上：$\cos k\theta\cos\theta-\sin k\theta\sin\theta=\cos(k+1)\theta$
        - 右上：$\cos k\theta\sin\theta+\sin k\theta\cos\theta=\sin(k+1)\theta$
        - 左下：$-\sin k\theta\cos\theta-\cos k\theta\sin\theta=-\sin(k+1)\theta$
        - 右下：$-\sin k\theta\sin\theta+\cos k\theta\cos\theta=\cos(k+1)\theta$
    3. 所以 $k+1$ 也成立。由數學歸納法，猜測對所有正整數 $k$ 成立（prove）。

#### 換你試試

**T-1.** $A=\begin{bmatrix}\frac12&-\frac{\sqrt3}2\\\frac{\sqrt3}2&\frac12\end{bmatrix}$，求 $A^{100}$。

??? quiz "看答案"
    **認出來**：對角線相同、另外兩格相反，${\frac14+\frac34=1}$，是旋轉矩陣。$\cos\theta=\frac12$、$\sin\theta=\frac{\sqrt3}2$，$\theta=60^\circ$。

    **週期**：$6\times60^\circ=360^\circ$，$A^6=I$。$100=6\times16+4$，所以 $A^{100}=A^4=R(240^\circ)$：

    $$A^{100}=\begin{bmatrix}\cos240^\circ&-\sin240^\circ\\\sin240^\circ&\cos240^\circ\end{bmatrix}=\begin{bmatrix}-\frac12&\frac{\sqrt3}2\\-\frac{\sqrt3}2&-\frac12\end{bmatrix}$$

### 4.3 kernel、range、一對一 {#u4-3}

#### 先弄懂「一對一」和「映成」

這兩個詞是函數的一般概念，不只用在線性轉換。把 $T$ 想成「每個輸入射出一支箭，射到一個輸出」：

- **一對一**（one-to-one，也叫 injective）：**不會有兩支箭射到同一個輸出**。不同的輸入，一定送到不同的地方。
- **映成**（onto，也叫 surjective）：**每個輸出都至少被一支箭射到**。輸出空間裡沒有送不到的地方。

<figure class="fig">
<svg viewBox="0 0 360 266" role="img" aria-label="四個小圖，左邊橢圓是輸入、右邊是輸出，箭頭表示送到哪裡。一對一但不映成：有輸出沒被射到。一對一而且映成：一個配一個。映成但不一對一：兩個輸入射到同一個輸出。都不是：兩個輸入射到同一個輸出，而且有輸出沒被射到。">
<ellipse class="box" cx="48" cy="68" rx="25" ry="44"/>
<ellipse class="box" cx="132" cy="68" rx="25" ry="44"/>
<text x="48" y="9" text-anchor="middle" dominant-baseline="central" class="sm">輸入</text>
<text x="132" y="9" text-anchor="middle" dominant-baseline="central" class="sm">輸出</text>
<line class="arw" x1="53.9" y1="51.2" x2="118.1" y2="42"/>
<polygon class="ah" points="126.1,40.8 118.8,46.3 117.5,37.6"/>
<line class="arw" x1="53.9" y1="82.9" x2="118.2" y2="70.6"/>
<polygon class="ah" points="126.1,69.1 119.1,74.9 117.4,66.3"/>
<circle class="dot" cx="48" cy="52" r="3.6"/>
<circle class="dot" cx="48" cy="84" r="3.6"/>
<circle class="dot" cx="132" cy="40" r="3.6"/>
<circle class="dot" cx="132" cy="68" r="3.6"/>
<circle class="dot" cx="132" cy="96" r="3.6"/>
<circle class="la" cx="132" cy="96" r="8"/>
<text x="90" y="128" text-anchor="middle" dominant-baseline="central">一對一，不是映成</text>
<ellipse class="box" cx="228" cy="68" rx="25" ry="44"/>
<ellipse class="box" cx="312" cy="68" rx="25" ry="44"/>
<text x="228" y="9" text-anchor="middle" dominant-baseline="central" class="sm">輸入</text>
<text x="312" y="9" text-anchor="middle" dominant-baseline="central" class="sm">輸出</text>
<line class="arw" x1="234" y1="40" x2="298" y2="40"/>
<polygon class="ah" points="306,40 298,44.4 298,35.6"/>
<line class="arw" x1="234" y1="68" x2="298" y2="68"/>
<polygon class="ah" points="306,68 298,72.4 298,63.6"/>
<line class="arw" x1="234" y1="96" x2="298" y2="96"/>
<polygon class="ah" points="306,96 298,100.4 298,91.6"/>
<circle class="dot" cx="228" cy="40" r="3.6"/>
<circle class="dot" cx="228" cy="68" r="3.6"/>
<circle class="dot" cx="228" cy="96" r="3.6"/>
<circle class="dot" cx="312" cy="40" r="3.6"/>
<circle class="dot" cx="312" cy="68" r="3.6"/>
<circle class="dot" cx="312" cy="96" r="3.6"/>
<text x="270" y="128" text-anchor="middle" dominant-baseline="central" class="tc">一對一，也是映成</text>
<ellipse class="box" cx="48" cy="190" rx="25" ry="44"/>
<ellipse class="box" cx="132" cy="190" rx="25" ry="44"/>
<line class="arw-a" x1="53.9" y1="162.8" x2="118.1" y2="172"/>
<polygon class="ah-a" points="126.1,173.2 117.5,176.4 118.8,167.7"/>
<line class="arw-a" x1="53.9" y1="188.9" x2="118.2" y2="176.6"/>
<polygon class="ah-a" points="126.1,175.1 119.1,180.9 117.4,172.3"/>
<line class="arw" x1="53.9" y1="217.2" x2="118.1" y2="208"/>
<polygon class="ah" points="126.1,206.8 118.8,212.3 117.5,203.6"/>
<circle class="dot" cx="48" cy="162" r="3.6"/>
<circle class="dot" cx="48" cy="190" r="3.6"/>
<circle class="dot" cx="48" cy="218" r="3.6"/>
<circle class="dot" cx="132" cy="174" r="3.6"/>
<circle class="dot" cx="132" cy="206" r="3.6"/>
<text x="90" y="250" text-anchor="middle" dominant-baseline="central">映成，不是一對一</text>
<ellipse class="box" cx="228" cy="190" rx="25" ry="44"/>
<ellipse class="box" cx="312" cy="190" rx="25" ry="44"/>
<line class="arw-a" x1="234" y1="162" x2="298" y2="162"/>
<polygon class="ah-a" points="306,162 298,166.4 298,157.6"/>
<line class="arw-a" x1="233.7" y1="188.1" x2="298.7" y2="166.4"/>
<polygon class="ah-a" points="306.3,163.9 300.1,170.6 297.3,162.3"/>
<line class="arw" x1="233.7" y1="216.1" x2="298.7" y2="194.4"/>
<polygon class="ah" points="306.3,191.9 300.1,198.6 297.3,190.3"/>
<circle class="dot" cx="228" cy="162" r="3.6"/>
<circle class="dot" cx="228" cy="190" r="3.6"/>
<circle class="dot" cx="228" cy="218" r="3.6"/>
<circle class="dot" cx="312" cy="162" r="3.6"/>
<circle class="dot" cx="312" cy="190" r="3.6"/>
<circle class="dot" cx="312" cy="218" r="3.6"/>
<circle class="la" cx="312" cy="218" r="8"/>
<text x="270" y="250" text-anchor="middle" dominant-baseline="central">兩個都不是</text>
</svg>
<figcaption>左邊的點是輸入，右邊是輸出。紅圈：沒有被射到的輸出（不映成）。紅箭頭：兩個輸入射到同一個輸出（不一對一）。右上兩個都滿足，一個配一個，可以反過來送回去，就是可逆。</figcaption>
</figure>

兩個都滿足的時候，輸入和輸出一個配一個，可以反過來送回去，就是**可逆**。

對線性轉換來說，這兩件事都能用前面學的東西判斷：一對一看 kernel（被送到 $\mathbf 0$ 的有哪些），映成看 range（送得到哪些）。

#### 例：投影到 x 軸

先看最簡單的例子 $T{(x,y)}={(x,0)}$：把每個點**垂直壓到 $x$ 軸上**，也就是投影到 $x$ 軸。

<figure class="fig">
<svg viewBox="0 0 300 200" style="max-width:380px" role="img" aria-label="T(x,y)=(x,0) 把每個點垂直壓到 x 軸上，例如 (3,2) 被送到 (3,0)。y 軸上的點全部被送到原點，所以 kernel 是 y 軸；送得到的點是整條 x 軸，所以 range 是 x 軸。">
<path class="ax" d="M12,112 H288 M150,192 V10"/>
<path class="lb" style="stroke-width:3" d="M16,112 H284"/>
<path class="la" style="stroke-width:3" d="M150,14 V188"/>
<path class="dash" d="M240,52 L240,106"/>
<circle class="dot" cx="240" cy="52" r="3.6"/>
<circle class="tb" cx="240" cy="112" r="3.6"/>
<path class="dash" d="M72,82 L72,106"/>
<circle class="dot" cx="72" cy="82" r="3.6"/>
<circle class="tb" cx="72" cy="112" r="3.6"/>
<path class="dash" d="M204,166 L204,118"/>
<circle class="dot" cx="204" cy="166" r="3.6"/>
<circle class="tb" cx="204" cy="112" r="3.6"/>
<path class="dash" d="M126,163 L126,118"/>
<circle class="dot" cx="126" cy="163" r="3.6"/>
<circle class="tb" cx="126" cy="112" r="3.6"/>
<circle class="ta" cx="150" cy="40" r="3.6"/>
<circle class="ta" cx="150" cy="76" r="3.6"/>
<circle class="ta" cx="150" cy="154" r="3.6"/>
<path class="arw-a" d="M164,40 V100 M164,154 V124"/>
<path class="ah-a" d="M164,108 l-4.5,-9 h9 Z M164,116 l-4.5,9 h9 Z"/>
<text x="141" y="24" class="ta" text-anchor="end">kernel：y 軸</text>
<text x="141" y="40" class="ta sm" text-anchor="end">整條被壓到原點</text>
<text x="16" y="136" class="tb">range：x 軸</text>
<text x="247" y="56" class="sm">(3, 2)</text>
<text x="245" y="105" class="sm tb">(3, 0)</text>
</svg>
<figcaption>T(x, y) = (x, 0) 把每個黑點垂直壓到 x 軸上（藍點）。y 軸上的紅點全部被送到原點：kernel 是 y 軸。送得到的點是整條 x 軸：range 是 x 軸。</figcaption>
</figure>

- **kernel**：哪些點被送到原點？${T(x,y)=(0,0)}$ ⟺ $x=0$，是整條 $y$ 軸，$\operatorname{span}\{(0,1)\}$。
- **range**：送得到哪些點？${(x,0)}$，$x$ 任意，是整條 $x$ 軸，$\operatorname{span}\{(1,0)\}$。
- **不是一對一**：${(0,1)}$、${(0,2)}$ 都被送到原點。一般來說，只要 kernel 裡有非零向量 $\mathbf k$，就有 ${T(\mathbf p+\mathbf k)=T(\mathbf p)+T(\mathbf k)=T(\mathbf p)}$，兩個不同的點撞在一起。
- **不是映成**：${(0,1)}$ 送不到。
- 檢查 rank–nullity：${\dim\ker+\dim\operatorname{range}=1+1=2}$ ✓。

#### 不是一對一的時候：整條線被壓成一個點

[3.4](#u3-4) 的 $A=\begin{bmatrix}1&1\\2&2\end{bmatrix}$：$T(\mathbf x)=A\mathbf x={(x_1+x_2)(1,2)}$，輸出只看 ${x_1+x_2}$ 這一個數。

- ${x_1+x_2=0}$ 的點（kernel，紅線）全部送到原點；
- ${x_1+x_2=1}$ 的點（藍線）全部送到 $(1,2)$；
- 每一條和 kernel 平行的線，都被壓成 range 上的**一個點**。

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="A=[[1,1],[2,2]]，T(x)=(x1+x2)(1,2)。左：輸入平面上 x1+x2 分別等於 −2、−1、0、1、2 的五條平行線，紅色那條 x1+x2=0 是 kernel。右：每條線被送到 range（(1,2) 方向的直線）上的一個點，顏色對應：紅線全部送到原點。">
<path class="ax" d="M14.3,90 L169.7,90 M92,159.3 L92,20.7"/>
<path class="lt" d="M119.3,159.3 L14.3,54.3"/>
<path class="lk" d="M140.3,159.3 L14.3,33.3"/>
<path class="la" style="stroke-width:2.6" d="M161.3,159.3 L22.7,20.7"/>
<path class="lb" d="M169.7,146.7 L43.7,20.7"/>
<path class="lc" d="M169.7,125.7 L64.7,20.7"/>
<text x="45.1" y="49.1" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">kernel</text>
<text x="92" y="178" text-anchor="middle" dominant-baseline="central">輸入 R²</text>
<text x="92" y="198" text-anchor="middle" dominant-baseline="central" class="sm">每條線上 x₁ + x₂ 一樣</text>
<path class="ax" d="M195.2,90 L348.8,90 M272,167.6 L272,12.4"/>
<path class="dash" d="M233.2,167.6 L310.8,12.4"/>
<circle class="tt" cx="240" cy="154" r="5.2"/>
<circle class="tk" cx="256" cy="122" r="5.2"/>
<circle class="ta" cx="272" cy="90" r="5.2"/>
<circle class="tb" cx="288" cy="58" r="5.2"/>
<circle class="tc" cx="304" cy="26" r="5.2"/>
<text x="314" y="28" text-anchor="start" dominant-baseline="central" class="tc sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">(2, 4)</text>
<text x="298" y="60" text-anchor="start" dominant-baseline="central" class="tb sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">(1, 2)</text>
<text x="282" y="98" text-anchor="start" dominant-baseline="central" class="ta sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">0</text>
<text x="253.2" y="158.8" text-anchor="start" dominant-baseline="central" class="sm" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">range</text>
<text x="272" y="178" text-anchor="middle" dominant-baseline="central">輸出 R²</text>
<text x="272" y="198" text-anchor="middle" dominant-baseline="central" class="sm">一整條線 → 一個點</text>
<line class="arw" x1="178" y1="178" x2="213" y2="178"/>
<polygon class="ah" points="222,178 213,182.9 213,173.1"/>
</svg>
<figcaption>T(x) = (x₁ + x₂)(1, 2)，輸出只看 x₁ + x₂。左邊每條平行線上 x₁ + x₂ 都一樣，所以一整條線被壓成右邊的一個點（同顏色）。紅線 x₁ + x₂ = 0 是 kernel，被壓到原點。</figcaption>
</figure>

所以 kernel 不只是「被送到 $\mathbf 0$ 的點」：它決定了**每個輸出背後疊了多少個輸入**。只要 kernel 裡有非零向量 $\mathbf k$，$\mathbf p$ 和 $\mathbf p+\mathbf k$ 就一定送到同一個地方；kernel 只有 $\mathbf 0$，每個輸出背後只有一個輸入，就是一對一。

**用 rank 判斷**（$A$ 是 $m\times n$，rank 是 $r$）：

| 性質 | 條件 | 白話 |
|---|---|---|
| 一對一 | ${r=n}$（每一欄都有 pivot） | 沒有自由變數，kernel 只有 $\mathbf 0$ |
| 映成 | ${r=m}$（每一列都有 pivot） | 化簡後沒有全 0 列，每個 $\mathbf b$ 都有解 |

rank 不會超過 $m$ 也不會超過 $n$，所以：

- ${n>m}$（例如 $\mathbb R^3\to\mathbb R^2$）：一定**不是一對一**。3 維塞進 2 維，一定有方向被壓扁。
- ${n\lt m}$（例如 $\mathbb R^2\to\mathbb R^3$）：一定**不是映成**。2 維的輸入最多鋪出一個平面，蓋不滿 $\mathbb R^3$。

**步驟模板**（$T(\mathbf x)=A\mathbf x$，$A$ 是 $m\times n$）

1. 化簡 $A$，化到 RREF 最方便。
2. **kernel**：解 $A\mathbf x=\mathbf 0$，寫成參數式，參數前面的向量就是基底（[3.4](#u3-4)）。
3. **range**：**原本 $A$ 的** pivot 欄就是 column space 的基底（[3.4](#u3-4)）。
4. **一對一** ⟺ 沒有自由變數 ⟺ rank $=n$（欄數）。**映成** ⟺ 每一列都有 pivot ⟺ rank $=m$（列數）。
5. **方陣**（${m=n}$）：一對一 ⟺ 映成 ⟺ 可逆 ⟺ ${\det A\ne0}$（[2.4](#u2-4) 的可逆矩陣定理）。

#### 考古題

!!! example "中山乙組 109 #19（2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    19\. (2%) If $T\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}x\\0\end{bmatrix}$, then $\text{Null}(T)=\text{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$.

    </div>

    **這題在問什麼**　就是上圖的 $T$。Null($T$) 是 kernel（null space）：被送到 $\mathbf 0$ 的向量。問它是不是 ${(1,0)}$ 的 span，也就是 $x$ 軸。

    **怎麼解**　直接解 $T{(x,y)}=\mathbf 0$。

    **詳解**　${(x,0)}={(0,0)}$ ⟺ $x=0$，$y$ 任意。kernel 是 $\{(0,y)\}=\operatorname{span}\{(0,1)\}$，是 $y$ 軸，不是 $x$ 軸。答案**錯（B）**。$\operatorname{span}\{(1,0)\}$ 其實是 range，這題在考你分不分得清 kernel 和 range。

!!! example "中正 115 Q2（5 分）"
    <div class="en-q" markdown="1">

    2 (5 pt) Given two non-overlapped spheres $P$ and $Q$, determine whether there exists an invertible matrix transformation $T:\mathbb R^3\to\mathbb R^3$ such that the images of $P$ and $Q$ under $T$ are overlapped. Briefly explain your answer.

    </div>

    **這題在問什麼**　$P$、$Q$ 是兩顆不重疊（沒有共同點）的球。有沒有一個**可逆**的矩陣轉換 $T(\mathbf x)=A\mathbf x$，讓 $P$、$Q$ 被送過去以後（the images under $T$）重疊？要簡單說明理由。

    **怎麼解**　可逆 ⟹ 一對一（kernel 只有 $\mathbf 0$）。一對一的意思就是「不同的點不會被送到同一個點」，所以兩個沒有共同點的集合，送過去也不會有共同點。用反證法寫。

    **詳解**　**不存在。** 假設像重疊，也就是有 $\mathbf p\in P$、$\mathbf q\in Q$ 使 $T(\mathbf p)=T(\mathbf q)$。則 ${T(\mathbf p-\mathbf q)=T(\mathbf p)-T(\mathbf q)=\mathbf 0}$，$\mathbf p-\mathbf q$ 在 kernel 裡。$T$ 可逆，kernel 只有 $\mathbf 0$，所以 $\mathbf p=\mathbf q$：這個點同時在 $P$ 和 $Q$ 裡，和「不重疊」矛盾。

    **直覺**　可逆的轉換可以把球拉成橢球、轉方向、翻面，但不會讓兩個不同的點撞在一起。**不可逆**就不一定了：例如投影到 $xy$ 平面，上下疊著的兩顆球會被壓成同一個圓盤。

#### 換你試試

**T-1.** $T(\mathbf x)=A\mathbf x$，$A=\begin{bmatrix}1&2&0\\2&4&1\end{bmatrix}$。求 kernel 的基底，判斷 $T$ 是否一對一、是否映成。

??? quiz "看答案"
    **化簡**：$R_2-2R_1={(0,0,1)}$，得 $\begin{bmatrix}1&2&0\\0&0&1\end{bmatrix}$。pivot 在第 1、3 欄，$x_2$ 是自由變數。

    **kernel**：$x_3=0$、$x_1=-2x_2$，$\mathbf x=x_2{(-2,1,0)}$，kernel $=\operatorname{span}\{(-2,1,0)\}$。有自由變數，**不是一對一**。

    **range**：rank $=2$，range 是 $\mathbb R^2$ 裡的 2 維子空間，就是整個 $\mathbb R^2$，**是映成**。檢查 rank–nullity：$2+1=3$（欄數）✓。

### 4.4 相對於基底的矩陣、相似矩陣 {#u4-4}

標準矩陣用的是標準基底 $\mathbf e_1,\mathbf e_2$。換一組基底 $B=\{\mathbf b_1,\dots,\mathbf b_n\}$ 來描述**同一個轉換**，會得到另一個矩陣，記作 $[T]_B$。選對基底，矩陣可以變得非常簡單。

**例**：$T$ 是投影到直線 $y=x$。單位方向 $\mathbf u=\frac1{\sqrt2}{(1,1)}$，標準矩陣是 ${\mathbf u\mathbf u^T=\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}}$，看不太出它在做什麼。改用基底 $\mathbf b_1={(1,1)}$（在直線上）、$\mathbf b_2={(1,-1)}$（和直線垂直）：

<figure class="fig">
<svg viewBox="0 0 260 210" style="max-width:330px" role="img" aria-label="投影到直線 y=x。b1=(1,1) 在直線上，投影以後不動。b2=(1,-1) 和直線垂直，投影以後變成 0。x=(2,0)=b1+b2，投影以後剩下 b1。">
<path class="ax" d="M10,120 H250 M104,200 V8"/>
<path class="lc" style="stroke-width:1.4" d="M27.2,196.8 L214.4,9.6"/>
<text x="210.4" y="25.6" class="tc sm">y = x</text>
<path class="arw" d="M104,120 L192,120"/>
<path class="ah" d="M200,120 L190,125 L190,115 Z"/>
<path class="dash" d="M200,120 L152,72"/>
<path class="arw-b" d="M104,120 L146.3,77.7"/>
<path class="ah-b" d="M152,72 L148.5,82.6 L141.4,75.5 Z"/>
<path class="arw-a" d="M104,120 L146.3,162.3"/>
<path class="ah-a" d="M152,168 L141.4,164.5 L148.5,157.4 Z"/>
<text x="144" y="68" class="tb" text-anchor="end">b₁ = T(b₁)</text>
<text x="158" y="174" class="ta">b₂</text>
<text x="96" y="138" class="ta sm" text-anchor="end">T(b₂) = 0</text>
<text x="180" y="140">x = (2, 0)</text>
<text x="182" y="86" class="sm">T(x) = b₁</text>
</svg>
<figcaption>投影到直線 y = x。b₁ 在直線上，投影後不動；b₂ 和直線垂直，投影後變成 0。x = (2, 0) = b₁ + b₂，投影後只剩 b₁。</figcaption>
</figure>

- $\mathbf b_1$ 在直線上，投影以後不動：${T(\mathbf b_1)=\mathbf b_1=1\mathbf b_1+0\mathbf b_2}$。
- $\mathbf b_2$ 和直線垂直，投影以後變成 $\mathbf 0$：${T(\mathbf b_2)=0\mathbf b_1+0\mathbf b_2}$。

把係數排成欄：$[T]_B=\begin{bmatrix}1&0\\0&0\end{bmatrix}$。意思是：用 $B$ 座標來看，這個投影就是「第一個座標留著、第二個座標變 0」。

**步驟模板：求 $[T]_B$**

1. 算每個基底向量的像 $T(\mathbf b_j)$。
2. 把 $T(\mathbf b_j)$ 寫成 $\mathbf b_1,\dots,\mathbf b_n$ 的組合，係數就是它的 $B$ 座標（[3.5](#u3-5)）。
3. 這組係數排成第 $j$ 欄。

**和標準矩陣的關係**：令 $P=[\mathbf b_1\ \cdots\ \mathbf b_n]$（基底向量排成欄），

$$[T]_S=P\,[T]_B\,P^{-1}$$

從右往左讀，像翻譯一樣（3Blue1Brown 第 13 集）：

1. $P^{-1}$：把標準座標翻譯成 $B$ 座標（[3.5](#u3-5) 的轉移矩陣 $P_{S\to B}$）；
2. $[T]_B$：用 $B$ 座標做 $T$；
3. $P$：把結果翻譯回標準座標。

用上面的例子檢查：$P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$，$P^{-1}=\frac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}$，

$$P\begin{bmatrix}1&0\\0&0\end{bmatrix}P^{-1}=\begin{bmatrix}1&0\\1&0\end{bmatrix}\cdot\frac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}=\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}$$

和標準矩陣一樣 ✓。

#### 完整例子：選對基底，矩陣變簡單

$T(\mathbf x)=A\mathbf x$，$A=\begin{bmatrix}1&2\\1&0\end{bmatrix}$。光看 $A$，很難說出 $T$ 在做什麼。改用 [3.5](#u3-5) 的基底 ${\mathbf b_1=(2,1)}$、${\mathbf b_2=(-1,1)}$，照步驟模板：

1. **算像**：${A\mathbf b_1=(1\cdot2+2\cdot1,\ 1\cdot2+0\cdot1)=(4,2)}$，${A\mathbf b_2=(-1+2,\ -1+0)=(1,-1)}$。
2. **寫成 $B$ 的組合**：${(4,2)=2\mathbf b_1+0\mathbf b_2}$，${(1,-1)=0\mathbf b_1-1\mathbf b_2}$。
3. **係數排成欄**：

$$[T]_B=\begin{bmatrix}2&0\\0&-1\end{bmatrix}$$

意思一目了然：**沿 $\mathbf b_1$ 的方向拉長 2 倍，沿 $\mathbf b_2$ 的方向翻面**。

<figure class="fig">
<svg viewBox="0 0 360 196" style="max-width:440px" role="img" aria-label="A=[[1,2],[1,0]]。左：標準格子，單位正方形被送成以 (1,1) 和 (2,0) 為邊的平行四邊形，看不出規律。右：基底 b1=(2,1)、b2=(−1,1) 的格子，b1 被拉長成 2b1，b2 被翻成 −b2。">
<path class="ax" style="stroke-opacity:.38" d="M34,150.5 L34,23.4 M65,150.5 L65,23.4 M96,150.5 L96,23.4 M127,150.5 L127,23.4 M12.3,135 L145.6,135 M12.3,104 L145.6,104 M12.3,73 L145.6,73 M12.3,42 L145.6,42"/>
<path class="ax" d="M12.3,104 L145.6,104 M34,150.5 L34,23.4"/>
<polygon class="fc" style="fill-opacity:.16;stroke-width:1.4" points="34,104 65,73 127,73 96,104"/>
<polygon class="dash" style="fill:none" points="34,104 65,104 65,73 34,73"/>
<path class="arw-a" d="M34,104 L58.6,79.4"/>
<polygon class="ah-a" points="65,73 62.1,82.9 55.1,75.9"/>
<path class="arw-b" d="M34,104 L87,104"/>
<polygon class="ah-b" points="96,104 87,109 87,99"/>
<text x="59" y="65" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">Ae₁</text>
<text x="100" y="118" text-anchor="middle" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">Ae₂</text>
<text x="90" y="170" text-anchor="middle" dominant-baseline="central">標準格子：A</text>
<text x="90" y="188" text-anchor="middle" dominant-baseline="central" class="sm">看不出在做什麼</text>
<path class="ax" style="stroke-opacity:.5" d="M193.8,148.8 L180.1,135.1 M262.9,148.8 L180.1,66.1 M331.9,148.8 L212.2,29.2 M344.5,92.5 L281.2,29.2 M335.3,148.8 L344.5,144.2 M266.3,148.8 L344.5,109.8 M197.3,148.8 L344.5,75.2 M180.1,123 L344.5,40.8 M180.1,88.5 L298.5,29.2 M180.1,54 L229.5,29.2"/>
<path class="ax" d="M180.1,104 L344.5,104 M218,148.8 L218,29.2"/>
<polygon class="fc" style="fill-opacity:.16;stroke-width:1.4" points="218,104 310,58 333,81 241,127"/>
<polygon class="dash" style="fill:none" points="218,104 264,81 241,58 195,81"/>
<path class="arw-a" style="stroke-width:3" d="M218,104 L302,62"/>
<polygon class="ah-a" points="310,58 304.2,66.5 299.7,57.6"/>
<path class="arw-b" style="stroke-width:3" d="M218,104 L234.6,120.6"/>
<polygon class="ah-b" points="241,127 231.1,124.1 238.1,117.1"/>
<path class="arw-b" d="M218,104 L201.4,87.4"/>
<polygon class="ah-b" points="195,81 204.9,83.9 197.9,90.9"/>
<text x="306" y="45" text-anchor="middle" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">2b₁</text>
<text x="262" y="69" text-anchor="end" dominant-baseline="central" class="ta" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₁</text>
<text x="189" y="75" text-anchor="end" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">b₂</text>
<text x="247" y="135" text-anchor="start" dominant-baseline="central" class="tb" style="paint-order:stroke;stroke:var(--card);stroke-width:4px;stroke-linejoin:round">−b₂</text>
<text x="270" y="170" text-anchor="middle" dominant-baseline="central">B 格子：[T]<tspan dy="4" font-size="11">B</tspan></text>
<text x="270" y="188" text-anchor="middle" dominant-baseline="central" class="sm">b₁ 拉長 2 倍、b₂ 翻面</text>
</svg>
<figcaption>同一個轉換 T。左：用標準格子看，正方形（虛線）被送成綠色的平行四邊形，很難說出規律。右：用 b₁、b₂ 的格子看，格子（虛線）只是沿 b₁ 拉長 2 倍、沿 b₂ 翻面（綠色），所以 [T]<sub>B</sub> 是對角矩陣。</figcaption>
</figure>

用公式也會得到同一個答案。把 ${A=P[T]_BP^{-1}}$ 兩邊左乘 $P^{-1}$、右乘 $P$，得 ${[T]_B=P^{-1}AP}$，其中 ${P=[\,\mathbf b_1\ \mathbf b_2\,]}$：

$$AP=\begin{bmatrix}1&2\\1&0\end{bmatrix}\begin{bmatrix}2&-1\\1&1\end{bmatrix}=\begin{bmatrix}4&1\\2&-1\end{bmatrix}$$

$$P^{-1}(AP)=\frac13\begin{bmatrix}1&1\\-1&2\end{bmatrix}\begin{bmatrix}4&1\\2&-1\end{bmatrix}$$

$$=\frac13\begin{bmatrix}6&0\\0&-3\end{bmatrix}=\begin{bmatrix}2&0\\0&-1\end{bmatrix}$$

（$P^{-1}$ 在 [3.5](#u3-5) 算過。）

拿一個向量 $\mathbf x=(1,2)$ 實際走一遍「翻譯」的流程：

<figure class="fig">
<svg viewBox="0 0 360 226" role="img" aria-label="翻譯流程圖。下排是標準座標：x=(1,2) 乘 A 得 T(x)=(5,1)。也可以繞上面走：x 乘 P⁻¹ 得 B 座標 (1,1)，乘 [T]_B 得 (2,−1)，再乘 P 翻回標準座標 (5,1)。兩條路到同一個地方。">
<rect class="box" x="16" y="21" width="124" height="50" rx="8"/>
<text x="78" y="38" text-anchor="middle" dominant-baseline="central">[x]<tspan font-size="11" dy="4">B</tspan></text>
<text x="78" y="58" text-anchor="middle" dominant-baseline="central" class="sm">= (1, 1)</text>
<rect class="box" x="220" y="21" width="124" height="50" rx="8"/>
<text x="282" y="38" text-anchor="middle" dominant-baseline="central">[T(x)]<tspan font-size="11" dy="4">B</tspan></text>
<text x="282" y="58" text-anchor="middle" dominant-baseline="central" class="sm">= (2, −1)</text>
<rect class="box" x="16" y="143" width="124" height="50" rx="8"/>
<text x="78" y="160" text-anchor="middle" dominant-baseline="central">x</text>
<text x="78" y="180" text-anchor="middle" dominant-baseline="central" class="sm">= (1, 2)</text>
<rect class="box" x="220" y="143" width="124" height="50" rx="8"/>
<text x="282" y="160" text-anchor="middle" dominant-baseline="central">T(x)</text>
<text x="282" y="180" text-anchor="middle" dominant-baseline="central" class="sm">= (5, 1)</text>
<line class="arw-b" x1="142" y1="46" x2="209" y2="46"/>
<polygon class="ah-b" points="218,46 209,51 209,41"/>
<text x="180" y="30" text-anchor="middle" dominant-baseline="central" class="tb">[T]<tspan font-size="11" dy="4">B</tspan></text>
<line class="arw-c" x1="142" y1="168" x2="209" y2="168"/>
<polygon class="ah-c" points="218,168 209,172.9 209,163.1"/>
<text x="180" y="154" text-anchor="middle" dominant-baseline="central" class="tc">A</text>
<line class="arw-a" x1="78" y1="141" x2="78" y2="82"/>
<polygon class="ah-a" points="78,73 83,82 73,82"/>
<text x="86" y="104" text-anchor="start" dominant-baseline="central" class="ta">P⁻¹</text>
<text x="86" y="122" text-anchor="start" dominant-baseline="central" class="sm">翻成 B 座標</text>
<line class="arw-a" x1="282" y1="73" x2="282" y2="132"/>
<polygon class="ah-a" points="282,141 277.1,132 286.9,132"/>
<text x="274" y="98" text-anchor="end" dominant-baseline="central" class="ta">P</text>
<text x="274" y="116" text-anchor="end" dominant-baseline="central" class="sm">翻回標準</text>
<text x="180" y="214" text-anchor="middle" dominant-baseline="central" class="sm">A = P[T]<tspan dy="4" font-size="11">B</tspan><tspan dy="-4">P⁻¹：從右往左讀，上去、橫走、下來</tspan></text>
</svg>
<figcaption>下面直接走（乘 A）和從上面繞（P⁻¹ → [T]<sub>B</sub> → P）會到同一個地方，這就是 A = P[T]<sub>B</sub>P⁻¹。</figcaption>
</figure>

1. **翻成 $B$ 座標**：${[\mathbf x]_B=P^{-1}\mathbf x=\frac13(1+2,\ -1+4)=(1,1)}$，也就是 ${\mathbf x=\mathbf b_1+\mathbf b_2}$。
2. **在 $B$ 座標裡做 $T$**：${[T]_B(1,1)=(2,-1)}$。
3. **翻回標準座標**：${2\mathbf b_1-\mathbf b_2=(4,2)-(-1,1)=(5,1)}$。

直接算 ${A\mathbf x=(1+4,\ 1+0)=(5,1)}$，兩條路走到同一個地方。

這組讓矩陣變成對角的基底，其實就是 $A$ 的**特徵向量**，對角線上的 2 和 $-1$ 就是**特徵值**：$A\mathbf b_1=2\mathbf b_1$、${A\mathbf b_2=-\mathbf b_2}$，方向不變、只被伸縮。單元 5 會教怎麼把它們找出來。

#### 相似矩陣

**相似矩陣**：$A=PCP^{-1}$（$P$ 可逆）時，說 $A$ 和 $C$ **相似**（similar）。相似矩陣是**同一個轉換用不同基底寫**，所以和座標無關的性質都一樣：**特徵值、行列式、trace、rank**。會變的是特徵向量，因為座標換了。單元 5 的對角化 $A=PDP^{-1}$，就是「找一組基底，讓矩陣變成對角」。

#### 考古題

!!! example "中山乙組 109 #18（2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    18\. (2%) If $P$ and $D$ are $n\times n$ matrices, then $\det(PDP^{-1}) = \det(D)$.

    </div>

    **這題在問什麼**　$PDP^{-1}$ 和 $D$ 相似，問它們的行列式是不是相等。式子裡有 $P^{-1}$，所以題目默認 $P$ 可逆。

    **怎麼解**　用行列式的乘法性質 ${\det(XY)=\det X\det Y}$，以及 ${\det(P^{-1})=\frac1{\det P}}$（[2.3](#u2-3)）。

    **詳解**　$\det(PDP^{-1})=\det P\cdot\det D\cdot\frac1{\det P}=\det D$。答案**對（A）**。也可以用上面的說法：相似矩陣是同一個轉換，面積（體積）的放大倍率一樣。

!!! example "中正 110 Q4（10 分）"
    <div class="en-q" markdown="1">

    4\. (10 points) Let $\mathbf v_1$ and $\mathbf v_2$ denote the following vectors in $\mathbb R^3$.

    $$\mathbf v_1=\begin{bmatrix}2/3\\-1/3\\-2/3\end{bmatrix}\quad \mathbf v_2=\begin{bmatrix}-\sqrt2/2\\0\\-\sqrt2/2\end{bmatrix}$$

    (a) (3 points) Find a vector $\mathbf v_3$ so that $\mathbf v_1, \mathbf v_2, \mathbf v_3$ form an orthonormal basis $B$ of $\mathbb R^3$. How many choices are there for the answer?

    (b) (3 points) Let $T:\mathbb R^3\to\mathbb R^3$ denote the linear transformation that interchanges $\mathbf v_1$ and $\mathbf v_3$ and has $\mathbf v_2$ as an eigenvector with eigenvalue $-5$. Write down $[T]_B$, the matrix of $T$ with respect to the basis $B$.

    (c) (4 points) Write down a product of matrices that equals the standard matrix of $T$.

    </div>

    **這題在問什麼**

    - (a) orthonormal basis（單位正交基底）：三個向量**兩兩垂直、長度都是 1**。已經有 $\mathbf v_1$、$\mathbf v_2$，找第三個，並回答有幾種選法。
    - (b) $T$ 把 $\mathbf v_1$ 和 $\mathbf v_3$ 互換（${T(\mathbf v_1)=\mathbf v_3}$、${T(\mathbf v_3)=\mathbf v_1}$），而且 $\mathbf v_2$ 是特徵值 $-5$ 的特徵向量，也就是 ${T(\mathbf v_2)=-5\mathbf v_2}$（[5.0](#u5-0)）。寫出 $[T]_B$。
    - (c) 寫出「幾個矩陣相乘」等於 $T$ 的標準矩陣。只要寫成乘積，不用乘開。

    **怎麼解**　(a) 同時垂直兩個向量：用外積（[6.1](#u6-1)）。(b) 照上面的步驟模板，$T(\mathbf v_j)$ 的 $B$ 座標排成第 $j$ 欄。(c) 用 ${[T]_S=P[T]_BP^{-1}}$，而且欄是單位正交的矩陣有 $P^{-1}=P^T$（[7.1](#u7-1)）。

    **詳解 (a)**　用外積：

    $$\mathbf v_1\times\mathbf v_2=\Big(\tfrac{\sqrt2}6,\ \tfrac{2\sqrt2}3,\ -\tfrac{\sqrt2}6\Big)=\tfrac{\sqrt2}6(1,4,-1)$$

    長度 ${\frac{\sqrt2}6\sqrt{1+16+1}=\frac{\sqrt2}6\cdot3\sqrt2=1}$，已經是單位向量。取 $\mathbf v_3=\frac{\sqrt2}6{(1,4,-1)}$。

    **幾種選法**：在 $\mathbb R^3$ 裡，同時垂直 $\mathbf v_1$、$\mathbf v_2$ 的向量排成一條通過原點的直線，這條線上長度 1 的向量只有兩個：$\pm\frac{\sqrt2}6{(1,4,-1)}$。答案 **2 種**。

    **詳解 (b)**　三個像用 $B$ 座標寫：

    - ${T(\mathbf v_1)=\mathbf v_3=0\mathbf v_1+0\mathbf v_2+1\mathbf v_3}$ → 第 1 欄 ${(0,0,1)}$
    - ${T(\mathbf v_2)=-5\mathbf v_2}$ → 第 2 欄 ${(0,-5,0)}$
    - ${T(\mathbf v_3)=\mathbf v_1}$ → 第 3 欄 ${(1,0,0)}$

    $$[T]_B=\begin{bmatrix}0&0&1\\0&-5&0\\1&0&0\end{bmatrix}$$

    **詳解 (c)**　$P=[\mathbf v_1\ \mathbf v_2\ \mathbf v_3]$ 的欄是單位正交的，$P^{-1}=P^T$：

    $$[T]_S=P\,[T]_B\,P^T$$

    $$P=\begin{bmatrix}\frac23&-\frac{\sqrt2}2&\frac{\sqrt2}6\\-\frac13&0&\frac{2\sqrt2}3\\-\frac23&-\frac{\sqrt2}2&-\frac{\sqrt2}6\end{bmatrix}$$

!!! example "中正 109 Q4（6%）"
    <div class="en-q" markdown="1">

    4\. (6%) Let $\mathbf v_1$ and $\mathbf v_3$ denote the following vectors in $\mathbb R^3$ ;

    $$\mathbf v_1=\begin{bmatrix}2/3\\-1/3\\-2/3\end{bmatrix}\quad \mathbf v_2=\begin{bmatrix}-\sqrt2/2\\0\\-\sqrt2/2\end{bmatrix}$$

    Find a vector $\mathbf v_3$ so that $\mathbf v_1, \mathbf v_2, \mathbf v_3$ form an orthonormal basis for $\mathbb R^3$. How many choices are there for the answer?

    </div>

    **這題在問什麼**　和上一題 110 Q4(a) 一模一樣（中正會重複出題）。第一行印成「$\mathbf v_1$ and $\mathbf v_3$」，但下面給的是 $\mathbf v_1$、$\mathbf v_2$，應該是「$\mathbf v_1$ and $\mathbf v_2$」。

    **詳解**　同上：$\mathbf v_3=\pm\frac{\sqrt2}6{(1,4,-1)}$，**2 種**。

#### 換你試試

**T-1.** $B=\{(1,1),{(1,-1)}\}$，$T$ 是對 $y=x$ 的鏡射。求 $[T]_B$。

??? quiz "看答案"
    ${(1,1)}$ 在直線 $y=x$ 上，鏡射後不動：$T(\mathbf b_1)=\mathbf b_1$，$B$ 座標 ${(1,0)}$。${(1,-1)}$ 和這條線垂直，鏡射後變號：$T(\mathbf b_2)=-\mathbf b_2$，$B$ 座標 ${(0,-1)}$。

    $$[T]_B=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$$

    和上面的投影一樣，選對基底，矩陣就變成對角的：這就是下一單元對角化的想法。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 下面哪一個**不是**線性轉換？

1. $T{(x,y)}={(y,x)}$
2. $T{(x,y)}={(0,0)}$
3. $T{(x,y)}={(x+y,\ 1)}$
4. $T{(x,y)}={(3x,\ x-y)}$

??? quiz "看解析"
    **C**。$T{(0,0)}={(0,1)}\ne\mathbf 0$。零轉換 (B) 是線性的：矩陣是零矩陣。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** $T:\mathbb R^4\to\mathbb R^3$ 是線性轉換，下面哪一個**一定對**？

1. $T$ 是一對一
2. $T$ 不是一對一
3. $T$ 是映成
4. $T$ 不是映成

??? quiz "看解析"
    **B**。標準矩陣是 $3\times4$，rank 最多 3，kernel 至少 $4-3=1$ 維，所以一定不是一對一（4 維塞進 3 維，一定有向量被壓扁）。映成要看 rank 是不是 3，不一定。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** $A$ 和 $B$ 相似（$A=PBP^{-1}$）。下面哪一個**不一定**相同？

1. 特徵值
2. 行列式
3. rank
4. 特徵向量

??? quiz "看解析"
    **D**。$B\mathbf v=\lambda\mathbf v$ 時，$A(P\mathbf v)=PBP^{-1}P\mathbf v=PB\mathbf v=\lambda(P\mathbf v)$，$A$ 的特徵向量是 $P\mathbf v$，被換了座標。特徵值、行列式、trace、rank 都一樣。行列式相同就是上面中山 109 #18 那題。

</div>

## 單元 5：特徵值與對角化 {#u5}

!!! key "一句話重點"
    特徵向量是「被 $A$ 作用以後**方向不變**、只被拉長 $\lambda$ 倍」的向量。找到 $n$ 個獨立的特徵向量，就能寫成 $A=PDP^{-1}$，$A^n$、$f(A)$ 都變得很好算。中山 16 年裡有 13 年考這個單元，**一定要練到又快又準**。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| eigenvalue／eigenvector | 特徵值／特徵向量 | Find the eigenvalues and the corresponding eigenvectors of the matrix $A$.（中山 103） |
| corresponding／associated | 對應的 | And Find the associated eigenvectors.（中山 106） |
| respective | 各自對應的（照順序配對） | with respective eigenvectors $s_1$, $s_2$, $s_3$（中山 115） |
| characteristic polynomial | 特徵多項式 ${\det(\lambda I-A)}$ | Find the characteristic polynomial of $A$.（中山 110） |
| diagonalize／diagonalizable | 對角化／可以對角化 | Confirm that $P$ diagonalizes $A$, and then compute $A^{11}$.（中正 114） |
| makes matrix $A$ diagonal | 讓 $A$ 變成對角矩陣，也就是對角化 | Find matrix $P$ that makes matrix $A$ diagonal（中山 103） |
| the $n$-th power | $n$ 次方 | Find the n-th power of matrix $A$, that is, $A^n$.（中山 103） |
| trace | 跡：對角線的和，記作 tr | Trace of $A$ : tr($A$) = 7（中正 112） |
| transition probability | 轉移機率 | Give a matrix $A$ representing the state transition probabilities.（中山 102） |
| simple matrix | 可以對角化的矩陣（有些書指特徵值全部相異） | The matrix $A$ is a simple matrix.（中山 109） |
| multiple answers | 答案可能不只一個（複選） | Note that there may be *multiple* answers to this question.（中正 113） |

### 5.0 觀念課：方向不變的向量 {#u5-0}

#### 大部分的向量都會被轉歪

[單元 4](#u4-0) 說過，矩陣 $A$ 會把平面上每個向量搬到新的位置。大部分的向量搬完以後**方向變了**，離開了原本那條通過原點的直線。但有少數特別的向量，搬完以後**還在原本的直線上**，只是被拉長、縮短或反向。這些就是**特徵向量**，拉長的倍數就是**特徵值**（3Blue1Brown 第 14 集）。

$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$ 作用在三個向量上：

<figure class="fig">
<svg viewBox="0 0 300 230" style="max-width:360px" role="img" aria-label="A 等於 2 1 1 2。灰色是原本的向量，彩色是乘上 A 以後。v=(1,1) 被拉長 3 倍，還在同一條直線上；w=(1,-1) 不動；u=(1,0) 被送到 (2,1)，方向變了。">
<path class="ax" d="M8,172 H292 M90,226 V6"/>
<path class="dash" d="M38,224 L228,34 M14,96 L144,226"/>
<path class="arw-b" d="M90,172 L204.3,57.7"/>
<path class="ah-b" d="M210,52 L206.5,62.6 L199.4,55.5 Z"/>
<path class="arw" d="M90,172 L124.3,137.7"/>
<path class="ah" d="M130,132 L126.5,142.6 L119.4,135.5 Z"/>
<path class="arw-c" d="M90,172 L124.3,206.3"/>
<path class="ah-c" d="M130,212 L119.4,208.5 L126.5,201.4 Z"/>
<path class="arw-a" d="M90,172 L162.8,135.6"/>
<path class="ah-a" d="M170,132 L163.3,140.9 L158.8,132 Z"/>
<path class="arw" d="M90,172 L122,172"/>
<path class="ah" d="M130,172 L120,177 L120,167 Z"/>
<text x="222" y="62" class="tb">Av = 3v</text>
<text x="124" y="128" text-anchor="end">v</text>
<text x="176" y="137" class="ta">Au = (2, 1)</text>
<text x="126" y="191" text-anchor="middle">u</text>
<text x="138" y="216" class="tc">w = Aw</text>
</svg>
<figcaption>灰色是原本的向量，彩色是乘上 A 以後。v = (1, 1) 被拉長 3 倍，還在同一條虛線上；w = (1, −1) 乘完完全不動（拉長 1 倍）；u = (1, 0) 被送到 (2, 1)，離開了原本的直線。v、w 是特徵向量，u 不是。</figcaption>
</figure>

| $\mathbf v$ | $A\mathbf v$ | 方向變了嗎 |
|---|---|---|
| ${(1,0)}$ | ${(2,1)}$ | 變了 |
| ${(1,1)}$ | ${(3,3)=3(1,1)}$ | **沒變**，拉長 3 倍 |
| ${(1,-1)}$ | ${(1,-1)=1\cdot(1,-1)}$ | **沒變**，長度也不變 |

${(1,1)}$ 是特徵值 3 的**特徵向量**，${(1,-1)}$ 是特徵值 1 的特徵向量。特徵向量乘上任何非零倍數還是特徵向量（${(2,2)}$ 也被拉長 3 倍），所以答案寫 ${(1,1)}$ 或 ${(2,2)}$ 都對，通常取最簡單的整數。

#### 定義與求法

$$A\mathbf v=\lambda\mathbf v,\quad\mathbf v\ne\mathbf 0$$

**怎麼找**：移項得 $A\mathbf v-\lambda\mathbf v=\mathbf 0$，也就是 $(A-\lambda I)\mathbf v=\mathbf 0$（$\lambda\mathbf v$ 要寫成 $\lambda I\mathbf v$ 才能和 $A\mathbf v$ 合併）。這是一個齊次方程組，$\mathbf v=\mathbf 0$ 永遠是解，但特徵向量不能是 $\mathbf 0$。要有**非零**解，$A-\lambda I$ 必須不可逆（可逆的話只有零解，[2.4](#u2-4)），也就是

$$\det(A-\lambda I)=0$$

這叫**特徵方程式**，左邊展開是 $\lambda$ 的多項式，叫**特徵多項式**。

**兩個步驟**：

1. 解 $\det(A-\lambda I)=0$，得到特徵值 $\lambda$。
2. 每個 $\lambda$ 代回去，解 $(A-\lambda I)\mathbf v=\mathbf 0$（[單元 1](#u1-0) 的齊次方程組）。null space 的基底就是特徵向量。

用上面的例子跑一次：

$$\det\begin{bmatrix}2-\lambda&1\\1&2-\lambda\end{bmatrix}=(2-\lambda)^2-1$$

因式分解 ${(2-\lambda)^2-1=(\lambda-1)(\lambda-3)}$，所以 $\lambda=1,3$。$\lambda=3$ 時 $A-3I=\begin{bmatrix}-1&1\\1&-1\end{bmatrix}$，方程式 $-v_1+v_2=0$，取 $\mathbf v={(1,1)}$ ✓。

#### 不用算就知道的事

- **特徵值加起來 ＝ trace**（對角線和），**乘起來 ＝ 行列式**。拿來驗算。
- **三角矩陣的特徵值就是對角線**。
- **2×2**：特徵方程式是 ${\lambda^2-(\operatorname{tr}A)\lambda+\det A=0}$。
- **3×3**：$\det(\lambda I-A)=\lambda^3-(\operatorname{tr}A)\lambda^2+S\lambda-\det A$，其中 ${S=M_{11}+M_{22}+M_{33}}$，$M_{ii}$ 是刪掉第 $i$ 列第 $i$ 欄剩下的 2×2 行列式（主子式）。手算時這條公式比硬展開不容易錯。
- 0 是特徵值 ⟺ $\det A=0$ ⟺ $A$ 不可逆。

#### 對角化：用特徵向量當基底，矩陣就變對角

如果 $A$ 有 $n$ 個獨立的特徵向量 $\mathbf v_1,\dots,\mathbf v_n$（特徵值 $\lambda_1,\dots,\lambda_n$），令

$$P=\big[\,\mathbf v_1\ \cdots\ \mathbf v_n\,\big],\quad D=\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}$$

$A\mathbf v_i=\lambda_i\mathbf v_i$ 這 $n$ 條並排寫，就是 $AP=PD$（$PD$ 是把 $P$ 的第 $i$ 欄乘上 $\lambda_i$）。$P$ 的欄獨立，所以可逆，兩邊右乘 $P^{-1}$：

$$A=PDP^{-1}$$

**$P$ 的第幾欄對應 $D$ 的第幾個特徵值，順序要一致**。

**為什麼叫「對角化」**：這就是 [4.4](#u4-4) 的換基底。用特徵向量當基底，$A$ 做的事只是「沿著每個特徵向量的方向，各自拉長 $\lambda_i$ 倍」，所以在這組基底下的矩陣是對角矩陣 $D$。

**好處**：算次方時，中間的 $P^{-1}P=I$ 會消掉：

$$A^2=PD\underbrace{P^{-1}P}_{I}DP^{-1}=PD^2P^{-1}$$

同理 $A^n=PD^nP^{-1}$，而 $D^n$ 只要把對角線各自 $n$ 次方。

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 14 集「特徵向量與特徵值」，用動畫看「方向不變」是什麼意思，最後講為什麼用特徵向量當基底能算 $A^n$；第 15 集講 2×2 特徵值的快速算法。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [Eigenvalues and Eigenvectors](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/05%3A_Eigenvalues_and_Eigenvectors/5.01%3A_Eigenvalues_and_Eigenvectors)（LibreTexts 版）有很多「哪個向量方向不變」的互動圖；[Diagonalization](https://textbooks.math.gatech.edu/ila/diagonalization.html) 一節講 5.2 的「能不能對角化」。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 21 講 Eigenvalues and Eigenvectors](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/)、[第 22 講 Diagonalization and Powers of A](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-22-diagonalization-and-powers-of-a/)，第 22 講正好是 5.3 的 $A^n$。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 求 $\begin{bmatrix}4&1\\2&3\end{bmatrix}$ 的特徵值和特徵向量。

??? quiz "看答案"
    **特徵值**：$\operatorname{tr}=7$、$\det=12-2=10$，特徵方程式 $\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)=0$。

    **特徵向量**：

    - $\lambda=2$：$A-2I=\begin{bmatrix}2&1\\2&1\end{bmatrix}$，$2v_1+v_2=0$，$\mathbf v={(1,-2)}$。
    - $\lambda=5$：$A-5I=\begin{bmatrix}-1&1\\2&-2\end{bmatrix}$，$-v_1+v_2=0$，$\mathbf v={(1,1)}$。

    **驗算**：$2+5=7=\operatorname{tr}$ ✓，$2\cdot5=10=\det$ ✓；$A{(1,1)}={(5,5)}$ ✓。

**T-2.** $\begin{bmatrix}3&5&-1\\0&-2&7\\0&0&4\end{bmatrix}$ 的特徵值？

??? quiz "看答案"
    上三角，直接讀對角線：$3,-2,4$。理由：$A-\lambda I$ 還是上三角，行列式是對角線相乘 $(3-\lambda)(-2-\lambda)(4-\lambda)$。

### 5.1 求特徵值與特徵向量（3×3） {#u5-1}

**步驟模板**

1. 用 trace、主子式和、行列式寫出特徵多項式（或挑 0 多的列、欄展開 $\det(A-\lambda I)$）。
2. **因式分解**：試常數項的因數 $\pm1,\pm2,\dots$，找到一個根 $r$ 以後，用綜合除法除以 $(\lambda-r)$，降成二次式。
3. 每個 $\lambda$ 解 $(A-\lambda I)\mathbf v=\mathbf 0$。
4. **3×3 的捷徑**：$A-\lambda I$ 的 rank 是 2 時，任取兩個**不成比例**的列做外積，就是特徵向量。理由：外積和這兩列都垂直，所以乘上去兩列都得 0；第三列是前兩列的組合，也得 0。
5. **驗算**：特徵值的和 ＝ trace、積 ＝ 行列式；特徵向量代回 $A\mathbf v=\lambda\mathbf v$，至少驗一個分量。

!!! example "中山乙組 106 Q3（18%）"
    <div class="en-q" markdown="1">

    3\. (18%) The matrix is $A=\begin{bmatrix}2&1&2\\2&2&-2\\3&1&1\end{bmatrix}$

    3.1 (3%) Find the characteristic polynomial.

    3.2 (6%) Find the eigenvalues,

    3.3 (9%) And Find the associated eigenvectors.

    </div>

    **這題在問什麼**　標準的三步驟：特徵多項式 → 特徵值 → 每個特徵值對應的特徵向量（associated eigenvectors）。

    **怎麼解**　照步驟模板。這個矩陣沒有很多 0，用 trace、主子式、行列式組出特徵多項式最快。

    **詳解 3.1**　$\operatorname{tr}A=2+2+1=5$。主子式：

    - $M_{11}=\begin{vmatrix}2&-2\\1&1\end{vmatrix}=4$（刪第 1 列第 1 欄）
    - $M_{22}=\begin{vmatrix}2&2\\3&1\end{vmatrix}=-4$
    - $M_{33}=\begin{vmatrix}2&1\\2&2\end{vmatrix}=2$

    和是 $2$。行列式沿第 1 列展開：$\det A=2(2+2)-1(2+6)+2(2-6)=-8$。

    $$\det(\lambda I-A)=\lambda^3-5\lambda^2+2\lambda+8$$

    **詳解 3.2**　常數項 8 的因數試 $\lambda=-1$：$-1-5-2+8=0$，是根。用綜合除法除以 $(\lambda+1)$：

    | | $\lambda^3$ | $\lambda^2$ | $\lambda$ | 常數 |
    |---|---|---|---|---|
    | 係數 | 1 | $-5$ | 2 | 8 |
    | 乘 $-1$ 往右加 | | $-1$ | 6 | $-8$ |
    | 結果 | 1 | $-6$ | 8 | 0 |

    商是 $\lambda^2-6\lambda+8=(\lambda-2)(\lambda-4)$，所以

    $$\lambda=-1,\ 2,\ 4$$

    **詳解 3.3**（用外積捷徑）

    - $\lambda=4$：$A-4I=\begin{bmatrix}-2&1&2\\2&-2&-2\\3&1&-3\end{bmatrix}$，前兩列外積 ${(2,0,2)}$，取 $\mathbf v={(1,0,1)}$。
    - $\lambda=2$：$A-2I=\begin{bmatrix}0&1&2\\2&0&-2\\3&1&-1\end{bmatrix}$，前兩列外積 ${(-2,4,-2)}$，取 $\mathbf v={(1,-2,1)}$。
    - $\lambda=-1$：$A+I=\begin{bmatrix}3&1&2\\2&3&-2\\3&1&2\end{bmatrix}$，第 1、3 列一樣，改用第 1、2 列：外積 ${(-8,10,7)}$。

!!! example "中山乙組 113 Q1（15%）"
    <div class="en-q" markdown="1">

    1\.(15%) Let $A$ denote the matrix. Find the eigenvalues for $A$.

    $$A=\begin{bmatrix}1&0&-2\\0&5&0\\-2&0&4\end{bmatrix}$$

    </div>

    **這題在問什麼**　只要特徵值，不用特徵向量。

    **怎麼解**　第 2 列只有中間一個數不是 0，沿第 2 列展開 $\det(A-\lambda I)$，一次就分解出一個因式。

    **詳解**

    $$\det(A-\lambda I)=(5-\lambda)\begin{vmatrix}1-\lambda&-2\\-2&4-\lambda\end{vmatrix}$$

    2×2 的部分：$(1-\lambda)(4-\lambda)-4=\lambda^2-5\lambda=\lambda(\lambda-5)$。所以 $\det(A-\lambda I)=-\lambda(\lambda-5)^2$，特徵值 $0,5,5$。

!!! example "中山乙組 110 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. (15%) Consider the matrix

    $$A=\begin{bmatrix}3&0&0\\0&2&1\\0&1&2\end{bmatrix}$$

    2.1 (10%) Find the characteristic polynomial of $A$.

    2.2 (5%) Find the eigenvalues for $A$.

    </div>

    **這題在問什麼**　特徵多項式和特徵值，配分大部分在 2.1，所以展開過程要寫清楚。

    **怎麼解**　第 1 列只有一個非零的數，沿第 1 列展開。

    **詳解**

    $$\det(A-\lambda I)=(3-\lambda)\big[(2-\lambda)^2-1\big]$$

    $$=(3-\lambda)(\lambda-1)(\lambda-3)$$

    特徵多項式寫成 $\det(\lambda I-A)=(\lambda-3)^2(\lambda-1)$。兩種寫法差一個負號（3×3 時 $\det(A-\lambda I)=-\det(\lambda I-A)$），都算對，**寫清楚你用的是哪一個**。特徵值 $3,3,1$。

#### 換你試試

<div class="exq" markdown="1">

**T-1.**（中山乙組 105 Q1 的 1.2、1.3，8%）A、B 兩個槽各裝鹽水（200、300 加侖），兩條管子每分鐘各把 20 加侖從 A 抽到 B、從 B 抽到 A。槽裡鹽的量 $x(t)$、$y(t)$ 滿足 $\mathbf x'=A\mathbf x$，

$$A=\begin{bmatrix}-\frac1{10}&\frac1{15}\\\frac1{10}&-\frac1{15}\end{bmatrix}$$

這是 1.1 的答案（推法在答案裡）。求 $A$ 的特徵多項式、特徵值和特徵向量。

<div class="en-q" markdown="1">

1\. (24%) Suppose that we have a system (showing in Figure 1) consisting of two interconnected tanks, each containing a brine solution. Tank A contains $x(t)$ pounds of salt in 200 gallons of brine, and tank B contains $y(t)$ pounds of salt in 300 gallons of brine. The mixture in each tank is kept uniform by constant stirring. When $t = 0$, brine is pumped from tank A to tanks B at 20 gallons/minute and from tank B to tank A at 20 gallons/minute. If $x(0) = 10$ and $y(0) = 40$.

<div class="dim" markdown="1">

1.1 (4%) Please find the system of the differential equation in matrix form.

</div>

1.2 (4%) Please find the characteristic polynomial of the coefficient matrix from 1.1.

1.3 (4%) Please find the eigenvalues and associated eigenvectors from 1.1 and 1.2.

<div class="dim" markdown="1">

1.4 (4%) Please find the general solution in matrix form.

1.5 (8%) Please find the amount of salt in each tank at time t.

</div>

</div>

</div>

??? quiz "看答案"
    **1.1 的 $A$ 怎麼來**（了解就好）：A 槽的濃度是每加侖 $\frac x{200}$ 磅，每分鐘流出 20 加侖，帶走 ${20\cdot\frac x{200}=\frac x{10}}$ 磅；從 B 流進來 ${20\cdot\frac y{300}=\frac y{15}}$ 磅。所以 ${x'=-\frac x{10}+\frac y{15}}$。B 槽剛好相反：${y'=\frac x{10}-\frac y{15}}$。

    **1.2**　$\operatorname{tr}A=-\frac1{10}-\frac1{15}=-\frac16$，$\det A=\frac1{150}-\frac1{150}=0$。特徵多項式 ${\lambda^2+\frac16\lambda=\lambda\big(\lambda+\frac16\big)}$。

    **1.3**　特徵值 $\lambda=0,\ -\frac16$。

    - $\lambda=0$：$-\frac x{10}+\frac y{15}=0$，乘 30 得 $-3x+2y=0$，$\mathbf v={(2,3)}$。
    - $\lambda=-\frac16$：$\big(-\frac1{10}+\frac16\big)x+\frac1{15}y=0$，也就是 $\frac1{15}x+\frac1{15}y=0$，$\mathbf v={(1,-1)}$。

    **驗算**：

    $$A\begin{bmatrix}1\\-1\end{bmatrix}=\begin{bmatrix}-\frac1{10}-\frac1{15}\\\frac1{10}+\frac1{15}\end{bmatrix}=\begin{bmatrix}-\frac16\\\frac16\end{bmatrix}$$

    正好是 $-\frac16{(1,-1)}$ ✓。

    **分數太多時，先把整個矩陣乘 30**：$30A$ 的特徵值是 $A$ 的 30 倍，特徵向量一樣。

    1.4、1.5（淡色）是微分方程，甲組不考。有興趣的話：解是 $\mathbf x(t)=c_1{(2,3)}+c_2e^{-t/6}{(1,-1)}$，代 $x(0)=10$、$y(0)=40$ 得 $x=20-10e^{-t/6}$、$y=30+10e^{-t/6}$。時間夠久，鹽照容量 200 : 300 分配成 20 : 30，正好是特徵值 0 的特徵向量 ${(2,3)}$ 的方向。

**T-2.** 求 $\begin{bmatrix}1&2&0\\2&1&0\\0&0&3\end{bmatrix}$ 的特徵值和特徵向量。

??? quiz "看答案"
    **特徵值**：沿第 3 列展開，$(3-\lambda)[(1-\lambda)^2-4]=(3-\lambda)(\lambda-3)(\lambda+1)$，特徵值 $3,3,-1$。

    **特徵向量**：

    - $\lambda=3$：$A-3I=\begin{bmatrix}-2&2&0\\2&-2&0\\0&0&0\end{bmatrix}$，只剩 $x_1=x_2$，$x_3$ 自由：${(1,1,0)}$、${(0,0,1)}$。二重根，有 2 個獨立的特徵向量。
    - $\lambda=-1$：$A+I=\begin{bmatrix}2&2&0\\2&2&0\\0&0&4\end{bmatrix}$，$x_1=-x_2$、$x_3=0$：${(1,-1,0)}$。

    **驗算**：$3+3-1=5=\operatorname{tr}$ ✓。

### 5.2 能不能對角化 {#u5-2}

$n\times n$ 的 $A$ 可以對角化 ⟺ 有 $n$ 個線性獨立的特徵向量 ⟺ **每個特徵值的幾何重數等於代數重數**。

- **代數重數**：$\lambda$ 是特徵多項式的幾重根。
- **幾何重數**：$\lambda$ 有幾個獨立的特徵向量，也就是 $\dim N(A-\lambda I)=n-\operatorname{rank}(A-\lambda I)$（[3.4](#u3-4) 的 rank–nullity）。
- 一定有 1 $\le$ 幾何重數 $\le$ 代數重數。

**為什麼重根會出問題**：特徵向量不夠多，就湊不出 $n$ 欄的可逆矩陣 $P$。最典型的例子是推移（shear）$\begin{bmatrix}1&1\\0&1\end{bmatrix}$：特徵值 1、1，但只有 $x$ 軸方向不變（3Blue1Brown 第 14 集的例子），只有一個特徵方向，不能對角化。

**判斷流程**

1. 特徵值**全部不同** → 一定可以對角化，不用再檢查。
2. 有重根 → 只檢查重根：算 $\operatorname{rank}(A-\lambda I)$，看 $n-\operatorname{rank}$ 是否等於重數。
3. 實對稱矩陣 → 一定可以對角化（[單元 7](#u7-0)）。

!!! example "中山乙組 108 Q2（10%）"
    <div class="en-q" markdown="1">

    I\. All the following questions are multiple-choice questions.

    2\. (10%) Please determine which the following matrix is a diagonal matrix.

    (A) $\begin{bmatrix}4&6&-2\\-1&-1&1\\0&0&1\end{bmatrix}$; (B) $\begin{bmatrix}4&6&-2\\-1&-1&1\\0&0&3\end{bmatrix}$; (C) $\begin{bmatrix}2&0&0\\1&2&0\\0&0&-1\end{bmatrix}$;(D) $\begin{bmatrix}-1&-3&-9\\0&5&18\\0&-2&-7\end{bmatrix}$

    </div>

    **這題在問什麼**　選擇題。字面上問「哪一個是 diagonal matrix（對角矩陣）」，但四個都明顯不是對角矩陣，題目的意思是 **diagonalizable**（可以對角化）。

    **怎麼解**　照判斷流程：先求特徵值；全部不同就可以；有重根就算 $\operatorname{rank}(A-\lambda I)$。(A)、(B) 的第 3 列是 ${(0,0,\ast)}$，沿第 3 列展開，特徵值是右下角那個數加上左上 2×2 的特徵值。

    **詳解**　(A)、(B) 的左上 2×2 $\begin{bmatrix}4&6\\-1&-1\end{bmatrix}$：$\operatorname{tr}=3$、$\det=-4+6=2$，特徵值是 $\lambda^2-3\lambda+2=0$ 的根 $1,2$。

    - (A)：特徵值 $1,2,1$，1 是二重根。$A-I=\begin{bmatrix}3&6&-2\\-1&-2&1\\0&0&0\end{bmatrix}$ 前兩列不成比例，rank 2，幾何重數 $3-2=1<2$，**不行**。
    - (B)：特徵值 $1,2,3$ 全部不同，**可以**。
    - (C)：下三角，特徵值 $2,2,-1$。$C-2I=\begin{bmatrix}0&0&0\\1&0&0\\0&0&-3\end{bmatrix}$ rank 2，幾何重數 1，**不行**。
    - (D)：第 1 欄只有 $-1$，特徵值是 $-1$ 和 $\begin{bmatrix}5&18\\-2&-7\end{bmatrix}$ 的特徵值（${\lambda^2+2\lambda+1=0}$，$-1,-1$），三重根 $-1$。$D+I$ 每一列都是 ${(0,1,3)}$ 的倍數，rank 1，幾何重數 $2<3$，**不行**。

    答案 **(B)**。

!!! example "中山乙組 107 Q5（30%）"
    <div class="en-q" markdown="1">

    5\. (30%) Let matrix $A=\begin{bmatrix}3&1&1\\2&4&2\\-1&-1&1\end{bmatrix}$.

    5.1 (10%) Please find the eigenvalues and the corresponding eigenvector of the matrix $A$.

    5.2 (10%) Find matrix $P$ that makes matrix $A$ diagonal.

    5.3 (10%) Are the $A^T$ and $A^{-1}$ both dragonized as well? If yes, please prove your reason.

    </div>

    **這題在問什麼**　5.1 特徵值和特徵向量；5.2 找讓 $A$ 對角化的 $P$（寫出 $P^{-1}AP=D$）；5.3「dragonized」是 diagonalized 的錯字，問 $A^T$ 和 $A^{-1}$ 是不是也能對角化，能的話要證明。

    **怎麼解**　5.1 照步驟模板；有重根，要檢查幾何重數夠不夠，5.2 才做得出來。5.3 從 $A=PDP^{-1}$ 出發，對兩邊取轉置、取反矩陣。

    **詳解 5.1**　$\operatorname{tr}A=8$；主子式 ${M_{11}=4+2=6}$、${M_{22}=3+1=4}$、${M_{33}=12-2=10}$，和 20；$\det A=16$：

    $$\lambda^3-8\lambda^2+20\lambda-16$$

    $$=(\lambda-2)^2(\lambda-4)$$

    （試 $\lambda=2$：$8-32+40-16=0$，綜合除法得 $\lambda^2-6\lambda+8$。）

    - $\lambda=2$（二重根）：$A-2I=\begin{bmatrix}1&1&1\\2&2&2\\-1&-1&-1\end{bmatrix}$，rank 1，只剩 ${x_1+x_2+x_3=0}$：${(-1,1,0)}$、${(-1,0,1)}$。**幾何重數 2 ＝ 代數重數**。
    - $\lambda=4$：$A-4I=\begin{bmatrix}-1&1&1\\2&0&2\\-1&-1&-3\end{bmatrix}$，前兩列外積 ${(2,4,-2)}$，取 ${(1,2,-1)}$。

    **詳解 5.2**　特徵向量排成欄，特徵值照同樣順序放進 $D$：

    $$P=\begin{bmatrix}-1&-1&1\\1&0&2\\0&1&-1\end{bmatrix},\quad D=\begin{bmatrix}2&0&0\\0&2&0\\0&0&4\end{bmatrix}$$

    滿足 $P^{-1}AP=D$。

    **詳解 5.3　都可以。**

    - $A^T$：$A=PDP^{-1}$ 兩邊轉置，$A^T=(P^{-1})^TD^TP^T=(P^T)^{-1}DP^T$（$D$ 是對角矩陣，$D^T=D$）。令 $Q=(P^T)^{-1}$，就是 $A^T=QDQ^{-1}$。
    - $A^{-1}$：特徵值沒有 0，所以 $A$ 可逆。$A^{-1}=(PDP^{-1})^{-1}=PD^{-1}P^{-1}$，$D^{-1}=\operatorname{diag}{(\frac12,\frac12,\frac14)}$ 也是對角矩陣。

#### 換你試試

**T-1.** $\begin{bmatrix}5&1\\0&5\end{bmatrix}$ 可以對角化嗎？

??? quiz "看答案"
    **不行**。上三角，特徵值 5、5（二重根）。$A-5I=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ rank 1，幾何重數 $2-1=1<2$，只有 1 個獨立特徵向量 ${(1,0)}$。這是最典型的「不能對角化」例子：它是推移再放大 5 倍。

### 5.3 用對角化算 $A^n$ 和 $f(A)$ {#u5-3}

**步驟模板：算 $A^n$**

1. 對角化 $A=PDP^{-1}$。
2. $A^n=PD^nP^{-1}$。題目說「不用算 $P^{-1}$」時，寫到 $P\operatorname{diag}{(\lambda_1^n,\dots)}P^{-1}$ 就好。
3. **驗算**：把 $n=1$ 代進你的公式，應該得到 $A$。

**算 $f(A)$（$f$ 是多項式）**：$f(A)=Pf(D)P^{-1}$，$f(D)$ 是把對角線各自代進 $f$。另一個方法是 **Cayley–Hamilton 定理**：矩陣代進自己的特徵多項式會得到零矩陣。為什麼（可對角化的情形）：特徵多項式 $p$ 在每個特徵值都是 0，所以 ${p(A)=Pp(D)P^{-1}=P\,O\,P^{-1}=O}$。

!!! example "中山乙組 103 Q4（30%）＝ 中正 111 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (30%) Let matrix $A=\begin{bmatrix}0&0&-2\\1&2&1\\1&0&3\end{bmatrix}$.

    4.1 (10%) Find the eigenvalues and the corresponding eigenvectors of the matrix $A$.

    4.2\. (10%) Find matrix $P$ that makes matrix $A$ diagonal, that is, $D = P^{-1}AP$ where $D$ is a diagonal matrix.

    4.3 (10%) Find the n-th power of matrix $A$, that is, $A^n$. It is not necessary to explicitly compute $P^{-1}$.You can just express the result in terms of $P$ and $P^{-1}$.

    </div>

    <div class="en-q" markdown="1">

    4\. (10%) Find $A^{13}$, where

    $$A=\begin{bmatrix}0&0&-2\\1&2&1\\1&0&3\end{bmatrix}$$

    </div>

    **這題在問什麼**　兩校考同一個矩陣（它也是 Anton 課本對角化一節的例題，課本例題真的會重考）。中山（第一個原題）分三步：特徵值和特徵向量 → 對角化 → $A^n$，而且說 $A^n$ 可以留著 $P^{-1}$ 不算。中正（第二個原題）直接問 $A^{13}$，就要真的乘出來。

    **怎麼解**　照步驟模板。第 2 欄只有中間的 $2-\lambda$，沿第 2 欄展開最快。

    **詳解 4.1**

    $$\det(A-\lambda I)=(2-\lambda)\begin{vmatrix}-\lambda&-2\\1&3-\lambda\end{vmatrix}$$

    $$=(2-\lambda)(\lambda^2-3\lambda+2)=(2-\lambda)(\lambda-1)(\lambda-2)$$

    特徵值 $1,2,2$（2 是二重根）。

    - $\lambda=2$：$A-2I=\begin{bmatrix}-2&0&-2\\1&0&1\\1&0&1\end{bmatrix}$，只剩 $x_1+x_3=0$，$x_2$ 自由：${(0,1,0)}$、${(-1,0,1)}$。
    - $\lambda=1$：$A-I=\begin{bmatrix}-1&0&-2\\1&1&1\\1&0&2\end{bmatrix}$，$x_1=-2x_3$、$x_2=x_3$：${(-2,1,1)}$。

    **詳解 4.2**　二重根 2 有 2 個獨立的特徵向量，可以對角化：

    $$P=\begin{bmatrix}-2&0&-1\\1&1&0\\1&0&1\end{bmatrix},\quad D=\begin{bmatrix}1&0&0\\0&2&0\\0&0&2\end{bmatrix}$$

    **詳解 4.3**

    $$A^n=P\begin{bmatrix}1&0&0\\0&2^n&0\\0&0&2^n\end{bmatrix}P^{-1}$$

    中山這題說可以停在這裡。要乘開的話，$P^{-1}=\begin{bmatrix}-1&0&-1\\1&1&1\\1&0&2\end{bmatrix}$：

    $$A^n=\begin{bmatrix}2-2^n&0&2-2^{n+1}\\2^n-1&2^n&2^n-1\\2^n-1&0&2^{n+1}-1\end{bmatrix}$$

    **中正 111 Q4**：代 $n=13$，$2^{13}=8192$：

    $$A^{13}=\begin{bmatrix}-8190&0&-16382\\8191&8192&8191\\8191&0&16383\end{bmatrix}$$

!!! example "中正 114 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. (15%) Let $A=\begin{bmatrix}-1&7&-1\\0&1&0\\0&15&-2\end{bmatrix}$ and $P=\begin{bmatrix}1&1&1\\0&0&1\\1&0&5\end{bmatrix}$. Confirm that $P$ diagonalizes $A$, and then compute $A^{11}$.

    </div>

    **這題在問什麼**　題目已經給了 $P$。先確認「$P$ 真的能把 $A$ 對角化」（confirm），再算 $A^{11}$。

    **怎麼解**　確認不用先求 $P^{-1}$：直接檢查 $P$ 的每一欄是不是 $A$ 的特徵向量，再確認 $P$ 可逆（欄獨立）。然後 $A^{11}=PD^{11}P^{-1}$。

    **詳解（確認）**

    - $A{(1,0,1)}={(-1-1,\ 0,\ -2)}={(-2,0,-2)}=-2{(1,0,1)}$
    - $A{(1,0,0)}={(-1,0,0)}=-1{(1,0,0)}$
    - $A{(1,1,5)}={(-1+7-5,\ 1,\ 15-10)}={(1,1,5)}$

    三欄都是特徵向量（特徵值 $-2,-1,1$），$\det P=1\ne0$ 所以獨立，$P^{-1}AP=D=\operatorname{diag}{(-2,-1,1)}$。

    **詳解（$A^{11}$）**　$P^{-1}=\begin{bmatrix}0&-5&1\\1&4&-1\\0&1&0\end{bmatrix}$，$D^{11}=\operatorname{diag}{(-2048,-1,1)}$。先算 $PD^{11}$（$P$ 的每一欄乘上對應的特徵值的 11 次方）：

    $$PD^{11}=\begin{bmatrix}-2048&-1&1\\0&0&1\\-2048&0&5\end{bmatrix}$$

    再右乘 $P^{-1}$，得到 $A^{11}=PD^{11}P^{-1}$：

    $$A^{11}=\begin{bmatrix}-1&10237&-2047\\0&1&0\\0&10245&-2048\end{bmatrix}$$

!!! example "中山乙組 100 Q4（20%）"
    <div class="en-q" markdown="1">

    4\. (20%) Let $\mathbf B=\begin{bmatrix}3&2\\-1&0\end{bmatrix}$ and $f(x)=x^5-3x^4+4x^3-2x^2+6x-2$.

    4.1\. (10%) Find $f(\mathbf B)$.

    4.2\. (5%) Find the eigenvalues of $f(\mathbf B)$.

    4.3\. (5%) What is the determinant of $f(\mathbf B)$ (i.e., $|f(\mathbf B)|$)?

    </div>

    **這題在問什麼**　把矩陣 $B$ 代進 5 次多項式 $f$（$x^5$ 變成 $B^5$，常數 $-2$ 變成 $-2I$），再求 $f(B)$ 的特徵值和行列式。

    **怎麼解**　不要真的算 $B^5$。用 Cayley–Hamilton 把 $f(B)$ 降成一次式 $aB+bI$；特徵值用 5.6 的性質「$f(A)$ 的特徵值是 $f(\lambda)$」。

    **詳解 4.1**　$B$ 的特徵多項式 ${p(x)=x^2-3x+2=(x-1)(x-2)}$（$\operatorname{tr}=3$、$\det=2$），Cayley–Hamilton 說 $p(B)=O$。

    $f(x)$ 除以二次的 $p(x)$，餘式最多一次：${f(x)=q(x)p(x)+(ax+b)}$。代入 $B$，$q(B)p(B)=O$，剩下 $f(B)=aB+bI$。要找 $a$、$b$，代 $p$ 的兩個根（這時 $q(x)p(x)=0$）：

    $$f(1)=1-3+4-2+6-2=4$$

    $$f(2)=32-48+32-8+12-2=18$$

    所以 $a+b=4$、$2a+b=18$，相減得 $a=14$，$b=-10$：

    $$f(B)=14B-10I=\begin{bmatrix}32&28\\-14&-10\end{bmatrix}$$

    **詳解 4.2**　$B$ 的特徵值是 1、2，所以 $f(B)$ 的特徵值是 $f(1)=4$、$f(2)=18$。

    **詳解 4.3**　行列式是特徵值的乘積：$4\times18=72$。

#### 換你試試

**T-1.** 求 $\begin{bmatrix}2&1\\1&2\end{bmatrix}^n$。

??? quiz "看答案"
    5.0 算過：特徵值 3、1，特徵向量 ${(1,1)}$、${(1,-1)}$。$P=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$，$P^{-1}=\frac12\begin{bmatrix}1&1\\1&-1\end{bmatrix}$。

    $$A^n=P\begin{bmatrix}3^n&0\\0&1\end{bmatrix}P^{-1}$$

    $$=\frac12\begin{bmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{bmatrix}$$

    驗算 $n=1$：$\frac12\begin{bmatrix}4&2\\2&4\end{bmatrix}=A$ ✓。

**T-2.** 求 $\begin{bmatrix}4&1\\2&3\end{bmatrix}^n$（特徵值和特徵向量在 5.0 的 T-1 算過了）。

??? quiz "看答案"
    $P=\begin{bmatrix}1&1\\-2&1\end{bmatrix}$（$\lambda=2,5$），$\det P=3$，$P^{-1}=\frac13\begin{bmatrix}1&-1\\2&1\end{bmatrix}$。

    $$A^n=\frac13\begin{bmatrix}2^n+2\cdot5^n&-2^n+5^n\\-2\cdot2^n+2\cdot5^n&2\cdot2^n+5^n\end{bmatrix}$$

    驗算 $n=1$：$\frac13\begin{bmatrix}12&3\\6&9\end{bmatrix}=A$ ✓。

**T-3.** $B=\begin{bmatrix}3&2\\-1&0\end{bmatrix}$，用 Cayley–Hamilton 求 $B^4$。

??? quiz "看答案"
    $p(B)=B^2-3B+2I=O$，所以 $B^2=3B-2I$。一直用這條把次方降下來：

    $$B^4=(3B-2I)^2=9B^2-12B+4I$$

    $$=9(3B-2I)-12B+4I=15B-14I$$

    $$B^4=\begin{bmatrix}31&30\\-15&-14\end{bmatrix}$$

    **檢查**：特徵值 1、2 代進 $15x-14$ 得 1、16，正好是 $1^4$、$2^4$ ✓。

### 5.4 由特徵值、特徵向量反推矩陣 {#u5-4}

給了特徵值和特徵向量，直接算 $A=PDP^{-1}$。小技巧：**$PD$ 就是把 $P$ 的每一欄乘上對應的特徵值**，不用真的做矩陣乘法。

!!! example "中山乙組 115 Q4（15%）"
    <div class="en-q" markdown="1">

    B\. Linear algebra

    4\. (15%) Find matrix $A$ with eigenvalues $\lambda_1=-1$, $\lambda_2=0$, $\lambda_3=1$ with respective eigenvectors $s_1=\begin{bmatrix}1\\1\\0\end{bmatrix}$ , $s_2=\begin{bmatrix}0\\1\\0\end{bmatrix}$ , $s_3=\begin{bmatrix}0\\1\\1\end{bmatrix}$

    </div>

    **這題在問什麼**　已知三個特徵值和各自對應的特徵向量（respective：$\lambda_1$ 配 $s_1$、$\lambda_2$ 配 $s_2$、$\lambda_3$ 配 $s_3$），反推矩陣 $A$。

    **怎麼解**　$P=[s_1\ s_2\ s_3]$、$D=\operatorname{diag}{(-1,0,1)}$，$A=PDP^{-1}$。

    **詳解**　$P=\begin{bmatrix}1&0&0\\1&1&1\\0&0&1\end{bmatrix}$。

    $P^{-1}$：$[P\mid I]$ 做 $R_2-R_1$、$R_2-R_3$，得 $P^{-1}=\begin{bmatrix}1&0&0\\-1&1&-1\\0&0&1\end{bmatrix}$。

    $PD$：第 1 欄乘 $-1$、第 2 欄乘 0、第 3 欄乘 1，$PD=\begin{bmatrix}-1&0&0\\-1&0&1\\0&0&1\end{bmatrix}$。

    再右乘 $P^{-1}$：

    $$A=\begin{bmatrix}-1&0&0\\-1&0&1\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&0\\-1&1&-1\\0&0&1\end{bmatrix}$$

    $$=\begin{bmatrix}-1&0&0\\-1&0&1\\0&0&1\end{bmatrix}$$

    （這題剛好 $A=PD$：$P^{-1}$ 和 $I$ 只差在第 2 列，而 $PD$ 的第 2 欄全是 0，所以乘上 $P^{-1}$ 不會變。一般不會這樣，還是要乘。）

!!! example "中正 109 Q5（9%）"
    <div class="en-q" markdown="1">

    5\. Let $A$ be the 2x2 matrix with eigenvalues $\lambda_1 = 2$, and $\lambda_2 = -1$ for which $v_1=\begin{bmatrix}2\\-1\end{bmatrix}$ and $v_2=\begin{bmatrix}1\\-1\end{bmatrix}$ are corresponding eigenvectors .

    (a) (3%) Find $A$.

    (b) (2%) What are the eigenvalues of $(A+I)$?

    (c) (4%) Calculate $(A+I)^{100}$.

    </div>

    **這題在問什麼**　(a) 由特徵值、特徵向量反推 $A$；(b) $A+I$ 的特徵值；(c) $(A+I)$ 的 100 次方。

    **怎麼解**　(a) $A=PDP^{-1}$。(b) 用性質「$A+cI$ 的特徵值是 $\lambda+c$，特徵向量不變」（5.6）。(c) $A+I$ 和 $A$ 有一樣的 $P$，用 $P\,\operatorname{diag}{(3^{100},0)}\,P^{-1}$。

    **詳解 (a)**　$P=\begin{bmatrix}2&1\\-1&-1\end{bmatrix}$，$\det P=-2+1=-1$，$P^{-1}=\begin{bmatrix}1&1\\-1&-2\end{bmatrix}$。$PD$ 是第 1 欄乘 2、第 2 欄乘 $-1$：

    $$A=\begin{bmatrix}4&-1\\-2&1\end{bmatrix}\begin{bmatrix}1&1\\-1&-2\end{bmatrix}=\begin{bmatrix}5&6\\-3&-4\end{bmatrix}$$

    **詳解 (b)**　$(A+I)\mathbf v=A\mathbf v+\mathbf v=(\lambda+1)\mathbf v$，特徵值是 $2+1=3$、$-1+1=0$。

    **詳解 (c)**

    $$(A+I)^{100}=P\begin{bmatrix}3^{100}&0\\0&0\end{bmatrix}P^{-1}$$

    $$=3^{100}\begin{bmatrix}2\\-1\end{bmatrix}\begin{bmatrix}1&1\end{bmatrix}$$

    $$=3^{100}\begin{bmatrix}2&2\\-1&-1\end{bmatrix}$$

    第二個特徵值是 0，只剩第一項：$P$ 的第 1 欄乘上 $P^{-1}$ 的第 1 列，再乘 $3^{100}$。

#### 換你試試

**T-1.** 求 2×2 矩陣 $A$：特徵值 1、3，特徵向量 ${(1,0)}$、${(1,1)}$。

??? quiz "看答案"
    $P=\begin{bmatrix}1&1\\0&1\end{bmatrix}$，$P^{-1}=\begin{bmatrix}1&-1\\0&1\end{bmatrix}$，$PD=\begin{bmatrix}1&3\\0&3\end{bmatrix}$（第 2 欄乘 3）。

    $$A=PDP^{-1}=\begin{bmatrix}1&3\\0&3\end{bmatrix}\begin{bmatrix}1&-1\\0&1\end{bmatrix}$$

    $$=\begin{bmatrix}1&2\\0&3\end{bmatrix}$$

    驗算：$A{(1,1)}={(3,3)}$ ✓；上三角，對角線 1、3 就是特徵值 ✓。

### 5.5 馬可夫鏈：特徵值 1 的特徵向量是長期狀態 {#u5-5}

一台機器（或一個系統）有幾個狀態，每一步照固定的機率換狀態。把「現在在各狀態的機率」寫成向量 $\mathbf x_k$，下一步就是 $\mathbf x_{k+1}=A\mathbf x_k$，$A$ 叫**轉移矩陣**。走 $n$ 步就是 $\mathbf x_n=A^n\mathbf x_0$，又是 5.3 的 $A^n$。

- 轉移矩陣每一欄加起來是 1（從同一個狀態出發，總要去某個地方），所以 **1 一定是特徵值**。
- 其他特徵值的絕對值小於 1，$\lambda^n\to0$，最後只剩特徵值 1 那一項：**特徵值 1 的特徵向量（調成總和 1）就是長期的機率分布**（steady state）。

中山 102 Q4 的機器畫成圖是這樣：

<figure class="fig">
<svg viewBox="0 0 300 150" style="max-width:360px" role="img" aria-label="兩個狀態 S1、S2。S1 留在 S1 的機率 0.3，S1 到 S2 是 0.7；S2 到 S1 是 0.6，S2 留在 S2 是 0.4。">
<circle class="box" cx="92" cy="80" r="24"/>
<circle class="box" cx="208" cy="80" r="24"/>
<text x="92" y="85" text-anchor="middle">S1</text>
<text x="208" y="85" text-anchor="middle">S2</text>
<path class="arw-a" d="M112,66 Q150,38 181.6,61.3"/>
<path class="ah-a" d="M188,66 L177,64.1 L182.9,56 Z"/>
<path class="arw-b" d="M188,94 Q150,122 118.4,98.7"/>
<path class="ah-b" d="M112,94 L123,95.9 L117.1,104 Z"/>
<path class="arw" d="M72,67 C34,44 34,116 65.2,97.1"/>
<path class="ah" d="M72,93 L66,102.5 L60.9,93.9 Z"/>
<path class="arw" d="M228,67 C266,44 266,116 234.8,97.1"/>
<path class="ah" d="M228,93 L239.1,93.9 L234,102.5 Z"/>
<text x="150" y="42" class="ta" text-anchor="middle">0.7</text>
<text x="150" y="132" class="tb" text-anchor="middle">0.6</text>
<text x="38" y="85" text-anchor="end">0.3</text>
<text x="262" y="85">0.4</text>
</svg>
<figcaption>從同一個狀態出去的箭頭，機率加起來是 1：S1 是 0.3 + 0.7，S2 是 0.6 + 0.4。</figcaption>
</figure>

!!! example "中山乙組 102 Q4（25%）"
    <div class="en-q" markdown="1">

    4\. (25%) Eigen value and matrix diagonization

    A finite state machine (FSM) has two states: state S1 and state S2. Let Prob(S1→S2) denote the probability that the machine moves from state S1 to state S2 in a cycle. Assume that the state transition probabilities are fixed in every cycle: Prob(S1→S1)=0.3, Prob(S1→S2)=0.7, Prob(S2→S1)=0.6, Prob(S2→S2)=0.4. Initially, the FSM is in state S1 at cycle 0.

    (a) (5%) Give a matrix $\mathbf A$ representing the state transition probabilities.

    (b) (5%) At the end of the second cycle, what is the probability that the FSM is in state S1? What is the probability that the FSM is in state S2?

    (c) (15%) At the end of the 1000th cycle, what is the probability that the FSM is in state S1? What is the probability that the FSM is in state S2?

    (Hint: You need to convert $\mathbf A$ to a diagonal matrix)

    </div>

    **這題在問什麼**　一台有限狀態機（FSM）有兩個狀態 S1、S2，每個 cycle 照固定機率換狀態，例如 Prob(S1→S2)=0.7 是「現在在 S1，下一個 cycle 跑到 S2 的機率」。一開始（cycle 0）在 S1。(a) 寫出轉移矩陣；(b) 2 個 cycle 後在 S1、S2 的機率；(c) 1000 個 cycle 後的機率，提示要對角化。標題的 diagonization 是 diagonalization 的錯字。

    **怎麼解**　題目就是上面那張圖。(a) 第 $j$ 欄放「從狀態 $j$ 出發」的機率。(b) 乘兩次。(c) 對角化，把 $\mathbf x_0$ 拆成特徵向量的組合，每一項乘上 $\lambda^n$。

    **詳解 (a)**　第 1 欄是從 S1 出發（留在 S1 0.3、去 S2 0.7），第 2 欄是從 S2 出發：

    $$\mathbf A=\begin{bmatrix}0.3&0.6\\0.7&0.4\end{bmatrix}$$

    用 $\mathbf x_k$ 表示第 $k$ 個 cycle 結束時「在 S1 的機率、在 S2 的機率」，則 $\mathbf x_{k+1}=\mathbf A\mathbf x_k$。一開始在 S1，所以 $\mathbf x_0={(1,0)}$。

    **詳解 (b)**　$\mathbf x_1=\mathbf A\mathbf x_0={(0.3,\ 0.7)}$（就是第 1 欄），

    $$\mathbf x_2=\mathbf A\mathbf x_1=\begin{bmatrix}0.09+0.42\\0.21+0.28\end{bmatrix}=\begin{bmatrix}0.51\\0.49\end{bmatrix}$$

    在 S1 的機率 0.51、在 S2 的機率 0.49。

    **詳解 (c)**　特徵值：一個一定是 1，另一個是 $\operatorname{tr}\mathbf A-1=0.7-1=-0.3$。

    - $\lambda=1$：$\mathbf A-I=\begin{bmatrix}-0.7&0.6\\0.7&-0.6\end{bmatrix}$，$-0.7v_1+0.6v_2=0$，$\mathbf v={(6,7)}$。
    - $\lambda=-0.3$：$\mathbf A+0.3I=\begin{bmatrix}0.6&0.6\\0.7&0.7\end{bmatrix}$，$\mathbf v={(1,-1)}$。

    把 $\mathbf x_0$ 拆成特徵向量的組合：${(1,0)}=\frac1{13}{(6,7)}+\frac7{13}{(1,-1)}$。每乘一次 $\mathbf A$，第一項乘 1、第二項乘 $-0.3$：

    $$\mathbf x_n=\frac1{13}\begin{bmatrix}6\\7\end{bmatrix}+\frac7{13}(-0.3)^n\begin{bmatrix}1\\-1\end{bmatrix}$$

    $n=1000$：$(-0.3)^{1000}=0.3^{1000}$ 小到可以忽略，

    - $P(\text{S1})=\frac6{13}+\frac7{13}(0.3)^{1000}\approx\frac6{13}\approx0.4615$
    - $P(\text{S2})=\frac7{13}-\frac7{13}(0.3)^{1000}\approx\frac7{13}\approx0.5385$

    也就是特徵值 1 的特徵向量 ${(6,7)}$ 調成總和 1。

!!! trap "轉移矩陣有兩種寫法"
    有些書用「第 $i$ **列**是從狀態 $i$ 出發」（每一列加起來是 1），寫成 $\mathbf x_{k+1}^T=\mathbf x_k^TA$。兩種都對，**在答案上寫清楚你用哪一種**，算出來的機率一樣。

!!! read "還不懂？看別人怎麼講"
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [Stochastic Matrices](https://textbooks.math.gatech.edu/ila/stochastic-matrices.html)（[LibreTexts 版](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/05%3A_Eigenvalues_and_Eigenvectors/5.05%3A_Stochastic_Matrices)）講轉移矩陣（stochastic matrix）和長期狀態（steady state），算法和這題一樣。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 24 講 Markov Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24-markov-matrices-fourier-series/) 前半段。

### 5.6 特徵值性質總表 {#u5-6}

$A\mathbf v=\lambda\mathbf v$ 時：

| 矩陣 | 特徵值 | 特徵向量 |
|---|---|---|
| $A^k$ | $\lambda^k$ | 一樣 |
| ${A^{-1}}$（$A$ 可逆） | $1/\lambda$ | 一樣 |
| ${A+cI}$ | ${\lambda+c}$ | 一樣 |
| $cA$ | $c\lambda$ | 一樣 |
| $f(A)$（多項式） | $f(\lambda)$ | 一樣 |
| $A^T$ | 一樣 | **不一定一樣** |
| ${PAP^{-1}}$（相似） | 一樣 | $P\mathbf v$ |

每一行都可以自己推：例如 $A^2\mathbf v=A(\lambda\mathbf v)=\lambda A\mathbf v=\lambda^2\mathbf v$；$A\mathbf v=\lambda\mathbf v$ 兩邊乘 $A^{-1}$ 再除以 $\lambda$，得 ${A^{-1}\mathbf v=\frac1\lambda\mathbf v}$。${A^T-\lambda I=(A-\lambda I)^T}$，而轉置不改變行列式，所以 $A^T$ 和 $A$ 的特徵多項式一樣、特徵值一樣；但解出來的特徵向量不一定一樣。

另外：特徵值總和 $=\operatorname{tr}A$，乘積 $=\det A$；三角矩陣看對角線；實對稱矩陣的特徵值都是實數。

!!! example "中山乙組 109 #6–#10（各 2%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    II\. (10%) The four eigenvalue of a 4x4 matrix $A$ are 1, 1, 2, and 3. Please determine the correctness of the following descriptions.

    6\. (2%) The determinant of $A$ is 6.

    7\. (2%) The trace of $A$ is 7.

    8\. (2%) The rank($A-I$)=3, where $I$ is the 4x4 identity matrix.

    9\. (2%) The determinant of the adjoint matrix $A^+$ is 6.

    10\. (2%) The matrix $A$ is a simple matrix.

    </div>

    **這題在問什麼**　4×4 矩陣的四個特徵值是 1、1、2、3，判斷五個敘述對（A）或錯（B）。第 8 題問 $A-I$ 的 rank；第 9 題問「adjoint matrix」的行列式；第 10 題問 $A$ 是不是 simple matrix。

    **怎麼解**　6、7 用「積 ＝ 行列式、和 ＝ trace」。8 用幾何重數：$\operatorname{rank}(A-I)$ 等於 4 減掉 $\lambda=1$ 的幾何重數。9、10 要先確定名詞的定義。

    **詳解**

    | 敘述 | 答案 | 理由 |
    |---|---|---|
    | 6. ${\det A=6}$ | **對（A）** | ${1\cdot1\cdot2\cdot3=6}$ |
    | 7. ${\operatorname{tr}A=7}$ | **對（A）** | ${1+1+2+3=7}$ |
    | 8. ${\operatorname{rank}(A-I)=3}$ | **錯（B）** | 1 是二重根，幾何重數可能是 1 或 2，rank 可能是 3 或 2，**不能確定** |
    | 9. adjoint 矩陣 ${A^+}$ 的行列式是 6 | 看定義 | adjoint 指伴隨矩陣 $\operatorname{adj}A$（國內課本最常見的用法）：${\det=6^{4-1}=216}$，**錯**。指共軛轉置 $A^H$（物理寫成 $A^\dagger$）：${\det=\overline{6}=6}$，**對** |
    | 10. $A$ 是 simple matrix | **錯（B）** | simple 指可以對角化（也有書指特徵值全部相異）。有重根，兩種定義下都不能說一定成立 |

    第 9 題的符號不常見，兩種解讀都說得通。

!!! example "中山乙組 108 Q3（10%）"
    <div class="en-q" markdown="1">

    I\. All the following questions are multiple-choice questions.

    3\. (10%) Please select the right following description

    (A) $A=\begin{bmatrix}2&-3\\1&-1\end{bmatrix}$ and $B=\begin{bmatrix}0&-1\\1&1\end{bmatrix}$ have the same eigenvalues.

    (B) If matrix $A$ is diagonalizable, then the column of $A$ are linearly independent.

    (C) Every orthogonal set of $V$ must be linearly independent.

    (D) If $A$ is an orthogonal matrix, then $A$ is symmetric

    </div>

    **這題在問什麼**　選擇題，選出**正確**的敘述（the right description）。(A) 兩個矩陣特徵值是否相同；(B) 可對角化是否保證各欄獨立；(C) 正交集合（兩兩垂直的向量）是否一定線性獨立；(D) 正交矩陣是否一定對稱。

    **怎麼解**　2×2 的特徵值只看 trace 和行列式。其他三個是「一定」的敘述，舉一個反例就能推翻。

    **詳解**

    - **(A) 對**：兩個的 trace 都是 1、行列式都是 1（$-2+3$、$0+1$），特徵多項式都是 ${\lambda^2-\lambda+1}$，特徵值一樣。
    - (B) 錯：零矩陣已經是對角矩陣（當然可以對角化），但各欄都是 $\mathbf 0$，不獨立。
    - (C) 錯：正交集合可以含零向量，例如 $\{(1,0),{(0,0)}\}$ 兩兩內積是 0，但含 $\mathbf 0$ 就相依。要「**非零**向量」的正交集合才一定獨立（[6.0](#u6-0)）。
    - (D) 錯：旋轉 90° 的矩陣 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ 是正交矩陣，但不對稱。

    答案 **(A)**。

!!! example "中正 113 Q4（10 分）"
    <div class="en-q" markdown="1">

    4\. (10 points) Which of the following are the eigenvalues of $\mathbf A^7$ ? Note that there may be *multiple* answers to this question.

    $$\mathbf A=\begin{bmatrix}2&0&0&0\\3&-1&0&0\\8&7&0.5&0\\-1&9&6&0\end{bmatrix}$$

    (a) 1　(b) $-1$　(c) 2　(d) 64　(e) 128

    </div>

    **這題在問什麼**　複選題：$A^7$ 的特徵值有哪些。

    **怎麼解**　$A$ 是下三角，特徵值直接讀對角線；$A^7$ 的特徵值是 $\lambda^7$。不用真的算 $A^7$。

    **詳解**　$A$ 的特徵值 $2,-1,0.5,0$。$A^7$ 的特徵值是 $2^7=128$、$(-1)^7=-1$、$0.5^7=\frac1{128}$、$0$。選項裡有的是 $-1$ 和 128，答案 **(b)(e)**。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.**（中正 112 Q1(d)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(d) Let $A$ be a 3 x 3 matrix with eigenvalues $-1,2,4$. Which one of the following statemnts is incorrect?

</div>

1. $A$ is invertible.
2. $A$ is diagonalizable.
3. Trace of $A$ : tr($A$) = 7
4. det($A$) = $-8$

??? quiz "看解析"
    **C**（原題的 (3)）。$\operatorname{tr}A=-1+2+4=5$，不是 7。

    - (1) 對：沒有 0 特徵值，$\det A=-8\ne0$，可逆。
    - (2) 對：三個不同的特徵值，一定可以對角化（[5.2](#u5-2)）。
    - (4) 對：$(-1)\cdot2\cdot4=-8$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.**（中正 112 Q1(h)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(h) Let $A$ be a 3 x 3 matrix with eigenvalues : 2, 3, 4 which one of the following statements is incorrect?

</div>

1. $A^{-1}$ has eigenvalues 1/2, 1/3, 1/4.
2. $A^2$ has eigenvalues 4, 9, 16.
3. $A^T$ has eigenvalues 2, 3, 4.
4. $A + 5I$ has eigenvalues 2, 3, 4.

??? quiz "看解析"
    **D**（原題的 (4)）。$A+5I$ 的特徵值是每個加 5：7、8、9。其他三個照 5.6 的表都對：$A^{-1}$ 取倒數、$A^2$ 取平方、$A^T$ 不變。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 下面哪一個**一定對**？

1. 可以對角化的矩陣一定可逆
2. $n\times n$ 矩陣有 $n$ 個不同的特徵值，就一定可以對角化
3. 可逆矩陣一定可以對角化
4. $A$ 和 $A^T$ 有相同的特徵向量

??? quiz "看解析"
    **B**。(A) 反例：零矩陣、$\operatorname{diag}{(1,0)}$。(C) 反例：$\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 可逆但不能對角化。(D) 特徵值一樣，特徵向量不一定一樣。「可逆」和「可對角化」是兩件不相干的事，是非題很愛混在一起考。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** $A$ 是 3×3，$\lambda=2$ 是特徵多項式的二重根，$\operatorname{rank}(A-2I)=2$。下面哪一個對？

1. $A$ 不能對角化
2. $A$ 可以對角化
3. $\lambda=2$ 有 2 個獨立的特徵向量
4. 資訊不夠，無法判斷能不能對角化

??? quiz "看解析"
    **A**。幾何重數 $=3-\operatorname{rank}(A-2I)=3-2=1$，小於代數重數 2，所以不能對角化。

</div>

## 單元 6：內積、正交、投影、最小平方 {#u6}

!!! key "一句話重點"
    內積算長度和角度；**投影**是這個單元的核心：投影公式、Gram–Schmidt、最小平方，全部都是「扣掉在某個方向上的分量，剩下的就垂直」。中正幾乎每年考；中山考過夾角、平面、QR 分解、最小平方。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| inner product／dot product | 內積 | find the *Inner Product* and *norms* of $f(x)$ and $g(x)$（中山 100） |
| norm | 長度（範數） | 同上 |
| orthogonal | 垂直（正交） | Find a vector that is orthogonal to both $\mathbf u$ and $\mathbf v$.（中正 111） |
| orthonormal basis | 單位正交基底：兩兩垂直、長度都是 1 | Find an orthonormal basis of $P$.（中正 110） |
| orthogonal complement | 正交補空間 $W^\perp$ | Let $W^\perp$ be the orthogonal complement of $W$.（中正 108） |
| vector component of $\mathbf u$ along $\mathbf a$ | $\mathbf u$ 沿著 $\mathbf a$ 的分量，就是投影 | Find the vector component of $\mathbf u$ along $\mathbf a$.（中正 108） |
| projection | 投影 | Find the projection of $\mathbf v$ to $W^\perp$.（中正 108） |
| cross product | 外積 | the cross product of two vectors ... is another vector that is orthogonal to the two vectors（中山 103） |
| Gram-Schmidt process | Gram–Schmidt 正交化 | Apply the Gram-Schmidt process to transform the standard basis ...（中正 111） |
| least square solution／line | 最小平方解／最小平方直線 | Find a least square solution to $A\mathbf x=\mathbf b$（中山 112） |
| normal system／consistent | 正規方程式／有解 | The normal system $A^TA\mathbf x=A^T\mathbf b$ is always consistent.（中正 112） |
| prove or disprove | 是就證明，不是就舉反例 | provide or disprove that it is an inner product（中正 115，provide 是 prove 的筆誤） |

### 6.0 觀念課：長度、角度、垂直 {#u6-0}

#### 內積：對應相乘再相加

$$\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+\cdots+u_nv_n$$

例：${(1,2,2)}\cdot{(2,0,-1)}=2+0-2=0$。結果是**一個數**，不是向量。

內積有幾何意義：$\mathbf u\cdot\mathbf v=\|\mathbf u\|\,\|\mathbf v\|\cos\theta$（$\theta$ 是兩個向量的夾角）。所以看內積的正負號，就知道夾角：

- 正：夾角小於 90°，大致同方向。
- 0：剛好 90°，**垂直**（也叫**正交**，orthogonal）。
- 負：夾角大於 90°，大致反方向。

這個單元會一直用到的三個公式都從這裡來：

- **長度**：$\|\mathbf v\|=\sqrt{\mathbf v\cdot\mathbf v}$（自己和自己的夾角是 0，$\cos0=1$）。例如 $\|{(1,2,2)}\|=\sqrt{1+4+4}=3$。
- **角度**：$\cos\theta=\dfrac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\,\|\mathbf v\|}$。因為 $|\cos\theta|\le1$，一定有 $|\mathbf u\cdot\mathbf v|\le\|\mathbf u\|\,\|\mathbf v\|$（Cauchy–Schwarz 不等式），可以拿來檢查算出來的 $\cos\theta$ 有沒有超過 1。
- **單位向量**：長度 1 的向量。把 $\mathbf v$ 除以自己的長度叫**正規化**（normalize），例如 $\frac13{(1,2,2)}$ 的長度是 1。

#### 投影：一個向量在另一個方向上的影子

想像光線垂直照向 $\mathbf a$ 所在的直線，$\mathbf u$ 落在這條直線上的影子，就是 $\mathbf u$ 在 $\mathbf a$ 上的**投影**。

<figure class="fig">
<svg viewBox="0 0 300 230" style="max-width:360px" role="img" aria-label="u=(2,4) 拆成沿著 a=(6,2) 的投影 (3,1) 和垂直 a 的分量 (-1,3)。垂直分量從投影的終點畫到 u 的終點，和 a 成直角。">
<path class="ax" d="M8,196 H292 M40,226 V8"/>
<path class="dash" d="M13,205 L283,115"/>
<path class="arw-b" d="M40,196 L212.4,138.5"/>
<path class="ah-b" d="M220,136 L212.1,143.9 L208.9,134.4 Z"/>
<path class="arw-a" d="M40,196 L122.4,168.5"/>
<path class="ah-a" d="M130,166 L122.1,173.9 L118.9,164.4 Z"/>
<path class="arw" d="M40,196 L96.4,83.2"/>
<path class="ah" d="M100,76 L100,87.2 L91.1,82.7 Z"/>
<path class="arw-c" d="M130,166 L102.5,83.6"/>
<path class="ah-c" d="M100,76 L107.9,83.9 L98.4,87.1 Z"/>
<path class="ax" d="M138.5,163.2 L135.7,154.6 L127.2,157.5"/>
<text x="222" y="160" class="tb" text-anchor="middle">a = (6, 2)</text>
<text x="92" y="74" text-anchor="end">u = (2, 4)</text>
<text x="136" y="190" class="ta">投影 (3, 1)</text>
<text x="127" y="123" class="tc">垂直分量 (−1, 3)</text>
</svg>
<figcaption>把 u = (2, 4) 拆成兩塊：紅色是沿著 a（藍色）方向的分量，也就是投影 (3, 1)；綠色是垂直 a 的分量 (−1, 3)。紅色接著綠色剛好走到 u，綠色和 a 成直角。</figcaption>
</figure>

**公式怎麼來**：投影在 $\mathbf a$ 的直線上，所以是 $c\,\mathbf a$（$c$ 是一個數）。剩下的部分 $\mathbf u-c\,\mathbf a$ 要和 $\mathbf a$ 垂直：

$$(\mathbf u-c\,\mathbf a)\cdot\mathbf a=0$$

$$\mathbf u\cdot\mathbf a-c\,(\mathbf a\cdot\mathbf a)=0,\quad c=\frac{\mathbf u\cdot\mathbf a}{\mathbf a\cdot\mathbf a}$$

所以

$$\operatorname{proj}_{\mathbf a}\mathbf u=\frac{\mathbf u\cdot\mathbf a}{\mathbf a\cdot\mathbf a}\,\mathbf a$$

$\mathbf u$ 拆成兩塊：**沿著 $\mathbf a$ 的分量** $\operatorname{proj}_{\mathbf a}\mathbf u$，加上**垂直 $\mathbf a$ 的分量** $\mathbf u-\operatorname{proj}_{\mathbf a}\mathbf u$。

**圖上的例子**：$\mathbf u={(2,4)}$、$\mathbf a={(6,2)}$。$\mathbf u\cdot\mathbf a=12+8=20$，$\mathbf a\cdot\mathbf a=36+4=40$，$c=\frac{20}{40}=\frac12$。

- 投影：$\frac12{(6,2)}={(3,1)}$
- 垂直分量：${(2,4)}-{(3,1)}={(-1,3)}$
- **驗算**：${(-1,3)}\cdot{(6,2)}=-6+6=0$ ✓。垂直分量和 $\mathbf a$ 的內積一定要是 0，每次都驗。

分母是 $\mathbf a\cdot\mathbf a$（長度的平方），不是 $\|\mathbf a\|$。這樣寫不會出現根號。

#### 外積（只有 $\mathbb R^3$）

$\mathbf u\times\mathbf v$ 是一個**向量**，而且**同時垂直** $\mathbf u$ 和 $\mathbf v$。

**怎麼算**：把 $\mathbf u$、$\mathbf v$ 上下排成兩列：

$$\begin{bmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\end{bmatrix}$$

- 第 1 個分量：遮住第 1 欄，算剩下的 2×2 行列式 $u_2v_3-u_3v_2$。
- 第 2 個分量：遮住第 2 欄，算 $u_1v_3-u_3v_1$，**再變號**。
- 第 3 個分量：遮住第 3 欄，算 $u_1v_2-u_2v_1$。

這就是把 $\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}$ 沿第 1 列展開，第 2 項的正負號是負的（[2.3](#u2-3) 的棋盤正負號）。

例：${(1,2,3)}\times{(4,5,6)}$。遮第 1 欄 $2\cdot6-3\cdot5=-3$；遮第 2 欄 $1\cdot6-3\cdot4=-6$，變號得 $6$；遮第 3 欄 $1\cdot5-2\cdot4=-3$。答案 ${(-3,6,-3)}$。驗算：${(-3,6,-3)}\cdot{(1,2,3)}=-3+12-9=0$ ✓。

**性質**

- 同時垂直 $\mathbf u$ 和 $\mathbf v$：拿來找平面的法向量、找垂直兩個向量的向量、找 3×3 的特徵向量（[5.1](#u5-1)）。
- 長度 ＝ $\mathbf u$、$\mathbf v$ 圍成的平行四邊形面積。
- $\mathbf v\times\mathbf u=-\mathbf u\times\mathbf v$（順序換了變號），$\mathbf u\times\mathbf u=\mathbf 0$。
- **三重積** $\mathbf u\cdot(\mathbf v\times\mathbf w)=\det[\mathbf u\ \mathbf v\ \mathbf w]$（三個向量排成 3×3 行列式），絕對值是平行六面體的體積。交換任兩個向量會變號，因為行列式交換兩列變號。

#### 平面方程式

平面由一個點 $P_0$ 和一個**法向量** $\mathbf n={(a,b,c)}$（垂直平面的方向）決定。平面上任何一點 $X={(x,y,z)}$，$X-P_0$ 都躺在平面上，所以和 $\mathbf n$ 垂直：

$$\mathbf n\cdot(X-P_0)=0$$

展開就是

$$ax+by+cz=\mathbf n\cdot P_0$$

給三個點時：兩個邊向量做外積得到 $\mathbf n$，再代一個點（6.1 的中山 103 Q3）。

#### 正交補空間

$W^\perp$（讀作 W perp）＝ 和 $W$ 裡**每個**向量都垂直的所有向量。例：$W$ 是 $\mathbb R^3$ 裡的一條直線，$W^\perp$ 是垂直它、通過原點的平面。

- **維度**：$\dim W+\dim W^\perp=n$。
- **算法**：$W=\operatorname{span}\{\mathbf w_1,\dots,\mathbf w_k\}$，把 $\mathbf w_i$ 當成矩陣 $M$ 的**列**。$\mathbf x\in W^\perp$ ⟺ $\mathbf x$ 和每個 $\mathbf w_i$ 的內積是 0 ⟺ $M\mathbf x=\mathbf 0$。所以 $W^\perp$ 就是 $M$ 的 null space（[3.4](#u3-4)）。
- 例：$W=\operatorname{span}\{(1,1,1)\}$，$W^\perp$ 是 $x+y+z=0$ 這個平面（6.2 的中正 108 Q5）。

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 9 集「內積與對偶性」講內積為什麼等於「投影的長度 × 長度」；第 10、11 集講外積為什麼垂直兩個向量、長度為什麼是面積。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [Orthogonal Projection](https://textbooks.math.gatech.edu/ila/1553/projections.html) 有投影到直線、平面的互動圖。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 15 講 Projections onto Subspaces](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/) 從投影到一條直線講起，推法和上面一樣，再推廣到投影到平面。

#### 換你試試（答案就在下面，先遮住）

**T-1.** $\mathbf u={(1,2,2)}$、$\mathbf v={(2,0,-1)}$，求 $\|\mathbf u\|$、$\mathbf u\cdot\mathbf v$，兩者垂直嗎？

??? quiz "看答案"
    $\|\mathbf u\|=\sqrt{1+4+4}=3$，$\mathbf u\cdot\mathbf v=2+0-2=0$。內積是 0，所以**垂直**。

**T-2.** 求 ${(1,0,0)}\times{(0,1,0)}$。

??? quiz "看答案"
    遮第 1 欄 $0\cdot0-0\cdot1=0$；遮第 2 欄 $1\cdot0-0\cdot0=0$，變號還是 0；遮第 3 欄 $1\cdot1-0\cdot0=1$。答案 ${(0,0,1)}$：$x$ 軸叉 $y$ 軸得到 $z$ 軸（右手定則）。

### 6.1 向量幾何：角度、平面、外積 {#u6-1}

三種題型：求夾角（用內積）、求通過三點的平面（用外積找法向量）、求同時垂直兩個向量的向量（用外積）。

!!! example "中山乙組 103 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) The points $A{(1,-2,1)}$, $B{(0,1,6)}$ and $C{(-3,4,-2)}$ form the vertices of a triangle. Calculate the angle between the line $\overline{AB}$ and the line from $A$ to the midpoint $P$ of $\overline{BC}$. You do not need to give the explicit value of the angle. Just express the angle using inverse trigonometric functions. Hint: use dot product for two vectors $\overrightarrow{AB}$ and $\overrightarrow{AP}$ which is a scalar equal to the multiplication of the lengths of the two vectors and the cosine of the angle between the two vectors.

    </div>

    **這題在問什麼**　三角形 $ABC$，$P$ 是 $BC$ 的中點。求線段 $AB$ 和線段 $AP$ 的夾角，寫成 $\cos^{-1}(\cdots)$ 就好，不用算出幾度。提示就是內積的幾何意義 $\overrightarrow{AB}\cdot\overrightarrow{AP}=\|\overrightarrow{AB}\|\,\|\overrightarrow{AP}\|\cos\theta$。

    **怎麼解**　(1) 中點 ＝ 兩點座標平均。(2) 兩個向量都從 $A$ 出發，終點減起點。(3) 代 $\cos\theta=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\,\|\mathbf v\|}$。

    **詳解**　$P={(\frac{0-3}2,\frac{1+4}2,\frac{6-2}2)}={(-\frac32,\frac52,2)}$。

    $\overrightarrow{AB}=B-A={(-1,3,5)}$，$\overrightarrow{AP}=P-A={(-\frac52,\frac92,1)}$。

    - $\overrightarrow{AB}\cdot\overrightarrow{AP}=\frac52+\frac{27}2+5=21$
    - $\|\overrightarrow{AB}\|=\sqrt{1+9+25}=\sqrt{35}$
    - $\|\overrightarrow{AP}\|=\sqrt{\frac{25}4+\frac{81}4+1}=\sqrt{\frac{110}4}=\frac{\sqrt{110}}2$

    $$\cos\theta=\frac{21}{\sqrt{35}\cdot\frac{\sqrt{110}}2}=\frac{42}{\sqrt{3850}}=\frac{3\sqrt{154}}{55}$$

    （$3850=25\times154$，所以 $\frac{42}{\sqrt{3850}}=\frac{42}{5\sqrt{154}}=\frac{42\sqrt{154}}{770}=\frac{3\sqrt{154}}{55}$。）

    $$\theta=\cos^{-1}\frac{3\sqrt{154}}{55}\approx47.4^\circ$$

!!! example "中山乙組 103 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Find the plane containing the points $A{(1,2,1)}$, $B{(-1,1,3)}$ and $C{(-2,-2,-2)}$ . Hint: the cross product of two vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$ is another vector that is orthogonal to the two vectors.

    </div>

    **這題在問什麼**　求通過三個點的平面方程式。提示：$\overrightarrow{AB}\times\overrightarrow{AC}$ 同時垂直這兩個向量，也就是垂直整個平面，可以當法向量。

    **怎麼解**　(1) 兩個邊向量。(2) 外積得法向量 $\mathbf n={(a,b,c)}$。(3) 平面 $ax+by+cz=\mathbf n\cdot A$。

    **詳解**　$\overrightarrow{AB}={(-2,-1,2)}$、$\overrightarrow{AC}={(-3,-4,-3)}$。排成兩列：

    $$\begin{bmatrix}-2&-1&2\\-3&-4&-3\end{bmatrix}$$

    - 遮第 1 欄：${(-1)(-3)-2(-4)=3+8=11}$
    - 遮第 2 欄：${(-2)(-3)-2(-3)=6+6=12}$，變號得 $-12$
    - 遮第 3 欄：${(-2)(-4)-(-1)(-3)=8-3=5}$

    $\mathbf n={(11,-12,5)}$，$\mathbf n\cdot A=11-24+5=-8$。平面是

    $$11x-12y+5z=-8$$

!!! example "中正 111 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Find a vector that is orthogonal to both $\mathbf u={(0,2,-2)}$ and $\mathbf v={(1,3,0)}$.

    </div>

    **這題在問什麼**　找一個同時垂直 $\mathbf u$ 和 $\mathbf v$ 的向量。題目說 a vector，答案不唯一，給一個就好。

    **怎麼解**　外積。

    **詳解**　排成 $\begin{bmatrix}0&2&-2\\1&3&0\end{bmatrix}$：遮第 1 欄 $2\cdot0-(-2)\cdot3=6$；遮第 2 欄 $0\cdot0-(-2)\cdot1=2$，變號得 $-2$；遮第 3 欄 $0\cdot3-2\cdot1=-2$。

    $$\mathbf u\times\mathbf v=(6,-2,-2)$$

!!! example "中正 113 Q1（10 分，可能多選）"
    <div class="en-q" markdown="1">

    1\. (10 points) Let $\mathbf u,\mathbf v,\mathbf w$ be nonzero vectors in $\mathbb R^3$ with the same initial point and $\mathbf u\cdot(\mathbf v\times\mathbf w)=-4$. Which of the following statements are correct? Note that there may be *multiple* answers to this question.

    (a) $\mathbf v\cdot(\mathbf u\times\mathbf w)=-4$

    (b) $\mathbf v\cdot(\mathbf w\times\mathbf w)=0$

    (c) $\mathbf u\times(\mathbf v\times\mathbf w)$ lies in the plane determined by $\mathbf v$ and $\mathbf w$.

    (d) $(\mathbf u\times\mathbf v)\times\mathbf w$ lies in the plane determined by $\mathbf u$ and $\mathbf v$.

    (e) The vectors $(\mathbf u\times\mathbf v)\times\mathbf w$ and $\mathbf u\times(\mathbf v\times\mathbf w)$ are the same.

    </div>

    **這題在問什麼**　已知三重積 $\mathbf u\cdot(\mathbf v\times\mathbf w)=-4$，複選出正確的敘述。(c)(d) 問「外積再外積」的結果落在哪個平面上；(e) 問外積有沒有結合律。

    **怎麼解**　(a)(b) 用「三重積 ＝ 行列式」。(c)(d) 用這個公式：

    $$\mathbf u\times(\mathbf v\times\mathbf w)=(\mathbf u\cdot\mathbf w)\mathbf v-(\mathbf u\cdot\mathbf v)\mathbf w$$

    右邊是 $\mathbf v$、$\mathbf w$ 的線性組合。不背公式也想得通：$\mathbf v\times\mathbf w$ 垂直 $\mathbf v\mathbf w$ 平面；再和別的向量做外積，結果要垂直 $\mathbf v\times\mathbf w$，就回到 $\mathbf v\mathbf w$ 平面上了。

    **詳解**

    - (a) **錯**：$\mathbf v\cdot(\mathbf u\times\mathbf w)=\det[\mathbf v\ \mathbf u\ \mathbf w]$，和 $\det[\mathbf u\ \mathbf v\ \mathbf w]$ 比是交換了 $\mathbf u$、$\mathbf v$，變號，等於 4。
    - (b) **對**：$\mathbf w\times\mathbf w=\mathbf 0$，內積是 0。
    - (c) **對**：公式右邊是 $\mathbf v$、$\mathbf w$ 的組合。
    - (d) **對**：$(\mathbf u\times\mathbf v)\times\mathbf w=-\mathbf w\times(\mathbf u\times\mathbf v)$，套公式得 $-(\mathbf w\cdot\mathbf v)\mathbf u+(\mathbf w\cdot\mathbf u)\mathbf v$，是 $\mathbf u$、$\mathbf v$ 的組合。
    - (e) **錯**：(c) 在 $\mathbf v\mathbf w$ 平面、(d) 在 $\mathbf u\mathbf v$ 平面，一般不相等。外積沒有結合律。

    答案 **(b)(c)(d)**。

#### 換你試試

**T-1.** 求通過 ${(1,0,0)}$、${(0,2,0)}$、${(0,0,3)}$ 的平面。

??? quiz "看答案"
    邊向量 ${(-1,2,0)}$、${(-1,0,3)}$。外積：遮第 1 欄 $2\cdot3-0\cdot0=6$；遮第 2 欄 $(-1)\cdot3-0\cdot(-1)=-3$，變號得 3；遮第 3 欄 $(-1)\cdot0-2\cdot(-1)=2$。$\mathbf n={(6,3,2)}$，$\mathbf n\cdot{(1,0,0)}=6$，平面 $6x+3y+2z=6$。

    **驗算**：三點代入都等於 6 ✓。兩邊除以 6 得 $x+\frac y2+\frac z3=1$，三個截距正好是 1、2、3 ✓。

### 6.2 投影與正交補空間 {#u6-2}

#### 投影到平面（子空間）

投影到一個方向會了（6.0），投影到一個平面 $W$ 呢？**如果 $W$ 的基底 $\mathbf w_1,\mathbf w_2$ 互相垂直**，就是「分別投影到每個方向，再加起來」：

$$\operatorname{proj}_W\mathbf v=c_1\mathbf w_1+c_2\mathbf w_2$$

$$c_1=\frac{\mathbf v\cdot\mathbf w_1}{\mathbf w_1\cdot\mathbf w_1},\quad c_2=\frac{\mathbf v\cdot\mathbf w_2}{\mathbf w_2\cdot\mathbf w_2}$$

三件事要記得：

- $\mathbf v-\operatorname{proj}_W\mathbf v$ 垂直整個 $W$，也就是在 $W^\perp$ 裡。所以 $\mathbf v$ 拆成「$W$ 裡的一塊」加「$W^\perp$ 裡的一塊」：**投影到 $W^\perp$ ＝ $\mathbf v$ 減掉投影到 $W$**。
- $W$ 上**離 $\mathbf v$ 最近的點**就是 $\operatorname{proj}_W\mathbf v$（直角三角形裡斜邊最長，其他點都比較遠）。
- 基底不垂直時這個公式**不能用**（見下面的陷阱框），要先 Gram–Schmidt（[6.3](#u6-3)）或用正規方程式（[6.4](#u6-4)）。

!!! example "中正 108 Q2（10%）＋ 中正 111 Q1（10%），同一題型"
    <div class="en-q" markdown="1">

    2\. Let $\mathbf u={(1,1,1)}$ and $\mathbf a={(0,2,-1)}$.

    a) (5%) Find the vector component of $\mathbf u$ along $\mathbf a$.

    b) (5%) Find the vector component of $\mathbf u$ orthogonal to $\mathbf a$.

    </div>

    <div class="en-q" markdown="1">

    1\. (10%) Let $\mathbf u={(2,0,1)}$ and $\mathbf a={(1,2,3)}$. Find the vector component of $\mathbf u$ along $\mathbf a$ and the vector component of $\mathbf u$ orthogonal to $\mathbf a$.

    </div>

    **這題在問什麼**　兩題問法一樣（這是 Anton 課本的用語）：vector component of $\mathbf u$ along $\mathbf a$ 是 $\mathbf u$ 在 $\mathbf a$ 方向的投影；vector component of $\mathbf u$ orthogonal to $\mathbf a$ 是 $\mathbf u$ 減掉投影，剩下垂直 $\mathbf a$ 的部分。兩個答案都是**向量**。

    **怎麼解**　用 6.0 的公式：先算 $\mathbf u\cdot\mathbf a$ 和 $\mathbf a\cdot\mathbf a$，投影是 $\frac{\mathbf u\cdot\mathbf a}{\mathbf a\cdot\mathbf a}\mathbf a$；垂直分量是 $\mathbf u$ 減掉投影。

    **詳解（中正 108）**　$\mathbf u\cdot\mathbf a=0+2-1=1$，$\mathbf a\cdot\mathbf a=0+4+1=5$。

    - a) 沿著 $\mathbf a$：$\frac15{(0,2,-1)}={(0,\frac25,-\frac15)}$
    - b) 垂直 $\mathbf a$：${(1,1,1)}-{(0,\frac25,-\frac15)}={(1,\frac35,\frac65)}$

    **詳解（中正 111）**　$\mathbf u\cdot\mathbf a=2+0+3=5$，$\mathbf a\cdot\mathbf a=1+4+9=14$。

    - 沿著 $\mathbf a$：$\frac5{14}{(1,2,3)}={(\frac5{14},\frac57,\frac{15}{14})}$
    - 垂直 $\mathbf a$：${(2,0,1)}-{(\frac5{14},\frac{10}{14},\frac{15}{14})}={(\frac{23}{14},-\frac57,-\frac1{14})}$

!!! example "中正 108 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. Let $W\subset\mathbb R^3$ be the subspace spanned by $\mathbf w={(1,1,1)}^T$. Let $W^\perp$ be the orthogonal complement of $W$ . Let $\mathbf v={(1,0,1)}^T$.

    a) (6%) Find an orthonormal basis of $W^\perp$.

    b) (4%) Find the projection of $\mathbf v$ to $W^\perp$.

    </div>

    **這題在問什麼**　$W$ 是 ${(1,1,1)}$ 方向的直線，$W^\perp$ 是垂直它的平面。(a) 找 $W^\perp$ 的單位正交基底（兩個互相垂直、長度 1 的向量）；(b) 把 $\mathbf v$ 投影到這個平面上。

    **怎麼解**　(a) $W^\perp$ 是「${(1,1,1)}\cdot\mathbf x=0$ 的解」：先找一組基底，再用 Gram–Schmidt 變垂直、正規化。(b) 用「投影到 $W^\perp$ ＝ $\mathbf v$ 減掉投影到 $W$」，只要投影到一個方向，最快。

    **詳解 (a)**　$W^\perp$ 是 $x+y+z=0$ 這個平面（2 維）。找兩個不平行的解當基底，例如 ${(1,-1,0)}$、${(1,0,-1)}$（代入都是 0）。這兩個的內積是 1，不垂直。用 Gram–Schmidt（[6.3](#u6-3)），把第二個扣掉它在第一個方向上的投影：

    $$(1,0,-1)-\frac12(1,-1,0)=\Big(\frac12,\frac12,-1\Big)$$

    乘 2 得 ${(1,1,-2)}$。正規化：

    $$\Big\{\tfrac1{\sqrt2}(1,-1,0),\ \tfrac1{\sqrt6}(1,1,-2)\Big\}$$

    **詳解 (b)**　$\mathbf v$ 投影到 $W$：$\frac{\mathbf v\cdot\mathbf w}{\mathbf w\cdot\mathbf w}\mathbf w=\frac23{(1,1,1)}$。所以投影到 $W^\perp$ 是

    $$\mathbf v-\tfrac23(1,1,1)=\Big(\frac13,-\frac23,\frac13\Big)$$

!!! example "中正 110 Q3（10 分）"
    <div class="en-q" markdown="1">

    3\. (10 points)Let $\vec v_1=\begin{bmatrix}1\\2\\1\end{bmatrix}$ and $\vec v_2=\begin{bmatrix}3\\0\\-3\end{bmatrix}$ and let $P$ be the plane through the origin spanned by $\vec v_1$ and $\vec v_2$.

    (a) (5 points) Find an orthonormal basis of $P$ .

    (b) (5 points) Find the point on $P$ which is closest to the point ${(1,0,0)}$.

    </div>

    **這題在問什麼**　$P$ 是 $\vec v_1$、$\vec v_2$ 張成、通過原點的平面。(a) 求 $P$ 的單位正交基底；(b) 求 $P$ 上離 ${(1,0,0)}$ 最近的點，也就是 ${(1,0,0)}$ 在 $P$ 上的投影。

    **怎麼解**　(a) 先檢查 $\vec v_1\cdot\vec v_2$：是 0 就只要正規化，不是 0 要 Gram–Schmidt。(b) 有互相垂直的基底，投影 ＝ 分別投影再相加。

    **詳解 (a)**　$\vec v_1\cdot\vec v_2=3+0-3=0$，已經垂直。正規化（$\vec v_2$ 先除以 3 變成 ${(1,0,-1)}$）：

    $$\mathbf e_1=\tfrac1{\sqrt6}(1,2,1),\quad\mathbf e_2=\tfrac1{\sqrt2}(1,0,-1)$$

    **詳解 (b)**　$\mathbf q={(1,0,0)}$。用還沒正規化的 ${(1,2,1)}$、${(1,0,-1)}$ 算，不會有根號：

    - 投影到 ${(1,2,1)}$：$\frac{1}{6}{(1,2,1)}$
    - 投影到 ${(1,0,-1)}$：$\frac12{(1,0,-1)}$

    相加：

    $$\frac16(1,2,1)+\frac12(1,0,-1)=\Big(\frac23,\frac13,-\frac13\Big)$$

!!! trap "投影到平面：基底要先正交"
    「投影 ＝ 各方向的投影相加」只有在基底**互相垂直**時才對。例如中正 108 Q5 的 ${(1,-1,0)}$、${(1,0,-1)}$ 不垂直，直接相加會得到 ${(\frac12,-\frac12,0)}$，是錯的。基底不垂直時，先用 Gram–Schmidt 變垂直，或改用最小平方的正規方程式（[6.4](#u6-4)）。

#### 換你試試

**T-1.** 求 ${(3,4)}$ 投影到 ${(1,2)}$ 方向的向量，以及垂直的分量。

??? quiz "看答案"
    $\mathbf u\cdot\mathbf a=3+8=11$，$\mathbf a\cdot\mathbf a=5$。投影 $\frac{11}5{(1,2)}={(\frac{11}5,\frac{22}5)}$；垂直分量 ${(3,4)}-{(\frac{11}5,\frac{22}5)}={(\frac45,-\frac25)}$。

    **驗算**：${(\frac45,-\frac25)}\cdot{(1,2)}=\frac45-\frac45=0$ ✓。

### 6.3 Gram–Schmidt 與 QR 分解 {#u6-3}

**目的**：手上有一組獨立的向量 $\mathbf a_1,\mathbf a_2,\dots$（例如一個平面的基底），想換成一組**兩兩垂直、長度 1** 的向量 $\mathbf q_1,\mathbf q_2,\dots$，而且張成的空間不變。

**做法**：一個一個處理，每個新向量都**扣掉它在前面每個方向上的投影**，剩下的就和前面全部垂直（就是 6.0 圖裡的綠色向量）。

1. $\mathbf v_1=\mathbf a_1$
2. $\mathbf v_2=\mathbf a_2-\dfrac{\mathbf a_2\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1$
3. $\mathbf v_3=\mathbf a_3-\dfrac{\mathbf a_3\cdot\mathbf v_1}{\mathbf v_1\cdot\mathbf v_1}\mathbf v_1-\dfrac{\mathbf a_3\cdot\mathbf v_2}{\mathbf v_2\cdot\mathbf v_2}\mathbf v_2$
4. 最後各自除以長度：$\mathbf q_i=\dfrac{\mathbf v_i}{\|\mathbf v_i\|}$

**小技巧**

- 先求互相垂直的 $\mathbf v_i$，**最後**才正規化，中間就不會一直出現根號。
- $\mathbf v_i$ 可以先乘上非零的倍數再往下算（例如 ${(\frac12,\frac12,-1)}$ 換成 ${(1,1,-2)}$），方向不變，計算更乾淨。
- 每一步都驗算：新的 $\mathbf v_i$ 和前面每個 $\mathbf v_j$ 的內積是 0。

**QR 分解**：$A=[\mathbf a_1\ \cdots\ \mathbf a_n]$ 的欄獨立。Gram–Schmidt 得到 $\mathbf q_1,\dots,\mathbf q_n$，令 $Q=[\mathbf q_1\ \cdots\ \mathbf q_n]$，則 $A=QR$：

- $Q$ 的欄單位正交，所以 $Q^TQ=I$，$R=Q^TA$。
- $R$ 的第 ${(i,j)}$ 格是 $r_{ij}=\mathbf q_i\cdot\mathbf a_j$。$\mathbf a_j$ 只用得到 $\mathbf q_1,\dots,\mathbf q_j$（後面的 $\mathbf q$ 都和它垂直），所以 $i\gt j$ 的格子是 0，**$R$ 是上三角**。
- $R$ 的對角線 $r_{jj}=\|\mathbf v_j\|$，一定是正的。

!!! read "還不懂？看別人怎麼講"
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 17 講 Orthogonal Matrices and Gram-Schmidt](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-17-orthogonal-matrices-and-gram-schmidt/) 從「扣掉投影」推出 Gram–Schmidt，最後講 $A=QR$ 和為什麼 $R$ 是上三角。

!!! example "中山乙組 103 Q5（20%）"
    <div class="en-q" markdown="1">

    5\. (20%) Let matrix $A=\begin{bmatrix}1&0&0\\1&1&0\\1&1&1\end{bmatrix}$ that is composed of three column vectors $\mathbf a_1=\begin{bmatrix}1\\1\\1\end{bmatrix}$, $\mathbf a_2=\begin{bmatrix}0\\1\\1\end{bmatrix}$, $\mathbf a_3=\begin{bmatrix}0\\0\\1\end{bmatrix}$. Find the QR-decomposition of $A$, i.e., $A=QR$ where $Q$ is a 3x3 matrix with orthonormal column vectors and $R$ is a 3x3 invertible upper triangular matrix. Hint: use Gram-Schmidt process to transform the basis vectors of the three column vectors in $A$ into an orthogonal basis, and then normalize the orthogonal basis vectors to obtain an orthonormal basis corresponding to the column vectors $\mathbf q_1,\mathbf q_2,\mathbf q_3$ in matrix $Q$. The entry $r_{ij}$ of matrix $R$ is the inner product of vectors $\mathbf a_i$ and $\mathbf q_j$ .

    </div>

    **這題在問什麼**　求 $A$ 的 QR 分解：$Q$ 的三欄是單位正交向量，$R$ 是可逆的上三角矩陣。提示說：用 Gram–Schmidt 把 $A$ 的三欄變成互相垂直，再正規化得到 $\mathbf q_1,\mathbf q_2,\mathbf q_3$。

    **提示最後一句的下標寫反了**：正確是 $r_{ij}=\mathbf q_i\cdot\mathbf a_j$（第 $i$ 個 $\mathbf q$ 和第 $j$ 個 $\mathbf a$）。照字面用 $\mathbf a_i\cdot\mathbf q_j$ 會得到 $R^T$，變成下三角，和題目說的 upper triangular 矛盾，可以靠這點發現。

    **怎麼解**　Gram–Schmidt 三步，正規化得到 $Q$；再用 $r_{ij}=\mathbf q_i\cdot\mathbf a_j$ 填 $R$ 的上三角 6 格。

    **詳解（Gram–Schmidt）**

    **第 1 步**　$\mathbf v_1=\mathbf a_1={(1,1,1)}$，長度 $\sqrt3$。

    **第 2 步**　$\mathbf a_2\cdot\mathbf v_1=2$，$\mathbf v_1\cdot\mathbf v_1=3$：$\mathbf v_2={(0,1,1)}-\frac23{(1,1,1)}={(-\frac23,\frac13,\frac13)}$，長度 $\frac{\sqrt6}3$。

    **第 3 步**　$\mathbf a_3\cdot\mathbf v_1=1$；$\mathbf a_3\cdot\mathbf v_2=\frac13$、$\mathbf v_2\cdot\mathbf v_2=\frac23$，係數 $\frac{1/3}{2/3}=\frac12$：

    $$\mathbf v_3=(0,0,1)-\frac13(1,1,1)-\frac12\Big(-\frac23,\frac13,\frac13\Big)$$

    $$=\Big(0,-\frac12,\frac12\Big)$$

    長度 $\frac1{\sqrt2}$。

    正規化：

    - $\mathbf q_1=\frac1{\sqrt3}{(1,1,1)}$
    - $\mathbf q_2=\frac1{\sqrt6}{(-2,1,1)}$（$\mathbf v_2$ 乘 3 再正規化）
    - $\mathbf q_3=\frac1{\sqrt2}{(0,-1,1)}$

    **詳解（$Q$ 和 $R$）**

    $$Q=\begin{bmatrix}\frac1{\sqrt3}&-\frac2{\sqrt6}&0\\\frac1{\sqrt3}&\frac1{\sqrt6}&-\frac1{\sqrt2}\\\frac1{\sqrt3}&\frac1{\sqrt6}&\frac1{\sqrt2}\end{bmatrix}$$

    $R$ 的上三角 6 格：

    - 第 1 列：$\mathbf q_1\cdot\mathbf a_1=\frac3{\sqrt3}=\sqrt3$，$\mathbf q_1\cdot\mathbf a_2=\frac2{\sqrt3}$，$\mathbf q_1\cdot\mathbf a_3=\frac1{\sqrt3}$
    - 第 2 列：$\mathbf q_2\cdot\mathbf a_2=\frac2{\sqrt6}$，$\mathbf q_2\cdot\mathbf a_3=\frac1{\sqrt6}$
    - 第 3 列：$\mathbf q_3\cdot\mathbf a_3=\frac1{\sqrt2}$

    $$R=\begin{bmatrix}\sqrt3&\frac2{\sqrt3}&\frac1{\sqrt3}\\0&\frac2{\sqrt6}&\frac1{\sqrt6}\\0&0&\frac1{\sqrt2}\end{bmatrix}$$

!!! example "中正 112 Q3（10 分）"
    <div class="en-q" markdown="1">

    3\. (10 points) The matrix $A=\begin{bmatrix}1&2&1&-7\\2&4&1&-5\\1&2&2&-16\end{bmatrix}$ is converted to row-reduced echelon form by Gaussian elimination, resulting the following matrix $R=\begin{bmatrix}1&2&0&2\\0&0&1&9\\0&0&0&0\end{bmatrix}$. Give an orthonormal basis for the row space of $A$.

    </div>

    **這題在問什麼**　題目給了 $A$ 和它化簡後的 RREF $R$，要 $A$ 的 row space 的單位正交基底。

    **注意：題目印的 $R$ 錯了一個正負號**。自己化簡一次：第 2 列減 2 倍第 1 列得 ${(0,0,-1,9)}$，乘 $-1$ 得 ${(0,0,1,-9)}$；第 3 列減第 1 列也是 ${(0,0,1,-9)}$。所以 $R$ 的第 2 列應該是 ${(0,0,1,-9)}$。印出來的 ${(0,0,1,9)}$ 根本不在 $A$ 的 row space 裡。

    **怎麼解**　row space 的基底是 RREF 的非零列（[3.4](#u3-4)），再 Gram–Schmidt、正規化。題目給的 $R$ 印錯了，用上面自己化簡出來的列作答。

    **詳解**　$\mathbf r_1={(1,2,0,2)}$、$\mathbf r_2={(0,0,1,-9)}$。

    - $\mathbf r_1\cdot\mathbf r_1=1+4+0+4=9$，$\mathbf q_1=\frac13{(1,2,0,2)}$。
    - $\mathbf r_2\cdot\mathbf r_1=-18$，所以 $\mathbf r_2-\frac{-18}9\mathbf r_1=\mathbf r_2+2\mathbf r_1={(2,4,1,-5)}$，長度 $\sqrt{4+16+1+25}=\sqrt{46}$。

    答案：$\{\frac13{(1,2,0,2)},\ \frac1{\sqrt{46}}{(2,4,1,-5)}\}$。

    小技巧：**還沒正規化時用 $\frac{\mathbf r_2\cdot\mathbf r_1}{\mathbf r_1\cdot\mathbf r_1}$**，避免一開始就出現根號。

!!! example "中正 111 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. (10%) Let the vector space $P_2$ have the inner product

    $$\langle\mathbf p,\mathbf q\rangle=\int_{-1}^{1}p(x)q(x)dx$$

    Apply the Gram-Schmidt process to transform the standard basis $\{1,x,x^2\}$ for $P_2$ into an orthogonal basis $\{\varphi_1(x),\varphi_2(x),\varphi_3(x)\}$.

    </div>

    **這題在問什麼**　$P_2$ 是次數不超過 2 的多項式，內積定義成「相乘再從 $-1$ 積到 1」。對 $1,x,x^2$ 做 Gram–Schmidt，只要**正交**（orthogonal basis），不用正規化。

    **怎麼解**　步驟和向量一模一樣，只是每個內積都換成積分。常用：奇函數在 $[-1,1]$ 上的積分是 0；$\int_{-1}^1x^{2k}\,dx=\frac2{2k+1}$。

    **詳解**

    - $\varphi_1=1$。
    - $\langle x,1\rangle=\int_{-1}^1x\,dx=0$（奇函數），已經垂直：$\varphi_2=x$。
    - $\langle x^2,1\rangle=\int_{-1}^1x^2\,dx=\frac23$，$\langle1,1\rangle=2$，$\langle x^2,x\rangle=\int_{-1}^1x^3\,dx=0$：

    $$\varphi_3=x^2-\frac{2/3}{2}\cdot1-0\cdot x=x^2-\frac13$$

    答案 $\{1,\ x,\ x^2-\frac13\}$（這就是 Legendre 多項式，只差倍數）。

#### 換你試試

**T-1.** 對 $\mathbf a_1={(1,1,0)}$、$\mathbf a_2={(1,0,1)}$ 做 Gram–Schmidt。

??? quiz "看答案"
    $\mathbf v_1={(1,1,0)}$。$\mathbf a_2\cdot\mathbf v_1=1$，$\mathbf v_1\cdot\mathbf v_1=2$：$\mathbf v_2={(1,0,1)}-\frac12{(1,1,0)}={(\frac12,-\frac12,1)}$，乘 2 得 ${(1,-1,2)}$。

    正規化：$\mathbf q_1=\frac1{\sqrt2}{(1,1,0)}$，$\mathbf q_2=\frac1{\sqrt6}{(1,-1,2)}$。

    **驗算**：${(1,-1,2)}\cdot{(1,1,0)}=0$ ✓。

### 6.4 最小平方：沒有解時找最接近的 {#u6-4}

$A\mathbf x=\mathbf b$ 沒有解是常態：例如三個資料點不在同一條直線上，硬要找一條通過三點的直線，三條方程式、兩個未知數，沒有解。這時退一步，找讓誤差 $\|A\mathbf x-\mathbf b\|$ **最小**的 $\hat{\mathbf x}$，叫**最小平方解**（誤差長度的平方是每條方程式誤差的平方和，所以叫「最小平方」）。

<figure class="fig">
<svg viewBox="0 0 300 196" style="max-width:360px" role="img" aria-label="藍色平面是 A 的 column space。b 在平面外，p 是 b 在平面上的投影，誤差 e 等於 b 減 p，垂直平面。">
<path class="fb" d="M14,180 L196,180 L286,116 L104,116 Z"/>
<circle class="dot" cx="84" cy="164" r="3"/>
<path class="arw" d="M84,164 L198.8,32"/>
<path class="ah" d="M204,26 L201.2,36.8 L193.7,30.3 Z"/>
<path class="arw-a" d="M84,164 L196.1,147.2"/>
<path class="ah-a" d="M204,146 L194.9,152.4 L193.4,142.5 Z"/>
<path class="arw-c" d="M204,146 L204,34"/>
<path class="ah-c" d="M204,26 L209,36 L199,36 Z"/>
<path class="ax" d="M194.1,147.5 L194.1,137.5 L204,136"/>
<text x="270" y="132" class="tb" text-anchor="end">Col(A)</text>
<text x="214" y="36">b</text>
<text x="214" y="166" class="ta">p</text>
<text x="214" y="92" class="tc">e = b − p</text>
<text x="76" y="180" class="sm" text-anchor="end">0</text>
</svg>
<figcaption>不管 x 是什麼，Ax 都是 A 的欄的線性組合，只能落在 column space（藍色平面）裡。b 不在平面上；平面上離 b 最近的點是 b 的投影 p，這時誤差 e = b − p 垂直整個平面。最小平方解就是讓 Ax = p 的那個 x。</figcaption>
</figure>

**推導**：誤差 $\mathbf b-A\hat{\mathbf x}$ 要垂直 column space，也就是和 $A$ 的**每一欄**內積都是 0。「$A$ 的每一欄和它做內積」寫在一起就是 $A^T(\mathbf b-A\hat{\mathbf x})=\mathbf 0$，移項：

$$A^TA\,\hat{\mathbf x}=A^T\mathbf b$$

這叫**正規方程式**（normal equations，中正考卷寫 normal system）。

**步驟模板**

1. 算 $A^TA$（就是 $A$ 的各欄互相內積）和 $A^T\mathbf b$（各欄和 $\mathbf b$ 內積）。
2. 解 $A^TA\,\hat{\mathbf x}=A^T\mathbf b$。
3. 問投影時，答案是 $A\hat{\mathbf x}$，**不是** $\hat{\mathbf x}$。
4. **驗算**：誤差 $\mathbf b-A\hat{\mathbf x}$ 和 $A$ 的每一欄內積都是 0。

**要知道的性質**

- $A$ 的欄獨立時，$A^TA$ 可逆，$\hat{\mathbf x}$ 唯一。
- 正規方程式**一定有解**（投影一定存在）。但 $A$ 的欄相依時解有無限多個，只有投影 $A\hat{\mathbf x}$ 是唯一的。
- $\mathbf b$ 本來就在 column space 裡時，最小平方解就是真正的解，誤差是 0。

**配直線** $y=ax+b$：每個資料點 ${(x_i,y_i)}$ 給一條方程式 $ax_i+b=y_i$，未知數是 $a$、$b$：

$$A=\begin{bmatrix}x_1&1\\x_2&1\\\vdots&\vdots\\x_n&1\end{bmatrix},\quad\mathbf y=\begin{bmatrix}y_1\\y_2\\\vdots\\y_n\end{bmatrix}$$

$$A^TA=\begin{bmatrix}\sum x_i^2&\sum x_i\\\sum x_i&n\end{bmatrix}$$

$$A^T\mathbf y=\begin{bmatrix}\sum x_iy_i\\\sum y_i\end{bmatrix}$$

!!! read "還不懂？看別人怎麼講"
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [Least-Squares Problems](https://textbooks.math.gatech.edu/ila/least-squares.html) 有上面這張圖的互動版，也有配直線的例子。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 16 講 Projection Matrices and Least Squares](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/) 用三個資料點配一條直線，和中正 108 Q3 同一個題型。

!!! example "中山乙組 112 Q2（16%）"
    <div class="en-q" markdown="1">

    2\. (16%) Let $A$ and $\mathbf b$ denote the matrix

    $$A=\begin{bmatrix}2&1\\-2&0\\2&3\end{bmatrix}\quad\mathbf b=\begin{bmatrix}-5\\8\\1\end{bmatrix}$$

    2.1 (10%) Find a least square solution to $A\mathbf x=\mathbf b$ i.e., a vector $\hat{\mathbf x}\in\mathbb R^2$ minimizing $\|A\hat{\mathbf x}-\mathbf b\|$ .

    2.2 (6%) Using answer in 2.1, or otherwise, find the orthogonal projection $\hat{\mathbf b}$ of $\mathbf b$ onto the column space of $A$, i.e., $\hat{\mathbf b}=\operatorname{Proj}_{\operatorname{Col}(A)}(\mathbf b)$.

    </div>

    **這題在問什麼**　2.1 求最小平方解 $\hat{\mathbf x}$；2.2 求 $\mathbf b$ 在 column space 上的投影 $\hat{\mathbf b}$，也就是 $A\hat{\mathbf x}$。

    **怎麼解**　照步驟模板。

    **詳解 2.1**　$A$ 的兩欄 $\mathbf a_1={(2,-2,2)}$、$\mathbf a_2={(1,0,3)}$：

    - $A^TA$：$\mathbf a_1\cdot\mathbf a_1=12$，$\mathbf a_1\cdot\mathbf a_2=2+0+6=8$，$\mathbf a_2\cdot\mathbf a_2=10$
    - $A^T\mathbf b$：$\mathbf a_1\cdot\mathbf b=-10-16+2=-24$，$\mathbf a_2\cdot\mathbf b=-5+0+3=-2$

    $$\begin{bmatrix}12&8\\8&10\end{bmatrix}\hat{\mathbf x}=\begin{bmatrix}-24\\-2\end{bmatrix}$$

    兩式各除以公因數：$3x+2y=-6$、$4x+5y=-1$。第一式乘 4、第二式乘 3 再相減：$-7y=-21$，$y=3$，$x=-4$。$\hat{\mathbf x}={(-4,3)}$。

    **詳解 2.2**　$\hat{\mathbf b}=A\hat{\mathbf x}={(-8+3,\ 8+0,\ -8+9)}={(-5,8,1)}$。

    投影就是 $\mathbf b$ 自己！表示 $\mathbf b$ 本來就在 column space 裡，$A\mathbf x=\mathbf b$ 其實有解，最小平方解就是真正的解，誤差 0。這題在考你知不知道「$\mathbf b$ 在 $\operatorname{Col}(A)$ 裡時，最小平方解就是解」（中正 112 Q1(j) 的選項 (1)，本節的 C-1）。

!!! example "中正 108 Q3（8%）"
    <div class="en-q" markdown="1">

    3\. (8%) Find the least square line $y=ax+b$ that fits the three data point ${(-2,-11)}$, ${(0,-2)}$, ${(4,2)}$.

    </div>

    **這題在問什麼**　三個點不在同一條直線上，找最接近它們的直線 $y=ax+b$（least square line）。three data point 少了 s，是筆誤。

    **怎麼解**　每個點一條方程式 $ax_i+b=y_i$，寫成矩陣，解正規方程式。

    **詳解**

    $$A=\begin{bmatrix}-2&1\\0&1\\4&1\end{bmatrix},\quad\mathbf y=\begin{bmatrix}-11\\-2\\2\end{bmatrix}$$

    - $A^TA$：$\sum x_i^2=4+0+16=20$，$\sum x_i=2$，$n=3$
    - $A^T\mathbf y$：$\sum x_iy_i=22+0+8=30$，$\sum y_i=-11-2+2=-11$

    $$\begin{bmatrix}20&2\\2&3\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}30\\-11\end{bmatrix}$$

    第一式除以 2 得 $b=15-10a$，代入第二式：$2a+45-30a=-11$，$a=2$，$b=-5$。

    $$y=2x-5$$

#### 換你試試

**T-1.** 求配合 ${(0,1)}$、${(1,3)}$、${(2,4)}$ 的最小平方直線。

??? quiz "看答案"
    $\sum x_i^2=0+1+4=5$，$\sum x_i=3$，$n=3$；$\sum x_iy_i=0+3+8=11$，$\sum y_i=8$。

    $$\begin{bmatrix}5&3\\3&3\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}11\\8\end{bmatrix}$$

    兩式相減得 $2a=3$，$a=\frac32$；$3b=8-\frac92=\frac72$，$b=\frac76$。$y=\frac32x+\frac76$。

    **驗算**：殘差 $1-\frac76=-\frac16$、$3-\frac83=\frac13$、$4-\frac{25}6=-\frac16$，加起來是 0 ✓。

<div class="mcq" data-ans="3" markdown="1">

**C-1.**（中正 112 Q1(j)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(j) Which one of the following statements is incorrect?

</div>

1. If $\mathbf b$ is in column space of $A$, then the least square solution to $A\mathbf x=\mathbf b$ is also a solution to $A\mathbf x=\mathbf b$.
2. The normal system $A^TA\mathbf x=A^T\mathbf b$ is always consistent.
3. The least square solution to a system $A\mathbf x=\mathbf b$ is always unique.
4. The least square solution to $A\mathbf x=\mathbf b$ is the projection of $\mathbf b$ in the column space of $A$.

??? quiz "看解析"
    **C**（原題的 (3)）。$A$ 的欄相依時，$A^TA$ 不可逆，最小平方解有無限多個（只有投影 $A\hat{\mathbf x}$ 唯一）。

    - (1) 對：$\mathbf b$ 在 column space 裡，誤差可以是 0，最小平方解就是解（中山 112 Q2 就是這種情形）。
    - (2) 對：consistent 是「有解」。投影一定存在，所以正規方程式一定有解。
    - (4) 嚴格說是 $A\hat{\mathbf x}$ 等於投影，不是 $\hat{\mathbf x}$；選項寫得比較鬆，但出題者要的答案是 (3)。

</div>

### 6.5 一般的內積空間 {#u6-5}

內積不一定是「對應相乘相加」。只要滿足下面三個條件，就可以叫內積，記作 $\langle\mathbf u,\mathbf v\rangle$：

1. **對稱**：$\langle\mathbf u,\mathbf v\rangle=\langle\mathbf v,\mathbf u\rangle$。
2. **線性**：$\langle a\mathbf u+b\mathbf w,\mathbf v\rangle=a\langle\mathbf u,\mathbf v\rangle+b\langle\mathbf w,\mathbf v\rangle$。
3. **正定**：$\langle\mathbf v,\mathbf v\rangle\ge0$，而且等於 0 **只有** $\mathbf v=\mathbf 0$。

有了內積，就能照樣定義長度 $\|\mathbf v\|=\sqrt{\langle\mathbf v,\mathbf v\rangle}$、垂直（$\langle\mathbf u,\mathbf v\rangle=0$）、投影和 Gram–Schmidt（6.3 的中正 111 Q5）。

**常見的兩種**

- **函數的內積**：$\langle f,g\rangle=\int_a^bf(x)g(x)\,dx$。在對稱區間 $[-a,a]$ 上，奇函數的積分是 0，所以奇函數和偶函數一定互相垂直。
- **加權內積**：$\langle\mathbf u,\mathbf v\rangle=w_1u_1v_1+w_2u_2v_2$（權重 $w_i\gt0$）。權重不同，長度跟著變，「單位圓」的形狀也會變。

**判斷是不是內積**

- 要說「是」：三個條件都要驗。
- 要說「不是」：**舉一個違反的例子就夠了**。最常違反的是第 3 條，找一個非零的 $\mathbf v$ 讓 $\langle\mathbf v,\mathbf v\rangle\le0$。

!!! example "中山乙組 100 Q3.1（10%）"
    <div class="en-q" markdown="1">

    3\. (25%)

    3.1 (10%) Given $f(x)=x$, $g(x)=x^2$, find the *Inner Product* and *norms* of $f(x)$ and $g(x)$ on the interval $0\le x\le 1$.

    <div class="dim" markdown="1">

    3.2 (5%) Let $B=\begin{bmatrix}2&1&-1\\1&-3&1\\1&3&-3\end{bmatrix}$, find $B^{-1}$.

    3.3 (5%) Find the rank of matrix $B$, *Rank*$(B)$, where $B=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$.

    3.4 (5%) An $n\times n$ matrix $B$ is orthogonal if $B^{-1}= B^T$. Determine whether $B=\begin{bmatrix}\frac{\sqrt3}{2}&\frac{1}{-2}\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$ is orthogonal and find $B^{-1}$.

    </div>

    </div>

    **這題在問什麼**　3.1 求 $f(x)=x$、$g(x)=x^2$ 在 $[0,1]$ 上的內積，以及各自的 norm（長度）。題目沒寫內積的定義，函數就用 $\langle f,g\rangle=\int_0^1f(x)g(x)\,dx$。其他小題（淡色）：3.2 在 [2.2](#u2-2)，3.3 在 [1.1](#u1-1)，3.4 在 [7.1](#u7-1)。

    **怎麼解**　內積：相乘再積分。norm：自己和自己的內積，再開根號。

    **詳解**

    - $\langle f,g\rangle=\int_0^1x\cdot x^2\,dx=\int_0^1x^3\,dx=\frac14$
    - $\|f\|=\sqrt{\int_0^1x^2\,dx}=\sqrt{\frac13}=\frac1{\sqrt3}$
    - $\|g\|=\sqrt{\int_0^1x^4\,dx}=\sqrt{\frac15}=\frac1{\sqrt5}$

!!! example "中正 115 Q6（10 分）"
    <div class="en-q" markdown="1">

    6 For each of the following, provide or disprove that it is an inner product on the given real vector space.

    (1) (3 pt) $\langle{(a,b)},{(c,d)}\rangle=ac-bd$ in $\mathbb R^2$.

    (2) (3 pt) $\langle A,B\rangle=\operatorname{tr}(A+B)$ on the vector space of $2\times2$ real matrices.

    (3) (4 pt) $\langle f,g\rangle=\int_0^1f'g\,dx$ on the vector space of polynomials. Note that $f'$ is the first derivative of $f$.

    </div>

    **這題在問什麼**　三個「看起來像內積」的定義，判斷是不是真的內積。provide 是 prove 的筆誤：是內積就證明，不是就舉反例。

    **怎麼解**　先猜「不是」，找違反正定（第 3 條）的例子；找不到再檢查對稱、線性。

    **詳解**

    - (1) **不是**：$\langle{(0,1)},{(0,1)}\rangle=0\cdot0-1\cdot1=-1\lt0$，違反正定。
    - (2) **不是**：$\langle-I,-I\rangle=\operatorname{tr}(-2I)=-4\lt0$，違反正定。（也不線性：$\langle2A,B\rangle=\operatorname{tr}(2A+B)$，一般不等於 $2\operatorname{tr}(A+B)$。）
    - (3) **不是**：$f=1$ 時 $f'=0$，$\langle1,1\rangle=\int_0^10\,dx=0$，但 1 不是零多項式，違反正定。（也不對稱：$\langle x,1\rangle=\int_0^11\,dx=1$，$\langle1,x\rangle=\int_0^10\,dx=0$。）

!!! example "中正 113 Q5（10 分）"
    <div class="en-q" markdown="1">

    5\. (10 points) Sketch the unit circle in $\mathbb R^2$ using the following inner product.

    $$\mathbf u\cdot\mathbf v=\frac14u_1v_1+\frac1{16}u_2v_2$$

    </div>

    **這題在問什麼**　「單位圓」是所有長度 1 的向量。但長度要用題目給的內積量，不是平常的 $\sqrt{x^2+y^2}$。畫出這些點組成的圖形。

    **怎麼解**　設 $\mathbf u={(x,y)}$。長度 1 就是 $\mathbf u\cdot\mathbf u=1$，代進內積的定義得到一條方程式，看它是什麼圖形。

    **詳解**　$\mathbf u\cdot\mathbf u=\frac14x^2+\frac1{16}y^2=1$，也就是

    $$\frac{x^2}{4}+\frac{y^2}{16}=1$$

    這是**橢圓**：和 $x$ 軸交在 ${(\pm2,0)}$，和 $y$ 軸交在 ${(0,\pm4)}$，圖在下面。換了內積，「圓」的形狀就變了。

中正 113 Q5 要畫的圖：

<figure class="fig">
<svg viewBox="0 0 300 240" style="max-width:340px" role="img" aria-label="在新的內積下長度為 1 的點組成橢圓，和 x 軸交在正負 2、和 y 軸交在正負 4。虛線是平常的單位圓。">
<path class="ax" d="M20,118 H280 M150,232 V8"/>
<circle class="dash" cx="150" cy="118" r="24"/>
<ellipse class="la" cx="150" cy="118" rx="48" ry="96"/>
<circle class="dot" cx="198" cy="118" r="3"/>
<circle class="dot" cx="102" cy="118" r="3"/>
<circle class="dot" cx="150" cy="22" r="3"/>
<circle class="dot" cx="150" cy="214" r="3"/>
<text x="207" y="138" text-anchor="middle">2</text>
<text x="91" y="138" text-anchor="middle">−2</text>
<text x="157" y="14">4</text>
<text x="157" y="232">−4</text>
<text x="284" y="112" text-anchor="end" class="sm">x</text>
<text x="142" y="16" class="sm" text-anchor="end">y</text>
<text x="205" y="70" class="ta">長度 1</text>
</svg>
<figcaption>用題目的內積量長度，長度 1 的點組成 x²/4 + y²/16 = 1 的橢圓（紅色），和 x 軸交在 ±2、和 y 軸交在 ±4。虛線是平常的單位圓。</figcaption>
</figure>

<div class="mcq" data-ans="4" markdown="1">

**C-2.**（中正 112 Q1(i)，2 分）單選題：選出**正確**的敘述（correct）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(i) Let $V$ be the real vector space of continuous function over $[-1,1]$ with the inner product $\lt f,g\gt=\int_{-1}^{1}f(x)g(x)dx$. Which one of the following statements is correct?

</div>

1. $1,e^x$ is orthogonal.
2. $1,x^2$ is orthogonal.
3. $e^x,e^{-x}$ is orthogonal.
4. $x,x^2$ is orthogonal.

??? quiz "看解析"
    **D**（原題的 (4)）。$\langle x,x^2\rangle=\int_{-1}^1x^3\,dx=0$（奇函數在對稱區間的積分是 0）。其他三個都不是 0：

    - $\int_{-1}^1e^x\,dx=e-e^{-1}$
    - $\int_{-1}^1x^2\,dx=\frac23$
    - $\int_{-1}^1e^xe^{-x}\,dx=\int_{-1}^11\,dx=2$

</div>

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-3.** $W$ 是 $\mathbb R^5$ 裡的 2 維子空間，$W^\perp$ 是幾維？

1. 2
2. 3
3. 5
4. 不一定

??? quiz "看解析"
    **B**。$\dim W+\dim W^\perp=5$，所以是 $5-2=3$。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 下面哪一個**一定對**？

1. 非零向量組成的正交集合一定線性獨立
2. 任何正交集合都線性獨立
3. $\mathbf u\times\mathbf v=\mathbf v\times\mathbf u$
4. 投影 $\operatorname{proj}_{\mathbf a}\mathbf u$ 和 $\mathbf u$ 長度一樣

??? quiz "看解析"
    **A**。設 $c_1\mathbf q_1+\cdots+c_k\mathbf q_k=\mathbf 0$，兩邊和 $\mathbf q_i$ 做內積，其他項都垂直消失，剩 $c_i\|\mathbf q_i\|^2=0$；$\mathbf q_i$ 不是零向量，所以 $c_i=0$。(B) 可能含零向量（中山 108 Q3(C) 就考這個）；(C) 差一個負號；(D) 投影通常比較短。

</div>

## 單元 7：正交矩陣、對稱矩陣、SVD {#u7}

!!! key "一句話重點"
    **對稱矩陣一定能用正交矩陣對角化**：$A=QDQ^T$。**任何矩陣都有 SVD**：$A=U\Sigma V^T$，算法是先對角化 $A^TA$。兩個都只用到單元 5 的特徵值和單元 6 的 Gram–Schmidt。中正幾乎每年一題（正交對角化、SVD 或說明題）；中山考過正交矩陣、正交對角化、SVD。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| orthogonal matrix | 正交矩陣：各欄單位正交 | An $n\times n$ matrix $B$ is orthogonal if $B^{-1}= B^T$.（中山 100） |
| symmetric matrix | 對稱矩陣：$A^T=A$ | Find a 3x3 symmetric matrix whose eigenvalues are ...（中正 108） |
| orthogonally diagonalize | 正交對角化：$A=PDP^T$，$P$ 是正交矩陣 | $A^TA$ can be orthogonally diagonalized as $QDQ^T$（中正 115） |
| diagonalizes | 讓它變成對角矩陣 | find the orthogonal matrix that diagonalizes the matrix（中山 104） |
| singular value decomposition (SVD) | 奇異值分解 | Please decompose the A by using SVD decomposition.（中山 107） |
| reduced SVD | 精簡的 SVD：只留非零的奇異值 | Find the reduced singular value decomposition of $A$.（中正 115） |
| rank 1 approximation | 最接近的 rank 1 矩陣 | Compute the rank 1 approximation of $A$.（中正 115） |
| spectral decomposition | 譜分解 | Briefly explain spectral decomposition ...（中正 112） |
| matrix factorization | 矩陣分解 | Briefly explain each of the following matrix factorization methods.（中正 110） |
| constraint | 成立條件 | specify the existing constraints for each matrix factorization（中正 110） |
| Explain your reasoning. | 說明理由 | ... ? Explain your reasoning.（中正 115） |

### 7.0 觀念課：正交矩陣、對稱矩陣、SVD 是什麼 {#u7-0}

#### 正交矩陣：反矩陣就是轉置

方陣 $Q=[\mathbf q_1\ \cdots\ \mathbf q_n]$ 的各欄**兩兩垂直、長度都是 1**（單位正交，orthonormal），就叫**正交矩陣**。

**為什麼 $Q^TQ=I$**：$Q^TQ$ 的第 ${(i,j)}$ 格是「$Q^T$ 的第 $i$ 列」乘「$Q$ 的第 $j$ 欄」，也就是 $\mathbf q_i\cdot\mathbf q_j$：

- $i=j$：自己和自己的內積 ＝ 長度平方 ＝ 1。
- $i\ne j$：兩個不同的欄互相垂直，內積 ＝ 0。

所以 $Q^TQ=I$，也就是

$$Q^{-1}=Q^T$$

反矩陣不用算，**轉置就好**。

**例子**

- 旋轉：$\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}$（[4.2](#u4-2)）
- 鏡射：$\begin{bmatrix}1&0\\0&-1\end{bmatrix}$（對 $x$ 軸翻過去）
- 對調：$\begin{bmatrix}0&1\\1&0\end{bmatrix}$（$x$、$y$ 交換）

**性質**

- 不改變長度：$\|Q\mathbf x\|=\|\mathbf x\|$。因為 $\|Q\mathbf x\|^2=(Q\mathbf x)^T(Q\mathbf x)=\mathbf x^TQ^TQ\mathbf x=\mathbf x^T\mathbf x$。同樣的算法可知內積和角度也不變：旋轉、鏡射都只是「轉一下、翻一下」。
- $\det Q=\pm1$：$\det(Q^TQ)=(\det Q)^2=\det I=1$。
- 列也是單位正交的（$QQ^T=I$ 也成立）。
- **不一定對稱**：旋轉矩陣就不對稱。

!!! trap "欄互相垂直還不夠"
    正交矩陣的欄要**單位**正交，長度不是 1 就不算。例如 $\begin{bmatrix}1&1\\1&-1\end{bmatrix}$ 的兩欄互相垂直，但長度是 $\sqrt2$，$Q^TQ=2I$，不是正交矩陣。每一欄除以 $\sqrt2$ 才是。

#### 對稱矩陣的三個好性質（譜定理）

$A^T=A$ 的實矩陣（沿著對角線對折，兩邊一樣）：

1. 特徵值**全部是實數**。
2. **不同特徵值的特徵向量互相垂直**。
3. **一定可以正交對角化**：$A=QDQ^T$，$Q$ 是正交矩陣。

第 2 點考試最常用（中正 115 Q4 就靠它），證明也短。設 $A\mathbf v_1=\lambda_1\mathbf v_1$、$A\mathbf v_2=\lambda_2\mathbf v_2$，$\lambda_1\ne\lambda_2$。把 $\mathbf v_1^TA\mathbf v_2$ 用兩種方法算：

$$\mathbf v_1^T(A\mathbf v_2)=\lambda_2\,\mathbf v_1^T\mathbf v_2$$

$$(\mathbf v_1^TA)\mathbf v_2=(A\mathbf v_1)^T\mathbf v_2=\lambda_1\,\mathbf v_1^T\mathbf v_2$$

第二行用到 $A$ 對稱：$\mathbf v_1^TA=\mathbf v_1^TA^T=(A\mathbf v_1)^T$。兩行算的是同一個數，相減得 $(\lambda_1-\lambda_2)\,\mathbf v_1\cdot\mathbf v_2=0$；$\lambda_1\ne\lambda_2$，所以 $\mathbf v_1\cdot\mathbf v_2=0$。

把 $A=QDQ^T$ 乘開，得到**譜分解**（spectral decomposition）：

$$A=\lambda_1\mathbf q_1\mathbf q_1^T+\lambda_2\mathbf q_2\mathbf q_2^T+\cdots+\lambda_n\mathbf q_n\mathbf q_n^T$$

每一項 $\mathbf q_i\mathbf q_i^T$ 是「投影到 $\mathbf q_i$ 方向」的矩陣（[4.0](#u4-0)、[6.0](#u6-0)）。所以對稱矩陣做的事是：在 $n$ 個互相垂直的方向上，各自拉長 $\lambda_i$ 倍。

**例**：$A=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，特徵值 3、1，單位特徵向量 $\mathbf q_1=\frac1{\sqrt2}{(1,1)}$、$\mathbf q_2=\frac1{\sqrt2}{(1,-1)}$（互相垂直 ✓）。

$$A=3\cdot\frac12\begin{bmatrix}1&1\\1&1\end{bmatrix}+1\cdot\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$

加起來：左上 $\frac32+\frac12=2$、右上 $\frac32-\frac12=1$，正好是 $A$ ✓。

#### SVD：每個矩陣都是「轉、拉、轉」

對角化只能用在方陣，而且要有夠多的特徵向量。**SVD（奇異值分解）每個矩陣都有**，長方形的也有：

$$A=U\Sigma V^T$$

- $A$ 是 $m\times n$。$V$（$n\times n$）、$U$（$m\times m$）是正交矩陣。
- $\Sigma$（$m\times n$，和 $A$ 一樣大）只有對角線有數 $\sigma_1\ge\sigma_2\ge\cdots\ge0$，叫**奇異值**（singular values）。
- 意思：$V^T$ 先轉一下，$\Sigma$ 沿著座標軸各拉長 $\sigma_i$ 倍，$U$ 最後再轉一下。

**核心的一句話**：$A$ 把互相垂直的單位向量 $\mathbf v_1,\mathbf v_2,\dots$ 送到**仍然互相垂直**的向量 $A\mathbf v_i=\sigma_i\mathbf u_i$（$\mathbf u_i$ 是單位向量）。寫成矩陣就是 $AV=U\Sigma$，兩邊右乘 $V^T$ 得 $A=U\Sigma V^T$。

**$\mathbf v_i$、$\sigma_i$ 怎麼找**：

$$A^TA=(U\Sigma V^T)^T(U\Sigma V^T)=V\Sigma^T\Sigma V^T$$

（中間的 $U^TU=I$ 消掉了。）右邊正是 $A^TA$ 的正交對角化，所以：

- $\sigma_i^2$ 是 $A^TA$ 的特徵值。
- $\mathbf v_i$ 是 $A^TA$ 的單位特徵向量。
- $\mathbf u_i=\dfrac{A\mathbf v_i}{\sigma_i}$。

$A^TA$ 是對稱矩陣，一定能正交對角化，所以**每個矩陣都有 SVD**。非零奇異值的個數 ＝ $\operatorname{rank}A$。

**例**：$A=\begin{bmatrix}2&2\\-1&1\end{bmatrix}$。

1. $A^TA=\begin{bmatrix}5&3\\3&5\end{bmatrix}$，特徵值 8、2，$\sigma_1=\sqrt8=2\sqrt2$、$\sigma_2=\sqrt2$。
2. 特徵向量 $\mathbf v_1=\frac1{\sqrt2}{(1,1)}$、$\mathbf v_2=\frac1{\sqrt2}{(1,-1)}$。
3. $A\mathbf v_1=\frac1{\sqrt2}{(4,0)}={(2\sqrt2,0)}$，除以 $\sigma_1$ 得 $\mathbf u_1={(1,0)}$；$A\mathbf v_2=\frac1{\sqrt2}{(0,-2)}={(0,-\sqrt2)}$，除以 $\sigma_2$ 得 $\mathbf u_2={(0,-1)}$。

$$A=\underbrace{\begin{bmatrix}1&0\\0&-1\end{bmatrix}}_{U}\underbrace{\begin{bmatrix}2\sqrt2&0\\0&\sqrt2\end{bmatrix}}_{\Sigma}\underbrace{\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}}_{V^T}$$

驗算：$U\Sigma=\begin{bmatrix}2\sqrt2&0\\0&-\sqrt2\end{bmatrix}$，再乘 $V^T$：第 1 列 $2\sqrt2\cdot\frac1{\sqrt2}{(1,1)}={(2,2)}$，第 2 列 $-\sqrt2\cdot\frac1{\sqrt2}{(1,-1)}={(-1,1)}$，正好是 $A$ ✓。

<figure class="fig">
<svg viewBox="0 0 300 130" style="max-width:380px" role="img" aria-label="左邊是單位圓和互相垂直的單位向量 v1、v2。乘上 A 以後，單位圓變成橢圓，v1、v2 變成仍然互相垂直的 sigma1 u1 和 sigma2 u2，長度分別是 2 根號 2 和根號 2。">
<path class="ax" d="M12,66 H92 M52,106 V26"/>
<path class="ax" d="M124,66 H300 M212,116 V16"/>
<circle class="ln" cx="52" cy="66" r="28"/>
<ellipse class="ln" cx="212" cy="66" rx="79.2" ry="39.6"/>
<path class="arw-a" d="M52,66 L66.1,51.9"/>
<path class="ah-a" d="M71.8,46.2 L68.3,56.8 L61.2,49.7 Z"/>
<path class="arw-b" d="M52,66 L66.1,80.1"/>
<path class="ah-b" d="M71.8,85.8 L61.2,82.3 L68.3,75.2 Z"/>
<path class="ax" d="M56.9,61.1 L61.9,66 L56.9,70.9"/>
<text x="75.8" y="44.2" class="ta">v₁</text>
<text x="75.8" y="97.8" class="tb">v₂</text>
<path class="arw" d="M96,66 L120,66"/>
<path class="ah" d="M128,66 L118,71 L118,61 Z"/>
<text x="111" y="57" text-anchor="middle">A</text>
<path class="arw-a" d="M212,66 L283.2,66"/>
<path class="ah-a" d="M291.2,66 L281.2,71 L281.2,61 Z"/>
<path class="arw-b" d="M212,66 L212,97.6"/>
<path class="ah-b" d="M212,105.6 L207,95.6 L217,95.6 Z"/>
<path class="ax" d="M219,66 L219,73 L212,73"/>
<text x="287.2" y="58" class="ta" text-anchor="end">σ₁u₁</text>
<text x="218" y="97.6" class="tb">σ₂u₂</text>
<text x="52" y="122" class="sm" text-anchor="middle">單位圓</text>
<text x="264" y="122" class="sm" text-anchor="middle">橢圓</text>
</svg>
<figcaption>上面例子的 A 把單位圓變成橢圓。左邊互相垂直的單位向量 v₁、v₂，被 A 送到右邊、仍然互相垂直的 Av₁ = (2√2, 0) 和 Av₂ = (0, −√2)。它們的長度 2√2、√2 就是奇異值，方向就是 u₁、u₂。</figcaption>
</figure>

!!! read "還不懂？看別人怎麼講"
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 13 集「換基底」、第 14 集「特徵向量與特徵值」。看懂「換一組基底來看同一個轉換」之後，正交對角化就是「換成一組互相垂直的基底」，SVD 則是「輸入、輸出各換一組互相垂直的基底」。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 25 講 Symmetric Matrices and Positive Definiteness](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-25-symmetric-matrices-and-positive-definiteness/) 前半段講譜定理和 $A=Q\Lambda Q^T$；[第 29 講 Singular Value Decomposition](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/) 從「把垂直的 $\mathbf v$ 送到垂直的 $\mathbf u$」講 SVD，和上面的推法一樣。
    - **課本**：Anton《Elementary Linear Algebra》的 Orthogonal Diagonalization 和 Singular Value Decomposition 兩節。中山、中正的題目都很接近它的例題。

#### 換你試試（答案就在下面，先遮住）

**T-1.** $\begin{bmatrix}\frac35&-\frac45\\\frac45&\frac35\end{bmatrix}$ 是正交矩陣嗎？反矩陣是什麼？

??? quiz "看答案"
    兩欄長度都是 $\sqrt{\frac9{25}+\frac{16}{25}}=1$ ✓；兩欄內積 $\frac35\cdot(-\frac45)+\frac45\cdot\frac35=0$ ✓。所以**是**正交矩陣（它是旋轉，$\cos\theta=\frac35$、$\sin\theta=\frac45$）。

    反矩陣 ＝ 轉置 $\begin{bmatrix}\frac35&\frac45\\-\frac45&\frac35\end{bmatrix}$。

### 7.1 正交矩陣 {#u7-1}

**怎麼判斷**：檢查每一欄長度是 1、任兩欄內積是 0；或直接算 $Q^TQ$ 看是不是 $I$。是的話，反矩陣就是轉置。

!!! example "中山乙組 100 Q3.4（5%）"
    <div class="en-q" markdown="1">

    3\. (25%)

    <div class="dim" markdown="1">

    3.1 (10%) Given $f(x)=x$, $g(x)=x^2$, find the *Inner Product* and *norms* of $f(x)$ and $g(x)$ on the interval $0\le x\le 1$.

    3.2 (5%) Let $B=\begin{bmatrix}2&1&-1\\1&-3&1\\1&3&-3\end{bmatrix}$, find $B^{-1}$.

    3.3 (5%) Find the rank of matrix $B$, *Rank*$(B)$, where $B=\begin{bmatrix}3&1&4&0\\1&0&1&-2\\2&1&3&2\end{bmatrix}$.

    </div>

    3.4 (5%) An $n\times n$ matrix $B$ is orthogonal if $B^{-1}= B^T$. Determine whether $B=\begin{bmatrix}\frac{\sqrt3}{2}&\frac{1}{-2}\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$ is orthogonal and find $B^{-1}$.

    </div>

    **這題在問什麼**　題目先給定義：$B^{-1}=B^T$ 的方陣叫正交矩陣。判斷這個 $2\times2$ 的 $B$ 是不是正交矩陣，並求 $B^{-1}$。矩陣右上角印成 $\frac1{-2}$，就是 $-\frac12$。其他小題（淡色）：3.1 在 [6.5](#u6-5)，3.2 在 [2.2](#u2-2)，3.3 在 [1.1](#u1-1)。

    **怎麼解**　算 $B^TB$。等於 $I$ 就是正交矩陣，而且 $B^{-1}=B^T$。

    **詳解**　$B=\begin{bmatrix}\frac{\sqrt3}2&-\frac12\\\frac12&\frac{\sqrt3}2\end{bmatrix}$。$B^TB$ 的四格就是兩欄互相內積：

    - (1,1)：第 1 欄長度平方 $\frac34+\frac14=1$
    - (2,2)：第 2 欄長度平方 $\frac14+\frac34=1$
    - (1,2)、(2,1)：兩欄內積 $-\frac{\sqrt3}4+\frac{\sqrt3}4=0$

    所以 $B^TB=I$，**$B$ 是正交矩陣**，而且

    $$B^{-1}=B^T=\begin{bmatrix}\frac{\sqrt3}2&\frac12\\-\frac12&\frac{\sqrt3}2\end{bmatrix}$$

    $B$ 其實是逆時針轉 30° 的旋轉矩陣（$\cos30^\circ=\frac{\sqrt3}2$、$\sin30^\circ=\frac12$），反矩陣就是順時針轉回 30°。

正交矩陣的其他考古題：中山 111 Q2 的旋轉矩陣在 [4.2](#u4-2)；中正 109 Q4、110 Q4（補第三個向量，湊成單位正交基底）在 [4.4](#u4-4)。

### 7.2 正交對角化 {#u7-2}

**步驟模板**（$A$ 對稱）

1. 求特徵值（[5.1](#u5-1)）。題目給了就直接用。
2. 每個特徵值求特徵向量（解 $(A-\lambda I)\mathbf x=\mathbf 0$）。
3. **重根的特徵空間**裡，用 Gram–Schmidt（[6.3](#u6-3)）把基底變成互相垂直。不同特徵值的特徵向量自動垂直（7.0 證明過），不用處理。
4. 每個向量正規化，依序排成 $Q$；特徵值照同樣順序放進 $D$，$A=QDQ^T$。
5. **驗算**：$Q$ 的欄兩兩內積是 0，而且 $A\mathbf q_i=\lambda_i\mathbf q_i$。

為什麼第 3 步只在同一個特徵空間裡做？同一個特徵值的特徵向量，任意組合還是特徵向量：

$$A(a\mathbf x+b\mathbf y)=a\lambda\mathbf x+b\lambda\mathbf y=\lambda(a\mathbf x+b\mathbf y)$$

所以 Gram–Schmidt 做出來的新向量還是特徵向量。不同特徵值的向量混在一起做，就不是特徵向量了。

!!! example "中正 109 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) The matrix $A=\begin{bmatrix}-1&1&-1\\1&-1&-1\\-1&-1&-1\end{bmatrix}$ has eigenvalues $1$, $-2$ and $-2$. Find an orthogonal matrix $P$ and a diagonal matrix $D$ such that $A=PDP^T$.

    </div>

    **這題在問什麼**　$A$ 是對稱矩陣，特徵值已經給了（$-2$ 是重根）。求正交矩陣 $P$ 和對角矩陣 $D$，讓 $A=PDP^T$，也就是正交對角化。

    **怎麼解**　照步驟模板。$\lambda=-2$ 是重根，特徵空間是 2 維，要在裡面做 Gram–Schmidt。

    **詳解**

    **$\lambda=1$**：$A-I=\begin{bmatrix}-2&1&-1\\1&-2&-1\\-1&-1&-2\end{bmatrix}$。只有一個自由變數時，前兩列的外積就是解（[5.1](#u5-1)）：${(-2,1,-1)}\times{(1,-2,-1)}={(-3,-3,3)}$，取 ${(-1,-1,1)}$。

    **$\lambda=-2$**：$A+2I=\begin{bmatrix}1&1&-1\\1&1&-1\\-1&-1&1\end{bmatrix}$，三列都是同一條 $x_1+x_2-x_3=0$。這是一個平面，找兩個不平行的解：${(-1,1,0)}$、${(1,0,1)}$。

    這兩個內積是 $-1$，不垂直。Gram–Schmidt：

    $$(1,0,1)-\frac{-1}{2}(-1,1,0)=\Big(\frac12,\frac12,1\Big)$$

    乘 2 取 ${(1,1,2)}$（代入 $x_1+x_2-x_3$ 是 0，還在特徵空間裡）。

    三個向量的長度是 $\sqrt3$、$\sqrt2$、$\sqrt6$，正規化後排起來：

    $$P=\begin{bmatrix}-\frac1{\sqrt3}&-\frac1{\sqrt2}&\frac1{\sqrt6}\\-\frac1{\sqrt3}&\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&0&\frac2{\sqrt6}\end{bmatrix}$$

    $$D=\begin{bmatrix}1&0&0\\0&-2&0\\0&0&-2\end{bmatrix}$$

!!! example "中山乙組 104 Q5（16%）"
    <div class="en-q" markdown="1">

    5\. (16%) The matrix $A=\begin{bmatrix}0&1&0\\1&-2&0\\0&0&3\end{bmatrix}$,

    5.1 (6%) Please find the eigenvalues.

    5.2 (6%) Please find, for each eigenvalue, the corresponding eigenvector of the matrix.

    5.3 (4%) Please also find the orthogonal matrix that diagonalizes the matrix.

    </div>

    **這題在問什麼**　$A$ 是對稱矩陣。5.1 求特徵值，5.2 每個特徵值求特徵向量，5.3 求讓 $A$ 對角化的正交矩陣 $Q$（$Q^TAQ$ 是對角矩陣）。

    **怎麼解**　第 3 列只有對角線有數，沿第 3 列展開最快。三個特徵值都不同，特徵向量自動垂直，5.3 只要正規化。

    **詳解 5.1**　沿第 3 列展開：

    $$\det(A-\lambda I)=(3-\lambda)\big[(-\lambda)(-2-\lambda)-1\big]$$

    $$=(3-\lambda)(\lambda^2+2\lambda-1)$$

    $\lambda^2+2\lambda-1=0$ 用公式解：$\lambda=\frac{-2\pm\sqrt{4+4}}2=-1\pm\sqrt2$。特徵值是 $3$、$-1+\sqrt2$、$-1-\sqrt2$。

    **詳解 5.2**　$\lambda=3$：$A-3I$ 的前兩列是 $-3x_1+x_2=0$、$x_1-5x_2=0$，只有 $x_1=x_2=0$；$x_3$ 自由。特徵向量 ${(0,0,1)}$。

    $\lambda=-1\pm\sqrt2$：$A-\lambda I$ 的第 1 列是 $-\lambda x_1+x_2=0$，所以 $x_2=\lambda x_1$；第 3 列 $(3-\lambda)x_3=0$，所以 $x_3=0$。特徵向量 ${(1,\lambda,0)}$：

    - $\lambda=-1+\sqrt2$：${(1,\ -1+\sqrt2,\ 0)}$
    - $\lambda=-1-\sqrt2$：${(1,\ -1-\sqrt2,\ 0)}$

    **詳解 5.3**　三個特徵值不同，特徵向量自動垂直。長度平方：$1+(-1+\sqrt2)^2=1+(3-2\sqrt2)=4-2\sqrt2$，另一個是 $4+2\sqrt2$，第三個是 1。每一欄除以自己的長度：

    $$Q=\begin{bmatrix}\frac1{\sqrt{4-2\sqrt2}}&\frac1{\sqrt{4+2\sqrt2}}&0\\\frac{-1+\sqrt2}{\sqrt{4-2\sqrt2}}&\frac{-1-\sqrt2}{\sqrt{4+2\sqrt2}}&0\\0&0&1\end{bmatrix}$$

    $$Q^TAQ=\begin{bmatrix}-1+\sqrt2&0&0\\0&-1-\sqrt2&0\\0&0&3\end{bmatrix}$$

    數字醜沒關係，寫清楚「每一欄除以自己的長度」就拿得到分。

!!! example "中正 108 Q4（7%）"
    <div class="en-q" markdown="1">

    4\. (7%) Find a 3x3 symmetric matrix whose eigenvalues are $\lambda_1=4$, $\lambda_2=2$, $\lambda_3=0$ and for which the corresponding eigenvectors are $\mathbf v_1={(1,1,0)}^T$, $\mathbf v_2={(0,0,1)}^T$, $\mathbf v_3={(-1,1,0)}^T$.

    </div>

    **這題在問什麼**　給三個特徵值和對應的特徵向量，求一個**對稱**矩陣 $A$。

    **怎麼解**　先驗三個向量兩兩垂直：${(1,1,0)}\cdot{(-1,1,0)}=0$，另外兩對也是 0。所以正規化後就是正交矩陣 $Q$，$A=QDQ^T$。用譜分解最快，而且 $\lambda_3=0$ 那一項是 0，不用算：

    $$A=4\mathbf q_1\mathbf q_1^T+2\mathbf q_2\mathbf q_2^T$$

    **記得先正規化**：$\mathbf q_1=\frac1{\sqrt2}{(1,1,0)}$，所以 $\mathbf q_1\mathbf q_1^T$ 前面有 $\frac12$。

    **詳解**

    $$\mathbf q_1\mathbf q_1^T=\frac12\begin{bmatrix}1&1&0\\1&1&0\\0&0&0\end{bmatrix}$$

    $$\mathbf q_2\mathbf q_2^T=\begin{bmatrix}0&0&0\\0&0&0\\0&0&1\end{bmatrix}$$

    $$A=4\cdot\frac12\begin{bmatrix}1&1&0\\1&1&0\\0&0&0\end{bmatrix}+2\begin{bmatrix}0&0&0\\0&0&0\\0&0&1\end{bmatrix}$$

    $$=\begin{bmatrix}2&2&0\\2&2&0\\0&0&2\end{bmatrix}$$

!!! example "中正 115 Q4（5 分）"
    <div class="en-q" markdown="1">

    4 (5 pt) Is there a $3\times3$ symmetric matrix with eigenvalues $\lambda_1=-1$, $\lambda_2=3$, $\lambda_3=7$, and corresponding eigenvectors $v_1=\begin{bmatrix}0&1&-1\end{bmatrix}$, $v_2=\begin{bmatrix}2&0&0\end{bmatrix}$, $v_3=\begin{bmatrix}-3&2&-2\end{bmatrix}$ ? Explain your reasoning.

    </div>

    **這題在問什麼**　有沒有一個 3×3 **對稱**矩陣，特徵值是 $-1,3,7$，對應的特徵向量是這三個？（向量印成橫的，當成一般的向量看就好。）要說明理由。

    **怎麼解**　三個特徵值都不同。對稱矩陣「不同特徵值的特徵向量一定垂直」（7.0），所以檢查這三個向量是不是兩兩垂直。

    **詳解**　$v_1\cdot v_3=0\cdot(-3)+1\cdot2+(-1)(-2)=4\ne0$，不垂直，所以**沒有**這樣的對稱矩陣。（$v_2\cdot v_3=-6$ 也不是 0。）

    其實還有更強的理由：$v_3=2v_1-\frac32v_2$，三個向量線性相依。不同特徵值的特徵向量一定線性獨立（這也是 [5.2](#u5-2)「特徵值全部不同就一定能對角化」的原因），所以**任何** 3×3 矩陣，對稱或不對稱，都不可能有這三組特徵值和特徵向量。

#### 換你試試

**T-1.** 正交對角化 $A=\begin{bmatrix}2&1&1\\1&2&1\\1&1&2\end{bmatrix}$。

??? quiz "看答案"
    $A=I+J$（$J$ 是全部是 1 的矩陣）。$J$ 的 rank 是 1，特徵值是 $3,0,0$（$J{(1,1,1)}=3{(1,1,1)}$），所以 $A$ 的特徵值是 $4,1,1$。

    $\lambda=4$：${(1,1,1)}$。$\lambda=1$：$A-I=J$，只剩 $x_1+x_2+x_3=0$，基底 ${(1,-1,0)}$、${(1,0,-1)}$，Gram–Schmidt 得 ${(1,1,-2)}$（和 6.2 的中正 108 Q5 一樣）。

    $$Q=\begin{bmatrix}\frac1{\sqrt3}&\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&-\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&0&-\frac2{\sqrt6}\end{bmatrix}$$

    $$D=\operatorname{diag}(4,1,1)$$

    **驗算**：${(1,1,1)}$、${(1,-1,0)}$、${(1,1,-2)}$ 兩兩內積都是 0 ✓；$A{(1,1,-2)}={(1,1,-2)}$ ✓。

### 7.3 SVD 的算法 {#u7-3}

**步驟模板**（就是 7.0 的推導，照順序做）

1. 算 $A^TA$（$n\times n$ 對稱）。求特徵值，**由大到小**排：$\lambda_1\ge\lambda_2\ge\cdots\ge0$。奇異值 $\sigma_i=\sqrt{\lambda_i}$。
2. $A^TA$ 的單位正交特徵向量 $\mathbf v_1,\dots,\mathbf v_n$（同樣順序）排成 $V$。
3. $\sigma_i\gt0$ 的，算 $\mathbf u_i=\dfrac{A\mathbf v_i}{\sigma_i}$（自動是單位向量，而且互相垂直）。
4. 如果 $U$ 還缺欄（$m$ 比非零奇異值的個數多），補上和前面都垂直的單位向量（3 維可以用外積）。
5. $A=U\Sigma V^T$。**reduced SVD** 只留 $\sigma_i\gt0$ 的部分：$A=\sigma_1\mathbf u_1\mathbf v_1^T+\cdots+\sigma_r\mathbf u_r\mathbf v_r^T$（$r$ 是 rank）。
6. **驗算**：$\|\mathbf u_i\|$ 應該是 1。不是 1，就是前面算錯了（或題目印錯，見中正 115 Q7）。

**為什麼 $\mathbf u_i$ 自動是單位向量**：$\|A\mathbf v_i\|^2=\mathbf v_i^TA^TA\mathbf v_i=\lambda_i\mathbf v_i^T\mathbf v_i=\lambda_i=\sigma_i^2$，所以 $\|A\mathbf v_i\|=\sigma_i$，除以 $\sigma_i$ 長度剛好是 1。$i\ne j$ 時同樣算 $\mathbf v_i^TA^TA\mathbf v_j=\lambda_j\mathbf v_i^T\mathbf v_j=0$，所以 $A\mathbf v_i$、$A\mathbf v_j$ 互相垂直。

**rank $k$ 近似**：只留最大的 $k$ 項 $\sigma_1\mathbf u_1\mathbf v_1^T+\cdots+\sigma_k\mathbf u_k\mathbf v_k^T$，是所有 rank $k$ 矩陣裡最接近 $A$ 的。中正 115 Q7(2) 的 rank 1 approximation 就是只留第一項。

!!! example "中山乙組 107 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) Let matrix $A=\begin{bmatrix}1&1\\1&1\\0&0\end{bmatrix}$. Please decompose the A by using SVD decomposition.

    </div>

    **這題在問什麼**　求 $3\times2$ 矩陣 $A$ 的 SVD：$A=U\Sigma V^T$。

    **怎麼解**　步驟模板。$A$ 的 rank 是 1，只有一個非零奇異值，$U$ 要補兩欄。

    **詳解**

    1. $A^TA=\begin{bmatrix}2&2\\2&2\end{bmatrix}$，特徵值 4、0（trace 4、det 0），$\sigma_1=2$、$\sigma_2=0$。
    2. $\lambda=4$：$\mathbf v_1=\frac1{\sqrt2}{(1,1)}$；$\lambda=0$：$\mathbf v_2=\frac1{\sqrt2}{(1,-1)}$。
    3. $\mathbf u_1=\frac{A\mathbf v_1}{2}=\frac12\cdot\frac1{\sqrt2}{(2,2,0)}=\frac1{\sqrt2}{(1,1,0)}$。
    4. 補 $U$ 的另外兩欄：和 $\mathbf u_1$ 垂直的單位向量，例如 $\frac1{\sqrt2}{(1,-1,0)}$、${(0,0,1)}$。

    所以 $A=U\Sigma V^T$，其中

    $$U=\begin{bmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}&0\\\frac1{\sqrt2}&-\frac1{\sqrt2}&0\\0&0&1\end{bmatrix},\quad\Sigma=\begin{bmatrix}2&0\\0&0\\0&0\end{bmatrix}$$

    $$V^T=\begin{bmatrix}\frac1{\sqrt2}&\frac1{\sqrt2}\\\frac1{\sqrt2}&-\frac1{\sqrt2}\end{bmatrix}$$

    $\Sigma$ 和 $A$ 一樣是 $3\times2$。

!!! example "中正 115 Q7（10 分）"
    <div class="en-q" markdown="1">

    7 Consider the following matrix.

    $$A=\begin{bmatrix}2&-2&1\\-4&-9&-8\end{bmatrix}$$

    Suppose we know that $A^TA$ can be orthogonally diagonalized as $QDQ^T$, in which

    $$D=\begin{bmatrix}144&0&0\\0&9&0\\0&0&0\end{bmatrix}\ \text{and}$$

    $$Q=\begin{bmatrix}1/3&2/3&2/3\\2/3&-2/3&1/3\\2/3&1/3&-2/3\end{bmatrix}.$$

    (1) (8 pt) Find the reduced singular value decomposition of $A$.

    (2) (2 pt) Compute the rank 1 approximation of $A$.

    </div>

    **這題在問什麼**　已經告訴你 $A^TA=QDQ^T$：$D$ 是 $A^TA$ 的特徵值，$Q$ 的欄是單位特徵向量。(1) 求 reduced SVD；(2) 求最接近 $A$ 的 rank 1 矩陣。

    **怎麼解**　$D$ 給了 $\sigma_i^2$，$Q$ 給了 $\mathbf v_i$，剩下用 $\mathbf u_i=A\mathbf v_i/\sigma_i$。不過題目的 $A$ 有一格印錯，要先找出來。

    **題目印錯了**　用印出來的 $A$ 算 $A^TA$ 的第 (1,2) 格：$A$ 的第 1 欄 ${(2,-4)}$ 和第 2 欄 ${(-2,-9)}$ 的內積是 $-4+36=32$。用 $QDQ^T=144\mathbf q_1\mathbf q_1^T+9\mathbf q_2\mathbf q_2^T$ 算同一格：$144\cdot\frac{1\cdot2}9+9\cdot\frac{2\cdot(-2)}9=32-4=28$。**對不上**。

    如果 $a_{22}=-8$，內積變成 $-4+32=28$，其他格也全部吻合，所以題目的 $-9$ 應該是 $-8$ 的印刷錯誤，下面用 $a_{22}=-8$ 作答。

    **詳解 (1)**　用 $A=\begin{bmatrix}2&-2&1\\-4&-8&-8\end{bmatrix}$。

    - 奇異值：$\sigma_1=\sqrt{144}=12$、$\sigma_2=\sqrt9=3$（0 不放進 reduced SVD）。
    - $\mathbf v_1=\frac13{(1,2,2)}$、$\mathbf v_2=\frac13{(2,-2,1)}$：$Q$ 的前兩欄。
    - $A\mathbf v_1=\frac13{(2-4+2,\ -4-16-16)}={(0,-12)}$，$\mathbf u_1=\frac{A\mathbf v_1}{12}={(0,-1)}$。
    - $A\mathbf v_2=\frac13{(4+4+1,\ -8+16-8)}={(3,0)}$，$\mathbf u_2=\frac{A\mathbf v_2}{3}={(1,0)}$。

    $$A=\begin{bmatrix}0&1\\-1&0\end{bmatrix}\begin{bmatrix}12&0\\0&3\end{bmatrix}\begin{bmatrix}\frac13&\frac23&\frac23\\\frac23&-\frac23&\frac13\end{bmatrix}$$

    **詳解 (2)**　rank 1 近似只留最大的奇異值那一項：

    $$12\,\mathbf u_1\mathbf v_1^T=12\begin{bmatrix}0\\-1\end{bmatrix}\cdot\frac13\begin{bmatrix}1&2&2\end{bmatrix}$$

    $$=\begin{bmatrix}0&0&0\\-4&-8&-8\end{bmatrix}$$

!!! example "中山乙組 115 Q3（15%）"
    <div class="en-q" markdown="1">

    B\. Linear algebra

    3\. (15%) Find matrices $\mathbf B$ and $\mathbf C$ of rank 1 to satisfy $\mathbf M=\mathbf B+\mathbf C$ where

    $$\mathbf M=\begin{bmatrix}1&-1\\1&1\end{bmatrix}$$

    </div>

    **這題在問什麼**　把 $\mathbf M$ 拆成兩個 rank 1 矩陣的和。答案不唯一，給一組，並說明兩個都是 rank 1。

    **怎麼解**　rank 1 矩陣就是「只有一個方向」的矩陣：每一欄都是同一個向量的倍數（$\mathbf u\mathbf v^T$ 的樣子）。最快的做法是**按欄拆開**：每個矩陣只留 $\mathbf M$ 的一欄，其他欄補 0。

    **詳解**

    $$\mathbf B=\begin{bmatrix}1&0\\1&0\end{bmatrix},\qquad\mathbf C=\begin{bmatrix}0&-1\\0&1\end{bmatrix}$$

    $\mathbf B$、$\mathbf C$ 都不是零矩陣，而且只有一欄非零，rank 都是 1；$\mathbf B+\mathbf C=\mathbf M$。按列拆也可以：$\begin{bmatrix}1&-1\\0&0\end{bmatrix}+\begin{bmatrix}0&0\\1&1\end{bmatrix}$。

    **用 SVD 的看法**：$\mathbf M^T\mathbf M=2I$，$\sigma_1=\sigma_2=\sqrt2$，

    $$\mathbf M=\sqrt2\,\mathbf u_1\mathbf v_1^T+\sqrt2\,\mathbf u_2\mathbf v_2^T$$

    兩項各是 rank 1。$\mathbf M^T\mathbf M=2I$ 時，任何一對單位正交的 $\mathbf v_1,\mathbf v_2$ 都可以；取 $\mathbf v_1={(1,0)}$、$\mathbf v_2={(0,1)}$，得 $\mathbf u_1=\frac1{\sqrt2}{(1,1)}$、$\mathbf u_2=\frac1{\sqrt2}{(-1,1)}$，兩項正好就是上面按欄拆的 $\mathbf B$、$\mathbf C$。

#### 換你試試

**T-1.** 求 $A=\begin{bmatrix}1&0\\1&1\\0&1\end{bmatrix}$ 的奇異值和 reduced SVD。

??? quiz "看答案"
    $A^TA=\begin{bmatrix}2&1\\1&2\end{bmatrix}$，特徵值 3、1（7.0 的例子），$\sigma_1=\sqrt3$、$\sigma_2=1$。$\mathbf v_1=\frac1{\sqrt2}{(1,1)}$、$\mathbf v_2=\frac1{\sqrt2}{(1,-1)}$。

    $\mathbf u_1=\frac{A\mathbf v_1}{\sqrt3}=\frac1{\sqrt6}{(1,2,1)}$，$\mathbf u_2=\frac{A\mathbf v_2}{1}=\frac1{\sqrt2}{(1,0,-1)}$。

    reduced SVD：$A=\sqrt3\,\mathbf u_1\mathbf v_1^T+1\cdot\mathbf u_2\mathbf v_2^T$，也就是 $U_r=[\mathbf u_1\ \mathbf u_2]$（$3\times2$）、$\Sigma_r=\operatorname{diag}{(\sqrt3,1)}$、$V_r=[\mathbf v_1\ \mathbf v_2]$。

    **驗算**：$\|\mathbf u_1\|=\sqrt{\frac{1+4+1}6}=1$ ✓，$\mathbf u_1\cdot\mathbf u_2=\frac{1+0-1}{\sqrt{12}}=0$ ✓。

**T-2.** $3\times5$ 矩陣的 SVD 裡，$U$、$\Sigma$、$V$ 各是多大？最多有幾個非零奇異值？

??? quiz "看答案"
    $U$ 是 $3\times3$、$\Sigma$ 是 $3\times5$（和 $A$ 一樣大）、$V$ 是 $5\times5$。非零奇異值的個數 ＝ rank $\le3$。

### 7.4 說明題：QR、SVD、譜分解（中正 110 Q5、112 Q2） {#u7-4}

中正會出「簡要說明某某分解，並寫出成立條件」。每一種分解都說清楚下面四件事，得分點就都有了：

1. **對象和條件**：什麼矩陣才有（constraint）。
2. **形式**：$A=\cdots$，每個矩陣是什麼形狀、有什麼性質。
3. **怎麼算**：一兩句。
4. **用途或重要性質**：一兩句。

!!! example "中正 110 Q5（10 分）"
    <div class="en-q" markdown="1">

    5\.(10 points) Briefly explain each of the following matrix factorization methods. You also need to specify the existing constraints for each matrix factorization.

    (a) (5 points) QR decomposition

    (b) (5 points) Singular value decomposition

    </div>

    **這題在問什麼**　簡要說明 QR 分解和 SVD，並寫出各自的成立條件（constraints：什麼樣的矩陣才能這樣分解）。

    **怎麼解**　兩種分解各照上面的四件事寫：條件、形式、怎麼算、用途。關鍵的差別在條件：QR 要欄獨立，SVD 沒有條件。

    **詳解**

    **(a) QR 分解**

    - **條件**：$A$ 是 $m\times n$，**欄（column）線性獨立**。
    - **形式**：$A=QR$。$Q$ 是 $m\times n$，欄是單位正交（orthonormal）的；$R$ 是 $n\times n$ 的可逆上三角矩陣，對角線取正數。
    - **怎麼算**：對 $A$ 的欄做 Gram–Schmidt（[6.3](#u6-3)），正規化後就是 $Q$ 的欄；$R$ 的元素 $r_{ij}=\mathbf q_i\cdot\mathbf a_j$。
    - **用途**：最小平方解滿足 $R\hat{\mathbf x}=Q^T\mathbf b$，上三角從最後一列往回代就解出來。

    **(b) SVD（奇異值分解）**

    - **條件**：**沒有**，每一個 $m\times n$ 矩陣都有。
    - **形式**：$A=U\Sigma V^T$。$U$（$m\times m$）、$V$（$n\times n$）是正交矩陣；$\Sigma$（$m\times n$）只有對角線有值，$\sigma_1\ge\sigma_2\ge\cdots\ge0$。
    - **怎麼算**：奇異值是 $A^TA$ 特徵值的平方根；$V$ 的欄是 $A^TA$ 的單位正交特徵向量；$\mathbf u_i=A\mathbf v_i/\sigma_i$。
    - **性質**：非零奇異值的個數 ＝ $\operatorname{rank}A$；只留最大的 $k$ 項，就是最好的 rank $k$ 近似。

!!! example "中正 112 Q2（10 分）"
    <div class="en-q" markdown="1">

    2\. (10 points)

    (a) (5 points) Briefly explain spectral decomposition about matrix property, eigenvalues and diagonalization. Then give the definition of spectral decomposition.

    (b) (5 points) Briefly explain singular value decomposition about matrix property, singular values, diagonalization and orthonormal matrices. Then give the definition of singular value decomposition.

    </div>

    **這題在問什麼**　(a) 從「矩陣要有什麼性質、特徵值、對角化」三方面說明譜分解，再寫出定義。(b) 從「矩陣性質、奇異值、對角化、單位正交矩陣」四方面說明 SVD，再寫出定義。題目列出的關鍵字就是得分點，每一個都要寫到。

    **怎麼解**　照題目給的關鍵字一項一項寫，最後寫出定義的式子。差別在對象：譜分解只對**對稱矩陣**成立；SVD 對**任何矩陣**都成立，被正交對角化的是 $A^TA$。

    **詳解**

    **(a) 譜分解（spectral decomposition）**

    - **矩陣性質**：$A$ 是實對稱矩陣（$A=A^T$）。
    - **特徵值**：全部是實數；不同特徵值的特徵向量互相垂直。
    - **對角化**：$A$ 可以正交對角化，$A=QDQ^T$。$Q$ 是正交矩陣，欄是單位特徵向量；$D$ 是特徵值排成的對角矩陣。
    - **定義**：把 $QDQ^T$ 乘開，就是譜分解：

    $$A=\lambda_1\mathbf q_1\mathbf q_1^T+\cdots+\lambda_n\mathbf q_n\mathbf q_n^T$$

    每一項的 $\mathbf q_i\mathbf q_i^T$ 是投影到特徵向量 $\mathbf q_i$ 方向的投影矩陣。

    **(b) SVD**

    - **矩陣性質**：任何 $m\times n$ 矩陣都可以，不必是方陣，也不必對稱。
    - **奇異值**：$\sigma_i=\sqrt{\lambda_i(A^TA)}$，由大排到小，$\sigma_1\ge\sigma_2\ge\cdots\ge0$；非零的個數是 $\operatorname{rank}A$。
    - **對角化**：$A^TA=V(\Sigma^T\Sigma)V^T$，這是對稱矩陣 $A^TA$ 的正交對角化。
    - **單位正交矩陣**：$U$、$V$ 的欄都是單位正交的。
    - **定義**：$A=U\Sigma V^T$，乘開是 $\sigma_1\mathbf u_1\mathbf v_1^T+\cdots+\sigma_r\mathbf u_r\mathbf v_r^T$，其中 $\mathbf u_i=A\mathbf v_i/\sigma_i$。

| 分解 | 對象 | 條件 | 形式 |
|---|---|---|---|
| 對角化 | 方陣 | 有 $n$ 個獨立特徵向量 | ${A=PDP^{-1}}$ |
| 譜分解（正交對角化） | 方陣 | **對稱** | ${A=QDQ^T}$ |
| QR | ${m\times n}$ | **欄獨立** | ${A=QR}$ |
| LU | 方陣 | 消去時不用換列 | ${A=LU}$ |
| SVD | **任何矩陣** | 無 | ${A=U\Sigma V^T}$ |

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** $Q$ 是正交矩陣。哪一個**不一定**對？

1. $Q^{-1}=Q^T$
2. $Q=Q^T$
3. $\det Q=\pm1$
4. $\|Q\mathbf x\|=\|\mathbf x\|$

??? quiz "看解析"
    **B**。旋轉 90° 的矩陣 $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ 是正交矩陣，但轉置是 $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$，不對稱。中山 108 Q3(D) 考過。(A)(C)(D) 在 7.0 都證明過。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 哪一個矩陣**一定**可以正交對角化？

1. 可逆矩陣
2. 正交矩陣
3. 上三角矩陣
4. 實對稱矩陣

??? quiz "看解析"
    **D**。這就是譜定理。而且反過來也對：可以正交對角化的實矩陣一定對稱（$A=QDQ^T$ 轉置還是自己）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** $A$ 是 $4\times3$ 矩陣，$A^TA$ 的特徵值是 $25,9,0$。下面哪一個對？

1. 奇異值是 $5,3,0$，rank 是 2
2. 奇異值是 $25,9,0$，rank 是 2
3. 奇異值是 $5,3,0$，rank 是 3
4. $A$ 沒有 SVD，因為不是方陣

??? quiz "看解析"
    **A**。奇異值是 $A^TA$ 特徵值的**平方根**；非零奇異值的個數就是 rank。每個矩陣都有 SVD。

</div>

## 單元 8：是非題、選擇題、模擬考 {#u8}

!!! key "一句話重點"
    是非題、選擇題不是靠背，是靠**反例**：手邊備好幾個 2×2 小矩陣，看到「如果……就……」「任何」「所有」（If … then …、any、every、all）就拿出來試，**一個反例就能判錯**。試不出反例，才說出用到哪一個定理來判對。中山 108 有選擇題、109 的線代全部是是非題；中正 112、113 都有選擇題，113 還有複選。

#### 考卷上的英文

| 英文 | 意思 | 考卷上的句子 |
|---|---|---|
| True/False questions | 是非題 | All the following questions are True/False questions.（中山 109） |
| select "A" for "True" | 對的選 A，錯的選 B | Please select "A" for "True" and "B" for "False."（中山 109） |
| correctness | 對不對 | determine the correctness of each description（中山 109） |
| multiple-choice questions | 選擇題 | All the following questions are multiple-choice questions.（中山 108） |
| incorrect | 錯的：選出錯的那一個 | Which one of the following statement is incorrect?（中正 112） |
| multiple answers | 可能不只一個答案（複選） | Note that there may be *multiple* answers to this question.（中正 113） |
| any | 任意的：不管哪一個都要成立 | If $A$ and $B$ are any 2×2 matrices, then $AB = BA$.（中山 109） |
| whenever | 只要……就…… | whenever $\mathbf u$ and $\mathbf v$ are in $V$, then $\mathbf u + \mathbf v$ is in $V$（中山 109） |
| square matrices | 方陣 | If A and B are square matrices, then …（中山 109） |
| lower triangular | 下三角：對角線上方全是 0 | Let $L$ be a lower triangular matrix.（中正 112） |
| unique solution | 唯一解 | $A\mathbf x = \mathbf b$ has a unique solution.（中正 112） |

### 8.0 觀念課：反例工具箱 {#u8-0}

#### 是非題在問什麼

是非題的敘述幾乎都長這樣：「**如果**（條件），**那麼**（結論）」，英文是 If …, then …。中山 109 第 IV 部分的 10 題裡，有 8 題是這個句型。判斷的意思是：**只要條件成立，結論是不是每一次都成立？**

- **判錯**：找**一個**例子，條件成立、結論卻不成立。這個例子叫**反例**（counterexample），一個就夠。
- **判對**：要說明**每一個**滿足條件的例子都成立。試了三、四個例子都成立**不算**證明，要用定理或兩三行推導。

例如「任何 2×2 的 $A$、$B$ 都有 $AB=BA$」：取 $A=I$ 時 $AB=BA$ 成立，但那只是剛好；拿下面工具箱的 $S$ 和 $S^T$ 一乘就不相等，所以這個敘述是錯的。

#### 三個步驟

1. **翻成中文，圈出條件和結論。** 例如「If A and B are square matrices, then $(A+B)^{-1}=A^{-1}+B^{-1}$」：條件只有「$A$、$B$ 是方陣」，連可逆都沒說。條件越少，越容易找到反例。
2. **拿工具箱裡的矩陣試。** 先試最簡單的 $O$、$I$、$2I$，再試下面的 $N$、$E$、$R$、$S$。2×2 就夠，算得快。
3. **試不出反例，就找定理。** 最常用的四個：可逆矩陣定理（[2.4](#u2-4)）、$\det(AB)=\det A\det B$（[2.3](#u2-3)）、rank ＋ nullity ＝ 欄數（[3.4](#u3-4)）、特徵值性質總表（[5.6](#u5-6)）。

#### 反例工具箱

下面這幾個 2×2 矩陣可以推翻大部分的錯誤敘述，**全部背起來**：

| 矩陣 | 特色 | 可以推翻 |
|---|---|---|
| $O=\begin{bmatrix}0&0\\0&0\end{bmatrix}$ | 什麼都是 0 | 「可對角化 ⇒ 可逆」「可對角化 ⇒ 各欄獨立」 |
| $N=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ | ${N^2=O}$，特徵值全 0，不能對角化 | 「${A^2=O\Rightarrow A=O}$」「特徵值全 0 ⇒ ${A=O}$」 |
| $E=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ | ${E^2=E}$，不可逆 | 「${A^2=A\Rightarrow A=I}$ 或 $O$」「兩個不可逆相加還是不可逆」（${E+(I-E)=I}$） |
| $R=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$ | 轉 90°，正交，沒有實特徵值 | 「正交 ⇒ 對稱」「實矩陣一定有實特徵值」 |
| $S=\begin{bmatrix}1&1\\0&1\end{bmatrix}$ | 可逆，但不能對角化 | 「可逆 ⇒ 可對角化」「特徵值全是 1 ⇒ ${A=I}$」 |
| $I$ 和 $I$ | | 「${\det(A+B)=\det A+\det B}$」（${4\ne2}$）「${(A+B)^{-1}=A^{-1}+B^{-1}}$」 |
| $S$ 和 $S^T$ | | 「${AB=BA}$」：$SS^T=\begin{bmatrix}2&1\\1&1\end{bmatrix}$、$S^TS=\begin{bmatrix}1&1\\1&2\end{bmatrix}$ |

<figure class="fig">
<svg viewBox="0 0 300 240" style="max-width:380px" role="img" aria-label="四個小圖，虛線是單位正方形。N 把 e1 送到 0、把 e2 送到 e1，整個平面壓到 x 軸上。E 保留 e1、把 e2 送到 0，也是壓到 x 軸上。R 把正方形逆時針轉 90 度，翻到 y 軸左邊。S 把正方形往右推成平行四邊形，e1 不動，e2 變成 (1,1)。">
<text x="75" y="18" text-anchor="middle">N：壓成一條線</text>
<path class="ax" d="M30,85 H90 M50,97 V31"/>
<path class="dash" d="M50,85 L84,85 L84,51 L50,51 Z"/>
<path class="arw-b" d="M50,85 L76,85"/>
<path class="ah-b" d="M84,85 L74,90 L74,80 Z"/>
<circle class="dot" cx="50" cy="85" r="3.2"/>
<text x="94" y="90" class="tb">Ne₂</text>
<text x="50" y="105" class="ta" text-anchor="middle">Ne₁ = 0</text>
<text x="225" y="18" text-anchor="middle">E：投影到 x 軸</text>
<path class="ax" d="M180,85 H240 M200,97 V31"/>
<path class="dash" d="M200,85 L234,85 L234,51 L200,51 Z"/>
<path class="arw-a" d="M200,85 L226,85"/>
<path class="ah-a" d="M234,85 L224,90 L224,80 Z"/>
<circle class="dot" cx="200" cy="85" r="3.2"/>
<text x="244" y="90" class="ta">Ee₁</text>
<text x="200" y="105" class="tb" text-anchor="middle">Ee₂ = 0</text>
<text x="75" y="143" text-anchor="middle">R：轉 90°</text>
<path class="ax" d="M55,210 H140 M95,222 V156"/>
<path class="dash" d="M95,210 L129,210 L129,176 L95,176 Z"/>
<path class="fb" d="M95,210 L95,176 L61,176 L61,210 Z"/>
<path class="arw-a" d="M95,210 L95,184"/>
<path class="ah-a" d="M95,176 L100,186 L90,186 Z"/>
<path class="arw-b" d="M95,210 L69,210"/>
<path class="ah-b" d="M61,210 L71,205 L71,215 Z"/>
<text x="99" y="170" class="ta">Re₁</text>
<text x="61" y="230" class="tb" text-anchor="middle">Re₂</text>
<text x="225" y="143" text-anchor="middle">S：往右推斜</text>
<path class="ax" d="M160,210 H265 M175,222 V156"/>
<path class="dash" d="M175,210 L209,210 L209,176 L175,176 Z"/>
<path class="fb" d="M175,210 L209,210 L243,176 L209,176 Z"/>
<path class="arw-a" d="M175,210 L201,210"/>
<path class="ah-a" d="M209,210 L199,215 L199,205 Z"/>
<path class="arw-b" d="M175,210 L203.3,181.7"/>
<path class="ah-b" d="M209,176 L205.5,186.6 L198.4,179.5 Z"/>
<text x="192" y="230" class="ta" text-anchor="middle">Se₁</text>
<text x="213" y="170" class="tb">Se₂</text>
</svg>
<figcaption>四個工具箱矩陣把單位正方形（虛線）送到哪裡。紅色是 e₁ 的像，藍色是 e₂ 的像。N、E 把整個平面壓成一條線，所以不可逆；R 把每個方向都轉了 90°，沒有方向不變，所以沒有實特徵值；S 只有 x 軸的方向不變，特徵向量只有一個方向，所以不能對角化。</figcaption>
</figure>

**每個矩陣自己算一次，就記得住**

- **$N$**：$N^2=\begin{bmatrix}0&1\\0&0\end{bmatrix}\begin{bmatrix}0&1\\0&0\end{bmatrix}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$。它把 $\mathbf e_2$ 送到 $\mathbf e_1$、把 $\mathbf e_1$ 送到 $\mathbf 0$，做兩次全部變成 $\mathbf 0$。$N$ 是上三角，特徵值讀對角線：0、0。$N-0I=N$ 的 rank 是 1，特徵向量只有 ${(1,0)}$ 一個方向，湊不出 2 個獨立的特徵向量，所以不能對角化（[5.2](#u5-2)）。
- **$E$**：投影到 $x$ 軸。投影兩次和投影一次一樣，所以 $E^2=E$。$\det E=0$，不可逆；$I-E=\begin{bmatrix}0&0\\0&1\end{bmatrix}$ 也不可逆，但兩個相加是 $I$。另外 $E(I-E)=E-E^2=O$：兩個都不是 $O$，乘起來卻是 $O$。
- **$R$**：逆時針轉 90°。每個非零向量都被轉了方向，沒有「方向不變」的向量。代數上，$\det(R-\lambda I)=\lambda^2+1=0$ 沒有實數解。$R^TR=I$，是正交矩陣；但 $R^T=\begin{bmatrix}0&1\\-1&0\end{bmatrix}\ne R$，不對稱。
- **$S$**：往右推斜（shear）。$\det S=1$，可逆。$S$ 是上三角，特徵值 1、1；但 $S-I=N$ 的 rank 是 1，特徵向量只有 ${(1,0)}$ 一個方向（圖上只有 $x$ 軸的方向沒變），不能對角化。它的特徵值全是 1，卻不是 $I$。
- **$I$ 和 $I$**：$\det(I+I)=\det(2I)=2\cdot2=4$，但 $\det I+\det I=2$。$(I+I)^{-1}=\frac12I$，但 $I^{-1}+I^{-1}=2I$。
- **$S$ 和 $S^T$**：$SS^T=\begin{bmatrix}1&1\\0&1\end{bmatrix}\begin{bmatrix}1&0\\1&1\end{bmatrix}=\begin{bmatrix}2&1\\1&1\end{bmatrix}$，$S^TS=\begin{bmatrix}1&0\\1&1\end{bmatrix}\begin{bmatrix}1&1\\0&1\end{bmatrix}=\begin{bmatrix}1&1\\1&2\end{bmatrix}$，兩個不一樣。

**是非題怎麼寫理由**

- 錯的：舉一個反例，**把兩邊都算出來**。例如 $A=B=I_2$：$\det(A+B)=4$，但 $\det A+\det B=2$。
- 對的：寫出用到的定理，或兩三行推導。例如 $\det(PDP^{-1})=\det P\det D\frac{1}{\det P}=\det D$。

中山 108、109 只要選答案，但新考卷的題型還不確定，**練習時一律寫理由**：寫得出理由，才是真的會。

#### 換你試試（答案就在下面，先遮住）

**T-1.** 「若 $AB=O$，則 $A=O$ 或 $B=O$」對嗎？

??? quiz "看答案"
    **錯**。反例 $N$：$N\cdot N=O$，但 $N\ne O$。另一個反例：$E(I-E)=O$，但 $E$ 和 $I-E$ 都不是 $O$。

    數字的世界裡，$ab=0$ 一定有一個是 0；矩陣不一定。要 $A$ **可逆**才成立：兩邊左乘 $A^{-1}$，得到 $B=O$。

**T-2.** 「若 $A$ 可逆，則 $A^2$ 可逆」對嗎？

??? quiz "看答案"
    **對**。直接寫出 $A^2$ 的反矩陣：$(A^{-1})^2$。驗證：$A^2(A^{-1})^2=A(AA^{-1})A^{-1}=AA^{-1}=I$。也可以用行列式：$\det(A^2)=(\det A)^2\ne0$。

!!! read "還不懂？看別人怎麼講"
    - **互動教科書（英文）**：〈Interactive Linear Algebra〉的 [The Invertible Matrix Theorem](https://textbooks.math.gatech.edu/ila/invertible-matrix-thm.html) 把十幾個「和可逆等價」的敘述排成一張清單，是非題、選擇題最常用（[LibreTexts 版](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/03%3A_Linear_Transformations_and_Matrix_Algebra/3.06%3A_The_Invertible_Matrix_Theorem)）；[Determinants: Definition](https://math.libretexts.org/Bookshelves/Linear_Algebra/Interactive_Linear_Algebra_%28Margalit_and_Rabinoff%29/04%3A_Determinants/4.01%3A_Determinants-_Definition) 一節證明 $\det(AB)=\det A\det B$ 和 $\det A^T=\det A$。
    - **MIT 公開課（英文）**：Strang〈18.06〉[第 18 講 Properties of Determinants](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/) 從三個基本性質推出行列式的其他性質，包括 $\det(AB)=\det A\det B$。
    - **影片**：3Blue1Brown〈[線性代數的本質](https://www.bilibili.com/video/av6731067/)〉第 6 集「行列式」：行列式是面積放大的倍數。所以 $\det(AB)=\det A\det B$（連續放大兩次）；$\det(2I)=4$（2×2 時長、寬各放大 2 倍，面積放大 4 倍），不是 2。英文原版在 [3Blue1Brown 網站](https://3blue1brown.com/topics/linear-algebra)。

### 8.1 中山 109 是非題第 IV 部分全解 {#u8-1}

中山 109 的線代題目全部是是非題（第 I–IV 部分，共 25 題，每題 2%）。第 II 部分（#6–#10）在 [5.6](#u5-6)，第 III 部分（#11–#15）在 [3.4](#u3-4)，第 I 部分（#1–#5）考 DFT 矩陣，放在本節最後。

第 IV 部分的 10 題，前面單元已經講過 7 題（淡色），這裡把剩下的 #21、#24、#25 講完，最後整理成一張答案表。**先自己寫下 10 個 A 或 B，再往下對答案。**

!!! example "中山乙組 109 第 IV 部分（20%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    IV\. (20%) Please read the following True/False questions and determine the correctness of each description.

    <div class="dim" markdown="1">

    16\. (2%) If $A$ and $B$ are invertible 2×2 matrices, then $(AB)^{-1}=A^{-1}B^{-1}$.

    17\. (2%) If $A$ is a 3×3 matrix such that the system $A\mathbf x = \mathbf 0$ has only the trivial solution, then the equation $A\mathbf x = \mathbf b$ is consistent for every $\mathbf b$ in $\mathbb R^3$.

    18\. (2%) If $P$ and $D$ are $n\times n$ matrices, then $\det(PDP^{-1}) = \det(D)$.

    19\. (2%) If $T\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}x\\0\end{bmatrix}$, then $\text{Null}(T)=\text{span}\left\{\begin{bmatrix}1\\0\end{bmatrix}\right\}$.

    20\. (2%) If $A$ and $B$ are any 2×2 matrices, then $AB = BA$.

    </div>

    21\. (2%) The matrix $A=\begin{bmatrix}1&0&1\\1&2&1\\0&3&0\end{bmatrix}$ is not invertible.

    <div class="dim" markdown="1">

    22\. (2%) The matrix of the linear transformation $T$ which reflects points about the $x$-axis and then about the $y$-axis is the same as the matrix of the linear transformation $S$ which rotates points about the origin by 180 degrees counterclockwise.

    23\. (2%) If $V$ is a set that contains the 0-vector, and such that whenever $\mathbf u$ and $\mathbf v$ are in $V$, then $\mathbf u + \mathbf v$ is in $V$, then $V$ is a vector space.

    </div>

    24\. (2%) If A and B are square matrices, then $(A + B)^{-1} = A^{-1} + B^{-1}$.

    25\. (2%) If A and B are square matrices, then $\det(A + B) = \det(A) + \det(B)$.

    </div>

    **這題在問什麼**　10 個敘述，對的選 A（True），錯的選 B（False）。#21 問這個 3×3 矩陣是不是「不可逆」（not invertible）；#24、#25 問任意兩個方陣相加以後，反矩陣、行列式能不能拆成兩個分開算再相加。

    **怎麼解**　照 8.0 的三個步驟。#21 是一個具體的矩陣，直接看欄或算行列式。#24、#25 都是「所有方陣都成立」的敘述，先拿最簡單的 $A=B=I$ 試。

    **詳解**

    **#21 對（A）**。先看欄：第 1 欄 ${(1,1,0)}$ 和第 3 欄 ${(1,1,0)}$ 一模一樣，各欄線性相依，所以不可逆。用行列式確認，沿第 3 列展開（只有中間的 3 不是 0）：

    $$\det A=3\cdot(-1)^{3+2}\det\begin{bmatrix}1&1\\1&1\end{bmatrix}=-3\cdot0=0$$

    $\det A=0$，$A$ 不可逆，和敘述說的一樣，所以敘述**對**。小心題目裡的 **not**：算出「不可逆」以後，要對回敘述「is not invertible」，敘述成立，選 A。

    **#24 錯（B）**。條件只說 $A$、$B$ 是方陣，連可逆都沒說。

    - 取 $A=B=I_2$：左邊 $(I+I)^{-1}=(2I)^{-1}=\frac12I$，右邊 $I^{-1}+I^{-1}=2I$，不相等。
    - 更直接的反例：$A=I$、$B=-I$。$A+B=O$ 根本沒有反矩陣，左邊不存在。

    **#25 錯（B）**。取 $A=B=I_2$：$\det(A+B)=\det(2I)=2\cdot2=4$，但 $\det A+\det B=1+1=2$。行列式對**乘法**可以拆（$\det(AB)=\det A\det B$），對**加法**不行。

**第 IV 部分答案總表**（淡色的題目點連結看完整解法）

| 題號 | 敘述 | 答案 | 理由 |
|---|---|---|---|
| 16 | 可逆的 2×2 $A$、$B$：${(AB)^{-1}=A^{-1}B^{-1}}$ | **B** | 順序要反過來：${B^{-1}A^{-1}}$（[2.0](#u2-0)） |
| 17 | 3×3 的 ${A\mathbf x=\mathbf 0}$ 只有零解 ⇒ 每個 $\mathbf b$ 都有解 | **A** | 方陣，可逆矩陣定理（[2.4](#u2-4)） |
| 18 | ${\det(PDP^{-1})=\det D}$ | **A** | ${\det P\cdot\det D\cdot\frac1{\det P}}$（[4.4](#u4-4)） |
| 19 | ${T(x,y)=(x,0)}$ 的 $\operatorname{Null}(T)=\operatorname{span}\{(1,0)\}$ | **B** | 被送到 $\mathbf 0$ 的是 ${(0,y)}$，應為 $\operatorname{span}\{(0,1)\}$（[4.3](#u4-3)） |
| 20 | 任何 2×2 的 $A$、$B$ 都有 ${AB=BA}$ | **B** | 反例 $S$ 和 $S^T$（[2.0](#u2-0)） |
| 21 | 這個 3×3 矩陣不可逆 | **A** | 第 1 欄 ＝ 第 3 欄，${\det A=0}$（上面） |
| 22 | 對 $x$ 軸、再對 $y$ 軸鏡射 ＝ 轉 180° | **A** | 兩個矩陣都是 ${-I}$（[4.1](#u4-1)） |
| 23 | 含 $\mathbf 0$、加法封閉 ⇒ 向量空間 | **B** | 缺乘倍數封閉，反例第一象限（[3.1](#u3-1)） |
| 24 | ${(A+B)^{-1}=A^{-1}+B^{-1}}$ | **B** | ${A=B=I}$：${\frac12I\ne2I}$（上面） |
| 25 | ${\det(A+B)=\det A+\det B}$ | **B** | ${A=B=I_2}$：${4\ne2}$（上面） |

#### 第 I 部分：DFT 矩陣（課本外）

中山 109 第 I 部分考離散傅立葉轉換（DFT）的矩陣。這是訊號處理的內容，一般線代課本不講，或只放在最後一章；看懂這 5 題的答案就好，不用多花時間。

!!! example "中山乙組 109 第 I 部分（10%，是非題）"
    <div class="en-q" markdown="1">

    ※All the following questions are True/False questions. Please select "A" for "True" and "B" for "False."

    I\. (10%) Discrete Fourier Transform (DFT) is a widely used transformation method in signal processing. According to DFT matrix, please determine the correctness of the following descriptions.

    1\. (2%) All circulant matrices are made diagonal by the Discrete Fourier Transform (DFT), regardless of the generating vector x.

    2\. (2%) DFT matrix is not a kind of symmetric matrix.

    3\. (2%) DFT matrix is an unitary matrix.

    4\. (2%) The DFT is a linear transform.

    5\. (2%) The orthogonality is not the property of the DFT matrix.

    </div>

    **這題在問什麼**　五個關於 DFT 矩陣的敘述，判斷對錯。先認識三個名詞：

    - **DFT 矩陣** $F$：$n\times n$，第 $j$ 列第 $k$ 欄是 $\omega^{jk}$，其中 $\omega=e^{-2\pi i/n}$（$j$、$k$ 從 0 數起）。$n=2$ 時 $\omega=-1$，$F=\begin{bmatrix}1&1\\1&-1\end{bmatrix}$。
    - **circulant matrix**（循環矩陣）：每一列都是上一列往右循環移一格，例如 $\begin{bmatrix}a&b&c\\c&a&b\\b&c&a\end{bmatrix}$。整個矩陣由一個向量決定，這個向量就是 generating vector。
    - **unitary matrix**：複數版的正交矩陣，轉置再取共軛（複數的 $i$ 變 $-i$）以後乘回去是 $I$：$\bar F^TF=I$。

    **怎麼解**　用 $n=2$ 的 $F$ 檢查每一個敘述，再記住一般的結論。

    **詳解**

    | 敘述 | 答案 | 理由 |
    |---|---|---|
    | 1. 所有循環矩陣都被 DFT 對角化 | **對（A）** | 不管 generating vector 是什麼，循環矩陣的特徵向量都是 $F$ 的欄，所以 ${C=F\Lambda F^{-1}}$，$\Lambda$ 是對角矩陣 |
    | 2. DFT 矩陣不對稱 | **錯（B）** | 第 ${(j,k)}$ 格 $\omega^{jk}$ 等於第 ${(k,j)}$ 格 $\omega^{kj}$，${F^T=F}$ |
    | 3. DFT 矩陣是 unitary | **對（A）** | 各欄長度都是 $\sqrt n$、兩兩垂直：${\bar F^TF=nI}$。除以 $\sqrt n$ 就是 unitary（出題者的意思） |
    | 4. DFT 是線性轉換 | **對（A）** | DFT 就是乘一個矩陣：${\mathbf x\mapsto F\mathbf x}$ |
    | 5. 正交性不是 DFT 矩陣的性質 | **錯（B）** | 各欄兩兩垂直，就是第 3 題的理由 |

想多看一點：Strang〈18.06〉[第 26 講 Complex Matrices; Fast Fourier Transform](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-26-complex-matrices-fast-fourier-transform/) 講 DFT 矩陣（他叫 Fourier matrix）為什麼各欄互相垂直。

### 8.2 選擇題練習（中正 112、113） {#u8-2}

中正 112 Q1 是 10 小題的單選題，每題 2 分：(a)(f) 在 [3.4](#u3-4)，(b) 在 [3.1](#u3-1)，(e) 在 [3.2](#u3-2)，(d)(h) 在 [5.6](#u5-6)，(j) 在 [6.4](#u6-4)，(i) 在 [6.5](#u6-5)。這裡是剩下的 (c)、(g)，再加上中正 113 Q3。C-4、C-5 是同一類的練習題。

點選項會馬上對答案。選項前面的 A、B、C……依序對應原題的 (1)(2)(3)… 或 (a)(b)(c)…。

<div class="mcq" data-ans="2" markdown="1">

**C-1.**（中正 112 Q1(c)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(c) Let $A$ be a 4×4 invertible matrix. Which one of the following statement is incorrect?

</div>

1. $A = E_1E_2\cdots E_k$ where each $E_i$ is a 4 × 4 elementary matrix.
2. det($A$) = 0.
3. $A\mathbf x = \mathbf b$ has a unique solution.
4. $(A^{-1})^T = (A^T)^{-1}$.

??? quiz "看解析"
    **這題在問什麼**　$A$ 是 4×4 的**可逆**矩陣，四個敘述裡挑出**錯的**那一個。elementary matrix 是基本矩陣（單位矩陣做一次列運算得到的矩陣），unique solution 是唯一解。

    **怎麼解**　四個敘述都在講「可逆」的等價說法或性質，對照可逆矩陣定理（[2.4](#u2-4)）一條一條檢查。

    **詳解**　答案 **B**（原題的 (2)）。可逆 ⟺ $\det A\ne0$，所以「$\det A=0$」是錯的。

    - (1) 對：可逆 ⟺ 可以化簡成 $I$。每一步列運算都是左乘一個基本矩陣，化簡完是 $G_k\cdots G_2G_1A=I$，所以 $A=G_1^{-1}G_2^{-1}\cdots G_k^{-1}$。基本矩陣的反矩陣還是基本矩陣（把那一步列運算倒回去），這就是 (1) 的 $E_1E_2\cdots E_k$。
    - (3) 對：$\mathbf x=A^{-1}\mathbf b$，而且只有這一個解。
    - (4) 對：把 $AA^{-1}=I$ 兩邊轉置，得到 $(A^{-1})^TA^T=I$，所以 $A^T$ 的反矩陣就是 $(A^{-1})^T$。

    **驗算**　用最簡單的可逆矩陣 $A=2I_4$：$\det A=2^4=16\ne0$，(2) 果然不成立；$(A^{-1})^T=\frac12I=(A^T)^{-1}$，(4) 成立 ✓。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.**（中正 112 Q1(g)，2 分）單選題：選出**錯誤**的敘述（incorrect）。

<div class="en-q" markdown="1">

1\. (20 points) Multiple choices questions, gain two points for each correct answer.

(g) Let $L$ be a lower triangular matrix. Which one of the following is incorrect?

</div>

1. If $L$ is invertible, then $L^{-1}$ is an upper triangular matrix.
2. det($L$) is the product of diagonal elements in $L$.
3. If $L$ is a square matrix then $L^2$ is a lower triangular matrix.
4. $L^T$ is an upper triangular matrix.

??? quiz "看解析"
    **這題在問什麼**　$L$ 是下三角矩陣（lower triangular：對角線**上方**全是 0）。四個敘述裡挑出**錯的**。product of diagonal elements 是「對角線元素的乘積」。

    **怎麼解**　拿一般的 2×2 下三角矩陣 $L=\begin{bmatrix}a&0\\c&d\end{bmatrix}$，每個選項都直接算。

    **詳解**　答案 **A**（原題的 (1)）。用 2×2 反矩陣公式（$ad\ne0$ 時可逆）：

    $$L^{-1}=\frac1{ad}\begin{bmatrix}d&0\\-c&a\end{bmatrix}$$

    右上角還是 0，仍然是**下**三角，不是上三角。$n\times n$ 也一樣：化簡 $[L\mid I]$ 時只要用上面的列往下消，右半邊對角線上方的 0 一直不會被動到。

    - (2) 對：$\det L=ad-0\cdot c=ad$，就是對角線乘積。一般 $n\times n$ 沿第一列展開，每次只剩對角線那一項（[2.3](#u2-3)）。
    - (3) 對：$L^2=\begin{bmatrix}a^2&0\\ca+dc&d^2\end{bmatrix}$，右上角還是 0。兩個下三角相乘一定還是下三角。
    - (4) 對：轉置把對角線下方的數字翻到上方、上方的 0 翻到下方，變成上三角。

    **驗算**　$L=\begin{bmatrix}1&0\\1&1\end{bmatrix}$：$L^{-1}=\begin{bmatrix}1&0\\-1&1\end{bmatrix}$，$LL^{-1}=\begin{bmatrix}1&0\\1-1&1\end{bmatrix}=I$ ✓，$L^{-1}$ 確實是下三角。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.**（中正 113 Q3，10 分）單選題：求 $\mathbf u\mathbf v^T$ 的 rank。

<div class="en-q" markdown="1">

3\. (10 points) Let $\mathbf u=\begin{bmatrix}1\\3\\5\\7\\9\end{bmatrix}$ and $\mathbf v=\begin{bmatrix}11\\13\\15\\17\\19\end{bmatrix}$. Which of the following is the rank of $\mathbf{uv}^T$ ?

</div>

1. 1
2. 2
3. 3
4. 4
5. 5

??? quiz "看解析"
    **這題在問什麼**　$\mathbf u$、$\mathbf v$ 都是 5 維的直行向量（5×1），$\mathbf u\mathbf v^T$ 是 (5×1)(1×5)，得到 5×5 的矩陣。問這個矩陣的 rank。原題的選項 (a)–(e) 就是上面的 A–E。

    **怎麼解**　不用急著化簡 5×5。先看 $\mathbf u\mathbf v^T$ 的每一欄長什麼樣子。

    **詳解**　答案 **A**（原題的 (a)，rank 是 1）。$\mathbf u\mathbf v^T$ 的第 $j$ 欄是 $v_j\mathbf u$（$\mathbf u$ 乘上 $\mathbf v$ 的第 $j$ 個數）：

    $$\mathbf u\mathbf v^T=\begin{bmatrix}11&13&15&17&19\\33&39&45&51&57\\55&65&75&85&95\\77&91&105&119&133\\99&117&135&153&171\end{bmatrix}$$

    第 1 欄是 $11\mathbf u$，第 2 欄是 $13\mathbf u$……每一欄都是 $\mathbf u$ 的倍數，column space 就是 $\operatorname{span}\{\mathbf u\}$，一條直線，1 維。rank ＝ column space 的維度 ＝ 1。

    **通則**：$\mathbf u$、$\mathbf v$ 都不是零向量時，$\mathbf u\mathbf v^T$ 的 rank 一定是 1。題目的數字是用來嚇人的。

    **驗算**　改看列：第 $i$ 列是 $u_i\mathbf v^T$。第 2 列 ${(33,39,45,51,57)}$ 是第 1 列 ${(11,13,15,17,19)}$ 的 3 倍，第 3 列是 5 倍……化簡後只剩一列不是 0，rank 是 1 ✓。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** $A$ 是 $n\times n$，下面哪一個和「$A$ 可逆」**不等價**？

1. $A^T$ 可逆
2. $A^TA$ 可逆
3. $A$ 可以對角化
4. $\operatorname{rank}A=n$

??? quiz "看解析"
    **C**。「不等價」要兩個方向都檢查：

    - 可逆，但不能對角化：$S=\begin{bmatrix}1&1\\0&1\end{bmatrix}$。
    - 可以對角化，但不可逆：$O$（本來就是對角矩陣）。

    兩個方向都有反例，所以「可以對角化」和「可逆」沒有關係。其他三個都和可逆等價：(A) $\det A^T=\det A$；(B) $\det(A^TA)=(\det A)^2$，不是 0 ⟺ $\det A$ 不是 0；(D) rank 是 $n$ ⟺ 每一欄都有 pivot ⟺ 可逆（[2.4](#u2-4)）。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-5.** $A$ 是 $3\times3$，$A\mathbf x=\mathbf b$ 對某個 $\mathbf b$ 無解。下面哪一個**一定對**？

1. $A\mathbf x=\mathbf 0$ 只有零解
2. $\det A\ne0$
3. $A$ 的各欄 span $\mathbb R^3$
4. $A\mathbf x=\mathbf 0$ 有無限多解

??? quiz "看解析"
    **D**。「有某個 $\mathbf b$ 無解」表示可逆矩陣定理裡「每個 $\mathbf b$ 都有解」那一條不成立，所以 $A$ 不可逆，定理裡的每一條也全部不成立：

    - (A) 錯：$A\mathbf x=\mathbf 0$ 有非零解。
    - (B) 錯：$\det A=0$。
    - (C) 錯：各欄 span 不到 $\mathbb R^3$（span 得到的話，每個 $\mathbf b$ 都有解）。
    - (D) 對：有一個非零解 $\mathbf x$，它的任何倍數 $c\mathbf x$ 也是解，所以有無限多解。

    這題和中山 109 #17 用的是同一個定理，方向反過來而已。

</div>

### 8.3 常見陷阱總整理 {#u8-3}

**看起來對、其實錯的**（每一條都附上反例，考試時直接拿來用）：

| 錯誤敘述 | 正確的版本 | 反例 |
|---|---|---|
| ${(AB)^{-1}=A^{-1}B^{-1}}$ | ${B^{-1}A^{-1}}$ | 不能交換的 $S$、$S^T$ |
| ${\det(kA)=k\det A}$ | ${k^n\det A}$ | ${\det(2I_2)=4\ne2}$ |
| ${\det(A+B)=\det A+\det B}$ | 沒有公式 | ${A=B=I_2}$：${4\ne2}$ |
| ${AB=AC\Rightarrow B=C}$ | 要 $A$ 可逆 | ${EO=E(I-E)=O}$，但 ${O\ne I-E}$ |
| 列運算不改變 column space | 只保證 row space、null space、rank 不變 | $\begin{bmatrix}0\\1\end{bmatrix}$ 換列變成 $\begin{bmatrix}1\\0\end{bmatrix}$，column space 從 $y$ 軸變成 $x$ 軸 |
| 可對角化 ⟺ 可逆 | 兩件事無關 | $O$ 可對角化、不可逆；$S$ 可逆、不可對角化 |
| 正交矩陣是對稱的 | 不一定 | 旋轉 $R$ |
| 正交集合一定獨立 | 要「非零向量」 | $\{(1,0),{(0,0)}\}$ |
| 不同特徵值的特徵向量互相垂直 | 只有**對稱**矩陣才保證 | $\begin{bmatrix}1&1\\0&2\end{bmatrix}$ 的 ${(1,0)}$、${(1,1)}$ 不垂直 |
| 最小平方解唯一 | 要 $A$ 的欄獨立 | $A$ 有兩欄相同時有無限多個 |
| 含 $\mathbf 0$、加法封閉就是子空間 | 還要乘倍數封閉 | 第一象限 |
| 相似矩陣有相同的特徵向量 | 只有特徵值、det、trace、rank 相同 | $\operatorname{diag}{(1,2)}$ 和 $\operatorname{diag}{(2,1)}$ |

**看起來可疑、其實對的**（附一句理由）：

- $\operatorname{rank}A=\operatorname{rank}A^T$：row space 和 column space 的維度都等於 pivot 的個數（[3.4](#u3-4)）。
- $\det(AB)=\det(BA)$，就算 $AB\ne BA$：兩邊都等於 $\det A\det B$。
- $A$ 和 $A^T$ 有相同的特徵值：$\det(A^T-\lambda I)=\det((A-\lambda I)^T)=\det(A-\lambda I)$。
- 實對稱矩陣一定可以（正交）對角化：譜定理（[7.0](#u7-0)）。
- **每個**矩陣都有 SVD，不管是不是方陣（[7.3](#u7-3)）。
- $n$ 個相異特徵值 ⇒ 可以對角化（[5.2](#u5-2)）。
- 未知數比方程式多的齊次方程組一定有無限多解：pivot 最多和方程式一樣多，一定有自由變數。

### 8.4 模擬考：50 分、50 分鐘 {#u8-4}

照新考卷的格式出的線代部分（中山計算題 ＋ 中正觀念題）。**題目用英文，和考卷一樣**；**計時、不看答案、不用計算機**，寫完再對。每一題都要寫過程。參考答案開頭有中文題意和對應的單元。

**第 1 題（8 分）** Use Gauss–Jordan elimination to find the general solution of the following linear system.

$$\begin{cases}x_1+2x_2-x_3+x_4=3\\2x_1+4x_2-x_3+3x_4=8\\x_1+2x_2+x_3+3x_4=7\end{cases}$$

??? quiz "看參考答案"
    **題意**　用 Gauss–Jordan 消去法（化簡到 RREF）求這個方程組的通解。考點在 [1.1](#u1-1)。

    $R_2-2R_1={(0,0,1,1\mid2)}$，$R_3-R_1={(0,0,2,2\mid4)}$，$R_3-2R_2=\mathbf 0$，$R_1+R_2={(1,2,0,2\mid5)}$：

    $$\left[\begin{array}{cccc|c}1&2&0&2&5\\0&0&1&1&2\\0&0&0&0&0\end{array}\right]$$

    pivot 在第 1、3 欄，沒有 pivot 的 $x_2=s$、$x_4=t$ 是自由變數。第 1 列：$x_1=5-2s-2t$；第 2 列：$x_3=2-t$。

    $$\mathbf x=\begin{bmatrix}5\\0\\2\\0\end{bmatrix}+s\begin{bmatrix}-2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-2\\0\\-1\\1\end{bmatrix}$$

**第 2 題（8 分）** Let $A=\begin{bmatrix}2&1&0\\1&1&1\\0&1&3\end{bmatrix}$. (a) Find $\det A$ and $A^{-1}$. (b) Use (a) to solve $A\mathbf x=\mathbf b$, where $\mathbf b={(1,0,2)}^T$.

??? quiz "看參考答案"
    **題意**　(a) 求 $\det A$ 和 $A^{-1}$；(b) 用 (a) 的反矩陣解 $A\mathbf x=\mathbf b$。考點在 [2.2](#u2-2)、[2.3](#u2-3)。

    (a) 沿第 1 列展開：${\det A=2(3-1)-1(3-0)+0=1}$。$A^{-1}=\frac1{\det A}\operatorname{adj}A$，餘因子矩陣（$A$ 對稱，所以它也對稱）：

    $$A^{-1}=\operatorname{adj}A=\begin{bmatrix}2&-3&1\\-3&6&-2\\1&-2&1\end{bmatrix}$$

    (b) $\mathbf x=A^{-1}{(1,0,2)}={(2+2,\ -3-4,\ 1+2)}={(4,-7,3)}$。

**第 3 題（10 分）** Let $A=\begin{bmatrix}3&0&1\\0&2&0\\1&0&3\end{bmatrix}$. (a) Find the eigenvalues and eigenvectors of $A$. (b) Find an orthogonal matrix $Q$ and a diagonal matrix $D$ such that $A=QDQ^T$. (c) Compute $A^n$.

??? quiz "看參考答案"
    **題意**　(a) 求特徵值和特徵向量；(b) 找正交矩陣 $Q$、對角矩陣 $D$ 使 $A=QDQ^T$（正交對角化）；(c) 求 $A^n$。考點在 [5.1](#u5-1)、[7.2](#u7-2)、[5.3](#u5-3)。

    (a) 沿第 2 列展開：$(2-\lambda)[(3-\lambda)^2-1]=(2-\lambda)(\lambda-2)(\lambda-4)$，特徵值 $4,2,2$。

    $\lambda=4$：${(1,0,1)}$。$\lambda=2$：$A-2I=\begin{bmatrix}1&0&1\\0&0&0\\1&0&1\end{bmatrix}$，$x_1+x_3=0$，${(0,1,0)}$、${(1,0,-1)}$（已經互相垂直）。

    (b) 每個特徵向量除以自己的長度，排成 $Q$：

    $$Q=\begin{bmatrix}\frac1{\sqrt2}&0&\frac1{\sqrt2}\\0&1&0\\\frac1{\sqrt2}&0&-\frac1{\sqrt2}\end{bmatrix},\quad D=\operatorname{diag}(4,2,2)$$

    (c) $A^n=QD^nQ^T$：

    $$A^n=\begin{bmatrix}\frac{4^n+2^n}2&0&\frac{4^n-2^n}2\\0&2^n&0\\\frac{4^n-2^n}2&0&\frac{4^n+2^n}2\end{bmatrix}$$

**第 4 題（8 分）** Let $A=\begin{bmatrix}1&2&0&1\\2&4&1&4\\1&2&1&3\end{bmatrix}$. Find a basis for the null space, a basis for the row space and a basis for the column space of $A$. Also find the rank and the nullity of $A$.

??? quiz "看參考答案"
    **題意**　求 null space、row space、column space 的基底，以及 rank 和 nullity。考點在 [3.4](#u3-4)。

    $R_2-2R_1={(0,0,1,2)}$，$R_3-R_1={(0,0,1,2)}$，再相減得 $\mathbf 0$：

    $$R=\begin{bmatrix}1&2&0&1\\0&0&1&2\\0&0&0&0\end{bmatrix}$$

    pivot 在第 1、3 欄。

    - null space：$x_2=s$、$x_4=t$，$x_1=-2s-t$、$x_3=-2t$。基底 ${(-2,1,0,0)}$、${(-1,0,-2,1)}$。
    - row space：$R$ 的非零列 ${(1,2,0,1)}$、${(0,0,1,2)}$。
    - column space：**$A$ 的**第 1、3 欄 ${(1,2,1)}$、${(0,1,1)}$（不是 $R$ 的欄）。
    - rank 2、nullity 2，$2+2=4$ ✓（欄數）。

**第 5 題（8 分）** Find the least squares line $y=ax+b$ that best fits the data points ${(-1,0)}$, ${(0,1)}$, ${(1,3)}$, ${(2,4)}$.

??? quiz "看參考答案"
    **題意**　找最能配合這四個資料點的最小平方直線 $y=ax+b$。考點在 [6.4](#u6-4)。

    每個點代入 $y=ax+b$，得到 4 條方程式、2 個未知數 $a$、$b$：$A$ 的第一欄是 $x_i$、第二欄全是 1，右邊是 $y_i$。正規方程 $A^TA\begin{bmatrix}a\\b\end{bmatrix}=A^T\mathbf y$ 展開，需要的五個和是 $\sum x_i^2=6$、$\sum x_i=2$、$n=4$、${\sum x_iy_i=0+0+3+8=11}$、$\sum y_i=8$：

    $$\begin{bmatrix}6&2\\2&4\end{bmatrix}\begin{bmatrix}a\\b\end{bmatrix}=\begin{bmatrix}11\\8\end{bmatrix}$$

    第一式乘 2 減第二式：$10a=14$，$a=\frac75$；$b=\frac{8-\frac{14}5}4=\frac{13}{10}$。答案 $y=\frac75x+\frac{13}{10}$。

**第 6 題（8 分）** True or false? Justify each answer. (2 points each)<br>
(a) If $A$ is a $3\times3$ matrix with $A^2=O$, then $A=O$.<br>
(b) Similar matrices have the same eigenvalues.<br>
(c) If $A^TA$ is invertible, then the columns of $A$ are linearly independent.<br>
(d) If every eigenvalue of $A$ is 1, then $A=I$.

??? quiz "看參考答案"
    **題意**　是非題，每小題 2 分，要寫理由（justify）。(a) 3×3 的 $A$ 滿足 $A^2=O$，則 $A=O$；(b) 相似矩陣有相同的特徵值；(c) $A^TA$ 可逆，則 $A$ 的各欄線性獨立；(d) $A$ 的特徵值全部是 1，則 $A=I$。考點在本單元 8.0、[5.6](#u5-6)。

    (a) **錯**。3×3 版的 $N$：$\begin{bmatrix}0&1&0\\0&0&0\\0&0&0\end{bmatrix}^2=O$，但它不是 $O$。

    (b) **對**。$A=PBP^{-1}$，而 $\lambda I=P(\lambda I)P^{-1}$，所以 $A-\lambda I=P(B-\lambda I)P^{-1}$。取行列式：$\det(A-\lambda I)=\det(B-\lambda I)$，特徵多項式相同。

    (c) **對**。若 $A\mathbf x=\mathbf 0$，則 $A^TA\mathbf x=\mathbf 0$；$A^TA$ 可逆，所以 $\mathbf x=\mathbf 0$。$A\mathbf x=\mathbf 0$ 只有零解，就是各欄獨立。

    (d) **錯**。$S=\begin{bmatrix}1&1\\0&1\end{bmatrix}$ 的特徵值是 1、1，但不是 $I$。（如果再加上「可以對角化」，就會變成對的：$A=PIP^{-1}=I$。）

!!! key "對完答案以後"
    - 錯的題目回到對應的單元（每題參考答案開頭都有連結），把那一節的「換你試試」重做一次。
    - 計算錯（不是觀念錯）的，記下錯在哪一步：分數、正負號、轉置、順序。下次寫到那一步特別小心。
    - 這份模擬考 50 分鐘寫不完，表示 3×3 的基本運算還不夠快，回去多練單元 1、2、5。
    - 英文題目有看不懂的字，回到那個單元開頭的「考卷上的英文」表，把整張表再唸一次。
