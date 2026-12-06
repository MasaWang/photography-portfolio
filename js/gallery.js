(function () {
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  if (!gallery) return;

  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  let pinEditorial = location.hash === "#editorial";

  function stopPin() {
    pinEditorial = false;
  }

  function alignEditorial() {
    if (!pinEditorial) return;
    const target = document.getElementById("editorial");
    if (!target) return;
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    const offset = header ? header.getBoundingClientRect().height : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo(0, Math.max(0, top));
    html.style.scrollBehavior = previous;
  }

  window.addEventListener("wheel", stopPin, { passive: true });
  window.addEventListener("touchstart", stopPin, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
      stopPin();
    }
  });
  window.addEventListener("hashchange", () => {
    pinEditorial = location.hash === "#editorial";
    alignEditorial();
  });
  document.querySelectorAll('a[href="#editorial"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      pinEditorial = true;
      if (location.hash !== "#editorial") {
        history.pushState(null, "", "#editorial");
      }
      alignEditorial();
    });
  });

  if (!lightbox) return;

  const stageImg = document.getElementById("lightbox-image");
  const countEl = document.getElementById("lightbox-count");
  const capEl = document.getElementById("lightbox-cap");
  let photos = [];
  let index = 0;
  let swipeX = null;
  let opener = null;

  const pad = (n) => String(n + 1).padStart(2, "0");
  const captionOf = (photo) => (photo && (photo.title || photo.alt)) || "";

  function applySeries(data) {
    const setText = (id, value) => {
      if (value == null) return;
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    setText("series-title", data.title);
    setText("series-en", data.titleEn);
    setText("series-month", data.month);
    setText("series-lead", data.lead);
    setText("photographer-name", data.photographer);
    setText("photographer-meta", data.photographer);
    if (data.title) {
      document.title = data.title + " — " + (data.photographer || "Wang Hans");
    }
  }

  function plate(photo, i) {
    const figure = document.createElement("figure");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "plate-open";
    button.dataset.i = String(i);
    button.setAttribute("aria-label", "放大：" + (captionOf(photo) || "照片 " + pad(i)));

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = captionOf(photo);
    img.loading = i < 2 ? "eager" : "lazy";
    img.decoding = "async";
    button.appendChild(img);
    button.addEventListener("click", () => open(i, button));
    figure.appendChild(button);

    const cap = document.createElement("figcaption");
    cap.className = "cap";
    const num = document.createElement("span");
    num.className = "n";
    num.textContent = pad(i);
    cap.appendChild(num);
    cap.appendChild(document.createTextNode(captionOf(photo)));
    figure.appendChild(cap);
    return figure;
  }

  function render(list, textBlocks = [], imageUrls = []) {
    photos = list.map((photo, i) => ({ ...photo, src: imageUrls[i] || photo.src }));
    gallery.replaceChildren();
    let pair = null;
    const count = document.getElementById("photo-count");
    if (count) count.textContent = String(list.length);

    function appendText(after) {
      textBlocks.filter((block) => block.after === after && block.text?.trim()).forEach((block) => {
        pair = null;
        const paragraph = document.createElement("p");
        paragraph.className = "gallery-text";
        paragraph.textContent = block.text;
        gallery.appendChild(paragraph);
      });
    }

    appendText(null);
    list.forEach((photo, i) => {
      const figure = plate(photos[i], i);
      if (photo.layout === "pair") {
        if (!pair) {
          pair = document.createElement("div");
          pair.className = "mod mod-pair";
          gallery.appendChild(pair);
        }
        pair.appendChild(figure);
        if (pair.childElementCount === 2) pair = null;
      } else {
        pair = null;
        const mod = document.createElement("div");
        mod.className = "mod mod-" + (photo.layout || "full");
        mod.appendChild(figure);
        gallery.appendChild(mod);
      }
      appendText(photo.src);
    });

    gallery.querySelectorAll("img").forEach((img) => {
      img.addEventListener("load", alignEditorial);
      img.addEventListener("error", alignEditorial);
    });
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => alignEditorial());
      ro.observe(gallery);
    }
    alignEditorial();
  }

  function isOpen() {
    return lightbox.open || lightbox.classList.contains("is-open");
  }

  function open(i, from) {
    index = i;
    opener = from || null;
    update();
    lightbox.classList.add("is-open");
    document.body.classList.add("lightbox-open");
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.hidden = false;
    }
  }

  function close() {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    if (typeof lightbox.close === "function" && lightbox.open) lightbox.close();
    else lightbox.hidden = true;
    if (opener && typeof opener.focus === "function") opener.focus();
    opener = null;
  }

  function update() {
    const photo = photos[index];
    if (!photo) return;
    stageImg.src = photo.src;
    stageImg.alt = captionOf(photo);
    countEl.textContent = pad(index) + " / " + String(photos.length).padStart(2, "0");
    if (capEl) capEl.textContent = captionOf(photo);
  }

  function step(delta) {
    if (!photos.length) return;
    index = (index + delta + photos.length) % photos.length;
    update();
  }

  lightbox.addEventListener("click", (event) => {
    if (
      event.target === lightbox ||
      event.target.classList.contains("lightbox-stage") ||
      event.target.closest("[data-close]")
    ) {
      close();
    }
  });
  lightbox.addEventListener("close", () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    if (opener && typeof opener.focus === "function") opener.focus();
    opener = null;
  });
  lightbox.querySelector("[data-prev]").addEventListener("click", (event) => {
    event.stopPropagation();
    step(-1);
  });
  lightbox.querySelector("[data-next]").addEventListener("click", (event) => {
    event.stopPropagation();
    step(1);
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });

  lightbox.addEventListener(
    "touchstart",
    (event) => {
      swipeX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (event) => {
      if (swipeX == null) return;
      const dx = event.changedTouches[0].clientX - swipeX;
      swipeX = null;
      if (Math.abs(dx) < 40) return;
      step(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  function applyManifest(data, imageUrls) {
    applySeries(data);
    render(data.photos || [], data.textBlocks || [], imageUrls);
  }

  if (new URLSearchParams(location.search).has("preview") && window.parent !== window) {
    window.addEventListener("message", (event) => {
      if (event.origin !== location.origin || event.source !== window.parent ||
          event.data?.type !== "countryside-preview") return;
      applyManifest(event.data.data, event.data.imageUrls);
    });
    window.parent.postMessage("countryside-preview-ready", location.origin);
  } else {
    fetch("manifest.json")
      .then((res) => res.json())
      .then((data) => applyManifest(data))
      .catch(() => {
        gallery.textContent = "作品載入失敗。";
      });
  }
})();
