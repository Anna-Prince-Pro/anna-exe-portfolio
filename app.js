// ============================================================================
// ANNA.EXE — Portfolio Application Logic
// Modular vanilla JS · Accessible interactions · Reduced-motion compliant
// ============================================================================

(() => {
  const S = window.SITE;
  if (!S) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function h(tag, attrs = {}, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "dataset") {
        for (const [dk, dv] of Object.entries(v)) el.dataset[dk] = dv;
      } else if (k.startsWith("on") && typeof v === "function") {
        el.addEventListener(k.slice(2), v);
      } else {
        el.setAttribute(k, v === true ? "" : String(v));
      }
    }
    children.flat().forEach(c => {
      if (c === null || c === undefined || c === false) return;
      el.append(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return el;
  }

  function extLink(label, href, extraClass = "ext-link") {
    return h(
      "a",
      { class: extraClass, href, target: "_blank", rel: "noopener noreferrer" },
      label,
      h("span", { "aria-hidden": "true" }, " ↗")
    );
  }

  // --------------------------------------------------------------------------
  // 1. Hero Terminal Readout & Telemetry
  // --------------------------------------------------------------------------
  function initHero() {
    const typedEl = $("#typed-focus");
    const phrases = S.focusPhrases || [];
    if (typedEl && phrases.length) {
      if (reducedMotion) {
        typedEl.textContent = phrases[0];
      } else {
        let pIdx = 0;
        let charIdx = 0;
        let deleting = false;

        function tick() {
          const phrase = phrases[pIdx];
          charIdx += deleting ? -1 : 1;
          typedEl.textContent = phrase.slice(0, charIdx);

          let delay = deleting ? 28 : 54;
          if (!deleting && charIdx === phrase.length) {
            deleting = true;
            delay = 1900;
          } else if (deleting && charIdx === 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            delay = 320;
          }
          window.setTimeout(tick, delay);
        }
        tick();
      }
    }

    const telemetry = $("#hero-telemetry");
    if (telemetry) {
      S.heroTelemetry.forEach(item => {
        telemetry.append(
          h(
            "div",
            { class: "dossier-row" },
            h("dt", {}, item.label),
            h("dd", {}, item.value, h("small", {}, item.detail))
          )
        );
      });
    }
  }

  // --------------------------------------------------------------------------
  // 2. Featured Projects (Flagship Dossiers + Secondary Editorial Pair)
  // --------------------------------------------------------------------------
  const projectExpanders = new Map();

  function buildFlagshipProject(p) {
    const badgeClass = `badge badge-${p.badge.tone}`;

    // Tabs
    const tabList = h("div", { class: "tab-list", role: "tablist", "aria-label": `${p.title} sections` });
    const panelContainer = h("div", { class: "tab-panel", role: "tabpanel" });
    let activeTabId = p.tabs[0].id;

    function selectTab(tabId) {
      activeTabId = tabId;
      const tab = p.tabs.find(t => t.id === tabId) || p.tabs[0];
      $$("button", tabList).forEach(btn => {
        const selected = btn.dataset.tab === tab.id;
        btn.setAttribute("aria-selected", String(selected));
        btn.setAttribute("tabindex", selected ? "0" : "-1");
      });

      const list = h(
        "ul",
        { class: tab.planned ? "evidence-list is-planned" : "evidence-list" },
        tab.items.map(text => h("li", {}, text))
      );

      const children = [h("p", {}, tab.intro), list];
      if (tab.honestyNote) {
        children.push(
          h(
            "div",
            { class: "honesty-note" },
            h("strong", {}, "Current Status: "),
            tab.honestyNote.replace(/^Scope note:\s*/i, "")
          )
        );
      }

      panelContainer.id = `panel-${p.id}-${tab.id}`;
      panelContainer.setAttribute("aria-labelledby", `tab-${p.id}-${tab.id}`);
      panelContainer.replaceChildren(...children);
    }

    p.tabs.forEach((t, idx) => {
      const btn = h(
        "button",
        {
          id: `tab-${p.id}-${t.id}`,
          class: "tab-btn",
          type: "button",
          role: "tab",
          dataset: { tab: t.id },
          "aria-selected": String(idx === 0),
          "aria-controls": `panel-${p.id}-${t.id}`,
          onclick: () => selectTab(t.id),
          onkeydown: e => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            const nextIdx = (idx + dir + p.tabs.length) % p.tabs.length;
            const nextTab = p.tabs[nextIdx];
            selectTab(nextTab.id);
            $(`#tab-${p.id}-${nextTab.id}`)?.focus();
          }
        },
        t.label
      );
      tabList.append(btn);
    });
    selectTab(activeTabId);

    const linksRow = h(
      "div",
      { class: "project-links" },
      ...(p.links || []).map(l => extLink(l.label, l.href)),
      p.repoNote ? h("span", { class: "repo-meta" }, p.repoNote) : null
    );

    const narrative = h(
      "div",
      { class: "project-narrative" },
      h("h3", { class: "project-title" }, p.title),
      h("p", { class: "project-subtitle" }, p.summary),
      h("div", { class: "spec-strip", "aria-label": "Technologies used" }, p.stack.map(s => h("span", { class: "tech-tag" }, s))),
      h("div", { class: "dossier-tabs" }, tabList, panelContainer),
      linksRow
    );

    const visual = h("div", { class: "project-visual" });
    if (window.DIAGRAMS) {
      if (p.diagram === "devflow") window.DIAGRAMS.mountDevFlowDiagram(visual);
      if (p.diagram === "gem5") window.DIAGRAMS.mountGem5Diagram(visual, p.dataset);
    }

    return h(
      "article",
      { class: "project-flagship reveal", id: `p-${p.id}` },
      h(
        "div",
        { class: "project-flagship-head" },
        h("span", { class: "project-id-line" }, h("span", { class: "project-num" }, `PROJECT ${p.num}`), " / ", p.id.toUpperCase()),
        h("span", { class: badgeClass }, p.badge.text)
      ),
      h("div", { class: "project-flagship-body" }, narrative, visual)
    );
  }

  function buildSecondaryProject(p) {
    const badgeClass = `badge badge-${p.badge.tone}`;
    const expandId = `details-${p.id}`;

    const expandBody = h(
      "div",
      { class: "project-expand", id: expandId, hidden: true },
      h(
        "ul",
        { class: "evidence-list" },
        p.highlights.map(item => h("li", {}, item))
      )
    );

    const toggleBtn = h(
      "button",
      {
        class: "details-toggle",
        type: "button",
        "aria-expanded": "false",
        "aria-controls": expandId,
        onclick: () => setExpanded(expandBody.hidden)
      },
      "Inspect Implementation Details +"
    );

    function setExpanded(open) {
      expandBody.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.textContent = open ? "Hide Implementation Details −" : "Inspect Implementation Details +";
    }

    projectExpanders.set(p.id, () => setExpanded(true));

    const flowNodes = [];
    (p.flow || []).forEach((step, idx) => {
      if (idx > 0) flowNodes.push(h("span", { class: "flow-arrow", "aria-hidden": "true" }, "→"));
      flowNodes.push(h("span", { class: "flow-step" }, step));
    });

    const footerLinks = h(
      "div",
      { class: "project-links" },
      ...(p.links || []).map(l => extLink(l.label, l.href)),
      p.repoNote ? h("span", { class: "repo-meta" }, p.repoNote) : null
    );

    return h(
      "article",
      { class: "project-secondary reveal", id: `p-${p.id}` },
      h(
        "div",
        { class: "project-secondary-head" },
        h("span", { class: "project-id-line" }, h("span", { class: "project-num" }, `PROJECT ${p.num}`)),
        h("span", { class: badgeClass }, p.badge.text)
      ),
      h(
        "div",
        { class: "project-secondary-body" },
        h("h3", { class: "project-title" }, p.title),
        h("p", { class: "project-subtitle" }, p.summary),
        h("div", { class: "flow-rail", "aria-label": "Application architecture flow" }, flowNodes),
        h("div", { class: "spec-strip", "aria-label": "Technologies used" }, p.stack.map(s => h("span", { class: "tech-tag" }, s))),
        toggleBtn,
        expandBody,
        footerLinks
      )
    );
  }

  function renderProjects() {
    const container = $("#projects-container");
    if (!container) return;

    const flagships = S.projects.filter(p => p.tier === "flagship");
    const secondaries = S.projects.filter(p => p.tier === "secondary");

    flagships.forEach(p => container.append(buildFlagshipProject(p)));

    if (secondaries.length) {
      container.append(
        h(
          "div",
          { class: "projects-pair" },
          secondaries.map(buildSecondaryProject)
        )
      );
    }
  }

  // --------------------------------------------------------------------------
  // 3. Experience & Achievements
  // --------------------------------------------------------------------------
  function renderExperience() {
    const expList = $("#experience-list");
    if (expList) {
      S.experience.forEach(item => {
        expList.append(
          h(
            "article",
            { class: "exp-card reveal" },
            h(
              "div",
              { class: "exp-top" },
              h("div", {}, h("h4", { class: "exp-role" }, item.role), h("div", { class: "exp-org" }, item.organization)),
              h("span", { class: "exp-period" }, item.period)
            ),
            h("p", { class: "exp-summary" }, item.summary),
            item.credentials && item.credentials.length
              ? h(
                  "div",
                  { class: "exp-highlights", "aria-label": "Verified achievements" },
                  item.credentials.map(c => h("span", { class: "credential-pill" }, c))
                )
              : null,
            item.details && item.details.length
              ? h("ul", { class: "evidence-list" }, item.details.map(d => h("li", {}, d)))
              : null
          )
        );
      });
    }

    const filterBar = $("#honors-filters");
    const honorsList = $("#honors-list");
    if (!filterBar || !honorsList) return;

    const kinds = ["all", ...new Set(S.honors.map(item => item.kind))];
    let currentFilter = "all";

    function drawHonors() {
      const visible = currentFilter === "all" ? S.honors : S.honors.filter(item => item.kind === currentFilter);
      honorsList.replaceChildren(
        ...visible.map(item =>
          h(
            "li",
            { class: "honor-row" },
            h("span", { class: `honor-kind is-${item.kind}` }, item.label),
            h("span", { class: "honor-title" }, item.title),
            h("span", { class: "honor-note" }, item.outcome)
          )
        )
      );
    }

    kinds.forEach(kind => {
      const label = kind === "all" ? "All" : kind.charAt(0).toUpperCase() + kind.slice(1);
      const btn = h(
        "button",
        {
          class: "filter-btn",
          type: "button",
          "aria-pressed": String(kind === currentFilter),
          onclick: () => {
            currentFilter = kind;
            $$("button", filterBar).forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
            drawHonors();
          }
        },
        label
      );
      filterBar.append(btn);
    });

    drawHonors();
  }

  // --------------------------------------------------------------------------
  // 4. Engineering Lab (Interactive SVG Systems Map + Notebook Entries)
  // --------------------------------------------------------------------------
  function renderLab() {
    const svg = $("#systems-graph");
    const inspector = $("#node-inspector");
    if (svg && inspector && S.labNodes.length) {
      const NS = "http://www.w3.org/2000/svg";
      const mk = (tag, attrs = {}) => {
        const el = document.createElementNS(NS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
        return el;
      };

      const nodeById = Object.fromEntries(S.labNodes.map(n => [n.id, n]));
      const seenEdges = new Set();
      const edgeEls = [];

      S.labNodes.forEach(n => {
        n.to.forEach(targetId => {
          const key = [n.id, targetId].sort().join("--");
          if (seenEdges.has(key) || !nodeById[targetId]) return;
          seenEdges.add(key);
          const target = nodeById[targetId];
          const line = mk("line", {
            x1: n.x,
            y1: n.y,
            x2: target.x,
            y2: target.y,
            class: "graph-edge",
            "data-a": n.id,
            "data-b": targetId
          });
          edgeEls.push(line);
          svg.append(line);
        });
      });

      const nodeEls = [];

      function selectNode(node) {
        nodeEls.forEach(g => g.classList.toggle("is-selected", g.dataset.id === node.id));
        edgeEls.forEach(line => {
          const linked = line.dataset.a === node.id || line.dataset.b === node.id;
          line.classList.toggle("is-linked", linked);
        });

        inspector.replaceChildren(
          h("span", { class: "inspector-kicker" }, `DOMAIN // ${node.id.toUpperCase()}`),
          h("h3", {}, node.label),
          h("p", { class: "inspector-desc" }, node.description),
          h("ul", { class: "inspector-list" }, node.items.map(item => h("li", {}, item)))
        );
      }

      S.labNodes.forEach(node => {
        const g = mk("g", {
          class: "graph-node",
          tabindex: 0,
          role: "button",
          "aria-label": `${node.label}: inspect connected work`,
          "data-id": node.id,
          transform: `translate(${node.x} ${node.y})`
        });

        g.append(mk("circle", { r: 16, class: "node-ring" }));
        g.append(mk("circle", { r: 5, class: "node-core" }));

        const labelY = node.y > 220 ? 32 : -24;
        const txt = mk("text", { y: labelY, "text-anchor": "middle" });
        txt.textContent = node.label;
        g.append(txt);

        g.addEventListener("click", () => selectNode(node));
        g.addEventListener("focus", () => selectNode(node));
        g.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectNode(node);
          }
        });

        nodeEls.push(g);
        svg.append(g);
      });

      selectNode(S.labNodes[0]);
    }

    const notebook = $("#lab-notebook");
    if (notebook) {
      S.labEntries.forEach(entry => {
        notebook.append(
          h(
            "article",
            { class: "notebook-entry reveal", id: `lab-${entry.code.toLowerCase()}` },
            h(
              "div",
              { class: "notebook-top" },
              h("span", { class: "exp-code" }, entry.code),
              h("span", { class: "mono-muted" }, entry.tag)
            ),
            h("h4", {}, entry.title),
            h("p", { class: "notebook-summary" }, entry.summary),
            entry.note ? h("p", { class: "notebook-note" }, entry.note) : null,
            h(
              "div",
              { class: "notebook-foot" },
              h("div", { class: "spec-strip" }, entry.stack.map(s => h("span", { class: "tech-tag" }, s))),
              entry.href ? extLink(entry.linkLabel || "Code", entry.href) : null
            )
          )
        );
      });
    }
  }

  // --------------------------------------------------------------------------
  // 5. About & Archive
  // --------------------------------------------------------------------------
  function renderAboutAndArchive() {
    const bioEl = $("#about-bio");
    if (bioEl && S.about) {
      S.about.paragraphs.forEach(p => bioEl.append(h("p", {}, p)));
      if (S.about.principles && S.about.principles.length) {
        bioEl.append(
          h(
            "div",
            { class: "principles-list" },
            S.about.principles.map(pr =>
              h("div", { class: "principle-item" }, h("strong", {}, pr.title), h("span", {}, pr.text))
            )
          )
        );
      }
    }

    const archEl = $("#archive-list");
    if (archEl) {
      S.archive.forEach(item => {
        archEl.append(
          h(
            "article",
            { class: "archive-item" },
            h("div", { class: "archive-meta" }, [item.type, item.date].filter(Boolean).join(" · ")),
            h("h4", {}, item.title),
            h("p", {}, item.body),
            item.href ? h("div", { style: "margin-top:0.65rem" }, extLink(item.linkLabel || "Open", item.href)) : null
          )
        );
      });
    }
  }

  // --------------------------------------------------------------------------
  // 6. Contact & Copy Email Utility
  // --------------------------------------------------------------------------
  function renderContact() {
    const actions = $("#contact-actions");
    const feedback = $("#copy-feedback");
    if (!actions) return;

    S.contactLinks.forEach((link, idx) => {
      const cls = idx === 0 ? "btn btn-primary" : "btn btn-secondary";
      const attrs = { class: cls, href: link.href };
      if (link.kind === "external") {
        attrs.target = "_blank";
        attrs.rel = "noopener noreferrer";
      }
      actions.append(h("a", attrs, link.label, link.kind === "external" ? " ↗" : ""));
    });

    if (S.identity && S.identity.email) {
      const copyBtn = h(
        "button",
        {
          class: "btn btn-ghost",
          type: "button",
          onclick: async () => {
            const email = S.identity.email;
            try {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
              } else {
                const ta = h("textarea", { style: "position:fixed;opacity:0" }, email);
                document.body.append(ta);
                ta.select();
                document.execCommand("copy");
                ta.remove();
              }
              if (feedback) feedback.textContent = `Copied ${email} to clipboard.`;
            } catch {
              if (feedback) feedback.textContent = `Email: ${email}`;
            }
          }
        },
        `Copy ${S.identity.email}`
      );
      actions.append(copyBtn);
    }

    const yr = $("#current-year");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  // --------------------------------------------------------------------------
  // 7. Mobile Navigation, Scroll-Spy & Progressive Reveal
  // --------------------------------------------------------------------------
  function initNavigation() {
    const menuBtn = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");

    function closeMenu() {
      if (!menuBtn || !mobileNav) return;
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    }

    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const opening = mobileNav.hidden;
        mobileNav.hidden = !opening;
        menuBtn.setAttribute("aria-expanded", String(opening));
      });

      $$("a", mobileNav).forEach(a => a.addEventListener("click", closeMenu));
      window.addEventListener("keydown", e => {
        if (e.key === "Escape" && !mobileNav.hidden) {
          closeMenu();
          menuBtn.focus();
        }
      });
    }

    // Active section scroll spy (clears active state when back at Hero)
    const navLinks = $$(".primary-nav a");
    const heroSection = $("#hero");
    const sections = [heroSection, ...navLinks.map(a => $(a.getAttribute("href")))].filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === id));
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      sections.forEach(sec => spy.observe(sec));
    }

    // Progressive scroll reveal
    const revealNodes = $$(".reveal");
    if (!reducedMotion && "IntersectionObserver" in window) {
      const ro = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              ro.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      revealNodes.forEach(el => ro.observe(el));
    } else {
      revealNodes.forEach(el => el.classList.add("is-visible"));
    }
  }

  // --------------------------------------------------------------------------
  // 8. Command Palette (Ctrl/⌘ K) — Focus Management & Deep Jump
  // --------------------------------------------------------------------------
  function initCommandPalette() {
    const backdrop = $("#cmd-palette");
    const input = $("#palette-input");
    const list = $("#palette-list");
    const closeBtn = $("#palette-close");
    if (!backdrop || !input || !list) return;

    function scrollToId(id) {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    const commands = [
      { group: "Section", label: "Featured Projects", run: () => scrollToId("projects") },
      { group: "Section", label: "Experience & Achievements", run: () => scrollToId("experience") },
      { group: "Section", label: "Engineering Lab", run: () => scrollToId("lab") },
      { group: "Section", label: "About & Archive", run: () => scrollToId("about") },
      { group: "Section", label: "Contact", run: () => scrollToId("contact") },
      ...S.projects.map(p => ({
        group: "Project",
        label: p.title,
        run: () => {
          const expand = projectExpanders.get(p.id);
          if (expand) expand();
          scrollToId(`p-${p.id}`);
        }
      })),
      ...S.labEntries.map(e => ({
        group: "Lab",
        label: `${e.code} — ${e.title}`,
        run: () => scrollToId(`lab-${e.code.toLowerCase()}`)
      })),
      {
        group: "Link",
        label: "Open GitHub (Anna-Prince-Pro)",
        run: () => window.open(S.identity.github, "_blank", "noopener,noreferrer")
      }
    ];

    let activeIndex = 0;
    let filtered = commands;
    let lastFocused = null;

    function renderList() {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? commands.filter(c => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q))
        : commands;
      activeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

      if (!filtered.length) {
        list.replaceChildren(h("li", { class: "palette-empty" }, `No match for "${input.value.trim()}"`));
        return;
      }

      list.replaceChildren(
        ...filtered.map((cmd, idx) =>
          h(
            "li",
            {
              role: "option",
              "aria-selected": String(idx === activeIndex),
              onmouseenter: () => {
                activeIndex = idx;
                $$("li", list).forEach((li, i) => li.setAttribute("aria-selected", String(i === activeIndex)));
              },
              onclick: () => execute(cmd)
            },
            h("span", {}, cmd.label),
            h("span", { class: "palette-group" }, cmd.group)
          )
        )
      );
    }

    function openPalette() {
      lastFocused = document.activeElement;
      backdrop.hidden = false;
      input.value = "";
      activeIndex = 0;
      renderList();
      input.focus();
    }

    function closePalette() {
      if (backdrop.hidden) return;
      backdrop.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    function execute(cmd) {
      closePalette();
      cmd.run();
    }

    $("#palette-trigger")?.addEventListener("click", openPalette);
    $$("[data-open-palette]").forEach(btn => btn.addEventListener("click", openPalette));
    closeBtn?.addEventListener("click", closePalette);
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener("input", () => {
      activeIndex = 0;
      renderList();
    });

    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = Math.min(activeIndex + 1, Math.max(0, filtered.length - 1));
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = Math.max(activeIndex - 1, 0);
        renderList();
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        execute(filtered[activeIndex]);
      }
    });

    window.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        backdrop.hidden ? openPalette() : closePalette();
      } else if (e.key === "Escape" && !backdrop.hidden) {
        closePalette();
      }
    });
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  initHero();
  renderProjects();
  renderExperience();
  renderLab();
  renderAboutAndArchive();
  renderContact();
  initNavigation();
  initCommandPalette();
})();
