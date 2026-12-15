// iPAS 淨零碳規劃管理師 官方指引與核心知識百科
const WIKI_DATA = {
  "ExamSyllabus": {
    "title": "👑 iPAS 淨零碳規劃管理師能力鑑定總覽與評鑑大綱",
    "category": "syllabus",
    "summary": "收錄經濟部 iPAS 淨零碳規劃管理師「初級（2 科）」與「中級（3 科：公告試題合併為兩大實務考科）」完整評鑑主題、題型結構與官方學習指引勘誤重點。",
    "keywords": [
      "評鑑大綱",
      "考科結構",
      "勘誤表"
    ],
    "content": "\n        <h4>一、能力鑑定考科與題型架構</h4>\n        <table style=\"width:100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.92rem;\">\n            <thead>\n                <tr style=\"background: var(--primary-light); color: var(--primary); text-align: left;\">\n                    <th style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">級別</th>\n                    <th style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">考科名稱</th>\n                    <th style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">題型配置（每科 50 題）</th>\n                    <th style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">核心評鑑範圍</th>\n                </tr>\n            </thead>\n            <tbody>\n                <tr>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\"><strong>初級</strong></td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">第一科：淨零碳規劃管理基礎概論</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">單選題 50 題</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">UNFCCC / COP 歷程、巴黎協定、國際倡議（SBTi/RE100）、CBAM、台灣 2050 淨零路徑、碳資產交易、ISO 14068-1 碳中和。</td>\n                </tr>\n                <tr>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\"><strong>初級</strong></td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">第二科：淨零碳盤查規範與程序概要</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">單選題 50 題</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">ISO 14064-1:2018 組織型溫室氣體盤查、ISO 14067:2018 產品碳足跡、PCR 產品類別規則、ISO 14040/14044 生命週期評估（LCA）。</td>\n                </tr>\n                <tr>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\"><strong>中級</strong></td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">第一科：節能減碳技術實務</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">單選 28 題 + 複選 10 題 + 題組 12 題</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">減碳路徑與熱區分析、財務決策（NPV/IRR/CPP）、公用設備節能、ESCO、ISO 50001、儲能/氫能/智慧電網、再生能源與 CPPA/T-REC。</td>\n                </tr>\n                <tr>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\"><strong>中級</strong></td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">第二科：碳管理制度實務</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">單選 28 題 + 複選 10 題 + 題組 12 題</td>\n                    <td style=\"padding: 0.65rem; border: 1px solid var(--border-color);\">氣候變遷因應法與碳費、自主減量計畫、IFRS S1/S2、GRI/SASB、TCFD/TNFD、自願減量專案與抵換、CCUS、內部碳定價、Scope 3 供應鏈管理。</td>\n                </tr>\n            </tbody>\n        </table>\n        <h4>二、官方學習指引（115.02 版）勘誤表必考修正重點</h4>\n        <ul>\n            <li><strong>考科一（P.2-32）：</strong>複循環燃氣發電機組英文縮寫更正為 <strong>CCGTs</strong>（Combined Cycle Gas Turbines，結合燃氣輪機與蒸汽輪機）。</li>\n            <li><strong>考科一（P.2-41）：</strong><strong>鈉離子電池（Na-ion）</strong>雖然不依賴鋰與鈷，但目前能量密度仍低於鋰電池。</li>\n            <li><strong>考科二（P.1-11）：</strong><strong>UNGC</strong> 全名為 The United Nations Global Compact（聯合國全球盟約）。</li>\n            <li><strong>考科二（P.1-18）：</strong>依金管會規劃，2027 年資本額 50 億～100 億之上市櫃公司（107 家）適用 IFRS 永續準則，於 <strong>2028 年</strong>報告。</li>\n            <li><strong>考科二（P.2-18）：</strong>自然碳匯自願減量專案採「展延型」者以 20 年為限（可展延 2 次，最長 <strong>40 年</strong>）；採「固定型」者則為 30 年。</li>\n        </ul>\n        "
  },
  "ISO14064_1": {
    "title": "ISO 14064-1 組織型溫室氣體盤查",
    "category": "inventory",
    "summary": "規範組織層級溫室氣體排放與移除之量化、監測、報告與查證國際標準，為企業碳盤查之核心基石。",
    "keywords": [
      "ISO 14064-1",
      "14064-1",
      "組織型溫室氣體",
      "營運控制權",
      "財務控制權",
      "股權比例",
      "基準年",
      "直接排放",
      "能源間接排放",
      "盤查報告書",
      "實質性",
      "量化"
    ],
    "content": "\n        <h4>1. 標準定位與六大排放類別（ISO 14064-1:2018）</h4>\n        <p>ISO 14064-1:2018 將組織溫室氣體排放與移除劃分為六大類別：</p>\n        <ul>\n            <li><strong>類別 1（直接溫室氣體排放與移除）：</strong>組織擁有或控制的固定燃燒源（鍋爐、發電機）、移動燃燒源（公務車）、製程排放及逸散排放（冷媒、化糞池）。</li>\n            <li><strong>類別 2（輸入能源之間接溫室氣體排放）：</strong>外購電力、蒸汽、熱力或冷能所產生的間接排放（分位置基礎法 Location-based 與市場基礎法 Market-based）。</li>\n            <li><strong>類別 3（運輸產生之間接溫室氣體排放）：</strong>上游原物料運輸、下游產品配送、員工通勤與商務差旅（非組織自有車隊）。</li>\n            <li><strong>類別 4（組織使用產品產生之間接排放）：</strong>外購商品與服務、資本財、廢棄物委外處理。</li>\n            <li><strong>類別 5（與使用組織產品相關之間接排放）：</strong>售出產品加工、使用階段能耗、產品生命終期處置。</li>\n            <li><strong>類別 6（其他來源之間接溫室氣體排放）：</strong>無法歸入上述類別之其他間接排放。</li>\n        </ul>\n        <h4>2. 盤查資訊品質五大原則</h4>\n        <p><strong>相關性（Relevance）、完整性（Completeness）、一致性（Consistency）、準確性（Accuracy）、透明度（Transparency）</strong>。</p>\n        <h4>3. 量化計算公式</h4>\n        <p>$$\\text{排放量 (tCO}_2\\text{e)} = \\text{活動數據 (Activity Data)} \\times \\text{排放係數 (Emission Factor)} \\times \\text{全球暖化潛勢 (GWP)}$$</p>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：初級考科2 學習指引 Ch.1 / 環境部《溫室氣體排放量盤查登錄及查驗管理辦法》</p>"
  },
  "ISO14067_CFP": {
    "title": "ISO 14067 產品碳足跡與生命週期評估 (LCA)",
    "category": "inventory",
    "summary": "依據生命週期評估（ISO 14040/14044）架構，量化單一商品或服務從原料取得、製造、配送、使用到廢棄處理之溫室氣體排放總量。",
    "keywords": [
      "ISO 14067",
      "14067",
      "產品碳足跡",
      "CFP",
      "PCR",
      "產品類別規則",
      "LCA",
      "生命週期",
      "搖籃到墳墓",
      "搖籃到大門",
      "功能單位",
      "宣告單位",
      "截斷原則"
    ],
    "content": "\n        <h4>1. 生命週期評估（LCA）四大階段（ISO 14040 / 14044）</h4>\n        <ol>\n            <li><strong>目標與範疇界定（Goal and Scope Definition）：</strong>定義功能單位/宣告單位、系統邊界與分配方法。</li>\n            <li><strong>盤查分析（Life Cycle Inventory, LCI）：</strong>繪製製程流程圖，收集原物料、能源投入與廢棄物產出之活動數據。</li>\n            <li><strong>衝擊評估（Life Cycle Impact Assessment, LCIA）：</strong>乘上各溫室氣體之 GWP 值換算為 $\\text{kg CO}_2\\text{e}$。</li>\n            <li><strong>結果闡釋（Interpretation）：</strong>進行熱點鑑別、敏感度分析與不確定性評估，提出減量建議。</li>\n        </ol>\n        <h4>2. 截斷原則（Cut-off Criteria）與數據分配</h4>\n        <p>當特定輔助材料或能源流對整體碳足跡貢獻極低（通常低於 1%）且取得困難時，可依 PCR 規定納入截斷原則考量，但所有截斷項目總和不得破壞完整性。</p>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：初級考科2 學習指引 Ch.2 / 環境部《產品碳足跡計算指引》</p>"
  },
  "ISO14068_Neutrality": {
    "title": "ISO 14068-1 碳中和實施標準與抵換原則",
    "category": "policy",
    "summary": "取代 PAS 2060 的最新國際碳中和標準，強調「先減量、再移除、最後才抵換」的嚴格減碳路徑與反漂綠揭露要求。",
    "keywords": [
      "ISO 14068",
      "14068-1",
      "碳中和",
      "Carbon Neutrality",
      "抵換",
      "Offsetting",
      "漂綠",
      "Greenwashing",
      "碳中和管理計畫"
    ],
    "content": "\n        <h4>1. ISO 14068-1:2023 核心架構</h4>\n        <p>ISO 14068-1 明確規範碳中和承諾與宣告流程：<strong>承諾碳中和 → 選擇主體與邊界 → 量化碳足跡 → 制定碳中和管理計畫 → 執行減量與移除 → 購買並註銷高品質碳信用 → 查證與公開宣告</strong>。</p>\n        <h4>2. 防止漂綠（Anti-Greenwashing）關鍵要求</h4>\n        <ul>\n            <li>未經實質減量規劃、單靠購買低價碳權不得宣稱符合 ISO 14068-1 碳中和。</li>\n            <li>碳權一經用於抵換，必須在註冊處正式「註銷（Retirement）」，確保不會被重複交易或重複計算。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：初級考科1 學習指引 Ch.2.5 / ISO 14068-1:2023</p>"
  },
  "ClimateLaw_CarbonFee": {
    "title": "氣候變遷因應法、台灣碳費制度與自主減量計畫",
    "category": "policy",
    "summary": "我國將 2050 淨零排放正式入法之最高指導法規，建立碳費徵收、自主減量優惠費率、自願減量專案與碳權交易制度。",
    "keywords": [
      "氣候變遷因應法",
      "碳費",
      "自主減量計畫",
      "優惠費率",
      "高碳洩漏",
      "先期減量",
      "自願減量專案",
      "增量抵換",
      "2.5萬公噸",
      "2050淨零"
    ],
    "content": "\n        <h4>1. 《氣候變遷因應法》核心制度</h4>\n        <ul>\n            <li><strong>法定目標：</strong>明定我國於 <strong>2050 年達成溫室氣體淨零排放</strong>，每 5 年訂定階段管制目標，並納入「氣候變遷調適」與「公正轉型」專章。</li>\n            <li><strong>碳費計算公式：</strong>\n                $$\\text{應繳碳費} = (\\text{收費排放量} - \\text{扣除額度}) \\times \\text{適用費率}$$\n            </li>\n            <li><strong>自願減量專案計入期（依官方勘誤表修正）：</strong>一般減量專案採固定型為 10 年（展延型 5 年可展延 1 次最長 10 年）；涉及自然碳匯（造林/森林經營）者，採「固定型」為 30 年，採「展延型」以 20 年為限（可展延 2 次，最長 <strong>40 年</strong>）。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科2 學習指引 Ch.1.1 & Ch.2.1 / 初級考科1 Ch.2.3</p>"
  },
  "UNFCCC_COP_CBAM": {
    "title": "國際氣候公約 (UNFCCC / 巴黎協定 / COP) 與歐盟 CBAM",
    "category": "policy",
    "summary": "全球氣候治理演進脈絡與跨境碳關稅政策，直接影響台灣出口導向製造業之國際競爭力與碳成本。",
    "keywords": [
      "UNFCCC",
      "巴黎協定",
      "Paris Agreement",
      "COP28",
      "COP29",
      "COP30",
      "NDC",
      "CBDR",
      "CBAM",
      "碳邊境",
      "碳洩漏",
      "第六條",
      "PACM"
    ],
    "content": "\n        <h4>1. 重要國際氣候公約里程碑</h4>\n        <ul>\n            <li><strong>1992 UNFCCC：</strong>目標將大氣中溫室氣體濃度穩定在防止氣候系統受到危險人為干擾的水平。</li>\n            <li><strong>2015 巴黎協定（Paris Agreement）：</strong>將全球平均氣溫升幅控制在工業化前水準以上 $2^\\circ\\text{C}$ 以內，並努力限制在 <strong>$1.5^\\circ\\text{C}$</strong> 以內。</li>\n            <li><strong>COP30（巴西貝倫）：</strong>強調從談判邁向落實與全球氣候行動動員。</li>\n        </ul>\n        <h4>2. 碳洩漏（Carbon Leakage）與 CBAM</h4>\n        <p>當一國實施嚴格碳管制，導致高排放產業外移至碳管制寬鬆國家，使全球總排放未減反增即為「碳洩漏」。歐盟 CBAM 透過對進口產品課徵等值碳邊境成本，拉平歐盟境內外廠商之碳成本競爭基礎。</p>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：初級考科1 學習指引 Ch.1.1 & Ch.2.2 / 中級考科2 Ch.1.1</p>"
  },
  "SBTi_RE100": {
    "title": "科學基礎減量目標 (SBTi) 與 RE100 倡議",
    "category": "strategy",
    "summary": "企業設定符合《巴黎協定》1.5°C 升溫路徑的減碳目標標準，以及全球再生能源百分之百採購倡議。",
    "keywords": [
      "SBTi",
      "科學基礎減量",
      "RE100",
      "近期目標",
      "淨零目標",
      "1.5°C",
      "絕對減量",
      "強度目標",
      "Scope 3",
      "40%"
    ],
    "content": "\n        <h4>1. SBTi 企業淨零標準核心原則</h4>\n        <ul>\n            <li><strong>近期目標（Near-Term Targets）：</strong>5～10 年內達成與 $1.5^\\circ\\text{C}$ 路徑一致之減量（線性年減率約 4.2%）。</li>\n            <li><strong>長期淨零目標（Long-Term Net-Zero）：</strong>最遲於 2050 年將 Scope 1、2、3 排放量削減至少 <strong>90%</strong>，殘餘 ≤10% 排放須以永久性碳移除（Carbon Removal）中和。</li>\n            <li><strong>禁止碳權抵減目標：</strong>碳信用額度（Carbon Credits）與避免排放（Avoided Emissions）不可計入 SBTi 減量進度。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科1 學習指引 Ch.1.1 & Ch.3.3 / 中級考科2 Ch.1.3</p>"
  },
  "ESG_Disclosure_IFRS_GRI_TCFD_TNFD": {
    "title": "永續揭露準則與風險框架 (IFRS S1/S2、GRI、SASB、TCFD、TNFD)",
    "category": "policy",
    "summary": "企業對外揭露氣候與自然相關財務風險、ESG 永續績效之國際主流準則體系與台灣金管會接軌規範。",
    "keywords": [
      "IFRS S1",
      "IFRS S2",
      "GRI",
      "SASB",
      "TCFD",
      "TNFD",
      "永續報告書",
      "實體風險",
      "轉型風險",
      "自然資本",
      "LEAP",
      "重大主題"
    ],
    "content": "\n        <h4>1. 國際永續揭露準則定位比較</h4>\n        <ul>\n            <li><strong>GRI 準則（GRI 3 重大主題）：</strong>由內而外評估組織營運對經濟、環境、人群的顯著衝擊，回應多元利害關係人。</li>\n            <li><strong>SASB 準則：</strong>針對 77 個特定產業，識別最可能影響企業財務狀況與營運績效的永續議題。</li>\n            <li><strong>IFRS S1 / S2：</strong>整合 TCFD 四大支柱與 SASB 產業指標，要求企業量化氣候風險對財務報表（資產、負債、現金流）的實質影響。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科2 學習指引 Ch.1.2 & Ch.1.3 / 勘誤表</p>"
  },
  "ICP_CarbonAsset": {
    "title": "內部碳定價 (ICP) 與碳資產風險管理",
    "category": "strategy",
    "summary": "企業在內部投資決策與營運管理中為碳排放設定價格訊號，將外部氣候風險內部化並建立碳資產管理機制。",
    "keywords": [
      "內部碳定價",
      "ICP",
      "影子碳價",
      "Shadow",
      "內部碳費",
      "內部碳基金",
      "碳資產",
      "碳權交易所",
      "TCX",
      "自願減量",
      "外加性"
    ],
    "content": "\n        <h4>1. 內部碳定價（ICP）三大主流模式</h4>\n        <ol>\n            <li><strong>影子碳價（Shadow Pricing）：</strong>在投資審查（CAPEX）與採購決策中假設每噸碳成本，引導資金流向低碳技術。</li>\n            <li><strong>內部碳費（Internal Carbon Fee）：</strong>依各部門碳排量實際收費，建立「內部碳基金」資助節能與再生能源專案。</li>\n            <li><strong>隱含碳價（Implicit Carbon Price）：</strong>由企業過去執行減碳專案的邊際減量成本反推而得之內部基準價格。</li>\n        </ol>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科2 學習指引 Ch.2.3 & Ch.2.4 / 初級考科1 Ch.2.4</p>"
  },
  "EnergySaving_ISO50001_ESCO": {
    "title": "公用設施節能技術、ISO 50001 與 ESCO 實務",
    "category": "tech",
    "summary": "工廠與建築核心耗能設備（空調、空壓、馬達泵浦、鍋爐、照明）之節能診斷技術、ISO 50001 能源管理系統及 ESCO 商業模式。",
    "keywords": [
      "ISO 50001",
      "ESCO",
      "ESPC",
      "EnPI",
      "能源績效指標",
      "能源基線",
      "變頻",
      "空壓",
      "冰水主機",
      "HVAC",
      "鍋爐",
      "熱點分析",
      "80/20",
      "回收年限",
      "NPV",
      "IRR",
      "CPP"
    ],
    "content": "\n        <h4>1. 碳排熱區辨識與 80/20 法則（Pareto Principle）</h4>\n        <p>盤查後優先針對占全廠能耗與排放前 80% 的關鍵設備（如冰水主機、空壓機、工業鍋爐）進行診斷，並同時評估「排放占比、企業可控程度、實際改善潛力」。</p>\n        <h4>2. 財務決策指標公式</h4>\n        <ul>\n            <li><strong>回收年限（Payback Period）：</strong>\n                $$\\text{Payback} = \\frac{\\text{淨初始投資（採購＋安裝－舊機殘值）}}{\\text{年度淨現金流入（節省電費－新增維護費＋碳效益）}}$$\n            </li>\n            <li><strong>淨現值（NPV）與內部報酬率（IRR）：</strong>考量貨幣時間價值，當 $\\text{NPV} > 0$ 且 $\\text{IRR} > \\text{資金成本率（WACC）}$ 時值得投資。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科1 學習指引 Ch.1.2, Ch.1.3 & Ch.2.1~2.5</p>"
  },
  "Renewable_GreenPower_SmartGrid": {
    "title": "再生能源導入、綠電採購 (CPPA / T-REC) 與前瞻技術",
    "category": "tech",
    "summary": "太陽光電、風力、地熱、小水力等再生能源特性比較，企業綠電採購模式（自發自用、CPPA 轉供、T-REC 憑證）與智慧電網儲能應用。",
    "keywords": [
      "再生能源",
      "太陽光電",
      "離岸風電",
      "小水力",
      "地熱",
      "CPPA",
      "購電協議",
      "T-REC",
      "再生能源憑證",
      "躉購",
      "FIT",
      "儲能",
      "ESS",
      "智慧電網",
      "需量反應",
      "氫能",
      "CCGT"
    ],
    "content": "\n        <h4>1. 企業綠電導入三大路徑</h4>\n        <ol>\n            <li><strong>自發自用（屋頂/地面型光電）：</strong>適合自有廠房且屋頂面積充足者，長期度電成本最低，但受限於場地空間與日照條件。</li>\n            <li><strong>企業購電協議（CPPA / 綠電轉供）：</strong>與再生能源發電業或售電業簽訂長期合約，鎖定電價與碳排因子，適合用電穩定且需大規模綠電之中大型製造業。</li>\n            <li><strong>再生能源憑證（T-REC）：</strong>適合租賃辦公室、用電規模較小或無法辦理轉供之據點。</li>\n        </ol>\n        <h4>2. 前瞻節能與減碳技術（勘誤表重點）</h4>\n        <ul>\n            <li><strong>複循環燃氣發電（CCGT）：</strong>結合燃氣輪機與蒸汽輪機提升發電效率。</li>\n            <li><strong>鈉離子電池（Na-ion）：</strong>不依賴鋰與鈷資源、低溫性能與安全性佳，但目前能量密度仍低於三元鋰電池。</li>\n            <li><strong>區塊鏈（DLT）：</strong>確保能源數據與碳權交易之「可追溯性（Traceability）」與防竄改。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科1 學習指引 Ch.2.5 & Ch.3.1~3.3 / 勘誤表</p>"
  },
  "SupplyChain_Scope3": {
    "title": "範疇三 (Scope 3) 盤查與永續供應鏈管理",
    "category": "strategy",
    "summary": "涵蓋企業上下游價值鏈 15 個類別之碳排盤查方法學、數據品質提升策略與供應商分級減碳議合機制。",
    "keywords": [
      "範疇三",
      "Scope 3",
      "供應鏈",
      "15個類別",
      "花費基礎法",
      "平均數據法",
      "供應商特定法",
      "議合",
      "Engagement",
      "CAPA",
      "CDP"
    ],
    "content": "\n        <h4>1. 範疇三（Scope 3）量化四大方法比較</h4>\n        <ul>\n            <li><strong>供應商特定法（Supplier-Specific Method）：</strong>直接向供應商蒐集產品碳足跡（CFP）或廠區盤查數據，精準度最高，能真實反映供應商減碳成效。</li>\n            <li><strong>混合法（Hybrid Method）：</strong>結合供應商一級活動數據與資料庫二級排放係數。</li>\n            <li><strong>平均數據法（Average-Data Method）：</strong>以採購重量、體積或運輸延噸公里乘以產業平均係數。</li>\n            <li><strong>花費基礎法（Spend-Based Method）：</strong>以採購金額乘以經濟投入产出（EEIO）排放係數，適合初期快速篩選熱點，但無法反映供應商採購綠電後的減碳成果。</li>\n        </ul>\n        <p style='margin-top:1rem; font-size:0.88rem; color:var(--text-muted);'>📖 參考出處：中級考科2 學習指引 Ch.3.1 & Ch.3.2</p>"
  }
};
