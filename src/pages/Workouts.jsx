import { useState } from 'react';
import { CheckCircle2, Clock, Info } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { sessions, neatTips, weekSchedule } from '../data/workouts';

const todayKey = () => new Date().toISOString().split('T')[0];

export default function Workouts() {
  const [activeSession, setActiveSession] = useState('A');
  const [workoutLog, setWorkoutLog] = useLocalStorage('workoutLog', []);
  const [loggedToday, setLoggedToday] = useState(null);

  const session  = sessions.find((s) => s.id === activeSession);
  const now      = new Date();
  const today    = todayKey();
  const jsDay    = now.getDay();
  const schedIdx = jsDay === 0 ? 6 : jsDay - 1;
  const todaySched = weekSchedule[schedIdx];
  const todayLogged = workoutLog.find((e) => e.date === today);

  const logWorkout = (sessionId) => {
    const entry = { date: today, session: sessionId };
    if (todayLogged) {
      setWorkoutLog((prev) => prev.map((e) => (e.date === today ? entry : e)));
    } else {
      setWorkoutLog((prev) => [...prev, entry]);
    }
    setLoggedToday(sessionId);
  };

  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">
      <div className="pt-1">
        <h1 className="font-bold text-dark text-2xl">Workouts</h1>
        <p className="text-sm text-gray-400 mt-0.5">3 sessions per week. 30–40 minutes each.</p>
      </div>

      {/* Why strength */}
      <div className="bg-accent rounded-4xl px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-dark/60 mb-1">Why strength, not cardio?</p>
        <p className="text-sm text-dark leading-relaxed">
          Strength training builds muscle which burns more calories at rest — even on the sofa. Cardio burns calories only during the session. You want to look toned and feel strong, not just weigh less.
        </p>
      </div>

      {/* Today's session */}
      {todaySched?.session && (
        <div className="bg-white rounded-3xl p-4 shadow-sm flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-2xl shrink-0">
            {sessions.find((s) => s.id === todaySched.session)?.emoji}
          </div>
          <div className="flex-1">
            <p className="text-xs text-gray-400 font-medium">Today's session</p>
            <p className="font-bold text-dark text-sm">
              Session {todaySched.session} — {sessions.find((s) => s.id === todaySched.session)?.focus}
            </p>
          </div>
          <button
            onClick={() => setActiveSession(todaySched.session)}
            className="bg-accent text-dark text-xs font-bold px-3 py-1.5 rounded-full"
          >
            View
          </button>
        </div>
      )}

      {/* Session tabs */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <div className="flex gap-1 p-2 bg-[#F5F5F5] rounded-3xl m-3 mb-0">
          {sessions.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSession(s.id)}
              className={`flex-1 py-2 text-xs font-bold rounded-2xl transition-all ${
                activeSession === s.id ? 'bg-accent text-dark shadow-sm' : 'text-gray-400'
              }`}
            >
              {s.emoji} {s.label}
            </button>
          ))}
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-bold text-dark text-lg">{session.focus}</h2>
            <span className="flex items-center gap-1 text-xs text-gray-400 bg-[#F5F5F5] px-2.5 py-1 rounded-full">
              <Clock size={12} /> {session.duration}
            </span>
          </div>
          <p className="text-xs text-gray-400 mb-4">Rest 60–90 seconds between sets.</p>

          <div className="space-y-3">
            {session.exercises.map((ex, i) => (
              <div key={ex.name} className="bg-[#F5F5F5] rounded-2xl p-3">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-accent text-dark rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-dark">{ex.name}</div>
                    <div className="text-xs font-bold text-gray-500 mt-0.5">
                      {ex.sets} sets × {ex.reps}
                    </div>
                    <div className="flex items-start gap-1.5 mt-2">
                      <Info size={12} className="text-gray-300 shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-400 leading-relaxed">{ex.tip}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            {(todayLogged?.session === activeSession || loggedToday === activeSession) ? (
              <div className="flex items-center gap-2 justify-center py-3.5 bg-accent rounded-2xl text-dark text-sm font-bold">
                <CheckCircle2 size={18} /> Session {activeSession} logged!
              </div>
            ) : (
              <button
                onClick={() => logWorkout(activeSession)}
                className="w-full bg-dark text-white font-bold py-3.5 rounded-2xl text-sm hover:opacity-90 transition-opacity"
              >
                Log Session {activeSession} as Done
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Weekly schedule */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <h2 className="font-bold text-dark text-base mb-3">Suggested weekly schedule</h2>
        <div className="space-y-2">
          {weekSchedule.map((d) => (
            <div key={d.day} className="flex items-center gap-3 py-1.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${
                d.session ? 'bg-accent text-dark' : 'bg-[#F5F5F5] text-gray-400'
              }`}>
                {d.session ?? d.day[0]}
              </div>
              <div>
                <div className="text-sm font-semibold text-dark">{d.day}</div>
                <div className="text-xs text-gray-400">{d.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NEAT */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <h2 className="font-bold text-dark text-base mb-1">Daily movement (NEAT)</h2>
        <p className="text-xs text-gray-400 mb-3 leading-relaxed">
          All movement outside formal workouts. Can add 200–400 extra calories burned per day.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {neatTips.map((n) => (
            <div key={n.tip} className="bg-[#F5F5F5] rounded-2xl p-3 flex items-start gap-2">
              <span className="text-lg shrink-0">{n.icon}</span>
              <span className="text-xs text-gray-600 leading-relaxed">{n.tip}</span>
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
