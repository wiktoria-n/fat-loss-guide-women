import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { foodGroups, proteinExamples, toReduce, plateSections } from '../data/nutrition';
import { Info, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';

function Card({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center justify-between p-5 text-left">
        <h2 className="font-bold text-dark text-base">{title}</h2>
        {open ? <ChevronUp size={18} className="text-gray-300" /> : <ChevronDown size={18} className="text-gray-300" />}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}

export default function Nutrition() {
  const [user]       = useLocalStorage('user', null);
  const [activeFood, setActiveFood] = useState('protein');
  const group = foodGroups.find((g) => g.id === activeFood);

  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="pt-1">
        <h1 className="font-bold text-dark text-2xl">Nutrition</h1>
        <p className="text-sm text-gray-400 mt-0.5">What to eat, how much, and why.</p>
      </div>

      {/* Targets */}
      <div className="bg-accent rounded-4xl p-5">
        <p className="text-dark/60 text-xs font-semibold uppercase tracking-wide mb-3">Your daily targets</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/40 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-dark">{user?.targetCalories ?? '—'}</div>
            <div className="text-dark/60 text-xs mt-0.5">calories</div>
          </div>
          <div className="bg-white/40 rounded-2xl p-4 text-center">
            <div className="text-3xl font-bold text-dark">{user?.targetProtein ?? '—'}g</div>
            <div className="text-dark/60 text-xs mt-0.5">protein</div>
          </div>
        </div>
        <div className="mt-3 bg-white/30 rounded-2xl p-3">
          <p className="text-dark/70 text-xs leading-relaxed">
            <strong className="text-dark">Start with protein.</strong> Hit your protein target every day and you will naturally reduce calories without feeling deprived.
          </p>
        </div>
      </div>

      {/* Plate formula */}
      <Card title="The Plate Formula" defaultOpen>
        <p className="text-sm text-gray-500 mb-4 leading-relaxed">No weighing, no apps required. Structure every meal like this:</p>
        <div className="grid grid-cols-2 gap-2">
          {plateSections.map((p) => (
            <div key={p.label} className="bg-[#F5F5F5] rounded-2xl p-3">
              <div className="text-2xl mb-1">{p.emoji}</div>
              <div className="font-semibold text-dark text-sm">{p.label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{p.size}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-[#F5F5F5] rounded-2xl p-3 flex gap-2">
          <Info size={16} className="text-gray-400 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500 leading-relaxed">
            Once comfortable, track for 2–3 weeks. Most women discover they eat 30–50% more than they realised.
          </p>
        </div>
      </Card>

      {/* Food lists */}
      <Card title="Best Foods to Eat" defaultOpen>
        <p className="text-sm text-gray-400 mb-3">Tap a category to explore.</p>
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
          {foodGroups.map((g) => (
            <button
              key={g.id}
              onClick={() => setActiveFood(g.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFood === g.id ? 'bg-accent text-dark' : 'bg-[#F5F5F5] text-gray-500 hover:bg-gray-200'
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
                  <span className="text-sm text-dark">{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>

      {/* Protein examples */}
      <Card title="How to Hit Your Protein Target">
        <p className="text-sm text-gray-500 mb-3 leading-relaxed">Most women eat far too little protein. Here's how it adds up:</p>
        <div className="space-y-1">
          {proteinExamples.map((ex) => (
            <div key={ex.food} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">{ex.emoji}</span>
                <span className="text-sm text-dark">{ex.food}</span>
              </div>
              <span className="text-sm font-bold text-dark bg-accent px-2.5 py-0.5 rounded-full">{ex.protein}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 bg-[#F5F5F5] rounded-2xl p-3">
          <p className="text-sm text-gray-600 leading-relaxed">
            If you struggle to hit protein from food alone, a protein shake is not cheating — it's practical.
          </p>
        </div>
      </Card>

      {/* What to reduce */}
      <Card title="What to Reduce (Not Eliminate)">
        <div className="space-y-3">
          {toReduce.map((item) => (
            <div key={item.item} className="flex gap-3 p-3 bg-[#F5F5F5] rounded-2xl">
              <span className="text-xl shrink-0">{item.emoji}</span>
              <div>
                <div className="text-sm font-semibold text-dark">{item.item}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.reason}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Common mistakes */}
      <Card title="Common Mistakes to Avoid">
        <div className="space-y-3">
          {[
            { n: '1', title: 'Eating too little',          body: 'Cutting to 1,000 calories slows your metabolism and causes muscle loss. Eat enough — just less than maintenance.' },
            { n: '2', title: 'Not tracking anything',      body: 'Track for 2–3 weeks. Most women discover they eat 30–50% more than they thought.' },
            { n: '3', title: 'Expecting linear progress',  body: 'Weight fluctuates daily — water, hormones, digestion. Judge progress weekly, not daily.' },
            { n: '4', title: 'Starting over every Monday', body: 'One bad meal is not a failed day. Stop restarting. Stay in the game.' },
          ].map((m) => (
            <div key={m.n} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
              <div className="w-7 h-7 rounded-full bg-accent text-dark text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {m.n}
              </div>
              <div>
                <div className="text-sm font-semibold text-dark">{m.title}</div>
                <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{m.body}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="font-semibold text-dark hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
