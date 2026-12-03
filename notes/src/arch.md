# 計算機結構：從中山考古題學

!!! trap "116 年起甲組不考這科：選讀"
    116 學年度的簡章把甲組筆試改成兩節：「作業系統與資料結構」和「離散數學與線性代數」，**計算機結構不考了**。這份教材留著當選讀：

    - OS 的 cache、分頁、TLB 跟這裡的[單元 2](#u2)、[單元 3](#u3) 重疊，讀 [OS 單元 4](os.html#u4) 卡住時可以回來翻。
    - 以前在行程表打過勾的計結進度照舊保留。
    - 時間請先給[線性代數](la.html)：它佔第二節大約一半的分數。

這份教材從中山資工碩甲組 111–115 年的「計算機結構」考古題整理而來，五年共 **30 大題**全部拆進各單元。中山這科的題目有兩個明顯來源：

- **Patterson & Hennessy《Computer Organization and Design》（COD）課本習題**：113 年幾乎整份都是，數字都很像。
- **Onur Mutlu（ETH Zürich／CMU）計算機結構課的考題**：112、114 年的 DRAM refresh、多執行緒切換、dual-path execution、VLIW 對比 superscalar 對比 array processor 都是他課上的經典題型。

!!! key "一句話重點"
    計結考的是**會不會算**加上**能不能講出取捨**。每一題的背後只有幾條公式：CPU time、Amdahl、AMAT、位址切割、pipeline 的 stall／penalty。把公式和「為什麼」都講清楚，就能拿到大部分分數。

!!! key "看不懂的時候"
    1. 先讀單元開頭的「觀念課」（每個單元的第 0 節）：用比喻和小例子把每種情況列出來，再推出公式。讀完先做觀念課最後的「換你試試」。
    2. 還是不懂：照[學習方法頁的範本](method.html#ai)問 Gemini 這類 AI 家教，或看[中文開放式課程影片](method.html#videos)。
    3. 懂了以後回來做該單元的小考，確認自己真的會寫。

## 0. 中山計結怎麼考 {#u0}

| 主題 | 111 | 112 | 113 | 114 | 115 | 重要度 |
|---|---|---|---|---|---|---|
| 效能：CPI、CPU time、Amdahl | P4 | Q1 | Q1 | — | Q1, Q2 | ★★★ |
| Cache：位址切割、總位元數、hit/miss、AMAT | P1, P3, P4 | Q1, Q6 | Q5, Q6 | — | Q6 | ★★★ |
| 虛擬記憶體、TLB、page table | P1, P2, P3 | — | Q7 | Q2 | — | ★★★ |
| Pipeline、hazard、forwarding | P5 | — | Q3 | Q4 | Q5 | ★★★ |
| 分支預測與 misprediction penalty | — | Q1 | Q4 | Q3 | Q5 | ★★★ |
| 多執行緒（fine-grained、switch-on-stall） | — | Q3 | — | Q5 | — | ★★ |
| DRAM refresh、資料重用 | — | Q2, Q4 | — | Q1 | — | ★★ |
| 平行、GPU、VLIW／superscalar／array、記憶體一致性 | — | Q5 | Q1, Q2 | Q6 | Q1 | ★★ |
| ISA 與算術（RISC、PC-relative、二補數、浮點） | P5 | — | — | — | Q3, Q4 | ★ |

**100–110 年還常考的題型**（108、109 留作模考，不列）：

| 題型 | 年份 | 教材 |
|---|---|---|
| 單週期／多週期 datapath、控制訊號 | 100、101、102、103、106 | [4.3](#u4-dp) |
| 多處理器（cache coherence、互連網路、平行加總） | 101、106、107、110 | [8.4](#u8-mp) |
| 動態排程與多發（Tomasulo、SIMT、superpipeline） | 100、105、107 | [8.5](#u8-ooo) |
| 效能指標（MIPS 值的陷阱、指令組合、功耗、幾何平均） | 100、101、102、103、104、105、106 | [1.4](#u1-perf) |
| cache 進階（降低 miss 的方法、block size、記憶體階層設計） | 105、106、110 | [2.9](#u2-adv) |
| 從十六進位解回二補數、浮點數 | 100、103 | [9.2](#u9-dec) |
| MIPS 組合語言（C 翻成 MIPS、定址模式） | 101、102、103 | [9.3](#u9-mips) |
| ALU 硬體（進位前瞻加法器、乘法器） | 101、102 | [9.4](#u9-alu) |

**建議讀的順序**：單元 1 效能 → 2 cache → 3 虛擬記憶體 → 4 pipeline（不熟 datapath 先讀 4.3）→ 5 分支 → 6 多執行緒 → 7 DRAM → 8 平行 → 9 ISA 與算術。前五個單元是每年必考的核心。

!!! trap "作答習慣"
    - 中山計結題目常寫「不清楚的地方請先寫出假設」。PTE 幾 byte、branch 在哪一級決定、register file 能不能同一 cycle 先寫後讀，**這些假設寫清楚，答案不一樣也能拿分**。
    - 不能用計算機。單位換算（ns／ps、KiB／MiB、$2^{10}\approx10^3$）一定要熟。

## 單元 1：效能 {#u1}

!!! key "一句話重點"
    執行時間 ＝ 指令數 × 每指令週期數 × 每週期時間。所有效能題都是在改這三個數字的其中一個。

### 1.0 觀念課：執行時間由三個數字決定 {#u1-0}

#### 比喻：走一段路要多久

走完一段路的時間 ＝ **走幾步** × **每步要踩幾拍** × **每一拍多長**。

程式也一樣：

| 走路 | 程式 | 符號 |
|---|---|---|
| 走幾步 | 執行幾條指令 | IC（instruction count） |
| 每步踩幾拍 | 每條指令平均要幾個 clock cycle | CPI（cycles per instruction） |
| 每拍多長 | 一個 clock cycle 多長 | $T=1/f$ |

$$\text{CPU time}=\text{IC}\times\text{CPI}\times T$$

#### 加權平均的 CPI：一個 10 條指令的小程式

6 條 ALU 指令（每條 1 cycle）、4 條 load（每條 3 cycle）：

- 總 cycle 數 $=6\times1+4\times3=18$
- 平均 CPI $=18\div10=1.8$，也就是 $0.6\times1+0.4\times3$（**比例 × 各自的 CPI**，再加總）
- 時脈 1 GHz → $T=1$ ns → 時間 $=18$ ns

<figure class="fig">
<svg viewBox="0 0 360 150" role="img" aria-label="10 條指令排成時間軸：6 條 ALU 各佔 1 個 cycle，4 條 load 各佔 3 個 cycle，一共 18 個 cycle。平均每條 1.8 個 cycle。">
<rect class="fb" x="18" y="52" width="18" height="30" rx="3"/>
<text x="27" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fb" x="36" y="52" width="18" height="30" rx="3"/>
<text x="45" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fb" x="54" y="52" width="18" height="30" rx="3"/>
<text x="63" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fb" x="72" y="52" width="18" height="30" rx="3"/>
<text x="81" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fb" x="90" y="52" width="18" height="30" rx="3"/>
<text x="99" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fb" x="108" y="52" width="18" height="30" rx="3"/>
<text x="117" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A</text>
<rect class="fa" x="126" y="52" width="54" height="30" rx="3"/>
<text x="153" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ta">load</text>
<rect class="fa" x="180" y="52" width="54" height="30" rx="3"/>
<text x="207" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ta">load</text>
<rect class="fa" x="234" y="52" width="54" height="30" rx="3"/>
<text x="261" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ta">load</text>
<rect class="fa" x="288" y="52" width="54" height="30" rx="3"/>
<text x="315" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ta">load</text>
<line class="arw" x1="18" y1="38" x2="342" y2="38"/>
<line class="arw" x1="18" y1="33" x2="18" y2="43"/>
<line class="arw" x1="342" y1="33" x2="342" y2="43"/>
<rect x="120" y="29" width="120" height="18" style="fill:var(--card)"/>
<text x="180" y="38" text-anchor="middle" dominant-baseline="central" class="sm">共 18 個 cycle</text>
<text x="72" y="100" text-anchor="middle" dominant-baseline="central" class="sm tb">6 × 1 ＝ 6</text>
<text x="234" y="100" text-anchor="middle" dominant-baseline="central" class="sm ta">4 × 3 ＝ 12</text>
<text x="180" y="134" text-anchor="middle" dominant-baseline="central" class="sm mono">CPI ＝ 18 ÷ 10 ＝ 1.8</text>
</svg>
<figcaption>把每條指令佔的 cycle 排成一列：平均 CPI 就是「總 cycle 數 ÷ 指令數」</figcaption>
</figure>

#### 為什麼「時脈高」不代表比較快

| | 時脈 | CPI | 每條指令的時間 |
|---|---|---|---|
| A | 2 GHz（$T=0.5$ ns） | 2.0 | $2.0\times0.5=1.0$ ns |
| B | 1.5 GHz（$T\approx0.67$ ns） | 1.2 | $1.2\div1.5=0.8$ ns |

同樣的指令數，B 比較快。**三個數字要一起看**，只比其中一個（時脈或 CPI）都可能錯。

#### Amdahl 定律：加速一部分，整體最多快多少

一個程式跑 100 秒：80 秒的部分可以加速，20 秒不行。

- 可加速的部分快 4 倍：$20+80/4=40$ 秒，整體 speedup $=100/40=2.5$
- 可加速的部分快到無限：$20+0=20$ 秒，整體最多 $100/20=5$ 倍

<figure class="fig">
<svg viewBox="0 0 360 178" role="img" aria-label="程式原本 100 秒：20 秒不能加速、80 秒可以。可加速的部分快 4 倍，變成 20 加 20 共 40 秒，快 2.5 倍；快到無限，也還剩 20 秒，最多快 5 倍。">
<text x="84" y="40" text-anchor="end" dominant-baseline="central" class="sm">原本</text>
<rect class="ft" x="92" y="26" width="44" height="28" rx="3"/>
<rect class="fb" x="136" y="26" width="176" height="28" rx="3"/>
<text x="318" y="40" text-anchor="start" dominant-baseline="central" class="sm">100 秒</text>
<text x="84" y="88" text-anchor="end" dominant-baseline="central" class="sm">快 4 倍</text>
<rect class="ft" x="92" y="74" width="44" height="28" rx="3"/>
<rect class="fb" x="136" y="74" width="44" height="28" rx="3"/>
<text x="186" y="88" text-anchor="start" dominant-baseline="central" class="sm">40 秒：2.5 倍</text>
<text x="84" y="136" text-anchor="end" dominant-baseline="central" class="sm">快到無限</text>
<rect class="ft" x="92" y="122" width="44" height="28" rx="3"/>
<text x="142" y="136" text-anchor="start" dominant-baseline="central" class="sm">20 秒：最多 5 倍</text>
<text x="114" y="18" text-anchor="middle" dominant-baseline="central" class="sm"></text>
<rect class="ft" x="92" y="156" width="12" height="12" rx="2"/>
<text x="110" y="162" text-anchor="start" dominant-baseline="central" class="sm">不能加速</text>
<rect class="fb" x="192" y="156" width="12" height="12" rx="2"/>
<text x="210" y="162" text-anchor="start" dominant-baseline="central" class="sm">可以加速</text>
</svg>
<figcaption>可以加速的那段越縮越短，不能加速的 20 秒一直都在</figcaption>
</figure>

**不能加速的那 20% 決定了上限。** 寫成公式（$f$＝可加速比例、$s$＝加速倍數）：

$$\begin{aligned}\text{新時間}&=(1-f)+\frac fs\\[4pt]\text{Speedup}&=\frac{1}{(1-f)+\frac fs}\end{aligned}$$

這就是「make the common case fast」：佔比大的部分（$f$ 大）才值得加速。

!!! key "效能題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | CPU time | IC × CPI × T ＝ IC × CPI ÷ 時脈 |
    | 平均 CPI | 各類指令的「比例 × CPI」加總 |
    | 兩台機器誰快 | 比 CPU time（三個數字一起看）；快幾倍 ＝ 慢的時間 ÷ 快的時間 |
    | 加速一部分 | Amdahl：$\frac{1}{(1-f)+f/s}$，上限 $\frac1{1-f}$ |
    | 要加速幾倍才達到目標 | 把 Amdahl 的式子反過來解 $s$；目標超過上限就不可能 |

    名詞對照：instruction count（指令數）、CPI（每指令週期數）、clock rate／cycle time（時脈／週期）、speedup（加速比）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[了解與評估計算機的效能](https://saberliou.github.io/PrepareCSEMaster/ComputerOrganization/Chapter03.html)：CPU time 三因子、用 MIPS 評估效能的謬誤、Amdahl's Law、make the common case fast，順序跟這節一樣，還多了效能平均（算數、幾何平均）的整理。
    - **中文筆記**：〈[Ch1 Computer Abstraction and Technology](https://hackmd.io/@Toast1001/BJJ9X2GAyl)〉的 1-6 Performance。
    - **影片**：[清大黃婷婷・計算機結構](https://ocw.nthu.edu.tw/courses/13)（課程前段講效能）。

#### 換你試試

**T-1.** 100 條指令：70 條 ALU（CPI 1）、30 條 load（CPI 4），平均 CPI？

??? quiz "看答案"
    總 cycle 數 $=70\times1+30\times4=70+120=190$，平均 CPI $=190\div100=$ **1.9**。

    用比例直接算也一樣：$0.7\times1+0.3\times4=0.7+1.2=1.9$。

**T-2.** 佔 50% 時間的部分加速 2 倍，整體 speedup？

??? quiz "看答案"
    把原本時間當成 1：不能加速的 0.5 不變，能加速的 0.5 變成 $0.5\div2=0.25$。新時間 $0.5+0.25=0.75$。

    speedup $=\frac{1}{0.75}\approx$ **1.33**。

**T-3.** A：3 GHz、CPI 2.4；B：2 GHz、CPI 1.5。同一個程式誰快？

??? quiz "看答案"
    指令數一樣，比「每條指令平均多久」＝ CPI × 週期 ＝ CPI ÷ 時脈：

    - A：$2.4\div3\text{ GHz}=0.8$ ns
    - B：$1.5\div2\text{ GHz}=0.75$ ns

    **B 較快**（快 $0.8/0.75\approx1.07$ 倍），雖然它的時脈比較低。

### 1.1 CPU time 與加權 CPI {#u1-1}

$$\begin{aligned}\text{CPU time}&=\text{IC}\times\text{CPI}\times T_{\text{clock}}\\&=\frac{\text{IC}\times\text{CPI}}{f}\end{aligned}$$

$$\text{CPI}_{\text{avg}}=\sum_i(\text{指令類別 } i \text{ 的比例})\times\text{CPI}_i$$

**用單位檢查公式**：IC（條）× CPI（cycle／條）＝ 總 cycle 數；再 × 週期（秒／cycle）＝ 秒。週期 $T=\frac1f$，所以乘 $T$ 跟除以時脈 $f$ 是同一件事。單位對得起來，公式就不會記錯。

**加權 CPI 為什麼是「比例 × CPI」**：總 cycle 數 $=\sum(\text{第 }i\text{ 類的條數}\times\text{CPI}_i)$，除以總條數 IC，每一類的條數 ÷ IC 就是它的比例。

!!! example "115 Q1.2（7 分）：$2\times10^9$ 條指令，50% CPI 1、30% CPI 5、20% CPI 2，2 GHz；記憶體指令 CPI 從 5 降到 2"
    $\text{CPI}=0.5\times1+0.3\times5+0.2\times2=2.4$，時間 $=\frac{2\times10^9\times2.4}{2\times10^9}=2.4$ 秒。

    改善後 $\text{CPI}=0.5+0.6+0.4=1.5$，時間 1.5 秒，speedup $=\frac{2.4}{1.5}=1.6$。

!!! example "115 Q2.1（10 分）：35% CPI 1、45% CPI 3、20% CPI 2，週期 0.4 ns，$10^9$ 條指令"
    $\text{CPI}=0.35+1.35+0.4=2.1$，時間 $=10^9\times2.1\times0.4\text{ ns}=0.84$ 秒。

### 1.2 Amdahl 定律 {#u1-2}

只有比例 $f$ 的部分加速 $s$ 倍：

$$\begin{aligned}\text{Speedup}&=\frac{1}{(1-f)+\dfrac{f}{s}}\\[4pt]\text{上限}&=\frac{1}{1-f}\end{aligned}$$

**公式怎麼來的**：原本時間當成 1。不能加速的部分佔 $1-f$，時間不變；能加速的部分原本 $f$，變成 $\frac fs$。新時間 $=(1-f)+\frac fs$，speedup ＝ 舊時間 ÷ 新時間。$s$ 再大，$\frac fs$ 也只會趨近 0，新時間至少是 $1-f$，所以上限是 $\frac{1}{1-f}$。

**反過來問「要加速幾倍」**：令 speedup 等於目標 $S$，解 $(1-f)+\frac fs=\frac1S$。如果算出 $\frac fs\le0$，就是**不可能**（111 P4.2）。

**make the common case fast**（115 Q1.3）就是 Amdahl 的白話版：佔比大的部分加速才有用；把佔 1% 的情況加速 100 倍，整體幾乎不變，如果因此拖慢了常見情況，整體反而變慢。

!!! example "115 Q2.2（10 分）：浮點指令佔 30% 時間，加速 5 倍，整體最多快幾倍"
    $\frac{1}{0.7+0.3/5}=\frac{1}{0.76}\approx1.32$。

!!! example "111 P4.2（10%）：程式 40% 可平行，要幾個核心才能效能加倍"
    $\frac{1}{0.6+0.4/n}=2$ → $0.6+\frac{0.4}{n}=0.5$ → $\frac{0.4}{n}=-0.1$，**無解**。

    上限是 $\frac{1}{0.6}\approx1.67$ 倍，**再多核心都不可能加倍**。這題考的就是你敢不敢寫「不可能」，並用 Amdahl 的上限說明。

!!! example "113 Q1（8%）：80% 可平行，(1) 8 核 speedup (2) 每次核心數加倍，通訊開銷增加原時間的 0.5%"
    (1) $\frac{1}{0.2+0.8/8}=\frac{1}{0.3}\approx3.33$。

    (2) 1→2→4→8 加倍了 3 次，開銷 $3\times0.5\%=1.5\%$：$\frac{1}{0.2+0.1+0.015}=\frac1{0.315}\approx3.17$。

### 1.3 時脈為什麼不能一直加 {#u1-3}

115 Q1.1（7 分）要你講兩個限制：

1. **功耗牆（power wall）**：動態功耗 $\approx\frac12CV^2f$。每個電晶體每切換一次，要把電容 $C$ 充電到電壓 $V$，耗能約 $\frac12CV^2$；每秒切換 $f$ 次，功率就是 $\frac12CV^2f$。時脈 $f$ 上去功耗跟著上去，而且高時脈通常要更高的 $V$，$V$ 又是平方，散熱撐不住。→ 改用**多核、平行**，用更多較慢的核心換效能。
2. **記憶體牆（memory wall）**：DRAM 延遲沒有跟著 CPU 變快，時脈再高也只是多等幾個週期。→ 發展**記憶體階層**（多層 cache）來隱藏延遲。
3. （可再補）**pipeline 越切越細的極限**：每級都有 pipeline 暫存器的固定延遲，切到最後收益變小，而 branch misprediction penalty 越來越大。→ 需要更好的**分支預測**與推測執行。

### 1.4 效能指標：MIPS 值、指令組合、功耗與平均數 {#u1-perf}

100–106 年幾乎每年都有一題：用 MIPS 值比快慢的陷阱（100、102）、從指令組合算記憶體存取的比例（100、104）、編譯器和處理器的搭配（102、103、104）、兩種改進的 Amdahl（101、104）、功耗（101、106）、benchmark 的平均（105）。全部都是 [1.1](#u1-1) 的 CPU time 公式換個問法。

#### 為什麼 MIPS 值高，不一定比較快？

**MIPS**（million instructions per second，每秒幾百萬條指令）：

$$\begin{aligned}\text{MIPS}&=\frac{\text{IC}}{\text{CPU time}\times10^6}\\&=\frac{f}{\text{CPI}\times10^6}\end{aligned}$$

它只看「每秒做幾條指令」，**不管指令數（IC）**。同一個程式，編譯器 A 產生很多簡單的指令（CPI 低、MIPS 高），編譯器 B 產生比較少、比較複雜的指令（CPI 高、MIPS 低），結果可能是 B 先跑完。比快慢**只能看 CPU time**。

另外兩個問題：不同 ISA 的指令做的事不一樣多，MIPS 不能拿來比；同一台機器跑不同程式，MIPS 也不一樣，所以沒有「一台機器的 MIPS 值」。

#### 一條指令會存取記憶體幾次？

- **每條指令都要抓一次指令**：1 次指令記憶體的讀取。
- **資料搬移指令**（load、store）**多 1 次**資料存取；load 是讀、store 是寫。

所以每條指令平均存取 $1+(\text{load/store 的比例})$ 次記憶體。例：load／store 佔 30%，每條指令平均存取 1.3 次，其中資料佔 $\frac{0.3}{1.3}\approx23\%$。

#### 編譯器和處理器各改哪個數字？

$$\text{CPU time}=\text{IC}\times\text{CPI}\times T$$

| 誰 | 改什麼 |
|---|---|
| 演算法、程式語言 | IC（還有指令組合，所以也影響 CPI） |
| 編譯器 | IC 和指令組合（→ CPI） |
| ISA | IC、CPI、T 都會影響 |
| 硬體實作（microarchitecture） | CPI、T |
| 製程 | T |

所以比較「某個編譯器 ＋ 某台處理器」時，**三個數字都要重算**，不能只比時脈或只比 CPI。

#### 動態功耗：$P=CV^2f$

晶片每切換一次，要把負載電容 C 充電到電壓 V；每秒切換 f 次。考題寫 $P=CFV^2$，課本寫 $\frac12CV^2f$，**算比例時 $\frac12$ 會消掉**，答案一樣：

$$\frac{P_{\text{new}}}{P_{\text{old}}}=\frac{C_{\text{new}}}{C_{\text{old}}}\times\left(\frac{V_{\text{new}}}{V_{\text{old}}}\right)^2\times\frac{f_{\text{new}}}{f_{\text{old}}}$$

電壓是平方，所以**降電壓最有效**。降電壓有極限（電晶體會漏電、不穩定），這就是 [1.3](#u1-3) 的功耗牆。另外還有**靜態功耗**（漏電流），晶片沒在切換也會耗電。

#### 一組 benchmark 要怎麼平均？

**算術平均**（arithmetic mean）$\frac1n\sum t_i$：適合「每個程式都跑一次、總共花多久」，也就是總時間。

**幾何平均**（geometric mean）$\sqrt[n]{\prod r_i}$：適合平均**比值**。SPEC（例如 SPECINT2006）先算每個程式的 SPECratio ＝ 參考機器的時間 ÷ 受測機器的時間，再取**幾何平均**。

**為什麼比值不能用算術平均**：A、B 兩台機器跑兩個程式。

| | 程式 1 | 程式 2 | 總時間 |
|---|---|---|---|
| A 的時間 | 1 秒 | 1000 秒 | 1001 秒 |
| B 的時間 | 10 秒 | 100 秒 | 110 秒 |
| B ÷ A | 10 | 0.1 | |
| A ÷ B | 0.1 | 10 | |

- 以 A 為準：B 的比值算術平均 $\frac{10+0.1}2=5.05$，好像 B 比較慢。
- 以 B 為準：A 的比值算術平均也是 5.05，好像 A 比較慢。
- 換參考機器，結論就反過來，矛盾。**幾何平均**兩種都是 $\sqrt{10\times0.1}=1$，結論一致（跟參考機器無關）。
- 但如果真的要每個程式各跑一次，看總時間：B 只要 110 秒，快很多。**幾何平均不代表總時間**，這是它的缺點。

!!! example "100 Q3（12%）：CPI：A 類 1、B 類 2、C 類 3。兩個編譯器的指令數（十億）：編譯器 1 是 5、1、1，編譯器 2 是 11、1、1。時脈 4 GHz。(1) 兩個版本的 MIPS 值，照 MIPS 誰快 (2) 執行時間，照時間誰快"
    **cycle 數**：

    - 編譯器 1：$(5\times1+1\times2+1\times3)\times10^9=10\times10^9$，指令 $7\times10^9$ 條。
    - 編譯器 2：$(11\times1+1\times2+1\times3)\times10^9=16\times10^9$，指令 $13\times10^9$ 條。

    **(2) 執行時間（編譯器 1 快）**：編譯器 1 $=\frac{10\times10^9}{4\times10^9}=2.5$ 秒；編譯器 2 $=\frac{16\times10^9}{4\times10^9}=4$ 秒。

    **(1) MIPS（編譯器 2 比較「高」）**：編譯器 1 $=\frac{7\times10^9}{2.5\times10^6}=2800$；編譯器 2 $=\frac{13\times10^9}{4\times10^6}=3250$。

    **結論**：照 MIPS 是編譯器 2 快，照執行時間是編譯器 1 快。編譯器 2 多產生了 60 億條便宜的 A 類指令，MIPS 被灌高，實際卻慢了 1.6 倍。這題就是要你寫出「MIPS 會誤導，要看執行時間」。

!!! example "102 Q1（18%）：Mbase 500 MHz；硬體最佳化後的 Mopt 600 MHz。指令比例 A 40%、B 25%、C 25%、D 10%；CPI 在 Mbase 是 2、3、3、5，在 Mopt 是 2、2、3、4。(1) 兩台的 CPI 和 MIPS (2) 改良的編譯器 Mcomp 讓 A、B、C、D 的指令數變成原本的 90%、90%、85%、95%，Mcomp 的 CPI，比 Mbase 快幾倍"
    **(1) Mbase（CPI 2.8，MIPS 178.6）**：$\text{CPI}=0.4\times2+0.25\times3+0.25\times3+0.1\times5=0.8+0.75+0.75+0.5=2.8$；$\text{MIPS}=\frac{500}{2.8}\approx178.6$。

    **(1) Mopt（CPI 2.45，MIPS 244.9）**：$\text{CPI}=0.8+0.5+0.75+0.4=2.45$；$\text{MIPS}=\frac{600}{2.45}\approx244.9$。

    **(2) Mcomp 的指令數（原本的 0.8925 倍）**：以 Mbase 的 1 條指令為單位，A $0.4\times0.9=0.36$、B $0.25\times0.9=0.225$、C $0.25\times0.85=0.2125$、D $0.1\times0.95=0.095$，加起來 0.8925。

    **(2) Mcomp 的 cycle 數與 CPI（2.81）**：$0.36\times2+0.225\times3+0.2125\times3+0.095\times5=0.72+0.675+0.6375+0.475=2.5075$；$\text{CPI}=\frac{2.5075}{0.8925}\approx2.81$。

    **(2) 快幾倍（1.12）**：同一台機器、同一個時脈，時間比 ＝ cycle 數比 $=\frac{2.8}{2.5075}\approx1.12$。

    注意 Mcomp 的 CPI（2.81）比 Mbase（2.8）還**高**，MIPS 也比較低（約 178.0），卻比較快，因為指令數少了 10.75%。

!!! example "100 Q1（12%）、104 Q1（14%）：MIPS 指令在 SPEC2000 的比例"
    **題目條件**：

    | 類別 | CPI | 整數程式 | 浮點程式 |
    |---|---|---|---|
    | 算術（add、sub、addi） | 1.0 | 24% | 48% |
    | 資料搬移（lw、sw、lb、sb、lui） | 1.4 | 36% | 39% |
    | 邏輯（and、or、nor、andi、ori） | 1.0 | 18% | 4%（104 年是 5%） |
    | 條件分支（beq、bne、slt、slti） | 1.7 | 18% | 6% |
    | 跳躍（j、jr、jal） | 1.2 | 4% | 2% |

    **100 Q1.1 整數程式：記憶體存取中資料佔幾成（26.5%）**：每條指令抓指令 1 次，資料搬移再多 0.36 次。$\frac{0.36}{1+0.36}\approx26.5\%$。

    **100 Q1.2、104 Q1.1 浮點程式：記憶體存取中讀取佔幾成（90.6%）**：資料搬移的三分之二是 load。讀 ＝ 抓指令 1 ＋ load $\frac23\times0.39=0.26$ ＝ 1.26；全部 ＝ $1+0.39=1.39$。$\frac{1.26}{1.39}\approx90.6\%$。

    **100 Q1.3、104 Q1.2 平均 CPI（1.24）**：整數、浮點的比例先平均：算術 36%、資料搬移 37.5%、邏輯 11.5%（104 年）、分支 12%、跳躍 3%。

    $$\begin{aligned}&0.36\times1+0.375\times1.4\\&\quad+0.115\times1+0.12\times1.7\\&\quad+0.03\times1.2\\&=1.24\end{aligned}$$

    100 年的浮點欄只加到 99%（邏輯 4%），照抄算出 1.235；寫一句「比例和不是 100%，照題目數字算」就好。

    **104 Q1.3 支援 update addressing（未修改的比較快，快約 1.12 倍）**：update addressing 是「load／store 順便把基底暫存器加上位移」，可以省掉一條算位址的 add。

    - 25% 的資料搬移能改：$0.25\times0.36=0.09$，每改一條就少一條算術指令。
    - cycle 數（以原本 1 條指令為單位）：原本 $0.24+0.36\times1.4+0.18+0.18\times1.7+0.04\times1.2=1.278$；少了 0.09 條 CPI 1 的指令 → $1.278-0.09=1.188$。
    - 週期變長 20%：時間 $1.188\times1.2=1.4256$，原本 1.278。
    - **未修改的比較快**：$\frac{1.4256}{1.278}\approx1.12$ 倍。省下的指令（9%）補不回週期變長的 20%。

!!! example "103 Q1（12%）：同一個 ISA 的兩種實作 P1（2.5 GHz）、P2（3 GHz），程式 $10^6$ 條指令：A 10%、B 20%、C 50%、D 20%。(a) 誰快 (b) 各自的 CPI"
    題目給了兩組 CPI，各算一次：

    | 組 | 機器 | A、B、C、D 的 CPI | 平均 CPI | 時間 |
    |---|---|---|---|---|
    | (a) | P1 | 1、2、3、3 | $0.1+0.4+1.5+0.6=2.6$ | $\frac{10^6\times2.6}{2.5\times10^9}$ s ＝ 1.04 ms |
    | (a) | P2 | 2、2、2、2 | 2.0 | $\frac{10^6\times2}{3\times10^9}$ s ≈ 0.67 ms |
    | (b) | P1 | 2、1.5、2、1 | $0.2+0.3+1.0+0.2=1.7$ | 0.68 ms |
    | (b) | P2 | 1、2、1、1 | $0.1+0.4+0.5+0.2=1.2$ | 0.40 ms |

    兩組都是 **P2 比較快**：時脈高、平均 CPI 又低。

!!! example "104 Q2（12%）：I1 4 GHz、I2 2 GHz。CPI：A 類在 I1／I2 是 2／1、B 類 3／2、C 類 5／2。三個編譯器的指令比例：C1 40%、40%、20%；C2 40%、20%、40%；C3 50%、25%、25%（指令數一樣）。(1) 都用 C1，I1 比 I2 快幾倍 (2) 買哪台、用哪個編譯器"
    指令數一樣，比「每條指令平均幾 ns」＝ CPI ÷ 時脈（GHz）：

    | | I1 的 CPI | I1 每條（ns） | I2 的 CPI | I2 每條（ns） |
    |---|---|---|---|---|
    | C1 | $0.8+1.2+1.0=3.0$ | 0.75 | $0.4+0.8+0.4=1.6$ | 0.80 |
    | C2 | $0.8+0.6+2.0=3.4$ | 0.85 | $0.4+0.4+0.8=1.6$ | 0.80 |
    | C3 | $1.0+0.75+1.25=3.0$ | 0.75 | $0.5+0.5+0.5=1.5$ | 0.75 |

    **(1) 1.067 倍**：都用 C1，$\frac{0.80}{0.75}\approx1.067$。

    **(2) 用 C3**：最快的是 0.75 ns，有三個組合並列（I1＋C1、I1＋C3、I2＋C3）。**C3 在兩台機器上都是最快的**，所以選 C3，機器兩台一樣快，任選一台（例如時脈低、通常比較省電的 I2）。寫出比較表、指出並列，再給理由，就能拿到分數。

!!! example "101 Q1（15%）、104 Q3（10%）：乘法可以快 4 倍、記憶體存取可以快 2 倍。101：程式 200 秒，乘法 50%、記憶體 20%、其他 30%；104：程式 100 秒，乘法 20%、記憶體 50%、其他 30%"
    **兩種一起做的 Amdahl**：每一部分各自除以自己的加速倍數，再加起來。

    $$\text{新時間}=\sum_i\frac{f_i}{s_i}$$

    **101（C1 1.6、C2 1.11、C3 1.90）**：

    - 只改乘法：$0.5/4+0.5=0.625$，speedup $=1.6$（200 秒 → 125 秒）。
    - 只改記憶體：$0.2/2+0.8=0.9$，speedup $\approx1.11$（180 秒）。
    - 兩個都改：$0.5/4+0.2/2+0.3=0.525$，speedup $\approx1.90$（105 秒）。

    **104 Q3.1 兩個都改（1.67）**：$0.2/4+0.5/2+0.3=0.6$，speedup $=\frac1{0.6}\approx1.67$。

    **104 Q3.2 什麼程式會讓兩種改進一樣快**：只改乘法省下 $f_m-\frac{f_m}4=0.75f_m$；只改記憶體省下 $f_{mem}-\frac{f_{mem}}2=0.5f_{mem}$。省下的一樣多就平手：

    $$\begin{aligned}&0.75f_m=0.5f_{mem}\\&\Rightarrow\ f_{mem}=1.5f_m\end{aligned}$$

    例：乘法 20%、記憶體 30%、其他 50%（兩種都是 1.18 倍）；乘法 30%、記憶體 45%、其他 25%（都是 1.29 倍）。

!!! example "101 Q2（5%）：$P=CFV^2$。新處理器的電容是舊的 80%、電壓降 20%、時脈快 20%，$P_{\text{new}}$ 是 $P_{\text{old}}$ 的幾倍"
    $$\begin{aligned}\frac{P_{\text{new}}}{P_{\text{old}}}&=0.8\times1.2\times0.8^2\\&=0.8\times1.2\times0.64\\&=0.6144\end{aligned}$$

    **0.6144 倍**（省了約 39%）。時脈還快了 20%，靠的是電壓的平方。

!!! example "106 Q2（10%）：伺服器平常只用到 60% 的能力，但要耗 90% 的最大功率。新系統可以讓伺服器進入「barely alive」狀態，耗 20% 的最大功率。(1) 關掉 60% 的伺服器省多少電 (2) 讓 60% 進入 barely alive 省多少電"
    **假設**：剩下的伺服器每台還是耗 90% 的最大功率（題目沒說負載重新分配，照 COD 習題的算法）。設 N 台、每台最大功率 P。原本 $0.9NP$。

    **(1) 關掉 60%（省 60%）**：剩 $0.4N\times0.9P=0.36NP$，省 $0.54NP$，是原本的 $\frac{0.54}{0.9}=60\%$。

    **(2) 60% barely alive（省約 46.7%）**：$0.4N\times0.9P+0.6N\times0.2P=0.36NP+0.12NP=0.48NP$，省 $0.42NP$，是原本的 $\frac{0.42}{0.9}\approx46.7\%$。

    **意思**：barely alive 少省一點電，但需要時能馬上恢復，不用像關機那樣等很久重開。

!!! example "105 Q5（20%）：(1) 算術平均和幾何平均的差別，SPECINT2006 用哪一個 (2) 處理器效能成長圖（1978–2012）：縱軸是線性還是 log？直線代表什麼成長？1986–2002 成長快、2002 後變慢的原因 (3) 提升條件分支效能的兩種設計"
    **(1)** 算術平均是加起來除以 n，適合平均時間（＝ 總時間）；幾何平均是乘起來開 n 次方，適合平均比值，而且**不受參考機器影響**（上面 A、B 兩台的例子）。SPECINT2006 用 SPECratio 的**幾何平均**。

    **(2)** 縱軸是 **log 刻度**（1、10、100、1000……每一格是 10 倍）。log 刻度上的直線代表**指數成長**（每年乘上固定倍數）。

    - **1986–2002 成長快**（每年約 50%）：製程進步（電晶體更快、更多，時脈一直加）；架構創新（RISC、pipeline、superscalar 等指令層級平行、cache）。
    - **2002 後變慢**（每年約 20% 左右）：**功耗牆**（時脈再加就散熱不了，[1.3](#u1-3)）；**指令層級平行挖不出更多**；**記憶體延遲**沒跟上（記憶體牆）。所以改成多核心。

    **(3)** 任選兩個：**分支預測**（[單元 5](#u5)：2-bit 預測器、branch target buffer）；**提早決定分支**（在 ID 級就比較、算出目標，penalty 只剩 1 cycle）；**delayed branch**（分支後面那個 slot 放一定要執行的指令）；**loop unrolling**（減少分支的次數）；**predication／條件搬移**（把短的 if 改成不分支的指令）。

!!! example "106 Q1.4（1%）是非：週期和 CPI 都增加 10%、指令數減少 20%，執行時間不變"
    **錯**。$1.1\times1.1\times0.8=0.968$，時間變成原本的 96.8%，**少了 3.2%**。三個數字要相乘，不能加減（$+10\%+10\%-20\%=0$ 是錯的算法）。

!!! example "103 Q3（12%）是非：計算機的基本名詞"
    這幾句出自 COD 第 1 章的名詞配對習題，對照課本的定義判斷：

    | 敘述 | 答案與理由 |
    |---|---|
    | (a) multi-core processor 由多個晶片組成，每個晶片一顆處理器 | **錯**。多核心是**同一顆晶片**上有多個處理器（核心） |
    | (b) server 由幾百到幾千顆處理器、TB 等級的記憶體組成 | **錯**。這是 **supercomputer**；server 是透過網路、同時服務多個使用者的電腦 |
    | (c) RAM 的存取時間比硬碟長 | **錯**。DRAM 約 50–100 ns，硬碟約 5–10 ms，硬碟慢十萬倍左右 |
    | (d) 組合語言是處理器看得懂的命令 | **錯**。處理器看得懂的是**機器語言**（二進位的 instruction）；組合語言是它的符號表示，要經過 assembler 翻譯 |
    | (e) application software 是使用者開發的軟體／程式 | **對**。課本習題的定義就是 software/programs developed by the users（相對於系統軟體） |
    | (f) 0/0 在 IEEE 754 的結果是 NaN | **對**。見 [9.2](#u9-dec) 的特殊值 |

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 關於 MIPS 值（million instructions per second），下面哪一句對？

1. 同一個程式，MIPS 值高的機器一定比較快
2. MIPS 值跟 CPI 無關
3. 編譯器產生比較多的簡單指令，可能讓 MIPS 變高、執行時間卻變長
4. 不同 ISA 的機器可以直接用 MIPS 比快慢

??? quiz "看解析"
    **C**。MIPS $=\frac{f}{\text{CPI}\times10^6}$，不看指令數。100 Q3 就是這個例子：編譯器 2 的 MIPS 比較高，卻慢了 1.6 倍。A 錯在指令數可能不同；B 錯，CPI 在分母；D 錯，不同 ISA 一條指令做的事不一樣多。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 電壓和時脈都降低 15%，電容不變，動態功耗變成原本的多少？

1. 85%
2. 約 61%
3. 約 72%
4. 70%

??? quiz "看解析"
    **B**。$0.85^2\times0.85=0.85^3\approx0.614$。電壓是平方、時脈是一次方，一共三次方。C 的 72% 只算了電壓的平方（$0.85^2$）。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** SPEC 用幾何平均來總結 SPECratio，主要原因是？

1. 幾何平均比較好算
2. 幾何平均等於總執行時間
3. 幾何平均一定比算術平均大
4. 換一台參考機器，兩台受測機器的比較結果不會改變

??? quiz "看解析"
    **D**。幾何平均的比值相除時，參考機器的時間會消掉，所以結論跟參考機器無關。B 錯，總時間要用算術平均；C 錯，幾何平均一定 ≤ 算術平均。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 一個程式 30% 是 load／store，其他指令都不存取資料。所有記憶體存取中，資料存取佔幾成？

1. 約 23%
2. 30%
3. 約 43%
4. 70%

??? quiz "看解析"
    **A**。每條指令抓指令 1 次，再加平均 0.3 次資料存取，共 1.3 次：$\frac{0.3}{1.3}\approx23\%$。B 忘了每條指令都要抓指令。

</div>

**W-1.** 1 GHz 的機器。編譯器 A：$2\times10^9$ 條指令，CPI 1.5；編譯器 B：$10^9$ 條指令，CPI 2.5。算兩個版本的執行時間和 MIPS 值，誰比較快？

??? quiz "看參考答案"
    **執行時間**：A $=\frac{2\times10^9\times1.5}{10^9}=3$ 秒；B $=\frac{10^9\times2.5}{10^9}=2.5$ 秒。

    **MIPS**：A $=\frac{2\times10^9}{3\times10^6}\approx667$；B $=\frac{10^9}{2.5\times10^6}=400$。

    **B 比較快**（快 $\frac{3}{2.5}=1.2$ 倍），雖然 A 的 MIPS 值高了快一倍。B 的指令少一半，每條比較貴，但總時間比較短。

### 1.5 觀念小考 {#u1-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。這一組綜合 1.0～1.3。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 程式有 $10^9$ 條指令、CPI 1.5、時脈 2 GHz，CPU time 是多少？

1. 3 秒
2. 0.75 秒
3. 1.33 秒
4. 0.5 秒

??? quiz "看解析"
    **B**。$\frac{10^9\times1.5}{2\times10^9}=0.75$ 秒。A 是把時脈乘上去而不是除。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 指令組合：ALU 50%（CPI 1）、load 30%（CPI 5）、branch 20%（CPI 2）。平均 CPI 是多少？

1. 2.67
2. 8
3. 1.6
4. 2.4

??? quiz "看解析"
    **D**。$0.5\times1+0.3\times5+0.2\times2=0.5+1.5+0.4=2.4$。A 是三種 CPI 直接平均 $(1+5+2)/3$，沒有照比例加權。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 同一個程式換了編譯器，指令數少了 20%，CPI 卻多了 10%。CPU time 變成原本的幾倍？

1. 0.88
2. 0.9
3. 1.1
4. 0.72

??? quiz "看解析"
    **A**。時脈不變，$0.8\times1.1=0.88$，快了一點。B 是把百分比直接相減（−20% ＋ 10%），但它們是相乘的關係。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 程式 60% 的時間可以加速 3 倍，整體 speedup 是多少？

1. 3
2. 1.8
3. 約 1.67
4. 2.5

??? quiz "看解析"
    **C**。$\frac1{0.4+0.6/3}=\frac1{0.6}\approx1.67$。A 以為整個程式都快 3 倍。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 想讓整體快 2 倍，佔 40% 時間的那部分要加速幾倍？

1. 5 倍
2. 不可能：這部分就算變成 0，整體最多快 $\frac1{0.6}\approx1.67$ 倍
3. 2 倍
4. 4 倍

??? quiz "看解析"
    **B**。$\frac1{0.6+0.4/s}=2$ 要 $0.4/s=-0.1$，沒有正數解。先算上限 $\frac1{1-f}$，目標超過上限就不用算了。

</div>

**W-1.** 同一個程式，在 A（2 GHz）上編譯出 $10^9$ 條指令、CPI 2；在 B（3 GHz）上編譯出 $1.2\times10^9$ 條指令、CPI 2.4。誰比較快？快幾倍？

??? quiz "看參考答案"
    - **A（1 秒）**：$\frac{10^9\times2}{2\times10^9}=1$。
    - **B（0.96 秒）**：$\frac{1.2\times10^9\times2.4}{3\times10^9}=0.96$。
    - **B 比較快，約 1.04 倍**：$1\div0.96\approx1.04$。

    B 的指令比較多、CPI 也比較高，靠時脈才贏一點點：三個數字一定要一起算。

**W-2.** 程式跑 100 秒，其中 90 秒在 CPU 計算、10 秒在等 I/O（不能加速）。想讓總時間變成 50 秒，CPU 的部分要快幾倍？

??? quiz "看參考答案"
    $$\begin{aligned}&10+\frac{90}{s}=50\\&\Rightarrow\ \frac{90}{s}=40\\&\Rightarrow\ s=2.25\end{aligned}$$

    CPU 的部分要快 **2.25 倍**。檢查上限：I/O 的 10 秒怎麼樣都在，最多快 $100\div10=10$ 倍，50 秒（2 倍）在範圍內。

### 1.6 換數字練習 {#u1-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：CPU time 與誰比較快

**做法**：CPU time ＝ IC × CPI ÷ 時脈；三個數字一起算，比時間（[1.1](#u1-1)）。

**P-1.** 同一個程式（$2\times10^9$ 條指令），A 的 CPI 1.5、時脈 3 GHz；B 的 CPI 2、時脈 5 GHz。誰比較快？快幾倍？

??? quiz "看完整解答"
    - **A（1 秒）**：$\frac{2\times10^9\times1.5}{3\times10^9}$。
    - **B（0.8 秒）**：$\frac{2\times10^9\times2}{5\times10^9}$。
    - **答案**：B 比較快，$1\div0.8=$ **1.25 倍**。


**P-2.** 指令組合：ALU 40%（CPI 1）、load 30%（CPI 4）、store 10%（CPI 3）、branch 20%（CPI 2）。$10^9$ 條指令、時脈 2 GHz，CPU time 是多少？

??? quiz "看完整解答"
    - **平均 CPI（2.3）**：$0.4\times1+0.3\times4+0.1\times3+0.2\times2=0.4+1.2+0.3+0.4$。
    - **CPU time（1.15 秒）**：$\frac{10^9\times2.3}{2\times10^9}$。


**P-3.** 換了編譯器之後，指令數少了 25%，CPI 多了 20%，時脈不變。新的程式快了幾倍？

??? quiz "看完整解答"
    - **時間比（0.9）**：$0.75\times1.2=0.9$，新的時間是原本的 0.9 倍。
    - **答案**：快了 $1\div0.9\approx$ **1.11 倍**。百分比要相乘，不能直接相減（−25%＋20%）。


**P-4.** A：4 GHz、CPI 2.0；B：3 GHz、CPI 1.2。同一個程式誰快？快幾倍？

??? quiz "看完整解答"
    - **每條指令的時間**：A 是 $2.0\div4\text{ GHz}=0.5$ ns，B 是 $1.2\div3\text{ GHz}=0.4$ ns。
    - **答案**：B 比較快，$0.5\div0.4=$ **1.25 倍**，雖然它的時脈比較低。


**P-5.** 一個程式現在跑 10 秒。換新的處理器後 CPI 會變成原本的 1.2 倍，想讓它只跑 6 秒，時脈要變成原本的幾倍？

??? quiz "看完整解答"
    - **列式**：$\frac{\text{IC}\times1.2\,\text{CPI}}{f_{\text{新}}}=6$、$\frac{\text{IC}\times\text{CPI}}{f}=10$。
    - **相除**：$\frac{1.2\,f}{f_{\text{新}}}=\frac{6}{10}$，所以 $f_{\text{新}}=\frac{1.2\times10}{6}f=2f$。
    - **答案**：時脈要變成 **2 倍**。


**P-6.** $3\times10^9$ 條指令、CPI 1.5、時脈 2 GHz。CPU time 和 MIPS 值各是多少？

??? quiz "看完整解答"
    - **CPU time（2.25 秒）**：$\frac{3\times10^9\times1.5}{2\times10^9}$。
    - **MIPS（約 1333）**：$\frac{\text{時脈}}{\text{CPI}\times10^6}=\frac{2\times10^9}{1.5\times10^6}$。也可以用 $\frac{\text{IC}}{\text{時間}\times10^6}=\frac{3\times10^9}{2.25\times10^6}$，一樣。


#### 題型二：Amdahl 定律

**做法**：新時間 ＝ $(1-f)+f/s$；反推 $s$ 時先算上限 $\frac1{1-f}$（[1.2](#u1-2)）。

**P-7.** 70% 的時間可以加速 5 倍，整體 speedup 是多少？

??? quiz "看完整解答"
    - **新時間（0.44）**：$0.3+\frac{0.7}{5}=0.3+0.14$。
    - **答案**：$\frac1{0.44}\approx$ **2.27**。


**P-8.** 90% 的時間可以加速 10 倍，整體 speedup 是多少？

??? quiz "看完整解答"
    - **新時間（0.19）**：$0.1+\frac{0.9}{10}=0.1+0.09$。
    - **答案**：$\frac1{0.19}\approx$ **5.26**。只快 10 倍的部分，整體連 6 倍都不到。


**P-9.** 80% 的時間可以加速。想讓整體快 3 倍，這部分要加速幾倍？

??? quiz "看完整解答"
    - **列式**：$\frac1{0.2+0.8/s}=3$，所以 $0.2+\frac{0.8}s=\frac13$。
    - **解 $s$**：$\frac{0.8}{s}=\frac13-0.2=\frac{2}{15}$，$s=0.8\times\frac{15}2=$ **6**。


**P-10.** 一半的時間可以加速，最多能快幾倍？

??? quiz "看完整解答"
    - **上限**：$\frac1{1-f}=\frac1{0.5}=$ **2 倍**，就算那一半變成 0 秒也一樣。


**P-11.** 浮點運算佔 40% 的時間、加速 4 倍；記憶體存取佔 30%、加速 2 倍；其他 30% 不變。整體 speedup？

??? quiz "看完整解答"
    - **新時間（0.55）**：$0.3+\frac{0.4}4+\frac{0.3}2=0.3+0.1+0.15$。
    - **答案**：$\frac1{0.55}\approx$ **1.82**。兩部分分別縮短，再加起來。


**P-12.** 60% 的時間可以加速。想讓整體快 3 倍，做得到嗎？

??? quiz "看完整解答"
    - **先算上限**：$\frac1{1-0.6}=2.5$。
    - **答案**：**做不到**，3 倍超過上限 2.5 倍，加速再多倍也沒用。


### 1.7 考古題變化題 {#u1-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 115 Q1.2、Q2.1・反過來問）$4\times10^9$ 條指令：ALU 50%（CPI 1）、記憶體 30%（CPI 4）、分支 20%（CPI 2），時脈 2 GHz。(a) 執行時間 (b) 記憶體指令的 CPI 要降到多少，整體才會快 1.4 倍？(c) 就算記憶體指令的 CPI 降到 0，最多快幾倍？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給新的 CPI 求 speedup；這題反過來，給目標 speedup 求 CPI，還要想到「降到 0」也有上限。
    - **(a)**：$\text{CPI}=0.5\times1+0.3\times4+0.2\times2=2.1$；時間 $=\frac{4\times10^9\times2.1}{2\times10^9}=$ **4.2 秒**。
    - **(b)**：指令數和時脈不變，快 1.4 倍 ＝ CPI 變成 $\frac{2.1}{1.4}=1.5$。設記憶體指令的 CPI 是 $x$：$0.5+0.3x+0.4=1.5$，$x=$ **2**。
    - **(c)**：記憶體指令 CPI 是 0 時，$\text{CPI}=0.5+0.4=0.9$，最多快 $\frac{2.1}{0.9}\approx$ **2.33 倍**。這就是 Amdahl 定律：改不到的部分（ALU、分支）決定上限。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 115 Q2.2、111 P4.2・反過來問）浮點指令佔執行時間的 30%。(a) 浮點要加速幾倍，整體才會快 1.2 倍？(b) 想讓整體快 1.5 倍做得到嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給加速倍數求 speedup；這題反過來求加速倍數，(b) 跟 111 P4.2 一樣要敢寫「不可能」。
    - **(a)**：設浮點加速 $k$ 倍：$\frac{1}{0.7+0.3/k}=1.2$ → $0.7+\frac{0.3}{k}=\frac{1}{1.2}\approx0.8333$ → $\frac{0.3}{k}=0.1333$ → $k=$ **2.25**。
    - **(b)**：$k$ 再大，時間最少也是 0.7（不能加速的 70%），speedup 上限 $\frac{1}{0.7}\approx1.43<1.5$，**做不到**。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 113 Q1・換數字・延伸）程式 90% 可以平行。(1) 16 核的 speedup (2) 核心數每加倍一次，通訊開銷增加原時間的 0.5%，16 核的 speedup (3) 照 (2) 的開銷，核心數是 2 的幾次方時最快？

??? quiz "看完整解答"
    - **跟原題差在哪**：可平行的比例和核心數換了；(3) 多問一步：開銷會越加越多，核心不是越多越好。
    - **(1)**：$\frac{1}{0.1+0.9/16}=\frac{1}{0.15625}=$ **6.4**。
    - **(2)**：1 → 16 加倍了 4 次，開銷 $4\times0.5\%=2\%$：$\frac{1}{0.1+0.05625+0.02}=\frac{1}{0.17625}\approx$ **5.67**。
    - **(3)**：$2^k$ 核的時間是 $0.1+\frac{0.9}{2^k}+0.005k$。再加倍一次，平行部分少了 $\frac{0.9}{2^{k+1}}$、開銷多了 0.005，所以只要 $\frac{0.9}{2^{k+1}}>0.005$（$2^{k+1}<180$）就值得加倍。
        - 64 → 128 核：省 $\frac{0.9}{128}\approx0.0070>0.005$，還值得。
        - 128 → 256 核：省 $\frac{0.9}{256}\approx0.0035<0.005$，反而變慢。
        - 答案 **128 核**，speedup $\frac{1}{0.1+0.0070+0.035}\approx7.04$。

    我用程式重算過每一步，答案一樣。


**考古變化 4.**（改自 100 Q3・換數字）CPI：A 類 1、B 類 2、C 類 4。兩個編譯器產生的指令數（十億條）：編譯器 1 是 A 6、B 2、C 1；編譯器 2 是 A 10、B 1、C 1。時脈 4 GHz。(1) 兩個版本的 MIPS 值，照 MIPS 誰快 (2) 執行時間，照時間誰快

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，結論的「陷阱」一樣：MIPS 高不代表快。
    - **cycle 數**：編譯器 1：$(6\times1+2\times2+1\times4)\times10^9=14\times10^9$，指令 $9\times10^9$；編譯器 2：$(10\times1+1\times2+1\times4)\times10^9=16\times10^9$，指令 $12\times10^9$。
    - **(2) 執行時間**：編譯器 1 $=\frac{14\times10^9}{4\times10^9}=3.5$ 秒；編譯器 2 $=\frac{16\times10^9}{4\times10^9}=4$ 秒。**編譯器 1 快**。
    - **(1) MIPS**：編譯器 1 $=\frac{9\times10^9}{3.5\times10^6}\approx2571$；編譯器 2 $=\frac{12\times10^9}{4\times10^6}=3000$。照 MIPS 是**編譯器 2**「比較快」。
    - **結論**：編譯器 2 多產生了一堆便宜的 A 類指令，MIPS 被灌高，實際卻慢了 $\frac{4}{3.5}\approx1.14$ 倍。比效能要看執行時間。

    我用程式重算過每一步，答案一樣。


**考古變化 5.**（改自 102 Q1・換數字）Mbase 時脈 1 GHz；硬體最佳化後的 Mopt 時脈 1.2 GHz。指令比例 A 50%、B 20%、C 20%、D 10%；CPI 在 Mbase 是 1、2、3、4，在 Mopt 是 1、2、2、3。(1) 兩台的 CPI 和 MIPS (2) 新編譯器讓 A、B、C、D 的指令數變成原本的 80%、90%、90%、100%，在 Mbase 上跑：CPI 多少？比原本快幾倍？(3) 新編譯器的程式放到 Mopt 上跑，比「Mbase＋舊編譯器」快幾倍？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，還多了 (3)：硬體和編譯器的改進一起用。
    - **(1) Mbase**：$\text{CPI}=0.5+0.4+0.6+0.4=1.9$，$\text{MIPS}=\frac{1000}{1.9}\approx526.3$。
    - **(1) Mopt**：$\text{CPI}=0.5+0.4+0.4+0.3=1.6$，$\text{MIPS}=\frac{1200}{1.6}=750$。
    - **(2) 指令數**（以原本 1 條為單位）：A $0.4$、B $0.18$、C $0.18$、D $0.1$，共 $0.86$。cycle 數 $0.4\times1+0.18\times2+0.18\times3+0.1\times4=1.7$，$\text{CPI}=\frac{1.7}{0.86}\approx1.977$（比 1.9 **還高**）。同一台機器，快 $\frac{1.9}{1.7}\approx$ **1.12 倍**。
    - **(3)**：cycle 數 $0.4\times1+0.18\times2+0.18\times2+0.1\times3=1.42$，時脈 1.2 GHz。時間比 $=\frac{1.9/1.0}{1.42/1.2}=\frac{1.9}{1.183}\approx$ **1.61 倍**。
    - **重點**：(2) 的 CPI 變高、MIPS 變低，卻比較快，因為指令數少了 14%。

    我用程式重算過每一步，答案一樣。


**考古變化 6.**（改自 103 Q1、104 Q2・換數字）同一個 ISA 的兩種實作：P1 時脈 2 GHz，A、B、C 三類指令的 CPI 是 1、2、3；P2 時脈 3 GHz，CPI 是 2、3、3。程式的指令比例 A 30%、B 50%、C 20%。誰比較快？快幾倍？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 P2 時脈高、CPI 又低，一眼看得出來；這題 P2 的 CPI 比較**高**，要算到底才知道。
    - **平均 CPI**：P1 $=0.3+1.0+0.6=1.9$；P2 $=0.6+1.5+0.6=2.7$。
    - **每條指令平均時間**（CPI ÷ 時脈）：P1 $=\frac{1.9}{2\text{ GHz}}=0.95$ ns；P2 $=\frac{2.7}{3\text{ GHz}}=0.9$ ns。
    - **答案**：**P2 比較快**，快 $\frac{0.95}{0.9}\approx1.06$ 倍。CPI 高不代表慢，要跟時脈一起看。

    我用程式重算過每一步，答案一樣。


**考古變化 7.**（改自 101 Q1、104 Q3・換數字）程式跑 150 秒：乘法佔 30%、記憶體存取 40%、其他 30%。乘法可以快 3 倍、記憶體存取可以快 2 倍。(a) 只改乘法 (b) 只改記憶體 (c) 兩個都改，各要幾秒？(d) 如果乘法和記憶體都快到無限，最多快幾倍？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，而且 (a)、(b) 剛好一樣快，可以順便看出「省下的時間」才是比較的重點。
    - **(a)**：$\frac{0.3}{3}+0.7=0.8$ → **120 秒**（1.25 倍）。
    - **(b)**：$\frac{0.4}{2}+0.6=0.8$ → **120 秒**（1.25 倍）。
    - **(c)**：$\frac{0.3}{3}+\frac{0.4}{2}+0.3=0.6$ → **90 秒**（約 1.67 倍）。
    - **為什麼 (a)、(b) 一樣**：只改乘法省下 $0.3-0.1=0.2$；只改記憶體省下 $0.4-0.2=0.2$，省的一樣多。
    - **(d)**：剩下「其他」的 30% 不能加速，上限 $\frac{1}{0.3}\approx$ **3.33 倍**。

    我用程式重算過每一步，答案一樣。


**考古變化 8.**（改自 101 Q2・反過來問）動態功耗 $P=CFV^2$。(a) 新處理器的電容是舊的 85%、電壓降 15%、時脈快 15%，$P_{\text{new}}$ 是 $P_{\text{old}}$ 的幾倍？(b) 如果電容和時脈都不變，想讓功耗變成一半，電壓要降多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 換數字；(b) 反過來，給功耗求電壓，要開根號。
    - **(a)**：$\frac{P_{\text{new}}}{P_{\text{old}}}=0.85\times1.15\times0.85^2=0.85^3\times1.15\approx0.614\times1.15\approx$ **0.706 倍**。
    - **(b)**：$V^2$ 要變成一半，$V$ 變成 $\sqrt{0.5}\approx0.707$ 倍，也就是**降約 29.3%**。
    - **重點**：功耗跟電壓的**平方**成正比，所以降電壓是省電最有效的方法（但電壓太低電晶體會變慢，時脈就上不去）。

    我用程式重算過每一步，答案一樣。


**考古變化 9.**（改自 106 Q2・換數字）伺服器平常只用到 50% 的能力，但要耗 80% 的最大功率。新系統可以讓伺服器進入「barely alive」狀態，只耗 15% 的最大功率。(1) 關掉 50% 的伺服器，省多少電？(2) 讓 50% 的伺服器進入 barely alive，省多少電？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，算法一樣（照原題的假設：剩下的伺服器每台還是耗 80% 的最大功率）。
    - **原本**：$N$ 台、每台最大功率 $P$，共 $0.8NP$。
    - **(1)**：剩 $0.5N\times0.8P=0.4NP$，省 $0.4NP$，是原本的 $\frac{0.4}{0.8}=$ **50%**。
    - **(2)**：$0.5N\times0.8P+0.5N\times0.15P=0.4NP+0.075NP=0.475NP$，省 $0.325NP$，是原本的 $\frac{0.325}{0.8}\approx$ **40.6%**。

    我用程式重算過每一步，答案一樣。


**考古變化 10.**（改自 106 Q1.4・換數字）是非（錯的要說明）：時脈**頻率**提高 25%、CPI 增加 20%、指令數減少 10%，執行時間不變。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給的是「週期」增加；這題給的是「頻率」提高，頻率在分母，要用除的。
    - **算法**：時間 ＝ 指令數 × CPI ÷ 頻率 $=0.9\times1.2\div1.25=0.864$。
    - **答案**：**錯**。時間變成原本的 86.4%，快了約 13.6%。三個數字要相乘、相除，不能直接加減（$-10\%+20\%-25\%$ 這種算法是錯的）。

    我用程式重算過每一步，答案一樣。


**考古變化 11.**（改自 105 Q5・實際算）兩台機器跑兩個程式的時間（秒）：A 是 1 和 1000，B 是 10 和 100。(a) 用 A 當參考，算 B 的「時間比」的算術平均和幾何平均 (b) 用 B 當參考，再算一次 A 的。說明為什麼 SPEC 用幾何平均。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問「SPEC 用哪一種平均」；這題用數字親眼看到算術平均會自相矛盾。
    - **(a) 以 A 為準**：B 的時間比是 $\frac{10}{1}=10$、$\frac{100}{1000}=0.1$。算術平均 $\frac{10+0.1}{2}=5.05$（B 好像慢 5 倍）；幾何平均 $\sqrt{10\times0.1}=1$。
    - **(b) 以 B 為準**：A 的時間比是 $\frac{1}{10}=0.1$、$\frac{1000}{100}=10$。算術平均也是 $5.05$（換成 A 好像慢 5 倍）；幾何平均也是 1。
    - **結論**：算術平均的結論會跟著參考機器改變，兩邊都說對方慢 5 倍，自相矛盾；幾何平均兩次都說一樣快，不受參考機器影響。所以 SPEC 對 SPECratio 取**幾何平均**。

    我用程式重算過每一步，答案一樣。


### 單元 1 小考 {#u1-quiz}

**1-1.** 40% ALU（CPI 1）、30% load（CPI 4）、20% store（CPI 3）、10% branch（CPI 2），1 GHz，$10^9$ 條指令，CPU time？

??? quiz "看答案"
    **平均 CPI**：$0.4\times1+0.3\times4+0.2\times3+0.1\times2=0.4+1.2+0.6+0.2=2.4$。

    **週期**：1 GHz → $T=\frac{1}{10^9}$ 秒 $=1$ ns。

    **CPU time** $=10^9\times2.4\times1\text{ ns}=2.4\times10^9\text{ ns}=$ **2.4 秒**。

**1-2.** 佔 80% 時間的部分要加速幾倍，整體才會快 2 倍？

??? quiz "看答案"
    要整體快 2 倍 → 新時間是原本的 $\frac12$：

    $$\begin{aligned}&(1-0.8)+\frac{0.8}{s}=0.5\\&\Rightarrow\ \frac{0.8}{s}=0.3\\&\Rightarrow\ s=\frac{0.8}{0.3}=\frac83\approx2.67\end{aligned}$$

    那 80% 要加速約 **2.67 倍**。（檢查上限：$\frac1{0.2}=5\ge2$，做得到。）

**1-3.** 90% 可平行，10 個核心的 speedup？

??? quiz "看答案"
    $f=0.9$、$s=10$：新時間 $=0.1+\frac{0.9}{10}=0.1+0.09=0.19$。

    speedup $=\frac{1}{0.19}\approx$ **5.26**（10 個核心只快 5 倍多，上限是 $\frac1{0.1}=10$）。

## 單元 2：Cache {#u2}

!!! key "一句話重點"
    位址切成 **tag | index | offset** 三段。offset 由 block 大小決定，index 由「有幾個 set」決定，剩下的都是 tag。會切位址，cache 題就會一半。

### 2.0 觀念課：cache 到底在做什麼 {#u2-0}

#### 一個比喻

主記憶體像**圖書館**：很大，但每次去都要走很久（約 100 個 cycle）。cache 像你的**書桌**：很小，但伸手就拿得到（約 1 個 cycle）。

CPU 要一筆資料時，先看書桌：

- 書桌上有 → **hit**，馬上拿到。
- 書桌上沒有 → **miss**，跑一趟圖書館拿回來，順便放在書桌上，下次就有了。

#### 為什麼一次搬一整塊（block）

你去圖書館拿一本書時，很可能等一下也會用到**旁邊那幾本**（程式讀陣列時，讀完 `a[0]` 接著就讀 `a[1]`）。所以乾脆一次把一整排搬回來，這一整排就叫 **block**。這叫利用**空間區域性**。

剛用過的書很可能等一下又要用（迴圈一直用同一個變數），所以放在書桌上不急著收，這叫**時間區域性**。cache 就是靠這兩種區域性才有用。

#### 第一步：書桌有幾個抽屜，每本書放哪個抽屜

把書桌想成有 **4 個抽屜**，編號 0–3，這個編號叫 **index**。圖書館的書照順序編號：block 0、1、2、3、…。最簡單的規定是：

> **第 $n$ 號 block 只能放進第 $n \bmod 4$ 號抽屜。**

| 抽屜（index） | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 可能放進來的 block | 0、4、8、12… | 1、5、9、13… | 2、6、10、14… | 3、7、11、15… |
| 這些 block 的 tag | 0、1、2、3… | 0、1、2、3… | 0、1、2、3… | 0、1、2、3… |

問題來了：0、4、8、12 號都要擠 0 號抽屜，**光看抽屜號碼不知道裡面放的是哪一本**。所以每個抽屜外面貼一張標籤，寫「現在裡面是第幾輪的那本」，也就是 $n\div4$ 的商。這張標籤就是 **tag**。例如 0 號抽屜貼著 tag 2，裡面就是 block $2\times4+0=8$。

這種「每個 block 只有一個抽屜可以放」的 cache 叫 **direct-mapped**。

#### 第二步：用十進位算出 offset、index、tag

位址是「第幾個 byte」。假設 **block 4 bytes、cache 有 4 個抽屜**，CPU 要讀位址 45：

1. **在第幾個 block、block 裡的第幾個 byte**：$45\div4=11$ 餘 $1$ → 在 **block 11**，block 裡的第 **1** 個 byte（從 0 數），這個「第幾個 byte」叫 **offset**。
2. **放哪個抽屜**：$11\bmod4=3$ → **index 3**。
3. **標籤寫什麼**：$11\div4=2$（取商）→ **tag 2**。

寫成公式：

$$\begin{aligned}\text{block 號碼}&=\left\lfloor\frac{\text{位址}}{\text{block 大小}}\right\rfloor\\\text{offset}&=\text{位址}\bmod\text{block 大小}\end{aligned}$$

$$\begin{aligned}\text{index}&=\text{block 號碼}\bmod\text{set 數}\\\text{tag}&=\left\lfloor\frac{\text{block 號碼}}{\text{set 數}}\right\rfloor\end{aligned}$$

（抽屜正式的名稱是 **set**；direct-mapped 時一個 set 只有一格。）

#### 第三步：換成二進位，其實是同一件事

block 大小和 set 數都是 2 的次方。**除以 4 就是把二進位往右切掉 2 位，餘數就是被切掉的那 2 位**。所以：

- 最右邊 $\log_2(\text{block 大小})$ 位是 offset，
- 再往左 $\log_2(\text{set 數})$ 位是 index，
- 剩下的全部是 tag。

位址 45 ＝ `0010 1101`（8 位元位址）：

| tag | index | offset |
|---|---|---|
| `0010` ＝ 2 | `11` ＝ 3 | `01` ＝ 1 |

跟十進位算的一模一樣。**考試時：幾個位元用 $\log_2$ 算；某個位址的 tag、index 用十進位除法算，比較不會切錯。**

!!! key "為什麼 offset 在最右邊、index 在中間"
    相鄰的 byte（例如 44、45、46、47）只差最右邊兩位，所以在**同一個 block**。相鄰的 block（例如 44 和 48）只差 index，所以會放到**不同格**，不會互相搶位置。這樣排，連續讀一整個陣列時，資料會平均分到每一格。

#### 第四步：cache 裡面實際存了什麼

每一格（每個抽屜）存三樣東西（write-back 的 cache 還多一個 dirty，見 [2.2](#u2-2)）。讀完位址 45 之後，cache 長這樣：

| index | valid | tag | data（整個 block，4 bytes） |
|---|---|---|---|
| 0 | 0 | – | – |
| 1 | 0 | – | – |
| 2 | 0 | – | – |
| 3 | 1 | 2 | 位址 44、45、46、47 的內容 |

- **valid**：這格有沒有放東西。開機時全部是 0，所以每一格第一次用一定 miss。
- **tag**：放的是哪一個 block。tag 和 index 合起來就是 block 號碼：$2\times4+3=11$。
- **data**：整個 block 的資料。位址 45 只要 1 個 byte，但搬進來的是 44–47 一整塊。

#### 第五步：查一次 cache 的四個動作

1. 用 **index** 找到那一格。
2. 看 **valid** 是不是 1。
3. 比對格子裡存的 **tag** 跟位址算出來的 tag 一不一樣。
4. valid 是 1 **而且** tag 一樣 → **hit**，用 **offset** 從 data 裡取出那個 byte。否則 → **miss**：去記憶體把整個 block 搬進來，寫入新的 tag、把 valid 設成 1。

所以讀完 45 之後，再讀 44、46、47 都是 hit（同一個 block，只差 offset）；讀 48 就是 miss（block 12，放 0 號抽屜）。

#### 搶抽屜：conflict miss

再看位址 109：$109\div4=27$ 餘 1 → block 27 → index $27\bmod4=3$、tag $27\div4=6$ 餘 3（取商）。它也要用 **3 號抽屜**，只是 tag 不同（二進位 `0110 1101`，index 一樣是 `11`）。

依序讀 45、109、45：

1. 45：3 號格是空的（valid 0）→ miss，放入 tag 2
2. 109：3 號格的 tag 是 2，不是 6 → miss，把 45 的 block 踢掉，換成 tag 6
3. 45：3 號格的 tag 是 6，不是 2 → 又 miss

其他三格明明都空著，卻一直 miss，這叫 **conflict miss**。解決方法是讓一個 set 可以放不只一個 block：direct-mapped 是**對號入座**，$n$-way set-associative 是**分區自由座**（只能坐某一區，區裡哪格都可以），fully associative 是**全部自由座**（[2.1](#u2-1) 有完整比較）。

容量一樣是 4 格時，改成 **2-way**：只剩 2 個 set，每個 set 有 2 格。index ＝ block 號碼 mod **2**：45（block 11）和 109（block 27）都在 set 1，但 set 1 有兩格，可以**同時放**，第三次讀 45 就 hit 了。

下面是這個例子的動畫，每一步都會顯示 index、tag 和比對結果。看完以後把「set 數」改成 2、「每個 set 幾格」改成 2（容量一樣是 4 個 block），再按重播，第三次就變成 hit。位址序列也可以換成任何考題的數字：

<div class="viz" data-viz="cache" data-addrs="45,109,45" data-unit="byte" data-block="4" data-sets="4" data-ways="1"></div>

#### 三種 miss（3C）

| 種類 | 原因 | 怎麼減少 |
|---|---|---|
| compulsory | 第一次用到，cache 裡本來就沒有 | 加大 block（一次多搬一點） |
| capacity | cache 整個太小，裝不下正在用的資料 | 加大 cache |
| conflict | cache 還有空位，卻因為搶同一個 set 被踢掉 | 提高 associativity |

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[容量大且速度快的記憶體](https://saberliou.github.io/PrepareCSEMaster/ComputerOrganization/Chapter06.html)：區域性、direct-mapped、**快取位元計算**（valid ＋ tag ＋ data，跟 2.2 一樣）、寫入策略、快取效能。
    - **影片**：[清大黃婷婷・計算機結構](https://ocw.nthu.edu.tw/courses/13) 第 7 週 Large and fast: exploiting memory hierarchy。

#### 換你試試

<div data-qid="u2-0-t0" markdown="1">

**T-0.** block 8 bytes、4 個 set、direct-mapped（byte address）。位址 100 在第幾個 block？offset、index、tag 是多少？先用十進位算，再用二進位對答案。

??? quiz "看答案"
    **十進位**：$100\div8=12$ 餘 $4$ → block 12、**offset 4**；index $=12\bmod4=$ **0**；tag $=12\div4=$ **3**。

    **二進位對答案**：100 ＝ `0110 0100`。offset 是最右 $\log_2 8=3$ 位 `100` ＝ 4；index 是接著 $\log_2 4=2$ 位 `00` ＝ 0；tag 是剩下的 `011` ＝ 3。兩種算法一樣。

    **意思是**：位址 100 在 block 12 的第 4 個 byte；block 12 放在 0 號格，格子的標籤寫 3（$3\times4+0=12$）。

</div>

**T-1.** 8 位元位址、block 2 bytes、8 個 set、direct-mapped。offset、index、tag 各幾位元？位址 90 的 tag、index、offset 是多少？

??? quiz "看答案"
    - offset：block 2 bytes → $\log_2 2=$ **1** 位元
    - index：8 個 set → $\log_2 8=$ **3** 位元
    - tag：$8-3-1=$ **4** 位元

    90 ＝ 64＋16＋8＋2 ＝ `0101 1010`，從右邊切：offset 是最右 1 位 `0`、index 是接著 3 位 `101`（5 號格）、tag 是剩下的 `0101`。

**T-2.** 同一個 cache，依序讀 90、91、26。哪幾次 hit？

??? quiz "看答案"
    91 ＝ `0101 1011`，和 90 同 tag、同 index，只差 offset → 同一個 block，**hit**。26 ＝ `0001 1010` → index `101` 一樣、tag `0001` 不同 → miss，把 90 那塊踢掉。結果 M、H、M。

**T-3.** 為什麼 fully associative 沒有 index？

??? quiz "看答案"
    整個 cache 只有 1 個 set，不用選「放哪一區」，所以 index 是 0 位元，除了 offset 以外全部都是 tag。代價是查詢時要跟每一格的 tag 比較。


### 2.1 公式整理：位址切割三步驟 {#u2-1}

1. **offset 位元** $=\log_2(\text{block 大小，byte})$
2. **set 數** $=\dfrac{\text{cache 容量}}{\text{block 大小}\times\text{associativity}}$，**index 位元** $=\log_2(\text{set 數})$（用 **set 數**，不是 block 數）
3. **tag 位元** $=\text{位址位元}-\text{index}-\text{offset}$

**為什麼是這樣**：$k$ 個位元能分出 $2^k$ 種，所以要分出 $B$ 個 byte 需要 $\log_2B$ 位、選 $S$ 個 set 需要 $\log_2S$ 位。容量 ÷ block 大小 ＝ 總格數，再 ÷ 每個 set 幾格 ＝ set 數。

**注意單位**：題目給 word address 時，offset 是「block 裡第幾個 word」，用 word 數算；給 byte address 時用 byte 數算。一個 word 通常是 4 bytes。

#### 三種映射方式一次比較

| | direct-mapped（直接映射，1-way） | $n$-way set-associative（$n$ 路集合關聯） | fully associative（全關聯） |
|---|---|---|---|
| 一個 block 可以放哪裡 | **唯一固定的一格**：block 號碼 mod 格數 | **固定的一個 set**（block 號碼 mod set 數），set 裡哪一格都可以 | **任何一格** |
| index | **最長**：$\log_2(\text{格數})$ | $\log_2(\text{set 數})$ | **沒有**（0 位元，只有 1 個 set） |
| tag | **最短** | 中間 | **最長**：整個 block 號碼都是 tag |
| 查詢時比對幾個 tag | 1 個 | $n$ 個（同時比） | 全部的格（同時比） |
| 要不要替換策略（LRU 等） | 不用，位置被佔就直接換掉 | set 滿了才要 | 全滿才要 |
| 硬體成本、hit time | 最低、最快 | 中間 | 最高、最慢 |

**規律**：容量和 block 大小不變時，associativity 每加倍，set 數就減半 → **index 少 1 位、tag 多 1 位**（offset 不變）。

### 2.2 Cache 總位元數 {#u2-2}

題目說「16 KB 的 cache」，通常只算 **data**。但硬體裡每一格還要存幾個「管理用」的欄位，題目問**總位元數**時要全部加起來。

#### 每一格存了哪些東西

| 欄位 | 幾個位元 | 做什麼用 |
|---|---|---|
| **valid** | 1 | 這格有沒有放有效的資料 |
| **dirty** | 1（只有 write-back 才有） | 這個 block 搬進 cache 之後有沒有被**改過**。被踢出去時，dirty＝1 才要寫回主記憶體（[2.5](#u2-write)） |
| **tag** | 位址位元 − index − offset | 這格現在放的是**哪一個 block** |
| **data** | block 大小 × 8 | block 本身的內容 |

#### 為什麼不用存 index 和 offset

!!! key "位置本身就是答案"
    - **index 不用存**：第幾列本身就是 index。就像抽屜的號碼刻在書桌上，不用另外寫在標籤上。查詢時，硬體把位址的 index 接到**解碼器**，直接打開那一列。
    - **offset 不用存**：block 裡的 byte 本來就照順序排好，offset 只是用來從整個 block 裡**挑出第幾個 byte**（接到多工器 MUX），不用存下來。
    - **只有 tag 一定要存**：同一列可能放過很多不同的 block（0、4、8、12 都擠 0 號抽屜），只能靠存下來的 tag 比對「現在是不是我要的那一塊」。

所以總位元數是「每一格都要存的」加上「每個 set 共用的」：

$$\begin{aligned}&\text{總位元數}=\text{block 數}\\&\quad\times(\text{data}+\text{tag}+\text{valid}+\text{dirty})\\&\quad+\text{set 數}\times\text{每個 set 的 LRU 位元}\end{aligned}$$

**LRU 位元**（[2.6](#u2-repl)）記錄同一個 set 裡「誰最久沒用」，所以跟著 **set** 走，不是跟著 block 走。2-way 的 set 只有兩格，**1 個位元**就夠（0 表示下次踢第 0 格、1 表示踢第 1 格）；direct-mapped 每個 set 只有一格、沒得選，**不需要 LRU**；4-way 以上要記完整的先後順序，位元數依做法不同，考試會給條件。

!!! example "111 P3（25%）：32-bit 位址、16 KB data、write-back、LRU"
    **題目條件與前提**

    - 位址 32 位元（虛擬位址、實體位址都是 32 位元）。
    - data 容量 16 KB ＝ $16\times1024=16384$ bytes。32 位元的系統 1 word ＝ 4 bytes，所以是 **4096 words**（4K words）。
    - write-back：每個 block 除了 tag，還要 **valid 1 位元＋dirty 1 位元**，共 2 位元。

    **(1) direct-mapped、1-word block**

    - **block 數（4096）**：4096 words ÷ 每塊 1 word。
    - **offset（2）**：一塊 4 bytes ＝ $2^2$。
    - **index（12）**：4096 格 ＝ $2^{12}$。
    - **tag（18）**：$32-12-2$。
    - **每塊位元（52）**：data 32 ＋ tag 18 ＋ valid／dirty 2。
    - **總位元數**：$4096\times52=212992$。

    **(2) direct-mapped、4-word block**

    - **block 數（1024）**：$4096\div4$。
    - **offset（4）**：一塊 16 bytes ＝ $2^4$（2 位選第幾個 word ＋ 2 位選 word 裡的第幾個 byte）。
    - **index（10）**：1024 ＝ $2^{10}$。
    - **tag（18）**：$32-10-4$。
    - **每塊位元（148）**：data $4\times32=128$ ＋ 18 ＋ 2。
    - **總位元數**：$1024\times148=151552$。

    **(3) 2-way set-associative、4-word block**

    - **block 數 1024、set 數（512）**：每 2 塊一組，$1024\div2=512=2^9$。
    - **offset（4）**：跟 (2) 一樣。
    - **index（9）**：用 **set 數**算，$\log_2512=9$。（常見錯誤：用 block 數算成 10）
    - **tag（19）**：$32-9-4$。index 少 1 位，tag 就多 1 位。
    - **每塊位元（149）**：128 ＋ 19 ＋ 2。
    - **LRU（512）**：2-way 每個 set 用 1 位元記誰比較久沒用，512 個 set 共 512 位元。
    - **總位元數**：$1024\times149+512=153088$。

    **(4) TLB：10 個 entry、4 KB page、fully associative**

    - **page offset（12）**：4 KB ＝ $2^{12}$。
    - **VPN、PPN（各 20）**：$32-12$。
    - **每個 entry（43）**：fully associative 沒有 index，整個 VPN 當 tag 存 20 ＋ PPN 20 ＋ valid、dirty、ref 共 3。
    - **TLB 總共**：$10\times43=430$ 位元。

    **(5) page table**

    - **entry 數（$2^{20}$）**：VPN 有 20 位元，每個虛擬 page 一個 entry，約一百萬個。
    - **大小（4 MB）**：每個 PTE 取 4 bytes（PPN 20 位元＋狀態位元，湊成 32 位元），$2^{20}\times4\text{ B}=2^{22}\text{ B}=4\text{ MB}$。

!!! example "113 Q5.2（6%）：32 KiB data、8-word block、32-bit 位址的 direct-mapped cache 總位元數"
    block 32 B → offset 5；block 數 $2^{15}/2^5=1024$ → index 10；tag $=32-10-5=17$。

    $1024\times(256+17+1)=1024\times274=280576$ 位元（write-through，沒有 dirty）。

### 2.3 Hit／miss 追蹤 {#u2-3}

!!! example "113 Q5.1（9%）：word address 序列、direct-mapped、2-word block、8 個 block"
    **block 位址** $=\lfloor\text{word address}/2\rfloor$，**index** $=\text{block 位址}\bmod8$，**tag** $=\lfloor\text{block 位址}/8\rfloor$。

    **用十進位算比切二進位快**：例如 180 → block 位址 $\lfloor180/2\rfloor=90$ → index $90\bmod8=2$、tag $\lfloor90/8\rfloor=11$。這跟把 `1011 0100` 切成 tag `1011`、index `010`、offset `0` 是同一件事。

    | word address | block | tag | index | H/M | 說明 |
    |---|---|---|---|---|---|
    | 3 | 1 | 0 | 1 | M | 搬進 block 1（word 2、3） |
    | 180 | 90 | 11 | 2 | M | 搬進 block 90（word 180、181） |
    | 43 | 21 | 2 | 5 | M | 搬進 block 21（word 42、43） |
    | 2 | 1 | 0 | 1 | **H** | 和 3 同一塊 |
    | 191 | 95 | 11 | 7 | M | 搬進 block 95（word 190、191） |
    | 88 | 44 | 5 | 4 | M | 搬進 block 44（word 88、89） |
    | 190 | 95 | 11 | 7 | **H** | 和 191 同一塊 |
    | 14 | 7 | 0 | 7 | M | index 7 被佔：踢掉 block 95，換成 block 7 |
    | 181 | 90 | 11 | 2 | **H** | 和 180 同一塊 |
    | 44 | 22 | 2 | 6 | M | 搬進 block 22（word 44、45） |
    | 186 | 93 | 11 | 5 | M | index 5 被佔：踢掉 block 21（43 那塊） |
    | 253 | 126 | 15 | 6 | M | index 6 被佔：踢掉 block 22（44 那塊） |

    **結果**：hit 3 次（2、190、181），**hit rate ＝ 3/12 ＝ 25%**。

    **9 次 miss 都是 compulsory**：每一次 miss 都是第一次用到那個 block。14、186、253 雖然把別的 block 踢掉了，但它們自己也是第一次出現；被踢掉的 block 95、21、22 之後沒再用到，所以這串存取沒有 conflict miss。

    **注意**：題目表格的示範列寫「3 → tag 0, index 3」，那是 1-word block 的切法（COD 原題的上一小題）。2-word block 時最低位元是 offset，index 是位元 [3:1]，所以 3 的 index 是 1。考試遇到這種情況，**寫出你的切法並說明**。

<div class="viz" data-viz="cache" data-addrs="3,180,43,2,191,88,190,14,181,44,186,253" data-unit="word" data-block="2" data-sets="8" data-ways="1" data-title="113 Q5.1：一個一個位址看 hit／miss"></div>

### 2.4 AMAT 與含記憶體停頓的 CPU time {#u2-4}

**平均拿一筆資料要等多久**：每次都一定要先查 cache（hit time）；沒找到的機率是 miss rate，沒找到時還要再等 miss penalty：

$$\begin{aligned}&\text{AMAT}=\text{hit time}\\&\quad+\text{miss rate}\times\text{miss penalty}\end{aligned}$$

hit time 1、miss rate 5%、miss penalty 100：$1+0.05\times100=6$ cycles。miss rate 只有 5%，平均時間卻是 hit 的 6 倍，所以降低 miss rate 這麼重要。

多層：$\text{AMAT}=t_{L1}+m_{L1}\times(t_{L2}+m_{L2}\times t_{mem})$，$m_{L2}$ 是 L2 的 local miss rate。

**多層公式怎麼讀**：每次都先查 L1（$t_{L1}$）。L1 miss 的那 $m_{L1}$ 比例，要再查 L2（$t_{L2}$）；L2 也 miss 的，再去記憶體（$t_{mem}$）。括號裡就是「L1 miss 之後平均還要多久」，也就是 L1 的 miss penalty。

- **local miss rate** $m_{L2}=\dfrac{\text{L2 miss 次數}}{\text{L2 被存取的次數}}$：分母只算「L1 miss、才來問 L2」的那些存取。
- **global miss rate** $=\dfrac{\text{L2 miss 次數}}{\text{CPU 全部的記憶體存取次數}}=m_{L1}\times m_{L2}$：全部存取裡，一路 miss 到主記憶體的比例。

**例子**：CPU 存取 1000 次，L1 miss 40 次（這 40 次去問 L2），L2 又 miss 10 次。L2 的 local miss rate $=10/40=25\%$；global miss rate $=10/1000=1\%$，剛好等於 $4\%\times25\%$。題目沒說清楚時，要寫出你用的是哪一種。

**把 cache miss 算進 CPI**：每條指令平均要等記憶體的 cycle 數 ＝ 每條指令存取幾次 × miss rate × miss penalty，加到原本的 CPI 上：

$$\begin{aligned}&\text{CPI}_{\text{實際}}=\text{CPI}_{\text{base}}\\&\quad+\frac{\text{記憶體存取次數}}{\text{指令}}\times\text{miss rate}\\&\quad\times\text{miss penalty（cycle）}\end{aligned}$$

每條指令都要抓指令（I-cache 1 次），load／store 再多 1 次 D-cache。綜合小考 M-1 就是這個公式。

!!! example "112 Q1.1–1.2（10%）：miss latency 10；direct-mapped hit 2 cycle、miss rate 15%；set-associative hit 3 cycle"
    DM：$2+0.15\times10=3.5$。

    SA 要更快：$3+m\times10<3.5$ → $m<5\%$。

!!! example "113 Q6（16%）：CPI 2.0、1 ns、每指令 1.5 次記憶體存取、miss penalty 80 ns；DM miss rate 1.5%、2-way miss rate 1.1% 但時脈要拉長 1.3 倍"
    **AMAT**（hit time 1 個週期）：

    - DM：$1.0+0.015\times80=2.2$ ns
    - 2-way：$1.3+0.011\times80=2.18$ ns

    **CPU time / IC**（penalty 是固定的 80 ns，不隨時脈變）：

    - DM：$2.0\times1.0+1.5\times0.015\times80=2.0+1.8=3.8$ ns
    - 2-way：$2.0\times1.3+1.5\times0.011\times80=2.6+1.32=3.92$ ns

    **結論**：2-way 的 AMAT 略好，但每條指令都被拉長的時脈拖累，整體 CPU time 反而 DM 較快。這正是 115 Q6.2 要你講的道理。

!!! example "115 Q6（15 分）：(1) hit 1 cycle、miss rate 2%、penalty 100 cycle 的 AMAT (2) 為什麼 associativity 太高反而變慢"
    (1) $1+0.02\times100=3$ cycles。

    (2) associativity 增加只減少 **conflict miss**，但：比較器變多、要多一層 mux 選出命中的 way → **hit time 變長**（甚至拖慢整顆 CPU 的時脈）；面積和功耗增加；而且 8-way 以上 miss rate 幾乎不再下降（剩下的是 compulsory、capacity miss）。hit time 的成本最後超過 miss rate 的收益。

### 2.5 寫入策略：write-through 與 write-back {#u2-write}

讀資料只要找得到就好；**寫資料**比較麻煩：cache 和主記憶體各有一份，改了 cache 那份，主記憶體那份怎麼辦？分成兩個情況：要寫的 block 在 cache 裡（**write hit**）、不在 cache 裡（**write miss**）。

#### write hit：什麼時候把新的值寫回主記憶體

| | write-through（寫穿） | write-back（寫回） |
|---|---|---|
| 做法 | 改 cache 的**同時**也寫主記憶體 | 只改 cache；等這個 block **被踢出去時**才寫回主記憶體 |
| 需要 dirty 位元？ | 不需要：主記憶體永遠是最新的 | **需要**：記這塊有沒有被改過，沒改過的被踢掉時不用寫回 |
| 優點 | 簡單；主記憶體隨時是最新的 | 同一塊改很多次，最後只寫回一次，省頻寬 |
| 缺點 | 每次寫都要等慢的主記憶體 | 比較複雜；被踢的 block 要先寫回，才能放新的 |

**write buffer**：CPU 把要寫的資料丟進一個小緩衝區就繼續做事，由緩衝區慢慢寫進主記憶體。這樣 write-through 就不用每次停下來等主記憶體（約 100 個 cycle）。

**一個例子**：迴圈把 `a[0]`～`a[3]`（同一個 16-byte block）各加 1，之後這個 block 被踢掉。

- write-through：寫 4 次，**主記憶體也被寫 4 次**（每次 4 bytes）。
- write-back：4 次都只改 cache，dirty 變成 1；被踢掉時**整個 block 寫回 1 次**（16 bytes）。

同一塊改越多次，write-back 省越多。

#### write miss：要不要先把 block 搬進 cache

- **write-allocate**：先把整個 block 從主記憶體搬進 cache，再在 cache 裡寫，之後再讀寫這塊就會 hit。通常搭配 **write-back**。
- **no-write-allocate**：不搬進 cache，直接寫主記憶體。通常搭配 **write-through**：反正每次都要寫主記憶體，搬進來也省不了寫入。

多層 cache 時，L1 和 L2／L3 常用不同的策略，理由見 [2.7 的 111 P1](#u2-5)。

### 2.6 替換策略：LRU 與 FIFO {#u2-repl}

direct-mapped 每個 block 只有一個位置，被佔用就直接換掉，沒得選。**set-associative 和 fully associative** 的 set 滿了，就要決定踢掉誰：

| 策略 | 踢掉誰 | hit 時要更新順序嗎 | 想法 |
|---|---|---|---|
| **LRU**（least recently used） | **最久沒被用到**的那一格 | **要**：被用到的變成「最近用過」 | 時間區域性：最近用過的，等一下很可能又用 |
| **FIFO**（first in, first out） | **最早放進來**的那一格 | **不用**：只看放進來的先後 | 簡單，硬體只要記放進來的順序 |
| **Random** | 隨便挑一格 | 不用 | 最簡單；cache 大的時候表現跟 LRU 差不多 |

#### 同一串存取，LRU 和 FIFO 結果不同

只有 1 個 set、2 格（2-way），依序存取 block A、B、A、C、A。中括號裡寫在前面的是「下一個要被踢的」：

| 存取 | A | B | A | C | A |
|---|---|---|---|---|---|
| **LRU** 的 set | [A] | [A, B] | [B, A]（A 變成最近用過） | [A, C]（踢最久沒用的 B） | [C, A] |
| LRU 結果 | M | M | **H** | M | **H** |
| **FIFO** 的 set | [A] | [A, B] | [A, B]（順序不變） | [B, C]（踢最早放進來的 A） | [C, A]（踢 B） |
| FIFO 結果 | M | M | **H** | M | M |

LRU 2 次 hit、FIFO 1 次。差別在第三步：A 被用到了，**LRU 會記得**「A 剛用過」，所以第四步踢 B；**FIFO 不管**，只看 A 最早進來，就把 A 踢掉，第五步又要 miss。LRU 也不是永遠比較好，[2.8 的 C-4](#u2-concept) 有一個 FIFO 反而贏的例子。

下面的動畫是同一串存取（A＝位址 0、B＝4、C＝8，block 4 bytes、1 個 set、2 格）。先用 LRU 看一次，再把「set 滿了踢誰」改成 FIFO 重播：

<div class="viz" data-viz="cache" data-addrs="0,4,0,8,0" data-unit="byte" data-block="4" data-sets="1" data-ways="2" data-policy="lru" data-title="LRU 和 FIFO：同一串存取，結果不同"></div>

### 2.7 考古題的觀念題 {#u2-5}

!!! example "111 P1（10%）：五個觀念題"
    - **多層 cache 寫入策略**：L1 常用 write-through（簡單、L2 隨時有最新資料，方便維持一致性），L2／L3 用 write-back（減少寫入主記憶體的流量）。寫入時用 write buffer 避免停頓。
    - **multi-word block 與 set-associative 的差別**：multi-word block 利用**空間區域性**（一次搬進相鄰資料），代價是 block 變大時 miss penalty 變大、block 數變少；set-associative 減少**衝突 miss**，代價是 hit time 和硬體成本。
    - **nonblocking cache**：miss 處理期間仍可服務其他存取（hit under miss、miss under miss），所以 cache 在 miss 時不會整個停住，**同時有多個請求在處理**，有效頻寬變高。
    - **TLB 放大後還用 fully associative 嗎**：不一定。entry 多時，全部平行比較的硬體太大、太慢、太耗電，所以大 TLB 通常改用 set-associative（或兩層 TLB：小的 fully associative L1 TLB＋大的 set-associative L2 TLB）。

!!! example "112 Q6（20%）：只知道三組位址序列的 hit rate，反推 cache 參數"
    **題目條件**

    | 序列 | 存取的位址（byte，由舊到新） | hit rate |
    |---|---|---|
    | 1 | 0、4、8、16、64、128 | 1/2 |
    | 2 | 31、8192、63、16384、4096、8192、64、16384 | 5/8 |
    | 3 | 32768、0、129、1024、3072、8192 | 1/3 |

    cache 一開始是空的；三組序列**接著做、中間不清空**。要判斷：block 大小（8／16／32／64／128 B）、associativity（1／2／4／8-way）、容量（4 或 8 KB）、替換策略（LRU 或 FIFO）。

    **解題策略**：一次鎖定一個參數。每一步都用「如果是別的選項，hit rate 會變成多少，跟題目矛盾」來排除。（題目寫 Explain to get points，排除的理由一定要寫。）

    **6.1 block 大小 ＝ 64 B**

    - 序列 1 共 6 次，要 3 次 hit。0 一定 miss；要湊到 3 次，4、8、16 都得跟 0 在**同一個 block** → block 至少 32 B。
    - 64、128 要 miss，否則 hit 超過 3 次 → 64 不能跟 0 同一塊 → block 小於 128 B。只剩 32 或 64 B。
    - 用序列 2 的 63 分辨：64 B 時 0–63 都在 block 0，63 會 hit；32 B 時 63 在另一塊，會 miss。照 64 B 算序列 2：

    | 位址 | 31 | 8192 | 63 | 16384 | 4096 | 8192 | 64 | 16384 |
    |---|---|---|---|---|---|---|---|---|
    | block 號碼 | 0 | 128 | 0 | 256 | 64 | 128 | 1 | 256 |
    | 結果 | H | M | **H** | M | M | H | H | H |

    31 和 63 都在序列 1 搬進來的 block 0；64 在序列 1 搬進來的 block 1。共 5 次 hit ＝ **5/8** ✓。換成 32 B，63 會 miss，只剩 4/8，不合。

    **6.2 associativity ＝ 4-way（上下界夾擊）**

    - **先看誰搶同一個 set**：block 0、64、128、256 除以 set 數都餘 0（set 數最多 64；只有 1-way 8 KB 有 128 個 set，那時 block 64 會去 set 64，但 0、128、256 還是在 set 0）。
    - **下界：1-way、2-way 都不行**。序列 2 第 6 步的 8192 要 hit，block 128 就得撐過第 4、5 步放進來的 256 和 64。只有 1 格時，第 4 步的 256 一來就把 128 踢掉；只有 2 格時，LRU 在第 4 步放 256 時就踢掉 128（剛用過的是 0），FIFO 在第 5 步放 64 時踢掉 128。第 6 步都會 miss，hit rate 湊不到 5/8。
    - **上界：不是 8-way**。8-way 時 set 數只有 16（8 KB）或 8（4 KB），到序列 3 結束，擠進 set 0 的 block 有 0、64、128、256、512，再加上 16、48，最多 7 個，8 格都放得下，永遠不用踢。這樣序列 3 的 0、129、8192 都會 hit ＝ 3/6 ＝ 1/2，不是 1/3。

    所以是 **4-way**。

    **6.3 容量 ＝ 8 KB**

    - **4 KB**：$4096\div64\div4=16$ 個 set。序列 3 的 1024（block 16）、3072（block 48）除以 16 都餘 0，也擠進 set 0，把之後要用的 block 踢掉，序列 3 只剩 1/6。
    - **8 KB**：$8192\div64\div4=32$ 個 set。block 16、48 都去 set 16，不干擾 set 0 → 符合 1/3。

    **6.4 替換策略 ＝ LRU**

    進入序列 3 時，set 0 裡有 block 0、64、128、256。最後一次用到：block 0 是序列 2 第 3 步（63）、64 是第 5 步（4096）、128 是第 6 步（8192）、256 是第 8 步（16384）。放進來的先後是 0、128、256、64。

    | 位址 | block（set） | LRU | FIFO |
    |---|---|---|---|
    | 32768 | 512（0） | M，踢 0 | M，踢 0 |
    | 0 | 0（0） | M，踢 64 | M，踢 128 |
    | 129 | 2（2） | H | H |
    | 1024 | 16（16） | M | M |
    | 3072 | 48（16） | M | M |
    | 8192 | 128（0） | **H**（128 還在） | M（128 被踢了） |

    LRU 共 2 次 hit ＝ **1/3** ✓；FIFO 只有 1/6，不合。差別在：序列 2 第 6 步剛用過 8192，**LRU 記得它最近用過**，所以留著；FIFO 只看它是第二早放進來的，就踢掉了。

    **答案**：64 B、4-way、8 KB、LRU。我也用程式把 $5\times4\times2\times2=80$ 種組合全部模擬過，只有這一組三個 hit rate 都符合。

### 2.8 觀念小考 {#u2-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。答對、答錯都會記在「本頁小考」。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 哪一種寫入策略，每一格需要 dirty 位元？

1. write-through
2. write-back
3. 兩種都需要
4. 兩種都不需要

??? quiz "看解析"
    **B. write-back**。write-back 只改 cache，主記憶體那份可能是舊的，所以要用 dirty 記「這塊改過沒」，被踢掉時 dirty＝1 才寫回。write-through 每次都同時寫主記憶體，主記憶體永遠是最新的，不需要 dirty。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** direct-mapped cache 為什麼不需要 LRU 位元？

1. direct-mapped 不會發生 miss
2. LRU 的資訊已經存在 tag 裡
3. 每個 block 只有一個位置可以放，被佔用就直接換掉，沒得選
4. direct-mapped 一定搭配 write-through

??? quiz "看解析"
    **C**。LRU 是用來在「同一個 set 的好幾格」裡挑一格踢掉。direct-mapped 每個 set 只有一格，新的 block 來了只能放那一格，不用挑，所以不需要 LRU。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 計算 cache 總位元數時，為什麼不用加 index 的位元？

1. index 只有幾個位元，可以忽略
2. 格子的位置本身就是 index，硬體用它經過解碼器直接選到那一列
3. index 已經算在 data 裡
4. 只有 fully associative 才不用加

??? quiz "看解析"
    **B**。第幾列本身就代表 index，不用另外存；offset 也一樣，只是用來從 block 裡挑 byte。只有 tag 要存，因為同一列可能放過很多不同的 block。（D 錯在：不只 fully associative，所有 cache 都不用存 index；fully associative 是根本沒有 index。）

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 1 個 set、2 格，依序存取 A、B、A、C、B。LRU 和 FIFO 各有幾次 hit？

1. LRU 2 次、FIFO 1 次
2. 都是 1 次
3. 都是 2 次
4. LRU 1 次、FIFO 2 次

??? quiz "看解析"
    **D**。前三步都一樣：A miss、B miss、A hit。

    - **LRU**：A 剛用過，所以 C 來的時候踢 B → [A, C]；接著 B 來，最久沒用的是 A → 踢 A，**B miss**。共 1 次 hit。
    - **FIFO**：C 來的時候踢最早進來的 A → [B, C]；接著 B 還在，**B hit**。共 2 次 hit。

    LRU 不保證比較好，它賭的是「最近用過的等一下還會用」。這串存取剛好相反，所以 FIFO 贏。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-5.** 一個 block 被寫了 10 次之後才被踢出 cache。write-through（不考慮 write buffer）和 write-back 各要寫主記憶體幾次？

1. write-through 10 次、write-back 1 次
2. write-through 1 次、write-back 10 次
3. 都是 10 次
4. 都是 1 次

??? quiz "看解析"
    **A**。write-through 每寫一次 cache 就同時寫主記憶體，共 10 次。write-back 這 10 次都只改 cache，dirty 變成 1，被踢掉時把整個 block 寫回 1 次。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-6.** 容量和 block 大小都不變，把 direct-mapped 改成 4-way set-associative，主要會減少哪一種 miss？

1. compulsory miss
2. capacity miss
3. conflict miss
4. 三種都不會變

??? quiz "看解析"
    **C**。conflict miss 是「cache 還有空位，卻因為搶同一格被踢掉」。4-way 讓同一個 set 可以同時放 4 個 block，搶位置的情況變少。compulsory miss（第一次用到）和 capacity miss（cache 整個裝不下）跟 associativity 無關。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-7.** write miss 時採用 write-allocate，意思是？

1. 不把 block 搬進 cache，直接寫主記憶體
2. 先把整個 block 搬進 cache，再在 cache 裡寫
3. 把資料丟進 write buffer 後就不管了
4. 把那一格的 dirty 設成 0

??? quiz "看解析"
    **B**。allocate 就是「在 cache 裡配一格給它」。A 是 no-write-allocate。write-allocate 通常搭配 write-back：搬進來之後，接下來對這塊的寫入都只改 cache。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-8.** 下面哪一種情況，某一格的 valid 位元是 0？

1. 那一格的資料被修改過
2. 位址的 tag 跟那一格存的 tag 不一樣
3. 剛剛發生 hit
4. 開機之後，這一格還沒有放過任何 block

??? quiz "看解析"
    **D**。valid 只表示「這格有沒有放有效的資料」。A 是 dirty 的意思；B 是 miss 的原因之一，但那一格的 valid 可能是 1（只是放的是別的 block）；C 發生 hit 時 valid 一定是 1。

</div>

**W-1.** 用自己的話說明：為什麼 cache 每一格要存 tag，卻不用存 index 和 offset？

??? quiz "看參考答案"
    - **index**：每一格在第幾列，本身就是 index，硬體用位址的 index 直接選到那一列，不用另外存。
    - **offset**：只是用來從 block 裡挑出第幾個 byte，block 的資料本來就照順序排好，不用存。
    - **tag**：同一列會輪流放很多不同的 block（index 相同、tag 不同），只有把 tag 存下來，才能比對「現在放的是不是我要的那一塊」。

    **自我檢查**：你的答案有沒有提到「同一格會放很多不同的 block」？這是一定要存 tag 的原因。

**W-2.** write-back 的 block 被踢出 cache 時，一定要寫回主記憶體嗎？什麼情況可以不用？

??? quiz "看參考答案"
    **不一定**。看 dirty 位元：dirty＝1 表示搬進 cache 之後被改過，主記憶體那份是舊的，要先寫回；dirty＝0 表示沒被改過，主記憶體那份跟 cache 一樣，直接丟掉就好。這就是 write-back 需要 dirty 位元的原因。

**W-3.** 1 個 set、2 格，依序存取 A、B、C、A、B，用 LRU。每一次是 hit 還是 miss？為什麼表現這麼差？換成 FIFO 會比較好嗎？

??? quiz "看參考答案"
    LRU：A M、B M、C M（踢 A）、A M（踢 B）、B M（踢 C）→ **5 次全 miss**。FIFO 這串的踢法剛好一樣，也是全 miss。

    原因：三個 block 輪流用，但 set 只有兩格。每次要用的，剛好就是上一步被踢掉的那個，這種情況叫 **thrashing**。換替換策略救不了，要讓 set 裝得下正在輪流用的 block，例如改成 3 格以上（提高 associativity），或調整存取順序。

### 2.9 進階：讓 cache 更快的各種方法 {#u2-adv}

105 年一題 20%（降低 miss rate、hit time、miss penalty 各舉兩種方法，解釋 block size 的曲線），110 年有選擇題（TLB miss、loop interchange、way prediction、pipelined cache）和一題 40% 的記憶體階層設計，106 年有是非題。前面幾節是「會算」，這一節是「知道有哪些招、各自的代價」。

#### AMAT 的三個數字，各有一套方法

$$\begin{aligned}&\text{AMAT}=\text{hit time}\\&\quad+\text{miss rate}\times\text{miss penalty}\end{aligned}$$

（[2.4](#u2-4)）要讓 cache 變快，就是降低其中一個數字，但常常會讓另一個變大：

| 要降低 | 方法 | 怎麼做 | 代價 |
|---|---|---|---|
| miss rate | 加大 block | 一次多搬相鄰的資料（空間區域性），compulsory miss 變少 | 太大時 block 數變少、miss penalty 變大 |
| miss rate | 加大 cache | capacity miss 變少 | hit time 變長、成本和功耗 |
| miss rate | 提高 associativity | conflict miss 變少 | 比較器變多，hit time 變長 |
| miss rate | 編譯器改存取順序（loop interchange、blocking） | 讓資料在被踢掉之前用完（[7.2](#u7-2)） | 要改程式 |
| miss rate | prefetch（預取） | 在用到之前先搬進來 | 猜錯會把有用的資料擠掉、浪費頻寬 |
| miss penalty | 多層 cache（L2、L3） | L1 miss 先去 L2 找，不用每次都到 DRAM | 面積、成本 |
| miss penalty | critical word first、early restart | 先把 CPU 要的那個 word 送過去，CPU 先繼續跑 | 控制電路複雜 |
| miss penalty | 讀 miss 優先（write buffer） | 寫入先放 buffer，讀 miss 不用等前面的寫入寫完 | 要檢查 buffer 裡有沒有要讀的位址 |
| miss penalty | victim cache | 剛被踢掉的 block 先放進一個小的全關聯 cache，馬上又要用時從這裡拿 | 多一塊硬體 |
| miss penalty（有效值） | nonblocking cache | miss 處理時繼續服務其他存取（hit under miss） | 控制電路複雜 |
| hit time | 小而簡單的 L1（例如 direct-mapped） | 路徑短，可以配合高時脈 | miss rate 高一點 |
| hit time | way prediction | 先猜這次會用哪一個 way，只比那一個 | 猜錯要多花一個 cycle |
| hit time | 不等位址轉換（VIPT） | 用虛擬位址的 page offset 當 index，查 cache 和查 TLB 同時做 | cache 大小受 page size 限制 |
| 頻寬（每 cycle 能做幾次存取） | pipelined cache access | 把 cache 存取切成幾級，每個 cycle 可以開始一次新的存取 | 一次存取要幾個 cycle 才完成（延遲變長） |

**背法**：miss rate 的方法都在「讓 cache 裡裝對的東西」；miss penalty 的方法都在「miss 了也少等一點」；hit time 的方法都在「讓命中的路徑短一點」。

#### 為什麼 block 太大，miss rate 反而上升？

105 Q2.4 的圖：橫軸 block size（16 到 256 bytes），每條線是一種 cache 容量（4K 到 256K）。

- **一開始往下**：block 變大，一次多搬相鄰的資料，利用**空間區域性**（spatial locality），第一次用到的 compulsory miss 變少。
- **太大之後往上**：容量固定，block 越大、block 數越少。原本可以放 256 個小 block，現在只能放 16 個大 block，**還要用的資料很快就被擠掉**（conflict、capacity miss 增加），而大 block 裡很多字其實沒用到。容量越小的 cache 越早往上翹（4K 的線在 256 bytes 時明顯上升）。
- **另外**：block 越大，搬一次越久，**miss penalty 也變大**，就算 miss rate 沒變，AMAT 也會變差。

#### TLB miss、page fault、cache miss 不一樣

查 TLB 是在找「虛擬頁 → 實體頁」的對應。三個都查完，有些組合不可能發生：

| TLB | page table | cache | 可能嗎 |
|---|---|---|---|
| hit | （不用查） | hit 或 miss | 可能 |
| miss | hit | hit | 可能：對應從 page table 找到，資料剛好在 cache |
| miss | hit | miss | 可能 |
| miss | miss（page fault） | miss | 可能：要從硬碟載入 |
| hit | miss | 任何 | **不可能**：TLB 裡有的頁一定在記憶體 |
| miss | miss | hit | **不可能**：頁不在記憶體，資料不可能在 cache |

**TLB miss 只代表「對應不在 TLB」**：要去查 page table，頁可能在記憶體裡（只是沒快取到對應），資料也可能在 cache 裡。

!!! example "105 Q2（20%）：(1) 兩種降低 miss rate 的方法 (2) 兩種降低 hit time 的方法 (3) 兩種降低 miss penalty 的方法 (4) block size 的曲線為什麼先降後升 (5) write miss 時 write-allocate 和 no-write-allocate 的差別"
    **(1)** 加大 block、加大 cache、提高 associativity、編譯器的 loop interchange／blocking、prefetch（任選兩個，寫出各自減少哪一種 miss）。

    **(2)** 小而簡單的 L1（direct-mapped）、way prediction、VIPT（查 cache 和查 TLB 同時做）。

    **(3)** 多層 cache、critical word first／early restart、讀 miss 優先於寫入（write buffer）、victim cache。

    **(4)** 見上一小節：先是空間區域性讓 compulsory miss 減少；太大時 block 數太少，conflict／capacity miss 增加，miss penalty 也變大。

    **(5)** write-allocate：write miss 時先把 block 搬進 cache 再寫，之後再寫這塊就會 hit，通常配 write-back。no-write-allocate：直接寫到下一層、不搬進 cache，通常配 write-through。（[2.5](#u2-write)）

!!! example "110 Q1（10%）選擇題（要說明其他選項為什麼錯）"
    **1.1 記憶體 128 MB、每個 word 8 bytes，至少要幾個位元才能定址到每個 word？（c）24 bits**

    word 數 $=\frac{128\text{ MB}}{8\text{ B}}=\frac{2^{27}}{2^3}=2^{24}$，要 24 個位元。8 bits 只能分辨 256 個、16 bits 只有 64K 個，不夠；32 bits 夠但不是「至少」（那是每個 byte 都編號、而且是 4 GB 的量）。

    **1.2 發生 TLB miss 時，哪一句對？（c）CPU 沒有拿到資料的實體位址**

    - (a) 錯：資料可能還在 cache 裡，查完 page table 拿到實體位址後可能 cache hit。
    - (b) 錯：頁可能在記憶體裡，只是對應不在 TLB；不在記憶體叫 page fault。
    - (d) 錯：不一定「立刻」存取主記憶體，page table entry 可能在 cache 裡；有些系統由 OS 的例外處理程式處理。

    **1.3、1.4**（snoopy、coherence miss）在 [8.4](#u8-mp) 的觀念小考。

    **1.5 哪一句對？（d）把 cache 存取 pipeline 化可以提高頻寬**

    - (a) 錯：entry 數一樣時，set-associative 的 set 比較少、index 位元少，**tag 反而比較多**；multi-word block 是 offset 位元多，tag 比較少。
    - (b) 錯：loop interchange 改存取順序，可以**降低** miss rate（[7.2](#u7-2)）。
    - (c) 錯：way prediction 降低的是 **hit time**（和功耗），不是 miss penalty。

!!! example "106 Q1.1–1.3（3%）是非（錯的要說明）"
    - **1.1 加大 block 是為了利用時間區域性**：**錯**，是**空間**區域性（相鄰的資料）。時間區域性（同一筆資料很快再用）靠的是 cache 夠大、替換策略好。
    - **1.2 page 變大，page table 會變小**：**對**。page 變大 → 頁數變少 → page table 的 entry 變少。
    - **1.3 虛擬記憶體通常用 write-back，不用 write-through**：**對**。寫硬碟要幾毫秒，每次寫入都寫回硬碟太慢；改用 dirty bit，被換出去時才寫回。

!!! example "110 Q4（40%）：設計記憶體階層。Policy 1：只有 2-way 的 L1；Policy 2：direct-mapped 的 L1 ＋ 2-way 的 L2；Policy 3：2-way 的 L1 和 L2"
    **題目條件**：

    - 32 位元機器，base CPI 1.0，5 GHz。每個 block 1 個 word（4 bytes）。
    - L1 放 8 KB 資料，L2 放 16 KB 資料。page 大小 $2^{12}$ bytes。
    - TLB 和 page table 的每個 entry 要多 dirty、reference、valid 各 1 位元。
    - L1、L2 各有一個 TLB，各 10、20 個 entry；page table 有 30 個 entry；TLB 和 page table 都是全關聯（fully associative）。
    - 4.3 的時間：L2 5 ns、主記憶體 100 ns、硬碟 1 μs（都含 miss 處理）；L1–L2 之間的傳輸不計，主記憶體和最低層 cache 之間、主記憶體和硬碟之間的傳輸各 50 ns。TLB 放在最低層的 cache，先查 TLB；TLB miss 要花 10 ns 處理例外。miss rate：direct-mapped 的 L1 和它的 TLB 都是 2%、L2 和它的 TLB 都是 0.5%；2-way 時 L1 是 1%、L2 是 0.1%；主記憶體的 miss rate 0.1%。每個位元的製造成本 0.01 美元。

    **4.1 TLB 和 page table 的位元數（page table 1290、L1 的 TLB 430、L2 的 TLB 860）**

    - 32 位元位址、page $2^{12}$ → offset 12 位元，**VPN 20 位元**，PPN 也是 20 位元（假設實體位址也是 32 位元）。
    - **全關聯要存 tag**：沒辦法用 VPN 當索引，所以每個 entry 要存整個 VPN 來比對。
    - 每個 entry ＝ VPN 20 ＋ PPN 20 ＋ dirty、reference、valid 3 ＝ **43 位元**。
    - page table：$30\times43=1290$；L1 的 TLB：$10\times43=430$；L2 的 TLB：$20\times43=860$。

    **4.2 cache 的位元數（2-way L1 108,544、2-way L2 212,992）**

    每個 block ＝ valid 1 ＋ tag ＋ 資料 32 位元；byte offset 2 位元（一個 word 4 bytes）。

    | cache | block 數 | set 數 | index | tag | 每個 block | 總位元 |
    |---|---|---|---|---|---|---|
    | L1 2-way（a） | 2048 | 1024 | 10 | 20 | 53 | 108,544 |
    | L2 2-way（b） | 4096 | 2048 | 11 | 19 | 52 | 212,992 |
    | L1 direct-mapped（Policy 2 用） | 2048 | 2048 | 11 | 19 | 52 | 106,496 |

    如果 2-way 的 LRU 要每個 set 1 個位元，L1 再加 1024、L2 再加 2048。寫出你有沒有算。

    **4.3 建議哪一種（Policy 3）**

    題目沒說清楚的地方，先寫假設：(1) L1 hit 的時間算在 base CPI 裡；(2) TLB hit 不另外花時間（跟 cache 同時查）；(3) miss rate 都是「存取這一層時」的比例；(4) 每條指令平均 1 次記憶體存取（只是為了比較，換成別的次數結論一樣）。

    - **到主記憶體一次**：$100+50=150$ ns，再加 0.1% 要去硬碟（$1000+50$ ns）：$150+0.001\times1050=151.05$ ns。
    - **TLB miss 一次**：10 ns 例外處理 ＋ 到主記憶體讀 page table（151.05 ns）＝ 161.05 ns。
    - **Policy 1**（TLB 在 L1，miss 1%；L1 miss 1% 直接到主記憶體）：$0.01\times161.05+0.01\times151.05\approx3.12$ ns ＝ 15.6 個 cycle，CPI ≈ 16.6。
    - **Policy 2**（TLB 在 L2，miss 0.1%；L1 miss 2% 去 L2，L2 miss 0.1%）：$0.001\times161.05+0.02\times(5+0.001\times151.05)\approx0.264$ ns ＝ 1.32 個 cycle，CPI ≈ 2.32。
    - **Policy 3**（同上，但 L1 miss 只有 1%）：$0.001\times161.05+0.01\times(5+0.001\times151.05)\approx0.213$ ns ＝ 1.06 個 cycle，CPI ≈ 2.06。

    **成本**（cache ＋ 每一層的 TLB ＋ page table，× 0.01 美元）：

    | | 位元數 | 成本（美元） | CPI | CPI × 成本（越小越好） |
    |---|---|---|---|---|
    | Policy 1 | 110,264 | 1,102.64 | 16.6 | 18,309 |
    | Policy 2 | 322,068 | 3,220.68 | 2.32 | 7,473 |
    | Policy 3 | 324,116 | 3,241.16 | 2.06 | 6,686 |

    **建議 Policy 3（兩層 cache、都是 2-way）**：只有一層時，每次 L1 miss 都要到主記憶體，CPI 是兩層的 7 倍以上；Policy 3 只比 Policy 2 貴 0.6%，CPI 卻低約 11%。綜合效能和成本，Policy 3 最划算。

    這題條件寫得不完整，答案會因為假設不同而不一樣。考試時**寫清楚假設、每一步的算式**，結論跟算式一致就能拿分。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 下面哪一個方法是用來降低 **hit time** 的？

1. victim cache
2. 加大 block
3. way prediction
4. 多層 cache

??? quiz "看解析"
    **C**。way prediction 先猜要用的 way，只比那一個，命中的路徑變短。A 和 D 降低 miss penalty；B 降低 miss rate（compulsory miss）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** cache 容量固定，block 加大到某個程度後 miss rate 反而上升，主要原因是？

1. block 數變少，還要用的資料很快被擠掉
2. compulsory miss 變多
3. tag 變長，比較變慢
4. 時間區域性變差

??? quiz "看解析"
    **A**。容量 ＝ block 數 × block 大小，block 太大，能同時放的 block 太少，conflict、capacity miss 增加。B 剛好相反，大 block 讓 compulsory miss 變少；C 是 hit time 的問題，而且 block 變大 tag 不會變長。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 下面哪一種組合**不可能**發生？

1. TLB miss、page table hit、cache hit
2. TLB miss、page table hit、cache miss
3. TLB hit、cache miss
4. TLB miss、page fault、cache hit

??? quiz "看解析"
    **D**。page fault 表示這一頁不在記憶體，cache 裡的資料都來自記憶體，不可能有這一頁的資料。A 是最常見的 TLB miss：查完 page table，資料剛好在 cache。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 記憶體 256 MB、每個 word 8 bytes，要定址到每個 word，至少要幾個位元？

1. 24
2. 25
3. 28
4. 32

??? quiz "看解析"
    **B**。$\frac{256\text{ MB}}{8\text{ B}}=\frac{2^{28}}{2^3}=2^{25}$ 個 word。C 的 28 是定址到每個 byte。

</div>

<div markdown="1">

**W-1.** C 語言的二維陣列 `x[5000][100]` 是一列一列存的（row-major）。下面的迴圈為什麼 miss 很多？怎麼改？

```c
for (j = 0; j < 100; j++)
    for (i = 0; i < 5000; i++)
        x[i][j] = 2 * x[i][j];
```

</div>

??? quiz "看參考答案"
    **為什麼 miss 多**：內層迴圈 i 在變，每次跳到下一列，相鄰兩次存取差了 100 個元素（400 或 800 bytes），每次都在不同的 block。一個 block 搬進來只用到一個元素，等外層 j 加 1、要用同一個 block 的下一個元素時，它早就被擠掉了。

    **改法（loop interchange）**：把兩層迴圈對調，內層讓 j 變：

    ```c
    for (i = 0; i < 5000; i++)
        for (j = 0; j < 100; j++)
            x[i][j] = 2 * x[i][j];
    ```

    現在照記憶體的順序一個接一個存取，一個 block 搬進來，裡面的元素全部用完才換下一塊（空間區域性）。結果一樣、指令數一樣，只是 miss 少很多。

### 2.10 換數字練習 {#u2-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：位址切成 tag、index、offset

**做法**：offset ＝ log₂(block 大小)；set 數 ＝ 容量 ÷（block × way）；index ＝ log₂(set 數)；剩下的是 tag。

**P-1.** 32 位元位址、16 KB 的 direct-mapped cache、block 大小 32 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（5 位元）**：block 32 B ＝ $2^{5}$。
    - **set 數（512）**：$\frac{16\text{ KB}}{32\text{ B}\times1}=512=2^{9}$，index **9 位元**。
    - **tag（18 位元）**：$32-9-5$。


**P-2.** 32 位元位址、64 KB 的 4-way set associative cache、block 大小 64 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（6 位元）**：block 64 B ＝ $2^{6}$。
    - **set 數（256）**：$\frac{64\text{ KB}}{64\text{ B}\times4}=256=2^{8}$，index **8 位元**。
    - **tag（18 位元）**：$32-8-6$。


**P-3.** 32 位元位址、8 KB 的 2-way set associative cache、block 大小 16 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（4 位元）**：block 16 B ＝ $2^{4}$。
    - **set 數（256）**：$\frac{8\text{ KB}}{16\text{ B}\times2}=256=2^{8}$，index **8 位元**。
    - **tag（20 位元）**：$32-8-4$。


**P-4.** 48 位元位址、32 KB 的 8-way set associative cache、block 大小 64 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（6 位元）**：block 64 B ＝ $2^{6}$。
    - **set 數（64）**：$\frac{32\text{ KB}}{64\text{ B}\times8}=64=2^{6}$，index **6 位元**。
    - **tag（36 位元）**：$48-6-6$。


**P-5.** 32 位元位址、4 KB 的 全相聯（fully associative） cache、block 大小 32 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（5 位元）**：block 32 B ＝ $2^{5}$。
    - **index（0 位元）**：全相聯只有一個 set，任何 block 都能放任何位置（共 128 個 block）。
    - **tag（27 位元）**：$32-0-5$。


**P-6.** 64 位元位址、1 MB 的 16-way set associative cache、block 大小 128 B。offset、index、tag 各幾位元？

??? quiz "看完整解答"
    - **offset（7 位元）**：block 128 B ＝ $2^{7}$。
    - **set 數（512）**：$\frac{1\text{ MB}}{128\text{ B}\times16}=512=2^{9}$，index **9 位元**。
    - **tag（48 位元）**：$64-9-7$。


#### 題型二：AMAT 與 CPI

**做法**：AMAT ＝ hit time ＋ miss rate × miss penalty；兩層時 L1 的 penalty 就是 L2 的 AMAT。

**P-7.** L1 hit 2 cycle、miss rate 4%；L2 hit 12 cycle、local miss rate 25%；主記憶體 200 cycle。AMAT？

??? quiz "看完整解答"
    - **L1 miss 之後的平均代價（62）**：$12+0.25\times200=12+50$。
    - **AMAT**：$2+0.04\times62=2+2.48=$ **4.48 cycle**。


**P-8.** 只有一層 cache：hit time 1 cycle、miss rate 3%、miss penalty 80 cycle。AMAT？

??? quiz "看完整解答"
    - **AMAT**：$1+0.03\times80=1+2.4=$ **3.4 cycle**。


**P-9.** L1 hit 1 cycle、miss rate 10%；L2 hit 8 cycle、local miss rate 30%；主記憶體 120 cycle。AMAT？

??? quiz "看完整解答"
    - **L1 miss 之後（44）**：$8+0.3\times120=8+36$。
    - **AMAT**：$1+0.1\times44=$ **5.4 cycle**。


**P-10.** L1 hit 1 cycle、miss rate 5%；L2 hit 10 cycle，**global** miss rate 1%；主記憶體 150 cycle。AMAT？

??? quiz "看完整解答"
    - **換成 local miss rate（20%）**：global 是「所有存取裡有多少 L2 也 miss」，local ＝ $\frac{0.01}{0.05}=0.2$。
    - **L1 miss 之後（40）**：$10+0.2\times150=10+30$。
    - **AMAT**：$1+0.05\times40=$ **3 cycle**。


**P-11.** L1 hit 1 ns、miss rate 8%，miss 時到主記憶體要 60 ns。加一層 L2（hit 5 ns、local miss rate 25%）之後，AMAT 從多少變成多少？

??? quiz "看完整解答"
    - **沒有 L2（5.8 ns）**：$1+0.08\times60$。
    - **有 L2（2.6 ns）**：$1+0.08\times(5+0.25\times60)=1+0.08\times20$。
    - **快了**：$5.8\div2.6\approx$ **2.23 倍**。


**P-12.** 理想 CPI 1；每條指令平均存取記憶體 1.3 次（含抓指令），miss rate 2%，miss penalty 100 cycle。實際 CPI？

??? quiz "看完整解答"
    - **每條指令平均多停（2.6 cycle）**：$1.3\times0.02\times100$。
    - **CPI**：$1+2.6=$ **3.6**。cache 只要 2% 的 miss，CPI 就變成 3.6 倍。


### 2.11 考古題變化題 {#u2-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 111 P3・換數字）32 位元位址、32 KB data、write-back。(1) direct-mapped、2-word block (2) 2-way set-associative（LRU）、8-word block。各自的 offset、index、tag 位元數和總位元數是多少？(3) 如果位址改成 40 位元，(2) 的 tag 變成幾位元？

??? quiz "看完整解答"
    - **跟原題差在哪**：容量、block 大小、associativity 都換了；步驟一樣：先算 block 數 → set 數 → 三個欄位 → 每塊位元 → 總數。
    - **(1) direct-mapped、2-word block**：
        - block 8 B → **offset 3**；block 數 $32768\div8=4096$ → **index 12**；**tag** $32-12-3=$ **17**。
        - 每塊：data 64 ＋ tag 17 ＋ valid 1 ＋ dirty 1 ＝ 83 位元；總共 $4096\times83=$ **339968** 位元。
    - **(2) 2-way、8-word block**：
        - block 32 B → **offset 5**；block 數 $32768\div32=1024$、set 數 $1024\div2=512$ → **index 9**（用 set 數算）；**tag** $32-9-5=$ **18**。
        - 每塊：256 ＋ 18 ＋ 2 ＝ 276；LRU 每個 set 1 位元，共 512。總共 $1024\times276+512=$ **283136** 位元。
    - **(3)**：index、offset 不變，多出來的 8 位元全部加到 tag：$40-9-5=$ **26**。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 113 Q5.2・換數字）64 KiB data、4-word block、32 位元位址的 direct-mapped cache（write-through）總共要幾個位元？如果改成 write-back 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：容量和 block 大小換了，還多問 write-back 要多什麼。
    - **欄位**：block 16 B → offset 4；block 數 $2^{16}/2^4=4096$ → index 12；tag $=32-12-4=16$。
    - **write-through**：每塊 data 128 ＋ tag 16 ＋ valid 1 ＝ 145；$4096\times145=$ **593920** 位元。
    - **write-back**：每塊多一個 dirty 位元，$4096\times146=$ **598016** 位元。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 113 Q5.1・換數字・改條件）direct-mapped cache、4-word block、一共 4 個 block。word address 依序是 1、134、212、1、135、213、162、161、2、44、41、221。(a) 每次存取的 tag、index、hit 或 miss (b) 改成 2-way set-associative（一樣 4 個 block、LRU），hit 幾次？

??? quiz "看完整解答"
    - **跟原題差在哪**：block 變成 4 個 word、只有 4 個 block，衝突會很多；(b) 再改成 2-way 看能救回幾次。
    - **(a) 公式**：block 位址 $=\lfloor\text{word address}/4\rfloor$，index $=\text{block}\bmod4$，tag $=\lfloor\text{block}/4\rfloor$。

        | word address | block | tag | index | H/M |
        |---|---|---|---|---|
        | 1 | 0 | 0 | 0 | M |
        | 134 | 33 | 8 | 1 | M |
        | 212 | 53 | 13 | 1 | M |
        | 1 | 0 | 0 | 0 | **H** |
        | 135 | 33 | 8 | 1 | M |
        | 213 | 53 | 13 | 1 | M |
        | 162 | 40 | 10 | 0 | M |
        | 161 | 40 | 10 | 0 | **H** |
        | 2 | 0 | 0 | 0 | M |
        | 44 | 11 | 2 | 3 | M |
        | 41 | 10 | 2 | 2 | M |
        | 221 | 55 | 13 | 3 | M |

        hit 2 次（hit rate $\frac{2}{12}$）。134、212 一直搶 index 1，1、162、2 搶 index 0。
    - **(b) 2-way**：只剩 2 個 set，set $=\text{block}\bmod2$，每個 set 放 2 塊、用 LRU：

        | word address | block | set | H/M |
        |---|---|---|---|
        | 1 | 0 | 0 | M |
        | 134 | 33 | 1 | M |
        | 212 | 53 | 1 | M |
        | 1 | 0 | 0 | **H** |
        | 135 | 33 | 1 | **H** |
        | 213 | 53 | 1 | **H** |
        | 162 | 40 | 0 | M |
        | 161 | 40 | 0 | **H** |
        | 2 | 0 | 0 | **H** |
        | 44 | 11 | 1 | M |
        | 41 | 10 | 0 | M |
        | 221 | 55 | 1 | M |

        hit **5** 次（多了 3 次）。134 和 212（block 33、53）都在 set 1，可以同時待在 cache 裡，所以第二輪的 135、213 都 hit；1 和 162（block 0、40）也能同時待在 set 0，所以 161、2 都 hit。

    我用程式模擬過這兩種 cache，答案一樣。


**考古變化 4.**（改自 112 Q1.1–1.2・換數字）miss penalty 20 cycle。direct-mapped 的 hit time 1 cycle、miss rate 8%。(a) AMAT (b) 2-way 的 hit time 是 2 cycle，miss rate 要低於多少才比較快？(c) 4-way 的 hit time 是 2.5 cycle 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，多一個 4-way，看 hit time 越長、miss rate 要求越嚴。
    - **(a)**：$1+0.08\times20=$ **2.6 cycle**。
    - **(b)**：$2+m\times20<2.6$ → $m<$ **3%**。
    - **(c)**：$2.5+m\times20<2.6$ → $m<$ **0.5%**，幾乎不可能，所以 4-way 在這裡不划算。

    我用程式重算過每一步，答案一樣。


**考古變化 5.**（改自 113 Q6・換數字）base CPI 1.5、時脈週期 0.5 ns、每條指令平均存取記憶體 1.4 次、miss penalty 60 ns。direct-mapped 的 miss rate 2%；2-way 的 miss rate 1.4%，但時脈週期要拉長 1.2 倍。(1) 兩種的 AMAT (2) 兩種的 CPU time / 指令數，哪個快？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，**結論跟原題相反**：這次 miss 比較貴、2-way 省下的 miss 夠多，連 CPU time 也贏。
    - **(1) AMAT**（hit time 一個週期）：DM $=0.5+0.02\times60=1.7$ ns；2-way $=0.6+0.014\times60=1.44$ ns。
    - **(2) CPU time / IC**（penalty 是固定的 60 ns，不隨時脈變）：
        - DM：$1.5\times0.5+1.4\times0.02\times60=0.75+1.68=2.43$ ns
        - 2-way：$1.5\times0.6+1.4\times0.014\times60=0.9+1.176=2.076$ ns
    - **結論**：**2-way 比較快**。原題 2-way 輸，是因為 miss penalty 比較小，省下的 miss 不夠抵時脈變慢；要看兩邊的數字，不能背結論。

    我用程式重算過每一步，答案一樣。


**考古變化 6.**（改自 115 Q6・換成數字）cache 的 hit time 和 miss rate 隨 associativity 變化：direct-mapped 1.0 ns、4%；2-way 1.1 ns、3%；4-way 1.25 ns、2.6%；8-way 1.5 ns、2.5%。miss penalty 25 ns。哪一種的 AMAT 最小？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 (2) 要你用文字說明「associativity 太高反而變慢」；這題給數字，直接算出轉折點。
    - **AMAT ＝ hit time ＋ miss rate × penalty**：
        - direct-mapped：$1.0+0.04\times25=2.0$ ns
        - 2-way：$1.1+0.03\times25=1.85$ ns
        - 4-way：$1.25+0.026\times25=1.9$ ns
        - 8-way：$1.5+0.025\times25=2.125$ ns
    - **答案**：**2-way 最小**。再往上 miss rate 只降一點點（剩下的是 compulsory、capacity miss），hit time 卻一直變長，8-way 甚至比 direct-mapped 還慢。

    我用程式重算過每一步，答案一樣。


**考古變化 7.**（改自 112 Q6・反過來問（簡化版））一個一開始是空的、很大的 cache（不會發生衝突），依序存取 byte 位址 0、4、8、12、16、20、24、28，hit rate 是 $\frac68$。block 大小是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要從三組序列一次反推四個參數；這題只反推 block 大小，練習「用 hit rate 排除選項」的想法。
    - **想法**：cache 夠大、一開始是空的，只有每個 block 第一次被碰到時 miss。8 次存取一共碰到 $\frac{32}{B}$ 個 block（$B\le32$），所以 miss $=\frac{32}{B}$ 次。
    - **代入**：hit 6 次 ＝ miss 2 次 → $\frac{32}{B}=2$ → $B=$ **16 B**。
    - **排除其他選項**：8 B 會 miss 4 次（hit rate $\frac48$）；32 B 只 miss 1 次（$\frac78$）；4 B 每次都 miss（0）。都跟 $\frac68$ 不合。

    我用程式模擬過每一種 block 大小的 hit rate，只有 16 B 是 6/8。


**考古變化 8.**（改自 106 Q1、110 Q1・換敘述）是非（錯的要說明）：(a) 加大 cache 容量可以減少 compulsory miss (b) 提高 associativity 可以減少 conflict miss (c) write-through 的 cache 需要 dirty bit (d) block 越大，miss penalty 越大 (e) block 越大，miss rate 一定越低

??? quiz "看完整解答"
    - **跟原題差在哪**：同樣是觀念是非題，換成「三種 miss」和寫入策略的敘述。
    - **(a) 錯**：compulsory miss 是第一次碰到某個 block，容量再大也躲不掉；要靠加大 block 或 prefetch。加大容量減少的是 capacity miss。
    - **(b) 對**：多個 block 搶同一個位置造成的 conflict miss，associativity 越高越少。
    - **(c) 錯**：write-through 每次寫都寫到下一層，cache 和下一層永遠一致，不需要 dirty bit；write-back 才需要。
    - **(d) 對**：block 越大，miss 時要搬的資料越多。
    - **(e) 錯**：block 太大時 block 數變少，conflict／capacity miss 增加，miss rate 會先降後升。


**考古變化 9.**（改自 110 Q1.1・換數字）(a) 記憶體 256 MB、每個 word 4 bytes，至少要幾個位元才能定址到每個 word？(b) 同樣 256 MB，改成每個 byte 都有位址呢？(c) 記憶體 1 GB、每個 word 8 bytes 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：換數字，多問「以 byte 定址」和不同的 word 大小。
    - **(a)**：word 數 $=\frac{2^{28}}{2^2}=2^{26}$，要 **26** 位元。
    - **(b)**：byte 數 $2^{28}$，要 **28** 位元。
    - **(c)**：word 數 $=\frac{2^{30}}{2^3}=2^{27}$，要 **27** 位元。

    我用程式重算過每一步，答案一樣。


### 單元 2 小考 {#u2-quiz}

**2-1.** 32-bit 位址、64 KB direct-mapped、16 B block、write-through：offset、index、tag 各幾位元？總位元數？

??? quiz "看答案"
    - offset：16 B block → $\log_2 16=$ **4**
    - block 數：$64\text{ KB}\div16\text{ B}=2^{16}\div2^4=2^{12}=4096$；direct-mapped 一個 set 一格 → 4096 個 set → index **12**
    - tag：$32-12-4=$ **16**

    每個 block 要存：data $16\times8=128$ 位元 ＋ tag 16 ＋ valid 1（write-through 不用 dirty）＝ 145 位元。

    總位元數 $4096\times145=$ **593920**。

**2-2.** 同上但改成 4-way，index 和 tag？

??? quiz "看答案"
    block 數還是 4096，但每個 set 有 4 格：set 數 $4096\div4=1024=2^{10}$ → index **10**。offset 不變是 4，tag $=32-10-4=$ **18**。

    associativity 加倍，index 少 1 位、tag 多 1 位。

**2-3.** 4 個 block 的 direct-mapped cache（1-word block），word address 序列 0、8、0、6、8，幾次 miss？改成 fully associative LRU 呢？

??? quiz "看答案"
    **Direct-mapped**：1-word block，index ＝ 位址 mod 4：0→0、8→0、6→2。

    | 存取 | 0 | 8 | 0 | 6 | 8 |
    |---|---|---|---|---|---|
    | index | 0 | 0 | 0 | 2 | 0 |
    | 結果 | M | M（踢掉 0） | M（踢掉 8） | M | M（踢掉 0） |

    **5 次全 miss**。0 和 8 搶同一格，cache 其他格卻空著（conflict miss）。

    **Fully associative、LRU**（4 格都可以放）：0 M、8 M、0 **H**、6 M、8 **H** → **3 次 miss**（都是第一次用到的 compulsory miss）。

    可以把數字填進 [2.0 的動畫](#u2-0)檢查：位址單位選 word、block 1、set 數 4 或 1、每個 set 1 或 4 格。

**2-4.** L1 hit 1 cycle、miss rate 5%；L2 hit 10 cycle、local miss rate 20%；主記憶體 100 cycle。AMAT？

??? quiz "看答案"
    先算 L1 miss 之後平均還要多久（L1 的 miss penalty）：查 L2 要 10，其中 20% 還要再去記憶體 100 → $10+0.2\times100=30$ cycles。

    $\text{AMAT}=1+0.05\times30=1+1.5=$ **2.5 cycles**。

## 單元 3：虛擬記憶體與 TLB {#u3}

!!! key "一句話重點"
    虛擬位址 ＝ **VPN | page offset**。page offset 由 page 大小決定，直接照抄到實體位址；VPN 先查 TLB，沒有再查 page table，換成 PPN。page table 也沒有，就是 page fault。

### 3.0 觀念課：每個程式都以為自己擁有整棟大樓 {#u3-0}

#### 比喻：門牌對照表

每個程式都以為自己住在一整棟大樓裡，房號從 0 開始（**虛擬位址**，virtual address）。實際上作業系統只分給它幾個真實的房間（**實體記憶體的 frame**），不常用的東西放在倉庫（**磁碟**）。

要找東西時，查一張「虛擬房號 → 實體房號」的對照表，這張表就是 **page table**（分頁表）。

**為什麼要這樣做**：

- 每個程式的位址都從 0 開始，寫程式的人不用管別人用了哪裡。
- 程式之間互相看不到對方的房間（**保護**）。
- 程式可以比實體記憶體還大，不常用的放磁碟。

#### 一個 8 位元的小例子

虛擬位址 8 位元、page 大小 16 bytes。

- page 內有 16 個 byte → **offset 4 位元**（右邊 4 位），這部分**直接照抄**到實體位址
- 剩下左邊 4 位是 **VPN**（virtual page number，虛擬頁號），共 16 頁

page table 的一部分：

| VPN | valid | PPN |
|---|---|---|
| 0 | 1 | 2 |
| 1 | 0 | 在磁碟 |
| 5 | 1 | 0 |

**轉換虛擬位址 0x53 ＝ `0101 0011`**：

1. **切開（VPN 5、offset 3）**：左 4 位 `0101` ＝ 5，右 4 位 `0011` ＝ 3。
2. **查表（PPN 0）**：VPN 5 的 valid 是 1，PPN 是 0。
3. **接起來（實體位址 3）**：PPN 接上 offset ＝ `00 0011` ＝ 3。用十進位算：$\text{PPN}\times16+\text{offset}=0+3=3$。

**轉換 0x1A ＝ `0001 1010`**：VPN 1，valid 是 0，資料在磁碟上 → **page fault**。作業系統把那一頁從磁碟載入、填好 page table，再重新執行這條指令。

#### 為什麼 offset 可以直接照抄？

page 和 frame 一樣大。一個 byte 在它那一頁裡的「第幾個」，搬到哪個 frame 都一樣，**只有「第幾頁」需要對照**。這跟 cache 的 offset 是同一個道理（[2.0](#u2-0)）。

#### TLB：對照表的 cache

page table 放在記憶體裡，所以每次存取資料都要**先讀一次記憶體查表**，等於慢一倍。解法是把最近用過的幾筆對照放進 CPU 裡一個很小、很快的表，叫 **TLB**（translation lookaside buffer）。它就是 page table 的 cache，所以 cache 學到的 hit、miss、associativity、LRU 全部適用。

一次存取的完整流程：

<figure class="fig">
<svg viewBox="0 0 360 400" role="img" aria-label="位址轉換流程：虛擬位址切成 VPN 和 offset；VPN 先查 TLB，hit 就得到 PPN；miss 就查 page table，valid 就得到 PPN；invalid 就是 page fault，由作業系統從磁碟載入。offset 直接照抄，跟 PPN 接成實體位址。">
<text x="20" y="20" class="sm">虛擬位址</text>
<rect class="fb" x="20" y="28" width="230" height="36" rx="4"/>
<text x="135" y="46" text-anchor="middle" dominant-baseline="central">VPN</text>
<rect class="fc" x="250" y="28" width="90" height="36" rx="4"/>
<text x="295" y="46" text-anchor="middle" dominant-baseline="central">offset</text>
<line class="arw" x1="90" y1="64" x2="90" y2="94"/>
<polygon class="ah" points="85,92 95,92 90,100"/>
<rect class="box" x="20" y="100" width="140" height="40" rx="6"/>
<text x="90" y="120" text-anchor="middle" dominant-baseline="central">查 TLB</text>
<line class="arw" x1="90" y1="140" x2="90" y2="178"/>
<polygon class="ah" points="85,176 95,176 90,184"/>
<text x="98" y="164" class="sm">miss</text>
<rect class="box" x="20" y="184" width="140" height="40" rx="6"/>
<text x="90" y="204" text-anchor="middle" dominant-baseline="central">查 page table</text>
<line class="arw" x1="90" y1="224" x2="90" y2="262"/>
<polygon class="ah" points="85,260 95,260 90,268"/>
<text x="98" y="248" class="sm">invalid</text>
<rect class="ft" x="20" y="268" width="140" height="52" rx="6"/>
<text x="90" y="288" text-anchor="middle" dominant-baseline="central">page fault</text>
<text x="90" y="308" text-anchor="middle" dominant-baseline="central" class="sm">從磁碟載入、重做</text>
<polyline class="arw" points="160,120 205,120 205,350"/>
<line class="arw" x1="160" y1="204" x2="205" y2="204"/>
<polygon class="ah" points="200,348 210,348 205,356"/>
<text x="166" y="112" class="sm">hit</text>
<text x="164" y="196" class="sm">valid</text>
<line class="dash" x1="295" y1="64" x2="295" y2="350"/>
<polygon class="ah" points="290,348 300,348 295,356"/>
<text x="303" y="210" class="sm">照抄</text>
<text x="20" y="380" class="sm">實體位址</text>
<rect class="fa" x="160" y="356" width="90" height="36" rx="4"/>
<text x="205" y="374" text-anchor="middle" dominant-baseline="central">PPN</text>
<rect class="fc" x="250" y="356" width="90" height="36" rx="4"/>
<text x="295" y="374" text-anchor="middle" dominant-baseline="central">offset</text>
</svg>
<figcaption>VPN 換成 PPN，offset 照抄；page table 查到的 PPN 也會放進 TLB</figcaption>
</figure>

#### 為什麼 TLB 這麼小，命中率還這麼高？

因為**區域性**：連續讀一個 int 陣列，4 KB 的 page 裡有 $4096\div4=1024$ 個 int。第一個 int 讓 TLB miss 一次，接下來 1023 個都在同一頁、都 hit。命中率 $\frac{1023}{1024}\approx99.9\%$。TLB 只要記住「最近在用的那幾頁」就夠了。

#### 有 TLB 時，一次存取平均要多久？

- **TLB hit**：TLB 時間 ＋ 1 次記憶體（拿資料）。
- **TLB miss**（page 在記憶體）：TLB 時間 ＋ 1 次記憶體（查 page table）＋ 1 次記憶體（拿資料）。

$$\begin{aligned}\text{EAT}=\;&h\,(t_{\text{TLB}}+t_{\text{mem}})\\&+(1-h)\,(t_{\text{TLB}}+2t_{\text{mem}})\end{aligned}$$

例：記憶體 100 ns、TLB 20 ns、命中率 90%：$0.9\times120+0.1\times220=108+22=130$ ns。沒有 TLB 的話每次都是 200 ns。OS 的考題常考反過來求命中率，模板在 [OS 4.2](os.html#u4-2)。

#### page table 為什麼這麼大？多層 page table 怎麼省？

page table 要替**每一個虛擬頁**留一格。32 位元位址、4 KB page：offset 12 位元、VPN 20 位元 → $2^{20}$ 格，每格 4 bytes 就是 **4 MB**，而且**每個程式都要一張**。

但大部分程式只用到位址空間的一小部分（下面放程式和資料、最上面放 stack，中間全空）。**兩層 page table** 把 VPN 再切兩段：

| 外層 index | 內層 index | offset |
|---|---|---|
| 10 位元 | 10 位元 | 12 位元 |

- 外層表有 $2^{10}$ 格（4 KB），每一格指到一張內層表。
- 每張內層表也是 $2^{10}$ 格（4 KB），管 $2^{10}$ 頁 ＝ 4 MB 的位址空間。
- **沒用到的 4 MB 區段，就不用建那張內層表**，外層那格標 invalid。

例：程式用最下面 8 MB、最上面 1 MB（stack）。要外層 1 張 ＋ 內層 2 張（8 MB）＋ 內層 1 張（stack）＝ 4 張 × 4 KB ＝ **16 KB**，單層要 4 MB。代價是 TLB miss 時要多讀一次記憶體（兩層就查兩次）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記**：中大計組 [Ch5 筆記的 Virtual Memory 部分](https://hackmd.io/@jcxyisncu1092/co5c)：page table、page fault、TLB hit／miss 的處理和 TLB 與 cache 的互動。
    - **作業系統角度**：[清大周志遠・作業系統講義](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999) Ch8 Memory Management、Ch9 Virtual Memory。這一單元和 OS 的記憶體單元可以一起讀。

#### 換你試試

用上面的 page table（VPN 0→2、VPN 5→0）。

**T-1.** 虛擬位址 0x07 的實體位址？

??? quiz "看答案"
    0x07 ＝ `0000 0111` → VPN `0000` ＝ 0、offset `0111` ＝ 7。查表 VPN 0 → PPN 2。

    實體位址 ＝ PPN 接上 offset ＝ `10 0111` ＝ **39**。用十進位算：PPN × page 大小 ＋ offset ＝ $2\times16+7=39$。

**T-2.** 虛擬位址 0x5F 的實體位址？

??? quiz "看答案"
    0x5F ＝ `0101 1111` → VPN 5、offset 15。查表 VPN 5 → PPN 0。

    實體位址 ＝ $0\times16+15=$ **15**（`00 1111`）。

**T-3.** 16 位元虛擬位址、page 256 bytes，page table 有幾格？

??? quiz "看答案"
    page 256 bytes → offset $\log_2256=8$ 位元；VPN $=16-8=8$ 位元。page table 要替每個虛擬頁留一格：$2^8=$ **256** 格。

### 3.1 位元切割與 page table 大小 {#u3-1}

| 要算什麼 | 公式 | 為什麼 |
|---|---|---|
| page offset | $\log_2(\text{page 大小})$ | page 裡有幾個 byte，就要幾位元來分辨 |
| VPN | 虛擬位址位元 − offset | 剩下的位元就是「第幾頁」 |
| page table entry 數 | $2^{\text{VPN}}$ | **每個虛擬頁**都要一格，跟實體記憶體多大無關 |
| PPN | 實體位址位元 − offset | 實體記憶體有幾個 frame |
| page table 大小 | entry 數 × PTE 大小 | PTE 至少要放 PPN ＋ valid（＋ dirty 等） |
| TLB index（set-associative） | $\log_2(\text{TLB 的 set 數})$ | 跟 cache 一樣，set 數 ＝ entry 數 ÷ way 數 |
| TLB tag | VPN − TLB index | TLB 沒有 offset：一格存一整頁的對照 |

!!! trap "最常錯的"
    page table 有幾格看**虛擬**位址，不是實體位址。實體位址只決定每一格裡的 PPN 有幾位元。

!!! example "114 Q2（14%）：實體記憶體 256 MiB、虛擬位址空間 4 GiB、page 1 KiB；TLB 4 個 set、每個 set 8-way。求各欄位的位元數"
    **題目條件**：虛擬 4 GiB ＝ $2^{32}$ → 32 位元；實體 256 MiB ＝ $2^{28}$ → 28 位元。

    - **page offset（10）**：$\log_21024=10$。
    - **VPN（22）**：$32-10=22$，page table 有 $2^{22}$ 個 entry。
    - **PPN（18）**：$28-10=18$。
    - **TLB index（2）**：4 個 set，$\log_24=2$。
    - **TLB tag（20）**：$22-2=20$。

!!! example "113 Q7.1（8%）：42 位元虛擬位址、16 GiB DRAM、4 KiB page、PTE 4 bytes。單層 page table 要幾個 PTE？占多少記憶體？"
    - **offset（12）**：$\log_24096=12$。
    - **PTE 個數（$2^{30}$）**：VPN $=42-12=30$ 位元，每個虛擬頁一格。
    - **page table 大小（4 GiB）**：$2^{30}\times4\text{ B}=2^{32}\text{ B}=4$ GiB。

    16 GiB 的 DRAM 只為了放一個程式的 page table 就用掉四分之一，這就是為什麼要多層 page table。

!!! example "111 P2（30%）：程式需要 4 GB、只分到 2 GB DRAM、page 4 KB、write-back、LRU"
    **題目條件**：虛擬 4 GB ＝ $2^{32}$、實體 2 GB ＝ $2^{31}$、page $2^{12}$。

    **(1) page table 至少多大（約 2.6 MB）**：

    - **entry 數（$2^{20}$）**：$4\text{ GB}/4\text{ KB}=2^{20}$。
    - **每格至少幾位元（21）**：PPN 要分辨 $2\text{ GB}/4\text{ KB}=2^{19}$ 個 frame → 19 位元；再加 valid 和 dirty（write-back 要知道換出去時要不要寫回）＝ 21 位元。
    - **總共**：$2^{20}\times21$ 位元 ≈ 2.6 MB；如果每格對齊成 4 bytes 就是 4 MB。

    **(2) 完全隨機存取時的 page fault rate（約 50%）**：任何時候只有一半的 page 在記憶體裡，隨機挑一頁，有一半的機率不在。

    **(3) TLB 要多大，miss rate 才會是 75%（$2^{18}$ 個 entry）**：hit rate 25%。隨機存取時，hit rate ≈ TLB 能記住的頁數 ÷ 總頁數，所以 TLB 至少要 $0.25\times2^{20}=2^{18}$ 個 entry。

### 3.2 TLB 與 page table 模擬 {#u3-2}

每個位址照這個順序做（就是上面的流程圖）：

1. **切開**：VPN ＝ ⌊位址 ÷ page 大小⌋，offset ＝ 位址 mod page 大小。
2. **查 TLB**：hit → 直接得到 PPN，更新 LRU。
3. **TLB miss → 查 page table**：valid → 得到 PPN，放進 TLB（TLB 滿了用 LRU 換掉一格）。
4. **page table 也 invalid → page fault**：從磁碟載入，分配一個新的 PPN，更新 page table 和 TLB。

!!! example "113 Q7.2（12%）：4 KiB page、4 格 fully associative TLB、true LRU。需要從磁碟載入時，新的 PPN 用「目前最大的 PPN ＋ 1」。位址依序是 4669、13916"
    **題目給的初始狀態**：

    | TLB valid | tag（VPN） | PPN |
    |---|---|---|
    | 1 | 11 | 12 |
    | 1 | 7 | 4 |
    | 1 | 3 | 6 |
    | 0 | 4 | 9 |

    | VPN | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|
    | valid | 1 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |
    | PPN | 5 | 磁碟 | 磁碟 | 6 | 9 | 11 | 磁碟 | 4 | 磁碟 | 磁碟 | 3 | 12 |

    **追蹤**：

    | 位址 | VPN（offset） | 結果 | 說明 |
    |---|---|---|---|
    | 4669 | 1（573） | TLB miss → **page fault** | TLB 裡沒有 tag 1；page table 的 VPN 1 是 valid 0（在磁碟）。目前最大的 PPN 是 12，新的給 **13**；page table[1] 改成 (1, 13)；TLB 第 4 格本來就是 invalid，直接用它放 (1, tag 1, PPN 13) |
    | 13916 | 3（1628） | **TLB hit** | TLB 第 3 格 tag 3 → PPN 6，更新它為最近使用 |

    **最後的 TLB**：(1, 11, 12)、(1, 7, 4)、(1, 3, 6)、(1, 1, 13)；page table 只有 VPN 1 改成 (1, 13)。

    換成實體位址（題目沒問，順便練）：4669 → $13\times4096+573=53821$；13916 → $6\times4096+1628=26204$。

    這題是 COD 第 5 章 TLB 習題的改編，原題的位址串更長，練習時可以找原題做完整版本。

### 3.3 觀念小考 {#u3-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** page table 要有幾個 entry，是由什麼決定的？

1. 實體記憶體有幾個 frame
2. TLB 有幾格
3. 虛擬位址的位元數和 page 大小
4. 程式實際用了多少記憶體

??? quiz "看解析"
    **C**。每個**虛擬頁**都要一格：$2^{\text{虛擬位址位元}-\text{offset}}$。A 決定的是每一格裡 PPN 的位元數；D 是多層 page table 才會省下來的部分，單層表不管用多少都是全部的格數。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 發生 TLB miss，但那一頁其實在記憶體裡。接下來會發生什麼？

1. 發生 page fault，從磁碟載入
2. 去記憶體查 page table，得到 PPN 並放進 TLB，不用讀磁碟
3. 直接用 VPN 當成 PPN
4. 程式被終止

??? quiz "看解析"
    **B**。TLB miss 只代表對照沒有快取在 TLB 裡，多查一次記憶體裡的 page table 就好。page table 也查不到（valid 0）才是 page fault，才要讀磁碟。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 記憶體存取 100 ns、TLB 查詢 20 ns、TLB 命中率 90%（單層 page table），平均一次存取要多久？

1. 120 ns
2. 130 ns
3. 140 ns
4. 220 ns

??? quiz "看解析"
    **B. 130 ns**。hit：$20+100=120$；miss：$20+100+100=220$（多查一次 page table）。$0.9\times120+0.1\times220=108+22=130$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 多層 page table 比單層好的地方是？

1. TLB miss 時查得比較快
2. 不需要 TLB
3. 每個 PTE 比較小
4. 沒用到的位址區段，不用建那一段的內層表，省記憶體

??? quiz "看解析"
    **D**。代價剛好是 A 的相反：TLB miss 時要一層一層查，多讀幾次記憶體。所以多層 page table 更需要 TLB。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-5.** 32 位元虛擬位址、30 位元實體位址、page 8 KB。每個 PTE 裡的 PPN 要幾位元？

1. 17
2. 19
3. 13
4. 30

??? quiz "看解析"
    **A. 17**。offset $=\log_28192=13$；PPN ＝ 實體位址位元 − offset ＝ $30-13=17$。B 的 19 是 VPN（$32-13$），那是決定 page table 有幾格的。

</div>

**W-1.** page 256 bytes。TLB 裡有 (VPN 1 → PPN 4)、(VPN 3 → PPN 5)；page table 裡 VPN 2 → PPN 7（valid）、VPN 6 是 invalid。依序轉換虛擬位址 0x3A7、0x2B0、0x610，各是 TLB hit、page table hit，還是 page fault？實體位址是多少？

??? quiz "看參考答案"
    page 256 bytes → offset 是最右邊 8 位元（兩個十六進位數字），VPN 是前面的部分。

    | 位址 | VPN | offset | 結果 | 實體位址 |
    |---|---|---|---|---|
    | 0x3A7 | 3 | 0xA7 | **TLB hit**（PPN 5） | 0x5A7（1447） |
    | 0x2B0 | 2 | 0xB0 | TLB miss，**page table hit**（PPN 7），放進 TLB | 0x7B0（1968） |
    | 0x610 | 6 | 0x10 | TLB miss，page table invalid → **page fault** | 載入後才知道 |

    page 大小是 $16^2$ 時，十六進位的最後兩位就是 offset，前面直接換成 PPN 就好，不用換成二進位。

**W-2.** 32 位元虛擬位址、4 KB page、PTE 4 bytes，用兩層 page table（外層 10 位元、內層 10 位元）。一個程式只用到最下面 8 MB 和最上面 1 MB，page table 一共占多少記憶體？單層的話呢？

??? quiz "看參考答案"
    - **每張表多大（4 KB）**：$2^{10}$ 格 × 4 bytes。
    - **一張內層表管多少（4 MB）**：$2^{10}$ 頁 × 4 KB。
    - **要幾張內層表（3 張）**：最下面 8 MB 要 2 張，最上面 1 MB 要 1 張。
    - **總共（16 KB）**：外層 1 張 ＋ 內層 3 張 ＝ 4 張 × 4 KB。
    - **單層（4 MB）**：$2^{20}$ 格 × 4 bytes，不管用多少都要整張。

### 3.4 換數字練習 {#u3-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：page table 大小與 TLB 平均存取時間

**做法**：entry 數 ＝ $2^{\text{VPN 位元}}$；平均時間 ＝ hit 機率 × hit 的時間 ＋ miss 機率 × miss 的時間（[3.1](#u3-1)）。

**P-1.** 32 位元虛擬位址、page 4 KB、每個 PTE 4 bytes。單層 page table 有幾個 entry？多大？

??? quiz "看完整解答"
    - **offset（12 位元）**：4 KB ＝ $2^{12}$。
    - **entry 數（$2^{20}$）**：$2^{32-12}$。
    - **大小（4 MB）**：$2^{20}\times4$ B ＝ $2^{22}$ B。每個 process 一張。


**P-2.** 48 位元虛擬位址、page 8 KB、PTE 8 bytes。單層 page table 多大？

??? quiz "看完整解答"
    - **entry 數（$2^{35}$）**：$2^{48-13}$。
    - **大小（256 GB）**：$2^{35}\times2^3=2^{38}$ B。根本放不下，所以要多層 page table。


**P-3.** 32 位元虛擬位址、page 16 KB。VPN（虛擬 page 號碼）和 offset 各幾位元？

??? quiz "看完整解答"
    - **offset（14 位元）**：16 KB ＝ $2^{14}$。
    - **VPN（18 位元）**：$32-14$，共 $2^{18}$ 個虛擬 page。


**P-4.** TLB 查詢 10 ns、記憶體存取 100 ns、TLB hit rate 90%、單層 page table。存取一個資料的平均時間？

??? quiz "看完整解答"
    - **hit（110 ns）**：TLB ＋ 拿資料 $=10+100$。
    - **miss（210 ns）**：TLB ＋ 查 page table ＋ 拿資料 $=10+100+100$。
    - **平均**：$0.9\times110+0.1\times210=99+21=$ **120 ns**。


**P-5.** TLB 查詢 5 ns、記憶體 50 ns、hit rate 95%、**兩層** page table。平均存取時間？

??? quiz "看完整解答"
    - **hit（55 ns）**：$5+50$。
    - **miss（155 ns）**：$5+50+50+50$，兩層各讀一次，再拿資料。
    - **平均**：$0.95\times55+0.05\times155=52.25+7.75=$ **60 ns**。


**P-6.** TLB 查詢 20 ns、記憶體 100 ns、單層 page table。要讓平均存取時間不超過 130 ns，TLB hit rate 至少多少？

??? quiz "看完整解答"
    - **列式**：$h(20+100)+(1-h)(20+200)\le130$。
    - **展開**：$220-100h\le130$，$h\ge0.9$。
    - **答案**：至少 **90%**。


### 3.5 考古題變化題 {#u3-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 114 Q2・換數字）實體記憶體 1 GiB、虛擬位址空間 4 GiB、page 4 KiB；TLB 有 16 個 set、每個 set 4-way。求 page offset、VPN、PPN、TLB index、TLB tag 各幾位元。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，步驟一樣。
    - **位址長度**：虛擬 4 GiB ＝ $2^{32}$ → 32 位元；實體 1 GiB ＝ $2^{30}$ → 30 位元。
    - **page offset**：$\log_2 4096=$ **12**。
    - **VPN**：$32-12=$ **20**；**PPN**：$30-12=$ **18**。
    - **TLB index**：16 個 set → **4** 位元；**TLB tag**：$20-4=$ **16**（TLB 是用 VPN 去切，不是用整個位址）。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 113 Q7.1・換數字・延伸）48 位元虛擬位址、8 KiB page、每個 PTE 8 bytes。(a) 單層 page table 要幾個 PTE？占多少記憶體？(b) 改成多層 page table，每一層的表都剛好放進一個 page，要幾層？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；(b) 多問一步：多層 page table 要幾層。
    - **(a)**：offset $\log_2 8192=13$；VPN $=48-13=35$ 位元 → $2^{35}$ 個 PTE；大小 $2^{35}\times8\text{ B}=2^{38}\text{ B}=$ **256 GiB**，根本放不進記憶體。
    - **(b)**：一個 page 放得下 $\frac{8192}{8}=1024=2^{10}$ 個 PTE，所以每一層用 VPN 的 10 位元當索引。35 位元要切成 $\lceil35/10\rceil=$ **4** 層（例如 5、10、10、10 位元）。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 111 P2・換數字）程式需要 8 GB 的虛擬空間，只分到 2 GB 的 DRAM，page 8 KB，write-back、LRU。(1) page table 至少多大 (2) 完全隨機存取時的 page fault rate (3) TLB 至少要幾個 entry，TLB miss rate 才會降到 75%？

??? quiz "看完整解答"
    - **跟原題差在哪**：虛擬空間、實體空間、page 大小都換了，三小題的想法一樣。
    - **(1)**：entry 數 $\frac{2^{33}}{2^{13}}=2^{20}$；每格 PPN 要分辨 $\frac{2^{31}}{2^{13}}=2^{18}$ 個 frame → 18 位元，加 valid、dirty ＝ 20 位元；共 $2^{20}\times20$ 位元 $=$ **2.5 MiB**。
    - **(2)**：只有 $\frac{2}{8}=\frac14$ 的 page 在記憶體裡，隨機挑一頁不在的機率是 **75%**。
    - **(3)**：hit rate 要 25%，TLB 至少要記住 $0.25\times2^{20}=$ **$2^{18}$** 個 page。

    我用程式重算過每一步，答案一樣。


**考古變化 4.**（改自 113 Q7.2・改序列）用原題的初始 TLB 和 page table（4 KiB page、4 格 fully associative TLB、true LRU；需要從磁碟載入時，新的 PPN 用「目前最大的 PPN ＋ 1」）。一開始 TLB 由上到下是「最久沒用」到「最近用過」，invalid 的格子優先使用。位址依序是 2227、34587、48870、12608、26000、41000，寫出每次的結果和最後的 TLB。

??? quiz "看完整解答"
    - **跟原題差在哪**：序列變長，會用光 TLB 的空位，開始用 LRU 換掉舊的 entry；其中一個被換掉的 entry 馬上又被用到。
    - **先切 VPN 和 offset**（除以 4096）：2227 → (0, 2227)、34587 → (8, 1819)、48870 → (11, 3814)、12608 → (3, 320)、26000 → (6, 1424)、41000 → (10, 40)。
    - **追蹤**：
        - **2227（VPN 0）**：TLB 沒有 → page table 有（PPN 5）。放進 invalid 的第 4 格：(1, 0, 5)。
        - **34587（VPN 8）**：TLB 沒有 → page table 是磁碟 → **page fault**，新 PPN $=12+1=13$，page table[8] ＝ (1, 13)。TLB 已滿，換掉最久沒用的第 1 格（tag 11）：(1, 8, 13)。
        - **48870（VPN 11）**：tag 11 剛剛被換掉了 → TLB miss，page table 有（PPN 12）。換掉最久沒用的第 2 格（tag 7）：(1, 11, 12)。
        - **12608（VPN 3）**：第 3 格 tag 3 → **TLB hit**（PPN 6）。
        - **26000（VPN 6）**：TLB 沒有、page table 是磁碟 → **page fault**，新 PPN 14，page table[6] ＝ (1, 14)。換掉最久沒用的第 4 格（tag 0）：(1, 6, 14)。
        - **41000（VPN 10）**：TLB 沒有，page table 有（PPN 3）。換掉最久沒用的第 1 格（tag 8）：(1, 10, 3)。
    - **最後的 TLB**（由上到下）：(1, 10, 3)、(1, 11, 12)、(1, 3, 6)、(1, 6, 14)。page table 多了 VPN 8 → 13、VPN 6 → 14。

    我用程式模擬過 TLB（含 LRU 順序）和 page table，答案一樣。


### 單元 3 小考 {#u3-quiz}

**3-1.** 32-bit 虛擬位址、8 KB page、PTE 4 B，單層 page table 多大？

??? quiz "看答案"
    - offset：8 KB ＝ $2^{13}$ → 13 位元
    - VPN：$32-13=19$ 位元 → $2^{19}$ 個 entry
    - 大小：$2^{19}\times4\text{ B}=2^{21}\text{ B}=$ **2 MB**

**3-2.** VPN 19 位元，TLB 16 entries、4-way，TLB index 和 tag 幾位元？

??? quiz "看答案"
    TLB 就是 page table 的 cache，切法跟 cache 一樣（只是沒有 offset，因為 TLB 的一格存一整個 VPN 的對照）：

    set 數 $=16\div4=4$ → TLB index $\log_24=$ **2** 位元；TLB tag $=$ VPN $-$ index $=19-2=$ **17** 位元。

**3-3.** 為什麼 page offset 不用轉換？

??? quiz "看答案"
    虛擬 page 和實體 frame 一樣大，page 內的相對位置不變，只有「第幾頁」需要對應。

## 單元 4：Pipeline 與 hazard {#u4}

!!! key "一句話重點"
    pipeline 讓**吞吐量**變高，但單一指令的**延遲**不會變短。週期時間由最慢的那一級決定。

4.0 用洗衣服比喻講 pipeline。每種指令實際經過哪些元件（register file、ALU、記憶體、mux），在 [4.3](#u4-dp) 的前半；不熟的話，兩節搭配著讀。

### 4.0 觀念課：洗衣服的流水線 {#u4-0}

#### 比喻：洗、烘、摺

洗衣服有三步：洗 30 分、烘 30 分、摺 30 分。有 4 批衣服：

- **一批做完才做下一批**：$4\times90=360$ 分鐘
- **流水線**：第一批洗完拿去烘的同時，第二批開始洗。總時間 $(3+3)\times30=180$ 分鐘

每一批從頭到尾還是要 90 分鐘（**延遲沒變**），但每 30 分鐘就有一批完成（**吞吐量變高**）。

#### 指令的五個步驟

| 階段 | 做什麼 |
|---|---|
| IF | 從記憶體拿指令 |
| ID | 看懂指令、讀暫存器 |
| EX | ALU 計算（或算位址） |
| MEM | 讀寫資料記憶體（只有 load／store 需要） |
| WB | 把結果寫回暫存器 |

三條指令的時序圖（每格一個 cycle）：

| 指令 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| 第 1 條 | IF | ID | EX | MEM | WB | | |
| 第 2 條 | | IF | ID | EX | MEM | WB | |
| 第 3 條 | | | IF | ID | EX | MEM | WB |

$n$ 條指令、$k$ 級：第一條要 $k$ 個 cycle，之後每個 cycle 完成一條，總共 $(k+n-1)$ 個 cycle。**週期由最慢的那一級決定**，因為每一級都要在同一個節拍內做完。

#### Data hazard：下一條要用上一條的結果

```text
add x1, x2, x3     # x1 在第 5 個 cycle（WB）才寫回
sub x4, x1, x5     # 但 sub 在第 4 個 cycle（EX）就要用 x1
```

| 指令 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| add | IF | ID | **EX**（算出 x1） | MEM | WB | |
| sub | | IF | ID | **EX**（要用 x1） | MEM | WB |

add 在第 3 個 cycle 結束時其實已經算出 x1 了，只是還沒寫回。**forwarding** 就是拉一條線，把 EX 算好的結果直接送給下一條指令的 EX，不用等 WB，所以不用停。

**load 不一樣**：load 的資料要到 MEM（第 4 個 cycle）結束才從記憶體拿到。下一條指令在第 4 個 cycle 就要用，資料還沒出來，forwarding 也來不及，**一定要停 1 個 cycle**（插入一個 bubble）。這就是 load-use hazard。

<figure class="fig">
<svg viewBox="0 0 356 274" role="img" aria-label="兩張 pipeline 時序圖。上：add 在第 3 個 cycle 的 EX 算出結果，箭頭直接送到 sub 在第 4 個 cycle 的 EX，不用停。下：lw 的資料在第 4 個 cycle 的 MEM 結束才拿到，add 第 4 個 cycle 停一拍，EX 延到第 5 個 cycle。">
<text x="4" y="12" class="sm">forwarding：EX 算完直接送給下一條的 EX，不用停</text>
<text x="73.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="116.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="159.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="202.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="245.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="288.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<text x="331.5" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<text x="46" y="56.0" text-anchor="end" dominant-baseline="central" class="mono">add</text>
<rect class="box" x="53" y="42" width="41" height="28" rx="3"/>
<text x="73.5" y="56.0" text-anchor="middle" dominant-baseline="central" class="sm">IF</text>
<rect class="box" x="96" y="42" width="41" height="28" rx="3"/>
<text x="116.5" y="56.0" text-anchor="middle" dominant-baseline="central" class="sm">ID</text>
<rect class="fb" x="139" y="42" width="41" height="28" rx="3"/>
<text x="159.5" y="56.0" text-anchor="middle" dominant-baseline="central" class="sm">EX</text>
<rect class="fc" x="182" y="42" width="41" height="28" rx="3"/>
<text x="202.5" y="56.0" text-anchor="middle" dominant-baseline="central" class="sm">MEM</text>
<rect class="box" x="225" y="42" width="41" height="28" rx="3"/>
<text x="245.5" y="56.0" text-anchor="middle" dominant-baseline="central" class="sm">WB</text>
<text x="46" y="108.0" text-anchor="end" dominant-baseline="central" class="mono">sub</text>
<rect class="box" x="96" y="94" width="41" height="28" rx="3"/>
<text x="116.5" y="108.0" text-anchor="middle" dominant-baseline="central" class="sm">IF</text>
<rect class="box" x="139" y="94" width="41" height="28" rx="3"/>
<text x="159.5" y="108.0" text-anchor="middle" dominant-baseline="central" class="sm">ID</text>
<rect class="fb" x="182" y="94" width="41" height="28" rx="3"/>
<text x="202.5" y="108.0" text-anchor="middle" dominant-baseline="central" class="sm">EX</text>
<rect class="fc" x="225" y="94" width="41" height="28" rx="3"/>
<text x="245.5" y="108.0" text-anchor="middle" dominant-baseline="central" class="sm">MEM</text>
<rect class="box" x="268" y="94" width="41" height="28" rx="3"/>
<text x="288.5" y="108.0" text-anchor="middle" dominant-baseline="central" class="sm">WB</text>
<line class="arw-a" x1="165.5" y1="71.0" x2="189.2" y2="87.8"/>
<polygon class="ah-a" points="196.5,93.0 186.3,91.9 192.1,83.7"/>
<text x="4" y="156" class="sm">load-use：資料 MEM 結束才有，下一條要停一拍</text>
<text x="73.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="116.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="159.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="202.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="245.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="288.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<text x="331.5" y="176" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<text x="46" y="200.0" text-anchor="end" dominant-baseline="central" class="mono">lw</text>
<rect class="box" x="53" y="186" width="41" height="28" rx="3"/>
<text x="73.5" y="200.0" text-anchor="middle" dominant-baseline="central" class="sm">IF</text>
<rect class="box" x="96" y="186" width="41" height="28" rx="3"/>
<text x="116.5" y="200.0" text-anchor="middle" dominant-baseline="central" class="sm">ID</text>
<rect class="fb" x="139" y="186" width="41" height="28" rx="3"/>
<text x="159.5" y="200.0" text-anchor="middle" dominant-baseline="central" class="sm">EX</text>
<rect class="fc" x="182" y="186" width="41" height="28" rx="3"/>
<text x="202.5" y="200.0" text-anchor="middle" dominant-baseline="central" class="sm">MEM</text>
<rect class="box" x="225" y="186" width="41" height="28" rx="3"/>
<text x="245.5" y="200.0" text-anchor="middle" dominant-baseline="central" class="sm">WB</text>
<text x="46" y="252.0" text-anchor="end" dominant-baseline="central" class="mono">add</text>
<rect class="box" x="96" y="238" width="41" height="28" rx="3"/>
<text x="116.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">IF</text>
<rect class="box" x="139" y="238" width="41" height="28" rx="3"/>
<text x="159.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">ID</text>
<rect class="ft" x="182" y="238" width="41" height="28" rx="3"/>
<text x="202.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">停</text>
<rect class="fb" x="225" y="238" width="41" height="28" rx="3"/>
<text x="245.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">EX</text>
<rect class="fc" x="268" y="238" width="41" height="28" rx="3"/>
<text x="288.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">MEM</text>
<rect class="box" x="311" y="238" width="41" height="28" rx="3"/>
<text x="331.5" y="252.0" text-anchor="middle" dominant-baseline="central" class="sm">WB</text>
<line class="arw-a" x1="208.5" y1="215.0" x2="232.2" y2="231.8"/>
<polygon class="ah-a" points="239.5,237.0 229.3,235.9 235.1,227.7"/>
</svg>
<figcaption>forwarding 只能把資料往「之後的時間」送：EX→下一個 cycle 的 EX 可以；MEM 結束才有的資料，就得等一拍</figcaption>
</figure>

#### 為什麼 5 級 pipeline 快不到 5 倍？

理想上切成 $k$ 級、每級一樣長，就快 $k$ 倍。實際上有三個原因到不了：

1. **各級不一樣長**：週期要配合最慢的那一級，其他級做完了也只能等。
2. **pipeline 暫存器有延遲**：每一級後面都要存結果，每個 cycle 多一點固定的時間。
3. **hazard 造成 stall**：load-use、branch 預測錯誤都會插 bubble，CPI 不再是 1。

**有 stall 時的 CPI**：$\text{CPI}=1+\text{平均每條指令停幾個 cycle}$。例：30% 是 load，其中 40% 下一條就要用 → $1+0.3\times0.4\times1=1.12$。

!!! key "pipeline 題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 週期時間 | 非 pipeline：各級加總；pipeline：最慢一級（＋ pipeline 暫存器延遲） |
    | 一條指令的延遲 | pipeline：級數 × 週期（會**變長**） |
    | $n$ 條指令的總時間 | $(k+n-1)\times$ 週期，再加 stall |
    | speedup | 非 pipeline 總時間 ÷ pipeline 總時間；指令很多時 ≈ 非 pipeline 週期 ÷ pipeline 週期 |
    | 相依、要不要停 | 畫時序圖：有 forwarding 看 EX 時間，沒有 forwarding 看 WB 和 ID |

!!! read "還不懂？看別人怎麼講"
    - **中文筆記**：〈[pipeline data hazard](https://hackmd.io/@fu_myN6KTla21R5GiHie3w/SJd7n-Rkc)〉：forwarding unit 的判斷條件（EX/MEM、MEM/WB 的 Rd 等於下一條的 Rs／Rt 時就 forward），配 COD 的 datapath 圖。
    - **中文筆記（資工所考生整理）**：[處理器：資料路徑與控制單元](https://saberliou.github.io/PrepareCSEMaster/ComputerOrganization/Chapter04.html)：先看懂單週期 datapath 的元件，pipeline 圖會好讀很多。
    - **影片**：[清大黃婷婷・計算機結構](https://ocw.nthu.edu.tw/courses/13) 第 6 週 Enhancing performance with pipelining。

#### 換你試試

**T-1.** 10 條指令、5 級 pipeline、每級 200 ps。pipeline 和非 pipeline（每條 1000 ps）各要多久？

??? quiz "看答案"
    **pipeline**：第 1 條要走完 5 級（5 個 cycle），之後每個 cycle 多完成 1 條，剩下 9 條再 9 個 cycle：$(5+9)\times200=$ **2800 ps**。

    **非 pipeline**：一條做完才做下一條，$10\times1000=$ **10000 ps**。

    speedup $=10000/2800\approx3.6$，比 5 小，因為填滿 pipeline 的前 4 個 cycle 沒有完整利用；指令越多，越接近 5 倍。

**T-2.** 有 forwarding 時，下面兩組各要停幾個 cycle？(a) `lw x1, 0(x2)` 接 `add x3, x1, x4` (b) `add x1, x2, x3` 接 `add x4, x1, x5`

??? quiz "看答案"
    (a) 1 個（load-use）。(b) 0 個（EX 的結果直接 forward）。

**T-3.** 各級延遲 150、200、300、200、150 ps，pipeline 的週期是多少？為什麼？

??? quiz "看答案"
    300 ps。每一級都要在一個週期內完成，週期只能配合最慢的那一級。

### 4.1 pipeline 的時間計算 {#u4-1}

- single-cycle：週期 $=$ 各級延遲總和
- pipelined：週期 $=$ 最慢一級；$n$ 條指令、$k$ 級的總時間 $=(k+n-1)\times T$

!!! example "113 Q3（18%）：IF 250、ID 150、EX 350、MEM 300、WB 200 ps；alu 45%、beq 10%、lw 25%、sw 20%"
    | 小題 | 非 pipeline | pipeline |
    |---|---|---|
    | 3.1 週期時間 | $250+150+350+300+200=1250$ ps | 350 ps |
    | 3.2 lw、beq 的延遲 | 1250 ps | $5\times350=1750$ ps |
    | 3.3 lw、sw、add、beq 四條總時間 | $4\times1250=5000$ ps | $(5+3)\times350=2800$ ps |

    3.4 使用率：data memory 只有 lw、sw 用到 → $25\%+20\%=45\%$；register 寫入埠只有 alu、lw 用到 → $45\%+25\%=70\%$。

### 4.2 三種 hazard {#u4-2}

**找相依的方法**：每條指令看它**讀**哪些暫存器，往上找最近一條**寫**那個暫存器的指令，就是一個 RAW（read after write）相依。再畫時序圖判斷：

- **有 forwarding**：前一條是 ALU 指令 → 不用停；前一條是 load、而且緊接著用 → 停 1 個 cycle。
- **沒有 forwarding**：讀的那條 ID 要等寫的那條 WB（register file 前半週期寫、後半週期讀的話可以同一個 cycle），差幾格就停幾格。
- **WAR、WAW**（寫在讀之後、寫在寫之後）在 5 級依序執行的 pipeline 不會出問題，只有亂序執行（[8.5](#u8-ooo)）才要處理。

| 種類 | 原因 | 解法 |
|---|---|---|
| structural | 兩條指令同時要用同一個硬體 | 複製硬體（例如分開的 I-cache、D-cache） |
| data | 後面的指令要用前面還沒寫回的結果 | forwarding；load-use 還是要 stall 1 cycle |
| control | branch 結果還沒出來就要 fetch 下一條 | 預測、提早在 ID 決定、delayed branch |

!!! example "115 Q5.1（8 分）：lw R1, 0(R2) 後面緊接 add R3, R1, R4"
    (1) **為什麼有 hazard**：add 在 EX 需要 R1，但 lw 要到 MEM 結束才從記憶體拿到資料。

    (2) **為什麼 forwarding 不夠**：forwarding 只能把資料往**後面的時間**送。lw 的資料在第 4 個 cycle 結束才有，add 的 EX 在第 4 個 cycle 開始就要用，資料不能回到過去。

    (3) **最少 stall 1 個 cycle**，之後從 MEM/WB 暫存器 forward 給 add 的 EX。

!!! example "111 P5（15%）：沒有 forwarding 的 5 級 MIPS，執行 sub \$2 → and、or、add、sw 都用 \$2"
    (1) sub 在第 5 個 cycle 寫回。假設 register file **前半週期寫、後半週期讀**，and 的 ID 最早要在第 5 個 cycle，原本在第 3 個 → **stall 2 個 cycle**。之後 or、add、sw 的 ID 都在第 5 個 cycle 以後，不用再停。（若 register file 不能同週期先寫後讀，就是 3 個 cycle。）

    (2) 最小 ALU：這段程式只用到 sub、and、or、add（sw 的位址計算也是 add）。一個 32 位元 ALU 只要 AND、OR、加法器，減法用「加法器 + 第二運算元取反 + 進位輸入 1」（二補數），再用 mux 依 ALU control 選輸出。

    (3) branch 目標加法器**可以**移到 ID：它只需要 PC+4 和 sign-extend 後的立即值，兩者在 ID 都已經有了。好處是提早算出目標位址，搭配在 ID 做相等比較，misprediction penalty 從 2 降到 1。代價是比較器要的暫存器值可能還沒寫回，需要額外的 forwarding 或 stall。

!!! example "114 Q4（14%）：forwarding 值不值得？原本需要 0.4n 個 NOP、週期 250 ps；加 forwarding 後 0.05n 個 NOP、週期 300 ps"
    4.1：沒 forwarding $1.4n\times250=350n$；有 forwarding $1.05n\times300=315n$。speedup $=\frac{350}{315}\approx1.11$。

    4.2：沒 forwarding 只需 0.075n 個 NOP 的程式：$1.075n\times250=268.75n$。有 forwarding 最好的情況也要 $n\times300=300n$，**不可能更快**。

    4.3：設沒 forwarding 時的 NOP 比例為 $x$，要 $(1+x)\times250>300$（forwarding 最好情況 0 個 NOP），得 $x>0.2$，**至少 20%**。

    這題是 COD 第 4 章的習題原題。

!!! example "106 Q4（15%）：5 級 MIPS pipeline 執行下面 4 行。找出所有資料相依；哪些靠 forwarding 解決？哪些一定要 stall？"
    ```text
    1  add $3, $4, $2
    2  sub $5, $3, $1
    3  lw  $6, 200($3)
    4  add $7, $3, $6
    ```

    **1. 找相依（4 個 RAW）**：

    | 相依 | 暫存器 | 說明 |
    |---|---|---|
    | 1 → 2 | \$3 | 2 讀 \$3，最近寫它的是 1 |
    | 1 → 3 | \$3 | 3 用 \$3 當位址的基底 |
    | 1 → 4 | \$3 | 4 也讀 \$3 |
    | 3 → 4 | \$6 | 4 讀 lw 載入的 \$6 |

    **2. 哪些是 hazard、怎麼解決**：

    | 相依 | 結果 | 理由 |
    |---|---|---|
    | 1 → 2 | forwarding（EX/MEM → EX） | 緊接著用，ALU 的結果在 EX 結束就有 |
    | 1 → 3 | forwarding（MEM/WB → EX） | 隔一條，從下一級的暫存器送過去 |
    | 1 → 4 | 不是 hazard | 4 在第 5 個 cycle 的 ID 讀 \$3，1 剛好在第 5 個 cycle 的 WB 寫入（前半寫、後半讀） |
    | 3 → 4 | **stall 1 個 cycle**，再 forwarding | load-use：\$6 要到 lw 的 MEM 結束才有 |

    **3. 總共**：4 條指令 ＋ 填滿 pipeline 的 4 個 cycle ＋ 1 個 stall ＝ **9 個 cycle**。我用一個小模擬器跑過，結果一樣。

!!! example "103 Q7（8%）：5 級 pipeline 執行 `lw $1,40($6)`、`add $6,$2,$2`、`sw $6,50($1)`。(a) 指出相依和種類 (b) 沒有 forwarding 時，插入 NOP 消除 hazard"
    **(a) 三個相依**：

    | 相依 | 種類 | 說明 |
    |---|---|---|
    | lw → sw | RAW（\$1） | sw 用 \$1 當位址基底 |
    | add → sw | RAW（\$6） | sw 要存的資料是 \$6 |
    | lw → add | WAR（\$6） | lw 先讀 \$6、add 後寫 \$6；依序執行的 pipeline 不會出錯 |

    **(b) 插 2 個 NOP**（假設 register file 前半週期寫、後半週期讀）：

    | 指令 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
    |---|---|---|---|---|---|---|---|---|---|
    | lw | IF | ID | EX | MEM | WB | | | | |
    | add | | IF | ID | EX | MEM | **WB** | | | |
    | nop | | | IF | ID | EX | MEM | WB | | |
    | nop | | | | IF | ID | EX | MEM | WB | |
    | sw | | | | | IF | **ID** | EX | MEM | WB |

    sw 要在 ID 讀到 add 寫回的 \$6：add 在第 6 個 cycle WB，所以 sw 的 ID 最早在第 6 個 cycle，要往後推 2 格。lw 的 \$1 在第 5 個 cycle 就寫回了，同時也滿足。若 register file 不能同一個 cycle 先寫後讀，就要 **3 個 NOP**。答案寫清楚你的假設。

### 4.3 單週期與多週期 datapath {#u4-dp}

pipeline 之前的兩種 CPU 做法。100、101、102、103、106 年都考過（每次 14–20%）：算每條指令要多久、時脈週期多長、CPI 多少，或填控制訊號。這一節也是看懂 pipeline 五個階段的基礎。

#### 觀念：一條指令會經過哪些元件

datapath 是 CPU 裡資料走的路線，主要元件：

| 元件 | 做什麼 |
|---|---|
| instruction memory（I-Mem） | 用 PC 讀出這條指令 |
| register file（Reg） | 讀兩個暫存器、寫一個暫存器 |
| ALU | 算數、比大小、算記憶體位址 |
| data memory（D-Mem） | lw 讀資料、sw 寫資料 |
| adder | 算 PC＋4、算 branch 的目標位址 |
| mux（多工器） | 從兩個來源選一個，由控制訊號決定 |
| sign-extend | 把 16 位元的立即值擴成 32 位元 |

**每種指令經過的元件不同**，所以需要的時間也不同。用 100 Q4 的數字（記憶體 200 ps、ALU 100 ps、暫存器讀或寫 50 ps）：

| 指令 | 經過的元件（照順序） | 時間 |
|---|---|---|
| R 型（add、sub、and、or、slt） | I-Mem → 讀 Reg → ALU → 寫 Reg | 200＋50＋100＋50 ＝ 400 ps |
| lw | I-Mem → 讀 Reg → ALU 算位址 → **讀 D-Mem** → 寫 Reg | 200＋50＋100＋200＋50 ＝ **600 ps** |
| sw | I-Mem → 讀 Reg → ALU 算位址 → **寫 D-Mem** | 200＋50＋100＋200 ＝ 550 ps |
| beq | I-Mem → 讀 Reg → ALU 比較 | 200＋50＋100 ＝ 350 ps |
| j | I-Mem（接著改 PC） | 200 ps |

lw 用到最多元件，所以最慢。算 PC＋4 和 branch 目標的 adder 跟這些**同時**進行，通常不在最長的路徑上。

#### 單週期（single-cycle）

每條指令都在 **1 個 cycle** 內做完，所以 **CPI ＝ 1**。但時脈週期要能讓最慢的指令做完：**週期 ＝ 最慢的指令（通常是 lw）**。

像餐廳規定每道菜都給一樣長的時間，只好照最慢的那道訂。大部分指令比 lw 快，卻都要等 lw 那麼久，這就是單週期的浪費。

#### 多週期（multicycle）

把指令切成幾個步驟（IF、ID、EX、MEM、WB），**每個步驟 1 個 cycle**，週期 ＝ **最慢的那一步**（通常是記憶體）。每種指令只做自己需要的步驟：

| 指令 | 步驟 | cycle 數 |
|---|---|---|
| lw | IF、ID、EX、MEM、WB | 5 |
| sw | IF、ID、EX、MEM | 4 |
| R 型 | IF、ID、EX、WB | 4 |
| beq、j | IF、ID、EX | 3 |

- **CPI ＝ 每種指令的 cycle 數 × 比例，加起來**（加權平均）。
- **每條指令平均時間 ＝ CPI × 週期**。
- 多週期一次只做一條指令；pipeline（[4.0](#u4-0)）讓好幾條指令的不同步驟同時進行，所以 CPI 接近 1、週期又短。

**多週期不一定比單週期快**：步驟的時間不平均時（記憶體 200 ps、暫存器 50 ps），短的步驟也要佔一整個 200 ps 的 cycle，見下面的 100 Q4。

#### 控制訊號：每條指令要把開關撥到哪

| 訊號 | 是 1 的時候 | 是 0 的時候 |
|---|---|---|
| RegDst | 寫入的暫存器是 rd（R 型） | 寫入的暫存器是 rt（lw） |
| ALUSrc | ALU 的第二個輸入用**立即值**（lw、sw 算位址） | 用暫存器（R 型、beq） |
| MemtoReg | 寫回暫存器的值來自**記憶體**（lw） | 來自 ALU（R 型） |
| RegWrite | 要寫暫存器（R 型、lw） | 不寫（sw、beq） |
| MemRead | 要讀記憶體（lw） | 不讀 |
| MemWrite | 要寫記憶體（sw） | 不寫 |
| Branch | 這是 beq；ALU 的 Zero 也是 1 時 PC 就跳 | 不是 branch |

| 指令 | RegDst | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | ALUOp |
|---|---|---|---|---|---|---|---|---|
| R 型 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 10 |
| lw | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 00 |
| sw | X | 1 | X | 0 | 0 | 1 | 0 | 00 |
| beq | X | 0 | X | 0 | 0 | 0 | 1 | 01 |

**X（don't care）**：sw、beq 不寫暫存器，所以「寫哪一個暫存器」（RegDst）、「寫什麼值」（MemtoReg）是什麼都沒關係。但 **RegWrite、MemWrite 不能是 X**：不寫的時候一定要是 0，不然會把暫存器或記憶體亂改。

**記法：問三個問題**

1. ALU 的第二個輸入是立即值嗎？（ALUSrc）
2. 要寫暫存器嗎？寫的值從哪裡來、寫到哪一個？（RegWrite、MemtoReg、RegDst）
3. 要讀或寫記憶體嗎？（MemRead、MemWrite）

#### 算時間的兩種題目寫法

- **題目給「register file（read or write）」的時間**：讀和寫都要算（106 Q6、102 Q4）。
- **題目給每個元件的延遲（含 mux）**：沿著最長的路徑加起來；寫回暫存器在 clock edge 完成，不另外加時間（COD 解答的算法，103 Q5）。

!!! example "106 Q6（20%）：單週期 datapath，記憶體 2 ns、ALU 和 adder 2 ns、register file（讀或寫）1 ns，mux 等其他元件不算時間。add、lw、sw、beq 各需要多少時間？"
    | 指令 | 經過的元件 | 時間 |
    |---|---|---|
    | add | I-Mem 2 ＋ 讀 Reg 1 ＋ ALU 2 ＋ 寫 Reg 1 | **6 ns** |
    | lw | I-Mem 2 ＋ 讀 Reg 1 ＋ ALU 2 ＋ 讀 D-Mem 2 ＋ 寫 Reg 1 | **8 ns** |
    | sw | I-Mem 2 ＋ 讀 Reg 1 ＋ ALU 2 ＋ 寫 D-Mem 2 | **7 ns** |
    | beq | I-Mem 2 ＋ 讀 Reg 1 ＋ ALU 比較 2 | **5 ns** |

    **為什麼 beq 不加算目標位址的 adder**：目標位址是 PC＋4 加上 sign-extend、左移兩位的立即值，這條路（I-Mem 2 ＋ adder 2 ＝ 4 ns）跟「讀暫存器＋ALU 比較」（5 ns）同時進行，比較長的是後者。

    這台單週期 CPU 的時脈週期要 **8 ns**（照最慢的 lw）。

!!! example "102 Q4（15%）：記憶體 2 ns、ALU 2 ns、register file（讀或寫）1 ns；單週期與五級 pipeline"
    - **4.1 各類指令的時間**：lw **8 ns**、sw **7 ns**、R 型（sub、and、or、slt）**6 ns**、beq **5 ns**（同 106 Q6）。
    - **4.2 時脈週期**：單週期 ＝ 最慢的 lw ＝ **8 ns**；pipeline ＝ 最慢的一級 ＝ **2 ns**（記憶體或 ALU）。
    - **4.3 100 條 lw，每條都用到前一條載入的值**：單週期 CPI ＝ **1**。pipeline 有 forwarding 和 hazard detection，但 lw 後面馬上用到載入的值是 load-use hazard，還是要停 1 個 cycle（[4.2](#u4-2)），所以每條平均 2 個 cycle，**CPI ≈ 2**（精確：$5+99\times2=203$ 個 cycle，$203/100=2.03$）。
    - **比一比**：單週期 $100\times8=800$ ns；pipeline $203\times2=406$ ns，還是快將近一倍。

!!! example "100 Q4（20%）：比較單週期、多週期、五級 pipeline"
    **條件**：指令比例 lw 25%、sw 10%、branch 11%、jump 2%、ALU 52%；記憶體 200 ps、ALU 與 adder 100 ps、register file 50 ps。多週期：lw 5、sw 4、ALU 4、branch 3、jump 3 個 cycle。pipeline：一半的 lw 下一條就用到結果（停 1 個 cycle）、branch 猜錯延遲 1 個 cycle、四分之一的 branch 猜錯、jump 一律多 1 個 cycle（平均 2 個 cycle）。

    - **4.1 週期**：單週期 ＝ lw ＝ $200+50+100+200+50=$ **600 ps**；多週期、pipeline ＝ 最慢的一步（記憶體）＝ **200 ps**。
    - **4.2 CPI**：
        - 單週期 **1**。
        - 多週期 $0.25\times5+0.10\times4+0.52\times4+0.11\times3+0.02\times3=1.25+0.40+2.08+0.33+0.06=$ **4.12**。
        - pipeline：lw 平均 $1+\frac12\times1=1.5$、sw 1、ALU 1、branch $1+\frac14\times1=1.25$、jump 2，加權：$0.25\times1.5+0.10\times1+0.52\times1+0.11\times1.25+0.02\times2=0.375+0.10+0.52+0.1375+0.04=$ **1.1725**。
    - **4.3 每條指令平均時間**：單週期 **600 ps**；多週期 $4.12\times200=$ **824 ps**（比單週期還慢）；pipeline $1.1725\times200\approx$ **235 ps**。
    - **4.4 把一級拆成兩級**：最慢的是 IF 和 MEM（都是 200 ps）。**兩個都要拆**成 100 ps，週期才會降到 ALU 的 **100 ps**；只拆一個，另一個還是 200 ps，週期不變。

    **為什麼多週期反而比較慢**：步驟長短差很多。讀暫存器只要 50 ps，卻佔一整個 200 ps 的 cycle，浪費掉的時間比單週期還多。

!!! example "106 Q3（20%）：多週期 CPU 的三種設計"
    **條件**：5-cycle（IF-ID-EX-MEM-WB）4.8 GHz，load 5、store 和 R 型 4、branch 和 jump 3 個 cycle；6-cycle 把 MEM 拆成 MEM1、MEM2，5.6 GHz；7-cycle 再把 IF 拆成 IF1、IF2，6.4 GHz。指令比例 load 26%、store 10%、R 型 49%、branch/jump 15%。

    **每種指令要幾個 cycle**：R 型和 branch/jump 不用 MEM，拆 MEM 對它們沒影響；拆 IF 時每一種都多 1。

    | 設計 | load | store | R 型 | branch/jump | CPI |
    |---|---|---|---|---|---|
    | 5-cycle | 5 | 4 | 4 | 3 | **4.11** |
    | 6-cycle | 6 | 5 | 4 | 3 | 4.11＋0.26＋0.10 ＝ **4.47** |
    | 7-cycle | 7 | 6 | 5 | 4 | 4.47＋1 ＝ **5.47** |

    5-cycle 的 CPI：$0.26\times5+0.10\times4+0.49\times4+0.15\times3=1.30+0.40+1.96+0.45=4.11$。

    **每條指令平均時間 ＝ CPI ÷ 時脈頻率**。不能用計算機時，用**交叉相乘**比大小：

    - **3.1 6-cycle 比 5-cycle 值得嗎（值得）**：比 $\frac{4.11}{4.8}$ 和 $\frac{4.47}{5.6}$，交叉相乘 $4.11\times5.6=23.016$、$4.47\times4.8=21.456$。6-cycle 的時間比較短，快約 7%（0.798 ns 對 0.856 ns）。
    - **3.2 7-cycle 比 6-cycle 值得嗎（不值得）**：比 $\frac{4.47}{5.6}$ 和 $\frac{5.47}{6.4}$，$4.47\times6.4=28.608$、$5.47\times5.6=30.632$。7-cycle 每條指令都多 1 個 cycle，時脈只快 $\frac{6.4}{5.6}\approx1.14$ 倍，CPI 卻多了 $\frac{5.47}{4.47}\approx1.22$ 倍，反而變慢（0.855 ns）。

!!! example "103 Q5（14%）：元件延遲 I-Mem 200、Add 70、Mux 20、ALU 90、Regs 90、D-Mem 250、Sign-Extend 15、Shift-Left-2 10（ps）"
    這組延遲出自 COD 第 4 版第 4 章的習題。沿著最長的路徑把延遲加起來：

    - **(a) 只有 ALU 指令（420 ps）**：I-Mem → Regs → Mux（選 ALU 的第二個輸入）→ ALU → Mux（選寫回的值）＝ $200+90+20+90+20$。另一條 PC＋4 的路（Add 70、Mux 20）短很多。
    - **(b) 只有 lw（670 ps）**：I-Mem → Regs → Mux → ALU → D-Mem → Mux ＝ $200+90+20+90+250+20$。立即值走 sign-extend（15），跟 Regs（90）同時進行，取比較慢的 Regs。
    - **(c) 要支援 ALU、branch、lw、sw（670 ps）**：最長的還是 lw。sw 不用最後一個 Mux（650 ps），beq 不用 D-Mem。

    **假設**：寫回暫存器在 clock edge 完成，不另外加 Regs 的時間（COD 解答的算法）。如果把寫回也算 90 ps，三題各加 90，寫出你的假設就好。

!!! example "101 Q5（20%）：填 lw 和 beq 的控制訊號（0、1 或 X）"
    | 指令 | ALUSrc | MemtoReg | RegWrite | MemWrite | RegDst |
    |---|---|---|---|---|---|
    | lw | **1** | **1** | **1** | **0** | **0** |
    | beq | **0** | **X** | **0** | **0** | **X** |

    - **lw**：位址 ＝ 暫存器 ＋ 立即值，ALU 的第二個輸入是立即值（ALUSrc＝1）；從記憶體讀出來的值寫回暫存器（MemtoReg＝1、RegWrite＝1）；寫到 rt（RegDst＝0）；不寫記憶體（MemWrite＝0）。
    - **beq**：比較兩個暫存器，第二個輸入是暫存器（ALUSrc＝0）；不寫暫存器也不寫記憶體（RegWrite＝0、MemWrite＝0）；既然不寫暫存器，寫哪個、寫什麼都不重要（RegDst、MemtoReg 是 X）。

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 單週期 CPU 的時脈週期由什麼決定？

1. 最快的指令
2. 最慢的指令（通常是 lw）
3. 所有指令的平均
4. 最慢的元件（通常是記憶體）

??? quiz "看解析"
    **B**。每條指令都要在一個 cycle 內做完，週期就得夠最慢的指令用。D 是**多週期和 pipeline** 的週期：它們每個 cycle 只做一步，週期由最慢的一步（元件）決定。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** sw 的 RegDst 為什麼可以是 X？

1. sw 不寫暫存器，選哪一個暫存器當寫入目標都不會有影響
2. sw 一定寫到 rt
3. sw 一定寫到 rd
4. RegDst 只有 beq 會用到

??? quiz "看解析"
    **A**。RegDst 只決定「寫到哪一個暫存器」。sw 的 RegWrite 是 0，根本不寫暫存器，所以 RegDst 是什麼都一樣。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** sw 的 RegWrite 為什麼**不能**是 X？

1. 因為 sw 要寫暫存器
2. 因為 X 只能用在 mux 上
3. 因為不寫的時候一定要是 0，否則可能把垃圾值寫進暫存器
4. 可以是 X

??? quiz "看解析"
    **C**。RegWrite 是「要不要寫」。如果是 X，硬體可能當成 1，就會把某個值寫進某個暫存器，破壞資料。控制「要不要動狀態」的訊號（RegWrite、MemWrite、MemRead、Branch）都不能是 X。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 多週期 CPU：lw 佔 20%、要 5 個 cycle，其他指令佔 80%、各要 4 個 cycle。CPI 是？

1. 4
2. 4.5
3. 5
4. 4.2

??? quiz "看解析"
    **D**。加權平均：$0.2\times5+0.8\times4=1+3.2=4.2$。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** lw 的 ALUSrc 和 MemtoReg 各是多少？

1. 0、0
2. 1、1
3. 1、0
4. 0、1

??? quiz "看解析"
    **B**。lw 的位址 ＝ 暫存器 ＋ 立即值，ALU 第二個輸入用立即值（ALUSrc＝1）；寫回暫存器的是從記憶體讀出來的值（MemtoReg＝1）。R 型剛好兩個都是 0。

</div>

**W-1.** 100 Q4 裡，為什麼多週期（824 ps）比單週期（600 ps）還慢？什麼情況下多週期才划算？

??? quiz "看參考答案"
    多週期的每個 cycle 長度是最慢的一步（記憶體 200 ps），但讀、寫暫存器只要 50 ps，也得佔一整個 200 ps 的 cycle，浪費很多時間。加上大部分指令要 4 個 cycle（800 ps），平均起來比單週期還久。

    多週期要划算，各步驟的時間要**差不多長**，而且各指令需要的步驟數要**差很多**（例如有很慢的乘除法指令，單週期得把週期拉到乘除法那麼長，多週期只讓乘除法多跑幾個 cycle）。

### 4.4 觀念小考 {#u4-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 把處理器改成 5 級 pipeline 之後，下面哪一句對？

1. 每一條指令從開始到結束的時間變短了
2. 時脈不變，只是一次做 5 條
3. 每個 cycle 可以完成一條指令，吞吐量變高；單一指令的延遲沒有變短
4. 一定快 5 倍

??? quiz "看解析"
    **C**。pipeline 讓好幾條指令重疊執行，每個 cycle 都有一條完成；但一條指令還是要走完 5 級，延遲甚至因為 pipeline 暫存器和最慢那級而變長一點。D 錯，各級不平均和 hazard 都會讓它不到 5 倍。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 各級延遲 200、150、300、250、100 ps，pipeline 的週期最少是多少？

1. 200 ps
2. 300 ps
3. 1000 ps
4. 250 ps

??? quiz "看解析"
    **B. 300 ps**。每一級都要在同一個節拍內做完，只能配合最慢的那一級。C 是不切 pipeline（single-cycle）的週期。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 有 forwarding 的 5 級 pipeline，下面哪一組**一定**要 stall？

1. `add x1,x2,x3` 接 `sub x4,x1,x5`
2. `add x1,x2,x3` 接 `sw x1,0(x6)`
3. `sub x1,x2,x3` 接一條無關指令，再接 `add x4,x1,x1`
4. `lw x1,0(x2)` 接 `add x3,x1,x4`

??? quiz "看解析"
    **D**。load-use：lw 的資料要到 MEM 結束才有，下一條的 EX 已經開始了，只能停一拍。A、B、C 前一條都是 ALU 指令，EX 結束就有結果，forward 過去就好。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 30% 的指令是 load，其中 40% 下一條指令就要用載入的值（有 forwarding，其他都不用停）。CPI 是多少？

1. 1.12
2. 1.3
3. 1.4
4. 1.7

??? quiz "看解析"
    **A. 1.12**。每條 load-use 停 1 個 cycle：$1+0.3\times0.4\times1=1.12$。B 是把所有 load 都算成要停。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** IF 要讀指令、MEM 要讀資料，如果只有一個記憶體，同一個 cycle 兩個都要用，會造成哪一種 hazard？怎麼解決？

1. data hazard；用 forwarding
2. structural hazard；把指令和資料的記憶體（cache）分開
3. control hazard；用分支預測
4. 不會有 hazard

??? quiz "看解析"
    **B**。兩條指令同時要用同一個硬體是 structural hazard。分成 I-cache 和 D-cache，兩邊就可以同時存取。

</div>

<div markdown="1">

**W-1.** 有 forwarding 的 5 級 pipeline 執行下面 4 行，找出所有 RAW 相依，哪裡要 stall？總共幾個 cycle？

```text
lw  $2, 0($1)
add $4, $2, $3
sub $5, $4, $2
sw  $5, 4($1)
```

</div>

??? quiz "看參考答案"
    | 相依 | 暫存器 | 處理 |
    |---|---|---|
    | lw → add | \$2 | **load-use，stall 1 個 cycle**，再從 MEM/WB forward |
    | lw → sub | \$2 | 停過一拍之後，從 register file 或 forwarding 拿到，不用再停 |
    | add → sub | \$4 | forwarding（EX/MEM → EX） |
    | sub → sw | \$5 | forwarding |

    總共 $5+3+1=$ **9 個 cycle**（4 條指令、填滿 4 個 cycle、1 個 stall）。

**W-2.** 5 級延遲 300、200、250、200、250 ps，每級後面的 pipeline 暫存器多 20 ps。非 pipeline 和 pipeline 的週期各是多少？指令很多時，speedup 大約多少？為什麼不是 5？

??? quiz "看參考答案"
    - **非 pipeline 週期（1200 ps）**：$300+200+250+200+250$。
    - **pipeline 週期（320 ps）**：最慢一級 300 ＋ 暫存器 20。
    - **speedup（約 3.75）**：$1200\div320=3.75$。

    不是 5 倍：各級不平均（被 300 ps 那級拖住），加上每級多了 20 ps 的暫存器延遲。

### 4.5 換數字練習 {#u4-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：pipeline 的 cycle 數與 speedup

**做法**：$k$ 級、$n$ 條：$k+n-1$ 個 cycle 再加 stall；週期是最慢一級（＋暫存器）。

**P-1.** 5 級 pipeline 執行 100 條指令，沒有任何 stall，要幾個 cycle？

??? quiz "看完整解答"
    - **第一條要填滿 pipeline（5 cycle）**，之後每個 cycle 完成一條。
    - **答案**：$5+(100-1)=$ **104 cycle**（$k+n-1$）。


**P-2.** 5 級延遲 200、150、250、200、150 ps（忽略 pipeline 暫存器）。執行 1000 條指令，非 pipeline 和 pipeline 各要多久？speedup？

??? quiz "看完整解答"
    - **非 pipeline（950 ns）**：每條 $200+150+250+200+150=950$ ps，$1000\times950$ ps。
    - **pipeline（251 ns）**：週期 ＝ 最慢一級 250 ps，$(5+999)\times250$ ps ＝ 251000 ps。
    - **speedup**：$950\div251\approx$ **3.78**，不到 5 倍：各級不平均。


**P-3.** 有 forwarding 的 5 級 pipeline 執行 1000 條指令，其中 20% 是 load，一半的 load 下一條就用到載入的值（其他沒有 stall）。總共幾個 cycle？

??? quiz "看完整解答"
    - **load-use 的次數（100）**：$1000\times0.2\times0.5$，每次 stall 1 cycle。
    - **總 cycle**：$1000+4+100=$ **1104**。


**P-4.** 25% 的指令是 load，其中 40% 下一條就要用（有 forwarding，其他不停）。CPI？

??? quiz "看完整解答"
    - **每條平均多停（0.1）**：$0.25\times0.4\times1$。
    - **CPI**：$1+0.1=$ **1.1**。


**P-5.** 4 級 pipeline 執行 50 條指令，沒有 stall，要幾個 cycle？

??? quiz "看完整解答"
    - **答案**：$4+50-1=$ **53 cycle**。


**P-6.** 4 級各 300 ps，每級後面的 pipeline 暫存器多 20 ps。單一指令的延遲、和大量指令時的 speedup 各是多少？

??? quiz "看完整解答"
    - **週期（320 ps）**：$300+20$。
    - **單一指令延遲（1280 ps）**：$4\times320$，比不切 pipeline 的 1200 ps 還**長**。
    - **大量指令的 speedup**：$1200\div320=$ **3.75**。


### 4.6 考古題變化題 {#u4-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 113 Q3・換數字・延伸）IF 200、ID 100、EX 250、MEM 300、WB 150 ps；指令比例 alu 50%、beq 15%、lw 20%、sw 15%。(1) 非 pipeline 和 pipeline 的週期時間 (2) 一條 lw 的延遲 (3) 連續 5 條指令的總時間 (4) data memory、register 寫入埠的使用率 (5) 把 MEM 拆成兩級（各 150 ps）後，(1)–(3) 變成多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；(5) 多問「拆最慢的一級」的效果。
    - **(1)**：非 pipeline $=200+100+250+300+150=$ **1000 ps**；pipeline ＝ 最慢的一級 ＝ **300 ps**。
    - **(2)**：非 pipeline 1000 ps；pipeline $5\times300=$ **1500 ps**（單一指令反而變慢）。
    - **(3)**：非 pipeline $5\times1000=5000$ ps；pipeline $(5+4)\times300=$ **2700 ps**。
    - **(4)**：data memory 只有 lw、sw 用 → $20\%+15\%=$ **35%**；register 寫入只有 alu、lw → $50\%+20\%=$ **70%**。
    - **(5)**：最慢的一級變成 EX 的 250 ps，週期 **250 ps**；lw 延遲 $6\times250=1500$ ps（不變）；5 條指令 $(6+4)\times250=$ **2500 ps**。級數多了，填滿 pipeline 要多一個週期，但週期變短，總時間還是變快。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 115 Q5.1・改條件）`lw $t1, 0($t2)` 後面隔了一條不相干的指令，才是用到 \$t1 的 `add $t6, $t1, $t7`（中間是 `add $t3, $t4, $t5`）。(1) 有 forwarding 時要停幾個 cycle？(2) 沒有 forwarding 時呢？（register file 前半週期寫、後半週期讀）

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 lw 後面**緊接著**就用，有 forwarding 也要停 1 個 cycle；這題中間隔了一條，時間就來得及。
    - **時間軸**：lw 是第 1 條（IF 1、ID 2、EX 3、MEM 4、WB 5），用到 \$t1 的 add 是第 3 條（IF 3、ID 4、EX 5）。
    - **(1) 有 forwarding**：lw 的資料在第 4 個 cycle（MEM）結束時拿到；第 3 條的 EX 在第 5 個 cycle，可以從 MEM/WB 暫存器 forward 過來，**停 0 個 cycle**。
    - **(2) 沒有 forwarding**：只能等 lw 在第 5 個 cycle 寫回暫存器，第 3 條最早在第 5 個 cycle 的 ID 讀到（後半週期讀），原本 ID 在第 4 個 cycle，**停 1 個 cycle**。

    我寫了一個五級 pipeline 的排程程式驗算過，答案一樣。


**考古變化 3.**（改自 111 P5・改條件）沒有 forwarding 的五級 MIPS 執行：`add $1,$2,$3`、`or $5,$6,$7`、`and $8,$1,$9`、`sub $10,$1,$11`、`sw $1,0($12)`。(1) 要停幾個 cycle？（register file 前半週期寫、後半週期讀）(2) 如果 register file 不能同一個週期先寫後讀呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題第一個用到結果的指令緊接在後面；這題中間隔了一條 or，停的 cycle 會少一個。
    - **時間軸**：add 在第 5 個 cycle 寫回 \$1。and 是第 3 條，原本 ID 在第 4 個 cycle。
    - **(1)**：and 的 ID 最早在第 5 個 cycle（後半週期讀到新值），**停 1 個 cycle**。之後 sub、sw 的 ID 都在第 6 個 cycle 以後，不用再停。
    - **(2)**：要等到第 6 個 cycle 才能讀，**停 2 個 cycle**。

    我寫了一個五級 pipeline 的排程程式驗算過，答案一樣。


**考古變化 4.**（改自 114 Q4・換數字）沒有 forwarding 時需要 $0.3n$ 個 NOP、週期 200 ps；加了 forwarding 後只要 $0.08n$ 個 NOP，但週期變成 230 ps。(1) 加 forwarding 快幾倍？(2) 沒有 forwarding 時的 NOP 比例至少要多少，加 forwarding 才可能划算？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，兩小題的想法一樣。
    - **(1)**：沒 forwarding $1.3n\times200=260n$ ps；有 forwarding $1.08n\times230=248.4n$ ps。speedup $=\frac{260}{248.4}\approx$ **1.05**。
    - **(2)**：forwarding 最好的情況是 0 個 NOP、$230n$ ps。設沒 forwarding 時 NOP 比例是 $x$，要 $(1+x)\times200>230$，得 $x>$ **15%**。比這個少的程式，加 forwarding 反而變慢（週期變長的代價比較大）。

    我用程式重算過每一步，答案一樣。


<div markdown="1">

**考古變化 5.**（改自 106 Q4・換程式）五級 MIPS pipeline 執行下面 4 行。找出所有 RAW 相依；(1) 有 forwarding 時要停幾個 cycle？(2) 沒有 forwarding 時呢？（register file 前半週期寫、後半週期讀）

```text
1  lw  $2, 0($1)
2  add $3, $2, $4
3  sub $5, $3, $2
4  sw  $5, 8($3)
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：程式換了，第一行就是 lw，會遇到 load-use。
    - **RAW 相依（5 個）**：1→2（\$2）、1→3（\$2）、2→3（\$3）、2→4（\$3）、3→4（\$5）。
    - **(1) 有 forwarding**：
        - 1→2：lw 後面緊接著用，資料要到 MEM 結束才有，**停 1 個 cycle**，再從 MEM/WB forward。
        - 1→3：停過之後隔了兩條，從暫存器或 forwarding 都來得及。
        - 2→3、3→4：從 EX/MEM forward；2→4：從 MEM/WB forward。都不用停。
        - 合計 **1 個 cycle**。
    - **(2) 沒有 forwarding**：每一條都要等前一條寫回，第 2、3、4 條各停 2 個 cycle，合計 **6 個 cycle**（第 2 條等 lw 在第 5 個 cycle 寫回；第 3 條等第 2 條在第 8 個 cycle 寫回；第 4 條等第 3 條在第 11 個 cycle 寫回）。

    我寫了一個五級 pipeline 的排程程式驗算過，答案一樣。


**考古變化 6.**（改自 103 Q7・換程式）`add $1,$2,$3`、`lw $4,0($1)`、`sw $4,4($1)`。(a) 指出所有相依和種類 (b) 沒有 forwarding 時，插入 NOP 消除 hazard（register file 前半週期寫、後半週期讀）

??? quiz "看完整解答"
    - **跟原題差在哪**：程式換了，這次三個相依都是 RAW，NOP 要插兩個地方。
    - **(a)**：add → lw（\$1，位址基底）、add → sw（\$1，位址基底）、lw → sw（\$4，要存的資料），**都是 RAW**。
    - **(b)**：lw 要等 add 在第 5 個 cycle 寫回，ID 從第 3 個 cycle 延到第 5 個，插 2 個 NOP；sw 要等 lw 寫回（插完 NOP 後 lw 在第 8 個 cycle 寫回），再插 2 個 NOP。一共 **4 個 NOP**：
        ```text
        add $1, $2, $3
        nop
        nop
        lw  $4, 0($1)
        nop
        nop
        sw  $4, 4($1)
        ```

    我寫了一個五級 pipeline 的排程程式驗算過，答案一樣。


**考古變化 7.**（改自 106 Q6、102 Q4・換數字）單週期 datapath：記憶體 3 ns、ALU 和 adder 2 ns、register file（讀或寫）1 ns，其他元件不算時間。(1) add、lw、sw、beq 各需要多少時間？(2) 單週期和五級 pipeline 的時脈週期 (3) 100 條 lw、每條都用到前一條載入的值（有 forwarding），兩種各要多久？

??? quiz "看完整解答"
    - **跟原題差在哪**：記憶體變慢了（3 ns），pipeline 的週期要跟著記憶體走。
    - **(1)**：add $3+1+2+1=$ **7 ns**；lw $3+1+2+3+1=$ **10 ns**；sw $3+1+2+3=$ **9 ns**；beq $3+1+2=$ **6 ns**（算目標位址的路是 $3+2=5$ ns，同時進行，比較短）。
    - **(2)**：單週期 ＝ 最慢的 lw ＝ **10 ns**；pipeline ＝ 最慢的一級（記憶體）＝ **3 ns**。
    - **(3)**：單週期 $100\times10=$ **1000 ns**。pipeline 每條 lw 都是 load-use，停 1 個 cycle：$5+99\times2=203$ 個 cycle，$203\times3=$ **609 ns**。

    我用程式重算過每一步，答案一樣。


**考古變化 8.**（改自 100 Q4・換數字）指令比例 lw 20%、sw 10%、branch 15%、jump 5%、ALU 50%；記憶體 250 ps、ALU 與 adder 150 ps、register file 50 ps。多週期：lw 5、sw 4、ALU 4、branch 3、jump 3 個 cycle。pipeline：一半的 lw 下一條就用到結果（停 1 個 cycle）、四分之一的 branch 猜錯（延遲 1 個 cycle）、jump 一律延遲 1 個 cycle。比較單週期、多週期、pipeline 每條指令的平均時間。

??? quiz "看完整解答"
    - **跟原題差在哪**：比例和元件延遲換了，三種設計的排名一樣，但差距不同。
    - **週期**：單週期 ＝ lw ＝ $250+50+150+250+50=$ **750 ps**；多週期、pipeline ＝ 最慢的一步（記憶體）＝ **250 ps**。
    - **CPI**：
        - 單週期 1。
        - 多週期 $0.2\times5+0.1\times4+0.5\times4+0.15\times3+0.05\times3=1.0+0.4+2.0+0.45+0.15=$ **4.0**。
        - pipeline：lw $1+\frac12=1.5$、branch $1+\frac14=1.25$、jump 2，其他 1：$0.3+0.1+0.5+0.1875+0.1=$ **1.1875**。
    - **每條指令平均時間**：單週期 **750 ps**；多週期 $4.0\times250=$ **1000 ps**（比單週期還慢）；pipeline $1.1875\times250\approx$ **297 ps**。

    我用程式重算過每一步，答案一樣。


**考古變化 9.**（改自 103 Q5・換數字）元件延遲：I-Mem 250、Add 80、Mux 25、ALU 120、Regs 100、D-Mem 300、Sign-Extend 20、Shift-Left-2 10（ps）。(a) 只有 ALU 指令 (b) 只有 lw (c) 要支援 ALU、branch、lw、sw 時，時脈週期最短是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：延遲換了，路徑一樣（寫回暫存器在 clock edge 完成，不另外加 Regs 的時間）。
    - **(a)**：I-Mem → Regs → Mux → ALU → Mux ＝ $250+100+25+120+25=$ **520 ps**。PC＋4 那條路（$80+25$）短很多。
    - **(b)**：I-Mem → Regs → Mux → ALU → D-Mem → Mux ＝ $250+100+25+120+300+25=$ **820 ps**。立即值走 Sign-Extend（20），跟 Regs（100）同時進行，取比較慢的。
    - **(c)**：最長的還是 lw，**820 ps**。

    我用程式重算過每一步，答案一樣。


**考古變化 10.**（改自 101 Q5・換指令）填 R 型指令（例如 add）和 sw 的控制訊號（0、1 或 X）：ALUSrc、MemtoReg、RegWrite、MemWrite、RegDst。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 lw 和 beq；這題換成 R 型和 sw，一樣從「資料要走哪條路」推出來。
    - **R 型**：ALUSrc **0**（第二個運算元是暫存器）、MemtoReg **0**（寫回的是 ALU 結果）、RegWrite **1**、MemWrite **0**、RegDst **1**（寫到 rd）。
    - **sw**：ALUSrc **1**（位址 ＝ 暫存器 ＋ 立即值）、MemtoReg **X**（不寫暫存器，選哪個都沒差）、RegWrite **0**、MemWrite **1**、RegDst **X**。
    - **口訣**：不寫暫存器的指令（sw、beq），RegDst 和 MemtoReg 都是 X。


### 單元 4 小考 {#u4-quiz}

**4-1.** 各級 200、100、250、200、150 ps。single-cycle 和 pipeline 的週期？1000 條指令時 pipeline 的總時間和 speedup？

??? quiz "看答案"
    - **single-cycle 週期**：一個 cycle 要做完所有級，$200+100+250+200+150=$ **900 ps**
    - **pipeline 週期**：最慢的那一級 **250 ps**

    1000 條指令：

    - pipeline：$(5+1000-1)\times250=1004\times250=$ **251000 ps**
    - single-cycle：$1000\times900=900000$ ps

    speedup $=900000\div251000\approx$ **3.59**（理想是 5 倍，但各級不平均，週期被最慢的 250 拖住：$900/250=3.6$）。

**4-2.** `lw x1, 0(x2)` 接 `add x3, x1, x4`：有 forwarding 時 stall 幾個？沒 forwarding（但 register file 前寫後讀）時呢？

??? quiz "看答案"
    **有 forwarding**：lw 的資料在 MEM（第 4 cycle）結束才有，add 的 EX 最早只能在第 5 cycle → 停 **1 個**，再從 MEM/WB forward 過去。

    | | 1 | 2 | 3 | 4 | 5 | 6 |
    |---|---|---|---|---|---|---|
    | lw | IF | ID | EX | MEM | WB | |
    | add | | IF | stall | ID | EX | MEM |

    （也可以畫成 add 在 ID 停一拍，重點是 EX 落在第 5 cycle。）

    **沒有 forwarding**：add 要在 ID 讀暫存器時讀到新值。lw 在第 5 cycle 的 WB 才寫回，register file 前半寫、後半讀，add 的 ID 最早在第 5 cycle，原本在第 3 → 停 **2 個**。

## 單元 5：分支預測 {#u5}

!!! key "一句話重點"
    猜錯一次要丟掉「branch 決定之前已經進來的指令」。penalty 由**在第幾級決定**決定，pipeline 越深 penalty 越大。

### 5.0 觀念課：還不知道要跳去哪，只好先猜 {#u5-0}

#### 問題在哪

`beq` 要比較完兩個暫存器，才知道要跳還是不跳。假設在 EX（第 3 級）結束時才知道結果：

| 指令 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| beq | IF | ID | EX（知道結果） | MEM |
| 下一條？ | | IF | ID | |
| 再下一條？ | | | IF | |

在知道結果之前，pipeline 已經抓了 2 條指令進來。猜對了沒事；**猜錯了，這 2 條要丟掉**，浪費 2 個 cycle。這就是 misprediction penalty：

$$\text{penalty}=\text{決定 branch 的那一級}-1$$

#### 平均多花多少

100 條指令裡有 20 條 branch，猜對率 75%：猜錯 $20\times0.25=5$ 次，每次 2 cycle，多花 10 cycle。理想 CPI 1 變成 $\frac{100+10}{100}=1.1$。

$$\begin{aligned}&\text{CPI}=1+\text{branch 比例}\\&\quad\times(1-\text{準確率})\times\text{penalty}\end{aligned}$$

#### 三種減少損失的方法

1. **提早決定**：在 ID 就比較兩個暫存器（多加一個比較器），penalty 從 2 降到 1。代價：前一條如果是 ALU 指令、結果正好給 branch 用，要多停 1 個 cycle；前一條是 lw 要停 2 個。
2. **預測**：
    - **靜態**（編譯時就決定）：always not taken（照樣抓下一條，最簡單）、always taken、BTFN（往回跳的猜跳，因為多半是迴圈；往前跳的猜不跳）。
    - **動態**（看執行時的歷史）：1-bit、2-bit 預測器，下面細講。
3. **delayed branch**：MIPS 規定 branch 後面那一條（delay slot）**一定會執行**，編譯器把一條跟 branch 無關的指令搬進去，那個 cycle 就不會浪費。

#### 猜跳的話，要跳去哪？

猜「跳」就要在下一個 cycle 從目標位址抓指令，但目標位址（PC＋4＋offset×4）要到 ID 才算得出來。**BTB（branch target buffer）**像一個小 cache：用 PC 去查，IF 階段就知道「這是 branch、上次跳去哪」。always not taken 不需要 BTB，因為照樣抓 PC＋4。

#### 2-bit 預測器為什麼比 1-bit 好

2-bit 預測器是一個 0 到 3 的計數器：實際跳了加 1、沒跳減 1，到頭就停；計數是 10 或 11 就預測跳。

<figure class="fig">
<svg viewBox="0 0 360 158" role="img" aria-label="2-bit 預測器的四個狀態排成一排：11 強跳、10 弱跳、01 弱不跳、00 強不跳。實際沒跳（N）就往右一格，實際跳了（T）就往左一格；11 再遇到 T、00 再遇到 N 都留在原地。左邊兩個狀態預測跳，右邊兩個預測不跳。">
<rect class="fc" x="28" y="62" width="64" height="48" rx="8"/>
<text x="60" y="78" text-anchor="middle" dominant-baseline="central" class="mono">11</text>
<text x="60" y="96" text-anchor="middle" dominant-baseline="central" class="sm">強跳</text>
<rect class="fc" x="108" y="62" width="64" height="48" rx="8"/>
<text x="140" y="78" text-anchor="middle" dominant-baseline="central" class="mono">10</text>
<text x="140" y="96" text-anchor="middle" dominant-baseline="central" class="sm">弱跳</text>
<rect class="fb" x="188" y="62" width="64" height="48" rx="8"/>
<text x="220" y="78" text-anchor="middle" dominant-baseline="central" class="mono">01</text>
<text x="220" y="96" text-anchor="middle" dominant-baseline="central" class="sm">弱不跳</text>
<rect class="fb" x="268" y="62" width="64" height="48" rx="8"/>
<text x="300" y="78" text-anchor="middle" dominant-baseline="central" class="mono">00</text>
<text x="300" y="96" text-anchor="middle" dominant-baseline="central" class="sm">強不跳</text>
<text x="100" y="14" text-anchor="middle" dominant-baseline="central" class="tc">預測跳</text>
<text x="260" y="14" text-anchor="middle" dominant-baseline="central" class="tb">預測不跳</text>
<line class="arw" x1="34" y1="26" x2="166" y2="26"/>
<line class="arw" x1="194" y1="26" x2="326" y2="26"/>
<path class="arw" d="M78,61 Q100,34 116.8,53.9"/>
<polygon class="ah" points="122.0,60.0 113.4,56.8 120.3,51.0"/>
<text x="100" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">N</text>
<path class="arw" d="M122,111 Q100,138 83.2,118.1"/>
<polygon class="ah" points="78.0,112.0 86.6,115.2 79.7,121.0"/>
<text x="100" y="144" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<path class="arw" d="M158,61 Q180,34 196.8,53.9"/>
<polygon class="ah" points="202.0,60.0 193.4,56.8 200.3,51.0"/>
<text x="180" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">N</text>
<path class="arw" d="M202,111 Q180,138 163.2,118.1"/>
<polygon class="ah" points="158.0,112.0 166.6,115.2 159.7,121.0"/>
<text x="180" y="144" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<path class="arw" d="M238,61 Q260,34 276.8,53.9"/>
<polygon class="ah" points="282.0,60.0 273.4,56.8 280.3,51.0"/>
<text x="260" y="40" text-anchor="middle" dominant-baseline="central" class="sm mono">N</text>
<path class="arw" d="M282,111 Q260,138 243.2,118.1"/>
<polygon class="ah" points="238.0,112.0 246.6,115.2 239.7,121.0"/>
<text x="260" y="144" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<path class="arw" d="M28,74 Q-6,86 19.5,95.3"/>
<polygon class="ah" points="27.0,98.0 17.9,99.5 21.0,91.0"/>
<text x="8" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">T</text>
<path class="arw" d="M332,74 Q366,86 340.5,95.3"/>
<polygon class="ah" points="333.0,98.0 339.0,91.0 342.1,99.5"/>
<text x="352" y="58" text-anchor="middle" dominant-baseline="central" class="sm mono">N</text>
</svg>
<figcaption>實際跳（T）往左一格、沒跳（N）往右一格；要連錯兩次，預測才會改變</figcaption>
</figure>

迴圈跑 10 次：branch 前 9 次「跳」（回到迴圈開頭），第 10 次「不跳」（離開迴圈）。整個迴圈重複執行 3 次。

- **1-bit**（記住上一次的結果）：離開時猜錯一次；下次重新進迴圈時，它記得「上次沒跳」，又猜錯一次。第一輪錯 1 次，之後每輪錯 2 次，共 **5 次**。
- **2-bit**（要連錯兩次才改變預測）：離開時猜錯一次，但只從「強烈跳」退到「有點想跳」，下次進迴圈還是猜跳。每輪只錯 1 次，共 **3 次**。

!!! key "分支題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 猜錯一次丟幾條 | 在第 $k$ 級結束時決定 → 丟 $k-1$ 條 |
    | 平均 CPI | $1+$ branch 比例 $\times$ 猜錯率 $\times$ penalty |
    | always taken／not taken 的準確率 | 看 branch 實際「跳」的比例：always taken 的準確率就是跳的比例 |
    | 1-bit／2-bit 錯幾次 | 列表一格一格走：狀態、預測、實際、新狀態 |
    | 深 pipeline 划不划算 | 比「CPI × 週期」，不是只比 CPI |

    名詞對照：misprediction penalty（猜錯的代價）、flush（把抓錯的指令清掉）、BTB（branch target buffer，記目標位址的表）、delay slot（branch 後面一定會執行的那一格）。

!!! read "還不懂？看別人怎麼講"
    - **影片**：[清大黃婷婷・計算機結構](https://ocw.nthu.edu.tw/courses/13) 第 6 週 pipelining 單元（對應 COD 第 4 章，control hazard 和分支預測在同一章）。
    - **英文**：[ETH Digital Design & Computer Architecture 2025](https://safari.ethz.ch/ddca/spring2025/doku.php?id=start) 的 superscalar 與 branch prediction 講次。114 Q3（dual-path、confidence estimator）就是這門課的題型。

#### 換你試試

**T-1.** 30% 是 branch、準確率 80%、penalty 3，CPI？

??? quiz "看答案"
    每條指令平均多出：branch 比例 0.3 × 猜錯率 $(1-0.8)=0.2$ × 每次 3 cycle $=0.18$。

    $\text{CPI}=1+0.18=$ **1.18**。

**T-2.** branch 在第 4 級結束時決定，penalty 是多少？

??? quiz "看答案"
    3（前 3 級抓進來的指令要丟掉）。

**T-3.** 結果依序是 T、T、T、N，重複 3 輪。1-bit 預測器一開始預測 T，總共猜錯幾次？

??? quiz "看答案"
    1-bit 預測器每次都猜「跟上一次一樣」：

    | 輪 | 實際 | T | T | T | N |
    |---|---|---|---|---|---|
    | 1 | 預測 | T ✓ | T ✓ | T ✓ | T ✗ |
    | 2 | 預測 | N ✗ | T ✓ | T ✓ | T ✗ |
    | 3 | 預測 | N ✗ | T ✓ | T ✓ | T ✗ |

    $1+2+2=$ **5 次**。

### 5.1 公式 {#u5-1}

- **misprediction penalty** ＝ 決定 branch 的那一級 $-1$（在第 $k$ 級**結束時**決定，就丟掉前面 $k-1$ 級的指令）
- **額外 CPI** $=$ branch 比例 $\times$ 預測錯誤率 $\times$ penalty

!!! example "113 Q4（15%）：R 40%、BEQ 20%、JMP 5%、LW 25%、SW 10%；always-taken 準確率 40%、always-not-taken 60%、2-bit 80%；branch 在 EX 決定"
    假設 EX 結束時決定、IF 和 ID 的兩條要丟掉，penalty $=2$（如果你假設 PC 在 MEM 才更新，就用 3，寫清楚即可）。

    4.1 always-taken：$0.2\times(1-0.4)\times2=0.24$。

    4.2 2-bit：$0.2\times0.2\times2=0.08$。

    4.3 一半 branch 換成 ALU 指令（指令數不變）：branch 剩 10%，$\text{CPI}=1+0.1\times0.6\times2=1.12$；原本 $1.24$。speedup $=\frac{1.24}{1.12}\approx1.11$。

!!! example "112 Q1.3–1.4（10%）：30% branch、準確率 2/3、penalty 3 cycle；加深 pipeline、時脈加倍"
    1.3：$\text{CPI}=1+0.3\times\frac13\times3=1.3$。

    1.4：深 pipeline 的 penalty 為 $P$，時脈加倍 → 週期減半。深的較快的條件：
    $$\begin{aligned}&\frac{1+0.3\times\frac13\times P}{2}<1.3\\&\Rightarrow\ 1+0.1P<2.6\\&\Rightarrow\ P<16\end{aligned}$$
    misprediction penalty 小於 16 個週期時，深 pipeline 才划算。

!!! example "115 Q5.2（7 分）：branch 在最後一級決定，準確率 90%，pipeline 深 5、10、20"
    | 深度 | penalty | 每個 branch 平均成本 |
    |---|---|---|
    | 5 | 4 | $0.1\times4=0.4$ |
    | 10 | 9 | 0.9 |
    | 20 | 19 | 1.9 |

    準確率不變，但每次猜錯丟掉的指令跟深度成正比。所以 pipeline 越深，預測準確率每提升 1% 的價值就越高。

!!! example "114 Q3（18%）：7 級 pipeline、branch 在第 6 級決定、20% 是 branch"
    3.1：每次猜錯浪費 **5 條**指令（第 1–5 級的）。

    3.2：$N$ 條正確路徑的指令、準確率 $A$：
    $$\begin{aligned}&\text{fetch 總數}\\&=N+0.2N(1-A)\times5\\&=N(2-A)\end{aligned}$$

    3.3：dual-path（兩條路徑各 fetch 一樣多）：每個 branch 都有 5 個 slot 花在錯的那條路徑上 → $N+0.2N\times5=2N$。

    3.4：比例 $C$ 的 branch 是高信心（用預測，猜錯機率 $M$），其餘 $1-C$ 用 dual-path：
    $$\begin{aligned}&N+0.2N\times5\\&\quad\times[CM+(1-C)]\\&=N(2-C+CM)\end{aligned}$$

    這題是 CMU 18-447（Onur Mutlu）2013 年期中考的原題型。

### 5.2 2-bit 預測器 {#u5-2}

四個狀態：強不跳（00）、弱不跳（01）、弱跳（10）、強跳（11）。狀態 ≥10 就預測跳。實際跳了往上加 1，沒跳往下減 1（到頭就停）。好處是迴圈最後一次不跳，只會讓狀態從「強跳」掉到「弱跳」，下次進迴圈仍然預測跳。

!!! trap "不同課本的 2-bit 圖可能不一樣"
    上面是「加 1、減 1，到頭就停」的 saturating counter。有的課本的圖在「弱」狀態猜錯時，直接跳到另一邊的「強」狀態。**題目有畫狀態圖，就照題目的圖走**；沒有畫，就先寫出你用的規則再算。

### 5.3 觀念小考 {#u5-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 5 級 pipeline 把 branch 的比較提前到 ID（第 2 級）結束時完成，猜錯的 penalty 是？

1. 0
2. 1
3. 2
4. 3

??? quiz "看解析"
    **B**。第 $k$ 級結束時決定，前面 $k-1$ 級的指令要丟：$2-1=1$。代價是 ID 要多一個比較器；如果前一條 ALU 指令的結果要給 branch 用，還要多停 1 個 cycle（前一條是 lw 要停 2 個）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 預測「跳」的時候，IF 階段除了「要不要跳」，還需要知道什麼？

1. 跳去哪裡（目標位址），通常查 BTB
2. 下一條指令的 opcode
3. register file 的內容
4. 不需要其他資訊

??? quiz "看解析"
    **A**。猜跳就要馬上從目標位址抓指令，但目標位址要到 ID 才算得出來。BTB 用 PC 查表，IF 就拿到上次跳去的位址。always not taken 不需要，因為照樣抓 PC＋4。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** MIPS 的 delayed branch（branch delay slot）是什麼意思？

1. branch 一定延後一個 cycle 才執行
2. 硬體自動插入一個 nop
3. 預測器延後一次才更新
4. branch 後面那一條指令一定會執行，由編譯器放一條有用的指令進去

??? quiz "看解析"
    **D**。不管跳不跳，delay slot 裡的指令都會做完，所以那 1 個 cycle 不會浪費。編譯器找不到合適的指令時，才放 nop。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 2-bit 預測器從 01 開始，下面哪一個結果序列會讓它**每次**都猜錯？

1. T, T, T, T
2. N, N, N, N
3. T, N, T, N
4. T, T, T, N

??? quiz "看解析"
    **C**。01 猜 N，實際 T → 10；10 猜 T，實際 N → 01；一直在 01 和 10 之間來回，每次都猜反。A 只錯第 1 次；B 全對；D 錯第 1 和第 4 次。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 準確率不變，把 pipeline 從 5 級加深到 15 級（branch 都在倒數第二級決定），branch 造成的額外 CPI 會？

1. 變小，因為時脈變快
2. 變大，因為猜錯一次要丟更多條指令
3. 不變，因為準確率一樣
4. 變成 0

??? quiz "看解析"
    **B**。penalty 從 3 變成 13，額外 CPI ＝ branch 比例 × 猜錯率 × penalty 跟著變大。時脈變快是另一件事：要比「CPI × 週期」才知道整體划不划算（112 Q1.4）。

</div>

**W-1.** 結果依序是 T、T、T、N，重複 3 輪（和 T-3 一樣），改用 2-bit 預測器、從 11 開始，總共猜錯幾次？跟 1-bit 比較。

??? quiz "看參考答案"
    | 輪 | T | T | T | N |
    |---|---|---|---|---|
    | 1 | 11 猜 T ✓ | 11 猜 T ✓ | 11 猜 T ✓ | 11 猜 T ✗ → 10 |
    | 2 | 10 猜 T ✓ → 11 | 11 猜 T ✓ | 11 猜 T ✓ | 11 猜 T ✗ → 10 |
    | 3 | 10 猜 T ✓ → 11 | 11 猜 T ✓ | 11 猜 T ✓ | 11 猜 T ✗ → 10 |

    共 **3 次**，1-bit 是 5 次（T-3）。差別在每一輪的第 1 次：1-bit 記得「上次沒跳」所以猜錯；2-bit 只退到 10，還是猜跳。

**W-2.** 20% 的指令是 branch，其中 60% 會跳，理想 CPI 是 1。比較三種做法的 CPI：(a) 預測不跳，branch 在 EX 決定 (b) 預測不跳，比較提前到 ID (c) 2-bit 預測器準確率 90%、有 BTB，branch 在 EX 決定。

??? quiz "看參考答案"
    - **(a) 1.24**：預測不跳時，猜錯率就是「會跳」的比例 0.6；penalty 2。$1+0.2\times0.6\times2=1.24$。
    - **(b) 1.12**：penalty 變成 1。$1+0.2\times0.6\times1=1.12$。
    - **(c) 1.04**：猜錯率 0.1、penalty 2。$1+0.2\times0.1\times2=1.04$。

    準確率和 penalty 都會影響 CPI。(b) 不需要預測器，但 ID 要多一個比較器，還可能多出資料相依的 stall（這題先不算）。

### 5.4 換數字練習 {#u5-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：分支造成的 CPI

**做法**：CPI ＝ 1 ＋ branch 比例 × 猜錯率 × penalty；penalty ＝ 決定的那一級 − 1。

**P-1.** 20% 是 branch、預測準確率 85%、penalty 3 cycle。CPI？

??? quiz "看完整解答"
    - **額外 CPI（0.09）**：$0.2\times0.15\times3$。
    - **CPI**：**1.09**。


**P-2.** 25% 是 branch，其中 70% 會跳；用 always not taken、penalty 2。CPI？

??? quiz "看完整解答"
    - **猜錯率 ＝ 會跳的比例（0.7）**。
    - **額外 CPI（0.35）**：$0.25\times0.7\times2$。
    - **CPI**：**1.35**。


**P-3.** pipeline 很深，penalty 10 cycle；準確率 95%、20% 是 branch。CPI？

??? quiz "看完整解答"
    - **額外 CPI（0.1）**：$0.2\times0.05\times10$。
    - **CPI**：**1.1**。penalty 大時，每 1% 準確率都很值錢。


**P-4.** 15% 是 branch、penalty 4。1-bit 準確率 80%、2-bit 90%，換成 2-bit 快幾倍？

??? quiz "看完整解答"
    - **1-bit（1.12）**：$1+0.15\times0.2\times4$。
    - **2-bit（1.06）**：$1+0.15\times0.1\times4$。
    - **答案**：$1.12\div1.06\approx$ **1.057 倍**。


**P-5.** 20% 是 branch、penalty 5。要讓 CPI 不超過 1.1，準確率至少多少？

??? quiz "看完整解答"
    - **列式**：$0.2\times(1-a)\times5\le0.1$。
    - **解**：$1-a\le0.1$，$a\ge$ **90%**。


**P-6.** branch 在第 4 級結束時決定，30% 是 branch、準確率 80%。CPI？

??? quiz "看完整解答"
    - **penalty（3）**：前 3 級的指令要丟掉。
    - **額外 CPI（0.18）**：$0.3\times0.2\times3$。
    - **CPI**：**1.18**。


### 5.5 考古題變化題 {#u5-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 113 Q4・換數字）R 45%、BEQ 15%、JMP 5%、LW 25%、SW 10%；always-taken 的準確率 35%、always-not-taken 65%、2-bit 預測器 85%；branch 在 EX 決定（猜錯 penalty 2 個 cycle，跟原題一樣只算 BEQ）。(1) 三種預測方式各讓 CPI 多出多少？(2) 用 always-taken 時，如果把三分之一的 branch 換成 ALU 指令（指令數不變），快幾倍？

??? quiz "看完整解答"
    - **跟原題差在哪**：比例和準確率換了；(1) 三種方式一起算，比較差距。
    - **(1) 多出的 CPI ＝ branch 比例 × 猜錯率 × penalty**：
        - always-taken：$0.15\times0.65\times2=$ **0.195**
        - always-not-taken：$0.15\times0.35\times2=$ **0.105**
        - 2-bit：$0.15\times0.15\times2=$ **0.045**
    - **(2)**：branch 剩 10%，$\text{CPI}=1+0.10\times0.65\times2=1.13$；原本 $1+0.195=1.195$。speedup $=\frac{1.195}{1.13}\approx$ **1.06**。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 112 Q1.3–1.4・換數字）25% 的指令是 branch，預測準確率 80%，猜錯 penalty 4 個 cycle。(1) CPI (2) 把 pipeline 加深、時脈變成 1.6 倍，猜錯 penalty 變成 $P$。$P$ 最多多少，加深才划算？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，時脈不是剛好加倍，要多算一步。
    - **(1)**：$\text{CPI}=1+0.25\times0.2\times4=$ **1.2**。
    - **(2)**：深 pipeline 的週期變成 $\frac{1}{1.6}$。要比較快：
      $$\frac{1+0.25\times0.2\times P}{1.6}<1.2\ \Rightarrow\ 1+0.05P<1.92\ \Rightarrow\ P<18.4$$
      penalty 最多 **18 個 cycle**，加深才划算。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 115 Q5.2・反過來問）branch 在 pipeline 的最後一級才決定。希望每個 branch 平均因為猜錯損失不超過 0.5 個 cycle。(a) 5 級 pipeline (b) 15 級 pipeline，預測準確率各至少要多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題給準確率求成本；這題反過來，給成本上限求準確率。
    - **penalty**：在最後一級決定，前面的級都要丟掉：5 級 penalty 4、15 級 penalty 14。
    - **(a)**：$(1-A)\times4\le0.5$ → $A\ge$ **87.5%**。
    - **(b)**：$(1-A)\times14\le0.5$ → $A\ge1-\frac{0.5}{14}\approx$ **96.4%**。
    - **重點**：pipeline 越深，準確率要越高才撐得住；這就是深 pipeline 的處理器很重視分支預測的原因。

    我用程式重算過每一步，答案一樣。


**考古變化 4.**（改自 114 Q3・換數字）6 級 pipeline、branch 在第 4 級決定、25% 的指令是 branch。(1) 每次猜錯浪費幾條指令？(2) $N$ 條正確路徑的指令、準確率 $A$，一共要 fetch 幾條？(3) 全部用 dual-path 呢？(4) 比例 $C$ 的 branch 用預測（猜錯機率 $M$）、其餘用 dual-path 呢？代 $A=0.9$、$C=0.8$、$M=0.05$。

??? quiz "看完整解答"
    - **跟原題差在哪**：級數、決定的位置、branch 比例都換了，公式要重新推，不能套原題的 5。
    - **(1)**：第 4 級才決定，第 1–3 級的 **3 條**都要丟掉。
    - **(2)**：$N+0.25N(1-A)\times3=N(1.75-0.75A)$。$A=0.9$ 時是 **$1.075N$**。
    - **(3)**：每個 branch 都有 3 個 slot 花在錯的那條路：$N+0.25N\times3=$ **$1.75N$**。
    - **(4)**：$N+0.25N\times3\times[CM+(1-C)]=N\{1+0.75[CM+(1-C)]\}$。代入：$1+0.75\times(0.04+0.2)=$ **$1.18N$**。

    我用程式重算過每一步，答案一樣。


### 單元 5 小考 {#u5-quiz}

**5-1.** 25% branch、penalty 3、準確率 90%，CPI（理想 1）？

??? quiz "看答案"
    額外 CPI ＝ branch 比例 × 猜錯率 × penalty $=0.25\times(1-0.9)\times3=0.075$。

    $\text{CPI}=1+0.075=$ **1.075**。

**5-2.** 2-bit 預測器從 00 開始，實際結果依序 T、T、N、T，預測錯幾次？

??? quiz "看答案"
    狀態 ≥ 10 才預測 T；實際 T 就加 1、實際 N 就減 1：

    | 第幾次 | 狀態 | 預測 | 實際 | 對錯 | 新狀態 |
    |---|---|---|---|---|---|
    | 1 | 00 | N | T | ✗ | 01 |
    | 2 | 01 | N | T | ✗ | 10 |
    | 3 | 10 | T | N | ✗ | 01 |
    | 4 | 01 | N | T | ✗ | 10 |

    **4 次全錯**。2-bit 在一開始（還在「學」）和結果剛好交替時表現不好；它擅長的是迴圈那種「一直跳、偶爾不跳」。

## 單元 6：多執行緒 {#u6}

!!! key "一句話重點"
    多執行緒用「別的 thread 的指令」填滿某個 thread 等待的空檔。要算的是：**需要幾個 thread，才能每個 cycle 都有指令可發**。

### 6.0 觀念課：等水滾的時候先切別的菜 {#u6-0}

#### 問題：load 要等很久

一條 load 要 50 個 cycle 才拿到資料，下一條指令剛好要用它，CPU 只好乾等 49 個 cycle。

**比喻**：廚師在等水滾的時候，不會站著發呆，會先去處理別的訂單。多執行緒就是讓 CPU 準備好幾個 thread（幾張訂單），一個在等的時候就做另一個。

#### 一個小例子：LD 要 4 個 cycle

每個 thread 都在跑這個迴圈：

```text
LD   r, ...     # 4 個 cycle 後 r 才能用
ADD  s, r, ...  # 馬上要用 r
BNE  ...
```

**方法一：固定輪流（fine-grained，round-robin）**。每個 cycle 換下一個 thread。$N$ 個 thread 時，同一個 thread 的相鄰兩條指令相隔 $N$ 個 cycle。

ADD 和 LD 相鄰（距離 1 條指令），相隔 $N$ 個 cycle，必須 $\ge4$，所以 **$N=4$**。

| cycle | 0 | 1 | 2 | 3 | 4 | 5 | … |
|---|---|---|---|---|---|---|---|
| 執行 | T1 LD | T2 LD | T3 LD | T4 LD | T1 ADD（r 剛好好了） | T2 ADD | … |

**方法二：卡住才換（switch-on-stall）**。一個 thread 一直跑，跑到下一條指令要等的時候才換人。

單一個 thread 的一輪：LD（第 0 cycle）、ADD 要等到第 4 cycle、BNE（5）、下一輪 LD（6）。**一輪 6 個 cycle，只發了 3 條指令**，空了 3 個 cycle。要填滿就需要 $\lceil6/3\rceil=$ **2 個 thread**：一個 thread 在等的 3 個 cycle，剛好讓另一個 thread 跑它的 3 條指令。

| 方法 | 怎麼算 |
|---|---|
| 固定輪流 | 相依兩條指令的距離 $d$（條）× $N$ ≥ 延遲 → $N=\lceil\text{延遲}/d\rceil$，取所有相依中最大的 |
| 卡住才換 | 算一個 thread 一輪的週期長度 $P$ 和發出的指令數 $I$ → $N=\lceil P/I\rceil$ |

switch-on-stall 需要的 thread 比較少，因為不會讓「其實可以繼續跑」的 thread 被迫讓位。

<figure class="fig">
<svg viewBox="0 0 360 228" role="img" aria-label="上面一排是固定輪流：4 個 thread 每個 cycle 換一個，T1 的 LD 在第 0 個 cycle、ADD 在第 4 個 cycle，剛好等滿 4 個 cycle。下面一排是卡住才換：2 個 thread，各連續發 ADD、BNE、LD 三條，另一個在等的 3 個 cycle 剛好被填滿，T1 的 LD 在第 2 個 cycle、ADD 在第 6 個 cycle。">
<text x="4" y="14" text-anchor="start" dominant-baseline="central" class="sm">固定輪流：4 個 thread</text>
<rect class="fa" x="44" y="56" width="26" height="30"/>
<text x="57" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="57" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fb" x="70" y="56" width="26" height="30"/>
<text x="83" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="83" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fc" x="96" y="56" width="26" height="30"/>
<text x="109" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="109" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tc">T3</text>
<rect class="fk" x="122" y="56" width="26" height="30"/>
<text x="135" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="135" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tk">T4</text>
<rect class="fa" x="148" y="56" width="26" height="30"/>
<text x="161" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="161" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fb" x="174" y="56" width="26" height="30"/>
<text x="187" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="187" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fc" x="200" y="56" width="26" height="30"/>
<text x="213" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="213" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tc">T3</text>
<rect class="fk" x="226" y="56" width="26" height="30"/>
<text x="239" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="239" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tk">T4</text>
<rect class="fa" x="252" y="56" width="26" height="30"/>
<text x="265" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="265" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fb" x="278" y="56" width="26" height="30"/>
<text x="291" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="291" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fc" x="304" y="56" width="26" height="30"/>
<text x="317" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="317" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tc">T3</text>
<rect class="fk" x="330" y="56" width="26" height="30"/>
<text x="343" y="66" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="343" y="78" text-anchor="middle" dominant-baseline="central" class="sm mono tk">T4</text>
<path class="arw-a" d="M57,54 Q109,34 154.5,51.5"/>
<polygon class="ah-a" points="161.0,54.0 153.0,55.2 155.9,47.8"/>
<text x="109" y="38" text-anchor="middle" dominant-baseline="central" class="sm ta">4 cycle</text>
<text x="4" y="104" text-anchor="start" dominant-baseline="central" class="sm">卡住才換：2 個 thread</text>
<rect class="fa" x="44" y="146" width="26" height="30"/>
<text x="57" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="57" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fa" x="70" y="146" width="26" height="30"/>
<text x="83" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="83" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fa" x="96" y="146" width="26" height="30"/>
<text x="109" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="109" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fb" x="122" y="146" width="26" height="30"/>
<text x="135" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="135" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fb" x="148" y="146" width="26" height="30"/>
<text x="161" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="161" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fb" x="174" y="146" width="26" height="30"/>
<text x="187" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="187" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fa" x="200" y="146" width="26" height="30"/>
<text x="213" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="213" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fa" x="226" y="146" width="26" height="30"/>
<text x="239" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="239" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fa" x="252" y="146" width="26" height="30"/>
<text x="265" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="265" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono ta">T1</text>
<rect class="fb" x="278" y="146" width="26" height="30"/>
<text x="291" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">A</text>
<text x="291" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fb" x="304" y="146" width="26" height="30"/>
<text x="317" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">B</text>
<text x="317" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<rect class="fb" x="330" y="146" width="26" height="30"/>
<text x="343" y="156" text-anchor="middle" dominant-baseline="central" class="sm mono">L</text>
<text x="343" y="168" text-anchor="middle" dominant-baseline="central" class="sm mono tb">T2</text>
<path class="arw-a" d="M109,144 Q161,124 206.5,141.5"/>
<polygon class="ah-a" points="213.0,144.0 205.0,145.2 207.9,137.8"/>
<text x="161" y="128" text-anchor="middle" dominant-baseline="central" class="sm ta">4 cycle</text>
<text x="57" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="83" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="109" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="135" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="161" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="187" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="213" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<text x="239" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<text x="265" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<text x="291" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<text x="317" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<text x="343" y="190" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<text x="38" y="190" text-anchor="end" dominant-baseline="central" class="sm">cycle</text>
<text x="180" y="214" text-anchor="middle" dominant-baseline="central" class="sm">L＝LD　A＝ADD　B＝BNE</text>
</svg>
<figcaption>兩種方法都讓每個 cycle 都有指令可發；固定輪流要 4 個 thread，卡住才換只要 2 個</figcaption>
</figure>

#### 硬體多執行緒的三種做法

上面算 thread 數的題目，是在問「要幾個 thread 才不會浪費」。課本（COD 6.4）把硬體多執行緒分成三種：

<figure class="fig">
<svg viewBox="0 0 360 262" role="img" aria-label="四種處理器的 issue slot：每一列是一個 cycle、每一列 4 格是一個 cycle 能發的 4 條指令，顏色代表不同 thread，空白是浪費。單一 thread 有整列空白也有半列空白；coarse-grained 只在長 stall 時換 thread；fine-grained 每個 cycle 換一個 thread，整列空白不見了，但每列還是沒填滿；SMT 同一個 cycle 可以混不同 thread，幾乎填滿。">
<text x="51" y="14" text-anchor="middle" dominant-baseline="central" class="sm">單一 thread</text>
<rect class="fa" x="19" y="36" width="16" height="16"/>
<rect class="fa" x="35" y="36" width="16" height="16"/>
<rect class="box" x="51" y="36" width="16" height="16"/>
<rect class="box" x="67" y="36" width="16" height="16"/>
<rect class="fa" x="19" y="52" width="16" height="16"/>
<rect class="box" x="35" y="52" width="16" height="16"/>
<rect class="box" x="51" y="52" width="16" height="16"/>
<rect class="box" x="67" y="52" width="16" height="16"/>
<rect class="box" x="19" y="68" width="16" height="16"/>
<rect class="box" x="35" y="68" width="16" height="16"/>
<rect class="box" x="51" y="68" width="16" height="16"/>
<rect class="box" x="67" y="68" width="16" height="16"/>
<rect class="box" x="19" y="84" width="16" height="16"/>
<rect class="box" x="35" y="84" width="16" height="16"/>
<rect class="box" x="51" y="84" width="16" height="16"/>
<rect class="box" x="67" y="84" width="16" height="16"/>
<rect class="fa" x="19" y="100" width="16" height="16"/>
<rect class="fa" x="35" y="100" width="16" height="16"/>
<rect class="fa" x="51" y="100" width="16" height="16"/>
<rect class="box" x="67" y="100" width="16" height="16"/>
<rect class="fa" x="19" y="116" width="16" height="16"/>
<rect class="box" x="35" y="116" width="16" height="16"/>
<rect class="box" x="51" y="116" width="16" height="16"/>
<rect class="box" x="67" y="116" width="16" height="16"/>
<rect class="box" x="19" y="132" width="16" height="16"/>
<rect class="box" x="35" y="132" width="16" height="16"/>
<rect class="box" x="51" y="132" width="16" height="16"/>
<rect class="box" x="67" y="132" width="16" height="16"/>
<rect class="fa" x="19" y="148" width="16" height="16"/>
<rect class="fa" x="35" y="148" width="16" height="16"/>
<rect class="box" x="51" y="148" width="16" height="16"/>
<rect class="box" x="67" y="148" width="16" height="16"/>
<text x="51" y="180" text-anchor="middle" dominant-baseline="central" class="sm">一般超純量</text>
<text x="137" y="14" text-anchor="middle" dominant-baseline="central" class="sm mono">coarse</text>
<rect class="fa" x="105" y="36" width="16" height="16"/>
<rect class="fa" x="121" y="36" width="16" height="16"/>
<rect class="box" x="137" y="36" width="16" height="16"/>
<rect class="box" x="153" y="36" width="16" height="16"/>
<rect class="fa" x="105" y="52" width="16" height="16"/>
<rect class="box" x="121" y="52" width="16" height="16"/>
<rect class="box" x="137" y="52" width="16" height="16"/>
<rect class="box" x="153" y="52" width="16" height="16"/>
<rect class="box" x="105" y="68" width="16" height="16"/>
<rect class="box" x="121" y="68" width="16" height="16"/>
<rect class="box" x="137" y="68" width="16" height="16"/>
<rect class="box" x="153" y="68" width="16" height="16"/>
<rect class="fb" x="105" y="84" width="16" height="16"/>
<rect class="fb" x="121" y="84" width="16" height="16"/>
<rect class="fb" x="137" y="84" width="16" height="16"/>
<rect class="box" x="153" y="84" width="16" height="16"/>
<rect class="fb" x="105" y="100" width="16" height="16"/>
<rect class="fb" x="121" y="100" width="16" height="16"/>
<rect class="box" x="137" y="100" width="16" height="16"/>
<rect class="box" x="153" y="100" width="16" height="16"/>
<rect class="fb" x="105" y="116" width="16" height="16"/>
<rect class="box" x="121" y="116" width="16" height="16"/>
<rect class="box" x="137" y="116" width="16" height="16"/>
<rect class="box" x="153" y="116" width="16" height="16"/>
<rect class="fb" x="105" y="132" width="16" height="16"/>
<rect class="fb" x="121" y="132" width="16" height="16"/>
<rect class="box" x="137" y="132" width="16" height="16"/>
<rect class="box" x="153" y="132" width="16" height="16"/>
<rect class="box" x="105" y="148" width="16" height="16"/>
<rect class="box" x="121" y="148" width="16" height="16"/>
<rect class="box" x="137" y="148" width="16" height="16"/>
<rect class="box" x="153" y="148" width="16" height="16"/>
<text x="137" y="180" text-anchor="middle" dominant-baseline="central" class="sm">粗粒度</text>
<text x="223" y="14" text-anchor="middle" dominant-baseline="central" class="sm mono">fine</text>
<rect class="fa" x="191" y="36" width="16" height="16"/>
<rect class="fa" x="207" y="36" width="16" height="16"/>
<rect class="box" x="223" y="36" width="16" height="16"/>
<rect class="box" x="239" y="36" width="16" height="16"/>
<rect class="fb" x="191" y="52" width="16" height="16"/>
<rect class="fb" x="207" y="52" width="16" height="16"/>
<rect class="fb" x="223" y="52" width="16" height="16"/>
<rect class="box" x="239" y="52" width="16" height="16"/>
<rect class="fc" x="191" y="68" width="16" height="16"/>
<rect class="box" x="207" y="68" width="16" height="16"/>
<rect class="box" x="223" y="68" width="16" height="16"/>
<rect class="box" x="239" y="68" width="16" height="16"/>
<rect class="fk" x="191" y="84" width="16" height="16"/>
<rect class="fk" x="207" y="84" width="16" height="16"/>
<rect class="box" x="223" y="84" width="16" height="16"/>
<rect class="box" x="239" y="84" width="16" height="16"/>
<rect class="fa" x="191" y="100" width="16" height="16"/>
<rect class="fa" x="207" y="100" width="16" height="16"/>
<rect class="fa" x="223" y="100" width="16" height="16"/>
<rect class="box" x="239" y="100" width="16" height="16"/>
<rect class="fb" x="191" y="116" width="16" height="16"/>
<rect class="box" x="207" y="116" width="16" height="16"/>
<rect class="box" x="223" y="116" width="16" height="16"/>
<rect class="box" x="239" y="116" width="16" height="16"/>
<rect class="fc" x="191" y="132" width="16" height="16"/>
<rect class="fc" x="207" y="132" width="16" height="16"/>
<rect class="box" x="223" y="132" width="16" height="16"/>
<rect class="box" x="239" y="132" width="16" height="16"/>
<rect class="fk" x="191" y="148" width="16" height="16"/>
<rect class="box" x="207" y="148" width="16" height="16"/>
<rect class="box" x="223" y="148" width="16" height="16"/>
<rect class="box" x="239" y="148" width="16" height="16"/>
<text x="223" y="180" text-anchor="middle" dominant-baseline="central" class="sm">細粒度</text>
<text x="309" y="14" text-anchor="middle" dominant-baseline="central" class="sm mono">SMT</text>
<rect class="fa" x="277" y="36" width="16" height="16"/>
<rect class="fa" x="293" y="36" width="16" height="16"/>
<rect class="fb" x="309" y="36" width="16" height="16"/>
<rect class="fc" x="325" y="36" width="16" height="16"/>
<rect class="fb" x="277" y="52" width="16" height="16"/>
<rect class="fb" x="293" y="52" width="16" height="16"/>
<rect class="fk" x="309" y="52" width="16" height="16"/>
<rect class="fk" x="325" y="52" width="16" height="16"/>
<rect class="fc" x="277" y="68" width="16" height="16"/>
<rect class="fa" x="293" y="68" width="16" height="16"/>
<rect class="fa" x="309" y="68" width="16" height="16"/>
<rect class="box" x="325" y="68" width="16" height="16"/>
<rect class="fk" x="277" y="84" width="16" height="16"/>
<rect class="fk" x="293" y="84" width="16" height="16"/>
<rect class="fb" x="309" y="84" width="16" height="16"/>
<rect class="fc" x="325" y="84" width="16" height="16"/>
<rect class="fa" x="277" y="100" width="16" height="16"/>
<rect class="fb" x="293" y="100" width="16" height="16"/>
<rect class="fb" x="309" y="100" width="16" height="16"/>
<rect class="fc" x="325" y="100" width="16" height="16"/>
<rect class="fc" x="277" y="116" width="16" height="16"/>
<rect class="fk" x="293" y="116" width="16" height="16"/>
<rect class="fk" x="309" y="116" width="16" height="16"/>
<rect class="fa" x="325" y="116" width="16" height="16"/>
<rect class="fb" x="277" y="132" width="16" height="16"/>
<rect class="fb" x="293" y="132" width="16" height="16"/>
<rect class="fc" x="309" y="132" width="16" height="16"/>
<rect class="box" x="325" y="132" width="16" height="16"/>
<rect class="fa" x="277" y="148" width="16" height="16"/>
<rect class="fk" x="293" y="148" width="16" height="16"/>
<rect class="fk" x="309" y="148" width="16" height="16"/>
<rect class="fc" x="325" y="148" width="16" height="16"/>
<text x="309" y="180" text-anchor="middle" dominant-baseline="central" class="sm">同時多執行緒</text>
<rect class="fa" x="40" y="226" width="14" height="14"/>
<text x="60" y="233" text-anchor="start" dominant-baseline="central" class="sm mono">T1</text>
<rect class="fb" x="102" y="226" width="14" height="14"/>
<text x="122" y="233" text-anchor="start" dominant-baseline="central" class="sm mono">T2</text>
<rect class="fc" x="164" y="226" width="14" height="14"/>
<text x="184" y="233" text-anchor="start" dominant-baseline="central" class="sm mono">T3</text>
<rect class="fk" x="226" y="226" width="14" height="14"/>
<text x="246" y="233" text-anchor="start" dominant-baseline="central" class="sm mono">T4</text>
<rect class="box" x="288" y="226" width="14" height="14"/>
<text x="308" y="233" text-anchor="start" dominant-baseline="central" class="sm">浪費</text>
</svg>
<figcaption>每一列是一個 cycle、4 格是 4 個 issue slot；顏色是不同 thread，白格是浪費</figcaption>
</figure>

| 做法 | 什麼時候換 thread | 好處 | 代價 |
|---|---|---|---|
| coarse-grained（粗粒度） | 遇到很長的 stall（例如 cache miss 要到記憶體）才換 | 單一 thread 幾乎不會變慢 | 換的時候 pipeline 要重新填，短的 stall 藏不住 |
| fine-grained（細粒度） | 每個 cycle 都換，輪流發（在等的 thread 跳過） | 短的、長的 stall 都藏得住 | 單一 thread 變慢：要等其他 thread 輪一圈 |
| SMT（同時多執行緒） | 同一個 cycle 就從好幾個 thread 發指令 | 整個 cycle 空著（垂直浪費）和一個 cycle 沒填滿（水平浪費）都能補 | 需要多發射、動態排程的處理器，硬體最複雜 |

題目的 **fixed switching** 就是 fine-grained；**data-dependent switching**（卡住才換）比較像 coarse-grained 的「遇到事件才換」，只是題目假設換 thread 不用代價。

**硬體要多準備什麼**：每個 thread 都要有自己的 **PC 和一整組暫存器**；cache、ALU 這些共用。切換由硬體做，比 OS 的 context switch 快得多，所以 fine-grained 可以每個 cycle 都換。

!!! key "多執行緒題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 單一 thread 一輪幾個 cycle | 一條一條排時間：要等資料的指令，跳到資料好的那個 cycle |
    | fixed switching 要幾個 thread | 每組相依：距離 $d$ 條、延遲 $L$ → $N\ge\lceil L/d\rceil$，取最大的 |
    | data-dependent 要幾個 thread | 一輪的 cycle 數 $P$、發出的指令數 $I$ → $N=\lceil P/I\rceil$ |
    | 是哪一種多執行緒 | 同一個 cycle 混不同 thread → SMT；每個 cycle 換 → fine；長 stall 才換 → coarse |

    名詞對照：hardware multithreading（硬體多執行緒）、issue slot（發射槽）、SMT（simultaneous multithreading）、thread-level parallelism（執行緒層級平行）。

!!! read "還不懂？看別人怎麼講"
    - **英文講義**：Onur Mutlu〈[Fine-Grained Multithreading](https://safari.ethz.ch/architecture/fall2020/lib/exe/fetch.php?media=onur-comparch-fall2020-lecture28-fgmt-afterlecture.pdf)〉（ETH 計算機結構第 28 講）。112、114 年的多執行緒題就是這門課的風格。
    - **練習**：[MIT 6.823 Problem Set 10](https://csg.csail.mit.edu/6.823S21/StudyMaterials/quiz4/pset10.pdf)（[解答](https://csg.csail.mit.edu/6.823S21/StudyMaterials/quiz4/pset10_sol.pdf)）有跟 112 Q3、114 Q5 一樣的 fixed／data-dependent switching 題目。

#### 換你試試

同樣的迴圈，LD 改成 6 個 cycle。

**T-1.** 固定輪流需要幾個 thread？

??? quiz "看答案"
    ADD 距 LD 1 條：$N\ge6$，6 個。

**T-2.** 卡住才換需要幾個 thread？

??? quiz "看答案"
    一輪：LD（0）、ADD（6）、BNE（7）、下一輪 LD（8）→ 週期 8、3 條指令，$\lceil8/3\rceil=3$ 個。

### 6.1 兩種切換方式 {#u6-1}

- **Fixed switching（fine-grained，round-robin）**：每個 cycle 換下一個 thread，$N$ 個 thread 時每個 thread 每 $N$ 個 cycle 發一條。相依距離為 $d$ 條指令的兩條指令，時間間隔是 $dN$，必須 $\ge$ 前一條的延遲。**$N=\max\lceil\text{延遲}/d\rceil$**。
- **Data-dependent switching（switch-on-stall）**：一個 thread 一直跑到要 stall 才換。先算一個 thread 每輪「週期長度」與「發出的指令數」，**$N=\lceil\text{週期長度}/\text{每輪指令數}\rceil$**。

!!! example "114 Q5（18%）：LD 13 cycle、整數加 1、FADD 6、branch 1；迴圈 LD f2 / ADDI x1 / FADD f3,f3,f2 / BNE f2,f4"
    **5.1 Fixed**：

    - FADD 用到 LD 的 f2，距離 2：$2N\ge13$ → $N\ge7$
    - BNE 用到 f2，距離 3：$3N\ge13$ → $N\ge5$
    - 下一輪 FADD 用到這輪的 f3，距離 4：$4N\ge6$ → $N\ge2$

    取最大，**7 個 thread**。

    **5.1 Data-dependent**：一個 thread 的一輪是 LD（第 0 cycle）、ADDI（1）、FADD 要等到 13、BNE（14）、下一輪 LD（15）。週期 15 個 cycle、發 4 條指令 → $\lceil15/4\rceil=$ **4 個 thread**。

    **5.2 LD 改成 1 cycle**：Fixed 只剩 FADD 對 FADD：$4N\ge6$ → **2 個**。Data-dependent：每輪受 FADD 間隔 6 cycle 限制，6 cycle 發 4 條 → $\lceil6/4\rceil=$ **2 個**。

!!! example "112 Q3（15%）：linked list 走訪，LW 50 cycle、沒有 cache、load/store 非阻塞"
    程式：LW x3,0(x1) / LW x4,4(x1) / SEQ x3,x3,x2 / BNEZ x3,end / ADD x1,x0,x4 / BNEZ x4,loop

    3.1 單 thread 一輪：LW（1）、LW（2）、SEQ 要等 x3 到第 51、BNEZ 52、ADD 53、BNEZ 54，下一輪 LW 在 55 → **每輪 54 cycle**。

    3.2 Fixed：SEQ 距離第一個 LW 2 條，$2N\ge50$ → **25 個 thread**。（ADD 距第二個 LW 3 條，$3N\ge50$ → 17，較小。）

    3.3 Data-dependent：每輪 54 cycle、發 6 條指令 → $\lceil54/6\rceil=$ **9 個 thread**。

    MIT 6.823 的 Problem Set 10 有一模一樣的題目，可以拿來練（連結在最後）。

### 6.2 觀念小考 {#u6-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 哪一種做法可以在**同一個 cycle** 發出不同 thread 的指令？

1. coarse-grained
2. fine-grained
3. SMT
4. 三種都不行

??? quiz "看解析"
    **C**。SMT 在多發射的處理器上，同一個 cycle 的幾個 issue slot 可以分給不同 thread。fine-grained 每個 cycle 只發一個 thread 的指令，只是每個 cycle 換人。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** fine-grained（每個 cycle 換 thread）最大的缺點是？

1. 長的 stall 藏不住
2. 單一 thread 的執行變慢
3. 一定要亂序執行的處理器
4. 換 thread 時要清空 pipeline

??? quiz "看解析"
    **B**。每個 cycle 都輪到別人，一個本來可以連續跑的 thread，也要等其他 thread 輪一圈。A、D 是 coarse-grained 的缺點；C 是 SMT 的需求。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 硬體多執行緒，每個 thread 一定要有自己的什麼？

1. L1 cache
2. ALU
3. 分支預測器
4. PC 和暫存器

??? quiz "看解析"
    **D**。這是 thread 的狀態，換人時不能被別人覆蓋。cache、ALU、分支預測器都可以共用：共用會互相干擾、變慢，但不會算錯。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** fixed switching，LD 的延遲是 12，用到它的指令跟 LD 距離 3 條。至少要幾個 thread？

1. 4
2. 3
3. 12
4. 36

??? quiz "看解析"
    **A**。$N$ 個 thread 輪流時，距離 3 條的兩條指令相隔 $3N$ 個 cycle：$3N\ge12$，$N\ge4$。C 是把距離當成 1 條。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** data-dependent switching：一個 thread 一輪 21 個 cycle、發 5 條指令。至少要幾個 thread，才能每個 cycle 都有指令發？

1. 4
2. 5
3. 21
4. 6

??? quiz "看解析"
    **B**。$21\div5=4.2$：4 個 thread 一輪只發 20 條，還空 1 個 cycle，所以要無條件進位，$\lceil21/5\rceil=5$。

</div>

<div markdown="1">

**W-1.** 每個 thread 跑下面的迴圈。延遲：LD 8、FMUL 4、FADD 4、整數指令和 branch 1（延遲 $L$ 表示用到結果的指令，最早在 $L$ 個 cycle 後發）。(a) fixed switching 要幾個 thread？(b) data-dependent switching 呢？

```text
LD    f1, 0(x1)
ADDI  x1, x1, 8
FMUL  f2, f1, f0
FADD  f3, f3, f2
BNE   x1, x2, loop
```

</div>

??? quiz "看參考答案"
    **(a) fixed：4 個**

    | 相依 | 距離 | 條件 |
    |---|---|---|
    | LD → FMUL（f1） | 2 條 | $2N\ge8$ → $N\ge4$ |
    | FMUL → FADD（f2） | 1 條 | $N\ge4$ |
    | FADD → 下一輪 FADD（f3） | 5 條 | $5N\ge4$ → $N\ge1$ |
    | ADDI → BNE、下一輪 LD（x1） | 3、4 條 | 延遲 1，一定夠 |

    取最大的，$N=4$。

    **(b) data-dependent：3 個**。單一 thread 一輪：LD（0）、ADDI（1）、FMUL 要等 f1 到第 8 個 cycle、FADD 要等 f2 到 12、BNE（13）、下一輪 LD（14）。週期 14 個 cycle、發 5 條 → $\lceil14/5\rceil=3$。

    我寫了一個小模擬器跑過，兩個答案都對；用它重算 114 Q5 和 112 Q3，結果也跟上面一樣。

**W-2.** 比較 coarse-grained、fine-grained、SMT 各在什麼時候換 thread。為什麼 SMT 一定要搭配多發射的處理器？

??? quiz "看參考答案"
    | 做法 | 什麼時候換 | 補得到哪種浪費 |
    |---|---|---|
    | coarse-grained | 遇到很長的 stall 才換 | 長 stall 造成的整段空白 |
    | fine-grained | 每個 cycle 都換 | 每個 cycle 都有人發，整列空白（垂直浪費）不見 |
    | SMT | 不用換：同一個 cycle 混好幾個 thread | 垂直浪費和一個 cycle 沒填滿的水平浪費都補 |

    SMT 要在同一個 cycle 發好幾條**不同 thread** 的指令，處理器本來就要能一次發多條（multiple issue），還要有動態排程、暫存器重新命名，才能把不同 thread 的指令混在一起發。單發射的處理器每個 cycle 只發一條，沒有水平浪費可以補，最多做到 fine-grained。

### 6.3 換數字練習 {#u6-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：需要幾個 thread

**做法**：fixed：每組相依 $N\ge\lceil L/d\rceil$ 取最大；data-dependent：排出一輪的 cycle 數 $P$ 和指令數 $I$，$\lceil P/I\rceil$。

**P-1.** LD 延遲 6；迴圈是 LD r1 / ADD r2, r1 / BNE。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（6 個）**：ADD 跟 LD 距離 1 條：$N\ge6$。
    - **單一 thread 一輪（8 cycle）**：LD（0）、ADD（6）、BNE（7），下一輪的第一條在 8。
    - **data-dependent（3 個）**：$\lceil 8/3\rceil=3$。

    我用模擬器跑過，兩個答案都對。


**P-2.** LD 延遲 10；迴圈是 LD r1 / ADDI r3 / ADD r2, r1 / BNE。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（5 個）**：ADD 跟 LD 距離 2 條：$2N\ge10$，$N\ge5$。
    - **單一 thread 一輪（12 cycle）**：LD（0）、ADDI（1）、ADD（10）、BNE（11），下一輪的第一條在 12。
    - **data-dependent（3 個）**：$\lceil 12/4\rceil=3$。

    我用模擬器跑過，兩個答案都對。


**P-3.** LD 延遲 8、FMUL 延遲 5；迴圈是 LD f1 / FMUL f2, f1 / FADD f3, f2 / BNE。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（8 個）**：FMUL 跟 LD 距離 1：$N\ge8$；FADD 跟 FMUL 距離 1：$N\ge5$；取大的。
    - **單一 thread 一輪（15 cycle）**：LD（0）、FMUL（8）、FADD（13）、BNE（14），下一輪的第一條在 15。
    - **data-dependent（4 個）**：$\lceil 15/4\rceil=4$。

    我用模擬器跑過，兩個答案都對。


**P-4.** LD 延遲 20；迴圈是 LD r1 / X / Y / ADD r2, r1 / BNE（X、Y 跟 r1 無關）。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（7 個）**：ADD 跟 LD 距離 3：$3N\ge20$，$N\ge7$。
    - **單一 thread 一輪（22 cycle）**：LD（0）、X（1）、Y（2）、ADD（20）、BNE（21），下一輪的第一條在 22。
    - **data-dependent（5 個）**：$\lceil 22/5\rceil=5$。

    我用模擬器跑過，兩個答案都對。


**P-5.** 兩個 LD 延遲都是 4；迴圈是 LD r1 / LD r2 / ADD r3, r1, r2 / BNE。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（4 個）**：ADD 跟第一個 LD 距離 2：$2N\ge4$；跟第二個 LD 距離 1：$N\ge4$；取大的。
    - **單一 thread 一輪（7 cycle）**：LD（0）、LD（1）、ADD（5）、BNE（6），下一輪的第一條在 7。
    - **data-dependent（2 個）**：$\lceil 7/4\rceil=2$。

    我用模擬器跑過，兩個答案都對。


**P-6.** FADD 延遲 4，而且下一輪的 FADD 要用這一輪的結果；迴圈是 FADD f1, f1, f2 / ADDI / BNE。fixed switching 和 data-dependent switching 各需要幾個 thread？

??? quiz "看完整解答"
    - **fixed switching（2 個）**：下一輪的 FADD 跟這一輪距離 3 條：$3N\ge4$，$N\ge2$。
    - **單一 thread 一輪（4 cycle）**：FADD（0）、ADDI（1）、BNE（2），下一輪的第一條在 4。
    - **data-dependent（2 個）**：$\lceil 4/3\rceil=2$。

    我用模擬器跑過，兩個答案都對。


### 6.4 考古題變化題 {#u6-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 114 Q5・換數字）LD 要 10 個 cycle、整數加法 1、FADD 4、branch 1。迴圈是 `LD f2` / `ADDI x1` / `FADD f3,f3,f2` / `BNE f2,f4`。(1) Fixed（每個 cycle 輪流換 thread）至少要幾個 thread 才不會停？(2) Data-dependent（等待時才換）至少要幾個 thread？

??? quiz "看完整解答"
    - **跟原題差在哪**：LD 從 13 變 10、FADD 從 6 變 4，最大的限制還是 LD → FADD。
    - **(1) Fixed**：$N$ 個 thread 時，同一個 thread 相隔 $d$ 條指令的時間是 $dN$ 個 cycle，要 $\ge$ 延遲：
        - FADD 用 LD 的 f2，距離 2：$2N\ge10$ → $N\ge5$
        - BNE 用 f2，距離 3：$3N\ge10$ → $N\ge4$
        - 下一輪 FADD 用這輪的 f3，距離 4：$4N\ge4$ → $N\ge1$
        - 取最大，**5 個 thread**。
    - **(2) Data-dependent**：一個 thread 的一輪是 LD（第 0 cycle）、ADDI（1）、FADD 要等到第 10 個 cycle、BNE（11）、下一輪 LD（12）。一輪 12 個 cycle、發 4 條指令，要 $\lceil12/4\rceil=$ **3 個 thread** 才能把每個 cycle 填滿。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 112 Q3・換數字）同一個 linked list 走訪程式（`LW x3,0(x1)` / `LW x4,4(x1)` / `SEQ x3,x3,x2` / `BNEZ x3,end` / `ADD x1,x0,x4` / `BNEZ x4,loop`），LW 改成 40 個 cycle，其他 1 個 cycle。(1) 單一 thread 每一輪幾個 cycle？(2) Fixed 至少幾個 thread？(3) Data-dependent 至少幾個 thread？

??? quiz "看完整解答"
    - **跟原題差在哪**：LW 從 50 變 40，三小題都要重算。
    - **(1)**：LW（1）、LW（2）、SEQ 要等 x3 到第 41 個 cycle、BNEZ 42、ADD 43、BNEZ 44，下一輪 LW 在 45 → **每輪 44 個 cycle**。
    - **(2) Fixed**：SEQ 距離第一個 LW 2 條，$2N\ge40$ → **20 個 thread**（ADD 距第二個 LW 3 條，$3N\ge40$ → 14，比較小）。
    - **(3) Data-dependent**：每輪 44 個 cycle、發 6 條指令 → $\lceil44/6\rceil=$ **8 個 thread**。

    我用程式重算過每一步，答案一樣。


### 單元 6 小考 {#u6-quiz}

**6-1.** 迴圈只有兩條相依指令：LD（延遲 20）、緊接著用它的 ADD，再加一條 BNE。Fixed switching 需要幾個 thread？

??? quiz "看答案"
    Fixed switching：$N$ 個 thread 輪流，同一個 thread 相鄰的兩條指令相隔 $N$ 個 cycle。ADD 緊接在 LD 後面（距離 1 條），要等 LD 的 20 cycle：$1\times N\ge20$ → **20 個 thread**。

    （BNE 不依賴 LD，不會讓需求變大。）

## 單元 7：DRAM 與資料重用 {#u7}

!!! key "一句話重點"
    DRAM 的電容會漏電，每一列都要在 retention time 內 refresh 一次。refresh 會佔用 command bus 和 bank，這就是它的效能成本。

### 7.0 觀念課：會漏電的記憶體 {#u7-0}

#### DRAM 長什麼樣：channel、rank、bank、列

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="左邊：一個 channel 裡有好幾個 rank，每個 rank 有好幾個 bank。右邊：一個 bank 是一格一格排成的二維陣列，讀寫時先把一整列讀進 row buffer，再從 row buffer 取需要的那幾格。refresh 也是一列一列做。">
<rect class="box" x="6" y="22" width="150" height="160" rx="8"/>
<text x="81" y="12" text-anchor="middle" dominant-baseline="central" class="sm mono">channel</text>
<rect class="fb" x="16" y="40" width="130" height="58" rx="6"/>
<text x="81" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono tb">rank 0</text>
<rect class="box" x="24" y="64" width="24" height="26" rx="3"/>
<text x="36" y="77" text-anchor="middle" dominant-baseline="central" class="sm mono">B0</text>
<rect class="box" x="54" y="64" width="24" height="26" rx="3"/>
<text x="66" y="77" text-anchor="middle" dominant-baseline="central" class="sm mono">B1</text>
<rect class="fa" x="84" y="64" width="24" height="26" rx="3"/>
<text x="96" y="77" text-anchor="middle" dominant-baseline="central" class="sm mono">B2</text>
<rect class="box" x="114" y="64" width="24" height="26" rx="3"/>
<text x="126" y="77" text-anchor="middle" dominant-baseline="central" class="sm mono">B3</text>
<rect class="fb" x="16" y="112" width="130" height="58" rx="6"/>
<text x="81" y="124" text-anchor="middle" dominant-baseline="central" class="sm mono tb">rank 1</text>
<rect class="box" x="24" y="136" width="24" height="26" rx="3"/>
<text x="36" y="149" text-anchor="middle" dominant-baseline="central" class="sm mono">B0</text>
<rect class="box" x="54" y="136" width="24" height="26" rx="3"/>
<text x="66" y="149" text-anchor="middle" dominant-baseline="central" class="sm mono">B1</text>
<rect class="box" x="84" y="136" width="24" height="26" rx="3"/>
<text x="96" y="149" text-anchor="middle" dominant-baseline="central" class="sm mono">B2</text>
<rect class="box" x="114" y="136" width="24" height="26" rx="3"/>
<text x="126" y="149" text-anchor="middle" dominant-baseline="central" class="sm mono">B3</text>
<line class="dash" x1="108" y1="64" x2="184" y2="30"/>
<line class="dash" x1="108" y1="90" x2="184" y2="140"/>
<rect class="box" x="184" y="30" width="20" height="18"/>
<rect class="box" x="204" y="30" width="20" height="18"/>
<rect class="box" x="224" y="30" width="20" height="18"/>
<rect class="box" x="244" y="30" width="20" height="18"/>
<rect class="box" x="264" y="30" width="20" height="18"/>
<rect class="box" x="284" y="30" width="20" height="18"/>
<rect class="box" x="304" y="30" width="20" height="18"/>
<rect class="box" x="324" y="30" width="20" height="18"/>
<rect class="box" x="184" y="48" width="20" height="18"/>
<rect class="box" x="204" y="48" width="20" height="18"/>
<rect class="box" x="224" y="48" width="20" height="18"/>
<rect class="box" x="244" y="48" width="20" height="18"/>
<rect class="box" x="264" y="48" width="20" height="18"/>
<rect class="box" x="284" y="48" width="20" height="18"/>
<rect class="box" x="304" y="48" width="20" height="18"/>
<rect class="box" x="324" y="48" width="20" height="18"/>
<rect class="box" x="184" y="66" width="20" height="18"/>
<rect class="box" x="204" y="66" width="20" height="18"/>
<rect class="box" x="224" y="66" width="20" height="18"/>
<rect class="box" x="244" y="66" width="20" height="18"/>
<rect class="box" x="264" y="66" width="20" height="18"/>
<rect class="box" x="284" y="66" width="20" height="18"/>
<rect class="box" x="304" y="66" width="20" height="18"/>
<rect class="box" x="324" y="66" width="20" height="18"/>
<rect class="fa" x="184" y="84" width="20" height="18"/>
<rect class="fa" x="204" y="84" width="20" height="18"/>
<rect class="fa" x="224" y="84" width="20" height="18"/>
<rect class="fa" x="244" y="84" width="20" height="18"/>
<rect class="fa" x="264" y="84" width="20" height="18"/>
<rect class="fa" x="284" y="84" width="20" height="18"/>
<rect class="fa" x="304" y="84" width="20" height="18"/>
<rect class="fa" x="324" y="84" width="20" height="18"/>
<rect class="box" x="184" y="102" width="20" height="18"/>
<rect class="box" x="204" y="102" width="20" height="18"/>
<rect class="box" x="224" y="102" width="20" height="18"/>
<rect class="box" x="244" y="102" width="20" height="18"/>
<rect class="box" x="264" y="102" width="20" height="18"/>
<rect class="box" x="284" y="102" width="20" height="18"/>
<rect class="box" x="304" y="102" width="20" height="18"/>
<rect class="box" x="324" y="102" width="20" height="18"/>
<rect class="box" x="184" y="120" width="20" height="18"/>
<rect class="box" x="204" y="120" width="20" height="18"/>
<rect class="box" x="224" y="120" width="20" height="18"/>
<rect class="box" x="244" y="120" width="20" height="18"/>
<rect class="box" x="264" y="120" width="20" height="18"/>
<rect class="box" x="284" y="120" width="20" height="18"/>
<rect class="box" x="304" y="120" width="20" height="18"/>
<rect class="box" x="324" y="120" width="20" height="18"/>
<text x="264" y="16" text-anchor="middle" dominant-baseline="central" class="sm">bank：列 × 行</text>
<text x="178" y="93" text-anchor="end" dominant-baseline="central" class="sm ta">列</text>
<line class="arw-a" x1="264" y1="140" x2="264.0" y2="154.0"/>
<polygon class="ah-a" points="264.0,162.0 259.5,154.0 268.5,154.0"/>
<rect class="fk" x="184" y="164" width="160" height="22" rx="3"/>
<text x="264" y="175" text-anchor="middle" dominant-baseline="central" class="sm mono">row buffer</text>
<text x="264" y="202" text-anchor="middle" dominant-baseline="central" class="sm">一次讀出一整列</text>
</svg>
<figcaption>一個 bank 是一張「列 × 行」的表；讀寫和 refresh 都是一次處理一整列</figcaption>
</figure>

- **channel**：一組獨立的匯流排，有自己的 command bus，不同 channel 可以同時工作。
- **rank**：掛在同一個 channel 上的一組晶片，輪流使用這個 channel。
- **bank**：rank 裡可以各自獨立動作的單位；每個 bank 是一個「列 × 行」的二維陣列。
- **讀寫一格的步驟**：先 **activate**（把整列讀進 row buffer）→ 再 **read／write**（從 row buffer 取那幾行）→ 要換列之前 **precharge**（關掉這一列）。
- **row buffer hit**：要的資料剛好在已經打開的那一列，直接讀，最快；**row buffer conflict**：打開的是別列，要先 precharge 再 activate，最慢。

所以總列數 ＝ channel 數 × 每個 channel 的 rank 數 × 每個 rank 的 bank 數 × 每個 bank 的列數，[7.1](#u7-1) 的 112 Q2 就是這樣算。

#### DRAM 為什麼要 refresh

DRAM 的每個位元是一顆很小的電容，有電是 1、沒電是 0。電容會**慢慢漏電**，大約 64 ms 後就分不出 0 和 1。所以記憶體控制器必須在 64 ms 內，把每一列（row）讀出來再寫回去一次，這叫 **refresh**。

refresh 有兩個成本：

- refresh 的命令要佔用**命令匯流排**（command bus）一段時間，這段時間不能送別的命令。
- 正在 refresh 的那個 **bank** 不能被讀寫。

#### 使用率怎麼算

$$\text{使用率}=\frac{\text{被 refresh 佔用的總時間}}{\text{這段時間}}$$

**小例子**：1 個 bank、1000 列，每次 refresh 佔用 bus 10 ns，每 64 ms 要全部 refresh 一次。

64 ms 內被佔用 $1000\times10\text{ ns}=10\ \mu\text{s}$，使用率 $=\frac{10\ \mu\text{s}}{64\text{ ms}}\approx0.016\%$。

數字很小，但記憶體越大，列數越多（考題常是 $2^{19}$ 列以上），使用率就跟著變大到好幾 %，而且 bank 被佔用時讀寫都要等。

**考試技巧**：數字留成 2 的次方和 10 的次方，例如 $64\text{ ms}=2^6\times10^6$ ns，就能約分不用計算機。

#### 資料重用：同一個東西多久會再用到

SRAM／cache 很小，只能留住「很快又會用到」的資料。

```text
for i in 0..2:
  for j in 0..2:
    use A[i] * B[j]
```

存取順序：A0B0 A0B1 A0B2 A1B0 A1B1 A1B2 …

- A[i] 在內層迴圈一直用同一個 → 每次都馬上重用，**RI ＝ 1**，放一個暫存器就夠
- B[j] 每 3 次才輪回同一個 → **RI ＝ 3**，要留住全部 3 個 B 才有重用

<figure class="fig">
<svg viewBox="0 0 360 166" role="img" aria-label="迴圈 i 在外、j 在內，依序用 A0B0、A0B1、A0B2、A1B0……。A 的同一個元素連續用 3 次，每次都是馬上再用（RI 1）；B 的同一個元素每隔 3 次才再用到（RI 3）。">
<rect class="fa" x="46" y="44" width="30" height="26" rx="3"/>
<text x="61" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono ta">A0</text>
<rect class="fa" x="46" y="100" width="30" height="26" rx="3"/>
<text x="61" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono ta">B0</text>
<text x="61" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="fa" x="80" y="44" width="30" height="26" rx="3"/>
<text x="95" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono ta">A0</text>
<rect class="fb" x="80" y="100" width="30" height="26" rx="3"/>
<text x="95" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tb">B1</text>
<text x="95" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="fa" x="114" y="44" width="30" height="26" rx="3"/>
<text x="129" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono ta">A0</text>
<rect class="fc" x="114" y="100" width="30" height="26" rx="3"/>
<text x="129" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tc">B2</text>
<text x="129" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="fb" x="148" y="44" width="30" height="26" rx="3"/>
<text x="163" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fa" x="148" y="100" width="30" height="26" rx="3"/>
<text x="163" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono ta">B0</text>
<text x="163" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="182" y="44" width="30" height="26" rx="3"/>
<text x="197" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="182" y="100" width="30" height="26" rx="3"/>
<text x="197" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tb">B1</text>
<text x="197" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="fb" x="216" y="44" width="30" height="26" rx="3"/>
<text x="231" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fc" x="216" y="100" width="30" height="26" rx="3"/>
<text x="231" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tc">B2</text>
<text x="231" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="fc" x="250" y="44" width="30" height="26" rx="3"/>
<text x="265" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tc">A2</text>
<rect class="fa" x="250" y="100" width="30" height="26" rx="3"/>
<text x="265" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono ta">B0</text>
<text x="265" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<rect class="fc" x="284" y="44" width="30" height="26" rx="3"/>
<text x="299" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tc">A2</text>
<rect class="fb" x="284" y="100" width="30" height="26" rx="3"/>
<text x="299" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tb">B1</text>
<text x="299" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="fc" x="318" y="44" width="30" height="26" rx="3"/>
<text x="333" y="57" text-anchor="middle" dominant-baseline="central" class="sm mono tc">A2</text>
<rect class="fc" x="318" y="100" width="30" height="26" rx="3"/>
<text x="333" y="113" text-anchor="middle" dominant-baseline="central" class="sm mono tc">B2</text>
<text x="333" y="84" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<text x="38" y="57" text-anchor="end" dominant-baseline="central" class="sm mono">A</text>
<text x="38" y="113" text-anchor="end" dominant-baseline="central" class="sm mono">B</text>
<text x="38" y="84" text-anchor="end" dominant-baseline="central" class="sm">第幾次</text>
<path class="arw-a" d="M65,42 Q78,30 86.6,37.9"/>
<polygon class="ah-a" points="91.0,42.0 84.2,40.5 89.0,35.4"/>
<path class="arw-a" d="M99,42 Q112,30 120.6,37.9"/>
<polygon class="ah-a" points="125.0,42.0 118.2,40.5 123.0,35.4"/>
<text x="95" y="18" text-anchor="middle" dominant-baseline="central" class="sm ta">馬上再用：RI 1</text>
<path class="arw-a" d="M61,128 Q112,152 156.7,131.0"/>
<polygon class="ah-a" points="163.0,128.0 158.4,134.6 155.0,127.4"/>
<path class="arw-a" d="M163,128 Q214,152 258.7,131.0"/>
<polygon class="ah-a" points="265.0,128.0 260.4,134.6 257.0,127.4"/>
<text x="269" y="150" text-anchor="start" dominant-baseline="central" class="sm ta">隔 3 次：RI 3</text>
</svg>
<figcaption>同一個顏色是同一個元素：A 一用完馬上再用，B 要隔 3 次才輪回來</figcaption>
</figure>

**迴圈順序決定誰的 RI 小**。考題要你選迴圈順序、分配 SRAM，原則是：RI 小於 SRAM 容量的資料才留得住，留得住的資料就不用一直回 DRAM 讀。

!!! key "DRAM 題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 一段時間內 refresh 幾次 | 總列數 ×（這段時間 ÷ refresh 間隔） |
    | command bus 使用率 | 這條 bus 負責的 refresh 次數 × 每次佔用時間 ÷ 這段時間（每個 channel 各算各的） |
    | bank 使用率 | 一個 bank 的列數 × 輪數 × 每次佔用 bank 的時間 ÷ 這段時間 |
    | 部分列可以比較久才 refresh | 次數變成原本的 $\sum\left(\text{比例}\times\frac{\text{原間隔}}{\text{新間隔}}\right)$ 倍 |
    | 迴圈的 RI | 同一個元素兩次被用到之間，用過幾個不同的元素；RI 1 放暫存器，RI ≤ SRAM 容量才留得住 |

    名詞對照：refresh（更新）、retention time（資料保存時間）、row buffer（列緩衝區）、activate／precharge（開列／關列）、reuse interval（重用間隔）。

!!! read "還不懂？看別人怎麼講"
    - **英文**：〈[Retrospective: RAIDR](https://arxiv.org/abs/2306.16024)〉（Mutlu 團隊）：114 Q1.2「70% 的列可以 256 ms 才 refresh」就是 RAIDR 的想法：把列依保存時間分組，各組用不同的 refresh 頻率。
    - **練習**：[ETH 計算機結構考古題（附詳解）](https://safari.ethz.ch/architecture/fall2022/doku.php?id=exams)，可以找 DRAM refresh 相關的題目練習。

#### 換你試試

**T-1.** 4 個 bank × 1024 列，每次 refresh 佔 bus 5 ns，64 ms 一輪，使用率？

??? quiz "看答案"
    $\frac{4096\times5\text{ ns}}{64\text{ ms}}=\frac{20480}{64\times10^6}=0.032\%$。

**T-2.** 上面的迴圈把 i、j 交換（j 在外、i 在內），A 和 B 的 RI 各是多少？

??? quiz "看答案"
    B[j] 在內層固定 → RI 1；A[i] 每 3 次輪回 → RI 3。

### 7.1 Refresh 使用率 {#u7-1}

$$\text{使用率}=\frac{\text{refresh 次數}\times\text{每次佔用時間}}{\text{期間長度}}$$

!!! example "114 Q1（18%）：8 banks × $2^{16}$ 列，每次 refresh 佔 command bus 5 ns"
    1.1 64 ms 內要 refresh $8\times2^{16}=2^{19}$ 次：
    $$\begin{aligned}&\frac{2^{19}\times5\text{ ns}}{64\text{ ms}}\\&=\frac{2^{19}\times5}{2^6\times10^6}\\&=\frac{2^{13}\times5}{10^6}=4.096\%\end{aligned}$$

    1.2 70% 的列只要 256 ms 一次：在同樣的時間裡，這些列的 refresh 次數只剩 $\frac{64}{256}=\frac14$；另外 30% 不變。refresh 總次數變成原本的 $0.3\times1+0.7\times\frac14=0.475$ 倍。

    新的使用率 $=4.096\%\times0.475\approx1.95\%$，**減少 $1-0.475=52.5\%$**。

    這就是 Mutlu 團隊的 RAIDR 想法：依各列的保存時間分組 refresh。

!!! example "112 Q2（15%）：4 channel × 2 rank × 8 bank × 32K 列，64 ms，command bus 5 ns、bank 40 ns，期間 1.024 秒"
    2.1 總列數 $2^2\times2\times2^3\times2^{15}=2^{21}$；1.024 秒有 $1.024/0.064=16$ 個 64 ms → refresh 共 $2^{21}\times16=2^{25}$ 次。

    2.2 每個 channel 有自己的 command bus，負擔 $2^{25}/4=2^{23}$ 次：$\frac{2^{23}\times5\text{ ns}}{1.024\text{ s}}=\frac{2^{23}\times5}{2^{10}\times10^6}=4.096\%$。

    2.3 每個 bank $2^{15}\times16=2^{19}$ 次 × 40 ns：$\frac{2^{19}\times40}{2^{10}\times10^6}=2.048\%$。

### 7.2 資料重用與迴圈順序 {#u7-2}

!!! example "112 Q4（15%）：矩陣乘法 $Z[m,n] \mathrel{+}= A[m,k]\times B[k,n]$ 的 reuse interval（RI）"
    RI ＝ 同一個元素兩次被用到之間，用過多少個不同的該矩陣元素（題目的例子：每次都用同一個 → RI 1）。

    | 迴圈順序（外到內） | RI of A | RI of B | RI of Z |
    |---|---|---|---|
    | 4.1 m, n, k | $K$ | $NK$ | 1 |
    | 4.2 k, m, n | 1 | $N$ | $MN$ |

    4.3（$M=500$、$N=1000$、$K=30$，MAC 單元＋32 個元素的 SRAM）：選 **m, n, k**。Z 的 RI 是 1，放在 MAC 輸出的 flip-flop；A 的 RI 是 $K=30$，**一整列 A（30 個）剛好放進 SRAM**，每列只從 DRAM 讀一次；B 的 RI 是 $NK=30000$，放不下，只能串流讀取。這樣每次 MAC 大約只需讀一次 DRAM（讀 B），Z 每個元素只寫一次，A 幾乎不用重讀。k, m, n 順序下 B 和 Z 的 RI 都遠大於 32，沒辦法用 SRAM 保住。

### 7.3 觀念小考 {#u7-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** DRAM 為什麼要 refresh？

1. 為了讓讀取更快
2. 為了清掉舊資料
3. 電容會漏電，要在資料消失前讀出來再寫回去
4. 為了讓 cache 保持一致

??? quiz "看解析"
    **C**。DRAM 用電容存電荷代表 0、1，電荷會慢慢漏掉，大約 64 ms 就分不出來了，所以每一列都要定期讀出來再寫回去。SRAM 用正反器存，不用 refresh。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-2.** 8 個 bank × $2^{14}$ 列，64 ms 一輪，每次 refresh 佔 command bus 4 ns，使用率是？

1. 0.8192%
2. 0.4096%
3. 1.6384%
4. 8.192%

??? quiz "看解析"
    **A**。$\frac{2^3\times2^{14}\times4}{2^6\times10^6}=\frac{2^{11}\times4}{10^6}=\frac{8192}{10^6}=0.8192\%$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** row buffer hit 為什麼比較快？

1. 不用經過 command bus
2. 資料其實在 cache 裡
3. 那一列不需要 refresh
4. 那一列已經讀到 row buffer，不用再 activate（也不用先 precharge 別列）

??? quiz "看解析"
    **D**。activate 要把一整列從陣列讀進 row buffer，很花時間。要的資料剛好在已經打開的那一列，就直接從 row buffer 讀。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-4.** 迴圈 `for i: for j: use A[i]*B[j]`，A、B 各 4 個元素。A 和 B 的 RI 各是多少？

1. A 4、B 1
2. A 1、B 4
3. 都是 4
4. 都是 1

??? quiz "看解析"
    **B**。內層迴圈 i 不變，A[i] 一直重用（RI 1）；B[j] 要等 j 繞完一圈 4 個才輪回來（RI 4）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** 原本每一列都 64 ms refresh 一次；現在有一半的列可以改成 128 ms 一次。refresh 的次數變成原本的幾倍？

1. 0.5
2. 0.75
3. 0.25
4. 1.5

??? quiz "看解析"
    **B**。$0.5\times1+0.5\times\frac{64}{128}=0.5+0.25=0.75$。A 是把所有列都當成 128 ms。

</div>

**W-1.** 2 個 channel × 4 rank × 8 bank × $2^{15}$ 列，64 ms 一輪；每次 refresh 佔 command bus 5 ns、佔 bank 50 ns。一個 channel 的 command bus 使用率是多少？一個 bank 被 refresh 佔用的比例是多少？

??? quiz "看參考答案"
    - **總列數（$2^{21}$）**：$2\times4\times8\times2^{15}=2^1\times2^2\times2^3\times2^{15}$。
    - **一個 channel 的 command bus（8.192%）**：它負責一半的列，$2^{20}$ 次 × 5 ns：$\frac{2^{20}\times5}{2^6\times10^6}=\frac{2^{14}\times5}{10^6}=\frac{81920}{10^6}$。
    - **一個 bank（2.56%）**：只有自己的 $2^{15}$ 列 × 50 ns：$\frac{2^{15}\times50}{2^6\times10^6}=\frac{2^9\times50}{10^6}=\frac{25600}{10^6}$。

**W-2.** 矩陣乘向量 `y[i] += M[i][j] * x[j]`，$N\times N$ 矩陣，i 在外、j 在內。M、x、y 的 RI 各是多少？SRAM 只能放 $N$ 個元素，該放誰？

??? quiz "看參考答案"
    | 資料 | RI | 為什麼 |
    |---|---|---|
    | y[i] | 1 | 內層迴圈 i 不變，一直加到同一個 y[i] |
    | x[j] | $N$ | 要等 j 繞完一圈 $N$ 個才輪回來 |
    | M[i][j] | 沒有重用 | 每個元素只用一次 |

    y[i] 放暫存器；**x 整條放進 SRAM**（剛好 $N$ 個），x 只要從 DRAM 讀一次；M 沒有重用，只能一路串流讀進來。如果把迴圈改成 j 在外、i 在內，變成 x[j] 的 RI 是 1、y 的 RI 是 $N$，就改成把 y 放進 SRAM。

### 7.4 換數字練習 {#u7-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型：refresh 使用率

**做法**：這段時間 refresh 幾次 × 每次佔多久 ÷ 這段時間；數字留成 2 的次方再約分。

**P-1.** 8 個 bank × $2^{15}$ 列，64 ms 一輪，每次 refresh 佔 command bus 5 ns。使用率？

??? quiz "看完整解答"
    - **次數（$2^{18}$）**：$2^3\times2^{15}$。
    - **使用率**：$\frac{2^{18}\times5}{2^6\times10^6}=\frac{2^{12}\times5}{10^6}=$ **2.048%**。


**P-2.** 4 個 bank × $2^{16}$ 列，32 ms 一輪，每次佔 bus 4 ns。使用率？

??? quiz "看完整解答"
    - **次數（$2^{18}$）**：$2^2\times2^{16}$。
    - **使用率**：$\frac{2^{18}\times4}{2^5\times10^6}=\frac{2^{13}\times4}{10^6}=$ **3.2768%**。


**P-3.** 2 個 channel × 2 rank × 8 bank × $2^{14}$ 列，64 ms 一輪，每次佔 command bus 5 ns。一個 channel 的 bus 使用率？

??? quiz "看完整解答"
    - **一個 channel 負責的列（$2^{18}$）**：$2\times8\times2^{14}$（每個 channel 有自己的 bus）。
    - **使用率**：$\frac{2^{18}\times5}{2^6\times10^6}=$ **2.048%**。


**P-4.** 一個 bank 有 $2^{15}$ 列，64 ms 一輪，每次 refresh 佔用 bank 50 ns。這個 bank 被佔用的比例？

??? quiz "看完整解答"
    - **使用率**：$\frac{2^{15}\times50}{2^6\times10^6}=\frac{2^9\times50}{10^6}=$ **2.56%**。


**P-5.** 原本每列 64 ms refresh 一次；現在 80% 的列可以改成 256 ms 一次。refresh 次數減少多少？

??? quiz "看完整解答"
    - **新的次數（0.4 倍）**：$0.2\times1+0.8\times\frac{64}{256}=0.2+0.2$。
    - **答案**：減少 **60%**。


**P-6.** 16 個 bank × $2^{14}$ 列，64 ms 一輪，每次佔 bus 8 ns。使用率？

??? quiz "看完整解答"
    - **次數（$2^{18}$）**：$2^4\times2^{14}$。
    - **使用率**：$\frac{2^{18}\times8}{2^6\times10^6}=\frac{2^{12}\times8}{10^6}=$ **3.2768%**。


### 7.5 考古題變化題 {#u7-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 114 Q1・換數字）DRAM 有 16 個 bank、每個 bank $2^{15}$ 列，每一列每 64 ms 要 refresh 一次，每次 refresh 佔用 command bus 4 ns。(1) command bus 有多少比例的時間在做 refresh？(2) 如果 60% 的列只要每 256 ms refresh 一次，比例變成多少？減少了多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：bank 數、列數、時間都換了，比例也不一樣（原題是 70% 的列）。
    - **(1)**：64 ms 內要 refresh $16\times2^{15}=2^{19}$ 次：
      $$\frac{2^{19}\times4\text{ ns}}{64\text{ ms}}=\frac{2^{19}\times4}{64\times10^6}\approx3.28\%$$
    - **(2)**：那 60% 的列，refresh 次數變成 $\frac{64}{256}=\frac14$；另外 40% 不變。總次數變成原本的 $0.4+0.6\times\frac14=0.55$ 倍。新的比例 $3.28\%\times0.55\approx$ **1.80%**，**減少 45%**。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 112 Q2・換數字）2 channel × 4 rank × 8 bank × $2^{16}$ 列，每列每 64 ms refresh 一次；每次 refresh 佔 command bus 5 ns、佔 bank 50 ns。在 2.048 秒內：(1) 一共要 refresh 幾次？(2) 每個 channel 的 command bus 有多少比例在做 refresh？(3) 每個 bank 呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：組織和時間都換了，算法一樣；注意 command bus 是每個 channel 各一條。
    - **(1)**：總列數 $2\times4\times8\times2^{16}=2^{22}$；2.048 秒有 $\frac{2.048}{0.064}=32$ 個 64 ms → $2^{22}\times32=$ **$2^{27}$** 次。
    - **(2)**：每個 channel 負擔一半，$2^{26}$ 次：$\frac{2^{26}\times5\text{ ns}}{2.048\text{ s}}\approx$ **16.4%**。
    - **(3)**：每個 bank $2^{16}\times32=2^{21}$ 次，每次 50 ns：$\frac{2^{21}\times50\text{ ns}}{2.048\text{ s}}=$ **5.12%**。

    我用程式重算過每一步，答案一樣。


**考古變化 3.**（改自 112 Q4・換迴圈順序）矩陣乘法 $Z[m,n]\mathrel{+}=A[m,k]\times B[k,n]$，迴圈順序（外到內）是 (1) $n,m,k$ (2) $k,n,m$。各自的 A、B、Z 的 reuse interval（RI，同一個元素兩次被用到之間，用過幾個不同的該矩陣元素；每次都用同一個就是 1）是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：換了兩種迴圈順序；方法一樣：看最內層的迴圈動到哪個索引，那個矩陣的元素就一直在換。
    - **(1) $n,m,k$**（最內層是 $k$）：
        - Z：$Z[m,n]$ 跟 $k$ 無關，最內層一直用同一個 → **1**。
        - A：$A[m,k]$ 在下一個 $n$ 才會再用到，中間把所有 $m,k$ 走過一遍 → **$MK$**。
        - B：$B[k,n]$ 在下一個 $m$（同一個 $n$）再用到，中間只換了 $k$ → **$K$**。
    - **(2) $k,n,m$**（最內層是 $m$）：
        - B：$B[k,n]$ 跟 $m$ 無關 → **1**。
        - A：$A[m,k]$ 在下一個 $n$（同一個 $k$）再用到，中間換過所有 $m$ → **$M$**。
        - Z：$Z[m,n]$ 要到下一個 $k$ 才再用到，中間走過所有 $n,m$ → **$MN$**。
    - **怎麼用**：RI 小的矩陣，只要很小的 buffer 就能一直重用；RI 大的只能每次從 DRAM 讀。

    我用程式產生存取序列（M＝3、N＝4、K＝5），實際量了每個矩陣的 RI，跟公式一樣。


### 單元 7 小考 {#u7-quiz}

**7-1.** 4 banks × $2^{14}$ 列，refresh 間隔 32 ms，每次 refresh 佔 command bus 4 ns，使用率？

??? quiz "看答案"
    32 ms 內每一列都要 refresh 一次：$4\times2^{14}=2^{16}=65536$ 次，每次佔 4 ns → 共 $262144$ ns。

    $$\begin{aligned}&\frac{262144\text{ ns}}{32\text{ ms}}\\&=\frac{262144}{32\times10^6}\\&=0.008192=\mathbf{0.8192\%}\end{aligned}$$

    不用計算機的算法：$\frac{2^{16}\times4}{2^5\times10^6}=\frac{2^{13}}{10^6}=\frac{8192}{10^6}$。

## 單元 8：平行與微架構 {#u8}

### 8.0 觀念課：同時做好幾件事的三種方式 {#u8-0}

#### 平行化的上限

90% 可以平行的程式，用 $N$ 個處理器：

| $N$ | 1 | 2 | 4 | 8 | 16 | 無限多 |
|---|---|---|---|---|---|---|
| speedup | 1 | 1.82 | 3.08 | 4.71 | 6.4 | 10 |

處理器加倍，speedup 卻越加越少，因為那 10% 不能平行的部分變成主要的時間。再加上處理器之間要溝通，實際上更低。

**公式（Amdahl's law）**：把原本的執行時間當成 1，可以平行的比例是 $f$。用 $N$ 個處理器時，不能平行的 $1-f$ 不變，可平行的 $f$ 變成 $f/N$：

$$\begin{aligned}\text{speedup}&=\frac{1}{(1-f)+\frac fN}\\&\xrightarrow{N\to\infty}\ \frac1{1-f}\end{aligned}$$

<figure class="fig">
<svg viewBox="0 0 360 210" role="img" aria-label="Amdahl 定律：橫軸是處理器數 1 到 64（每格加倍），縱軸是 speedup。90% 可平行的曲線越來越平，最多到 10；95% 可平行的最多到 20。處理器再多，也超不過 1 除以不能平行的比例。">
<line class="ln" x1="46" y1="178" x2="308" y2="178"/>
<line class="ln" x1="46" y1="178" x2="46" y2="12"/>
<line class="ln" x1="46" y1="178" x2="46" y2="182"/>
<text x="46" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<line class="ln" x1="88.3333" y1="178" x2="88.3333" y2="182"/>
<text x="88.3333" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<line class="ln" x1="130.667" y1="178" x2="130.667" y2="182"/>
<text x="130.667" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<line class="ln" x1="173" y1="178" x2="173" y2="182"/>
<text x="173" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<line class="ln" x1="215.333" y1="178" x2="215.333" y2="182"/>
<text x="215.333" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">16</text>
<line class="ln" x1="257.667" y1="178" x2="257.667" y2="182"/>
<text x="257.667" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">32</text>
<line class="ln" x1="300" y1="178" x2="300" y2="182"/>
<text x="300" y="192" text-anchor="middle" dominant-baseline="central" class="sm mono">64</text>
<text x="40" y="178" text-anchor="end" dominant-baseline="central" class="sm mono">0</text>
<text x="40" y="138" text-anchor="end" dominant-baseline="central" class="sm mono">5</text>
<text x="40" y="98" text-anchor="end" dominant-baseline="central" class="sm mono">10</text>
<text x="40" y="58" text-anchor="end" dominant-baseline="central" class="sm mono">15</text>
<text x="40" y="18" text-anchor="end" dominant-baseline="central" class="sm mono">20</text>
<text x="312" y="176" text-anchor="start" dominant-baseline="central" class="sm mono">N</text>
<text x="50" y="8" text-anchor="start" dominant-baseline="central" class="sm mono">speedup</text>
<polyline class="arw-a" points="46.0,170.0 50.2,169.5 54.5,168.9 58.7,168.4 62.9,167.8 67.2,167.1 71.4,166.5 75.6,165.8 79.9,165.0 84.1,164.3 88.3,163.5 92.6,162.6 96.8,161.7 101.0,160.8 105.3,159.9 109.5,158.9 113.7,157.8 118.0,156.8 122.2,155.7 126.4,154.5 130.7,153.4 134.9,152.2 139.1,151.0 143.4,149.7 147.6,148.4 151.8,147.1 156.1,145.8 160.3,144.5 164.5,143.1 168.8,141.7 173.0,140.4 177.2,139.0 181.5,137.6 185.7,136.2 189.9,134.8 194.2,133.4 198.4,132.1 202.6,130.7 206.9,129.4 211.1,128.1 215.3,126.8 219.6,125.5 223.8,124.3 228.0,123.1 232.3,121.9 236.5,120.8 240.7,119.7 245.0,118.6 249.2,117.5 253.4,116.5 257.7,115.6 261.9,114.6 266.1,113.7 270.4,112.9 274.6,112.1 278.8,111.3 283.1,110.5 287.3,109.8 291.5,109.1 295.8,108.5 300.0,107.9"/>
<line class="dash" x1="46" y1="98" x2="300" y2="98"/>
<text x="306" y="107.863" text-anchor="start" dominant-baseline="central" class="sm ta">90%</text>
<polyline class="arw" points="46.0,170.0 50.2,169.5 54.5,168.9 58.7,168.3 62.9,167.6 67.2,166.9 71.4,166.2 75.6,165.4 79.9,164.6 84.1,163.7 88.3,162.8 92.6,161.8 96.8,160.7 101.0,159.6 105.3,158.5 109.5,157.3 113.7,156.0 118.0,154.6 122.2,153.2 126.4,151.7 130.7,150.2 134.9,148.5 139.1,146.8 143.4,145.1 147.6,143.2 151.8,141.3 156.1,139.3 160.3,137.2 164.5,135.1 168.8,132.9 173.0,130.6 177.2,128.2 181.5,125.8 185.7,123.4 189.9,120.9 194.2,118.3 198.4,115.7 202.6,113.0 206.9,110.3 211.1,107.6 215.3,104.9 219.6,102.1 223.8,99.3 228.0,96.6 232.3,93.8 236.5,91.0 240.7,88.3 245.0,85.6 249.2,82.9 253.4,80.2 257.7,77.6 261.9,75.0 266.1,72.5 270.4,70.1 274.6,67.7 278.8,65.3 283.1,63.0 287.3,60.8 291.5,58.7 295.8,56.6 300.0,54.6"/>
<line class="dash" x1="46" y1="18" x2="300" y2="18"/>
<text x="306" y="54.6265" text-anchor="start" dominant-baseline="central" class="sm ">95%</text>
<text x="296" y="89" text-anchor="end" dominant-baseline="central" class="sm ta">上限 10</text>
<text x="296" y="29" text-anchor="end" dominant-baseline="central" class="sm">上限 20</text>
</svg>
<figcaption>處理器每多一倍，speedup 加得越來越少；上限只由不能平行的那部分決定</figcaption>
</figure>

#### 三種平行

| 種類 | 做法 | 比喻 |
|---|---|---|
| **VLIW** | 一條超長指令裡有好幾個運算槽，**編譯器**事先排好誰跟誰一起做 | 廚師長前一天就排好每個廚師每分鐘做什麼 |
| **superscalar** | 一般指令，**硬體**在執行時判斷哪幾條可以一起做 | 現場經理看狀況即時分派工作 |
| **array processor（SIMD）** | 一個指令，所有運算單元**做同一個動作**在不同資料上 | 教練喊一個口令，所有隊員做同一個動作 |

從比喻就能回答 114 Q6：VLIW 比 superscalar 簡單（硬體不用排程）、superscalar 可能更快（現場能應變 cache miss）、VLIW 比 array 彈性（每個槽可以做不同事）、array 最簡單（只要一份指令和控制）。

**Flynn 分類**：看同時有幾道指令流、幾道資料流。

| | 一道資料流 | 多道資料流 |
|---|---|---|
| **一道指令流** | SISD：傳統的單核心 | SIMD：array／vector processor、GPU 的 SIMD 單元 |
| **多道指令流** | MISD：幾乎沒有實際的機器 | MIMD：多核心、多處理器 |

#### 記憶體一致性：把指令洗成一疊牌

兩個處理器同時跑（x、y 一開始都是 0）：

| P1 | P2 |
|---|---|
| x = 1 | y = 1 |
| r1 = y | r2 = x |

**Sequential consistency（SC）** 的意思是：最後的結果，必須等於把兩邊的指令**洗成一疊**（各自的順序不能變）後依序執行的結果。

把所有洗法列出來，(r1, r2) 只可能是 (0,1)、(1,0)、(1,1)。**(0,0) 不可能**：r1＝0 代表 P1 讀 y 時 P2 還沒寫 y；r2＝0 代表 P2 讀 x 時 P1 還沒寫 x。但兩邊都是「先寫再讀」，一定有一邊的寫入比另一邊的讀取早，矛盾。

112 Q5 的三個處理器版本，用的就是同一個推理：把「讀到 0」換成「某個讀取在某個寫入之前」，看會不會繞成一個圈。

#### 頻寬撐不撐得住

運算再快，資料送不進來也沒用。需要的頻寬 ＝ 每秒運算次數 × 每次運算要從記憶體讀幾個 byte。這個值超過記憶體頻寬，運算單元就會空等。

**roofline 模型**：程式的**運算強度** $I$ ＝ 每從記憶體讀 1 byte 做幾個運算（flop/byte）。能達到的效能是

$$\text{效能}=\min(\text{峰值},\ \text{頻寬}\times I)$$

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="roofline 圖：橫軸是運算強度（每讀 1 byte 做幾個運算），縱軸是能達到的 GFLOPS，兩軸都是對數。左邊斜線是頻寬 600 GB/s 乘上運算強度，右邊平線是峰值 512 GFLOPS，兩線在運算強度約 0.85 交會。每個運算讀 4 bytes 時運算強度 0.25，最多 150 GFLOPS，在斜線上，是被頻寬限制。">
<line class="ln" x1="50" y1="180" x2="336" y2="180"/>
<line class="ln" x1="50" y1="180" x2="50" y2="14"/>
<line class="ln" x1="50" y1="180" x2="50" y2="184"/>
<text x="50" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">1/8</text>
<line class="ln" x1="96.6667" y1="180" x2="96.6667" y2="184"/>
<text x="96.6667" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">1/4</text>
<line class="ln" x1="143.333" y1="180" x2="143.333" y2="184"/>
<text x="143.333" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">1/2</text>
<line class="ln" x1="190" y1="180" x2="190" y2="184"/>
<text x="190" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<line class="ln" x1="236.667" y1="180" x2="236.667" y2="184"/>
<text x="236.667" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<line class="ln" x1="283.333" y1="180" x2="283.333" y2="184"/>
<text x="283.333" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<line class="ln" x1="330" y1="180" x2="330" y2="184"/>
<text x="330" y="194" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<text x="44" y="180" text-anchor="end" dominant-baseline="central" class="sm mono">32</text>
<text x="44" y="148" text-anchor="end" dominant-baseline="central" class="sm mono">64</text>
<text x="44" y="116" text-anchor="end" dominant-baseline="central" class="sm mono">128</text>
<text x="44" y="84" text-anchor="end" dominant-baseline="central" class="sm mono">256</text>
<text x="44" y="52" text-anchor="end" dominant-baseline="central" class="sm mono">512</text>
<text x="44" y="20" text-anchor="end" dominant-baseline="central" class="sm mono">1024</text>
<line class="arw-a" x1="50" y1="140.678" x2="179.322" y2="52"/>
<line class="ln" x1="179.322" y1="52" x2="330" y2="52"/>
<line class="dash" x1="179.322" y1="52" x2="179.322" y2="180"/>
<circle class="ah" cx="96.6667" cy="108.678" r="4.5"/>
<text x="104.667" y="120.678" text-anchor="start" dominant-baseline="central" class="sm mono">0.25 → 150</text>
<text x="254.331" y="40" text-anchor="middle" dominant-baseline="central" class="sm">峰值 512</text>
<text x="56" y="64" text-anchor="start" dominant-baseline="central" class="sm ta">頻寬 × 強度</text>
<text x="183.322" y="170" text-anchor="start" dominant-baseline="central" class="sm mono">≈0.85</text>
<text x="334" y="168" text-anchor="end" dominant-baseline="central" class="sm mono">flop/byte</text>
<text x="54" y="10" text-anchor="start" dominant-baseline="central" class="sm mono">GFLOPS</text>
</svg>
<figcaption>113 Q2 的 GPU：峰值 512 GFLOPS、頻寬 600 GB/s；斜線那一段被頻寬限制，平線那一段被運算單元限制</figcaption>
</figure>

$I$ 在交會點左邊是 **memory-bound**：加運算單元沒有用，要提高頻寬或讓資料多重用幾次；右邊是 **compute-bound**。113 Q2 的交會點在 $512\div600\approx0.85$ flop/byte；每個運算都讀一個 4 bytes 的運算元時 $I=0.25$，最多只有 $600\times0.25=150$ GFLOPS。

!!! key "平行題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 用 $N$ 個處理器的 speedup | $\frac{1}{(1-f)+f/N}$，$f$ 是可以平行的比例 |
    | speedup 上限 | $\frac1{1-f}$ |
    | 要達到某個 speedup，$f$ 至少多少 | 把上面的式子反過來解 $f$ |
    | 峰值 FLOPS | 時脈 × 運算單元數 × 每個單元每 cycle 幾個 flop |
    | 頻寬夠不夠 | 需要的頻寬 ＝ FLOPS × 每個 flop 讀幾個 byte；或用 roofline：$\min(\text{峰值},\text{頻寬}\times I)$ |
    | SC 下某個結果可不可能 | 把「讀到舊值」換成「讀在寫之前」，加上程式順序，看會不會繞成一個圈（[8.3](#u8-3)） |

    名詞對照：Amdahl's law（Amdahl 定律）、operational intensity（運算強度）、memory-bound／compute-bound（被頻寬限制／被運算限制）、sequential consistency（循序一致性）。

!!! read "還不懂？看別人怎麼講"
    - **英文影片與講義**：[ETH Digital Design & Computer Architecture 2025](https://safari.ethz.ch/ddca/spring2025/doku.php?id=start) 的 VLIW、SIMD（vector／array processor）兩講，114 Q6 的比較題就出自這裡。
    - **英文文章**：Russ Cox〈[Hardware Memory Models](https://research.swtch.com/hwmm)〉用 litmus test（就是這節 P1、P2 那種小程式）解釋 sequential consistency，例子寫得非常清楚。

#### 換你試試

**T-1.** 95% 可平行，處理器無限多，speedup 上限？

??? quiz "看答案"
    處理器無限多時，可平行的 95% 時間趨近 0，只剩不能平行的 5%：speedup 上限 $=\frac{1}{1-f}=\frac{1}{0.05}=$ **20**。

**T-2.** 上面 P1、P2 的例子，寫出一種得到 (r1, r2) ＝ (1, 1) 的洗法。

??? quiz "看答案"
    x=1、y=1、r1=y、r2=x（先做兩個寫入，再做兩個讀取）。

**T-3.** 每秒 1 T 次浮點運算、每次要讀 4 bytes，需要多少頻寬？

??? quiz "看答案"
    $10^{12}\times4$ bytes/s ＝ $4\times10^{12}$ bytes/s ＝ 4 TB/s。

### 8.1 GPU 峰值與記憶體頻寬 {#u8-1}

!!! example "113 Q2（8%）：2 GHz、16 個 SIMD processor、各 16 個單精度 FPU、600 GB/s"
    2.1 峰值：$2\times10^9\times16\times16=512\times10^9$ FLOPS ＝ 512 GFLOPS（假設每個 FPU 每 cycle 1 個 flop；若算 FMA 為 2 個 flop 則 1024）。

    2.2 撐不住：如果每個 flop 都要從記憶體讀一個 4 B 的運算元，需要 $512\times4=2048$ GB/s，遠超過 600 GB/s。只有每個 byte 被重用約 $512/600\approx0.85$ 個 flop 以上（運算強度夠高，roofline 模型）時，才能接近峰值。

### 8.2 VLIW、superscalar、array processor {#u8-2}

!!! example "114 Q6（18%）：比較三種微架構"
    - **共同點**：每個 cycle 執行多個運算，利用平行性提高吞吐量。
    - **VLIW 比同寬度的 superscalar 簡單**：(1) 由**編譯器**決定哪些指令一起發，硬體不用做相依性檢查；(2) 不需要動態排程和複雜的 issue 邏輯。
    - **superscalar 可能更快**：硬體在執行時能根據實際情況（cache miss、branch 結果）動態排程，編譯器在編譯時看不到這些；而且不需要塞 NOP，程式碼較小。
    - **VLIW 比 array processor 彈性**：VLIW 每個 slot 可以做**不同的運算**；array processor 所有單元做**同一個運算**（SIMD）。
    - **array processor 比同寬度的 VLIW 簡單**：只需要一份指令、一個控制單元廣播給所有運算單元，指令頻寬和解碼成本都小。

### 8.3 記憶體一致性：sequential consistency {#u8-3}

!!! example "112 Q5（15%）：P1：ST A←1; LD RC←C；P2：ST B←1; LD RA←A；P3：ST C←1; LD RB←B"
    SC 的意思是：所有指令排成**一個**全域順序，且每個處理器自己的指令保持程式順序。

    | {RA, RB, RC} | 可能的順序 |
    |---|---|
    | {0,0,0} | **X**。RA＝0 要 P2.2 在 P1.1 前，RC＝0 要 P1.2 在 P3.1 前，RB＝0 要 P3.2 在 P2.1 前，再加上各自的程式順序，會形成 P1.1 < P1.2 < P3.1 < P3.2 < P2.1 < P2.2 < P1.1 的循環 |
    | {0,1,0} | P2.1 → P2.2 → P1.1 → P1.2 → P3.1 → P3.2 |
    | {1,0,0} | P1.1 → P1.2 → P3.1 → P3.2 → P2.1 → P2.2 |
    | {0,0,1} | P3.1 → P3.2 → P2.1 → P2.2 → P1.1 → P1.2 |

### 8.4 多處理器：cache coherence、UMA／NUMA、互連網路 {#u8-mp}

101、106、107、110 年考過：平行加總的程式要怎麼同步、多顆 CPU 的 cache 怎麼保持一致、上百顆處理器要怎麼連。

#### 共用記憶體的多處理器

**shared-memory multiprocessor**：所有處理器共用**同一個實體位址空間**，用一般的 load、store 溝通。依存取記憶體的時間分成兩種：

| | UMA（uniform memory access） | NUMA（nonuniform memory access） |
|---|---|---|
| 存取時間 | 每顆處理器存取任何位址**一樣快** | 存取**自己附近**的記憶體快，別人那邊的慢 |
| 位址空間 | 共用一個 | 也是共用一個 |
| 規模 | 小（例如一條 bus 接幾顆） | 可以很大 |

所以「UMA 的所有處理器使用同一個位址空間」是**對**的（106 Q1.5），不過共用位址空間不是 UMA 獨有的，UMA 的重點是**存取時間一樣**。另一種做法是 **message passing**（叢集）：每台各有自己的記憶體，用 send、receive 傳資料。

#### cache coherence：每顆 CPU 都有自己的 cache

P1、P2 都把 X ＝ 0 讀進自己的 cache。P1 把 X 改成 1（write-back，只改自己的 cache），P2 再讀 X，還是讀到自己 cache 裡的 0，兩邊不一致。

| 時間 | 事件 | P1 的 cache | P2 的 cache | 記憶體 |
|---|---|---|---|---|
| 1 | P1 讀 X | 0 | | 0 |
| 2 | P2 讀 X | 0 | 0 | 0 |
| 3 | P1 寫 X ＝ 1 | 1 | 0 | 0 |
| 4 | P2 讀 X | 1 | **0（舊的）** | 0 |

**snoopy protocol**：所有 cache 都接在同一條 bus 上，每個 cache controller 都**偷聽（snoop）** bus 上的動作。最常用的是 **write-invalidate**：

- 要寫一個 block 之前，先在 bus 上廣播「我要寫 X」（invalidate 或 write miss）。
- 其他 cache 聽到了，**把自己的 X 設成 invalid**。
- 之後它們再讀 X 就會 miss，拿到新的值。

**MSI 三個狀態**：

| 狀態 | 意思 |
|---|---|
| M（Modified） | 只有我有，而且改過（記憶體裡是舊的） |
| S（Shared） | 可能好幾個 cache 都有，跟記憶體一樣，只能讀 |
| I（Invalid） | 這一格沒用 |

- 自己讀 miss → bus 上發 read miss → 拿到資料變 S（別人是 M 的話，要先寫回、變成 S）。
- 自己要寫 → bus 上發 invalidate／write miss → 變 M，其他人的變 I。

處理器很多、沒有共用的 bus 時，改用 **directory**：每個 block 記錄哪些 cache 有它，要寫時只通知那幾個。

**coherence miss（第 4 種 miss）**：因為別的處理器寫了這個 block，我的被 invalidate，下次讀才 miss。只有多處理器才有。兩顆 CPU 寫同一個 block 裡**不同的字**也會互相 invalidate，叫 **false sharing**。

#### 互連網路：上百顆處理器怎麼連

N 顆處理器：

| 拓撲 | 線路數 | 最遠要走幾步 | 優點 | 缺點 |
|---|---|---|---|---|
| bus | 1 條共用 | 1 | 簡單、便宜，snoopy 很好做 | 一次只能一個人用，處理器一多就塞車，不能擴充 |
| ring | N | N/2 | 便宜 | 距離長 |
| 2D mesh（$\sqrt N\times\sqrt N$） | 約 2N | $2(\sqrt N-1)$ | 線路數跟 N 成正比，容易擴充 | 遠的兩點要走很多步，延遲不一樣 |
| 全連接（point-to-point） | $\frac{N(N-1)}2$ | 1 | 最快 | 線路數 $N^2$ 成長，太貴 |
| crossbar | $N^2$ 個開關 | 1 | 任兩對可以同時傳 | 成本 $N^2$ |

!!! example "107 Q5（10%）：要連接 625 顆處理器，考慮 bus、point-to-point、25×25 mesh，各說一個缺點；你會選哪一個？"
    - **(i) 單一 bus**：625 顆處理器共用一條 bus，一次只能一個傳，頻寬被平分，嚴重塞車；電氣負載也太大。
    - **(ii) point-to-point（全連接）**：要 $\frac{625\times624}2=195{,}000$ 條線，每顆處理器要 624 個埠，成本和佈線都不可行。
    - **(iii) 25×25 mesh**：最遠的兩顆要走 $2\times(25-1)=48$ 步，延遲長，而且不同位置的延遲不一樣。
    - **選 mesh**：線路數只跟處理器數成正比，可以擴充，頻寬也隨處理器數增加；延遲的問題可以靠資料擺放、讓常溝通的處理器靠近一點來改善。

#### 平行加總：要先同步再讀

!!! example "101 Q7（15%）：10 顆處理器加總 100,000 個數，再用下面的程式把 10 個部分和加起來。Pn 是處理器編號，half 是每顆處理器自己的變數"
    ```c
    half = 10;
    repeat
        synch();          /* 等大家的部分和都算完 */
        if (half % 2 != 0 && Pn == 0)
            sum[0] = sum[0] + sum[half-1];
        half = half / 2;
        if (Pn < half) sum[Pn] = sum[Pn] + sum[Pn+half];
    until (half == 1);
    ```

    **為什麼要 synch()**：P0 要讀 sum[5] 之前，P5 必須已經寫好 sum[5]，不然讀到舊的值。synch() 是一道柵欄（barrier），所有處理器都到了才一起往下走。

    | 第幾輪 | 開始時 half | half 是奇數？ | half 變成 | 做加法的 |
    |---|---|---|---|---|
    | 1 | 10 | 否 | 5 | P0～P4：sum[Pn] ＝ sum[Pn] ＋ sum[Pn＋5] |
    | 2 | 5 | 是：P0 先加 sum[4] | 2 | P0、P1：sum[Pn] ＝ sum[Pn] ＋ sum[Pn＋2] |
    | 3 | 2 | 否 | 1 | P0：sum[0] ＝ sum[0] ＋ sum[1] |

    **表格的答案**：

    - **Pn＝2 第一輪**：sum[2] ＝ sum[2] ＋ sum[7]
    - **Pn＝2 第二輪**：NOP（half 變成 2，$2<2$ 不成立）
    - **Pn＝0 第三輪**：sum[0] ＝ sum[0] ＋ sum[1]

    **為什麼要處理奇數**：第二輪 half ＝ 5，5 個部分和兩兩相加會剩一個（sum[4]）沒人加，所以讓 P0 先把它加進 sum[0]。驗算：最後 sum[0] 包含 sum[0]～sum[9] 全部，每個剛好一次。

#### 觀念小考

<div class="mcq" data-ans="1" markdown="1">

**C-1.** 用 write-invalidate 的 snoopy protocol 時，P2 在 bus 上聽到「P1 要寫 X」（write miss），而 P2 的 cache 裡有 X，P2 要做什麼？（110 Q1.3）

1. 把自己的 X 設成 invalid
2. 把自己的 X 更新成新的值
3. 不用理它
4. 也送一個 write miss 到 bus 上

??? quiz "看解析"
    **A**。write-invalidate：別人要寫，我的那份就作廢，之後要用再重新讀。聽到別人的 **read** miss 則不用 invalidate（大家都只是讀，可以共用）；B 是 write-update 協定的做法。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 關於 cache miss，下面哪一個正確？（110 Q1.4）

1. compulsory miss 表示 cache 裝不下程式需要的所有 block
2. coherence miss 只會發生在多處理器（多核心）系統
3. block 越大，miss rate 一定越低
4. 提高 associativity 能減少 compulsory miss

??? quiz "看解析"
    **B**。coherence miss 是別的處理器寫入造成我的 block 被 invalidate，單處理器不會發生。A 說的是 capacity miss；C 錯在 block 太大時 block 數太少，miss rate 反而上升；D 錯在 associativity 減少的是 conflict miss，compulsory miss 是第一次用到，怎樣都會 miss。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** 16 顆處理器用全連接（每兩顆之間一條線），需要幾條線？

1. 16
2. 32
3. 120
4. 256

??? quiz "看解析"
    **C**。$\binom{16}2=\frac{16\times15}2=120$。處理器加倍，線路大約變 4 倍，所以全連接不能擴充。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** UMA 和 NUMA 最主要的差別是？

1. UMA 有 cache，NUMA 沒有
2. UMA 共用位址空間，NUMA 不共用
3. NUMA 一定比較快
4. UMA 存取任何位址時間都一樣，NUMA 存取近的記憶體比較快

??? quiz "看解析"
    **D**。兩種都共用一個位址空間（B 錯）。NUMA 把記憶體分散到各處理器旁邊，近的快、遠的慢，所以能做得很大，但程式要注意資料擺在哪裡。

</div>

**W-1.** 為什麼處理器很多時，snoopy protocol 不好用，要改用 directory？

??? quiz "看參考答案"
    snoopy 靠 bus 廣播，每一次寫入都要讓**所有** cache 聽到。處理器一多，bus 的頻寬不夠、也很難做出能接上百顆的 bus。directory 記錄每個 block 在哪些 cache 裡，寫的時候只通知那幾個，不用廣播，可以用 mesh 這類可擴充的網路傳訊息。

### 8.5 動態排程：Tomasulo、亂序執行與多發 {#u8-ooo}

100、105、107 年考過：Tomasulo 要幾個比較器、tag 幾位元；SIMD、SIMT、VLIW、superscalar、superpipeline 各是什麼；loop unrolling 為什麼能變快。

#### 為什麼要亂序執行

in-order 的 pipeline 只要有一條指令卡住（例如 lw cache miss 要等 100 個 cycle），後面**不相干**的指令也全部跟著等。亂序執行（out-of-order）的想法是：**運算元一準備好就執行**，不照程式順序。

#### 三種相依：只有一種是真的

| 名稱 | 例子 | 真的要等嗎 | 怎麼解 |
|---|---|---|---|
| RAW（read after write，true dependence） | `add r1,r2,r3` → `sub r4,r1,r5` | **要**：sub 需要 add 算出來的值 | forwarding、等值算好 |
| WAR（write after read，anti-dependence） | `sub r4,r1,r5` → `add r1,r2,r3` | 不用：只是暫存器的名字撞到 | register renaming |
| WAW（write after write，output dependence） | `add r1,...` → `mul r1,...` | 不用：同上 | register renaming |

**register renaming**：每次寫一個暫存器，就給它一個新的實體名字（tag）。名字不再撞在一起，WAR、WAW 就消失了，只剩下真正的 RAW。

#### Tomasulo 演算法

| 元件 | 做什麼 |
|---|---|
| reservation station（RS） | 每個功能單元前面的等待區。指令在這裡等運算元：值已經有了就存值，還沒有就存 **tag**（哪一個 RS 會算出這個值） |
| register alias table（RAT） | 每個暫存器記「它最新的值由哪一個 RS 產生」（tag），或是值已經好了 |
| common data bus（CDB） | 功能單元算完，在 bus 上**廣播（tag, 值）**；每個 RS 拿自己在等的 tag 去比，一樣就把值抓進來（wake-up） |
| reorder buffer（ROB） | 執行可以亂序，但**照程式順序 commit**，才能做精確例外、分支猜錯時回復（[單元 8 小考 8-1](#u8-quiz)） |

!!! example "107 Q6（15%）：Tomasulo；8 個功能單元，每個有自己的 tag＋資料廣播 bus；32 個 64 位元的架構暫存器；每個功能單元 16 個 RS entry；每個 entry 有兩個來源運算元"
    - **6.1 每個 RS entry 幾個 tag 比較器（16）**：每個來源運算元都要跟 **8 條**廣播 bus 上的 tag 比，兩個來源：$2\times8=16$。
    - **6.2 整台機器幾個比較器（2048）**：RS entry 共 $8\times16=128$ 個，$128\times16=2048$。
    - **6.3 tag 最少幾位元（7）**：tag 要能指出是哪一個 RS entry 會產生結果，共 128 個，$\lg128=7$。
    - **6.4 RAT（前端暫存器檔）最少幾位元（2304）**：每個暫存器存值 64 位元、tag 7 位元、「值是否已經好了」的 valid 1 位元：$32\times(64+7+1)=2304$。
    - **6.5 整台機器的 tag 儲存最少幾位元（2016）**：RAT 每個暫存器 1 個 tag，每個 RS entry 2 個來源 tag：$7\times(32+2\times128)=7\times288=2016$。

    這題的風格跟 Onur Mutlu（CMU、ETH）計算機結構課的考題一樣，他的考古題有附詳解，可以找同類題練習（見[資源](#res)）。

#### 多發（multiple issue）：一個 cycle 發好幾條指令

| | 誰決定哪幾條一起發 | 例子 |
|---|---|---|
| **static multiple issue** | **編譯器**事先排好，包成一條很長的指令 | VLIW（[8.2](#u8-2)） |
| **dynamic multiple issue** | **硬體**在執行時判斷 | superscalar |

- **superpipeline**：把 pipeline 切得更細、級數更多，每級更短，時脈更快。代價是分支猜錯、hazard 要丟掉或等待的級數更多（[5.1](#u5-1) 的 penalty 會變大）。superscalar 是「變寬」，superpipeline 是「變深」。
- **SIMD**（single instruction multiple data）：**一條指令**同時對一整排資料做同一個運算。例：Intel 的 SSE、AVX，ARM 的 NEON，一條指令做 8 個浮點加法。
- **SIMT**（single instruction multiple threads）：GPU（例如 NVIDIA CUDA）的做法。一群 thread（NVIDIA 叫 **warp**，32 個）執行同一條指令，但每個 thread 有自己的暫存器，寫起來像一般的 thread 程式。遇到 if 分岔（divergence）時，走不同路的 thread 要輪流執行，效率下降。

!!! example "105 Q1（20%）：SIMD、SIMT、VLIW、superscalar、superpipeline"
    - **1.1 SIMD**：一條指令同時處理多筆資料，傳統 CPU 一條指令處理一筆。適合影像、向量運算這種「每筆資料做一樣的事」。例：Intel AVX、ARM NEON、早期的向量電腦。
    - **1.2 thread 和 process**：process 有自己的位址空間；同一個 process 裡的 thread 共用位址空間，只有自己的暫存器和 stack（[OS 1.3](os.html#u1-fork)）。context switch 可以是換 thread，也可以是換 process；換 process 還要換位址空間（page table、可能要清 TLB），比較貴。
    - **1.3 SIMT**：GPU 的執行方式，一群 thread 同步執行同一條指令、各自有暫存器。例：NVIDIA 的 GPU（CUDA，以 32 個 thread 的 warp 為單位）。
    - **1.4 VLIW 屬於 static multiple issue**：哪幾個運算一起發由編譯器決定。
    - **1.5 superscalar、superpipeline**：superscalar 每個 cycle 由硬體動態發出多條指令（變寬）；superpipeline 把每一級切得更細、級數更多，提高時脈（變深）。

#### loop unrolling：把迴圈攤開

```c
for (i = 0; i < 100; i++)            /* 原本 */
    a[i] = a[i] + s;
for (i = 0; i < 100; i += 4) {       /* 攤開 4 次 */
    a[i]   = a[i]   + s;
    a[i+1] = a[i+1] + s;
    a[i+2] = a[i+2] + s;
    a[i+3] = a[i+3] + s;
}
```

!!! example "100 Q8.2（4%）：loop unrolling 的主要想法？列出兩個能提升效能的地方"
    **想法**：把迴圈本體複製好幾次、迴圈次數變少。

    1. **少了迴圈的額外指令**：i++、比較、branch 的次數變成 1/4，branch 少了，control hazard 也少。
    2. **有更多互相獨立的指令可以排**：四次運算彼此不相干，編譯器（或硬體）可以交錯排程，填滿 pipeline 的空檔、讓 VLIW／superscalar 一次發好幾條。

    **代價**：程式碼變大（可能讓 instruction cache miss 變多），需要更多暫存器。

#### 觀念小考

<div class="mcq" data-ans="3" markdown="1">

**C-1.** register renaming 能消除哪幾種相依？

1. 只有 RAW
2. RAW 和 WAR
3. WAR 和 WAW
4. 三種都可以

??? quiz "看解析"
    **C**。WAR、WAW 只是暫存器名字撞到，換成不同的實體暫存器就沒事了。RAW 是真的要用前一條的結果，換名字也沒用，只能等（或 forwarding）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** VLIW 屬於哪一種多發？

1. dynamic multiple issue
2. static multiple issue
3. 不是多發
4. superpipeline

??? quiz "看解析"
    **B**。VLIW 由編譯器事先決定哪些運算放在同一條長指令裡一起發，所以是 static。superscalar 由硬體在執行時決定，是 dynamic。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 6 個功能單元、每個 8 個 reservation station entry，Tomasulo 的 tag 最少幾位元？

1. 6
2. 3
3. 8
4. 48

??? quiz "看解析"
    **A. 6**。tag 要分得出是哪一個 RS entry 會產生結果，共 $6\times8=48$ 個，$\lceil\lg48\rceil=6$。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** superpipeline 的主要代價是？

1. 時脈變慢
2. 需要更多功能單元
3. 編譯器要排程
4. 分支猜錯時要丟掉的指令變多

??? quiz "看解析"
    **D**。級數變多，branch 要在比較後面的級才知道結果，猜錯時已經進來、要丟掉的指令就更多（penalty 變大）。時脈反而是變快（A 錯）。

</div>

**W-1.** loop unrolling 有什麼好處和代價？

??? quiz "看參考答案"
    **好處**：(1) 迴圈控制的指令（i++、比較、branch）變少；(2) 迴圈本體變大，有更多互相獨立的指令，可以重新排程來填滿 pipeline 的空檔、讓多發的處理器一次發好幾條。

    **代價**：程式碼變大，可能讓 instruction cache 裝不下；需要更多暫存器存中間結果（暫存器不夠就要存回記憶體）。

### 8.6 觀念小考 {#u8-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 80% 可以平行，用 4 個處理器，speedup 是多少？

1. 4
2. 2.5
3. 3.2
4. 5

??? quiz "看解析"
    **B**。$\frac1{0.2+0.8/4}=\frac1{0.2+0.2}=2.5$。A 是以為全部都能平行。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-2.** 80% 可以平行，處理器無限多，speedup 最多是？

1. 無限大
2. 8
3. 4
4. 5

??? quiz "看解析"
    **D**。$\frac1{1-0.8}=5$：可平行的部分時間趨近 0，剩下的 20% 怎麼樣都省不掉。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-3.** 峰值 100 GFLOPS、記憶體頻寬 50 GB/s 的機器，跑運算強度 0.5 flop/byte 的程式，最多多快？

1. 25 GFLOPS
2. 50 GFLOPS
3. 100 GFLOPS
4. 200 GFLOPS

??? quiz "看解析"
    **A**。$\min(100,\ 50\times0.5)=25$。這個程式在交會點（$100\div50=2$ flop/byte）的左邊，是 memory-bound。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-4.** 依 Flynn 分類，GPU 的 SIMD 單元、多核心 CPU 分別屬於？

1. MIMD、SIMD
2. SISD、MIMD
3. SIMD、MIMD
4. MISD、SIMD

??? quiz "看解析"
    **C**。SIMD 是一道指令同時作用在很多筆資料；多核心各跑各的程式、各拿各的資料，是 MIMD。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** P1：`x=1; r1=y`，P2：`y=1; r2=x`（x、y 一開始是 0）。sequential consistency 下，哪一個結果不可能出現？

1. r1＝0、r2＝1
2. r1＝0、r2＝0
3. r1＝1、r2＝1
4. r1＝1、r2＝0

??? quiz "看解析"
    **B**。r1＝0 表示 P1 讀 y 在 P2 寫 y 之前，r2＝0 表示 P2 讀 x 在 P1 寫 x 之前；再加上兩邊都是先寫再讀，四件事繞成一個圈，不可能排成一列。

</div>

**W-1.** 用 16 個處理器想得到 8 倍的 speedup，程式至少要有多少比例可以平行？

??? quiz "看參考答案"
    $$\begin{aligned}&\frac{1}{(1-f)+\frac f{16}}=8\\&\Rightarrow\ 1-f+\frac f{16}=\frac18\\&\Rightarrow\ \frac{15}{16}f=\frac78\\&\Rightarrow\ f=\frac{14}{15}\approx93.3\%\end{aligned}$$

    只用了一半的處理器效率（8 ÷ 16），就需要 93% 以上能平行。驗算：$\frac1{1/15+14/240}=\frac1{0.125}=8$ ✓。

**W-2.** 單精度的 `y[i] = a*x[i] + y[i]`：每個元素做 2 個 flop，讀 x、y 各 4 bytes，寫回 y 4 bytes。在 113 Q2 的 GPU（512 GFLOPS、600 GB/s）上最多跑多快？是 compute-bound 還是 memory-bound？

??? quiz "看參考答案"
    - **運算強度（$\frac16$ flop/byte）**：每個元素 2 個 flop、搬 12 bytes。
    - **能達到的效能（100 GFLOPS）**：$\min(512,\ 600\times\frac16)=\min(512,100)$。
    - **memory-bound**：$\frac16$ 遠小於交會點 0.85，峰值的 512 GFLOPS 用不到五分之一。要快只能提高頻寬，或改寫成每個資料多用幾次的演算法。

### 8.7 考古題變化題 {#u8-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 113 Q2・換數字）GPU 時脈 1.5 GHz、20 個 SIMD processor、每個有 32 個單精度 FPU，記憶體頻寬 900 GB/s。(1) 峰值是多少 GFLOPS？(2) 如果每個 flop 都要從記憶體讀一個 4 bytes 的運算元，記憶體撐得住嗎？運算強度至少要多少才能接近峰值？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，兩小題的想法一樣（假設每個 FPU 每 cycle 做 1 個 flop）。
    - **(1)**：$1.5\times10^9\times20\times32=960\times10^9$ → **960 GFLOPS**。
    - **(2)**：需要 $960\times4=3840$ GB/s，遠超過 900 GB/s，**撐不住**。每讀 1 byte 至少要做 $\frac{960}{900}\approx$ **1.07 個 flop**（運算強度），才能讓運算單元不用等記憶體（roofline 模型）。

    我用程式重算過每一步，答案一樣。


**考古變化 2.**（改自 112 Q5・換程式）A、B 一開始都是 0。P1：`ST A←1; LD R1←B`；P2：`ST B←1; LD R2←A`。在 sequential consistency（SC）下，$(R1,R2)$ 有哪些可能？哪一種不可能？

??? quiz "看完整解答"
    - **跟原題差在哪**：三個處理器減成兩個，是最經典的 SC 測試（Dekker 演算法的核心）。
    - **SC**：所有指令排成一個全域順序，每個處理器自己的指令保持程式順序。
    - **可能的結果**：
        - (0, 1)：P1 的兩條都先做完，再做 P2。
        - (1, 0)：P2 的兩條都先做完，再做 P1。
        - (1, 1)：兩個 ST 都先做，再做兩個 LD。
    - **不可能 (0, 0)**：R1 ＝ 0 要 P1 的 LD 在 P2 的 ST 之前；R2 ＝ 0 要 P2 的 LD 在 P1 的 ST 之前。加上程式順序：P1.ST < P1.LD < P2.ST < P2.LD < P1.ST，形成循環，不可能排成一個順序。
    - **補充**：真實的處理器有 store buffer，可能真的跑出 (0, 0)，所以要用 memory fence。

    我用程式把 6 種合法的交錯順序全部跑過，答案一樣。


**考古變化 3.**（改自 107 Q5・換數字）要連接 256 顆處理器：(i) 一條共用 bus (ii) 全連接（point-to-point）(iii) 16×16 mesh。各算出一個代表性的數字（共用的程度、線的數量、最遠距離），並說明各自的缺點。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說缺點；這題把缺點量化。
    - **(i) bus**：256 顆共用一條，一次只能一個傳，每顆平均只分到 $\frac{1}{256}$ 的頻寬，嚴重塞車。
    - **(ii) 全連接**：要 $\binom{256}{2}=$ **32640** 條線，每顆要 255 個埠，成本和佈線都不可行。
    - **(iii) 16×16 mesh**：線只有 $2\times16\times15=$ **480** 條（每列 15 條、每行 15 條），但最遠的兩顆要走 $2\times(16-1)=$ **30** 步，延遲長。
    - **選擇**：mesh 的線數跟處理器數成正比，可以擴充，通常選它；延遲靠資料擺放改善。

    我用程式重算過每一步，答案一樣。


**考古變化 4.**（改自 107 Q6・換數字）Tomasulo：6 個功能單元，每個有自己的 tag＋資料廣播 bus；64 個 32 位元的架構暫存器；每個功能單元 8 個 RS entry，每個 entry 有兩個來源運算元。(1) 每個 RS entry 幾個 tag 比較器？(2) 整台機器幾個？(3) tag 最少幾位元？(4) RAT 最少幾位元？(5) 整台機器的 tag 儲存最少幾位元？

??? quiz "看完整解答"
    - **跟原題差在哪**：功能單元、RS、暫存器的數量和寬度都換了；注意 tag 位元數要無條件進位。
    - **(1)**：每個來源要跟 6 條廣播 bus 的 tag 比，兩個來源：$2\times6=$ **12**。
    - **(2)**：RS entry 共 $6\times8=48$ 個：$48\times12=$ **576**。
    - **(3)**：tag 要指出 48 個 RS entry 之一，$\lceil\log_2 48\rceil=$ **6** 位元（$2^5=32$ 不夠）。
    - **(4)**：每個暫存器存值 32 ＋ tag 6 ＋ valid 1：$64\times39=$ **2496**。
    - **(5)**：RAT 每個暫存器 1 個 tag，每個 RS entry 2 個來源 tag：$6\times(64+2\times48)=6\times160=$ **960**。

    我用程式重算過每一步，答案一樣。


**考古變化 5.**（改自 100 Q8.2・量化）迴圈跑 100 次，每次的本體有 3 條指令（lw、add、sw），再加 2 條迴圈控制（addi、bne）。展開 4 次（unroll 4）後，總共執行幾條指令？branch 少了多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說出 loop unrolling 的好處；這題把「少了迴圈的額外指令」算出來。
    - **原本**：$100\times(3+2)=$ **500** 條，branch 100 次。
    - **展開 4 次**：只跑 25 次，每次 $4\times3$ 條本體 ＋ 2 條控制：$25\times14=$ **350** 條，少了 30%；branch 只剩 **25** 次。
    - **代價**：程式碼從 5 條變 14 條（可能增加 I-cache miss），也需要更多暫存器放 4 份資料。

    我用程式重算過每一步，答案一樣。


### 單元 8 小考 {#u8-quiz}

**8-1.** 為什麼 superscalar 需要 reorder buffer，而 VLIW 不需要？

??? quiz "看答案"
    superscalar 會動態亂序執行，需要 ROB 讓結果依程式順序 commit，才能做到精確例外和推測失敗時回復；VLIW 的順序由編譯器排好、照順序執行，不需要。

## 單元 9：ISA 與算術 {#u9}

### 9.0 觀念課：電腦怎麼表示負數和小數 {#u9-0}

#### 二補數：一個 4 位元的時鐘

4 位元可以表示 16 個 pattern。二補數把它們排成一圈：

| pattern | 0000 | 0001 | … | 0111 | 1000 | 1001 | … | 1111 |
|---|---|---|---|---|---|---|---|---|
| 值 | 0 | 1 | … | 7 | −8 | −7 | … | −1 |

從 0111（7）再加 1 就繞到 1000（−8），像時鐘一樣。所以範圍是 −8 到 7，**負數多一個**，因為 0 佔掉了非負那一半的一個位置。

<figure class="fig">
<svg viewBox="0 0 360 268" role="img" aria-label="4 位元的 16 個 pattern 排成一圈，0000 在最上面，順時針每格加 1。右半圈 0001 到 0111 是 1 到 7，左半圈 1000 到 1111 是 −8 到 −1。從 0111（7）再加 1 就跳到 1000（−8），這就是溢位。">
<circle class="fb" cx="180" cy="48" r="12"/>
<text x="180" y="48" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="180" y="20" text-anchor="middle" dominant-baseline="central" class="sm mono">0000</text>
<circle class="fb" cx="209.084" cy="53.7852" r="12"/>
<text x="209.084" y="53.7852" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<text x="222.095" y="27.9165" text-anchor="middle" dominant-baseline="central" class="sm mono">0001</text>
<circle class="fb" cx="233.74" cy="70.2599" r="12"/>
<text x="233.74" y="70.2599" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<text x="257.782" y="50.4609" text-anchor="middle" dominant-baseline="central" class="sm mono">0010</text>
<circle class="fb" cx="250.215" cy="94.9161" r="12"/>
<text x="250.215" y="94.9161" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<text x="281.627" y="84.2009" text-anchor="middle" dominant-baseline="central" class="sm mono">0011</text>
<circle class="fb" cx="256" cy="124" r="12"/>
<text x="256" y="124" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<text x="290" y="124" text-anchor="middle" dominant-baseline="central" class="sm mono">0100</text>
<circle class="fb" cx="250.215" cy="153.084" r="12"/>
<text x="250.215" y="153.084" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="281.627" y="163.799" text-anchor="middle" dominant-baseline="central" class="sm mono">0101</text>
<circle class="fb" cx="233.74" cy="177.74" r="12"/>
<text x="233.74" y="177.74" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<text x="257.782" y="197.539" text-anchor="middle" dominant-baseline="central" class="sm mono">0110</text>
<circle class="fb" cx="209.084" cy="194.215" r="12"/>
<text x="209.084" y="194.215" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<text x="222.095" y="220.083" text-anchor="middle" dominant-baseline="central" class="sm mono">0111</text>
<circle class="fa" cx="180" cy="200" r="12"/>
<text x="180" y="200" text-anchor="middle" dominant-baseline="central" class="sm mono">-8</text>
<text x="180" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">1000</text>
<circle class="fa" cx="150.916" cy="194.215" r="12"/>
<text x="150.916" y="194.215" text-anchor="middle" dominant-baseline="central" class="sm mono">-7</text>
<text x="137.905" y="220.083" text-anchor="middle" dominant-baseline="central" class="sm mono">1001</text>
<circle class="fa" cx="126.26" cy="177.74" r="12"/>
<text x="126.26" y="177.74" text-anchor="middle" dominant-baseline="central" class="sm mono">-6</text>
<text x="102.218" y="197.539" text-anchor="middle" dominant-baseline="central" class="sm mono">1010</text>
<circle class="fa" cx="109.785" cy="153.084" r="12"/>
<text x="109.785" y="153.084" text-anchor="middle" dominant-baseline="central" class="sm mono">-5</text>
<text x="78.3733" y="163.799" text-anchor="middle" dominant-baseline="central" class="sm mono">1011</text>
<circle class="fa" cx="104" cy="124" r="12"/>
<text x="104" y="124" text-anchor="middle" dominant-baseline="central" class="sm mono">-4</text>
<text x="70" y="124" text-anchor="middle" dominant-baseline="central" class="sm mono">1100</text>
<circle class="fa" cx="109.785" cy="94.9161" r="12"/>
<text x="109.785" y="94.9161" text-anchor="middle" dominant-baseline="central" class="sm mono">-3</text>
<text x="78.3733" y="84.2009" text-anchor="middle" dominant-baseline="central" class="sm mono">1101</text>
<circle class="fa" cx="126.26" cy="70.2599" r="12"/>
<text x="126.26" y="70.2599" text-anchor="middle" dominant-baseline="central" class="sm mono">-2</text>
<text x="102.218" y="50.4609" text-anchor="middle" dominant-baseline="central" class="sm mono">1110</text>
<circle class="fa" cx="150.916" cy="53.7852" r="12"/>
<text x="150.916" y="53.7852" text-anchor="middle" dominant-baseline="central" class="sm mono">-1</text>
<text x="137.905" y="27.9165" text-anchor="middle" dominant-baseline="central" class="sm mono">1111</text>
<line class="arw-a" x1="191.315" y1="180.886" x2="198.338" y2="216.194"/>
<text x="180" y="114" text-anchor="middle" dominant-baseline="central" class="sm">＋1 就往</text>
<text x="180" y="134" text-anchor="middle" dominant-baseline="central" class="sm">順時針走一格</text>
<text x="180" y="256" text-anchor="middle" dominant-baseline="central" class="sm ta">7 ＋ 1 → −8：跨過紅線就是溢位</text>
<text x="330" y="44" text-anchor="middle" dominant-baseline="central" class="sm tb">正</text>
<text x="30" y="44" text-anchor="middle" dominant-baseline="central" class="sm ta">負</text>
</svg>
<figcaption>加法就是順時針走：走過最下面 7 和 −8 的交界，就是溢位</figcaption>
</figure>

**為什麼「反相再加 1」就是取負**：$x$ 和 $\sim x$ 每一位都相反，加起來是 1111，也就是 −1。所以 $x+\sim x=-1$，移項得 $-x=\sim x+1$。

例：$-3$：$3=0011$，反相 1100，加 1 得 **1101**。

**溢位**：兩個正數相加得到負數（或兩個負數相加得到正數），結果就超出範圍了。例（4 位元）：5 ＋ 4 是 `0101` ＋ `0100` ＝ `1001`，讀起來是 −7，溢位。

#### 浮點數：二進位的科學記號

$$\begin{gathered}(-1)^s\times1.f\times2^{e-127}\\(\text{單精度：}s\text{ 1 位、}e\text{ 8 位、}f\text{ 23 位})\end{gathered}$$

**每一部分的意思**：

- $s$：正負號，0 正 1 負。
- $1.f$：二進位科學記號的有效數字。整理成 $1.xxx\times2^k$ 時，小數點前一定是 1，所以**那個 1 不存**（省一位元），只存小數點後的 $f$。
- $e-127$：指數要能是負的，但 $e$ 用無號數存，所以存「實際指數 ＋ 127」（bias）。$e$ 從 1 到 254 對應指數 −126 到 127；全 0 和全 1 留給 0、非正規數、無限大和 NaN。

例：$5.0=101.0_2=1.01\times2^2$。

- $s=0$
- $e=2+127=129=1000\,0001$
- $f=0100\cdots0$（小數點後的 01，後面補 0）

<figure class="fig">
<svg viewBox="0 0 360 168" role="img" aria-label="單精度浮點數 5.0 的 32 個位元：符號 s 1 位是 0；指數 e 8 位是 1000 0001，也就是 129；小數 f 23 位是 0100 後面全是 0。數值等於 1.01（二進位）乘以 2 的 129 減 127 次方，等於 1.25 乘 4 等於 5。">
<rect class="fa" x="10" y="40" width="30" height="34"/>
<text x="25" y="57" text-anchor="middle" dominant-baseline="central" class="mono">0</text>
<rect class="fb" x="40" y="40" width="112" height="34"/>
<text x="96" y="57" text-anchor="middle" dominant-baseline="central" class="mono">1000 0001</text>
<rect class="fc" x="152" y="40" width="198" height="34"/>
<text x="251" y="57" text-anchor="middle" dominant-baseline="central" class="mono">0100 0000 … 0</text>
<text x="25" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono ta">s</text>
<text x="96" y="28" text-anchor="middle" dominant-baseline="central" class="sm tb">e：8 位</text>
<text x="251" y="28" text-anchor="middle" dominant-baseline="central" class="sm tc">f：23 位</text>
<text x="25" y="92" text-anchor="middle" dominant-baseline="central" class="sm">正</text>
<text x="96" y="92" text-anchor="middle" dominant-baseline="central" class="sm">129 ＝ 2 ＋ 127</text>
<text x="251" y="92" text-anchor="middle" dominant-baseline="central" class="sm">1.01 的小數部分 01</text>
<text x="180" y="130" text-anchor="middle" dominant-baseline="central" class="sm mono">(−1)⁰ × 1.01₂ × 2^(129−127) ＝ 1.25 × 4 ＝ 5</text>
<text x="180" y="152" text-anchor="middle" dominant-baseline="central" class="sm mono">十六進位 0x40A00000</text>
</svg>
<figcaption>32 個位元切成 1、8、23 三段；前面那個 1 不存，指數多存 127</figcaption>
</figure>

**為什麼浮點加法不滿足結合律**：$f$ 只有固定幾位，結果要捨入。用「十進位只保留 4 位有效數字」來想：

- $(1000+0.4)+0.4$：$1000.4$ 捨入成 $1000$，再加 $0.4$ 又捨入成 $1000$
- $1000+(0.4+0.4)=1000+0.8=1000.8$，捨入成 $1001$

小的數單獨加到大數上會被「吃掉」，先把小的加在一起，就有機會留下來。所以**由小加到大比較準**。

#### RISC 和 PC-relative：用比喻記

- **RISC**：每條指令都簡單、一樣長，像標準化的零件，流水線每一站的工作量平均，容易 pipeline。
- **PC-relative**：「往後跳 3 條」而不是「跳到 1000 號」。整個程式搬到別的位址，「往後 3 條」還是對的；而且 3 這個數字很小，用很少位元就能寫進指令裡。

!!! key "數字表示題要算什麼"
    | 題目問 | 怎麼算 |
    |---|---|
    | 二補數取負 | 反相再加 1；$n$ 位元的範圍是 $-2^{n-1}$ 到 $2^{n-1}-1$ |
    | 最高位是 1 的 pattern 是多少 | 取負得到它的大小，再加負號；或最高位當 $-2^{n-1}$，加上其餘位元 |
    | 加法有沒有溢位 | 兩個同號的數相加、結果變號才溢位；異號相加不會溢位 |
    | 十進位 → IEEE 754 | 寫成 $1.xxx\times2^k$；$e=k+127$；$f$ 是小數點後的位元 |
    | IEEE 754 → 十進位 | 切成 1／8／23 位：$(-1)^s\times1.f\times2^{e-127}$（[9.2](#u9-dec)） |

    名詞對照：two's complement（二補數）、overflow（溢位）、sign／exponent／fraction（符號／指數／小數）、bias（偏移量）、normalized（正規化）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[指令：計算機的語言](https://saberliou.github.io/PrepareCSEMaster/ComputerOrganization/Chapter01.html)：ISA、MIPS 暫存器與記憶體、程式的轉譯（組譯、連結、載入）。
    - **中文筆記**：〈[浮點數運算和定點數操作](https://hackmd.io/Z-6yRXzrSp6z6TtH8QH-rw)〉的「浮點數表示法」一節，再往後是 NaN、無限大這些特殊值。
    - **英文**：〈[IEEE 754 conversions](https://teaching.idallen.com/cst8214/08w/notes/ieee754_conversions.txt)〉一步一步手算十進位和 IEEE 754 互換，適合練習。

#### 換你試試

**T-1.** 用 4 位元二補數算 $6+3$，結果是什麼？有沒有溢位？

??? quiz "看答案"
    $0110+0011=1001$，讀起來是 −7。兩個正數加出負數，溢位。

**T-2.** $-2.5$ 的單精度浮點表示（寫出 $s$、$e$、$f$）。

??? quiz "看答案"
    $2.5=10.1_2=1.01\times2^1$。$s=1$、$e=128=1000\,0000$、$f=0100\cdots0$。整個是 `1 10000000 01000000000000000000000`（0xC0200000）。

**T-3.** 8 位元二補數中，哪一個 pattern 取負之後還是它自己？

??? quiz "看答案"
    1000 0000（−128）：反相 0111 1111，加 1 又是 1000 0000。

### 9.1 考古題與重點整理 {#u9-1}

!!! example "115 Q3（15 分）：RISC 與 PC-relative addressing"
    **Q3.1 為什麼現代 ISA 偏好 RISC**：指令簡單、長度固定 → 解碼快、容易 pipeline、每級時間平均；複雜指令的延遲不一，會拉長週期或需要微碼。指令數變多的代價，由更高的時脈和更低的 CPI 補回來（CPU time ＝ IC × CPI × T，三者要一起看）。另外編譯器實際上很少用到複雜指令。

    **Q3.2(a) 系統層**：(1) **位置無關**：程式被載入到不同位址（動態連結、共享函式庫、ASLR）時，相對位移不變，不用重新定位；(2) branch 目標通常很近，offset 用少少幾個位元就夠，**指令較短、程式密度高**，對 I-cache 有利。

    **Q3.2(b) 微架構層**：目標位址 ＝ PC ＋ 立即值，在 ID（甚至 IF）就能算出來，**不用讀暫存器**，所以可以提早算出目標、減少 control hazard 的 penalty。

!!! example "115 Q4（15 分）：二補數與浮點"
    **Q4.1**：8 位元二補數範圍 $-128$ 到 $127$。不對稱是因為 0 佔用了符號位元為 0 的一個 pattern：符號位元 0 有 128 個 pattern（0 到 127），符號位元 1 也有 128 個（$-1$ 到 $-128$）。多出來的是 **1000 0000 ＝ $-128$**，它沒有對應的正數，取負（反相加 1）還是自己，會溢位。

    **Q4.2**：(a) 浮點數只有固定位數的 mantissa，**每次運算都會捨入**，所以加法**不滿足結合律**：$(a+b)+c\ne a+(b+c)$；而且大數加小數時，小數的低位元在對齊指數時被移出（被「吃掉」）。(b) **由小到大加比較準**：小的數先累加成較大的部分和，再跟大數相加，被捨掉的誤差較少。

!!! example "111 P1.1（2%）：為什麼需要虛擬記憶體，優缺點"
    **好處**：程式可以用比實體記憶體更大的位址空間；每個 process 有獨立位址空間，彼此保護；方便共享（共享函式庫）和重新定位。**壞處**：位址轉換的時間與硬體成本（需要 TLB）、page table 佔記憶體、page fault 時要存取磁碟非常慢。

### 9.2 從位元解回數值：進位轉換、二補數、IEEE 754 {#u9-dec}

100 年（10%）和 103 年（14%）都考過：給一串十六進位，問它當成二補數整數、當成單精度浮點數各是多少；十進位轉八進位、十六進位；有號數相加會不會溢位。[9.0](#u9-0) 教的是「數值 → 位元」，這一節反過來。

#### 十六進位、八進位跟二進位怎麼互換？

**一個十六進位數字 ＝ 4 個位元**，一個八進位數字 ＝ 3 個位元。所以先換成二進位，再從**右邊**開始分組：

- $520=512+8=1000001000_2$
- 每 3 位一組：1｜000｜001｜000 → **$1010_8$**
- 每 4 位一組：10｜0000｜1000 → **$208_{16}$**

十進位換二進位，可以一直除以 2 取餘數，或像上面拆成 2 的次方相加（520 ＝ 512 ＋ 8），數字小時拆比較快。

#### 二補數：最高位元是 1 時怎麼讀？

n 位元的二補數，最高位元的權重是 $-2^{n-1}$，其他位元照常：

$$\text{值}=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i$$

**兩種算法，選一種**：

1. **當成無號數，再減 $2^n$**：8 位元的 `1001 1100` ＝ 156，$156-256=-100$。
2. **反相加 1 得到絕對值**：`1001 1100` 反相 `0110 0011`，加 1 是 `0110 0100` ＝ 100，所以是 −100。

**寫成 n 位元的負數**：$-x$ 就是 $2^n-x$ 的二進位。例：10 位元的 −320 ＝ $1024-320=704$ ＝ **`10 1100 0000`**。

**溢位**：n 位元二補數的範圍是 $-2^{n-1}$ 到 $2^{n-1}-1$（10 位元是 −512 到 511）。**兩個同號的數相加，結果的符號變了**，就是溢位；異號相加永遠不會溢位。

#### IEEE 754 單精度：照這四步解

1. 十六進位換成 32 位元。
2. 切成 **s（1 位）、e（8 位）、f（23 位）**。
3. 先看 e 是不是全 0 或全 1（特殊值，下表）。
4. 一般情況：$(-1)^s\times1.f\times2^{e-127}$。

| e | f | 代表 |
|---|---|---|
| 全 0 | 0 | ±0（有兩個 0：+0、−0） |
| 全 0 | 不是 0 | 非正規數（denormal）：$(-1)^s\times0.f\times2^{-126}$，用來表示比最小正規數還小的數 |
| 1 到 254 | 任何 | 正規數：$(-1)^s\times1.f\times2^{e-127}$ |
| 全 1（255） | 0 | ±∞（例如 1/0） |
| 全 1（255） | 不是 0 | **NaN**（not a number）：0/0、∞ − ∞、$\sqrt{-1}$ |

**幾個邊界值**（單精度）：最小的正規數 $2^{-126}\approx1.18\times10^{-38}$；最大的正規數 $(2-2^{-23})\times2^{127}\approx3.4\times10^{38}$；最小的非正規數 $2^{-149}\approx1.4\times10^{-45}$。

!!! example "100 Q2（10%）：32 位元的 0xA4180000 代表什麼十進位數？(1) 當成二補數整數 (2) 當成單精度 IEEE 754"
    **換成二進位**：A 4 1 8 0 0 0 0 → `1010 0100 0001 1000 0000 0000 0000 0000`。

    **(1) 二補數（−1,541,931,008）**：最高位元是 1，是負數。當成無號數是 $\text{0xA4180000}=2{,}753{,}036{,}288$，減掉 $2^{32}=4{,}294{,}967{,}296$，得 **−1,541,931,008**。

    **(2) IEEE 754（約 $-3.296\times10^{-17}$）**：

    - **s（1）**：第一位是 1 → 負數。
    - **e（72）**：接下來 8 位 `0100 1000` ＝ 72，實際指數 $72-127=-55$。
    - **f（0.1875）**：剩下 23 位 `001 1000 0000 …` ＝ $0.0011_2=\frac18+\frac1{16}=0.1875$。
    - **值**：$-1.1875\times2^{-55}\approx-3.296\times10^{-17}$。

    考試寫到 $-1.1875\times2^{-55}$ 就夠了（不能用計算機）。我用程式直接把這 4 個 byte 當成 float 讀出來，是 $-3.2959746\times10^{-17}$，跟手算一樣。

!!! example "103 Q2（14%）：(a) $(520)_{10}$ 的八進位、十六進位 (b) −320 的 10 位元二補數 (c) 10 位元二補數 256 ＋ 257 的結果 (d) −0.75 的 IEEE 754 單精度"
    **(a)（$1010_8$、$208_{16}$）**：$520=1000001000_2$，三位一組 1｜000｜001｜000，四位一組 10｜0000｜1000（見上面）。

    **(b)（`10 1100 0000`）**：$2^{10}-320=704=512+128+64$ → `10 1100 0000`。

    驗算：反相 `01 0011 1111`，加 1 是 `01 0100 0000` ＝ 256 ＋ 64 ＝ 320 ✓。

    **(c)（溢位）**：10 位元的範圍是 −512 到 511，$256+257=513$ 超過了。

    - 位元：`01 0000 0000` ＋ `01 0000 0001` ＝ `10 0000 0001`。
    - 兩個正數相加，最高位元變成 1，讀起來是 $513-1024=-511$。**兩個正數加出負數，溢位**，結果不正確。

    **(d)（0xBF400000）**：$0.75=0.11_2=1.1_2\times2^{-1}$。

    - $s=1$（負數）
    - $e=-1+127=126$ ＝ `0111 1110`
    - $f$ ＝ 小數點後的 1，後面補 0：`100 0000 0000 0000 0000 0000`

    合起來 `1 01111110 10000000000000000000000` ＝ **0xBF400000**。

#### 觀念小考

<div class="mcq" data-ans="2" markdown="1">

**C-1.** 0xC1480000 當成單精度浮點數是多少？

1. 12.5
2. −12.5
3. −6.25
4. −25.0

??? quiz "看解析"
    **B**。`1100 0001 0100 1000 0…`：s ＝ 1；e ＝ `1000 0010` ＝ 130，指數 3；f ＝ `1001` → 1.1001₂ ＝ 1.5625。$-1.5625\times2^3=-12.5$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 8 位元二補數 `1001 1100` 是多少？

1. 156
2. −28
3. −100
4. −99

??? quiz "看解析"
    **C**。當成無號數 156，減 256 得 −100。或反相 `0110 0011` 加 1 得 `0110 0100` ＝ 100。D 是只反相、忘了加 1。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 單精度浮點數裡，e 全是 1、f 不是 0，代表？

1. +∞
2. 最大的正規數
3. 非正規數
4. NaN

??? quiz "看解析"
    **D**。e 全 1：f ＝ 0 是 ±∞，f ≠ 0 是 NaN（例如 0/0）。最大的正規數 e 是 254（`1111 1110`）。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** 8 位元二補數，下面哪一個加法會溢位？

1. 100 ＋ 50
2. −100 ＋ 50
3. −60 ＋（−60）
4. 127 ＋（−1）

??? quiz "看解析"
    **A**。150 超過 127。兩個同號相加才可能溢位：C 是 −120，還在 −128 以上；B、D 是異號相加，永遠不會溢位。

</div>

**W-1.** 0xC0A00000 分別當成 (a) 二補數整數 (b) 單精度浮點數，各是多少？

??? quiz "看參考答案"
    `1100 0000 1010 0000 0000 0000 0000 0000`

    **(a) 二補數**：最高位元 1，是負數。$\text{0xC0A00000}=3{,}231{,}711{,}232$，減 $2^{32}$ 得 **−1,063,256,064**。

    **(b) 浮點**：s ＝ 1；e ＝ `1000 0001` ＝ 129，指數 2；f ＝ `010 0…` ＝ 0.25。$-1.25\times2^2=$ **−5.0**。

    同樣 32 個位元，看你怎麼解讀，值完全不同。

**W-2.** 把 12.5 寫成單精度浮點數的十六進位。

??? quiz "看參考答案"
    $12.5=1100.1_2=1.1001_2\times2^3$。

    - s ＝ 0
    - e ＝ 3 ＋ 127 ＝ 130 ＝ `1000 0010`
    - f ＝ `1001 000…`（小數點後的 1001，補滿 23 位）

    `0 10000010 10010000000000000000000` → 每 4 位一組 `0100 0001 0100 1000 0000 …` ＝ **0x41480000**。（跟 C-1 只差在 s。）

### 9.3 MIPS 組合語言：把 C 翻成指令 {#u9-mips}

101、102、103 年各考一題 10%：C 程式翻成 MIPS 後挖掉幾個運算元要你填、數一段程式存取記憶體幾次、說出每條指令用哪種定址模式。新版 COD 改用 RISC-V，但觀念一模一樣：**暫存器怎麼分工、陣列位址怎麼算、迴圈和函式怎麼寫**。

#### 暫存器各管什麼？

MIPS 有 32 個 32 位元的暫存器，名字代表用途：

| 名字 | 用途 | 呼叫函式時 |
|---|---|---|
| `$zero` | 永遠是 0 | — |
| `$v0`、`$v1` | 函式的回傳值 | — |
| `$a0`–`$a3` | 函式的參數 | — |
| `$t0`–`$t9` | 暫存（temporary） | 被呼叫的函式可以隨便改 |
| `$s0`–`$s7` | 存變數（saved） | 被呼叫的函式要改，得先存到 stack、用完還原 |
| `$sp` | stack pointer | — |
| `$ra` | 回傳位址（return address） | `jal` 會把它設好 |

#### 為什麼陣列的位址要乘 4？

一個 int 是 4 bytes，MIPS 用 **byte 位址**。`A[i]` 的位址 ＝ A 的起點 ＋ $4\times i$。

- 乘 4 可以用 `sll $t1,$s3,2`（左移 2 位），或 `add` 兩次（$i+i=2i$、$2i+2i=4i$）。
- 位移量固定時直接寫在指令裡：`A[3]` 是 `lw $t0,12($s5)`（$3\times4=12$）。

`lw $t0,8($s0)` 的意思：位址 ＝ `$s0` ＋ 8，從那裡讀一個 word 放進 `$t0`。

#### 迴圈、if 和函式怎麼寫？

- **條件跳躍**：`beq a,b,L`（相等就跳到 L）、`bne a,b,L`（不相等就跳）。比大小用 `slt t,a,b`（a < b 時 t ＝ 1），再配 `beq`／`bne` 跟 `$zero` 比。
- **if-else**：條件**相反**時跳去 else，做完 then 再 `j Exit` 跳過 else。
- **函式**：`jal swap` 跳去 swap，同時把回來的位址存進 `$ra`；函式最後 `jr $ra` 跳回去。參數放 `$a0`–`$a3`，回傳值放 `$v0`。

#### 三種指令格式

| 格式 | 欄位（位元數） | 例子 |
|---|---|---|
| R | op 6、rs 5、rt 5、rd 5、shamt 5、funct 6 | `add`、`sub`、`slt`、`sll` |
| I | op 6、rs 5、rt 5、immediate 16 | `addi`、`lw`、`sw`、`beq` |
| J | op 6、address 26 | `j`、`jal` |

#### 五種定址模式（addressing mode）

「運算元從哪裡來」：

| 定址模式 | 運算元在哪 | 例子 |
|---|---|---|
| 立即（immediate） | 寫在指令裡的常數 | `addi $a0,$a0,1` 的 1 |
| 暫存器（register） | 暫存器 | `add $t0,$s1,$s2` |
| 基底（base／displacement） | 記憶體，位址 ＝ 暫存器 ＋ 常數 | `lw $t0,8($s0)` |
| PC-relative | 跳到 PC ＋ 4 ＋ offset × 4 | `beq`、`bne` |
| pseudo-direct | 跳到 PC 最高 4 位 ＋ 26 位 address × 4 | `j`、`jal` |

!!! example "101 Q3（10%）：`swap(int v[], int k)` 交換 `v[k]` 和 `v[k+1]`。v、k、temp 在 `$a0`、`$a1`、`$t0`，還可以用 `$t1`、`$t2`。填 OPA–OPD"
    **C 程式**：`temp = v[k]; v[k] = v[k+1]; v[k+1] = temp;`

    **思路**：先算出 `v[k]` 的位址放 `$t1`，`v[k+1]` 就在它後面 4 bytes，用 `4($t1)`。

    ```text
    swap: sll $t1,$a1,2   # k*4
          add $t1,$a0,$t1 # &v[k]
          lw  $t0,0($t1)  # temp
          lw  $t2,4($t1)  # v[k+1]
          sw  $t2,0($t1)  # v[k]=
          sw  $t0,4($t1)  # v[k+1]=
          jr  $ra
    ```

    | 運算元 | 答案 | 理由 |
    |---|---|---|
    | OPA | `$t1` | v 的起點 ＋ 4k ＝ `v[k]` 的位址 |
    | OPB | `$t1` | `v[k+1]` 在 `v[k]` 後面 4 bytes |
    | OPC | `$t2` | `v[k]` 存進剛讀出的 `v[k+1]` |
    | OPD | `$t0` | `v[k+1]` 存進 temp |

!!! example "102 Q2（10%）：C 迴圈 `Loop: g = g + A[i]; i = i + j; if (i != h) goto Loop;`。g、h、i、j 在 `$s1`–`$s4`，A 的起點在 `$s5`，可以用 `$t0`、`$t1`。填 OPA–OPE"
    ```text
    Loop: add $t1,$s3,$s3 # 2i
          add $t1,$t1,$t1 # 4i
          add $t1,$t1,$s5 # &A[i]
          lw  $t0,0($t1)  # A[i]
          add $s1,$s1,$t0 # g
          add $s3,$s3,$s4 # i+=j
          bne $s3,$s2,Loop
    ```

    | 運算元 | 答案 | 理由 |
    |---|---|---|
    | OPA | `$s3` | $i+i=2i$ |
    | OPB | `$s5` | $4i$ ＋ A 的起點 ＝ `A[i]` 的位址 |
    | OPC | `$t1` | 從剛算好的位址讀 |
    | OPD | `$s1` | 結果寫回 g |
    | OPE | `$s2` | i 跟 h 比，不相等就回到 Loop |

!!! example "103 Q4（10%）：`lw $v1,0($a0)`、`add $v2,$v2,$v1`、`sw $v2,0($a1)`、`addi $a0,$a0,1`。(a) 指令記憶體、資料記憶體各存取幾次 (b) 四條指令的定址模式"
    （題目寫 `$v2`，MIPS 其實只有 `$v0`、`$v1`，照題目當成一個暫存器就好，不影響答案。）

    **(a) 指令記憶體 4 次、資料記憶體 2 次**：每條指令都要抓一次；只有 `lw`（讀）和 `sw`（寫）存取資料記憶體。

    **(b)**：

    | 指令 | 定址模式 |
    |---|---|
    | `lw $v1,0($a0)` | 基底（base／displacement）：位址 ＝ `$a0` ＋ 0 |
    | `add $v2,$v2,$v1` | 暫存器 |
    | `sw $v2,0($a1)` | 基底 |
    | `addi $a0,$a0,1` | 立即（常數 1 在指令裡），另一個運算元用暫存器 |

#### 觀念小考

<div class="mcq" data-ans="4" markdown="1">

**C-1.** `beq $s0,$s1,L` 的跳躍目標是用哪一種定址模式算的？

1. 立即
2. 基底
3. pseudo-direct
4. PC-relative

??? quiz "看解析"
    **D**。目標 ＝ PC ＋ 4 ＋ offset × 4，offset 是 16 位元的立即值。`j` 才是 pseudo-direct（26 位元）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** int 陣列 A 的起點在 `$s0`。`lw $t0,12($s0)` 讀的是？

1. `A[12]`
2. `A[3]`
3. `A[4]`
4. `A[48]`

??? quiz "看解析"
    **B**。位址 ＝ 起點 ＋ 12 bytes，一個 int 4 bytes，$12\div4=3$。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-3.** 被呼叫的函式要用 `$s0`，應該怎麼做？

1. 直接用，因為 `$s` 是給被呼叫的函式用的
2. 先存到 `$t0`
3. 先把舊的值存到 stack，用完再還原
4. 不能用 `$s0`

??? quiz "看解析"
    **C**。`$s0`–`$s7` 是 saved register：呼叫的人以為它們不會被改。被呼叫的函式要用，就得先存起來、回去之前還原。`$t` 暫存器才是可以直接改的。

</div>

**W-1.** f、g、h、i、j 在 `$s0`–`$s4`。把 `if (i == j) f = g + h; else f = g - h;` 翻成 MIPS。

??? quiz "看參考答案"
    ```text
          bne $s3,$s4,Else
          add $s0,$s1,$s2
          j   Exit
    Else: sub $s0,$s1,$s2
    Exit:
    ```

    **重點**：條件**相反**時跳去 Else（`i == j` 的相反是 `bne`）；then 做完要 `j Exit` 跳過 else，不然會接著做 `sub`。

**W-2.** h 在 `$s2`、int 陣列 A 的起點在 `$s3`。把 `A[12] = h + A[8];` 翻成 MIPS。

??? quiz "看參考答案"
    ```text
    lw  $t0,32($s3)
    add $t0,$s2,$t0
    sw  $t0,48($s3)
    ```

    `A[8]` 的位移是 $8\times4=32$，`A[12]` 是 $12\times4=48$。存取記憶體兩次（一次讀、一次寫），抓指令三次。

### 9.4 ALU 硬體：進位前瞻加法器與乘法器 {#u9-alu}

101 年考了兩題（2 位元加法器的進位式 15%、乘法器硬體的是非 10%），102 年考了 16 位元進位前瞻加法器（10%）。這幾題都是 COD 第 3 章和附錄的經典圖，**會寫 g、p 和進位式，會手跑乘法器**就夠了。布林式的化簡見[離散 7.6](discrete.html#u7-bool)。

#### 一位元全加器：進位什麼時候是 1？

三個輸入 a、b、c（從右邊來的進位），輸出 sum 和 carry-out：

- $\text{sum}=a\oplus b\oplus c$（1 的個數是奇數）
- $c_{\text{out}}=ab+ac+bc$（**至少兩個是 1**）

**ripple-carry 加法器**：把 n 個全加器串起來，每一位都要等右邊那一位的進位算好。每一位約 2 個邏輯閘的延遲，16 位元就要約 32 個閘延遲，位數越多越慢。

#### generate 和 propagate：不用等，直接算出每一位的進位

把 $c_{i+1}=a_ib_i+(a_i+b_i)c_i$ 拆成兩個訊號：

| 訊號 | 定義 | 意思 | 比喻（水管） |
|---|---|---|---|
| generate $g_i$ | $a_ib_i$ | 這一位**自己就會產生**進位（1＋1） | 這一段自己有水龍頭 |
| propagate $p_i$ | $a_i+b_i$ | 右邊有進位來，這一位會**傳下去** | 這一段的閥門是開的 |

$$c_{i+1}=g_i+p_ic_i$$

一直代下去，每個進位都只跟 g、p、$c_0$ 有關，**全部可以同時算**：

$$\begin{aligned}c_1&=g_0+p_0c_0\\c_2&=g_1+p_1g_0+p_1p_0c_0\\c_3&=g_2+p_2g_1+p_2p_1g_0+p_2p_1p_0c_0\\c_4&=g_3+p_3g_2+p_3p_2g_1\\&\quad+p_3p_2p_1g_0+p_3p_2p_1p_0c_0\end{aligned}$$

讀法：$c_4$ 是 1 的情況 ＝ 第 3 位自己產生；或第 2 位產生、第 3 位傳下去；或……；或 $c_0$ 是 1、四位都傳下去。

#### 16 位元：再加一層

每 4 位一組，每組算出「整組」的 generate 和 propagate（大寫）：

- $P_i=p_3p_2p_1p_0$：**四位都會傳**，右邊的進位才會一路傳過整組。
- $G_i=g_3+p_3g_2+p_3p_2g_1+p_3p_2p_1g_0$：整組**自己會產生**進位（就是上面 $c_4$ 去掉 $c_0$ 那項）。

組和組之間用一樣的式子：

$$\begin{aligned}C_1&=G_0+P_0c_0\\C_2&=G_1+P_1G_0+P_1P_0c_0,\ \dots\end{aligned}$$

$$\begin{aligned}C_4&=G_3+P_3G_2+P_3P_2G_1\\&\quad+P_3P_2P_1G_0+P_3P_2P_1P_0c_0\end{aligned}$$

（$C_i$ 是第 i 組的進位輸入，$C_4$ 是整個 16 位元的進位輸出。）延遲大約是：g、p 一層，P、G 兩層，C 再兩層，共 5 個閘延遲，比 ripple 的 32 個快很多。

!!! example "102 Q3（10%）：四個 4 位元 ALU 用進位前瞻組成 16 位元加法器。a ＝ 0001 1010 0011 0011、b ＝ 1110 0101 1110 1011，Carry_In ＝ 0。求 $P_0$–$P_3$、$G_0$–$G_3$ 和 $C_4$"
    **第 0 組是最右邊 4 位**（bit 3–0），依序往左。每一位 $g=a\cdot b$、$p=a+b$（下表的位元順序是 bit 3、2、1、0）：

    | 組 | a | b | p | g | $P_i$ | $G_i$ |
    |---|---|---|---|---|---|---|
    | 0（bit 3–0） | 0011 | 1011 | 1011 | 0011 | 0 | 0 |
    | 1（bit 7–4） | 0011 | 1110 | 1111 | 0010 | 1 | 1 |
    | 2（bit 11–8） | 1010 | 0101 | 1111 | 0000 | 1 | 0 |
    | 3（bit 15–12） | 0001 | 1110 | 1111 | 0000 | 1 | 0 |

    - **$P_0$（0）**：$p_2=0$（第 2 位 a、b 都是 0），整組不能傳。
    - **$G_0$（0）**：$g_3+p_3g_2+p_3p_2g_1+p_3p_2p_1g_0=0+1\cdot0+1\cdot0\cdot1+1\cdot0\cdot1\cdot1=0$。第 0、1 位產生的進位被第 2 位擋掉了。
    - **$G_1$（1）**：$g_3+p_3g_2+p_3p_2g_1=0+0+1\cdot1\cdot1=1$（bit 5 產生，bit 6、7 傳上去）。
    - **$P_1$、$P_2$、$P_3$（1）**：每一位至少有一個 1。$G_2$、$G_3$ 沒有任何一位產生進位，是 0。
    - **$C_4$（1）**：$G_3+P_3G_2+P_3P_2G_1+\cdots=0+0+1\cdot1\cdot1+\cdots=1$。

    | 訊號 | $P_0$ | $P_1$ | $P_2$ | $P_3$ | $G_0$ | $G_1$ | $G_2$ | $G_3$ | $C_4$ |
    |---|---|---|---|---|---|---|---|---|---|
    | 值 | 0 | 1 | 1 | 1 | 0 | 1 | 0 | 0 | 1 |

    **驗算**：a ＝ 6707、b ＝ 58859，相加 65566 ＞ 65535，確實有進位輸出。

!!! example "101 Q8（15%）：2 位元加法器，$A_1A_0$ ＋ $B_1B_0$，進位輸入 $C_0$、輸出 $C_2$。(1) 只用 $A_i$、$B_i$、$C_0$ 寫出 $C_2$ (2) 用 $G_i=A_iB_i$、$P_i=A_i+B_i$ 和 $C_0$ 寫出 $C_2$ (3) (1) 的式子比 (2) 好在哪"
    **(1)** 先寫 $C_1=A_0B_0+A_0C_0+B_0C_0$，再代進 $C_2=A_1B_1+A_1C_1+B_1C_1$，展開成積之和：

    $$\begin{aligned}C_2={}&A_1B_1+A_1A_0B_0\\&+A_1A_0C_0+A_1B_0C_0\\&+B_1A_0B_0+B_1A_0C_0\\&+B_1B_0C_0\end{aligned}$$

    **(2)**：$C_2=G_1+P_1G_0+P_1P_0C_0$。

    **(3) (1) 的優點：速度**。(1) 直接從輸入算，是**兩層**的 AND-OR，只有 2 個閘延遲；(2) 要先算出 G、P（多一層），共 3 層。

    **(1) 的缺點**（順便寫，題目可能想問反過來）：7 個乘積項、OR 閘要 7 個輸入，位數一多，項數爆炸性成長；(2) 只有 3 項，而且 G、P 可以共用、可以一層一層往上組（16 位元的兩層 CLA），這是實際用 (2) 的原因。

    兩個式子我用程式代過全部 32 種輸入，都等於真正的進位。

#### 乘法器：像直式乘法一樣「看一位、加一次、移一位」

二進位直式乘法：乘數（multiplier）從最低位開始看，**這一位是 1 就把被乘數（multiplicand）加進去**，每看一位，被乘數就往左移一位。32 位元乘 32 位元，乘積 64 位元。

**基本版**（101 Q4 的 Figure 4.1）：

- 被乘數暫存器 **64 位元**，每次**左移**；乘數暫存器 32 位元，每次**右移**（看最低位）；乘積 64 位元、ALU 64 位元。

**改良版**（Figure 4.2）：發現被乘數左移的效果，跟「乘積右移」一樣，而且乘數移出去的位元剛好空出乘積的位置。

- 被乘數 **32 位元**、不動；ALU **32 位元**，只加到乘積的**左半邊**。
- **乘數一開始放在乘積的右半邊**，左半邊是 0；不需要乘數暫存器。
- 每一輪：看乘積的最低位，是 1 就把被乘數加到左半邊；然後整個乘積**右移 1 位**。

**手跑 4 位元：0010（2）× 0011（3）**，乘積一開始是 `0000 0011`：

| 輪 | 最低位 | 動作 | 乘積 |
|---|---|---|---|
| 0 | | 初始：左半 0、右半是乘數 | 0000 0011 |
| 1 | 1 | 左半加 0010 | 0010 0011 |
| 1 | | 右移 1 位 | 0001 0001 |
| 2 | 1 | 左半加 0010 | 0011 0001 |
| 2 | | 右移 | 0001 1000 |
| 3 | 0 | 不加，右移 | 0000 1100 |
| 4 | 0 | 不加，右移 | 0000 0110 |

結果 0110 ＝ 6 ✓。（左半相加可能有進位，要多留 1 位，右移時移進去。）

!!! example "101 Q4（10%）：改良版乘法器（Figure 4.2）和基本版比，下面的敘述對還是錯"
    | 敘述 | 答案與理由 |
    |---|---|
    | S1：被乘數、ALU、乘數暫存器和乘積暫存器都是 32 位元 | **F**。乘積還是 **64 位元**，而且已經沒有乘數暫存器；32 位元的是被乘數和 ALU |
    | S2：乘積暫存器每一輪右移兩位 | **F**。每一輪右移 **1 位**（看一位乘數） |
    | S3：原本的乘數暫存器不見了，乘數一開始放在乘積的右半邊 | **T**。乘數每移出一位，乘積正好空出一位 |
    | S4：乘積暫存器的左半邊一開始設成 0 | **T**。部分和從 0 開始累加 |
    | S5：被乘數暫存器一開始設成 0 | **F**。被乘數暫存器放的是被乘數，乘法過程中不變 |

#### 觀念小考

<div class="mcq" data-ans="1" markdown="1">

**C-1.** 進位前瞻加法器裡，generate $g_i$ 和 propagate $p_i$ 的定義是？

1. $g_i=a_ib_i$、$p_i=a_i+b_i$
2. $g_i=a_i+b_i$、$p_i=a_ib_i$
3. $g_i=a_i\oplus b_i$、$p_i=a_ib_i$
4. $g_i=a_ib_ic_i$、$p_i=a_i+b_i+c_i$

??? quiz "看解析"
    **A**。兩個都是 1 才會「自己產生」進位（AND）；至少一個是 1，右邊來的進位就會「傳過去」（OR）。有些課本用 $p_i=a_i\oplus b_i$，算進位的結果一樣。

</div>

<div class="mcq" data-ans="3" markdown="1">

**C-2.** 4 位元進位前瞻：a ＝ 1011、b ＝ 0110、$c_0=0$。$c_1$、$c_2$ 各是多少？

1. 1、1
2. 0、0
3. 0、1
4. 1、0

??? quiz "看解析"
    **C**。由右往左：$g_0=1\cdot0=0$、$p_0=1$；$g_1=1\cdot1=1$。$c_1=g_0+p_0c_0=0$；$c_2=g_1+p_1c_1=1$。驗算 $11+6=17=10001_2$，最後也有進位輸出。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-3.** 改良版乘法器（32 位元）裡，下面哪一個是 64 位元？

1. 被乘數暫存器
2. 乘積暫存器
3. ALU
4. 乘數暫存器

??? quiz "看解析"
    **B**。被乘數和 ALU 都縮成 32 位元；乘數放進乘積的右半邊，所以乘積暫存器是 64 位元，也沒有獨立的乘數暫存器。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-4.** 進位前瞻加法器比 ripple-carry 快，主要是因為？

1. 用的邏輯閘比較少
2. 每一位只算 sum，不算進位
3. 時脈比較高
4. 每一位的進位都直接用 g、p 和 $c_0$ 算，不用等右邊那一位

??? quiz "看解析"
    **D**。ripple 的第 i 位要等第 i−1 位的進位，延遲跟位數成正比。進位前瞻把每個進位展開成 g、p、$c_0$ 的式子，同時算出來。代價是閘**比較多**（A 剛好相反）。

</div>

**W-1.** 用改良版乘法器手跑 4 位元的 0011（3）× 0101（5），寫出每一輪的乘積暫存器。

??? quiz "看參考答案"
    乘積一開始 `0000 0101`（右半是乘數 0101）：

    | 輪 | 最低位 | 動作 | 乘積 |
    |---|---|---|---|
    | 1 | 1 | 左半加 0011 | 0011 0101 |
    | 1 | | 右移 | 0001 1010 |
    | 2 | 0 | 不加，右移 | 0000 1101 |
    | 3 | 1 | 左半加 0011 | 0011 1101 |
    | 3 | | 右移 | 0001 1110 |
    | 4 | 0 | 不加，右移 | 0000 1111 |

    結果 `0000 1111` ＝ 15 ＝ 3 × 5 ✓。乘數 0101 的第 0、2 位是 1，所以只有第 1、3 輪有加。

### 9.5 觀念小考 {#u9-concept}

選擇題按下選項就會對答案；問答題先寫在手寫板或紙上，再打開參考答案。

<div class="mcq" data-ans="3" markdown="1">

**C-1.** 8 位元二補數 1111 1100 是多少？

1. 252
2. −3
3. −4
4. −124

??? quiz "看解析"
    **C**。最高位是 1，是負數。取負：反相 0000 0011，加 1 得 0000 0100 ＝ 4，所以是 −4。A 是當成無號數；D 是把最高位當成正負號、剩下的當大小（那是 sign-magnitude）。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-2.** 4 位元二補數算 $(-5)+(-4)$，結果是？

1. −9，沒有溢位
2. 0111（7），溢位
3. 1001（−7），沒有溢位
4. 1001（−7），溢位

??? quiz "看解析"
    **B**。$1011+1100=1\,0111$，只留 4 位元是 0111 ＝ 7。兩個負數加出正數，溢位。−9 超出 4 位元的範圍（−8 到 7），本來就放不下。

</div>

<div class="mcq" data-ans="4" markdown="1">

**C-3.** 單精度浮點數的指數 bias 是多少？

1. 128
2. 255
3. 1023
4. 127

??? quiz "看解析"
    **D**。存的是「實際指數 ＋ 127」，8 位元的 1 到 254 對應指數 −126 到 127。C 的 1023 是雙精度（11 位元指數）的 bias。

</div>

<div class="mcq" data-ans="1" markdown="1">

**C-4.** $-0.75$ 的單精度浮點表示（十六進位）是？

1. 0xBF400000
2. 0x3F400000
3. 0xBF000000
4. 0xC0400000

??? quiz "看解析"
    **A**。$0.75=0.11_2=1.1\times2^{-1}$：$s=1$、$e=-1+127=126=0111\,1110$、$f=1000\cdots$。合起來 1011 1111 0100 0000 … ＝ 0xBF400000。B 是 +0.75；C 是 −0.5；D 是 −3.0。我用程式轉過這四個數。

</div>

<div class="mcq" data-ans="2" markdown="1">

**C-5.** PC-relative 定址最主要的好處是？

1. 可以跳到記憶體裡任何一個位址
2. 程式搬到別的位址還能用，而且 offset 很小、指令短
3. 不需要 ALU 算位址
4. 讓 cache 變大

??? quiz "看解析"
    **B**。目標寫成「離現在幾條」，整個程式搬家也不用改；branch 目標通常很近，用少少的位元就夠（115 Q3）。A 反而是它做不到的：offset 位元有限，跳不遠。

</div>

**W-1.** 0xC1480000 當成單精度浮點數是多少？當成 32 位元二補數整數又是多少？

??? quiz "看參考答案"
    - **切位元**：C1480000 ＝ 1100 0001 0100 1000 0000 …，$s=1$、$e=1000\,0010=130$、$f=1001\,000\cdots$。
    - **浮點數（−12.5）**：$-1.1001_2\times2^{130-127}=-1.5625\times8=-12.5$。
    - **二補數整數（−1052246016）**：最高位是 1，是負數，值 ＝ $\text{0xC1480000}-2^{32}=3242721280-4294967296$。

    同一串位元，看你怎麼解讀，數值完全不同。我用程式轉過，兩個答案都對。

**W-2.** 說明二補數加法什麼時候會溢位，並用 8 位元算 $100+50$、$(-100)+(-50)$、$100+(-50)$。

??? quiz "看參考答案"
    **規則**：兩個同號的數相加、結果的正負號跟它們不一樣，才溢位；一正一負相加，結果的大小不會超過其中一個，不會溢位。（硬體的判斷法：進到最高位的進位 ≠ 最高位出去的進位。）

    | 算式 | 位元 | 讀成 | 溢位？ |
    |---|---|---|---|
    | $100+50$ | 0110 0100 ＋ 0011 0010 ＝ 1001 0110 | −106 | 是：兩個正數加出負數 |
    | $(-100)+(-50)$ | 1001 1100 ＋ 1100 1110 ＝ (1)0110 1010 | 106 | 是：兩個負數加出正數 |
    | $100+(-50)$ | 0110 0100 ＋ 1100 1110 ＝ (1)0011 0010 | 50 | 否：最高位出去的 1 直接丟掉 |

### 9.6 換數字練習 {#u9-drill}

同一種題型換數字多做幾次，直到不用看筆記也算得出來。每題都附完整解答，答案都用程式驗算過；先自己算，再打開對答案。

#### 題型一：二補數與溢位

**做法**：取負：反相加 1；同號相加變號才溢位。

**P-1.** $-37$ 的 8 位元二補數是什麼（寫成二進位和十六進位）？

??? quiz "看完整解答"
    - **37（0010 0101）**：$32+4+1$。
    - **反相（1101 1010）**，**再加 1（1101 1011）**。
    - **答案**：**1101 1011**，0xDB。


**P-2.** 8 位元二補數 1011 0110 是多少？

??? quiz "看完整解答"
    - **最高位是 1**：是負數。
    - **取負**：反相 0100 1001，加 1 得 0100 1010 ＝ 74。
    - **答案**：**−74**。也可以算 $-128+32+16+4+2=-74$。


**P-3.** 16 位元二補數 0xFF9C 是多少？

??? quiz "看完整解答"
    - **最高位是 1**：是負數。
    - **取負**：反相 0x0063，加 1 得 0x0064 ＝ 100。
    - **答案**：**−100**。


**P-4.** 8 位元有號整數算 $90+60$，結果的位元和值？有沒有溢位？

??? quiz "看完整解答"
    - **相加**：0101 1010 ＋ 0011 1100 ＝ 1001 0110。
    - **讀成二補數**：$-128+16+4+2=-106$。
    - **答案**：**溢位**：兩個正數加出負數（150 超過 127）。


**P-5.** 12 位元二補數能表示的範圍？

??? quiz "看完整解答"
    - **答案**：$-2^{11}$ 到 $2^{11}-1$，也就是 **−2048 到 2047**。


**P-6.** 8 位元有號整數算 $-128-1$，結果是多少？有沒有溢位？

??? quiz "看完整解答"
    - **相加**：1000 0000 ＋ 1111 1111 ＝ (1)0111 1111。
    - **只留 8 位元**：0111 1111 ＝ 127。
    - **答案**：**溢位**：兩個負數加出正數。


#### 題型二：IEEE 754 單精度

**做法**：寫成 $1.xxx\times2^k$，$e=k+127$，切成 1／8／23 位元；反過來就照欄位還原。

**P-7.** 10.25 的單精度浮點表示（十六進位）？

??? quiz "看完整解答"
    - **二進位（1010.01）**：$10=1010_2$、$0.25=0.01_2$。
    - **正規化**：$1.01001\times2^3$。
    - **欄位**：$s=0$、$e=3+127=130=1000\,0010_2$、$f=0100\,1000\cdots$。
    - **答案**：0 10000010 01001000… ＝ **0x41240000**。


**P-8.** $-0.375$ 的單精度浮點表示？

??? quiz "看完整解答"
    - **二進位（0.011）**：$0.375=0.25+0.125$。
    - **正規化**：$1.1\times2^{-2}$。
    - **欄位**：$s=1$、$e=-2+127=125=0111\,1101_2$、$f=1000\cdots$。
    - **答案**：1 01111101 1000… ＝ **0xBEC00000**。


**P-9.** 0x42C80000 當成單精度浮點數是多少？

??? quiz "看完整解答"
    - **切位元**：0100 0010 1100 1000 …：$s=0$、$e=1000\,0101_2=133$、$f=1001\,0\cdots$。
    - **數值**：$1.1001_2\times2^{133-127}=1.5625\times64=$ **100**。


**P-10.** 0xC0E00000 當成單精度浮點數是多少？

??? quiz "看完整解答"
    - **切位元**：1100 0000 1110 0000 …：$s=1$、$e=1000\,0001_2=129$、$f=1100\cdots$。
    - **數值**：$-1.11_2\times2^{2}=-1.75\times4=$ **−7**。


**P-11.** 1.0 的單精度浮點表示？

??? quiz "看完整解答"
    - **正規化**：$1.0\times2^0$，$f$ 全是 0。
    - **指數**：$e=0+127=127=0111\,1111_2$。
    - **答案**：0 01111111 000… ＝ **0x3F800000**。


**P-12.** 6.5 的單精度浮點表示？

??? quiz "看完整解答"
    - **二進位（110.1）**：$6=110_2$、$0.5=0.1_2$。
    - **正規化**：$1.101\times2^2$。
    - **欄位**：$s=0$、$e=129=1000\,0001_2$、$f=1010\cdots$。
    - **答案**：0 10000001 1010… ＝ **0x40D00000**。


### 9.7 考古題變化題 {#u9-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題：建議先回去看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

**考古變化 1.**（改自 100 Q2・換數字）32 位元的 0xC1A40000 代表什麼十進位數？(1) 當成二補數整數 (2) 當成單精度 IEEE 754

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；這次指數比較大，浮點數會是一個好看的數。
    - **二進位**：C 1 A 4 0 0 0 0 → `1100 0001 1010 0100 0000 0000 0000 0000`。
    - **(1) 二補數**：最高位元是 1，是負數。$\text{0xC1A40000}=3{,}248{,}750{,}592$，減掉 $2^{32}$ 得 **−1,046,216,704**。
    - **(2) IEEE 754**：
        - s ＝ 1 → 負數。
        - e ＝ `1000 0011` ＝ 131，實際指數 $131-127=4$。
        - f ＝ `010 0100 0…` ＝ $0.01001_2=\frac14+\frac1{32}=0.28125$。
        - 值 $=-1.28125\times2^4=$ **−20.5**。

    我用程式把這 32 個位元分別當成整數和浮點數解讀過，答案一樣。


**考古變化 2.**（改自 103 Q2・換數字）(a) $(300)_{10}$ 的八進位、十六進位 (b) −200 的 10 位元二補數 (c) 10 位元二補數 300 ＋ 250 的結果 (d) −1.625 的 IEEE 754 單精度（十六進位）

??? quiz "看完整解答"
    - **跟原題差在哪**：四小題的數字都換了，做法一樣。
    - **(a)**：$300=100101100_2$。三位一組 100｜101｜100 → **$454_8$**；四位一組 1｜0010｜1100 → **$12C_{16}$**。
    - **(b)**：$2^{10}-200=824=512+256+32+16+8$ → **`11 0011 1000`**。驗算：反相 `00 1100 0111`，加 1 是 `00 1100 1000` ＝ 128＋64＋8 ＝ 200 ✓
    - **(c)**：10 位元的範圍是 −512 到 511，$300+250=550$ 超過了。位元相加得 `10 0010 0110`，讀起來是 $550-1024=-474$。**兩個正數加出負數，溢位**。
    - **(d)**：$1.625=1.101_2$，指數 0 → e ＝ 127 ＝ `0111 1111`；s ＝ 1；f ＝ `101 0000…`。合起來 `1011 1111 1101 0000 …` ＝ **0xBFD00000**。

    我用程式把每一小題都轉換過，答案一樣。


**考古變化 3.**（改自 115 Q4・換數字・實際算）(1) 6 位元二補數的範圍是多少？哪一個 bit pattern 沒有對應的正數？(2) 用單精度浮點數舉一個例子，說明 $(a+b)+c\ne a+(b+c)$。

??? quiz "看完整解答"
    - **跟原題差在哪**：(1) 換成 6 位元；(2) 原題要你說明，這題要你舉出具體的數字。
    - **(1)**：範圍 $-2^5$ 到 $2^5-1$，也就是 **−32 到 31**。多出來的是 **`100000` ＝ −32**，取負（反相加 1）還是 `100000` 自己。
    - **(2)** 取 $a=10^8$、$b=-10^8$、$c=1$：
        - $(a+b)+c=0+1=$ **1**。
        - $a+(b+c)$：$b+c=-99999999$，但單精度只有 24 位元的有效數字，在 $10^8$ 附近相鄰兩個能表示的數差 8，所以 $-99999999$ 會被捨入成 $-10^8$。結果 $a+(-10^8)=$ **0**。
        - 兩個答案不一樣，所以浮點數加法**不滿足結合律**；小數先加起來再跟大數相加，誤差比較小。

    我用程式照單精度的規則逐步捨入算過，答案一樣。


**考古變化 4.**（改自 102 Q2、101 Q3・換程式）把 C 迴圈 `while (save[i] == k) i += 1;` 翻成 MIPS。i、k 在 `$s3`、`$s5`，save 的起點在 `$s6`，可以用 `$t0`、`$t1`。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 do-while 型（先做再判斷）；這題是 while 型，要先判斷、不符合就跳出去。
    - **思路**：每一輪先算 `save[i]` 的位址（i × 4 ＋ 起點）、讀出來跟 k 比，不相等就跳到 Exit；相等就 i ＋ 1、跳回 Loop。
    - **答案**：
        ```text
        Loop: sll  $t1, $s3, 2      # i*4
              add  $t1, $t1, $s6    # &save[i]
              lw   $t0, 0($t1)      # save[i]
              bne  $t0, $s5, Exit   # 不等於 k 就離開
              addi $s3, $s3, 1      # i += 1
              j    Loop
        Exit:
        ```
    - **小心**：陣列的索引要乘 4（一個 int 4 bytes），用 `sll` 左移 2 位最快。


**考古變化 5.**（改自 103 Q4・換程式）`lw $t0,4($s0)`、`beq $t0,$zero,L1`、`addi $s1,$s1,-1`、`j L2`。(a) 指令記憶體、資料記憶體各存取幾次（假設 beq 沒有跳）？(b) 四條指令的定址模式

??? quiz "看完整解答"
    - **跟原題差在哪**：換了四條指令，多了分支和跳躍兩種定址模式。
    - **(a)**：每條指令都要抓一次 → 指令記憶體 **4 次**；只有 lw 讀資料 → 資料記憶體 **1 次**。
    - **(b)**：
        - `lw $t0,4($s0)`：**基底（displacement）**，位址 ＝ `$s0` ＋ 4。
        - `beq $t0,$zero,L1`：**PC-relative**，目標 ＝ PC＋4 ＋ offset × 4。
        - `addi $s1,$s1,-1`：**立即值**，−1 直接寫在指令裡。
        - `j L2`：**pseudo-direct**，目標 ＝ PC 的高 4 位元接上指令裡的 26 位元再左移 2 位。


**考古變化 6.**（改自 102 Q3・換數字）四個 4 位元 ALU 用進位前瞻組成 16 位元加法器。a ＝ 0110 1100 1010 0101、b ＝ 0011 0110 0101 1011，Carry_In ＝ 0。求 $P_0$–$P_3$、$G_0$–$G_3$ 和 $C_4$。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，步驟一樣：先算每一位的 $p=a+b$、$g=a\cdot b$，再算每組的 $P$、$G$。
    - **公式**：$P_i=p_3p_2p_1p_0$（四位都會傳遞）；$G_i=g_3+p_3g_2+p_3p_2g_1+p_3p_2p_1g_0$（這一組自己產生進位）。
    - **逐組計算**（位元順序是 bit 3、2、1、0）：

        | 組 | a | b | p | g | $P_i$ | $G_i$ |
        |---|---|---|---|---|---|---|
        | 0（bit 3–0） | 0101 | 1011 | 1111 | 0001 | 1 | 1 |
        | 1（bit 7–4） | 1010 | 0101 | 1111 | 0000 | 1 | 0 |
        | 2（bit 11–8） | 1100 | 0110 | 1110 | 0100 | 0 | 1 |
        | 3（bit 15–12） | 0110 | 0011 | 0111 | 0010 | 0 | 0 |

    - **$C_4$**：$C_4=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0c_0$，代入得 **0**。
    - **驗算**：直接相加 $a+b$，16 位元有沒有進位出去，結果一樣。

    我用程式逐位元算過，也直接把兩個數相加比對過最高位的進位。


**考古變化 7.**（改自 101 Q8・延伸）3 位元加法器 $A_2A_1A_0+B_2B_1B_0$，進位輸入 $C_0$。用 $G_i=A_iB_i$、$P_i=A_i+B_i$ 寫出 $C_3$，並說明每一項的意思。

??? quiz "看完整解答"
    - **跟原題差在哪**：原題是 2 位元；這題多一位，看出進位前瞻的式子怎麼「一項一項長出來」。
    - **一步一步代**：$C_1=G_0+P_0C_0$；$C_2=G_1+P_1C_1=G_1+P_1G_0+P_1P_0C_0$；
      $$C_3=G_2+P_2C_2=G_2+P_2G_1+P_2P_1G_0+P_2P_1P_0C_0$$
    - **每一項的意思**：
        - $G_2$：第 2 位自己產生進位。
        - $P_2G_1$：第 1 位產生、第 2 位傳下去。
        - $P_2P_1G_0$：第 0 位產生、第 1、2 位一路傳下去。
        - $P_2P_1P_0C_0$：外面進來的進位，三位都傳下去。
    - **規律**：$C_{i+1}$ 有 $i+2$ 項，最長的一項是 $i+2$ 個變數的 AND。所以位數一多就要分組（16 位元用兩層）。

    我用程式代過全部 128 種輸入，這個式子都等於真正的進位。


### 單元 9 小考 {#u9-quiz}

**9-1.** $-5$ 的 8 位元二補數？$100+50$ 在 8 位元有號運算會怎樣？

??? quiz "看答案"
    $5=0000\,0101$，反相 $1111\,1010$，加 1 得 $1111\,1011$。$150>127$，**溢位**，結果會變成負數（$1001\,0110=-106$）。

## 綜合小考 {#mix}

**M-1.** CPI 1.5 的處理器，每條指令 0.3 次資料存取，I-cache miss rate 2%、D-cache miss rate 5%，miss penalty 50 cycle。實際 CPI？

??? quiz "看答案"
    每條指令都要抓指令，I-cache 存取 1 次；另外平均 0.3 次資料存取走 D-cache：

    - I-cache 平均多出：$1\times0.02\times50=1$ cycle
    - D-cache 平均多出：$0.3\times0.05\times50=0.75$ cycle

    $\text{CPI}=1.5+1+0.75=$ **3.25**，記憶體停頓讓 CPI 變成兩倍多。

**M-2.** 48-bit 虛擬位址、32-bit 實體位址、4 KB page，page table 有幾個 entry？（111 年 OS 也考過這題）

??? quiz "看答案"
    page table 的 entry 數只看**虛擬**位址：offset $=\log_2 4\text{K}=12$ 位元，VPN $=48-12=36$ 位元 → **$2^{36}$ 個 entry**。

    實體位址 32 位元只決定每個 entry 裡 PPN 的長度（$32-12=20$ 位元）。

**M-3.** 6 級 pipeline，branch 在第 4 級結束時決定，branch 佔 20%、預測準確率 85%，CPI？

??? quiz "看答案"
    第 4 級結束時決定 → 前 3 級抓進來的指令可能要丟掉，penalty $=4-1=3$。

    $\text{CPI}=1+0.2\times(1-0.85)\times3=1+0.09=$ **1.09**。

## 資源 {#res}

- **Patterson & Hennessy《Computer Organization and Design》（RISC-V 版）**：第 1 章（效能）、第 4 章（pipeline）、第 5 章（記憶體階層）的習題，中山 113 年幾乎全出自這裡。
- **[Onur Mutlu 計算機結構考古題（附詳解）](https://safari.ethz.ch/architecture/fall2022/doku.php?id=exams)**、**[Digital Design & Computer Architecture 考古題](https://safari.ethz.ch/digitaltechnik/spring2020/doku.php?id=exams)**：112、114 年的 DRAM refresh、多執行緒、分支題都是這個風格。
- **[MIT 6.823 Problem Set 10：多執行緒](https://csg.csail.mit.edu/6.823S21/StudyMaterials/quiz4/pset10.pdf)**（[詳解](https://csg.csail.mit.edu/6.823S21/StudyMaterials/quiz4/pset10_sol.pdf)）：和 112 Q3、114 Q5 同一個題型。
- **[清大 OCW 黃婷婷：計算機結構](https://ocw.nthu.edu.tw/courses/13)**：中文講解，觀念不懂時看。
