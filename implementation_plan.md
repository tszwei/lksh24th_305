# 實作計畫書：林口高中 24 屆 305 形象官網（Phase 2 Implementation Plan）

> **依據文件**：[PRD.md](file:///Users/shu/Documents/GitHub/lksh24th_305/PRD.md)  
> **目前階段**：Planning Mode（僅規劃架構與規格，**尚未建立任何 HTML / CSS / JS 程式碼**）  
> **技術棧限制**：純標準 HTML5 ＋ 原生 CSS3（`:root`、Flexbox、Grid）＋ 原生 Vanilla JS（嚴禁任何框架、建置工具與 `package.json`）

---

## 1. 專案多頁檔案目錄結構樹

嚴格遵循 `PRD.md` §5.1 與 §5.2 根目錄扁平化設計，確保跨頁面跳轉與資源載入在 `file://` 本地端及 GitHub Pages 子路徑下皆零斷鏈：

```text
lksh24th_305/
├── .gitattributes              # 現有 Git 設定檔（保留不動）
├── PRD.md                      # Phase 1 產品需求規格書（已定稿）
├── index.html                  # 首頁（形象門面與導流樞紐）
├── team.html                   # 專業團隊（導師與核心幹部／校友代表）
├── services.html               # 服務項目（305 青春回憶資料庫策展）
├── contact.html                # 聯絡方式（聯絡窗口與純前端驗證表單）
├── style.css                   # 全站共用外部樣式表（:root 變數、Flexbox/Grid、RWD）
├── script.js                   # 全站共用外部原生 JavaScript
└── img/                        # 網站專屬圖片素材目錄（全站圖片統一存放）
    ├── hero-campus-film.png
    ├── team-mentor.png
    ├── team-member-01.png
    ├── team-member-02.png
    ├── team-member-03.png
    ├── team-member-04.png
    ├── team-member-05.png
    ├── team-member-06.png
    ├── archive-timeline.png
    ├── archive-events.png
    ├── archive-quotes.png
    └── archive-media.png
```

### 目錄與檔案禁令檢查（Guardrails Verification）
- ❌ **無 `package.json`、`package-lock.json`、`node_modules/`**
- ❌ **無 `vite.config.*`、`webpack.config.*`、`tailwind.config.*` 等任何建置或設定檔**
- ❌ **無 `.vue`、`.jsx`、`.tsx`、`.ts`、`.scss` 檔案**
- ✅ 所有資源引入一律採用同層相對路徑：`./style.css`、`./script.js`、`./img/<filename>`。

---

## 2. 全站色彩計畫、`style.css` `:root` 變數與 RWD 斷點規劃

### 2.1 核心色彩計畫與 WCAG 對比護欄
全站視覺以**「溫暖懷舊膠片風」**為核心，僅由 PRD 鎖定的 3 個核心 HEX 色票衍生層次：

| 色彩角色 | HEX 色碼 | 使用場景 | 對比度與使用限制 |
| :--- | :--- | :--- | :--- |
| **主色（林口松林深綠）** | `#1B4332` | Header／Footer 底色、主標題與正文文字、深色 CTA Banner 底色 | 與 `#FFFCEC` 搭配對比極高，為全站閱讀基準色 |
| **輔色（奶黃色）** | `#FFFCEC` | 全站頁面底色（`body`）、卡片基底、深綠背景上的反白文字 | 避免在其上使用純白或淺橘細小文字 |
| **強調色（磚紅陶土橘）** | `#E07A5F` | 主要 CTA 按鈕、專業領域 Badge、時間軸節點、Hover 重點邊框 | **嚴禁用於 `< 16px` 細小內文**；按鈕底色建議配深綠 `#1B4332` 或粗體高對比字 |

### 2.2 `style.css` `:root` CSS 變數規劃
將在 `style.css` 頂部集中定義以下 Design Tokens，確保全站四頁視覺高度一致：

- **色彩變數（Color Tokens）**：
  - `--color-primary: #1B4332;`
  - `--color-secondary: #FFFCEC;`
  - `--color-accent: #E07A5F;`
  - 衍生透明／邊框輔助變數（由三色 `rgba` 衍生，不引入不相干色相）：
    - `--color-surface-card`（偏暖微亮卡片襯底，如 `#FFFFFF` 疊加微暖邊框或 `#FFFDF5`）
    - `--color-border: rgba(27, 67, 50, 0.16);`
    - `--color-shadow: rgba(27, 67, 50, 0.08);`
    - `--color-accent-soft: rgba(224, 122, 95, 0.14);`（用於標籤底襯）
- **字型與文字階層變數（Typography Tokens）**：
  - `--font-sans`：繁體中文優先系統無襯線字型堆疊（`system-ui, -apple-system, "PingFang TC", "Microsoft JhengHei", sans-serif`）
  - `--font-serif`：懷舊編輯標題襯線字型堆疊（`"Noto Serif TC", "Songti TC", "PMingLiU", serif`，供金句／主標點綴）
  - 字級階層：`--text-h1`、`--text-h2`、`--text-h3`、`--text-body`（`1rem` / `16px` 以上）、`--text-sm`
- **版面與膠片質感變數（Layout & Film Tokens）**：
  - `--container-max: 1120px;`
  - `--space-section: 4.5rem;`、`--space-card: 1.5rem;`、`--gap-grid: 1.5rem;`
  - `--radius-card: 12px;`、`--radius-btn: 8px;`、`--radius-pill: 999px;`
  - `--shadow-film: 0 6px 20px rgba(27, 67, 50, 0.08);`
  - `--transition-base: 0.25s ease;`

### 2.3 RWD 媒體查詢斷點規劃
依循 PRD §5.4 規範，採 **Desktop-First 佈局 ＋ 手機版強制單欄斷點**：

| 斷點區間 | 媒體查詢語法 | 排版行為與元件調整 |
| :--- | :--- | :--- |
| **桌機版（預設）** | `> 768px`（含寬螢幕容器置中 `max-width: 1120px`） | • Header 水平 Flex 排開 4 個導覽連結，漢堡按鈕隱藏<br>• Hero 與導師介紹採雙欄（`1.1fr 0.9fr` 或 `1fr 1fr`）<br>• 亮點區 4 欄 Grid、團隊代表卡 3 欄 Grid、服務策展卡 2×2 Grid、聯絡表單雙欄輸入列<br>• Footer 水平多欄佈局 |
| **手機版（強制單欄斷點）** | `@media (max-width: 768px)` | • **強制單欄**：所有 CSS Grid 容器統一覆寫為 `grid-template-columns: 1fr`<br>• 所有雙欄 Flexbox 容器切換為 `flex-direction: column`<br>• 顯示漢堡按鈕（`.nav-toggle`），導覽列預設收合，展開後為直向全寬下拉選單<br>• 表單欄位改為單欄直向堆疊，按鈕擴展為全寬好點擊（`width: 100%`）<br>• 嚴格防溢位：設定 `box-sizing: border-box`、圖片 `max-width: 100%`，確保零水平捲軸 |

---

## 3. 四分頁區塊拆解、跨頁導航架構與 `script.js` 規劃

### 3.1 跨頁導航（Navbar）與共用頁尾架構
全四頁（`index.html`、`team.html`、`services.html`、`contact.html`）共用完全一致的語意結構與同層相對路徑：

- **`<header class="site-header">`**
  - 內部包裹 `<div class="container nav-container">`
  - 左側品牌識別：`<a class="brand-logo" href="./index.html">林口高中 24 屆 305</a>`
  - 手機版切換按鈕：`<button class="nav-toggle" type="button" aria-label="切換導覽選單" aria-expanded="false" aria-controls="primary-nav">`
  - `<nav id="primary-nav" class="site-nav" aria-label="主導覽列">`
    - `<a href="./index.html">首頁</a>`
    - `<a href="./team.html">專業團隊</a>`
    - `<a href="./services.html">服務項目</a>`
    - `<a href="./contact.html">聯絡方式</a>`
- **`<footer class="site-footer">`**
  - 班級名稱與紀念標語（「林口高中第 24 屆 305 班 — 青春有期，記憶無期限」）
  - 四頁快速導覽連結（同層 `./` 相對路徑）
  - 版權宣告（`© 2026 LKSH 24th Class 305`）

---

### 3.2 各頁面 `<main>` 與 `<section>` 階層拆解

#### Page 1：`index.html`（首頁）
```text
<main>
  ├── <section class="hero">                     # 1. Hero 首屏主視覺（<h1> 班級主標語 + 雙 CTA + hero-campus-film.png 膠片相框）
  ├── <section class="highlights">               # 2. 班級關鍵亮點區（4 張指標卡 Grid：第 24 屆 / 305 班 / 高中三年 / 跨領域校友）
  ├── <section class="preview-team">             # 3. 團隊靈魂人物精選（<h2> + 導師與 2 位幹部縮影 <article> 卡 + 前往 ./team.html 按鈕）
  ├── <section class="preview-archive">          # 4. 青春回憶資料庫預覽（<h2> + 四大策展分類摘要 + 前往 ./services.html 按鈕）
  └── <section class="cta-banner">               # 5. 校友聯繫導流橫幅（#1B4332 深綠底 + #FFFCEC 字 + 前往 ./contact.html 按鈕）
```

#### Page 2：`team.html`（專業團隊）
```text
<main>
  ├── <section class="page-header">              # 1. 頁面標頭（<h1> 專業團隊｜305 班級靈魂舵手 + 導讀文案）
  ├── <section class="mentor-spotlight">         # 2. 精神領袖專區（<h2> + 導師雙欄特色大卡：team-mentor.png + 帶班理念與班級寄語）
  ├── <section class="team-roster">              # 3. 核心幹部與校友代表陣容（<h2> + 6 張 <article class="team-card"> 3 欄 Grid）
  │     └── 每張卡片固定結構：膠片框頭像 → 姓名/代號 + 高中職務 → 專業領域 Badge → 代表金句
  └── <section class="cta-banner">               # 4. 名錄更新導流區（邀請同學前往 ./contact.html 更新專業近況）
```

#### Page 3：`services.html`（服務項目 — 305 青春回憶資料庫）
```text
<main>
  ├── <section class="page-header">              # 1. 頁面標頭（<h1> 服務項目｜305 青春回憶資料庫 + 策展說明）
  ├── <section class="archive-catalog">          # 2. 四大策展資料庫項目（<h2> + 2x2 Grid 4 張 <article class="service-card">）
  │     ├── 項目 01：高中三年大事記檢索（archive-timeline.png）
  │     ├── 項目 02：重大活動主題檔案（archive-events.png）
  │     ├── 項目 03：班級經典語錄庫（archive-quotes.png）
  │     └── 項目 04：膠片相簿與影音索引（archive-media.png）
  ├── <section class="milestone-timeline">       # 3. 高中三年里程碑時間軸（<h2> + 高一/高二/高三 3 階段 <article> 與 <time> 標籤）
  └── <section class="cta-banner">               # 4. 回憶投稿與補檔邀請（導流至 ./contact.html）
```

#### Page 4：`contact.html`（聯絡方式）
```text
<main>
  ├── <section class="page-header">              # 1. 頁面標頭（<h1> 聯絡方式｜與 305 保持連線 + 聯繫說明）
  ├── <section class="contact-section">          # 2. 雙欄聯絡核心區（左：聯絡資訊卡群組；右：校友留言與投稿表單）
  │     ├── <div class="contact-info">           # 班級信箱佔位、校友社群說明、資料更新與回覆說明
  │     └── <form id="contact-form">             # 姓名*(required)、座號/身份、Email*(type="email")、主旨類型<select>、訊息*<textarea> + 送出按鈕 + 模擬成功提示區
  └── <section class="contact-note">             # 3. 純靜態前端展示與隱私提醒說明
```

---

### 3.3 外部共用 `script.js` 互動與選單開合規劃
全站僅載入一支原生 JavaScript（`<script src="./script.js" defer></script>`），於 `DOMContentLoaded` 統一初始化 3 大模組：

1. **手機版導覽列選單開合控制（全四頁共用）**：
   - 選取 `.nav-toggle` 與 `#primary-nav`。
   - 點擊漢堡按鈕時切換 `#primary-nav` 的 `.is-open` 類別，並同步切換按鈕的 `aria-expanded`（`"true"` / `"false"`）。
   - 增強可用性：點擊選單內任一連結後自動收合選單；按下 `Escape` 鍵時關閉選單；視窗縮放超過 `768px` 時自動重置 `.is-open` 與 `aria-expanded="false"`，避免殘留狀態。
2. **當前頁面 Active 導覽狀態自動判定（全四頁共用）**：
   - 讀取 `window.location.pathname`，取得檔名（若結尾為 `/` 或空字串則視為 `index.html`）。
   - 遍歷 `#primary-nav a`，比對 `href` 檔名，自動加入 `.active` 類別與 `aria-current="page"`。
3. **`contact.html` 表單前端驗證與模擬送出回饋（防呆判斷）**：
   - 先檢查 `document.getElementById('contact-form')` 是否存在，確保在其他 3 頁執行時不拋出錯誤。
   - 監聽 `submit` 事件並呼叫 `event.preventDefault()`。
   - 驗證姓名非空、Email 格式符合正則檢查、訊息內容非空；若失敗則在對應欄位錯誤提示節點顯示明確訊息並聚焦第一個錯誤欄位；若全數通過則隱藏錯誤、顯示模擬送出成功訊息區塊（`role="status"`）並呼叫 `form.reset()`。

---

## 4. 專屬圖片素材清單（`img/`）

所有圖片採**溫暖懷舊 35mm 膠片攝影／編輯插畫質感**，色調統一融入林口松林深綠（`#1B4332`）、暖奶黃（`#FFFCEC`）與陶土橘（`#E07A5F`）氛圍：

| 序號 | 檔案名稱（路徑） | 使用頁面與位置 | 畫面描述（Visual Brief） | 建議長寬比 |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `img/hero-campus-film.png` | `index.html` Hero 主視覺 | 台灣高中校園走廊與松樹剪影的 35mm 溫暖晨光膠片攝影感畫面，陽光斜射在課桌椅與黑板一角，呈現懷舊柔和顆粒感與林口台地清晨氣息 | `4:3` |
| 2 | `img/team-mentor.png` | `team.html` 導師專區 & `index.html` 精選 | 親切沉穩的高中導師暖色膠片半身像插畫／肖像，背景為柔和深綠黑板與溫暖教室光線，傳達智慧與同窗守望感 | `1:1` |
| 3 | `img/team-member-01.png` | `team.html`（班長）& `index.html` 精選 | 溫暖復古膠片風格人物肖像（角色：班長／專案管理代表），戴眼鏡微微笑容、背景為暖米白與松綠幾何書房感 | `1:1` |
| 4 | `img/team-member-02.png` | `team.html`（副班長）& `index.html` 精選 | 溫暖復古膠片風格人物肖像（角色：副班長／產品營運代表），自信俐落氣質、陶土橘領巾或筆記本點綴 | `1:1` |
| 5 | `img/team-member-03.png` | `team.html`（學藝股長） | 溫暖復古膠片風格人物肖像（角色：學藝股長／視覺設計代表），手持素描本與畫筆，溫潤書卷膠片光影 | `1:1` |
| 6 | `img/team-member-04.png` | `team.html`（康樂股長） | 溫暖復古膠片風格人物肖像（角色：康樂股長／品牌行銷代表），開朗活潑神情、手持底片相機或活動海報元素 | `1:1` |
| 7 | `img/team-member-05.png` | `team.html`（總務股長） | 溫暖復古膠片風格人物肖像（角色：總務股長／財務分析代表），沉著細心氣質、暖黃紙張與帳冊咖啡杯點綴 | `1:1` |
| 8 | `img/team-member-06.png` | `team.html`（資訊股長） | 溫暖復古膠片風格人物肖像（角色：資訊股長／軟體工程代表），穿深綠針織衫、簡潔現代工作室暖光背景 | `1:1` |
| 9 | `img/archive-timeline.png` | `services.html` 項目 01 | 俯拍視角的 35mm 底片長條、手寫高中週記本、黃銅書籤與鋼筆平鋪於奶黃色紙面上，溫暖柔和自然光 | `4:3` |
| 10 | `img/archive-events.png` | `services.html` 項目 02 | 台灣高中園遊會彩旗、運動會接力棒與畢業旅行車票剪影拼貼，呈現溫暖復古底片印樣（Contact Sheet）質感 | `4:3` |
| 11 | `img/archive-quotes.png` | `services.html` 項目 03 | 經典深綠色教室黑板特寫，粉筆板書痕跡與板擦微塵在午後金黃斜陽中發亮，富有課堂記憶溫度 | `4:3` |
| 12 | `img/archive-media.png` | `services.html` 項目 04 | 復古 35mm 底片相機靜置於木質課桌上，身旁散落數張拍立得風格相片背面與標籤貼紙，暖色懷舊光影 | `4:3` |

---

## 5. 待確認規格細節與提問（Open Questions）

在核准進入 Phase 2 實作前，針對 `PRD.md` 中仍留有彈性空間的 5 個細節提出確認，以避免後續編碼重工：

1. **團隊卡片數量與人物名稱格式**：
   - `PRD.md` 載明核心幹部「4–8 張人物卡片」且姓名可採代號／佔位符。請問本次實作是否鎖定 **6 張幹部／校友卡**（搭配 1 張導師大卡），並使用「具名示範代號（如：陳班長／專案經理、林學藝／UI 設計師）」或完整虛構姓名？
2. **中文字型載入策略（離線 vs. Google Fonts）**：
   - `PRD.md` §6 要求「零第三方 CDN 依賴」。請問 `style.css` 應嚴格遵守**純系統字型堆疊**（完全零外部連線），還是允許在 `<head>` 引入 Google Fonts（如 `Noto Sans TC` / `Noto Serif TC`）以加強雜誌膠片排版質感？
3. **`img/` 素材產出方式**：
   - 上述第 4 節列出的 **12 張 `img/*.png` 專屬素材**，是否需要我在收到「Proceed」後直接呼叫圖片生成工具實際產出至 `img/` 資料夾（需確認是否採插畫／物件為主，避免真實人臉困擾），還是先留空路徑並以 CSS 色塊／SVG 佔位？
4. **班級真實資料或佔位數據**：
   - `index.html` 的亮點數據（例如：第 24 屆的入學／畢業年份、班級總人數）與 `contact.html` 的信箱／社群名稱，請問是否有指定的真實文字要填入，或先採用合理的展示佔位符（Placeholder）？
5. **平板寬度（769px–1024px）Grid 欄位**：
   - `PRD.md` §5.4 鎖定「唯一強制單欄斷點 `@media (max-width: 768px)`」。在 769px–1024px 的平板螢幕上，3 欄團隊卡是否要維持 3 欄，還是允許增加一個 `@media (max-width: 1024px)` 微調為 2 欄以提升平板閱讀舒適度？
