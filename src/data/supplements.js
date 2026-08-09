export const supplements = [
  {
    emoji: '💪',
    name: 'Creatine Monohydrate',
    dose: '5g per day',
    why: 'Preserves and builds muscle, improves strength. No loading phase required. One of the most researched supplements that exists.',
    timing: 'Any time — consistency matters more than timing',
    worth: true,
  },
  {
    emoji: '🥤',
    name: 'Protein Powder',
    dose: 'As needed to hit your daily target',
    why: 'Not magic — just a convenient way to hit your protein goal on busy days. Whey is fast-absorbing; casein is slower (good before bed).',
    timing: 'Post-workout or as a snack',
    worth: true,
  },
  {
    emoji: '☀️',
    name: 'Vitamin D3',
    dose: '1,000–2,000 IU per day',
    why: 'Most people are deficient, especially in the UK and northern Europe. Supports energy, mood, immune function, and hormone balance.',
    timing: 'With a meal (it is fat-soluble)',
    worth: true,
  },
  {
    emoji: '😴',
    name: 'Magnesium Glycinate',
    dose: '200–400mg before bed',
    why: 'Improves sleep quality and reduces stress. The glycinate form is gentle on digestion and well-absorbed.',
    timing: '30–60 minutes before bed',
    worth: true,
  },
  {
    emoji: '🐟',
    name: 'Omega-3 Fish Oil',
    dose: '1–2g EPA/DHA per day',
    why: 'Reduces inflammation, supports joint health, and may help with mood and brain function. Especially valuable if you do not eat oily fish regularly.',
    timing: 'With a meal',
    worth: true,
  },
];

export const toSkip = [
  { name: 'Fat burners', reason: 'Largely ineffective and potentially unsafe. Any effect is from caffeine alone.' },
  { name: 'Detox teas', reason: 'They do not detox anything. Your liver does that. These are expensive laxatives.' },
  { name: 'Meal replacement shakes (marketed for weight loss)', reason: 'Usually low in protein and high in sugar. A proper meal beats them every time.' },
  { name: 'Appetite suppressants', reason: 'Do not fix the underlying habits. Create dependency and rebound hunger.' },
];
