import { useState } from 'react';
import { CheckCircle2, Clock, Dumbbell, Info } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { sessions, neatTips, weekSchedule } from '../data/workouts';

const today = () => new Date().toISOString().split('T')[0];

export default function Workouts() {
  const [activeSession, setActiveSession] = useState('A');
  const [workoutLog, setWorkoutLog] = useLocalStorage('workoutLog', []);
  const [loggedToday, setLoggedToday] = useState(null);

  const session = sessions.find((s) => s.id === activeSession);

  const todayKey = today();
  const todayLogged = workoutLog.find((e) => e.date === todayKey);

  const logWorkout = (sessionId) => {
    const entry = { date: todayKey, session: sessionId };
    if (todayLogged) {
      setWorkoutLog((prev) => prev.map((e) => (e.date === todayKey ? entry : e)));
    } else {
      setWorkoutLog((prev) => [...prev, entry]);
    }
    setLoggedToday(sessionId);
  };

  const now = new Date();
  const dayIndex = now.getDay();
  const scheduleIndex = dayIndex === 0 ? 6 : dayIndex - 1;
  const todaySchedule = weekSchedule[scheduleIndex];

  return (
    <div className="p-4 space-y-4">
      <div className="pt-2">
        <h1 className="font-serif text-2xl text-gray-900">Workouts</h1>
        <p className="text-sm text-gray-500 mt-0.5">3 sessions per week. 30–40 minutes each.</p>
      </div>

      {/* Why strength training */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-gray-800 text-sm mb-2">Why strength training — not cardio?</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          Cardio burns calories <em>during</em> the session. Strength training builds muscle, which burns more calories at rest — even when you're sitting on the sofa. Women who only do cardio during a cut often end up "skinny fat." You want to look toned and feel strong.
        </p>
      </div>

      {/* Today's session banner */}
      {todaySchedule?.session && (
        <div className="bg-brand-50 border border-brand-100 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shrink-0">
            <Dumbbell size={20} className="text-white" />
          </div>
          <div>
            <p className="text-xs text-brand-600 font-medium uppercase tracking-wide">Today's session</p>
            <p className="text-sm font-semibold text-gray-800">
              Session {todaySchedule.session} — {sessions.find((s) => s.id === todaySchedule.session)?.focus}
            </p>
          </div>
          <button
            onClick={() => {
              setActiveSession(todaySchedule.session);
              document.getElementById('session-detail')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="ml-auto text-xs font-semibold text-brand-600 bg-white border border-brand-200 px-3 py-1.5 rounded-lg"
          >
            View
          </button>
        </div>
      )}

      {/* Session tabs */}
      <div id="session-detail" className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSession(s.id)}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                activeSession === s.id
                  ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-semibold text-gray-800 text-base">{session.focus}</h2>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={13} /> {session.duration}
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-4">Rest 60–90 seconds between sets.</p>

          <div className="space-y-3">
            {session.exercises.map((ex, i) => (
              <div key={ex.name} className="border border-gray-100 rounded-xl p-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-brand-600 text-white rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-800">{ex.name}</div>
                    <div className="text-xs text-brand-600 font-medium mt-0.5">
                      {ex.sets} sets × {ex.reps}
                    </div>
                    <div className="flex items-start gap-1.5 mt-2 bg-gray-50 rounded-lg p-2">
                      <Info size={12} className="text-gray-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-500 leading-relaxed">{ex.tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Log workout button */}
          <div className="mt-4">
            {(todayLogged?.session === activeSession || loggedToday === activeSession) ? (
              <div className="flex items-center gap-2 justify-center py-3 bg-green-50 rounded-xl text-green-700 text-sm font-semibold">
                <CheckCircle2 size={18} />
                Session {activeSession} logged for today!
              </div>
            ) : (
              <button
                onClick={() => logWorkout(activeSession)}
                className="w-full bg-brand-600 text-white font-semibold py-3 rounded-xl text-sm hover:bg-brand-700 transition-colors"
              >
                Log Session {activeSession} as Done
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Weekly schedule */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-gray-800 text-base mb-3">Suggested weekly schedule</h2>
        <div className="space-y-2">
          {weekSchedule.map((d) => (
            <div key={d.day} className="flex items-center gap-3 py-1.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                d.session ? 'bg-brand-100 text-brand-600' : 'bg-gray-100 text-gray-400'
              }`}>
                {d.session ?? d.day[0]}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">{d.day}</div>
                <div className="text-xs text-gray-400">{d.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEAT */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-gray-800 text-base mb-1">Daily movement (NEAT)</h2>
        <p className="text-xs text-gray-500 mb-3 leading-relaxed">
          Non-Exercise Activity Thermogenesis — all the movement outside formal workouts. It can add up to 200–400 extra calories burned per day.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {neatTips.map((n) => (
            <div key={n.tip} className="bg-gray-50 rounded-xl p-3 flex items-start gap-2">
              <span className="text-lg shrink-0">{n.icon}</span>
              <span className="text-xs text-gray-600 leading-relaxed">{n.tip}</span>
            </div>
          ))}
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
