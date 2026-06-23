const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3848;
const ROOT = __dirname;
const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString()));
    req.on('error', reject);
  });
}

async function analyzeWithGrok(payload) {
  const apiKey = process.env.XAI_API_KEY || process.env.GROK_CODE_XAI_API_KEY;
  if (!apiKey) return null;

  const { answers, scores } = payload;
  const answerList = answers
    .map((a) => `- ${a.question}\n  → ${a.answer}`)
    .join('\n');

  const prompt = `You are a witty, sassy dating coach AI for a fun app called "Sweet but Psycho". Analyze these survey answers about someone's date.

Survey answers:
${answerList}

Computed scores: Sweet ${scores.sweetPct}%, Psycho ${scores.psychoPct}%, Red flags: ${scores.flags}

Respond ONLY with valid JSON (no markdown) in this exact shape:
{
  "summary": "2-3 sentence punchy verdict mixing humor and real insight",
  "bullets": ["3-4 specific observations referencing their actual answers, with emoji"],
  "quote": "one sassy one-liner quote, like a song lyric or meme"
}

Be entertaining but not cruel. Reference their specific answers. Keep it PG-13.`;

  const res = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'grok-3-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.85,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    console.error('Grok API error:', res.status, await res.text());
    return null;
  }

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content || '';
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    return { ...parsed, source: 'grok' };
  } catch {
    return null;
  }
}

function localAnalysis(payload) {
  const { scores, answers } = payload;
  const bullets = [];

  if (scores.flags >= 8) bullets.push('🚩 That\'s a marching band of red flags, not a date.');
  if (scores.psychoPct >= 50) bullets.push('🔥 The intensity is giving season finale energy.');
  if (scores.sweetPct >= 60 && scores.psychoPct < 25) {
    bullets.push('🍯 Genuinely sweet vibes — rare specimen detected.');
  }

  scores.flagged.slice(0, 3).forEach((f) => {
    bullets.push(`🚩 "${f.answer}" — the audacity.`);
  });

  const spicy = answers.filter((a) =>
    a.answer.includes('soulmate') ||
    a.answer.includes('Instagram') ||
    a.answer.includes('tattooed') ||
    a.answer.includes('love you')
  );
  spicy.slice(0, 2).forEach((a) => {
    bullets.push(`👀 Re: "${a.answer}" — pace yourself or run.`);
  });

  if (bullets.length === 0) {
    bullets.push('✨ No major chaos detected. Boring? Or healthy? You decide.');
  }

  let summary;
  if (scores.psychoPct >= 60) {
    summary = `${scores.psychoPct}% psycho with ${scores.flags} red flags? Bestie, this isn't a love story — it's a limited series. The ${scores.sweetPct}% sweetness is the plot twist that keeps you watching.`;
  } else if (scores.psychoPct >= 35) {
    summary = `Sweet but Psycho confirmed: ${scores.sweetPct}% sugar, ${scores.psychoPct}% chaos. You're getting "she'll bring you flowers then key your car" energy. Proceed with popcorn and boundaries.`;
  } else if (scores.sweetPct >= 60) {
    summary = `At ${scores.sweetPct}% sweet, they might actually be worth a second date. Only ${scores.psychoPct}% psycho and ${scores.flags} flags — that's practically angelic in 2026.`;
  } else {
    summary = `Mixed bag: ${scores.sweetPct}% sweet, ${scores.psychoPct}% psycho. Not a disaster, not a dream — just dating in the wild. Trust the vibe, verify with time.`;
  }

  const quotes = [
    '"Sweet but a psycho, yeah" — Ava Max, prophet of your love life.',
    '"If it feels like a rollercoaster, you\'re not on a date — you\'re on a ride."',
    '"Love bombing is just arson with compliments."',
    '"Your gut texted your brain. Listen."',
  ];

  return {
    summary,
    bullets: bullets.slice(0, 4),
    quote: quotes[Math.floor(Math.random() * quotes.length)],
    source: 'local',
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === '/api/analyze' && req.method === 'POST') {
    try {
      const body = await readBody(req);
      const payload = JSON.parse(body);
      let analysis = await analyzeWithGrok(payload);
      if (!analysis) analysis = localAnalysis(payload);

      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      });
      res.end(JSON.stringify(analysis));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Analysis failed' }));
    }
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  let filePath = path.join(ROOT, url.pathname === '/' ? 'index.html' : url.pathname);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Nope');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  const hasKey = !!(process.env.XAI_API_KEY || process.env.GROK_CODE_XAI_API_KEY);
  console.log(`Sweet but Psycho running at http://localhost:${PORT}`);
  console.log(hasKey ? 'Grok AI enabled 🤖' : 'Local AI mode (set XAI_API_KEY for Grok)');
});