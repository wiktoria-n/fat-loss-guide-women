export const foodGroups = [
  {
    id: 'protein',
    label: 'Protein',
    subtitle: 'Your most important macro',
    emoji: '🥩',
    color: 'bg-red-50 border-red-200',
    headerColor: 'bg-brand-600 text-white',
    items: [
      { emoji: '🍗', name: 'Chicken breast' },
      { emoji: '🦃', name: 'Turkey mince' },
      { emoji: '🐟', name: 'White fish & tuna' },
      { emoji: '🥚', name: 'Eggs' },
      { emoji: '🫙', name: 'Greek yoghurt (plain, 0% fat)' },
      { emoji: '🧀', name: 'Cottage cheese' },
      { emoji: '🥤', name: 'Protein shakes' },
    ],
  },
  {
    id: 'veggies',
    label: 'Vegetables',
    subtitle: 'Fill your plate',
    emoji: '🥦',
    color: 'bg-green-50 border-green-200',
    headerColor: 'bg-green-600 text-white',
    items: [
      { emoji: '🥦', name: 'Broccoli' },
      { emoji: '🌿', name: 'Spinach' },
      { emoji: '🫛', name: 'Courgette' },
      { emoji: '🥒', name: 'Cucumber' },
      { emoji: '🫑', name: 'Peppers' },
      { emoji: '🫘', name: 'Green beans' },
      { emoji: '🥬', name: 'Salad leaves' },
    ],
  },
  {
    id: 'carbs',
    label: 'Carbs',
    subtitle: 'Fuel, not the enemy',
    emoji: '🍚',
    color: 'bg-amber-50 border-amber-200',
    headerColor: 'bg-amber-500 text-white',
    items: [
      { emoji: '🍚', name: 'Rice' },
      { emoji: '🌾', name: 'Oats' },
      { emoji: '🍠', name: 'Sweet potato' },
      { emoji: '🥔', name: 'White potato' },
      { emoji: '🍞', name: 'Wholegrain bread' },
      { emoji: '🍌', name: 'Fruit' },
    ],
  },
  {
    id: 'fats',
    label: 'Fats',
    subtitle: 'Keep them moderate',
    emoji: '🥑',
    color: 'bg-yellow-50 border-yellow-200',
    headerColor: 'bg-yellow-500 text-white',
    items: [
      { emoji: '🫒', name: 'Olive oil' },
      { emoji: '🥑', name: 'Avocado' },
      { emoji: '🥚', name: 'Eggs (yolk)' },
      { emoji: '🥜', name: 'Nuts (small portions)' },
    ],
  },
];

export const proteinExamples = [
  { food: 'Greek yoghurt (0% fat)', protein: '~17g', emoji: '🫙' },
  { food: '2 eggs + 2 egg whites', protein: '~20g', emoji: '🥚' },
  { food: '150g chicken breast', protein: '~45g', emoji: '🍗' },
  { food: '1 scoop protein shake', protein: '~25g', emoji: '🥤' },
  { food: '100g cottage cheese', protein: '~11g', emoji: '🧀' },
  { food: '150g white fish', protein: '~30g', emoji: '🐟' },
];

export const toReduce = [
  { emoji: '🍺', item: 'Alcohol', reason: 'Liquid calories add up fast and lower your willpower around food' },
  { emoji: '🍪', item: 'Processed snacks', reason: 'Not because they are "bad" — because they are easy to overeat' },
  { emoji: '🥫', item: 'Sauces and dressings', reason: 'Hidden calorie bombs — measure them or swap for low-cal options' },
];

export const plateSections = [
  { emoji: '🥩', label: 'Protein', size: 'Palm-sized', color: 'bg-red-100 text-red-700' },
  { emoji: '🥦', label: 'Vegetables', size: 'Fist-sized or more', color: 'bg-green-100 text-green-700' },
  { emoji: '🍚', label: 'Carbs', size: 'Cupped hand', color: 'bg-amber-100 text-amber-700' },
  { emoji: '🥑', label: 'Fats', size: 'Thumb-sized', color: 'bg-yellow-100 text-yellow-700' },
];
