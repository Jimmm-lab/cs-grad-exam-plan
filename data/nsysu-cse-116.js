/* 中山資工碩 116 學年度備考計畫資料（由 tools/gen_nsysu_cse_116.py 產生）。新增其他考試：複製這個檔案改內容，並在 index.html 加一行 <script src="data/xxx.js"></script> */
window.EXAMS = window.EXAMS || [];
window.EXAMS.push({
 "id": "nsysu-cse-116",
 "label": "中山資工碩・甲組（116 學年度）",
 "school": "國立中山大學",
 "dept": "資訊工程學系碩士班 甲組（資訊組）",
 "year": 116,
 "start": "2026-11-06",
 "examDate": "2027-02-03",
 "defaultRest": [
  3,
  0
 ],
 "subjects": [
  {
   "key": "dm",
   "name": "離散數學",
   "short": "離散",
   "weak": true
  },
  {
   "key": "la",
   "name": "線性代數",
   "short": "線代",
   "weak": true
  },
  {
   "key": "osds",
   "name": "作業系統與資料結構",
   "short": "OS／資結",
   "weak": false
  }
 ],
 "retired": [
  {
   "key": "ca",
   "name": "計算機結構（116 年不考）",
   "short": "計結"
  }
 ],
 "sessions": [
  "作業系統與資料結構",
  "離散數學與線性代數"
 ],
 "weights": "筆試兩節：第一節「作業系統與資料結構」、第二節「離散數學與線性代數」（同一張考卷），總成績是兩節相加；同分時比「作業系統與資料結構」。兩節都不能用計算機。",
 "phases": [
  {
   "id": "diagnose",
   "name": "診斷",
   "desc": "用一年考古題摸底，讀學習方法"
  },
  {
   "id": "foundation",
   "name": "打底",
   "desc": "照教材單元讀：上午離散、下午線代、晚上 OS／資結；每 5 天一次週考"
  },
  {
   "id": "papers",
   "name": "考古題",
   "desc": "中山 100–107 逐年做（線代用乙組工數的線代題＋中正數學），111–114 整份限時重做"
  },
  {
   "id": "sprint",
   "name": "衝刺",
   "desc": "109、108、115 全真模考（照新的兩節考），二刷錯題，背公式"
  },
  {
   "id": "final",
   "name": "考前",
   "desc": "只複習不做新題，調整作息"
  }
 ],
 "milestones": [
  {
   "date": "2026-11-11",
   "label": "116 碩士班考試入學簡章公告：甲組第二節改考離散數學與線性代數，計結不考"
  },
  {
   "date": "2026-12-01",
   "label": "報名開始（12/1 中午 12:00 到 12/16 下午 5:00）"
  },
  {
   "date": "2026-12-16",
   "label": "報名截止（下午 5:00）"
  },
  {
   "date": "2026-12-28",
   "label": "應考證開放列印（預定，下午 5:00 起，不另寄發）"
  },
  {
   "date": "2027-01-31",
   "label": "試場資訊最晚這天開放查詢（考前 3 天）"
  },
  {
   "date": "2027-02-03",
   "label": "筆試"
  },
  {
   "date": "2027-03-05",
   "label": "放榜（中午 12:00，預定）"
  }
 ],
 "days": [
  {
   "phase": "diagnose",
   "title": "診斷考：用一年考古題摸底",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 110 年（計時）",
     "read": "不看書，照正式考試時間作答",
     "practice": "寫不出來的題目也要寫下想法，標記 ?"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 110 年工數的線代題（計時）",
     "read": "還沒學過也先寫：不看書、40 分鐘，卡住就寫下卡在哪一步",
     "practice": "標記完全不會 / 會但算錯 / 會",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 110 年（計時）",
     "read": "不看書，照正式考試時間作答",
     "practice": "標記完全不會 / 會但算錯 / 會"
    }
   ],
   "note": "分數不重要，目的是知道題型、難度和自己差多少。116 年起第二節考「離散數學與線性代數」；線代甲組沒考過，先用乙組工程數學的線代題摸底。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 110 年（計時）",
      "read": "不看書，照正式考試時間作答",
      "practice": "標記完全不會 / 會但算錯 / 會"
     }
    }
   },
   "id": "d01"
  },
  {
   "phase": "diagnose",
   "title": "訂正、讀學習方法、看考題分布",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "訂正 110 年三份＋建立錯題本",
     "read": "每題寫錯誤原因（觀念／計算／沒讀到／看錯題）",
     "practice": "錯題本格式見「學習方法」頁",
     "link": "notes/method.html#errlog"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "讀「學習方法」與各教材的第 0 節",
     "read": "111–115 年的考題分布，加上 100–110 年還常考的題型，都已經整理好（108、109 留作模考，不列）；線代看第 0 節的中山乙組、中正考題分布",
     "practice": "圈出出現 3 年以上的主題，當作讀書的優先順序",
     "link": "notes/method.html"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "準備教材與閃卡",
     "read": "每科一本主教材（見各教材的「資源」）",
     "practice": "OS 名詞閃卡先建好",
     "link": "notes/method.html#resources"
    }
   ],
   "tag": "規劃",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "讀「學習方法」與四份教材的第 0 節",
      "read": "111–115 年的考題分布，加上 100–110 年還常考的題型，都已經整理好（108、109 留作模考，不列）",
      "practice": "圈出出現 3 年以上的主題，當作讀書的優先順序",
      "link": "notes/method.html"
     }
    }
   },
   "id": "d02"
  },
  {
   "phase": "foundation",
   "title": "計數：四個基本模型、球放箱子｜{la}｜C 程式：運算子優先順序與位元運算",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "計數：四個基本模型、球放箱子",
     "read": "先讀觀念課 1.0，再讀教材 1.1–1.2：先判斷「東西有沒有區別、順序重不重要」",
     "practice": "例題 111 Q8、113 Q1、113 Q5、114 Q3 先遮詳解自己做",
     "link": "notes/discrete.html#u1-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：C 程式：運算子優先順序與位元運算",
     "read": "先讀觀念課 1.0，再讀教材 1.1：背優先順序表",
     "practice": "例題 115 Q5a、112 Q1a、113 Q1a",
     "link": "notes/ds.html#u1-0"
    }
   ],
   "review": [
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "效能：CPU time 與加權 CPI",
      "read": "先讀觀念課 1.0，再讀教材 1.1",
      "practice": "例題 115 Q1.2、Q2.1",
      "link": "notes/arch.html#u1-0"
     }
    },
    "title": "計數：四個基本模型、球放箱子｜效能：CPU time 與加權 CPI｜C 程式：運算子優先順序與位元運算"
   },
   "id": "d03"
  },
  {
   "phase": "foundation",
   "title": "計數：插空法、不相鄰、格子路徑｜{la}｜行程、PCB、IPC、fork 程式追蹤",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "計數：插空法、不相鄰、格子路徑",
     "read": "教材 1.3、1.7：碰到 x 軸的路徑用反射原理",
     "practice": "例題 115 A1、A6、101 Q5；Grimaldi 第 1 章同類題 5 題",
     "link": "notes/discrete.html#u1-3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：行程、PCB、IPC、fork 程式追蹤",
     "read": "先讀觀念課 1.0，再讀教材 1.1、1.3",
     "practice": "例題 112 Q5a、115 Q2、114 Q6b、106 Q1、110 Q1",
     "link": "notes/os.html#u1-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈計數：四個基本模型、球放箱子〉的小考（昨天學的）",
     "link": "notes/discrete.html#u1-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈C 程式：運算子優先順序與位元運算〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u1-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "效能：Amdahl 定律",
      "read": "教材 1.2：記得「不可能」也是答案",
      "practice": "例題 115 Q2.2、111 P4.2、113 Q1",
      "link": "notes/arch.html#u1-2"
     }
    },
    "title": "計數：插空法、不相鄰、格子路徑｜效能：Amdahl 定律｜行程、PCB、IPC、fork 程式追蹤"
   },
   "id": "d04"
  },
  {
   "phase": "foundation",
   "title": "計數：多項式係數、字串、二項式恆等式｜{la}｜C 程式：指標與遞迴追蹤",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "計數：多項式係數、字串、二項式恆等式",
     "read": "教材 1.4–1.6",
     "practice": "例題 112 Q1、Q4、113 Q2、111 Q4、114 Q1、106 Q3、100 Q8；做單元 1 小考",
     "link": "notes/discrete.html#u1-4"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：C 程式：指標與遞迴追蹤",
     "read": "教材 1.2–1.3：畫表格和呼叫樹",
     "practice": "例題 111 Q1、112 Q1b、113 Q1b",
     "link": "notes/ds.html#u1-2"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈計數：四個基本模型、球放箱子〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u1-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈C 程式：運算子優先順序與位元運算〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u1-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "效能：時脈的限制、MIPS 值、功耗、平均數",
      "read": "教材 1.3–1.4：比快慢只看執行時間",
      "practice": "例題 115 Q1.1、Q1.3、100 Q3、102 Q1、101 Q2、105 Q5；做單元 1 小考",
      "link": "notes/arch.html#u1-3"
     }
    },
    "title": "計數：多項式係數、字串、二項式恆等式｜效能：時脈的限制、MIPS 值、功耗、平均數｜C 程式：指標與遞迴追蹤"
   },
   "id": "d05"
  },
  {
   "phase": "foundation",
   "title": "排容：公式與倍數問題｜{la}｜CPU 排程計算",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "排容：公式與倍數問題",
     "read": "先讀觀念課 2.0，再讀教材 2.1–2.2",
     "practice": "例題 115 A3；Grimaldi 第 8 章倍數題 5 題",
     "link": "notes/discrete.html#u2-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：CPU 排程計算",
     "read": "教材 1.2：畫 Gantt chart",
     "practice": "例題 113 Q6a；做單元 1 小考",
     "link": "notes/os.html#u1-2"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈計數：插空法、不相鄰、格子路徑〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u1-3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈行程、PCB、IPC、fork 程式追蹤〉的重點，寫不出來就重看",
     "link": "notes/os.html#u1-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Cache：位址切割",
      "read": "先讀觀念課 2.0，再讀教材 2.1：offset、index、tag 三步驟",
      "practice": "COD 第 5 章位址切割習題 6 題",
      "link": "notes/arch.html#u2-0"
     }
    },
    "title": "排容：公式與倍數問題｜Cache：位址切割｜CPU 排程計算"
   },
   "id": "d06"
  },
  {
   "phase": "foundation",
   "title": "第 1 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d07"
  },
  {
   "phase": "foundation",
   "title": "排容：上限整數解、錯排｜{la}｜C 程式：static 與迴圈",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "排容：上限整數解、錯排",
     "read": "教材 2.3–2.4",
     "practice": "例題 113 Q8、115 A2、112 Q6(b)；做單元 2 小考",
     "link": "notes/discrete.html#u2-3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：C 程式：static 與迴圈",
     "read": "教材 1.3–1.4",
     "practice": "例題 115 Q5b、114 Q1；做單元 1 小考",
     "link": "notes/ds.html#u1-3"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈計數：多項式係數、字串、二項式恆等式〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u1-4"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈C 程式：指標與遞迴追蹤〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u1-2"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Cache：總位元數",
      "read": "教材 2.2：別忘了 valid、dirty、LRU",
      "practice": "例題 111 P3、113 Q5.2",
      "link": "notes/arch.html#u2-2"
     }
    },
    "title": "排容：上限整數解、錯排｜Cache：總位元數｜C 程式：static 與迴圈"
   },
   "id": "d08"
  },
  {
   "phase": "foundation",
   "title": "生成函數：OGF 建模與卷積｜{la}｜同步",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "生成函數：OGF 建模與卷積",
     "read": "先讀觀念課 3.0，再讀教材 3.1：每個變數寫一個因子",
     "practice": "例題 114 Q7、112 Q5",
     "link": "notes/discrete.html#u3-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：同步",
     "read": "先讀觀念課 2.0，再讀教材單元 2（含 2.2 priority inversion、two-phase locking）",
     "practice": "例題 114 Q6a、112 Q5b、105 Q1、104 Q8；做單元 2 小考",
     "link": "notes/os.html#u2-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈排容：公式與倍數問題〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u2-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈CPU 排程計算〉的重點，寫不出來就重看",
     "link": "notes/os.html#u1-2"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Cache：hit／miss 追蹤",
      "read": "教材 2.3",
      "practice": "例題 113 Q5.1（自己畫表）",
      "link": "notes/arch.html#u2-3"
     }
    },
    "title": "生成函數：OGF 建模與卷積｜Cache：hit／miss 追蹤｜同步"
   },
   "id": "d09"
  },
  {
   "phase": "foundation",
   "title": "生成函數：EGF 與奇偶限制｜{la}｜排序：比較表與逆序數",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "生成函數：EGF 與奇偶限制",
     "read": "教材 3.2：cosh、sinh 的展開要背",
     "practice": "例題 114 Q8、111 Q5、112 Q6(a)",
     "link": "notes/discrete.html#u3-2"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：排序：比較表與逆序數",
     "read": "先讀觀念課 2.0，再讀教材 2.1–2.2：背複雜度表",
     "practice": "例題 115 Q9、113 Q3、112 Q2",
     "link": "notes/ds.html#u2-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈排容：上限整數解、錯排〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u2-3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈C 程式：static 與迴圈〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u1-3"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Cache：AMAT 與記憶體停頓",
      "read": "教材 2.4",
      "practice": "例題 112 Q1.1–1.2、113 Q6、115 Q6",
      "link": "notes/arch.html#u2-4"
     }
    },
    "title": "生成函數：EGF 與奇偶限制｜Cache：AMAT 與記憶體停頓｜排序：比較表與逆序數"
   },
   "id": "d10"
  },
  {
   "phase": "foundation",
   "title": "生成函數：解遞迴、整數分割｜{la}｜死結",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "生成函數：解遞迴、整數分割",
     "read": "教材 3.3–3.4：部分分式；分割是每種加數寫一個因子",
     "practice": "例題 113 Q10、103 Q6；做單元 3 小考",
     "link": "notes/discrete.html#u3-3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：死結",
     "read": "先讀觀念課 3.0，再讀教材單元 3（含 3.2 哲學家、磁帶機、wait-die）",
     "practice": "例題 115 Q3a、112 Q8a、103 Q1、100 Q3；做單元 3 小考",
     "link": "notes/os.html#u3-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈生成函數：OGF 建模與卷積〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u3-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈同步〉的重點，寫不出來就重看",
     "link": "notes/os.html#u2-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Cache：觀念題、逆向工程、進階方法",
      "read": "教材 2.7、2.9",
      "practice": "例題 111 P1、112 Q6、105 Q2、110 Q1、Q4；做單元 2 小考",
      "link": "notes/arch.html#u2-5"
     }
    },
    "title": "生成函數：解遞迴、整數分割｜Cache：觀念題、逆向工程、進階方法｜死結"
   },
   "id": "d11"
  },
  {
   "phase": "foundation",
   "title": "第 2 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d12"
  },
  {
   "phase": "foundation",
   "title": "生成函數：OGF／EGF 混合練習｜{la}｜heap sort、radix sort、排序的下界",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "生成函數：OGF／EGF 混合練習",
     "read": "先判斷要用哪一種，再列式",
     "practice": "Grimaldi 第 9 章習題 8 題（交錯練習）",
     "link": "notes/discrete.html#u3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：heap sort、radix sort、排序的下界",
     "read": "教材 2.3–2.5",
     "practice": "例題 111 Q4、114 Q2、104 Q1、106 Q9；做單元 2 小考",
     "link": "notes/ds.html#u2-3"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈生成函數：EGF 與奇偶限制〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u3-2"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈排序：比較表與逆序數〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u2-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "虛擬記憶體：位元切割、page table 大小",
      "read": "先讀觀念課 3.0，再讀教材 3.1",
      "practice": "例題 114 Q2、113 Q7.1、111 P2",
      "link": "notes/arch.html#u3-0"
     }
    },
    "title": "生成函數：OGF／EGF 混合練習｜虛擬記憶體：位元切割、page table 大小｜heap sort、radix sort、排序的下界"
   },
   "id": "d13"
  },
  {
   "phase": "foundation",
   "title": "遞迴：最後一步分類法｜{la}｜位址繫結、TLB、記憶體配置",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "遞迴：最後一步分類法",
     "read": "先讀觀念課 4.0，再讀教材 4.1：112、114 連續兩年考同一模型",
     "practice": "例題 112 Q7、114 Q6、111 Q6",
     "link": "notes/discrete.html#u4-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：位址繫結、TLB、記憶體配置",
     "read": "先讀觀念課 4.0，再讀教材 4.1、4.5",
     "practice": "例題 112 Q6a、114 Q7、113 Q5a、100 Q4、105 Q3",
     "link": "notes/os.html#u4-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈生成函數：解遞迴、整數分割〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u3-3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈死結〉的重點，寫不出來就重看",
     "link": "notes/os.html#u3-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "TLB 與 page table 模擬",
      "read": "教材 3.2",
      "practice": "例題 113 Q7.2；做單元 3 小考",
      "link": "notes/arch.html#u3-2"
     }
    },
    "title": "遞迴：最後一步分類法｜TLB 與 page table 模擬｜位址繫結、TLB、記憶體配置"
   },
   "id": "d14"
  },
  {
   "phase": "foundation",
   "title": "遞迴：特徵方程（相異、重根、複數根）｜{la}｜樹：走訪重建、運算式、BST",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "遞迴：特徵方程（相異、重根、複數根）",
     "read": "教材 4.2",
     "practice": "例題 113 Q9、111 Q7",
     "link": "notes/discrete.html#u4-2"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：樹：走訪重建、運算式、BST",
     "read": "先讀觀念課 3.0，再讀教材 3.1、3.5、3.2",
     "practice": "例題 115 Q6、100 Q7、106 Q10、103 Q7(2)、111 Q3",
     "link": "notes/ds.html#u3-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈生成函數：OGF／EGF 混合練習〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈heap sort、radix sort、排序的下界〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u2-3"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "單週期與多週期 datapath",
      "read": "先讀觀念課 4.0，再讀教材 4.3：每種指令經過哪些元件、控制訊號",
      "practice": "例題 106 Q6、102 Q4、101 Q5、103 Q5",
      "link": "notes/arch.html#u4-0"
     }
    },
    "title": "遞迴：特徵方程（相異、重根、複數根）｜單週期與多週期 datapath｜樹：走訪重建、運算式、BST"
   },
   "id": "d15"
  },
  {
   "phase": "foundation",
   "title": "遞迴：非齊次、換元、分治｜{la}｜記憶體計算模板",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "遞迴：非齊次、換元、分治",
     "read": "教材 4.3–4.4：特解猜法表；n 每次減半就令 n＝2^k",
     "practice": "例題 114 Q9、101 Q2；做單元 4 小考",
     "link": "notes/discrete.html#u4-3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：記憶體計算模板",
     "read": "教材 4.2",
     "practice": "例題 111 Q6、Q8、Q9、113 Q6b",
     "link": "notes/os.html#u4-2"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈遞迴：最後一步分類法〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u4-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈位址繫結、TLB、記憶體配置〉的重點，寫不出來就重看",
     "link": "notes/os.html#u4-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Pipeline：時間計算，跟單週期、多週期比較",
      "read": "教材 4.1，再看 4.3 的 100 Q4、106 Q3",
      "practice": "例題 113 Q3、100 Q4、106 Q3",
      "link": "notes/arch.html#u4-1"
     }
    },
    "title": "遞迴：非齊次、換元、分治｜Pipeline：時間計算，跟單週期、多週期比較｜記憶體計算模板"
   },
   "id": "d16"
  },
  {
   "phase": "foundation",
   "title": "第 3 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d17"
  },
  {
   "phase": "foundation",
   "title": "遞迴：混合練習｜{la}｜AVL tree 與紅黑樹",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "遞迴：混合練習",
     "read": "建立＋求解一起練",
     "practice": "Grimaldi 第 10 章習題 6 題",
     "link": "notes/discrete.html#u4"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：AVL tree 與紅黑樹",
     "read": "教材 3.3：四種旋轉；再讀 7.1 紅黑樹",
     "practice": "例題 114 Q3、103 Q6、105 Q7(2)；自己插入 10 個數練旋轉",
     "link": "notes/ds.html#u3-3"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈遞迴：特徵方程（相異、重根、複數根）〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u4-2"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈樹：走訪重建、運算式、BST〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u3-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Pipeline：hazard、forwarding 值不值得",
      "read": "教材 4.2：load-use 一定要 stall 1",
      "practice": "例題 115 Q5.1、111 P5、114 Q4；做單元 4 小考",
      "link": "notes/arch.html#u4-2"
     }
    },
    "title": "遞迴：混合練習｜Pipeline：hazard、forwarding 值不值得｜AVL tree 與紅黑樹"
   },
   "id": "d18"
  },
  {
   "phase": "foundation",
   "title": "數論：gcd 與線性組合｜{la}｜置換、thrashing、二維陣列的 page fault",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "數論：gcd 與線性組合",
     "read": "先讀觀念課 5.0，再讀教材 5.1",
     "practice": "例題 112 Q2、Q8；自己再證 3 題互質",
     "link": "notes/discrete.html#u5-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：置換、thrashing、二維陣列的 page fault",
     "read": "教材 4.3–4.4",
     "practice": "例題 112 Q6b、115 Q3b、103 Q2–Q3、110 Q5；做單元 4 小考",
     "link": "notes/os.html#u4-3"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈遞迴：非齊次、換元、分治〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u4-3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈記憶體計算模板〉的重點，寫不出來就重看",
     "link": "notes/os.html#u4-2"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "分支：penalty 與額外 CPI",
      "read": "先讀觀念課 5.0，再讀教材 5.1",
      "practice": "例題 113 Q4、112 Q1.3–1.4",
      "link": "notes/arch.html#u5-0"
     }
    },
    "title": "數論：gcd 與線性組合｜分支：penalty 與額外 CPI｜置換、thrashing、二維陣列的 page fault"
   },
   "id": "d19"
  },
  {
   "phase": "foundation",
   "title": "數論：歐幾里得演算法與模反元素｜{la}｜Optimal BST 與 Huffman 編碼",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "數論：歐幾里得演算法與模反元素",
     "read": "教材 5.2",
     "practice": "例題 115 A4、113 Q4；手算 3 個模反元素",
     "link": "notes/discrete.html#u5-2"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：Optimal BST 與 Huffman 編碼",
     "read": "教材 3.4、3.6",
     "practice": "例題 112 Q3、101 Q8、102 Q4；做單元 3 小考",
     "link": "notes/ds.html#u3-4"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈遞迴：混合練習〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u4"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈AVL tree 與紅黑樹〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u3-3"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "分支：深 pipeline、dual-path、2-bit",
      "read": "教材 5.1–5.2",
      "practice": "例題 115 Q5.2、114 Q3；做單元 5 小考",
      "link": "notes/arch.html#u5"
     }
    },
    "title": "數論：歐幾里得演算法與模反元素｜分支：深 pipeline、dual-path、2-bit｜Optimal BST 與 Huffman 編碼"
   },
   "id": "d20"
  },
  {
   "phase": "foundation",
   "title": "數論：質數、同餘、Fermat｜{la}｜檔案系統、目錄、開檔表、I/O 方式",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "數論：質數、同餘、Fermat",
     "read": "教材 5.3",
     "practice": "例題 113 Q3、115 A7；做單元 5 小考",
     "link": "notes/discrete.html#u5-3"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：檔案系統、目錄、開檔表、I/O 方式",
     "read": "先讀觀念課 5.0，再讀教材 5.1、5.5",
     "practice": "例題 114 Q5a、112 Q7、111 Q5、104 Q6(1)、105 Q2、107 Q3",
     "link": "notes/os.html#u5-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈數論：gcd 與線性組合〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u5-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈置換、thrashing、二維陣列的 page fault〉的重點，寫不出來就重看",
     "link": "notes/os.html#u4-3"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "多執行緒：fixed 與 data-dependent 切換",
      "read": "先讀觀念課 6.0，再讀教材 6.1",
      "practice": "例題 114 Q5",
      "link": "notes/arch.html#u6-0"
     }
    },
    "title": "數論：質數、同餘、Fermat｜多執行緒：fixed 與 data-dependent 切換｜檔案系統、目錄、開檔表、I/O 方式"
   },
   "id": "d21"
  },
  {
   "phase": "foundation",
   "title": "第 4 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d22"
  },
  {
   "phase": "foundation",
   "title": "群、環、體：生成元、Euler 定理、同構｜{la}｜雜湊與雜湊的理論",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "群、環、體：生成元、Euler 定理、同構",
     "read": "先讀觀念課 11.0，再讀教材單元 11：先弄懂 Z_n、Z_n* 和元素的 order",
     "practice": "例題 102 Q8、107 Q4–Q6、103 Q7–Q8、104 Q7；做單元 11 小考",
     "link": "notes/discrete.html#u11-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：雜湊與雜湊的理論",
     "read": "先讀觀念課 4.0，再讀教材單元 4（含 4.2）",
     "practice": "例題 115 Q7、104 Q2(3)、105 Q5(1)、103 Q9；做單元 4 小考",
     "link": "notes/ds.html#u4-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈數論：歐幾里得演算法與模反元素〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u5-2"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈Optimal BST 與 Huffman 編碼〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u3-4"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "多執行緒：linked list 題",
      "read": "教材 6.1",
      "practice": "例題 112 Q3；MIT 6.823 PS10 一題；做單元 6 小考",
      "link": "notes/arch.html#u6"
     }
    },
    "title": "群、環、體：生成元、Euler 定理、同構｜多執行緒：linked list 題｜雜湊與雜湊的理論"
   },
   "id": "d23"
  },
  {
   "phase": "foundation",
   "title": "鴿籠、Erdős–Szekeres、Ramsey｜{la}｜磁碟、磁碟排程與 I/O",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "鴿籠、Erdős–Szekeres、Ramsey",
     "read": "先讀觀念課 6.0，再讀教材 6.1–6.4：先想「鴿子是什麼、籠子是什麼」",
     "practice": "例題 111 Q1、114 Q4、112 Q3、115 B3、100 Q2、105 Q1、110 Q3；做單元 6 小考",
     "link": "notes/discrete.html#u6-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：磁碟、磁碟排程與 I/O",
     "read": "教材 5.2–5.4",
     "practice": "例題 111 Q7、115 Q4、110 Q2、102 Q7、114 Q5b；做單元 5 小考",
     "link": "notes/os.html#u5-2"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈數論：質數、同餘、Fermat〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u5-3"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈檔案系統、目錄、開檔表、I/O 方式〉的重點，寫不出來就重看",
     "link": "notes/os.html#u5-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "DRAM refresh",
      "read": "先讀觀念課 7.0，再讀教材 7.1",
      "practice": "例題 114 Q1、112 Q2",
      "link": "notes/arch.html#u7-0"
     }
    },
    "title": "鴿籠、Erdős–Szekeres、Ramsey｜DRAM refresh｜磁碟、磁碟排程與 I/O"
   },
   "id": "d24"
  },
  {
   "phase": "foundation",
   "title": "關係的計數、等價關係、偏序｜{la}｜圖：BFS／DFS 與 MST",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "關係的計數、等價關係、偏序",
     "read": "先讀觀念課 7.0，再讀教材 7.1、7.4–7.5：把關係想成矩陣的格子；會畫 Hasse 圖",
     "practice": "例題 113 Q7、111 Q3、100 Q7、104 Q2、102 Q7",
     "link": "notes/discrete.html#u7-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：圖：BFS／DFS 與 MST",
     "read": "先讀觀念課 5.0，再讀教材單元 5（含 5.2 BFS／DFS）",
     "practice": "例題 115 Q8、104 Q3、105 Q8、107 Q5(1)；做單元 5 小考",
     "link": "notes/ds.html#u5-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈群、環、體：生成元、Euler 定理、同構〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u11-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈雜湊與雜湊的理論〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u4-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "資料重用與迴圈順序",
      "read": "教材 7.2",
      "practice": "例題 112 Q4；做單元 7 小考",
      "link": "notes/arch.html#u7-2"
     }
    },
    "title": "關係的計數、等價關係、偏序｜資料重用與迴圈順序｜圖：BFS／DFS 與 MST"
   },
   "id": "d25"
  },
  {
   "phase": "foundation",
   "title": "函數、邏輯、布林代數、可數性｜{la}｜保護、安全、分散式與網路",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "函數、邏輯、布林代數、可數性",
     "read": "教材 7.2–7.3、7.6–7.7",
     "practice": "例題 115 A8、113 Q6、115 B2、114 Q2、100 Q5、105 Q2；做單元 7 小考",
     "link": "notes/discrete.html#u7-2"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：保護、安全、分散式與網路",
     "read": "先讀觀念課 6.0，再讀教材單元 6（含 6.2–6.3）",
     "practice": "例題 112 Q8b–c、Q9、113 Q7、101 Q5、105 Q4、107 Q4、101 Q6、102 Q8",
     "link": "notes/os.html#u6-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈鴿籠、Erdős–Szekeres、Ramsey〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u6-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈磁碟、磁碟排程與 I/O〉的重點，寫不出來就重看",
     "link": "notes/os.html#u5-2"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "GPU、VLIW、superscalar、Tomasulo",
      "read": "先讀觀念課 8.0，再讀教材 8.1–8.2、8.5",
      "practice": "例題 113 Q2、114 Q6、107 Q6、105 Q1",
      "link": "notes/arch.html#u8-0"
     }
    },
    "title": "函數、邏輯、布林代數、可數性｜GPU、VLIW、superscalar、Tomasulo｜保護、安全、分散式與網路"
   },
   "id": "d26"
  },
  {
   "phase": "foundation",
   "title": "第 5 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d27"
  },
  {
   "phase": "foundation",
   "title": "有限狀態機｜{la}｜B-tree、heap 家族、treap",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "有限狀態機",
     "read": "先讀觀念課 8.0，再讀教材單元 8：狀態＝需要記住的資訊",
     "practice": "例題 111 Q2、114 Q5；做單元 8 小考",
     "link": "notes/discrete.html#u8-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：B-tree、heap 家族、treap",
     "read": "先讀觀念課 7.0，再讀教材 7.2–7.5",
     "practice": "例題 101 Q9、107 Q6、104 Q4、105 Q5(2)、103 Q8；做單元 7 小考",
     "link": "notes/ds.html#u7-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈關係的計數、等價關係、偏序〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u7-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈圖：BFS／DFS 與 MST〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u5-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "記憶體一致性與多處理器",
      "read": "教材 8.3–8.4",
      "practice": "例題 112 Q5、107 Q5、101 Q7；做單元 8 小考",
      "link": "notes/arch.html#u8-3"
     }
    },
    "title": "有限狀態機｜記憶體一致性與多處理器｜B-tree、heap 家族、treap"
   },
   "id": "d28"
  },
  {
   "phase": "foundation",
   "title": "機率與期望值｜{la}｜名詞填空總表（第一輪）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "機率與期望值",
     "read": "先讀觀念課 9.0，再讀教材單元 9",
     "practice": "例題 115 B1、A10；做單元 9 小考",
     "link": "notes/discrete.html#u9-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：名詞填空總表（第一輪）",
     "read": "教材單元 7：做成閃卡",
     "practice": "遮住答案自己填 113–115 的 30 格",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈函數、邏輯、布林代數、可數性〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u7-2"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈保護、安全、分散式與網路〉的重點，寫不出來就重看",
     "link": "notes/os.html#u6-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "ISA 與算術：二補數、浮點數的編碼與解讀",
      "read": "先讀觀念課 9.0，再讀教材 9.0–9.2：數值轉位元、位元轉數值兩個方向都要會",
      "practice": "例題 115 Q3、Q4、111 P1.1、100 Q2、103 Q2",
      "link": "notes/arch.html#u9-0"
     }
    },
    "title": "機率與期望值｜ISA 與算術：二補數、浮點數的編碼與解讀｜名詞填空總表（第一輪）"
   },
   "id": "d29"
  },
  {
   "phase": "foundation",
   "title": "圖論基礎：度數、樹、二分圖、平面圖｜{la}｜Catalan 數、遞迴式與 DP",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "圖論基礎：度數、樹、二分圖、平面圖",
     "read": "先讀觀念課 10.0，再讀教材單元 10：先背握手定理和 Euler 公式，再看三種證明套路",
     "practice": "例題 100 Q4、Q6、101 Q4、104 Q6、105 Q6、106 Q4；做單元 10 小考",
     "link": "notes/discrete.html#u10-0"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "資結：Catalan 數、遞迴式與 DP",
     "read": "先讀觀念課 6.0，再讀教材 6.1–6.2",
     "practice": "例題 114 Q4、111 Q2、112 Q4、113 Q4、Q2；做單元 6 小考",
     "link": "notes/ds.html#u6-0"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈有限狀態機〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u8-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈B-tree、heap 家族、treap〉的重點，寫不出來就重看",
     "link": "notes/ds.html#u7-0"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "MIPS 組合語言、加法器與乘法器",
      "read": "教材 9.3–9.4：陣列位址要乘 4；會寫 g、p 和進位式",
      "practice": "例題 101 Q3、102 Q2、103 Q4、101 Q8、102 Q3、101 Q4；做單元 9 小考",
      "link": "notes/arch.html#u9-mips"
     }
    },
    "title": "圖論基礎：度數、樹、二分圖、平面圖｜MIPS 組合語言、加法器與乘法器｜Catalan 數、遞迴式與 DP"
   },
   "id": "d30"
  },
  {
   "phase": "foundation",
   "title": "離散綜合小考與總回顧｜{la}｜OS 綜合小考",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散綜合小考與總回顧",
     "read": "限時 40 分鐘做綜合小考，再回看第 0 節的考題分布表",
     "practice": "錯題本最弱的 3 個單元各再做 5 題",
     "link": "notes/discrete.html#mix"
    },
    {
     "subject": "la",
     "time": "下午",
     "lane": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS：OS 綜合小考",
     "read": "限時",
     "practice": "教材「綜合小考」＋資結各單元小考的錯題",
     "link": "notes/os.html#mix"
    }
   ],
   "review": [
    {
     "subject": "dm",
     "text": "不看答案重做〈機率與期望值〉的小考（約 3 天前學的）",
     "link": "notes/discrete.html#u9-0"
    },
    {
     "lane": "la"
    },
    {
     "subject": "osds",
     "text": "回想〈名詞填空總表（第一輪）〉的重點，寫不出來就重看",
     "link": "notes/os.html#u7"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    },
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結綜合小考與總回顧",
      "read": "限時",
      "practice": "教材「綜合小考」；錯題本最弱的 3 個單元",
      "link": "notes/arch.html#mix"
     }
    },
    "title": "離散綜合小考與總回顧｜計結綜合小考與總回顧｜OS 綜合小考"
   },
   "id": "d31"
  },
  {
   "phase": "foundation",
   "title": "第 6 輪複習日（週考）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：本輪錯題重做＋小考錯題",
     "read": "只看題目重做，做錯題本上今天到期的題目",
     "practice": "他校同主題考古題 10 題，限時",
     "link": "notes/method.html#quiz"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：本輪例題蓋住答案重算",
     "read": "寫一頁步驟卡：這輪學的每種題型各寫一個模板",
     "practice": "再做一次這幾天的觀念小考和「換你試試」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：一頁總整理",
     "read": "把這 4 天的內容寫成一頁重點",
     "practice": "OS 閃卡全部過一遍",
     "link": "notes/method.html#quiz"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    }
   ],
   "note": "複習日不學新東西，目標是把這輪的錯題清掉。這一天重做的是約 1 週前學的單元，正好是第二次間隔複習。",
   "tag": "週考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：本輪計算題蓋住答案重算",
      "read": "寫一頁公式卡",
      "practice": "再做一次這 4 天的單元小考",
      "link": "notes/method.html#quiz"
     }
    }
   },
   "id": "d32"
  },
  {
   "phase": "papers",
   "title": "中山 107 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 107 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 107 年＋中正 115 年",
     "read": "乙組 107 年工程數學裡的線代題（約 30 分鐘）和中正 115 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 107 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 107 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d33"
  },
  {
   "phase": "papers",
   "title": "中山 106 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 106 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 106 年＋中正 114 年",
     "read": "乙組 106 年工程數學裡的線代題（約 30 分鐘）和中正 114 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 106 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 106 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d34"
  },
  {
   "phase": "papers",
   "title": "中山 105 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 105 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 105 年＋中正 113 年",
     "read": "乙組 105 年工程數學裡的線代題（約 30 分鐘）和中正 113 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 105 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 105 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d35"
  },
  {
   "phase": "papers",
   "title": "弱點補強日 1",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：錯最多的單元",
     "read": "回教材重讀該單元的例題",
     "practice": "他校同主題考古題 12 題",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：錯最多的單元",
     "read": "回教材重讀那個單元的觀念課和例題",
     "practice": "那個單元的「換你試試」和觀念小考全部重做（限時）",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：錯題重做",
     "read": "重做本階段 OS 與資結錯題",
     "practice": "手跑一次樹操作與排程",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "補強",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：cache／pipeline／分支計算特訓",
      "read": "這三類是計算大題主力",
      "practice": "Mutlu 或 COD 習題 8 題，計時",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d36"
  },
  {
   "phase": "papers",
   "title": "中山 104 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 104 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 104 年＋中正 112 年",
     "read": "乙組 104 年工程數學裡的線代題（約 30 分鐘）和中正 112 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 104 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 104 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d37"
  },
  {
   "phase": "papers",
   "title": "中山 103 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 103 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 103 年＋中正 111 年",
     "read": "乙組 103 年工程數學裡的線代題（約 30 分鐘）和中正 111 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 103 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 103 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d38"
  },
  {
   "phase": "papers",
   "title": "中山 102 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 102 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 102 年＋中正 110 年",
     "read": "乙組 102 年工程數學裡的線代題（約 30 分鐘）和中正 110 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 102 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 102 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d39"
  },
  {
   "phase": "papers",
   "title": "弱點補強日 2",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：錯最多的單元",
     "read": "回教材重讀該單元的例題",
     "practice": "他校同主題考古題 12 題",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：錯最多的單元",
     "read": "回教材重讀那個單元的觀念課和例題",
     "practice": "那個單元的「換你試試」和觀念小考全部重做（限時）",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：錯題重做",
     "read": "重做本階段 OS 與資結錯題",
     "practice": "手跑一次樹操作與排程",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "補強",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：cache／pipeline／分支計算特訓",
      "read": "這三類是計算大題主力",
      "practice": "Mutlu 或 COD 習題 8 題，計時",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d40"
  },
  {
   "phase": "papers",
   "title": "中山 101 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 101 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 101 年＋中正 109 年",
     "read": "乙組 101 年工程數學裡的線代題（約 30 分鐘）和中正 109 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 101 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 101 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d41"
  },
  {
   "phase": "papers",
   "title": "中山 100 年考古題",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 100 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "每題標出對應教材的單元"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 100 年＋中正 108 年",
     "read": "乙組 100 年工程數學裡的線代題（約 30 分鐘）和中正 108 年數學的前 50 分線代（50 分鐘），計時作答再訂正",
     "practice": "算錯的重算到對，再做教材對應單元的「換你試試」",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 100 年",
     "read": "計時作答，然後立刻訂正",
     "practice": "OS 名詞不會的加進閃卡"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "如果網站上沒有這一年，改做他校同科考古題。",
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 100 年",
      "read": "計時作答，然後立刻訂正",
      "practice": "計算題錯誤要重算到對"
     }
    }
   },
   "id": "d42"
  },
  {
   "phase": "papers",
   "title": "他校考古題日",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "他校離散數學一份（計時）",
     "read": "選題型接近的學校（如中興）",
     "practice": "訂正並記入錯題本"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中正數學整份（離散＋線代）",
     "read": "跟新考卷第二節同格式：前 50 分線代、後 50 分離散，限時 100 分鐘",
     "practice": "訂正並記入錯題本",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "他校 OS＋資結一份（計時）",
     "read": "選題型接近的學校（如中正、中興）",
     "practice": "訂正並記入錯題本"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "optional": true,
   "tag": "考古題",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "他校計組／計結一份（計時）",
      "read": "同上",
      "practice": "訂正並記入錯題本"
     }
    }
   },
   "id": "d43"
  },
  {
   "phase": "papers",
   "title": "弱點補強日 3",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：錯最多的單元",
     "read": "回教材重讀該單元的例題",
     "practice": "他校同主題考古題 12 題",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：錯最多的單元",
     "read": "回教材重讀那個單元的觀念課和例題",
     "practice": "那個單元的「換你試試」和觀念小考全部重做（限時）",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：錯題重做",
     "read": "重做本階段 OS 與資結錯題",
     "practice": "手跑一次樹操作與排程",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "補強",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：cache／pipeline／分支計算特訓",
      "read": "這三類是計算大題主力",
      "practice": "Mutlu 或 COD 習題 8 題，計時",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d44"
  },
  {
   "phase": "papers",
   "title": "重做 111 年整份（限時）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 111 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 111 年（限時重做）",
     "read": "教材讀過的題目，測的是隔了幾週還能不能獨立寫出來",
     "practice": "對照教材詳解；再挑同單元的「換你試試」2 題",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 111 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/os.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "隔了 5 週以上再做，是在練間隔複習：寫得出來才是真的會。",
   "tag": "重做",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 111 年（整份限時）",
      "read": "同上",
      "practice": "同上",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d45"
  },
  {
   "phase": "papers",
   "title": "重做 112 年整份（限時）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 112 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 112 年（限時重做）",
     "read": "教材讀過的題目，測的是隔了幾週還能不能獨立寫出來",
     "practice": "對照教材詳解；再挑同單元的「換你試試」2 題",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 112 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/os.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "隔了 5 週以上再做，是在練間隔複習：寫得出來才是真的會。",
   "tag": "重做",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 112 年（整份限時）",
      "read": "同上",
      "practice": "同上",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d46"
  },
  {
   "phase": "papers",
   "title": "重做 113 年整份（限時）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 113 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 113 年（限時重做）",
     "read": "教材讀過的題目，測的是隔了幾週還能不能獨立寫出來",
     "practice": "對照教材詳解；再挑同單元的「換你試試」2 題",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 113 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/os.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "隔了 5 週以上再做，是在練間隔複習：寫得出來才是真的會。",
   "tag": "重做",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 113 年（整份限時）",
      "read": "同上",
      "practice": "同上",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d47"
  },
  {
   "phase": "papers",
   "title": "重做 114 年整份（限時）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散數學 114 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/discrete.html#u0"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：中山乙組 114 年（限時重做）",
     "read": "教材讀過的題目，測的是隔了幾週還能不能獨立寫出來",
     "practice": "對照教材詳解；再挑同單元的「換你試試」2 題",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "作業系統與資料結構 114 年（整份限時）",
     "read": "這份已經在教材讀過，測的是能不能獨立寫出來",
     "practice": "對照教材詳解，記錄還寫不出來的題目",
     "link": "notes/os.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "隔了 5 週以上再做，是在練間隔複習：寫得出來才是真的會。",
   "tag": "重做",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計算機結構 114 年（整份限時）",
      "read": "同上",
      "practice": "同上",
      "link": "notes/arch.html#u0"
     }
    }
   },
   "id": "d48"
  },
  {
   "phase": "papers",
   "title": "錯題本一刷（上）",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散錯題全部重做",
     "read": "只看題目重做",
     "practice": "還是錯的標 ★★"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代錯題全部重做",
     "read": "只看題目重做",
     "practice": "還是錯的標 ★★",
     "link": "notes/la.html#u0",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結錯題全部重做",
     "read": "只看題目重做",
     "practice": "還是錯的標 ★★"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "複習",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結錯題全部重做",
      "read": "只看題目重做",
      "practice": "還是錯的標 ★★"
     }
    }
   },
   "id": "d49"
  },
  {
   "phase": "papers",
   "title": "錯題本一刷（下）＋公式總表",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散公式／定理總表",
     "read": "計數模型表、球放箱子表、生成函數展開表、遞迴通解表",
     "practice": "★★ 題目再做一次",
     "link": "notes/discrete.html#u1-2"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代公式／定理總表",
     "read": "行列式性質、可逆矩陣定理、特徵值性質、四大子空間、投影與最小平方",
     "practice": "★★ 題目再做一次",
     "link": "notes/la.html#u8-3",
     "spill": "la"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結比較表",
     "read": "排程、記憶體計算模板、排序複雜度、樹的旋轉",
     "practice": "★★ 題目再做一次",
     "link": "notes/ds.html#u2-1"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "複習",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結公式總表",
      "read": "CPU time、Amdahl、AMAT、位址切割、penalty、多執行緒",
      "practice": "★★ 題目再做一次",
      "link": "notes/arch.html#u1"
     }
    }
   },
   "id": "d50"
  },
  {
   "phase": "sprint",
   "title": "全真模考 #1：中山 109 年",
   "blocks": [
    {
     "subject": "osds",
     "time": "第一節",
     "title": "作業系統與資料結構 109 年",
     "read": "照簡章的考試節次與時間作答，不看書不查資料",
     "practice": "只對答案算分，不訂正"
    },
    {
     "subject": "dm",
     "time": "第二節",
     "title": "離散數學 109 年（挑一半）",
     "read": "新考卷離散和線代在同一節：挑配分加起來約 50 分的題目，限時 50 分鐘",
     "practice": "記錄分數；沒挑的題目檢討日再寫"
    },
    {
     "subject": "la",
     "time": "第二節",
     "title": "線代：教材 8.4 模擬考",
     "read": "接著離散寫，限時 50 分鐘",
     "practice": "記錄分數",
     "link": "notes/la.html#u8-4"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "模考日就是考試日的預演：第一節 OS／資結，休息後第二節離散＋線代，連午餐和休息時間都照考試那天安排。",
   "tag": "模考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "依考試時程",
      "title": "計算機結構 109 年",
      "read": "同上",
      "practice": "記錄每科分數"
     }
    }
   },
   "id": "d51"
  },
  {
   "phase": "sprint",
   "title": "模考 #1 檢討",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題；模考沒挑的題目補寫"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題（各單元的「換你試試」和變化題）",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "檢討",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：逐題檢討",
      "read": "每個錯題找出原因，回教材對應單元",
      "practice": "同主題補 5 題"
     }
    }
   },
   "id": "d52"
  },
  {
   "phase": "sprint",
   "title": "全真模考 #2：中山 108 年",
   "blocks": [
    {
     "subject": "osds",
     "time": "第一節",
     "title": "作業系統與資料結構 108 年",
     "read": "照簡章的考試節次與時間作答，不看書不查資料",
     "practice": "只對答案算分，不訂正"
    },
    {
     "subject": "dm",
     "time": "第二節",
     "title": "離散數學 108 年（挑一半）",
     "read": "新考卷離散和線代在同一節：挑配分加起來約 50 分的題目，限時 50 分鐘",
     "practice": "記錄分數；沒挑的題目檢討日再寫"
    },
    {
     "subject": "la",
     "time": "第二節",
     "title": "線代：中正 115 年數學的線代部分",
     "read": "接著離散寫，限時 50 分鐘",
     "practice": "記錄分數",
     "link": "notes/la.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "模考日就是考試日的預演：第一節 OS／資結，休息後第二節離散＋線代，連午餐和休息時間都照考試那天安排。",
   "tag": "模考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "依考試時程",
      "title": "計算機結構 108 年",
      "read": "同上",
      "practice": "記錄每科分數"
     }
    }
   },
   "id": "d53"
  },
  {
   "phase": "sprint",
   "title": "模考 #2 檢討",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題；模考沒挑的題目補寫"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題（各單元的「換你試試」和變化題）",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "檢討",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：逐題檢討",
      "read": "每個錯題找出原因，回教材對應單元",
      "practice": "同主題補 5 題"
     }
    }
   },
   "id": "d54"
  },
  {
   "phase": "sprint",
   "title": "他校模考",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "他校離散一份（計時）",
     "read": "選沒做過的一份",
     "practice": "訂正"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：各單元抽 1 題（限時）",
     "read": "從單元 1–7 的「換你試試」各抽 1 題（優先挑標「變化題」的），限時 50 分鐘",
     "practice": "訂正",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "他校 OS＋資結一份（計時）",
     "read": "選沒做過的一份",
     "practice": "訂正"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "optional": true,
   "tag": "模考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "Mutlu 期末考一份（計時）",
      "read": "ETH 考古題頁，附詳解",
      "practice": "訂正",
      "link": "notes/arch.html#res"
     }
    }
   },
   "id": "d55"
  },
  {
   "phase": "sprint",
   "title": "高頻題型速刷",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：計數＋生成函數＋遞迴 30 題",
     "read": "每題限時 5 分鐘",
     "practice": "錯的記入錯題本",
     "link": "notes/discrete.html#mix"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：計算題速刷 18 題",
     "read": "RREF、反矩陣、行列式、特徵值、對角化、最小平方各 3 題，每題限時 6 分鐘，算完都要驗算",
     "practice": "錯的記入錯題本",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS 填空 30 格＋資結手動模擬",
     "read": "排程、排序、樹、雜湊各 2 題",
     "practice": "錯的記入錯題本",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "衝刺",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：cache＋pipeline＋分支 30 題",
      "read": "每題限時 6 分鐘",
      "practice": "錯的記入錯題本",
      "link": "notes/arch.html#mix"
     }
    }
   },
   "id": "d56"
  },
  {
   "phase": "sprint",
   "title": "全真模考 #3：中山 115 年",
   "blocks": [
    {
     "subject": "osds",
     "time": "第一節",
     "title": "作業系統與資料結構 115 年",
     "read": "照簡章的考試節次與時間作答，不看書不查資料",
     "practice": "只對答案算分，不訂正"
    },
    {
     "subject": "dm",
     "time": "第二節",
     "title": "離散數學 115 年（挑一半）",
     "read": "新考卷離散和線代在同一節：挑配分加起來約 50 分的題目，限時 50 分鐘",
     "practice": "記錄分數；沒挑的題目檢討日再寫"
    },
    {
     "subject": "la",
     "time": "第二節",
     "title": "線代：中正 114 年數學的線代部分",
     "read": "接著離散寫，限時 50 分鐘",
     "practice": "記錄分數",
     "link": "notes/la.html#u0"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "note": "115 年離散改成簡答＋計算，116 年的離散部分很可能沿用。這份讀教材時看過，現在限時重考，練的是格式和速度。",
   "tag": "模考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "依考試時程",
      "title": "計算機結構 115 年",
      "read": "同上",
      "practice": "記錄每科分數"
     }
    }
   },
   "id": "d57"
  },
  {
   "phase": "sprint",
   "title": "模考 #3 檢討",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題；模考沒挑的題目補寫"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題（各單元的「換你試試」和變化題）",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結：逐題檢討",
     "read": "每個錯題找出原因，回教材對應單元",
     "practice": "同主題補 5 題"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "檢討",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結：逐題檢討",
      "read": "每個錯題找出原因，回教材對應單元",
      "practice": "同主題補 5 題"
     }
    }
   },
   "id": "d58"
  },
  {
   "phase": "sprint",
   "title": "錯題本二刷",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散 ★★ 題目",
     "read": "只做標 ★★ 的",
     "practice": "仍然錯的抄到「考前小卡」"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代 ★★ 題目",
     "read": "只做標 ★★ 的",
     "practice": "仍然錯的抄到「考前小卡」",
     "link": "notes/la.html#u0"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結 ★★ 題目",
     "read": "只做標 ★★ 的",
     "practice": "仍然錯的抄到「考前小卡」"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "複習",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結 ★★ 題目",
      "read": "只做標 ★★ 的",
      "practice": "仍然錯的抄到「考前小卡」"
     }
    }
   },
   "id": "d59"
  },
  {
   "phase": "sprint",
   "title": "公式與定理背誦",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散公式總表默寫",
     "read": "默寫後對照，漏掉的重背",
     "practice": "證明題寫作格式再看一次（數論、鴿籠、歸納）",
     "link": "notes/discrete.html#u5"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代公式與定理默寫",
     "read": "默寫後對照，漏掉的重背：行列式性質、可逆矩陣定理、特徵值性質、常見陷阱",
     "practice": "3×3 的行列式、反矩陣、特徵值各手算一題（不用計算機）",
     "link": "notes/la.html#u8-3"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS 名詞閃卡＋資結比較表默寫",
     "read": "默寫後對照，漏掉的重背",
     "practice": "樹的旋轉手畫一次",
     "link": "notes/os.html#u7"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "衝刺",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結公式總表默寫",
      "read": "默寫後對照，漏掉的重背",
      "practice": "多執行緒、DRAM refresh 各再算一題",
      "link": "notes/arch.html#u6"
     }
    }
   },
   "id": "d60"
  },
  {
   "phase": "sprint",
   "title": "限時小模考",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "離散 10 題限時（115 簡答格式）",
     "read": "從各年考古題挑沒做過或錯過的",
     "practice": "檢討"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "線代 10 題限時",
     "read": "是非題、選擇題、計算題都要有：從單元 8 和各單元例題挑沒做過或錯過的",
     "practice": "檢討",
     "link": "notes/la.html#u8"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "OS／資結 10 題限時",
     "read": "從各年考古題挑沒做過或錯過的",
     "practice": "檢討"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "optional": true,
   "tag": "模考",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "計結 10 題限時",
      "read": "同上",
      "practice": "檢討"
     }
    }
   },
   "id": "d61"
  },
  {
   "phase": "sprint",
   "title": "總整理＋準備考試用品",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "考前小卡：離散",
     "read": "整理成 1–2 頁",
     "practice": "考前兩天只看這些"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "考前小卡：線代",
     "read": "整理成 1–2 頁：步驟模板＋常見陷阱",
     "practice": "確認簡章規定：兩節都不能用計算機",
     "link": "notes/la.html#u8-3"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "考前小卡：OS／資結",
     "read": "整理成 1–2 頁",
     "practice": "準備應考證、身分證、文具"
    }
   ],
   "review": [
    {
     "text": "錯題本：重做右上角日期是今天的題目"
    },
    {
     "subject": "osds",
     "text": "OS 名詞閃卡 10 分鐘",
     "link": "notes/os.html#u7"
    }
   ],
   "tag": "衝刺",
   "legacy": {
    "blocks": {
     "la": {
      "subject": "ca",
      "time": "下午",
      "title": "考前小卡：計結",
      "read": "整理成 1–2 頁",
      "practice": "確認簡章規定：不可用計算機"
     }
    }
   },
   "id": "d62"
  }
 ],
 "pinned": [
  {
   "date": "2027-02-01",
   "phase": "final",
   "title": "考前兩天：只複習不做新題",
   "tag": "考前",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "看離散考前小卡",
     "read": "不做新題",
     "practice": "保持手感：挑 3 題簡單的計數題"
    },
    {
     "subject": "la",
     "time": "下午",
     "title": "看線代考前小卡",
     "read": "不做新題",
     "practice": "保持手感：3×3 的行列式、反矩陣、特徵值各算一題",
     "link": "notes/la.html#u8-3"
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "看 OS 閃卡與資結小卡",
     "read": "不做新題",
     "practice": "早點睡"
    }
   ],
   "id": "p20270201"
  },
  {
   "date": "2027-02-02",
   "phase": "final",
   "title": "考前一天：確認考場、早睡",
   "tag": "考前",
   "blocks": [
    {
     "subject": "dm",
     "time": "上午",
     "title": "翻一遍考前小卡",
     "read": "離散、線代、OS／資結",
     "practice": ""
    },
    {
     "subject": "",
     "time": "下午",
     "title": "確認試場、交通、應考證",
     "read": "試場資訊最晚考前 3 天開放查詢，必要時先去看考場",
     "practice": ""
    },
    {
     "subject": "osds",
     "time": "晚上",
     "title": "整理考試用品後休息",
     "read": "應考證、身分證、文具、手錶",
     "practice": "最晚 23:00 睡"
    }
   ],
   "id": "p20270202"
  }
 ],
 "tracks": [
  {
   "min": 85,
   "id": "full",
   "name": "完整計畫",
   "rest": [
    3,
    0
   ],
   "desc": "時間充足，照四個階段走：診斷 2 天、打底 30 天（照單元讀，每 5 天一次週考）、考古題 18 天、衝刺 12 天。每週休 2 天。"
  },
  {
   "min": 70,
   "id": "standard",
   "name": "標準計畫",
   "rest": [
    0
   ],
   "desc": "內容和完整計畫一樣，改成每週休 1 天把時間補回來；天數比較少時，他校考古題、他校模考這些選做日會先拿掉。"
  },
  {
   "min": 55,
   "id": "fast",
   "name": "加速計畫",
   "rest": [
    0
   ],
   "desc": "打底期照單元讀，但週考減半；考古題從 104 年做起，100–103 年有空再做。每個單元先做小考再讀，寫得出來的小節快速帶過（線代沒學過，照順序讀）。"
  },
  {
   "min": 40,
   "id": "sprint",
   "name": "衝刺計畫",
   "rest": [
    0
   ],
   "desc": "打底期兩天併一天：每個區塊先做兩個小節的小考，錯了才讀觀念課。考古題做 104–107 年，再限時重做 111–114 年，模考 2 次。★★★ 主題優先，★ 主題先跳過。"
  },
  {
   "min": 25,
   "id": "final",
   "name": "考前計畫",
   "rest": [
    0
   ],
   "desc": "打底期三到四天併一天，只讀 ★★★ 主題；以考古題帶讀：先寫題，錯的才回去讀教材。錯題本、公式總表一定要做。"
  },
  {
   "min": 0,
   "id": "last",
   "name": "最後衝刺",
   "rest": [
    0
   ],
   "desc": "不讀新單元。每天一份近年考古題（限時），寫完把錯的題目對應的教材小節讀懂；睡前背公式、翻錯題本。線代例外：還沒讀的單元照順序排在下午。"
  }
 ],
 "compress": [
  {
   "label": "取消選做日（他校考古題、他校模考、限時小模考），有空再做",
   "drop": [
    "d43",
    "d55",
    "d61"
   ]
  },
  {
   "label": "診斷考和訂正併成 1 天",
   "merge": [
    {
     "ids": [
      "d01",
      "d02"
     ],
     "title": "診斷考＋訂正：用 110 年考古題摸底",
     "tag": "考古題"
    }
   ]
  },
  {
   "label": "打底期週考減半（6 次 → 3 次）",
   "drop": [
    "d07",
    "d17",
    "d27"
   ]
  },
  {
   "label": "100、101 年考古題有空再做；錯題本一刷併成 1 天",
   "drop": [
    "d42",
    "d41"
   ],
   "merge": [
    {
     "ids": [
      "d49",
      "d50"
     ],
     "title": "錯題本一刷＋公式總表",
     "tag": "複習"
    }
   ]
  },
  {
   "label": "102、103 年考古題有空再做；弱點補強 3 天 → 2 天",
   "drop": [
    "d39",
    "d38",
    "d44"
   ]
  },
  {
   "label": "打底期兩天併一天：先做小考，錯了才讀",
   "group": {
    "ids": [
     "d03",
     "d04",
     "d05",
     "d06",
     "d08",
     "d09",
     "d10",
     "d11",
     "d13",
     "d14",
     "d15",
     "d16",
     "d18",
     "d19",
     "d20",
     "d21",
     "d23",
     "d24",
     "d25",
     "d26",
     "d28",
     "d29",
     "d30",
     "d31"
    ],
    "size": 2
   }
  },
  {
   "label": "模考 3 次 → 2 次（108 年有空再做）；週考 → 1 次；弱點補強 → 1 天",
   "drop": [
    "d53",
    "d54",
    "d12",
    "d22",
    "d40"
   ]
  },
  {
   "label": "打底期三天併一天，只讀 ★★★ 主題；104 年考古題有空再做",
   "group": {
    "ids": [
     "d03",
     "d04",
     "d05",
     "d06",
     "d08",
     "d09",
     "d10",
     "d11",
     "d13",
     "d14",
     "d15",
     "d16",
     "d18",
     "d19",
     "d20",
     "d21",
     "d23",
     "d24",
     "d25",
     "d26",
     "d28",
     "d29",
     "d30",
     "d31"
    ],
    "size": 3
   },
   "drop": [
    "d37"
   ]
  },
  {
   "label": "105、106 年考古題有空再做；高頻題速刷和公式背誦併成 1 天",
   "drop": [
    "d35",
    "d34"
   ],
   "merge": [
    {
     "ids": [
      "d56",
      "d60"
     ],
     "title": "高頻題型速刷＋公式背誦",
     "tag": "衝刺"
    }
   ]
  },
  {
   "label": "打底期四天併一天，只讀 ★★★ 主題；111 年重做有空再做",
   "group": {
    "ids": [
     "d03",
     "d04",
     "d05",
     "d06",
     "d08",
     "d09",
     "d10",
     "d11",
     "d13",
     "d14",
     "d15",
     "d16",
     "d18",
     "d19",
     "d20",
     "d21",
     "d23",
     "d24",
     "d25",
     "d26",
     "d28",
     "d29",
     "d30",
     "d31"
    ],
    "size": 4
   },
   "drop": [
    "d45"
   ]
  },
  {
   "label": "打底期改成 3 天的 ★★★ 速讀，其他時間只做考古題、錯題本、公式",
   "group": {
    "ids": [
     "d03",
     "d04",
     "d05",
     "d06",
     "d08",
     "d09",
     "d10",
     "d11",
     "d13",
     "d14",
     "d15",
     "d16",
     "d18",
     "d19",
     "d20",
     "d21",
     "d23",
     "d24",
     "d25",
     "d26",
     "d28",
     "d29",
     "d30",
     "d31"
    ],
    "size": 8
   },
   "drop": [
    "d32"
   ]
  },
  {
   "label": "診斷考取消；107 年考古題、弱點補強有空再做；★★★ 速讀 3 天 → 2 天",
   "group": {
    "ids": [
     "d03",
     "d04",
     "d05",
     "d06",
     "d08",
     "d09",
     "d10",
     "d11",
     "d13",
     "d14",
     "d15",
     "d16",
     "d18",
     "d19",
     "d20",
     "d21",
     "d23",
     "d24",
     "d25",
     "d26",
     "d28",
     "d29",
     "d30",
     "d31"
    ],
    "size": 12
   },
   "drop": [
    "d01",
    "d02",
    "d33",
    "d36"
   ]
  },
  {
   "label": "不讀新單元（★★★ 速讀取消）；112 年重做、109 年模考有空再做",
   "drop": [
    "d03",
    "d04",
    "d05",
    "d06",
    "d08",
    "d09",
    "d10",
    "d11",
    "d13",
    "d14",
    "d15",
    "d16",
    "d18",
    "d19",
    "d20",
    "d21",
    "d23",
    "d24",
    "d25",
    "d26",
    "d28",
    "d29",
    "d30",
    "d31",
    "d46",
    "d51",
    "d52"
   ]
  },
  {
   "label": "113 年重做、錯題本二刷有空再做",
   "drop": [
    "d47",
    "d59"
   ]
  }
 ],
 "lanes": {
  "la": {
   "items": [
    {
     "title": "方程組：觀念課、列運算與 RREF",
     "read": "先讀第 0 節（怎麼考、怎麼準備）和單元 1 開頭的英文用語表，再讀觀念課 1.0：列的圖與欄的圖、三種列運算、pivot、自由變數",
     "practice": "1.0 的「換你試試」T-1～T-3 自己寫完再看答案",
     "link": "notes/la.html#u1-0"
    },
    {
     "title": "方程組：解的個數、LU 分解",
     "read": "教材 1.1–1.2：先看 rank 判斷有幾個解再寫通解；LU 是把消去用的倍數存起來",
     "practice": "例題 110 Q1、102 Q3、101 Q6 先遮詳解自己做；換你試試 114 Q1 和 k、m 變化題",
     "link": "notes/la.html#u1-1"
    },
    {
     "title": "方程組：Cramer、從通解推回矩陣",
     "read": "教材 1.3–1.4",
     "practice": "例題 104 Q4、中正 115 Q5；做單元 1 觀念小考",
     "link": "notes/la.html#u1-3"
    },
    {
     "title": "矩陣：乘法的意義、反矩陣",
     "read": "觀念課 2.0（矩陣是一種變換、欄的組合、AB 不一定等於 BA）＋教材 2.1 的 [A | I] 列運算法",
     "practice": "例題 109 #16、#20、111 Q1；換你試試 113 Q2，算完一定要乘回去驗算",
     "link": "notes/la.html#u2-0"
    },
    {
     "title": "矩陣：伴隨矩陣、證明題",
     "read": "教材 2.2：伴隨矩陣、(AB) 反矩陣的順序、idempotent 的證明寫法",
     "practice": "例題 100 Q3.2、102 Q3(a)、106 Q1；換你試試 T-1、T-2",
     "link": "notes/la.html#u2-2"
    },
    {
     "title": "行列式：計算與性質",
     "read": "教材 2.3：先懂「行列式＝面積放大幾倍」，再練降階、化上三角、分區塊三種算法，最後背性質表",
     "practice": "例題中正 109 Q1、114 Q2、112 Q1；換你試試 T-1～T-3",
     "link": "notes/la.html#u2-3"
    },
    {
     "title": "行列式：可逆矩陣定理",
     "read": "教材 2.4：一張表串起行列式、rank、解的個數、特徵值",
     "practice": "例題中正 115 Q1、109 #17；做單元 2 觀念小考",
     "link": "notes/la.html#u2-4"
    },
    {
     "title": "向量空間：觀念課、判斷子空間",
     "read": "觀念課 3.0（span、獨立、基底、維度）＋教材 3.1 的三個條件",
     "practice": "例題中正 113 Q2、112 Q1(b)、109 #23；換你試試 3.1 T-1",
     "link": "notes/la.html#u3-0"
    },
    {
     "title": "向量空間：獨立、基底與維度",
     "read": "教材 3.2–3.3：都是「排成矩陣、化簡、看 pivot」",
     "practice": "例題 108 Q5、中正 115 Q3、112 Q1(e)、中正 109 Q2、110 Q2、114 Q2",
     "link": "notes/la.html#u3-2"
    },
    {
     "title": "向量空間：四大子空間、rank–nullity",
     "read": "教材 3.4：從 RREF 讀出四個子空間的基底",
     "practice": "例題中正 110 Q1、114 Q3、109 #11–#15；換你試試中正 112 Q1(a)、(f)",
     "link": "notes/la.html#u3-4"
    },
    {
     "title": "向量空間：座標與換底",
     "read": "教材 3.5：換底矩陣的方向最容易寫反，寫完代一個向量檢查",
     "practice": "例題中正 111 Q3、108 Q1；做單元 3 觀念小考",
     "link": "notes/la.html#u3-5"
    },
    {
     "title": "線性轉換：觀念課、標準矩陣",
     "read": "觀念課 4.0＋教材 4.1：基底送到哪裡，矩陣的欄就是什麼",
     "practice": "例題 102 Q3(d)、中正 114 Q1、112 Q4、109 #22",
     "link": "notes/la.html#u4-0"
    },
    {
     "title": "線性轉換：旋轉、kernel 與一對一",
     "read": "教材 4.2–4.3：旋轉的次方只要看角度；一對一就是 kernel 只有零向量",
     "practice": "例題 111 Q2、105 Q4、109 #19、中正 115 Q2",
     "link": "notes/la.html#u4-2"
    },
    {
     "title": "線性轉換：基底下的矩陣、相似",
     "read": "教材 4.4：同一個轉換換一組基底，矩陣就變成相似的矩陣",
     "practice": "例題 109 #18、中正 110 Q4（＝109 Q4）；做單元 4 觀念小考",
     "link": "notes/la.html#u4-4"
    },
    {
     "title": "特徵值：觀念課、3×3 的特徵值與特徵向量",
     "read": "觀念課 5.0＋教材 5.1：3×3 特徵多項式的公式要背",
     "practice": "例題 106 Q3、113 Q1、110 Q2；換你試試 105 Q1 和 T-2",
     "link": "notes/la.html#u5-0"
    },
    {
     "title": "特徵值：對角化、A 的 n 次方",
     "read": "教材 5.2–5.3：重根時數特徵向量夠不夠；A 的 n 次方用 P、D、P 的反矩陣來算",
     "practice": "例題 108 Q2、107 Q5、103 Q4（＝中正 111 Q4）、中正 114 Q4、100 Q4",
     "link": "notes/la.html#u5-2"
    },
    {
     "title": "特徵值：反推矩陣、馬可夫鏈",
     "read": "教材 5.4–5.5",
     "practice": "例題 115 Q4、中正 109 Q5、102 Q4",
     "link": "notes/la.html#u5-4"
    },
    {
     "title": "特徵值：性質總表",
     "read": "教材 5.6：行列式＝特徵值相乘、trace＝特徵值相加，是非題最常考",
     "practice": "例題 109 #6–#10、108 Q3、中正 113 Q4；做單元 5 觀念小考",
     "link": "notes/la.html#u5-6"
    },
    {
     "title": "內積：觀念課、角度、平面、投影",
     "read": "觀念課 6.0＋教材 6.1–6.2",
     "practice": "例題 103 Q2、103 Q3、中正 111 Q2、113 Q1、中正 108 Q2、111 Q1、108 Q5、110 Q3",
     "link": "notes/la.html#u6-0"
    },
    {
     "title": "內積：Gram–Schmidt、QR、最小平方",
     "read": "教材 6.3–6.4：最小平方就是解正規方程（normal equation）",
     "practice": "例題 103 Q5、中正 112 Q3、111 Q5、112 Q2、中正 108 Q3",
     "link": "notes/la.html#u6-3"
    },
    {
     "title": "內積：一般的內積空間",
     "read": "教材 6.5：一條一條檢查內積的條件；函數的內積是積分",
     "practice": "例題 100 Q3.1、中正 115 Q6、113 Q5；做單元 6 觀念小考",
     "link": "notes/la.html#u6-5"
    },
    {
     "title": "對稱矩陣：觀念課、正交對角化",
     "read": "觀念課 7.0＋教材 7.1–7.2：對稱矩陣不同特徵值的特徵向量互相垂直",
     "practice": "例題 100 Q3.4、中正 109 Q3、104 Q5、中正 108 Q4、115 Q4",
     "link": "notes/la.html#u7-0"
    },
    {
     "title": "對稱矩陣：SVD、說明題範本",
     "read": "教材 7.3–7.4：SVD 從 A 轉置乘 A 開始；英文說明題照範本寫",
     "practice": "例題 107 Q6、中正 115 Q7、115 Q3、中正 110 Q5、112 Q2；做單元 7 觀念小考",
     "link": "notes/la.html#u7-3"
    },
    {
     "title": "綜合：反例工具箱、是非題、選擇題",
     "read": "教材 8.0–8.3：先記住幾個反例矩陣，是非題就判斷得快",
     "practice": "8.1 中山 109 是非題、8.2 選擇題先自己做再看答案；8.4 模擬考留到模考日",
     "link": "notes/la.html#u8-0"
    }
   ],
   "review": "不看答案重做〈{title}〉的例題（{when}學的）",
   "spill": "線代的單元還沒讀完，今天下午先讀單元；原本的「{title}」有空再做。",
   "left": "線代還有 {n} 節排不進行程（從〈{title}〉開始）：用休息日或晚上補，先讀觀念課和例題。",
   "fallback": {
    "title": "線代：錯題與觀念小考重做",
    "read": "線代的單元都排完了：重做錯題本上線代的題目",
    "practice": "各單元的觀念小考再做一次",
    "link": "notes/la.html#u8"
   }
  }
 },
 "notes": [
  {
   "slug": "method",
   "title": "學習方法",
   "desc": "中山怎麼考、五個有研究支持的讀書方法、每天的流程、小考與錯題本",
   "url": "notes/method.html"
  },
  {
   "slug": "discrete",
   "subject": "dm",
   "title": "離散數學",
   "desc": "11 個單元各有觀念課，111–115 全部 48 題都有詳解：計數、排容、生成函數、遞迴、數論、鴿籠、關係、FSM、機率，加上 100–110 年考過的圖論、群論、偏序、布林代數、可數性、格子路徑",
   "url": "notes/discrete.html"
  },
  {
   "slug": "la",
   "subject": "la",
   "title": "線性代數",
   "desc": "116 年新考科，從頭教起：8 個單元各有觀念課，中山乙組工數 100–115 年的線代題、中正數學 108–115 年的線代部分全部有詳解：方程組、反矩陣與行列式、向量空間、線性轉換、特徵值與對角化、內積與最小平方、對稱矩陣與 SVD、是非題與模擬考",
   "url": "notes/la.html"
  },
  {
   "slug": "os",
   "subject": "osds",
   "title": "作業系統",
   "desc": "6 個單元各有觀念課：行程與排程（含 fork 程式追蹤）、同步、死結、記憶體（含二維陣列 page fault、記憶體配置）、儲存與 I/O（含磁碟排程、目錄、I/O 方式）、安全與分散式（含攻擊手法、事件順序）；加上 113–115 填空總表",
   "url": "notes/os.html"
  },
  {
   "slug": "ds",
   "subject": "osds",
   "title": "資料結構",
   "desc": "7 個單元各有觀念課：C 程式追蹤、排序（含下界）、樹（含運算式、Huffman）、雜湊（含理論）、圖（含 BFS／DFS）、遞迴計數與 DP、進階資料結構（紅黑樹、B-tree、heap、treap）",
   "url": "notes/ds.html"
  },
  {
   "slug": "arch",
   "subject": "ca",
   "title": "計算機結構",
   "desc": "116 年甲組不考，留著當參考：OS 的分頁、TLB、cache 跟這裡重疊。9 個單元：效能、cache、虛擬記憶體、pipeline 與 datapath、分支、多執行緒、DRAM、平行、ISA 與算術",
   "url": "notes/arch.html"
  }
 ],
 "strategy": [
  {
   "title": "116 年起考兩節，計結換成線代",
   "body": "簡章寫明甲組筆試兩節：第一節「作業系統與資料結構」、第二節「離散數學與線性代數」，總成績是兩節相加，同分時比「作業系統與資料結構」，兩節都不能用計算機。計算機結構不考了，教材留著（OS 的分頁、TLB 跟它重疊）。",
   "src": [
    0
   ]
  },
  {
   "title": "OS／資結一節就占一半",
   "body": "以前三科各占三分之一，現在 OS／資結自己就是一半，同分還先比它。這是你比較強的一節，計畫每天晚上都排，考古題期每天一份；重點是穩定、不失分，名詞閃卡每天 10 分鐘不要斷。",
   "src": [
    0
   ]
  },
  {
   "title": "線代沒有甲組考古題：用中山乙組和中正準備",
   "body": "中山乙組「工程數學」100–115 年每年都有 2–3 題線代，是資工系自己出的；中正資工「數學」前 50 分線代、後 50 分離散，跟新考卷同格式。教材把兩校的線代題全部拆成單元：中山偏計算（特徵值、對角化、反矩陣、行列式），中正偏觀念（向量空間、基底、rank）。離散和線代各占多少分簡章沒寫，先當各半。",
   "src": [
    7,
    8
   ]
  },
  {
   "title": "線代從頭學：照順序、每天下午一節",
   "body": "下午改讀線代，24 節照單元順序排，前面的單元是後面的工具（求特徵向量就是解方程組）。已經照舊行程讀過計結的天照舊顯示，線代從你下一個還沒做的讀書天開始排；單元讀完以前，考古題期下午的線代考古題先讓給還沒讀的單元。",
   "src": []
  },
  {
   "title": "離散的題型最固定",
   "body": "111–115 年的離散，計數、生成函數、遞迴每年都佔一半以上；圖論、群論 111–115 年幾乎沒考，100–107 年卻常考，教材已補上。新考卷離散只剩大約一半的時間，這三塊更要寫得又快又準。",
   "src": [
    7
   ]
  },
  {
   "title": "知道出題來源，就知道去哪裡找練習題",
   "body": "OS 的填空和觀念題幾乎都是恐龍書原文，所以把恐龍書名詞做成閃卡。線代的中山乙組 103 年和中正 111 年考了同一個 Anton《Elementary Linear Algebra》的例題矩陣，兩校都大量用課本例題，所以多做 Anton 的例題。",
   "src": [
    7,
    8
   ]
  },
  {
   "title": "111–115 拆成教材，108–109 留做模考",
   "body": "最近五年的題目用來學（每題都有詳解），100–110 年近年沒考但以前常考的題型（磁碟排程、運算式、圖論、群論、紅黑樹與 B-tree 等）也挑進教材；108、109 年先不要碰，留到一月當全真模考。110 年第一天已用來診斷。115 年離散是新格式，衝刺期再整份重考一次。",
   "src": [
    7
   ]
  },
  {
   "title": "主動回想＋間隔複習，不要重讀",
   "body": "研究評價最高的讀書方法是練習測驗和分散練習，重讀和畫重點效果最差。所以每個單元都先做小考再看答案、錯題在 3、7、14 天後各重做一次、每 5 天一次週考。",
   "src": [
    11
   ]
  },
  {
   "title": "弱科先看範例，再逐步自己做",
   "body": "新手先研究完整的解題範例學得最快，熟練後要改成自己解。離散、線代第一次讀時先看懂例題每一步，第二次遮住詳解，第三次限時獨立做。",
   "src": [
    12
   ]
  },
  {
   "title": "多報幾間當保險",
   "body": "中山資工甲組近年錄取率很低（113 學年度報名 1386 人、招 28 人，約 2%；實際到考人數通常比報名少）。中興資工甲組也考「離散數學與線性代數」，中正資工的「數學」也是線代＋離散，這次準備的線代可以一起用；注意考試日期不要撞期。",
   "src": [
    1,
    9,
    8
   ]
  },
  {
   "title": "照時數調整份量",
   "body": "這份計畫假設每天讀 8 小時左右（上午 3、下午 3、晚上 2.5）。如果白天要上課或上班，就把每天的三個區塊拆成兩天做，並優先保留線代和離散的部分。",
   "src": []
  }
 ],
 "resources": [
  {
   "subject": "dm",
   "items": [
    "Grimaldi《Discrete and Combinatorial Mathematics》：中山離散的題目風格最接近這本",
    "MIT 6.042J Mathematics for Computer Science：免費課本與影片，補觀念用",
    "本站教材：離散數學（111–115 全部題目詳解）"
   ]
  },
  {
   "subject": "la",
   "items": [
    "Anton《Elementary Linear Algebra》：中山、中正都常直接用它的例題",
    "3Blue1Brown《線性代數的本質》：用動畫建立直覺（B 站有中文字幕版）",
    "PrepareCSEMaster：資工所考生整理的中文線代筆記",
    "本站教材：線性代數（中山乙組、中正的線代題全部詳解）"
   ]
  },
  {
   "subject": "osds",
   "items": [
    "Silberschatz《Operating System Concepts》（恐龍書）：填空與觀念題來源",
    "Horowitz《Fundamentals of Data Structures in C》",
    "VisuAlgo：排序、樹、雜湊、MST 動畫"
   ]
  }
 ],
 "sources": [
  {
   "label": "中山 116 學年度碩士班考試入學簡章（PDF；資工系在第 33 頁）",
   "url": "https://exam-acad.nsysu.edu.tw/exam_netlist/pdf_file/aca_master/TXpNME1URXhObVZzWlY5aWNtbGxabDloWTJGZmJXRnpkR1Z5TWpBeU5qRXhNakE9.pdf"
  },
  {
   "label": "聯合報：中山大學碩士班招考錄取率（113 學年度）",
   "url": "https://udn.com/news/story/6925/7761404"
  },
  {
   "label": "114 資工所跨考心得（HackMD）",
   "url": "https://hackmd.io/@andychiang4105/Bka4l0Yjyg"
  },
  {
   "label": "114 資工所考試應屆四大上岸心得（HackMD）",
   "url": "https://hackmd.io/@Lunacmcs/ryO47hciJg"
  },
  {
   "label": "大碩：資工所考科怎麼準備",
   "url": "https://daso-master.blogspot.com/2023/08/blog-post.html"
  },
  {
   "label": "中山 116 學年度招生考試預定日程一覽表（PDF）",
   "url": "https://oaa.nsysu.edu.tw/static/file/3/1003/attach/28/pta_246397_7587552_11872.pdf"
  },
  {
   "label": "中山資工系：資訊工程碩士班（網頁上的考科還沒改成 116 年的，以簡章為準）",
   "url": "https://cse.nsysu.edu.tw/p/412-1205-19722.php?Lang=zh-tw"
  },
  {
   "label": "中山圖資處：碩士班歷屆考古題（資工系甲組、乙組 100–115 年）",
   "url": "https://lis.nsysu.edu.tw/p/412-1001-6014.php?Lang=zh-tw"
  },
  {
   "label": "中正資工系：碩士班歷屆考古題（「數學」＝線代＋離散）",
   "url": "https://cs.ccu.edu.tw/p/404-1094-6488.php?Lang=zh-tw"
  },
  {
   "label": "中興 116 學年度碩士班考試入學簡章（資工甲組也考離散數學與線性代數）",
   "url": "https://recruit.nchu.edu.tw/grade-exam/master/116/116M_PAPER1031.pdf"
  },
  {
   "label": "中興歷屆試題使用說明（要到圖書館查）",
   "url": "https://recruit.nchu.edu.tw/grade-exam/GradeExamQuest.aspx"
  },
  {
   "label": "Dunlosky et al. (2013) 讀書方法研究摘要",
   "url": "https://es.aft.org/sites/default/files/dunlosky_0.pdf"
  },
  {
   "label": "Worked-example effect",
   "url": "https://en.wikipedia.org/wiki/Worked-example_effect"
  }
 ],
 "papers": {
  "years": [
   115,
   114,
   113,
   112,
   111,
   110,
   109,
   108,
   107,
   106,
   105,
   104,
   103,
   102,
   101,
   100
  ],
  "roles": {
   "115": "教材＋模考 #3",
   "114": "教材",
   "113": "教材",
   "112": "教材",
   "111": "教材",
   "110": "診斷",
   "109": "模考 #1",
   "108": "模考 #2"
  },
  "note": "111–115 已拆進教材當例題，100–107、110 年近年沒考的題型也挑了一些進教材；108、109 先不要碰，留到一月當全真模考。資工系的 PDF 在圖資處考古題頁，檔名是 infoe_年度.pdf。下載時看試題上的「科目名稱」：離散、OS＋資結要寫【資工系碩士班甲組】；線代那一欄記的是【乙組】「工程數學」裡的線代題（乙組的線代題全部已經拆進線代教材），中正的「數學」在中正資工系的考古題頁。111–113 年考卷最上面印著「碩士班暨碩士在職專班招生考試試題」，那是整場考試的名稱（碩士班和在職專班同一次考），不代表這份是在職專班的題目。",
  "url": "https://lis.nsysu.edu.tw/p/412-1001-6014.php?Lang=zh-tw"
 },
 "links": [
  {
   "label": "中山 116 學年度碩士班考試入學簡章（PDF）",
   "url": "https://exam-acad.nsysu.edu.tw/exam_netlist/pdf_file/aca_master/TXpNME1URXhObVZzWlY5aWNtbGxabDloWTJGZmJXRnpkR1Z5TWpBeU5qRXhNakE9.pdf"
  },
  {
   "label": "中山圖資處：碩士班歷屆考古題",
   "url": "https://lis.nsysu.edu.tw/p/412-1001-6014.php?Lang=zh-tw"
  },
  {
   "label": "中正資工系：碩士班歷屆考古題（數學＝線代＋離散）",
   "url": "https://cs.ccu.edu.tw/p/404-1094-6488.php?Lang=zh-tw"
  },
  {
   "label": "中山資工系・資訊工程碩士班",
   "url": "https://cse.nsysu.edu.tw/p/412-1205-19722.php?Lang=zh-tw"
  },
  {
   "label": "中山教務處：116 學年度各項招生考試預定日程表",
   "url": "https://oaa.nsysu.edu.tw/p/404-1003-380074.php?Lang=zh-tw"
  },
  {
   "label": "中山招生考試系統（簡章、報名）",
   "url": "https://exam-acad.nsysu.edu.tw/"
  }
 ]
});
