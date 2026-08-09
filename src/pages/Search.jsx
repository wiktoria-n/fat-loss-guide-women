import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft } from 'lucide-react';
import { searchIndex } from '../data/content';

const SECTION_COLORS = {
  'Nutrition':        'bg-green-100 text-green-700',
  'Workouts':         'bg-blue-100 text-blue-700',
  'Supplements':      'bg-purple-100 text-purple-700',
  'Sleep & Stress':   'bg-indigo-100 text-indigo-700',
  'Common Mistakes':  'bg-gray-100 text-gray-600',
};

function highlight(text, query) {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase()
      ? <mark key={i} className="bg-accent text-dark rounded px-0.5">{part}</mark>
      : part
  );
}

const SUGGESTIONS = ['protein', 'calories', 'squat', 'hip thrust', 'creatine', 'sleep', 'cortisol', 'NEAT', 'steps', 'deficit', 'cardio'];

export default function Search() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const q = query.trim().toLowerCase();
  const results = q.length >= 2
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q)
      )
    : [];

  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="flex items-center gap-3 pt-1">
        <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm text-gray-500">
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-bold text-dark text-2xl">Search</h1>
      </div>

      <div className="relative">
        <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search nutrition, exercises, supplements..."
          className="w-full pl-11 pr-4 py-3.5 bg-white border-0 rounded-3xl text-sm text-dark focus:outline-none focus:ring-2 focus:ring-accent shadow-sm"
          autoFocus
        />
      </div>

      {q.length >= 2 ? (
        results.length === 0 ? (
          <div className="bg-white rounded-3xl p-6 text-center shadow-sm">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-sm font-bold text-dark">No results for "{query}"</p>
            <p className="text-xs text-gray-400 mt-1">Try "protein", "squat", "sleep", "creatine"...</p>
          </div>
        ) : (
          <div>
            <p className="text-xs text-gray-400 mb-2 px-1">{results.length} result{results.length !== 1 ? 's' : ''}</p>
            <div className="space-y-2">
              {results.map((item, i) => (
                <button
                  key={i}
                  onClick={() => navigate(item.path)}
                  className="w-full bg-white rounded-3xl p-4 shadow-sm text-left hover:scale-[0.99] transition-transform"
                >
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${SECTION_COLORS[item.section] ?? 'bg-gray-100 text-gray-500'}`}>
                    {item.section}
                  </span>
                  <p className="text-sm font-bold text-dark mt-2 mb-1">
                    {highlight(item.title, query)}
                  </p>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {highlight(item.body, query)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )
      ) : (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Try searching for</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="bg-[#F5F5F5] hover:bg-accent hover:text-dark text-gray-500 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
