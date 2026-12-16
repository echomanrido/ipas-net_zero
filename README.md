# 🌱 iPAS 淨零碳規劃管理師｜互動式考古題與官方學習指引研習系統

👉 **線上網站連結**：[https://echomanrido.github.io/ipas-net_zero/](https://echomanrido.github.io/ipas-net_zero/)

專為經濟部 **iPAS 淨零碳規劃管理師（初級 & 中級能力鑑定）** 打造的純靜態互動式學習與刷題網站。完整整合 115 年度官方公告歷屆試題、官方學習指引四冊完整導讀、115.02 官方勘誤表重點、SVG 視覺化流程圖，以及互動式台灣碳費與盤查公式試算器。

> [!IMPORTANT]
> ### 🌟 相關延伸學習系統（精選推薦）
>
> | 系統名稱 | 線上直達連結 |
> | :--- | :--- |
> | 🤖 **智慧機電 AI 實務控制課程（Node-RED & C#）** | 👉 **[https://wugu-mechatronics-ai.web.app](https://wugu-mechatronics-ai.web.app)** |
> | 👑 **iPAS AI 應用規劃師考古題系統** | 👉 **[https://echomanrido.github.io/ipas-ai-mid-exam/index.html](https://echomanrido.github.io/ipas-ai-mid-exam/index.html)** |
> | 📝 **iPAS AI 學習筆記精華** | 👉 **[https://ipas-ai-note-7913.web.app](https://ipas-ai-note-7913.web.app)** |

---

## ✨ 核心功能亮點

1. **500 題官方公告歷屆試題全收錄（\index.html\）**
   * **中級能力鑑定（4 科・200 題）**：115 年第一次／第二次「第一科：節能減碳技術實務」、「第二科：碳管理制度實務」，完整支援**單選題、中級多選題互動勾選**與**第 39～50 題情境題組共用說明區塊**。
   * **初級能力鑑定（6 科・300 題）**：115 年第一次／第二次／第三次「第一科：淨零碳規劃管理基礎概論（L11）」、「第二科：淨零碳盤查規範與程序概要（L12）」。
   * **雙模式切換 & 進度記憶**：支援「測驗模式」與「背題模式」一鍵切換、錯題篩選、關鍵字檢索、深色／淺色主題切換，以及 \localStorage\ 自動儲存作答紀錄。

2. **官方學習指引完整內容導讀與 SVG 流程圖（\ull_guide_reader.html\）**
   * 完整收錄初級（114 版 2 冊）與中級（115.02 版 2 冊）共 **4 冊 35 個章節完整教學導讀**與 **346 題官方隨堂演練**。
   * 內建 **18 張專屬 SVG 流程圖與架構比較圖**（涵蓋每冊頂部總流程圖及 BAU 基準線、80/20 熱區、ISO 50001 PDCA、碳費決策樹、TNFD LEAP、ISO 14064-1 / 14067 / 14068-1 等章節圖解）。

3. **一頁式官方指引精華與勘誤特輯速記卡（\study_guide_notes.html\）**
   * 提煉 **30 張核心考點與勘誤特輯速記卡**（包含 \CCGTs\ 縮寫修正、鈉離子電池能量密度特性、自然碳匯展延型計入期最長 40 年修正、金管會 IFRS 永續揭露時程等）。
   * 支援多維篩選膠囊、掌握進度追蹤，並可直接點擊「🎯 有考古題」預覽歷屆真題與一鍵跳轉練習。

4. **碳費與碳盤查計算公式寶典（\ormula_notes.html\）**
   * 彙整 **8 大必考計算公式**與雙層架構 SVG 圖解。
   * 內建**互動式台灣碳費與減量額度扣抵試算器**，可即時演練非高碳洩漏／高碳洩漏事業、一般費率（300 元）與自主減量優惠費率（100 / 50 元），以及國內自願減量（1:1.2）、先期減量（1:0.3）、國外減量額度（5% 上限）之扣抵計算。

5. **淨零碳核心知識百科（\wiki_data.js\）**
   * 整理 11 大核心標準與法規專題（ISO 14064-1、ISO 14067、ISO 14068-1、氣候變遷因應法、UNFCCC / COP / CBAM、SBTi / RE100、IFRS / GRI / TCFD / TNFD、內部碳定價、ISO 50001 / ESCO、再生能源與 CPPA / T-REC、Scope 3 供應鏈），支援與考古題雙向跳轉。

## 📁 專案檔案結構

\\	ext
ipas-net_zero/
├── index.html               # 主應用程式（首頁總覽、500題測驗/背題系統、淨零碳百科）
├── styles.css               # 全站響應式樣式表（支援深色/淺色主題、複選與題組排版）
├── questions_data.js        # 10 科共 500 題官方試題結構化資料庫
├── wiki_data.js             # 11 大核心考點知識百科與官方勘誤重點
├── full_guide_reader.html   # 官方學習指引 4 冊 35 章節完整內容精讀本
├── full_guide_data.js       # 4 冊 35 章節完整內文與 346 題官方隨堂演練資料
├── guide_diagrams.js        # 18 張官方指引總流程圖與章節專屬 SVG 視覺圖解
├── study_guide_notes.html   # 一頁式官方學習指引考點速記與勘誤特輯專頁
├── study_guide_data.js      # 30 張核心考點速記卡與歷屆真題關聯資料
├── formula_notes.html       # 碳費與盤查計算公式寶典（含雙層 SVG 圖解與互動式試算器）
└── README.md                # 專案說明文件
\
## 🚀 本機執行與部署方式

1. **線上直接瀏覽**：[https://echomanrido.github.io/ipas-net_zero/](https://echomanrido.github.io/ipas-net_zero/)
2. **本機直接預覽**：雙擊開啟 \index.html\，或使用 VS Code \Live Server\ 啟動。
3. **GitHub Pages 部署**：將本儲存庫推送至 GitHub 後，於 \Settings → Pages\ 設定從 \main\ 分支根目錄發布即可。

## 🔗 相關延伸學習系統

> [!TIP]
> 歡迎搭配以下系列學習系統一起複習與實作：

| 系統 | 連結 |
| :--- | :--- |
| 🤖 **智慧機電 AI 實務控制課程（Node-RED & C#）** | **[https://wugu-mechatronics-ai.web.app](https://wugu-mechatronics-ai.web.app)** |
| 👑 **iPAS AI 應用規劃師考古題系統** | **[https://echomanrido.github.io/ipas-ai-mid-exam/index.html](https://echomanrido.github.io/ipas-ai-mid-exam/index.html)** |
| 📝 **iPAS AI 學習筆記精華** | **[https://ipas-ai-note-7913.web.app](https://ipas-ai-note-7913.web.app)** |
