(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const I18N = {
    en: {
      navResearch: "Research",
      navNews: "News",
      navPublications: "Publications",
      navBackground: "Honors & Bio",
      brandAffil: "Fudan University",
      newsHeading: "News",
      pubHeading: "Publications",
      pubLegend: "* Equal contribution &nbsp;·&nbsp; † Corresponding author",
      eduHeading: "Education & Experience",
      honorsHeading: "Selected Honors",
      serviceSubHeading: "Academic Activities & Service",
      footerAffil: "Fudan University",
      footerUpdatedLabel: "Last updated",
      backToTop: "Top ↑",
      langBtn: "中文",
      filters: [
        { id: "all", label: "All" },
        { id: "first", label: "First / Co-First" },
        { id: "driving", label: "Driving & Embodied" },
        { id: "collaboration", label: "Model Collaboration" },
        { id: "vision", label: "Open-World & 3D" },
        { id: "ai4science", label: "AI for Science" },
      ],
      btnAbstract: "Abstract",
      btnBibtex: "BibTeX",
      btnCopy: "Copy",
      copiedEmail: "Email copied to clipboard",
      copiedBib: "BibTeX copied to clipboard",
    },
    zh: {
      navResearch: "研究方向",
      navNews: "动态",
      navPublications: "发表论文",
      navBackground: "经历与荣誉",
      brandAffil: "复旦大学",
      newsHeading: "最新动态",
      pubHeading: "代表性论文",
      pubLegend: "* 共同第一作者 &nbsp;·&nbsp; † 通讯作者",
      eduHeading: "教育与研究经历",
      honorsHeading: "荣誉与奖项",
      serviceSubHeading: "学术交流与公共服务",
      footerAffil: "复旦大学",
      footerUpdatedLabel: "最近更新",
      backToTop: "回到顶部 ↑",
      langBtn: "EN",
      filters: [
        { id: "all", label: "全部" },
        { id: "first", label: "一作 / 共一" },
        { id: "driving", label: "智驾与具身" },
        { id: "collaboration", label: "模型协同" },
        { id: "vision", label: "开放世界与三维" },
        { id: "ai4science", label: "AI for Science" },
      ],
      btnAbstract: "摘要",
      btnBibtex: "BibTeX",
      btnCopy: "复制",
      copiedEmail: "已复制邮箱地址",
      copiedBib: "已复制 BibTeX 引用",
    },
  };

  const ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
  };

  let currentLang = localStorage.getItem("zz_lang") || "en";
  let currentFilter = "all";
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function visiblePublications() {
    return DATA.publications.filter((p) => !p.hidden);
  }

  function filterPubs(list, filterId) {
    if (filterId === "all") return list;
    if (filterId === "first") return list.filter((p) => p.firstAuthor);
    return list.filter((p) => Array.isArray(p.categories) && p.categories.includes(filterId));
  }

  function formatAuthors(authors) {
    return authors
      .map((a) => {
        const marks = `${a.equal ? "*" : ""}${a.corresponding ? "†" : ""}`;
        const label = `${escapeHtml(a.name)}${marks ? `<sup>${marks}</sup>` : ""}`;
        return a.self ? `<span class="author-self">${label}</span>` : label;
      })
      .join(", ");
  }

  function renderProfile() {
    const p = DATA.profile;
    const t = I18N[currentLang];

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.getElementById("brandName").textContent = p.name[currentLang];
    document.getElementById("brandAffil").textContent = t.brandAffil;
    document.getElementById("scholarName").textContent = p.name[currentLang];
    document.getElementById("scholarNameSub").textContent = p.nameSecondary[currentLang];
    document.getElementById("scholarRole").textContent = p.role[currentLang];
    document.getElementById("portraitLocation").textContent = p.location[currentLang];
    document.getElementById("portraitEmail").textContent = p.email;
    document.getElementById("langToggle").textContent = t.langBtn;

    document.getElementById("scholarBio").innerHTML = p.bio[currentLang]
      .map((para) => `<p>${para}</p>`)
      .join("");

    const linksEl = document.getElementById("profileLinks");
    linksEl.innerHTML = p.links
      .map((link) => {
        const icon = ICONS[link.id] || "";
        const label = link.label[currentLang];
        const isExternal = link.url.startsWith("http");
        const target = isExternal ? ` target="_blank" rel="noopener"` : "";
        return `<a class="profile-link-item" href="${escapeHtml(link.url)}"${target}${
          link.copyText ? ` data-copy="${escapeHtml(link.copyText)}"` : ""
        }>${icon}<span>${escapeHtml(label)}</span></a>`;
      })
      .join(`<span class="profile-link-sep" aria-hidden="true">/</span>`);

    // Nav & static i18n text
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.getElementById("pubLegend").innerHTML = t.pubLegend;
    document.getElementById("footerName").textContent = p.name[currentLang];
    document.getElementById("footerAffil").textContent = t.footerAffil;
    document.getElementById("footerUpdatedLabel").textContent = t.footerUpdatedLabel;
    document.getElementById("footerUpdated").textContent = p.lastUpdated[currentLang];
    document.getElementById("backToTop").textContent = t.backToTop;
  }

  function renderResearchAgenda() {
    const r = DATA.researchAgenda;
    document.getElementById("researchHeading").textContent = r.heading[currentLang];
    document.getElementById("researchTagline").textContent = r.tagline[currentLang];
    document.getElementById("researchIntro").textContent = r.intro[currentLang];

    document.getElementById("pillarsGrid").innerHTML = r.pillars
      .map(
        (pillar) => `
        <article class="pillar-card">
          <div>
            <div class="pillar-num">${escapeHtml(pillar.num)}</div>
            <h3 class="pillar-title">${escapeHtml(pillar.title[currentLang])}</h3>
            <p class="pillar-desc">${escapeHtml(pillar.desc[currentLang])}</p>
          </div>
          <div class="pillar-works">
            ${pillar.works.map((w) => `<span class="pillar-tag">${escapeHtml(w)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderNews() {
    document.getElementById("newsList").innerHTML = DATA.news
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${escapeHtml(item.date)}</span>
          <span class="news-text">${item[currentLang]}</span>
        </li>`
      )
      .join("");
  }

  function renderPubFilters() {
    const t = I18N[currentLang];
    const allPubs = visiblePublications();
    const el = document.getElementById("pubFilters");
    el.innerHTML = t.filters
      .map((f) => {
        const count = filterPubs(allPubs, f.id).length;
        if (count === 0) return "";
        const active = f.id === currentFilter ? " is-active" : "";
        return `<button type="button" class="filter-btn${active}" role="tab" aria-selected="${
          f.id === currentFilter
        }" data-filter="${f.id}">${escapeHtml(f.label)} (${count})</button>`;
      })
      .join("");
  }

  function renderPublications() {
    const t = I18N[currentLang];
    const pubs = filterPubs(visiblePublications(), currentFilter);
    const listEl = document.getElementById("pubList");

    listEl.innerHTML = pubs
      .map((pub) => {
        const badgeHtml = pub.badge
          ? `<span class="badge-pill">${escapeHtml(pub.badge)}</span>`
          : "";

        const actionBtns = [];
        if (pub.links && pub.links.pdf) {
          actionBtns.push(`<a class="pub-btn" href="${escapeHtml(pub.links.pdf)}" target="_blank" rel="noopener">PDF</a>`);
        }
        if (pub.links && pub.links.arxiv) {
          actionBtns.push(`<a class="pub-btn" href="${escapeHtml(pub.links.arxiv)}" target="_blank" rel="noopener">arXiv</a>`);
        }
        if (pub.links && pub.links.doi) {
          actionBtns.push(`<a class="pub-btn" href="${escapeHtml(pub.links.doi)}" target="_blank" rel="noopener">DOI</a>`);
        }
        if (pub.links && pub.links.code) {
          actionBtns.push(`<a class="pub-btn" href="${escapeHtml(pub.links.code)}" target="_blank" rel="noopener">Code</a>`);
        }
        if (pub.links && pub.links.project) {
          actionBtns.push(`<a class="pub-btn" href="${escapeHtml(pub.links.project)}" target="_blank" rel="noopener">Project</a>`);
        }

        actionBtns.push(
          `<button type="button" class="pub-btn" data-toggle="abs-${pub.id}" aria-expanded="false">${escapeHtml(
            t.btnAbstract
          )}</button>`
        );
        actionBtns.push(
          `<button type="button" class="pub-btn" data-toggle="bib-${pub.id}" aria-expanded="false">${escapeHtml(
            t.btnBibtex
          )}</button>`
        );

        const captionText = `${pub.shortName ? pub.shortName + " — " : ""}${pub.title} (${pub.venue})`;

        return `
        <article class="pub-card" data-pub-id="${escapeHtml(pub.id)}">
          <button type="button" class="pub-thumb-btn" data-zoom-src="${escapeHtml(
            pub.teaser
          )}" data-zoom-caption="${escapeHtml(captionText)}" aria-label="Enlarge framework figure for ${escapeHtml(pub.title)}">
            <img src="${escapeHtml(pub.teaser)}" alt="Main framework figure for ${escapeHtml(pub.title)}" loading="lazy" />
            <span class="pub-thumb-zoom" aria-hidden="true">${ICONS.zoom}</span>
          </button>

          <div class="pub-body">
            <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
            <p class="pub-authors">${formatAuthors(pub.authors)}</p>
            <div class="pub-venue-line">
              <span class="venue-text" title="${escapeHtml(pub.venueFull)}">${escapeHtml(pub.venue)}</span>
              ${badgeHtml}
            </div>
            <p class="pub-impact">${escapeHtml(pub.impact[currentLang])}</p>
            <div class="pub-actions">${actionBtns.join("")}</div>

            <div class="pub-drawer" id="abs-${escapeHtml(pub.id)}">
              ${escapeHtml(pub.abstract)}
            </div>

            <div class="pub-drawer" id="bib-${escapeHtml(pub.id)}">
              <div class="bib-head">
                <span class="bib-label">BibTeX</span>
                <button type="button" class="bib-copy-btn" data-copy-bib="${escapeHtml(pub.id)}">${escapeHtml(
          t.btnCopy
        )}</button>
              </div>
              <pre class="bib-pre">${escapeHtml(pub.bibtex)}</pre>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderBackground() {
    document.getElementById("educationList").innerHTML = DATA.education
      .map(
        (item) => `
        <li class="timeline-item">
          <div class="timeline-period">${escapeHtml(item.period)}</div>
          <div>
            <div class="timeline-title">${escapeHtml(item.title[currentLang])}</div>
            <div class="timeline-org">${escapeHtml(item.org[currentLang])}</div>
            ${item.detail && item.detail[currentLang] ? `<div class="timeline-detail">${escapeHtml(item.detail[currentLang])}</div>` : ""}
          </div>
        </li>`
      )
      .join("");

    document.getElementById("honorsContainer").innerHTML = DATA.honorsGroups
      .map(
        (group) => `
        <div class="honors-group">
          <h3 class="honors-group-label">${escapeHtml(group.label[currentLang])}</h3>
          <ul class="honors-list">
            ${group.items
              .map(
                (item) => `
                <li class="honor-item">
                  <span class="honor-year">${escapeHtml(item.year)}</span>
                  <div class="honor-line">
                    <span class="honor-title">${escapeHtml(item.title[currentLang])}</span>${
                      item.detail && item.detail[currentLang]
                        ? `<span class="honor-sep">·</span><span class="honor-detail">${escapeHtml(item.detail[currentLang])}</span>`
                        : ""
                    }
                  </div>
                </li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    document.getElementById("serviceList").innerHTML = DATA.service
      .map(
        (item) => `
        <li class="service-item">
          <span class="service-role">${escapeHtml(item.role[currentLang])}:</span>
          ${escapeHtml(item.detail[currentLang])}
        </li>`
      )
      .join("");
  }

  function renderAll() {
    renderProfile();
    renderResearchAgenda();
    renderNews();
    renderPubFilters();
    renderPublications();
    renderBackground();
  }

  // Lightbox controls
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Theme initialization
  function initTheme() {
    const saved = localStorage.getItem("zz_theme");
    const theme = saved || "light";
    document.documentElement.setAttribute("data-theme", theme);
  }

  // Event bindings
  function bindEvents() {
    // Sticky header hairline on scroll
    const header = document.getElementById("siteHeader");
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Language switch
    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      localStorage.setItem("zz_lang", currentLang);
      renderAll();
    });

    // Theme switch
    document.getElementById("themeToggle").addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("zz_theme", next);
    });

    // Inline email copy under portrait
    document.getElementById("emailCopyInline").addEventListener("click", () => {
      copyText(DATA.profile.email, I18N[currentLang].copiedEmail);
    });

    // Delegated clicks for profile placeholders, filters, drawers, copy BibTeX, lightbox
    document.addEventListener("click", (e) => {
      const placeholderBtn = e.target.closest("[data-placeholder-hint]");
      if (placeholderBtn) {
        showToast(placeholderBtn.getAttribute("data-placeholder-hint"));
        return;
      }

      const filterBtn = e.target.closest("[data-filter]");
      if (filterBtn) {
        currentFilter = filterBtn.getAttribute("data-filter");
        renderPubFilters();
        renderPublications();
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle]");
      if (toggleBtn) {
        const targetId = toggleBtn.getAttribute("data-toggle");
        const drawer = document.getElementById(targetId);
        if (!drawer) return;
        const card = toggleBtn.closest(".pub-card");
        const isOpening = !drawer.classList.contains("is-open");

        // Close sibling drawer in same card
        if (card) {
          card.querySelectorAll(".pub-drawer.is-open").forEach((d) => d.classList.remove("is-open"));
          card.querySelectorAll("[data-toggle].is-open").forEach((b) => {
            b.classList.remove("is-open");
            b.setAttribute("aria-expanded", "false");
          });
        }
        if (isOpening) {
          drawer.classList.add("is-open");
          toggleBtn.classList.add("is-open");
          toggleBtn.setAttribute("aria-expanded", "true");
        }
        return;
      }

      const bibBtn = e.target.closest("[data-copy-bib]");
      if (bibBtn) {
        const pubId = bibBtn.getAttribute("data-copy-bib");
        const pub = DATA.publications.find((p) => p.id === pubId);
        if (pub) copyText(pub.bibtex, I18N[currentLang].copiedBib);
        return;
      }

      const zoomBtn = e.target.closest("[data-zoom-src]");
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute("data-zoom-src"),
          zoomBtn.getAttribute("data-zoom-caption") || ""
        );
      }
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  initTheme();
  renderAll();
  bindEvents();
})();
