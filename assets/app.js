/* Kestrel Ops — shared chrome and helpers */
(function () {
  const KF = window.KF;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- time ---------- */
  const now = new Date();
  const addMin = (m) => new Date(now.getTime() + m * 60000);
  const hhmm = (d) => d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const clockOf = (min) => hhmm(addMin(min));
  const rel = (min) => {
    const a = Math.abs(min), h = Math.floor(a / 60), m = a % 60;
    const body = h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
    return min < 0 ? `${body} ago` : `in ${body}`;
  };
  const dayLabel = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

  /* ---------- state ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const assignments = () => store.get("kf.assign", {});
  const incState = () => store.get("kf.inc", {});
  const driverById = (id) => KF.drivers.find((d) => d.id === id) || null;
  const loadById = (id) => KF.loads.find((l) => l.id === id) || null;
  const depotBy = (code) => KF.depots.find((d) => d.code === code) || { code, name: code };

  function effectiveLoad(l) {
    const a = assignments()[l.id];
    const d = a ? driverById(a) : l.driver ? driverById(l.driver) : null;
    return { ...l, driver: d ? d.id : null, driverName: d ? d.name : null, vehicle: d ? d.vehicle : null };
  }
  function effectiveIncident(i) {
    const s = incState()[i.id];
    return s ? { ...i, status: s } : i;
  }
  const loads = () => KF.loads.map(effectiveLoad);
  const incidents = () => KF.incidents.map(effectiveIncident);

  /* ---------- status vocabulary ---------- */
  const STATUS = {
    "in transit": "info", loading: "warn", planned: "neutral", delivered: "ok",
    "at risk": "warn", exception: "bad", open: "bad", acknowledged: "warn", resolved: "ok",
    available: "ok", driving: "info", break: "warn", "on load": "info", workshop: "warn",
    high: "bad", medium: "warn", low: "neutral", normal: "neutral"
  };
  const tag = (label, kind) => `<span class="tag ${kind || STATUS[String(label).toLowerCase()] || "neutral"}">${label}</span>`;

  /* ---------- chrome ---------- */
  const NAV = [
    ["index.html", "Board", "01"],
    ["shipments.html", "Shipments", "02"],
    ["dispatch.html", "Dispatch", "03"],
    ["fleet.html", "Fleet", "04"],
    ["incidents.html", "Exceptions", "05"],
    ["reports.html", "Performance", "06"]
  ];

  function chrome() {
    const rail = $(".rail");
    if (rail) {
      const here = rail.dataset.nav || "index.html";
      rail.innerHTML = `
        <div class="brand">
          <div class="mark">KF</div>
          <div><b>Kestrel Freight</b><span>Operations console</span></div>
        </div>
        <nav class="nav">
          ${NAV.map(([href, label, n]) => `<a href="${href}" class="${href === here ? "on" : ""}"><span class="glyph">${n}</span><span class="lbl">${label}</span></a>`).join("")}
        </nav>
        <div class="sep" style="margin:14px 20px 4px;font:500 10px/1 var(--mono);text-transform:uppercase;letter-spacing:.16em;color:var(--text-faint)">Shift</div>
        <div style="padding:0 18px;font:400 11px/1.6 var(--mono);color:var(--text-dim)">
          Day shift · 06:00–18:00<br>Planner on duty: A. Mercer
        </div>
        <div class="rail-foot">
          <b>Kestrel Ops v2.4</b>
          4 depots · 96 vehicles
        </div>`;
    }
    const top = $(".topbar");
    if (top) {
      const crumb = top.dataset.crumb || "Board";
      top.innerHTML = `
        <div class="crumb">Kestrel <span style="color:var(--line)">/</span> <b>${crumb}</b></div>
        <form class="search" role="search">
          <span class="mono" style="color:var(--text-faint);font-size:11px">⌕</span>
          <input type="search" name="q" placeholder="Search load, customer or reference" aria-label="Search">
          <span class="k">/</span>
        </form>
        <div class="clock"><span>${dayLabel}</span><b id="clock">${hhmm(now)}</b></div>
        <div class="who"><span class="av">AM</span><span>A. Mercer</span></div>`;
      const form = $("form.search", top);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = new FormData(form).get("q").trim();
        location.href = `shipments.html${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      });
      const c = $("#clock", top);
      setInterval(() => { c.textContent = hhmm(new Date()); }, 20000);
    }
  }

  /* ---------- toast ---------- */
  let toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- metrics ---------- */
  function metrics() {
    const L = loads(), I = incidents();
    const active = L.filter((l) => ["in transit", "loading", "at risk", "exception"].includes(l.status));
    const atRisk = L.filter((l) => l.status === "at risk" || l.status === "exception");
    const openInc = I.filter((i) => i.status !== "resolved");
    const delivered = L;
    const onTime = delivered.filter((l) => l.delay <= 0).length;
    return {
      active: active.length,
      atRisk: atRisk.length,
      openInc: openInc.length,
      otd: delivered.length ? Math.round((onTime / delivered.length) * 100) : 0,
      docks: KF.depots.reduce((a, d) => a + d.docks, 0),
      docksBusy: KF.depots.reduce((a, d) => a + d.busy, 0)
    };
  }

  /* ---------- responsive tables ----------
     Below 700px a wide ops table is unreadable and forces sideways scrolling,
     so every table is turned into stacked rows with the column name beside the
     value. Labels come from the thead; rows rendered later are picked up by the
     observer, so page scripts do not have to know about this. */
  function labelTables() {
    document.querySelectorAll("table").forEach((t) => {
      if (!t.querySelector("thead th")) return;
      const heads = [...t.querySelectorAll("thead th")].map((th) => th.textContent.trim());
      t.classList.add("stack");
      t.querySelectorAll("tbody tr").forEach((tr) => {
        [...tr.children].forEach((td, i) => {
          if (td.dataset.label === undefined) td.dataset.label = heads[i] || "";
        });
      });
    });
  }


  /* ---------- navigation feedback ----------
     Clicking a nav link must react at once: show a progress bar and a loader
     over the page, mark the link busy and ignore repeat clicks, so a second
     click is never needed. Links are prefetched so the next page is ready. */
  let navPending = false;
  function showNavPending(link) {
    if (navPending) return;
    navPending = true;
    document.documentElement.classList.add("nav-pending");
    if (link) { link.classList.add("is-pending"); link.setAttribute("aria-busy", "true"); }
    if (!document.getElementById("nav-loader")) {
      const el = document.createElement("div");
      el.id = "nav-loader";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<span class="nav-loader-bar"></span><span class="nav-loader-box"><span class="nav-loader-spin" aria-hidden="true"></span><span class="nav-loader-text">Loading</span></span>';
      document.body.appendChild(el);
    }
    setTimeout(clearNavPending, 10000);
  }
  function clearNavPending() {
    navPending = false;
    document.documentElement.classList.remove("nav-pending");
    $$("a.is-pending").forEach((a) => { a.classList.remove("is-pending"); a.removeAttribute("aria-busy"); });
    const el = document.getElementById("nav-loader");
    if (el) el.remove();
  }
  function isInternalPage(a) {
    if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return false;
    const u = new URL(a.href, location.href);
    return u.origin === location.origin && /\.html$|\/$/.test(u.pathname);
  }
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[href]");
    if (!isInternalPage(a)) return;
    const u = new URL(a.href, location.href);
    if (u.pathname === location.pathname && u.search === location.search) return;
    if (navPending) { e.preventDefault(); return; }
    showNavPending(a);
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) clearNavPending(); });
  function prefetchPages() {
    const here = location.pathname.split("/").pop() || "index.html";
    NAV.forEach(([href]) => {
      if (href === here) return;
      const l = document.createElement("link");
      l.rel = "prefetch"; l.href = href; l.as = "document";
      document.head.appendChild(l);
    });
  }
  window.addEventListener("load", () => (window.requestIdleCallback || setTimeout)(prefetchPages));

  window.KFUI = { $, $$, now, addMin, hhmm, clockOf, rel, dayLabel, store, assignments, incState, driverById, loadById, depotBy, loads, incidents, tag, toast, chrome, metrics, STATUS, showNavPending, clearNavPending };

  document.addEventListener("DOMContentLoaded", () => {
    chrome();
    labelTables();
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; labelTables(); });
    }).observe(document.body, { childList: true, subtree: true });
    const q = $("input[type=search]");
    if (q) q.placeholder = q.placeholder;
  });
})();
