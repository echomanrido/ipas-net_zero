// 淨零碳規劃管理師 5日課程互動簡報資料 (GHG 3日 + CFP 2日 + 數位孿生專題)
// 依課程講義內容結構化整理，支援簡報大綱、全域心智圖、詳細說明、流程圖、生活比喻與工業應用

window.NETZERO_CHAPTERS = [
  { id: 1, name: "第 1 章：全篇內容總結 (Executive Summary)" },
  { id: 2, name: "第 2 章：單元一 溫室氣體盤查 Day 1（趨勢與 ISO 14064-1）" },
  { id: 3, name: "第 3 章：單元二 溫室氣體盤查 Day 2（量化實務與 CBAM）" },
  { id: 4, name: "第 4 章：單元三 溫室氣體盤查 Day 3（內部查證與報告書）" },
  { id: 5, name: "第 5 章：單元四 產品碳足跡 Day 1（ISO 14067、PCR 與 LCA）" },
  { id: 6, name: "第 6 章：單元五 產品碳足跡 Day 2（H 型鋼實作與係數平台）" },
  { id: 7, name: "第 7 章：專題 機電整合丙級二數位孿生 (C# VS2026)" }
];

window.NETZERO_MINDMAP_INFO = {
  "1": "全篇總結：串聯《溫室氣體盤查 3 日》與《產品碳足跡 2 日》五大單元，建立從組織邊界、產品生命週期到數位孿生即時碳排的完整知識地圖。",
  "2": "單元一 GHG Day 1：國際淨零趨勢（COP29、CBAM、碳費）、ISO 14064-1:2018 條文架構（邊源算報查減品）、組織/報告邊界與基準年重算。",
  "3": "單元二 GHG Day 2：類別 1-6 量化實務（固定/移動燃燒、製程/冷媒/化糞池逸散、電力地點別與市場別）、排放係數優先序、GWP 版本與 CBAM SEEg。",
  "4": "單元三 GHG Day 3：內部查證技巧（0.5%/3%/5% 門檻、垂直與水平查證、四種測試方法）、資訊管理程序書（保存 6 年）、報告書與碳排金好算。",
  "5": "單元四 CFP Day 1：ISO 14067:2018 條文、PCR 制定與切斷/分配原則、LCA 六步驟、半定量系譜矩陣 (DQR ≤ 1.7) 與 6 層係數挑選優先序。",
  "6": "單元五 CFP Day 2：靜玲鋼鐵 H 型鋼（1 公噸）實作演練、原料/製造階段表單填寫、化糞池分攤、環境部碳足跡資訊網匯入與係數拆解。",
  "7": "實際應用專題：C# (Visual Studio 2026) 機電整合丙級第二站數位孿生，擷取 PLC 電力、氣壓流量與週期計數，即時運算 Scope 2 與單位產品 CFP。",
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

    <!-- 右側群：CFP 產品碳足跡 2 日 (ISO 14067) + 數位孿生 -->
    <g class="ch-node-group" data-ch="5" data-links="link-ch5" style="cursor:pointer;">
      <rect x="845" y="95" width="240" height="82" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="965" y="122" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="700">Ch.5 單元四：碳足跡 Day 1</text>
      <text x="965" y="142" text-anchor="middle" fill="#0369a1" font-size="11">ISO 14067:2018・PCR・LCA 盤查</text>
      <text x="965" y="160" text-anchor="middle" fill="#0284c7" font-size="10.5">系譜矩陣 DQR・75%查證・禁止抵換</text>
    </g>

    <g class="ch-node-group" data-ch="6" data-links="link-ch6" style="cursor:pointer;">
      <rect x="855" y="268" width="235" height="84" rx="12" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="972" y="295" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="700">Ch.6 單元五：碳足跡 Day 2</text>
      <text x="972" y="315" text-anchor="middle" fill="#0369a1" font-size="11">靜玲鋼鐵 H 型鋼 (1公噸) 實作</text>
      <text x="972" y="334" text-anchor="middle" fill="#0284c7" font-size="10.5">匯入表填寫・平台係數拆解檢核</text>
    </g>

    <g class="ch-node-group" data-ch="7" data-links="link-ch7" style="cursor:pointer;">
      <rect x="835" y="440" width="250" height="86" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="960" y="467" text-anchor="middle" fill="#4c1d95" font-size="13" font-weight="700">Ch.7 機電整合丙級二數位孿生</text>
      <text x="960" y="487" text-anchor="middle" fill="#5b21b6" font-size="11">C# Visual Studio 2026 + PLC 遙測</text>
      <text x="960" y="506" text-anchor="middle" fill="#6d28d9" font-size="10.5">即時電力/氣壓/週期 → Scope 2 &amp; CFP</text>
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
      <text x="280" y="178" text-anchor="middle" fill="#4c1d95" font-size="13" font-weight="700">數位孿生即時監測 (C# VS2026)</text>
      <text x="280" y="198" text-anchor="middle" fill="#5b21b6" font-size="11">PLC 電力 / 氣壓流量 / 週期 → 即時碳排儀表板</text>

      <path d="M280 214 L280 250" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr1)"/>

      <rect x="115" y="254" width="330" height="72" rx="12" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="280" y="284" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700">ISO 14068-1 淨零與碳中和路徑</text>
      <text x="280" y="306" text-anchor="middle" fill="#d1fae5" font-size="11">熱點減量 (ESCO/綠電) → 查證確信 → 碳權抵換</text>
    </svg>
  `,
  "u1_trends": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="30" y="25" width="210" height="70" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="135" y="52" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">國際減碳壓力</text>
      <text x="135" y="73" text-anchor="middle" fill="#0369a1" font-size="10.5">COP29・EU CBAM・RE100・IRA</text>

      <rect x="300" y="25" width="210" height="70" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="405" y="52" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">國內法規與揭露</text>
      <text x="405" y="73" text-anchor="middle" fill="#047857" font-size="10.5">環境部碳費・擴大盤查・IFRS S2</text>

      <path d="M135 95 L135 130 L250 130 L250 148" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr2)"/>
      <path d="M405 95 L405 130 L290 130 L290 148" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr2)"/>

      <rect x="120" y="152" width="300" height="62" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="270" y="178" text-anchor="middle" fill="#78350f" font-size="13" font-weight="700">企業碳管理雙軌策略</text>
      <text x="270" y="198" text-anchor="middle" fill="#92400e" font-size="11">盤查清冊 (ISO 14064-1) ＋ 自主減量計畫</text>

      <path d="M270 214 L270 248" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr2)"/>

      <rect x="90" y="252" width="360" height="64" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="270" y="279" text-anchor="middle" fill="#14532d" font-size="12.5" font-weight="700">產業落實與資源對接</text>
      <text x="270" y="299" text-anchor="middle" fill="#166534" font-size="10.5">ESCO 深度節能・產發署輔導・自願減量專案</text>
    </svg>
  `,
  "u1_iso14064": `
    <svg viewBox="0 0 560 360" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="30" y="20" width="500" height="52" rx="10" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="280" y="43" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">ISO 14064-1:2018 五大基本原則</text>
      <text x="280" y="61" text-anchor="middle" fill="#d1fae5" font-size="11">相關性 ・ 完整性 ・ 一致性 ・ 準確性 ・ 透明度</text>

      <rect x="30" y="95" width="110" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="85" y="122" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">1. 邊 (Ch.5)</text>
      <text x="85" y="142" text-anchor="middle" fill="#047857" font-size="10.5">組織與報告邊界</text>

      <rect x="160" y="95" width="110" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="215" y="122" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">2. 源 (Ch.6)</text>
      <text x="215" y="142" text-anchor="middle" fill="#047857" font-size="10.5">排放源鑑別</text>

      <rect x="290" y="95" width="110" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="345" y="122" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">3. 算 (Ch.6)</text>
      <text x="345" y="142" text-anchor="middle" fill="#047857" font-size="10.5">量化與基準年</text>

      <rect x="420" y="95" width="110" height="62" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="475" y="122" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">4. 減 (Ch.7)</text>
      <text x="475" y="142" text-anchor="middle" fill="#047857" font-size="10.5">減緩與移除活動</text>

      <path d="M140 126 L156 126" stroke="#059669" stroke-width="2" marker-end="url(#arr3)"/>
      <path d="M270 126 L286 126" stroke="#059669" stroke-width="2" marker-end="url(#arr3)"/>
      <path d="M400 126 L416 126" stroke="#059669" stroke-width="2" marker-end="url(#arr3)"/>
      <path d="M475 157 L475 190 L430 190 L430 206" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr3)"/>

      <rect x="330" y="210" width="150" height="64" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="405" y="238" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">5. 品 (Ch.8)</text>
      <text x="405" y="258" text-anchor="middle" fill="#0369a1" font-size="10.5">品質管理與不確定性</text>

      <rect x="155" y="210" width="150" height="64" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="230" y="238" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">6. 報 (Ch.9)</text>
      <text x="230" y="258" text-anchor="middle" fill="#0369a1" font-size="10.5">溫室氣體報告書</text>

      <rect x="30" y="210" width="105" height="64" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="82" y="238" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">7. 查 (Ch.10)</text>
      <text x="82" y="258" text-anchor="middle" fill="#92400e" font-size="10.5">查證作業</text>

      <path d="M330 242 L309 242" stroke="#0284c7" stroke-width="2" marker-end="url(#arr3)"/>
      <path d="M155 242 L139 242" stroke="#d97706" stroke-width="2" marker-end="url(#arr3)"/>

      <rect x="30" y="295" width="500" height="44" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
      <text x="280" y="322" text-anchor="middle" fill="#334155" font-size="11.5" font-weight="600">口訣記憶：「邊、源、算、減、品、報、查」對應標準第 5 至 10 章</text>
    </svg>
  `,
  "u1_boundary": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="135" y="15" width="270" height="52" rx="8" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="38" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Step 1：設定組織邊界</text>
      <text x="270" y="56" text-anchor="middle" fill="#d1fae5" font-size="10.5">營運控制權法 / 財務控制權法 / 股權持分法</text>

      <path d="M270 67 L270 92" stroke="#059669" stroke-width="2" marker-end="url(#arr4)"/>

      <rect x="115" y="96" width="310" height="52" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="270" y="119" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">Step 2：定義報告邊界與重大性準則</text>
      <text x="270" y="137" text-anchor="middle" fill="#047857" font-size="10.5">鑑別預期用途 → 訂定重大性門檻 (好運算/量體大/關注高)</text>

      <path d="M270 148 L270 174" stroke="#059669" stroke-width="2" marker-end="url(#arr4)"/>

      <rect x="35" y="178" width="215" height="62" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="142" y="204" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">直接排放 (類別 1)</text>
      <text x="142" y="224" text-anchor="middle" fill="#166534" font-size="10.5">強制納入盤查清冊</text>

      <rect x="290" y="178" width="215" height="62" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="397" y="204" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">間接排放 (類別 2-6)</text>
      <text x="397" y="224" text-anchor="middle" fill="#0369a1" font-size="10.5">類別2必納・類別3-6依準則篩選</text>

      <path d="M142 240 L142 270 L250 270 L250 282" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr4)"/>
      <path d="M397 240 L397 270 L290 270 L290 282" stroke="#0284c7" stroke-width="2" fill="none" marker-end="url(#arr4)"/>

      <rect x="95" y="286" width="350" height="48" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="314" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">產出重大間接排放清單 (排除項目須說明理由)</text>
    </svg>
  `,
  "u1_baseyear": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="130" y="20" width="280" height="54" rx="8" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="44" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">建立歷史基準年 (Base Year)</text>
      <text x="270" y="62" text-anchor="middle" fill="#d1fae5" font-size="10.5">單一代表性年度 / 多年度平均 / 滾動基準年</text>

      <path d="M270 74 L270 102" stroke="#059669" stroke-width="2" marker-end="url(#arr5)"/>

      <polygon points="270,106 405,152 270,198 135,152" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="270" y="148" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">是否發生顯著變動?</text>
      <text x="270" y="166" text-anchor="middle" fill="#92400e" font-size="10">(併購/出售/外包/誤差 ≥ 門檻)</text>

      <path d="M405 152 L455 152 L455 215" stroke="#d97706" stroke-width="2" fill="none" marker-end="url(#arr5)"/>
      <text x="435" y="143" fill="#b45309" font-size="11" font-weight="700">是</text>

      <path d="M135 152 L85 152 L85 215" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr5)"/>
      <text x="105" y="143" fill="#047857" font-size="11" font-weight="700">否</text>

      <rect x="20" y="218" width="175" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="107" y="244" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">維持原基準年</text>
      <text x="107" y="263" text-anchor="middle" fill="#047857" font-size="10.5">新增產線/自然成長不重算</text>

      <rect x="345" y="218" width="175" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="432" y="244" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="700">重新計算基準年</text>
      <text x="432" y="263" text-anchor="middle" fill="#b91c1c" font-size="10.5">維持跨年度比較一致性</text>

      <path d="M107 276 L107 296 L245 296" stroke="#059669" stroke-width="1.8" fill="none"/>
      <path d="M432 276 L432 296 L295 296" stroke="#dc2626" stroke-width="1.8" fill="none"/>

      <rect x="140" y="286" width="260" height="46" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="270" y="314" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">活動數據蒐集表單化與推動小組分工</text>
    </svg>
  `,
  "u2_quant": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="30" y="18" width="480" height="54" rx="10" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">核心公式：CO2e = 活動數據 × 排放係數 × GWP</text>
      <text x="270" y="60" text-anchor="middle" fill="#d1fae5" font-size="10.5">ISO 14064-1:2018 採 AR6；環境部 113 年後清冊採 AR5</text>

      <rect x="30" y="98" width="145" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="102" y="124" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">1. 直接監測法</text>
      <text x="102" y="144" text-anchor="middle" fill="#047857" font-size="10">CEMS 煙道連續監測</text>
      <text x="102" y="158" text-anchor="middle" fill="#047857" font-size="10">(精準度最高)</text>

      <rect x="197" y="98" width="145" height="68" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="269" y="124" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">2. 質量平衡法</text>
      <text x="269" y="144" text-anchor="middle" fill="#0369a1" font-size="10">進料碳量 − 出料碳量</text>
      <text x="269" y="158" text-anchor="middle" fill="#0369a1" font-size="10">(如乙炔、電焊條)</text>

      <rect x="365" y="98" width="145" height="68" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="437" y="124" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">3. 排放係數法</text>
      <text x="437" y="144" text-anchor="middle" fill="#92400e" font-size="10">活動數據 × 公告係數</text>
      <text x="437" y="158" text-anchor="middle" fill="#92400e" font-size="10">(最常用於盤查實務)</text>

      <path d="M270 166 L270 198" stroke="#059669" stroke-width="2" marker-end="url(#arr6)"/>

      <rect x="45" y="202" width="450" height="125" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
      <text x="270" y="226" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">排放係數選用優先順序 (由高至低)</text>
      <text x="270" y="250" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="600">① 自廠實測/發展 → ② 同製程/設備 → ③ 製造廠提供</text>
      <text x="270" y="274" text-anchor="middle" fill="#0284c7" font-size="11.5" font-weight="600">④ 區域係數 → ⑤ 國家公告係數 (環境部) → ⑥ 國際文獻 (IPCC)</text>
      <text x="270" y="302" text-anchor="middle" fill="#64748b" font-size="10.5">原則：優先採用具本地代表性與實測佐證之係數</text>
    </svg>
  `,
  "u2_cat1": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="30" y="16" width="230" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="145" y="42" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">E 固定式燃燒 (鍋爐/發電機)</text>
      <text x="145" y="62" text-anchor="middle" fill="#047857" font-size="10.5">燃料 × 係數 × 低位熱值 × GWP</text>

      <rect x="280" y="16" width="230" height="72" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="395" y="42" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">T 移動式燃燒 (公務車/堆高機)</text>
      <text x="395" y="62" text-anchor="middle" fill="#0369a1" font-size="10.5">採購庫存法 → CO2 + 車型里程 CH4/N2O</text>

      <rect x="30" y="106" width="230" height="72" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="145" y="132" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">P 工業製程 (含防制設備)</text>
      <text x="145" y="152" text-anchor="middle" fill="#92400e" font-size="10.5">× (1 − 破壞率 × 使用率) / 質量平衡</text>

      <rect x="280" y="106" width="230" height="72" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="395" y="132" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="700">F 人為系統逸散 (冷媒/化糞池)</text>
      <text x="395" y="152" text-anchor="middle" fill="#b91c1c" font-size="10.5">冷媒填充量或逸散率 / 化糞池人年數</text>

      <path d="M270 185 L270 210" stroke="#059669" stroke-width="2" marker-end="url(#arr7)"/>

      <rect x="45" y="214" width="450" height="115" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
      <text x="270" y="238" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">生活污水與廢水處理類別判定流程</text>
      <text x="270" y="264" text-anchor="middle" fill="#0284c7" font-size="11">是否納管污水下水道？ → 【是】歸屬類別 4 (外部處理)</text>
      <text x="270" y="288" text-anchor="middle" fill="#059669" font-size="11">【否】→ 好氧處理 (無直接 CH4 排放) vs. 厭氧/化糞池 → 歸屬類別 1</text>
      <text x="270" y="312" text-anchor="middle" fill="#64748b" font-size="10">化糞池 CH4 = 廠內作業人年數 × 0.00140625 (公噸 CH4/人年)</text>
    </svg>
  `,
  "u2_cat2": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="130" y="18" width="280" height="54" rx="10" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">類別 2：輸入能源間接排放</text>
      <text x="270" y="60" text-anchor="middle" fill="#d1fae5" font-size="10.5">外購電力・蒸汽・熱能・冷能 (雙軌報告)</text>

      <path d="M190 72 L135 112" stroke="#059669" stroke-width="2" marker-end="url(#arr8)"/>
      <path d="M350 72 L405 112" stroke="#0284c7" stroke-width="2" marker-end="url(#arr8)"/>

      <rect x="30" y="116" width="220" height="105" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="140" y="144" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">地點別 (Location-Based)</text>
      <text x="140" y="168" text-anchor="middle" fill="#047857" font-size="11">總用電度數 (kWh)</text>
      <text x="140" y="188" text-anchor="middle" fill="#047857" font-size="11">× 國家電網平均排碳係數</text>
      <text x="140" y="208" text-anchor="middle" fill="#15803d" font-size="10">(反映電網真實物理排放)</text>

      <rect x="290" y="116" width="220" height="105" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="400" y="144" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">市場別 (Market-Based)</text>
      <text x="400" y="168" text-anchor="middle" fill="#0369a1" font-size="11">扣除綠電/再生能源憑證 (T-REC)</text>
      <text x="400" y="188" text-anchor="middle" fill="#0369a1" font-size="11">剩餘度數 × 殘餘電力係數</text>
      <text x="400" y="208" text-anchor="middle" fill="#0284c7" font-size="10">(反映綠電採購契約成效)</text>

      <path d="M140 221 L140 250 L250 250 L250 264" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr8)"/>
      <path d="M400 221 L400 250 L290 250 L290 264" stroke="#0284c7" stroke-width="2" fill="none" marker-end="url(#arr8)"/>

      <rect x="65" y="268" width="410" height="52" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="291" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">注意：電費跨月帳單須依天數比例拆算至盤查年度</text>
      <text x="270" y="309" text-anchor="middle" fill="#92400e" font-size="10.5">避免重複計算，再生能源憑證須具備電證合一或合法註銷證明</text>
    </svg>
  `,
  "u2_cat3_6": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="25" y="20" width="235" height="68" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="142" y="45" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">類別 3：運輸間接排放</text>
      <text x="142" y="65" text-anchor="middle" fill="#047857" font-size="10.5">上下游運輸・員工通勤・商務旅行</text>
      <text x="142" y="80" text-anchor="middle" fill="#15803d" font-size="10">計量：燃料法 / 延噸公里 tKM / 費用法</text>

      <rect x="280" y="20" width="235" height="68" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="397" y="45" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">類別 4：組織使用產品</text>
      <text x="397" y="65" text-anchor="middle" fill="#0369a1" font-size="10.5">原物料・資本財・廢棄物處理・租賃</text>
      <text x="397" y="80" text-anchor="middle" fill="#0284c7" font-size="10">計量：採購重量 × LCA 搖籃到大門係數</text>

      <rect x="25" y="110" width="235" height="62" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="142" y="136" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">類別 5：使用組織產品</text>
      <text x="142" y="156" text-anchor="middle" fill="#92400e" font-size="10.5">下游產品加工、使用、生命終期棄置</text>

      <rect x="280" y="110" width="235" height="62" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="397" y="136" text-anchor="middle" fill="#4c1d95" font-size="12.5" font-weight="700">類別 6：其他來源排放</text>
      <text x="397" y="156" text-anchor="middle" fill="#5b21b6" font-size="10.5">投資、未歸屬上述類別之間接排放</text>

      <path d="M270 178 L270 208" stroke="#059669" stroke-width="2" marker-end="url(#arr9)"/>

      <rect x="45" y="212" width="450" height="112" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
      <text x="270" y="238" text-anchor="middle" fill="#1e293b" font-size="12.5" font-weight="700">環境部盤查表單應用 (表一 ～ 表九、附表一 ～ 附表七)</text>
      <text x="270" y="264" text-anchor="middle" fill="#059669" font-size="11">彙總各類別活動數據 → 套用係數與 GWP → 檢核共用資源切割</text>
      <text x="270" y="288" text-anchor="middle" fill="#0284c7" font-size="11">實務範例：汽車業 / 金屬箱 / 電子業 (類別 1–4 綜合演練)</text>
      <text x="270" y="310" text-anchor="middle" fill="#64748b" font-size="10">產出標準化溫室氣體盤查清冊</text>
    </svg>
  `,
  "u2_cbam": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#d97706"/></marker></defs>
      <rect x="115" y="20" width="310" height="50" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">Step 1：確認使用單位與 CN 代碼</text>
      <text x="270" y="60" text-anchor="middle" fill="#92400e" font-size="10.5">對應歐盟匯總產品類別 (鋼鐵/鋁/水泥/肥料/電力/氫)</text>

      <path d="M270 70 L270 96" stroke="#d97706" stroke-width="2" marker-end="url(#arr10)"/>

      <rect x="95" y="100" width="350" height="54" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="270" y="124" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">Step 2：界定 CBAM 系統邊界與前驅物</text>
      <text x="270" y="143" text-anchor="middle" fill="#047857" font-size="10.5">僅含製程類別 1 (直接) 與類別 2 (間接) ＋ 特定前驅物</text>

      <path d="M270 154 L270 182" stroke="#d97706" stroke-width="2" marker-end="url(#arr10)"/>

      <rect x="65" y="186" width="410" height="60" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="211" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">Step 3：計算比隱含排放量 (SEEg)</text>
      <text x="270" y="232" text-anchor="middle" fill="#0369a1" font-size="11">SEEg = (製程歸屬直接與間接排放 + 前驅物隱含排放) ÷ 產品總量</text>

      <path d="M270 246 L270 272" stroke="#d97706" stroke-width="2" marker-end="url(#arr10)"/>

      <rect x="115" y="276" width="310" height="46" rx="8" fill="#d97706" stroke="#b45309" stroke-width="2"/>
      <text x="270" y="304" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Step 4：提交 CBAM 報告與憑證清繳</text>
    </svg>
  `,
  "u3_materiality": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="90" y="18" width="360" height="52" rx="10" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">內部查證 (ISO 14064-1 8.1-8.2) vs. 外部查證 (14064-3)</text>
      <text x="270" y="60" text-anchor="middle" fill="#d1fae5" font-size="10.5">第一者(自查) ・ 第二者(供應商) ・ 第三者(公正機構)</text>

      <rect x="25" y="96" width="150" height="92" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="100" y="124" text-anchor="middle" fill="#065f46" font-size="13" font-weight="700">0.5% 排除門檻</text>
      <text x="100" y="148" text-anchor="middle" fill="#047857" font-size="10.5">單一排放源 ≤ 0.5%</text>
      <text x="100" y="168" text-anchor="middle" fill="#047857" font-size="10.5">且累積排除不超過 5%</text>

      <rect x="195" y="96" width="150" height="92" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="124" text-anchor="middle" fill="#78350f" font-size="13" font-weight="700">3% 顯著性門檻</text>
      <text x="270" y="148" text-anchor="middle" fill="#92400e" font-size="10.5">結構變動/誤差 ≥ 3%</text>
      <text x="270" y="168" text-anchor="middle" fill="#92400e" font-size="10.5">須啟動基準年重新計算</text>

      <rect x="365" y="96" width="150" height="92" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="440" y="124" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="700">5% 實質性門檻</text>
      <text x="440" y="148" text-anchor="middle" fill="#b91c1c" font-size="10.5">查證累積誤差上限</text>
      <text x="440" y="168" text-anchor="middle" fill="#b91c1c" font-size="10.5">決定是否通過查證聲明</text>

      <path d="M270 188 L270 218" stroke="#059669" stroke-width="2" marker-end="url(#arr11)"/>

      <rect x="55" y="222" width="430" height="94" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="270" y="248" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">保證等級 (Level of Assurance)</text>
      <text x="270" y="274" text-anchor="middle" fill="#0369a1" font-size="11">合理保證 (Reasonable)：肯定語氣聲明「無重大不實」(法規強制多採此級)</text>
      <text x="270" y="296" text-anchor="middle" fill="#0369a1" font-size="11">有限保證 (Limited)：否定語氣聲明「未發現重大不實」(如類別 3-6)</text>
    </svg>
  `,
  "u3_methods": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="30" y="16" width="225" height="72" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="142" y="42" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">垂直查證 (路徑查證)</text>
      <text x="142" y="64" text-anchor="middle" fill="#047857" font-size="10.5">邊界 → 盤查 → 量化 → 品質 → 報告</text>

      <rect x="285" y="16" width="225" height="72" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="397" y="42" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">水平查證 (部門查證)</text>
      <text x="397" y="64" text-anchor="middle" fill="#0369a1" font-size="10.5">廠務 / 製造 / 安環 / 品保交叉比對</text>

      <path d="M142 88 L142 115 L250 115 L250 130" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr12)"/>
      <path d="M397 88 L397 115 L290 115 L290 130" stroke="#0284c7" stroke-width="2" fill="none" marker-end="url(#arr12)"/>

      <rect x="55" y="134" width="430" height="82" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="158" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">四種核心查證測試方法</text>
      <text x="270" y="182" text-anchor="middle" fill="#92400e" font-size="11">1. 單據證據 (Vouching)　　2. 重新計算 (Re-computation)</text>
      <text x="270" y="202" text-anchor="middle" fill="#92400e" font-size="11">3. 重新追溯 (Re-tracing)　 4. 確認 (Confirmation)</text>

      <path d="M270 216 L270 242" stroke="#059669" stroke-width="2" marker-end="url(#arr12)"/>

      <rect x="35" y="246" width="470" height="82" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
      <text x="270" y="270" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">三類證據與抽樣比例</text>
      <text x="270" y="292" text-anchor="middle" fill="#059669" font-size="11">證據：物理性 (現場儀表) ＋ 文件性 (電費單/發票) ＋ 證詞性 (訪談)</text>
      <text x="270" y="314" text-anchor="middle" fill="#64748b" font-size="10.5">筆數抽樣參考：50% / 10% / 5% / 1% (依排放占比與風險挑選)</text>
    </svg>
  `,
  "u3_report": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="40" y="20" width="135" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="107" y="45" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">1. 聲明與委員會</text>
      <text x="107" y="64" text-anchor="middle" fill="#047857" font-size="10">主任委員/秘書/查核</text>

      <rect x="202" y="20" width="135" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="269" y="45" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">2. 邊界與源清查</text>
      <text x="269" y="64" text-anchor="middle" fill="#047857" font-size="10">組織/報告邊界鑑別</text>

      <rect x="365" y="20" width="135" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="432" y="45" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">3. 數據品質管理</text>
      <text x="432" y="64" text-anchor="middle" fill="#047857" font-size="10">保存 6 年 / 儀器校正</text>

      <path d="M175 49 L198 49" stroke="#059669" stroke-width="2" marker-end="url(#arr13)"/>
      <path d="M337 49 L361 49" stroke="#059669" stroke-width="2" marker-end="url(#arr13)"/>
      <path d="M432 78 L432 115 L270 115 L270 132" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr13)"/>

      <rect x="90" y="136" width="360" height="62" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="162" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">4. 溫室氣體量化、清冊與報告書建置</text>
      <text x="270" y="182" text-anchor="middle" fill="#0369a1" font-size="10.5">涵蓋 7 章範本大綱：概述、邊界、排放源、量化、品質、減量、附件</text>

      <path d="M270 198 L270 228" stroke="#059669" stroke-width="2" marker-end="url(#arr13)"/>

      <rect x="65" y="232" width="410" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="258" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">5. 內外部查證與管理審查結案</text>
      <text x="270" y="282" text-anchor="middle" fill="#92400e" font-size="11">不符合事項 → 發出矯正預防通知 (CAR) → 追蹤改善成效</text>
      <text x="270" y="302" text-anchor="middle" fill="#b45309" font-size="10.5">完成查證聲明書並將所有佐證文件歸檔保存至少 6 年</text>
    </svg>
  `,
  "u3_sim": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr14" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="35" y="18" width="225" height="66" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="147" y="43" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="700">常見查證模擬缺失</text>
      <text x="147" y="64" text-anchor="middle" fill="#b91c1c" font-size="10">商用冰箱冷媒漏盤・跨月電力未拆算</text>

      <rect x="280" y="18" width="225" height="66" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="392" y="43" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">共用燃料槽切割</text>
      <text x="392" y="64" text-anchor="middle" fill="#92400e" font-size="10">固定發電機(E) vs 堆高機(T) 須分算</text>

      <path d="M147 84 L147 112 L250 112 L250 128" stroke="#dc2626" stroke-width="2" fill="none" marker-end="url(#arr14)"/>
      <path d="M392 84 L392 112 L290 112 L290 128" stroke="#d97706" stroke-width="2" fill="none" marker-end="url(#arr14)"/>

      <rect x="85" y="132" width="370" height="64" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="270" y="158" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">產發署「碳排金好算」數位工具</text>
      <text x="270" y="179" text-anchor="middle" fill="#047857" font-size="10.5">中小製造業簡易計算器 (訪客試算 vs 會員清冊匯出)</text>

      <path d="M270 196 L270 226" stroke="#059669" stroke-width="2" marker-end="url(#arr14)"/>

      <rect x="65" y="230" width="410" height="82" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="270" y="256" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">ISO 14064-1 查檢表判定結果</text>
      <text x="270" y="279" text-anchor="middle" fill="#0369a1" font-size="11">依據標準條文 × 受稽部門 → 判定：符合 / 一般缺失 / 重大缺失</text>
      <text x="270" y="299" text-anchor="middle" fill="#0284c7" font-size="10">確保數據可追溯、計算無誤、架構完整</text>
    </svg>
  `,
  "u4_compare": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="20" y="20" width="155" height="92" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="97" y="46" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">組織碳盤查</text>
      <text x="97" y="66" text-anchor="middle" fill="#047857" font-size="10.5">ISO 14064-1</text>
      <text x="97" y="84" text-anchor="middle" fill="#047857" font-size="10">全廠年度總排碳</text>
      <text x="97" y="100" text-anchor="middle" fill="#15803d" font-size="10">(類別 1-6)</text>

      <rect x="192" y="20" width="155" height="92" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="269" y="46" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">產品碳足跡</text>
      <text x="269" y="66" text-anchor="middle" fill="#0369a1" font-size="10.5">ISO 14067</text>
      <text x="269" y="84" text-anchor="middle" fill="#0369a1" font-size="10">單一產品全生命週期</text>
      <text x="269" y="100" text-anchor="middle" fill="#0284c7" font-size="10">(5階段・類別 1-6)</text>

      <rect x="365" y="20" width="155" height="92" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="442" y="46" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">CBAM 碳含量</text>
      <text x="442" y="66" text-anchor="middle" fill="#92400e" font-size="10.5">歐盟邊境申報</text>
      <text x="442" y="84" text-anchor="middle" fill="#92400e" font-size="10">製程＋前驅物</text>
      <text x="442" y="100" text-anchor="middle" fill="#b45309" font-size="10">(僅含類別 1、2)</text>

      <path d="M269 112 L269 148" stroke="#0284c7" stroke-width="2" marker-end="url(#arr15)"/>

      <rect x="30" y="152" width="480" height="82" rx="10" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/>
      <text x="270" y="176" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">產品生命週期 5 階段 (搖籃到墳墓 B2C)</text>
      <text x="270" y="202" text-anchor="middle" fill="#1e293b" font-size="11.5" font-weight="600">① 原料取得 → ② 製造生產 → ③ 配送銷售 → ④ 使用 → ⑤ 廢棄處理</text>
      <text x="270" y="222" text-anchor="middle" fill="#64748b" font-size="10">(服務業簡化為 3 階段：原料取得 → 服務提供 → 廢棄處理)</text>

      <rect x="75" y="254" width="390" height="62" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="270" y="280" text-anchor="middle" fill="#14532d" font-size="12" font-weight="700">僅關注「氣候變遷」單一環境衝擊類別</text>
      <text x="270" y="300" text-anchor="middle" fill="#166534" font-size="10.5">採 IPCC 最新版 100 年 GWP，以 kg CO2e 表示</text>
    </svg>
  `,
  "u4_verify": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="30" y="18" width="225" height="64" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="142" y="44" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">宣告單位 (不比較)</text>
      <text x="142" y="65" text-anchor="middle" fill="#0369a1" font-size="10.5">如：1 公噸 H 型鋼 / 1 瓶飲料</text>

      <rect x="285" y="18" width="225" height="64" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="397" y="44" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">功能單位與參考流 (比較用)</text>
      <text x="397" y="65" text-anchor="middle" fill="#047857" font-size="10.5">如：提供 1000 小時照明所需燈泡</text>

      <rect x="30" y="106" width="225" height="108" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="142" y="132" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">第三方查證 (約 1 個月)</text>
      <text x="142" y="156" text-anchor="middle" fill="#92400e" font-size="10.5">環境部認可 5 家查驗機構：</text>
      <text x="142" y="176" text-anchor="middle" fill="#92400e" font-size="10.5">BSI, TÜV-Rh, BV, SGS, AFNOR</text>
      <text x="142" y="198" text-anchor="middle" fill="#b45309" font-size="10">Stage 1 現場數據 → Stage 2 係數合理性</text>

      <rect x="285" y="106" width="225" height="108" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="397" y="132" text-anchor="middle" fill="#4c1d95" font-size="12.5" font-weight="700">關鍵性審查 6 步驟</text>
      <text x="397" y="156" text-anchor="middle" fill="#5b21b6" font-size="10.5">申請 → 文件檢核 → 廠商回覆</text>
      <text x="397" y="176" text-anchor="middle" fill="#5b21b6" font-size="10.5">→ 專業審查(含現勘) → 回覆 → 核發</text>
      <text x="397" y="198" text-anchor="middle" fill="#6d28d9" font-size="10">須檢附申請書/報告/清冊等 7 項文件</text>

      <rect x="65" y="238" width="410" height="72" rx="10" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
      <text x="270" y="266" text-anchor="middle" fill="#1e293b" font-size="12" font-weight="700">數據確證三法：質量平衡 ・ 能量平衡 ・ 相似過程比較</text>
      <text x="270" y="288" text-anchor="middle" fill="#64748b" font-size="10.5">確認投入產出合理性，通過後即可申請台灣碳標籤 / 減碳標籤</text>
    </svg>
  `,
  "u4_pcr": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr17" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="130" y="18" width="280" height="50" rx="8" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <text x="270" y="40" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Step 1：必要性判斷 (ISO/TS 14027)</text>
      <text x="270" y="58" text-anchor="middle" fill="#e0f2fe" font-size="10.5">查詢環境部產品碳足跡資訊網是否已有適用 PCR</text>

      <path d="M270 68 L270 94" stroke="#0284c7" stroke-width="2" marker-end="url(#arr17)"/>

      <rect x="85" y="98" width="370" height="54" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="270" y="122" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">Step 2：任務小組提案 → 環境部工作小組審查</text>
      <text x="270" y="140" text-anchor="middle" fill="#0369a1" font-size="10.5">界定產品敘述、宣告/功能單位、切斷原則與分配原則</text>

      <path d="M270 152 L270 178" stroke="#0284c7" stroke-width="2" marker-end="url(#arr17)"/>

      <rect x="85" y="182" width="370" height="54" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="270" y="206" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">Step 3：草案一/二版公開磋商與專家審查</text>
      <text x="270" y="224" text-anchor="middle" fill="#047857" font-size="10.5">非碳標籤用 PCR 等待 14 天無異議即定案</text>

      <path d="M270 236 L270 262" stroke="#0284c7" stroke-width="2" marker-end="url(#arr17)"/>

      <rect x="85" y="266" width="370" height="54" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="290" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">Step 4：公告施行與後續維護 (展延/改版/廢棄)</text>
      <text x="270" y="308" text-anchor="middle" fill="#92400e" font-size="10.5">區分 B2C (搖籃到墳墓) 與 B2B (搖籃至大門) 系統邊界</text>
    </svg>
  `,
  "u4_dqr": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr18" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="30" y="18" width="480" height="54" rx="8" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">產品碳足跡執行 6 步驟</text>
      <text x="270" y="60" text-anchor="middle" fill="#e0f2fe" font-size="10.5">目標設定 → 製程流程圖 → 邊界定義 → 數據蒐集與分配 → 計算 → 品質評估</text>

      <path d="M270 72 L270 98" stroke="#0284c7" stroke-width="2" marker-end="url(#arr18)"/>

      <rect x="30" y="102" width="230" height="105" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="145" y="128" text-anchor="middle" fill="#991b1b" font-size="12.5" font-weight="700">核心紅線規範</text>
      <text x="145" y="152" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="600">❌ 禁止使用碳抵換(碳權)</text>
      <text x="145" y="172" text-anchor="middle" fill="#b91c1c" font-size="10.5">來直接扣減產品碳足跡</text>
      <text x="145" y="194" text-anchor="middle" fill="#991b1b" font-size="10.5">✔ 查證涵蓋前 75% 累積量</text>

      <rect x="280" y="102" width="230" height="105" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="395" y="128" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">半定量系譜矩陣 5 指標</text>
      <text x="395" y="152" text-anchor="middle" fill="#047857" font-size="11">可靠性 (Re)・完整性 (Co)</text>
      <text x="395" y="172" text-anchor="middle" fill="#047857" font-size="11">時間 (Ti)・地理 (Ge)・技術 (Te)</text>
      <text x="395" y="194" text-anchor="middle" fill="#15803d" font-size="10.5">(每項評分 1-5 分，越低越好)</text>

      <path d="M395 207 L395 235" stroke="#059669" stroke-width="2" marker-end="url(#arr18)"/>

      <rect x="45" y="238" width="450" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="264" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">數據品質等級 (DQR) 判定標準</text>
      <text x="270" y="288" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="700">DQR ≤ 1.7：高品質　|　1.7 &lt; DQR ≤ 3.0：基本品質</text>
      <text x="270" y="310" text-anchor="middle" fill="#b45309" font-size="11">3.0 &lt; DQR ≤ 5.0：初估品質 (應優先改善熱點數據品質)</text>
    </svg>
  `,
  "u4_ef": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="45" y="16" width="450" height="175" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#0c4a6e" font-size="13" font-weight="700">排放係數引用來源 6 層優先順序</text>
      <text x="270" y="70" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="700">① 供應商實際盤查數據 (一級數據)</text>
      <text x="270" y="94" text-anchor="middle" fill="#0369a1" font-size="11.5" font-weight="600">② 環境部碳足跡平台公用係數 (30 種類別)</text>
      <text x="270" y="118" text-anchor="middle" fill="#0369a1" font-size="11">③ 國內碳標籤產品 → ④ 經第三方查證產品</text>
      <text x="270" y="142" text-anchor="middle" fill="#475569" font-size="11">⑤ 國際/國家/區域公告係數 → ⑥ LCA 軟體資料庫/文獻</text>
      <text x="270" y="172" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="600">⚠ 注意：若引用 5 階段碳標籤數值，須拆解轉換為所需階段</text>

      <path d="M270 191 L270 218" stroke="#0284c7" stroke-width="2" marker-end="url(#arr19)"/>

      <rect x="45" y="222" width="450" height="96" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="270" y="248" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">碳足跡研究報告 (19 項必備 + 5 項須分開描述)</text>
      <text x="270" y="272" text-anchor="middle" fill="#047857" font-size="11">分開描述：① 各主要生命週期階段　② 化石淨排放/移除</text>
      <text x="270" y="294" text-anchor="middle" fill="#047857" font-size="11">③ 生物淨排放/移除　④ dLUC 直接土地利用變更　⑤ 飛機運輸</text>
    </svg>
  `,
  "u5_hbeam": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr20" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="90" y="18" width="360" height="60" rx="10" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <text x="270" y="44" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">靜玲鋼鐵 H 型鋼實務案例 (B2B 搖籃到大門)</text>
      <text x="270" y="64" text-anchor="middle" fill="#e0f2fe" font-size="11">宣告單位：350×350 mm・135 kg/m・7.4 m = 1 公噸 H 型鋼</text>

      <path d="M270 78 L270 106" stroke="#0284c7" stroke-width="2" marker-end="url(#arr20)"/>

      <rect x="35" y="110" width="215" height="92" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="142" y="136" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">階段一：盤查整理與表單</text>
      <text x="142" y="158" text-anchor="middle" fill="#047857" font-size="10.5">主輔料、來料運輸距離與單位轉換</text>
      <text x="142" y="178" text-anchor="middle" fill="#047857" font-size="10.5">台電分攤、廢棄物、化糞池逸散</text>

      <rect x="290" y="110" width="215" height="92" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="397" y="136" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">階段二：係數匹配與平台</text>
      <text x="397" y="158" text-anchor="middle" fill="#0369a1" font-size="10.5">檢核匯入表 G 欄與 J 欄單位一致</text>
      <text x="397" y="178" text-anchor="middle" fill="#0369a1" font-size="10.5">拆解搖籃到墳墓係數 → 上傳分析</text>

      <path d="M250 156 L286 156" stroke="#0284c7" stroke-width="2" marker-end="url(#arr20)"/>
      <path d="M142 202 L142 232 L250 232 L250 246" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr20)"/>
      <path d="M397 202 L397 232 L290 232 L290 246" stroke="#0284c7" stroke-width="2" fill="none" marker-end="url(#arr20)"/>

      <rect x="85" y="250" width="370" height="62" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="276" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">產出：環境部碳足跡資訊網熱點報表</text>
      <text x="270" y="296" text-anchor="middle" fill="#92400e" font-size="10.5">辨識高排碳原料/製程熱點，支持低碳鋼胚採購與節能改善</text>
    </svg>
  `,
  "u5_forms": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#059669"/></marker></defs>
      <rect x="25" y="18" width="235" height="118" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="142" y="44" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">原料階段 (Raw Material)</text>
      <text x="142" y="68" text-anchor="middle" fill="#047857" font-size="10.5">• 主料：電弧爐碳鋼鋼胚</text>
      <text x="142" y="88" text-anchor="middle" fill="#047857" font-size="10.5">• 輔料：自來水、油漆、焊條</text>
      <text x="142" y="108" text-anchor="middle" fill="#047857" font-size="10.5">• 來料運輸：Google Map 距離 × 重量</text>
      <text x="142" y="126" text-anchor="middle" fill="#15803d" font-size="10">佐證：領用單扣減庫存 + 體積轉重量</text>

      <rect x="280" y="18" width="235" height="118" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="397" y="44" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">製造階段 (Manufacturing)</text>
      <text x="397" y="68" text-anchor="middle" fill="#0369a1" font-size="10.5">• 能源：台電按重量/跨月天數分攤</text>
      <text x="397" y="88" text-anchor="middle" fill="#0369a1" font-size="10.5">• 廢棄物：D-0902 焚化與清運</text>
      <text x="397" y="108" text-anchor="middle" fill="#0369a1" font-size="10.5">• 化糞池：249天×35人×8h 計算</text>
      <text x="397" y="126" text-anchor="middle" fill="#0284c7" font-size="10">緊急發電機柴油須轉重量算運輸</text>

      <path d="M142 136 L142 175 L250 175 L250 192" stroke="#059669" stroke-width="2" fill="none" marker-end="url(#arr21)"/>
      <path d="M397 136 L397 175 L290 175 L290 192" stroke="#0284c7" stroke-width="2" fill="none" marker-end="url(#arr21)"/>

      <rect x="75" y="196" width="390" height="58" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="222" text-anchor="middle" fill="#78350f" font-size="12" font-weight="700">質能平衡檢核與科學記號標準化</text>
      <text x="270" y="242" text-anchor="middle" fill="#92400e" font-size="10.5">確認投入產出無遺漏，依宣告單位 1 公噸標準化</text>

      <path d="M270 254 L270 278" stroke="#059669" stroke-width="2" marker-end="url(#arr21)"/>

      <rect x="95" y="282" width="350" height="46" rx="8" fill="#059669" stroke="#047857" stroke-width="2"/>
      <text x="270" y="310" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">匯出《環境部產品碳足跡資訊網匯入表》</text>
    </svg>
  `,
  "u5_platform": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr22" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0284c7"/></marker></defs>
      <rect x="85" y="18" width="370" height="54" rx="8" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="42" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">Step 1：關鍵字與材質檢索技巧</text>
      <text x="270" y="60" text-anchor="middle" fill="#0369a1" font-size="10.5">依 30 種類別或材質名稱查詢 (如：塑膠袋改查 HDPE)</text>

      <path d="M270 72 L270 98" stroke="#0284c7" stroke-width="2" marker-end="url(#arr22)"/>

      <rect x="85" y="102" width="370" height="58" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="270" y="127" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">Step 2：檢視係數揭露表與階段拆解</text>
      <text x="270" y="147" text-anchor="middle" fill="#92400e" font-size="10.5">若為「搖籃到墳墓」係數，須拆解出原料與製造階段數值</text>

      <path d="M270 160 L270 186" stroke="#0284c7" stroke-width="2" marker-end="url(#arr22)"/>

      <rect x="85" y="190" width="370" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="270" y="215" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">Step 3：單位一致性檢查 (G 欄 vs J 欄)</text>
      <text x="270" y="235" text-anchor="middle" fill="#047857" font-size="10.5">確保匯入表「活動數據單位 (G)」與「係數單位 (J)」完全一致</text>

      <path d="M270 248 L270 274" stroke="#0284c7" stroke-width="2" marker-end="url(#arr22)"/>

      <rect x="115" y="278" width="310" height="44" rx="8" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <text x="270" y="305" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="700">Step 4：平台上傳計算與熱點視覺化</text>
    </svg>
  `,
  "dt_arch": `
    <svg viewBox="0 0 540 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr23" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#7c3aed"/></marker></defs>
      <rect x="30" y="20" width="150" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="105" y="47" text-anchor="middle" fill="#065f46" font-size="12" font-weight="700">實體設備層</text>
      <text x="105" y="66" text-anchor="middle" fill="#047857" font-size="10">機電整合丙級第二站</text>
      <text x="105" y="82" text-anchor="middle" fill="#047857" font-size="10">氣壓缸・分揀機構・馬達</text>

      <rect x="195" y="20" width="150" height="72" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="47" text-anchor="middle" fill="#0c4a6e" font-size="12" font-weight="700">PLC &amp; 感測遙測</text>
      <text x="270" y="66" text-anchor="middle" fill="#0369a1" font-size="10">電流錶 (kW)・氣壓流量計</text>
      <text x="270" y="82" text-anchor="middle" fill="#0369a1" font-size="10">光電計數器 (週期產量)</text>

      <rect x="360" y="20" width="150" height="72" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="435" y="47" text-anchor="middle" fill="#4c1d95" font-size="12" font-weight="700">C# VS2026 數位孿生</text>
      <text x="435" y="66" text-anchor="middle" fill="#5b21b6" font-size="10">Modbus/OPC-UA 採集</text>
      <text x="435" y="82" text-anchor="middle" fill="#5b21b6" font-size="10">3D/2D 狀態同步與資料庫</text>

      <path d="M180 56 L193 56" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr23)"/>
      <path d="M345 56 L358 56" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr23)"/>
      <path d="M435 92 L435 128 L270 128 L270 144" stroke="#7c3aed" stroke-width="2" fill="none" marker-end="url(#arr23)"/>

      <rect x="75" y="148" width="390" height="74" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="270" y="174" text-anchor="middle" fill="#78350f" font-size="12.5" font-weight="700">即時碳排計算引擎 (Scope 2 + 氣動能耗)</text>
      <text x="270" y="196" text-anchor="middle" fill="#92400e" font-size="11">即時電力 (kWh) × 台電電力排碳係數 + 空壓機耗氣等效電能</text>
      <text x="270" y="213" text-anchor="middle" fill="#b45309" font-size="10">依工單與週期計數 (Cycle Count) 自動分攤至每件工件</text>

      <path d="M270 222 L270 248" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr23)"/>

      <rect x="95" y="252" width="350" height="68" rx="10" fill="#7c3aed" stroke="#5b21b6" stroke-width="2"/>
      <text x="270" y="280" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">智慧減碳儀表板 &amp; 數位產品護照</text>
      <text x="270" y="302" text-anchor="middle" fill="#ede9fe" font-size="11">輸出單位 CFP、空轉異常告警、自動匯出盤查佐證紀錄</text>
    </svg>
  `,
  "dt_calc": `
    <svg viewBox="0 0 540 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arr24" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#7c3aed"/></marker></defs>
      <rect x="45" y="18" width="450" height="62" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
      <text x="270" y="44" text-anchor="middle" fill="#4c1d95" font-size="12.5" font-weight="700">1. C# 遙測採集迴圈 (Sampling Loop 100ms-1s)</text>
      <text x="270" y="64" text-anchor="middle" fill="#5b21b6" font-size="10.5">讀取 I_power (kW)、Q_air (L/min)、N_cycle (件數)、Status (運轉/待機)</text>

      <path d="M270 80 L270 106" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr24)"/>

      <rect x="45" y="110" width="450" height="68" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <text x="270" y="135" text-anchor="middle" fill="#065f46" font-size="12.5" font-weight="700">2. 即時 Scope 2 與氣動能源積分</text>
      <text x="270" y="156" text-anchor="middle" fill="#047857" font-size="11">E_total = Σ(P_motor × Δt) + Σ(Q_air × k_compressor × Δt)</text>
      <text x="270" y="171" text-anchor="middle" fill="#15803d" font-size="10">CO2e_Scope2 = E_total (kWh) × EF_Taipower (kg CO2e/kWh)</text>

      <path d="M270 178 L270 204" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr24)"/>

      <rect x="45" y="208" width="450" height="58" rx="10" fill="#eff6ff" stroke="#0284c7" stroke-width="2"/>
      <text x="270" y="233" text-anchor="middle" fill="#0c4a6e" font-size="12.5" font-weight="700">3. 單位產品碳足跡 (Unit CFP) 即時分攤</text>
      <text x="270" y="253" text-anchor="middle" fill="#0369a1" font-size="11">Unit_CFP = (CO2e_Scope2 + CO2e_Material) ÷ N_cycle</text>

      <path d="M270 266 L270 284" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr24)"/>

      <rect x="75" y="288" width="390" height="38" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="270" y="312" text-anchor="middle" fill="#78350f" font-size="11.5" font-weight="700">4. 偵測待機漏氣/空轉熱點 → 觸發節能最佳化建議</text>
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
    "subtitle": "串聯組織溫室氣體盤查 (ISO 14064-1)、產品碳足跡 (ISO 14067) 與數位孿生減碳實務",
    "takeaway": "企業面對碳費、CBAM 與供應鏈減碳壓力，須建立「盤查 → 足跡 → 查證 → 數位化即時減碳」閉環。",
    "details": [
      "<strong>Situation (背景)</strong>：全球淨零浪潮（COP29、EU CBAM、IFRS S2）與台灣碳費徵收啟動，碳排數據已成為企業第二張財務報表。",
      "<strong>Complication (衝突)</strong>：企業常混淆組織盤查、產品碳足跡與 CBAM 邊界，且缺乏系統化表單、係數挑選準則與自動化數據採集。",
      "<strong>Question (核心問題)</strong>：如何從零建置符合 ISO 14064-1 與 ISO 14067 之可查證清冊，並以數位工具即時追蹤產線單位碳排？",
      "<strong>Answer (解答)</strong>：透過本 5 日課程「邊源算報查減品」七字訣、LCA 系譜矩陣與 C# VS2026 數位孿生遙測整合，打造可落地的企業淨零能力。"
    ],
    "metaphor": "就像個人理財要先記帳（組織碳盤查）、算出每筆消費成本（產品碳足跡）、請會計師核對帳本（內外部查證），再裝上智慧記帳 App 即時監控開銷（數位孿生）。",
    "industry": "製造業（鋼鐵、電子、汽車零組件）導入雙軌碳管理：廠區年度申報採用 ISO 14064-1，外銷歐盟與品牌客戶採用 ISO 14067 與 CBAM，並以產線數位孿生降低人工作業成本。",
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
    "subtitle": "涵蓋 ISO 14064-1、ISO 14067、ISO 14068-1、EU CBAM 與機電數位孿生（點擊節點可直接跳轉章節）",
    "is_mindmap": true,
    "svg_content": "\n<svg viewBox=\"0 0 1120 620\" width=\"100%\" height=\"100%\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <marker id=\"mm-arrow\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\">\n      <path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#64748b\"/>\n    </marker>\n    <linearGradient id=\"mm-center-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop offset=\"0%\" stop-color=\"#059669\"/>\n      <stop offset=\"100%\" stop-color=\"#0d9488\"/>\n    </linearGradient>\n  </defs>\n  <g id=\"mindmap-container\">\n    <!-- 連線群組 -->\n    <path id=\"link-ch1\" d=\"M 560 310 C 560 220, 560 175, 560 120\" stroke=\"#94a3b8\" stroke-width=\"2.5\" fill=\"none\" stroke-dasharray=\"5,4\"/>\n    <path id=\"link-ch2\" d=\"M 465 290 C 370 250, 310 190, 230 145\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch3\" d=\"M 455 310 C 350 310, 290 310, 210 310\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch4\" d=\"M 465 330 C 370 375, 310 435, 230 480\" stroke=\"#059669\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch5\" d=\"M 655 290 C 750 250, 810 190, 890 145\" stroke=\"#0284c7\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch6\" d=\"M 665 310 C 770 310, 830 310, 910 310\" stroke=\"#0284c7\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-ch7\" d=\"M 655 330 C 750 385, 810 445, 885 490\" stroke=\"#7c3aed\" stroke-width=\"2.5\" fill=\"none\"/>\n    <path id=\"link-cbam\" d=\"M 210 340 C 270 420, 410 515, 480 535\" stroke=\"#d97706\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n    <path id=\"link-14068\" d=\"M 560 355 C 560 425, 560 465, 560 510\" stroke=\"#0d9488\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n\n    <!-- 中心節點 -->\n    <g class=\"ch-node-group\" data-ch=\"1\" data-links=\"link-ch1,link-ch2,link-ch3,link-ch4,link-ch5,link-ch6,link-ch7\" style=\"cursor:pointer;\">\n      <rect x=\"445\" y=\"265\" width=\"230\" height=\"90\" rx=\"16\" fill=\"url(#mm-center-grad)\" stroke=\"#047857\" stroke-width=\"2.5\"/>\n      <text x=\"560\" y=\"302\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"700\">淨零碳規劃管理師</text>\n      <text x=\"560\" y=\"324\" text-anchor=\"middle\" fill=\"#ecfdf5\" font-size=\"12\" font-weight=\"600\">5日課程全域架構圖</text>\n      <text x=\"560\" y=\"343\" text-anchor=\"middle\" fill=\"#a7f3d0\" font-size=\"10.5\">GHG + CFP + Digital Twin</text>\n    </g>\n\n    <!-- 上方：第 1 章 全篇總結 -->\n    <g class=\"ch-node-group\" data-ch=\"1\" data-links=\"link-ch1\" style=\"cursor:pointer;\">\n      <rect x=\"440\" y=\"45\" width=\"240\" height=\"72\" rx=\"12\" class=\"mm-node-box\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2\"/>\n      <text x=\"560\" y=\"74\" text-anchor=\"middle\" fill=\"#065f46\" font-size=\"13.5\" font-weight=\"700\">Ch.1 全篇內容總結</text>\n      <text x=\"560\" y=\"96\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"11\">組織盤查 × 產品足跡 × 數位減碳</text>\n    </g>\n\n    <!-- 左側群：GHG 溫室氣體盤查 3 日 (ISO 14064-1) -->\n    <g class=\"ch-node-group\" data-ch=\"2\" data-links=\"link-ch2\" style=\"cursor:pointer;\">\n      <rect x=\"40\" y=\"95\" width=\"235\" height=\"82\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"157\" y=\"122\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.2 單元一：盤查 Day 1</text>\n      <text x=\"157\" y=\"142\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">ISO 14064-1:2018 條文架構</text>\n      <text x=\"157\" y=\"160\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">邊界設定・基準年・重大間接排放</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"3\" data-links=\"link-ch3,link-cbam\" style=\"cursor:pointer;\">\n      <rect x=\"30\" y=\"268\" width=\"235\" height=\"84\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"147\" y=\"295\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.3 單元二：盤查 Day 2</text>\n      <text x=\"147\" y=\"315\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">類別 1-6 量化・GWP・係數優先序</text>\n      <text x=\"147\" y=\"334\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">固定/移動/冷媒/化糞池・CBAM</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"4\" data-links=\"link-ch4\" style=\"cursor:pointer;\">\n      <rect x=\"40\" y=\"440\" width=\"235\" height=\"82\" rx=\"12\" fill=\"#f0fdf4\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"157\" y=\"467\" text-anchor=\"middle\" fill=\"#14532d\" font-size=\"13\" font-weight=\"700\">Ch.4 單元三：盤查 Day 3</text>\n      <text x=\"157\" y=\"487\" text-anchor=\"middle\" fill=\"#166534\" font-size=\"11\">內部查證技巧・0.5%/3%/5%門檻</text>\n      <text x=\"157\" y=\"505\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"10.5\">程序書(6年)・報告書・碳排金好算</text>\n    </g>\n\n    <!-- 右側群：CFP 產品碳足跡 2 日 (ISO 14067) + 數位孿生 -->\n    <g class=\"ch-node-group\" data-ch=\"5\" data-links=\"link-ch5\" style=\"cursor:pointer;\">\n      <rect x=\"845\" y=\"95\" width=\"240\" height=\"82\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n      <text x=\"965\" y=\"122\" text-anchor=\"middle\" fill=\"#0c4a6e\" font-size=\"13\" font-weight=\"700\">Ch.5 單元四：碳足跡 Day 1</text>\n      <text x=\"965\" y=\"142\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"11\">ISO 14067:2018・PCR・LCA 盤查</text>\n      <text x=\"965\" y=\"160\" text-anchor=\"middle\" fill=\"#0284c7\" font-size=\"10.5\">系譜矩陣 DQR・75%查證・禁止抵換</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"6\" data-links=\"link-ch6\" style=\"cursor:pointer;\">\n      <rect x=\"855\" y=\"268\" width=\"235\" height=\"84\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n      <text x=\"972\" y=\"295\" text-anchor=\"middle\" fill=\"#0c4a6e\" font-size=\"13\" font-weight=\"700\">Ch.6 單元五：碳足跡 Day 2</text>\n      <text x=\"972\" y=\"315\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"11\">靜玲鋼鐵 H 型鋼 (1公噸) 實作</text>\n      <text x=\"972\" y=\"334\" text-anchor=\"middle\" fill=\"#0284c7\" font-size=\"10.5\">匯入表填寫・平台係數拆解檢核</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"7\" data-links=\"link-ch7\" style=\"cursor:pointer;\">\n      <rect x=\"835\" y=\"440\" width=\"250\" height=\"86\" rx=\"12\" fill=\"#f5f3ff\" stroke=\"#7c3aed\" stroke-width=\"2\"/>\n      <text x=\"960\" y=\"467\" text-anchor=\"middle\" fill=\"#4c1d95\" font-size=\"13\" font-weight=\"700\">Ch.7 機電整合丙級二數位孿生</text>\n      <text x=\"960\" y=\"487\" text-anchor=\"middle\" fill=\"#5b21b6\" font-size=\"11\">C# Visual Studio 2026 + PLC 遙測</text>\n      <text x=\"960\" y=\"506\" text-anchor=\"middle\" fill=\"#6d28d9\" font-size=\"10.5\">即時電力/氣壓/週期 → Scope 2 &amp; CFP</text>\n    </g>\n\n    <!-- 下方整合：CBAM 與 ISO 14068-1 -->\n    <g class=\"ch-node-group\" data-ch=\"3\" data-links=\"link-cbam\" style=\"cursor:pointer;\">\n      <rect x=\"360\" y=\"515\" width=\"160\" height=\"62\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n      <text x=\"440\" y=\"541\" text-anchor=\"middle\" fill=\"#78350f\" font-size=\"12\" font-weight=\"700\">EU CBAM 碳含量</text>\n      <text x=\"440\" y=\"560\" text-anchor=\"middle\" fill=\"#92400e\" font-size=\"10.5\">CN代碼・SEEg (Cat.1+2)</text>\n    </g>\n\n    <g class=\"ch-node-group\" data-ch=\"2\" data-links=\"link-14068\" style=\"cursor:pointer;\">\n      <rect x=\"545\" y=\"515\" width=\"175\" height=\"62\" rx=\"10\" fill=\"#f0fdfa\" stroke=\"#0d9488\" stroke-width=\"1.8\"/>\n      <text x=\"632\" y=\"541\" text-anchor=\"middle\" fill=\"#134e4a\" font-size=\"12\" font-weight=\"700\">ISO 14068-1 碳中和</text>\n      <text x=\"632\" y=\"560\" text-anchor=\"middle\" fill=\"#115e59\" font-size=\"10.5\">盤查 → 減量 → 殘餘抵換</text>\n    </g>\n  </g>\n</svg>\n",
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
    "title": "單元五：產品碳足跡 Day 2 實務與數位孿生總結",
    "subtitle": "H 型鋼實務講習演練 ＋ C# VS2026 機電整合丙級二數位孿生應用",
    "takeaway": "從靜玲鋼鐵 1 公噸 H 型鋼手工填表，進一步升級為 C# 數位孿生即時自動化碳排計算。",
    "details": [
      "<strong>H 型鋼宣告單位</strong>：350×350 mm、135 kg/m、7.4 m（1 公噸），採 B2B 搖籃至大門邊界。",
      "<strong>盤查整理表單</strong>：電弧爐鋼胚、輔料與來料運輸（Google Map 距離）；台電重量/天數分攤、D-0902 廢棄物與化糞池分攤。",
      "<strong>平台係數操作</strong>：檢核匯入表 G 欄與 J 欄單位一致，並將搖籃到墳墓係數拆解出原料與製造階段。",
      "<strong>數位孿生專題</strong>：C# (Visual Studio 2026) 串接機電整合丙級第二站 PLC 電力、氣壓流量與週期計數，即時產出 Scope 2 與單位 CFP。"
    ],
    "metaphor": "H 型鋼表單演練是學會「手算會計總帳」，而 C# 數位孿生則是把工廠的每一度電、每一口氣壓變成「即時跳表的電子計程車」，每完成一個工件就立刻算出碳排。",
    "industry": "鋼鐵加工廠與智慧自動化產線結合，透過 C# 工業物聯網平台直接匯出符合環境部匯入表格式的活動數據，消除人工抄表誤差並即時抓出空轉漏氣熱點。",
    "flowchart_id": "dt_arch",
    "layout": "實作表單與數位孿生即時碳排整合架構",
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

// 詳細說明模式 (Detailed Slides - 25 Slides)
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
    "layout": "五大單元與數位孿生整合全景流程圖",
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
    "title": "淨零標準生態系與數位減碳閉環",
    "subtitle": "ISO 14064-1、ISO 14067、ISO 14068-1、CBAM 與數位孿生關聯",
    "takeaway": "先盤查（14064-1 / 14067）、再查證（14064-3）、接著數位即時減碳，最後才以碳權抵換達成 ISO 14068-1 碳中和。",
    "details": [
      "<strong>標準家族互補</strong>：ISO 14064-1（組織）、14064-2（減量專案）、14067（產品足跡）皆須透過 ISO 14064-3 進行查證，並由符合 14065 的機構執行。",
      "<strong>碳中和路徑 (ISO 14068-1:2023)</strong>：強調「減量優先、抵換在後」，不可未減量就直接購買碳權宣稱碳中和。",
      "<strong>碳足跡紅線</strong>：ISO 14067 明確禁止使用碳抵換來扣減產品碳足跡數值，必須真實反映供應鏈與製程排放。",
      "<strong>數位孿生賦能</strong>：透過 C# VS2026 擷取機電產線 PLC 遙測數據，將年度靜態盤查升級為秒級動態監測，精準找出節能與減碳熱點。"
    ],
    "metaphor": "健康管理不能只靠買營養品（碳權抵換），必須先做全身健檢（盤查）、看營養標示（碳足跡）、由醫生複檢（查證），再戴上智慧手錶即時監測心率（數位孿生）。",
    "industry": "高科技園區與精密機械廠導入智慧電錶與氣壓感測器串接 ERP/MES，不僅滿足 ISO 14064-1 查證的可追溯性要求，更能即時降低 10%–15% 待機能耗。",
    "flowchart_id": "exec_summary",
    "layout": "ISO 標準群與數位減碳閉環流程",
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
  },
  {
    "chapter_id": 7,
    "chapter_name": "第 7 章：機電整合數位孿生專題",
    "page_num": "24",
    "title": "機電整合丙級二數位孿生架構 (C# VS2026)",
    "subtitle": "串接 PLC 與感測器遙測（電力 / 氣壓流量 / 週期計數）實現產線碳排可視化",
    "takeaway": "運用 C# (Visual Studio 2026) 建立機電整合丙級第二站數位孿生，將離線盤查升級為即時自動化數據採集。",
    "details": [
      "<strong>應用背景與開發環境</strong>：針對「機電整合丙級第二站」（含氣壓缸推料、分揀機構、直流/步進馬達與光電感測），於 <strong>Visual Studio 2026</strong> 使用 <strong>C# (.NET)</strong> 建置 2D/3D 數位孿生監控平台。",
      "<strong>PLC 與感測器遙測採集</strong>：透過 Modbus TCP / OPC-UA / 序列埠即時讀取 PLC 暫存器與外掛感測器：包含<strong>電流電壓模組 (kW)</strong>、<strong>氣壓流量計 (L/min)</strong> 與<strong>光電計數器 (Cycle Count)</strong>。",
      "<strong>物理與數位狀態同步</strong>：當實體機台執行夾取、推料或分揀動作時，C# 數位孿生同步更新氣壓缸行程、馬達轉速與工單狀態（運轉中 / 待機 / 異常）。",
      "<strong>對接碳盤查痛點</strong>：取代傳統人工抄寫電錶與估計氣壓能耗的方式，自動留存帶時間戳記 (Timestamp) 的一級實測數據，直接滿足 ISO 14064-1 與 ISO 14067 查證可追溯性。"
    ],
    "metaphor": "傳統碳盤查是年底才去翻電費單「看結果」，而 C# 數位孿生就像幫機電設備裝上「運動手錶與行車紀錄器」，每推一次氣壓缸、每轉一圈馬達都即時記下能耗。",
    "industry": "自動化產線與智慧工廠導入此架構後，可將空壓機漏氣、馬達空轉等隱形能源浪費即時視覺化，並自動彙整成符合環境部規範的每日/每批生產活動數據清冊。",
    "flowchart_id": "dt_arch",
    "layout": "C# VS2026 機電整合數位孿生系統架構圖",
    "related_questions": [
      {
        "subj": "middle_115_1_1",
        "id": 36,
        "label": "115年第一次中級 - 第一科 Q36",
        "preview": "未來的「智慧電網（Smart Grid）」與傳統電網相比，具備哪些顯著特徵？（複 選）"
      },
      {
        "subj": "middle_115_2_1",
        "id": 14,
        "label": "115年第二次中級 - 第一科 Q14",
        "preview": "某造紙廠已取得 ISO 50001 能源管理系統認證 2 年，同時受《氣候變遷因應法》 規管（2023 年起納入），…"
      },
      {
        "subj": "middle_115_1_1",
        "id": 24,
        "label": "115年第一次中級 - 第一科 Q24",
        "preview": "企業在推動能源改善行動計畫（Energy Efficiency Measures, EEMs）時，需確保該 計畫可被…"
      }
    ]
  },
  {
    "chapter_id": 7,
    "chapter_name": "第 7 章：機電整合數位孿生專題",
    "page_num": "25",
    "title": "即時 Scope 2 碳排與單位產品 CFP 運算閉環",
    "subtitle": "從電力/氣壓積分到每件工件碳足跡 (Unit CFP) 與節能異常預警",
    "takeaway": "將即時 kWh 與等效氣動能耗乘以台電排碳係數，並除以週期計數 (Cycle Count)，即時產出單位產品碳足跡。",
    "details": [
      "<strong>即時能源積分公式</strong>：C# 背景採集執行緒 (100ms–1s) 累加馬達電能與氣動等效電能：<code>E_total = Σ(P_motor × Δt) + Σ(Q_air × k_comp × Δt)</code>。",
      "<strong>Scope 2 即時計算</strong>：將累計耗電量乘上環境部/台電最新電力排碳係數 <code>EF_grid</code>（例如 0.494 kg CO2e/kWh），即時計算當前工單之 <code>CO2e_Scope2</code>。",
      "<strong>單位產品 CFP 分攤</strong>：結合光電感測器回傳之合格週期數 <code>N_cycle</code> 與原料端鋼材/塑膠件係數，即時計算單件工件碳足跡：<code>Unit_CFP = (CO2e_Scope2 + CO2e_Material) ÷ N_cycle</code>。",
      "<strong>智慧節能閉環</strong>：當 C# 系統偵測「待機狀態下氣壓流量異常偏高（管路漏氣）」或「單件碳排超過基準值」，立即於儀表板發出告警並輸出改善建議。"
    ],
    "metaphor": "就像電動車儀表板即時顯示「每公里消耗幾度電 (Wh/km)」，一旦發現胎壓不足（氣壓管路漏氣）導致能耗飆高，駕駛立刻就會收到提醒並進廠檢修。",
    "industry": "智慧機械與精密零件廠可藉此自動生成每批訂單的「數位碳足跡標籤」，不僅能快速回應歐盟 CBAM 與品牌客戶的一級數據要求，更能透過即時預警降低 8%–15% 氣動系統電力成本。",
    "flowchart_id": "dt_calc",
    "layout": "即時 Scope 2 與單位產品 CFP 運算流程圖",
    "related_questions": [
      {
        "subj": "middle_115_1_1",
        "id": 12,
        "label": "115年第一次中級 - 第一科 Q12",
        "preview": "某企業導入 ISO 50001 能源管理系統後，設立年度能源使用基準為 500 千瓦時 （kWh）。若年度能源消耗量…"
      },
      {
        "subj": "middle_115_1_1",
        "id": 14,
        "label": "115年第一次中級 - 第一科 Q14",
        "preview": "在智慧電網與智慧能源管理中，「需量反應（Demand Response, DR）」的主要目的 為何？"
      },
      {
        "subj": "middle_115_1_1",
        "id": 1,
        "label": "115年第一次中級 - 第一科 Q1",
        "preview": "A 企業擬使用再生能源取代現有 20%的化石燃料用量，其年度能源消耗為 1,000 萬千瓦時（kWh），碳排放係數為…"
      }
    ]
  }
];
