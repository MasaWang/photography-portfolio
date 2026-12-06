# 田園 / Countryside

Wang Hans（MasaWang）的靜態攝影作品集。版面接近一本安靜的攝影書：紙色底、大圖直欄、大量留白。

本地預覽：

```bash
python3 -m http.server 5173
```

然後打開 <http://127.0.0.1:5173>。

## 換成自己的照片

把 `photos/01.jpg` 到 `photos/12.jpg` 換成自己的作品，檔名保持不變。若要改說明文字，編輯 `manifest.json` 裡對應的 `alt`。

`layout` 決定該張在頁面上的位置：

- `full`：全寬
- `pair`：與下一張（或上一張）並排；手機改為直向堆疊
- `left` / `right`：半寬靠左或靠右插入

署名目前是 Wang Hans / MasaWang，之後可在 `index.html`、`about.html` 改掉。
