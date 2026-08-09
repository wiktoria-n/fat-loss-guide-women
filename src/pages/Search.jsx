import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, ArrowLeft, ExternalLink } from 'lucide-react';
import { searchIndex } from '../data/content';

const SECTION_COLORS = {
  'Nutrition':        'bg-red-100 text-red-700',
  'Workouts':         'bg-blue-100 text-blue-700',
  'Supplements':      'bg-purple-100 text-purple-700',
  'Sleep & Stress':   'bg-indigo-100 text-indigo-700',
  'Common Mistakes':  'bg-amber-100 text-amber-700',
};

function highlight(text, query) {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase()
      ? <mark key={i} className="bg-yellow-200 text-gray-900 rounded px-0.5">{part}</mark>
      : part
  );
}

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
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-500">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-serif text-2xl text-gray-900">Search</h1>
      </div>

      {/* Search input */}
      <div className="relative">
        <SearchIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search nutrition, exercises, supplements..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-brand-500 shadow-sm"
          autoFocus
        />
      </div>

      {/* Results */}
      {q.length >= 2 && (
        <div>
          {results.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-3xl mb-2">🔍</div>
              <p className="text-sm text-gray-600 font-medium">No results for "{query}"</p>
              <p className="text-xs text-gray-400 mt-1">Try searching for "protein", "squat", "sleep", "creatine"...</p>
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-400 mb-2 px-1">{results.length} result{results.length !== 1 ? 's' : ''}</p>
              <div className="space-y-2">
                {results.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => navigate(item.path)}
                    className="w-full bg-white rounded-2xl p-4 shadow-sm text-left hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${SECTION_COLORS[item.section] ?? 'bg-gray-100 text-gray-600'}`}>
                        {item.section}
                      </span>
                      <ExternalLink size={14} className="text-gray-300 shrink-0 mt-0.5" />
                    </div>
                    <p className="text-sm font-semibold text-gray-800 mb-1">
                      {highlight(item.title, query)}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                      {highlight(item.body, query)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Suggestions when empty */}
      {q.length < 2 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-3">Try searching for</p>
          <div className="flex flex-wrap gap-2">
            {['protein', 'calories', 'squat', 'hip thrust', 'creatine', 'sleep', 'cortisol', 'NEAT', 'steps', 'meal prep', 'deficit', 'cardio'].map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="bg-gray-100 hover:bg-brand-50 hover:text-brand-600 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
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
