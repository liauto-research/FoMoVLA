/* FoMoVLA (AAAI 2027) Interactive Charts, Rollout Switcher & Tables
 * Pure English, Domain-Standard VLA Scientific Visualizations.
 */

(function () {
  "use strict";

  const DATA = window.FOMOVLA_DATA;
  let activeDemoSuite = "libero";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showTip(evt, title, rows) {
    const el = document.getElementById("svg-tooltip");
    if (!el) return;
    el.innerHTML = `<div class="tt-title">${esc(title)}</div>` +
      rows.map(([k, v]) => `<div class="tt-row"><span>${esc(k)}</span><strong>${esc(v)}</strong></div>`).join("");
    el.classList.add("visible");
    moveTip(evt);
  }

  function moveTip(evt) {
    const el = document.getElementById("svg-tooltip");
    if (!el || !el.classList.contains("visible")) return;
    const pad = 14;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = el.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 10) x = Math.max(10, evt.clientX - rect.width - pad);
    if (y + rect.height > window.innerHeight - 10) y = Math.max(10, evt.clientY - rect.height - pad);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  }

  function hideTip() {
    const el = document.getElementById("svg-tooltip");
    if (el) el.classList.remove("visible");
  }

  /* =========================================================================
   * Figure 1: LIBERO Benchmark (2D Long-vs-Avg Frontier + Per-Suite Columns)
   * ========================================================================= */
  function renderLiberoChart() {
    const W = 920;
    const H = 362;
    const sx0 = 56, sx1 = 456, sy0 = 52, sy1 = 304;
    const mapX = v => sx0 + ((v - 80) / 20) * (sx1 - sx0);
    const mapY = v => sy1 - ((v - 58) / 42) * (sy1 - sy0);

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="LIBERO Benchmark Results">`;

    // Left Panel Title
    svg += `<text x="56" y="24" font-size="12.5" font-weight="700" fill="#111827">A. Long-Horizon vs. Overall Success Across 18 Methods</text>`;

    for (const xt of [80, 85, 90, 95, 100]) {
      const px = mapX(xt);
      svg += `<line x1="${px}" y1="${sy0}" x2="${px}" y2="${sy1}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${px}" y="${sy1 + 17}" text-anchor="middle" font-size="10.2" fill="#6b7280">${xt}%</text>`;
    }
    for (const yt of [60, 70, 80, 90, 100]) {
      const py = mapY(yt);
      svg += `<line x1="${sx0}" y1="${py.toFixed(1)}" x2="${sx1}" y2="${py.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${sx0 - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10.2" fill="#6b7280">${yt}%</text>`;
    }
    svg += `<rect x="${sx0}" y="${sy0}" width="${sx1 - sx0}" height="${sy1 - sy0}" fill="none" stroke="#cbd5e1" stroke-width="1"/>`;
    svg += `<text x="${(sx0 + sx1) / 2}" y="${H - 10}" text-anchor="middle" font-size="11" font-weight="600" fill="#374151">4-Suite Average Success Rate (%)</text>`;
    svg += `<text x="16" y="${(sy0 + sy1) / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="#374151" transform="rotate(-90 16 ${(sy0 + sy1) / 2})">LIBERO-Long (%)</text>`;

    const colorByKind = {
      vla: "#64748b",
      future: "#0d9488",
      track: "#d97706",
      base: "#334155",
      ours: "#1d4ed8"
    };

    const callouts = {
      "WorldVLA": { dx: 8, dy: 4, anchor: "start" },
      "GR00T-N1.5": { dx: -8, dy: 4, anchor: "end" },
      "FlowVLA": { dx: 8, dy: 5, anchor: "start" },
      "DreamVLA": { dx: -8, dy: 4, anchor: "end" },
      "π0": { dx: 8, dy: 5, anchor: "start" },
      "UniVLA": { dx: -8, dy: -6, anchor: "end" },
      "StarVLA-GR00T (Base)": { dx: -8, dy: 14, anchor: "end" },
      "FoMoVLA (Ours)": { dx: -10, dy: -10, anchor: "end", bold: true }
    };

    DATA.libero.forEach((d, idx) => {
      const cx = mapX(d.avg);
      const cy = mapY(d.long);
      const col = colorByKind[d.kind];
      if (d.isOurs) {
        svg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="rgba(29,78,216,0.16)"/>`;
        svg += `<circle class="tip-node" data-src="libero" data-idx="${idx}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${col}" stroke="#ffffff" stroke-width="1.5"/>`;
      } else if (d.isBase) {
        svg += `<circle class="tip-node" data-src="libero" data-idx="${idx}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.2" fill="#ffffff" stroke="${col}" stroke-width="2.2"/>`;
      } else {
        svg += `<circle class="tip-node" data-src="libero" data-idx="${idx}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.6" fill="${col}" fill-opacity="0.85"/>`;
      }

      const co = callouts[d.method];
      if (co) {
        const label = d.isOurs ? "FoMoVLA (98.8%)" : (d.isBase ? "StarVLA Base" : d.method);
        svg += `<text x="${(cx + co.dx).toFixed(1)}" y="${(cy + co.dy).toFixed(1)}" text-anchor="${co.anchor}" font-size="${co.bold ? "11.2" : "10"}" font-weight="${co.bold ? "700" : "500"}" fill="${co.bold ? "#1d4ed8" : "#374151"}">${esc(label)}</text>`;
      }
    });

    // Right Panel: 0-to-100% Grouped Vertical Columns (Base vs FoMoVLA across 4 Suites + Avg)
    const rx0 = 536, rx1 = 898, ry0 = 64, ry1 = 304;
    const barHMax = ry1 - ry0;
    svg += `<text x="536" y="24" font-size="12.5" font-weight="700" fill="#111827">B. Suite-by-Suite Gain Over Base Backbone (0% - 100%)</text>`;

    for (const yt of [0, 25, 50, 75, 100]) {
      const py = ry1 - (yt / 100) * barHMax;
      svg += `<line x1="${rx0}" y1="${py.toFixed(1)}" x2="${rx1}" y2="${py.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${rx0 - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#6b7280">${yt}%</text>`;
    }

    const baseRow = DATA.libero.find(r => r.isBase);
    const oursRow = DATA.libero.find(r => r.isOurs);
    const suites = [
      { key: "spatial", label: "Spatial" },
      { key: "object", label: "Object" },
      { key: "goal", label: "Goal" },
      { key: "long", label: "Long" },
      { key: "avg", label: "Average" }
    ];

    suites.forEach((s, i) => {
      const cx = 576 + i * 71;
      const bVal = baseRow[s.key];
      const oVal = oursRow[s.key];
      const bh = (bVal / 100) * barHMax;
      const oh = (oVal / 100) * barHMax;
      const diff = (oVal - bVal).toFixed(1);

      svg += `<rect x="${cx - 21}" y="${(ry1 - bh).toFixed(1)}" width="19" height="${bh.toFixed(1)}" rx="2.5" fill="#cbd5e1"/>`;
      svg += `<rect x="${cx + 2}" y="${(ry1 - oh).toFixed(1)}" width="19" height="${oh.toFixed(1)}" rx="2.5" fill="#1d4ed8"/>`;
      svg += `<text x="${cx}" y="${(ry1 - Math.max(bh, oh) - 8).toFixed(1)}" text-anchor="middle" font-size="10.4" font-weight="700" fill="#047857">+${diff}%</text>`;
      svg += `<text x="${cx}" y="${ry1 + 18}" text-anchor="middle" font-size="10.6" font-weight="${s.key === "avg" ? "700" : "600"}" fill="#1f2937">${s.label}</text>`;
      svg += `<text x="${cx}" y="${ry1 + 33}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#1d4ed8">${oVal.toFixed(1)}%</text>`;
    });

    svg += `</svg>`;
    document.getElementById("libero-chart").innerHTML = svg;
  }

  /* =========================================================================
   * Figure 2: LIBERO-Plus Zero-Shot OOD (7-Axis Radar + Overall 0-100% Bars)
   * ========================================================================= */
  function renderLiberoPlusChart() {
    const W = 920;
    const H = 368;
    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="LIBERO-Plus Zero-Shot OOD Results">`;

    svg += `<text x="24" y="24" font-size="12.5" font-weight="700" fill="#111827">A. 7-Dimension Zero-Shot Perturbation Profile</text>`;

    const cx = 216, cy = 198, R = 104;
    const axes = [
      { key: "lang", label: "Language" },
      { key: "light", label: "Light" },
      { key: "bg", label: "Background" },
      { key: "noise", label: "Noise" },
      { key: "layout", label: "Layout" },
      { key: "camera", label: "Camera" },
      { key: "robot", label: "Robot" }
    ];
    const N = axes.length;
    const pt = (i, val) => {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / N;
      const r = (val / 100) * R;
      return [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
    };

    for (const ring of [25, 50, 75, 100]) {
      const pts = axes.map((_, i) => pt(i, ring).map(n => n.toFixed(1)).join(",")).join(" ");
      svg += `<polygon points="${pts}" fill="none" stroke="#e5e7eb" stroke-width="1"/>`;
    }

    axes.forEach((ax, i) => {
      const [ex, ey] = pt(i, 100);
      svg += `<line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      const [lx, ly] = pt(i, 119);
      let anchor = "middle";
      if (lx > cx + 18) anchor = "start";
      else if (lx < cx - 18) anchor = "end";
      svg += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="10.4" font-weight="600" fill="#374151">${ax.label}</text>`;
    });

    const radarModels = [
      { name: "UniVLA", stroke: "#d97706", fill: "none", dash: "4,3", width: 1.6 },
      { name: "DreamVLA", stroke: "#0d9488", fill: "none", dash: "2,2", width: 1.6 },
      { name: "StarVLA", stroke: "#64748b", fill: "rgba(100,116,139,0.08)", dash: "", width: 2.0 },
      { name: "FoMoVLA (Ours)", stroke: "#1d4ed8", fill: "rgba(29,78,216,0.16)", dash: "", width: 2.6 }
    ];

    radarModels.forEach(rm => {
      const row = DATA.liberoPlus.find(r => r.method === rm.name);
      if (!row) return;
      const pts = axes.map((ax, i) => pt(i, row[ax.key]).map(n => n.toFixed(1)).join(",")).join(" ");
      svg += `<polygon points="${pts}" fill="${rm.fill}" stroke="${rm.stroke}" stroke-width="${rm.width}"${rm.dash ? ` stroke-dasharray="${rm.dash}"` : ""}/>`;
    });

    // Radar legend at bottom-left
    const rLeg = [
      { label: "FoMoVLA (80.5%)", col: "#1d4ed8" },
      { label: "StarVLA (74.1%)", col: "#64748b" },
      { label: "DreamVLA (48.9%)", col: "#0d9488" },
      { label: "UniVLA (42.9%)", col: "#d97706" }
    ];
    rLeg.forEach((lg, i) => {
      const lx = 30 + (i % 2) * 185;
      const ly = 336 + Math.floor(i / 2) * 18;
      svg += `<line x1="${lx}" y1="${ly - 4}" x2="${lx + 14}" y2="${ly - 4}" stroke="${lg.col}" stroke-width="2.5"/>`;
      svg += `<text x="${lx + 20}" y="${ly}" font-size="10" font-weight="${i === 0 ? "700" : "500"}" fill="#374151">${lg.label}</text>`;
    });

    // Right Panel: 0-100% Horizontal Ranking Bars (clean, zero vertical crossing lines)
    const bx0 = 626, bwMax = 212;
    svg += `<text x="468" y="24" font-size="12.5" font-weight="700" fill="#111827">B. Overall Zero-Shot Total Accuracy (0% - 100%)</text>`;

    for (const tick of [0, 25, 50, 75, 100]) {
      const tx = bx0 + (tick / 100) * bwMax;
      svg += `<line x1="${tx.toFixed(1)}" y1="48" x2="${tx.toFixed(1)}" y2="342" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${tx.toFixed(1)}" y="42" text-anchor="middle" font-size="9.8" fill="#6b7280">${tick}%</text>`;
    }

    DATA.liberoPlus.forEach((r, i) => {
      const gap = i >= 3 ? 14 : 0;
      const y = 52 + i * 24.5 + gap;
      const cy = y + 15;
      if (i === 3) {
        svg += `<line x1="472" y1="${y - 6}" x2="904" y2="${y - 6}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>`;
      }
      if (r.isOurs) {
        svg += `<rect x="470" y="${y}" width="436" height="22" rx="4" fill="#eff6ff"/>`;
      }
      const bw = (r.total / 100) * bwMax;
      const fill = r.isOurs ? "#1d4ed8" : (r.isBase ? "#475569" : (r.pretrain ? "#94a3b8" : "#cbd5e1"));
      const tag = r.pretrain ? " *" : "";
      svg += `<text x="${bx0 - 10}" y="${cy}" text-anchor="end" font-size="10.6" font-weight="${r.isOurs || r.isBase ? "700" : "500"}" fill="${r.isOurs ? "#1d4ed8" : "#374151"}">${esc(r.method + tag)}</text>`;
      svg += `<rect class="tip-node" data-src="plus" data-idx="${i}" x="${bx0}" y="${y + 4}" width="${bw.toFixed(1)}" height="14" rx="2.5" fill="${fill}"/>`;
      svg += `<text x="${(bx0 + bw + 6).toFixed(1)}" y="${cy}" font-size="10.4" font-weight="${r.isOurs ? "700" : "500"}" fill="${r.isOurs ? "#1d4ed8" : "#1f2937"}">${r.total.toFixed(1)}%</text>`;
    });

    svg += `<text x="472" y="360" font-size="9.6" fill="#6b7280">* Top 3 rows use extra embodied pretraining; bottom 8 rows use none.</text>`;
    svg += `</svg>`;
    document.getElementById("liberoplus-chart").innerHTML = svg;
  }

  /* =========================================================================
   * Figure 3: RoboCasa GR-1 Tabletop & FCCA Point Tracking (0-Based Columns)
   * ========================================================================= */
  function renderRobocasaAndTrackingChart() {
    const W = 920;
    const H = 336;
    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="RoboCasa GR-1 Tabletop and Point Tracking Results">`;

    // Panel A: RoboCasa 7-Method Vertical Column Chart (0% to 65%)
    const lx0 = 52, lx1 = 456, ly0 = 58, ly1 = 286;
    const lhMax = ly1 - ly0;
    svg += `<text x="52" y="24" font-size="12.5" font-weight="700" fill="#111827">A. RoboCasa GR-1 Tabletop (24 Tasks, Avg. %)</text>`;

    for (const yt of [0, 20, 40, 60]) {
      const py = ly1 - (yt / 65) * lhMax;
      svg += `<line x1="${lx0}" y1="${py.toFixed(1)}" x2="${lx1}" y2="${py.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${lx0 - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#6b7280">${yt}%</text>`;
    }

    DATA.robocasaSummary.forEach((r, i) => {
      const cx = 84 + i * 56;
      const bh = (r.avg / 65) * lhMax;
      const fill = r.isOurs ? "#1d4ed8" : (r.isBase ? "#475569" : "#cbd5e1");
      svg += `<rect class="tip-node" data-src="rc" data-idx="${i}" x="${cx - 16}" y="${(ly1 - bh).toFixed(1)}" width="32" height="${bh.toFixed(1)}" rx="3" fill="${fill}"/>`;
      svg += `<text x="${cx}" y="${(ly1 - bh - 7).toFixed(1)}" text-anchor="middle" font-size="10.4" font-weight="${r.isOurs ? "700" : "600"}" fill="${r.isOurs ? "#1d4ed8" : "#1f2937"}">${r.avg.toFixed(1)}</text>`;
      svg += `<text x="${cx}" y="${ly1 + 18}" text-anchor="middle" font-size="9.8" font-weight="${r.isOurs || r.isBase ? "700" : "500"}" fill="${r.isOurs ? "#1d4ed8" : "#374151"}">${esc(r.short)}</text>`;
      if (r.isOurs) {
        svg += `<text x="${cx}" y="${(ly1 - bh - 23).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">+9.1% vs. Base</text>`;
      }
    });

    // Panel B: FCCA Effect on 2D Point Tracking (10,000 LIBERO-10 Samples)
    svg += `<text x="516" y="24" font-size="12.5" font-weight="700" fill="#111827">B. Effect of FCCA on 2D Point Tracking Accuracy</text>`;

    // Left sub-axis: Trajectory Error in pixels (0 to 4.5 px, lower is better)
    const tx0 = 532, tx1 = 758;
    for (const yt of [0, 1.5, 3.0, 4.5]) {
      const py = ly1 - (yt / 4.5) * lhMax;
      svg += `<line x1="${tx0}" y1="${py.toFixed(1)}" x2="${tx1}" y2="${py.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${tx0 - 6}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="9.8" fill="#6b7280">${yt.toFixed(1)}px</text>`;
    }

    const errMetrics = [
      { label: "ATE-all ↓", wo: 1.2, w: 0.9 },
      { label: "ATE-moving ↓", wo: 3.8, w: 2.3 },
      { label: "Median TE ↓", wo: 3.7, w: 2.1 }
    ];
    errMetrics.forEach((m, i) => {
      const cx = 572 + i * 74;
      const h1 = (m.wo / 4.5) * lhMax;
      const h2 = (m.w / 4.5) * lhMax;
      svg += `<rect x="${cx - 22}" y="${(ly1 - h1).toFixed(1)}" width="20" height="${h1.toFixed(1)}" rx="2.5" fill="#cbd5e1"/>`;
      svg += `<rect x="${cx + 2}" y="${(ly1 - h2).toFixed(1)}" width="20" height="${h2.toFixed(1)}" rx="2.5" fill="#1d4ed8"/>`;
      svg += `<text x="${cx - 12}" y="${(ly1 - h1 - 6).toFixed(1)}" text-anchor="middle" font-size="9.6" fill="#475569">${m.wo.toFixed(1)}</text>`;
      svg += `<text x="${cx + 12}" y="${(ly1 - h2 - 6).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">${m.w.toFixed(1)}</text>`;
      svg += `<text x="${cx}" y="${ly1 + 18}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#374151">${m.label}</text>`;
    });

    // Right sub-axis: Survival@10px (0% to 100%, higher is better)
    const sxA = 804, sxB = 898;
    for (const yt of [0, 50, 100]) {
      const py = ly1 - (yt / 100) * lhMax;
      svg += `<line x1="${sxA}" y1="${py.toFixed(1)}" x2="${sxB}" y2="${py.toFixed(1)}" stroke="#e5e7eb" stroke-width="1"/>`;
      svg += `<text x="${sxA - 5}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" font-size="9.6" fill="#6b7280">${yt}%</text>`;
    }
    const sh1 = (78.0 / 100) * lhMax;
    const sh2 = (95.3 / 100) * lhMax;
    const scx = 852;
    svg += `<rect x="${scx - 24}" y="${(ly1 - sh1).toFixed(1)}" width="21" height="${sh1.toFixed(1)}" rx="2.5" fill="#cbd5e1"/>`;
    svg += `<rect x="${scx + 3}" y="${(ly1 - sh2).toFixed(1)}" width="21" height="${sh2.toFixed(1)}" rx="2.5" fill="#1d4ed8"/>`;
    svg += `<text x="${scx - 13.5}" y="${(ly1 - sh1 - 6).toFixed(1)}" text-anchor="middle" font-size="9.6" fill="#475569">78.0</text>`;
    svg += `<text x="${scx + 13.5}" y="${(ly1 - sh2 - 6).toFixed(1)}" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1d4ed8">95.3</text>`;
    svg += `<text x="${scx}" y="${ly1 + 18}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#374151">Survival@10px ↑</text>`;

    svg += `</svg>`;
    document.getElementById("robocasa-chart").innerHTML = svg;
  }

  /* =========================================================================
   * Collapsible Full Paper Tables & Interactive Rollout Video Showcase
   * ========================================================================= */
  function populateTables() {
    document.getElementById("libero-tbody").innerHTML = DATA.libero.map(r => `
      <tr class="${r.isOurs ? "ours-row" : ""}">
        <td>${esc(r.group)}</td>
        <td>${esc(r.method)} <span style="color:#6b7280;font-size:0.76rem">(${esc(r.venue)})</span></td>
        <td class="${r.spatial >= 99.4 ? "best-val" : ""}">${r.spatial.toFixed(1)}</td>
        <td class="${r.object >= 100.0 ? "best-val" : ""}">${r.object.toFixed(1)}</td>
        <td class="${r.goal >= 99.4 ? "best-val" : ""}">${r.goal.toFixed(1)}</td>
        <td class="${r.long >= 98.5 ? "best-val" : ""}">${r.long.toFixed(1)}</td>
        <td class="${r.avg >= 98.8 ? "best-val" : ""}">${r.avg.toFixed(1)}</td>
      </tr>
    `).join("");

    document.getElementById("liberoplus-tbody").innerHTML = DATA.liberoPlus.map(r => `
      <tr class="${r.isOurs ? "ours-row" : ""}">
        <td>${esc(r.method)}</td>
        <td>${r.pretrain ? "Yes" : "No"}</td>
        <td class="${r.camera >= 70.4 ? "best-val" : ""}">${r.camera.toFixed(1)}</td>
        <td class="${r.robot >= 67.9 || (r.isOurs && !r.pretrain) ? "best-val" : ""}">${r.robot.toFixed(1)}</td>
        <td class="${r.lang >= 94.0 ? "best-val" : ""}">${r.lang.toFixed(1)}</td>
        <td>${r.light.toFixed(1)}</td>
        <td class="${r.bg >= 96.2 ? "best-val" : ""}">${r.bg.toFixed(1)}</td>
        <td>${r.noise.toFixed(1)}</td>
        <td>${r.layout.toFixed(1)}</td>
        <td class="${r.total >= 80.5 ? "best-val" : ""}">${r.total.toFixed(1)}</td>
      </tr>
    `).join("");

    document.getElementById("robocasa-tbody").innerHTML =
      `<tr class="ours-row"><td colspan="2">24-Task Average</td><td>47.8</td><td class="best-val">56.9</td><td>+9.1</td></tr>` +
      DATA.robocasaPerTask.map(t => {
        const d = (t.ours - t.base).toFixed(1);
        return `<tr>
          <td colspan="2">${esc(t.task)}</td>
          <td>${t.base.toFixed(1)}</td>
          <td class="${t.ours >= t.base ? "best-val" : ""}">${t.ours.toFixed(1)}</td>
          <td>${t.ours >= t.base ? "+" : ""}${d}</td>
        </tr>`;
      }).join("");
  }

  function renderVideos() {
    const container = document.getElementById("video-showcase-body");
    document.querySelectorAll("[data-video-suite]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-video-suite") === activeDemoSuite);
    });

    if (activeDemoSuite === "libero") {
      container.innerHTML = `<div class="video-pairs-grid">${DATA.videos.liberoPairs.map(p => `
        <div class="pair-column">
          <div class="pair-task-label">${esc(p.task)}</div>
          <div class="vid-wrap">
            <video src="${esc(p.stdSrc)}" autoplay loop muted playsinline preload="metadata"></video>
            <span class="vid-badge">LIBERO</span>
          </div>
          <div class="vid-wrap">
            <video src="${esc(p.oodSrc)}" autoplay loop muted playsinline preload="metadata"></video>
            <span class="vid-badge ood">LIBERO-Plus (Zero-Shot OOD)</span>
          </div>
        </div>
      `).join("")}</div>`;
    } else {
      container.innerHTML = `<div class="robocasa-video-grid">${DATA.videos.robocasa.map(v => `
        <div class="robocasa-card">
          <div class="vid-wrap" style="border-radius:0">
            <video src="${esc(v.src)}" autoplay loop muted playsinline preload="metadata" style="aspect-ratio:4/3"></video>
            <span class="vid-badge ood">Egocentric Head Cam</span>
          </div>
          <div class="robocasa-caption">
            <span>${esc(v.task)}</span>
          </div>
        </div>
      `).join("")}</div>`;
    }
  }

  function bindTooltips() {
    document.querySelectorAll(".tip-node").forEach(node => {
      node.addEventListener("mouseenter", evt => {
        const src = node.getAttribute("data-src");
        const idx = Number(node.getAttribute("data-idx"));
        if (src === "libero") {
          const r = DATA.libero[idx];
          showTip(evt, `${r.method} (${r.venue})`, [
            ["Paradigm", r.group],
            ["Spatial / Object", `${r.spatial.toFixed(1)}% / ${r.object.toFixed(1)}%`],
            ["Goal / Long", `${r.goal.toFixed(1)}% / ${r.long.toFixed(1)}%`],
            ["4-Suite Average", `${r.avg.toFixed(1)}%`]
          ]);
        } else if (src === "plus") {
          const r = DATA.liberoPlus[idx];
          showTip(evt, r.method, [
            ["Extra Pretraining", r.pretrain ? "Yes" : "No"],
            ["Camera / Robot", `${r.camera.toFixed(1)}% / ${r.robot.toFixed(1)}%`],
            ["Language / Light", `${r.lang.toFixed(1)}% / ${r.light.toFixed(1)}%`],
            ["BG / Noise / Layout", `${r.bg.toFixed(1)}% / ${r.noise.toFixed(1)}% / ${r.layout.toFixed(1)}%`],
            ["Zero-Shot Total", `${r.total.toFixed(1)}%`]
          ]);
        } else if (src === "rc") {
          const r = DATA.robocasaSummary[idx];
          const diff = (r.avg - 47.8).toFixed(1);
          showTip(evt, r.method, [
            ["24-Task Average", `${r.avg.toFixed(1)}%`],
            ["vs. StarVLA-GR00T", `${r.avg >= 47.8 ? "+" : ""}${diff}%`]
          ]);
        }
      });
      node.addEventListener("mousemove", moveTip);
      node.addEventListener("mouseleave", hideTip);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLiberoChart();
    renderLiberoPlusChart();
    renderRobocasaAndTrackingChart();
    populateTables();
    renderVideos();
    bindTooltips();

    document.getElementById("bibtex-code").textContent = DATA.bibtex;

    document.querySelectorAll("[data-video-suite]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDemoSuite = btn.getAttribute("data-video-suite");
        renderVideos();
      });
    });

    const copyBtn = document.getElementById("copy-bibtex-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(DATA.bibtex).then(() => {
          copyBtn.textContent = "Copied!";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
        });
      });
    }
  });
})();
