// ═══════════════════════════════════════════════════════
// APP.JS – Main Application Controller
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// ═══════════════════════════════════════════════════════

class App {
  constructor() {
    this.currentPage = 'dashboard';
    this.sidebarOpen = true;
    this.assessmentStep = 0;
    this.assessmentData = {};
    this.init();
  }

  init() {
    this.runSplash();
    this.bindNav();
    this.bindTopbar();
    this.updateCountdowns();
    setInterval(() => this.updateCountdowns(), 60000);
  }

  // ── SPLASH ────────────────────────────────────────────
  runSplash() {
    const splash = document.getElementById('splash-screen');
    if (!authManager.isLoggedIn()) {
      if (splash) {
        splash.style.display = 'none';
      }
      this.postSplash();
      return;
    }

    const fill = document.getElementById('splash-fill');
    const text = document.getElementById('splash-text');
    const user = authManager.currentUser;
    const firstName = user.name ? user.name.split(/\s+/)[0] : 'Candidate';

    const steps = [
      [25, 'Loading personalized career profile…'],
      [50, 'Configuring AI mock interview engine…'],
      [75, `Syncing ${user.trainingDays === 'lifetime' ? 'Lifetime Roadmap' : user.trainingDays + '-Day Timetable'}…`],
      [100, `Ready! Welcome back, ${firstName} 🎯`]
    ];

    let i = 0;
    const advance = () => {
      if (i >= steps.length) {
        setTimeout(() => {
          splash.classList.add('hidden');
          setTimeout(() => { splash.style.display = 'none'; this.postSplash(); }, 400);
        }, 300);
        return;
      }
      const [pct, msg] = steps[i++];
      if (fill) fill.style.width = pct + '%';
      if (text) text.textContent = msg;
      setTimeout(advance, 350);
    };
    advance();
  }

  postSplash() {
    if (!authManager.isLoggedIn()) {
      this.showAuthPage('login');
      return;
    }
    this.enterMainApp();
  }

  enterMainApp() {
    const authPage = document.getElementById('auth-page');
    if (authPage) authPage.style.display = 'none';

    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.style.display = 'flex';
    const topbar = document.getElementById('topbar');
    if (topbar) topbar.style.display = 'flex';
    const main = document.getElementById('main-content');
    if (main) main.style.display = 'block';

    if (window.authManager && authManager.currentUser) {
      authManager.syncWithGlobalData();
      this.applyUserProfile(authManager.currentUser);
    }
    this.navigate('dashboard');
    this.renderDashboard();
    if (!analytics.data.assessmentCompleted) {
      document.getElementById('assessment-banner').style.display = 'flex';
    } else {
      document.getElementById('assessment-banner').style.display = 'none';
    }
    // Bind assessment button
    document.getElementById('start-assessment-btn')?.addEventListener('click', () => this.showAssessmentModal());
  }

  showAuthPage(initialTab = 'login') {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.style.display = 'none';
    const topbar = document.getElementById('topbar');
    if (topbar) topbar.style.display = 'none';
    const main = document.getElementById('main-content');
    if (main) main.style.display = 'none';

    const authPage = document.getElementById('auth-page');
    if (authPage) {
      authPage.style.display = 'flex';
      this.showAuthTab(initialTab);
      this.renderSavedUsersList();
    }
  }

  handleLogout() {
    authManager.logout();
    this.showToast('Logged out. Please log in or register a new candidate.', 'info');
  }

  // ── NAVIGATION ────────────────────────────────────────
  bindNav() {
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
      item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        this.navigate(page);
        // Auto-close sidebar on mobile
        if (window.innerWidth < 768) this.closeSidebar();
      });
    });
  }

  navigate(page) {
    this.currentPage = page;

    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.getElementById(`nav-${page}`)?.classList.add('active');

    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    // Show target page
    const target = document.getElementById(`page-${page}`);
    if (target) target.classList.add('active');

    // Update topbar title
    const titles = {
      dashboard: '🏠 Dashboard',
      round1: '📝 Round 1 – Written Test',
      round2: '🗣️ Round 2 – Group Discussion',
      round3: '💼 Round 3 – Technical Interview',
      round4: '👔 Round 4 – HR Interview',
      english: '🇬🇧 English Trainer',
      mock: '🎭 Mock Interview',
      analytics: '📊 Performance Analytics',
      study: '📚 Study Material',
      timetable: '📅 Study Timetable'
    };
    document.getElementById('topbar-title').textContent = titles[page] || page;

    // Render page content
    switch (page) {
      case 'dashboard': this.renderDashboard(); break;
      case 'round1': round1.renderTab('verbal'); break;
      case 'round2': gd.render(); break;
      case 'round3': round3.renderTab('technical'); break;
      case 'round4': round4.render(); break;
      case 'english': englishTrainer.renderTab('daily'); break;
      case 'mock': mockEngine.render(); break;
      case 'analytics': this.renderAnalytics(); break;
      case 'study': studyMaterial.render(); break;
      case 'timetable': this.renderTimetable(); break;
    }
    window.scrollTo(0, 0);
  }

  // ── TOPBAR & AUTH BINDINGS ────────────────────────────
  bindTopbar() {
    document.getElementById('topbar-menu-btn')?.addEventListener('click', () => this.toggleSidebar());
    document.getElementById('sidebar-close')?.addEventListener('click', () => this.closeSidebar());
    document.getElementById('auth-switch-btn')?.addEventListener('click', () => this.showAuthPage('register'));
    document.getElementById('sidebar-candidate-card')?.addEventListener('click', () => this.showAuthPage('register'));
    document.getElementById('topbar-logout-btn')?.addEventListener('click', () => this.handleLogout());

    document.getElementById('voice-toggle-btn')?.addEventListener('click', () => {
      if (!voiceEngine.isSynthesisSupported()) {
        this.showToast('Voice synthesis not supported in your browser.', 'error');
        return;
      }
      const user = (window.authManager && authManager.currentUser) || DATA.candidate;
      const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
      voiceEngine.speak(`Hello ${name}! I am your AI interview preparation tutor. Let's prepare for your ${user.targetRole || 'Technical Support'} role together.`, () => {
        this.showToast('Voice ready! Use 🎙️ in the interview modal for voice interaction.', 'success');
      });
    });
  }

  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const topbar = document.getElementById('topbar');
    const main = document.getElementById('main-content');
    if (window.innerWidth < 768) {
      sidebar.classList.toggle('open');
    } else {
      this.sidebarOpen = !this.sidebarOpen;
      sidebar.classList.toggle('collapsed', !this.sidebarOpen);
      topbar.classList.toggle('full-width', !this.sidebarOpen);
      main.classList.toggle('full-width', !this.sidebarOpen);
    }
  }

  closeSidebar() {
    if (window.innerWidth < 768) {
      document.getElementById('sidebar')?.classList.remove('open');
    }
  }

  // ── AUTH & USER PROFILE MANAGEMENT ───────────────────
  applyUserProfile(user) {
    if (!user) return;

    // 1. Sidebar Candidate Card
    const avatar = document.getElementById('sidebar-candidate-avatar');
    if (avatar) avatar.textContent = (user.name || 'K').charAt(0).toUpperCase();
    const nameEl = document.getElementById('sidebar-candidate-name');
    if (nameEl) nameEl.textContent = user.name;
    const collegeEl = document.getElementById('sidebar-candidate-college');
    if (collegeEl) collegeEl.textContent = `${user.college || 'Institution'} · ${user.targetRole || 'Role'}`;

    // 2. Topbar name
    const topName = document.getElementById('topbar-user-name');
    if (topName) topName.textContent = (user.name || '').split(/\s+/)[0];

    // 3. Sidebar Footer Card
    const idcRole = document.querySelector('.idc-label');
    if (idcRole) idcRole.textContent = user.targetRole || 'Target Role';
    const idcDate = document.querySelector('.idc-date');
    if (idcDate) idcDate.textContent = user.interviewDate || 'Upcoming';
    const idcCo = document.querySelector('.idc-company');
    if (idcCo) idcCo.textContent = user.targetCompany || 'Leading Enterprise';

    // 4. Hero title in Dashboard
    const heroH1 = document.querySelector('.hero-text h1');
    if (heroH1) {
      heroH1.innerHTML = `Welcome back, <span class="highlight">${(user.name || '').split(/\s+/)[0]}</span>! 👋`;
    }
    const heroP = document.querySelector('.hero-text p');
    if (heroP) {
      const planDesc = user.trainingDays === 'lifetime' ? 'Continuous Lifetime Career Mentor' : `${user.trainingDays || 7}-Day Plan`;
      heroP.innerHTML = `Your personalized <strong>${user.targetCompany || ''} ${user.targetRole || 'Career'}</strong> preparation (${planDesc}) is active.`;
    }

    // 5. Update countdowns & timetable
    this.updateCountdowns();
    this.renderTodayPlan();
    if (this.currentPage === 'timetable') this.renderTimetable();
  }

  showAuthModal(initialTab = 'register') {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    this.showAuthTab(initialTab);
    this.renderSavedUsersList();
    modal.style.display = 'flex';
  }

  showAuthTab(tab) {
    document.getElementById('atab-register')?.classList.toggle('active', tab === 'register');
    document.getElementById('atab-login')?.classList.toggle('active', tab === 'login');
    const regTab = document.getElementById('auth-tab-register');
    const logTab = document.getElementById('auth-tab-login');
    if (regTab) regTab.style.display = tab === 'register' ? 'block' : 'none';
    if (logTab) logTab.style.display = tab === 'login' ? 'block' : 'none';
    if (tab === 'login') {
      this.renderSavedUsersList();
    }
  }

  renderSavedUsersList() {
    const container = document.getElementById('auth-saved-users');
    const wrapper = document.getElementById('auth-saved-users-wrapper');
    if (!container || !window.authManager) return;
    const defaultIds = ['user_kelwin_default', 'user_kelwin_sde', 'user_kelwin_lifetime'];
    const customUsers = authManager.users.filter(u => !defaultIds.includes(u.id));
    if (!customUsers.length) {
      if (wrapper) wrapper.style.display = 'none';
      return;
    }
    if (wrapper) wrapper.style.display = 'block';
    container.innerHTML = customUsers.map(u => `
      <div class="auth-user-card" onclick="app.quickLoginUser('${u.id}')">
        <div class="auth-user-info">
          <div class="auth-user-avatar">${(u.name || 'K').charAt(0).toUpperCase()}</div>
          <div>
            <div class="auth-user-name">${u.name}</div>
            <div class="auth-user-role">${u.targetRole} · ${u.targetCompany} (${u.trainingDays === 'lifetime' ? 'Lifetime Mode' : u.trainingDays + ' Days'})</div>
          </div>
        </div>
        <div class="auth-user-badge">Log In →</div>
      </div>
    `).join('');
  }

  quickLoginUser(userId) {
    authManager.setCurrentUser(userId);
    this.enterMainApp();
    this.showToast(`Logged in as ${authManager.currentUser.name} (${authManager.currentUser.targetRole})!`, 'success');
  }

  fillPresetJD(key) {
    if (!window.DATA || !DATA.presetJDs || !DATA.presetJDs[key]) return;
    const preset = DATA.presetJDs[key];
    const roleEl = document.getElementById('reg-role');
    const compEl = document.getElementById('reg-company');
    const jdEl = document.getElementById('reg-jd');
    const daysEl = document.getElementById('reg-days');

    if (roleEl) roleEl.value = preset.role;
    if (compEl) compEl.value = preset.company;
    if (jdEl) jdEl.value = preset.text;
    if (daysEl) {
      daysEl.value = preset.days;
      this.setTrainingDays(preset.days);
    }
    this.showToast(`Loaded preset for ${preset.role} (${preset.company})!`, 'info');
  }

  fillSampleZohoJD() {
    this.fillPresetJD('zohoTSE');
  }

  setTrainingDays(days, btn) {
    const input = document.getElementById('reg-days');
    if (input) input.value = days;
    document.querySelectorAll('.day-chip').forEach(b => b.classList.remove('active'));
    if (btn) {
      btn.classList.add('active');
    } else {
      document.querySelectorAll('.day-chip').forEach(b => {
        if ((days === 'lifetime' && b.textContent.includes('Lifetime')) || b.textContent.startsWith(days + ' ')) {
          b.classList.add('active');
        }
      });
    }
  }

  onCustomDaysInput(val) {
    const days = parseInt(val, 10);
    document.querySelectorAll('.day-chip').forEach(b => {
      b.classList.toggle('active', b.textContent.startsWith(days + ' '));
    });
  }

  handleRegister(e) {
    e.preventDefault();
    try {
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const password = document.getElementById('reg-password').value;
      const role = document.getElementById('reg-role').value;
      const company = document.getElementById('reg-company').value;
      const college = document.getElementById('reg-college').value;
      const degree = document.getElementById('reg-degree').value;
      const jd = document.getElementById('reg-jd').value;
      const days = document.getElementById('reg-days').value;

      const newUser = authManager.register({
        name, email, password,
        targetRole: role,
        targetCompany: company,
        college, degree,
        jobDescription: jd,
        trainingDays: days
      });

      this.enterMainApp();
      this.showToast(`Welcome, ${newUser.name}! Custom ${newUser.trainingDays === 'lifetime' ? 'Lifetime' : newUser.trainingDays + '-day'} plan generated based on your JD. 🎯`, 'success');
    } catch (err) {
      this.showToast(err.message, 'error');
    }
  }

  handleLogin(e) {
    e.preventDefault();
    try {
      const email = document.getElementById('login-email').value;
      const pass = document.getElementById('login-password').value;
      const user = authManager.login(email, pass);
      this.enterMainApp();
      this.showToast(`Welcome back, ${user.name}! Resuming your ${user.targetRole} training.`, 'success');
    } catch (err) {
      this.showToast(err.message, 'error');
    }
  }

  // ── COUNTDOWN ────────────────────────────────────────
  updateCountdowns() {
    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate);
    const isLifetime = (user && (user.trainingDays === 'lifetime' || user.interviewDate === 'Lifetime Career Mode'));
    const days = isLifetime ? 'lifetime' : this.calculateDaysRemaining(user ? user.interviewDate : null);
    const role = user ? user.targetRole : 'Interview';
    const text = isLifetime
      ? '♾️ Lifetime Career Mode'
      : days === 0
        ? '🎯 Interview Day!'
        : days === 1
          ? '🔥 1 day left!'
          : `🗓️ ${days} days to ${role}`;
    const topCd = document.getElementById('topbar-countdown');
    if (topCd) topCd.textContent = text;
    const sideCd = document.getElementById('sidebar-countdown');
    if (sideCd) sideCd.textContent = text;
    const topName = document.getElementById('topbar-user-name');
    if (topName && user) topName.textContent = (user.name || 'Candidate').split(/\s+/)[0];
  }

  calculateDaysRemaining(targetDateStr) {
    if (!targetDateStr || targetDateStr === 'Lifetime Career Mode') return 'lifetime';
    const target = new Date(targetDateStr);
    if (isNaN(target.getTime())) return 'lifetime';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }

  // ══════════════════════════════════════════════════════
  // DASHBOARD
  // ══════════════════════════════════════════════════════
  renderDashboard() {
    this.renderHeroStats();
    this.renderProgressRounds();
    this.renderTodayPlan();
    this.renderWordOfDay();
    setTimeout(() => analytics.drawRadarChart(document.getElementById('performance-chart')), 200);
  }

  renderHeroStats() {
    const d = analytics.data;
    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const days = this.calculateDaysRemaining(user ? user.interviewDate : null);
    const acc = d.totalQuestionsAttempted > 0
      ? Math.round((d.totalQuestionsCorrect / d.totalQuestionsAttempted) * 100)
      : 0;

    document.getElementById('hero-stats').innerHTML = `
      <div class="hero-stat">
        <span class="hero-stat-value" style="color:var(--gold)">${days === 'lifetime' ? '♾️' : days}</span>
        <span class="hero-stat-label">${days === 'lifetime' ? 'Lifetime Mode' : 'Days Left'}</span>
      </div>
      <div class="hero-stat">
        <span class="hero-stat-value" style="color:var(--teal)">${d.quizzesCompleted}</span>
        <span class="hero-stat-label">Quizzes Done</span>
      </div>
      <div class="hero-stat">
        <span class="hero-stat-value" style="color:var(--green)">${acc}%</span>
        <span class="hero-stat-label">Accuracy</span>
      </div>
      <div class="hero-stat">
        <span class="hero-stat-value" style="color:var(--accent-light)">${d.interviewsCompleted}</span>
        <span class="hero-stat-label">Interviews</span>
      </div>
    `;
  }

  renderProgressRounds() {
    const s = analytics.data.overallScores;
    const rounds = [
      { icon: '📝', label: 'Written Test', pct: Math.min(100, Math.round((s.verbal + s.aptitude + s.technical) / 3)) || 0 },
      { icon: '🗣️', label: 'Group Discussion', pct: s.communication || 0 },
      { icon: '💼', label: 'Technical Interview', pct: s.technical || 0 },
      { icon: '👔', label: 'HR Interview', pct: Math.min(100, Math.round((s.communication + s.confidence) / 2)) || 0 }
    ];

    document.getElementById('progress-rounds').innerHTML = rounds.map((r, i) => `
      <div class="progress-round" onclick="app.navigate('round${i + 1}')">
        <div class="pr-icon">${r.icon}</div>
        <span class="pr-label">Round ${i + 1}: ${r.label}</span>
        <div class="pr-bar-bg"><div class="pr-bar" style="width:${r.pct}%"></div></div>
        <span class="pr-pct">${r.pct}%</span>
      </div>
    `).join('');
  }

  renderTodayPlan() {
    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const timetable = (user.timetable && user.timetable.length) ? user.timetable : DATA.timetable;
    const today = new Date().toISOString().split('T')[0];
    const plan = timetable.find(t => t.date === today) || timetable[0];
    const done = analytics.data.todayCompletedTasks || [];

    if (!plan) {
      document.getElementById('today-plan').innerHTML = `
        <div style="text-align:center;padding:1.5rem;color:var(--text-muted)">
          <div style="font-size:2rem;margin-bottom:0.5rem">✅</div>
          <p>Training plan completed! Keep revising.</p>
        </div>
      `;
      return;
    }

    const sessionDate = plan.date ? new Date(plan.date + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }) : 'Today';
    document.getElementById('today-plan').innerHTML = `
      <div style="font-size:0.75rem;color:var(--accent-light);font-weight:600;margin-bottom:0.75rem">
        📅 ${plan.dayName || 'Day ' + (plan.dayNumber || 1)}, ${sessionDate} · Focus: ${plan.focus}
      </div>
      ${plan.sessions.map((s, i) => `
        <div class="plan-item">
          <span class="plan-time">${s.time}</span>
          <span class="plan-topic" style="${done.includes((plan.date || 'd1') + '-' + i) ? 'text-decoration:line-through;opacity:0.5' : ''}">${s.topic}</span>
          <span class="tt-session-type ${s.type}">${s.type}</span>
          <span class="plan-done" onclick="app.markTaskDone('${(plan.date || 'd1')}-${i}', this)">
            ${done.includes((plan.date || 'd1') + '-' + i) ? '✅' : '◻'}
          </span>
        </div>
      `).join('')}
    `;
  }

  markTaskDone(taskId, el) {
    analytics.markTaskDone(taskId);
    el.textContent = '✅';
    const topic = el.closest('.plan-item')?.querySelector('.plan-topic');
    if (topic) topic.style.cssText = 'text-decoration:line-through;opacity:0.5';
    this.showToast('Task marked as complete! Keep going 🔥', 'success');
  }

  renderWordOfDay() {
    const dayIndex = new Date().getDay() % DATA.englishWords.length;
    const wordSet = DATA.englishWords[dayIndex] || DATA.englishWords[0];
    const word = wordSet[Math.floor(Math.random() * wordSet.length)];

    document.getElementById('word-of-day').innerHTML = `
      <div class="word-of-day-word">${word.word}</div>
      <div class="word-pos">${word.pos}</div>
      <div class="word-meaning">${word.meaning}</div>
      <div class="word-tamil">🇮🇳 Tamil: ${word.tamil}</div>
      <div class="word-example">"${word.example}"</div>
      <div style="margin-top:0.75rem;font-size:0.75rem;color:var(--text-muted)">
        🔊 Pronunciation: <span style="font-family:var(--font-mono);color:var(--accent-light)">${word.pronunciation}</span>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════
  // ANALYTICS PAGE
  // ══════════════════════════════════════════════════════
  renderAnalytics() {
    const d = analytics.data;
    const s = d.overallScores;
    const acc = d.totalQuestionsAttempted > 0
      ? Math.round((d.totalQuestionsCorrect / d.totalQuestionsAttempted) * 100)
      : 0;

    document.getElementById('analytics-content').innerHTML = `
      <div class="analytics-score-cards">
        ${[
          { label: 'Overall Score', value: s.overall || 0, color: 'var(--accent-light)', suffix: '/100' },
          { label: 'Quiz Accuracy', value: acc, color: 'var(--teal)', suffix: '%' },
          { label: 'Quizzes Done', value: d.quizzesCompleted, color: 'var(--green)', suffix: '' },
          { label: 'Interviews Done', value: d.interviewsCompleted, color: 'var(--gold)', suffix: '' }
        ].map(item => `
          <div class="asc">
            <span class="asc-value" style="color:${item.color}">${item.value}${item.suffix}</span>
            <span class="asc-label">${item.label}</span>
          </div>
        `).join('')}
      </div>

      <div class="analytics-grid">
        <div class="card">
          <h2 class="card-title">🕸️ Skill Radar</h2>
          <canvas id="analytics-radar" width="300" height="260"></canvas>
        </div>

        <div class="card">
          <h2 class="card-title">📉 Weak Areas to Focus</h2>
          ${d.weakAreas.length ? `
            <div class="weakness-list">
              ${d.weakAreas.map(w => `
                <div class="weakness-item">
                  <div class="weakness-dot" style="background:var(--red)"></div>
                  <span class="weakness-topic">${w.name}</span>
                  <span class="weakness-pct">${w.score}%</span>
                </div>
              `).join('')}
            </div>
          ` : `<p style="color:var(--text-muted);font-size:0.875rem">Complete more assessments to identify weak areas.</p>`}
          <div style="margin-top:1.25rem">
            <h3 style="font-size:0.85rem;font-weight:700;color:var(--text-secondary);margin-bottom:0.75rem">✅ Strong Areas</h3>
            ${d.strongAreas.length ? d.strongAreas.map(s => `
              <div class="weakness-item" style="border-color:rgba(16,185,129,0.2)">
                <div class="weakness-dot" style="background:var(--green)"></div>
                <span class="weakness-topic">${s.name}</span>
                <span class="weakness-pct" style="color:var(--green)">${s.score}%</span>
              </div>
            `).join('') : `<p style="color:var(--text-muted);font-size:0.875rem">Keep practising to build strong areas.</p>`}
          </div>
        </div>

        <div class="card">
          <h2 class="card-title">📋 Category Accuracy</h2>
          ${this.renderCategoryBars()}
        </div>

        <div class="card">
          <h2 class="card-title">📅 Interview Readiness</h2>
          ${this.renderReadiness()}
        </div>
      </div>

      <div class="card mt-2">
        <h2 class="card-title">📜 Recent Quiz History</h2>
        ${this.renderQuizHistory()}
      </div>
    `;
    setTimeout(() => analytics.drawRadarChart(document.getElementById('analytics-radar')), 100);
  }

  renderCategoryBars() {
    const data = analytics.getQuizAccuracyByCategory();
    if (!data.length) return '<p style="color:var(--text-muted);font-size:0.875rem">No quiz data yet. Take some quizzes first!</p>';

    return data.map(item => `
      <div style="margin-bottom:0.85rem">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.3rem">
          <span style="color:var(--text-secondary)">${item.category}</span>
          <span style="color:${item.accuracy >= 70 ? 'var(--green)' : item.accuracy >= 50 ? 'var(--gold)' : 'var(--red)'};font-weight:700">${item.accuracy}%</span>
        </div>
        <div class="pr-bar-bg">
          <div class="pr-bar" style="width:${item.accuracy}%;background:${item.accuracy >= 70 ? 'linear-gradient(90deg,var(--green),#34d399)' : item.accuracy >= 50 ? 'linear-gradient(90deg,var(--gold),#fcd34d)' : 'linear-gradient(90deg,var(--red),#f87171)'}"></div>
        </div>
      </div>
    `).join('');
  }

  renderReadiness() {
    const r = analytics.getReadinessScore();
    if (!r) return '<p style="color:var(--text-muted);font-size:0.875rem">Complete the initial assessment to see your readiness score.</p>';

    const rounds = [
      { name: 'Round 1 – Written Test', score: r.written },
      { name: 'Round 2 – Group Discussion', score: r.gd },
      { name: 'Round 3 – Technical Interview', score: r.technical },
      { name: 'Round 4 – HR Interview', score: r.hr }
    ];

    return rounds.map(round => {
      const color = round.score >= 70 ? 'var(--green)' : round.score >= 50 ? 'var(--gold)' : 'var(--red)';
      const label = round.score >= 70 ? 'Ready' : round.score >= 50 ? 'Improving' : 'Needs Focus';
      return `
        <div style="margin-bottom:0.85rem">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.3rem">
            <span style="color:var(--text-secondary)">${round.name}</span>
            <span style="color:${color};font-weight:700">${label}</span>
          </div>
          <div class="pr-bar-bg">
            <div class="pr-bar" style="width:${round.score}%;background:${color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderQuizHistory() {
    const history = analytics.data.quizHistory.slice(-10).reverse();
    if (!history.length) return '<p style="color:var(--text-muted);font-size:0.875rem">No quiz history yet.</p>';

    return `
      <div style="overflow-x:auto">
        <table class="info-table">
          <thead><tr><th>Category</th><th>Score</th><th>Percentage</th><th>Date</th></tr></thead>
          <tbody>
            ${history.map(h => `
              <tr>
                <td>${h.category || h.topic}</td>
                <td>${h.score}/${h.total}</td>
                <td style="color:${h.percentage >= 70 ? 'var(--green)' : h.percentage >= 50 ? 'var(--gold)' : 'var(--red)'};font-weight:700">${h.percentage}%</td>
                <td style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted)">${new Date(h.timestamp).toLocaleDateString('en-IN')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ══════════════════════════════════════════════════════
  // TIMETABLE PAGE
  // ══════════════════════════════════════════════════════
  renderTimetable() {
    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const timetable = (user.timetable && user.timetable.length) ? user.timetable : DATA.timetable;
    const today = new Date().toISOString().split('T')[0];
    const daysLeft = this.calculateDaysRemaining(user.interviewDate);

    const html = timetable.map((day, idx) => {
      const isToday = day.date === today || (idx === 0 && !day.date);
      const isPast = day.date && day.date < today;
      const formattedDate = day.date 
        ? new Date(day.date + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        : `Day ${day.dayNumber || idx + 1}`;

      return `
        <div class="tt-day ${isToday ? 'today' : ''}">
          <div class="tt-day-header">
            <div>
              <div class="tt-date">${formattedDate}</div>
              <div class="tt-focus" style="font-size:0.75rem;color:var(--text-muted);margin-top:0.2rem">${day.focus}</div>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem">
              ${isToday ? '<span class="tt-today-badge">TODAY</span>' : ''}
              ${isPast ? '<span style="font-size:0.7rem;color:var(--green)">✅ Past</span>' : ''}
            </div>
          </div>
          <div class="tt-sessions">
            ${day.sessions.map(s => `
              <div class="tt-session">
                <span class="tt-session-time">${s.time}</span>
                <span class="tt-session-topic">${s.topic}</span>
                <span class="tt-session-type ${s.type}">${s.type}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    const targetRole = user.targetRole || 'Technical Support Engineer';
    const targetCompany = user.targetCompany || 'Zoho Corporation';
    const trainingDays = user.trainingDays || timetable.length;

    document.getElementById('timetable-content').innerHTML = `
      <div class="card mb-2" style="background:linear-gradient(135deg,rgba(124,58,237,0.12),rgba(6,182,212,0.07));border-color:var(--border-accent)">
        <div style="display:flex;align-items:center;gap:1.5rem;flex-wrap:wrap">
          <div style="text-align:center">
            <div style="font-size:2rem;font-weight:800;color:var(--gold)">${daysLeft}</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">Days Remaining</div>
          </div>
          <div style="flex:1">
            <div style="font-size:0.9rem;font-weight:600;margin-bottom:0.3rem">Target: ${targetCompany} (${targetRole})</div>
            <div style="font-size:0.85rem;color:var(--text-secondary)">Customized ${trainingDays}-Day Syllabus · Based on Your Configured Job Description</div>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
            <button class="btn-sm btn-secondary" onclick="app.showAuthModal('register')">⚙️ Change Role / Days / JD</button>
          </div>
        </div>
      </div>
      <div class="timetable-grid">${html}</div>
    `;
  }

  // ══════════════════════════════════════════════════════
  // INITIAL ASSESSMENT MODAL
  // ══════════════════════════════════════════════════════
  showAssessmentModal() {
    this.assessmentStep = 0;
    this.assessmentData = {};
    document.getElementById('assessment-modal').style.display = 'flex';
    this.renderAssessmentStep();
  }

  renderAssessmentStep() {
    const steps = [
      { title: 'Welcome to Your Assessment', render: () => this.assessmentStepWelcome() },
      { title: 'English Communication Level', render: () => this.assessmentStepEnglish() },
      { title: 'Aptitude Self-Assessment', render: () => this.assessmentStepAptitude() },
      { title: 'Technical Knowledge Check', render: () => this.assessmentStepTechnical() },
      { title: 'Confidence & Goals', render: () => this.assessmentStepConfidence() },
      { title: '🎯 Your Personalised Plan', render: () => this.assessmentStepResults() }
    ];

    const step = steps[this.assessmentStep];
    document.getElementById('assessment-modal-title').textContent = `Step ${this.assessmentStep + 1}/${steps.length} – ${step.title}`;
    document.getElementById('assessment-modal-body').innerHTML = step.render();
    this.renderAssessmentFooter(this.assessmentStep >= steps.length - 1);
  }

  assessmentStepWelcome() {
    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const name = user.name || 'Candidate';
    const role = user.targetRole || 'Technical Support Engineer';
    const company = user.targetCompany || 'Zoho Corporation';

    return `
      <div class="assessment-step assessment-welcome">
        <div style="font-size:3rem;margin-bottom:1rem">👋</div>
        <h2>Welcome, <span class="highlight">${name}</span>!</h2>
        <p style="margin-top:0.75rem">Before customising your <strong>${company} ${role}</strong> training plan, let's assess your current baseline across four key areas. This takes about 5 minutes.</p>
        <div class="assessment-plan">
          <div class="ap-item"><div class="ap-num">1</div><div class="ap-title">English Level</div><div class="ap-desc">Speaking & grammar comfort</div></div>
          <div class="ap-item"><div class="ap-num">2</div><div class="ap-title">Aptitude Level</div><div class="ap-desc">Math & reasoning baseline</div></div>
          <div class="ap-item"><div class="ap-num">3</div><div class="ap-title">Technical Level</div><div class="ap-desc">Core role competencies</div></div>
          <div class="ap-item"><div class="ap-num">4</div><div class="ap-title">Confidence</div><div class="ap-desc">Interview readiness & goals</div></div>
        </div>
        <p style="margin-top:1.25rem;font-size:0.85rem;color:var(--text-muted)">Your answers help me calibrate explanations and mock questions to your level.</p>
      </div>
    `;
  }

  assessmentStepEnglish() {
    return `
      <div class="assessment-step">
        <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:1.25rem">Please answer honestly — this helps me pitch explanations and practice at the right level for you.</p>
        <div class="assessment-q">
          <label>1. How comfortable are you speaking English in a formal setting? (e.g., interviews, presentations)</label>
          <div class="radio-group">
            ${[
              ['beginner', 'I struggle with grammar and find it hard to form complete sentences'],
              ['elementary', 'I can communicate basic ideas but make frequent errors'],
              ['intermediate', 'I can hold a conversation but lack confidence or vocabulary'],
              ['advanced', 'I am fairly fluent and comfortable in professional English']
            ].map(([val, label]) => `
              <label class="radio-opt">
                <input type="radio" name="english_level" value="${val}" onchange="app.assessmentData.englishLevel='${val}'">
                ${label}
              </label>
            `).join('')}
          </div>
        </div>
        <div class="assessment-q">
          <label>2. Write 2–3 sentences about yourself in English (for assessment only):</label>
          <textarea id="english-sample" placeholder="E.g. My name is Kelwin. I am a Computer Science graduate…" oninput="app.assessmentData.englishSample=this.value"></textarea>
        </div>
        <div class="assessment-q">
          <label>3. What is your biggest challenge in English?</label>
          <select onchange="app.assessmentData.englishChallenge=this.value">
            <option value="">– Select –</option>
            <option value="grammar">Grammar errors</option>
            <option value="vocabulary">Limited vocabulary</option>
            <option value="fluency">Speaking fluently without pauses</option>
            <option value="confidence">Lack of confidence</option>
            <option value="pronunciation">Pronunciation</option>
          </select>
        </div>
      </div>
    `;
  }

  assessmentStepAptitude() {
    return `
      <div class="assessment-step">
        <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:1.25rem">Quick aptitude self-check. Answer the two questions and rate your comfort level.</p>
        <div class="assessment-q">
          <label>Quick Question: What is 25% of 160?</label>
          <input type="text" id="apt-q1" placeholder="Your answer" oninput="app.assessmentData.aptQ1=this.value" />
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.3rem">(Answer: 40 — 25% = ¼ of 160)</div>
        </div>
        <div class="assessment-q">
          <label>Quick Question: What is the next number? 3, 6, 12, 24, ___</label>
          <input type="text" id="apt-q2" placeholder="Your answer" oninput="app.assessmentData.aptQ2=this.value" />
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.3rem">(Each term doubles)</div>
        </div>
        <div class="assessment-q">
          <label>How comfortable are you with quantitative aptitude?</label>
          <div class="radio-group">
            ${[
              ['beginner', 'I find basic calculations difficult'],
              ['intermediate', 'I can solve basic problems but need more practice on shortcuts'],
              ['advanced', 'I am comfortable with most aptitude topics']
            ].map(([val, label]) => `
              <label class="radio-opt">
                <input type="radio" name="apt_level" value="${val}" onchange="app.assessmentData.aptitudeLevel='${val}'">
                ${label}
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  assessmentStepTechnical() {
    return `
      <div class="assessment-step">
        <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:1.25rem">Basic technical knowledge check for the support engineer role.</p>
        <div class="assessment-q">
          <label>What does DNS stand for?</label>
          <input type="text" id="tech-q1" placeholder="Your answer" oninput="app.assessmentData.techQ1=this.value" />
        </div>
        <div class="assessment-q">
          <label>What is the difference between RAM and ROM? (brief answer)</label>
          <textarea id="tech-q2" rows="2" placeholder="RAM is…" oninput="app.assessmentData.techQ2=this.value"></textarea>
        </div>
        <div class="assessment-q">
          <label>Rate your overall technical knowledge level:</label>
          <div class="radio-group">
            ${[
              ['beginner', 'I have basic computer knowledge but need to learn networking, SQL, OS concepts'],
              ['intermediate', 'I understand most concepts but need more depth and troubleshooting practice'],
              ['advanced', 'I am confident in networking, OS, SQL and can explain them clearly']
            ].map(([val, label]) => `
              <label class="radio-opt">
                <input type="radio" name="tech_level" value="${val}" onchange="app.assessmentData.technicalLevel='${val}'">
                ${label}
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  assessmentStepConfidence() {
    return `
      <div class="assessment-step">
        <div class="assessment-q">
          <label>How confident are you about your upcoming Zoho interview?</label>
          <div class="radio-group">
            ${[
              ['low', 'Not confident at all – I need a lot of preparation'],
              ['medium', 'Somewhat confident – I know the basics but need practice'],
              ['high', 'Fairly confident – I just need polishing and mock practice']
            ].map(([val, label]) => `
              <label class="radio-opt">
                <input type="radio" name="confidence" value="${val}" onchange="app.assessmentData.confidence='${val}'">
                ${label}
              </label>
            `).join('')}
          </div>
        </div>
        <div class="assessment-q">
          <label>What is your biggest fear about the interview?</label>
          <select onchange="app.assessmentData.biggestFear=this.value">
            <option value="">– Select –</option>
            <option value="technical">Not knowing the technical answers</option>
            <option value="english">My English not being good enough</option>
            <option value="aptitude">Failing the written test</option>
            <option value="gd">Not speaking well in the Group Discussion</option>
            <option value="confidence">Being too nervous and blanking out</option>
            <option value="all">All of the above</option>
          </select>
        </div>
        <div class="assessment-q">
          <label>How many hours can you study per day until the interview?</label>
          <div class="radio-group" style="flex-direction:row;flex-wrap:wrap">
            ${[['1-2','1–2 hrs'],['3-4','3–4 hrs'],['5-6','5–6 hrs'],['7+','7+ hrs']].map(([val, label]) => `
              <label class="radio-opt" style="flex:1;min-width:120px">
                <input type="radio" name="study_hours" value="${val}" onchange="app.assessmentData.studyHours='${val}'">
                ${label}
              </label>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  assessmentStepResults() {
    const d = this.assessmentData;
    const englishLevel = d.englishLevel || 'intermediate';
    const aptLevel = d.aptitudeLevel || 'beginner';
    const techLevel = d.technicalLevel || 'beginner';
    const confidence = d.confidence || 'low';

    // Save to analytics
    analytics.setAssessmentCompleted({ englishLevel, aptitudeLevel: aptLevel, technicalLevel: techLevel, confidence });
    document.getElementById('assessment-banner').style.display = 'none';

    const priorities = [];
    if (techLevel === 'beginner') priorities.push({ area: 'Technical Knowledge', reason: 'Core requirement for the TSE role', action: 'Start with DNS, HTTP, OS Basics' });
    if (aptLevel === 'beginner') priorities.push({ area: 'Aptitude', reason: 'Written test is aptitude-heavy', action: 'Practice percentages, ratios and series daily' });
    if (englishLevel === 'beginner' || englishLevel === 'elementary') priorities.push({ area: 'English Communication', reason: 'Customer interaction is key for TSE', action: 'Daily word + professional phrases practice' });
    priorities.push({ area: 'Mock Interviews', reason: 'Build real confidence and reduce nervousness', action: 'Complete at least 1 mock interview per day' });

    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const role = user.targetRole || 'Technical Support Engineer';
    const trainingDays = user.trainingDays || 7;

    return `
      <div class="assessment-step">
        <div style="text-align:center;margin-bottom:1.5rem">
          <div style="font-size:3rem">🎯</div>
          <h2 style="font-size:1.3rem;font-weight:800;margin-top:0.5rem">Assessment Complete!</h2>
          <p style="color:var(--text-secondary);font-size:0.875rem;margin-top:0.4rem">Here is your personalised training plan, ${name}.</p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;margin-bottom:1.25rem">
          ${[
            { label: 'English', level: englishLevel, color: 'var(--teal)' },
            { label: 'Aptitude', level: aptLevel, color: 'var(--gold)' },
            { label: 'Technical', level: techLevel, color: 'var(--accent-light)' }
          ].map(item => `
            <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.9rem;text-align:center">
              <div style="font-size:0.75rem;color:var(--text-muted)">${item.label}</div>
              <div style="font-size:1rem;font-weight:700;color:${item.color};text-transform:capitalize;margin-top:0.3rem">${item.level}</div>
            </div>
          `).join('')}
        </div>

        <h3 style="font-size:0.9rem;font-weight:700;margin-bottom:0.75rem">🏆 Your Top Training Priorities</h3>
        ${priorities.map((p, i) => `
          <div class="step-card">
            <div class="step-num">${i + 1}</div>
            <div>
              <div style="font-size:0.875rem;font-weight:600;color:var(--text-primary)">${p.area}</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">${p.reason}</div>
              <div style="font-size:0.78rem;color:var(--accent-light);margin-top:0.2rem">→ ${p.action}</div>
            </div>
          </div>
        `).join('')}

        <div style="margin-top:1rem;padding:0.9rem;background:var(--green-soft);border:1px solid rgba(16,185,129,0.3);border-radius:var(--radius-md);font-size:0.85rem;color:var(--text-secondary)">
          ✅ Your ${trainingDays}-day personalised timetable for <strong>${role}</strong> has been generated. Navigate to <strong>📅 Daily Timetable</strong> to view today's sessions.
        </div>
      </div>
    `;
  }

  renderAssessmentFooter(isLast) {
    const footer = document.getElementById('assessment-modal-footer');
    if (!footer) return;
    footer.innerHTML = isLast
      ? `<button class="btn-primary" onclick="app.closeAssessment()">🚀 Start My Training!</button>`
      : `
        ${this.assessmentStep > 0 ? `<button class="btn-secondary" onclick="app.prevAssessmentStep()">← Back</button>` : ''}
        <button class="btn-primary" onclick="app.nextAssessmentStep()">Next →</button>
      `;
  }

  nextAssessmentStep() {
    this.assessmentStep++;
    document.getElementById('assessment-modal-body').style.opacity = 0;
    setTimeout(() => {
      this.renderAssessmentStep();
      document.getElementById('assessment-modal-body').style.opacity = 1;
    }, 150);
  }

  prevAssessmentStep() {
    if (this.assessmentStep > 0) {
      this.assessmentStep--;
      this.renderAssessmentStep();
    }
  }

  closeAssessment() {
    document.getElementById('assessment-modal').style.display = 'none';
    this.renderDashboard();
    this.showToast('Assessment complete! Your personalised plan is ready. 🎯', 'success');
  }

  // ── TOAST ─────────────────────────────────────────────
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ️'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(30px)'; setTimeout(() => toast.remove(), 300); }, 3500);
  }
}

// ══════════════════════════════════════════════════════
// ROUND 1 – Written Test Controller
// ══════════════════════════════════════════════════════
class Round1 {
  constructor() {
    this.currentQuiz = null;
    this.currentQ = 0;
    this.score = 0;
    this.answered = [];
    this.timer = null;
    this.timeLeft = 0;
    this.selectedOption = null;
    this.currentTab = 'verbal';
  }

  showTab(tab) {
    this.currentTab = tab;
    ['verbal','aptitude','technical','exam'].forEach(t => {
      document.getElementById(`rtab-${t}`)?.classList.toggle('active', t === tab);
    });
    this.renderTab(tab);
  }

  renderTab(tab) {
    this.currentTab = tab;
    const container = document.getElementById('round1-content');
    switch (tab) {
      case 'verbal': container.innerHTML = this.renderTopicGrid('verbal'); break;
      case 'aptitude': container.innerHTML = this.renderTopicGrid('aptitude'); break;
      case 'technical': container.innerHTML = this.renderTopicGrid('technical'); break;
      case 'exam': container.innerHTML = this.renderExamIntro(); break;
    }
  }

  renderTopicGrid(type) {
    const pool = DATA[type];
    const categories = [...new Set(pool.map(q => q.category))];
    const catIcons = {
      'Sentence Correction': '✏️', 'Error Identification': '🔍', 'Vocabulary': '📖',
      'Synonyms': '↔️', 'Antonyms': '🔄', 'Reading Comprehension': '📰',
      'Tenses': '⏰', 'Active/Passive Voice': '🔀', 'Direct/Indirect Speech': '💬',
      'Para Jumbles': '🧩', 'Fill in the Blanks': '📝', 'Articles': 'a/an',
      'Prepositions': '📍', 'Percentages': '📊', 'Profit and Loss': '💰',
      'Ratio and Proportion': '⚖️', 'Averages': '📈', 'Time and Work': '⏱️',
      'Speed, Distance and Time': '🚄', 'Simple Interest': '💵', 'Compound Interest': '💹',
      'Number Systems': '🔢', 'Probability': '🎲', 'Permutations and Combinations': '🔣',
      'Logical Reasoning': '🧠', 'Coding and Decoding': '🔐', 'Blood Relations': '👨‍👩‍👧',
      'Direction Sense': '🧭', 'Data Interpretation': '📉',
      'Computer Fundamentals': '💻', 'Networking': '🌐', 'HTTP/HTTPS': '🔒',
      'Operating Systems': '🖥️', 'Database': '🗄️', 'Python': '🐍',
      'HTML': '🌐', 'Cybersecurity': '🛡️', 'Troubleshooting': '🔧', 'Client-Server': '📡'
    };

    return `
      <div class="card mb-2">
        <h2 class="card-title">${type === 'verbal' ? '📖 Verbal Ability Topics' : type === 'aptitude' ? '🔢 Aptitude Topics' : '💻 Technical Topics'}</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Select a topic to begin a focused quiz with explanation for every answer.</p>
        <div class="topic-selector">
          <div class="topic-btn" onclick="round1.startQuiz('${type}', 'All')">
            <div class="topic-btn-icon">🎯</div>
            <div class="topic-btn-name">All Topics (Mixed)</div>
            <div class="topic-btn-count">${pool.length} questions</div>
          </div>
          ${categories.map(cat => `
            <div class="topic-btn" onclick="round1.startQuiz('${type}', '${cat}')">
              <div class="topic-btn-icon">${catIcons[cat] || '📌'}</div>
              <div class="topic-btn-name">${cat}</div>
              <div class="topic-btn-count">${pool.filter(q => q.category === cat).length} Qs</div>
            </div>
          `).join('')}
        </div>
      </div>
      ${this.renderConceptCards(type)}
    `;
  }

  renderConceptCards(type) {
    if (type === 'verbal') {
      return `
        <div class="card">
          <h2 class="card-title">📌 Quick Grammar Reference</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:0.75rem">
            ${[
              { title: 'Subject-Verb Agreement', rule: 'Singular subject → singular verb. Plural subject → plural verb.', example: '"She runs. They run."' },
              { title: 'Tense Rules', rule: 'Simple Past for completed actions; Past Perfect for action before another past action.', example: '"I had eaten before he arrived."' },
              { title: 'Active vs Passive', rule: 'Active: Subject does action. Passive: Subject receives action.', example: '"Ram wrote the report." → "The report was written by Ram."' },
              { title: 'Articles (a/an/the)', rule: '"a" before consonant sounds, "an" before vowel sounds, "the" for specific nouns.', example: '"an hour" (silent h), "a university" (yu sound)' }
            ].map(c => `
              <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.9rem">
                <div style="font-size:0.85rem;font-weight:700;color:var(--accent-light);margin-bottom:0.4rem">${c.title}</div>
                <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:0.4rem">${c.rule}</div>
                <div style="font-size:0.78rem;font-style:italic;color:var(--text-muted)">${c.example}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    if (type === 'aptitude') {
      return `
        <div class="card">
          <h2 class="card-title">⚡ Shortcut Formulas</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:0.75rem">
            ${[
              { topic: 'Percentage', formula: 'x% of y = (x × y) / 100', tip: '10% → move decimal left by 1' },
              { topic: 'Profit %', formula: '(Profit / CP) × 100', tip: 'Profit = SP - CP' },
              { topic: 'Simple Interest', formula: 'SI = (P × R × T) / 100', tip: 'P=Principal, R=Rate%, T=Time(years)' },
              { topic: 'Compound Interest', formula: 'CI = P[(1 + R/100)^T - 1]', tip: 'More than SI due to compounding' },
              { topic: 'Time & Work', formula: 'Combined rate = 1/A + 1/B', tip: 'Days together = AB/(A+B)' },
              { topic: 'Speed & Distance', formula: 'Speed = Distance / Time', tip: 'm/s × 18/5 = km/h' }
            ].map(c => `
              <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.9rem">
                <div style="font-size:0.85rem;font-weight:700;color:var(--gold);margin-bottom:0.3rem">${c.topic}</div>
                <div class="code-inline" style="display:block;padding:0.4rem 0.75rem;margin:0.3rem 0">${c.formula}</div>
                <div style="font-size:0.75rem;color:var(--text-muted)">${c.tip}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    return '';
  }

  startQuiz(type, category) {
    let pool = DATA[type];
    if (category !== 'All') pool = pool.filter(q => q.category === category);
    if (!pool.length) { app.showToast('No questions found for this topic.', 'info'); return; }

    // Shuffle
    this.currentQuiz = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(10, pool.length));
    this.currentQ = 0;
    this.score = 0;
    this.answered = [];
    this.selectedOption = null;
    this.timeLeft = this.currentQuiz.length * 90; // 90 sec per question

    document.getElementById('round1-content').innerHTML = this.renderQuizUI(type, category);
    this.renderQuestion();
    this.startTimer();
  }

  renderQuizUI(type, category) {
    return `
      <div class="quiz-container">
        <div class="quiz-header">
          <span class="quiz-topic-label">${type.charAt(0).toUpperCase() + type.slice(1)} · ${category}</span>
          <span class="quiz-progress-text" id="quiz-progress-text">Q 1 / ${this.currentQuiz.length}</span>
          <span class="quiz-timer" id="quiz-timer">--:--</span>
        </div>
        <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="quiz-progress-fill" style="width:0%"></div></div>
        <div id="question-container"></div>
        <div class="quiz-actions" id="quiz-actions"></div>
      </div>
    `;
  }

  renderQuestion() {
    if (this.currentQ >= this.currentQuiz.length) { this.showResults(); return; }
    const q = this.currentQuiz[this.currentQ];
    this.selectedOption = null;

    document.getElementById('quiz-progress-text').textContent = `Q ${this.currentQ + 1} / ${this.currentQuiz.length}`;
    document.getElementById('quiz-progress-fill').style.width = `${(this.currentQ / this.currentQuiz.length) * 100}%`;

    document.getElementById('question-container').innerHTML = `
      <div class="question-card">
        <div class="question-num">
          QUESTION ${this.currentQ + 1} &nbsp;
          <span class="question-difficulty diff-${q.difficulty}">${q.difficulty}</span>
          &nbsp;<span style="font-size:0.75rem;color:var(--text-muted)">${q.category}</span>
        </div>
        <div class="question-text">${q.question.replace(/\n/g, '<br>')}</div>
        <div class="options-list">
          ${q.options.map((opt, i) => `
            <button class="option-btn" id="opt-${i}" onclick="round1.selectOption(${i})">
              <span class="option-label">${String.fromCharCode(65 + i)}.</span>
              ${opt}
            </button>
          `).join('')}
        </div>
        <div id="explanation-box"></div>
      </div>
    `;

    document.getElementById('quiz-actions').innerHTML = `
      <button class="btn-secondary" onclick="round1.skipQuestion()">Skip</button>
      <button class="btn-primary" id="submit-btn" onclick="round1.submitAnswer()" disabled>Submit</button>
    `;
  }

  selectOption(index) {
    this.selectedOption = index;
    document.querySelectorAll('.option-btn').forEach((btn, i) => {
      btn.classList.toggle('selected', i === index);
    });
    document.getElementById('submit-btn').disabled = false;
  }

  submitAnswer() {
    if (this.selectedOption === null) return;
    const q = this.currentQuiz[this.currentQ];
    const correct = this.selectedOption === q.answer;
    if (correct) this.score++;
    this.answered.push({ q, selected: this.selectedOption, correct });

    // Colour options
    document.querySelectorAll('.option-btn').forEach((btn, i) => {
      if (i === q.answer) btn.classList.add('correct');
      else if (i === this.selectedOption && !correct) btn.classList.add('wrong');
      btn.disabled = true;
    });

    // Show explanation
    document.getElementById('explanation-box').innerHTML = `
      <div class="explanation-box ${correct ? 'correct' : 'wrong'}">
        <div class="ex-title">${correct ? '✅ Correct!' : '❌ Incorrect – Correct answer: ' + String.fromCharCode(65 + q.answer)}</div>
        <div class="ex-text">${q.explanation}</div>
      </div>
    `;

    document.getElementById('quiz-actions').innerHTML = `
      <button class="btn-secondary" onclick="round1.renderTab('${this.currentTab}')">← Exit Quiz</button>
      <button class="btn-primary" onclick="round1.nextQuestion()">
        ${this.currentQ + 1 >= this.currentQuiz.length ? 'View Results' : 'Next Question →'}
      </button>
    `;
  }

  skipQuestion() {
    const q = this.currentQuiz[this.currentQ];
    this.answered.push({ q, selected: -1, correct: false });
    this.currentQ++;
    this.renderQuestion();
  }

  nextQuestion() {
    this.currentQ++;
    this.renderQuestion();
  }

  startTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.timeLeft--;
      const min = Math.floor(this.timeLeft / 60).toString().padStart(2, '0');
      const sec = (this.timeLeft % 60).toString().padStart(2, '0');
      const el = document.getElementById('quiz-timer');
      if (el) {
        el.textContent = `${min}:${sec}`;
        el.className = 'quiz-timer' + (this.timeLeft < 30 ? ' danger' : this.timeLeft < 60 ? ' warning' : '');
      }
      if (this.timeLeft <= 0) { clearInterval(this.timer); this.showResults(); }
    }, 1000);
  }

  showResults() {
    clearInterval(this.timer);
    const total = this.currentQuiz.length;
    const pct = Math.round((this.score / total) * 100);
    const grade = pct >= 80 ? '🏆 Excellent' : pct >= 60 ? '👍 Good' : pct >= 40 ? '📈 Keep Practising' : '📚 Needs More Study';

    // Record
    const q0 = this.currentQuiz[0];
    analytics.recordQuizResult(q0?.category || this.currentTab, q0?.category || this.currentTab, this.score, total, 'mixed');

    document.getElementById('round1-content').innerHTML = `
      <div class="results-card">
        <div class="results-score-ring" style="--score-pct:${pct * 3.6}deg">
          <div class="results-score-inner">
            <span class="results-score-num">${this.score}</span>
            <span class="results-score-den">/ ${total}</span>
          </div>
        </div>
        <h2 class="results-title">${grade}</h2>
        <p class="results-subtitle">${pct}% score · ${this.answered.filter(a => !a.correct).length} mistakes to review</p>
        <div class="results-breakdown">
          <div class="rb-item"><span class="rb-value text-green">${this.score}</span><span class="rb-label">Correct</span></div>
          <div class="rb-item"><span class="rb-value text-red">${total - this.score}</span><span class="rb-label">Wrong</span></div>
          <div class="rb-item"><span class="rb-value text-teal">${pct}%</span><span class="rb-label">Score</span></div>
        </div>
      </div>

      <div class="card mt-2">
        <h2 class="card-title">📋 Answer Review</h2>
        ${this.answered.map((a, i) => `
          <div class="question-card" style="margin-bottom:1rem">
            <div class="question-num">Q${i + 1} · ${a.q.category} · <span class="${a.correct ? 'text-green' : 'text-red'}">${a.correct ? '✅ Correct' : '❌ Wrong'}</span></div>
            <div class="question-text">${a.q.question.replace(/\n/g, '<br>')}</div>
            <div class="explanation-box ${a.correct ? 'correct' : 'wrong'}" style="margin-top:0.5rem">
              ${!a.correct ? `<div class="ex-title">Correct answer: ${String.fromCharCode(65 + a.q.answer)}. ${a.q.options[a.q.answer]}</div>` : ''}
              <div class="ex-text">${a.q.explanation}</div>
            </div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;gap:0.75rem;margin-top:1.25rem;flex-wrap:wrap">
        <button class="btn-primary" onclick="round1.renderTab('${this.currentTab}')">🔄 Practise Again</button>
        <button class="btn-secondary" onclick="app.navigate('analytics')">📊 View Analytics</button>
      </div>
    `;
  }

  renderExamIntro() {
    return `
      <div class="card" style="max-width:640px;margin:0 auto;text-align:center;padding:2.5rem">
        <div style="font-size:3rem;margin-bottom:1rem">⏱️</div>
        <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:0.75rem">60-Minute Full Mock Examination</h2>
        <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:1.5rem">This simulates the actual Zoho written test. The exam contains:</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.75rem;margin-bottom:1.5rem">
          <div style="background:var(--accent-soft);border:1px solid var(--border-accent);border-radius:var(--radius-md);padding:0.9rem">
            <div style="font-size:1.3rem;font-weight:800;color:var(--accent-light)">15</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">Verbal Questions</div>
          </div>
          <div style="background:var(--gold-soft);border:1px solid rgba(245,158,11,0.3);border-radius:var(--radius-md);padding:0.9rem">
            <div style="font-size:1.3rem;font-weight:800;color:var(--gold)">16</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">Aptitude Questions</div>
          </div>
          <div style="background:var(--teal-soft);border:1px solid rgba(6,182,212,0.3);border-radius:var(--radius-md);padding:0.9rem">
            <div style="font-size:1.3rem;font-weight:800;color:var(--teal)">16</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">Technical Questions</div>
          </div>
        </div>
        <div style="background:var(--red-soft);border:1px solid rgba(239,68,68,0.3);border-radius:var(--radius-md);padding:0.9rem;margin-bottom:1.5rem;text-align:left">
          <div style="font-size:0.8rem;font-weight:700;color:var(--red);margin-bottom:0.3rem">⚠️ Exam Rules</div>
          <ul style="font-size:0.8rem;color:var(--text-secondary);padding-left:1.1rem">
            <li>Total time: 60 minutes (auto-submitted when time runs out)</li>
            <li>Answers will NOT be shown until you submit</li>
            <li>You can skip and return to questions within the exam</li>
            <li>No hints available during the exam</li>
          </ul>
        </div>
        <button class="btn-primary btn-lg" onclick="round1.startFullExam()">🚀 Start Exam Now</button>
      </div>
    `;
  }

  startFullExam() {
    // Build combined exam from all pools
    const verbal = [...DATA.verbal].sort(() => Math.random() - 0.5).slice(0, 15);
    const aptitude = [...DATA.aptitude].sort(() => Math.random() - 0.5).slice(0, 16);
    const technical = [...DATA.technical].sort(() => Math.random() - 0.5).slice(0, 16);
    this.currentQuiz = [...verbal, ...aptitude, ...technical].sort(() => Math.random() - 0.5);
    this.currentQ = 0;
    this.score = 0;
    this.answered = new Array(this.currentQuiz.length).fill(null);
    this.selectedOption = null;
    this.timeLeft = 3600;

    document.getElementById('round1-content').innerHTML = this.renderExamUI();
    this.renderExamQuestion();
    this.startExamTimer();
  }

  renderExamUI() {
    const total = this.currentQuiz.length;
    const nums = Array.from({ length: total }, (_, i) => `
      <button class="exam-nav-btn" id="examnav-${i}" onclick="round1.goToExamQ(${i})">${i + 1}</button>
    `).join('');

    return `
      <div style="display:grid;grid-template-columns:1fr 220px;gap:1.5rem;max-width:900px">
        <div class="quiz-container" style="max-width:100%">
          <div class="quiz-header">
            <span class="quiz-topic-label">Full Mock Exam</span>
            <span class="quiz-progress-text" id="quiz-progress-text">Q 1 / ${total}</span>
            <span class="quiz-timer" id="quiz-timer">60:00</span>
          </div>
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" id="quiz-progress-fill" style="width:0%"></div></div>
          <div id="question-container"></div>
          <div class="quiz-actions" id="quiz-actions"></div>
        </div>
        <div>
          <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-md);padding:1rem;margin-bottom:0.75rem">
            <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);margin-bottom:0.6rem">QUESTION NAVIGATOR</div>
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4px">${nums}</div>
          </div>
          <button class="btn-primary" style="width:100%" onclick="round1.submitFullExam()">Submit Exam</button>
        </div>
      </div>
      <style>
        .exam-nav-btn{background:var(--bg-glass);border:1px solid var(--border);color:var(--text-muted);width:30px;height:30px;border-radius:4px;cursor:pointer;font-size:0.7rem;transition:var(--transition)}
        .exam-nav-btn.visited{background:var(--accent-soft);border-color:var(--border-accent);color:var(--accent-light)}
        .exam-nav-btn.answered{background:var(--green-soft);border-color:rgba(16,185,129,0.4);color:var(--green)}
        .exam-nav-btn.current{outline:2px solid var(--accent);outline-offset:2px}
      </style>
    `;
  }

  renderExamQuestion() {
    if (this.currentQ >= this.currentQuiz.length) return;
    const q = this.currentQuiz[this.currentQ];
    const saved = this.answered[this.currentQ];
    this.selectedOption = saved !== null ? saved : null;

    document.getElementById('quiz-progress-text').textContent = `Q ${this.currentQ + 1} / ${this.currentQuiz.length}`;
    document.getElementById('quiz-progress-fill').style.width = `${(this.currentQ / this.currentQuiz.length) * 100}%`;
    document.getElementById(`examnav-${this.currentQ}`)?.classList.add('current');

    document.getElementById('question-container').innerHTML = `
      <div class="question-card">
        <div class="question-num">Q${this.currentQ + 1} · <span class="question-difficulty diff-${q.difficulty}">${q.difficulty}</span> · ${q.category}</div>
        <div class="question-text">${q.question.replace(/\n/g, '<br>')}</div>
        <div class="options-list">
          ${q.options.map((opt, i) => `
            <button class="option-btn ${saved === i ? 'selected' : ''}" id="opt-${i}" onclick="round1.examSelectOption(${i})">
              <span class="option-label">${String.fromCharCode(65 + i)}.</span>
              ${opt}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('quiz-actions').innerHTML = `
      <button class="btn-secondary" onclick="round1.examPrev()" ${this.currentQ === 0 ? 'disabled' : ''}>← Prev</button>
      <button class="btn-primary" onclick="round1.examNext()">
        ${this.currentQ >= this.currentQuiz.length - 1 ? 'Submit →' : 'Next →'}
      </button>
    `;
  }

  examSelectOption(i) {
    this.selectedOption = i;
    this.answered[this.currentQ] = i;
    document.querySelectorAll('.option-btn').forEach((btn, j) => btn.classList.toggle('selected', j === i));
    document.getElementById(`examnav-${this.currentQ}`)?.classList.add('answered');
  }

  goToExamQ(i) {
    document.getElementById(`examnav-${this.currentQ}`)?.classList.remove('current');
    this.currentQ = i;
    this.renderExamQuestion();
  }

  examNext() {
    if (this.currentQ >= this.currentQuiz.length - 1) { this.submitFullExam(); return; }
    document.getElementById(`examnav-${this.currentQ}`)?.classList.remove('current');
    if (this.answered[this.currentQ] !== null && this.answered[this.currentQ] !== undefined) {
      document.getElementById(`examnav-${this.currentQ}`)?.classList.add('visited');
    }
    this.currentQ++;
    this.renderExamQuestion();
  }

  examPrev() {
    if (this.currentQ <= 0) return;
    document.getElementById(`examnav-${this.currentQ}`)?.classList.remove('current');
    this.currentQ--;
    this.renderExamQuestion();
  }

  startExamTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.timeLeft--;
      const min = Math.floor(this.timeLeft / 60).toString().padStart(2, '0');
      const sec = (this.timeLeft % 60).toString().padStart(2, '0');
      const el = document.getElementById('quiz-timer');
      if (el) {
        el.textContent = `${min}:${sec}`;
        el.className = 'quiz-timer' + (this.timeLeft < 300 ? ' danger' : this.timeLeft < 600 ? ' warning' : '');
      }
      if (this.timeLeft <= 0) { clearInterval(this.timer); this.submitFullExam(); }
    }, 1000);
  }

  submitFullExam() {
    clearInterval(this.timer);
    let correct = 0;
    const reviewItems = this.currentQuiz.map((q, i) => {
      const sel = this.answered[i];
      const isCorrect = sel === q.answer;
      if (isCorrect) correct++;
      return { q, selected: sel, correct: isCorrect };
    });

    const total = this.currentQuiz.length;
    const pct = Math.round((correct / total) * 100);
    analytics.recordQuizResult('Full Mock Exam', 'Full Mock Exam', correct, total, 'mixed');

    document.getElementById('round1-content').innerHTML = `
      <div class="results-card">
        <div class="results-score-ring" style="--score-pct:${pct * 3.6}deg">
          <div class="results-score-inner">
            <span class="results-score-num">${correct}</span>
            <span class="results-score-den">/ ${total}</span>
          </div>
        </div>
        <h2 class="results-title">${pct >= 70 ? '🏆 Excellent Performance!' : pct >= 50 ? '👍 Good Effort!' : '📚 Keep Practising!'}</h2>
        <p class="results-subtitle">Full Mock Exam · ${pct}% · ${total - correct} mistakes</p>
        <div class="results-breakdown">
          <div class="rb-item"><span class="rb-value text-green">${correct}</span><span class="rb-label">Correct</span></div>
          <div class="rb-item"><span class="rb-value text-red">${total - correct}</span><span class="rb-label">Wrong/Skipped</span></div>
          <div class="rb-item"><span class="rb-value text-teal">${pct}%</span><span class="rb-label">Score</span></div>
        </div>
      </div>
      <div class="card mt-2">
        <h2 class="card-title">📋 Full Answer Key</h2>
        ${reviewItems.map((item, i) => `
          <div class="question-card" style="margin-bottom:0.75rem;padding:1.1rem">
            <div class="question-num">Q${i + 1} · ${item.q.category} · <span class="${item.correct ? 'text-green' : 'text-red'}">${item.correct ? '✅' : '❌'}</span>${item.selected === null || item.selected === undefined ? ' <span style="color:var(--text-muted);font-size:0.75rem">(Not answered)</span>' : ''}</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);margin:0.4rem 0">${item.q.question.substring(0, 120)}${item.q.question.length > 120 ? '…' : ''}</div>
            ${!item.correct ? `<div style="font-size:0.8rem;color:var(--red)">Your answer: ${item.selected !== null && item.selected !== undefined ? item.q.options[item.selected] : 'Not answered'}</div>` : ''}
            <div style="font-size:0.8rem;color:var(--green)">✓ ${item.q.options[item.q.answer]}</div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;gap:0.75rem;margin-top:1.25rem">
        <button class="btn-primary" onclick="round1.showTab('exam')">🔄 Retake Exam</button>
        <button class="btn-secondary" onclick="app.navigate('analytics')">📊 Analytics</button>
      </div>
    `;
  }
}

// ══════════════════════════════════════════════════════
// ROUND 3 – Technical Interview Controller
// ══════════════════════════════════════════════════════
class Round3 {
  showTab(tab) {
    ['technical','customer','personal'].forEach(t => {
      document.getElementById(`rtab3-${t}`)?.classList.toggle('active', t === tab);
    });
    this.renderTab(tab);
  }

  renderTab(tab) {
    switch (tab) {
      case 'technical': this.renderTechnical(); break;
      case 'customer': this.renderCustomer(); break;
      case 'personal': this.renderPersonal(); break;
    }
  }

  renderTechnical() {
    document.getElementById('round3-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">💻 Technical Knowledge Practice</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Practice common technical interview questions. The interviewer will ask one question at a time and evaluate your answer.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.75rem">
          ${[
            { icon:'🌐', label:'Networking & DNS', type:'technical', filter:'Networking' },
            { icon:'🔒', label:'HTTP & HTTPS', type:'technical', filter:'HTTP/HTTPS' },
            { icon:'🖥️', label:'Operating Systems', type:'technical', filter:'Operating Systems' },
            { icon:'🐍', label:'Python Basics', type:'technical', filter:'Python' },
            { icon:'🌐', label:'HTML Basics', type:'technical', filter:'HTML' },
            { icon:'🗄️', label:'SQL & Databases', type:'technical', filter:'Database' },
            { icon:'🛡️', label:'Cybersecurity', type:'technical', filter:'Cybersecurity' },
            { icon:'🎯', label:'Full Technical Interview', type:'technical_interview', filter:'all' }
          ].map(btn => `
            <div class="topic-btn" onclick="round3.startSession('${btn.type}', '${btn.filter}')">
              <div class="topic-btn-icon">${btn.icon}</div>
              <div class="topic-btn-name">${btn.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
      ${this.renderTroubleshootingSteps()}
    `;
  }

  renderTroubleshootingSteps() {
    return `
      <div class="card">
        <h2 class="card-title">🔧 Structured Troubleshooting Process</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1rem">Always follow this structured approach when answering troubleshooting questions in your interview.</p>
        ${[
          { n:1, step:'Listen Carefully', desc:'Understand the customer\'s issue fully before doing anything. Repeat back to confirm.' },
          { n:2, step:'Ask Clarifying Questions', desc:'What error message? When did it start? What changed recently? Browser/OS?' },
          { n:3, step:'Identify the Problem', desc:'Narrow down: Is it connectivity? Credentials? Application? Configuration?' },
          { n:4, step:'Investigate/Reproduce', desc:'Try to replicate the issue on your end if possible.' },
          { n:5, step:'Suggest Safe Steps', desc:'Start from simplest fix: restart, clear cache, check settings — before complex steps.' },
          { n:6, step:'Verify Resolution', desc:'Ask the customer to confirm the issue is resolved before closing.' },
          { n:7, step:'Document & Escalate', desc:'If unresolved, document everything accurately and escalate with full details.' },
          { n:8, step:'Follow Up', desc:'Check back with the customer after resolution to ensure satisfaction.' }
        ].map(s => `
          <div class="step-card">
            <div class="step-num">${s.n}</div>
            <div>
              <div style="font-size:0.875rem;font-weight:600;color:var(--text-primary)">${s.step}</div>
              <div style="font-size:0.8rem;color:var(--text-muted)">${s.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderCustomer() {
    document.getElementById('round3-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">📞 Customer Support Scenario Practice</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Select a realistic customer scenario and practise your support response. These simulate real Zoho customer interactions.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:0.75rem">
          ${DATA.customerScenarios.map(s => `
            <div class="gd-topic-card" onclick="round3.startCustomerScenario('${s.id}')">
              <div class="gd-topic-category">${'😤'.repeat(s.angryLevel)} Difficulty ${s.angryLevel}/5</div>
              <div class="gd-topic-title">${s.title}</div>
              <div style="font-size:0.75rem;color:var(--text-muted);margin-top:0.4rem">${s.situation.substring(0, 80)}…</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <h2 class="card-title">💬 Professional Support Phrases</h2>
        ${DATA.professionalPhrases.slice(0, 5).map(p => `
          <div class="phrase-card">
            <div class="phrase-label">${p.context}</div>
            <div class="phrase-text">"${p.phrase}"</div>
            <div class="phrase-use">${p.use}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderPersonal() {
    document.getElementById('round3-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">🙋 Personal Interview Questions</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Practise answering personal interview questions. I will evaluate your response and suggest improvements.</p>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.5rem">
          <button class="btn-primary" onclick="round3.startPersonalInterview()">🎯 Start Full Personal Interview</button>
          <button class="btn-teal" onclick="round3.startSinglePersonal()">🎲 Random Question Practice</button>
        </div>
        <div style="display:grid;gap:0.5rem">
          ${DATA.personalInterview.map(q => `
            <div class="study-topic-card" onclick="round3.practiseSingleQ('${q.id}')">
              <div class="stc-icon">🙋</div>
              <div>
                <div class="stc-name">${q.question}</div>
                <div class="stc-count">Click to practise this question</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  startSession(type, filter) {
    let questions;
    if (type === 'technical_interview') {
      questions = DATA.technicalInterview;
    } else {
      questions = DATA.technicalInterview.filter(q =>
        filter === 'all' || q.category === filter || q.category.includes(filter)
      );
      if (!questions.length) questions = DATA.technicalInterview;
    }
    interviewEngine.startSession('technical', questions);
  }

  startCustomerScenario(scenarioId) {
    const scenario = DATA.customerScenarios.find(s => s.id === scenarioId);
    if (!scenario) return;
    const questions = [
      { question: scenario.situation, keyPoints: scenario.expectedProcess, modelAnswer: `I would: ${scenario.expectedProcess.join(', then ')}.` }
    ];
    interviewEngine.startSession('customer', questions);
  }

  startPersonalInterview() {
    interviewEngine.startSession('personal', DATA.personalInterview);
  }

  startSinglePersonal() {
    const q = DATA.personalInterview[Math.floor(Math.random() * DATA.personalInterview.length)];
    interviewEngine.startSession('personal', [q]);
  }

  practiseSingleQ(qId) {
    const q = DATA.personalInterview.find(p => p.id === qId);
    if (q) interviewEngine.startSession('personal', [q]);
  }
}

// ══════════════════════════════════════════════════════
// ROUND 4 – HR Interview Controller
// ══════════════════════════════════════════════════════
class Round4 {
  render() {
    const user = (window.authManager && authManager.currentUser) || DATA.candidate;
    const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const role = user.targetRole || 'Technical Support Engineer';
    const company = user.targetCompany || 'Zoho Corporation';

    document.getElementById('round4-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">👔 HR Interview Practice</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Practise professional personality, attitude, and workplace scenario questions for your target <strong>${role}</strong> role at <strong>${company}</strong>.</p>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.5rem">
          <button class="btn-primary" onclick="round4.startFullHR()">🎯 Start Full HR Interview</button>
          <button class="btn-teal" onclick="round4.startStress()">🔥 Stress Interview Mode</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:0.65rem">
          ${DATA.hrInterview.map(q => `
            <div class="study-topic-card" onclick="round4.practiseSingle('${q.id}')">
              <div class="stc-icon">👔</div>
              <div>
                <div class="stc-name" style="font-size:0.82rem">${q.question}</div>
                <div class="stc-count">Click to practise</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">💡 HR Interview Strategy for ${name}</h2>
        ${[
          { q: 'Why Zoho?', tip: 'Mention Zoho\'s product range (CRM, Mail, Books), Indian tech leadership, fresher-friendly culture, and growth opportunities. Research zoho.com before the interview.' },
          { q: 'Salary Expectations', tip: 'Research market rates (₹3–5 LPA for TSE freshers). Give a reasonable range. Say you are open to discussion based on the role and benefits.' },
          { q: 'Strength & Weakness', tip: 'For strengths: give a specific example. For weakness: pick something real, then immediately explain what you are doing to improve it.' },
          { q: 'Shift Flexibility', tip: 'Zoho supports global customers. Be positive. Say you understand the requirement and are willing to adapt your schedule.' },
          { q: 'Why Support (not Dev)?', tip: 'You enjoy solving problems and helping people. Your AI/ML background gives you a technical edge while your communication skills make you customer-facing ready.' }
        ].map(item => `
          <div class="phrase-card">
            <div class="phrase-label">${item.q}</div>
            <div class="phrase-use">${item.tip}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  startFullHR() {
    interviewEngine.startSession('hr', DATA.hrInterview);
  }

  startStress() {
    const stressQs = [
      { question: 'You have been a student all your life. Why should we trust you to handle real customer problems from day one?', keyPoints: ['willingness to learn', 'projects', 'certifications', 'training'] },
      { question: 'We have many candidates with more experience. What makes you the right choice?', keyPoints: ['unique skills', 'ai ml background', 'certifications', 'fresh perspective', 'passion'] },
      { question: 'If you do not get this job at Zoho, what will you do next?', keyPoints: ['positive', 'keep learning', 'other opportunities', 'not desperate'] },
      { question: 'An angry customer blames you personally for a product bug that you did not cause. How do you handle that?', keyPoints: ['empathy', 'apologise', 'do not blame others', 'take ownership', 'escalate'] },
      ...DATA.hrInterview
    ];
    interviewEngine.startSession('hr', stressQs);
  }

  practiseSingle(qId) {
    const q = DATA.hrInterview.find(h => h.id === qId);
    if (q) interviewEngine.startSession('hr', [q]);
  }
}

// ══════════════════════════════════════════════════════
// ENGLISH TRAINER
// ══════════════════════════════════════════════════════
class EnglishTrainer {
  showTab(tab) {
    ['daily','grammar','speaking','customer'].forEach(t => {
      document.getElementById(`etab-${t}`)?.classList.toggle('active', t === tab);
    });
    this.renderTab(tab);
  }

  renderTab(tab) {
    switch (tab) {
      case 'daily': this.renderDaily(); break;
      case 'grammar': this.renderGrammar(); break;
      case 'speaking': this.renderSpeaking(); break;
      case 'customer': this.renderCustomer(); break;
    }
  }

  renderDaily() {
    const dayIndex = new Date().getDay() % DATA.englishWords.length;
    const wordSet = DATA.englishWords[dayIndex] || DATA.englishWords[0];
    const phrases = DATA.professionalPhrases.slice(0, 2);

    document.getElementById('english-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">📆 Today's 5 Power Words</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Learn these words, understand them and use them in your interview answers today.</p>
        <div class="daily-words-grid">
          ${wordSet.map(w => `
            <div class="word-card-full">
              <div class="wcf-word">${w.word}</div>
              <div class="wcf-pos">${w.pos}</div>
              <div class="wcf-pronun">🔊 ${w.pronunciation}</div>
              <div class="wcf-def">${w.meaning}</div>
              <div class="wcf-tamil">🇮🇳 ${w.tamil}</div>
              <div class="wcf-example">"${w.example}"</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card mb-2">
        <h2 class="card-title">💬 Today's 2 Professional Phrases</h2>
        ${phrases.map(p => `
          <div class="phrase-card">
            <div class="phrase-label">${p.context}</div>
            <div class="phrase-text">"${p.phrase}"</div>
            <div class="phrase-use">${p.use}</div>
          </div>
        `).join('')}
      </div>

      <div class="card">
        <h2 class="card-title">✍️ Today's Speaking Exercise</h2>
        <div class="speaking-exercise">
          <div class="se-title">Exercise: Introduce Yourself Using Today's Words</div>
          <div class="se-prompt">Write 4–5 sentences introducing yourself for the Zoho interview. Try to use at least 2 of today's vocabulary words naturally.</div>
          <textarea class="se-textarea" id="speaking-ex-input" placeholder="Good morning! My name is Kelwin Mariyaraj S. I am a diligent Computer Science graduate…"></textarea>
          <div style="display:flex;gap:0.75rem">
            <button class="btn-primary" onclick="englishTrainer.evaluateSpeaking()">📊 Evaluate My Answer</button>
            <button class="btn-secondary" onclick="document.getElementById('speaking-ex-input').value=''">Clear</button>
          </div>
          <div id="speaking-feedback" style="margin-top:1rem"></div>
        </div>
      </div>
    `;
  }

  renderGrammar() {
    const questions = DATA.verbal.filter(q => ['Sentence Correction', 'Error Identification', 'Tenses', 'Active/Passive Voice', 'Direct/Indirect Speech'].includes(q.category));
    document.getElementById('english-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">📐 Grammar Quick Reference</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0.75rem;margin-bottom:1.25rem">
          ${[
            { title:'Tense Quick Guide', content:'<b>Simple Present:</b> I work. &nbsp;|&nbsp; <b>Present Continuous:</b> I am working. &nbsp;|&nbsp; <b>Present Perfect:</b> I have worked. &nbsp;|&nbsp; <b>Past Simple:</b> I worked. &nbsp;|&nbsp; <b>Future Simple:</b> I will work. &nbsp;|&nbsp; <b>Future Perfect:</b> I will have worked.' },
            { title:'Common Error Patterns', content:'❌ "He don\'t know" → ✅ "He doesn\'t know"<br>❌ "She is knowing" → ✅ "She knows"<br>❌ "I am agree" → ✅ "I agree"<br>❌ "We were discussing about" → ✅ "We were discussing"<br>❌ "More better" → ✅ "Better"' },
            { title:'Articles – Quick Rule', content:'<b>a</b> → before consonant sounds: a book, a university (you-niversity)<br><b>an</b> → before vowel sounds: an apple, an hour (silent h), an MNC<br><b>the</b> → specific/known nouns: the Zoho office, the CEO' }
          ].map(c => `
            <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:1rem">
              <div style="font-size:0.85rem;font-weight:700;color:var(--accent-light);margin-bottom:0.6rem">${c.title}</div>
              <div style="font-size:0.8rem;color:var(--text-secondary);line-height:1.8">${c.content}</div>
            </div>
          `).join('')}
        </div>
        <button class="btn-primary" onclick="round1.startQuiz('verbal', 'All')">🎯 Take Grammar Quiz</button>
      </div>
    `;
  }

  renderSpeaking() {
    document.getElementById('english-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">🎤 Speaking Practice Exercises</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Type your spoken response or use the microphone. I will evaluate your grammar, vocabulary, fluency and relevance.</p>
        ${[
          { title:'Tell Me About Yourself', prompt:'Introduce yourself as you would at the start of a Zoho interview. Cover: name, degree, projects, certifications, strengths, and why you are interested in this role.' },
          { title:'Describe Your Project', prompt:'Explain your Healthcare Prediction Model project. Cover: what it does, the technologies you used, your role, the challenges you faced, and what you learned.' },
          { title:'Why Technical Support?', prompt:'Explain why you want to work in technical support rather than software development, and why Zoho specifically.' }
        ].map((ex, i) => `
          <div class="speaking-exercise">
            <div class="se-title">Exercise ${i + 1}: ${ex.title}</div>
            <div class="se-prompt">${ex.prompt}</div>
            <textarea class="se-textarea" id="speak-ex-${i}" placeholder="Start typing your answer…" rows="4"></textarea>
            <div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap">
              <button class="btn-primary btn-sm" onclick="englishTrainer.evaluateSpeakingEx(${i})">📊 Evaluate</button>
              ${voiceEngine.isSupported() ? `<button class="btn-teal btn-sm" onclick="englishTrainer.startVoiceForEx(${i})">🎙️ Record Voice</button>` : ''}
            </div>
            <div id="speak-feedback-${i}" style="margin-top:0.75rem"></div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderCustomer() {
    document.getElementById('english-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">📞 Customer Support English Phrases</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Master these professional phrases for customer interactions. These are used daily in real support roles.</p>
        ${DATA.professionalPhrases.map(p => `
          <div class="phrase-card">
            <div class="phrase-label">📌 ${p.context}</div>
            <div class="phrase-text">"${p.phrase}"</div>
            <div class="phrase-use">When to use: ${p.use}</div>
          </div>
        `).join('')}
      </div>
      <div class="card">
        <h2 class="card-title">🎭 Customer Call Simulation</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1rem">Start a live customer support call simulation with an AI customer.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:0.75rem">
          ${DATA.customerScenarios.map(s => `
            <div class="topic-btn" onclick="interviewEngine.startSession('customer', [{question: \`${s.situation.replace(/`/g, "'")}\`, keyPoints: ${JSON.stringify(s.expectedProcess)}}])">
              <div class="topic-btn-icon">${'😤'.repeat(Math.min(s.angryLevel, 3))}</div>
              <div class="topic-btn-name">${s.title}</div>
              <div class="topic-btn-count">Difficulty ${s.angryLevel}/5</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  evaluateSpeaking() {
    const text = document.getElementById('speaking-ex-input')?.value?.trim();
    if (!text) { app.showToast('Please write your answer first.', 'info'); return; }
    const result = voiceEngine.evaluateTranscript(text);
    this.showEvalFeedback('speaking-feedback', text, result);
  }

  evaluateSpeakingEx(i) {
    const text = document.getElementById(`speak-ex-${i}`)?.value?.trim();
    if (!text) { app.showToast('Please write your answer first.', 'info'); return; }
    const result = voiceEngine.evaluateTranscript(text);
    this.showEvalFeedback(`speak-feedback-${i}`, text, result);
  }

  showEvalFeedback(containerId, text, result) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = `
      <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:1rem">
        <div style="font-size:0.9rem;font-weight:700;margin-bottom:0.75rem">📊 Answer Evaluation</div>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:0.75rem">
          <div class="rb-item"><span class="rb-value text-teal">${result.wordCount}</span><span class="rb-label">Words</span></div>
          <div class="rb-item"><span class="rb-value text-accent">${result.fluencyScore}%</span><span class="rb-label">Fluency</span></div>
          <div class="rb-item"><span class="rb-value text-green">${result.overall}%</span><span class="rb-label">Overall</span></div>
        </div>
        ${result.fillerCount > 0 ? `<div style="font-size:0.8rem;color:var(--gold);margin-bottom:0.4rem">⚠️ Filler words detected: ${result.fillerWords.join(', ')}</div>` : '<div style="font-size:0.8rem;color:var(--green);margin-bottom:0.4rem">✅ No filler words detected!</div>'}
        ${result.repeatedWords.length ? `<div style="font-size:0.8rem;color:var(--orange);margin-bottom:0.4rem">🔁 Repeated words: ${result.repeatedWords.join(', ')}</div>` : ''}
        <div style="font-size:0.75rem;color:var(--text-muted);font-style:italic;margin-top:0.5rem">${result.note}</div>
      </div>
    `;
  }

  startVoiceForEx(i) {
    voiceEngine.onTranscript = (transcript, isFinal) => {
      const el = document.getElementById(`speak-ex-${i}`);
      if (el) el.value = transcript;
    };
    voiceEngine.startListening();
    app.showToast('Listening… Speak your answer, then click Evaluate.', 'info');
  }
}

// ══════════════════════════════════════════════════════
// MOCK INTERVIEW ENGINE
// ══════════════════════════════════════════════════════
class MockEngine {
  render() {
    document.getElementById('mock-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">🎭 Select Your Mock Interview Type</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.5rem">Choose the type of mock interview or test you want to practise. Each simulates the real Zoho interview environment.</p>
        <div class="mock-selector">
          ${[
            { icon:'⚡', title:'Quick Mock Interview', desc:'5 questions across all categories', duration:'~15 min', action: 'mock.quick' },
            { icon:'🎯', title:'Full Technical Interview', desc:'Complete Round 3 simulation', duration:'~30 min', action: 'mock.technical' },
            { icon:'👔', title:'Full HR Interview', desc:'Complete Round 4 simulation', duration:'~20 min', action: 'mock.hr' },
            { icon:'🗣️', title:'Group Discussion', desc:'Real-time GD with 4 AI participants', duration:'10 min', action: 'mock.gd' },
            { icon:'📞', title:'Customer Support Call', desc:'Handle a difficult customer scenario', duration:'~10 min', action: 'mock.customer' },
            { icon:'🔥', title:'Stress Interview', desc:'Challenging pressure questions', duration:'~15 min', action: 'mock.stress' },
            { icon:'📝', title:'Full Mock Written Test', desc:'60-min simulated written exam', duration:'60 min', action: 'mock.exam' },
            { icon:'🏆', title:'Complete Mock Day', desc:'All 4 rounds back-to-back', duration:'~2 hrs', action: 'mock.full' }
          ].map(card => `
            <div class="mock-card" onclick="mockEngine.startMock('${card.action}')">
              <div class="mock-icon">${card.icon}</div>
              <div class="mock-title">${card.title}</div>
              <div class="mock-desc">${card.desc}</div>
              <span class="mock-duration">⏱️ ${card.duration}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  startMock(type) {
    switch (type) {
      case 'mock.quick':
        const mixed = [
          ...DATA.technicalInterview.slice(0, 2),
          ...DATA.personalInterview.slice(0, 2),
          ...DATA.hrInterview.slice(0, 1)
        ];
        interviewEngine.startSession('mock', mixed);
        break;
      case 'mock.technical':
        const userTech = (window.authManager && authManager.currentUser) || DATA.candidate;
        let techPool = [...DATA.technicalInterview];
        if (userTech && userTech.parsedCompetencies) {
          const comp = userTech.parsedCompetencies;
          techPool.sort((a, b) => {
            let aScore = 0;
            let bScore = 0;
            if (comp.isNetworking && (a.category.includes('Networking') || a.category.includes('HTTP'))) aScore += 3;
            if (comp.isNetworking && (b.category.includes('Networking') || b.category.includes('HTTP'))) bScore += 3;
            if (comp.isSupport && (a.category.includes('Troubleshooting') || a.category.includes('Scenario'))) aScore += 3;
            if (comp.isSupport && (b.category.includes('Troubleshooting') || b.category.includes('Scenario'))) bScore += 3;
            if (comp.isDatabase && a.category.includes('Database')) aScore += 2;
            if (comp.isDatabase && b.category.includes('Database')) bScore += 2;
            if (comp.isDevelopment && a.category.includes('Python')) aScore += 2;
            if (comp.isDevelopment && b.category.includes('Python')) bScore += 2;
            return bScore - aScore;
          });
        }
        interviewEngine.startSession('technical', techPool);
        break;
      case 'mock.hr':
        interviewEngine.startSession('hr', DATA.hrInterview);
        break;
      case 'mock.gd':
        app.navigate('round2');
        break;
      case 'mock.customer':
        const scenario = DATA.customerScenarios[Math.floor(Math.random() * DATA.customerScenarios.length)];
        interviewEngine.startSession('customer', [{ question: scenario.situation, keyPoints: scenario.expectedProcess, modelAnswer: `Structured response: ${scenario.expectedProcess.join(' → ')}` }]);
        break;
      case 'mock.stress':
        round4.startStress();
        break;
      case 'mock.exam':
        app.navigate('round1');
        setTimeout(() => round1.showTab('exam'), 200);
        break;
      case 'mock.full':
        app.showToast('Starting with Technical Interview. HR and GD will follow automatically.', 'info');
        interviewEngine.startSession('technical', [...DATA.technicalInterview, ...DATA.personalInterview.slice(0, 3)]);
        break;
    }
  }
}

// ══════════════════════════════════════════════════════
// STUDY MATERIAL
// ══════════════════════════════════════════════════════
class StudyMaterial {
  render(topicId = null) {
    if (topicId) {
      this.renderTopic(topicId);
    } else {
      this.renderTopicList();
    }
  }

  renderTopicList() {
    document.getElementById('study-content').innerHTML = `
      <div class="card mb-2">
        <h2 class="card-title">📚 Study Topics</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">Select any topic to view comprehensive study notes with examples, interview questions and practice questions.</p>
        <div class="study-topics-grid">
          ${DATA.studyTopics.map(t => `
            <div class="study-topic-card" onclick="studyMaterial.renderTopic('${t.id}')">
              <div class="stc-icon">${t.icon}</div>
              <div>
                <div class="stc-name">${t.name}</div>
                <div class="stc-count">${t.questionCount} interview questions</div>
              </div>
            </div>
          `).join('')}
          ${[
            { icon:'💻', name:'Operating Systems', desc:'RAM, ROM, Processes, Scheduling', key:'os' },
            { icon:'🗄️', name:'SQL Basics', desc:'SELECT, WHERE, JOIN, GROUP BY', key:'sql' },
            { icon:'🌐', name:'HTML Fundamentals', desc:'Tags, Forms, Semantic HTML', key:'html_study' },
            { icon:'🛡️', name:'Cybersecurity Basics', desc:'Phishing, Firewalls, Encryption', key:'cyber' },
            { icon:'🤝', name:'Customer Service Excellence', desc:'De-escalation, Empathy, Active Listening', key:'cse' }
          ].map(t => `
            <div class="study-topic-card" onclick="studyMaterial.renderBuiltIn('${t.key}')">
              <div class="stc-icon">${t.icon}</div>
              <div>
                <div class="stc-name">${t.name}</div>
                <div class="stc-count">${t.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderTopic(topicId) {
    const topic = DATA.studyTopics.find(t => t.id === topicId);
    if (!topic) return this.renderTopicList();

    document.getElementById('study-content').innerHTML = `
      <button class="btn-secondary btn-sm mb-2" onclick="studyMaterial.renderTopicList()">← Back to Topics</button>
      <div class="study-material-view">
        <h2>${topic.icon} ${topic.name}</h2>
        <div class="study-definition">
          <h4>Definition</h4>
          <p>${topic.definition}</p>
        </div>
        <div class="study-section">
          <h3>📖 Explanation</h3>
          <p>${topic.explanation}</p>
        </div>
        ${topic.steps ? `
          <div class="study-section">
            <h3>🔄 Step-by-Step Process</h3>
            ${topic.steps.map((s, i) => `<div class="step-card"><div class="step-num">${i + 1}</div><div class="step-text">${s}</div></div>`).join('')}
          </div>
        ` : ''}
        <div class="study-section">
          <h3>🌍 Real-World Example</h3>
          <p>${topic.realWorldExample}</p>
        </div>
        <div class="study-section">
          <h3>⚡ Key Points to Remember</h3>
          <ul>${topic.importantPoints.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="study-section">
          <h3>🎯 Common Interview Questions</h3>
          ${topic.interviewQs.map((q, i) => `
            <div style="display:flex;gap:0.65rem;align-items:flex-start;padding:0.6rem 0;border-bottom:1px solid var(--border)">
              <span style="font-size:0.75rem;font-weight:700;color:var(--accent-light);min-width:20px">${i + 1}.</span>
              <span style="font-size:0.875rem;color:var(--text-secondary)">${q}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  renderBuiltIn(key) {
    const content = {
      os: {
        title: '🖥️ Operating Systems',
        sections: [
          { h: 'What is an Operating System?', p: 'An OS is system software that manages computer hardware and software resources. Examples: Windows 11, macOS Ventura, Ubuntu Linux, Android.' },
          { h: 'RAM vs ROM', p: '<b>RAM (Random Access Memory):</b> Temporary, volatile memory. Stores currently running programs. Lost when powered off. Example: 8GB RAM in your laptop.<br><br><b>ROM (Read-Only Memory):</b> Permanent, non-volatile memory. Stores firmware like BIOS/UEFI. Cannot be modified in normal operation.' },
          { h: 'Key Processes Concepts', p: '<b>Process:</b> A running instance of a program.<br><b>Thread:</b> The smallest unit of execution within a process.<br><b>Multitasking:</b> Running multiple processes simultaneously.<br><b>Context Switching:</b> CPU switching between processes.' },
          { h: 'Common Interview Questions', p: '1. What is the difference between RAM and ROM?<br>2. What is an operating system?<br>3. How would you explain a process to a non-technical user?<br>4. What is virtual memory?' }
        ]
      },
      sql: {
        title: '🗄️ SQL Fundamentals',
        sections: [
          { h: 'What is SQL?', p: 'SQL (Structured Query Language) is used to manage and query relational databases. Every web application, including Zoho\'s products, uses databases in the background.' },
          { h: 'Key Commands', p: '<span class="code-inline">SELECT * FROM table;</span> — Retrieve all data<br><span class="code-inline">SELECT name FROM employees WHERE dept = \'Support\';</span> — Filter data<br><span class="code-inline">INSERT INTO table VALUES (...);</span> — Add data<br><span class="code-inline">UPDATE table SET col = val WHERE condition;</span> — Modify data<br><span class="code-inline">DELETE FROM table WHERE condition;</span> — Remove data' },
          { h: 'Important Concepts', p: '<b>Primary Key:</b> Unique identifier for each row (e.g., employee_id)<br><b>Foreign Key:</b> References the primary key of another table<br><b>JOIN:</b> Combine rows from two or more tables<br><b>INDEX:</b> Speeds up database searches' },
          { h: 'Interview Questions', p: '1. What does SELECT * FROM employees; do?<br>2. What is the difference between WHERE and HAVING?<br>3. What is a primary key?<br>4. How would you find all customers from Chennai?' }
        ]
      },
      html_study: {
        title: '🌐 HTML Fundamentals',
        sections: [
          { h: 'What is HTML?', p: 'HTML (HyperText Markup Language) defines the structure of web pages. Kelwin has used HTML in his personal portfolio project.' },
          { h: 'Key Tags', p: '<span class="code-inline">&lt;html&gt;</span> Root element &nbsp;|&nbsp; <span class="code-inline">&lt;head&gt;</span> Metadata &nbsp;|&nbsp; <span class="code-inline">&lt;body&gt;</span> Visible content<br><span class="code-inline">&lt;h1&gt;–&lt;h6&gt;</span> Headings &nbsp;|&nbsp; <span class="code-inline">&lt;p&gt;</span> Paragraph &nbsp;|&nbsp; <span class="code-inline">&lt;a href&gt;</span> Hyperlink<br><span class="code-inline">&lt;img src&gt;</span> Image &nbsp;|&nbsp; <span class="code-inline">&lt;div&gt;</span> Container &nbsp;|&nbsp; <span class="code-inline">&lt;form&gt;</span> User input<br><span class="code-inline">&lt;table&gt;</span> Table &nbsp;|&nbsp; <span class="code-inline">&lt;ul&gt;/&lt;ol&gt;</span> Lists' },
          { h: 'HTML vs CSS vs JavaScript', p: '<b>HTML:</b> Structure (what is on the page)<br><b>CSS:</b> Styling (how it looks)<br><b>JavaScript:</b> Behaviour (what it does)' }
        ]
      },
      cyber: {
        title: '🛡️ Cybersecurity Basics',
        sections: [
          { h: 'Key Threats', p: '<b>Phishing:</b> Fake emails/websites to steal credentials<br><b>Malware:</b> Malicious software (viruses, ransomware, spyware)<br><b>Social Engineering:</b> Manipulating people to reveal sensitive info<br><b>Brute Force:</b> Trying many passwords until one works' },
          { h: 'Protection Measures', p: '<b>Firewall:</b> Monitors and controls network traffic<br><b>SSL/TLS:</b> Encrypts data in transit (makes HTTPS)<br><b>2FA:</b> Two-factor authentication adds a second verification step<br><b>Encryption:</b> Scrambles data so only authorised parties can read it' },
          { h: 'Support Context', p: 'As a TSE, you may encounter customers who have been phished, whose accounts are locked, or who are experiencing suspicious activity. You need to: verify identity carefully, guide them to secure their account, escalate potential security incidents.' }
        ]
      },
      cse: {
        title: '🤝 Customer Service Excellence',
        sections: [
          { h: 'The 3 A\'s of Customer Service', p: '<b>Acknowledge:</b> Recognise the customer\'s issue and feelings<br><b>Apologise:</b> Sincerely apologise for the inconvenience<br><b>Act:</b> Take concrete steps to resolve the problem' },
          { h: 'Handling Angry Customers', p: '1. Stay calm — do not match their energy<br>2. Let them speak — do not interrupt<br>3. Empathise: "I understand how frustrating this must be"<br>4. Apologise sincerely<br>5. Focus on solution, not excuses<br>6. Involve a senior if needed<br>7. Follow up after resolution' },
          { h: 'Key Customer Service Principles', p: '<b>Active Listening:</b> Give full attention, do not multitask<br><b>Empathy:</b> Understand the customer\'s perspective and emotions<br><b>Ownership:</b> Take responsibility even if the issue was not caused by you<br><b>Follow-Through:</b> Do what you promise, when you promise it' }
        ]
      }
    };

    const topic = content[key];
    if (!topic) return this.renderTopicList();

    document.getElementById('study-content').innerHTML = `
      <button class="btn-secondary btn-sm mb-2" onclick="studyMaterial.renderTopicList()">← Back to Topics</button>
      <div class="study-material-view">
        <h2>${topic.title}</h2>
        ${topic.sections.map(s => `
          <div class="study-section">
            <h3>${s.h}</h3>
            <p>${s.p}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// ══════════════════════════════════════════════════════
// BOOTSTRAP – Instantiate all modules
// ══════════════════════════════════════════════════════
const round1 = new Round1();
const round3 = new Round3();
const round4 = new Round4();
const englishTrainer = new EnglishTrainer();
const mockEngine = new MockEngine();
const studyMaterial = new StudyMaterial();
const app = new App();
