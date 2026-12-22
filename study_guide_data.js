// iPAS 淨零碳規劃管理師（初級 & 中級）官方學習指引精華與勘誤資料庫
const STUDY_GUIDE_DATA = [
  {
    "id": "errata_1",
    "subject": "mid1",
    "isErrata": true,
    "code": "中級考科一 P.2-32",
    "section": "2.5 節能相關前瞻技術",
    "title": "複循環燃氣發電機組英文縮寫勘誤（CCGTs）",
    "summary": "官方學習指引勘誤表明確修正：結合「燃氣輪機（Gas Turbine）」與「蒸汽輪機（Steam Turbine）」兩種發電機制的高效率發電技術，英文縮寫應為 <strong>CCGTs</strong>（Combined Cycle Gas Turbines），原書誤植為 CCFTs。",
    "formulas": "",
    "confusing": [
      "CCGTs（複循環燃氣發電）：先以燃氣輪機發電，再利用高溫排氣產生蒸汽推動蒸汽輪機二次發電，熱效率可達 55%～60% 以上。",
      "切勿與 CCUS（碳捕捉、利用及封存）或 CCS（碳捕捉與封存）混淆。"
    ],
    "keywords": [
      "CCGTs",
      "複循環燃氣機組",
      "官方勘誤",
      "前瞻節能技術"
    ],
    "examRefs": [
      {
        "subj": "primary_115_1_1",
        "qId": 6,
        "title": "115年第一次初級 - 第一科 第6題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 10,
        "title": "115年第一次初級 - 第一科 第10題"
      },
      {
        "subj": "primary_115_2_1",
        "qId": 36,
        "title": "115年第二次初級 - 第一科 第36題"
      }
    ]
  },
  {
    "id": "errata_2",
    "subject": "mid1",
    "isErrata": true,
    "code": "中級考科一 P.2-37 / P.2-41",
    "section": "2.5 節能相關前瞻技術",
    "title": "鈉離子電池（Na-ion）特性與全固態電池勘誤",
    "summary": "官方勘誤表修正第 10 題詳解：<strong>鈉離子電池（Na-ion）</strong>雖然不依賴稀缺的鋰與鈷金屬、具備材料成本與安全優勢，但受限於鈉離子較大的離子半徑與電位特性，<strong>目前能量密度仍低於傳統鋰離子電池</strong>。",
    "formulas": "",
    "confusing": [
      "鈉離子電池能量密度「低於」三元鋰電池，短期不會完全取代所有鋰電池，而是互補應用於定置型儲能與低速電動車。",
      "全固態電池電解液若採硫化物系，容易與空氣中的水氣與氧氣反應產生硫化氫，製程需嚴格無水無氧控制。"
    ],
    "keywords": [
      "鈉離子電池",
      "Na-ion",
      "儲能技術",
      "官方勘誤"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_1",
        "qId": 36,
        "title": "115年第二次中級 - 第一科 第36題"
      }
    ]
  },
  {
    "id": "errata_3",
    "subject": "mid2",
    "isErrata": true,
    "code": "中級考科二 P.1-18",
    "section": "1.2 國際揭露制度架構",
    "title": "金管會 IFRS 永續揭露準則適用時程勘誤",
    "summary": "官方勘誤表刪除原書重複誤植文字，確立我國上市櫃公司接軌 IFRS S1/S2 永續揭露準則時程：<strong>2027 年</strong>由實收資本額 <strong>50 億～100 億元</strong>之上市櫃公司（107 家）開始適用，並於 <strong>2028 年</strong>完成申報報告。",
    "formulas": "",
    "confusing": [
      "第一階段（2026 年適用、2027 年申報）：實收資本額達 100 億元以上之上市櫃公司。",
      "第二階段（2027 年適用、2028 年申報）：實收資本額 50 億元以上未達 100 億元之上市櫃公司（共 107 家）。",
      "第三階段（2028 年適用、2029 年申報）：其餘所有上市櫃公司。"
    ],
    "keywords": [
      "IFRS S1/S2",
      "金管會揭露時程",
      "資本額50億",
      "官方勘誤"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 5,
        "title": "115年第一次中級 - 第二科 第5題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 19,
        "title": "115年第一次中級 - 第二科 第19題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 10,
        "title": "115年第二次中級 - 第二科 第10題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 34,
        "title": "115年第二次中級 - 第二科 第34題"
      }
    ]
  },
  {
    "id": "errata_4",
    "subject": "mid2",
    "isErrata": true,
    "code": "中級考科二 P.2-18",
    "section": "2.1 國內外自願減量專案",
    "title": "自然碳匯自願減量專案計入期上限勘誤（最長 40 年）",
    "summary": "官方勘誤表將自然碳匯（造林與森林經營）專案之展延型最長計入期由 60 年更正為 <strong>40 年</strong>：採「展延型」者每次以 <strong>20 年</strong>為限（可展延 2 次，合計最長 <strong>40 年</strong>）；採「固定型」者則為 <strong>30 年</strong>。",
    "formulas": "",
    "confusing": [
      "移除類型（自然碳匯）：固定型 30 年；展延型 20 年（可展延 2 次，最長 40 年，非 60 年！）。",
      "減少或避免排放類型（能源效率/設備汰換）：固定型 10 年；展延型 5 年（可展延 2 次，最長 15 年）。"
    ],
    "keywords": [
      "自然碳匯",
      "計入期",
      "自願減量專案",
      "官方勘誤"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 7,
        "title": "115年第一次中級 - 第二科 第7題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 14,
        "title": "115年第二次中級 - 第二科 第14題"
      }
    ]
  },
  {
    "id": "errata_5",
    "subject": "mid2",
    "isErrata": true,
    "code": "中級考科二 P.1-8 / P.1-11",
    "section": "1.1 & 1.2 碳規範與倡議",
    "title": "UNGC 聯合國全球盟約與複選題勘誤",
    "summary": "官方勘誤表補充 <strong>UNGC</strong> 全名為 <strong>The United Nations Global Compact（聯合國全球盟約）</strong>，強調企業在人權、勞工、環境與反貪腐十大原則之責任與透明度；並修正第一章第 6 題答案為複選 (B)(C)。",
    "formulas": "",
    "confusing": [
      "UNGC 屬自願性企業永續倡議框架，非強制性會計準則；IFRS S1/S2 則具強制監理與財務稽核效力。"
    ],
    "keywords": [
      "UNGC",
      "聯合國全球盟約",
      "官方勘誤"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 19,
        "title": "115年第一次中級 - 第二科 第19題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 9,
        "title": "115年第二次中級 - 第二科 第9題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 10,
        "title": "115年第二次中級 - 第二科 第10題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 11,
        "title": "115年第二次中級 - 第二科 第11題"
      }
    ]
  },
  {
    "id": "mid1_1",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 1.1",
    "section": "1.1 減碳目標設定與路徑規劃",
    "title": "絕對減量目標 vs 排放強度目標與 BAU 基準線",
    "summary": "「絕對減量目標」要求目標年總排放量相較基準年實質下降，不因產量成長而放寬；「排放強度目標」則以單位產品或營收排放量為指標。「BAU（Business As Usual）」為不採取額外減碳措施下的排放成長推估曲線。",
    "formulas": "\\text{年度需減碳量} = \\text{BAU 推估排放量} - \\text{目標允許排放量}",
    "confusing": [
      "基準年應選擇「資料完整且能代表正常營運狀態」的年度，切勿刻意挑選排放量最低的異常年度。",
      "對製造業與科技業而言，範疇二電力排放占比高，BAU 推估通常以未來用電量成長與電力排碳係數變動為核心。"
    ],
    "keywords": [
      "絕對減量",
      "排放強度",
      "BAU",
      "基準年",
      "減碳路徑"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_1",
        "qId": 2,
        "title": "115年第二次中級 - 第一科 第2題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 45,
        "title": "115年第二次中級 - 第二科 第45題"
      }
    ]
  },
  {
    "id": "mid1_2",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 1.2",
    "section": "1.2 碳排熱區辨識與能源盤查",
    "title": "碳排熱區（Carbon Hotspot）與 80/20 法則診斷",
    "summary": "碳排熱區辨識旨在將資源集中於對總排放影響最關鍵的設備或製程。實務上先運用 <strong>80/20 法則（柏拉圖分析）</strong>盤點各排放源能耗占比，並同時評估「排放占比、企業可控程度、實際改善潛力」三大維度。",
    "formulas": "",
    "confusing": [
      "碳盤查回答「排了多少（結果量化）」；能源盤查回答「能源用在哪裡、如何損耗（過程診斷）」，兩者互補缺一不可。",
      "碳排熱區並非固定不變，會隨產能擴充、製程變更或設備老化而動態轉移。"
    ],
    "keywords": [
      "碳排熱區",
      "80/20法則",
      "能源盤查",
      "SCADA"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_1",
        "qId": 31,
        "title": "115年第二次中級 - 第一科 第31題"
      }
    ]
  },
  {
    "id": "mid1_3",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 1.3",
    "section": "1.3 財務決策模型與風險評估",
    "title": "NPV、IRR、碳費回收年限 (CPP) 與蒙地卡羅模擬",
    "summary": "評估減碳專案財務可行性時，須考量貨幣時間價值（NPV > 0 且 IRR > 資金成本率 WACC）。面對未來碳價與電價不確定性，應採用「情境分析」或「蒙地卡羅模擬（Monte Carlo Simulation）」評估現金流分布。",
    "formulas": "\\text{CPP} = \\frac{\\text{採購} + \\text{安裝} - \\text{舊機殘值}}{\\text{年節電費} - \\text{年增維護費} + \\text{年減碳量} \\times \\text{影子碳價}}",
    "confusing": [
      "計算淨初始投資時，必須加上安裝試車費並「扣除舊設備處分殘值」。",
      "送交投資審查會（CAPEX）時，應明確區分「現金性效益（節省電費）」與「內部影子碳價估算效益」，避免將未確定的未來外部碳費直接當成確定現金流入。"
    ],
    "keywords": [
      "NPV",
      "IRR",
      "CPP",
      "影子碳價",
      "蒙地卡羅模擬",
      "敏感度分析"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_1",
        "qId": 33,
        "title": "115年第一次中級 - 第一科 第33題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 45,
        "title": "115年第一次中級 - 第一科 第45題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 46,
        "title": "115年第一次中級 - 第一科 第46題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 47,
        "title": "115年第一次中級 - 第一科 第47題"
      }
    ]
  },
  {
    "id": "mid1_4",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 2.1",
    "section": "2.1 公用設施節能技術選用",
    "title": "空調 (HVAC)、空壓機、馬達泵浦與鍋爐四大公用節能",
    "summary": "既有建築與工廠節能改善依投入成本由低至高分為四類：<strong>操作調整 → 軟體控制 → 硬體設備更新 → 系統整合</strong>。離心式風機與泵浦導入變頻器（VFD）可大幅削減部分負載功耗。",
    "formulas": "\\frac{P_2}{P_1} = \\left(\\frac{N_2}{N_1}\\right)^3 \\quad (\\text{流體機械相似定律：轉速降 } 20\\%\\text{，理論功耗降約 } 49\\%)",
    "confusing": [
      "空壓系統節能首要步驟為「管路抓漏」與「降低不必要之吐出壓力（每降 1 kg/cm² 約省電 6%~8%）」，其次才是定速機改變頻控制。",
      "空調水側系統有效節能手段包含：冰水主機變頻、冷卻水塔風扇變頻、提高冰水出水溫度設定及熱回收利用。"
    ],
    "keywords": [
      "HVAC",
      "變頻控制",
      "空壓系統",
      "鍋爐效率",
      "相似定律"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_1",
        "qId": 6,
        "title": "115年第一次中級 - 第一科 第6題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 31,
        "title": "115年第二次中級 - 第一科 第31題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 34,
        "title": "115年第二次中級 - 第一科 第34題"
      }
    ]
  },
  {
    "id": "mid1_5",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 2.2 & 2.3",
    "section": "2.2 投資效益 & 2.3 ESCO 實務",
    "title": "ESCO 節能績效保證合約（ESPC）與量測驗證（M&V）",
    "summary": "當企業缺乏初期資本支出（CAPEX）或專業技術團隊時，可委託能源技術服務業（ESCO）簽訂 <strong>ESPC（節能績效保證合約）</strong>，由 ESCO 負責融資、設計施工並依約定比例分享節能效益。",
    "formulas": "\\text{年節約用能量 (kLOE)} = \\text{改善前用能量} - \\text{改善後用能量}",
    "confusing": [
      "節能效益計算必須在「相同基準條件（如相同稼動率、外氣溫度、生產量）」下進行基準線調整（IPMVP 量測驗證標準）。",
      "採用 ESCO 模式可大幅降低企業初期資金壓力，但企業仍須承擔營運量變動、設備配合維護等契約風險，並非「完全零風險」。"
    ],
    "keywords": [
      "ESCO",
      "ESPC",
      "量測驗證",
      "M&V",
      "CAPEX"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_1",
        "qId": 46,
        "title": "115年第二次中級 - 第一科 第46題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 22,
        "title": "115年第一次中級 - 第一科 第22題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 23,
        "title": "115年第一次中級 - 第一科 第23題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 45,
        "title": "115年第二次中級 - 第一科 第45題"
      }
    ]
  },
  {
    "id": "mid1_6",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 2.4",
    "section": "2.4 ISO 50001 能源管理系統",
    "title": "ISO 50001 能源基線（EnB）與能源績效指標（EnPI）",
    "summary": "ISO 50001 採 PDCA 持續改善循環，透過盤查識別「重大能源使用（SEU）」，建立「能源基線（EnB）」與「能源績效指標（EnPI）」，追蹤能源效率實質改善成效。",
    "formulas": "\\text{EnPI} = \\frac{\\text{實際能源消耗量}}{\\text{相關變數調整後基準值（如產量、稼動率、冷凍噸時）}}",
    "confusing": [
      "單純比較「今年與去年總用電度數」不能當作合格的 EnPI，因為產量增減會扭曲能耗表現；必須納入「相關變數（Relevant Variables）」進行常態化回歸分析。"
    ],
    "keywords": [
      "ISO 50001",
      "EnPI",
      "能源績效指標",
      "能源基線",
      "SEU"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_1",
        "qId": 13,
        "title": "115年第一次中級 - 第一科 第13題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 15,
        "title": "115年第二次中級 - 第一科 第15題"
      }
    ]
  },
  {
    "id": "mid1_7",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 2.5 & 3.1",
    "section": "2.5 前瞻技術 & 3.1 再生能源",
    "title": "智慧電網、需量反應（DR）、儲能（ESS）與再生能源特性",
    "summary": "智慧電網具備雙向電力與資訊流、分散式電源整合與自癒能力；「需量反應（DR）」透過價格訊號或抑低回饋引導用戶在尖峰時段減少用電。再生能源方面，台灣太陽能集中白天、風電集中冬季東北季風、地熱具 24 小時基載潛力。",
    "formulas": "\\text{太陽能年發電量} = \\text{容量 (kW)} \\times \\text{日均有效日照 (hr)} \\times 365 \\times \\text{系統效率}",
    "confusing": [
      "用戶端表後儲能（Behind-the-Meter ESS）三大功能：削峰填谷降低契約容量超約罰款、備援電力、搭配綠電平滑化。",
      "小水力發電利用既有圳路與水利設施落差，對環境衝擊小，但發電量仍受枯豐水期降雨變動影響。"
    ],
    "keywords": [
      "智慧電網",
      "需量反應",
      "DR",
      "儲能系統",
      "太陽光電",
      "離岸風電",
      "小水力"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_1",
        "qId": 14,
        "title": "115年第一次中級 - 第一科 第14題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 36,
        "title": "115年第一次中級 - 第一科 第36題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 17,
        "title": "115年第二次中級 - 第一科 第17題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 5,
        "title": "115年第一次初級 - 第一科 第5題"
      }
    ]
  },
  {
    "id": "mid1_8",
    "subject": "mid1",
    "isErrata": false,
    "code": "中級考科一 3.2 & 3.3",
    "section": "3.2 導入評估 & 3.3 綠電採購",
    "title": "綠電採購三模式（自發自用、CPPA 轉供、T-REC 憑證）與躉購終止",
    "summary": "企業導入綠電順序應為「先盤點用電負載曲線 → 評估屋頂自發自用 → 簽署 CPPA 轉供 → 購買 T-REC 補足」。若太陽能案場擬終止台電躉購（FIT）改轉供民營企業，須依契約規定計算終止購售電費用。",
    "formulas": "\\text{每月綠電採購量} = \\frac{\\text{年度總用電量} \\times \\text{RE 目標比例}}{12}",
    "confusing": [
      "租賃辦公室且電號為房東所有時，可透過「房東代購綠電」或「購買非捆綁 T-REC 憑證」達成 RE100。",
      "自發自用或已用於宣告減碳/RE100 之綠電憑證，不可再次轉售（避免重複計算）；國際碳權亦不可用來宣告 RE100 達成率。"
    ],
    "keywords": [
      "CPPA",
      "T-REC",
      "RE100",
      "自發自用",
      "躉購契約",
      "電證合一"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_1",
        "qId": 38,
        "title": "115年第二次中級 - 第一科 第38題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 11,
        "title": "115年第一次中級 - 第二科 第11題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 24,
        "title": "115年第二次中級 - 第一科 第24題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 25,
        "title": "115年第二次中級 - 第一科 第25題"
      }
    ]
  },
  {
    "id": "mid2_1",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 1.1",
    "section": "1.1 國內氣候政策與減碳法規",
    "title": "《氣候變遷因應法》碳費三子法與環評增量抵換",
    "summary": "我國碳費採「價格機制」，收入納入溫室氣體管理基金專款專用。徵收對象為年排達 2.5 萬公噸之電力、燃氣及製造業；提出「自主減量計畫」達成指定目標者，可適用 100 元或 50 元優惠費率。",
    "formulas": "\\text{應繳碳費} = (\\text{收費排放量} - \\text{減量額度扣抵量}) \\times \\text{適用費率}",
    "confusing": [
      "減量額度扣抵上限：國內自願減量（1:1.2）與先期減量（1:0.3）上限皆為「收費排放量之 10%」；國外認可額度上限為「5%」（且高碳洩漏風險事業不得使用國外額度）。",
      "開發行為需辦理環評且達一定規模（如火力電廠新增機組、園區開發）須辦溫室氣體增量抵換；但「高樓建築開發」依法免辦增量抵換。"
    ],
    "keywords": [
      "氣候變遷因應法",
      "碳費",
      "自主減量計畫",
      "先期減量",
      "增量抵換",
      "高碳洩漏"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 29,
        "title": "115年第一次中級 - 第二科 第29題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 48,
        "title": "115年第一次中級 - 第二科 第48題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 49,
        "title": "115年第一次中級 - 第二科 第49題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 50,
        "title": "115年第一次中級 - 第二科 第50題"
      }
    ]
  },
  {
    "id": "mid2_2",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 1.2",
    "section": "1.2 國際揭露制度架構",
    "title": "GRI 3 重大主題、SASB 產業指標與 IFRS S1/S2 雙重重大性",
    "summary": "三大揭露架構各司其職：<strong>GRI</strong> 聚焦「衝擊重大性（對外部環境與社會影響）」回應利害關係人；<strong>SASB</strong> 聚焦 77 個特定產業之「財務重大性」；<strong>IFRS S1/S2</strong> 整合 TCFD 與 SASB，要求揭露可稽核之氣候財務影響。",
    "formulas": "",
    "confusing": [
      "GRI 準則中「Shall（應）」代表強制必須遵循的要求；「Should（宜）」代表建議作法。",
      "永續數據中台架構：以 ISO 14064-1 盤查清冊為底層數據庫，向上對接 GRI 報告書、IFRS S2 財務揭露與 CDP 問卷，確保單一數據源一致性。"
    ],
    "keywords": [
      "GRI 3",
      "SASB",
      "IFRS S1",
      "IFRS S2",
      "重大性",
      "永續報告書"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 19,
        "title": "115年第一次中級 - 第二科 第19題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 4,
        "title": "115年第一次中級 - 第二科 第4題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 36,
        "title": "115年第一次中級 - 第二科 第36題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 7,
        "title": "115年第二次中級 - 第二科 第7題"
      }
    ]
  },
  {
    "id": "mid2_3",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 1.3",
    "section": "1.3 減碳倡議與準則接軌",
    "title": "SBTi 1.5°C 目標原則、TCFD 四支柱與 TNFD 自然風險（LEAP）",
    "summary": "<strong>SBTi v1.3</strong> 要求當 Scope 3 占總排放 ≥ 40% 時，必須設定範疇三減量目標，且不得用碳權抵減近期/長期目標。<strong>TCFD</strong> 涵蓋治理、策略、風險管理、指標與目標；<strong>TNFD</strong> 評估自然資本之「依賴」與「衝擊」。",
    "formulas": "",
    "confusing": [
      "TCFD 氣候風險二分法：政策法規（碳費/CBAM）、技術、市場、聲譽屬「轉型風險」；乾旱缺水、洪水颱風、海平面上升屬「實體風險」。",
      "TNFD LEAP 評估四步驟：Locate（定位生態敏感區）→ Evaluate（評估依賴與衝擊）→ Assess（評估自然風險與機會）→ Prepare（準備回應與揭露）。"
    ],
    "keywords": [
      "SBTi",
      "TCFD",
      "TNFD",
      "LEAP",
      "轉型風險",
      "實體風險"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_2",
        "qId": 12,
        "title": "115年第二次中級 - 第二科 第12題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 33,
        "title": "115年第二次中級 - 第二科 第33題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 45,
        "title": "115年第一次中級 - 第二科 第45題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 47,
        "title": "115年第一次中級 - 第二科 第47題"
      }
    ]
  },
  {
    "id": "mid2_4",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 2.1 & 2.3",
    "section": "2.1 自願減量 & 2.3 碳交易",
    "title": "外加性（Additionality）五大檢視與臺灣碳權交易所（TCX）規則",
    "summary": "減量專案必須證明「若無碳權收入誘因則不會發生」，包含法規外加性、投資/財務障礙、技術障礙等。臺灣碳權交易所（TCX）提供國內自願減量額度與國際碳權交易平台。",
    "formulas": "",
    "confusing": [
      "國內減量額度在 TCX 買入後，僅能用於「抵減碳費」或「環評增量抵換」，<strong>買方不得再次轉售（禁止次級市場炒作）</strong>。",
      "已納入碳費徵收或強制盤查之製程排放源，以及已申請 T-REC 憑證之綠電，均排除在自願減量專案之外（避免重複計算）。"
    ],
    "keywords": [
      "外加性",
      "Additionality",
      "碳權交易所",
      "TCX",
      "自願減量",
      "免確證"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 49,
        "title": "115年第一次中級 - 第二科 第49題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 15,
        "title": "115年第二次中級 - 第二科 第15題"
      }
    ]
  },
  {
    "id": "mid2_5",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 2.2",
    "section": "2.2 碳移除與負碳技術",
    "title": "自然碳匯（綠碳/藍碳/黃碳）與技術型負碳（CCUS / BECCS / DAC）",
    "summary": "實現淨零（Net Zero）殘餘排放中和須仰賴高品質「碳移除（Carbon Removal）」，包含自然為本解決方案（森林、紅樹林/海草床藍碳、土壤黃碳）及工程技術（BECCS 生質能碳捕捉封存、DAC 直接空氣捕捉）。",
    "formulas": "",
    "confusing": [
      "碳移除專案品質評估核心：<strong>永久性（Permanence）</strong>、<strong>防止碳洩漏（Leakage）</strong>、可量測與外加性。森林碳匯易受森林大火與病蟲害影響（非永久性風險較高），地質封存永久性較高。"
    ],
    "keywords": [
      "碳移除",
      "BECCS",
      "DAC",
      "CCUS",
      "藍碳",
      "永久性"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_2",
        "qId": 35,
        "title": "115年第二次中級 - 第二科 第35題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 21,
        "title": "115年第一次中級 - 第二科 第21題"
      }
    ]
  },
  {
    "id": "mid2_6",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 2.4",
    "section": "2.4 內部碳定價與碳資產管理",
    "title": "影子碳價（Shadow Price）、內部碳基金與反漂綠治理",
    "summary": "企業導入內部碳定價（ICP）將外部碳風險內部化：<strong>影子碳價</strong>用於資本支出（CAPEX）投資評估；<strong>內部碳費</strong>向各部門實際收費並成立<strong>內部碳基金</strong>專款資助減碳技術研發。",
    "formulas": "",
    "confusing": [
      "大量依賴低品質自願性碳權宣稱「碳中和」，卻未制定實質營運減量路徑，將面臨嚴重的「漂綠（Greenwashing）」法遵與聲譽風險。"
    ],
    "keywords": [
      "內部碳定價",
      "ICP",
      "影子碳價",
      "內部碳基金",
      "漂綠"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_2",
        "qId": 39,
        "title": "115年第二次中級 - 第二科 第39題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 40,
        "title": "115年第二次中級 - 第二科 第40題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 41,
        "title": "115年第二次中級 - 第二科 第41題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 42,
        "title": "115年第二次中級 - 第二科 第42題"
      }
    ]
  },
  {
    "id": "mid2_7",
    "subject": "mid2",
    "isErrata": false,
    "code": "中級考科二 3.1 & 3.2",
    "section": "3.1 Scope 3 盤查 & 3.2 供應鏈",
    "title": "Scope 3 四大計算方法與供應商分級議合（CDP / CAPA）",
    "summary": "Scope 3 量化精準度排序：<strong>供應商特定法（一級數據） > 混合法 > 平均數據法 > 花費基礎法（EEIO）</strong>。面對龐大供應鏈，應採「分級管理」，針對前 50 大高排放供應商進行深度議合與技術輔導。",
    "formulas": "",
    "confusing": [
      "若採用「花費基礎法（採購金額 × 排放係數）」，即使供應商已購買綠電減碳，帳面排放仍不會下降；必須改用「供應商特定法」才能體現減碳成果。",
      "發現供應商填報數據異常時，應要求補提原始單據、安排現場稽核並執行矯正預防措施（CAPA），而非直接終止合作。"
    ],
    "keywords": [
      "Scope 3",
      "花費基礎法",
      "供應商特定法",
      "CAPA",
      "CDP供應鏈"
    ],
    "examRefs": [
      {
        "subj": "middle_115_1_2",
        "qId": 12,
        "title": "115年第一次中級 - 第二科 第12題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 13,
        "title": "115年第一次中級 - 第二科 第13題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 41,
        "title": "115年第一次中級 - 第二科 第41題"
      },
      {
        "subj": "middle_115_1_2",
        "qId": 44,
        "title": "115年第一次中級 - 第二科 第44題"
      }
    ]
  },
  {
    "id": "pri1_1",
    "subject": "pri1",
    "isErrata": false,
    "code": "初級考科一 1.1 & 1.2",
    "section": "1.1 COP 歷程 & 1.2 治理作法",
    "title": "UNFCCC、京都議定書、巴黎協定與 COP28 / COP29 / COP30 核心決議",
    "summary": "<strong>UNFCCC（1992）</strong>旨在穩定大氣溫室氣體濃度；<strong>京都議定書（1997）</strong>採由上而下強制附件一國家減排（CDM/JI/IET）；<strong>巴黎協定（2015）</strong>改由下而上每 5 年提交 NDC，目標升溫控制在 $1.5^\\circ\\text{C}$ 內。",
    "formulas": "",
    "confusing": [
      "COP28（杜拜）：完成首次全球盤點，決議 2030 年全球再生能源容量增至「3 倍」、能源效率年改善率增至「2 倍」，並轉型脫離化石燃料。",
      "COP29（巴庫，Finance COP）：通過新氣候融資量化目標，並拍板巴黎協定第 6.4 條「巴黎協定額度機制（PACM）」。",
      "共同但有區別的責任及各自能力原則（CBDR-RC）：已開發國家應率先減排並提供發展中國家資金技術支持。"
    ],
    "keywords": [
      "UNFCCC",
      "巴黎協定",
      "NDC",
      "COP28",
      "COP29",
      "CBDR-RC",
      "PACM"
    ],
    "examRefs": [
      {
        "subj": "primary_115_2_1",
        "qId": 4,
        "title": "115年第二次初級 - 第一科 第4題"
      },
      {
        "subj": "primary_115_3_1",
        "qId": 7,
        "title": "115年第三次初級 - 第一科 第7題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 18,
        "title": "115年第一次初級 - 第一科 第18題"
      },
      {
        "subj": "primary_115_2_1",
        "qId": 2,
        "title": "115年第二次初級 - 第一科 第2題"
      }
    ]
  },
  {
    "id": "pri1_2",
    "subject": "pri1",
    "isErrata": false,
    "code": "初級考科一 1.3",
    "section": "1.3 淨零排放專有名詞解釋",
    "title": "碳中和（Carbon Neutrality）vs 淨零排放（Net Zero）vs 氣候正效益",
    "summary": "<strong>碳中和</strong>指特定主體（組織/產品/活動）在特定期間內，透過減量、移除與碳權抵換使人為排放與移除達平衡；<strong>淨零排放</strong>則要求全球或全價值鏈深度減排約 90% 以上，且僅能以永久性碳移除平衡殘餘排放。",
    "formulas": "",
    "confusing": [
      "碳彙（Carbon Sink）：能從大氣中吸收並儲存二氧化碳的天然或人工系統（如森林、海洋、土壤）。",
      "碳洩漏（Carbon Leakage）：因一國碳管制嚴格，導致高排碳產業外移至管制寬鬆國家，使全球總排放未減反增。"
    ],
    "keywords": [
      "碳中和",
      "淨零排放",
      "碳匯",
      "碳洩漏"
    ],
    "examRefs": [
      {
        "subj": "primary_115_2_1",
        "qId": 14,
        "title": "115年第二次初級 - 第一科 第14題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 23,
        "title": "115年第二次中級 - 第一科 第23題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 2,
        "title": "115年第二次中級 - 第二科 第2題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 41,
        "title": "115年第二次中級 - 第二科 第41題"
      }
    ]
  },
  {
    "id": "pri1_3",
    "subject": "pri1",
    "isErrata": false,
    "code": "初級考科一 2.1 & 2.2",
    "section": "2.1 國際倡議 & 2.2 碳稅關貿",
    "title": "歐盟 CBAM 碳邊境調整機制與國際重要永續倡議（CDP / SBTi / RE100）",
    "summary": "歐盟 <strong>CBAM</strong> 針對進口高碳排產品（水泥、鋼鐵、鋁、肥料、電力、氫氣）課徵碳邊境憑證費用，防止碳洩漏；若出口國已繳納碳費或碳稅，可提出證明扣減。",
    "formulas": "\\text{CBAM 憑證應繳金額} = (\\text{產品隱含碳排} - \\text{歐盟免費配額}) \\times \\text{EU ETS 碳價} - \\text{出口國已付碳價}",
    "confusing": [
      "金融業與資產管理集團在依 SBTi 設定減碳目標時，因 Scope 1 與 2 占比極低，應優先管理「範疇三類別 15（投融資組合）」之排放。"
    ],
    "keywords": [
      "CBAM",
      "碳邊境",
      "CDP",
      "RE100",
      "SBTi"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_2",
        "qId": 42,
        "title": "115年第二次中級 - 第二科 第42題"
      },
      {
        "subj": "middle_115_1_1",
        "qId": 38,
        "title": "115年第一次中級 - 第一科 第38題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 39,
        "title": "115年第二次中級 - 第二科 第39題"
      },
      {
        "subj": "middle_115_2_2",
        "qId": 40,
        "title": "115年第二次中級 - 第二科 第40題"
      }
    ]
  },
  {
    "id": "pri1_4",
    "subject": "pri1",
    "isErrata": false,
    "code": "初級考科一 2.3 & 2.4",
    "section": "2.3 台灣2050路徑 & 2.4 碳交易",
    "title": "臺灣 2050 淨零「四大轉型、兩大基礎」與碳費 vs 碳稅 vs ETS",
    "summary": "臺灣 2050 淨零轉型架構包含<strong>能源轉型、產業轉型、生活轉型、社會轉型</strong>四大轉型策略，以及<strong>科技研發、氣候法制</strong>兩大治理基礎。",
    "formulas": "",
    "confusing": [
      "碳稅（Tax）：固定價格、數量不確定，收入歸國庫統籌；總量管制交易（ETS）：總量固定、碳價由市場供需決定；台灣碳費（Fee）：環境行政規費，專款專用進入溫室氣體管理基金。"
    ],
    "keywords": [
      "臺灣2050淨零",
      "四大轉型",
      "兩大基礎",
      "碳稅",
      "總量管制"
    ],
    "examRefs": []
  },
  {
    "id": "pri1_5",
    "subject": "pri1",
    "isErrata": false,
    "code": "初級考科一 2.5",
    "section": "2.5 ISO 14068-1 碳中和實施標準",
    "title": "ISO 14068-1:2023 碳中和執行步驟、優先順序與抵換規範",
    "summary": "ISO 14068-1 取代 PAS 2060，規定碳中和執行必須先界定主體與邊界、量化碳足跡、制定碳中和管理計畫，並嚴格遵守<strong>「1. 減量 → 2. 移除 → 3. 抵換」</strong>之優先順序。",
    "formulas": "",
    "confusing": [
      "抵換所使用的碳權必須在註冊處正式「註銷（Retirement）」以避免重複計算，且標準不建議使用 2020 年以前產生的舊年份碳權。",
      "宣告產品碳中和後，仍須持續執行碳中和管理計畫並定期更新查證，且不代表該產品在物理上完全零排放。"
    ],
    "keywords": [
      "ISO 14068-1",
      "碳中和管理計畫",
      "註銷",
      "PAS 2060"
    ],
    "examRefs": [
      {
        "subj": "primary_115_1_1",
        "qId": 46,
        "title": "115年第一次初級 - 第一科 第46題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 47,
        "title": "115年第一次初級 - 第一科 第47題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 48,
        "title": "115年第一次初級 - 第一科 第48題"
      },
      {
        "subj": "primary_115_1_1",
        "qId": 49,
        "title": "115年第一次初級 - 第一科 第49題"
      }
    ]
  },
  {
    "id": "pri2_1",
    "subject": "pri2",
    "isErrata": false,
    "code": "初級考科二 1.1 & 1.2",
    "section": "1.1 盤查規範 & 1.2 邊界界定",
    "title": "ISO 14064-1:2018 組織邊界設定三法與六大排放類別",
    "summary": "組織邊界設定包含<strong>營運控制權法、財務控制權法、股權比例法</strong>。環境部列管事業強制採用「營運控制權法」（依工廠登記/管制編號認列 100%）；金管會永續報告書則要求與合併財務報表邊界一致。",
    "formulas": "",
    "confusing": [
      "類別 1（直接排放）：自設鍋爐、公務車、冷媒逸散、化糞池甲烷（生物質燃燒產生的 CO₂ 須單獨量化揭露，不計入類別 1 化石排放總量，但生物質燃燒或分解產生的 CH₄ 與 N₂O 仍須計入！）。",
      "類別 2（能源間接）：外購電力、外購蒸汽；類別 3～6（其他間接）：委外物流、員工通勤、商務差旅、廢棄物委外處理。"
    ],
    "keywords": [
      "ISO 14064-1",
      "營運控制權",
      "財務控制權",
      "股權比例法",
      "生質燃料",
      "六大類別"
    ],
    "examRefs": [
      {
        "subj": "middle_115_2_2",
        "qId": 46,
        "title": "115年第二次中級 - 第二科 第46題"
      },
      {
        "subj": "primary_115_2_2",
        "qId": 5,
        "title": "115年第二次初級 - 第二科 第5題"
      },
      {
        "subj": "primary_115_3_2",
        "qId": 12,
        "title": "115年第三次初級 - 第二科 第12題"
      }
    ]
  },
  {
    "id": "pri2_2",
    "subject": "pri2",
    "isErrata": false,
    "code": "初級考科二 1.3",
    "section": "1.3 溫室氣體排放量量化計算",
    "title": "活動數據優先順序、資訊品質五大原則與小數點第三位登錄規則",
    "summary": "量化計算公式為「活動數據 × 排放係數 × GWP」。活動數據取得優先順序為：<strong>連續自動監測（CEMS） > 現場實際量測/過磅紀錄 > 採購發票與財務推估</strong>。",
    "formulas": "\\text{溫室氣體總排放量（公噸 CO}_2\\text{e）} \\rightarrow \\text{依環境部辦法計算至小數點後第三位}",
    "confusing": [
      "五大資訊品質原則口訣「相完一準透」：相關性、完整性、一致性、準確性、透明度（注意：不含「可獲利性」或「經濟性」）。",
      "一級數據（Primary Data）指直接量測或特定場所取得之數據，但不一定全數為特定場所數據（例如供應商提供的實測排放係數亦屬一級數據）。"
    ],
    "keywords": [
      "活動數據",
      "排放係數",
      "GWP",
      "小數點後第三位",
      "資訊品質原則",
      "一級數據"
    ],
    "examRefs": [
      {
        "subj": "primary_115_3_2",
        "qId": 2,
        "title": "115年第三次初級 - 第二科 第2題"
      }
    ]
  },
  {
    "id": "pri2_3",
    "subject": "pri2",
    "isErrata": false,
    "code": "初級考科二 2.1",
    "section": "2.1 產品碳足跡管理與計算基礎",
    "title": "ISO 14067:2018 產品碳足跡（CFP）核心規範與溝通標準",
    "summary": "ISO 14067 專注於氣候變遷單一衝擊類別，量化商品或服務生命週期之溫室氣體排放。若為持續性生產之產品，活動數據收集期間應至少涵蓋<strong>連續 12 個月（一年）</strong>以消除季節性波動。",
    "formulas": "",
    "confusing": [
      "組織型盤查（ISO 14064-1）結果不可直接除以總產量當作產品碳足跡（ISO 14067），因為組織盤查未涵蓋原料開採與下游使用/廢棄階段。",
      "產品碳足跡計算結果中，<strong>不得扣除購買碳權抵換量</strong>；環境屬性憑證（如綠電憑證）須符合可追溯與不重複計算原則。"
    ],
    "keywords": [
      "ISO 14067",
      "產品碳足跡",
      "CFP",
      "12個月",
      "抵換禁止"
    ],
    "examRefs": [
      {
        "subj": "primary_115_1_2",
        "qId": 42,
        "title": "115年第一次初級 - 第二科 第42題"
      },
      {
        "subj": "primary_115_1_2",
        "qId": 49,
        "title": "115年第一次初級 - 第二科 第49題"
      },
      {
        "subj": "primary_115_2_1",
        "qId": 6,
        "title": "115年第二次初級 - 第一科 第6題"
      },
      {
        "subj": "primary_115_2_2",
        "qId": 35,
        "title": "115年第二次初級 - 第二科 第35題"
      }
    ]
  },
  {
    "id": "pri2_4",
    "subject": "pri2",
    "isErrata": false,
    "code": "初級考科二 2.2 & 2.3",
    "section": "2.2 系統邊界 & 2.3 PCR 規則",
    "title": "搖籃到墳墓 vs 搖籃到大門、功能單位與產品類別規則（PCR）",
    "summary": "繪製產品生命週期製程地圖（Process Map）時，首要步驟為<strong>界定系統邊界與單元過程</strong>。B2C 終端消費品採「搖籃到墳墓（功能單位）」；B2B 中間財採「搖籃到大門（宣告單位）」。",
    "formulas": "",
    "confusing": [
      "進行兩項同類產品碳足跡比較時，最重要前提是兩者必須依據<strong>同一份產品類別規則（PCR）</strong>、採用相同功能單位與系統邊界。",
      "截斷原則（Cut-off）：單一輔助材料或能源貢獻度低於門檻（通常 < 1%）時可依 PCR 排除，但必須在報告中透明揭露。"
    ],
    "keywords": [
      "搖籃到墳墓",
      "搖籃到大門",
      "PCR",
      "功能單位",
      "宣告單位",
      "截斷原則"
    ],
    "examRefs": [
      {
        "subj": "primary_115_2_2",
        "qId": 38,
        "title": "115年第二次初級 - 第二科 第38題"
      },
      {
        "subj": "primary_115_2_2",
        "qId": 42,
        "title": "115年第二次初級 - 第二科 第42題"
      },
      {
        "subj": "primary_115_3_2",
        "qId": 28,
        "title": "115年第三次初級 - 第二科 第28題"
      }
    ]
  },
  {
    "id": "pri2_5",
    "subject": "pri2",
    "isErrata": false,
    "code": "初級考科二 2.4",
    "section": "2.4 生命週期評估概念介紹",
    "title": "LCA 四階段（ISO 14040/14044）、分配原則與敏感度分析",
    "summary": "生命週期評估（LCA）分為四階段：<strong>1. 目標與範疇界定 → 2. 盤查分析（LCI） → 3. 衝擊評估（LCIA） → 4. 結果闡釋（Interpretation）</strong>。",
    "formulas": "",
    "confusing": [
      "多產品共線生產之「分配（Allocation）」優先順序：1. 盡量細分單元過程避免分配 → 2. 依物理關係（重量、熱值、體積）分配 → 3. 最後才依經濟價值（產值）分配。",
      "敏感度分析（Sensitivity Analysis）用於評估關鍵假設、分配方法或排放係數變動對最終碳足跡結果的影響程度。"
    ],
    "keywords": [
      "LCA",
      "ISO 14040",
      "LCI",
      "LCIA",
      "分配原則",
      "敏感度分析"
    ],
    "examRefs": [
      {
        "subj": "primary_115_1_2",
        "qId": 45,
        "title": "115年第一次初級 - 第二科 第45題"
      },
      {
        "subj": "primary_115_3_2",
        "qId": 32,
        "title": "115年第三次初級 - 第二科 第32題"
      },
      {
        "subj": "middle_115_2_1",
        "qId": 19,
        "title": "115年第二次中級 - 第一科 第19題"
      },
      {
        "subj": "primary_115_1_2",
        "qId": 35,
        "title": "115年第一次初級 - 第二科 第35題"
      }
    ]
  }
];
