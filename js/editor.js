(function () {
  const listEl = document.getElementById("ed-list");
  const statusEl = document.getElementById("ed-status");
  const addInput = document.getElementById("add-files");
  const replaceInput = document.getElementById("replace-file");
  const dropEl = document.getElementById("ed-drop");
  const writeBtn = document.querySelector("[data-write]");
  const saveBtn = document.querySelector("[data-save]");
  const setupBtn = document.querySelector("[data-setup]");
  const saveForm = document.getElementById("ed-save");
  const fieldRepo = document.getElementById("field-repo");
  const fieldBranch = document.getElementById("field-branch");
  const fieldToken = document.getElementById("field-token");

  const SAVE_KEY = "wh-editor-github";
  const DEFAULT_OWNER = "MasaWang";
  const DEFAULT_REPO = "photography-portfolio";
  const DEFAULT_BRANCH = "main";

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
  let textBlocks = [];
  let nextId = 1;
  let replaceId = null;
  let dragId = null;
  let statusTimer = null;
  let saving = false;

  const pad = (n) => String(n).padStart(2, "0");

  function setStatus(message, hold) {
    statusEl.textContent = message || "";
    clearTimeout(statusTimer);
    if (message && !hold) {
      statusTimer = setTimeout(() => {
        if (statusEl.textContent === message) statusEl.textContent = "";
      }, 12000);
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
    document.getElementById("ed-photographer-name").textContent = fieldPhotographer.value.trim();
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
    textBlocks = (data.textBlocks || []).map((block) => ({
      id: uid(),
      after: photos.some((photo) => photo.src === block.after) ? block.after : null,
      text: block.text || "",
    }));
    document.querySelector("[data-add-text]").disabled = false;
    document.querySelector("[data-preview]").disabled = false;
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
      textBlocks: textBlocks
        .filter((block) => block.text.trim())
        .map(({ after, text }) => ({ after, text: text.trim() })),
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
    function appendText(after) {
      textBlocks.filter((block) => block.after === after).forEach((block) => {
        pairWrap = null;
        listEl.appendChild(textBlockEl(block));
      });
    }
    appendText(null);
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
      } else {
        pairWrap = null;
        const mod = document.createElement("div");
        mod.className = "ed-mod ed-mod-" + (photo.layout || "full");
        mod.appendChild(article);
        listEl.appendChild(mod);
      }
      appendText(photo.src);
    });
  }

  function textBlockEl(block) {
    const section = document.createElement("section");
    section.className = "ed-text-block";
    section.dataset.textId = block.id;

    const controls = document.createElement("div");
    controls.className = "ed-text-tools";
    const label = document.createElement("label");
    const position = document.createElement("select");
    position.setAttribute("aria-label", "短文位置");
    position.add(new Option("第一張照片前", ""));
    photos.forEach((photo, index) => {
      position.add(new Option("第 " + (index + 1) + " 張照片後", photo.src));
    });
    position.value = block.after || "";
    position.addEventListener("change", () => {
      block.after = position.value || null;
      render();
      listEl.querySelector('[data-text-id="' + block.id + '"] select').focus();
    });
    label.appendChild(position);
    controls.appendChild(label);
    controls.appendChild(textButton("移除短文", () => {
      textBlocks = textBlocks.filter((item) => item !== block);
      render();
      document.querySelector("[data-add-text]").focus();
    }));

    const text = document.createElement("textarea");
    text.rows = 2;
    text.placeholder = "在這裡寫一段短文";
    text.setAttribute("aria-label", "短文內容");
    text.value = block.text;
    text.addEventListener("input", () => { block.text = text.value; });
    section.append(text, controls);
    return section;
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
        const previous = photos[photos.indexOf(photo) - 1];
        textBlocks.filter((block) => block.after === photo.src).forEach((block) => {
          block.after = previous?.src || null;
        });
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
    setStatus("已新增 " + files.length + " 張。按「保存」會一併寫進網站。");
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
    setStatus("已更換照片。按「保存」會上傳 " + photo.src + "。");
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
      setStatus("正在打包…", true);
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
        ? "已下載 manifest.json。有更換或新增的照片，請按「保存」或再用「下載 ZIP」。"
        : "已下載 manifest.json。公開畫廊請改按「保存」。"
    );
  }

  async function writeToFolder() {
    if (!window.showDirectoryPicker) {
      setStatus("這個瀏覽器不支援寫入資料夾，請用「保存」或下載 ZIP。");
      return;
    }
    try {
      const dir = await window.showDirectoryPicker({ mode: "readwrite" });
      const probe = await dir.getFileHandle("index.html").catch(() => null);
      if (!probe) {
        setStatus("請選擇網站根目錄（裡面要有 index.html）。");
        return;
      }
      setStatus("正在寫入…", true);
      await writeFile(dir, "manifest.json", utf8Bytes(manifestText()));
      const photosDir = await dir.getDirectoryHandle("photos", { create: true });
      for (const photo of photos) {
        const blob = await photoBlob(photo);
        const name = photo.src.replace(/^photos\//, "");
        await writeFile(photosDir, name, new Uint8Array(await blob.arrayBuffer()));
      }
      setStatus("已寫入本機資料夾。公開畫廊請改按「保存」，或自行 git 推送。");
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

  function bytesToBase64(bytes) {
    const chunk = 0x8000;
    let binary = "";
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function canonicalOwner(owner) {
    if (owner && owner.toLowerCase() === DEFAULT_OWNER.toLowerCase()) return DEFAULT_OWNER;
    return owner;
  }

  function normalizeToken(value) {
    return String(value || "")
      .replace(/^(bearer|token)\s+/i, "")
      .replace(/\s+/g, "");
  }

  function isNetworkError(err) {
    const text = String((err && err.message) || err || "");
    return (
      err && err.name === "TypeError" && /fetch|network|load failed|failed to fetch/i.test(text)
    ) || /failed to fetch|networkerror|load failed/i.test(text);
  }

  function pagesGuess() {
    const host = (location.hostname || "").toLowerCase();
    const pages = /^([a-z0-9-]+)\.github\.io$/.exec(host);
    if (!pages) return { owner: DEFAULT_OWNER, repo: DEFAULT_REPO };
    const parts = location.pathname.split("/").filter(Boolean);
    const repo = parts[0] && parts[0] !== "editor.html" ? parts[0] : pages[1] + ".github.io";
    return { owner: canonicalOwner(pages[1]), repo };
  }

  function readStored() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data && typeof data === "object" ? data : null;
    } catch (err) {
      return null;
    }
  }

  function writeStored(data) {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        owner: data.owner,
        repo: data.repo,
        branch: data.branch,
        token: data.token,
      })
    );
  }

  function loadConfig() {
    const stored = readStored() || {};
    const guess = pagesGuess();
    return {
    owner: canonicalOwner(stored.owner || guess.owner || DEFAULT_OWNER),
    repo: stored.repo || guess.repo || DEFAULT_REPO,
      branch: stored.branch || DEFAULT_BRANCH,
      token: normalizeToken(stored.token),
    };
  }

  function parseRepoField(value) {
    const raw = (value || "")
      .trim()
      .replace(/^https?:\/\/github\.com\//i, "")
      .replace(/\.git$/, "");
    const parts = raw.split("/").filter(Boolean);
    if (parts.length < 2) {
      throw new Error("倉庫請填 owner/repo，例如 MasaWang/photography-portfolio");
    }
    return { owner: parts[0], repo: parts[1] };
  }

  function fillSaveForm() {
    const cfg = loadConfig();
    fieldRepo.value = cfg.owner + "/" + cfg.repo;
    fieldBranch.value = cfg.branch;
    fieldToken.value = cfg.token;
  }

  function setSaveOpen(open) {
    saveForm.hidden = !open;
    setupBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      fillSaveForm();
      saveForm.scrollIntoView({ block: "nearest" });
    }
  }

  function persistConfigFromForm() {
    const parsed = parseRepoField(fieldRepo.value);
    const branch = fieldBranch.value.trim() || DEFAULT_BRANCH;
    const token = normalizeToken(fieldToken.value);
    if (!token) throw new Error("請貼上 GitHub 權杖。");
    const next = {
      owner: canonicalOwner(parsed.owner),
      repo: parsed.repo,
      branch,
      token,
    };
    writeStored(next);
    return next;
  }

  function githubError(status, data) {
    const message = data && typeof data.message === "string" ? data.message : "";
    if (status === 401) return "權杖無效或已過期。請在設定裡改貼新的。";
    if (status === 403) {
      if (/rate limit/i.test(message)) return "GitHub 次數用完，請稍後再試。";
      if (/resource not accessible/i.test(message)) {
        return "權杖沒有 Contents 寫入權限。Fine-grained 請把 Contents 設成 Read and write（不要留 No access）；或用 classic token 勾 public_repo。";
      }
      return "權杖沒有寫入權限。Fine-grained：Contents 選 Read and write。Classic：勾 public_repo。";
    }
    if (status === 404) {
      return "權杖看不到這個倉庫。請確認是 MasaWang/photography-portfolio，且 Fine-grained token 的 Repository access 有選它。";
    }
    if (status === 409 || status === 422) {
      if (/fast forward|Update is not a fast forward|expectedHeadOid/i.test(message)) {
        return "遠端有新的提交。請再按一次保存。";
      }
    }
    return message || "GitHub 回傳 HTTP " + status;
  }

  async function githubRequest(cfg, path, options) {
    const method = (options && options.method) || "GET";
    const body = options && options.body;
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: "Bearer " + cfg.token,
      "X-GitHub-Api-Version": "2022-11-28",
    };
    if (body) headers["Content-Type"] = "application/json";
    let res;
    try {
      res = await fetch("https://api.github.com" + path, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (err) {
      if (isNetworkError(err)) {
        throw new Error("連不到 GitHub API。請確認網路，或關掉擋 api.github.com 的擴充功能。");
      }
      throw err;
    }
    const text = await res.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch (err) {
        data = null;
      }
    }
    return { ok: res.ok, status: res.status, data };
  }

  async function githubJson(cfg, path, options) {
    const result = await githubRequest(cfg, path, options);
    if (!result.ok) throw new Error(githubError(result.status, result.data));
    return result.data;
  }

  function repoApi(cfg) {
    return "/repos/" + encodeURIComponent(cfg.owner) + "/" + encodeURIComponent(cfg.repo);
  }

  async function collectSavePayload() {
    const updates = [{ path: "manifest.json", bytes: utf8Bytes(manifestText()) }];
    const dirtyPhotos = photos.filter((photo) => photo.dirty || photo.file);
    for (let i = 0; i < dirtyPhotos.length; i++) {
      const photo = dirtyPhotos[i];
      setStatus("正在準備 " + photo.src + "…", true);
      const blob = await photoBlob(photo);
      updates.push({
        path: photo.src,
        bytes: new Uint8Array(await blob.arrayBuffer()),
      });
    }
    const current = new Set(photos.map((photo) => photo.src));
    const deletes = [];
    ((original && original.photos) || []).forEach((item) => {
      if (item.src && !current.has(item.src)) deletes.push(item.src);
    });
    return { updates, deletes };
  }

  function contentsUrl(cfg, path) {
    return repoApi(cfg) + "/contents/" + path.split("/").map(encodeURIComponent).join("/");
  }

  async function resolveRepoAndAccess(cfg) {
    const repo = await githubJson(cfg, repoApi(cfg));
    const owner = canonicalOwner((repo.owner && repo.owner.login) || cfg.owner);
    const name = repo.name || cfg.repo;
    const perms = repo.permissions || {};
    if (perms.push === false) {
      throw new Error(
        "權杖沒有寫入權限。Fine-grained：Repository permissions → Contents 選 Read and write（不要留 No access）。Classic：勾 public_repo。"
      );
    }
    return {
      owner,
      repo: name,
      branch: cfg.branch || repo.default_branch || DEFAULT_BRANCH,
    };
  }

  async function headOid(cfg) {
    const ref = await githubJson(cfg, repoApi(cfg) + "/git/ref/heads/" + encodeURIComponent(cfg.branch));
    const sha = ref.object && ref.object.sha;
    if (!sha) throw new Error("讀不到分支的最新提交。");
    return sha;
  }

  async function commitViaGraphql(cfg, updates, deletes, message, expectedHeadOid) {
    const fileChanges = {
      additions: updates.map((file) => ({
        path: file.path,
        contents: bytesToBase64(file.bytes),
      })),
    };
    if (deletes.length) fileChanges.deletions = deletes.map((path) => ({ path }));
    const payload = await githubJson(cfg, "/graphql", {
      method: "POST",
      body: {
        query:
          "mutation ($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }",
        variables: {
          input: {
            branch: {
              repositoryNameWithOwner: cfg.owner + "/" + cfg.repo,
              branchName: cfg.branch,
            },
            message: { headline: message },
            fileChanges,
            expectedHeadOid,
          },
        },
      },
    });
    if (payload.errors && payload.errors.length) {
      const msg = payload.errors
        .map((item) => item && item.message)
        .filter(Boolean)
        .join(" ");
      if (/not accessible/i.test(msg)) {
        throw new Error(
          "權杖沒有 Contents 寫入權限。Fine-grained：Contents 選 Read and write。Classic：勾 public_repo。"
        );
      }
      if (/expectedHeadOid|stale/i.test(msg)) throw new Error("遠端有新的提交。請再按一次保存。");
      if (/at least one change|no changes|identical/i.test(msg)) {
        return { sha: expectedHeadOid, unchanged: true };
      }
      throw new Error(msg || "GraphQL 保存失敗");
    }
    const sha =
      payload.data &&
      payload.data.createCommitOnBranch &&
      payload.data.createCommitOnBranch.commit &&
      payload.data.createCommitOnBranch.commit.oid;
    if (!sha) throw new Error("GitHub 沒有回傳提交。");
    return { sha, unchanged: false };
  }

  async function commitViaContents(cfg, updates, deletes, message) {
    let lastSha = null;
    const many = updates.length + deletes.length > 1;
    for (let i = 0; i < updates.length; i++) {
      const file = updates[i];
      const current = await githubRequest(cfg, contentsUrl(cfg, file.path) + "?ref=" + encodeURIComponent(cfg.branch));
      const sha = current.ok ? current.data && current.data.sha : undefined;
      if (!current.ok && current.status !== 404) {
        throw new Error(githubError(current.status, current.data));
      }
      const result = await githubJson(cfg, contentsUrl(cfg, file.path), {
        method: "PUT",
        body: {
          message: many ? message + "（" + file.path + "）" : message,
          content: bytesToBase64(file.bytes),
          branch: cfg.branch,
          sha,
        },
      });
      lastSha = (result.commit && result.commit.sha) || lastSha;
    }
    for (let i = 0; i < deletes.length; i++) {
      const path = deletes[i];
      const current = await githubRequest(cfg, contentsUrl(cfg, path) + "?ref=" + encodeURIComponent(cfg.branch));
      if (!current.ok) continue;
      const result = await githubJson(cfg, contentsUrl(cfg, path), {
        method: "DELETE",
        body: {
          message: message + "（刪 " + path + "）",
          branch: cfg.branch,
          sha: current.data && current.data.sha,
        },
      });
      lastSha = (result.commit && result.commit.sha) || lastSha;
    }
    return { sha: lastSha, unchanged: !lastSha };
  }

  async function commitToGitHub(cfg, updates, deletes, message) {
    const access = await resolveRepoAndAccess(cfg);
    cfg = {
      token: cfg.token,
      owner: access.owner,
      repo: access.repo,
      branch: cfg.branch || access.branch,
    };
    const oid = await headOid(cfg);
    try {
      return await commitViaGraphql(cfg, updates, deletes, message, oid);
    } catch (err) {
      const text = String(err.message || err);
      if (/沒有 Contents|沒有寫入|權杖無效|權杖看不到|請貼上/.test(text)) throw err;
      return await commitViaContents(cfg, updates, deletes, message);
    }
  }

  async function commitToGitHubWithRetry(cfg, updates, deletes, message) {
    try {
      return await commitToGitHub(cfg, updates, deletes, message);
    } catch (err) {
      if (/再按一次保存/.test(String(err.message || err))) {
        return await commitToGitHub(cfg, updates, deletes, message);
      }
      throw err;
    }
  }

  async function saveToGitHub(cfg) {
    if (saving) return;
    saving = true;
    saveBtn.disabled = true;
    const submitBtn = saveForm.querySelector("[type='submit']");
    if (submitBtn) submitBtn.disabled = true;
    setStatus("正在保存…", true);
    try {
      const payload = await collectSavePayload();
      const hasPhotos = payload.updates.length > 1 || payload.deletes.length > 0;
      const message = hasPhotos ? "編輯器：更新作品" : "編輯器：更新標題與圖說";
      const result = await commitToGitHubWithRetry(cfg, payload.updates, payload.deletes, message);
      if (result.unchanged) {
        setStatus("跟網站上的內容相同，沒有新的提交。");
        return;
      }
      original = buildManifest();
      photos.forEach((photo) => {
        photo.dirty = false;
      });
      render();
      setSaveOpen(false);
      setStatus("已保存到 GitHub（" + result.sha.slice(0, 7) + "）。約半分鐘後重新整理作品頁即可看到。");
    } catch (err) {
      const text = String(err.message || err);
      if (/權杖無效|沒有寫入|沒有 Contents|權杖看不到|請貼上|連不到 GitHub/.test(text)) setSaveOpen(true);
      setStatus("保存失敗：" + text);
    } finally {
      saving = false;
      saveBtn.disabled = false;
      if (submitBtn) submitBtn.disabled = false;
    }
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

  const preview = document.querySelector(".ed-preview");
  const previewFrame = preview.querySelector("iframe");
  const previewModes = preview.querySelectorAll("[data-preview-width]");

  document.querySelector("[data-add-text]").addEventListener("click", () => {
    const block = { id: uid(), after: photos[0]?.src || null, text: "" };
    textBlocks.push(block);
    render();
    listEl.querySelector('[data-text-id="' + block.id + '"] textarea').focus();
  });

  document.querySelector("[data-preview]").addEventListener("click", () => {
    previewFrame.src = "index.html?preview=1";
    preview.showModal();
  });
  window.addEventListener("message", (event) => {
    if (!preview.open || event.origin !== location.origin ||
        event.source !== previewFrame.contentWindow || event.data !== "countryside-preview-ready") return;
    const data = buildManifest();
    const imageUrls = photos.map((photo) => photo.preview);
    previewFrame.contentWindow.postMessage({ type: "countryside-preview", data, imageUrls }, location.origin);
  });
  previewModes.forEach((button) => button.addEventListener("click", () => {
    preview.dataset.width = button.dataset.previewWidth;
    previewModes.forEach((mode) => mode.setAttribute("aria-pressed", String(mode === button)));
  }));
  preview.addEventListener("close", () => previewFrame.removeAttribute("src"));

  document.querySelector("[data-add]").addEventListener("click", () => addInput.click());
  document.querySelector("[data-zip]").addEventListener("click", () => downloadZip());
  document.querySelector("[data-manifest]").addEventListener("click", () => downloadManifest());
  document.querySelector("[data-reset]").addEventListener("click", () => {
    if (!original) return;
    if (!window.confirm("還原成目前網站上的內容？未保存的修改會消失。")) return;
    loadFromData(original);
    setStatus("已還原。");
  });
  writeBtn.addEventListener("click", () => writeToFolder());
  saveBtn.addEventListener("click", () => {
    const cfg = loadConfig();
    if (!cfg.token) {
      setSaveOpen(true);
      setStatus("第一次保存請貼上 GitHub 權杖。Fine-grained 的 Contents 必須是 Read and write。");
      fieldToken.focus();
      return;
    }
    saveToGitHub(cfg);
  });
  setupBtn.addEventListener("click", () => {
    setSaveOpen(saveForm.hidden);
  });
  saveForm.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      saveToGitHub(persistConfigFromForm());
    } catch (err) {
      setStatus(err.message || String(err));
    }
  });
  document.querySelector("[data-forget]").addEventListener("click", () => {
    const cfg = loadConfig();
    cfg.token = "";
    writeStored(cfg);
    fieldToken.value = "";
    setStatus("已清除這台瀏覽器裡的權杖。");
  });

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
  fieldPhotographer.addEventListener("input", syncChrome);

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
