// Interview simulation with recording and AI feedback
let mediaRecorder = null;
let audioChunks = [];
let recordedBlob = null;
let selectedQuestion = null;

document.addEventListener('DOMContentLoaded', () => {
  renderQuestions();
  setupModeTabs();
  setupRecording();
  setupFeedback();
});

function setupModeTabs() {
  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
      document.querySelector('.mode-tab[data-mode="' + tab.dataset.mode + '"]').classList.add('active');
      document.getElementById('behavioral-questions').style.display = tab.dataset.mode === 'behavioral' ? 'block' : 'none';
      document.getElementById('system-questions').style.display = tab.dataset.mode === 'system' ? 'block' : 'none';
    });
  });
}

function renderQuestions() {
  const behavioralEl = document.getElementById('behavioral-questions');
  const systemEl = document.getElementById('system-questions');

  behavioralEl.innerHTML = DEMO_DATA.behavioralQuestions.map(q => `
    <div class="question-card" data-id="${q.id}" data-type="behavioral">
      <span class="category">${q.category}</span>
      <p>${q.question}</p>
    </div>
  `).join('');

  systemEl.innerHTML = DEMO_DATA.systemDesignQuestions.map(q => `
    <div class="question-card" data-id="${q.id}" data-type="system">
      <span class="category">System Design</span>
      <h4>${q.title}</h4>
      <p>${q.description}</p>
    </div>
  `).join('');

  document.querySelectorAll('.question-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.question-card').forEach(c => c.style.borderLeft = 'none');
      card.style.borderLeft = '4px solid var(--primary)';
      const type = card.dataset.type;
      const id = parseInt(card.dataset.id);
      selectedQuestion = type === 'behavioral'
        ? DEMO_DATA.behavioralQuestions.find(q => q.id === id)
        : DEMO_DATA.systemDesignQuestions.find(q => q.id === id);
      selectedQuestion.type = type;
    });
  });
}

function setupRecording() {
  const recordBtn = document.getElementById('recordBtn');
  const stopBtn = document.getElementById('stopBtn');
  const playbackBtn = document.getElementById('playbackBtn');
  const statusEl = document.getElementById('recordingStatus');

  recordBtn.addEventListener('click', async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size) audioChunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        recordedBlob = new Blob(audioChunks, { type: 'audio/webm' });
        playbackBtn.disabled = false;
        stream.getTracks().forEach(t => t.stop());
      };

      mediaRecorder.start();
      recordBtn.classList.add('recording');
      recordBtn.disabled = true;
      stopBtn.disabled = false;
      statusEl.textContent = 'Recording...';
    } catch (err) {
      statusEl.textContent = 'Microphone not available. Using simulated recording.';
      setTimeout(() => {
        recordedBlob = new Blob([], { type: 'audio/webm' });
        playbackBtn.disabled = false;
        recordBtn.classList.remove('recording');
        recordBtn.disabled = false;
        stopBtn.disabled = true;
        statusEl.textContent = 'Recording: Off (simulated)';
      }, 2000);
    }
  });

  stopBtn.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    recordBtn.classList.remove('recording');
    recordBtn.disabled = false;
    stopBtn.disabled = true;
    statusEl.textContent = 'Recording: Off';
  });

  playbackBtn.addEventListener('click', () => {
    if (!recordedBlob) return;
    const url = URL.createObjectURL(recordedBlob);
    const audio = document.getElementById('playbackAudio');
    audio.src = url;
    audio.play();
  });
}

function setupFeedback() {
  document.getElementById('submitResponse').addEventListener('click', () => {
    const panel = document.getElementById('feedbackPanel');
    const placeholder = document.getElementById('feedbackPlaceholder');

    if (!selectedQuestion) {
      placeholder.textContent = 'Please select a question first.';
      return;
    }

    placeholder.style.display = 'none';

    // Simulated AI feedback
    const score = 70 + Math.floor(Math.random() * 25);
    const feedback = generateSimulatedFeedback(selectedQuestion, score);

    const item = document.createElement('div');
    item.className = 'feedback-item score';
    item.innerHTML = `
      <strong>Score: ${score}/100</strong>
      <p style="margin-top: 0.5rem">${feedback}</p>
    `;
    panel.insertBefore(item, panel.firstChild);
  });
}

function generateSimulatedFeedback(question, score) {
  if (question.type === 'behavioral') {
    return `Good use of structure. Consider adding more specific metrics in your examples. ${question.sampleAnswer ? 'Tip: ' + question.sampleAnswer : ''}`;
  }
  return `Solid high-level approach. Consider diving deeper into scalability and trade-offs. Hints: ${question.hints ? question.hints[0] : ''}`;
}
