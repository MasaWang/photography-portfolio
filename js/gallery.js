(function () {
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  if (!gallery || !lightbox) return;

  const stageImg = document.getElementById("lightbox-image");
  const countEl = document.getElementById("lightbox-count");
  let photos = [];
  let index = 0;
  let swipeX = null;

  const pad = (n) => String(n + 1).padStart(2, "0");

  function render(list) {
    photos = list;
    gallery.replaceChildren();
    let pair = null;

    list.forEach((photo, i) => {
      const figure = document.createElement("figure");
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || "";
      img.loading = i < 2 ? "eager" : "lazy";
      img.decoding = "async";
      img.addEventListener("click", () => open(i));
      figure.appendChild(img);

      if (photo.layout === "pair") {
        if (!pair) {
          pair = document.createElement("div");
          pair.className = "mod mod-pair";
          gallery.appendChild(pair);
        }
        pair.appendChild(figure);
        if (pair.childElementCount === 2) pair = null;
        return;
      }

      pair = null;
      const mod = document.createElement("div");
      mod.className = "mod mod-" + (photo.layout || "full");
      mod.appendChild(figure);
      gallery.appendChild(mod);
    });
  }

  function open(i) {
    index = i;
    update();
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    document.body.classList.add("lightbox-open");
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  function update() {
    const photo = photos[index];
    if (!photo) return;
    stageImg.src = photo.src;
    stageImg.alt = photo.alt || "";
    countEl.textContent = pad(index) + " / " + String(photos.length).padStart(2, "0");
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
      event.target.hasAttribute("data-close")
    ) {
      close();
    }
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
    if (!lightbox.classList.contains("is-open")) return;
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

  fetch("manifest.json")
    .then((res) => res.json())
    .then((data) => render(data.photos || []))
    .catch(() => {
      gallery.textContent = "作品載入失敗。";
    });
})();
