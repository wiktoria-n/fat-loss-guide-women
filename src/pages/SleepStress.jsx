import { Moon, Wind, Zap } from 'lucide-react';

const sleepTips = [
  { emoji: '📵', tip: 'Phone down 30 minutes before bed',    why: 'Blue light suppresses melatonin — your sleep hormone.' },
  { emoji: '🌡️', tip: 'Keep your room cool (16–19°C)',       why: 'Your body temperature drops to initiate sleep. A cool room helps this happen faster.' },
  { emoji: '⏰', tip: 'Same bedtime every night',             why: 'Your circadian rhythm is a clock. Consistency trains it to work for you.' },
  { emoji: '😴', tip: 'Magnesium glycinate before bed',       why: '200–400mg helps you fall asleep faster and improves deep sleep quality.' },
  { emoji: '☕', tip: 'Cut caffeine by 2pm',                  why: 'Caffeine has a half-life of ~6 hours. A 3pm coffee is still half-active at 9pm.' },
  { emoji: '🌙', tip: 'Target 7–9 hours. Non-negotiable.',   why: 'Poor sleep increases hunger hormones and drives fat storage. You cannot out-train bad sleep.' },
];

const stressTips = [
  { emoji: '🌳', tip: '10-minute walk outside daily',         why: 'Natural light and movement lower cortisol more effectively than most stress interventions.' },
  { emoji: '🙅', tip: 'Say no to things that drain you',      why: 'Energy is finite. Protecting it is not selfish — it is strategic.' },
  { emoji: '📓', tip: '3 things you did well today',          why: 'Shifts your brain from threat-scanning to positive reinforcement. Takes 2 minutes.' },
  { emoji: '🧘', tip: 'Box breathing when overwhelmed',       why: 'Inhale 4s, hold 4s, exhale 4s, hold 4s. Activates your parasympathetic nervous system.' },
  { emoji: '🚫', tip: 'Stop trying to be perfect',            why: 'Perfectionism is just anxiety with a productivity costume. Progress beats perfection.' },
];

function TipCard({ emoji, tip, why }) {
  return (
    <div className="bg-[#F5F5F5] rounded-2xl p-3 flex gap-3">
      <span className="text-xl shrink-0">{emoji}</span>
      <div>
        <div className="text-sm font-semibold text-dark">{tip}</div>
        <div className="text-xs text-gray-400 mt-1 leading-relaxed">{why}</div>
      </div>
    </div>
  );
}

export default function SleepStress() {
  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="pt-1">
        <h1 className="font-bold text-dark text-2xl">Sleep & Stress</h1>
        <p className="text-sm text-gray-400 mt-0.5">The most overlooked variables in fat loss.</p>
      </div>

      <div className="bg-accent rounded-4xl px-5 py-4">
        <p className="text-dark font-bold text-sm mb-1">You can eat perfectly and still stall</p>
        <p className="text-dark/70 text-sm leading-relaxed">
          Poor sleep and chronic stress both raise cortisol. High cortisol tells your body to store fat — especially around the belly — and makes you hungrier and crave sugar.
        </p>
      </div>

      {/* What poor sleep does */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Moon size={18} className="text-dark" />
          <h2 className="font-bold text-dark text-base">What poor sleep does to you</h2>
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
              <span className="text-sm text-dark">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sleep tips */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Moon size={18} className="text-dark" />
          <h2 className="font-bold text-dark text-base">Better sleep — what works</h2>
        </div>
        <div className="space-y-2">
          {sleepTips.map((t) => <TipCard key={t.tip} {...t} />)}
        </div>
      </div>

      {/* Stress tips */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Wind size={18} className="text-dark" />
          <h2 className="font-bold text-dark text-base">Managing stress</h2>
        </div>
        <div className="space-y-2">
          {stressTips.map((t) => <TipCard key={t.tip} {...t} />)}
        </div>
      </div>

      <div className="bg-accent rounded-3xl p-4 flex gap-3">
        <Zap size={18} className="text-dark shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-dark mb-1">The cortisol–belly fat connection</p>
          <p className="text-xs text-dark/70 leading-relaxed">
            Chronic stress = chronic cortisol = fat retention, particularly around the abdomen. No amount of training or dieting overcomes a chronically stressed body. Sleep and stress management are part of the plan.
          </p>
        </div>
      </div>

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="font-semibold text-dark hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
