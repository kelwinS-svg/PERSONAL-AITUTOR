// ═══════════════════════════════════════════════════════
// INTERVIEW.JS – Conversational Natural Voice Interview Engine
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// Speaks questions aloud -> Listens to candidate's voice
// -> Speaks feedback -> Advances automatically to next question
// ═══════════════════════════════════════════════════════

class InterviewEngine {
  constructor() {
    this.currentSession = null;
    this.questionIndex = 0;
    this.questions = [];
    this.answers = [];
    this.sessionType = null;
    this.hintRequested = false;
    this.voiceMode = true; // Natural Voice Mode ON by default!
    this.isPaused = false;
    this.pendingTranscript = '';

    // Elements
    this.chatArea = document.getElementById('chat-area');
    this.chatInput = document.getElementById('chat-input');
    this.voiceIndicator = document.getElementById('voice-indicator');
    this.voiceBanner = document.getElementById('voice-live-banner');
    this.vlbDot = document.getElementById('vlb-dot');
    this.vlbText = document.getElementById('vlb-text');
    this.doneSpeakingBtn = document.getElementById('done-speaking-btn');
    this.doneSpeakingBottomBtn = document.getElementById('done-speaking-bottom-btn');
    this.repeatBtn = document.getElementById('repeat-question-btn');
    this.repeatSmallBtn = document.getElementById('repeat-q-small-btn');
    this.pauseBtn = document.getElementById('pause-voice-btn');
    this.voiceToggleBtn = document.getElementById('voice-interview-btn');

    this.bindEvents();
    this.setupVoiceCallbacks();
  }

  bindEvents() {
    document.getElementById('send-answer-btn')?.addEventListener('click', () => this.submitAnswer());
    document.getElementById('skip-question-btn')?.addEventListener('click', () => this.skipQuestion());
    document.getElementById('hint-btn')?.addEventListener('click', () => this.requestHint());
    document.getElementById('interview-modal-close')?.addEventListener('click', () => this.closeInterview());

    // Done speaking buttons (Submits immediately without waiting for silence timer)
    this.doneSpeakingBtn?.addEventListener('click', () => this.onDoneSpeaking());
    this.doneSpeakingBottomBtn?.addEventListener('click', () => this.onDoneSpeaking());

    // Repeat question buttons
    this.repeatBtn?.addEventListener('click', () => this.repeatCurrentQuestion());
    this.repeatSmallBtn?.addEventListener('click', () => this.repeatCurrentQuestion());

    // Pause/Resume Voice Loop
    this.pauseBtn?.addEventListener('click', () => this.togglePause());

    // Voice mode toggle
    this.voiceToggleBtn?.addEventListener('click', () => this.toggleVoiceMode());

    // Enter to submit (Shift+Enter for newline)
    this.chatInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.submitAnswer();
      }
    });
  }

  setupVoiceCallbacks() {
    // When words are spoken by candidate
    voiceEngine.onTranscript = (transcript, isFinal, silenceCountdown) => {
      if (this.chatInput) {
        this.chatInput.value = transcript;
        this.chatInput.scrollTop = this.chatInput.scrollHeight;
      }
      this.pendingTranscript = transcript;

      if (silenceCountdown !== undefined && silenceCountdown > 0) {
        this.setVoiceStatus('listening', `🎤 Listening... Silence detected, submitting in ${silenceCountdown}s (or click Done)`);
      }
    };

    // Auto-submit when candidate stops speaking for 3.5s
    voiceEngine.onSilenceDetected = (finalTranscript) => {
      const words = finalTranscript.trim().split(/\s+/).filter(Boolean);
      if (words.length >= 3) {
        this.submitAnswer();
      } else {
        // If too short, keep waiting for speech
        this.setVoiceStatus('listening', '🎤 Listening... Please speak your answer clearly.');
        voiceEngine.startListening();
      }
    };

    voiceEngine.onListeningStart = () => {
      this.setVoiceStatus('listening', '🎤 Listening to your answer... Speak naturally into your mic');
      if (this.voiceIndicator) this.voiceIndicator.style.display = 'inline-flex';
      this.showDoneSpeakingButtons(true);
      if (this.chatInput) this.chatInput.disabled = false;
      document.getElementById('send-answer-btn').disabled = false;
    };

    voiceEngine.onListeningEnd = () => {
      if (this.voiceIndicator) this.voiceIndicator.style.display = 'none';
      this.showDoneSpeakingButtons(false);
    };
  }

  setVoiceStatus(state, message) {
    if (!this.vlbDot || !this.vlbText) return;

    this.vlbDot.className = 'vlb-status-dot ' + (state || '');
    this.voiceBanner?.classList.remove('speaking', 'listening');
    if (state === 'speaking') this.voiceBanner?.classList.add('speaking');
    if (state === 'listening') this.voiceBanner?.classList.add('listening');

    this.vlbText.textContent = message;
  }

  showDoneSpeakingButtons(show) {
    if (this.doneSpeakingBtn) this.doneSpeakingBtn.style.display = show ? 'inline-flex' : 'none';
    if (this.doneSpeakingBottomBtn) this.doneSpeakingBottomBtn.style.display = show ? 'inline-flex' : 'none';
  }

  startSession(type, questionSet, options = {}) {
    this.sessionType = type;
    this.questions = questionSet;
    this.questionIndex = 0;
    this.answers = [];
    this.hintRequested = false;
    this.isPaused = false;
    this.pendingTranscript = '';

    // Clear chat
    if (this.chatArea) this.chatArea.innerHTML = '';

    // Resolve dynamic candidate and target company/role
    const activeUser = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || {};
    const company = activeUser.targetCompany || activeUser.interviewCompany || 'Tech Enterprise';
    const role = activeUser.targetRole || activeUser.interviewRole || 'Engineer';

    // Set interviewer persona dynamically
    const personas = {
      technical: { avatar: '👨‍💻', name: 'Dr. Vikram Anand', role: `Senior Technical Evaluator – ${company}` },
      personal: { avatar: '👩‍💼', name: 'Ms. Priya Venkataraman', role: `Technical Panel Interviewer – ${company}` },
      hr: { avatar: '👔', name: 'Mr. Suresh Ramachandran', role: `Talent Acquisition Lead – ${company}` },
      mock: { avatar: '🎭', name: 'ApexPrep Interview Panel', role: `Comprehensive Mock Interview – ${role}` },
      customer: { avatar: '📞', name: 'Client Escalation Simulation', role: `Live Support Call Simulation – ${company}` }
    };

    const persona = personas[type] || personas.mock;
    document.getElementById('interviewer-avatar').textContent = persona.avatar;
    document.getElementById('interviewer-name').textContent = persona.name;
    document.getElementById('interviewer-role').textContent = persona.role;

    // Show modal
    document.getElementById('interview-modal').style.display = 'flex';

    // Update controls
    this.voiceToggleBtn?.classList.toggle('active', this.voiceMode);
    if (this.pauseBtn) this.pauseBtn.textContent = '⏸️';

    // Opening greeting
    const opening = this.getOpeningMessage(type);
    this.addMessage('interviewer', opening);

    if (this.voiceMode && voiceEngine.isSynthesisSupported()) {
      this.setVoiceStatus('speaking', `🔊 ${persona.name} is speaking opening greeting...`);
      voiceEngine.speak(opening, () => {
        setTimeout(() => this.askQuestion(), 1000);
      });
    } else {
      setTimeout(() => this.askQuestion(), 1500);
    }
  }

  getOpeningMessage(type) {
    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || { name: 'Kelwin', firstName: 'Kelwin', targetRole: 'Technical Support Engineer', targetCompany: 'Zoho Corporation' };
    const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const role = user.targetRole || 'Technical Support Engineer';
    const company = user.targetCompany || 'Zoho Corporation';

    const messages = {
      technical: `Good morning, ${name}! Welcome to your technical interview for the ${role} position at ${company}. Based on the job description you provided, I will evaluate your technical fundamentals, troubleshooting steps, and problem-solving skills in voice. Speak your answers naturally into your microphone. Let's begin!`,
      personal: `Hello ${name}! Congratulations on reaching this round for the ${role} role at ${company}. I will be asking you about your background, academic projects, and career aspirations. Speak with confidence. Let's start!`,
      hr: `Good morning, ${name}! Welcome to your ${company} HR interview round for the ${role} position. I want to understand your mindset, work ethic, and adaptability. Speak honestly and freely. Shall we begin?`,
      customer: `Hello? Technical support? Finally someone answered! I have been trying to log into our company's account for the past two hours and it keeps giving me an authentication error. Can you help me resolve this urgently?`,
      mock: `Hello ${name}! Welcome to your complete mock interview session for ${company}'s ${role} role. We will conduct this as a realistic voice interview tailored to your target job description. Let's get started!`
    };
    return messages[type] || messages.mock;
  }

  askQuestion() {
    if (this.questionIndex >= this.questions.length) {
      this.endSession();
      return;
    }

    if (this.isPaused) {
      this.setVoiceStatus('idle', '⏸️ Interview paused. Click ▶️ to resume.');
      return;
    }

    const q = this.questions[this.questionIndex];
    const questionText = typeof q === 'string' ? q : q.question;

    // Add question card to chat
    this.addMessage('interviewer', `<strong>Question ${this.questionIndex + 1} of ${this.questions.length}:</strong><br>${questionText}`);

    // Clear input
    if (this.chatInput) {
      this.chatInput.value = '';
    }

    if (this.voiceMode && voiceEngine.isSynthesisSupported()) {
      // Disable input while interviewer speaks so user doesn't submit early or catch echo
      if (this.chatInput) this.chatInput.disabled = true;
      document.getElementById('send-answer-btn').disabled = true;
      this.showDoneSpeakingButtons(false);

      this.setVoiceStatus('speaking', `🔊 Interviewer asking Question ${this.questionIndex + 1} of ${this.questions.length}...`);

      // Natural speech rate and prompt
      const speakText = `Question ${this.questionIndex + 1}. ${questionText}`;
      voiceEngine.speak(speakText, () => {
        // Once interviewer finishes speaking the question:
        if (this.isPaused) return;

        // Switch automatically to listening mode!
        if (this.chatInput) {
          this.chatInput.disabled = false;
          this.chatInput.focus();
        }
        document.getElementById('send-answer-btn').disabled = false;

        this.setVoiceStatus('listening', '🎤 Listening... Speak your answer now! (Silence auto-submits, or click Done)');
        voiceEngine.startListening();
      });
    } else {
      if (this.chatInput) {
        this.chatInput.disabled = false;
        this.chatInput.focus();
      }
      document.getElementById('send-answer-btn').disabled = false;
      this.setVoiceStatus('idle', 'Type your answer or use microphone');
    }
  }

  repeatCurrentQuestion() {
    if (this.questionIndex >= this.questions.length) return;
    const q = this.questions[this.questionIndex];
    const questionText = typeof q === 'string' ? q : q.question;

    voiceEngine.stopListening();
    this.showDoneSpeakingButtons(false);
    this.setVoiceStatus('speaking', `🔊 Replaying Question ${this.questionIndex + 1}...`);

    voiceEngine.speak(questionText, () => {
      if (this.isPaused) return;
      this.setVoiceStatus('listening', '🎤 Listening... Speak your answer now');
      voiceEngine.startListening();
    });
  }

  onDoneSpeaking() {
    voiceEngine.stopListening();
    this.submitAnswer();
  }

  submitAnswer() {
    voiceEngine.stopListening();
    this.showDoneSpeakingButtons(false);

    const answer = this.chatInput?.value?.trim() || this.pendingTranscript.trim();
    if (!answer) {
      if (window.app) window.app.showToast('Please speak or type your answer before submitting.', 'info');
      // If voice mode, resume listening
      if (this.voiceMode) {
        voiceEngine.startListening();
      }
      return;
    }

    // Add user message to chat
    this.addMessage('user', answer);
    this.answers.push({ question: this.questions[this.questionIndex], answer, hintUsed: this.hintRequested });
    this.hintRequested = false;
    this.pendingTranscript = '';

    // Clear and disable input during evaluation
    if (this.chatInput) {
      this.chatInput.value = '';
      this.chatInput.disabled = true;
    }
    document.getElementById('send-answer-btn').disabled = true;

    this.setVoiceStatus('evaluating', '🧠 Evaluating your response...');

    // Evaluation
    const evaluation = this.evaluateAnswer(this.questions[this.questionIndex], answer);
    this.addEvaluationMessage(evaluation);

    // Spoken verbal feedback
    const verbalFeedback = this.generateSpokenFeedback(evaluation);

    if (this.voiceMode && voiceEngine.isSynthesisSupported()) {
      this.setVoiceStatus('speaking', '🔊 Interviewer providing verbal feedback...');
      
      voiceEngine.speak(verbalFeedback, () => {
        // Once verbal feedback completes, automatically move to next question!
        if (this.isPaused) {
          this.setVoiceStatus('idle', '⏸️ Interview paused after Question ' + (this.questionIndex + 1));
          return;
        }

        this.questionIndex++;
        setTimeout(() => {
          if (this.questionIndex < this.questions.length) {
            this.askQuestion();
          } else {
            this.endSession();
          }
        }, 1000);
      });
    } else {
      // Text mode
      this.questionIndex++;
      setTimeout(() => {
        if (this.questionIndex < this.questions.length) {
          this.askQuestion();
        } else {
          this.endSession();
        }
      }, 2000);
    }
  }

  generateSpokenFeedback(eval_) {
    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || { name: 'Kelwin', firstName: 'Kelwin', targetRole: 'Technical Support Engineer' };
    const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const role = user.targetRole || 'Technical Support Engineer';

    const isLast = this.questionIndex >= this.questions.length - 1;
    const parts = [];

    // Part 1: Recognition of what candidate actually said
    if (eval_.coveredPoints && eval_.coveredPoints.length > 0) {
      parts.push(`${name}, good job mentioning ${eval_.coveredPoints.slice(0, 2).join(' and ')}.`);
    } else if (eval_.wordCount >= 15) {
      parts.push(`${name}, I heard your response. You spoke clearly, but missed the primary technical concepts.`);
    } else {
      parts.push(`${name}, your answer was quite brief at only ${eval_.wordCount} words.`);
    }

    // Part 2: Specific critique & actionable technical advice
    if (eval_.missedPoints && eval_.missedPoints.length > 0) {
      parts.push(`For a ${role} role, make sure to also explain ${eval_.missedPoints.slice(0, 2).join(' and ')}.`);
    }

    if (eval_.fillerCount > 0) {
      parts.push(`Also, watch out for filler words like "${eval_.fillerWords[0]}" — try pausing silently instead.`);
    } else if (eval_.detectedVerbs && eval_.detectedVerbs.length >= 2) {
      parts.push(`I liked that you used professional support verbs like ${eval_.detectedVerbs.slice(0, 2).join(' and ')}.`);
    } else if (eval_.lengthRating === 'too_short') {
      parts.push(`Aim to give a structured answer with at least three complete sentences and a practical example.`);
    }

    // Part 3: Takeaway & transition to next question
    if (isLast) {
      parts.push(`That concludes our interview session! You can review your complete evaluation on screen.`);
    } else {
      parts.push(`Take a look at the model answer on your screen. Now, let's move on to the next question.`);
    }

    return parts.join(' ');
  }

  evaluateAnswer(question, answer) {
    const q = typeof question === 'string' ? { question } : question;
    const answerLower = answer.toLowerCase();
    const words = answer.split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // Check key concepts covered vs missed
    const coveredPoints = [];
    const missedPoints = [];

    if (q.keyPoints && Array.isArray(q.keyPoints)) {
      q.keyPoints.forEach(kp => {
        const kpLower = kp.toLowerCase();
        // Check exact phrase or major keyword tokens
        const tokens = kpLower.split(/\s+/).filter(t => t.length > 2);
        const matchesTokenCount = tokens.filter(t => answerLower.includes(t)).length;
        const ratio = tokens.length > 0 ? matchesTokenCount / tokens.length : 0;

        if (answerLower.includes(kpLower) || ratio >= 0.55) {
          coveredPoints.push(kp);
        } else {
          missedPoints.push(kp);
        }
      });
    }

    const totalKeyPoints = (q.keyPoints && q.keyPoints.length) || 0;
    const keyPointsHit = coveredPoints.length;
    const keyScore = totalKeyPoints > 0 ? Math.round((keyPointsHit / totalKeyPoints) * 100) : 75;

    // Support action verbs & professional framing
    const actionVerbs = ['verify', 'investigate', 'isolate', 'troubleshoot', 'reproduce', 'escalate', 'resolve', 'check', 'confirm', 'document', 'configure'];
    const detectedVerbs = actionVerbs.filter(v => answerLower.includes(v));

    const structureWords = ['firstly', 'secondly', 'then', 'next', 'after that', 'finally', 'for example'];
    const hasStructure = structureWords.some(w => answerLower.includes(w));

    // Transcript analysis (fillers, speed, fluency)
    const transcriptEval = voiceEngine.evaluateTranscript(answer);
    const fillerWords = transcriptEval.fillerWords || [];
    const fillerCount = transcriptEval.fillerCount || 0;
    const fluencyScore = transcriptEval.fluencyScore || 80;

    // Length assessment
    let lengthRating = 'ideal';
    let lengthScore = 85;
    if (wordCount < 12) {
      lengthRating = 'too_short';
      lengthScore = 40;
    } else if (wordCount < 25) {
      lengthRating = 'brief';
      lengthScore = 65;
    } else if (wordCount > 180) {
      lengthRating = 'verbose';
      lengthScore = 75;
    }

    // Professional vocabulary score
    const profScore = Math.min(100, 55 + (detectedVerbs.length * 9) + (hasStructure ? 10 : 0));

    // Weighted overall score
    const overall = Math.round(
      (keyScore * 0.40) +
      (fluencyScore * 0.25) +
      (profScore * 0.20) +
      (lengthScore * 0.15)
    );

    const grade = overall >= 85 ? '🟢 Outstanding' : overall >= 70 ? '🟢 Strong Answer' : overall >= 55 ? '🟡 Fair Attempt' : '🔴 Needs Practice';

    // Build specific strengths and improvements
    const strengths = [];
    const improvements = [];

    if (coveredPoints.length > 0) {
      strengths.push(`Mentioned: ${coveredPoints.slice(0, 3).join(', ')}`);
    }
    if (detectedVerbs.length > 0) {
      strengths.push(`Used professional support verbs: ${detectedVerbs.slice(0, 3).join(', ')}`);
    }
    if (hasStructure) {
      strengths.push('Good chronological structure (firstly, then, finally)');
    }
    if (fillerCount === 0 && wordCount >= 15) {
      strengths.push('Clean delivery with zero filler words');
    }

    if (missedPoints.length > 0) {
      improvements.push(`Missed key points: ${missedPoints.slice(0, 3).join(', ')}`);
    }
    if (fillerCount > 0) {
      improvements.push(`Filler words detected: "${fillerWords.slice(0, 2).join('", "')}" (${fillerCount}x)`);
    }
    if (lengthRating === 'too_short' || lengthRating === 'brief') {
      improvements.push('Expand response with structured steps and practical troubleshooting');
    }
    if (detectedVerbs.length === 0) {
      improvements.push('Incorporate action verbs (e.g., "verify", "reproduce", "escalate")');
    }

    return {
      overall,
      grade,
      coveredPoints,
      missedPoints,
      keyPointsHit,
      totalKeyPoints,
      keyScore,
      wordCount,
      lengthRating,
      detectedVerbs,
      hasStructure,
      fillerWords,
      fillerCount,
      fluencyScore,
      modelAnswer: q.modelAnswer,
      followUp: q.followUp,
      strengths,
      improvements
    };
  }

  addEvaluationMessage(eval_) {
    const hasModel = eval_.modelAnswer;
    const coveredHtml = eval_.coveredPoints && eval_.coveredPoints.length
      ? eval_.coveredPoints.map(p => `<span class="eval-tag eval-strength">✓ ${p}</span>`).join('')
      : '<span style="font-size:0.75rem;color:var(--text-muted)">None detected</span>';

    const missedHtml = eval_.missedPoints && eval_.missedPoints.length
      ? eval_.missedPoints.map(p => `<span class="eval-tag eval-missed">✕ ${p}</span>`).join('')
      : '<span style="font-size:0.75rem;color:var(--green)">All key points covered!</span>';

    const speechNotes = [];
    if (eval_.fillerCount > 0) {
      speechNotes.push(`⚠️ <strong>Filler words detected:</strong> "${eval_.fillerWords.join('", "')}" (${eval_.fillerCount} total). Try pausing silently instead.`);
    } else {
      speechNotes.push(`✅ <strong>Speech Delivery:</strong> Clean delivery with zero filler words.`);
    }
    if (eval_.detectedVerbs && eval_.detectedVerbs.length) {
      speechNotes.push(`💼 <strong>Professional terms used:</strong> ${eval_.detectedVerbs.join(', ')}.`);
    }

    const html = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem">
        <div class="eval-score">${eval_.grade} – ${eval_.overall}/100</div>
        <div style="font-size:0.75rem;color:var(--text-muted)">Evaluated on technical accuracy & speech delivery</div>
      </div>

      <div class="eval-stats-row">
        <div class="eval-stat-chip">📝 Words: <strong>${eval_.wordCount}</strong></div>
        <div class="eval-stat-chip">🎯 Technical Accuracy: <strong>${eval_.keyScore}%</strong></div>
        <div class="eval-stat-chip">🗣️ Speech Fluency: <strong>${eval_.fluencyScore}%</strong></div>
        <div class="eval-stat-chip">⚠️ Fillers: <strong>${eval_.fillerCount}</strong></div>
      </div>

      <div class="eval-section">
        <div class="eval-section-title">🎯 Technical Concepts Covered in Your Answer</div>
        <div>${coveredHtml}</div>
      </div>

      <div class="eval-section">
        <div class="eval-section-title">⚠️ Concepts Missed (Add These Next Time)</div>
        <div>${missedHtml}</div>
      </div>

      <div class="eval-speech-box">
        <div class="eval-speech-box-title">🎙️ Speech & Communication Coaching</div>
        <div>${speechNotes.join('<br>')}</div>
      </div>

      ${hasModel ? `
        <div class="improved-answer">
          <div class="improved-answer-title">💡 Recommended Zoho Technical Answer (Compare with yours)</div>
          <div>${eval_.modelAnswer}</div>
        </div>
      ` : ''}

      ${eval_.followUp ? `<div style="margin-top:0.75rem;font-size:0.8rem;color:var(--accent-light)">🔄 <strong>Interviewer's Follow-up Angle:</strong> <em>"${eval_.followUp}"</em></div>` : ''}
    `;
    this.addMessage('evaluation', html);
  }

  addMessage(role, content) {
    const msgDiv = document.createElement('div');

    if (role === 'evaluation') {
      msgDiv.className = 'chat-message evaluation';
      msgDiv.innerHTML = `
        <div class="chat-avatar" style="background:rgba(16,185,129,0.2)">📊</div>
        <div class="chat-bubble">${content}</div>
      `;
    } else if (role === 'user') {
      msgDiv.className = 'chat-message user';
      msgDiv.innerHTML = `
        <div class="chat-avatar" style="background:linear-gradient(135deg,#7c3aed,#a855f7)">K</div>
        <div class="chat-bubble">${this.escapeHtml(content)}</div>
      `;
    } else {
      msgDiv.className = 'chat-message';
      msgDiv.innerHTML = `
        <div class="chat-avatar" style="background:rgba(6,182,212,0.2)">🎙️</div>
        <div class="chat-bubble">${content}</div>
      `;
    }

    if (this.chatArea) {
      this.chatArea.appendChild(msgDiv);
      this.chatArea.scrollTop = this.chatArea.scrollHeight;
    }
    return msgDiv;
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    if (this.pauseBtn) {
      this.pauseBtn.textContent = this.isPaused ? '▶️' : '⏸️';
      this.pauseBtn.title = this.isPaused ? 'Resume Voice Interview' : 'Pause Voice Interview';
    }

    if (this.isPaused) {
      voiceEngine.stopSpeaking();
      voiceEngine.stopListening();
      this.setVoiceStatus('idle', '⏸️ Interview Paused. Click ▶️ to resume.');
      if (window.app) window.app.showToast('Interview paused. Take your time!', 'info');
    } else {
      if (window.app) window.app.showToast('Resuming interview...', 'info');
      this.askQuestion();
    }
  }

  toggleVoiceMode() {
    this.voiceMode = !this.voiceMode;
    this.voiceToggleBtn?.classList.toggle('active', this.voiceMode);

    if (this.voiceMode) {
      this.setVoiceStatus('idle', '🎙️ Natural Voice Mode Active – Interviewer will speak questions');
      if (window.app) window.app.showToast('Natural Voice Mode ON: Questions and answers will be spoken.', 'success');
      // If currently waiting for user answer, start listening
      if (this.chatInput && !this.chatInput.disabled) {
        voiceEngine.startListening();
      }
    } else {
      voiceEngine.stopListening();
      voiceEngine.stopSpeaking();
      this.showDoneSpeakingButtons(false);
      this.setVoiceStatus('idle', '⌨️ Text Mode – Type your answers manually');
      if (this.chatInput) this.chatInput.disabled = false;
      document.getElementById('send-answer-btn').disabled = false;
      if (window.app) window.app.showToast('Text Mode ON: You can type your answers manually.', 'info');
    }
  }

  requestHint() {
    if (this.hintRequested) {
      if (window.app) window.app.showToast('Hint already provided for this question.', 'info');
      return;
    }
    const q = this.questions[this.questionIndex];
    if (!q) return;

    this.hintRequested = true;
    const guidance = q.guidance || (q.keyPoints ? `Key concepts to cover: ${q.keyPoints.slice(0, 2).join(', ')}` : 'Think about root causes and step-by-step troubleshooting.');
    this.addMessage('interviewer', `💡 <strong>Hint:</strong> ${guidance}`);

    if (this.voiceMode && voiceEngine.isSynthesisSupported()) {
      voiceEngine.speak(`Here is a hint: ${guidance}`, () => {
        voiceEngine.startListening();
      });
    }
  }

  skipQuestion() {
    if (this.questionIndex >= this.questions.length) return;
    voiceEngine.stopSpeaking();
    voiceEngine.stopListening();

    const q = this.questions[this.questionIndex];
    this.answers.push({ question: q, answer: '[Skipped]', hintUsed: false });
    this.addMessage('interviewer', 'No problem, let us move on to the next question.');

    this.questionIndex++;
    setTimeout(() => this.askQuestion(), 800);
  }

  endSession() {
    voiceEngine.stopListening();
    this.showDoneSpeakingButtons(false);
    this.setVoiceStatus('idle', '🏁 Interview Completed!');

    const answeredCount = this.answers.filter(a => a.answer !== '[Skipped]').length;
    const user = (window.authManager && authManager.currentUser) || (window.DATA && DATA.candidate) || { name: 'Candidate', firstName: 'Candidate', targetCompany: 'Zoho Corporation', targetRole: 'Technical Support Engineer' };
    const name = user.firstName || (user.name ? user.name.split(/\s+/)[0] : 'Candidate');
    const company = user.targetCompany || 'Zoho Corporation';
    const role = user.targetRole || 'Technical Support Engineer';

    const endMsg = `That concludes our interview session! You answered ${answeredCount} out of ${this.questions.length} questions. Excellent commitment, ${name}. Please review your performance feedback above. All the very best for your ${company} ${role} interview! 🎯`;

    this.addMessage('interviewer', endMsg);

    if (this.voiceMode && voiceEngine.isSynthesisSupported()) {
      voiceEngine.speak(endMsg);
    }

    // Analytics record
    const answered = this.answers.filter(a => a.answer !== '[Skipped]');
    const avgScore = answered.length ? Math.round(answered.reduce((sum, a) => {
      const eval_ = this.evaluateAnswer(a.question, a.answer);
      return sum + eval_.overall;
    }, 0) / answered.length) : 0;

    if (window.analytics) {
      window.analytics.recordInterviewResult(this.sessionType, {
        technical: this.sessionType === 'technical' ? avgScore : 0,
        communication: avgScore,
        confidence: Math.round(avgScore * 0.9),
        problemSolving: this.sessionType === 'technical' ? avgScore : 0
      }, {});
    }

    if (this.chatInput) this.chatInput.disabled = true;
    document.getElementById('send-answer-btn').disabled = true;
  }

  closeInterview() {
    document.getElementById('interview-modal').style.display = 'none';
    voiceEngine.stopListening();
    voiceEngine.stopSpeaking();
    this.showDoneSpeakingButtons(false);
    this.isPaused = false;

    if (this.chatInput) {
      this.chatInput.disabled = false;
      this.chatInput.value = '';
    }
    document.getElementById('send-answer-btn').disabled = false;
  }

  escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')
      .replace(/\n/g, '<br>');
  }
}

window.interviewEngine = new InterviewEngine();
