/* ==================== WBSLST Education Pro v20 — ULTRA-DESIGN ENGINE (BENTO + 4-THEME STUDIO) ==================== */
(function () {
  'use strict';

  const THEME_KEY = 'wbslst_v20_theme';
  const THEMES = [
    { id: 'indigo', label: 'Indigo', dot: '#6366f1' },
    { id: 'emerald', label: 'Emerald', dot: '#10b981' },
    { id: 'sepia', label: 'Sepia', dot: '#d97706' },
    { id: 'oled', label: 'OLED', dot: '#0f172a' }
  ];

  function applyV20Theme(themeId) {
    const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'indigo';
    document.documentElement.setAttribute('data-v20-theme', valid);
    if (valid === 'oled') {
      document.documentElement.classList.add('dark-mode');
      document.body.classList.add('v13-dark');
    } else {
      document.documentElement.classList.remove('dark-mode');
      document.body.classList.remove('v13-dark');
    }
    try { localStorage.setItem(THEME_KEY, valid); } catch (e) {}
    document.querySelectorAll('.v20-swatch').forEach((btn) => {
      if (btn.getAttribute('data-theme') === valid) btn.classList.add('active');
      else btn.classList.remove('active');
    });
  }
  window.setV20Theme = applyV20Theme;

  function computeReadinessPct() {
    try {
      const solved = (typeof state !== 'undefined' && state.solvedIds) ? Object.keys(state.solvedIds).length : 0;
      const total = (typeof QUESTIONS !== 'undefined' && QUESTIONS.length) ? QUESTIONS.length : 2450;
      if (solved > 0) return Math.min(100, Math.max(1, Math.round((solved / total) * 100)));
    } catch (e) {}
    return 0;
  }

  function upgradeBentoVault() {
    const bar = document.getElementById('v18-exam-hit-bar');
    if (!bar) return;

    const savedTheme = (function () {
      try { return localStorage.getItem(THEME_KEY) || 'indigo'; } catch (e) { return 'indigo'; }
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

  function bootV20() {
    upgradeBentoVault();
    const savedTheme = (function () {
      try { return localStorage.getItem(THEME_KEY) || 'indigo'; } catch (e) { return 'indigo'; }
    })();
    applyV20Theme(savedTheme);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV20);
  } else {
    bootV20();
  }
})();
