---
version: alpha
name: countryside-editorial
description: >
  紙色畫廊、照片先於介面。氣質對齊 Behance 編輯式專案頁（Countryside / August 2 那類鄉間序列），
  並吸收 awesome-design-md 裡偏攝影的原則：Airbnb 把視覺重量交給照片與留白、Apple 讓 UI 退到博物館牆後、
  SpaceX 用全幅影像當唯一裝飾、Pinterest 要求 chrome 讓開照片。本檔是這座靜態作品集的原創規格，
  不是那些品牌的 CSS，也不是 Behance 或 Hayashi 原作的複製品。
colors:
  paper: "#f3f0ea"
  ink: "#1c1b19"
  body: "#3a3834"
  muted: "#8b857c"
  soft: "#6b665e"
  dim: "#9a948c"
  line: "#d8d2c8"
  void: "#0c0c0b"
  void-ink: "#eceae6"
  void-muted: "#c9c4bc"
  chrome: "#ffffff"
  chrome-ink: "#191919"
  chrome-quiet: "#6f6f6f"
  chrome-line: "#ececec"
  chrome-rule: "#f2f2f2"
  plate: "#e7e2d8"
  overlay-ink: "#f4f4f4"
  on-ink: "#f3f0ea"
typography:
  series-zh:
    fontFamily: '"Noto Serif TC", "Songti TC", "STSong", serif'
    fontSize: 86px
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: 0.28em
  series-en:
    fontFamily: '"Cormorant Garamond", "Noto Serif TC", serif'
    fontSize: 23px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0.28em
  series-month:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.18em
  lead:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 20.5px
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: -0.01em
  body:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 16.5px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0
  about-body:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 16.3px
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: 0
  meta:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 14.7px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 13.4px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  mark:
    fontFamily: '"Cormorant Garamond", "Noto Serif TC", serif'
    fontSize: 13.1px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.22em
  nav:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 14.7px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.01em
  colophon-name:
    fontFamily: '"Cormorant Garamond", "Noto Serif TC", serif'
    fontSize: 24.8px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0
  footer-cap:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 11.5px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.16em
  overlay-index:
    fontFamily: '"Cormorant Garamond", "Noto Serif TC", serif'
    fontSize: 13.1px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.16em
  overlay-action:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 11.5px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.04em
  button-quiet:
    fontFamily: '"Schibsted Grotesk", "Noto Sans TC", sans-serif'
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.02em
rounded:
  none: 0px
spacing:
  xxs: 4px
  xs: 8px
  sm: 11px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 45px
  gutter: 80px
  module: 46px
  pair: 18px
  section: 90px
components:
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  site-header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  mark:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.mark}"
    rounded: "{rounded.none}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  nav-link-current:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  hero-title:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.series-zh}"
    rounded: "{rounded.none}"
  hero-en:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.series-en}"
    rounded: "{rounded.none}"
  hero-month:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.series-month}"
    rounded: "{rounded.none}"
  hero-rule:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.none}"
  project-meta:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.none}"
  lead:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "{rounded.none}"
  plate:
    backgroundColor: "{colors.plate}"
    rounded: "{rounded.none}"
    padding: 0px
  caption:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  colophon:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.colophon-name}"
    rounded: "{rounded.none}"
  site-footer:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.footer-cap}"
    rounded: "{rounded.none}"
  about:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    typography: "{typography.about-body}"
    rounded: "{rounded.none}"
  editorial:
    backgroundColor: "transparent"
    textColor: "{colors.body}"
    typography: "{typography.about-body}"
    rounded: "{rounded.none}"
  lightbox:
    backgroundColor: "{colors.void}"
    textColor: "{colors.void-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  lightbox-nav:
    backgroundColor: "transparent"
    textColor: "{colors.void-ink}"
    rounded: "{rounded.none}"
  editor-chrome:
    backgroundColor: "{colors.chrome}"
    textColor: "{colors.chrome-ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
  editor-toolbar:
    backgroundColor: "{colors.chrome}"
    textColor: "{colors.chrome-quiet}"
    typography: "{typography.button-quiet}"
    rounded: "{rounded.none}"
  editor-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  editor-overlay-bar:
    backgroundColor: "{colors.void}"
    textColor: "{colors.overlay-ink}"
    typography: "{typography.overlay-action}"
    rounded: "{rounded.none}"
  editor-overlay-cap:
    backgroundColor: "{colors.void}"
    textColor: "{colors.overlay-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  editor-drop:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
  editor-save:
    backgroundColor: "{colors.chrome}"
    textColor: "{colors.chrome-quiet}"
    typography: "{typography.caption}"
    rounded: "{rounded.none}"
---

# 田園／Countryside — DESIGN.md

這份規格給之後改這個靜態作品集的代理人讀。實作落在 `css/site.css` 的 `:root` 與 `css/editor.css`。改畫面時用 token，不要再寫死色碼。

## 1. 視覺主題與氣質

紙色底、近黑字、沒有卡片、沒有陰影、沒有圓角。照片幾乎拉滿視窗，介面小聲。序列是編輯式直欄：全寬、雙圖、靠左、靠右插入，像攝影書而不是商品格。

從四份偏攝影的公開規格裡只借**原則**，不借它們的專有 CSS、字型或品牌色：

| 來源 | 借什麼 | 不借什麼 |
| --- | --- | --- |
| [Airbnb](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/airbnb/DESIGN.md) | 視覺重量交給照片與留白；標題字重克制；近黑不是純黑 | Rausch 紅、圓角卡片、膠囊搜尋列、Cereal／Circular |
| [Apple](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/apple/DESIGN.md) | UI 退到牆後；全幅圖版；沒有裝飾漸層；陰影不給 chrome | Action Blue、膠囊按鈕、18px 卡片圓角、SF Pro |
| [SpaceX](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/spacex/DESIGN.md) | 全幅影像當唯一裝飾；燈箱用近黑虛空；小標大寫字距 | D-DIN、80px 全大寫主標、描邊膠囊 CTA、純黑行銷頁 |
| [Pinterest](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/pinterest/DESIGN.md) | chrome 讓開照片；圖版內部 0 padding，照片就是圖版 | 品牌紅、16px 圓角、masonry、Pin Sans |

既有氣質對齊 Behance [Countryside (August 2)](https://www.behance.net/gallery/254309149/Countryside-(-August-2-)) 那類鄉間序列：**沒有使用 Behance 的 CSS，也沒有使用 Hayashi 的照片**。開源版面節奏見 `THIRD_PARTY.md`。

**特徵**

- 單一畫布 `{colors.paper}`；互動色就是 `{colors.ink}`，沒有第二品牌色。
- 圖版直角、貼齊欄寬；留白在模組之間，不在照片四周加框。
- 標題用宋體中文 + 英文大寫字距；字重 400／500，不用 700 去搶照片。
- 燈箱與編輯器圖上控制列共用 `{colors.void}`，像把照片拿到暗房，不是第二套品牌。
- 編輯器白頂欄是工具 chrome；畫布仍是紙色，與公開作品頁同一套圖版。

## 2. 色彩與角色

實作變數在 `:root`。以下 hex 是唯一準則。

### 畫布

- **紙色** `{colors.paper}` — `#f3f0ea`：作品頁、關於頁、編輯器畫布。不是純白。
- **圖版底** `{colors.plate}` — `#e7e2d8`：照片載入前的紙色深一階，避免破白閃爍。
- **Chrome** `{colors.chrome}` — `#ffffff`：只給編輯器黏頂工具列。公開畫廊的頂欄仍是半透明紙色。

### 文字

- **墨** `{colors.ink}` — `#1c1b19`：標題、正文、當前導覽、焦點框。近黑，不是 `#000`。
- **長文** `{colors.body}` — `#3a3834`：關於頁段落。墨色在長文會太硬。
- **靜音** `{colors.muted}` — `#8b857c`：導覽未選、圖說、月份、頁尾。
- **軟** `{colors.soft}` — `#6b665e`：次要標籤。
- **淡** `{colors.dim}` — `#9a948c`：圖說編號。
- **反白紙** `{colors.on-ink}` — `#f3f0ea`：跳過連結、選取反相。

### 線

- **髮絲** `{colors.line}` — `#d8d2c8`：資料列底線、頁尾頂線、編輯器焦點底線未啟用時的預設。
- **Chrome 線** `{colors.chrome-line}` — `#ececec`：白頂欄底邊。
- **Chrome 細線** `{colors.chrome-rule}` — `#f2f2f2`：工具列與品牌列之間。

### 虛空（燈箱／圖上控制列）

- **虛空** `{colors.void}` — `#0c0c0b`：燈箱底、backdrop、圖上控制列的半透明來源。
- **虛空字** `{colors.void-ink}` — `#eceae6`：燈箱按鈕與圖說。
- **虛空靜音** `{colors.void-muted}` — `#c9c4bc`：燈箱計數。
- **疊字** `{colors.overlay-ink}` — `#f4f4f4`：編輯器圖上控制列。

編輯器 chrome 專用：`{colors.chrome-ink}` `#191919`、`{colors.chrome-quiet}` `#6f6f6f`。白底上比畫廊墨色略冷，讓工具列讀成「工具」而不是作品頁。

沒有品牌紅、沒有 Action Blue、沒有裝飾漸層色票。照片自己帶色；黑白鄉間圖在紙色上成立。

## 3. 字型規則

三個開源家族，SIL OFL，見 `THIRD_PARTY.md`：

- **介面** `{typography.body}`：Schibsted Grotesk + Noto Sans TC。
- **中文標題** `{typography.series-zh}`：Noto Serif TC（宋體）。
- **英文展示** `{typography.series-en}`：Cormorant Garamond。

不要改成 Inter、SF Pro、Pin Sans、Cereal、D-DIN。那些是別人的聲音。

### 層級

實作多用 `clamp()`。下表是桌面錨點，手機由 clamp 與 800px 斷點收斂。

| Token | 大小 | 字重 | 行高 | 字距 | 用途 |
| --- | --- | --- | --- | --- | --- |
| `{typography.series-zh}` | clamp 2.6–5.4rem | 500 | 0.98 | 0.28em | 系列中文標題「田園」 |
| `{typography.series-en}` | clamp 1.05–1.45rem | 400 | 1.2 | 0.28em 大寫 | Countryside |
| `{typography.series-month}` | 0.78rem | 400 | 1.4 | 0.18em 大寫 | August |
| `{typography.lead}` | clamp 1.05–1.28rem | 400 | 1.45 | -0.01em | 引言 |
| `{typography.body}` | 1.03125rem | 400 | 1.65 | 0 | 預設正文 |
| `{typography.about-body}` | 1.02rem | 400 | 1.85 | 0 | 關於頁 |
| `{typography.meta}` | 0.92rem | 400 | 1.5 | 0 | 作者／張數／年份 |
| `{typography.caption}` | 0.84rem | 400 | 1.5 | 0 | 圖說 |
| `{typography.mark}` | 0.82rem | 500 | 1 | 0.22em 大寫 | Wang Hans |
| `{typography.nav}` | 0.92rem | 400 | 1 | 0.01em | 作品／規範／關於 |
| `{typography.colophon-name}` | 1.55rem | 400 | 1.2 | 0 | 頁尾署名 |
| `{typography.footer-cap}` | 0.72rem | 400 | 1 | 0.16em 大寫 | Photography／年份 |
| `{typography.overlay-index}` | 0.82rem | 400 | 1 | 0.16em | 圖上編號 |
| `{typography.overlay-action}` | 0.72rem | 400 | 1 | 0.04em | 上移／下移／更換 |
| `{typography.button-quiet}` | 0.78rem | 500 | 1 | 0.02em | 編輯器工具列 |

### 原則

- 字重停在 400／500。標題不靠 700 取勝；照片才是標題。
- 中文系列名用寬字距，讀成書名而不是 Banner。
- 英文系列名與月份全大寫，但字級小於中文標題。
- 圖說編號用等寬數字（`font-variant-numeric: tabular-nums`）+ `{colors.dim}`。
- 編輯器畫布上的標題欄位必須沿用作品頁同一套 `{typography.series-zh}`／`{typography.series-en}`，不能另外做後台表單字級。

## 4. 元件

圓角一律 `{rounded.none}`。按鈕是文字，不是膠囊。

### 導覽

**`skip-link`** — 墨底紙字，焦點時才進畫面。

**`site-header`** — 黏頂。公開頁：半透明 `{colors.paper}`（約 92%），捲動後底邊換成 `{colors.line}`。編輯器頁隱藏這條，改用 **`editor-chrome`**。

**`mark`** — 左側署名，Cormorant 大寫字距。

**`nav-link`**／**`nav-link-current`** — 未選 `{colors.muted}`，當前與 hover 用 `{colors.ink}`。沒有底線塊、沒有藥丸。

### 系列頭

**`hero-title`**／**`hero-en`**／**`hero-month`** — 12 欄網格，三者都佔滿欄。其下 **`hero-rule`** 是 1px × 約 2.6rem 的 `{colors.line}`。

**`project-meta`** — 左欄作者／張數／年份；每列底邊髮絲線。標籤 `{colors.muted}`，值 `{colors.ink}`。

**`lead`** — 右欄引言，最多約 34rem。

### 圖版

**`plate`** — `padding: 0`。照片 `width: 100%`，無圓角、無陰影、無內距。版面由 class 決定：

- 全寬：欄寬 100%
- `{component}` 雙圖：兩欄，間距 `{spacing.pair}`，底對齊
- 靠左／靠右：寬 50%；靠右 `margin-left: auto`

點圖用無樣式 `<button class="plate-open">`，游標 `zoom-in`。焦點框 2px `{colors.ink}`，offset 3px。

**`caption`** — 圖下 0.7rem；編號 + 標題。編輯器不在圖下重複這塊，改 overlay。

### 頁尾與關於

**`colophon`** — 頂線 `{colors.line}`。姓名展示字、handle 靜音、註記靜音。

**`site-footer`** — 兩端大寫小字。

**`about`** — 最大寬 38rem；標題同系列宋體字距；段落 `{colors.body}`，`.quiet` 用 `{colors.muted}`。

**`editorial`** — 作品頁畫廊之後，髮絲頂線。最大寬 38rem；主標同關於頁宋體字距；小標 `{colors.muted}`；段落 `{colors.body}`。正文是 `EDITORIAL.md`。導覽「規範」跳到這一節，不要把編輯器入口放進來。

### 燈箱

**`lightbox`** — `<dialog>`，底 `{colors.void}`，不透明。照片 contain，不裁切。

**`lightbox-nav`** — 桌面左右固定；手機改底列，避免擋住計數。無圓鈕、無毛玻璃。

### 編輯器

**`editor-chrome`** — 白黏頂，髮絲底邊。左：署名 + 系列名；右：導覽。

**`editor-toolbar`** — 第二列小聲動作（新增／保存／設定／還原）。主動作是「保存」，用 `{colors.chrome-ink}`，其餘 `{colors.chrome-quiet}`。

**`editor-save`** — 設定列，白底、髮絲頂線，不是卡片。第一次保存時展開，貼 GitHub 權杖（Fine-grained Contents 讀寫，或 classic `public_repo`）；ZIP／manifest 只當備份。

**`editor-field`** — 透明底、無邊框；焦點時底邊 `{colors.ink}`。placeholder `{colors.line}`。

**`editor-overlay-bar`**／**`editor-overlay-cap`** — 絕對定位在照片上。桌面（`hover: hover` 且 `pointer: fine`）預設透明，游標或焦點進入才顯示。手機永遠顯示，改實色細帶 `color-mix(in srgb, var(--void) 62%, transparent)`，不要用厚漸層蓋住風景。

**`editor-drop`** — 上下髮絲線；拖入時紙色上疊一層極淡墨（約 3%）。

## 5. 版面原則

### 間距

- 基礎約 8px，細步 4px。
- **欄距** `{spacing.gutter}`：`clamp(1.25rem, 3.2vw, 5rem)` — 照片靠近視窗，左右仍是紙，不是貼邊 App。
- **模組距** `{spacing.module}`：`clamp(1.75rem, 3.6vw, 2.85rem)` — 接近編輯式專案，不是攝影書那種 5rem 疏排，也不是貼圖牆。
- **雙圖距** `{spacing.pair}`：1.15rem。手機改與模組距相同並改直向堆疊。
- `.wrap` 寬度 `calc(100% - var(--gutter) * 2)`，**沒有 max-width 卡片欄**。

### 網格

- 系列頭：12 欄。資料列約 1–5 欄，引言 6–13 欄。
- 800px 以下資料列與引言改滿欄。
- 圖版序列由 `manifest.json` 的 `layout` 驅動：`full`／`pair`／`left`／`right`。連續兩張 `pair` 才並排。

### 留白哲學

留白在**照片與照片之間**，以及標題區。照片本身不留內距、不加框。這是 Pinterest「照片就是卡片」與 Apple「牆消失、作品留下」的交集，用在直欄而不是 masonry。

## 6. 深度與陰影

| 層 | 處理 | 用途 |
| --- | --- | --- |
| 平 | 無陰影、無邊框 | 預設。幾乎整站 |
| 髮絲 | 1px `{colors.line}` | 資料列、頁尾、捲動後頂欄、投放區 |
| 虛空 | 滿版 `{colors.void}` | 燈箱。深度來自暗房，不是 drop-shadow |
| 圖上帶 | `color-mix` 自 `{colors.void}` | 編輯器控制列。半透明，讓照片仍在 |

**禁止**卡片陰影、按鈕陰影、文字陰影、毛玻璃 `backdrop-filter`、裝飾 CSS 漸層（控制列那兩條功能性 fade／實色帶除外）。Apple 那一條產品投影也不用：這裡的「產品」是照片，已經佔滿圖版。

## 7. 要做／不要做

### 要做

- 改色、改字、改間距時只動 `:root` token 或本檔；元件用 `var(--paper)` 這類變數。
- 讓 UI 讓開照片：全寬圖、直角、無框。
- 標題字重 500、正文 400。
- 燈箱與 overlay 共用 `{colors.void}`。
- 編輯器畫布沿用作品頁 gutter／module／pair 與 12 欄標題。
- 維持繁體中文介面（`lang="zh-Hant"`）。
- 新元件先問：能否用現有圖版 + 髮絲線 + 紙色解決？

### 不要做

- 不要複製 Airbnb／Apple／SpaceX／Pinterest／Behance 的 CSS 或專有字型。
- 不要下載或重製 Hayashi 的照片。
- 不要圓角、膠囊按鈕、masonry、卡片格、品牌紅或 Action Blue。
- 不要給 chrome 加陰影或漸層背景。
- 不要把編輯器整頁改白；白的只有頂欄。
- 不要在公開作品頁露出編輯器入口（避免打亂畫廊）。
- 不要用 700 字重或超大 Banner 去壓過照片。

## 8. 響應

| 名稱 | 寬度 | 變化 |
| --- | --- | --- |
| 手機 | ≤ 800px | gutter 1.15rem；雙圖改直向；靠左／靠右改滿寬；燈箱左右鍵改底列；編輯器 overlay 改永遠顯示的實色細帶；系列名在頂欄隱藏 |
| 中 | 801–860px | 引言與資料列改滿欄；其餘仍桌面圖版 |
| 桌面 | > 860px | 12 欄標題、雙圖並排、燈箱側鍵、overlay 靠 hover／焦點 |

### 觸控

- 燈箱鍵與編輯器手機動作列至少約 44×44px（`--touch`）。
- 桌面工具列可較矮，因為是精密指標。
- `overscroll-behavior` 避免橫滑被當成瀏覽器返回。

### 圖片

- 前兩張 `loading="eager"`，其餘 `lazy`。
- 燈箱 `object-fit: contain`，不裁切。
- 編輯器預覽與作品頁同一套 layout class。

## 9. 代理人速查

```
--paper    #f3f0ea
--ink      #1c1b19
--body     #3a3834
--muted    #8b857c
--line     #d8d2c8
--void     #0c0c0b
--chrome   #ffffff
--radius   0
```

字：Noto Serif TC（中文標題）／Cormorant Garamond（英文展示）／Schibsted Grotesk（介面）。

版面：`full`｜`pair`｜`left`｜`right`。欄距 `--gutter`，模組距 `--module-gap`。

提示範例：

- 「依 DESIGN.md 加一張靠右插入圖，不要新卡片。」
- 「編輯器新動作放進白頂欄第二列，用 `--chrome-quiet`，不要做成紅膠囊。」
- 「燈箱底必須是 `--void`，不要半透明磨砂。」

改完後對桌面 1440 與手機 390 走一遍：作品頁、關於、燈箱 01→02、編輯器 hover／手機細帶。

## 來源與界線

- 格式：[Google Stitch DESIGN.md](https://stitch.withgoogle.com/docs/design-md/overview/)；技能／彙編：[infometa awesome-design-md](https://github.com/VoltAgent/awesome-design-md)（MIT 彙編；其中品牌 token 是公開頁面的詮釋，**不是授權我們重製那些網站**）。
- 氣質參考：Behance Countryside 編輯節奏 + 上表四份攝影向原則。
- 程式改寫自 MIT 攝影模板，授權全文在 `THIRD_PARTY.md`。
- 本檔與 `css/site.css`、`css/editor.css` 的 token 必須同步；先改本檔再改 CSS。
- 選片、輸出解析度、燈箱細看與 GitHub Pages 驗收見 `EDITORIAL.md`。
