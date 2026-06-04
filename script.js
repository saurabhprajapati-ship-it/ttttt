// ========================================================
// GLOBAL CONSTANTS & APP STATE
// ========================================================
const CHAPTER_SLUG = "time_and_tense_grammar";
const STORAGE_KEY = `quiz_${CHAPTER_SLUG}_progress_v1`;
const THEME_KEY = "smartClassTheme";

const THEMES = [
  { id: "royal", name: "Royal Blue" },
  { id: "black", name: "Pure Black" },
  { id: "green", name: "Smart Board Green" },
  { id: "cyber", name: "Cyber Dark" },
  { id: "gold", name: "Warm Gold" }
];

// Flat list of extracted questions
let quizQuestions = [];
let coverSlideData = null;
let activeSlideIndex = 0; // 0 = Cover Slide, 1..N = Questions, N+1 = Summary/Scoreboard
let activeTimerId = null;
let timerStartTimestamp = null;
let timerRemainingMs = 10000;
let isTimerRunning = false;
let userAnswersState = {}; // { questionIndex: { selectedIndex, status, timeUsed } }
let currentTheme = localStorage.getItem(THEME_KEY) || "royal";
let isTimerEnabled = true;
let questionTimerDuration = 10; // seconds (10, 15, 20, or 0 for OFF)
let autoSlideDelay = 15; // seconds (10, 15, 20)

// DOM Elements cache
const els = {
  container: document.getElementById("slideContent"), // Points directly to single slide container
  drawer: document.getElementById("sideDrawer"),
  drawerToggle: document.getElementById("drawerToggleBtn"),
  drawerQuestionList: document.getElementById("drawerQuestionList"),
  closeDrawer: document.getElementById("closeDrawerBtn"),
  
  themesPanel: document.getElementById("themesPanel"),
  themeToggle: document.getElementById("themeToggleBtn"),
  closeThemes: document.getElementById("closeThemesBtn"),
  
  timerToggle: document.getElementById("timerToggleBtn"),
  timerSettingsPanel: document.getElementById("timerSettingsPanel"),
  closeTimerSettings: document.getElementById("closeTimerSettingsBtn"),
  
  eliminationPanel: document.getElementById("eliminationPanel"),
  eliminationToggle: document.getElementById("eliminationToggleBtn"),
  closeElimination: document.getElementById("closeEliminationBtn"),
  
  fullscreenToggle: document.getElementById("fullscreenBtn"),
  
  prev: document.getElementById("prevBtn"),
  next: document.getElementById("nextBtn"),
  progressFill: document.getElementById("progressFill")
};

// ========================================================
// CORE INITIALIZATION
// ========================================================
document.addEventListener("DOMContentLoaded", () => {
  setSystemTheme(currentTheme);
  updateSmartScale();
  loadSlides();
  setupEventHandlers();
});

// Setup event listeners
function setupEventHandlers() {
  window.addEventListener("resize", updateSmartScale);
  window.addEventListener("orientationchange", () => setTimeout(updateSmartScale, 150));
  
  // Drawer controls
  els.drawerToggle.addEventListener("click", toggleDrawer);
  els.closeDrawer.addEventListener("click", closeDrawer);
  
  // Slide navigation footer controls
  els.prev.addEventListener("click", () => jumpToSlide(activeSlideIndex - 1));
  els.next.addEventListener("click", () => jumpToSlide(activeSlideIndex + 1));
  
  // Themes panel controls
  els.themeToggle.addEventListener("click", toggleThemesPanel);
  els.closeThemes.addEventListener("click", closeThemesPanel);
  
  // Timer settings panel
  els.timerToggle.addEventListener("click", toggleTimerSettingsPanel);
  els.closeTimerSettings.addEventListener("click", closeTimerSettingsPanel);
  
  // Elimination panel controls
  els.eliminationToggle.addEventListener("click", toggleEliminationPanel);
  els.closeElimination.addEventListener("click", closeEliminationPanel);
  
  // Wire up pill selectors in timer settings
  setupTimerSettingsPills();
  
  // Fullscreen
  els.fullscreenToggle.addEventListener("click", toggleFullscreen);
  
  // Keyboard Shortcuts
  document.addEventListener("keydown", handleKeyboardShortcuts);
}

// ========================================================
// DATA LAYER: SLIDES & MCQ EXTRACTION
// ========================================================
async function loadSlides() {
  try {
    const response = await fetch("slides.json", { cache: "no-store" });
    if (!response.ok) throw new Error("JSON file load failed.");
    const slidesData = await response.json();
    
    // Extract & Flatten MCQs
    flattenMCQs(slidesData);
    
    // Load local storage progress
    loadQuizProgress();
    
    // Render
    renderQuizSystem();
    
    // Restore Saved Position
    restoreSavedPosition();
    
  } catch (error) {
    console.error("Quiz load error:", error);
    els.container.innerHTML = `
      <div class="board-content loading-content">
        <h1 class="slide-title" style="color: var(--danger);">Error Loading Quiz</h1>
        <p class="teaching-line" style="text-align: center;">There was an error loading slides.json. Please ensure you are opening this file using a local web server (Live Server, python -m http.server, etc.)</p>
      </div>
    `;
  }
}

// Extract every MCQ and normalize the structure
function flattenMCQs(slides) {
  quizQuestions = [];
  coverSlideData = null;
  let globalQIndex = 1;
  
  slides.forEach(slide => {
    if (slide.isCover) {
      coverSlideData = slide;
    } else if (slide.isSeparator) {
      quizQuestions.push({
        index: globalQIndex,
        isSeparator: true,
        sourceSlideId: slide.id,
        sourceSlideTitle: slide.title,
        heading: slide.heading,
        subheading: slide.subheading,
        status: "unanswered"
      });
      globalQIndex++;
    } else if (slide.mcqs && slide.mcqs.length > 0) {
      slide.mcqs.forEach(mcq => {
        const rawQText = mcq.q || mcq.question;
        
        // Extract PYQ tag if exists (e.g. "[BSEB 2018]")
        let pyqTag = "";
        let questionText = rawQText;
        const pyqMatch = rawQText.match(/^(\[[^\]]+\])\s*(.*)/);
        if (pyqMatch) {
          pyqTag = pyqMatch[1];
          questionText = pyqMatch[2];
        }

        quizQuestions.push({
          index: globalQIndex,
          sourceSlideId: slide.id,
          sourceSlideTitle: slide.title,
          question: questionText,
          options: mcq.options,
          correctIndex: mcq.ans !== undefined ? mcq.ans : mcq.correctIndex,
          explanation: mcq.explanation || "No explanation available for this question.",
          elimination: mcq.elimination || "",
          pyqTag: pyqTag,
          status: "unanswered", // "correct", "wrong", "expired", "unanswered"
          selectedIndex: -1,
          timeUsed: 0
        });
        
        globalQIndex++;
      });
    }
  });
}

// ========================================================
// RENDER LAYER: DYNAMIC ACTIVE SLIDE COMPONENT
// ========================================================
function renderQuizSystem() {
  // Populate Drawer List
  renderDrawerQuestionList();
  
  // Populate Themes switcher
  renderThemesList();
  
  // Sync timer settings pills with current state
  syncTimerSettingsPills();
  
  // Update Live Stats
  updateGlobalStats();
  
  // Render current slide
  renderActiveSlide();
}

// Render the active slide content
function renderActiveSlide() {
  // 1. Cover Slide Rendering (Slide index 0)
  if (activeSlideIndex === 0) {
    renderCoverSlide();
    return;
  }
  
  const totalQs = quizQuestions.length;
  
  // 2. Summary Slide Rendering (Slide index N+1)
  if (activeSlideIndex > totalQs) {
    renderSummarySlide();
    return;
  }
  
  // 3. MCQ Question Rendering (Slide indexes 1..N)
  const q = quizQuestions[activeSlideIndex - 1];
  
  if (q.isSeparator) {
    const boardCard = els.container.closest(".board-card");
    if (boardCard) boardCard.classList.remove("answered");
    
    els.container.innerHTML = `
      <div class="cover-container separator-container animate-fade-in">
        <div class="cover-header">
          <span class="cover-eyebrow">भाग परिवर्तन / Section Boundary</span>
          <h1 class="cover-chapter-title" style="font-size: clamp(20px, 4vw, 36px); line-height: 1.4;">${q.heading}</h1>
        </div>
        <div class="cover-body">
          <div class="cover-intro-box" style="margin-top: 20px; padding: 24px;">
            <h3>📢 Important Notice</h3>
            <p class="cover-desc" style="font-size: clamp(14px, 2.5vw, 20px); opacity: 0.95; line-height: 1.6;">${q.subheading}</p>
          </div>
        </div>
        <div class="cover-footer" style="margin-top: 30px;">
          <button id="continueSeparatorBtn" class="start-quiz-button">
            <span>आगे बढ़ें (Continue) ➔</span>
            <span class="btn-subtext">Next Section Questions</span>
          </button>
        </div>
      </div>
    `;
    
    els.container.querySelector("#continueSeparatorBtn").addEventListener("click", () => {
      jumpToSlide(activeSlideIndex + 1);
    });
    
    updateFooterControls();
    return;
  }
  
  const progressPct = (activeSlideIndex / totalQs) * 100;
  
  // Check if saved answer exists
  const answered = userAnswersState[q.index];
  const isAnswered = !!answered;
  if (isAnswered) {
    q.status = answered.status;
    q.selectedIndex = answered.selectedIndex;
    q.timeUsed = answered.timeUsed;
  }
  
  const timerOff = questionTimerDuration === 0;
  const timerDisabledClass = (timerOff || isAnswered) ? "disabled" : "";
  const timerCircleOffset = isAnswered ? 251.2 : 0;
  const timerValText = isAnswered ? "✓" : (timerOff ? "—" : String(questionTimerDuration));
  const timerColorClass = isAnswered ? "green" : "green";
  
  let optionsHtml = "";
  q.options.forEach((opt, optIdx) => {
    let cardClass = "";
    let iconHtml = "";
    
    if (isAnswered) {
      const isSelected = q.selectedIndex === optIdx;
      const isCorrect = q.correctIndex === optIdx;
      
      if (isCorrect) {
        cardClass = "correct disabled";
        iconHtml = `<span class="option-status-icon">✅</span>`;
      } else if (isSelected) {
        cardClass = "wrong disabled";
        iconHtml = `<span class="option-status-icon">❌</span>`;
      } else {
        cardClass = "disabled";
      }
    }
    
    optionsHtml += `
      <button class="option-card ${cardClass}" data-opt-idx="${optIdx}" aria-label="Option ${String.fromCharCode(65 + optIdx)}: ${opt}">
        <div class="option-left">
          <span class="option-label">${String.fromCharCode(65 + optIdx)}</span>
          <span class="option-text-span">${opt}</span>
        </div>
        ${iconHtml}
      </button>
    `;
  });
  
  const pyqHtml = q.pyqTag ? `<span class="pyq-tag">${q.pyqTag}</span>` : "";
  
  // Clean inline explanation box
  let explanationBoxHtml = "";
  if (isAnswered) {
    let expHeaderTitle = "";
    let expColorClass = "";
    const correctLabel = String.fromCharCode(65 + q.correctIndex);
    const correctVal = q.options[q.correctIndex];
    
    if (q.status === "correct") {
      expHeaderTitle = "✅ Correct Answer!";
      expColorClass = "correct-box";
    } else if (q.status === "wrong") {
      expHeaderTitle = `❌ Wrong! Correct Answer: ${correctLabel}) ${correctVal}`;
      expColorClass = "wrong-box";
    } else if (q.status === "expired") {
      expHeaderTitle = `⏰ Time Expired! Correct Answer: ${correctLabel}) ${correctVal}`;
      expColorClass = "expired-box";
    }
    
    explanationBoxHtml = `
      <div class="explanation-inline-box ${expColorClass}">
        <div class="exp-box-header">
          <span class="exp-box-title">${expHeaderTitle}</span>
        </div>
        <div class="exp-box-body">
          <p class="exp-box-para"><strong>Explanation:</strong> ${q.explanation}</p>
        </div>
      </div>
    `;
  }
  
  const boardCard = els.container.closest(".board-card");
  if (boardCard) {
    if (isAnswered) {
      boardCard.classList.add("answered");
    } else {
      boardCard.classList.remove("answered");
    }
  }
  
  els.container.innerHTML = `
    <!-- TOP AREA: BADGES, PROGRESS & TIMER -->
    <div class="slide-top-bar">
      <div class="q-badge">
        <span class="q-badge-bullet"></span>
        <span>Question ${q.index} / ${totalQs}</span>
      </div>
      
      <div class="progress-tube-container">
        <div class="progress-tube">
          <span class="progress-tube-fill" style="width: ${progressPct}%"></span>
        </div>
      </div>
      
      <div class="circular-timer-container ${timerDisabledClass}">
        <svg class="timer-svg" viewBox="0 0 100 100">
          <circle class="timer-circle-bg" cx="50" cy="50" r="40"/>
          <circle class="timer-circle-fill ${timerColorClass}" cx="50" cy="50" r="40" 
                  style="stroke-dashoffset: ${timerCircleOffset}"/>
        </svg>
        <span class="timer-text">${timerValText}</span>
      </div>
    </div>
    
    <!-- CENTER AREA: QUESTION -->
    <div class="question-block">
      ${pyqHtml}
      <h1 class="question-text">${q.question}</h1>
    </div>
    
    <!-- BOTTOM AREA: OPTIONS -->
    <div class="options-grid">
      ${optionsHtml}
    </div>
    
    <!-- STATIC INLINE EXPLANATION BOX -->
    ${explanationBoxHtml}
  `;
  
  // Attach event listeners for answer clicks
  setupQuizSlideEventListeners(els.container, q, activeSlideIndex - 1);
  
  // Start countdown timer if unanswered and timer is enabled (not OFF)
  if (q.status === "unanswered" && questionTimerDuration > 0) {
    startCountdownTimer(els.container, activeSlideIndex - 1);
  }
  
  // Sync Next/Prev buttons & progress Fill in footer
  updateFooterControls();
  
  // Auto-update elimination panel contents if open
  if (els.eliminationPanel && els.eliminationPanel.classList.contains("open")) {
    populateEliminationContent();
  }
}

// Render Premium Cover/Introduction Slide
function renderCoverSlide() {
  if (!coverSlideData) return;
  
  const boardCard = els.container.closest(".board-card");
  if (boardCard) boardCard.classList.remove("answered");
  
  els.container.innerHTML = `
    <div class="cover-container">
      <div class="cover-header animate-fade-in">
        <span class="cover-eyebrow">English Grammar — Time and Tense</span>
        <h1 class="cover-chapter-title">${coverSlideData.title.replace("Chapter Cover - ", "")}</h1>
        <div class="cover-author-block">
          <span class="cover-author-name">${coverSlideData.author}</span>
          <span class="cover-author-sub">${coverSlideData.authorSubtitle}</span>
        </div>
      </div>
      
      <div class="cover-body animate-slide-up">
        <p class="cover-desc">${coverSlideData.description}</p>
        <div class="cover-intro-box">
          <h3>📖 Chapter Overview</h3>
          <p>${coverSlideData.introText}</p>
        </div>
      </div>
      
      <div class="cover-footer animate-fade-in">
        <button id="startQuizBtn" class="start-quiz-button">
          <span>🚀 Start Practice Quiz</span>
          <span class="btn-subtext">${quizQuestions.length} Objective MCQs</span>
        </button>
      </div>
    </div>
  `;
  
  els.container.querySelector("#startQuizBtn").addEventListener("click", () => {
    jumpToSlide(1);
  });
  
  updateFooterControls();
}

// Attach listeners for dynamic option buttons
function setupQuizSlideEventListeners(containerEl, q, idx) {
  const options = containerEl.querySelectorAll(".option-card");
  options.forEach(optBtn => {
    optBtn.addEventListener("click", () => {
      const selectedIdx = parseInt(optBtn.dataset.optIdx);
      handleOptionSelection(idx, selectedIdx);
    });
  });
}

// Render final scoreboard screen
function renderSummarySlide() {
  const boardCard = els.container.closest(".board-card");
  if (boardCard) boardCard.classList.remove("answered");
  
  const stats = updateGlobalStats();
  const totalQs = quizQuestions.length;
  
  els.container.innerHTML = `
    <div class="summary-container">
      <h1 class="summary-title">📊 Practice Quiz Completed!</h1>
      
      <div class="summary-score-wheel">
        <div class="score-radial-progress" style="width: 180px; height: 180px;">
          <svg class="radial-svg" viewBox="0 0 100 100">
            <circle class="radial-bg" cx="50" cy="50" r="40"/>
            <circle id="summaryRadialFill" class="radial-fill" cx="50" cy="50" r="40" style="stroke-dashoffset: 251.2"/>
          </svg>
          <div class="score-percentage-container">
            <span id="summaryPercentVal" class="score-percent" style="font-size: 42px;">0%</span>
          </div>
        </div>
        
        <div class="summary-details">
          <span id="summaryScoreRatio" class="summary-score-ratio">Score: 0 / 0</span>
          <div class="summary-bars">
            <div class="progress-bar-label">
              <span>Correct Answers</span>
              <span id="summaryCorrectVal">0</span>
            </div>
            <div class="progress-track" style="height: 8px;"><div id="summaryCorrectBar" class="progress-fill correct" style="width: 0%"></div></div>

            <div class="progress-bar-label" style="margin-top: 8px;">
              <span>Wrong Answers</span>
              <span id="summaryWrongVal">0</span>
            </div>
            <div class="progress-track" style="height: 8px;"><div id="summaryWrongBar" class="progress-fill wrong" style="width: 0%"></div></div>

            <div class="progress-bar-label" style="margin-top: 8px;">
              <span>Time Out</span>
              <span id="summaryExpiredVal">0</span>
            </div>
            <div class="progress-track" style="height: 8px;"><div id="summaryExpiredBar" class="progress-fill expired" style="width: 0%"></div></div>
          </div>
        </div>
      </div>
      
      <div class="summary-action-btns">
        <button id="retryQuizBtn" class="summary-btn">
          🔄 Retry Quiz
        </button>
        <button id="reviewAnswersBtn" class="summary-btn" style="background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.15)">
          📋 Review Answers
        </button>
      </div>
    </div>
  `;
  
  els.container.querySelector("#retryQuizBtn").addEventListener("click", resetAllQuizState);
  els.container.querySelector("#reviewAnswersBtn").addEventListener("click", () => jumpToSlide(1));
  
  animateSummaryScoresWheel();
  updateFooterControls();
}

// Sync navigation footer buttons
function updateFooterControls() {
  const totalSlides = quizQuestions.length + 2; // cover slide + questions + summary slide
  
  els.prev.disabled = activeSlideIndex === 0;
  els.next.disabled = activeSlideIndex === totalSlides - 1;
  els.progressFill.style.width = `${((activeSlideIndex + 1) / totalSlides) * 100}%`;
}

// Populate left slide drawer grid items
function renderDrawerQuestionList() {
  els.drawerQuestionList.innerHTML = "";
  
  // Add Cover Slide item in drawer
  const coverItem = document.createElement("button");
  coverItem.className = `drawer-item cover-item`;
  if (activeSlideIndex === 0) coverItem.classList.add("active");
  coverItem.innerHTML = `
    <span>Cover</span>
    <span class="drawer-status-dot"></span>
  `;
  coverItem.addEventListener("click", () => {
    jumpToSlide(0);
    if (window.innerWidth < 768) closeDrawer();
  });
  els.drawerQuestionList.appendChild(coverItem);
  
  quizQuestions.forEach((q, idx) => {
    const item = document.createElement("button");
    if (q.isSeparator) {
      item.className = "drawer-item separator-item";
      if (idx === activeSlideIndex - 1) item.classList.add("active");
      item.innerHTML = `
        <span>▬ Boundary</span>
      `;
    } else {
      item.className = `drawer-item ${q.status}`;
      if (idx === activeSlideIndex - 1) item.classList.add("active");
      item.dataset.index = idx;
      item.innerHTML = `
        <span>Q${q.index}</span>
        <span class="drawer-status-dot"></span>
      `;
    }
    item.addEventListener("click", () => {
      jumpToSlide(idx + 1);
      if (window.innerWidth < 768) closeDrawer();
    });
    
    els.drawerQuestionList.appendChild(item);
  });
}

// Populate Themes customizer overlay list
function renderThemesList() {
  const panel = els.themesPanel.querySelector(".panel-body");
  panel.innerHTML = "";
  
  const list = document.createElement("div");
  list.className = "theme-list";
  
  THEMES.forEach(t => {
    const btn = document.createElement("button");
    btn.className = `theme-option ${currentTheme === t.id ? "active" : ""}`;
    btn.innerHTML = `
      <span class="theme-name">${t.name}</span>
      <span class="theme-swatch ${t.id}"></span>
    `;
    btn.addEventListener("click", () => {
      setSystemTheme(t.id);
      
      // Update UI active states
      panel.querySelectorAll(".theme-option").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
    list.appendChild(btn);
  });
  
  panel.appendChild(list);
}

// ========================================================
// CORE LOGIC & STATE HANDLING
// ========================================================
function handleOptionSelection(qIdx, selectedIdx) {
  // Clear any existing active slide timers immediately
  pauseCountdownTimer();
  
  const q = quizQuestions[qIdx];
  
  // Protect against double clicks
  if (q.status !== "unanswered") return;
  
  const totalMs = questionTimerDuration * 1000;
  const timeUsed = parseFloat(((totalMs - timerRemainingMs) / 1000).toFixed(1));
  q.selectedIndex = selectedIdx;
  
  const isCorrect = q.correctIndex === selectedIdx;
  q.status = isCorrect ? "correct" : "wrong";
  q.timeUsed = timeUsed;
  
  // Save answer to global answered state
  userAnswersState[q.index] = {
    selectedIndex: selectedIdx,
    status: q.status,
    timeUsed: timeUsed
  };
  saveQuizProgress();
  
  // Update stats
  updateGlobalStats();
  
  // Re-render immediately to show option styles and correct inline explanation box
  renderActiveSlide();
  
  // Update Drawer list status
  updateDrawerListDot(qIdx, q.status);
  
  // Smooth UX: Auto-slide transition after configurable delay if answer is correct
  if (isCorrect && autoSlideDelay > 0) {
    setTimeout(() => {
      if (activeSlideIndex === qIdx + 1 && activeSlideIndex <= quizQuestions.length) {
        jumpToSlide(activeSlideIndex + 1);
      }
    }, autoSlideDelay * 1000);
  }
}

// Handle time expiring
function triggerTimerExpiration(qIdx) {
  pauseCountdownTimer();
  
  const q = quizQuestions[qIdx];
  
  if (q.status !== "unanswered") return;
  
  q.status = "expired";
  q.selectedIndex = -1;
  q.timeUsed = questionTimerDuration;
  
  // Record answer state
  userAnswersState[q.index] = {
    selectedIndex: -1,
    status: "expired",
    timeUsed: questionTimerDuration
  };
  saveQuizProgress();
  
  // Update stats & render active slide in expired state
  updateGlobalStats();
  renderActiveSlide();
  
  // Update drawer
  updateDrawerListDot(qIdx, "expired");
}

// ========================================================
// TIMER SYSTEM (requestAnimationFrame Clockwise SVG Arc)
// ========================================================
function startCountdownTimer(slideEl, idx) {
  pauseCountdownTimer();
  
  const q = quizQuestions[idx];
  // Ensure we don't start countdown for answered slides or if timer disabled
  if (q.status !== "unanswered" || questionTimerDuration === 0) return;
  
  const timerContainer = slideEl.querySelector(".circular-timer-container");
  const timerCircle = slideEl.querySelector(".timer-circle-fill");
  const timerText = slideEl.querySelector(".timer-text");
  
  timerContainer.classList.remove("disabled", "pulsing");
  
  const totalTimerMs = questionTimerDuration * 1000;
  timerRemainingMs = totalTimerMs;
  timerStartTimestamp = performance.now();
  isTimerRunning = true;
  
  function tick(now) {
    if (!isTimerRunning) return;
    
    const elapsed = now - timerStartTimestamp;
    timerRemainingMs = Math.max(0, totalTimerMs - elapsed);
    
    const fraction = timerRemainingMs / totalTimerMs;
    
    // Update SVG stroke-dashoffset: 0 is full (251.2 offset is empty)
    const offset = 251.2 * (1 - fraction);
    timerCircle.style.strokeDashoffset = offset;
    
    // Digital countdown value
    const ceilSeconds = Math.ceil(timerRemainingMs / 1000);
    timerText.textContent = ceilSeconds;
    
    // Color thresholds: proportional (green: >70%, yellow: 40-70%, red: <40%)
    const greenThresh = Math.ceil(questionTimerDuration * 0.7);
    const yellowThresh = Math.ceil(questionTimerDuration * 0.4);
    if (ceilSeconds > greenThresh) {
      timerCircle.className = "timer-circle-fill green";
      timerContainer.classList.remove("pulsing");
    } else if (ceilSeconds > yellowThresh) {
      timerCircle.className = "timer-circle-fill yellow";
      timerContainer.classList.remove("pulsing");
    } else {
      timerCircle.className = "timer-circle-fill red";
      timerContainer.classList.add("pulsing");
    }
    
    if (timerRemainingMs > 0) {
      activeTimerId = requestAnimationFrame(tick);
    } else {
      // Expiry!
      triggerTimerExpiration(idx);
    }
  }
  
  activeTimerId = requestAnimationFrame(tick);
}

function pauseCountdownTimer() {
  if (activeTimerId) {
    cancelAnimationFrame(activeTimerId);
    activeTimerId = null;
  }
  isTimerRunning = false;
}

// ========================================================
// NAVIGATION ENGINE
// ========================================================
function jumpToSlide(idx) {
  const totalSlides = quizQuestions.length + 2; // cover + questions + summary
  if (idx < 0 || idx >= totalSlides) return;
  
  // Stop active countdown timer
  pauseCountdownTimer();
  
  activeSlideIndex = idx;
  
  // Render new slide content instantly in dynamic frame
  renderActiveSlide();
}

// ========================================================
// PERSISTENCE ENGINE (localStorage)
// ========================================================
function saveQuizProgress() {
  const stateToStore = {
    answers: userAnswersState,
    theme: currentTheme,
    lastActiveIndex: activeSlideIndex,
    timerEnabled: isTimerEnabled,
    questionTimerDuration: questionTimerDuration,
    autoSlideDelay: autoSlideDelay
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToStore));
}

// Load quiz progress from localStorage
function loadQuizProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    
    const parsed = JSON.parse(raw);
    userAnswersState = parsed.answers || {};
    currentTheme = parsed.theme || "royal";
    activeSlideIndex = parsed.lastActiveIndex || 0;
    isTimerEnabled = parsed.timerEnabled !== undefined ? parsed.timerEnabled : true;
    questionTimerDuration = parsed.questionTimerDuration !== undefined ? parsed.questionTimerDuration : 10;
    autoSlideDelay = parsed.autoSlideDelay !== undefined ? parsed.autoSlideDelay : 15;
    
    // Sync timer button state
    els.timerToggle.classList.toggle("active", questionTimerDuration > 0);
  } catch (e) {
    console.error("Failed loading local quiz progress:", e);
  }
}

function restoreSavedPosition() {
  if (activeSlideIndex >= 0) {
    renderActiveSlide();
  }
}

// Resets everything back to scratch
function resetAllQuizState() {
  localStorage.removeItem(STORAGE_KEY);
  userAnswersState = {};
  activeSlideIndex = 0;
  
  // Re-flatten & reload elements
  quizQuestions.forEach(q => {
    q.status = "unanswered";
    q.selectedIndex = -1;
    q.timeUsed = 0;
  });
  
  // Render afresh
  renderQuizSystem();
}

// ========================================================
// STATS & METRICS ENGINE
// ========================================================
function updateDrawerListDot(qIdx, status) {
  const items = els.drawerQuestionList.querySelectorAll(".drawer-item");
  const drawerIdx = qIdx + 1; // Account for Cover slide item at index 0
  if (items[drawerIdx]) {
    items[drawerIdx].className = `drawer-item ${status}`;
    if (drawerIdx === activeSlideIndex) items[drawerIdx].classList.add("active");
  }
}

function updateGlobalStats() {
  let correct = 0;
  let wrong = 0;
  let expired = 0;
  let totalAnswered = 0;
  let totalTime = 0;
  
  quizQuestions.forEach(q => {
    if (q.isSeparator) return;
    if (q.status === "correct") {
      correct++;
      totalAnswered++;
      totalTime += q.timeUsed;
    } else if (q.status === "wrong") {
      wrong++;
      totalAnswered++;
      totalTime += q.timeUsed;
    } else if (q.status === "expired") {
      expired++;
      totalAnswered++;
      totalTime += questionTimerDuration || 10;
    }
  });
  
  const totalQs = quizQuestions.filter(q => !q.isSeparator).length;
  const unanswered = totalQs - totalAnswered;
  
  // Update Drawer numbers
  const drawerCorrectCount = document.getElementById("drawerCorrectCount");
  if (drawerCorrectCount) drawerCorrectCount.textContent = correct;
  const drawerWrongCount = document.getElementById("drawerWrongCount");
  if (drawerWrongCount) drawerWrongCount.textContent = wrong;
  const drawerExpiredCount = document.getElementById("drawerExpiredCount");
  if (drawerExpiredCount) drawerExpiredCount.textContent = expired;
  const drawerUnansweredCount = document.getElementById("drawerUnansweredCount");
  if (drawerUnansweredCount) drawerUnansweredCount.textContent = unanswered;
  
  // Compute percentages
  const correctPct = totalQs > 0 ? Math.round((correct / totalQs) * 100) : 0;
  const wrongPct = totalQs > 0 ? Math.round((wrong / totalQs) * 100) : 0;
  const expiredPct = totalQs > 0 ? Math.round((expired / totalQs) * 100) : 0;
  
  const avgTime = totalAnswered > 0 ? (totalTime / totalAnswered).toFixed(1) : "0.0";
  
  // Return values for the summary slide
  return { correct, wrong, expired, unanswered, correctPct, wrongPct, expiredPct, avgTime };
}

// Animates completion screen
function animateSummaryScoresWheel() {
  const stats = updateGlobalStats();
  const totalQs = quizQuestions.length;
  
  // Set elements
  const summaryScoreRatio = document.getElementById("summaryScoreRatio");
  if (summaryScoreRatio) summaryScoreRatio.textContent = `Score: ${stats.correct} / ${totalQs}`;
  
  // Count up percent number beautifully
  animateValueCounter("summaryPercentVal", 0, stats.correctPct, 800, "%");
  
  // Summary Radial Fill
  const offset = 251.2 * (1 - (stats.correct / totalQs));
  const summaryRadialFill = document.getElementById("summaryRadialFill");
  if (summaryRadialFill) summaryRadialFill.style.strokeDashoffset = totalQs > 0 ? offset : 251.2;
  
  // Progressive Bars
  setTimeout(() => {
    const summaryCorrectBar = document.getElementById("summaryCorrectBar");
    if (summaryCorrectBar) summaryCorrectBar.style.width = `${stats.correctPct}%`;
    const summaryCorrectVal = document.getElementById("summaryCorrectVal");
    if (summaryCorrectVal) summaryCorrectVal.textContent = stats.correct;
    
    const summaryWrongBar = document.getElementById("summaryWrongBar");
    if (summaryWrongBar) summaryWrongBar.style.width = `${stats.wrongPct}%`;
    const summaryWrongVal = document.getElementById("summaryWrongVal");
    if (summaryWrongVal) summaryWrongVal.textContent = stats.wrong;
    
    const summaryExpiredBar = document.getElementById("summaryExpiredBar");
    if (summaryExpiredBar) summaryExpiredBar.style.width = `${stats.expiredPct}%`;
    const summaryExpiredVal = document.getElementById("summaryExpiredVal");
    if (summaryExpiredVal) summaryExpiredVal.textContent = stats.expired;
  }, 100);
}

// Beautiful numerical count transitions
function animateValueCounter(id, start, end, duration, suffix = "") {
  const obj = document.getElementById(id);
  if (!obj) return;
  
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start) + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// ========================================================
// THEMES & INTERFACE ENGINE
// ========================================================
function setSystemTheme(themeId) {
  document.body.setAttribute("data-theme", themeId);
  currentTheme = themeId;
  saveQuizProgress();
}

// Scale interface for large board screens
function updateSmartScale() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const docEl = document.documentElement;
  
  if (width >= 1920) {
    docEl.style.setProperty("--scale-factor", "1.15");
  } else if (width >= 1200) {
    docEl.style.setProperty("--scale-factor", "1.0");
  } else if (width >= 768) {
    docEl.style.setProperty("--scale-factor", "0.9");
  } else {
    docEl.style.setProperty("--scale-factor", "0.75");
  }
}

// Toggle Left Slide list Drawer
function toggleDrawer() {
  closeThemesPanel();
  closeTimerSettingsPanel();
  
  const isOpen = els.drawer.classList.contains("open");
  if (isOpen) {
    closeDrawer();
  } else {
    renderDrawerQuestionList();
    els.drawer.classList.add("open");
    els.drawer.setAttribute("aria-hidden", "false");
    els.drawerToggle.classList.add("active");
  }
}

function closeDrawer() {
  els.drawer.classList.remove("open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.drawerToggle.classList.remove("active");
}

// Toggle Themes selection customizer panel
function toggleThemesPanel() {
  closeDrawer();
  closeTimerSettingsPanel();
  
  const isOpen = els.themesPanel.classList.contains("open");
  if (isOpen) {
    closeThemesPanel();
  } else {
    els.themesPanel.classList.add("open");
    els.themesPanel.setAttribute("aria-hidden", "false");
    els.themeToggle.classList.add("active");
  }
}

function closeThemesPanel() {
  els.themesPanel.classList.remove("open");
  els.themesPanel.setAttribute("aria-hidden", "true");
  els.themeToggle.classList.remove("active");
}

// Toggle Timer settings panel
function toggleTimerSettingsPanel() {
  closeDrawer();
  closeThemesPanel();
  
  const isOpen = els.timerSettingsPanel.classList.contains("open");
  if (isOpen) {
    closeTimerSettingsPanel();
  } else {
    els.timerSettingsPanel.classList.add("open");
    els.timerSettingsPanel.setAttribute("aria-hidden", "false");
    els.timerToggle.classList.add("active");
  }
}

function closeTimerSettingsPanel() {
  els.timerSettingsPanel.classList.remove("open");
  els.timerSettingsPanel.setAttribute("aria-hidden", "true");
  els.timerToggle.classList.toggle("active", questionTimerDuration > 0);
}

// Toggle Elimination Method Panel
function toggleEliminationPanel() {
  closeDrawer();
  closeThemesPanel();
  closeTimerSettingsPanel();
  
  const isOpen = els.eliminationPanel.classList.contains("open");
  if (isOpen) {
    closeEliminationPanel();
  } else {
    populateEliminationContent();
    els.eliminationPanel.classList.add("open");
    els.eliminationPanel.setAttribute("aria-hidden", "false");
    els.eliminationToggle.classList.add("active");
  }
}

function closeEliminationPanel() {
  els.eliminationPanel.classList.remove("open");
  els.eliminationPanel.setAttribute("aria-hidden", "true");
  els.eliminationToggle.classList.remove("active");
}

function populateEliminationContent() {
  const body = document.getElementById("eliminationPanelBody");
  if (!body) return;
  
  if (activeSlideIndex === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--muted);">
        <p style="font-size: 24px; margin-bottom: 12px;">📖 Welcome to the Quiz!</p>
        <p>Start the quiz and click "Eliminate" on any question to see why incorrect options are wrong.</p>
      </div>
    `;
    return;
  }
  
  if (activeSlideIndex > quizQuestions.length) {
    body.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--muted);">
        <p style="font-size: 24px; margin-bottom: 12px;">📊 Practice Completed!</p>
        <p>Review your answers by jumping back to any question from the Index.</p>
      </div>
    `;
    return;
  }
  
  const q = quizQuestions[activeSlideIndex - 1];
  if (!q.elimination) {
    body.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; color: var(--muted);">
        <p style="font-size: 24px; margin-bottom: 12px;">🔍 Analysis Loading...</p>
        <p>Elimination analysis is being loaded. Please try again in a moment.</p>
      </div>
    `;
    return;
  }
  
  // Format the elimination text beautifully
  const sections = q.elimination.split(/\n\n+/);
  let html = `<p style="margin-bottom: 16px; color: var(--accent-2); font-weight: 700;">इस प्रश्न के गलत विकल्पों को हटाने का नियम (Why incorrect options are wrong):</p>`;
  
  sections.forEach(sec => {
    const trimmed = sec.trim();
    if (!trimmed) return;
    
    // Parse "**option:** explanation" or "**option** explanation"
    const match = trimmed.match(/^\*\*(.*?)\*\*:\s*(.*)/s) || trimmed.match(/^\*\*(.*?)\*\*\s+(.*)/s);
    if (match) {
      const optName = match[1];
      const optText = match[2];
      html += `
        <div class="elimination-card" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(var(--accent-2-rgb), 0.15); border-radius: 8px; padding: 16px; margin-bottom: 14px; transition: border-color 0.2s ease;">
          <strong style="color: var(--danger); font-size: clamp(15px, calc(18px * var(--smart-scale)), 22px); display: block; margin-bottom: 8px;">❌ ${optName}</strong>
          <p style="margin: 0; font-size: clamp(13px, calc(15px * var(--smart-scale)), 19px); line-height: 1.5; color: var(--ink); opacity: 0.9;">${optText}</p>
        </div>
      `;
    } else {
      html += `<p style="margin-bottom: 12px; font-size: clamp(13px, calc(15px * var(--smart-scale)), 19px); line-height: 1.5;">${trimmed}</p>`;
    }
  });
  
  body.innerHTML = html;
}

// Wire up pill selectors inside the timer settings overlay
function setupTimerSettingsPills() {
  const qTimerPills = document.querySelectorAll("#questionTimerPills .pill-option");
  qTimerPills.forEach(pill => {
    pill.addEventListener("click", () => {
      qTimerPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      const val = parseInt(pill.dataset.value);
      questionTimerDuration = val;
      isTimerEnabled = val > 0;
      
      // Update sidebar button state (timer toggle)
      els.timerToggle.classList.toggle("active", isTimerEnabled);
      
      saveQuizProgress();
      
      // Restart current timer if slide is active and unanswered
      if (activeSlideIndex > 0 && activeSlideIndex <= quizQuestions.length) {
        const q = quizQuestions[activeSlideIndex - 1];
        if (q.status === "unanswered") {
          renderActiveSlide();
        }
      }
    });
  });
  
  const autoSlidePills = document.querySelectorAll("#autoSlideDelayPills .pill-option");
  autoSlidePills.forEach(pill => {
    pill.addEventListener("click", () => {
      autoSlidePills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      const val = parseInt(pill.dataset.value);
      autoSlideDelay = val;
      
      saveQuizProgress();
    });
  });
}

// Sync active visual states of pill selectors
function syncTimerSettingsPills() {
  const qTimerPills = document.querySelectorAll("#questionTimerPills .pill-option");
  qTimerPills.forEach(pill => {
    const val = parseInt(pill.dataset.value);
    pill.classList.toggle("active", val === questionTimerDuration);
  });
  
  const autoSlidePills = document.querySelectorAll("#autoSlideDelayPills .pill-option");
  autoSlidePills.forEach(pill => {
    const val = parseInt(pill.dataset.value);
    pill.classList.toggle("active", val === autoSlideDelay);
  });
}

// Keyboard shortcuts for classrooms / smartboards
function handleKeyboardShortcuts(e) {
  if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    jumpToSlide(activeSlideIndex - 1);
  } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    jumpToSlide(activeSlideIndex + 1);
  } else if (e.key === "Escape") {
    closeDrawer();
    closeThemesPanel();
    closeTimerSettingsPanel();
    closeEliminationPanel();
  }
}

// Smart-board presentation mode full-screen toggle
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(err => {
      console.warn(`Fullscreen error: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
}
