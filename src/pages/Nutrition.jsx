import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { foodGroups, proteinExamples, toReduce, plateSections } from '../data/nutrition';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';

function Section({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between p-4 text-left"
      >
        <h2 className="font-semibold text-gray-800 text-base">{title}</h2>
        {open ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

export default function Nutrition() {
  const [user] = useLocalStorage('user', null);
  const [activeFood, setActiveFood] = useState('protein');

  const group = foodGroups.find((g) => g.id === activeFood);

  return (
    <div className="p-4 space-y-4">
      <div className="pt-2">
        <h1 className="font-serif text-2xl text-gray-900">Nutrition</h1>
        <p className="text-sm text-gray-500 mt-0.5">What to eat, how much, and why.</p>
      </div>

      {/* Targets */}
      <div className="bg-brand-600 rounded-2xl p-4 text-white">
        <p className="text-white/70 text-xs font-medium uppercase tracking-wide mb-3">Your daily targets</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/15 rounded-xl p-3 text-center">
            <div className="text-3xl font-bold">{user?.targetCalories ?? '—'}</div>
            <div className="text-white/75 text-xs mt-0.5">calories</div>
          </div>
          <div className="bg-white/15 rounded-xl p-3 text-center">
            <div className="text-3xl font-bold">{user?.targetProtein ?? '—'}g</div>
            <div className="text-white/75 text-xs mt-0.5">protein</div>
          </div>
        </div>
        <div className="mt-3 bg-white/10 rounded-xl p-3">
          <p className="text-white/80 text-xs leading-relaxed">
            <strong className="text-white">Start with protein.</strong> Hit your protein target every day and you will naturally reduce calories without feeling deprived.
          </p>
        </div>
      </div>

      {/* Plate formula */}
      <Section title="The Plate Formula" defaultOpen>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed">
          No weighing, no apps required. Structure every meal like this:
        </p>
        <div className="grid grid-cols-2 gap-2">
          {plateSections.map((p) => (
            <div key={p.label} className={`${p.color} rounded-xl p-3`}>
              <div className="text-2xl mb-1">{p.emoji}</div>
              <div className="font-semibold text-sm">{p.label}</div>
              <div className="text-xs opacity-75 mt-0.5">{p.size}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-gray-50 rounded-xl p-3 flex gap-2">
          <Info size={16} className="text-brand-600 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600 leading-relaxed">
            Once you're comfortable, start tracking for 2–3 weeks. Most women discover they are eating 30–50% more than they realised.
          </p>
        </div>
      </Section>

      {/* Food lists */}
      <Section title="Best Foods to Eat" defaultOpen>
        <p className="text-sm text-gray-500 mb-3">Tap a category to explore.</p>
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
          {foodGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveFood(g.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFood === g.id
                  ? 'bg-brand-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {g.emoji} {g.label}
            </button>
          ))}
        </div>
        {group && (
          <div>
            <p className="text-xs text-gray-400 mb-2">{group.subtitle}</p>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                  <span className="text-xl w-8 text-center">{item.emoji}</span>
                  <span className="text-sm text-gray-700">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {/* Protein examples */}
      <Section title="How to Hit Your Protein Target">
        <p className="text-sm text-gray-500 mb-3 leading-relaxed">
          Most women eat far too little protein. Here's how it adds up:
        </p>
        <div className="space-y-2">
          {proteinExamples.map((ex) => (
            <div key={ex.food} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">{ex.emoji}</span>
                <span className="text-sm text-gray-700">{ex.food}</span>
              </div>
              <span className="text-sm font-semibold text-brand-600">{ex.protein}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-brand-50 border border-brand-100 rounded-xl p-3">
          <p className="text-sm text-brand-700 leading-relaxed">
            If you struggle to hit protein from food alone, a protein shake is not cheating — it's practical.
          </p>
        </div>
      </Section>

      {/* What to reduce */}
      <Section title="What to Reduce (Not Eliminate)">
        <p className="text-sm text-gray-500 mb-3 leading-relaxed">
          No foods are forbidden. But these three are worth keeping an eye on:
        </p>
        <div className="space-y-3">
          {toReduce.map((item) => (
            <div key={item.item} className="flex gap-3 p-3 bg-amber-50 rounded-xl">
              <span className="text-xl shrink-0">{item.emoji}</span>
              <div>
                <div className="text-sm font-semibold text-gray-800">{item.item}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.reason}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Common mistakes */}
      <Section title="Common Mistakes to Avoid">
        <div className="space-y-3">
          {[
            { n: '1', title: 'Eating too little', body: 'Cutting to 1,000 calories or below slows your metabolism and causes muscle loss. Eat enough — just less than maintenance.' },
            { n: '2', title: 'Not tracking anything', body: 'Track for 2–3 weeks. Most women discover they eat 30–50% more than they thought.' },
            { n: '3', title: 'Expecting linear progress', body: 'Your weight fluctuates daily — water, salt, hormones, digestion. Judge progress weekly, not daily.' },
            { n: '4', title: 'Starting over every Monday', body: 'One bad meal is not a failed day. Stop restarting. Stay in the game.' },
          ].map((m) => (
            <div key={m.n} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
              <div className="w-7 h-7 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {m.n}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-800">{m.title}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{m.body}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="text-brand-600 font-medium hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
