import { Moon, Wind, Zap, AlertTriangle } from 'lucide-react';

const sleepTips = [
  { emoji: '📵', tip: 'Phone down 30 minutes before bed', why: 'Blue light suppresses melatonin — your sleep hormone.' },
  { emoji: '🌡️', tip: 'Keep your room cool (16–19°C)', why: 'Your body temperature drops to initiate sleep. A cool room helps this happen faster.' },
  { emoji: '⏰', tip: 'Go to bed at the same time each night', why: 'Your circadian rhythm is a clock. Consistency trains it to work for you.' },
  { emoji: '😴', tip: 'Take magnesium glycinate before bed', why: '200–400mg helps you fall asleep faster and improves deep sleep quality.' },
  { emoji: '☕', tip: 'Cut caffeine by 2pm', why: 'Caffeine has a half-life of ~6 hours. A 3pm coffee is still half-active at 9pm.' },
  { emoji: '🌙', tip: 'Target 7–9 hours. Non-negotiable.', why: 'Poor sleep increases hunger hormones and drives fat storage. You cannot out-train bad sleep.' },
];

const stressTips = [
  { emoji: '🌳', tip: '10-minute walk outside daily', why: 'Natural light and movement lower cortisol more effectively than most stress interventions.' },
  { emoji: '🙅', tip: 'Say no to things that drain you', why: 'Energy is finite. Protecting it is not selfish — it is strategic.' },
  { emoji: '📓', tip: 'Write down 3 things you did well today', why: 'Shifts your brain from threat-scanning to positive reinforcement. Takes 2 minutes.' },
  { emoji: '🧘', tip: 'Box breathing when you feel overwhelmed', why: 'Inhale 4s, hold 4s, exhale 4s, hold 4s. Activates your parasympathetic nervous system in minutes.' },
  { emoji: '🚫', tip: 'Stop trying to be perfect', why: 'Perfectionism is just anxiety with a productivity costume. Progress beats perfection every time.' },
];

function TipCard({ emoji, tip, why }) {
  return (
    <div className="border border-gray-100 rounded-xl p-3 flex gap-3">
      <span className="text-xl shrink-0">{emoji}</span>
      <div>
        <div className="text-sm font-semibold text-gray-800">{tip}</div>
        <div className="text-xs text-gray-500 mt-1 leading-relaxed">{why}</div>
      </div>
    </div>
  );
}

export default function SleepStress() {
  return (
    <div className="p-4 space-y-4">
      <div className="pt-2">
        <h1 className="font-serif text-2xl text-gray-900">Sleep & Stress</h1>
        <p className="text-sm text-gray-500 mt-0.5">The most overlooked variables in fat loss.</p>
      </div>

      {/* Why it matters */}
      <div className="bg-indigo-600 rounded-2xl p-4 text-white space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-yellow-300 shrink-0" />
          <p className="text-sm font-semibold">You can eat perfectly and still stall</p>
        </div>
        <p className="text-white/80 text-sm leading-relaxed">
          Poor sleep and chronic stress both raise cortisol. High cortisol tells your body to store fat — especially around the belly — and makes you hungrier, crave sugar, and have less willpower.
        </p>
      </div>

      {/* Sleep effects */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Moon size={18} className="text-indigo-500" />
          <h2 className="font-semibold text-gray-800 text-base">What poor sleep does to you</h2>
        </div>
        <div className="space-y-2">
          {[
            { icon: '📈', text: 'Increases ghrelin — your hunger hormone' },
            { icon: '📉', text: 'Decreases leptin — your fullness hormone' },
            { icon: '🍩', text: 'You crave carbs, sugar, and high-fat foods' },
            { icon: '😤', text: 'Higher cortisol — promotes belly fat storage' },
            { icon: '💪', text: 'Worse muscle recovery and performance' },
          ].map((item) => (
            <div key={item.text} className="flex items-start gap-2 py-1.5 border-b border-gray-50 last:border-0">
              <span className="text-base shrink-0">{item.icon}</span>
              <span className="text-sm text-gray-700">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sleep tips */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Moon size={18} className="text-indigo-500" />
          <h2 className="font-semibold text-gray-800 text-base">Better sleep — what actually works</h2>
        </div>
        <div className="space-y-2">
          {sleepTips.map((t) => <TipCard key={t.tip} {...t} />)}
        </div>
      </div>

      {/* Stress tips */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Wind size={18} className="text-green-500" />
          <h2 className="font-semibold text-gray-800 text-base">Managing stress</h2>
        </div>
        <div className="space-y-2">
          {stressTips.map((t) => <TipCard key={t.tip} {...t} />)}
        </div>
      </div>

      {/* Cortisol fact */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
        <div className="flex items-start gap-2">
          <Zap size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-1">The cortisol-belly fat connection</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Chronic stress = chronic cortisol = fat retention, particularly around the abdomen. No amount of training or dieting overcomes a chronically stressed body. Sleep and stress management are not soft recommendations — they are part of the plan.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="text-brand-600 font-medium hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
