// ═══════════════════════════════════════════════════════
// ANALYTICS.JS – Performance Tracking & Scoring
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// Per-User Analytics Isolation & Multi-Skill Radar Chart
// ═══════════════════════════════════════════════════════

class Analytics {
  constructor(userId = null) {
    this.userId = userId || this.resolveActiveUserId();
    this.storageKey = 'apex_analytics_' + this.userId;
    this.data = this.load();
  }

  resolveActiveUserId() {
    try {
      return localStorage.getItem('apex_active_user_id') || 'default_user';
    } catch {
      return 'default_user';
    }
  }

  switchUser(userId) {
    this.userId = userId || 'default_user';
    this.storageKey = 'apex_analytics_' + this.userId;
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : this.defaultData();
    } catch {
      return this.defaultData();
    }
  }

  defaultData() {
    return {
      sessions: [],
      quizHistory: [],
      interviewHistory: [],
      gdHistory: [],
      assessmentCompleted: false,
      assessmentResults: null,
      overallScores: {
        technical: 0,
        verbal: 0,
        aptitude: 0,
        communication: 0,
        problemSolving: 0,
        customerHandling: 0,
        confidence: 0,
        overall: 0
      },
      weakAreas: [],
      strongAreas: [],
      sessionsCompleted: 0,
      quizzesCompleted: 0,
      interviewsCompleted: 0,
      totalQuestionsAttempted: 0,
      totalQuestionsCorrect: 0,
      streakDays: 0,
      lastActiveDate: null,
      todayCompletedTasks: []
    };
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Failed to save analytics:', e);
    }
  }

  recordQuizResult(topic, category, score, total, difficulty) {
    const result = {
      timestamp: new Date().toISOString(),
      topic, category, score, total, difficulty,
      percentage: Math.round((score / total) * 100)
    };
    this.data.quizHistory.push(result);
    this.data.quizzesCompleted++;
    this.data.totalQuestionsAttempted += total;
    this.data.totalQuestionsCorrect += score;

    // Update category score (rolling average)
    const catKey = this.mapCategoryToKey(category);
    if (catKey) {
      const existing = this.data.overallScores[catKey] || 0;
      this.data.overallScores[catKey] = Math.round((existing + result.percentage) / 2);
    }

    this.updateOverall();
    this.identifyWeakAreas();
    this.updateStreak();
    this.save();
    return result;
  }

  recordInterviewResult(type, scores, feedback) {
    const result = {
      timestamp: new Date().toISOString(),
      type, scores, feedback,
      overall: Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length)
    };
    this.data.interviewHistory.push(result);
    this.data.interviewsCompleted++;

    // Update relevant scores
    if (scores.communication) {
      const existing = this.data.overallScores.communication || 0;
      this.data.overallScores.communication = Math.round((existing + scores.communication) / 2);
    }
    if (scores.technical) {
      const existing = this.data.overallScores.technical || 0;
      this.data.overallScores.technical = Math.round((existing + scores.technical) / 2);
    }

    this.updateOverall();
    this.save();
    return result;
  }

  recordGDResult(topic, scores) {
    const result = {
      timestamp: new Date().toISOString(),
      topic, scores,
      overall: Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length)
    };
    this.data.gdHistory.push(result);
    this.updateOverall();
    this.save();
    return result;
  }

  setAssessmentCompleted(results) {
    this.data.assessmentCompleted = true;
    this.data.assessmentResults = results;

    // Apply initial scores from assessment
    if (results.englishLevel) {
      const englishScore = { beginner: 30, intermediate: 55, advanced: 75 }[results.englishLevel] || 40;
      this.data.overallScores.communication = englishScore;
    }
    if (results.aptitudeLevel) {
      const aptScore = { beginner: 25, intermediate: 50, advanced: 70 }[results.aptitudeLevel] || 35;
      this.data.overallScores.aptitude = aptScore;
    }
    if (results.technicalLevel) {
      const techScore = { beginner: 30, intermediate: 55, advanced: 72 }[results.technicalLevel] || 40;
      this.data.overallScores.technical = techScore;
    }

    this.updateOverall();
    this.identifyWeakAreas();
    this.save();
  }

  mapCategoryToKey(category) {
    const map = {
      'Sentence Correction': 'verbal',
      'Error Identification': 'verbal',
      'Tenses': 'verbal',
      'Vocabulary': 'verbal',
      'Percentages': 'aptitude',
      'Profit & Loss': 'aptitude',
      'Time & Work': 'aptitude',
      'Speed & Distance': 'aptitude',
      'Number Series': 'aptitude',
      'Coding-Decoding': 'aptitude',
      'Blood Relations': 'aptitude',
      'Direction Sense': 'aptitude',
      'Networking': 'technical',
      'Operating Systems': 'technical',
      'Python Programming': 'technical',
      'Databases & SQL': 'technical',
      'Cloud & Infrastructure': 'technical',
      'Customer Support': 'customerHandling',
      'Support Scenarios': 'customerHandling',
      'Conflict Resolution': 'customerHandling',
      'Email Protocol': 'technical',
      'DNS': 'technical'
    };
    return map[category] || 'technical';
  }

  updateOverall() {
    const scores = this.data.overallScores;
    const weights = {
      technical: 0.25,
      verbal: 0.15,
      aptitude: 0.15,
      communication: 0.20,
      problemSolving: 0.15,
      customerHandling: 0.10
    };
    let total = 0;
    let totalWeight = 0;
    for (const [key, weight] of Object.entries(weights)) {
      if (scores[key]) {
        total += scores[key] * weight;
        totalWeight += weight;
      }
    }
    scores.overall = totalWeight > 0 ? Math.round(total / totalWeight) : 0;
  }

  identifyWeakAreas() {
    const scores = this.data.overallScores;
    const areas = [
      { name: 'Verbal Ability & Grammar', score: scores.verbal, page: 'round1' },
      { name: 'Quantitative Aptitude', score: scores.aptitude, page: 'round1' },
      { name: 'Technical Fundamentals', score: scores.technical, page: 'round3' },
      { name: 'Spoken English & Fluency', score: scores.communication, page: 'english' },
      { name: 'Customer Communication & Empathy', score: scores.customerHandling, page: 'round3' }
    ];
    this.data.weakAreas = areas.filter(a => a.score > 0 && a.score < 60).sort((a, b) => a.score - b.score);
    this.data.strongAreas = areas.filter(a => a.score >= 70).sort((a, b) => b.score - a.score);
  }

  updateStreak() {
    const today = new Date().toISOString().split('T')[0];
    if (!this.data.lastActiveDate) {
      this.data.streakDays = 1;
    } else {
      const last = new Date(this.data.lastActiveDate);
      const diff = Math.floor((new Date(today) - last) / (1000 * 60 * 60 * 24));
      if (diff === 1) {
        this.data.streakDays++;
      } else if (diff > 1) {
        this.data.streakDays = 1;
      }
    }
    this.data.lastActiveDate = today;
  }

  markTaskComplete(taskIndex) {
    const today = new Date().toISOString().split('T')[0];
    if (!this.data.todayCompletedTasks) this.data.todayCompletedTasks = [];
    if (!this.data.todayCompletedTasks.includes(taskIndex)) {
      this.data.todayCompletedTasks.push(taskIndex);
      this.save();
    }
  }

  drawRadarChart(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width || 320;
    const height = canvas.height || 300;

    ctx.clearRect(0, 0, width, height);

    const scores = this.data.overallScores;
    const categories = [
      { label: 'Technical\nKnowledge', value: scores.technical || 35 },
      { label: 'Verbal\nEnglish', value: scores.verbal || 45 },
      { label: 'Aptitude\n& Logic', value: scores.aptitude || 40 },
      { label: 'Communication\n& Fluency', value: scores.communication || 50 },
      { label: 'Customer\nHandling', value: scores.customerHandling || 45 },
      { label: 'Problem\nSolving', value: scores.problemSolving || 40 }
    ];

    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(cx, cy) - 38;
    const numPoints = categories.length;
    const angleStep = (2 * Math.PI) / numPoints;

    // Draw concentric polygons (grid)
    const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
    levels.forEach(level => {
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const r = radius * level;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = level === 1.0 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // Draw axes & labels
    for (let i = 0; i < numPoints; i++) {
      const angle = i * angleStep - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.stroke();

      // Labels
      const labelR = radius + 20;
      const lx = cx + labelR * Math.cos(angle);
      const ly = cy + labelR * Math.sin(angle);
      ctx.fillStyle = 'rgba(148,163,184,0.95)';
      ctx.font = '10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lines = categories[i].label.split('\n');
      lines.forEach((line, li) => {
        ctx.fillText(line, lx, ly + li * 11 - ((lines.length - 1) * 5));
      });
    }

    // Draw user score polygon
    const hasData = categories.some(c => c.value > 0);
    if (hasData) {
      ctx.beginPath();
      categories.forEach((cat, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = radius * (Math.max(15, cat.value) / 100);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(124,58,237,0.30)';
      ctx.fill();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Dots
      categories.forEach((cat, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = radius * (Math.max(15, cat.value) / 100);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, 2 * Math.PI);
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
    } else {
      ctx.fillStyle = 'rgba(100,100,120,0.5)';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Complete assessments to see your radar', cx, cy);
    }
  }

  getQuizAccuracyByCategory() {
    const categories = {};
    this.data.quizHistory.forEach(q => {
      if (!categories[q.category]) categories[q.category] = { correct: 0, total: 0 };
      categories[q.category].total += q.total;
      categories[q.category].correct += q.score;
    });
    return Object.entries(categories).map(([cat, data]) => ({
      category: cat,
      accuracy: Math.round((data.correct / data.total) * 100),
      total: data.total
    })).sort((a, b) => a.accuracy - b.accuracy);
  }
}

window.analytics = new Analytics();
