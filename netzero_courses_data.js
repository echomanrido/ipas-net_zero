// 淨零碳規劃管理師 5日課程互動簡報資料 (GHG 3日 + CFP 2日)
// 依課程講義內容結構化整理，支援簡報大綱、全域心智圖、詳細說明、流程圖、生活比喻與工業應用

window.NETZERO_CHAPTERS = [
  { id: 1, name: "第 1 章：全篇內容總結 (Executive Summary)" },
  { id: 2, name: "第 2 章：單元一 溫室氣體盤查 Day 1（趨勢與 ISO 14064-1）" },
  { id: 3, name: "第 3 章：單元二 溫室氣體盤查 Day 2（量化實務與 CBAM）" },
  { id: 4, name: "第 4 章：單元三 溫室氣體盤查 Day 3（內部查證與報告書）" },
  { id: 5, name: "第 5 章：單元四 產品碳足跡 Day 1（ISO 14067、PCR 與 LCA）" },
  { id: 6, name: "第 6 章：單元五 產品碳足跡 Day 2（H 型鋼實作與係數平台）" }
];

window.NETZERO_MINDMAP_INFO = {
  "1": "全篇總結：串聯《溫室氣體盤查 3 日》與《產品碳足跡 2 日》五大單元，建立從組織邊界、產品生命週期到碳中和的完整知識地圖。",
  "2": "單元一 GHG Day 1：國際淨零趨勢（COP29、CBAM、碳費）、ISO 14064-1:2018 條文架構（邊源算報查減品）、組織/報告邊界與基準年重算。",
  "3": "單元二 GHG Day 2：類別 1-6 量化實務（固定/移動燃燒、製程/冷媒/化糞池逸散、電力地點別與市場別）、排放係數優先序、GWP 版本與 CBAM SEEg。",
  "4": "單元三 GHG Day 3：內部查證技巧（0.5%/3%/5% 門檻、垂直與水平查證、四種測試方法）、資訊管理程序書（保存 6 年）、報告書與碳排金好算。",
  "5": "單元四 CFP Day 1：ISO 14067:2018 條文、PCR 制定與切斷/分配原則、LCA 六步驟、半定量系譜矩陣 (DQR ≤ 1.7) 與 6 層係數挑選優先序。",
  "6": "單元五 CFP Day 2：靜玲鋼鐵 H 型鋼（1 公噸）實作演練、原料/製造階段表單填寫、化糞池分攤、環境部碳足跡資訊網匯入與係數拆解。",
  "iso14068": "ISO 14068-1:2023 碳中和標準：先透過 ISO 14064-1 / 14067 盤查與減量，殘餘排放再以高品質碳權抵換達成碳中和承諾。",
  "cbam": "歐盟 CBAM 碳邊境調整機制：聚焦製程類別 1 與類別 2 隱含排放（含特定前驅物），需依 CN 代碼計算比隱含排放量 SEEg。"
};

// 全域架構心智圖 SVG (Clickable & Interactive)
const GLOBAL_MINDMAP_SVG = `
<svg viewBox="0 0 1120 620" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="mm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
    <linearGradient id="mm-center-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669"/>
      <stop offset="100%" stop-color="#0d9488"/>
    </linearGradient>
  </defs>
  <g id="mindmap-container">
    <!-- 連線群組 -->
    <path id="link-ch1" d="M 560 310 C 560 220, 560 175, 560 120" stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-dasharray="5,4"/>
    <path id="link-ch2" d="M 465 290 C 370 250, 310 190, 230 145" stroke="#059669" stroke-width="2.5" fill="none"/>
    <path id="link-ch3" d="M 455 310 C 350 310, 290 310, 210 310" stroke="#059669" stroke-width="2.5" fill="none"/>
    <path id="link-ch4" d="M 465 330 C 370 375, 310 435, 230 480" stroke="#059669" stroke-width="2.5" fill="none"/>
    <path id="link-ch5" d="M 655 290 C 750 250, 810 190, 890 145" stroke="#0284c7" stroke-width="2.5" fill="none"/>
    <path id="link-ch6" d="M 665 310 C 770 310, 830 310, 910 310" stroke="#0284c7" stroke-width="2.5" fill="none"/>
    <path id="link-ch7" d="M 655 330 C 750 385, 810 445, 885 490" stroke="#7c3aed" stroke-width="2.5" fill="none"/>
    <path id="link-cbam" d="M 210 340 C 270 420, 410 515, 480 535" stroke="#d97706" stroke-width="2" fill="none" stroke-dasharray="4,3"/>
    <path id="link-14068" d="M 560 355 C 560 425, 560 465, 560 510" stroke="#0d9488" stroke-width="2" fill="none" stroke-dasharray="4,3"/>

    <!-- 中心節點 -->
    <g class="ch-node-group" data-ch="1" data-links="link-ch1,link-ch2,link-ch3,link-ch4,link-ch5,link-ch6,link-ch7" style="cursor:pointer;">
      <rect x="445" y="265" width="230" height="90" rx="16" fill="url(#mm-center-grad)" stroke="#047857" stroke-width="2.5"/>
      <text x="560" y="302" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">淨零碳規劃管理師</text>
      <text x="560" y="324" text-anchor="middle" fill="#ecfdf5" font-size="12" font-weight="600">5日課程全域架構圖</text>
      <text x="560" y="343" text-anchor="middle" fill="#a7f3d0" font-size="10.5">GHG + CFP + Digital Twin</text>
    </g>

    <!-- 上方：第 1 章 全篇總結 -->
    <g class="ch-node-group" data-ch="1" data-links="link-ch1" style="cursor:pointer;">
      <rect x="440" y="45" width="240" height="72" rx="12" class="mm-node-box" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="560" y="74" text-anchor="middle" fill="#065f46" font-size="13.5" font-weight="700">Ch.1 全篇內容總結</text>
      <text x="560" y="96" text-anchor="middle" fill="#047857" font-size="11">組織盤查 × 產品足跡 × 數位減碳</text>
    </g>

    <!-- 左側群：GHG 溫室氣體盤查 3 日 (ISO 14064-1) -->
    <g class="ch-node-group" data-ch="2" data-links="link-ch2" style="cursor:pointer;">
      <rect x="40" y="95" width="235" height="82" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="157" y="122" text-anchor="middle" fill="#14532d" font-size="13" font-weight="700">Ch.2 單元一：盤查 Day 1</text>
      <text x="157" y="142" text-anchor="middle" fill="#166534" font-size="11">ISO 14064-1:2018 條文架構</text>
      <text x="157" y="160" text-anchor="middle" fill="#15803d" font-size="10.5">邊界設定・基準年・重大間接排放</text>
    </g>

    <g class="ch-node-group" data-ch="3" data-links="link-ch3,link-cbam" style="cursor:pointer;">
      <rect x="30" y="268" width="235" height="84" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="147" y="295" text-anchor="middle" fill="#14532d" font-size="13" font-weight="700">Ch.3 單元二：盤查 Day 2</text>
      <text x="147" y="315" text-anchor="middle" fill="#166534" font-size="11">類別 1-6 量化・GWP・係數優先序</text>
      <text x="147" y="334" text-anchor="middle" fill="#15803d" font-size="10.5">固定/移動/冷媒/化糞池・CBAM</text>
    </g>

    <g class="ch-node-group" data-ch="4" data-links="link-ch4" style="cursor:pointer;">
      <rect x="40" y="440" width="235" height="82" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="157" y="467" text-anchor="middle" fill="#14532d" font-size="13" font-weight="700">Ch.4 單元三：盤查 Day 3</text>
      <text x="157" y="487" text-anchor="middle" fill="#166534" font-size="11">內部查證技巧・0.5%/3%/5%門檻</text>
      <text x="157" y="505" text-anchor="middle" fill="#15803d" font-size="10.5">程序書(6年)・報告書・碳排金好算</text>
    </g>

    <!-- 右側群：CFP 產品碳足跡 2 日 (ISO 14067) -->
    <g class="ch-node-group" data-ch="5" data-links="link-ch5" style="cursor:pointer;">
      <rect x="845" y="135" width="240" height="82" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="965" y="162" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="700">Ch.5 單元四：碳足跡 Day 1</text>
      <text x="965" y="182" text-anchor="middle" fill="#0369a1" font-size="11">ISO 14067:2018・PCR・LCA 盤查</text>
      <text x="965" y="200" text-anchor="middle" fill="#0284c7" font-size="10.5">系譜矩陣 DQR・75%查證・禁止抵換</text>
    </g>

    <g class="ch-node-group" data-ch="6" data-links="link-ch6" style="cursor:pointer;">
      <rect x="845" y="345" width="240" height="84" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="965" y="372" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="700">Ch.6 單元五：碳足跡 Day 2</text>
      <text x="965" y="392" text-anchor="middle" fill="#0369a1" font-size="11">靜玲鋼鐵 H 型鋼 (1公噸) 實作</text>
      <text x="965" y="411" text-anchor="middle" fill="#0284c7" font-size="10.5">匯入表填寫・平台係數拆解檢核</text>
    </g>

    <!-- 下方整合：CBAM 與 ISO 14068-1 -->
    <g class="ch-node-group" data-ch="3" data-links="link-cbam" style="cursor:pointer;">
      <rect x="360" y="515" width="160" height="62" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="440" y="541" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">EU CBAM 碳含量</text>
      <text x="440" y="560" text-anchor="middle" fill="#92400e" font-size="10.5">CN代碼・SEEg (Cat.1+2)</text>
    </g>

    <g class="ch-node-group" data-ch="2" data-links="link-14068" style="cursor:pointer;">
      <rect x="545" y="515" width="175" height="62" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/>
      <text x="632" y="541" text-anchor="middle" fill="#134e4a" font-size="12" font-weight="700">ISO 14068-1 碳中和</text>
      <text x="632" y="560" text-anchor="middle" fill="#115e59" font-size="10.5">盤查 → 減量 → 殘餘抵換</text>
    </g>
  </g>
</svg>
`;

// 各頁專屬流程圖 (Inline SVG Dictionary)
window.NETZERO_FLOWCHARTS = {
  "exec_summary": `
    <svg viewBox="0 0 560 360" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="20" y="20" width="155" height="64" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="97" y="47" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">組織碳盤查 (3日)</text>
      <text x="97" y="67" text-anchor="middle" fill="#047857" font-size="10.5">ISO 14064-1:2018 類別1-6</text>

      <rect x="202" y="20" width="155" height="64" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="279" y="47" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">產品碳足跡 (2日)</text>
      <text x="279" y="67" text-anchor="middle" fill="#0369a1" font-size="10.5">ISO 14067:2018 + PCR</text>

      <rect x="385" y="20" width="155" height="64" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="462" y="47" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">歐盟 CBAM 申報</text>
      <text x="462" y="67" text-anchor="middle" fill="#92400e" font-size="10.5">CN代碼 + SEEg (Cat.1+2)</text>

      <path d="M97 84 L97 130 L260 130 L260 148" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr1)"/>
      <path d="M279 84 L279 148" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr1)"/>
      <path d="M462 84 L462 130 L300 130 L300 148" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr1)"/>

      <rect x="130" y="152" width="300" height="62" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="280" y="178" text-anchor="middle" fill="#4c1d95" font-size="13" font-weight="700">ISO 14064-3 內外部查證與確信</text>
      <text x="280" y="198" text-anchor="middle" fill="#5b21b6" font-size="11">實質性門檻 (0.5%/3%/5%)・系譜矩陣 DQR</text>

      <path d="M280 214 L280 250" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr1)"/>

      <rect x="115" y="254" width="330" height="72" rx="12" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="280" y="284" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700">ISO 14068-1 淨零與碳中和路徑</text>
      <text x="280" y="306" text-anchor="middle" fill="#d1fae5" font-size="11">熱點減量 (ESCO/綠電) → 查證確信 → 碳權抵換</text>
    </svg>
  `,
  "u1_trends": `
<svg viewBox="0 0 680 420" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u1t_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker>
    <marker id="arr_u1t_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="404" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="34" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">國內外碳管理趨勢與產業三部曲 (Day 1 P25, P29, P34)</text>

  <!-- Top Row: International & Domestic Drivers -->
  <rect x="24" y="48" width="306" height="92" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="177" y="68" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">國際淨零與貿易門檻</text>
  <text x="36" y="88" fill="#0369a1" font-size="11">• COP29 碳市場 (巴黎協定第6條) / 150國2050淨零</text>
  <text x="36" y="106" fill="#0369a1" font-size="11">• 歐盟綠色政綱 &amp; CBAM (2026 正式徵收碳關稅)</text>
  <text x="36" y="124" fill="#0369a1" font-size="11">• 美 IRA / 日綠色成長 / RE100 與品牌供應鏈要求</text>

  <rect x="350" y="48" width="306" height="92" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="503" y="68" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">國內碳費與 IFRS S1/S2 揭露藍圖</text>
  <text x="362" y="88" fill="#047857" font-size="11">• 碳費 = 收費排放量 × 費率 (114生效/115.5繳納)</text>
  <text x="362" y="106" fill="#047857" font-size="11">• 自主減量計畫達指定目標 → 申請核定優惠費率</text>
  <text x="362" y="124" fill="#047857" font-size="11">• 金管會 IFRS S1/S2：2026(100億)→2028全上市櫃</text>

  <!-- Axes for P34 Trilogy -->
  <line x1="48" y1="365" x2="48" y2="162" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#arr_u1t_b)"/>
  <text x="28" y="260" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700" writing-mode="tb">碳管理能力</text>
  <line x1="48" y1="365" x2="646" y2="365" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#arr_u1t_b)"/>
  <text x="345" y="396" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">時間演進路徑</text>

  <!-- 4 Escalating Stages -->
  <rect x="64" y="232" width="132" height="90" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/>
  <rect x="64" y="232" width="132" height="26" rx="6" fill="#2563eb"/>
  <text x="130" y="250" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">1. 組織型盤查</text>
  <text x="74" y="276" fill="#713f12" font-size="10.5">• 企業減碳基礎</text>
  <text x="74" y="294" fill="#713f12" font-size="10.5">• 具行業推廣性</text>
  <text x="74" y="312" fill="#713f12" font-size="10.5">• 擴大盤查/碳費</text>

  <rect x="210" y="210" width="132" height="112" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="210" y="210" width="132" height="26" rx="6" fill="#2563eb"/>
  <text x="276" y="228" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">2. 產品碳足跡</text>
  <text x="220" y="254" fill="#78350f" font-size="10.5">• 消費端產品為主</text>
  <text x="220" y="272" fill="#78350f" font-size="10.5">• 計算擴及供應鏈</text>
  <text x="220" y="290" fill="#78350f" font-size="10.5">• 投入人力/經費高</text>
  <text x="220" y="308" fill="#78350f" font-size="10.5">• 可接軌 EU CBAM</text>

  <rect x="356" y="186" width="132" height="136" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="356" y="186" width="132" height="26" rx="6" fill="#2563eb"/>
  <text x="422" y="204" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">3. 減量目標方案</text>
  <text x="366" y="232" fill="#1e3a8a" font-size="10.5">• 提升減碳積極度</text>
  <text x="366" y="250" fill="#1e3a8a" font-size="10.5">• 導入人力/技術/</text>
  <text x="372" y="266" fill="#1e3a8a" font-size="10.5">經費 (ESCO 節能)</text>
  <text x="366" y="286" fill="#1e3a8a" font-size="10.5">• 產發署輔導資源</text>
  <text x="366" y="304" fill="#1e3a8a" font-size="10.5">• 自願減量專案</text>

  <rect x="502" y="162" width="136" height="160" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <rect x="502" y="162" width="136" height="26" rx="6" fill="#16a34a"/>
  <text x="570" y="180" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">4. 抵換與交易</text>
  <text x="512" y="208" fill="#14532d" font-size="10.5">• 完備相關制度與</text>
  <text x="518" y="224" fill="#14532d" font-size="10.5">碳權市場機制</text>
  <text x="512" y="244" fill="#14532d" font-size="10.5">• ISO 14068-1 碳中和</text>
  <circle cx="570" cy="288" r="25" fill="#16a34a"/>
  <text x="570" y="284" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">2050</text>
  <text x="570" y="299" text-anchor="middle" fill="#dcfce7" font-size="10" font-weight="700">Net Zero</text>

  <!-- Bottom Chevron Bar -->
  <polygon points="64,332 332,332 346,345 332,358 64,358" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>
  <text x="200" y="350" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">碳盤查 (基礎)</text>
  <polygon points="340,332 482,332 496,345 482,358 340,358 352,345" fill="#93c5fd" stroke="#2563eb" stroke-width="1.2"/>
  <text x="418" y="350" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="700">碳減量</text>
  <polygon points="490,332 626,332 640,345 626,358 490,358 502,345" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/>
  <text x="565" y="350" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">碳中和</text>
</svg>
  `,
  "u1_iso14064": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u1i_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
    <marker id="arr_u1i_s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#475569"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">ISO 14064-1:2018 標準架構、五大原則與七字口訣 (Day 1 P69–70, P76)</text>

  <!-- Ch.4 Five Principles -->
  <rect x="24" y="44" width="632" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="340" y="63" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">第 4 章 五大基本原則 (定性盤查重點)</text>
  <rect x="36" y="71" width="114" height="24" rx="5" fill="#ffffff" stroke="#d97706"/><text x="93" y="87" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4.2 相關性</text>
  <rect x="160" y="71" width="114" height="24" rx="5" fill="#ffffff" stroke="#d97706"/><text x="217" y="87" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4.3 完整性</text>
  <rect x="284" y="71" width="114" height="24" rx="5" fill="#ffffff" stroke="#d97706"/><text x="341" y="87" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4.4 一致性</text>
  <rect x="408" y="71" width="114" height="24" rx="5" fill="#ffffff" stroke="#d97706"/><text x="465" y="87" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4.5 準確性</text>
  <rect x="532" y="71" width="114" height="24" rx="5" fill="#ffffff" stroke="#d97706"/><text x="589" y="87" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">4.6 透明度</text>

  <!-- 7-Word Mnemonic Circles & Chapter Boxes -->
  <circle cx="70" cy="140" r="22" fill="#581c87"/><text x="70" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">邊</text>
  <circle cx="160" cy="140" r="22" fill="#b91c1c"/><text x="160" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">源</text>
  <circle cx="250" cy="140" r="22" fill="#1e3a8a"/><text x="250" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">算</text>
  <circle cx="340" cy="140" r="22" fill="#0e7490"/><text x="340" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">減</text>
  <circle cx="430" cy="140" r="22" fill="#ea580c"/><text x="430" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">品</text>
  <circle cx="520" cy="140" r="22" fill="#92400e"/><text x="520" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">報</text>
  <circle cx="610" cy="140" r="22" fill="#0f172a"/><text x="610" y="146" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">查</text>

  <line x1="94" y1="140" x2="134" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>
  <line x1="184" y1="140" x2="224" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>
  <line x1="274" y1="140" x2="314" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>
  <line x1="364" y1="140" x2="404" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>
  <line x1="454" y1="140" x2="494" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>
  <line x1="544" y1="140" x2="584" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#arr_u1i_s)"/>

  <!-- Chapter Detail Cards -->
  <rect x="28" y="172" width="84" height="88" rx="6" fill="#f3e8ff" stroke="#7e22ce"/>
  <text x="70" y="190" text-anchor="middle" fill="#581c87" font-size="11" font-weight="700">Ch.5 邊界</text>
  <text x="70" y="210" text-anchor="middle" fill="#6b21a8" font-size="10">5.1 組織邊界</text>
  <text x="70" y="228" text-anchor="middle" fill="#6b21a8" font-size="10">5.2 報告邊界</text>
  <text x="70" y="246" text-anchor="middle" fill="#6b21a8" font-size="9.5">(直接/間接)</text>

  <rect x="118" y="172" width="84" height="88" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="160" y="190" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Ch.6.1 源匯</text>
  <text x="160" y="210" text-anchor="middle" fill="#b91c1c" font-size="10">溫室氣體源</text>
  <text x="160" y="228" text-anchor="middle" fill="#b91c1c" font-size="10">與匯之鑑別</text>
  <text x="160" y="246" text-anchor="middle" fill="#b91c1c" font-size="9.5">(類別 1~6)</text>

  <rect x="208" y="172" width="84" height="88" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="250" y="190" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700">Ch.6.2-4 算</text>
  <text x="250" y="210" text-anchor="middle" fill="#1d4ed8" font-size="10">6.2 方法選擇</text>
  <text x="250" y="228" text-anchor="middle" fill="#1d4ed8" font-size="10">6.3 排放計算</text>
  <text x="250" y="246" text-anchor="middle" fill="#1d4ed8" font-size="10">6.4 基準年</text>

  <rect x="298" y="172" width="84" height="88" rx="6" fill="#cffafe" stroke="#0891b2"/>
  <text x="340" y="190" text-anchor="middle" fill="#164e63" font-size="11" font-weight="700">Ch.7 減緩</text>
  <text x="340" y="210" text-anchor="middle" fill="#0e7490" font-size="10">7.1 減量倡議</text>
  <text x="340" y="228" text-anchor="middle" fill="#0e7490" font-size="10">7.2 減量計畫</text>
  <text x="340" y="246" text-anchor="middle" fill="#0e7490" font-size="10">7.3 減量標的</text>

  <rect x="388" y="172" width="84" height="88" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="430" y="190" text-anchor="middle" fill="#7c2d12" font-size="11" font-weight="700">Ch.8 品管</text>
  <text x="430" y="210" text-anchor="middle" fill="#9a3412" font-size="10">8.1 資訊管理</text>
  <text x="430" y="228" text-anchor="middle" fill="#9a3412" font-size="10">8.2 文件保存</text>
  <text x="430" y="246" text-anchor="middle" fill="#9a3412" font-size="10">8.3 不確定性</text>

  <rect x="478" y="172" width="84" height="88" rx="6" fill="#fef3c7" stroke="#b45309"/>
  <text x="520" y="190" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">Ch.9 報告</text>
  <text x="520" y="210" text-anchor="middle" fill="#92400e" font-size="10">9.1 一般</text>
  <text x="520" y="228" text-anchor="middle" fill="#92400e" font-size="10">9.2 規劃報告</text>
  <text x="520" y="246" text-anchor="middle" fill="#92400e" font-size="10">9.3 報告內容</text>

  <rect x="568" y="172" width="84" height="88" rx="6" fill="#e2e8f0" stroke="#334155"/>
  <text x="610" y="190" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Ch.10 查證</text>
  <text x="610" y="214" text-anchor="middle" fill="#334155" font-size="10">組織在查證</text>
  <text x="610" y="232" text-anchor="middle" fill="#334155" font-size="10">活動之角色</text>
  <text x="610" y="248" text-anchor="middle" fill="#475569" font-size="9.5">(→ 14064-3)</text>

  <!-- Appendix A-H & ISO 14060 Family -->
  <rect x="24" y="274" width="330" height="134" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="189" y="294" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">附錄 A～H 重點 (D、E 為強制規定)</text>
  <text x="36" y="314" fill="#166534" font-size="10.5">• A 數據彙總　• B 直接與間接排放類別</text>
  <text x="36" y="332" fill="#166534" font-size="10.5">• C 直接排放量化方法與數據蒐集指引</text>
  <text x="36" y="350" fill="#dc2626" font-size="10.5" font-weight="700">• D 生物源排放與移除(規定) • E 電力處理(規定)</text>
  <text x="36" y="368" fill="#166534" font-size="10.5">• F 清冊報告架構　• G 農業林業指引</text>
  <text x="36" y="386" fill="#166534" font-size="10.5">• H 重大間接溫室氣體排放鑑別指引</text>

  <rect x="368" y="274" width="288" height="134" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="512" y="294" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">ISO 14060 家族標準關聯 (P69)</text>
  <rect x="380" y="304" width="84" height="36" rx="4" fill="#1e3a8a"/><text x="422" y="320" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">14064-1</text><text x="422" y="333" text-anchor="middle" fill="#bfdbfe" font-size="9">組織盤查清冊</text>
  <rect x="470" y="304" width="84" height="36" rx="4" fill="#1e3a8a"/><text x="512" y="320" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">14064-2</text><text x="512" y="333" text-anchor="middle" fill="#bfdbfe" font-size="9">專案減量移除</text>
  <rect x="560" y="304" width="84" height="36" rx="4" fill="#1e3a8a"/><text x="602" y="320" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">14067</text><text x="602" y="333" text-anchor="middle" fill="#bfdbfe" font-size="9">產品碳足跡</text>
  <rect x="380" y="350" width="264" height="22" rx="4" fill="#fca5a5" stroke="#dc2626"/><text x="512" y="365" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">ISO 14064-3 溫室氣體聲明確證與查證規範</text>
  <rect x="380" y="378" width="264" height="22" rx="4" fill="#fecaca" stroke="#dc2626"/><text x="512" y="393" text-anchor="middle" fill="#7f1d1d" font-size="10">ISO 14065 機構要求 / ISO 14066 小組適任性</text>
</svg>
  `,
  "u1_boundary": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u1b_s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#475569"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">組織邊界三法案例與重大間接排放鑑別流程 (Day 1 P80, P82, P84)</text>

  <!-- Top Section: Org Boundary Case (P82) -->
  <rect x="24" y="44" width="632" height="170" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <text x="340" y="63" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">組織邊界設定案例：乙公司 vs. 丙公司 (A廠・B廠・C辦公室)</text>

  <!-- Tree Diagram on Left -->
  <rect x="65" y="74" width="76" height="26" rx="4" fill="#ecfdf5" stroke="#059669"/><text x="103" y="91" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">乙公司</text>
  <rect x="200" y="74" width="76" height="26" rx="4" fill="#eff6ff" stroke="#0284c7"/><text x="238" y="91" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700">丙公司</text>
  <path d="M103 100 L103 114 L62 114 L62 132" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#arr_u1b_s)"/>
  <path d="M103 114 L156 114 L156 132" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#arr_u1b_s)"/>
  <path d="M238 100 L238 148 L192 148" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#arr_u1b_s)"/>
  <path d="M238 114 L276 114 L276 132" stroke="#475569" stroke-width="1.4" fill="none" marker-end="url(#arr_u1b_s)"/>
  <text x="58" y="110" fill="#475569" font-size="9.5">100%</text>
  <text x="242" y="110" fill="#475569" font-size="9.5">100%</text>
  <text x="194" y="142" fill="#0284c7" font-size="9">丙50%且營運控制</text>

  <rect x="34" y="135" width="56" height="26" rx="4" fill="#fef9c3" stroke="#ca8a04"/><text x="62" y="152" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">A 廠</text>
  <rect x="128" y="135" width="56" height="26" rx="4" fill="#fef9c3" stroke="#ca8a04"/><text x="156" y="152" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">B 廠</text>
  <rect x="242" y="135" width="68" height="26" rx="4" fill="#fef9c3" stroke="#ca8a04"/><text x="276" y="152" text-anchor="middle" fill="#713f12" font-size="11" font-weight="700">C辦公室</text>
  <text x="170" y="182" text-anchor="middle" fill="#475569" font-size="10">B廠：乙丙各持股50%・共享財務控制・丙享營運控制</text>
  <text x="170" y="198" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">同一組織邊界內須採「一致性」方法，不可混用</text>

  <!-- Comparison Table on Right -->
  <rect x="322" y="74" width="322" height="128" fill="#fff7ed" stroke="#94a3b8"/>
  <line x1="322" y1="98" x2="644" y2="98" stroke="#94a3b8"/><line x1="322" y1="132" x2="644" y2="132" stroke="#94a3b8"/><line x1="322" y1="168" x2="644" y2="168" stroke="#94a3b8"/>
  <line x1="382" y1="74" x2="382" y2="202" stroke="#94a3b8"/><line x1="513" y1="74" x2="513" y2="202" stroke="#94a3b8"/>
  <text x="352" y="90" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">廠區</text>
  <text x="447" y="90" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">乙公司 (股權 / 控制)</text>
  <text x="578" y="90" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700">丙公司 (股權 / 控制)</text>

  <text x="352" y="119" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">A 廠</text>
  <text x="447" y="119" text-anchor="middle" fill="#047857" font-size="10">100% / 營運100% 財務100%</text>
  <text x="578" y="119" text-anchor="middle" fill="#64748b" font-size="10">-</text>

  <text x="352" y="153" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">B 廠</text>
  <text x="447" y="153" text-anchor="middle" fill="#047857" font-size="10">50% / 營運0% 財務50%</text>
  <text x="578" y="153" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="700">50% / 營運100% 財務50%</text>

  <text x="352" y="189" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">C辦公</text>
  <text x="447" y="189" text-anchor="middle" fill="#64748b" font-size="10">-</text>
  <text x="578" y="189" text-anchor="middle" fill="#0369a1" font-size="10">100% / 營運100% 財務100%</text>

  <!-- Bottom Section: Report Boundary & Materiality Process (P80, P84) -->
  <rect x="24" y="226" width="632" height="184" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="340" y="246" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">報告邊界：類別 1(直接) ＋ 類別 2(輸入能源) 必納；類別 3～6 重大間接排放鑑別流程 (P80)</text>

  <!-- 4 Chevron Steps -->
  <polygon points="38,260 170,260 184,288 170,316 38,316" fill="#ea580c"/>
  <text x="108" y="284" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">1. 鑑別溫室氣體</text>
  <text x="108" y="302" text-anchor="middle" fill="#ffedd5" font-size="11" font-weight="700">清冊之預期用途</text>

  <polygon points="180,260 322,260 336,288 322,316 180,316 194,288" fill="#2563eb"/>
  <text x="256" y="284" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">2. 定義評估間接</text>
  <text x="256" y="302" text-anchor="middle" fill="#dbeafe" font-size="11" font-weight="700">排放重大性準則</text>

  <polygon points="332,260 474,260 488,288 474,316 332,316 346,288" fill="#ca8a04"/>
  <text x="408" y="284" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">3. 鑑別及評估</text>
  <text x="408" y="302" text-anchor="middle" fill="#fef9c3" font-size="11" font-weight="700">間接溫室氣體排放</text>

  <polygon points="484,260 628,260 642,288 628,316 484,316 498,288" fill="#c026d3"/>
  <text x="562" y="284" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">4. 應用準則選擇</text>
  <text x="562" y="302" text-anchor="middle" fill="#fae8ff" font-size="11" font-weight="700">重大性間接排放</text>

  <!-- Evaluation Factors -->
  <rect x="38" y="328" width="290" height="70" rx="6" fill="#fef2f2" stroke="#dc2626"/>
  <text x="183" y="346" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">實務篩選三原則 (P84)</text>
  <text x="183" y="366" text-anchor="middle" fill="#b91c1c" font-size="11.5" font-weight="700">好運算 ・ 排放量大 ・ 關注度高</text>
  <text x="183" y="386" text-anchor="middle" fill="#7f1d1d" font-size="10">※ 不可用準則排除較大間接排放或迴避法規</text>

  <rect x="342" y="328" width="300" height="70" rx="6" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="492" y="346" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">附錄 H 評估因子 (P80)</text>
  <text x="492" y="366" text-anchor="middle" fill="#166534" font-size="10.5">量的大小 ・ 影響程度 ・ 風險與機會</text>
  <text x="492" y="386" text-anchor="middle" fill="#166534" font-size="10.5">特定部門指引 ・ 外包程度 ・ 員工參與</text>
</svg>
  `,
  "u1_baseyear": `
<svg viewBox="0 0 680 420" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u1y_s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#334155"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="404" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">基準年建立與重新計算原則圖解 (Day 1 P140, P144)</text>

  <!-- Left: Re-calculation Chart (P144) -->
  <rect x="24" y="46" width="376" height="270" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
  <text x="212" y="66" text-anchor="middle" fill="#115e59" font-size="12" font-weight="700">情境：收購「基準年不存在」的設施 C (P144)</text>

  <text x="58" y="92" fill="#334155" font-size="10.5" font-weight="700">設施C:</text>
  <rect x="118" y="78" width="52" height="22" rx="4" fill="#86efac"/><text x="144" y="93" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">不存在</text>
  <rect x="206" y="78" width="52" height="22" rx="4" fill="#2dd4bf"/><text x="232" y="93" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">15</text>
  <rect x="294" y="78" width="52" height="22" rx="4" fill="#ffffff" stroke="#0f172a" stroke-dasharray="3,2"/><text x="320" y="93" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">20</text>
  <line x1="48" y1="106" x2="365" y2="106" stroke="#64748b" stroke-dasharray="4,3"/>

  <!-- Y & X Axes -->
  <line x1="78" y1="270" x2="78" y2="116" stroke="#1e293b" stroke-width="2" marker-end="url(#arr_u1y_s)"/>
  <text x="56" y="195" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700" writing-mode="tb">EMISSIONS</text>
  <line x1="78" y1="270" x2="375" y2="270" stroke="#1e293b" stroke-width="2" marker-end="url(#arr_u1y_s)"/>

  <!-- Year 1 Bars (25 + 25 = 50) -->
  <rect x="114" y="232" width="58" height="36" fill="#0f766e" stroke="#ffffff"/><text x="143" y="255" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">25</text>
  <rect x="114" y="196" width="58" height="36" fill="#14b8a6" stroke="#ffffff"/><text x="143" y="219" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">25</text>
  <text x="143" y="286" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
  <text x="143" y="302" text-anchor="middle" fill="#475569" font-size="10">基準年</text>

  <!-- Year 2 Bars (30 + 30 = 60) -->
  <rect x="202" y="226" width="58" height="42" fill="#0f766e" stroke="#ffffff"/><text x="231" y="252" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">30</text>
  <rect x="202" y="184" width="58" height="42" fill="#14b8a6" stroke="#ffffff"/><text x="231" y="210" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">30</text>
  <text x="231" y="286" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">2</text>
  <text x="231" y="302" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">生產增加(不重算)</text>

  <!-- Year 3 Bars (30 + 30 + 20 = 80) -->
  <rect x="290" y="226" width="58" height="42" fill="#0f766e" stroke="#ffffff"/><text x="319" y="252" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">30</text>
  <rect x="290" y="184" width="58" height="42" fill="#14b8a6" stroke="#ffffff"/><text x="319" y="210" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">30</text>
  <rect x="290" y="148" width="58" height="36" fill="#2dd4bf" stroke="#ffffff"/><text x="319" y="170" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">20</text>
  <rect x="288" y="274" width="62" height="34" rx="4" fill="#16a34a"/>
  <text x="319" y="289" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">3 公司併購C</text>
  <text x="319" y="303" text-anchor="middle" fill="#dcfce7" font-size="9.5">不重算基準年</text>

  <!-- Right: Recalculation Triggers (P140) -->
  <rect x="412" y="46" width="244" height="132" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="534" y="66" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="700">必須重新計算基準年之時機 (P140)</text>
  <text x="424" y="88" fill="#7f1d1d" font-size="10.5" font-weight="700">1. 結構顯著性變化 (≥ 3% 門檻)</text>
  <text x="434" y="105" fill="#991b1b" font-size="10">合併、收購/撤資既存在設施、業務外包</text>
  <text x="424" y="125" fill="#7f1d1d" font-size="10.5" font-weight="700">2. 計算方法顯著變化</text>
  <text x="434" y="142" fill="#991b1b" font-size="10">改變排放係數 / 改變活動數據種類</text>
  <text x="424" y="162" fill="#7f1d1d" font-size="10.5" font-weight="700">3. 發現顯著錯誤或小錯誤累積顯著</text>

  <rect x="412" y="188" width="244" height="128" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="534" y="208" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">不可重算基準年之情況</text>
  <text x="424" y="230" fill="#047857" font-size="10.5">• 產能自然(有機)擴張或萎縮</text>
  <text x="424" y="250" fill="#047857" font-size="10.5">• 既有產線加班或設備汰舊換新</text>
  <text x="424" y="270" fill="#047857" font-size="10.5">• 實施節能減碳專案之減量成效</text>
  <text x="424" y="294" fill="#065f46" font-size="10" font-weight="700">→ 收購「基準年不存在」之設施不重算</text>

  <!-- Bottom: Cross-department Activity Data Collection -->
  <rect x="24" y="326" width="632" height="74" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="340" y="346" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">跨部門推動小組分工與活動數據表單化蒐集</text>
  <text x="340" y="368" text-anchor="middle" fill="#0369a1" font-size="11">廠務部 (電力/水/冷媒/消防CO₂) ・ 總務部 (公務車/通勤/化糞池) ・ 資材部 (原燃物料/運輸) ・ 安環部 (廢棄物/污水)</text>
  <text x="340" y="388" text-anchor="middle" fill="#475569" font-size="10">依可信度優先：現場耗用統計資料 → 採購量＋庫存變化 → 採購金額回推用量</text>
</svg>
  `,
  "u2_quant": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u2q_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#2563eb"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">溫室氣體量化流程、計算方法與 GWP 版本 (Day 1 P78, Day 2 P13, P105)</text>

  <!-- Core Formula Banner -->
  <rect x="24" y="44" width="632" height="34" rx="6" fill="#059669"/>
  <text x="340" y="66" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">核心公式：溫室氣體排放量 (CO₂e) ＝ 活動數據 × GHG 排放係數 × 全球暖化潛勢 (GWP)</text>

  <!-- Left Box: Activity Data Priority (P78) -->
  <rect x="24" y="92" width="166" height="114" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/>
  <text x="107" y="114" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">活動數據優先選用順序</text>
  <text x="36" y="138" fill="#047857" font-size="11">1. 連續監測數據</text>
  <text x="36" y="160" fill="#047857" font-size="11">2. 定期量測數據</text>
  <text x="36" y="182" fill="#047857" font-size="11">3. 自行評估數據</text>
  <line x1="190" y1="168" x2="220" y2="168" stroke="#2563eb" stroke-width="2" marker-end="url(#arr_u2q_b)"/>

  <!-- Center Vertical 5-Step Flow (P78) -->
  <rect x="224" y="90" width="202" height="28" rx="6" fill="#e7d3b5" stroke="#b45309"/>
  <text x="325" y="109" text-anchor="middle" fill="#451a03" font-size="11.5" font-weight="700">鑑別溫室氣體排放源</text>
  <line x1="325" y1="118" x2="325" y2="132" stroke="#2563eb" stroke-width="2" marker-end="url(#arr_u2q_b)"/>

  <rect x="224" y="135" width="202" height="28" rx="6" fill="#bbf7d0" stroke="#16a34a"/>
  <text x="325" y="154" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">選擇排放量計算方式</text>
  <line x1="325" y1="163" x2="325" y2="177" stroke="#2563eb" stroke-width="2" marker-end="url(#arr_u2q_b)"/>

  <rect x="224" y="180" width="202" height="28" rx="6" fill="#bbf7d0" stroke="#16a34a"/>
  <text x="325" y="199" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">活動數據蒐集</text>
  <line x1="325" y1="208" x2="325" y2="222" stroke="#2563eb" stroke-width="2" marker-end="url(#arr_u2q_b)"/>

  <rect x="224" y="225" width="202" height="28" rx="6" fill="#bbf7d0" stroke="#16a34a"/>
  <text x="325" y="244" text-anchor="middle" fill="#14532d" font-size="11.5" font-weight="700">排放係數選用</text>
  <line x1="325" y1="253" x2="325" y2="267" stroke="#2563eb" stroke-width="2" marker-end="url(#arr_u2q_b)"/>

  <rect x="224" y="270" width="202" height="28" rx="6" fill="#fcd34d" stroke="#d97706"/>
  <text x="325" y="289" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">彙整溫室氣體排放量</text>

  <!-- Right Top: 3 Calculation Methods (P78) -->
  <rect x="460" y="90" width="196" height="76" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="474" y="112" fill="#dc2626" font-size="11.5" font-weight="700">1. 直接監測法 (CEMS 精準)</text>
  <text x="474" y="132" fill="#dc2626" font-size="11.5" font-weight="700">2. 質量平衡法 (碳守恆)</text>
  <text x="474" y="152" fill="#dc2626" font-size="11.5" font-weight="700">3. 排放係數法 (最常用)</text>
  <path d="M460 128 L442 128 L442 149 L429 149" stroke="#2563eb" stroke-width="2" fill="none" marker-end="url(#arr_u2q_b)"/>

  <!-- Right Bottom: Emission Factor Priority (P78) -->
  <rect x="460" y="176" width="196" height="128" rx="8" fill="#f5f5f4" stroke="#78716c" stroke-width="1.5"/>
  <text x="558" y="196" text-anchor="middle" fill="#1c1917" font-size="11.5" font-weight="700">排放係數優先選用順序</text>
  <text x="472" y="214" fill="#44403c" font-size="10.5">1. 自廠發展係數</text>
  <text x="472" y="230" fill="#44403c" font-size="10.5">2. 同製程/設備使用係數</text>
  <text x="472" y="246" fill="#44403c" font-size="10.5">3. 同業製造廠提供係數</text>
  <text x="472" y="262" fill="#44403c" font-size="10.5">4. 區域公告係數</text>
  <text x="472" y="278" fill="#44403c" font-size="10.5">5. 國家公告係數 (環境部)</text>
  <text x="472" y="294" fill="#44403c" font-size="10.5">6. 國際公告係數 (IPCC)</text>
  <path d="M460 239 L429 239" stroke="#2563eb" stroke-width="2" fill="none" marker-end="url(#arr_u2q_b)"/>

  <!-- Bottom Left: Mass Balance Examples (P105) -->
  <rect x="24" y="314" width="332" height="96" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="190" y="334" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">質量平衡法代表算例 (Day 2 P105)</text>
  <text x="36" y="356" fill="#1d4ed8" font-size="10.5">• 乙炔 (C₂H₂ + 2.5O₂ → 2CO₂ + H₂O)</text>
  <text x="46" y="372" fill="#b45309" font-size="10.5" font-weight="700">CO₂ 係數 = 2 × 44 / 26 = 3.385 kg/kg</text>
  <text x="36" y="390" fill="#1d4ed8" font-size="10.5">• 廢輪胎 (含碳 72.2%)：72.2% × 44 / 12 = 2.647 kg/kg</text>

  <!-- Bottom Right: GWP Table (P13) -->
  <rect x="368" y="314" width="288" height="96" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="512" y="334" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700">GWP 版本比較 (環境部113年起採 AR5)</text>
  <text x="380" y="354" fill="#1e3a8a" font-size="10.5" font-weight="700">氣體　　　AR4(2007)　AR5(2014)　AR6(2021)</text>
  <text x="380" y="372" fill="#0369a1" font-size="10.5">CO₂　　　　　1　　　　　1　　　　　1</text>
  <text x="380" y="388" fill="#dc2626" font-size="10.5" font-weight="700">CH₄　　　　 25　　　　 28　　　　27.9</text>
  <text x="380" y="404" fill="#dc2626" font-size="10.5" font-weight="700">N₂O　　　　298　　　　265　　　　273</text>
</svg>
  `,
  "u2_cat1": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u2c1_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#b91c1c"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">類別 1 直接排放源 (E / T / P / F) 與廢水類別判定流程 (Day 2 P34, P86)</text>

  <!-- 4 Cards for E, T, P, F (P86) -->
  <rect x="24" y="46" width="310" height="84" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="36" y="66" fill="#065f46" font-size="12" font-weight="700">E 固定式燃燒源 (鍋爐 / 加熱爐 / 緊急發電機)</text>
  <text x="36" y="85" fill="#047857" font-size="10.5">• 煤炭、重油、天然氣、LPG、柴油</text>
  <text x="36" y="103" fill="#047857" font-size="10.5">• 排放量 = 燃料量 × 係數 × 低位熱值 × GWP</text>
  <text x="36" y="121" fill="#065f46" font-size="10">取得：採購庫存法 (採購＋期初−期末) / 操作報表</text>

  <rect x="346" y="46" width="310" height="84" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="358" y="66" fill="#0c4a6e" font-size="12" font-weight="700">T 移動式燃燒源 (公務車 / 堆高機 / 貨車)</text>
  <text x="358" y="85" fill="#0369a1" font-size="10.5">• 5步驟：油品採購庫存 → 算CO₂ → 鑑別車型</text>
  <text x="358" y="103" fill="#0369a1" font-size="10.5">　年份里程係數 → 算 CH₄/N₂O → 乘 GWP 加總</text>
  <text x="358" y="121" fill="#0c4a6e" font-size="10">注意：共用柴油槽須切割固定發電機(E)與堆高機(T)</text>

  <rect x="24" y="140" width="310" height="84" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="36" y="160" fill="#78350f" font-size="12" font-weight="700">P 工業製程排放源 (乙炔 / 電焊條 / 化學反應)</text>
  <text x="36" y="179" fill="#92400e" font-size="10.5">• 含防制設備：活動數據 × 係數 × (1 − 破壞率×使用率)</text>
  <text x="36" y="197" fill="#92400e" font-size="10.5">• 電焊條質量平衡：焊條重 × 含碳量(%) × 44/12</text>
  <text x="36" y="215" fill="#78350f" font-size="10">乙炔 CO₂ 排放係數 = 3.385 kg CO₂/kg</text>

  <rect x="346" y="140" width="310" height="84" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="358" y="160" fill="#991b1b" font-size="12" font-weight="700">F 人為系統逸散 (冷媒 / 滅火器 / 化糞池 / SF₆)</text>
  <text x="358" y="179" fill="#b91c1c" font-size="10.5">• 冷媒：年度實際填充量 或 原始填充量 × 逸散率(%)</text>
  <text x="358" y="197" fill="#b91c1c" font-size="10.5">• 化糞池 CH₄ = 作業人年數 × 0.00140625 tCH₄/人年</text>
  <text x="358" y="215" fill="#991b1b" font-size="10">涵蓋：冰水機、商用冰箱、飲水機、變壓器絕緣油</text>

  <!-- Wastewater Decision Flowchart (Day 2 P34) -->
  <rect x="24" y="236" width="632" height="174" rx="8" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
  <text x="340" y="256" text-anchor="middle" fill="#0f172a" font-size="12.5" font-weight="700">生活污水與廢水處理類別判定流程 (Day 2 P34)</text>

  <!-- Diamond 1: 廢水是否有納管 -->
  <polygon points="118,268 192,300 118,332 44,300" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="118" y="297" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">廢水是否</text>
  <text x="118" y="312" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">有納管？</text>

  <!-- Yes -> Category 4 -->
  <line x1="118" y1="332" x2="118" y2="356" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr_u2c1_r)"/>
  <text x="100" y="348" fill="#b91c1c" font-size="11" font-weight="700">是</text>
  <rect x="44" y="360" width="148" height="38" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="118" y="377" text-anchor="middle" fill="#0c4a6e" font-size="11" font-weight="700">Category 4</text>
  <text x="118" y="392" text-anchor="middle" fill="#0369a1" font-size="10">間接溫室氣體排放</text>

  <!-- No -> Diamond 2: 廢水處理方式 -->
  <line x1="192" y1="300" x2="232" y2="300" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr_u2c1_r)"/>
  <text x="210" y="293" fill="#b91c1c" font-size="11" font-weight="700">否</text>

  <polygon points="308,268 380,300 308,332 236,300" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="308" y="297" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">廢水處理</text>
  <text x="308" y="312" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">方式</text>

  <!-- Right -> 好氧處理 -->
  <line x1="380" y1="300" x2="412" y2="300" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr_u2c1_r)"/>
  <rect x="416" y="282" width="224" height="36" rx="6" fill="#84cc16" stroke="#4d7c0f" stroke-width="1.5"/>
  <text x="528" y="305" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">好氧處理：無直接溫室氣體排放</text>

  <!-- Down -> 厭氧水處理排放 (Cat 1) -->
  <line x1="308" y1="332" x2="308" y2="356" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr_u2c1_r)"/>
  <text x="316" y="348" fill="#475569" font-size="10">有加蓋/厭氧</text>
  <rect x="228" y="360" width="160" height="38" rx="6" fill="#b91c1c"/>
  <text x="308" y="377" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">厭氧水處理排放 (類別1)</text>
  <text x="308" y="392" text-anchor="middle" fill="#fecaca" font-size="9.5">CH₄ = Σ((P×W×COD)−S)×B₀×MCF−R</text>

  <!-- Dashed Callout Box -->
  <rect x="408" y="330" width="232" height="68" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="418" y="348" fill="#0f172a" font-size="10.5">✓ 厭氧污水處理須蒐集：</text>
  <text x="428" y="364" fill="#334155" font-size="10">• 全年排水總量　• 平均 COD</text>
  <text x="418" y="384" fill="#dc2626" font-size="10" font-weight="700">✓ 若污泥另外處理 → 歸類至類別 4</text>
</svg>
  `,
  "u2_cat2": `
<svg viewBox="0 0 680 420" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u2c2_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
    <marker id="arr_u2c2_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="404" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">Category 2 輸入能源間接溫室氣體排放 (Day 2 P35)</text>

  <!-- Left Table: Input Electricity & Energy (P35) -->
  <rect x="24" y="46" width="388" height="214" fill="#ffffff" stroke="#334155" stroke-width="1.4"/>
  <rect x="24" y="46" width="388" height="26" fill="#fefce8" stroke="#334155"/>
  <line x1="112" y1="46" x2="112" y2="260" stroke="#94a3b8"/>
  <line x1="224" y1="46" x2="224" y2="260" stroke="#94a3b8"/>
  <line x1="298" y1="46" x2="298" y2="260" stroke="#94a3b8"/>
  <text x="68" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">類別</text>
  <text x="168" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">種類</text>
  <text x="261" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">活動數據</text>
  <text x="355" y="63" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">排放係數取得</text>

  <!-- Rows -->
  <line x1="112" y1="100" x2="412" y2="100" stroke="#cbd5e1"/>
  <line x1="112" y1="138" x2="412" y2="138" stroke="#cbd5e1"/>
  <line x1="24" y1="166" x2="412" y2="166" stroke="#334155"/>
  <line x1="112" y1="190" x2="298" y2="190" stroke="#cbd5e1"/>
  <line x1="112" y1="214" x2="298" y2="214" stroke="#cbd5e1"/>
  <line x1="112" y1="238" x2="298" y2="238" stroke="#cbd5e1"/>

  <text x="68" y="114" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">輸入電力</text>
  <text x="68" y="130" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">間接排放</text>
  <text x="168" y="90" text-anchor="middle" fill="#334155" font-size="10.5">外購電網電力</text>
  <text x="261" y="90" text-anchor="middle" fill="#334155" font-size="10">各月電費單</text>
  <text x="355" y="90" text-anchor="middle" fill="#334155" font-size="10">公告電力排碳係數</text>

  <text x="168" y="116" text-anchor="middle" fill="#334155" font-size="10">外購非電網電力</text>
  <text x="168" y="130" text-anchor="middle" fill="#64748b" font-size="9">(如汽電共生直供)</text>
  <text x="261" y="122" text-anchor="middle" fill="#334155" font-size="10">各月電費單</text>
  <text x="355" y="116" text-anchor="middle" fill="#334155" font-size="9.5">供應商提供係數</text>
  <text x="355" y="130" text-anchor="middle" fill="#64748b" font-size="9">(須經第三方查驗)</text>

  <text x="168" y="156" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">外購綠電 / T-REC</text>
  <text x="261" y="156" text-anchor="middle" fill="#059669" font-size="10">購買憑證</text>
  <text x="355" y="156" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">市場基準 (0 排放)</text>

  <text x="68" y="210" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">輸入能源</text>
  <text x="68" y="226" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">間接排放</text>
  <text x="168" y="182" text-anchor="middle" fill="#334155" font-size="10.5">蒸汽</text><text x="261" y="182" text-anchor="middle" fill="#334155" font-size="10">定期帳單</text>
  <text x="168" y="206" text-anchor="middle" fill="#334155" font-size="10.5">熱能</text><text x="261" y="206" text-anchor="middle" fill="#334155" font-size="10">定期帳單</text>
  <text x="168" y="230" text-anchor="middle" fill="#334155" font-size="10.5">冷能</text><text x="261" y="230" text-anchor="middle" fill="#334155" font-size="10">定期帳單</text>
  <text x="168" y="253" text-anchor="middle" fill="#334155" font-size="10">高壓空氣 (CDA)</text><text x="261" y="253" text-anchor="middle" fill="#334155" font-size="10">定期帳單</text>
  <text x="355" y="208" text-anchor="middle" fill="#334155" font-size="10">供應商提供</text>
  <text x="355" y="224" text-anchor="middle" fill="#64748b" font-size="9.5">(應經第三方查證)</text>

  <!-- Right Side: Factory Boundary (P35) -->
  <rect x="424" y="46" width="232" height="214" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <text x="540" y="66" text-anchor="middle" fill="#065f46" font-size="11.5" font-weight="700">廠區邊界判定：類別 1 vs 類別 2</text>

  <rect x="434" y="76" width="102" height="44" rx="6" fill="#fed7aa" stroke="#ea580c"/><text x="485" y="95" text-anchor="middle" fill="#7c2d12" font-size="10" font-weight="700">自行發電燃料</text><text x="485" y="111" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">(屬類別 1)</text>
  <rect x="544" y="76" width="102" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="595" y="95" text-anchor="middle" fill="#78350f" font-size="10" font-weight="700">外購電網電力</text><text x="595" y="111" text-anchor="middle" fill="#92400e" font-size="10">(類別 2)</text>
  <rect x="434" y="128" width="102" height="44" rx="6" fill="#bbf7d0" stroke="#16a34a"/><text x="485" y="147" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">外購非電網電力</text><text x="485" y="163" text-anchor="middle" fill="#166534" font-size="10">(類別 2)</text>
  <rect x="544" y="128" width="102" height="44" rx="6" fill="#065f46"/><text x="595" y="147" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">外購綠電/憑證</text><text x="595" y="163" text-anchor="middle" fill="#a7f3d0" font-size="10">(市場別扣抵)</text>

  <!-- Factory Steam Box -->
  <rect x="434" y="182" width="110" height="68" rx="6" fill="#eff6ff" stroke="#60a5fa" stroke-dasharray="4,2"/>
  <text x="489" y="202" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">本廠組織邊界</text>
  <text x="489" y="220" text-anchor="middle" fill="#475569" font-size="10">自產蒸汽燃料</text>
  <text x="489" y="236" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">(屬類別 1)</text>
  <rect x="568" y="190" width="78" height="42" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="607" y="210" text-anchor="middle" fill="#7c2d12" font-size="10" font-weight="700">外部汽電廠</text>
  <text x="607" y="224" text-anchor="middle" fill="#9a3412" font-size="9.5">供應蒸汽</text>
  <line x1="568" y1="212" x2="548" y2="212" stroke="#059669" stroke-width="2" marker-end="url(#arr_u2c2_g)"/>
  <text x="595" y="246" text-anchor="middle" fill="#059669" font-size="10" font-weight="700">外購蒸汽 (類別2)</text>

  <!-- Bottom Dual-Track Calculation -->
  <rect x="24" y="272" width="308" height="128" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="178" y="294" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">雙軌 1：地點別 (Location-Based)</text>
  <text x="178" y="316" text-anchor="middle" fill="#047857" font-size="11">總用電度數 (kWh) × 國家電網平均排碳係數</text>
  <text x="178" y="336" text-anchor="middle" fill="#15803d" font-size="10.5">(反映電網真實物理排碳，如台電公告係數)</text>
  <text x="178" y="366" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">※ 跨月電費單 (12/15–1/14) 須依天數比例拆算</text>
  <text x="178" y="386" text-anchor="middle" fill="#b45309" font-size="10">不可重複計入電費單與自發自用太陽光電</text>

  <rect x="348" y="272" width="308" height="128" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="502" y="294" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">雙軌 2：市場別 (Market-Based)</text>
  <text x="502" y="316" text-anchor="middle" fill="#0369a1" font-size="11">綠電 (具 T-REC 憑證) × 0 ＋ 剩餘度數 × 殘餘係數</text>
  <text x="502" y="336" text-anchor="middle" fill="#0284c7" font-size="10.5">(反映企業採購綠電契約與 RE100 減碳成效)</text>
  <text x="502" y="366" text-anchor="middle" fill="#0c4a6e" font-size="10.5" font-weight="700">憑證要求：電證合一或合法註銷證明</text>
  <text x="502" y="386" text-anchor="middle" fill="#475569" font-size="10">若無合約/憑證，市場別則套用殘餘電力係數</text>
</svg>
  `,
  "u2_cat3_6": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u2c3_s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#475569"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">類別 3～6 排放量分類對照與環境部盤查表單應用 (Day 2 P6–7, P38)</text>

  <!-- Top Section: 2006 vs 2018 Mapping (Day 2 P6) -->
  <rect x="24" y="44" width="632" height="196" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="72" y="64" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">2006 範疇</text>
  <text x="165" y="64" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">直接/間接</text>
  <text x="415" y="64" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">ISO 14064-1:2018 六大類別 (重大性鑑別)</text>

  <rect x="36" y="72" width="72" height="24" rx="5" fill="#d1fae5"/><text x="72" y="88" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Scope 1</text>
  <rect x="122" y="72" width="86" height="24" rx="5" fill="#ecfccb"/><text x="165" y="88" text-anchor="middle" fill="#365314" font-size="10.5" font-weight="700">直接</text>
  <rect x="220" y="72" width="356" height="24" rx="5" fill="#ffedd5"/><text x="232" y="88" fill="#9a3412" font-size="10.5" font-weight="700">Category 1：直接 GHG 排放與移除</text>

  <rect x="36" y="100" width="72" height="24" rx="5" fill="#d1fae5"/><text x="72" y="116" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700">Scope 2</text>
  <rect x="122" y="100" width="86" height="130" rx="5" fill="#ecfccb"/><text x="165" y="170" text-anchor="middle" fill="#365314" font-size="11" font-weight="700">間接</text>
  <rect x="220" y="100" width="356" height="24" rx="5" fill="#ffedd5"/><text x="232" y="116" fill="#9a3412" font-size="10.5" font-weight="700">Category 2：輸入能源之間接 GHG 排放</text>

  <!-- Scope 3 / Cat 3-6 Red Dashed Boxes -->
  <rect x="36" y="128" width="72" height="102" rx="8" fill="#d1fae5" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="72" y="182" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">Scope 3</text>

  <rect x="220" y="128" width="356" height="102" rx="10" fill="#fff7ed" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="232" y="146" fill="#1e3a8a" font-size="10.5" font-weight="700">Category 3：運輸間接排放 (上下游貨物/通勤/商旅)</text>
  <text x="232" y="168" fill="#1e3a8a" font-size="10.5" font-weight="700">Category 4：組織使用產品 (原物料/資本財/廢棄物)</text>
  <text x="232" y="190" fill="#1e3a8a" font-size="10.5" font-weight="700">Category 5：使用組織產品 (下游加工/使用/棄置)</text>
  <text x="232" y="212" fill="#1e3a8a" font-size="10.5" font-weight="700">Category 6：其他來源 (投資/未歸屬間接排放)</text>

  <!-- Upstream / Downstream Badges -->
  <ellipse cx="615" cy="160" rx="28" ry="13" fill="#fca5a5"/><text x="615" y="164" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">上游</text>
  <ellipse cx="615" cy="192" rx="28" ry="13" fill="#fca5a5"/><text x="615" y="196" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">下游</text>

  <!-- Bottom Left: Calculation Methods for Cat 3-4 (P38) -->
  <rect x="24" y="252" width="290" height="156" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="169" y="272" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">類別 3～4 量化方法與資料庫 (P38)</text>
  <text x="36" y="294" fill="#047857" font-size="10.5" font-weight="700">• 類別 3 運輸量化優先序：</text>
  <text x="44" y="312" fill="#065f46" font-size="10">燃料消耗法 → 運輸距離法 (tKM) → 費用法</text>
  <text x="36" y="332" fill="#047857" font-size="10.5" font-weight="700">• 運輸距離法公式：</text>
  <text x="44" y="350" fill="#065f46" font-size="10">重量(噸) × 距離(km) × 係數(kgCO₂e/tKM)</text>
  <text x="36" y="370" fill="#047857" font-size="10.5" font-weight="700">• 類別 4 原物料與廢棄物：</text>
  <text x="44" y="388" fill="#065f46" font-size="10">採購重 × 搖籃到大門係數 (Ecoinvent/碳足跡平台)</text>

  <!-- Bottom Right: MOENV Forms Table 1-9 (P7) -->
  <rect x="326" y="252" width="330" height="156" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="491" y="272" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">環境部盤查表單應用 (表一～表九、附表一～七)</text>
  <text x="338" y="294" fill="#92400e" font-size="10.5">• 表一～表三：公私場所 / 組織邊界 / 排放源鑑別</text>
  <text x="338" y="314" fill="#92400e" font-size="10.5">• 表四～表五：活動數據蒐集 / 定量盤查計算</text>
  <text x="338" y="334" fill="#92400e" font-size="10.5">• 表六～表七：數據品質管理 / 不確定性定量評估</text>
  <text x="338" y="354" fill="#92400e" font-size="10.5">• 表八～表九：排放量彙總 / 全廠電力蒸汽供需</text>
  <text x="338" y="374" fill="#b45309" font-size="10" font-weight="700">• 附表一～七：係數管理表/GWP表/行業與設備代碼</text>
  <text x="338" y="394" fill="#78350f" font-size="10">實務演練：汽車業 / 金屬箱 / 電子業 (類別1–4)</text>
</svg>
  `,
  "u2_cbam": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u2cb_o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#ea580c"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">歐盟 CBAM 產品碳含量計算範疇與 SEEg 公式 (Day 2 P56, P59)</text>

  <!-- Legend & Unit Note -->
  <rect x="24" y="44" width="120" height="22" rx="4" fill="#f97316"/><text x="84" y="59" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">✓ CBAM 納入範疇</text>
  <rect x="152" y="44" width="120" height="22" rx="4" fill="#0e7490"/><text x="212" y="59" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">✕ 非 CBAM 範疇</text>
  <text x="470" y="59" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">計算範疇以「產品(CN碼)」為單位，非以組織為單位</text>

  <!-- P56 Boundary Diagram -->
  <rect x="24" y="74" width="632" height="176" rx="8" fill="#f0fdf4" stroke="#cbd5e1" stroke-width="1.2"/>

  <!-- Scope 2 Arrow (Orange) -->
  <rect x="34" y="114" width="175" height="36" rx="4" fill="#f97316"/>
  <text x="121" y="136" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">✓ 產品生產之電力消耗</text>
  <polygon points="209,114 235,114 235,96 218,96 254,76 290,96 273,96 273,140 209,150" fill="#fb923c"/>
  <text x="254" y="108" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">SCOPE 2</text>
  <text x="254" y="122" text-anchor="middle" fill="#ffffff" font-size="9.5">間接排放</text>

  <!-- Non-CBAM Upstream (Teal) -->
  <rect x="34" y="168" width="132" height="44" rx="4" fill="#0e7490"/>
  <text x="100" y="186" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">✕ 原料運輸、分配</text>
  <text x="100" y="202" text-anchor="middle" fill="#cffafe" font-size="9.5">及 previous waste</text>

  <!-- CBAM Precursors Scope 3 (Orange) -->
  <rect x="172" y="168" width="128" height="44" rx="4" fill="#f97316"/>
  <text x="236" y="186" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">✓ 前驅物 / 投入材料</text>
  <text x="236" y="202" text-anchor="middle" fill="#ffedd5" font-size="9.5">(複雜產品須納入)</text>
  <polygon points="300,168 308,168 308,136 294,136 322,116 350,136 336,136 336,212 300,212" fill="#fb923c"/>
  <text x="322" y="148" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700">SCOPE 3</text>
  <text x="322" y="162" text-anchor="middle" fill="#ffffff" font-size="9">間接</text>

  <!-- CBAM Scope 1 Direct (Orange) -->
  <polygon points="376,212 376,104 358,104 402,78 446,104 428,104 428,212" fill="#f97316"/>
  <text x="402" y="112" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">SCOPE 1</text>
  <text x="402" y="128" text-anchor="middle" fill="#ffffff" font-size="9.5">直接排放</text>
  <text x="402" y="146" text-anchor="middle" fill="#ffffff" font-size="9.5">產品生產</text>
  <text x="402" y="162" text-anchor="middle" fill="#ffffff" font-size="9.5">設施層級</text>
  <text x="402" y="180" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">✓</text>

  <!-- Non-CBAM Downstream Scope 3 (Teal) -->
  <polygon points="468,212 468,136 452,136 484,116 516,136 500,136 500,168 516,168 516,212" fill="#0e7490"/>
  <text x="484" y="148" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700">SCOPE 3</text>
  <text x="484" y="162" text-anchor="middle" fill="#ffffff" font-size="9">間接</text>
  <rect x="516" y="168" width="130" height="44" rx="4" fill="#0e7490"/>
  <text x="581" y="186" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">✕ 消耗、運輸、分配</text>
  <text x="581" y="202" text-anchor="middle" fill="#cffafe" font-size="9.5">及最終廢棄處理</text>

  <!-- Lifecycle Stage Arrows -->
  <polygon points="160,220 278,220 290,232 278,244 160,244" fill="#ffffff" stroke="#84cc16" stroke-width="1.5"/>
  <text x="222" y="236" text-anchor="middle" fill="#3f6212" font-size="11" font-weight="700">上游</text>
  <polygon points="310,220 442,220 454,232 442,244 310,244" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="380" y="236" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">生產製程</text>
  <polygon points="474,220 594,220 606,232 594,244 474,244" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="538" y="236" text-anchor="middle" fill="#78350f" font-size="11" font-weight="700">下游</text>

  <!-- P59 Formulas Table -->
  <rect x="24" y="262" width="632" height="148" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="24" y="262" width="632" height="28" rx="6" fill="#0891b2"/>
  <text x="115" y="281" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">碳關稅 ＝ 產品碳含量 × 碳價</text>
  <text x="330" y="281" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">簡單產品</text>
  <text x="540" y="281" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700">複雜產品 (含前驅物)</text>

  <line x1="215" y1="290" x2="215" y2="372" stroke="#cbd5e1"/>
  <line x1="425" y1="290" x2="425" y2="372" stroke="#cbd5e1"/>
  <line x1="24" y1="332" x2="656" y2="332" stroke="#cbd5e1"/>
  <line x1="24" y1="372" x2="656" y2="372" stroke="#cbd5e1"/>

  <text x="36" y="316" fill="#0f172a" font-size="11.5" font-weight="700">特定碳含量 SEEg</text>
  <text x="320" y="316" text-anchor="middle" fill="#0369a1" font-size="12" font-weight="700">SEEg = AttrEmg ÷ ALg</text>
  <text x="540" y="316" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="700">SEEg = (AttrEmg + EE_InpMat) ÷ ALg</text>

  <text x="36" y="357" fill="#0f172a" font-size="11.5" font-weight="700">歸因排放量 AttrEmg</text>
  <text x="320" y="357" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="700">AttrEmg = DirEm + IndirEm</text>
  <text x="540" y="357" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">EE_InpMat = Σ (Mᵢ × SEEᵢ)</text>

  <text x="36" y="394" fill="#475569" font-size="10.5">ALg：產品 g 活動水準(總產量)；EE_InpMat：前驅物(鋼鐵/鋁/水泥/肥料/電/氫 CN代碼)隱含碳含量；同廠非CBAM產品須切割分攤</text>
</svg>
  `,
  "u3_materiality": `
<svg viewBox="0 0 680 420" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u3m_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="404" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">推動內部查證：保證等級與定量/定性實質性門檻 (Day 3 P10–11)</text>

  <!-- Top Banner: Internal vs External -->
  <rect x="24" y="44" width="632" height="46" rx="8" fill="#059669"/>
  <text x="340" y="65" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">內部查證 (ISO 14064-1 條文 8.1–8.2) vs. 外部查證 (ISO 14064-3)</text>
  <text x="340" y="82" text-anchor="middle" fill="#d1fae5" font-size="10.5">第一者(自查) ・ 第二者(供應商查核) ・ 第三者(公正查驗機構)</text>

  <!-- 3 Quantitative Threshold Cards (P11) -->
  <rect x="24" y="102" width="200" height="122" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
  <text x="124" y="128" text-anchor="middle" fill="#065f46" font-size="15" font-weight="700">0.5% 排除門檻</text>
  <text x="124" y="148" text-anchor="middle" fill="#047857" font-size="11" font-weight="700">(簡易量化門檻)</text>
  <text x="36" y="172" fill="#065f46" font-size="10.5">• 單一排放源 ≤ 0.5%</text>
  <text x="36" y="190" fill="#065f46" font-size="10.5">• 總和排除不超過 5%</text>
  <text x="36" y="210" fill="#dc2626" font-size="10" font-weight="700">→ 下年度無需重新計算</text>

  <rect x="240" y="102" width="200" height="122" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
  <text x="340" y="128" text-anchor="middle" fill="#78350f" font-size="15" font-weight="700">3% 顯著性門檻</text>
  <text x="340" y="148" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">(基準年重算觸發點)</text>
  <text x="252" y="172" fill="#78350f" font-size="10.5">• 組織結構/方法變動 ≥ 3%</text>
  <text x="252" y="190" fill="#78350f" font-size="10.5">• 累積誤差達 3% 以上</text>
  <text x="252" y="210" fill="#dc2626" font-size="10" font-weight="700">→ 涉及基準年重新計算</text>

  <rect x="456" y="102" width="200" height="122" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="556" y="128" text-anchor="middle" fill="#991b1b" font-size="15" font-weight="700">5% 實質性門檻</text>
  <text x="556" y="148" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">(查證關鍵容忍上限)</text>
  <text x="468" y="172" fill="#7f1d1d" font-size="10.5">• 單一或累積錯誤/遺漏/誤導</text>
  <text x="468" y="190" fill="#7f1d1d" font-size="10.5">• 影響 GHG 主張與決策</text>
  <text x="468" y="210" fill="#dc2626" font-size="10" font-weight="700">→ 決定是否通過查證聲明</text>

  <!-- Qualitative Materiality -->
  <rect x="24" y="234" width="632" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="340" y="255" text-anchor="middle" fill="#4c1d95" font-size="12" font-weight="700">定性實質性考量 (P11)</text>
  <text x="340" y="275" text-anchor="middle" fill="#5b21b6" font-size="10.5">即使量化誤差未達 5%，若涉及「法規強制要求、系統性公式錯誤、資料造假或特定瑕疵」，仍對 GHG 主張造成實質影響！</text>

  <!-- Level of Assurance (P10) -->
  <rect x="24" y="298" width="308" height="106" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="178" y="320" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">合理保證等級 (Reasonable Assurance)</text>
  <text x="36" y="342" fill="#0369a1" font-size="11">• 肯定語氣聲明：「GHG 主張無重大不實表述」</text>
  <text x="36" y="362" fill="#0369a1" font-size="11">• 查證程序嚴謹、證據充分，風險較低</text>
  <text x="36" y="384" fill="#1d4ed8" font-size="10.5" font-weight="700">→ 我國環境部碳費/擴大盤查多採合理保證</text>

  <rect x="348" y="298" width="308" height="106" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
  <text x="502" y="320" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="700">有限保證等級 (Limited Assurance)</text>
  <text x="360" y="342" fill="#166534" font-size="11">• 否定語氣聲明：「未發現任何重大不實表述」</text>
  <text x="360" y="362" fill="#166534" font-size="11">• 查證強度次之，成本較低</text>
  <text x="360" y="384" fill="#15803d" font-size="10.5" font-weight="700">→ 常用於自願性揭露或類別 3～6 間接排放</text>
</svg>
  `,
  "u3_methods": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u3mt_p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#7e22ce"/></marker>
    <marker id="arr_u3mt_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#2563eb"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">垂直與水平查證路徑、四種測試方法與證據抽樣 (Day 3 P17–18, P23)</text>

  <!-- Vertical Audit Loop (Day 3 P17) -->
  <rect x="24" y="44" width="388" height="214" rx="8" fill="#ffffff" stroke="#7e22ce" stroke-width="1.5"/>
  <text x="218" y="63" text-anchor="middle" fill="#6b21a8" font-size="12" font-weight="700">垂直查證 － 路徑查證循環 (P17)</text>

  <rect x="36" y="72" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="88" y="88" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">盤查政策或聲明</text>
  <rect x="166" y="72" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="218" y="88" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">GHG 種類</text>
  <rect x="296" y="72" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="348" y="88" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">排放源鑑別</text>

  <rect x="296" y="122" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="348" y="138" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">選擇計算方法</text>
  <rect x="296" y="172" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="348" y="188" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">排放係數選用</text>

  <rect x="296" y="222" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="348" y="238" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">排放量量化</text>
  <rect x="166" y="222" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="218" y="238" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">數據品質管理</text>
  <rect x="36" y="222" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="88" y="238" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">減量方案</text>
  <rect x="36" y="172" width="104" height="24" rx="4" fill="#e9d5ff" stroke="#9333ea"/><text x="88" y="188" text-anchor="middle" fill="#581c87" font-size="10.5" font-weight="700">盤查報告書</text>

  <!-- Loop Arrows -->
  <line x1="140" y1="84" x2="162" y2="84" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="270" y1="84" x2="292" y2="84" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="348" y1="96" x2="348" y2="118" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="348" y1="146" x2="348" y2="168" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="348" y1="196" x2="348" y2="218" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="296" y1="234" x2="274" y2="234" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="166" y1="234" x2="144" y2="234" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="88" y1="222" x2="88" y2="200" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>
  <line x1="88" y1="172" x2="88" y2="100" stroke="#7e22ce" stroke-width="1.8" marker-end="url(#arr_u3mt_p)"/>

  <!-- Center Green Core (P17) -->
  <rect x="176" y="114" width="84" height="20" rx="3" fill="#4ade80" stroke="#16a34a"/><text x="218" y="128" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">架構與權責</text>
  <rect x="176" y="137" width="84" height="20" rx="3" fill="#4ade80" stroke="#16a34a"/><text x="218" y="151" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">認知 / 能力</text>
  <rect x="176" y="160" width="84" height="20" rx="3" fill="#4ade80" stroke="#16a34a"/><text x="218" y="174" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">監督量測</text>
  <rect x="176" y="183" width="84" height="20" rx="3" fill="#4ade80" stroke="#16a34a"/><text x="218" y="197" text-anchor="middle" fill="#14532d" font-size="10" font-weight="700">文件 / 記錄</text>

  <!-- Right: 4 Test Methods (P23) -->
  <rect x="424" y="44" width="232" height="214" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="540" y="63" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">四種查證測試方法 (P23)</text>
  <text x="436" y="86" fill="#b91c1c" font-size="11" font-weight="700">1. 單據證據 (Vouching)</text>
  <text x="446" y="102" fill="#78350f" font-size="10">從清冊往回核對原始憑證/採購單</text>
  <text x="436" y="124" fill="#b91c1c" font-size="11" font-weight="700">2. 重新計算 (Re-computation)</text>
  <text x="446" y="140" fill="#78350f" font-size="10">重新驗算清冊公式與數據正確性</text>
  <text x="436" y="162" fill="#b91c1c" font-size="11" font-weight="700">3. 重新追溯 (Re-tracing)</text>
  <text x="446" y="178" fill="#78350f" font-size="10">從現場源頭/監測順推至彙報清冊</text>
  <text x="436" y="200" fill="#b91c1c" font-size="11" font-weight="700">4. 確認 (Confirmation)</text>
  <text x="446" y="216" fill="#78350f" font-size="10">取得客觀第三方文件 (電錶校正紀錄)</text>
  <text x="540" y="244" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="700">證據：物理性 ＞ 文件性 ＞ 證詞性</text>

  <!-- Bottom: Horizontal Audit (P18) + Sampling -->
  <rect x="24" y="270" width="632" height="140" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="340" y="290" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">水平查證 － 部門查證鏈 (P18) 與抽樣比例</text>

  <rect x="42" y="302" width="96" height="30" rx="5" fill="#fed7aa" stroke="#ea580c"/><text x="90" y="322" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">廠務部</text>
  <rect x="166" y="302" width="96" height="30" rx="5" fill="#fed7aa" stroke="#ea580c"/><text x="214" y="322" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">安環部</text>
  <rect x="290" y="302" width="96" height="30" rx="5" fill="#fed7aa" stroke="#ea580c"/><text x="338" y="322" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">製造部</text>
  <rect x="414" y="302" width="96" height="30" rx="5" fill="#fed7aa" stroke="#ea580c"/><text x="462" y="322" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">品保部</text>
  <rect x="538" y="302" width="96" height="30" rx="5" fill="#fed7aa" stroke="#ea580c"/><text x="586" y="322" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="700">總經理室</text>

  <line x1="138" y1="317" x2="162" y2="317" stroke="#7e22ce" stroke-width="2" marker-end="url(#arr_u3mt_p)"/>
  <line x1="262" y1="317" x2="286" y2="317" stroke="#7e22ce" stroke-width="2" marker-end="url(#arr_u3mt_p)"/>
  <line x1="386" y1="317" x2="410" y2="317" stroke="#7e22ce" stroke-width="2" marker-end="url(#arr_u3mt_p)"/>
  <line x1="510" y1="317" x2="534" y2="317" stroke="#7e22ce" stroke-width="2" marker-end="url(#arr_u3mt_p)"/>

  <text x="90" y="348" text-anchor="middle" fill="#334155" font-size="10">氣體清查/排放源</text>
  <text x="214" y="348" text-anchor="middle" fill="#334155" font-size="10">盤查清冊彙整</text>
  <text x="338" y="348" text-anchor="middle" fill="#334155" font-size="10">製程氣體/活動數據</text>
  <text x="462" y="348" text-anchor="middle" fill="#334155" font-size="10">內外部查證</text>
  <text x="586" y="348" text-anchor="middle" fill="#334155" font-size="10">減量聲明簽核</text>

  <rect x="42" y="362" width="592" height="36" rx="5" fill="#ffffff" stroke="#94a3b8"/>
  <text x="338" y="384" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">抽樣技巧：挑選式 (高排放/高風險) ・ 隨機式 ・ 100% 全查 ｜ 筆數抽樣比例參考：50% / 10% / 5% / 1%</text>
</svg>
  `,
  "u3_report": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u3r_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">資訊管理程序書、推行委員會與 7 章報告書建置 (Day 3 P43, P58)</text>

  <!-- Top: Management Procedure & Committee (P43) -->
  <rect x="24" y="44" width="632" height="104" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="340" y="64" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">溫室氣體盤查管理程序與推行委員會架構 (P43)</text>
  <rect x="38" y="74" width="142" height="60" rx="6" fill="#ffffff" stroke="#059669"/><text x="109" y="94" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">(1) 主任委員</text><text x="109" y="112" text-anchor="middle" fill="#047857" font-size="9.5">高階主管指派</text><text x="109" y="126" text-anchor="middle" fill="#047857" font-size="9.5">監督資源與查證小組</text>
  <rect x="192" y="74" width="142" height="60" rx="6" fill="#ffffff" stroke="#059669"/><text x="263" y="94" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">(2) 執行秘書</text><text x="263" y="112" text-anchor="middle" fill="#047857" font-size="9.5">規劃廠內 GHG 工作</text><text x="263" y="126" text-anchor="middle" fill="#047857" font-size="9.5">協調部門主要窗口</text>
  <rect x="346" y="74" width="142" height="60" rx="6" fill="#ffffff" stroke="#059669"/><text x="417" y="94" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">(3) 查核小組</text><text x="417" y="112" text-anchor="middle" fill="#047857" font-size="9.5">報告書完成後</text><text x="417" y="126" text-anchor="middle" fill="#047857" font-size="9.5">執行內部查證作業</text>
  <rect x="500" y="74" width="142" height="60" rx="6" fill="#ffffff" stroke="#059669"/><text x="571" y="94" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">(4) 推行委員</text><text x="571" y="112" text-anchor="middle" fill="#047857" font-size="9.5">能源/採購/儀電/環安</text><text x="571" y="126" text-anchor="middle" fill="#047857" font-size="9.5">數據蒐集與報告書</text>

  <!-- Middle: 7-Chapter Report Outline (Day 3 P58) -->
  <polygon points="240,158 440,158 456,170 440,182 240,182 224,170" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="340" y="175" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">溫室氣體報告書大綱 (7 章參考範本 P58)</text>

  <rect x="24" y="190" width="200" height="148" rx="14" fill="#fefce8" stroke="#ea580c" stroke-dasharray="4,3" stroke-width="1.5"/>
  <text x="38" y="212" fill="#0f172a" font-size="11" font-weight="700">第一章 公司簡介與政策聲明</text>
  <text x="44" y="230" fill="#713f12" font-size="10">▪ 組織描述 / 負責人員</text>
  <text x="44" y="246" fill="#713f12" font-size="10">▪ 涵蓋期間 / 公開限制</text>
  <text x="38" y="272" fill="#0f172a" font-size="11" font-weight="700">第二章 盤查邊界設定</text>
  <text x="44" y="290" fill="#713f12" font-size="10">▪ 公司組織圖 / 邊界範圍圖</text>
  <text x="44" y="306" fill="#713f12" font-size="10">▪ 組織與報告邊界變更說明</text>

  <rect x="240" y="190" width="200" height="148" rx="14" fill="#fefce8" stroke="#ea580c" stroke-dasharray="4,3" stroke-width="1.5"/>
  <text x="254" y="212" fill="#0f172a" font-size="11" font-weight="700">第三章 報告溫室氣體排放量</text>
  <text x="260" y="230" fill="#713f12" font-size="10">▪ 直接 / 能源間接 / 重大間接</text>
  <text x="260" y="246" fill="#713f12" font-size="10">▪ 生質燃料處理方式</text>
  <text x="260" y="262" fill="#713f12" font-size="10">▪ 排除門檻與減量措施說明</text>
  <text x="254" y="288" fill="#0f172a" font-size="11" font-weight="700">第四章 基準年設定與排放量</text>
  <text x="260" y="306" fill="#713f12" font-size="10">▪ 基準年選擇、調整與排放量</text>

  <rect x="456" y="190" width="200" height="148" rx="14" fill="#fefce8" stroke="#ea580c" stroke-dasharray="4,3" stroke-width="1.5"/>
  <text x="470" y="212" fill="#0f172a" font-size="11" font-weight="700">第五章 數據品質管理</text>
  <text x="476" y="230" fill="#713f12" font-size="10">▪ 量化方法 / 係數選用與變更</text>
  <text x="476" y="246" fill="#713f12" font-size="10">▪ 品質管理與不確定性分析</text>
  <text x="470" y="272" fill="#0f172a" font-size="11" font-weight="700">第六章 報告書查證</text>
  <text x="476" y="290" fill="#713f12" font-size="10">▪ 製作依據 / 查證狀況與聲明</text>
  <text x="470" y="314" fill="#0f172a" font-size="11" font-weight="700">第七章 報告書管理 (發行/保管)</text>

  <!-- Bottom: Retention 6 Years & CAR -->
  <rect x="24" y="350" width="632" height="60" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="340" y="372" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">矯正預防措施 (CAR) 與法規文件保存 6 年規定</text>
  <text x="340" y="394" text-anchor="middle" fill="#0369a1" font-size="10.5">不符合事項 → 開立 CAR 矯正追蹤 → 儀器校正與清冊憑證依環境部辦法保存至少 6 年</text>
</svg>
  `,
  "u3_sim": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'PingFang TC', sans-serif">
  <defs>
    <marker id="arr_u3s_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker>
  </defs>
  <rect x="8" y="8" width="664" height="414" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">內部查證模擬演練缺失與「碳排金好算」實作流程 (Day 3 P80–88, P99)</text>

  <!-- Top: 3 Classic Audit Defect Cases (P80, P85, P88) -->
  <rect x="24" y="46" width="200" height="106" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="124" y="66" text-anchor="middle" fill="#991b1b" font-size="11.5" font-weight="700">案例 1-1：商用冰箱冷媒</text>
  <text x="36" y="86" fill="#7f1d1d" font-size="10.5">• 茶水間/實驗室小型冰箱</text>
  <text x="36" y="104" fill="#7f1d1d" font-size="10.5">• 不可因體積小未評估即漏盤</text>
  <text x="36" y="122" fill="#b91c1c" font-size="10" font-weight="700">→ 須依銘牌鑑別 R-134a</text>
  <text x="36" y="138" fill="#b91c1c" font-size="10">　與填充量/逸散率計算</text>

  <rect x="240" y="46" width="200" height="106" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="340" y="66" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">案例 1-2：電力跨月拆算</text>
  <text x="252" y="86" fill="#78350f" font-size="10.5">• 台電帳單區間跨 12月~1月</text>
  <text x="252" y="104" fill="#78350f" font-size="10.5">• 不可整張計入或整張剔除</text>
  <text x="252" y="122" fill="#b45309" font-size="10" font-weight="700">→ 須依計費天數比例拆算</text>
  <text x="252" y="138" fill="#b45309" font-size="10">　至 1~12 月盤查年度</text>

  <rect x="456" y="46" width="200" height="106" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="556" y="66" text-anchor="middle" fill="#0c4a6e" font-size="11.5" font-weight="700">案例 1-3：共用柴油槽</text>
  <text x="468" y="86" fill="#0c4a6e" font-size="10.5">• 同一柴油槽年購 1 公秉</text>
  <text x="468" y="104" fill="#0c4a6e" font-size="10.5">• 供應發電機(0.2)＋堆高機(0.8)</text>
  <text x="468" y="122" fill="#0369a1" font-size="10" font-weight="700">→ 須依領用/時數切割分算</text>
  <text x="468" y="138" fill="#0369a1" font-size="10">　分別套用固定(E)與移動(T)</text>

  <!-- Middle: 6-Step Carbon Calculator Workflow (P99, P101) -->
  <rect x="24" y="166" width="632" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="340" y="188" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">產發署「碳排金好算」數位工具 6 步驟 (Day 3 P99, P101)</text>

  <rect x="38" y="202" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="130" y="220" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">① 登入首頁</text>
  <text x="130" y="236" text-anchor="middle" fill="#047857" font-size="9.5">訪客試算 vs 會員(4類別/匯出)</text>

  <rect x="248" y="202" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="340" y="220" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">② 閱讀提醒</text>
  <text x="340" y="236" text-anchor="middle" fill="#047857" font-size="9.5">確認單位 (燃料/電力/冷媒)</text>

  <rect x="458" y="202" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="550" y="220" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">③ 盤點用能</text>
  <text x="550" y="236" text-anchor="middle" fill="#047857" font-size="9.5">彙整台電電費單與燃料紀錄</text>

  <line x1="222" y1="224" x2="244" y2="224" stroke="#059669" stroke-width="2" marker-end="url(#arr_u3s_g)"/>
  <line x1="432" y1="224" x2="454" y2="224" stroke="#059669" stroke-width="2" marker-end="url(#arr_u3s_g)"/>

  <rect x="38" y="258" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="130" y="276" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">④ 鍵入用量</text>
  <text x="130" y="292" text-anchor="middle" fill="#047857" font-size="9.5">填入焦炭/天然氣/冷媒/電力</text>

  <rect x="248" y="258" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="340" y="276" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">⑤ 估算碳排・掌握熱點</text>
  <text x="340" y="292" text-anchor="middle" fill="#047857" font-size="9.5">產出固定/移動/逸散/電力占比</text>

  <rect x="458" y="258" width="184" height="44" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="550" y="276" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700">⑥ 採取減碳措施</text>
  <text x="550" y="292" text-anchor="middle" fill="#047857" font-size="9.5">高效空調/空壓/鍋爐/熱回收</text>

  <line x1="222" y1="280" x2="244" y2="280" stroke="#059669" stroke-width="2" marker-end="url(#arr_u3s_g)"/>
  <line x1="432" y1="280" x2="454" y2="280" stroke="#059669" stroke-width="2" marker-end="url(#arr_u3s_g)"/>

  <!-- Bottom: ISO 14064-1 Audit Checklist Result -->
  <rect x="24" y="326" width="632" height="82" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
  <text x="340" y="348" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">ISO 14064-1 標準條文查檢表判定結果 (P112–122)</text>
  <text x="340" y="370" text-anchor="middle" fill="#0369a1" font-size="11">依標準條文 × 受稽部門查核 → 判定：【符合】 / 【一般缺失】 / 【重大缺失】</text>
  <text x="340" y="392" text-anchor="middle" fill="#475569" font-size="10">備註：碳排金好算僅供自行檢視；若須通過正式查證與盤查登錄，仍應依 ISO 規範與環境部指引辦理</text>
</svg>
  `,
  "u4_compare": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u4c_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#1e40af"/>
    </marker>
    <marker id="arr_u4c_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#047857"/>
    </marker>
    <marker id="arr_u4c_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">組織盤查、CBAM 與產品碳足跡差異及 ISO 關聯架構 (Day1 p.6-7, 12-13)</text>

  <!-- Top comparison: 3 cards -->
  <rect x="16" y="36" width="198" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="115" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">① 組織溫室氣體盤查</text>
  <text x="115" y="71" text-anchor="middle" font-size="10.5" fill="#1e3a8a">ISO 14064-1 (以工廠/組織為單位)</text>
  <line x1="28" y1="79" x2="202" y2="79" stroke="#bfdbfe" stroke-width="1"/>
  <text x="26" y="96" font-size="10" fill="#334155">• 盤查對象：全廠年度總排碳量</text>
  <text x="26" y="112" font-size="10" fill="#334155">• 涵蓋類別：Cat. 1–6 (依重大性鑑別)</text>
  <text x="26" y="128" font-size="10" fill="#334155">• 產出文件：盤查清冊與報告</text>
  <text x="26" y="144" font-size="10" font-weight="600" fill="#1d4ed8">→ 看「整座工廠一年排多少」</text>

  <rect x="228" y="36" width="204" height="122" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="330" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">② CBAM 產品碳含量</text>
  <text x="330" y="71" text-anchor="middle" font-size="10.5" fill="#78350f">歐盟邊境調整機制 (以產品為單位)</text>
  <line x1="240" y1="79" x2="420" y2="79" stroke="#fde68a" stroke-width="1"/>
  <text x="238" y="96" font-size="10" fill="#334155">• 製程範圍：僅含 Cat. 1 (直接)＋Cat. 2 (電力)</text>
  <text x="238" y="112" font-size="10" fill="#334155">• 原料範圍：前驅物(Cat. 4)僅含其 Cat. 1、2</text>
  <text x="238" y="128" font-size="10" fill="#334155">• 不含配送、使用與廢棄階段</text>
  <text x="238" y="144" font-size="10" font-weight="600" fill="#b45309">→ 聚焦「製造製程與前驅物排放」</text>

  <rect x="446" y="36" width="218" height="122" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
  <text x="555" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">③ 產品碳足跡 (CFP)</text>
  <text x="555" y="71" text-anchor="middle" font-size="10.5" fill="#047857">ISO 14067:2018 (以單一產品為單位)</text>
  <line x1="458" y1="79" x2="652" y2="79" stroke="#a7f3d0" stroke-width="1"/>
  <text x="456" y="96" font-size="10" fill="#334155">• 涵蓋類別：原料(Cat.3-6)＋製造(Cat.1-2)</text>
  <text x="456" y="112" font-size="10" fill="#334155">• 係數內涵：含完整生命週期過程</text>
  <text x="456" y="128" font-size="10" fill="#334155">• 5 階段：原料→製造→配送→使用→廢棄</text>
  <text x="456" y="144" font-size="10" font-weight="600" fill="#047857">→ 追蹤「搖籃到墳墓 / 大門」總量</text>

  <!-- Divider -->
  <line x1="16" y1="170" x2="664" y2="170" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="340" y="188" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">ISO 1406X 與生命週期評估標準關聯圖 (CNS 14067 圖 1 &amp; 圖 2)</text>

  <!-- Bottom Left: LCA & Communication (CNS14067 Fig 2) -->
  <rect x="16" y="198" width="368" height="220" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="200" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">LCA 與足跡溝通關聯 (圖 2)</text>

  <rect x="26" y="226" width="110" height="44" rx="5" fill="#1e3a5f"/>
  <text x="81" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ISO 14044</text>
  <text x="81" y="256" text-anchor="middle" font-size="9" fill="#e2e8f0">對外溝通與關鍵審查</text>

  <rect x="144" y="226" width="96" height="44" rx="5" fill="#1e3a5f"/>
  <text x="192" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">ISO 14026</text>
  <text x="192" y="256" text-anchor="middle" font-size="9" fill="#e2e8f0">足跡溝通要求</text>

  <rect x="252" y="226" width="122" height="44" rx="5" fill="#1e3a5f"/>
  <text x="313" y="241" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fef08a">ISO 14040 / 14044</text>
  <text x="313" y="255" text-anchor="middle" font-size="9" fill="#e2e8f0">LCA 原則與架構</text>
  <text x="313" y="266" text-anchor="middle" font-size="8.5" fill="#fde047">+ ISO/TS 14027 (PCR)</text>

  <!-- ISO 14067 yellow box -->
  <rect x="258" y="286" width="110" height="28" rx="5" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="313" y="304" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">ISO 14067</text>
  <line x1="313" y1="270" x2="313" y2="284" stroke="#1e40af" stroke-width="1.5" marker-end="url(#arr_u4c_b)"/>

  <!-- 研究報告 -->
  <rect x="254" y="328" width="118" height="28" rx="5" fill="#1e40af"/>
  <text x="313" y="346" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">碳足跡研究報告</text>
  <line x1="313" y1="314" x2="313" y2="326" stroke="#1e40af" stroke-width="1.5" marker-end="url(#arr_u4c_b)"/>

  <!-- 內部應用 -->
  <rect x="266" y="378" width="94" height="26" rx="5" fill="#fee2e2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="313" y="395" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">內部應用</text>
  <line x1="313" y1="356" x2="313" y2="376" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#arr_u4c_r)"/>
  <text x="345" y="370" text-anchor="middle" font-size="8.5" fill="#64748b">不對外溝通</text>

  <!-- 環境足跡溝通 -->
  <rect x="52" y="302" width="128" height="28" rx="5" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="116" y="320" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">環境足跡溝通</text>
  <line x1="254" y1="342" x2="182" y2="320" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#arr_u4c_r)"/>
  <text x="215" y="343" text-anchor="middle" font-size="8.5" fill="#b91c1c">對外溝通</text>

  <!-- arrows from 14044 & 14026 to 環境足跡溝通 -->
  <path d="M81 270 L81 286 L116 286 L116 300" fill="none" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4c_b)"/>
  <path d="M192 270 L192 286 L116 286" fill="none" stroke="#1e40af" stroke-width="1.3"/>

  <!-- ISO/TS 14071 -->
  <rect x="44" y="366" width="144" height="38" rx="5" fill="#fdf2f8" stroke="#1e3a5f" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="116" y="382" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">ISO/TS 14071</text>
  <text x="116" y="396" text-anchor="middle" font-size="9" fill="#475569">關鍵性審查額外要求</text>
  <line x1="116" y1="366" x2="116" y2="332" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4c_b)"/>

  <!-- Bottom Right: ISO 1406X 查證與認證架構 (CNS14067 Fig 1) -->
  <rect x="396" y="198" width="268" height="220" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="530" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">ISO 1406X 查證與認證體系 (圖 1)</text>

  <rect x="408" y="226" width="78" height="44" rx="5" fill="#1e3a5f"/>
  <text x="447" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">組織面</text>
  <text x="447" y="256" text-anchor="middle" font-size="9" fill="#fde047">14064-1</text>

  <rect x="492" y="226" width="78" height="44" rx="5" fill="#1e3a5f"/>
  <text x="531" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">技術/專案</text>
  <text x="531" y="256" text-anchor="middle" font-size="9" fill="#fde047">14064-2</text>

  <rect x="576" y="226" width="78" height="44" rx="5" fill="#047857"/>
  <text x="615" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">產品面</text>
  <text x="615" y="256" text-anchor="middle" font-size="9" fill="#fef08a">14067</text>

  <rect x="408" y="284" width="246" height="26" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
  <text x="531" y="301" text-anchor="middle" font-size="10" font-weight="600" fill="#1e293b">溫室氣體聲明 (與預期使用者一致)</text>
  <line x1="447" y1="270" x2="447" y2="282" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4c_b)"/>
  <line x1="531" y1="270" x2="531" y2="282" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4c_b)"/>
  <line x1="615" y1="270" x2="615" y2="282" stroke="#047857" stroke-width="1.3" marker-end="url(#arr_u4c_g)"/>

  <rect x="408" y="324" width="246" height="28" rx="5" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2"/>
  <text x="531" y="342" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">ISO 14064-3 聲明之確證與查證規範</text>
  <line x1="531" y1="324" x2="531" y2="312" stroke="#b91c1c" stroke-width="1.3" marker-end="url(#arr_u4c_r)"/>

  <rect x="408" y="362" width="246" height="44" rx="5" fill="#fecdd3" stroke="#e11d48" stroke-width="1.2"/>
  <text x="531" y="378" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">ISO 14065 (查證機構) &amp; 14066 (適任性)</text>
  <text x="531" y="394" text-anchor="middle" font-size="9" fill="#9f1239">TAF 評鑑 ⇄ IAF 互認 → 第三方查證機構</text>
  <line x1="531" y1="362" x2="531" y2="354" stroke="#b91c1c" stroke-width="1.3" marker-end="url(#arr_u4c_r)"/>
</svg>
  `,
  "u4_verify": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u4v_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#15803d"/>
    </marker>
    <marker id="arr_u4v_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">第三方查證 (兩階段) 與關鍵性審查 (6 步驟) 作業流程 (Day1 p.36, 40)</text>

  <!-- Left Panel: 第三方查證流程 (Day1 p.36) -->
  <rect x="14" y="36" width="388" height="382" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
  <rect x="14" y="36" width="388" height="28" rx="8" fill="#16a34a"/>
  <text x="208" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">A. 第三方查證流程 (約 1 個月｜5 家認可機構)</text>

  <!-- Left column of flow: 申請 -> 決定範圍 -> 簽約 -->
  <rect x="26" y="76" width="84" height="30" rx="14" fill="#84cc16"/>
  <text x="68" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1a2e05">申請查證</text>

  <rect x="26" y="122" width="84" height="30" rx="14" fill="#84cc16"/>
  <text x="68" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1a2e05">決定查證範圍</text>

  <rect x="26" y="168" width="84" height="34" rx="10" fill="#84cc16"/>
  <text x="68" y="189" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1a2e05">簽約排時程</text>

  <line x1="68" y1="106" x2="68" y2="120" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>
  <line x1="68" y1="152" x2="68" y2="166" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 文件審查 -->
  <rect x="132" y="76" width="90" height="30" rx="14" fill="#ffffff" stroke="#84cc16" stroke-width="2"/>
  <text x="177" y="95" text-anchor="middle" font-size="10.5" font-weight="700" fill="#365314">文件審查</text>
  <path d="M110 185 L120 185 L120 91 L130 91" fill="none" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <rect x="230" y="72" width="162" height="38" rx="4" fill="#fff7ed" stroke="#fb923c" stroke-width="1"/>
  <text x="236" y="87" font-size="9" font-weight="700" fill="#c2410c">不到現場</text>
  <text x="236" y="101" font-size="8.5" fill="#431407">確認清冊與報告完整程度</text>

  <!-- Stage 1 -->
  <rect x="132" y="122" width="144" height="72" rx="4" fill="#f7fee7" stroke="#65a30d" stroke-width="1.5"/>
  <text x="204" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#365314">第一階段 (到現場)</text>
  <text x="138" y="154" font-size="9" fill="#1e293b">• 確認活動數據完整/正確性</text>
  <text x="138" y="168" font-size="9" fill="#1e293b">• 收集、分配、假設合理性</text>
  <text x="138" y="182" font-size="9" fill="#1e293b">• 現場核對第一階段疑慮</text>
  <path d="M177 106 L177 120" fill="none" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 缺失事項 1 -->
  <polygon points="310,136 334,158 310,180 286,158" fill="#ffffff" stroke="#84cc16" stroke-width="1.5"/>
  <text x="310" y="155" text-anchor="middle" font-size="8.5" font-weight="700" fill="#365314">缺失</text>
  <text x="310" y="167" text-anchor="middle" font-size="8.5" font-weight="700" fill="#365314">事項</text>
  <line x1="276" y1="158" x2="284" y2="158" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 修正 1 -->
  <rect x="342" y="136" width="52" height="44" rx="6" fill="#a3e635"/>
  <text x="368" y="154" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1a2e05">申請者</text>
  <text x="368" y="168" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1a2e05">修正/確認</text>
  <line x1="334" y1="158" x2="340" y2="158" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- Stage 2 -->
  <rect x="132" y="216" width="144" height="74" rx="4" fill="#f7fee7" stroke="#65a30d" stroke-width="1.5"/>
  <text x="204" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#365314">第二階段 (不一定到現場)</text>
  <text x="138" y="248" font-size="9" fill="#1e293b">• 確認係數引用之合理性</text>
  <text x="138" y="262" font-size="9" fill="#1e293b">• 複核第一階段須現場確認</text>
  <text x="138" y="276" font-size="9" fill="#1e293b">  之修正事項</text>
  <path d="M368 180 L368 202 L204 202 L204 214" fill="none" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 缺失事項 2 -->
  <polygon points="310,231 334,253 310,275 286,253" fill="#ffffff" stroke="#84cc16" stroke-width="1.5"/>
  <text x="310" y="250" text-anchor="middle" font-size="8.5" font-weight="700" fill="#365314">缺失</text>
  <text x="310" y="262" text-anchor="middle" font-size="8.5" font-weight="700" fill="#365314">事項</text>
  <line x1="276" y1="253" x2="284" y2="253" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 修正 2 -->
  <rect x="342" y="231" width="52" height="44" rx="6" fill="#a3e635"/>
  <text x="368" y="249" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1a2e05">申請者</text>
  <text x="368" y="263" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1a2e05">修正/確認</text>
  <line x1="334" y1="253" x2="340" y2="253" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 發出查證聲明書 -->
  <rect x="186" y="308" width="144" height="32" rx="14" fill="#65a30d"/>
  <text x="258" y="328" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">發出查證聲明書</text>
  <path d="M368 275 L368 324 L332 324" fill="none" stroke="#15803d" stroke-width="1.5" marker-end="url(#arr_u4v_g)"/>

  <!-- 5家認可機構 -->
  <rect x="24" y="352" width="368" height="56" rx="6" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1"/>
  <text x="34" y="370" font-size="9.5" font-weight="700" fill="#166534">環境部認可 5 家碳標籤查驗機構：</text>
  <text x="34" y="386" font-size="10" font-weight="600" fill="#14532d">BSI、TÜV-Rh、BV (艾法諾)、SGS、AFNOR</text>
  <text x="34" y="400" font-size="9" fill="#475569">※ 申請台灣碳標籤 / 減碳標籤 (5年減碳≥3%) 必備</text>

  <!-- Right Panel: 關鍵性審查 6 步驟 (Day1 p.40) -->
  <rect x="412" y="36" width="254" height="382" rx="8" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.5"/>
  <rect x="412" y="36" width="254" height="28" rx="8" fill="#0284c7"/>
  <text x="539" y="55" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">B. 關鍵性審查作業流程 (6 步驟)</text>

  <rect x="424" y="74" width="230" height="46" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2"/>
  <text x="434" y="90" font-size="10.5" font-weight="700" fill="#0369a1">01 申請 (檢附 7 項必要文件)</text>
  <text x="434" y="104" font-size="8.5" fill="#334155">申請書、照片、報告、清冊、製程圖、</text>
  <text x="434" y="115" font-size="8.5" fill="#334155">補充說明、系列產品重疊檢核表</text>

  <rect x="424" y="130" width="230" height="34" rx="6" fill="#dcfce7" stroke="#4ade80" stroke-width="1.2"/>
  <text x="434" y="146" font-size="10.5" font-weight="700" fill="#166534">02 文件檢核</text>
  <text x="434" y="159" font-size="8.5" fill="#334155">檢核數據完整性、合理性及 PCR 吻合度</text>
  <line x1="539" y1="120" x2="539" y2="128" stroke="#0369a1" stroke-width="1.5" marker-end="url(#arr_u4v_b)"/>

  <rect x="424" y="174" width="230" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="539" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">03 廠商回覆與補件</text>
  <line x1="539" y1="164" x2="539" y2="172" stroke="#0369a1" stroke-width="1.5" marker-end="url(#arr_u4v_b)"/>

  <rect x="424" y="212" width="230" height="62" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="434" y="229" font-size="10.5" font-weight="700" fill="#1e40af">04 專業審查 (透過 3 位委員)</text>
  <text x="434" y="244" font-size="9" fill="#1e293b">通知委員 → 委員提建議 ⇄ 回覆修正</text>
  <text x="434" y="258" font-size="9" fill="#1e293b">→ 選擇性現場勘查 → 建議全數釐清</text>
  <line x1="539" y1="202" x2="539" y2="210" stroke="#0369a1" stroke-width="1.5" marker-end="url(#arr_u4v_b)"/>

  <rect x="424" y="284" width="230" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
  <text x="539" y="302" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">05 廠商回覆確認</text>
  <line x1="539" y1="274" x2="539" y2="282" stroke="#0369a1" stroke-width="1.5" marker-end="url(#arr_u4v_b)"/>

  <rect x="424" y="322" width="230" height="44" rx="6" fill="#fef08a" stroke="#eab308" stroke-width="1.5"/>
  <text x="539" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">06 核發總結報告與聲明</text>
  <text x="539" y="356" text-anchor="middle" font-size="9" fill="#854d0e">主審確認總結報告 → 核發審查聲明書</text>
  <line x1="539" y1="312" x2="539" y2="320" stroke="#0369a1" stroke-width="1.5" marker-end="url(#arr_u4v_b)"/>

  <rect x="424" y="376" width="230" height="32" rx="6" fill="#fff1f2" stroke="#fda4af" stroke-width="1"/>
  <text x="539" y="396" text-anchor="middle" font-size="9.5" font-weight="600" fill="#9f1239">國內申請碳標籤的另一替代審查途徑</text>
</svg>
  `,
  "u4_pcr": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u4p_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#1e40af"/>
    </marker>
    <marker id="arr_u4p_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#15803d"/>
    </marker>
    <marker id="arr_u4p_o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#c2410c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">產品類別規則 (PCR) 制定、公開磋商與維護作業流程 (Day1 p.75-84)</text>

  <!-- Left: ISO 14027 圖一 (是否需要制定新 PCR) -->
  <rect x="14" y="36" width="236" height="270" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="14" y="36" width="236" height="26" rx="8" fill="#2563eb"/>
  <text x="132" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1. 評估是否新建 (ISO 14027 圖一)</text>

  <rect x="30" y="72" width="84" height="24" rx="4" fill="#e2e8f0" stroke="#64748b"/>
  <text x="72" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">需要 PCR</text>

  <polygon points="72,106 122,128 72,150 22,128" fill="#3b82f6"/>
  <text x="72" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">該類別有</text>
  <text x="72" y="136" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">現成PCR?</text>
  <line x1="72" y1="96" x2="72" y2="104" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>

  <polygon points="186,106 238,128 186,150 134,128" fill="#3b82f6"/>
  <text x="186" y="125" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">現成PCR</text>
  <text x="186" y="136" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">需改版?</text>
  <line x1="122" y1="128" x2="132" y2="128" stroke="#15803d" stroke-width="1.3" marker-end="url(#arr_u4p_g)"/>
  <text x="127" y="122" text-anchor="middle" font-size="8" font-weight="700" fill="#15803d">是</text>

  <rect x="142" y="164" width="88" height="32" rx="4" fill="#dbeafe" stroke="#2563eb"/>
  <text x="186" y="178" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1e40af">否→審查後使用</text>
  <text x="186" y="190" text-anchor="middle" font-size="8.5" fill="#1e3a8a">是→PCR應予改版</text>
  <line x1="186" y1="150" x2="186" y2="162" stroke="#15803d" stroke-width="1.3" marker-end="url(#arr_u4p_g)"/>

  <polygon points="72,168 122,192 72,216 22,192" fill="#3b82f6"/>
  <text x="72" y="189" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">有適用LCA</text>
  <text x="72" y="200" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">文獻?</text>
  <line x1="72" y1="150" x2="72" y2="166" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>
  <text x="61" y="161" font-size="8" font-weight="700" fill="#b91c1c">否</text>

  <rect x="26" y="232" width="92" height="28" rx="4" fill="#64748b"/>
  <text x="72" y="244" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">修改文獻 /</text>
  <text x="72" y="255" text-anchor="middle" font-size="8.5" font-weight="700" fill="#ffffff">進行新 LCA</text>
  <line x1="72" y1="216" x2="72" y2="230" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>

  <rect x="142" y="232" width="88" height="28" rx="4" fill="#1d4ed8"/>
  <text x="186" y="249" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">草擬 &amp; 審查 PCR</text>
  <line x1="118" y1="246" x2="140" y2="246" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>
  <path d="M122 192 L134 192 L134 246 L140 246" fill="none" stroke="#1e40af" stroke-width="1.2"/>
  <text x="128" y="187" font-size="8" font-weight="700" fill="#15803d">是</text>

  <rect x="26" y="268" width="212" height="30" rx="4" fill="#f1f5f9"/>
  <text x="132" y="281" text-anchor="middle" font-size="8.5" font-weight="600" fill="#334155">分配原則順序：細分製程避免分配</text>
  <text x="132" y="293" text-anchor="middle" font-size="8.5" fill="#475569">→ 物理關聯(重量/能量) → 經濟價值比例</text>

  <!-- Center: 2. 初始階段 & 發展過程 (p.77, 79, 83) -->
  <rect x="262" y="36" width="404" height="270" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
  <rect x="262" y="36" width="404" height="26" rx="8" fill="#059669"/>
  <text x="464" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. 制定初始階段與公開磋商發展過程 (Day1 p.77, 79, 83)</text>

  <!-- Initial 3 steps -->
  <rect x="274" y="72" width="116" height="44" rx="5" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="332" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">① 組成任務小組</text>
  <text x="332" y="101" text-anchor="middle" font-size="8.5" fill="#581c87">起草草案、規劃時程</text>

  <rect x="402" y="72" width="122" height="44" rx="5" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="463" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#115e59">② 界定利害相關者</text>
  <text x="463" y="101" text-anchor="middle" font-size="8.5" fill="#134e4a">同業/公協會/學界/主管</text>

  <rect x="536" y="72" width="118" height="44" rx="5" fill="#ffedd5" stroke="#ea580c"/>
  <text x="595" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a3412">③ 向環境部提案</text>
  <text x="595" y="101" text-anchor="middle" font-size="8.5" fill="#7c2d12">(申請碳標籤才需要)</text>

  <line x1="390" y1="94" x2="400" y2="94" stroke="#15803d" stroke-width="1.3" marker-end="url(#arr_u4p_g)"/>
  <line x1="524" y1="94" x2="534" y2="94" stroke="#15803d" stroke-width="1.3" marker-end="url(#arr_u4p_g)"/>

  <!-- Development vertical/zigzag flow -->
  <rect x="274" y="132" width="110" height="30" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="329" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">PCR 草案一版</text>

  <rect x="414" y="132" width="128" height="30" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="478" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">利害相關者 &amp; 專家</text>
  <text x="478" y="158" text-anchor="middle" font-size="8.5" fill="#1e3a8a">公開磋商 (≥3位專家)</text>
  <line x1="384" y1="147" x2="412" y2="147" stroke="#1e40af" stroke-width="1.5" marker-end="url(#arr_u4p_b)"/>
  <text x="398" y="141" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">14天</text>

  <rect x="558" y="132" width="96" height="30" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="606" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">PCR 草案二版</text>
  <line x1="542" y1="147" x2="556" y2="147" stroke="#1e40af" stroke-width="1.5" marker-end="url(#arr_u4p_b)"/>

  <!-- Branch: 碳標籤用 vs 非碳標籤用 -->
  <rect x="274" y="180" width="118" height="34" rx="4" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="333" y="195" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">工作小組會議</text>
  <text x="333" y="208" text-anchor="middle" font-size="8.5" fill="#713f12">報告磋商與重大變更</text>

  <rect x="406" y="180" width="114" height="34" rx="4" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="463" y="195" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">草案二版 (修改)</text>
  <text x="463" y="208" text-anchor="middle" font-size="8.5" fill="#713f12">環境部審核確認</text>

  <rect x="534" y="180" width="120" height="34" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="594" y="195" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">PCR 1.0 版公告</text>
  <text x="594" y="208" text-anchor="middle" font-size="8.5" fill="#166534">正式版本公開</text>

  <path d="M606 162 L606 171 L333 171 L333 178" fill="none" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>
  <line x1="392" y1="197" x2="404" y2="197" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u4p_b)"/>
  <line x1="520" y1="197" x2="532" y2="197" stroke="#15803d" stroke-width="1.3" marker-end="url(#arr_u4p_g)"/>

  <rect x="274" y="226" width="380" height="68" rx="5" fill="#fff1f2" stroke="#fda4af" stroke-width="1"/>
  <text x="284" y="243" font-size="9.5" font-weight="700" fill="#be123c">非用於碳標籤申請之 PCR (不需工作小組與環境部審核)：</text>
  <text x="284" y="259" font-size="9" fill="#334155">1. 確認利害相關者與專家對草案二版與回應已無進一步建議</text>
  <text x="284" y="274" font-size="9" fill="#334155">2. 再等待 14 天無利害相關者提出異議 → 即可定案公開</text>
  <text x="284" y="288" font-size="8.5" fill="#64748b">※ 台灣碳標籤 PCR 有效期限：環境部核准後起算 5 年</text>

  <!-- Bottom: 3. 規則制定完成後的維護 (p.84) -->
  <rect x="14" y="316" width="652" height="102" rx="8" fill="#ffffff" stroke="#fdba74" stroke-width="1.5"/>
  <rect x="14" y="316" width="652" height="24" rx="8" fill="#ea580c"/>
  <text x="340" y="332" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. PCR 制定完成後的維護作業 (5 年效期屆滿或異動，Day1 p.84)</text>

  <rect x="28" y="350" width="198" height="56" rx="6" fill="#ffedd5" stroke="#f97316"/>
  <text x="127" y="368" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">不需要改動原文</text>
  <text x="127" y="385" text-anchor="middle" font-size="9.5" fill="#7c2d12">→ 展延有效期，變更版次</text>
  <text x="127" y="399" text-anchor="middle" font-size="8.5" fill="#9a3412">(例如更新效期與版次 2.0)</text>

  <rect x="242" y="350" width="198" height="56" rx="6" fill="#fef3c7" stroke="#eab308"/>
  <text x="341" y="368" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">需要改版 (技術/邊界變更)</text>
  <text x="341" y="385" text-anchor="middle" font-size="9.5" fill="#713f12">→ 所有制定流程再走一次</text>
  <text x="341" y="399" text-anchor="middle" font-size="8.5" fill="#854d0e">(重新提案/公開磋商/審查)</text>

  <rect x="456" y="350" width="196" height="56" rx="6" fill="#fee2e2" stroke="#ef4444"/>
  <text x="554" y="368" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">已不存在的產品類別</text>
  <text x="554" y="385" text-anchor="middle" font-size="9.5" fill="#7f1d1d">→ 廢棄該 PCR</text>
  <text x="554" y="399" text-anchor="middle" font-size="8.5" fill="#991b1b">(如燃油載具禁售後淘汰)</text>
</svg>
  `,
  "u4_dqr": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u4d_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#0369a1"/>
    </marker>
    <marker id="arr_u4d_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">碳足跡計算程序 (5 步驟) 與半定量系譜矩陣 DQR 評核 (Day1 p.92, 109, 194)</text>

  <!-- Left: 5 Steps (p.109) -->
  <rect x="14" y="36" width="320" height="382" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
  <rect x="14" y="36" width="320" height="26" rx="8" fill="#0284c7"/>
  <text x="174" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">碳足跡計算 5 步驟 (含啟始與後續階段)</text>

  <rect x="26" y="72" width="296" height="26" rx="5" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="174" y="89" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">啟始階段：設定目標 → 選擇產品 → 供應商參與</text>

  <!-- Step 1 -->
  <rect x="26" y="108" width="296" height="44" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.2"/>
  <circle cx="44" cy="130" r="11" fill="#1e3a8a"/>
  <text x="44" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">1</text>
  <text x="64" y="126" font-size="10.5" font-weight="700" fill="#713f12">建立製程流程圖</text>
  <text x="64" y="142" font-size="9" fill="#475569">原物料至廢棄之原料、能源、廢棄物投入與產出</text>

  <!-- Step 2 -->
  <rect x="26" y="162" width="296" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <circle cx="44" cy="184" r="11" fill="#1e3a8a"/>
  <text x="44" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">2</text>
  <text x="64" y="180" font-size="10.5" font-weight="700" fill="#14532d">界定邊界與優先順序</text>
  <text x="64" y="196" font-size="9" fill="#475569">依 PCR 決定 B2C/B2B 邊界與數據蒐集優先序</text>

  <line x1="174" y1="152" x2="174" y2="160" stroke="#0369a1" stroke-width="1.4" marker-end="url(#arr_u4d_b)"/>

  <!-- Step 3 -->
  <rect x="26" y="216" width="296" height="50" rx="6" fill="#d1fae5" stroke="#059669" stroke-width="1.2"/>
  <circle cx="44" cy="241" r="11" fill="#1e3a8a"/>
  <text x="44" y="245" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">3</text>
  <text x="64" y="234" font-size="10.5" font-weight="700" fill="#065f46">數據收集與分配</text>
  <text x="64" y="249" font-size="9" fill="#334155">一級/二級數據、質量/能量平衡、禁止碳抵換</text>
  <text x="64" y="261" font-size="8.5" font-weight="600" fill="#047857">※ 查證取樣廣度至少涵蓋前 75% 碳足跡累積量</text>
  <line x1="174" y1="206" x2="174" y2="214" stroke="#0369a1" stroke-width="1.4" marker-end="url(#arr_u4d_b)"/>

  <!-- Step 4 -->
  <rect x="26" y="276" width="296" height="42" rx="6" fill="#cffafe" stroke="#0891b2" stroke-width="1.2"/>
  <circle cx="44" cy="297" r="11" fill="#1e3a8a"/>
  <text x="44" y="301" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">4</text>
  <text x="64" y="294" font-size="10.5" font-weight="700" fill="#155e75">計算碳足跡</text>
  <text x="64" y="309" font-size="9" fill="#475569">Σ(活動數據 × 排放係數) × GWP (100年期)</text>
  <line x1="174" y1="266" x2="174" y2="274" stroke="#0369a1" stroke-width="1.4" marker-end="url(#arr_u4d_b)"/>

  <!-- Step 5 -->
  <rect x="26" y="328" width="296" height="44" rx="6" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
  <circle cx="44" cy="350" r="11" fill="#1e3a8a"/>
  <text x="44" y="354" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">5</text>
  <text x="64" y="346" font-size="10.5" font-weight="700" fill="#1e293b">品質評估 (DQR) &amp; 不確定性說明</text>
  <text x="64" y="362" font-size="9" fill="#475569">敏感度分析、系譜矩陣評分 → 產出報告與溝通</text>
  <line x1="174" y1="318" x2="174" y2="326" stroke="#0369a1" stroke-width="1.4" marker-end="url(#arr_u4d_b)"/>

  <rect x="26" y="382" width="296" height="26" rx="5" fill="#ecfccb" stroke="#65a30d"/>
  <text x="174" y="399" text-anchor="middle" font-size="9.5" font-weight="700" fill="#365314">後續階段：確認結果 → 碳足跡報告 → 對外溝通</text>

  <!-- Right: DQR 半定量系譜矩陣 (p.194-196) -->
  <rect x="346" y="36" width="320" height="382" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
  <rect x="346" y="36" width="320" height="26" rx="8" fill="#047857"/>
  <text x="506" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">環境部半定量系譜矩陣 (DQR) 評分方法</text>

  <text x="358" y="80" font-size="10" font-weight="700" fill="#0f172a">5 大數據品質指標 (每項評分 1～5 分，越低越好)：</text>

  <rect x="358" y="88" width="296" height="28" rx="4" fill="#f0fdf4" stroke="#86efac"/>
  <text x="366" y="106" font-size="9.5" font-weight="700" fill="#166534">1. 可靠性 (Re)</text>
  <text x="456" y="106" font-size="9" fill="#334155">基於量測且經查證 (1分) ～ 非合格估計 (5分)</text>

  <rect x="358" y="120" width="296" height="28" rx="4" fill="#f0fdf4" stroke="#86efac"/>
  <text x="366" y="138" font-size="9.5" font-weight="700" fill="#166534">2. 完整性 (Co)</text>
  <text x="456" y="138" font-size="9" fill="#334155">足量代表性場址與期間 (1分) ～ 未知 (5分)</text>

  <rect x="358" y="152" width="296" height="28" rx="4" fill="#f0fdf4" stroke="#86efac"/>
  <text x="366" y="170" font-size="9.5" font-weight="700" fill="#166534">3. 時間相關性 (Ti)</text>
  <text x="456" y="170" font-size="9" fill="#334155">與研究年差距 &lt;3年 (1分) ～ &gt;15年 (5分)</text>

  <rect x="358" y="184" width="296" height="28" rx="4" fill="#f0fdf4" stroke="#86efac"/>
  <text x="366" y="202" font-size="9.5" font-weight="700" fill="#166534">4. 地理相關性 (Ge)</text>
  <text x="456" y="202" font-size="9" fill="#334155">相同研究區域數據 (1分) ～ 未知區域 (5分)</text>

  <rect x="358" y="216" width="296" height="28" rx="4" fill="#f0fdf4" stroke="#86efac"/>
  <text x="366" y="234" font-size="9.5" font-weight="700" fill="#166534">5. 技術相關性 (Te)</text>
  <text x="456" y="234" font-size="9" fill="#334155">相同公司與製程技術 (1分) ～ 相關技術 (5分)</text>

  <!-- Platform Calculation Box -->
  <rect x="358" y="254" width="296" height="36" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="506" y="270" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">平台 Step 2：點選各項目分數 → 按「計算」</text>
  <text x="506" y="284" text-anchor="middle" font-size="8.5" fill="#334155">廠內活動數據通常為 1~2 分；係數分數視引用適合度而定</text>
  <line x1="506" y1="244" x2="506" y2="252" stroke="#047857" stroke-width="1.4" marker-end="url(#arr_u4d_g)"/>

  <!-- DQR Score Tiers (p.194) -->
  <text x="358" y="308" font-size="10" font-weight="700" fill="#0f172a">數據品質評分標準 (DQR 落點等級)：</text>

  <rect x="358" y="316" width="296" height="30" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="430" y="335" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">0 &lt; DQR ≤ 1.7</text>
  <text x="572" y="335" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">高品質 (High Quality)</text>

  <rect x="358" y="350" width="296" height="30" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="430" y="369" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">1.7 &lt; DQR ≤ 3.0</text>
  <text x="572" y="369" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">基本品質 (Basic Quality)</text>

  <rect x="358" y="384" width="296" height="30" rx="5" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="430" y="403" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">3.0 &lt; DQR ≤ 5.0</text>
  <text x="572" y="403" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">初估品質 (須改善熱點)</text>
</svg>
  `,
  "u4_ef": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u4e_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">排放係數引用優先順序 (6 層) 與碳足跡研究報告架構 (Day1 p.223, 235-236)</text>

  <!-- Left: 6-tier EF Priority (Day1 p.223) -->
  <rect x="14" y="36" width="356" height="382" rx="8" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.5"/>
  <rect x="14" y="36" width="356" height="26" rx="8" fill="#0284c7"/>
  <text x="192" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">引用排放係數之來源優先順序 (管理要點附件三)</text>

  <!-- Top Red Priority -->
  <rect x="28" y="72" width="328" height="42" rx="6" fill="#dc2626"/>
  <text x="192" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">★ 最優先：供應商實際盤查 / 實測資料</text>
  <text x="192" y="106" text-anchor="middle" font-size="9" fill="#fee2e2">直接來自上游供應商之第一手盤查係數</text>

  <!-- 1..5 stepped blue bars -->
  <rect x="40" y="124" width="316" height="44" rx="6" fill="#0ea5e9"/>
  <circle cx="58" cy="146" r="12" fill="#ffffff"/>
  <text x="58" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">1</text>
  <text x="80" y="142" font-size="10" font-weight="700" fill="#ffffff">環境部產品碳足跡資訊網資料庫</text>
  <text x="80" y="158" font-size="9.5" fill="#e0f2fe">碳足跡計算服務平台公用碳排放係數</text>

  <rect x="40" y="176" width="316" height="42" rx="6" fill="#0284c7"/>
  <circle cx="58" cy="197" r="12" fill="#ffffff"/>
  <text x="58" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">2</text>
  <text x="80" y="201" font-size="10" font-weight="700" fill="#ffffff">取得國內產品碳足跡標籤之產品</text>

  <rect x="40" y="226" width="316" height="42" rx="6" fill="#0369a1"/>
  <circle cx="58" cy="247" r="12" fill="#ffffff"/>
  <text x="58" y="251" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">3</text>
  <text x="80" y="251" font-size="10" font-weight="700" fill="#ffffff">經第三方外部查證之產品</text>

  <rect x="40" y="276" width="316" height="44" rx="6" fill="#1d4ed8"/>
  <circle cx="58" cy="298" r="12" fill="#ffffff"/>
  <text x="58" y="302" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">4</text>
  <text x="80" y="294" font-size="10" font-weight="700" fill="#ffffff">國際、國家或區域公告之</text>
  <text x="80" y="310" font-size="9.5" fill="#dbeafe">碳足跡生命週期排放係數</text>

  <rect x="40" y="328" width="316" height="44" rx="6" fill="#1e3a8a"/>
  <circle cx="58" cy="350" r="12" fill="#ffffff"/>
  <text x="58" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">5</text>
  <text x="80" y="346" font-size="10" font-weight="700" fill="#ffffff">生命週期評估軟體資料庫</text>
  <text x="80" y="362" font-size="9.5" fill="#dbeafe">或具有公信力文獻 (如 Ecoinvent / GaBi)</text>

  <rect x="28" y="382" width="328" height="26" rx="4" fill="#f1f5f9"/>
  <text x="192" y="399" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">※ 計算電力碳足跡須採含上游生命週期之係數，不可用組織盤查係數</text>

  <!-- Right: 碳足跡研究報告架構 (Day1 p.234-236) -->
  <rect x="382" y="36" width="284" height="382" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>
  <rect x="382" y="36" width="284" height="26" rx="8" fill="#059669"/>
  <text x="524" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">ISO 14067 碳足跡研究報告架構</text>

  <rect x="394" y="72" width="260" height="36" rx="5" fill="#f0fdf4" stroke="#86efac"/>
  <text x="404" y="88" font-size="9.5" font-weight="700" fill="#166534">報告種類區分 (p.234)：</text>
  <text x="404" y="102" font-size="8.5" fill="#334155">• 研究報告 (符合14067) / 揭露報告 (未經查證對外)</text>

  <rect x="394" y="116" width="260" height="122" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="404" y="133" font-size="10" font-weight="700" fill="#1e40af">報告一定要包含的 19 項內容 (p.235)：</text>
  <text x="404" y="149" font-size="8.5" fill="#1e293b">1-3. 功能單位與參考流、系統界限、重要單元過程</text>
  <text x="404" y="164" font-size="8.5" fill="#1e293b">4-6. 數據蒐集與來源、GHG清單、特徵化因子</text>
  <text x="404" y="179" font-size="8.5" fill="#1e293b">7-10. 截斷準則、分配方法、時間期間、數據說明</text>
  <text x="404" y="194" font-size="8.5" fill="#1e293b">11-13. 敏感度/不確定性、電力處理、闡釋結果</text>
  <text x="404" y="209" font-size="8.5" fill="#1e293b">14-16. 價值選擇、範圍修改理由、使用/廢棄情境</text>
  <text x="404" y="224" font-size="8.5" fill="#1e293b">17-19. 替代情境影響、代表時間期間、PCR 參照</text>

  <rect x="394" y="248" width="260" height="160" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="404" y="266" font-size="10" font-weight="700" fill="#065f46">一定要「分開描述」的 5 項內容 (p.236)：</text>
  <text x="404" y="286" font-size="9" font-weight="600" fill="#047857">① 各主要生命週期階段 GHG 排放與移除</text>
  <text x="416" y="299" font-size="8.5" fill="#334155">(含各階段絕對與相對貢獻比例)</text>
  <text x="404" y="317" font-size="9" font-weight="600" fill="#047857">② 源自化石之淨 GHG 排放量與移除量</text>
  <text x="404" y="335" font-size="9" font-weight="600" fill="#047857">③ 源自生物之淨 GHG 排放量與移除量</text>
  <text x="404" y="353" font-size="9" font-weight="600" fill="#047857">④ 直接土地利用變更 (dLUC) GHG 排放量</text>
  <text x="404" y="371" font-size="9" font-weight="600" fill="#047857">⑤ 來自飛機運輸之 GHG 排放量</text>
  <text x="404" y="395" font-size="8.5" fill="#64748b">※ 採 IPCC 最新版 100 年 GWP，以 kg CO2e 表示</text>
</svg>
  `,
  "u5_hbeam": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u5h_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#1e40af"/>
    </marker>
    <marker id="arr_u5h_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#dc2626"/>
    </marker>
    <marker id="arr_u5h_o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">靜玲鋼鐵 H 型鋼：宣告單位、製程地圖與 4 步驟實務演練 (Day2 p.7, 10-11)</text>

  <!-- Top Specs Banner (p.10-11) -->
  <rect x="14" y="36" width="652" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="26" y="55" font-size="10.5" font-weight="700" fill="#1e40af">適用 PCR：碳鋼及碳鋼產品 (PCR 2011:1.0)</text>
  <text x="330" y="55" font-size="10.5" font-weight="700" fill="#047857">系統邊界：B2B 搖籃至大門 (原料＋製造)</text>
  <text x="26" y="74" font-size="10.5" font-weight="700" fill="#0f172a">宣告單位 (Declared Unit)：1 個 350×350 mm，135 kg/m，長 7.4 m ＝ 1 公噸 (1,000 kg) H 型鋼</text>

  <!-- Middle: 製程地圖 (System boundaries, Day2 p.10) -->
  <rect x="14" y="94" width="652" height="202" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="340" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">鋼鐵產品系統界限與 H 型鋼製程地圖 (Day2 p.10)</text>

  <!-- Outer dashed red boundary: 碳鋼產品製造界限 -->
  <rect x="26" y="120" width="628" height="166" rx="6" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="580" y="133" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">碳鋼產品製造界限</text>

  <!-- Inner dotted blue boundary: 碳鋼製造界限 -->
  <rect x="38" y="138" width="446" height="138" rx="4" fill="#f8fafc" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="2 3"/>
  <text x="260" y="151" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">電弧爐煉鋼程序 / 一貫作業煉鋼程序 (碳鋼製造界限)</text>

  <!-- Stage label: 原料開採階段 -->
  <rect x="46" y="160" width="64" height="44" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="78" y="178" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">原料開採</text>
  <text x="78" y="192" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">階段</text>

  <rect x="132" y="160" width="108" height="44" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
  <text x="186" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">電弧爐鋼胚 / 廢鋼</text>
  <text x="186" y="193" text-anchor="middle" font-size="8.5" fill="#475569">輔料：自來水/油漆/焊條</text>
  <line x1="110" y1="182" x2="130" y2="182" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u5h_b)"/>

  <!-- 製造階段 -->
  <rect x="46" y="218" width="64" height="46" rx="4" fill="#dbeafe" stroke="#2563eb"/>
  <text x="78" y="236" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">製造階段</text>
  <text x="78" y="250" text-anchor="middle" font-size="8.5" fill="#1e3a8a">(煉鋼/鑄造)</text>

  <rect x="132" y="218" width="108" height="46" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
  <text x="186" y="237" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">電弧爐煉鋼 / 鑄造</text>
  <text x="186" y="252" text-anchor="middle" font-size="8.5" fill="#475569">產出鋼胚 (大/小鋼胚)</text>
  <line x1="186" y1="204" x2="186" y2="216" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u5h_b)"/>
  <text x="202" y="213" font-size="8" font-weight="600" fill="#0369a1">Trpt</text>

  <!-- 能源資源 & 排放副產品 -->
  <rect x="272" y="162" width="198" height="42" rx="4" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="371" y="179" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">廠內投入：電力、柴油、輔料</text>
  <text x="371" y="194" text-anchor="middle" font-size="8.5" fill="#475569">廠內產出：廢水、D-0902 廢棄物、CH4</text>

  <rect x="272" y="218" width="198" height="46" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.3"/>
  <text x="371" y="237" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">熱軋鋼胚 / 型鋼軋延製程</text>
  <text x="371" y="252" text-anchor="middle" font-size="8.5" fill="#475569">能源/資源投入 → 排放/廢鋼產出</text>
  <line x1="240" y1="241" x2="270" y2="241" stroke="#1e40af" stroke-width="1.3" marker-end="url(#arr_u5h_b)"/>
  <text x="255" y="235" text-anchor="middle" font-size="8" font-weight="600" fill="#0369a1">Trpt</text>

  <!-- Output H-beam -->
  <rect x="502" y="214" width="138" height="54" rx="6" fill="#1e3a8a"/>
  <text x="571" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">H 型鋼成品</text>
  <text x="571" y="252" text-anchor="middle" font-size="9" fill="#fde047">350×350 (1 公噸)</text>
  <line x1="470" y1="241" x2="500" y2="241" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr_u5h_r)"/>

  <!-- Bottom: 4-step Workshop Flow (Day2 p.7) -->
  <rect x="14" y="306" width="652" height="112" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5"/>
  <text x="340" y="325" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">兩階段實務演練 4 步驟流程 (Day2 p.7)</text>

  <rect x="26" y="336" width="144" height="70" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="98" y="354" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">STEP 1</text>
  <text x="98" y="370" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">取得原始資料</text>
  <text x="98" y="385" text-anchor="middle" font-size="8.5" fill="#475569">填寫盤查表：基本資料</text>
  <text x="98" y="398" text-anchor="middle" font-size="8.5" fill="#475569">(廠址、產品、宣告單位)</text>

  <rect x="186" y="336" width="148" height="70" rx="6" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="260" y="354" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">STEP 2</text>
  <text x="260" y="370" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">整理一單位活動數據</text>
  <text x="260" y="385" text-anchor="middle" font-size="8.5" fill="#475569">材料表 → 能源 → 製造排放</text>
  <text x="260" y="398" text-anchor="middle" font-size="8.5" fill="#475569">填入資訊網匯入表 (A-G欄)</text>

  <rect x="350" y="336" width="146" height="70" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="423" y="354" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">STEP 3</text>
  <text x="423" y="370" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">匹配排放係數</text>
  <text x="423" y="385" text-anchor="middle" font-size="8.5" fill="#475569">找出每項活動數據對應</text>
  <text x="423" y="398" text-anchor="middle" font-size="8.5" fill="#475569">之排碳係數 (H-K欄)</text>

  <rect x="512" y="336" width="142" height="70" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="583" y="354" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">STEP 4</text>
  <text x="583" y="370" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e293b">平台計算與分析</text>
  <text x="583" y="385" text-anchor="middle" font-size="8.5" fill="#475569">使用環境部碳足跡資訊網</text>
  <text x="583" y="398" text-anchor="middle" font-size="8.5" fill="#475569">算出碳足跡、熱點與報告</text>

  <line x1="170" y1="371" x2="184" y2="371" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr_u5h_o)"/>
  <line x1="334" y1="371" x2="348" y2="371" stroke="#d97706" stroke-width="1.6" marker-end="url(#arr_u5h_o)"/>
  <line x1="496" y1="371" x2="510" y2="371" stroke="#1e40af" stroke-width="1.6" marker-end="url(#arr_u5h_b)"/>
</svg>
  `,
  "u5_forms": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u5f_g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">原料與製造階段活動數據整理及匯入表建置流程 (Day2 p.13-27)</text>

  <!-- 3 Input Columns -->
  <!-- Col 1: 原料階段 -->
  <rect x="14" y="38" width="208" height="222" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="14" y="38" width="208" height="26" rx="8" fill="#2563eb"/>
  <text x="118" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1. 原料階段-原物料與運輸</text>
  <text x="24" y="80" font-size="9.5" font-weight="700" fill="#1e40af">• 主要原料 (專用於該產品)：</text>
  <text x="30" y="95" font-size="9" fill="#334155">電弧爐碳鋼鋼胚 (1,236 公噸)</text>
  <text x="24" y="115" font-size="9.5" font-weight="700" fill="#1e40af">• 輔助物料 (依重量比例分攤)：</text>
  <text x="30" y="130" font-size="9" fill="#334155">自來水 (23,610 m³)、油漆 (20加侖)、</text>
  <text x="30" y="144" font-size="9" fill="#334155">焊條 (經驗值估算)</text>
  <text x="24" y="164" font-size="9.5" font-weight="700" fill="#1e40af">• 來料運輸計算：</text>
  <text x="30" y="179" font-size="9" fill="#334155">供應商地址→廠址 (Google Map距離)</text>
  <text x="30" y="193" font-size="9" fill="#334155">重量(t) × 距離(km) ＝ 延噸公里 (tKM)</text>
  <rect x="24" y="206" width="188" height="44" rx="4" fill="#eff6ff"/>
  <text x="118" y="223" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">領用單扣減庫存 (非採購量)</text>
  <text x="118" y="238" text-anchor="middle" font-size="8.5" fill="#475569">極大/極小值以科學記號呈現 (2.88×10⁸)</text>

  <!-- Col 2: 製造階段 - 能源 -->
  <rect x="236" y="38" width="208" height="222" rx="8" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="236" y="38" width="208" height="26" rx="8" fill="#d97706"/>
  <text x="340" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. 製造階段-能源與運輸</text>
  <text x="246" y="80" font-size="9.5" font-weight="700" fill="#b45309">• 外購電力 (台電)：</text>
  <text x="252" y="95" font-size="9" fill="#334155">全廠用電 570,000 度 (kWh)</text>
  <text x="252" y="110" font-size="9" fill="#334155">依產品「重量比例」分攤</text>
  <text x="252" y="125" font-size="9" fill="#334155">跨月電費單須按「天數比例」拆算</text>
  <text x="246" y="148" font-size="9.5" font-weight="700" fill="#b45309">• 燃料 (緊急發電機柴油)：</text>
  <text x="252" y="163" font-size="9" fill="#334155">盤查表填寫實際用量</text>
  <text x="252" y="178" font-size="9" fill="#334155">算燃料運輸時須轉換為重量 (t)</text>
  <rect x="246" y="206" width="188" height="44" rx="4" fill="#fffbeb"/>
  <text x="340" y="223" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">可與組織碳盤查 (14064-1) 比對</text>
  <text x="340" y="238" text-anchor="middle" font-size="8.5" fill="#475569">確認全廠能源總量與分配合理性</text>

  <!-- Col 3: 製造階段 - 排放與廢棄物 -->
  <rect x="458" y="38" width="208" height="222" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>
  <rect x="458" y="38" width="208" height="26" rx="8" fill="#059669"/>
  <text x="562" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. 製造階段-排放與廢棄物</text>
  <text x="468" y="80" font-size="9.5" font-weight="700" fill="#047857">• 廢水排放 (p.23)：</text>
  <text x="474" y="95" font-size="9" fill="#334155">共 82 m³，自設處理後納管回收中心</text>
  <text x="468" y="115" font-size="9.5" font-weight="700" fill="#047857">• 廢棄物清除處理 (p.24)：</text>
  <text x="474" y="130" font-size="9" fill="#334155">一般事業廢棄物 D-0902 (6 公噸)</text>
  <text x="474" y="144" font-size="9" fill="#334155">永康焚化廠處理 (含清運距離)</text>
  <text x="468" y="164" font-size="9.5" font-weight="700" fill="#047857">• 化糞池逸散甲烷 CH4 (p.25)：</text>
  <text x="474" y="179" font-size="9" fill="#334155">249 天 × 35 員工 × 8 小時</text>
  <text x="474" y="193" font-size="9" fill="#334155">換算人年數後依重量比例分攤</text>
  <rect x="468" y="206" width="188" height="44" rx="4" fill="#ecfdf5"/>
  <text x="562" y="223" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">注意空/水/廢申報單據 (EMS)</text>
  <text x="562" y="238" text-anchor="middle" font-size="8.5" fill="#475569">需註明最終處置方式與處理廠址</text>

  <!-- Arrows down to 匯入表 -->
  <line x1="118" y1="260" x2="118" y2="288" stroke="#059669" stroke-width="2" marker-end="url(#arr_u5f_g)"/>
  <line x1="340" y1="260" x2="340" y2="288" stroke="#059669" stroke-width="2" marker-end="url(#arr_u5f_g)"/>
  <line x1="562" y1="260" x2="562" y2="288" stroke="#059669" stroke-width="2" marker-end="url(#arr_u5f_g)"/>

  <!-- Bottom: 環境部產品碳足跡資訊網匯入表 (Day2 p.27) -->
  <rect x="14" y="294" width="652" height="124" rx="8" fill="#ffffff" stroke="#059669" stroke-width="2"/>
  <rect x="14" y="294" width="652" height="28" rx="8" fill="#047857"/>
  <text x="340" y="313" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">匯出《環境部產品碳足跡資訊網匯入表》— 活動數據整理區 (A～G 欄，Day2 p.27)</text>

  <!-- Table preview -->
  <rect x="28" y="332" width="624" height="24" fill="#d1fae5" stroke="#10b981"/>
  <line x1="118" y1="332" x2="118" y2="380" stroke="#10b981"/>
  <line x1="186" y1="332" x2="186" y2="380" stroke="#10b981"/>
  <line x1="316" y1="332" x2="316" y2="380" stroke="#10b981"/>
  <line x1="406" y1="332" x2="406" y2="380" stroke="#10b981"/>
  <line x1="476" y1="332" x2="476" y2="380" stroke="#10b981"/>
  <line x1="574" y1="332" x2="574" y2="380" stroke="#10b981"/>

  <text x="73" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">A 生命週期階段</text>
  <text x="152" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">B 群組</text>
  <text x="251" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">C 項目名稱</text>
  <text x="361" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">D 總活動量</text>
  <text x="441" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">E 單位</text>
  <text x="525" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">F 每單位數量</text>
  <text x="613" y="348" text-anchor="middle" font-size="9" font-weight="700" fill="#065f46">G 單位</text>

  <rect x="28" y="356" width="624" height="24" fill="#ffffff" stroke="#10b981"/>
  <text x="73" y="372" text-anchor="middle" font-size="9" fill="#334155">原料取得 / 製造</text>
  <text x="152" y="372" text-anchor="middle" font-size="9" fill="#334155">原物料/能源</text>
  <text x="251" y="372" text-anchor="middle" font-size="9" fill="#334155">電弧爐鋼胚 / 台電電力</text>
  <text x="361" y="372" text-anchor="middle" font-size="9" fill="#334155">1,236 / 570,000</text>
  <text x="441" y="372" text-anchor="middle" font-size="9" fill="#334155">t / kWh</text>
  <text x="525" y="372" text-anchor="middle" font-size="9" fill="#334155">換算為每 1 t H型鋼</text>
  <text x="613" y="372" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">kg / kWh</text>

  <text x="340" y="402" text-anchor="middle" font-size="9.5" font-weight="600" fill="#065f46">✓ 完成活動數據整理並通過質能平衡檢核後，即可進入下一步「查找排放係數與填入 H～K 欄」</text>
</svg>
  `,
  "u5_platform": `
<svg viewBox="0 0 680 430" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, 'Microsoft JhengHei', sans-serif">
  <defs>
    <marker id="arr_u5p_b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#0284c7"/>
    </marker>
    <marker id="arr_u5p_r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="430" rx="10" fill="#f8fafc"/>
  <text x="340" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">環境部碳足跡資訊網：找係數、拆解檢核與匯入計算流程 (Day2 p.29-38)</text>

  <!-- Step 1: 找係數管道 (p.31, 33, 37) -->
  <rect x="14" y="38" width="206" height="214" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="14" y="38" width="206" height="26" rx="8" fill="#1d4ed8"/>
  <text x="117" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">1. 找尋排放係數 (p.31-37)</text>

  <rect x="26" y="74" width="182" height="36" rx="5" fill="#dc2626"/>
  <text x="117" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">最優先：供應商直接提供</text>
  <text x="117" y="103" text-anchor="middle" font-size="8.5" fill="#fee2e2">或上網檢索官方/第三方報告</text>

  <rect x="26" y="120" width="182" height="62" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="117" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e40af">環境部碳足跡資訊網查詢：</text>
  <text x="34" y="153" font-size="8.5" fill="#334155">註冊會員 → 碳足跡資料庫 →</text>
  <text x="34" y="167" font-size="8.5" fill="#334155">平台資料庫 (類別挑選 / 關鍵字)</text>

  <rect x="26" y="192" width="182" height="48" rx="5" fill="#f0fdf4" stroke="#86efac"/>
  <text x="117" y="209" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">查詢技巧：改以「材質」搜尋</text>
  <text x="117" y="224" text-anchor="middle" font-size="8.5" fill="#334155">例：查無「塑膠袋」→ 改查「HDPE」</text>

  <!-- Step 2: 係數使用前 4 檢核 (p.34-35) -->
  <rect x="236" y="38" width="212" height="214" rx="8" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>
  <rect x="236" y="38" width="212" height="26" rx="8" fill="#059669"/>
  <text x="342" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2. 使用前 4 大檢核與拆解</text>

  <text x="248" y="82" font-size="9.5" font-weight="700" fill="#065f46">① 揭露項目：</text>
  <text x="316" y="82" font-size="9" fill="#334155">品名、技術描述與製程</text>
  <text x="248" y="102" font-size="9.5" font-weight="700" fill="#065f46">② 單位與範圍：</text>
  <text x="326" y="102" font-size="9" fill="#334155">宣告單位 &amp; 系統邊界</text>
  <text x="248" y="122" font-size="9.5" font-weight="700" fill="#065f46">③ 數據品質：</text>
  <text x="316" y="122" font-size="9" fill="#334155">檢視係數之 Re / Co 分數</text>
  <text x="248" y="142" font-size="9.5" font-weight="700" fill="#065f46">④ 留意備註資訊：</text>
  <text x="344" y="142" font-size="9" fill="#334155">階段占比明細</text>

  <rect x="248" y="156" width="188" height="84" rx="6" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.3"/>
  <text x="342" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">⚠ 搖籃到墳墓係數須「拆解」</text>
  <text x="256" y="191" font-size="8.5" fill="#334155">若引用之原料係數包含 5 階段：</text>
  <text x="256" y="205" font-size="8.5" font-weight="700" fill="#be123c">只須取「原料取得＋製造」階段比例</text>
  <text x="256" y="219" font-size="8.5" fill="#334155">排除配送/使用/廢棄，避免重複多算</text>
  <text x="256" y="232" font-size="8" fill="#64748b">(例：85.27% + 0.44% = 85.71%)</text>

  <!-- Step 3: 匯入表 G/J 欄對齊 (p.29) -->
  <rect x="464" y="38" width="202" height="214" rx="8" fill="#ffffff" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="464" y="38" width="202" height="26" rx="8" fill="#d97706"/>
  <text x="565" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">3. 填入匯入表與單位對齊</text>

  <text x="474" y="82" font-size="9.5" font-weight="700" fill="#92400e">填入排放係數區 (H～K 欄)：</text>
  <text x="474" y="98" font-size="8.5" fill="#334155">H: 係數名稱 | I: 數值(kgCO2e/單位)</text>
  <text x="474" y="112" font-size="8.5" fill="#334155">J: 係數單位 | K: 數據來源</text>

  <rect x="474" y="126" width="182" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="565" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">⚠ 關鍵檢核：單位必須一致</text>
  <text x="565" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">活動數據單位 (G 欄)</text>
  <text x="565" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">＝＝ 必須等於 ＝＝</text>
  <text x="565" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">排放係數單位 (J 欄)</text>

  <text x="565" y="216" text-anchor="middle" font-size="8.5" font-weight="600" fill="#b45309">若 t 與 kg 未對齊，結果將差 1,000 倍！</text>
  <text x="565" y="232" text-anchor="middle" font-size="8.5" fill="#475569">建議統一換算為 kg 後再匯入</text>

  <line x1="220" y1="145" x2="234" y2="145" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr_u5p_b)"/>
  <line x1="448" y1="145" x2="462" y2="145" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr_u5p_b)"/>

  <!-- Bottom: Step 4 上平台操作與輸出 (p.7, p.38, Day1 p.230) -->
  <rect x="14" y="274" width="652" height="144" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
  <rect x="14" y="274" width="652" height="26" rx="8" fill="#0369a1"/>
  <text x="340" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">4. 上傳環境部產品碳足跡資訊網計算與報表輸出</text>

  <line x1="565" y1="252" x2="565" y2="272" stroke="#0284c7" stroke-width="1.8" marker-end="url(#arr_u5p_b)"/>

  <rect x="30" y="314" width="136" height="58" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="98" y="335" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">登入盤查專區</text>
  <text x="98" y="351" text-anchor="middle" font-size="8.5" fill="#334155">建立專案 / 產品資訊</text>
  <text x="98" y="364" text-anchor="middle" font-size="8.5" fill="#334155">上傳 Excel 匯入表</text>

  <rect x="190" y="314" width="136" height="58" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="258" y="335" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">系統自動計算</text>
  <text x="258" y="351" text-anchor="middle" font-size="8.5" fill="#334155">Σ(每單位數量 × 係數)</text>
  <text x="258" y="364" text-anchor="middle" font-size="8.5" fill="#334155">自動彙整各階段排碳</text>

  <rect x="350" y="314" width="144" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="422" y="335" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">DQR 評核與熱點分析</text>
  <text x="422" y="351" text-anchor="middle" font-size="8.5" fill="#334155">評定系譜矩陣品質等級</text>
  <text x="422" y="364" text-anchor="middle" font-size="8.5" fill="#334155">辨識高排碳原料/製程熱點</text>

  <rect x="518" y="314" width="134" height="58" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="585" y="335" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">匯出 7 大報表</text>
  <text x="585" y="351" text-anchor="middle" font-size="8.5" fill="#334155">盤查清單、熱點排名、</text>
  <text x="585" y="364" text-anchor="middle" font-size="8.5" fill="#334155">敏感度、簡表與報告</text>

  <line x1="166" y1="343" x2="188" y2="343" stroke="#0284c7" stroke-width="1.6" marker-end="url(#arr_u5p_b)"/>
  <line x1="326" y1="343" x2="348" y2="343" stroke="#0284c7" stroke-width="1.6" marker-end="url(#arr_u5p_b)"/>
  <line x1="494" y1="343" x2="516" y2="343" stroke="#0284c7" stroke-width="1.6" marker-end="url(#arr_u5p_b)"/>

  <text x="340" y="398" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0369a1">✓ 支援企業識別低碳鋼胚採購、製程節能改善與申請碳標籤 / 關鍵性審查文件產出</text>
</svg>
  `
};

// 簡報大綱模式 (Overview Slides)
window.NETZERO_OVERVIEW_SLIDES = [
  {
    "chapter_id": 1,
    "chapter_name": "全課程麥肯錫 SCQA 總覽",
    "page_num": "O-1",
    "title": "淨零碳規劃管理師 5 日課程總覽 (SCQA)",
    "subtitle": "串聯組織溫室氣體盤查 (ISO 14064-1) 與產品碳足跡 (ISO 14067) 實務",
    "takeaway": "企業面對碳費、CBAM 與供應鏈減碳壓力，須建立「盤查 → 足跡 → 查證 → 減碳」閉環。",
    "details": [
      "<strong>Situation (背景)</strong>：全球淨零浪潮（COP29、EU CBAM、IFRS S2）與台灣碳費徵收啟動，碳排數據已成為企業第二張財務報表。",
      "<strong>Complication (衝突)</strong>：企業常混淆組織盤查、產品碳足跡與 CBAM 邊界，且缺乏系統化表單、係數挑選準則與查證經驗。",
      "<strong>Question (核心問題)</strong>：如何從零建置符合 ISO 14064-1 與 ISO 14067 之可查證清冊，並精準掌握熱點進行減碳？",
      "<strong>Answer (解答)</strong>：透過本 5 日課程「邊源算報查減品」七字訣、LCA 系譜矩陣與環境部平台實作，打造可落地的企業淨零能力。"
    ],
    "metaphor": "就像個人理財要先記帳（組織碳盤查）、算出每筆消費成本（產品碳足跡）、請會計師核對帳本（內外部查證），才能精準節流省錢。",
    "industry": "製造業（鋼鐵、電子、汽車零組件）導入雙軌碳管理：廠區年度申報採用 ISO 14064-1，外銷歐盟與品牌客戶採用 ISO 14067 與 CBAM。",
    "flowchart_id": "exec_summary",
    "layout": "SCQA 結構化總覽與 5 日課程全景路徑圖",
    "related_questions": [
      {
        "subj": "primary_115_1_1",
        "id": 3,
        "label": "115年第一次初級 - 第一科 Q3",
        "preview": "下列哪項制度是巴黎協定下的重要市場機制？"
      },
      {
        "subj": "middle_115_1_2",
        "id": 1,
        "label": "115年第一次中級 - 第二科 Q1",
        "preview": "依《氣候變遷因應法》碳費制度之制度邏輯，下列敘述何者最為正確？"
      },
      {
        "subj": "primary_115_2_2",
        "id": 7,
        "label": "115年第二次初級 - 第二科 Q7",
        "preview": "關於事業執行溫室氣體排放量盤查的六步驟作業流程（1.盤查資料保存、2.邊界設 定、3.數據品質管理、4.排放源鑑別、…"
      }
    ]
  },
  {
    "chapter_id": 1,
    "chapter_name": "全域架構導覽",
    "page_num": "O-2",
    "title": "淨零碳規劃管理師：全域架構互動心智圖",
    "subtitle": "涵蓋 ISO 14064-1、ISO 14067、ISO 14068-1 與 EU CBAM（點擊節點可直接跳轉章節）",
    "is_mindmap": true,
    "svg_content": "\n<svg viewBox=\"0 0 1120 620\" width=\"100%\" height=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <marker id=\"mm-arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#64748b\"/>\n    </marker>\n    <linearGradient id=\"mm-center-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#059669\"/>\n      <stop offset=\"100%\" stop-color=\"#0d9488\"/>\n    </linearGradient>\n  </defs>\n  <g id=\"mindmap-container\">\n    <!-- 連線群組 -->\n    <path id=\"link-ch1\" d=\"M 560 310 C 560 220, 560 175, 560 120\" stroke=\"#94a3b8\" stroke-width=\"2.5\" fill=\"none\" stroke-dasharray=\"5,4\"/>\n    <path id=\"link-ch2\" d=\"M 465 290 C 370 250, 310 190, 230 145\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch3\" d=\"M 455 310 C 350 310, 290 310, 210 310\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch4\" d=\"M 465 330 C 370 375, 310 435, 230 480\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch5\" d=\"M 655 290 C 750 250, 810 215, 890 175\" stroke=\"#0284c7\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch6\" d=\"M 655 330 C 750 365, 810 385, 890 390\" stroke=\"#0284c7\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-cbam\" d=\"M 210 340 C 270 420, 410 515, 480 535\" stroke=\"#d97706\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n    <path id=\"link-14068\" d=\"M 560 355 C 560 425, 560 465, 560 510\" stroke=\"#0d9488\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n\n    <!-- 中心節點 -->\n    <g class=\"ch-node-group\" data-ch=\"1\" data-links=\"link-ch1,link-ch2,link-ch3,link-ch4,link-ch5,link-ch6\" style=\"cursor:pointer;\">\n      <rect x=\"445\" y=\"265\" width=\"230\" height=\"90\" rx=\"16\" fill=\"url(#mm-center-grad)\" stroke=\"#047857\" stroke-width=\"2.5\"/>\n      <text x=\"560\" y=\"302\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"700\">淨零碳規劃管理師</text>\n      <text x=\"560\" y=\"324\" text-anchor=\"middle\" fill=\"#ecfdf5\" font-size=\"12\" font-weight=\"600\">5日課程全域架構圖</text>\n      <text x=\"560\" y=\"343\" text-anchor=\"middle\" fill=\"#a7f3d0\" font-size=\"10.5\">GHG + CFP + NetZero</text>\n    </g>\n\n    <!-- 上方：第 1 章 全篇總結 -->\n    <g class=\"ch-node-group\" data-ch=\"1\" data-links=\"link-ch1\" style=\"cursor:pointer;\">\n      <rect x=\"440\" y=\"45\" width=\"240\" height=\"72\" rx=\"12\" class=\"mm-node-box\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/>\n      <text x=\"560\" y=\"74\" text-anchor=\"middle\" fill=\"#065f46\" font-size=\"13.5\" font-weight=\"700\">Ch.1 全篇內容總結</text>\n      <text x=\"560\" y=\"96\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"11\">組織盤查 × 產品足跡 × 查證減碳</text>\n    </g>\n\n    <!-- 左側群：GHG 溫室氣體盤查 3 日 (ISO 14064-1) -->\n    <g class=\"ch-node-group\" data-ch=\"2\" data-links=\"link-ch2\" style=\"cursor:pointer;\">\n      <rect x=\"40\" y=\"95\" width=\"235\" height=\"82\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"157\" y=\"122\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.2 單元一：盤查 Day 1</text>\n      <text x=\"157\" y=\"142\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">ISO 14064-1:2018 條文架構</text>\n      <text x=\"157\" y=\"160\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">邊界設定・基準年・重大間接排放</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"3\" data-links=\"link-ch3,link-cbam\" style=\"cursor:pointer;\">\n      <rect x=\"30\" y=\"268\" width=\"235\" height=\"84\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"147\" y=\"295\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.3 單元二：盤查 Day 2</text>\n      <text x=\"147\" y=\"315\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">類別 1-6 量化・GWP・係數優先序</text>\n      <text x=\"147\" y=\"334\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">固定/移動/冷媒/化糞池・CBAM</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"4\" data-links=\"link-ch4\" style=\"cursor:pointer;\">\n      <rect x=\"40\" y=\"440\" width=\"235\" height=\"82\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"157\" y=\"467\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.4 單元三：盤查 Day 3</text>\n      <text x=\"157\" y=\"487\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">內部查證技巧・0.5%/3%/5%門檻</text>\n      <text x=\"157\" y=\"505\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">程序書(6年)・報告書・碳排金好算</text>\n    </g>\n\n    <!-- 右側群：CFP 產品碳足跡 2 日 (ISO 14067) -->\n    <g class=\"ch-node-group\" data-ch=\"5\" data-links=\"link-ch5\" style=\"cursor:pointer;\">\n      <rect x=\"845\" y=\"135\" width=\"240\" height=\"82\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n      <text x=\"965\" y=\"162\" text-anchor=\"middle\" fill=\"#0c4a6e\" font-size=\"13\" font-weight=\"700\">Ch.5 單元四：碳足跡 Day 1</text>\n      <text x=\"965\" y=\"182\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"11\">ISO 14067:2018・PCR・LCA 盤查</text>\n      <text x=\"965\" y=\"200\" text-anchor=\"middle\" fill=\"#0284c7\" font-size=\"10.5\">系譜矩陣 DQR・75%查證・禁止抵換</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"6\" data-links=\"link-ch6\" style=\"cursor:pointer;\">\n      <rect x=\"845\" y=\"345\" width=\"240\" height=\"84\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n      <text x=\"965\" y=\"372\" text-anchor=\"middle\" fill=\"#0c4a6e\" font-size=\"13\" font-weight=\"700\">Ch.6 單元五：碳足跡 Day 2</text>\n      <text x=\"965\" y=\"392\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"11\">靜玲鋼鐵 H 型鋼 (1公噸) 實作</text>\n      <text x=\"965\" y=\"411\" text-anchor=\"middle\" fill=\"#0284c7\" font-size=\"10.5\">匯入表填寫・平台係數拆解檢核</text>\n    </g>\n\n    <!-- 下方整合：CBAM 與 ISO 14068-1 -->\n    <g class=\"ch-node-group\" data-ch=\"3\" data-links=\"link-cbam\" style=\"cursor:pointer;\">\n      <rect x=\"360\" y=\"515\" width=\"160\" height=\"62\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n      <text x=\"440\" y=\"541\" text-anchor=\"middle\" fill=\"#78350f\" font-size=\"12\" font-weight=\"700\">EU CBAM 碳含量</text>\n      <text x=\"440\" y=\"560\" text-anchor=\"middle\" fill=\"#92400e\" font-size=\"10.5\">CN代碼・SEEg (Cat.1+2)</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"2\" data-links=\"link-14068\" style=\"cursor:pointer;\">\n      <rect x=\"545\" y=\"515\" width=\"175\" height=\"62\" rx=\"10\" fill=\"#f0fdfa\" stroke=\"#0d9488\" stroke-width=\"1.8\"/>\n      <text x=\"632\" y=\"541\" text-anchor=\"middle\" fill=\"#134e4a\" font-size=\"12\" font-weight=\"700\">ISO 14068-1 碳中和</text>\n      <text x=\"632\" y=\"560\" text-anchor=\"middle\" fill=\"#115e59\" font-size=\"10.5\">盤查 → 減量 → 殘餘抵換</text>\n    </g>\n  </g>\n</svg>\n",
    "related_questions": [
      {
        "subj": "middle_115_2_2",
        "id": 25,
        "label": "115年第二次中級 - 第二科 Q25",
        "preview": "關於歐盟碳邊境調整機制（CBAM）對臺灣出口商之衝擊、申報規範與因應策 略，下列敘述何者正確？"
      },
      {
        "subj": "primary_115_1_1",
        "id": 48,
        "label": "115年第一次初級 - 第一科 Q48",
        "preview": "根據 ISO14068-1：2023 碳中和管理計畫碳足跡抵換要求，下列何者為執行溫室氣 體減量的優先順序？"
      },
      {
        "subj": "primary_115_3_2",
        "id": 35,
        "label": "115年第三次初級 - 第二科 Q35",
        "preview": "進行生命週期評估（Life Cycle Assessment, LCA）時，若要將產品碳足跡結果進行 「公開對外比較…"
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter_name": "單元一：GHG Day 1 大綱",
    "page_num": "O-3",
    "title": "單元一：溫室氣體盤查 Day 1 核心摘要",
    "subtitle": "國內外管理趨勢、ISO 14064-1:2018 條文架構與邊界/基準年實務",
    "takeaway": "掌握組織邊界三法與重大間接排放篩選準則，奠定完整且具一致性的盤查基礎。",
    "details": [
      "<strong>政策與標準定位</strong>：COP29、CBAM、環境部碳費與擴大盤查；ISO 14064-1:2018（邊、源、算、報、查、減、品）與五大原則。",
      "<strong>邊界界定實務</strong>：營運控制權法、財務控制權法、股權持分法；資本租賃與營運租賃歸屬判定。",
      "<strong>重大間接排放鑑別</strong>：依「好運算、排放量大、關注度高」篩選類別 3-6，並記錄排除理由。",
      "<strong>基準年與數據蒐集</strong>：併購、出售或重大誤差須重算基準年；建立跨部門推動小組與標準化蒐集表單。"
    ],
    "metaphor": "畫定組織邊界就像訂定家庭大掃除的責任範圍（哪些房間歸自己管、哪些是公設），先劃清界線才不會漏掃或重複算。",
    "industry": "跨廠區電子業與鋼鐵業在盤查初期，透過營運控制權法統一納管租賃廠房與子公司，並建立基準年重算門檻（如 3%）確保歷年減碳績效可比較。",
    "flowchart_id": "u1_boundary",
    "layout": "邊界界定與重大間接排放篩選流程",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 4,
        "label": "115年第一次初級 - 第二科 Q4",
        "preview": "若企業進行組織型溫室氣體盤查採用營運控制權原則設定邊界，下列哪一種情況 會被納入排放量？"
      },
      {
        "subj": "primary_115_1_2",
        "id": 30,
        "label": "115年第一次初級 - 第二科 Q30",
        "preview": "在查核一份盤查報告書時，發現其電力排放係數引用來源僅寫「經濟部能源署」。 依據 ISO14064-1 對於資訊透明度…"
      },
      {
        "subj": "primary_115_1_1",
        "id": 4,
        "label": "115年第一次初級 - 第一科 Q4",
        "preview": "關於 2023 年於杜拜舉行的 COP28，在最終決議中，締約方對化石燃料於能源系統 中的未來發展達成何種共識？"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "單元二：GHG Day 2 大綱",
    "page_num": "O-4",
    "title": "單元二：溫室氣體盤查 Day 2 核心摘要",
    "subtitle": "量化實務、類別 1-6 計算、CBAM 碳含量與企業案例演練",
    "takeaway": "熟練固定/移動/製程/逸散/能源與間接排放公式，區分地點別與市場別電力及 CBAM 邊界。",
    "details": [
      "<strong>係數優先序與 GWP</strong>：自廠發展優於國家/國際係數；ISO 14064-1:2018 採 AR6，環境部 113 年後清冊採 AR5。",
      "<strong>類別 1 直接排放</strong>：固定燃燒（低位熱值轉換）、移動燃燒 5 步驟、製程（防制設備破壞率）、冷媒與化糞池（0.00140625 公噸 CH4/人年）。",
      "<strong>類別 2 與類別 3-6</strong>：電力雙軌（地點別 vs 市場別綠電憑證）；上下游運輸 (tKM) 與原物料/廢棄物 LCA 係數計算。",
      "<strong>CBAM 產品碳含量</strong>：依 CN 代碼與系統邊界，僅計算製程與前驅物之類別 1、2 隱含排放 (SEEg)。"
    ],
    "metaphor": "計算各類排放量就像核對水電瓦斯帳單：不同燃料有不同費率（排放係數）與匯率（GWP），最後統一換算成台幣（CO2e）加總。",
    "industry": "扣件與金屬加工廠依環境部表一～表九完成類別 1-4 清冊後，針對外銷歐盟螺絲產品另行抽取製程電力與天然氣數據計算 CBAM SEEg。",
    "flowchart_id": "u2_quant",
    "layout": "量化方法與排放係數優先順序",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 9,
        "label": "115年第一次初級 - 第二科 Q9",
        "preview": "某工廠進行溫室氣體盤查，發現使用一台冰水機，其冷媒原始填充量為 0.007 公 噸，GWP 值為 1,136，自然溢…"
      },
      {
        "subj": "middle_115_1_1",
        "id": 2,
        "label": "115年第一次中級 - 第一科 Q2",
        "preview": "根據溫室氣體盤查標準（GHG Protocol）之分類邏輯，下列哪一項活動產生的排 放屬於「範疇二（Scope 2）…"
      },
      {
        "subj": "middle_115_2_2",
        "id": 25,
        "label": "115年第二次中級 - 第二科 Q25",
        "preview": "關於歐盟碳邊境調整機制（CBAM）對臺灣出口商之衝擊、申報規範與因應策 略，下列敘述何者正確？"
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter_name": "單元三：GHG Day 3 大綱",
    "page_num": "O-5",
    "title": "單元三：溫室氣體盤查 Day 3 核心摘要",
    "subtitle": "內部查證技巧、程序書/報告書建置與查檢模擬",
    "takeaway": "運用 0.5%/3%/5% 實質性門檻與四種測試方法，在外部第三方查證前自行抓出並修正缺失。",
    "details": [
      "<strong>查證依據與門檻</strong>：內部依 ISO 14064-1 8.1-8.2、外部依 ISO 14064-3；排除 0.5%、顯著性 3%、實質性 5%。",
      "<strong>查證路徑與方法</strong>：垂直（路徑）＋水平（部門）查證；單據證據、重新計算、重新追溯、確認四種測試。",
      "<strong>程序書與報告書</strong>：法規規定盤查資料保存 6 年；報告書 7 章範本與必要/可選項目區分。",
      "<strong>模擬與數位工具</strong>：商用冷媒、跨月電費拆算、共用柴油槽切割演練；產發署「碳排金好算」中小企業試算。"
    ],
    "metaphor": "內部查證就像出國前的行李安檢預演，先自己用清單（查檢表）與抽查核對，避免到海關（第三方查驗機構）才被退件。",
    "industry": "製造業於每年 Q1 外部查證前由安環與品保組成內稽小組，透過 Vouching 抽查 10% 電費單與發電機領料單，提前修正跨月電力未拆算等常見缺失。",
    "flowchart_id": "u3_methods",
    "layout": "垂直/水平查證與四種測試方法",
    "related_questions": [
      {
        "subj": "primary_115_3_2",
        "id": 6,
        "label": "115年第三次初級 - 第二科 Q6",
        "preview": "某企業進行溫室氣體內部查證時，查證員僅依查檢表逐項確認，未根據現場情況 調整抽樣方式，也未進一步釐清排放邊界的疑點。…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 13,
        "label": "115年第三次初級 - 第二科 Q13",
        "preview": "內部查證時發現：公司未釐清租賃倉庫是否納入盤查，且該倉庫排放量占比不 高。受查單位主張「未達 5%，所以不影響」。依…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 26,
        "label": "115年第一次初級 - 第二科 Q26",
        "preview": "若查驗機構完成查證並提出「查驗總結報告」，且查驗過程中發現數據錯誤並已修 正，事業在最終定稿的盤查報告書與清冊中，應…"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "單元四：CFP Day 1 大綱",
    "page_num": "O-6",
    "title": "單元四：產品碳足跡 Day 1 核心摘要",
    "subtitle": "ISO 14067:2018、PCR 產品類別規則、LCA 盤查與系譜矩陣",
    "takeaway": "掌握產品 5 階段生命週期、禁止碳抵換原則、75% 查證取樣廣度與 DQR 數據品質評分。",
    "details": [
      "<strong>ISO 14067 與三者比較</strong>：僅關注氣候變遷單一衝擊；比較性研究須用「功能單位＋參考流」，不比較可用「宣告單位」。",
      "<strong>PCR 與系統邊界</strong>：依 ISO/TS 14027 制定，規範 B2C（搖籃到墳墓）或 B2B（搖籃至大門）、切斷與分配原則。",
      "<strong>盤查與系譜矩陣</strong>：禁止使用碳抵換降低碳足跡；查證至少涵蓋前 75% 累積量；DQR ≤ 1.7 為高品質數據。",
      "<strong>係數優先序與報告</strong>：供應商實測優先於平台公用係數；研究報告 19 項必備且 5 項須分開描述。"
    ],
    "metaphor": "產品碳足跡就像計算一道菜從種菜、運輸、烹調到廚餘處理的「總熱量」，而且規定不能靠吃減肥藥（買碳權抵換）來宣稱這道菜是低卡的。",
    "industry": "台灣飲料與電子零組件廠申請環境部碳標籤時，依適用 PCR 完成前 75% 熱點一級數據蒐集，並由 BSI/SGS/TÜV 等認可機構進行兩階段查證。",
    "flowchart_id": "u4_dqr",
    "layout": "LCA 六步驟與系譜矩陣 DQR 評估",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 35,
        "label": "115年第一次初級 - 第二科 Q35",
        "preview": "關於生命週期評估（Life Cycle Assessment, LCA）的功能單位（Functional Unit,…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 35,
        "label": "115年第二次初級 - 第二科 Q35",
        "preview": "關於產品類別規則（PCR）之適用原則及國際通用性，下列何者正確？"
      },
      {
        "subj": "primary_115_2_2",
        "id": 50,
        "label": "115年第二次初級 - 第二科 Q50",
        "preview": "在產品生命週期的碳排評估中，若企業購買了碳權，是否可以直接將該產品的碳 足跡計算為零？"
      }
    ]
  },
  {
    "chapter_id": 6,
    "chapter_name": "單元五：CFP Day 2 大綱",
    "page_num": "O-7",
    "title": "單元五：產品碳足跡 Day 2 實務講習總結",
    "subtitle": "靜玲鋼鐵 H 型鋼實務演練 ＋ 環境部碳足跡平台係數操作",
    "takeaway": "透過靜玲鋼鐵 1 公噸 H 型鋼實作，掌握原料/製造表單分攤、化糞池計算與平台係數拆解檢核。",
    "details": [
      "<strong>H 型鋼宣告單位</strong>：350×350 mm、135 kg/m、7.4 m（1 公噸），採 B2B 搖籃至大門邊界。",
      "<strong>盤查整理表單</strong>：電弧爐鋼胚、輔料與來料運輸（Google Map 距離）；台電重量/天數分攤、D-0902 廢棄物與化糞池分攤。",
      "<strong>平台係數操作</strong>：檢核匯入表 G 欄與 J 欄單位一致，並將搖籃到墳墓係數拆解出原料與製造階段。",
      "<strong>質能平衡與佐證</strong>：保留領用單、電費單與運輸距離佐證，確保活動數據與係數引用皆可追溯。"
    ],
    "metaphor": "H 型鋼表單演練就像「開餐廳的食材與水電成本拆帳」，把整廠水電、原料運費與廢棄物精準分攤到每一份餐點上。",
    "industry": "鋼鐵與金屬加工廠執行客戶碳足跡盤查時，依此標準化匯入表作業流程，可大幅縮短跨部門蒐集電費、原料領用單與係數比對的時間。",
    "flowchart_id": "u5_platform",
    "layout": "產品碳足跡實作表單與平台係數檢核流程",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 2,
        "label": "115年第一次中級 - 第二科 Q2",
        "preview": "依據《自主減量管理作業指引》，某鋼鐵業 2021 年溫室氣體直接排放及使用電力 之間接排放量合計為 250,000 …"
      },
      {
        "subj": "primary_115_3_2",
        "id": 48,
        "label": "115年第三次初級 - 第二科 Q48",
        "preview": "某電子零件製造商在計算產品碳足跡（Carbon Footprint of Product, CFP）時，使用 能源署…"
      },
      {
        "subj": "middle_115_1_1",
        "id": 14,
        "label": "115年第一次中級 - 第一科 Q14",
        "preview": "在智慧電網與智慧能源管理中，「需量反應（Demand Response, DR）」的主要目的 為何？"
      }
    ]
  }
];

// 詳細說明模式 (Detailed Slides - 23 Slides)
window.NETZERO_DETAILED_SLIDES = [
  {
    "chapter_id": 1,
    "chapter_name": "第 1 章：全篇內容總結",
    "page_num": "1",
    "title": "全篇課程架構總結：從組織盤查到產品碳足跡",
    "subtitle": "《溫室氣體盤查 3 日》×《產品碳足跡 2 日》知識體系串聯",
    "takeaway": "組織碳盤查建立企業年度總帳，產品碳足跡拆解單一產品全生命週期，兩者共同支撐 CBAM 與淨零轉型。",
    "details": [
      "<strong>Unit 1（盤查 Day 1）</strong>：掌握國際淨零與國內碳費趨勢，熟練 ISO 14064-1:2018「邊、源、算、報、查、減、品」架構與組織/報告邊界、基準年重算原則。",
      "<strong>Unit 2（盤查 Day 2）</strong>：執行類別 1-6 量化計算（固定/移動/製程/逸散/電力雙軌/運輸與原物料），對照 AR5/AR6 GWP 與歐盟 CBAM 比隱含排放量 (SEEg)。",
      "<strong>Unit 3（盤查 Day 3）</strong>：運用 0.5%/3%/5% 實質性門檻、垂直/水平查證與四種測試方法進行內部查證，建置保存 6 年的程序書、報告書與「碳排金好算」。",
      "<strong>Unit 4-5（碳足跡 Day 1-2）</strong>：依 ISO 14067:2018 與 PCR 完成 LCA 盤查，以系譜矩陣 (DQR) 控管品質，並透過 H 型鋼案例實作環境部平台匯入表與係數拆解。"
    ],
    "metaphor": "就像一家餐廳：組織碳盤查是算出「整間店一年用掉多少水電瓦斯」，產品碳足跡則是算出「每一碗牛肉麵從牧場到上桌共消耗多少能量」。",
    "industry": "台灣出口導向製造業（如鋼鐵扣件、PCB 電路板）同時面臨環境部碳費盤查與歐盟/品牌客戶碳足跡要求，雙軌建置可共用電費、燃料與原物料底層數據，避免重複作業。",
    "flowchart_id": "exec_summary",
    "layout": "五大單元整合全景流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_1",
        "id": 17,
        "label": "115年第一次中級 - 第一科 Q17",
        "preview": "在企業能源與氣候管理架構中，能源盤查與碳盤查常同時進行，但其功能定位並 不相同。下列何者最能正確說明兩者之間的差異？"
      },
      {
        "subj": "primary_115_1_2",
        "id": 47,
        "label": "115年第一次初級 - 第二科 Q47",
        "preview": "在計算產品碳足跡（Product Carbon Footprint, CFP）時，為何不建議使用組織型碳 盤查（GH…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 7,
        "label": "115年第二次初級 - 第二科 Q7",
        "preview": "關於事業執行溫室氣體排放量盤查的六步驟作業流程（1.盤查資料保存、2.邊界設 定、3.數據品質管理、4.排放源鑑別、…"
      }
    ]
  },
  {
    "chapter_id": 1,
    "chapter_name": "第 1 章：全篇內容總結",
    "page_num": "2",
    "title": "淨零標準生態系與減碳查證閉環",
    "subtitle": "ISO 14064-1、ISO 14067、ISO 14068-1 與 CBAM 關聯",
    "takeaway": "先盤查（14064-1 / 14067）、再查證（14064-3）、執行熱點減碳，最後才以碳權抵換達成 ISO 14068-1 碳中和。",
    "details": [
      "<strong>標準家族互補</strong>：ISO 14064-1（組織）、14064-2（減量專案）、14067（產品足跡）皆須透過 ISO 14064-3 進行查證，並由符合 14065 的機構執行。",
      "<strong>碳中和路徑 (ISO 14068-1:2023)</strong>：強調「減量優先、抵換在後」，不可未減量就直接購買碳權宣稱碳中和。",
      "<strong>碳足跡紅線</strong>：ISO 14067 明確禁止使用碳抵換來扣減產品碳足跡數值，必須真實反映供應鏈與製程排放。",
      "<strong>熱點減碳與查證</strong>：透過 ISO 50001、ESCO 節能與再生能源（CPPA / T-REC）降低實質排放，並維持完整佐證文件以通過第三方查證。"
    ],
    "metaphor": "健康管理不能只靠買營養品（碳權抵換），必須先做全身健檢（盤查）、看營養標示（碳足跡）、由醫生複檢（查證），再搭配規律運動與飲食控制（實質減碳）。",
    "industry": "高科技園區與精密機械廠導入智慧電錶串接能源管理系統，不僅滿足 ISO 14064-1 查證的可追溯性要求，更能即時降低 10%–15% 待機能耗。",
    "flowchart_id": "exec_summary",
    "layout": "ISO 標準群與減碳查證閉環流程",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 6,
        "label": "115年第一次中級 - 第二科 Q6",
        "preview": "依 IFRS 永續揭露準則（IFRS S1 及 S2），下列哪一項資訊企業應揭露？"
      },
      {
        "subj": "middle_115_1_2",
        "id": 20,
        "label": "115年第一次中級 - 第二科 Q20",
        "preview": "若某企業欲申請科學基礎減量目標倡議（Science Based Target initiative, SBTi），設…"
      },
      {
        "subj": "primary_115_1_1",
        "id": 48,
        "label": "115年第一次初級 - 第一科 Q48",
        "preview": "根據 ISO14068-1：2023 碳中和管理計畫碳足跡抵換要求，下列何者為執行溫室氣 體減量的優先順序？"
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter_name": "第 2 章：單元一 盤查 Day 1",
    "page_num": "3",
    "title": "國內外溫室氣體管理趨勢與政策驅動",
    "subtitle": "COP 29、EU CBAM、台灣碳費與 IFRS 永續揭露藍圖",
    "takeaway": "碳排放已從環保議題轉為貿易門檻與財務成本，企業須掌握環境部擴大盤查與自主減量優惠機制。",
    "details": [
      "<strong>國際趨勢</strong>：COP 29 碳市場機制（巴黎協定第 6 條）、歐盟綠色新政與 CBAM、美國通膨削減法案 (IRA)、日本綠色成長戰略與 RE100 再生能源倡議。",
      "<strong>國內法規</strong>：《氣候變遷因應法》推動擴大溫室氣體盤查登錄、碳費徵收制度與「自主減量計畫」（達成指定目標可享優惠費率）及自願減量專案。",
      "<strong>金融與財報揭露</strong>：金管會推動上市櫃公司分階段接軌 IFRS S1/S2 永續揭露準則，將範疇 1、2、3 碳排納入年報。",
      "<strong>政府輔導資源</strong>：經濟部產發署與 ESCO 深度節能計畫，協助鋼鐵、紡織、造紙等標竿與中小企業推動製程改善與能源轉型。"
    ],
    "metaphor": "碳費與 CBAM 就像高速公路的「過路費」與「進城稅」：開高油耗老車（高碳排製程）成本會越來越高，提早換電動車或節能改造（自主減量）才能省錢又暢行無阻。",
    "industry": "台灣鋼鐵、紡織與造紙業透過導入 ESCO 高效馬達、餘熱回收鍋爐與生質能替代煤炭，搭配環境部自主減量計畫大幅降低碳費衝擊並維持歐盟訂單競爭力。",
    "flowchart_id": "u1_trends",
    "layout": "國際與國內減碳政策驅動流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_1",
        "id": 3,
        "label": "115年第一次初級 - 第一科 Q3",
        "preview": "下列哪項制度是巴黎協定下的重要市場機制？"
      },
      {
        "subj": "primary_115_1_1",
        "id": 4,
        "label": "115年第一次初級 - 第一科 Q4",
        "preview": "關於 2023 年於杜拜舉行的 COP28，在最終決議中，締約方對化石燃料於能源系統 中的未來發展達成何種共識？"
      },
      {
        "subj": "middle_115_1_2",
        "id": 1,
        "label": "115年第一次中級 - 第二科 Q1",
        "preview": "依《氣候變遷因應法》碳費制度之制度邏輯，下列敘述何者最為正確？"
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter_name": "第 2 章：單元一 盤查 Day 1",
    "page_num": "4",
    "title": "ISO 14064-1:2018 條文架構與五大原則",
    "subtitle": "七字口訣「邊、源、算、減、品、報、查」與盤查品質基石",
    "takeaway": "ISO 14064-1:2018 涵蓋第 1–10 章與附錄 A–H，所有盤查決策都必須回歸五大基本原則檢視。",
    "details": [
      "<strong>五大基本原則</strong>：<strong>相關性</strong>（選擇符合預期使用者需求的排放源與方法）、<strong>完整性</strong>（納入所有相關排放與移除）、<strong>一致性</strong>（跨年度可比較）、<strong>準確性</strong>（減少偏差與不確定性）、<strong>透明度</strong>（充分揭露假設與計算依據）。",
      "<strong>條文口訣「邊、源、算、減、品、報、查」</strong>：第 5 章盤查邊界、第 6 章量化（排放源鑑別與計算）、第 7 章減緩活動、第 8 章品質管理與不確定性、第 9 章報告書、第 10 章查證。",
      "<strong>標準家族關聯</strong>：ISO 14064-1（組織）vs. GHG Protocol 企業會計與報告標準，兩者皆強調範疇/類別完整揭露。",
      "<strong>不確定性評估</strong>：包含定量 4 步驟（蒐集→結合活動與係數→整合邊界→文件化）與定性 3 等級評分（A1 活動數據種類、A2 可信度、A3 係數種類）。"
    ],
    "metaphor": "五大原則就像法庭上的「證據法則」：帳目不能只挑好看的寫（完整性），今年和明年算法要一樣（一致性），計算過程要寫清楚讓別人算得出相同答案（透明度）。",
    "industry": "半導體與電子組裝廠在建置盤查系統時，會將 A1/A2/A3 定性不確定性評分直接嵌入 Excel 清冊中，優先針對「佔比大且不確定性高」的項目加裝數位電錶或流量計。",
    "flowchart_id": "u1_iso14064",
    "layout": "ISO 14064-1:2018 七字訣架構流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 30,
        "label": "115年第一次初級 - 第二科 Q30",
        "preview": "在查核一份盤查報告書時，發現其電力排放係數引用來源僅寫「經濟部能源署」。 依據 ISO14064-1 對於資訊透明度…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 25,
        "label": "115年第一次初級 - 第二科 Q25",
        "preview": "在撰寫 ISO14064-1 盤查報告書時，若因數據無法取得而排除了某些次要排放源。 依據指引及 ISO 原則，報告…"
      },
      {
        "subj": "middle_115_1_2",
        "id": 34,
        "label": "115年第一次中級 - 第二科 Q34",
        "preview": "某企業盤查 Scope 3 物流排放，已蒐集運輸距離與燃料用量資料，但不同物流業 者提供的數據格式與完整性差異大，下…"
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter_name": "第 2 章：單元一 盤查 Day 1",
    "page_num": "5",
    "title": "組織邊界、報告邊界與重大間接排放鑑別",
    "subtitle": "三大組織邊界設定法、租賃資產判定與類別 3-6 篩選準則",
    "takeaway": "先用營運/財務/股權法劃定組織邊界，再依「好運算、排放量大、關注度高」鑑別重大間接排放。",
    "details": [
      "<strong>組織邊界三法</strong>：<strong>營運控制權法</strong>（有權制定並執行營運政策即納 100%，台灣法規多採此法）、<strong>財務控制權法</strong>（主導財務與營運政策納 100%）、<strong>股權持分法</strong>（依持股比例認列）。",
      "<strong>租賃資產判定</strong>：依營運控制權法，租入廠房或設備若由我方實際操作控制（如營運租賃之廠區），其用電與燃燒須納入組織邊界，避免重複或漏算。",
      "<strong>報告邊界（直接 vs 間接）</strong>：類別 1（直接排放）與類別 2（輸入能源）為必算；類別 3-6（其他間接排放）須先定義預期用途與重大性準則。",
      "<strong>重大間接排放篩選原則</strong>：實務常以「<strong>好運算</strong>（數據可得性）、<strong>排放量大</strong>（潛在規模）、<strong>關注度高</strong>（利害相關者/法規風險）」三維度評分排序。"
    ],
    "metaphor": "組織邊界就像「誰掌管鑰匙與遙控器，誰就負責電費」（營運控制權），還是「按合資股份分攤水電」（股權持分法）；重大性篩選則是大掃除時先清最顯眼、最髒的區域。",
    "industry": "集團企業在進行盤查時，對持股 40% 但由己方派駐廠長與管理設備的合資工廠，依營運控制權法須 100% 納入，但依股權持分法僅認列 40%，不可混用。",
    "flowchart_id": "u1_boundary",
    "layout": "組織邊界與重大間接排放篩選流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 4,
        "label": "115年第一次初級 - 第二科 Q4",
        "preview": "若企業進行組織型溫室氣體盤查採用營運控制權原則設定邊界，下列哪一種情況 會被納入排放量？"
      },
      {
        "subj": "primary_115_1_2",
        "id": 10,
        "label": "115年第一次初級 - 第二科 Q10",
        "preview": "若企業採用財務控制權法（Financial Control Approach）界定組織邊界，下列何者 正確？"
      },
      {
        "subj": "primary_115_3_2",
        "id": 5,
        "label": "115年第三次初級 - 第二科 Q5",
        "preview": "依據 ISO 14064-1：2018，類別 2～6 的間接排放源涵蓋範圍廣泛，組織應如何決 定納入溫室氣體盤查清冊…"
      }
    ]
  },
  {
    "chapter_id": 2,
    "chapter_name": "第 2 章：單元一 盤查 Day 1",
    "page_num": "6",
    "title": "基準年建立、重新計算原則與活動數據蒐集",
    "subtitle": "何時須重算基準年？跨部門推動小組與表單蒐集實務",
    "takeaway": "基準年是衡量減碳成效的起跑線；發生併購、出售或重大誤差時須重算，但自然產能成長不重算。",
    "details": [
      "<strong>基準年建立與重算條件</strong>：當發生<strong>組織結構重大變動</strong>（併購、出售工廠、業務外包/內製）、<strong>量化方法或係數重大改變</strong>，或發現<strong>累積顯著誤差</strong>（如達顯著性門檻 3%）時，須重新計算基準年。",
      "<strong>不須重算的情況</strong>：產能自然擴張或萎縮、既有產線加班、工廠內設備汰舊換新或實施節能減碳專案，均<strong>不可</strong>重算基準年，才能真實呈現減碳績效。",
      "<strong>推動小組分工</strong>：跨廠務（電/水/冷媒）、總務（公務車/通勤/化糞池）、資材（原燃物料/運輸）、安環（廢棄物/污水）共同彙整。",
      "<strong>活動數據涵蓋清單</strong>：天然氣、公務車汽油、乙炔、消防設備 (CO2)、冷媒、外購電力、化糞池、上下游運輸、員工通勤、自來水、原燃物料與廢棄物。"
    ],
    "metaphor": "基準年就像減肥前的「初始體重」。如果你只是多跑了步（節能減碳）瘦下來，體重計要留著比對；但如果你把原本背著的背包（賣掉子公司）拿掉，就得扣掉背包重量重設起跑線才公平。",
    "industry": "某電子廠於 2024 年併購一座新廠房，為維持與 2021 年基準年的比較一致性，盤查團隊須將該新廠 2021 年的歷史排放數據補齊並回溯加總至基準年清冊中。",
    "flowchart_id": "u1_baseyear",
    "layout": "基準年建立與重新計算決策流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 30,
        "label": "115年第一次中級 - 第二科 Q30",
        "preview": "制定科學基礎減量目標 （Science Based Targets）的流程包含選擇基準年、計算企 業排放量、設定目標…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 4,
        "label": "115年第二次初級 - 第二科 Q4",
        "preview": "進行組織型溫室氣體盤查時，若燃料使用量缺乏直接量測數據，而企業須採用估 算方式取得活動數據，下列何者最符合資料品質管…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 6,
        "label": "115年第二次初級 - 第二科 Q6",
        "preview": "在組織推動溫室氣體盤查的實務流程中，通常首先由高階主管指派盤查推動小 組，而非直接由工程師進行排放量計算，其主要原因…"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "第 3 章：單元二 盤查 Day 2",
    "page_num": "7",
    "title": "量化方法選擇、係數優先序與 GWP 版本",
    "subtitle": "直接監測法、質量平衡法、排放係數法與 AR5/AR6 應用差異",
    "takeaway": "核心公式 CO2e = 活動數據 × 排放係數 × GWP；係數越貼近自廠實測越佳，並須留意法規指定之 GWP 版本。",
    "details": [
      "<strong>基本量化公式</strong>：<code>溫室氣體排放量 (CO2e) = 活動數據 × GHG 排放係數 × 全球暖化潛勢 (GWP)</code>。",
      "<strong>三大計算方法</strong>：① <strong>直接監測法</strong>（如煙道 CEMS 連續監測，精準度最高）；② <strong>質量平衡法</strong>（如乙炔 <code>C2H2 + 2.5 O2 → 2 CO2 + H2O</code>，係數 <code>2×44/26 = 3.385 kg/kg</code>；廢輪胎含碳 72.2% 係數 <code>2.647 kg/kg</code>）；③ <strong>排放係數法</strong>（最普遍）。",
      "<strong>係數選用優先順序</strong>：自廠發展/實測 → 同製程/設備 → 製造廠提供 → 區域係數 → 國家公告係數（環境部 2024 年公告係數）→ 國際文獻（IPCC）。",
      "<strong>GWP 版本差異</strong>：ISO 14064-1:2018 原則採最新 IPCC <strong>AR6</strong>；我國環境部自 113 年起強制盤查登錄清冊統一採用 <strong>AR5</strong>（如 CH4 GWP=28、N2O=265）。"
    ],
    "metaphor": "量體重可以用醫院精密磅秤（直接監測）、計算吃進去的食物扣除排泄物（質量平衡），或直接用「平均每碗飯幾卡」估算（排放係數法）。",
    "industry": "石化與鋼鐵大廠對大型燃煤鍋爐採用 CEMS 連續監測或自廠燃料含碳量實測（一級數據），而對一般辦公室天然氣與公務車則採用環境部國家公告排放係數。",
    "flowchart_id": "u2_quant",
    "layout": "三大計算方法與係數選用優先順序圖",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 25,
        "label": "115年第一次中級 - 第二科 Q25",
        "preview": "依據 GHG Protocol 進行溫室氣體盤查時，為提高排放量計算的準確性與代表性， 排放係數的選用具有明確的優先…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 16,
        "label": "115年第三次初級 - 第二科 Q16",
        "preview": "某事業完成排放源鑑別後，發現部分排放源已有環境部公告排放係數，部分特殊 製程則無公告係數，但可取得原料碳含量檢測報告…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 20,
        "label": "115年第三次初級 - 第二科 Q20",
        "preview": "某半導體廠將冰機使用的冷媒由 R-410A（全球暖化潛勢值 GWP＝2,088）更換為 R-32（GWP＝675）。…"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "第 3 章：單元二 盤查 Day 2",
    "page_num": "8",
    "title": "類別 1 直接排放量化實務 (E / T / P / F)",
    "subtitle": "固定燃燒、移動燃燒 5 步驟、工業製程與冷媒/化糞池逸散",
    "takeaway": "熟練類別 1 四大來源計算公式，特別注意移動源 CH4/N2O 車型差異與化糞池、冷媒逸散判定。",
    "details": [
      "<strong>固定式燃燒 (E)</strong>：<code>排放量 = 燃料耗用量 × 係數(kg/MJ) × 低位熱值 × 4.1868×10^-9 × GWP</code>；使用量可用「採購庫存法」（採購＋期初−期末）或「金額回推法」。",
      "<strong>移動式燃燒 (T) 5 步驟</strong>：計算油品採購與庫存 → 計算 CO2 → 鑑別車型/年份/里程/係數 → 計算 CH4 與 N2O → 乘以 GWP 加總為 CO2e。",
      "<strong>工業製程 (P)</strong>：具防制設備時 <code>排放量 = 活動數據 × 係數 × (1 − 破壞率 × 使用率) × GWP</code>；電焊條採質量平衡 <code>焊條重 × 含碳量(%) × 44/12</code>。",
      "<strong>人為系統逸散 (F)</strong>：冷媒可用「年度實際填充量」或「原始填充量 × 逸散率(%)」；化糞池 <code>CH4 = 廠內作業人年數 × 0.00140625 (公噸CH4/人年)</code>；廢水若納管屬類別 4，未納管厭氧屬類別 1。"
    ],
    "metaphor": "類別 1 就像家裡自己燒的瓦斯爐（固定 E）、自己開的汽機車（移動 T）、焊接鐵門（製程 P），以及冷氣漏冷媒和化糞池沼氣（逸散 F），全部都要算在自己頭上。",
    "industry": "金屬加工廠常在查證時被發現「電焊條」與「冰水機冷媒」漏盤，或是將堆高機（移動源 T）與緊急發電機（固定源 E）共用柴油槽的發票混在一起未切割。",
    "flowchart_id": "u2_cat1",
    "layout": "類別 1 (E/T/P/F) 與污水類別判定流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 7,
        "label": "115年第一次初級 - 第二科 Q7",
        "preview": "依據 ISO14064-1：2018 之規範，除了傳統的燃燒與製程排放外，直接排放 （Category 1）還額外包…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 9,
        "label": "115年第一次初級 - 第二科 Q9",
        "preview": "某工廠進行溫室氣體盤查，發現使用一台冰水機，其冷媒原始填充量為 0.007 公 噸，GWP 值為 1,136，自然溢…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 40,
        "label": "115年第一次初級 - 第二科 Q40",
        "preview": "下列哪一種溫室氣體不是類別一固定式燃燒源的排放物？"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "第 3 章：單元二 盤查 Day 2",
    "page_num": "9",
    "title": "類別 2 輸入能源間接排放：地點別 vs. 市場別",
    "subtitle": "外購電力、再生能源憑證 (T-REC)、蒸汽與熱能計算",
    "takeaway": "類別 2 須掌握雙軌計算邏輯：地點別反映電網平均排放，市場別則扣抵合法再生能源憑證。",
    "details": [
      "<strong>涵蓋項目</strong>：組織向外購入之電網電力、非電網電力（如汽電共生直供）、外購蒸汽、熱能與冷能。",
      "<strong>地點別 (Location-Based)</strong>：全部外購用電度數 (kWh) × 國家電網平均電力排碳係數（如台電公告係數），反映所在電網的真實物理排碳。",
      "<strong>市場別 (Market-Based)</strong>：購入綠電（具再生能源憑證 T-REC 且電證合一/合法註銷）部分採零排放或契約係數，其餘度數乘以「殘餘電力係數」。",
      "<strong>實務細節</strong>：跨年度電費單（如 12/15–1/14）須依「實際計費天數比例」拆算至盤查年度；且不可同時重複計入電費單與自發自用太陽光電。"
    ],
    "metaphor": "地點別就像「社區大水塔的平均水質」，市場別則是「你特別花錢買了幾桶山泉水（綠電憑證），扣掉這幾桶後，剩下的才算自來水」。",
    "industry": "加入 RE100 的電子大廠在報告書中同時揭露地點別與市場別數據，透過採購離岸風電 PPA 與 T-REC，使市場別 Scope 2 排放量大幅下降。",
    "flowchart_id": "u2_cat2",
    "layout": "類別 2 地點別與市場別雙軌計算流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_1",
        "id": 2,
        "label": "115年第一次中級 - 第一科 Q2",
        "preview": "根據溫室氣體盤查標準（GHG Protocol）之分類邏輯，下列哪一項活動產生的排 放屬於「範疇二（Scope 2）…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 7,
        "label": "115年第三次初級 - 第二科 Q7",
        "preview": "依據 ISO 14064-1：2018，B 公司向鄰近的 C 公司購買由天然氣鍋爐產生的蒸氣供 製程使用，請問此蒸氣…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 23,
        "label": "115年第一次初級 - 第二科 Q23",
        "preview": "關於事業購買再生能源電力，若該筆電力之排放係數以 0 計算，則下列敘述何者 正確？"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "第 3 章：單元二 盤查 Day 2",
    "page_num": "10",
    "title": "類別 3-6 其他間接排放與盤查表單演練",
    "subtitle": "上下游運輸、原物料、廢棄物、環境部表一～表九實作",
    "takeaway": "類別 3-6 佔企業價值鏈排放大宗，須依活動數據可得性選用燃料法、距離法 (tKM) 或生命週期係數。",
    "details": [
      "<strong>類別 3（運輸）</strong>：包含上下游貨物運輸、員工通勤、商務旅行；計算優先序為「燃料消耗法 → 運輸距離法 (噸公里 tKM) → 費用支出法」。",
      "<strong>類別 4（組織使用產品與服務）</strong>：採購原物料（鋼材、塑膠粒）、資本財、廢棄物委外清運與焚化處理、租賃資產；須採用「搖籃到大門」生命週期係數。",
      "<strong>類別 5 & 6</strong>：類別 5 為下游產品加工、使用與生命終期廢棄；類別 6 為投資及其他未歸屬之間接排放。",
      "<strong>環境部盤查表單應用</strong>：透過表一～表九與附表一～附表七進行汽車業、金屬箱製造、電子業等類別 1-4 綜合演練，產出標準清冊。"
    ],
    "metaphor": "類別 3-6 就像點外送餐點：外送員騎車的油錢是類別 3（運輸），餐廳買肉買菜的隱含碳排是類別 4（原物料），吃完丟掉的餐盒則是廢棄物處理。",
    "industry": "大型電子組裝廠發現其類別 4（採購 PCB、IC 與金屬外殼）排放量佔全廠總碳排超過 60%，因此將供應商碳盤查列為年度採購評鑑指標。",
    "flowchart_id": "u2_cat3_6",
    "layout": "類別 3-6 價值鏈排放與表單彙總流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 12,
        "label": "115年第一次中級 - 第二科 Q12",
        "preview": "某臺灣科技公司為符合國際客戶要求開始盤查 GHG Protocol 範疇三。該公司發現 購買的商品和服務（類別 1）…"
      },
      {
        "subj": "middle_115_1_2",
        "id": 13,
        "label": "115年第一次中級 - 第二科 Q13",
        "preview": "某電子製造業向其供應商購買一批電子零組件，在盤查時發現供應商無法提供產 品碳足跡。該製造業應優先採用哪種方法來估算此…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 15,
        "label": "115年第二次初級 - 第二科 Q15",
        "preview": "某公司 2 位員工出差拜訪客戶。員工甲騎乘機車 4 公里至捷運站，員工乙駕駛自用 車 4 公里至同一捷運站；兩人隨後…"
      }
    ]
  },
  {
    "chapter_id": 3,
    "chapter_name": "第 3 章：單元二 盤查 Day 2",
    "page_num": "11",
    "title": "歐盟 CBAM 產品碳含量計算與系統邊界",
    "subtitle": "CN 代碼、比隱含排放量 (SEEg) 與前驅物邊界界定",
    "takeaway": "CBAM 僅計算製程與特定前驅物之類別 1 與類別 2 排放，與 ISO 14067 全生命週期截然不同。",
    "details": [
      "<strong>涵蓋產業與 CN 代碼</strong>：先確認出口產品之歐盟海關稅則碼 (CN Code) 與匯總產品類別（鋼鐵、鋁、水泥、肥料、電力、氫氣）。",
      "<strong>系統邊界特性</strong>：CBAM 僅納入「生產製程直接排放 (類別 1)」與「製程外購電力/熱能 (類別 2)」，再加上指定「前驅物 (Precursors)」的隱含排放；<strong>不包含</strong>員工通勤、廢棄物或下游使用。",
      "<strong>核心公式 SEEg</strong>：比隱含排放量 <code>SEEg = (製程歸屬排放 + 前驅物隱含排放) ÷ 產品總產量</code>（單位：t CO2e / t 產品）。",
      "<strong>實務申報重點</strong>：同一廠區若同時生產 CBAM 產品與非 CBAM 產品，必須依據工時、重量或能源計量進行精確的製程邊界切割與分攤。"
    ],
    "metaphor": "CBAM 就像歐盟海關只針對「工廠裡燒火和用電」以及「上游關鍵半成品」算帳，不管你員工怎麼通勤上班，只看這批貨在製程中直接消耗了多少能量。",
    "industry": "台灣螺絲扣件業者外銷歐洲，必須向上游鋼鐵廠取得線材（前驅物）的 SEEg 數據，再加上自家抽線、成型、熱處理與電鍍的電力與天然氣排放，申報 CBAM 季度報告。",
    "flowchart_id": "u2_cbam",
    "layout": "CBAM 產品碳含量 (SEEg) 計算流程圖",
    "related_questions": [
      {
        "subj": "middle_115_2_2",
        "id": 25,
        "label": "115年第二次中級 - 第二科 Q25",
        "preview": "關於歐盟碳邊境調整機制（CBAM）對臺灣出口商之衝擊、申報規範與因應策 略，下列敘述何者正確？"
      },
      {
        "subj": "primary_115_1_1",
        "id": 29,
        "label": "115年第一次初級 - 第一科 Q29",
        "preview": "關於歐盟於 2026 年 1 月 1 日正式實施的歐盟碳邊境調整機制（Carbon Border Adjustmen…"
      },
      {
        "subj": "primary_115_1_1",
        "id": 39,
        "label": "115年第一次初級 - 第一科 Q39",
        "preview": "關於歐盟碳邊境調整機制（Carbon Border Adjustment Mechanism, CBAM）的主要 目…"
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter_name": "第 4 章：單元三 盤查 Day 3",
    "page_num": "12",
    "title": "內部查證目的、保證等級與實質性門檻",
    "subtitle": "ISO 14064-1 8.1-8.2 vs. ISO 14064-3 與 0.5% / 3% / 5% 三大門檻",
    "takeaway": "牢記三大門檻（排除 0.5%、顯著性 3%、實質性 5%）與合理/有限保證等級的聲明差異。",
    "details": [
      "<strong>查證依據與類型</strong>：內部查證依 ISO 14064-1 條文 8.1–8.2（第一者自查）；外部查證依 ISO 14064-3（第三者公正機構，如法規強制查驗）。",
      "<strong>保證等級</strong>：<strong>合理保證 (Reasonable)</strong> 採肯定語氣聲明「無重大不實表述」，查證強度高；<strong>有限保證 (Limited)</strong> 採否定語氣聲明「未發現重大不實」。",
      "<strong>三大定量門檻</strong>：① <strong>排除門檻 0.5%</strong>（單一不重要排放源 ≤ 0.5%，且總排除不超過 5%）；② <strong>顯著性門檻 3%</strong>（結構變動或誤差 ≥ 3% 須重算基準年）；③ <strong>實質性門檻 5%</strong>（查證總誤差容忍上限）。",
      "<strong>定性實質性議題</strong>：即使金額或排放量很小，但涉及法規強制要求、資料造假或系統性計算公式錯誤，仍屬重大不符合。"
    ],
    "metaphor": "0.5% 就像買菜時零頭幾塊錢可忽略，3% 是發現體重計壞了要重設基準，5% 則是期末考及格線——誤差超過 5% 就拿不到查證合格證書。",
    "industry": "台灣碳費與擴大盤查納管企業須取得第三方「合理保證」聲明書，因此內部查證團隊會將內控門檻設定比 5% 更嚴格（例如 2%），確保外部查驗一次通過。",
    "flowchart_id": "u3_materiality",
    "layout": "查證保證等級與三大門檻判定圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 5,
        "label": "115年第一次初級 - 第二科 Q5",
        "preview": "若企業欲提高盤查結果的可查證性，下列哪一項行為最為重要？"
      },
      {
        "subj": "primary_115_3_2",
        "id": 13,
        "label": "115年第三次初級 - 第二科 Q13",
        "preview": "內部查證時發現：公司未釐清租賃倉庫是否納入盤查，且該倉庫排放量占比不 高。受查單位主張「未達 5%，所以不影響」。依…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 22,
        "label": "115年第二次初級 - 第二科 Q22",
        "preview": "關於組織於 ISO 14064-1：2018 外部查證前應準備之文件，下列何者正確？"
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter_name": "第 4 章：單元三 盤查 Day 3",
    "page_num": "13",
    "title": "查證路徑、抽樣技巧與四種測試方法",
    "subtitle": "垂直路徑 vs. 水平部門查證、三類證據與 Vouching / Re-tracing",
    "takeaway": "結合垂直與水平查證路徑，透過單據證據、重新計算、重新追溯與確認，系統化驗證數據真實性。",
    "details": [
      "<strong>查證路徑</strong>：<strong>垂直查證（路徑查證）</strong>沿「邊界→盤查→量化→品質→報告」一線貫穿；<strong>水平查證（部門查證）</strong>跨廠務、製造、安環、品保、總經理室交叉比對。",
      "<strong>抽樣技巧</strong>：挑選式（針對高排放或高風險）、隨機式或 100% 全數取樣；筆數抽樣比例依風險採 50% / 10% / 5% / 1%。",
      "<strong>三類查證證據</strong>：<strong>物理性</strong>（現場電錶/流量計/冷媒銘牌）、<strong>文件性</strong>（台電帳單/發票/過磅單）、<strong>證詞性</strong>（人員訪談紀錄，效力最弱須佐以文件）。",
      "<strong>四種測試方法</strong>：① <strong>單據證據 (Vouching)</strong>（從清冊回頭核對原始憑證）；② <strong>重新計算 (Re-computation)</strong>；③ <strong>重新追溯 (Re-tracing)</strong>（從現場源頭順推至清冊）；④ <strong>確認 (Confirmation)</strong>。"
    ],
    "metaphor": "查證員就像偵探：從總帳往回找發票叫 Vouching，從工廠電錶一路追到總帳叫 Re-tracing，再自己按一次計算機驗算叫 Re-computation。",
    "industry": "查驗員在現場常先拍下冰水主機銘牌上的冷媒種類 (R-134a) 與填充量，再回到會議室核對清冊上的冷媒 GWP 是否誤植為 R-410A，這就是物理性與文件性證據交叉比對。",
    "flowchart_id": "u3_methods",
    "layout": "垂直/水平查證與四種測試方法流程圖",
    "related_questions": [
      {
        "subj": "primary_115_3_2",
        "id": 6,
        "label": "115年第三次初級 - 第二科 Q6",
        "preview": "某企業進行溫室氣體內部查證時，查證員僅依查檢表逐項確認，未根據現場情況 調整抽樣方式，也未進一步釐清排放邊界的疑點。…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 27,
        "label": "115年第三次初級 - 第二科 Q27",
        "preview": "某公司使用自廠檢測係數計算製程排放，但報告書僅註明「採用自廠係數」。為確 保排放係數的可追溯性與適用性，最應補充下列…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 30,
        "label": "115年第一次初級 - 第二科 Q30",
        "preview": "在查核一份盤查報告書時，發現其電力排放係數引用來源僅寫「經濟部能源署」。 依據 ISO14064-1 對於資訊透明度…"
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter_name": "第 4 章：單元三 盤查 Day 3",
    "page_num": "14",
    "title": "資訊管理程序書與溫室氣體報告書建置",
    "subtitle": "法規文件保存 6 年規定、推動委員會架構與 7 章報告書範本",
    "takeaway": "建立標準化的溫室氣體資訊管理程序書並保存佐證資料 6 年，確保人員異動時盤查品質不中斷。",
    "details": [
      "<strong>資料保存規定</strong>：依環境部《溫室氣體排放量盤查登錄及查驗管理辦法》，盤查清冊、活動數據原始憑證與報告書須妥善保存至少 <strong>6 年</strong>。",
      "<strong>推動委員會組織</strong>：由高階主管擔任主任委員，設執行秘書、內稽查核小組與各部門推行委員，明訂權責與管理審查週期。",
      "<strong>資訊管理程序書</strong>：規範邊界檢討、數據蒐集表單、儀器校正週期（電錶/磅秤）、異常處理與矯正預防措施 (CAR)。",
      "<strong>報告書建置</strong>：區分 ISO 14064-1:2018「必要揭露項目」與「可選擇項目」，標準範本包含 7 大章節（組織概述、邊界、排放源、量化、品質管理、減量、附件）。"
    ],
    "metaphor": "程序書就像餐廳的「SOP 食譜」，就算主廚離職（人員異動），新來的廚師照著食譜與保存 6 年的採購紀錄，依然能做出一模一樣且合乎衛生標準的料理。",
    "industry": "上市電子公司將溫室氣體資訊管理程序書納入 ISO 9001/14001 文管系統 (DCC) 編號列管，並要求所有電費單與磅單掃描存檔於雲端知識庫至少 6 年。",
    "flowchart_id": "u3_report",
    "layout": "盤查程序書與報告書建置結案流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 24,
        "label": "115年第一次初級 - 第二科 Q24",
        "preview": "溫室氣體盤查報告書中，下列何者為報告邊界所呈現的內容？"
      },
      {
        "subj": "primary_115_1_2",
        "id": 27,
        "label": "115年第一次初級 - 第二科 Q27",
        "preview": "在報告書的「排放量計算」章節中，針對所引用的排放係數（例如電力係數、 GWP 值），下列哪一項揭露方式不符合指引要求…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 25,
        "label": "115年第三次初級 - 第二科 Q25",
        "preview": "符合 ISO14064-1：2018 溫室氣體盤查報告若有經過查證，下列何者為盤查報告書 中應提及的內容？"
      }
    ]
  },
  {
    "chapter_id": 4,
    "chapter_name": "第 4 章：單元三 盤查 Day 3",
    "page_num": "15",
    "title": "內部查證模擬演練與「碳排金好算」實作",
    "subtitle": "商用冰箱冷媒、跨月電費、共用柴油槽缺失查核與數位工具",
    "takeaway": "透過實戰模擬抓出「漏盤、錯類、未拆算、係數誤用」四大常見缺失，並善用產發署免費計算工具。",
    "details": [
      "<strong>案例 1-1（商用冰箱冷媒）</strong>：茶水間或實驗室小型商用冰箱/飲水機若屬組織控制，亦須鑑別冷媒種類，不可因體積小而未經評估即漏列。",
      "<strong>案例 1-2（電力跨月拆算）</strong>：台電帳單計費區間若跨 12 月與次年 1 月，不可整張計入或整張剔除，須依天數比例精確拆算。",
      "<strong>案例 1-3（共用柴油槽）</strong>：同一柴油槽同時供應緊急發電機（固定式 E）與堆高機（移動式 T），須依領用紀錄或運轉時數切割，分別套用固定與移動係數。",
      "<strong>數位工具「碳排金好算」</strong>：經濟部產發署專為中小製造業開發之簡易計算器，提供訪客試算與會員清冊匯出功能，降低導入門檻。"
    ],
    "metaphor": "內部查證模擬就像考駕照前的「模擬考場」，先在壓線、未打方向燈（跨月電費未拆、共用油槽未分）這些最常扣分的地方練習到零失誤。",
    "industry": "中小企業在初期尚未購買商用碳盤查軟體前，可先使用產發署「碳排金好算」輸入水電燃料與冷媒數據，快速產出符合環境部格式的初步盤查清冊。",
    "flowchart_id": "u3_sim",
    "layout": "查證模擬缺失檢核與碳排金好算流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 26,
        "label": "115年第一次初級 - 第二科 Q26",
        "preview": "若查驗機構完成查證並提出「查驗總結報告」，且查驗過程中發現數據錯誤並已修 正，事業在最終定稿的盤查報告書與清冊中，應…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 27,
        "label": "115年第二次初級 - 第二科 Q27",
        "preview": "依據我國環境部《溫室氣體排放量盤查登錄管理辦法》之規定，應辦理盤查登錄 之事業，其盤查、登錄及查證相關之原始資料、計…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 17,
        "label": "115年第三次初級 - 第二科 Q17",
        "preview": "某工廠一年內使用電力 500,000 kWh、柴油 20,000 L 及天然氣 100,000 m³，其排 放係數分…"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "第 5 章：單元四 碳足跡 Day 1",
    "page_num": "16",
    "title": "產品碳足跡概念與三者比較",
    "subtitle": "ISO 14067:2018 定義、生命週期 5 階段與 14064-1 / CBAM 差異",
    "takeaway": "產品碳足跡聚焦單一產品全生命週期之氣候變遷衝擊，涵蓋 5 階段且不可與組織盤查或 CBAM 混為一談。",
    "details": [
      "<strong>定義 (CNS 14067 3.1.1.1)</strong>：產品或服務在整個生命週期中產生的溫室氣體排放與移除總和，以 <code>kg CO2e</code> 表示，僅關注「氣候變遷」單一環境衝擊類別。",
      "<strong>生命週期階段</strong>：實體產品分為 <strong>5 階段</strong>（原料取得、製造生產、配送銷售、使用、廢棄處理）；服務業則簡化為 <strong>3 階段</strong>（原料、服務、廢棄）。",
      "<strong>三者核心比較</strong>：① <strong>組織碳盤查 (14064-1)</strong>：全廠年度總排碳；② <strong>產品碳足跡 (14067)</strong>：單一產品全生命週期（含類別 1–6）；③ <strong>CBAM 碳含量</strong>：製程僅含類別 1、2（含前驅物類別 1、2）。",
      "<strong>LCA 關聯標準</strong>：建基於 ISO 14040/14044 生命週期評估原則，並連結 ISO/TS 14027 (PCR)、ISO 14026 (足跡溝通) 與 ISO/TS 14071 (關鍵性審查)。"
    ],
    "metaphor": "組織盤查是看「整間學校一年用多少電」，CBAM 是看「學生在教室上課用了多少電」，產品碳足跡則是追蹤「這名學生從出生、求學到畢業的所有碳足跡」。",
    "industry": "飲料廠同時進行組織盤查與寶特瓶綠茶碳足跡：組織盤查只算工廠內部的電與天然氣，但綠茶碳足跡還要把上游茶葉種植、塑膠瓶胚、超商冷藏櫃用電與回收處理全算進去。",
    "flowchart_id": "u4_compare",
    "layout": "組織盤查、產品碳足跡與 CBAM 三者比較圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 35,
        "label": "115年第一次初級 - 第二科 Q35",
        "preview": "關於生命週期評估（Life Cycle Assessment, LCA）的功能單位（Functional Unit,…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 44,
        "label": "115年第二次初級 - 第二科 Q44",
        "preview": "關於產品碳足跡（CFP）系統邊界之規範，下列何者通常需納入 B2C 產品碳足跡 計算，但 B2B 產品通常可不納入或…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 45,
        "label": "115年第三次初級 - 第二科 Q45",
        "preview": "若無法評估從搖籃到墳墓的完整產品碳足跡（Carbon Footprint of Product, CFP）， 採用「…"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "第 5 章：單元四 碳足跡 Day 1",
    "page_num": "17",
    "title": "ISO 14067:2018 重點條文、第三方查證與關鍵性審查",
    "subtitle": "宣告單位 vs. 功能單位、5 家認可查驗機構與 7 項必要文件",
    "takeaway": "比較不同產品須用「功能單位＋參考流」；申請台灣碳標籤須通過環境部認可機構兩階段查證或關鍵性審查。",
    "details": [
      "<strong>單位設定 (6.3.3)</strong>：僅單純揭露、不作跨產品比較時可使用「<strong>宣告單位</strong>」（如 1 公噸 H 型鋼）；若須進行產品比較，必須定義「<strong>功能單位</strong>」與「<strong>參考流</strong>」。",
      "<strong>數據確證 (6.4)</strong>：運用「質量平衡、能量平衡、相似過程比較」檢核活動數據合理性；並依 6.4.9 分開處理特定排放與移除（含 dLUC / iLUC）。",
      "<strong>第三方查證 (約 1 個月)</strong>：申請台灣碳標籤限環境部認可之 5 家查驗機構（<strong>BSI、TÜV-Rh、BV、SGS、AFNOR</strong>）；分第一階段（現場數據與分配）與第二階段（係數合理性）。",
      "<strong>關鍵性審查 6 步驟</strong>：申請 → 文件檢核 → 廠商回覆 → 專業審查（含現勘）→ 回覆 → 核發總結報告；須檢附申請書、產品照片、盤查報告、清冊、製程圖等 7 項文件。"
    ],
    "metaphor": "宣告單位就像「1 顆燈泡」，但要比較省電燈泡和傳統燈泡誰低碳，不能只比 1 顆，必須用「提供 1,000 小時照明（功能單位）」各自需要幾顆（參考流）才公平。",
    "industry": "國內食品與清潔劑大廠申請環境部「減碳標籤」（須於 5 年內減碳達 3% 以上），通常委託 SGS 或 BSI 進行兩階段查證，並利用數據確證確保製程良率與原物料投入無誤。",
    "flowchart_id": "u4_verify",
    "layout": "宣告/功能單位與第三方查證/關鍵性審查流程",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 33,
        "label": "115年第一次初級 - 第二科 Q33",
        "preview": "依據 ISO14067：2018 標準，於進行碳排放數據量化時，若存在需分配的排放源， 則下列關於排放分配原則之引用…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 30,
        "label": "115年第三次初級 - 第二科 Q30",
        "preview": "依據 ISO 14067：2018，當有數個替代分配程序可供選擇時，應進行下列何項分 析，以說明選擇不同分配方法可能…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 48,
        "label": "115年第二次初級 - 第二科 Q48",
        "preview": "企業欲依 ISO 14067：2018 進行產品碳足跡比較，下列何項條件最重要？"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "第 5 章：單元四 碳足跡 Day 1",
    "page_num": "18",
    "title": "產品類別規則介紹 (PCR) 與制定維護流程",
    "subtitle": "ISO/TS 14027、系統邊界 (B2C/B2B)、切斷原則與分配原則",
    "takeaway": "PCR 是同一類產品計算碳足跡的「遊戲規則書」，確保同業之間在相同邊界與分配基礎上計算。",
    "details": [
      "<strong>國內外 PCR 平台</strong>：國內申請碳標籤須依環境部產品碳足跡資訊網公告之 PCR；國際則有 EPD International、歐盟 PEFCR 等。",
      "<strong>PCR 核心規範</strong>：明訂適用對象、宣告/功能單位、系統邊界（<strong>B2C 搖籃到墳墓</strong> vs. <strong>B2B 搖籃至大門</strong>）、<strong>切斷原則 (Cut-off)</strong> 與<strong>分配原則 (Allocation)</strong>。",
      "<strong>制定與審查流程</strong>：依 ISO/TS 14027 判斷是否需新建 → 任務小組提案 → 環境部工作小組審查 → 草案一/二版公開磋商與專家審查 → 公告（非碳標籤用等待 14 天無異議即定案）。",
      "<strong>共同產品分配原則</strong>：優先順序為「細分製程避免分配 → 物理關聯（重量/能量/體積）→ 經濟價值比例」。"
    ],
    "metaphor": "PCR 就像籃球比賽的「官方規則書」：規定一場打幾分鐘、三分線畫在哪裡（系統邊界）、犯規怎麼算（分配原則），這樣各隊的分數才有辦法放在一起比較。",
    "industry": "某電子廠生產多種尺寸面板，依循顯示器 PCR 規定將共用無塵室的電力與冰水能耗，按「各尺寸面板的產出面積比例（物理分配）」精確分攤至每片產品。",
    "flowchart_id": "u4_pcr",
    "layout": "PCR 制定、公開磋商與維護作業流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 39,
        "label": "115年第一次初級 - 第二科 Q39",
        "preview": "根據 ISO14025：2006 的規定，產品類別規則（Product Category Rules, PCR）委員…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 44,
        "label": "115年第一次初級 - 第二科 Q44",
        "preview": "根據環境部碳足跡產品類別規則訂定、引用及修訂指引規定，要求在取得環境部 文件登錄編號後，產品類別規則（PCR）應在下…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 37,
        "label": "115年第二次初級 - 第二科 Q37",
        "preview": "依據 CNS 14027《環境標誌與宣告－產品類別規則（PCR）之制定》，關於產品類 別規則（PCR）應包含之必要內…"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "第 5 章：單元四 碳足跡 Day 1",
    "page_num": "19",
    "title": "碳足跡執行 6 步驟、禁止碳抵換與系譜矩陣 (DQR)",
    "subtitle": "75% 取樣廣度規定、半定量系譜矩陣 5 指標與數據品質等級",
    "takeaway": "產品碳足跡嚴禁使用碳權抵換，且須透過系譜矩陣評估前 75% 累積排放熱點的數據品質 (DQR ≤ 1.7)。",
    "details": [
      "<strong>執行與計算 6 步驟</strong>：設定目標/產品 → 繪製製程流程圖（5 步驟）→ 界定邊界與數據優先序 → 蒐集活動數據與分配 → 計算碳足跡 → 品質/不確定性評估與闡釋。",
      "<strong>禁止碳抵換紅線</strong>：計算公式 <code>Σ(活動數據 × 排放係數)</code>，<strong>嚴禁</strong>使用購買碳權或碳抵換額度來直接降低產品碳足跡數字。",
      "<strong>75% 取樣廣度</strong>：依《環境部推動產品碳足跡管理要點》，須達合理保證等級，查證取樣廣度至少涵蓋<strong>前 75% 碳足跡累積量</strong>。",
      "<strong>半定量系譜矩陣 (DQR)</strong>：依可靠性 (Re)、完整性 (Co)、時間 (Ti)、地理 (Ge)、技術 (Te) 評分（1–5 分，越低越好）；<code>DQR ≤ 1.7</code> 為高品質、<code>1.7~3.0</code> 基本品質、<code>3.0~5.0</code> 初估品質。"
    ],
    "metaphor": "系譜矩陣就像評估新聞消息的可靠度：看是不是當事人親口說的（可靠性）、是不是今天剛發生的（時間相關性）、是不是台灣本地發生的（地理相關性），分數越低代表越可信。",
    "industry": "塑橡膠與化工製品在進行 LCA 盤查時，若發現某項佔總碳足跡 40% 的原料仍使用 10 年前的歐洲文獻係數（DQR &gt; 3.0），就必須優先向國內供應商索取一級實測數據以降低 DQR。",
    "flowchart_id": "u4_dqr",
    "layout": "碳足跡 6 步驟與系譜矩陣 DQR 評分圖",
    "related_questions": [
      {
        "subj": "primary_115_2_2",
        "id": 50,
        "label": "115年第二次初級 - 第二科 Q50",
        "preview": "在產品生命週期的碳排評估中，若企業購買了碳權，是否可以直接將該產品的碳 足跡計算為零？"
      },
      {
        "subj": "primary_115_3_2",
        "id": 47,
        "label": "115年第三次初級 - 第二科 Q47",
        "preview": "關於產品生命週期中溫室氣體排放抵換機制（Offsetting）的應用，下列敘述何者 正確？"
      },
      {
        "subj": "primary_115_3_2",
        "id": 31,
        "label": "115年第三次初級 - 第二科 Q31",
        "preview": "關於產品碳足跡（Carbon Footprint of Product, CFP）研究中的截斷準則（Cut-off …"
      }
    ]
  },
  {
    "chapter_id": 5,
    "chapter_name": "第 5 章：單元四 碳足跡 Day 1",
    "page_num": "20",
    "title": "排放係數挑選優先序、資訊網與報告書要求",
    "subtitle": "6 層係數引用順序、研究報告 19 項必備與 5 項分開描述",
    "takeaway": "優先採用供應商實測與環境部平台係數，並在報告書中依規定將 5 大特定項目分開獨立呈現。",
    "details": [
      "<strong>係數引用 6 層優先序</strong>：① 供應商實際盤查 → ② 環境部平台公用係數（含 30 種類別）→ ③ 國內碳標籤產品 → ④ 經第三方查證產品 → ⑤ 國際/國家/區域公告係數 → ⑥ LCA 軟體資料庫或公信力文獻。",
      "<strong>碳標籤 5 階段數值轉換</strong>：若引用環境部碳標籤產品之係數揭露表，須注意其為 5 階段數值，應依系統邊界拆解轉換為所需階段。",
      "<strong>4 類碳足跡報告</strong>：研究報告、揭露報告、外部溝通報告、成效追蹤報告。",
      "<strong>研究報告特殊要求</strong>：具備 19 項必備內容，且其中 <strong>5 項須分開描述</strong>（各主要生命週期階段排放與移除、化石淨排放/移除、生物淨排放/移除、dLUC 排放、飛機運輸排放）。"
    ],
    "metaphor": "選排放係數就像查字典寫報告：最好直接問當事人（供應商實測），其次查教育部官方字典（環境部平台），最後沒辦法才引用國外百科全書（LCA 文獻）。",
    "industry": "台灣手工具出口商為歐洲客戶編製產品碳足跡研究報告時，特別將空運急件的「飛機運輸排放」與一般海運分開列示，讓客戶清楚看見物流減碳的改善空間。",
    "flowchart_id": "u4_ef",
    "layout": "排放係數 6 層優先序與報告書架構圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 32,
        "label": "115年第一次初級 - 第二科 Q32",
        "preview": "根據《氣候變遷因應法》第三十七條，中央主管機關審查核定產品碳足跡後，業 者應於規定期限內依核定內容對產品進行何種標示…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 49,
        "label": "115年第一次初級 - 第二科 Q49",
        "preview": "關於依據 ISO14067：2018 進行之產品碳足跡（Product Carbon Footprint, CFP）…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 49,
        "label": "115年第二次初級 - 第二科 Q49",
        "preview": "依據 ISO 14067：2018 產品碳足跡報告揭露原則，下列何者資訊通常不須單獨揭 露？"
      }
    ]
  },
  {
    "chapter_id": 6,
    "chapter_name": "第 6 章：單元五 盤查 Day 2 (實作)",
    "page_num": "21",
    "title": "靜玲鋼鐵 H 型鋼案例：演練架構與宣告單位",
    "subtitle": "350×350 mm、135 kg/m、7.4 m (1 公噸) H 型鋼 B2B 實務",
    "takeaway": "實務盤查分為「盤查整理－表單填寫」與「計算分析－找係數與平台操作」兩大階段。",
    "details": [
      "<strong>一般 vs 進階課程差異</strong>：Day 2 實務講習強調動手操作，完整走過真實工廠的領料單、電費單、運輸距離與環境部匯入表。",
      "<strong>標的產品與宣告單位</strong>：靜玲鋼鐵 350×350 mm H 型鋼，單位重 135 kg/m，取 7.4 公尺剛好等於 <strong>1 公噸 (1,000 kg)</strong> 作為宣告單位。",
      "<strong>系統邊界與製程地圖</strong>：採 B2B「搖籃至大門」邊界，對應鋼鐵類 PCR 繪製原料取得、來料運輸與廠內軋延加工製程地圖。",
      "<strong>兩階段演練流程</strong>：第一階段先整理活動數據並填入匯入表；第二階段再至環境部平台查詢匹配排放係數並產出分析報表。"
    ],
    "metaphor": "實作講習就像考前實戰演練：把課堂學的公式套進「1 公噸 H 型鋼」這道真實題目，從發票與磅單開始一步步算出真實碳足跡。",
    "industry": "台灣傳統鋼鐵與金屬加工廠多屬 B2B 供應鏈，透過建立 1 公噸標準鋼材的宣告單位，可直接提供下游營建業或機械廠作為其範疇 3 / 類別 4 的精準係數。",
    "flowchart_id": "u5_hbeam",
    "layout": "靜玲鋼鐵 H 型鋼兩階段實務演練流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_2",
        "id": 2,
        "label": "115年第一次中級 - 第二科 Q2",
        "preview": "依據《自主減量管理作業指引》，某鋼鐵業 2021 年溫室氣體直接排放及使用電力 之間接排放量合計為 250,000 …"
      },
      {
        "subj": "middle_115_1_2",
        "id": 3,
        "label": "115年第一次中級 - 第二科 Q3",
        "preview": "依據《自主減量管理作業指引》可知，鋼鐵業目標年燃料排放標竿為 0.235gCO₂e ／Kcal，某鋼鐵廠基準年單位熱…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 44,
        "label": "115年第三次初級 - 第二科 Q44",
        "preview": "在界定產品系統界限時，以機械／伺服壓床（衝床）的產品類別規則（Product Category Rules, PCR…"
      }
    ]
  },
  {
    "chapter_id": 6,
    "chapter_name": "第 6 章：單元五 盤查 Day 2 (實作)",
    "page_num": "22",
    "title": "原料與製造階段盤查表單填寫實務",
    "subtitle": "電弧爐鋼胚、來料運輸距離、台電分攤與化糞池逸散計算",
    "takeaway": "精確處理單位轉換（體積轉重量）、領用單扣減庫存、跨月電費天數拆算與員工化糞池工時分攤。",
    "details": [
      "<strong>原料階段填寫</strong>：主料為電弧爐碳鋼鋼胚；輔料包含自來水、油漆、焊條；佐證須附「領用單」並扣減期初/期末庫存，必要時將體積（公升）乘密度轉為重量。",
      "<strong>來料運輸計算</strong>：使用 Google Map 規劃供應商至廠區之實際貨運距離 (km)，乘上進料重量算出延噸公里 (tKM)，數據以科學記號標準化呈現。",
      "<strong>製造階段能源與廢棄物</strong>：台電電力依產品重量比例分攤，跨月電費按天數比例拆算；緊急發電機柴油亦須轉為重量單位計算運輸；廢水納管與一般事業廢棄物 D-0902 焚化清運一併納入。",
      "<strong>化糞池逸散甲烷</strong>：依實際工作天數（249 天）、35 位員工、每天 8 小時計算廠內作業人年數，算出 CH4 逸散後再按 H 型鋼產量重量比例分攤，產出《環境部產品碳足跡資訊網匯入表》。"
    ],
    "metaphor": "填寫盤查表單就像拍電影的「成本結算」：連臨演喝的便當水、場地跨月租金（跨月電費）、廁所清潔（化糞池）都要按天數和人數比例攤提進這部電影的成本裡。",
    "industry": "實務上工廠常把「採購量」當「使用量」，導致產出與投入無法通過質能平衡檢核；因此必須落實「領用單扣減庫存」與體積重量換算，才能通過查證員的單據核對。",
    "flowchart_id": "u5_forms",
    "layout": "原料與製造階段活動數據整理流程圖",
    "related_questions": [
      {
        "subj": "primary_115_3_2",
        "id": 46,
        "label": "115年第三次初級 - 第二科 Q46",
        "preview": "在進行產品碳足跡（Carbon Footprint of Product, CFP）活動數據盤查時，質量平衡 （Ma…"
      },
      {
        "subj": "primary_115_1_2",
        "id": 31,
        "label": "115年第一次初級 - 第二科 Q31",
        "preview": "關於國內產品碳足跡計算的相關指引，在設定切斷原則時，任何單一溫室氣體源 之排放貢獻占產品預期之生命週期內溫室氣體排放…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 14,
        "label": "115年第三次初級 - 第二科 Q14",
        "preview": "依據 ISO 14064-1：2018 對溫室氣體排放類別之定義，某事業使用緊急發電機所消 耗柴油，其生命週期各階段…"
      }
    ]
  },
  {
    "chapter_id": 6,
    "chapter_name": "第 6 章：單元五 盤查 Day 2 (實作)",
    "page_num": "23",
    "title": "碳足跡匯入表與環境部係數平台操作",
    "subtitle": "G/J 欄單位一致性檢核、材質關鍵字查詢與係數階段拆解",
    "takeaway": "填入匯入表前務必核對活動數據單位 (G 欄) 與係數單位 (J 欄) 一致，並拆解搖籃到墳墓係數。",
    "details": [
      "<strong>匯入表欄位檢核</strong>：填寫環境部匯入表時，最關鍵的防呆檢查是確認「活動數據單位（<strong>G 欄</strong>）」與「排放係數單位（<strong>J 欄</strong>）」完全一致（如皆為 kg 或皆為 tKM）。",
      "<strong>資料庫查詢技巧</strong>：於環境部產品碳足跡資訊網依 30 種類別或關鍵字搜尋；若查無商品名稱（如「塑膠袋」），應改查其材質學名（如「<strong>HDPE</strong>」）。",
      "<strong>係數揭露表拆解</strong>：檢視係數揭露表時，若該係數為「搖籃到墳墓」5 階段總值，須拆解出「原料取得」與「製造」階段數值再引用，避免多算使用與廢棄階段。",
      "<strong>平台計算與熱點分析</strong>：匯入表上傳至碳足跡資訊網後，系統自動計算並產出熱點分析報表，供企業辨識最高排碳之原料或製程。"
    ],
    "metaphor": "單位一致性就像食譜寫「鹽 10 公克」，你不能在旁邊填「每公斤 50 元」直接相乘，必須先把單位統一成「公克」或「公斤」，否則算出來的碳足跡會差 1,000 倍。",
    "industry": "許多顧問與企業初學者常在 Excel 匯入時因 t 與 kg 單位未對齊導致結果暴增千倍；透過 G/J 欄單位核對與揭露表階段拆解，可大幅提升平台上傳一次成功率。",
    "flowchart_id": "u5_platform",
    "layout": "環境部碳足跡資訊網係數查詢與上傳流程圖",
    "related_questions": [
      {
        "subj": "primary_115_1_2",
        "id": 47,
        "label": "115年第一次初級 - 第二科 Q47",
        "preview": "在計算產品碳足跡（Product Carbon Footprint, CFP）時，為何不建議使用組織型碳 盤查（GH…"
      },
      {
        "subj": "primary_115_3_2",
        "id": 48,
        "label": "115年第三次初級 - 第二科 Q48",
        "preview": "某電子零件製造商在計算產品碳足跡（Carbon Footprint of Product, CFP）時，使用 能源署…"
      },
      {
        "subj": "primary_115_2_2",
        "id": 36,
        "label": "115年第二次初級 - 第二科 Q36",
        "preview": "國內某公司擬向環境部申請產品碳足跡標籤，於碳足跡資訊網查得該產品對應之 CCC Code 已有國內產品類別規則（PC…"
      }
    ]
  }
];
