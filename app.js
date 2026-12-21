(function () {
  "use strict";

  const STORAGE_KEY = "giu_personal_study_v1";
  const TOTAL_UNITS = (window.UNITS_INDEX && window.UNITS_INDEX.length) || 145;

  const defaultState = {
    theme: "light",
    completed: {},   // { [unitNum]: true }
    inputs: {},      // { [`u${unit}_e${exIdx}_i${itemIdx}`]: string }
    notes: {},       // { [unitNum]: string }
    sgAnswers: {}    // { [qId]: selectedIndex }
  };

  let state = loadState();
  let currentView = "home"; // "home" | "study-guide" | "progress" | "unit"
  let currentUnit = 1;
  let currentTab = "theory"; // "theory" | "exercises" | "answers" | "notes"
  let searchQuery = "";

  const el = {
    sidebar: document.getElementById("sidebar"),
    openSidebar: document.getElementById("openSidebar"),
    closeSidebar: document.getElementById("closeSidebar"),
    progressLabel: document.getElementById("progressLabel"),
    progressFill: document.getElementById("progressFill"),
    searchInput: document.getElementById("searchInput"),
    btnHome: document.getElementById("btnHome"),
    btnStudyGuide: document.getElementById("btnStudyGuide"),
    btnProgress: document.getElementById("btnProgress"),
    unitNav: document.getElementById("unitNav"),
    breadcrumb: document.getElementById("breadcrumb"),
    btnTheme: document.getElementById("btnTheme"),
    content: document.getElementById("content")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getUnitsData() {
    return window.UNITS_DATA || {};
  }

  function getRawUnits() {
    return window.ALL_UNITS_RAW || {};
  }

  function hasAnyUnitData(uNum) {
    return Boolean(getUnitsData()[uNum] || getRawUnits()[uNum]);
  }

  function getStudyGuide() {
    return window.STUDY_GUIDE || [];
  }

  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");
  }

  function updateProgressUI() {
    const doneCount = Object.values(state.completed).filter(Boolean).length;
    const pct = TOTAL_UNITS > 0 ? Math.round((doneCount / TOTAL_UNITS) * 100) : 0;
    el.progressLabel.textContent = `${doneCount} / ${TOTAL_UNITS}`;
    el.progressFill.style.width = `${pct}%`;
  }

  function setActiveNavPill() {
    [el.btnHome, el.btnStudyGuide, el.btnProgress].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle("active", btn.dataset.view === currentView);
    });
  }

  function renderSidebar() {
    const index = window.UNITS_INDEX || [];
    const data = getUnitsData();
    const q = searchQuery.trim().toLowerCase();

    const filtered = index.filter((u) => {
      if (!q) return true;
      return (
        String(u.unit).includes(q) ||
        u.title.toLowerCase().includes(q) ||
        u.category.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      el.unitNav.innerHTML = `<p class="subtitle" style="padding:12px;">Sin resultados para "${escapeHtml(q)}".</p>`;
      return;
    }

    const groups = new Map();
    for (const u of filtered) {
      if (!groups.has(u.category)) groups.set(u.category, []);
      groups.get(u.category).push(u);
    }

    let html = "";
    for (const [cat, items] of groups.entries()) {
      html += `<div class="cat-group"><div class="cat-title">${escapeHtml(cat)}</div>`;
      for (const u of items) {
        const isActive = currentView === "unit" && currentUnit === u.unit;
        const hasData = hasAnyUnitData(u.unit);
        const isDone = Boolean(state.completed[u.unit]);
        const cls = [
          "unit-item",
          isActive ? "active" : "",
          hasData ? "has-data" : "",
          isDone ? "done" : ""
        ].filter(Boolean).join(" ");
        html += `
          <button class="${cls}" data-unit="${u.unit}" title="Unit ${u.unit}: ${escapeHtml(u.title)}">
            <span class="unit-num">${u.unit}</span>
            <span class="unit-title-text">${escapeHtml(u.title)}</span>
          </button>`;
      }
      html += `</div>`;
    }

    el.unitNav.innerHTML = html;
    el.unitNav.querySelectorAll(".unit-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentUnit = Number(btn.dataset.unit);
        currentView = "unit";
        currentTab = "theory";
        closeMobileSidebar();
        render();
      });
    });
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove("open");
  }

  function renderHome() {
    el.breadcrumb.textContent = "Inicio";
    const data = getUnitsData();
    const raw = getRawUnits();
    const interactiveCount = Object.keys(data).length;
    const loadedUnits = Array.from(new Set([
      ...Object.keys(data).map(Number),
      ...Object.keys(raw).map(Number)
    ])).sort((a, b) => a - b);
    const doneCount = Object.values(state.completed).filter(Boolean).length;
    const sgCount = getStudyGuide().length;

    let quickLinks = "";
    if (loadedUnits.length > 0) {
      quickLinks = loadedUnits.map((n) => {
        const meta = (window.UNITS_INDEX || []).find((u) => u.unit === n);
        const title = meta ? meta.title : `Unit ${n}`;
        const done = Boolean(state.completed[n]);
        const badge = data[n] ? " ★" : "";
        return `
          <button class="btn-secondary" data-goto-unit="${n}" style="text-align:left;">
            <strong>Unit ${n}</strong> — ${escapeHtml(title)}${badge} ${done ? "✓" : ""}
          </button>`;
      }).join("");
    } else {
      quickLinks = `<p class="subtitle">Aún no hay unidades cargadas.</p>`;
    }

    el.content.innerHTML = `
      <div class="card hero">
        <h2>English Grammar in Use — Estudio Personal</h2>
        <p>Aplicación local y sin conexión para estudiar las lecciones del libro (5.ª edición, Raymond Murphy) con tus respuestas guardadas en el navegador y las claves oficiales del propio libro.</p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn-primary" id="heroStart">Ir a Unit 1</button>
          <button class="btn-secondary" id="heroSG">Abrir Study Guide</button>
        </div>
        <div class="stats-grid">
          <div class="stat-box">
            <div class="num">${doneCount} / ${TOTAL_UNITS}</div>
            <div class="lbl">Unidades completadas</div>
          </div>
          <div class="stat-box">
            <div class="num">${loadedUnits.length}</div>
            <div class="lbl">Unidades con ejercicios y clave (${interactiveCount} interactivas)</div>
          </div>
          <div class="stat-box">
            <div class="num">${sgCount}</div>
            <div class="lbl">Preguntas de Study Guide</div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">Unidades disponibles (${loadedUnits.length})</h3>
        <p class="subtitle" style="margin-top:0;">Las marcadas con <strong>★</strong> tienen modo interactivo con autocorrección.</p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:10px; max-height:420px; overflow-y:auto; padding-right:4px;">
          ${quickLinks}
        </div>
      </div>
    `;

    el.content.querySelector("#heroStart")?.addEventListener("click", () => {
      currentView = "unit";
      currentUnit = loadedUnits[0] || 1;
      currentTab = "theory";
      render();
    });
    el.content.querySelector("#heroSG")?.addEventListener("click", () => {
      currentView = "study-guide";
      render();
    });
    el.content.querySelectorAll("[data-goto-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentView = "unit";
        currentUnit = Number(btn.dataset.gotoUnit);
        currentTab = "theory";
        render();
      });
    });
  }

  function renderStudyGuide() {
    el.breadcrumb.textContent = "Study Guide";
    const items = getStudyGuide();

    if (!items.length) {
      el.content.innerHTML = `<div class="card"><p>No hay preguntas de Study Guide cargadas todavía.</p></div>`;
      return;
    }

    let correct = 0;
    let answered = 0;
    for (const q of items) {
      if (state.sgAnswers[q.id] !== undefined) {
        answered++;
        if (state.sgAnswers[q.id] === q.answerIndex) correct++;
      }
    }

    let html = `
      <div class="card hero">
        <h2>Study Guide (Diagnóstico)</h2>
        <p>Respuestas extraídas del <em>Key to Study guide</em> del libro. Al responder, verás la opción correcta y un enlace directo a la unidad recomendada.</p>
        <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <span class="tag ok">Respondidas: ${answered} / ${items.length}</span>
          <span class="tag">Aciertos: ${correct}</span>
          <button class="btn-secondary" id="sgReset">Reiniciar respuestas</button>
        </div>
      </div>
    `;

    for (const q of items) {
      const selected = state.sgAnswers[q.id];
      const hasAnswered = selected !== undefined;
      html += `<div class="card">
        <div class="exercise-header">
          <div><span class="ex-badge">${escapeHtml(q.section || q.id)}</span> <strong>${escapeHtml(q.prompt)}</strong></div>
          <button class="btn-ghost" data-goto-unit="${q.unit}">Unit ${q.unit}</button>
        </div>`;
      q.options.forEach((opt, idx) => {
        const cls = ["sg-option"];
        if (hasAnswered) {
          if (idx === q.answerIndex) cls.push("correct");
          else if (idx === selected) cls.push("wrong");
        }
        html += `<div class="${cls.join(" ")}" data-sg-id="${escapeHtml(q.id)}" data-sg-idx="${idx}">
          <span>${String.fromCharCode(65 + idx)}.</span>
          <span>${escapeHtml(opt)}</span>
        </div>`;
      });
      if (hasAnswered) {
        html += `<div class="answer-box">Clave del libro: <strong>${escapeHtml(q.bookKey || q.options[q.answerIndex])}</strong> — Repasar Unit ${q.unit}</div>`;
      }
      html += `</div>`;
    }

    el.content.innerHTML = html;

    el.content.querySelector("#sgReset")?.addEventListener("click", () => {
      state.sgAnswers = {};
      saveState();
      renderStudyGuide();
    });

    el.content.querySelectorAll(".sg-option").forEach((optEl) => {
      optEl.addEventListener("click", () => {
        const id = optEl.dataset.sgId;
        const idx = Number(optEl.dataset.sgIdx);
        state.sgAnswers[id] = idx;
        saveState();
        renderStudyGuide();
      });
    });

    el.content.querySelectorAll("[data-goto-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentView = "unit";
        currentUnit = Number(btn.dataset.gotoUnit);
        currentTab = "theory";
        render();
      });
    });
  }

  function renderProgress() {
    el.breadcrumb.textContent = "Progreso";
    const index = window.UNITS_INDEX || [];
    const groups = new Map();
    for (const u of index) {
      if (!groups.has(u.category)) groups.set(u.category, []);
      groups.get(u.category).push(u);
    }

    let html = `
      <div class="card hero">
        <h2>Tu progreso</h2>
        <p>Se guarda automáticamente en este navegador (<code>localStorage</code>).</p>
        <button class="btn-secondary" id="resetAllBtn">Borrar todo el progreso y notas</button>
      </div>
      <div class="card">
        <h3 style="margin-top:0;">Desglose por categoría</h3>
    `;

    for (const [cat, items] of groups.entries()) {
      const done = items.filter((u) => state.completed[u.unit]).length;
      const pct = Math.round((done / items.length) * 100);
      html += `
        <div style="margin-bottom:14px;">
          <div class="progress-row">
            <strong>${escapeHtml(cat)}</strong>
            <span>${done} / ${items.length} (${pct}%)</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }

    html += `</div>`;
    el.content.innerHTML = html;

    el.content.querySelector("#resetAllBtn")?.addEventListener("click", () => {
      if (!confirm("¿Seguro que quieres borrar todo tu progreso, respuestas y notas?")) return;
      state = structuredClone(defaultState);
      saveState();
      render();
    });
  }

  function renderUnit() {
    const meta = (window.UNITS_INDEX || []).find((u) => u.unit === currentUnit);
    const title = meta ? meta.title : `Unit ${currentUnit}`;
    const category = meta ? meta.category : "";
    const unitData = getUnitsData()[currentUnit];
    const rawData = getRawUnits()[currentUnit];
    const isDone = Boolean(state.completed[currentUnit]);

    el.breadcrumb.textContent = `Unit ${currentUnit} — ${title}`;

    let bodyHtml = "";
    if (!unitData && !rawData) {
      bodyHtml = `
        <div class="card">
          <h3 style="margin-top:0;">Contenido pendiente de extracción</h3>
          <p class="subtitle">Esta unidad todavía no se ha añadido a los archivos de datos locales. Puedes marcarla como completada y guardar tus propias notas mientras tanto.</p>
          <div class="note-box" style="margin-top:14px;">
            <label for="unitNote"><strong>Tus notas personales:</strong></label>
            <textarea id="unitNote" placeholder="Escribe tus notas de esta unidad...">${escapeHtml(state.notes[currentUnit] || "")}</textarea>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="tabs">
          <button class="tab-btn ${currentTab === "theory" ? "active" : ""}" data-tab="theory">Teoría</button>
          <button class="tab-btn ${currentTab === "exercises" ? "active" : ""}" data-tab="exercises">Ejercicios</button>
          <button class="tab-btn ${currentTab === "answers" ? "active" : ""}" data-tab="answers">Respuestas del libro</button>
          <button class="tab-btn ${currentTab === "notes" ? "active" : ""}" data-tab="notes">Notas</button>
        </div>
        <div id="tabPanel">${unitData ? renderTabPanel(unitData) : renderRawTabPanel(rawData)}</div>
      `;
    }

    el.content.innerHTML = `
      <div class="card">
        <div class="unit-header">
          <div>
            <span class="unit-badge">UNIT ${currentUnit}</span>
            ${category ? `<span class="tag" style="margin-left:6px;">${escapeHtml(category)}</span>` : ""}
            <h2>${escapeHtml(title)}</h2>
          </div>
          <button class="${isDone ? "btn-success" : "btn-secondary"}" id="toggleDoneBtn">
            ${isDone ? "✓ Completada" : "Marcar completada"}
          </button>
        </div>
      </div>

      ${bodyHtml}

      <div class="unit-footer-nav">
        <button class="btn-secondary" id="prevUnitBtn" ${currentUnit <= 1 ? "disabled" : ""}>← Unit ${Math.max(1, currentUnit - 1)}</button>
        <button class="btn-secondary" id="nextUnitBtn" ${currentUnit >= TOTAL_UNITS ? "disabled" : ""}>Unit ${Math.min(TOTAL_UNITS, currentUnit + 1)} →</button>
      </div>
    `;

    el.content.querySelector("#toggleDoneBtn")?.addEventListener("click", () => {
      state.completed[currentUnit] = !state.completed[currentUnit];
      saveState();
      updateProgressUI();
      renderSidebar();
      renderUnit();
    });

    el.content.querySelector("#prevUnitBtn")?.addEventListener("click", () => {
      if (currentUnit > 1) {
        currentUnit--;
        currentTab = "theory";
        render();
      }
    });

    el.content.querySelector("#nextUnitBtn")?.addEventListener("click", () => {
      if (currentUnit < TOTAL_UNITS) {
        currentUnit++;
        currentTab = "theory";
        render();
      }
    });

    el.content.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        renderUnit();
      });
    });

    const noteEl = el.content.querySelector("#unitNote");
    if (noteEl) {
      noteEl.addEventListener("input", () => {
        state.notes[currentUnit] = noteEl.value;
        saveState();
      });
    }

    bindExerciseEvents();
  }

  function renderTabPanel(unitData) {
    if (currentTab === "theory") {
      const sections = unitData.theory || [];
      if (!sections.length) return `<div class="card"><p>Sin secciones de teoría.</p></div>`;
      return sections.map((sec) => `
        <div class="theory-section">
          <h3>${escapeHtml(sec.title)}</h3>
          ${sec.body ? `<p>${escapeHtml(sec.body)}</p>` : ""}
          ${sec.bullets && sec.bullets.length ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
        </div>
      `).join("");
    }

    if (currentTab === "exercises") {
      const exercises = unitData.exercises || [];
      if (!exercises.length) return `<div class="card"><p>Sin ejercicios cargados.</p></div>`;
      return exercises.map((ex, exIdx) => `
        <div class="exercise-block">
          <div class="exercise-header">
            <div><span class="ex-badge">${escapeHtml(ex.id)}</span> <strong>${escapeHtml(ex.title)}</strong></div>
            <button class="btn-ghost" data-reveal-ex="${exIdx}">Mostrar/ocultar claves</button>
          </div>
          ${ex.wordBank ? `<div class="word-bank">${escapeHtml(ex.wordBank)}</div>` : ""}
          ${ex.imageNote ? `<div class="word-bank" style="background:var(--accent-soft); color:var(--accent);">${escapeHtml(ex.imageNote)}</div>` : ""}
          ${(ex.items || []).map((item, itemIdx) => {
            if (item.isExample) {
              return `
                <div class="ex-item" style="opacity:0.9;">
                  <div class="ex-prompt"><span class="tag ok" style="margin-right:6px;">Ejemplo</span><strong>${escapeHtml(item.n)}.</strong> ${escapeHtml(item.prompt)}</div>
                  <div class="answer-box">Ejemplo del libro: ${escapeHtml(item.answer)}</div>
                </div>
              `;
            }
            const key = `u${currentUnit}_e${exIdx}_i${itemIdx}`;
            const val = state.inputs[key] || "";
            return `
              <div class="ex-item">
                <div class="ex-prompt"><strong>${escapeHtml(item.n)}.</strong> ${escapeHtml(item.prompt)}</div>
                <div class="ex-controls">
                  <input class="ex-input" type="text" data-input-key="${key}" value="${escapeHtml(val)}" placeholder="Escribe tu respuesta..." />
                  <button class="btn-secondary" data-check-one="${key}" data-answer="${escapeHtml(item.answer)}">Comprobar</button>
                  <button class="btn-ghost" data-reveal-one="${key}">Clave del libro</button>
                </div>
                <div class="answer-box hidden" id="chk-${key}"></div>
                <div class="answer-box hidden" id="ans-${key}">Libro: ${escapeHtml(item.answer)}</div>
              </div>
            `;
          }).join("")}
        </div>
      `).join("");
    }

    if (currentTab === "answers") {
      const exercises = unitData.exercises || [];
      if (!exercises.length) return `<div class="card"><p>Sin claves cargadas.</p></div>`;
      return `
        <div class="card">
          <p class="subtitle" style="margin-top:0;">Respuestas textuales extraídas de <strong>Key to Exercises</strong> del libro:</p>
          ${exercises.map((ex) => `
            <div style="margin-bottom:14px;">
              <h3 style="margin:0 0 6px;"><span class="ex-badge">${escapeHtml(ex.id)}</span></h3>
              <ul style="margin:0; padding-left:20px;">
                ${(ex.items || []).map((item) => `<li><strong>${escapeHtml(item.n)}.</strong> ${escapeHtml(item.answer)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (currentTab === "notes") {
      return `
        <div class="card note-box">
          <label for="unitNote"><strong>Tus notas personales para Unit ${currentUnit}:</strong></label>
          <textarea id="unitNote" placeholder="Escribe dudas, ejemplos propios o resúmenes...">${escapeHtml(state.notes[currentUnit] || "")}</textarea>
        </div>
      `;
    }

    return "";
  }

  function renderRawTabPanel(rawData) {
    const preStyle = "white-space:pre-wrap; font-family:inherit; line-height:1.65; margin:0; font-size:0.95rem;";
    if (currentTab === "theory") {
      return renderRawTheory(rawData.theory || "Sin texto de teoría.");
    }
    if (currentTab === "exercises") {
      return renderRawExercises(rawData.exercises || "Sin texto de ejercicios.", rawData.key || "");
    }
    if (currentTab === "answers") {
      return renderRawAnswers(rawData.key || "Sin clave disponible.");
    }
    if (currentTab === "notes") {
      return `
        <div class="card note-box">
          <label for="unitNote"><strong>Tus notas personales para Unit ${currentUnit}:</strong></label>
          <textarea id="unitNote" placeholder="Escribe dudas, ejemplos propios o resúmenes...">${escapeHtml(state.notes[currentUnit] || "")}</textarea>
        </div>
      `;
    }
    return "";
  }

  function splitRawExerciseSections(text) {
    const unitPrefix = String(currentUnit);
    const idPattern = new RegExp(`(?:^|\\n)${unitPrefix}\\.([0-9]+)\\b`, "g");
    const matches = Array.from(text.matchAll(idPattern));
    if (!matches.length) return [];

    return matches.map((match, idx) => {
      const start = match.index + match[0].length;
      const end = idx + 1 < matches.length ? matches[idx + 1].index : text.length;
      return {
        id: `${unitPrefix}.${match[1]}`,
        body: text.slice(start, end).trim()
      };
    });
  }

  function parseRawExerciseItems(body) {
    const itemPattern = /(?:^|\n)\s*(\d+[a-z]?|[a-z]\))\s+(.+?)(?=\n\s*(?:\d+[a-z]?|[a-z]\))\s+|$)/gs;
    const matches = Array.from(body.matchAll(itemPattern));
    if (!matches.length) {
      return { title: body.split("\n")[0] || "Exercise", items: [] };
    }

    const firstItemIndex = matches[0].index;
    const title = body.slice(0, firstItemIndex).replace(/^\s*[\r\n]+/, "").replace(/\s+/g, " ").trim();
    const items = matches.map((match) => ({
      n: match[1].replace(/\)$/, ""),
      prompt: match[2].replace(/\s+/g, " ").trim()
    }));
    return { title: title || "Exercise", items };
  }

  function parseRawKeyAnswers(keyText) {
    const answers = {};
    for (const section of splitRawExerciseSections(keyText)) {
      const itemPattern = /(?:^|\n)\s*(\d+[a-z]?|[a-z]\))\s+(.+?)(?=\n\s*(?:\d+[a-z]?|[a-z]\))\s+|$)/gs;
      for (const match of section.body.matchAll(itemPattern)) {
        answers[`${section.id}_${match[1].replace(/\)$/, "")}`] = match[2].replace(/\s+/g, " ").trim();
      }
    }
    return answers;
  }

  function renderRawTheory(theoryText) {
    const clean = theoryText.replace(/^\s*Unit\s*\n?\s*\d+\s*/i, "").trim();
    const lines = clean
      .split(/\n+/)
      .map((line) => line.trim())
      .filter((line) => line && !/^(?:[A-Z]|Exercises?|Unit|\d{1,3})$/.test(line));
    return `
      <div class="theory-section">
        <h3>Teoría</h3>
        ${lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      </div>
    `;
  }

  function renderRawExercises(exerciseText, keyText) {
    const sections = splitRawExerciseSections(exerciseText);
    if (!sections.length) {
      return `<div class="card"><pre style="white-space:pre-wrap; font-family:inherit; line-height:1.65; margin:0;">${escapeHtml(exerciseText)}</pre></div>`;
    }

    const keyAnswers = parseRawKeyAnswers(keyText);
    return sections.map((section, exIdx) => {
      const parsed = parseRawExerciseItems(section.body);
      if (!parsed.items.length) {
        return `
          <div class="exercise-block">
            <div class="exercise-header">
              <div><span class="ex-badge">${escapeHtml(section.id)}</span> <strong>${escapeHtml(parsed.title)}</strong></div>
              <button class="btn-ghost" data-reveal-ex="${exIdx}">Mostrar/ocultar claves</button>
            </div>
            <pre style="white-space:pre-wrap; font-family:inherit; line-height:1.65; margin:0;">${escapeHtml(section.body)}</pre>
          </div>
        `;
      }

      return `
        <div class="exercise-block">
          <div class="exercise-header">
            <div><span class="ex-badge">${escapeHtml(section.id)}</span> <strong>${escapeHtml(parsed.title)}</strong></div>
            <button class="btn-ghost" data-reveal-ex="${exIdx}">Mostrar/ocultar claves</button>
          </div>
          ${parsed.items.map((item, itemIdx) => {
            const key = `u${currentUnit}_r${exIdx}_i${itemIdx}`;
            const val = state.inputs[key] || "";
            const answer = keyAnswers[`${section.id}_${item.n}`] || "";
            const isExample = item.n === "1" && (answer === "" || /\bexample answers\b/i.test(section.body));
            if (isExample) {
              return `
                <div class="ex-item" style="opacity:0.9;">
                  <div class="ex-prompt"><span class="tag ok" style="margin-right:6px;">Ejemplo</span><strong>${escapeHtml(item.n)}.</strong> ${escapeHtml(item.prompt)}</div>
                  ${answer ? `<div class="answer-box">Ejemplo del libro: ${escapeHtml(answer)}</div>` : ""}
                </div>
              `;
            }
            return `
              <div class="ex-item">
                <div class="ex-prompt"><strong>${escapeHtml(item.n)}.</strong> ${escapeHtml(item.prompt)}</div>
                <div class="ex-controls">
                  <input class="ex-input" type="text" data-input-key="${key}" value="${escapeHtml(val)}" placeholder="Escribe tu respuesta..." />
                  ${answer ? `<button class="btn-secondary" data-check-one="${key}" data-answer="${escapeHtml(answer)}">Comprobar</button>` : ""}
                  ${answer ? `<button class="btn-ghost" data-reveal-one="${key}">Clave del libro</button>` : ""}
                </div>
                ${answer ? `<div class="answer-box hidden" id="chk-${key}"></div>
                <div class="answer-box hidden" id="ans-${key}">Libro: ${escapeHtml(answer)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      `;
    }).join("");
  }

  function renderRawAnswers(keyText) {
    const sections = splitRawExerciseSections(keyText);
    if (!sections.length) {
      return `<div class="card"><p class="subtitle" style="margin-top:0;">Respuestas textuales extraídas de <strong>Key to Exercises</strong> del libro:</p><pre style="white-space:pre-wrap; font-family:inherit; line-height:1.65; margin:0;">${escapeHtml(keyText)}</pre></div>`;
    }

    return `
      <div class="card">
        <p class="subtitle" style="margin-top:0;">Respuestas textuales extraídas de <strong>Key to Exercises</strong> del libro:</p>
        ${sections.map((section) => {
          const parsed = parseRawExerciseItems(section.body);
          return `
            <div style="margin-bottom:14px;">
              <h3 style="margin:0 0 6px;"><span class="ex-badge">${escapeHtml(section.id)}</span></h3>
              <pre style="white-space:pre-wrap; font-family:inherit; line-height:1.65; margin:0; font-size:0.9rem;">${escapeHtml(section.body)}</pre>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function normalizeAnswer(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/[.?!]+$/g, "")
      .trim();
  }

  function matchesBookAnswer(userInput, bookAnswer) {
    const u = normalizeAnswer(userInput);
    if (!u) return false;
    const variants = String(bookAnswer || "")
      .split(/\s+\/\s+|\s+or\s+/i)
      .map(normalizeAnswer)
      .filter(Boolean);
    return variants.includes(u);
  }

  function bindExerciseEvents() {
    el.content.querySelectorAll(".ex-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.inputs[inp.dataset.inputKey] = inp.value;
        saveState();
      });
      inp.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        inp.closest(".ex-item")?.querySelector("[data-check-one]")?.click();
      });
    });

    el.content.querySelectorAll("[data-check-one]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.checkOne;
        const expected = btn.dataset.answer || "";
        const val = state.inputs[key] || "";
        const chk = document.getElementById(`chk-${key}`);
        if (!chk) return;
        chk.classList.remove("hidden");
        if (!val.trim()) {
          chk.style.background = "var(--warn-soft)";
          chk.style.color = "var(--warn)";
          chk.textContent = "Escribe una respuesta antes de comprobar.";
        } else if (matchesBookAnswer(val, expected)) {
          chk.style.background = "var(--success-soft)";
          chk.style.color = "var(--success)";
          chk.textContent = "✓ Correcto (coincide con la clave del libro).";
        } else {
          chk.style.background = "rgba(201, 59, 59, 0.12)";
          chk.style.color = "#c93b3b";
          chk.textContent = "✗ No coincide con la clave del libro. Revisa o pulsa «Clave del libro».";
        }
      });
    });

    el.content.querySelectorAll("[data-reveal-one]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`ans-${btn.dataset.revealOne}`);
        if (box) box.classList.toggle("hidden");
      });
    });

    el.content.querySelectorAll("[data-reveal-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const block = btn.closest(".exercise-block");
        if (!block) return;
        const boxes = block.querySelectorAll(".answer-box");
        const anyHidden = Array.from(boxes).some((b) => b.classList.contains("hidden"));
        boxes.forEach((b) => b.classList.toggle("hidden", !anyHidden));
      });
    });
  }

  function render() {
    setActiveNavPill();
    updateProgressUI();
    renderSidebar();
    if (currentView === "home") renderHome();
    else if (currentView === "study-guide") renderStudyGuide();
    else if (currentView === "progress") renderProgress();
    else renderUnit();
  }

  // Event listeners
  el.btnHome?.addEventListener("click", () => { currentView = "home"; closeMobileSidebar(); render(); });
  el.btnStudyGuide?.addEventListener("click", () => { currentView = "study-guide"; closeMobileSidebar(); render(); });
  el.btnProgress?.addEventListener("click", () => { currentView = "progress"; closeMobileSidebar(); render(); });

  el.searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  el.btnTheme?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  el.openSidebar?.addEventListener("click", () => el.sidebar.classList.add("open"));
  el.closeSidebar?.addEventListener("click", closeMobileSidebar);

  applyTheme();
  render();
})();
