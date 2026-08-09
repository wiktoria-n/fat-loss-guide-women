import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp, Minus, Scale, Dumbbell, Trash2 } from 'lucide-react';

const today = () => new Date().toISOString().split('T')[0];

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export default function Progress() {
  const [user, setUser] = useLocalStorage('user', null);
  const [weightLog, setWeightLog] = useLocalStorage('weightLog', []);
  const [workoutLog] = useLocalStorage('workoutLog', []);
  const [newWeight, setNewWeight] = useState('');
  const [saved, setSaved] = useState(false);

  const logWeight = () => {
    if (!newWeight || isNaN(parseFloat(newWeight))) return;
    const entry = { date: today(), weight: parseFloat(newWeight) };
    const exists = weightLog.find((e) => e.date === entry.date);
    if (exists) {
      setWeightLog((prev) => prev.map((e) => (e.date === entry.date ? entry : e)));
    } else {
      setWeightLog((prev) => [...prev.slice(-29), entry]); // keep last 30
    }
    // update current weight in profile
    setUser((prev) => ({ ...prev, weight: parseFloat(newWeight) }));
    setNewWeight('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const removeWeight = (date) => {
    setWeightLog((prev) => prev.filter((e) => e.date !== date));
  };

  const sorted = [...weightLog].sort((a, b) => a.date.localeCompare(b.date));
  const chartData = sorted.slice(-12).map((e) => ({ date: formatDate(e.date), weight: e.weight }));

  const currentWeight = sorted[sorted.length - 1]?.weight ?? user?.startWeight ?? null;
  const startWeight = user?.startWeight ?? null;
  const change = currentWeight && startWeight ? +(currentWeight - startWeight).toFixed(1) : null;

  const totalWorkouts = workoutLog.length;
  const sessionCounts = workoutLog.reduce((acc, e) => { acc[e.session] = (acc[e.session] || 0) + 1; return acc; }, {});

  const daysSinceStart = user?.startDate
    ? Math.floor((Date.now() - new Date(user.startDate).getTime()) / 86400000)
    : 0;

  return (
    <div className="p-4 space-y-4">
      <div className="pt-2">
        <h1 className="font-serif text-2xl text-gray-900">Progress</h1>
        <p className="text-sm text-gray-500 mt-0.5">Track your weight and workouts.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
          <div className="text-xl font-bold text-gray-900">{daysSinceStart}</div>
          <div className="text-xs text-gray-400 mt-0.5">days in</div>
        </div>
        <div className="bg-white rounded-2xl p-3 text-center shadow-sm">
          <div className="text-xl font-bold text-gray-900">{totalWorkouts}</div>
          <div className="text-xs text-gray-400 mt-0.5">workouts</div>
        </div>
        <div className={`rounded-2xl p-3 text-center shadow-sm ${
          change === null ? 'bg-white' : change < 0 ? 'bg-green-50' : change > 0 ? 'bg-red-50' : 'bg-white'
        }`}>
          <div className={`text-xl font-bold flex items-center justify-center gap-1 ${
            change === null ? 'text-gray-900' : change < 0 ? 'text-green-600' : change > 0 ? 'text-red-500' : 'text-gray-900'
          }`}>
            {change !== null && (change < 0 ? <TrendingDown size={18} /> : change > 0 ? <TrendingUp size={18} /> : <Minus size={18} />)}
            {change !== null ? `${change > 0 ? '+' : ''}${change}kg` : '—'}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">change</div>
        </div>
      </div>

      {/* Log weight */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Scale size={18} className="text-brand-600" />
          <h2 className="font-semibold text-gray-800 text-base">Log today's weight</h2>
        </div>
        <div className="flex gap-2">
          <input
            type="number"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            placeholder={`e.g. ${currentWeight ?? 68}`}
            min="35" max="200" step="0.1"
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-500"
          />
          <span className="flex items-center text-sm text-gray-400 pr-1">kg</span>
          <button
            onClick={logWeight}
            disabled={!newWeight}
            className="bg-brand-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-40 hover:bg-brand-700 transition-colors"
          >
            {saved ? 'Saved!' : 'Log'}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
          Weigh yourself at the same time each week — first thing in the morning, after using the bathroom.
        </p>
      </div>

      {/* Chart */}
      {chartData.length >= 2 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-semibold text-gray-800 text-base mb-4">Weight trend</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#9ca3af' }}
                domain={['auto', 'auto']}
              />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}
                formatter={(v) => [`${v} kg`, 'Weight']}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#c0392b"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#c0392b', stroke: '#fff', strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-gray-400 mt-2 text-center">
            Judge progress weekly — not daily. Weight fluctuates from water, hormones, and digestion.
          </p>
        </div>
      )}

      {/* Weight log */}
      {sorted.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="font-semibold text-gray-800 text-base mb-3">Weight log</h2>
          <div className="space-y-1">
            {[...sorted].reverse().map((entry) => (
              <div key={entry.date} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{entry.date}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-gray-800">{entry.weight} kg</span>
                  <button onClick={() => removeWeight(entry.date)} className="text-gray-300 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Workout history */}
      {workoutLog.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Dumbbell size={18} className="text-brand-600" />
            <h2 className="font-semibold text-gray-800 text-base">Workout history</h2>
          </div>
          <div className="flex gap-2 mb-3">
            {Object.entries(sessionCounts).map(([session, count]) => (
              <div key={session} className="bg-brand-50 rounded-lg px-3 py-2 text-center">
                <div className="text-lg font-bold text-brand-600">{count}×</div>
                <div className="text-xs text-gray-500">Session {session}</div>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {[...workoutLog].reverse().slice(0, 10).map((entry, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{entry.date}</span>
                <span className="text-xs font-semibold bg-brand-100 text-brand-600 px-2.5 py-1 rounded-full">
                  Session {entry.session}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {weightLog.length === 0 && workoutLog.length === 0 && (
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-sm text-gray-600 font-medium">No data yet</p>
          <p className="text-xs text-gray-400 mt-1">Log your first weight above to start tracking.</p>
        </div>
      )}

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="text-brand-600 font-medium hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
