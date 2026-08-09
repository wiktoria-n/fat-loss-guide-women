import { useState } from 'react';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { supplements, toSkip } from '../data/supplements';

function SupCard({ s }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center gap-3 p-4 text-left">
        <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-2xl shrink-0">
          {s.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-dark">{s.name}</div>
          <div className="text-xs text-gray-400 font-medium mt-0.5">{s.dose}</div>
        </div>
        <CheckCircle2 size={18} className="text-dark shrink-0 mr-1" />
        {open ? <ChevronUp size={16} className="text-gray-300 shrink-0" /> : <ChevronDown size={16} className="text-gray-300 shrink-0" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-2">
          <div className="bg-[#F5F5F5] rounded-2xl p-3">
            <p className="text-sm text-dark leading-relaxed">{s.why}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="font-semibold text-dark">When:</span> {s.timing}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Supplements() {
  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="pt-1">
        <h1 className="font-bold text-dark text-2xl">Supplements</h1>
        <p className="text-sm text-gray-400 mt-0.5">Only the ones with strong evidence.</p>
      </div>

      <div className="bg-accent rounded-4xl px-5 py-4">
        <p className="text-sm text-dark leading-relaxed">
          <strong>Honest truth:</strong> supplements support a good diet and training programme. They do not replace one. Get your nutrition and workouts consistent first.
        </p>
      </div>

      <div>
        <h2 className="font-bold text-dark text-sm uppercase tracking-wide px-1 mb-2">Worth taking</h2>
        <div className="space-y-2">
          {supplements.map((s) => <SupCard key={s.name} s={s} />)}
        </div>
      </div>

      <div>
        <h2 className="font-bold text-dark text-sm uppercase tracking-wide px-1 mb-2">Skip these</h2>
        <div className="bg-white rounded-3xl shadow-sm p-4 space-y-3">
          {toSkip.map((item) => (
            <div key={item.name} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
              <XCircle size={18} className="text-gray-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-dark">{item.name}</div>
                <div className="text-xs text-gray-400 mt-0.5 leading-relaxed">{item.reason}</div>
              </div>
            </div>
          ))}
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
