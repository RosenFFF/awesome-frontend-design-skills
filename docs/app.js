(function () {
  const state = {
    data: null,
    selectedCategory: "all",
    search: "",
    type: "all",
    level: "all",
    sort: "default",
    view: "table",
    chartMode: "count",
  };

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function fmtStars(n) {
    if (n == null) return "—";
    if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
    if (n >= 1000) return `${(n / 1000).toFixed(2)}k`;
    return String(n);
  }

  function levelClass(lv) {
    if (lv === "必看核心") return "level-core";
    if (lv === "强烈推荐") return "level-rec";
    if (lv === "前沿追踪") return "level-frontier";
    return "level-ext";
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("已复制到剪贴板"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("已复制到剪贴板");
    }
  }

  async function loadData() {
    if (window.__PORTAL_DATA__) return window.__PORTAL_DATA__;
    const resp = await fetch("catalog.json");
    return resp.json();
  }

  function getAllItems() {
    const out = [];
    state.data.catalog.categories.forEach((cat, idx) => {
      cat.items.forEach((it) => out.push({ ...it, _catIndex: idx + 1 }));
    });
    return out;
  }

  function getFilteredItems() {
    const q = state.search.trim().toLowerCase();
    let list = getAllItems();
    if (state.selectedCategory !== "all") {
      list = list.filter((it) => it.category_id === state.selectedCategory);
    }
    if (state.type !== "all") {
      list = list.filter((it) => it.resource_type === state.type);
    }
    if (state.level !== "all") {
      list = list.filter((it) => it.recommended_level === state.level);
    }
    if (q) {
      list = list.filter((it) => {
        const hay = [
          it.name, it.summary, it.highlights, it.subcategory, it.category_title,
          it.github_repo, it.author_or_org, it.install_or_usage, ...(it.tags || [])
        ].join(" ").toLowerCase();
        return hay.includes(q);
      });
    }
    if (state.sort === "stars") {
      list.sort((a, b) => (b.stars || -1) - (a.stars || -1));
    } else if (state.sort === "recent") {
      list.sort((a, b) => (b.pushed_at || "").localeCompare(a.pushed_at || ""));
    } else if (state.sort === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }

  function renderMetrics() {
    const s = state.data.catalog.stats;
    const metrics = [
      { val: s.total_items, lbl: "精选收录总数" },
      { val: s.total_categories, lbl: "前端设计方向" },
      { val: `${(s.total_stars / 1000000).toFixed(2)}M`, lbl: "覆盖 GitHub Stars" },
      { val: s.future_watchlist_slots, lbl: "未来追踪留空槽" },
    ];
    $("#metricRow").innerHTML = metrics
      .map((m) => `<div class="metric-box"><div class="metric-val">${esc(m.val)}</div><div class="metric-lbl">${esc(m.lbl)}</div></div>`)
      .join("");
    $("#syncStamp").textContent = `数据同步：${state.data.catalog.updated_at}`;
    $("#heroSubtitle").textContent = state.data.repo.subtitle;
    $("#repoLink").href = state.data.repo.repo_url;
    $("#submitLink").href = `${state.data.repo.repo_url}/issues/new/choose`;
    $("#backlogLink").href = `${state.data.repo.repo_url}/blob/main/BACKLOG.md`;
  }

  function renderSidebar() {
    const cats = state.data.catalog.categories;
    const total = state.data.catalog.stats.total_items;
    let html = `
      <button class="cat-btn ${state.selectedCategory === "all" ? "active" : ""}" data-cat="all">
        <span class="cat-btn-name"><span class="cat-idx">00</span><span class="cat-label">全部前端设计方向</span></span>
        <span class="cat-count">${total}</span>
      </button>`;
    cats.forEach((c, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      html += `
        <button class="cat-btn ${state.selectedCategory === c.category_id ? "active" : ""}" data-cat="${esc(c.category_id)}">
          <span class="cat-btn-name"><span class="cat-idx">${num}</span><span class="cat-label" title="${esc(c.category_title)}">${esc(c.category_title)}</span></span>
          <span class="cat-count">${c.item_count}</span>
        </button>`;
    });
    $("#catNav").innerHTML = html;
    $("#catNav").querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedCategory = btn.dataset.cat;
        $("#sidebar").classList.remove("open");
        renderAll();
      });
    });
  }

  function renderBarChart() {
    const cats = state.data.catalog.categories;
    const values = cats.map((c) => (state.chartMode === "stars" ? c.total_stars : c.item_count));
    const maxVal = Math.max(...values, 1);
    $("#barGrid").innerHTML = cats
      .map((c, idx) => {
        const val = values[idx];
        const pct = Math.max(6, Math.round((val / maxVal) * 100));
        const active = state.selectedCategory === c.category_id ? "active" : "";
        const label = state.chartMode === "stars" ? `★ ${fmtStars(val)}` : `${val} 项`;
        return `
          <button class="bar-item ${active}" data-cat="${esc(c.category_id)}">
            <div class="bar-meta">
              <span class="bar-title" title="${esc(c.category_title)}">${String(idx + 1).padStart(2, "0")}. ${esc(c.category_title)}</span>
              <span class="bar-num">${label}</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
          </button>`;
      })
      .join("");
    $("#barGrid").querySelectorAll(".bar-item").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedCategory = state.selectedCategory === el.dataset.cat ? "all" : el.dataset.cat;
        renderAll();
      });
    });
  }

  function renderCategoryBrief() {
    const panel = $("#catBrief");
    if (state.selectedCategory === "all") {
      panel.hidden = true;
      return;
    }
    const idx = state.data.catalog.categories.findIndex((c) => c.category_id === state.selectedCategory);
    if (idx < 0) { panel.hidden = true; return; }
    const cat = state.data.catalog.categories[idx];
    const num = String(idx + 1).padStart(2, "0");
    panel.hidden = false;
    $("#briefTitle").textContent = `${num}. ${cat.category_title}`;
    $("#briefSummary").textContent = cat.category_summary;
    $("#briefDocLink").href = `${state.data.repo.repo_url}/blob/main/categories/${num}-${cat.category_id}.md`;
    $("#briefSteps").innerHTML = (cat.workflow_steps || []).map((s) => `<li>${esc(s)}</li>`).join("") || "<li>查看专题文档获取完整落地步骤</li>";
    $("#briefWatchlist").innerHTML = (cat.future_watchlist || []).map((w) => `<li>${esc(w)}</li>`).join("");
  }

  function openDetail(item) {
    $("#modalType").textContent = `${item.resource_type} · ${item.category_title}`;
    $("#modalTitle").textContent = item.name;
    const tags = (item.tags || []).map((t) => `<span class="tag-pill">${esc(t)}</span>`).join("");
    const cmdHtml = item.install_or_usage
      ? `<div class="modal-cmd"><code>${esc(item.install_or_usage)}</code><button class="mini-btn" id="copyModalCmd">复制命令</button></div>`
      : "";
    $("#modalBody").innerHTML = `
      <div class="modal-meta">
        <span>推荐度：${esc(item.recommended_level)}</span>
        <span>Stars：${item.stars != null ? item.stars.toLocaleString() : "—"}</span>
        ${item.language ? `<span>语言：${esc(item.language)}</span>` : ""}
        ${item.license ? `<span>协议：${esc(item.license)}</span>` : ""}
        ${item.pushed_at ? `<span>最近更新：${esc(item.pushed_at)}</span>` : ""}
      </div>
      <p style="margin:0">${esc(item.summary)}</p>
      ${item.highlights ? `<p style="margin:0;color:var(--ink-secondary)"><strong>核心亮点：</strong>${esc(item.highlights)}</p>` : ""}
      ${cmdHtml}
      <div class="card-tags">${tags}</div>
      <div style="display:flex;gap:10px;padding-top:6px">
        <a class="btn-primary" href="${esc(item.url)}" target="_blank" rel="noopener">访问官方链接</a>
        ${item.github_repo ? `<a class="btn-outline" href="https://github.com/${esc(item.github_repo)}" target="_blank" rel="noopener">打开 GitHub (${esc(item.github_repo)})</a>` : ""}
      </div>
    `;
    const copyBtn = $("#copyModalCmd");
    if (copyBtn) copyBtn.addEventListener("click", () => copyText(item.install_or_usage));
    $("#detailModal").hidden = false;
  }

  function renderMain(items) {
    const host = $("#mainContent");
    const hasFilter = state.selectedCategory !== "all" || state.search || state.type !== "all" || state.level !== "all";
    $("#resetFiltersBtn").hidden = !hasFilter;
    $("#resultCount").textContent = `当前匹配 ${items.length} 条记录（总库 ${state.data.catalog.stats.total_items} 条）`;

    if (state.view === "visual") {
      const cats = state.selectedCategory === "all"
        ? state.data.catalog.categories
        : state.data.catalog.categories.filter((c) => c.category_id === state.selectedCategory);
      host.innerHTML = `<div class="atlas-grid">${cats.map((c, i) => {
        const realIdx = state.data.catalog.categories.findIndex((x) => x.category_id === c.category_id) + 1;
        const num = String(realIdx).padStart(2, "0");
        const pills = c.items.slice(0, 14).map((it) => `
          <a class="atlas-item-link" href="${esc(it.url)}" target="_blank" rel="noopener">
            <span>${esc(it.name)}</span>
            ${it.stars != null ? `<small>★${fmtStars(it.stars)}</small>` : ""}
          </a>`).join("");
        return `
          <article class="atlas-card">
            <div class="atlas-head">
              <h3>${num}. ${esc(c.category_title)}</h3>
              <button class="mini-btn" data-jump-cat="${esc(c.category_id)}">聚焦全部 ${c.item_count} 项</button>
            </div>
            <p class="atlas-sub">${esc(c.category_summary)}</p>
            <div class="atlas-pills">${pills}</div>
            <div class="item-sub">累计 Stars：${c.total_stars.toLocaleString()} · 预留留空追踪：${(c.future_watchlist || []).length} 项</div>
          </article>`;
      }).join("")}</div>`;
      host.querySelectorAll("[data-jump-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedCategory = btn.dataset.jumpCat;
          state.view = "table";
          syncViewTabs();
          renderAll();
        });
      });
      return;
    }

    if (!items.length) {
      host.innerHTML = `<div class="empty-box">未匹配到相关条目，请尝试缩短搜索关键词或清除筛选条件。</div>`;
      return;
    }

    if (state.view === "table") {
      host.innerHTML = `
        <div class="table-wrap">
          <table class="index-table">
            <thead>
              <tr>
                <th>名称与子分类</th>
                <th>所属方向</th>
                <th>类型 / 推荐</th>
                <th>Stars / 更新</th>
                <th>核心简介与安装速查</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((it, idx) => `
                <tr>
                  <td>
                    <div class="item-title-cell">
                      <a class="item-link" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a>
                      <span class="item-sub">${esc(it.subcategory)}${it.author_or_org ? ` · ${esc(it.author_or_org)}` : ""}</span>
                    </div>
                  </td>
                  <td><span class="item-sub">${String(it._catIndex).padStart(2, "0")}. ${esc(it.category_title)}</span></td>
                  <td>
                    <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
                      <span class="badge-type">${esc(it.resource_type)}</span>
                      <span class="badge-level ${levelClass(it.recommended_level)}">${esc(it.recommended_level)}</span>
                    </div>
                  </td>
                  <td class="star-cell">
                    <div>${it.stars != null ? `★ ${fmtStars(it.stars)}` : "—"}</div>
                    <div class="item-sub">${esc(it.pushed_at || it.year_or_status || "")}</div>
                  </td>
                  <td>
                    <div>${esc(it.summary)}</div>
                    ${it.install_or_usage ? `<button class="cmd-chip" data-copy="${esc(it.install_or_usage)}" title="点击复制命令">⎘ ${esc(it.install_or_usage)}</button>` : ""}
                  </td>
                  <td>
                    <div class="row-actions">
                      <button class="mini-btn" data-detail="${idx}">详情</button>
                    </div>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>`;
    } else {
      host.innerHTML = `<div class="card-grid">${items.map((it, idx) => `
        <article class="item-card">
          <div class="card-top">
            <h3 class="card-title"><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.name)}</a></h3>
            <span class="badge-level ${levelClass(it.recommended_level)}">${esc(it.recommended_level)}</span>
          </div>
          <div class="item-sub">${esc(it.category_title)} · ${esc(it.subcategory)}</div>
          <p class="card-desc">${esc(it.summary)}</p>
          ${it.install_or_usage ? `<button class="cmd-chip" data-copy="${esc(it.install_or_usage)}">⎘ ${esc(it.install_or_usage)}</button>` : ""}
          <div class="card-tags">${(it.tags || []).slice(0, 4).map((t) => `<span class="tag-pill">${esc(t)}</span>`).join("")}</div>
          <div class="card-foot">
            <span class="star-cell">${it.stars != null ? `★ ${fmtStars(it.stars)}` : esc(it.resource_type)}${it.pushed_at ? ` · ${esc(it.pushed_at)}` : ""}</span>
            <button class="mini-btn" data-detail="${idx}">查看详情</button>
          </div>
        </article>`).join("")}</div>`;
    }

    host.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => copyText(b.dataset.copy)));
    host.querySelectorAll("[data-detail]").forEach((b) => b.addEventListener("click", () => openDetail(items[Number(b.dataset.detail)])));
  }

  function renderRoadmap() {
    const slots = state.data.inbox.reserved_slots || [];
    $("#slotGrid").innerHTML = slots.map((s) => `
      <div class="slot-card">
        <div class="slot-id">${esc(s.slot_id)} · ${esc(s.status)}</div>
        <div class="slot-topic">${esc(s.topic)}</div>
        <p class="slot-note">${esc(s.notes)}</p>
      </div>`).join("");
  }

  function syncViewTabs() {
    document.querySelectorAll(".view-btn").forEach((btn) => {
      const on = btn.dataset.view === state.view;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function renderAll() {
    renderSidebar();
    renderBarChart();
    renderCategoryBrief();
    renderMain(getFilteredItems());
  }

  async function init() {
    state.data = await loadData();
    const types = Array.from(new Set(getAllItems().map((x) => x.resource_type))).sort();
    $("#typeFilter").innerHTML = `<option value="all">全部类型 (${types.length})</option>` + types.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("");

    // 支持 URL Hash 定位分类 (#cat=agent-skills)
    const m = location.hash.match(/cat=([a-z0-9-]+)/i);
    if (m && state.data.catalog.categories.some((c) => c.category_id === m[1])) {
      state.selectedCategory = m[1];
    }

    renderMetrics();
    renderRoadmap();
    renderAll();

    $("#searchInput").addEventListener("input", (e) => { state.search = e.target.value; renderMain(getFilteredItems()); });
    $("#typeFilter").addEventListener("change", (e) => { state.type = e.target.value; renderMain(getFilteredItems()); });
    $("#levelFilter").addEventListener("change", (e) => { state.level = e.target.value; renderMain(getFilteredItems()); });
    $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderMain(getFilteredItems()); });

    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => { state.view = btn.dataset.view; syncViewTabs(); renderMain(getFilteredItems()); });
    });
    document.querySelectorAll(".chip-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.chartMode = btn.dataset.chartMode;
        document.querySelectorAll(".chip-toggle").forEach((x) => x.classList.toggle("active", x === btn));
        renderBarChart();
      });
    });

    $("#clearCatBtn").addEventListener("click", () => { state.selectedCategory = "all"; renderAll(); });
    $("#resetHome").addEventListener("click", (e) => { e.preventDefault(); state.selectedCategory = "all"; renderAll(); });
    $("#resetFiltersBtn").addEventListener("click", () => {
      state.selectedCategory = "all"; state.search = ""; state.type = "all"; state.level = "all";
      $("#searchInput").value = ""; $("#typeFilter").value = "all"; $("#levelFilter").value = "all";
      renderAll();
    });

    $("#openSidebar").addEventListener("click", () => $("#sidebar").classList.add("open"));
    $("#closeSidebar").addEventListener("click", () => $("#sidebar").classList.remove("open"));
    $("#closeModal").addEventListener("click", () => { $("#detailModal").hidden = true; });
    $("#detailModal").addEventListener("click", (e) => { if (e.target === $("#detailModal")) $("#detailModal").hidden = true; });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== $("#searchInput")) {
        e.preventDefault();
        $("#searchInput").focus();
      } else if (e.key === "Escape") {
        $("#detailModal").hidden = true;
        $("#sidebar").classList.remove("open");
      }
    });
  }

  init();
})();
