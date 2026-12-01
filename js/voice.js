// ═══════════════════════════════════════════════════════
// VOICE.JS – Conversational Web Speech API Engine
// ApexPrep AI – Personal Lifetime Career & Interview Mentor
// Natural Voice Synthesis + Continuous Recognition Loop
// ═══════════════════════════════════════════════════════

class VoiceEngine {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.voiceEnabled = true;
    
    // Callbacks
    this.onTranscript = null;
    this.onListeningStart = null;
    this.onListeningEnd = null;
    this.onSpeakingStart = null;
    this.onSpeakingEnd = null;
    this.onSilenceDetected = null;
    this.onStatusChange = null;

    // State
    this.selectedVoice = null;
    this.rate = 0.94;
    this.pitch = 1.0;
    this.volume = 1.0;
    this.accumulatedTranscript = '';
    this.interimTranscript = '';
    this.silenceTimer = null;
    this.silenceDelay = 3500; // 3.5 seconds of silence auto-submits
    this.countdownInterval = null;
    this.remainingSeconds = 0;

    this.initRecognition();
    this.loadVoice();
  }

  initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported in this browser.');
      return;
    }
    
    try {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-IN';
      this.recognition.maxAlternatives = 1;

      this.recognition.onstart = () => {
        this.isListening = true;
        this.notifyStatus('listening');
        if (this.onListeningStart) this.onListeningStart();
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.clearSilenceTimer();
        this.notifyStatus('idle');
        if (this.onListeningEnd) this.onListeningEnd();
      };

      this.recognition.onerror = (e) => {
        if (e.error !== 'no-speech') {
          console.warn('Speech recognition error:', e.error);
        }
        this.clearSilenceTimer();
      };

      this.recognition.onresult = (e) => {
        let currentInterim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const item = e.results[i];
          if (item.isFinal) {
            this.accumulatedTranscript += ' ' + item[0].transcript;
          } else {
            currentInterim += item[0].transcript;
          }
        }
        this.interimTranscript = currentInterim;

        const fullText = (this.accumulatedTranscript + ' ' + this.interimTranscript).trim();
        if (this.onTranscript) {
          this.onTranscript(fullText, false);
        }

        // Reset silence countdown when voice activity is detected
        if (fullText.split(/\s+/).length >= 2) {
          this.resetSilenceTimer(fullText);
        }
      };
    } catch (err) {
      console.warn('Could not initialize SpeechRecognition:', err);
    }
  }

  loadVoice() {
    const pickVoice = () => {
      if (!this.synthesis) return;
      const voices = this.synthesis.getVoices();
      if (!voices || voices.length === 0) return;

      // 1. Natural Indian English voices
      const indianVoice = voices.find(v => 
        (v.lang === 'en-IN' || v.lang.includes('en_IN')) && 
        (v.name.includes('Natural') || v.name.includes('Online') || v.name.includes('Neerja') || v.name.includes('Prabhat'))
      ) || voices.find(v => v.lang === 'en-IN' || v.lang.includes('en_IN'));

      // 2. Clear British or American English if Indian is not installed
      const backupVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google')))
        || voices.find(v => v.lang.startsWith('en'))
        || voices[0];

      this.selectedVoice = indianVoice || backupVoice;
    };

    if (this.synthesis) {
      if (this.synthesis.getVoices().length) {
        pickVoice();
      } else {
        this.synthesis.onvoiceschanged = pickVoice;
      }
    }
  }

  speak(text, onEnd) {
    if (!this.synthesis) {
      if (onEnd) onEnd();
      return;
    }

    // Stop ongoing speech & listening
    this.stopListening();
    this.synthesis.cancel();

    // Clean text for natural speech (remove markdown symbols, emojis, tags)
    const cleanText = text
      .replace(/[#*_`~>\[\]\(\)]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    if (!this.selectedVoice) this.loadVoice();
    if (this.selectedVoice) utterance.voice = this.selectedVoice;

    utterance.rate = this.rate;
    utterance.pitch = this.pitch;
    utterance.volume = this.volume;

    let hasEnded = false;
    const safeEnd = () => {
      if (hasEnded) return;
      hasEnded = true;
      this.isSpeaking = false;
      this.notifyStatus('idle');
      if (this.onSpeakingEnd) this.onSpeakingEnd();
      if (onEnd) onEnd();
    };

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notifyStatus('speaking');
      if (this.onSpeakingStart) this.onSpeakingStart();
    };

    utterance.onend = safeEnd;
    utterance.onerror = safeEnd;

    // Safety timeout in case speech engine stalls
    const wordCount = cleanText.split(/\s+/).length;
    const expectedDurationMs = Math.max(3000, (wordCount / 2.5) * 1000 + 4000);
    setTimeout(() => {
      if (this.isSpeaking) {
        this.synthesis.cancel();
        safeEnd();
      }
    }, expectedDurationMs);

    this.synthesis.speak(utterance);
  }

  startListening() {
    if (!this.recognition) {
      if (window.app) window.app.showToast('Voice recognition not supported in this browser.', 'error');
      return;
    }

    if (this.isSpeaking) {
      this.synthesis.cancel();
      this.isSpeaking = false;
    }

    this.accumulatedTranscript = '';
    this.interimTranscript = '';
    this.clearSilenceTimer();

    try {
      this.recognition.start();
    } catch (e) {
      // Already running or starting
      this.isListening = true;
      this.notifyStatus('listening');
    }
  }

  stopListening() {
    this.clearSilenceTimer();
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {}
      this.isListening = false;
      this.notifyStatus('idle');
    }
  }

  resetSilenceTimer(transcript) {
    this.clearSilenceTimer();
    this.remainingSeconds = 3;

    if (this.onTranscript) {
      this.onTranscript(transcript, false, this.remainingSeconds);
    }

    this.countdownInterval = setInterval(() => {
      this.remainingSeconds--;
      if (this.onTranscript) {
        this.onTranscript(transcript, false, this.remainingSeconds);
      }
      if (this.remainingSeconds <= 0) {
        this.clearSilenceTimer();
      }
    }, 1000);

    this.silenceTimer = setTimeout(() => {
      this.clearSilenceTimer();
      const finalResult = (this.accumulatedTranscript + ' ' + this.interimTranscript).trim();
      this.stopListening();
      if (this.onSilenceDetected) {
        this.onSilenceDetected(finalResult);
      }
    }, this.silenceDelay);
  }

  clearSilenceTimer() {
    if (this.silenceTimer) {
      clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
      this.countdownInterval = null;
    }
    this.remainingSeconds = 0;
  }

  notifyStatus(status) {
    if (this.onStatusChange) {
      this.onStatusChange(status);
    }
  }

  isSupported() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  isSynthesisSupported() {
    return !!window.speechSynthesis;
  }

  evaluateTranscript(transcript) {
    const words = transcript.trim().split(/\s+/).filter(Boolean);
    const wordCount = words.length;

    // Detect filler words
    const fillerWordsList = ['um', 'uh', 'like', 'you know', 'basically', 'actually', 'literally', 'so', 'right', 'sort of', 'kind of'];
    const lower = transcript.toLowerCase();
    const detectedFillers = fillerWordsList.filter(f => {
      const regex = new RegExp(`\\b${f}\\b`, 'gi');
      return regex.test(lower);
    });

    const fillerCount = detectedFillers.reduce((sum, f) => {
      const m = lower.match(new RegExp(`\\b${f}\\b`, 'gi'));
      return sum + (m ? m.length : 0);
    }, 0);

    // Repeated words
    const freq = {};
    words.forEach(w => {
      const c = w.toLowerCase().replace(/[^a-z]/g, '');
      if (c.length > 3) freq[c] = (freq[c] || 0) + 1;
    });
    const repeated = Object.entries(freq).filter(([, n]) => n > 3).map(([w]) => w);

    // Scores
    const fluencyScore = Math.max(30, Math.min(100, 100 - (fillerCount * 7) - (repeated.length * 5)));
    const clarityScore = wordCount < 15 ? 55 : wordCount > 250 ? 70 : 88;
    const lengthScore = wordCount < 10 ? 40 : wordCount < 25 ? 65 : 85;
    const overall = Math.round((fluencyScore + clarityScore + lengthScore) / 3);

    return {
      wordCount,
      fillerCount,
      fillerWords: detectedFillers,
      repeatedWords: repeated,
      fluencyScore,
      clarityScore,
      lengthScore,
      overall,
      note: 'Speech evaluation performed using natural language and transcript analysis.'
    };
  }
}

window.voiceEngine = new VoiceEngine();
