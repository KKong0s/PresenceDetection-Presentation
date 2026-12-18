// Minimal Zero-Scroll 7-Slide Apple Glass Keynote Controller

(function () {
  const D = window.DECK_DATA;
  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;
  let current = 0;

  const counter = document.getElementById("slideCounter");
  const dockPills = document.getElementById("dockPills");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const overviewModal = document.getElementById("overviewModal");
  const overviewGrid = document.getElementById("overviewGrid");
  const themeLabel = document.getElementById("themeLabel");

  // Build Dock & Overview
  dockPills.innerHTML = D.slides.map((s, i) =>
    `<button class="dock-pill ${i === 0 ? "active" : ""}" data-i="${i}">${i + 1}. ${s.short}</button>`
  ).join("");
  dockPills.addEventListener("click", e => {
    const b = e.target.closest(".dock-pill");
    if (b) goSlide(Number(b.dataset.i));
  });

  overviewGrid.innerHTML = D.slides.map((s, i) => `
    <button class="ov-card ${i === 0 ? "active" : ""}" data-i="${i}">
      <span class="pill pill-blue" style="align-self:flex-start;padding:2px 8px;font-size:11px;">สไลด์ ${i + 1}</span>
      <strong style="font-size:13.5px;">${s.title}</strong>
    </button>
  `).join("");
  overviewGrid.addEventListener("click", e => {
    const c = e.target.closest(".ov-card");
    if (c) { overviewModal.classList.remove("open"); goSlide(Number(c.dataset.i)); }
  });

  window.goSlide = function (idx) {
    idx = Math.max(0, Math.min(total - 1, idx));
    current = idx;
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === idx);
      if (i !== idx) s.querySelectorAll("video").forEach(v => { try { v.pause(); } catch (_) {} });
    });
    counter.textContent = `${idx + 1} / ${total}`;
    btnPrev.disabled = idx === 0;
    btnNext.disabled = idx === total - 1;
    dockPills.querySelectorAll(".dock-pill").forEach((b, i) => b.classList.toggle("active", i === idx));
    overviewGrid.querySelectorAll(".ov-card").forEach((c, i) => c.classList.toggle("active", i === idx));
  };

  // E7 Video Switcher
  let e7W = "T1", e7M = "overlay";
  function syncE7() {
    const info = D.e7Videos[e7W];
    const vid = document.getElementById("vidE7");
    const src = e7M === "overlay" ? info.overlay : info.review;
    if (vid.getAttribute("src") !== src) { vid.pause(); vid.setAttribute("src", src); vid.load(); }
    document.getElementById("e7Stat").textContent = info.stat;
  }
  document.getElementById("e7WinSwitch").addEventListener("click", e => {
    const b = e.target.closest(".seg-btn");
    if (!b) return;
    e7W = b.dataset.win;
    document.querySelectorAll("#e7WinSwitch .seg-btn").forEach(x => x.classList.toggle("active", x === b));
    syncE7();
  });
  document.getElementById("e7ModeSwitch").addEventListener("click", e => {
    const b = e.target.closest(".seg-btn");
    if (!b) return;
    e7M = b.dataset.vmode;
    document.querySelectorAll("#e7ModeSwitch .seg-btn").forEach(x => x.classList.toggle("active", x === b));
    syncE7();
  });

  // Before / After Switcher
  document.getElementById("cmpSwitch").addEventListener("click", e => {
    const b = e.target.closest(".seg-btn");
    if (!b) return;
    const info = D.compareVideos[b.dataset.cmp];
    document.querySelectorAll("#cmpSwitch .seg-btn").forEach(x => x.classList.toggle("active", x === b));
    const vid = document.getElementById("vidCmp");
    vid.pause(); vid.setAttribute("src", info.src); vid.load();
    document.getElementById("cmpStat").textContent = info.stat;
  });

  // E8 Video Switcher
  let e8W = "T5", e8M = "overlay";
  function syncE8(play = false) {
    const info = D.e8Videos[e8W];
    const vid = document.getElementById("vidE8");
    const src = e8M === "overlay" ? info.overlay : info.review;
    if (vid.getAttribute("src") !== src) { vid.pause(); vid.setAttribute("src", src); vid.load(); }
    document.getElementById("e8Stat").textContent = info.stat;
    if (play) vid.play().catch(() => {});
  }
  window.pickE8 = function (win) {
    e8W = win;
    document.querySelectorAll("#e8WinSwitch .seg-btn").forEach(x => x.classList.toggle("active", x.dataset.win === win));
    syncE8(true);
  };
  document.getElementById("e8WinSwitch").addEventListener("click", e => {
    const b = e.target.closest(".seg-btn");
    if (!b) return;
    e8W = b.dataset.win;
    document.querySelectorAll("#e8WinSwitch .seg-btn").forEach(x => x.classList.toggle("active", x === b));
    syncE8();
  });
  document.getElementById("e8ModeSwitch").addEventListener("click", e => {
    const b = e.target.closest(".seg-btn");
    if (!b) return;
    e8M = b.dataset.vmode;
    document.querySelectorAll("#e8ModeSwitch .seg-btn").forEach(x => x.classList.toggle("active", x === b));
    syncE8();
  });

  // Publication-Grade Dual-Force SVG Chart (Slide 5 Left)
  function renderPlacement() {
    const pts = D.placementSweep;
    const W = 560, H = 235, padL = 44, padR = 26, padT = 30, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    // Evenly spaced visual X positions so 0.8 / 1.0 / 1.2 never crowd
    const xAt = i => padL + (i / (pts.length - 1)) * plotW;
    const yAt = v => padT + plotH * (1 - v / 130);

    const fnPath = pts.map((p, i) => `${i ? "L" : "M"}${xAt(i).toFixed(1)},${yAt(p.fn).toFixed(1)}`).join(" ");
    const fpPath = pts.map((p, i) => `${i ? "L" : "M"}${xAt(i).toFixed(1)},${yAt(p.fp).toFixed(1)}`).join(" ");
    const baseY = (padT + plotH).toFixed(1);
    const fnArea = `${fnPath} L${xAt(pts.length - 1).toFixed(1)},${baseY} L${xAt(0).toFixed(1)},${baseY} Z`;
    const fpArea = `${fpPath} L${xAt(pts.length - 1).toFixed(1)},${baseY} L${xAt(0).toFixed(1)},${baseY} Z`;

    const grid = [0, 40, 80, 120].map(v => `
      <line x1="${padL}" y1="${yAt(v).toFixed(1)}" x2="${W - padR}" y2="${yAt(v).toFixed(1)}" stroke="currentColor" opacity="0.11" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(yAt(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="currentColor" opacity="0.6">${v}</text>
    `).join("");

    const sx = xAt(3); // 1.0 sweet spot
    const labelsAndDots = pts.map((p, i) => {
      const cx = xAt(i), yFn = yAt(p.fn), yFp = yAt(p.fp);
      const fnAbove = p.fn >= p.fp;
      const fnLblY = fnAbove ? yFn - 10 : yFn + 16;
      const fpLblY = fnAbove ? yFp + 16 : yFp - 10;
      return `
        <circle cx="${cx}" cy="${yFn}" r="${p.sweet ? 5.5 : 4}" fill="#c82829" stroke="#fff" stroke-width="1.5"/>
        <text x="${cx}" y="${fnLblY}" text-anchor="middle" font-size="11" font-weight="700" fill="#c82829">${p.fn}</text>
        <circle cx="${cx}" cy="${yFp}" r="${p.sweet ? 5.5 : 4}" fill="#0071e3" stroke="#fff" stroke-width="1.5"/>
        <text x="${cx}" y="${fpLblY}" text-anchor="middle" font-size="11" font-weight="700" fill="#0071e3">${p.fp}</text>
        <text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="11.5" font-weight="${p.sweet ? 700 : 500}" fill="${p.sweet ? "#15803d" : "currentColor"}" opacity="${p.sweet ? 1 : 0.72}">${p.label}</text>
      `;
    }).join("");

    document.getElementById("chartPlacement").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="fnGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c82829" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#c82829" stop-opacity="0.01"/>
          </linearGradient>
          <linearGradient id="fpGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0071e3" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#0071e3" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        ${grid}
        <rect x="${sx - 34}" y="${padT}" width="68" height="${plotH}" rx="10" fill="#16a34a" opacity="0.12"/>
        <line x1="${sx}" y1="${padT}" x2="${sx}" y2="${padT + plotH}" stroke="#15803d" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="${sx}" y="${padT - 10}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">จุดสมดุล 1.0 (คลาด 11)</text>
        <path d="${fnArea}" fill="url(#fnGrad)"/>
        <path d="${fpArea}" fill="url(#fpGrad)"/>
        <path d="${fnPath}" fill="none" stroke="#c82829" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${fpPath}" fill="none" stroke="#0071e3" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        ${labelsAndDots}
        <g transform="translate(${padL}, 16)">
          <circle cx="0" cy="-3" r="4" fill="#c82829"/><text x="9" y="1" font-size="11.5" font-weight="600" fill="currentColor">พลาด FN</text>
          <circle cx="82" cy="-3" r="4" fill="#0071e3"/><text x="91" y="1" font-size="11.5" font-weight="600" fill="currentColor">เกิน FP</text>
        </g>
      </svg>`;
  }

  // Unified Readable F1 + 95% CI Method Bars (Slide 5 Right)
  function renderConfirmBars() {
    const rows = [
      { code: "A", title: "ระบบเดิม + เส้นตีนบันได", f1: 0.788, lo: 0.720, hi: 0.852, detail: "TP 80 · FP 3 · FN 40 · คลาด 10/29", fps: "55 fps", color: "#c82829", badge: "เดิม" },
      { code: "C", title: "+50px + ตัวจับหัว + HybridSORT", f1: 0.882, lo: 0.833, hi: 0.929, detail: "TP 101 · FP 8 · FN 19 · คลาด 4/9", fps: "30 fps", color: "#b45309", badge: "หนักกว่า" },
      { code: "B", title: "ระบบเดิม + เส้นเฉียงเจ้าของ", f1: 0.957, lo: 0.921, hi: 0.986, detail: "TP 111 · FP 1 · FN 9 · คลาด 4/4", fps: "55 fps", color: "#15803d", badge: "ADOPT", win: true },
      { code: "D", title: "ระบบเดิม + เส้นค้นหาอัตโนมัติ", f1: 0.966, lo: 0.936, hi: 0.991, detail: "TP 113 · FP 1 · FN 7 · คลาด 3/3", fps: "55 fps", color: "#0071e3", badge: "ไม่ต่าง B" }
    ];
    // Scale bar from 0.50 to 1.00 so differences are crisp and intuitive
    const pct = v => Math.max(4, Math.min(100, ((v - 0.50) / 0.50) * 100)).toFixed(1);

    document.getElementById("confirmBars").innerHTML = rows.map(r => {
      const w = pct(r.f1), loP = pct(r.lo), hiP = pct(r.hi), spanP = (hiP - loP).toFixed(1);
      const pillCls = r.win ? "pill-green" : (r.code === "A" ? "pill-red" : (r.code === "C" ? "pill-amber" : "pill-blue"));
      return `
        <div class="m-row ${r.win ? "win" : ""}">
          <div class="m-row-top">
            <div style="display:flex;align-items:center;gap:7px;">
              <strong>${r.code} · ${r.title}</strong>
              <span class="pill ${pillCls}" style="padding:1px 7px;font-size:10.5px;">${r.badge}</span>
            </div>
            <div class="num" style="font-size:15px;font-weight:700;color:${r.color};">
              ${r.f1.toFixed(3)} <span style="font-size:11px;font-weight:500;color:var(--ink-tertiary);">[${r.lo.toFixed(2)}–${r.hi.toFixed(2)}]</span>
            </div>
          </div>
          <div class="m-bar-track">
            <div class="m-bar-fill" style="width:${w}%; background:${r.color}; opacity:${r.win ? 0.9 : 0.72};"></div>
            <div class="m-ci-whisker" style="left:${loP}%; width:${spanP}%;"></div>
            <div class="m-ci-cap" style="left:${loP}%;"></div>
            <div class="m-ci-cap" style="left:${hiP}%;"></div>
          </div>
          <div class="m-row-meta num">
            <span>${r.detail}</span>
            <span style="margin-left:auto;font-weight:600;">${r.fps}</span>
          </div>
        </div>
      `;
    }).join("");
  }

  // Lightbox & Controls
  window.openLightbox = function (src, cap) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCap").textContent = cap;
    document.getElementById("lightboxModal").classList.add("open");
  };
  window.closeLightbox = function () { document.getElementById("lightboxModal").classList.remove("open"); };
  document.getElementById("lightboxModal").addEventListener("click", e => { if (e.target.id === "lightboxModal") closeLightbox(); });

  btnPrev.addEventListener("click", () => goSlide(current - 1));
  btnNext.addEventListener("click", () => goSlide(current + 1));
  document.getElementById("btnOverview").addEventListener("click", () => overviewModal.classList.add("open"));
  document.getElementById("btnCloseOverview").addEventListener("click", () => overviewModal.classList.remove("open"));
  overviewModal.addEventListener("click", e => { if (e.target === overviewModal) overviewModal.classList.remove("open"); });

  function toggleTheme() {
    const html = document.documentElement;
    const dark = html.getAttribute("data-theme") === "dark";
    html.setAttribute("data-theme", dark ? "light" : "dark");
    themeLabel.textContent = dark ? "Dark" : "Light";
  }
  document.getElementById("btnTheme").addEventListener("click", toggleTheme);
  document.getElementById("btnFullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { overviewModal.classList.remove("open"); closeLightbox(); return; }
    if (overviewModal.classList.contains("open") || document.getElementById("lightboxModal").classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); goSlide(current + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); goSlide(current - 1); }
    else if (e.key.toLowerCase() === "g") overviewModal.classList.toggle("open");
    else if (e.key.toLowerCase() === "t") toggleTheme();
    else if (e.key.toLowerCase() === "f") document.getElementById("btnFullscreen").click();
  });

  renderPlacement();
  renderConfirmBars();
  goSlide(0);
})();
