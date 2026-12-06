# 田園 / Countryside

Wang Hans（MasaWang）的靜態攝影作品集。版面接近 Behance 編輯式專案頁：紙色底、封面圖、標題與資料列、大圖直欄、圖說、深色燈箱。氣質對齊 [Countryside (August 2)](https://www.behance.net/gallery/254309149/Countryside-(-August-2-)) 那類鄉間序列，**沒有使用 Behance 的 CSS，也沒有使用 Hayashi 的照片**。

線上：<https://masawang.github.io/photography-portfolio/>

本地預覽：

```bash
python3 -m http.server 5173
```

然後打開 <http://127.0.0.1:5173>。

## 用編輯器換成自己的照片

編輯器在 **`/editor.html`**，不掛在作品首頁，以免打亂公開畫廊。版面是 Behance 專案那種白頂欄、近全寬畫布、小聲字級；系列標題就在畫布上改，照片是作品頁同一套全寬／雙圖／靠左／靠右。單張的標題、說明、版面與排序疊在圖上的控制列，不是圖下的表單。

1. 用上面的本機伺服器開啟 <http://127.0.0.1:5173/editor.html>（不要直接雙擊檔案，瀏覽器會擋 `manifest.json`）。
2. 改系列標題、引言；把游標移到照片上（手機則直接看到控制列），改**標題**、**說明**、**版面**。
3. **新增照片**：按鈕或把檔案拖進頁面下方。
4. **更換照片**：該張控制列的「更換」。
5. **排序**：拖控制列左側標記，或用上移／下移。
6. 匯出（擇一）：
   - **下載 ZIP**：得到 `countryside-export.zip`，解壓後覆蓋專案根目錄的 `manifest.json` 與 `photos/`。
   - **下載 manifest**：只改標題、說明、版面或順序、而且沒有換圖時，覆蓋 `manifest.json` 即可。
   - **寫入本機資料夾**（Chrome / Edge）：選這個網站的根目錄（裡面要有 `index.html`），直接寫入檔案。
7. 回到 <http://127.0.0.1:5173> 確認作品頁。再 `git` 提交並推送，GitHub Pages 才會更新公開畫廊。

編輯器只在你的瀏覽器裡改稿，**不會**自動改線上檔案。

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
