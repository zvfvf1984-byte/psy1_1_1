(function () {
  'use strict';

  const STORAGE_KEY = 'brain-game-recent';
  const TRANSITION_MS = 280;
  const TEST_DURATION_MS = 8000;

  const state = {
    sessionTests: [],
    currentIndex: 0,
    answers: [],
    timerId: null,
    timerStart: null,
    isTransitioning: false,
  };

  const els = {
    welcome: document.getElementById('screen-welcome'),
    test: document.getElementById('screen-test'),
    transition: document.getElementById('screen-transition'),
    results: document.getElementById('screen-results'),
    btnStart: document.getElementById('btn-start'),
    btnRestart: document.getElementById('btn-restart'),
    progressBar: document.getElementById('progress-bar'),
    testCounter: document.getElementById('test-counter'),
    illusionInner: document.getElementById('illusion-inner'),
    questionText: document.getElementById('question-text'),
    optionsList: document.getElementById('options-list'),
    timerRing: document.getElementById('timer-ring'),
    resultsLead: document.getElementById('results-lead'),
    insightsList: document.getElementById('insights-list'),
    resultsSummary: document.getElementById('results-summary'),
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getRecentIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveRecentIds(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.slice(-40)));
    } catch {
      /* ignore */
    }
  }

  function pickSessionTests() {
    const recent = new Set(getRecentIds());
    const fresh = BRAIN_TESTS.filter((t) => !recent.has(t.id));
    const pool = fresh.length >= TESTS_PER_SESSION ? fresh : BRAIN_TESTS.slice();

    const shuffled = shuffle(pool);
    const selected = shuffled.slice(0, TESTS_PER_SESSION);

    if (selected.length < TESTS_PER_SESSION) {
      const used = new Set(selected.map((t) => t.id));
      const rest = shuffle(BRAIN_TESTS.filter((t) => !used.has(t.id)));
      selected.push(...rest.slice(0, TESTS_PER_SESSION - selected.length));
    }

    saveRecentIds([...getRecentIds(), ...selected.map((t) => t.id)]);
    return selected;
  }

  function showScreen(name) {
    const screens = { welcome: els.welcome, test: els.test, transition: els.transition, results: els.results };
    Object.entries(screens).forEach(([key, el]) => {
      if (!el) return;
      const active = key === name;
      el.hidden = !active;
      el.classList.toggle('active', active);
      if (key === 'transition') el.setAttribute('aria-hidden', String(!active));
    });
  }

  function updateProgress() {
    const total = state.sessionTests.length;
    const current = state.currentIndex + 1;
    const pct = Math.round((state.currentIndex / total) * 100);

    els.progressBar.style.width = `${pct}%`;
    els.progressBar.setAttribute('aria-valuenow', String(pct));
    els.testCounter.textContent = `${current} / ${total}`;
  }

  function clearTimer() {
    if (state.timerId) {
      cancelAnimationFrame(state.timerId);
      state.timerId = null;
    }
    els.timerRing.style.setProperty('--timer-progress', '0');
  }

  function startTimer(onExpire) {
    clearTimer();
    state.timerStart = performance.now();

    function tick(now) {
      const elapsed = now - state.timerStart;
      const progress = Math.min(elapsed / TEST_DURATION_MS, 1);
      els.timerRing.style.setProperty('--timer-progress', String(progress));

      if (progress >= 1) {
        onExpire();
        return;
      }
      state.timerId = requestAnimationFrame(tick);
    }

    state.timerId = requestAnimationFrame(tick);
  }

  function renderTest() {
    const test = state.sessionTests[state.currentIndex];
    if (!test) return;

    updateProgress();
    els.questionText.textContent = test.question;
    Illusions.render(test.id, els.illusionInner);

    els.optionsList.innerHTML = test.options
      .map(
        (opt, i) => `
        <label class="option-btn">
          <input type="radio" name="answer" value="${opt.id}" ${i === 0 ? '' : ''} />
          <span class="option-indicator" aria-hidden="true"></span>
          <span class="option-label">${opt.label}</span>
        </label>
      `
      )
      .join('');

    els.optionsList.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.addEventListener('change', () => handleAnswer(input.value));
    });

    els.test.classList.remove('fade-in');
    void els.test.offsetWidth;
    els.test.classList.add('fade-in');

    startTimer(() => {
      if (!state.isTransitioning) {
        const first = test.options[0].id;
        handleAnswer(first, true);
      }
    });
  }

  function handleAnswer(optionId, auto = false) {
    if (state.isTransitioning) return;

    const test = state.sessionTests[state.currentIndex];
    state.isTransitioning = true;
    clearTimer();

    state.answers.push({
      testId: test.id,
      optionId,
      category: test.category,
      auto,
    });

    showScreen('transition');

    setTimeout(() => {
      state.currentIndex += 1;
      state.isTransitioning = false;

      if (state.currentIndex >= state.sessionTests.length) {
        showResults();
      } else {
        showScreen('test');
        renderTest();
      }
    }, TRANSITION_MS);
  }

  function buildResults() {
    const categoriesSeen = new Map();

    state.answers.forEach((answer, i) => {
      const test = state.sessionTests[i];
      if (!categoriesSeen.has(test.category)) {
        categoriesSeen.set(test.category, []);
      }
      categoriesSeen.get(test.category).push({ test, answer });
    });

    const insights = [];
    categoriesSeen.forEach((items, category) => {
      const meta = CATEGORY_META[category];
      const sample = items[0].test;
      insights.push({
        category,
        label: meta?.label || category,
        summary: meta?.summary || '',
        detail: sample.insight,
        count: items.length,
      });
    });

    return insights.sort((a, b) => b.count - a.count);
  }

  function showResults() {
    showScreen('results');

    const insights = buildResults();
    const bistableCount = state.answers.filter((a, i) => {
      const t = state.sessionTests[i];
      return t && (t.category === 'bistable' || t.category === 'figure-ground');
    }).length;

    els.resultsLead.textContent =
      bistableCount >= 5
        ? 'Вы прошли серию иллюзий, где один рисунок скрывает несколько смыслов. Ниже — что это говорит о работе зрения.'
        : 'Каждый ваш ответ — снимок того, как мозг интерпретирует изображение в первую секунду. Ниже — ключевые особенности восприятия.';

    els.insightsList.innerHTML = insights
      .map(
        (item) => `
        <article class="insight-card">
          <span class="insight-tag">${item.label}</span>
          <h3 class="insight-title">${item.detail.title}</h3>
          <p class="insight-text">${item.detail.text}</p>
          <p class="insight-meta">${item.summary}</p>
        </article>
      `
      )
      .join('');

    els.resultsSummary.innerHTML = `
      <h3 class="summary-title">Главное о вашем зрении</h3>
      <ul class="summary-list">
        <li><strong>Нет «правильного» первого взгляда.</strong> Мозг выбирает интерпретацию за доли секунды — на основе прошлого опыта и точки фиксации.</li>
        <li><strong>Восприятие активно, а не пассивно.</strong> Вы не просто «видите» — мозг достраивает формы, глубину и смысл.</li>
        <li><strong>Иллюзии — не ошибка.</strong> Это побочный эффект быстрых эвристик, которые в обычной жизни работают отлично.</li>
        <li><strong>Переключение возможно.</strong> Если вернуться к картинке и смотреть дольше — часто появляется второй образ.</li>
      </ul>
      <p class="summary-note">Вы ответили на ${state.answers.length} тестов. Пройдите снова — в следующий раз будут другие комбинации иллюзий.</p>
    `;
  }

  function startGame() {
    state.sessionTests = pickSessionTests();
    state.currentIndex = 0;
    state.answers = [];
    state.isTransitioning = false;
    clearTimer();
    showScreen('test');
    renderTest();
  }

  els.btnStart.addEventListener('click', startGame);
  els.btnRestart.addEventListener('click', startGame);
})();
