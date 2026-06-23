const LOADING_MSGS = [
  'Cross-referencing red flags with TikTok wisdom',
  'Calculating love-bomb trajectory',
  'Checking if they\'re "not like other exes"',
  'Measuring Instagram stalk depth',
  'Consulting the group chat consensus',
  'Running the psycho-to-sweet ratio',
];

let currentQ = 0;
let answers = [];

const $ = (sel) => document.querySelector(sel);
const screens = {
  landing: $('#screen-landing'),
  survey: $('#screen-survey'),
  loading: $('#screen-loading'),
  results: $('#screen-results'),
};

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  const cat = CATEGORIES[q.category];

  $('#question-counter').textContent = `${currentQ + 1} / ${QUESTIONS.length}`;
  $('#category-label').textContent = `${cat.emoji} ${cat.label}`;
  $('#question-text').textContent = q.text;
  $('#progress-bar').style.width = `${((currentQ + 1) / QUESTIONS.length) * 100}%`;

  const optsEl = $('#options');
  optsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option' + (answers[currentQ] === i ? ' selected' : '');
    btn.textContent = opt.label;
    btn.addEventListener('click', () => selectOption(i));
    optsEl.appendChild(btn);
  });

  $('#btn-back').disabled = currentQ === 0;
  $('#btn-next').disabled = answers[currentQ] === undefined;
  $('#btn-next').textContent = currentQ === QUESTIONS.length - 1 ? 'Get Verdict →' : 'Next →';
}

function selectOption(idx) {
  answers[currentQ] = idx;
  document.querySelectorAll('.option').forEach((el, i) => {
    el.classList.toggle('selected', i === idx);
  });
  $('#btn-next').disabled = false;
}

async function submitSurvey() {
  showScreen('loading');
  let msgIdx = 0;
  const msgInterval = setInterval(() => {
    msgIdx = (msgIdx + 1) % LOADING_MSGS.length;
    $('#loading-msg').textContent = LOADING_MSGS[msgIdx];
  }, 1800);

  const scores = scoreAnswers(answers);
  const payload = {
    answers: answers.map((idx, qIdx) => ({
      question: QUESTIONS[qIdx].text,
      answer: QUESTIONS[qIdx].options[idx].label,
      category: QUESTIONS[qIdx].category,
    })),
    scores,
  };

  let analysis;
  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      analysis = await res.json();
    }
  } catch {
    /* offline — use client fallback */
  }

  if (!analysis) {
    analysis = localAnalysis(payload);
  }

  clearInterval(msgInterval);
  renderResults(scores, analysis);
  showScreen('results');
}

function localAnalysis(payload) {
  const { scores, answers: ans } = payload;
  const bullets = [];
  if (scores.flags >= 8) bullets.push('That\'s a lot of red flags for one person.');
  if (scores.psychoPct >= 50) bullets.push('The intensity is giving main-character-in-a-thriller.');
  if (scores.sweetPct >= 60) bullets.push('The sweetness might be genuine — or strategic.');
  scores.flagged.slice(0, 3).forEach((f) => {
    bullets.push(`"${f.answer}" — yeah, that\'s a 🚩`);
  });
  if (bullets.length === 0) bullets.push('Honestly? No major alarm bells. Proceed with normal caution.');

  const quotes = [
    '"She\'s sweet but a psycho" — Ava Max, and possibly your situation.',
    '"Trust actions, not aesthetics." — Every friend who\'s been burned.',
    '"If everyone is crazy, maybe you\'re the common denominator." — Therapy, eventually.',
    '"Run like your phone is at 1%." — The group chat, unanimously.',
  ];

  return {
    summary: buildLocalSummary(scores),
    bullets,
    quote: quotes[Math.floor(Math.random() * quotes.length)],
    source: 'local',
  };
}

function buildLocalSummary(scores) {
  const { sweetPct, psychoPct, flags } = scores;
  if (psychoPct >= 60) {
    return `With a ${psychoPct}% psycho score and ${flags} red flags, this date is serving unhinged energy with a sugar coating. The sweet ${sweetPct}% might just be the bait.`;
  }
  if (psychoPct >= 35 && sweetPct >= 35) {
    return `Classic sweet-but-psycho territory: ${sweetPct}% sweet, ${psychoPct}% psycho. You're getting butterflies AND anxiety. That's not a vibe, that's a warning label.`;
  }
  if (sweetPct >= 60) {
    return `At ${sweetPct}% sweet and only ${psychoPct}% psycho, they might actually be a catch. ${flags} red flags is manageable — keep your eyes open anyway.`;
  }
  return `Mixed signals detected: ${sweetPct}% sweet, ${psychoPct}% psycho, ${flags} red flags. Your gut already knows — this app just confirmed it.`;
}

function renderResults(scores, analysis) {
  const { sweetPct, psychoPct, flags, flagged, verdict } = scores;

  const badgeEl = $('#verdict-badge');
  badgeEl.textContent = `${verdict.emoji} ${verdict.badge}`;
  badgeEl.className = 'verdict-badge ' + (
    psychoPct >= 50 ? 'danger' : psychoPct >= 30 ? 'mixed' : 'sweet'
  );

  $('#verdict-title').textContent = verdict.title;

  requestAnimationFrame(() => {
    $('#sweet-meter').style.width = sweetPct + '%';
    $('#psycho-meter').style.width = psychoPct + '%';
  });
  $('#sweet-pct').textContent = sweetPct + '%';
  $('#psycho-pct').textContent = psychoPct + '%';

  $('#red-flag-count').textContent =
    flags === 0
      ? '✨ Zero red flags detected. Suspiciously clean.'
      : `🚩 ${flags} red flag${flags === 1 ? '' : 's'} detected`;

  $('#ai-summary').textContent = analysis.summary;
  const bulletsEl = $('#ai-bullets');
  bulletsEl.innerHTML = '';
  (analysis.bullets || []).forEach((b) => {
    const li = document.createElement('li');
    li.textContent = b;
    bulletsEl.appendChild(li);
  });
  $('#ai-quote').textContent = analysis.quote || '';

  const breakdownEl = $('#flag-breakdown');
  if (flagged.length > 0) {
    breakdownEl.innerHTML = '<h3>Top Red Flags</h3>';
    flagged.forEach((f) => {
      const div = document.createElement('div');
      div.className = 'flag-item';
      div.innerHTML = `<strong>Severity ${f.severity}/3</strong>${f.answer}`;
      breakdownEl.appendChild(div);
    });
  } else {
    breakdownEl.innerHTML = '';
  }

  window._lastResults = { scores, analysis, verdict };
}

function copyResults() {
  const r = window._lastResults;
  if (!r) return;
  const text = [
    'Sweet but Psycho — Red Flag Date Survey',
    '',
    `${r.verdict.emoji} ${r.verdict.badge}`,
    r.verdict.title,
    '',
    `Sweet: ${r.scores.sweetPct}% | Psycho: ${r.scores.psychoPct}%`,
    `Red flags: ${r.scores.flags}`,
    '',
    r.analysis.summary,
    '',
    r.analysis.quote,
  ].join('\n');

  navigator.clipboard.writeText(text).then(() => {
    const btn = $('#btn-share');
    const orig = btn.textContent;
    btn.textContent = 'Copied! 📋';
    setTimeout(() => { btn.textContent = orig; }, 2000);
  });
}

function reset() {
  currentQ = 0;
  answers = [];
  showScreen('landing');
}

$('#btn-start').addEventListener('click', () => {
  showScreen('survey');
  renderQuestion();
});

$('#btn-back').addEventListener('click', () => {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
});

$('#btn-next').addEventListener('click', () => {
  if (answers[currentQ] === undefined) return;
  if (currentQ < QUESTIONS.length - 1) {
    currentQ++;
    renderQuestion();
  } else {
    submitSurvey();
  }
});

$('#btn-restart').addEventListener('click', reset);
$('#btn-share').addEventListener('click', copyResults);