const CATEGORIES = {
  vibes: { label: 'First Impressions', emoji: '✨' },
  comms: { label: 'Communication', emoji: '💬' },
  boundaries: { label: 'Boundaries', emoji: '🚧' },
  social: { label: 'Social Media', emoji: '📱' },
  past: { label: 'The Ex Files', emoji: '📂' },
  intensity: { label: 'Intensity Check', emoji: '🔥' },
};

const QUESTIONS = [
  {
    id: 'flowers',
    category: 'vibes',
    text: 'They showed up to the first date with...',
    options: [
      { label: 'Flowers and remembered your coffee order', sweet: 3, psycho: 0, flags: 0 },
      { label: 'A cute little gift — nothing crazy', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Just themselves, which is fine honestly', sweet: 1, psycho: 0, flags: 0 },
      { label: 'A printed screenshot of your Instagram', sweet: 0, psycho: 2, flags: 2 },
      { label: 'A "surprise" trip itinerary for next weekend', sweet: 1, psycho: 3, flags: 2 },
    ],
  },
  {
    id: 'text_speed',
    category: 'comms',
    text: 'How fast do they reply to your texts?',
    options: [
      { label: 'Normal human speed — hours, not seconds', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Pretty quick but they have a life', sweet: 1, psycho: 0, flags: 0 },
      { label: 'Instant. Every. Single. Time.', sweet: 1, psycho: 2, flags: 1 },
      { label: 'Triple-texts if you don\'t reply in 10 minutes', sweet: 0, psycho: 3, flags: 2 },
      { label: 'Randomly ghosts for days then "u up?" at 2am', sweet: 0, psycho: 2, flags: 2 },
    ],
  },
  {
    id: 'ex_talk',
    category: 'past',
    text: 'When their ex comes up in conversation...',
    options: [
      { label: 'Brief, mature mention — they\'ve moved on', sweet: 2, psycho: 0, flags: 0 },
      { label: 'They don\'t really talk about exes (healthy)', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Long rant about how "crazy" every ex was', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They still text their ex "as friends"', sweet: 0, psycho: 1, flags: 1 },
      { label: 'They have their ex\'s name tattooed "ironically"', sweet: 0, psycho: 3, flags: 3 },
    ],
  },
  {
    id: 'instagram',
    category: 'social',
    text: 'Their Instagram presence is...',
    options: [
      { label: 'Private, normal, maybe a dog pic', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Aesthetic but not unhinged', sweet: 1, psycho: 0, flags: 0 },
      { label: 'Couple-content ready on date two', sweet: 0, psycho: 2, flags: 2 },
      { label: 'Cryptic breakup quotes and thirst traps', sweet: 0, psycho: 2, flags: 1 },
      { label: 'They already posted you without asking', sweet: 0, psycho: 3, flags: 3 },
    ],
  },
  {
    id: 'plans',
    category: 'vibes',
    text: 'Planning a second date feels like...',
    options: [
      { label: 'Easy — you both suggest things, it flows', sweet: 3, psycho: 0, flags: 0 },
      { label: 'They\'re keen but not pushy', sweet: 2, psycho: 0, flags: 0 },
      { label: 'They\'ve already booked a restaurant for 6 months out', sweet: 0, psycho: 2, flags: 1 },
      { label: 'They get moody if you\'re not free their exact times', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They\'ve named your future children over appetizers', sweet: 1, psycho: 3, flags: 2 },
    ],
  },
  {
    id: 'jealousy',
    category: 'boundaries',
    text: 'You mention a friend of the gender they\'re into...',
    options: [
      { label: 'They ask about your friend like a normal person', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Mild curiosity, no weirdness', sweet: 1, psycho: 0, flags: 0 },
      { label: '"Lol who is that" with suspicious energy', sweet: 0, psycho: 1, flags: 1 },
      { label: 'They go quiet and get passive-aggressive', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They\'ve already stalked your friend\'s LinkedIn', sweet: 0, psycho: 3, flags: 3 },
    ],
  },
  {
    id: 'love_bomb',
    category: 'intensity',
    text: 'By date three, they\'ve said...',
    options: [
      { label: '"I really like spending time with you"', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Nothing too intense — pacing feels right', sweet: 2, psycho: 0, flags: 0 },
      { label: '"I\'ve never felt this way before"', sweet: 1, psycho: 2, flags: 1 },
      { label: '"You\'re my soulmate" (dead serious)', sweet: 0, psycho: 3, flags: 2 },
      { label: '"I love you" and meant it', sweet: 0, psycho: 3, flags: 3 },
    ],
  },
  {
    id: 'phone',
    category: 'boundaries',
    text: 'Their phone around you is...',
    options: [
      { label: 'Face-down sometimes, open sometimes — chill', sweet: 2, psycho: 0, flags: 0 },
      { label: 'They\'re present and not glued to it', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Always face-down, always buzzing', sweet: 0, psycho: 1, flags: 1 },
      { label: 'They snatch it away if you glance over', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They offered you their passcode on date one', sweet: 1, psycho: 2, flags: 1 },
    ],
  },
  {
    id: 'friends',
    category: 'social',
    text: 'Meeting their friends would be...',
    options: [
      { label: 'Natural when the time is right', sweet: 2, psycho: 0, flags: 0 },
      { label: 'They\'ve mentioned it casually — no pressure', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Already scheduled for this weekend, non-negotiable', sweet: 0, psycho: 2, flags: 1 },
      { label: 'Weird — their friends already follow you online', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They say their friends "wouldn\'t understand us"', sweet: 0, psycho: 2, flags: 2 },
    ],
  },
  {
    id: 'conflict',
    category: 'comms',
    text: 'You disagree about something small...',
    options: [
      { label: 'They listen, joke, move on — healthy', sweet: 3, psycho: 0, flags: 0 },
      { label: 'A little tense but they recover', sweet: 1, psycho: 0, flags: 0 },
      { label: 'They need to "win" the argument', sweet: 0, psycho: 2, flags: 1 },
      { label: 'Silent treatment for hours', sweet: 0, psycho: 2, flags: 2 },
      { label: 'They cry and say you\'re "just like their ex"', sweet: 0, psycho: 3, flags: 2 },
    ],
  },
  {
    id: 'future',
    category: 'intensity',
    text: 'They talk about the future...',
    options: [
      { label: 'Light hypotheticals — fun, not heavy', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Rarely, which is honestly refreshing', sweet: 1, psycho: 0, flags: 0 },
      { label: 'Every conversation ends in "our apartment"', sweet: 0, psycho: 2, flags: 1 },
      { label: 'They\'ve picked baby names. Plural.', sweet: 0, psycho: 3, flags: 2 },
      { label: 'They have a Pinterest board titled "Us Forever"', sweet: 1, psycho: 3, flags: 2 },
    ],
  },
  {
    id: 'gut',
    category: 'vibes',
    text: 'Your gut feeling after hanging out is...',
    options: [
      { label: 'Warm, excited, genuinely happy', sweet: 3, psycho: 0, flags: 0 },
      { label: 'Pretty good — a few quirks but fine', sweet: 2, psycho: 0, flags: 0 },
      { label: 'Thrilled but also slightly breathless (not in a good way)', sweet: 1, psycho: 2, flags: 1 },
      { label: 'Exhausted from the emotional rollercoaster', sweet: 0, psycho: 2, flags: 2 },
      { label: 'You need to lie down and text your group chat', sweet: 0, psycho: 1, flags: 1 },
    ],
  },
];

const VERDICTS = [
  { minSweet: 70, maxPsycho: 20, badge: 'Certified Cinnamon Roll', title: 'They\'re Sweet. Like, Suspiciously Sweet.', emoji: '🍯' },
  { minSweet: 50, maxPsycho: 35, badge: 'Soft Launch Material', title: 'Mostly Sweet with a Sprinkle of Chaos', emoji: '💕' },
  { minSweet: 35, maxPsycho: 50, badge: 'Walking Plot Twist', title: 'Sweet but Psycho — Literally', emoji: '🎀' },
  { minSweet: 20, maxPsycho: 65, badge: 'Red Flag Parade', title: 'The Sweetness Is a Distraction Tactic', emoji: '🚩' },
  { minSweet: 0, maxPsycho: 100, badge: 'Run. Then Block.', title: 'This Is a Documentary, Not a Date', emoji: '💀' },
];

function scoreAnswers(answers) {
  let sweet = 0;
  let psycho = 0;
  let flags = 0;
  const maxSweet = QUESTIONS.length * 3;
  const maxPsycho = QUESTIONS.length * 3;
  const flagged = [];

  answers.forEach((answerIdx, qIdx) => {
    const q = QUESTIONS[qIdx];
    const opt = q.options[answerIdx];
    sweet += opt.sweet;
    psycho += opt.psycho;
    flags += opt.flags;
    if (opt.flags >= 2) {
      flagged.push({ question: q.text, answer: opt.label, severity: opt.flags });
    }
  });

  const sweetPct = Math.round((sweet / maxSweet) * 100);
  const psychoPct = Math.round((psycho / maxPsycho) * 100);

  let verdict = VERDICTS[VERDICTS.length - 1];
  for (const v of VERDICTS) {
    if (sweetPct >= v.minSweet && psychoPct <= v.maxPsycho) {
      verdict = v;
      break;
    }
  }
  if (psychoPct >= 60) verdict = VERDICTS[4];
  else if (psychoPct >= 45 && sweetPct < 50) verdict = VERDICTS[3];
  else if (psychoPct >= 30 && sweetPct >= 35) verdict = VERDICTS[2];

  return { sweetPct, psychoPct, flags, flagged, verdict };
}