export const sessions = [
  {
    id: 'A',
    label: 'Session A',
    focus: 'Push + Core',
    emoji: '💪',
    duration: '30–40 min',
    exercises: [
      { name: 'Push-ups or Dumbbell Chest Press', sets: 3, reps: '10', tip: 'Keep elbows at 45°. Scale to knee push-ups if needed.' },
      { name: 'Dumbbell Shoulder Press', sets: 3, reps: '10', tip: 'Press overhead without flaring your ribs. Control the descent.' },
      { name: 'Tricep Dips or Dumbbell Kickbacks', sets: 3, reps: '12', tip: 'Full extension at the top. Go slow on the way down.' },
      { name: 'Plank', sets: 3, reps: '30–45 sec', tip: 'Squeeze your glutes and brace your core. Do not let your hips sag.' },
    ],
  },
  {
    id: 'B',
    label: 'Session B',
    focus: 'Pull + Core',
    emoji: '🔙',
    duration: '30–40 min',
    exercises: [
      { name: 'Dumbbell Rows', sets: 3, reps: '10 each arm', tip: 'Drive your elbow back and up. Keep your spine neutral.' },
      { name: 'Lat Pulldown or Resistance Band Pull-Apart', sets: 3, reps: '12', tip: 'Think about pulling your elbows to your pockets.' },
      { name: 'Bicep Curls', sets: 3, reps: '12', tip: 'Full range of motion. Avoid swinging your body.' },
      { name: 'Dead Bug', sets: 3, reps: '10 each side', tip: 'Press your lower back into the floor. Move slowly and controlled.' },
    ],
  },
  {
    id: 'C',
    label: 'Session C',
    focus: 'Lower Body',
    emoji: '🦵',
    duration: '30–40 min',
    exercises: [
      { name: 'Squats (bodyweight or goblet)', sets: 3, reps: '12', tip: 'Chest tall, knees track over toes. Break at hips first.' },
      { name: 'Romanian Deadlift', sets: 3, reps: '10', tip: 'Hinge at the hips, soft knee bend. Feel the stretch in your hamstrings.' },
      { name: 'Hip Thrusts', sets: 3, reps: '12', tip: 'Drive through your heels. Squeeze at the top for 1 second.' },
      { name: 'Walking Lunges', sets: 3, reps: '10 each leg', tip: 'Long stride, back knee hovers near the floor. Keep your torso upright.' },
    ],
  },
];

export const neatTips = [
  { icon: '🪜', tip: 'Take the stairs instead of the lift' },
  { icon: '📞', tip: 'Walk while on phone calls' },
  { icon: '🚗', tip: 'Park further from the entrance' },
  { icon: '🛒', tip: 'Walk to local shops when possible' },
  { icon: '🧹', tip: 'Housework counts — turn it up and move' },
  { icon: '🎯', tip: 'Target 7,000–10,000 steps per day' },
];

export const weekSchedule = [
  { day: 'Mon', session: 'A', label: 'Push + Core' },
  { day: 'Tue', session: null, label: 'Rest / Walk' },
  { day: 'Wed', session: 'B', label: 'Pull + Core' },
  { day: 'Thu', session: null, label: 'Rest / Walk' },
  { day: 'Fri', session: 'C', label: 'Lower Body' },
  { day: 'Sat', session: null, label: 'Active Rest' },
  { day: 'Sun', session: null, label: 'Rest' },
];
