# 田園 / Countryside

Wang Hans（MasaWang）的靜態攝影作品集。版面接近 Behance 編輯式專案頁：紙色底、封面圖、標題與資料列、大圖直欄、圖說、深色燈箱。氣質對齊 [Countryside (August 2)](https://www.behance.net/gallery/254309149/Countryside-(-August-2-)) 那類鄉間序列，**沒有使用 Behance 的 CSS，也沒有使用 Hayashi 的照片**。

線上：<https://masawang.github.io/photography-portfolio/>

**編輯規範：** [`EDITORIAL.md`](EDITORIAL.md)（選片與排序、版面與文字、清晰度與輸出、大圖與細節、更新與驗收）。線上首頁底部「編輯規範」一節有同一份內容。

本地預覽：

```bash
python3 -m http.server 5173
```

然後打開 <http://127.0.0.1:5173>。

## 編輯規範

全文在 [`EDITORIAL.md`](EDITORIAL.md)。替換照片或調整 `manifest.json` 前請先讀該檔。線上作品頁導覽「規範」會跳到同一節。

## 用編輯器換成自己的照片

編輯器在 **`/editor.html`**，不掛在作品首頁，以免打亂公開畫廊。線上也可直接打開：<https://masawang.github.io/photography-portfolio/editor.html>。版面是 Behance 專案那種白頂欄、近全寬畫布、小聲字級；系列標題就在畫布上改，照片是作品頁同一套全寬／雙圖／靠左／靠右。單張的標題、說明、版面與排序疊在圖上的控制列，不是圖下的表單。

1. 打開編輯器（線上網址，或本機伺服器的 <http://127.0.0.1:5173/editor.html>；不要直接雙擊檔案）。
2. 改系列標題、引言；把游標移到照片上（手機則直接看到控制列），改**標題**、**說明**、**版面**。
3. **新增照片**：按鈕或把檔案拖進頁面下方。**更換**、**排序**在該張控制列。
4. 按 **保存**。第一次會請你貼 GitHub 權杖。權杖只存在這台瀏覽器，送到 `api.github.com`，用來把 `manifest.json`（以及有更換的照片）寫進 `main`。GitHub Pages 約半分鐘後更新公開畫廊。
5. 權杖擇一：
   - [Fine-grained](https://github.com/settings/personal-access-tokens/new)：Resource owner 選你的帳號，Repository access 只選 `photography-portfolio`，**Permissions → Contents → Read and write**（預設 No access 會保存失敗）。
   - [Classic token](https://github.com/settings/tokens/new?description=photography-portfolio-editor&scopes=public_repo)：勾 `public_repo`。
   之後可在「設定」改貼或清除。不要把權杖貼到聊天裡。

### 短文與發布前預覽

- 按「新增短文」，輸入內容並選擇要插在哪張照片後方。要把短文放在兩組雙圖之間，選前一組的第二張。短文跟隨所選照片排序，並一起保存到 `manifest.json`。
- 按「發布前預覽」，切換「桌面」與「手機」，檢查目前的照片、版面、圖說和短文。手機視窗以 390 CSS px 為上限。預覽使用未保存的編輯內容，返回編輯後可再修改或按「保存」。

不必下載 ZIP。設定面板裡仍留著下載 manifest、下載 ZIP、寫入本機資料夾，當備份用。

`layout` 決定該張在頁面上的位置：

- `full`：近全寬（Behance 專案那種左右留白、照片幾乎拉滿視窗）
- `pair`：與下一張（或上一張）並排；手機改為直向堆疊。請連續兩張都設成雙圖。
- `left` / `right`：半寬靠左或靠右插入

署名目前是 Wang Hans / MasaWang，可在編輯器的「署名」或 `about.html` 改掉。

## 設計規格

`DESIGN.md` 是本站的設計系統（紙色畫廊、編輯器 chrome）。氣質對齊 Countryside 那類編輯式直欄，並吸收 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 裡偏攝影的 Airbnb／Apple／SpaceX／Pinterest 原則：**沒有複製那些品牌或 Behance 的 CSS**。改畫面請先讀該檔，再用 `css/site.css` 的 `:root` token。

## 開源樣式來源

版面節奏改寫自 MIT 授權的攝影作品集模板，授權全文見 `THIRD_PARTY.md`：

| 專案 | 授權 | 用了什麼 |
| --- | --- | --- |
| [Mara Ellis portfolio template](https://github.com/nicolascadet-ops/portfolio-template) | MIT | 專案頁 12 欄標題、wide/left/right 圖版、編號圖說、對話框燈箱 |
| [Halvorsen / Novpix photography](https://github.com/Novpix/free-html-templates) | MIT | 作者／張數／年份資料列 |
| [Through The Lens](https://github.com/Vojislav77/gallery-website) | MIT | 鍵盤燈箱、計數、焦點回到原圖 |
| [120 Shots CMS](https://github.com/paskals/120shots-website) | MIT | 編輯器白頂欄、直欄圖版畫布、拖曳把手 |
| [Viewer.js](https://github.com/fengyuanchen/viewerjs) | MIT | 圖上半透明控制列與圖說（絕對定位；沒用圓鈕圖示） |
| [imagehover.css](https://github.com/ciar4n/imagehover.css) | MIT | 桌面游標移上去才顯示圖上控制列（沒用彩色遮罩或 3D 效果） |
