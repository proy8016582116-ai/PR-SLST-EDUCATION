/* ==================== WBSLST Education Pro v20.1 — ULTRA-DESIGN ENGINE (BUG-FIXED) ==================== */
(function () {
  'use strict';

  const THEME_KEY = 'wbslst_v20_theme';
  const V13_PREF_KEY = 'wbslst_v13_prefs';
  const THEMES = [
    { id: 'indigo', label: 'Indigo', dot: '#6366f1' },
    { id: 'emerald', label: 'Emerald', dot: '#10b981' },
    { id: 'sepia', label: 'Sepia', dot: '#d97706' },
    { id: 'oled', label: 'OLED', dot: '#0f172a' }
  ];

  function syncV13DarkPref(isDark) {
    try {
      const raw = localStorage.getItem(V13_PREF_KEY);
      const prefs = raw ? JSON.parse(raw) : {};
      prefs.dark = !!isDark;
      localStorage.setItem(V13_PREF_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  function applyV20Theme(themeId) {
    const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'indigo';
    document.documentElement.setAttribute('data-v20-theme', valid);
    const isDark = valid === 'oled';
    document.documentElement.classList.toggle('dark-mode', isDark);
    if (document.body) document.body.classList.toggle('v13-dark', isDark);
    syncV13DarkPref(isDark);
    try { localStorage.setItem(THEME_KEY, valid); } catch (e) {}
    document.querySelectorAll('.v20-swatch').forEach((btn) => {
      if (btn.getAttribute('data-theme') === valid) btn.classList.add('active');
      else btn.classList.remove('active');
    });
  }
  window.setV20Theme = applyV20Theme;

  function wrapHeaderDarkToggle() {
    if (typeof window.toggleDarkMode === 'function' && !window.toggleDarkMode._v20Wrapped) {
      const origToggle = window.toggleDarkMode;
      const wrapped = function () {
        const res = origToggle.apply(this, arguments);
        const nowDark = document.documentElement.classList.contains('dark-mode');
        const nextTheme = nowDark ? 'oled' : 'indigo';
        document.documentElement.setAttribute('data-v20-theme', nextTheme);
        if (document.body) document.body.classList.toggle('v13-dark', nowDark);
        syncV13DarkPref(nowDark);
        try { localStorage.setItem(THEME_KEY, nextTheme); } catch (e) {}
        document.querySelectorAll('.v20-swatch').forEach((btn) => {
          if (btn.getAttribute('data-theme') === nextTheme) btn.classList.add('active');
          else btn.classList.remove('active');
        });
        return res;
      };
      wrapped._v20Wrapped = true;
      window.toggleDarkMode = wrapped;
    }
  }

  function computeReadinessPct() {
    try {
      const ans = (typeof state !== 'undefined' && state.practiceAnswers) ? state.practiceAnswers : null;
      const solved = ans ? Object.keys(ans).length : 0;
      const total = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS.length : 2450;
      if (solved > 0) return Math.min(100, Math.max(1, Math.round((solved / total) * 100)));
    } catch (e) {}
    return 0;
  }

  function syncAllPostPackCounters() {
    try {
      if (typeof buildPracticeList === 'function') buildPracticeList();
      const unitSelect = document.getElementById('unit-select');
      if (unitSelect && typeof UNITS !== 'undefined' && typeof QUESTIONS !== 'undefined' && unitSelect.options) {
        for (let i = 0; i < unitSelect.options.length; i++) {
          const opt = unitSelect.options[i];
          const uid = Number(opt.value);
          if (!uid) continue;
          const uObj = UNITS.find((u) => u.id === uid);
          if (uObj) {
            const cnt = QUESTIONS.filter((q) => q.u === uid).length;
            opt.textContent = uObj.title + ' (' + cnt.toLocaleString('bn-BD') + 'টি)';
          }
        }
      }
      const kpiPool = document.getElementById('dash-kpi-pool');
      if (kpiPool && typeof ALL_MOCK_POOL !== 'undefined') {
        kpiPool.textContent = ALL_MOCK_POOL.length.toLocaleString('en-US');
      }
      if (typeof updateDashKpis === 'function') updateDashKpis();
      if (typeof renderAll === 'function') renderAll();
    } catch (e) {}
  }

  function upgradeBentoVault() {
    let bar = document.getElementById('v18-exam-hit-bar');
    if (!bar) {
      const homeView = document.getElementById('home-view');
      if (!homeView) return;
      bar = document.createElement('div');
      bar.id = 'v18-exam-hit-bar';
      const firstChild = homeView.firstElementChild;
      if (firstChild && firstChild.nextSibling) homeView.insertBefore(bar, firstChild.nextSibling);
      else homeView.prepend(bar);
    }

    const savedTheme = (function () {
      try {
        const t = localStorage.getItem(THEME_KEY);
        if (t) return t;
        return document.documentElement.classList.contains('dark-mode') ? 'oled' : 'indigo';
      } catch (e) { return 'indigo'; }
    })();

    const pct = computeReadinessPct();
    const qTotal = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS.length : 2450;
    const arTotal = ((typeof AR_QUESTIONS !== 'undefined' ? AR_QUESTIONS.length : 0) + (typeof TL_AR_QUESTIONS !== 'undefined' ? TL_AR_QUESTIONS.length : 0)) || 154;
    const matchTotal = (typeof TL_MATCH_SETS !== 'undefined' && TL_MATCH_SETS.length) ? TL_MATCH_SETS.length : 73;
    const r = 20;
    const circ = +(2 * Math.PI * r).toFixed(1);
    const offset = +(circ - (pct / 100) * circ).toFixed(1);

    bar.className = 'v20-bento-card';
    bar.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div class="flex items-center gap-3">
          <div style="position:relative;width:52px;height:52px;flex-shrink:0;" title="মোট সমাধান অগ্রগতি">
            <svg width="52" height="52" viewBox="0 0 52 52" style="transform:rotate(-90deg);">
              <circle cx="26" cy="26" r="${r}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="5"></circle>
              <circle cx="26" cy="26" r="${r}" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"></circle>
            </svg>
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;">${pct}%</div>
          </div>
          <div>
            <div class="text-xs sm:text-sm font-extrabold tracking-tight">🏆 Rank-Decider Bento Vault <span class="text-amber-300 font-bold">v20</span></div>
            <div class="text-[11px] text-indigo-100/90 mt-0.5">${qTotal} MCQ • ${arTotal} A–R • ${matchTotal} Match • ১৪৮ ট্রিগার • SI/S -১/৩ মক</div>
          </div>
        </div>
        <div class="v20-theme-bar" role="group" aria-label="Theme Studio">
          ${THEMES.map((t) => `<button type="button" data-theme="${t.id}" onclick="setV20Theme('${t.id}')" class="v20-swatch ${savedTheme === t.id ? 'active' : ''}"><span class="v20-swatch-dot" style="background:${t.dot};"></span>${t.label}</button>`).join('')}
        </div>
      </div>
      <div class="v20-pill-rail" aria-label="Quick Exam-Hit Modules">
        <button type="button" onclick="openV19KL('v19_keywords')" class="v20-pill-btn v20-pill-cyan">🔑 কীওয়ার্ড ট্রিগার</button>
        <button type="button" onclick="openV18StatDrill()" class="v20-pill-btn v20-pill-emerald">🧮 Numerical Drill (১৫)</button>
        <button type="button" onclick="openV18KL('v18_const')" class="v20-pill-btn v20-pill-gold">📜 সংবিধান ও WB নীতি</button>
        <button type="button" onclick="openV19KL('v19_blaster')" class="v20-pill-btn v20-pill-rose">⏱️ ৫-মি. Blaster</button>
        <button type="button" onclick="openV18KL('v18_matrix')" class="v20-pill-btn">⚡ যমজ ম্যাট্রিক্স</button>
        <button type="button" onclick="openV19KL('v19_rank_stats')" class="v20-pill-btn">📊 স্ট্যাটস ও FIACS</button>
        <button type="button" onclick="openV19KL('v19_phil_psy')" class="v20-pill-btn">🧠 ১২-দর্শন ও মডেল</button>
        <button type="button" onclick="openV18KL('v18_flash')" class="v20-pill-btn">📚 বই-উক্তি ফ্ল্যাশকার্ড</button>
        <button type="button" onclick="openV18KL('v18_research')" class="v20-pill-btn">🔬 রিসার্চ ডিপ-ডাইভ</button>
      </div>`;

    applyV20Theme(savedTheme);
  }
  window.renderV20BentoBar = upgradeBentoVault;


  /* ==================== v21 DASHBOARD PRO (#1 MISSION + #3 3-SECTION HUB) ==================== */
  const MISSION_KEY = 'wbslst_v21_mission';
  const SI_SAVE_KEY = 'si_schools_read_progress_v1';

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadMissionState() {
    const today = getTodayKey();
    try {
      const raw = localStorage.getItem(MISSION_KEY);
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && obj.date === today && obj.done) return obj;
      }
    } catch (e) {}
    return { date: today, done: { mcq: false, blaster: false, drill: false } };
  }

  function saveMissionState(m) {
    try { localStorage.setItem(MISSION_KEY, JSON.stringify(m)); } catch (e) {}
  }

  window.v21ToggleMission = function (key) {
    const m = loadMissionState();
    m.done[key] = !m.done[key];
    saveMissionState(m);
    renderV21DashboardPro();
  };

  function getSiReadSummary() {
    try {
      const raw = localStorage.getItem(SI_SAVE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && s.page) return 'পৃষ্ঠা ' + s.page + ' (' + (s.pct || 0) + '% পড়া)';
      }
    } catch (e) {}
    return 'মূল বই + -১/৩ মক খুলুন';
  }

  function renderV21DashboardPro() {
    const homeView = document.getElementById('home-view');
    if (!homeView) return;

    const m = loadMissionState();
    const doneCount = ['mcq', 'blaster', 'drill'].filter((k) => m.done[k]).length;
    const qTotal = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS.length : 2450;
    const curQ = (typeof state !== 'undefined' && typeof state.practiceIdx === 'number') ? Math.min(qTotal, state.practiceIdx + 1) : 1;
    const siInfo = getSiReadSummary();

    let missionBox = document.getElementById('v21-mission-card');
    if (!missionBox) {
      missionBox = document.createElement('div');
      missionBox.id = 'v21-mission-card';
      missionBox.className = 'v21-mission-card';
      const bento = document.getElementById('v18-exam-hit-bar');
      if (bento && bento.nextSibling) homeView.insertBefore(missionBox, bento.nextSibling);
      else homeView.appendChild(missionBox);
    }

    missionBox.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <div class="text-xs sm:text-sm font-extrabold text-indigo-950">⏩ যেখান থেকে শেষ করেছিলেন</div>
            <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Continue</span>
          </div>
          <button type="button" onclick="switchMode('practice')" class="v21-resume-btn">
            <div>
              <div class="text-xs font-extrabold text-slate-900">📚 অনুশীলন চালিয়ে যান</div>
              <div class="text-[11px] text-slate-600 mt-0.5">সর্বশেষ অবস্থান: প্রশ্ন নং ${curQ} / ${qTotal}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-extrabold shrink-0">চালান ▶</span>
          </button>
          <button type="button" onclick="openSiSModal()" class="v21-resume-btn">
            <div>
              <div class="text-xs font-extrabold text-slate-900">📘 SI/S মূল বই ও প্র্যাকটিস</div>
              <div class="text-[11px] text-slate-600 mt-0.5">${siInfo}</div>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-extrabold shrink-0">খুলুন ↗</span>
          </button>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <div class="text-xs sm:text-sm font-extrabold text-emerald-950">🎯 আজকের ডেইলি মিশন</div>
            <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${doneCount === 3 ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'}">${doneCount}/3 ${doneCount === 3 ? '✅ সম্পন্ন!' : 'টার্গেট'}</span>
          </div>
          <div class="space-y-1.5">
            <div class="v21-task-row ${m.done.mcq ? 'done' : ''}">
              <label class="flex items-center gap-2 cursor-pointer flex-1">
                <input type="checkbox" ${m.done.mcq ? 'checked' : ''} onchange="v21ToggleMission('mcq')" class="w-4 h-4 accent-emerald-600 cursor-pointer" />
                <span class="v21-task-label font-bold text-slate-800">২০টি MCQ অনুশীলন করুন</span>
              </label>
              <button type="button" onclick="switchMode('practice')" class="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10.5px] font-extrabold cursor-pointer">যান</button>
            </div>
            <div class="v21-task-row ${m.done.blaster ? 'done' : ''}">
              <label class="flex items-center gap-2 cursor-pointer flex-1">
                <input type="checkbox" ${m.done.blaster ? 'checked' : ''} onchange="v21ToggleMission('blaster')" class="w-4 h-4 accent-emerald-600 cursor-pointer" />
                <span class="v21-task-label font-bold text-slate-800">১টি ৫-মিনিট Blaster কুইজ</span>
              </label>
              <button type="button" onclick="openV19KL('v19_blaster')" class="px-2 py-0.5 rounded-md bg-rose-600 text-white text-[10.5px] font-extrabold cursor-pointer">যান</button>
            </div>
            <div class="v21-task-row ${m.done.drill ? 'done' : ''}">
              <label class="flex items-center gap-2 cursor-pointer flex-1">
                <input type="checkbox" ${m.done.drill ? 'checked' : ''} onchange="v21ToggleMission('drill')" class="w-4 h-4 accent-emerald-600 cursor-pointer" />
                <span class="v21-task-label font-bold text-slate-800">১টি Numerical Drill / SI/S পাতা</span>
              </label>
              <button type="button" onclick="openV18StatDrill()" class="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10.5px] font-extrabold cursor-pointer">যান</button>
            </div>
          </div>
        </div>
      </div>`;

    let hubBox = document.getElementById('v21-hub-sections');
    if (!hubBox) {
      hubBox = document.createElement('div');
      hubBox.id = 'v21-hub-sections';
      hubBox.className = 'grid grid-cols-1 md:grid-cols-3 gap-3';
      homeView.appendChild(hubBox);
    }

    hubBox.innerHTML = `
      <div class="v21-hub-card space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-rose-900">🔥 দৈনিক প্র্যাকটিস ও মক</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">Practice</span>
        </div>
        <div class="space-y-1.5">
          <button type="button" onclick="switchMode('practice')" class="v21-hub-tile"><span>📚 অনুশীলন ব্যাংক (২,৪৫০)</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="startNewMockAndOpen()" class="v21-hub-tile"><span>🎯 ৬০ নম্বরের মক টেস্ট</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('slst3')" class="v21-hub-tile"><span>🔥 ৩য় SLST স্পেশাল (৫০০)</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('revision')" class="v21-hub-tile"><span>⚡ রিভিশন, A&R ও ট্র্যাপ</span><span class="text-slate-400">›</span></button>
        </div>
      </div>

      <div class="v21-hub-card space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-teal-900">📚 পড়া, নোটস ও ল্যাব</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">Study</span>
        </div>
        <div class="space-y-1.5">
          <button type="button" onclick="switchMode('notes')" class="v21-hub-tile"><span>📖 ১০ ইউনিটের নোটস</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('pyq')" class="v21-hub-tile"><span>📜 ২০১৬ ও ২০২৫ PYQ</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('knowledgelab')" class="v21-hub-tile"><span>📚 Knowledge Lab (১৬ ট্যাব)</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('statprac')" class="v21-hub-tile"><span>📐 রাশিবিজ্ঞান ও Drill ল্যাব</span><span class="text-slate-400">›</span></button>
        </div>
      </div>

      <div class="v21-hub-card space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-indigo-900">🏆 Rank-Decider ও SI/S</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Exam-Hit</span>
        </div>
        <div class="space-y-1.5">
          <button type="button" onclick="openSiSModal()" class="v21-hub-tile"><span>📘 SI/S মূল বই ও -১/৩ মক</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="openV19KL('v19_keywords')" class="v21-hub-tile"><span>🔑 ১৪৮ কীওয়ার্ড ট্রিগার</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('interview')" class="v21-hub-tile"><span>🎤 ইন্টারভিউ ও কেস-স্টাডি</span><span class="text-slate-400">›</span></button>
          <button type="button" onclick="switchMode('aiassist')" class="v21-hub-tile"><span>🤖 AI Education Suite</span><span class="text-slate-400">›</span></button>
        </div>
      </div>`;
  }
  window.renderV21DashboardPro = renderV21DashboardPro;

  function bootV20() {
    syncAllPostPackCounters();
    wrapHeaderDarkToggle();
    upgradeBentoVault();
    renderV21DashboardPro();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV20);
  } else {
    bootV20();
  }
})();
