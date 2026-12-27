(function () {
  const STORAGE_KEY = "error_quiz_stats_v1";
  const THEME_KEY = "error_quiz_theme_v1";

  const sets = window.QUIZ_SETS || [];
  const allQuestions = sets.flatMap((s) => s.questions);

  const state = {
    stats: loadStats(),
    currentTitle: "",
    currentSetId: null,
    questions: [],
    index: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    answers: []
  };

  // DOM Elements
  const screenHome = document.getElementById("screen-home");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenResult = document.getElementById("screen-result");
  const btnBack = document.getElementById("btn-back");
  const headerTitle = document.getElementById("header-title");
  const btnTheme = document.getElementById("btn-theme");
  const themeIcon = document.getElementById("theme-icon");

  const statTotalDone = document.getElementById("stat-total-done");
  const statAccuracy = document.getElementById("stat-accuracy");
  const statBestStreak = document.getElementById("stat-best-streak");
  const wrongCountLabel = document.getElementById("wrong-count-label");
  const setListEl = document.getElementById("set-list");
  const chkShuffle = document.getElementById("chk-shuffle");

  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizProgressBar = document.getElementById("quiz-progress-bar");
  const quizStreak = document.getElementById("quiz-streak");
  const quizScore = document.getElementById("quiz-score");
  const quizQId = document.getElementById("quiz-q-id");
  const quizSentence = document.getElementById("quiz-sentence");
  const quizOptions = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");
  const feedbackStatus = document.getElementById("feedback-status");
  const feedbackAnswer = document.getElementById("feedback-answer");
  const feedbackCorrection = document.getElementById("feedback-correction");
  const feedbackExplanation = document.getElementById("feedback-explanation");
  const quizFooter = document.getElementById("quiz-footer");
  const btnNext = document.getElementById("btn-next");

  const resEmoji = document.getElementById("result-emoji");
  const resTitle = document.getElementById("result-title");
  const resSubtitle = document.getElementById("result-subtitle");
  const resCorrect = document.getElementById("res-correct");
  const resAccuracy = document.getElementById("res-accuracy");
  const resStreak = document.getElementById("res-streak");
  const btnRetryWrong = document.getElementById("btn-retry-wrong");
  const btnRetryAll = document.getElementById("btn-retry-all");
  const btnHome = document.getElementById("btn-home");
  const reviewListEl = document.getElementById("result-review-list");

  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { totalDone: 0, totalCorrect: 0, bestStreak: 0, wrongIds: [], setProgress: {} };
  }

  function saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.stats));
    } catch (_) {}
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    themeIcon.textContent = saved === "dark" ? "☀️" : "🌙";
  }

  btnTheme.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
  });

  function showScreen(name) {
    screenHome.classList.toggle("hidden", name !== "home");
    screenQuiz.classList.toggle("hidden", name !== "quiz");
    screenResult.classList.toggle("hidden", name !== "result");
    btnBack.classList.toggle("hidden", name === "home");
    headerTitle.textContent = name === "home" ? "Error Quiz" : state.currentTitle;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHome() {
    const { totalDone, totalCorrect, bestStreak, wrongIds, setProgress } = state.stats;
    statTotalDone.textContent = totalDone;
    statAccuracy.textContent = totalDone > 0 ? Math.round((totalCorrect / totalDone) * 100) + "%" : "0%";
    statBestStreak.textContent = bestStreak;
    wrongCountLabel.textContent = wrongIds.length + " câu cần ôn lại";

    setListEl.innerHTML = "";
    sets.forEach((set) => {
      const btn = document.createElement("button");
      btn.className = "set-card";
      const prog = setProgress[set.id];
      const badgeText = prog ? `${prog.best}/${set.questions.length} đúng` : `${set.questions.length} câu`;
      const isDone = prog && prog.best >= Math.ceil(set.questions.length * 0.8);
      btn.innerHTML = `
        <div class="set-info">
          <h3>${escapeHtml(set.title)}</h3>
          <p>${escapeHtml(set.subtitle)}</p>
        </div>
        <div class="set-right">
          <span class="set-badge ${isDone ? "done" : ""}">${badgeText}</span>
          <span>›</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        let qs = [...set.questions];
        if (chkShuffle.checked) qs = shuffle(qs);
        startQuiz(set.id, set.title, qs);
      });
      setListEl.appendChild(btn);
    });
    showScreen("home");
  }

  function startQuiz(setId, title, questions) {
    if (!questions.length) return;
    state.currentSetId = setId;
    state.currentTitle = title;
    state.questions = questions;
    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.answers = [];
    showScreen("quiz");
    renderQuestion();
  }

  function renderSentenceHtml(q, chosenKey) {
    let html = escapeHtml(q.sentence);
    q.parts.forEach((p) => {
      let cls = "inline-part";
      if (chosenKey) {
        if (p.key === q.answer) cls += " correct";
        else if (p.key === chosenKey && chosenKey !== q.answer) cls += " wrong";
      }
      const replacement = `<span class="${cls}">${escapeHtml(p.text)}<span class="inline-tag">(${p.key})</span></span>`;
      html = html.replace(`{${p.key}}`, replacement);
    });
    return html;
  }

  function renderQuestion() {
    const q = state.questions[state.index];
    const total = state.questions.length;

    quizProgressText.textContent = `Câu ${state.index + 1} / ${total}`;
    quizProgressBar.style.width = `${((state.index) / total) * 100}%`;
    quizStreak.textContent = `🔥 ${state.streak}`;
    quizScore.textContent = `${state.score} đ`;
    quizQId.textContent = `Câu ${q.id}`;
    quizSentence.innerHTML = renderSentenceHtml(q, null);

    quizFeedback.classList.add("hidden");
    quizFeedback.classList.remove("is-correct", "is-wrong");
    quizFooter.classList.add("hidden");

    quizOptions.innerHTML = "";
    q.parts.forEach((p) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.dataset.key = p.key;
      btn.innerHTML = `<span class="option-key">${p.key}</span><span>${escapeHtml(p.text)}</span>`;
      btn.addEventListener("click", () => handleAnswer(p.key));
      quizOptions.appendChild(btn);
    });
  }

  function handleAnswer(chosenKey) {
    const q = state.questions[state.index];
    const isCorrect = chosenKey === q.answer;

    // Disable all buttons and highlight
    const buttons = quizOptions.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      const key = btn.dataset.key;
      if (key === q.answer) btn.classList.add("correct");
      else if (key === chosenKey && !isCorrect) btn.classList.add("wrong");
    });

    quizSentence.innerHTML = renderSentenceHtml(q, chosenKey);

    if (isCorrect) {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
      state.score += 10 + Math.min(state.streak - 1, 5) * 2;
      state.stats.totalCorrect += 1;
      state.stats.wrongIds = state.stats.wrongIds.filter((id) => id !== q.id);
    } else {
      state.streak = 0;
      if (!state.stats.wrongIds.includes(q.id)) {
        state.stats.wrongIds.push(q.id);
      }
    }

    state.stats.totalDone += 1;
    if (state.maxStreak > state.stats.bestStreak) {
      state.stats.bestStreak = state.maxStreak;
    }
    saveStats();

    state.answers.push({ question: q, chosen: chosenKey, isCorrect });

    quizStreak.textContent = `🔥 ${state.streak}`;
    quizScore.textContent = `${state.score} đ`;
    quizProgressBar.style.width = `${((state.index + 1) / state.questions.length) * 100}%`;

    quizFeedback.classList.remove("hidden", "is-correct", "is-wrong");
    quizFeedback.classList.add(isCorrect ? "is-correct" : "is-wrong");
    feedbackStatus.textContent = isCorrect ? "✅ Chính xác!" : "❌ Chưa đúng!";
    feedbackAnswer.textContent = `Đáp án: ${q.answer}`;
    feedbackCorrection.textContent = q.correction;
    feedbackExplanation.textContent = q.explanation;

    btnNext.textContent =
      state.index + 1 < state.questions.length ? "Câu tiếp theo →" : "Xem kết quả 🏆";
    quizFooter.classList.remove("hidden");

    setTimeout(() => {
      quizFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 60);
  }

  btnNext.addEventListener("click", () => {
    if (state.index + 1 < state.questions.length) {
      state.index += 1;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      showResults();
    }
  });

  function showResults() {
    const total = state.answers.length;
    const correctCount = state.answers.filter((a) => a.isCorrect).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (state.currentSetId && !["random20", "wrong_review"].includes(state.currentSetId)) {
      const prev = state.stats.setProgress[state.currentSetId]?.best || 0;
      if (correctCount > prev) {
        state.stats.setProgress[state.currentSetId] = { best: correctCount };
        saveStats();
      }
    }

    resEmoji.textContent = pct >= 85 ? "🏆" : pct >= 60 ? "👏" : "💪";
    resTitle.textContent = pct >= 85 ? "Xuất sắc!" : pct >= 60 ? "Làm tốt lắm!" : "Cố gắng thêm nhé!";
    resSubtitle.textContent = `${state.currentTitle} • Điểm: ${state.score}`;
    resCorrect.textContent = `${correctCount}/${total}`;
    resAccuracy.textContent = `${pct}%`;
    resStreak.textContent = state.maxStreak;

    const wrongOnes = state.answers.filter((a) => !a.isCorrect);
    btnRetryWrong.classList.toggle("hidden", wrongOnes.length === 0);

    renderReview("all");
    document.querySelectorAll(".tab-btn").forEach((t) => {
      t.classList.toggle("active", t.dataset.filter === "all");
    });

    showScreen("result");
  }

  function renderReview(filter) {
    const list = filter === "wrong" ? state.answers.filter((a) => !a.isCorrect) : state.answers;
    reviewListEl.innerHTML = "";
    if (!list.length) {
      reviewListEl.innerHTML = `<p style="color: var(--text-muted); text-align:center;">Không có câu nào sai 🎉</p>`;
      return;
    }
    list.forEach((item) => {
      const q = item.question;
      const div = document.createElement("div");
      div.className = `review-item ${item.isCorrect ? "correct" : "wrong"}`;
      div.innerHTML = `
        <div class="review-top">
          <span>Câu ${q.id}</span>
          <span>${item.isCorrect ? "✅ Đúng" : `❌ Chọn ${item.chosen} (Đúng: ${q.answer})`}</span>
        </div>
        <p class="review-sentence">${renderSentenceHtml(q, item.chosen)}</p>
        <div class="review-correction">Sửa: ${escapeHtml(q.correction)}</div>
        <p class="review-exp">${escapeHtml(q.explanation)}</p>
      `;
      reviewListEl.appendChild(div);
    });
  }

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderReview(tab.dataset.filter);
    });
  });

  document.getElementById("btn-random-20").addEventListener("click", () => {
    const picked = shuffle([...allQuestions]).slice(0, 20);
    startQuiz("random20", "Mix Ngẫu Nhiên (20 câu)", picked);
  });

  document.getElementById("btn-review-wrong").addEventListener("click", () => {
    const wrongSet = new Set(state.stats.wrongIds);
    const qs = allQuestions.filter((q) => wrongSet.has(q.id));
    if (!qs.length) {
      alert("Bạn chưa có câu nào làm sai để ôn lại!");
      return;
    }
    startQuiz("wrong_review", `Ôn Câu Làm Sai (${qs.length} câu)`, shuffle(qs));
  });

  btnRetryWrong.addEventListener("click", () => {
    const wrongQs = state.answers.filter((a) => !a.isCorrect).map((a) => a.question);
    startQuiz("wrong_review", "Ôn lại câu vừa sai", wrongQs);
  });

  btnRetryAll.addEventListener("click", () => {
    startQuiz(state.currentSetId, state.currentTitle, [...state.questions]);
  });

  btnHome.addEventListener("click", renderHome);
  btnBack.addEventListener("click", renderHome);

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  initTheme();
  renderHome();
})();
