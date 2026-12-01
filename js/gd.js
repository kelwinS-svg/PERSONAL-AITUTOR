// ═══════════════════════════════════════════════════════
// GD.JS – Multi-Agent Group Discussion Simulator
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// ═══════════════════════════════════════════════════════

class GDSimulator {
  constructor() {
    this.currentTopic = null;
    this.participants = [];
    this.messages = [];
    this.timer = null;
    this.timeLeft = 10 * 60; // 10 minutes
    this.started = false;
    this.autoResponseInterval = null;
    this.colors = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
  }

  renderTopicSelector() {
    const topics = DATA.gdTopics;
    const categories = [...new Set(topics.map(t => t.category))];

    return `
      <div class="card mb-2">
        <h2 class="card-title">🗣️ Choose a Group Discussion Topic</h2>
        <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:1.25rem">
          Select a topic to begin your group discussion practice. You will debate with 4 AI participants who hold different viewpoints.
        </p>
        <div class="gd-topic-grid">
          ${topics.map(t => `
            <div class="gd-topic-card" onclick="gd.startGD('${t.id}')">
              <div class="gd-topic-category">${t.category}</div>
              <div class="gd-topic-title">${t.title}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <h2 class="card-title">📋 GD Tips & Techniques</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:0.75rem">
          ${[
            {icon:'🚀', tip:'Opening Move', desc:'Start with a definition or a thought-provoking fact to set the tone.'},
            {icon:'🤝', tip:'Polite Entry', desc:'Say "I would like to add to what [name] said…" to enter naturally.'},
            {icon:'⚖️', tip:'Balance Views', desc:'Acknowledge other opinions before presenting your counterpoint.'},
            {icon:'🎯', tip:'Stay Relevant', desc:'Always link back to the central topic. Avoid going off on tangents.'},
            {icon:'👂', tip:'Active Listening', desc:'Nod, make eye contact and reference previous speakers to show engagement.'},
            {icon:'🏁', tip:'Strong Conclusion', desc:'Summarise key points from multiple sides to show leadership.'}
          ].map(item => `
            <div style="background:var(--bg-glass);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.9rem">
              <div style="font-size:1.3rem;margin-bottom:0.4rem">${item.icon}</div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--text-primary);margin-bottom:0.3rem">${item.tip}</div>
              <div style="font-size:0.78rem;color:var(--text-muted)">${item.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  startGD(topicId) {
    this.currentTopic = DATA.gdTopics.find(t => t.id === topicId);
    if (!this.currentTopic) return;

    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || { name: 'Candidate', firstName: 'Candidate' };
    const firstName = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const avatarLetter = (user.name || 'C').charAt(0).toUpperCase();

    // Build AI participants
    this.participants = [
      { id: 'you', name: `You (${firstName})`, avatar: avatarLetter, color: '#7c3aed', style: 'balanced', isUser: true },
      { id: 'p1', name: 'Riya', avatar: 'R', color: '#06b6d4', style: 'supportive', isUser: false },
      { id: 'p2', name: 'Arjun', avatar: 'A', color: '#10b981', style: 'opposing', isUser: false },
      { id: 'p3', name: 'Priya', avatar: 'P', color: '#f59e0b', style: 'neutral', isUser: false },
      { id: 'p4', name: 'Rajan', avatar: 'RJ', color: '#ec4899', style: 'moderate', isUser: false }
    ];

    this.messages = [];
    this.timeLeft = 10 * 60;
    this.started = true;

    document.getElementById('round2-content').innerHTML = this.renderGDArena();
    this.startTimer();

    // Moderator opening
    setTimeout(() => this.addGDMessage('moderator', 'mod', '#6b7280',
      `Good day, everyone! Today's topic is: "${this.currentTopic.title}". This is an open discussion — please share your views, listen actively and respect every participant. You have 10 minutes. ${firstName}, would you like to open the discussion?`
    ), 500);

    // AI kicks in after 15 seconds if user doesn't respond
    setTimeout(() => {
      if (this.messages.length <= 1) this.triggerAIResponse();
    }, 15000);
  }

  renderGDArena() {
    return `
      <div class="gd-arena">
        <div class="gd-discussion">
          <div class="gd-header">
            <div>
              <div class="gd-topic-category" style="font-size:0.65rem;color:var(--accent-light)">DISCUSSION TOPIC</div>
              <div class="gd-topic-display">${this.currentTopic.title}</div>
            </div>
            <div class="gd-timer" id="gd-timer">10:00</div>
          </div>
          <div class="gd-messages" id="gd-messages"></div>
          <div class="gd-input-area">
            <textarea id="gd-input" placeholder="Type your point here… (Enter to send, Shift+Enter for new line)" rows="2"></textarea>
            <button class="btn-primary btn-sm" onclick="gd.sendUserMessage()">Send</button>
          </div>
        </div>

        <div class="gd-panel">
          <div class="gd-participants">
            <h3>Participants</h3>
            ${this.participants.map(p => `
              <div class="gd-participant">
                <div class="gd-p-avatar" style="background:${p.color}20;color:${p.color};border:1px solid ${p.color}40">${p.avatar}</div>
                <span class="gd-p-name">${p.name}</span>
                ${p.isUser ? '<span class="gd-p-you">You</span>' : ''}
              </div>
            `).join('')}
          </div>
          <div class="gd-guidance">
            <h3>Smart Tips</h3>
            <div class="gd-tip">Start with: "I believe that…" or "In my opinion…"</div>
            <div class="gd-tip">Agree before countering: "That is a valid point, however…"</div>
            <div class="gd-tip">Use examples to strengthen your argument</div>
            <div class="gd-tip">Address others by name to show active listening</div>
            <div class="gd-tip">Conclude with: "To summarise the key points…"</div>
          </div>
          <button class="btn-secondary btn-sm" onclick="gd.endGD()" style="width:100%">🏁 End &amp; Get Evaluation</button>
        </div>
      </div>
    `;
  }

  sendUserMessage() {
    const input = document.getElementById('gd-input');
    const text = input?.value?.trim();
    if (!text) return;

    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || { name: 'Candidate', firstName: 'Candidate' };
    const firstName = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const avatarLetter = (user.name || 'C').charAt(0).toUpperCase();

    this.addGDMessage(`You (${firstName})`, avatarLetter, '#7c3aed', text, true);
    input.value = '';

    // Trigger AI response after 2-4 seconds
    const delay = 2000 + Math.random() * 2000;
    setTimeout(() => this.triggerAIResponse(), delay);
  }

  triggerAIResponse() {
    const aiParticipants = this.participants.filter(p => !p.isUser);
    const speaker = aiParticipants[Math.floor(Math.random() * aiParticipants.length)];
    const response = this.generateAIResponse(speaker);
    this.addGDMessage(speaker.name, speaker.avatar, speaker.color, response);

    // Chain another response sometimes
    if (Math.random() > 0.6) {
      const delay = 3000 + Math.random() * 3000;
      setTimeout(() => {
        const other = aiParticipants.filter(p => p.id !== speaker.id)[Math.floor(Math.random() * (aiParticipants.length - 1))];
        const chain = this.generateChainResponse(other, speaker.name, response);
        this.addGDMessage(other.name, other.avatar, other.color, chain);
      }, delay);
    }
  }

  generateAIResponse(participant) {
    const topic = this.currentTopic.title;
    const responses = {
      supportive: [
        `I completely agree with the points raised. When we look at ${topic.toLowerCase()}, the evidence clearly supports a progressive approach. Technology has always driven human advancement, and this is no different.`,
        `That is an excellent perspective. From my experience reading about this topic, I believe we need to embrace the change that ${topic.toLowerCase()} brings. The benefits far outweigh the concerns.`,
        `Exactly right. I would like to add that industries that adapted early to such changes saw significant growth. We should focus on the opportunities this creates.`
      ],
      opposing: [
        `With all due respect, I see this differently. While the concept has merits, we cannot ignore the risks associated with ${topic.toLowerCase()}. We need to be more cautious.`,
        `I would like to challenge that view. The unintended consequences of this trend could be significant. Have we truly considered all the people who might be affected negatively?`,
        `That is an oversimplified view. Real-world implementation is much more complex. We need stricter safeguards and more research before we can be this optimistic.`
      ],
      neutral: [
        `Both sides make valid points here. Perhaps the answer lies somewhere in the middle. We need a balanced policy that encourages innovation while protecting stakeholders.`,
        `I think we need more data before drawing strong conclusions. The situation varies significantly depending on context. A one-size-fits-all approach may not work here.`,
        `Interesting perspectives from everyone. What I think we can all agree on is that thoughtful, evidence-based decision-making should guide us here.`
      ],
      moderate: [
        `Coming back to the core topic — ${topic.toLowerCase()} — I think the most practical approach involves gradual implementation with clear monitoring mechanisms in place.`,
        `To build on what was said earlier, I believe the key is stakeholder collaboration. No single group should decide this in isolation.`,
        `We have heard strong views on both sides. As a team, perhaps we can agree on the fundamental principles, even if we differ on implementation details.`
      ]
    };

    const style = participant.style;
    const pool = responses[style] || responses.neutral;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  generateChainResponse(participant, prevSpeaker, prevText) {
    const chains = [
      `${prevSpeaker} raises an important point. I would like to extend that by saying — the long-term implications need to be carefully analysed before any major decisions are made.`,
      `I hear what ${prevSpeaker} is saying, but we must also consider the perspective of those who are most directly impacted by this topic.`,
      `To add to ${prevSpeaker}'s point — historical precedent shows us that similar transitions have both succeeded and failed depending on how they were managed.`,
      `That is a thought-provoking statement by ${prevSpeaker}. This is exactly why open discussions like this are valuable — we need multiple perspectives to find the best solution.`
    ];
    return chains[Math.floor(Math.random() * chains.length)];
  }

  addGDMessage(senderName, avatarText, color, text, isUser = false) {
    this.messages.push({ senderName, avatarText, color, text, isUser, timestamp: new Date() });
    const container = document.getElementById('gd-messages');
    if (!container) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `gd-message${isUser ? ' mine' : ''}`;
    msgDiv.innerHTML = `
      <div class="gd-avatar" style="background:${color}20;color:${color};border:1px solid ${color}40;font-size:0.7rem;font-weight:700">${avatarText}</div>
      <div class="gd-bubble">
        <div class="gd-sender" style="color:${color}">${senderName}</div>
        ${text}
      </div>
    `;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.timeLeft--;
      const min = Math.floor(this.timeLeft / 60).toString().padStart(2, '0');
      const sec = (this.timeLeft % 60).toString().padStart(2, '0');
      const timerEl = document.getElementById('gd-timer');
      if (timerEl) {
        timerEl.textContent = `${min}:${sec}`;
        timerEl.style.color = this.timeLeft < 60 ? 'var(--red)' : this.timeLeft < 120 ? 'var(--gold)' : 'var(--gold)';
      }
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.endGD();
      }
    }, 1000);
  }

  endGD() {
    clearInterval(this.timer);
    const userMessages = this.messages.filter(m => m.isUser);
    const totalMessages = this.messages.length;
    const userWordCount = userMessages.reduce((sum, m) => sum + m.text.split(/\s+/).length, 0);
    const participationRate = Math.round((userMessages.length / Math.max(totalMessages, 1)) * 100);

    // Score
    const contentScore = Math.min(100, userWordCount * 2);
    const participationScore = participationRate > 30 ? 85 : participationRate > 15 ? 65 : 45;
    const overallScore = Math.round((contentScore + participationScore) / 2);

    const evaluation = analytics.recordGDResult(this.currentTopic.title, {
      content: contentScore,
      participation: participationScore,
      overall: overallScore
    });

    document.getElementById('round2-content').innerHTML = `
      <div class="results-card">
        <div class="results-score-ring" style="--score-pct:${overallScore * 3.6}deg">
          <div class="results-score-inner">
            <span class="results-score-num">${overallScore}</span>
            <span class="results-score-den">/100</span>
          </div>
        </div>
        <h2 class="results-title">Group Discussion Complete!</h2>
        <p class="results-subtitle">Topic: ${this.currentTopic.title}</p>
        <div class="results-breakdown">
          <div class="rb-item"><span class="rb-value text-teal">${userMessages.length}</span><span class="rb-label">Points Made</span></div>
          <div class="rb-item"><span class="rb-value text-accent">${userWordCount}</span><span class="rb-label">Total Words</span></div>
          <div class="rb-item"><span class="rb-value text-gold">${participationRate}%</span><span class="rb-label">Participation</span></div>
        </div>
      </div>
      <div class="card mt-2">
        <h2 class="card-title">📊 Performance Feedback</h2>
        ${this.generateGDFeedback(userMessages, totalMessages, userWordCount)}
      </div>
      <div style="display:flex;gap:0.75rem;margin-top:1.25rem;flex-wrap:wrap">
        <button class="btn-primary" onclick="gd.render()">🔄 Practice Another Topic</button>
        <button class="btn-secondary" onclick="app.navigate('analytics')">📊 View Analytics</button>
      </div>
    `;
  }

  generateGDFeedback(userMessages, totalMessages, wordCount) {
    const feedbacks = [];

    if (userMessages.length === 0) {
      feedbacks.push({ type: 'improve', text: 'You did not contribute to the discussion. Active participation is essential in a GD.' });
    } else if (userMessages.length < 3) {
      feedbacks.push({ type: 'improve', text: 'You made few contributions. Aim to speak at least 4-5 times in a 10-minute GD.' });
    } else {
      feedbacks.push({ type: 'strength', text: `You contributed ${userMessages.length} times — good participation!` });
    }

    if (wordCount > 100) {
      feedbacks.push({ type: 'strength', text: 'Your responses were detailed and substantive.' });
    } else {
      feedbacks.push({ type: 'improve', text: 'Try to elaborate your points with examples and reasoning.' });
    }

    feedbacks.push({ type: 'tip', text: 'In a real GD, make eye contact with all participants, not just the moderator.' });
    feedbacks.push({ type: 'tip', text: 'Use phrases like "Building on Riya\'s point…" to show active listening.' });
    feedbacks.push({ type: 'tip', text: 'Conclude the discussion with a balanced summary to demonstrate leadership.' });

    return feedbacks.map(f => `
      <div class="step-card" style="${f.type === 'strength' ? 'border-color:rgba(16,185,129,0.3)' : f.type === 'improve' ? 'border-color:rgba(245,158,11,0.3)' : ''}">
        <div class="step-num" style="background:${f.type === 'strength' ? 'var(--green)' : f.type === 'improve' ? 'var(--gold)' : 'var(--teal)'}">
          ${f.type === 'strength' ? '✓' : f.type === 'improve' ? '↑' : '💡'}
        </div>
        <div class="step-text">${f.text}</div>
      </div>
    `).join('');
  }

  render() {
    this.started = false;
    if (this.timer) clearInterval(this.timer);
    document.getElementById('round2-content').innerHTML = this.renderTopicSelector();
  }

  bindEnter() {
    document.getElementById('gd-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendUserMessage();
      }
    });
  }
}

window.gd = new GDSimulator();
