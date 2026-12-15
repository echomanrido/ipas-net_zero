// iPAS 淨零碳規劃管理師（初級 & 中級）四冊官方學習指引與各章節專屬 SVG 流程圖／視覺圖解庫
const GUIDE_SVG_DIAGRAMS = {
  // ==================== 四冊總覽專屬主流程圖 (冊別切換時顯示於頂部) ====================
  books: {
    mid1: {
      badge: "中級考科一・核心架構總流程圖",
      title: "🏭 企業節能減碳技術實務全流程：從盤查熱區、財務決策到綠電導入",
      caption: "對應官方學習指引（考科一）第一章至第三章完整實務路徑（含勘誤表 CCGTs / 鈉離子電池重點）",
      svg: `<svg viewBox="0 0 980 280" width="100%" style="min-width:740px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="m1g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#047857"/></linearGradient>
          <linearGradient id="m1g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
          <linearGradient id="m1g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#6d28d9"/></linearGradient>
          <linearGradient id="m1g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d97706"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
          <marker id="arrM1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <rect x="8" y="8" width="964" height="264" rx="14" fill="rgba(5,150,105,0.05)" stroke="#10b981" stroke-width="1.5"/>
        <!-- Step 1 -->
        <rect x="24" y="34" width="210" height="210" rx="12" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
        <rect x="24" y="34" width="210" height="36" rx="10" fill="url(#m1g1)"/>
        <text x="129" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">Step 1｜目標設定與熱區</text>
        <text x="129" y="92" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">Ch.1.1 – 1.2 策略診斷</text>
        <text x="129" y="116" fill="#334155" font-size="11.5" text-anchor="middle">• 絕對減量 vs 強度目標</text>
        <text x="129" y="138" fill="#334155" font-size="11.5" text-anchor="middle">• BAU 基準線推估差距</text>
        <text x="129" y="160" fill="#334155" font-size="11.5" text-anchor="middle">• 80/20 法則辨識碳排熱區</text>
        <text x="129" y="182" fill="#334155" font-size="11.5" text-anchor="middle">• 排放占比 × 可控度 × 潛力</text>
        <rect x="42" y="198" width="174" height="28" rx="6" fill="#ecfdf5"/>
        <text x="129" y="216" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">產出：年度需減碳路徑圖</text>

        <line x1="234" y1="139" x2="262" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrM1)"/>

        <!-- Step 2 -->
        <rect x="268" y="34" width="210" height="210" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="268" y="34" width="210" height="36" rx="10" fill="url(#m1g2)"/>
        <text x="373" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">Step 2｜財務決策與風險</text>
        <text x="373" y="92" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">Ch.1.3 &amp; 2.2 投資評估</text>
        <text x="373" y="116" fill="#334155" font-size="11.5" text-anchor="middle">• 淨現值 NPV &gt; 0、IRR &gt; WACC</text>
        <text x="373" y="138" fill="#334155" font-size="11.5" text-anchor="middle">• 回收年限 PB vs 碳費 CPP</text>
        <text x="373" y="160" fill="#334155" font-size="11.5" text-anchor="middle">• 敏感度分析關鍵參數</text>
        <text x="373" y="182" fill="#334155" font-size="11.5" text-anchor="middle">• 蒙地卡羅模擬碳價分布</text>
        <rect x="286" y="198" width="174" height="28" rx="6" fill="#eff6ff"/>
        <text x="373" y="216" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">產出：MACC 邊際減量排序</text>

        <line x1="478" y1="139" x2="506" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrM1)"/>

        <!-- Step 3 -->
        <rect x="512" y="34" width="210" height="210" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="512" y="34" width="210" height="36" rx="10" fill="url(#m1g3)"/>
        <text x="617" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">Step 3｜節能技術與 EnMS</text>
        <text x="617" y="92" fill="#5b21b6" font-size="12.5" font-weight="bold" text-anchor="middle">Ch.2.1 – 2.5 設備與系統</text>
        <text x="617" y="116" fill="#334155" font-size="11.5" text-anchor="middle">• 空調/空壓/泵浦變頻 (P∝N³)</text>
        <text x="617" y="138" fill="#334155" font-size="11.5" text-anchor="middle">• ESCO 績效保證合約 ESPC</text>
        <text x="617" y="160" fill="#334155" font-size="11.5" text-anchor="middle">• ISO 50001 基線與 EnPI 指標</text>
        <text x="617" y="182" fill="#334155" font-size="11.5" text-anchor="middle">• 儲能 ESS / 需量反應 / CCGTs</text>
        <rect x="530" y="198" width="174" height="28" rx="6" fill="#f5f3ff"/>
        <text x="617" y="216" fill="#6d28d9" font-size="11" font-weight="bold" text-anchor="middle">產出：IPMVP 量測驗證節電</text>

        <line x1="722" y1="139" x2="750" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrM1)"/>

        <!-- Step 4 -->
        <rect x="756" y="34" width="202" height="210" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
        <rect x="756" y="34" width="202" height="36" rx="10" fill="url(#m1g4)"/>
        <text x="857" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">Step 4｜再生能源與綠電</text>
        <text x="857" y="92" fill="#92400e" font-size="12.5" font-weight="bold" text-anchor="middle">Ch.3.1 – 3.3 零碳電力</text>
        <text x="857" y="116" fill="#334155" font-size="11.5" text-anchor="middle">• 負載曲線匹配能源組合</text>
        <text x="857" y="138" fill="#334155" font-size="11.5" text-anchor="middle">• 屋頂/地面光電自發自用</text>
        <text x="857" y="160" fill="#334155" font-size="11.5" text-anchor="middle">• 企業購電協議 CPPA 轉供</text>
        <text x="857" y="182" fill="#334155" font-size="11.5" text-anchor="middle">• 再生能源憑證 T-REC 宣告</text>
        <rect x="772" y="198" width="170" height="28" rx="6" fill="#fffbeb"/>
        <text x="857" y="216" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">產出：達成 RE100 與零碳排</text>
      </svg>`
    },
    mid2: {
      badge: "中級考科二・核心治理總流程圖",
      title: "⚖️ 碳管理制度實務全流程：法遵揭露、自願減量抵換到 Scope 3 供應鏈",
      caption: "對應官方學習指引（考科二）第一章至第三章完整治理脈絡（含勘誤表 IFRS 時程 / 自然碳匯 40 年）",
      svg: `<svg viewBox="0 0 980 280" width="100%" style="min-width:740px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrM2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <rect x="8" y="8" width="964" height="264" rx="14" fill="rgba(2,132,199,0.05)" stroke="#0284c7" stroke-width="1.5"/>
        <!-- Pillar 1 -->
        <rect x="24" y="32" width="290" height="214" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="24" y="32" width="290" height="36" rx="10" fill="#0284c7"/>
        <text x="169" y="55" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">第一章｜碳規範實務與永續揭露準則</text>
        <text x="169" y="88" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">法遵強制力 × 財務揭露一致性</text>
        <text x="38" y="112" fill="#334155" font-size="11.5">• 氣候變遷因應法：2050 淨零入法 + 碳費三子法</text>
        <text x="38" y="134" fill="#334155" font-size="11.5">• 自主減量計畫：行業削減率 / 技術標竿優惠費率</text>
        <text x="38" y="156" fill="#334155" font-size="11.5">• GRI (衝擊重大性) vs SASB / IFRS S2 (財務重大性)</text>
        <text x="38" y="178" fill="#334155" font-size="11.5">• TCFD 氣候風險 (轉型/實體) &amp; TNFD 自然 LEAP</text>
        <rect x="38" y="196" width="262" height="34" rx="6" fill="#eff6ff"/>
        <text x="169" y="217" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">勘誤重點：50~100億上市櫃 2027適用/2028申報</text>

        <line x1="314" y1="139" x2="342" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrM2)"/>

        <!-- Pillar 2 -->
        <rect x="348" y="32" width="290" height="214" rx="12" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
        <rect x="348" y="32" width="290" height="36" rx="10" fill="#059669"/>
        <text x="493" y="55" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">第二章｜自願減量、負碳與碳資產管理</text>
        <text x="493" y="88" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">外加性 MRV × 內部碳定價 ICP</text>
        <text x="362" y="112" fill="#334155" font-size="11.5">• 自願減量專案：外加性檢視、微型專案免確證</text>
        <text x="362" y="134" fill="#334155" font-size="11.5">• 碳移除負碳：自然碳匯 (綠/藍/黃碳) &amp; BECCS/DAC</text>
        <text x="362" y="156" fill="#334155" font-size="11.5">• 碳交所 TCX：國內額度供抵費/環評，禁次級轉售</text>
        <text x="362" y="178" fill="#334155" font-size="11.5">• 內部碳定價：影子碳價 (CAPEX) &amp; 內部碳基金</text>
        <rect x="362" y="196" width="262" height="34" rx="6" fill="#ecfdf5"/>
        <text x="493" y="217" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">勘誤重點：自然碳匯展延型 20年×2 = 最長40年</text>

        <line x1="638" y1="139" x2="666" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrM2)"/>

        <!-- Pillar 3 -->
        <rect x="672" y="32" width="286" height="214" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
        <rect x="672" y="32" width="286" height="36" rx="10" fill="#d97706"/>
        <text x="815" y="55" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">第三章｜範疇三與永續供應鏈管理</text>
        <text x="815" y="88" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">價值鏈 15 類別 × 分級議合轉型</text>
        <text x="686" y="112" fill="#334155" font-size="11.5">• Scope 3 ≥ 40% 須依 SBTi 設定供應鏈目標</text>
        <text x="686" y="134" fill="#334155" font-size="11.5">• 精準度：供應商特定法 &gt; 混合 &gt; 平均 &gt; 花費法</text>
        <text x="686" y="156" fill="#334155" font-size="11.5">• Top 關鍵供應商分級管理 + CDP 供應鏈問卷</text>
        <text x="686" y="178" fill="#334155" font-size="11.5">• 數據異常處理：單據核對、現場稽核與 CAPA 輔導</text>
        <rect x="686" y="196" width="258" height="34" rx="6" fill="#fffbeb"/>
        <text x="815" y="217" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">目標：價值鏈透明化與低碳韌性</text>
      </svg>`
    },
    pri1: {
      badge: "初級考科一 (L11)・核心架構總流程圖",
      title: "🌍 淨零碳規劃管理基礎概論全流程：從國際氣候公約到 ISO 14068-1 碳中和",
      caption: "對應官方學習指引（初級考科一）第一章國際因應歷程至第二章淨零碳管理架構",
      svg: `<svg viewBox="0 0 980 280" width="100%" style="min-width:740px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrP1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <rect x="8" y="8" width="964" height="264" rx="14" fill="rgba(124,58,237,0.05)" stroke="#8b5cf6" stroke-width="1.5"/>
        <!-- Box 1 -->
        <rect x="24" y="34" width="212" height="210" rx="12" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="24" y="34" width="212" height="36" rx="10" fill="#7c3aed"/>
        <text x="130" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">1｜國際公約與 COP 演進</text>
        <text x="130" y="92" fill="#5b21b6" font-size="12" font-weight="bold" text-anchor="middle">Ch.1.1 – 1.3 氣候治理</text>
        <text x="36" y="115" fill="#334155" font-size="11.5">• 1992 UNFCCC：穩定溫室氣體</text>
        <text x="36" y="137" fill="#334155" font-size="11.5">• 1997 京都議定書：CDM/JI/IET</text>
        <text x="36" y="159" fill="#334155" font-size="11.5">• 2015 巴黎協定：1.5°C / NDC</text>
        <text x="36" y="181" fill="#334155" font-size="11.5">• COP28 再生能源3倍/能效2倍</text>
        <rect x="38" y="198" width="184" height="28" rx="6" fill="#f5f3ff"/>
        <text x="130" y="216" fill="#6d28d9" font-size="11" font-weight="bold" text-anchor="middle">核心原則：CBDR-RC 共同但有區別</text>

        <line x1="236" y1="139" x2="262" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrP1)"/>

        <!-- Box 2 -->
        <rect x="268" y="34" width="212" height="210" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <rect x="268" y="34" width="212" height="36" rx="10" fill="#0284c7"/>
        <text x="374" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">2｜國際倡議與碳邊境稅</text>
        <text x="374" y="92" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">Ch.2.1 – 2.2 貿易與供應鏈</text>
        <text x="280" y="115" fill="#334155" font-size="11.5">• CDP 碳揭露問卷評等 (A~D-)</text>
        <text x="280" y="137" fill="#334155" font-size="11.5">• SBTi 科學減量 &amp; RE100 綠電</text>
        <text x="280" y="159" fill="#334155" font-size="11.5">• 歐盟 CBAM：防範碳洩漏風險</text>
        <text x="280" y="181" fill="#334155" font-size="11.5">• 出口國已繳碳費可抵扣憑證</text>
        <rect x="282" y="198" width="184" height="28" rx="6" fill="#eff6ff"/>
        <text x="374" y="216" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">衝擊：鋼鐵/鋁/水泥/肥料/電/氫</text>

        <line x1="480" y1="139" x2="506" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrP1)"/>

        <!-- Box 3 -->
        <rect x="512" y="34" width="212" height="210" rx="12" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
        <rect x="512" y="34" width="212" height="36" rx="10" fill="#059669"/>
        <text x="618" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">3｜臺灣 2050 淨零與碳市場</text>
        <text x="618" y="92" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">Ch.2.3 – 2.4 國家策略</text>
        <text x="524" y="115" fill="#334155" font-size="11.5">• 四大轉型：能源/產業/生活/社會</text>
        <text x="524" y="137" fill="#334155" font-size="11.5">• 兩大基礎：科技研發/氣候法制</text>
        <text x="524" y="159" fill="#334155" font-size="11.5">• 碳費 (價格) vs 總量交易 ETS</text>
        <text x="524" y="181" fill="#334155" font-size="11.5">• 臺灣碳權交易所 TCX 平台運作</text>
        <rect x="526" y="198" width="184" height="28" rx="6" fill="#ecfdf5"/>
        <text x="618" y="216" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">關鍵：外加性、永久性、不重複計算</text>

        <line x1="724" y1="139" x2="750" y2="139" stroke="#64748b" stroke-width="2.2" marker-end="url(#arrP1)"/>

        <!-- Box 4 -->
        <rect x="756" y="34" width="202" height="210" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
        <rect x="756" y="34" width="202" height="36" rx="10" fill="#d97706"/>
        <text x="857" y="57" fill="#ffffff" font-size="13" font-weight="bold" text-anchor="middle">4｜ISO 14068-1 碳中和</text>
        <text x="857" y="92" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">Ch.2.5 實施標準</text>
        <text x="768" y="115" fill="#334155" font-size="11.5">• 取代 PAS 2060 之最新標準</text>
        <text x="768" y="137" fill="#334155" font-size="11.5">• 順序：①減量 → ②移除 → ③抵換</text>
        <text x="768" y="159" fill="#334155" font-size="11.5">• 碳權必須正式「註銷」防漂綠</text>
        <text x="768" y="181" fill="#334155" font-size="11.5">• 不建議使用 2020 年前舊額度</text>
        <rect x="770" y="198" width="174" height="28" rx="6" fill="#fffbeb"/>
        <text x="857" y="216" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">產出：碳中和管理計畫與宣告</text>
      </svg>`
    },
    pri2: {
      badge: "初級考科二 (L12)・雙標準對照總流程圖",
      title: "📊 溫室氣體盤查規範全流程：組織型 (ISO 14064-1) 與產品碳足跡 (ISO 14067)",
      caption: "對應官方學習指引（初級考科二）第一章組織碳盤查六步驟與第二章產品碳足跡 LCA 四階段",
      svg: `<svg viewBox="0 0 980 310" width="100%" style="min-width:740px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrP2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
          </marker>
        </defs>
        <!-- Top Track: ISO 14064-1 -->
        <rect x="8" y="8" width="964" height="138" rx="12" fill="rgba(5,150,105,0.06)" stroke="#059669" stroke-width="1.5"/>
        <rect x="8" y="8" width="235" height="28" rx="8" fill="#059669"/>
        <text x="125" y="27" fill="#ffffff" font-size="12.5" font-weight="bold" text-anchor="middle">第一章｜ISO 14064-1:2018 組織盤查</text>

        <rect x="24" y="48" width="170" height="84" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.4"/>
        <text x="109" y="70" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">① 邊界設定 (邊)</text>
        <text x="109" y="90" fill="#334155" font-size="11" text-anchor="middle">營運控制權 / 財務 / 股權</text>
        <text x="109" y="108" fill="#059669" font-size="11" font-weight="bold" text-anchor="middle">報告邊界：類別 1 ~ 6</text>
        <line x1="194" y1="90" x2="216" y2="90" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="220" y="48" width="170" height="84" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.4"/>
        <text x="305" y="70" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">② 排放源鑑別 (源)</text>
        <text x="305" y="90" fill="#334155" font-size="11" text-anchor="middle">固定/移動/製程/逸散</text>
        <text x="305" y="108" fill="#334155" font-size="11" text-anchor="middle">外購電力與重大間接源</text>
        <line x1="390" y1="90" x2="412" y2="90" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="416" y="48" width="175" height="84" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.4"/>
        <text x="503" y="70" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">③ 量化計算 (算)</text>
        <text x="503" y="90" fill="#334155" font-size="11" text-anchor="middle">活動數據 × 係數 × GWP</text>
        <text x="503" y="108" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">登錄至小數點後第 3 位</text>
        <line x1="591" y1="90" x2="613" y2="90" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="617" y="48" width="165" height="84" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.4"/>
        <text x="699" y="70" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">④ 報告與清冊 (報)</text>
        <text x="699" y="90" fill="#334155" font-size="11" text-anchor="middle">盤查報告書與清冊</text>
        <text x="699" y="108" fill="#334155" font-size="11" text-anchor="middle">數據品質與不確定性</text>
        <line x1="782" y1="90" x2="804" y2="90" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="808" y="48" width="148" height="84" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="882" y="70" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">⑤ 第三方查證 (查)</text>
        <text x="882" y="90" fill="#334155" font-size="11" text-anchor="middle">合理/有限保證等級</text>
        <text x="882" y="108" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">取得查證聲明書</text>

        <!-- Bottom Track: ISO 14067 & LCA -->
        <rect x="8" y="162" width="964" height="140" rx="12" fill="rgba(2,132,199,0.06)" stroke="#0284c7" stroke-width="1.5"/>
        <rect x="8" y="162" width="255" height="28" rx="8" fill="#0284c7"/>
        <text x="135" y="181" fill="#ffffff" font-size="12.5" font-weight="bold" text-anchor="middle">第二章｜ISO 14067:2018 產品碳足跡</text>

        <rect x="24" y="202" width="212" height="86" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
        <text x="130" y="224" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">LCA 1｜目標與範疇界定</text>
        <text x="130" y="244" fill="#334155" font-size="11" text-anchor="middle">依循產品類別規則 (PCR)</text>
        <text x="130" y="263" fill="#0284c7" font-size="11" font-weight="bold" text-anchor="middle">功能單位 vs 宣告單位</text>
        <line x1="236" y1="245" x2="262" y2="245" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="268" y="202" width="212" height="86" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
        <text x="374" y="224" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">LCA 2｜盤查分析 (LCI)</text>
        <text x="374" y="244" fill="#334155" font-size="11" text-anchor="middle">繪製生命週期製程地圖</text>
        <text x="374" y="263" fill="#334155" font-size="11" text-anchor="middle">搖籃到墳墓 / 搖籃到大門</text>
        <line x1="480" y1="245" x2="506" y2="245" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="512" y="202" width="212" height="86" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
        <text x="618" y="224" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">LCA 3｜衝擊評估 (LCIA)</text>
        <text x="618" y="244" fill="#334155" font-size="11" text-anchor="middle">單一氣候變遷衝擊類別</text>
        <text x="618" y="263" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">換算 kgCO₂e (禁止扣抵碳權)</text>
        <line x1="724" y1="245" x2="750" y2="245" stroke="#64748b" stroke-width="1.8" marker-end="url(#arrP2)"/>

        <rect x="756" y="202" width="200" height="86" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="856" y="224" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">LCA 4｜結果闡釋與標籤</text>
        <text x="856" y="244" fill="#334155" font-size="11" text-anchor="middle">熱點分析與敏感度檢定</text>
        <text x="856" y="263" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">申請產品碳足跡標籤</text>
      </svg>`
    }
  },

  // ==================== 各章節專屬視覺圖解 (依照 book:code 精準對應) ====================
  sections: {
    "mid1:1.1": {
      title: "📈 減碳路徑規劃與 BAU 基準線差距模型（BAU vs 目標允許排放）",
      svg: `<svg viewBox="0 0 820 240" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="232" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <!-- Axes -->
        <line x1="80" y1="195" x2="740" y2="195" stroke="#475569" stroke-width="2"/>
        <line x1="80" y1="30" x2="80" y2="195" stroke="#475569" stroke-width="2"/>
        <text x="45" y="115" fill="#334155" font-size="12" font-weight="bold" transform="rotate(-90 45,115)" text-anchor="middle">碳排放量 (tCO₂e)</text>
        <text x="110" y="215" fill="#334155" font-size="12" font-weight="bold">基準年 (2024)</text>
        <text x="410" y="215" fill="#334155" font-size="12" font-weight="bold">中期檢核點</text>
        <text x="690" y="215" fill="#334155" font-size="12" font-weight="bold">目標年 (2030)</text>
        <!-- Shaded gap area -->
        <polygon points="120,115 700,52 700,162" fill="rgba(16,185,129,0.16)"/>
        <!-- BAU Line -->
        <line x1="120" y1="115" x2="700" y2="52" stroke="#ef4444" stroke-width="3" stroke-dasharray="7,5"/>
        <circle cx="120" cy="115" r="5" fill="#0f172a"/>
        <circle cx="700" cy="52" r="5" fill="#ef4444"/>
        <text x="680" y="40" fill="#dc2626" font-size="12.5" font-weight="bold" text-anchor="end">BAU 推估情境（未採減碳措施，隨產能成長）</text>
        <!-- Target Line -->
        <line x1="120" y1="115" x2="700" y2="162" stroke="#059669" stroke-width="3.5"/>
        <circle cx="700" cy="162" r="5" fill="#059669"/>
        <text x="680" y="182" fill="#047857" font-size="12.5" font-weight="bold" text-anchor="end">目標允許排放路徑（如 SBTi 絕對減量 42%）</text>
        <!-- Gap bracket -->
        <line x1="530" y1="71" x2="530" y2="148" stroke="#0284c7" stroke-width="2.5"/>
        <rect x="425" y="96" width="210" height="28" rx="6" fill="#0284c7"/>
        <text x="530" y="114" fill="#ffffff" font-size="11.5" font-weight="bold" text-anchor="middle">年度需減碳量 = BAU − 允許排放</text>
      </svg>`
    },
    "mid1:1.2": {
      title: "🔥 碳排熱區（Carbon Hotspot）80/20 法則與三維評估矩陣",
      svg: `<svg viewBox="0 0 820 220" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="212" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <!-- Left: 80/20 Pareto -->
        <rect x="24" y="22" width="360" height="176" rx="10" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>
        <text x="204" y="46" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">柏拉圖 80/20 法則（能耗集中度分析）</text>
        <rect x="55" y="75" width="48" height="95" fill="#ef4444" rx="4"/>
        <text x="79" y="185" fill="#334155" font-size="11" text-anchor="middle">冰水主機</text>
        <rect x="118" y="100" width="48" height="70" fill="#f97316" rx="4"/>
        <text x="142" y="185" fill="#334155" font-size="11" text-anchor="middle">空壓系統</text>
        <rect x="181" y="128" width="48" height="42" fill="#eab308" rx="4"/>
        <text x="205" y="185" fill="#334155" font-size="11" text-anchor="middle">工業鍋爐</text>
        <rect x="244" y="150" width="48" height="20" fill="#94a3b8" rx="4"/>
        <text x="268" y="185" fill="#334155" font-size="11" text-anchor="middle">照明</text>
        <rect x="307" y="158" width="48" height="12" fill="#cbd5e1" rx="4"/>
        <text x="331" y="185" fill="#334155" font-size="11" text-anchor="middle">其他</text>
        <rect x="52" y="56" width="180" height="22" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
        <text x="142" y="71" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">前 20% 關鍵設備占 80% 排放</text>

        <!-- Right: 3 Dimensions -->
        <rect x="408" y="22" width="388" height="176" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="602" y="46" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">碳排熱區判定三大核心維度</text>
        <rect x="428" y="64" width="348" height="34" rx="6" fill="#ecfdf5"/>
        <text x="602" y="85" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">① 排放占比與成長趨勢（集中度與變動性）</text>
        <rect x="428" y="106" width="348" height="34" rx="6" fill="#eff6ff"/>
        <text x="602" y="127" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">② 企業管理可控程度（自有設備 vs 外部不可控）</text>
        <rect x="428" y="148" width="348" height="34" rx="6" fill="#fffbeb"/>
        <text x="602" y="169" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">③ 實際技術改善潛力與邊際減量成本 (MACC)</text>
      </svg>`
    },
    "mid1:1.3": {
      title: "💰 減碳專案財務評估流程：從現金流折現 (NPV/IRR) 到蒙地卡羅風險模擬",
      svg: `<svg viewBox="0 0 820 200" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="192" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="34" width="175" height="132" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
        <text x="109" y="60" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">1. 淨初始投資計算</text>
        <text x="109" y="88" fill="#334155" font-size="11.5" text-anchor="middle">+ 新設備採購成本</text>
        <text x="109" y="110" fill="#334155" font-size="11.5" text-anchor="middle">+ 安裝試車驗收費</text>
        <text x="109" y="132" fill="#dc2626" font-size="11.5" font-weight="bold" text-anchor="middle">− 舊設備處分殘值</text>
        <line x1="197" y1="100" x2="225" y2="100" stroke="#64748b" stroke-width="2" marker-end="url(#arr13)"/>

        <rect x="231" y="34" width="180" height="132" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="321" y="60" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">2. 年度淨現金流入</text>
        <text x="321" y="88" fill="#334155" font-size="11.5" text-anchor="middle">+ 每年節省電費/燃料費</text>
        <text x="321" y="110" fill="#dc2626" font-size="11.5" text-anchor="middle">− 每年新增維護保養費</text>
        <text x="321" y="132" fill="#059669" font-size="11.5" font-weight="bold" text-anchor="middle">+ 減碳量 × 影子碳價</text>
        <line x1="411" y1="100" x2="439" y2="100" stroke="#64748b" stroke-width="2" marker-end="url(#arr13)"/>

        <rect x="445" y="34" width="175" height="132" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="532" y="60" fill="#5b21b6" font-size="12.5" font-weight="bold" text-anchor="middle">3. 投資決策準則</text>
        <text x="532" y="88" fill="#334155" font-size="11.5" text-anchor="middle">• 回收年限 PB &amp; CPP</text>
        <text x="532" y="110" fill="#059669" font-size="11.5" font-weight="bold" text-anchor="middle">• NPV &gt; 0 具投資價值</text>
        <text x="532" y="132" fill="#334155" font-size="11.5" text-anchor="middle">• IRR &gt; 資金成本 WACC</text>
        <line x1="620" y1="100" x2="648" y2="100" stroke="#64748b" stroke-width="2" marker-end="url(#arr13)"/>

        <rect x="654" y="34" width="144" height="132" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="726" y="60" fill="#92400e" font-size="12.5" font-weight="bold" text-anchor="middle">4. 不確定性模擬</text>
        <text x="726" y="88" fill="#334155" font-size="11.5" text-anchor="middle">單變數敏感度分析</text>
        <text x="726" y="112" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">蒙地卡羅模擬</text>
        <text x="726" y="134" fill="#334155" font-size="11" text-anchor="middle">(機率分布評估風險)</text>
      </svg>`
    },
    "mid1:2.1": {
      title: "⚙️ 公用設施節能四階梯（投入成本由低至高與變頻相似定律）",
      svg: `<svg viewBox="0 0 820 190" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="182" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="30" width="172" height="130" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
        <text x="108" y="55" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">第一階：操作調整</text>
        <text x="108" y="80" fill="#334155" font-size="11.5" text-anchor="middle">零資本支出・立即可行</text>
        <text x="108" y="102" fill="#334155" font-size="11" text-anchor="middle">• 調高冰水出水溫度</text>
        <text x="108" y="122" fill="#334155" font-size="11" text-anchor="middle">• 降低空壓吐出壓力</text>
        <text x="108" y="142" fill="#334155" font-size="11" text-anchor="middle">• 空壓管路洩漏巡檢修補</text>
        <line x1="194" y1="95" x2="218" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr21)"/>

        <rect x="224" y="30" width="172" height="130" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
        <text x="310" y="55" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">第二階：軟體控制</text>
        <text x="310" y="80" fill="#334155" font-size="11.5" text-anchor="middle">自動化動態負載匹配</text>
        <text x="310" y="102" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">• 變頻控制 VFD (P ∝ N³)</text>
        <text x="310" y="122" fill="#334155" font-size="11" text-anchor="middle">• 多台主機最佳化群控</text>
        <text x="310" y="142" fill="#334155" font-size="11" text-anchor="middle">• 需量排程與感測連動</text>
        <line x1="396" y1="95" x2="420" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr21)"/>

        <rect x="426" y="30" width="172" height="130" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="512" y="55" fill="#5b21b6" font-size="12.5" font-weight="bold" text-anchor="middle">第三階：硬體更新</text>
        <text x="512" y="80" fill="#334155" font-size="11.5" text-anchor="middle">最適化設計 Optimal Sizing</text>
        <text x="512" y="102" fill="#334155" font-size="11" text-anchor="middle">• 汰換為一級能效設備</text>
        <text x="512" y="122" fill="#334155" font-size="11" text-anchor="middle">• IE4/IE5 高效率馬達</text>
        <text x="512" y="142" fill="#334155" font-size="11" text-anchor="middle">• 磁浮離心式冰水主機</text>
        <line x1="598" y1="95" x2="622" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr21)"/>

        <rect x="628" y="30" width="170" height="130" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
        <text x="713" y="55" fill="#92400e" font-size="12.5" font-weight="bold" text-anchor="middle">第四階：系統整合</text>
        <text x="713" y="80" fill="#334155" font-size="11.5" text-anchor="middle">跨系統能量流最佳化</text>
        <text x="713" y="102" fill="#334155" font-size="11" text-anchor="middle">• 鍋爐煙道廢熱回收</text>
        <text x="713" y="122" fill="#334155" font-size="11" text-anchor="middle">• 空壓機排熱預熱製程水</text>
        <text x="713" y="142" fill="#334155" font-size="11" text-anchor="middle">• 汽電共生與智慧能源網</text>
      </svg>`
    },
    "mid1:2.3": {
      title: "🤝 ESCO 節能績效保證合約（ESPC）三方運作與效益分潤模式",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker></defs>
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="28" y="32" width="210" height="130" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <text x="133" y="58" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">業主（用能工廠/醫院）</text>
        <text x="133" y="84" fill="#334155" font-size="11.5" text-anchor="middle">• 初期無須編列大額 CAPEX</text>
        <text x="133" y="106" fill="#334155" font-size="11.5" text-anchor="middle">• 提供場域與歷史用電基線</text>
        <text x="133" y="128" fill="#059669" font-size="11.5" font-weight="bold" text-anchor="middle">• 合約期滿取得設備所有權</text>

        <line x1="238" y1="75" x2="302" y2="75" stroke="#059669" stroke-width="2" marker-end="url(#arr23)"/>
        <text x="270" y="67" fill="#047857" font-size="10.5" font-weight="bold" text-anchor="middle">分潤支付</text>
        <line x1="302" y1="120" x2="238" y2="120" stroke="#0284c7" stroke-width="2" marker-end="url(#arr23)"/>
        <text x="270" y="138" fill="#0369a1" font-size="10.5" font-weight="bold" text-anchor="middle">節電效益</text>

        <rect x="308" y="32" width="220" height="130" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="418" y="58" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">ESCO 能源技術服務業</text>
        <text x="418" y="84" fill="#334155" font-size="11.5" text-anchor="middle">• 負責能源診斷、設計施工</text>
        <text x="418" y="106" fill="#334155" font-size="11.5" text-anchor="middle">• 籌措專案資金與設備維運</text>
        <text x="418" y="128" fill="#047857" font-size="11.5" font-weight="bold" text-anchor="middle">• 承擔節能績效保證風險</text>

        <line x1="528" y1="97" x2="578" y2="97" stroke="#059669" stroke-width="2" marker-end="url(#arr23)"/>

        <rect x="584" y="32" width="210" height="130" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
        <text x="689" y="58" fill="#92400e" font-size="13" font-weight="bold" text-anchor="middle">IPMVP 量測驗證 (M&amp;V)</text>
        <text x="689" y="84" fill="#334155" font-size="11.5" text-anchor="middle">• 依相同稼動率/外氣條件校正</text>
        <text x="689" y="106" fill="#334155" font-size="11.5" text-anchor="middle">• 確認實際節電度數與金額</text>
        <text x="689" y="128" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">• 依約定比例分配實際效益</text>
      </svg>`
    },
    "mid1:2.4": {
      title: "🔄 ISO 50001 能源管理系統 PDCA 持續改善循環",
      svg: `<svg viewBox="0 0 820 190" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr24" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="182" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="24" y="30" width="175" height="130" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
        <text x="111" y="55" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">P｜能源規劃 (Plan)</text>
        <text x="111" y="80" fill="#334155" font-size="11.5" text-anchor="middle">• 鑑別重大能源使用 SEU</text>
        <text x="111" y="102" fill="#334155" font-size="11.5" text-anchor="middle">• 建立能源基線 (EnB)</text>
        <text x="111" y="124" fill="#059669" font-size="11.5" font-weight="bold" text-anchor="middle">• 設定績效指標 (EnPI)</text>
        <line x1="199" y1="95" x2="223" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr24)"/>

        <rect x="229" y="30" width="175" height="130" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <text x="316" y="55" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">D｜支援與營運 (Do)</text>
        <text x="316" y="80" fill="#334155" font-size="11.5" text-anchor="middle">• 執行節能行動計畫</text>
        <text x="316" y="102" fill="#334155" font-size="11.5" text-anchor="middle">• 採購高能效設備與服務</text>
        <text x="316" y="124" fill="#334155" font-size="11.5" text-anchor="middle">• 落實 SEU 設備操作管制</text>
        <line x1="404" y1="95" x2="428" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr24)"/>

        <rect x="434" y="30" width="175" height="130" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="521" y="55" fill="#5b21b6" font-size="13" font-weight="bold" text-anchor="middle">C｜績效評估 (Check)</text>
        <text x="521" y="80" fill="#334155" font-size="11.5" text-anchor="middle">• 監測相關變數常態化</text>
        <text x="521" y="102" fill="#334155" font-size="11.5" text-anchor="middle">• 比較實際 EnPI vs 基線</text>
        <text x="521" y="124" fill="#334155" font-size="11.5" text-anchor="middle">• 執行能源管理系統內稽</text>
        <line x1="609" y1="95" x2="633" y2="95" stroke="#64748b" stroke-width="2" marker-end="url(#arr24)"/>

        <rect x="639" y="30" width="158" height="130" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
        <text x="718" y="55" fill="#92400e" font-size="13" font-weight="bold" text-anchor="middle">A｜改善 (Act)</text>
        <text x="718" y="80" fill="#334155" font-size="11.5" text-anchor="middle">• 矯正重大能源偏差</text>
        <text x="718" y="102" fill="#334155" font-size="11.5" text-anchor="middle">• 管理階層審查更新</text>
        <text x="718" y="124" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">• 持續提升能源績效</text>
      </svg>`
    },
    "mid1:3.3": {
      title: "⚡ 企業綠電採購三模式比較流程（自發自用 vs CPPA 轉供 vs T-REC 憑證）",
      svg: `<svg viewBox="0 0 820 205" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="197" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="26" width="245" height="154" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
        <text x="144" y="52" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">模式一｜自建自發自用</text>
        <text x="144" y="76" fill="#334155" font-size="11.5" text-anchor="middle">• 適用：自有廠房屋頂/地面空間足</text>
        <text x="144" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 效益：長期度電成本最低</text>
        <text x="144" y="120" fill="#047857" font-size="11.5" font-weight="bold" text-anchor="middle">• 環境屬性：未售憑證可主張減碳</text>
        <text x="144" y="142" fill="#64748b" font-size="11" text-anchor="middle">• 限制：受限場地與日照時數</text>

        <rect x="287" y="26" width="246" height="154" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
        <text x="410" y="52" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">模式二｜企業購電協議 CPPA</text>
        <text x="410" y="76" fill="#334155" font-size="11.5" text-anchor="middle">• 適用：中大型用電戶 (電證合一)</text>
        <text x="410" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 效益：鎖定長期電價與低碳排因子</text>
        <text x="410" y="120" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">• 轉供：直供或透過台電電網轉供</text>
        <text x="410" y="142" fill="#64748b" font-size="11" text-anchor="middle">• 注意：須取得對應 T-REC 才可宣告</text>

        <rect x="553" y="26" width="245" height="154" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
        <text x="675" y="52" fill="#92400e" font-size="13" font-weight="bold" text-anchor="middle">模式三｜非捆綁 T-REC 憑證</text>
        <text x="675" y="76" fill="#334155" font-size="11.5" text-anchor="middle">• 適用：租賃辦公室 (電號屬房東)</text>
        <text x="675" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 效益：無須改接電表、導入彈性高</text>
        <text x="675" y="120" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">• 限制：僅具環境屬性、無法避險電價</text>
        <text x="675" y="142" fill="#dc2626" font-size="11" text-anchor="middle">• 嚴禁：已宣告憑證不得再次轉售</text>
      </svg>`
    },
    "mid2:1.1": {
      title: "⚖️ 《氣候變遷因應法》碳費徵收與自主減量優惠費率決策流程",
      svg: `<svg viewBox="0 0 820 215" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr211" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="207" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="20" y="45" width="185" height="125" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
        <text x="112" y="72" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">年排放 ≥ 2.5 萬公噸</text>
        <text x="112" y="95" fill="#334155" font-size="11.5" text-anchor="middle">電力、燃氣及製造業</text>
        <text x="112" y="118" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">收費排放量：</text>
        <text x="112" y="138" fill="#334155" font-size="11" text-anchor="middle">總排 − 2.5萬噸 (非高碳洩漏)</text>
        <line x1="205" y1="107" x2="245" y2="107" stroke="#64748b" stroke-width="2" marker-end="url(#arr211)"/>

        <polygon points="335,42 425,107 335,172 245,107" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
        <text x="335" y="102" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">是否申請並通過</text>
        <text x="335" y="120" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">自主減量計畫？</text>

        <!-- Yes branch -->
        <line x1="425" y1="80" x2="495" y2="55" stroke="#059669" stroke-width="2" marker-end="url(#arr211)"/>
        <text x="458" y="58" fill="#059669" font-size="11.5" font-weight="bold">通過</text>
        <rect x="502" y="22" width="294" height="75" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
        <text x="649" y="46" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">適用自主減量優惠費率</text>
        <text x="649" y="67" fill="#334155" font-size="11.5" text-anchor="middle">• 優惠費率 A（行業指定削減率）：50 元／噸</text>
        <text x="649" y="85" fill="#334155" font-size="11.5" text-anchor="middle">• 優惠費率 B（技術標竿削減率）：100 元／噸</text>

        <!-- No branch -->
        <line x1="425" y1="135" x2="495" y2="155" stroke="#ef4444" stroke-width="2" marker-end="url(#arr211)"/>
        <text x="458" y="160" fill="#dc2626" font-size="11.5" font-weight="bold">未申請</text>
        <rect x="502" y="118" width="294" height="72" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
        <text x="649" y="143" fill="#991b1b" font-size="12.5" font-weight="bold" text-anchor="middle">適用一般碳費費率：300 元／噸</text>
        <text x="649" y="165" fill="#334155" font-size="11.5" text-anchor="middle">皆可依規定上限 (國內10% / 國外5%) 扣抵減量額度</text>
      </svg>`
    },
    "mid2:1.2": {
      title: "📑 永續揭露準則雙軌定位圖（GRI vs SASB vs IFRS S1/S2）",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="25" width="245" height="145" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
        <text x="144" y="50" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">GRI 全球永續報告準則</text>
        <text x="144" y="74" fill="#047857" font-size="11.5" font-weight="bold" text-anchor="middle">核心：衝擊重大性 (由內而外)</text>
        <text x="144" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 對象：全體利害關係人</text>
        <text x="144" y="120" fill="#334155" font-size="11.5" text-anchor="middle">• 衡量企業對環境/社會的衝擊</text>
        <text x="144" y="142" fill="#334155" font-size="11.5" text-anchor="middle">• 「Shall (應)」為強制遵循指標</text>

        <rect x="287" y="25" width="246" height="145" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
        <text x="410" y="50" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">SASB 永續會計準則</text>
        <text x="410" y="74" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">核心：財務重大性 (由外而內)</text>
        <text x="410" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 對象：投資人與資本市場</text>
        <text x="410" y="120" fill="#334155" font-size="11.5" text-anchor="middle">• 劃分 77 個特定產業量化指標</text>
        <text x="410" y="142" fill="#334155" font-size="11.5" text-anchor="middle">• 聚焦影響營收與企業價值議題</text>

        <rect x="553" y="25" width="245" height="145" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="675" y="50" fill="#5b21b6" font-size="13" font-weight="bold" text-anchor="middle">IFRS S1 / S2 氣候準則</text>
        <text x="675" y="74" fill="#6d28d9" font-size="11.5" font-weight="bold" text-anchor="middle">核心：可稽核之財務財務報導</text>
        <text x="675" y="98" fill="#334155" font-size="11.5" text-anchor="middle">• 整合 TCFD 四支柱 + SASB 指標</text>
        <text x="675" y="120" fill="#334155" font-size="11.5" text-anchor="middle">• 揭露氣候風險對財報現金流影響</text>
        <text x="675" y="142" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">• 50~100億上市櫃 2027適用/2028報</text>
      </svg>`
    },
    "mid2:1.3": {
      title: "🌿 TCFD 四核心支柱與 TNFD 自然風險 LEAP 評估流程",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr213" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker></defs>
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="410" y="28" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">TNFD 自然相關財務揭露 LEAP 評估四階段流程（依賴 Dependency × 衝擊 Impact）</text>
        <rect x="24" y="45" width="175" height="125" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="111" y="70" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">L｜Locate 定位</text>
        <text x="111" y="95" fill="#334155" font-size="11.5" text-anchor="middle">盤點營運據點與供應鏈</text>
        <text x="111" y="117" fill="#334155" font-size="11.5" text-anchor="middle">識別與生態敏感區、</text>
        <text x="111" y="137" fill="#334155" font-size="11.5" text-anchor="middle">高水壓力區之自然界面</text>
        <line x1="199" y1="107" x2="223" y2="107" stroke="#059669" stroke-width="2" marker-end="url(#arr213)"/>

        <rect x="229" y="45" width="175" height="125" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="316" y="70" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">E｜Evaluate 評估</text>
        <text x="316" y="95" fill="#334155" font-size="11.5" text-anchor="middle">量化對自然資本的</text>
        <text x="316" y="117" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">「依賴」(如工業用水)</text>
        <text x="316" y="137" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">與「衝擊」(如廢水排放)</text>
        <line x1="404" y1="107" x2="428" y2="107" stroke="#059669" stroke-width="2" marker-end="url(#arr213)"/>

        <rect x="434" y="45" width="175" height="125" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="521" y="70" fill="#92400e" font-size="13" font-weight="bold" text-anchor="middle">A｜Assess 評量</text>
        <text x="521" y="95" fill="#334155" font-size="11.5" text-anchor="middle">評量實體風險 (乾旱減產)</text>
        <text x="521" y="117" fill="#334155" font-size="11.5" text-anchor="middle">與轉型風險 (取水管制)</text>
        <text x="521" y="137" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">辨識自然正效益機會</text>
        <line x1="609" y1="107" x2="633" y2="107" stroke="#059669" stroke-width="2" marker-end="url(#arr213)"/>

        <rect x="639" y="45" width="158" height="125" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="718" y="70" fill="#5b21b6" font-size="13" font-weight="bold" text-anchor="middle">P｜Prepare 準備</text>
        <text x="718" y="95" fill="#334155" font-size="11.5" text-anchor="middle">投入水循環與友善採購</text>
        <text x="718" y="117" fill="#334155" font-size="11.5" text-anchor="middle">設定自然目標與指標</text>
        <text x="718" y="137" fill="#6d28d9" font-size="11.5" font-weight="bold" text-anchor="middle">對外揭露治理與策略</text>
      </svg>`
    },
    "mid2:2.1": {
      title: "🌱 台灣溫室氣體自願減量專案申請與計入期規範流程圖",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr221" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="20" y="30" width="175" height="135" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
        <text x="107" y="55" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">1. 邊界與外加性檢視</text>
        <text x="107" y="78" fill="#334155" font-size="11" text-anchor="middle">• 排除應繳碳費/已領T-REC</text>
        <text x="107" y="98" fill="#334155" font-size="11" text-anchor="middle">• 具法規、財務與技術外加性</text>
        <text x="107" y="118" fill="#059669" font-size="11" font-weight="bold" text-anchor="middle">• 微型專案僅需法規外加性</text>
        <line x1="195" y1="97" x2="217" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr221)"/>

        <rect x="223" y="30" width="180" height="135" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="313" y="55" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">2. 專案註冊 (確證分級)</text>
        <text x="313" y="78" fill="#334155" font-size="11" text-anchor="middle">• 一般專案：須第三方確證</text>
        <text x="313" y="98" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">• 簡易/本土方法學：免確證</text>
        <text x="313" y="118" fill="#334155" font-size="11" text-anchor="middle">• 計入期：減量10年 / 移除30年</text>
        <text x="313" y="138" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">(自然碳匯展延型最長40年)</text>
        <line x1="403" y1="97" x2="425" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr221)"/>

        <rect x="431" y="30" width="175" height="135" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="518" y="55" fill="#5b21b6" font-size="12.5" font-weight="bold" text-anchor="middle">3. 監測與第三方查證</text>
        <text x="518" y="78" fill="#334155" font-size="11" text-anchor="middle">• 依監測計畫記錄減量數據</text>
        <text x="518" y="98" fill="#334155" font-size="11" text-anchor="middle">• 查驗機構執行歷史數據查證</text>
        <text x="518" y="118" fill="#334155" font-size="11" text-anchor="middle">• 確保減量真實且無洩漏</text>
        <line x1="606" y1="97" x2="628" y2="97" stroke="#64748b" stroke-width="2" marker-end="url(#arr221)"/>

        <rect x="634" y="30" width="166" height="135" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
        <text x="717" y="55" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">4. 核發減量額度用途</text>
        <text x="717" y="78" fill="#334155" font-size="11" text-anchor="middle">• 抵減碳費 (1:1.2 上限10%)</text>
        <text x="717" y="98" fill="#334155" font-size="11" text-anchor="middle">• 環評溫室氣體增量抵換</text>
        <text x="717" y="118" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">• 於碳交所 TCX 交易移轉</text>
      </svg>`
    },
    "mid2:3.1": {
      title: "🔗 範疇三（Scope 3）四大量化方法精準度與供應鏈議合路徑",
      svg: `<svg viewBox="0 0 820 190" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr231" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker></defs>
        <rect x="4" y="4" width="812" height="182" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="410" y="28" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">Scope 3 數據品質升級路徑（精準度由低 → 高）</text>
        <rect x="22" y="45" width="175" height="120" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
        <text x="109" y="70" fill="#991b1b" font-size="12.5" font-weight="bold" text-anchor="middle">Lv.1 花費基礎法</text>
        <text x="109" y="94" fill="#334155" font-size="11" text-anchor="middle">採購金額 × 產業 EEIO 係數</text>
        <text x="109" y="116" fill="#dc2626" font-size="11" text-anchor="middle">無法反映供應商綠電減碳</text>
        <line x1="197" y1="105" x2="221" y2="105" stroke="#059669" stroke-width="2" marker-end="url(#arr231)"/>

        <rect x="227" y="45" width="175" height="120" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
        <text x="314" y="70" fill="#92400e" font-size="12.5" font-weight="bold" text-anchor="middle">Lv.2 平均數據法</text>
        <text x="314" y="94" fill="#334155" font-size="11" text-anchor="middle">採購重量/延噸公里 × 平均係數</text>
        <text x="314" y="116" fill="#b45309" font-size="11" text-anchor="middle">適合初步篩選高排放熱點</text>
        <line x1="402" y1="105" x2="426" y2="105" stroke="#059669" stroke-width="2" marker-end="url(#arr231)"/>

        <rect x="432" y="45" width="175" height="120" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
        <text x="519" y="70" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">Lv.3 混合法 (Hybrid)</text>
        <text x="519" y="94" fill="#334155" font-size="11" text-anchor="middle">供應商活動數據 + 次級係數</text>
        <text x="519" y="116" fill="#0369a1" font-size="11" text-anchor="middle">兼顧可行性與部分減量反映</text>
        <line x1="607" y1="105" x2="631" y2="105" stroke="#059669" stroke-width="2" marker-end="url(#arr231)"/>

        <rect x="637" y="45" width="162" height="120" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="718" y="70" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">Lv.4 供應商特定法</text>
        <text x="718" y="94" fill="#334155" font-size="11" text-anchor="middle">取得一級 CFP 或查證清冊</text>
        <text x="718" y="116" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">精準追蹤供應鏈減碳績效</text>
      </svg>`
    },
    "pri1:1.1": {
      title: "🌐 聯合國氣候變遷公約（UNFCCC）至 COP30 關鍵里程碑時間軸",
      svg: `<svg viewBox="0 0 820 190" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="182" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <line x1="50" y1="92" x2="770" y2="92" stroke="#7c3aed" stroke-width="3"/>
        <!-- Node 1 -->
        <circle cx="95" cy="92" r="8" fill="#7c3aed"/>
        <text x="95" y="42" fill="#5b21b6" font-size="12" font-weight="bold" text-anchor="middle">1992 里約峰會</text>
        <text x="95" y="60" fill="#334155" font-size="11" text-anchor="middle">通過 UNFCCC</text>
        <text x="95" y="122" fill="#334155" font-size="10.5" text-anchor="middle">穩定大氣 GHG 濃度</text>
        <text x="95" y="140" fill="#6d28d9" font-size="10.5" font-weight="bold" text-anchor="middle">CBDR-RC 原則</text>

        <!-- Node 2 -->
        <circle cx="255" cy="92" r="8" fill="#0284c7"/>
        <text x="255" y="42" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">1997 COP3 京都</text>
        <text x="255" y="60" fill="#334155" font-size="11" text-anchor="middle">簽署京都議定書</text>
        <text x="255" y="122" fill="#334155" font-size="10.5" text-anchor="middle">附件一國家減量 5.2%</text>
        <text x="255" y="140" fill="#0369a1" font-size="10.5" font-weight="bold" text-anchor="middle">CDM / JI / IET 三機制</text>

        <!-- Node 3 -->
        <circle cx="425" cy="92" r="8" fill="#059669"/>
        <text x="425" y="42" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">2015 COP21 巴黎</text>
        <text x="425" y="60" fill="#334155" font-size="11" text-anchor="middle">簽署巴黎協定</text>
        <text x="425" y="122" fill="#334155" font-size="10.5" text-anchor="middle">升溫控管 1.5°C 內</text>
        <text x="425" y="140" fill="#047857" font-size="10.5" font-weight="bold" text-anchor="middle">每 5 年提交 NDC</text>

        <!-- Node 4 -->
        <circle cx="590" cy="92" r="8" fill="#d97706"/>
        <text x="590" y="42" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">2023 COP28 杜拜</text>
        <text x="590" y="60" fill="#334155" font-size="11" text-anchor="middle">首次全球盤點</text>
        <text x="590" y="122" fill="#334155" font-size="10.5" text-anchor="middle">再生能源 3 倍/能效 2 倍</text>
        <text x="590" y="140" fill="#b45309" font-size="10.5" font-weight="bold" text-anchor="middle">轉型脫離化石燃料</text>

        <!-- Node 5 -->
        <circle cx="735" cy="92" r="8" fill="#dc2626"/>
        <text x="735" y="42" fill="#991b1b" font-size="12" font-weight="bold" text-anchor="middle">COP29 / COP30</text>
        <text x="735" y="60" fill="#334155" font-size="11" text-anchor="middle">融資與行動落實</text>
        <text x="735" y="122" fill="#334155" font-size="10.5" text-anchor="middle">COP29 拍板第 6.4 條</text>
        <text x="735" y="140" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">COP30 貝倫氣候動員</text>
      </svg>`
    },
    "pri1:2.2": {
      title: "🚢 歐盟 CBAM 碳邊境調整機制運作與防範碳洩漏流程圖",
      svg: `<svg viewBox="0 0 820 190" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr122" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/></marker></defs>
        <rect x="4" y="4" width="812" height="182" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="32" width="225" height="126" rx="10" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="134" y="58" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">1. 出口商產品隱含碳排盤查</text>
        <text x="134" y="82" fill="#334155" font-size="11" text-anchor="middle">管制六大類：水泥、鋼鐵、鋁、</text>
        <text x="134" y="102" fill="#334155" font-size="11" text-anchor="middle">肥料、電力、氫氣及下游製品</text>
        <text x="134" y="124" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">須經認可查驗機構查證</text>
        <line x1="247" y1="95" x2="285" y2="95" stroke="#0284c7" stroke-width="2" marker-end="url(#arr122)"/>

        <rect x="291" y="32" width="235" height="126" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="408" y="58" fill="#075985" font-size="12.5" font-weight="bold" text-anchor="middle">2. 歐盟進口商申報與購買憑證</text>
        <text x="408" y="82" fill="#334155" font-size="11" text-anchor="middle">依 EU ETS 週平均拍賣碳價定價</text>
        <text x="408" y="104" fill="#059669" font-size="11" font-weight="bold" text-anchor="middle">可扣除出口國已實際支付之碳價</text>
        <text x="408" y="124" fill="#334155" font-size="11" text-anchor="middle">(如台灣已繳納之碳費證明)</text>
        <line x1="526" y1="95" x2="564" y2="95" stroke="#0284c7" stroke-width="2" marker-end="url(#arr122)"/>

        <rect x="570" y="32" width="228" height="126" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="684" y="58" fill="#065f46" font-size="12.5" font-weight="bold" text-anchor="middle">3. 達成全球碳成本公平競爭</text>
        <text x="684" y="82" fill="#334155" font-size="11" text-anchor="middle">• 防止高排碳產業外移 (碳洩漏)</text>
        <text x="684" y="104" fill="#334155" font-size="11" text-anchor="middle">• 驅動台灣出口製造業低碳轉型</text>
        <text x="684" y="124" fill="#047857" font-size="11" font-weight="bold" text-anchor="middle">• 帶動綠電與節能製程投資</text>
      </svg>`
    },
    "pri1:2.5": {
      title: "🎯 ISO 14068-1:2023 碳中和實施優先順序金字塔（防漂綠核心）",
      svg: `<svg viewBox="0 0 820 205" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="197" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <!-- Pyramid on Left -->
        <polygon points="210,22 135,76 285,76" fill="#059669"/>
        <text x="210" y="62" fill="#ffffff" font-size="12" font-weight="bold" text-anchor="middle">① 優先減量</text>
        <polygon points="135,80 285,80 325,132 95,132" fill="#0284c7"/>
        <text x="210" y="112" fill="#ffffff" font-size="12.5" font-weight="bold" text-anchor="middle">② 溫室氣體移除增強</text>
        <polygon points="95,136 325,136 365,186 55,186" fill="#d97706"/>
        <text x="210" y="167" fill="#ffffff" font-size="12.5" font-weight="bold" text-anchor="middle">③ 高品質碳權抵換 (最後手段)</text>

        <!-- Rules on Right -->
        <rect x="395" y="24" width="400" height="162" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
        <text x="595" y="48" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">ISO 14068-1 宣告與抵換四大鐵則</text>
        <text x="412" y="74" fill="#334155" font-size="11.5">1. 必須先制定「碳中和管理計畫」與短中長期減量路徑。</text>
        <text x="412" y="98" fill="#334155" font-size="11.5">2. 碳權須具備外加性、永久性，且不建議用 2020 年前舊額度。</text>
        <text x="412" y="122" fill="#047857" font-size="11.5" font-weight="bold">3. 用於抵換的碳權必須在註冊處正式「註銷 (Retirement)」。</text>
        <text x="412" y="146" fill="#dc2626" font-size="11.5" font-weight="bold">4. 碳中和宣告不代表「物理零排放」，須持續公開揭露與查證。</text>
      </svg>`
    },
    "pri2:1.2": {
      title: "🏢 ISO 14064-1 組織邊界設定三法比較圖（營運控制權 vs 財務控制權 vs 股權比例）",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <rect x="22" y="25" width="248" height="145" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="146" y="50" fill="#065f46" font-size="13" font-weight="bold" text-anchor="middle">1. 營運控制權法 (環境部採用)</text>
        <text x="146" y="74" fill="#047857" font-size="11.5" font-weight="bold" text-anchor="middle">有權主導營運政策 → 認列 100%</text>
        <text x="146" y="98" fill="#334155" font-size="11" text-anchor="middle">• 即使無持股，具營運決策權即納 100%</text>
        <text x="146" y="120" fill="#334155" font-size="11" text-anchor="middle">• 僅財務投資但無營運權 → 認列 0%</text>
        <text x="146" y="142" fill="#334155" font-size="11" text-anchor="middle">• 我國列管事業依工廠登記/管編認列</text>

        <rect x="286" y="25" width="248" height="145" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="410" y="50" fill="#075985" font-size="13" font-weight="bold" text-anchor="middle">2. 財務控制權法</text>
        <text x="410" y="74" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">有權主導財務與營運 → 認列 100%</text>
        <text x="410" y="98" fill="#334155" font-size="11" text-anchor="middle">• 著重經濟利益與財務報表合併範圍</text>
        <text x="410" y="120" fill="#334155" font-size="11" text-anchor="middle">• 金管會要求永續報告書與財報邊界一致</text>
        <text x="410" y="142" fill="#334155" font-size="11" text-anchor="middle">• 同一集團內部子公司方法須保持一致</text>

        <rect x="550" y="25" width="248" height="145" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
        <text x="674" y="50" fill="#92400e" font-size="13" font-weight="bold" text-anchor="middle">3. 股權比例法 (Equity Share)</text>
        <text x="674" y="74" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">依持有股份比例 → 按比例認列</text>
        <text x="674" y="98" fill="#334155" font-size="11" text-anchor="middle">• 例：持有合資企業 40% 股權，</text>
        <text x="674" y="118" fill="#334155" font-size="11" text-anchor="middle">  則認列該合資企業 40% 排放量</text>
        <text x="674" y="142" fill="#334155" font-size="11" text-anchor="middle">• 反映經濟所有權與投資風險曝險</text>
      </svg>`
    },
    "pri2:2.2": {
      title: "📦 ISO 14067 產品碳足跡系統邊界（搖籃到大門 vs 搖籃到墳墓）",
      svg: `<svg viewBox="0 0 820 195" width="100%" style="max-width:820px;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="arr222" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs>
        <rect x="4" y="4" width="812" height="187" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>
        <!-- 5 Stages -->
        <rect x="24" y="34" width="132" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="90" y="62" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">1. 原料取得階段</text>
        <text x="90" y="82" fill="#334155" font-size="10.5" text-anchor="middle">開採、農林、上游運輸</text>
        <line x1="156" y1="68" x2="178" y2="68" stroke="#64748b" stroke-width="2" marker-end="url(#arr222)"/>

        <rect x="184" y="34" width="132" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
        <text x="250" y="62" fill="#065f46" font-size="12" font-weight="bold" text-anchor="middle">2. 製造生產階段</text>
        <text x="250" y="82" fill="#334155" font-size="10.5" text-anchor="middle">工廠加工、組裝、包裝</text>
        <line x1="316" y1="68" x2="338" y2="68" stroke="#64748b" stroke-width="2" marker-end="url(#arr222)"/>

        <rect x="344" y="34" width="132" height="68" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="410" y="62" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">3. 配送銷售階段</text>
        <text x="410" y="82" fill="#334155" font-size="10.5" text-anchor="middle">物流倉儲、零售運輸</text>
        <line x1="476" y1="68" x2="498" y2="68" stroke="#64748b" stroke-width="2" marker-end="url(#arr222)"/>

        <rect x="504" y="34" width="132" height="68" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="570" y="62" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">4. 消費者使用</text>
        <text x="570" y="82" fill="#334155" font-size="10.5" text-anchor="middle">插電耗能、冷藏加熱</text>
        <line x1="636" y1="68" x2="658" y2="68" stroke="#64748b" stroke-width="2" marker-end="url(#arr222)"/>

        <rect x="664" y="34" width="132" height="68" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
        <text x="730" y="62" fill="#075985" font-size="12" font-weight="bold" text-anchor="middle">5. 生命終期處置</text>
        <text x="730" y="82" fill="#334155" font-size="10.5" text-anchor="middle">回收拆解、焚化掩埋</text>

        <!-- Brackets below -->
        <path d="M 24 114 L 24 124 L 316 124 L 316 114" fill="none" stroke="#059669" stroke-width="2"/>
        <text x="170" y="144" fill="#047857" font-size="11.5" font-weight="bold" text-anchor="middle">搖籃到大門 (Cradle-to-Gate)</text>
        <text x="170" y="162" fill="#334155" font-size="10.5" text-anchor="middle">適用 B2B 中間財・使用「宣告單位」</text>

        <path d="M 24 168 L 24 176 L 796 176 L 796 168" fill="none" stroke="#0284c7" stroke-width="2"/>
        <text x="410" y="171" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">搖籃到墳墓 (Cradle-to-Grave)｜適用 B2C 產品・使用「功能單位」</text>
      </svg>`
    }
  }
};
