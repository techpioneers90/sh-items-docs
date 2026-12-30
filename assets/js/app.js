(function () {
  const SECTION_IMG = "assets/images/sections/";
  const FEATURE_IMG = "assets/images/features/";
  const LANG_KEY = "shofy-docs-lang";
  const THEME_KEY = "shofy-docs-theme";
  const START_KEY = "shofy-docs-start";
  const RECENT_KEY = "shofy-docs-recent";
  const RECENT_LIMIT = 6;

  const I18N = {
    ar: {
      docTitle: "دليل ثيم شوفاي | Shofy Theme Guide",
      docDesc: "دليل ثيم شوفاي: عناصر الصفحة الرئيسية ومزايا التخصيص، مع الأسماء بالعربي والإنجليزي ومكان كل إعداد ومقاسات الصور.",
      brand: "دليل الثيم",
      tabSections: "عناصر الرئيسية",
      tabCustom: "التخصيص",
      eyebrow: "مرجع سريع للتاجر",
      title: "دليل ثيم شوفاي",
      lead: "ابحث بالاسم العربي أو الإنجليزي، أو اختر المجموعة من الفهرس. كل بطاقة توضح الشكل، ومكان الإعداد في لوحة التحكم، والمقاس إن وُجد.",
      search: "ابحث عن عنصر أو إعداد...",
      indexTitle: "الفهرس",
      indexToggle: "الفهرس",
      results: (n, total) => `${n} من ${total}`,
      groupCount: (n) => `${n}`,
      empty: "لا توجد نتائج مطابقة.",
      closest: "أقرب النتائج",
      cross: (n, tab) => `وُجد ${n} نتيجة في تبويب ${tab}.`,
      crossTitle: "نتائج في التبويب الآخر",
      crossBtn: "عرض النتائج",
      zoom: "تكبير صورة",
      specsTitle: "المقاسات المطلوبة",
      desktop: "كمبيوتر",
      mobile: "جوال",
      size: "المقاس",
      noMedia: "لا يحتاج رفع صور، يتم عرض المحتوى تلقائياً من بيانات المتجر.",
      noImage: "الصورة غير مضافة بعد",
      customNote: "الأسماء هنا مطابقة لما يظهر في تخصيص الثيم. ابحث باسم الإعداد أو افتح مجموعته من الفهرس.",
      settingsTitle: (n) => `الإعدادات داخل هذا القسم (${n})`,
      addTitle: "طريقة إضافة عنصر للرئيسية",
      addSteps: [
        "افتح تخصيص الثيم من لوحة التحكم.",
        "اختر الصفحة الرئيسية، ثم اضغط إضافة قسم.",
        "اختر العنصر بنفس الاسم الظاهر في هذا الدليل، ثم احفظ وانشر."
      ],
      types: { image: "صورة", video: "فيديو", icon: "أيقونة / شعار", link: "رابط" },
      tipsTitle: "إرشادات عامة قبل رفع الصور والفيديوهات",
      tips: [
        ["المقاسات بالبكسل", "كل المقاسات مكتوبة بصيغة العرض × الطول. الالتزام بها يحافظ على شكل العنصر ويمنع قص الصور."],
        ["صيغ الصور", "استخدم WebP أو JPG للصور العادية، وPNG أو SVG بخلفية شفافة للشعارات والأيقونات."],
        ["صيغ الفيديو", "استخدم MP4 بترميز H.264، واجعل الفيديو قصيراً وخفيفاً لسرعة التحميل."],
        ["صور الجوال", "عند توفر حقل صورة للجوال ارفع صورة مخصصة له بالمقاس المذكور."],
        ["ضغط الصور", "اضغط الصور قبل الرفع دون أن تفقد جودتها، فهذا يسرّع تحميل المتجر."],
        ["صورة خلفية القسم", "بعض العناصر تدعم صورة خلفية اختيارية، ويفضل أن يكون عرضها 1920px على الأقل."]
      ],
      footer: "دليل ثيم شوفاي",
      footerLead: "مرجع سريع لعناصر الصفحة الرئيسية وإعدادات التخصيص.",
      previewLink: "معاينة الثيم",
      buyLink: "شراء الثيم",
      supportLink: "واتساب الدعم",
      close: "إغلاق",
      switchTo: "English",
      themeLabel: "المظهر",
      themeSystem: "حسب الجهاز",
      themeLight: "فاتح",
      themeDark: "داكن",
      startTitle: "كيف تستخدم الدليل",
      startDismiss: "فهمت",
      startSteps: [
        "اختر التبويب: عناصر الرئيسية، أو التخصيص.",
        "ابحث بالاسم العربي أو الإنجليزي، أو اختر المجموعة من الفهرس.",
        "افتح البطاقة لترى شكل العنصر، والمقاس المطلوب، ومكان الإعداد."
      ],
      recentTitle: "آخر ما فتحته",
      toTop: "العودة للأعلى",
      sizesOpen: "دليل مقاسات العناصر",
      sizesHint: "كل مقاسات الصور والفيديو في مكان واحد",
      sizesTitle: "دليل مقاسات العناصر",
      sizesLead: "كل مقاسات الصور والفيديو المذكورة في الدليل، جاهزة للطباعة أو التحميل.",
      sizesPrint: "طباعة",
      sizesDownload: "تحميل",
      sizesClose: "إغلاق",
      sizesSections: "عناصر الصفحة الرئيسية",
      sizesCustom: "مزايا التخصيص",
      sizesItem: "العنصر",
      sizesAsset: "الملف",
      sizesDesktop: "كمبيوتر",
      sizesMobile: "جوال",
      sizesOne: "المقاس",
      sizesNote: "ملاحظة"
    },
    en: {
      docTitle: "Shofy Theme Guide",
      docDesc: "Shofy theme guide: homepage sections and customization features, with Arabic and English names, where each setting lives, and image sizes.",
      brand: "Theme guide",
      tabSections: "Homepage sections",
      tabCustom: "Customization",
      eyebrow: "A quick merchant reference",
      title: "Shofy Theme Guide",
      lead: "Search by the Arabic or English name, or pick a group from the index. Each card shows the look, where the setting is in the dashboard, and the size when one is required.",
      search: "Search for a section or setting...",
      indexTitle: "Index",
      indexToggle: "Index",
      results: (n, total) => `${n} of ${total}`,
      groupCount: (n) => `${n}`,
      empty: "No matching results.",
      closest: "Closest matches",
      cross: (n, tab) => `${n} results found in the ${tab} tab.`,
      crossTitle: "Results in the other tab",
      crossBtn: "Show results",
      zoom: "Enlarge preview of",
      specsTitle: "Required sizes",
      desktop: "Desktop",
      mobile: "Mobile",
      size: "Size",
      noMedia: "No uploads needed; content is pulled automatically from your store data.",
      noImage: "Preview not added yet",
      customNote: "These names match the theme customizer. Search by the setting name, or open its group from the index.",
      settingsTitle: (n) => `Settings in this section (${n})`,
      addTitle: "How to add a homepage section",
      addSteps: [
        "Open Customize theme from the dashboard.",
        "Choose the homepage, then click Add section.",
        "Pick the section using the same name shown in this guide, then save and publish."
      ],
      types: { image: "Image", video: "Video", icon: "Icon / logo", link: "Link" },
      tipsTitle: "General guidelines before uploading images and videos",
      tips: [
        ["Sizes in pixels", "All sizes are written as width × height. Sticking to them keeps the section looking right and prevents cropping."],
        ["Image formats", "Use WebP or JPG for regular images, and transparent PNG or SVG for logos and icons."],
        ["Video formats", "Use MP4 (H.264) and keep videos short and light for fast loading."],
        ["Mobile images", "When a mobile image field is available, upload a dedicated image at the listed size."],
        ["Compress images", "Compress images before uploading without losing quality to speed up your store."],
        ["Section background", "Some sections support an optional background image; it should be at least 1920px wide."]
      ],
      footer: "Shofy Theme Guide",
      footerLead: "A quick reference for homepage sections and theme settings.",
      previewLink: "Theme preview",
      buyLink: "Buy the theme",
      supportLink: "Support WhatsApp",
      close: "Close",
      switchTo: "العربية",
      themeLabel: "Appearance",
      themeSystem: "Match device",
      themeLight: "Light",
      themeDark: "Dark",
      startTitle: "How to use this guide",
      startDismiss: "Got it",
      startSteps: [
        "Choose a tab: homepage sections, or customization.",
        "Search by the Arabic or English name, or pick a group from the index.",
        "Open a card to see the look, the required size, and where the setting lives."
      ],
      recentTitle: "Recently opened",
      toTop: "Back to top",
      sizesOpen: "Item size guide",
      sizesHint: "All image and video sizes in one place",
      sizesTitle: "Item size guide",
      sizesLead: "Every image and video size listed in this guide, ready to print or download.",
      sizesPrint: "Print",
      sizesDownload: "Download",
      sizesClose: "Close",
      sizesSections: "Homepage sections",
      sizesCustom: "Customization features",
      sizesItem: "Item",
      sizesAsset: "File",
      sizesDesktop: "Desktop",
      sizesMobile: "Mobile",
      sizesOne: "Size",
      sizesNote: "Note"
    }
  };

  const ICONS = {
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-3v10l-6-3"/></svg>',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    desktop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>'
  };

  const state = {
    query: "",
    tab: "sections",
    lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar",
    theme: readThemeMode(),
    recent: readRecent()
  };

  const THEME_ICONS = {
    system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M12 8.2a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.4A7.8 7.8 0 0 1 9.6 3.8 8.2 8.2 0 1 0 20.2 14.4Z"/></svg>'
  };

  function readThemeMode() {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" || saved === "system" ? saved : "system";
  }

  function readRecent() {
    try {
      const saved = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((item) => item && (item.tab === "sections" || item.tab === "custom") && item.id).slice(0, RECENT_LIMIT);
    } catch (e) {
      return [];
    }
  }

  function startDismissed() {
    try { return localStorage.getItem(START_KEY) === "1"; } catch (e) { return false; }
  }

  function systemPrefersDark() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function resolvedTheme(mode) {
    if (mode === "dark") return "dark";
    if (mode === "light") return "light";
    return systemPrefersDark() ? "dark" : "light";
  }

  function applyTheme() {
    const theme = resolvedTheme(state.theme);
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-theme-mode", state.theme);
    document.documentElement.style.colorScheme = theme;
  }

  function renderTheme() {
    const t = tr();
    const labels = { system: t.themeSystem, light: t.themeLight, dark: t.themeDark };
    $("#theme-icon").innerHTML = THEME_ICONS[state.theme];
    $("#theme-toggle").setAttribute("aria-label", t.themeLabel + ": " + labels[state.theme]);
    $("#theme-toggle").title = t.themeLabel + ": " + labels[state.theme];
    $("#theme-menu").querySelectorAll("[data-theme-mode]").forEach((btn) => {
      const mode = btn.dataset.themeMode;
      btn.innerHTML = THEME_ICONS[mode] + "<span>" + esc(labels[mode]) + "</span>";
      btn.setAttribute("aria-checked", mode === state.theme ? "true" : "false");
    });
  }

  function closeThemeMenu() {
    $("#theme-menu").hidden = true;
    $("#theme-toggle").setAttribute("aria-expanded", "false");
  }

  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tr = () => I18N[state.lang];
  const pick = (v) => (v && typeof v === "object" ? v[state.lang] : v);
  const otherLang = () => (state.lang === "ar" ? "en" : "ar");
  const q = () => state.query.toLowerCase();

  function sizeValue(value) {
    const text = pick(value);
    const isDims = /^\d+\s*×\s*\d+$/.test(text);
    return `<bdi class="size${isDims ? "" : " size--text"}" dir="${isDims ? "ltr" : "auto"}">${esc(text)}${isDims ? " px" : ""}</bdi>`;
  }

  function sizeText(value, lang) {
    const text = value && typeof value === "object" ? value[lang || state.lang] : value;
    return /^\d+\s*×\s*\d+$/.test(text) ? text + " px" : text;
  }

  function mediaLabel(m) {
    return pick(m.label || { ar: m.ar, en: m.en });
  }

  function collectSizes() {
    const rows = [];
    const push = (source, group, item) => {
      (item.media || []).forEach((m) => {
        const type = m.type || "image";
        if (type === "link") return;
        rows.push({ source, group, item, media: m, type });
      });
    };
    CATEGORIES.forEach((cat) => {
      SECTIONS.filter((s) => s.cat === cat.id).forEach((s) => push("sections", cat, s));
    });
    FEATURE_GROUPS.forEach((group) => {
      FEATURES.filter((f) => f.group === group.id).forEach((f) => push("custom", group, f));
    });
    return rows;
  }

  function renderSizesSheet() {
    const t = tr();
    $("#sizes-title").textContent = t.sizesTitle;
    $("#sizes-lead").textContent = t.sizesLead;
    $("#sizes-print").textContent = t.sizesPrint;
    $("#sizes-download").textContent = t.sizesDownload;
    $("#sizes-close").textContent = t.sizesClose;
    const blocks = [
      { title: t.sizesSections, source: "sections" },
      { title: t.sizesCustom, source: "custom" }
    ];
    const rows = collectSizes();
    $("#sizes-body").innerHTML = blocks.map((block) => {
      const items = rows.filter((row) => row.source === block.source);
      if (!items.length) return "";
      return `<section class="sizes-block">
        <h3>${esc(block.title)}</h3>
        <table class="sizes-table">
          <thead>
            <tr>
              <th>${esc(t.sizesItem)}</th>
              <th>${esc(t.sizesAsset)}</th>
              <th>${esc(t.sizesDesktop)}</th>
              <th>${esc(t.sizesMobile)}</th>
              <th>${esc(t.sizesOne)}</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((row) => {
              const m = row.media;
              const note = m.note ? `<span class="sizes-note">${esc(pick(m.note))}</span>` : "";
              const desktop = m.desktop ? sizeText(m.desktop) : "—";
              const mobile = m.mobile ? sizeText(m.mobile) : "—";
              const one = !m.desktop && m.size ? sizeText(m.size) : "—";
              return `<tr>
                <td>${esc(row.item[state.lang])}<span class="sizes-note">${esc(row.group[state.lang])}</span></td>
                <td>${esc(mediaLabel(m))}${note}</td>
                <td><bdi dir="ltr">${esc(desktop)}</bdi></td>
                <td><bdi dir="ltr">${esc(mobile)}</bdi></td>
                <td><bdi dir="auto">${esc(one)}</bdi></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </section>`;
    }).join("");
  }

  function openSizes() {
    renderSizesSheet();
    $("#sizes-sheet").hidden = false;
    $("#sizes-body").scrollTop = 0;
    document.body.classList.add("no-scroll");
    $("#sizes-close").focus();
  }

  function closeSizes() {
    $("#sizes-sheet").hidden = true;
    if ($("#lightbox").hidden) document.body.classList.remove("no-scroll");
  }

  function csvCell(value) {
    return `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
  }

  function downloadSizes() {
    const t = tr();
    const header = [t.sizesItem, state.lang === "ar" ? "English" : "العربية", t.sizesAsset, t.sizesDesktop, t.sizesMobile, t.sizesOne, t.sizesNote];
    const lines = [header.map(csvCell).join(",")];
    collectSizes().forEach((row) => {
      const m = row.media;
      lines.push([
        row.item[state.lang],
        row.item[otherLang()],
        mediaLabel(m),
        m.desktop ? sizeText(m.desktop) : "",
        m.mobile ? sizeText(m.mobile) : "",
        !m.desktop && m.size ? sizeText(m.size) : "",
        m.note ? pick(m.note) : ""
      ].map(csvCell).join(","));
    });
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "shofy-sizes.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function printSizes() {
    document.body.classList.add("printing-sizes");
    const done = () => {
      document.body.classList.remove("printing-sizes");
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
  }

  function findCard(tab, id) {
    return tab === "custom" ? FEATURES.find((f) => f.id === id) : SECTIONS.find((s) => s.id === id);
  }

  function rememberCard(tab, id) {
    if (!findCard(tab, id)) return;
    state.recent = [{ tab, id }, ...state.recent.filter((item) => !(item.tab === tab && item.id === id))].slice(0, RECENT_LIMIT);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(state.recent)); } catch (e) {}
    renderRecent();
  }

  function renderRecent() {
    const box = $("#recent");
    const items = state.recent.map((entry) => {
      const card = findCard(entry.tab, entry.id);
      return card ? { ...entry, label: card[state.lang] } : null;
    }).filter(Boolean);
    if (!items.length) {
      box.hidden = true;
      $("#recent-list").innerHTML = "";
      return;
    }
    box.hidden = false;
    $("#recent-title").textContent = tr().recentTitle;
    $("#recent-list").innerHTML = items.map((item) =>
      `<button type="button" data-recent-tab="${item.tab}" data-recent-id="${esc(item.id)}">${esc(item.label)}</button>`
    ).join("");
  }

  function openRecent(tab, id) {
    if (state.tab !== tab) setTab(tab, true);
    if (state.query) {
      state.query = "";
      $("#search").value = "";
      renderAll();
    }
    rememberCard(tab, id);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
  }

  function renderStart() {
    const t = tr();
    const box = $("#start-guide");
    if (startDismissed()) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    $("#start-dismiss").textContent = t.startDismiss;
    $("#start-steps").innerHTML = t.startSteps.map((step) => `<li>${esc(step)}</li>`).join("");
  }

  function updateToTop() {
    $("#to-top").hidden = window.scrollY < 480;
  }

  function updateIndexSpy() {
    const panel = state.tab === "sections" ? $("#sections-panel") : $("#custom-panel");
    const groups = [...panel.querySelectorAll(".group")];
    if (!groups.length) return;
    const offset = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top")) || 76) + 28;
    let current = groups[0];
    groups.forEach((group) => {
      if (group.getBoundingClientRect().top <= offset) current = group;
    });
    const id = current.id.replace(/^group-/, "");
    $("#index").querySelectorAll("a").forEach((link) => {
      link.classList.toggle("is-active", link.dataset.group === id);
    });
  }

  function primarySize(item) {
    const media = (item.media || []).find((m) => {
      const type = m.type || "image";
      return type !== "link" && (m.desktop || m.size);
    });
    if (!media) return "";
    return sizeValue(media.desktop || media.size);
  }

  function mediaRow(m) {
    const t = tr();
    const type = m.type || "image";
    const sizes = m.desktop
      ? `<div class="spec__size"><span class="spec__device">${ICONS.desktop}${t.desktop}</span>${sizeValue(m.desktop)}</div>
         <div class="spec__size"><span class="spec__device">${ICONS.mobile}${t.mobile}</span>${sizeValue(m.mobile)}</div>`
      : `<div class="spec__size"><span class="spec__device">${t.size}</span>${sizeValue(m.size)}</div>`;
    return `
      <li class="spec spec--${type}">
        <div class="spec__head">
          <span class="spec__icon" title="${t.types[type]}">${ICONS[type]}</span>
          <span class="spec__label">${esc(pick(m.label || { ar: m.ar, en: m.en }))}</span>
        </div>
        ${sizes}
        ${m.note ? `<p class="spec__note">${esc(pick(m.note))}</p>` : ""}
      </li>`;
  }

  const SEARCH_STOP = new Set(["في", "من", "على", "علي", "عن", "الى", "الي", "او", "و", "the", "a", "of", "to", "and"]);

  function normalizeSearch(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ـ/g, "")
      .replace(/[^\p{L}\p{N}\s]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function searchTokens(text) {
    return normalizeSearch(text)
      .split(" ")
      .filter((token) => token.length >= 2 && !SEARCH_STOP.has(token))
      .map((token) => (token.startsWith("ال") && token.length >= 5 ? token.slice(2) : token));
  }

  function tokenHits(hayToken, token) {
    if (hayToken === token || hayToken.includes(token)) return true;
    return hayToken.length >= 4 && token.startsWith(hayToken) && token.length - hayToken.length <= 2;
  }

  function textMatches(hay, query) {
    const normalizedHay = normalizeSearch(hay);
    const normalizedQuery = normalizeSearch(query);
    if (!normalizedQuery) return true;
    if (normalizedHay.includes(normalizedQuery)) return true;
    const queryTokens = searchTokens(query);
    if (!queryTokens.length) return false;
    const hayTokens = searchTokens(hay);
    return queryTokens.every((token) =>
      hayTokens.some((hayToken) => tokenHits(hayToken, token))
    );
  }

  function fieldsMatch(fields, query) {
    return fields.filter(Boolean).some((field) => textMatches(field, query));
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diag = prev[0];
      prev[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const nextDiag = prev[j];
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + cost);
        diag = nextDiag;
      }
    }
    return prev[b.length];
  }

  function tokenCloseness(a, b) {
    if (a === b) return 1;
    const shorter = Math.min(a.length, b.length);
    const longer = Math.max(a.length, b.length);
    if (shorter >= 4 && (a.includes(b) || b.includes(a))) return shorter / longer;
    return 1 - editDistance(a, b) / longer;
  }

  function closeness(query, hay) {
    const qn = normalizeSearch(query);
    const hn = normalizeSearch(hay);
    if (!qn || !hn) return 0;
    if (qn === hn) return 1;
    if (hn.includes(qn) || qn.includes(hn)) {
      return Math.min(qn.length, hn.length) / Math.max(qn.length, hn.length);
    }
    const full = 1 - editDistance(qn, hn) / Math.max(qn.length, hn.length);
    const qTokens = searchTokens(query);
    const hTokens = searchTokens(hay);
    if (!qTokens.length || !hTokens.length) return full;
    let weight = 0;
    let weighted = 0;
    let weakest = 1;
    qTokens.forEach((token) => {
      let best = 0;
      hTokens.forEach((hayToken) => {
        const score = tokenCloseness(token, hayToken);
        if (score > best) best = score;
      });
      weight += token.length;
      weighted += best * token.length;
      if (best < weakest) weakest = best;
    });
    const tokenScore = weighted / weight;
    if (weakest < 0.6) return Math.min(full, tokenScore);
    return Math.max(full, tokenScore);
  }

  function searchCatalog() {
    const items = [];
    SECTIONS.forEach((s) => {
      items.push({ label: s[state.lang], query: s[state.lang], tab: "sections", names: [s.ar, s.en] });
    });
    FEATURES.forEach((f) => {
      items.push({ label: f[state.lang], query: f[state.lang], tab: "custom", names: [f.ar, f.en] });
      featureSettings(f).labels.forEach((item) => {
        items.push({ label: item[state.lang], query: item[state.lang], tab: "custom", names: [item.ar, item.en] });
      });
    });
    return items;
  }

  function closestSuggestions() {
    if (!state.query || normalizeSearch(state.query).length < 3) return [];
    const counts = tabCounts();
    if (counts.sections || counts.custom) return [];
    const ranked = [];
    const seen = new Set();
    searchCatalog().forEach((item) => {
      const score = Math.max(...item.names.map((name) => closeness(state.query, name)));
      if (score < 0.7) return;
      const key = item.tab + ":" + item.label;
      if (seen.has(key)) return;
      seen.add(key);
      ranked.push({ ...item, score });
    });
    return ranked.sort((a, b) => b.score - a.score || a.label.length - b.label.length).slice(0, 4);
  }

  function emptyState() {
    const t = tr();
    const suggestions = closestSuggestions();
    if (!suggestions.length) return `<div class="empty">${esc(t.empty)}</div>`;
    return `<div class="empty">
      <p>${esc(t.empty)}</p>
      <p class="empty__hint">${esc(t.closest)}</p>
      <div class="empty__suggest">
        ${suggestions.map((item) => `<button type="button" class="suggest" data-suggest-query="${esc(item.query)}" data-tab="${item.tab}">${esc(item.label)}</button>`).join("")}
      </div>
    </div>`;
  }

  function featureSettings(f) {
    return (typeof FEATURE_SETTINGS !== "undefined" && FEATURE_SETTINGS[f.id]) || { labels: [], terms: [] };
  }

  function settingMatches(item) {
    if (!state.query) return false;
    return fieldsMatch([item.ar, item.en], state.query);
  }

  function sectionSearchFields(s) {
    const fields = [s.ar, s.en, s.desc && s.desc.ar, s.desc && s.desc.en, s.id];
    (s.media || []).forEach((m) => {
      const label = m.label || {};
      fields.push(label.ar || m.ar, label.en || m.en);
      if (m.size) fields.push(typeof m.size === "object" ? m.size.ar : m.size, typeof m.size === "object" ? m.size.en : m.size);
      if (m.desktop) fields.push(typeof m.desktop === "object" ? m.desktop.ar : m.desktop);
      if (m.mobile) fields.push(typeof m.mobile === "object" ? m.mobile.ar : m.mobile);
      if (m.note) fields.push(m.note.ar, m.note.en);
    });
    if (s.media && s.media.length) fields.push("مقاس", "المقاس", "مقاسات", "size", "sizes");
    return fields;
  }

  function sectionMatches(s) {
    if (!state.query) return true;
    const fields = sectionSearchFields(s).filter(Boolean);
    return fieldsMatch(fields, state.query) || textMatches(fields.join(" "), state.query);
  }

  function featureMatches(f) {
    if (!state.query) return true;
    const pack = featureSettings(f);
    const fields = [
      f.ar, f.en, f.desc && f.desc.ar, f.desc && f.desc.en, f.path && f.path.ar, f.path && f.path.en, f.id,
      ...pack.labels.flatMap((item) => [item.ar, item.en]),
      ...(pack.terms || [])
    ];
    return fieldsMatch(fields, state.query);
  }

  function sectionCard(s) {
    const t = tr();
    const specs = s.media.length
      ? `<ul class="specs">${s.media.map(mediaRow).join("")}</ul>`
      : `<div class="specs-empty">${ICONS.auto}<span>${t.noMedia}</span></div>`;
    const badge = primarySize(s);
    return `
      <article class="card" id="${s.id}">
        <button class="card__media" type="button" data-zoom="section:${s.id}" aria-label="${esc(t.zoom)} ${esc(s[state.lang])}">
          <img src="${SECTION_IMG}${s.id}.png" alt="${esc(s.ar)} - ${esc(s.en)}" loading="lazy">
          <span class="card__zoom">${ICONS.zoom}</span>
        </button>
        <div class="card__body">
          <div class="card__heading">
            <h3 class="card__title">${esc(s[state.lang])}</h3>
            ${badge ? `<span class="card__size">${badge}</span>` : ""}
          </div>
          <p class="card__alt" lang="${otherLang()}">${esc(s[otherLang()])}</p>
          <p class="card__desc">${esc(pick(s.desc))}</p>
          <div class="card__specs-title">${t.specsTitle}</div>
          ${specs}
        </div>
      </article>`;
  }

  function featureCard(f) {
    const t = tr();
    const media = f.image
      ? `<button class="feature__media" type="button" data-zoom="feature:${f.id}" aria-label="${esc(t.zoom)} ${esc(f[state.lang])}">
           <img src="${FEATURE_IMG}${f.image}.png" alt="${esc(f.ar)} - ${esc(f.en)}" loading="lazy">
         </button>`
      : "";
    const specs = f.media && f.media.length ? `<ul class="specs">${f.media.map(mediaRow).join("")}</ul>` : "";
    const pack = featureSettings(f);
    const matched = pack.labels.some(settingMatches);
    const titleMatch = state.query && fieldsMatch([f.ar, f.en, f.desc && f.desc.ar, f.desc && f.desc.en], state.query);
    const openSettings = matched || (state.query && !titleMatch);
    const settings = pack.labels.length
      ? `<details class="feature__settings"${openSettings ? " open" : ""}>
          <summary>${esc(t.settingsTitle(pack.labels.length))}</summary>
          <ul>${pack.labels.map((item) => `<li class="${settingMatches(item) ? "is-match" : ""}">${esc(item[state.lang])}</li>`).join("")}</ul>
        </details>`
      : "";
    return `
      <article class="feature${f.image ? "" : " feature--text"}${matched ? " is-hit" : ""}" id="${f.id}">
        ${media}
        <div>
          <h3>${esc(f[state.lang])}</h3>
          <p class="feature__alt" lang="${otherLang()}">${esc(f[otherLang()])}</p>
          <p class="feature__desc">${esc(pick(f.desc))}</p>
          <p class="card__path">${esc(pick(f.path))}</p>
          ${specs}
          ${settings}
        </div>
      </article>`;
  }

  function renderSections() {
    const t = tr();
    let html = "";
    let total = 0;
    CATEGORIES.forEach((cat) => {
      const items = SECTIONS.filter((s) => s.cat === cat.id && sectionMatches(s));
      if (!items.length) return;
      total += items.length;
      html += `
        <section class="group" id="group-${cat.id}">
          <header class="group__head">
            <h2>${esc(cat[state.lang])} <span lang="${otherLang()}">${esc(cat[otherLang()])}</span></h2>
            <span class="group__count">${t.groupCount(items.length)}</span>
          </header>
          <div class="grid">${items.map(sectionCard).join("")}</div>
        </section>`;
    });
    $("#sections").innerHTML = html || emptyState();
    return { total, all: SECTIONS.length };
  }

  function renderFeatures() {
    const t = tr();
    let html = "";
    let total = 0;
    FEATURE_GROUPS.forEach((group) => {
      const items = FEATURES.filter((f) => f.group === group.id && featureMatches(f));
      if (!items.length) return;
      total += items.length;
      html += `
        <section class="group" id="group-${group.id}">
          <header class="group__head">
            <h2>${esc(group[state.lang])} <span lang="${otherLang()}">${esc(group[otherLang()])}</span></h2>
            <span class="group__count">${t.groupCount(items.length)}</span>
          </header>
          ${items.map(featureCard).join("")}
        </section>`;
    });
    $("#features").innerHTML = html || emptyState();
    return { total, all: FEATURES.length };
  }

  function renderIndex() {
    const t = tr();
    const groups = state.tab === "sections" ? CATEGORIES : FEATURE_GROUPS;
    const items = state.tab === "sections" ? SECTIONS : FEATURES;
    const key = state.tab === "sections" ? "cat" : "group";
    const match = state.tab === "sections" ? sectionMatches : featureMatches;
    $("#index").innerHTML = `<h2>${esc(t.indexTitle)}</h2>` + groups.map((g) => {
      const count = items.filter((item) => item[key] === g.id && match(item)).length;
      if (q() && !count) return "";
      return `<a href="#group-${g.id}" data-group="${g.id}">${esc(g[state.lang])}<span>${count}</span></a>`;
    }).join("");
  }

  function renderCross(currentTotal) {
    const t = tr();
    const otherTotal = state.tab === "sections"
      ? FEATURES.filter(featureMatches).length
      : SECTIONS.filter(sectionMatches).length;
    const box = $("#cross-hit");
    if (!q() || otherTotal === 0) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    const tabName = state.tab === "sections" ? t.tabCustom : t.tabSections;
    box.hidden = false;
    box.innerHTML = `
      <span class="cross-hit__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      </span>
      <span class="cross-hit__text">
        <strong>${esc(t.crossTitle)}</strong>
        <span>${esc(t.cross(otherTotal, tabName))}</span>
      </span>
      <button type="button" id="cross-btn">${esc(t.crossBtn)}</button>`;
  }

  function renderStatic() {
    const t = tr();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = t.docTitle;
    document.querySelector('meta[name="description"]').content = t.docDesc;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t[el.dataset.i18n];
    });
    $("#search").placeholder = t.search;
    $("#lang-label").textContent = t.switchTo;
    renderTheme();
    $("#tab-sections").textContent = t.tabSections;
    $("#tab-custom").textContent = t.tabCustom;
    $("#index-toggle").textContent = t.indexToggle;
    $("#tips-title").textContent = t.tipsTitle;
    $("#tips-list").innerHTML = t.tips.map(([title, text]) => `<li><strong>${esc(title)}</strong><span>${esc(text)}</span></li>`).join("");
    $("#add-steps").innerHTML = t.addSteps.map((step) => `<li>${esc(step)}</li>`).join("");
    $("#sizes-open-label").textContent = t.sizesOpen;
    $("#sizes-open-hint").textContent = t.sizesHint;
    $("#sizes-open").setAttribute("aria-label", t.sizesOpen + ". " + t.sizesHint);
    $("#to-top").setAttribute("aria-label", t.toTop);
    $("#to-top").title = t.toTop;
    renderStart();
    if (!$("#sizes-sheet").hidden) renderSizesSheet();
    $(".lightbox__close").setAttribute("aria-label", t.close);
    document.querySelectorAll(".tab").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.tab === state.tab));
    $("#sections-panel").hidden = state.tab !== "sections";
    $("#custom-panel").hidden = state.tab !== "custom";
  }

  function tabCounts() {
    return {
      sections: SECTIONS.filter(sectionMatches).length,
      custom: FEATURES.filter(featureMatches).length
    };
  }

  function switchIfEmpty() {
    if (!state.query) return;
    const counts = tabCounts();
    const current = state.tab === "sections" ? counts.sections : counts.custom;
    const other = state.tab === "sections" ? counts.custom : counts.sections;
    if (current === 0 && other > 0) state.tab = state.tab === "sections" ? "custom" : "sections";
  }

  function syncTopbar() {
    const bar = document.querySelector(".topbar");
    if (bar) document.documentElement.style.setProperty("--top", bar.offsetHeight + "px");
  }

  let searchScrollTimer = 0;

  function scrollToFirstResult() {
    if (!state.query) return;
    const cross = $("#cross-hit");
    if (cross && !cross.hidden) {
      cross.scrollIntoView({ behavior: "instant", block: "start" });
      return;
    }
    const root = state.tab === "sections" ? $("#sections") : $("#features");
    const first = root && (root.querySelector(".card, .feature") || root.querySelector(".empty"));
    if (first) first.scrollIntoView({ behavior: "instant", block: "start" });
  }

  function queueSearchScroll() {
    clearTimeout(searchScrollTimer);
    searchScrollTimer = setTimeout(scrollToFirstResult, 180);
  }

  function renderAll() {
    renderStatic();
    const counts = state.tab === "sections" ? renderSections() : renderFeatures();
    if (state.tab === "sections") renderFeatures();
    else renderSections();
    $("#result-count").textContent = tr().results(counts.total, counts.all);
    renderIndex();
    renderRecent();
    renderCross(counts.total);
    syncTopbar();
    updateIndexSpy();
    updateToTop();
  }

  function setTab(tab, keepQuery) {
    state.tab = tab;
    if (!keepQuery) {
      state.query = "";
      $("#search").value = "";
    }
    renderAll();
  }

  function openLightbox(kind, id) {
    let src = "";
    let title = "";
    let alt = "";
    if (kind === "section") {
      const s = SECTIONS.find((x) => x.id === id);
      if (!s) return;
      src = SECTION_IMG + s.id + ".png";
      title = s[state.lang];
      alt = s[otherLang()];
    } else {
      const f = FEATURES.find((x) => x.id === id);
      if (!f || !f.image) return;
      src = FEATURE_IMG + f.image + ".png";
      title = f[state.lang];
      alt = f[otherLang()];
    }
    $("#lightbox-img").src = src;
    $("#lightbox-img").alt = title;
    $("#lightbox-title").textContent = title;
    $("#lightbox-alt").textContent = alt;
    $("#lightbox").hidden = false;
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
    if ($("#sizes-sheet").hidden) document.body.classList.remove("no-scroll");
  }

  function applyHash() {
    const hash = decodeURIComponent((location.hash || "").slice(1));
    if (!hash) return;
    if (hash === "custom" || hash === "custom-panel") {
      setTab("custom", true);
      return;
    }
    if (FEATURES.some((f) => f.id === hash) || FEATURE_GROUPS.some((g) => "group-" + g.id === hash)) {
      if (state.tab !== "custom") setTab("custom", true);
    } else if (SECTIONS.some((s) => s.id === hash) || CATEGORIES.some((c) => "group-" + c.id === hash)) {
      if (state.tab !== "sections") setTab("sections", true);
    }
    if (FEATURES.some((f) => f.id === hash)) rememberCard("custom", hash);
    if (SECTIONS.some((s) => s.id === hash)) rememberCard("sections", hash);
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView({ behavior: "instant" });
    updateIndexSpy();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();
    renderAll();
    window.addEventListener("load", applyHash);

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (state.theme === "system") applyTheme();
    });

    $("#theme-toggle").addEventListener("click", (e) => {
      e.stopPropagation();
      const menu = $("#theme-menu");
      const open = menu.hidden;
      menu.hidden = !open;
      $("#theme-toggle").setAttribute("aria-expanded", open ? "true" : "false");
    });

    $("#theme-menu").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme-mode]");
      if (!btn) return;
      state.theme = btn.dataset.themeMode;
      localStorage.setItem(THEME_KEY, state.theme);
      applyTheme();
      renderTheme();
      closeThemeMenu();
    });

    $("#lang-toggle").addEventListener("click", () => {
      state.lang = otherLang();
      localStorage.setItem(LANG_KEY, state.lang);
      renderAll();
    });

    $("#search").addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      switchIfEmpty();
      renderAll();
      queueSearchScroll();
    });

    document.querySelector(".tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) setTab(btn.dataset.tab, true);
    });

    $("#index-toggle").addEventListener("click", () => {
      const open = $("#index").classList.toggle("is-open");
      $("#index-toggle").setAttribute("aria-expanded", open ? "true" : "false");
    });

    $("#index").addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      $("#index").classList.remove("is-open");
      $("#index-toggle").setAttribute("aria-expanded", "false");
      setTimeout(updateIndexSpy, 50);
    });

    $("#start-dismiss").addEventListener("click", () => {
      try { localStorage.setItem(START_KEY, "1"); } catch (e) {}
      $("#start-guide").hidden = true;
    });

    $("#sizes-open").addEventListener("click", openSizes);
    $("#sizes-close").addEventListener("click", closeSizes);
    $("#sizes-print").addEventListener("click", printSizes);
    $("#sizes-download").addEventListener("click", downloadSizes);
    $("#sizes-sheet").addEventListener("click", (e) => {
      if (e.target.id === "sizes-sheet") closeSizes();
    });

    $("#to-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    let spyTick = 0;
    window.addEventListener("scroll", () => {
      updateToTop();
      if (spyTick) return;
      spyTick = requestAnimationFrame(() => {
        spyTick = 0;
        updateIndexSpy();
      });
    }, { passive: true });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#theme")) closeThemeMenu();
      if (e.target.id === "cross-btn") {
        setTab(state.tab === "sections" ? "custom" : "sections", true);
      }
      const suggest = e.target.closest("[data-suggest-query]");
      if (suggest) {
        state.tab = suggest.dataset.tab;
        state.query = suggest.dataset.suggestQuery;
        $("#search").value = state.query;
        renderAll();
        scrollToFirstResult();
        $("#search").focus();
      }
      const recent = e.target.closest("[data-recent-id]");
      if (recent) openRecent(recent.dataset.recentTab, recent.dataset.recentId);
      const card = e.target.closest(".card, .feature");
      if (card && card.id) rememberCard(card.classList.contains("feature") ? "custom" : "sections", card.id);
      const zoom = e.target.closest("[data-zoom]");
      if (zoom) {
        const [kind, id] = zoom.dataset.zoom.split(":");
        openLightbox(kind, id);
      }
    });

    $("#lightbox").addEventListener("click", (e) => {
      if (e.target.closest(".lightbox__img")) return;
      closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        closeSizes();
        closeThemeMenu();
      }
    });
  });
})();
