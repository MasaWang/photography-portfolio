(function () {
  const listEl = document.getElementById("ed-list");
  const statusEl = document.getElementById("ed-status");
  const addInput = document.getElementById("add-files");
  const replaceInput = document.getElementById("replace-file");
  const dropEl = document.getElementById("ed-drop");
  const writeBtn = document.querySelector("[data-write]");

  const fieldTitle = document.getElementById("field-title");
  const fieldTitleEn = document.getElementById("field-title-en");
  const fieldMonth = document.getElementById("field-month");
  const fieldPhotographer = document.getElementById("field-photographer");
  const fieldLead = document.getElementById("field-lead");

  const LAYOUTS = [
    { value: "full", label: "全寬" },
    { value: "pair", label: "雙圖" },
    { value: "left", label: "靠左" },
    { value: "right", label: "靠右" },
  ];

  let original = null;
  let photos = [];
  let nextId = 1;
  let replaceId = null;
  let dragId = null;
  let statusTimer = null;

  const pad = (n) => String(n).padStart(2, "0");

  function setStatus(message) {
    statusEl.textContent = message || "";
    clearTimeout(statusTimer);
    if (message) {
      statusTimer = setTimeout(() => {
        if (statusEl.textContent === message) statusEl.textContent = "";
      }, 8000);
    }
  }

  function uid() {
    return String(nextId++);
  }

  function seriesFromData(data) {
    fieldTitle.value = data.title || "";
    fieldTitleEn.value = data.titleEn || "";
    fieldMonth.value = data.month || "";
    fieldPhotographer.value = data.photographer || "";
    fieldLead.value = data.lead || "";
    syncChrome();
  }

  function syncChrome() {
    const titleEl = document.getElementById("ed-chrome-title");
    if (titleEl) titleEl.textContent = fieldTitle.value.trim() || "未命名";
    const countEl = document.getElementById("ed-count");
    if (countEl) countEl.textContent = String(photos.length);
  }

  function photoFromData(item) {
    return {
      id: uid(),
      src: item.src,
      title: item.title || "",
      alt: item.alt || "",
      layout: item.layout || "full",
      file: null,
      preview: item.src,
      dirty: false,
    };
  }

  function loadFromData(data) {
    photos.forEach((photo) => {
      if (photo.file && photo.preview && photo.preview.startsWith("blob:")) {
        URL.revokeObjectURL(photo.preview);
      }
    });
    nextId = 1;
    original = data;
    seriesFromData(data);
    photos = (data.photos || []).map(photoFromData);
    render();
  }

  function nextSrc() {
    let max = 0;
    photos.forEach((photo) => {
      const match = /(?:^|\/)(\d+)\.(?:jpe?g|png|webp)$/i.exec(photo.src || "");
      if (match) max = Math.max(max, parseInt(match[1], 10));
    });
    return "photos/" + pad(max + 1) + ".jpg";
  }

  function buildManifest() {
    return {
      title: fieldTitle.value.trim(),
      titleEn: fieldTitleEn.value.trim(),
      month: fieldMonth.value.trim(),
      lead: fieldLead.value.trim(),
      photographer: fieldPhotographer.value.trim(),
      photos: photos.map((photo) => {
        const item = {
          src: photo.src,
          alt: photo.alt.trim() || photo.title.trim(),
          layout: photo.layout || "full",
        };
        if (photo.title.trim()) item.title = photo.title.trim();
        return item;
      }),
    };
  }

  function manifestText() {
    return JSON.stringify(buildManifest(), null, 2) + "\n";
  }

  function render() {
    listEl.replaceChildren();
    syncChrome();
    let pairWrap = null;
    photos.forEach((photo, index) => {
      const article = rowEl(photo, index);
      if (photo.layout === "pair") {
        if (!pairWrap) {
          pairWrap = document.createElement("div");
          pairWrap.className = "ed-pair";
          listEl.appendChild(pairWrap);
        }
        pairWrap.appendChild(article);
        if (pairWrap.childElementCount === 2) pairWrap = null;
        return;
      }
      pairWrap = null;
      const mod = document.createElement("div");
      mod.className = "ed-mod ed-mod-" + (photo.layout || "full");
      mod.appendChild(article);
      listEl.appendChild(mod);
    });
  }

  function rowEl(photo, index) {
    const article = document.createElement("article");
    article.className = "ed-item";
    article.dataset.id = photo.id;

    const shot = document.createElement("div");
    shot.className = "ed-shot";

    const img = document.createElement("img");
    img.src = photo.preview;
    img.alt = photo.alt || photo.title || "";
    img.draggable = false;
    shot.appendChild(img);

    const bar = document.createElement("div");
    bar.className = "ed-bar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "照片 " + pad(index + 1));

    const start = document.createElement("div");
    start.className = "ed-bar-start";

    const handle = document.createElement("span");
    handle.className = "ed-handle";
    handle.draggable = true;
    handle.setAttribute("role", "button");
    handle.setAttribute("aria-label", "拖曳排序");
    handle.tabIndex = 0;
    handle.textContent = "⋮⋮";
    handle.addEventListener("dragstart", (event) => onDragStart(event, photo.id));
    handle.addEventListener("dragend", onDragEnd);

    const indexEl = document.createElement("span");
    indexEl.className = "ed-index";
    indexEl.textContent = pad(index + 1);

    start.appendChild(handle);
    start.appendChild(indexEl);
    if (photo.dirty) {
      const badge = document.createElement("span");
      badge.className = "ed-badge";
      badge.textContent = "已更換";
      start.appendChild(badge);
    }
    start.appendChild(layoutSelect(photo));

    const end = document.createElement("div");
    end.className = "ed-bar-end";
    end.appendChild(actionsEl(photo, index));

    bar.appendChild(start);
    bar.appendChild(end);

    const cap = document.createElement("div");
    cap.className = "ed-cap";
    cap.appendChild(
      overlayField("標題", photo.title, "標題", (value) => {
        photo.title = value;
      })
    );
    cap.appendChild(
      overlayField("說明", photo.alt, "說明", (value) => {
        photo.alt = value;
      })
    );

    shot.appendChild(bar);
    shot.appendChild(cap);
    article.appendChild(shot);

    article.addEventListener("dragover", (event) => onDragOver(event, photo.id));
    article.addEventListener("drop", (event) => onDrop(event, photo.id));

    return article;
  }

  function overlayField(labelText, value, placeholder, onChange) {
    const label = document.createElement("label");
    const sr = document.createElement("span");
    sr.className = "ed-sr";
    sr.textContent = labelText;
    const input = document.createElement("input");
    input.type = "text";
    input.value = value;
    input.placeholder = placeholder;
    input.autocomplete = "off";
    input.addEventListener("input", () => onChange(input.value));
    label.appendChild(sr);
    label.appendChild(input);
    return label;
  }

  function layoutSelect(photo) {
    const label = document.createElement("label");
    label.className = "ed-layout";
    const sr = document.createElement("span");
    sr.className = "ed-sr";
    sr.textContent = "版面";
    const select = document.createElement("select");
    LAYOUTS.forEach((option) => {
      const el = document.createElement("option");
      el.value = option.value;
      el.textContent = option.label;
      if (option.value === photo.layout) el.selected = true;
      select.appendChild(el);
    });
    select.addEventListener("change", () => {
      photo.layout = select.value;
      render();
    });
    label.appendChild(sr);
    label.appendChild(select);
    return label;
  }

  function actionsEl(photo, index) {
    const row = document.createElement("div");
    row.className = "ed-actions";

    const move = (delta) => {
      const from = photos.findIndex((item) => item.id === photo.id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= photos.length) return;
      const [item] = photos.splice(from, 1);
      photos.splice(to, 0, item);
      render();
    };

    row.appendChild(textButton("上移", () => move(-1), index === 0));
    row.appendChild(textButton("下移", () => move(1), index === photos.length - 1));
    row.appendChild(textButton("更換", () => {
      replaceId = photo.id;
      replaceInput.click();
    }));
    row.appendChild(
      textButton("刪除", () => {
        if (!window.confirm("刪除這張照片？")) return;
        photos = photos.filter((item) => item.id !== photo.id);
        if (photo.file && photo.preview.startsWith("blob:")) URL.revokeObjectURL(photo.preview);
        render();
      })
    );
    return row;
  }

  function textButton(label, onClick, disabled) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.disabled = !!disabled;
    button.addEventListener("click", onClick);
    return button;
  }

  function onDragStart(event, id) {
    dragId = id;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
    const row = listEl.querySelector('[data-id="' + id + '"]');
    if (row) row.classList.add("is-dragging");
  }

  function onDragEnd() {
    dragId = null;
    listEl.querySelectorAll(".is-dragging").forEach((el) => el.classList.remove("is-dragging"));
  }

  function onDragOver(event, id) {
    if (!dragId || dragId === id) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }

  function onDrop(event, id) {
    event.preventDefault();
    if (!dragId || dragId === id) return;
    const from = photos.findIndex((item) => item.id === dragId);
    const to = photos.findIndex((item) => item.id === id);
    if (from < 0 || to < 0) return;
    const [item] = photos.splice(from, 1);
    photos.splice(to, 0, item);
    dragId = null;
    render();
  }

  async function addFiles(fileList) {
    const files = Array.from(fileList || []).filter((file) => file.type.startsWith("image/"));
    if (!files.length) {
      setStatus("請選擇圖片檔。");
      return;
    }
    files.forEach((file) => {
      photos.push({
        id: uid(),
        src: nextSrc(),
        title: "",
        alt: "",
        layout: "full",
        file: file,
        preview: URL.createObjectURL(file),
        dirty: true,
      });
    });
    render();
    setStatus("已新增 " + files.length + " 張。記得下載 ZIP 或寫入資料夾。");
  }

  async function replaceWith(file) {
    if (!file || !replaceId) return;
    const photo = photos.find((item) => item.id === replaceId);
    replaceId = null;
    if (!photo) return;
    if (photo.file && photo.preview.startsWith("blob:")) URL.revokeObjectURL(photo.preview);
    photo.file = file;
    photo.preview = URL.createObjectURL(file);
    photo.dirty = true;
    if (!/\.jpe?g$/i.test(photo.src)) photo.src = photo.src.replace(/\.[^.]+$/, ".jpg");
    render();
    setStatus("已更換照片。匯出時會寫入 " + photo.src + "。");
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function isJpeg(blob) {
    if (blob.type === "image/jpeg") return true;
    const bytes = new Uint8Array(await blob.slice(0, 3).arrayBuffer());
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  async function toJpegBlob(blob) {
    if (await isJpeg(blob)) return blob;
    const url = URL.createObjectURL(blob);
    try {
      const bitmap = await createImageBitmap(blob);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(bitmap, 0, 0);
      bitmap.close();
      const out = await new Promise((resolve, reject) => {
        canvas.toBlob((result) => (result ? resolve(result) : reject(new Error("convert"))), "image/jpeg", 0.92);
      });
      return out;
    } catch (err) {
      const img = await loadImage(url);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return new Promise((resolve, reject) => {
        canvas.toBlob((result) => (result ? resolve(result) : reject(err)), "image/jpeg", 0.92);
      });
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("無法讀取圖片"));
      img.src = url;
    });
  }

  async function photoBlob(photo) {
    if (photo.file) return toJpegBlob(photo.file);
    const res = await fetch(photo.src);
    if (!res.ok) throw new Error("讀取失敗：" + photo.src);
    return toJpegBlob(await res.blob());
  }

  async function collectFiles() {
    const files = [{ name: "manifest.json", bytes: utf8Bytes(manifestText()) }];
    for (const photo of photos) {
      const blob = await photoBlob(photo);
      files.push({ name: photo.src, bytes: new Uint8Array(await blob.arrayBuffer()) });
    }
    return files;
  }

  async function downloadZip() {
    setStatus("正在打包…");
    try {
      const files = await collectFiles();
      const blob = zipStore(files);
      downloadBlob(blob, "countryside-export.zip");
      setStatus("已下載 countryside-export.zip。解壓後覆蓋網站根目錄的 manifest.json 與 photos/。");
    } catch (err) {
      setStatus("打包失敗：" + (err.message || err));
    }
  }

  function downloadManifest() {
    const blob = new Blob([manifestText()], { type: "application/json" });
    downloadBlob(blob, "manifest.json");
    const dirty = photos.some((photo) => photo.dirty);
    setStatus(
      dirty
        ? "已下載 manifest.json。有更換或新增的照片，請再用「下載 ZIP」或「寫入本機資料夾」。"
        : "已下載 manifest.json。若只改標題、說明、版面或順序，覆蓋這個檔即可。"
    );
  }

  async function writeToFolder() {
    if (!window.showDirectoryPicker) {
      setStatus("這個瀏覽器不支援寫入資料夾，請改用下載 ZIP。");
      return;
    }
    try {
      const dir = await window.showDirectoryPicker({ mode: "readwrite" });
      const probe = await dir.getFileHandle("index.html").catch(() => null);
      if (!probe) {
        setStatus("請選擇網站根目錄（裡面要有 index.html）。");
        return;
      }
      setStatus("正在寫入…");
      await writeFile(dir, "manifest.json", utf8Bytes(manifestText()));
      const photosDir = await dir.getDirectoryHandle("photos", { create: true });
      for (const photo of photos) {
        const blob = await photoBlob(photo);
        const name = photo.src.replace(/^photos\//, "");
        await writeFile(photosDir, name, new Uint8Array(await blob.arrayBuffer()));
      }
      setStatus("已寫入本機資料夾。重新整理作品頁即可預覽，再 git 提交並推送。");
    } catch (err) {
      if (err && err.name === "AbortError") {
        setStatus("已取消。");
        return;
      }
      setStatus("寫入失敗：" + (err.message || err));
    }
  }

  async function writeFile(dir, name, bytes) {
    const handle = await dir.getFileHandle(name, { create: true });
    const writable = await handle.createWritable();
    await writable.write(bytes);
    await writable.close();
  }

  function utf8Bytes(text) {
    return new TextEncoder().encode(text);
  }

  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[i] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function dosTime() {
    const d = new Date();
    const time =
      ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | (Math.floor(d.getSeconds() / 2) & 31);
    const date =
      (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
    return { time, date };
  }

  function zipStore(files) {
    const { time, date } = dosTime();
    const locals = [];
    const centrals = [];
    let offset = 0;

    files.forEach((file) => {
      const nameBytes = utf8Bytes(file.name);
      const data = file.bytes;
      const crc = crc32(data);
      const local = new Uint8Array(30 + nameBytes.length + data.length);
      const view = new DataView(local.buffer);
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, 20, true);
      view.setUint16(6, 0x0800, true);
      view.setUint16(8, 0, true);
      view.setUint16(10, time, true);
      view.setUint16(12, date, true);
      view.setUint32(14, crc, true);
      view.setUint32(18, data.length, true);
      view.setUint32(22, data.length, true);
      view.setUint16(26, nameBytes.length, true);
      view.setUint16(28, 0, true);
      local.set(nameBytes, 30);
      local.set(data, 30 + nameBytes.length);
      locals.push(local);

      const central = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(central.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, time, true);
      cv.setUint16(14, date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      central.set(nameBytes, 46);
      centrals.push(central);
      offset += local.length;
    });

    const centralSize = centrals.reduce((sum, part) => sum + part.length, 0);
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob([...locals, ...centrals, end], { type: "application/zip" });
  }

  document.querySelector("[data-add]").addEventListener("click", () => addInput.click());
  document.querySelector("[data-zip]").addEventListener("click", () => downloadZip());
  document.querySelector("[data-manifest]").addEventListener("click", () => downloadManifest());
  document.querySelector("[data-reset]").addEventListener("click", () => {
    if (!original) return;
    if (!window.confirm("還原成目前網站上的內容？未匯出的修改會消失。")) return;
    loadFromData(original);
    setStatus("已還原。");
  });
  writeBtn.addEventListener("click", () => writeToFolder());

  addInput.addEventListener("change", () => {
    addFiles(addInput.files);
    addInput.value = "";
  });
  replaceInput.addEventListener("change", () => {
    const file = replaceInput.files && replaceInput.files[0];
    replaceInput.value = "";
    if (file) replaceWith(file);
  });

  ["dragenter", "dragover"].forEach((type) => {
    dropEl.addEventListener(type, (event) => {
      event.preventDefault();
      dropEl.classList.add("is-over");
    });
  });
  ["dragleave", "drop"].forEach((type) => {
    dropEl.addEventListener(type, (event) => {
      event.preventDefault();
      dropEl.classList.remove("is-over");
    });
  });
  dropEl.addEventListener("drop", (event) => {
    addFiles(event.dataTransfer.files);
  });

  fieldTitle.addEventListener("input", syncChrome);

  if (window.showDirectoryPicker) writeBtn.hidden = false;

  fetch("manifest.json")
    .then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then((data) => {
      loadFromData(data);
      setStatus("已載入 " + photos.length + " 張。");
    })
    .catch(() => {
      setStatus("讀不到 manifest.json。請用本機伺服器開啟此頁，不要直接雙擊檔案。見 README。");
    });
})();
