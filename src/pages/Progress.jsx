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
  const [user, setUser]          = useLocalStorage('user', null);
  const [weightLog, setWeightLog] = useLocalStorage('weightLog', []);
  const [workoutLog]              = useLocalStorage('workoutLog', []);
  const [newWeight, setNewWeight] = useState('');
  const [saved, setSaved]        = useState(false);

  const logWeight = () => {
    if (!newWeight || isNaN(parseFloat(newWeight))) return;
    const entry = { date: today(), weight: parseFloat(newWeight) };
    const exists = weightLog.find((e) => e.date === entry.date);
    if (exists) {
      setWeightLog((prev) => prev.map((e) => (e.date === entry.date ? entry : e)));
    } else {
      setWeightLog((prev) => [...prev.slice(-29), entry]);
    }
    setUser((prev) => ({ ...prev, weight: parseFloat(newWeight) }));
    setNewWeight('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const removeWeight = (date) => setWeightLog((prev) => prev.filter((e) => e.date !== date));

  const sorted    = [...weightLog].sort((a, b) => a.date.localeCompare(b.date));
  const chartData = sorted.slice(-12).map((e) => ({ date: formatDate(e.date), weight: e.weight }));

  const currentWeight = sorted[sorted.length - 1]?.weight ?? user?.startWeight ?? null;
  const startWeight   = user?.startWeight ?? null;
  const change        = currentWeight && startWeight ? +(currentWeight - startWeight).toFixed(1) : null;
  const totalWorkouts = workoutLog.length;
  const sessionCounts = workoutLog.reduce((acc, e) => { acc[e.session] = (acc[e.session] || 0) + 1; return acc; }, {});
  const daysSinceStart = user?.startDate
    ? Math.floor((Date.now() - new Date(user.startDate).getTime()) / 86400000)
    : 0;

  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="pt-1">
        <h1 className="font-bold text-dark text-2xl">Progress</h1>
        <p className="text-sm text-gray-400 mt-0.5">Track your weight and workouts.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white rounded-3xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-dark">{daysSinceStart}</div>
          <div className="text-xs text-gray-400 mt-0.5">days in</div>
        </div>
        <div className="bg-white rounded-3xl p-3 text-center shadow-sm">
          <div className="text-2xl font-bold text-dark">{totalWorkouts}</div>
          <div className="text-xs text-gray-400 mt-0.5">workouts</div>
        </div>
        <div className={`rounded-3xl p-3 text-center shadow-sm ${
          change === null ? 'bg-white' : change < 0 ? 'bg-accent' : change > 0 ? 'bg-white' : 'bg-white'
        }`}>
          <div className="text-2xl font-bold text-dark flex items-center justify-center gap-1">
            {change !== null && (change < 0 ? <TrendingDown size={16} /> : change > 0 ? <TrendingUp size={16} /> : <Minus size={16} />)}
            {change !== null ? `${change > 0 ? '+' : ''}${change}` : '—'}
          </div>
          <div className="text-xs text-gray-400 mt-0.5">kg change</div>
        </div>
      </div>

      {/* Log weight */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center">
            <Scale size={16} className="text-dark" />
          </div>
          <h2 className="font-bold text-dark text-base">Log today's weight</h2>
        </div>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            placeholder={`e.g. ${currentWeight ?? 68}`}
            min="35" max="200" step="0.1"
            className="flex-1 border border-gray-100 bg-[#F5F5F5] rounded-2xl px-4 py-3 text-sm text-dark focus:outline-none focus:border-accent"
          />
          <span className="text-sm text-gray-400">kg</span>
          <button
            onClick={logWeight}
            disabled={!newWeight}
            className="bg-accent text-dark px-5 py-3 rounded-2xl text-sm font-bold disabled:opacity-40 hover:opacity-90 transition-opacity"
          >
            {saved ? '✓' : 'Log'}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2 leading-relaxed">
          Weigh yourself at the same time each week — first thing in the morning, after using the bathroom.
        </p>
      </div>

      {/* Chart */}
      {chartData.length >= 2 && (
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <h2 className="font-bold text-dark text-base mb-4">Weight trend</h2>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                formatter={(v) => [`${v} kg`, 'Weight']}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#CBFF4B"
                strokeWidth={3}
                dot={{ r: 5, fill: '#111111', stroke: '#CBFF4B', strokeWidth: 2 }}
                activeDot={{ r: 7 }}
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
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <h2 className="font-bold text-dark text-base mb-3">Weight log</h2>
          <div className="space-y-1">
            {[...sorted].reverse().map((entry) => (
              <div key={entry.date} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-400">{entry.date}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-dark">{entry.weight} kg</span>
                  <button onClick={() => removeWeight(entry.date)} className="text-gray-200 hover:text-gray-400 transition-colors">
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
        <div className="bg-white rounded-3xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center">
              <Dumbbell size={16} className="text-dark" />
            </div>
            <h2 className="font-bold text-dark text-base">Workout history</h2>
          </div>
          <div className="flex gap-2 mb-3">
            {Object.entries(sessionCounts).map(([session, count]) => (
              <div key={session} className="bg-accent rounded-2xl px-4 py-2 text-center">
                <div className="text-lg font-bold text-dark">{count}×</div>
                <div className="text-xs text-dark/60">Session {session}</div>
              </div>
            ))}
          </div>
          <div className="space-y-1">
            {[...workoutLog].reverse().slice(0, 10).map((entry, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-400">{entry.date}</span>
                <span className="text-xs font-bold bg-accent text-dark px-3 py-1 rounded-full">
                  Session {entry.session}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {weightLog.length === 0 && workoutLog.length === 0 && (
        <div className="bg-white rounded-3xl p-6 text-center shadow-sm">
          <div className="text-4xl mb-3">📊</div>
          <p className="text-sm font-bold text-dark">No data yet</p>
          <p className="text-xs text-gray-400 mt-1">Log your first weight above to start tracking.</p>
        </div>
      )}

      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a href="https://instagram.com/wickylifts" target="_blank" rel="noopener noreferrer" className="font-semibold text-dark hover:underline">
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
