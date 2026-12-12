# 作業系統：從中山考古題學

「作業系統與資料結構」這科，OS 大約佔一半分數。這份教材把 111–115 年的 OS 題目全部拆進各單元；資料結構的部分在另一份教材。

!!! key "看不懂的時候"
    1. 先讀單元開頭的「觀念課」（每個單元的第 0 節）：用比喻和小例子把每種情況列出來，再推出公式。讀完先做觀念課最後的「換你試試」。
    2. 還是不懂：照[學習方法頁的範本](method.html#ai)問 Gemini 這類 AI 家教，或看[中文開放式課程影片](method.html#videos)。
    3. 懂了以後回來做該單元的小考，確認自己真的會寫。

## 0. 中山 OS 怎麼考 {#u0}

| 題型 | 111 | 112 | 113 | 114 | 115 |
|---|---|---|---|---|---|
| **名詞填空**（10 格 × 2 分 ＝ 20%） | — | — | Q8 | Q8 | Q1 |
| 觀念解釋 | — | Q5–Q9（50%） | Q5, Q7 | Q5–Q7 | Q2–Q4 |
| 計算 | Q5–Q9（50%） | — | Q6 | — | — |

!!! key "一句話重點"
    中山 OS 的題目**幾乎都是恐龍書（Silberschatz《Operating System Concepts》）的原文名詞和段落**。113–115 年每年都有 20% 的名詞填空，觀念題的答案也都是課本上條列的那幾點。準備方式是**背名詞與條列重點**，再練幾個計算模板（排程、EAT、page table、磁碟）。

!!! trap "注意"
    - 題目是英文，填空要填英文名詞。背的時候就背英文。
    - 111 年 OS 計算題出自 Tanenbaum《Modern Operating Systems》的習題，計算模板一樣，不用另外買書。
    - 103、106、110 年的題目跟 111 年是同一種風格，i-node、磁碟聚集、TLB 命中率這幾種計算題一再出現；104、105、107 年是另一種風格，OS 多考觀念題（同步、死結、安全）。

**100–110 年還常考的題型**（108、109 留作模考，不列）：

| 題型 | 年份 | 教材 |
|---|---|---|
| CPU 排程（Gantt chart、turnaround、平均等待、priority 隨時間改變） | 100、101 | [1.2](#u1-2) |
| 磁碟排程（SSTF、SCAN、LOOK 等的移動距離） | 101、102、104、107、110 | [5.4](#u5-sched) |
| i-node 的最大檔案、區塊聚集後的讀檔時間 | 103、106、110 | [5.1](#ex-111-q5)、[5.2](#ex-111-q7) |
| fork、thread、pipe 的程式印出什麼 | 106、110 | [1.3](#u1-fork) |
| 有效存取時間（TLB 的 hit rate、page fault rate 的上限） | 100、101、102、104、106、107、110 | [4.2](#u4-2) |
| 二維陣列的 page fault、page fault 次數的上下界 | 103、106、110 | [4.4](#u4-pf) |
| 同步、死結的經典題（priority inversion、哲學家、磁帶機、wait-die） | 100、103、104、105、107 | [2.2](#u2-more)、[3.2](#u3-more) |
| 記憶體配置（first／best fit、segmentation、buddy） | 100、104、105 | [4.5](#u4-alloc) |
| 安全的觀念題（MAC、數位簽章、病毒種類、DDoS） | 101、102、105、107 | [6.2](#u6-more) |
| 檔案系統與 I/O（目錄結構、mount、開檔表、polling／DMA） | 104、105、107 | [5.5](#u5-more) |
| 分散式系統與網路（CSMA/CD、token passing、happened-before） | 101、102、104 | [6.3](#u6-dist) |

**變化題**：考古題下面的綠色框是「變化題」，用同一個觀念、換了數字或條件，題目一樣用英文。是非題和選擇題直接點選項就會對答案；其他題可以按「手寫作答」寫在題目下面，做完再打開「看答案」，按「答對了」或「答錯了，記錯題」記下來。答錯的題目會列在目錄裡「本頁小考」的錯題清單。各單元的「考古題變化題」那一節還有更多中文的變化題。

**建議讀的順序**：單元 1 行程與排程 → 2 同步 → 3 死結 → 4 記憶體 → 5 儲存與檔案 → 6 保護、安全與其他 → 7 名詞總表。

## 單元 1：行程、執行緒與 CPU 排程 {#u1}

!!! key "一句話重點"
    行程（process）是「正在跑的程式」，作業系統用 PCB 記住它跑到哪裡。CPU 只有一個時，排程演算法決定誰先跑；算等待時間只要畫 Gantt chart，用「完成 − 到達 − 執行時間」。

### 1.0 觀念課：食譜和正在做菜的廚師 {#u1-0}

#### 程式和行程差在哪？

**程式（program）** 是食譜，靜靜放在磁碟上。**行程（process）** 是正在照著食譜做菜的廚師：他做到第幾步（**program counter**）、手邊有哪些材料（**暫存器、記憶體**），這些「進度」都屬於這個行程。

同一份食譜可以有好幾個廚師同時在做，就像同一個程式可以開好幾個行程。作業系統用 **PCB**（process control block）記錄每個行程的進度，換人做的時候先把現在的進度存進 PCB，再把下一個人的進度讀出來，這就是 **context switch**。換人本身不做任何有用的工作，所以是額外開銷。

#### 行程的五種狀態

| 狀態 | 意思 | 怎麼進來 |
|---|---|---|
| new | 剛建立 | 程式被執行 |
| ready | 準備好了，在等 CPU | 被建立、I/O 完成、時間片用完被換下 |
| running | 正在 CPU 上跑 | 被排程器選中（dispatch） |
| waiting | 在等某件事（I/O、子行程結束） | 自己發出 I/O 請求或等待 |
| terminated | 結束 | 執行完畢 |

<figure class="fig">
<svg viewBox="0 0 360 270" role="img" aria-label="行程的五種狀態：new 經 admitted 到 ready；ready 被排程選中到 running；running 時間片用完回 ready；running 發出 I/O 或等事件到 waiting；waiting 等到 I/O 完成回 ready；running 結束到 terminated。">
<rect class="box" x="15" y="19" width="90" height="34" rx="17"/>
<text x="60" y="36" text-anchor="middle" dominant-baseline="central">new</text>
<rect class="box" x="241" y="19" width="110" height="34" rx="17"/>
<text x="296" y="36" text-anchor="middle" dominant-baseline="central">terminated</text>
<rect class="fb" x="20" y="120" width="100" height="36" rx="18"/>
<text x="70" y="138" text-anchor="middle" dominant-baseline="central">ready</text>
<rect class="fa" x="240" y="120" width="100" height="36" rx="18"/>
<text x="290" y="138" text-anchor="middle" dominant-baseline="central">running</text>
<rect class="ft" x="125" y="224" width="110" height="36" rx="18"/>
<text x="180" y="242" text-anchor="middle" dominant-baseline="central">waiting</text>
<line class="arw" x1="60" y1="53" x2="65.2" y2="111.0"/>
<polygon class="ah" points="66.0,120.0 60.2,111.5 70.2,110.6"/>
<text x="72" y="88" text-anchor="start" dominant-baseline="central" class="sm">admitted</text>
<line class="arw" x1="120" y1="128" x2="231.0" y2="128.0"/>
<polygon class="ah" points="240.0,128.0 231.0,133.0 231.0,123.0"/>
<text x="180" y="114" text-anchor="middle" dominant-baseline="central" class="sm">dispatch（被排程選中）</text>
<line class="arw" x1="240" y1="148" x2="129.0" y2="148.0"/>
<polygon class="ah" points="120.0,148.0 129.0,143.0 129.0,153.0"/>
<text x="180" y="164" text-anchor="middle" dominant-baseline="central" class="sm">interrupt（時間片用完）</text>
<line class="arw" x1="292" y1="120" x2="295.5" y2="62.0"/>
<polygon class="ah" points="296.0,53.0 300.5,62.3 290.5,61.7"/>
<text x="300" y="88" text-anchor="start" dominant-baseline="central" class="sm">exit</text>
<line class="arw" x1="282" y1="156" x2="220.4" y2="217.6"/>
<polygon class="ah" points="214.0,224.0 216.8,214.1 223.9,221.2"/>
<text x="258" y="200" text-anchor="start" dominant-baseline="central" class="sm">I/O、等事件</text>
<line class="arw" x1="146" y1="224" x2="84.4" y2="162.4"/>
<polygon class="ah" points="78.0,156.0 87.9,158.8 80.8,165.9"/>
<text x="102" y="200" text-anchor="end" dominant-baseline="central" class="sm">I/O 完成</text>
</svg>
<figcaption>只有 ready 會被排程器選去跑；I/O 完成的行程先回 ready 排隊，不會直接回 running</figcaption>
</figure>

最常考的兩條路：running → waiting（**發 I/O 請求**）、running → ready（**時間片用完**或被更高優先權的搶走）。

#### 排程：誰先用 CPU？

只有一個 CPU、很多行程在 ready queue 等。三個常用的衡量指標：

- **waiting time**：在 ready queue 裡等的總時間
- **turnaround time**：從進來到完成的總時間 ＝ waiting ＋ 執行時間
- **response time**：從進來到第一次被執行

**為什麼短的先做，平均等待時間最短？** P1 要 4、P2 要 1，同時到達：

| 順序 | P1 等 | P2 等 | 平均 |
|---|---|---|---|
| P1 → P2（FCFS） | 0 | 4 | 2 |
| P2 → P1（SJF） | 1 | 0 | 0.5 |

長的排在前面，後面每個人都要多等它那麼久；短的先做，大家多等的時間就少。

**Round Robin**：每人輪流用一小段時間（time quantum）。P1 要 5、P2 要 3，quantum ＝ 2：

| 時間 | 0–2 | 2–4 | 4–6 | 6–7 | 7–8 |
|---|---|---|---|---|---|
| 執行 | P1 | P2 | P1 | P2 | P1 |

P2 在 7 完成、P1 在 8 完成。等待時間 ＝ 完成時間 − 執行時間：P1 $8-5=3$、P2 $7-3=4$，平均 3.5。

**為什麼「等待 ＝ 完成 − 到達 − 執行時間」？** 從到達到完成的這段時間（turnaround）裡，行程不是在跑就是在 ready queue 等（這裡不考慮 I/O），所以扣掉跑的時間，剩下的就是等的時間。

動畫可以切換演算法、改行程（每個寫「名稱 到達時間 burst」，有 priority 就寫在最後）：

<div class="viz" data-viz="sched" data-procs="P1 0 5, P2 0 3" data-algo="rr" data-q="2"></div>

#### thread 和 process 差在哪？

同一個 process 裡的 threads 像同一個廚房裡的幾個廚師：共用冰箱和爐子，但各自做到不同步驟。

| | 不同的 process | 同一個 process 裡的 threads |
|---|---|---|
| 程式碼、全域變數、heap、開啟的檔案 | 各自一份 | **共用** |
| program counter、暫存器、stack | 各自一份 | **各自一份** |
| 建立、切換的成本 | 大（要換整個位址空間） | 小 |
| 一個出錯 | 不影響別的 process | 可能拖垮整個 process |

所以 threads 之間交換資料很方便（直接讀寫同一個變數），但也因此要處理同步（[單元 2](#u2)）。

!!! read "還不懂？看別人怎麼講"
    - **影片與講義**：[清大周志遠・作業系統（YouTube 播放清單）](https://www.youtube.com/playlist?list=PLS0SUwlYe8cxj8FCPRoPHAehIiN9Vo6VZ)，[講義下載頁](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999)的 Ch3 Processes、Ch4 Threads、Ch5 CPU Scheduling。
    - **中文筆記**：[清大 OCW 作業系統筆記](https://hackmd.io/@ZYuC2002/OSnote_OCW)（看周志遠課程整理的）；[作業系統及系統類型](https://saberliou.github.io/PrepareCSEMaster/OperatingSystem/Chapter01.html)（multiprogramming、time-sharing 等名詞，資工所考生整理）。

#### 換你試試

**T-1.** P1、P2、P3 同時到達，執行時間 3、6、1，SJF 的平均等待時間？

??? quiz "看答案"
    SJF 照 burst 由短到長：P3（1）、P1（3）、P2（6）。

    | | P3 | P1 | P2 |
    |---|---|---|---|
    | 時間 | 0–1 | 1–4 | 4–10 |
    | 等待 | 0 | 1 | 4 |

    平均等待 $=\frac{0+1+4}{3}=\frac53\approx$ **1.67**。

**T-2.** P1、P2 都要 3，quantum ＝ 2 的 RR，平均等待時間？

??? quiz "看答案"
    P1 0–2、P2 2–4、P1 4–5、P2 5–6。完成 5、6，等待 $5-3=2$、$6-3=3$，平均 2.5。

**T-3.** 一個 running 的行程呼叫 `read()` 讀檔案，會進入哪個狀態？讀完之後呢？

??? quiz "看答案"
    `read()` 要等磁碟，行程不能繼續跑 → **running → waiting**（CPU 先給別人用）。

    I/O 完成後 → **ready**（不是直接回 running，要排隊等排程器再選它）。

### 1.1 行程 {#u1-1}

考古題考過的行程觀念，這一節一個一個講清楚。每個觀念後面都接一題**觀念題**：先自己想、寫在手寫板上，再打開答案。

| 觀念 | 考過的題目 |
|---|---|
| 記憶體配置（text、data、heap、stack） | [114 Q8b](#ex-114-q8b) 填空 |
| PCB 的七個欄位 | [112 Q5a](#ex-112-q5a) |
| user process 能不能用 kernel 的資料結構 | [107 Q7(7)](#ex-107-q7-7) 是非 |
| degree of multiprogramming | [115 Q1a](#ex-115-q1a) 填空 |
| dispatcher | [115 Q1c](#ex-115-q1c) 填空 |
| 每個 thread 自己的 program counter | [113 Q8a](#ex-113-q8a) 填空 |
| thread 是 CPU 使用的最小單位 | [102 Q6(1)](#ex-102-q6-1) 選擇 |
| 同一個 process 的 threads 直接共用記憶體 | [107 Q7(6)](#ex-107-q7-6) 是非 |
| Pthreads、POSIX | [114 Q8i](#ex-114-q8i) 填空 |
| 在多執行緒程式裡呼叫 exit() 的風險 | [104 Q5(2)](#ex-104-q5-2) |
| 行程的五種狀態 | [104 Q5(1)](#ex-104-q5-1) |
| 交出 CPU 之後放到哪個 queue | [115 Q2a](#ex-115-q2a) |
| warm cache、processor affinity | [115 Q2b](#ex-115-q2b) |
| 兩種 IPC 模型 | [114 Q6b](#ex-114-q6b)、[107 Q1(1)](#ex-114-q6b) |

#### 記憶體配置：一個行程在記憶體裡長什麼樣子？（114 Q8b）

<figure class="fig">
<svg viewBox="0 0 360 270" role="img" aria-label="行程在記憶體裡的配置：由低位址往高位址依序是 text（程式碼）、data（全域變數）、heap（malloc 動態配置，往上長）、中間空的、stack（區域變數和函式呼叫，往下長）。">
<rect class="fk" x="110" y="20" width="160" height="50"/>
<text x="190.0" y="45.0" text-anchor="middle" dominant-baseline="central">stack</text>
<rect class="box" x="110" y="70" width="160" height="70"/>
<text x="190.0" y="105.0" text-anchor="middle" dominant-baseline="central" class="sm">（還沒用到）</text>
<rect class="fc" x="110" y="140" width="160" height="46"/>
<text x="190.0" y="163.0" text-anchor="middle" dominant-baseline="central">heap</text>
<rect class="fb" x="110" y="186" width="160" height="36"/>
<text x="190.0" y="204.0" text-anchor="middle" dominant-baseline="central">data</text>
<rect class="fa" x="110" y="222" width="160" height="36"/>
<text x="190.0" y="240.0" text-anchor="middle" dominant-baseline="central">text</text>
<line class="arw" x1="288" y1="40" x2="288.0" y2="79.0"/>
<polygon class="ah" points="288.0,88.0 283.0,79.0 293.0,79.0"/>
<text x="296" y="64" text-anchor="start" dominant-baseline="central" class="sm">往下長</text>
<line class="arw" x1="288" y1="170" x2="288.0" y2="131.0"/>
<polygon class="ah" points="288.0,122.0 293.0,131.0 283.0,131.0"/>
<text x="296" y="146" text-anchor="start" dominant-baseline="central" class="sm">往上長</text>
<text x="100" y="22" text-anchor="end" dominant-baseline="central" class="sm">高位址</text>
<text x="100" y="256" text-anchor="end" dominant-baseline="central" class="sm">低位址</text>
<text x="100" y="45" text-anchor="end" dominant-baseline="central" class="sm">區域變數、</text>
<text x="100" y="62" text-anchor="end" dominant-baseline="central" class="sm">函式呼叫</text>
<text x="100" y="163" text-anchor="end" dominant-baseline="central" class="sm">malloc／new</text>
<text x="100" y="204" text-anchor="end" dominant-baseline="central" class="sm">全域變數</text>
<text x="100" y="240" text-anchor="end" dominant-baseline="central" class="sm">程式碼</text>
</svg>
<figcaption>heap 往上長、stack 往下長，中間空著，兩邊都有空間可以長大</figcaption>
</figure>

一個行程的記憶體分成四塊。用一段程式對照最清楚：

```c
int total = 0;          /* data */

int main(void) {
    int n = 5;          /* stack */
    int *p = malloc(20);
    /* p 本身在 stack */
    /* 它指到的 20 bytes 在 heap */
    total = add(n, 1);
    /* 呼叫 add：參數進 stack */
    free(p);            /* 還給 heap */
    return 0;
}
/* main、add 的機器碼都在 text */
```

| 區塊 | 放什麼 | 大小會變嗎 | 什麼時候產生、消失 |
|---|---|---|---|
| **text** | 程式碼（編譯好的機器指令） | 不變 | 程式載入時放進來；通常是唯讀的 |
| **data** | 全域變數、`static` 變數 | 不變（編譯時就知道要多大） | 整個程式執行期間都在 |
| **heap** | 執行時用 `malloc`／`new` 要來的記憶體 | 會長大、縮小 | `malloc` 時配置，`free` 時歸還 |
| **stack** | 函式的參數、區域變數、返回位址 | 會長大、縮小 | 呼叫函式時推進一層（activation record），函式返回時彈出 |

- **為什麼 heap 往上長、stack 往下長**：這兩塊在執行前都不知道要多大，從兩端往中間長，中間的空間誰需要誰用。作業系統要保證兩塊不會撞在一起；無窮遞迴讓 stack 一直長，最後就是 **stack overflow**。
- **data 再細分**：恐龍書的圖把 data 分成 initialized data（有給初值的全域變數）和 uninitialized data（沒給初值的，常叫 bss）。

<div id="ex-114-q8b"></div>

!!! example "114 Q8b（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (b) Conceptually, the memory layout of a process includes text, data, \_\_\_\_\_\_, and stack sections.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(b) 說：概念上（conceptually），一個 process 在記憶體裡的配置（memory layout）包含 text、data、＿＿、stack 四個區段（sections），問缺的那一個叫什麼。

    **怎麼解**　照上面的圖，由低位址往高位址是 text、data、heap、stack。題目已經給了另外三個，空格又剛好在 data 和 stack 中間，缺的就是 heap。

    **詳解**　答案是 **heap**。四塊各放什麼（上面的表）：text 放程式碼、data 放全域變數、heap 放執行時用 `malloc`／`new` 要來的記憶體、stack 放函式的參數和區域變數。英文定義背這句：the heap is memory that is dynamically allocated during program run time。

<div class="vq" data-qid="v-114-q8b" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8b.** 同樣是 process 在記憶體裡的四個區段，改問函式呼叫時的資料放在哪一段。

<div class="en-q" markdown="1">

Fill in the blank: When a function is called, an activation record containing its parameters, local variables, and return address is pushed onto the \_\_\_\_\_\_ section of the process.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　四個區段各放什麼：text 放程式碼、data 放全域變數、heap 放執行時動態配置的記憶體、stack 放函式呼叫的暫存資料。參數、區域變數、返回位址是「呼叫時放進去、返回時拿掉」，後進先出。

    **詳解**　每呼叫一次函式，就在 stack 上推入一個 activation record（參數、區域變數、返回位址）；函式返回時再彈出。heap 是 `malloc()`、`new` 這類動態配置用的。stack 和 heap 在位址空間裡從兩頭往中間長。

    **答案**：stack。

</div>

<div data-qid="u1-1-mem" markdown="1">

<div markdown="1">

**觀念題 1.** 下面標出的 (a)～(e) 各放在 text、data、heap、stack 哪一塊？(a) hits　(b) square 的機器碼　(c) y　(d) buf 這個指標　(e) malloc 拿到的 64 bytes

```c
static int hits;        /* (a) */
int square(int x) {     /* (b) */
    int y = x * x;      /* (c) */
    return y;
}
int main(void) {
    /* (d) buf  (e) 那 64 bytes */
    char *buf = malloc(64);
    hits = square(3);
    return 0;
}
```

</div>

??? quiz "看答案"
    | | 東西 | 放在 | 理由 |
    |---|---|---|---|
    | (a) | `static int hits` | **data** | 全域（static）變數，整個程式執行期間都在 |
    | (b) | `square` 的機器碼 | **text** | 程式碼 |
    | (c) | `y` | **stack** | 區域變數，square 返回就消失 |
    | (d) | `buf` 這個指標 | **stack** | 它是 main 的區域變數 |
    | (e) | `malloc(64)` 的 64 bytes | **heap** | 執行時動態要來的 |

    最容易錯的是 (d)、(e)：**指標本身**在 stack，**它指到的那塊**在 heap。

</div>

#### PCB：作業系統替每個行程記的一張表（112 Q5a、107 Q7(7)）

**PCB（process control block）** 是作業系統替每個行程準備的一筆資料。行程被換下 CPU 時，「跑到哪裡、手上有什麼」全部存進它的 PCB；輪到它時再從 PCB 拿出來，就能從上次停下的地方繼續。所以 PCB 要記的，就是「**之後要接著跑、要排程、要管理它**」需要的所有東西：

| 欄位（英文要會寫） | 記什麼 | 為什麼需要 |
|---|---|---|
| **process state** | new、ready、running、waiting、terminated | 排程器只挑 ready 的 |
| **program counter** | 下一條要執行的指令位址 | 回來時從這裡接著跑 |
| **CPU registers** | 累加器、index 暫存器、stack pointer、一般暫存器、condition code | 中斷時跟 PC 一起存，回來才算得對 |
| **CPU-scheduling information** | priority、指向排程佇列的指標、其他排程參數 | 排程器靠它決定誰先跑 |
| **memory-management information** | base／limit 暫存器的值、page table 或 segment table | 換回這個行程時，要換成它的位址空間（[單元 4](#u4)） |
| **accounting information** | 用了多少 CPU 時間和實際時間、時間上限、帳號、process ID | 統計、計費、限制用量 |
| **I/O status information** | 分配給它的 I/O 裝置、開啟的檔案 | 結束時要歸還，I/O 完成時要找到在等的人 |

**記法**：前三個是「跑到哪」（state、PC、registers），中間兩個是「怎麼排、住哪裡」（scheduling、memory），最後兩個是「記帳和 I/O」（accounting、I/O status）。

<div id="ex-112-q5a"></div>

!!! example "112 Q5a（7%）"
    <div class="en-q" markdown="1">

    5\. (a) (7%) What are the seven common components in a process control block?

    <div class="dim" markdown="1">

    (b) (3%) What are the purposes of mutex, semaphore, and condition variable?

    </div>

    </div>

    **這題在問什麼**　process control block（PCB）裡常見的七個組成部分（components）是什麼。題目直接說了「七個」，所以要寫滿七個欄位的名稱，最好每個再加一句記什麼。淡色的 (b) 問同步工具，在 [2.1](#ex-112-q5b) 詳解。

    **怎麼解**

    1. 用上面的記法分三組回想：跑到哪（state、PC、registers）、怎麼排和住哪裡（scheduling、memory）、記帳和 I/O（accounting、I/O status）。
    2. 一個欄位寫一行：名稱照課本的英文，後面接「記什麼」。

    **詳解**　七個欄位就是上面表格的七列：process state、program counter、CPU registers、CPU-scheduling information、memory-management information、accounting information、I/O status information。題目 7 分、要 7 個欄位，名稱寫對最重要，每個再補一句內容。

<div class="vq mcq" data-ans="4" data-qid="v-112-q5a" markdown="1">

**變化題 112 Q5a.** 同樣考 PCB 裡有什麼，改成選出「不在」PCB 裡的那一個。

<div class="en-q" markdown="1">

Which of the following is NOT kept in the process control block (PCB) of a process?

</div>

1. The program counter
2. The contents of the CPU registers
3. The list of open files
4. The executable code (text section) of the program

??? quiz "看答案"
    **怎麼解**　PCB 存的是作業系統管理這個 process 需要的「資訊」：狀態、program counter、暫存器、排程資訊、記憶體管理資訊、accounting、I/O 狀態（開了哪些檔案）。程式本身放在 process 的記憶體裡。

    **詳解**　A、B 是 context switch 時要存起來的 CPU 狀態；C 屬於 I/O status information。程式碼放在 process 位址空間的 text section，PCB 裡只有記憶體管理資訊（例如 base、limit 暫存器的值、page table 的位置），用來找到程式碼，但不存程式碼本身。

    **答案**：D（程式碼不在 PCB 裡）。

</div>

<div class="mcq" data-ans="3" data-qid="u1-1-pcb" markdown="1">

**觀念題 2.** 一個行程打開了 3 個檔案，又被分配了一台印表機。這些資訊記在 PCB 的哪個欄位？

1. CPU registers
2. accounting information
3. I/O status information
4. memory-management information

??? quiz "看解析"
    **C. I/O status information**：記「分配給這個行程的 I/O 裝置、開啟的檔案」。B 記的是用了多少 CPU 時間、時間上限這類統計；D 記的是 base／limit、page table 這類位址空間的資料；A 是暫存器的內容。

</div>

**PCB 放在哪裡？** PCB 是 kernel 的資料結構，放在 kernel 的記憶體裡。使用者的程式在 **user mode** 下跑，硬體的記憶體保護不讓它直接讀寫 kernel 的記憶體；要用 kernel 的東西時，呼叫 **system call**：CPU 切到 **kernel mode**，由 kernel 替它讀寫，做完再回到 user mode。例如 `getpid()` 就是請 kernel 從自己的 PCB 讀出 process ID；`open()` 是請 kernel 在開檔表裡加一筆（[5.5](#u5-more)）。

<div id="ex-107-q7-7"></div>

!!! example "107 Q7(7)（1%）"
    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (7) In any case, a user process is prohibited to use kernel data structures. (1%)

    </div>

    **這題在問什麼**　107 Q7 是 10 小題是非，每題 1 分，標 O（對）或 X（錯）就好，各小題互不相關。(1)～(5) 是資料結構（在[資結 7.1](ds.html#ex-107-q7)），(10) 問 cache 的寫入策略，在 [5.5](#ex-107-q7-10)；OS 的 (6)、(8)、(9) 分別在 [1.1 的 thread](#ex-107-q7-6)、[1.2](#ex-107-q7-8)、[3.2](#ex-104-q8-2)。(7) 說：在任何情況下（in any case），user process 都不准使用（is prohibited to use）kernel 的資料結構（kernel data structures），問對不對。

    **怎麼解**　看到 in any case、always、never 這種「絕對」的字眼，先找反例。user process 雖然不能**直接**讀寫 kernel 的記憶體，但可以透過 system call **間接**使用 kernel 的資料結構，這就是反例。

    **詳解**　答案是 **X**。

    - **不能直接碰**：user process 在 user mode 下跑，硬體的記憶體保護不讓它直接讀寫 kernel 的記憶體，所以它不能自己去改 PCB、開檔表這些資料（上面的說明）。
    - **可以間接用**：呼叫 system call 時切到 kernel mode，由 kernel 替它讀寫這些資料結構。`getpid()` 讀的是自己 PCB 裡的 process ID；`open()` 會在開檔表裡加一筆；之後的 `read()` 再透過開檔表找到檔案。
    - **有些系統還開放讀取**：Linux 的 `/proc` 把 kernel 裡每個 process 的資料（狀態、用了多少記憶體……）做成檔案，`ps`、`top` 這些一般的程式就是讀這些檔案。

    所以「任何情況下都不准用」太絕對，是錯的。

<div class="vq mcq" data-ans="2" data-qid="v-107-q7-7" markdown="1">

**變化題 107 Q7(7).** 同樣是 user process 和 kernel 的關係，改問怎麼從 user mode 進到 kernel mode。

<div class="en-q" markdown="1">

True or false: A user process can switch the CPU from user mode to kernel mode simply by executing a privileged instruction itself.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　privileged instruction 只能在 kernel mode 執行；在 user mode 執行會被硬體擋下來，trap 給作業系統。user process 要進 kernel mode，只能透過 system call（trap 指令）、中斷或例外，由硬體切換模式，再跳到作業系統事先設好的處理程式。

    **詳解**　如果 user process 自己就能切到 kernel mode，dual mode 就沒有保護作用了。正確的路是：process 執行 system call 的 trap 指令，硬體把 mode bit 改成 kernel mode，跳到 kernel 的 system call handler；處理完、回到 user program 之前，再把 mode bit 改回 user mode。原題說 user process「無論如何都不能用 kernel 的資料結構」也是錯的，因為透過 system call 就能請 kernel 代為存取。

    **答案**：X（False）。

</div>

#### context switch：換人時 PCB 怎麼用

CPU 從行程 P0 換到 P1 的過程：

1. 中斷或 system call 發生，CPU 交給 kernel。
2. 把 P0 的狀態（PC、暫存器……）**存進 PCB0**；P0 的 state 改成 ready 或 waiting，放進對應的 queue。
3. 排程器選出 P1。
4. 從 **PCB1 載入** P1 的狀態，P1 從上次停下的地方繼續跑。

這段時間 CPU 沒有在跑任何使用者的程式，所以 context switch 是**純粹的額外開銷（overhead）**。換得越頻繁（例如 Round Robin 的 quantum 很小），浪費的比例越高。

<div data-qid="u1-1-cs" markdown="1">

**觀念題 3.** Round Robin 的 quantum 是 10 ms，每次 context switch 要 1 ms。所有行程都很長，每次都把 quantum 用完。CPU 有多少比例的時間花在 context switch？quantum 改成 2 ms 呢？

??? quiz "看答案"
    每一輪是「跑 10 ms ＋ 換 1 ms」＝ 11 ms，浪費 $\frac1{11}\approx$ **9.1%**。

    quantum 改成 2 ms：每一輪 $2+1=3$ ms，浪費 $\frac13\approx$ **33%**。quantum 越小，context switch 佔的比例越高，這就是「quantum 不能太小」的原因。

</div>

#### degree of multiprogramming：記憶體裡有幾個行程（115 Q1a）

**multiprogramming** 的想法：記憶體裡同時放好幾個行程，一個去等 I/O，CPU 就換另一個跑，CPU 不會閒著。**記憶體裡目前有幾個行程，就叫 degree of multiprogramming**（the number of processes currently in memory is known as the degree of multiprogramming）。不管它們是 running、ready 還是 waiting，只要在記憶體裡就算。

誰在控制這個數字？恐龍書把排程器分成三種：

| 排程器 | 做什麼 | 多久執行一次 | 跟 degree 的關係 |
|---|---|---|---|
| **long-term scheduler**（job scheduler） | 從磁碟上等著的工作裡，挑哪些載入記憶體 | 很久一次（可能隔幾分鐘） | **控制 degree of multiprogramming** |
| **short-term scheduler**（CPU scheduler） | 從 ready queue 挑一個給 CPU 跑 | 很頻繁（常常不到 100 ms 就一次），所以要很快 | 不影響 |
| **medium-term scheduler** | 記憶體太擠時，把一些行程暫時搬到磁碟（swap out），之後再搬回來 | 需要時 | **降低** degree |

- **穩定的時候**：新行程進來的速度 ＝ 行程結束離開的速度，degree 就維持不變。
- **degree 太低**：大家都在等 I/O 時，CPU 沒事做。
- **degree 太高**：每個行程分到的記憶體太少，一直 page fault，CPU 反而都在等換頁，這就是 **thrashing**（[4.3](#u4-3)）。
- long-term scheduler 最好挑 **I/O-bound** 和 **CPU-bound** 混在一起的組合，CPU 和 I/O 裝置才都有事做。

<div id="ex-115-q1a"></div>

!!! example "115 Q1a（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (a) The number of processes currently in memory is known as the degree of \_\_\_\_\_\_.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(a) 說：目前在記憶體裡的 process 數目（the number of processes currently in memory），叫做 degree of ＿＿（＿＿的程度）。

    **怎麼解**　關鍵是 currently in memory：數的是記憶體裡同時放了幾個行程。記憶體裡同時放好幾個行程、輪流用 CPU，就是 multiprogramming。

    **詳解**　答案是 **multiprogramming**，這是恐龍書對 degree of multiprogramming 的定義。控制這個數字的是 long-term scheduler，medium-term scheduler 把行程 swap out 時會降低它（上面的表）。

<div class="vq" data-qid="v-115-q1a" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1a.** 同樣是 degree of multiprogramming，改問是哪一種排程器在控制它。

<div class="en-q" markdown="1">

Fill in the blank: The \_\_\_\_\_\_ scheduler, also called the job scheduler, selects which processes are brought into memory, and therefore controls the degree of multiprogramming.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　三種排程器：long-term（決定誰可以進記憶體）、short-term（CPU scheduler，從 ready queue 挑誰用 CPU）、medium-term（把 process swap 出去、再換進來）。控制記憶體裡有幾個 process 的，是決定「誰能進記憶體」的那一個。

    **詳解**　long-term scheduler 執行得不頻繁，決定新的 job 什麼時候進入記憶體，所以直接決定 degree of multiprogramming；它也要挑 I/O-bound 和 CPU-bound 混得好的 process。medium-term scheduler 把 process swap 出去，也會降低 degree of multiprogramming，但那是事後調整。很多分時系統幾乎沒有 long-term scheduler，新 process 直接放進記憶體。

    **答案**：long-term（job scheduler）。

</div>

<div class="mcq" data-ans="4" data-qid="u1-1-dom" markdown="1">

**觀念題 4.** 記憶體裡現在有 6 個行程：1 個 running、3 個 ready、2 個 waiting（在等磁碟）。磁碟上還有 4 個工作等著被載入。degree of multiprogramming 是多少？

1. 1
2. 4
3. 10
4. 6

??? quiz "看解析"
    **D. 6**。degree 數的是「**在記憶體裡**」的行程，不管 running、ready 還是 waiting。磁碟上還沒載入的 4 個不算（C 把它們算進去了）；A 只算 running、B 只算 running 和 ready。決定要不要再多載入幾個的，是 long-term scheduler。

</div>

#### dispatcher：把 CPU 真正交出去的模組（115 Q1c）

排程器（scheduler）**決定**下一個給誰；**dispatcher** 負責**動手交接**。恐龍書的定義：the dispatcher is the module that gives control of the CPU to the process selected by the CPU scheduler。它做三件事：

1. **switching context**：存舊行程的狀態、載入新行程的狀態（就是上面的 context switch）。
2. **switching to user mode**：kernel 做完交接，切回 user mode 讓程式跑。
3. **jumping to the proper location**：跳到新行程上次停下的那條指令，接著跑。

每次切換都要用到 dispatcher，所以它要越快越好。**dispatch latency**：dispatcher 停下一個行程、讓另一個開始跑所花的時間。

<div id="ex-115-q1c"></div>

!!! example "115 Q1c（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (c) The \_\_\_\_\_\_ is a module in the CPU-scheduling function, which provides the control of a CPU core to the process selected by the CPU scheduler.

    </div>

    **這題在問什麼**　第 1 題的第 (c) 格（各格互不相關，其他格在 [單元 7](#u7) 的總表）。句子說：＿＿ 是 CPU 排程功能裡的一個模組（module），負責把 CPU core 的控制權交給（provides the control of a CPU core to）CPU scheduler 選出來的那個 process。

    **怎麼解**　句子裡有兩個角色：CPU scheduler 負責「選」（selected by the CPU scheduler），空格負責「交」（provides the control）。負責交棒的模組就是 dispatcher。

    **詳解**　答案是 **dispatcher**。它做三件事：switching context、switching to user mode、jumping to the proper location in the user program（上面的列表）。dispatcher 停下一個行程、讓另一個開始跑所花的時間叫 dispatch latency。

<div class="vq" data-qid="v-115-q1c" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1c.** 同樣是 dispatcher，改問它切換 process 花的時間叫什麼。

<div class="en-q" markdown="1">

Fill in the blank: The time it takes for the dispatcher to stop one process and start another running is known as the dispatch \_\_\_\_\_\_.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　dispatcher 做三件事：context switch、切到 user mode、跳到新 process 該執行的位置。這段時間 CPU 沒有在做有用的工作，越短越好。

    **詳解**　每次 context switch 都要存舊 process 的狀態、載入新 process 的狀態，這段時間叫 dispatch latency，所以 dispatcher 要盡量快。即時系統裡的 dispatch latency 又分成 conflict（讓出資源）和 dispatch 兩段（[112 Q8b](#ex-112-q8b)）。

    **答案**：latency（dispatch latency）。

</div>

<div class="mcq" data-ans="2" data-qid="u1-1-disp" markdown="1">

**觀念題 5.** 下面哪一件事**不是** dispatcher 做的？

1. 把舊行程的暫存器存進它的 PCB
2. 從 ready queue 決定下一個要跑誰
3. 切換回 user mode
4. 跳到新行程上次停下的位置

??? quiz "看解析"
    **B**。「決定給誰」是 **short-term scheduler（CPU scheduler）** 的工作；dispatcher 只負責把 CPU 交給已經選好的那一個：context switch（A）、切到 user mode（C）、跳到正確位置（D）。記法：scheduler 選人，dispatcher 交棒。

</div>

#### 每個 thread 都有自己的 program counter（113 Q8a）

**program counter（PC）** 是 CPU 裡的一個暫存器，存「**下一條要執行的指令在哪裡**」。同一個 process 裡的 threads 各自在做不同的事（一個在算、一個在等網路），做到的指令位置不一樣，所以**每個 thread 都要有自己的 PC**，還有自己的暫存器和 stack（各自呼叫不同的函式）。程式碼、全域變數、heap、開啟的檔案則是大家共用（[1.0 的表](#u1-0)）。

<div id="ex-113-q8a"></div>

!!! example "113 Q8a（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (a) Each thread has a \_\_\_\_\_\_ to indicate the address of the next instruction to be executed.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(a) 說：每個 thread 都有一個 ＿＿，用來指出下一條要執行的指令的位址（the address of the next instruction to be executed）。

    **怎麼解**　「下一條要執行的指令的位址」就是 program counter 的定義。開頭的 Each thread has 提醒你：這是每個 thread 各自一份的東西。

    **詳解**　答案是 **program counter**（PC）。同一個 process 的 threads 執行到不同的地方，所以每個 thread 各有自己的 PC、暫存器和 stack；程式碼、全域變數、heap 則大家共用（上面的說明）。

<div class="vq mcq" data-ans="4" data-qid="v-113-q8a" markdown="1">

**變化題 113 Q8a.** 同樣是 thread 各自有、共用哪些東西，改成選出「共用」的那一個。

<div class="en-q" markdown="1">

Which of the following is shared by all the threads of the same process?

</div>

1. The program counter
2. The register set
3. The stack
4. The heap

??? quiz "看答案"
    **怎麼解**　每個 thread 執行到不同的地方、呼叫不同的函式，所以「記錄執行位置」的東西各自一份；程式碼和資料是同一個 process 的，大家共用。

    **詳解**　每個 thread 各自有 thread ID、program counter、register set、stack；同一個 process 的 code、data（全域變數）、heap、開啟的檔案大家共用。heap 共用，所以一個 thread `malloc()` 出來的記憶體，把指標交給別的 thread 也能用。

    **答案**：D（heap）。

</div>

<div data-qid="u1-1-pc" markdown="1">

**觀念題 6.** 一個 process 有 4 個 thread（含 main）。這個 process 一共有幾個 program counter？幾個 stack？幾份全域變數？幾個 heap？

??? quiz "看答案"
    **4 個 PC、4 個 stack、1 份全域變數、1 個 heap**。

    每個 thread 各自執行到不同的地方，所以 PC、暫存器、stack 每個 thread 一份；全域變數、heap、程式碼、開啟的檔案屬於整個 process，大家共用一份。[113 Q8a](#ex-113-q8a) 的填空考的就是「每個 thread 自己的那一份」裡的 program counter。

</div>

#### thread 的定義、threads 共用的東西（102 Q6(1)、107 Q7(6)）

恐龍書對 thread 的定義：**a thread is a basic unit of CPU utilization**; it comprises a thread ID, a program counter, a register set, and a stack. It shares with other threads belonging to the same process its code section, data section, and other operating-system resources, such as open files and signals.

- **前半句**：thread 是 CPU 使用的基本單位。作業系統排程、放到 CPU 上執行的是 thread；一個 process 可以有好幾個 thread，各自被排到 CPU 上。
- **後半句**：同一個 process 的 threads 共用程式碼、全域變數（data section）、開啟的檔案；每個 thread 自己有的是 thread ID、PC、暫存器、stack（上面 113 Q8a 考的 PC 就是其中一個）。

下面兩題分別考這兩半。

<div id="ex-102-q6-1"></div>

!!! example "102 Q6(1)（2%）"
    <div class="en-q" markdown="1">

    6\. **Choice questions (total 10%; each subquestion deserves 2%):**

    Please select the **BEST ONE ANSWER** for each subquestion from the following box:

    <div class="opts"><span>A. page fault</span><span>B. process</span><span>C. page replacement</span><span>D. worm</span><span>E. virus</span><span>F. authentication</span><span>G. Trojan horse</span><span>H. encryption</span><span>I. class</span><span>J. bnode</span><span>K. demand paging</span><span>L. inode</span><span>M. thread</span><span>N. cnode</span><span>O. decryption</span></div>

    (1) The smallest unit of CPU utilization, which can be executed independently by OS

    <div class="dim" markdown="1">

    (2) The technique that loads pages only as they are needed

    (3) A code fragment embedded in a legitimate program, which is designed to self-replicate & infect other programs

    (4) The security technique that supports nonrepudiation

    (5) A file-control block in most UNIX file systems

    </div>

    </div>

    **這題在問什麼**　第 6 題是選擇題：框框裡有 15 個名詞（A～O），5 個小題各給一段描述，從框框裡選出最符合的一個（the BEST ONE ANSWER），每小題 2 分。(1) 的描述是：CPU 使用（CPU utilization）的最小單位，作業系統可以獨立地執行它（can be executed independently by OS）。淡色的 (2)～(5) 在別的單元，答案也都在框框裡：(2) 在 [4.0](#ex-102-q6-2)、(3) 在 [6.0](#ex-102-q6-3)、(4) 在 [6.2](#ex-102-q6-4)、(5) 在 [5.1](#ex-102-q6-5)。

    **怎麼解**

    1. 先刪掉不是「執行單位」的：記憶體的名詞（A、C、K）、安全的名詞（D～H、O）、檔案系統的名詞（J、L、N）、物件導向的 class（I）都不是。
    2. 剩下 B. process 和 M. thread，兩個都能被 CPU 執行。關鍵字是 smallest：一個 process 裡可以有好幾個 thread，比較小的是 thread。

    **詳解**　答案是 **M. thread**。照上面恐龍書的定義，a thread is a basic unit of CPU utilization：作業系統排程、放到 CPU 上執行的是 thread，每個 thread 有自己的 PC、暫存器和 stack，可以各自獨立地被排到 CPU 上。process 是分配資源的單位（位址空間、開啟的檔案），一個 process 可以有好幾個 thread，所以「CPU 使用的最小單位」是 thread，不是 process。

<div class="vq mcq" data-ans="2" data-qid="v-102-q6-1" markdown="1">

**變化題 102 Q6(1).** 同樣是名詞選擇題，這次問「分配資源的單位」。

<div class="en-q" markdown="1">

Select the BEST answer: the unit of resource allocation and protection, which owns an address space, open files, and other resources.

</div>

1. Thread
2. Process
3. Page
4. Segment

??? quiz "看答案"
    **怎麼解**　原題問的是「CPU 使用的基本單位」（thread）；這題問的是「資源」屬於誰。

    **詳解**　thread 是 CPU 排程的對象；process 是資源分配和保護的單位：位址空間、開啟的檔案、signal handler 都屬於 process，同一個 process 裡的 threads 共用它們。page、segment 是記憶體管理切出來的單位。

    **答案**：B（process）。

</div>

<div id="ex-107-q7-6"></div>

!!! example "107 Q7(6)（1%）"
    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (6) Threads in the same process can directly share memory and common variables. (1%)

    </div>

    **這題在問什麼**　107 Q7 是 10 小題是非，每題 1 分，標 O（對）或 X（錯）就好，各小題互不相關。(1)～(5) 是資料結構（在[資結 7.1](ds.html#ex-107-q7)），(10) 問 cache 的寫入策略，在 [5.5](#ex-107-q7-10)；OS 的 (7)、(8)、(9) 分別在 [1.1 的 PCB](#ex-107-q7-7)、[1.2](#ex-107-q7-8)、[3.2](#ex-104-q8-2)。(6) 說：同一個 process 裡的 threads 可以直接（directly）共用記憶體和共同的變數（common variables），問對不對。

    **怎麼解**　回想同一個 process 的 threads 共用什麼（上面定義的後半句）：程式碼、全域變數、heap、開啟的檔案大家共用；每個 thread 自己有的是 PC、暫存器、stack。

    **詳解**　答案是 **O**。同一個 process 的 threads 在同一個位址空間裡，一個 thread 改了全域變數或 heap 上的資料，其他 thread 直接讀得到，不用經過 kernel。兩個 process 就不行：要交換資料得先建立 shared memory，或用 message passing（[114 Q6b](#ex-114-q6b)）。[1.3 的規則 3](#u1-fork) 的程式就是靠這一點：thread 改了變數，main 看得到。

<div class="vq mcq" data-ans="2" data-qid="v-107-q7-6" markdown="1">

**變化題 107 Q7(6).** 同樣是同一個 process 的 threads 共用什麼，換一個說法判斷對錯。

<div class="en-q" markdown="1">

True or false: Two threads that belong to the same process each have their own separate copy of every global variable.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　全域變數放在 data section，data section 是整個 process 共用的。

    **詳解**　同一個 process 的 threads 共用 data section，全域變數只有一份；一個 thread 改了，另一個 thread 馬上看得到，所以才需要同步（race condition）。每個 thread 各自有的是 stack（區域變數）和暫存器。真的需要「每個 thread 一份」的全域變數時，要用 thread-local storage（TLS）。

    **答案**：X（False）。

</div>

#### Pthreads 和 POSIX（114 Q8i）

- **POSIX**（Portable Operating System Interface）：IEEE 訂的一套標準，規定 UNIX 類系統要提供哪些函式、怎麼呼叫。照標準寫的程式，換到別的 UNIX 類系統（Linux、macOS）也能編譯。
- **Pthreads**：POSIX 標準（IEEE 1003.1c）裡**建立和同步 thread 的 API**。它是**規格（specification），不是實作**：只規定 `pthread_create`、`pthread_join`、`pthread_exit`、`pthread_mutex_lock` 這些函式要做什麼，各個作業系統自己去實作。
- 其他的 thread 函式庫：Windows 有自己的 Windows threads（`CreateThread`），Java 有 `Thread` 類別。

<div id="ex-114-q8i"></div>

!!! example "114 Q8i（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (i) Pthreads is a \_\_\_\_\_\_ standard for threads.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(i) 問：Pthreads 是哪一個標準（standard）裡規定的 thread API。

    **怎麼解**　Pthreads 的 P 就是 POSIX。

    **詳解**　答案是 **POSIX**。Pthreads 是 POSIX 標準（IEEE 1003.1c）定義的建立、同步 thread 的 API，是規格（specification）而不是實作，Linux、macOS 等 UNIX 類系統各自實作（上面的說明）。

<div class="vq" data-qid="v-114-q8i" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8i.** 同樣是 Pthreads，改問建立 thread 的函式。

<div class="en-q" markdown="1">

Fill in the blank: In Pthreads, a new thread is created by calling \_\_\_\_\_\_, and the creating thread can wait for it to terminate by calling `pthread_join()`.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　Pthreads 的函式都以 `pthread_` 開頭：建立、等待、結束各有一個。

    **詳解**　`pthread_create(&tid, &attr, runner, param)` 建立一個從 `runner` 函式開始執行的 thread；`pthread_join(tid, NULL)` 等它結束；thread 自己用 `pthread_exit()` 結束。Pthreads 是 POSIX 定義的規格（原題的答案），各作業系統各自實作。

    **答案**：`pthread_create()`。

</div>

<div class="mcq" data-ans="3" data-qid="u1-1-pthread" markdown="1">

**觀念題 7.** 關於 Pthreads，下面哪一句正確？

1. 它是 Windows 內建的 thread 函式庫
2. 它是 Linux kernel 裡的一種 kernel thread
3. 它是 POSIX 標準定義的 thread API，是規格而不是實作
4. 它規定只能用 many-to-one 模型

??? quiz "看解析"
    **C**。Pthreads 是 POSIX（IEEE 1003.1c）定義建立、同步 thread 的 **API 規格**，Linux、macOS 等 UNIX 類系統各自實作。A 是 Windows threads；B 錯在它是程式呼叫的 API，不是 kernel 裡的東西；D 錯在規格沒有限定對應模型（Linux 的實作是 one-to-one）。

</div>

#### 結束一個 thread：exit() 和 pthread_exit()（104 Q5(2)）

`exit()` 結束的是**整個 process**：process 裡所有的 thread 一起結束，記憶體、開啟的檔案也都還給作業系統。只想結束自己這一個 thread，要呼叫 `pthread_exit()`，或讓 thread 的函式 return，其他 thread 照常執行。`main()` return 也等於呼叫 `exit()`：main 先結束的話，還沒做完的 thread 也會一起被結束，所以 main 通常要先用 `pthread_join()` 等它們做完。

<div id="ex-104-q5-2"></div>

!!! example "104 Q5(2)（2%）"
    <div class="en-q" markdown="1">

    5\. **[Process: 10%]**

    <div class="dim" markdown="1">

    (1) Please explain the five states of a process. (5%)

    </div>

    (2) What is the risk of terminating a single thread by calling the exit() procedure in a multi-threading program? (2%)

    <div class="dim" markdown="1">

    (3) Except for CPU utilization and throughput, please explain the three criteria to measure the performance of a process scheduling algorithm. (3%)

    </div>

    </div>

    **這題在問什麼**　第 5 題考 process，三小題共 10 分。(2) 問：在多執行緒（multi-threading）的程式裡，想結束其中一個 thread，卻呼叫了 `exit()`，會有什麼風險（risk）？2 分。淡色的 (1) 在 [1.1 的五種狀態](#ex-104-q5-1)，(3) 在 [1.2](#ex-104-q5-3)。

    **怎麼解**　關鍵是 `exit()` 結束的範圍：它結束的是整個 process，不只是呼叫它的那個 thread。答案寫三件事：結束的範圍、其他 thread 會怎樣、正確的做法。

    **詳解**　`exit()` 會結束**整個 process**（上面的說明），所以一個 thread 呼叫 `exit()`：

    - **其他 thread 全部跟著被結束**，不管它們做到哪裡。還沒算完的結果沒了，做到一半的工作（例如寫到一半的檔案、更新到一半的資料）可能留在不完整、不一致的狀態。
    - 本來只想結束一個 thread，結果整個程式都停了，這就是風險。

    只想結束一個 thread，要呼叫 `pthread_exit()`，或讓 thread 的函式 return，其他 thread 照常執行。

<div class="vq" data-qid="v-104-q5-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q5(2).** 同樣是多執行緒程式呼叫「整個 process 層級」的函式，這次換成 `fork()`。

<div class="en-q" markdown="1">

In a multithreaded program, one thread calls `fork()`.

(a) What are the two possible semantics of `fork()` in this situation?

(b) If the child process calls `exec()` immediately after `fork()`, which semantics is sufficient? Why?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　有些 UNIX 提供兩種 fork：複製所有 thread，或只複製呼叫 `fork()` 的那個 thread。`exec()` 會把整個 process 換成新程式，原本的 thread 都不見了。

    **詳解**　(a) 一種是新 process 複製父 process 的所有 thread；另一種是只複製呼叫 `fork()` 的那一個 thread（POSIX 的 `fork()` 是這種）。

    (b) 子 process 一 fork 完就呼叫 `exec()`，`exec()` 會用新程式取代整個 process，複製其他 thread 只是白做，所以只複製呼叫的那個 thread 就夠了。子 process 不呼叫 `exec()` 時，才應該複製所有 thread。

    跟原題的關係：原題是某個 thread 呼叫 `exit()`，結束的是整個 process；`fork()`、`exec()`、`exit()` 都是 process 層級的動作，多執行緒時要特別小心。

    **答案**：(a) 複製所有 thread，或只複製呼叫的那個 thread；(b) 只複製呼叫的 thread 就夠，因為 exec 會取代整個 process。

</div>

#### user thread 和 kernel thread 怎麼對應？

**user thread** 由程式裡的 thread 函式庫管理，kernel 不一定知道它們存在；**kernel thread** 由作業系統直接管理、排程。user thread 最後都要對到 kernel thread，才能真的在 CPU 上跑，對應方式有三種：

| 模型 | 對應方式 | 好處 | 壞處 |
|---|---|---|---|
| many-to-one | 很多個 user thread 對到 1 個 kernel thread | 切換不用進 kernel，快 | 一個 thread 呼叫會卡住的 system call，整個 process 都卡住；不能同時用多顆 CPU |
| one-to-one | 每個 user thread 一個 kernel thread（Linux、Windows） | 真的能平行；一個卡住不影響別人 | 每建一個 thread 就要建 kernel thread，數量受限 |
| many-to-many | 很多個 user thread 對到較少的 kernel thread | 兼顧兩者 | 實作複雜 |

**many-to-one 的兩個壞處都來自「kernel 只看到一個 thread」**：其中一個 user thread 呼叫會卡住的 system call（例如 `read`），kernel 就把這唯一的 kernel thread 卡住，整個 process 的 thread 都不能動；同一時間也只有一個 thread 能在一顆 CPU 上跑，多核心用不到。

<div data-qid="u1-1-model" markdown="1">

**觀念題 8.** 一個程式用 many-to-one 模型開了 4 個 user thread，跑在 4 核心的電腦上。(a) 同一時間最多幾個 thread 在 CPU 上跑？(b) 其中一個 thread 呼叫會卡住的 `read()`，其他 3 個還能跑嗎？(c) 換成 one-to-one 呢？

??? quiz "看答案"
    - **(a) 1 個**：4 個 user thread 都對到同一個 kernel thread，kernel 只能把這一個排到一顆 CPU 上。
    - **(b) 不能**：kernel thread 被 `read()` 卡住，對到它的所有 user thread 一起停。
    - **(c) one-to-one**：每個 user thread 有自己的 kernel thread，(a) 最多 4 個同時跑；(b) 一個卡住，其他 3 個照跑。代價是每建一個 thread 就要建一個 kernel thread。

</div>

#### 行程的五種狀態，交出 CPU 之後去哪裡（104 Q5(1)、115 Q2a）

五種狀態和它們之間的箭頭在 [1.0 的表和狀態圖](#u1-0)，先回去看一次。104 Q5(1) 要你解釋五種狀態，115 Q2a 問 running 的 process 交出 CPU 之後去哪個 queue，用的都是同一張圖。

<div id="ex-104-q5-1"></div>

!!! example "104 Q5(1)（5%）"
    <div class="en-q" markdown="1">

    5\. **[Process: 10%]**

    (1) Please explain the five states of a process. (5%)

    <div class="dim" markdown="1">

    (2) What is the risk of terminating a single thread by calling the exit() procedure in a multi-threading program? (2%)

    (3) Except for CPU utilization and throughput, please explain the three criteria to measure the performance of a process scheduling algorithm. (3%)

    </div>

    </div>

    **這題在問什麼**　第 5 題考 process，三小題共 10 分。(1) 要你解釋 process 的五種狀態（the five states of a process），5 分，大約一個狀態 1 分：每個狀態都要寫名稱和意思。淡色的 (2) 在 [1.1 的 exit()](#ex-104-q5-2)，(3) 在 [1.2](#ex-104-q5-3)。

    **怎麼解**

    1. 照一個 process 的一生排：new → ready → running → waiting → terminated（[1.0 的狀態圖](#u1-0)）。
    2. 每個狀態寫一句「在做什麼」，再補「從哪裡來、往哪裡去」，分數比較穩。

    **詳解**　五種狀態（[1.0 的表和圖](#u1-0)）：

    - **new**：process 正在被建立。
    - **ready**：已經準備好，在 ready queue 裡等 CPU；被排程器選中（dispatch）就變 running。
    - **running**：指令正在 CPU 上執行；一個 CPU 核心同一時間只有一個 process 在 running。time slice 用完回 ready，發出 I/O 請求或等事件就變 waiting，做完就 terminated。
    - **waiting**：在等某件事發生（I/O 完成、收到 signal、子行程結束），事情發生之前不能跑；發生之後回 ready，不會直接回 running。
    - **terminated**：執行完畢。

<div class="vq" data-qid="v-104-q5-1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q5(1).** 同樣是五種狀態，改問兩個「不存在」的轉換為什麼不存在。

<div class="en-q" markdown="1">

In the five-state process model (new, ready, running, waiting, terminated), explain why

(a) there is no transition directly from waiting to running, and

(b) there is no transition from ready to waiting.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　想清楚每個狀態的意思：ready 是「可以跑、在等 CPU」，waiting 是「在等某個事件（例如 I/O 完成）」。只有 CPU scheduler 能讓 process 變成 running，而且只有正在跑的 process 才會發出 I/O 請求。

    **詳解**　(a) waiting 的 process 等到事件完成時（例如 I/O 完成的中斷），只是「又可以跑了」，但 CPU 可能正被別人用。它要先回 ready queue，等 CPU scheduler 選到它、dispatcher 把它放上 CPU，才會變成 running。

    (b) 要進 waiting，process 必須自己做某件事，例如呼叫 `read()` 發出 I/O 請求、或呼叫 `wait()` 等子行程。ready 的 process 沒有在 CPU 上執行，不可能發出這些請求。

    **答案**：waiting 結束要先回 ready，等排程器選；只有 running 的 process 才會發出 I/O 請求，ready 的不會。

</div>

<div id="ex-115-q2a"></div>

!!! example "115 Q2a（6%）"
    <div class="en-q" markdown="1">

    2\. (a) (6%) What are three cases that cause a running process to give up the CPU core involuntarily? Please also mention the queue it will be placed in.

    <div class="dim" markdown="1">

    (b) (4%) Explain warm cache from the perspective of processor affinity.

    </div>

    </div>

    **這題在問什麼**　一個正在跑的 process（running process），在哪三種情況下會「不是自願地」（involuntarily）交出 CPU core（give up the CPU core）？每一種情況還要寫出它之後被放進哪個 queue（Please also mention the queue it will be placed in）。淡色的 (b) 在下一題 [115 Q2b](#ex-115-q2b)。

    involuntarily 要多想一步：恐龍書把「自己發 I/O 請求、自己去等」叫 voluntary（自願的）context switch，被 timer 或 priority 更高的 process 拿走 CPU 才叫 nonvoluntary。題目又要你寫 queue，而課本列的三個事件剛好各對一個不同的 queue，出題的本意很可能就是這三個事件，所以兩種讀法都要會。

    **怎麼解**

    1. 看 [1.0 的狀態圖](#u1-0)，從 running 出去的箭頭：running → waiting（等 I/O、等子行程）、running → ready（被中斷、time slice 用完）。
    2. 寫課本的三個事件，各配一個 queue：I/O wait queue、wait queue、ready queue。
    3. 補一句：真正被迫離開的情況（time slice 用完、被 priority 更高的搶走、中斷）都回 ready queue。

    **詳解**　對照上面的狀態圖，從 running 出去的三條路：

    1. **發出 I/O 請求** → running 變 waiting，放進 **I/O wait queue**。
    2. **建立子行程並等它結束**（或等其他事件）→ 放進 **wait queue**。
    3. **被中斷強制移走，或 time slice 用完** → 回到 ready，放回 **ready queue**。

    **只算「被迫」的話**：1、2 是 process 自己要等某件事，算自願；被迫離開的是 time slice 用完（timer 中斷）、被 priority 更高的 process 搶走（preemption）、被其他中斷打斷。這三種情況下 process 其實還能繼續跑，只是 CPU 被拿走，所以都放回 **ready queue**。

<div class="vq mcq" data-ans="3" data-qid="v-115-q2a" markdown="1">

**變化題 115 Q2a.** 原題問「被迫」交出 CPU 的情況，這題反過來，選出「自願」交出 CPU 的那一個。另外 [1.6 考古變化 1](#q-u1-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Which of the following causes a running process to give up the CPU core voluntarily rather than involuntarily?

</div>

1. Its time slice expires.
2. A higher-priority process becomes ready under preemptive scheduling.
3. It issues a `read()` request on a disk file and waits for the data.
4. An interrupt from another device arrives, and the scheduler picks another process.

??? quiz "看答案"
    **怎麼解**　自願（voluntary）是 process 自己要等某件事；被迫（involuntary）是 CPU 被拿走，process 其實還可以繼續跑。

    **詳解**　自己發出 I/O 請求、自己去等，是 voluntary context switch，process 變成 waiting，放進那個裝置的 I/O wait queue。A、B、D 都是被迫離開，process 還是 ready 的，放回 ready queue。

    **答案**：C（自願交出 CPU，進 I/O wait queue）。

</div>

<div class="mcq" data-ans="2" data-qid="u1-1-queue" markdown="1">

**觀念題 9.** 下面哪一種情況，行程離開 CPU 之後會直接回到 **ready queue**，而不是進某個 wait queue？

1. 呼叫 `read()` 讀磁碟
2. time slice 用完，被 timer 中斷
3. 呼叫 `wait()` 等子行程結束
4. 等一個 semaphore

??? quiz "看解析"
    **B**。time slice 用完只是「輪到別人」，它本身還能繼續跑，所以回 ready queue 排隊。A、C、D 都在等某件事發生（磁碟讀完、子行程結束、semaphore 被 signal），事情發生之前不能跑，所以進 wait queue；等到了才回 ready queue。

</div>

#### warm cache 和 processor affinity（115 Q2b）

**cache 是什麼**：CPU 算得非常快，主記憶體相對慢很多，如果每次都到記憶體拿資料，CPU 大部分時間都在等。所以 CPU 旁邊有一塊又小又快的記憶體，叫 **cache**，放「最近用過的資料」的副本。要用的資料剛好在 cache 裡叫 **cache hit**，很快；不在裡面叫 **cache miss**，要回主記憶體拿，慢很多，拿回來會順便放進 cache，下次再用就快了。

**多核心時，每個 core 有自己的 cache**：現在的 CPU 有好幾個 core，每個 core 通常有自己私有的 cache（L1、L2），大家共用同一個主記憶體。

<figure class="fig">
<svg viewBox="0 0 360 252" role="img" aria-label="processor affinity：P 原本在 core 0 跑，core 0 的 cache 裡都是 P 的資料，是 warm cache；P 被搬到 core 1，core 1 的 cache 裡只有別人的資料，是 cold cache，一開始一直 miss，要回主記憶體拿。">
<text x="95" y="13" text-anchor="middle" dominant-baseline="central" class="sm">P 原本在 core 0 跑</text>
<text x="265" y="13" text-anchor="middle" dominant-baseline="central" class="sm">P 被搬到 core 1</text>
<rect class="box" x="30" y="28" width="130" height="38" rx="8"/>
<text x="70" y="47" text-anchor="middle" dominant-baseline="central">core 0</text>
<rect class="box" x="200" y="28" width="130" height="38" rx="8"/>
<text x="240" y="47" text-anchor="middle" dominant-baseline="central">core 1</text>
<circle class="da" cx="130" cy="47" r="12"/>
<text x="130" y="47" text-anchor="middle" dominant-baseline="central" class="sm">P</text>
<circle class="fa" cx="300" cy="47" r="12"/>
<text x="300" y="47" text-anchor="middle" dominant-baseline="central">P</text>
<line class="arw-a" x1="163" y1="47" x2="188" y2="47"/>
<polygon class="ah-a" points="197,47 188,52 188,42"/>
<line class="ax" x1="95" y1="66" x2="95" y2="80"/>
<line class="ax" x1="265" y1="66" x2="265" y2="80"/>
<rect class="box" x="30" y="80" width="130" height="84" rx="8"/>
<text x="95" y="95" text-anchor="middle" dominant-baseline="central" class="sm">core 0 的 cache</text>
<rect class="box" x="200" y="80" width="130" height="84" rx="8"/>
<text x="265" y="95" text-anchor="middle" dominant-baseline="central" class="sm">core 1 的 cache</text>
<rect class="fc" x="41" y="108" width="24" height="22" rx="3"/>
<text x="53" y="119" text-anchor="middle" dominant-baseline="central" class="sm tc">P</text>
<rect class="box" x="211" y="108" width="24" height="22" rx="3"/>
<text x="223" y="119" text-anchor="middle" dominant-baseline="central" class="sm">Q</text>
<rect class="fc" x="69" y="108" width="24" height="22" rx="3"/>
<text x="81" y="119" text-anchor="middle" dominant-baseline="central" class="sm tc">P</text>
<rect class="box" x="239" y="108" width="24" height="22" rx="3"/>
<text x="251" y="119" text-anchor="middle" dominant-baseline="central" class="sm">R</text>
<rect class="fc" x="97" y="108" width="24" height="22" rx="3"/>
<text x="109" y="119" text-anchor="middle" dominant-baseline="central" class="sm tc">P</text>
<rect class="box" x="267" y="108" width="24" height="22" rx="3"/>
<text x="279" y="119" text-anchor="middle" dominant-baseline="central" class="sm">Q</text>
<rect class="fc" x="125" y="108" width="24" height="22" rx="3"/>
<text x="137" y="119" text-anchor="middle" dominant-baseline="central" class="sm tc">P</text>
<rect class="box" x="295" y="108" width="24" height="22" rx="3"/>
<text x="307" y="119" text-anchor="middle" dominant-baseline="central" class="sm">R</text>
<text x="95" y="147" text-anchor="middle" dominant-baseline="central" class="sm tc">warm：都是 P 的資料</text>
<text x="265" y="147" text-anchor="middle" dominant-baseline="central" class="sm tt">cold：沒有 P 的資料</text>
<line class="ax" x1="50" y1="164" x2="50" y2="208"/>
<line class="arw-b" x1="312" y1="208" x2="312" y2="175"/>
<polygon class="ah-b" points="312,166 316.9,175 307.1,175"/>
<text x="304" y="188" text-anchor="end" dominant-baseline="central" class="sm">miss，回記憶體拿</text>
<rect class="box" x="30" y="208" width="300" height="34" rx="8"/>
<text x="180" y="225" text-anchor="middle" dominant-baseline="central">主記憶體（大、慢）</text>
</svg>
<figcaption>P 在 core 0 跑了一陣子，core 0 的 cache 裝的都是 P 的資料（warm）。搬到 core 1 之後，core 1 的 cache 只有別人（Q、R）的資料（cold），P 一開始幾乎每次都 miss，要回主記憶體拿。</figcaption>
</figure>

- **warm cache（熱的 cache）**：process P 在 core 0 上跑了一陣子，它常用的資料都已經在 core 0 的 cache 裡，之後的存取大多 hit，跑得很快。
- **換 core 的代價**：P 被排程器搬到 core 1。core 1 的 cache 裡沒有 P 的資料（cold），剛開始幾乎每次都 miss，要一筆一筆從主記憶體重新載入（repopulate）；core 0 的 cache 裡那些 P 的資料也用不到了，要作廢（invalidate）。之前累積的「熱度」全部白費。

**processor affinity（處理器親和性）**：既然搬家很貴，排程器就盡量讓 process 留在它跑過的那顆 core 上，好像 process 對那顆 core 有「親和性」。

| | 意思 |
|---|---|
| **soft affinity** | 作業系統盡量不搬，但不保證，負載太不平均時還是可能搬 |
| **hard affinity** | process 自己指定只能在哪幾顆 core 上跑，作業系統一定照做 |

Linux 兩種都有：排程器預設是 soft affinity；程式可以呼叫 `sched_setaffinity()` 指定 hard affinity。

affinity 和**負載平衡**（load balancing）會互相拉扯：為了平衡，把 process 搬到比較閒的 core，就要付出 cache 變冷的代價。

<div id="ex-115-q2b"></div>

!!! example "115 Q2b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    2\. (a) (6%) What are three cases that cause a running process to give up the CPU core involuntarily? Please also mention the queue it will be placed in.

    </div>

    (b) (4%) Explain warm cache from the perspective of processor affinity.

    </div>

    **這題在問什麼**　從 processor affinity（處理器親和性：process 偏好留在同一顆處理器上跑）的角度，解釋 warm cache（「熱的」cache）。要把因果說清楚：cache 為什麼是熱的、換處理器會怎樣，所以排程器才要有 affinity。淡色的 (a) 在上一題 [115 Q2a](#ex-115-q2a)。

    **怎麼解**

    1. 先說 warm cache 是什麼：process 在某顆 core 上跑了一陣子，它最近用過的資料都在那顆 core 的 cache 裡。
    2. 再說搬走的代價：搬到別的 core，舊 cache 的內容沒用了（invalidate），新 core 的 cache 要重新載入（repopulate），一開始一直 cache miss。
    3. 結論：所以排程器盡量讓 process 留在同一顆 core 上，這就是 processor affinity；可以再補 soft／hard affinity。

    **詳解**

    - **warm cache 是什麼**：process 在某個 core 上跑一段時間後，它的資料已經在那個 core 的 cache 裡（cache 是「熱」的）。
    - **換 core 的代價**：移到別的 core，舊 cache 的資料用不到、新 core 的 cache 要一筆一筆 miss 重新載入，成本很高。
    - **processor affinity**：所以排程器盡量讓 process 留在同一個 core 上跑。
    - **soft／hard affinity**：soft 是作業系統盡量不搬、但不保證；hard 是 process 自己指定只能在哪些 core 上跑（Linux 用 `sched_setaffinity()` 設定）。

<div class="vq" data-qid="v-115-q2b" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q2b.** 同樣是 processor affinity，改問兩種 affinity 的差別，和 NUMA 架構下為什麼更重要。另外 [1.6 考古變化 2](#q-u1-exam-2) 也改自這題。

<div class="en-q" markdown="1">

(a) Explain the difference between soft affinity and hard affinity.

(b) Why does a NUMA (non-uniform memory access) architecture make processor affinity even more important?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　affinity 分兩種強度：作業系統「盡量」不搬，或 process 自己「指定」只能在哪些 CPU 上跑。NUMA 是每顆 CPU 存取自己那一區的記憶體比較快。

    **詳解**　(a) soft affinity：作業系統盡量讓 process 留在同一顆處理器，但不保證，負載不平均時還是可能搬。hard affinity：process 自己指定可以在哪些處理器上跑（Linux 用 `sched_setaffinity()`），作業系統一定照做。

    (b) NUMA 系統裡，每顆 CPU 存取自己 node 上的記憶體比較快、存取別的 node 比較慢。作業系統會把 process 的記憶體配在它所在 CPU 的 node 上；如果 process 被搬到另一個 node 的 CPU，不只原題說的 warm cache 沒了，連記憶體存取都變成遠端的，所以更不應該搬。

    **答案**：(a) soft 是盡量不搬、hard 是指定只能在哪些 CPU；(b) 在 NUMA 下搬走，會失去 warm cache，記憶體也變成遠端存取。

</div>

<div class="mcq" data-ans="1" data-qid="u1-1-affinity" markdown="1">

**觀念題 10.** 一個行程從 core 0 被搬到 core 1，剛搬過去的那段時間跑得比較慢。主要原因是？

1. core 1 的 cache 裡沒有它的資料，一開始一直 cache miss
2. 搬過去要重新編譯程式
3. core 1 的時脈比較慢
4. 搬過去之後它的 priority 被降低

??? quiz "看解析"
    **A**。在 core 0 跑的時候，它的資料已經在 core 0 的 cache 裡（warm cache）；到了 core 1，cache 是冷的，要一筆一筆 miss、從記憶體重新載入。所以排程器盡量讓行程留在同一個 core，這就是 **processor affinity**：soft affinity 是盡量不搬（不保證），hard affinity 是行程自己指定只能在哪些 core 上跑。

</div>

#### 兩種 IPC 模型（114 Q6b、107 Q1(1)）

不同的 process 各有自己的位址空間（[1.0 的表](#u1-0)：程式碼、全域變數、heap 各自一份），A 寫進自己變數的值，B 看不到。process 之間要交換資料，就要作業系統幫忙，這叫 **IPC**（inter-process communication，行程間通訊）。基本的做法有兩種：

<figure class="fig">
<svg viewBox="0 0 360 232" role="img" aria-label="兩種 IPC 模型。左邊 shared memory：A、B 共用一塊共享區，A 寫、B 讀，只有建立共享區時找 kernel。右邊 message passing：A 呼叫 send 把訊息交給 kernel，B 呼叫 receive 從 kernel 拿，每次傳都要 system call。">
<text x="92" y="12" text-anchor="middle" dominant-baseline="central">shared memory</text>
<rect class="fb" x="20" y="30" width="64" height="30" rx="6"/>
<text x="52" y="45" text-anchor="middle" dominant-baseline="central">A</text>
<rect class="fb" x="100" y="30" width="64" height="30" rx="6"/>
<text x="132" y="45" text-anchor="middle" dominant-baseline="central">B</text>
<rect class="fc" x="30" y="98" width="124" height="34" rx="6"/>
<text x="92" y="115" text-anchor="middle" dominant-baseline="central">共享區</text>
<line class="arw-c" x1="52" y1="60" x2="52" y2="88"/>
<polygon class="ah-c" points="52,97 47,88 57,88"/>
<text x="45" y="79" text-anchor="end" dominant-baseline="central" class="sm">寫</text>
<line class="arw-c" x1="132" y1="98" x2="132" y2="70"/>
<polygon class="ah-c" points="132,61 136.9,70 127,70"/>
<text x="139" y="79" text-anchor="start" dominant-baseline="central" class="sm">讀</text>
<line class="dash" x1="92" y1="132" x2="92" y2="164"/>
<text x="98" y="148" text-anchor="start" dominant-baseline="central" class="sm">只在建立時</text>
<rect class="box" x="20" y="164" width="144" height="32" rx="6"/>
<text x="92" y="180" text-anchor="middle" dominant-baseline="central" class="sm">kernel</text>
<text x="92" y="216" text-anchor="middle" dominant-baseline="central" class="sm">建好後直接讀寫</text>
<text x="268" y="12" text-anchor="middle" dominant-baseline="central">message passing</text>
<rect class="fb" x="196" y="30" width="64" height="30" rx="6"/>
<text x="228" y="45" text-anchor="middle" dominant-baseline="central">A</text>
<rect class="fb" x="276" y="30" width="64" height="30" rx="6"/>
<text x="308" y="45" text-anchor="middle" dominant-baseline="central">B</text>
<rect class="box" x="196" y="140" width="144" height="56" rx="6"/>
<text x="268" y="155" text-anchor="middle" dominant-baseline="central" class="sm">kernel</text>
<rect class="fk" x="241" y="168" width="16" height="14" rx="2"/>
<rect class="fk" x="260" y="168" width="16" height="14" rx="2"/>
<rect class="fk" x="279" y="168" width="16" height="14" rx="2"/>
<line class="arw-b" x1="228" y1="60" x2="228" y2="130"/>
<polygon class="ah-b" points="228,139 223.1,130 232.9,130"/>
<text x="234" y="88" text-anchor="start" dominant-baseline="central" class="sm mono">send</text>
<line class="arw-b" x1="308" y1="140" x2="308" y2="70"/>
<polygon class="ah-b" points="308,61 312.9,70 303.1,70"/>
<text x="302" y="114" text-anchor="end" dominant-baseline="central" class="sm mono">receive</text>
<text x="268" y="216" text-anchor="middle" dominant-baseline="central" class="sm">每次傳都要 system call</text>
</svg>
<figcaption>左：A、B 共用一塊記憶體，建好之後直接讀寫，不用經過 kernel。右：每傳一次訊息都要呼叫 send、receive，由 kernel 把訊息複製過去。</figcaption>
</figure>

**shared memory（共享記憶體）**

1. A 呼叫 system call，請 kernel 建立一塊共享區；B 也呼叫 system call，把同一塊接到自己的位址空間。
2. 之後 A 直接把資料寫進這一塊，B 直接讀，就像讀寫自己的變數，**不用再經過 kernel**。
3. 麻煩在同步：兩個 process 同時寫同一個位置會亂掉（race condition），要自己用 semaphore、mutex 這類工具協調（[單元 2](#u2)）。

**message passing（訊息傳遞）**

1. A 呼叫 `send(B, 訊息)`，kernel 把訊息複製一份，放進要給 B 的佇列。
2. B 呼叫 `receive(A, 訊息)`，kernel 把訊息複製給 B。
3. 每傳一次都要 system call、都要複製，比較慢；但資料一份一份交給 kernel 轉送，不會兩邊同時改同一塊記憶體，不用處理衝突。兩台電腦之間沒有共用的記憶體，只能傳訊息，所以分散式系統用的是這一種。

| | shared memory | message passing |
|---|---|---|
| 怎麼傳 | 直接讀寫同一塊記憶體 | 透過 kernel 的 send、receive |
| 什麼時候要 system call | 只有建立共享區時 | 每次傳都要 |
| 速度 | 快，適合大量資料 | 慢，適合少量資料 |
| 衝突、同步 | 要自己處理 | 不用處理衝突 |
| 不同電腦之間 | 不行 | 可以 |

<div id="ex-114-q6b"></div>

!!! example "114 Q6b（4%）、107 Q1(1)（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    6\. (a) (6%) There are three common types of hardware support to address the critical-section problem. Please briefly explain them.

    </div>

    (b) (4%) Please explain two fundamental IPC (inter-process communication) models.

    </div>

    <div class="en-q" markdown="1">

    1\. **[Process Management: 15%]**

    (1) Explain the two basic models of inter-process communication. (4%)

    <div class="dim" markdown="1">

    (2) When will a race condition occur? (2%)

    (3) What are the three requirements that a critical-section solution should meet? (3%)

    (4) What is the difference between deadlock prevention and deadlock avoidance? (4%)

    (5) When will priority inversion occur in process synchronization? (2%)

    </div>

    </div>

    **這題在問什麼**　兩題問的是同一件事：行程之間交換資料（IPC，inter-process communication）的兩種基本模型（fundamental／basic models）是什麼、怎麼運作。explain 不只寫名字，要寫怎麼做和優缺點。

    淡色的部分在別處：114 Q6(a) 在 [2.1](#ex-114-q6a)；107 Q1 的 (2) 在 [2.0](#ex-114-q8c)、(3) 在 [2.2](#ex-105-q1-3)、(4) 在 [3.2](#ex-107-q1-4)、(5) 在 [2.2](#ex-105-q1-1)。

    **怎麼解**

    1. 寫出兩個名字：shared memory、message passing。
    2. 各寫「怎麼做」：一個是共用一塊記憶體、直接讀寫；一個是透過 kernel 的 send／receive 傳訊息。
    3. 各寫優缺點，用 however 或 whereas 對比：shared memory 快但要自己同步；message passing 慢但簡單、適合分散式系統。

    **詳解**

    - **shared memory**：建立一塊共享記憶體，process 直接讀寫。快（建好之後不用經過 kernel），但要自己做同步。
    - **message passing**：透過 kernel 的 send／receive 傳訊息。較慢（每次都要 system call），但不用處理衝突，也適合分散式系統（[6.3](#u6-dist)）。

<div class="vq" data-qid="v-114-q6b" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q6b.** 同樣是 IPC 的 message passing，改問 send、receive 的 blocking 和 nonblocking。另外 [1.6 考古變化 3](#q-u1-exam-3) 也改自這題。

<div class="en-q" markdown="1">

In a message-passing system, `send()` and `receive()` may be either blocking (synchronous) or nonblocking (asynchronous).

(a) Explain blocking send, nonblocking send, blocking receive, and nonblocking receive.

(b) What is a rendezvous?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　blocking 就是「做完這件事之前不往下走」；send 要等對方收到，receive 要等到有訊息。

    **詳解**　(a)

    - blocking send：送出後等到對方（或 mailbox）收到才繼續。
    - nonblocking send：送出後馬上繼續做別的事。
    - blocking receive：等到有訊息才繼續。
    - nonblocking receive：馬上回來，拿到一個訊息，或拿到「沒有訊息」。

    (b) send 和 receive 都是 blocking 時，送的一方和收的一方會在訊息交接的那一刻同步，叫 rendezvous；這時候連 buffer 都可以不用（zero capacity）。

    **答案**：(b) 兩邊都 blocking 時，送、收雙方在交接時同步，叫 rendezvous。

</div>

<div class="mcq" data-ans="2" data-qid="u1-1-ipc" markdown="1">

**觀念題 11.** 兩個行程要交換資料。哪一種方式在**建好之後**，每次讀寫都不需要 system call？

1. message passing
2. shared memory
3. pipe
4. socket

??? quiz "看解析"
    **B. shared memory**。只有建立共享區時要呼叫 system call，之後兩個行程直接讀寫同一塊記憶體，kernel 不用插手，所以最快；代價是要自己做同步（[單元 2](#u2)）。message passing、pipe、socket 每次傳資料都要 send／receive 或 write／read，都會進 kernel。

</div>

### 1.2 CPU 排程計算 {#u1-2}

**名詞**：

- **turnaround time**：從提交到完成的時間。（[114 Q8h、112 Q9d](#ex-114-q8h)）
- **waiting time**：在 ready queue 等待的總時間 ＝ turnaround $-$ burst。
- **response time**：從提交到第一次被執行的時間。

這三個時間越短越好；再加上 CPU utilization（CPU 忙碌的比例）、throughput（單位時間做完幾個 process），就是恐龍書衡量排程演算法好壞的五個標準（[104 Q5(3)](#ex-104-q5-3)）。

**做法**：畫 Gantt chart，算每個 process 的完成時間，等待時間 ＝ 完成時間 $-$ 到達時間 $-$ burst time。

<div id="ex-114-q8h"></div>

!!! example "114 Q8h（2%）、112 Q9d（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (h) The \_\_\_\_\_\_ time is the interval from the submission time of a process to its completion time (i.e., how long it takes to run the process).

    </div>

    <div class="en-q" markdown="1">

    9\. (10%) Explain the following terms:

    <div class="dim" markdown="1">

    (a) vectored I/O

    (b) safety-critical system

    (c) logic bomb

    </div>

    (d) turnaround time

    <div class="dim" markdown="1">

    (e) race condition

    </div>

    </div>

    **這題在問什麼**　兩題考同一個名詞。114 Q8 是 10 格名詞填空（各格互不相關，其他格在 [單元 7](#u7) 的總表），(h) 說：從 process 提交（submission）到完成（completion）的這段時間，也就是跑完這個 process 總共花多久（how long it takes to run the process），叫 ＿＿ time。112 Q9 是名詞解釋，5 個名詞共 10 分，(d) 要解釋 turnaround time。

    淡色的其他名詞：(a) vectored I/O 在 [5.3](#ex-112-q9a)，(b) safety-critical system 在 [6.1](#ex-112-q9b)，(c) logic bomb 在 [6.1](#ex-112-q9c)，(e) race condition 在 [2.0](#ex-114-q8c)。

    **怎麼解**

    1. 填空：from the submission time ... to its completion time 是「從進來到做完」的總時間，就是 turnaround time。
    2. 名詞解釋：寫定義（從提交到完成），再寫這段時間包含什麼（在 ready queue 等、在 CPU 上跑、做 I/O），最好舉一個數字例子。

    **詳解**　答案是 **turnaround**。turnaround time ＝ 完成時間 − 提交（到達）時間。這段時間裡 process 不是在 ready queue 等、在 CPU 上跑，就是在做 I/O；排程題不考慮 I/O 時，就是 waiting time ＋ burst time（[1.0](#u1-0)）。排程題常一起考的另外兩個：waiting time 只算在 ready queue 等的時間；response time 是從提交到**第一次**被執行。

<div class="vq" data-qid="v-114-q8h" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8h.** 同樣是排程用的時間名詞，改問互動式系統最在意的那一個。

<div class="en-q" markdown="1">

Fill in the blank: In an interactive system, the time from the submission of a request until the first response is produced is called the \_\_\_\_\_\_ time.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　四個時間的分別：turnaround 從提交到完成；waiting 是在 ready queue 等的總時間；response 只算到「第一次有回應」。

    **詳解**　互動式系統裡，使用者在意的是按下去多久有反應，不是整個工作多久做完，所以看 response time。例如 RR 的 response time 通常比 FCFS 好，turnaround time 卻不一定（[101 Q1 的變化題](#q-v-101-q1)）。

    **答案**：response（response time）。

</div>

<div id="ex-104-q5-3"></div>

!!! example "104 Q5(3)（3%）"
    <div class="en-q" markdown="1">

    5\. **[Process: 10%]**

    <div class="dim" markdown="1">

    (1) Please explain the five states of a process. (5%)

    (2) What is the risk of terminating a single thread by calling the exit() procedure in a multi-threading program? (2%)

    </div>

    (3) Except for CPU utilization and throughput, please explain the three criteria to measure the performance of a process scheduling algorithm. (3%)

    </div>

    **這題在問什麼**　衡量排程演算法（process scheduling algorithm）好壞的標準（criteria），除了題目給的 CPU utilization（CPU 忙碌的比例）和 throughput（單位時間做完幾個 process），還有哪三個？每個都要解釋，3 分，一個 1 分。淡色的 (1) 在 [1.1 的五種狀態](#ex-104-q5-1)，(2) 在 [1.1 的 exit()](#ex-104-q5-2)。

    **怎麼解**　恐龍書列了五個標準：CPU utilization、throughput、turnaround time、waiting time、response time。去掉題目給的兩個，剩下的三個都是「時間」，就是上面的三個名詞，每個寫定義。

    **詳解**

    - **turnaround time**：從 process 提交到完成的時間，包含在 ready queue 等、在 CPU 上跑、做 I/O 的時間。
    - **waiting time**：在 ready queue 裡等待的總時間。排程演算法改變不了 process 要跑多久、要做多久 I/O，只改變它在 ready queue 等多久，所以這個最能看出演算法的好壞。
    - **response time**：從提交到**第一次**有回應（第一次被執行）的時間，互動式的系統最在意這個。

    CPU utilization、throughput 越大越好；這三個時間越小越好。

<div class="vq" data-qid="v-104-q5-3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q5(3).** 同樣是排程的評估標準，改問每個標準要越大還是越小，再說明 SJF 為什麼平均等待時間最小。

<div class="en-q" markdown="1">

(a) For each of the following criteria, state whether a scheduling algorithm should maximize or minimize it: CPU utilization, throughput, turnaround time, waiting time, and response time.

(b) Explain why SJF scheduling gives the minimum average waiting time for a set of processes that are all available at time 0.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　(a) 「有用的工作量」越大越好，「花的時間」越小越好。(b) 用交換論證：長的工作排在短的工作前面時，把兩個對調看看總等待時間怎麼變。

    **詳解**　(a) CPU utilization、throughput 要最大；turnaround time、waiting time、response time 要最小。

    (b) 如果有一個長的工作 $L$ 排在一個短的工作 $S$ 正前面，把兩個對調：$S$ 的等待時間減少 $L$ 的 burst，$L$ 的等待時間增加 $S$ 的 burst，其他工作不變。總等待時間減少「長 − 短」，所以只會變小。一直對調到由短到長排好，就是 SJF，它的平均等待時間最小。

    **答案**：(a) CPU utilization、throughput 最大，turnaround、waiting、response time 最小；(b) 把短的工作移到長的前面，總等待時間只會減少。

</div>

#### 什麼時候要排程？會搶和不會搶

CPU 排程發生在這四個時機：

1. 行程從 running 變成 waiting（例如發出 I/O 請求、呼叫 `wait()` 等子行程）。
2. 行程從 running 變成 ready（例如 timer 中斷，時間片用完）。
3. 行程從 waiting 變成 ready（例如 I/O 完成）。
4. 行程結束。

- **1 和 4**：目前的行程自己不能（或不需要）再跑，一定要選下一個。
- **2 和 3**：目前的行程其實還能繼續跑，要不要換人是一種選擇。

**非搶先（nonpreemptive）**：只在 1、4 排程，行程拿到 CPU 之後一直用到結束，或自己去等 I/O。**搶先（preemptive）**：2、3 也可以把 CPU 拿走，例如更高 priority 的行程 I/O 做完回到 ready，就馬上搶過來。搶先的回應比較快，但兩個行程共用資料時，可能做到一半被換下，會有 race condition（[單元 2](#u2)）。

<div class="mcq" data-ans="3" data-qid="u1-2-when" markdown="1">

**觀念題 12.** 在**非搶先**排程下，下面哪一種情況發生時，排程器一定要選下一個行程？

1. 一個高 priority 的行程 I/O 做完，回到 ready
2. timer 中斷
3. 正在跑的行程發出 I/O 請求
4. 有新的行程被建立

??? quiz "看解析"
    **C**。正在跑的行程去等 I/O（時機 1），CPU 空出來，一定要選人。A（時機 3）和 B（時機 2）在非搶先下都不換人，目前的行程繼續跑；D 的新行程只是進 ready queue 排隊。搶先式才會在 A、B 這種時候把 CPU 拿走。

</div>

#### 五種演算法怎麼選、各有什麼問題？

| 演算法 | 會搶嗎（preemptive） | 每次選誰 | 好處 | 問題 |
|---|---|---|---|---|
| FCFS | 不會 | 最早到的 | 簡單 | **convoy effect**：一個長的卡在前面，後面一群短的都要等 |
| SJF | 不會 | burst 最短的 | 不搶的演算法裡平均等待最短 | 要預先知道 burst；長的可能一直輪不到（starvation） |
| SRTF（會搶的 SJF） | 會 | **剩餘時間**最短的；新來的比較短就搶走 CPU | 所有演算法裡平均等待最短 | context switch 多；starvation |
| Priority | 兩種都有 | priority 最高的（通常數字小） | 照重要性排 | starvation，用 **aging**（等越久 priority 越高）解決 |
| Round Robin | 會 | 輪流，每人最多一個 quantum | response time 好、公平 | quantum 太大就變 FCFS；太小 context switch 太多 |

#### 表裡的三個問題，用例子看

**convoy effect（FCFS）**：P1 要 24、P2 和 P3 各要 3，依序在時間 0 到達。FCFS 的等待是 0、24、27，平均 17；先做短的（P2、P3、P1），等待是 0、3、6，平均 3。一個長的排在前面，後面一串短的全被卡住，像一台慢車後面跟著一長串車。

**starvation 和 aging（Priority）**：只要一直有高 priority 的行程進來，低 priority 的就永遠輪不到，這叫 **starvation**（餓死）。**aging** 的做法是「等越久，priority 越高」：例如 priority 從 0（最高）到 127（最低），每等 1 秒就把數字減 1，最低的 127 最多等 127 秒也會升到 0，一定輪得到。讓 priority 隨著時間改變，調整改變的速度還能變出別的演算法，這就是下面的 [100 Q1](#ex-100-q1)。

**SJF 要知道 burst：用過去預測下一次**。真正執行前不知道下一次 CPU burst 多長，常用**指數平均（exponential average）**來預測：

$$\tau_{n+1}=\alpha\,t_n+(1-\alpha)\,\tau_n$$

- $t_n$：第 n 次**實際**的 burst；$\tau_n$：第 n 次的**預測**；$\alpha$ 介於 0 和 1，常用 $\frac12$。
- 意思：新的預測 ＝「剛剛實際的」和「之前預測的」加權平均。$\alpha=1$ 只看最近一次；$\alpha=0$ 永遠不更新。
- 例：$\tau_0=10$、$\alpha=\frac12$，實際的 burst 依序是 $t_0=6$、$t_1=4$、$t_2=6$：
    - $\tau_1=\frac12\times6+\frac12\times10=8$
    - $\tau_2=\frac12\times4+\frac12\times8=6$
    - $\tau_3=\frac12\times6+\frac12\times6=6$

<div data-qid="u1-2-exp" markdown="1">

**觀念題 13.** 用指數平均預測 CPU burst，$\alpha=\frac12$、$\tau_0=8$，實際的 burst 依序是 4、12、6。$\tau_1$、$\tau_2$、$\tau_3$ 各是多少？如果 $\alpha=1$，$\tau_3$ 是多少？

??? quiz "看答案"
    - $\tau_1=\frac12\times4+\frac12\times8=$ **6**
    - $\tau_2=\frac12\times12+\frac12\times6=$ **9**
    - $\tau_3=\frac12\times6+\frac12\times9=$ **7.5**

    $\alpha=1$ 時只看最近一次的實際值：$\tau_3=t_2=$ **6**。

</div>

#### priority 隨時間改變：調兩個速率變出別的演算法（100 Q1）

上面的 aging 只讓等待中的行程 priority 慢慢升高。100 Q1 把這個想法一般化：等待中和執行中的行程，priority 各用一個速率改變；調整這兩個速率，同一個 priority 排程器就會表現得像別的演算法。

<div id="ex-100-q1"></div>

!!! example "100 Q1（10%）"
    <div class="en-q" markdown="1">

    **[Process Scheduling 10%]**

    1\. Consider a preemptive priority scheduling algorithm based on dynamically changing priorities. Larger priority numbers imply higher priority. When a process is waiting for the CPU (in the ready queue, but not running), its priority changes at a rate A; when it is running, its priority changes at a rate B. All processes are given a priority of 0 when they enter the ready queue. The parameters A and B can be set to give many different scheduling algorithms.

    (a) What is the algorithm that results from A < B < 0? (5%)

    (b) What is the algorithm that results from B > A > 0? (5%)

    </div>

    **這題在問什麼**　一種會搶先（preemptive）的 priority 排程，priority 不是固定的，會隨著時間改變（dynamically changing priorities）。規則有四條：

    - priority 數字**越大越優先**（larger priority numbers imply higher priority），跟 113 Q6a 那種「數字小的優先」相反。
    - 在 ready queue 裡等 CPU 的時候，priority 每單位時間改變 A；正在 CPU 上跑的時候，每單位時間改變 B。A、B 是正的，priority 就越來越高；是負的，就越來越低。
    - 每個 process 進入 ready queue 時，priority 都從 0 開始。
    - preemptive：隨時讓 priority 最高的那個跑，有人超過正在跑的，就把 CPU 搶過去。

    (a)、(b) 各給 A、B 的一種大小關係，問這樣的排程**等於**哪一個學過的演算法。各 5 分，要寫演算法的名稱和理由。

    **怎麼解**　看兩件事：

    1. **新來的搶不搶得到**：新來的從 0 開始。其他人的 priority 都比 0 高，新來的就排最後；都比 0 低，新來的一進來就搶走 CPU。
    2. **正在跑的會不會被等待中的超過**：比較 A 和 B，看「跑的」和「等的」誰的 priority 變得比較快。

    **詳解**

    **(a) A < B < 0：LIFO（last-in, first-out，最後來的先跑）**

    1. A、B 都是負的，每個人的 priority 都一直往下掉，只有剛進來的是 0，所以**新來的 priority 最高，一進來就搶走 CPU**。
    2. 正在跑的往下掉得比較慢（B 比 A 接近 0），等待中的追不上它，**只有更新來的 process 能搶走 CPU**。
    3. 跑的做完之後，等待中的人裡面越晚來的，掉的時間越短、priority 越高，所以換**剩下的人裡最晚來的**。

    每次都是最晚來的先跑，就是 LIFO（像 stack）。

    **(b) B > A > 0：FCFS（first-come, first-served）**

    1. A、B 都是正的，每個人的 priority 都一直往上升，新來的從 0 開始，比已經在系統裡的都低，**搶不到 CPU**。
    2. 正在跑的往上升得比較快（B > A），等待中的永遠追不上，**跑的會一直跑到做完**。
    3. 跑的做完之後，等待中的人裡面越早來的，升了越久、priority 越高，所以換**最早來的**。

    照到達順序、一個做完才換下一個，就是 FCFS。

    用一個例子跑一次：P1、P2、P3 在時間 0、1、2 到達，burst 3、2、2。表裡是每個時間點做決定之前的 priority，「—」是還沒到。

    (a) A＝−2、B＝−1：

    | 時間 | P1 | P2 | P3 | 誰跑 |
    |---|---|---|---|---|
    | 0 | 0 | — | — | P1 |
    | 1 | −1 | **0** | — | P2 |
    | 2 | −3 | −1 | **0** | P3 |
    | 3 | −5 | −3 | −1 | P3 |
    | 4 | −7 | −5 | 做完 | P2 |
    | 5 | −9 | 做完 | 做完 | P1 |
    | 6 | −10 | 做完 | 做完 | P1 |

    粗體是剛到、priority 0 的 process，它一到就搶走 CPU。執行順序 P1 P2 P3 P3 P2 P1 P1：最晚到的 P3 最先做完，最早到的 P1 最後做完。

    (b) A＝1、B＝2：

    | 時間 | P1 | P2 | P3 | 誰跑 |
    |---|---|---|---|---|
    | 0 | 0 | — | — | P1 |
    | 1 | 2 | 0 | — | P1 |
    | 2 | 4 | 1 | 0 | P1 |
    | 3 | 做完 | 2 | 1 | P2 |
    | 4 | 做完 | 4 | 2 | P2 |
    | 5 | 做完 | 做完 | 3 | P3 |
    | 6 | 做完 | 做完 | 5 | P3 |

    執行順序 P1 P1 P1 P2 P2 P3 P3：照到達順序，一個做完才換下一個。

<div class="vq" data-qid="v-100-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q1.** 同樣是動態 priority 的排程模型，改問 starvation 和 aging。

<div class="en-q" markdown="1">

Consider the same preemptive priority scheduling algorithm based on dynamically changing priorities: larger priority numbers imply higher priority, the priority changes at a rate A while a process is waiting in the ready queue and at a rate B while it is running, and all processes are given a priority of 0 when they enter the ready queue.

(a) What is aging?

(b) When ${A\lt B\lt0}$ (the algorithm becomes LIFO), can a process starve? Why?

(c) What condition on A makes the algorithm use aging, so that no process starves?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　starvation 是有 process 一直被插隊、永遠輪不到。看等待中的 process，priority 隨時間是變大還是變小。

    **詳解**　(a) aging：process 在 ready queue 等得越久，priority 越高，避免永遠輪不到（starvation）。

    (b) 會。${A\lt B\lt0}$ 時，新進來的 process priority 是 0，比所有等了一陣子的（priority 一直往下掉）都高，最新來的一直先跑。只要一直有新 process 進來，早來的可能永遠跑不到。

    (c) ${A\gt0}$：等待中的 process priority 隨時間一直變大、沒有上限，新進來的從 0 開始追不上，所以等最久的遲早會變成最高、輪到它跑。這就是 aging。

    **答案**：(b) 會 starvation；(c) A > 0（等待時 priority 一直增加，就是 aging）。

</div>

#### real-time 系統：搶先式 priority 排程夠不夠？（107 Q7(8)）

**real-time 系統**的工作有期限（deadline）。**soft real-time** 只保證重要的工作比較先做，偶爾超過期限還可以接受（例如影音串流掉幾格）；**hard real-time** 一定要在期限內做完，晚了就算失敗（例如煞車、飛航控制，[6.1](#u6-1) 的 safety-critical system）。不管哪一種，排程器都要是 **preemptive、priority-based**：重要的工作一變成 ready，就馬上把 CPU 搶過來。問題是：只有這樣，夠不夠 hard real-time 用？

<div id="ex-107-q7-8"></div>

!!! example "107 Q7(8)（1%）"
    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (8) A hard real-time OS can be implemented by preemptive, priority-based scheduling. (1%)

    </div>

    **這題在問什麼**　107 Q7 是 10 小題是非，每題 1 分，標 O（對）或 X（錯）就好，各小題互不相關。(1)～(5) 是資料結構（在[資結 7.1](ds.html#ex-107-q7)），(10) 問 cache 的寫入策略，在 [5.5](#ex-107-q7-10)；OS 的 (6)、(7)、(9) 分別在 [1.1 的 thread](#ex-107-q7-6)、[1.1 的 PCB](#ex-107-q7-7)、[3.2](#ex-104-q8-2)。(8) 說：hard real-time 的作業系統，可以用 preemptive、priority-based 的排程做出來（can be implemented by），問對不對。

    **怎麼解**　分清楚「需要」和「足夠」：preemptive、priority-based 的排程是 real-time 系統**一定要有**的，但它只保證重要的工作先做，不保證每個工作都趕上期限。hard real-time 要的是後者。

    **詳解**　答案是 **X**。恐龍書的說法：providing a preemptive, priority-based scheduler only guarantees **soft** real-time functionality。重要的工作一進來就能搶到 CPU，但很多工作同時要趕期限時，還是可能有工作來不及。hard real-time 必須**保證**每個工作都在期限內做完，還要再加上：

    - **admission control**：工作進來時先說清楚多久做一次、每次跑多久、期限是什麼，排程器算過「全部都趕得上」才接受，否則拒絕。
    - **事先算得出來會趕上的排程方法**，例如 rate-monotonic（週期越短 priority 越高）、EDF（earliest deadline first，期限越早越先做），搭配 CPU 使用率的上限檢查。

    只有 preemptive、priority-based 的排程，做出來的是 soft real-time，不是 hard real-time。

<div class="vq mcq" data-ans="1" data-qid="v-107-q7-8" markdown="1">

**變化題 107 Q7(8).** 同樣是即時系統排程的是非題，改問 rate-monotonic scheduling。

<div class="en-q" markdown="1">

True or false: Rate-monotonic scheduling assigns a higher priority to a periodic task with a shorter period.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　rate-monotonic 的 rate 就是「多久要做一次」：period 越短，做得越頻繁，rate 越高。

    **詳解**　rate-monotonic 用靜態 priority：period 越短 priority 越高，CPU 用搶先的方式分給 priority 最高的工作。它在靜態 priority 的方法裡是最好的，但不保證 CPU 用到 100% 也排得下；EDF（earliest deadline first）是動態 priority，截止時間越近越優先。

    **答案**：O（True）。

</div>

#### multilevel feedback queue：用例子跑一次

好幾個 queue，越上面 priority 越高、quantum 越小。恐龍書的例子是三層：

| queue | 規則 |
|---|---|
| Q0（最高） | quantum 8 ms |
| Q1 | quantum 16 ms，Q0 空了才跑 |
| Q2（最低） | FCFS，Q0、Q1 都空了才跑 |

- 新行程先進 **Q0**。8 ms 內做完就離開；做不完就**降到 Q1**。
- 在 Q1 拿到 16 ms，還做不完就**降到 Q2**，在那裡照 FCFS 跑完。
- 上面的 queue 有人時，下面的不能跑；跑到一半上面來了新行程，就被搶走。
- 為了不讓下面的餓死，等太久的可以**升級**到上面的 queue（aging）。

**效果**：互動型的行程（常常等 I/O、每次 burst 很短）在 Q0 就做完，一直留在高 priority，回應很快；計算型的（burst 很長）自動沉到下面，用 FCFS 慢慢做。

一個 MLFQ 由五件事決定：幾個 queue、每個 queue 用什麼演算法、什麼時候升級、什麼時候降級、新行程進哪一個 queue。

<div data-qid="u1-2-mlfq" markdown="1">

**觀念題 14.** 在上面三層的 MLFQ 裡，只有一個 burst 30 ms 的行程 A（中間沒有別的行程）。A 在 Q0、Q1、Q2 各跑了幾 ms？另一個 burst 5 ms 的行程 B 呢？

??? quiz "看答案"
    - **A**：Q0 跑滿 8 ms 沒做完 → 降到 Q1，跑滿 16 ms 還沒做完 → 降到 Q2，剩 $30-8-16=6$ ms 在 Q2 用 FCFS 跑完。所以是 **8、16、6**。
    - **B**：5 ms ＜ 8 ms，在 **Q0 就做完**，不會降級。

    這就是 MLFQ 的效果：短的留在上面很快做完，長的往下沉。

</div>

#### Round Robin 的兩個細節

- **quantum 怎麼選**：太大就變成 FCFS（每個人都在一個 quantum 內做完）；太小則 context switch 佔太多時間（[觀念題 3](#q-u1-1-cs)）。恐龍書的經驗法則：大約 80% 的 CPU burst 要比 quantum 短。
- **同一時刻「新來的」和「被切下來的」誰先排**：題目沒說時，常見的約定是**新來的先進 queue**，被切下來的排在它後面（本教材的動畫和練習都用這個約定）。考試時把你的假設寫出來，閱卷就不會誤會。

#### 有到達時間時：搶先和不搶先差在哪？

P1、P2、P3、P4 的到達時間 0、1、2、3，burst 8、4、9、5。

**SRTF（會搶）**：

| 時間 | 發生什麼事 | 執行 |
|---|---|---|
| 0 | 只有 P1 | P1 |
| 1 | P2 到，剩 4 ＜ P1 剩 7 → **搶走** | P2 |
| 2、3 | P3（9）、P4（5）到，都比 P2 剩的長 | P2 |
| 5 | P2 做完；剩 P1 7、P3 9、P4 5，挑 P4 | P4 |
| 10 | P4 做完；P1 7 ＜ P3 9 | P1 |
| 17 | P1 做完 | P3（到 26） |

等待 ＝ 完成 − 到達 − burst：P1 $17-0-8=9$、P2 $5-1-4=0$、P3 $26-2-9=15$、P4 $10-3-5=2$，平均 $\frac{26}4=$ **6.5**。

**SJF（不搶）**：P1 先跑到 8 不能被搶；之後 P2（4）、P4（5）、P3（9）。等待 P1 0、P2 $8-1=7$、P4 $12-3=9$、P3 $17-2=15$，平均 $\frac{31}4=7.75$。會搶的 SRTF 比較短。

<div class="viz" data-viz="sched" data-procs="P1 0 8, P2 1 4, P3 2 9, P4 3 5" data-algo="srtf" data-title="切換成 SJF（不搶）對照"></div>

#### 考古題：五個 process 的四種排程（113 Q6a、101 Q1）

下面兩題用的是同一組資料：五個 process 都在時間 0 到達，burst 10、1、2、1、5，priority 3、1、3、4、2（數字小的優先）。113 Q6a 問 RR、SJF、priority 三種的平均等待時間；[101 Q1](#ex-101-q1) 多了 FCFS，還要畫 Gantt chart、算每個 process 的 turnaround time。先做 113 Q6a，101 Q1 的數字大多可以沿用。

<div id="ex-113-q6a"></div>

!!! example "113 Q6a（6%）"
    <div class="en-q" markdown="1">

    6\. (a) (6%) Given five processes arriving at time 0, processes P1, P2, P3, P4, and P5 have burst times of 10, 1, 2, 1, and 5 and are assigned with priority of 3, 1, 3, 4, and 2, respectively. A smaller priority number indicates a higher priority. Calculate the average waiting time of processes using the round-robin (with quantum = 1), the shortest job first, and the non-preemptive priority scheduling schemes.

    <div class="dim" markdown="1">

    (b) (4%) Suppose that the memory access time is 150 nanoseconds and the average page fault time is 60,000 nanoseconds. What is the expected page fault rate to keep the effective access time for demand paging lower than 175 nanoseconds?

    </div>

    [Note] *You need to list the calculation in your answer; otherwise, no points will be awarded.*

    </div>

    **這題在問什麼**　五個 process 都在時間 0 到達（arriving at time 0），burst time（要跑多久）是 10、1、2、1、5，priority 是 3、1、3、4、2（respectively：依序對應 P1 到 P5）；priority 數字越小越優先（A smaller priority number indicates a higher priority）。要算三種排程的**平均等待時間**（average waiting time）：

    - round-robin，quantum ＝ 1：每次最多跑 1 個單位就換下一個。
    - shortest job first（SJF）：burst 短的先跑，不搶先。
    - non-preemptive priority：priority 高的先跑，不搶先。

    最後的 [Note] 說要列出計算過程，否則不給分。它寫在 (b) 後面，但 (a) 也要列出 Gantt chart 和算式。淡色的 (b) 在 [4.2](#ex-113-q6b)。

    **怎麼解**

    1. 都在時間 0 到達，不搶先的排程「等待時間 ＝ 開始時間」，排好順序就能算。
    2. 同時符合條件（burst 一樣、priority 一樣）時照編號，也就是 FCFS（恐龍書的規則）。
    3. RR 先寫出每一輪誰跑，找出每個 process 的完成時間；到達都是 0，等待 ＝ 完成 − burst。

    **詳解**　**題目條件**：都在時間 0 到達，所以**等待時間 ＝ 開始時間**（不搶先時）；同時符合條件時照編號。

    **SJF（3.2）**：照 burst 由短到長 P2(1)、P4(1)、P3(2)、P5(5)、P1(10)。

    | | P2 | P4 | P3 | P5 | P1 |
    |---|---|---|---|---|---|
    | 開始 | 0 | 1 | 2 | 4 | 9 |

    平均等待 $=\frac{0+1+2+4+9}{5}=\frac{16}{5}=3.2$。

    **Non-preemptive priority（8.2）**：數字小的先 P2(1)、P5(2)、P1(3)、P3(3)、P4(4)。P1、P3 同為 3，照編號 P1 先。

    | | P2 | P5 | P1 | P3 | P4 |
    |---|---|---|---|---|---|
    | 時間 | 0–1 | 1–6 | 6–16 | 16–18 | 18–19 |

    等待（＝開始時間）$0+1+6+16+18=41$，平均 $\frac{41}{5}=8.2$。

    **RR，q＝1（5.4）**：佇列初始順序 P1–P5。RR 的 Gantt chart 最容易算錯，把每一輪寫成一列：
    `P1 P2 P3 P4 P5 | P1 P3 P5 | P1 P5 | P1 P5 | P1 P5 | P1 P1 P1 P1 P1`

    加上時間（每格 1）：

    | 時間 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14–19 |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | 執行 | P1 | **P2** | P3 | **P4** | P5 | P1 | **P3** | P5 | P1 | P5 | P1 | P5 | P1 | **P5** | P1 ×5 |

    粗體是該行程最後一次跑，下一格的時間就是它的完成時間：P2＝2、P4＝4、P3＝7、P5＝14、P1＝19。等待 ＝ 完成 − burst：9、1、5、3、9，平均 $\frac{27}{5}=5.4$。

<div class="vq" data-qid="v-113-q6a" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q6a.** 同樣算平均等待時間，這次 process 不是同時到達，要比較搶先和不搶先的 SJF。另外 [1.6 考古變化 4](#q-u1-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Four processes arrive as follows.

| Process | Arrival time | Burst time |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 9 |
| P4 | 3 | 5 |

Calculate the average waiting time using (a) preemptive SJF (shortest-remaining-time-first) and (b) non-preemptive SJF.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　有到達時間時，每有新 process 到達就要重新比較：搶先的比「剩下的時間」，不搶先的要等目前這個跑完才挑。等待時間 ＝ 完成時間 − 到達時間 − burst。

    **詳解**　(a) 搶先 SJF：

    - 0–1：只有 P1。
    - 時間 1：P2 到達，4 比 P1 剩下的 7 短，P2 搶走 CPU，1–5 跑 P2。
    - 時間 5：剩 P1（7）、P3（9）、P4（5），P4 最短，5–10 跑 P4。
    - 10–17 跑 P1，17–26 跑 P3。

    等待時間：P1 ${17-0-8=9}$、P2 ${5-1-4=0}$、P3 ${26-2-9=15}$、P4 ${10-3-5=2}$，平均 ${26/4=6.5}$。

    (b) 不搶先 SJF：時間 0 只有 P1，跑完 0–8；之後 P2（4）8–12、P4（5）12–17、P3（9）17–26。等待時間 P1 0、P2 7、P3 15、P4 9，平均 ${31/4=7.75}$。

    **答案**：(a) 6.5；(b) 7.75。

</div>

<div class="viz" data-viz="sched" data-procs="P1 0 10 3, P2 0 1 1, P3 0 2 3, P4 0 1 4, P5 0 5 2" data-algo="rr" data-q="1" data-title="113 Q6a、101 Q1：切換成 FCFS、SJF、Priority 對照答案"></div>

<div id="ex-101-q1"></div>

!!! example "101 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. Let us consider a set of processes as follows, where they have arrived in the order of P1, P2, P3, P4, and P5 all at time 0:

    | Process | Burst time | Priority |
    |---|---|---|
    | P1 | 10 | 3 |
    | P2 | 1 | 1 |
    | P3 | 2 | 3 |
    | P4 | 1 | 4 |
    | P5 | 5 | 2 |

    (a) (4%) Please draw four Gantt charts to show the execution of all processes based on the following scheduling algorithms: First-come first-served (FCFS), round robin (RR with quantum = 1), shortest job first (SJF), and non-preemptive priority (where a smaller priority number indicates a higher priority).

    (b) (4%) Calculate the turnaround time of each process in the four scheduling algorithms.

    (c) (2%) Which of the algorithms results in the minimum average waiting time? Note that you should give your calculation.

    </div>

    **這題在問什麼**　跟上一題 [113 Q6a](#ex-113-q6a) 是同一組資料：五個 process 都在時間 0 到達，到達的順序是 P1、P2、P3、P4、P5（in the order of），burst time 和 priority 在表裡，priority 數字小的優先。這題問得更完整，分三小題：

    - (a) 4 分：畫四張 Gantt chart（在時間軸上標出每一段是誰在跑）：FCFS、RR（quantum＝1）、SJF、non-preemptive priority。
    - (b) 4 分：四種演算法下，**每個** process 的 turnaround time（從到達到完成；大家都在時間 0 到達，turnaround 就是完成時間）。
    - (c) 2 分：哪一種的平均等待時間（average waiting time）最小，要附上計算（Note that you should give your calculation）。

    **怎麼解**

    1. 排順序：FCFS 照到達順序；SJF 照 burst 由短到長；priority 照數字由小到大；RR 每人每次跑 1 個單位，輪流。條件一樣時照到達順序（題目說了 P1 到 P5 的順序）。
    2. 畫 Gantt chart，讀出每個 process 的完成時間，就是 (b) 的 turnaround time。
    3. 等待時間 ＝ turnaround − burst，四種各算平均，比大小。

    **詳解**

    **(a) 四張 Gantt chart**（每格上面是誰在跑，下面是時間）

    **FCFS**：照到達順序。

    | P1 | P2 | P3 | P4 | P5 |
    |---|---|---|---|---|
    | 0–10 | 10–11 | 11–13 | 13–14 | 14–19 |

    **SJF**：burst 由短到長，P2、P4 都是 1，照到達順序 P2 先。

    | P2 | P4 | P3 | P5 | P1 |
    |---|---|---|---|---|
    | 0–1 | 1–2 | 2–4 | 4–9 | 9–19 |

    **Non-preemptive priority**：數字小的先，P1、P3 都是 3，照到達順序 P1 先。

    | P2 | P5 | P1 | P3 | P4 |
    |---|---|---|---|---|
    | 0–1 | 1–6 | 6–16 | 16–18 | 18–19 |

    **RR（q＝1）**：跟 113 Q6a 一樣，把每一輪寫成一段：
    `P1 P2 P3 P4 P5 | P1 P3 P5 | P1 P5 | P1 P5 | P1 P5 | P1 P1 P1 P1 P1`
    每格 1 個時間單位，從 0 排到 19（逐格的時間表在 [113 Q6a](#ex-113-q6a)）。

    **(b) 每個 process 的 turnaround time**（＝完成時間）

    | | P1 | P2 | P3 | P4 | P5 |
    |---|---|---|---|---|---|
    | FCFS | 10 | 11 | 13 | 14 | 19 |
    | RR | 19 | 2 | 7 | 4 | 14 |
    | SJF | 19 | 1 | 4 | 2 | 9 |
    | Priority | 16 | 1 | 18 | 19 | 6 |

    **(c) 平均等待時間**：等待 ＝ turnaround − burst，burst 依序是 10、1、2、1、5。

    - FCFS：$\frac{0+10+11+13+14}{5}=\frac{48}{5}=9.6$
    - RR：$\frac{9+1+5+3+9}{5}=\frac{27}{5}=5.4$
    - SJF：$\frac{9+0+2+1+4}{5}=\frac{16}{5}=3.2$
    - Priority：$\frac{6+0+16+18+1}{5}=\frac{41}{5}=8.2$

    **SJF 最小（3.2）**。

<div class="vq" data-qid="v-101-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q1.** 同樣是畫 Gantt chart、算 turnaround time，換成 quantum 2 的 RR 和 FCFS 比較。

<div class="en-q" markdown="1">

Four processes arrive at time 0 in the order P1, P2, P3, P4, with burst times 6, 3, 1, and 7.

(a) Draw the Gantt chart for round robin (RR) with quantum = 2.

(b) Calculate the turnaround time of each process under RR (quantum = 2) and under FCFS.

(c) Which algorithm results in the smaller average turnaround time?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　RR：照順序每個跑 2 個單位，沒跑完的排到隊伍最後面。全部在時間 0 到達，turnaround time 就是完成時間。

    **詳解**　(a) RR（quantum 2）：

    | 時間 | 0–2 | 2–4 | 4–5 | 5–7 | 7–9 | 9–10 | 10–12 | 12–14 | 14–17 |
    |---|---|---|---|---|---|---|---|---|---|
    | 跑誰 | P1 | P2 | P3 | P4 | P1 | P2 | P4 | P1 | P4 |

    (b) RR：P1 14、P2 10、P3 5、P4 17，平均 ${46/4=11.5}$。FCFS：P1 6、P2 9、P3 10、P4 17，平均 ${42/4=10.5}$。

    (c) FCFS 比較小。RR 讓工作輪流，每個工作被切成好幾段，大家都拖到比較晚才做完；RR 的好處在 response time，不在 turnaround time。

    **答案**：(b) RR 平均 11.5、FCFS 平均 10.5；(c) FCFS。

</div>

### 1.3 fork、wait、thread、pipe：程式會印出什麼 {#u1-fork}

106、110 年各有一題 10% 的「這支 C 程式印出什麼」（[106 Q1](#ex-106-q1)、[110 Q1](#ex-110-q1)），考的是行程（process）和執行緒（thread）的系統呼叫。只要記住四條規則，就能一行一行追出答案。

#### 規則 1：fork 之後變成兩份，各改各的

`fork()` 會複製出一個**子行程**，連記憶體一起整份複製。之後兩個行程都從 fork 的**下一行**繼續跑，變數各有一份，改自己的不會影響對方。

像影印一份作業：之後在影印本上寫字，原本那份不會變。（實作上用 copy-on-write 省時間，見 [4.3](#u4-3)，但結果跟整份複製一樣。）

**怎麼知道自己是誰**：看 fork 的回傳值。

| 回傳值 | 代表 | 程式通常寫 |
|---|---|---|
| ＞ 0（子行程的 pid） | 我是父行程 | `if (pid > 0)` |
| 0 | 我是子行程 | `else if (pid == 0)` |
| −1 | fork 失敗 | `else` |

```c
int x = 1;
if (fork() == 0) {            /* 子行程 */
    x++;                      /* 改的是自己那份 */
    printf("child %d\n", x);
} else {                      /* 父行程 */
    wait(NULL);
    printf("parent %d\n", x); /* 還是 1 */
}
```

印出 `child 2`、`parent 1`。

#### 規則 2：wait 決定誰先印

沒有 wait 時，父子誰先跑不一定，輸出順序就不固定。考題會用 `waitpid(-1, &status, 0)` 讓順序固定：父行程停在這一行，等**任何一個**子行程結束才往下走。

所以**被等的一定先印完**。畫一棵行程樹，從最底下的行程開始往上印。

#### 規則 3：thread 共用記憶體，行程不共用

`pthread_create` 開的 thread 在**同一個行程裡**，跟 main 共用變數。把 `&value` 傳給 thread，thread 改 `*param`，改到的就是 main 的 value。`pthread_join` 是等 thread 做完。

| | fork（行程） | pthread_create（執行緒） |
|---|---|---|
| 記憶體 | 各自一份，改了對方看不到 | 共用，改了對方看得到 |
| 等它結束 | `wait`／`waitpid` | `pthread_join` |

#### 規則 4：pipe、dup、exec 把輸出接到別的行程

這三個函式都在改同一張表：**檔案描述子表**。先把這張表搞懂，後面就只是在表上改格子。

**檔案描述子表（file descriptor table）**：每個行程都有一張表，號碼是 0、1、2、3……，每一格指向一個打開的東西（檔案、螢幕、鍵盤、pipe 的一端）。程式讀寫時只講號碼，不管它實際接到哪裡：

| 號碼 | 一開始接到 | 誰用這一格 |
|---|---|---|
| 0 | 鍵盤（標準輸入 stdin） | `scanf`、`getchar` 讀這一格 |
| 1 | 螢幕（標準輸出 stdout） | `printf`、`puts` 寫這一格 |
| 2 | 螢幕（標準錯誤 stderr） | `fprintf(stderr, ...)` 寫這一格 |

**最重要的規則**：`open`、`pipe`、`dup` 要新號碼時，一律拿**目前最小的空號碼**。例如 0、1、2 都在用時，`open` 拿到 3；先 `close(1)` 再 `open`，就拿到 1。（我實際跑過：兩次 open 拿到 3、4；close(1) 之後再 open 拿到 1。）

<div data-qid="u1-fork-fd" markdown="1">

**觀念題 15.** 一個行程剛開始只有 0、1、2。依序執行 `a = open("x.txt", ...)`、`b = open("y.txt", ...)`、`close(0)`、`c = open("z.txt", ...)`。a、b、c 各是幾號？之後 `scanf` 會從哪裡讀？

??? quiz "看答案"
    - **a ＝ 3**、**b ＝ 4**：0、1、2 都在用，依序拿 3、4。
    - **c ＝ 0**：`close(0)` 之後，0 是最小的空號碼。
    - **scanf 讀 z.txt**：scanf 永遠讀 0 號，0 號現在接到 z.txt，所以它讀的是檔案內容，不是鍵盤。這就是 shell「輸入重新導向」（`< z.txt`）的原理。

</div>

#### pipe：kernel 裡的一條單向管子

`pipe(fd)` 在 kernel 裡開一段緩衝區，並在描述子表裡佔兩格：**`fd[0]` 是讀端、`fd[1]` 是寫端**（記法：0 對應 stdin 讀、1 對應 stdout 寫）。從寫端寫進去的資料，照順序（先進先出）從讀端讀出來。

| 情況 | `read(fd[0], ...)` 會怎樣 |
|---|---|
| 管子裡有資料 | 讀走資料，回傳讀到幾個 byte |
| 管子是空的，但還有人開著寫端 | **等**（block），直到有人寫進來 |
| 管子是空的，而且**所有**寫端都關了 | 回傳 **0**，代表 EOF（不會再有資料了） |

- pipe 是**單向**的：要雙向溝通就開兩條。
- 這種 pipe（ordinary pipe）沒有名字，只有建立它的行程和它 fork 出來的子孫拿得到（描述子表是 fork 複製過去的）。用 `mkfifo` 建的 **named pipe（FIFO）** 有名字、像檔案一樣，沒有親屬關係的行程也能用，行程結束後它還在。

#### fork 之後，為什麼要關掉用不到的那一端

fork 會把描述子表整張複製給子行程，所以 fork 之後**父子兩邊都同時拿著讀端和寫端**。通常一邊只寫、一邊只讀，就把用不到的那一端關掉：

- 寫的一方：`close(fd[0])`
- 讀的一方：`close(fd[1])`

**不關會怎樣**：讀的一方要等到「**所有**寫端都關了」才會讀到 EOF。如果讀的一方自己還開著一個寫端，管子永遠不算「沒人寫了」，它讀完資料之後會一直等下去，程式卡住。（我實際跑過：讀的一方忘了關自己的寫端，read 等了 2 秒還沒回來；關掉之後，讀完 3 個 byte 馬上拿到 0。）

<div data-qid="u1-fork-pipe" markdown="1">

<div markdown="1">

**觀念題 16.** 父行程寫、子行程讀。下面的子行程忘了 `close(fd[1])`，會發生什麼事？

```c
int fd[2];
pipe(fd);
if (fork() == 0) { /* 子行程：讀 */
    char c;
    while (read(fd[0], &c, 1) > 0)
        putchar(c);
    printf("done\n");
} else {           /* 父行程：寫 */
    close(fd[0]);
    write(fd[1], "hi\n", 3);
    close(fd[1]);
    wait(NULL);
}
```

</div>

??? quiz "看答案"
    **子行程印出 `hi` 之後就卡住，永遠印不到 `done`；父行程停在 `wait` 等它，整個程式不會結束。**

    父行程已經關了它的寫端，但子行程自己還開著一個寫端（fork 複製來的），所以「所有寫端都關了」一直不成立，`read` 讀完 `hi\n` 之後不會回傳 0，而是一直等。修正：子行程一開始就 `close(fd[1])`。這支程式我實際跑過，結果就是印出 hi 後停住。

</div>

#### dup：讓另一個號碼也指到同一個地方

`dup(old)` 找**最小的空號碼**，讓它也指向 `old` 指的那個東西，回傳新號碼。常見的三行：

```c
close(1);      /* 1 空出來 */
dup(fd[1]);    /* 拿最小的空號：1 */
close(fd[1]);  /* 舊號碼用不到了 */
```

- `close(1)`：1 空出來，而且是最小的空號碼（0 還在用）。
- `dup(fd[1])`：拿到 1，1 現在也指向 pipe 的寫端。
- `close(fd[1])`：原本那個號碼用不到了就關掉；pipe 的寫端還有 1 這個號碼開著，不會被關掉。

之後 `printf` 寫 1 號，資料就進了 pipe，不會出現在螢幕上。`dup2(fd[1], 1)` 是一次做完前兩行的寫法：先把 1 關掉，再讓 1 指向 `fd[1]` 指的東西。

**[110 Q1](#ex-110-q1) 子行程的描述子表**（fork 之後，pipe 的讀端是 3、寫端是 4）。子行程依序執行：

1. fork 之後（還沒動）
2. `close(fd[0])`
3. `close(1)`
4. `dup(fd[1])`
5. `close(fd[1])`

| 步驟 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 1 | 鍵盤 | 螢幕 | 螢幕 | 讀端 | 寫端 |
| 2 | 鍵盤 | 螢幕 | 螢幕 | － | 寫端 |
| 3 | 鍵盤 | － | 螢幕 | － | 寫端 |
| 4 | 鍵盤 | **寫端** | 螢幕 | － | 寫端 |
| 5 | 鍵盤 | **寫端** | 螢幕 | － | － |

（「讀端」「寫端」是 pipe 的兩端；「－」是空著的號碼。）

`close(1)` 之後空號碼有 1 和 3，最小的是 1，所以 dup 拿到 1。父行程對稱地把 0 號換成 pipe 的讀端，所以它的 `scanf` 讀的是 pipe。

#### exec：換掉程式，但打開的檔案留著

`execl(path, arg0, arg1, ..., NULL)` 把**目前這個行程**換成另一個程式：

| 被換掉 | 留下來 |
|---|---|
| text、data、heap、stack（整個記憶體內容） | **PID**（還是同一個行程） |
| 原本程式裡 exec 之後的那幾行 | **描述子表**（打開的檔案、pipe、被 dup 過的 0、1、2） |

- 所以 exec 成功之後**不會回來**，下一行只有 exec 失敗時才會執行。
- 因為描述子表留著，exec 之前把 1 號接到 pipe，新程式（例如 echo）寫標準輸出時，就寫進了 pipe。shell 執行 `ls | wc -l` 就是這樣做的：fork 兩次，一個把 1 號接到 pipe 寫端再 exec `ls`，另一個把 0 號接到讀端再 exec `wc`。
- 參數：`execl("/bin/echo", "echo", "hello", "world!", (char *)0)`，第一個是程式的路徑，第二個開始是新程式看到的 `argv[0]`、`argv[1]`……，最後用 NULL 結尾。名字裡有 `p` 的（`execlp`）會沿著 PATH 找程式；有 `v` 的（`execv`）把參數放在陣列裡。

<div class="mcq" data-ans="4" data-qid="u1-fork-exec" markdown="1">

**觀念題 17.** 子行程先執行 `dup2(f, 1)`（f 是打開的 out.txt），再 `execl("/bin/echo", "echo", "hi", (char *)0)`。下面哪一句**錯誤**？

1. echo 印的 `hi` 會寫進 out.txt，不會出現在螢幕上
2. echo 跑起來之後，它的 PID 跟呼叫 execl 的子行程一樣
3. 如果 execl 成功，它下一行的 `printf` 不會執行
4. exec 會把描述子表重設回 0、1、2 都接螢幕和鍵盤

??? quiz "看解析"
    **D 錯**。exec 換掉的是記憶體裡的程式（text、data、heap、stack），**描述子表會留著**，所以 1 號還是接到 out.txt，A 才會成立。B：exec 不建立新行程，PID 不變。C：成功的 exec 不會回來。這三點我都用程式實際跑過。

</div>

#### wait、zombie、orphan

- **`wait(&status)`**：等**任何一個**子行程結束，回傳它的 PID，結束碼放在 status。**`waitpid(pid, &status, 0)`**：等指定的那一個；pid 寫 −1 就是「任何一個」，跟 wait 一樣。
- **zombie（殭屍行程）**：子行程已經結束，但父行程**還沒呼叫 wait**。它的記憶體已經釋放，但 PID 和結束碼還留在系統裡，等父行程來拿。父行程一 wait，它就真正消失。
- **orphan（孤兒行程）**：父行程**先結束了**，子行程還在跑。UNIX 會讓 init（PID 1，或 systemd 這類負責收養的行程）當它的新父親，init 會定期呼叫 wait，所以孤兒結束後不會一直留成 zombie。

（我實際跑過：子行程結束、父行程還沒 wait 時，它的狀態是 Z（zombie）；父行程 wait 之後拿到結束碼，它就消失了。父行程先結束時，子行程的父親變成 PID 1。）

<div data-qid="u1-fork-zombie" markdown="1">

**觀念題 18.** 父行程 fork 出子行程之後，自己跑一個 10 分鐘的計算迴圈，完全沒有呼叫 wait；子行程 1 秒就結束了。(a) 這 10 分鐘裡子行程是什麼狀態？(b) 如果父行程一直不 wait、又不停地 fork，會有什麼問題？(c) 如果反過來，父行程 1 秒就結束、子行程跑 10 分鐘呢？

??? quiz "看答案"
    - **(a) zombie**：已經結束，但父行程沒有 wait，PID 和結束碼還留在系統裡等它來拿。
    - **(b) PID 被用光**：每個 zombie 都佔著一個 PID 和行程表的一格，一直累積，最後系統沒辦法再建立新行程。
    - **(c) orphan**：父行程先走了，子行程被 init（PID 1）收養；子行程結束時由 init 來 wait，不會留下 zombie。

</div>

#### 考試的步驟

1. **畫行程樹**：每個 fork 分兩支，標 P0、P1、P2……，寫下每個行程自己的變數值。
2. **標出誰等誰**：有 waitpid 的，子行程先印。
3. **thread 改的是同一份，fork 之後改的是自己那份。**
4. **注意 `--v` 和 `v--`**：`printf("%d", --v)` 先減再印；`printf("%d", v--)` 先印再減。

<div id="ex-106-q1"></div>

!!! example "106 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. (10%) What would be the output of the following C program that uses the Pthreads API? (*Note that the line numbers are for reference only.*)

    ```c-ln
    #include <stdio.h>
    #include <stdlib.h>
    #include <unistd.h>
    #include <pthread.h>
    #include <sys/types.h>
    #include <sys/wait.h>

    static void *runner(void *param)
    {
        (* (int*) param)--;
        pthread_exit(0);
    }

    int main(int argc, char **argv)
    {
        int value = 101;
        pid_t pid = fork();
        if (pid > 0) {
            int status;
            waitpid(-1, &status, 0);
            printf("A = %d\n", --value);
        }
        else if (pid == 0) {
            pid_t pid = fork();
            if (pid > 0) {
                int status;
                waitpid(-1, &status, 0);
                printf("B = %d\n", value--);
            }
            else if (pid == 0) {
                pid_t pid = fork();
                pthread_t tid;
                pthread_create(&tid, NULL, runner, &value);
                pthread_join(tid, NULL);
                if (pid > 0) {
                    int status;
                    waitpid(-1, &status, 0);
                    printf("C = %d\n", ++value);
                }
                else {
                    printf("D = %d\n", value++);
                }
            }
            else {
                return 1;
            }
        }
        else {
            return 1;
        }
        return 0;
    }
    ```

    </div>

    **這題在問什麼**　這支用 Pthreads API 的 C 程式會印出什麼（What would be the output）。左邊的行號只是方便對照（for reference only），不是程式的一部分。程式在第 17、24、31 行各 fork 一次，第 33 行建立一個 thread，把傳進去的 value 減 1；要寫出每一行輸出和它們的順序。

    **怎麼解**

    1. 畫行程樹：第 17、24、31 行的 fork，每次都是子行程那一支再往下 fork，所以是一條鏈 P0 → P1 → P2 → P3，共 4 個行程。
    2. 每個行程記自己的 value：fork 時複製一份（都是 101），之後各改各的；thread 跟建立它的行程共用同一份。
    3. 看 waitpid：每個父行程都先等子行程結束才 printf，所以從最底下的 P3 開始印。
    4. 注意 `++`、`--` 在前還是在後：`value--` 先印再減，`--value` 先減再印。

    **詳解**　**行程樹（4 個行程）**：P0 在第 17 行 fork 出 P1；P1 在第 24 行 fork 出 P2；P2 在第 31 行 fork 出 P3。每個行程開始時 value 都是 101（fork 的時候複製過去的）。

    | 行程 | 走到哪 | value 怎麼變 | 印出 |
    |---|---|---|---|
    | P3 | 第 31 行拿到 0 → else | thread 減 1 → 100；`value++` 先印 **100** | D = 100 |
    | P2 | 第 31 行拿到 ＞0 | thread 減 1 → 100；等 P3；`++value` → **101** | C = 101 |
    | P1 | 第 24 行拿到 ＞0 | 沒有 thread 改它，還是 101；等 P2；`value--` 先印 **101** | B = 101 |
    | P0 | 第 17 行拿到 ＞0 | 101；等 P1；`--value` → **100** | A = 100 |

    **順序**：P0 等 P1、P1 等 P2、P2 等 P3，所以從最底下的 P3 開始印：

    ```text
    D = 100
    C = 101
    B = 101
    A = 100
    ```

    **三個陷阱**：

    - 第 31 行的 fork 在 `pthread_create` **之前**，所以 P2 和 P3 都會各開一個 thread，各自把**自己的** value 從 101 減成 100。
    - P1 和 P0 從頭到尾沒有 thread 改它們的 value，還是 101。
    - `value--` 印的是減之前的值（B 印 101），`++value` 印的是加之後的值（C 印 101）。

<div class="vq" data-qid="v-106-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 106 Q1.** 同樣是 fork 加上 Pthreads，看 thread 改的變數，哪個 process 看得到。另外 [1.6 考古變化 5](#q-u1-exam-5) 也改自這題。

<div class="en-q" markdown="1">

What would be the output of the following C program that uses the Pthreads API?

```c-ln
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <pthread.h>
#include <sys/types.h>
#include <sys/wait.h>

int value = 5;

static void *runner(void *param)
{
    value += 10;
    pthread_exit(0);
}

int main(void)
{
    pid_t pid = fork();
    if (pid == 0) {
        pthread_t tid;
        pthread_create(&tid, NULL, runner, NULL);
        pthread_join(tid, NULL);
        printf("CHILD: value = %d\n", value);
    }
    else if (pid > 0) {
        wait(NULL);
        printf("PARENT: value = %d\n", value);
    }
    return 0;
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　`fork()` 之後父子是兩個 process，各有一份 `value`；thread 和建立它的 process 共用 `value`。所以子 process 的 thread 改的是子 process 那一份。`wait()` 讓父 process 等子 process 印完才印。

    **詳解**

    - `fork()` 後，子 process 的 `value` 是複製來的 5。子 process 建立 thread，thread 把同一個 process 的 `value` 加 10，變成 15；`pthread_join()` 等 thread 結束，再印出 15。
    - 父 process 的 `value` 是自己的那一份，沒有被改，還是 5；`wait(NULL)` 等子 process 結束後才印。

    **答案**：先印 `CHILD: value = 15`，再印 `PARENT: value = 5`。

</div>

<div id="ex-110-q1"></div>

!!! example "110 Q1（10%）"
    <div class="en-q" markdown="1">

    1\. (10%) What would be the output of the following C program? (*Note that the line numbers are for reference only.*)

    ```c-ln
    #include <stdio.h>
    #include <unistd.h>
    #include <sys/types.h>
    #include <sys/wait.h>
    int main()
    {
        int fd[2];
        pipe(fd);
        pid_t pid = fork();
        if (pid > 0) {
            close(fd[1]);
            close(0);
            dup(fd[0]);
            close(fd[0]);
            int status;
            waitpid(-1, &status, 0);
            char buf[128];
            int n = scanf("%s", buf);
            printf("%d:%s\n", n, buf);
        }
        else if (pid == 0) {
            close(fd[0]);
            close(1);
            dup(fd[1]);
            close(fd[1]);
            execl("/bin/echo", "echo", "hello", "world!", (void*) 0);
        }
        else {
            return 1;
        }
        return 0;
    }
    ```

    </div>

    **這題在問什麼**　這支 C 程式會在螢幕上印出什麼（What would be the output）。左邊的行號只是方便對照（for reference only）。程式用 pipe 接起父子兩個行程：子行程（第 22–26 行）把標準輸出接到 pipe 的寫端，再用 execl 換成 `echo hello world!`；父行程（第 11–19 行）把標準輸入接到 pipe 的讀端，等子行程結束後用 `scanf("%s", buf)` 讀一個字串，再印出 scanf 的回傳值和讀到的字串。

    **怎麼解**

    1. 父、子行程的描述子表分開追：`close(k)` 空出 k 號，`dup` 拿最小的空號碼（上面的表）。
    2. 子行程：第 23、24 行讓 1 號（標準輸出）變成 pipe 的寫端，echo 印的字進了 pipe，不會上螢幕。
    3. 父行程：第 12、13 行讓 0 號（標準輸入）變成 pipe 的讀端，scanf 從 pipe 讀。
    4. `%s` 讀到空白為止；scanf 的回傳值是成功讀到幾個項目。

    **詳解**

    - **子行程（把輸出接進 pipe）**：關掉讀端；`close(1)` 再 `dup(fd[1])`，標準輸出變成 pipe 的寫端；execl 換成 `echo hello world!`，把 `hello world!` 和換行寫進 pipe。這行字**不會出現在螢幕上**。
    - **父行程（從 pipe 讀）**：關掉寫端；`close(0)` 再 `dup(fd[0])`，標準輸入變成 pipe 的讀端；waitpid 等 echo 結束。
    - **`scanf("%s", buf)`（buf ＝ hello，n ＝ 1）**：`%s` 先跳過開頭的空白，再讀到下一個空白字元為止，所以從 `hello world!` 只讀到 `hello`。scanf 回傳成功讀到幾個項目，讀到 1 個。
    - **印出（1:hello）**：

    ```text
    1:hello
    ```

    **為什麼只有一行**：echo 的輸出流進 pipe，被父行程讀走了，螢幕上只看得到父行程的 printf。這支程式也實際執行過，輸出就是 `1:hello`。

<div class="vq" data-qid="v-110-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q1.** 同樣是 pipe 接起父子兩個 process，這次父 process 一直讀到 EOF，再問少關一個寫端會怎樣。另外 [1.6 考古變化 6](#q-u1-exam-6) 也改自這題。

<div class="en-q" markdown="1">

(a) What would be the output of the following C program?

(b) What would happen if the parent process did not call `close(fd[1])`?

```c-ln
#include <stdio.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>

int main(void)
{
    int fd[2];
    pipe(fd);
    pid_t pid = fork();
    if (pid == 0) {
        close(fd[0]);
        dup2(fd[1], 1);
        close(fd[1]);
        execl("/bin/echo", "echo", "one", "two", "three", (char *) 0);
        return 1;
    }
    close(fd[1]);
    dup2(fd[0], 0);
    close(fd[0]);
    char buf[128];
    int count = 0;
    while (scanf("%s", buf) == 1)
        count++;
    printf("%d words, last = %s\n", count, buf);
    wait(NULL);
    return 0;
}
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**　子 process 把 stdout 接到 pipe 的寫端，再 exec echo，echo 印出的字就進了 pipe。父 process 把 stdin 接到 pipe 的讀端，用 `scanf` 一個字一個字讀，直到 EOF。EOF 要等 pipe 的「所有寫端」都關掉才會出現。

    **詳解**　(a) echo 寫進 pipe 的是 one two three 加換行。父 process 的 `scanf("%s")` 每次讀一個字：one、two、three；第 4 次遇到 EOF（子 process 結束、寫端都關了），回傳的不是 1，迴圈結束。count 是 3，buf 裡是最後讀到的 three，所以印 `3 words, last = three`。

    (b) 父 process 自己還開著 pipe 的寫端，pipe 一直有一個寫端沒關，`scanf` 讀完 three 之後會一直等新的資料，等不到 EOF，程式卡住，什麼都不會印。

    **答案**：(a) `3 words, last = three`；(b) 等不到 EOF，程式卡住。

</div>

### 1.4 練習：簡單觀念題 {#u1-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### 行程與執行緒

<div class="mcq" data-qid="u1-concept-1" data-ans="2" markdown="1">

**簡單 1.** 一個 running 的行程發出 I/O 請求，它的狀態會變成什麼？

1. ready
2. waiting
3. new
4. terminated

??? quiz "看解析"
    **B. waiting**。它要等 I/O，不能繼續用 CPU。等 I/O 完成會先回 **ready** 排隊（A 是時間片用完或被搶時的去處）。

</div>

<div class="mcq" data-ans="3" data-qid="u1-bank-s1" markdown="1">

**簡單 2.** 下面哪一個狀態轉換**不可能**直接發生？

1. ready → running
2. running → waiting
3. waiting → running
4. running → ready

??? quiz "看解析"
    **C**。waiting 的行程等到 I/O 或事件之後，要先回 **ready** 排隊，被排程器選中才能 running，不會直接跳回 CPU。

</div>

<div class="mcq" data-ans="1" data-qid="u1-bank-s8" markdown="1">

**簡單 3.** 哪一個排程器控制 degree of multiprogramming？

1. long-term scheduler
2. short-term scheduler
3. dispatcher
4. 磁碟排程器

??? quiz "看解析"
    **A**。long-term scheduler 決定讓哪些工作載入記憶體，所以決定記憶體裡有幾個行程。short-term scheduler 只在記憶體裡的 ready 行程之間挑一個給 CPU。

</div>

<div class="mcq" data-qid="u1-concept-4" data-ans="4" markdown="1">

**簡單 4.** 同一個 process 裡的兩個 thread，**共用**下面哪一個？

1. program counter
2. 暫存器
3. stack
4. 全域變數

??? quiz "看解析"
    **D. 全域變數**（還有程式碼、heap、開啟的檔案）。A、B、C 每個 thread 各有一份，因為它們各自做到不同步驟、各自呼叫不同的函式。

</div>

<div class="mcq" data-ans="3" data-qid="u1-bank-s3" markdown="1">

**簡單 5.** 同一個 process 的 threads，下面哪一個是**每個 thread 各有一份**？

1. heap
2. 全域變數
3. stack
4. 開啟的檔案

??? quiz "看解析"
    **C. stack**（還有 program counter、暫存器）。每個 thread 各自呼叫不同的函式，區域變數和返回位址要分開放。A、B、D 屬於整個 process，大家共用。

</div>

#### CPU 排程

<div class="mcq" data-ans="2" data-qid="u1-bank-s2" markdown="1">

**簡單 6.** 從行程送進系統，到它**第一次**拿到 CPU 的時間叫什麼？

1. waiting time
2. response time
3. turnaround time
4. burst time

??? quiz "看解析"
    **B. response time**。turnaround time 是從送進來到**做完**；waiting time 是在 ready queue 等的**總**時間；burst time 是它要用 CPU 多久。

</div>

<div class="mcq" data-qid="u1-concept-2" data-ans="3" markdown="1">

**簡單 7.** 幾個行程都在時間 0 到達，下面哪一種演算法的平均等待時間一定最短？

1. FCFS
2. Round Robin
3. SJF
4. Priority

??? quiz "看解析"
    **C. SJF**。短的先做，後面的人多等的時間最少（觀念課的例子）。都在時間 0 到達時，SRTF 跟 SJF 一樣，因為沒有新來的可以搶。

</div>

<div class="mcq" data-qid="u1-concept-3" data-ans="1" markdown="1">

**簡單 8.** Round Robin 的 time quantum 設得非常大（比每個行程的 burst 都長），會變成哪一種？

1. FCFS
2. SJF
3. SRTF
4. Priority

??? quiz "看解析"
    **A. FCFS**。每個行程都在一個 quantum 內做完，不會被換下來，就是照到達順序一個接一個做。反過來 quantum 太小，大部分時間都花在 context switch。

</div>

<div class="mcq" data-ans="3" data-qid="u1-bank-s4" markdown="1">

**簡單 9.** 下面哪一個排程演算法一定是**搶先式**？

1. FCFS
2. SJF
3. Round Robin
4. 不搶先的 Priority

??? quiz "看解析"
    **C. Round Robin**。quantum 用完，不管做完沒有都要讓出 CPU。FCFS 和 SJF 都是拿到 CPU 就做到完（SJF 會搶的版本叫 SRTF）。

</div>

<div class="mcq" data-qid="u1-concept-5" data-ans="2" markdown="1">

**簡單 10.** priority 排程中，低 priority 的行程一直輪不到（starvation），常用的解法是？

1. 把 quantum 調大
2. aging：等越久，priority 越高
3. 改成 FCFS
4. 增加 CPU 數量

??? quiz "看解析"
    **B. aging**。等得夠久，priority 總會升到最高，一定輪得到。

</div>

#### fork、thread、pipe

<div class="mcq" data-ans="1" data-qid="u1-bank-s5" markdown="1">

**簡單 11.** `pid = fork();` 之後，**子行程**裡的 pid 是多少？

1. 0
2. 子行程自己的 PID
3. 父行程的 PID
4. −1

??? quiz "看解析"
    **A. 0**。父行程拿到的才是子行程的 PID（大於 0）；−1 代表 fork 失敗。子行程要知道自己的 PID 用 `getpid()`，父親的用 `getppid()`。

</div>

<div class="mcq" data-qid="u1-fork-1" data-ans="1" markdown="1">

**簡單 12.** 下面的程式，父行程印出什麼？

```c
int x = 5;
pid_t p = fork();
if (p == 0) x = 10;
else { wait(NULL); printf("%d\n", x); }
```

1. 5
2. 10
3. 不一定，看誰先跑
4. 15

??? quiz "看解析"
    **A. 5**。fork 之後父子各有一份 x。子行程把**自己的** x 改成 10，父行程那份還是 5。wait 只是讓父行程等子行程結束，不會把子行程的變數帶回來。

</div>

<div class="mcq" data-qid="u1-fork-2" data-ans="2" markdown="1">

**簡單 13.** `runner` 會把傳進來的整數加 3。下面印出什麼？

```c
int v = 5;
pthread_create(&t, NULL, runner, &v);
pthread_join(t, NULL);
printf("%d\n", v);
```

1. 5
2. 8
3. 不一定，看誰先跑
4. 3

??? quiz "看解析"
    **B. 8**。thread 跟 main 在同一個行程裡，共用 v。thread 把 v 加 3，pthread_join 等它做完，所以印 8。（如果換成 fork，子行程改的是自己那份，父行程會印 5。）

</div>

<div class="mcq" data-qid="u1-fork-3" data-ans="3" markdown="1">

**簡單 14.** `fork(); fork(); fork();` 連續三行執行完，總共有幾個行程（含原本的）？

1. 3
2. 6
3. 8
4. 4

??? quiz "看解析"
    **C. 8**。每一個 fork，**當時存在的每個行程**都會再複製一份，行程數乘以 2：1 → 2 → 4 → 8，也就是 $2^3$。

</div>

<div class="mcq" data-ans="2" data-qid="u1-bank-s6" markdown="1">

**簡單 15.** `pipe(fd)` 之後，要**讀**資料用哪一個？

1. `fd[1]`
2. `fd[0]`
3. 0 號（標準輸入）
4. 1 號（標準輸出）

??? quiz "看解析"
    **B. `fd[0]`** 是讀端，`fd[1]` 是寫端（記法：0 對應 stdin 讀、1 對應 stdout 寫）。C、D 是標準輸入、輸出，除非用 dup 接過去，不然跟 pipe 沒有關係。

</div>

<div class="mcq" data-qid="u1-fork-4" data-ans="2" markdown="1">

**簡單 16.** 執行 `close(1); dup(fd[1]);` 之後（fd 是 pipe），`printf` 印的東西會去哪裡？

1. 還是螢幕
2. pipe 的寫端，從讀端讀得到
3. pipe 的讀端
4. 消失，因為 1 被關掉了

??? quiz "看解析"
    **B**。dup 用目前最小的空號碼，剛關掉的 1 就是最小的，所以新的 1 指向 pipe 的寫端。printf 寫到 1（標準輸出），資料就進了 pipe，另一個行程從 `fd[0]` 讀得到。

</div>

<div class="mcq" data-qid="u1-fork-5" data-ans="2" markdown="1">

**簡單 17.** 子行程呼叫 `execl("/bin/echo", ...)` 成功之後，execl 下一行的程式碼會怎樣？

1. 等 echo 結束後執行
2. 不會執行，因為這個行程已經整個換成 echo
3. 由父行程執行
4. 只有 echo 失敗時才不執行

??? quiz "看解析"
    **B**。exec 把行程的程式碼換掉，原本的程式碼已經不在了，不會「回來」。反過來說，**只有 exec 失敗時**，下一行才會執行，所以常見寫法是在 exec 後面接錯誤處理。

</div>

<div class="mcq" data-ans="4" data-qid="u1-bank-s7" markdown="1">

**簡單 18.** 子行程已經結束，但父行程還沒呼叫 wait。這個子行程叫什麼？

1. orphan
2. daemon
3. thread
4. zombie

??? quiz "看解析"
    **D. zombie**。它的 PID 和結束碼還留著，等父行程 wait 來拿。A 的 orphan 剛好相反：父行程先結束，子行程還在跑。

</div>

<div data-qid="u1-fork-6" markdown="1">

**簡單 19.** 用自己的話說明：為什麼 fork 出來的子行程改變數，父行程看不到；thread 改變數，main 卻看得到？

??? quiz "看參考答案"
    fork 會**複製**整個行程的記憶體，父子各有一份變數，改的是自己那份。thread 是同一個行程裡的另一條執行路線，**共用**同一份記憶體（全域變數、heap、傳進去的指標指到的變數），所以 thread 改了，main 看得到。

    **自我檢查**：你有沒有寫出「複製」和「共用」這兩個關鍵字？

</div>

### 1.5 練習：基礎題 {#u1-drill}

要動手畫 Gantt chart 或追程式，但每題只用到一個觀念。先自己算，再打開對答案；答案都用程式驗算過。

#### 排程計算

**做法**：先畫 Gantt chart（誰在什麼時候跑），每個行程的等待時間 ＝ 完成 − 到達 − burst，再平均。題目由簡單到複雜：FCFS → SJF、SRTF → Round Robin → Priority。也可以把數字貼進 [1.2 的動畫](#u1-2) 對答案。

<div data-qid="u1-concept-6" markdown="1">

**基礎 1.** P1、P2、P3 在時間 0 依序到達，burst 24、3、3。FCFS 的平均等待時間是多少？如果順序改成 P2、P3、P1 呢？用這個例子說明 convoy effect。

??? quiz "看參考答案"
    - **FCFS（P1、P2、P3）（17）**：等待 0、24、27，平均 $\frac{51}{3}=17$。
    - **改成 P2、P3、P1（3）**：等待 P2 0、P3 3、P1 6，平均 $\frac93=3$。

    **convoy effect**：一個很長的行程排在前面，後面一群短的都被它卡住（像一台慢車後面跟著一長串車）。短的先做，平均等待從 17 降到 3。

</div>

<div data-qid="u1-bank-b1" markdown="1">

<div markdown="1">

**基礎 2.** 用 FCFS 排程，畫 Gantt chart，算平均等待時間和平均 turnaround time。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 4 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |

</div>

??? quiz "看答案"
    **Gantt chart**：P1 0–4、P2 4–7、P3 7–8。

    | | 完成 | turnaround ＝ 完成 − 到達 | waiting ＝ turnaround − burst |
    |---|---|---|---|
    | P1 | 4 | 4 | 0 |
    | P2 | 7 | 6 | 3 |
    | P3 | 8 | 6 | 5 |

    平均等待 $\frac{0+3+5}{3}=\frac83\approx$ **2.67**；平均 turnaround $\frac{4+6+6}{3}=\frac{16}3\approx$ **5.33**。

</div>

<div data-qid="u1-drill-1" markdown="1">

<div markdown="1">

**基礎 3.** 用 FCFS 排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 8 |
| P4 | 3 | 6 |

</div>

??? quiz "看完整解答"
    - **排程順序**：P1（0–5） → P2（5–8） → P3（8–16） → P4（16–22）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：5−0−5＝0、P2：8−1−3＝4、P3：16−2−8＝6、P4：22−3−6＝13。
    - **平均等待時間**：$\frac{0+4+6+13}{4}=$ **5.75**。

    用動畫對答案：把 `P1 0 5, P2 1 3, P3 2 8, P4 3 6` 貼進 [1.2 的動畫](#u1-2)，演算法選 FCFS。

</div>

<div data-qid="u1-drill-2" markdown="1">

<div markdown="1">

**基礎 4.** 用 SJF（不搶）排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 8 |
| P4 | 3 | 6 |

</div>

??? quiz "看完整解答"
    - **排程順序**：P1（0–5） → P2（5–8） → P4（8–14） → P3（14–22）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：5−0−5＝0、P2：8−1−3＝4、P3：22−2−8＝12、P4：14−3−6＝5。
    - **平均等待時間**：$\frac{0+4+12+5}{4}=$ **5.25**。

    用動畫對答案：把 `P1 0 5, P2 1 3, P3 2 8, P4 3 6` 貼進 [1.2 的動畫](#u1-2)，演算法選 SJF（不搶）。

</div>

<div data-qid="u1-concept-7" markdown="1">

**基礎 5.** P1、P2、P3、P4 的到達時間 0、1、2、3，burst 8、4、9、5。分別用 SJF（不搶）和 SRTF（會搶）畫 Gantt chart，算平均等待時間。

??? quiz "看參考答案"
    **SRTF（6.5）**：P1 0–1、P2 1–5（P2 到的時候剩 4 ＜ P1 剩 7，搶走）、P4 5–10、P1 10–17、P3 17–26。等待 P1 9、P2 0、P3 15、P4 2，平均 $\frac{26}{4}=6.5$。

    **SJF（7.75）**：P1 0–8（不能被搶）、P2 8–12、P4 12–17、P3 17–26。等待 P1 0、P2 7、P4 9、P3 15，平均 $\frac{31}{4}=7.75$。

    可以把這組數字貼進 [1.2](#u1-2) 的動畫，切換演算法對照。

</div>

<div data-qid="u1-bank-b2" markdown="1">

<div markdown="1">

**基礎 6.** 用 SRTF（剩餘時間最短的先做，會搶）排程，畫 Gantt chart，算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |

</div>

??? quiz "看答案"
    | 時間 | 發生什麼事 | 執行 |
    |---|---|---|
    | 0 | 只有 P1 | P1 |
    | 1 | P2 到，3 ＜ P1 剩的 4 → 搶走 | P2 |
    | 2 | P3 到，1 ＜ P2 剩的 2 → 搶走 | P3 |
    | 3 | P3 做完；P2 剩 2 ＜ P1 剩 4 | P2（到 5） |
    | 5 | P2 做完 | P1（到 9） |

    等待 ＝ 完成 − 到達 − burst：P1 $9-0-5=4$、P2 $5-1-3=1$、P3 $3-2-1=0$，平均 $\frac53\approx$ **1.67**。

</div>

<div data-qid="u1-drill-3" markdown="1">

<div markdown="1">

**基礎 7.** 用 SRTF（會搶）排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

</div>

??? quiz "看完整解答"
    - **排程順序**：P1（0–2） → P2（2–4） → P3（4–5） → P2（5–7） → P4（7–11） → P1（11–16）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：16−0−7＝9、P2：7−2−4＝1、P3：5−4−1＝0、P4：11−5−4＝2。
    - **平均等待時間**：$\frac{9+1+0+2}{4}=$ **3**。

    用動畫對答案：把 `P1 0 7, P2 2 4, P3 4 1, P4 5 4` 貼進 [1.2 的動畫](#u1-2)，演算法選 SRTF。

</div>

<div data-qid="u1-bank-b3" markdown="1">

**基礎 8.** P1、P2、P3 都在時間 0 到達，burst 是 5、3、1。用 Round Robin（quantum ＝ 2），算平均等待時間和平均 response time。

??? quiz "看答案"
    **Gantt chart**：P1 0–2、P2 2–4、P3 4–5、P1 5–7、P2 7–8、P1 8–9。

    - 完成：P3 5、P2 8、P1 9。
    - 等待 ＝ 完成 − burst：P1 $9-5=4$、P2 $8-3=5$、P3 $5-1=4$，平均 $\frac{13}3\approx$ **4.33**。
    - response（第一次拿到 CPU）：P1 0、P2 2、P3 4，平均 **2**。

    RR 的平均等待不一定比較短，但每個行程很快就第一次拿到 CPU，所以 response time 好。

</div>

<div data-qid="u1-drill-4" markdown="1">

<div markdown="1">

**基礎 9.** 用 Round Robin（quantum ＝ 2）排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
| P4 | 3 | 2 |

</div>

??? quiz "看完整解答"
    - **規則**：每次最多跑 2；同一時間有新來的和被切下來的，新來的先排進 queue。
    - **排程順序**：P1（0–2） → P2（2–4） → P3（4–5） → P1（5–7） → P4（7–9） → P2（9–10） → P1（10–11）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：11−0−5＝6、P2：10−1−3＝6、P3：5−2−1＝2、P4：9−3−2＝4。
    - **平均等待時間**：$\frac{6+6+2+4}{4}=$ **4.5**。

    用動畫對答案：把 `P1 0 5, P2 1 3, P3 2 1, P4 3 2` 貼進 [1.2 的動畫](#u1-2)，演算法選 Round Robin、quantum 填 2。

</div>

<div data-qid="u1-drill-6" markdown="1">

<div markdown="1">

**基礎 10.** 用 Round Robin（quantum ＝ 4）排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst |
|---|---|---|
| P1 | 0 | 10 |
| P2 | 0 | 4 |
| P3 | 0 | 6 |

</div>

??? quiz "看完整解答"
    - **規則**：每次最多跑 4；同一時間有新來的和被切下來的，新來的先排進 queue。
    - **排程順序**：P1（0–4） → P2（4–8） → P3（8–12） → P1（12–16） → P3（16–18） → P1（18–20）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：20−0−10＝10、P2：8−0−4＝4、P3：18−0−6＝12。
    - **平均等待時間**：$\frac{10+4+12}{3}=$ **8.67**。

    用動畫對答案：把 `P1 0 10, P2 0 4, P3 0 6` 貼進 [1.2 的動畫](#u1-2)，演算法選 Round Robin、quantum 填 4。

</div>

<div data-qid="u1-drill-5" markdown="1">

<div markdown="1">

**基礎 11.** 用 Priority（數字小的先，不搶）排程下面的行程，畫出順序並算平均等待時間。

| 行程 | 到達 | burst | priority |
|---|---|---|---|
| P1 | 0 | 4 | 3 |
| P2 | 1 | 3 | 1 |
| P3 | 2 | 1 | 4 |
| P4 | 3 | 5 | 2 |

</div>

??? quiz "看完整解答"
    - **排程順序**：P1（0–4） → P2（4–7） → P4（7–12） → P3（12–13）。
    - **等待時間 ＝ 完成 − 到達 − burst**：P1：4−0−4＝0、P2：7−1−3＝3、P3：13−2−1＝10、P4：12−3−5＝4。
    - **平均等待時間**：$\frac{0+3+10+4}{4}=$ **4.25**。

    用動畫對答案：把 `P1 0 4 3, P2 1 3 1, P3 2 1 4, P4 3 5 2` 貼進 [1.2 的動畫](#u1-2)，演算法選 Priority（不搶）。

</div>

#### 程式追蹤：fork、thread、pipe

**做法**：畫行程樹、標出誰等誰；thread 改的是同一份變數，fork 之後各改各的（[1.3](#u1-fork)）。

<div data-qid="u1-bank-b4" markdown="1">

<div markdown="1">

**基礎 12.** 下面的程式一共印出幾個 `hi`？畫出行程樹。

```c
pid_t p = fork();
if (p == 0)
    fork();
printf("hi\n");
```

</div>

??? quiz "看答案"
    **3 個**。

    - P0 第一次 fork 出 P1。P0 拿到的 p ＞ 0，不進 if；P1 拿到 0，進 if 再 fork 出 P2。
    - P2 是 P1 在 if 裡 fork 出來的，從 fork 的下一行繼續，也會跑到 printf。
    - P0、P1、P2 各印一次：3 個 hi。（我實際執行過，印出 3 行。）

</div>

<div data-qid="u1-bank-b6" markdown="1">

<div markdown="1">

**基礎 13.** 下面的程式印出什麼？

```c
int g = 0;
void *add(void *p) {
    g += 5;
    return NULL;
}

int main(void) {
    pthread_t t;
    pthread_create(&t, NULL, add, NULL);
    pthread_join(t, NULL);
    if (fork() == 0) {
        g += 1;
        printf("child %d\n", g);
        return 0;
    }
    wait(NULL);
    printf("parent %d\n", g);
    return 0;
}
```

</div>

??? quiz "看答案"
    ```text
    child 6
    parent 5
    ```

    - thread 跟 main 共用 g，join 之後 g ＝ 5。
    - fork 把 g ＝ 5 複製給子行程；子行程把**自己的** g 加成 6。
    - 父行程的 g 還是 5，等子行程結束才印。我實際執行過，輸出一樣。

</div>

<div data-qid="u1-fork-7" markdown="1">

**基礎 14.** [106 Q1](#ex-106-q1) 裡，為什麼 B 印 101、C 也印 101？

??? quiz "看參考答案"
    - **B（P1）**：P1 沒有開 thread，value 一直是 101。`value--` 是先印再減，所以印 101。
    - **C（P2）**：P2 開的 thread 把 P2 的 value 減成 100。`++value` 先加再印，所以印 101。

    兩個都是 101，但原因不同：一個是「沒被減、先印」，一個是「被減了、又加回來」。

</div>

<div data-qid="u1-bank-b5" markdown="1">

<div markdown="1">

**基礎 15.** 下面的程式在螢幕上印出什麼？

```c
int fd[2];
char buf[8] = {0};
pipe(fd);
if (fork() == 0) {
    close(fd[1]);
    read(fd[0], buf, 7);
    printf("child got %s\n", buf);
} else {
    close(fd[0]);
    /* 寫 3 個 byte：O、S、\0 */
    write(fd[1], "OS", 3);
    close(fd[1]);
    wait(NULL);
    printf("parent done\n");
}
```

</div>

??? quiz "看答案"
    ```text
    child got OS
    parent done
    ```

    - 子行程關掉寫端，從讀端讀；父行程關掉讀端，寫進 3 個 byte 再關掉寫端。
    - 子行程讀到 `OS`（連同結尾的 `\0`），印出 `child got OS`。
    - 父行程 `wait` 等子行程結束才印 `parent done`，所以順序固定。我實際執行過，輸出一樣。

</div>

### 1.6 練習：考古題變化題 {#u1-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u1-exam-1" markdown="1">

**考古變化 1.**（改自 [115 Q2a](#ex-115-q2a)・換情境）process A 正在 CPU 上跑。依序發生：(1) A 呼叫 `read()` 讀磁碟 (2) 磁碟讀完，發出中斷 (3) A 又跑了一陣子，time slice 用完 (4) A 再次被排到、呼叫 `wait()` 等它的子行程 (5) 子行程結束。每一步之後，A 在哪個狀態、哪個 queue？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問「什麼時候交出 CPU」；這題把一個 process 的一生串起來，連「回來」的路也要會。
    - **(1)**：running → **waiting**，放進那顆磁碟的 **I/O wait queue**。
    - **(2)**：I/O 完成，waiting → **ready**，放回 **ready queue**（不是直接回到 CPU，要等排程器挑它）。
    - **(3)**：被 timer 中斷，running → **ready**，放回 **ready queue**。
    - **(4)**：running → **waiting**，放進等子行程結束的 **wait queue**。
    - **(5)**：子行程結束（OS 通知父行程），A 從 waiting → **ready**，回到 **ready queue**。
    - **規律**：離開 running 只有三條路（等 I/O、等事件、被搶走），等待結束一律先回 ready。

</div>

<div data-qid="u1-exam-2" markdown="1">

**考古變化 2.**（改自 [115 Q2b](#ex-115-q2b)・延伸）多核心的排程器常做 load balancing（把忙的 core 上的 process 搬到閒的 core）。它跟 processor affinity 有什麼衝突？push migration 和 pull migration 是什麼？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問 affinity 的好處；這題問它跟另一個目標（負載平均）怎麼取捨。
    - **衝突**：load balancing 要搬 process，affinity 希望 process 留在原本的 core（cache 是熱的）。搬過去之後新 core 的 cache 是冷的，要一筆一筆 miss 重新載入，搬一次就要付一次代價。
    - **push migration**：有一個定期檢查的工作，發現某個 core 太忙，就把它的 process **推**到比較閒的 core。
    - **pull migration**：閒下來的 core 主動到忙的 core 的佇列**拉**一個 process 過來跑。
    - **折衷**：負載差很多時才搬（設門檻），或優先搬剛開始跑、cache 還沒熱起來的 process。

</div>

<div data-qid="u1-exam-3" markdown="1">

**考古變化 3.**（改自 [114 Q6b](#ex-114-q6b)・應用）下面三種情況，各比較適合用 shared memory 還是 message passing？說明理由。(a) 同一台電腦上，影像處理的兩個 process 每秒要交換好幾張大圖 (b) 兩台不同的電腦要合作 (c) 兩個 process 只是偶爾傳一個很小的控制訊息

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問兩種模型是什麼；這題要依情況選，理由要扣住各自的優缺點。
    - **(a) shared memory**：資料量大、交換頻繁，建好共享區之後直接讀寫、不用經過 kernel，最快；同步（例如用 semaphore）要自己做。
    - **(b) message passing**：兩台電腦沒有共用的記憶體，只能透過網路傳訊息。
    - **(c) message passing**：訊息很小、很少，用 send／receive 簡單，不用另外建共享區、也不用處理同步。

</div>

<div data-qid="u1-exam-4" markdown="1">

**考古變化 4.**（改自 [113 Q6a](#ex-113-q6a)・換數字）五個 process 都在時間 0 到達，burst 是 8、4、2、6、3，priority 是 2、4、1、3、5（數字小優先）。求 SJF、non-preemptive priority、RR（q＝2）的平均等待時間。

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，RR 的 quantum 變成 2：每次最多跑 2 個單位，剩不到 2 就跑完為止。
    - **SJF（6.2）**：照 burst 由短到長 P3(2)、P5(3)、P2(4)、P4(6)、P1(8)，開始時間 0、2、5、9、15。都在時間 0 到達，等待 ＝ 開始時間：$\frac{0+2+5+9+15}{5}=\frac{31}{5}=$ **6.2**。
    - **priority（9.6）**：數字小的先 P3(1)、P1(2)、P4(3)、P2(4)、P5(5)，開始時間 0、2、10、16、20：$\frac{48}{5}=$ **9.6**。
    - **RR，q＝2（11.6）**：每一格 2 個單位，照 P1→P5 輪：
        - `P1 P2 P3 P4 P5 | P1 P2 P4 P5 | P1 P4 | P1`
        - P3 在 6 做完（只要一格）、P2 在 14、P5 在 17（最後一次只跑 1）、P4 在 21、P1 在 23。
        - 等待 ＝ 完成 − burst：P1 15、P2 10、P3 4、P4 15、P5 14，平均 $\frac{58}{5}=$ **11.6**。
    - **觀察**：SJF 的平均等待最小（它就是最佳的非搶先排程）；RR 的平均等待最大，但每個 process 都很快拿到第一次 CPU（回應時間短）。

    我用程式模擬過三種排程，答案一樣。

</div>

<div data-qid="u1-exam-5" markdown="1">

<div markdown="1">

**考古變化 5.**（改自 [106 Q1](#ex-106-q1)・改程式）下面的程式印出什麼？（thread 在第二次 fork **之前**建立）

```c
static void *runner(void *param) {
    (*(int *)param) += 10;
    pthread_exit(0);
}
int main(void) {
    int value = 5;
    pid_t pid = fork();
    if (pid > 0) {
        wait(NULL);
        printf("A = %d\n", value);
    } else if (pid == 0) {
        pthread_t tid;
        pthread_create(&tid, NULL, runner, &value);
        pthread_join(tid, NULL);
        pid = fork();
        if (pid > 0) {
            wait(NULL);
            printf("B = %d\n", value++);
        } else if (pid == 0) {
            value *= 2;
            printf("C = %d\n", value);
        }
    }
    return 0;
}
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題的 thread 在最後一次 fork 之後才建立，兩個行程各自減一次；這題的 thread 在 fork **之前**就改好了 value，fork 會把改過的值複製給子行程。
    - **行程樹**：P0 fork 出 P1；P1 開 thread、再 fork 出 P2。
    - **P1**：thread 跟 P1 共用記憶體，把 P1 的 value 從 5 加成 **15**；join 之後才 fork，所以 P2 拿到的副本也是 15。
    - **P2**：`value *= 2` → 30，印 **C = 30**。
    - **P1**：等 P2 結束後印 `value++`，印的是加之前的 **15**（P2 乘 2 改的是 P2 自己的副本，不影響 P1）。
    - **P0**：沒有任何 thread 或子行程能改到它的 value，還是 **5**。
    - **輸出**（P0 等 P1、P1 等 P2，所以從最底下印起）：
        ```text
        C = 30
        B = 15
        A = 5
        ```

    這支程式用 gcc 實際編譯執行過，輸出跟上面一樣。

</div>

<div data-qid="u1-exam-6" markdown="1">

<div markdown="1">

**考古變化 6.**（改自 [110 Q1](#ex-110-q1)・改程式）下面的程式在螢幕上印出什麼？（這次是父行程寫進 pipe、子行程讀）

```c
int main(void) {
    int fd[2];
    pipe(fd);
    pid_t pid = fork();
    if (pid == 0) {                  /* 子行程 */
        close(fd[1]);
        close(0);
        dup(fd[0]);
        close(fd[0]);
        char a[16], b[16];
        int n = scanf("%3s %s", a, b);
        printf("%d:%s|%s\n", n, a, b);
    } else if (pid > 0) {            /* 父行程 */
        close(fd[0]);
        close(1);
        dup(fd[1]);
        close(fd[1]);
        printf("operating system\n");
        fflush(stdout);
        close(1);
        wait(NULL);
        fprintf(stderr, "done\n");
    }
    return 0;
}
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：讀寫的方向反過來，而且 scanf 換成兩個欄位，第一個限制 3 個字元。
    - **父行程（寫）**：關掉讀端；`close(1)` 再 `dup(fd[1])`，標準輸出變成 pipe 的寫端。`printf("operating system\n")` 寫進 pipe，**不會出現在螢幕上**；`fflush` 把緩衝區真的送出去。最後用 stderr 印 `done`，stderr 沒有被改，會出現在螢幕上。
    - **子行程（讀）**：標準輸入變成 pipe 的讀端。`scanf("%3s %s")`：
        - `%3s` 最多讀 3 個字元：a ＝ `ope`。
        - 格式裡的空白會跳過「零個或多個」空白字元，這裡剛好一個都沒有，所以 `%s` 從 `rating` 接著讀：b ＝ `rating`。
        - 讀到 2 個項目，n ＝ 2。
    - **輸出**（父行程等子行程結束才印 done）：
        ```text
        2:ope|rating
        done
        ```

    這支程式用 gcc 實際編譯執行過，輸出跟上面一樣。

</div>

### 1.7 練習：猜題 {#u1-bank}

考古題還沒考過、但恐龍書第 3～5 章（行程、執行緒、CPU 排程）的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空。

<div data-qid="u1-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.**（英文名詞填空，115 年的格式）

- (a) The ＿＿ scheduler selects processes from the job pool on disk and loads them into memory for execution.
- (b) A process that has terminated, but whose parent has not yet called wait(), is called a ＿＿ process.
- (c) ＿＿ is the time from the submission of a request until the first response is produced.
- (d) In priority scheduling a low-priority process may wait indefinitely. This problem is called ＿＿, and one solution is ＿＿.
- (e) Unlike an ordinary pipe, a ＿＿ pipe does not require a parent–child relationship and continues to exist after the communicating processes have finished.

</div>

??? quiz "看答案"
    - (a) **long-term**（job）scheduler
    - (b) **zombie**
    - (c) **Response time**
    - (d) **starvation**（indefinite blocking）；**aging**
    - (e) **named**（FIFO）

</div>

<div data-qid="u1-bank-g2" markdown="1">

**猜題 2.**（Amdahl's law）一個程式有 25% 只能循序執行，75% 可以平行。用 Amdahl's law 算 2、4、8 核心的加速比上限；核心無限多時，最多快幾倍？

??? quiz "看答案"
    $$\text{speedup}\le\frac{1}{S+\frac{1-S}{N}}$$

    S 是只能循序的比例（0.25），N 是核心數：

    | N | 計算 | 加速比上限 |
    |---|---|---|
    | 2 | $\frac1{0.25+0.375}$ | **1.6** |
    | 4 | $\frac1{0.25+0.1875}$ | **約 2.29** |
    | 8 | $\frac1{0.25+0.09375}$ | **約 2.91** |
    | ∞ | $\frac1{0.25}$ | **4** |

    重點：循序的部分決定上限，核心再多也快不過 $\frac1S$ 倍。

</div>

<div class="mcq" data-ans="2" data-qid="u1-bank-g3" markdown="1">

**猜題 3.** 單核心 CPU 上用 Round Robin 輪流跑兩個 thread，兩個都一直有進度。這叫什麼？

1. 平行（parallelism）
2. 並行（concurrency），但不是平行
3. 兩者都是
4. 兩者都不是

??? quiz "看解析"
    **B**。**concurrency**：好幾個工作都在前進，可以是輪流跑；**parallelism**：好幾個工作在**同一瞬間**一起跑，要有多個核心。單核心只能輪流，所以有 concurrency 沒有 parallelism。

</div>

<div data-qid="u1-bank-g4" markdown="1">

<div markdown="1">

**猜題 4.**（fork 的陷阱）下面印出什麼？

```c
printf("A");
fork();
printf("B\n");
```

</div>

??? quiz "看答案"
    ```text
    AB
    AB
    ```

    **A 印了兩次**。`printf("A")` 沒有換行，`A` 還留在**行程自己記憶體裡的輸出緩衝區**，沒有真的送到螢幕。fork 把整個記憶體（包含這個緩衝區）複製給子行程，兩個行程的緩衝區裡都有 `A`，之後各自接上 `B\n` 再印出。要只印一次 A，在 fork 前呼叫 `fflush(stdout)`。我實際執行過，輸出就是兩行 AB。

</div>

<div data-qid="u1-bank-g5" markdown="1">

<div markdown="1">

**猜題 5.** 假設每次 printf 都立刻印到螢幕。下面一共印出幾個 `x`？最後總共有幾個行程？

```c
for (int i = 0; i < 3; i++) {
    fork();
    printf("x\n");
}
```

</div>

??? quiz "看答案"
    **14 個 x、8 個行程**。

    | i | fork 之後有幾個行程 | 這一輪印幾個 x |
    |---|---|---|
    | 0 | 2 | 2 |
    | 1 | 4 | 4 |
    | 2 | 8 | 8 |

    每一輪所有行程都 fork 一次，行程數乘 2；每個行程都會印，所以是 $2+4+8=14$。（我實際執行過，加上 fflush 讓每次都立刻印出，剛好 14 行。）

</div>

<div data-qid="u1-bank-g6" markdown="1">

**猜題 6.**（message passing）(a) send 和 receive 都是 blocking 時，叫做什麼？(b) 傳訊息的 link 有哪三種緩衝容量？各在什麼時候讓送的一方等？

??? quiz "看答案"
    - **(a) rendezvous**：送的一方等到對方收到，收的一方等到有訊息，兩邊在同一刻「會合」。
    - **(b)**：
        - **zero capacity**：link 裡不能放任何訊息，送的一方**每次都要等**對方收走。
        - **bounded capacity**：最多放 n 個，**滿了**才要等。
        - **unbounded capacity**：可以放無限多個，送的一方**永遠不用等**。

    名詞對照：blocking ＝ synchronous（同步）、nonblocking ＝ asynchronous（非同步）。

</div>

<div data-qid="u1-bank-g7" markdown="1">

**猜題 7.** 一個有 4 個 thread 的 process，其中一個 thread 呼叫 `fork()`。子行程有幾個 thread？如果子行程 fork 完立刻呼叫 `exec()` 呢？

??? quiz "看答案"
    - **看系統**：有些 UNIX 系統提供兩種 fork，一種複製所有 thread，一種只複製呼叫 fork 的那個 thread。POSIX 的 `fork()` 只複製呼叫它的那個 thread，所以子行程只有 **1 個** thread。
    - **馬上 exec 的話**：exec 會把整個行程（包含所有 thread）換成新程式，複製其他 thread 是白做工，所以**只複製呼叫的那個 thread** 最適合。

</div>

<div data-qid="u1-bank-g8" markdown="1">

**猜題 8.**（thread cancellation）取消一個 thread 有哪兩種方式？哪一種比較安全？為什麼？

??? quiz "看答案"
    - **asynchronous cancellation**：一個 thread **立刻**終止目標 thread。
    - **deferred cancellation**：目標 thread **自己定期檢查**要不要結束（在 cancellation point 檢查），有機會先整理好再結束。

    **deferred 比較安全**：asynchronous 可能在目標 thread 改共用資料改到一半、或還拿著資源時把它砍掉，資料不一致、資源也沒有釋放。Pthreads 預設就是 deferred。

</div>

<div data-qid="u1-bank-g9" markdown="1">

**猜題 9.**（Little's formula）一個系統的 ready queue 平均每秒進來 5 個行程，每個行程平均在 queue 裡等 3 秒。queue 裡平均有幾個行程？

??? quiz "看答案"
    **Little's formula**：$n=\lambda\times W$。n 是 queue 裡平均的個數、λ 是平均每秒進來幾個、W 是平均等多久。

    $n=5\times3=$ **15** 個。直覺：每秒進來 5 個、每個待 3 秒，任何時刻 queue 裡大約有最近 3 秒進來的那 15 個。這個式子不管用哪種排程、行程怎麼到達都成立（系統穩定時）。

</div>

### 單元 1 小考 {#u1-quiz}

**1-1.** 三個 process 在時間 0 依序到達，burst 6、3、1，FCFS 和 SJF 的平均等待時間？

??? quiz "看答案"
    **FCFS**（照到達順序 P1、P2、P3）：

    | | P1 | P2 | P3 |
    |---|---|---|---|
    | 時間 | 0–6 | 6–9 | 9–10 |
    | 等待 | 0 | 6 | 9 |

    平均 $\frac{0+6+9}{3}=$ **5**。

    **SJF**（P3、P2、P1）：時間 0–1、1–4、4–10，等待 0、1、4，平均 $\frac{0+1+4}{3}=\frac53\approx$ **1.67**。長的排前面時，後面每個人都要多等它。

**1-2.** PCB 的七個欄位？

??? quiz "看答案"
    process state、program counter、CPU registers、CPU-scheduling info、memory-management info、accounting info、I/O status info。

## 單元 2：同步 {#u2}

!!! key "一句話重點"
    多個 process 同時存取共享資料、結果又跟執行順序有關，就是 **race condition**。解法是讓**臨界區（critical section）**一次只有一個人進去。

### 2.0 觀念課：一行 `counter++` 其實是三步 {#u2-0}

#### race condition 怎麼發生

`counter++` 在機器上是三步：讀到暫存器、加 1、寫回記憶體。counter 一開始是 5，兩個 thread 各做一次 `counter++`，正確答案是 7。但如果交錯成這樣：

| 時間 | Thread 1 | Thread 2 | counter |
|---|---|---|---|
| 1 | 讀到 5 | | 5 |
| 2 | | 讀到 5 | 5 |
| 3 | 加 1 → 6，寫回 | | 6 |
| 4 | | 加 1 → 6，寫回 | 6 |

結果是 6，有一次加法不見了。**結果取決於交錯的順序**，這就是 race condition。

這個定義考過填空和名詞解釋，原題和寫法在下面（[114 Q8c、112 Q9e、107 Q1(2)](#ex-114-q8c)）。（我實際跑過：兩個 thread 各做一百萬次 `counter++`、不加 lock，結果只有 1048268，不是 2000000。）

<div id="ex-114-q8c"></div>

!!! example "114 Q8c（2%）、112 Q9e（2%）、107 Q1(2)（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (c) A \_\_\_\_\_\_ condition may occur when several processes access the same data concurrently. Hence, the outcome of execution depends on a particular order in which the access takes place.

    </div>

    <div class="en-q" markdown="1">

    9\. (10%) Explain the following terms:

    <div class="dim" markdown="1">

    (a) vectored I/O

    (b) safety-critical system

    (c) logic bomb

    (d) turnaround time

    </div>

    (e) race condition

    </div>

    <div class="en-q" markdown="1">

    1\. **[Process Management: 15%]**

    <div class="dim" markdown="1">

    (1) Explain the two basic models of inter-process communication. (4%)

    </div>

    (2) When will a race condition occur? (2%)

    <div class="dim" markdown="1">

    (3) What are the three requirements that a critical-section solution should meet? (3%)

    (4) What is the difference between deadlock prevention and deadlock avoidance? (4%)

    (5) When will priority inversion occur in process synchronization? (2%)

    </div>

    </div>

    **這題在問什麼**　三題考同一個名詞。114 Q8 是 10 格名詞填空（各格互不相關，其他格在 [單元 7](#u7) 的總表），(c) 說：好幾個 process 同時（concurrently）存取同一份資料時，可能發生 ＿＿ condition；因此（Hence），執行的結果取決於這些存取發生的先後順序。112 Q9 是名詞解釋，5 個名詞共 10 分，(e) 要解釋 race condition。107 Q1(2) 問 race condition 在什麼情況下會發生（When will ... occur），2 分。

    淡色的部分在別處：112 Q9 的 (a) vectored I/O 在 [5.3](#ex-112-q9a)，(b) safety-critical system 在 [6.1](#ex-112-q9b)，(c) logic bomb 在 [6.1](#ex-112-q9c)，(d) turnaround time 在 [1.2](#ex-114-q8h)；107 Q1 的 (1) 在 [1.1](#ex-114-q6b)、(3) 在 [2.2](#ex-105-q1-3)、(4) 在 [3.2](#ex-107-q1-4)、(5) 在 [2.2](#ex-105-q1-1)。

    **怎麼解**

    1. 填空：看到 access the same data concurrently 和 the outcome depends on a particular order，就是 race condition 的定義。空格後面已經印了 condition，只要填 race。
    2. 名詞解釋、什麼時候發生：寫出發生的條件：兩個以上的 process（或 thread）同時存取同一份共享資料、至少有一個在改、而且沒有同步，所以結果取決於指令交錯的順序。再用上面 `counter++` 的例子說明，最後補一句怎麼避免。

    **詳解**　填空的答案是 **race**。恐龍書的定義是 several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which the access takes place，跟 114 Q8(c) 的句子幾乎一樣。上面的表就是例子：counter 是 5，兩個 thread 都先讀到 5，各自加 1 寫回，結果是 6 不是 7，有一次更新不見了（lost update）。如果大家都只讀、沒有人改，順序就不影響結果，不會有 race condition。避免的方法是把存取共享資料的那段程式當成 critical section，一次只讓一個 process 進去（下面的 lock、semaphore）。

<div class="vq" data-qid="v-114-q8c" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8c.** 同樣是 race condition，實際把兩個 process 的指令交錯，看 counter 可能變成多少。

<div class="en-q" markdown="1">

The statements `counter++` and `counter--` are implemented in machine language as follows, where register1 and register2 are local CPU registers:

```
counter++:  register1 = counter
            register1 = register1 + 1
            counter = register1

counter--:  register2 = counter
            register2 = register2 - 1
            counter = register2
```

A producer executes `counter++` and a consumer executes `counter--` concurrently, and the value of counter is initially 5.

(a) What are all the possible final values of counter?

(b) Give an interleaving that results in the value 4.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個高階語句是三個步驟，兩個 process 的步驟可以任意交錯。最後的值取決於兩邊 load 到的是不是同一個舊值，以及誰最後 store。

    **詳解**　(a) 可能是 4、5、6。

    - 一個做完再做另一個：5 → 6 → 5，或 5 → 4 → 5，結果 5。
    - 兩邊都先 load 到 5：producer 算出 6、consumer 算出 4，最後 store 的那一邊贏。consumer 最後寫就是 4，producer 最後寫就是 6。

    (b) 例如：

    1. producer：register1 = counter（5）
    2. producer：register1 = register1 + 1（6）
    3. consumer：register2 = counter（5）
    4. consumer：register2 = register2 − 1（4）
    5. producer：counter = register1（6）
    6. consumer：counter = register2（4）

    **答案**：(a) 4、5、6；(b) 兩邊都先讀到 5，consumer 最後寫回 4。

</div>

<div data-qid="u2-0-race" markdown="1">

**觀念題 1.** x 一開始是 0。Thread 1 執行 `x = x + 1`，Thread 2 執行 `x = x * 2`，兩個都是「讀 x、算、寫回」三步，沒有 lock。最後 x 可能是哪些值？哪一個是 race condition 造成的？

??? quiz "看答案"
    可能是 **0、1、2**。

    - 1 先做完、2 再做：$(0+1)\times2=$ **2**。
    - 2 先做完、1 再做：$0\times2+1=$ **1**。
    - 兩個都先讀到 0：Thread 1 算出 1、Thread 2 算出 0，誰**最後寫回**就是誰的：1 或 **0**。

    0 不可能來自任何「一個做完再做另一個」的順序，是 Thread 1 的加法被蓋掉（lost update）。我用程式把所有交錯列出來，最後的值只有 0、1、2 三種。

</div>

#### critical section：一次只能一個人進去

存取共享資料的那段程式碼叫 **critical section**。像只有一把鑰匙的廁所：拿到鑰匙（lock）才能進去，出來再把鑰匙還回去。

好的解法要滿足三個條件：

1. **mutual exclusion**：一次最多一個人在裡面。
2. **progress**：沒人在裡面時，想進去的人不能一直被擋著。
3. **bounded waiting**：排隊的人等待的次數有上限，不會一直被插隊（不會餓死）。

三個條件各在防什麼：

| 條件 | 不滿足時會發生 | 例子 |
|---|---|---|
| mutual exclusion | 兩個人同時在裡面改資料 | 下面「先檢查再設定」的寫法 |
| progress | 裡面沒人，想進去的人卻進不去 | 觀念題 2 的「輪流」寫法 |
| bounded waiting | 某個人一直被別人插隊，永遠輪不到 | 單純用 test_and_set 搶 lock |

**progress 和 bounded waiting 最常搞混**：progress 看的是「**現在**沒人在裡面時，能不能在有限時間內決定讓誰進去」；bounded waiting 看的是「**我**提出要求之後，別人最多能插隊幾次」。

<div id="ex-115-q1d"></div>

!!! example "115 Q1d（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (d) Any solution to the \_\_\_\_\_\_ problem must satisfy three requirements of mutual exclusion, progress, and bounded waiting.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(d) 說：＿＿ problem 的任何解法（Any solution）都必須滿足 mutual exclusion、progress、bounded waiting 三個要求，問這是哪一個問題。

    **怎麼解**　mutual exclusion、progress、bounded waiting 三個一起出現，就是上面講的 critical section 三個條件，所以這個問題是 critical-section problem。

    **詳解**　答案是 **critical-section**。critical-section problem 是：設計一套規則（protocol），讓共享資料的 process 合作，一次只有一個 process 在自己的 critical section 裡執行。任何解法都要滿足上面表格的三個條件。

<div class="vq" data-qid="v-115-q1d" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1d.** 同樣是 critical-section problem，改問程式裡各個區段叫什麼。

<div class="en-q" markdown="1">

Fill in the blanks: A segment of code in which a process may be accessing and updating data shared with at least one other process is called its \_\_\_\_\_\_ section. The code that a process executes to request permission to enter this section is called the \_\_\_\_\_\_ section.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　一個 process 的程式分成四段：entry section、critical section、exit section、remainder section。

    **詳解**

    ```
    while (true) {
        entry section
            critical section
        exit section
            remainder section
    }
    ```

    critical section 是存取共享資料的那一段；進去前先執行 entry section 申請許可，出來後執行 exit section 讓別人可以進去，其他的部分是 remainder section。原題的 critical-section problem，就是設計 entry、exit 這兩段的規則。

    **答案**：critical、entry。

</div>

<div id="ex-113-q8b"></div>

!!! example "113 Q8b（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (b) Any solution to the critical-section problem has to meet three requirements, including mutual exclusion, progress, and \_\_\_\_\_\_.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(b) 說：critical-section problem 的任何解法都要滿足三個要求：mutual exclusion、progress 和 ＿＿。跟上一題 [115 Q1(d)](#ex-115-q1d) 是同一句話，只是挖空的地方不同。

    **怎麼解**　三個條件背成一串：mutual exclusion、progress、bounded waiting。題目給了前兩個，缺的是第三個。

    **詳解**　答案是 **bounded waiting**：一個 process 提出要進 critical section 的要求之後、真的進去之前，其他 process 能先進去的次數有上限，所以它不會一直被插隊、不會餓死。

<div class="vq mcq" data-ans="2" data-qid="v-113-q8b" markdown="1">

**變化題 113 Q8b.** 同樣是 critical-section 解法的三個條件，判斷一個寫法違反哪一個。

<div class="en-q" markdown="1">

Two processes P0 and P1 share a variable `turn`, initially 0. Process Pi (where j = 1 − i) executes:

```
while (true) {
    while (turn != i)
        ;   /* do nothing */
    /* critical section */
    turn = j;
    /* remainder section */
}
```

This solution guarantees mutual exclusion. Which other requirement does it violate?

</div>

1. Mutual exclusion
2. Progress
3. Bounded waiting
4. None of them

??? quiz "看答案"
    **怎麼解**　這是「嚴格輪流」：一定要 P0、P1、P0、P1 交替進去。想想如果 P1 在 remainder section 裡待很久、根本不想進去，P0 想連續進兩次會怎樣。

    **詳解**　P0 進出一次後把 turn 設成 1。如果 P1 正在 remainder section 做別的事，一直不進 critical section，turn 就一直是 1，P0 再想進去也進不去。critical section 明明空著，想進去的 P0 卻被一個不想進去的 process 擋住，違反 progress。bounded waiting 倒是成立：最多等對方進去一次。

    **答案**：B（progress）。

</div>

<div data-qid="u2-0-cond" markdown="1">

<div markdown="1">

**觀念題 2.** 兩個 process 共用一個變數 `turn`（一開始是 0），process i 這樣進 critical section（j 是另一個）。三個條件各滿足嗎？

```c
while (turn != i)
    ;          /* 不是我的回合就等 */
/* critical section */
turn = j;      /* 把回合交給對方 */
```

</div>

??? quiz "看答案"
    - **mutual exclusion：滿足**。turn 只能是 0 或 1，只有那一個能通過 while。
    - **progress：不滿足**。兩人一定要**輪流**進去：如果 j 根本不想進去，i 做完一次之後 turn ＝ j，i 想再進去就只能等 j，而 j 永遠不會來。裡面沒人，i 卻進不去。
    - **bounded waiting：滿足**。i 提出要求後，最多等 j 進去一次就輪到 i。

    這個寫法叫 strict alternation。Peterson 的做法就是在它上面加 `flag`，讓「對方不想進去」時可以直接進去，補上 progress。

</div>

#### 為什麼「先檢查 lock，再把它設成佔用」不行？

最直覺的寫法：

```c
while (lock == 1)
    ;          /* wait */
lock = 1;
/* critical section */
lock = 0;
```

「檢查」和「設定」是兩個動作，中間可以被切換：

| 時間 | Thread 1 | Thread 2 | lock |
|---|---|---|---|
| 1 | 檢查：lock 是 0，可以進 | | 0 |
| 2 | | 檢查：lock 還是 0，可以進 | 0 |
| 3 | lock ＝ 1，進去 | | 1 |
| 4 | | lock ＝ 1，也進去 | 1 |

兩個都在 critical section 裡，**違反 mutual exclusion**。問題出在「檢查」和「設定」之間有空檔。

#### Peterson's solution：兩個人互相禮讓

只用一般的讀寫，兩個 process（i 和 j）也能做到。共用兩個變數：`flag[i]` 表示「i 想進去」，`turn` 表示「輪到誰」。

```c
/* process i; the other is j */
flag[i] = true;
turn = j;
while (flag[j] && turn == j)
    ;          /* wait */
/* critical section */
flag[i] = false;
```

**白話**：我舉手說想進去，然後**把機會先讓給對方**（turn ＝ j）。只有在「對方也舉手、而且輪到對方」時我才等。

- **mutual exclusion**：兩個都舉手時，turn 只能是 i 或 j 其中一個（後寫的那個會蓋掉先寫的），所以只有一個人能通過 while。
- **progress**：對方沒舉手（flag[j] 是 false），我馬上就能進去。
- **bounded waiting**：對方出來會把 flag 放下；就算它馬上又想進去，也會先把 turn 讓給我，所以我最多等它一次。

（現代 CPU 會重排記憶體存取，實際上要配合 memory barrier 才保證正確；考試照課本的三個性質論證即可。）

#### 硬體怎麼幫忙：不可分割的指令

所以要把「檢查」和「設定」合成一步，中間不能被插隊。CPU 提供這種**不可分割（atomic）**的指令：執行到一半不會被中斷，多顆 CPU 同時做也會被硬體排成一個一個來。

```c
/* 硬體一次做完：回傳舊值，同時把 *target 設成 true */
bool test_and_set(bool *target) {
    bool rv = *target;
    *target = true;
    return rv;
}

/* 用它做 lock（lock 一開始是 false） */
while (test_and_set(&lock))
    ;          /* 舊值是 true：別人拿著 */
/* critical section */
lock = false;
```

- 讀到舊值 false → 你搶到 lock 了（它同時變成 true）。
- 讀到舊值 true → 別人已經拿走了，繼續等。

另一個常見的指令是 `compare_and_swap(&v, expected, new)`：v 等於 expected 時才改成 new，回傳 v 原本的值（寫法見[考古題變化題 1](#u2-exam)）。這兩種 lock 都滿足 mutual exclusion，但**不保證 bounded waiting**：lock 放開時誰先搶到看運氣，某個 process 可能一直搶輸。

<div class="mcq" data-ans="3" data-qid="u2-0-tas" markdown="1">

**觀念題 3.** lock 一開始是 false。T1 先呼叫 `test_and_set(&lock)`，接著 T2 也呼叫。兩次分別回傳什麼？誰進得去？

1. 都回傳 false，兩個都進去
2. T1 回傳 true、T2 回傳 false，T2 進去
3. T1 回傳 false、T2 回傳 true，T1 進去、T2 等
4. 都回傳 true，兩個都等

??? quiz "看解析"
    **C**。test_and_set 回傳的是**舊值**：T1 看到 false（沒人拿），同時把 lock 設成 true，進去；T2 看到的舊值已經是 true，只好在 while 裡繼續等，直到 T1 把 lock 設回 false。

</div>

#### semaphore：停車場的剩餘車位

semaphore 是一個整數，像停車場門口的「剩餘車位」看板，只能用兩個不可分割的操作改它：

```c
wait(S) {               /* 也叫 P() */
    S->value--;
    if (S->value < 0) { /* 沒車位 */
        add this process to S->list;
        sleep();        /* 排隊睡覺 */
    }
}
signal(S) {             /* 也叫 V() */
    S->value++;
    if (S->value <= 0) { /* 有人在排 */
        remove a process P from S->list;
        wakeup(P);      /* 叫醒一個 */
    }
}
```

- **值是正的**：還剩幾個車位，也就是還可以讓幾個人直接進去。
- **值是負的**：有幾個人在排隊，例如 −2 就是 2 個人在等。
- 初始值 1 的叫 **binary semaphore**，就是一把 lock（一次一台車）；初始值 $n$ 的叫 **counting semaphore**，可以管理 $n$ 份資源。
- 初始值 0 可以用來**排先後**：P2 先 `wait` 會被擋住，等 P1 做完某件事 `signal` 才放行。

<div data-qid="u2-0-sem" markdown="1">

**觀念題 4.** semaphore S 初始值 2。依序發生：P1 `wait(S)`、P2 `wait(S)`、P3 `wait(S)`、P1 `signal(S)`、P4 `wait(S)`。寫出每一步之後 S 的值，最後誰在 critical section 裡、誰在等？

??? quiz "看答案"
    | 動作 | S | 說明 |
    |---|---|---|
    | P1 wait | 1 | 進去 |
    | P2 wait | 0 | 進去 |
    | P3 wait | −1 | 沒位子，P3 排隊 |
    | P1 signal | 0 | P1 離開；值還 ≤ 0，表示有人在排隊，叫醒 P3，P3 進去 |
    | P4 wait | −1 | 沒位子，P4 排隊 |

    最後 **P2、P3 在裡面，P4 在等**，S ＝ −1（負 1 表示 1 個在排隊）。我用程式照上面的定義模擬過，每一步的值都一樣。

</div>

#### 生產者－消費者：三個 semaphore 各管什麼？

<figure class="fig">
<svg viewBox="0 0 360 170" role="img" aria-label="生產者把資料放進 5 格的 buffer，消費者從 buffer 拿走。現在 3 格有資料、2 格是空的，所以 full 是 3、empty 是 2；mutex 是 1，保證同時只有一個人在動 buffer。">
<rect class="fc" x="90" y="60" width="36" height="40"/>
<text x="108.0" y="80.0" text-anchor="middle" dominant-baseline="central" class="sm">資料</text>
<rect class="fc" x="126" y="60" width="36" height="40"/>
<text x="144.0" y="80.0" text-anchor="middle" dominant-baseline="central" class="sm">資料</text>
<rect class="fc" x="162" y="60" width="36" height="40"/>
<text x="180.0" y="80.0" text-anchor="middle" dominant-baseline="central" class="sm">資料</text>
<rect class="box" x="198" y="60" width="36" height="40"/>
<rect class="box" x="234" y="60" width="36" height="40"/>
<text x="180.0" y="46" text-anchor="middle" class="sm">buffer（5 格）</text>
<rect class="fb" x="6" y="62" width="64" height="36" rx="8"/>
<text x="38" y="80" text-anchor="middle" dominant-baseline="central">生產者</text>
<line class="arw" x1="70.0" y1="80.0" x2="79.0" y2="80.0"/>
<polygon class="ah" points="88.0,80.0 79.0,85.0 79.0,75.0"/>
<rect class="fa" x="290" y="62" width="64" height="36" rx="8"/>
<text x="322" y="80" text-anchor="middle" dominant-baseline="central">消費者</text>
<line class="arw" x1="272.0" y1="80.0" x2="279.0" y2="80.0"/>
<polygon class="ah" points="288.0,80.0 279.0,85.0 279.0,75.0"/>
<text x="144" y="128" text-anchor="middle" class="tc">full ＝ 3</text>
<text x="234" y="128" text-anchor="middle" class="sm">empty ＝ 2</text>
<text x="180" y="156" text-anchor="middle" class="sm">mutex ＝ 1：同時只有一個人在動 buffer</text>
</svg>
<figcaption>empty 數空格、full 數有資料的格子，mutex 讓兩邊不會同時改 buffer</figcaption>
</figure>

`empty`（空格數，初始 $n$）、`full`（有資料的格數，初始 0）、`mutex`（保護 buffer，初始 1）：

```c
/* producer */
wait(empty);
wait(mutex);
/*   put item into buffer */
signal(mutex);
signal(full);

/* consumer */
wait(full);
wait(mutex);
/*   take item from buffer */
signal(mutex);
signal(empty);
```

- buffer 滿了（empty ＝ 0）：生產者卡在 `wait(empty)`，等消費者拿走一個、`signal(empty)`。
- buffer 空了（full ＝ 0）：消費者卡在 `wait(full)`。

!!! trap "常考：wait 的順序不能反"
    生產者如果寫成先 `wait(mutex)` 再 `wait(empty)`：buffer 滿的時候，它**拿著 mutex** 卡在 `wait(empty)`；消費者要先拿 mutex 才能拿資料，也卡住，兩邊永遠等下去，就是**死結**（[單元 3](#u3)）。所以要先等「有沒有空間」，再拿 mutex。

<div data-qid="u2-0-pc" markdown="1">

**觀念題 5.** buffer 有 3 格，一開始是空的（empty ＝ 3、full ＝ 0、mutex ＝ 1）。生產者連續放了 3 個，接著想放第 4 個。(a) 第 4 次會卡在哪一行？(b) 消費者拿走一個（做完 `signal(empty)`），生產者被叫醒、放進第 4 個之後，empty、full 各是多少？

??? quiz "看答案"
    - **(a) 卡在 `wait(empty)`**：放完 3 個後 empty ＝ 0、full ＝ 3。第 4 次的 `wait(empty)` 把 empty 減成 −1（1 個在等），生產者睡覺。它還沒碰 mutex，所以消費者可以正常拿東西，不會死結。
    - **(b)**：消費者 `wait(full)` 讓 full 變 2，拿走一個後 `signal(empty)` 讓 empty 從 −1 回到 0、叫醒生產者；生產者放進第 4 個，再 `signal(full)` 讓 full 回到 3。最後 **empty ＝ 0、full ＝ 3**（buffer 又滿了）。

</div>

#### busy waiting 和 blocking 差在哪？

- **busy waiting（spinlock）**：一直跑迴圈檢查，等的時候還佔著 CPU。等很短時（多處理器、critical section 很短）反而好，因為不用 context switch。
- **blocking**：semaphore 的 `wait()` 拿不到時，把自己放進 semaphore 的等待佇列、讓出 CPU；`signal()` 時再被叫醒放回 ready queue。等很久時比較省 CPU。

<div class="mcq" data-ans="2" data-qid="u2-0-busy" markdown="1">

**觀念題 6.** 單核心 CPU 上，T1 拿著一個 spinlock，T2 也想要，開始 busy waiting。接下來會怎樣？

1. T2 很快就拿到 lock，因為 spinlock 不用 context switch
2. T2 會空轉到自己的時間片用完；這段時間 T1 根本沒在跑、放不了 lock，CPU 全浪費了
3. T1 會被 T2 強迫放開 lock
4. 會立刻發生死結

??? quiz "看解析"
    **B**。單核心同一時間只有一個 thread 在跑：T2 空轉時，T1 不在 CPU 上，不可能把 lock 放掉。所以單核心上 busy waiting 是純浪費，應該用會讓出 CPU 的 blocking 寫法；spinlock 只適合多核心、critical section 很短的情況。

</div>

#### readers–writers：讀可以一起，寫要獨佔

很多人讀同一份資料不會出事，但有人在寫的時候，誰都不能讀、也不能有第二個人寫。第一種解法（readers 優先），`rw_mutex`、`mutex` 初始 1，`read_count` 初始 0：

```c
/* writer */
wait(rw_mutex);
/*   寫 */
signal(rw_mutex);

/* reader */
wait(mutex);          /* 保護計數 */
read_count++;
if (read_count == 1)  /* 第一個 */
    wait(rw_mutex);   /* 擋 writer */
signal(mutex);
/*   讀 */
wait(mutex);
read_count--;
if (read_count == 0)  /* 最後一個 */
    signal(rw_mutex); /* 放 writer */
signal(mutex);
```

- reader 們共用一張「通行證」rw_mutex：第一個 reader 拿走，最後一個 reader 歸還，中間進來的 reader 不用再拿，所以可以一起讀。
- `mutex` 只是保護 `read_count` 這個計數，不然兩個 reader 同時 `read_count++` 又是 race condition。
- **缺點**：只要一直有 reader 進來，read_count 就不會變回 0，writer 永遠輪不到（starvation）。第二種解法（writers 優先）反過來：有 writer 在等時，新的 reader 不能進去，換成 reader 可能餓死。

<div data-qid="u2-0-rw" markdown="1">

**觀念題 7.** 用上面的 readers 優先解法。R1、R2 正在讀；writer W 來了；接著 R3 也來了。(a) W 和 R3 誰先進去？(b) 什麼時候 W 才進得去？(c) R3 進去之後 read_count 是多少？

??? quiz "看答案"
    - **(a) R3 先進去**：rw_mutex 已經被第一個 reader R1 拿走，W 卡在 `wait(rw_mutex)`；R3 只要把 read_count 加 1，不用拿 rw_mutex，直接進去讀。
    - **(b)**：要等 R1、R2、R3 **全部**讀完，最後一個離開的 reader 把 read_count 減到 0、`signal(rw_mutex)`，W 才進得去。
    - **(c)** read_count ＝ **3**。只要 reader 一直來，W 就一直等，這就是 writer 的 starvation。

</div>

!!! read "還不懂？看別人怎麼講"
    - **講義**：[周志遠講義下載頁](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999)的 Ch6 Process Synchronization。裡面的 producer／consumer 例子，counter 最後可能是 4、5 或 6（正確應該是 5），跟這節 `counter++` 的交錯是同一件事。
    - **影片**：[周志遠・作業系統播放清單](https://www.youtube.com/playlist?list=PLS0SUwlYe8cxj8FCPRoPHAehIiN9Vo6VZ)的 Process Synchronization 單元。

#### 換你試試

**T-1.** counter ＝ 0，兩個 thread 各做一次 `counter++`，沒有 lock，最後可能是多少？

??? quiz "看答案"
    **2**：一個 thread 做完三步，另一個才開始。

    **1**：兩個都先讀到 0，各自加 1 得 1，再先後寫回 1，其中一次加法被蓋掉（跟觀念課的表一樣）。

**T-2.** semaphore 初始值 3，有 5 個行程依序呼叫 `wait()`，幾個會被擋住？

??? quiz "看答案"
    每次 `wait()` 減 1：$3\to2\to1\to0\to-1\to-2$。前 3 個減完還 $\ge0$，直接進去；第 4、5 個減完是負的，要排隊 → **2 個**被擋住。負多少，就有幾個在排隊。

**T-3.** 為什麼在多處理器上，「關掉中斷」不能保護 critical section？

??? quiz "看答案"
    關中斷只影響自己這顆 CPU，其他 CPU 照樣可以同時執行同一段 critical section。

### 2.1 考古題觀念：一個一個講清楚 {#u2-1}

| 觀念 | 考過的題目 | 講解在哪 |
|---|---|---|
| race condition | [114 Q8c](#ex-114-q8c) 填空；[112 Q9e、107 Q1(2)](#ex-114-q8c) 問答 | [2.0](#u2-0) 觀念題 1 |
| critical section 的三個條件 | [113 Q8b](#ex-113-q8b)、[115 Q1d](#ex-115-q1d) 填空；[105 Q1(3)、107 Q1(3)](#ex-105-q1-3) 問答 | [2.0](#u2-0) 觀念題 2 |
| 三種硬體支援 | [114 Q6a](#ex-114-q6a) | 下面 |
| mutex、semaphore、condition variable | [112 Q5b](#ex-112-q5b) | 下面 |
| priority inversion | [105 Q1(1)、107 Q1(5)](#ex-105-q1-1) | [2.2](#u2-more) |
| Pthreads 的同步工具 | [104 Q8(1)](#ex-104-q8-1) | [2.2](#u2-more) |
| two-phase locking | [104 Q8(3)](#ex-104-q8-3) | [2.2](#u2-more) |

#### 三種硬體支援（114 Q6a）

**hardware instructions**（test_and_set、compare_and_swap）在 [2.0](#u2-0) 講過了。另外兩種：

- **memory barrier 為什麼需要**：現代 CPU 和編譯器為了快，可能把彼此無關的讀寫**換順序**執行。例如 thread 1 寫 `x = 100; flag = true;`，thread 2 等到 `flag` 是 true 才讀 x。如果 thread 1 的兩個寫入被換了順序，thread 2 可能看到 flag 是 true、x 卻還是舊值。在兩個寫入中間放一個 memory barrier，就保證 x 先寫好、而且別的處理器看得到，才寫 flag。
- **atomic variable**：例如 `increment(&count)` 由硬體（通常用 compare_and_swap 重試）保證一次做完，很多 thread 同時加也不會掉數。但它只保護「這一個變數的這一個動作」，好幾個變數要一起改時，還是要用 lock。

<div id="ex-114-q6a"></div>

!!! example "114 Q6a（6%）"
    <div class="en-q" markdown="1">

    6\. (a) (6%) There are three common types of hardware support to address the critical-section problem. Please briefly explain them.

    <div class="dim" markdown="1">

    (b) (4%) Please explain two fundamental IPC (inter-process communication) models.

    </div>

    </div>

    **這題在問什麼**　解決（address）critical-section problem 的硬體支援（hardware support）常見有三種，要寫出這三種，並各簡短說明（briefly explain）。6 分三種，每種 2 分：名稱加一兩句它做什麼。淡色的 (b) 問 IPC，在 [1.1](#ex-114-q6b) 詳解。

    **怎麼解**

    1. 三個名稱照恐龍書的順序：memory barriers、hardware instructions、atomic variables。
    2. 每個寫一兩句：它保證什麼、怎麼幫忙解決 critical-section problem。hardware instructions 要舉出 `test_and_set()` 和 `compare_and_swap()` 兩個例子。

    **詳解**

    1. **memory barriers（memory fences）**：強制之前的記憶體操作都完成、讓其他處理器看得到，才往下執行。
    2. **hardware instructions**：`test_and_set()`、`compare_and_swap()` 這類**不可分割（atomic）**的指令，可以用來實作 lock。
    3. **atomic variables**：對整數、布林值提供不可分割的更新操作（例如 atomic increment）。

    三種各在防什麼，見上面的說明；用 `test_and_set()` 做 lock 的寫法在 [2.0](#u2-0)。

<div class="vq" data-qid="v-114-q6a" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q6a.** 同樣是解決 critical-section problem 的硬體做法，改問「關中斷」為什麼只適合單一處理器。另外 [2.5 考古變化 1](#q-u2-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Explain why disabling interrupts can solve the critical-section problem on a single-processor system, but is not a good solution on a multiprocessor system.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　單一處理器上，process 在 critical section 裡會被打斷，是因為中斷（例如 timer 讓排程器換人）。多處理器上，別的 CPU 本來就在同時執行。

    **詳解**

    - 單一處理器：修改共享變數前把中斷關掉，目前的指令序列就不會被搶先，別的 process 根本沒機會執行，自然不會同時進 critical section。
    - 多處理器：關掉自己這顆 CPU 的中斷，其他 CPU 上的 process 照樣在跑，還是可能同時存取共享資料。要關掉所有 CPU 的中斷，得送訊息給每一顆處理器，很花時間，會拖慢每次進 critical section；系統時鐘如果靠中斷更新也會受影響。所以多處理器要用原題講的 `test_and_set()`、`compare_and_swap()` 這類原子指令。

    **答案**：單一處理器關中斷就不會被搶先；多處理器上其他 CPU 照樣執行，關掉所有 CPU 的中斷又太慢。

</div>

<div class="mcq" data-ans="1" data-qid="u2-1-hw" markdown="1">

**觀念題 8.** memory barrier（memory fence）的作用是什麼？

1. 保證它之前的記憶體讀寫都做完、其他處理器也看得到，才執行它之後的讀寫
2. 讓下一條指令變成不可分割
3. 關掉這顆 CPU 的中斷
4. 把整塊記憶體鎖住，不讓別的處理器存取

??? quiz "看解析"
    **A**。它解決的是「CPU 或編譯器把讀寫換順序」造成的問題（例如上面先寫了 flag 才寫 x）。B 是 test_and_set、compare_and_swap 這類指令做的事；C 只對單核心有用；D 不是 memory barrier。

</div>

#### mutex、semaphore、condition variable（112 Q5b）

- **mutex lock**：只有兩個狀態（可用、被拿走）。`acquire()` 拿、`release()` 放，**誰拿的誰放**。用來保護 critical section。
- **semaphore**：一個整數（[2.0](#u2-0)），`wait()` 減 1、`signal()` 加 1。初始 1 當 lock 用；初始 n 管理 n 份資源；初始 0 用來排先後。跟 mutex 不同，**signal 可以由別的 process 做**。
- **condition variable**：讓 thread 等「某個條件成立」，例如「buffer 不是空的」。它沒有計數，只有一個等待佇列：
    - `x.wait()`：把自己掛在 x 的佇列上睡覺（同時放開保護共享資料的 lock）。
    - `x.signal()`：叫醒 x 佇列上的一個；**佇列是空的時候什麼都不會發生**，signal 不會被「記住」，這是它跟 semaphore 最大的差別。（我實際跑過：沒人在等時先 signal，之後才來等的 thread 等不到，一直到逾時。）
- **monitor**：condition variable 原本的家。monitor 是一種程式結構，把共享資料和操作它的函式包在一起，**同一時間只有一個 process 能在 monitor 裡執行**，所以裡面的程式自動互斥；要等條件時才用 condition variable。

<div id="ex-112-q5b"></div>

!!! example "112 Q5b（3%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    5\. (a) (7%) What are the seven common components in a process control block?

    </div>

    (b) (3%) What are the purposes of mutex, semaphore, and condition variable?

    </div>

    **這題在問什麼**　mutex、semaphore、condition variable 這三個同步工具，各是用來做什麼的（purposes）。3 分三個工具，每個寫出「它是什麼、用在哪裡、怎麼操作」一兩句就夠了。淡色的 (a) 問 PCB，在 [1.1](#ex-112-q5a) 詳解。

    **怎麼解**

    1. 每個工具寫一句用途：mutex 保護 critical section；semaphore 是計數器，管理 n 份資源或安排先後順序；condition variable 讓 thread 等某個條件成立。
    2. 寫出操作的名稱：acquire／release、wait／signal、wait／signal。
    3. 有空再補一句差別：semaphore 的 signal 會被記住（計數加 1），condition variable 沒人在等的時候 signal 等於沒做。

    **詳解**

    - **mutex lock**：保護 critical section，`acquire()` 進去、`release()` 出來，一次只有一個人持有。
    - **semaphore**：一個整數計數器，`wait()` 減 1（不夠就等）、`signal()` 加 1。binary semaphore 可當 lock 用；counting semaphore 可以管理 $n$ 份資源或用來做先後順序。
    - **condition variable**：在 monitor（或搭配 mutex）中，讓 thread 等待某個**條件**成立（`wait()`），條件改變時由別人 `signal()` 叫醒。

<div class="vq" data-qid="v-112-q5b" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q5b.** 同樣是 semaphore 的用途，實際用 counting semaphore 算算看。另外 [2.5 考古變化 2](#q-u2-exam-2) 也改自這題。

<div class="en-q" markdown="1">

A counting semaphore S is initialized to 3 and is used to control access to a resource with three identical instances. Each of five processes executes `wait(S)`, uses the resource, and then executes `signal(S)`.

(a) At most how many processes can be using the resource at the same time?

(b) In an implementation where a negative value of S means that processes are waiting, suppose that S = −2 at some moment. How many processes are waiting on S?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　counting semaphore 的初值就是資源的個數。wait 減 1，結果小於 0 就要等；在允許負值的實作裡，負值的絕對值就是等待中的 process 數。

    **詳解**　(a) 3 個。前三個 `wait(S)` 把 S 從 3 減到 0，都可以進去；第 4 個 `wait(S)` 之後 S 是 −1，要等。

    (b) 2 個。S 是 −2 表示 S 的等待佇列裡有 2 個 process，例如五個都呼叫了 wait，三個在用、兩個在等。每有一個 `signal(S)`，S 加 1，喚醒一個等待中的 process。

    初值是 1 的 semaphore（binary semaphore）就跟 mutex lock 一樣，一次只讓一個 process 進去。

    **答案**：(a) 3 個；(b) 2 個。

</div>

<div class="mcq" data-ans="3" data-qid="u2-1-cv" markdown="1">

**觀念題 9.** 沒有任何 thread 在等的時候，T1 呼叫 condition variable x 的 `x.signal()`，之後 T2 才呼叫 `x.wait()`。T2 會怎樣？如果換成 semaphore（初始 0，先 `signal` 再 `wait`）呢？

1. 兩種都會直接通過
2. 兩種都會卡住
3. condition variable：T2 會卡住（先前的 signal 沒被記住）；semaphore：T2 直接通過（值已經是 1）
4. condition variable：T2 直接通過；semaphore：T2 會卡住

??? quiz "看解析"
    **C**。condition variable 沒有計數，沒人在等時的 signal 等於沒做；semaphore 的 signal 會把值加 1 存起來，之後的 wait 減成 0 就直接通過。所以用 condition variable 一定要搭配一個「條件」判斷要不要等，例如 `while (count == 0) x.wait();`，不能只靠 signal 的次數。

</div>

### 2.2 同步的考古題補充：priority inversion、thread 的同步工具、two-phase locking {#u2-more}

104、105、107 年考過的同步觀念題。

#### priority inversion：低優先權的擋住高優先權的

三個 process，優先權 L ＜ M ＜ H：

1. L 拿到一把 lock R。
2. H 也要 R，只好等 L 放開。
3. M 不需要 R，但優先權比 L 高，把 L 搶走（preempt）。
4. L 跑不了、放不開 R，H 就一直等。**H 實際上被優先權比它低的 M 擋住了。**

1997 年火星探測車 Mars Pathfinder 就因為這個問題一直重開機。

**解法：priority inheritance（優先權繼承）**：L 持有 H 在等的資源時，**暫時繼承 H 的優先權**，M 就搶不走 L；L 放開 R 之後恢復原本的優先權，H 馬上拿到 R。另一種解法是 priority ceiling：拿到某個 lock 的人，優先權直接提高到「所有可能用這個 lock 的人裡最高的」。

<div id="ex-105-q1-1"></div>

!!! example "105 Q1(1)（4%）、107 Q1(5)（2%）"
    <div class="en-q" markdown="1">

    1\. **[Process and Synchronization: 10%]**

    (1) What is the priority inversion problem? How can we solve this problem? (4%)

    <div class="dim" markdown="1">

    (2) Please explain how a deadlock avoidance scheme works? (3%)

    (3) Please give three necessary conditions for any solution to the critical-section problem. (3%)

    </div>

    </div>

    <div class="en-q" markdown="1">

    1\. **[Process Management: 15%]**

    <div class="dim" markdown="1">

    (1) Explain the two basic models of inter-process communication. (4%)

    (2) When will a race condition occur? (2%)

    (3) What are the three requirements that a critical-section solution should meet? (3%)

    (4) What is the difference between deadlock prevention and deadlock avoidance? (4%)

    </div>

    (5) When will priority inversion occur in process synchronization? (2%)

    </div>

    **這題在問什麼**　兩題都考 priority inversion（優先權反轉）。105 問它是什麼問題（What is）、怎麼解決（How can we solve），4 分；107 問它在 process 同步裡什麼時候會發生（When will ... occur），2 分。

    淡色的部分在別處：105 Q1 的 (2) 在 [3.2](#ex-107-q1-4)、(3) 在 [2.2](#ex-105-q1-3)；107 Q1 的 (1) 在 [1.1](#ex-114-q6b)、(2) 在 [2.0](#ex-114-q8c)、(3) 在 [2.2](#ex-105-q1-3)、(4) 在 [3.2](#ex-107-q1-4)。

    **怎麼解**

    1. 寫出三個角色：高（H）、中（M）、低（L）優先權的 process。
    2. 照順序說：L 拿著 lock → H 也要這把 lock，只好等 → M 不需要 lock，但優先權比 L 高，把 L 搶走 → L 放不了 lock，H 被 M 間接擋住。
    3. 107 問「什麼時候發生」：搶先式（preemptive）的優先權排程下，高優先權的要等低優先權的手上的資源，而低的又被中間優先權的搶走。所以至少要有三個優先權等級。
    4. 105 還問怎麼解決：priority inheritance，要寫出「暫時繼承、放開資源後恢復」兩個動作。

    **詳解**　高優先權的 process 在等一個被低優先權 process 持有的資源，而低優先權的又被中優先權的搶走 CPU，結果高優先權的被中優先權的擋住。發生的條件：有共享資源（lock）、搶先式的優先權排程、三個以上不同優先權的 process。解法是 priority inheritance：持有資源的低優先權 process 暫時繼承等待者的高優先權，用完資源再恢復。

<div class="vq mcq" data-ans="2" data-qid="v-105-q1-1" markdown="1">

**變化題 105 Q1(1).** 同樣是 priority inversion，選出解決它的那個方法。另外 [2.5 考古變化 3](#q-u2-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A low-priority process L holds a lock needed by a high-priority process H, while a medium-priority process M preempts L. Which technique solves this problem by temporarily raising L's priority to that of H until L releases the lock?

</div>

1. Aging
2. Priority-inheritance protocol
3. Round-robin scheduling
4. Rate-monotonic scheduling

??? quiz "看答案"
    **怎麼解**　題目描述的就是 priority inversion：H 被比較低的 M 間接卡住。解法是讓拿著 lock 的 L 暫時借用 H 的 priority，M 就搶不走 CPU。

    **詳解**　priority-inheritance protocol：正在使用 H 所需資源的 process（這裡是 L），暫時繼承等待者中最高的 priority，直到用完資源；放掉 lock 後恢復原本的 priority，H 拿到 lock 先跑。aging 是解決 starvation 的；round-robin、rate-monotonic 是排程演算法，不處理 lock 造成的反轉。1997 年的火星探測車 Mars Pathfinder 就遇到 priority inversion，打開 priority inheritance 才解決。

    **答案**：B（priority-inheritance protocol）。

</div>

<div class="mcq" data-ans="3" data-qid="u2-more-pi" markdown="1">

**觀念題 10.** 只有兩個 process：高優先權 H 和低優先權 L。L 拿著 lock，H 在等這把 lock。這是不是課本說的 priority inversion？

1. 是，因為高的在等低的
2. 是，而且一定要用 priority inheritance 解決
3. 還不是：H 等 L 用完 lock 是正常的互斥；要有中優先權的 M 把 L 搶走，H 才會被跟它無關的 M 拖住
4. 不是，因為 H 可以直接搶走 lock

??? quiz "看解析"
    **C**。H 等 L 放開 lock 只是正常的互斥，等的時間就是 L 的 critical section。priority inversion 的關鍵是第三個角色 M：M 不需要那把 lock，卻因為優先權比 L 高而一直佔著 CPU，讓 L 放不了 lock，H 被迫等 M。所以答題一定要寫出三個角色。

</div>

<div id="ex-105-q1-3"></div>

!!! example "105 Q1(3)（3%）、107 Q1(3)（3%）"
    <div class="en-q" markdown="1">

    1\. **[Process and Synchronization: 10%]**

    <div class="dim" markdown="1">

    (1) What is the priority inversion problem? How can we solve this problem? (4%)

    (2) Please explain how a deadlock avoidance scheme works? (3%)

    </div>

    (3) Please give three necessary conditions for any solution to the critical-section problem. (3%)

    </div>

    <div class="en-q" markdown="1">

    1\. **[Process Management: 15%]**

    <div class="dim" markdown="1">

    (1) Explain the two basic models of inter-process communication. (4%)

    (2) When will a race condition occur? (2%)

    </div>

    (3) What are the three requirements that a critical-section solution should meet? (3%)

    <div class="dim" markdown="1">

    (4) What is the difference between deadlock prevention and deadlock avoidance? (4%)

    (5) When will priority inversion occur in process synchronization? (2%)

    </div>

    </div>

    **這題在問什麼**　兩題問的是同一件事：critical-section problem 的任何解法都要滿足的三個條件（105 說 necessary conditions，107 說 requirements），各 3 分。要寫出三個名稱，各加一句意思。填空題 [115 Q1(d)](#ex-115-q1d)、[113 Q8(b)](#ex-113-q8b) 考的也是這三個。

    淡色的部分在別處：105 Q1 的 (1) 在 [2.2](#ex-105-q1-1)、(2) 在 [3.2](#ex-107-q1-4)；107 Q1 的 (1) 在 [1.1](#ex-114-q6b)、(2) 在 [2.0](#ex-114-q8c)、(4) 在 [3.2](#ex-107-q1-4)、(5) 在 [2.2](#ex-105-q1-1)。

    **怎麼解**

    1. 寫出三個名稱：mutual exclusion、progress、bounded waiting。
    2. 每個寫一句「保證什麼」：一次最多一個人在裡面；沒人在裡面時，不能一直不決定讓誰進去；提出要求之後，被別人插隊的次數有上限。

    **詳解**　mutual exclusion、progress、bounded waiting，意思見 [2.0](#u2-0)。照課本的定義：

    - **mutual exclusion**：一個 process 在自己的 critical section 裡執行時，其他 process 都不能在它們的 critical section 裡執行。
    - **progress**：沒有 process 在 critical section 裡、又有 process 想進去時，只有不在 remainder section 的 process 能參與決定下一個誰進去，而且這個決定不能無限期拖延。
    - **bounded waiting**：一個 process 提出要求之後、獲准進去之前，其他 process 能先進去的次數有上限。

<div class="vq" data-qid="v-105-q1-3" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q1(3).** 同樣是 critical-section 解法的三個條件，把 Peterson's solution 改錯一個地方，看哪個條件被破壞。另外 [2.5 考古變化 4](#q-u2-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Peterson's solution for two processes Pi and Pj (where j = 1 − i) is:

```
flag[i] = true;
turn = j;
while (flag[j] && turn == j)
    ;
/* critical section */
flag[i] = false;
/* remainder section */
```

Suppose that the second line is changed to `turn = i;`. Which requirement of the critical-section problem is violated? Give an execution sequence that shows it.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　原本的 `turn = j` 是「讓對方先」：兩個人同時想進去時，最後寫 turn 的那一方會讓步。改成設給自己以後，看看兩個人是不是都能通過 while。

    **詳解**　違反 mutual exclusion：

    1. P0：flag[0] = true，turn = 0。
    2. P0 檢查「flag[1] && turn == 1」：flag[1] 還是 false，通過，進入 critical section。
    3. P1：flag[1] = true，turn = 1。
    4. P1 檢查「flag[0] && turn == 0」：turn 是 1，條件不成立，也通過，進入 critical section。

    兩個 process 同時在 critical section 裡。原本的寫法在第 3 步會把 turn 設成 0，P1 的條件「flag[0] && turn == 0」成立，就會在 while 等。

    **答案**：mutual exclusion（兩個 process 可以同時進 critical section）。

</div>

<div id="ex-104-q8-1"></div>

!!! example "104 Q8(1)（6%）"
    <div class="en-q" markdown="1">

    8\. **[Synchronization: 15%]**

    (1) Please explain the three synchronization mechanisms for threads to access a shared data item in UNIX systems. (6%)

    <div class="dim" markdown="1">

    (2) Suppose that three processes P1, P2, and P3 respectively have timestamps 17, 25, and 30, and P2 currently holds a resource requested by both P1 and P3. Please give the results of wait-die and wound-wait schemes used to handle deadlocks. (4%)

    (3) Please explain how the two-phase locking protocol works to check the correctness of a non-serial schedule for atomic transactions. (5%)

    </div>

    </div>

    **這題在問什麼**　在 UNIX 系統裡，好幾個 thread 要存取同一份共享資料（a shared data item）時，用來同步的三種機制（synchronization mechanisms）是什麼，每種都要解釋。6 分三種，每種 2 分：名稱、怎麼用、用在哪裡。淡色的 (2) 在 [3.2](#ex-104-q8-2)、(3) 在 [2.2](#ex-104-q8-3) 詳解。

    **怎麼解**

    1. UNIX 上寫 thread 用的是 POSIX threads（Pthreads，見 [1.1](#ex-114-q8i)），所以答 Pthreads 提供的同步工具。
    2. Pthreads 標準本身定義的三種是 mutex lock、condition variable、read–write lock。每種寫出函式名稱和用途。
    3. 最後補一句 semaphore：大部分 UNIX 也提供 POSIX semaphore，有的參考答案把它算成三種之一，補上最保險。

    **詳解**　Pthreads 標準（POSIX 1003.1c）提供：

    1. **mutex lock**：`pthread_mutex_lock()`、`pthread_mutex_unlock()`，一次只有一個 thread 能進 critical section。
    2. **condition variable**：`pthread_cond_wait()`、`pthread_cond_signal()`，搭配 mutex 使用，讓 thread 等某個條件成立（例如 buffer 不空）。
    3. **read–write lock**：`pthread_rwlock_rdlock()`、`pthread_rwlock_wrlock()`，可以很多人同時讀，但寫的時候只能一個人。資料讀多寫少時，比 mutex 更能讓大家同時進行。

    另外，**semaphore**（`sem_wait()`、`sem_post()`，計數器，可以管理 n 份資源或控制先後順序）屬於 POSIX 的 real-time 延伸（1003.1b，標頭檔是 `<semaphore.h>`），不在 Pthreads 標準裡，但大部分 UNIX 都有。有些參考答案把三種寫成 mutex、semaphore、condition variable，所以 semaphore 也要會。

<div class="vq" data-qid="v-104-q8-1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q8(1).** 同樣是 Pthreads 的同步工具，改問 condition variable 正確的用法。

<div class="en-q" markdown="1">

A thread waits for a condition using Pthreads as follows:

```
pthread_mutex_lock(&mutex);
while (a != b)
    pthread_cond_wait(&cond_var, &mutex);
pthread_mutex_unlock(&mutex);
```

(a) Why must the mutex be locked before calling `pthread_cond_wait()`?

(b) Why is the condition checked in a `while` loop instead of an `if` statement?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　`pthread_cond_wait()` 做的事：放掉 mutex、讓這個 thread 去睡，被叫醒時再把 mutex 拿回來。被叫醒的時候，條件不一定還成立。

    **詳解**　(a) 條件（a != b）是共享資料，檢查它的時候要有 mutex 保護。不然可能剛檢查完、還沒去睡，別的 thread 就改了資料並發出 signal，這個 signal 就漏掉了。`pthread_cond_wait()` 把「放開 mutex」和「開始等待」當成一個不可分割的動作，被叫醒後先重新拿到 mutex 才回來。

    (b) 被 `pthread_cond_signal()` 叫醒，只代表條件可能變了；從被叫醒到重新拿到 mutex 之間，別的 thread 可能又把條件改回去，而且有些實作會有 spurious wakeup（沒有人 signal 也醒來）。所以醒來後要再檢查一次，用 while 迴圈，條件真的成立才往下做。

    **答案**：(a) 保護條件的檢查，`pthread_cond_wait()` 會原子地放開 mutex 並開始等待；(b) 醒來時條件不一定成立，要用 while 再檢查。

</div>

<div data-qid="u2-more-cond" markdown="1">

**觀念題 11.** `pthread_cond_wait(&cond, &mutex)` 為什麼一定要把 mutex 一起傳進去？呼叫前、等待中、返回後，mutex 各是什麼狀態？

??? quiz "看答案"
    - **呼叫前**：thread 已經拿著 mutex（它剛檢查完共享的條件，例如發現 buffer 是空的）。
    - **等待中**：pthread_cond_wait 會**不可分割地「放開 mutex、開始睡」**，別的 thread 才拿得到 mutex 去改條件（例如放東西進 buffer）。如果睡覺時還拿著 mutex，別人永遠改不了條件，就卡死了。
    - **返回後**：被 signal 叫醒時，它會**先重新拿回 mutex** 才返回，所以接著檢查條件、改共享資料都是安全的。
    - 被叫醒時條件可能又不成立了，所以標準寫法用 while 再檢查一次：`while (count == 0) pthread_cond_wait(&cond, &mutex);`

</div>

#### 交易（transaction）與 two-phase locking

**atomic transaction**：一連串的讀寫要嘛**全部完成**（commit），要嘛**全部取消**（abort、rollback），不會只做一半。例：轉帳時「A 扣錢」和「B 加錢」一定要一起成功。

好幾個交易同時跑時，結果要跟「某種一個接一個做」的結果一樣（serializable）。**two-phase locking（2PL）**：

1. **growing phase**：只能拿 lock，不能放。
2. **shrinking phase**：一旦放了第一把 lock，之後只能放、不能再拿。

遵守 2PL 的排程一定是 **conflict serializable**。缺點：還是可能死結。另一種做法是 [6.1](#ex-113-q7) 的 timestamp-ordering（113 Q7），依 timestamp 決定順序，不用 lock、不會死結，但可能常常 rollback。

<div id="ex-104-q8-3"></div>

!!! example "104 Q8(3)（5%）"
    <div class="en-q" markdown="1">

    8\. **[Synchronization: 15%]**

    <div class="dim" markdown="1">

    (1) Please explain the three synchronization mechanisms for threads to access a shared data item in UNIX systems. (6%)

    (2) Suppose that three processes P1, P2, and P3 respectively have timestamps 17, 25, and 30, and P2 currently holds a resource requested by both P1 and P3. Please give the results of wait-die and wound-wait schemes used to handle deadlocks. (4%)

    </div>

    (3) Please explain how the two-phase locking protocol works to check the correctness of a non-serial schedule for atomic transactions. (5%)

    </div>

    **這題在問什麼**　好幾個 atomic transaction（交易）交錯執行時，排程就不是一個接一個做完（non-serial schedule）。題目問 two-phase locking（2PL）協定怎麼運作，以及它怎麼保證這種交錯的排程是正確的（correctness）。這裡的「正確」指的是 serializable：交錯執行的結果，跟某一種一個接一個執行的順序一樣。淡色的 (1) 在 [2.2](#ex-104-q8-1)、(2) 在 [3.2](#ex-104-q8-2) 詳解。

    **怎麼解**

    1. 先說正確的標準：non-serial schedule 要是 conflict serializable，也就是等價於某個 serial schedule。
    2. 寫 2PL 的規則：存取資料前要先拿 lock（讀拿 shared lock、寫拿 exclusive lock），而且每個交易分成兩個階段：growing phase 只拿不放、shrinking phase 只放不拿。
    3. 說明為什麼正確：交易照 lock point（拿到最後一把 lock 的時間）排序，就是等價的序列順序。
    4. 補一句限制：2PL 保證 conflict serializable，但不保證不會死結。

    **詳解**　每個交易分兩個階段：先只拿 lock（growing），開始放 lock 之後就不能再拿（shrinking）。所有交易都這樣做，衝突的操作順序就會依照每個交易「拿到最後一把 lock」的時間（lock point）排好，所以結果等於依 lock point 順序一個一個執行，是 conflict serializable。

<div class="vq" data-qid="v-104-q8-3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q8(3).** 同樣是 two-phase locking，改問它能不能避免死結。另外 [2.5 考古變化 5](#q-u2-exam-5) 也改自這題。

<div class="en-q" markdown="1">

Does the two-phase locking protocol guarantee freedom from deadlock? If not, give an example using two transactions T0 and T1 and two data items A and B.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　two-phase locking 只規定「開始放 lock 之後就不能再拿」，沒有規定拿 lock 的順序。兩個交易各拿一把、再去要對方手上的那一把時，兩個都還在 growing phase，規則都沒有違反。

    **詳解**　不保證。例如：

    1. T0：lock-X(A)。
    2. T1：lock-X(B)。
    3. T0：lock-X(B)，B 在 T1 手上，T0 等。
    4. T1：lock-X(A)，A 在 T0 手上，T1 等。

    兩個交易都還在 growing phase，都遵守 two-phase locking，卻互相等待，死結。two-phase locking 保證的是 conflict serializability（交錯執行的結果等於某個依序執行的結果），不是沒有死結；要避免死結還要搭配別的方法，例如照固定順序拿 lock，或用 timestamp 的 wait-die、wound-wait。

    **答案**：不保證；T0 拿 A 再要 B、T1 拿 B 再要 A，就死結了。

</div>

<div data-qid="u2-more-2pl" markdown="1">

**觀念題 12.** 交易 T：`lock(A) lock(B) read(A) unlock(A) write(B) unlock(B)`。它遵守 two-phase locking 嗎？growing phase 和 shrinking phase 各是哪幾步？lock point 在哪？

??? quiz "看答案"
    **遵守**：所有的 lock 都在第一個 unlock 之前。

    - **growing phase**：`lock(A)`、`lock(B)`。
    - **shrinking phase**：從 `unlock(A)` 開始，之後只放不拿（`unlock(B)`）。
    - **lock point**：拿到最後一把 lock 的那一刻，也就是 `lock(B)` 之後。所有交易照 lock point 的先後排，就是等價的序列順序。

    中間的 read、write 放在哪一段都可以，規則只限制 lock 和 unlock 的先後。

</div>

### 2.3 練習：簡單觀念題 {#u2-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### race condition 和 critical section

<div class="mcq" data-ans="2" data-qid="u2-bank-s1" markdown="1">

**簡單 1.** 下面哪一個最符合 race condition 的定義？

1. 兩個 process 互相等對方手上的資源
2. 多個 process 同時存取共享資料，結果取決於執行的先後順序
3. 低優先權的 process 一直輪不到 CPU
4. 高優先權的 process 被中優先權的擋住

??? quiz "看解析"
    **B**。A 是死結（[單元 3](#u3)），C 是 starvation，D 是 priority inversion。這四個名詞常放在一起考，要分清楚。

</div>

<div class="mcq" data-qid="u2-concept-1" data-ans="2" markdown="1">

**簡單 2.** 用 `while (lock == 1); lock = 1;` 當作進入 critical section 的方法，會出什麼問題？

1. 一定會死結
2. 兩個 thread 可能同時通過檢查，一起進去，違反 mutual exclusion
3. 沒有問題
4. 只會違反 bounded waiting

??? quiz "看解析"
    **B**。「檢查」和「設定」中間可以被切換：兩個 thread 都看到 lock 是 0，然後都把它設成 1、都進去。要用 `test_and_set` 這種不可分割的指令，或 Peterson's solution。

</div>

<div class="mcq" data-ans="4" data-qid="u2-bank-s2" markdown="1">

**簡單 3.** 「一個 process 提出要進 critical section 的要求之後，別人插隊進去的次數有上限」是哪一個條件？

1. mutual exclusion
2. progress
3. 不會死結
4. bounded waiting

??? quiz "看解析"
    **D**。progress 管的是「沒人在裡面時，要能在有限時間內決定誰進去」；bounded waiting 管的是「我在等的時候，別人最多插隊幾次」。

</div>

<div class="mcq" data-qid="u2-concept-4" data-ans="4" markdown="1">

**簡單 4.** Peterson's solution 裡，`turn = j` 這一行的作用是？

1. 宣告自己要進 critical section
2. 讓 j 不能再進來
3. 把 flag[j] 設成 false
4. 把優先權讓給對方：兩個都想進去時，後寫 turn 的那個要等

??? quiz "看解析"
    **D**。A 是 `flag[i] = true` 的作用。兩個人都舉手時，turn 最後的值只會是其中一個，所以只有一個能進去（mutual exclusion）。

</div>

#### lock、硬體與 semaphore

<div class="mcq" data-qid="u2-concept-5" data-ans="2" markdown="1">

**簡單 5.** 什麼情況下 spinlock（busy waiting）比會讓出 CPU 的 semaphore 好？

1. 單處理器、等很久的時候
2. 多處理器、critical section 很短的時候
3. 等 I/O 的時候
4. 永遠比較好

??? quiz "看解析"
    **B**。等的時間比 context switch 還短，空轉一下反而比較快。單處理器上 spin 沒有意義：持有 lock 的人根本沒機會跑。

</div>

<div class="mcq" data-ans="3" data-qid="u2-bank-s3" markdown="1">

**簡單 6.** 初始值是 1、值只會是 0 或 1 的 semaphore 叫什麼？通常拿來做什麼？

1. counting semaphore，管理很多份資源
2. condition variable，等條件成立
3. binary semaphore，當作 mutex lock 保護 critical section
4. spinlock，用 busy waiting 等待

??? quiz "看解析"
    **C**。初始 1：第一個 wait 減成 0 進去，第二個 wait 就要等，一次只放一個人，效果跟 mutex lock 一樣。

</div>

<div class="mcq" data-ans="2" data-qid="u2-bank-s4" markdown="1">

**簡單 7.** 用「會排隊」的寫法實作 semaphore（[2.0](#u2-0)），S 現在的值是 −3，代表什麼？

1. 還有 3 份資源可用
2. 有 3 個 process 在 S 的等待佇列裡
3. 出錯了，semaphore 不會是負的
4. 有 3 個 process 在 critical section 裡

??? quiz "看解析"
    **B**。每個拿不到的 wait 都先減 1 再去排隊，所以負多少就有幾個在等。C 只有在「用 busy waiting、值不會減到負的」那種定義下才對。

</div>

<div class="mcq" data-qid="u2-concept-2" data-ans="1" markdown="1">

**簡單 8.** 要保證 P1 的敘述 S1 一定在 P2 的敘述 S2 之前執行，用一個 semaphore `synch`，初始值和寫法是？

1. 初始 0；P1：`S1; signal(synch);`，P2：`wait(synch); S2;`
2. 初始 1；P1：`S1; signal(synch);`，P2：`wait(synch); S2;`
3. 初始 0；P1：`wait(synch); S1;`，P2：`S2; signal(synch);`
4. 初始 1；P1：`wait(synch); S1;`，P2：`signal(synch); S2;`

??? quiz "看解析"
    **A**。初始 0：P2 先跑到 `wait` 會被擋住，直到 P1 做完 S1、`signal` 之後才能做 S2。B 初始 1 的話，P2 一開始就能直接通過，S2 可能比 S1 早。

</div>

<div class="mcq" data-qid="u2-concept-3" data-ans="3" markdown="1">

**簡單 9.** 生產者寫成「先 `wait(mutex)`，再 `wait(empty)`」，什麼時候會出事？

1. buffer 空的時候
2. 只有一個生產者的時候
3. buffer 滿的時候：生產者拿著 mutex 等空格，消費者拿不到 mutex，兩邊都卡住
4. 不會出事，順序無所謂

??? quiz "看解析"
    **C**。這是死結：生產者握著 mutex 等 empty，消費者要 mutex 才能拿資料、`signal(empty)`。正確順序是先等資源（empty），再拿 mutex。

</div>

<div data-qid="u2-concept-6" markdown="1">

**簡單 10.** 生產者－消費者為什麼需要三個 semaphore？各自的初始值和用途？

??? quiz "看參考答案"
    | semaphore | 初始值 | 用途 |
    |---|---|---|
    | empty | $n$（buffer 大小） | 數空格；生產者放之前 `wait(empty)`，滿了就等 |
    | full | 0 | 數有資料的格子；消費者拿之前 `wait(full)`，空了就等 |
    | mutex | 1 | 保證同時只有一個人在改 buffer（mutual exclusion） |

    empty、full 負責「先後條件」（有空間才放、有資料才拿），mutex 負責「互斥」，兩種工作要分開。

</div>

<div class="mcq" data-ans="1" data-qid="u2-bank-s5" markdown="1">

**簡單 11.** monitor 裡同一時間最多幾個 process 在執行 monitor 的函式？

1. 1 個
2. 2 個
3. 看有幾個 condition variable
4. 沒有限制

??? quiz "看解析"
    **A**。monitor 自動保證互斥：一個 process 在裡面執行時，其他想呼叫 monitor 函式的都要在外面排隊。在 condition variable 上 wait 的 process 是暫停的，不算在執行，它會先讓出 monitor。

</div>

#### priority inversion 和交易

<div class="mcq" data-qid="u2-more-1" data-ans="2" markdown="1">

**簡單 12.** 下面哪一個情況是 priority inversion？

1. 高優先權的 process 一直搶走低優先權的 CPU
2. 高優先權的 process 在等低優先權持有的 lock，低優先權的又被中優先權的搶走
3. 兩個 process 互相等對方的資源
4. 優先權最低的 process 一直排不到 CPU

??? quiz "看解析"
    **B**。A 是正常的優先權排程；C 是死結；D 是 starvation（可以用 aging 解決）。

</div>

<div class="mcq" data-qid="u2-more-2" data-ans="3" markdown="1">

**簡單 13.** priority inheritance 怎麼解決 priority inversion？

1. 把高優先權 process 的優先權降低
2. 不讓中優先權的 process 執行
3. 持有 lock 的低優先權 process 暫時繼承等待者的高優先權
4. 讓 lock 可以被搶走

??? quiz "看解析"
    **C**。L 繼承 H 的優先權後，M 就搶不走 L；L 很快用完 lock 放開，H 馬上拿到。放開後 L 恢復原本的優先權。

</div>

<div class="mcq" data-ans="3" data-qid="u2-bank-s6" markdown="1">

**簡單 14.** 下面哪一個情況**不會**發生 priority inversion？

1. 搶先式優先權排程，高、中、低三個 process，高和低共用一把 lock
2. 即時系統裡，高優先權的工作在等低優先權的放開資源時，中優先權的工作一直在跑
3. 所有 process 的優先權都一樣，用 FCFS 排程
4. 低優先權的 process 拿著 lock 時，被中優先權的搶走 CPU

??? quiz "看解析"
    **C**。沒有優先權高低，就談不上「高的被低的擋住」；FCFS 也不會搶走正在跑的 process。priority inversion 需要：共享資源、搶先式的優先權排程、三個以上不同的優先權。

</div>

<div class="mcq" data-qid="u2-more-3" data-ans="1" markdown="1">

**簡單 15.** 遵守 two-phase locking 的交易，下面哪一個做法是**不允許**的？

1. 放開 lock A 之後，再拿 lock B
2. 先拿 lock A、再拿 lock B，最後一起放
3. 拿 A、拿 B、放 A、放 B
4. 只拿一把 lock

??? quiz "看解析"
    **A**。一旦開始放 lock（進入 shrinking phase），就不能再拿新的。

</div>

### 2.4 練習：基礎題 {#u2-drill}

要動手追執行順序、算 semaphore 的值，但每題只用到一個觀念。先自己寫，再打開對答案；答案都用程式模擬或驗算過。

#### 交錯與 semaphore 追蹤

**做法**：把每個 thread 拆成「讀、算、寫回」或一行一行的 wait／signal，列出時間順序，每一步寫下共享變數和 semaphore 的值（semaphore 的定義見 [2.0](#u2-0)）。

<div data-qid="u2-bank-b1" markdown="1">

**基礎 1.** x 初始 10。T1 執行 `x = x + 3`，T2 執行 `x = x - 1`，兩個都是讀、算、寫回三步，沒有 lock。列出所有可能的最後值，哪些是 race condition 造成的？

??? quiz "看答案"
    可能是 **12、13、9**。

    - 一個做完再做另一個（不管誰先）：$10+3-1=$ **12**，這是正確答案。
    - 兩個都先讀到 10：T1 算出 13、T2 算出 9，誰最後寫回就是誰的：**13**（T2 的減法不見了）或 **9**（T1 的加法不見了）。

    13 和 9 都是 race condition 造成的。我用程式把所有交錯列出來，只有這三種結果。

</div>

<div data-qid="u2-bank-b4" markdown="1">

**基礎 2.** 生產者－消費者，buffer 2 格（empty ＝ 2、full ＝ 0）。依序：生產者放、生產者放、消費者拿、生產者放、生產者放。寫出每一步之後 empty、full 的值，哪一步會卡住？

??? quiz "看答案"
    | 動作 | empty | full | 說明 |
    |---|---|---|---|
    | 生產者放 | 1 | 1 | |
    | 生產者放 | 0 | 2 | buffer 滿了 |
    | 消費者拿 | 1 | 1 | 空出一格 |
    | 生產者放 | 0 | 2 | 又滿了 |
    | 生產者放 | −1 | 2 | 卡在 `wait(empty)`，等消費者再拿走一個 |

    最後一步 empty 變成 −1，表示有 1 個生產者在排隊。我用程式照 [2.0](#u2-0) 的 semaphore 定義模擬過，每一步的值都一樣。

</div>

<div data-qid="u2-bank-b2" markdown="1">

**基礎 3.** P1、P2、P3 各有一行敘述 S1、S2、S3，三個 process 同時開始。用 semaphore 保證執行順序一定是 S1 → S2 → S3。要幾個 semaphore？初始值多少？每個 process 怎麼寫？

??? quiz "看答案"
    **2 個**，a、b 初始都是 **0**：

    ```c
    /* P1 */  S1; signal(a);
    /* P2 */  wait(a); S2; signal(b);
    /* P3 */  wait(b); S3;
    ```

    - 初始 0，所以 P2 一開始就卡在 `wait(a)`，要等 P1 做完 S1、`signal(a)`。
    - P3 卡在 `wait(b)`，要等 P2 做完 S2、`signal(b)`。
    - 每一個「誰要等誰」就用一個初始 0 的 semaphore：等的人 wait，被等的人做完 signal。

</div>

<div data-qid="u2-bank-b3" markdown="1">

<div markdown="1">

**基礎 4.** semaphore S、Q 初始都是 1。找一個執行順序讓 P0、P1 永遠卡住，再說明怎麼改。

```c
/* P0 */          /* P1 */
wait(S);          wait(Q);
wait(Q);          wait(S);
/* ... */         /* ... */
signal(S);        signal(Q);
signal(Q);        signal(S);
```

</div>

??? quiz "看答案"
    - **會卡住的順序**：P0 `wait(S)`（S ＝ 0）→ P1 `wait(Q)`（Q ＝ 0）→ P0 `wait(Q)`：Q 已經被 P1 拿走，P0 等 → P1 `wait(S)`：S 在 P0 手上，P1 也等。兩個都在等對方手上的那一個，誰也不會 signal，這就是**死結**（[單元 3](#u3)）。
    - **怎麼改**：兩邊都照**同樣的順序**拿（都先 S 再 Q）。先拿到 S 的人一定也拿得到 Q，另一個在 `wait(S)` 就被擋住，不會出現「各拿一個、互相等」。

</div>

#### 經典問題與演算法追蹤

<div data-qid="u2-bank-b5" markdown="1">

**基礎 5.** readers 優先的 readers–writers（[2.0](#u2-0)）。R1 在時間 0 開始讀，要讀 4；writer W 在時間 1 來，要寫 2；R2 在時間 2 來，要讀 4。(a) W 什麼時候開始寫？(b) 如果 R3 在時間 5 又來，要讀 4，W 什麼時候開始寫？

??? quiz "看答案"
    - **(a) 時間 6**：R1 讀 0–4。W 在 1 來時 R1 還在讀，W 卡在 `wait(rw_mutex)`。R2 在 2 來，read_count 從 1 變 2，直接進去讀 2–6。R1 在 4 離開時 read_count 還有 1，不會放開 rw_mutex；R2 在 6 離開，read_count 變 0，W 才開始寫 6–8。
    - **(b) 時間 9**：R3 在 5 來時 R2 還在讀，R3 直接進去讀 5–9；read_count 要到 9 才歸零，W 寫 9–11。

    W 比 R2、R3 都早來，卻一直被後來的 reader 插隊，這就是 writer 的 starvation。

</div>

<div data-qid="u2-bank-b6" markdown="1">

**基礎 6.** Peterson's solution（[2.0](#u2-0)）。P0、P1 幾乎同時想進去：P0 先執行 `flag[0] = true; turn = 1;`，接著 P1 執行 `flag[1] = true; turn = 0;`。誰先進 critical section？為什麼？

??? quiz "看答案"
    **P0 先進去**。最後 turn ＝ 0（P1 後寫的）。

    - P0 的 while 條件是 `flag[1] && turn == 1`：turn 是 0，條件不成立，P0 通過。
    - P1 的 while 條件是 `flag[0] && turn == 0`：兩個都成立，P1 等。

    規律：兩個都舉手時，**最後寫 turn 的那一個要等**，因為它把機會讓給了對方。

</div>

<div data-qid="u2-concept-7" markdown="1">

**基礎 7.** 用 Peterson's solution 的程式碼說明：為什麼兩個 process 不可能同時在 critical section 裡？

??? quiz "看參考答案"
    假設 i 和 j 都在 critical section 裡，那它們都通過了 while，而且 flag[i]、flag[j] 都是 true。

    - i 通過 while，表示當時 `turn == i`（因為 flag[j] 是 true）。
    - j 通過 while，表示當時 `turn == j`。

    turn 只有一個值，兩個人最後都寫了 turn（i 寫 j、j 寫 i），**後寫的那個**把 turn 設成對方，自己就會卡在 while。所以不可能兩個都通過，矛盾。∎

</div>

### 2.5 練習：考古題變化題 {#u2-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u2-exam-1" markdown="1">

**考古變化 1.**（改自 [114 Q6a](#ex-114-q6a)・延伸）用 `compare_and_swap()` 寫一個 lock。這樣的 lock 滿足 bounded waiting 嗎？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要列出三種硬體支援；這題要真的用其中一種寫出來，再檢查三個條件。
    - **定義**：`compare_and_swap(&v, expected, new)` 不可分割地做：如果 `v == expected` 就把 v 設成 new；不管有沒有設，都回傳 v 原本的值。
    - **寫法**（lock 一開始是 0）：
        ```c
        while (compare_and_swap(&lock, 0, 1) != 0)
            ;              /* 有人拿著，一直重試 */
        /* critical section */
        lock = 0;
        ```
    - **mutual exclusion 成立**：只有看到 lock 是 0、並成功把它改成 1 的那一個能進去，其他人回傳值都是 1。
    - **bounded waiting 不成立**：放開 lock 之後，誰搶到全看運氣，某個 process 可能一直搶輸。要滿足 bounded waiting，要再加一個 `waiting[]` 陣列：離開時依序找下一個在等的人，直接把進入權交給他。

</div>

<div data-qid="u2-exam-2" markdown="1">

**考古變化 2.**（改自 [112 Q5b](#ex-112-q5b)・應用）下面三種情況，各用 mutex、counting semaphore、condition variable 哪一個最自然？(a) 很多 thread 會遞增同一個計數器 (b) 伺服器最多同時服務 5 個連線 (c) 消費者要等到 buffer 裡有東西才繼續

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問三個工具的用途；這題反過來，給情境要選工具。
    - **(a) mutex**：只是保護一小段 critical section，一次一個人。
    - **(b) counting semaphore**：初值 5，每個連線進來 `wait()`、結束 `signal()`，第 6 個會被擋住。
    - **(c) condition variable**（搭配保護 buffer 的 mutex）：buffer 空的時候 `wait()`，生產者放東西後 `signal()` 叫醒它。也可以用一個計數「有幾個項目」的 semaphore。

</div>

<div data-qid="u2-exam-3" markdown="1">

**考古變化 3.**（改自 [105 Q1(1)、107 Q1(5)](#ex-105-q1-1)・實際算）搶先式的優先權排程，H ＞ M ＞ L。L 在時間 0 開始，一開始就拿到一個 lock，要在 critical section 裡跑 3 個單位才會放掉（之後就結束）。H 在時間 1 到達，一開始就要那個 lock，拿到後跑 2 個單位。M 在時間 2 到達，不需要 lock，跑 5 個單位。(1) 沒有 priority inheritance 時，H 在什麼時候做完？(2) 有 priority inheritance 時呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 priority inversion；這題用時間軸把「H 被 M 擋住」算出來。
    - **(1) 沒有 inheritance**（每格 1 個單位）：
        - 0–1 L；1 時 H 到，搶走 CPU，但拿不到 lock，被擋住，L 繼續跑 1–2。
        - 2 時 M 到，M 比 L 優先，**M 一路跑 2–7**。
        - 7–8 L 跑完 critical section、放掉 lock；H 才拿到 lock，跑 8–10。
        - 時間軸 `L L M M M M M L H H`，**H 在 10 做完**。H 的優先權最高，卻等了完全不相干的 M 5 個單位，這就是 priority inversion。
    - **(2) 有 inheritance**：H 在 1 被擋住時，L 暫時繼承 H 的優先權。
        - 2 時 M 到，但 L 現在的優先權比 M 高，L 繼續跑到 3，放掉 lock，優先權恢復。
        - H 拿到 lock，跑 3–5；M 跑 5–10。
        - 時間軸 `L L L H H M M M M M`，**H 在 5 做完**。

    我寫了一個逐格模擬的排程程式，兩種情況的時間軸都跟上面一樣。

</div>

<div data-qid="u2-exam-4" markdown="1">

<div markdown="1">

**考古變化 4.**（改自 [105 Q1(3)、107 Q1(3)](#ex-105-q1-3)・判斷）兩個 process（$i$ 和 $j$）用下面的方法進 critical section，`flag` 一開始都是 false。它滿足 mutual exclusion、progress、bounded waiting 哪幾個？

```c
flag[i] = true;
while (flag[j])
    ;               /* 等對方 */
/* critical section */
flag[i] = false;
```

</div>

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問三個條件的名字；這題給一個「看起來對」的寫法，要用三個條件去檢查它。
    - **mutual exclusion：滿足**。要進去，必須先把自己的 flag 設成 true、而且看到對方是 false。兩個同時在裡面，代表兩人都看到對方是 false，但兩人進去前都已經把自己設成 true 了，矛盾。
    - **progress：不滿足**。兩人幾乎同時執行第一行，都把 flag 設成 true，接著都卡在 while 迴圈，誰也進不去，而且永遠出不來（deadlock）。
    - **bounded waiting**：既然可能兩個人都永遠進不去，也談不上「等有限次就輪到」。
    - **怎麼修**：Peterson 的做法再加一個 `turn` 變數，兩人都想進時讓 turn 決定誰先，就三個條件都滿足。

    我寫了一個小程式把兩個 process 所有可能的交錯都走過一遍：沒有任何狀態兩人同時在 critical section，但有一個狀態兩人都卡住；改成 Peterson 演算法後就不會卡住。

</div>

<div data-qid="u2-exam-5" markdown="1">

**考古變化 5.**（改自 [104 Q8(3)](#ex-104-q8-3)・判斷）下面兩個交易的寫法，哪一個符合 two-phase locking？不符合的會出什麼問題？T1：`lock(A) read(A) unlock(A) lock(B) write(B) unlock(B)`；T2：`lock(A) lock(B) read(A) write(B) unlock(A) unlock(B)`

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問 2PL 為什麼正確；這題要判斷具體的交易有沒有遵守。
    - **規則**：先只拿 lock（growing），一旦開始放 lock（shrinking），就不能再拿。
    - **T1 不符合**：`unlock(A)` 之後又 `lock(B)`，在 shrinking 之後還在拿 lock。
    - **T2 符合**：先拿 A、B，用完才開始放。
    - **T1 的問題**：A 放掉之後、B 還沒拿到之前，別的交易可以插進來改 A 和 B，結果可能不等於任何一種「一個一個執行」的順序（不是 conflict serializable）。

</div>

### 2.6 練習：猜題 {#u2-bank}

考古題還沒考過、但恐龍書第 6、7 章（同步工具、經典同步問題）的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空。

<div data-qid="u2-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.**（英文名詞填空，115 年的格式）

- (a) A lock that busy-waits while waiting to be acquired is called a ＿＿.
- (b) The segment of code in which a process accesses and updates shared data is called its ＿＿.
- (c) A ＿＿ is a high-level synchronization construct that ensures only one process at a time is active within it.
- (d) With the ＿＿ protocol, a process holding a resource needed by a higher-priority process temporarily inherits that higher priority.
- (e) Instructions such as test_and_set() execute ＿＿, that is, as one uninterruptible unit.

</div>

??? quiz "看答案"
    - (a) **spinlock**
    - (b) **critical section**
    - (c) **monitor**
    - (d) **priority-inheritance**
    - (e) **atomically**

</div>

<div data-qid="u2-bank-g2" markdown="1">

**猜題 2.** semaphore 的 `wait()`、`signal()` 本身也要改 S 的值。它們為什麼必須是不可分割的？作業系統怎麼做到？

??? quiz "看答案"
    - **為什麼**：wait 是「讀 S、減 1、寫回、判斷要不要睡」。兩個 process 同時 wait，如果交錯執行，可能都讀到 1、都減成 0、都以為自己拿到了，semaphore 本身就出現 race condition。
    - **單核心**：執行 wait、signal 那幾行時**暫時關掉中斷**，就不會被切換。
    - **多核心**：關中斷擋不住別顆 CPU，要用 compare_and_swap 或 spinlock 保護 wait、signal 的程式碼。這裡的 busy waiting 只發生在 wait、signal 這幾行，很短，可以接受。

</div>

<div data-qid="u2-bank-g3" markdown="1">

<div markdown="1">

**猜題 3.** 下面的 `increment` 沒有用 lock，多個 thread 同時呼叫也不會掉數，為什麼？

```c
void increment(int *v) {
    int temp;
    do {
        temp = *v;      /* 先讀目前的值 */
    } while (temp !=
             compare_and_swap(v, temp, temp + 1));
}
```

</div>

??? quiz "看答案"
    compare_and_swap 只有在 `*v` **還等於剛剛讀到的 temp** 時，才把它改成 temp ＋ 1，而且這一步不可分割。

    - 沒人插隊：`*v` 還是 temp，改成功，回傳 temp，迴圈結束。
    - 有人插隊、先改了 `*v`：`*v` 不等於 temp，這次**不改**，回傳的是新值，跟 temp 不一樣，迴圈**重讀再試**。

    所以每一次成功的加 1 都是加在「最新的值」上，不會蓋掉別人的結果。atomic variable 的 increment 就是這樣做的。我實際跑過：兩個 thread 各加一百萬次，結果剛好 2000000。

</div>

<div data-qid="u2-bank-g4" markdown="1">

**猜題 4.** monitor 裡，P 呼叫 `x.signal()` 叫醒了在 x 上等的 Q。但 monitor 一次只能有一個在執行，接下來誰先跑？

??? quiz "看答案"
    有兩種做法：

    - **signal and wait**：P 先停下來等，讓 Q 馬上執行（Q 醒來時條件一定還成立）。
    - **signal and continue**：P 繼續跑到離開 monitor 或去等別的條件，Q 之後才執行（Q 醒來時條件可能又被改了）。

    Pthreads、Java 都是 signal and continue，所以等條件的程式要寫 `while (!條件) wait();`，醒來再檢查一次，不能只用 if。

</div>

<div data-qid="u2-bank-g5" markdown="1">

**猜題 5.** 把 readers–writers 改成「writer 優先」：只要有 writer 在等，新來的 reader 就不能進去。這樣誰可能餓死？為什麼兩種版本都有人會餓死？

??? quiz "看答案"
    - **reader 可能餓死**：writer 一直來，reader 就一直被擋在外面。
    - readers 優先時 writer 會餓死，writers 優先時 reader 會餓死：只要給某一邊「插隊權」，另一邊就可能永遠排不到。要兩邊都不餓死，可以讓所有人照到達的順序排隊（例如先通過一個大家共用的排隊 semaphore，再照原本的規則讀寫）。

</div>

<div data-qid="u2-bank-g6" markdown="1">

**猜題 6.** deadlock 和 starvation 差在哪？各舉一個跟 semaphore 有關的例子。

??? quiz "看答案"
    - **deadlock**：一群 process 每個都在等**這群裡的別人**才能觸發的事件，大家一起永遠等下去。例：基礎題裡兩個 semaphore 拿的順序相反（P0 先 S 後 Q、P1 先 Q 後 S）。
    - **starvation（indefinite blocking）**：系統還在運作、別人都有進展，只有某個 process 一直等不到。例：semaphore 的等待佇列如果用 LIFO（後來的先服務），最早來排隊的可能永遠被插隊。
    - 差別：deadlock 是「那一群全部卡住」，starvation 是「只有某些人一直輪不到」。

</div>

<div data-qid="u2-bank-g7" markdown="1">

<div markdown="1">

**猜題 7.** 兩個 thread 都執行下面的函式，最後 count 應該是 2000000，但常常比較少。用 Pthreads 的 mutex 改寫，讓結果一定正確。

```c
long count = 0;
void *worker(void *p) {
    for (int i = 0; i < 1000000; i++)
        count++;
    return NULL;
}
```

</div>

??? quiz "看答案"
    ```c
    long count = 0;
    pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
    void *worker(void *p) {
        for (int i = 0; i < 1000000; i++) {
            pthread_mutex_lock(&m);
            count++;            /* critical section */
            pthread_mutex_unlock(&m);
        }
        return NULL;
    }
    ```

    `count++` 是讀、加、寫回三步，兩個 thread 交錯就會掉數。用 mutex 把它包起來，一次只有一個 thread 在做 `count++`。我實際跑過：不加 lock 時有一次只得到 1048268（每次跑都不一樣），加上 mutex 之後剛好 2000000。也可以改用 atomic 的加法，或上一題的 compare_and_swap 迴圈。

</div>

<div data-qid="u2-bank-g8" markdown="1">

**猜題 8.** Peterson's solution 在現代多核心 CPU 上可能會失效，為什麼？怎麼補救？

??? quiz "看答案"
    - **原因**：CPU 和編譯器可能把彼此無關的讀寫換順序。進入前的 `flag[i] = true;`、`turn = j;` 跟之後 while 讀的 `flag[j]` 是不同的變數，可能被重排：例如讀 flag[j] 被提前到寫 flag[i] 之前，兩個 process 都看到對方的 flag 還是 false，同時進去。
    - **補救**：在設定 flag、turn 和檢查 while 之間加上 **memory barrier**，強迫寫入先完成、讓另一顆 CPU 看得到（這就是 [114 Q6a](#ex-114-q6a) 第一種硬體支援的用途）；或直接改用硬體指令（test_and_set、compare_and_swap）做 lock。

</div>

### 單元 2 小考 {#u2-quiz}

**2-1.** critical-section 解法的三個條件分別是什麼意思？

??? quiz "看答案"
    mutual exclusion：一次最多一個在裡面。progress：沒人在裡面時，想進去的人之間要能在有限時間內決定誰進去，不在乎的人不能干擾。bounded waiting：一個 process 提出請求後，其他人插隊進去的次數有上限，不會餓死。

## 單元 3：死結 {#u3}

!!! key "一句話重點"
    死結要**四個條件同時成立**：mutual exclusion、hold and wait、no preemption、circular wait。破壞其中一個就不會死結。

### 3.0 觀念課：兩個人各拿一支筷子 {#u3-0}

#### 最小的死結

P1 拿著資源 R1、在等 R2；P2 拿著 R2、在等 R1。兩人都不放手，永遠等下去。像兩個人吃飯，各拿了一支筷子，都在等對方的那一支。

死結要四個必要條件同時成立。每個條件的意思，對到這個例子：

| 條件 | 意思 | 在例子裡 |
|---|---|---|
| mutual exclusion | 資源一次只能給一個 process 用 | 一支筷子一次只能一個人用 |
| hold and wait | 手上拿著資源，又在等別的資源 | 手上拿著一支，還在等另一支 |
| no preemption | 資源只能由拿著它的 process 自己放掉，別人不能搶 | 不能把別人手上的筷子搶過來 |
| circular wait | 一群 process 互相等，等待的關係繞成一圈 | P1 等 P2、P2 等 P1，繞成一圈 |

四個都成立才會死結。**破壞任何一個就不會死結**，這就是 deadlock prevention 的思路：

- 「一次把兩支筷子都拿到才開始吃」：不會拿著一支又在等，破壞 hold and wait。
- 「拿不到第二支，就把第一支放回去」：等於筷子可以被收回，破壞 no preemption。
- 「筷子編號，每個人都先拿編號小的」：等待的關係繞不成圈，破壞 circular wait。

<div class="mcq" data-ans="4" data-qid="u3-0-cond" markdown="1">

**觀念題 1.** 兩個人各拿一支筷子、都在等對方的那一支。下面哪一個做法**沒有**破壞任何一個條件，所以還是可能死結？

1. 規定每個人都先拿編號小的筷子，再拿編號大的
2. 要拿就兩支一起拿，拿不到兩支就一支都不拿
3. 等太久的人，可以把別人手上的筷子拿走
4. 拿不到第二支時，手上那支不放，休息一下再試

??? quiz "看解析"
    **D**。休息時手上還拿著一支、還在等另一支，四個條件都還成立，兩個人可能一起休息、一起再試，永遠等下去。A 破壞 circular wait（兩人都先搶編號小的那支，搶到的人一定也拿得到另一支），B 破壞 hold and wait，C 破壞 no preemption。

</div>

#### 資源分配圖：有 cycle 一定死結嗎？

畫法：process 畫圓、資源畫方框，框裡的點是這種資源有幾份。**P → R**（request edge）表示 P 在等 R；**R → P**（assignment edge）表示 R 的一份已經分給 P。

<figure class="fig">
<svg viewBox="0 0 360 384" role="img" aria-label="兩張資源分配圖。(a) R1、R2 各 1 份：P1 拿著 R1 在等 R2，P2 拿著 R2 在等 R1，形成 cycle，死結。(b) R1、R2 各 2 份：R1 分給 P2、P3，R2 分給 P1、P4；P1 在等 R1，P3 在等 R2，有 cycle P1→R1→P3→R2→P1，但 P2、P4 沒有在等，做完會放出資源，所以沒有死結。">
<text x="6" y="14" text-anchor="start" dominant-baseline="central" class="sm">(a) 每種資源 1 份：有 cycle 就死結</text>
<circle class="fa" cx="70" cy="104" r="19"/>
<text x="70" y="104" text-anchor="middle" dominant-baseline="central" class="mono">P1</text>
<circle class="fa" cx="290" cy="104" r="19"/>
<text x="290" y="104" text-anchor="middle" dominant-baseline="central" class="mono">P2</text>
<rect class="box" x="153" y="49" width="54" height="30" rx="4"/>
<circle style="fill:var(--ink)" cx="180" cy="64" r="4"/>
<text x="180" y="39" text-anchor="middle" dominant-baseline="central" class="sm mono">R1</text>
<rect class="box" x="153" y="131" width="54" height="30" rx="4"/>
<circle style="fill:var(--ink)" cx="180" cy="146" r="4"/>
<text x="180" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">R2</text>
<line class="arw-a" x1="175.301" y1="65.7087" x2="98.2" y2="93.7"/>
<polygon class="ah-a" points="89.7,96.8 96.5,89.0 99.9,98.4"/>
<line class="arw-a" x1="89.6186" y1="111.491" x2="142.6" y2="131.7"/>
<polygon class="ah-a" points="151.0,134.9 140.8,136.4 144.4,127.0"/>
<line class="arw-a" x1="184.671" y1="144.216" x2="262.0" y2="114.7"/>
<polygon class="ah-a" points="270.4,111.5 263.8,119.4 260.2,110.0"/>
<line class="arw-a" x1="270.264" y1="96.8234" x2="217.5" y2="77.6"/>
<polygon class="ah-a" points="209.0,74.5 219.2,72.9 215.7,82.3"/>
<text x="6" y="200" text-anchor="start" dominant-baseline="central" class="sm">(b) 每種資源 2 份：有 cycle 但沒有死結</text>
<circle class="fa" cx="60" cy="296" r="19"/>
<text x="60" y="296" text-anchor="middle" dominant-baseline="central" class="mono">P1</text>
<circle class="fa" cx="300" cy="296" r="19"/>
<text x="300" y="296" text-anchor="middle" dominant-baseline="central" class="mono">P3</text>
<rect class="box" x="153" y="235" width="54" height="30" rx="4"/>
<circle style="fill:var(--ink)" cx="170" cy="250" r="4"/>
<circle style="fill:var(--ink)" cx="190" cy="250" r="4"/>
<text x="180" y="225" text-anchor="middle" dominant-baseline="central" class="sm mono">R1</text>
<rect class="box" x="153" y="327" width="54" height="30" rx="4"/>
<circle style="fill:var(--ink)" cx="170" cy="342" r="4"/>
<circle style="fill:var(--ink)" cx="190" cy="342" r="4"/>
<text x="180" y="368" text-anchor="middle" dominant-baseline="central" class="sm mono">R2</text>
<circle class="fc" cx="48" cy="234" r="19"/>
<text x="48" y="234" text-anchor="middle" dominant-baseline="central" class="mono">P2</text>
<circle class="fc" cx="312" cy="360" r="19"/>
<text x="312" y="360" text-anchor="middle" dominant-baseline="central" class="mono">P4</text>
<line class="arw-a" x1="79.6087" y1="288.483" x2="142.6" y2="264.3"/>
<polygon class="ah-a" points="151.0,261.1 144.4,269.0 140.8,259.7"/>
<line class="arw-a" x1="194.613" y1="251.929" x2="272.3" y2="284.4"/>
<polygon class="ah-a" points="280.6,287.9 270.4,289.0 274.3,279.8"/>
<line class="arw-a" x1="280.391" y1="303.517" x2="217.4" y2="327.7"/>
<polygon class="ah-a" points="209.0,330.9 215.6,323.0 219.2,332.3"/>
<line class="arw-a" x1="165.387" y1="340.071" x2="87.7" y2="307.6"/>
<polygon class="ah-a" points="79.4,304.1 89.6,303.0 85.7,312.2"/>
<line class="arw" x1="165.042" y1="249.35" x2="77.7" y2="237.9"/>
<polygon class="ah" points="68.8,236.7 78.4,232.9 77.1,242.9"/>
<line class="arw" x1="194.946" y1="342.73" x2="282.3" y2="355.6"/>
<polygon class="ah" points="291.2,356.9 281.6,360.6 283.1,350.7"/>
</svg>
<figcaption>P → R：在等這個資源；R → P：已經分給它；框裡的點是份數</figcaption>
</figure>

- **每種資源只有 1 份**：有 cycle 就是死結。(a) 裡 P1、P2 互等，誰都動不了。
- **有資源不只 1 份**：有 cycle **不一定**死結。(b) 有 cycle P1 → R1 → P3 → R2 → P1，但 P4 沒有在等任何東西，做完會放出一份 R2 給 P3；P3 做完再放出 R1 給 P1。
- **沒有 cycle**：一定沒有死結。

所以 cycle 是死結的**必要條件**；只有在每種資源都只有 1 份時，才是充分條件。

<div class="mcq" data-ans="3" data-qid="u3-0-rag" markdown="1">

**觀念題 2.** R1 有 2 份、R2 有 1 份。R1 的兩份分別給了 P1 和 P3，R2 給了 P2。P1 在等 R2、P2 在等 R1，P3 沒有在等任何東西。這張圖有 cycle 嗎？有死結嗎？

1. 沒有 cycle，所以沒有死結
2. 有 cycle，所以一定死結
3. 有 cycle，但沒有死結
4. 有 cycle，而且 P3 也被卡住

??? quiz "看解析"
    **C**。cycle 是 P1 → R2 → P2 → R1 → P1（R1 的一份在 P1 手上）。但 R1 還有一份在 P3 手上，P3 不用等，做完會放出那份 R1 → P2 拿到、做完，放出 R2 → P1 拿到、做完。資源不只 1 份時，有 cycle 還要再看「有沒有人能先做完」。

</div>

#### 避免死結：銀行家只借「還得回來」的錢

Banker's algorithm 的想法：銀行只在「借出去之後，**仍然存在某個順序**能讓每個客戶都借滿、用完、還錢」時才借。這種狀態叫 **safe state**。

**小例子**：一種資源共 10 份。

| 行程 | 最多需要 | 目前持有 | 還需要 |
|---|---|---|---|
| P1 | 8 | 4 | 4 |
| P2 | 5 | 2 | 3 |

可用 $10-4-2=4$。P2 還需要 3 ≤ 4 → P2 可以做完，還回 2 份 → 可用 6。P1 還需要 4 ≤ 6 → 也能做完。存在順序 P2 → P1，所以是 **safe**。

判斷方法就是：**反覆找一個「還需要 ≤ 目前可用」的行程，讓它做完、把它持有的加回可用**。全部都能做完就是 safe。（它做完時，會把原本持有的和中途借到的全部還回來，所以可用的會變成「原本可用 ＋ 它原本持有的」。）

<div class="mcq" data-ans="1" data-qid="u3-0-safe" markdown="1">

**觀念題 3.** 一種資源共 10 份。P1 最多 9、持有 3；P2 最多 4、持有 2；P3 最多 7、持有 3。這個狀態 safe 嗎？

1. safe，順序 P2 → P3 → P1
2. safe，順序 P1 → P2 → P3
3. unsafe，因為可用的只剩 2 份
4. unsafe，因為 P1 還需要 6 份，比可用的多

??? quiz "看解析"
    **A**。可用 $10-(3+2+3)=2$；還需要：P1 6、P2 2、P3 4。

    - P2 還需 2 ≤ 2 → 做完，可用變成 $2+2=4$。
    - P3 還需 4 ≤ 4 → 做完，可用 $4+3=7$。
    - P1 還需 6 ≤ 7 → 做完。

    B 不行：P1 一開始就要 6 份，只有 2 份。C、D 錯在只看「現在夠不夠」：只要存在**某個**做得完的順序就是 safe。

</div>

#### 多種資源：矩陣版的 Banker's algorithm

資源有 A、B、C 三種，總數 (9, 5, 6)：

| 行程 | Allocation（持有） | Max（最多） | Need ＝ Max − Allocation |
|---|---|---|---|
| P0 | 1 1 0 | 5 3 2 | 4 2 2 |
| P1 | 2 0 1 | 3 2 2 | 1 2 1 |
| P2 | 3 0 2 | 6 0 4 | 3 0 2 |
| P3 | 1 2 1 | 2 2 3 | 1 0 2 |

**Available（2, 2, 2）**：總數減掉所有 Allocation 的和 (7, 3, 4)。

**safety 演算法**：Work 從 Available 開始，每次從 P0 往下找第一個 Need ≤ Work（**三種資源都要 ≤**）的行程，讓它做完、Work 加上它的 Allocation：

| 步驟 | 找到 | 為什麼 | Work 變成 |
|---|---|---|---|
| 1 | P1 | P0 的 A 要 4 ＞ 2 不行；P1 的 (1, 2, 1) ≤ (2, 2, 2) | 4 2 3 |
| 2 | P0 | (4, 2, 2) ≤ (4, 2, 3) | 5 3 3 |
| 3 | P2 | (3, 0, 2) ≤ (5, 3, 3) | 8 3 5 |
| 4 | P3 | (1, 0, 2) ≤ (8, 3, 5) | 9 5 6 |

全部做得完：**safe**，順序 P1、P0、P2、P3（順序不唯一，寫出一個就好）。最後的 Work 一定等於總數，可以拿來驗算。

**有人提出申請（resource-request）**：P3 申請 (1, 0, 1)。

1. **Request ≤ Need 嗎**：(1, 0, 1) ≤ (1, 0, 2)，是。不是的話是錯誤：超過它事先宣告的最大需求。
2. **Request ≤ Available 嗎**：(1, 0, 1) ≤ (2, 2, 2)，是。不是的話只能等。
3. **假裝給它**：Available 變 (1, 2, 1)、P3 的 Allocation 變 (2, 2, 2)、Need 變 (0, 0, 1)。
4. **跑 safety**：P1（(1, 2, 1) ≤ (1, 2, 1)）→ Work (3, 2, 2)；P2 → (6, 2, 4)；P0 → (7, 3, 4)；P3 → (9, 5, 6)。safe，**可以給**。

再換成 P0 申請 (2, 0, 0)：前兩步都通過，假裝給它之後 Available 剩 (0, 2, 2)。四個行程都還要至少 1 份 A，Work 裡的 A 是 0，一個都做不完：**unsafe，不給**，P0 先等。

!!! trap "unsafe 不等於死結"
    unsafe 只是「系統沒辦法保證」：process 不一定真的會要到 Max，之後也可能平安做完。但 Banker's algorithm 保守地不讓系統進入 unsafe state。

<div class="mcq" data-ans="2" data-qid="u3-0-req" markdown="1">

**觀念題 4.** Banker's algorithm 收到 P 的申請：Request ≤ Need，也 ≤ Available，可是假裝給它之後跑 safety，發現會進入 unsafe state。要怎麼處理？

1. 還是給它，因為資源夠
2. 不給：把假裝給的還原，P 先等
3. 當成錯誤，終止 P
4. 先給它，之後再用偵測演算法檢查有沒有死結

??? quiz "看解析"
    **B**。「資源夠」只過了第二關；給了會進入 unsafe 就不給，Available、Allocation、Need 都恢復原狀，P 等之後再試。C 是 Request ＞ Need（超過事先宣告的最大需求）時的處理；D 是偵測與復原的想法，不是 avoidance。

</div>

#### 偵測和復原：允許死結，發生了再處理

- **偵測**：步驟跟 safety 一樣，只是把 Need 換成**現在的 Request**（正在等的量）。跑完還做不完的那些 process，就是死結的。
    - **為什麼用 Request、不用 Need**：偵測只問「現在卡住的是誰」，所以樂觀地假設：一個 process 拿到現在等的東西就能做完、放出資源。如果它之後又要更多、真的卡住了，下一次偵測會抓到。
    - **每種資源只有 1 份時**：可以畫 **wait-for graph**：把資源節點拿掉，P 在等 Q 手上的資源，就畫 P → Q。有 cycle 就是死結。
- **復原**：
    - **終止 process**：全部終止（快，但代價大），或一次終止一個、每次重新偵測。
    - **搶資源**：選一個 victim、把它的資源拿走並 rollback；要把「被選過幾次」算進成本，不然同一個 process 可能一直被犧牲（starvation）。

<div data-qid="u3-0-wfg" markdown="1">

**觀念題 5.** 每種資源都只有 1 份。P1 在等 P2 手上的資源、P2 在等 P3 的、P3 在等 P1 的、P4 在等 P3 的。畫出 wait-for graph。哪些 process 會永遠卡住？要復原的話，終止哪一個有用？

??? quiz "看答案"
    - **wait-for graph**：P1 → P2、P2 → P3、P3 → P1、P4 → P3。
    - **cycle**：P1 → P2 → P3 → P1，這三個互相等，誰都做不完。
    - **P4 也卡住**：它不在 cycle 上，但它等的 P3 永遠不會放手。偵測演算法跑完，做不完的有 **P1、P2、P3、P4**。
    - **復原**：終止 cycle 上任何一個就好。例如終止 P1：P3 拿到 P1 的資源、做完，放出的資源再讓 P2、P4 輪流做完。只終止 P4 沒有用，cycle 還在。

</div>

!!! key "死結題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 會不會死結（資源分配圖） | 找 cycle；每種資源 1 份時 cycle 就是死結，多份時再看有沒有人能先做完 |
    | 是不是 safe state | 算 Need ＝ Max − Allocation 和 Available；反覆找 Need ≤ Work 的做完，Work 加上它的 Allocation |
    | 某個申請能不能給 | Request ≤ Need → Request ≤ Available → 假裝給 → 跑 safety |
    | 哪些 process 死結了 | 偵測演算法：同 safety，但用現在的 Request；做不完的就是 |
    | 某個做法破壞哪個條件 | 一次申請全部 → hold and wait；照編號申請 → circular wait；搶資源 → no preemption |
    | 保證不死結的 process 數上限 | $n(k-1)+1\le m$（[3.2](#u3-more)） |

    名詞對照：safe state（安全狀態）、resource-allocation graph（資源分配圖）、request／assignment edge（申請邊／分配邊）、wait-for graph（等待圖）、victim（被犧牲的 process）。

!!! read "還不懂？看別人怎麼講"
    - **講義**：[周志遠講義下載頁](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999)的 Ch7 Deadlocks。考試也可能出多種資源的矩陣版 Banker's algorithm，步驟跟這節一樣：反覆找「還需要 ≤ 可用」的行程。
    - **影片**：[周志遠・作業系統播放清單](https://www.youtube.com/playlist?list=PLS0SUwlYe8cxj8FCPRoPHAehIiN9Vo6VZ)的 Deadlocks 單元。

#### 換你試試

**T-1.** 「要求行程一開始就申請所有需要的資源」破壞的是哪個條件？

??? quiz "看答案"
    hold and wait。

**T-2.** 一種資源共 12 份：P0 最多 10、持有 5；P1 最多 4、持有 2；P2 最多 9、持有 2。是 safe 嗎？順序是？

??? quiz "看答案"
    可用 $12-9=3$。P1 還需 2 ≤ 3 → 做完，可用 5；P0 還需 5 ≤ 5 → 做完，可用 10；P2 還需 7 ≤ 10 → 做完。safe，順序 P1、P0、P2。

### 3.1 考古題觀念：一個一個講清楚 {#u3-1}

| 觀念 | 考過的題目 | 講解在哪 |
|---|---|---|
| 四個必要條件 | [114 Q8d](#ex-114-q8d) 填空；[101 Q2(a)](#ex-101-q2a) 問答；[101 Q2(b)](#ex-101-q2b) 問答、[102 Q5(2)](#ex-101-q2b) 是非 | [3.0](#u3-0) 觀念題 1；下面；[3.2](#u3-more) |
| circular wait 蘊含 hold and wait | [115 Q1g](#ex-115-q1g) 填空 | 下面 |
| 處理死結的三種方法 | [115 Q3a](#ex-115-q3a) | 下面 |
| deadlock prevention 怎麼做 | [112 Q8a](#ex-112-q8a) | 下面 |
| prevention 和 avoidance 的差別 | [107 Q1(4)、105 Q1(2)](#ex-107-q1-4) | [3.2](#u3-more) |
| n 個 process 搶 m 份資源 | [103 Q1](#ex-103-q1) | [3.2](#u3-more) |
| 哲學家，筷子放在中間 | [100 Q3](#ex-100-q3) | [3.2](#u3-more) |
| wait-die、wound-wait | [104 Q8(2)](#ex-104-q8-2)；[107 Q7(9)](#ex-104-q8-2) 是非 | [3.2](#u3-more) |

#### 四個條件的英文定義（114 Q8d）

填空題會給英文定義、要你填名詞。課本的寫法：

- **mutual exclusion**：at least one resource must be held in a **nonsharable** mode; only one process at a time can use the resource.
- **hold and wait**：a process must be **holding** at least one resource and **waiting** to acquire additional resources that are currently being held by other processes.
- **no preemption**：a resource can be released only **voluntarily** by the process holding it, after that process has completed its task.
- **circular wait**：a set of waiting processes $\{P_0,\dots,P_n\}$ exists such that $P_0$ is waiting for a resource held by $P_1$, $P_1$ for $P_2$, …, and $P_n$ for $P_0$.

認關鍵字：nonsharable → mutual exclusion；holding … and waiting → hold and wait；voluntarily → no preemption；$P_n$ waits for $P_0$ → circular wait。

<div id="ex-114-q8d"></div>

!!! example "114 Q8d（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (d) A deadlock situation can arise if four conditions hold at the same time: mutual exclusion, \_\_\_\_\_\_, no preemption, and circular wait.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(d) 說：四個條件同時（at the same time）成立時，就可能（can arise）發生死結，這四個是 mutual exclusion、＿＿、no preemption、circular wait，問缺的是哪一個條件。

    **怎麼解**　四個條件照課本的順序背成一串：mutual exclusion、hold and wait、no preemption、circular wait。題目給了第 1、3、4 個，缺的是第 2 個。

    **詳解**　答案是 **hold and wait**：一個 process 手上至少拿著一個資源，同時又在等別的 process 手上的資源（上面的英文定義）。

<div class="vq" data-qid="v-114-q8d" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8d.** 同樣是死結的條件，改問資源配置圖。

<div class="en-q" markdown="1">

Fill in the blank: If each resource type has exactly one instance, a \_\_\_\_\_\_ in the resource-allocation graph is both a necessary and a sufficient condition for a deadlock.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　資源配置圖裡，process 指向資源是「在要」，資源指向 process 是「被它拿著」。想想 circular wait 在圖上長什麼樣子。

    **詳解**　每種資源只有一個 instance 時，圖上有 cycle 就一定死結（cycle 上的每個 process 都在等下一個人手上唯一的那個資源），沒有 cycle 就一定沒有死結。資源有多個 instance 時，cycle 只是必要條件，不一定死結，[101 Q2a 的變化題](#q-v-101-q2a)就是這種例子。

    **答案**：cycle。

</div>

<div id="ex-101-q2a"></div>

!!! example "101 Q2a（8%）"
    <div class="en-q" markdown="1">

    2\. (a) (8%) What are the four conditions to result in a deadlock? Please detail each condition in your answer.

    <div class="dim" markdown="1">

    (b) (2%) Will a deadlock necessarily arise when any of the four conditions occur? Why or why not? Please explain your reason.

    </div>

    </div>

    **這題在問什麼**　造成死結的四個條件（four conditions to result in a deadlock）是什麼，而且每個條件都要詳細說明（detail each condition）。8 分四個條件，每個 2 分：只寫名稱不夠，要寫出它的意思。淡色的 (b) 問四個條件是不是任一個成立就一定死結，在 [3.2](#ex-101-q2b) 詳解。

    **怎麼解**

    1. 四個名稱照課本的順序：mutual exclusion、hold and wait、no preemption、circular wait。
    2. 每個照上面的英文定義寫一兩句，關鍵字要出現：nonsharable、holding … and waiting、released only voluntarily、$P_n$ 等 $P_0$ 繞成一圈。
    3. 最後補一句：四個條件要同時成立才會死結。

    **詳解**　四個條件和它們的意思（英文定義在上面）：

    - **mutual exclusion**：至少有一個資源一次只能給一個 process 用（不能共享）；別人要用就得等它放掉。
    - **hold and wait**：process 手上拿著至少一個資源，同時在等別的 process 手上的資源。
    - **no preemption**：資源不能被搶走，只能由拿著它的 process 用完之後自己放。
    - **circular wait**：有一群在等待的 process $P_0, P_1, \dots, P_n$，$P_0$ 等 $P_1$ 手上的資源、$P_1$ 等 $P_2$ 的、……、$P_n$ 等 $P_0$ 的，繞成一圈。

    四個要**同時**成立才可能死結，[3.0](#u3-0) 的表把每個條件對到「兩個人各拿一支筷子」的例子。

<div class="vq" data-qid="v-101-q2a" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q2a.** 同樣是死結的條件，實際看一張資源配置圖：有 cycle，但是不是死結？

<div class="en-q" markdown="1">

A system has two resource types R1 and R2, each with two instances. The current state is:

- P1 holds one instance of R2 and requests one instance of R1.
- P2 holds one instance of R1.
- P3 holds one instance of R1 and requests one instance of R2.
- P4 holds one instance of R2.

(a) Does the resource-allocation graph contain a cycle?

(b) Is the system deadlocked? Explain.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　先畫圖找 cycle。資源有多個 instance 時，有 cycle 不代表死結，要看有沒有 process 能做完、把資源放出來。

    **詳解**　(a) 有：P1 → R1 → P3 → R2 → P1。P1 要 R1，R1 的一個 instance 在 P3 手上；P3 要 R2，R2 的一個 instance 在 P1 手上。

    (b) 沒有死結。P2 和 P4 沒有在等任何資源，可以做完：P4 做完放出 R2 的一個 instance，給 P3；P3 做完放出 R1 和 R2；P2 做完也放出 R1。這樣 P1 也拿得到 R1，所有 process 都能做完。

    mutual exclusion、hold and wait、no preemption 都成立，也有 cycle，但 R1、R2 還各有一個 instance 在 cycle 外面的 P2、P4 手上，P2、P4 做完就會放出來，所以大家不是永遠在等。

    **答案**：(a) 有 cycle；(b) 沒有死結，P2、P4 做完放出資源後，所有 process 都能做完。

</div>

<div class="mcq" data-ans="3" data-qid="u3-1-fill" markdown="1">

**觀念題 6.** “A resource can be released only voluntarily by the process holding it, after that process has completed its task.” 這句話描述的是哪一個條件？

1. mutual exclusion
2. hold and wait
3. no preemption
4. circular wait

??? quiz "看解析"
    **C**。關鍵字是 released only voluntarily：只能自己放，別人搶不走，就是 no preemption。

</div>

#### circular wait 蘊含 hold and wait（115 Q1g）

circular wait 是一圈 process：$P_0$ 等 $P_1$ 手上的資源、$P_1$ 等 $P_2$ 的、…、$P_n$ 等 $P_0$ 的。看圈上的任何一個 $P_i$：

- 它在**等** $P_{i+1}$ 手上的資源；
- 它**拿著** $P_{i-1}$ 在等的那個資源。

所以圈上每個 process 都「拿著資源又在等」，hold and wait 自動成立。課本因此說四個條件**不是完全獨立的**。反過來不成立：P1 拿著 R1 在等 R2，R2 在 P2 手上，但 P2 沒有在等任何東西，這樣有 hold and wait，卻沒有繞成一圈。

<div id="ex-115-q1g"></div>

!!! example "115 Q1g（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (g) Among all necessary deadlock conditions, the condition of \_\_\_\_\_\_ implies the condition of hold and wait.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(g) 說：在死結的所有必要條件裡，＿＿ 這個條件蘊含（implies）hold and wait 這個條件。implies 的意思是「只要它成立，hold and wait 就一定成立」。

    **怎麼解**　四個條件裡，只有一個本身就包含「拿著資源又在等」：circular wait 那一圈裡，每個 process 都拿著前一個人在等的資源、又在等下一個人手上的資源，這正是 hold and wait（上面的說明）。

    **詳解**　答案是 **circular wait**。圈上的每個 $P_i$ 都在等 $P_{i+1}$ 手上的資源（wait），而且拿著 $P_{i-1}$ 在等的資源（hold），所以 circular wait 成立時 hold and wait 一定成立。反過來不成立，所以課本說四個條件並不完全獨立。

<div class="vq mcq" data-ans="2" data-qid="v-115-q1g" markdown="1">

**變化題 115 Q1g.** 同樣是死結的必要條件，改問「一開始就把資源全部要齊」破壞的是哪一個。

<div class="en-q" markdown="1">

Requiring each process to request and be allocated all of its resources before it begins execution prevents deadlocks by ensuring that which necessary condition never holds?

</div>

1. Mutual exclusion
2. Hold and wait
3. No preemption
4. Circular wait

??? quiz "看答案"
    **怎麼解**　一開始就把資源全部拿齊，process 執行的過程中還會不會「拿著一些、又在等別的」？

    **詳解**　一開始就把資源全部拿齊，執行中就不會再等資源，hold and wait 不會成立。缺點：資源利用率低（很早就拿了、很晚才用），而且需要很多熱門資源的 process 可能一直湊不齊，發生 starvation。另一種做法是要新資源前，先把手上的全部放掉。

    **答案**：B（hold and wait）。

</div>

<div class="mcq" data-ans="2" data-qid="u3-1-imply" markdown="1">

**觀念題 7.** 下面哪一句是對的？

1. hold and wait 成立，circular wait 就一定成立
2. circular wait 成立，hold and wait 就一定成立
3. 四個條件互相獨立，誰成立都跟別人無關
4. no preemption 成立，circular wait 就一定成立

??? quiz "看解析"
    **B**。圈上的每個人都拿著前一個人要的資源、又在等下一個人的資源。A 反過來不對：可以只有一個人拿著又在等，沒有繞成圈（上面 P1、P2 的例子）。

</div>

#### 處理死結的三種方法（115 Q3a）

1. **不讓死結發生**：prevention 用規則讓某個條件永遠不成立；avoidance 每次分配前檢查，分配後仍然 safe 才給（[3.0](#u3-0) 的 Banker's algorithm）。
2. **讓它發生，再偵測、復原**：定期跑偵測演算法，發現死結就終止 process 或搶回資源。
3. **忽略**：假裝死結不會發生。聽起來很隨便，但死結很少發生，前兩種方法又都要一直付出代價（限制申請方式、每次分配都要計算、定期偵測），所以 Linux、Windows 等大多數 OS 都採用這種，由寫程式的人自己避免（例如固定拿 lock 的順序）。

<div id="ex-115-q3a"></div>

!!! example "115 Q3a（6%）"
    <div class="en-q" markdown="1">

    3\. (a) (6%) Please give three common ways to handle a deadlock problem in operating systems.

    <div class="dim" markdown="1">

    (b) (4%) Explain copy-on-write from the perspective of memory management.

    </div>

    </div>

    **這題在問什麼**　作業系統處理死結問題常見的三種方式（three common ways to handle）。6 分三種，每種 2 分：名稱加一兩句怎麼做。淡色的 (b) 問 copy-on-write，在 [4.3](#ex-115-q3b)。

    **怎麼解**

    1. 三種照課本：用規則保證不會死結（prevention 或 avoidance）、允許死結發生再偵測和復原（detection and recovery）、忽略（大多數 OS 的做法）。
    2. 每種寫一句「怎麼做」；第一種最好分別說明 prevention 和 avoidance。
    3. 第三種補一句為什麼大多數 OS 選它。

    **詳解**

    1. **預防或避免（prevention／avoidance）**：保證系統永遠不會進入死結狀態。
    2. **偵測與復原（detection and recovery）**：允許死結發生，偵測到之後終止 process 或搶回資源。
    3. **忽略（ignore）**：假裝死結不會發生，Linux、Windows 等大多數 OS 採用這個做法，由開發者自行處理。

<div class="vq" data-qid="v-115-q3a" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q3a.** 同樣是處理死結的方法，改問偵測到死結以後，怎麼用「終止 process」來恢復。另外 [3.5 考古變化 1](#q-u3-exam-1) 也改自這題。

<div class="en-q" markdown="1">

After a deadlock is detected, the system may recover by terminating processes.

(a) Compare "abort all deadlocked processes" with "abort one process at a time until the deadlock cycle is eliminated".

(b) List factors that may determine which process to abort.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　兩種做法的取捨：一次全部終止損失大但簡單；一次一個損失小，但每次都要重新檢查死結解開了沒。挑誰終止，就挑「代價最小」的。

    **詳解**　(a) 全部終止：一定能解開死結，但代價大，所有 process 做到一半的工作都要重來。一次終止一個：損失比較小，但每終止一個就要再跑一次 deadlock-detection algorithm，看死結解開了沒，額外的開銷大。

    (b) 可以考慮：process 的 priority；已經算了多久、還要多久才做完；用了哪些、多少資源（好不好搶回來）；還需要多少資源才能做完；總共要終止幾個 process；是互動式還是批次的。另外要避免每次都挑同一個 process（starvation），例如把它被 rollback 的次數也算進代價。

    **答案**：(a) 全部終止代價大，一次終止一個要反覆執行偵測；(b) priority、已經執行和還要執行的時間、用了多少資源等。

</div>

<div class="mcq" data-ans="2" data-qid="u3-1-ignore" markdown="1">

**觀念題 8.** Linux、Windows 對一般程式的死結，採用哪一種做法？

1. avoidance：每次分配資源都跑 Banker's algorithm
2. 忽略：交給寫程式的人自己避免
3. prevention：強制所有資源編號、依序申請
4. 每秒跑一次偵測演算法

??? quiz "看解析"
    **B**。Banker's algorithm 要事先知道每個 process 最多需要多少資源，一般程式做不到，而且每次分配都要算；定期偵測也要花時間。死結又很少發生，所以大多數 OS 選擇忽略。

</div>

#### deadlock prevention：四個條件各怎麼破壞（112 Q8a）

| 條件 | 怎麼破壞 | 問題 |
|---|---|---|
| mutual exclusion | 讓資源可以共享，例如唯讀檔案 | mutex lock、印表機本質上不能共享，**通常破壞不了** |
| hold and wait | 開始前一次申請全部；或手上沒資源時才能申請（要新的先放掉舊的） | 資源拿了很久才用，**使用率低**；要很多熱門資源的 process 可能一直湊不齊（**starvation**） |
| no preemption | 申請不到時，把手上的資源全部放掉，等全部都拿得到再重來 | 只適合 CPU 暫存器、記憶體這種**狀態可以存起來再恢復**的資源；mutex lock、印表機不行 |
| circular wait | 所有資源類型編號，只能**依編號遞增**申請 | 最實用；但所有程式都要遵守同一個順序 |

hold and wait 的例子：一個程式要把 DVD 的資料複製到硬碟、排序，再用印表機印出來。規定一開始就申請全部的話，印表機從頭被佔到尾，可是它只在最後才用到。

circular wait 的規則為什麼有效，是[單元 3 小考](#u3-quiz)的第 1 題。

<div id="ex-112-q8a"></div>

!!! example "112 Q8a（4%）"
    <div class="en-q" markdown="1">

    8\. (a) (4%) Explain how the deadlock prevention scheme works.

    <div class="dim" markdown="1">

    (b) (3%) Explain three latencies concerned by a real-time system.

    (c) (3%) Give three reasons not to use caching in a distributed file system.

    </div>

    </div>

    **這題在問什麼**　deadlock prevention（死結預防）是怎麼運作的（how ... works）。4 分：先說原理（讓四個必要條件至少一個不成立），再說每個條件各怎麼破壞。淡色的 (b) 在 [6.1](#ex-112-q8b)、(c) 在 [6.1](#ex-112-q8c)。

    **怎麼解**

    1. 原理一句話：死結要四個條件同時成立，所以只要保證其中至少一個永遠不成立，就不會死結。
    2. 四個條件各寫一個破壞的方法（上面的表），可以順便寫缺點。
    3. 指出最實用的是破壞 circular wait：資源類型編號，只能依遞增的順序申請。

    **詳解**　確保四個必要條件中**至少一個不可能成立**：

    - mutual exclusion：盡量讓資源可共享（例如唯讀檔案）。
    - hold and wait：要求 process 一開始就申請所有資源，或申請新資源前先釋放手上的。
    - no preemption：申請不到時，強制釋放已持有的資源。
    - circular wait：所有資源類型編號，只能**依遞增順序**申請。

<div class="vq" data-qid="v-112-q8a" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q8a.** 同樣是 deadlock prevention，證明「照資源編號申請」為什麼不會有 circular wait。另外 [3.5 考古變化 1](#q-u3-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Suppose that each resource type $R_i$ is assigned a unique integer ${F(R_i)}$, and every process must request resources in strictly increasing order of $F$. Prove that a circular wait cannot occur.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　反證法：假設有一個 circular wait，沿著圈把「拿著的」和「在要的」資源編號串起來，看會得到什麼。

    **詳解**　假設有 circular wait：${P_0,P_1,\dots,P_n}$，$P_i$ 在等 $R_i$，而 $R_i$ 被 $P_{i+1}$ 拿著（$P_n$ 等的 $R_n$ 被 $P_0$ 拿著）。$P_{i+1}$ 拿著 $R_i$、又在要 $R_{i+1}$，照規則 ${F(R_i)\lt F(R_{i+1})}$。沿著圈走一圈：

    $$F(R_0)\lt F(R_1)\lt\cdots\lt F(R_n)\lt F(R_0)$$

    得到 ${F(R_0)\lt F(R_0)}$，矛盾。所以不會有 circular wait，也就不會死結。

    **答案**：假設有 circular wait，編號會沿著圈一路變大再回到起點，得到 ${F(R_0)\lt F(R_0)}$ 的矛盾。

</div>

<div class="mcq" data-ans="3" data-qid="u3-1-prev" markdown="1">

**觀念題 9.** 「申請不到新資源時，就把手上的資源全部放掉」這種破壞 no preemption 的做法，適合用在哪種資源？

1. 印表機
2. mutex lock
3. CPU 暫存器、記憶體這種狀態可以存起來、之後再恢復的資源
4. 任何資源都適合

??? quiz "看解析"
    **C**。放掉之後還要能「接著做」，資源的狀態就得存得起來。印表機印到一半被拿走，紙上已經印了一半；mutex lock 被拿走，它保護的資料可能改到一半。

</div>

### 3.2 死結的考古題補充：哲學家、磁帶機、wait-die {#u3-more}

100、101、103、104、105、107 年考過的死結題：條件和預防、避免的差別，加上三種固定題型。

#### 四個條件是「必要」不是「充分」

四個條件**同時**成立才可能死結，只有其中一個成立不會死結。這考過問答和是非，原題和寫法在下面（[101 Q2b、102 Q5(2)](#ex-101-q2b)）。

<div id="ex-101-q2b"></div>

!!! example "101 Q2b（2%）、102 Q5(2)（2%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    2\. (a) (8%) What are the four conditions to result in a deadlock? Please detail each condition in your answer.

    </div>

    (b) (2%) Will a deadlock necessarily arise when any of the four conditions occur? Why or why not? Please explain your reason.

    </div>

    <div class="en-q" markdown="1">

    5\. **True-false questions (total 14%; each subquestion deserves 2%):** Please mark either ‘O’ or ‘X’ to respectively answer “yes” or “no” for each subquestion. Notice that you will get **-2 point** for each wrong answer until no point can be deducted from this question.

    (2) A deadlock situation must arise if any of the following four conditions holds in a computer system: mutual exclusion, hold and wait, no preemption, and circular wait. Therefore, to vanquish the deadlock, we have to see what conditions cause that deadlock and then try to conquer each of them.

    </div>

    **這題在問什麼**　兩題問的是同一件事：四個條件中只要有一個成立，是不是就一定會死結。101 Q2(b) 問：四個條件任何一個出現時（when any of the four conditions occur），死結一定會發生嗎（necessarily arise）？為什麼？2 分。102 Q5 是 7 小題是非，每題 2 分、答錯倒扣 2 分（扣到這一題 0 分為止），各小題互不相關（整題在 [6.2](#ex-102-q5)）。(2) 說：電腦系統裡，四個條件任何一個成立（if any of ... holds），死結就一定會發生（must arise）；所以要消滅（vanquish）死結，就要看是哪些條件造成的，再一個一個克服（conquer each of them）。

    淡色的 101 Q2(a) 在 [3.1](#ex-101-q2a)。

    **怎麼解**

    1. 抓關鍵字：any（任一個）配上 necessarily／must（一定）。
    2. 想必要和充分的差別：死結發生時四個條件一定都成立（必要），但只有一個成立不會讓死結發生（不充分）。
    3. 舉一個只有一個條件成立、卻不會死結的例子。
    4. 102 的後半句也要看：預防死結只要讓一個條件不成立就夠了。

    **詳解**　不一定。四個是**必要條件**（necessary conditions）：死結發生時一定四個同時成立；反過來，只有其中一個成立不會死結。例如只有 mutual exclusion：印表機一次只能一個人用，但大家用完就放，等的人遲早輪得到。就算四個都成立，如果資源有好幾份，也不一定死結（[觀念題 10](#q-u3-more-nec)）。所以 101 Q2(b) 答「不一定」，102 Q5(2) 答 **X**。102 的後半句也有問題：預防死結只要讓**一個**條件不成立就夠了（[3.1](#ex-112-q8a) 的 prevention），不必每個都克服。

<div class="vq mcq" data-ans="2" data-qid="v-101-q2b" markdown="1">

**變化題 101 Q2b.** 同樣是「必要條件、充分條件」的是非題，改問 unsafe state。

<div class="en-q" markdown="1">

True or false: An unsafe state is always a deadlocked state.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　safe 和 unsafe 是 avoidance 用的概念：safe 表示「保證能讓大家都做完」，unsafe 只表示「不能保證」。

    **詳解**　safe state 一定沒有死結；unsafe state 只是可能走到死結，不一定已經死結。也就是說，死結的狀態是 unsafe state 的一部分。例如 unsafe 狀態下，如果 process 沒有真的申請到宣告的最大需求（提早放掉資源），系統還是能全部做完。banker's algorithm 的做法是不進入 unsafe state，因為進去以後作業系統就沒辦法保證不死結。

    **答案**：X（False）。

</div>

<div class="mcq" data-ans="2" data-qid="u3-more-nec" markdown="1">

**觀念題 10.** 下面兩句話各對不對？(甲) 系統死結了，四個條件一定都成立。(乙) 四個條件都成立，系統一定死結。

1. 甲對、乙對
2. 甲對、乙錯
3. 甲錯、乙對
4. 甲錯、乙錯

??? quiz "看解析"
    **B**。四個是**必要**條件：死結時一定都成立，所以甲對。但它們不是充分條件：[3.0](#u3-0) 圖 (b) 每種資源有 2 份，P1、P3 拿著資源又在等、等待繞成一圈，可是 P4 做完會放出 R2，大家都做得完，所以乙錯。只有每種資源都只有 1 份時，四個條件成立才等於死結。

</div>

#### 預防（prevention）和避免（avoidance）差在哪

| | deadlock prevention | deadlock avoidance |
|---|---|---|
| 做法 | 用規則讓四個條件**至少一個永遠不成立**（[3.1 的 112 Q8a](#ex-112-q8a)） | 每次要分配資源時**檢查**：分配後還是 safe state 才給（[3.0](#u3-0) 的 Banker's algorithm） |
| 需要的資訊 | 不用 | 每個 process **最多需要多少**資源 |
| 代價 | 限制多，資源用得沒效率 | 每次分配都要計算 |

<div id="ex-107-q1-4"></div>

!!! example "107 Q1(4)（4%）、105 Q1(2)（3%）"
    <div class="en-q" markdown="1">

    1\. **[Process Management: 15%]**

    <div class="dim" markdown="1">

    (1) Explain the two basic models of inter-process communication. (4%)

    (2) When will a race condition occur? (2%)

    (3) What are the three requirements that a critical-section solution should meet? (3%)

    </div>

    (4) What is the difference between deadlock prevention and deadlock avoidance? (4%)

    <div class="dim" markdown="1">

    (5) When will priority inversion occur in process synchronization? (2%)

    </div>

    </div>

    <div class="en-q" markdown="1">

    1\. **[Process and Synchronization: 10%]**

    <div class="dim" markdown="1">

    (1) What is the priority inversion problem? How can we solve this problem? (4%)

    </div>

    (2) Please explain how a deadlock avoidance scheme works? (3%)

    <div class="dim" markdown="1">

    (3) Please give three necessary conditions for any solution to the critical-section problem. (3%)

    </div>

    </div>

    **這題在問什麼**　107 問 deadlock prevention 和 deadlock avoidance 差在哪（What is the difference），4 分；105 問 deadlock avoidance 是怎麼運作的（how ... works），3 分。兩題的重點都是把 avoidance 講清楚。

    淡色的部分在別處：107 Q1 的 (1) 在 [1.1](#ex-114-q6b)、(2) 在 [2.0](#ex-114-q8c)、(3) 在 [2.2](#ex-105-q1-3)、(5) 在 [2.2](#ex-105-q1-1)；105 Q1 的 (1) 在 [2.2](#ex-105-q1-1)、(3) 在 [2.2](#ex-105-q1-3)。

    **怎麼解**

    1. 差別（107）：照上面表格的三列寫：做法（事先破壞一個條件，或每次分配前檢查）、需要的資訊（不用，或要知道最大需求）、代價。
    2. avoidance 怎麼運作（105）：每個 process 事先宣告最大需求；有人申請時，假裝先分配，再跑 safety algorithm 看找不找得到一個讓大家都做得完的順序（safe sequence）；找得到（safe state）才真的給，否則讓它等。
    3. 點出實際的方法：資源有好幾份時用 Banker's algorithm（[3.0](#u3-0)）；每種資源只有一份時，可以在資源分配圖上加 claim edge，有 cycle 就不給（[猜題 2](#q-u3-bank-g2)）。

    **詳解**　prevention 事先用規則破壞四個必要條件之一，例如資源依編號申請（破壞 circular wait），系統根本不可能死結。avoidance 不限制申請方式，但要事先知道每個 process 最多需要多少資源；每次有人申請，就假裝先給它，看看是否仍然存在一個順序能讓所有 process 都做完（safe state），是才真的給，否則讓它等。

<div class="vq" data-qid="v-107-q1-4" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q1(4).** 同樣是 deadlock avoidance，用 banker's algorithm 判斷安全狀態，再看答應一個申請會不會變成不安全。另外 [3.5 考古變化 2](#q-u3-exam-2) 也改自這題。

<div class="en-q" markdown="1">

A system has 12 identical tape drives and three processes.

| Process | Maximum needs | Currently allocated |
|---|---|---|
| P0 | 10 | 5 |
| P1 | 4 | 2 |
| P2 | 9 | 2 |

(a) Is the system in a safe state? If so, give a safe sequence.

(b) If P2 requests one more tape drive and the request is granted, is the resulting state safe?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　Available ＝ 總數 − 已配置；Need ＝ Maximum − Allocated。找一個 Need ≤ Available 的 process，假設它做完、放回手上的磁帶機，一直重複，看能不能全部做完。

    **詳解**　(a) Available ${=12-(5+2+2)=3}$。Need：P0 5、P1 2、P2 7。

    - P1 需要 2，${2\le3}$，做完放回 2：Available 5。
    - P0 需要 5，${5\le5}$，做完放回 5：Available 10。
    - P2 需要 7，${7\le10}$，做完。

    所以是安全狀態，safe sequence 是 P1、P0、P2。

    (b) 給 P2 一台：Available 2，Need 變成 P0 5、P1 2、P2 6。P1 做完放回 2，Available 4；P0 要 5、P2 要 6，都大於 4，沒辦法保證做完，是 unsafe。所以 banker's algorithm 不會答應這個申請，P2 要先等。

    **答案**：(a) 安全，safe sequence 是 P1、P0、P2；(b) 答應以後變成 unsafe，所以要讓 P2 等。

</div>

<div class="mcq" data-qid="u3-more-3" data-ans="4" markdown="1">

**觀念題 11.** deadlock avoidance 和 prevention 最大的不同是？

1. avoidance 允許死結發生再處理
2. prevention 需要知道每個 process 最多要多少資源
3. 兩個一樣
4. avoidance 每次分配前檢查會不會進入 unsafe state，prevention 是事先破壞某個必要條件

??? quiz "看解析"
    **D**。A 說的是 detection and recovery；B 剛好相反，需要事先知道最大需求的是 avoidance（Banker's algorithm）。

</div>

#### n 個 process 搶 m 份資源

這類題目問的是：**不管大家用什麼順序申請**，系統都不會死結。所以要想**最壞的順序**，看最壞的時候會不會卡住。

先假設：每個 process 最多要 $k$ 份資源、一次申請一份，拿滿 $k$ 份就能做完，做完把手上的全部還回來。

**死結時是什麼樣子**：每個 process 都卡住，表示每個人都還沒拿滿（手上最多 $k-1$ 份），而且池子裡一份都不剩（有剩的話，就能給某個人）。所以死結時，大家手上加起來就是全部的 $m$ 份資源，而且最多只有 ${n(k-1)}$ 份。

反過來說，只要資源總數 $m$ 比 ${n(k-1)}$ 多，大家都只差一份的時候，池子裡還剩至少一份；給某個人，他湊滿 $k$ 份做完、還回來，其他人就能一個接一個做完：

$${n(k-1)+1\le m}\quad\Rightarrow\quad\text{一定不會死結}$$

**小例子**：4 份資源，每個 process 最多要 2 份，也就是 $k=2$。

<figure class="fig">
<svg viewBox="0 0 360 200" role="img" aria-label="資源池：上面 3 個 process、4 份資源，每人各拿 1 份還剩 1 份，給 P3 湊滿 2 份，不會死結；下面 4 個 process、4 份資源，每人各拿 1 份，池子空了，大家都在等第 2 份，死結。">
<text x="12" y="10" text-anchor="start" dominant-baseline="central" class="sm">3 個 process，4 份資源（每人最多要 2 份）</text>
<text x="23" y="40" text-anchor="middle" dominant-baseline="central" class="sm">P1</text>
<rect class="fb" x="36" y="31" width="16" height="18" rx="3"/>
<rect class="dash" x="54" y="31" width="16" height="18" rx="3"/>
<text x="85" y="40" text-anchor="middle" dominant-baseline="central" class="sm">P2</text>
<rect class="fb" x="98" y="31" width="16" height="18" rx="3"/>
<rect class="dash" x="116" y="31" width="16" height="18" rx="3"/>
<text x="147" y="40" text-anchor="middle" dominant-baseline="central" class="sm">P3</text>
<rect class="fb" x="160" y="31" width="16" height="18" rx="3"/>
<rect class="dash" x="178" y="31" width="16" height="18" rx="3"/>
<text x="308" y="13" text-anchor="middle" dominant-baseline="central" class="sm">池子</text>
<rect class="box" x="270" y="22" width="76" height="36" rx="8"/>
<rect class="fc" x="300" y="31" width="16" height="18" rx="3"/>
<text x="308" y="70" text-anchor="middle" dominant-baseline="central" class="sm tc">剩 1 份</text>
<line class="arw-c" x1="269" y1="40" x2="208" y2="40"/>
<polygon class="ah-c" points="199,40 208,35 208,45"/>
<text x="234" y="28" text-anchor="middle" dominant-baseline="central" class="sm tc">給 P3</text>
<text x="150" y="76" text-anchor="middle" dominant-baseline="central" class="sm tc">P3 湊滿 2 份，做完還回 2 份</text>
<line class="ax" x1="12" y1="100" x2="348" y2="100"/>
<text x="12" y="118" text-anchor="start" dominant-baseline="central" class="sm">4 個 process，4 份資源</text>
<text x="23" y="148" text-anchor="middle" dominant-baseline="central" class="sm">P1</text>
<rect class="fb" x="36" y="139" width="16" height="18" rx="3"/>
<rect class="dash" x="54" y="139" width="16" height="18" rx="3"/>
<text x="62" y="166" text-anchor="middle" dominant-baseline="central" class="sm tt">等</text>
<text x="85" y="148" text-anchor="middle" dominant-baseline="central" class="sm">P2</text>
<rect class="fb" x="98" y="139" width="16" height="18" rx="3"/>
<rect class="dash" x="116" y="139" width="16" height="18" rx="3"/>
<text x="124" y="166" text-anchor="middle" dominant-baseline="central" class="sm tt">等</text>
<text x="147" y="148" text-anchor="middle" dominant-baseline="central" class="sm">P3</text>
<rect class="fb" x="160" y="139" width="16" height="18" rx="3"/>
<rect class="dash" x="178" y="139" width="16" height="18" rx="3"/>
<text x="186" y="166" text-anchor="middle" dominant-baseline="central" class="sm tt">等</text>
<text x="209" y="148" text-anchor="middle" dominant-baseline="central" class="sm">P4</text>
<rect class="fb" x="222" y="139" width="16" height="18" rx="3"/>
<rect class="dash" x="240" y="139" width="16" height="18" rx="3"/>
<text x="248" y="166" text-anchor="middle" dominant-baseline="central" class="sm tt">等</text>
<text x="308" y="121" text-anchor="middle" dominant-baseline="central" class="sm">池子</text>
<rect class="box" x="270" y="130" width="76" height="36" rx="8"/>
<text x="308" y="148" text-anchor="middle" dominant-baseline="central" class="tt">空</text>
<text x="308" y="178" text-anchor="middle" dominant-baseline="central" class="sm tt">剩 0 份</text>
<text x="130" y="186" text-anchor="middle" dominant-baseline="central" class="sm tt">誰都湊不到第 2 份：死結</text>
</svg>
<figcaption>藍色是已經拿到的那 1 份，虛線格是還在等的第 2 份。上：最壞也還剩 1 份，給誰都能讓他做完、還回 2 份。下：池子空了，每個人都在等。</figcaption>
</figure>

- **3 個 process**：最壞是 3 人各拿 1 份，用掉 3 份，池子還剩 1 份。給 P3，P3 湊滿 2 份做完、還回 2 份，P1、P2 接著做完。${3\times1+1=4\le4}$，不會死結。
- **4 個 process**：4 人各拿 1 份，4 份全部用完，每個人都在等第 2 份，死結。${4\times1+1=5>4}$。

所以 4 份資源、每人最多 2 份時，最多 3 個 process 能保證不死結。

<div id="ex-103-q1"></div>

!!! example "103 Q1（10%）"
    <div class="en-q" markdown="1">

    *INSTRUCTIONS: If any question is unclear or you believe some assumptions need to be made, state your assumptions clearly at the beginning of your answer.*

    1\. (10%) A computer has six tape drives, with n processes competing for them. Each process may need two drives. For which values of n is the system deadlock free?

    </div>

    **這題在問什麼**　電腦有 6 台磁帶機（tape drives），n 個 process 在搶這些磁帶機，每個 process 可能需要（may need）2 台。問 n 是哪些值時，系統保證不會死結（deadlock free）。考卷開頭的說明（INSTRUCTIONS）要求：需要假設的地方，要在答案的開頭寫清楚。這題要假設的是「每個 process 最多需要 2 台、一次申請一台，做完就把 2 台都放回」。

    **怎麼解**

    1. 先寫假設：每個 process 最多需要 2 台，拿到 2 台就能做完並放回。
    2. 找最壞的情況：每個 process 都只拿到 1 台、在等第 2 台。
    3. 最壞的情況下只要還剩至少 1 台，就一定有人湊得到 2 台、做完放回，其他人再接著做：$n\times(2-1)+1\le 6$。
    4. 解出 $n\le 5$，再說明 $n=6$ 時怎麼死結。

    **詳解**

    **最壞的情況**：每個 process 都先拿到 1 台，再等第 2 台。如果 6 台全部被 6 個 process 各拿 1 台，大家都在等，就死結了。

    - **n ≤ 5（不會死結）**：最多 5 個 process 各拿 1 台，還剩至少 1 台。一定有人拿得到第 2 台，做完後放出 2 台，其他人就接著做得完。
    - **n ≥ 6**：6 個 process 各拿 1 台時就死結。

    **一般公式**：m 份資源、n 個 process、每個最多需要 k 份，不會死結的條件是 $n(k-1)+1\le m$（每個人都只差一份時，還剩一份給某個人）。這題 $n\times1+1\le6$，$n\le5$。

<div class="vq" data-qid="v-103-q1" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q1.** 同樣是磁帶機和死結，這次每個 process 的最大需求不一樣。另外 [3.5 考古變化 3](#q-u3-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A system has three processes whose maximum needs for tape drives are 2, 3, and 4, respectively. Each process requests drives one at a time, and releases all of them when it finishes.

(a) If there are 7 tape drives, can the system deadlock?

(b) What if there are only 6 tape drives?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　最壞的情況是每個 process 都拿到「最大需求少一台」，大家都在等最後一台。如果這時候還剩至少一台，就一定有人能做完。

    **詳解**　每個 process 都拿到最大需求 − 1 台時，總共是 ${(2-1)+(3-1)+(4-1)=6}$ 台。

    (a) 7 台：最壞情況用掉 6 台，還剩 1 台，給誰都能讓那個 process 湊滿、做完、放回所有磁帶機，所以不會死結。

    (b) 6 台：三個 process 分別拿 1、2、3 台，6 台全部用完，每個都還差一台，互相等待，會死結。

    一般規則：最大需求分別是 $m_i$ 的 process 搶 $R$ 個資源，${\sum(m_i-1)\lt R}$ 就不會死結。原題是每個都要 2 台的特例：${n\lt6}$，也就是 ${n\le5}$。

    **答案**：(a) 7 台不會死結；(b) 6 台可能死結。

</div>

<div class="mcq" data-qid="u3-more-1" data-ans="3" markdown="1">

**觀念題 12.** 10 份資源、n 個 process，每個最多需要 3 份。n 最大是多少時保證不會死結？

1. 3
2. 5
3. 4
4. 10

??? quiz "看解析"
    **C. 4**。條件 $n(k-1)+1\le m$：$2n+1\le10$，$n\le4.5$，所以 $n=4$。驗算：4 個 process 各拿 2 份，用掉 8 份，還剩 2 份，至少一個人能湊到 3 份做完。5 個 process 各拿 2 份就用光 10 份，死結。

</div>

#### 哲學家：筷子放在中間

**原本的哲學家問題**：5 位哲學家圍著圓桌，每兩人中間放一支筷子，共 5 支。哲學家想吃飯時，要拿起**左右兩邊**的筷子（一次拿一支），吃完再放回去。

如果 5 個人同時肚子餓、同時先拿起左手邊那支，每個人手上都有一支、都在等另一支，可是那一支在隔壁的人手上，誰也不會放手，就死結了：[3.0](#u3-0) 的四個條件全部成立，等待繞成一圈。

<figure class="fig">
<svg viewBox="0 0 360 246" role="img" aria-label="哲學家用餐。左：5 人圍桌，每兩人中間一支筷子，每個人都拿起一支、等隔壁手上那支，等待繞成一圈，死結。右：筷子全部放在中間，5 人各拿 1 支、中間 0 支，誰都湊不到兩支，死結。">
<circle class="box" cx="90" cy="118" r="30"/>
<line class="la" x1="104.6" y1="85.1" x2="109.9" y2="73.2" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="125.8" y1="121.8" x2="138.7" y2="123.1" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="97.5" y1="153.2" x2="100.2" y2="165.9" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="58.8" y1="136" x2="47.6" y2="142.5" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="63.2" y1="93.9" x2="53.6" y2="85.2" style="stroke-width:4.5;stroke-linecap:round"/>
<polygon class="ah" style="fill:var(--trap)" points="36.1,85.2 40,76.9 45.1,84"/>
<path class="ln" style="stroke:var(--trap);stroke-width:2;fill:none;stroke-dasharray:5 4" d="M76.2,56 L42.6,80.5"/>
<polygon class="ah" style="fill:var(--trap)" points="104.6,56.6 113.6,57.7 108.4,64.8"/>
<path class="ln" style="stroke:var(--trap);stroke-width:2;fill:none;stroke-dasharray:5 4" d="M144.7,85.8 L111,61.3"/>
<polygon class="ah" style="fill:var(--trap)" points="152.9,112.9 154.6,121.8 146.3,119.1"/>
<path class="ln" style="stroke:var(--trap);stroke-width:2;fill:none;stroke-dasharray:5 4" d="M137.6,160.1 L150.4,120.5"/>
<polygon class="ah" style="fill:var(--trap)" points="114.3,176.2 106.3,180.6 106.3,171.8"/>
<path class="ln" style="stroke:var(--trap);stroke-width:2;fill:none;stroke-dasharray:5 4" d="M64.7,176.2 L106.3,176.2"/>
<polygon class="ah" style="fill:var(--trap)" points="42.1,159.1 35.5,152.9 43.8,150.2"/>
<path class="ln" style="stroke:var(--trap);stroke-width:2;fill:none;stroke-dasharray:5 4" d="M26.8,111.9 L39.6,151.5"/>
<circle class="fb" cx="90" cy="46" r="14"/>
<text x="90" y="46" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="fb" cx="158.5" cy="95.8" r="14"/>
<text x="158.5" y="95.8" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="fb" cx="132.3" cy="176.2" r="14"/>
<text x="132.3" y="176.2" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<circle class="fb" cx="47.7" cy="176.2" r="14"/>
<text x="47.7" y="176.2" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="fb" cx="21.5" cy="95.8" r="14"/>
<text x="21.5" y="95.8" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<circle class="box" cx="270" cy="118" r="30"/>
<line class="la" x1="284.6" y1="85.1" x2="289.9" y2="73.2" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="305.8" y1="121.8" x2="318.7" y2="123.1" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="277.5" y1="153.2" x2="280.2" y2="165.9" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="238.8" y1="136" x2="227.6" y2="142.5" style="stroke-width:4.5;stroke-linecap:round"/>
<line class="la" x1="243.2" y1="93.9" x2="233.6" y2="85.2" style="stroke-width:4.5;stroke-linecap:round"/>
<text x="270" y="118" text-anchor="middle" dominant-baseline="central" class="sm tt">0 支</text>
<circle class="fb" cx="270" cy="46" r="14"/>
<text x="270" y="46" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<circle class="fb" cx="338.5" cy="95.8" r="14"/>
<text x="338.5" y="95.8" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<circle class="fb" cx="312.3" cy="176.2" r="14"/>
<text x="312.3" y="176.2" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<circle class="fb" cx="227.7" cy="176.2" r="14"/>
<text x="227.7" y="176.2" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<circle class="fb" cx="201.5" cy="95.8" r="14"/>
<text x="201.5" y="95.8" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<text x="90" y="14" text-anchor="middle" dominant-baseline="central">每兩人中間一支</text>
<text x="270" y="14" text-anchor="middle" dominant-baseline="central">全部放在中間</text>
<text x="90" y="214" text-anchor="middle" dominant-baseline="central" class="sm">每人拿一支，等隔壁那支</text>
<text x="90" y="233" text-anchor="middle" dominant-baseline="central" class="sm tt">等待繞成一圈：死結</text>
<text x="270" y="214" text-anchor="middle" dominant-baseline="central" class="sm">每人一支，中間 0 支</text>
<text x="270" y="233" text-anchor="middle" dominant-baseline="central" class="sm tt">誰都湊不到兩支：死結</text>
</svg>
<figcaption>紅色短線是每個人手上的那一支筷子。左：虛線箭頭是「在等誰手上的筷子」，繞成一圈就是死結。右：筷子放在中間時，危險的狀態是每人都拿著一支、中間一支都不剩。</figcaption>
</figure>

**筷子放在中間的版本**：筷子不再固定在兩人之間，全部放在桌子中央，任何兩支都能用。這就變成上面「n 個 process 搶 m 份資源」的情況：5 支筷子是一個資源池，5 位哲學家每人最多要 2 支。

- 用上面的條件：${5\times(2-1)+1=6>5}$，不保證不死結。最壞的順序就是右邊那張圖：5 人各拿 1 支，中間一支都不剩。
- 所以不能讓大家隨便拿，要在**每一次申請時檢查**，像 Banker's algorithm（[3.0](#u3-0)）一樣：先假裝給出去，看看給了之後，是不是**還有人能湊滿兩支、吃完放回來**；有才給，沒有就讓他先等。
- 判斷只需要看目前的狀態：每個人手上有幾支、桌上還剩幾支。

下面這題要你把這個檢查寫成一條簡單的規則：什麼情況下給出去，會走到「每人一支、桌上沒有」的狀態。

<div id="ex-100-q3"></div>

!!! example "100 Q3（15%）"
    <div class="en-q" markdown="1">

    **[Deadlocks 15%]**

    3\. Consider the dining-philosophers problem where the chopsticks are placed at the center of the table and any two of them could be used by a philosopher. Assume that requests for chopsticks are made one at a time. Describe a simple rule for determining whether a particular request could be satisfied without causing deadlock given the current allocation of chopsticks to philosophers.

    </div>

    **這題在問什麼**　哲學家用餐問題的變形：筷子不是放在每兩個人中間，而是全部放在桌子中央，任何兩支都可以用（any two of them），而且一次只申請一支（one at a time）。題目要你訂一個簡單的規則：看目前每位哲學家手上有幾支筷子（current allocation），判斷某一次申請能不能給、給了也不會造成死結。15 分，規則本身和「為什麼這樣不會死結」都要寫。題目沒說幾個人、幾支筷子，用經典的 5 人、5 支來想，規則要對一般的情況都成立。

    **怎麼解**

    1. 先想死結長什麼樣子：每個人手上都只有一支、桌上沒有筷子，大家都等不到第二支。
    2. 把一次申請分成三種情況看：申請第二支；申請第一支、桌上還有兩支以上；申請第一支、桌上只剩最後一支。
    3. 找出唯一危險的情況：最後一支被拿去當某人的「第一支」，而且沒有人手上有兩支（沒有人吃完會放回來）。規則就只擋這種情況。

    **詳解**

    **規則**：哲學家要拿**第一支**筷子時，如果桌上**只剩最後一支**、而且**沒有任何人已經拿著兩支**，就不給；其他情況都可以給。

    **為什麼**：死結只會發生在「每個人手上都只有一支、桌上沒筷子」。

    - 申請**第二支**：拿到就有兩支可以吃，吃完會放回兩支，永遠可以給（只要桌上有）。
    - 申請**第一支**，桌上還有兩支以上：給了之後桌上至少還有一支，還能讓某個拿著一支的人湊成兩支。
    - 申請**第一支**，桌上只剩一支：如果有人已經拿著兩支，他吃完會放回來，可以給；如果沒有人拿著兩支，把最後一支給出去，大家都只有一支、桌上沒了，就死結，所以不給。

<div class="vq" data-qid="v-100-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q3.** 同樣是哲學家用餐，回到筷子放在兩人中間的版本，說明兩種避免死結的做法。另外 [3.5 考古變化 4](#q-u3-exam-4) 也改自這題。

<div class="en-q" markdown="1">

In the standard dining-philosophers problem (five philosophers, one chopstick between each pair of neighbors), explain why each of the following rules prevents deadlock.

(a) At most four philosophers are allowed to sit at the table at the same time.

(b) An odd-numbered philosopher picks up the left chopstick first and then the right one, while an even-numbered philosopher picks up the right chopstick first and then the left one.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　死結的樣子是「每個人都拿著一支、等下一支」。(a) 看筷子夠不夠讓這件事發生；(b) 看還會不會形成那個圈。

    **詳解**　(a) 桌上最多 4 個人、筷子有 5 支：就算每個人都先拿起一支，也只用掉 4 支，還剩 1 支，鴿籠原理保證至少有一個人拿得到兩支。這個人吃完放下兩支，別人就能繼續，不會所有人都卡住。

    (b) 不對稱的拿法破壞 circular wait：一定有相鄰的兩個人，第一支要拿的是同一支筷子（夾在兩人中間），搶輸的人兩手空空地等，不會形成「每人拿一支、等下一支」的圈。

    **答案**：(a) 最多 4 人、5 支筷子，一定有人拿得到兩支；(b) 不對稱的拿法破壞 circular wait。

</div>

<div class="mcq" data-ans="2" data-qid="u3-more-phil" markdown="1">

**觀念題 13.** 同一題的設定：5 位哲學家、5 支筷子放在中間。現在 P1、P2 各拿著 1 支，P3 拿著 2 支正在吃，桌上只剩 1 支。手上沒有筷子的 P4 申請第一支，照上面的規則能給嗎？

1. 不能給，因為只剩最後一支
2. 可以給，因為 P3 拿著兩支，吃完會放回來
3. 不能給，因為 P4 手上沒有筷子
4. 可以給，因為申請第一支永遠可以給

??? quiz "看解析"
    **B**。規則只在「最後一支，而且沒有人拿著兩支」時才拒絕。P3 吃完放回 2 支，P1、P2、P4 就能接著湊成兩支。反例：如果 P1～P4 各拿 1 支、桌上剩 1 支，P5 申請第一支就要拒絕，給了之後 5 個人各 1 支、桌上沒有，大家都等不到第二支。

</div>

#### wait-die 與 wound-wait：用 timestamp 避免死結

每個 process 有一個 timestamp（越小越老）。process 要的資源被別人拿著時：

| | 老的要年輕的手上的資源 | 年輕的要老的手上的資源 |
|---|---|---|
| **wait-die**（不搶，nonpreemptive） | 老的**等** | 年輕的**死**（rollback） |
| **wound-wait**（搶，preemptive） | 老的**打傷**年輕的：年輕的 rollback，資源給老的 | 年輕的**等** |

記法：兩種都是「**老的有特權**」，等待永遠只會是單一方向（wait-die 只有老等年輕、wound-wait 只有年輕等老），不會形成循環，所以不會死結。被 rollback 的 process **保留原本的 timestamp** 重來，總有一天會變成最老的，所以不會 starvation。

<div id="ex-104-q8-2"></div>

!!! example "104 Q8(2)（4%）、107 Q7(9)（1%）"
    <div class="en-q" markdown="1">

    8\. **[Synchronization: 15%]**

    <div class="dim" markdown="1">

    (1) Please explain the three synchronization mechanisms for threads to access a shared data item in UNIX systems. (6%)

    </div>

    (2) Suppose that three processes P1, P2, and P3 respectively have timestamps 17, 25, and 30, and P2 currently holds a resource requested by both P1 and P3. Please give the results of wait-die and wound-wait schemes used to handle deadlocks. (4%)

    <div class="dim" markdown="1">

    (3) Please explain how the two-phase locking protocol works to check the correctness of a non-serial schedule for atomic transactions. (5%)

    </div>

    </div>

    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (9) The wait-die scheme is a preemptive-based solution for deadlock prevention. (1%)

    </div>

    **這題在問什麼**　104 Q8(2)：三個 process P1、P2、P3 的 timestamp 分別是 17、25、30（越小越老），P2 拿著一個資源，P1 和 P3 都在申請它。問用 wait-die 和 wound-wait 這兩種處理死結的方法時，結果各是什麼（誰等、誰被 rollback），4 分。淡色的 (1)、(3) 在 [2.2](#ex-104-q8-1)。

    107 Q7 是 10 小題是非，每題 1 分，各小題互不相關。(1)～(5) 是資料結構（在[資結 7.1](ds.html#ex-107-q7)），(10) 問 cache 的寫入策略，在 [5.5](#ex-107-q7-10)；OS 的 (6)、(7)、(8) 在單元 1：[1.1 的 thread](#ex-107-q7-6)、[1.1 的 PCB](#ex-107-q7-7)、[1.2](#ex-107-q7-8)。(9) 說：wait-die 是一種搶先式（preemptive-based）的死結預防方法，問對不對。

    **怎麼解**

    1. 先排老少：timestamp 越小越老，所以 P1（17）比 P2（25）老，P3（30）比 P2 年輕。
    2. 兩個申請分開判斷：P1 向 P2 要（老的要年輕的手上的），P3 向 P2 要（年輕的要老的手上的）。
    3. 套上面的表：wait-die 不搶，老的等、年輕的死（rollback）；wound-wait 會搶，老的把年輕的打傷（rollback）、年輕的等。
    4. 是非題：wait-die 從來不搶走別人手上的資源，所以「preemptive-based」是錯的。

    **詳解**　P1（17）比 P2（25）老，P3（30）比 P2 年輕。

    - **wait-die**：P1 老 → **P1 等**；P3 年輕 → **P3 rollback**（die）。
    - **wound-wait**：P1 老 → **P2 被 rollback**（wound），資源給 P1；P3 年輕 → **P3 等**。

    107 Q7(9) 的是非題「wait-die 是 preemptive 的死結預防方法」是**錯**的：wait-die 不搶別人的資源，搶的是 wound-wait。

<div class="vq" data-qid="v-104-q8-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q8(2).** 同樣是 wait-die 和 wound-wait，改問被 rollback 的 process 為什麼要保留原本的 timestamp，以及哪個方法 rollback 比較多。另外 [3.5 考古變化 5](#q-u3-exam-5) 也改自這題。

<div class="en-q" markdown="1">

In both the wait-die and the wound-wait schemes, a rolled-back process restarts with its original timestamp.

(a) Why does keeping the original timestamp prevent starvation?

(b) Which scheme tends to cause more rollbacks? Why?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　timestamp 越小越老，兩種方法都是「老的優先」：老的不會被 rollback。想想重來時如果換成新的 timestamp，會不會一直當最年輕的。

    **詳解**　(a) 被 rollback 的 process 保留原本的 timestamp，隨著時間過去、更老的 process 做完離開，它會變成系統裡最老的。最老的不會再被 rollback（wait-die 裡最老的只會等；wound-wait 裡最老的只會 wound 別人），所以最後一定做得完。如果每次重來都拿新的 timestamp，它永遠是最年輕的，可能一直被犧牲。

    (b) wait-die 通常比較多。wait-die 裡，年輕的要老的手上的資源就 die；重來以後如果老的還沒放掉資源，再要一次又 die，可能 die 好幾次。wound-wait 裡，年輕的要老的資源只會等；被老的 wound 而重來以後，再要資源通常只是等老的用完，不會一直被 rollback。

    **答案**：(a) 保留原本的 timestamp，遲早會變成最老的，就不會再被 rollback；(b) wait-die 的 rollback 通常比較多。

</div>

<div class="mcq" data-qid="u3-more-2" data-ans="1" markdown="1">

**觀念題 14.** wait-die 中，年輕的 process 要老的手上的資源，會怎樣？

1. 年輕的 rollback，之後用原本的 timestamp 重來
2. 年輕的等
3. 老的被 rollback
4. 兩個都 rollback

??? quiz "看解析"
    **A**。wait-die 只讓老的等年輕的；年輕的遇到老的就「死」（rollback）。保留原本的 timestamp，重來幾次後會變成相對老的，不會一直被 rollback。

</div>

### 3.3 練習：簡單觀念題 {#u3-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### 四個條件與處理方法

<div class="mcq" data-ans="2" data-qid="u3-bank-s1" markdown="1">

**簡單 1.** 死結（deadlock）和 starvation 差在哪？

1. 一樣，都是 process 在等
2. 死結是一群 process 互相等、全部動不了；starvation 是某個 process 一直被別人搶先，可能永遠輪不到，但其他人還在做事
3. starvation 一定會變成死結
4. 死結只會發生在單核心的電腦

??? quiz "看解析"
    **B**。死結裡的 process 誰都做不完；starvation 時系統還在動，只是某個 process 一直輪不到。例如 [2.0](#u2-0) 單純用 test_and_set 搶 lock，可能有人一直搶不到，那是 starvation，不是死結。

</div>

<div class="mcq" data-ans="2" data-qid="u3-bank-s2" markdown="1">

**簡單 2.** deadlock prevention 想破壞 mutual exclusion。下面哪一種資源**做不到**「讓大家共享」？

1. 唯讀檔案
2. mutex lock
3. 唯讀的程式碼
4. 很多 process 一起讀的設定檔

??? quiz "看解析"
    **B**。mutex lock 存在的目的就是一次只給一個人，本質上不能共享。所以 prevention 通常從另外三個條件下手（[3.1](#u3-1)）。

</div>

<div class="mcq" data-ans="2" data-qid="u3-bank-s3" markdown="1">

**簡單 3.** 規定「process 開始執行前，一次申請所有需要的資源」，主要的缺點是？

1. 可能形成 circular wait
2. 資源被拿了很久才用到，使用率低；要很多熱門資源的 process 可能一直湊不齊（starvation）
3. 會違反 mutual exclusion
4. 系統一定會進入 unsafe state

??? quiz "看解析"
    **B**。這招破壞 hold and wait，不會死結，代價是效率。例如先讀 DVD、最後才印出來的程式，印表機從頭被佔到尾（[3.1](#u3-1)）。

</div>

<div class="mcq" data-ans="1" data-qid="u3-bank-s8" markdown="1">

**簡單 4.** Thread 1 先鎖 A 再鎖 B；Thread 2 先鎖 B 再鎖 A，可能死結。怎麼改最簡單？

1. 兩個都改成先鎖 A、再鎖 B
2. 讓 Thread 1 的優先權比較高
3. 把兩把 lock 換成初始值 1 的 semaphore
4. 在兩次上鎖中間加一個 sleep

??? quiz "看解析"
    **A**。大家照同一個順序拿 lock，等待的關係就繞不成圈（破壞 circular wait）。B 擋不住兩人各拿一把；C 的 semaphore 初始 1 就是 lock，問題一樣；D 反而讓死結更容易發生（我實際跑過：中間 sleep 1 ms，200 次全部卡住）。

</div>

#### 資源分配圖與 Banker's algorithm

<div class="mcq" data-qid="u3-concept-1" data-ans="1" markdown="1">

**簡單 5.** 每種資源都只有 1 份時，資源分配圖有 cycle，表示？

1. 一定死結
2. 可能死結，也可能沒有
3. 一定沒有死結
4. 要看有幾個 process

??? quiz "看解析"
    **A**。只有 1 份時，cycle 上每個 process 等的資源都在下一個人手上，又沒有別份可以用，大家都動不了。資源有好幾份時才是 B（像圖 (b)）。

</div>

<div class="mcq" data-ans="1" data-qid="u3-bank-s4" markdown="1">

**簡單 6.** 資源分配圖裡**沒有** cycle，表示？

1. 一定沒有死結
2. 可能死結，要看資源有幾份
3. 一定死結
4. 要跑 Banker's algorithm 才知道

??? quiz "看解析"
    **A**。cycle 是死結的必要條件：死結時，互相等的 process 一定繞成一圈。沒有 cycle 就不可能死結，不管資源有幾份。

</div>

<div class="mcq" data-ans="3" data-qid="u3-bank-s5" markdown="1">

**簡單 7.** 要用 Banker's algorithm，每個 process 必須事先告訴系統什麼？

1. 它要執行多久
2. 它的優先權
3. 每種資源最多會用到幾份（Max）
4. 它會開哪些檔案

??? quiz "看解析"
    **C**。Need ＝ Max − Allocation，safety 演算法要用 Need 判斷「最壞情況下還做得完嗎」。一般程式很難事先知道 Max，這也是 Banker's algorithm 很少真的被使用的原因之一。

</div>

<div class="mcq" data-qid="u3-concept-2" data-ans="3" markdown="1">

**簡單 8.** Banker's algorithm 收到一個 Request，但它比這個 process 的 Need 還大，會怎麼處理？

1. 讓它等，直到資源夠
2. 直接給，再跑 safety
3. 當成錯誤：它超過了自己事先宣告的最大需求
4. 把別人的資源搶過來給它

??? quiz "看解析"
    **C**。Need 是「最多還會再要多少」，超過就表示它違反了事先的宣告。Request ≤ Need、但 ＞ Available 時，才是 A（等）。

</div>

<div class="mcq" data-qid="u3-concept-3" data-ans="2" markdown="1">

**簡單 9.** unsafe state 的意思是？

1. 系統已經死結了
2. 系統沒辦法保證避開死結，之後可能死結、也可能沒事
3. 一定會死結
4. 有 process 正在等資源

??? quiz "看解析"
    **B**。safe 一定不會死結；unsafe 只是「可能」，因為 process 不一定真的會要到 Max。Banker's algorithm 保守地不進入 unsafe state。

</div>

<div class="mcq" data-ans="2" data-qid="u3-bank-s6" markdown="1">

**簡單 10.** 算出 safe sequence $\langle P_2,P_0,P_1\rangle$，意思是？

1. 系統之後一定會照 P2、P0、P1 的順序執行
2. 照這個順序，每個 process 還需要的，都能由「現在可用的」加上「排在它前面的 process 做完還回來的」滿足
3. P2 的優先權最高
4. 這三個 process 現在死結了

??? quiz "看解析"
    **B**。safe sequence 只是證明「存在一個做得完的順序」，系統實際怎麼排程不一定照它。順序也不唯一，考試寫出一個就好。

</div>

#### 偵測、復原與 timestamp

<div class="mcq" data-qid="u3-concept-4" data-ans="4" markdown="1">

**簡單 11.** 死結偵測演算法和 safety 演算法差在哪？

1. 偵測演算法不需要 Available
2. 偵測演算法只能用在單一資源
3. 兩個完全一樣
4. 偵測用「現在的 Request」，safety 用「Need（最多還要多少）」

??? quiz "看解析"
    **D**。步驟一樣：反覆找能被滿足的 process，讓它做完、放出資源。safety 問「最壞情況下大家都做得完嗎」，所以用 Need；偵測問「現在卡住的是誰」，所以用 Request。

</div>

<div class="mcq" data-qid="u3-concept-5" data-ans="2" markdown="1">

**簡單 12.** 用「搶資源」復原死結時，為什麼要把被選為 victim 的次數算進成本？

1. 讓死結更快被偵測到
2. 避免同一個 process 一直被選中、永遠做不完（starvation）
3. 減少 context switch
4. 讓 Banker's algorithm 可以使用

??? quiz "看解析"
    **B**。如果每次都選代價最小的那個，可能永遠是同一個 process 被 rollback。把次數算進去，被選越多次的越不會再被選。

</div>

<div class="mcq" data-ans="2" data-qid="u3-bank-s7" markdown="1">

**簡單 13.** wound-wait 中，年輕的 process 要老的 process 手上的資源，會怎樣？

1. 年輕的 rollback
2. 年輕的等
3. 老的被 rollback
4. 兩個都 rollback

??? quiz "看解析"
    **B**。wound-wait 是「老的搶（把年輕的 wound）、年輕的等」；wait-die 剛好相反，是「老的等、年輕的死」。兩種都只讓年輕的被 rollback（[3.2](#u3-more)）。

</div>

### 3.4 練習：基礎題 {#u3-drill}

要動手算 Banker's algorithm、跑偵測演算法、看資源分配圖，但每題只用到一個觀念。先自己算，再打開對答案；答案都用程式驗算過。

#### Banker's algorithm

**做法**：算 Need 和 Available；反覆找 Need ≤ Work 的做完、Work 加上它的 Allocation；有人申請時先檢查、假裝給、再跑 safety（[3.0](#u3-0)）。

<div data-qid="u3-bank-b2" markdown="1">

**基礎 1.** [3.0](#u3-0) 的 T-2：一種資源共 12 份，P0 最多 10、持有 5；P1 最多 4、持有 2；P2 最多 9、持有 2，是 safe（順序 P1、P0、P2）。這時 P2 再申請 1 份，能不能給？

??? quiz "看完整解答"
    - **前兩關**：1 ≤ P2 的 Need 7，也 ≤ 可用 3。
    - **假裝給它**：可用剩 2，P2 持有 3、還需要 6。
    - **跑 safety**：
        - P1 還需 2 ≤ 2 → 做完，可用 $2+2=4$。
        - P0 還需 5 ＞ 4、P2 還需 6 ＞ 4，都做不完。
    - **答案：unsafe，不給**，P2 先等。
    - **重點**：給了 1 份，可用從 3 變 2，看起來只少一點，卻讓 P0 和 P2 都可能湊不齊。

    我用程式跑過 safety 演算法，結果一樣。

</div>

<div data-qid="u3-concept-6" markdown="1">

<div markdown="1">

**基礎 2.** 三種資源 A、B、C，總數 (6, 4, 7)。(a) 是 safe 嗎？寫出順序。(b) P2 申請 (1, 0, 1)，能不能給？

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 1 0 2 | 3 2 2 |
| P1 | 0 1 1 | 1 2 3 |
| P2 | 2 1 0 | 4 2 1 |
| P3 | 1 1 2 | 2 1 4 |

</div>

??? quiz "看參考答案"
    **Need 和 Available**：Need 是 P0 (2, 2, 0)、P1 (1, 1, 2)、P2 (2, 1, 1)、P3 (1, 0, 2)。Allocation 加起來 (4, 3, 5)，Available ＝ (2, 1, 2)。

    **(a) safe**：

    | 步驟 | 找到 | 為什麼 | Work |
    |---|---|---|---|
    | 1 | P1 | P0 的 B 要 2 ＞ 1 不行；P1 的 (1, 1, 2) ≤ (2, 1, 2) | 2 2 3 |
    | 2 | P0 | (2, 2, 0) ≤ (2, 2, 3) | 3 2 5 |
    | 3 | P2 | (2, 1, 1) ≤ (3, 2, 5) | 5 3 5 |
    | 4 | P3 | (1, 0, 2) ≤ (5, 3, 5) | 6 4 7 |

    順序 P1、P0、P2、P3，最後 Work 等於總數 ✓。

    **(b) 可以給**：(1, 0, 1) ≤ Need (2, 1, 1)，也 ≤ Available (2, 1, 2)。假裝給它：Available 變 (1, 1, 1)、P2 的 Need 變 (1, 1, 0)。safety：P0 的 A 要 2 不行、P1 的 C 要 2 不行；P2 的 (1, 1, 0) ≤ (1, 1, 1) → Work (4, 2, 2)；接著 P0 → (5, 2, 4)、P1 → (5, 3, 5)、P3 → (6, 4, 7)。safe，所以給。我用程式跑過，結果一樣。

</div>

<div data-qid="u3-drill-1" markdown="1">

<div markdown="1">

**基礎 3.** 三種資源 A、B、C，總數 (10, 5, 7)。這個狀態是 safe 嗎？是的話寫出一個順序。

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 0 1 0 | 7 4 3 |
| P1 | 2 0 0 | 3 2 2 |
| P2 | 3 0 2 | 9 0 2 |
| P3 | 2 1 1 | 2 2 2 |

</div>

??? quiz "看完整解答"
    - **Need**：P0 (7, 3, 3)、P1 (1, 2, 2)、P2 (6, 0, 0)、P3 (0, 1, 1)。
    - **Available (3, 3, 4)**：總數 (10, 5, 7) 減掉 Allocation 的和 (7, 2, 3)。
    - **P1 做得完**：Need (1, 2, 2) ≤ Work (3, 3, 4)，做完後 Work 變成 (5, 3, 4)。
    - **P3 做得完**：Need (0, 1, 1) ≤ Work (5, 3, 4)，做完後 Work 變成 (7, 4, 5)。
    - **P0 做得完**：Need (7, 3, 3) ≤ Work (7, 4, 5)，做完後 Work 變成 (7, 5, 5)。
    - **P2 做得完**：Need (6, 0, 0) ≤ Work (7, 5, 5)，做完後 Work 變成 (10, 5, 7)。
    - **答案：safe**，順序 P1、P3、P0、P2（每次從 P0 往下找第一個做得完的）。最後 Work ＝ 總數 ✓

    我用程式跑過 safety 演算法，結果一樣。

</div>

<div data-qid="u3-drill-2" markdown="1">

<div markdown="1">

**基礎 4.** 三種資源 A、B、C，總數 (7, 6, 5)。這個狀態是 safe 嗎？是的話寫出一個順序。

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 1 2 0 | 3 4 2 |
| P1 | 2 0 1 | 4 1 3 |
| P2 | 1 1 1 | 2 3 2 |
| P3 | 0 1 2 | 2 3 4 |

</div>

??? quiz "看完整解答"
    - **Need**：P0 (2, 2, 2)、P1 (2, 1, 2)、P2 (1, 2, 1)、P3 (2, 2, 2)。
    - **Available (3, 2, 1)**：總數 (7, 6, 5) 減掉 Allocation 的和 (4, 4, 4)。
    - **P2 做得完**：Need (1, 2, 1) ≤ Work (3, 2, 1)，做完後 Work 變成 (4, 3, 2)。
    - **P0 做得完**：Need (2, 2, 2) ≤ Work (4, 3, 2)，做完後 Work 變成 (5, 5, 2)。
    - **P1 做得完**：Need (2, 1, 2) ≤ Work (5, 5, 2)，做完後 Work 變成 (7, 5, 3)。
    - **P3 做得完**：Need (2, 2, 2) ≤ Work (7, 5, 3)，做完後 Work 變成 (7, 6, 5)。
    - **答案：safe**，順序 P2、P0、P1、P3（每次從 P0 往下找第一個做得完的）。最後 Work ＝ 總數 ✓

    我用程式跑過 safety 演算法，結果一樣。

</div>

<div data-qid="u3-drill-3" markdown="1">

<div markdown="1">

**基礎 5.** 三種資源 A、B、C，總數 (6, 5, 6)。這個狀態是 safe 嗎？是的話寫出一個順序。

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 2 1 1 | 5 3 3 |
| P1 | 1 1 0 | 2 2 1 |
| P2 | 0 2 2 | 2 4 4 |
| P3 | 1 0 2 | 3 1 3 |

</div>

??? quiz "看完整解答"
    - **Need**：P0 (3, 2, 2)、P1 (1, 1, 1)、P2 (2, 2, 2)、P3 (2, 1, 1)。
    - **Available (2, 1, 1)**：總數 (6, 5, 6) 減掉 Allocation 的和 (4, 4, 5)。
    - **P1 做得完**：Need (1, 1, 1) ≤ Work (2, 1, 1)，做完後 Work 變成 (3, 2, 1)。
    - **P3 做得完**：Need (2, 1, 1) ≤ Work (3, 2, 1)，做完後 Work 變成 (4, 2, 3)。
    - **P0 做得完**：Need (3, 2, 2) ≤ Work (4, 2, 3)，做完後 Work 變成 (6, 3, 4)。
    - **P2 做得完**：Need (2, 2, 2) ≤ Work (6, 3, 4)，做完後 Work 變成 (6, 5, 6)。
    - **答案：safe**，順序 P1、P3、P0、P2（每次從 P0 往下找第一個做得完的）。最後 Work ＝ 總數 ✓

    我用程式跑過 safety 演算法，結果一樣。

</div>

<div data-qid="u3-drill-4" markdown="1">

<div markdown="1">

**基礎 6.** 三種資源 A、B、C，總數 (5, 5, 5)。這個狀態是 safe 嗎？是的話寫出一個順序。

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 2 1 0 | 4 3 2 |
| P1 | 1 2 1 | 2 4 3 |
| P2 | 0 1 2 | 3 3 4 |
| P3 | 1 0 1 | 2 3 2 |

</div>

??? quiz "看完整解答"
    - **Need**：P0 (2, 2, 2)、P1 (1, 2, 2)、P2 (3, 2, 2)、P3 (1, 3, 1)。
    - **Available (1, 1, 1)**：總數 (5, 5, 5) 減掉 Allocation 的和 (4, 4, 4)。
    - **卡住**：Work (1, 1, 1)，剩下的 P0、P1、P2、P3 的 Need 都有某一種資源超過 Work。
    - **答案：unsafe**。

    我用程式跑過 safety 演算法，結果一樣。

</div>

<div data-qid="u3-drill-5" markdown="1">

<div markdown="1">

**基礎 7.** 三種資源 A、B、C，總數 (8, 6, 6)。P1 申請 (1, 1, 1)，能不能馬上給？

| 行程 | Allocation | Max |
|---|---|---|
| P0 | 2 1 1 | 5 4 3 |
| P1 | 1 2 0 | 3 3 2 |
| P2 | 2 0 2 | 3 2 4 |
| P3 | 1 1 1 | 2 3 2 |

</div>

??? quiz "看完整解答"
    - **Need**：P0 (3, 3, 2)、P1 (2, 1, 2)、P2 (1, 2, 2)、P3 (1, 2, 1)。
    - **Available (2, 2, 2)**：總數 (8, 6, 6) 減掉 Allocation 的和 (6, 4, 4)。
    - **檢查**：Request (1, 1, 1) ≤ Need (2, 1, 2)，也 ≤ Available (2, 2, 2)。
    - **假裝給它**：Available 變 (1, 1, 1)；P1 的 Allocation 變 (2, 3, 1)、Need 變 (1, 0, 1)。
    - **P1 做得完**：Need (1, 0, 1) ≤ Work (1, 1, 1)，Work 變成 (3, 4, 2)。
    - **P0 做得完**：Need (3, 3, 2) ≤ Work (3, 4, 2)，Work 變成 (5, 5, 3)。
    - **P2 做得完**：Need (1, 2, 2) ≤ Work (5, 5, 3)，Work 變成 (7, 5, 5)。
    - **P3 做得完**：Need (1, 2, 1) ≤ Work (7, 5, 5)，Work 變成 (8, 6, 6)。
    - **答案：safe，可以給**。最後 Work ＝ 總數 ✓

    我用程式跑過 safety 演算法，結果一樣。

</div>

#### 資源分配圖與偵測演算法

**做法**：偵測演算法的步驟跟 safety 一樣，只是把 Need 換成現在的 Request，跑完做不完的就是死結的。資源分配圖可以先寫成 Allocation、Request 再算（[3.0](#u3-0)）。

<div data-qid="u3-bank-b1" markdown="1">

**基礎 8.** R1 有 1 份、R2 有 2 份、R3 有 1 份。P1 拿著 R1 和一份 R2，在等 R3；P2 拿著一份 R2，在等 R1；P3 拿著 R3，在等一份 R2。(a) 畫出資源分配圖，有沒有死結？(b) 如果 P2 沒有在等 R1 呢？

??? quiz "看完整解答"
    - **邊**：分配邊 R1 → P1、R2 → P1、R2 → P2、R3 → P3；申請邊 P1 → R3、P2 → R1、P3 → R2。
    - **cycle**：P1 → R3 → P3 → R2 → P1；還有一個大的 P3 → R2 → P2 → R1 → P1 → R3 → P3。
    - **(a) 死結，P1、P2、P3 全部卡住**：三種資源都分配完了，可用 (0, 0, 0)。P1 要的 R3 在 P3 手上；P3 要一份 R2，兩份分別在 P1、P2 手上，他們都在等；P2 要的 R1 在 P1 手上。沒有任何人能先做完。
    - **(b) 沒有死結**：P2 不用等 → 做完、放出一份 R2 → P3 拿到、做完、放出 R3 和 R2 → P1 拿到 R3、做完。順序 P2、P3、P1。
    - **重點**：兩小題都有 cycle P1 → R3 → P3 → R2 → P1，差別只在「有沒有人能先做完」。R2 有 2 份，cycle 不一定代表死結。

    我把圖轉成矩陣跑偵測演算法：(a) 三個都做不完，(b) 順序 P2、P3、P1，結果一樣。

</div>

<div data-qid="u3-concept-7" markdown="1">

<div markdown="1">

**基礎 9.** 三種資源 A、B、C，總數 (3, 2, 1)，目前全部分配出去。(a) 有沒有死結？(b) 如果 P2 改成在等 1 份 C（Request 變 0 0 1）呢？

| 行程 | Allocation | Request（現在在等） |
|---|---|---|
| P0 | 1 0 1 | 0 1 0 |
| P1 | 1 1 0 | 0 0 1 |
| P2 | 0 1 0 | 0 0 0 |
| P3 | 1 0 0 | 0 0 0 |

</div>

??? quiz "看參考答案"
    **(a) 沒有死結**：Available (0, 0, 0)。P2 不用再等 → 做完，Work (0, 1, 0)；P0 要 1 份 B → 可以，Work (1, 1, 1)；P1 要 1 份 C → 可以，Work (2, 2, 1)；P3 → Work (3, 2, 1)。全部做得完。

    **(b) P0、P1、P2 死結**：Work (0, 0, 0)，只有 P3 不用等 → 做完，Work (1, 0, 0)。剩下 P0 要 B、P1 和 P2 要 C，Work 裡都沒有，誰都做不完。P0 拿著唯一的那份 C，P1、P2 在等它；P0 要的 B 在 P1、P2 手上：互相等，就是死結。

</div>

<div data-qid="u3-bank-b4" markdown="1">

<div markdown="1">

**基礎 10.** 三種資源 A、B、C，總數 (5, 3, 4)。用偵測演算法判斷：(a) 有沒有死結？哪些 process 死結了？(b) 要終止一個 process 讓其他人做完，終止誰有用？

| 行程 | Allocation | Request（現在在等） |
|---|---|---|
| P0 | 1 0 1 | 0 1 0 |
| P1 | 2 0 0 | 0 2 0 |
| P2 | 0 1 1 | 0 0 3 |
| P3 | 1 1 0 | 1 0 0 |
| P4 | 0 1 1 | 0 2 0 |

</div>

??? quiz "看完整解答"
    - **Available**：總數減掉 Allocation 的和 (4, 3, 3)，等於 (1, 0, 1)。
    - **(a)**：
        - Work (1, 0, 1)：P0 要 B 不行；P1 要 2 份 B 不行；P2 要 3 份 C 不行；P3 的 (1, 0, 0) 可以 → Work (2, 1, 1)。
        - 再從頭找：P0 的 (0, 1, 0) 可以 → Work (3, 1, 2)。
        - 剩下 P1、P4 都要 2 份 B（只有 1 份），P2 要 3 份 C（只有 2 份），誰都做不完 → **P1、P2、P4 死結**。
    - **(b) 終止 P2 或 P4 有用**：
        - 終止 P2：Work 加上它的 (0, 1, 1) → (3, 2, 3)；P1 → (5, 2, 3)；P4 → (5, 3, 4)，全部做完。
        - 終止 P4：Work (3, 2, 3)；P1 → (5, 2, 3)；P2 → (5, 3, 4)，全部做完。
        - 終止 P1 沒用：只放出 2 份 A，P2、P4 要的是 C 和 B。終止 P0 或 P3 也沒用，它們本來就做得完。
    - **重點**：選 victim 不只看代價，還要看它放出來的資源能不能讓別人做完。

    我用程式跑過偵測演算法，也試過終止每一個 process，結果一樣。

</div>

#### 保證不死結要幾份資源

<div data-qid="u3-bank-b3" markdown="1">

**基礎 11.** 一種資源，三個 process 最多分別需要 3、4、5 份。系統至少要有幾份，才保證不會死結？

??? quiz "看完整解答"
    - **最壞情況**：每個 process 都只差 1 份，也就是分別拿著 2、3、4 份，共 9 份。
    - **只有 9 份**：剛好全部發完，三個人都在等最後 1 份，死結。
    - **有 10 份**：最壞情況下還剩 1 份，給誰都能湊滿、做完、放出資源，其他人接著做完。
    - **答案：10 份**。一般式是 $\sum_i(k_i-1)+1$；每個人都最多要 $k$ 份時，就是 [3.2](#u3-more) 的 $n(k-1)+1$。

    我用程式把所有分配狀態都檢查過：9 份時有死結的狀態（2、3、4），10 份時沒有。

</div>

### 3.5 練習：考古題變化題 {#u3-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u3-exam-1" markdown="1">

**考古變化 1.**（改自 [115 Q3a](#ex-115-q3a)、[112 Q8a](#ex-112-q8a)・應用）下面四種做法，各自破壞了死結四個必要條件中的哪一個？(a) 所有資源編號，只能依遞增的順序申請 (b) process 開始執行前，一次申請所有需要的資源 (c) 申請不到新資源時，先放掉手上所有的資源 (d) 印表機改用 spooling（大家把要印的東西丟到佇列，由一個 daemon 負責印）

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要你列出方法；這題反過來，給方法要對回條件。
    - **(a) circular wait**：大家都照同一個順序申請，等待的關係不可能繞成一圈。
    - **(b) hold and wait**：手上有資源的人不會再等別的資源（一次全拿到，或什麼都不拿）。
    - **(c) no preemption**：等不到就放掉，等於資源可以被「搶回來」。
    - **(d) mutual exclusion**：從 process 的角度，印表機變成可以共用（大家都只是寫進佇列）。

</div>

<div data-qid="u3-exam-2" markdown="1">

**考古變化 2.**（改自 [107 Q1(4)、105 Q1(2)](#ex-107-q1-4)・實際算）用 bankers algorithm。5 個 process、三種資源 A、B、C，Available ＝ (1, 1, 1)。Allocation：P0 (1,0,2)、P1 (0,1,1)、P2 (2,1,0)、P3 (1,1,1)、P4 (0,0,1)；Max：P0 (3,2,3)、P1 (1,3,2)、P2 (4,2,2)、P3 (2,2,2)、P4 (2,1,3)。(1) 現在是 safe state 嗎？(2) P1 申請 (1, 0, 0)，能不能馬上給？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 avoidance 怎麼運作；這題用 banker's algorithm 真的算一次。
    - **Need ＝ Max − Allocation**：P0 (2,2,1)、P1 (1,2,1)、P2 (2,1,2)、P3 (1,1,1)、P4 (2,1,2)。
    - **(1) safety 演算法**（每次找 Need ≤ Work 的，做完把它的 Allocation 加回 Work）：
        - Work (1,1,1)：只有 P3 的 (1,1,1) 夠 → Work 變 (2,2,2)
        - P0 (2,2,1) 夠 → (3,2,4)；P1 (1,2,1) 夠 → (3,3,5)；P2 (2,1,2) 夠 → (5,4,5)；P4 → (5,4,6)
        - 找得到順序 **P3, P0, P1, P2, P4**，是 **safe state**。
    - **(2) 先假裝給**：Available 變 (0,1,1)，P1 的 Allocation 變 (1,1,1)、Need 變 (0,2,1)。
        - 再跑一次 safety：Work (0,1,1)，P0 要 (2,2,1)、P1 要 (0,2,1)（B 不夠）、P2 要 (2,1,2)、P3 要 (1,1,1)（A 不夠）、P4 要 (2,1,2)，**一個都做不完**。
        - 會進入 unsafe state，所以**不能馬上給**，P1 要等。
    - **注意**：(1, 0, 0) 沒有超過 P1 的 Need，也沒有超過 Available，「資源夠」不代表可以給，還要檢查給了之後是否 safe。

    我用程式跑過 safety 演算法，兩小題的結論都一樣。

</div>

<div data-qid="u3-exam-3" markdown="1">

**考古變化 3.**（改自 [103 Q1](#ex-103-q1)・換數字・反過來問）(a) 電腦有 10 台磁帶機，每個 process 最多需要 3 台。最多幾個 process 同時搶，保證不會死結？(b) 如果固定 4 個 process，每個 process 最多可以需要幾台？

??? quiz "看完整解答"
    - **跟原題差在哪**：(a) 換數字；(b) 反過來，固定 process 數，問每個人最多能要多少。
    - **公式**：m 份資源、n 個 process、每個最多需要 k 份，不會死結的條件是 $n(k-1)+1\le m$（最壞情況每個人都只差一份，還要剩一份給某個人）。
    - **(a)**：$n\times2+1\le10$ → $n\le4.5$，最多 **4 個**。5 個時，每人先拿 2 台用掉 10 台，大家都在等第 3 台，就死結了。
    - **(b)**：$4(k-1)+1\le10$ → $k\le3.25$，最多 **3 台**。如果每人最多要 4 台，可能分配成 3、3、2、2，10 台全用完，每個人都還差至少 1 台，就死結了。

    我用程式把所有可能的分配狀態都檢查過，(a) 4 個不會死結、5 個會；(b) 每人最多 3 台不會死結、4 台會。

</div>

<div data-qid="u3-exam-4" markdown="1">

**考古變化 4.**（改自 [100 Q3](#ex-100-q3)・改條件）5 位哲學家，筷子放在桌子中間（任何兩支都可以用），每人吃飯要 2 支、一次拿一支。(a) 桌上放 6 支筷子時，還需要原題那個「不給最後一支」的規則嗎？(b) 一般來說，$p$ 位哲學家至少要幾支筷子，才完全不用規則？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題 5 支筷子要靠規則避免死結；這題多放一支，看看規則還需不需要，並跟 [103 Q1](#ex-103-q1) 的公式連起來。
    - **(a) 不需要**：死結只會發生在「每個人都拿著一支、桌上沒筷子」。5 個人各拿一支只用掉 5 支，桌上一定還剩 1 支，總有人能湊成 2 支，吃完放回 2 支，大家輪流吃得完。
    - **(b)**：套 [103 Q1](#ex-103-q1) 的公式，每人最多需要 $k=2$ 份：$p(2-1)+1\le c$，所以 **$c\ge p+1$** 支。

    我用程式把所有拿筷子的狀態檢查過，6 支時不會死結、5 支時會。

</div>

<div data-qid="u3-exam-5" markdown="1">

**考古變化 5.**（改自 [104 Q8(2)](#ex-104-q8-2)・換情境）P1、P2、P3、P4 的 timestamp 是 10、20、30、40（越小越老）。P3 持有資源 R，P1、P2、P4 依序來申請 R。用 wait-die 和 wound-wait 各會發生什麼事？

??? quiz "看完整解答"
    - **跟原題差在哪**：申請的人變多，而且 wound-wait 會換人持有資源，後面的人要跟**新的持有者**比。
    - **wait-die**（老的等，年輕的死）：
        - P1（10）比 P3（30）老 → **P1 等**。
        - P2（20）比 P3 老 → **P2 等**。
        - P4（40）比 P3 年輕 → **P4 rollback**（之後用原本的 timestamp 40 重新開始，越來越老，最後一定輪得到）。
    - **wound-wait**（老的搶，年輕的等）：
        - P1 比 P3 老 → **P3 被 rollback**，R 給 P1。
        - P2（20）申請時，持有者是 P1（10），P2 比較年輕 → **P2 等**。
        - P4（40）比 P1 年輕 → **P4 等**。
    - **重點**：兩種方法都只讓「年輕的被 rollback」，不會有老的等年輕的又被年輕的等回來的循環，所以不會死結。

</div>

### 3.6 練習：猜題 {#u3-bank}

考古題還沒考過、但恐龍書 Deadlocks 那一章的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空，和 Pthreads 程式的死結。

<div data-qid="u3-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.** 填空（115 年那種英文名詞填空）：

- (a) A state is ＿＿ if the system can allocate resources to each process, up to its maximum, in some order and still avoid a deadlock.
- (b) In a ＿＿ graph, an edge from $P_i$ to $P_j$ means that $P_i$ is waiting for $P_j$ to release a resource.
- (c) Requiring each process to request resources in an increasing order of enumeration prevents the ＿＿ condition.
- (d) In the resource-allocation-graph algorithm, a ＿＿ edge $P_i\to R_j$ indicates that $P_i$ may request $R_j$ at some time in the future.

</div>

??? quiz "看答案"
    - (a) **safe**（[3.0](#u3-0)）
    - (b) **wait-for**（[3.0](#u3-0) 的偵測）
    - (c) **circular wait**（[3.1](#u3-1)）
    - (d) **claim**：用虛線畫，表示「之後可能會申請」，見下一題。

</div>

<div data-qid="u3-bank-g2" markdown="1">

**猜題 2.** 每種資源都只有 1 份時，avoidance 可以直接用資源分配圖：每個 process 事先把之後可能申請的資源畫成 **claim edge**（虛線 P ⇢ R）。現在 R1 分給了 P1；P1 之後可能要 R2；P2 之後可能要 R1、R2。(a) P2 申請 R2（R2 現在沒人用），能給嗎？(b) 如果改成 P1 申請 R2 呢？

??? quiz "看完整解答"
    - **規則**：有人申請時，假裝把它改成分配邊 R → P，**連 claim edge 一起看**，沒有 cycle 才給；有 cycle 表示 unsafe，要等。
    - **(a) 不能給**：給了之後有 R1 → P1、P1 ⇢ R2、R2 → P2、P2 ⇢ R1，形成 cycle P1 ⇢ R2 → P2 ⇢ R1 → P1。意思是：之後 P1 要 R2（在 P2 手上）、P2 要 R1（在 P1 手上），就死結了。所以 R2 雖然空著，也要讓 P2 等。
    - **(b) 可以給**：R1 → P1、R2 → P1、P2 ⇢ R1、P2 ⇢ R2，P1 沒有往外的邊，沒有 cycle。P1 拿到兩個資源，做完就放掉，P2 再拿。
    - **為什麼只能用在每種資源 1 份**：資源有好幾份時，cycle 不一定是死結（[3.0](#u3-0) 圖 (b)），這時要用 Banker's algorithm。

</div>

<div data-qid="u3-bank-g3" markdown="1">

<div markdown="1">

**猜題 3.** 兩個 thread 用 Pthreads 的 mutex。這段程式一定會死結嗎？怎麼改？

```c
/* thread_one */
pthread_mutex_lock(&first);
pthread_mutex_lock(&second);
/* 做事 */
pthread_mutex_unlock(&second);
pthread_mutex_unlock(&first);

/* thread_two */
pthread_mutex_lock(&second);
pthread_mutex_lock(&first);
/* 做事 */
pthread_mutex_unlock(&first);
pthread_mutex_unlock(&second);
```

</div>

??? quiz "看完整解答"
    - **不一定**：只有在 thread_one 拿到 first、thread_two 拿到 second，兩個都還沒拿第二把時，才會互相等。要看排程，可能跑很多次都沒事，某一次才卡住，所以這種 bug 很難測出來。
    - **我實際跑過**：照原樣跑 200 次，只卡住 1 次；在兩次上鎖之間加 1 ms 的 sleep，200 次全部卡住。
    - **改法**：兩個 thread 都**先鎖 first、再鎖 second**（固定拿 lock 的順序，破壞 circular wait）。改完再加上 sleep 跑 200 次，一次都沒卡住。

</div>

<div data-qid="u3-bank-g4" markdown="1">

<div markdown="1">

**猜題 4.** 轉帳函式先鎖轉出的帳戶、再鎖轉入的帳戶。每次呼叫都照「先鎖第一個參數」的規則，為什麼還是會死結？怎麼改？

```c
void transaction(Account from, Account to, double amount) {
    lock(from.lock);
    lock(to.lock);
    withdraw(from, amount);
    deposit(to, amount);
    unlock(to.lock);
    unlock(from.lock);
}
```

</div>

??? quiz "看完整解答"
    **為什麼會死結**：Thread 1 呼叫 `transaction(A, B, 25)`、Thread 2 呼叫 `transaction(B, A, 50)`。Thread 1 先鎖 A、Thread 2 先鎖 B，接著 Thread 1 等 B、Thread 2 等 A。誰是「第一個參數」由呼叫的人決定，所以拿 lock 的順序其實不固定。

    **改法**：用跟參數順序無關的規則決定先鎖誰，例如**帳號小的先鎖**：

    ```c
    Account first  = (from.id < to.id) ? from : to;
    Account second = (from.id < to.id) ? to : from;
    lock(first.lock);
    lock(second.lock);
    ```

    **我實際跑過**：兩次上鎖中間加 1 ms 的 sleep，原本的寫法 50 次全部卡住；改成帳號小的先鎖，50 次都沒卡住，餘額也對（兩個帳戶原本各 100，最後 A 125、B 75）。

</div>

<div class="mcq" data-ans="3" data-qid="u3-bank-g5" markdown="1">

**猜題 5.** 兩個 thread 都改用 `pthread_mutex_trylock()`：拿到第一把後試著拿第二把，拿不到就把第一把放掉、從頭再試。如果兩個 thread 每次都剛好同時做同樣的事，會發生什麼？

1. 死結：兩個 thread 都被 block 住
2. 一定很快就有一個成功
3. livelock：兩個都沒有被 block，一直在拿、放、重試，卻都沒有進展
4. starvation：只有其中一個 thread 永遠拿不到

??? quiz "看解析"
    **C**。trylock 拿不到不會睡，所以不是死結；但兩個人一直同步地「拿一把、發現拿不到另一把、放掉」，像兩個人在走廊互相讓路，卻一直往同一邊閃。解法是失敗後**等一段隨機的時間**再重試，讓兩邊錯開。

</div>

<div data-qid="u3-bank-g6" markdown="1">

**猜題 6.** (a) 死結偵測演算法多久跑一次比較好？「每次有申請不能馬上滿足就跑」的好處和壞處是什麼？(b) 用「終止 process」復原時，該考慮哪些因素來選要終止誰？

??? quiz "看答案"
    **(a)** 要看死結多常發生、發生時會牽連多少 process。

    - **每次申請不能馬上滿足就跑**：死結一形成就抓到，還知道是哪一個申請造成的；但計算量很大。
    - **定期跑**（例如每小時一次，或 CPU 使用率掉到 40% 以下時）：省計算，但死結可能卡一陣子才被發現，也分不出是誰造成的。

    **(b)** 選代價最小的，例如：priority 低的；已經算了多久、還要算多久（快做完的別終止）；用了哪些、多少資源，還需要多少；要終止幾個 process 才能解開；是互動式還是批次的。另外要避免同一個 process 一直被選中（[3.0](#u3-0)）。

</div>

<div data-qid="u3-bank-g7" markdown="1">

**猜題 7.** 經典的哲學家問題：5 位哲學家圍著圓桌，每兩人中間放一支筷子，每個人先拿左邊、再拿右邊。為什麼可能死結？列出三種避免死結的方法，說明為什麼有效。

??? quiz "看答案"
    **為什麼死結**：5 個人同時拿起左邊的筷子，每個人都在等右邊那支，而那支在旁邊的人手上，繞成一圈。

    | 方法 | 為什麼不會死結 |
    |---|---|
    | 最多只讓 4 個人同時上桌 | 4 個人搶 5 支，每人要 2 支：$4\times(2-1)+1=5\le5$，一定有人湊得到兩支（[3.2](#u3-more) 的公式） |
    | 左右兩支都空著才一起拿（拿的動作放在 critical section 裡） | 不會拿著一支又在等，破壞 hold and wait |
    | 奇數號的先拿左邊、偶數號的先拿右邊 | 拿的順序不一致，等待繞不成一圈，破壞 circular wait |

    注意：這三種都不會死結，但不保證不會 starvation，某個人還是可能一直搶不到。

</div>

<div class="mcq" data-ans="3" data-qid="u3-bank-g8" markdown="1">

**猜題 8.** n 個 process、m 種資源，Banker's algorithm 的 safety 演算法最壞要做多少次運算？

1. $O(n)$
2. $O(m\times n)$
3. $O(m\times n^2)$
4. $O(2^n)$

??? quiz "看解析"
    **C**。最多跑 n 輪（每輪讓一個 process 做完），每輪最多從頭掃 n 個 process，每次比較 Need 和 Work 要看 m 種資源：$m\times n\times n$。每種資源只有 1 份時，在 wait-for graph 上找 cycle 是 $O(n^2)$。

</div>

### 單元 3 小考 {#u3-quiz}

**3-1.** 為什麼「依編號遞增順序申請資源」能防止死結？

??? quiz "看答案"
    假設有循環 $P_0\to P_1\to\cdots\to P_0$，$P_i$ 持有 $R_i$ 在等 $R_{i+1}$，就得到 $R_0\lt R_1\lt\cdots\lt R_0$，矛盾。所以不可能有 circular wait。

## 單元 4：記憶體管理與虛擬記憶體 {#u4}

!!! key "一句話重點"
    邏輯位址要轉成實體位址。**什麼時候轉**（binding）、**怎麼轉**（paging、TLB）、**記憶體不夠時怎麼辦**（demand paging、置換、thrashing）是這個單元的三條主線。

### 4.0 觀念課：記憶體不夠時，誰要讓出來 {#u4-0}

#### paging 的想法

（計結教材 3.0 的「門牌對照表」講的是同一件事，可以先看那一節。）

把程式的位址空間切成一樣大的 **page**，實體記憶體切成一樣大的 **frame**。任何 page 可以放進任何 frame，用 page table 記錄對應。

- **怎麼轉**：CPU 給的邏輯位址拆成兩段：**page 號碼**和 **offset**（在這一頁裡的第幾個 byte）。拿 page 號碼去查 page table 得到 frame 號碼，實體位址 ＝ frame 號碼 × page 大小 ＋ offset。page 和 frame 一樣大，所以 offset 不用變（[4.1](#u4-1) 有數字例子）。
- **沒有外部碎片**：任何空的 frame 都能放任何 page，只要空的 frame 數量夠就放得下，不用找一整段連續的空間。
- **有內部碎片**：程式大小通常不是 page 大小的整數倍，最後一頁會用不滿。

<div class="mcq" data-ans="2" data-qid="u4-0-frag" markdown="1">

**觀念題 1.** page 大小 2 KB（2048 bytes）。一個 process 大小 72,766 bytes，要用幾個 frame？最後一頁浪費多少？

1. 35 個 frame，沒有浪費
2. 36 個 frame，浪費 962 bytes
3. 36 個 frame，浪費 1,086 bytes
4. 35 個 frame，浪費 1,086 bytes

??? quiz "看解析"
    **B**。$72766=35\times2048+1086$：35 頁裝滿，還剩 1,086 bytes 要第 36 頁。第 36 頁只用了 1,086 bytes，浪費 $2048-1086=962$ bytes，這就是內部碎片。C 把「用掉的」當成「浪費的」。

</div>

#### page fault 時發生什麼事

1. 程式存取一個 page，查 page table，發現它不在記憶體（valid ＝ 0）。
2. 硬體產生 trap，交給作業系統。作業系統先檢查這個位址合不合法：不屬於這個 process 的位址空間（例如亂用指標），就終止它；合法、只是還沒載入，才繼續。
3. 作業系統找到這個 page 在磁碟上的位置，再找一個空的 frame；**沒有空的就挑一個 page 踢出去**（如果它被改過，dirty bit ＝ 1，要先寫回磁碟）。
4. 從磁碟把 page 讀進那個 frame。
5. 更新 page table：填上 frame 號碼，valid 設成 1。
6. 重新執行剛剛那條指令。

<figure class="fig">
<svg viewBox="0 0 360 248" role="img" aria-label="page fault 的六個步驟：1 程式執行 load M，查 page table；2 valid 是 0，產生 trap 給作業系統；3 作業系統找到這個 page 在磁碟上的位置；4 把它讀進一個空的 frame；5 更新 page table，填上 frame 號碼、valid 設成 1；6 重新執行 load M。">
<text x="56" y="28" text-anchor="middle" dominant-baseline="central" class="sm">程式</text>
<rect class="box" x="8" y="40" width="96" height="44" rx="6"/>
<text x="56" y="62" text-anchor="middle" dominant-baseline="central" class="mono">load M</text>
<text x="180" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono">page table</text>
<rect class="box" x="132" y="40" width="64" height="44"/>
<rect class="fa" x="196" y="40" width="32" height="44"/>
<text x="164" y="62" text-anchor="middle" dominant-baseline="central" class="sm mono">frame ?</text>
<text x="212" y="62" text-anchor="middle" dominant-baseline="central" class="mono ta">0</text>
<text x="304" y="28" text-anchor="middle" dominant-baseline="central" class="sm">作業系統</text>
<rect class="fb" x="256" y="40" width="96" height="44" rx="6"/>
<text x="304" y="62" text-anchor="middle" dominant-baseline="central" class="mono tb">trap</text>
<rect class="box" x="256" y="176" width="96" height="48" rx="6"/>
<text x="304" y="192" text-anchor="middle" dominant-baseline="central" class="sm">磁碟</text>
<rect class="fc" x="282" y="202" width="44" height="16" rx="3"/>
<text x="304" y="210" text-anchor="middle" dominant-baseline="central" class="sm mono tc">M</text>
<rect class="box" x="132" y="128" width="96" height="24"/>
<text x="180" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono ">…</text>
<rect class="box" x="132" y="152" width="96" height="24"/>
<text x="180" y="164" text-anchor="middle" dominant-baseline="central" class="sm mono ">…</text>
<rect class="fc" x="132" y="176" width="96" height="24"/>
<text x="180" y="188" text-anchor="middle" dominant-baseline="central" class="sm mono tc">M</text>
<rect class="box" x="132" y="200" width="96" height="24"/>
<text x="180" y="212" text-anchor="middle" dominant-baseline="central" class="sm mono ">…</text>
<text x="124" y="176" text-anchor="end" dominant-baseline="central" class="sm">實體記憶體</text>
<line class="arw" x1="104" y1="62" x2="122.0" y2="62.0"/>
<polygon class="ah" points="131.0,62.0 122.0,67.0 122.0,57.0"/>
<circle class="fa" cx="118" cy="46" r="9"/>
<text x="118" y="46" text-anchor="middle" dominant-baseline="central" class="sm mono ta">1</text>
<line class="arw" x1="228" y1="62" x2="246.0" y2="62.0"/>
<polygon class="ah" points="255.0,62.0 246.0,67.0 246.0,57.0"/>
<circle class="fa" cx="242" cy="46" r="9"/>
<text x="242" y="46" text-anchor="middle" dominant-baseline="central" class="sm mono ta">2</text>
<line class="arw" x1="304" y1="84" x2="304.0" y2="166.0"/>
<polygon class="ah" points="304.0,175.0 299.0,166.0 309.0,166.0"/>
<circle class="fa" cx="318" cy="128" r="9"/>
<text x="318" y="128" text-anchor="middle" dominant-baseline="central" class="sm mono ta">3</text>
<line class="arw-a" x1="256" y1="200" x2="237.2" y2="191.7"/>
<polygon class="ah-a" points="229.0,188.0 239.3,187.1 235.2,196.2"/>
<circle class="fa" cx="242" cy="178" r="9"/>
<text x="242" y="178" text-anchor="middle" dominant-baseline="central" class="sm mono ta">4</text>
<line class="arw" x1="180" y1="128" x2="180.0" y2="94.0"/>
<polygon class="ah" points="180.0,85.0 185.0,94.0 175.0,94.0"/>
<circle class="fa" cx="194" cy="106" r="9"/>
<text x="194" y="106" text-anchor="middle" dominant-baseline="central" class="sm mono ta">5</text>
<path class="arw" d="M150,85 Q100,128 64.3,91.4"/>
<polygon class="ah" points="58.0,85.0 67.9,87.9 60.7,94.9"/>
<circle class="fa" cx="100" cy="120" r="9"/>
<text x="100" y="120" text-anchor="middle" dominant-baseline="central" class="sm mono ta">6</text>
</svg>
<figcaption>圖上的編號就是上面的六個步驟；③ 到 ④ 要讀磁碟，是最花時間的部分</figcaption>
</figure>

只在用到時才載入 page，叫 **demand paging**。

<div id="ex-102-q6-2"></div>

!!! example "102 Q6(2)（2%）"
    <div class="en-q" markdown="1">

    6\. **Choice questions (total 10%; each subquestion deserves 2%):**

    Please select the **BEST ONE ANSWER** for each subquestion from the following box:

    <div class="opts"><span>A. page fault</span><span>B. process</span><span>C. page replacement</span><span>D. worm</span><span>E. virus</span><span>F. authentication</span><span>G. Trojan horse</span><span>H. encryption</span><span>I. class</span><span>J. bnode</span><span>K. demand paging</span><span>L. inode</span><span>M. thread</span><span>N. cnode</span><span>O. decryption</span></div>

    <div class="dim" markdown="1">

    (1) The smallest unit of CPU utilization, which can be executed independently by OS

    </div>

    (2) The technique that loads pages only as they are needed

    <div class="dim" markdown="1">

    (3) A code fragment embedded in a legitimate program, which is designed to self-replicate & infect other programs

    (4) The security technique that supports nonrepudiation

    (5) A file-control block in most UNIX file systems

    </div>

    </div>

    **這題在問什麼**　第 6 題是選擇題：框框裡有 15 個名詞（A～O），5 個小題各給一段描述，從框框裡選出最符合的一個（the BEST ONE ANSWER），每小題 2 分。(2) 的描述是：只在需要的時候（only as they are needed）才把 page 載入記憶體的技術。淡色的小題在別的單元：(1) 在 [1.1](#ex-102-q6-1)、(3) 在 [6.0](#ex-102-q6-3)、(4) 在 [6.2](#ex-102-q6-4)、(5) 在 [5.1](#ex-102-q6-5)。

    **怎麼解**　框框裡跟 page 有關的有三個：A. page fault、C. page replacement、K. demand paging。描述講的是一種「載入 page 的方式」：用到才載入。page fault 是「要用的 page 不在記憶體」這個事件；page replacement 是「沒有空的 frame 時挑一個 page 踢出去」。兩個都不是載入的方式。

    **詳解**　答案是 **K. demand paging**。程式開始執行時不把整個程式載入，存取到某個 page、發生 page fault 時，才把那一頁從磁碟讀進來（上面的六個步驟）。從來沒用到的 page 不會被載入，所以省記憶體，行程也啟動得比較快。

<div class="vq mcq" data-ans="4" data-qid="v-102-q6-2" markdown="1">

**變化題 102 Q6(2).** 同樣是從名詞裡選一個，改成描述「沒有空的 frame 時」要做的事。

<div class="en-q" markdown="1">

Choose the BEST ONE ANSWER: When a page fault occurs and there is no free frame, the operating system selects a frame that is in use, writes its contents to disk if they have been modified, and gives the freed frame to the faulting page. This technique is called

</div>

1. demand paging
2. page fault
3. thrashing
4. page replacement

??? quiz "看答案"
    **怎麼解**　描述的重點是「沒有空的 frame，挑一個正在用的 frame 讓出來」。四個選項各是什麼：demand paging 是用到才載入的方式；page fault 是要用的 page 不在記憶體這個事件；thrashing 是一直在換頁、幾乎沒在執行的現象；page replacement 是挑一個 victim、把它的 frame 讓出來的做法。

    **詳解**　page fault 發生時，如果還有空的 frame，直接把 page 讀進來就好；沒有空的 frame 才要做 **page replacement**：用置換演算法（FIFO、LRU 等）挑一個 victim，它被改過（dirty bit 是 1）就先寫回磁碟，再把新的 page 讀進這個 frame，更新 page table。demand paging 決定「什麼時候載入」，page replacement 決定「記憶體滿了踢誰」，兩者常一起出現，但不是同一件事。

    **答案**：D（page replacement）。

</div>

<div class="mcq" data-ans="1" data-qid="u4-0-restart" markdown="1">

**觀念題 2.** page fault 處理完之後，為什麼要**重新執行**剛剛那條指令，而不是接著執行下一條？

1. 那條指令剛剛沒做完：它要存取的資料當時不在記憶體，現在才讀進來
2. 為了更新 TLB
3. 因為 program counter 被清成 0
4. 為了讓其他 process 有機會執行

??? quiz "看解析"
    **A**。page fault 發生在指令執行到一半、存取記憶體的時候，這條指令根本沒有完成。page 讀進來之後從頭再做一次，對程式來說就像什麼事都沒發生，只是慢了一點。

</div>

#### 踢誰出去：三種策略

3 個 frame，存取順序 7, 0, 1, 2, 0, 3, 0, 4：

| 策略 | 規則 | page fault 次數 |
|---|---|---|
| FIFO | 踢最早進來的 | 7 |
| LRU | 踢最久沒被用到的 | 6 |
| OPT | 踢「未來最晚才會用到」的（理論最佳，無法實作） | 6 |

FIFO 的過程（F 代表 page fault）：

| 存取 | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 |
|---|---|---|---|---|---|---|---|---|
| frame 內容 | 7 | 7,0 | 7,0,1 | 0,1,2 | 0,1,2 | 1,2,3 | 2,3,0 | 3,0,4 |
| 結果 | F | F | F | F | hit | F | F | F |

LRU 在第 6 次存取（3）時，踢的是 1（0 剛剛才用過），所以之後的 0 會 hit，少一次 fault。

LRU 的過程：

| 存取 | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 |
|---|---|---|---|---|---|---|---|---|
| frame 內容 | 7 | 7,0 | 7,0,1 | 2,0,1 | 2,0,1 | 2,0,3 | 2,0,3 | 4,0,3 |
| 踢掉 | | | | 7（最久沒用） | | 1 | | 2 |
| 結果 | F | F | F | F | hit | F | hit | F |

OPT 的過程（看**未來**誰最晚才用到）：存取 2 時，未來是 0, 3, 0, 4，7 再也不會用到 → 踢 7；存取 3 時，1 和 2 之後都不會用到 → 踢其中一個（例如 1）；存取 4 時隨便踢一個不再用的。一樣是 6 次。這個短字串剛好打平，長一點的字串（下面延伸練習）OPT 會明顯最少。

動畫可以換策略、改 frame 數，也可以把延伸練習的長字串貼進去對答案：

<div class="viz" data-viz="paging" data-refs="7,0,1,2,0,3,0,4" data-frames="3" data-algo="lru"></div>

<div class="mcq" data-ans="1" data-qid="u4-0-opt" markdown="1">

**觀念題 3.** OPT 為什麼做不出來？既然做不出來，為什麼還要學？

1. 它要知道未來的存取順序；用來當作標準，看其他演算法離最好還差多少
2. 它太慢；用在 page 很少的系統
3. 它需要特殊硬體；用在伺服器上
4. 它會有 Belady's anomaly；用來示範這個現象

??? quiz "看解析"
    **A**。OPT 踢「未來最晚才會用到」的 page，可是作業系統不知道程式之後會存取什麼。它保證 page fault 最少，所以拿來當比較的基準：例如某個演算法比 OPT 多不到幾個百分點，就算很好了。[107 Q2(3)](#ex-107-q2) 問的就是這件事。OPT 和 LRU 都不會有 Belady's anomaly（[4.5 的 105 Q3](#ex-105-q3)）。

</div>

#### EAT：為什麼 page fault 要極少

$$\begin{aligned}\text{EAT}=\;&(1-p)\times\text{記憶體存取時間}\\&+p\times\text{page fault 處理時間}\end{aligned}$$

記憶體 100 ns、page fault 10 ms（$10^7$ ns），$p=0.001$：
$$0.999\times100+0.001\times10^7\approx10100\text{ ns}$$

每 1000 次才 fault 一次，平均存取時間就變成原本的 **100 倍**。這就是考題要你算「page fault rate 要低於多少」的原因。

**公式就是加權平均**：$p$ 是 page fault 的機率。沒 fault（機率 $1-p$）時只花一次記憶體存取的時間；fault（機率 $p$）時要花處理 page fault 的時間（讀磁碟為主）。兩種情況的時間乘上各自的機率再相加。

<div class="mcq" data-ans="2" data-qid="u4-0-eat" markdown="1">

**觀念題 4.** 記憶體存取 200 ns、處理一次 page fault 8 ms，page fault rate 是 0.0001（每一萬次一次）。EAT 大約是多少？

1. 約 200 ns
2. 約 1000 ns
3. 約 800 ns
4. 約 8000 ns

??? quiz "看解析"
    **B**。$0.9999\times200+0.0001\times8\times10^6=199.98+800\approx1000$ ns，是沒有 page fault 時的 5 倍。C 只算了 page fault 那一項，忘了加上一般存取的 200 ns。

</div>

#### thrashing

行程太多、每個人分到的 frame 太少，每個行程都在不斷 page fault、等磁碟，CPU 使用率反而掉下來。作業系統看到 CPU 閒著，又加更多行程進來，情況更糟。解法是用 working set 估計每個行程需要多少 frame，不夠時**減少**同時執行的行程數。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="CPU 使用率隨著同時執行的 process 數增加而上升，到某個點之後急速下降，那一段就是 thrashing。">
<line class="ln" x1="40" y1="168" x2="344" y2="168"/>
<line class="ln" x1="40" y1="168" x2="40" y2="18"/>
<polygon class="ah" points="350,168 341,163 341,173"/>
<polygon class="ah" points="40,12 35,21 45,21"/>
<path class="arw-a" d="M42,162 C110,48 190,30 232,40 C262,48 270,120 300,160"/>
<text x="48" y="12" text-anchor="start" dominant-baseline="central" class="sm">CPU 使用率</text>
<text x="344" y="186" text-anchor="end" dominant-baseline="central" class="sm">同時執行的 process 數</text>
<text x="300" y="74" text-anchor="middle" dominant-baseline="central" class="sm mono ta">thrashing</text>
<line class="arw-a" x1="296" y1="84" x2="279.2" y2="103.9"/>
<polygon class="ah-a" points="274.0,110.0 275.7,101.0 282.6,106.8"/>
<line class="dash" x1="232" y1="40" x2="232" y2="168"/>
<text x="132" y="122" text-anchor="middle" dominant-baseline="central" class="sm">還在上升：多一個 process</text>
<text x="132" y="140" text-anchor="middle" dominant-baseline="central" class="sm">就多利用一點 CPU</text>
</svg>
<figcaption>過了虛線那一點，再加 process 只會讓大家搶 frame、一直等磁碟，CPU 使用率急速往下掉</figcaption>
</figure>

<div class="mcq" data-ans="2" data-qid="u4-0-thrash" markdown="1">

**觀念題 5.** thrashing 的根本原因是什麼？

1. CPU 太慢
2. process 分到的 frame 比它正在用的 page 少，剛踢掉的 page 馬上又要用
3. TLB 太小
4. 磁碟太大

??? quiz "看解析"
    **B**。每個 process 正在用的 page（locality）都需要留在記憶體裡。frame 不夠時，踢掉的正是等一下要用的，於是一直 page fault、一直等磁碟。所以解法是減少同時執行的 process，讓每個人分到足夠的 frame（[4.3](#u4-3) 的 working-set model）。

</div>

!!! key "記憶體題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 邏輯位址轉實體位址 | page ＝ 位址 ÷ page 大小、offset ＝ 餘數；查表得 frame；實體 ＝ frame × page 大小 ＋ offset（[4.1](#u4-1)） |
    | page table 幾個 entry、多大 | $2^{\text{虛擬位址位元}-\text{offset 位元}}$ 個，再乘每個 entry 的大小（[4.2](#u4-2)） |
    | FIFO／LRU／OPT／clock 幾次 fault | 畫表一格一格走，寫出每次踢掉誰（[4.3](#u4-3)） |
    | EAT（TLB、page fault） | 加權平均：機率 × 那種情況的時間 |
    | page fault rate 上限 | 把 EAT 的不等式解出 $p$ |
    | thrashing 怎麼處理 | working set 總和 ＞ frame 數，就暫停一些 process |

    名詞對照：demand paging（用到才載入）、page fault（缺頁）、valid bit（有效位元）、dirty bit（修改位元）、reference bit（存取位元）、working set（工作集）。

!!! read "還不懂？看別人怎麼講"
    - **講義**：[周志遠講義下載頁](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999)的 Ch8 Memory Management、Ch9 Virtual Memory。
    - **延伸練習**：恐龍書的經典參考字串 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1（3 個 frame），自己算完對答案：FIFO 15 次、LRU 12 次、OPT 9 次。再試 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 用 FIFO：3 個 frame 是 9 次、4 個 frame 反而 10 次，這就是 **Belady's anomaly**。
    - **中文文章**：iThome 鐵人賽[談 FIFO、LRU、OPT 的文章](https://ithelp.ithome.com.tw/articles/10373783)。

#### 換你試試

**T-1.** 3 個 frame，存取 1, 2, 3, 1, 4, 1。FIFO 和 LRU 各幾次 page fault？

??? quiz "看答案"
    **FIFO**：

    | 存取 | 1 | 2 | 3 | 1 | 4 | 1 |
    |---|---|---|---|---|---|---|
    | frame | 1 | 1,2 | 1,2,3 | 1,2,3 | 4,2,3 | 4,1,3 |
    | 結果 | F | F | F | hit | F（踢最早進來的 1） | F（踢 2） |

    **5 次**。1 雖然剛用過，FIFO 只看進來的順序，照樣把它踢掉。

    **LRU**：前四次一樣；存取 4 時，最久沒用的是 2（1 剛剛才用過）→ 踢 2，變成 1,4,3；最後的 1 **hit**。共 **4 次**。

**T-2.** 為什麼 dirty bit 能讓置換變快？

??? quiz "看答案"
    沒被改過的 page（dirty ＝ 0）磁碟上的副本還是最新的，直接丟掉就好，不用寫回磁碟。

### 4.1 位址繫結與轉換 {#u4-1}

考古題考過的位址轉換觀念，這一節一個一個講清楚。每個觀念後面都接一題**觀念題**：先自己想、寫在手寫板上，再打開答案。

| 觀念 | 考過的題目 |
|---|---|
| compile、load、execution time 的位址繫結 | [112 Q6a](#ex-112-q6a) |
| 邏輯位址、實體位址與 MMU | [113 Q8d](#ex-113-q8d) 填空；[102 Q5(3)](#ex-102-q5-3) 是非；[107 Q2(1)](#ex-107-q2) 問答 |
| TLB 和它的運作步驟 | [113 Q8c](#ex-113-q8c) 填空；[114 Q7](#ex-114-q7) |
| MMU 和 TLB 的用途 | [105 Q3(2)](#ex-105-q3) |
| inverted page table 為什麼要存 ASID | [114 Q8f](#ex-114-q8f) 填空 |
| reentrant code | [114 Q8e](#ex-114-q8e) 填空；[102 Q9(1)](#ex-102-q9)、[107 Q2(5)](#ex-107-q2) 問答 |
| real-time system 的三種位址轉換 | [113 Q5a](#ex-113-q5a) |
| page table 太大怎麼辦 | [111 Q9](#ex-111-q9) |

#### 位址繫結：什麼時候決定放在哪裡（112 Q6a）

程式裡的變數、函式一開始只是名字（例如 `count`），要變成真正的記憶體位址，這個「決定位址」的動作叫 **binding**（繫結）。

一支程式從寫好到真正執行，要經過好幾關：

<figure class="fig">
<svg viewBox="0 0 360 350" role="img" aria-label="一支程式從原始碼到執行：compiler 產生目的檔，linker 接成執行檔，loader 載入記憶體，CPU 執行時存取 count。位址可以在 compile time、load time、execution time 三個地方決定。">
<rect class="box" x="12" y="8" width="144" height="28" rx="6"/>
<text x="84" y="22" text-anchor="middle" dominant-baseline="central" class="sm">原始碼</text>
<rect class="box" x="12" y="84" width="144" height="28" rx="6"/>
<text x="84" y="98" text-anchor="middle" dominant-baseline="central" class="sm">目的檔（.o）</text>
<rect class="box" x="12" y="160" width="144" height="28" rx="6"/>
<text x="84" y="174" text-anchor="middle" dominant-baseline="central" class="sm">執行檔（在磁碟上）</text>
<rect class="box" x="12" y="236" width="144" height="28" rx="6"/>
<text x="84" y="250" text-anchor="middle" dominant-baseline="central" class="sm">記憶體裡的 process</text>
<rect class="fb" x="12" y="312" width="144" height="28" rx="6"/>
<text x="84" y="326" text-anchor="middle" dominant-baseline="central" class="sm">CPU 存取 count</text>
<line class="arw" x1="84" y1="36" x2="84" y2="74"/>
<polygon class="ah" points="84,83 79,74 89,74"/>
<text x="92" y="60" text-anchor="start" dominant-baseline="central" class="sm">compiler</text>
<line class="arw" x1="84" y1="112" x2="84" y2="150"/>
<polygon class="ah" points="84,159 79,150 89,150"/>
<text x="92" y="136" text-anchor="start" dominant-baseline="central" class="sm">linker</text>
<line class="arw" x1="84" y1="188" x2="84" y2="226"/>
<polygon class="ah" points="84,235 79,226 89,226"/>
<text x="92" y="212" text-anchor="start" dominant-baseline="central" class="sm">loader</text>
<line class="arw" x1="84" y1="264" x2="84" y2="302"/>
<polygon class="ah" points="84,311 79,302 89,302"/>
<text x="92" y="288" text-anchor="start" dominant-baseline="central" class="sm">執行</text>
<text x="196" y="22" text-anchor="start" dominant-baseline="central" class="sm">count 只是一個名字</text>
<rect class="fk" x="196" y="48" width="120" height="24" rx="6"/>
<text x="256" y="60" text-anchor="middle" dominant-baseline="central" class="sm">compile time</text>
<text x="196" y="85" text-anchor="start" dominant-baseline="central" class="sm tk">編譯時就寫死位址</text>
<rect class="fk" x="196" y="200" width="120" height="24" rx="6"/>
<text x="256" y="212" text-anchor="middle" dominant-baseline="central" class="sm">load time</text>
<text x="196" y="237" text-anchor="start" dominant-baseline="central" class="sm tk">載入時才算出位址</text>
<rect class="fk" x="196" y="276" width="120" height="24" rx="6"/>
<text x="256" y="288" text-anchor="middle" dominant-baseline="central" class="sm">execution time</text>
<text x="196" y="313" text-anchor="start" dominant-baseline="central" class="sm tk">每次存取才轉換</text>
</svg>
<figcaption>右邊三個標籤是可以決定 count 位址的時間點：越下面越晚決定，程式也越能搬家。</figcaption>
</figure>

1. **compiler（編譯器）**：把原始碼翻成機器碼，產生目的檔（object file）。
2. **linker（連結器）**：把好幾個目的檔和函式庫接在一起，產生執行檔，放在磁碟上。
3. **loader（載入器）**：要執行時，把執行檔從磁碟搬進記憶體，變成一個 process。
4. **CPU 執行**：每一次讀寫 `count`，都要送出一個位址。

假設 `count` 在程式裡的第 14 個 byte。`count` 的實際位址可以在三個時間點決定：

| 什麼時候決定 | 程式裡的 `count` 長什麼樣子 | 程式能不能搬家 |
|---|---|---|
| compile time | 編譯器已經知道程式會從 1000 開始放，直接寫死 1014 | 不能，起點一改就要重新編譯 |
| load time | 只寫「從程式開頭算第 14 個 byte」；loader 把程式放在 5000，才改成 5014 | 載入後不能，要搬就要重新載入 |
| execution time | 一直保持「第 14 個 byte」；每次存取時，硬體才加上程式現在的起點 | 可以，執行到一半搬走也沒關係 |

<div id="ex-112-q6a"></div>

!!! example "112 Q6a（6%）"
    <div class="en-q" markdown="1">

    6\. (a) (6%) What is the difference of the binding of instructions and data to memory addresses in compile time, load time, and execution time?

    <div class="dim" markdown="1">

    (b) (4%) How to solve the thrashing problem by using the working-set model?

    </div>

    </div>

    **這題在問什麼**　把程式的指令和資料對應到記憶體位址（binding of instructions and data to memory addresses），可以在三個時間點做：compile time、load time、execution time。問這三種差在哪（What is the difference）。6 分三種，每種 2 分：要寫出每一種在什麼時候決定位址、產生什麼樣的位址、程式的位置之後能不能改。淡色的 (b) 問 working-set model，在 [4.3](#ex-112-q6b)。

    **怎麼解**

    1. 三種照時間先後排，每種回答三件事：什麼時候知道程式要放在哪、產生的是哪一種位址（絕對位址、可重定位的位址、邏輯位址）、程式之後能不能搬家。
    2. 最後一種要點出它需要硬體（MMU）幫忙，而且只有它的邏輯位址和實體位址不一樣。

    **詳解**

    - **compile time**：編譯時就知道程式會放在記憶體的哪裡，編譯器直接產生**絕對位址**（absolute code）。程式的起始位置一改，就要重新編譯。
    - **load time**：編譯時還不知道會放在哪，編譯器產生**可重定位的位址**（relocatable code，例如「從程式開頭算起第 14 個 byte」）；載入時才決定起始位置、換算出實際位址。載入之後就不能再移動，要搬就得重新載入。
    - **execution time**：程式執行到一半可以被搬到記憶體的別處（例如被 swap 出去，回來時放到不同位置），所以位址要到**真的存取時**才轉換。這需要硬體 MMU 在每次存取時做轉換，現代的作業系統都用這一種。

    前兩種產生的邏輯位址和實體位址相同；只有 execution time 的兩種位址不同（下面的 MMU）。

<div class="vq" data-qid="v-112-q6a" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q6a.** 同樣是三種繫結時間的差別，改用一個實際的位址算算看，程式搬家時各會怎樣。另外 [4.8 考古變化 1](#q-u4-exam-1) 也改自這題。

<div class="en-q" markdown="1">

A program is compiled into relocatable code. One of its instructions refers to a variable at relocatable address 346 (that is, 346 bytes from the beginning of the program). The loader places the program starting at physical address 14000.

(a) With load-time binding, what address does this instruction contain after loading?

(b) Later the process is swapped out, and it is swapped back in starting at physical address 20000. What has to be done with load-time binding, and with execution-time binding? Which physical address is accessed in each case?

(c) If the program had been compiled with compile-time binding for starting address 14000, could it run after being swapped back in at 20000?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　分清楚位址是「什麼時候算好、寫在哪裡」：

    1. load time：載入時把 relocatable 位址加上起始位址，算好的實體位址直接寫進程式碼，之後就固定了。
    2. execution time：程式碼裡留著邏輯位址，每次存取時 MMU 才加上 relocation register。
    3. compile time：編譯時就寫死絕對位址。

    **詳解**

    **(a)** ${346+14000=14346}$，載入後指令裡的位址就是 **14346**。

    **(b)** 回來的位置變成 20000：

    - **load-time binding**：指令裡寫的還是 14346，直接執行會存取到錯的地方。必須重新載入（loader 再做一次重定位），指令改成 ${346+20000=20346}$。也就是說，load time 繫結的程式載入之後不能搬家，要搬就得重新載入。
    - **execution-time binding**：指令裡一直是邏輯位址 346，只要把 relocation register 改成 20000，MMU 存取時就算出 ${346+20000=20346}$。程式碼完全不用改，所以 swap 回來可以放在別的地方。

    兩種最後都存取 **20346**，差別在於誰來改、什麼時候改。

    **(c)** **不行**。compile time 繫結產生的是絕對位址（absolute code），指令裡寫死 14346，放到從 20000 開始的位置就會存取錯的地方。只能放回 14000，或是重新編譯。

    **答案**：(a) 14346；(b) load time 要重新載入、重新換算位址，execution time 只要把 relocation register 改成 20000，兩種都存取 20346；(c) 不行，只能放回 14000 或重新編譯。

</div>

越晚繫結越有彈性：compile time 寫死位址，程式只能放在固定的地方；load time 每次載入可以放不同位置，但載入後就固定；execution time 每次存取才轉換，process 被 swap 出去再回來時，可以放到別的地方。

<div class="mcq" data-ans="3" data-qid="u4-1-bind" markdown="1">

**觀念題 6.** 三種繫結時機裡，哪一種一定需要 MMU 這類硬體？

1. compile time
2. load time
3. execution time
4. 三種都需要

??? quiz "看解析"
    **C**。execution time 繫結時，程式裡的位址到執行時都還是邏輯位址，**每一次**存取都要轉換，只能交給硬體做才夠快。compile time 和 load time 產生的已經是實體位址，執行時不用轉。

</div>

#### 邏輯位址、實體位址與 MMU（113 Q8d、102 Q5(3)）

- **邏輯位址（logical address，也叫 virtual address）**：CPU 產生、程式看到的位址。
- **實體位址（physical address）**：真正送到記憶體的位址。
- **MMU（memory-management unit）**：執行時把邏輯位址轉成實體位址的**硬體**。最簡單的 MMU 只有一個 **relocation register**：實體位址 ＝ 邏輯位址 ＋ relocation register。

程式永遠只看到邏輯位址，不知道自己實際放在哪裡。compile time、load time 繫結時兩種位址一樣；execution time 繫結時才不一樣。

<div id="ex-113-q8d"></div>

!!! example "113 Q8d（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (d) The \_\_\_\_\_\_ unit can map logical pages to physical page frames in memory.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(d) 說：＿＿ unit 可以把邏輯的 page 對應（map）到記憶體裡實體的 page frame，問這個單元（unit）叫什麼。

    **怎麼解**　空格後面接著 unit，要填的是「＿＿ unit」這個名稱的前半。執行時把邏輯位址轉成實體位址的硬體就是上面的 MMU，全名 memory-management unit。

    **詳解**　答案是 **memory-management**（MMU，memory-management unit）。paging 時它拿 page 號碼查 page table，得到 frame 號碼；最簡單的 MMU 只有一個 relocation register（下一題）。

<div class="vq" data-qid="v-113-q8d" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8d.** 同樣是位址轉換的名詞填空，改問 CPU 和記憶體看到的位址各叫什麼。

<div class="en-q" markdown="1">

Fill in the blanks: An address generated by the CPU is commonly referred to as a(n) \_\_\_\_\_\_ address, whereas an address seen by the memory unit, that is, the one loaded into the memory-address register of the memory, is commonly referred to as a(n) \_\_\_\_\_\_ address.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　MMU 在中間：CPU 送出的位址先進 MMU，轉換之後才送到記憶體。轉換前、轉換後的位址各有一個名字。

    **詳解**　第一格是 **logical**（也叫 virtual address），第二格是 **physical**。程式（CPU）看到的都是 logical address，從 0 開始、連續；MMU 把它轉成 physical address 才送給記憶體。compile time、load time 繫結時兩種位址相同；execution time 繫結時兩者不同，這時 logical address 通常叫 virtual address。一個程式所有 logical address 的集合叫 logical address space。

    **答案**：logical（virtual）；physical。

</div>

<div id="ex-102-q5-3"></div>

!!! example "102 Q5(3)（2%）"
    <div class="en-q" markdown="1">

    5\. **True-false questions (total 14%; each subquestion deserves 2%):** Please mark either ‘O’ or ‘X’ to respectively answer “yes” or “no” for each subquestion. Notice that you will get **-2 point** for each wrong answer until no point can be deducted from this question.

    (3) We can realize a dynamic relocation by using a relocation register in memory management. For example, suppose that the CPU asks a logical address of 123 and the relocation register has a value of 1877. Then, the physical address will be 2000.

    </div>

    **這題在問什麼**　102 Q5 是 7 小題是非，每題 2 分、答錯倒扣 2 分（扣到這一題 0 分為止），各小題互不相關（整題在 [6.2](#ex-102-q5)）。(3) 說：記憶體管理可以用一個 relocation register 做到動態重定位（dynamic relocation）；例如 CPU 要存取邏輯位址 123，relocation register 的值是 1877，那麼實體位址就是 2000。問對不對。

    **怎麼解**　前後兩半分開看：

    1. 觀念：relocation register 是最簡單的 MMU，每次存取都把它加到邏輯位址上。程式搬家時只要改這個暫存器，這就是 dynamic relocation（execution time 的繫結）。
    2. 數字：實體位址 ＝ 邏輯位址 ＋ relocation register。

    **詳解**　答案是 **O**。觀念對：relocation register 就是用來在執行時重定位的。數字也對：$123+1877=2000$。程式自己只看得到 123，不知道自己實際放在 2000。

<div class="vq mcq" data-ans="2" data-qid="v-102-q5-3" markdown="1">

**變化題 102 Q5(3).** 同樣是 relocation register 的是非題，多了一個 limit register。

<div class="en-q" markdown="1">

True or false: In a system that protects memory with a relocation register and a limit register, suppose the relocation register is 14000 and the limit register is 500. If the CPU generates the logical address 520, the physical address will be 14520.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　先檢查、再相加：MMU 先拿 logical address 跟 limit register 比，合法（小於 limit）才加上 relocation register。

    **詳解**　limit register 是 500，合法的 logical address 只有 0～499。520 ≥ 500，MMU 不會去加 relocation register，而是 trap 給作業系統（addressing error，通常會終止這個 process）。所以不會存取 14520，這句是錯的。如果 logical address 是 120，才會得到 ${120+14000=14120}$。

    **答案**：X（False）。

</div>

<div class="mcq" data-ans="3" data-qid="u4-1-mmu" markdown="1">

**觀念題 7.** relocation register 是 14000，程式存取邏輯位址 346。送到記憶體的實體位址是多少？

1. 346
2. 14000
3. 14346
4. 13654

??? quiz "看解析"
    **C**。$14000+346=14346$。程式自己只看得到 346。上面的 [102 Q5(3)](#ex-102-q5-3) 也是這樣算。

</div>

#### TLB：page table 的 cache（113 Q8c、114 Q7）

page table 放在記憶體裡，每次存取資料都要先讀一次 page table、再讀資料，**變成兩次記憶體存取**，慢一倍。解法是在 CPU 裡放一個小而快的 **TLB**，記住最近用過的「page → frame」對應：

- **TLB hit**：直接拿到 frame 號碼，只要讀一次記憶體（資料本身）。
- **TLB miss**：照常去記憶體查 page table，查到後把這組對應放進 TLB，下次就會 hit。
- 程式常常存取附近的位址（locality），所以 TLB 只有幾十到幾千個 entry，hit rate 也能很高。

<div id="ex-114-q7"></div>

!!! example "114 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) Please explain the five steps of TLB (translation look-aside buffer) operation.

    </div>

    **這題在問什麼**　用五個步驟說明 TLB（translation look-aside buffer）怎麼運作（five steps of TLB operation）：CPU 產生一個邏輯位址之後，TLB 怎麼參與位址轉換，hit 和 miss 各怎麼處理。10 分五步，每步 2 分。

    **怎麼解**　照一次記憶體存取的順序走：

    1. 邏輯位址拆成 page 號碼和 offset。
    2. 拿 page 號碼去 TLB 找。
    3. 找到（hit）怎麼做。
    4. 找不到（miss）怎麼做。
    5. miss 之後 TLB 怎麼更新，滿了怎麼辦。

    **詳解**

    1. **拆位址**：CPU 產生邏輯位址，拆成 page 號碼 p 和 offset d。
    2. **查 TLB**：把 p 送進 TLB。TLB 是 associative memory，所有 entry 同時比對，一次就知道有沒有 p。
    3. **TLB hit**：直接拿到 frame 號碼 f，實體位址 ＝ f × page 大小 ＋ d，去記憶體存取資料。不用讀 page table，只存取記憶體一次。
    4. **TLB miss**：到記憶體裡的 page table 查 p 的 frame 號碼（多一次記憶體存取），再用 f 和 d 組成實體位址存取資料。如果 page table 說這一頁不在記憶體（valid ＝ 0），就是 page fault，交給作業系統處理（[4.0](#u4-0)）。
    5. **更新 TLB**：把剛查到的（p, f）放進 TLB，下次存取同一頁就會 hit。TLB 滿了就照置換策略（例如 LRU 或隨機）踢掉一個 entry；kernel 重要的 entry 可以鎖住（wired down），不會被踢掉。

    有些 TLB 的 entry 還存 ASID（屬於哪個 process），切換 process 時就不用把整個 TLB 清掉；下面的 inverted page table 也用到 ASID。

<div class="vq" data-qid="v-114-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q7.** 同樣是 TLB 的五個步驟，改成實際追蹤一串位址：哪些 hit、哪些 miss、TLB 怎麼更新。另外 [4.8 考古變化 2](#q-u4-exam-2) 也改自這題。

<div class="en-q" markdown="1">

A system uses 1 KB (1024-byte) pages and a TLB with two entries, which are replaced in LRU order. The page table of the running process is:

| Page | Frame | Valid bit |
|---|---|---|
| 0 | 5 | 1 |
| 1 | 2 | 1 |
| 2 | 7 | 1 |
| 3 | – | 0 |

Initially the TLB holds the pairs (page 0, frame 5) and (page 2, frame 7). The CPU generates the logical addresses 2100, 500, 1100, 2200 and 3500, in this order. For each address, give the page number and the offset, say whether it is a TLB hit or a TLB miss, and give the physical address (or say what happens instead). What does the TLB hold at the end?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　每個位址都照五個步驟做：

    1. 拆位址：page 號碼 ＝ 位址 ÷ 1024 的商，offset ＝ 餘數。
    2. 查 TLB：有就是 hit，實體位址 ＝ frame × 1024 ＋ offset。
    3. 沒有就是 miss，去讀 page table；valid bit 是 0 就是 page fault。
    4. miss 之後把（page, frame）放進 TLB；TLB 滿了，踢掉最久沒用的那一個。

    **詳解**

    | 位址 | page, offset | TLB | 實體位址 |
    |---|---|---|---|
    | 2100 | 2, 52 | hit | 7 × 1024 ＋ 52 ＝ 7220 |
    | 500 | 0, 500 | hit | 5 × 1024 ＋ 500 ＝ 5620 |
    | 1100 | 1, 76 | miss | 2 × 1024 ＋ 76 ＝ 2124 |
    | 2200 | 2, 152 | miss | 7 × 1024 ＋ 152 ＝ 7320 |
    | 3500 | 3, 428 | miss | page fault |

    TLB 的變化：

    - **1100**：TLB 裡沒有 page 1，讀 page table 得到 frame 2。TLB 已經滿了，page 2 上次用在第 1 個位址、page 0 在第 2 個，踢掉比較久沒用的 page 2，放進 (1, 2)。
    - **2200**：page 2 剛被踢掉，所以又 miss；page table 說是 frame 7。這次踢掉 page 0（上次用在第 2 個位址），TLB 變成 (1, 2)、(2, 7)。
    - **3500**：TLB miss，page table 裡 page 3 的 valid bit 是 0，產生 page fault，交給作業系統把 page 3 讀進來，之後再重新執行這個存取。

    **答案**：7220（hit）、5620（hit）、2124（miss）、7320（miss），3500 發生 page fault；最後 TLB 是 (1, 2)、(2, 7)。

</div>

<div id="ex-113-q8c"></div>

!!! example "113 Q8c（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (c) A \_\_\_\_\_\_ buffer can be viewed as a cache for a page table.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(c) 說：有一種 ＿＿ buffer 可以看成 page table 的 cache（can be viewed as a cache for a page table），問這種 buffer 叫什麼。

    **怎麼解**　空格後面接著 buffer，要填「＿＿ buffer」的前半。page table 的 cache 就是 TLB，全名 translation look-aside buffer，所以填 translation look-aside。

    **詳解**　答案是 **translation look-aside**（TLB，translation look-aside buffer）。它在 CPU 裡，記住最近用過的「page 號碼 → frame 號碼」，hit 時就不用去記憶體讀 page table（上面 114 Q7 的步驟 3）。

<div class="vq" data-qid="v-113-q8c" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8c.** 同樣是 TLB 的名詞填空，改問「不會被踢掉的 entry」。

<div class="en-q" markdown="1">

Fill in the blank: Some TLBs allow certain entries to be \_\_\_\_\_\_ down, meaning that they cannot be removed from the TLB. Typically, the TLB entries for key kernel code are treated this way.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　TLB 滿了要踢掉一個 entry（LRU、隨機等）。有些 entry 很重要、不能被踢掉，要把它「釘住」。

    **詳解**　答案是 **wired**（wired down）。kernel 重要程式碼的 entry 一直留在 TLB 裡，就不會因為被踢掉而得多讀一次 page table。這也是 [114 Q7](#ex-114-q7) 第 5 步提到的。

    **答案**：wired。

</div>

<div class="mcq" data-ans="2" data-qid="u4-1-tlb" markdown="1">

**觀念題 8.** 沒有 TLB、用單層 page table 時，程式讀一個變數要存取記憶體幾次？

1. 1 次
2. 2 次
3. 3 次
4. 要看 page 大小

??? quiz "看解析"
    **B**。一次讀 page table 拿 frame 號碼，一次讀變數本身。TLB 就是為了省掉第一次；k 層 page table 時，沒 hit 要多讀 k 次。

</div>

#### inverted page table 為什麼要存 ASID（114 Q8f）

一般的 page table 是**每個 process 一張**，用 page 號碼當索引，查的是「這個 process 的第 p 頁在哪個 frame」，查哪一張表就代表是哪個 process。

inverted page table 反過來：**整個系統只有一張**，**每個實體 frame 一個 entry**，記錄「這個 frame 放的是誰的第幾頁」。不同的 process 都可能有第 5 頁，所以 entry 裡除了 page 號碼，還要存 **ASID（address-space identifier，代表哪個 process）**。查表時拿（ASID, page 號碼）去找，找到第 i 個 entry，frame 號碼就是 i。

- **好處**：表的大小跟實體記憶體成正比，虛擬位址空間再大也不會爆掉。
- **壞處**：要搜尋整張表（通常配雜湊表加速）；兩個 process 也很難共用同一個 frame。

<div id="ex-114-q8f"></div>

!!! example "114 Q8f（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (f) Inverted page tables require that an \_\_\_\_\_\_ identifier be stored in each entry of page table.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(f) 說：inverted page table 的每個 entry 都要存一個 ＿＿ identifier（識別碼），問是哪一種識別碼。

    **怎麼解**　inverted page table 全系統只有一張，每個 frame 一個 entry；不同的 process 都可能有第 5 頁，所以 entry 裡要記「這是哪個 process 的」（上面的說明）。代表 process 的識別碼叫 address-space identifier。空格前面是 an，填進去的字要以母音開頭，address 剛好符合。

    **詳解**　答案是 **address-space**（ASID，address-space identifier）。每個 entry 存（ASID, page 號碼）；查表時拿（目前 process 的 ASID, p）去找，找到第 i 個 entry，frame 號碼就是 i。

<div class="vq" data-qid="v-114-q8f" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8f.** 同樣是 inverted page table，改算它有幾個 entry、多大，再說明為什麼要存 ASID。

<div class="en-q" markdown="1">

A system has 4 GB of physical memory and 4 KB pages, and it uses one inverted page table for all processes. Each entry stores an address-space identifier and a virtual page number, 8 bytes in total.

(a) How many entries does the inverted page table have?

(b) How much memory does it occupy?

(c) Why must every entry store an address-space identifier, while an ordinary per-process page table does not need one?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. inverted page table 是每個實體 frame 一個 entry，entry 數 ＝ frame 數 ＝ 實體記憶體 ÷ page 大小，跟虛擬位址有多長無關。
    2. 大小 ＝ entry 數 × 每個 entry 的大小。
    3. 想想查表時看到「page 5」，可能是誰的 page 5。

    **詳解**

    **(a)** frame 數：

    $$4\text{ GB}\div4\text{ KB}=2^{32}\div2^{12}=2^{20}$$

    共 $2^{20}$ ＝ 1,048,576 個 entry。

    **(b)** ${2^{20}\times8}$ bytes ＝ $2^{23}$ bytes ＝ **8 MB**，整個系統只有這一張。對照：48 位元的虛擬位址如果用傳統的單層 page table，每個 process 都要 $2^{36}$ 個 entry，每個 8 bytes 就是 512 GB，根本放不下。

    **(c)** 全系統只有一張表，不同的 process 都可能有「page 5」，entry 裡只存 page 號碼就分不出是誰的。所以每個 entry 存（ASID, page 號碼），查表時拿（目前 process 的 ASID, p）去比對，找到第 i 個 entry，frame 號碼就是 i。傳統的 page table 每個 process 一張，context switch 時把 PTBR 指到那個 process 的表，表本身就代表是誰的，不用另外存 ASID。

    **答案**：(a) $2^{20}$ ＝ 1,048,576 個；(b) 8 MB；(c) 全系統共用一張表，要靠 ASID 分辨是哪個 process 的 page。

</div>

<div class="mcq" data-ans="2" data-qid="u4-1-inv" markdown="1">

**觀念題 9.** inverted page table 有幾個 entry？

1. 跟虛擬位址空間的 page 數一樣多
2. 跟實體記憶體的 frame 數一樣多
3. 每個 process 一張，各有自己的 entry 數
4. 跟 TLB 一樣多

??? quiz "看解析"
    **B**。它是「以 frame 為主」的表，每個 frame 一個 entry。A 是一般 page table（每個 process 一張）的大小。

</div>

#### reentrant code：讓很多 process 共用同一份程式碼（114 Q8e）

**reentrant code**（也叫 pure code）是**執行時不會修改自己**的程式碼。每個 process 的資料放在自己的暫存器、stack 和資料區，程式碼本身永遠不變，所以很多 process 可以共用同一份：各自的 page table 把程式碼的 page 都對到**同一組 frame**。

例：40 個人同時用同一個編輯器，程式碼 150 KB、每人的資料 50 KB。不共用要 $40\times200=8000$ KB；共用程式碼只要 $150+40\times50=2150$ KB。

<div id="ex-114-q8e"></div>

!!! example "114 Q8e（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (e) The \_\_\_\_\_\_ code is non-self-modifying code; it never changes during execution.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(e) 說：＿＿ code 是不會修改自己的程式碼（non-self-modifying code），執行期間永遠不會改變（never changes during execution），問這種程式碼叫什麼。

    **怎麼解**　「不會修改自己、執行中不變」就是上面 reentrant code 的定義。這句幾乎是恐龍書的原句：Reentrant code is non-self-modifying code; it never changes during execution.

    **詳解**　答案是 **reentrant**（也叫 pure code）。程式碼永遠不變，每個 process 的資料放在自己的暫存器、stack 和資料區，所以很多 process 可以共用同一份程式碼的 frame（上面編輯器的例子）。

<div class="vq" data-qid="v-114-q8e" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8e.** 同樣是 reentrant code，改算很多人共用一份程式碼可以省多少記憶體。

<div class="en-q" markdown="1">

Thirty users run the same text editor at the same time. The editor consists of 240 KB of reentrant code, and each user needs 60 KB of private data.

(a) How much memory is needed if every user has a separate copy of the editor's code?

(b) How much is needed if the code is shared?

(c) Why must the code be reentrant to be shared?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　不共用：每人一份程式碼加一份資料。共用：程式碼只放一份（每個人的 page table 都對到同一組 frame），資料還是每人一份。

    **詳解**

    **(a)** ${30\times(240+60)=9000}$ KB。

    **(b)** ${240+30\times60=2040}$ KB，省下 6960 KB。

    **(c)** reentrant code 不會修改自己，執行期間永遠不變，所以 30 個人同時執行同一份也不會互相干擾；每個人會變的東西（暫存器、stack、資料）都放在自己的區域。如果程式碼會改自己，一個人改了，其他人執行到的就是被改過的程式碼，不能共用。

    **答案**：(a) 9000 KB；(b) 2040 KB；(c) 程式碼執行時不會改變，大家共用才不會互相影響。

</div>

<div class="mcq" data-ans="2" data-qid="u4-1-reent" markdown="1">

**觀念題 10.** 30 個人同時用同一個 reentrant 的程式，程式碼 120 KB、每人自己的資料 40 KB。共用程式碼時，總共要多少記憶體？

1. 4800 KB
2. 1320 KB
3. 1200 KB
4. 160 KB

??? quiz "看解析"
    **B**。程式碼只放一份 120 KB，資料每人一份 $30\times40=1200$ KB，合計 1320 KB。A 是不共用時的 $30\times(120+40)$；C 忘了加程式碼。

</div>

#### real-time system 的三種位址轉換（113 Q5a）

real-time system 最在意的是**時間可以預測**：一定要在期限內做完。

一般的電腦在意**平均**快不快；即時系統（例如煞車、心律調節器）在意的是**最慢的那一次**會不會超過期限。所以位址轉換除了要快，每次花的時間還要**固定、可以事先算出來**。

把邏輯位址轉成實體位址，可以做得很少，也可以做得很多：

<figure class="fig">
<svg viewBox="0 0 360 234" role="img" aria-label="即時系統的三種位址轉換。1 不轉換：CPU 送出 2000 直接到記憶體。2 relocation register：CPU 送出 123，加上 1877 變成 2000。3 完整的 paging：TLB hit 直接到記憶體；miss 要查 page table，page fault 還要讀磁碟。">
<text x="8" y="12" text-anchor="start" dominant-baseline="central" class="sm">1 不轉換：時間固定，最快</text>
<rect class="box" x="8" y="26" width="48" height="28" rx="6"/>
<text x="32" y="40" text-anchor="middle" dominant-baseline="central">CPU</text>
<line class="arw-c" x1="56" y1="40" x2="286" y2="40"/>
<polygon class="ah-c" points="295,40 286,45 286,35"/>
<text x="176" y="30" text-anchor="middle" dominant-baseline="central" class="k">2000</text>
<rect class="box" x="296" y="26" width="56" height="28" rx="6"/>
<text x="324" y="40" text-anchor="middle" dominant-baseline="central">記憶體</text>
<text x="8" y="74" text-anchor="start" dominant-baseline="central" class="sm">2 relocation register：多一次加法，時間固定</text>
<rect class="box" x="8" y="88" width="48" height="28" rx="6"/>
<text x="32" y="102" text-anchor="middle" dominant-baseline="central">CPU</text>
<line class="arw-c" x1="56" y1="102" x2="108" y2="102"/>
<polygon class="ah-c" points="117,102 108,107 108,97"/>
<text x="87" y="92" text-anchor="middle" dominant-baseline="central" class="k">123</text>
<rect class="fk" x="118" y="88" width="80" height="28" rx="6"/>
<text x="158" y="102" text-anchor="middle" dominant-baseline="central" class="k">＋ 1877</text>
<line class="arw-c" x1="198" y1="102" x2="286" y2="102"/>
<polygon class="ah-c" points="295,102 286,107 286,97"/>
<text x="247" y="92" text-anchor="middle" dominant-baseline="central" class="k">2000</text>
<rect class="box" x="296" y="88" width="56" height="28" rx="6"/>
<text x="324" y="102" text-anchor="middle" dominant-baseline="central">記憶體</text>
<text x="8" y="132" text-anchor="start" dominant-baseline="central" class="sm">3 完整的 paging：快慢差很多</text>
<rect class="box" x="8" y="158" width="42" height="28" rx="6"/>
<text x="29" y="172" text-anchor="middle" dominant-baseline="central">CPU</text>
<line class="arw" x1="50" y1="172" x2="56" y2="172"/>
<polygon class="ah" points="63,172 56,175.8 56,168.2"/>
<rect class="box" x="64" y="158" width="42" height="28" rx="6"/>
<text x="85" y="172" text-anchor="middle" dominant-baseline="central">TLB</text>
<line class="arw-a" x1="106" y1="172" x2="121" y2="172"/>
<polygon class="ah-a" points="129,172 121,176.4 121,167.6"/>
<text x="118" y="150" text-anchor="middle" dominant-baseline="central" class="sm tt">miss</text>
<rect class="box" x="130" y="158" width="82" height="28" rx="6"/>
<text x="171" y="172" text-anchor="middle" dominant-baseline="central" class="sm">page table</text>
<line class="arw-a" x1="212" y1="172" x2="225" y2="172"/>
<polygon class="ah-a" points="233,172 225,176.4 225,167.6"/>
<text x="222" y="150" text-anchor="middle" dominant-baseline="central" class="sm tt">fault</text>
<rect class="ft" x="234" y="158" width="38" height="28" rx="6"/>
<text x="253" y="172" text-anchor="middle" dominant-baseline="central">磁碟</text>
<line class="arw-a" x1="272" y1="172" x2="287" y2="172"/>
<polygon class="ah-a" points="295,172 287,176.4 287,167.6"/>
<rect class="box" x="296" y="158" width="56" height="28" rx="6"/>
<text x="324" y="172" text-anchor="middle" dominant-baseline="central">記憶體</text>
<line class="lc" x1="85" y1="186" x2="85" y2="204"/>
<line class="lc" x1="85" y1="204" x2="324" y2="204"/>
<line class="arw-c" x1="324" y1="204" x2="324" y2="196"/>
<polygon class="ah-c" points="324,187 328.9,196 319.1,196"/>
<text x="205" y="220" text-anchor="middle" dominant-baseline="central" class="sm tc">TLB hit：直接到記憶體，很快</text>
</svg>
<figcaption>1、2 每次轉換花的時間都一樣。3 平均很快（大多 TLB hit），但遇到 page fault 要讀磁碟，最慢的那一次慢非常多，即時系統怕的就是這一次。</figcaption>
</figure>

| 轉換方式 | 每次存取多做什麼 | 時間固定嗎 | 保護、彈性 |
|---|---|---|---|
| 不轉換 | 什麼都不做，程式用的就是實體位址 | 固定，最快 | 沒有保護，程式要放在固定的位置 |
| 一個 relocation register | 多一次加法（像 [102 Q5(3)](#ex-102-q5-3) 的 ${123+1877=2000}$） | 固定 | 程式可以放在記憶體的任何地方 |
| 完整的 paging | 查 TLB；miss 就查 page table；page 不在記憶體就 page fault、讀磁碟 | 不固定 | 最有彈性，也有保護 |

paging 的平均時間其實很短，因為大多是 TLB hit；但偶爾一次 page fault 要讀磁碟，花的時間是一般存取的好幾萬倍，即時系統怕的就是這一次。

<div id="ex-113-q5a"></div>

!!! example "113 Q5a（6%）"
    <div class="en-q" markdown="1">

    5\. (a) (6%) Explain the three methods to translate addresses in a real-time system.

    <div class="dim" markdown="1">

    (b) (4%) What is the difference between non-maskable and maskable interrupts?

    </div>

    </div>

    **這題在問什麼**　real-time system（即時系統）裡，把邏輯位址轉成實體位址（translate addresses）的三種方法，每種都要解釋。6 分三種，每種 2 分：名稱、怎麼轉、適不適合即時系統。淡色的 (b) 問 interrupt，在 [5.3](#ex-113-q5b)。

    **怎麼解**　三種照「轉換做得越來越多」排：完全不轉、加一個暫存器、完整的虛擬記憶體。每種寫一句怎麼轉，再寫它對「時間可以預測」的影響。

    **詳解**

    1. **real-addressing mode**：程式直接產生實體位址，不做任何轉換。最快、時間最可預測，但沒有記憶體保護，常見於小型的嵌入式系統。
    2. **relocation register mode**：CPU 有一個 relocation register，實體位址 ＝ relocation register 的值 ＋ 邏輯位址。程式可以載入到記憶體的任何地方，轉換只多一次加法，時間仍然固定。
    3. **full virtual memory**：完整的 paging，用 page table 和 TLB 轉換，彈性最大、也有保護。但 TLB miss、page fault 讓存取時間不固定，對即時系統不利；要用的話，通常把即時工作的 page 鎖在記憶體裡，不讓它們發生 page fault。

<div class="vq mcq" data-ans="2" data-qid="v-113-q5a" markdown="1">

**變化題 113 Q5a.** 同樣是即時系統的三種位址轉換，改成給一個情境，選最適合的方法。

<div class="en-q" markdown="1">

A hard real-time controller must be able to load its program anywhere in memory, and every memory access must take a fixed, predictable amount of time. Which address-translation method fits best?

</div>

1. Real-addressing mode
2. Relocation register mode
3. Full virtual memory

??? quiz "看答案"
    **怎麼解**　兩個條件分開檢查：(1) 程式能放在記憶體的任何地方，需要某種重定位；(2) 每次存取的時間固定，不能有 TLB miss、page fault 這種不確定的延遲。

    **詳解**

    - **real-addressing mode**：程式直接產生實體位址，沒有轉換，只能放在編好的固定位置，不符合 (1)。
    - **relocation register mode**：實體位址 ＝ relocation register ＋ 邏輯位址。載入時設好暫存器，程式就能放在任何地方；每次存取只多一次加法，時間固定。兩個條件都符合。
    - **full virtual memory**：彈性最大，但 TLB miss 要多讀 page table、page fault 要等磁碟，存取時間不固定，不符合 (2)（除非把 page 都鎖在記憶體裡）。

    **答案**：B（Relocation register mode）。

</div>

<div class="mcq" data-ans="2" data-qid="u4-1-rt" markdown="1">

**觀念題 11.** 對 hard real-time system 來說，完整的虛擬記憶體最大的問題是什麼？

1. 平均速度太慢
2. 每次存取花的時間不固定（TLB miss、page fault），沒辦法保證在期限內做完
3. 不安全
4. 不能同時執行多個 process

??? quiz "看解析"
    **B**。real-time 看的是**最壞情況**能不能趕上期限，不是平均。一次 page fault 要讀磁碟，可能多花幾毫秒，所以常改用前兩種方法，或把需要的 page 鎖在記憶體裡。

</div>

#### 一個邏輯位址怎麼轉：數字例子

page 大小 1 KB（1024 bytes），page table：page 0 → frame 5、page 1 → frame 2、page 2 → frame 7、page 3 → frame 1，其他 page 不在記憶體。

**邏輯位址 3085**：

- **page 號碼（3）**：$3085\div1024=3$ 餘 13。
- **offset（13）**：餘數，是 page 裡的第幾個 byte，轉換時不變。
- **查表（frame 1）**：page 3 → frame 1。
- **實體位址（1037）**：$1\times1024+13=1037$。

**邏輯位址 5000**：$5000\div1024=4$ 餘 904，page 4 不在記憶體（valid ＝ 0）→ **page fault**。

page 大小是 2 的次方時，除法就是切位元：1 KB ＝ $2^{10}$，邏輯位址的**低 10 位元**是 offset，上面的位元是 page 號碼。3085 的二進位是 `11 0000001101`：上面的 `11` 是 3，下面 10 位元是 13。

<div class="mcq" data-ans="1" data-qid="u4-1-hex" markdown="1">

**觀念題 12.** page 大小 4 KB，邏輯位址是 0x3A7F（16 進位）。page 號碼和 offset 是？

1. page 3、offset 0xA7F
2. page 0x3A、offset 0x7F
3. page 14、offset 0xA7F
4. page 3、offset 0x7F

??? quiz "看解析"
    **A**。4 KB ＝ $2^{12}$，offset 是低 12 位元，也就是 16 進位的最後 **3 位數** A7F；剩下的 3 是 page 號碼。驗算：${\text{0x3A7F}=14975=3\times4096+2687}$，2687 就是 0xA7F。B 是用 8 位元（256 bytes 的 page）去切的。

</div>

#### page table 太大怎麼辦

[111 Q9](#ex-111-q9) 的 48-bit 位址、4 KB page，一張表有 $2^{36}$ 個 entry，每個 4 bytes 就要 256 GB，根本放不下。三種解法：

- **多層 page table**：把 page 號碼再切成幾段，外層表指向內層表，沒用到的區域不用建內層表（[計結 3.0](arch.html#u3-0) 有兩層的算例）。代價是 TLB miss 時要多查幾次記憶體。
- **hashed page table**：用 page 號碼做雜湊，同一格掛一串，適合 64-bit 的位址空間。
- **inverted page table**：整個系統只有一張表，**每個 frame 一個 entry**，記錄「這個 frame 放的是哪個 process 的哪一頁」，所以要存 ASID。省記憶體，但查表要搜尋，通常搭配雜湊。

<div class="mcq" data-ans="2" data-qid="u4-1-multi" markdown="1">

**觀念題 13.** 多層 page table 為什麼比較省記憶體？

1. 每個 entry 變小了
2. 沒用到的位址範圍，不用建裡面那一層的表
3. 查表比較快
4. 不需要 TLB 了

??? quiz "看解析"
    **B**。單層的表要替**每一頁**都留一個 entry，就算那一大段位址根本沒用到。多層時，外層表的某一格如果整段都沒用到，就不用配置它下面的內層表。代價是 TLB miss 時要多讀幾次記憶體（C 剛好相反）。

</div>

### 4.2 計算模板 {#u4-2}

| 題目 | 公式 | 考過的題目 |
|---|---|---|
| page table 有幾個 entry | $2^{\text{虛擬位址位元}-\text{offset 位元}}$ | [111 Q9](#ex-111-q9) |
| bitmap 大小 | 記憶體 ÷ 配置單位 ＝ 位元數 | [111 Q8](#ex-111-q8) |
| 有 TLB 的有效存取時間 | $h\times t_{\text{TLB hit}}+(1-h)\times t_{\text{miss}}$ | [104 Q7(1)](#ex-104-q7-1)、[102 Q9](#ex-102-q9)、[111 Q6、110 Q3、106 Q3](#ex-111-q6) |
| demand paging 的 EAT | $(1-p)\times t_{\text{mem}}+p\times t_{\text{fault}}$ | [113 Q6b](#ex-113-q6b)、[101 Q3](#ex-101-q3)、[107 Q2](#ex-107-q2)、[100 Q2](#ex-100-q2) |

#### 有 TLB 的有效存取時間

**有 TLB 的 EAT 怎麼算**（單層 page table）：每次都先查 TLB。

- **TLB hit**（機率 $h$）：TLB 時間 ＋ 1 次記憶體（拿資料）。
- **TLB miss**（機率 $1-h$）：TLB 時間 ＋ 1 次記憶體（查 page table）＋ 1 次記憶體（拿資料）。

兩種情況乘上機率相加。$k$ 層 page table 時，miss 要多查 $k$ 次記憶體。題目只問「轉換的開銷」（[111 Q6](#ex-111-q6)）時，就不算拿資料的那一次。

<div class="mcq" data-ans="2" data-qid="u4-2-tlb" markdown="1">

**觀念題 14.** TLB 查詢 10 ns、記憶體存取 100 ns、TLB hit rate 90%，單層 page table。有效存取時間是多少？

1. 110 ns
2. 120 ns
3. 200 ns
4. 111 ns

??? quiz "看解析"
    **B**。hit：$10+100=110$；miss：$10+100+100=210$。$0.9\times110+0.1\times210=99+21=120$ ns。A 是全部 hit 的情況。

</div>

<div id="ex-104-q7-1"></div>

!!! example "104 Q7(1)（3%）"
    <div class="en-q" markdown="1">

    7\. **[Memory: 15%]**

    (1) Let the time to search the TLB and to access memory is 25 ns and 95 ns, respectively. Supposing that the TLB has 80% hit ratio, what is the effective memory-access time? Notice that you have to give the calculation. (3%)

    <div class="dim" markdown="1">

    (2) Please explain both external and internal fragmentation in memory allocation. (4%)

    (3) From the viewpoint of a process, what is thrashing? (2%)

    (4) What is memory-mapped I/O? Why do we need it? (3%)

    (5) Why can virtual memory speed up process creation? (3%)

    </div>

    </div>

    **這題在問什麼**　查 TLB 要 25 ns、存取一次記憶體要 95 ns，TLB 的 hit ratio 是 80%，問有效的記憶體存取時間（effective memory-access time）。題目要求寫出計算過程（Notice that you have to give the calculation），3 分。題目沒說 page table 幾層，照一般的單層算。淡色的小題在別處：(2) 在 [4.5](#ex-104-q7-2)、(3) 在 [4.3](#ex-104-q7-3)、(4) 在 [5.5](#ex-104-q7-4)、(5) 在 [4.3](#ex-104-q7-5)。

    **怎麼解**　照上面的模板，每次都先查 TLB：

    1. hit：查 TLB ＋ 讀資料一次。
    2. miss：查 TLB ＋ 讀 page table 一次 ＋ 讀資料一次。
    3. 兩種時間乘上各自的機率相加。

    **詳解**

    - **hit**（80%）：$25+95=120$ ns。
    - **miss**（20%）：$25+95+95=215$ ns。

    $$\begin{aligned}\text{EAT}&=0.8\times120+0.2\times215\\&=96+43=139\text{ ns}\end{aligned}$$

    有效存取時間是 **139 ns**。

<div class="vq" data-qid="v-104-q7-1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q7(1).** 同樣是 TLB 的有效存取時間，改成比較兩種 TLB 哪一種比較快。

<div class="en-q" markdown="1">

A system uses a single-level page table, and a memory access takes 100 ns. Two TLB designs are proposed:

- Design A: searching the TLB takes 20 ns, and the hit ratio is 80%.
- Design B: searching the TLB takes 30 ns, and the hit ratio is 95%.

Which design gives the smaller effective memory-access time? Show your calculation.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　兩種設計各用同一個模板算：hit 時是查 TLB ＋ 一次記憶體存取；miss 時再多讀一次 page table。

    **詳解**

    **A**：hit ${20+100=120}$ ns，miss ${20+100+100=220}$ ns。

    $$0.8\times120+0.2\times220=96+44=140\text{ ns}$$

    **B**：hit ${30+100=130}$ ns，miss ${30+100+100=230}$ ns。

    $$0.95\times130+0.05\times230=123.5+11.5=135\text{ ns}$$

    B 比較快。B 每次都多花 10 ns 查 TLB，但 miss 的比例從 20% 降到 5%，少讀很多次 page table：平均每次存取花在讀 page table 的時間，A 是 ${0.2\times100=20}$ ns，B 只有 ${0.05\times100=5}$ ns。

    **答案**：A 是 140 ns，B 是 135 ns，B 比較快。

</div>

<div id="ex-102-q9"></div>

!!! example "102 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. **Memory management (total 10%):**

    (1) What is a reentrant code? (2%)

    (2) How does the CPU know whether a page is available or not from the page table? (2%)

    (3) Suppose that it takes 20 nanoseconds to search the TLB (translation look-aside buffer) and 100 nanoseconds to access memory. If we want the effective memory-access time no longer than 122 nanoseconds, what is the hit ratio for the TLB? (6%)

    </div>

    **這題在問什麼**　記憶體管理的三小題：

    - (1) 2 分：什麼是 reentrant code。
    - (2) 2 分：CPU 怎麼從 page table 知道一個 page 能不能用（is available or not），也就是這一頁現在在不在記憶體裡。
    - (3) 6 分：查 TLB 20 ns、存取記憶體 100 ns，希望有效存取時間不超過（no longer than）122 ns，TLB 的 hit ratio 要多少。題目沒說 page table 幾層，照單層算；問的是 hit ratio 至少要多少。

    **怎麼解**

    1. (1) 照 [4.1](#u4-1) 的定義寫：不會修改自己的程式碼，所以可以讓很多 process 共用。
    2. (2) 答 page table 每個 entry 的 valid–invalid bit：說明 1、0 各代表什麼，以及存取到 invalid 的 page 時會怎樣。
    3. (3) 把 hit ratio 設成 $h$，照上面的模板寫出有效存取時間，令它 ≤ 122，解出 $h$。

    **詳解**

    **(1)** reentrant code（pure code）是不會修改自己的程式碼，執行時永遠不變。每個 process 的資料放在自己的暫存器和資料區，所以很多 process 可以同時執行、共用同一份程式碼：各自的 page table 把程式碼的 page 對到同一組 frame。

    **(2)** page table 的每個 entry 有一個 **valid–invalid bit**：

    - valid（1）：這一頁屬於這個 process 的位址空間，而且現在在記憶體裡，entry 裡的 frame 號碼可以用。
    - invalid（0）：這一頁不在這個 process 的位址空間裡，或是合法、但還在磁碟上。

    存取到 invalid 的 page 時，硬體產生 trap（page fault）交給作業系統：位址不合法就終止 process，合法就把這一頁讀進來（[4.0](#u4-0) 的六個步驟）。

    **(3)** hit 時 $20+100=120$ ns，miss 時 $20+100+100=220$ ns：

    $$\begin{aligned}120h+220(1-h)&\le122\\220-100h&\le122\\h&\ge0.98\end{aligned}$$

    TLB 的 hit ratio 至少要 **98%**。

<div class="vq" data-qid="v-102-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q9.** 同樣是 TLB 和有效存取時間，改成已知 hit ratio，反過來求 TLB 最慢可以多慢。

<div class="en-q" markdown="1">

A system uses a single-level page table. A memory access takes 100 ns, and the TLB hit ratio is 96%. What is the longest TLB search time that keeps the effective memory-access time no longer than 130 ns?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　把查 TLB 的時間設成 $t$，照模板寫出有效存取時間，令它 ≤ 130，解出 $t$。

    **詳解**　hit 時 ${t+100}$，miss 時 ${t+200}$：

    $$\begin{aligned}0.96(t+100)+0.04(t+200)&\le130\\t+96+8&\le130\\t&\le26\end{aligned}$$

    查 TLB 最多只能花 **26 ns**。代回去：${0.96\times126+0.04\times226=130}$。每次存取都要先查 TLB，所以 $t$ 是整個加上去的，不是只有 hit 時才算。

    **答案**：TLB 查詢時間最多 26 ns。

</div>

<div id="ex-111-q6"></div>

!!! example "111 Q6（10%）、110 Q3（10%）、106 Q3（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) A computer whose processes have 4096 pages in their address spaces keeps its page tables in memory. The overhead required for reading a word from the page table is 500 nsec. To reduce this overhead, the computer has a TLB, which holds 128 (page, frame) pairs and can do a lookup in 50 nsec. What hit rate is needed to reduce the mean overhead to 100 nsec or less, *assuming that the page table is consulted only if there is a miss*?

    </div>

    <div class="en-q" markdown="1">

    3\. (10%) A computer whose processes have 2048 pages in their address spaces keeps its page tables in memory. The overhead required for reading a word from the page table is 500 nsec. To reduce this overhead, the computer has a TLB, which holds 32 (page, frame) pairs and can do a lookup in 50 nsec. What hit rate is needed to reduce the mean overhead to 150 nsec or less, assuming that TLB is looked up first before the page table is read?

    </div>

    <div class="en-q" markdown="1">

    *INSTRUCTIONS: If any question is unclear or you believe some assumptions need to be made, state your assumptions clearly at the beginning of your answer.*

    3\. (10%) A computer whose processes have 2048 pages in their address spaces keeps its page tables in memory. The overhead required for reading a word from the page table is 600 nsec. To reduce this overhead, the computer has a TLB, which holds 64 (page, frame) pairs and can do a lookup in 100 nsec. What hit rate is needed to reduce the mean overhead to 200 nsec or less?

    </div>

    **這題在問什麼**　三題是同一題換數字，三個框依序是 111 Q6、110 Q3、106 Q3。電腦把 page table 放在記憶體裡，每次位址轉換都要從 page table 讀一個 word，這段時間就是轉換的開銷（overhead）。為了減少開銷，加了一個 TLB，放一些（page, frame）對應，查 TLB 比讀 page table 快。問 TLB 的 hit rate 至少要多少，平均開銷（mean overhead）才會降到某個值以下。

    | | 讀 page table | 查 TLB | 平均開銷要 ≤ | 假設 |
    |---|---|---|---|---|
    | 111 Q6 | 500 ns | 50 ns | 100 ns | miss 時才讀 page table（斜體那句） |
    | 110 Q3 | 500 ns | 50 ns | 150 ns | 先查 TLB，再讀 page table |
    | 106 Q3 | 600 ns | 100 ns | 200 ns | 沒寫，要自己寫出假設（考卷開頭的 INSTRUCTIONS） |

    page 數（4096、2048）和 TLB 放幾組對應（128、32、64）都跟答案無關。題目問的是**位址轉換的開銷**，不包含之後讀資料的那一次記憶體存取。

    **怎麼解**

    1. 每次都先查 TLB。hit 時開銷只有查 TLB 的時間；miss 時查完 TLB 再讀 page table，兩段時間都要算。111、110 的假設說的就是這件事。
    2. 平均開銷 ＝ 查 TLB 的時間 ＋ $(1-h)$ × 讀 page table 的時間，令它 ≤ 目標，解出 $h$。
    3. 106 沒寫假設：先在答案開頭寫出採用的假設，再用同一個方法算。

    **詳解**

    **111 Q6**：

    $$\begin{aligned}50+(1-h)\times500&\le100\\(1-h)\times500&\le50\\1-h&\le0.1\end{aligned}$$

    hit rate 至少 **90%**。

    **110 Q3**：

    $$\begin{aligned}50+(1-h)\times500&\le150\\(1-h)\times500&\le100\\1-h&\le0.2\end{aligned}$$

    hit rate 至少 **80%**。

    **106 Q3**：先寫假設「先查 TLB，miss 時才讀 page table」，跟 110、111 一樣：

    $$\begin{aligned}100+(1-h)\times600&\le200\\(1-h)\times600&\le100\\1-h&\le\frac16\end{aligned}$$

    hit rate 至少 $\frac56$，約 **83.3%**。

    另一種讀法是 TLB 和 page table **同時**查：hit 時開銷 100 ns，miss 時 600 ns（查 TLB 的時間被讀 page table 的時間蓋過去）。這樣是 $100h+600(1-h)\le200$，$500h\ge400$，hit rate 至少 **80%**。106 沒有指定是哪一種，所以答案開頭要寫清楚用的是哪一種。

<div class="vq" data-qid="v-111-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q6.** 同樣是用 TLB 減少讀 page table 的開銷，改成兩種讀法都算：先查 TLB，或兩邊同時查。另外 [4.8 考古變化 5](#q-u4-exam-5) 也改自這題。

<div class="en-q" markdown="1">

A computer keeps its page tables in memory, and reading a page-table entry takes 400 ns. A TLB lookup takes 40 ns. What hit rate is needed to keep the mean address-translation overhead at 100 ns or less

(a) if the TLB is searched first and the page table is read only on a miss?

(b) if the TLB and the page table are searched in parallel, so that a miss costs only the 400 ns page-table read?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　只算位址轉換的開銷，不含之後讀資料的那一次。兩種讀法差在 miss 時要不要把查 TLB 的 40 ns 也算進去。

    **詳解**

    **(a)** 每次都先花 40 ns 查 TLB，miss 時再加 400 ns：

    $$\begin{aligned}40+(1-h)\times400&\le100\\1-h&\le0.15\\h&\ge0.85\end{aligned}$$

    **(b)** hit 時 40 ns，miss 時 400 ns（查 TLB 的時間被讀 page table 的時間蓋過去）：

    $$\begin{aligned}40h+400(1-h)&\le100\\400-360h&\le100\\h&\ge\tfrac56\end{aligned}$$

    (a) 至少 **85%**；(b) 至少 $\frac56$，約 **83.3%**。同時查的話，miss 時不用多付查 TLB 的時間，所以 hit rate 稍低一點也行。題目沒寫是哪一種時，答案開頭要寫清楚用的是哪一種。

    **答案**：(a) 85%；(b) 5/6，約 83.3%。

</div>

#### page table、bitmap 有多大

<div id="ex-111-q9"></div>

!!! example "111 Q9（10%）"
    <div class="en-q" markdown="1">

    9\. (10%) A machine has 48-bit virtual addresses and 32-bit physical addresses. Pages are 4 KB. How many entries are needed for the page table?

    </div>

    **這題在問什麼**　機器的虛擬位址 48 位元、實體位址 32 位元，page 大小 4 KB。問 page table 需要幾個 entry（每個 process 一張單層的 page table）。

    **怎麼解**

    1. page table 用**虛擬**的 page 號碼當索引，每個虛擬 page 一個 entry，所以只看虛擬位址。
    2. 4 KB ＝ $2^{12}$ bytes，offset 佔 12 位元。
    3. page 號碼的位元數 ＝ 48 − 12 ＝ 36，entry 數就是 $2^{36}$。

    **詳解**　page 號碼有 $48-12=36$ 位元，所以需要

    $$\begin{aligned}2^{48}\div2^{12}&=2^{36}\\&=68{,}719{,}476{,}736\end{aligned}$$

    個 entry（大約 687 億個）。32 位元的實體位址決定的是 frame 數（$2^{32}\div2^{12}=2^{20}$ 個），也就是每個 entry 裡的 frame 號碼要 20 位元，不影響 entry 的數目。這麼大的表放不下，實際上要改用多層、hashed 或 inverted page table（[4.1](#u4-1) 最後一段）。

<div class="vq" data-qid="v-111-q9" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q9.** 同樣是算 page table，改成也看實體位址：每個 entry 要幾位元，整張表多大。另外 [4.8 考古變化 3](#q-u4-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A machine has 32-bit virtual addresses and 28-bit physical addresses, and pages are 4 KB. Each page-table entry holds the frame number, a valid bit, a dirty bit and 2 protection bits, rounded up to a whole number of bytes.

(a) How many entries does a single-level page table have?

(b) How many bits does the frame number need, and how many bytes is each entry?

(c) How large is the page table?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. entry 數只看虛擬位址：page 號碼的位元數 ＝ 32 − 12。
    2. frame 號碼只看實體位址：frame 號碼的位元數 ＝ 28 − 12。
    3. entry 的位元加起來，無條件進位成整數個 byte，再乘上 entry 數。

    **詳解**

    **(a)** 4 KB ＝ $2^{12}$ bytes，offset 12 位元，page 號碼 ${32-12=20}$ 位元，共 $2^{20}$ ＝ 1,048,576 個 entry。

    **(b)** 實體記憶體有 ${2^{28}\div2^{12}=2^{16}}$ 個 frame，frame 號碼要 16 位元。加上 valid、dirty 各 1 位元和保護 2 位元，共 ${16+1+1+2=20}$ 位元，進位成 **3 bytes**。

    **(c)** ${2^{20}\times3}$ bytes ＝ **3 MB**，每個 process 一張。

    **答案**：(a) $2^{20}$ ＝ 1,048,576 個；(b) frame 號碼 16 位元，每個 entry 3 bytes；(c) 3 MB。

</div>

<div class="mcq" data-ans="2" data-qid="u4-2-size" markdown="1">

**觀念題 15.** 32-bit 虛擬位址、4 KB page、每個 PTE 4 bytes，每個 process 一張單層 page table。50 個 process 的 page table 總共多大？

1. 4 MB
2. 200 MB
3. 50 MB
4. 2 MB

??? quiz "看解析"
    **B**。一張表有 $2^{32}/2^{12}=2^{20}$ 個 entry，乘 4 bytes 是 4 MB；50 張就是 200 MB，而且大部分 entry 根本沒用到。這就是要用多層 page table 的原因（[4.1](#u4-1)）。

</div>

**bitmap**：記憶體切成固定大小的單位，每個單位用 1 個位元記錄它是空的（0）還是被用了（1）。單位越小越精細，bitmap 就越大。

<div id="ex-111-q8"></div>

!!! example "111 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. (10%) A computer has 8 GB of RAM allocated in units of 4 KB. How many KB are needed if a bit map is used to keep track of free memory?

    </div>

    **這題在問什麼**　電腦有 8 GB 的記憶體，以 4 KB 為單位配置（allocated in units of 4 KB）。如果用 bitmap 記錄哪些單位是空的（keep track of free memory），bitmap 要幾 KB。答案的單位要寫 KB。

    **怎麼解**

    1. 單位數 ＝ 記憶體大小 ÷ 單位大小。
    2. 每個單位 1 個位元，bitmap 的位元數 ＝ 單位數。
    3. 位元 ÷ 8 變成 bytes，再 ÷ 1024 變成 KB。全部寫成 2 的次方最好算。

    **詳解**

    - **單位數**：$8\text{ GB}\div4\text{ KB}=2^{33}\div2^{12}=2^{21}$ 個。
    - **bitmap 大小**：每個單位 1 位元，共 $2^{21}$ 位元 ＝ $2^{18}$ bytes ＝ $2^{8}$ KB。

    答案是 **256 KB**。

<div class="vq" data-qid="v-111-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q8.** 同樣是用 bitmap 記錄空的記憶體，改成不是 2 的次方的大小，再跟串列比較。另外 [4.8 考古變化 4](#q-u4-exam-4) 也改自這題。

<div class="en-q" markdown="1">

A computer has 12 GB of RAM allocated in units of 4 KB.

(a) How many KB are needed if a bitmap is used to keep track of free memory?

(b) Instead of a bitmap, the operating system may keep a linked list of free holes, using 16 bytes per hole. How many holes can there be before the list takes more memory than the bitmap?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 單位數 ＝ 12 GB ÷ 4 KB。12 不是 2 的次方，先把 12 GB 寫成 ${3\times2^{32}}$ bytes 再算。
    2. bitmap 每個單位 1 位元，再換成 bytes、KB。
    3. 串列的大小跟「有幾個洞」成正比，bitmap 的大小固定。

    **詳解**

    **(a)** 單位數：

    $$\frac{12\text{ GB}}{4\text{ KB}}=\frac{3\times2^{32}}{2^{12}}=3\times2^{20}$$

    bitmap 共 ${3\times2^{20}}$ 位元 ＝ ${3\times2^{17}}$ bytes ＝ ${3\times2^{7}}$ KB ＝ **384 KB**。

    **(b)** 384 KB ＝ 393,216 bytes，${393216\div16=24576}$。洞少於 24,576 個時串列比較省，多於這個數就是 bitmap 比較省。bitmap 的大小只跟記憶體大小有關，串列的大小跟碎片的多寡有關。

    **答案**：(a) 384 KB；(b) 24,576 個洞。

</div>

#### page fault rate 要多低

<div id="ex-113-q6b"></div>

!!! example "113 Q6b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    6\. (a) (6%) Given five processes arriving at time 0, processes P1, P2, P3, P4, and P5 have burst times of 10, 1, 2, 1, and 5 and are assigned with priority of 3, 1, 3, 4, and 2, respectively. A smaller priority number indicates a higher priority. Calculate the average waiting time of processes using the round-robin (with quantum = 1), the shortest job first, and the non-preemptive priority scheduling schemes.

    </div>

    (b) (4%) Suppose that the memory access time is 150 nanoseconds and the average page fault time is 60,000 nanoseconds. What is the expected page fault rate to keep the effective access time for demand paging lower than 175 nanoseconds?

    [Note] *You need to list the calculation in your answer; otherwise, no points will be awarded.*

    </div>

    **這題在問什麼**　demand paging 的記憶體存取時間 150 ns，平均處理一次 page fault 要 60,000 ns。要讓有效存取時間（effective access time）低於 175 ns，page fault rate 要多少，也就是 page fault rate 的上限，4 分。最後的 [Note] 說一定要列出計算過程，沒列就不給分。淡色的 (a) 是 CPU 排程，在 [1.2](#ex-113-q6a)。

    **怎麼解**

    1. 設 page fault rate 為 $p$。有效存取時間是兩種情況的加權平均（[4.0](#u4-0)）：沒有 fault（機率 $1-p$）花 150 ns，fault（機率 $p$）花 60,000 ns。
    2. 令這個加權平均 ＜ 175，把 $p$ 解出來。
    3. 答案寫成分數或科學記號，再換成「大約每幾次存取才能有 1 次 page fault」。

    **詳解**

    $$\begin{aligned}(1-p)\times150+p\times60000&<175\\150+59850p&<175\\59850p&<25\\p&<\frac{25}{59850}=\frac1{2394}\end{aligned}$$

    page fault rate 要低於 $\frac1{2394}\approx4.18\times10^{-4}$，也就是大約每 2394 次存取最多只能有 1 次 page fault。

<div class="vq" data-qid="v-113-q6b" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q6b.** 同樣是 demand paging 的有效存取時間，改成已知 page fault rate，算會慢多少。另外 [4.8 考古變化 6](#q-u4-exam-6) 也改自這題。

<div class="en-q" markdown="1">

In a demand-paging system, a memory access takes 150 ns and servicing a page fault takes 6 ms on average. If one access out of every 100,000 causes a page fault, what is the effective access time? By what percentage is the computer slowed down compared with having no page faults?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 單位統一成 ns：6 ms ＝ 6,000,000 ns。
    2. $p=\frac1{100000}$，代入 ${(1-p)\times150+p\times6000000}$。
    3. 跟 150 ns 比，多了幾 %。

    **詳解**

    $$\begin{aligned}\text{EAT}&=150(1-p)+6000000p\\&=150+5999850p\\&=150+59.9985\approx210\text{ ns}\end{aligned}$$

    比 150 ns 多了約 60 ns，${60\div150=40\%}$，慢了 **40%**。每 10 萬次存取才 1 次 page fault 就慢這麼多，因為一次 page fault（6 ms）是一次記憶體存取（150 ns）的 4 萬倍。

    **答案**：約 210 ns，慢了 40%。

</div>

<div id="ex-101-q3"></div>

!!! example "101 Q3（10%）"
    <div class="en-q" markdown="1">

    3\. In virtual-memory management, demand paging plays an important role.

    (a) (2%) Please explain what is demand paging?

    (b) (4%) To support demand paging, what are the two types of hardware will you require? Note that you should give the functionality of each hardware.

    (c) (4%) Suppose that you design demand paging for an operating system. Assume that the memory-access time is 200 nanoseconds and the average page-fault time is 75 microseconds. If you want the effective access time for demand paging no larger than 230 nanoseconds, what will be the expected page-fault rate? You need to give your calculation.

    </div>

    **這題在問什麼**　虛擬記憶體裡 demand paging 的三小題：

    - (a) 2 分：什麼是 demand paging。
    - (b) 4 分：要支援 demand paging，需要哪兩種硬體，而且每種都要寫出功能（give the functionality of each hardware）。
    - (c) 4 分：記憶體存取 200 ns、平均處理一次 page fault 75 μs，希望有效存取時間不超過（no larger than）230 ns，page fault rate 要多少（上限）；要寫計算過程。

    **怎麼解**

    1. (a) 一句話定義：用到才載入；再補上沒用到的 page 不會被讀進來，以及 page fault 怎麼觸發載入。
    2. (b) 恐龍書列的兩種硬體：有 valid–invalid bit 的 page table，和存放不在記憶體裡的 page 的 secondary memory（swap space）。
    3. (c) 單位先統一：75 μs ＝ 75,000 ns。再照 [113 Q6b](#ex-113-q6b) 的方法解不等式。

    **詳解**

    **(a)** demand paging：程式執行時不把整個程式載入記憶體，**用到某個 page 時才把它載入**。存取到不在記憶體的 page 會發生 page fault，作業系統再從磁碟把那一頁讀進來；從來沒用到的 page 就不會被載入。這樣省記憶體，也能執行比實體記憶體還大的程式。

    **(b)** 兩種硬體：

    1. **page table（有 valid–invalid bit）**：每個 entry 用 valid–invalid bit 標出這一頁在不在記憶體。存取到 invalid 的 page 時，硬體產生 page fault 的 trap，交給作業系統。
    2. **secondary memory（swap space）**：存放不在記憶體裡的 page 的高速磁碟（swap device）。page fault 時從這裡把 page 讀進來，被換出去的 page 也寫回這裡。

    **(c)** $75\ \mu\text{s}=75000$ ns，設 page fault rate 為 $p$：

    $$\begin{aligned}(1-p)\times200+p\times75000&\le230\\200+74800p&\le230\\p&\le\frac{30}{74800}=\frac{3}{7480}\end{aligned}$$

    page fault rate 最多 $\frac3{7480}\approx4.0\times10^{-4}$，大約每 2493 次存取最多只能有 1 次 page fault。

<div class="vq" data-qid="v-101-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q3.** 同樣是 demand paging 的有效存取時間，改成已知 page fault rate，反過來求處理一次 page fault 最多能花多久。

<div class="en-q" markdown="1">

In a demand-paging system, the memory-access time is 200 ns, and measurements show that one access out of every 5,000 causes a page fault. What is the longest average page-fault service time that keeps the effective access time no larger than 230 ns? Give your answer in microseconds.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　設處理一次 page fault 要 $T$ ns，$p=\frac1{5000}$。寫出有效存取時間 ≤ 230，解出 $T$，最後換成 μs。

    **詳解**

    $$\begin{aligned}(1-p)\times200+pT&\le230\\200+p(T-200)&\le230\\T-200&\le30\times5000\\T&\le150200\end{aligned}$$

    $T$ 最多 150,200 ns，也就是 **150.2 μs**。實際的磁碟處理一次 page fault 要好幾 ms，比這個慢得多，所以要讓有效存取時間在 230 ns 以內，page fault rate 得比 $\frac1{5000}$ 低很多。

    **答案**：最多 150.2 μs（150,200 ns）。

</div>

<div id="ex-107-q2"></div>

!!! example "107 Q2（15%）"
    <div class="en-q" markdown="1">

    2\. **[Memory Management: 15%]**

    (1) What device deals with address translation? In which case we will not use this device? (3%)

    (2) Please give two benefits of using paging. (4%)

    (3) Does any system use the optimal page replacement method? Why or why not? (2%)

    (4) Let average page-fault time and memory-access time be 70μs and 250ns, respectively. What is the expected page-fault rate if we want to get effective access time smaller than 285ns? List your calculation. (4%)

    (5) What is reentrant code? (2%)

    </div>

    **這題在問什麼**　記憶體管理的五小題，各小題互不相關：

    - (1) 3 分：負責位址轉換的是什麼裝置（device）？什麼情況下不會用到它？
    - (2) 4 分：使用 paging 的兩個好處。
    - (3) 2 分：有沒有系統真的用最佳（optimal，OPT）置換法？為什麼？
    - (4) 4 分：平均處理一次 page fault 70 μs、記憶體存取 250 ns，希望有效存取時間小於 285 ns，page fault rate 要多少（上限）；要列出計算。
    - (5) 2 分：什麼是 reentrant code。

    **怎麼解**

    1. (1) 裝置是 MMU。不用它的情況：位址在 compile time 或 load time 就決定好，程式產生的已經是實體位址（[112 Q6a](#ex-112-q6a)）。
    2. (2) 挑兩個講清楚：沒有外部碎片；程式看到連續的位址空間，實際放在不連續的 frame（因此能共用 page、能做 demand paging）。
    3. (3) 回答「沒有」，理由是它要知道未來；再補一句它拿來做什麼。
    4. (4) 單位統一成 ns（70 μs ＝ 70,000 ns），照 [113 Q6b](#ex-113-q6b) 的方法解不等式。
    5. (5) 照 [4.1](#u4-1) 的定義寫。

    **詳解**

    **(1)** 負責位址轉換的是 **MMU**（memory-management unit），它在執行時把每個邏輯位址轉成實體位址。如果位址在 compile time 或 load time 就繫結好，程式產生的位址已經是實體位址，就不需要 MMU 轉換；例如 real-time system 的 real-addressing mode（[113 Q5a](#ex-113-q5a)）。

    **(2)** 兩個好處：

    1. **沒有外部碎片**：任何空的 frame 都能放任何 page，只要空的 frame 數量夠就放得下，不需要 compaction。
    2. **邏輯和實體位址分開**：程式看到從 0 開始、連續的位址空間，實際上可以放在記憶體裡不連續的 frame。也因此能把共用的程式碼對到同一組 frame（共用 reentrant code），並支援 demand paging。

    **(3)** **沒有**。OPT 要踢「未來最晚才會用到」的 page，可是作業系統不知道程式之後會存取哪些 page，所以做不出來。它拿來當比較的基準：模擬時先記下整個 reference string，算出 OPT 的 page fault 次數，看其他演算法離最好還差多少。

    **(4)** $70\ \mu\text{s}=70000$ ns，設 page fault rate 為 $p$：

    $$\begin{aligned}(1-p)\times250+p\times70000&<285\\250+69750p&<285\\p&<\frac{35}{69750}=\frac{7}{13950}\end{aligned}$$

    page fault rate 要小於 $\frac7{13950}\approx5.0\times10^{-4}$，大約每 1993 次存取最多只能有 1 次 page fault。

    **(5)** reentrant code（pure code）是不會修改自己的程式碼，執行時永遠不變，所以很多 process 可以同時共用同一份（同 [102 Q9](#ex-102-q9) 的 (1)）。

<div class="vq" data-qid="v-107-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q2.** 同樣是 optimal 置換法，改成實際跑一次，跟 LRU 比較。

<div class="en-q" markdown="1">

(a) For the reference string 3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8 and three frames that are initially empty, how many page faults occur with the optimal (OPT) algorithm and with LRU?

(b) Why do real operating systems not use OPT, and what is it used for?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　OPT 要踢的時候往後看，踢「最晚才會再用到」的 page，以後都不會再用到的最優先。LRU 往前看，踢「最久沒用」的 page。

    **詳解**

    **(a) OPT：8 次**。

    1. 3、1、4：3 次 fault，frame 滿了。接著 1 hit。
    2. 5：1 和 4 以後都不會再用到，踢掉其中一個（例如 1）。9：踢 4。2：踢 9。6：踢 2。這 4 次都 fault，記憶體剩下 3、5、6。
    3. 5、3、5：都 hit，因為 OPT 把之後要用的 3、5 留著。
    4. 8：fault，三頁以後都不會再用，踢哪一頁都行。

    共 ${3+4+1=8}$ 次。這個字串有 8 個不同的 page，每個第一次出現一定 fault，所以 8 次已經是最少的可能。

    **LRU：10 次**。前 4 個存取跟 OPT 一樣（3 次 fault）。之後 5 踢 3、9 踢 4、2 踢 1、6 踢 5、5 踢 9、3 踢 2，全部 fault；第二個 5 hit；8 踢 6。共 ${3+6+1=10}$ 次。LRU 在第 5 個存取時踢掉 3、第 8 個存取時踢掉 5，這兩頁後面都還要用，所以比 OPT 多了 2 次。

    **(b)** 作業系統不知道程式之後會存取哪些 page，做不出 OPT。它拿來當基準：先記下整個 reference string，算出 OPT 的次數（最少的可能），用來評估其他演算法離最好還差多少。

    **答案**：(a) OPT 8 次、LRU 10 次；(b) 要知道未來的存取順序，做不出來，只拿來當比較的基準。

</div>

<div id="ex-100-q2"></div>

!!! example "100 Q2（15%）"
    <div class="en-q" markdown="1">

    **[Virtual-Memory Management 15%]**

    2\. Assume we have a demand-paged memory. The page table is held in registers. It takes 8 milliseconds to service a page fault if an empty page is available or the replaced page is not modified, and 20 milliseconds if the replaced page is modified. Memory access time is 100 nanoseconds. Assume that the page to be replaced is modified 70 percent of the time. What is the maximum acceptable page-fault rate for an effective access time of no more than 200 nanoseconds?

    </div>

    **這題在問什麼**　demand paging 的記憶體，page table 放在暫存器裡（查 page table 不用多花一次記憶體存取）。處理一次 page fault 的時間有兩種：有空的 frame、或要踢掉的 page 沒被改過時，是 8 ms；要踢掉的 page 被改過（要先寫回磁碟）時，是 20 ms。記憶體存取 100 ns，要踢掉的 page 有 70% 的機率被改過。問有效存取時間不超過 200 ns 時，最大可接受的 page fault rate（maximum acceptable page-fault rate），15 分。

    **怎麼解**

    1. 先算**平均**處理一次 page fault 的時間：兩種情況各乘上機率再相加（30% 是 8 ms、70% 是 20 ms）。這就是 [4.3](#u4-3) dirty bit 的用處：沒改過的 page 不用寫回，比較快。
    2. 單位統一成 ns：1 ms ＝ $10^6$ ns。
    3. 代入 EAT ＝ $(1-p)\times100+p\times$ 平均 page fault 時間，令它 ≤ 200，解出 $p$。

    **詳解**

    **平均 page fault 時間**（單位 ms）：

    $$0.3\times8+0.7\times20=2.4+14=16.4$$

    16.4 ms 也就是 $16{,}400{,}000$ ns。

    **解不等式**：

    $$\begin{aligned}(1-p)\times100+16400000p&\le200\\100+16399900p&\le200\\p&\le\frac{100}{16399900}\end{aligned}$$

    $\frac{100}{16399900}=\frac1{163999}\approx6.1\times10^{-6}$，這就是最大可接受的 page fault rate：大約每 16 萬 4 千次存取，最多只能有 1 次 page fault。

<div class="vq" data-qid="v-100-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q2.** 同樣是 page 有沒有被改過、處理時間不同，改成已知 page fault rate，求被改過的比例最多多少。

<div class="en-q" markdown="1">

Assume a demand-paged memory whose page table is held in registers, and a memory access takes 100 ns. Servicing a page fault takes 6 milliseconds if the replaced page is not modified, and 14 milliseconds if it is modified. The page-fault rate is one in every 100,000 accesses. To keep the effective access time no more than 200 ns, what is the largest acceptable fraction of replaced pages that are modified?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 設被改過的比例是 $x$，平均處理一次 page fault 要 ${6(1-x)+14x=6+8x}$ ms。
    2. 先從有效存取時間 ≤ 200 ns 求出平均處理時間 $T$ 的上限，再解 $x$。

    **詳解**　$p=\frac1{100000}$：

    $$\begin{aligned}(1-p)\times100+pT&\le200\\100+p(T-100)&\le200\\T-100&\le\frac{100}{p}=10^7\\T&\le10000100\text{ ns}\end{aligned}$$

    $T$ 最多約 10 ms（精確是 10.0001 ms）。代入 ${6+8x\le10.0001}$，得 ${x\le0.5000125}$，被改過的 page 最多約佔 **50%**。超過一半的 victim 是 dirty，多出來的寫回時間就會讓有效存取時間超過 200 ns。

    **答案**：最多約 50%（精確是 0.5000125）。

</div>

### 4.3 置換與 thrashing {#u4-3}

| 觀念 | 考過的題目 |
|---|---|
| dirty bit | [115 Q1b](#ex-115-q1b) 填空 |
| thrashing | [113 Q8e](#ex-113-q8e) 填空；[104 Q7(3)](#ex-104-q7-3) 問答 |
| working-set model | [112 Q6b](#ex-112-q6b) |
| copy-on-write | [115 Q3b](#ex-115-q3b)；[104 Q7(5)](#ex-104-q7-5) |

#### dirty bit：被踢的 page 要不要寫回（115 Q1b）

每個 page 有一個 **dirty bit**（也叫 modify bit），這個 page 被**寫入**時，硬體把它設成 1。要把它踢出去時：

- dirty ＝ 0：磁碟上的副本還是最新的，直接丟掉，把新的 page 讀進來就好（一次磁碟 I/O）。
- dirty ＝ 1：要先寫回磁碟，再讀新的 page（兩次磁碟 I/O）。

所以挑 victim 時，同樣條件下踢沒改過的比較省（clock 的改良版就這樣做，見[猜題](#u4-bank)）。

<div id="ex-115-q1b"></div>

!!! example "115 Q1b（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (b) The modify bit (also called \_\_\_\_\_\_ bit) is set when page content is changed.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(b) 說：page 的內容被改過時（when page content is changed），modify bit 會被設成 1（is set）；它也叫做 ＿＿ bit，問它的另一個名字。

    **怎麼解**　上面剛講過：page 被寫入時硬體設成 1 的位元，叫 modify bit，也叫 dirty bit。page 被改過、跟磁碟上的副本不一樣了，就說它「髒了」（dirty）。

    **詳解**　答案是 **dirty**。被選為 victim 的 page，dirty bit 是 1 才要先寫回磁碟；是 0 的話，磁碟上的副本還是最新的，直接蓋掉就好。

<div class="vq" data-qid="v-115-q1b" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1b.** 同樣是 modify（dirty）bit，改算有沒有這個位元，處理一次 page fault 平均差多少時間。

<div class="en-q" markdown="1">

Assume there is never a free frame, so every page fault must replace a victim page. Reading a page in from disk takes 8 ms, and writing a modified victim back to disk takes another 8 ms. The victim page has been modified 40% of the time.

(a) What is the average page-fault service time if the hardware provides a modify (dirty) bit?

(b) What is it if there is no such bit, so every victim must be written back?

(c) How many page transfers does a page fault need when the victim's dirty bit is 0, and when it is 1?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　有 dirty bit：只有被改過的 victim 才要寫回。沒有 dirty bit：作業系統不知道哪些被改過，只好每次都寫回。

    **詳解**

    **(a)** 60% 只要讀進來（8 ms），40% 要先寫回再讀進來（16 ms）：

    $$0.6\times8+0.4\times16=4.8+6.4=11.2\text{ ms}$$

    **(b)** 每次都是 16 ms。有 dirty bit 讓平均時間從 16 ms 降到 11.2 ms，省了 30%。

    **(c)** dirty bit 是 0：1 次（只讀進新的 page；磁碟上 victim 的副本還是最新的，直接蓋掉 frame 就好）。dirty bit 是 1：2 次（先寫出 victim，再讀進新的 page）。

    **答案**：(a) 11.2 ms；(b) 16 ms；(c) 0 時 1 次，1 時 2 次。

</div>

<div class="mcq" data-ans="2" data-qid="u4-3-dirty" markdown="1">

**觀念題 16.** page fault 時要踢掉的 page，dirty bit 是 1。跟 dirty bit 是 0 比起來，這次 page fault 大約要花多少時間？

1. 一樣
2. 大約兩倍：要先寫回磁碟，再讀新的 page
3. 一半
4. 不用讀磁碟

??? quiz "看解析"
    **B**。處理 page fault 的時間幾乎都花在磁碟 I/O。dirty ＝ 1 時多一次寫回，I/O 從一次變兩次。[4.2 的 100 Q2](#ex-100-q2) 和 [4.7](#u4-drill) 的一題，都是照「改過的比例」算平均的 page fault 時間。

</div>

#### thrashing 和 working-set model（113 Q8e、104 Q7(3)、112 Q6b）

**thrashing**：process 花在 paging 的時間比執行還多。[4.0](#u4-0) 講過怎麼發生：每個 process 分到的 frame 比它「正在用的 page」少，剛踢掉的 page 馬上又要用。

<div id="ex-113-q8e"></div>

!!! example "113 Q8e（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (e) \_\_\_\_\_\_ means that a process is spending more time paging than executing.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(e) 說：＿＿ 的意思是一個 process 花在 paging（換頁）的時間比執行的時間還多，問這個現象叫什麼。

    **怎麼解**　這句就是恐龍書對 thrashing 的定義：A process is thrashing if it is spending more time paging than executing.

    **詳解**　答案是 **thrashing**。process 分到的 frame 比它正在用的 page 少，剛踢掉的 page 馬上又要用，於是一直 page fault、一直等磁碟（[4.0](#u4-0) 的圖）。

<div class="vq mcq" data-ans="3" data-qid="v-113-q8e" markdown="1">

**變化題 113 Q8e.** 同樣是 thrashing，改成從系統的數字判斷有沒有發生。

<div class="en-q" markdown="1">

Which observation most strongly suggests that a system is thrashing?

</div>

1. CPU utilization 95%, paging disk 5% busy
2. CPU utilization 15%, paging disk 5% busy
3. CPU utilization 15%, paging disk 98% busy
4. CPU utilization 60%, paging disk 30% busy

??? quiz "看答案"
    **怎麼解**　thrashing 是 process 大部分時間都在等換頁：CPU 沒事做（使用率低），負責換頁的磁碟卻忙不過來。

    **詳解**

    - A：CPU 很忙、換頁很少，運作正常。
    - B：CPU 和磁碟都閒著，代表工作不夠多，可以再提高 multiprogramming 的程度。
    - C：CPU 只有 15%，換頁的磁碟卻 98% 在忙，大家都在等 page fault 處理完，這就是 thrashing。這時如果作業系統看到 CPU 使用率低就再加入 process，只會更糟；應該減少 process（暫停一些）。
    - D：兩個都在合理的範圍。

    **答案**：C（CPU 15%、paging disk 98%）。

</div>

<div id="ex-104-q7-3"></div>

!!! example "104 Q7(3)（2%）"
    <div class="en-q" markdown="1">

    7\. **[Memory: 15%]**

    <div class="dim" markdown="1">

    (1) Let the time to search the TLB and to access memory is 25 ns and 95 ns, respectively. Supposing that the TLB has 80% hit ratio, what is the effective memory-access time? Notice that you have to give the calculation. (3%)

    (2) Please explain both external and internal fragmentation in memory allocation. (4%)

    </div>

    (3) From the viewpoint of a process, what is thrashing? (2%)

    <div class="dim" markdown="1">

    (4) What is memory-mapped I/O? Why do we need it? (3%)

    (5) Why can virtual memory speed up process creation? (3%)

    </div>

    </div>

    **這題在問什麼**　從一個 process 的角度（from the viewpoint of a process）來看，什麼是 thrashing，2 分。重點是這個 process 自己發生了什麼事，不是整個系統的 CPU 使用率。淡色的小題在別處：(1) 在 [4.2](#ex-104-q7-1)、(2) 在 [4.5](#ex-104-q7-2)、(4) 在 [5.5](#ex-104-q7-4)、(5) 在 [4.3](#ex-104-q7-5)。

    **怎麼解**　先寫定義（上一題的那句），再寫原因：它分到的 frame 放不下它正在用的 page。

    **詳解**　對一個 process 來說，thrashing 是它**花在 paging 的時間比執行還多**。它分到的 frame 比目前正在使用的 page（它的 locality、working set）還少，所以每次 page fault 換進一頁，就得踢掉一頁等一下又要用的 page，接著又 page fault。結果它大部分時間都在等磁碟，幾乎沒有進度。

<div class="vq" data-qid="v-104-q7-3" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q7(3).** 同樣是從一個 process 的角度看 thrashing，改用一串實際的存取算 page fault。

<div class="en-q" markdown="1">

A process repeatedly loops over five pages: 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, … (100 references in total). It uses LRU replacement, and its frames are initially empty.

(a) How many page faults occur if the process has 4 frames?

(b) How many occur if it has 5 frames?

(c) Use the results to explain thrashing from the point of view of the process.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　用 LRU 跑前幾輪，看看每次要用的 page 是不是剛好被踢掉了。

    **詳解**

    **(a) 100 次**。4 個 frame 放了 1、2、3、4，要用 5 時踢掉最久沒用的 1；接著要用 1，它剛被踢掉，fault，踢 2；接著要用 2，又剛被踢掉……每次踢掉的都是下一個馬上要用的 page，100 次存取全部 fault。

    **(b) 5 次**。5 個 page 都放得下，只有第一輪各 fault 一次，之後全部 hit。

    **(c)** 這個 process 正在用的 page（它的 locality、working set）有 5 頁。只給 4 個 frame 時，它每次存取都要等磁碟，幾乎沒有進度，這就是 thrashing：花在換頁的時間比執行還多。只差 1 個 frame，page fault 就從 5 次變成 100 次，所以要給 process 放得下它 working set 的 frame。

    **答案**：(a) 100 次；(b) 5 次；(c) frame 比正在用的 page 少，每次存取都 fault，時間都花在換頁。

</div>

**working set** 就是「正在用的 page」的估計：最近 $\Delta$ 次存取用到的 page 集合。例如 $\Delta=4$，最近四次存取是 3, 4, 4, 3，working set 就是 {3, 4}，大小 2。$\Delta$ 太小抓不到整段 locality，太大會把好幾段 locality 都算進去。

<div id="ex-112-q6b"></div>

!!! example "112 Q6b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    6\. (a) (6%) What is the difference of the binding of instructions and data to memory addresses in compile time, load time, and execution time?

    </div>

    (b) (4%) How to solve the thrashing problem by using the working-set model?

    </div>

    **這題在問什麼**　怎麼用 working-set model 解決 thrashing（How to solve the thrashing problem），4 分。要寫出 working set 是什麼、作業系統拿它判斷什麼、判斷之後怎麼處理。淡色的 (a) 問位址繫結，在 [4.1](#ex-112-q6a)。

    **怎麼解**

    1. 定義 working set：最近 $\Delta$ 次存取用到的 page 集合，大小記作 $WSS_i$。
    2. 把所有 process 的需求加起來 $D=\sum WSS_i$，跟可用的 frame 數 $m$ 比。
    3. $D>m$ 就暫停某個 process，把它的 frame 分給別人；$D$ 夠小時再讓新的 process 進來。

    **詳解**

    1. **working set**：選一個 working-set window $\Delta$（最近 $\Delta$ 次存取）。process $i$ 在這段時間用到的 page 集合就是它的 working set，大小 $WSS_i$，代表它現在需要幾個 frame。作業系統持續觀察每個 process 的 working set，給它足夠放下 working set 的 frame。
    2. **總需求**：$D=\sum WSS_i$。
    3. **$D>m$（可用的 frame 數）**：frame 不夠所有人用，就會 thrashing。作業系統**暫停（swap out）某個 process**，把它的 frame 分給其他 process，之後再讓它回來。
    4. **$D$ 比 $m$ 小很多**：還有多的 frame，可以再載入新的 process。

    這樣既能避免 thrashing，又能讓 multiprogramming 的程度盡量高。

<div class="vq" data-qid="v-112-q6b" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q6b.** 同樣是 working-set model，改成實際從 reference string 算出 working set，再判斷要不要暫停 process。

<div class="en-q" markdown="1">

(a) A process makes the page references 2, 3, 2, 1, 3, 2, 5, 6, 5, 6, 6, 5, 7, 7, 7 (the first reference is at time t = 1), and the working-set window is Δ = 5, that is, the five most recent references, including the current one. What is its working set at t = 6, at t = 12, and at t = 15?

(b) Three processes currently have working-set sizes 4, 5 and 3, and 10 frames are available to them. What should the operating system do?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 時間 t 的 working set ＝ 第 t − 4 到第 t 次存取用到的 page，重複的只算一次。
    2. 把每個 process 的 WSS 加起來得到 $D$，跟可用的 frame 數 $m$ 比。

    **詳解**

    **(a)**

    - t ＝ 6：第 2～6 次是 3、2、1、3、2，working set 是 $\{1,2,3\}$，大小 3。
    - t ＝ 12：第 8～12 次是 6、5、6、6、5，working set 是 $\{5,6\}$，大小 2。
    - t ＝ 15：第 11～15 次是 6、5、7、7、7，working set 是 $\{5,6,7\}$，大小 3。

    程式從使用 1、2、3 這一區，換到使用 5、6、7 這一區（locality 改變了），working set 也跟著變。

    **(b)** ${D=4+5+3=12}$，大於 ${m=10}$，frame 不夠放所有人的 working set，繼續跑下去會 thrashing。作業系統應該暫停（swap out）一個 process，把它的 frame 分給其他人。暫停任何一個，剩下的總和（9、8 或 7）都 ≤ 10；實際上通常挑優先權最低的。等之後 frame 夠了再讓它回來。

    **答案**：(a) t ＝ 6 是 $\{1,2,3\}$，t ＝ 12 是 $\{5,6\}$，t ＝ 15 是 $\{5,6,7\}$；(b) $D=12>10$，暫停一個 process，把它的 frame 分給其他人。

</div>

<div class="mcq" data-ans="1" data-qid="u4-3-ws" markdown="1">

**觀念題 17.** $\Delta=4$。一個 process 的存取依序是 1, 2, 3, 2, 4, 4, 2（最右邊是最新的）。現在它的 working set 是？

1. {2, 4}
2. {1, 2, 3, 4}
3. {4}
4. {2, 3, 4}

??? quiz "看解析"
    **A**。只看最近 4 次：2, 4, 4, 2，用到的 page 是 2 和 4。B 把全部的存取都算進去了；D 多看了一次（最近 5 次才有 3）。

</div>

#### copy-on-write：fork 時先共用，寫的時候才複製（115 Q3b、104 Q7(5)）

`fork()` 要給子行程一份跟父行程一樣的位址空間。直接把每一頁都複製一份很浪費，因為子行程常常馬上呼叫 `exec()`，複製來的東西立刻被丟掉。copy-on-write 的做法：

1. `fork()` 時只複製 page table，父子的 page 都指向**同一組 frame**，並把這些 page 標成唯讀、copy-on-write。
2. 任何一方要**寫入**某一頁時，因為是唯讀，會 trap 給作業系統。
3. 作業系統這時才複製那一頁，讓寫的那一方指到新的副本、可以寫；另一方還是用原本那頁。

沒被寫的 page（例如程式碼）就一直共用，不會被複製。

<div id="ex-115-q3b"></div>

!!! example "115 Q3b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    3\. (a) (6%) Please give three common ways to handle a deadlock problem in operating systems.

    </div>

    (b) (4%) Explain copy-on-write from the perspective of memory management.

    </div>

    **這題在問什麼**　從記憶體管理的角度（from the perspective of memory management）解釋 copy-on-write，4 分。要寫它用在哪裡（`fork()`）、怎麼運作、省下了什麼。淡色的 (a) 問處理死結的三種方法，在 [3.1](#ex-115-q3a)。

    **怎麼解**　照上面的三個步驟寫：`fork()` 時共用、標成唯讀；有人寫入就 trap；作業系統這時才複製那一頁。最後補一句好處。

    **詳解**　copy-on-write 用在 `fork()` 建立子行程的時候：

    1. `fork()` 時不複製父行程的 page，只複製 page table，讓父子的 page 都對到**同一組 frame**，並把這些 page 標成唯讀、copy-on-write。
    2. 父或子任何一方**寫入**某一頁時，因為是唯讀，會 trap 給作業系統。
    3. 作業系統這時才複製那一頁，讓寫入的那一方指到新的副本、可以寫；另一方繼續用原本那一頁。

    只有被寫到的 page 才會被複製，沒被寫的（例如程式碼）一直共用。所以 `fork()` 很快、也省記憶體；子行程如果馬上呼叫 `exec()`，幾乎不用複製任何 page。

<div class="vq" data-qid="v-115-q3b" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q3b.** 同樣是 copy-on-write，改算 `fork()` 之後實際複製了幾頁。

<div class="en-q" markdown="1">

A parent process has 200 pages: 40 pages of code and 160 pages of data and stack. It calls `fork()`. Before the child calls `exec()`, the child writes to 10 different data pages, and the parent writes to 6 other data pages that the child has not touched. How many pages are copied in total

(a) if `fork()` copies the whole address space?

(b) if copy-on-write is used?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　不用 copy-on-write：`fork()` 當下就把 200 頁全部複製。用 copy-on-write：`fork()` 時只複製 page table，之後誰寫到一個還在共用的 page，才複製那一頁。

    **詳解**

    **(a) 200 頁**，`fork()` 當下全部複製。子行程接著 `exec()` 換成新程式，這些複製的頁馬上被丟掉，等於白做。

    **(b) 16 頁**。子行程寫的 10 頁都還在共用，各複製一次；父行程寫的另外 6 頁也都還在共用，各複製一次。40 頁程式碼和沒被寫到的資料頁一直共用，不用複製。子行程 `exec()` 之後換成新程式，就不再共用父行程的任何一頁。

    **答案**：(a) 200 頁；(b) 16 頁。

</div>

<div id="ex-104-q7-5"></div>

!!! example "104 Q7(5)（3%）"
    <div class="en-q" markdown="1">

    7\. **[Memory: 15%]**

    <div class="dim" markdown="1">

    (1) Let the time to search the TLB and to access memory is 25 ns and 95 ns, respectively. Supposing that the TLB has 80% hit ratio, what is the effective memory-access time? Notice that you have to give the calculation. (3%)

    (2) Please explain both external and internal fragmentation in memory allocation. (4%)

    (3) From the viewpoint of a process, what is thrashing? (2%)

    (4) What is memory-mapped I/O? Why do we need it? (3%)

    </div>

    (5) Why can virtual memory speed up process creation? (3%)

    </div>

    **這題在問什麼**　為什麼虛擬記憶體可以讓建立 process（process creation）變快，3 分。要說出虛擬記憶體提供的機制，以及它們省掉了建立 process 時的哪些工作。淡色的小題在別處：(1) 在 [4.2](#ex-104-q7-1)、(2) 在 [4.5](#ex-104-q7-2)、(3) 在 [4.3](#ex-104-q7-3)、(4) 在 [5.5](#ex-104-q7-4)。

    **怎麼解**　建立 process 最花時間的是準備它的記憶體：把程式載入，或是 `fork()` 時複製父行程的位址空間。虛擬記憶體讓這兩件事都可以延後、只做需要的部分：

    1. demand paging：不用先把整個程式載入。
    2. copy-on-write：`fork()` 不用複製整個位址空間。

    **詳解**

    1. **demand paging**：新的 process 不用先把整個程式讀進記憶體，只要建好 page table（所有 page 先標成 invalid）就能開始執行；用到哪一頁，才發生 page fault、讀進那一頁（[4.0](#u4-0)）。從來沒用到的部分（例如處理錯誤的程式碼）就不會被讀進來。
    2. **copy-on-write**：`fork()` 時父子共用同一組 frame，只有被寫入的 page 才複製（上面的 115 Q3b）。子行程如果馬上 `exec()`，幾乎不用複製任何 page。

    兩者都把「載入、複製」延後到真的需要時才做，沒用到的部分就完全省掉，所以建立 process 比較快。

<div class="vq" data-qid="v-104-q7-5" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q7(5).** 同樣是虛擬記憶體讓建立 process 變快，改算 demand paging 省下多少載入時間。

<div class="en-q" markdown="1">

A program's executable file occupies 2,000 pages, but a typical run touches only 300 distinct pages. Reading one page from disk takes 5 ms; ignore all other costs.

(a) If the whole program must be loaded before the process starts, how long does it take before the first instruction can execute?

(b) With pure demand paging, how many pages must be read before the first instruction completes? (Assume that the instruction and its operands lie in one page.) How much disk-reading time does the whole run need?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　不用 demand paging：先把 2,000 頁全部讀進來才能開始。pure demand paging：一開始一頁都沒有，用到哪一頁才讀哪一頁，從來沒用到的頁永遠不讀。

    **詳解**

    **(a)** ${2000\times5=10000}$ ms，也就是 **10 秒**，等完才能執行第一條指令。

    **(b)** 開始時記憶體裡沒有這個 process 的任何一頁，第一條指令就 page fault，讀進 **1 頁**（5 ms）之後就能執行。整次執行只讀用到的 300 頁：${300\times5=1500}$ ms，也就是 **1.5 秒**，而且分散在執行的過程中。剩下的 1,700 頁（例如處理錯誤的程式碼）從頭到尾都沒讀。

    **答案**：(a) 10 秒；(b) 讀 1 頁（5 ms）就能開始，整次執行共 1.5 秒。

</div>

<div class="mcq" data-ans="2" data-qid="u4-3-cow" markdown="1">

**觀念題 18.** 用 copy-on-write 時，子行程 `fork()` 之後馬上呼叫 `exec()`，大概會複製多少個 page？

1. 父行程的全部 page
2. 幾乎沒有：`exec()` 會換掉整個位址空間，只有在那之前被寫到的少數幾頁（例如 stack）才會被複製
3. 只複製程式碼
4. 只複製 heap

??? quiz "看解析"
    **B**。copy-on-write 只在「寫」的時候複製。子行程很快就 `exec()`，換成新程式的位址空間，原本共用的 page 根本沒被寫過。這正是 [115 Q3b](#ex-115-q3b) 說的「省下複製整個位址空間的時間和記憶體」。

</div>

#### LRU 太貴：用 reference bit 近似（second-chance／clock）

真正的 LRU 每次存取都要更新順序，硬體負擔太大。常見的近似做法：每個 frame 一個 **reference bit**，被存取就設成 1。frame 排成一圈，指標像時鐘的指針：

- 指到的 page bit ＝ 1：給它**第二次機會**，bit 清成 0，指標往下走。
- 指到的 page bit ＝ 0：踢掉它，新的 page 放進來（bit 設 1），指標往下走一格。

3 個 frame，存取 1, 2, 3, 4, 2, 5, 2（括號裡是 reference bit）：

| 存取 | frame 0 | frame 1 | frame 2 | 結果 | 說明 |
|---|---|---|---|---|---|
| 1, 2, 3 | 1 (1) | 2 (1) | 3 (1) | F F F | 依序放進空的 frame，指標回到 frame 0 |
| 4 | 4 (1) | 2 (0) | 3 (0) | F | 三個 bit 都是 1，繞一圈全清成 0，回到 frame 0 踢掉 1 |
| 2 | 4 (1) | 2 (1) | 3 (0) | hit | 2 的 bit 設回 1 |
| 5 | 4 (1) | 2 (0) | 5 (1) | F | 指標在 frame 1：2 的 bit 是 1，清掉、放過它；frame 2 的 3 是 0，踢掉 |
| 2 | 4 (1) | 2 (1) | 5 (1) | hit | 2 剛剛被放過，所以 hit |

共 **5 次** fault。FIFO 在存取 5 時會踢掉最早進來的 2，最後的 2 就 fault，共 6 次；這裡 clock 跟 LRU 一樣是 5 次。**所有 bit 都是 1 時，clock 就退化成 FIFO**。

#### 每個 process 分幾個 frame

- **平均分配**：$m$ 個 frame、$n$ 個 process，每個分 $m/n$。
- **按大小比例分配（proportional）**：process $i$ 大小 $s_i$、總和 $S$，分到 $\frac{s_i}{S}\times m$。例：64 個 frame，兩個 process 大小 20 和 140 page：$\frac{20}{160}\times64=8$、$\frac{140}{160}\times64=56$。
- **global replacement**：要踢 page 時，可以從**所有** process 的 frame 挑（整體效率較好，但一個 process 的 fault 次數會受別人影響）。**local replacement**：只能從**自己的** frame 挑。

### 4.4 程式寫法與 page fault：二維陣列、次數的上下界 {#u4-pf}

103、110 年各考一題「初始化二維陣列會發生幾次 page fault」（10%，[103 Q2](#ex-103-q2)、[110 Q5](#ex-110-q5)），兩題幾乎一樣，只換了數字和存放方式。103、106 年也各考一題 page fault 次數的上下界（10%，[103 Q3、106 Q2](#ex-103-q3)）。

#### 陣列在記憶體裡是一長條

記憶體是一維的，二維陣列要排成一長條，有兩種排法：

| 排法 | 順序 | 誰在用 |
|---|---|---|
| row-major（列優先） | 一列接一列：A[0][0], A[0][1], …, A[0][n−1], A[1][0], … | C 語言 |
| column-major（行優先） | 一行接一行：A[0][0], A[1][0], …, A[n−1][0], A[0][1], … | Fortran；題目會指定 |

$n\times n$ 的陣列裡，A[i][j] 是第幾個元素（從 0 數）：row-major 是 $i\times n+j$，column-major 是 $j\times n+i$。

#### 迴圈順序要跟著排法走

像書架上的書一排一排放好：照順序一本一本拿，一排拿完才走到下一排；如果每次都換一排只拿一本，每拿一本都要走一趟。

- **順序一致**（row-major 用「i 在外、j 在內」；column-major 用「j 在外、i 在內」）：連續存取，一頁的元素全部用完才換下一頁 → **page fault 次數 ＝ 陣列佔幾頁**。
- **順序相反**：每次存取都跳到另一頁。內層迴圈一圈會碰到很多頁，frame 卻只有幾個，回到同一頁時它早就被換掉 → **每一次存取都 page fault**。

<div class="mcq" data-qid="u4-pf-1" data-ans="1" markdown="1">

**觀念題 19.** C 語言的 `int a[100][100]`（row-major），要把整個陣列設成 0，哪一種迴圈順序 page fault 最少？

1. `for (i…) for (j…) a[i][j] = 0;`
2. `for (j…) for (i…) a[i][j] = 0;`
3. 兩種一樣
4. 看用哪一種置換演算法

??? quiz "看解析"
    **A**。C 是 row-major，同一列的元素連在一起。i 在外、j 在內，就是一列一列照記憶體的順序存取，一頁用完才換下一頁。B 每次都跳一整列，容易每次都 fault。

</div>

#### 解題步驟

1. **一頁放幾個元素** ＝ page 大小 ÷ 元素大小；**陣列佔幾頁** ＝ 元素總數 ÷ 一頁放幾個。
2. **程式在 page 0，不會被換掉**：每個指令都要從 page 0 讀，用 LRU 時它永遠是最近用過的。所以三個 frame 裡，陣列只能用 **2 個**。
3. **陣列從頁的開頭開始**：A[0][0] 的位置剛好是 page 大小的倍數（例如 200），所以每一頁剛好裝滿一段，不會有半頁。
4. **判斷迴圈順序**：一致 → 答案 ＝ 陣列頁數；相反 → 看內層迴圈一圈碰到幾頁，比可用的 frame 多，就是每次都 fault，答案 ＝ 元素總數。

<div class="mcq" data-qid="u4-pf-3" data-ans="2" markdown="1">

**觀念題 20.** 這類題目中，程式所在的 page 0 為什麼不會被 LRU 換掉？

1. 作業系統規定程式的 page 不能換
2. 每個指令都要從 page 0 讀，它永遠是最近用過的
3. page 0 是唯讀的
4. page 0 在 TLB 裡

??? quiz "看解析"
    **B**。LRU 換掉「最久沒用」的 page。每執行一個指令都要讀 page 0，所以它永遠是「剛剛用過」，輪不到它。結果就是陣列只能用剩下的 frame。

</div>

<div id="ex-103-q2"></div>

!!! example "103 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Consider the two-dimensional array A:

    ```java
    double A[][] = new double[200][200];
    ```

    where each double occupies 8 bytes and A[0][0] is at location 200, in a paged system with pages of size 200 bytes. A small process is in page 0 (locations 0 to 199) for manipulating the matrix; thus, every instruction fetch will be from page 0. For three page frames, how many page faults are generated by the following array initialization loops, using LRU replacement and assuming (1) page frame 0 has the process in it, (2) the other two are initially empty, and (3) the array is stored in memory column-major?

    (a) (5%)

    ```java
    for (int i = 0; i < 200; i++)
        for (int j = 0; j < 200; j++)
            A[i][j] = 0;
    ```

    (b) (5%)

    ```java
    for (int j = 0; j < 200; j++)
        for (int i = 0; i < 200; i++)
            A[i][j] = 0;
    ```

    </div>

    **這題在問什麼**　一個 200×200 的 double 陣列 A（每個 double 8 bytes），A[0][0] 放在位址 200；page 大小 200 bytes。操作陣列的程式很小，放在 page 0（位址 0～199），所以每次抓指令都從 page 0 抓。一共 3 個 page frame，用 LRU 置換，並假設：(1) frame 0 放的是這個程式；(2) 另外兩個 frame 一開始是空的；(3) 陣列在記憶體裡是 **column-major**（一行接一行）存放。問 (a)、(b) 兩種初始化迴圈各會產生幾次 page fault，各 5 分。

    **怎麼解**　照上面的解題步驟：

    1. 一頁放 $200\div8=25$ 個元素；陣列共 $200\times200=40000$ 個元素，佔 $40000\div25=1600$ 頁。
    2. 程式在 page 0，每個指令都要讀它，LRU 永遠不會換掉它，陣列只能用 2 個 frame。
    3. A[0][0] 在位址 200，剛好是一頁的開頭，每頁剛好裝 25 個連續的元素。
    4. column-major 時，記憶體裡連在一起的是同一行（j 相同）的元素，所以 j 在外、i 在內才是照記憶體的順序存取。

    **詳解**

    **(a) i 在外、j 在內：40000 次**。內層的 j 每加 1，就跳到下一行，位置差 200 個元素 ＝ 8 頁。內層跑一圈（j 從 0 到 199）碰到 200 個不同的頁，只有 2 個 frame，等 i 加 1、回到同一頁時，它早就被換掉了，所以**每次存取都 page fault**：$200\times200=40000$ 次。

    **(b) j 在外、i 在內：1600 次**。跟 column-major 的順序一致，一頁的 25 個元素連續用完才換到下一頁，每頁只在第一次用到時 fault 一次，共 **1600** 次。

<div class="vq" data-qid="v-103-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q2.** 同樣是 column-major 的二維陣列和 LRU，改看陣列能用的 frame 變多時 page fault 怎麼變。另外 [4.8 考古變化 7](#q-u4-exam-7) 也改自這題。

<div class="en-q" markdown="1">

Consider the two-dimensional array A:

```java
double A[][] = new double[100][100];
```

where each double occupies 8 bytes, the array is stored in memory column-major, A[0][0] is at the beginning of a page, and pages are 400 bytes. The code that manipulates the array is in its own frame, which LRU never replaces. Using LRU replacement, with all of the array's frames initially empty, how many page faults does the following loop generate if the array may use (a) 2 frames, (b) 100 frames, (c) 99 frames?

```java
for (int i = 0; i < 100; i++)
    for (int j = 0; j < 100; j++)
        A[i][j] = 0;
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 一頁放 ${400\div8=50}$ 個元素。column-major 時一行（100 個元素）佔 2 頁，A[i][j] 在第 ${2j+\lfloor i/50\rfloor}$ 頁，陣列共 200 頁。
    2. i 在外、j 在內：j 每加 1 就換到下一行、換一頁。i 固定時，內層跑一圈碰到 100 個不同的頁。
    3. 看這 100 頁放不放得下：放得下，下一圈全部 hit；放不下，看 LRU 會踢掉誰。

    **詳解**

    **(a) 10,000 次**。只有 2 個 frame，內層一圈碰 100 頁，回到同一頁時早就被換掉，每次存取都 fault：${100\times100=10000}$。

    **(b) 200 次**。i 從 0 到 49 時，內層碰的都是同一組 100 頁（每行的前半頁）。i ＝ 0 那一圈 fault 100 次，剛好放滿 100 個 frame；i ＝ 1～49 全部 hit。i ＝ 50 換到每行的後半頁，再 fault 100 次，之後又全部 hit。共 200 次，等於陣列的頁數。

    **(c) 10,000 次**。i ＝ 0 那一圈的 100 頁放不進 99 個 frame，第 100 頁進來時，踢掉最久沒用的第 1 頁（第 0 行的前半頁）。i ＝ 1 時第一個要用的就是它，fault，又踢掉下一個馬上要用的頁……每次都踢到下一個要用的，全部 fault。只少 1 個 frame，就從 200 次變成 10,000 次：迴圈存取的頁數比 frame 多一點點時，LRU 最糟。

    **答案**：(a) 10,000 次；(b) 200 次；(c) 10,000 次。

</div>

<div id="ex-110-q5"></div>

!!! example "110 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. (10%) Consider the two-dimensional array a:

    ```java
    double a[][] = new double[400][400];
    ```

    where each double occupies 8 bytes and `a[0][0]` is at location 400, in a paged system with pages of size 400 bytes. A small process is in page 0 (locations 0 to 399) for manipulating the matrix; thus, every instruction fetch will be from page 0. For three page frames, how many page faults are generated by the following array initialization loops, using LRU replacement and assuming (1) page frame 0 has the process in it, (2) the other two are initially empty, and (3) the array is stored in memory row-major.

    (a) (5%)

    ```java
    for (int j = 0; j < 400; j++)
        for (int i = 0; i < 400; i++)
            a[i][j] = 0;
    ```

    (b) (5%)

    ```java
    for (int i = 0; i < 400; i++)
        for (int j = 0; j < 400; j++)
            a[i][j] = 0;
    ```

    </div>

    **這題在問什麼**　跟上一題 [103 Q2](#ex-103-q2) 幾乎一樣，改了幾個地方：陣列變成 400×400、page 大小 400 bytes、`a[0][0]` 在位址 400，而且陣列是 **row-major**（一列接一列）存放。(a)、(b) 的迴圈也跟 103 對調：(a) 是 j 在外，(b) 是 i 在外。問兩種迴圈各會產生幾次 page fault，各 5 分。

    **怎麼解**

    1. 一頁放 $400\div8=50$ 個元素；陣列共 $400\times400=160000$ 個元素，佔 $160000\div50=3200$ 頁。
    2. 程式一樣佔住一個 frame，陣列只能用 2 個 frame；`a[0][0]` 在位址 400，剛好是一頁的開頭。
    3. row-major 時，記憶體裡連在一起的是同一列（i 相同）的元素，所以 i 在外、j 在內才是照記憶體的順序存取。

    **詳解**

    **(a) j 在外、i 在內：160000 次**。順序跟 row-major 相反：內層的 i 每加 1，就跳到下一列，位置差 400 個元素 ＝ 8 頁。內層跑一圈碰到 400 個不同的頁，只有 2 個 frame，回到同一頁時早就被換掉，**每次存取都 page fault**：$400\times400=160000$ 次。

    **(b) i 在外、j 在內：3200 次**。照記憶體的順序存取，每頁的 50 個元素用完才換頁，每頁 fault 一次，共 **3200** 次。

    跟 103 Q2 比：同樣是「i 在外、j 在內」，103（column-major）每次都 fault，這題（row-major）每頁才 fault 一次。**哪一種迴圈快，要看陣列怎麼存放，不是固定的**。

<div class="vq" data-qid="v-110-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q5.** 同樣是 row-major 的二維陣列，改成一頁放得下好幾列，看兩種迴圈差多少。另外 [4.8 考古變化 7](#q-u4-exam-7) 也改自這題。

<div class="en-q" markdown="1">

Consider the two-dimensional array a:

```java
double a[][] = new double[50][50];
```

where each double occupies 8 bytes, the array is stored in memory row-major, `a[0][0]` is at the beginning of a page, and pages are 2,000 bytes. The code is in its own frame, and the array may use 2 frames (initially empty) with LRU replacement. How many page faults are generated by each of the following loops?

(a)

```java
for (int j = 0; j < 50; j++)
    for (int i = 0; i < 50; i++)
        a[i][j] = 0;
```

(b)

```java
for (int i = 0; i < 50; i++)
    for (int j = 0; j < 50; j++)
        a[i][j] = 0;
```

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 一列 ${50\times8=400}$ bytes，一頁 2,000 bytes 放得下 5 列；陣列共 ${50\div5=10}$ 頁，第 i 列在第 ${\lfloor i/5\rfloor}$ 頁。
    2. 看內層迴圈一圈碰到幾頁、換頁幾次，下一圈開始時要用的頁還在不在。

    **詳解**

    **(a) 500 次**。j 固定時，i 從 0 跑到 49，每 5 列換一頁，依序用到第 0～9 頁。只有 2 個 frame，每換到一頁，它都已經被擠掉了，所以每次換頁都 fault；下一個 j 又從第 0 頁開始，第 0 頁也早就被換掉。每個 j 都 fault 10 次，共 ${50\times10=500}$ 次。

    **(b) 10 次**。照記憶體的順序存取，每頁第一次用到時 fault 一次，共 10 次。

    一頁放好幾列時，順序錯的迴圈不會每次存取都 fault（不是 2,500 次），但還是比順序對的多 50 倍。

    **答案**：(a) 500 次；(b) 10 次。

</div>

<div class="mcq" data-qid="u4-pf-2" data-ans="2" markdown="1">

**觀念題 21.** page 4 KB、int 4 bytes、`int a[1024][1024]`（row-major），陣列可以用 2 個 frame。用 `for (j…) for (i…) a[i][j] = 0;`，大約幾次 page fault？

1. 1024
2. 1024 × 1024
3. 2048
4. 512

??? quiz "看解析"
    **B**。一列有 1024 個 int ＝ 4 KB，剛好一頁。j 固定時 i 從 0 跑到 1023，每次換一列，就是換一頁；一圈碰到 1024 頁，只有 2 個 frame，每次都 fault，共 $1024\times1024$ 次。改成 i 在外、j 在內，只要 1024 次（每列一頁）。

</div>

#### page fault 次數的上下界

先把題目的符號弄清楚：

- **reference string**：process 依序存取的 page 號碼，例如 1, 2, 3, 1, 2, 3。
- $n$：字串的長度，也就是總共存取幾次。這個例子 $n=6$。
- $p$：字串裡有幾個**不同的** page。這個例子只有 1、2、3，$p=3$。
- $m$：這個 process 分到幾個 frame。

**上界、下界**：題目說「不管用哪一種置換演算法」，page fault 次數一定落在某個範圍裡。**下界**是最少也躲不掉的次數，**上界**是最多也不會超過的次數。

- **為什麼有躲不掉的 fault**：frame 一開始是空的，每個 page **第一次**被存取時一定不在記憶體裡，演算法再聰明也會 fault。之後再用到同一個 page，要看它中間有沒有被踢出去：frame 夠多就不會被踢；frame 不夠時，被踢掉又要用，就會再 fault 一次。
- **為什麼有上限**：每一次存取最多 fault 一次，不可能一次存取 fault 兩次。

用 1, 2, 3, 1, 2, 3 試三種情況：

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="reference string 1 2 3 1 2 3：3 個 frame 時只有第一次出現 fault，共 3 次；2 個 frame 用 LRU 時 6 次都 fault；2 個 frame 用 OPT 時 4 次。">
<text x="8" y="20" text-anchor="start" dominant-baseline="central" class="sm">存取</text>
<text x="131" y="20" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<text x="163" y="20" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<text x="195" y="20" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<text x="227" y="20" text-anchor="middle" dominant-baseline="central" class="k">1</text>
<text x="259" y="20" text-anchor="middle" dominant-baseline="central" class="k">2</text>
<text x="291" y="20" text-anchor="middle" dominant-baseline="central" class="k">3</text>
<text x="330" y="20" text-anchor="middle" dominant-baseline="central" class="sm">fault</text>
<text x="8" y="49" text-anchor="start" dominant-baseline="central" class="sm">3 個 frame</text>
<rect class="fk" x="116" y="36" width="28" height="26" rx="3"/>
<text x="130" y="49" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="148" y="36" width="28" height="26" rx="3"/>
<text x="162" y="49" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="180" y="36" width="28" height="26" rx="3"/>
<text x="194" y="49" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fc" x="212" y="36" width="28" height="26" rx="3"/>
<text x="226" y="49" text-anchor="middle" dominant-baseline="central" class="sm tc">hit</text>
<rect class="fc" x="244" y="36" width="28" height="26" rx="3"/>
<text x="258" y="49" text-anchor="middle" dominant-baseline="central" class="sm tc">hit</text>
<rect class="fc" x="276" y="36" width="28" height="26" rx="3"/>
<text x="290" y="49" text-anchor="middle" dominant-baseline="central" class="sm tc">hit</text>
<text x="330" y="49" text-anchor="middle" dominant-baseline="central" class="sm">3 次</text>
<text x="8" y="83" text-anchor="start" dominant-baseline="central" class="sm">2 個 frame、LRU</text>
<rect class="fk" x="116" y="70" width="28" height="26" rx="3"/>
<text x="130" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="148" y="70" width="28" height="26" rx="3"/>
<text x="162" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="180" y="70" width="28" height="26" rx="3"/>
<text x="194" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="ft" x="212" y="70" width="28" height="26" rx="3"/>
<text x="226" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="ft" x="244" y="70" width="28" height="26" rx="3"/>
<text x="258" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="ft" x="276" y="70" width="28" height="26" rx="3"/>
<text x="290" y="83" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<text x="330" y="83" text-anchor="middle" dominant-baseline="central" class="sm">6 次</text>
<text x="8" y="117" text-anchor="start" dominant-baseline="central" class="sm">2 個 frame、OPT</text>
<rect class="fk" x="116" y="104" width="28" height="26" rx="3"/>
<text x="130" y="117" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="148" y="104" width="28" height="26" rx="3"/>
<text x="162" y="117" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fk" x="180" y="104" width="28" height="26" rx="3"/>
<text x="194" y="117" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fc" x="212" y="104" width="28" height="26" rx="3"/>
<text x="226" y="117" text-anchor="middle" dominant-baseline="central" class="sm tc">hit</text>
<rect class="ft" x="244" y="104" width="28" height="26" rx="3"/>
<text x="258" y="117" text-anchor="middle" dominant-baseline="central" class="sm">F</text>
<rect class="fc" x="276" y="104" width="28" height="26" rx="3"/>
<text x="290" y="117" text-anchor="middle" dominant-baseline="central" class="sm tc">hit</text>
<text x="330" y="117" text-anchor="middle" dominant-baseline="central" class="sm">4 次</text>
<rect class="fk" x="8" y="143" width="14" height="14" rx="2"/>
<text x="28" y="150" text-anchor="start" dominant-baseline="central" class="sm">第一次出現，躲不掉</text>
<rect class="ft" x="161" y="143" width="14" height="14" rx="2"/>
<text x="181" y="150" text-anchor="start" dominant-baseline="central" class="sm">被踢掉又要用</text>
<rect class="fc" x="275" y="143" width="14" height="14" rx="2"/>
<text x="295" y="150" text-anchor="start" dominant-baseline="central" class="sm">hit</text>
<text x="180" y="182" text-anchor="middle" dominant-baseline="central" class="sm">3 個不同的 page、總共存取 6 次：</text>
<text x="180" y="201" text-anchor="middle" dominant-baseline="central" class="sm tk">不管哪一種演算法，fault 都在 3 到 6 次之間</text>
</svg>
<figcaption>同一個字串、不同的 frame 數和演算法，fault 次數不一樣；但第一次出現的 3 次一定躲不掉，而 6 次存取最多也只能 fault 6 次。</figcaption>
</figure>

- **3 個 frame**：三個 page 都放得下，只有第一次出現時 fault，共 3 次。
- **2 個 frame、LRU**：每次要用的，剛好都是最久沒用、剛被踢掉的那一個，6 次全部 fault。
- **2 個 frame、OPT**：理論上最好的演算法也要 4 次。

frame 數和演算法不同，次數就不同，但永遠不會少於「第一次出現」的次數，也不會多於總存取次數。

<div id="ex-103-q3"></div>

!!! example "103 Q3（10%）、106 Q2（10%）"
    <div class="en-q" markdown="1">

    3\. (10%) Assume a page reference string for a process with *m* frames (initially all empty). The page reference string has length *n* with *p* distinct page numbers occurring in it. For any page-replacement algorithms,

    (a) (5%) What is a lower bound on the number of page faults?

    (b) (5%) What is an upper bound on the number of page faults?

    </div>

    <div class="en-q" markdown="1">

    2\. (10%; 5% each) Assume a page reference string for a process with *m* frames (initially all empty). The page reference string has length *n* with *p* distinct page numbers occurring in it. For any page-replacement algorithms,

    (a) What is an upper bound on the number of page faults?

    (b) What is a lower bound on the number of page faults?

    </div>

    **這題在問什麼**　兩題是同一題，第一個框是 103 Q3、第二個框是 106 Q2。一個 process 有 $m$ 個 frame（一開始全空），它的 page reference string（依序存取的 page 號碼）長度是 $n$，裡面出現 $p$ 個不同的 page 號碼。不管用哪一種置換演算法（for any page-replacement algorithms），page fault 次數的下界（lower bound）和上界（upper bound）各是多少，各 5 分。注意兩題的順序相反：103 的 (a) 問下界、(b) 問上界；106 的 (a) 問上界、(b) 問下界。

    **怎麼解**

    1. 下界：想「最好的情況也躲不掉的 fault」。一開始記憶體是空的，每個不同的 page 第一次出現時一定不在記憶體裡。
    2. 上界：想「最壞的情況」。一次存取最多 fault 一次，總共 $n$ 次存取。
    3. 答案用題目給的符號 $m$、$n$、$p$ 寫。

    **詳解**

    - **下界是 $p$**：每個不同的 page 第一次被存取時都不在記憶體（frame 一開始全空），不管用什麼演算法都會 fault，所以至少 $p$ 次。
    - **上界是 $n$**：每次存取最多 fault 一次，最壞是每次都 fault，最多 $n$ 次。

    103 的答案是 (a) $p$、(b) $n$；106 的答案是 (a) $n$、(b) $p$。如果 $p\le m$，所有 page 都放得下，不會有 page 被換掉，fault 剛好 $p$ 次；上界 $n$ 要在 $p>m$ 時才可能發生，例如只有 1 個 frame、每次存取的 page 都跟前一次不同。

<div class="vq" data-qid="v-103-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 103 Q3.** 同樣是 page fault 次數的上下界，改用一個字串實際算，看各種演算法落在哪裡。另外 [4.8 考古變化 8](#q-u4-exam-8) 也改自這題。

<div class="en-q" markdown="1">

A process has m = 3 frames (initially empty) and the page reference string 1, 2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, so n = 12 and p = 4.

(a) How many page faults occur with LRU and with FIFO?

(b) How many occur with OPT?

(c) Compare the results with the bounds p ≤ (number of page faults) ≤ n.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　4 個 page 輪流用，frame 只有 3 個：想想 LRU、FIFO 每次踢掉的是不是下一個要用的。OPT 往後看，踢最晚才會用到的。

    **詳解**

    **(a)** LRU、FIFO 都是 **12 次**。前 3 次放滿 1、2、3；要用 4 時兩者都踢掉 1（最久沒用、也最早進來），接著要用的剛好是 1，又踢掉 2……每次都踢到下一個要用的，12 次全部 fault，剛好等於上界 n。

    **(b)** OPT 是 **6 次**：

    1. 1、2、3：3 次。
    2. 4：1、2、3 下次用到的位置是第 5、6、7 次，踢最晚的 3。接著 1、2 hit。
    3. 3（第 7 次）：1、2、4 下次在第 9、10、8 次，踢 2。接著 4、1 hit。
    4. 2（第 10 次）：1 以後不會再用，踢 1。接著 3、4 hit。

    共 ${3+1+1+1=6}$ 次。

    **(c)** 下界是 ${p=4}$、上界是 ${n=12}$。因為 ${p>m}$，連 OPT 都沒辦法只 fault 4 次；而 LRU、FIFO 碰到「循環使用的頁數比 frame 多」的字串，會一路到上界 12。

    **答案**：(a) LRU、FIFO 都是 12 次；(b) OPT 6 次；(c) 都在 4 到 12 之間，LRU、FIFO 剛好到上界。

</div>

<div class="mcq" data-qid="u4-pf-4" data-ans="1" markdown="1">

**觀念題 22.** 3 個 frame（一開始全空），reference string 是 1, 2, 1, 2, 3, 1。不管用哪一種置換演算法，page fault 幾次？

1. 3
2. 6
3. 4
4. 不一定

??? quiz "看解析"
    **A. 3**。只有 3 個不同的 page（p ＝ 3），frame 也有 3 個，全部裝得下，不用換掉任何 page。每個 page 只有第一次出現時 fault，共 3 次，剛好等於下界 p。

</div>

### 4.5 記憶體配置：連續配置、segmentation、buddy system {#u4-alloc}

100、104、105 年考過（[100 Q4](#ex-100-q4)、[104 Q7(2)](#ex-104-q7-2)、[105 Q3](#ex-105-q3)）：first／best／worst fit、內部和外部碎片、segment table 的位址轉換、buddy system、為什麼 stack algorithm 不會有 Belady's anomaly。

#### 連續配置：每個 process 佔一整段

最簡單的做法是每個 process 放在一段**連續**的記憶體，用兩個暫存器檢查和轉換：

- **relocation register**（base）：這段記憶體從哪裡開始。實體位址 ＝ 邏輯位址 ＋ base。
- **limit register**：這段有多長，邏輯位址超過就 trap（存取違規）。

[4.1 的 102 Q5(3)](#ex-102-q5-3) 的是非題考的就是這個：relocation register 是 1877、邏輯位址 123，實體位址 $123+1877=2000$，是**對**的。

#### 有一堆空洞時，要放哪一個

process 來來去去，記憶體裡會有很多大小不一的空洞（hole）。新的 process 要放進去：

| 方法 | 選哪一個洞 | 特點 |
|---|---|---|
| **first fit** | 第一個夠大的 | 最快 |
| **best fit** | 夠大的裡面**最小**的 | 剩下的碎片最小，但要找遍全部 |
| **worst fit** | **最大**的 | 剩下的洞比較大、比較可能再利用，但實際效果通常最差 |

**例子**（恐龍書習題）：空洞依序 100K、500K、200K、300K、600K，依序來 212K、417K、112K、426K：

| 要求 | first fit | best fit | worst fit |
|---|---|---|---|
| 212K | 500K（剩 288K） | 300K（剩 88K） | 600K（剩 388K） |
| 417K | 600K（剩 183K） | 500K（剩 83K） | 500K（剩 83K） |
| 112K | 288K（剩 176K） | 200K（剩 88K） | 388K（剩 276K） |
| 426K | **放不下，要等** | 600K（剩 174K） | **放不下，要等** |

這一組 best fit 最好，四個都放得下。用程式模擬過。

<div class="mcq" data-qid="u4-alloc-1" data-ans="2" markdown="1">

**觀念題 23.** 空洞依序是 50K、300K、120K，要放 100K。best fit 會放在哪裡？

1. 50K
2. 120K
3. 300K
4. 放不下

??? quiz "看解析"
    **B. 120K**。夠大的有 300K、120K，best fit 挑裡面最小的 120K（剩 20K）。first fit 會挑第一個夠大的 300K，worst fit 也挑 300K。

</div>

#### 兩種碎片

| | 外部碎片（external fragmentation） | 內部碎片（internal fragmentation） |
|---|---|---|
| 是什麼 | 空的記憶體加起來夠，但**不連續**，放不下 | 分配的區塊比要的大，**多出來的那一點**浪費在區塊裡面 |
| 什麼時候出現 | 連續配置、segmentation | paging（最後一頁沒用滿）、buddy system |
| 解法 | compaction（把 process 搬在一起）、改用 paging | 用比較小的分配單位（代價是表變大） |

<div class="mcq" data-qid="u4-alloc-2" data-ans="4" markdown="1">

**觀念題 24.** paging 會產生哪一種碎片？

1. 只有外部碎片
2. 兩種都有
3. 都沒有
4. 只有內部碎片

??? quiz "看解析"
    **D**。每個 frame 大小一樣，任何空的 frame 都能用，沒有外部碎片；但最後一頁通常沒用滿，有內部碎片。

</div>

#### segmentation：照程式的邏輯切段

程式是由好幾段組成的：程式碼、全域變數、stack、heap……每一段（segment）各自連續放，**邏輯位址 ＝（段號 s, 段內位移 d）**：

1. 查 segment table 第 s 列，得到 base 和 limit。
2. 檢查 $d<\text{limit}$，否則 **trap**（定址錯誤）。
3. 實體位址 ＝ base ＋ d。

<div id="ex-100-q4"></div>

!!! example "100 Q4（15%）"
    <div class="en-q" markdown="1">

    **[Memory-Management Strategies 15%]**

    4\. Consider the following segment table:

    | Segment | Base | Length |
    |---|---|---|
    | 0 | 219 | 700 |
    | 1 | 2315 | 15 |
    | 2 | 100 | 90 |
    | 3 | 1327 | 580 |
    | 4 | 1917 | 100 |

    What are the physical addresses for the following logical addresses?

    (a) Segment 4, byte 50. (3%)

    (b) Segment 1, byte 20. (3%)

    (c) Segment 3, byte 500. (3%)

    (d) Segment 2, byte 400. (3%)

    (e) Segment 0, byte 112. (3%)

    </div>

    **這題在問什麼**　給一張 segment table：每一段（segment）有 base（這一段在實體記憶體從哪裡開始）和 length（這一段有多長）。邏輯位址寫成（段號, 段內第幾個 byte），問 (a)～(e) 五個邏輯位址各對到哪個實體位址，每個 3 分。有些位移超過那一段的長度，要回答會 trap，不能硬算出一個位址。

    **怎麼解**　照上面的三個步驟：

    1. 查 segment table 第 s 列，得到 base 和 length。
    2. 檢查位移 d ＜ length；合法的位移是 0 到 length − 1，不合法就 trap（定址錯誤）。
    3. 合法的話，實體位址 ＝ base ＋ d。

    **詳解**

    | 邏輯位址 | 檢查 | 實體位址 |
    |---|---|---|
    | (a) 段 4、位移 50 | 50 ＜ 100 | 1917 ＋ 50 ＝ **1967** |
    | (b) 段 1、位移 20 | 20 ≥ 15 | **trap**（超出這一段） |
    | (c) 段 3、位移 500 | 500 ＜ 580 | 1327 ＋ 500 ＝ **1827** |
    | (d) 段 2、位移 400 | 400 ≥ 90 | **trap** |
    | (e) 段 0、位移 112 | 112 ＜ 700 | 219 ＋ 112 ＝ **331** |

    (b)、(d) 的位移超過那一段的長度，MMU 產生 trap 交給作業系統，沒有實體位址。位移剛好等於 length 也要 trap，因為合法的位移只到 length − 1。

<div class="vq" data-qid="v-100-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 100 Q4.** 同樣是查 segment table 轉位址，改成先從 16 位元的位址拆出段號和位移。另外 [4.8 考古變化 9](#q-u4-exam-9) 也改自這題。

<div class="en-q" markdown="1">

A system uses segmentation with 16-bit logical addresses: the high-order 2 bits give the segment number, and the low-order 14 bits give the offset. The segment table is:

| Segment | Base | Length |
|---|---|---|
| 0 | 1000 | 1200 |
| 1 | 4000 | 300 |
| 2 | 9000 | 5000 |
| 3 | 2500 | 1000 |

What are the physical addresses (in decimal) for the following logical addresses, which are given in hexadecimal? If an address is illegal, say so.

(a) 0x0100 (b) 0x4150 (c) 0x8F00 (d) 0xC3E7

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 16 進位的每個數字是 4 位元，最高的 2 位元在第一個數字裡：第一個數字是 0～3 就是段 0，4～7 是段 1，8～B 是段 2，C～F 是段 3。
    2. 位移是剩下的 14 位元：第一個數字減掉「段號 × 4」，再接上後面三個數字。
    3. 位移 ＜ length 才合法，實體位址 ＝ base ＋ 位移。

    **詳解**

    | 邏輯位址 | 段 | 位移 | 檢查 | 實體位址 |
    |---|---|---|---|---|
    | (a) 0x0100 | 0 | 0x100 ＝ 256 | 256 ＜ 1200 | 1000 ＋ 256 ＝ **1256** |
    | (b) 0x4150 | 1 | 0x150 ＝ 336 | 336 ≥ 300 | **trap** |
    | (c) 0x8F00 | 2 | 0xF00 ＝ 3840 | 3840 ＜ 5000 | 9000 ＋ 3840 ＝ **12840** |
    | (d) 0xC3E7 | 3 | 0x3E7 ＝ 999 | 999 ＜ 1000 | 2500 ＋ 999 ＝ **3499** |

    例如 0x8F00 的二進位是 1000 1111 0000 0000：最高 2 位元 10 是段 2，剩下的 00 1111 0000 0000 是 0xF00 ＝ 3840。(d) 的位移 999 是段 3 最後一個合法的 byte，再多 1 就會 trap。

    **答案**：(a) 1256；(b) trap（336 超過段 1 的長度 300）；(c) 12840；(d) 3499。

</div>

<div class="mcq" data-qid="u4-alloc-4" data-ans="3" markdown="1">

**觀念題 25.** segment table 第 2 列是 base 1400、length 300。邏輯位址（2, 300）的結果是？

1. 1700
2. 1400
3. trap
4. 300

??? quiz "看解析"
    **C. trap**。合法的位移是 0～299，300 已經超出這一段，MMU 會產生 trap。

</div>

#### buddy system：都切成 2 的次方

kernel 自己要記憶體時常用 buddy system：

- 從一大塊（例如 256 KB）開始，要求來了就**對半切**，切到「再切一半就不夠」為止。切出來的兩半互為 **buddy**。
- 例：要 21 KB → 256 切成 128＋128 → 128 切成 64＋64 → 64 切成 32＋32 → 給 **32 KB**（再切成 16 KB 就不夠了）。
- 釋放時，如果它的 buddy 也是空的，就**合併**回大的一塊，一路往上合併。

**優點**：合併很快（buddy 的位址一算就知道）。**缺點**：大小都是 2 的次方，會有內部碎片（要 21 KB 給 32 KB，浪費 11 KB）。

<div class="mcq" data-qid="u4-alloc-3" data-ans="1" markdown="1">

**觀念題 26.** buddy system 中，從 128 KB 開始，要 17 KB，會分到多大？

1. 32 KB
2. 17 KB
3. 64 KB
4. 16 KB

??? quiz "看解析"
    **A. 32 KB**。128 → 64 → 32，再切成 16 KB 就不夠 17 KB，所以給 32 KB，內部碎片 15 KB。

</div>

<div id="ex-105-q3"></div>

!!! example "105 Q3（15%）"
    <div class="en-q" markdown="1">

    3\. **[Memory Management: 15%]**

    (1) Please explain the three common solutions to the dynamic storage allocation problem in memory. (6%)

    (2) What are the purposes of MMU and TLB? (2%)

    (3) Show that a stack algorithm will never encounter the Belady’s anomaly. (4%)

    (4) How does the Buddy system work to allocate kernel memory? (3%)

    </div>

    **這題在問什麼**　記憶體管理的四小題，各小題互不相關：

    - (1) 6 分：動態記憶體配置問題（dynamic storage allocation problem：記憶體裡有一堆大小不一的空洞，新的要求該放進哪一個）的三種常見解法，每種 2 分。
    - (2) 2 分：MMU 和 TLB 各是做什麼用的（purposes）。
    - (3) 4 分：證明（show that）stack algorithm 不會發生 Belady's anomaly（frame 變多、page fault 反而變多的現象）。
    - (4) 3 分：buddy system 怎麼配置 kernel 的記憶體。

    **怎麼解**

    1. (1) first fit、best fit、worst fit，每種寫「挑哪一個洞」和一個特點（上面的表）。
    2. (2) 各一句：MMU 做位址轉換和保護；TLB 是 page table 的 cache。
    3. (3) 先寫 stack algorithm 的定義（$n$ 個 frame 時記憶體裡的 page 是 $n+1$ 個 frame 時的子集合），推出「frame 變多，原本會 hit 的還是 hit」，所以 fault 不會變多；再用 LRU 當例子。
    4. (4) 寫出對半切、給剛好夠的 2 的次方、釋放時跟 buddy 合併，再舉一個數字例子。

    **詳解**

    **(1)** 三種方法都是從空洞（hole）的串列裡挑一個夠大的洞：

    - **first fit**：挑**第一個**夠大的洞。找到就停，最快。
    - **best fit**：挑夠大的洞裡**最小**的。剩下的碎片最小，但要找遍整個串列（除非串列照大小排好）。
    - **worst fit**：挑**最大**的洞。剩下的洞比較大、比較可能再用上，但實際效果通常最差。

    模擬的結果是 first fit 和 best fit 在時間和記憶體使用率上都比 worst fit 好，first fit 通常比較快。

    **(2)** **MMU**（memory-management unit）：執行時把邏輯位址轉成實體位址，同時檢查存取合不合法（越界就 trap），提供記憶體保護。**TLB**（translation look-aside buffer）：page table 的快取，存最近用過的 page → frame 對應；hit 時不用到記憶體讀 page table，位址轉換比較快。

    **(3)** **定義**：一個置換演算法是 stack algorithm，如果對任何 reference string、任何時刻，用 $n$ 個 frame 時記憶體裡的 page 集合，一定是用 $n+1$ 個 frame 時的集合的**子集合**。

    **證明**：看任何一次存取。如果它在 $n$ 個 frame 時 hit，代表存取之前那個 page 就在 $n$ 個 frame 的集合裡；這個集合包含在 $n+1$ 個 frame 的集合裡，所以 $n+1$ 個 frame 時也 hit。換句話說，$n+1$ 個 frame 時 fault 的存取，$n$ 個 frame 時也一定 fault，所以

    $$\text{fault 次數}(n+1)\le\text{fault 次數}(n)$$

    frame 變多，page fault 不會變多，不會有 Belady's anomaly。∎

    **例子**：LRU 是 stack algorithm。$n$ 個 frame 時，記憶體裡放的是「最近用過的 $n$ 個不同 page」；$n+1$ 個 frame 時是「最近用過的 $n+1$ 個」，前者一定包含在後者裡。FIFO 不符合這個定義，所以可能發生 Belady's anomaly（[4.0](#u4-0) 延伸練習的例子）。

    **(4)** buddy system 從一塊 2 的次方大小的連續記憶體開始：

    1. 有要求時，把區塊**對半切**，切出來的兩半互為 buddy；一直切到「再切一半就不夠」為止，把那一塊給它，所以大小都是 2 的次方。
    2. 例：從 256 KB 開始要 21 KB，切成 128、64、32 KB，給 **32 KB**（再切成 16 KB 就不夠了）。
    3. 釋放時，如果它的 buddy 也是空的，就**合併**成大一倍的區塊，一路往上合併。

    優點是合併很快（buddy 的位址一算就知道）；缺點是大小都要湊成 2 的次方，有內部碎片（要 21 KB 給 32 KB，浪費 11 KB）。

<div class="vq" data-qid="v-105-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q3.** 同樣是 stack algorithm 和 Belady's anomaly，改成用一串實際的存取，找出 FIFO 不是 stack algorithm 的那一刻。另外 [4.8 考古變化 8](#q-u4-exam-8)、[4.8 考古變化 10](#q-u4-exam-10)、[4.8 考古變化 11](#q-u4-exam-11) 也改自這題。

<div class="en-q" markdown="1">

Consider the reference string 2, 4, 6, 1, 2, 4, 1, 3, 2, 4, 6, 1, 3, with all frames initially empty.

(a) How many page faults does FIFO give with 3 frames, and with 4 frames?

(b) Find the first reference after which the set of pages in memory with 3 frames is not a subset of the set of pages in memory with 4 frames. Explain why this shows that FIFO is not a stack algorithm.

(c) How many page faults does LRU give with 3 frames, and with 4 frames?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　3 個 frame、4 個 frame 各跑一次 FIFO，每次存取之後記下記憶體裡有哪些 page，一步一步比較。

    **詳解**

    **(a)** FIFO 3 個 frame **9 次**，4 個 frame **10 次**：frame 變多，fault 反而變多，這就是 Belady's anomaly。F 表示 fault，frame 照進來的先後排，最左邊最早進來：

    | 第幾次 | page | 3 個 frame | 4 個 frame |
    |---|---|---|---|
    | 1 | 2 | 2 F | 2 F |
    | 2 | 4 | 2 4 F | 2 4 F |
    | 3 | 6 | 2 4 6 F | 2 4 6 F |
    | 4 | 1 | 4 6 1 F | 2 4 6 1 F |
    | 5 | 2 | 6 1 2 F | 2 4 6 1 |
    | 6 | 4 | 1 2 4 F | 2 4 6 1 |
    | 7 | 1 | 1 2 4 | 2 4 6 1 |
    | 8 | 3 | 2 4 3 F | 4 6 1 3 F |
    | 9 | 2 | 2 4 3 | 6 1 3 2 F |
    | 10 | 4 | 2 4 3 | 1 3 2 4 F |
    | 11 | 6 | 4 3 6 F | 3 2 4 6 F |
    | 12 | 1 | 3 6 1 F | 2 4 6 1 F |
    | 13 | 3 | 3 6 1 | 4 6 1 3 F |

    **(b)** 第 8 次存取（page 3）之後：3 個 frame 是 $\{2,3,4\}$，4 個 frame 是 $\{1,3,4,6\}$。page 2 在 3 個 frame 的記憶體裡，卻不在 4 個 frame 的記憶體裡，不是子集合。4 個 frame 時 page 2 是最早進來的，所以被 FIFO 踢掉；3 個 frame 時 page 2 在第 5 次才重新進來，還算新。stack algorithm 要求每一刻都是子集合，FIFO 在這裡不符合，所以不是 stack algorithm。接下來第 9、10 次存取 2、4，3 個 frame 都 hit、4 個 frame 都 fault，fault 次數就是在這裡被反超的。

    **(c)** LRU 3 個 frame **12 次**，4 個 frame **8 次**，frame 變多 fault 變少。LRU 是 stack algorithm：$n$ 個 frame 時記憶體裡是「最近用過的 $n$ 個不同 page」，一定包含在「最近用過的 $n+1$ 個」裡，所以不會有 Belady's anomaly。

    **答案**：(a) FIFO 3 個 frame 9 次、4 個 frame 10 次；(b) 第 8 次存取之後，$\{2,3,4\}$ 不是 $\{1,3,4,6\}$ 的子集合；(c) LRU 3 個 frame 12 次、4 個 frame 8 次。

</div>

<div class="mcq" data-ans="2" data-qid="u4-alloc-stack" markdown="1">

**觀念題 27.** stack algorithm 的定義是什麼？

1. 用 stack 這種資料結構存 page 的演算法
2. 任何時刻，$n$ 個 frame 時記憶體裡的 page，一定也在 $n+1$ 個 frame 時的記憶體裡
3. 只會踢掉最上面那個 page 的演算法
4. 不會發生 page fault 的演算法

??? quiz "看解析"
    **B**。有這個性質，frame 變多時「原本會 hit 的還是 hit」，page fault 不會變多，所以不會有 Belady's anomaly。LRU、OPT 是 stack algorithm，FIFO 不是。A 是常見的誤會：LRU 可以用 stack 實作，但名字的意思是 B。

</div>

<div id="ex-104-q7-2"></div>

!!! example "104 Q7(2)（4%）"
    <div class="en-q" markdown="1">

    7\. **[Memory: 15%]**

    <div class="dim" markdown="1">

    (1) Let the time to search the TLB and to access memory is 25 ns and 95 ns, respectively. Supposing that the TLB has 80% hit ratio, what is the effective memory-access time? Notice that you have to give the calculation. (3%)

    </div>

    (2) Please explain both external and internal fragmentation in memory allocation. (4%)

    <div class="dim" markdown="1">

    (3) From the viewpoint of a process, what is thrashing? (2%)

    (4) What is memory-mapped I/O? Why do we need it? (3%)

    (5) Why can virtual memory speed up process creation? (3%)

    </div>

    </div>

    **這題在問什麼**　解釋記憶體配置裡的外部碎片（external fragmentation）和內部碎片（internal fragmentation），兩個都要（both），4 分，每個 2 分：各是什麼、在哪種配置方式下出現。淡色的小題在別處：(1) 在 [4.2](#ex-104-q7-1)、(3) 在 [4.3](#ex-104-q7-3)、(4) 在 [5.5](#ex-104-q7-4)、(5) 在 [4.3](#ex-104-q7-5)。

    **怎麼解**　照上面「兩種碎片」的表：各寫一句定義，再補出現在哪裡、怎麼解決。關鍵的差別是浪費的空間在**分配出去的區塊外面**，還是**裡面**。

    **詳解**

    - **外部碎片**：空的記憶體加起來夠大，但被切成很多**不連續**的小洞，每個洞都放不下新的要求。發生在連續配置和 segmentation；解法是 compaction（把使用中的區塊搬在一起，空間併成一大塊），或改用 paging。
    - **內部碎片**：分配出去的區塊比實際需要的大，多出來的部分在**區塊裡面**，沒用到、別人也不能用。發生在 paging（最後一頁沒用滿）和 buddy system（要 21 KB 給 32 KB）。

<div class="vq" data-qid="v-104-q7-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q7(2).** 同樣是內部碎片和外部碎片，改成用數字算出各浪費多少。

<div class="en-q" markdown="1">

(a) A system uses paging with 4 KB pages. A process needs 50,000 bytes. How many pages does it get, and how many bytes of internal fragmentation are there?

(b) If the same 50,000-byte request is served by a buddy system, what block size is allocated, and how much internal fragmentation results?

(c) In a system with contiguous allocation, the free holes are 30 KB, 20 KB and 40 KB, and they are not adjacent. A process needs 60 KB. Can it be loaded? What kind of fragmentation is this, and how can it be solved?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. paging：頁數 ＝ 需要的大小 ÷ 4096，無條件進位；浪費的是最後一頁沒用完的部分。
    2. buddy：給大於等於需求的最小的 2 的次方。
    3. 連續配置：要有「一個」洞放得下，加起來夠不夠沒有用。

    **詳解**

    **(a)** ${50000\div4096\approx12.2}$，要 **13 頁**。13 頁共 ${13\times4096=53248}$ bytes，內部碎片是 ${53248-50000=3248}$ bytes。

    **(b)** 大於等於 50,000 的最小的 2 的次方是 ${2^{16}=65536}$，配到 **64 KB**，內部碎片 ${65536-50000=15536}$ bytes，比 paging 多很多。

    **(c)** **放不下**。空的記憶體加起來 90 KB，比 60 KB 多，但每個洞都小於 60 KB，這是**外部碎片**：浪費的空間在分配出去的區塊外面。解法是 compaction（把使用中的區塊搬在一起，空洞合成一大塊；需要執行時重定位），或改用 paging，讓 process 可以放在不連續的地方。

    **答案**：(a) 13 頁，內部碎片 3,248 bytes；(b) 64 KB，內部碎片 15,536 bytes；(c) 放不下，是外部碎片，用 compaction 或 paging 解決。

</div>

### 4.6 練習：簡單觀念題 {#u4-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### 位址轉換與 TLB

<div class="mcq" data-ans="2" data-qid="u4-bank-s1" markdown="1">

**簡單 1.** 程式裡用 `printf("%p", &x)` 印出變數 x 的位址，印出來的是哪一種位址？

1. 實體位址
2. 邏輯（虛擬）位址
3. frame 號碼
4. x 在磁碟上的位置

??? quiz "看解析"
    **B**。程式只看得到邏輯位址，實體位址由 MMU 在執行時轉換，程式自己不知道。所以兩個 process 印出同一個位址，也可能放在完全不同的實體位置。

</div>

<div class="mcq" data-ans="2" data-qid="u4-bank-s2" markdown="1">

**簡單 2.** TLB 為什麼查得很快？

1. 它放在磁碟上，容量很大
2. 它是 CPU 裡一小塊 associative memory，所有 entry 同時拿 page 號碼去比對
3. 它存了整張 page table
4. 它只存 offset

??? quiz "看解析"
    **B**。associative memory 一次把所有 entry 都比對完，不用一格一格找，但這種硬體很貴，所以 TLB 很小。C 剛好相反：整張 page table 在記憶體裡，TLB 只存最近用過的幾組。

</div>

<div class="mcq" data-qid="u4-concept-1" data-ans="2" markdown="1">

**簡單 3.** page 大小 1 KB，邏輯位址 2500 的 page 號碼和 offset 是？

1. page 2、offset 500
2. page 2、offset 452
3. page 3、offset 452
4. page 25、offset 0

??? quiz "看解析"
    **B**。$2500=2\times1024+452$。page 大小是 1024 不是 1000，A 是用 1000 去切的錯誤。

</div>

<div class="mcq" data-ans="3" data-qid="u4-bank-s3" markdown="1">

**簡單 4.** page table entry 的 valid bit 是 0，代表什麼？

1. 只代表這是非法位址
2. 這一頁被改過
3. 這一頁不屬於 process 的位址空間（非法），或合法但還沒載入記憶體
4. 這一頁在 TLB 裡

??? quiz "看解析"
    **C**。兩種情況都會 trap 給作業系統，作業系統再分辨：非法就終止 process，合法就當成 page fault 把它載入（[4.0](#u4-0) 的步驟 2）。B 是 dirty bit 的意思。

</div>

#### 置換、thrashing 與 frame 分配

<div class="mcq" data-ans="2" data-qid="u4-bank-s6" markdown="1">

**簡單 5.** pure demand paging：process 開始時，記憶體裡沒有它的任何一頁。它執行第一條指令時會怎樣？

1. 正常執行
2. 立刻 page fault，把那一頁載入
3. 作業系統先把全部的 page 載入
4. process 被終止

??? quiz "看解析"
    **B**。連第一條指令所在的那一頁都不在記憶體，一開始會連續發生好幾次 page fault，等用到的 page 都進來之後才穩定。「用到才載入」就是 demand paging 的意思。

</div>

<div class="mcq" data-qid="u4-concept-2" data-ans="4" markdown="1">

**簡單 6.** clock（second-chance）演算法中，指標指到的 page reference bit 是 1，會怎樣？

1. 直接踢掉它
2. 先寫回磁碟再踢掉
3. 停止搜尋，這次不踢
4. 把 bit 清成 0、放過它，指標往下一個

??? quiz "看解析"
    **D**。bit ＝ 1 表示最近被用過，給它第二次機會；繞回來時如果還是 0（這段時間都沒被用），才踢掉。

</div>

<div class="mcq" data-qid="u4-concept-3" data-ans="1" markdown="1">

**簡單 7.** 哪一種置換策略會出現 Belady's anomaly（frame 變多，fault 反而變多）？

1. FIFO
2. LRU
3. OPT
4. 三種都不會

??? quiz "看解析"
    **A**。LRU 和 OPT 是 stack algorithm：$n$ 個 frame 裡的 page，一定也在 $n+1$ 個 frame 裡，所以 frame 變多不會更差。FIFO 沒有這個性質，1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 就是例子（[4.0](#u4-0) 的延伸練習）。

</div>

<div class="mcq" data-qid="u4-concept-4" data-ans="3" markdown="1">

**簡單 8.** CPU 使用率很低、磁碟一直忙著 paging，作業系統應該？

1. 再加入更多 process，讓 CPU 有事做
2. 把 page 變小
3. 減少同時執行的 process（暫停一些）
4. 關掉 TLB

??? quiz "看解析"
    **C**。這是 thrashing：每個 process 分到的 frame 太少。A 正是讓情況更糟的做法（早期的排程器看到 CPU 閒就加 process）。暫停一些 process，把 frame 讓給其他人，fault 才會降下來。

</div>

<div data-qid="u4-pf-5" markdown="1">

**簡單 9.** 用自己的話說明：為什麼迴圈順序跟陣列的排法相反時，**每一次**存取都會 page fault？

??? quiz "看參考答案"
    順序相反時，內層迴圈每走一步就跳到另一頁，走一圈會碰到很多不同的頁（[103 Q2](#ex-103-q2) 是 200 頁）。陣列只有 2 個 frame，等到下一圈回到同一頁時，它早就被後面的頁換掉了，所以每次都要重新載入。

    **自我檢查**：有沒有比較「內層一圈碰到幾頁」和「可用的 frame 數」？前者比較多，才會每次都 fault。

</div>

<div class="mcq" data-qid="u4-concept-5" data-ans="2" markdown="1">

**簡單 10.** 64 個 frame，兩個 process 大小是 20 和 140 page，用按比例分配，第一個 process 分到幾個 frame？

1. 32
2. 8
3. 20
4. 56

??? quiz "看解析"
    **B**。$\frac{20}{20+140}\times64=8$，另一個分到 56（D）。A 是平均分配。

</div>

<div class="mcq" data-ans="2" data-qid="u4-bank-s5" markdown="1">

**簡單 11.** 用 global replacement（要踢 page 時，可以從所有 process 的 frame 挑），缺點是什麼？

1. 整體效率比 local 差
2. 一個 process 的 page fault 次數會受其他 process 影響，執行時間比較難預測
3. 不能用 LRU
4. 一定會有 Belady's anomaly

??? quiz "看解析"
    **B**。別的 process 可能把我的 frame 搶走，我的 page fault 就變多。local replacement 只從自己的 frame 挑，比較可預測，但用不到別人閒著的 frame。實際上 global 的整體效率通常比較好（所以 A 不對），比較常用。

</div>

#### 記憶體配置

<div class="mcq" data-ans="2" data-qid="u4-bank-s8" markdown="1">

**簡單 12.** segmentation 和 paging 比，下面哪一句對？

1. segmentation 沒有外部碎片
2. segmentation 照程式的邏輯切（程式碼、stack、heap），每段大小不同，所以會有外部碎片
3. paging 會有外部碎片
4. 兩者都只有內部碎片

??? quiz "看解析"
    **B**。每個 segment 要放在一段連續的記憶體，大小又不一樣，跟連續配置一樣會留下塞不進去的小洞。paging 的 frame 大小都一樣，只有內部碎片（[4.5](#u4-alloc)）。

</div>

<div class="mcq" data-ans="3" data-qid="u4-bank-s4" markdown="1">

**簡單 13.** 想用 compaction（把 process 搬到一起，合併空洞）解決外部碎片，位址必須在什麼時候繫結？

1. compile time
2. load time
3. execution time
4. 都可以

??? quiz "看解析"
    **C**。搬動之後 process 的實體位置就變了。execution time 繫結時，程式用的是邏輯位址，只要改 relocation register 就好；compile、load time 繫結時，實體位址已經寫在程式裡，搬了就錯（[4.1](#u4-1)）。

</div>

### 4.7 練習：基礎題 {#u4-drill}

要動手轉位址、畫置換的表、算 EAT，但每題只用到一個觀念。先自己算，再打開對答案；答案都用程式驗算過。

#### 位址轉換

**做法**：page 號碼 ＝ 位址 ÷ page 大小、offset ＝ 餘數；page 大小是 $2^k$ 時，offset 就是低 $k$ 位元（[4.1](#u4-1)）。

<div data-qid="u4-bank-b2" markdown="1">

**基礎 1.** page 大小 4 KB，邏輯位址空間有 256 個 page，實體記憶體有 64 個 frame。邏輯位址和實體位址各要幾個位元？

??? quiz "看完整解答"
    - **offset**：4 KB ＝ $2^{12}$，要 12 位元，兩種位址都一樣。
    - **邏輯位址**：256 個 page ＝ $2^8$，page 號碼 8 位元，共 $8+12=$ **20 位元**。
    - **實體位址**：64 個 frame ＝ $2^6$，frame 號碼 6 位元，共 $6+12=$ **18 位元**。
    - **重點**：邏輯位址空間可以比實體記憶體大（這題 1 MB 對 256 KB），這就是虛擬記憶體。

</div>

<div data-qid="u4-concept-6" markdown="1">

**基礎 2.** page 大小 2 KB，page table：page 0 → frame 3、page 1 → frame 7、page 2 不在記憶體、page 3 → frame 2。邏輯位址 1000、4500、7000 各轉成什麼？

??? quiz "看參考答案"
    | 邏輯位址 | page、offset | frame | 實體位址 |
    |---|---|---|---|
    | 1000 | 0、1000 | 3 | $3\times2048+1000=7144$ |
    | 4500 | 2、404 | 不在記憶體 | **page fault** |
    | 7000 | 3、856 | 2 | $2\times2048+856=4952$ |

    page 號碼 ＝ 位址 ÷ 2048 的商，offset ＝ 餘數；例如 $7000=3\times2048+856$。

</div>

<div data-qid="u4-bank-b1" markdown="1">

**基礎 3.** 32 位元的邏輯位址、4 KB page，兩層 page table：最上面 10 位元查外層表、接下來 10 位元查內層表、最後 12 位元是 offset。邏輯位址 0x00403004 拆成哪三段？TLB miss 時要讀幾次記憶體？

??? quiz "看完整解答"
    - **offset**：低 12 位元 ＝ 16 進位的最後 3 位數 **004**，也就是 4。
    - **剩下的 20 位元**：0x00403 ＝ `0000 0000 0100 0000 0011`。
    - **切成 10＋10**：前 10 位元 `0000000001` ＝ **1**（外層表的第 1 格）；後 10 位元 `0000000011` ＝ **3**（內層表的第 3 格）。
    - **TLB miss**：讀外層表、讀內層表、讀資料，共 **3 次**記憶體存取。

    我用程式做位元運算驗算過：1、3、4。

</div>

#### page replacement 幾次 fault

**做法**：畫表一格一格走，寫出每次踢掉誰（[4.0](#u4-0)）。

<div data-qid="u4-drill-1" markdown="1">

**基礎 4.** 3 個 frame，存取順序 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5，用 FIFO 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢最早進來的。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 1 | 1 | F |
    | 2 | 1, 2 | F |
    | 3 | 1, 2, 3 | F |
    | 4 | 2, 3, 4 | F（踢 1） |
    | 1 | 3, 4, 1 | F（踢 2） |
    | 2 | 4, 1, 2 | F（踢 3） |
    | 5 | 1, 2, 5 | F（踢 4） |
    | 1 | 1, 2, 5 | hit |
    | 2 | 1, 2, 5 | hit |
    | 3 | 2, 5, 3 | F（踢 1） |
    | 4 | 5, 3, 4 | F（踢 2） |
    | 5 | 5, 3, 4 | hit |

    共 **9 次** page fault。

    用動畫對答案：把 `1,2,3,4,1,2,5,1,2,3,4,5` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 FIFO。

</div>

<div data-qid="u4-drill-2" markdown="1">

**基礎 5.** 3 個 frame，存取順序 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5，用 LRU 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢最久沒被用到的（frame 內容由舊到新排）。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 1 | 1 | F |
    | 2 | 1, 2 | F |
    | 3 | 1, 2, 3 | F |
    | 4 | 2, 3, 4 | F（踢 1） |
    | 1 | 3, 4, 1 | F（踢 2） |
    | 2 | 4, 1, 2 | F（踢 3） |
    | 5 | 1, 2, 5 | F（踢 4） |
    | 1 | 2, 5, 1 | hit |
    | 2 | 5, 1, 2 | hit |
    | 3 | 1, 2, 3 | F（踢 5） |
    | 4 | 2, 3, 4 | F（踢 1） |
    | 5 | 3, 4, 5 | F（踢 2） |

    共 **10 次** page fault。

    用動畫對答案：把 `1,2,3,4,1,2,5,1,2,3,4,5` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 LRU。

</div>

<div data-qid="u4-drill-3" markdown="1">

**基礎 6.** 3 個 frame，存取順序 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5，用 OPT 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢未來最晚才用到（或再也不用）的。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 1 | 1 | F |
    | 2 | 1, 2 | F |
    | 3 | 1, 2, 3 | F |
    | 4 | 1, 2, 4 | F（踢 3） |
    | 1 | 1, 2, 4 | hit |
    | 2 | 1, 2, 4 | hit |
    | 5 | 1, 2, 5 | F（踢 4） |
    | 1 | 1, 2, 5 | hit |
    | 2 | 1, 2, 5 | hit |
    | 3 | 2, 5, 3 | F（踢 1） |
    | 4 | 5, 3, 4 | F（踢 2） |
    | 5 | 5, 3, 4 | hit |

    共 **7 次** page fault。

    用動畫對答案：把 `1,2,3,4,1,2,5,1,2,3,4,5` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 OPT。

</div>

<div data-qid="u4-drill-4" markdown="1">

**基礎 7.** 3 個 frame，存取順序 7, 0, 1, 2, 0, 3, 0, 4, 2, 3，用 FIFO 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢最早進來的。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 7 | 7 | F |
    | 0 | 7, 0 | F |
    | 1 | 7, 0, 1 | F |
    | 2 | 0, 1, 2 | F（踢 7） |
    | 0 | 0, 1, 2 | hit |
    | 3 | 1, 2, 3 | F（踢 0） |
    | 0 | 2, 3, 0 | F（踢 1） |
    | 4 | 3, 0, 4 | F（踢 2） |
    | 2 | 0, 4, 2 | F（踢 3） |
    | 3 | 4, 2, 3 | F（踢 0） |

    共 **9 次** page fault。

    用動畫對答案：把 `7,0,1,2,0,3,0,4,2,3` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 FIFO。

</div>

<div data-qid="u4-drill-5" markdown="1">

**基礎 8.** 3 個 frame，存取順序 2, 3, 2, 1, 5, 2, 4, 5, 3, 2，用 LRU 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢最久沒被用到的（frame 內容由舊到新排）。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 2 | 2 | F |
    | 3 | 2, 3 | F |
    | 2 | 3, 2 | hit |
    | 1 | 3, 2, 1 | F |
    | 5 | 2, 1, 5 | F（踢 3） |
    | 2 | 1, 5, 2 | hit |
    | 4 | 5, 2, 4 | F（踢 1） |
    | 5 | 2, 4, 5 | hit |
    | 3 | 4, 5, 3 | F（踢 2） |
    | 2 | 5, 3, 2 | F（踢 4） |

    共 **7 次** page fault。

    用動畫對答案：把 `2,3,2,1,5,2,4,5,3,2` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 LRU。

</div>

<div data-qid="u4-drill-6" markdown="1">

**基礎 9.** 3 個 frame，存取順序 2, 3, 2, 1, 5, 2, 4, 5, 3, 2，用 OPT 會有幾次 page fault？

??? quiz "看完整解答"
    規則：踢未來最晚才用到（或再也不用）的。

    | 存取 | frame 內容 | 結果 |
    |---|---|---|
    | 2 | 2 | F |
    | 3 | 2, 3 | F |
    | 2 | 2, 3 | hit |
    | 1 | 2, 3, 1 | F |
    | 5 | 2, 3, 5 | F（踢 1） |
    | 2 | 2, 3, 5 | hit |
    | 4 | 3, 5, 4 | F（踢 2） |
    | 5 | 3, 5, 4 | hit |
    | 3 | 3, 5, 4 | hit |
    | 2 | 5, 4, 2 | F（踢 3） |

    共 **6 次** page fault。

    用動畫對答案：把 `2,3,2,1,5,2,4,5,3,2` 貼進 [4.0 的動畫](#u4-0)，frame 數填 3、策略選 OPT。

</div>

<div data-qid="u4-concept-7" markdown="1">

**基礎 10.** 3 個 frame，存取 3, 1, 4, 1, 5, 3, 1。clock 演算法（新放進來的 page bit 設 1）有幾次 fault？跟 FIFO、LRU 比較，為什麼 clock 沒有跟 LRU 一樣好？

??? quiz "看參考答案"
    | 存取 | frame 0 | frame 1 | frame 2 | 結果 |
    |---|---|---|---|---|
    | 3, 1, 4 | 3 (1) | 1 (1) | 4 (1) | F F F |
    | 1 | 3 (1) | 1 (1) | 4 (1) | hit（bit 本來就是 1） |
    | 5 | 5 (1) | 1 (0) | 4 (0) | F：全部是 1，繞一圈清掉，踢 frame 0 的 3 |
    | 3 | 5 (1) | 3 (1) | 4 (0) | F：指標在 frame 1，1 的 bit 是 0，踢掉 1 |
    | 1 | 5 (1) | 3 (1) | 1 (1) | F：指標在 frame 2，4 的 bit 是 0，踢掉 4 |

    clock **6 次**，FIFO 也是 6 次；LRU 在存取 3 時會踢 4（1 比 4 晚用過），最後的 1 就 hit，只有 5 次。

    原因：1 在 4 之後被用過，但在存取 5 時兩個的 bit 都被清成 0 了。只有 1 個 bit，clock 分不出誰比較晚用，只能照指標的順序踢。我用程式跑過三種策略，次數都對。

</div>

#### EAT 與 page fault rate

**做法**：EAT ＝ $(1-p)\times$ 記憶體時間 ＋ $p\times$ fault 處理時間；問上限就把不等式解出 $p$。

<div data-qid="u4-drill-7" markdown="1">

**基礎 11.** 記憶體存取 200 ns、處理一次 page fault 8 ms，page fault rate 是 0.001。EAT 是多少？

??? quiz "看完整解答"
    - **列式**：$(1-p)\times200+p\times8\times10^6$。
    - **代入**：$0.999\times200+0.001\times8\times10^6=199.8+8000$。
    - **答案**：約 **8199.8 ns**，是原本的 41 倍。

</div>

<div data-qid="u4-drill-8" markdown="1">

**基礎 12.** 記憶體 100 ns、page fault 10 ms。要讓 EAT 比沒有 page fault 時最多慢 10%，page fault rate 最多多少？

??? quiz "看完整解答"
    - **列式**：$(1-p)\times100+p\times10^7<110$。
    - **解**：$p\,(10^7-100)<10$，$p<\frac{10}{9999900}\approx1.0\times10^{-6}$。
    - **答案**：大約**每一百萬次存取最多 1 次** page fault。

</div>

<div data-qid="u4-drill-9" markdown="1">

**基礎 13.** 記憶體 100 ns。page fault 時，被換掉的 page 沒改過要 8 ms、改過（要先寫回）要 20 ms，70% 的情況是改過的。page fault rate $10^{-6}$，EAT？

??? quiz "看完整解答"
    - **平均處理時間（16.4 ms）**：$0.3\times8+0.7\times20=2.4+14$。
    - **EAT**：$(1-10^{-6})\times100+10^{-6}\times16.4\times10^6\approx100+16.4$。
    - **答案**：約 **116.4 ns**。如果每次都只要 8 ms（都沒改過），只要約 108 ns：dirty bit 讓沒改過的 page 不用寫回，省的就是這段。

</div>

<div data-qid="u4-drill-10" markdown="1">

**基礎 14.** 記憶體 120 ns、page fault 50000 ns。要讓 EAT ＜ 150 ns，page fault rate 最多多少？

??? quiz "看完整解答"
    - **列式**：$(1-p)\times120+50000p<150$。
    - **解**：$49880p<30$，$p<\frac{30}{49880}\approx$ **$6.01\times10^{-4}$**。

</div>

<div data-qid="u4-drill-11" markdown="1">

**基礎 15.** 記憶體 100 ns、page fault 5 ms。要讓 EAT 不超過記憶體時間的 2 倍，平均多少次存取最多只能有 1 次 page fault？

??? quiz "看完整解答"
    - **列式**：$(1-p)\times100+p\times5\times10^6\le200$。
    - **解**：$p\,(5\times10^6-100)\le100$，$p\le\frac{100}{4999900}\approx2\times10^{-5}$。
    - **答案**：大約**每 50000 次存取最多 1 次**。

</div>

<div data-qid="u4-drill-12" markdown="1">

**基礎 16.** 記憶體 100 ns、page fault 10 ms、page fault rate 0.0001。EAT 是多少？比沒有 page fault 慢幾倍？

??? quiz "看完整解答"
    - **EAT**：$0.9999\times100+0.0001\times10^7=99.99+1000\approx$ **1100 ns**。
    - **慢了約 11 倍**：每一萬次才 fault 一次，平均時間還是被它主宰。

</div>

#### working set

<div data-qid="u4-bank-b3" markdown="1">

**基礎 17.** $\Delta=4$。一個 process 在 t ＝ 1 到 10 的存取依序是 1, 2, 1, 3, 4, 4, 3, 2, 2, 1。(a) t ＝ 4、7、10 時的 working set 各是什麼？(b) 系統只有 5 個 frame，有兩個這樣的 process，t ＝ 10 時兩個的 WSS 都是 3，作業系統該怎麼做？

??? quiz "看完整解答"
    - **(a)** 每次只看最近 4 次存取（含當下）：
        - t ＝ 4：1, 2, 1, 3 → **{1, 2, 3}**，WSS ＝ 3。
        - t ＝ 7：3, 4, 4, 3 → **{3, 4}**，WSS ＝ 2。
        - t ＝ 10：3, 2, 2, 1 → **{1, 2, 3}**，WSS ＝ 3。
    - **(b)** 總需求 $D=3+3=6>5$，frame 不夠，會 thrashing。作業系統**暫停其中一個 process**（swap out），把它的 frame 給另一個；等 $D$ 夠小再讓它回來（[4.3 的 112 Q6b](#ex-112-q6b)）。

    我用程式照定義算過三個時間點的 working set。

</div>

### 4.8 練習：考古題變化題 {#u4-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u4-exam-1" markdown="1">

**考古變化 1.**（改自 [112 Q6a](#ex-112-q6a)・判斷）下面三種情況，位址各在什麼時候繫結（compile time、load time、execution time）？(a) 洗衣機的控制程式，永遠放在記憶體的固定位址 (b) 程式每次載入的位置都不一樣，但載入之後就不會再移動 (c) 程式執行到一半會被 swap 出去，回來時可能放在不同的位置

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問三種繫結的差別；這題給情境，要判斷是哪一種。
    - **(a) compile time**：位置事先就知道而且不會變，編譯時直接產生絕對位址。
    - **(b) load time**：編譯出可重定位的程式，載入時決定位址，之後不再動。
    - **(c) execution time**：執行中位置會變，只能在每次存取時才轉換，要有 MMU（硬體）支援。

</div>

<div data-qid="u4-exam-2" markdown="1">

**考古變化 2.**（改自 [114 Q7](#ex-114-q7)・量化）TLB 查詢 20 ns、記憶體存取 100 ns、TLB hit rate 80%。(1) 單層 page table 的有效存取時間 (2) 兩層 page table 呢？(3) 兩層時 hit rate 要多少，有效存取時間才會 ≤ 130 ns？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要你講 TLB 的五個步驟；這題把步驟換成時間算出來（hit 走步驟 3，miss 走步驟 4、5）。
    - **(1)**：hit：TLB ＋ 存取資料 $=120$；miss：TLB ＋ 查 page table ＋ 存取資料 $=220$。$0.8\times120+0.2\times220=$ **140 ns**。
    - **(2)**：miss 時要查兩層 page table，多一次記憶體：$20+100+100+100=320$。$0.8\times120+0.2\times320=$ **160 ns**。
    - **(3)**：$120h+320(1-h)\le130$ → $320-200h\le130$ → $h\ge$ **95%**。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-3" markdown="1">

**考古變化 3.**（改自 [111 Q9](#ex-111-q9)・換數字・延伸）39 位元虛擬位址、34 位元實體位址、4 KB page、每個 PTE 8 bytes。(1) 單層 page table 有幾個 entry？占多少記憶體？(2) 改成多層，每一層的表剛好一個 page，要幾層？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；(2) 多問多層 page table（這正是 RISC-V Sv39 的設計）。
    - **(1)**：offset 12 位元，VPN $39-12=27$ 位元 → **$2^{27}$** 個 entry；$2^{27}\times8\text{ B}=2^{30}\text{ B}=$ **1 GiB**。（實體位址 34 位元決定 PPN 有 22 位元，PTE 用 8 bytes 放得下。）
    - **(2)**：一個 page 放 $\frac{4096}{8}=512=2^9$ 個 PTE，每一層吃 VPN 的 9 位元：$27\div9=$ **3 層**。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-4" markdown="1">

**考古變化 4.**（改自 [111 Q8](#ex-111-q8)・換數字）32 GB 的記憶體以 4 KB 為單位配置，用 bitmap 記錄哪些單位是空的，bitmap 要多大？改成 8 KB 為單位呢？

??? quiz "看完整解答"
    - **跟原題差在哪**：記憶體和單位都換了，多問「單位變大」的效果。
    - **4 KB**：單位數 $\frac{2^{35}}{2^{12}}=2^{23}$，每單位 1 位元 → $2^{23}$ 位元 $=2^{20}$ bytes ＝ **1 MB**。
    - **8 KB**：單位數減半 → **512 KB**。單位越大 bitmap 越小，但每次配置的浪費（內部碎片）可能越大。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-5" markdown="1">

**考古變化 5.**（改自 [111 Q6](#ex-111-q6)・換數字）TLB 查詢 20 ns，miss 時才去讀 page table（200 ns）。希望位址轉換的平均開銷 ≤ 30 ns，TLB hit rate 至少要多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，算法一樣：每次都要查 TLB，miss 時才多花查 page table 的時間。
    - **列式**：$20+(1-h)\times200\le30$ → $(1-h)\times200\le10$ → $1-h\le0.05$。
    - **答案**：$h\ge$ **95%**。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-6" markdown="1">

**考古變化 6.**（改自 [113 Q6b](#ex-113-q6b)・換數字）記憶體存取 100 ns，處理一次 page fault 要 8 ms。希望有效存取時間最多比 100 ns 慢 10%，page fault rate 上限是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，而且 page fault 的時間單位是 ms，要先換成 ns。
    - **換單位**：8 ms ＝ 8,000,000 ns。
    - **列式**：$(1-p)\times100+p\times8000000\le110$ → $7999900p\le10$ → $p\le\frac{10}{7999900}\approx1.25\times10^{-6}$。
    - **意思**：大約每 80 萬次存取才能有 1 次 page fault。page fault 非常貴，所以 thrashing 一發生，系統就幾乎停住。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-7" markdown="1">

**考古變化 7.**（改自 [103 Q2](#ex-103-q2)、[110 Q5](#ex-110-q5)・換數字）`int A[100][100]`（int 4 bytes），row-major，A[0][0] 在一個 page 的開頭，page 800 bytes；程式另外佔一個 frame，資料只有 2 個 frame，LRU。(a) j 在外層、i 在內層 (b) i 在外層、j 在內層，各會發生幾次 page fault？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題一頁剛好放不滿一列；這題一頁放**兩列**，所以 (a) 不再是每次都 fault，要多想一步。
    - **一頁放幾個元素**：800 ÷ 4 ＝ 200 個 ＝ 兩列（每列 100 個）。陣列共 50 頁，第 $i$ 列在第 $\lfloor i/2\rfloor$ 頁。
    - **(a) j 在外、i 在內**：內層 i 從 0 走到 99，依序碰到第 0、0、1、1、2、2、…、49、49 頁。每頁第一次碰到時 fault、緊接著同一頁的下一列就 hit。一輪內層 50 次 fault，外層 100 輪：$50\times100=$ **5000 次**。
    - **(b) i 在外、j 在內**：照記憶體的順序走，每頁只在第一次碰到時 fault：**50 次**。

    我用程式模擬過 LRU 和這兩種迴圈順序，答案一樣。

</div>

<div data-qid="u4-exam-8" markdown="1">

**考古變化 8.**（改自 [105 Q3(3)](#ex-105-q3)、[103 Q3](#ex-103-q3)・實際算）reference string：1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5。(1) FIFO 用 3 個、4 個 frame 各幾次 page fault？(2) LRU 呢？(3) 對照原題的上下界

??? quiz "看完整解答"
    - **跟原題差在哪**：原題用證明說明 LRU 不會有 Belady's anomaly；這題用一個具體的字串，親眼看到 FIFO 有、LRU 沒有。
    - **(1) FIFO**：3 個 frame **9 次**；4 個 frame **10 次**。frame 變多，fault 反而變多，這就是 **Belady's anomaly**。
    - **(2) LRU**：3 個 frame **10 次**；4 個 frame **8 次**。frame 變多，fault 不會變多（LRU 是 stack algorithm）。
    - **(3) 上下界**：字串長度 $n=12$、不同的 page $p=5$。四個答案都在 5 到 12 之間；3、4 個 frame 都比 5 少，所以不可能剛好 5 次。

    我用程式模擬過 FIFO 和 LRU，答案一樣。

</div>

<div data-qid="u4-exam-9" markdown="1">

**考古變化 9.**（改自 [100 Q4](#ex-100-q4)・換數字）segment table：0 號 base 1400、length 1000；1 號 6300、400；2 號 4300、400；3 號 3200、1100；4 號 4700、1000。下面的邏輯位址各對到哪個實體位址？(a) (2, 53) (b) (3, 852) (c) (1, 500) (d) (0, 999) (e) (4, 1000)

??? quiz "看完整解答"
    - **跟原題差在哪**：表和位址換了；多了 offset 剛好等於 length 的邊界情況。
    - **規則**：offset 必須 **小於** length，否則 trap；合法時實體位址 ＝ base ＋ offset。
    - **(a)**：53 ＜ 400 → $4300+53=$ **4353**。
    - **(b)**：852 ＜ 1100 → $3200+852=$ **4052**。
    - **(c)**：500 ≥ 400 → **trap**（越界）。
    - **(d)**：999 ＜ 1000 → $1400+999=$ **2399**。
    - **(e)**：1000 ≥ 1000 → **trap**。length 1000 代表合法的 offset 是 0 到 999。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u4-exam-10" markdown="1">

**考古變化 10.**（改自 [105 Q3(1)](#ex-105-q3)・實際算）記憶體的空洞依序是 150K、350K、200K、500K、100K。依序來了 180K、90K、320K、210K 四個要求。first fit、best fit、worst fit 各會怎麼放？哪一種放得下全部？（從空洞的開頭切，剩下的部分還是空洞）

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說出三種方法；這題用一組數字跑一次，看出三種方法的結果真的不一樣。
    - **first fit**（第一個夠大的）：180 → 350（剩 170）；90 → 150（剩 60）；320 → 500（剩 180）；210 → 剩下 60、170、200、180、100，**都不夠**，要等。
    - **best fit**（夠大裡面最小的）：180 → 200（剩 20）；90 → 100（剩 10）；320 → 350（剩 30）；210 → 500（剩 290）。**全部放得下**。
    - **worst fit**（最大的）：180 → 500（剩 320）；90 → 350（剩 260）；320 → 剛剛剩下的 320（剩 0）；210 → 260（剩 50）。**全部放得下**。
    - **結論**：這組資料裡 first fit 輸了。哪一種最好要看要求的大小分布，沒有永遠最好的；一般的模擬結果是 first fit 和 best fit 比 worst fit 好，first fit 又比較快。

    我用程式模擬過三種配置方法，答案一樣。

</div>

<div data-qid="u4-exam-11" markdown="1">

**考古變化 11.**（改自 [105 Q3(4)](#ex-105-q3)・實際算）kernel 用 buddy system 管理一塊 512 KB 的記憶體（位址 0 開始）。依序：A 要 60 KB、B 要 30 KB、C 要 100 KB，然後釋放 A、再釋放 B。每一步配到哪一塊？最後剩下哪些空的區塊？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 buddy system；這題實際切一次、合併一次。
    - **規則**：大小都是 2 的次方；要 $k$ KB 就找不小於 $k$ 的 2 的次方；不夠小就對半切，兩半互為 buddy；釋放時如果 buddy 也是空的就合併回去。
    - **A 要 60 → 64 KB**：512 切成 256＋256；前面的 256 切成 128＋128；前面的 128 切成 64＋64。A 拿 **0–64**。
    - **B 要 30 → 32 KB**：A 旁邊的 64（64–128）切成 32＋32，B 拿 **64–96**。
    - **C 要 100 → 128 KB**：128–256 那塊剛好，C 拿 **128–256**。
    - **釋放 A**：A 的 buddy 是 64–128，裡面有 B，不能合併；0–64 變成空的。
    - **釋放 B**：B 的 buddy 96–128 是空的 → 合併成 64–128；它的 buddy 0–64（A 剛放掉）也是空的 → 合併成 0–128；再往上的 buddy 128–256 是 C，停。
    - **最後空的**：**0–128**（128 KB）和 **256–512**（256 KB）。C 還佔著 128–256。
    - **代價**：A 只要 60 卻佔 64、C 要 100 卻佔 128，這些浪費是內部碎片。

    我寫了一個 buddy allocator 的模擬程式，每一步的結果都一樣。

</div>

### 4.9 練習：猜題 {#u4-bank}

考古題還沒考過、但恐龍書 Main Memory、Virtual Memory 兩章的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空。

<div data-qid="u4-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.** 填空（115 年那種英文名詞填空）：

- (a) The set of pages in the most recent $\Delta$ page references is the ＿＿.
- (b) ＿＿ allows the parent and child processes initially to share the same pages; a shared page is copied only when either process writes to it.
- (c) ＿＿ is the situation in which the page-fault rate may increase as the number of allocated frames increases.
- (d) With ＿＿ replacement, a process selects a replacement frame only from its own set of allocated frames.
- (e) Memory allocated to a process that is slightly larger than the requested memory results in ＿＿ fragmentation.

</div>

??? quiz "看答案"
    - (a) **working set**（[4.3](#u4-3)）
    - (b) **copy-on-write**（[4.3](#u4-3)）
    - (c) **Belady's anomaly**（[4.5](#u4-alloc)）
    - (d) **local**（[4.3](#u4-3) 的 frame 分配）
    - (e) **internal**（[4.0](#u4-0) 觀念題 1）

</div>

<div class="mcq" data-ans="3" data-qid="u4-bank-g2" markdown="1">

**猜題 2.** 改良版的 second-chance 同時看兩個位元：(reference bit, dirty bit)。下面四種 page，最先被踢的是哪一種？

1. (1, 0)
2. (0, 1)
3. (0, 0)
4. (1, 1)

??? quiz "看解析"
    **C**。優先順序是 (0, 0) → (0, 1) → (1, 0) → (1, 1)：

    - (0, 0)：最近沒用、也沒改過，踢掉不用寫回，最好。
    - (0, 1)：最近沒用，但踢之前要先寫回磁碟。
    - (1, 0)：最近用過，可能很快又要用，但沒改過。
    - (1, 1)：最近用過又改過，最不該踢。

    指標繞一圈找最好的那一類，找不到再找下一類。跟 [4.3](#u4-3) 的 clock 比，多考慮了寫回磁碟的代價（觀念題 16）。

</div>

<div data-qid="u4-bank-g3" markdown="1">

**猜題 3.** 除了 working-set model，page-fault frequency（PFF）也能控制 thrashing。它怎麼做？

??? quiz "看答案"
    直接看每個 process 的 **page fault rate**，替它設一個上限和下限：

    - **超過上限**：frame 不夠，多給它幾個 frame；沒有空的 frame 可以給，就暫停某個 process，把它的 frame 拿來用。
    - **低於下限**：frame 太多了，收回幾個給別人。

    thrashing 的症狀就是 page fault rate 太高，PFF 直接量這個數字，比算 working set 簡單。

</div>

<div class="mcq" data-ans="2" data-qid="u4-bank-g4" markdown="1">

**猜題 4.** TLB 的 entry 沒有存 ASID（代表哪個 process）。context switch 換到另一個 process 時，TLB 要怎麼辦？

1. 不用管
2. 全部清空（flush），不然新的 process 會用到舊 process 的 page → frame 對應
3. 只清一半
4. 把 TLB 存進 PCB

??? quiz "看解析"
    **B**。兩個 process 都有第 5 頁，但放在不同的 frame。TLB 分不出是誰的，只好在換人時清空，新的 process 一開始每次都 miss。entry 裡有 ASID 的話，不同 process 的對應可以同時留在 TLB 裡，換人時不用清。

</div>

<div data-qid="u4-bank-g5" markdown="1">

**猜題 5.** kernel 配置記憶體，除了 buddy system，還常用 **slab allocation**。slab 是怎麼運作的？好處是什麼？

??? quiz "看答案"
    - **做法**：kernel 常用的資料結構（PCB、inode、semaphore……）各有一個 **cache**，每個 cache 由一或多個 **slab**（幾個連續的 page）組成，slab 先切成一格一格、剛好放得下那種物件。要配置時，從對應的 cache 拿一個空的物件；釋放時把它標成空的，放回 cache。
    - **好處 1，沒有碎片**：每一格剛好是物件的大小，不會像 buddy system 那樣要 21 KB 給 32 KB。
    - **好處 2，快**：物件事先切好，還可以重複使用，配置和釋放只是改一個標記。

    Linux 的 kernel 就用這種方法（SLAB、SLUB）。

</div>

<div data-qid="u4-bank-g6" markdown="1">

**猜題 6.** page 大小選大一點、小一點，各有什麼影響？

??? quiz "看答案"
    | | page 大 | page 小 |
    |---|---|---|
    | page table | 小（entry 少） | 大 |
    | 內部碎片 | 多（最後一頁浪費得多） | 少 |
    | 磁碟 I/O | 一次讀一大塊，次數少 | 次數多 |
    | 只載入需要的部分 | 會順便載入很多用不到的資料 | 比較精準 |
    | TLB 涵蓋的範圍 | 大 | 小 |

    沒有絕對的好壞，所以有些系統同時支援好幾種 page 大小（例如 4 KB 和 2 MB 的 huge page）。

</div>

<div class="mcq" data-ans="2" data-qid="u4-bank-g7" markdown="1">

**猜題 7.** TLB 有 64 個 entry，page 大小 4 KB。TLB reach（TLB 一次能涵蓋多少記憶體）是多少？改用 2 MB 的 huge page 呢？

1. 64 KB；2 MB
2. 256 KB；128 MB
3. 4 MB；128 GB
4. 256 KB；2 MB

??? quiz "看解析"
    **B**。TLB reach ＝ entry 數 × page 大小：$64\times4$ KB ＝ 256 KB；$64\times2$ MB ＝ 128 MB。程式常用的資料超過 TLB reach，就會一直 TLB miss，所以大量用記憶體的程式（例如資料庫）會用 huge page。

</div>

<div class="mcq" data-ans="3" data-qid="u4-bank-g8" markdown="1">

**猜題 8.** 用一個 stack 實作 LRU：每次存取某個 page 時要怎麼處理？要踢 page 時踢哪一個？

1. 不動；踢頂端的
2. 移到底部；踢頂端的
3. 把它移到頂端；踢底部的
4. push 一份新的；踢頂端的

??? quiz "看解析"
    **C**。頂端永遠是最近用過的，底部就是最久沒用的。page 可能在 stack 的中間，要能從中間拿出來，所以通常用雙向鏈結串列。每次存取都要改好幾個指標，太花時間，所以實際上用 reference bit 近似（[4.3](#u4-3) 的 clock）。

</div>

### 單元 4 小考 {#u4-quiz}

**4-1.** 32-bit 虛擬位址、8 KB page、PTE 4 B，單層 page table 多大？

??? quiz "看答案"
    - offset：8 KB ＝ $2^{13}$ → 13 位元
    - VPN：$32-13=19$ 位元 → $2^{19}$ 個 entry
    - 大小：$2^{19}\times4\text{ B}=2^{21}\text{ B}=$ **2 MB**（$2^{20}$ B ＝ 1 MB）

**4-2.** TLB hit rate 80%，TLB 20 ns、記憶體 100 ns（單層 page table），有效存取時間？

??? quiz "看答案"
    - **TLB hit**：查 TLB 20 ＋ 拿資料 100 ＝ 120 ns
    - **TLB miss**：查 TLB 20 ＋ 查 page table 100 ＋ 拿資料 100 ＝ 220 ns

    EAT $=0.8\times120+0.2\times220=96+44=$ **140 ns**。

**4-3.** copy-on-write 在什麼情況下最省？

??? quiz "看答案"
    `fork()` 之後子行程馬上呼叫 `exec()` 載入新程式時：父行程的 page 幾乎都不會被寫入，完全不用複製。

## 單元 5：儲存、檔案與 I/O {#u5}

### 5.0 觀念課：硬碟像一台唱片機 {#u5-0}

#### 讀一個區塊要花三段時間

硬碟是好幾片疊在一起旋轉的碟片，讀寫頭裝在一支可以前後移動的手臂上，像唱片機。

| 時間 | 在做什麼 | 比喻 |
|---|---|---|
| seek time | 手臂移到正確的磁軌 | 唱針移到第幾首歌 |
| rotational latency | 等要讀的那一段轉到讀寫頭下面 | 等那首歌的開頭轉過來 |
| transfer time | 真正讀資料 | 播放 |

**平均 rotational latency ＝ 轉半圈的時間**。7200 RPM：一圈 $\frac{60}{7200}$ 秒 ≈ 8.33 ms，半圈約 4.17 ms。

隨機讀取時，seek 和 rotational latency 遠大於 transfer，所以把同一個檔案的區塊**放在一起**（[111 Q7](#ex-111-q7) 的 clustering）可以省下大量時間。

<div class="mcq" data-ans="2" data-qid="u5-0-time" markdown="1">

**觀念題 1.** 硬碟 7500 RPM、平均 seek 6 ms，傳一個區塊 0.1 ms。隨機讀一個區塊平均要多久？

1. 14.1 ms
2. 10.1 ms
3. 6.1 ms
4. 4.1 ms

??? quiz "看解析"
    **B**。一圈 $\frac{60}{7500}$ 秒 ＝ 8 ms，平均等半圈 4 ms：$6+4+0.1=10.1$ ms。A 用了轉一整圈的時間；C 漏了 rotational latency。

</div>

#### 檔案的區塊怎麼配置：連續、鏈結、索引

一個檔案有好幾個區塊，要記錄它們在磁碟的哪裡。三種方法：

<figure class="fig">
<svg viewBox="0 0 360 290" role="img" aria-label="同一個 4 個區塊的檔案，三種放法。連續配置：放在第 4 到 7 塊，記起點 4、長度 4。鏈結配置：放在第 2、9、5、12 塊，每一塊記下一塊在哪。索引配置：第 6 塊是索引區塊，裡面列出 2、9、5、12。">
<text x="20" y="10" text-anchor="start" dominant-baseline="central" class="sm">連續：記「起點 4、長度 4」</text>
<rect class="box" x="20" y="40" width="20" height="24"/>
<text x="30" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="40" y="40" width="20" height="24"/>
<text x="50" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="60" y="40" width="20" height="24"/>
<text x="70" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="80" y="40" width="20" height="24"/>
<text x="90" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="fb" x="100" y="40" width="20" height="24"/>
<text x="110" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono tb">4</text>
<rect class="fb" x="120" y="40" width="20" height="24"/>
<text x="130" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono tb">5</text>
<rect class="fb" x="140" y="40" width="20" height="24"/>
<text x="150" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono tb">6</text>
<rect class="fb" x="160" y="40" width="20" height="24"/>
<text x="170" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono tb">7</text>
<rect class="box" x="180" y="40" width="20" height="24"/>
<text x="190" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="box" x="200" y="40" width="20" height="24"/>
<text x="210" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">9</text>
<rect class="box" x="220" y="40" width="20" height="24"/>
<text x="230" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="240" y="40" width="20" height="24"/>
<text x="250" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<rect class="box" x="260" y="40" width="20" height="24"/>
<text x="270" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">12</text>
<rect class="box" x="280" y="40" width="20" height="24"/>
<text x="290" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">13</text>
<rect class="box" x="300" y="40" width="20" height="24"/>
<text x="310" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">14</text>
<rect class="box" x="320" y="40" width="20" height="24"/>
<text x="330" y="52" text-anchor="middle" dominant-baseline="central" class="sm mono">15</text>
<text x="20" y="98" text-anchor="start" dominant-baseline="central" class="sm">鏈結：每一塊記「下一塊」</text>
<rect class="box" x="20" y="128" width="20" height="24"/>
<text x="30" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="40" y="128" width="20" height="24"/>
<text x="50" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="fb" x="60" y="128" width="20" height="24"/>
<text x="70" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono tb">2</text>
<rect class="box" x="80" y="128" width="20" height="24"/>
<text x="90" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="100" y="128" width="20" height="24"/>
<text x="110" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="120" y="128" width="20" height="24"/>
<text x="130" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono tb">5</text>
<rect class="box" x="140" y="128" width="20" height="24"/>
<text x="150" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="160" y="128" width="20" height="24"/>
<text x="170" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<rect class="box" x="180" y="128" width="20" height="24"/>
<text x="190" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="fb" x="200" y="128" width="20" height="24"/>
<text x="210" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono tb">9</text>
<rect class="box" x="220" y="128" width="20" height="24"/>
<text x="230" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="240" y="128" width="20" height="24"/>
<text x="250" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<rect class="fb" x="260" y="128" width="20" height="24"/>
<text x="270" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono tb">12</text>
<rect class="box" x="280" y="128" width="20" height="24"/>
<text x="290" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">13</text>
<rect class="box" x="300" y="128" width="20" height="24"/>
<text x="310" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">14</text>
<rect class="box" x="320" y="128" width="20" height="24"/>
<text x="330" y="140" text-anchor="middle" dominant-baseline="central" class="sm mono">15</text>
<path class="arw-a" d="M70,127 Q140,106 204.3,125.3"/>
<polygon class="ah-a" points="210.0,127.0 203.2,128.6 205.3,121.9"/>
<path class="arw-a" d="M210,153 Q170,174 135.3,155.8"/>
<polygon class="ah-a" points="130.0,153.0 136.9,152.7 133.7,158.9"/>
<path class="arw-a" d="M130,127 Q200,106 264.3,125.3"/>
<polygon class="ah-a" points="270.0,127.0 263.2,128.6 265.3,121.9"/>
<text x="20" y="186" text-anchor="start" dominant-baseline="central" class="sm">索引：第 6 塊列出 2、9、5、12</text>
<rect class="box" x="20" y="216" width="20" height="24"/>
<text x="30" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="40" y="216" width="20" height="24"/>
<text x="50" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="fb" x="60" y="216" width="20" height="24"/>
<text x="70" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono tb">2</text>
<rect class="box" x="80" y="216" width="20" height="24"/>
<text x="90" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="100" y="216" width="20" height="24"/>
<text x="110" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="120" y="216" width="20" height="24"/>
<text x="130" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono tb">5</text>
<rect class="fk" x="140" y="216" width="20" height="24"/>
<text x="150" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="160" y="216" width="20" height="24"/>
<text x="170" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<rect class="box" x="180" y="216" width="20" height="24"/>
<text x="190" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">8</text>
<rect class="fb" x="200" y="216" width="20" height="24"/>
<text x="210" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono tb">9</text>
<rect class="box" x="220" y="216" width="20" height="24"/>
<text x="230" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">10</text>
<rect class="box" x="240" y="216" width="20" height="24"/>
<text x="250" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">11</text>
<rect class="fb" x="260" y="216" width="20" height="24"/>
<text x="270" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono tb">12</text>
<rect class="box" x="280" y="216" width="20" height="24"/>
<text x="290" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">13</text>
<rect class="box" x="300" y="216" width="20" height="24"/>
<text x="310" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">14</text>
<rect class="box" x="320" y="216" width="20" height="24"/>
<text x="330" y="228" text-anchor="middle" dominant-baseline="central" class="sm mono">15</text>
<path class="arw" d="M150,241 Q110,258.8 75.5,243.4"/>
<polygon class="ah" points="70.0,241.0 76.9,240.2 74.1,246.6"/>
<path class="arw" d="M150,241 Q180,255.6 204.6,243.6"/>
<polygon class="ah" points="210.0,241.0 206.1,246.8 203.1,240.5"/>
<path class="arw" d="M150,241 Q140,249.2 134.6,244.8"/>
<polygon class="ah" points="130.0,241.0 136.9,242.1 132.4,247.5"/>
<path class="arw" d="M150,241 Q210,265.2 264.4,243.2"/>
<polygon class="ah" points="270.0,241.0 265.7,246.5 263.1,240.0"/>
</svg>
<figcaption>同一個 4 塊的檔案：連續放、一塊接一塊串起來、或用一個索引區塊列出全部</figcaption>
</figure>

| 方法 | 怎麼記 | 優點 | 缺點 |
|---|---|---|---|
| 連續配置（contiguous） | 起點和長度 | 循序、隨機讀都快：第 $i$ 塊就在「起點 ＋ $i$」 | 外部碎片；檔案很難變大 |
| 鏈結配置（linked） | 每一塊存「下一塊在哪」 | 沒有外部碎片，檔案好變大 | 隨機讀要從頭一塊一塊走；一個指標壞掉，後面全斷 |
| 索引配置（indexed） | 一個索引區塊列出所有區塊 | 隨機讀快、沒有外部碎片 | 索引區塊要額外空間；大檔案要多層索引 |

**FAT**（file allocation table）是鏈結配置的變形：把每一塊的「下一塊」集中放在磁碟開頭的一張表，表可以整張讀進記憶體，隨機讀時在記憶體裡查表就好，不用真的去讀每一塊。下面的 i-node 就是索引配置，用多層索引支援大檔案。

<div class="mcq" data-ans="1" data-qid="u5-0-alloc" markdown="1">

**觀念題 2.** 一個 log 檔會一直往後面加資料、越變越大。哪一種配置方式最麻煩？

1. 連續配置
2. 鏈結配置
3. 索引配置
4. FAT

??? quiz "看解析"
    **A**。連續配置要求所有區塊連在一起，檔案後面的空間可能已經被別的檔案佔走，只好整個搬到更大的空洞去。鏈結配置和 FAT 只要接上任何一塊空的；索引配置只要在索引裡多記一塊。

</div>

#### 檔案的區塊放在哪：i-node

i-node 像一本書的**目錄頁**：前面幾格直接寫「第 1 章在第幾頁」（direct pointer），後面一格寫「其他章節的目錄在第幾頁」（indirect pointer），那一頁整頁都是指標。

**小例子**：區塊 1 KB、指標 4 bytes → 一個區塊可以放 $1024/4=256$ 個指標。

| 種類 | 可以指到幾個資料區塊 | 容量 |
|---|---|---|
| 12 個 direct | 12 | 12 KB |
| single indirect | 256 | 256 KB |
| double indirect | $256^2$ | 64 MB |

小檔案只用 direct pointer，讀取很快；大檔案才用到間接區塊。

<div class="mcq" data-ans="3" data-qid="u5-0-inode" markdown="1">

**觀念題 3.** 用上表的 i-node（區塊 1 KB、12 個 direct、指標 4 bytes），一個 300 KB 的檔案會用到哪幾種指標？

1. 只有 direct
2. direct 和 single indirect
3. direct、single indirect 和 double indirect
4. 只有 double indirect

??? quiz "看解析"
    **C**。direct 管前 12 KB，single indirect 再管 256 KB，加起來只有 268 KB，不夠 300 KB，剩下的 32 KB 要用到 double indirect。檔案一定從 direct 開始用，用完才往下一層。

</div>

#### 最大檔案還有第二個上限：指標寫得下幾個區塊

指標存的是**區塊編號**。$p$ bytes 的指標只有 $8p$ 個 bit，最多寫得出 $2^{8p}$ 種編號，也就是磁碟最多只能有 $2^{8p}$ 個區塊。一個檔案不可能用到比這還多的區塊，所以

最大檔案 ＝ min（i-node 結構算出的資料區塊數，$2^{8p}$）× 區塊大小。

**例子**：區塊 8 KB、指標 4 bytes，i-node 有 12 個 direct 和 single、double、triple indirect 各一個。

- **i-node 結構的上限（約 64 TB）**：一塊放 $8192\div4=2^{11}$ 個指標，資料區塊 $12+2^{11}+2^{22}+2^{33}\approx2^{33}$ 個，乘 8 KB ＝ $2^{46}$ B。
- **指標的上限（32 TB）**：4 bytes ＝ 32 bit，最多 $2^{32}$ 個區塊，乘 8 KB ＝ $2^{45}$ B。
- **答案（約 32 TB）**：兩個取小的。

指標 8 bytes 時，$2^{64}$ 遠大於結構算出的區塊數，這一條就不會卡住（[111 Q5](#ex-111-q5) 就是這種情況）。

!!! trap "作答時兩個都寫"
    很多解答只算 i-node 結構。最保險的寫法：先算結構的上限，再補一句「指標只有 32 bit，最多 $2^{32}$ 個區塊，所以實際最大是 $2^{32}\times$ 區塊大小」，兩個取小的。練習見 [5.7](#u5-drill)「i-node 最大檔案」的最後兩題。

<div class="mcq" data-ans="2" data-qid="u5-0-ptr" markdown="1">

**觀念題 4.** 區塊編號用 2 bytes 的指標存，區塊 1 KB。這個檔案系統最大能管多大的磁碟？

1. 64 KB
2. 64 MB
3. 4 GB
4. 2 MB

??? quiz "看解析"
    **B**。2 bytes ＝ 16 bit，只寫得出 $2^{16}=65536$ 個區塊編號，乘 1 KB ＝ 64 MB。磁碟再大，多出來的區塊也沒有編號可以用，檔案當然也不可能超過這個大小。

</div>

#### RAID：用多顆硬碟換速度或安全

- **RAID 0**（striping）：資料分散在多顆，同時讀寫比較快，但任何一顆壞掉資料就毀了。
- **RAID 1**（mirroring）：每份資料存兩份，壞一顆沒關係，但容量剩一半。
- **RAID 5**（分散的 parity）：多存一份 XOR 校驗。

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="RAID 0：A1、A3 在第一顆，A2、A4 在第二顆，分散存放。RAID 1：兩顆存一模一樣的 A1、A2。RAID 5：三顆硬碟，每一列有兩個資料區塊和一個 parity，parity 輪流放在不同顆。">
<rect class="box" x="24" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="28" y="36" width="28" height="18" rx="3"/>
<text x="42" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="28" y="58" width="28" height="18" rx="3"/>
<text x="42" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<rect class="fb" x="28" y="80" width="28" height="18" rx="3"/>
<text x="42" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A5</text>
<rect class="box" x="66" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="70" y="36" width="28" height="18" rx="3"/>
<text x="84" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="70" y="58" width="28" height="18" rx="3"/>
<text x="84" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A4</text>
<rect class="fb" x="70" y="80" width="28" height="18" rx="3"/>
<text x="84" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A6</text>
<text x="63" y="16" text-anchor="middle" dominant-baseline="central" class="sm mono">RAID 0</text>
<text x="63" y="130" text-anchor="middle" dominant-baseline="central" class="sm">分散：快</text>
<text x="63" y="148" text-anchor="middle" dominant-baseline="central" class="sm">壞一顆就全毀</text>
<rect class="box" x="120" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="124" y="36" width="28" height="18" rx="3"/>
<text x="138" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="124" y="58" width="28" height="18" rx="3"/>
<text x="138" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="124" y="80" width="28" height="18" rx="3"/>
<text x="138" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<rect class="box" x="162" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="166" y="36" width="28" height="18" rx="3"/>
<text x="180" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="166" y="58" width="28" height="18" rx="3"/>
<text x="180" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="166" y="80" width="28" height="18" rx="3"/>
<text x="180" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<text x="159" y="16" text-anchor="middle" dominant-baseline="central" class="sm mono">RAID 1</text>
<text x="159" y="130" text-anchor="middle" dominant-baseline="central" class="sm">鏡像：存兩份</text>
<text x="159" y="148" text-anchor="middle" dominant-baseline="central" class="sm">容量剩一半</text>
<rect class="box" x="216" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="220" y="36" width="28" height="18" rx="3"/>
<text x="234" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="220" y="58" width="28" height="18" rx="3"/>
<text x="234" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">B1</text>
<rect class="fk" x="220" y="80" width="28" height="18" rx="3"/>
<text x="234" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono ">Pc</text>
<rect class="box" x="258" y="30" width="36" height="78" rx="10"/>
<rect class="fb" x="262" y="36" width="28" height="18" rx="3"/>
<text x="276" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fk" x="262" y="58" width="28" height="18" rx="3"/>
<text x="276" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono ">Pb</text>
<rect class="fb" x="262" y="80" width="28" height="18" rx="3"/>
<text x="276" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">C1</text>
<rect class="box" x="300" y="30" width="36" height="78" rx="10"/>
<rect class="fk" x="304" y="36" width="28" height="18" rx="3"/>
<text x="318" y="45" text-anchor="middle" dominant-baseline="central" class="sm mono ">Pa</text>
<rect class="fb" x="304" y="58" width="28" height="18" rx="3"/>
<text x="318" y="67" text-anchor="middle" dominant-baseline="central" class="sm mono tb">B2</text>
<rect class="fb" x="304" y="80" width="28" height="18" rx="3"/>
<text x="318" y="89" text-anchor="middle" dominant-baseline="central" class="sm mono tb">C2</text>
<text x="276" y="16" text-anchor="middle" dominant-baseline="central" class="sm mono">RAID 5</text>
<text x="276" y="130" text-anchor="middle" dominant-baseline="central" class="sm">parity 輪流放</text>
<text x="276" y="148" text-anchor="middle" dominant-baseline="central" class="sm">能壞一顆</text>
<rect class="fk" x="110" y="172" width="14" height="14"/>
<text x="130" y="179" text-anchor="start" dominant-baseline="central" class="sm">P：parity（XOR）</text>
</svg>
<figcaption>RAID 5 的 parity 輪流放在不同顆：每次寫入都要更新 parity，集中在一顆會變成瓶頸</figcaption>
</figure>

**XOR 為什麼能救回資料**：資料 1100 和 1010，parity ＝ 1100 XOR 1010 ＝ 0110。第二顆壞了，把剩下的 XOR 起來：1100 XOR 0110 ＝ 1010，就是原本的資料。RAID 6 再多一份不同算法的校驗（P＋Q），可以同時壞兩顆。

<div class="mcq" data-ans="2" data-qid="u5-0-raid" markdown="1">

**觀念題 5.** 只有兩顆一樣大的硬碟，想要「任何一顆壞掉，資料都還在」。要用哪一種 RAID？可用容量剩多少？

1. RAID 0，兩顆的容量全部
2. RAID 1，一顆的容量
3. RAID 5，一顆半的容量
4. RAID 6，一顆的容量

??? quiz "看解析"
    **B**。RAID 1 兩顆存一模一樣的資料，壞一顆還有另一份，代價是容量剩一半。RAID 0 壞一顆就全毀；RAID 5 至少要 3 顆、RAID 6 至少要 4 顆。

</div>

!!! key "儲存與檔案題要做什麼"
    | 題目問 | 怎麼做 |
    |---|---|
    | 讀一個區塊多久 | seek ＋ 平均 rotational latency（轉半圈）＋ transfer |
    | i-node 最大檔案 | 一塊放幾個指標 $k$ ＝ 區塊大小 ÷ 指標大小；資料區塊數 ＝ direct 個數 ＋ $k$ ＋ $k^2$ ＋ $k^3$；再和指標寫得下的 $2^{8p}$ 塊取小的 |
    | 三種配置方式比較 | 連續：快但有碎片；鏈結：好長大但隨機讀慢；索引：隨機讀快但要索引區塊 |
    | RAID 能壞幾顆、容量剩多少 | RAID 0 不能壞；RAID 1 剩一半；RAID 5 能壞 1 顆，剩 $\frac{n-1}{n}$；RAID 6 能壞 2 顆 |
    | 磁碟排程總距離 | 照演算法排出順序，相鄰的相減再加總（[5.4](#u5-sched)） |

    名詞對照：seek time（尋軌時間）、rotational latency（旋轉延遲）、transfer time（傳輸時間）、i-node（索引節點）、striping（分散存放）、mirroring（鏡像）、parity（同位）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記（資工所考生整理）**：[I/O 運作方式、Interrupt 與 DMA](https://saberliou.github.io/PrepareCSEMaster/OperatingSystem/Chapter02.html)：polling、interrupt、DMA 的比較，對應 5.3 的 I/O 名詞。
    - **講義**：[周志遠講義下載頁](https://ocw.nthu.edu.tw/ocw/index.php?page=course_news_content&cid=141&id=999)的檔案系統與 secondary-storage 章節。
    - **練習（英文）**：恐龍書官網的 [Mass-Storage 習題](https://www.os-book.com/OS10/regular-exercises/PDF-regular-exer-dir/11.pdf)。

#### 換你試試

**T-1.** 10000 RPM 的硬碟，平均 rotational latency？

??? quiz "看答案"
    10000 RPM ＝ 每分鐘 10000 圈，一圈 $\frac{60}{10000}$ 秒 $=0.006$ 秒 ＝ 6 ms。要讀的位置平均在半圈外 → 平均 rotational latency **3 ms**。

**T-2.** 資料 0101 和 0011，parity 是多少？如果 0101 那顆壞了，怎麼救回來？

??? quiz "看答案"
    XOR 是「一樣得 0、不一樣得 1」，一位一位算：

    - parity ＝ `0101` XOR `0011` ＝ **`0110`**
    - 0101 那顆壞了：把剩下的 XOR 起來，`0011` XOR `0110` ＝ **`0101`**，救回來了

    原理：$a\oplus b\oplus b=a$，同一個值 XOR 兩次會抵銷。

**T-3.** 區塊 4 KB、指標 4 bytes，single indirect 可以多指到多少容量？

??? quiz "看答案"
    一個 4 KB 的區塊可以放 $4096\div4=1024$ 個指標，每個指標指到一個 4 KB 的資料區塊：$1024\times4\text{ KB}=4096\text{ KB}=$ **4 MB**。

### 5.1 檔案系統 {#u5-1}

考古題考過的檔案系統觀念，這一節一個一個講清楚。每個觀念後面都接一題**觀念題**：先自己想、寫在手寫板上，再打開答案。

| 觀念 | 考過的題目 |
|---|---|
| 檔案的定義、volume | [115 Q1h](#ex-115-q1h)、[113 Q8f](#ex-113-q8f) 填空 |
| 檔案的屬性、FCB | [114 Q5a](#ex-114-q5a)；[102 Q6(5)](#ex-102-q6-5) 選擇 |
| 三種存取方式、consistency semantics | [112 Q7](#ex-112-q7) |
| i-node 的最小、最大檔案 | [111 Q5、103 Q4、106 Q4、110 Q4](#ex-111-q5) |

#### 檔案和 volume（115 Q1h、113 Q8f）

- **檔案**：記錄在次要儲存裝置上、**有名字（named）**的一組相關資訊。從使用者的角度，資料一定要放在某個檔案裡，才寫得進磁碟。
- **volume**：任何**含有一個檔案系統**的東西。一顆硬碟可以切成好幾個 partition，各放一個檔案系統（好幾個 volume）；反過來，RAID 把好幾顆硬碟合起來，上面也可以只有一個 volume。

<div id="ex-115-q1h"></div>

!!! example "115 Q1h（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (h) File is a \_\_\_\_\_\_ collection of related information that is recorded on secondary storage.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(h) 說：檔案（file）是一種 ＿＿ 的相關資訊集合（collection of related information），記錄在次要儲存裝置（secondary storage）上。問空格填什麼。

    **怎麼解**　空格在 a 和 collection 中間，要填一個形容詞。檔案跟一堆散落的資料差在哪裡？使用者要能**叫得出它**，才找得到、打得開，所以檔案一定有名字。

    **詳解**　答案是 **named**。恐龍書的定義：A file is a named collection of related information that is recorded on secondary storage. 從使用者的角度，檔案是次要儲存上最小的邏輯單位：資料一定要放進某個檔案，才寫得進磁碟。名字是給人用的，系統內部另外用 identifier（唯一的編號）認檔案（下面 [114 Q5a](#ex-114-q5a) 的屬性）。

<div class="vq" data-qid="v-115-q1h" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1h.** 同樣是檔案系統的名詞填空，改問記錄所有檔案資訊的結構。

<div class="en-q" markdown="1">

Fill in the blank: Information about all files is kept in the \_\_\_\_\_\_ structure, which resides on the same device as the files themselves. Typically, each entry of it consists of a file's name and its unique identifier, and the identifier in turn locates the other file attributes.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　檔案存在磁碟上，要找到它，得先有一份「名字 → 檔案在哪裡」的清單。

    **詳解**　答案是 **directory**（directory structure）。目錄的每一筆（directory entry）通常記檔名和檔案唯一的 identifier，再用 identifier 找到檔案的其他屬性（UNIX 就是 i-node）。目錄本身也存在次要儲存裝置上，跟它管的檔案放在同一個裝置。

    **答案**：directory。

</div>

<div id="ex-113-q8f"></div>

!!! example "113 Q8f（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (f) Any entity containing a file system is generally known as a \_\_\_\_\_\_.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(f) 說：任何含有一個檔案系統的東西（any entity containing a file system），一般都叫做 ＿＿。

    **怎麼解**　關鍵字是 any entity：不管它實際上是一個 partition、一整顆硬碟，還是好幾顆硬碟組成的 RAID，只要上面有一個檔案系統就算。這個不管實體是什麼的總稱，就是上面講的 volume。

    **詳解**　答案是 **volume**。volume 可以是一個裝置的一部分（partition）、一整個裝置，或好幾個裝置連成的 RAID。所以一顆硬碟切成三個 partition、各放一個檔案系統，就是三個 volume；四顆硬碟組成一個 RAID、上面只有一個檔案系統，就是一個 volume。

<div class="vq" data-qid="v-113-q8f" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8f.** 同樣是 volume，改成給一組磁碟的配置，數數看有幾個 volume。

<div class="en-q" markdown="1">

A server has five disks. Disk 1 is divided into three partitions: partitions 1 and 3 each hold a file system, and partition 2 is a raw partition used as swap space. Disks 2–5 are combined into one RAID array that holds a single file system. Using the definition "an entity containing a file system," how many volumes does the server have?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　volume 看的是「上面有沒有一個檔案系統」，不管實體是 partition、整顆硬碟還是 RAID。一個一個檢查。

    **詳解**

    - 磁碟 1 的 partition 1、partition 3：各有一個檔案系統，各算一個 volume。
    - partition 2：raw partition，沒有檔案系統（swap space 由 swap-space manager 直接管理），不算 volume。
    - 磁碟 2～5 組成的 RAID：四顆硬碟上只有一個檔案系統，算一個 volume。

    共 **3 個** volume。

    **答案**：3 個。

</div>

<div class="mcq" data-ans="2" data-qid="u5-1-vol" markdown="1">

**觀念題 6.** 關於 volume，下面哪一句對？

1. 一個 volume 一定是一整顆硬碟
2. volume 可以只是一個 partition，也可以跨好幾顆硬碟
3. 一個 volume 只能放一個檔案
4. volume 就是目錄

??? quiz "看解析"
    **B**。volume 看的是「裡面有沒有一個檔案系統」，跟實體硬碟幾顆無關。

</div>

#### 檔案的屬性和 FCB（114 Q5a、102 Q6(5)）

<div id="ex-114-q5a"></div>

!!! example "114 Q5a（6%）"
    <div class="en-q" markdown="1">

    5\. (a) (6%) In addition to the name, what are the other six common attributes of a file? Please briefly explain these attributes.

    <div class="dim" markdown="1">

    (b) (4%) Please explain how the interrupt chaining method works.

    </div>

    </div>

    **這題在問什麼**　檔案除了名字（name）之外，還有哪六種常見的屬性（attributes），每種都要簡單解釋。6 分六種，每種 1 分：寫出名稱，再一句話說它記什麼。淡色的 (b) 問 interrupt chaining，在 [5.3](#ex-114-q5b)。

    **怎麼解**　照恐龍書列的順序背，加上名字一共七種：name、identifier、type、location、size、protection、timestamps and user identification。可以想成一串問題：系統怎麼認它（identifier）、什麼種類（type）、放在哪裡（location）、多大（size）、誰能用（protection）、什麼時候被誰動過（timestamps and user identification）。

    **詳解**

    1. **identifier**：檔案系統內部用來認檔案的唯一編號（通常是一個數字），給系統用、人看不懂；name 才是給人看的。
    2. **type**：檔案的種類（例如執行檔、文字檔），給支援多種檔案類型的系統用。
    3. **location**：指到檔案放在哪個裝置、裝置上的哪個位置。
    4. **size**：檔案目前的大小（以 bytes、words 或 blocks 計），也可能記允許的最大大小。
    5. **protection**：存取控制的資訊，決定誰可以讀、寫、執行這個檔案。
    6. **timestamps and user identification**：建立、最後修改、最後使用的時間，以及使用者（例如擁有者）的資料。這些資料用在保護、安全和監控使用情形。

<div class="vq mcq" data-ans="3" data-qid="v-114-q5a" markdown="1">

**變化題 114 Q5a.** 同樣是檔案的屬性，改成從一行 `ls -l` 的輸出，找出哪個屬性沒有顯示。

<div class="en-q" markdown="1">

On a UNIX system, the command `ls -l` prints the following line. Which of the following file attributes does this line NOT show?

```
-rw-r----- 1 user1 staff 4096 Mar 3 10:15 notes.txt
```

</div>

1. Protection
2. Size
3. Identifier
4. Time stamp

??? quiz "看答案"
    **怎麼解**　把這一行一段一段對到屬性：種類和權限、連結數、擁有者、群組、大小、時間、名字。沒對到的就是答案。

    **詳解**

    - `-`：檔案的種類（type），`-` 是一般檔案，`d` 是目錄。
    - `rw-r-----`：protection，擁有者可以讀寫、同群組可以讀、其他人不能用。
    - `1`：有幾個 hard link 指到這個檔案。
    - `user1`、`staff`：擁有者和群組（user identification）。
    - `4096`：size，4096 bytes。
    - `Mar 3 10:15`：最後修改的時間（time stamp）。
    - `notes.txt`：name。

    **identifier**（檔案系統內部的編號，UNIX 是 i-node 號碼）沒有顯示，要用 `ls -i` 才看得到。location（資料區塊在哪裡）也沒有顯示，它記在 i-node 裡。

    **答案**：C（identifier）。

</div>

這些屬性放在每個檔案的 **FCB**（file control block）裡；UNIX 的 FCB 就是 i-node。名字不在 i-node 裡，而是在**目錄**裡：目錄的每一格記「檔名 → i-node 編號」。所以同一個檔案可以在不同目錄有不同的名字（[5.5](#u5-more) 的 link）。

<div id="ex-102-q6-5"></div>

!!! example "102 Q6(5)（2%）"
    <div class="en-q" markdown="1">

    6\. **Choice questions (total 10%; each subquestion deserves 2%):**

    Please select the **BEST ONE ANSWER** for each subquestion from the following box:

    <div class="opts"><span>A. page fault</span><span>B. process</span><span>C. page replacement</span><span>D. worm</span><span>E. virus</span><span>F. authentication</span><span>G. Trojan horse</span><span>H. encryption</span><span>I. class</span><span>J. bnode</span><span>K. demand paging</span><span>L. inode</span><span>M. thread</span><span>N. cnode</span><span>O. decryption</span></div>

    <div class="dim" markdown="1">

    (1) The smallest unit of CPU utilization, which can be executed independently by OS

    (2) The technique that loads pages only as they are needed

    (3) A code fragment embedded in a legitimate program, which is designed to self-replicate & infect other programs

    (4) The security technique that supports nonrepudiation

    </div>

    (5) A file-control block in most UNIX file systems

    </div>

    **這題在問什麼**　第 6 題是選擇題：框框裡有 15 個名詞（A～O），5 個小題各給一段描述，從框框裡選出最符合的一個（the BEST ONE ANSWER），每小題 2 分。(5) 問：大多數 UNIX 檔案系統裡的 file-control block（FCB）叫什麼。淡色的小題在別的單元：(1) 在 [1.1](#ex-102-q6-1)、(2) 在 [4.0](#ex-102-q6-2)、(3) 在 [6.0](#ex-102-q6-3)、(4) 在 [6.2](#ex-102-q6-4)。

    **怎麼解**　FCB 是每個檔案一份、記錄檔案屬性和資料區塊位置的結構（上面那一段）。框框裡跟它長得像的有 J. bnode、L. inode、N. cnode，恐龍書講 UNIX 時用的名字是 inode。

    **詳解**　答案是 **L. inode**。UNIX 每個檔案有一個 i-node，記錄擁有者、權限、大小、時間，以及資料區塊在哪裡（direct 和 indirect pointer，[5.0](#u5-0)）。檔名不在 i-node 裡，而在目錄裡。Windows 的 NTFS 則把這些資訊放在 master file table 的一筆記錄裡。

<div class="vq mcq" data-ans="4" data-qid="v-102-q6-5" markdown="1">

**變化題 102 Q6(5).** 同樣是 UNIX 的 inode，改問哪一項資訊不在 inode 裡。

<div class="en-q" markdown="1">

Which of the following is NOT stored in a UNIX i-node?

</div>

1. The size of the file
2. The owner and the access permissions
3. Pointers to the file's data blocks
4. The name of the file

??? quiz "看答案"
    **怎麼解**　i-node 是 UNIX 的 FCB，記的是檔案本身的屬性和資料放在哪裡。想想一個檔案可以有幾個名字。

    **詳解**　檔名放在**目錄**裡：目錄的每一筆是（檔名, i-node 號碼）。同一個 i-node 可以被好幾筆目錄項目指到（hard link），所以一個檔案可以有好幾個名字；名字如果放在 i-node 裡就做不到。其他三項都在 i-node 裡：大小、擁有者和權限、時間，以及 direct、indirect 指標。

    **答案**：D（檔名）。

</div>

<div class="mcq" data-ans="2" data-qid="u5-1-attr" markdown="1">

**觀念題 7.** UNIX 裡，檔名存在哪裡？大小、權限、修改時間這些屬性呢？

1. 都在 i-node
2. 檔名在目錄裡，其他屬性在 i-node
3. 都在檔案的第一個資料區塊
4. 都在 open-file table

??? quiz "看解析"
    **B**。目錄只記「名字 → i-node 編號」，屬性和資料區塊的位置都在 i-node。open-file table 只在檔案開著時，暫時記一份放在記憶體裡（[5.5](#u5-more)）。

</div>

#### 存取方式和 consistency semantics（112 Q7）

**三種存取方式：怎麼找到要讀的那一筆**

一個檔案可以看成一筆一筆（或一塊一塊）排好的資料。作業系統替每個開著的檔案記一個 **file pointer**（檔案指標），指著下一次要讀寫的位置。三種存取方式的差別，在**怎麼找到要的那一筆**：

<figure class="fig">
<svg viewBox="0 0 360 228" role="img" aria-label="三種存取方式都要讀第 5 塊。sequential 從第 0 塊一塊一塊往後讀；direct 直接跳到第 5 塊；indexed 先在索引表查到 B12 在第 5 塊，再跳過去。">
<text x="8" y="24" text-anchor="start" dominant-baseline="central" class="sm mono">sequential</text>
<text x="8" y="42" text-anchor="start" dominant-baseline="central" class="sm">一塊一塊往後</text>
<rect class="box" x="116" y="14" width="26" height="24" rx="3"/>
<text x="129" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="145" y="14" width="26" height="24" rx="3"/>
<text x="158" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="174" y="14" width="26" height="24" rx="3"/>
<text x="187" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="203" y="14" width="26" height="24" rx="3"/>
<text x="216" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="232" y="14" width="26" height="24" rx="3"/>
<text x="245" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="261" y="14" width="26" height="24" rx="3"/>
<text x="274" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="290" y="14" width="26" height="24" rx="3"/>
<text x="303" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="319" y="14" width="26" height="24" rx="3"/>
<text x="332" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<line class="arw-b" x1="133" y1="48" x2="148" y2="48"/>
<polygon class="ah-b" points="154,48 148,51.3 148,44.7"/>
<line class="arw-b" x1="162" y1="48" x2="177" y2="48"/>
<polygon class="ah-b" points="183,48 177,51.3 177,44.7"/>
<line class="arw-b" x1="191" y1="48" x2="206" y2="48"/>
<polygon class="ah-b" points="212,48 206,51.3 206,44.7"/>
<line class="arw-b" x1="220" y1="48" x2="235" y2="48"/>
<polygon class="ah-b" points="241,48 235,51.3 235,44.7"/>
<line class="arw-b" x1="249" y1="48" x2="264" y2="48"/>
<polygon class="ah-b" points="270,48 264,51.3 264,44.7"/>
<text x="8" y="96" text-anchor="start" dominant-baseline="central" class="sm mono">direct</text>
<text x="8" y="114" text-anchor="start" dominant-baseline="central" class="sm">算出位置直接跳</text>
<rect class="box" x="116" y="98" width="26" height="24" rx="3"/>
<text x="129" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="145" y="98" width="26" height="24" rx="3"/>
<text x="158" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="174" y="98" width="26" height="24" rx="3"/>
<text x="187" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="203" y="98" width="26" height="24" rx="3"/>
<text x="216" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="232" y="98" width="26" height="24" rx="3"/>
<text x="245" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="261" y="98" width="26" height="24" rx="3"/>
<text x="274" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="290" y="98" width="26" height="24" rx="3"/>
<text x="303" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="319" y="98" width="26" height="24" rx="3"/>
<text x="332" y="110" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<polygon class="ah-b" points="274,97 269.1,88 278.9,88"/>
<path class="lb" d="M129,97 L129,80 L274,80 L274,88"/>
<text x="201.5" y="70" text-anchor="middle" dominant-baseline="central" class="sm mono">read 5</text>
<text x="8" y="142" text-anchor="start" dominant-baseline="central" class="sm">indexed：先查索引表</text>
<rect class="box" x="8" y="154" width="84" height="66" rx="6"/>
<text x="50" y="166" text-anchor="middle" dominant-baseline="central" class="sm">索引表</text>
<text x="50" y="184" text-anchor="middle" dominant-baseline="central" class="sm mono">A07 → 2</text>
<rect class="fk" x="12" y="193" width="76" height="18" rx="3"/>
<text x="50" y="202" text-anchor="middle" dominant-baseline="central" class="sm mono">B12 → 5</text>
<rect class="box" x="116" y="160" width="26" height="24" rx="3"/>
<text x="129" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<rect class="box" x="145" y="160" width="26" height="24" rx="3"/>
<text x="158" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">1</text>
<rect class="box" x="174" y="160" width="26" height="24" rx="3"/>
<text x="187" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">2</text>
<rect class="box" x="203" y="160" width="26" height="24" rx="3"/>
<text x="216" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">3</text>
<rect class="box" x="232" y="160" width="26" height="24" rx="3"/>
<text x="245" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">4</text>
<rect class="fb" x="261" y="160" width="26" height="24" rx="3"/>
<text x="274" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">5</text>
<rect class="box" x="290" y="160" width="26" height="24" rx="3"/>
<text x="303" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">6</text>
<rect class="box" x="319" y="160" width="26" height="24" rx="3"/>
<text x="332" y="172" text-anchor="middle" dominant-baseline="central" class="sm mono">7</text>
<polygon class="ah-b" points="274,185 278.9,194 269.1,194"/>
<path class="lb" d="M88,202 L274,202 L274,194"/>
</svg>
<figcaption>要讀第 5 塊：sequential 要先經過 0～4；direct 直接算出第 5 塊在哪；indexed 用關鍵字（學號 B12）在索引表查到第 5 塊，再跳過去。</figcaption>
</figure>

- **sequential（循序存取）**：只能從目前的位置往後，一筆接一筆讀，讀完 file pointer 自動往後移。要讀第 5 塊，得先經過第 0～4 塊，像錄音帶。
- **direct（直接存取）**：每一塊的長度固定，第 $n$ 塊在哪裡可以直接算出來（從第 ${n\times\text{每塊大小}}$ 個 byte 開始），想讀哪一塊就直接跳過去，像選 CD 的第幾首歌。
- **indexed（索引存取）**：另外建一張**索引表**，記「關鍵字在第幾塊」。只知道學號、不知道它在第幾塊時，先查索引表找到位置，再直接跳過去，像查書後面的索引。

**consistency semantics：很多人同時開同一個檔案**

A 正在改一個檔案，B 也開著同一個檔案。A 寫進去的東西，B **什麼時候**看得到？規定這件事的規則叫 **consistency semantics**（一致性語意）。

<figure class="fig">
<svg viewBox="0 0 360 206" role="img" aria-label="一致性語意的時間線：A 開檔、寫入新內容、關檔；B 在 A 關檔前就開著，UNIX semantics 下讀到新的，session semantics 下讀到舊的；C 在 A 關檔後才開，兩種都讀到新的。">
<text x="14" y="34" text-anchor="start" dominant-baseline="central">A</text>
<rect class="fb" x="50" y="27" width="230" height="14" rx="4"/>
<rect class="fk" x="104" y="22" width="12" height="24" rx="2"/>
<text x="110" y="12" text-anchor="middle" dominant-baseline="central" class="sm">寫入新內容</text>
<text x="50" y="56" text-anchor="middle" dominant-baseline="central" class="sm">開檔</text>
<text x="280" y="56" text-anchor="middle" dominant-baseline="central" class="sm">關檔</text>
<line class="dash" x1="280" y1="66" x2="280" y2="146"/>
<text x="14" y="96" text-anchor="start" dominant-baseline="central">B</text>
<rect class="fb" x="80" y="89" width="270" height="14" rx="4"/>
<circle class="fk" cx="150" cy="96" r="6"/>
<text x="158" y="76" text-anchor="start" dominant-baseline="central" class="sm tc">UNIX：讀到新的</text>
<text x="158" y="117" text-anchor="start" dominant-baseline="central" class="sm tt">session：讀到舊的</text>
<text x="14" y="160" text-anchor="start" dominant-baseline="central">C</text>
<rect class="fb" x="300" y="153" width="50" height="14" rx="4"/>
<circle class="fk" cx="325" cy="160" r="6"/>
<text x="350" y="182" text-anchor="end" dominant-baseline="central" class="sm tc">兩種都讀到新的</text>
<text x="10" y="194" text-anchor="start" dominant-baseline="central" class="sm">時間 →</text>
</svg>
<figcaption>藍條是每個人從開檔到關檔的這段時間（一個 session），圓點是讀取。A 關檔之前，B 讀到什麼要看用哪一種 semantics；A 關檔之後才開檔的 C，兩種都讀到新的。</figcaption>
</figure>

- **UNIX semantics**：A 一寫進去，其他開著這個檔案的人下一次讀就看到新的內容。
- **session semantics**：從開檔到關檔叫一個 **session**。A 的修改要等 A **關檔**才生效，而且只有**之後才開檔**的人（圖裡的 C）看得到；A 關檔前就開著的 B，看到的還是舊的。分散式檔案系統 AFS 用這一種，因為每台電腦各有一份副本，不可能每寫一個字就通知所有人。
- **immutable-shared-files semantics**：檔案一旦宣告成共享，就不能再改，自然沒有「誰什麼時候看到」的問題。

<div id="ex-112-q7"></div>

!!! example "112 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (a) (6%) Explain sequential, direct, and index accesses for a file.

    (b) (4%) What are consistency semantics for a file system?

    </div>

    **這題在問什麼**　兩小題：

    - (a) 6 分：解釋存取檔案的三種方式：sequential、direct、index（indexed）access，每種 2 分。
    - (b) 4 分：檔案系統的 consistency semantics 是什麼。

    **怎麼解**

    1. (a) 三種的差別在「怎麼找到要讀的那一筆」：照順序往下讀、直接算出位置、先查索引。每種寫怎麼存取，再寫適合什麼用途。
    2. (b) 先寫定義：好幾個使用者同時存取同一個檔案時，一個人的修改**什麼時候**讓別人看到。再舉兩三種實際的 semantics 當例子。

    **詳解**

    **(a)**

    - **sequential access**：照順序一筆接一筆處理。read next 讀下一筆，file pointer 自動往後移；write next 寫在檔案尾端。像錄音帶，要讀後面的資料得先經過前面的。編輯器、編譯器大多這樣讀檔案。
    - **direct access**（relative access）：檔案看成一個一個編了號的固定長度區塊（或記錄），可以直接讀寫第 $n$ 塊（read n、write n），不用經過前面的。適合資料庫：查詢時直接算出那一筆在第幾塊。
    - **index access**：另外建一個索引（index），裡面放關鍵字（key）和指到區塊的指標。要找某一筆時，先在索引裡查到指標，再用指標直接讀那一塊。檔案很大時索引也很大，可以再替索引建一層索引。

    **(b)** consistency semantics 規定：好幾個使用者同時存取同一個共享的檔案時，一個使用者對資料的修改，**什麼時候**會被其他使用者看到。常見的三種：

    - **UNIX semantics**：寫入後，其他開著同一個檔案的使用者**立刻**看得到；也可以讓大家共用同一個 file pointer。
    - **session semantics**（AFS 用）：寫入時別人看不到；檔案**關閉**之後，**之後才開檔**的使用者才看得到，已經開著的人還是看舊的。
    - **immutable-shared-files semantics**：檔案一旦宣告成共享，就不能再修改，名字和內容都固定。

<div class="vq" data-qid="v-112-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q7.** 同樣是 sequential 和 direct access，改成算出某一筆記錄在哪一塊，比較兩種方式要讀幾塊。另外 [5.8 考古變化 7](#q-u5-exam-7) 也改自這題。

<div class="en-q" markdown="1">

A file consists of fixed-length 128-byte records stored one after another in 4,096-byte blocks; block 0 holds records 0–31.

(a) With direct access, which block holds record 1000, and at what byte offset within the block does the record start?

(b) With sequential access starting from the beginning of the file, how many blocks must be read to reach record 1000? How many with direct access?

(c) Which access method fits a compiler reading a source file, and which fits an airline reservation system looking up the record of one flight?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 一塊放 ${4096\div128=32}$ 筆。
    2. 第 $n$ 筆在第 ${\lfloor n/32\rfloor}$ 塊，是塊裡的第 ${n\bmod32}$ 筆，offset ＝ 這個數字 × 128。
    3. 循序存取要從第 0 塊一路讀到那一塊。

    **詳解**

    **(a)** ${1000=32\times31+8}$，記錄 1000 在**第 31 塊**，是塊裡的第 8 筆（從 0 算），offset ＝ ${8\times128=1024}$ bytes。

    **(b)** 循序存取要讀第 0～31 塊，共 **32 塊**；direct access 直接算出第 31 塊，只讀 **1 塊**。

    **(c)** 編譯器從頭到尾讀原始碼，用 sequential access。訂位系統要直接找到某個航班的那一筆，用 direct access（或先查索引、再用指標直接讀那一塊的 index access）。

    **答案**：(a) 第 31 塊，offset 1024 bytes；(b) 循序 32 塊，direct 1 塊；(c) 編譯器用 sequential，訂位系統用 direct（或 index）。

</div>

- **direct 和 indexed 的差別**：direct 要知道「第幾筆」才能直接算出位置；indexed 是用**關鍵字**（例如學號）先查索引，再找到那一筆。
- **session**：從 `open()` 到 `close()` 這一段。session semantics 下，A 的修改要等 A 關檔，而且別人**之後重新開檔**才看得到。

<div class="mcq" data-ans="3" data-qid="u5-1-access" markdown="1">

**觀念題 8.** 要在一個很大的檔案裡，依照「學號」找某個學生的資料，又不想從頭讀到尾。哪一種存取方式最適合？

1. sequential
2. direct（但不知道是第幾筆）
3. indexed
4. 三種都一樣

??? quiz "看解析"
    **C**。只知道學號、不知道是第幾筆，direct 算不出位置；indexed 先在索引裡用學號找到那一筆的位置，再直接讀。sequential 要從頭讀到找到為止。

</div>

<div class="mcq" data-ans="2" data-qid="u5-1-sem" markdown="1">

**觀念題 9.** 系統用 session semantics。A 開檔、寫入、還沒關檔；這時 B 開同一個檔案來讀。B 看到什麼？

1. 立刻看到 A 寫的內容
2. 看不到；要等 A 關檔後，B 重新開檔才看得到
3. 檔案被鎖住，B 開不了
4. 看到 A 寫到一半的內容

??? quiz "看解析"
    **B**。session semantics 的修改以 session 為單位：A 關檔時才生效，而且只有之後新開的 session 看得到。A 是 UNIX semantics。

</div>

#### i-node 的最小、最大檔案（111 Q5、103 Q4、106 Q4、110 Q4）

<div id="ex-111-q5"></div>

!!! example "111 Q5（10%）、103 Q4（10%）、106 Q4（10%）、110 Q4（10%）"
    <div class="en-q" markdown="1">

    5\. Given an *i*-node with ten direct blocks and three levels of indirect blocks and assuming that the sizes of a pointer and a block are, respectively, 8 bytes and 8 Kbytes, answer the following questions.

    (a) (5%) How many blocks are needed for the smallest file?

    (b) (5%) How many blocks are needed for the largest file?

    </div>

    <div class="en-q" markdown="1">

    4\. (10%) Given a UNIX *i*-node with ten direct blocks and three levels of indirect blocks (i.e., a single, a double, and a triple) and assuming that the sizes of a pointer and a block are, respectively, 8 bytes and 8 Kbytes, answer the following questions.

    (a) (5%) What would be the size of the smallest file allowed in bytes?

    (b) (5%) What would be the size of the largest file allowed in bytes?

    </div>

    <div class="en-q" markdown="1">

    4\. (10%; 5% each) Given a UNIX *i*-node with ten direct blocks and three levels of indirect blocks (i.e., a single, a double, and a triple) and assuming that the sizes of a pointer and a block are, respectively, 8 bytes and 8 Kbytes, answer the following questions.

    (a) What would be the size of the smallest file allowed in bytes?

    (b) What would be the size of the largest file allowed in bytes?

    </div>

    <div class="en-q" markdown="1">

    4\. (10%) Given a UNIX *i*-node with sixteen direct blocks and four levels of indirect blocks (i.e., a single, a double, a triple, and a quadruple) and assuming that the sizes of a pointer and a block are, respectively, 8 bytes and 8 Kbytes, answer the following questions.

    (a) (5%) What would be the size of the smallest file allowed in bytes?

    (b) (5%) What would be the size of the largest file allowed in bytes?

    </div>

    **這題在問什麼**　四題是同一題的變形，四個框依序是 111 Q5、103 Q4、106 Q4、110 Q4。i-node 裡有一些 direct pointer，再加上一層、兩層、三層（110 還有四層）的 indirect pointer；指標 8 bytes、區塊 8 KB。(a) 問最小的檔案、(b) 問最大的檔案，各 5 分。

    | | direct | indirect | 問什麼 |
    |---|---|---|---|
    | 111 Q5 | 10 個 | single、double、triple | 要幾個**區塊**（blocks） |
    | 103 Q4、106 Q4 | 10 個 | single、double、triple | 檔案多大，以 **bytes** 為單位 |
    | 110 Q4 | 16 個 | single、double、triple、quadruple | 檔案多大，以 **bytes** 為單位 |

    103 和 106 的題目一字不差，只有配分的寫法不同。

    **怎麼解**

    1. 一個區塊放得下幾個指標：${k=\dfrac{8\text{ KB}}{8\text{ B}}=\dfrac{2^{13}}{2^{3}}=2^{10}=1024}$。
    2. 每種指標管幾個資料區塊：一個 direct 管 1 塊；single indirect 指到一個裝滿指標的區塊，管 $k$ 塊；double 多一層，管 $k^2$ 塊；triple 管 $k^3$ 塊；quadruple 管 $k^4$ 塊。
    3. 最大的檔案：全部加起來是資料區塊數，乘上區塊大小就是 bytes。
    4. 再看指標寫不寫得下這麼多區塊編號：8 bytes 的指標可以寫出 $2^{64}$ 種編號，遠大於上面算出的區塊數，這一條不會卡住（[5.0](#u5-0)）。
    5. 最小的檔案：區塊是配置的最小單位，只要有 1 byte 的資料就要佔一整塊，而且只用到第一個 direct pointer，不需要索引區塊。空檔案（0 bytes）一塊都不用。題目沒說空檔案算不算，這幾份考卷開頭都要求「不清楚的地方寫出假設」，就在這裡寫。

    **詳解**

    **111 Q5**（$k=2^{10}$）

    - (a) 最小的（非空）檔案需要 **1 個**資料區塊。如果空檔案也算，是 0 個。
    - (b) 最大的檔案需要的資料區塊：

    $$10+2^{10}+2^{20}+2^{30}=1{,}074{,}791{,}434$$

    如果把索引區塊（裝指標的區塊）也算進去：single indirect 要 1 塊，double 要 $1+2^{10}$ 塊，triple 要 $1+2^{10}+2^{20}$ 塊，一共 1,050,627 塊，總數是 1,075,842,061 塊。題目只說 blocks，作答時寫清楚算的是哪一種，兩種都寫最保險。

    **103 Q4、106 Q4**（同一題，$k=2^{10}$）

    - (a) 先寫假設「檔案至少有 1 byte 的資料」：它要佔一整個資料區塊，所以最小佔 **8 KB ＝ 8,192 bytes**（檔案內容本身可以只有 1 byte）。如果空檔案也算，最小是 0 bytes。
    - (b) 資料區塊數跟 111 Q5 一樣，乘上 $2^{13}$ bytes：

    $$\begin{aligned}&(10+2^{10}+2^{20}+2^{30})\times2^{13}\\=\;&10\times2^{13}+2^{23}+2^{33}+2^{43}\end{aligned}$$

    ＝ **8,804,691,427,328 bytes**，大約 8 TB。最大的一項是 triple indirect 的 $2^{43}$ bytes，其他三項加起來還不到它的千分之一。

    **110 Q4**（16 個 direct，多一層 quadruple）

    - (a) 跟 103 一樣：最小佔一個資料區塊，**8,192 bytes**（空檔案也算的話是 0 bytes）。
    - (b) 資料區塊數是 $16+2^{10}+2^{20}+2^{30}+2^{40}$，乘上 $2^{13}$ bytes：

    $$16\times2^{13}+2^{23}+2^{33}+2^{43}+2^{53}$$

    ＝ **9,016,003,946,217,472 bytes**，大約 8 PB（光是 quadruple 的 $2^{53}$ bytes 就有 8 PB）。

<div class="vq" data-qid="v-111-q5" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q5.** 同樣是 i-node 的 direct 和 indirect 指標，改問檔案裡某個位置要經過哪一層、讀幾次磁碟。另外 [5.8 考古變化 1](#q-u5-exam-1) 也改自這題。

<div class="en-q" markdown="1">

An i-node has ten direct pointers and one single, one double and one triple indirect pointer. Pointers are 8 bytes and blocks are 8 KB. The i-node is already in memory.

(a) Byte offset 100,000,000 of a file is reached through which kind of pointer?

(b) How many disk reads are needed to read that byte?

(c) What is the largest file size, in bytes, that needs only the direct and single indirect pointers?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 一個區塊放 ${k=8\text{ KB}\div8\text{ B}=1024}$ 個指標。
    2. 先算這個位置在檔案的第幾個區塊（從 0 算）：位移 ÷ 8192 的商。
    3. 依序扣掉每一層管的區塊數：direct 10 塊、single $k$ 塊、double $k^2$ 塊……看落在哪一層。
    4. 每經過一個索引區塊，就多讀一次磁碟。

    **詳解**

    **(a)** ${100000000=8192\times12207+256}$，在第 12207 個區塊（從 0 算）。

    - direct 管第 0～9 塊。
    - single indirect 管接下來的 1024 塊：第 10～1033 塊。
    - double indirect 管接下來的 $2^{20}$ 塊：從第 1034 塊開始。

    12207 ≥ 1034，所以經過 **double indirect** 指標。扣掉前面的 1034 塊，是 double 裡的第 11173 塊：${11173=1024\times10+933}$，也就是第一層索引區塊的第 10 格、第二層的第 933 格。

    **(b)** **3 次**：讀 double indirect 指到的索引區塊、讀第二層的索引區塊，再讀資料區塊本身。i-node 已經在記憶體裡，不用讀。

    **(c)** direct 和 single 共 ${10+1024=1034}$ 塊：

    $$1034\times8192=8{,}470{,}528\text{ bytes}$$

    比這大（大約 8 MB 以上）的檔案就會用到 double indirect。

    **答案**：(a) double indirect；(b) 3 次；(c) 8,470,528 bytes。

</div>

<div class="mcq" data-ans="2" data-qid="u5-1-size" markdown="1">

**觀念題 10.** 用 [111 Q5](#ex-111-q5) 的 i-node（10 個 direct、區塊 8 KB），一個 100 KB 的檔案要幾個資料區塊？會用到 indirect 嗎？

1. 13 塊，只用 direct
2. 13 塊，要用到 single indirect
3. 12 塊，只用 direct
4. 100 塊

??? quiz "看解析"
    **B**。$100\div8=12.5$，要 13 個資料區塊。direct 只有 10 個，另外 3 塊要經過 single indirect，所以還多一個索引區塊。

</div>

### 5.2 磁碟 {#u5-2}

| 觀念 | 考過的題目 |
|---|---|
| HDD 的隨機存取時間 | [114 Q8g](#ex-114-q8g) 填空；[105 Q2(3)](#ex-105-q2) 問答 |
| NVM 裝置 | [115 Q1e](#ex-115-q1e) 填空 |
| swap space 放在 raw partition | [114 Q8j](#ex-114-q8j) 填空 |
| RAID 0+1 | [102 Q5(6)](#ex-102-q5-6) 是非 |
| RAID 6 的 P＋Q | [113 Q8g](#ex-113-q8g) 填空 |
| 區塊聚集（clustering） | [111 Q7、103 Q5、106 Q5](#ex-111-q7) |
| sector sparing | [115 Q4](#ex-115-q4) |

#### HDD 和 NVM（114 Q8g、105 Q2(3)、115 Q1e）

- **HDD**：隨機存取時間 ＝ **seek time** ＋ **rotational latency**（[5.0](#u5-0)），兩段都是機械動作，比傳輸資料慢得多。
- **NVM**（nonvolatile memory，例如 SSD、隨身碟）：用快閃記憶體，**沒有讀寫頭、不用轉**，隨機讀和循序讀差不多快。但它不能直接覆寫：要先把整個 block **抹掉**才能再寫，每個 block 能抹的次數也有限，所以控制器會把寫入平均分散到各處（wear leveling）。

<div id="ex-114-q8g"></div>

!!! example "114 Q8g（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (g) Random-access time of an HDD device consists of seek time and \_\_\_\_\_\_.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(g) 說：HDD（傳統硬碟）的隨機存取時間（random-access time）由 seek time 和 ＿＿ 組成，問另一段叫什麼。

    **怎麼解**　回想 [5.0](#u5-0) 讀一個區塊的三段時間：seek time、rotational latency、transfer time。隨機存取時間是「讀寫頭到達要讀的位置」花的時間，不含真正傳資料的 transfer time，所以除了 seek time，就是等碟片轉過來的那一段。

    **詳解**　答案是 **rotational latency**。seek time 是手臂把讀寫頭移到正確磁柱的時間；rotational latency 是等要讀的 sector 轉到讀寫頭下面的時間，平均是轉半圈。兩段都是機械動作，比傳資料慢得多，所以 HDD 隨機讀寫比循序讀寫慢很多。[105 Q2(3)](#ex-105-q2) 問「隨機存取時間的兩個部分」，答案就是這兩個。

<div class="vq" data-qid="v-114-q8g" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8g.** 同樣是 seek time 和 rotational latency，改成從轉速算出平均的 rotational latency。

<div class="en-q" markdown="1">

A hard disk spins at 7,200 RPM and has an average seek time of 8 ms.

(a) What is its average rotational latency?

(b) What is its average random-access time? (Ignore the transfer time.)

(c) About how many random accesses can it perform per second?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 轉一圈的時間 ＝ 60 秒 ÷ 每分鐘的轉數。
    2. 平均要等轉半圈。
    3. 隨機存取時間 ＝ seek time ＋ rotational latency。

    **詳解**

    **(a)** 轉一圈 ${60000\div7200\approx8.33}$ ms，平均等半圈，約 **4.17 ms**。

    **(b)** ${8+4.17=12.17}$ ms。

    **(c)** ${1000\div12.17\approx82}$，每秒大約 82 次。照順序讀的時候不用每次都 seek、等碟片轉，傳輸率高很多；這就是 HDD 隨機讀寫慢、循序讀寫快的原因。

    **答案**：(a) 約 4.17 ms；(b) 約 12.17 ms；(c) 每秒約 82 次。

</div>

<div id="ex-115-q1e"></div>

!!! example "115 Q1e（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (e) The main mass-storage system is secondary storage, which is usually provided by hard disk drive devices and \_\_\_\_\_\_ memory devices.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(e) 說：電腦主要的大量儲存系統（mass-storage system）是次要儲存裝置（secondary storage），通常由硬碟（hard disk drive）和 ＿＿ memory 裝置提供，問空格填什麼。

    **怎麼解**　除了 HDD，另一種常見的次要儲存是 SSD、隨身碟這類快閃記憶體。它們跟 RAM 最大的不同是斷電後資料還在，恐龍書把這一類統稱為 NVM。

    **詳解**　答案是 **nonvolatile**（NVM，nonvolatile memory）。nonvolatile 就是「斷電不會消失」：SSD、USB 隨身碟、記憶卡都是 NVM 裝置。它們沒有讀寫頭、不用轉，隨機存取很快；但不能直接覆寫，要先把整個 block 抹掉才能再寫，每個 block 能抹的次數也有限。

<div class="vq mcq" data-ans="2" data-qid="v-115-q1e" markdown="1">

**變化題 115 Q1e.** 同樣是 nonvolatile memory（NVM）裝置，改問哪一句對 SSD 的描述是錯的。

<div class="en-q" markdown="1">

Which statement about NVM devices such as SSDs is FALSE?

</div>

1. They have no moving parts, so there is no seek time or rotational latency.
2. Data can be overwritten in place, one page at a time, without erasing anything first.
3. Each block can be erased only a limited number of times.
4. They keep their data when the power is turned off.

??? quiz "看答案"
    **怎麼解**　逐句對照 NVM 的特性：沒有機械動作、斷電不會消失、寫入前要先抹除、抹除的次數有限。

    **詳解**　錯的是 B。NVM 以 page 為單位寫入，但**不能直接覆寫**：要先把整個 block（好幾個 page）抹掉才能再寫。所以 controller 通常把新資料寫到別的空 page，把舊的標成無效，之後再由 garbage collection 回收整個 block。A、C、D 都對：沒有讀寫頭和碟片；每個 block 抹除的次數有限，所以 controller 要做 wear leveling，讓各個 block 平均被抹；nonvolatile 就是斷電不消失。

    **答案**：B（不能直接覆寫）。

</div>

<div class="mcq" data-ans="2" data-qid="u5-2-nvm" markdown="1">

**觀念題 11.** 在 SSD（NVM）上用 SSTF、SCAN 這些磁碟排程，還有用嗎？

1. 很有用，可以大幅縮短 seek time
2. 幾乎沒用：沒有讀寫頭要移動，通常照到達順序（FCFS）處理
3. 只有 SCAN 有用
4. 只有 C-LOOK 有用

??? quiz "看解析"
    **B**。磁碟排程是為了減少讀寫頭移動的距離，NVM 根本沒有讀寫頭。Linux 對 NVM 裝置通常用最簡單的 FCFS（頂多把相鄰的要求合併）。

</div>

#### swap space 放在 raw partition（114 Q8j）

swap space 是 virtual memory 把 page 換出去時放的地方，有兩種放法：

- **放在一般檔案系統裡的一個大檔案**：好管理，大小也好調整；但每次存取都要經過檔案系統（查目錄、找區塊），比較慢。
- **放在 raw partition**（沒有檔案系統的一塊分割區）：由 swap-space manager 直接管，配置方法以**速度**為主，不在意浪費一點空間（swap 的資料很快就沒用了）。缺點是大小固定，要改就得重新分割。

<div id="ex-114-q8j"></div>

!!! example "114 Q8j（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (j) Swap space can be created in a \_\_\_\_\_\_ partition. No file system or directory structure is placed in this space.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(j) 說：swap space 可以建在一個 ＿＿ partition 裡，這塊空間裡不放檔案系統，也沒有目錄結構。

    **怎麼解**　題目的第二句就是提示：沒有檔案系統的分割區，就是上面講的 raw partition。

    **詳解**　答案是 **raw**。swap space 有兩種放法：當成一般檔案系統裡的一個大檔案，或放在 raw partition。放在 raw partition 時，由 swap-space manager 直接配置和管理，不經過檔案系統，存取比較快；配置的方法以速度為主，不在意浪費一點空間。缺點是大小固定，要改就得重新分割磁碟。

<div class="vq mcq" data-ans="1" data-qid="v-114-q8j" markdown="1">

**變化題 114 Q8j.** 同樣是 swap space 放在 raw partition，改成比較兩種放法的優缺點。

<div class="en-q" markdown="1">

Swap space can be a large file in the normal file system or a separate raw partition. Which statement is TRUE?

</div>

1. A raw partition is faster because the swap-space manager bypasses the file system, but its size is fixed unless the disk is repartitioned.
2. A swap file is faster because every swap operation goes through the directory structure.
3. A raw partition can grow easily whenever more swap space is needed.
4. A raw partition must contain a directory structure to locate the swapped pages.

??? quiz "看答案"
    **怎麼解**　raw partition 上沒有檔案系統、沒有目錄。想想「少了檔案系統」帶來什麼好處和限制。

    **詳解**　A 對。放在 raw partition 時，swap-space manager 自己配置這塊空間，不經過檔案系統和目錄，存取比較快；配置方式以速度為主，浪費一點空間也無所謂。缺點是大小在分割磁碟時就固定了，要加大得重新分割（或另外再加一塊 swap 空間）。B 錯：經過目錄結構和檔案系統反而比較慢。C 錯：容易變大的是 swap 檔案。D 錯：raw partition 上沒有檔案系統，也沒有目錄。

    **答案**：A（raw partition 比較快，但大小固定）。

</div>

<div class="mcq" data-ans="2" data-qid="u5-2-swap" markdown="1">

**觀念題 12.** swap space 放在 raw partition，比放在檔案系統裡的檔案好在哪裡？

1. 比較省空間
2. 不經過檔案系統，讀寫比較快
3. 可以隨時改大小
4. 比較安全

??? quiz "看解析"
    **B**。swap 是為了速度，不用查目錄、不用照一般檔案的方式配置區塊。C 剛好是 swap 檔案的優點；raw partition 要改大小就得重新分割。

</div>

#### RAID 0+1：分散再加鏡像（102 Q5(6)）

先複習 [5.0](#u5-0) 的兩種基本做法：**RAID 0**（striping）把資料分散在幾顆硬碟上，幾顆一起讀寫，快，但壞一顆就全毀；**RAID 1**（mirroring）把資料存兩份，壞一顆還有另一份，但要兩倍的硬碟。兩個合起來就能又快又可靠，合的順序有兩種：

<figure class="fig">
<svg viewBox="0 0 360 262" role="img" aria-label="四顆硬碟存兩份資料。RAID 0+1：硬碟 1、2 是一組分散存放，硬碟 3、4 是它的鏡像；硬碟 1 壞了，整組 1、2 都不能用。RAID 1+0：硬碟 1、2 互為鏡像，3、4 互為鏡像，資料分散在兩對上；硬碟 1 壞了，硬碟 2 照常服務。">
<text x="8" y="10" text-anchor="start" dominant-baseline="central" class="sm">RAID 0+1：先分散，再整組鏡像</text>
<rect class="rt" x="16" y="22" width="148" height="100" rx="8"/>
<text x="90" y="33" text-anchor="middle" dominant-baseline="central" class="sm tt">整組停用</text>
<rect class="rc" x="196" y="22" width="148" height="100" rx="8"/>
<text x="270" y="33" text-anchor="middle" dominant-baseline="central" class="sm tc">這組還在</text>
<rect class="box" x="24" y="44" width="60" height="58" rx="8"/>
<rect class="fb" x="36" y="52" width="36" height="18" rx="3"/>
<text x="54" y="61" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="36" y="74" width="36" height="18" rx="3"/>
<text x="54" y="83" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<line class="lt" x1="28" y1="48" x2="80" y2="98"/>
<line class="lt" x1="80" y1="48" x2="28" y2="98"/>
<text x="54" y="112" text-anchor="middle" dominant-baseline="central" class="sm tt">硬碟 1</text>
<rect class="box" x="96" y="44" width="60" height="58" rx="8"/>
<rect class="fb" x="108" y="52" width="36" height="18" rx="3"/>
<text x="126" y="61" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="108" y="74" width="36" height="18" rx="3"/>
<text x="126" y="83" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A4</text>
<text x="126" y="112" text-anchor="middle" dominant-baseline="central" class="sm">硬碟 2</text>
<rect class="box" x="204" y="44" width="60" height="58" rx="8"/>
<rect class="fb" x="216" y="52" width="36" height="18" rx="3"/>
<text x="234" y="61" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="216" y="74" width="36" height="18" rx="3"/>
<text x="234" y="83" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<text x="234" y="112" text-anchor="middle" dominant-baseline="central" class="sm">硬碟 3</text>
<rect class="box" x="276" y="44" width="60" height="58" rx="8"/>
<rect class="fb" x="288" y="52" width="36" height="18" rx="3"/>
<text x="306" y="61" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="288" y="74" width="36" height="18" rx="3"/>
<text x="306" y="83" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A4</text>
<text x="306" y="112" text-anchor="middle" dominant-baseline="central" class="sm">硬碟 4</text>
<text x="180" y="62" text-anchor="middle" dominant-baseline="central" class="sm">鏡像</text>
<line class="ln" x1="166" y1="76" x2="194" y2="76"/>
<polygon class="ah" points="166,76 172,72.7 172,79.3"/>
<polygon class="ah" points="194,76 188,79.3 188,72.7"/>
<text x="8" y="146" text-anchor="start" dominant-baseline="central" class="sm">RAID 1+0：先兩兩鏡像，再分散到兩對</text>
<rect class="rt" x="16" y="158" width="148" height="100" rx="8"/>
<text x="90" y="169" text-anchor="middle" dominant-baseline="central" class="sm tt">鏡像對 1</text>
<rect class="rc" x="196" y="158" width="148" height="100" rx="8"/>
<text x="270" y="169" text-anchor="middle" dominant-baseline="central" class="sm tc">鏡像對 2</text>
<rect class="box" x="24" y="180" width="60" height="58" rx="8"/>
<rect class="fb" x="36" y="188" width="36" height="18" rx="3"/>
<text x="54" y="197" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="36" y="210" width="36" height="18" rx="3"/>
<text x="54" y="219" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<line class="lt" x1="28" y1="184" x2="80" y2="234"/>
<line class="lt" x1="80" y1="184" x2="28" y2="234"/>
<text x="54" y="248" text-anchor="middle" dominant-baseline="central" class="sm tt">硬碟 1</text>
<rect class="fc" x="96" y="180" width="60" height="58" rx="8"/>
<rect class="fb" x="108" y="188" width="36" height="18" rx="3"/>
<text x="126" y="197" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A1</text>
<rect class="fb" x="108" y="210" width="36" height="18" rx="3"/>
<text x="126" y="219" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A3</text>
<text x="126" y="248" text-anchor="middle" dominant-baseline="central" class="sm tc">2 頂上</text>
<rect class="box" x="204" y="180" width="60" height="58" rx="8"/>
<rect class="fb" x="216" y="188" width="36" height="18" rx="3"/>
<text x="234" y="197" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="216" y="210" width="36" height="18" rx="3"/>
<text x="234" y="219" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A4</text>
<text x="234" y="248" text-anchor="middle" dominant-baseline="central" class="sm">硬碟 3</text>
<rect class="box" x="276" y="180" width="60" height="58" rx="8"/>
<rect class="fb" x="288" y="188" width="36" height="18" rx="3"/>
<text x="306" y="197" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A2</text>
<rect class="fb" x="288" y="210" width="36" height="18" rx="3"/>
<text x="306" y="219" text-anchor="middle" dominant-baseline="central" class="sm mono tb">A4</text>
<text x="306" y="248" text-anchor="middle" dominant-baseline="central" class="sm">硬碟 4</text>
</svg>
<figcaption>兩種都用 4 顆硬碟、每份資料存兩份。硬碟 1 壞掉時：RAID 0+1 那一整組 RAID 0 都停用，只剩另一組；RAID 1+0 只少了硬碟 1，它的鏡像硬碟 2 照常服務。</figcaption>
</figure>

- **RAID 0+1**：先分散、再鏡像。硬碟 1、2 組成一組 RAID 0，硬碟 3、4 是一模一樣的另一組，兩組互為鏡像。
- **RAID 1+0**：先鏡像、再分散。硬碟 1、2 互為鏡像，硬碟 3、4 互為鏡像，資料再分散存到這兩對上。

兩種都要兩倍的硬碟，正常的時候速度差不多；差別在壞掉一顆的時候（圖裡打叉的硬碟 1）：RAID 0+1 那一整組 RAID 0 都不能用了，只剩另一組在撐；RAID 1+0 只少了硬碟 1，它的鏡像硬碟 2 照樣能用。

**為什麼 RAID 5 寫小資料比較慢**：RAID 5 每一列有一塊 parity，是同一列資料的 XOR。只改其中一塊資料 D 時，parity 也要跟著改：

1. 讀舊的 D、讀舊的 parity（2 次讀）。
2. 算新的 parity：新 parity ＝ 舊 parity XOR 舊 D XOR 新 D。
3. 寫新的 D、寫新的 parity（2 次寫）。

一共 4 次 I/O。RAID 0+1、1+0 改一塊資料，只要把新資料寫到兩份鏡像上，2 次寫就好，也不用算 parity。

<div id="ex-102-q5-6"></div>

!!! example "102 Q5(6)（2%）"
    <div class="en-q" markdown="1">

    5\. **True-false questions (total 14%; each subquestion deserves 2%):** Please mark either ‘O’ or ‘X’ to respectively answer “yes” or “no” for each subquestion. Notice that you will get **-2 point** for each wrong answer until no point can be deducted from this question.

    (6) RAID level 0+1 refers to a combination of RAID levels 0 and 1, where RAID 0 provides the performance, while RAID 1 supports the reliability. Generally speaking, this level provides better performance than RAID 5. It is common in environments where both performance and reliability are important.

    </div>

    **這題在問什麼**　102 Q5 是 7 小題是非，每題 2 分、答錯倒扣 2 分（扣到這一題 0 分為止），各小題互不相關（整題在 [6.2](#ex-102-q5)）。(6) 說：RAID 0+1 是 RAID 0 和 RAID 1 的組合，RAID 0 負責效能、RAID 1 負責可靠度；一般來說它的效能比 RAID 5 好，常用在效能和可靠度都重要的環境。問對不對。

    **怎麼解**　分三句檢查：

    1. 組合和分工：RAID 0 是 striping（資料分散在幾顆，同時讀寫，快），RAID 1 是 mirroring（存兩份，壞一顆還有另一份，可靠），分工沒有說反。
    2. 比 RAID 5 快：RAID 5 每次寫入都要更新 parity，只改一個區塊時，要先讀舊資料和舊 parity、算出新 parity，再寫回兩塊；RAID 0+1 只要把資料寫到兩邊，不用算 parity。
    3. 用在哪裡：效能和可靠度都要的地方，例如小型資料庫。

    **詳解**　答案是 **O**，這一段幾乎就是恐龍書的原文。RAID 0+1 先把資料分散存在一組硬碟（RAID 0），再把整組鏡像一份（RAID 1）；代價跟 RAID 1 一樣，硬碟要兩倍，比較貴。另一種組合 RAID 1+0 是先兩兩鏡像、再分散存放。壞一顆硬碟時，RAID 0+1 那一整組分散的硬碟都不能用，只剩另一組；RAID 1+0 只少了那一顆，它的鏡像和其他硬碟都還能用，所以 1+0 比較能撐。

<div class="vq mcq" data-ans="2" data-qid="v-102-q5-6" markdown="1">

**變化題 102 Q5(6).** 同樣是 RAID 0+1 的是非題，改問壞一顆硬碟時 0+1 和 1+0 誰比較能撐。

<div class="en-q" markdown="1">

True or false: RAID 0+1 and RAID 1+0 both combine striping and mirroring. When a single disk fails, RAID 0+1 is more robust than RAID 1+0, because in RAID 0+1 all the other disks remain fully usable.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　畫出來看：RAID 0+1 是「先 striping 成兩組，再把整組鏡像」；RAID 1+0 是「先兩兩鏡像，再把這些鏡像對 striping」。壞一顆時，各自少掉什麼。

    **詳解**　說反了。RAID 0+1 壞一顆時，它所在的那一整組 striping 都不能用，只剩另一組在撐；這時另一組再壞任何一顆，資料就沒了。RAID 1+0 壞一顆時，只有那一對鏡像少了一顆，其他硬碟都正常；只要不是同一對的另一顆也壞，就還能運作。所以 **RAID 1+0 比較能撐**，這句是錯的。兩種的可用容量都只有總量的一半。

    **答案**：X（False）。

</div>

#### RAID 6 的 P＋Q（113 Q8g）

RAID 5 只有一份 parity，壞一顆還救得回來；但現在的硬碟很大，**重建**一顆壞掉的硬碟可能要好幾個小時，這段時間如果再壞一顆，資料就毀了。**RAID 6** 存兩份用不同方法算出來的校驗（P 是 XOR，Q 是另一種 error-correcting code），可以同時壞兩顆；$n$ 顆硬碟的可用容量是 $n-2$ 顆。

<div id="ex-113-q8g"></div>

!!! example "113 Q8g（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (g) RAID level 6 employs the \_\_\_\_\_\_ redundancy scheme.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(g) 問：RAID 6 用的是哪一種冗餘（redundancy）方法。

    **怎麼解**　RAID 5 只存一份 parity（P）；RAID 6 多存一份用不同方法算出來的校驗（Q），所以叫「P＋Q」。

    **詳解**　答案是 **P + Q**（RAID 6 也叫 P + Q redundancy scheme）。P 是一般的 XOR parity；Q 不能也用 XOR（兩份會一模一樣，沒有多出資訊），而是用 Galois field 的運算算出另一種 error-correcting code。兩份校驗加起來，可以同時壞兩顆硬碟；$n$ 顆硬碟的可用容量是 $n-2$ 顆。

<div class="vq" data-qid="v-113-q8g" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8g.** 同樣是 RAID 6 的 P＋Q，改算各種 RAID 的可用容量和能壞幾顆。

<div class="en-q" markdown="1">

A storage array has eight 2 TB disks. For each organization below, give the usable capacity and the number of disk failures it is guaranteed to survive.

(a) RAID 0 (b) RAID 1+0 (c) RAID 5 (d) RAID 6

</div>

</div>

??? quiz "看答案"
    **怎麼解**　看每種方式拿多少容量去存冗餘：RAID 0 沒有冗餘；鏡像存兩份；RAID 5 用一顆的量存 parity；RAID 6 用兩顆的量存 P 和 Q。

    **詳解**

    | | 可用容量 | 保證能壞幾顆 |
    |---|---|---|
    | (a) RAID 0 | ${8\times2=16}$ TB | 0 |
    | (b) RAID 1+0 | ${16\div2=8}$ TB | 1 |
    | (c) RAID 5 | ${(8-1)\times2=14}$ TB | 1 |
    | (d) RAID 6 | ${(8-2)\times2=12}$ TB | 2 |

    RAID 1+0 運氣好時可以壞到 4 顆（每一對各壞一顆），但同一對的兩顆都壞就完了，所以保證的只有 1 顆。RAID 6 的 P 是 XOR parity，Q 是用另一種方法算的 error-correcting code，所以能同時救回兩顆。

    **答案**：(a) 16 TB、0 顆；(b) 8 TB、1 顆；(c) 14 TB、1 顆；(d) 12 TB、2 顆。

</div>

<div class="mcq" data-ans="2" data-qid="u5-2-raid6" markdown="1">

**觀念題 13.** 為什麼容量很大的磁碟陣列，越來越常用 RAID 6，而不是 RAID 5？

1. RAID 6 寫入比較快
2. 大硬碟重建要很久，這段時間再壞一顆，RAID 5 就救不回來
3. RAID 6 比較便宜
4. RAID 5 不能讀取

??? quiz "看解析"
    **B**。RAID 6 多付出一顆硬碟的容量，換來重建期間還能再壞一顆的保障。寫入反而比較慢，因為每次要更新兩份校驗。

</div>

#### 區塊聚集（111 Q7、103 Q5、106 Q5）

[5.0](#u5-0) 講過，讀一個區塊要三段時間：seek（手臂移到那個磁柱）、rotational latency（等那一段轉到讀寫頭下面）、transfer（真正讀）。讀一個有很多區塊的檔案時，區塊如果不是連在一起放，**每讀一塊都要重新付這三段**：

**讀完整個檔案 ＝ 區塊數 ×（seek ＋ rotational latency ＋ transfer）**

seek 的長短看相鄰的兩塊**相隔多遠**。檔案的區塊如果隨便放，下一塊可能在磁碟的另一頭，每次都是一次很長的 seek。作業系統如果刻意把同一個檔案的區塊放在**相鄰的磁柱**（clustering，聚集），手臂幾乎不用動，seek 就短很多。

<figure class="fig">
<svg viewBox="0 0 360 262" role="img" aria-label="上：檔案的 4 個區塊隨便放，讀寫頭在很遠的磁柱之間來回。中：聚集在相鄰的磁柱，幾乎不用移動。下：每讀一塊的時間，隨便放是 seek 8、旋轉 4、傳輸 0.1，共 12.1 ms；聚集是 1、4、0.1，共 5.1 ms。">
<text x="8" y="8" text-anchor="start" dominant-baseline="central" class="sm">隨便放：下一塊可能在磁碟的另一頭</text>
<line class="ax" x1="20" y1="22" x2="340" y2="22"/>
<text x="20" y="32" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="340" y="32" text-anchor="end" dominant-baseline="central" class="sm">磁柱編號 →</text>
<line class="arw-a" x1="68" y1="44" x2="294.6" y2="59.5"/>
<polygon class="ah-a" points="301.6,60 294.4,63.4 294.9,55.7"/>
<line class="arw-a" x1="301.6" y1="60" x2="135.8" y2="75.4"/>
<polygon class="ah-a" points="128.8,76 135.4,71.5 136.1,79.2"/>
<line class="arw-a" x1="128.8" y1="76" x2="237.1" y2="91"/>
<polygon class="ah-a" points="244,92 236.5,94.9 237.6,87.2"/>
<circle class="dot" cx="68" cy="44" r="4"/>
<circle class="dot" cx="301.6" cy="60" r="4"/>
<circle class="dot" cx="128.8" cy="76" r="4"/>
<circle class="dot" cx="244" cy="92" r="4"/>
<text x="58" y="44" text-anchor="end" dominant-baseline="central" class="sm mono">1</text>
<text x="311.6" y="60" text-anchor="start" dominant-baseline="central" class="sm mono">2</text>
<text x="118.8" y="76" text-anchor="end" dominant-baseline="central" class="sm mono">3</text>
<text x="254" y="92" text-anchor="start" dominant-baseline="central" class="sm mono">4</text>
<text x="8" y="108" text-anchor="start" dominant-baseline="central" class="sm">聚集：放在相鄰的磁柱</text>
<line class="ax" x1="20" y1="122" x2="340" y2="122"/>
<text x="20" y="132" text-anchor="middle" dominant-baseline="central" class="sm mono">0</text>
<text x="340" y="132" text-anchor="end" dominant-baseline="central" class="sm">磁柱編號 →</text>
<line class="arw-c" x1="186.4" y1="144" x2="192.4" y2="154"/>
<polygon class="ah-c" points="196,160 189.1,156 195.7,152"/>
<line class="arw-c" x1="196" y1="160" x2="202" y2="170"/>
<polygon class="ah-c" points="205.6,176 198.7,172 205.3,168"/>
<line class="arw-c" x1="205.6" y1="176" x2="211.6" y2="186"/>
<polygon class="ah-c" points="215.2,192 208.3,188 214.9,184"/>
<circle class="dot" cx="186.4" cy="144" r="4"/>
<circle class="dot" cx="196" cy="160" r="4"/>
<circle class="dot" cx="205.6" cy="176" r="4"/>
<circle class="dot" cx="215.2" cy="192" r="4"/>
<text x="196.4" y="144" text-anchor="start" dominant-baseline="central" class="sm mono">1</text>
<text x="206" y="160" text-anchor="start" dominant-baseline="central" class="sm mono">2</text>
<text x="215.6" y="176" text-anchor="start" dominant-baseline="central" class="sm mono">3</text>
<text x="225.2" y="192" text-anchor="start" dominant-baseline="central" class="sm mono">4</text>
<text x="84" y="217" text-anchor="end" dominant-baseline="central" class="sm">隨便放</text>
<rect class="ft" x="90" y="208" width="128" height="18" rx="2"/>
<text x="154" y="217" text-anchor="middle" dominant-baseline="central" class="sm">seek 8</text>
<rect class="fk" x="218" y="208" width="64" height="18" rx="2"/>
<text x="250" y="217" text-anchor="middle" dominant-baseline="central" class="sm">旋轉 4</text>
<rect class="fc" x="282" y="208" width="2" height="18" rx="2"/>
<text x="290" y="217" text-anchor="start" dominant-baseline="central" class="sm">12.1 ms</text>
<text x="84" y="247" text-anchor="end" dominant-baseline="central" class="sm">聚集</text>
<rect class="ft" x="90" y="238" width="16" height="18" rx="2"/>
<rect class="fk" x="106" y="238" width="64" height="18" rx="2"/>
<text x="138" y="247" text-anchor="middle" dominant-baseline="central" class="sm">旋轉 4</text>
<rect class="fc" x="170" y="238" width="2" height="18" rx="2"/>
<text x="178" y="247" text-anchor="start" dominant-baseline="central" class="sm">5.1 ms</text>
</svg>
<figcaption>上兩張：橫軸是磁柱，箭頭是讀寫頭讀完一塊、移到下一塊的路線。下：讀一塊的三段時間（ms），聚集只縮短 seek（黃色），旋轉的 4 ms 沒有變；傳輸只有 0.1 ms，幾乎看不到。</figcaption>
</figure>

用一組數字感受一下：沒聚集時平均 seek 8 ms，聚集後 1 ms；rotational latency 4 ms；每塊 transfer 0.1 ms；檔案有 50 塊。

- 隨便放：每塊 ${8+4+0.1=12.1}$ ms，50 塊是 ${12.1\times50=605}$ ms。
- 聚集：每塊 ${1+4+0.1=5.1}$ ms，50 塊是 ${5.1\times50=255}$ ms。

注意單位：題目常常混用 ms 和 μs，1 ms ＝ 1000 μs，先統一再算。

<div id="ex-111-q7"></div>

!!! example "111 Q7（10%）、103 Q5（10%）、106 Q5（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) A disk has 10000 cylinders, each with 10 tracks of 512 blocks. A seek takes 1 msec per cylinder moved. If no attempt is made to put the blocks of a file close to each other, two blocks that are logically consecutive (i.e., follow one another in the file) will require an average seek, which takes 5 msec. If, however, the operating system makes an attempt to cluster related blocks, the mean interblock distance can be reduced to 2 cylinders and the average seek time reduced to 500 microsec. How long does it take to read a 100 block file in both cases, if the rotational latency is 10 msec and the transfer time is 20 microsec per block?

    </div>

    <div class="en-q" markdown="1">

    5\. (10%) A disk has 10000 cylinders, each with 10 tracks of 512 blocks. A seek takes 1 ms per cylinder moved. If no attempt is made to put the blocks of a file close to each other, two blocks that are logically consecutive (i.e., follow one another in the file) will require an average seek, which takes 6 ms. If, however, the operating system makes an attempt to cluster related blocks, the mean interblock distance can be reduced to 2 cylinders and the seek time reduced to 200 μs. Assuming that the rotational latency is 3 ms and the transfer time is 10 μs per block, answer the following questions.

    (a) (5%) How long does it take to read a 200 block randomly placed file?

    (b) (5%) How long does it take to read a 200 block clustered file?

    </div>

    <div class="en-q" markdown="1">

    5\. (10%; 5% each) A disk has 24000 cylinders, each with 16 tracks of 512 blocks. A seek takes 1 ms per cylinder moved. If no attempt is made to put the blocks of a file close to each other, two blocks that are logically consecutive (i.e., follow one another in the file) will require an average seek, which takes 6 ms. If, however, the operating system makes an attempt to cluster related blocks, the mean interblock distance can be reduced to 2 cylinders and the seek time reduced to 200 μs. Assuming that the rotational latency is 3 ms and the transfer time is 10 μs per block, answer the following questions.

    (a) How long does it take to read a 300 block randomly placed file?

    (b) How long does it take to read a 300 block clustered file?

    </div>

    **這題在問什麼**　三題是同一題換數字，三個框依序是 111 Q7、103 Q5、106 Q5。一個檔案的區塊如果隨便放（randomly placed），讀完一塊再讀下一塊，平均要做一次完整的 seek；如果作業系統把同一個檔案的區塊聚集（cluster）在相近的磁柱，seek 就短很多。問兩種情況下，讀完整個檔案各要多久。

    | | 檔案大小 | 沒聚集的 seek | 聚集後的 seek | rotational latency | 每塊傳輸 |
    |---|---|---|---|---|---|
    | 111 Q7 | 100 塊 | 5 ms | 500 μs ＝ 0.5 ms | 10 ms | 20 μs ＝ 0.02 ms |
    | 103 Q5 | 200 塊 | 6 ms | 200 μs ＝ 0.2 ms | 3 ms | 10 μs ＝ 0.01 ms |
    | 106 Q5 | 300 塊 | 6 ms | 200 μs ＝ 0.2 ms | 3 ms | 10 μs ＝ 0.01 ms |

    磁柱數、每個磁柱幾個磁軌、每個磁軌幾塊、「每移動一個磁柱 1 ms」都用不到。

    **怎麼解**

    1. 單位統一成 ms：1 ms ＝ 1000 μs。
    2. 每讀一塊都要三段時間：seek ＋ rotational latency ＋ transfer（[5.0](#u5-0)）。區塊沒有連在一起，所以**每一塊**都要重新 seek、重新等碟片轉過來。
    3. 讀一塊的時間 × 區塊數，兩種情況各算一次。
    4. 題目說聚集後平均相隔 2 個磁柱，乘上每個磁柱 1 ms 是 2 ms，跟題目給的聚集後 seek 時間對不起來。題目直接給了聚集後的 seek 時間，就照它算；擔心的話，在答案開頭寫一句「聚集後每塊的 seek 用題目給的值」。

    **詳解**

    **111 Q7**

    - 沒聚集：每塊 $5+10+0.02=15.02$ ms，100 塊是 **1502 ms**。
    - 聚集：每塊 $0.5+10+0.02=10.52$ ms，100 塊是 **1052 ms**。

    **103 Q5**

    - (a) 隨便放：每塊 $6+3+0.01=9.01$ ms，200 塊是 **1802 ms**。
    - (b) 聚集：每塊 $0.2+3+0.01=3.21$ ms，200 塊是 **642 ms**。

    **106 Q5**：每塊的時間跟 103 一樣，只是有 300 塊。

    - (a) $300\times9.01=$ **2703 ms**。
    - (b) $300\times3.21=$ **963 ms**。

<div class="vq" data-qid="v-111-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 111 Q7.** 同樣是檔案的區塊放得散或放得近，改成比較隨便放和連續放，rotational latency 從轉速算。另外 [5.8 考古變化 2](#q-u5-exam-2) 也改自這題。

<div class="en-q" markdown="1">

A disk spins at 6,000 RPM, its average seek time is 8 ms, and transferring one block takes 0.04 ms. How long does it take to read a 500-block file

(a) if the blocks are placed randomly, so that every block needs an average seek and an average rotational latency?

(b) if the blocks are stored contiguously, so that only the first block needs a seek and a rotational latency? (Ignore the time to switch tracks.)

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 轉一圈 ${60000\div6000=10}$ ms，平均 rotational latency 是半圈 5 ms。
    2. 隨便放：每一塊都是 seek ＋ latency ＋ transfer。
    3. 連續放：一次 seek、一次 latency，之後連續傳完 500 塊。

    **詳解**

    **(a)** 每塊 ${8+5+0.04=13.04}$ ms，500 塊是 **6520 ms**（約 6.5 秒）。

    **(b)** ${8+5+500\times0.04=33}$ ms。

    連續放快了大約 200 倍：時間幾乎都花在機械動作（seek 和等碟片轉），真正傳資料只要 20 ms。contiguous allocation、把區塊聚集在一起、磁碟排程，想省的都是這段時間。

    **答案**：(a) 6520 ms；(b) 33 ms。

</div>

把同一個檔案的區塊放在相近的磁柱上，讀寫頭不用移動太遠，省的是 **seek time**。rotational latency 還在，所以聚集後它變成最大的一段；要再快，就要讓同一圈能連續讀到好幾塊。

<div class="mcq" data-ans="2" data-qid="u5-2-cluster" markdown="1">

**觀念題 14.** [111 Q7](#ex-111-q7) 聚集之後，讀一個區塊的時間裡，哪一段變成最大的？

1. seek time
2. rotational latency
3. transfer time
4. 三段一樣大

??? quiz "看解析"
    **B**。聚集後每塊是 $0.5+10+0.02$ ms，rotational latency 的 10 ms 佔了大部分。聚集只縮短 seek，等轉的時間不變。

</div>

#### sector sparing（115 Q4）

硬碟用久了，某些 **sector**（磁軌上最小的讀寫單位）的表面會壞掉，寫進去的資料讀不回來。硬碟怎麼發現、又怎麼處理？

**怎麼發現壞了：ECC**　每個 sector 除了資料，還多存一小段 **ECC**（error-correcting code，錯誤更正碼），是由這個 sector 的資料算出來的。讀取時，磁碟的 **controller**（控制器）用讀到的資料再算一次，和存著的 ECC 比對：

- 一樣：資料沒問題。
- 只錯幾個位元：ECC 能算出錯在哪裡，直接修好（叫 soft error）。
- 錯太多、修不好：這個 sector 壞了。

**怎麼處理：備用 sector**　硬碟出廠時，在每個磁柱都**多留幾個 sector 不用**，當備品（spare sector）。有 sector 壞了，controller 就拿一個備用的頂替，以後要讀寫那個 block，都改去讀寫備用的那一格。這叫 **sector sparing**（也叫 forwarding）。

<figure class="fig">
<svg viewBox="0 0 360 214" role="img" aria-label="sector sparing：作業系統要讀 block 87，87 所在的 sector 壞了；controller 把 87 改到同一個磁柱上的備用 sector，之後每次讀寫 block 87 都轉到備用 1。">
<rect class="fb" x="8" y="10" width="140" height="30" rx="6"/>
<text x="78" y="25" text-anchor="middle" dominant-baseline="central" class="sm">OS：讀 block 87</text>
<line class="arw" x1="148" y1="25" x2="176" y2="25"/>
<polygon class="ah" points="185,25 176,29.9 176,20.1"/>
<rect class="fk" x="186" y="10" width="166" height="30" rx="6"/>
<text x="269" y="25" text-anchor="middle" dominant-baseline="central" class="sm">controller：查對照表</text>
<rect class="box" x="14" y="122" width="38" height="30" rx="3"/>
<text x="33" y="137" text-anchor="middle" dominant-baseline="central" class="sm mono">85</text>
<rect class="box" x="54" y="122" width="38" height="30" rx="3"/>
<text x="73" y="137" text-anchor="middle" dominant-baseline="central" class="sm mono">86</text>
<rect class="ft" x="94" y="122" width="38" height="30" rx="3"/>
<text x="113" y="137" text-anchor="middle" dominant-baseline="central" class="sm tt">壞</text>
<rect class="box" x="134" y="122" width="38" height="30" rx="3"/>
<text x="153" y="137" text-anchor="middle" dominant-baseline="central" class="sm mono">88</text>
<rect class="box" x="174" y="122" width="38" height="30" rx="3"/>
<text x="193" y="137" text-anchor="middle" dominant-baseline="central" class="sm mono">89</text>
<text x="232" y="137" text-anchor="middle" dominant-baseline="central" class="sm">…</text>
<rect class="fc" x="254" y="122" width="46" height="30" rx="3"/>
<text x="277" y="137" text-anchor="middle" dominant-baseline="central" class="sm mono tc">87</text>
<rect class="dash" x="304" y="122" width="46" height="30" rx="3"/>
<text x="277" y="168" text-anchor="middle" dominant-baseline="central" class="sm tc">備用 1</text>
<text x="327" y="168" text-anchor="middle" dominant-baseline="central" class="sm">備用 2</text>
<text x="113" y="168" text-anchor="middle" dominant-baseline="central" class="sm tt">原本放 87</text>
<polygon class="ah-c" points="277,121 272.1,112 281.9,112"/>
<path class="lc" d="M113,121 L113,100 L277,100 L277,112"/>
<text x="195" y="86" text-anchor="middle" dominant-baseline="central" class="sm tc">87 改放到備用 1</text>
<text x="180" y="66" text-anchor="middle" dominant-baseline="central" class="sm">同一個磁柱上的一排 sector：</text>
<text x="180" y="200" text-anchor="middle" dominant-baseline="central" class="sm">block 編號不變，只有 controller 知道它搬了</text>
</svg>
<figcaption>block 87 原本所在的 sector 壞了，controller 改用同一個磁柱上的備用 sector；之後每次讀寫 block 87，controller 都自動轉到備用 1，作業系統完全不用改。</figcaption>
</figure>

作業系統只認得 logical block 的編號（例如 block 87），不知道它實際在哪個 sector；換到備用的 sector 之後，block 87 的編號不變，只有 controller 心裡的對照表改了。

<div id="ex-115-q4"></div>

!!! example "115 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (10%) What are the five steps involved in a typical sector-sparing transaction?

    </div>

    **這題在問什麼**　硬碟有壞掉的 sector 時，可以用 sector sparing（拿備用的 sector 換掉壞的）處理。一次典型的處理過程（transaction）有哪五個步驟，10 分五步，每步 2 分。

    **怎麼解**　恐龍書用一個例子講：作業系統要讀 logical block 87，結果那個 sector 壞了。照時間順序想五件事：誰去讀、誰發現壞了（靠什麼發現）、怎麼回報、怎麼換、之後再讀時怎麼辦。除了第一步是作業系統，其他都是磁碟的 controller 做的。

    **詳解**

    1. 作業系統嘗試讀取 logical block 87。
    2. controller 計算 ECC（error-correcting code），發現這個 sector 壞了。
    3. controller 把這個結果當成 **I/O error** 回報給作業系統。
    4. controller 用一個**備用的 sector（spare）**取代壞掉的 sector。
    5. 之後系統每次要讀 logical block 87，controller 都會把這個要求**轉換成備用 sector 的位址**。

    作業系統看到的 logical block 編號都沒變，換位置的事全由 controller 處理。

<div class="vq mcq" data-ans="3" data-qid="v-115-q4" markdown="1">

**變化題 115 Q4.** 同樣是 sector sparing 的步驟，改問哪一步是作業系統做的。另外 [5.8 考古變化 5](#q-u5-exam-5) 也改自這題。

<div class="en-q" markdown="1">

In a typical sector-sparing transaction for logical block 87, which step is performed by the operating system rather than by the disk controller?

</div>

1. Calculating the ECC and finding that the sector is bad
2. Reporting the failure as an I/O error
3. Trying to read logical block 87
4. Redirecting later requests for block 87 to the spare sector

??? quiz "看答案"
    **怎麼解**　照五個步驟排一次：讀取 → 算 ECC 發現壞了 → 回報 I/O error → 換成備用 sector → 之後轉址。想想哪一步發生在 controller 外面。

    **詳解**　只有第一步「嘗試讀取 logical block 87」是作業系統做的。之後算 ECC、回報 I/O error、用備用 sector 取代、把之後的要求轉到備用 sector，全都是 controller 做的。作業系統只收到一次 I/O error，之後照樣讀 logical block 87，完全不知道它已經換了位置。

    **答案**：C（嘗試讀取 logical block 87）。

</div>

硬碟出廠時就在**每個磁柱**保留幾個備用 sector。換到同一個磁柱的備用 sector，讀寫頭不用多移動，作業系統排好的磁碟排程也不會被打亂。另一種做法是 sector slipping：把壞掉那格之後的 sector 都往後挪一格（[5.8](#u5-exam) 有一題比較兩種）。

<div class="mcq" data-ans="2" data-qid="u5-2-spare" markdown="1">

**觀念題 15.** 為什麼備用的 sector 通常在每個磁柱上都留幾個，而不是全部集中在磁碟的最後面？

1. 比較便宜
2. 換到同一個磁柱的備用 sector，讀寫頭不用多移動，不會打亂磁碟排程
3. 讓 ECC 算得比較快
4. 為了支援 RAID

??? quiz "看解析"
    **B**。作業系統排磁碟排程時，以為 logical block 87 在原來的位置。如果備用的在很遠的地方，每次讀 87 都要多跑一大段 seek。

</div>

### 5.3 I/O {#u5-3}

| 觀念 | 考過的題目 |
|---|---|
| daisy chain | [114 Q8a](#ex-114-q8a) 填空 |
| device driver | [115 Q1f](#ex-115-q1f) 填空 |
| vectored I/O | [112 Q9a](#ex-112-q9a) 名詞解釋 |
| maskable、non-maskable interrupt | [113 Q5b](#ex-113-q5b)；[105 Q2(4)](#ex-105-q2) |
| interrupt chaining | [114 Q5b](#ex-114-q5b) |

#### 裝置怎麼接、kernel 怎麼管（114 Q8a、115 Q1f）

- **daisy chain**：A 接 B、B 接 C、C 接電腦，一個串一個，整條線通常當成一條 bus 來用。
- **device driver**：每種裝置的控制方式都不一樣。kernel 讓每個 driver 對上提供**同一套介面**（例如 block 裝置都有讀、寫某一塊），裝置的細節包在 driver 裡面。I/O 子系統不用知道是哪一牌的硬碟；新的裝置只要寫一個 driver，不用改 kernel 的其他部分。

<div id="ex-114-q8a"></div>

!!! example "114 Q8a（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (a) When device A has a cable plugging into device B, and device B has a cable that plugs into device C, and device C plugs into a port on the computer, this arrangement is called a \_\_\_\_\_\_ chain.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(a) 說：裝置 A 用一條線接到裝置 B，B 再用一條線接到 C，C 接到電腦的一個 port（連接埠），這種接法叫做 ＿＿ chain。

    **怎麼解**　裝置一個接一個串成一串，只有最後一個接到電腦上。英文把這種「一個串一個」的接法叫 daisy chain（像用雛菊串成的花環）。

    **詳解**　答案是 **daisy**（daisy chain）。電腦這邊只用到一個 port，後面串了好幾個裝置；這一整串通常當成一條 bus 來用：好幾個裝置共用同一組線，照規定好的協定輪流傳訊號。

<div class="vq" data-qid="v-114-q8a" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q8a.** 同樣是 I/O 硬體接線的名詞填空，改問 port 和 bus。

<div class="en-q" markdown="1">

Fill in the blanks: A device communicates with a computer system by sending signals over a cable or even through the air. It connects to the machine via a connection point, called a \_\_\_\_\_\_. If devices share a common set of wires with a rigidly defined protocol that specifies the messages that can be sent on the wires, the connection is called a \_\_\_\_\_\_.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　第一格是裝置插上去的接口；第二格是好幾個裝置共用的一組線，加上一套規定好的協定。

    **詳解**　第一格是 **port**（例如 serial port、USB port），第二格是 **bus**。daisy chain（A 接 B、B 接 C、C 接到電腦）通常也當成一條 bus 來用。電腦裡常見的 bus 有接 CPU 和記憶體的 system bus、接高速裝置的 PCIe bus，以及接慢速裝置的 expansion bus。

    **答案**：port；bus。

</div>

<div id="ex-115-q1f"></div>

!!! example "115 Q1f（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (f) To encapsulate details and oddities of different I/O devices, the kernel of an operating system is structured to employ device-\_\_\_\_\_\_ modules.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(f) 說：為了把各種 I/O 裝置的細節和怪癖（details and oddities）包起來（encapsulate），作業系統的 kernel 採用 device-＿＿ 模組（modules）的結構。

    **怎麼解**　每種裝置的控制方式都不一樣，kernel 不想每換一種裝置就改一次。把「跟這種裝置打交道」的程式包成一個模組，對上提供統一的介面，這種模組就是上面講的 device driver。

    **詳解**　答案是 **driver**（device-driver modules）。driver 內部針對某一種裝置的 controller 量身打造，對上只露出幾種標準介面，例如 block 裝置都是「讀、寫某一塊」。I/O 子系統用同一套方式操作所有裝置；新的硬體只要附上 driver，不用改 kernel 的其他部分。這跟 system call 替應用程式包住作業系統是同一個想法。

<div class="vq mcq" data-ans="4" data-qid="v-115-q1f" markdown="1">

**變化題 115 Q1f.** 同樣是 device driver，改成給一個新裝置的情境。

<div class="en-q" markdown="1">

A company attaches a new kind of document scanner to a computer. Which component must be added so that the kernel's I/O subsystem can use the scanner without changing the rest of the kernel?

</div>

1. A new system call for the scanner
2. A new interrupt vector table
3. A new file system
4. A device driver for the scanner

??? quiz "看答案"
    **怎麼解**　kernel 把每種裝置的細節包在一個模組裡，對上提供統一的介面。新裝置要補的就是這個模組。

    **詳解**　答案是 device driver。driver 知道這台掃描器的 controller 怎麼操作（暫存器、命令、中斷），對 I/O 子系統只露出標準的介面，所以 kernel 其他部分不用改。不需要新的 system call（應用程式照樣用 open、read、ioctl 這些）、不用換 interrupt vector table，也跟檔案系統無關。

    **答案**：D（device driver）。

</div>

<div class="mcq" data-ans="2" data-qid="u5-3-driver" markdown="1">

**觀念題 16.** 為什麼 kernel 要用 device driver 把各種裝置包起來？

1. 讓裝置跑得比較快
2. I/O 子系統可以用同一套介面操作各種裝置，新的裝置只要寫一個 driver
3. 讓使用者程式可以直接控制硬體
4. 為了省電

??? quiz "看解析"
    **B**。就像 system call 把 kernel 包起來給應用程式用，driver 把硬體包起來給 kernel 用。C 剛好相反：driver 在 kernel 裡，使用者程式要經過 system call 才碰得到裝置。

</div>

#### vectored I/O（112 Q9a）

**vectored I/O**（也叫 scatter-gather）：一次 system call 給一串緩衝區，kernel 依序把它們寫出去（gather），或把讀進來的資料依序分到這些緩衝區（scatter），例如 UNIX 的 `writev()`、`readv()`。

- **省**：不用呼叫好幾次 `write()`，也不用先把資料複製到同一塊緩衝區。
- **不會被插隊**：整串一次做完，別的 thread 的寫入不會插在中間。

<div id="ex-112-q9a"></div>

!!! example "112 Q9a（2%）"
    <div class="en-q" markdown="1">

    9\. (10%) Explain the following terms:

    (a) vectored I/O

    <div class="dim" markdown="1">

    (b) safety-critical system

    (c) logic bomb

    (d) turnaround time

    (e) race condition

    </div>

    </div>

    **這題在問什麼**　112 Q9 是名詞解釋，5 個名詞共 10 分，各名詞互不相關。(a) 要解釋 vectored I/O。淡色的其他名詞：(b) safety-critical system 在 [6.1](#ex-112-q9b)，(c) logic bomb 在 [6.1](#ex-112-q9c)，(d) turnaround time 在 [1.2](#ex-114-q8h)，(e) race condition 在 [2.0](#ex-114-q8c)。

    **怎麼解**　vector 是「一串」的意思：一次 system call 交給 kernel 一整串緩衝區。解釋時寫三件事：它是什麼、兩個方向各叫什麼（scatter 和 gather），以及為什麼要這樣做。

    **詳解**　**vectored I/O**（也叫 scatter-gather I/O）讓**一次 system call** 對好幾個位置做 I/O。程式交給 kernel 一個向量（vector），每一格記一塊緩衝區的位址和長度，例如 UNIX 的 `readv()`、`writev()`：

    - **gather**（寫）：kernel 依序把這幾塊緩衝區的資料收集起來，寫到目的地。
    - **scatter**（讀）：kernel 把讀進來的資料依序分散到這幾塊緩衝區。

    好處：

    1. 好幾塊緩衝區一次傳完，省下多次 system call 和 context switch 的開銷。
    2. 不用先把資料照順序複製到一塊大的緩衝區再傳，少了一次複製。
    3. 有些實作保證整串是 atomic 的：一次做完、不被打斷，其他 thread 對這些緩衝區做 I/O 時，資料也不會被弄亂。

<div class="vq" data-qid="v-112-q9a" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q9a.** 同樣是 vectored I/O，改算用和不用時各要幾次 system call、多複製多少資料。

<div class="en-q" markdown="1">

A program must write three buffers, of 512, 1,024 and 256 bytes, to a file in this order.

(a) How many system calls are needed if it calls `write()` once per buffer?

(b) How many if it uses vectored I/O (`writev()`)?

(c) Another way is to copy the three buffers into one large buffer and then call `write()` once. How many extra bytes must be copied?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　一次 system call 只交給 kernel 一塊緩衝區時，三塊就要三次；vectored I/O 一次交一整串。另一種做法是先自己湊成一塊，代價是多複製一次。

    **詳解**

    **(a)** **3 次**，每次都要切換到 kernel mode 再回來。

    **(b)** **1 次**。程式傳給 `writev()` 一個有 3 格的向量，每格是（緩衝區位址, 長度），kernel 依序把三塊收集起來寫出去（gather）。

    **(c)** 要多複製 ${512+1024+256=1792}$ bytes，再呼叫 1 次 `write()`。vectored I/O 不用這次複製，也只要 1 次 system call。

    **答案**：(a) 3 次；(b) 1 次；(c) 多複製 1792 bytes。

</div>

<div class="mcq" data-ans="2" data-qid="u5-3-vec" markdown="1">

**觀念題 17.** 程式要把不在一起的三塊緩衝區（header、body、footer）依序寫進一個檔案。用 vectored I/O 的好處是？

1. 資料會自動壓縮
2. 一次 system call 就寫完，不用呼叫三次 write，也不用先把三塊複製成一塊
3. 可以同時寫到三個不同的檔案
4. 不用經過 kernel

??? quiz "看解析"
    **B**。每次 system call 都要切換到 kernel mode，次數越少越省。C 錯：一次 writev 寫的是同一個檔案；D 錯：還是 system call。

</div>

#### maskable、non-maskable interrupt 和 interrupt chaining（113 Q5b、105 Q2(4)、114 Q5b）

CPU 有兩條中斷要求線（[105 Q2(4)](#ex-105-q2) 也考過）：

- **maskable**：一般裝置用的。CPU 在執行不能被打斷的程式段時，可以暫時把它關掉（mask），等一下再處理。
- **non-maskable**：關不掉，留給沒辦法等的嚴重事件，例如無法修正的記憶體錯誤。

<div id="ex-113-q5b"></div>

!!! example "113 Q5b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    5\. (a) (6%) Explain the three methods to translate addresses in a real-time system.

    </div>

    (b) (4%) What is the difference between non-maskable and maskable interrupts?

    </div>

    **這題在問什麼**　non-maskable interrupt 和 maskable interrupt 差在哪裡，4 分。兩種都要寫：CPU 能不能把它關掉（mask），以及各用在什麼事件。淡色的 (a) 問即時系統的位址轉換，在 [4.1](#ex-113-q5a)。

    **怎麼解**　mask 是「遮住」：CPU 暫時不理會這條線上的中斷。所以差別就在「CPU 關不關得掉」，再補上各自用在哪裡。大部分 CPU 有兩條中斷要求線，一條一種（[105 Q2(4)](#ex-105-q2) 問的就是這兩條線）。

    **詳解**

    - **maskable interrupt**：CPU 在執行不能被打斷的關鍵指令序列（critical instruction sequences）之前，可以先把它關掉，做完再處理。一般裝置的 controller（磁碟、網路卡、鍵盤）都用這一條要求服務。
    - **non-maskable interrupt**（NMI）：關不掉，CPU 一定要馬上處理。保留給不能等的事件，例如無法修正的記憶體錯誤（unrecoverable memory errors）。

    一句話：maskable 可以被 CPU 暫時擋下、延後處理；non-maskable 不能被擋，一定立刻處理。

<div class="vq mcq" data-ans="1" data-qid="v-113-q5b" markdown="1">

**變化題 113 Q5b.** 同樣是 maskable 和 non-maskable interrupt，改成判斷哪個事件該走 non-maskable 那一條線。

<div class="en-q" markdown="1">

Which event should be signaled on the non-maskable interrupt line?

</div>

1. An unrecoverable memory error
2. A key press on the keyboard
3. A disk controller finishing a DMA transfer
4. A network packet arriving

??? quiz "看答案"
    **怎麼解**　non-maskable 不能被 CPU 關掉，保留給不能等、不處理就會出大事的事件；一般裝置要求服務都走 maskable 那一條。

    **詳解**　答案是 A。無法修正的記憶體錯誤代表資料已經壞了，CPU 不能延後處理。鍵盤、磁碟、網路卡都是一般裝置的 controller 要求服務，走 maskable interrupt：CPU 在執行不能被打斷的關鍵指令序列時，可以暫時關掉這一條，晚一點再處理也不會出事。

    **答案**：A（unrecoverable memory error）。

</div>

中斷發生時，CPU 用中斷號碼查 **interrupt vector**（一張「中斷號碼 → 處理程式位址」的表）。裝置比表的格子還多時，就用 interrupt chaining：

<div id="ex-114-q5b"></div>

!!! example "114 Q5b（4%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    5\. (a) (6%) In addition to the name, what are the other six common attributes of a file? Please briefly explain these attributes.

    </div>

    (b) (4%) Please explain how the interrupt chaining method works.

    </div>

    **這題在問什麼**　解釋 interrupt chaining 這個方法怎麼運作（how ... works），4 分。要講它解決什麼問題、中斷發生時怎麼找到處理程式，以及為什麼這樣設計。淡色的 (a) 問檔案的屬性，在 [5.1](#ex-114-q5a)。

    **怎麼解**　照「背景 → 問題 → 做法 → 為什麼」寫：

    1. 背景：中斷發生時，CPU 用中斷號碼查 interrupt vector，直接找到中斷處理程式（interrupt handler）。
    2. 問題：裝置（也就是中斷處理程式）比 interrupt vector 的格子還多。
    3. 做法：一格接一串處理程式，依序呼叫。
    4. 為什麼：它是兩種極端之間的折衷。

    **詳解**　interrupt vector 是一張表，每一格存一個中斷處理程式的位址。但電腦的裝置往往比表的格子還多，interrupt chaining 的做法是：

    1. interrupt vector 的每一格指向一串中斷處理程式的**串列（list）的開頭**。
    2. 中斷發生時，CPU 用中斷號碼找到那一格，**一個一個呼叫**串列裡的處理程式。
    3. 每個處理程式檢查這個中斷是不是自己的裝置發出的，直到找到能處理（service）這個要求的那一個為止。

    這是兩種極端之間的折衷：每個裝置都配一格，表會非常大；全部只用一個中斷處理程式，每次中斷都要把所有裝置一個個問過，太慢。chaining 先用查表把範圍縮小到一串，再在這一串裡找。

<div class="vq" data-qid="v-114-q5b" markdown="1">

<div class="exq" markdown="1">

**變化題 114 Q5b.** 同樣是 interrupt chaining，改算裝置比格子多時，每一格要串幾個處理程式。

<div class="en-q" markdown="1">

A CPU's interrupt vector has 256 entries. Entries 0–31 are reserved for non-maskable events and exceptions, so entries 32–255 are available to devices. A large server has 600 devices, and their interrupt handlers are spread as evenly as possible over these entries using interrupt chaining.

(a) How many entries hold a chain of 3 handlers, and how many hold a chain of 2?

(b) In the worst case, how many handlers are called before the right one is found?

(c) What would the worst case be if a single handler served all 600 devices?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 給裝置用的格子有 ${255-32+1=224}$ 格。
    2. 600 個平均分到 224 格：每格先放 2 個，剩下的再一格多放 1 個。
    3. chaining 時，一次中斷最多呼叫一整串。

    **詳解**

    **(a)** ${2\times224=448}$，還剩 ${600-448=152}$ 個，所以 **152 格**串 3 個，其餘 ${224-152=72}$ 格串 2 個。檢查：${152\times3+72\times2=600}$。

    **(b)** 最多 **3 個**：查表找到那一格，再沿著串列一個一個問，最壞是第 3 個才對。

    **(c)** 只有一個處理程式的話，最壞要把 **600 個**裝置都問過一次。每個裝置都配一格的話，又要 600 格，表不夠大。chaining 先用查表把範圍縮到 2～3 個，再在串列裡找。

    **答案**：(a) 152 格串 3 個、72 格串 2 個；(b) 3 個；(c) 600 個。

</div>

<div class="mcq" data-ans="2" data-qid="u5-3-nmi" markdown="1">

**觀念題 18.** 下面哪一種事件應該用 non-maskable interrupt？

1. 鍵盤按了一個鍵
2. 發生無法修正的記憶體錯誤
3. 磁碟讀完一個區塊
4. 網路卡收到一個封包

??? quiz "看解析"
    **B**。記憶體壞了，繼續執行可能算出錯的結果，不能等。其他三種是一般裝置的中斷，晚一點處理沒關係，用 maskable。

</div>

<div class="mcq" data-ans="2" data-qid="u5-3-chain" markdown="1">

**觀念題 19.** interrupt chaining 在解決什麼問題？

1. 中斷處理太慢
2. 裝置數量比中斷向量的格子多，又不想每次中斷都去問所有裝置
3. 防止死結
4. 讓 CPU 可以關掉中斷

??? quiz "看解析"
    **B**。一格接一串處理程式：查表先縮小到幾個可能的裝置，再在這一串裡一個一個問，是兩種極端之間的折衷。

</div>

### 5.4 磁碟排程：讀寫頭怎麼移動 {#u5-sched}

101、102、104、107、110 年都考過（每次 6–10%；[101 Q4](#ex-101-q4)、[102 Q7](#ex-102-q7)、[104 Q6(2)](#ex-104-q6-2)、[107 Q3(2)](#ex-107-q3-2)、[110 Q2](#ex-110-q2)）：給一串要求的磁柱（cylinder）編號，照某種演算法排出服務順序、算讀寫頭總共移動多遠。規則固定、只要加減法，是最容易拿的分數。

#### 觀念：讀寫頭像電梯

很多要求在等，讀寫頭一次只能停在一個位置。移動越遠，seek time 越長（見 [5.0](#u5-0)），所以目標是**總移動距離越短越好**，又不能讓某些要求等太久。

| 演算法 | 規則 | 比喻 | 缺點 |
|---|---|---|---|
| FCFS | 照到達順序 | 排隊 | 來回亂跑，距離通常最長 |
| SSTF（shortest seek time first） | 每次去**離現在最近**的要求 | 計程車每次先載最近的客人 | 遠的要求可能一直等（starvation） |
| SCAN | 往一個方向一路服務到**盡頭**，再回頭 | 電梯一定開到頂樓才下來 | 剛掃過的那一端要等很久 |
| LOOK | 跟 SCAN 一樣，但到**最遠的要求**就回頭 | 沒人要去頂樓，電梯就不上去 | 同上，但少走冤枉路 |
| C-SCAN（circular SCAN） | 只往一個方向服務，到盡頭後**直接跳回另一端**，回程不服務 | 只往上載客的電梯，到頂樓直接降回一樓 | 移動距離比 SCAN 長，但等待時間比較平均 |
| C-LOOK | C-SCAN 的 LOOK 版：到最遠的要求，就跳回**另一邊最遠的要求** | | |

<div class="mcq" data-qid="u5-sched-1" data-ans="2" markdown="1">

**觀念題 20.** 哪一種演算法可能讓某些要求等非常久（starvation）？

1. FCFS
2. SSTF
3. SCAN
4. C-SCAN

??? quiz "看解析"
    **B. SSTF**。如果讀寫頭附近一直有新的要求進來，SSTF 會一直先服務附近的，遠處的要求就一直輪不到。FCFS 照順序一定輪得到；SCAN、C-SCAN 一定會掃過每個位置。

</div>

<div class="mcq" data-qid="u5-sched-3" data-ans="2" markdown="1">

**觀念題 21.** LOOK 和 SCAN 差在哪裡？

1. LOOK 不會回頭
2. LOOK 到最遠的要求就回頭，SCAN 要走到磁碟的盡頭
3. LOOK 只往一個方向服務
4. 兩個完全一樣

??? quiz "看解析"
    **B**。兩個都像電梯，來回掃。差別只在回頭的地方：SCAN 一定走到盡頭（0 或最大編號），LOOK 看到那個方向已經沒有要求就回頭。只往一個方向服務的是 C-SCAN／C-LOOK。

</div>

**為什麼 C-SCAN 比較公平**：SCAN 回頭時，剛掃過的一端要等來回一趟；中間的位置來回各被掃一次。C-SCAN 永遠同一個方向掃，每個位置等的時間差不多。

<div class="mcq" data-qid="u5-sched-5" data-ans="2" markdown="1">

**觀念題 22.** 為什麼有人寧願用移動距離比較長的 C-SCAN，而不用 SCAN？

1. C-SCAN 比較容易實作
2. C-SCAN 每個位置的等待時間比較平均
3. C-SCAN 不會有 starvation，SCAN 會
4. C-SCAN 的 seek time 比較短

??? quiz "看解析"
    **B**。SCAN 回頭時，剛掃過的那一端要等手臂走到另一端再回來，等最久；中間的位置則來回各被掃一次。C-SCAN 永遠同方向服務，每個位置大約每一輪被掃一次，等待時間比較平均。SCAN 也不會 starvation，所以 C 錯。

</div>

#### 題目沒講清楚的，要自己寫假設

1. **方向**：「前一個要求在 125、現在在 175」代表正往**編號大的**方向走。只給現在位置時，寫「假設往編號大的方向移動」。
2. **盡頭在哪**：SCAN、C-SCAN 走到磁柱編號的最大值（0–999 就是 999）或 0。
3. **C-SCAN、C-LOOK 跳回去那一段算不算距離**：回程不服務要求，但手臂確實有移動，各本書算法不同。**兩個都寫最保險**，例如「含跳回 1925，不含 925」。

#### 算距離的捷徑

電梯類（SCAN、LOOK）只要算**轉折點**：例如 LOOK 往上走到最大的要求再回頭到最小的要求，距離 ＝（最大 − 起點）＋（最大 − 最小），不用一段一段加。

<div class="mcq" data-qid="u5-sched-2" data-ans="1" markdown="1">

**觀念題 23.** 讀寫頭在 50，往編號大的方向移動，要求是 10、60、90。LOOK 的總移動距離是？

1. 120
2. 130
3. 80
4. 90

??? quiz "看解析"
    **A. 120**。LOOK 先往上服務 60、90，90 是這個方向最遠的要求，就回頭到 10。距離 ${(90-50)+(90-10)=40+80=120}$。如果是 SCAN 而且盡頭是 99，就要多走到 99 再回頭：$(99-50)+(99-10)=138$。

</div>

#### 考古題：照演算法排順序、算距離

<div id="ex-110-q2"></div>

!!! example "110 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. (10%) Suppose that a disk drive has 1001 cylinders, numbered from 0 to 1000. The drive is currently serving a request at cylinder 175, and the previous request was at cylinder 125. The queue of pending requests, in FIFO order, is

    50, 500, 225, 825, 350, 550, 400, 600, 100.

    Starting from the current head position, what is the *total distance* (in cylinders) that the disk arm moves to satisfy all the pending requests for each of the following disk scheduling algorithms?

    (a) (2%) FCFS

    (b) (2%) LOOK

    (c) (2%) C-LOOK

    (d) (2%) SCAN

    (e) (2%) C-SCAN

    </div>

    **這題在問什麼**　磁碟有 1001 個磁柱（0～1000）。讀寫頭正在服務磁柱 175 的要求，上一個要求在 125。佇列裡還有 9 個要求，照到達順序（FIFO）是 50, 500, 225, 825, 350, 550, 400, 600, 100。從現在的位置出發，問五種演算法各要讓讀寫臂總共移動多少個磁柱（total distance），每種 2 分。

    **怎麼解**

    1. 定方向：上一個在 125、現在在 175，正往編號**大**的方向走。除了 FCFS，其他四種都要用這個方向。
    2. 把要求分成兩邊：175 下面有 50、100；上面有 225, 350, 400, 500, 550, 600, 825。
    3. 電梯類只要算轉折點（上面的捷徑）；FCFS 只能照順序一段一段加。
    4. 題目問的是讀寫臂移動的距離，C-SCAN、C-LOOK 跳回去時讀寫臂真的有移動，所以答案算進去；有些書不算這一段，把兩個數字都寫出來最保險。

    **詳解**

    - **(a) FCFS：2975**。照佇列順序 175 → 50 → 500 → 225 → 825 → 350 → 550 → 400 → 600 → 100，每段的距離是 125、450、275、600、475、200、150、200、500，加起來 2975。
    - **(b) LOOK：1425**。往上服務 225, 350, 400, 500, 550, 600, 825，825 上面沒有要求了，回頭服務 100, 50。往上走 $825-175=650$，回頭走 $825-50=775$，共 1425。
    - **(c) C-LOOK：1475**（不算跳回是 700）。往上服務到 825（650），跳回另一邊最遠的要求 50（775），再往上服務 100（50）。$650+775+50=1475$；不算跳回那段是 $650+50=700$。
    - **(d) SCAN：1775**。往上服務到 825 之後，繼續走到盡頭 1000（$1000-175=825$），回頭服務 100, 50（$1000-50=950$），共 1775。
    - **(e) C-SCAN：1925**（不算跳回是 925）。往上走到盡頭 1000（825），跳回 0（1000），再往上服務 50, 100（100）。$825+1000+100=1925$；不算跳回那段是 $825+100=925$。

<div class="vq" data-qid="v-110-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 110 Q2.** 同樣是各種磁碟排程的總移動距離，改成讀寫頭往 0 的方向移動，並加上 SSTF。另外 [5.8 考古變化 3](#q-u5-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A disk drive has 1,000 cylinders, numbered from 0 to 999. The drive is currently serving a request at cylinder 400, and the previous request was at cylinder 450. The queue of pending requests, in FIFO order, is

120, 860, 330, 710, 45, 590, 260, 950.

Starting from the current head position, what is the total distance (in cylinders) that the disk arm moves to satisfy all the pending requests for each of the following disk scheduling algorithms?

(a) FCFS (b) SSTF (c) SCAN (d) LOOK (e) C-SCAN (f) C-LOOK

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 定方向：上一個在 450、現在在 400，正往編號**小**的方向走。
    2. 分兩邊：400 下面有 330, 260, 120, 45；上面有 590, 710, 860, 950。
    3. 電梯類先往下服務，再看要不要走到盡頭、要不要跳到另一端；FCFS、SSTF 一段一段加。

    **詳解**

    - **(a) FCFS：4160**。400 → 120 → 860 → 330 → 710 → 45 → 590 → 260 → 950，每段是 280、740、530、380、665、545、330、690。
    - **(b) SSTF：1260**。400 → 330 → 260 → 120 → 45 → 590 → 710 → 860 → 950。在 400 時 330 差 70、590 差 190，之後一路往下服務到 45 才往上。
    - **(c) SCAN：1350**。往下服務到 45，繼續走到 0（400），再回頭往上服務到 950（950）。
    - **(d) LOOK：1260**。往下到 45 就回頭（${400-45=355}$），往上到 950（${950-45=905}$）。
    - **(e) C-SCAN：1808**（不算跳回是 809）。往下走到 0（400），跳到另一端 999（999），再往下服務 950, 860, 710, 590（${999-590=409}$）。
    - **(f) C-LOOK：1620**（不算跳回是 715）。往下到 45（355），跳到最遠的 950（905），再往下服務到 590（360）。

    這組數字裡 SSTF 剛好跟 LOOK 走一樣的路，一般不一定如此。

    **答案**：(a) 4160；(b) 1260；(c) 1350；(d) 1260；(e) 1808（不算跳回 809）；(f) 1620（不算跳回 715）。

</div>

<div class="viz" data-viz="disk" data-reqs="50,500,225,825,350,550,400,600,100" data-head="175" data-dir="up" data-max="1000" data-algo="look" data-title="110 Q2：五種演算法都可以切換來對答案"></div>

<div id="ex-102-q7"></div>

!!! example "102 Q7（6%）"
    <div class="en-q" markdown="1">

    7\. **Disk scheduling (total 6%):**

    Suppose that you are given a disk queue with requests for I/O to blocks on cylinders 98, 183, 37, 122, 14, 124, 65, and 67. Let the disk head start at cylinder 53. Please show the disk scheduling result by

    (1) The shortest-seek-time-first algorithm (3%)

    (2) The SCAN algorithm (3%)

    </div>

    **這題在問什麼**　磁碟佇列裡有 8 個要求，要讀寫的區塊在磁柱 98, 183, 37, 122, 14, 124, 65, 67；讀寫頭從磁柱 53 開始。問用兩種演算法排出來的結果（disk scheduling result）：(1) SSTF（shortest-seek-time-first），(2) SCAN，各 3 分。題目沒給磁柱的範圍，也沒說讀寫頭往哪個方向移動。

    **怎麼解**

    1. 「結果」要寫服務順序，最好再附上總移動距離。
    2. 缺的條件自己寫假設。這組數字就是恐龍書講磁碟排程的例子，照課本的設定：磁柱 0～199，讀寫頭往 0 的方向移動。
    3. SSTF：每一步從剩下的要求裡挑離現在最近的。它跟方向無關。
    4. SCAN：先往假設的方向服務到盡頭，再回頭服務另一邊。

    **詳解**

    **(1) SSTF**：65, 67, 37, 14, 98, 122, 124, 183，總共移動 **236**。

    | 從 | 剩下的要求裡最近的 | 距離 | 累計 | 說明 |
    |---|---|---|---|---|
    | 53 | 65 | 12 | 12 | 65 只差 12，37 差 16 |
    | 65 | 67 | 2 | 14 | |
    | 67 | 37 | 30 | 44 | 37 差 30、98 差 31，差一點就去 98 |
    | 37 | 14 | 23 | 67 | |
    | 14 | 98 | 84 | 151 | 小的那一邊沒有要求了 |
    | 98 | 122 | 24 | 175 | |
    | 122 | 124 | 2 | 177 | |
    | 124 | 183 | 59 | 236 | |

    **(2) SCAN**（往 0 的方向）：先服務 37, 14，走到盡頭 0，回頭服務 65, 67, 98, 122, 124, 183。順序是 37, 14, 65, 67, 98, 122, 124, 183；往下走 53、再往上走 183，總共 **236**。

    如果假設往編號大的方向：65, 67, 98, 122, 124, 183，走到盡頭 199，回頭 37, 14。往上走 $199-53=146$，回頭走 $199-14=185$，共 331。方向不同答案就不同，所以一定要寫出假設。

    **SSTF 不一定最短**：照 37, 14, 65, 67, 98, 122, 124, 183 的順序（往 0 的方向 LOOK），往下走 $53-14=39$，再往上走 $183-14=169$，只要 208，比 SSTF 的 236 少。SSTF 每一步只看最近的（貪心），整體不一定最好。

<div class="vq mcq" data-ans="2" data-qid="v-102-q7" markdown="1">

**變化題 102 Q7.** 同樣是 SSTF 和 SCAN，改問哪一種可能讓遠處的要求一直等不到。另外 [5.8 考古變化 4](#q-u5-exam-4) 也改自這題。

<div class="en-q" markdown="1">

The disk head is at cylinder 100, and a request for cylinder 190 is waiting. New requests keep arriving for cylinders between 90 and 110. With which algorithm may the request for cylinder 190 wait forever?

</div>

1. FCFS
2. SSTF
3. SCAN
4. C-SCAN

??? quiz "看答案"
    **怎麼解**　想想每種演算法挑下一個要求的規則：照到達順序、挑最近的、照方向掃過去。哪一種會一直被附近的新要求吸住？

    **詳解**　答案是 SSTF。它每一步都挑離讀寫頭最近的要求，附近一直有新的要求進來，讀寫頭就一直在 90～110 之間服務；190 永遠不是最近的，可能餓死（starvation）。FCFS 照到達順序，比 190 晚到的要求都排在它後面。SCAN、C-SCAN 照方向掃過去，掃到 190 時一定會服務它，最多等讀寫頭來回一趟。

    **答案**：B（SSTF）。

</div>

<div class="viz" data-viz="disk" data-reqs="98,183,37,122,14,124,65,67" data-head="53" data-dir="down" data-max="199" data-algo="sstf" data-title="102 Q7 的資料：切換演算法和方向，比較總距離"></div>

<div class="mcq" data-qid="u5-sched-4" data-ans="3" markdown="1">

**觀念題 24.** SSTF 的總移動距離一定是所有順序裡最短的嗎？

1. 是，因為每一步都走最近的
2. 是，只要要求不超過 10 個
3. 不一定，每一步最近不代表加起來最短
4. 不一定，只有方向往上時才是最短

??? quiz "看解析"
    **C**。SSTF 是貪心法，只看下一步。[102 Q7](#ex-102-q7) 的資料：SSTF 走 236，但先往下到 14 再一路往上（LOOK 往 0 的方向）只要 208。

</div>

<div id="ex-104-q6-2"></div>

!!! example "104 Q6(2)（6%）"
    <div class="en-q" markdown="1">

    6\. **[File System and Disk: 10%]**

    <div class="dim" markdown="1">

    (1) Except for single-level and two-level directories, what are the three popular schemes to define the logical structure of directories? (3%)

    </div>

    (2) Suppose that the range of a disk's cylinders is [1, 200] and the disk head currently stops at cylinder 55. Let the disk queue contain the requests of blocks on cylinders {99, 187, 39, 124, 14, 131, 65, 70}. Please show how the disk head moves in the SSTF, SCAN, C-SCAN, and C-LOOK disk scheduling schemes. (6%)

    <div class="dim" markdown="1">

    (3) What is a component unit of the distributed file system? (1%)

    </div>

    </div>

    **這題在問什麼**　磁柱的範圍是 1～200，讀寫頭現在停在磁柱 55，佇列裡有 8 個要求：99, 187, 39, 124, 14, 131, 65, 70。問讀寫頭在 SSTF、SCAN、C-SCAN、C-LOOK 四種演算法下怎麼移動（how the disk head moves），6 分。題目沒說讀寫頭往哪個方向移動。淡色的 (1) 問目錄結構，在 [5.5](#ex-104-q6-1)；(3) 問分散式檔案系統，在 [6.3](#ex-104-q6-3)。

    **怎麼解**

    1. 寫假設：題目只說停在 55，沒給方向，這裡假設往編號大的方向移動（假設往小的也可以，寫清楚就好）。
    2. 「怎麼移動」要寫出讀寫頭經過的每一站，包括 SCAN、C-SCAN 走到的盡頭和跳回的位置；再附上總距離。
    3. 這題的盡頭是 1 和 200，不是 0 和 199。
    4. SSTF 跟方向無關；其他三種先往假設的方向走。

    **詳解**（往編號大的方向）

    - **SSTF**：55 → 65 → 70 → 99 → 124 → 131 → 187 → 39 → 14，總共 305。到 131 時，187 差 56、39 差 92，所以先去 187。
    - **SCAN**：55 → 65 → 70 → 99 → 124 → 131 → 187 → 200 → 39 → 14。往上走 $200-55=145$，回頭走 $200-14=186$，共 331。
    - **C-SCAN**：55 → 65 → 70 → 99 → 124 → 131 → 187 → 200，跳回 1，再 → 14 → 39。往上 145，跳回 199，再往上 $39-1=38$：共 382（不算跳回是 183）。
    - **C-LOOK**：55 → 65 → 70 → 99 → 124 → 131 → 187，跳回 14，再 → 39。往上 $187-55=132$，跳回 $187-14=173$，再往上 $39-14=25$：共 330（不算跳回是 157）。

<div class="vq" data-qid="v-104-q6-2" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q6(2).** 同樣是 SSTF、SCAN、C-SCAN、C-LOOK 四種，換一組數字，讀寫頭改往 1 的方向移動。另外 [5.8 考古變化 4](#q-u5-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Suppose that the range of a disk's cylinders is [1, 300] and the disk head is currently at cylinder 150, moving toward cylinder 1. The disk queue contains requests for blocks on cylinders 280, 32, 197, 64, 241, 12, 133 and 170. Show how the disk head moves, and give the total distance, under the SSTF, SCAN, C-SCAN and C-LOOK disk scheduling schemes.

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 盡頭是 1 和 300。
    2. SSTF 跟方向無關；其他三種先往 1 的方向服務 133, 64, 32, 12。
    3. C-SCAN 走到 1 之後跳到 300，C-LOOK 服務完 12 之後跳到最遠的 280，然後都繼續往下。

    **詳解**

    - **SSTF**：150 → 133 → 170 → 197 → 241 → 280 → 64 → 32 → 12，共 432。在 133 時 170 差 37、64 差 69，所以先往上，到 280 才回頭。
    - **SCAN**：150 → 133 → 64 → 32 → 12 → 1 → 170 → 197 → 241 → 280。往下 ${150-1=149}$，回頭往上 ${280-1=279}$，共 428。
    - **C-SCAN**：150 → 133 → 64 → 32 → 12 → 1，跳到 300，再 → 280 → 241 → 197 → 170。往下 149，跳 299，再往下 ${300-170=130}$，共 578（不算跳回是 279）。
    - **C-LOOK**：150 → 133 → 64 → 32 → 12，跳到 280，再 → 241 → 197 → 170。往下 ${150-12=138}$，跳 ${280-12=268}$，再往下 ${280-170=110}$，共 516（不算跳回是 248）。

    這組數字裡 SCAN（428）比 SSTF（432）還短：SSTF 一開始往上、最後又回頭，多走了路。

    **答案**：SSTF 432；SCAN 428；C-SCAN 578（不算跳回 279）；C-LOOK 516（不算跳回 248）。

</div>

<div id="ex-107-q3-2"></div>

!!! example "107 Q3(2)（6%）"
    <div class="en-q" markdown="1">

    3\. **[Storage and I/O Management: 15%]**

    <div class="dim" markdown="1">

    (1) When a file is opened, what are the four items of file information kept in UNIX? (4%)

    </div>

    (2) Consider a disk queue with requests for I/O to blocks on cylinders 100, 185, 40, 120, 2, 138, 75 and 87. Let the disk head currently stay at cylinder 60, and the maximum cylinder be 200. Please give the results of SSTF and C-LOOK scheduling methods. (6%)

    <div class="dim" markdown="1">

    (3) How does the parity bit work in RAID? (2%)

    (4) Give three methods for CPU to know whether data are ready in an I/O device. (3%)

    </div>

    </div>

    **這題在問什麼**　佇列裡有 8 個要求：磁柱 100, 185, 40, 120, 2, 138, 75, 87；讀寫頭現在在磁柱 60，最大的磁柱是 200。問 SSTF 和 C-LOOK 排出來的結果（results），6 分。題目沒說方向。淡色的 (1)、(3)、(4) 在 [5.5](#ex-107-q3)。

    **怎麼解**

    1. SSTF 跟方向無關：每一步挑剩下的要求裡最近的。
    2. C-LOOK 要方向：假設往編號大的方向。最大磁柱 200 在 C-LOOK 用不到，因為 C-LOOK 只走到最遠的要求就跳回去。
    3. 結果寫服務順序，再附上總距離。

    **詳解**

    - **SSTF**：60 → 75 → 87 → 100 → 120 → 138 → 185 → 40 → 2，總共 308。一開始 75 差 15、40 差 20，所以先往上；到 138 時，185 差 47、40 差 98，所以先去 185。
    - **C-LOOK**（往編號大的方向）：60 → 75 → 87 → 100 → 120 → 138 → 185，跳回 2，再 → 40。往上 $185-60=125$，跳回 $185-2=183$，再往上 $40-2=38$：共 346（不算跳回是 163）。

    如果假設往編號小的方向，C-LOOK 是 60 → 40 → 2，跳回 185 → 138 → 120 → 100 → 87 → 75，共 351（不算跳回是 168）。

<div class="vq" data-qid="v-107-q3-2" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q3(2).** 同樣是 SSTF 和 C-LOOK，改成 SSTF 遇到兩個一樣近的要求，看平手的處理方式會不會影響結果。另外 [5.8 考古變化 4](#q-u5-exam-4) 也改自這題。

<div class="en-q" markdown="1">

Consider a disk queue with requests for I/O to blocks on cylinders 70, 130, 85, 160, 20 and 115, in this arrival order. The disk head is at cylinder 100, and the maximum cylinder is 199.

(a) Give the SSTF order and total distance if ties are broken in favor of the request that arrived first.

(b) Repeat (a) if ties are broken in favor of the higher cylinder.

(c) Give the C-LOOK order and total distance, assuming that the head is moving toward higher cylinders.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　在 100 時，85 和 115 都差 15，一樣近。先照題目的規則選一個，之後每一步再挑最近的。

    **詳解**

    **(a)** 85 比 115 先到，先去 85：100 → 85 → 70 → 115 → 130 → 160 → 20。距離 15、15、45、15、30、140，共 **260**。在 70 時，115 差 45、20 差 50，所以往上。

    **(b)** 先去 115：100 → 115 → 130 → 160 → 85 → 70 → 20。距離 15、15、30、75、15、50，共 **200**。在 130 時，160 差 30、85 差 45，所以繼續往上。

    **(c)** 100 → 115 → 130 → 160，跳到 20，再 → 70 → 85。往上 ${160-100=60}$，跳 ${160-20=140}$，再往上 ${85-20=65}$，共 **265**（不算跳回是 125）。

    平手的處理方式不同，SSTF 的結果就差了 60。作答時遇到平手，要寫出用的是哪一種規則。

    **答案**：(a) 85, 70, 115, 130, 160, 20，共 260；(b) 115, 130, 160, 85, 70, 20，共 200；(c) 115, 130, 160, 20, 70, 85，共 265（不算跳回 125）。

</div>

<div data-qid="u5-sched-6" markdown="1">

**觀念題 25.** 讀寫頭在 100、往編號小的方向移動，磁柱 0–199，要求是 20、150、80、190。寫出 C-LOOK 的服務順序和距離（跳回那段算或不算都寫）。

??? quiz "看參考答案"
    往小的方向：先服務 80、20；20 是這個方向最遠的要求，跳回**另一邊最遠的**要求 190，再往小的方向服務 150。

    - 順序：**80, 20, 190, 150**
    - 距離：$(100-20)=80$，跳回 $190-20=170$，再 $190-150=40$。含跳回 **290**，不含 **120**。

    **自我檢查**：C-LOOK 跳回去後，方向還是「往小的」，所以從 190 往下服務到 150，不是從 150 往上到 190。

</div>

#### SCAN-EDF：有截止時間的要求（101 Q4）

**EDF（earliest deadline first）**：每個要求都有一個**截止時間**（deadline），過了就沒用，例如影片的下一格畫面晚到，就只能跳過。EDF 永遠先服務截止時間最早的要求。急的保證先做，但它完全不管讀寫頭在哪裡，可能在磁碟上來回亂跑。

**SCAN-EDF**：基本上照 EDF 的順序；但**截止時間一樣**（或很接近）的要求，誰先誰後都一樣趕得上，就照 SCAN 的方式順路服務，省下移動距離。

**例子**：讀寫頭在磁柱 50，正往編號大的方向走。五個要求：

| 要求 | 截止時間 | 磁柱 |
|---|---|---|
| P | 100 | 70 |
| Q | 100 | 20 |
| R | 200 | 90 |
| S | 200 | 30 |
| T | 200 | 60 |

<figure class="fig">
<svg viewBox="0 0 360 316" role="img" aria-label="讀寫頭在 50，往大的方向。單純 EDF：50、70、20、90、30、60，共 230 個磁柱。SCAN-EDF：50、70、20、30、60、90，共 140 個磁柱。">
<text x="8" y="8" text-anchor="start" dominant-baseline="central" class="sm">單純 EDF：共 230 個磁柱</text>
<text x="90" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">20</text>
<line class="ax" x1="90" y1="34" x2="90" y2="38"/>
<text x="120" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">30</text>
<line class="ax" x1="120" y1="34" x2="120" y2="38"/>
<text x="180" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">50</text>
<line class="ax" x1="180" y1="34" x2="180" y2="38"/>
<text x="210" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">60</text>
<line class="ax" x1="210" y1="34" x2="210" y2="38"/>
<text x="240" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">70</text>
<line class="ax" x1="240" y1="34" x2="240" y2="38"/>
<text x="300" y="26" text-anchor="middle" dominant-baseline="central" class="sm mono">90</text>
<line class="ax" x1="300" y1="34" x2="300" y2="38"/>
<line class="ax" x1="30" y1="36" x2="330" y2="36"/>
<line class="arw-a" x1="180" y1="50" x2="233.3" y2="65.1"/>
<polygon class="ah-a" points="240,67 232.2,68.8 234.3,61.4"/>
<line class="arw-a" x1="240" y1="67" x2="97" y2="83.2"/>
<polygon class="ah-a" points="90,84 96.5,79.4 97.4,87"/>
<line class="arw-b" x1="90" y1="84" x2="293" y2="100.4"/>
<polygon class="ah-b" points="300,101 292.7,104.3 293.3,96.6"/>
<line class="arw-b" x1="300" y1="101" x2="127" y2="117.3"/>
<polygon class="ah-b" points="120,118 126.6,113.5 127.3,121.2"/>
<line class="arw-b" x1="120" y1="118" x2="203.1" y2="133.7"/>
<polygon class="ah-b" points="210,135 202.4,137.5 203.8,129.9"/>
<circle class="dot" cx="180" cy="50" r="4"/>
<circle class="dot" cx="240" cy="67" r="4"/>
<circle class="dot" cx="90" cy="84" r="4"/>
<circle class="dot" cx="300" cy="101" r="4"/>
<circle class="dot" cx="120" cy="118" r="4"/>
<circle class="dot" cx="210" cy="135" r="4"/>
<text x="250" y="67" text-anchor="start" dominant-baseline="central" class="ta">P</text>
<text x="80" y="84" text-anchor="end" dominant-baseline="central" class="ta">Q</text>
<text x="310" y="101" text-anchor="start" dominant-baseline="central" class="tb">R</text>
<text x="110" y="118" text-anchor="end" dominant-baseline="central" class="tb">S</text>
<text x="220" y="135" text-anchor="start" dominant-baseline="central" class="tb">T</text>
<text x="8" y="156" text-anchor="start" dominant-baseline="central" class="sm">SCAN-EDF：共 140 個磁柱</text>
<text x="90" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">20</text>
<line class="ax" x1="90" y1="182" x2="90" y2="186"/>
<text x="120" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">30</text>
<line class="ax" x1="120" y1="182" x2="120" y2="186"/>
<text x="180" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">50</text>
<line class="ax" x1="180" y1="182" x2="180" y2="186"/>
<text x="210" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">60</text>
<line class="ax" x1="210" y1="182" x2="210" y2="186"/>
<text x="240" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">70</text>
<line class="ax" x1="240" y1="182" x2="240" y2="186"/>
<text x="300" y="174" text-anchor="middle" dominant-baseline="central" class="sm mono">90</text>
<line class="ax" x1="300" y1="182" x2="300" y2="186"/>
<line class="ax" x1="30" y1="184" x2="330" y2="184"/>
<line class="arw-a" x1="180" y1="198" x2="233.3" y2="213.1"/>
<polygon class="ah-a" points="240,215 232.2,216.8 234.3,209.4"/>
<line class="arw-a" x1="240" y1="215" x2="97" y2="231.2"/>
<polygon class="ah-a" points="90,232 96.5,227.4 97.4,235"/>
<line class="arw-b" x1="90" y1="232" x2="113.9" y2="245.5"/>
<polygon class="ah-b" points="120,249 112,248.9 115.8,242.2"/>
<line class="arw-b" x1="120" y1="249" x2="203.1" y2="264.7"/>
<polygon class="ah-b" points="210,266 202.4,268.5 203.8,260.9"/>
<line class="arw-b" x1="210" y1="266" x2="293.1" y2="281.7"/>
<polygon class="ah-b" points="300,283 292.4,285.5 293.8,277.9"/>
<circle class="dot" cx="180" cy="198" r="4"/>
<circle class="dot" cx="240" cy="215" r="4"/>
<circle class="dot" cx="90" cy="232" r="4"/>
<circle class="dot" cx="120" cy="249" r="4"/>
<circle class="dot" cx="210" cy="266" r="4"/>
<circle class="dot" cx="300" cy="283" r="4"/>
<text x="250" y="215" text-anchor="start" dominant-baseline="central" class="ta">P</text>
<text x="80" y="232" text-anchor="end" dominant-baseline="central" class="ta">Q</text>
<text x="128" y="238" text-anchor="start" dominant-baseline="central" class="tb">S</text>
<text x="218" y="255" text-anchor="start" dominant-baseline="central" class="tb">T</text>
<text x="310" y="283" text-anchor="start" dominant-baseline="central" class="tb">R</text>
<rect class="fa" x="40" y="298" width="14" height="4"/>
<text x="60" y="300" text-anchor="start" dominant-baseline="central" class="sm ta">截止 100：P、Q</text>
<rect class="fb" x="196" y="298" width="14" height="4"/>
<text x="216" y="300" text-anchor="start" dominant-baseline="central" class="sm tb">截止 200：R、S、T</text>
</svg>
<figcaption>橫軸是磁柱，往下是服務的先後。紅色箭頭是截止時間 100 的第一批（P、Q），藍色是截止時間 200 的第二批（R、S、T）。兩種都先做完第一批；SCAN-EDF 只是把第二批換成順路的順序。</figcaption>
</figure>

- **單純 EDF**（截止時間一樣就照名稱順序）：P、Q、R、S、T，路徑 50 → 70 → 20 → 90 → 30 → 60，共移動 ${20+50+70+60+30=230}$ 個磁柱。
- **SCAN-EDF**：截止時間 100 的 P、Q 是第一批。讀寫頭往上，先到 70（P），再回頭到 20（Q）。截止時間 200 的 R、S、T 是第二批：讀寫頭在 20、正往下走，下面已經沒有這一批的要求，就回頭往上，依序到 30（S）、60（T）、90（R）。路徑 50 → 70 → 20 → 30 → 60 → 90，共移動 ${20+50+10+30+30=140}$ 個磁柱。

兩種都先做完第一批，截止時間的先後沒有變，SCAN-EDF 只是在同一批裡改成順路的順序。截止時間都不一樣時要怎麼分批，下面的考古題會講。

<div id="ex-101-q4"></div>

!!! example "101 Q4（10%）"
    <div class="en-q" markdown="1">

    4\. (10%) In a multimedia system, SCAN-EDF is a popular disk scheduling scheme. Suppose that you have the following file requests (request, deadline, cylinder):

    (A, 150, 25), (B, 201, 112), (C, 399, 95), (D, 94, 31), (E, 295, 185), (F, 78, 85), (G, 165, 150), (H, 125, 101), (I, 300, 85), (J, 210, 90).

    Considering that the disk head is currently on cylinder 49 and moving toward cylinder 50, please show how the disk head moves to satisfy all requests using SCAN-EDF.

    </div>

    **這題在問什麼**　多媒體系統常用 SCAN-EDF 排磁碟的要求。有 10 個檔案要求，每個寫成（名稱, 截止時間, 磁柱）：例如 (A, 150, 25) 是要求 A，截止時間 150，要讀磁柱 25。讀寫頭現在在磁柱 49，正往 50 移動（也就是往編號大的方向）。問用 SCAN-EDF 時，讀寫頭怎麼移動才能滿足所有要求，10 分。

    **怎麼解**

    1. SCAN-EDF 是 EDF（earliest deadline first，截止時間最早的先做）加上 SCAN：基本上照截止時間的先後；截止時間相同或很接近的要求放在同一批（batch），批裡照 SCAN 的順序服務，省移動距離。
    2. 這題的截止時間都不一樣，要自己定「多接近算同一批」。常見的做法是每 100 分一批（0–99、100–199……），作答時寫出這個假設。
    3. 一批一批做：從讀寫頭現在的位置和方向出發，先往目前的方向服務這一批，這個方向沒有了再回頭。

    **詳解**　截止時間每 100 分一批：

    | 批 | 截止時間 | 要求（磁柱） | 服務順序 | 說明 |
    |---|---|---|---|---|
    | 1 | 0–99 | D(31)、F(85) | F → D | 在 49 往上，先遇到 85，再回頭到 31 |
    | 2 | 100–199 | A(25)、H(101)、G(150) | A → H → G | 在 31 往下，先到 25，再回頭往上 |
    | 3 | 200–299 | J(90)、B(112)、E(185) | E → B → J | 在 150 往上，先到 185，再回頭往下 |
    | 4 | 300–399 | I(85)、C(95) | I → C | 在 90 往下，先到 85，再回頭到 95 |

    讀寫頭的路徑：49 → 85 → 31 → 25 → 101 → 150 → 185 → 112 → 90 → 85 → 95，服務順序是 **F, D, A, H, G, E, B, J, I, C**。每批到最後一個要求就回頭的話，總共移動 366 個磁柱。

    如果不分批，截止時間又都不一樣，SCAN-EDF 就等於單純的 EDF：F, D, H, A, G, B, J, E, I, C。所以分批的方法一定要寫出來。

<div class="vq" data-qid="v-101-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q4.** 同樣是 SCAN-EDF，改成截止時間相同的要求是一批，批裡照 SCAN 的方向服務。

<div class="en-q" markdown="1">

A multimedia server uses SCAN-EDF: requests are served in order of deadline, and requests with the same deadline are served in SCAN order. The pending requests (request, deadline, cylinder) are:

(A, 100, 80), (B, 100, 20), (C, 100, 150), (D, 200, 60), (E, 200, 190), (F, 300, 30), (G, 300, 120), (H, 300, 10).

The disk head is on cylinder 70 and moving toward higher cylinders. Show how the disk head moves to satisfy all requests. (Within a batch, assume that the head reverses as soon as no request of the batch remains in its current direction.)

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 照截止時間分批：100 是 A、B、C；200 是 D、E；300 是 F、G、H。
    2. 一批一批做。每一批從讀寫頭現在的位置和方向出發，先服務這個方向上的，沒有了再回頭。
    3. 記住每一批做完時讀寫頭的方向，下一批從這個方向開始。

    **詳解**

    | 批 | 要求（磁柱） | 出發時 | 服務順序 |
    |---|---|---|---|
    | 100 | A(80)、B(20)、C(150) | 70，往上 | A → C，回頭 → B |
    | 200 | D(60)、E(190) | 20，往下 | 下面沒有，回頭 → D → E |
    | 300 | F(30)、G(120)、H(10) | 190，往上 | 上面沒有，回頭 → G → F → H |

    讀寫頭的路徑：70 → 80 → 150 → 20 → 60 → 190 → 120 → 30 → 10，服務順序是 **A, C, B, D, E, G, F, H**。每段移動 10、70、130、40、130、70、90、20，總共 560 個磁柱。

    截止時間相同的要求，單純的 EDF 不知道要先做哪一個；SCAN-EDF 用 SCAN 的方向決定，省下移動的距離。

    **答案**：A, C, B, D, E, G, F, H；路徑 70 → 80 → 150 → 20 → 60 → 190 → 120 → 30 → 10，共 560 個磁柱。

</div>

<div class="mcq" data-ans="3" data-qid="u5-sched-edf" markdown="1">

**觀念題 26.** 多媒體系統為什麼用 SCAN-EDF，而不是單純的 EDF 或單純的 SCAN？

1. SCAN-EDF 的移動距離一定最短
2. EDF 比較難實作
3. 單純 EDF 只看截止時間，讀寫頭可能來回亂跑；單純 SCAN 不管截止時間。分批後，同一批照 SCAN 走，既省距離又趕得上截止時間
4. SCAN 會 starvation

??? quiz "看解析"
    **C**。多媒體資料（影片、聲音）晚了就沒用，截止時間最重要；但完全照截止時間排，讀寫頭會跑很多冤枉路。截止時間差不多的放一批，批裡用 SCAN 的順序，兩邊都顧到。

</div>

### 5.5 檔案系統與 I/O 的考古題補充：目錄、mount、開檔表、I/O 方式 {#u5-more}

104、105、107 年的「File System and I/O」小題，每題 2–4%，加起來將近 25%：目錄有哪幾種結構（[104 Q6(1)](#ex-104-q6-1)）、mount point 是什麼（[105 Q2](#ex-105-q2)）、開檔時 UNIX 記住哪些資訊、CPU 怎麼知道 I/O 做完了（[107 Q3](#ex-107-q3)）、memory-mapped I/O（[104 Q7(4)](#ex-104-q7-4)）。都是恐龍書的名詞，**會講「為什麼要這樣做」**就能拿分。

#### 目錄結構（104 Q6(1)、105 Q2(2)）：檔案越來越多，怎麼放？

| 結構 | 長相 | 好處 | 問題 |
|---|---|---|---|
| single-level | 所有檔案放同一個目錄 | 最簡單 | 檔名不能重複，人多、檔案多就亂 |
| two-level | 每個使用者一個目錄 | 不同使用者可以用一樣的檔名 | 不能再分類，使用者之間不好共享 |
| tree-structured | 目錄裡可以再開子目錄 | 可以分類；有 current directory，用絕對、相對路徑 | 一個檔案只屬於一個目錄，不能共享 |
| acyclic-graph | 樹再加上 link，同一個檔案可以出現在好幾個目錄 | 可以共享 | 一個檔案有好幾個名字；刪除時要用 reference count，不然會留下指到不存在檔案的 link（dangling pointer） |
| general graph | link 可以形成迴圈 | 最有彈性 | 走訪可能繞不出來；迴圈裡的檔案可能沒人用卻刪不掉，要 garbage collection |

**multilevel（樹狀）命名的好處**：檔案可以照用途分類；不同目錄裡可以有同名的檔案（路徑不同就不衝突）；用路徑一層一層找，比在一個大目錄裡找快。

<div id="ex-104-q6-1"></div>

!!! example "104 Q6(1)（3%）"
    <div class="en-q" markdown="1">

    6\. **[File System and Disk: 10%]**

    (1) Except for single-level and two-level directories, what are the three popular schemes to define the logical structure of directories? (3%)

    <div class="dim" markdown="1">

    (2) Suppose that the range of a disk's cylinders is [1, 200] and the disk head currently stops at cylinder 55. Let the disk queue contain the requests of blocks on cylinders {99, 187, 39, 124, 14, 131, 65, 70}. Please show how the disk head moves in the SSTF, SCAN, C-SCAN, and C-LOOK disk scheduling schemes. (6%)

    (3) What is a component unit of the distributed file system? (1%)

    </div>

    </div>

    **這題在問什麼**　除了 single-level 和 two-level directory，用來定義目錄邏輯結構（logical structure of directories）的三種常見方法（popular schemes）是什麼，3 分。淡色的 (2) 問磁碟排程，在 [5.4](#ex-104-q6-2)；(3) 問分散式檔案系統，在 [6.3](#ex-104-q6-3)。

    **怎麼解**　恐龍書的目錄結構從簡單到複雜是 single-level、two-level、tree-structured、acyclic-graph、general graph。去掉題目說的前兩種，剩下三種。每種寫出名稱，再一句話說它的長相和特點（上面的表）。

    **詳解**

    1. **tree-structured directories**：目錄底下可以再開子目錄，形成一棵樹。每個檔案有唯一的路徑：絕對路徑從根目錄開始，相對路徑從 current directory 開始。使用者可以自己把檔案分類。
    2. **acyclic-graph directories**：在樹的基礎上允許共享，同一個檔案或子目錄可以透過 link 出現在好幾個目錄裡，但不能形成迴圈。刪除時要用 reference count，避免留下指到不存在檔案的 link（dangling pointer）。
    3. **general graph directories**：link 可以任意連，允許迴圈，最有彈性。但走訪目錄時可能繞不出來；迴圈裡的檔案可能已經沒人用，reference count 卻不會歸 0，要靠 garbage collection 才回收得了。

<div class="vq" data-qid="v-104-q6-1" markdown="1">

<div class="exq" markdown="1">

**變化題 104 Q6(1).** 同樣是目錄結構，改用 acyclic graph 的 hard link 和 symbolic link，看刪除檔案時會怎樣。

<div class="en-q" markdown="1">

An acyclic-graph directory uses hard links with reference counts. A file is created as /a/F, and then hard links /b/G and /c/H to the same file are added. In addition, /d/S is a symbolic link to /a/F.

(a) What is the file's reference count?

(b) After /a/F and /b/G are deleted, is the file's data still on disk? What happens when a process opens /d/S?

(c) When is the file's space finally freed?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　hard link 是目錄裡另一筆指到同一個檔案（同一個 i-node）的項目，會算進 reference count；symbolic link 只記一個路徑名稱，不算。每刪掉一個名字 count 就減 1，減到 0 才真的刪掉檔案。

    **詳解**

    **(a)** /a/F、/b/G、/c/H 三個名字都指到這個檔案，reference count 是 **3**。/d/S 是 symbolic link，只存了路徑「/a/F」，不算。

    **(b)** 刪掉兩個名字後 count 是 1，資料**還在**，可以用 /c/H 開。但 /d/S 存的路徑 /a/F 已經不存在，開 /d/S 會失敗（找不到檔案），它變成懸空的連結（dangling link）。

    **(c)** 等 /c/H 也被刪掉、count 變成 0 時，系統才回收這個檔案的 i-node 和資料區塊。

    **答案**：(a) 3；(b) 資料還在（count 是 1），開 /d/S 會失敗；(c) /c/H 也刪掉、count 變成 0 時。

</div>

<div class="mcq" data-qid="u5-more-1" data-ans="3" markdown="1">

**觀念題 27.** acyclic-graph 目錄讓同一個檔案出現在好幾個目錄。刪除檔案時最需要處理的問題是？

1. 檔名太長
2. 目錄會形成迴圈
3. 其他目錄的 link 會指到已經刪掉的檔案
4. 檔案會被複製好幾份

??? quiz "看解析"
    **C**。dangling pointer。解法是 reference count：記錄有幾個 link 指到這個檔案，歸 0 才真的刪。B 是 general graph 的問題，acyclic 本來就不允許迴圈。D 錯：link 不是複製，只有一份資料。

</div>

#### mount point（105 Q2(1)）：把另一個檔案系統接上來

一顆硬碟、一支隨身碟各有自己的檔案系統。**mount** 是把一個檔案系統「接」到目前目錄樹的某個目錄上，那個目錄叫 **mount point**（通常是空目錄）。接上之後，`/mnt/usb/report.txt` 就是隨身碟裡的 `report.txt`，使用者看到的是一棵完整的樹，不用管檔案實際在哪個裝置。

<div class="mcq" data-ans="3" data-qid="u5-more-mount" markdown="1">

**觀念題 28.** 把隨身碟 mount 到 `/mnt/usb` 之前，`/mnt/usb` 裡本來就有一個檔案 `a.txt`。mount 之後會怎樣？

1. `a.txt` 被刪掉
2. `a.txt` 被複製到隨身碟
3. `a.txt` 被蓋住、暫時看不到；unmount 之後又會出現
4. mount 失敗

??? quiz "看解析"
    **C**。mount 之後，`/mnt/usb` 底下看到的是隨身碟的內容，原本的檔案還在硬碟上，只是被蓋住了。所以 mount point 通常用空目錄。（有些系統不允許 mount 到非空目錄，但 UNIX 的一般行為是蓋住。）

</div>

#### 開檔時 OS 記住哪些資訊（107 Q3(1)）

每次讀寫都從頭找目錄太慢，所以 `open()` 時把資訊放進 **open-file table**，之後用 file descriptor 直接查表：

| 資訊 | 用途 | 放在哪 |
|---|---|---|
| file pointer | 目前讀寫到哪裡 | 每個 process 各一份（兩個 process 讀同一個檔，位置不一樣） |
| file-open count | 有幾個 process 開著這個檔 | 系統共用的表；歸 0 時才把這一格清掉 |
| disk location | 檔案在磁碟的位置 | 系統共用的表，不用每次重查 |
| access rights | 這個 process 用什麼模式開（唯讀、可寫） | 每個 process 各一份 |

<div class="mcq" data-qid="u5-more-3" data-ans="4" markdown="1">

**觀念題 29.** open-file table 裡，哪一項是**每個 process 各自一份**的？

1. disk location
2. file-open count
3. 檔案大小
4. file pointer

??? quiz "看解析"
    **D**。兩個 process 同時讀一個檔案，讀到的位置可以不一樣，所以 file pointer 要各自記。disk location、open count 是這個檔案共用的資訊，放在系統共用的表。

</div>

#### CPU 怎麼知道 I/O 做完了（107 Q3(4)、104 Q7(4)）

| 方法 | 怎麼做 | 適合 | 缺點 |
|---|---|---|---|
| polling（busy waiting） | CPU 一直讀裝置的 status register，看 busy 位元變 0 沒 | 裝置很快、馬上就好 | 裝置慢時 CPU 空轉 |
| interrupt | 裝置好了就拉中斷線通知 CPU，CPU 跳去執行 interrupt handler | 裝置慢、事件不常發生 | 每次中斷都要存狀態、切換，量大時開銷大 |
| DMA（direct memory access） | CPU 告訴 DMA controller 要搬哪一塊、搬到哪，DMA 自己在裝置和記憶體之間搬，**整塊搬完才中斷一次** | 大量資料（磁碟、網路） | 要 DMA 硬體；搬的時候跟 CPU 搶記憶體匯流排（cycle stealing） |

<div class="mcq" data-qid="u5-more-2" data-ans="2" markdown="1">

**觀念題 30.** 要把磁碟上 1 MB 的資料讀進記憶體，哪一種方式最不佔 CPU？

1. polling
2. DMA
3. 每個 byte 一次 interrupt
4. memory-mapped I/O 加上 polling

??? quiz "看解析"
    **B**。DMA controller 自己搬整塊資料，搬完才中斷 CPU 一次。polling 讓 CPU 一直等；每個 byte 一次中斷，中斷的開銷會比搬資料還大。

</div>

<div data-qid="u5-more-4" markdown="1">

**觀念題 31.** 什麼情況下 polling 反而比 interrupt 好？

??? quiz "看參考答案"
    **裝置很快、資料馬上就會好**的時候。這時 CPU 只要檢查幾次 status register 就等到了；如果改用 interrupt，要存目前的狀態、跳去 handler、再恢復，這些開銷可能比等幾個 cycle 還久。

    反過來，裝置很慢（例如鍵盤、磁碟）或事件不常發生時，polling 會讓 CPU 大部分時間在空轉，用 interrupt 才能讓 CPU 先去做別的事。

</div>

**I/O 裝置的暫存器**：通常有 data-in（給 CPU 讀）、data-out（CPU 寫給裝置）、status（忙不忙、有沒有錯誤）、control（下命令）四種。

**CPU 怎麼碰到這些暫存器**：

- **I/O port**：用特殊的 I/O 指令（例如 x86 的 `in`、`out`）。
- **memory-mapped I/O**：把裝置的暫存器對應到記憶體位址，CPU 用一般的 load／store 讀寫。好處是不用特殊指令、程式好寫，大量資料（例如顯示卡的畫面記憶體）直接寫記憶體就好，比一個 byte 一個 byte 用 I/O 指令送快。

<div id="ex-104-q7-4"></div>

!!! example "104 Q7(4)（3%）"
    <div class="en-q" markdown="1">

    7\. **[Memory: 15%]**

    <div class="dim" markdown="1">

    (1) Let the time to search the TLB and to access memory is 25 ns and 95 ns, respectively. Supposing that the TLB has 80% hit ratio, what is the effective memory-access time? Notice that you have to give the calculation. (3%)

    (2) Please explain both external and internal fragmentation in memory allocation. (4%)

    (3) From the viewpoint of a process, what is thrashing? (2%)

    </div>

    (4) What is memory-mapped I/O? Why do we need it? (3%)

    <div class="dim" markdown="1">

    (5) Why can virtual memory speed up process creation? (3%)

    </div>

    </div>

    **這題在問什麼**　什麼是 memory-mapped I/O，為什麼需要它，3 分。兩件事都要答：它怎麼運作，以及它帶來什麼好處。淡色的小題在別處：(1) 在 [4.2](#ex-104-q7-1)、(2) 在 [4.5](#ex-104-q7-2)、(3) 在 [4.3](#ex-104-q7-3)、(5) 在 [4.3](#ex-104-q7-5)。

    **怎麼解**　先想沒有它的時候怎麼做：I/O controller 有自己的暫存器，CPU 要用特殊的 I/O 指令（例如 x86 的 `in`、`out`）才能讀寫它們。memory-mapped I/O 把這些暫存器對應到記憶體位址。所以答案分兩段：怎麼對應（what），以及這樣做方便在哪裡、快在哪裡（why）。

    **詳解**

    **什麼是 memory-mapped I/O**：保留一段記憶體位址，對應到 I/O 裝置的暫存器（control、status、data-in、data-out）。CPU 對這些位址做一般的讀寫（load／store 指令），實際上就是在讀寫裝置的暫存器，例如把資料寫進 data-out register、讀 status register 看裝置忙不忙。

    **為什麼需要**：

    - **方便**：不用特殊的 I/O 指令，用一般存取記憶體的指令就能操作裝置，寫 driver 時裝置暫存器就像一般的變數。
    - **快**：適合反應快、資料量大的裝置。例如顯示卡把螢幕的內容對應到一段記憶體，程式直接把要顯示的資料寫進去，比用 I/O 指令一個 byte 一個 byte 送快得多。

    缺點是這段位址很容易被寫錯的指標改到，所以要靠記憶體保護，只讓 kernel 存取。

<div class="vq mcq" data-ans="3" data-qid="v-104-q7-4" markdown="1">

**變化題 104 Q7(4).** 同樣是 memory-mapped I/O，改問它的缺點。

<div class="en-q" markdown="1">

Which of the following is a drawback of memory-mapped I/O?

</div>

1. The CPU needs special I/O instructions to access the device registers.
2. It cannot be used for graphics controllers.
3. A stray write through a bad pointer can change device registers, so the region must be protected.
4. It is always slower than using I/O instructions for large transfers.

??? quiz "看答案"
    **怎麼解**　memory-mapped I/O 把裝置的暫存器對應到一段記憶體位址，用一般的 load／store 存取。好處和壞處都來自「它看起來就像記憶體」。

    **詳解**　答案是 C。裝置暫存器看起來就是記憶體，程式裡一個寫錯的指標也可能寫到這段位址、改掉裝置的狀態，所以要靠記憶體保護，只讓 kernel（driver）存取。A 說反了：不用特殊的 I/O 指令正是它的好處。B 錯：顯示卡的 frame buffer 正是最典型的例子。D 錯：大量資料直接用一般的記憶體指令寫進去，通常比用 I/O 指令一個一個送快。

    **答案**：C（寫錯的指標可能改到裝置暫存器）。

</div>

**blocking、nonblocking、asynchronous I/O**：blocking 是等 I/O 做完才回來（process 被暫停）；nonblocking 是馬上回來，有多少資料就給多少；asynchronous 是馬上回來，I/O 在背後做，**做完再通知**。

<div class="mcq" data-ans="3" data-qid="u5-more-async" markdown="1">

**觀念題 32.** process 發出 I/O 要求後馬上回來繼續做事，I/O 在背後進行，**整個做完**才通知它。這是哪一種？

1. blocking
2. nonblocking
3. asynchronous
4. polling

??? quiz "看解析"
    **C**。nonblocking 也是馬上回來，但回來時就給「現在有多少」，不會在之後通知；asynchronous 是回來時什麼都還沒拿到，等全部做完再通知（例如 signal 或 callback）。

</div>

#### 綜合考古題（105 Q2、107 Q3）

<div id="ex-105-q2"></div>

!!! example "105 Q2（10%）"
    <div class="en-q" markdown="1">

    2\. **[File System and I/O: 10%]**

    (1) What is a mount point? (2%)

    (2) What is the advantage of multilevel naming? (2%)

    (3) What are the two parts of the random-access time for a magnetic disk? (2%)

    (4) Please explain the two interrupt request lines for a CPU? (4%)

    </div>

    **這題在問什麼**　檔案系統和 I/O 的四小題，各小題互不相關：

    - (1) 2 分：什麼是 mount point。
    - (2) 2 分：multilevel naming（用多層目錄和路徑來命名檔案）有什麼好處。
    - (3) 2 分：磁碟（magnetic disk）的隨機存取時間（random-access time）由哪兩個部分組成。
    - (4) 4 分：解釋 CPU 的兩條中斷要求線（interrupt request lines）。

    **怎麼解**

    1. (1) 先講 mount 是什麼動作，再講 mount point 是哪個位置；舉一個例子最清楚。
    2. (2) multilevel 對比的是所有檔案擠在同一層：從「分類、同名、找得快」三方面講。
    3. (3) 跟 [114 Q8g](#ex-114-q8g) 一樣：讀寫頭到達要讀的位置之前，兩段機械動作的時間。
    4. (4) 跟 [113 Q5b](#ex-113-q5b) 一樣：一條 non-maskable、一條 maskable，各寫能不能關掉和用在哪裡。

    **詳解**

    **(1)** 一個檔案系統要先 mount（掛載）才能使用：作業系統把它接到目前目錄樹的某個目錄上，這個目錄就是 **mount point**（通常是空目錄）。例如隨身碟 mount 到 `/mnt/usb` 之後，`/mnt/usb/report.txt` 就是隨身碟上的 `report.txt`。使用者看到的是一棵完整的目錄樹，不用管檔案實際在哪個裝置上。

    **(2)** multilevel（樹狀）命名的好處：

    - 檔案可以照用途、照使用者分組，比較好管理。
    - 不同目錄裡可以有同名的檔案，完整路徑不同就不會衝突，例如每個使用者都可以有自己的 `test.c`。
    - 照路徑一層一層找，每一層的目錄都不大，比在一個巨大的目錄裡搜尋快。

    **(3)** **seek time**（手臂把讀寫頭移到正確磁柱的時間）和 **rotational latency**（等要讀的 sector 轉到讀寫頭下面的時間）。

    **(4)** 大部分 CPU 有兩條中斷要求線：

    - **non-maskable interrupt**：不能被關掉，保留給不能等的事件，例如無法修正的記憶體錯誤。
    - **maskable interrupt**：CPU 在執行不能被打斷的關鍵指令序列之前，可以先把它關掉，之後再處理。一般裝置的 controller 用這一條要求服務。

<div class="vq" data-qid="v-105-q2" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q2.** 同樣是 mount point，改成實際掛載一個隨身碟，看路徑怎麼變、原本目錄裡的檔案會怎樣。

<div class="en-q" markdown="1">

A USB flash drive holds a file system whose root directory contains the directory docs, and docs contains the file a.txt. The drive is mounted at /mnt/usb.

(a) What is the full path name of a.txt after mounting?

(b) Before mounting, /mnt/usb contained a file old.txt. What happens to old.txt while the drive is mounted, and after it is unmounted?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　mount 之後，隨身碟上檔案系統的根目錄就接在 mount point 上：mount point 這個目錄的內容，變成隨身碟根目錄的內容。

    **詳解**

    **(a)** 隨身碟的根目錄接到 /mnt/usb，所以 a.txt 的完整路徑是 **/mnt/usb/docs/a.txt**。

    **(b)** 掛載期間，/mnt/usb 顯示的是隨身碟的內容，old.txt 被**蓋住**看不到，但沒有被刪掉。unmount 之後，/mnt/usb 又變回原本的目錄，old.txt 重新出現。所以 mount point 通常選空的目錄。

    **答案**：(a) /mnt/usb/docs/a.txt；(b) 掛載期間被蓋住、看不到，unmount 後又出現，不會被刪掉。

</div>

<div id="ex-107-q3"></div>

!!! example "107 Q3(1)(3)(4)（9%）"
    <div class="en-q" markdown="1">

    3\. **[Storage and I/O Management: 15%]**

    (1) When a file is opened, what are the four items of file information kept in UNIX? (4%)

    <div class="dim" markdown="1">

    (2) Consider a disk queue with requests for I/O to blocks on cylinders 100, 185, 40, 120, 2, 138, 75 and 87. Let the disk head currently stay at cylinder 60, and the maximum cylinder be 200. Please give the results of SSTF and C-LOOK scheduling methods. (6%)

    </div>

    (3) How does the parity bit work in RAID? (2%)

    (4) Give three methods for CPU to know whether data are ready in an I/O device. (3%)

    </div>

    **這題在問什麼**　儲存和 I/O 管理的小題，這裡是其中三題，各小題互不相關（淡色的 (2) 問磁碟排程，在 [5.4](#ex-107-q3-2)）：

    - (1) 4 分：UNIX 打開一個檔案時，系統記住哪四項檔案資訊（four items of file information）。
    - (3) 2 分：RAID 的 parity bit 怎麼運作。
    - (4) 3 分：CPU 怎麼知道 I/O 裝置的資料好了沒（whether data are ready），寫出三種方法。

    **怎麼解**

    1. (1) 想「開檔之後，每次讀寫都會用到什麼」：讀到哪裡、還有幾個 process 開著、檔案在磁碟的哪裡、准不准這樣用。四項各寫一句用途（上面的表）。
    2. (3) parity 是幾顆磁碟同一位置的資料做 XOR。寫兩件事：平常怎麼算、壞一顆時怎麼用它救回資料。舉一個小例子最清楚。
    3. (4) 恐龍書 I/O 硬體的三種方式：polling、interrupt、DMA。每種寫 CPU 是怎麼知道資料好了。

    **詳解**

    **(1)** 開檔時，系統在 open-file table 記住：

    - **file pointer**：目前讀寫到檔案的哪個位置，下一次 read、write 從這裡開始。每個開檔的 process 各有一份。
    - **file-open count**：這個檔案現在被幾個 process 打開。每次 close 減 1，歸 0 時才把這一格從表裡移除。
    - **disk location of the file**：檔案在磁碟上的位置。放在記憶體裡，之後每次讀寫不用再去磁碟找。
    - **access rights**：這個 process 用什麼模式開檔（例如唯讀、可讀寫），系統用它決定之後的 I/O 要求准不准。

    **(3)** 幾顆資料磁碟同一個位置的位元做 XOR，結果存成 parity：每一個位置（連 parity 在內）的 1 都是偶數個。壞掉一顆時，controller 知道是哪一顆壞了，把剩下的資料和 parity 再 XOR 一次，就得到壞掉那顆的資料。例如三顆資料磁碟分別存 1011、0110、1100：

    - parity ＝ 1011 XOR 0110 XOR 1100 ＝ 0001。
    - 第二顆壞了：1011 XOR 1100 XOR 0001 ＝ 0110，就是原本的資料。

    代價是每次寫入都要跟著更新 parity。RAID 4 把 parity 集中在一顆，那一顆會變成瓶頸；RAID 5 把 parity 輪流放在各顆（[5.0](#u5-0) 的圖）。

    **(4)**

    - **polling**（busy waiting）：CPU 一直讀裝置 controller 的 status register，看 busy 位元；變成 0 就代表做完、資料好了。簡單，但裝置慢的時候 CPU 一直空轉。
    - **interrupt**：CPU 先去做別的事。裝置好了，controller 拉起中斷要求線；CPU 每執行完一個指令都會檢查這條線，發現有中斷就跳去執行中斷處理程式。
    - **DMA**（direct memory access）：資料量大時，CPU 只告訴 DMA controller 要從哪裡搬到哪裡、搬多少，DMA controller 自己在裝置和記憶體之間搬，整塊搬完才發一次中斷通知 CPU。

<div class="vq" data-qid="v-107-q3" markdown="1">

<div class="exq" markdown="1">

**變化題 107 Q3.** 同樣是開檔時記住的資訊和 CPU 知道 I/O 完成的方法，改用實際的情況算數字。另外 [5.8 考古變化 6](#q-u5-exam-6) 也改自這題。

<div class="en-q" markdown="1">

(a) Processes P1 and P2 both open the same file. P1 then reads 100 bytes and P2 reads 50 bytes. What are the file pointers of P1 and P2, and what is the file-open count? After P1 closes the file, what is the open count, and when is the file's entry removed from the system-wide open-file table?

(b) A device delivers 64 KB of data to memory. How many interrupts does the CPU handle if the device interrupts once per byte (interrupt-driven I/O), and how many with DMA?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. file pointer 每個 process 各一份，記自己讀到哪裡；file-open count 整個系統一份，記有幾個 process 開著。
    2. 一個 byte 一次中斷，就要中斷 64 KB 次；DMA 整塊搬完才中斷一次。

    **詳解**

    **(a)** P1 的 file pointer 是 **100**、P2 的是 **50**：各讀各的，互不影響。file-open count 是 **2**。P1 關檔後 count 變成 **1**；等 P2 也關檔、count 變成 0 時，系統才把這個檔案從 system-wide open-file table 移除。

    **(b)** 每個 byte 一次中斷：${64\times1024=65536}$ 次。DMA：CPU 設定好 DMA controller（從哪裡搬到哪裡、搬多少）之後，整塊搬完只中斷 **1 次**。

    **答案**：(a) P1 是 100、P2 是 50，open count 是 2，P1 關檔後是 1，兩個都關、count 變成 0 時才移除；(b) 65,536 次和 1 次。

</div>

#### cache 的寫入策略（107 Q7(10)）

**cache 是什麼**：在慢的儲存（主記憶體、磁碟、遠端的伺服器）前面，放一塊小而快的空間，存最近用過的資料的**副本**。讀的時候很單純：cache 裡有就直接拿。麻煩的是**寫**：資料改了以後，cache 裡的副本和下一層的原本就不一樣了，什麼時候把下一層也改掉？

<figure class="fig">
<svg viewBox="0 0 360 244" role="img" aria-label="write-through：CPU 寫 x=5，cache 和記憶體同時寫，記憶體也是 5，斷電不會丟。write-back：只寫 cache 並標成 dirty，記憶體還是舊的 3，要換出 cache 時才寫回；斷電時 5 就不見了。">
<text x="92" y="12" text-anchor="middle" dominant-baseline="central" class="sm mono">write-through</text>
<rect class="box" x="42" y="26" width="100" height="28" rx="6"/>
<text x="92" y="40" text-anchor="middle" dominant-baseline="central">CPU</text>
<line class="arw-b" x1="92" y1="54" x2="92" y2="78"/>
<polygon class="ah-b" points="92,87 87,78 97,78"/>
<text x="98" y="71" text-anchor="start" dominant-baseline="central" class="sm">寫 x = 5</text>
<rect class="fb" x="32" y="88" width="120" height="44" rx="6"/>
<text x="92" y="101" text-anchor="middle" dominant-baseline="central" class="sm">cache：x = 5</text>
<text x="268" y="12" text-anchor="middle" dominant-baseline="central" class="sm mono">write-back</text>
<rect class="box" x="218" y="26" width="100" height="28" rx="6"/>
<text x="268" y="40" text-anchor="middle" dominant-baseline="central">CPU</text>
<line class="arw-b" x1="268" y1="54" x2="268" y2="78"/>
<polygon class="ah-b" points="268,87 263.1,78 272.9,78"/>
<text x="274" y="71" text-anchor="start" dominant-baseline="central" class="sm">寫 x = 5</text>
<rect class="fb" x="208" y="88" width="120" height="44" rx="6"/>
<text x="268" y="101" text-anchor="middle" dominant-baseline="central" class="sm">cache：x = 5</text>
<rect class="fk" x="244" y="112" width="48" height="16" rx="6"/>
<text x="268" y="120" text-anchor="middle" dominant-baseline="central" class="sm">dirty</text>
<line class="arw-c" x1="92" y1="132" x2="92" y2="158"/>
<polygon class="ah-c" points="92,167 87,158 97,158"/>
<text x="98" y="150" text-anchor="start" dominant-baseline="central" class="sm tc">每次都寫</text>
<rect class="fc" x="32" y="168" width="120" height="32" rx="6"/>
<text x="92" y="184" text-anchor="middle" dominant-baseline="central" class="sm">記憶體：x = 5</text>
<text x="92" y="224" text-anchor="middle" dominant-baseline="central" class="sm tc">斷電：記憶體已經是 5</text>
<line class="db" x1="268" y1="133" x2="268" y2="158"/>
<polygon class="ah-b" points="268,167 263.1,158 272.9,158"/>
<text x="274" y="142" text-anchor="start" dominant-baseline="central" class="sm">換出時</text>
<text x="274" y="158" text-anchor="start" dominant-baseline="central" class="sm">才寫回</text>
<rect class="ft" x="208" y="168" width="120" height="32" rx="6"/>
<text x="268" y="184" text-anchor="middle" dominant-baseline="central" class="sm">記憶體：x = 3</text>
<text x="268" y="224" text-anchor="middle" dominant-baseline="central" class="sm tt">斷電：5 不見了</text>
</svg>
<figcaption>write-through 每次寫都同時寫到下一層，斷電也不會丟；write-back 只改 cache 並標成 dirty，等這一塊被換出 cache 才寫回，還沒寫回之前斷電，新的 5 就不見了。</figcaption>
</figure>

- **write-through**：每次寫，cache 和下一層**同時寫**。下一層永遠是最新的；代價是每次寫都要等慢的那一層。
- **write-back**：只寫 cache，並在這一塊做個記號 **dirty**（被改過），等這一塊**要被換出 cache** 時才寫回下一層，跟 [4.3 的 dirty bit](#u4-3) 是同一個想法。同一塊被改很多次，最後只要寫回一次，快很多。

**哪一種比較可靠**：如果 cache 的內容突然不見（斷電、當機），write-through 的下一層已經有最新的資料，不會遺失；write-back 還沒寫回的 dirty 資料就不見了。write-through 可靠但慢，write-back 快但可能遺失，這是一組取捨。

<div id="ex-107-q7-10"></div>

!!! example "107 Q7(10)（1%）"
    <div class="en-q" markdown="1">

    7\. **[True/False Question: 10%]** Please mark ‘O’ or ‘X’ to answer each question.

    (10) Write-through policy is more reliable than write-back policy for caches. (1%)

    </div>

    **這題在問什麼**　107 Q7 是 10 小題是非，每題 1 分，標 O（對）或 X（錯）就好，各小題互不相關。(1)～(5) 是資料結構（在[資結 7.1](ds.html#ex-107-q7)）；OS 的 (6)、(7)、(8)、(9) 分別在 [1.1 的 thread](#ex-107-q7-6)、[1.1 的 PCB](#ex-107-q7-7)、[1.2](#ex-107-q7-8)、[3.2](#ex-104-q8-2)。(10) 說：對 cache 來說，write-through 的寫入策略比 write-back 可靠（more reliable），問對不對。

    **怎麼解**　先分清楚兩種策略：write-through 每次寫入都同時寫 cache 和下一層（例如主記憶體）；write-back 只寫 cache，等這一塊要被換出去時才寫回下一層。「可靠」指的是 cache 的內容突然不見（斷電、當機）時，資料會不會遺失。

    **詳解**　答案是 **O**。write-through 每次寫入都馬上寫到下一層，下一層的資料永遠是最新的，cache 的內容不見了也不會遺失修改。write-back 改過的資料（dirty）只在 cache 裡，還沒寫回之前出事，這些修改就不見了。代價是 write-through 每次寫入都要寫下一層，比較慢，所以常搭配 write buffer。

    恐龍書講分散式檔案系統的 cache 更新策略時，也是同樣的取捨：write-through 的優點就是可靠，client 當機時幾乎不會遺失資料，但每次寫入都要等資料送到 server；delayed-write（也就是 write-back）比較快，但 client 當機時，還沒寫回的資料就不見了。硬體 cache 的寫入策略在計算機結構的 [2.5](arch.html#u2-write)。

<div class="vq mcq" data-ans="1" data-qid="v-107-q7-10" markdown="1">

**變化題 107 Q7(10).** 同樣是 write-through 和 write-back 的是非題，改問寫回下一層的次數。

<div class="en-q" markdown="1">

True or false: With a write-back cache, a block that is written many times before it is replaced is written to main memory only once.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　write-back 只寫 cache、把這一塊標成 dirty，等這一塊要被換出去時才寫回下一層。

    **詳解**　答案是 **O**。不管這一塊在 cache 裡被改了幾次，都只是改 cache 裡的內容；被換出去時才把最後的內容寫回主記憶體一次。write-through 則是每寫一次就寫下一層一次，寫 100 次就要寫 100 次。所以 write-back 寫回的流量少、比較快；代價是 dirty 的資料還沒寫回之前出事就會遺失，比較不可靠（原題問的就是這一點）。

    **答案**：O（True）。

</div>

### 5.6 練習：簡單觀念題 {#u5-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### 磁碟與 RAID

<div class="mcq" data-qid="u5-concept-1" data-ans="2" markdown="1">

**簡單 1.** 5400 RPM 的硬碟，平均 rotational latency 大約是多少？

1. 11.1 ms
2. 5.56 ms
3. 2.78 ms
4. 0.18 ms

??? quiz "看解析"
    **B**。一圈 $\frac{60}{5400}$ 秒 ≈ 11.1 ms，平均要等半圈，約 5.56 ms。A 是轉一整圈的時間。

</div>

<div class="mcq" data-ans="1" data-qid="u5-bank-s1" markdown="1">

**簡單 2.** 磁碟排程（SSTF、SCAN……）主要在縮短哪一段時間？

1. seek time
2. rotational latency
3. transfer time
4. 三段都一樣

??? quiz "看解析"
    **A**。排程決定讀寫頭先去哪個磁柱，縮短的是手臂移動的距離，也就是 seek time。等轉和傳輸的時間跟順序無關。

</div>

<div class="mcq" data-qid="u5-concept-3" data-ans="1" markdown="1">

**簡單 3.** 4 顆一樣大的硬碟做 RAID 5，可以用來存資料的容量是幾顆硬碟的量？

1. 3 顆
2. 2 顆
3. 4 顆
4. 1 顆

??? quiz "看解析"
    **A**。每一列有 1 塊 parity，其他 3 塊是資料，容量是 $\frac{n-1}{n}$。B 是 RAID 1（存兩份）的結果。

</div>

<div class="mcq" data-qid="u5-concept-5" data-ans="2" markdown="1">

**簡單 4.** RAID 5 為什麼把 parity 輪流放在每一顆，而不是集中在同一顆？

1. 讓總容量變大
2. 每次寫入都要更新 parity，集中在一顆會變成瓶頸
3. 讓讀取不用經過 parity
4. 這樣才能同時壞兩顆

??? quiz "看解析"
    **B**。parity 集中在一顆是 RAID 4，所有寫入都要動到那一顆。D 是 RAID 6（P＋Q 兩份校驗）才做得到。

</div>

<div class="mcq" data-ans="3" data-qid="u5-bank-s3" markdown="1">

**簡單 5.** RAID 0 的優缺點是？

1. 很安全，但容量剩一半
2. 可以壞一顆，容量剩 $\frac{n-1}{n}$
3. 讀寫快、容量全部可用，但任何一顆壞掉資料就毀了
4. 可以壞兩顆

??? quiz "看解析"
    **C**。RAID 0 只做 striping，沒有任何備份或校驗。A 是 RAID 1，B 是 RAID 5，D 是 RAID 6。

</div>

#### 檔案配置與 i-node

<div class="mcq" data-qid="u5-concept-2" data-ans="4" markdown="1">

**簡單 6.** 要直接讀一個檔案的第 100 塊，哪一種配置方式最慢？

1. 連續配置
2. 索引配置
3. FAT（表已經讀進記憶體）
4. 鏈結配置（每一塊存下一塊的位置）

??? quiz "看解析"
    **D**。要從第 1 塊開始，一塊一塊讀出「下一塊在哪」，讀了 99 塊才知道第 100 塊在哪。FAT 把這些指標集中在記憶體裡，查表就好；連續配置直接算位置；索引配置查索引區塊。

</div>

<div class="mcq" data-ans="2" data-qid="u5-bank-s2" markdown="1">

**簡單 7.** FAT 為什麼比單純的鏈結配置快？

1. FAT 用連續配置
2. 每一塊的「下一塊」都集中在一張表，表可以放進記憶體，找第 $i$ 塊時只要在記憶體裡查表
3. FAT 不需要指標
4. FAT 會把檔案壓縮

??? quiz "看解析"
    **B**。單純的鏈結配置，指標存在每一個資料區塊裡，要讀出第 1 塊才知道第 2 塊在哪，每一步都要讀磁碟。FAT 還是一個串一個，但查的是記憶體裡的表。

</div>

<div class="mcq" data-ans="2" data-qid="u5-bank-s4" markdown="1">

**簡單 8.** 連續配置用久了，空間被切成很多不連續的小洞。怎麼解決？

1. 改用 RAID
2. 把檔案搬到一起，把小洞合成一大塊（compaction、磁碟重組）
3. 把區塊變大
4. 不用處理，不會影響

??? quiz "看解析"
    **B**。這是外部碎片，跟記憶體的連續配置一樣（[4.5](#u4-alloc)）。搬檔案要花很多時間，所以通常在離峰時做，或乾脆改用鏈結、索引配置。

</div>

<div class="mcq" data-qid="u5-concept-4" data-ans="3" markdown="1">

**簡單 9.** 區塊 2 KB、指標 4 bytes，i-node 有 10 個 direct、1 個 single indirect、1 個 double indirect，最大的檔案有幾個資料區塊？

1. $10+512$
2. $10+2\times512$
3. $10+512+512^2$
4. $512^3$

??? quiz "看解析"
    **C**。一個區塊放 $2048\div4=512$ 個指標。single indirect 指到 512 塊；double indirect 指到 512 個索引區塊，每個再指到 512 塊，共 $512^2$。

</div>

#### 目錄、開檔與 I/O

<div class="mcq" data-ans="2" data-qid="u5-bank-s6" markdown="1">

**簡單 10.** 目前目錄是 `/home/amy`。`/home/amy/os/notes.txt` 寫成相對路徑是什麼？

1. `/os/notes.txt`
2. `os/notes.txt`
3. `home/amy/os/notes.txt`
4. `../os/notes.txt`

??? quiz "看解析"
    **B**。相對路徑從目前目錄開始找，開頭不加 `/`。A 開頭有 `/`，是從根目錄找；D 的 `..` 是上一層，會變成 `/home/os/notes.txt`。

</div>

<div class="mcq" data-ans="3" data-qid="u5-bank-s5" markdown="1">

**簡單 11.** UNIX 的 `open()` 成功時回傳什麼？

1. 檔案的內容
2. 檔案在磁碟上的位置
3. file descriptor：這個 process 的開檔表裡的一個索引
4. 檔案的 i-node

??? quiz "看解析"
    **C**。之後的 `read()`、`write()` 都用這個整數，直接查開檔表，不用每次重新找目錄（[5.5](#u5-more)）。

</div>

<div class="mcq" data-ans="1" data-qid="u5-bank-s7" markdown="1">

**簡單 12.** 下面哪一組分類是對的？

1. 硬碟是 block device，鍵盤是 character device
2. 硬碟是 character device，鍵盤是 block device
3. 兩個都是 block device
4. 兩個都是 network device

??? quiz "看解析"
    **A**。block device 一次讀寫一整塊，可以指定第幾塊（read、write、seek）；character device 一次一個字元的串流（get、put），不能跳到某個位置。

</div>

<div class="mcq" data-ans="2" data-qid="u5-bank-s8" markdown="1">

**簡單 13.** DMA 在搬資料時，CPU 有時候會稍微變慢。為什麼？

1. DMA 會關掉 CPU 的中斷
2. DMA 和 CPU 要搶記憶體匯流排，DMA 用的時候 CPU 暫時存取不到主記憶體（cycle stealing）
3. DMA 要 CPU 一個 byte 一個 byte 幫忙
4. DMA 會清空 cache

??? quiz "看解析"
    **B**。DMA 偶爾「偷」幾個匯流排週期，CPU 剛好要存取記憶體時就要等一下；但跟 CPU 自己搬全部資料比，還是省很多。

</div>

### 5.7 練習：基礎題 {#u5-drill}

要動手算存取時間、排磁碟排程、算 i-node，但每題只用到一個觀念。先自己算，再打開對答案；答案都用程式驗算過。

#### 磁碟存取時間

**做法**：seek ＋ 平均 rotational latency（轉半圈）＋ transfer；連續存放時只要一次 seek 和一次等轉（[5.0](#u5-0)）。

<div data-qid="u5-concept-6" markdown="1">

**基礎 1.** 7200 RPM、平均 seek 8 ms、傳輸率 100 MB/s（1 MB 以 $10^6$ bytes、1 KB 以 $10^3$ bytes 計）。讀一個 4 KB 的區塊平均要多久？讀一個連續存放的 4 MB 檔案呢？如果那 1000 個區塊散落在磁碟各處呢？

??? quiz "看參考答案"
    - **平均 rotational latency（4.17 ms）**：一圈 $\frac{60}{7200}$ 秒 ≈ 8.33 ms，半圈約 4.17 ms。
    - **一個 4 KB 區塊（約 12.21 ms）**：$8+4.17+\frac{4000}{100\times10^6}\text{ s}=8+4.17+0.04$。
    - **連續的 4 MB（約 52.17 ms）**：只要一次 seek 和一次等轉，再連續傳 $\frac{4\times10^6}{100\times10^6}$ s ＝ 40 ms：$8+4.17+40$。
    - **散落的 1000 塊（約 12.2 秒）**：每塊都要 seek 和等轉，$1000\times12.21$ ms。

    同樣的資料量，放在一起快了二百多倍：時間幾乎都花在 seek 和等轉，不是傳輸。

</div>

#### 磁碟排程的移動距離

**做法**：照演算法排出服務順序，相鄰相減加總；C-SCAN、C-LOOK 把含跳回和不含的都寫出來（[5.4](#u5-sched)）。

<div data-qid="u5-drill-1" markdown="1">

**基礎 2.** 磁柱 0～199，讀寫頭在 53、正往編號大的方向移動。要求依序是 98, 183, 37, 122, 14, 124, 65, 67。用 FCFS，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67。
    - **相鄰相減加總**：45 ＋ 85 ＋ 146 ＋ 85 ＋ 108 ＋ 110 ＋ 59 ＋ 2 ＝ **640**。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `98,183,37,122,14,124,65,67`、讀寫頭 53、方向往大、最大 199，演算法選 FCFS。

</div>

<div data-qid="u5-drill-2" markdown="1">

**基礎 3.** 磁柱 0～199，讀寫頭在 53、正往編號大的方向移動。要求依序是 98, 183, 37, 122, 14, 124, 65, 67。用 SSTF，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：53 → 65 → 67 → 37 → 14 → 98 → 122 → 124 → 183。
    - **相鄰相減加總**：12 ＋ 2 ＋ 30 ＋ 23 ＋ 84 ＋ 24 ＋ 2 ＋ 59 ＝ **236**。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `98,183,37,122,14,124,65,67`、讀寫頭 53、方向往大、最大 199，演算法選 SSTF。

</div>

<div data-qid="u5-drill-3" markdown="1">

**基礎 4.** 磁柱 0～199，讀寫頭在 143、正往編號大的方向移動。要求依序是 86, 147, 91, 177, 94, 150, 102, 175, 130。用 SCAN，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：143 → 147 → 150 → 175 → 177 → 130 → 102 → 94 → 91 → 86。
    - **往大的方向走到盡頭 199 再回頭**：$(199-143)+(199-86)=169$。
    - **答案**：**169**。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `86,147,91,177,94,150,102,175,130`、讀寫頭 143、方向往大、最大 199，演算法選 SCAN。

</div>

<div data-qid="u5-drill-4" markdown="1">

**基礎 5.** 磁柱 0～199，讀寫頭在 143、正往編號大的方向移動。要求依序是 86, 147, 91, 177, 94, 150, 102, 175, 130。用 LOOK，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：143 → 147 → 150 → 175 → 177 → 130 → 102 → 94 → 91 → 86。
    - **走到最遠的要求 177 就回頭**：$(177-143)+(177-86)=125$。
    - **答案**：**125**。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `86,147,91,177,94,150,102,175,130`、讀寫頭 143、方向往大、最大 199，演算法選 LOOK。

</div>

<div data-qid="u5-drill-5" markdown="1">

**基礎 6.** 磁柱 0～199，讀寫頭在 50、正往編號大的方向移動。要求依序是 45, 21, 67, 90, 4, 55, 89, 52, 61, 87。用 C-SCAN，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：50 → 52 → 55 → 61 → 67 → 87 → 89 → 90 → 4 → 21 → 45。
    - **往大走到 199，跳回 0，再往大服務剩下的**：服務時移動 $(199-50)+(45-0)=194$，跳回去那一段 199。
    - **答案**：不含跳回 **194**，含跳回 **393**（兩個都寫最保險）。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `45,21,67,90,4,55,89,52,61,87`、讀寫頭 50、方向往大、最大 199，演算法選 C-SCAN；跳回那段選「算進」會得到 393、選「不算」會得到 194。

</div>

<div data-qid="u5-drill-6" markdown="1">

**基礎 7.** 磁柱 0～199，讀寫頭在 50、正往編號大的方向移動。要求依序是 45, 21, 67, 90, 4, 55, 89, 52, 61, 87。用 C-LOOK，服務順序和總移動距離？

??? quiz "看完整解答"
    - **服務順序**：50 → 52 → 55 → 61 → 67 → 87 → 89 → 90 → 4 → 21 → 45。
    - **往大走到最遠的 90，跳到另一邊最遠的 4，再往大服務**：服務時移動 $(90-50)+(45-4)=81$，跳的那一段 86。
    - **答案**：不含跳回 **81**，含跳回 **167**。

    用動畫對答案：在 [5.4 的動畫](#u5-sched) 要求填 `45,21,67,90,4,55,89,52,61,87`、讀寫頭 50、方向往大、最大 199，演算法選 C-LOOK；跳回那段選「算進」會得到 167、選「不算」會得到 81。

</div>

#### i-node 最大檔案

**做法**：一塊放 $k$ ＝ 區塊 ÷ 指標 個指標；資料區塊數 ＝ direct ＋ $k$ ＋ $k^2$ ＋ $k^3$。最後檢查指標夠不夠大：$p$ bytes 的指標最多指到 $2^{8p}$ 個區塊，兩個上限取小的（[5.0](#u5-0)）。

<div data-qid="u5-drill-7" markdown="1">

**基礎 8.** 區塊 4096 B、指標 4 B，i-node 有 12 個 direct 和 single、double、triple indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（1024）**：$4096\div4$。
    - **i-node 結構的上限（1074791436 塊）**：12（direct） $+$ 1024（single） $+$ $1024^2$ $+$ $1024^3$。
    - **指標夠不夠大**：4 B ＝ 32 bit，最多能寫 $2^{32}$ 個區塊編號，比 1074791436 多，不受限。
    - **最大檔案**：$1074791436\times4096$ B，約 4 TB。

</div>

<div data-qid="u5-drill-8" markdown="1">

**基礎 9.** 區塊 1024 B、指標 4 B，i-node 有 10 個 direct 和 single、double indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（256）**：$1024\div4$。
    - **i-node 結構的上限（65802 塊）**：10（direct） $+$ 256（single） $+$ $256^2$。
    - **指標夠不夠大**：4 B ＝ 32 bit，最多能寫 $2^{32}$ 個區塊編號，比 65802 多，不受限。
    - **最大檔案**：$65802\times1024$ B，約 64.3 MB。

</div>

<div data-qid="u5-drill-9" markdown="1">

**基礎 10.** 區塊 8192 B、指標 8 B，i-node 有 12 個 direct 和 single、double、triple indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（1024）**：$8192\div8$。
    - **i-node 結構的上限（1074791436 塊）**：12（direct） $+$ 1024（single） $+$ $1024^2$ $+$ $1024^3$。
    - **指標夠不夠大**：8 B ＝ 64 bit，最多能寫 $2^{64}$ 個區塊編號，比 1074791436 多，不受限。
    - **最大檔案**：$1074791436\times8192$ B，約 8.01 TB。

</div>

<div data-qid="u5-drill-10" markdown="1">

**基礎 11.** 區塊 2048 B、指標 4 B，i-node 有 10 個 direct 和 single indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（512）**：$2048\div4$。
    - **i-node 結構的上限（522 塊）**：10（direct） $+$ 512（single）。
    - **指標夠不夠大**：4 B ＝ 32 bit，最多能寫 $2^{32}$ 個區塊編號，比 522 多，不受限。
    - **最大檔案**：$522\times2048$ B，約 1.02 MB。

</div>

<div data-qid="u5-drill-11" markdown="1">

**基礎 12.** 區塊 4096 B、指標 8 B，i-node 有 12 個 direct 和 single、double indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（512）**：$4096\div8$。
    - **i-node 結構的上限（262668 塊）**：12（direct） $+$ 512（single） $+$ $512^2$。
    - **指標夠不夠大**：8 B ＝ 64 bit，最多能寫 $2^{64}$ 個區塊編號，比 262668 多，不受限。
    - **最大檔案**：$262668\times4096$ B，約 1 GB。

</div>

<div data-qid="u5-drill-12" markdown="1">

**基礎 13.** 區塊 512 B、指標 4 B，i-node 有 10 個 direct 和 single、double、triple indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（128）**：$512\div4$。
    - **i-node 結構的上限（2113674 塊）**：10（direct） $+$ 128（single） $+$ $128^2$ $+$ $128^3$。
    - **指標夠不夠大**：4 B ＝ 32 bit，最多能寫 $2^{32}$ 個區塊編號，比 2113674 多，不受限。
    - **最大檔案**：$2113674\times512$ B，約 1.01 GB。

</div>

<div data-qid="u5-drill-13" markdown="1">

**基礎 14.** 區塊 8192 B、指標 4 B，i-node 有 12 個 direct 和 single、double、triple indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（2048）**：$8192\div4$。
    - **i-node 結構的上限（8594130956 塊）**：12（direct） $+$ 2048（single） $+$ $2048^2$ $+$ $2048^3$。
    - **指標夠不夠大（不夠）**：4 B ＝ 32 bit，最多只能寫 $2^{32}=4294967296$ 個區塊編號，整顆磁碟也只有這麼多塊，比結構的上限少。
    - **最大檔案**：兩個上限取小的，最多 $2^{32}$ 個資料區塊，$2^{32}\times8192$ B，約 32 TB。只看結構會算出 64 TB，但指標指不到那麼多區塊；作答時兩個都寫，說明取小的。

</div>

<div data-qid="u5-drill-14" markdown="1">

**基礎 15.** 區塊 1024 B、指標 2 B，i-node 有 8 個 direct 和 single、double、triple indirect 各一個。最大的檔案有幾個資料區塊？多大？

??? quiz "看完整解答"
    - **一個區塊放幾個指標（512）**：$1024\div2$。
    - **i-node 結構的上限（134480392 塊）**：8（direct） $+$ 512（single） $+$ $512^2$ $+$ $512^3$。
    - **指標夠不夠大（不夠）**：2 B ＝ 16 bit，最多只能寫 $2^{16}=65536$ 個區塊編號，整顆磁碟也只有這麼多塊，比結構的上限少。
    - **最大檔案**：兩個上限取小的，最多 $2^{16}$ 個資料區塊，$2^{16}\times1024$ B，約 64 MB。只看結構會算出 128 GB，但指標指不到那麼多區塊；作答時兩個都寫，說明取小的。

</div>

#### 找到檔案的某一塊

**做法**：先算出是第幾塊，再看它落在 direct、single、double 哪一段；每經過一層索引就多讀一次磁碟。

<div data-qid="u5-concept-7" markdown="1">

**基礎 16.** 區塊 4 KB、指標 4 bytes，i-node 有 12 個 direct，single、double、triple indirect 各 1 個。(a) 最大檔案大約多大？(b) 要讀一個檔案的第 3,000,000 個 byte（從 0 算），i-node 已經在記憶體裡，要讀幾次磁碟？

??? quiz "看參考答案"
    **(a) 約 4 TB**：一塊放 $4096\div4=1024=2^{10}$ 個指標。資料區塊數 $12+2^{10}+2^{20}+2^{30}$，每塊 4 KB：

    $$\begin{aligned}&48\text{ KB}+4\text{ MB}+4\text{ GB}+4\text{ TB}\\&\approx4\text{ TB}\end{aligned}$$

    **(b) 2 次**：$3000000\div4096=732$ 餘 1728，是第 732 塊（從 0 算）。direct 管第 0–11 塊，single indirect 管第 12–1035 塊，所以在 single indirect 的範圍：先讀那個索引區塊，再讀資料區塊。

</div>

<div data-qid="u5-bank-b1" markdown="1">

**基礎 17.** 區塊 1 KB、指標 4 bytes，i-node 有 12 個 direct、1 個 single indirect、1 個 double indirect。要讀檔案的第 300,000 個 byte（從 0 算），它在第幾個資料區塊？要經過哪一層指標？i-node 已經在記憶體裡，要讀幾次磁碟？

??? quiz "看完整解答"
    - **第幾塊**：$300000\div1024=292$ 餘 992，是第 292 塊（從 0 算）、塊內第 992 個 byte。
    - **每一層管哪些塊**：一塊放 $1024\div4=256$ 個指標。direct 管第 0–11 塊；single indirect 管第 12–267 塊；double indirect 從第 268 塊開始。
    - **在 double indirect**：$292-268=24$，是 double indirect 底下的第 24 塊：第一層索引的第 $24\div256=0$ 格，第二層索引的第 24 格。
    - **讀幾次磁碟（3 次）**：double indirect 的第一層索引區塊、第二層索引區塊、資料區塊。

    我用程式照這個 i-node 的結構算過一次。

</div>

<div data-qid="u5-bank-b3" markdown="1">

**基礎 18.** 一個檔案用 FAT 配置，目錄裡記的第一塊是 4。FAT 的內容：第 4 格是 9、第 9 格是 2、第 2 格是 7、第 7 格是「結束」。這個檔案依序用了哪些區塊？要讀它的第 3 塊（從 1 算），要在 FAT 裡查幾次？

??? quiz "看完整解答"
    - **區塊**：從 4 開始，FAT[4] ＝ 9、FAT[9] ＝ 2、FAT[2] ＝ 7、FAT[7] ＝ 結束 → **4, 9, 2, 7**。
    - **第 3 塊（2 號區塊）**：從第 1 塊 4 出發，查 FAT[4] 得到第 2 塊 9，再查 FAT[9] 得到第 3 塊 2，共查 **2 次**。
    - **重點**：還是一塊接一塊地找，但查的是記憶體裡的 FAT，不用讀磁碟；單純的鏈結配置每一步都要讀一次磁碟。

</div>

<div data-qid="u5-bank-b5" markdown="1">

**基礎 19.** 要打開 `/usr/ast/mbox`。根目錄的 i-node 已經在記憶體裡，每個目錄都只有一個區塊，讀一個 i-node 或一個目錄區塊各要讀一次磁碟。要讀幾次磁碟，才拿到 mbox 的 i-node？

??? quiz "看完整解答"
    每一層都是「讀目錄的內容 → 找到下一層的 i-node 編號 → 讀那個 i-node」：

    1. 讀根目錄的區塊，找到 usr 的 i-node 編號。
    2. 讀 usr 的 i-node。
    3. 讀 usr 的目錄區塊，找到 ast 的 i-node 編號。
    4. 讀 ast 的 i-node。
    5. 讀 ast 的目錄區塊，找到 mbox 的 i-node 編號。
    6. 讀 mbox 的 i-node。

    共 **6 次**。路徑越深越慢，所以 `open()` 時只找一次，之後用 file descriptor 查開檔表；OS 也會把最近查過的目錄記在記憶體裡。

</div>

#### RAID

<div data-qid="u5-bank-b2" markdown="1">

**基礎 20.** RAID 5 的一列有 4 塊資料和 1 塊 parity：D0 ＝ 1100、D1 ＝ 0110、D2 ＝ 0011、D3 ＝ 0000，P ＝ 1001。現在要把 D1 改成 1010。新的 P 是多少？最少要讀寫磁碟幾次？

??? quiz "看完整解答"
    - **不用讀全部**：新 P ＝ 舊 P XOR 舊 D1 XOR 新 D1。舊 D1 在 P 裡「XOR 兩次」就抵銷，再把新的 XOR 進去。
    - **算**：1001 XOR 0110 ＝ 1111；1111 XOR 1010 ＝ **0101**。
    - **驗算**：1100 XOR 1010 XOR 0011 XOR 0000 ＝ 0101，一樣。
    - **讀寫幾次（4 次）**：讀舊 D1、讀舊 P、寫新 D1、寫新 P。改一小塊資料就要 4 次 I/O，這是 RAID 5 小筆寫入比較慢的原因。

    我用程式算過 XOR，兩種算法都是 0101。

</div>

### 5.8 練習：考古題變化題 {#u5-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u5-exam-1" markdown="1">

**考古變化 1.**（改自 [111 Q5](#ex-111-q5)・換數字・延伸）i-node 有 12 個直接區塊和 single、double、triple 間接區塊各一個；區塊 4 KB、指標 4 bytes。(a) 最大的檔案有幾個資料區塊？大約多大？(b) 4 bytes 的指標最多能指到多大的磁碟？哪一個限制比較緊？

??? quiz "看完整解答"
    - **跟原題差在哪**：直接區塊、區塊大小、指標大小都換了；(b) 多問指標寬度本身的限制。
    - **每個區塊放幾個指標**：$\frac{4\text{ KB}}{4\text{ B}}=1024=2^{10}$。
    - **(a)**：$12+2^{10}+2^{20}+2^{30}$ 個資料區塊，乘 4 KB 大約是 $2^{30}\times4\text{ KB}=$ **4 TB**（再加 4 GB、4 MB、48 KB 幾乎可以忽略）。
    - **(b)**：4 bytes 的指標能分辨 $2^{32}$ 個區塊，最多指到 $2^{32}\times4\text{ KB}=$ **16 TB** 的磁碟。
    - **哪個比較緊**：i-node 的結構只能撐到約 4 TB，比 16 TB 小，所以單一檔案的上限由**結構**決定。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u5-exam-2" markdown="1">

**考古變化 2.**（改自 [111 Q7](#ex-111-q7)・換數字・延伸）讀一個 200 個區塊的檔案。未聚集時每個區塊平均 seek 8 ms；聚集後平均 seek 1 ms；rotational latency 平均 4 ms，每個區塊傳輸 0.05 ms。(1) 兩種各要多久？(2) 如果檔案完全連續，只要 seek 一次、等一次轉動，之後連續讀，要多久？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了；(2) 多問「完全連續」，看出為什麼要盡量讓檔案放在一起。
    - **(1) 未聚集**：$200\times(8+4+0.05)=$ **2410 ms**；**聚集**：$200\times(1+4+0.05)=$ **1010 ms**。
    - **(2)**：$8+4+200\times0.05=$ **22 ms**。
    - **觀察**：聚集只省了 seek，每個區塊還是要等一次轉動；完全連續時連轉動都只等一次，快了一百倍。磁碟的時間幾乎都花在機械動作上。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u5-exam-3" markdown="1">

**考古變化 3.**（改自 [110 Q2](#ex-110-q2)・換數字）磁柱 0–499，讀寫頭正在服務 143、上一個是 125；佇列（FIFO）86, 470, 313, 48, 409, 175, 22, 255。FCFS、SSTF、SCAN、LOOK、C-SCAN、C-LOOK 的總移動距離各是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：數字換了，多了 SSTF 和 C-SCAN；這組資料裡 SSTF 剛好跟 LOOK 一樣遠，可以順便比較。
    - **方向**：從 125 移到 143，正往編號大的方向走。
    - **FCFS（1844）**：照佇列順序 143 → 86 → 470 → 313 → 48 → 409 → 175 → 22 → 255，距離 $57+384+157+265+361+234+153+233$。
    - **SSTF（775）**：每次選最近的：175, 255, 313, 409, 470, 86, 48, 22。到 470 時只剩下面的，一路往下。
    - **SCAN（833）**：往上 175, 255, 313, 409, 470，走到盡頭 499，回頭 86, 48, 22：$(499-143)+(499-22)=356+477$。
    - **LOOK（775）**：往上到 470 就回頭：$(470-143)+(470-22)=327+448$。
    - **C-SCAN（含跳回 941，不含 442）**：往上到 499，跳回 0，再 22, 48, 86：$356+499+86$；不算跳回那段是 $356+86$。
    - **C-LOOK（含跳回 839，不含 391）**：往上到 470，跳回 22，再 48, 86：$327+448+64$；不算跳回是 $327+64$。
    - **作答時**：C-SCAN、C-LOOK 要寫清楚有沒有把跳回那段算進去。

    我用程式把六種演算法都模擬過，答案一樣。

</div>

<div data-qid="u5-exam-4" markdown="1">

**考古變化 4.**（改自 [102 Q7](#ex-102-q7)、[104 Q6(2)](#ex-104-q6-2)、[107 Q3(2)](#ex-107-q3-2)・改方向）磁柱 0–199，讀寫頭在 100，**正往 0 的方向**移動；佇列 23, 89, 132, 42, 187, 11, 156。寫出 SSTF、SCAN、C-LOOK 的服務順序和總移動距離（C-LOOK 含跳回那段）。

??? quiz "看完整解答"
    - **跟原題差在哪**：這次是往 0 走，SCAN、C-LOOK 都要先處理比 100 小的要求；C-LOOK 跳回去之後是從最大的往下服務。
    - **SSTF（285）**：100 → 89（11）→ 132（43）→ 156（24）→ 187（31）→ 42（145）→ 23（19）→ 11（12）。SSTF 不管方向：到 89 時 132 差 43、42 差 47，所以先往上。
    - **SCAN（287）**：往下 89, 42, 23, 11，走到 0，再回頭 132, 156, 187：$100+187$。
    - **C-LOOK（320）**：往下 89, 42, 23, 11，跳到最大的 187，再往下 156, 132：$(100-11)+(187-11)+(187-132)=89+176+55$。
    - **觀察**：SSTF 在 89 時被「附近」的 132 吸走，結果最後要從 187 一路跑回 11，總距離反而比 SCAN 只少一點點；SSTF 也可能讓遠處的要求一直等（starvation）。

    我用程式把三種演算法都模擬過，答案一樣。

</div>

<div data-qid="u5-exam-5" markdown="1">

**考古變化 5.**（改自 [115 Q4](#ex-115-q4)・改方法）磁碟的 logical block 17 壞了，第一個可用的備用 sector 在 sector 202 後面。(a) 用 sector sparing 怎麼處理？(b) 用 sector slipping 怎麼處理？(c) 兩種方法各有什麼缺點？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只問 sparing 的步驟；這題再加上另一種做法 slipping，比較兩者。
    - **(a) sector sparing**：controller 把 block 17 對應到那個備用 sector。之後讀寫 block 17 時，controller 自動把請求轉到備用 sector。
    - **(b) sector slipping**：把 17 到 202 的資料**全部往後挪一格**：202 搬到備用 sector、201 搬到 202、……、18 搬到 19，空出來的 18 號 sector 給 block 17 用。
    - **(c) 缺點**：
        - sparing：備用 sector 通常離原本的位置很遠，讀 block 17 時讀寫頭要多跑一段，可能打亂 OS 的磁碟排程（原本以為是連續的區塊，其實不是）。
        - slipping：要搬動很多 sector，修復時很花時間；好處是之後的區塊還是連續的。

</div>

<div data-qid="u5-exam-6" markdown="1">

**考古變化 6.**（改自 [107 Q3(3)](#ex-107-q3)・實際算）RAID 有 4 顆資料磁碟和 1 顆 parity 磁碟。某個位置的資料分別是 D0 ＝ 1011 0010、D1 ＝ 0110 1100、D2 ＝ 1110 0001、D3 ＝ 0001 1111。(a) parity 是多少？(b) D2 壞了，怎麼救回來？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 parity 怎麼運作；這題用位元真的算一次。
    - **(a) parity ＝ 四顆 XOR**：
        - D0 ⊕ D1 ＝ 1101 1110
        - ⊕ D2 ＝ 0011 1111
        - ⊕ D3 ＝ **0010 0000**
    - **(b)**：把剩下的資料和 parity 全部 XOR：D0 ⊕ D1 ⊕ D3 ⊕ P ＝ 1101 1110 ⊕ 0001 1111 ⊕ 0010 0000 ＝ **1110 0001**，就是 D2。
    - **為什麼可以**：$x\oplus x=0$，所以 parity 再跟其他三顆 XOR，就只剩下壞掉的那一顆。只能救**一顆**；同時壞兩顆就救不回來（RAID 6 多一組 parity 才能救兩顆）。

    我用程式算過 XOR，答案一樣。

</div>

<div data-qid="u5-exam-7" markdown="1">

**考古變化 7.**（改自 [112 Q7(b)](#ex-112-q7)・判斷）下面三種情況，各符合哪一種 consistency semantics（UNIX、session、immutable-shared-files）？(a) A 寫入檔案後，B 馬上讀就看到新內容 (b) A 改了檔案，B 要等 A 關檔、自己再重新開檔才看得到 (c) 檔案一旦建立、命名之後就不能修改

??? quiz "看完整解答"
    - **跟原題差在哪**：原題問 consistency semantics 是什麼；這題給情境要對回三種語意。
    - **(a) UNIX semantics**：寫入立刻對所有開著這個檔案的人可見。
    - **(b) session semantics**：修改在關檔之後才對「之後新開的 session」可見，AFS 用這種。
    - **(c) immutable-shared-files semantics**：檔案不能改，要改就建一個新檔，所以根本不會有一致性的問題。

</div>

### 5.9 練習：猜題 {#u5-bank}

考古題還沒考過、但恐龍書 Mass-Storage、I/O、File-System 幾章的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空。

<div data-qid="u5-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.** 填空（115 年那種英文名詞填空）：

- (a) A ＿＿ contains information about a file, including ownership, permissions and the location of the file contents; in UNIX it is called an inode.
- (b) ＿＿ allocation requires that each file occupy a set of contiguous blocks on the device.
- (c) With ＿＿, a device controller transfers an entire block of data directly to or from main memory without CPU intervention.
- (d) The ＿＿ algorithm starts at one end of the disk and moves toward the other end, servicing requests as it reaches each cylinder, and then reverses direction.
- (e) Under ＿＿ semantics, writes to an open file are not visible to other users that have the same file open; the changes become visible only to sessions starting after the file is closed.

</div>

??? quiz "看答案"
    - (a) **file control block（FCB）**（[5.1](#u5-1)）
    - (b) **Contiguous**（[5.0](#u5-0)）
    - (c) **DMA**（direct memory access，[5.5](#u5-more)）
    - (d) **SCAN**（[5.4](#u5-sched)）
    - (e) **session**（[5.1](#u5-1)）

</div>

<div data-qid="u5-bank-g2" markdown="1">

**猜題 2.** 磁碟有 16 個區塊（0–15），第 2、3、4、5、8、9、10、11、12、13 塊是空的。(a) 用 bit vector（1 代表空）怎麼記？(b) 用 counting（起點, 連續幾塊）怎麼記？(c) bit vector 的優缺點？

??? quiz "看答案"
    - **(a)** 0011110011111100（第 0 塊在最左邊）。
    - **(b)** (2, 4)、(8, 6)：從第 2 塊開始連續 4 塊空的，從第 8 塊開始連續 6 塊空的。
    - **(c)** 優點：找第一個空的區塊、或連續 n 個空的區塊很簡單，CPU 有指令可以一次找出一個字裡第一個 1。缺點：要整個放在記憶體裡才快，大磁碟的 bit vector 很大（例如 1 TB 的磁碟、4 KB 的區塊，就要 $2^{28}$ 位元 ＝ 32 MB）。
    - 另外兩種方法：把空的區塊串成 **linked list**（不浪費空間，但要找一大段連續的很慢）；**grouping**（第一個空區塊裡記下 n 個空區塊的位址）。

</div>

<div data-qid="u5-bank-g3" markdown="1">

**猜題 3.** 建立一個檔案要改好幾個地方（目錄、i-node、空閒區塊的記錄）。寫到一半斷電，檔案系統可能不一致。有哪些辦法？journaling 是怎麼做的？

??? quiz "看答案"
    - **consistency checker**（例如 UNIX 的 fsck）：開機時掃描整個檔案系統，比對目錄、i-node、空閒區塊，修正不一致的地方。磁碟大時要掃很久。
    - **journaling（log-based transaction）**：每個修改先當成一筆交易寫進 **log**（journal），寫完就算 commit，之後才真的去改檔案系統。斷電後重開機時：log 裡已經 commit 的交易重做一次；沒有 commit 的就丟掉。所以只要看 log，不用掃整顆磁碟，檔案系統一定停在某個一致的狀態。
    - 這跟資料庫的交易是同一個想法（[2.2](#u2-more) 的 transaction）。

</div>

<div data-qid="u5-bank-g4" markdown="1">

**猜題 4.** SSD 為什麼不能直接覆寫資料？這對作業系統有什麼影響（例如 TRIM 指令）？

??? quiz "看答案"
    - **不能覆寫**：快閃記憶體要先把整個 block（很多 page）**抹掉**才能再寫，抹的單位比寫的單位大很多，抹又比較慢。所以控制器把新的資料寫到一個空的 page，舊的標成無效，再找時間把整個 block 裡還有效的資料搬走、整塊抹掉（garbage collection）。
    - **wear leveling**：每個 block 能抹的次數有限，控制器要把寫入平均分散，不讓某幾塊先壞。
    - **TRIM**：刪檔時，作業系統告訴 SSD「這些 page 不用了」。不然 SSD 不知道哪些資料已經沒用，garbage collection 時還要把它們搬來搬去，又慢又磨損。
    - **排程**：沒有讀寫頭，磁碟排程沒意義，通常用 FCFS（[5.2](#u5-2)）。

</div>

<div data-qid="u5-bank-g5" markdown="1">

**猜題 5.** I/O 子系統用 buffer（在記憶體裡暫存資料）有哪三個目的？各舉一個例子。

??? quiz "看答案"
    1. **速度不一樣**：例如從很慢的網路收檔案存進硬碟，先收在 buffer 裡，滿了再一次寫進硬碟。常用兩個 buffer 輪流（double buffering）：一個在收、一個在寫。
    2. **一次傳的大小不一樣**：例如網路一次收一個封包，應用程式要的是一整個訊息，在 buffer 裡把封包組回去。
    3. **copy semantics**：`write()` 時先把資料複製到 kernel 的 buffer。系統呼叫一回來，應用程式就可以改自己的資料，寫進磁碟的還是呼叫當下的內容。

</div>

<div class="mcq" data-ans="2" data-qid="u5-bank-g6" markdown="1">

**猜題 6.** 很多 process 都要用同一台印表機。spooling 是怎麼處理的？

1. 讓 process 輪流直接控制印表機
2. 每個 process 的輸出先寫到磁碟上的一個檔案（spool），由一個 daemon 一份一份送去印
3. 把印表機切成好幾台虛擬的，大家同時印
4. 讓印表機用 DMA

??? quiz "看解析"
    **B**。印表機一次只能印一份，輸出又不能混在一起。spooling 讓每個 process 「印」完就走（其實是寫進佇列），由 daemon 依序處理。從 process 的角度，印表機好像可以共用，所以也是破解死結 mutual exclusion 條件的例子（[3.5](#u3-exam) 考古變化 1）。

</div>

<div data-qid="u5-bank-g7" markdown="1">

**猜題 7.** RAID 0＋1 和 RAID 1＋0 差在哪？哪一種比較可靠？

??? quiz "看答案"
    - **RAID 0＋1**：先把一半的硬碟做 striping（RAID 0），再把整組 mirror 一份（RAID 1）。
    - **RAID 1＋0**：先把硬碟兩兩做 mirror，再把這些 mirror 對做 striping。
    - **比較**：容量一樣都是一半。0＋1 只要壞一顆，那一整組 stripe 就不能用，只剩另一組撐著，再壞一顆就可能全毀；1＋0 壞一顆時，只有那一對 mirror 少一顆，其他對都正常，只要不是同一對的兩顆都壞，就還能用。所以 **RAID 1＋0 比較可靠**，重建時也只要複製一顆。

</div>

<div class="mcq" data-ans="3" data-qid="u5-bank-g8" markdown="1">

**猜題 8.** UNIX 裡，`a.txt` 有一個 hard link `b.txt`，還有一個 symbolic link `c.txt`（指到路徑 `a.txt`）。把 `a.txt` 刪掉之後：

1. `b.txt`、`c.txt` 都讀不到
2. `b.txt`、`c.txt` 都還讀得到
3. `b.txt` 還讀得到，`c.txt` 讀不到
4. `b.txt` 讀不到，`c.txt` 還讀得到

??? quiz "看解析"
    **C**。hard link 是同一個 i-node 的另一個名字，i-node 有 reference count，刪掉 `a.txt` 只是減 1，還有 `b.txt` 指著，資料不會被刪。symbolic link 只記「路徑 a.txt」，那個路徑已經不存在，就變成 dangling link。這正是 [5.5](#u5-more) acyclic-graph 目錄要處理的問題。

</div>

### 單元 5 小考 {#u5-quiz}

**5-1.** i-node 有 12 個直接區塊和 single、double indirect，區塊 4 KB、指標 4 B，最大檔案幾個資料區塊？

??? quiz "看答案"
    每個區塊放 $4\text{ KB}\div4\text{ B}=1024$ 個指標。

    - 12 個 direct：12 個資料區塊
    - single indirect：一個區塊的指標 → 1024 個
    - double indirect：1024 個指標各指到一個指標區塊，各再指 1024 個 → $1024^2=1048576$ 個

    共 $12+1024+1048576=$ **1049612** 個資料區塊（約 $1049612\times4\text{ KB}\approx4$ GB）。

**5-2.** RAID 5 和 RAID 6 的差別？

??? quiz "看答案"
    RAID 5 用分散的單一 parity，可承受 1 顆故障；RAID 6 多一份 Q（另一種錯誤更正碼），可承受 2 顆同時故障。

## 單元 6：保護、安全與其他 {#u6}

### 6.0 觀念課：保護和安全在防什麼 {#u6-0}

#### 安全的三個目標（CIA）

| 目標 | 被破壞時 | 例子 |
|---|---|---|
| confidentiality（機密性） | 沒有權限的人**讀到**資料 | 成績被別人偷看 |
| integrity（完整性） | 沒有權限的人**改了**資料 | 成績被竄改 |
| availability（可用性） | 合法使用者**用不了**服務 | 選課系統被灌爆 |

<div id="ex-115-q1j"></div>

!!! example "115 Q1j（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (j) Breach of \_\_\_\_\_\_ means unauthorized reading of data.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(j) 說：破壞（breach）＿＿，指的是沒有經過授權就讀取資料（unauthorized reading of data）。問空格填安全目標的哪一項。

    **怎麼解**　關鍵字是 reading：資料只是被「讀」，沒有被改，服務也照常。對照上面的表：被讀到是機密性，被改是完整性，用不了是可用性。

    **詳解**　答案是 **confidentiality**（機密性）。恐龍書列了五種安全破壞（security violation），前三種就是 CIA：

    - **breach of confidentiality**：未經授權讀取資料（或偷走資訊），例如偷信用卡號、偷個人身分資料。
    - **breach of integrity**：未經授權修改資料，例如竄改重要商業軟體的原始碼。
    - **breach of availability**：未經授權破壞資料，例如把網站的首頁換掉。
    - **theft of service**：未經授權使用資源，例如偷偷在別人的電腦上架一個檔案伺服器。
    - **denial of service**：讓合法的使用者無法使用系統，例如 DoS 攻擊。

    恐龍書把「讓合法使用者用不了」另外列成 denial of service；一般講 CIA 時，它也算破壞 availability。

<div class="vq mcq" data-ans="2" data-qid="v-115-q1j" markdown="1">

**變化題 115 Q1j.** 同樣是安全破壞的種類，改成給一個情境，判斷破壞的是哪一項。

<div class="en-q" markdown="1">

An attacker on the network changes the amount in a funds-transfer message while it is in transit, and the altered message is still delivered. Which security violation is this?

</div>

1. Breach of confidentiality
2. Breach of integrity
3. Breach of availability
4. Theft of service

??? quiz "看答案"
    **怎麼解**　看資料遭遇了什麼：被讀、被改、被毀掉或讓人用不了，還是資源被偷用。

    **詳解**　資料被**改**了，是 breach of integrity（未經授權修改資料）。如果只是被偷看金額，是 breach of confidentiality；訊息被刪掉、系統被癱瘓，讓合法使用者用不了，是 breach of availability 或 denial of service；偷用別人的電腦資源（例如偷架一個伺服器）是 theft of service。

    **答案**：B（breach of integrity）。

</div>

<div class="mcq" data-ans="3" data-qid="u6-0-cia" markdown="1">

**觀念題 1.** 員工把公司的客戶名單複製回家，資料沒有被改，系統也照常運作。破壞的是 CIA 的哪一項？

1. integrity
2. availability
3. confidentiality
4. 都沒有

??? quiz "看解析"
    **C**。沒有權限的人**讀到**（帶走）了資料，就是破壞機密性。[115 Q1j](#ex-115-q1j) 考過這個填空：unauthorized reading of data 是違反 confidentiality。

</div>

#### 最小權限

**principle of least privilege**（最小權限）和 **need-to-know** 是同一類想法：每個行程、每個使用者只拿到**完成目前工作需要**的權限和資源。出事時，損害才會被限制在小範圍。兩者在恐龍書裡的說法有一點差別，是非題考過（[102 Q5(1)](#ex-102-q5)），見 [6.2](#u6-more)。

<div class="mcq" data-ans="2" data-qid="u6-0-least" markdown="1">

**觀念題 2.** 下面哪一個做法最符合 principle of least privilege？

1. 所有使用者都用 root 登入，比較方便
2. 平常用一般帳號，只有安裝軟體時才用 sudo 暫時取得管理者權限
3. 所有人共用一個帳號
4. 把權限檢查關掉，讓系統跑快一點

??? quiz "看解析"
    **B**。平常只有一般權限，就算帳號被盜或程式出錯，能造成的破壞也有限；需要時才短暫提升。A、C 都讓每個人隨時擁有全部的權限。

</div>

#### 存取矩陣：誰能對什麼做什麼

把權限畫成一張表：列是使用者（domain），欄是檔案（object），格子裡是權限。

| | file1 | file2 | printer |
|---|---|---|---|
| Alice | read, write | read | print |
| Bob | read | — | print |

- 照**欄**存（每個檔案記錄誰能用它）→ **access control list（ACL）**
- 照**列**存（每個使用者帶著自己能用什麼）→ **capability list**

<figure class="fig">
<svg viewBox="0 0 360 196" role="img" aria-label="存取矩陣：列是 Alice、Bob、Carol，欄是 file1、file2、printer。把 file1 那一欄存起來，就是 file1 的 ACL；把 Alice 那一列存起來，就是 Alice 的 capability list。">
<text x="137" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono">file1</text>
<text x="219" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono">file2</text>
<text x="301" y="28" text-anchor="middle" dominant-baseline="central" class="sm mono">printer</text>
<text x="88" y="56" text-anchor="end" dominant-baseline="central" class="sm mono">Alice</text>
<rect class="box" x="96" y="40" width="82" height="32"/>
<rect class="box" x="178" y="40" width="82" height="32"/>
<rect class="box" x="260" y="40" width="82" height="32"/>
<text x="88" y="88" text-anchor="end" dominant-baseline="central" class="sm mono">Bob</text>
<rect class="box" x="96" y="72" width="82" height="32"/>
<rect class="box" x="178" y="72" width="82" height="32"/>
<rect class="box" x="260" y="72" width="82" height="32"/>
<text x="88" y="120" text-anchor="end" dominant-baseline="central" class="sm mono">Carol</text>
<rect class="box" x="96" y="104" width="82" height="32"/>
<rect class="box" x="178" y="104" width="82" height="32"/>
<rect class="box" x="260" y="104" width="82" height="32"/>
<rect class="fb" x="96" y="40" width="82" height="96"/>
<rect class="fc" x="96" y="40" width="246" height="32"/>
<text x="137" y="56" text-anchor="middle" dominant-baseline="central" class="sm">read, write</text>
<text x="219" y="56" text-anchor="middle" dominant-baseline="central" class="sm">read</text>
<text x="301" y="56" text-anchor="middle" dominant-baseline="central" class="sm">print</text>
<text x="137" y="88" text-anchor="middle" dominant-baseline="central" class="sm">read</text>
<text x="219" y="88" text-anchor="middle" dominant-baseline="central" class="sm">—</text>
<text x="301" y="88" text-anchor="middle" dominant-baseline="central" class="sm">print</text>
<text x="137" y="120" text-anchor="middle" dominant-baseline="central" class="sm">—</text>
<text x="219" y="120" text-anchor="middle" dominant-baseline="central" class="sm">read, write</text>
<text x="301" y="120" text-anchor="middle" dominant-baseline="central" class="sm">—</text>
<text x="137" y="154" text-anchor="middle" dominant-baseline="central" class="sm tb">一欄 → ACL</text>
<text x="338" y="154" text-anchor="end" dominant-baseline="central" class="sm tc">一列 → capability list</text>
<text x="180" y="180" text-anchor="middle" dominant-baseline="central" class="sm">ACL 跟著檔案；capability 跟著使用者</text>
</svg>
<figcaption>同一張矩陣，直的切下來是 ACL，橫的切下來是 capability list</figcaption>
</figure>

**哪一種比較方便**：要知道「這個檔案誰能用」，或要撤銷某個檔案的所有權限，ACL 一次看完；要知道「這個人能用哪些東西」，capability list 一次看完。實際的系統常常兩個混著用。

<div class="mcq" data-ans="2" data-qid="u6-0-revoke" markdown="1">

**觀念題 3.** 要撤銷 Bob 對**所有**檔案的權限，哪一種存法比較方便？

1. ACL
2. capability list
3. 兩種一樣
4. 兩種都做不到

??? quiz "看解析"
    **B**。Bob 的權限都記在他的 capability list（矩陣的一列），把這一列清掉就好；用 ACL 要翻遍每個檔案的名單，把 Bob 那一項刪掉。反過來，要撤銷「所有人對某一個檔案」的權限，ACL 比較方便。

</div>

#### 惡意程式的名詞

| 名詞 | 特徵 |
|---|---|
| virus | 附在別的程式上，靠程式執行來散播 |
| worm | 自己透過網路複製散播，不用附在別的程式上 |
| trojan horse | 假裝成有用的程式，暗中做壞事 |
| logic bomb | 平常不動，特定條件（日期、事件）成立才發作 |
| stealth virus | 修改系統中可能偵測到它的部分，躲避防毒 |

<div id="ex-102-q6-3"></div>

!!! example "102 Q6(3)（2%）"
    <div class="en-q" markdown="1">

    6\. **Choice questions (total 10%; each subquestion deserves 2%):**

    Please select the **BEST ONE ANSWER** for each subquestion from the following box:

    <div class="opts"><span>A. page fault</span><span>B. process</span><span>C. page replacement</span><span>D. worm</span><span>E. virus</span><span>F. authentication</span><span>G. Trojan horse</span><span>H. encryption</span><span>I. class</span><span>J. bnode</span><span>K. demand paging</span><span>L. inode</span><span>M. thread</span><span>N. cnode</span><span>O. decryption</span></div>

    <div class="dim" markdown="1">

    (1) The smallest unit of CPU utilization, which can be executed independently by OS

    (2) The technique that loads pages only as they are needed

    </div>

    (3) A code fragment embedded in a legitimate program, which is designed to self-replicate & infect other programs

    <div class="dim" markdown="1">

    (4) The security technique that supports nonrepudiation

    (5) A file-control block in most UNIX file systems

    </div>

    </div>

    **這題在問什麼**　第 6 題是選擇題：框框裡有 15 個名詞（A～O），5 個小題各給一段描述，從框框裡選出最符合的一個（the BEST ONE ANSWER），每小題 2 分。(3) 的描述是：嵌在合法程式裡的一段程式碼（code fragment embedded in a legitimate program），設計成會自我複製（self-replicate），並感染其他程式（infect other programs）。淡色的小題在別的單元：(1) 在 [1.1](#ex-102-q6-1)、(2) 在 [4.0](#ex-102-q6-2)、(4) 在 [6.2](#ex-102-q6-4)、(5) 在 [5.1](#ex-102-q6-5)。

    **怎麼解**　框框裡的惡意程式有三個：D. worm、E. virus、G. Trojan horse。用描述裡的特徵一個一個刪：

    1. 嵌在合法程式裡：worm 是獨立的程式，自己就能執行，不用寄生在別的程式上，刪掉 D。
    2. 會自我複製、感染其他程式：Trojan horse 只是偽裝成有用的程式，不會複製自己，刪掉 G。
    3. 剩下 E. virus。

    **詳解**　答案是 **E. virus**。這一句幾乎就是恐龍書對 virus 的定義：嵌在合法程式裡的一段程式碼，會自我複製，設計來「感染」其他程式。被感染的程式一執行，病毒就去感染更多程式；檔案被複製、寄出去，病毒就跟著到別台電腦。三種的差別在上面的表：virus 要寄生、worm 自己透過網路散播、Trojan horse 靠偽裝騙使用者執行。

<div class="vq mcq" data-ans="3" data-qid="v-102-q6-3" markdown="1">

**變化題 102 Q6(3).** 同樣是從惡意程式裡選一個，改成描述「自己透過網路散播」的那一種。

<div class="en-q" markdown="1">

Choose the BEST ONE ANSWER: A standalone program that uses a spawn mechanism to copy itself to other computers over the network, consuming system resources, without attaching itself to any host program.

</div>

1. Virus
2. Trojan horse
3. Worm
4. Logic bomb

??? quiz "看答案"
    **怎麼解**　用描述的特徵一個一個刪：獨立的程式（不寄生）、自己複製、透過網路散播。

    **詳解**　答案是 worm。virus 要嵌在合法程式裡，跟著被感染的程式散播；Trojan horse 偽裝成有用的程式騙人執行，不會自己複製；logic bomb 平常不動作、條件成立才發作，也不一定會複製。worm 是獨立的程式，用 spawn 的機制把自己複製到網路上的其他電腦，大量複製、吃光資源，恐龍書的例子是 1988 年的 Morris worm。

    **答案**：C（worm）。

</div>

<div class="mcq" data-ans="3" data-qid="u6-0-trojan" markdown="1">

**觀念題 4.** 一個號稱免費的遊戲，安裝之後暗中把你的密碼傳出去，但它不會把自己複製到別的程式或電腦。這是什麼？

1. virus
2. worm
3. trojan horse
4. logic bomb

??? quiz "看解析"
    **C**。重點是**偽裝**成有用的程式。它不會自己複製，所以不是 virus（要寄生、會感染別的程式）或 worm（自己透過網路散播）。

</div>

這一單元的分數幾乎都在**名詞填空**，看懂意思後，把英文名詞做成閃卡背起來。

!!! key "保護與安全題要做什麼"
    | 題目問 | 怎麼答 |
    |---|---|
    | 破壞了 CIA 的哪一項 | 被讀到 → confidentiality；被改 → integrity；用不了 → availability |
    | ACL 和 capability | ACL 是存取矩陣的一欄（跟著物件）；capability 是一列（跟著使用者） |
    | 最小權限、need-to-know | 前者講權限（privilege），後者講資源（object）（[6.2](#u6-more)） |
    | MAC 和數位簽章 | MAC 用共用金鑰，不能防否認；簽章用私鑰簽、公鑰驗，能防否認 |
    | 惡意程式名詞 | virus 要寄生、worm 自己散播、trojan 偽裝、logic bomb 條件成立才發作 |
    | Lamport 時鐘 | 每個事件加 1；收訊息取 max(自己的, 訊息的) ＋ 1（[6.3](#u6-dist)） |

    名詞對照：confidentiality／integrity／availability（機密性／完整性／可用性）、access matrix（存取矩陣）、access control list（存取控制串列）、capability list（能力串列）、nonrepudiation（不可否認性）。

!!! read "還不懂？看別人怎麼講"
    - **中文筆記**：〈[OS 筆記 Chapter 14: Protection](https://hackmd.io/izkd4JwXRwub_ZmhSMTlNw)〉：保護的原則、存取矩陣、ACL 與 capability 的實作、權限撤銷，就是這節表格的完整版。

#### 換你試試

**T-1.** 有人偷改了資料庫裡的成績，破壞的是 CIA 的哪一項？

??? quiz "看答案"
    integrity。

**T-2.** 每個檔案附一份「誰可以讀寫」的名單，這叫什麼？

??? quiz "看答案"
    access control list（ACL）。

### 6.1 考古題觀念：一個一個講清楚 {#u6-1}

考古題考過的保護與安全觀念，這一節一個一個講清楚。每個觀念後面都接一題**觀念題**：先自己想、寫在手寫板上，再打開答案。

| 觀念 | 考過的題目 |
|---|---|
| need-to-know、role-based access control | [115 Q1i](#ex-115-q1i)、[113 Q8h](#ex-113-q8h) 填空 |
| 違反 confidentiality | [115 Q1j](#ex-115-q1j) 填空 |
| AES 和對稱、非對稱加密 | [113 Q8i](#ex-113-q8i) 填空 |
| stealth virus、logic bomb | [113 Q8j](#ex-113-q8j) 填空；[112 Q9c](#ex-112-q9c) 名詞解釋 |
| safety-critical system、即時系統的延遲 | [112 Q9b](#ex-112-q9b) 名詞解釋；[112 Q8b](#ex-112-q8b) |
| 分散式檔案系統什麼時候不用 cache | [112 Q8c](#ex-112-q8c) |
| timestamp-ordering protocol | [113 Q7](#ex-113-q7) |

#### need-to-know 和 role-based access control（115 Q1i、113 Q8h）

- **need-to-know**：process 任何時候只能存取完成工作**目前需要**的資源。例如 process 呼叫一個程序時，那個程序只能碰自己的變數和傳進來的參數。
- **role-based access control（RBAC）**：把 **privilege**（執行某個 system call，或使用某個 system call 的某個選項的權利，例如用可寫入的模式開檔）指定給**角色**，再讓使用者扮演角色。需要做管理工作時才切換成那個角色，不用整個變成 root。Solaris 10 就這樣做（[107 Q4(1)](#ex-107-q4)）。

<div id="ex-115-q1i"></div>

!!! example "115 Q1i（2%）"
    <div class="en-q" markdown="1">

    1\. (20%) Fill-in questions (2 points each)

    (i) The \_\_\_\_\_\_ principle says that at any time, a process can access only resources that it currently requires to complete its task.

    </div>

    **這題在問什麼**　第 1 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(i) 說：＿＿ 原則規定，任何時候（at any time），process 只能存取它**目前**完成工作需要的資源（resources that it currently requires）。問是哪一個原則。

    **怎麼解**　候選有兩個很像的原則：least privilege 和 need-to-know。看題目的用詞：講的是「資源」（resources），而且強調「任何時候、目前需要」，這是 need-to-know 的說法；least privilege 講的是給多少「權限」（privileges）（[6.2](#u6-more) 開頭的表）。

    **詳解**　答案是 **need-to-know**。恐龍書的例子：process p 呼叫程序 A() 時，A() 只能存取自己的變數和傳進來的參數，不能存取 p 所有的變數。這樣一個有錯的 process 能造成的損害，就被限制在它當下碰得到的那幾個物件。

    它和 least privilege 是同一類想法，差在說法：least privilege 是「只給剛好夠用的**權限**」，need-to-know 是「每個時間點，只能碰目前需要的**資源**」。102 Q5(1) 的是非題就考這個差別（[6.2](#ex-102-q5)）。

<div class="vq" data-qid="v-115-q1i" markdown="1">

<div class="exq" markdown="1">

**變化題 115 Q1i.** 同樣是 need-to-know 原則，改成跟 least privilege 放在一起填，分辨兩者。

<div class="en-q" markdown="1">

Fill in the blanks: The principle of \_\_\_\_\_\_ privilege dictates that programs, users, and even systems be given just enough privileges to perform their tasks. The \_\_\_\_\_\_ principle says that at any time, a process should be able to access only those resources that it currently requires to complete its task.

</div>

</div>

??? quiz "看答案"
    **怎麼解**　兩句的關鍵字不一樣：第一句講給多少「權限」（privileges），第二句講「任何時候」能碰哪些「資源」（resources）。

    **詳解**　第一格是 **least**（principle of least privilege），第二格是 **need-to-know**。least privilege 決定一個程式或使用者總共拿到多少權限，例如做管理工作不用整個變成 root；need-to-know 更細，限制每個時間點能碰的物件，例如程序 A() 只能存取自己的變數和傳進來的參數。兩者都是為了讓出錯或被入侵時，損害限制在最小的範圍。

    **答案**：least；need-to-know。

</div>

<div id="ex-113-q8h"></div>

!!! example "113 Q8h（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (h) In role-based access control, a \_\_\_\_\_\_ is the right to execute a system call or to use an option within that system call.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(h) 說：在 role-based access control（RBAC）裡，＿＿ 是執行某個 system call，或使用那個 system call 裡某個選項（option）的權利（right）。問這個權利叫什麼。

    **怎麼解**　RBAC 分三層：最小的單位是一項一項的權利，權利組成角色（role），角色再指派給使用者。題目問的是最小的那一層，也就是 least privilege（最小權限）裡的那個 privilege。

    **詳解**　答案是 **privilege**。恐龍書介紹 Solaris 10 的 RBAC：privilege 是執行一個 system call，或使用 system call 裡某個選項的權利，例如用可寫入的模式開檔。

    - privilege 可以直接指派給 process，讓 process 只拿到做事需要的那幾項。
    - privilege 和程式也可以組成角色。使用者被指派角色，需要時（例如輸入角色的密碼）才扮演那個角色，拿到這些 privilege，去做特定的管理工作。

    這樣做管理工作不用整個變成 root，就是最小權限原則的實作（[107 Q4(1)](#ex-107-q4)）。

<div class="vq mcq" data-ans="1" data-qid="v-113-q8h" markdown="1">

**變化題 113 Q8h.** 同樣是 role-based access control，改問使用者實際上怎麼拿到需要的 privilege。

<div class="en-q" markdown="1">

In role-based access control as implemented in Solaris 10, how does an ordinary user perform an administrative task that needs a privilege the user does not normally have?

</div>

1. The user takes on a role that includes the privilege (for example, by entering the role's password), performs the task, and then leaves the role.
2. The user logs in as root to perform the task.
3. The privilege is permanently added to every process the user runs.
4. The user asks the kernel to turn off access checking for a while.

??? quiz "看答案"
    **怎麼解**　RBAC 有三層：privilege 組成 role，role 再指派給使用者。使用者平常不帶著這些 privilege，需要時才扮演角色。

    **詳解**　答案是 A。使用者被指派某個角色後，需要時輸入角色的密碼、扮演這個角色，才拿到角色裡的 privilege，做完再離開角色。B 違反最小權限：root 什麼都能做，一出錯損害最大。C 讓使用者隨時帶著不需要的權限。D 等於取消保護。

    **答案**：A（扮演含有這個 privilege 的角色）。

</div>

<div class="mcq" data-ans="2" data-qid="u6-1-rbac" markdown="1">

**觀念題 5.** 只想讓助理能重新啟動印表機服務。用 RBAC 給他一個角色，比直接給他 root 密碼好在哪？

1. 速度比較快
2. 只給這件事需要的 privilege，就算帳號被盜，能做的壞事也有限
3. 不用密碼
4. 可以同時給很多人 root

??? quiz "看解析"
    **B**。root 什麼都能做；角色只包含重開印表機需要的那幾個 privilege。這就是最小權限：出事時損害被限制在小範圍。

</div>

#### 加密：AES，還有對稱與非對稱（113 Q8i）

- **對稱式加密**：加密、解密用**同一把**金鑰，速度快，但金鑰要先祕密地交給對方。**AES** 是現在的標準：區塊 **128 位元**，金鑰 **128、192 或 256 位元**（取代了金鑰只有 56 位元、太容易被暴力破解的 DES）。
- **非對稱式加密**：每個人一把**公鑰**（公開）、一把**私鑰**（自己留著）。用公鑰加密的只有私鑰解得開，例如 RSA。金鑰好發，但慢很多。
- 實際上兩種一起用：先用非對稱加密交換一把對稱的 session key，之後的資料用對稱加密。

<div id="ex-113-q8i"></div>

!!! example "113 Q8i（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (i) AES can use key lengths of 128, \_\_\_\_\_\_, and 256 bits and works on 128-bit blocks.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(i) 說：AES 的金鑰長度（key length）可以是 128、＿＿、256 位元，一次處理 128 位元的區塊（block）。問中間那個金鑰長度。

    **怎麼解**　AES 的三種金鑰長度是 128、192、256，每次多 64 位元。不要跟區塊大小搞混：區塊固定 128 位元，題目最後已經寫了。

    **詳解**　答案是 **192**。AES（Advanced Encryption Standard）是對稱式的區塊加密法（block cipher），2001 年成為標準，取代 DES。DES 的金鑰只有 56 位元，用暴力法把所有金鑰試一遍已經做得到，不再安全。AES-128、AES-192、AES-256 的金鑰越長，越難暴力破解，但加密的回合數也越多（10、12、14 回合），速度慢一點。

<div class="vq" data-qid="v-113-q8i" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q8i.** 同樣是 AES 的金鑰長度，改算金鑰變長之後，暴力破解要多久。

<div class="en-q" markdown="1">

DES uses 56-bit keys, and AES can use 128-, 192- or 256-bit keys.

(a) How many times larger is the key space of AES-128 than that of DES?

(b) Suppose a machine can try all $2^{56}$ DES keys in one hour. How long would it take to try all AES-128 keys? Give the order of magnitude in years.

(c) How many rounds does AES use with a 192-bit key?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. $n$ 位元的金鑰有 $2^n$ 種，倍數是 ${2^{128}\div2^{56}}$。
    2. 試的速度一樣，時間就是 1 小時乘上這個倍數，再換成年（一年大約 8766 小時）。
    3. AES 的回合數跟金鑰長度有關：128、192、256 位元分別是 10、12、14 回合。

    **詳解**

    **(a)** ${2^{128}\div2^{56}=2^{72}}$，大約 ${4.7\times10^{21}}$ 倍。

    **(b)** 要 $2^{72}$ 小時：

    $$\frac{2^{72}}{8766}\approx5.4\times10^{17}\text{ 年}$$

    宇宙的年齡大約是 ${1.4\times10^{10}}$ 年，暴力破解完全不可行。DES 只有 56 位元，已經能在可接受的時間內試完，所以被 AES 取代。

    **(c)** **12 回合**（128 位元是 10 回合、256 位元是 14 回合）。

    **答案**：(a) $2^{72}$ 倍，約 ${4.7\times10^{21}}$；(b) 約 ${5.4\times10^{17}}$ 年；(c) 12 回合。

</div>

<div class="mcq" data-ans="2" data-qid="u6-1-aes" markdown="1">

**觀念題 6.** AES-256 的區塊大小是多少位元？

1. 256
2. 128
3. 64
4. 192

??? quiz "看解析"
    **B**。256 指的是**金鑰**長度。AES 的區塊固定 128 位元，金鑰可以是 128、192、256 位元。

</div>

#### 惡意程式：stealth virus、logic bomb（113 Q8j、112 Q9c）

[6.0](#u6-0) 的表列了最常考的幾種。病毒還有很多分類，填空可能會考：

| 種類 | 特徵 |
|---|---|
| file virus | 附在可執行檔上 |
| boot virus | 感染開機磁區，一開機就載入，比作業系統還早執行 |
| macro virus | 用文件軟體的巨集語言寫的（例如 Office 文件） |
| polymorphic | 每次感染都改變自己的程式碼，躲避特徵碼比對 |
| encrypted | 把自己加密，執行時才解密 |
| stealth | 修改系統中可能偵測到它的部分（例如讀檔的 system call），讓別人看不到它 |
| multipartite | 同時感染好幾個地方（開機磁區、記憶體、檔案） |
| armored | 把自己弄得很難被分析、反組譯 |

**logic bomb** 不一定是病毒：它是藏在正常程式裡、平常不動，**特定條件成立**（某個日期、某個員工的名字從薪資表消失）才發作的程式碼。

<div id="ex-113-q8j"></div>

!!! example "113 Q8j（2%）"
    <div class="en-q" markdown="1">

    8\. (20%) Fill-in questions (2 points each)

    (j) A \_\_\_\_\_\_ virus attempts to avoid detection by modifying parts of the system that could be used to detect it.

    </div>

    **這題在問什麼**　第 8 題是 10 格名詞填空，每格 2 分，各格互不相關（其他格在 [單元 7](#u7) 的總表）。(j) 說：有一種 ＿＿ virus，會修改系統中可能被用來偵測它的部分（parts of the system that could be used to detect it），藉此躲避偵測（avoid detection）。問是哪一種病毒。

    **怎麼解**　上面的表裡，好幾種病毒都想躲過防毒軟體：polymorphic 改變自己的程式碼、encrypted 把自己加密、armored 讓自己很難被分析、stealth 修改系統。題目說的是改**系統**，不是改自己，所以是 stealth（隱形）。

    **詳解**　答案是 **stealth**。恐龍書的例子：stealth virus 修改 `read` system call，有人讀被它感染的檔案時，回傳的是**原本**的內容，而不是被感染後的內容，防毒軟體讀檔比對也看不出異狀。對照：polymorphic virus 是每次感染都改變自己的樣子，讓特徵碼（signature）對不上；armored virus 是把自己弄得很難被分析、反組譯。

<div class="vq mcq" data-ans="4" data-qid="v-113-q8j" markdown="1">

**變化題 113 Q8j.** 同樣是躲避偵測的病毒種類，改問「讓自己很難被分析」的那一種。

<div class="en-q" markdown="1">

Which kind of virus is written to be hard for antivirus researchers to unravel and understand, for example by compressing or obfuscating its code, and often hides its files using special file attributes?

</div>

1. Stealth virus
2. Polymorphic virus
3. Encrypted virus
4. Armored virus

??? quiz "看答案"
    **怎麼解**　四種都想躲過防毒軟體，差在用什麼方法：改系統、改自己的樣子、把自己加密、讓自己難以分析。

    **詳解**　答案是 armored virus：程式碼被壓縮、混淆，研究人員很難反組譯、看懂它在做什麼，也就很難寫出偵測和清除的方法；相關的檔案還用特殊屬性或看不到的檔名藏起來。stealth virus 是修改系統（例如 `read`），讓人看不到被感染的內容；polymorphic virus 是每次感染都改變自己的樣子；encrypted virus 是把病毒本體加密，只留一小段解密的程式。

    **答案**：D（armored virus）。

</div>

<div id="ex-112-q9c"></div>

!!! example "112 Q9c（2%）"
    <div class="en-q" markdown="1">

    9\. (10%) Explain the following terms:

    <div class="dim" markdown="1">

    (a) vectored I/O

    (b) safety-critical system

    </div>

    (c) logic bomb

    <div class="dim" markdown="1">

    (d) turnaround time

    (e) race condition

    </div>

    </div>

    **這題在問什麼**　112 Q9 是名詞解釋，5 個名詞共 10 分，各名詞互不相關。(c) 要解釋 logic bomb。淡色的其他名詞：(a) vectored I/O 在 [5.3](#ex-112-q9a)，(b) safety-critical system 在 [6.1](#ex-112-q9b)，(d) turnaround time 在 [1.2](#ex-114-q8h)，(e) race condition 在 [2.0](#ex-114-q8c)。

    **怎麼解**　名詞解釋寫三件事：它是什麼（藏在正常程式裡的一段程式碼）、什麼時候發作（特定條件成立時）、和別的惡意程式差在哪裡（平常不動作，也不一定會複製自己）。最後舉一個例子。

    **詳解**　**logic bomb** 是藏在正常程式裡的一段惡意程式碼，平常完全不動作，只有**預先設定的條件成立**時才發作，例如到了某個日期、或某個事件發生。因為平常運作一切正常，系統沒有任何安全漏洞，很難被發現。恐龍書的例子：程式設計師寫一段程式，檢查自己是不是還在職；哪天他被開除、檢查失敗，這段程式就開一個後門讓他能遠端登入，或直接破壞系統。logic bomb 不一定會自我複製，所以和 virus、worm 不同；它和 trap door（設計者故意留的後門）一樣，常常是內部的人留下的。

<div class="vq mcq" data-ans="3" data-qid="v-112-q9c" markdown="1">

**變化題 112 Q9c.** 同樣是 logic bomb，改成給一個情境，從幾種惡意程式裡選出它。

<div class="en-q" markdown="1">

A payroll programmer adds code to the payroll system that deletes all payroll files if the programmer's name ever disappears from the employee list. Until then, the code does nothing and the system works normally. This code is a

</div>

1. Worm
2. Trap door
3. Logic bomb
4. Trojan horse

??? quiz "看答案"
    **怎麼解**　抓兩個特徵：平常完全不動作、特定條件成立才發作。

    **詳解**　答案是 logic bomb。它藏在正常的程式裡，條件（名字從員工名單消失）成立才發作，平常一切正常，很難被發現。worm 會自己透過網路複製；trap door 是留給自己繞過安全檢查的後門（例如某個帳號不用密碼就能登入），不是條件觸發的破壞；Trojan horse 偽裝成有用的程式，騙使用者執行。

    **答案**：C（logic bomb）。

</div>

<div class="mcq" data-ans="3" data-qid="u6-1-mal" markdown="1">

**觀念題 7.** 一段程式藏在公司的薪資系統裡，平常完全正常；等到寫它的工程師從員工名單被刪掉那天，它就把資料庫清空。這是什麼？

1. worm
2. virus
3. logic bomb
4. trap door

??? quiz "看解析"
    **C**。關鍵是「條件成立才發作」。它不會自己複製（不是 virus、worm），也不是讓人繞過登入的祕密入口（trap door）。

</div>

#### 即時系統：safety-critical 與延遲（112 Q9b、112 Q8b）

**safety-critical system** 是失敗會造成人命或重大損失的即時系統，例如武器、防鎖死煞車、飛航控制、醫療儀器。這種系統通常是 **hard real-time**：一定要在期限內完成，晚了就算失敗；soft real-time（例如影音串流）只是盡量讓重要的工作先做。

<div id="ex-112-q9b"></div>

!!! example "112 Q9b（2%）"
    <div class="en-q" markdown="1">

    9\. (10%) Explain the following terms:

    <div class="dim" markdown="1">

    (a) vectored I/O

    </div>

    (b) safety-critical system

    <div class="dim" markdown="1">

    (c) logic bomb

    (d) turnaround time

    (e) race condition

    </div>

    </div>

    **這題在問什麼**　112 Q9 是名詞解釋，5 個名詞共 10 分，各名詞互不相關。(b) 要解釋 safety-critical system。淡色的其他名詞：(a) vectored I/O 在 [5.3](#ex-112-q9a)，(c) logic bomb 在 [6.1](#ex-112-q9c)，(d) turnaround time 在 [1.2](#ex-114-q8h)，(e) race condition 在 [2.0](#ex-114-q8c)。

    **怎麼解**　拆字：safety 是人身安全，critical 是「出錯的後果很嚴重」。寫三件事：定義（出錯會造成災難的即時系統）、例子、對系統的要求（通常是 hard real-time，一定要在期限內做完）。

    **詳解**　**safety-critical system** 是一種即時系統：運作出錯（通常是因為錯過期限）就會造成災難，例如有人受傷或死亡。恐龍書的例子有武器系統、汽車的防鎖死煞車（antilock brake system）、飛航管理系統，以及心律調節器（pacemaker）這類醫療用的嵌入式系統。它們必須在規定的期限內回應事件，所以通常是 **hard real-time**：晚了就算失敗。OS 要保證最差情況下的反應時間，例如用可搶先（preemptive）、依優先權的排程，把延遲壓到最小（下面 [112 Q8b](#ex-112-q8b) 的三種延遲）。不是所有嵌入式系統都算：微波爐、手錶、路由器出錯不會造成災難。

<div class="vq mcq" data-ans="4" data-qid="v-112-q9b" markdown="1">

**變化題 112 Q9b.** 同樣是 safety-critical system，改成判斷一個系統屬於哪一類。

<div class="en-q" markdown="1">

A car's airbag controller must fire the airbag within 15 ms after detecting a crash; a late response could injure the passengers. How should this system be classified?

</div>

1. Soft real-time, not safety-critical
2. Soft real-time, safety-critical
3. Hard real-time, not safety-critical
4. Hard real-time, safety-critical

??? quiz "看答案"
    **怎麼解**　問兩件事：錯過期限算不算失敗（hard 還是 soft），出錯會不會造成人身傷害（是不是 safety-critical）。

    **詳解**　答案是 D。安全氣囊晚了才打開等於沒用，錯過期限就是失敗，所以是 hard real-time；出錯會讓人受傷，所以是 safety-critical。對照：影音串流偶爾晚一點只是畫面卡一下，是 soft real-time，也不是 safety-critical。

    **答案**：D（hard real-time、safety-critical）。

</div>

#### 三種延遲：事件發生到開始處理要多久（112 Q8b）

即時系統要在期限內回應事件，所以要知道：事件發生之後，要等多久才開始處理？這段等待叫 **latency**（延遲）。把它拆開看：

<figure class="fig">
<svg viewBox="0 0 360 156" role="img" aria-label="時間線：事件發生後，先經過 interrupt latency 才開始執行 ISR；ISR 之後是 dispatch latency，分成衝突和分派兩段；然後即時 process 開始回應。從事件發生到開始回應是 event latency。">
<text x="70" y="12" text-anchor="middle" dominant-baseline="central" class="sm mono ta">interrupt latency</text>
<line class="la" x1="20" y1="26" x2="120" y2="26"/>
<text x="233" y="12" text-anchor="middle" dominant-baseline="central" class="sm mono tb">dispatch latency</text>
<line class="lb" x1="166" y1="26" x2="300" y2="26"/>
<rect class="fa" x="20" y="38" width="100" height="26" rx="3"/>
<text x="70" y="51" text-anchor="middle" dominant-baseline="central" class="sm">中斷延遲</text>
<rect class="box" x="120" y="38" width="46" height="26" rx="3"/>
<text x="143" y="51" text-anchor="middle" dominant-baseline="central" class="sm">ISR</text>
<rect class="fb" x="166" y="38" width="70" height="26" rx="3"/>
<text x="201" y="51" text-anchor="middle" dominant-baseline="central" class="sm">衝突</text>
<rect class="fb" x="236" y="38" width="64" height="26" rx="3"/>
<text x="268" y="51" text-anchor="middle" dominant-baseline="central" class="sm">分派</text>
<rect class="fc" x="300" y="38" width="48" height="26" rx="3"/>
<text x="324" y="51" text-anchor="middle" dominant-baseline="central" class="sm">回應</text>
<line class="ax" x1="20" y1="64" x2="20" y2="72"/>
<line class="ax" x1="300" y1="64" x2="300" y2="72"/>
<text x="14" y="82" text-anchor="start" dominant-baseline="central" class="sm">事件發生</text>
<text x="300" y="82" text-anchor="middle" dominant-baseline="central" class="sm">開始回應</text>
<line class="lk" x1="20" y1="104" x2="300" y2="104"/>
<line class="lk" x1="20" y1="98" x2="20" y2="110"/>
<line class="lk" x1="300" y1="98" x2="300" y2="110"/>
<text x="160" y="122" text-anchor="middle" dominant-baseline="central" class="sm tk">event latency：事件發生到開始回應</text>
<text x="160" y="142" text-anchor="middle" dominant-baseline="central" class="sm">即時系統要保證這一整段的最壞情況</text>
</svg>
<figcaption>event latency 是全部；其中 interrupt latency 是中斷到達到 ISR 開始，dispatch latency 是把正在跑的 process 換成即時 process（先處理衝突，再真正分派）。</figcaption>
</figure>

1. **事件發生**：例如感測器發現前方有障礙物，送出一個中斷。
2. **interrupt latency**（中斷延遲）：中斷送到 CPU 之後，CPU 要先做完正在執行的指令、判斷是哪一種中斷、把目前 process 的狀態存起來，才開始執行對應的中斷服務程式（ISR）。kernel 如果把中斷關掉太久，這一段就會很長。
3. **dispatch latency**（分派延遲）：ISR 發現要讓負責處理這件事的即時 process 來做，排程器要把正在跑的 process 停下來、換它上去。這一段又分兩部分：**衝突**（conflict），先搶下正在 kernel 裡執行的低優先權 process，低優先權的 process 如果拿著即時 process 要用的資源，還要等它放出來；**分派**（dispatch），真正把即時 process 換上 CPU。
4. **即時 process 開始回應**。

從第 1 步到第 4 步的總時間就是 **event latency**（事件延遲）。即時系統要把每一段的**最壞情況**都壓低，才能保證趕上期限。

<div id="ex-112-q8b"></div>

!!! example "112 Q8b（3%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    8\. (a) (4%) Explain how the deadlock prevention scheme works.

    </div>

    (b) (3%) Explain three latencies concerned by a real-time system.

    <div class="dim" markdown="1">

    (c) (3%) Give three reasons not to use caching in a distributed file system.

    </div>

    </div>

    **這題在問什麼**　即時系統（real-time system）在意的三種延遲（latency）各是什麼，3 分。淡色的 (a) 問死結預防，在 [3.1](#ex-112-q8a)；(c) 在下面的 [112 Q8c](#ex-112-q8c)。

    **怎麼解**　即時系統最在意「事件發生之後，要等多久才被處理」。先寫總的延遲，再寫影響它的兩段：

    1. **event latency**：總的，從事件發生到被服務。
    2. **interrupt latency**：從中斷到達 CPU，到開始執行中斷服務程式（ISR）。
    3. **dispatch latency**：排程器停掉一個 process、換另一個上去。

    每一種寫定義，再寫怎麼縮短。

    **詳解**

    - **event latency**：從事件發生（例如感測器偵測到障礙物），到系統服務這個事件的時間。不同事件能容忍的延遲不一樣：防鎖死煞車要在幾毫秒內反應，飛機上的雷達可以容忍到幾秒。
    - **interrupt latency**：從中斷到達 CPU，到開始執行對應的 ISR。這段時間 CPU 要先做完正在執行的指令、判斷是哪一種中斷、把目前 process 的狀態存起來。kernel 關中斷的時間要盡量短，不然中斷要等很久才會被處理。
    - **dispatch latency**：排程器（dispatcher）停掉一個 process、把另一個換上 CPU 要花的時間。最有效的縮短方法是用**可搶先的 kernel**（preemptive kernel）：高優先權的 process 一就緒，就能搶下正在 kernel 裡執行的低優先權 process；低優先權的 process 也要把高優先權 process 需要的資源放出來。

<div class="vq" data-qid="v-112-q8b" markdown="1">

<div class="exq" markdown="1">

**變化題 112 Q8b.** 同樣是即時系統的幾種延遲，改成給每一段的時間，算出各種延遲。

<div class="en-q" markdown="1">

In a real-time system, an interrupt from a sensor arrives at time 0. The CPU needs 2 μs to complete the current instruction and determine the type of interrupt, and 3 μs to save the state of the current process. Then the interrupt service routine (ISR) starts and runs for 10 μs, making a real-time task ready. Dispatching the task takes a conflict phase of 20 μs (preempting a lower-priority process running in the kernel and releasing the resources it holds) plus 5 μs to switch to the task.

(a) What are the interrupt latency and the dispatch latency?

(b) When does the real-time task start running?

(c) With a nonpreemptive kernel, the conflict phase could take up to 500 μs, because the kernel call in progress must finish first. When would the task start then?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. interrupt latency：中斷到達 → ISR 開始執行。
    2. dispatch latency：conflict phase ＋ 真正切換的時間。
    3. 從中斷到即時工作開始 ＝ interrupt latency ＋ ISR ＋ dispatch latency。

    **詳解**

    **(a)** interrupt latency ＝ ${2+3=5}$ μs；dispatch latency ＝ ${20+5=25}$ μs。

    **(b)** ${5+10+25=40}$ μs 時開始執行。

    **(c)** dispatch latency 變成 ${500+5=505}$ μs，要到 ${5+10+505=520}$ μs 才開始，慢了 13 倍。所以即時系統要用可搶先的 kernel：高優先權的工作一就緒，就能搶下正在 kernel 裡執行的低優先權 process。

    **答案**：(a) 5 μs、25 μs；(b) 40 μs；(c) 520 μs。

</div>

<div class="mcq" data-ans="3" data-qid="u6-1-lat" markdown="1">

**觀念題 8.** dispatch latency 指的是哪一段時間？

1. 事件發生到被服務完的總時間
2. 中斷到達 CPU，到開始執行中斷處理程式
3. 排程器停掉一個 process、換另一個上去要花的時間
4. 磁碟讀寫頭移動的時間

??? quiz "看解析"
    **C**。A 是 event latency，B 是 interrupt latency；event latency 包含後面這兩段。

</div>

#### 分散式檔案系統什麼時候不用 cache（112 Q8c）

分散式檔案系統可以每次都到伺服器存取（remote service），也可以把資料暫存在用戶端（caching）。cache 讓重複讀很快，但多台機器各有一份，就要處理**一致性**：有人改了，其他人的 cache 要跟著更新。

<div id="ex-112-q8c"></div>

!!! example "112 Q8c（3%）"
    <div class="en-q" markdown="1">

    <div class="dim" markdown="1">

    8\. (a) (4%) Explain how the deadlock prevention scheme works.

    (b) (3%) Explain three latencies concerned by a real-time system.

    </div>

    (c) (3%) Give three reasons not to use caching in a distributed file system.

    </div>

    **這題在問什麼**　分散式檔案系統（distributed file system）裡，什麼情況**不該**用 cache（not to use caching），寫出三個理由，3 分。淡色的 (a) 問死結預防，在 [3.1](#ex-112-q8a)；(b) 在上面的 [112 Q8b](#ex-112-q8b)。

    **怎麼解**　反過來想 cache 什麼時候有用：資料常被重複讀、很少被改、用戶端有地方放。不符合這些條件的情況，就是不用 cache 的理由。不用 cache 的另一種做法是 remote service：每次存取都送要求到伺服器。挑三個寫，每個說明為什麼。

    **詳解**

    1. **寫入很頻繁**：資料一直被改，每次改都要通知其他用戶端、讓它們的 cache 作廢或更新（cache consistency），訊息來來回回，效能、網路流量和伺服器負擔都可能比直接 remote service 還差。cache 適合讀多寫少。
    2. **用戶端沒有磁碟、記憶體又小**：沒有地方放 cache，只能用 remote service。
    3. **很多用戶端同時寫同一個檔案，需要嚴格的一致性**：例如要做到 UNIX semantics（一寫完，別人馬上看得到），各自的 cache 很難保證；remote service 每次都到伺服器存取，伺服器上永遠是最新的那一份。
    4. **資料很少被重複存取**：cache 靠同一份資料被讀很多次才划算；只讀一次的資料先搬進 cache，反而多做一次複製。

    另外，remote service 對用戶端來說就是把本機檔案系統的介面延伸到網路上，用戶端和伺服器之間的溝通比較單純；caching 要處理一致性，協定比較複雜。

<div class="vq mcq" data-ans="2" data-qid="v-112-q8c" markdown="1">

**變化題 112 Q8c.** 同樣是分散式檔案系統不適合用 cache 的情況，改成選出哪一種情況 cache 最沒幫助。

<div class="en-q" markdown="1">

In which situation is client caching in a distributed file system LEAST beneficial?

</div>

1. Many clients repeatedly read the same files, which rarely change.
2. Several clients write the same file very often and must see each other's updates immediately.
3. A client with a large local disk repeatedly opens the same large read-only file.
4. Users mostly read and write their own private files.

??? quiz "看答案"
    **怎麼解**　cache 划算的條件：讀多寫少、同一份資料被重複讀、需要的一致性不嚴格。找出最不符合的。

    **詳解**　答案是 B。一直有人寫，每次寫都要讓其他用戶端的 cache 作廢或更新；要求「馬上看到」又等於要做到 UNIX semantics。cache 一致性的訊息來來回回，可能比每次都直接到伺服器存取（remote service）還慢。A、C 是讀多寫少、重複讀，正是 cache 最有用的情況；D 的檔案沒有人共享，不太需要處理一致性。

    **答案**：B（好幾個用戶端頻繁寫同一個檔案）。

</div>

<div class="mcq" data-ans="3" data-qid="u6-1-dfs" markdown="1">

**觀念題 9.** 下面哪一種情況，分散式檔案系統用 cache 的幫助最小？

1. 同一台電腦一直重複讀同一份文件
2. 很多台電腦讀同一個唯讀的程式檔
3. 資料很少被重複讀，而且很多人同時在改同一個檔案
4. 用戶端的記憶體很大

??? quiz "看解析"
    **C**。cache 靠「重複讀」才有好處；很多人同時改，每次改都要通知其他人的 cache，成本反而更高。A、B 是 cache 最有用的情況。

</div>

#### timestamp-ordering protocol（113 Q7）

每個交易開始時拿到一個 timestamp（越小越老），protocol 要讓結果**等於照 timestamp 順序一個一個執行**。每個資料 Q 記兩個數：

- **W-timestamp(Q)**：成功寫過 Q 的交易裡，最大的 timestamp。
- **R-timestamp(Q)**：成功讀過 Q 的交易裡，最大的 timestamp。

規則的直覺：一個交易不能讀到「比它新的人寫的值」，也不能去改「比它新的人已經讀過或寫過的值」。違反就 rollback，拿一個**新的** timestamp 重來。只會 rollback、不會讓交易等，所以不會死結。

<div id="ex-113-q7"></div>

!!! example "113 Q7（10%）"
    <div class="en-q" markdown="1">

    7\. (10%) For each transaction T<sub>i</sub> in the system, we associate a unique timestamp TS(T<sub>i</sub>). Each data item Q is also associated with two timestamp values: 1) W-timestamp(Q) is the largest timestamp of any transaction that successfully executed write(Q); and 2) R-timestamp(Q) denotes the largest timestamp of any transaction that successfully executed read(Q). Please show how the timestamp ordering protocol operates to check if a non-serial schedule is conflict serializable.

    \[Hint\] *You can show how this protocol operates when transaction T<sub>i</sub> issues read (Q) and write (Q).*

    </div>

    **這題在問什麼**　系統裡每個交易 $T_i$ 有一個唯一的 timestamp $TS(T_i)$；每個資料 Q 記兩個數：W-timestamp(Q) 是成功寫過 Q 的交易中最大的 timestamp，R-timestamp(Q) 是成功讀過 Q 的交易中最大的 timestamp。要說明 timestamp-ordering protocol 怎麼運作，讓交錯執行（non-serial）的排程一定是 conflict serializable。提示說：分成 $T_i$ 發出 read(Q) 和發出 write(Q) 兩種情況說明。10 分。

    **怎麼解**　protocol 的目標：交錯執行的結果，要等於「照 timestamp 由小到大，一個交易做完再做下一個」。所以 timestamp 小的交易，不能讀到 timestamp 大的交易寫的值；也不能在比它大的交易讀過、寫過 Q 之後，才去寫 Q。照提示分兩種情況，每種寫：

    1. 什麼時候拒絕，為什麼（拿 $TS(T_i)$ 和 W-timestamp、R-timestamp 比）。
    2. 允許的話，要更新哪個 timestamp。
    3. 被拒絕的交易怎麼辦：rollback，拿一個新的 timestamp 重新開始。

    最後說明為什麼這樣就是 conflict serializable，以及附帶的好處：不會死結。

    **詳解**

    **$T_i$ 發出 read(Q)**：

    - 若 $TS(T_i)<\text{W-timestamp}(Q)$：$T_i$ 要讀的值，已經被比它新的交易蓋掉了；照 timestamp 順序，它應該讀到更舊的值。**拒絕這次 read，rollback $T_i$**。
    - 否則執行 read，並把 R-timestamp(Q) 改成 R-timestamp(Q) 和 $TS(T_i)$ 中較大的那個。

    **$T_i$ 發出 write(Q)**：

    - 若 $TS(T_i)<\text{R-timestamp}(Q)$：比它新的交易已經讀過 Q 的舊值；照順序，那個交易本來應該讀到 $T_i$ 要寫的值。**拒絕這次 write，rollback $T_i$**。
    - 若 $TS(T_i)<\text{W-timestamp}(Q)$：$T_i$ 要寫的值已經過時，比它新的交易已經寫過 Q。**拒絕這次 write，rollback $T_i$**。
    - 否則執行 write，並把 W-timestamp(Q) 設成 $TS(T_i)$。

    被 rollback 的交易拿一個**新的** timestamp 重新開始。

    **為什麼是 conflict serializable**：兩個衝突的操作（同一個 Q、至少一個是 write），只有在照 timestamp 由小到大的順序發生時才會被允許。所以 precedence graph 的每一條邊都從 timestamp 小的交易指向大的，不可能有環，排程就等價於照 timestamp 順序執行的序列排程。

    **附帶的好處**：交易從來不等別人，只會 rollback 重來，所以**不會死結**。代價是衝突多的時候，交易可能一再被 rollback 重做。

<div class="vq" data-qid="v-113-q7" markdown="1">

<div class="exq" markdown="1">

**變化題 113 Q7.** 同樣是 timestamp-ordering protocol，改成判斷兩個排程是不是 conflict serializable，再看 protocol 怎麼處理。另外 [6.6 考古變化 1](#q-u6-exam-1) 也改自這題。

<div class="en-q" markdown="1">

Transactions T1 and T2 have timestamps TS(T1) = 1 and TS(T2) = 2. Initially R-timestamp(Q) = W-timestamp(Q) = 0. For each schedule below, decide whether it is conflict serializable, and trace the timestamp-ordering protocol.

S1: T1 read(Q); T2 read(Q); T2 write(Q); T1 write(Q)

S2: T2 read(Q); T1 write(Q)

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. conflict serializable：找出衝突的操作對（同一個 Q、不同交易、至少一個是 write），畫 precedence graph，看有沒有環。
    2. protocol：read 時跟 W-timestamp 比；write 時跟 R-timestamp、W-timestamp 比；違反就 rollback。

    **詳解**

    **S1**：衝突的操作對有三組：

    - T1 read(Q) 在 T2 write(Q) 之前：T1 → T2。
    - T2 read(Q) 在 T1 write(Q) 之前：T2 → T1。
    - T2 write(Q) 在 T1 write(Q) 之前：T2 → T1。

    有環（T1 → T2 → T1），**不是** conflict serializable。protocol 的追蹤：

    | 操作 | 檢查 | 結果 | R-ts | W-ts |
    |---|---|---|---|---|
    | T1 read(Q) | 1 ≥ W-ts 0 | 執行 | 1 | 0 |
    | T2 read(Q) | 2 ≥ W-ts 0 | 執行 | 2 | 0 |
    | T2 write(Q) | 2 ≥ R-ts 2、2 ≥ W-ts 0 | 執行 | 2 | 2 |
    | T1 write(Q) | 1 ＜ R-ts 2 | **rollback T1** | 2 | 2 |

    protocol 擋下了最後一步，不會產生不可序列化的結果。

    **S2**：只有一組衝突：T2 read(Q) 在 T1 write(Q) 之前，T2 → T1，沒有環，**是** conflict serializable（等於先做 T2、再做 T1）。但 protocol 只接受照 timestamp 順序（先 T1 再 T2）的排程：T2 read(Q) 之後 R-ts(Q) ＝ 2，T1 write(Q) 時 1 ＜ 2，**rollback T1**，T1 拿新的 timestamp（例如 3）重新開始。

    timestamp-ordering 保證排程是 conflict serializable，但比較嚴格：有些 conflict serializable 的排程也會被它擋下來。

    **答案**：S1 不是 conflict serializable，T1 write(Q) 被拒絕、T1 rollback；S2 是 conflict serializable（等於先 T2 再 T1），但 T1 write(Q) 還是被拒絕、T1 rollback。

</div>

<div class="mcq" data-ans="2" data-qid="u6-1-ts" markdown="1">

**觀念題 10.** 資料 Q 的 W-timestamp 是 20。timestamp 是 15 的交易要 read(Q)，結果是？

1. 執行，並把 R-timestamp 設成 15
2. rollback：它要讀的值已經被比它新的交易（20）蓋掉了
3. 等 timestamp 20 的交易做完
4. 把 W-timestamp 改成 15

??? quiz "看解析"
    **B**。照 timestamp 順序，15 應該在 20 寫之前讀，讀到的是舊值；但舊值已經被蓋掉了，只好 rollback。timestamp ordering 不會讓交易等（C），所以不會死結。

</div>

### 6.2 安全的考古題補充：認證、數位簽章、攻擊手法 {#u6-more}

101、102、105、107 年考過的保護與安全觀念題（[101 Q5](#ex-101-q5)、[102 Q5](#ex-102-q5)、[102 Q6(4)](#ex-102-q6-4)、[105 Q4](#ex-105-q4)、[107 Q4](#ex-107-q4)）。

#### 最小權限和 need-to-know 不完全一樣（102 Q5(1)、107 Q4(1)）

兩個是同一類想法，但恐龍書的說法不同，是非題會考這個差別（[102 Q5(1)](#ex-102-q5)）：

| 原則 | 恐龍書的說法 |
|---|---|
| **principle of least privilege** | 程式、使用者、甚至系統，只給**剛好夠完成工作的權限**（privilege） |
| **need-to-know** | process 在任何時刻只能存取**目前工作需要的資源**（object） |

<div class="mcq" data-ans="2" data-qid="u6-more-np" markdown="1">

**觀念題 11.** process 呼叫一個程序時，那個程序只能存取自己的區域變數和傳進來的參數，不能碰 process 其他的變數。這最符合哪一個原則？

1. least privilege
2. need-to-know
3. availability
4. nonrepudiation

??? quiz "看解析"
    **B**。重點是「這段時間只碰**目前需要的資源**」，恐龍書就用這個例子說明 need-to-know。least privilege 講的是給多少**權限**，兩個很像，是非題就考這個差別（102 Q5(1)）。

</div>

#### 保護網域（protection domain）怎麼實作（105 Q4(1)）

domain 是「一組〈object, 權限〉的集合」，process 在某個 domain 裡執行，就有那些權限。恐龍書列出三種實作方式，以及什麼時候會**切換 domain**：

| domain 對應到 | 什麼時候切換 |
|---|---|
| 每個**使用者** | 換使用者時（登出、另一個人登入） |
| 每個 **process** | 一個 process 送訊息給另一個並等它回應時 |
| 每個**程序**（procedure） | 呼叫另一個程序時 |

UNIX 的 **setuid**：執行檔設了 setuid 位元，任何人執行它時都暫時拿到**檔案擁有者**的身分（例如 `passwd` 要改密碼檔，暫時變成 root），這就是一種切換 domain 的方式。

<div class="mcq" data-ans="2" data-qid="u6-more-dom" markdown="1">

**觀念題 12.** 一般使用者執行 `passwd` 改自己的密碼，`passwd` 卻寫得進只有 root 能寫的密碼檔。為什麼？

1. 密碼檔其實誰都能寫
2. `passwd` 設了 setuid，執行時暫時換成擁有者 root 的身分，也就是換到 root 的 domain
3. 使用者輸入了 root 的密碼
4. kernel 不檢查 `passwd`

??? quiz "看解析"
    **B**。權限跟著 domain 走：執行 setuid 程式時，process 暫時在 root 的 domain 裡，程式結束就回到原本的身分。所以 setuid 程式一定要寫得很小心，有漏洞就等於把 root 送給別人。

</div>

#### 認證：MAC 和數位簽章（101 Q5、107 Q4(4)、102 Q6(4)）

| | MAC（message authentication code） | 數位簽章（digital signature） |
|---|---|---|
| 金鑰 | 雙方**共用同一把**祕密金鑰（對稱式） | 簽的人用**私鑰**，大家用**公鑰**驗證（非對稱式） |
| 傳送方 | 算 $\text{MAC}_k(m)$，跟 m 一起送 | 算 $\text{Sign}_{\text{私鑰}}(H(m))$，跟 m 一起送 |
| 接收方 | 用同一把 k 重算一次，跟收到的比 | 用公鑰驗證簽章跟 $H(m)$ 對得上 |
| 能證明 | 訊息沒被改、是有 k 的人送的 | 訊息沒被改、是**有私鑰的那個人**送的 |
| nonrepudiation（不可否認） | **沒有**：雙方都有 k，收方也能偽造 | **有**：只有簽的人有私鑰，事後不能否認 |

$H(m)$ 是 [資結 4.2](ds.html#u4-theory) 的密碼學雜湊函數，先把訊息壓短再簽。

**公鑰怎麼發**（[105 Q4(4)](#ex-105-q4)）：公鑰可以公開，問題是怎麼確定這把公鑰真的是對方的（不然中間人可以換成自己的）。做法是**數位憑證**（digital certificate）：可信任的憑證機構（CA）用它的私鑰簽署「這把公鑰屬於某某人」，CA 的公鑰事先內建在瀏覽器或作業系統裡。

<div id="ex-101-q5"></div>

!!! example "101 Q5（10%）"
    <div class="en-q" markdown="1">

    5\. (10%) Authentication is useful for proving that a message has not been modified during transmission. The message-authentication code and the digital-signature algorithm are two popular authentication solutions. Please explain how they operate.

    </div>

    **這題在問什麼**　認證（authentication）可以證明訊息在傳送途中沒有被改過。message-authentication code（MAC）和 digital-signature algorithm（數位簽章）是兩種常用的認證方法，要說明它們各自**怎麼運作**（how they operate）。10 分，兩種各佔一半。

    **怎麼解**　兩種都是「傳送方附上一個只有自己做得出來的東西，接收方檢查它」。分別寫：

    1. 用什麼金鑰：MAC 是雙方共用的一把祕密金鑰（對稱式）；數位簽章是一對私鑰、公鑰（非對稱式）。
    2. 傳送方做什麼、接收方怎麼驗證。
    3. 能證明什麼。最後點出差別：數位簽章能做到 nonrepudiation，MAC 不能。

    **詳解**

    **MAC**：

    1. 傳送方和接收方事先共用一把祕密金鑰 $k$。
    2. 傳送方用 $k$ 對訊息 $m$ 算出一個短的認證碼 $\text{MAC}_k(m)$（例如 HMAC：把 $k$ 和 $m$ 一起丟進密碼學雜湊函數），跟 $m$ 一起送出。
    3. 接收方用同一把 $k$ 對收到的 $m$ 重算一次，跟收到的認證碼比。一樣，就表示訊息沒被改過，而且是有 $k$ 的人送的；沒有 $k$ 的人就算改了 $m$，也算不出對應的認證碼。

    **數位簽章**：

    1. 傳送方有一對金鑰：私鑰自己留著，公鑰公開給大家。
    2. 傳送方先算訊息的雜湊 $H(m)$，再用**私鑰**簽成簽章 $s$，跟 $m$ 一起送出。
    3. 接收方自己算 $H(m)$，再用傳送方的**公鑰**驗證 $s$ 是不是 $H(m)$ 的合法簽章（以 RSA 為例，就是用公鑰把 $s$ 還原，看等不等於 $H(m)$）。對得上，訊息就沒被改過，而且一定是有私鑰的人簽的。

    **差別**：MAC 的金鑰雙方都有，接收方自己也做得出同樣的 MAC，所以無法向第三者證明訊息是誰送的。數位簽章只有傳送方有私鑰，任何人都能用公鑰驗證，傳送方事後不能否認，這叫 **nonrepudiation**（不可否認性）。代價是數位簽章比 MAC 慢很多。

<div class="vq mcq" data-ans="3" data-qid="v-101-q5" markdown="1">

**變化題 101 Q5.** 同樣是 MAC 和數位簽章，改問 MAC 能不能讓傳送方賴不掉。另外 [6.6 考古變化 2](#q-u6-exam-2) 也改自這題。

<div class="en-q" markdown="1">

Alice and Bob share a secret key k. Alice sends Bob a message together with its MAC computed with k. Later, Alice denies having sent the message. Can Bob prove to a judge that Alice sent it?

</div>

1. Yes, because only Alice knows k.
2. Yes, because a valid MAC proves that the message was not modified.
3. No, because Bob also knows k and could have computed the same MAC.
4. No, because anyone can compute a valid MAC without knowing k.

??? quiz "看答案"
    **怎麼解**　MAC 用的是雙方共用的同一把金鑰。想想除了 Alice，還有誰算得出這個 MAC。

    **詳解**　答案是 C。MAC 能讓 Bob 自己確定訊息沒被改過、是有 k 的人送的；但 k 雙方都有，Bob 也算得出一模一樣的 MAC，對法官來說，這則訊息也可能是 Bob 自己做的。所以 MAC 做不到 nonrepudiation。要讓 Alice 賴不掉，得用數位簽章：只有 Alice 有私鑰，任何人都能用 Alice 的公鑰驗證。D 錯：沒有 k 算不出正確的 MAC。

    **答案**：C（Bob 也有 k）。

</div>

<div id="ex-102-q6-4"></div>

!!! example "102 Q6(4)（2%）"
    <div class="en-q" markdown="1">

    6\. **Choice questions (total 10%; each subquestion deserves 2%):**

    Please select the **BEST ONE ANSWER** for each subquestion from the following box:

    <div class="opts"><span>A. page fault</span><span>B. process</span><span>C. page replacement</span><span>D. worm</span><span>E. virus</span><span>F. authentication</span><span>G. Trojan horse</span><span>H. encryption</span><span>I. class</span><span>J. bnode</span><span>K. demand paging</span><span>L. inode</span><span>M. thread</span><span>N. cnode</span><span>O. decryption</span></div>

    <div class="dim" markdown="1">

    (1) The smallest unit of CPU utilization, which can be executed independently by OS

    (2) The technique that loads pages only as they are needed

    (3) A code fragment embedded in a legitimate program, which is designed to self-replicate & infect other programs

    </div>

    (4) The security technique that supports nonrepudiation

    <div class="dim" markdown="1">

    (5) A file-control block in most UNIX file systems

    </div>

    </div>

    **這題在問什麼**　第 6 題是選擇題：框框裡有 15 個名詞（A～O），5 個小題各給一段描述，從框框裡選出最符合的一個（the BEST ONE ANSWER），每小題 2 分。(4) 問：哪一種安全技術支援 nonrepudiation（不可否認性：做過的事，事後不能否認）。淡色的小題在別的單元：(1) 在 [1.1](#ex-102-q6-1)、(2) 在 [4.0](#ex-102-q6-2)、(3) 在 [6.0](#ex-102-q6-3)、(5) 在 [5.1](#ex-102-q6-5)。

    **怎麼解**　框框裡跟安全技術有關的是 F. authentication、H. encryption、O. decryption。能讓人賴不掉的是數位簽章：只有本人有私鑰，簽了就不能說不是自己簽的。數位簽章屬於哪一類技術？它是一種認證方法，就是上面 [101 Q5](#ex-101-q5) 的兩種方法之一。

    **詳解**　答案是 **F. authentication**。恐龍書在認證那一節說：數位簽章是 nonrepudiation 的核心；nonrepudiation 提供「某個人確實做過某件事」的證明，例如用電子表單取代紙本合約的簽名，填表的人事後不能否認填過。

    為什麼不是 H. encryption：加密保護的是**機密性**（別人看不懂內容），不證明是誰送的。對稱式加密的雙方用同一把金鑰，接收方自己也做得出一樣的密文，更不能證明是對方送的。

<div class="vq mcq" data-ans="2" data-qid="v-102-q6-4" markdown="1">

**變化題 102 Q6(4).** 同樣是支援 nonrepudiation 的數位簽章，改問驗證簽章要用哪一把金鑰。

<div class="en-q" markdown="1">

Alice signs a contract with a digital-signature algorithm such as RSA and sends it to Bob. Which key does Bob use to verify the signature?

</div>

1. Alice's private key
2. Alice's public key
3. Bob's private key
4. Bob's public key

??? quiz "看答案"
    **怎麼解**　簽章要「只有本人做得出來、大家都能檢查」。簽的那一步和檢查的那一步，各用誰的哪一把金鑰？

    **詳解**　答案是 B。Alice 用自己的**私鑰**簽，Bob 用 Alice 的**公鑰**驗證。只有 Alice 有私鑰，所以簽章證明是 Alice 簽的、內容沒被改過，Alice 事後不能否認；公鑰是公開的，任何人（包括法官）都能驗證。Bob 自己的金鑰跟這份簽章無關；如果還要讓內容保密，才會另外用 Bob 的公鑰加密。

    **答案**：B（Alice 的公鑰）。

</div>

<div class="mcq" data-qid="u6-more-1" data-ans="2" markdown="1">

**觀念題 13.** 哪一種方法能提供 nonrepudiation（送的人事後不能否認）？

1. MAC
2. 數位簽章
3. 對稱式加密
4. 雜湊函數

??? quiz "看解析"
    **B**。只有簽的人有私鑰，別人做不出同樣的簽章，所以他不能否認。MAC 的金鑰雙方都有，收方也能自己做出同樣的 MAC，無法證明是誰送的。

</div>

#### 攻擊手法的名詞（102 Q5(4)(5)、107 Q4(3)(5)）

| 名詞 | 意思 |
|---|---|
| masquerading（偽裝） | 假裝成別人 |
| man-in-the-middle（中間人） | 攻擊者夾在通訊的兩方中間，對兩邊都假裝成另一方，可以讀和改傳的資料 |
| replay attack（重送） | 把截到的合法訊息再送一次（例如重送一筆轉帳） |
| trap door（後門） | 程式設計者故意留的祕密入口 |
| DDoS（distributed denial of service） | 很多台被控制的電腦（殭屍網路 botnet）同時對目標送大量要求，耗光它的資源，正常使用者用不了 |
| polymorphic virus（多型病毒） | 每次感染都改變自己的程式碼（例如換一把金鑰加密自己），**病毒碼（signature）一直變**，比對特徵的防毒軟體認不出來 |
| tunneling virus（穿隧病毒） | 把自己裝到中斷處理程式、驅動程式那一層，**繞過**防毒軟體監看的地方 |

<div class="mcq" data-qid="u6-more-3" data-ans="1" markdown="1">

**觀念題 14.** 攻擊者把截到的合法登入訊息再送一次，取得權限，這叫什麼？

1. replay attack
2. masquerading
3. DDoS
4. trap door

??? quiz "看解析"
    **A**。訊息本身是合法的，只是被重送。對策是在訊息裡加時間戳記或一次性的亂數（nonce），重送的舊訊息就會被拒絕。

</div>

**偵測入侵的兩種方式**（[105 Q4(5)](#ex-105-q4)）：

- **signature-based**：比對已知攻擊的特徵。誤報少，但**新的攻擊認不出來**。
- **anomaly detection**：先學「正常的樣子」，偏離就警告。能抓到沒見過的攻擊，但**誤報比較多**。

<div class="mcq" data-qid="u6-more-2" data-ans="4" markdown="1">

**觀念題 15.** 防毒軟體靠比對特徵碼，哪一種病毒最難被這種方法抓到？

1. boot virus
2. macro virus
3. logic bomb
4. polymorphic virus

??? quiz "看解析"
    **D**。polymorphic virus 每次感染都改變自己的程式碼，沒有固定的特徵碼可以比對。

</div>

#### language-based protection：把保護寫進程式語言（105 Q4(2)、107 Q4(2)）

前面講的保護（[6.0 的存取矩陣](#u6-0)、[6.2 開頭的 protection domain](#u6-more)）都由 **kernel** 檢查：process 要開檔、要存取某個物件，kernel 查它有沒有權限，再靠硬體（kernel mode、記憶體保護）擋下越界的存取。這種檢查的單位比較粗，以檔案、記憶體區段為單位；每次檢查都要進 kernel，也不能做得太頻繁。

**language-based protection** 換一個地方檢查：把「誰可以用什麼」直接寫在程式語言裡，由**編譯器**和語言的**執行環境**（例如 Java 的 JVM）負責擋。

<figure class="fig">
<svg viewBox="0 0 360 282" role="img" aria-label="兩種保護的檢查地點。左：程式透過 system call 進 kernel，kernel 查權限，硬體擋越界的存取，以檔案、記憶體區段為單位。右：在原始碼宣告 private 和型別，編譯器檢查，JVM 載入時驗證、執行時檢查，可以管到一個欄位，但要靠編譯器和 JVM 沒有漏洞。">
<text x="90" y="12" text-anchor="middle" dominant-baseline="central" class="sm">kernel 檢查</text>
<rect class="box" x="14" y="28" width="152" height="30" rx="6"/>
<text x="90" y="43" text-anchor="middle" dominant-baseline="central" class="sm">程式</text>
<rect class="box" x="14" y="78" width="152" height="30" rx="6"/>
<text x="90" y="93" text-anchor="middle" dominant-baseline="central" class="sm">kernel：查存取權限</text>
<rect class="box" x="14" y="128" width="152" height="30" rx="6"/>
<text x="90" y="143" text-anchor="middle" dominant-baseline="central" class="sm">硬體擋越界存取</text>
<line class="arw" x1="90" y1="58" x2="90" y2="70"/>
<polygon class="ah" points="90,77 86.2,70 93.8,70"/>
<text x="96" y="68" text-anchor="start" dominant-baseline="central" class="sm mono">system call</text>
<line class="arw" x1="90" y1="108" x2="90" y2="120"/>
<polygon class="ah" points="90,127 86.2,120 93.8,120"/>
<text x="270" y="12" text-anchor="middle" dominant-baseline="central" class="sm">語言檢查（例如 Java）</text>
<rect class="fb" x="194" y="28" width="152" height="30" rx="6"/>
<text x="270" y="43" text-anchor="middle" dominant-baseline="central" class="sm">原始碼：private、型別</text>
<rect class="fb" x="194" y="78" width="152" height="30" rx="6"/>
<text x="270" y="93" text-anchor="middle" dominant-baseline="central" class="sm">編譯器檢查</text>
<rect class="fb" x="194" y="128" width="152" height="30" rx="6"/>
<text x="270" y="143" text-anchor="middle" dominant-baseline="central" class="sm">JVM：載入時驗證</text>
<rect class="fb" x="194" y="178" width="152" height="30" rx="6"/>
<text x="270" y="193" text-anchor="middle" dominant-baseline="central" class="sm">執行時檢查陣列越界</text>
<line class="arw" x1="270" y1="58" x2="270" y2="70"/>
<polygon class="ah" points="270,77 266.1,70 273.9,70"/>
<line class="arw" x1="270" y1="108" x2="270" y2="120"/>
<polygon class="ah" points="270,127 266.1,120 273.9,120"/>
<line class="arw" x1="270" y1="158" x2="270" y2="170"/>
<polygon class="ah" points="270,177 266.1,170 273.9,170"/>
<text x="90" y="180" text-anchor="middle" dominant-baseline="central" class="sm">單位：檔案、記憶體區段</text>
<text x="90" y="200" text-anchor="middle" dominant-baseline="central" class="sm">每次檢查都要進 kernel</text>
<text x="90" y="220" text-anchor="middle" dominant-baseline="central" class="sm tc">有硬體把關，難繞過</text>
<text x="270" y="230" text-anchor="middle" dominant-baseline="central" class="sm">單位：一個欄位、一個方法</text>
<text x="270" y="250" text-anchor="middle" dominant-baseline="central" class="sm tt">靠軟體：被改過的程式碼</text>
<text x="270" y="268" text-anchor="middle" dominant-baseline="central" class="sm tt">可能繞過檢查</text>
</svg>
<figcaption>左：傳統的保護由 kernel 檢查、硬體把關。右：language-based protection 把權限寫在程式語言裡，由編譯器和執行環境（JVM）檢查，比較細、比較有彈性，但安全要靠這些軟體本身沒有漏洞。</figcaption>
</figure>

Java 的例子：

- 類別裡的欄位宣告成 `private`，別的類別寫 `acct.balance = 0;`，**編譯器**直接報錯，程式根本編不出來。
- Java 不能做指標運算，不能拿一個整數當位址去讀記憶體；陣列每次存取都會檢查索引有沒有超出範圍。
- JVM 載入 class 檔時會先**驗證**（bytecode verifier），不合規則的程式碼不給執行。

**好處**：檢查可以很**細**（管到一個欄位、一個方法）；寫法也很自然，在宣告資料型別的地方順便宣告權限就好，不用寫一連串呼叫 OS 的程式；也不綁定某一個 OS 的保護機制。

**弱點**：它**靠軟體**。保護成不成立，要看編譯器有沒有寫對、執行環境有沒有漏洞、載入的程式檔有沒有被改過。有人跳過編譯器，直接改 bytecode 或機器碼，編譯器的檢查就等於沒做；kernel 加上硬體的保護，每一次存取都由硬體擋，比較難繞過。

#### 綜合考古題（105 Q4、107 Q4、102 Q5）

<div id="ex-105-q4"></div>

!!! example "105 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. **[Protection and Security: 15%]**

    (1) Please give three methods to implement a protection domain and explain when domain switching will occur in each method. (3%)

    (2) Please list the advantages of using language-based protection. (4%)

    (3) What is the difference between a computer virus and a computer worm? (4%)

    (4) In asymmetric encryption, how do you realize key distribution? (2%)

    (5) What is the difference between signature-based and anomaly detection? (2%)

    </div>

    **這題在問什麼**　保護與安全的五小題，各小題互不相關：

    - (1) 3 分：protection domain（保護網域）有哪三種實作方式，每一種什麼時候會切換 domain（domain switching）。
    - (2) 4 分：language-based protection（在程式語言這一層做保護）有哪些優點。
    - (3) 4 分：電腦病毒（virus）和蠕蟲（worm）差在哪裡。
    - (4) 2 分：非對稱式加密（asymmetric encryption）怎麼做到金鑰分配（key distribution）。
    - (5) 2 分：入侵偵測的 signature-based detection 和 anomaly detection 差在哪裡。

    **怎麼解**

    1. (1) domain 可以對應到使用者、process 或程序（procedure），切換的時機就是「換使用者」「換 process」「換程序」的那一刻（上面的表）。
    2. (2) 對比「保護全靠 OS kernel 檢查」：把保護需求寫在程式語言裡，有什麼好處。恐龍書列了四點。
    3. (3) 從兩個角度比：是不是獨立的程式、怎麼散播。
    4. (4) 非對稱式加密的公鑰本來就可以公開，難的是確認拿到的公鑰真的是對方的：寫數位憑證（digital certificate）。
    5. (5) 一個比對已知攻擊的特徵，一個找出跟平常不一樣的行為；各寫優缺點。

    **詳解**

    **(1)**

    | domain 對應到 | 能存取哪些物件 | 什麼時候切換 domain |
    |---|---|---|
    | 每個**使用者** | 看使用者是誰 | 換使用者時，通常是一個人登出、另一個人登入 |
    | 每個 **process** | 看是哪一個 process | 一個 process 送訊息給另一個 process，然後等它回應 |
    | 每個**程序**（procedure） | 程序裡定義的區域變數 | 呼叫另一個程序時 |

    **(2)** language-based protection 把保護需求寫在程式語言裡（例如 Java 的型別安全、`private` 這類存取修飾子），由編譯器和執行環境負責檢查。恐龍書列的優點：

    - 保護需求只要**宣告**就好，不用寫成一連串呼叫 OS 程序的程式。
    - 保護需求可以獨立於特定 OS 提供的保護機制來描述。
    - 強制執行的機制不用由子系統的設計者自己提供，交給編譯器和語言的執行環境。
    - 宣告式的寫法很自然，因為存取權限和程式語言裡「資料型別」（data type）的概念關係密切。

    **(3)**

    | | virus | worm |
    |---|---|---|
    | 是不是獨立的程式 | 不是，嵌在合法程式裡 | 是，自己就能執行 |
    | 怎麼散播 | 被感染的程式執行時，去感染其他程式；檔案被複製、寄出，才跟著到別台電腦 | 自己透過網路把自己複製到別台電腦，不用使用者幫忙 |
    | 主要的破壞 | 修改或破壞檔案、讓系統當機 | 大量複製自己，吃光系統和網路的資源 |

    **(4)** 公鑰本來就可以公開，私鑰自己留著，所以不用像對稱式加密那樣，祕密地把金鑰交給對方。真正的問題是：拿到的公鑰真的是對方的嗎？攻擊者可以把自己的公鑰冒充成對方的（man-in-the-middle）。解決方法是**數位憑證**（digital certificate）：可信任的憑證機構（certificate authority，CA）確認身分之後，用自己的私鑰簽署「這把公鑰屬於某某人」。CA 的公鑰事先內建在瀏覽器或作業系統裡，收到憑證的人用它驗證簽章，就能確定公鑰的主人。

    **(5)**

    - **signature-based detection**：比對已知攻擊的特徵（signature），例如某段病毒碼、某種封包樣式。誤報少，但**沒見過的新攻擊抓不到**。
    - **anomaly detection**：先學系統平常「正常」的樣子（例如某個 daemon 平常呼叫哪些 system call、使用者通常幾點登入），偏離太多就警告。能抓到**沒見過的攻擊**（zero-day attack），但正常的行為本來就會變，**誤報比較多**。

<div class="vq" data-qid="v-105-q4" markdown="1">

<div class="exq" markdown="1">

**變化題 105 Q4.** 同樣是 signature-based 和 anomaly detection，改算 anomaly detection 的誤報有多嚴重。

<div class="en-q" markdown="1">

A site produces 1,000,000 audit records per day, and 20 of them are actual intrusions. An anomaly-detection system detects 95% of the intrusions, and it also raises a false alarm on 0.1% of the normal records.

(a) About how many alarms does it raise per day?

(b) What fraction of the alarms are real intrusions?

(c) Why is this a more serious problem for anomaly detection than for signature-based detection?

</div>

</div>

??? quiz "看答案"
    **怎麼解**

    1. 真的警報 ＝ 入侵數 × 偵測率。
    2. 誤報 ＝ 正常記錄數 × 誤報率；正常的記錄有 999,980 筆，多得多。
    3. 真的比例 ＝ 真的警報 ÷ 全部警報。

    **詳解**

    **(a)** 真的警報 ${20\times0.95=19}$ 個，誤報 ${999980\times0.001\approx1000}$ 個，一天大約 **1019** 個警報。

    **(b)** ${19\div1019\approx1.9\%}$，大約 54 個警報裡才有 1 個是真的。

    **(c)** 正常的記錄遠遠多於入侵，誤報率就算只有 0.1%，誤報的數量也會把真的警報淹沒，管理者看久了就不理警報。anomaly detection 把「跟平常不一樣」都當成可疑，而正常的行為本來就會變，誤報率比較高；signature-based detection 只比對已知攻擊的特徵，誤報少，但抓不到沒見過的新攻擊。

    **答案**：(a) 約 1019 個；(b) 約 1.9%；(c) 正常記錄太多，誤報把真的警報淹沒，而 anomaly detection 的誤報率本來就比較高。

</div>

<div id="ex-107-q4"></div>

!!! example "107 Q4（15%）"
    <div class="en-q" markdown="1">

    4\. **[Protection and Security: 15%]**

    (1) What is the principle of least privilege? How does Sun Microsystems OS implement it? (4%)

    (2) Why language-based protection may not be secure? (3%)

    (3) How do polymorphic and tunneling viruses bypass the detection of antivirus software? (4%)

    (4) How does the digital-signature algorithm work? (2%)

    (5) How does DDoS work? (2%)

    </div>

    **這題在問什麼**　保護與安全的五小題，各小題互不相關：

    - (1) 4 分：principle of least privilege（最小權限原則）是什麼；Sun Microsystems 的作業系統（Solaris）怎麼實作它。
    - (2) 3 分：language-based protection 為什麼可能不安全。
    - (3) 4 分：polymorphic virus 和 tunneling virus 各怎麼躲過防毒軟體的偵測。
    - (4) 2 分：數位簽章演算法怎麼運作。
    - (5) 2 分：DDoS（distributed denial of service）怎麼運作。

    **怎麼解**

    1. (1) 先寫定義，再寫 Solaris 10 的 role-based access control（RBAC）：privilege、角色（role）、使用者三層（[113 Q8h](#ex-113-q8h)）。
    2. (2) 跟 [105 Q4](#ex-105-q4) 的 (2) 相反：那題問優點，這題問弱點。想想保護是誰在檢查：編譯器和執行環境，不是硬體。
    3. (3) 防毒軟體靠兩件事抓病毒：比對特徵碼、監看系統的操作。polymorphic 讓特徵碼對不上；tunneling 躲到防毒軟體監看的地方底下。
    4. (4) 跟 [101 Q5](#ex-101-q5) 的數位簽章一樣：私鑰簽、公鑰驗。
    5. (5) 拆字：distributed（很多台電腦一起）＋ denial of service（讓正常使用者用不了服務）。

    **詳解**

    **(1)** **principle of least privilege**：程式、使用者、甚至系統，只給剛好夠完成工作的權限（privilege）。出錯或被入侵時，能造成的損害就被限制在這些權限之內。Solaris 10 用 **role-based access control（RBAC）** 實作：

    - 把權限拆成一項一項的 **privilege**（執行某個 system call，或使用 system call 某個選項的權利），指定給 process，讓它只拿到工作需要的那幾項。
    - privilege 和程式也可以組成**角色**（role）。使用者被指派角色，需要時（例如輸入角色的密碼）才扮演那個角色，做特定的管理工作。
    - 這樣做管理工作不用整個變成 root：root「什麼都能做」的權限被拆開，只給需要的人需要的那幾項。

    **(2)** language-based protection 的檢查是編譯器產生、執行環境執行的，不是硬體強制的。它的安全取決於三件事：編譯器本身正確、保護執行碼所在記憶體區段的儲存管理機制、載入程式的檔案沒有被竄改。只要其中一個出問題，例如編譯器有漏洞，或程式碼根本沒經過可信任的編譯器（直接改 bytecode 或機器碼），檢查就被繞過了。相比之下，kernel 配合硬體（kernel mode、記憶體保護）做的保護比較難繞過。

    **(3)**

    - **polymorphic virus**：每次感染都改變自己的樣子（例如每次換一把金鑰把自己加密，解密的那一小段程式也跟著變形），病毒的功能不變，但病毒碼一直在變，防毒軟體比對特徵碼（signature）時對不上。
    - **tunneling virus**：把自己裝到比防毒軟體更底層的地方，例如中斷處理程式的串列（interrupt-handler chain）或裝置驅動程式。防毒軟體監看 system call 和中斷時，病毒已經在它的下面，從底下繞過（tunnel under）防毒軟體的監看。

    **(4)** 傳送方算訊息的雜湊 $H(m)$，用自己的**私鑰**簽成簽章，跟 $m$ 一起送；接收方用傳送方的**公鑰**驗證簽章和 $H(m)$ 對不對得上。只有傳送方有私鑰，所以能證明訊息沒被改過、是他送的，他事後也不能否認（完整的步驟在 [101 Q5](#ex-101-q5)）。

    **(5)** 攻擊者先入侵、控制大量的電腦（殭屍網路，botnet），再讓這些電腦**同時**對同一個目標送大量的要求（例如大量的連線要求或封包），耗光目標的頻寬、CPU 或連線數，正常使用者就用不了服務。流量來自四面八方，很多看起來也像正常的要求，很難只封鎖一個來源就擋掉，也很難分辨哪些是攻擊。

<div class="vq mcq" data-ans="1" data-qid="v-107-q4" markdown="1">

**變化題 107 Q4.** 同樣是病毒怎麼躲過防毒軟體，改問 tunneling virus 用的方法。另外 [6.6 考古變化 2](#q-u6-exam-2) 也改自這題。

<div class="en-q" markdown="1">

How does a tunneling virus avoid detection by antivirus software?

</div>

1. It installs itself below the antivirus software, for example in the interrupt-handler chain or in device drivers.
2. It changes its own code each time it infects a new program, so that its signature never matches.
3. It modifies the read system call so that infected files appear clean.
4. It compresses and obfuscates its code so that it is hard to analyze.

??? quiz "看答案"
    **怎麼解**　防毒軟體靠監看 system call 和中斷、比對特徵碼來抓病毒。tunneling 是「從底下鑽過去」。

    **詳解**　答案是 A。tunneling virus 把自己裝到比防毒軟體更底層的地方（中斷處理程式的串列、裝置驅動程式），防毒軟體監看 system call 和中斷時，病毒已經在它下面，看不到它在做什麼。B 是 polymorphic virus，C 是 stealth virus，D 是 armored virus。

    **答案**：A（裝到防毒軟體的下層）。

</div>

<div id="ex-102-q5"></div>

!!! example "102 Q5(1)(4)(5)(7)（8%）"
    <div class="en-q" markdown="1">

    5\. **True-false questions (total 14%; each subquestion deserves 2%):** Please mark either ‘O’ or ‘X’ to respectively answer “yes” or “no” for each subquestion. Notice that you will get **-2 point** for each wrong answer until no point can be deducted from this question.

    (1) The need-to-know principle dictates that programs, users, and even systems should be given just sufficient privileges to perform their tasks. This principle is very critical for system protection, which can prevent the mischievous, intentional violation of an access restriction by a user.

    <div class="dim" markdown="1">

    (2) A deadlock situation must arise if any of the following four conditions holds in a computer system: mutual exclusion, hold and wait, no preemption, and circular wait. Therefore, to vanquish the deadlock, we have to see what conditions cause that deadlock and then try to conquer each of them.

    (3) We can realize a dynamic relocation by using a relocation register in memory management. For example, suppose that the CPU asks a logical address of 123 and the relocation register has a value of 1877. Then, the physical address will be 2000.

    </div>

    (4) A trap door may be included in a compiler. Therefore, the compiler would generate the standard object code as well as a trap door. However, this activity can be still found by conducting a very careful search of the source code of the compiled program.

    (5) An attack that one participant in a communication pretends to be someone else is called the man-in-the-middle attack. Such an attack breaches the correctness of identification. A cracker can use this attack to gain access that he/she would not normally be allowed or escalate his/her privileges.

    <div class="dim" markdown="1">

    (6) RAID level 0+1 refers to a combination of RAID levels 0 and 1, where RAID 0 provides the performance, while RAID 1 supports the reliability. Generally speaking, this level provides better performance than RAID 5. It is common in environments where both performance and reliability are important.

    </div>

    (7) Location independence and location transparency are two related notions regarding name mappings in a distributed file system. A location-transparency naming scheme is a dynamic mapping, since it can map the same file name to different locations at two different times. Therefore, location transparency is a stronger property than location independence.

    </div>

    **這題在問什麼**　102 Q5 是 7 小題是非，每題 2 分、答錯倒扣 2 分（扣到這一題 0 分為止），各小題互不相關。這裡是保護、安全和分散式檔案系統的四小題；淡色的 (2) 在 [3.2](#ex-101-q2b)、(3) 在 [4.1](#ex-102-q5-3)、(6) 在 [5.2](#ex-102-q5-6)。

    - (1) 說：need-to-know 原則規定程式、使用者、甚至系統，只給剛好夠完成工作的權限（just sufficient privileges）；這個原則對系統保護很重要，可以防止使用者惡意、故意違反存取限制。
    - (4) 說：編譯器裡可以藏 trap door（後門），編譯器除了產生正常的目的碼（object code），也產生後門；不過仔細搜尋**被編譯的程式的原始碼**，還是找得到它。
    - (5) 說：通訊的一方假裝成別人（pretends to be someone else），這種攻擊叫 man-in-the-middle attack；它破壞身分識別的正確性，攻擊者可以藉此取得原本不允許的存取，或提升自己的權限。
    - (7) 說：location independence 和 location transparency 是分散式檔案系統裡，兩個跟「名稱怎麼對應到位置」有關的觀念；location transparency 的命名是動態對應（dynamic mapping），同一個檔名在兩個不同的時間，可以對應到不同的位置；所以 location transparency 是比 location independence 更強的性質（stronger property）。

    **怎麼解**　答錯倒扣，沒把握的寧可不答。這四小題的陷阱都是**名詞和定義被掉包**：每一小題先找出名詞和它後面的描述，再對照課本的定義。

    1. (1) 「只給剛好夠的 privilege」是哪個原則的定義？（[6.2](#u6-more) 開頭的表）
    2. (4) 後門藏在編譯器裡，被編譯的程式的原始碼裡會不會有它？
    3. (5) 「假裝成別人」叫什麼？man-in-the-middle 長什麼樣子？（上面攻擊手法的表）
    4. (7) 「檔案換了位置，名字不用改」是 independence 還是 transparency？兩個裡面哪一個比較強？（[6.3](#u6-dist) 分散式檔案系統的命名）

    **詳解**　四小題都是 **X**。

    - **(1) X**：名詞被掉包了。「程式、使用者、甚至系統只給剛好夠的權限」是 **principle of least privilege** 的定義。need-to-know 說的是 process 在任何時候，只能存取**目前**完成工作需要的**資源**（[115 Q1i](#ex-115-q1i)）。
    - **(4) X**：後門在**編譯器**裡，不在被編譯的程式裡。被編譯的程式的原始碼完全正常，後門是編譯器在產生目的碼時偷偷加進去的，所以搜尋程式的原始碼找不到；恐龍書說，只有**編譯器的原始碼**裡才看得到它，這種後門特別難發現。Ken Thompson 的〈Reflections on Trusting Trust〉就是這個例子。
    - **(5) X**：一方假裝成別人叫 **masquerading**（偽裝）。後半句「破壞身分識別的正確性、取得原本不允許的存取或提升權限」，也是恐龍書對 masquerading 的描述。man-in-the-middle 是攻擊者**夾在通訊的兩方中間**，對兩邊各假裝成另一方，可以讀取、修改雙方傳的資料。
    - **(7) X**：兩句都說反了。前一句：**location independence** 才是動態對應：檔案搬到別的位置，名字不用改，所以同一個名字在不同時間可以對應到不同位置；**location transparency** 只保證檔名看不出檔案存在哪裡，名字和位置的對應是固定的。後一句：比較強的是 **independence**，有 independence 一定有 transparency，反過來不一定。

<div class="vq mcq" data-ans="1" data-qid="v-102-q5" markdown="1">

**變化題 102 Q5.** 同樣是分散式檔案系統命名的是非題，改成判斷 location independence 的敘述。另外 [6.6 考古變化 5](#q-u6-exam-5) 也改自這題。

<div class="en-q" markdown="1">

True or false: In a location-independent naming scheme, the name of a file does not need to be changed when the file's physical storage location changes.

</div>

1. True (O)
2. False (X)

??? quiz "看答案"
    **怎麼解**　分清楚兩個名詞：location transparency 是「從檔名看不出存在哪裡」；location independence 是「檔案搬家，名字不用改」。

    **詳解**　答案是 **O**，這就是 location independence 的定義：名字和位置的對應是動態的，同一個名字在不同時間可以對應到不同的位置，所以檔案可以搬家、名字不變。location transparency 只保證從名字看不出位置，名字和位置的對應是固定的。independence 比較強：有 independence 一定有 transparency，反過來不一定。

    **答案**：O（True）。

</div>

### 6.3 分散式系統與網路：CSMA/CD、token passing、事件的先後 {#u6-dist}

101 年（區域網路怎麼避免碰撞，10%，[101 Q6](#ex-101-q6)）、102 年（分散式系統的事件順序，10%，[102 Q8](#ex-102-q8)）、104 年（分散式檔案系統的名詞，1%，[104 Q6(3)](#ex-104-q6-3)）考過。另外 102 年的分散式檔案系統命名在 [6.2](#ex-102-q5)，atomic transaction、two-phase locking 在 [2.2](#u2-more)，分散式檔案系統的 cache 在 [6.1](#ex-112-q8c)。

#### 區域網路裡，兩台電腦同時傳資料怎麼辦（101 Q6）

同一條線上的電腦同時送資料，訊號會疊在一起變成雜訊，叫**碰撞**（collision）。兩種做法：

**CSMA/CD**（carrier sense multiple access with collision detection，乙太網路用的）：

1. **先聽**（carrier sense）：線上有人在傳就等，沒人才傳。
2. **邊傳邊聽**（collision detection）：兩台剛好同時開始傳，會偵測到訊號跟自己送的不一樣。
3. **碰撞了就停**：送出 jam 訊號讓大家知道，然後**各自等一段隨機的時間**再重來。連續碰撞 k 次，就從 0 到 $2^k-1$ 個時槽裡隨機挑一個等（binary exponential backoff），越撞等越久，避免一直撞在一起。

<div class="mcq" data-qid="u6-dist-1" data-ans="2" markdown="1">

**觀念題 16.** CSMA/CD 偵測到碰撞之後，為什麼要等一段**隨機**的時間再重傳？

1. 讓線路冷卻
2. 如果兩台等一樣久，重傳時會再撞一次
3. 讓 token 先傳一圈
4. 讓接收端有時間檢查錯誤

??? quiz "看解析"
    **B**。兩台同時撞到、又等一樣久，就會同時重傳、再撞一次。隨機等，兩台錯開的機會很大；連續撞越多次，隨機的範圍越大（$0$ 到 $2^k-1$ 個時槽）。

</div>

**token passing**（token ring）：

1. 一個特殊的訊息 **token** 在環上一台傳一台。
2. **拿到 token 的才可以傳資料**；傳完（或拿太久）就把 token 交給下一台。
3. 同一時間只有一台能傳，**不會碰撞**。token 弄丟了要重新產生（選一台負責）。

| | CSMA/CD | token passing |
|---|---|---|
| 會不會碰撞 | 會，撞了再重傳 | 不會 |
| 人少（負載輕） | 好：想傳就傳，幾乎不用等 | 要等 token 繞過來 |
| 人多（負載重） | 差：碰撞一直發生，有效流量下降 | 好：大家輪流，最多等一圈 |
| 等多久有上限嗎 | 沒有（運氣差會一直撞） | 有，適合要保證延遲的系統 |

<div class="mcq" data-qid="u6-dist-3" data-ans="1" markdown="1">

**觀念題 17.** token passing 比 CSMA/CD 好的地方是？

1. 負載很重時效率高，而且等待時間有上限
2. 負載很輕時延遲比較低
3. token 不會弄丟
4. 不需要任何控制訊息

??? quiz "看解析"
    **A**。大家輪流拿 token，最多等一圈，不會碰撞。B 剛好相反，負載輕時還是要等 token 繞過來；C、D 錯，token 會弄丟、要有重新產生 token 的機制，token 本身就是控制訊息。

</div>

<div id="ex-101-q6"></div>

!!! example "101 Q6（10%）"
    <div class="en-q" markdown="1">

    6\. (10%) In a local-area network, sites may want to transmit data over a link simultaneously. If nothing is done, this will cause serious collision. CSMA/CD and token passing are two popular techniques developed to avoid the aforementioned collision. Please explain how CSMA/CD and token passing operate.

    </div>

    **這題在問什麼**　區域網路（local-area network）裡，好幾台電腦（site）可能同時在同一條線路上傳資料，不處理的話會嚴重碰撞（collision）。CSMA/CD 和 token passing 是兩種用來避免這種碰撞的常用技術，要說明它們各自**怎麼運作**（how ... operate）。10 分，兩種各佔一半。

    **怎麼解**　兩種想法剛好相反：

    1. CSMA/CD：大家想傳就傳，但要先聽、邊傳邊聽，撞了再處理。照名字拆成 carrier sense、multiple access、collision detection 三段寫，再寫撞了之後怎麼等。
    2. token passing：輪流，拿到 token 的才可以傳，所以根本不會撞。寫 token 怎麼傳、拿到之後做什麼、token 弄丟了怎麼辦。
    3. 最後補一句兩者各適合什麼情況（上面的比較表）。

    **詳解**

    **CSMA/CD**（carrier sense multiple access with collision detection）：

    1. **carrier sense**：要傳之前先聽線路，有人在傳就等，線路空了才傳。
    2. **multiple access**：很多台電腦共用同一條線路，每一台都用這個方法搶著傳。
    3. **collision detection**：兩台可能剛好同時聽到線路空著、同時開始傳，所以傳的時候要繼續聽；發現線上的訊號跟自己送的不一樣，就是碰撞了，立刻停止傳送，並送出 jam 訊號讓所有人知道。
    4. 碰撞之後，各自等一段**隨機**的時間再重傳。連續碰撞 $k$ 次，就從 $0$ 到 $2^k-1$ 個時槽裡隨機挑一個等（binary exponential backoff），越撞等越久，兩台再撞在一起的機會越來越小。

    **token passing**：

    1. 一個特別的訊息 **token** 在網路上依序傳遞，通常是環狀的網路，一台傳給下一台。
    2. 想傳資料的電腦要等 token 傳到自己手上，拿到了才可以傳；傳完（或拿的時間到了）就把 token 交給下一台。
    3. 同一時間只有拿著 token 的那一台能傳，所以**不會碰撞**。
    4. token 可能弄丟（例如拿著 token 的電腦當機），系統要能偵測到，再選出一台電腦重新產生 token。

    **比較**：負載輕時 CSMA/CD 比較好，想傳就傳，幾乎不用等；負載重時碰撞一直發生，效率變差。token passing 負載重時也有效率，而且等待時間有上限（最多等 token 繞一圈），適合需要保證延遲的系統。

<div class="vq" data-qid="v-101-q6" markdown="1">

<div class="exq" markdown="1">

**變化題 101 Q6.** 同樣是 token passing，改算拿到 token 最久要等多久。另外 [6.6 考古變化 4](#q-u6-exam-4) 也改自這題。

<div class="en-q" markdown="1">

A token-ring network has 10 stations. Passing the token from one station to the next takes 1 ms, and a station holding the token may transmit for at most 4 ms before passing it on.

(a) After a station releases the token, what is the longest time before it gets the token again?

(b) What is that time if no other station has anything to send?

(c) Why can CSMA/CD not give such a bound?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　token 要繞一圈回來：每一站傳給下一站都要 1 ms，其他每一站最多再拿著 token 傳 4 ms。

    **詳解**

    **(a)** 繞一圈要傳 10 次 token，共 10 ms；其他 9 站各傳 4 ms，共 36 ms。最久 ${10+36=46}$ ms。

    **(b)** 沒人要傳，token 直接繞一圈：**10 ms**。

    **(c)** CSMA/CD 想傳就傳，碰撞之後隨機等一段時間重傳，運氣不好可以一直碰撞，等待時間沒有上限。token passing 輪流傳，最久等 token 繞一圈，所以適合需要保證延遲的系統；代價是負載輕時，也要等 token 轉過來才能傳。

    **答案**：(a) 46 ms；(b) 10 ms；(c) CSMA/CD 碰撞後隨機重傳，等待時間沒有上限。

</div>

#### 分散式系統裡，為什麼很難知道誰先發生（102 Q8(1)）

分散式系統的電腦**沒有共用的時鐘、也沒有共用的記憶體**，只能傳訊息。每台電腦的時鐘快慢不一樣（會漂移），訊息在網路上要花多久也不固定。所以 A 機器記錄 10:00:01、B 機器記錄 10:00:02，**不能保證 A 的事件真的比較早**。

#### happened-before（→）：只用能確定的事排順序（102 Q8(2)）

Lamport 定義的 happened-before 關係，A → B 讀作「A 在 B 之前發生」：

1. **同一個 process 裡**：A 比 B 先執行，就 A → B。
2. **傳訊息**：A 是某個 process 送出一個訊息，B 是另一個 process 收到同一個訊息，就 A → B（先送才能收）。
3. **遞移**：A → B 而且 B → C，就 A → C。

A → B 和 B → A **都不成立**的兩個事件叫**同時發生**（concurrent），誰先誰後都無所謂，它們不可能互相影響。

<div class="mcq" data-qid="u6-dist-2" data-ans="4" markdown="1">

**觀念題 18.** P1 送一個訊息給 P2（P1 的事件 s、P2 的事件 r）。P1 在 s 之前有事件 a，P2 在 r 之前有事件 b。下面哪一對是同時發生（concurrent）？

1. a 和 s
2. s 和 r
3. a 和 r
4. a 和 b

??? quiz "看解析"
    **D**。a → s（同一個 process）、s → r（傳訊息）、所以 a → r（遞移）。b 在 r 之前、跟 P1 的事件沒有任何訊息連起來，a 和 b 誰也推不出誰先，是同時發生。

</div>

#### Lamport 邏輯時鐘：幫每個事件編號

每個 process 有一個計數器 LC：

- 每發生一個事件，LC 加 1，這個數字就是事件的時間戳記。
- 送訊息時，把自己的時間戳記附在訊息上。
- 收到訊息時，$\text{LC}=\max(\text{LC},\text{訊息的戳記})+1$，保證收的事件一定比送的晚。

**例子**：P1 依序有 a、b（送訊息給 P2）、c；P2 有 d（收到 P1 的訊息）、e（送訊息給 P3）；P3 有 f、g（收到 P2 的訊息）。

| 事件 | process | 時間戳記 | 說明 |
|---|---|---|---|
| a | P1 | 1 | P1 的第一個事件 |
| b | P1 | 2 | 送訊息，戳記 2 附在訊息上 |
| c | P1 | 3 | |
| d | P2 | 3 | 收訊息：$\max(0,2)+1$ |
| e | P2 | 4 | 送訊息，附上 4 |
| f | P3 | 1 | P3 的第一個事件 |
| g | P3 | 5 | 收訊息：$\max(1,4)+1$ |

<figure class="fig">
<svg viewBox="0 0 360 206" role="img" aria-label="三條橫線是 P1、P2、P3 的時間軸，往右是時間。P1 有 a、b、c，b 送訊息給 P2 的 d；P2 有 d、e，e 送訊息給 P3 的 g；P3 有 f、g。時間戳記：a 1、b 2、c 3、d 3、e 4、f 1、g 5。">
<text x="18" y="44" text-anchor="middle" dominant-baseline="central" class="sm mono">P1</text>
<line class="arw" x1="38" y1="44" x2="338.0" y2="44.0"/>
<polygon class="ah" points="346.0,44.0 338.0,48.5 338.0,39.5"/>
<text x="18" y="104" text-anchor="middle" dominant-baseline="central" class="sm mono">P2</text>
<line class="arw" x1="38" y1="104" x2="338.0" y2="104.0"/>
<polygon class="ah" points="346.0,104.0 338.0,108.5 338.0,99.5"/>
<text x="18" y="164" text-anchor="middle" dominant-baseline="central" class="sm mono">P3</text>
<line class="arw" x1="38" y1="164" x2="338.0" y2="164.0"/>
<polygon class="ah" points="346.0,164.0 338.0,168.5 338.0,159.5"/>
<line class="arw-a" x1="134.44" y1="48.036" x2="185.6" y2="94.6"/>
<polygon class="ah-a" points="191.6,100.0 182.6,97.9 188.7,91.3"/>
<line class="arw-a" x1="266.094" y1="108.386" x2="308.4" y2="153.8"/>
<polygon class="ah-a" points="313.9,159.6 305.2,156.8 311.7,150.7"/>
<circle class="ah" cx="70" cy="44" r="5"/>
<text x="70" y="30" text-anchor="middle" dominant-baseline="central" class="sm mono">a : 1</text>
<circle class="ah" cx="130" cy="44" r="5"/>
<text x="130" y="30" text-anchor="middle" dominant-baseline="central" class="sm mono">b : 2</text>
<circle class="ah" cx="250" cy="44" r="5"/>
<text x="250" y="30" text-anchor="middle" dominant-baseline="central" class="sm mono">c : 3</text>
<circle class="ah" cx="196" cy="104" r="5"/>
<text x="196" y="122" text-anchor="middle" dominant-baseline="central" class="sm mono">d : 3</text>
<circle class="ah" cx="262" cy="104" r="5"/>
<text x="262" y="90" text-anchor="middle" dominant-baseline="central" class="sm mono">e : 4</text>
<circle class="ah" cx="92" cy="164" r="5"/>
<text x="92" y="150" text-anchor="middle" dominant-baseline="central" class="sm mono">f : 1</text>
<circle class="ah" cx="318" cy="164" r="5"/>
<text x="318" y="182" text-anchor="middle" dominant-baseline="central" class="sm mono">g : 5</text>
<text x="178" y="198" text-anchor="middle" dominant-baseline="central" class="sm ta">收訊息：max(自己的, 訊息的) ＋ 1</text>
</svg>
<figcaption>畫成時空圖：每條橫線是一個 process，斜的箭頭是訊息；沿著箭頭和橫線走得到的，才有先後關係</figcaption>
</figure>

**保證**：A → B 就一定 LC(A) < LC(B)。反過來不一定：c（3）和 f（1）是同時發生的，數字大小沒有意義。要排出全部事件的順序（total order），戳記一樣時用 process 編號決定。

<div data-qid="u6-dist-4" markdown="1">

**觀念題 19.** P1 的事件依序是 x、y（送訊息 m 給 P2）；P2 的事件依序是 u、v、w（w 收到 m）。用 Lamport 邏輯時鐘標出每個事件的時間戳記。

??? quiz "看參考答案"
    | 事件 | 時間戳記 | 說明 |
    |---|---|---|
    | x | 1 | P1 第一個事件 |
    | y | 2 | 送 m，附上 2 |
    | u | 1 | P2 第一個事件 |
    | v | 2 | |
    | w | 3 | 收 m：$\max(2,2)+1=3$ |

    w 的戳記 3 比 y 的 2 大，符合「送一定比收早」。u、v 和 x、y 之間沒有訊息連接，是同時發生的。

</div>

#### 考古題：事件的先後（102 Q8）

<div id="ex-102-q8"></div>

!!! example "102 Q8（10%）"
    <div class="en-q" markdown="1">

    8\. **Distributed synchronization (total 10%):**

    (1) In a distributed system, deciding the event ordering is usually difficult. Why? (2%)

    (2) Let A, B, C be events and ‘→’ denote the happen-before relation between two events. Please explain the three principles of the happen-before relation in a distributed system using the above notations. (6%)

    (3) What is an atomic transaction? (2%)

    </div>

    **這題在問什麼**　分散式同步的三小題：

    - (1) 2 分：分散式系統裡，為什麼通常很難決定事件的先後順序（event ordering）。
    - (2) 6 分：A、B、C 是事件，→ 表示 happen-before 關係（A → B 讀作「A 在 B 之前發生」）。用這些符號說明 happen-before 的三條規則（three principles）。
    - (3) 2 分：什麼是 atomic transaction。

    **怎麼解**

    1. (1) 先想單機為什麼不難：大家看同一個時鐘、共用記憶體。分散式系統這兩樣都沒有，網路延遲又不固定。
    2. (2) 三條規則：同一個 process 裡、傳訊息、遞移。題目要求用上面的符號，每一條都用 A、B、C 和 → 寫出條件和結論。這小題 6 分，佔最多。
    3. (3) 寫定義（全部做完或全部不做），再舉轉帳的例子。

    **詳解**

    **(1)** 分散式系統的電腦**沒有共用的時鐘**，也**沒有共用的記憶體**，只能靠傳訊息溝通。各台電腦的時鐘有誤差、快慢不一樣，訊息在網路上要花多久也不固定，所以不能直接拿各台記錄的時間比先後：A 機器記錄 10:00:01、B 機器記錄 10:00:02，不代表 A 的事件真的比較早。

    **(2)**

    1. 若 A 和 B 是**同一個 process** 的事件，而且 A 比 B 先執行，則 A → B。
    2. 若 A 是某個 process **送出**一個訊息的事件，B 是另一個 process **收到**這個訊息的事件，則 A → B（一定先送出，才收得到）。
    3. **遞移**：若 A → B 而且 B → C，則 A → C。

    沒有事件會在自己之前發生，所以 A → A 永遠不成立。A → B 和 B → A 都不成立的兩個事件叫 **concurrent**（同時發生）：它們不可能互相影響，誰先誰後都可以。

    **(3)** **atomic transaction** 是一組讀寫操作，執行起來像一個不可分割的單位：要嘛**全部完成**（commit），要嘛**全部不做**（abort，所有改過的資料都回到交易開始前的樣子），不會只做一半。例如轉帳：從 A 帳戶扣款、存進 B 帳戶這兩步一定要一起成功；做到一半當機，就要把已經扣掉的款恢復。系統用 log 記下每一筆改動的舊值和新值，才能做到這件事（[2.2](#u2-more)）。

<div class="vq" data-qid="v-102-q8" markdown="1">

<div class="exq" markdown="1">

**變化題 102 Q8.** 同樣是 atomic transaction，改成用 log 實際回復一次當機。另外 [6.6 考古變化 3](#q-u6-exam-3) 也改自這題。

<div class="en-q" markdown="1">

A transaction T transfers 100 from account A (balance 1000) to account B (balance 500). Before each write, the system appends a log record of the form `<T, X, old value, new value>` to stable storage. The log contains:

```
<T starts>
<T, A, 1000, 900>
<T, B, 500, 600>
```

(a) The system crashes at this point, before `<T commits>` is written. What values must A and B have after recovery, and how are they obtained from the log?

(b) If the crash happens after `<T commits>` has been written, but before the new values of A and B have reached the disk, what values must A and B have after recovery?

</div>

</div>

??? quiz "看答案"
    **怎麼解**　atomic 就是「全部做完或全部不做」。看 log 裡有沒有 `<T commits>`：沒有，就把 T 做過的寫入全部還原（undo，用舊值）；有，就保證全部生效（redo，用新值）。

    **詳解**

    **(a)** 沒有 `<T commits>`，T 沒做完，要**全部不做**：照 log 由後往前，用舊值還原，B ＝ 500、A ＝ 1000（undo）。轉帳像從來沒發生過，總額還是 1500。

    **(b)** 有 `<T commits>`，T 算做完了，要**全部生效**：照 log 由前往後，用新值重做，A ＝ 900、B ＝ 600（redo）。就算新值在當機前還沒寫到磁碟，log 裡有記錄，也能補回來。

    所以 log 一定要在改資料**之前**先寫到 stable storage（write-ahead logging），不然當機時就不知道要還原或重做什麼。

    **答案**：(a) undo，A ＝ 1000、B ＝ 500；(b) redo，A ＝ 900、B ＝ 600。

</div>

#### 分散式檔案系統的名詞（104 Q6(3)、102 Q5(7)）

**分散式檔案系統**（distributed file system，DFS）：檔案實際上放在網路上好幾台伺服器裡，使用者卻像在用自己電腦上的檔案一樣，給一個檔名就能打開。所以系統要維護一張「**名稱 → 位置**」的對照表（name mapping）：使用者給檔名，系統查出它在哪一台機器、哪個位置。

**component unit**：如果每個檔案都在對照表裡記一筆，表會非常大。所以把一群**一定放在同一台機器上**的檔案綁成一個單位，對照表只要記「這個單位在哪台機器」。可以這樣整組記錄、整組搬動的**最小的一組檔案**，就叫 component unit。例如 AFS 的 component unit 是 volume，通常是一個使用者的所有檔案。

<figure class="fig">
<svg viewBox="0 0 360 246" role="img" aria-label="分散式檔案系統的命名。不透明：名字 A:/proj/a.txt 寫出機器 A。location transparency：名字 /proj/a.txt 看不出位置，對到 A 是固定的。location independence：檔案從 A 搬到 B，同一個名字 /proj/a.txt 改對到 B。">
<text x="8" y="10" text-anchor="start" dominant-baseline="central" class="sm tt">不透明：名字寫出機器</text>
<rect class="box" x="8" y="22" width="128" height="26" rx="6"/>
<text x="72" y="35" text-anchor="middle" dominant-baseline="central" class="sm mono">A:/proj/a.txt</text>
<line class="arw" x1="136" y1="35" x2="210" y2="35"/>
<polygon class="ah" points="219,35 210,40 210,30.1"/>
<rect class="box" x="220" y="22" width="76" height="26" rx="6"/>
<text x="258" y="35" text-anchor="middle" dominant-baseline="central" class="sm">伺服器 A</text>
<text x="8" y="72" text-anchor="start" dominant-baseline="central" class="sm">location transparency：看不出在哪</text>
<rect class="fb" x="8" y="84" width="128" height="26" rx="6"/>
<text x="72" y="97" text-anchor="middle" dominant-baseline="central" class="sm mono">/proj/a.txt</text>
<line class="arw-b" x1="136" y1="97" x2="210" y2="97"/>
<polygon class="ah-b" points="219,97 210,102 210,92"/>
<rect class="box" x="220" y="84" width="76" height="26" rx="6"/>
<text x="258" y="97" text-anchor="middle" dominant-baseline="central" class="sm">伺服器 A</text>
<text x="178" y="124" text-anchor="middle" dominant-baseline="central" class="sm">對應寫死，檔案搬走就對不到</text>
<text x="8" y="152" text-anchor="start" dominant-baseline="central" class="sm">location independence：搬了名字照用</text>
<rect class="fb" x="8" y="180" width="128" height="26" rx="6"/>
<text x="72" y="193" text-anchor="middle" dominant-baseline="central" class="sm mono">/proj/a.txt</text>
<rect class="dash" x="220" y="164" width="76" height="26" rx="6"/>
<text x="258" y="177" text-anchor="middle" dominant-baseline="central" class="sm">伺服器 A</text>
<rect class="fc" x="220" y="210" width="76" height="26" rx="6"/>
<text x="258" y="223" text-anchor="middle" dominant-baseline="central" class="sm">伺服器 B</text>
<polygon class="ah-b" points="219,177 210.7,183.1 209.4,173.3"/>
<path class="db" d="M136,188 L210.1,178.2"/>
<polygon class="ah-b" points="219,223 209,225.1 211.8,215.7"/>
<path class="lb" d="M136,198 L210.4,220.4"/>
<text x="166" y="172" text-anchor="middle" dominant-baseline="central" class="sm">以前</text>
<text x="166" y="226" text-anchor="middle" dominant-baseline="central" class="sm tb">現在</text>
<line class="arw-c" x1="320" y1="190" x2="320" y2="202"/>
<polygon class="ah-c" points="320,209 316.1,202 323.9,202"/>
<text x="326" y="199" text-anchor="start" dominant-baseline="central" class="sm tc">搬家</text>
</svg>
<figcaption>不透明的名字直接寫出機器；location transparency 的名字看不出位置，但對應是固定的；location independence 的對應可以改，檔案搬到 B 之後，同一個名字自動對到 B。</figcaption>
</figure>

對照表怎麼設計，有兩個常被拿來比較的性質：

- **location transparency**（位置透明）：檔名裡**看不出**檔案放在哪一台機器。`/proj/a.txt` 是透明的；`A:/proj/a.txt` 把機器名稱寫在檔名裡，就不透明。
- **location independence**（位置獨立）：檔案**搬到別台機器**，檔名**不用改**。這要求對照表能隨時改：同一個名字，以前對到 A，搬家之後改對到 B（動態對應，dynamic mapping）。

有 independence 一定有 transparency：名字和位置無關，當然也看不出位置。反過來不一定：名字看不出位置，但對照表可能是寫死的，檔案一搬就對不到了。所以 independence 是比較強的性質。

<div id="ex-104-q6-3"></div>

!!! example "104 Q6(3)（1%）"
    <div class="en-q" markdown="1">

    6\. **[File System and Disk: 10%]**

    <div class="dim" markdown="1">

    (1) Except for single-level and two-level directories, what are the three popular schemes to define the logical structure of directories? (3%)

    (2) Suppose that the range of a disk's cylinders is [1, 200] and the disk head currently stops at cylinder 55. Let the disk queue contain the requests of blocks on cylinders {99, 187, 39, 124, 14, 131, 65, 70}. Please show how the disk head moves in the SSTF, SCAN, C-SCAN, and C-LOOK disk scheduling schemes. (6%)

    </div>

    (3) What is a component unit of the distributed file system? (1%)

    </div>

    **這題在問什麼**　分散式檔案系統（distributed file system）裡的 component unit 是什麼，1 分。淡色的 (1) 問目錄結構，在 [5.5](#ex-104-q6-1)；(2) 問磁碟排程，在 [5.4](#ex-104-q6-2)。

    **怎麼解**　1 分的名詞解釋，一兩句寫出定義就好。關鍵字：最小的一組檔案（smallest set of files）、放在單一台機器上、跟其他 unit 互相獨立。

    **詳解**　**component unit** 是可以存放在**單一台機器**上、跟其他 unit 互相獨立的**最小的一組檔案**。同一個 component unit 裡的檔案一定放在同一個地方，所以系統記錄「名稱對應到哪台機器」時，可以一個 unit 記一筆，不用一個檔案記一筆。例如 AFS 的 component unit 是 volume，通常是一個使用者的檔案。

<div class="vq mcq" data-ans="3" data-qid="v-104-q6-3" markdown="1">

**變化題 104 Q6(3).** 同樣是分散式檔案系統的 component unit，改問以它為單位記錄位置有什麼好處。

<div class="en-q" markdown="1">

In a distributed file system, the mapping from file names to locations is kept per component unit instead of per file. What is the main benefit?

</div>

1. The files of one component unit can be spread over many machines.
2. All files in a component unit are encrypted automatically.
3. The location table becomes much smaller, because one entry covers a whole set of files stored together.
4. Clients no longer need to cache any files.

??? quiz "看答案"
    **怎麼解**　component unit 是放在同一台機器上、跟其他 unit 互相獨立的最小一組檔案。想想「一組檔案一定放在一起」對記錄位置有什麼幫助。

    **詳解**　答案是 C。同一個 component unit 的檔案一定放在同一台機器，所以只要記「這個 unit 在哪台機器」，一筆就涵蓋整組檔案，表比一個檔案一筆小得多，也比較好維護。A 說反了：同一個 unit 的檔案一定放在一起。B、D 跟 component unit 無關。AFS 的 component unit 叫 volume，通常是一個使用者的所有檔案。

    **答案**：C（位置表小很多）。

</div>

這兩個名詞在 [102 Q5(7)](#ex-102-q5) 的是非題考過。

<div class="mcq" data-ans="2" data-qid="u6-dist-loc" markdown="1">

**觀念題 20.** 分散式檔案系統把一個檔案從伺服器 A 搬到伺服器 B，使用者還是用同一個檔名就能打開它。這個性質叫什麼？

1. location transparency
2. location independence
3. replication
4. caching

??? quiz "看解析"
    **B**。「搬了位置、名字不用改」就是 independence。transparency 只保證名字看不出在哪裡，不保證搬家之後名字還能用。

</div>

### 6.4 練習：簡單觀念題 {#u6-concept}

一兩句話就能回答的題目，確認名詞和觀念有沒有記對。題目照主題分組；選擇題按下選項就會對答案，問答題先寫在手寫板或紙上，再打開參考答案。

#### 安全目標與保護

<div class="mcq" data-qid="u6-concept-1" data-ans="2" markdown="1">

**簡單 1.** 選課系統被大量假請求灌爆，正常的學生都連不上。破壞的是 CIA 的哪一項？

1. confidentiality
2. availability
3. integrity
4. 都沒有

??? quiz "看解析"
    **B**。資料沒被偷看也沒被改，但合法的使用者用不了服務，這是 availability。這種攻擊叫 DoS（denial of service）。

</div>

<div class="mcq" data-ans="2" data-qid="u6-bank-s1" markdown="1">

**簡單 2.** protection 和 security 差在哪？

1. 兩個是同一件事
2. protection 管系統內部「誰可以存取什麼」；security 防外部的攻擊，還要靠認證確認使用者是誰
3. protection 防病毒，security 管檔案權限
4. security 只跟網路有關

??? quiz "看解析"
    **B**。protection 是內部的機制（存取矩陣、ACL）；security 防的是外面來的威脅。protection 要有效，前提是系統認得出使用者是誰，所以 security 需要 protection 加上認證。

</div>

<div class="mcq" data-qid="u6-concept-2" data-ans="4" markdown="1">

**簡單 3.** 把存取矩陣「照欄存」，每個物件記錄誰能用它、能做什麼，這叫什麼？

1. capability list
2. protection domain
3. role
4. access control list

??? quiz "看解析"
    **D**。一欄就是一個物件，記在物件旁邊就是 ACL。照列存（跟著使用者）才是 capability list。

</div>

<div class="mcq" data-qid="u6-concept-3" data-ans="1" markdown="1">

**簡單 4.** 想知道「Alice 能存取哪些東西」，哪一種存法最快？

1. capability list
2. ACL
3. 兩種一樣快
4. 兩種都查不到

??? quiz "看解析"
    **A**。Alice 的那一列就是她的 capability list。用 ACL 的話，要把每個物件的名單都翻一遍。

</div>

#### 認證與攻擊

<div class="mcq" data-qid="u6-concept-4" data-ans="3" markdown="1">

**簡單 5.** 數位簽章能做到、MAC 做不到的是？

1. 檢查訊息有沒有被改（integrity）
2. 讓別人看不到訊息內容（confidentiality）
3. 送的人事後不能否認（nonrepudiation）
4. 讓服務不會中斷（availability）

??? quiz "看解析"
    **C**。MAC 的金鑰雙方都有，收的人自己也算得出同一個 MAC，所以無法證明是誰送的。簽章只有持有私鑰的人做得出來。A 兩個都做得到；B 要靠加密，兩個都不是在做這件事。

</div>

<div class="mcq" data-ans="2" data-qid="u6-bank-s2" markdown="1">

**簡單 6.** 下面哪一個是 worm 的特徵，而不是 virus 的？

1. 附在別的程式上
2. 自己透過網路複製散播，不需要寄生在其他程式裡
3. 只在特定日期發作
4. 偽裝成有用的程式

??? quiz "看解析"
    **B**。A 是 virus，C 是 logic bomb，D 是 trojan horse（[6.0](#u6-0) 的表）。

</div>

<div class="mcq" data-ans="2" data-qid="u6-bank-s6" markdown="1">

**簡單 7.** 程式設計者在登入程式裡偷偷留下：輸入某個特定的帳號就不用密碼。這叫什麼？

1. trojan horse
2. trap door
3. logic bomb
4. replay attack

??? quiz "看解析"
    **B**。trap door（後門）是設計者故意留的祕密入口。102 Q5(4) 考過更狡猾的版本：後門藏在**編譯器**裡，看被編譯程式的原始碼找不到（[6.2](#ex-102-q5)）。

</div>

<div class="mcq" data-ans="3" data-qid="u6-bank-s7" markdown="1">

**簡單 8.** 攻擊者夾在 A 和 B 中間，對 A 假裝成 B、對 B 假裝成 A，可以偷看、修改兩人之間傳的資料。這叫什麼？

1. masquerading
2. replay attack
3. man-in-the-middle
4. DDoS

??? quiz "看解析"
    **C**。masquerading 只是「假裝成別人」；man-in-the-middle 是夾在兩方中間、同時騙兩邊。102 Q5(5) 的是非題就是把這兩個說反了。

</div>

#### 分散式系統

<div class="mcq" data-qid="u6-concept-5" data-ans="2" markdown="1">

**簡單 9.** Lamport 時鐘：P2 的計數器現在是 3，收到一個戳記是 7 的訊息。收訊息這個事件的戳記是？

1. 4
2. 8
3. 7
4. 10

??? quiz "看解析"
    **B**。$\max(3,7)+1=8$，保證收的事件比送的事件（7）晚。A 是忘了跟訊息的戳記比。

</div>

<div class="mcq" data-ans="2" data-qid="u6-bank-s8" markdown="1">

**簡單 10.** CSMA/CD 中，同一筆資料已經連續碰撞 3 次。下一次要從幾個時槽裡隨機挑一個來等？

1. 0 到 3
2. 0 到 7
3. 0 到 2
4. 固定等 3 個

??? quiz "看解析"
    **B**。binary exponential backoff：第 $k$ 次碰撞後，從 $0$ 到 $2^k-1$ 裡挑。$k=3$ 時是 0 到 7，兩台挑到同一個數的機率剩 $\frac18$（[6.6](#u6-exam) 考古變化 4）。

</div>

### 6.5 練習：基礎題 {#u6-drill}

要動手查存取矩陣、標 Lamport 時間、跑 timestamp-ordering protocol，但每題只用到一個觀念。先自己寫，再打開對答案。

#### 存取矩陣

<div data-qid="u6-concept-7" markdown="1">

**基礎 1.** Alice 對 file1 可以 read、write；Bob 對 file1 只能 read、對 file2 可以 read、write；Alice 對 file2 沒有權限。寫出 file1 的 ACL 和 Bob 的 capability list。如果要撤銷所有人對 file2 的存取，哪一種存法比較方便？

??? quiz "看參考答案"
    - **file1 的 ACL**：Alice：read、write；Bob：read。
    - **Bob 的 capability list**：file1：read；file2：read、write。
    - **撤銷 file2：ACL 比較方便**。所有權限都記在 file2 自己的名單上，清掉這一份就好；用 capability 的話，要找出每個使用者（或已經發出去的 capability）裡有 file2 的那一項，一個一個刪。

</div>

<div data-qid="u6-bank-b1" markdown="1">

**基礎 2.** 存取矩陣把 domain 也當成物件：D1 對 F1 可以 read，對 D2 有 switch 權限；D2 對 F2 可以 read、write，對印表機可以 print；D3 對 F1 可以 read、write。(a) 在 D1 執行的 process 能不能印東西？(b) 能不能寫 F1？

??? quiz "看完整解答"
    - **(a) 可以，但要先切換**：D1 本身沒有 print，但 D1 對 D2 有 switch，切換到 D2 之後就能 print。
    - **(b) 不能**：能寫 F1 的只有 D3。D1 只能切換到 D2，D2 也沒有切換到 D3 的權限，所以怎麼換都到不了 D3。
    - **重點**：判斷「做不做得到」時，除了這個 domain 本身的權限，還要看它能 switch 到哪些 domain，一路追下去（[6.2](#u6-more) 的 protection domain）。

</div>

#### 事件順序與交易

<div data-qid="u6-concept-6" markdown="1">

**基礎 3.** P1 依序有 a、b（送訊息 m1 給 P2）、c（收到 P2 的 m2）；P2 依序有 d、e（收到 m1）、f（送 m2 給 P1）。寫出每個事件的 Lamport 時間戳記。a 和 d 誰先發生？

??? quiz "看參考答案"
    | 事件 | 戳記 | 說明 |
    |---|---|---|
    | a | 1 | P1 的第一個事件 |
    | b | 2 | 送 m1，附上 2 |
    | d | 1 | P2 的第一個事件 |
    | e | 3 | 收 m1：$\max(1,2)+1$ |
    | f | 4 | 送 m2，附上 4 |
    | c | 5 | 收 m2：$\max(2,4)+1$ |

    **a 和 d 是同時發生的（concurrent）**：從 a 出發，要經過 m1 才到 P2，到的是 e，在 d 之後，所以 a → d 不成立；P2 在 d 之前沒有送任何訊息給 P1，d → a 也不成立。兩個的戳記剛好都是 1，但就算數字不一樣，也不代表誰先誰後。

</div>

<div data-qid="u6-bank-b2" markdown="1">

**基礎 4.** 資料 Q 一開始的 R-timestamp 是 5、W-timestamp 是 3。依序發生：Ta（TS 4）write(Q)、Tb（TS 7）read(Q)、Tc（TS 6）write(Q)、Td（TS 8）write(Q)、Te（TS 7）read(Q)。照 timestamp-ordering protocol，每一個是執行還是 rollback？Q 的兩個 timestamp 最後是多少？

??? quiz "看完整解答"
    - **Ta write**：4 ＜ R-ts 5，比它新的交易已經讀過舊值 → **rollback**。
    - **Tb read**：7 ≥ W-ts 3 → **執行**，R-ts ＝ max(5, 7) ＝ 7。
    - **Tc write**：6 ＜ R-ts 7（Tb 剛讀過）→ **rollback**。
    - **Td write**：8 ≥ 7、8 ≥ 3 → **執行**，W-ts ＝ 8。
    - **Te read**：7 ＜ W-ts 8，要讀的值已經被 Td 蓋掉 → **rollback**。
    - **最後**：R-ts ＝ **7**、W-ts ＝ **8**。

    我用程式照規則跑過一次（[6.1](#ex-113-q7) 的 113 Q7），結果一樣。

</div>

### 6.6 練習：考古題變化題 {#u6-exam}

把考過的題目**換數字、改條件，或反過來問**。每題都標出改自哪一題，點題號可以跳回英文原題和解法：建議先看原題怎麼解，再做這一題，想想「條件變了，做法哪裡要跟著變」。每題都附完整解答，答案都用程式驗算過。

<div data-qid="u6-exam-1" markdown="1">

**考古變化 1.**（改自 [113 Q7](#ex-113-q7)・實際算）資料 Q 一開始的 R-timestamp 是 15、W-timestamp 是 12。依序發生：T1（TS 10）read(Q)、T2（TS 14）read(Q)、T3（TS 13）write(Q)、T4（TS 20）write(Q)、T5（TS 18）write(Q)。照 timestamp-ordering protocol，每一個是執行還是 rollback？Q 的兩個 timestamp 最後是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要寫出規則；這題照規則一步一步跑，timestamp 會跟著更新。
    - **T1 read**：10 ＜ W-ts 12，要讀的值已經被比它新的交易寫過了 → **rollback**。
    - **T2 read**：14 ≥ 12 → **執行**，R-ts ＝ max(15, 14) ＝ 15。
    - **T3 write**：13 ＜ R-ts 15，比它新的交易已經讀過舊值了 → **rollback**。
    - **T4 write**：20 ≥ 15 而且 20 ≥ 12 → **執行**，W-ts 變成 20。
    - **T5 write**：18 ≥ R-ts 15，但 18 ＜ W-ts 20，它要寫的值已經過時 → **rollback**（如果用 Thomas write rule，這個寫入直接忽略，不用 rollback）。
    - **最後**：R-ts ＝ **15**、W-ts ＝ **20**。

    我用程式照規則跑過一次，答案一樣。

</div>

<div data-qid="u6-exam-2" markdown="1">

**考古變化 2.**（改自 [101 Q5](#ex-101-q5)、[107 Q4(4)](#ex-107-q4)・應用）A 要傳一份合約給 B，希望 (1) 只有 B 看得到內容 (2) B 能確定合約真的是 A 送的、沒有被改過，而且 A 事後不能否認。要怎麼用 A、B 的公鑰和私鑰？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題分開問 MAC 和數位簽章；這題要把「加密」和「簽章」一起用，關鍵是每一步用誰的哪一把鑰匙。
    - **簽章（滿足 (2)）**：A 算合約的雜湊 $H(m)$，用 **A 的私鑰**簽。只有 A 有自己的私鑰，所以別人偽造不了、A 也賴不掉（nonrepudiation）；B 用 **A 的公鑰**驗證。
    - **加密（滿足 (1)）**：把合約和簽章用 **B 的公鑰**加密（實務上是用 B 的公鑰加密一把隨機的對稱金鑰，再用對稱金鑰加密內容）。只有 B 的私鑰解得開。
    - **為什麼不用 MAC**：MAC 的金鑰 A、B 都有，B 也算得出同樣的 MAC，所以做不到「A 不能否認」。

</div>

<div data-qid="u6-exam-3" markdown="1">

**考古變化 3.**（改自 [102 Q8](#ex-102-q8)・實際算）三個 process：P1 依序有事件 a、b、c；P2 有 d、e、f；P3 有 g、h、i。b 送訊息給 P2，d 是收到它；e 送訊息給 P3，h 是收到它；i 送訊息給 P1，c 是收到它。(1) 算出每個事件的 Lamport timestamp (2) 下面哪幾對是 concurrent（沒有 happened-before 關係）：(a, g)、(b, h)、(f, i)、(g, c)

??? quiz "看完整解答"
    - **跟原題差在哪**：原題要寫出 happened-before 的三條規則；這題用規則實際推一次，再用 Lamport clock 標時間。
    - **(1) Lamport clock**：同一個 process 每個事件加 1；收到訊息時取「自己的時間」和「訊息帶來的時間」的最大值再加 1。
        - P1：a ＝ 1、b ＝ 2；P2：d ＝ max(0, 2)＋1 ＝ 3、e ＝ 4、f ＝ 5；P3：g ＝ 1、h ＝ max(1, 4)＋1 ＝ 5、i ＝ 6；最後 c ＝ max(2, 6)＋1 ＝ 7。
    - **(2)**：
        - **(a, g) concurrent**：兩個都是各自的第一個事件，沒有訊息把它們連起來。
        - **(b, h) 不是**：b → d → e → h，b 先發生。
        - **(f, i) concurrent**：f 之後 P2 沒再送訊息，i 也沒送到 P2，兩邊找不到路徑。
        - **(g, c) 不是**：g → h → i → c。
    - **小心**：Lamport timestamp 小**不代表**先發生。f ＝ 5 比 i ＝ 6 小，但它們是 concurrent。反過來才對：$x\to y$ 一定有 $L(x) < L(y)$。

    我用程式算了 Lamport clock 和 vector clock，用 vector clock 判斷每一對的關係，結果一樣。

</div>

<div data-qid="u6-exam-4" markdown="1">

**考古變化 4.**（改自 [101 Q6](#ex-101-q6)・量化）兩台電腦用 CSMA/CD，同時傳送而碰撞。binary exponential backoff：第 $k$ 次碰撞後，各自從 $0,1,\dots,2^k-1$ 裡隨機挑一個數，等那麼多個時槽再重傳。第 1、2、3 次碰撞後，兩台「又挑到同一個數、再碰撞一次」的機率各是多少？

??? quiz "看完整解答"
    - **跟原題差在哪**：原題只要說明 CSMA/CD 怎麼運作；這題算出 backoff 為什麼能讓碰撞越來越少。
    - **第 $k$ 次碰撞後**：有 $2^k$ 個數可以挑，兩台挑到同一個的機率是 $\frac{1}{2^k}$。
    - **答案**：第 1 次後 **$\frac12$**、第 2 次後 **$\frac14$**、第 3 次後 **$\frac18$**。
    - **意思**：每碰撞一次，等待的範圍加倍，再撞的機率減半；網路越擠，大家自動退得越開。代價是負載重時延遲越來越長，這也是 token passing 適合重負載、需要保證延遲的原因。

    我用程式重算過每一步，答案一樣。

</div>

<div data-qid="u6-exam-5" markdown="1">

**考古變化 5.**（改自 [102 Q5](#ex-102-q5)・換敘述）是非（錯的要說明）：(a) 每個使用者都直接以 root 身分登入，比較符合最小權限原則 (b) virus 不需要附在別的程式上就能自己透過網路散播 (c) 非對稱加密裡，用公鑰加密的東西要用私鑰解 (d) DDoS 的流量來自很多台電腦，所以很難用封鎖單一來源擋掉 (e) 只要仔細讀過程式的原始碼，就一定找得到後門

??? quiz "看完整解答"
    - **跟原題差在哪**：同樣是安全性的是非題，換成另外五個常見的觀念。
    - **(a) 錯**：最小權限是只給剛好夠的權限；平常用一般帳號，需要時才暫時提升（例如 sudo、RBAC 的角色）。
    - **(b) 錯**：這是 **worm** 的特性；virus 要附在別的程式上，靠那個程式執行才散播。
    - **(c) 對**：公鑰加密、私鑰解密（保密）；私鑰簽章、公鑰驗證（認證）。
    - **(d) 對**：流量來自 botnet 裡的大量電腦。
    - **(e) 錯**：後門可能藏在**編譯器**裡（Ken Thompson 的例子），被編譯的程式原始碼完全正常。

</div>

### 6.7 練習：猜題 {#u6-bank}

考古題還沒考過、但恐龍書 Security、Protection 和分散式系統幾章的重點，我猜比較可能出現的題型，包含 115 年那種英文名詞填空。

<div data-qid="u6-bank-g1" markdown="1">

<div markdown="1">

**猜題 1.** 填空（115 年那種英文名詞填空）：

- (a) ＿＿ ensures that the sender of a message cannot later deny having sent it.
- (b) In a ＿＿ attack, a valid data transmission is maliciously or fraudulently repeated.
- (c) A ＿＿ is a program that appears to be legitimate but performs a hidden malicious action.
- (d) In a ＿＿ attack, the attacker sits in the data flow of a communication, masquerading as the sender to the receiver and vice versa.
- (e) The principle of ＿＿ dictates that programs, users and systems be given just enough privileges to perform their tasks.

</div>

??? quiz "看答案"
    - (a) **Nonrepudiation**（[6.2](#u6-more) 數位簽章）
    - (b) **replay**（[6.2](#u6-more)）
    - (c) **Trojan horse**（[6.0](#u6-0)）
    - (d) **man-in-the-middle**（[6.2](#u6-more)）
    - (e) **least privilege**（[6.0](#u6-0)）

</div>

<div data-qid="u6-bank-g2" markdown="1">

**猜題 2.** RSA 的小例子：$p=7$、$q=13$，公開的指數 $e=5$，私密的指數 $d=29$。(a) 驗證 $e$、$d$ 選得對 (b) 把訊息 $m=69$ 加密 (c) 解密驗算

??? quiz "看完整解答"
    - **$n$ 和 $(p-1)(q-1)$**：$n=7\times13=91$，$(p-1)(q-1)=6\times12=72$。
    - **(a)**：$e\times d=5\times29=145=2\times72+1$，除以 72 餘 1，所以 $d$ 是 $e$ 的反元素，選得對。公鑰是 $(e,n)=(5,91)$，私鑰是 $(d,n)=(29,91)$。
    - **(b) 加密**：$c=m^e\bmod n=69^5\bmod91=$ **62**。
    - **(c) 解密**：$62^{29}\bmod91=$ **69**，回到原本的訊息。
    - **為什麼安全**：要從公鑰算出 $d$，得先把 $n$ 分解成 $p\times q$；$n$ 有幾百位數時，分解要花不可能的時間。

    我用程式算過兩個次方的餘數。

</div>

<div data-qid="u6-bank-g3" markdown="1">

**猜題 3.** 系統為什麼存密碼的**雜湊值**，而不是密碼本身？為什麼還要加一個 **salt**？

??? quiz "看答案"
    - **存雜湊值**：登入時把輸入的密碼算雜湊，跟存的比就好。雜湊函數是單向的，就算密碼檔被偷，也不能直接從雜湊值算回密碼。
    - **只存雜湊的問題**：一樣的密碼算出一樣的雜湊值；攻擊者可以事先把常見密碼的雜湊都算好（字典、rainbow table），偷到檔案後直接查表。
    - **salt**：替每個使用者產生一個隨機的值，跟雜湊值存在一起，存的是 $H(\text{salt}+\text{密碼})$。同樣的密碼，salt 不同，雜湊值就不同；事先算好的表也沒用了，攻擊者只能一個帳號一個帳號地猜。

</div>

<div class="mcq" data-ans="2" data-qid="u6-bank-g4" markdown="1">

**猜題 4.** two-factor authentication（兩因素認證）指的是？

1. 密碼要輸入兩次
2. 用兩種不同類型的證明，例如「你知道的」密碼，加上「你擁有的」手機收到的一次性密碼
3. 兩個人一起登入
4. 用兩把公鑰加密

??? quiz "看解析"
    **B**。兩個因素要是不同類型（知道的、擁有的、身體特徵），密碼被偷了，攻擊者手上沒有你的手機還是進不來。一次性密碼（one-time password）每次都不一樣，被截到也不能重送使用，所以也能防 replay attack。

</div>

<div data-qid="u6-bank-g5" markdown="1">

**猜題 5.** stack 上的 buffer overflow 怎麼被用來攻擊？有哪些防禦方法？

??? quiz "看答案"
    - **怎麼攻擊**：函式把使用者的輸入複製進一個固定大小的區域陣列，卻沒有檢查長度（例如 `strcpy`）。輸入太長，就會蓋掉 stack 上陣列後面的東西，包括這個函式的**返回位址**。攻擊者把返回位址改成指向自己塞進去的程式碼，函式一返回就跳去執行它（code injection），如果程式有 root 權限，攻擊者就拿到 root。
    - **防禦**：
        - 寫程式時檢查長度（`strncpy`、`fgets`）。
        - **NX bit**：把 stack 標成不能執行，塞進去的程式碼跑不起來。
        - **stack canary**：在返回位址前放一個隨機值，函式返回前檢查有沒有被改。
        - **ASLR**：每次執行時把 stack、函式庫放在隨機的位址，攻擊者猜不到要跳去哪裡。

</div>

<div data-qid="u6-bank-g6" markdown="1">

**猜題 6.** Lamport 時鐘有一個缺點：$L(a) < L(b)$ 不能推出 $a\to b$。vector clock 怎麼解決？用這個例子說明：P1 有 a、b（b 送訊息給 P2）；P2 有 c、d（d 收到 b 的訊息）。

??? quiz "看答案"
    - **規則**：n 個 process，每個 process $P_i$ 存一個長度 n 的向量 $V$。自己發生事件時 $V[i]$ 加 1；送訊息時附上整個向量；收訊息時，每一格取「自己的」和「訊息的」較大的，再把 $V[i]$ 加 1。
    - **例子**：$V(a)=(1,0)$、$V(b)=(2,0)$、$V(c)=(0,1)$、$V(d)=\max((0,1),(2,0))$ 再把第 2 格加 1 $=(2,2)$。
    - **比較**：$x\to y$ 若且唯若 $V(x)$ 的**每一格都 ≤** $V(y)$，而且兩個不相等。
        - $b\to d$：$(2,0)\le(2,2)$。
        - a 和 c：$(1,0)$ 和 $(0,1)$ 誰都沒有每一格都比較小，所以是 **concurrent**。
    - **差別**：Lamport 只有一個數字，「數字比較小」不代表先發生；vector clock 可以雙向判斷，看向量就知道有沒有先後（[6.3](#u6-dist)）。

</div>

<div data-qid="u6-bank-g7" markdown="1">

**猜題 7.** 一筆交易要同時改兩台伺服器上的資料（例如跨行轉帳），兩台要嘛都成功、要嘛都取消。two-phase commit（2PC）怎麼做？有什麼缺點？

??? quiz "看答案"
    由一台 **coordinator** 負責：

    1. **第一階段（prepare）**：coordinator 問每一台「能不能 commit？」。每一台把要做的修改寫進自己的 log，能做就回答 ready，不能就回答 abort。
    2. **第二階段（commit）**：全部都回答 ready，coordinator 在自己的 log 寫下 commit，再通知大家 commit；只要有一台回答 abort（或沒回應），就通知大家 abort。

    **缺點（blocking）**：參與者回答 ready 之後，就只能等 coordinator 的決定。如果 coordinator 這時當機，參與者不知道該 commit 還是 abort，只能一直等它恢復，鎖住的資料別人也不能用。這跟 [2.2](#u2-more) 的 atomic transaction 是同一個目標，只是發生在好幾台機器上。

</div>

<div class="mcq" data-ans="3" data-qid="u6-bank-g8" markdown="1">

**猜題 8.** 分散式系統用 bully algorithm 選 coordinator。原本的 coordinator 掛了，最後會選出誰？

1. 第一個發現 coordinator 掛掉的 process
2. 編號最小的 process
3. 還活著的 process 裡，編號最大的
4. 隨機挑一個

??? quiz "看解析"
    **C**。發現 coordinator 沒回應的 process，送 election 訊息給所有編號比自己大的；有人回應，就交給它繼續選；沒人回應，它就當 coordinator，並通知所有人。編號大的會把小的「霸凌」下去，所以叫 bully。token passing 的 token 弄丟時，也要用類似的方法選一台重新產生 token（[6.3](#u6-dist)）。

</div>

## 單元 7：名詞填空總表 {#u7}

113–115 年的填空全部在這裡。把**中文意思**遮起來，看英文名詞自己講出意思；再把英文遮起來，看意思回想英文。

| 年份 | 題目重點 | 答案 |
|---|---|---|
| 113 a | 每個 thread 記錄下一條指令位址的暫存器 | program counter |
| 113 b | critical-section 的第三個條件 | bounded waiting |
| 113 c | page table 的 cache | translation look-aside (TLB) |
| 113 d | 把邏輯 page 對應到實體 frame 的單元 | memory-management unit (MMU) |
| 113 e | 花在 paging 比執行還多 | thrashing |
| 113 f | 包含檔案系統的個體 | volume |
| 113 g | RAID 6 的冗餘方式 | P + Q |
| 113 h | RBAC 中執行 system call 的權利 | privilege |
| 113 i | AES 金鑰長度 128、＿、256 | 192 |
| 113 j | 修改系統來躲避偵測的病毒 | stealth |
| 114 a | A 接 B 接 C 接電腦 | daisy (chain) |
| 114 b | process 記憶體：text、data、＿、stack | heap |
| 114 c | 結果取決於存取順序 | race (condition) |
| 114 d | 死結四條件之二 | hold and wait |
| 114 e | 不會修改自己的程式碼 | reentrant (pure) |
| 114 f | inverted page table 每個 entry 要存的識別碼 | address-space identifier |
| 114 g | HDD 隨機存取 ＝ seek ＋ ＿ | rotational latency |
| 114 h | 從提交到完成的時間 | turnaround |
| 114 i | Pthreads 是哪個標準 | POSIX |
| 114 j | swap space 可建在什麼分割區 | raw |
| 115 a | 記憶體中的 process 數 | (degree of) multiprogramming |
| 115 b | modify bit 的別名 | dirty |
| 115 c | 把 CPU 交給選中 process 的模組 | dispatcher |
| 115 d | 必須滿足三條件的問題 | critical-section |
| 115 e | HDD 和 ＿ memory 裝置 | nonvolatile (NVM) |
| 115 f | 包裝裝置細節的模組 | device-driver |
| 115 g | 蘊含 hold and wait 的條件 | circular wait |
| 115 h | 檔案是有＿的相關資訊集合 | named |
| 115 i | 只能存取目前需要的資源 | need-to-know |
| 115 j | 未經授權讀取資料 | confidentiality |

!!! key "怎麼準備明年的填空"
    填空都是從恐龍書內文抽的，而且每年**幾乎不重複**。最有效的方法是把恐龍書每章最後的 **Chapter Summary 和粗體名詞**做成閃卡（Anki 或紙卡），每天 15 分鐘，用間隔複習。

## 綜合小考 {#mix}

**M-1.** 填空：A process that is spending more time paging than executing is said to be ＿＿.

??? quiz "看答案"
    thrashing

**M-2.** 填空：The ＿＿ bit indicates whether a page has been modified.

??? quiz "看答案"
    dirty（modify）

**M-3.** 解釋 starvation 和 aging。

??? quiz "看答案"
    starvation：低優先權的 process 一直等不到 CPU。aging：隨著等待時間增加，逐漸提高它的優先權，最終一定會被執行。

**M-4.** 為什麼 RR 的 time quantum 不能太小也不能太大？

??? quiz "看答案"
    太小：context switch 太頻繁，開銷佔比太高。太大：退化成 FCFS，回應時間變差。經驗法則是 80% 的 CPU burst 要比 quantum 短。

## 資源 {#res}

- **Silberschatz《Operating System Concepts》（恐龍書，第 10 版）**：中山的填空和觀念題幾乎都出自這本。每章最後的 summary 和 practice exercises 一定要做。
- **Tanenbaum《Modern Operating Systems》**：111 年計算題的來源，不用整本讀，練它第 3、4、5 章的計算習題即可。
