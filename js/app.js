(() => {
  const logs = Array.isArray(window.OBSERVATION_LOGS) ? window.OBSERVATION_LOGS : [];
  let activeDate = "all";
  let activeFilter = "all";
  let currentGallery = [];
  let lbIndex = 0;
  let zoomLevel = 1;
  let pan = { x: 0, y: 0 };

  const el = {
    heroStats: document.getElementById("heroStats"),
    heroSpotlight: document.getElementById("heroSpotlight"),
    dateNav: document.getElementById("dateNav"),
    filterPills: document.getElementById("filterPills"),
    logsContainer: document.getElementById("logsContainer"),
    lightbox: document.getElementById("lightbox"),
    lbBackdrop: document.getElementById("lbBackdrop"),
    lbClose: document.getElementById("lbClose"),
    lbPrev: document.getElementById("lbPrev"),
    lbNext: document.getElementById("lbNext"),
    lbStage: document.getElementById("lbStage"),
    lbImage: document.getElementById("lbImage"),
    lbDate: document.getElementById("lbDate"),
    lbCat: document.getElementById("lbCat"),
    lbTitle: document.getElementById("lbTitle"),
    lbSubtitle: document.getElementById("lbSubtitle"),
    lbNote: document.getElementById("lbNote"),
    lbMeta: document.getElementById("lbMeta"),
    lbZoomBtn: document.getElementById("lbZoomBtn"),
    lbDownload: document.getElementById("lbDownload"),
    openGuideBtn: document.getElementById("openGuideBtn"),
    guideModal: document.getElementById("guideModal"),
    guideBackdrop: document.getElementById("guideBackdrop"),
    guideClose: document.getElementById("guideClose"),
    templateCode: document.getElementById("templateCode"),
    copyTemplateBtn: document.getElementById("copyTemplateBtn"),
  };

  function initStarfield() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(180, Math.floor((window.innerWidth * window.innerHeight) / 9500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.3 + 0.35,
        a: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() > 0.72,
      }));
    }

    function draw(t) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const s of stars) {
        const alpha = reducedMotion ? s.a : s.a * (0.6 + 0.4 * Math.sin(t * 0.001 * s.speed * 60 + s.phase));
        ctx.fillStyle = s.warm ? `rgba(245, 224, 178, ${alpha.toFixed(3)})` : `rgba(220, 232, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reducedMotion) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reducedMotion) {
      draw(0);
    } else {
      requestAnimationFrame(draw);
    }
  }

  function renderHero() {
    const totalNights = logs.length;
    const totalPhotos = logs.reduce((acc, day) => acc + day.photos.length, 0);
    const targetSet = new Set();
    logs.forEach((day) => (day.targets || []).forEach((t) => targetSet.add(t)));

    el.heroStats.innerHTML = `
      <div class="stat-chip"><span class="stat-value">${totalNights} 夜</span><span class="stat-label">观测归档日期</span></div>
      <div class="stat-chip"><span class="stat-value">${totalPhotos} 幅</span><span class="stat-label">精选摄影作品</span></div>
      <div class="stat-chip"><span class="stat-value">${Array.from(targetSet).join(" · ") || "星空"}</span><span class="stat-label">记录天体目标</span></div>
    `;

    const latest = logs[0];
    if (!latest) return;
    const spotPhotos = latest.photos.filter((p) => p.featured).slice(0, 2);
    el.heroSpotlight.innerHTML = spotPhotos
      .map(
        (p, i) => `
      <div class="spotlight-item ${i === 1 ? "spotlight-item--wide" : ""}" data-photo-id="${p.id}" tabindex="0" role="button" aria-label="查看大图：${p.title}">
        <img src="${p.src}" alt="${p.title}" loading="eager" />
        <div class="spotlight-cap">
          <strong>${p.title}</strong>
          <span>${latest.date}</span>
        </div>
      </div>
    `
      )
      .join("");

    el.heroSpotlight.querySelectorAll(".spotlight-item").forEach((node) => {
      const open = () => openLightboxById(node.dataset.photoId);
      node.addEventListener("click", open);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderDateNav() {
    const chips = [
      `<button type="button" class="date-chip ${activeDate === "all" ? "active" : ""}" data-date="all">全部日期 <span class="chip-count">${logs.length}</span></button>`,
      ...logs.map(
        (day) =>
          `<button type="button" class="date-chip ${activeDate === day.id ? "active" : ""}" data-date="${day.id}">${day.date} <span class="chip-count">${day.photos.length}</span></button>`
      ),
    ];
    el.dateNav.innerHTML = chips.join("");
    el.dateNav.querySelectorAll(".date-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDate = btn.dataset.date;
        renderDateNav();
        renderLogs();
      });
    });
  }

  function buildComparisonLab(day) {
    if (!day.comparisons || day.comparisons.length === 0) return "";
    const first = day.comparisons[0];
    return `
      <div class="compare-lab" data-day-id="${day.id}">
        <div class="compare-head">
          <div>
            <p class="compare-eyebrow">BEFORE / AFTER STACKING LAB</p>
            <h3 class="compare-title">${first.title}</h3>
          </div>
          <div class="compare-tabs">
            ${day.comparisons
              .map(
                (c, idx) =>
                  `<button type="button" class="compare-tab ${idx === 0 ? "active" : ""}" data-cmp-idx="${idx}">${c.label}</button>`
              )
              .join("")}
          </div>
        </div>
        <div class="compare-stage" style="aspect-ratio: ${first.aspect}; --split: 52%;" tabindex="0" role="slider" aria-label="前后画质对比滑块" aria-valuemin="0" aria-valuemax="100" aria-valuenow="52">
          <img class="compare-before-img" src="${first.beforeSrc}" alt="${first.beforeLabel}" />
          <img class="compare-after-img" src="${first.afterSrc}" alt="${first.afterLabel}" />
          <div class="compare-divider"><div class="compare-handle" aria-hidden="true">⇄</div></div>
          <span class="compare-tag compare-tag--after">${first.afterLabel}</span>
          <span class="compare-tag compare-tag--before">${first.beforeLabel}</span>
        </div>
        <p class="compare-caption">${first.caption}</p>
      </div>
    `;
  }

  function bindComparisonLabs() {
    document.querySelectorAll(".compare-lab").forEach((lab) => {
      const day = logs.find((d) => d.id === lab.dataset.dayId);
      if (!day || !day.comparisons) return;
      const stage = lab.querySelector(".compare-stage");
      const titleEl = lab.querySelector(".compare-title");
      const captionEl = lab.querySelector(".compare-caption");
      const beforeImg = lab.querySelector(".compare-before-img");
      const afterImg = lab.querySelector(".compare-after-img");
      const beforeTag = lab.querySelector(".compare-tag--before");
      const afterTag = lab.querySelector(".compare-tag--after");

      const setSplit = (pct) => {
        const clamped = Math.max(4, Math.min(96, pct));
        stage.style.setProperty("--split", `${clamped}%`);
        stage.setAttribute("aria-valuenow", Math.round(clamped));
      };

      const updateFromClientX = (clientX) => {
        const rect = stage.getBoundingClientRect();
        if (!rect.width) return;
        setSplit(((clientX - rect.left) / rect.width) * 100);
      };

      let dragging = false;
      stage.addEventListener("pointerdown", (e) => {
        dragging = true;
        stage.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      });
      stage.addEventListener("pointermove", (e) => {
        if (dragging) updateFromClientX(e.clientX);
      });
      stage.addEventListener("pointerup", () => (dragging = false));
      stage.addEventListener("pointercancel", () => (dragging = false));
      stage.addEventListener("keydown", (e) => {
        const cur = parseFloat(stage.style.getPropertyValue("--split")) || 52;
        if (e.key === "ArrowLeft") setSplit(cur - 5);
        if (e.key === "ArrowRight") setSplit(cur + 5);
      });

      lab.querySelectorAll(".compare-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const cmp = day.comparisons[Number(tab.dataset.cmpIdx)];
          if (!cmp) return;
          lab.querySelectorAll(".compare-tab").forEach((t) => t.classList.remove("active"));
          tab.classList.add("active");
          titleEl.textContent = cmp.title;
          captionEl.textContent = cmp.caption;
          stage.style.aspectRatio = cmp.aspect;
          beforeImg.src = cmp.beforeSrc;
          beforeImg.alt = cmp.beforeLabel;
          afterImg.src = cmp.afterSrc;
          afterImg.alt = cmp.afterLabel;
          beforeTag.textContent = cmp.beforeLabel;
          afterTag.textContent = cmp.afterLabel;
          setSplit(52);
        });
      });
    });
  }

  function renderLogs() {
    const visibleDays = activeDate === "all" ? logs : logs.filter((d) => d.id === activeDate);
    currentGallery = [];

    const html = visibleDays
      .map((day) => {
        const filteredPhotos =
          activeFilter === "all" ? day.photos : day.photos.filter((p) => p.category === activeFilter);
        if (filteredPhotos.length === 0) return "";

        filteredPhotos.forEach((p) => currentGallery.push({ ...p, date: day.date }));
        const isFiltered = activeFilter !== "all";

        return `
          <article class="day-block" id="day-${day.id}">
            <header class="day-header">
              <div class="day-date-col">
                <time class="day-date" datetime="${day.date}">${day.dateDisplay}</time>
                <span class="day-sub">${day.weekday} · ${day.location}</span>
                <div class="day-tags">
                  <span class="day-tag">${day.weather}</span>
                  <span class="day-tag">精选 ${filteredPhotos.length} 张</span>
                </div>
              </div>
              <div class="day-story-col">
                <h2>${day.title}</h2>
                <p class="day-summary">${day.summary}</p>
                <div class="day-gear">
                  ${(day.equipment || []).map((g) => `<span class="gear-badge">${g}</span>`).join("")}
                </div>
              </div>
            </header>

            <div class="bento-grid ${isFiltered ? "is-filtered" : ""}">
              ${filteredPhotos
                .map((p) => {
                  const layoutAttr = p.category === "scene" ? "scene" : p.layout || "wide";
                  const fitClass = p.fit === "cover" ? "fit-cover" : "fit-contain";
                  return `
                  <figure class="photo-card" data-layout="${layoutAttr}" data-photo-id="${p.id}" tabindex="0" role="button" aria-label="查看高清大图：${p.title}">
                    <div class="photo-media">
                      <img src="${p.src}" alt="${p.title}" class="${fitClass}" loading="lazy" />
                      <span class="photo-badge">${p.categoryLabel}</span>
                      <span class="photo-zoom-pill">点击放大细节</span>
                    </div>
                    <figcaption class="photo-info">
                      <div class="photo-title-row">
                        <h3 class="photo-title">${p.title}</h3>
                        <span class="photo-time">${(p.meta && p.meta.time ? p.meta.time.split(" ")[1] : "") || ""}</span>
                      </div>
                      <p class="photo-subtitle">${p.subtitle}</p>
                      <p class="photo-note">${p.note}</p>
                    </figcaption>
                  </figure>
                `;
                })
                .join("")}
            </div>

            ${activeFilter === "all" ? buildComparisonLab(day) : ""}
          </article>
        `;
      })
      .join("");

    el.logsContainer.innerHTML =
      html || `<div class="day-block"><p class="day-summary">当前筛选下暂无对应照片，试试切换「全部作品」。</p></div>`;

    el.logsContainer.querySelectorAll(".photo-card").forEach((card) => {
      const open = () => openLightboxById(card.dataset.photoId);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindComparisonLabs();
  }

  function applyTransform() {
    el.lbImage.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`;
    el.lbStage.classList.toggle("is-zoomed", zoomLevel > 1);
    el.lbZoomBtn.textContent = zoomLevel > 1 ? "还原 1×" : "放大 2×";
  }

  function showLightboxAt(idx) {
    if (!currentGallery.length) return;
    lbIndex = (idx + currentGallery.length) % currentGallery.length;
    const item = currentGallery[lbIndex];
    zoomLevel = 1;
    pan = { x: 0, y: 0 };
    applyTransform();

    el.lbImage.src = item.src;
    el.lbImage.alt = item.title;
    el.lbDate.textContent = item.date;
    el.lbCat.textContent = item.categoryLabel;
    el.lbTitle.textContent = item.title;
    el.lbSubtitle.textContent = item.subtitle;
    el.lbNote.textContent = item.note;
    el.lbDownload.href = item.src;
    el.lbDownload.setAttribute("download", item.src.split("/").pop());

    const m = item.meta || {};
    const rows = [
      ["天体目标", m.target],
      ["拍摄时间", m.time],
      ["后期处理", m.method],
      ["器材记录", m.gear],
      ["成片尺寸", item.width && item.height ? `${item.width} × ${item.height} px` : ""],
    ].filter(([, val]) => Boolean(val));

    el.lbMeta.innerHTML = rows
      .map(([k, v]) => `<div class="lb-meta-row"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
  }

  function openLightboxById(photoId) {
    let idx = currentGallery.findIndex((p) => p.id === photoId);
    if (idx < 0) {
      // Fallback: search across all logs
      const all = [];
      logs.forEach((d) => d.photos.forEach((p) => all.push({ ...p, date: d.date })));
      currentGallery = all;
      idx = currentGallery.findIndex((p) => p.id === photoId);
    }
    if (idx < 0) return;
    showLightboxAt(idx);
    el.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    el.lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function initLightboxEvents() {
    el.lbClose.addEventListener("click", closeLightbox);
    el.lbBackdrop.addEventListener("click", closeLightbox);
    el.lbPrev.addEventListener("click", () => showLightboxAt(lbIndex - 1));
    el.lbNext.addEventListener("click", () => showLightboxAt(lbIndex + 1));

    const toggleZoom = () => {
      zoomLevel = zoomLevel === 1 ? 2.2 : 1;
      pan = { x: 0, y: 0 };
      applyTransform();
    };
    el.lbZoomBtn.addEventListener("click", toggleZoom);

    let dragging = false;
    let moved = false;
    let start = { x: 0, y: 0 };
    el.lbStage.addEventListener("pointerdown", (e) => {
      if (e.target !== el.lbImage && e.target !== el.lbStage) return;
      dragging = true;
      moved = false;
      start = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging || zoomLevel === 1) return;
      moved = true;
      pan = { x: e.clientX - start.x, y: e.clientY - start.y };
      applyTransform();
    });
    window.addEventListener("pointerup", () => {
      if (dragging && !moved) toggleZoom();
      dragging = false;
    });

    window.addEventListener("keydown", (e) => {
      if (el.lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightboxAt(lbIndex - 1);
      if (e.key === "ArrowRight") showLightboxAt(lbIndex + 1);
    });
  }

  function initGuideModal() {
    const sampleSnippet = `{
  id: "2026-12-20",
  date: "2026-12-20",
  dateDisplay: "2026 · 12 · 20",
  weekday: "周日 · 晴朗",
  title: "木星冲日与四颗伽利略卫星",
  location: "城市阳台 · 目镜后手机直焦",
  weather: "视宁度良好",
  equipment: ["BOSMA 博冠望远镜", "Plössl 10mm", "OPPO Find X8 Ultra"],
  targets: ["木星"],
  summary: "写下这一晚的观星小记...",
  photos: [
    {
      id: "20261220-jupiter",
      src: "assets/2026-12-20/jupiter.png",
      title: "木星大红斑",
      subtitle: "Jupiter · 幸运成像叠加",
      category: "saturn",
      categoryLabel: "行星 · 木星",
      featured: true,
      layout: "square",
      fit: "contain",
      meta: { target: "木星", time: "2026-12-20 21:30", method: "幸运成像叠加", gear: "BOSMA + OPPO Find X8 Ultra" },
      note: "照片故事与参数备注。"
    }
  ]
}`;
    el.templateCode.textContent = sampleSnippet;

    const open = () => {
      el.guideModal.hidden = false;
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      el.guideModal.hidden = true;
      document.body.style.overflow = "";
    };
    el.openGuideBtn.addEventListener("click", open);
    el.guideClose.addEventListener("click", close);
    el.guideBackdrop.addEventListener("click", close);
    el.copyTemplateBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(sampleSnippet);
        el.copyTemplateBtn.textContent = "已复制 ✓";
        setTimeout(() => (el.copyTemplateBtn.textContent = "复制模板"), 1800);
      } catch {
        el.copyTemplateBtn.textContent = "请手动复制";
      }
    });
  }

  function initFilters() {
    el.filterPills.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        activeFilter = pill.dataset.filter;
        el.filterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderLogs();
      });
    });
  }

  initStarfield();
  renderHero();
  renderDateNav();
  initFilters();
  renderLogs();
  initLightboxEvents();
  initGuideModal();
})();
