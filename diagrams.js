// ============================================================================
// ANNA.EXE — Bespoke Technical SVG Diagrams & Empirical Charts
// Pure vanilla SVG generation · Zero external chart libraries
// ============================================================================

window.DIAGRAMS = (() => {
  const NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs = {}, text) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // --------------------------------------------------------------------------
  // 1. DevFlow — Interactive 3-Tier Container & CI Architecture Schematic
  // --------------------------------------------------------------------------
  function mountDevFlowDiagram(container) {
    const layers = {
      frontend: {
        title: "devflow-frontend (Nginx 1.27 + React 18 / TS)",
        detail: "Host :5173 → Container :80 · Serves Vite SPA bundle, security headers, Gzip, and proxies /api/ requests to backend:8000."
      },
      backend: {
        title: "devflow-backend (FastAPI 0.115 + Python 3.12)",
        detail: "Host :8000 · Auto-runs Alembic migrations on startup, enforces HS256 JWT auth & per-user ownership, validates deployment state transitions."
      },
      database: {
        title: "devflow-postgres (PostgreSQL 15 Alpine)",
        detail: "Host :5432 · Persistent Docker volume for users, projects, and deployments tables with pg_isready healthcheck."
      },
      ci: {
        title: "GitHub Actions CI (.github/workflows/ci.yml)",
        detail: "Runs on push/PR to main: 35 backend pytest tests (isolated SQLite), 10 frontend unit tests + tsc + Vite build, and Docker Compose/Buildx validation."
      },
      planned: {
        title: "Planned Roadmap (Not Yet Implemented)",
        detail: "Future milestone: GitHub OAuth/webhooks, async build & hosting orchestration, and Terraform IaC definitions (infrastructure/terraform/)."
      }
    };

    const toolbar = document.createElement("div");
    toolbar.className = "visual-toolbar";
    toolbar.innerHTML = `
      <span class="mono-label">ARCHITECTURE // DOCKER COMPOSE STACK</span>
      <span class="mono-muted">Click or focus any block to inspect</span>
    `;

    const frame = document.createElement("div");
    frame.className = "diagram-frame";

    const svg = svgEl("svg", {
      viewBox: "0 0 640 360",
      role: "img",
      "aria-label": "DevFlow three-tier containerized architecture diagram with GitHub Actions CI and clearly marked planned roadmap layer"
    });

    // Defs for crisp arrowheads
    const defs = svgEl("defs");
    const marker = svgEl("marker", {
      id: "df-arrow",
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    marker.append(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#848896" }));
    defs.append(marker);

    const markerAccent = svgEl("marker", {
      id: "df-arrow-accent",
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    markerAccent.append(svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#c8f547" }));
    defs.append(markerAccent);
    svg.append(defs);

    // Outer Docker Bridge Network boundary
    svg.append(svgEl("rect", {
      x: 14, y: 16, width: 612, height: 202, rx: 3,
      fill: "#111318", stroke: "#2d3140", "stroke-width": 1.2
    }));
    svg.append(svgEl("text", {
      x: 26, y: 35, fill: "#848896",
      "font-family": "JetBrains Mono, monospace", "font-size": 10
    }, "DOCKER BRIDGE NETWORK · devflow-network (IMPLEMENTED)"));

    // Arrows between containers (wide 44px gaps so labels never touch borders)
    const arrows = [
      { x1: 192, y1: 122, x2: 228, y2: 122, label: "/api/" },
      { x1: 412, y1: 122, x2: 448, y2: 122, label: ":5432" }
    ];
    arrows.forEach(a => {
      svg.append(svgEl("line", {
        x1: a.x1, y1: a.y1, x2: a.x2, y2: a.y2,
        stroke: "#c8f547", "stroke-width": 1.5, "marker-end": "url(#df-arrow-accent)"
      }));
      svg.append(svgEl("text", {
        x: (a.x1 + a.x2) / 2, y: a.y1 - 10, "text-anchor": "middle",
        fill: "#b8bac4", "font-family": "JetBrains Mono, monospace", "font-size": 9
      }, a.label));
    });

    // Helper for interactive architecture blocks
    const blocks = [];
    function addBlock(key, cfg) {
      const g = svgEl("g", {
        tabindex: 0,
        role: "button",
        "aria-label": layers[key].title,
        style: "cursor:pointer"
      });
      const rect = svgEl("rect", {
        x: cfg.x, y: cfg.y, width: cfg.w, height: cfg.h, rx: 3,
        fill: cfg.fill || "#161921",
        stroke: cfg.stroke || "#343847",
        "stroke-width": 1.3,
        "stroke-dasharray": cfg.dashed ? "5 4" : "none"
      });
      g.append(rect);

      // Top status tag inside block
      g.append(svgEl("text", {
        x: cfg.x + 12, y: cfg.y + 20,
        fill: cfg.tagColor || "#c8f547",
        "font-family": "JetBrains Mono, monospace", "font-size": 9.5, "font-weight": 600
      }, cfg.tag));

      // Title
      g.append(svgEl("text", {
        x: cfg.x + 12, y: cfg.y + 40,
        fill: "#eeede7",
        "font-family": "Space Grotesk, sans-serif", "font-size": 13.5, "font-weight": 600
      }, cfg.title));

      // Detail lines
      cfg.lines.forEach((line, idx) => {
        g.append(svgEl("text", {
          x: cfg.x + 12, y: cfg.y + 59 + idx * 16,
          fill: "#9ea2b0",
          "font-family": "JetBrains Mono, monospace", "font-size": 9.5
        }, line));
      });

      g.dataset.key = key;
      blocks.push({ key, g, rect, baseStroke: cfg.stroke || "#343847" });
      svg.append(g);
    }

    // 3 implemented containers
    addBlock("frontend", {
      x: 26, y: 52, w: 162, h: 148,
      tag: "CONTAINER · :5173→80",
      title: "Frontend + Nginx",
      lines: ["React 18 + TS 5", "Vite + Recharts", "Nginx reverse proxy", "JWT interceptors"]
    });

    addBlock("backend", {
      x: 232, y: 52, w: 176, h: 148,
      tag: "CONTAINER · :8000",
      title: "FastAPI Control Plane",
      lines: ["Python 3.12 + Uvicorn", "JWT Auth + bcrypt", "State machine API", "Auto Alembic migrate"]
    });

    addBlock("database", {
      x: 452, y: 52, w: 162, h: 148,
      tag: "CONTAINER · :5432",
      title: "PostgreSQL 15",
      lines: ["SQLAlchemy 2.0 ORM", "Persistent volume", "pg_isready check", "UTC timestamps"]
    });

    // Bottom Row: Implemented CI + Planned Roadmap
    addBlock("ci", {
      x: 14, y: 236, w: 300, h: 110,
      tag: "VERIFIED CI · GITHUB ACTIONS",
      tagColor: "#6dc3e6",
      stroke: "#2d4c5c",
      title: "Automated Verification",
      lines: ["35 backend pytest (SQLite)", "10 frontend unit tests + tsc", "Docker Compose & Buildx check"]
    });

    addBlock("planned", {
      x: 330, y: 236, w: 296, h: 110,
      tag: "PLANNED ROADMAP · NOT BUILT YET",
      tagColor: "#e4a64a",
      fill: "#141310",
      stroke: "#7d5b28",
      dashed: true,
      title: "Live Build & Cloud IaC",
      lines: ["GitHub OAuth & webhooks", "Async PaaS build worker", "Terraform / AWS provisioning"]
    });

    frame.append(svg);

    const readout = document.createElement("div");
    readout.className = "diagram-readout";
    readout.setAttribute("aria-live", "polite");

    function selectLayer(key) {
      const info = layers[key];
      blocks.forEach(b => {
        const active = b.key === key;
        b.rect.setAttribute("stroke", active ? "#c8f547" : b.baseStroke);
        b.rect.setAttribute("stroke-width", active ? "2" : "1.3");
      });
      readout.innerHTML = "";
      const strong = document.createElement("strong");
      strong.textContent = info.title + " — ";
      readout.append(strong, document.createTextNode(info.detail));
    }

    blocks.forEach(b => {
      b.g.addEventListener("click", () => selectLayer(b.key));
      b.g.addEventListener("focus", () => selectLayer(b.key));
      b.g.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectLayer(b.key);
        }
      });
    });

    selectLayer("backend");

    const caption = document.createElement("div");
    caption.className = "visual-caption";
    caption.innerHTML = `
      <span>Source: devflow-cloud-deployment-platform/README.md</span>
      <span>Solid = Implemented · Dashed = Planned</span>
    `;

    container.append(toolbar, frame, readout, caption);
  }

  // --------------------------------------------------------------------------
  // 2. gem5 — Real Empirical Latency / Throughput Chart + 8×8 Mesh_XY View
  // Plotted verbatim from experiment_results/*.csv
  // --------------------------------------------------------------------------
  function mountGem5Diagram(container, dataset) {
    let mode = "latency"; // "latency" | "throughput" | "mesh"

    const toolbar = document.createElement("div");
    toolbar.className = "visual-toolbar";

    const label = document.createElement("span");
    label.className = "mono-label";
    label.textContent = "EMPIRICAL DATA // 64-CORE 8×8 MESH_XY";

    const switcher = document.createElement("div");
    switcher.className = "chart-switch";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Switch gem5 visual view");

    const views = [
      { id: "latency", text: "Latency (CSV)" },
      { id: "throughput", text: "Throughput (CSV)" },
      { id: "mesh", text: "8×8 Mesh" }
    ];

    const buttons = views.map(v => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = v.text;
      btn.setAttribute("aria-pressed", String(v.id === mode));
      btn.addEventListener("click", () => {
        mode = v.id;
        buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        render();
      });
      switcher.append(btn);
      return btn;
    });

    toolbar.append(label, switcher);

    const frame = document.createElement("div");
    frame.className = "diagram-frame";

    const readout = document.createElement("div");
    readout.className = "diagram-readout";
    readout.setAttribute("aria-live", "polite");

    const metrics = document.createElement("div");
    metrics.className = "gem5-metrics-strip";
    metrics.innerHTML = `
      <div class="metric-cell"><span class="metric-val">64 cores</span><span class="metric-lbl">8×8 Mesh_XY · 4 VCs/vnet</span></div>
      <div class="metric-cell"><span class="metric-val">18.6×</span><span class="metric-lbl">Latency @ 0.20 inj. rate</span></div>
      <div class="metric-cell"><span class="metric-val">10M cycles</span><span class="metric-lbl">20 rates (0.02–0.40)</span></div>
    `;

    const caption = document.createElement("div");
    caption.className = "visual-caption";
    caption.innerHTML = `
      <span>Logged from experiment_results/*.csv (gem5 Garnet_standalone)</span>
      <span>Hover or focus points for exact values</span>
    `;

    function renderLineChart(metricKey) {
      const isLat = metricKey === "latency";
      const W = 600, H = 275;
      const pad = { top: 28, right: 24, bottom: 42, left: 66 };
      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      const maxY = isLat ? 800000 : 250000;
      const yTicks = isLat
        ? [0, 200000, 400000, 600000, 800000]
        : [0, 60000, 120000, 180000, 240000];

      const xPos = rate => pad.left + ((rate - 0.02) / (0.40 - 0.02)) * plotW;
      const yPos = val => pad.top + plotH - (val / maxY) * plotH;

      const svg = svgEl("svg", {
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": isLat
          ? "Average packet latency versus injection rate comparing baseline XY routing and Trojan routing"
          : "Packets received versus injection rate comparing baseline XY, Trojan routing, and fixed-East misrouting"
      });

      // Horizontal gridlines & Y ticks
      yTicks.forEach(t => {
        const y = yPos(t);
        svg.append(svgEl("line", {
          x1: pad.left, y1: y, x2: W - pad.right, y2: y,
          stroke: "#1f222c", "stroke-width": 1
        }));
        const lbl = t === 0 ? "0" : (t / 1000) + "k";
        svg.append(svgEl("text", {
          x: pad.left - 10, y: y + 3.5, "text-anchor": "end",
          fill: "#848896", "font-family": "JetBrains Mono, monospace", "font-size": 9.5
        }, lbl));
      });

      // X ticks
      [0.02, 0.10, 0.20, 0.30, 0.40].forEach(r => {
        const x = xPos(r);
        svg.append(svgEl("line", {
          x1: x, y1: pad.top, x2: x, y2: H - pad.bottom,
          stroke: "#1a1d26", "stroke-width": 1, "stroke-dasharray": "2 4"
        }));
        svg.append(svgEl("text", {
          x, y: H - pad.bottom + 16, "text-anchor": "middle",
          fill: "#848896", "font-family": "JetBrains Mono, monospace", "font-size": 9.5
        }, r.toFixed(2)));
      });

      // Axes
      svg.append(svgEl("line", {
        x1: pad.left, y1: H - pad.bottom, x2: W - pad.right, y2: H - pad.bottom,
        stroke: "#343847", "stroke-width": 1.2
      }));
      svg.append(svgEl("line", {
        x1: pad.left, y1: pad.top, x2: pad.left, y2: H - pad.bottom,
        stroke: "#343847", "stroke-width": 1.2
      }));

      // Axis titles
      svg.append(svgEl("text", {
        x: pad.left + plotW / 2, y: H - 6, "text-anchor": "middle",
        fill: "#9ea2b0", "font-family": "JetBrains Mono, monospace", "font-size": 10
      }, "Injection Rate (packets / node / cycle)"));

      svg.append(svgEl("text", {
        x: 14, y: pad.top + plotH / 2, "text-anchor": "middle",
        transform: `rotate(-90 14 ${pad.top + plotH / 2})`,
        fill: "#9ea2b0", "font-family": "JetBrains Mono, monospace", "font-size": 10
      }, isLat ? "Avg Packet Latency (ticks)" : "Packets Received"));

      // Series paths
      const series = isLat
        ? [
            { key: "baseLat", label: "Baseline XY", color: "#6dc3e6", dash: "" },
            { key: "trojLat", label: "Trojan Routing", color: "#e56d67", dash: "" }
          ]
        : [
            { key: "baseRecv", label: "Baseline XY", color: "#6dc3e6", dash: "" },
            { key: "trojRecv", label: "Trojan Routing", color: "#e56d67", dash: "" },
            { key: "eastRecv", label: "Fixed-East Misroute", color: "#e4a64a", dash: "4 3" }
          ];

      series.forEach(s => {
        const d = dataset
          .map((pt, i) => `${i === 0 ? "M" : "L"} ${xPos(pt.rate).toFixed(1)} ${yPos(pt[s.key]).toFixed(1)}`)
          .join(" ");
        svg.append(svgEl("path", {
          d, fill: "none", stroke: s.color, "stroke-width": 2,
          "stroke-dasharray": s.dash || "none"
        }));
      });

      // Legend at top
      let lx = pad.left;
      series.forEach(s => {
        svg.append(svgEl("line", {
          x1: lx, y1: 12, x2: lx + 16, y2: 12,
          stroke: s.color, "stroke-width": 2.2, "stroke-dasharray": s.dash || "none"
        }));
        svg.append(svgEl("text", {
          x: lx + 22, y: 15.5, fill: "#b8bac4",
          "font-family": "JetBrains Mono, monospace", "font-size": 9.5
        }, s.label));
        lx += s.label.length * 6.4 + 42;
      });

      // Interactive hover/focus columns for each injection rate
      const guide = svgEl("line", {
        x1: xPos(0.20), y1: pad.top, x2: xPos(0.20), y2: H - pad.bottom,
        stroke: "#c8f547", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0.75
      });
      svg.append(guide);

      const dotNodes = series.map(s => {
        const c = svgEl("circle", { r: 4, fill: s.color, stroke: "#090a0d", "stroke-width": 1.5 });
        svg.append(c);
        return { series: s, el: c };
      });

      function focusPoint(pt) {
        const x = xPos(pt.rate);
        guide.setAttribute("x1", x);
        guide.setAttribute("x2", x);
        dotNodes.forEach(({ series: s, el }) => {
          el.setAttribute("cx", x);
          el.setAttribute("cy", yPos(pt[s.key]));
        });

        readout.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = `Rate ${pt.rate.toFixed(2)} — `;
        if (isLat) {
          const ratio = (pt.trojLat / pt.baseLat).toFixed(1);
          readout.append(
            strong,
            document.createTextNode(
              `Baseline XY: ${Math.round(pt.baseLat).toLocaleString()} ticks · Trojan: ${Math.round(pt.trojLat).toLocaleString()} ticks (${ratio}×)`
            )
          );
        } else {
          readout.append(
            strong,
            document.createTextNode(
              `Baseline: ${pt.baseRecv.toLocaleString()} pkts · Trojan: ${pt.trojRecv.toLocaleString()} pkts · Fixed-East: ${pt.eastRecv.toLocaleString()} pkts`
            )
          );
        }
      }

      const sliceW = plotW / dataset.length;
      dataset.forEach(pt => {
        const hit = svgEl("rect", {
          x: xPos(pt.rate) - sliceW / 2,
          y: pad.top,
          width: sliceW,
          height: plotH,
          fill: "transparent",
          tabindex: 0,
          role: "button",
          "aria-label": `Inspect injection rate ${pt.rate.toFixed(2)}`,
          style: "cursor:crosshair"
        });
        hit.addEventListener("mouseenter", () => focusPoint(pt));
        hit.addEventListener("focus", () => focusPoint(pt));
        hit.addEventListener("click", () => focusPoint(pt));
        svg.append(hit);
      });

      focusPoint(dataset.find(d => d.rate === 0.20) || dataset[9]);
      return svg;
    }

    function renderMeshSchematic() {
      const W = 600, H = 275;
      const svg = svgEl("svg", {
        viewBox: `0 0 ${W} ${H}`,
        role: "img",
        "aria-label": "8 by 8 Mesh_XY Network-on-Chip topology schematic showing normal XY routing path versus Trojan-deflected routing path"
      });

      const cols = 8, rows = 8;
      const startX = 48, startY = 34, stepX = 36, stepY = 29;

      // Grid links
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = startX + c * stepX;
          const y = startY + r * stepY;
          if (c < cols - 1) {
            svg.append(svgEl("line", { x1: x, y1: y, x2: x + stepX, y2: y, stroke: "#252936", "stroke-width": 1.2 }));
          }
          if (r < rows - 1) {
            svg.append(svgEl("line", { x1: x, y1: y, x2: x, y2: y + stepY, stroke: "#252936", "stroke-width": 1.2 }));
          }
        }
      }

      // Illustrative XY path (1,1) -> (5,1) -> (5,5)
      const xyPath = [
        [1, 1], [2, 1], [3, 1], [4, 1], [5, 1],
        [5, 2], [5, 3], [5, 4], [5, 5]
      ].map(([c, r], i) => `${i === 0 ? "M" : "L"} ${startX + c * stepX} ${startY + r * stepY}`).join(" ");
      svg.append(svgEl("path", { d: xyPath, fill: "none", stroke: "#6dc3e6", "stroke-width": 2.4 }));

      // Illustrative Trojan deflection at router (3,1) -> East/detour
      const trojPath = [
        [3, 1], [3, 2], [4, 2], [6, 2], [6, 4], [5, 4], [5, 5]
      ].map(([c, r], i) => `${i === 0 ? "M" : "L"} ${startX + c * stepX} ${startY + r * stepY}`).join(" ");
      svg.append(svgEl("path", {
        d: trojPath, fill: "none", stroke: "#e56d67", "stroke-width": 2.2, "stroke-dasharray": "5 3"
      }));

      // 64 Routers
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = startX + c * stepX;
          const y = startY + r * stepY;
          const isSrc = c === 1 && r === 1;
          const isDst = c === 5 && r === 5;
          const isTrojan = c === 3 && r === 1;
          const fill = isTrojan ? "#e56d67" : (isSrc || isDst ? "#c8f547" : "#171a22");
          const stroke = isTrojan ? "#e56d67" : (isSrc || isDst ? "#c8f547" : "#3a4052");
          svg.append(svgEl("rect", {
            x: x - 5.5, y: y - 5.5, width: 11, height: 11, rx: 1.5,
            fill, stroke, "stroke-width": 1.2
          }));
        }
      }

      // Annotation block on right side of schematic
      const infoX = 355;
      svg.append(svgEl("text", {
        x: infoX, y: 50, fill: "#c8f547",
        "font-family": "JetBrains Mono, monospace", "font-size": 10.5, "font-weight": 600
      }, "8×8 MESH_XY SCHEMATIC"));

      const notes = [
        { y: 76, color: "#c8f547", text: "■ Source / Destination Routers" },
        { y: 98, color: "#6dc3e6", text: "━ Normal Deterministic XY Route" },
        { y: 120, color: "#e56d67", text: "╍ Hardware Trojan Misrouting" },
        { y: 158, color: "#9ea2b0", text: "Garnet Parameters:" },
        { y: 178, color: "#eeede7", text: "• 64 CPUs / 64 Directories" },
        { y: 196, color: "#eeede7", text: "• 4 VCs per Virtual Network" },
        { y: 214, color: "#eeede7", text: "• uniform_random · 10M cycles" },
        { y: 232, color: "#eeede7", text: "• Algo 1 (XY) vs Algo 2 (Trojan)" }
      ];
      notes.forEach(n => {
        svg.append(svgEl("text", {
          x: infoX, y: n.y, fill: n.color,
          "font-family": "JetBrains Mono, monospace", "font-size": 10
        }, n.text));
      });

      readout.innerHTML =
        "<strong>Topology Concept (Illustrative) — </strong>Deterministic XY routes along X then Y to prevent deadlock; Trojan-altered routing introduces congestion and path anomalies measurable in packet latency &amp; throughput.";

      return svg;
    }

    function render() {
      frame.replaceChildren(mode === "mesh" ? renderMeshSchematic() : renderLineChart(mode));
    }

    render();
    container.append(toolbar, frame, readout, metrics, caption);
  }

  return {
    mountDevFlowDiagram,
    mountGem5Diagram
  };
})();
