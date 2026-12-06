# 田園 / Countryside

Wang Hans（MasaWang）的靜態攝影作品集。版面接近 Behance 編輯式專案頁：紙色底、封面圖、標題與資料列、大圖直欄、圖說、深色燈箱。氣質對齊 [Countryside (August 2)](https://www.behance.net/gallery/254309149/Countryside-(-August-2-)) 那類鄉間序列，**沒有使用 Behance 的 CSS，也沒有使用 Hayashi 的照片**。

本地預覽：

```bash
python3 -m http.server 5173
```

然後打開 <http://127.0.0.1:5173>。

## 換成自己的照片

把 `photos/01.jpg` 到 `photos/12.jpg` 換成自己的作品，檔名保持不變。若要改說明文字，編輯 `manifest.json` 裡對應的 `alt`（或 `title`）。

`layout` 決定該張在頁面上的位置：

- `full`：近全寬（Behance 專案那種左右留白、照片幾乎拉滿視窗）
- `pair`：與下一張（或上一張）並排；手機改為直向堆疊
- `left` / `right`：半寬靠左或靠右插入

署名目前是 Wang Hans / MasaWang，之後可在 `index.html`、`about.html` 改掉。

## 開源樣式來源

版面節奏改寫自 MIT 授權的攝影作品集模板，授權全文見 `THIRD_PARTY.md`：

| 專案 | 授權 | 用了什麼 |
| --- | --- | --- |
| [Mara Ellis portfolio template](https://github.com/nicolascadet-ops/portfolio-template) | MIT | 專案頁 12 欄標題、wide/left/right 圖版、編號圖說、對話框燈箱 |
| [Halvorsen / Novpix photography](https://github.com/Novpix/free-html-templates) | MIT | 作者／張數／年份資料列 |
| [Through The Lens](https://github.com/Vojislav77/gallery-website) | MIT | 鍵盤燈箱、計數、焦點回到原圖 |
