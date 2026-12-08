(() => {
  const wizardView = document.getElementById("wizard-view");
  const catalogView = document.getElementById("catalog-view");
  const wizardContent = document.getElementById("wizard-content");
  const progressWrap = document.getElementById("progress-wrap");
  const progress = document.getElementById("progress");
  const stepLabel = document.getElementById("step-label");
  const answerCount = document.getElementById("answer-count");
  const catalogList = document.getElementById("catalog-list");
  const catalogToggle = document.getElementById("catalog-toggle");
  const languageSelect = document.getElementById("language-select");
  const checkUpdatesButton = document.getElementById("check-updates");
  const updateStatus = document.getElementById("update-status");
  const metaDescription = document.getElementById("meta-description");

  const colorCount = FILMS.filter((film) => film.kind === "color").length;
  const bwCount = FILMS.length - colorCount;

  const copy = {
    pl: {
      catalog: "Katalog", returnToQuestions: "Wróć do pytań", progress: "Postęp",
      step: (current, total) => `Krok ${current} z ${total}`,
      answers: (count) => `${count} odpowiedzi`,
      currentMatch: "Aktualne dopasowanie",
      livePicks: "Aktualne typy",
      pool: (count) => `Pula po wyborze · ${count} filmlooków`,
      answerForPicks: "Odpowiedz na kolejne pytania, aby ustawić kolejność rekomendacji.",
      findLook: "Znajdź swój filmlook", fitLook: "Dopasuj wygląd do kadru",
      wizardLead: "Cztery pytania, jak przed wyborem filmu do aparatu: medium, temat, światło i efekt.",
      back: "← Wstecz", restart: "Od początku", recommendations: "Twoje rekomendacje",
      proposals: "3 propozycje", ready: "Gotowe do zdjęć", threeLooks: "Trzy filmlooki dla Ciebie",
      basedOn: (summary) => `Na podstawie: ${summary}.`,
      bestMatch: "Najlepsze dopasowanie", alternative: (index) => `Alternatywa ${index}`,
      blackAndWhite: "Czarno-biały", color: "Kolorowy",
      bestFor: "Najlepszy do: ",
      why: "Dlaczego ten film? ",
      modeLabel: "Tryb wyboru", modeSurvey: "Ankieta", modeScenes: "Sceny",
      scenesLead: "Wybierz scenę, która jest najbliżej Twojego kadru — od razu dostaniesz trzy filmlooki.",
      scenesTitle: "Jaka to scena?",
      sceneLabel: "Scena", refine: "Doprecyzuj w ankiecie", backToScenes: "Wróć do scen",      editAnswers: "Zmień odpowiedzi", recommendAgain: "Dobierz ponownie",
      resultNote: "FilmPicker podpowiada kierunek artystyczny. To nie jest pomiar światła ani gwarancja identycznego odwzorowania filmu.",
      effectsGuide: "Przewodnik po efektach", allLooks: "Wszystkie filmlooki",
      catalogIntro: `${FILMS.length} wbudowanych efektów GRKit v1.7.3 z opisem, do czego najlepiej się nadają.`,
      catalogSource: "Efekty GRKit są dopasowaniami symulacji LUT, a nie dokładnymi odpowiednikami filmu. Ziarno i halację filmu dodaje osobno aparat (opcja „Follow Film”).",
      sourceLink: "Źródło i podglądy GRKit ↗",
      footnote: "Filmlooki są dostępne w GRKit — świetnym projekcie ahonn dla aparatów RICOH GR.",
      footnoteLink: "Poznaj GRKit ↗",
      colorGroup: "Kolor", bwGroup: "Czerń i biel", language: "Język",
      description: "Dobierz filmlook GRKit do tematu i światła.",
      checkLooks: "Sprawdź nowości", checkingLooks: "Sprawdzam filmlooki GRKit…",
      noNewLooks: "Brak nowych filmlooków",
      newLooks: (count) => count === 1 ? "Nowy filmlook GRKit" : `Nowe filmlooki GRKit (${count})`,
      updateCheckFailed: "Nie udało się sprawdzić nowości."
    },
    en: {
      catalog: "Catalog", returnToQuestions: "Back to questions", progress: "Progress",
      step: (current, total) => `Step ${current} of ${total}`,
      answers: (count) => `${count} answers`,
      currentMatch: "Current matches",
      livePicks: "Current picks",
      pool: (count) => `Available after selection · ${count} film looks`,
      answerForPicks: "Answer the next questions to rank the recommendations.",
      findLook: "Find your film look", fitLook: "Match a look to your scene",
      wizardLead: "Four questions, just like choosing a roll of film: medium, subject, light and look.",
      back: "← Back", restart: "Start over", recommendations: "Your recommendations",
      proposals: "3 suggestions", ready: "Ready to shoot", threeLooks: "Three film looks for you",
      basedOn: (summary) => `Based on: ${summary}.`,
      bestMatch: "Best match", alternative: (index) => `Alternative ${index}`,
      blackAndWhite: "Black and white", color: "Colour",
      bestFor: "Best for: ",
      why: "Why this film? ",
      modeLabel: "Choice mode", modeSurvey: "Questions", modeScenes: "Scenes",
      scenesLead: "Pick the scene closest to your shot — you get three film looks right away.",
      scenesTitle: "What is the scene?",
      sceneLabel: "Scene", refine: "Refine in the questions", backToScenes: "Back to scenes",      editAnswers: "Change answers", recommendAgain: "Recommend again",
      resultNote: "FilmPicker suggests an artistic direction. It does not measure light or guarantee an exact film reproduction.",
      effectsGuide: "Film look guide", allLooks: "All film looks",
      catalogIntro: `${FILMS.length} built-in GRKit v1.7.3 effects and what each one does best.`,
      catalogSource: "GRKit effects are LUT-simulation matches, not exact film equivalents. The film's grain and halation are added separately by the camera (the “Follow Film” option).",
      sourceLink: "GRKit source and previews ↗",
      footnote: "The film looks are available in GRKit, a great project by ahonn for RICOH GR cameras.",
      footnoteLink: "Discover GRKit ↗",
      colorGroup: "Colour", bwGroup: "Black and white", language: "Language",
      description: "Find a GRKit film look for your subject and lighting.",
      checkLooks: "Check for new looks", checkingLooks: "Checking GRKit film looks…",
      noNewLooks: "No new film looks found.",
      newLooks: (count) => count === 1 ? "New GRKit film look" : `${count} new GRKit film looks`,
      updateCheckFailed: "Could not check for new looks."
    }
  };

  const GRKIT_API = "https://api.github.com/repos/ahonn/GRKit";
  const UPDATE_CHECK_INTERVAL = 24 * 60 * 60 * 1000;
  const UPDATE_CHECKED_AT_KEY = "film-picker-look-check-at";
  const UPDATE_STATUS_KEY = "film-picker-look-check-status";
  const UPDATE_IDS_KEY = "film-picker-new-look-ids";
  // Stable GRKit effect IDs of the catalog in films.js.
  const KNOWN_FILMLOOK_IDS = FILMS.map((film) => film.grkitId);

  const answers = {};
  let currentStep = 0;
  let entryMode = "survey"; // "survey" | "scenes" — wybór wejścia na starcie
  let activeScene = null;   // scena, z której pochodzą bieżące odpowiedzi
  let catalogOpen = false;
  let language = "pl";
  let updateState = { status: "idle", newIds: [] };

  try {
    const savedLanguage = localStorage.getItem("film-picker-language");
    if (savedLanguage === "pl" || savedLanguage === "en") language = savedLanguage;
  } catch (error) {
    console.error("Nie udało się odczytać zapisanego języka FilmPicker.", error);
  }
  languageSelect.value = language;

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
    document.getElementById("language-label").textContent = text.language;
    document.getElementById("progress-wrap").setAttribute("aria-label", text.progress);
    document.getElementById("catalog-eyebrow").textContent = text.effectsGuide;
    document.getElementById("catalog-title").textContent = text.allLooks;
    document.getElementById("catalog-intro").textContent = text.catalogIntro;
    document.getElementById("catalog-source-copy").textContent = text.catalogSource;
    document.getElementById("catalog-source-link").textContent = text.sourceLink;
    document.getElementById("footnote-copy").textContent = text.footnote;
    document.getElementById("footnote-link").textContent = text.footnoteLink;
    catalogToggle.textContent = catalogOpen ? text.returnToQuestions : `${text.catalog} · ${FILMS.length}`;
    renderUpdateStatus();
  }

  function renderUpdateStatus() {
    checkUpdatesButton.textContent = t("checkLooks");
    checkUpdatesButton.disabled = updateState.status === "checking";
    updateStatus.replaceChildren();

    if (updateState.status === "checking") {
      updateStatus.textContent = t("checkingLooks");
    } else if (updateState.status === "none") {
      updateStatus.textContent = t("noNewLooks");
    } else if (updateState.status === "error") {
      updateStatus.textContent = t("updateCheckFailed");
    } else if (updateState.status === "new") {
      const link = make("a", "update-link", t("newLooks", updateState.newIds.length));
      link.href = "https://grkit.app/install/#effects-label";
      link.target = "_blank";
      link.rel = "noreferrer";
      updateStatus.append(link);
    }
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
      const knownIds = new Set(KNOWN_FILMLOOK_IDS);
      const newIds = latestIds.filter((id) => !knownIds.has(id));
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

  // „Dlaczego ten film?”: odpowiedzi, które dały punkty, np. „Kinowy +12 · Krajobraz +6”.
  function getWhy(film) {
    return scoreBreakdown(film, answers).map(({ key, value, points }) => {
      const question = QUESTIONS.find((item) => item.key === key);
      return `${loc(chosenOption(question, value).label)} +${points}`;
    });
  }

  // Przełącznik Ankieta / Sceny — tylko na starcie, zanim pojawią się odpowiedzi.
  function makeModeSwitch() {
    const wrap = make("div", "mode-switch");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", t("modeLabel"));
    [["survey", "modeSurvey"], ["scenes", "modeScenes"]].forEach(([mode, key]) => {
      const button = make("button", mode === entryMode ? "mode-button active" : "mode-button", t(key));
      button.type = "button";
      button.setAttribute("aria-pressed", String(mode === entryMode));
      button.addEventListener("click", () => {
        entryMode = mode;
        render();
      });
      wrap.append(button);
    });
    return wrap;
  }

  function renderScenes() {
    progressWrap.hidden = true;
    const section = document.createElement("section");
    section.append(make("p", "eyebrow", t("findLook")));
    section.append(make("h1", "", t("fitLook")));
    section.append(make("p", "lead", t("scenesLead")));
    section.append(makeModeSwitch());
    section.append(make("h2", "question-title", t("scenesTitle")));

    const grid = make("div", "scene-grid");
    SCENES.forEach((scene) => {
      const button = make("button", "scene-card");
      button.type = "button";
      button.append(make("span", "scene-icon", scene.icon));
      button.append(make("span", "scene-title", loc(scene.title)));
      button.append(make("span", "scene-desc", loc(scene.desc)));
      button.addEventListener("click", () => {
        activeScene = scene;
        Object.assign(answers, scene.answers);
        currentStep = QUESTIONS.length;
        render();
        window.scrollTo(0, 0);
      });
      grid.append(button);
    });
    section.append(grid);
    wizardContent.replaceChildren(section);
  }

  function renderProgress() {
    progress.replaceChildren();
    QUESTIONS.forEach((question, index) => {
      progress.append(make("span", index <= currentStep ? "active" : ""));
    });
  }

  function renderLivePicks() {
    if (Object.keys(answers).length === 0) return null;

    const ranked = rankFilms(answers);
    const hasStyleAnswer = QUESTIONS.some((question) => question.key !== "kind" && answers[question.key]);
    const box = make("aside", "live-picks");
    box.setAttribute("aria-label", t("currentMatch"));
    if (!hasStyleAnswer) {
      box.append(make("div", "live-label", t("pool", ranked.length)));
      box.append(make("p", "live-hint", t("answerForPicks")));
      return box;
    }
    box.append(make("div", "live-label", t("livePicks")));
    const chips = make("div", "chips");
    ranked
      .filter((item) => item.score > 0)
      .slice(0, 3)
      .forEach(({ film }) => chips.append(make("span", "chip", film.name)));
    box.append(chips);
    return box;
  }

  function renderQuestion() {
    const question = QUESTIONS[currentStep];
    progressWrap.hidden = false;
    stepLabel.textContent = t("step", currentStep + 1, QUESTIONS.length);
    answerCount.textContent = t("answers", Object.keys(answers).length);
    renderProgress();

    const section = document.createElement("section");
    section.append(make("p", "eyebrow", t("findLook")));
    section.append(make("h1", "", t("fitLook")));
    section.append(make("p", "lead", t("wizardLead")));
    if (currentStep === 0 && Object.keys(answers).length === 0) section.append(makeModeSwitch());
    section.append(make("h2", "question-title", loc(question.title)));
    section.append(make("p", "question-hint", loc(question.hint)));

    const options = make("div", "options grid");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", loc(question.title));
    visibleOptions(question, answers).forEach((option) => {
      const button = make("button", "option");
      button.type = "button";
      const label = loc(option.label);
      const note = loc(option.note);
      if (answers[question.key] === option.value) button.classList.add("selected");
      button.setAttribute("aria-label", note ? `${label}. ${note}` : label);
      button.setAttribute("aria-pressed", String(answers[question.key] === option.value));
      button.append(make("span", "option-icon", option.icon));
      const optionElement = make("span", "option-label", label);
      if (note) optionElement.append(make("span", "option-note", note));
      button.append(optionElement);
      button.addEventListener("click", () => {
        answers[question.key] = option.value;
        activeScene = null;
        pruneAnswers();
        currentStep += 1;
        render();
      });
      options.append(button);
    });
    section.append(options);

    const picks = renderLivePicks();
    if (picks) section.append(picks);

    const nav = make("div", "nav-row");
    if (currentStep > 0) {
      const back = make("button", "action secondary", t("back"));
      back.type = "button";
      back.addEventListener("click", () => {
        currentStep -= 1;
        render();
      });
      nav.append(back);
    }
    const reset = make("button", "text-button", t("restart"));
    reset.type = "button";
    reset.addEventListener("click", restart);
    nav.append(reset);
    section.append(nav);
    wizardContent.replaceChildren(section);
  }

  function renderResults() {
    progressWrap.hidden = false;
    stepLabel.textContent = t("recommendations");
    answerCount.textContent = t("proposals");
    renderProgress();

    const section = document.createElement("section");
    section.append(make("p", "eyebrow", t("ready")));
    section.append(make("h1", "", t("threeLooks")));
    if (activeScene) {
      const banner = make("div", "scene-banner");
      banner.append(make("span", "scene-icon", activeScene.icon));
      const copyBox = document.createElement("span");
      copyBox.append(make("span", "scene-banner-label", t("sceneLabel")));
      copyBox.append(make("span", "scene-banner-title", loc(activeScene.title)));
      banner.append(copyBox);
      section.append(banner);
    }
    const summary = QUESTIONS
      .map((question) => {
        const option = chosenOption(question, answers[question.key]);
        return option ? loc(option.label) : null;
      })
      .filter(Boolean)
      .join(" · ");
    section.append(make("p", "lead", t("basedOn", summary)));

    const results = make("div", "results");
    rankFilms(answers).slice(0, 3).forEach(({ film }, index) => {
      const card = make("article", index === 0 ? "result-card best" : "result-card");
      const top = make("div", "result-top");
      const identity = document.createElement("div");
      identity.append(make("div", "rank", index === 0 ? t("bestMatch") : t("alternative", index)));
      identity.append(make("h2", "film-name", film.name));
      identity.append(make("div", "film-kind", film.kind === "bw" ? t("blackAndWhite") : t("color")));
      top.append(identity);
      top.append(make("span", "chip", `#${index + 1}`));
      card.append(top);
      card.append(make("p", "film-desc", loc(film.desc)));
      card.append(makeBestFor(film));
      const why = getWhy(film);
      if (why.length) {
        const line = make("p", "match-reason");
        line.append(make("strong", "", t("why")), document.createTextNode(why.join(" · ")));
        card.append(line);
      }
      results.append(card);
    });
    section.append(results);

    const nav = make("div", "nav-row");
    const edit = make("button", "action secondary", activeScene ? t("refine") : t("editAnswers"));
    edit.type = "button";
    edit.addEventListener("click", () => {
      if (activeScene) {
        // Odpowiedzi sceny zostają zaznaczone; ankieta zaczyna od początku.
        activeScene = null;
        entryMode = "survey";
        currentStep = 0;
      } else {
        currentStep = QUESTIONS.length - 1;
      }
      render();
      window.scrollTo(0, 0);
    });
    const reset = make("button", "action primary", activeScene ? t("backToScenes") : t("recommendAgain"));
    reset.type = "button";
    reset.addEventListener("click", restart);
    nav.append(edit, reset);
    section.append(nav);
    section.append(make("p", "source-note", t("resultNote")));
    wizardContent.replaceChildren(section);
  }

  function makeBestFor(film) {
    const line = make("p", "best-for");
    line.append(make("strong", "", t("bestFor")), document.createTextNode(loc(film.bestFor)));
    return line;
  }

  function renderCatalog() {
    catalogList.replaceChildren();
    for (const kind of ["color", "bw"]) {
      const group = make("section", "");
      group.append(make("p", "eyebrow", `${kind === "bw" ? t("bwGroup") : t("colorGroup")} · ${kind === "bw" ? bwCount : colorCount}`));
      FILMS.filter((film) => film.kind === kind).forEach((film) => {
        const card = make("article", "catalog-card");
        const heading = make("div", "catalog-heading");
        heading.append(make("span", "catalog-name", film.name));
        heading.append(make("span", "catalog-type", kind === "bw" ? "B&W" : "Color"));
        card.append(heading);
        card.append(make("p", "", loc(film.desc)));
        card.append(makeBestFor(film));
        group.append(card);
      });
      catalogList.append(group);
    }
  }

  function render() {
    if (catalogOpen) return;
    wizardView.hidden = false;
    catalogView.hidden = true;
    if (currentStep >= QUESTIONS.length) renderResults();
    else if (entryMode === "scenes" && currentStep === 0 && Object.keys(answers).length === 0) renderScenes();
    else renderQuestion();
  }

  function restart() {
    for (const key of Object.keys(answers)) delete answers[key];
    activeScene = null;
    currentStep = 0;
    render();
  }

  catalogToggle.addEventListener("click", () => {
    catalogOpen = !catalogOpen;
    catalogToggle.setAttribute("aria-expanded", String(catalogOpen));
    applyLanguage();
    wizardView.hidden = catalogOpen;
    catalogView.hidden = !catalogOpen;
    if (catalogOpen) renderCatalog();
    else render();
  });

  languageSelect.addEventListener("change", () => {
    language = languageSelect.value === "en" ? "en" : "pl";
    try {
      localStorage.setItem("film-picker-language", language);
    } catch (error) {
      console.error("Nie udało się zapisać ustawienia języka FilmPicker.", error);
    }
    applyLanguage();
    if (catalogOpen) renderCatalog();
    else render();
  });

  checkUpdatesButton.addEventListener("click", () => checkForNewFilmlooks(true));

  const cachedUpdates = readUpdateCache();
  const cachedAge = cachedUpdates ? Date.now() - cachedUpdates.checkedAt : -1;
  if (cachedUpdates && cachedAge >= 0 && cachedAge < UPDATE_CHECK_INTERVAL) {
    updateState = {
      status: cachedUpdates.status,
      newIds: cachedUpdates.ids
    };
  }

  applyLanguage();
  render();
  if (updateState.status === "idle") checkForNewFilmlooks();

  if ("serviceWorker" in navigator) {
    // Aplikacja z ekranu początkowego iPhone'a jest zwykle tylko wybudzana, a nie uruchamiana
    // od nowa, więc sama nie pobrałaby nowej wersji. Przy każdym powrocie sprawdzamy więc,
    // czy jest nowy service worker, a gdy przejmie stronę — przeładowujemy ją.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloadPending = false;
    const reloadIfIdle = () => {
      // Nie przerywaj wypełniania ankiety: poczekaj, aż aplikacja zejdzie w tło.
      if (reloadPending && (Object.keys(answers).length === 0 || document.visibilityState === "hidden")) {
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
