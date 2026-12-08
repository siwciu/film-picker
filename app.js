(() => {
  const view = document.getElementById("view");
  const progress = document.getElementById("progress");
  const navBack = document.getElementById("nav-back");
  const navTrailing = document.getElementById("nav-trailing");
  const tabbar = document.getElementById("tabbar");
  const tabButtons = [...tabbar.querySelectorAll(".tab")];
  const appVersion = document.getElementById("app-version").textContent;
  const metaDescription = document.getElementById("meta-description");

  const copy = {
    pl: {
      tabSurvey: "Dobierz", tabScenes: "Sceny", tabCatalog: "Katalog", tabMore: "Więcej", tabsLabel: "Nawigacja",
      step: (current, total) => `Krok ${current} z ${total}`,
      livePicks: (names) => `Teraz prowadzą: ${names}`,
      pool: (count) => `Do wyboru ${count} filmlooków. Kolejne odpowiedzi ustawią ranking.`,
      wizardLead: "Cztery pytania, jak przed wyborem filmu do aparatu: medium, temat, światło i efekt.",
      back: "Wstecz", restart: "Od nowa", threeLooks: "Twoje filmlooki",
      basedOn: (summary) => `Na podstawie: ${summary}.`,
      bestMatch: "Najlepsze dopasowanie", alsoFit: "Też pasują",
      toneNames: ["cień", "zieleń", "skóra", "niebo", "światło"],
      tonesLabel: (names) => `Próbki kolorów po efekcie: ${names}`,
      tonesNote: "Próbki to wzorcowe kolory przepuszczone przez tablicę podglądu GRKit.",
      blackAndWhite: "Czarno-biały", color: "Kolorowy",
      bestFor: "Najlepszy do: ",
      why: "Dlaczego ten film?",
      scenesLead: "Wybierz scenę, która jest najbliżej Twojego kadru — od razu dostaniesz trzy filmlooki.",
      scenesTitle: "Jaka to scena?",
      sceneLabel: "Scena", refine: "Doprecyzuj w ankiecie", backToScenes: "Wróć do scen",
      editAnswers: "Zmień odpowiedzi", recommendAgain: "Dobierz ponownie",
      resultNote: "FilmPicker podpowiada kierunek artystyczny. To nie jest pomiar światła ani gwarancja identycznego odwzorowania filmu.",
      allLooks: "Wszystkie filmlooki",
      catalogIntro: `${FILMS.length} wbudowanych efektów GRKit v1.7.3 z opisem, do czego najlepiej się nadają.`,
      catalogSource: "Efekty GRKit są dopasowaniami symulacji LUT, a nie dokładnymi odpowiednikami filmu. Ziarno i halację filmu dodaje osobno aparat (opcja „Follow Film”).",
      sourceLink: "Źródło i podglądy GRKit",
      footnote: "Filmlooki są dostępne w GRKit — świetnym projekcie ahonn dla aparatów RICOH GR.",
      footnoteLink: "Poznaj GRKit",
      colorGroup: "Kolor", bwGroup: "Czerń i biel", language: "Język",
      newLooksTitle: "Nowe filmlooki", aboutTitle: "O aplikacji", appVersionLabel: "Wersja FilmPicker",
      grkitVersionLabel: "Efekty GRKit",
      description: "Dobierz filmlook GRKit do tematu i światła.",
      checkLooks: "Sprawdź nowości", checkingLooks: "Sprawdzam filmlooki GRKit…",
      noNewLooks: "Brak nowych filmlooków",
      newLooks: (count) => count === 1 ? "Nowy filmlook GRKit" : `Nowe filmlooki GRKit (${count})`,
      updateCheckFailed: "Nie udało się sprawdzić nowości."
    },
    en: {
      tabSurvey: "Pick", tabScenes: "Scenes", tabCatalog: "Catalog", tabMore: "More", tabsLabel: "Navigation",
      step: (current, total) => `Step ${current} of ${total}`,
      livePicks: (names) => `Leading now: ${names}`,
      pool: (count) => `${count} film looks available. The next answers will rank them.`,
      wizardLead: "Four questions, just like choosing a roll of film: medium, subject, light and look.",
      back: "Back", restart: "Start over", threeLooks: "Your film looks",
      basedOn: (summary) => `Based on: ${summary}.`,
      bestMatch: "Best match", alsoFit: "Also a good fit",
      toneNames: ["shadow", "foliage", "skin", "sky", "highlight"],
      tonesLabel: (names) => `Colour samples after the effect: ${names}`,
      tonesNote: "The samples are reference colours run through the GRKit preview table.",
      blackAndWhite: "Black and white", color: "Colour",
      bestFor: "Best for: ",
      why: "Why this film?",
      scenesLead: "Pick the scene closest to your shot — you get three film looks right away.",
      scenesTitle: "What is the scene?",
      sceneLabel: "Scene", refine: "Refine in the questions", backToScenes: "Back to scenes",
      editAnswers: "Change answers", recommendAgain: "Recommend again",
      resultNote: "FilmPicker suggests an artistic direction. It does not measure light or guarantee an exact film reproduction.",
      allLooks: "All film looks",
      catalogIntro: `${FILMS.length} built-in GRKit v1.7.3 effects and what each one does best.`,
      catalogSource: "GRKit effects are LUT-simulation matches, not exact film equivalents. The film's grain and halation are added separately by the camera (the “Follow Film” option).",
      sourceLink: "GRKit source and previews",
      footnote: "The film looks are available in GRKit, a great project by ahonn for RICOH GR cameras.",
      footnoteLink: "Discover GRKit",
      colorGroup: "Colour", bwGroup: "Black and white", language: "Language",
      newLooksTitle: "New film looks", aboutTitle: "About", appVersionLabel: "FilmPicker version",
      grkitVersionLabel: "GRKit effects",
      description: "Find a GRKit film look for your subject and lighting.",
      checkLooks: "Check for new looks", checkingLooks: "Checking GRKit film looks…",
      noNewLooks: "No new film looks found.",
      newLooks: (count) => count === 1 ? "New GRKit film look" : `${count} new GRKit film looks`,
      updateCheckFailed: "Could not check for new looks."
    }
  };

  const GRKIT_API = "https://api.github.com/repos/ahonn/GRKit";
  const GRKIT_VERSION = "v1.7.3";
  const GRKIT_URL = "https://grkit.app/";
  const GRKIT_EFFECTS_URL = "https://grkit.app/install/#effects-label";
  const UPDATE_CHECK_INTERVAL = 24 * 60 * 60 * 1000;
  const UPDATE_CHECKED_AT_KEY = "film-picker-look-check-at";
  const UPDATE_STATUS_KEY = "film-picker-look-check-status";
  const UPDATE_IDS_KEY = "film-picker-new-look-ids";
  const LANGUAGE_KEY = "film-picker-language";
  const LANGUAGES = [["pl", "Polski"], ["en", "English"]];
  // Stable GRKit effect IDs of the catalog in films.js.
  const KNOWN_FILMLOOK_IDS = new Set(FILMS.map((film) => film.grkitId));

  // Answer icons: iOS-style tile colour + 24×24 stroke paths (`solid` = filled shapes).
  const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const OPTION_ICONS = {
    color: { color: "#0a84ff", paths: [circle(9, 9.5, 5), circle(15, 9.5, 5), circle(12, 14.5, 5)] },
    bw: { color: "#636366", paths: [circle(12, 12, 9)], solid: ["M12 3a9 9 0 0 0 0 18z"] },
    any: { color: "#af52de", paths: ["M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"] },
    portrait: { color: "#ff375f", paths: [circle(12, 8, 4), "M4 21a8 8 0 0 1 16 0"] },
    street: { color: "#0a84ff", paths: ["M12 3v18M12 5h7l2 2.5-2 2.5h-7M12 13H5l-2 2.5L5 18h7"] },
    everyday: { color: "#30b0c7", paths: ["M4 8h16v12H4zM9 8V5h6v3M4 13h16"] },
    landscape: { color: "#34c759", paths: ["M2 20l7-11 4 6 3-4 6 9z"] },
    nature: { color: "#2e9e5b", paths: ["M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l8-8"] },
    architecture: { color: "#a2845e", paths: ["M3 21h18M5 21V10M10 21V10M14 21V10M19 21V10M2 10l10-6 10 6z"] },
    sun: { color: "#ff9f0a", paths: [circle(12, 12, 4), "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"] },
    golden: { color: "#ff6b22", paths: ["M3 17h18M7 17a5 5 0 0 1 10 0M12 7v2M5.6 10.6l1.4 1M18.4 10.6l-1.4 1M8 21h8"] },
    overcast: { color: "#8e8e93", paths: ["M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.4 1.5A3.3 3.3 0 0 0 7 18z"] },
    moody: { color: "#5e7c86", paths: ["M4 8h16M2 12h20M4 16h16M7 20h10"] },
    blue: { color: "#5856d6", paths: ["M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"] },
    night: { color: "#af52de", paths: ["M4 21V8h7v13M11 21V3h9v18M7 12h1M7 16h1M14 7h2M14 11h2M14 15h2"] },
    indoor: { color: "#c98a00", paths: ["M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"] },
    natural: { color: "#34c759", paths: ["M4 5h16v14H4zM4 9h16M4 15h16M8 5v4M12 5v4M16 5v4M8 15v4M12 15v4M16 15v4"] },
    warm: { color: "#ff9f0a", paths: ["M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4.5 2.5-7 1.3 1.2 2.5 2.6 2.5 4.5"] },
    vivid: { color: "#ff375f", paths: ["M12 3c3 4.5 6 7.7 6 11a6 6 0 0 1-12 0c0-3.3 3-6.5 6-11z"] },
    cool: { color: "#32ade6", paths: ["M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 2 3-2M9 20l3-2 3 2"] },
    soft: { color: "#bf5af2", paths: [circle(9, 14, 5), circle(16, 8, 3), circle(17.5, 16.5, 2)] },
    classic: { color: "#8e8e93", paths: ["M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"] },
    clean: { color: "#30b0c7", paths: ["M4 20V4l16 16zM8 16h3v-3"] },
    cinematic: { color: "#5e5ce6", paths: ["M4 10h16v10H4zM4 10l1.5-5H20l-1.5 5M10 5l-2 5M15 5l-2 5"] },
    dramatic: { color: "#48484a", paths: ["M13 2L4 14h7l-1 8 9-12h-7z"] }
  };

  const answers = {};
  let currentStep = 0;
  let activeTab = "survey"; // "survey" | "scenes" | "catalog" | "more"
  let activeScene = null;   // scena, z której pochodzą bieżące odpowiedzi
  let expandedFilm = null;  // id of the alternative opened on the results screen
  let language = "pl";
  let updateState = { status: "idle", newIds: [] };

  try {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage === "pl" || savedLanguage === "en") language = savedLanguage;
  } catch (error) {
    console.error("Nie udało się odczytać zapisanego języka FilmPicker.", error);
  }

  const t = (key, ...args) => {
    const value = copy[language][key];
    return typeof value === "function" ? value(...args) : value;
  };

  // Tekst dwujęzyczny z films.js: { pl, en }.
  const loc = (text) => (text ? text[language] || text.pl : "");

  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makeButton = (className, text, onClick) => {
    const button = make("button", className, text);
    button.type = "button";
    if (onClick) button.addEventListener("click", onClick);
    return button;
  };

  // Screen header: optional caption, large title and subtitle.
  const makeScreen = (title, subtitle, caption) => {
    const section = make("section", "");
    if (caption) section.append(make("p", "step-caption", caption));
    section.append(make("h1", "large-title", title));
    if (subtitle) section.append(make("p", "subtitle", subtitle));
    return section;
  };

  // List row: { title, note, trailing: "check" | "chevron" | text, icon, onClick, href }.
  function makeRow({ title, note, trailing, icon, onClick, href, className = "" }) {
    let row;
    if (href) {
      row = make("a", `row ${className}`);
      row.href = href;
      row.target = "_blank";
      row.rel = "noreferrer";
    } else if (onClick) {
      row = makeButton(`row ${className}`, undefined, onClick);
    } else {
      row = make("div", `row ${className}`);
    }
    if (icon) row.append(icon);
    const text = make("span", "row-text");
    text.append(make("span", "row-title", title));
    if (note) text.append(make("span", "row-note", note));
    row.append(text);
    if (trailing === "check") {
      const check = make("span", "row-check");
      check.setAttribute("aria-hidden", "true");
      row.append(check);
    } else if (trailing === "chevron") {
      const chevron = make("span", "row-chevron");
      chevron.setAttribute("aria-hidden", "true");
      row.append(chevron);
    } else if (trailing) {
      row.append(make("span", "row-value", trailing));
    }
    return row;
  }

  const makeGroup = (rows, className = "") => {
    const group = make("div", `group ${className}`);
    group.append(...rows);
    return group;
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  function makeIcon(option) {
    const spec = OPTION_ICONS[option.value];
    const tile = make("span", "icon-tile");
    tile.setAttribute("aria-hidden", "true");
    if (!spec) {
      tile.classList.add("emoji");
      tile.textContent = option.icon;
      return tile;
    }
    tile.style.background = spec.color;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    const addPath = (d, className) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      if (className) path.setAttribute("class", className);
      svg.append(path);
    };
    (spec.solid || []).forEach((d) => addPath(d, "solid"));
    spec.paths.forEach((d) => addPath(d));
    tile.append(svg);
    return tile;
  }

  // Tone strip from film.tones: large with sample names, or a small tile for list rows.
  function makeToneStrip(film, small = false) {
    const strip = make("span", small ? "tone-mini" : "tone-strip");
    film.tones.forEach((colour) => {
      const swatch = make("span", "");
      swatch.style.background = colour;
      strip.append(swatch);
    });
    if (small) {
      strip.setAttribute("aria-hidden", "true");
      return strip;
    }
    strip.setAttribute("role", "img");
    strip.setAttribute("aria-label", t("tonesLabel", t("toneNames").join(", ")));
    const wrap = make("div", "tone-wrap");
    const names = make("div", "tone-names");
    names.setAttribute("aria-hidden", "true");
    t("toneNames").forEach((name) => names.append(make("span", "", name)));
    wrap.append(strip, names);
    return wrap;
  }

  // „Dlaczego ten film?”: one bar per answer that scored, relative to the axis maximum.
  function makeWhyBars(film) {
    const breakdown = scoreBreakdown(film, answers);
    if (!breakdown.length) return null;
    const box = make("div", "why");
    box.append(make("h3", "why-title", t("why")));
    breakdown.forEach(({ key, value, points }) => {
      const question = QUESTIONS.find((item) => item.key === key);
      box.append(make("span", "why-label", loc(chosenOption(question, value).label)));
      const bar = make("span", "why-bar");
      const fill = make("span", "");
      fill.style.width = `${Math.round((points / (WEIGHTS[key] * 3)) * 100)}%`;
      bar.append(fill);
      bar.setAttribute("aria-hidden", "true");
      box.append(bar, make("span", "why-points", `+${points}`));
    });
    return box;
  }

  const answerCount = () => Object.keys(answers).length;
  // Start screen: first question with no answers yet.
  const isAtStart = () => currentStep === 0 && answerCount() === 0;

  const chosenOption = (question, value) =>
    question.options.find((option) => option.value === value);

  // Po zmianie wcześniejszej odpowiedzi usuń późniejsze, które przestały być dostępne
  // (np. efekt „Dramatyczny” po przełączeniu z cz-b na kolor).
  function pruneAnswers() {
    for (const question of QUESTIONS) {
      const answer = answers[question.key];
      if (answer && !visibleOptions(question, answers).some((option) => option.value === answer)) {
        delete answers[question.key];
      }
    }
  }

  function applyLanguage() {
    const text = copy[language];
    document.documentElement.lang = language;
    metaDescription.content = text.description;
    tabbar.setAttribute("aria-label", text.tabsLabel);
    for (const button of tabButtons) {
      const key = `tab${button.dataset.tab[0].toUpperCase()}${button.dataset.tab.slice(1)}`;
      button.querySelector(".tab-label").textContent = text[key];
    }
  }

  // The update status lives in the More tab; redraw it when the check finishes.
  function renderUpdateStatus() {
    if (activeTab === "more") render();
  }

  function readUpdateCache() {
    try {
      const checkedAtValue = localStorage.getItem(UPDATE_CHECKED_AT_KEY);
      const status = localStorage.getItem(UPDATE_STATUS_KEY);
      const idsValue = localStorage.getItem(UPDATE_IDS_KEY);
      if (!checkedAtValue || !idsValue || !["none", "new", "error"].includes(status)) return null;

      const checkedAt = Number(checkedAtValue);
      const ids = JSON.parse(idsValue);
      if (!Number.isFinite(checkedAt) || !Array.isArray(ids) || ids.some((id) => typeof id !== "string")) {
        return null;
      }
      return { checkedAt, status, ids };
    } catch (error) {
      console.error("Nie udało się odczytać zapisanego wyniku sprawdzania filmlooków.", error);
      return null;
    }
  }

  function saveUpdateCache(checkedAt, status, ids) {
    try {
      localStorage.setItem(UPDATE_CHECKED_AT_KEY, String(checkedAt));
      localStorage.setItem(UPDATE_STATUS_KEY, status);
      localStorage.setItem(UPDATE_IDS_KEY, JSON.stringify(ids));
    } catch (error) {
      console.error("Nie udało się zapisać wyniku sprawdzania filmlooków.", error);
    }
  }

  async function fetchLatestFilmlookIds() {
    const requestOptions = {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      },
      cache: "no-store"
    };
    const releaseResponse = await fetch(`${GRKIT_API}/releases/latest`, requestOptions);
    if (!releaseResponse.ok) throw new Error(`GRKit release check returned HTTP ${releaseResponse.status}.`);
    const release = await releaseResponse.json();
    if (typeof release.tag_name !== "string" || !release.tag_name) {
      throw new Error("The latest GRKit release has no tag name.");
    }

    const treeResponse = await fetch(
      `${GRKIT_API}/git/trees/${encodeURIComponent(release.tag_name)}?recursive=1`,
      requestOptions
    );
    if (!treeResponse.ok) throw new Error(`GRKit effect check returned HTTP ${treeResponse.status}.`);
    const tree = await treeResponse.json();
    if (!Array.isArray(tree.tree) || tree.truncated) {
      throw new Error("The GRKit effect tree is missing or incomplete.");
    }

    const effectIds = tree.tree
      .filter((entry) => typeof entry.path === "string")
      .map((entry) => {
        const match = /^effects\/([^/]+)\/effect\.json$/.exec(entry.path);
        return match ? match[1] : null;
      })
      .filter(Boolean);
    if (effectIds.length === 0) throw new Error("The latest GRKit release contains no effect definitions.");
    return effectIds;
  }

  async function checkForNewFilmlooks(manual = false) {
    if (!manual) {
      const cached = readUpdateCache();
      const cacheAge = cached ? Date.now() - cached.checkedAt : -1;
      if (cached && cacheAge >= 0 && cacheAge < UPDATE_CHECK_INTERVAL) {
        updateState = { status: cached.status, newIds: cached.ids };
        renderUpdateStatus();
        return;
      }
    }

    updateState = { status: "checking", newIds: [] };
    renderUpdateStatus();
    try {
      const latestIds = await fetchLatestFilmlookIds();
      const newIds = latestIds.filter((id) => !KNOWN_FILMLOOK_IDS.has(id));
      const status = newIds.length ? "new" : "none";
      saveUpdateCache(Date.now(), status, newIds);
      updateState = { status, newIds };
    } catch (error) {
      console.error("Nie udało się sprawdzić nowych filmlooków GRKit.", error);
      saveUpdateCache(Date.now(), "error", []);
      updateState = { status: "error", newIds: [] };
    }
    renderUpdateStatus();
  }

  // Navigation bar: back button (left), trailing action (right), progress segments.
  function setNav({ back = null, trailing = null, showProgress = false } = {}) {
    for (const [button, spec] of [[navBack, back], [navTrailing, trailing]]) {
      button.hidden = !spec;
      button.textContent = spec ? spec.label : "";
      button.onclick = spec ? spec.onClick : null;
    }
    progress.hidden = !showProgress;
    if (showProgress) {
      progress.replaceChildren();
      QUESTIONS.forEach((question, index) => {
        progress.append(make("span", index <= currentStep ? "active" : ""));
      });
    }
  }

  const restartAction = () => (answerCount() ? { label: t("restart"), onClick: restart } : null);

  function renderScenes() {
    setNav();
    const section = makeScreen(t("scenesTitle"), t("scenesLead"));
    const grid = make("div", "scene-grid");
    SCENES.forEach((scene) => {
      const button = makeButton("scene-card", undefined, () => {
        clearAnswers();
        activeScene = scene;
        Object.assign(answers, scene.answers);
        currentStep = QUESTIONS.length;
        render();
        window.scrollTo(0, 0);
      });
      button.append(make("span", "scene-icon", scene.icon));
      button.append(make("span", "scene-title", loc(scene.title)));
      button.append(make("span", "scene-desc", loc(scene.desc)));
      grid.append(button);
    });
    section.append(grid);
    view.replaceChildren(section);
  }

  // Group footer under the answers: current top picks, or the pool size before style answers.
  function makeLivePicks() {
    if (answerCount() === 0) return null;
    const ranked = rankFilms(answers);
    const hasStyleAnswer = QUESTIONS.some((question) => question.key !== "kind" && answers[question.key]);
    if (!hasStyleAnswer) return make("p", "group-footer", t("pool", ranked.length));
    const names = ranked
      .filter((item) => item.score > 0)
      .slice(0, 3)
      .map(({ film }) => film.name)
      .join(", ");
    return names ? make("p", "group-footer", t("livePicks", names)) : null;
  }

  function renderQuestion() {
    const question = QUESTIONS[currentStep];
    setNav({
      back: currentStep > 0 ? { label: t("back"), onClick: () => { currentStep -= 1; render(); } } : null,
      trailing: restartAction(),
      showProgress: true
    });

    const section = make("section", "");
    if (isAtStart()) section.append(make("p", "intro", t("wizardLead")));
    section.append(make("p", "step-caption", t("step", currentStep + 1, QUESTIONS.length)));
    section.append(make("h1", "large-title", loc(question.title)));
    section.append(make("p", "subtitle", loc(question.hint)));

    const rows = visibleOptions(question, answers).map((option) => {
      const label = loc(option.label);
      const selected = answers[question.key] === option.value;
      const row = makeRow({
        title: label,
        note: loc(option.note),
        icon: makeIcon(option),
        trailing: selected ? "check" : null,
        onClick: () => {
          answers[question.key] = option.value;
          activeScene = null;
          expandedFilm = null;
          pruneAnswers();
          currentStep += 1;
          render();
          window.scrollTo(0, 0);
        }
      });
      row.setAttribute("aria-pressed", String(selected));
      return row;
    });
    const group = makeGroup(rows, "with-icons");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", loc(question.title));
    section.append(group);

    const picks = makeLivePicks();
    if (picks) section.append(picks);
    view.replaceChildren(section);
  }

  function renderResults() {
    const fromScene = Boolean(activeScene);
    setNav({
      back: fromScene
        ? { label: t("tabScenes"), onClick: backToScenes }
        : { label: t("back"), onClick: () => { currentStep = QUESTIONS.length - 1; render(); } },
      trailing: fromScene ? null : restartAction(),
      showProgress: !fromScene
    });

    const summary = QUESTIONS
      .map((question) => {
        const option = chosenOption(question, answers[question.key]);
        return option ? loc(option.label) : null;
      })
      .filter(Boolean)
      .join(", ");
    const caption = fromScene ? `${t("sceneLabel")}: ${loc(activeScene.title)}` : null;
    const section = makeScreen(t("threeLooks"), t("basedOn", summary), caption);

    const [best, ...others] = rankFilms(answers).slice(0, 3);
    const card = make("article", "film-card");
    card.append(makeToneStrip(best.film));
    const body = make("div", "film-card-body");
    body.append(make("div", "hero-rank", t("bestMatch")));
    body.append(make("h2", "hero-name", best.film.name));
    body.append(make("p", "hero-desc", loc(best.film.desc)));
    body.append(make("p", "hero-best", `${t("bestFor")}${loc(best.film.bestFor)}`));
    const why = makeWhyBars(best.film);
    if (why) body.append(why);
    card.append(body);
    section.append(card);

    // Alternatives: rows that expand in place to show the same details.
    section.append(make("h2", "group-title", t("alsoFit")));
    section.append(makeGroup(others.flatMap(({ film }) => {
      const open = expandedFilm === film.id;
      const row = makeRow({
        title: film.name,
        note: loc(film.desc),
        icon: makeToneStrip(film, true),
        trailing: "chevron",
        className: open ? "expanded" : "",
        onClick: () => {
          expandedFilm = open ? null : film.id;
          render();
        }
      });
      row.setAttribute("aria-expanded", String(open));
      if (!open) return [row];
      const details = make("div", "row-details");
      details.append(makeToneStrip(film));
      details.append(make("p", "hero-best", `${t("bestFor")}${loc(film.bestFor)}`));
      const filmWhy = makeWhyBars(film);
      if (filmWhy) details.append(filmWhy);
      return [row, details];
    }), "with-icons"));
    section.append(make("p", "group-footer", t("tonesNote")));

    const actions = make("div", "actions");
    actions.append(makeButton("button-primary", fromScene ? t("refine") : t("recommendAgain"), () => {
      if (fromScene) {
        // Odpowiedzi sceny zostają zaznaczone; ankieta zaczyna od początku.
        activeScene = null;
        activeTab = "survey";
        currentStep = 0;
        render();
      } else {
        restart();
      }
      window.scrollTo(0, 0);
    }));
    if (!fromScene) {
      actions.append(makeButton("button-plain", t("editAnswers"), () => {
        currentStep = QUESTIONS.length - 1;
        render();
        window.scrollTo(0, 0);
      }));
    }
    section.append(actions);
    section.append(make("p", "group-footer", t("resultNote")));
    view.replaceChildren(section);
  }

  function renderCatalog() {
    setNav();
    const section = makeScreen(t("allLooks"), t("catalogIntro"));
    for (const kind of ["color", "bw"]) {
      const films = FILMS.filter((film) => film.kind === kind);
      section.append(make("h2", "group-title", `${kind === "bw" ? t("bwGroup") : t("colorGroup")} (${films.length})`));
      section.append(makeGroup(films.map((film) => makeRow({
        title: film.name,
        note: `${loc(film.desc)} ${t("bestFor")}${loc(film.bestFor)}`,
        icon: makeToneStrip(film, true)
      })), "with-icons"));
    }
    section.append(make("p", "group-footer", t("catalogSource")));
    section.append(makeGroup([makeRow({ title: t("sourceLink"), href: GRKIT_EFFECTS_URL, trailing: "chevron", className: "accent" })]));
    view.replaceChildren(section);
  }

  function renderMore() {
    setNav();
    const section = makeScreen(t("tabMore"));

    section.append(make("h2", "group-title", t("language")));
    section.append(makeGroup(LANGUAGES.map(([code, name]) => {
      const row = makeRow({ title: name, trailing: code === language ? "check" : null, onClick: () => setLanguage(code) });
      row.lang = code;
      row.setAttribute("aria-pressed", String(code === language));
      return row;
    })));

    section.append(make("h2", "group-title", t("newLooksTitle")));
    const checkRow = makeRow({
      title: updateState.status === "checking" ? t("checkingLooks") : t("checkLooks"),
      className: "accent",
      onClick: () => checkForNewFilmlooks(true)
    });
    checkRow.disabled = updateState.status === "checking";
    const updateRows = [checkRow];
    if (updateState.status === "new") {
      updateRows.push(makeRow({ title: t("newLooks", updateState.newIds.length), note: updateState.newIds.join(", "), href: GRKIT_EFFECTS_URL, trailing: "chevron" }));
    } else if (updateState.status === "none" || updateState.status === "error") {
      updateRows.push(makeRow({ title: updateState.status === "none" ? t("noNewLooks") : t("updateCheckFailed") }));
    }
    const updateGroup = makeGroup(updateRows);
    updateGroup.setAttribute("role", "status");
    updateGroup.setAttribute("aria-live", "polite");
    section.append(updateGroup);

    section.append(make("h2", "group-title", t("aboutTitle")));
    section.append(makeGroup([
      makeRow({ title: t("appVersionLabel"), trailing: appVersion }),
      makeRow({ title: t("grkitVersionLabel"), trailing: GRKIT_VERSION }),
      makeRow({ title: t("footnoteLink"), href: GRKIT_URL, trailing: "chevron", className: "accent" }),
      makeRow({ title: t("sourceLink"), href: GRKIT_EFFECTS_URL, trailing: "chevron", className: "accent" })
    ]));
    section.append(make("p", "group-footer", t("footnote")));
    view.replaceChildren(section);
  }

  function render() {
    for (const button of tabButtons) {
      if (button.dataset.tab === activeTab) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
    const showResults = currentStep >= QUESTIONS.length;
    if (activeTab === "catalog") renderCatalog();
    else if (activeTab === "more") renderMore();
    else if (activeTab === "scenes") (activeScene && showResults ? renderResults : renderScenes)();
    else (showResults ? renderResults : renderQuestion)();
  }

  function clearAnswers() {
    for (const key of Object.keys(answers)) delete answers[key];
    activeScene = null;
    expandedFilm = null;
    currentStep = 0;
  }

  function restart() {
    clearAnswers();
    render();
  }

  function backToScenes() {
    clearAnswers();
    activeTab = "scenes";
    render();
    window.scrollTo(0, 0);
  }

  function selectTab(tab) {
    // Scene answers belong to the Scenes tab: the survey starts clean, and tapping
    // Scenes again returns to the scene list (like popping to the root on iOS).
    if (activeScene && (tab === "survey" || (tab === "scenes" && activeTab === "scenes"))) clearAnswers();
    activeTab = tab;
    render();
    window.scrollTo(0, 0);
  }

  function setLanguage(code) {
    language = code === "en" ? "en" : "pl";
    try {
      localStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
      console.error("Nie udało się zapisać ustawienia języka FilmPicker.", error);
    }
    applyLanguage();
    render();
  }

  tabButtons.forEach((button) => button.addEventListener("click", () => selectTab(button.dataset.tab)));

  applyLanguage();
  render();
  // Shows a cached result (< 24 h) immediately; otherwise asks GitHub.
  checkForNewFilmlooks();

  if ("serviceWorker" in navigator) {
    // Aplikacja z ekranu początkowego iPhone'a jest zwykle tylko wybudzana, a nie uruchamiana
    // od nowa, więc sama nie pobrałaby nowej wersji. Przy każdym powrocie sprawdzamy więc,
    // czy jest nowy service worker, a gdy przejmie stronę — przeładowujemy ją.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloadPending = false;
    const reloadIfIdle = () => {
      // Nie przerywaj wypełniania ankiety: poczekaj, aż aplikacja zejdzie w tło.
      if (reloadPending && (answerCount() === 0 || document.visibilityState === "hidden")) {
        reloadPending = false;
        window.location.reload();
      }
    };

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController) return; // pierwsza instalacja — strona jest już aktualna
      reloadPending = true;
      reloadIfIdle();
    });

    navigator.serviceWorker.register("./sw.js")
      .then((registration) => {
        const checkForAppUpdate = () => {
          registration.update().catch((error) => {
            console.error("Nie udało się sprawdzić aktualizacji FilmPicker.", error);
          });
        };
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") checkForAppUpdate();
          else reloadIfIdle();
        });
        window.addEventListener("pageshow", (event) => {
          if (event.persisted) checkForAppUpdate();
        });
      })
      .catch((error) => {
        console.error("Nie udało się zarejestrować service workera FilmPicker.", error);
      });
  }
})();
