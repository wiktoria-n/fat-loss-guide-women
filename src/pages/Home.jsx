import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Utensils, Dumbbell, Pill, Moon, TrendingUp } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { weekSchedule } from '../data/workouts';

const today = () => new Date().toISOString().split('T')[0];

const HABITS = [
  { id: 'protein',  label: 'Hit protein target',  detail: (user) => `${user?.targetProtein ?? 0}g today` },
  { id: 'steps',    label: '7,000+ steps',          detail: () => 'Daily movement goal' },
  { id: 'water',    label: 'Drink 2L water',         detail: () => '8 glasses minimum' },
  { id: 'workout',  label: 'Completed workout',      detail: () => 'Strength or active rest' },
];

const QUICK_LINKS = [
  { to: '/nutrition',   icon: Utensils,  label: 'Nutrition',    desc: 'Calories, protein & food guide', color: 'text-brand-600', bg: 'bg-brand-50' },
  { to: '/workouts',    icon: Dumbbell,  label: 'Workouts',     desc: '3-day strength programme',        color: 'text-blue-600',  bg: 'bg-blue-50' },
  { to: '/supplements', icon: Pill,      label: 'Supplements',  desc: 'What to take and why',            color: 'text-purple-600', bg: 'bg-purple-50' },
  { to: '/sleep',       icon: Moon,      label: 'Sleep & Stress', desc: 'The overlooked variables',      color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { to: '/progress',    icon: TrendingUp,label: 'Progress',     desc: 'Log weight & workouts',          color: 'text-green-600',  bg: 'bg-green-50' },
];

function greeting(name) {
  const h = new Date().getHours();
  if (h < 12) return `Good morning, ${name}`;
  if (h < 17) return `Good afternoon, ${name}`;
  return `Good evening, ${name}`;
}

const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function Home() {
  const [user] = useLocalStorage('user', null);
  const [dailyLog, setDailyLog] = useLocalStorage('dailyLog', {});

  const todayKey = today();
  const todayHabits = dailyLog[todayKey] || {};

  const toggle = (id) => {
    setDailyLog((prev) => ({
      ...prev,
      [todayKey]: { ...(prev[todayKey] || {}), [id]: !prev[todayKey]?.[id] },
    }));
  };

  const completed = HABITS.filter((h) => todayHabits[h.id]).length;
  const pct = Math.round((completed / HABITS.length) * 100);

  const now = new Date();
  const dateStr = `${DAY_NAMES[now.getDay()]}, ${now.getDate()} ${MONTH_NAMES[now.getMonth()]}`;

  // Determine today's workout session
  const dayIndex = now.getDay(); // 0=Sun
  // weekSchedule is Mon-Sun (index 0=Mon). Map JS day to schedule index.
  const scheduleIndex = dayIndex === 0 ? 6 : dayIndex - 1;
  const todaySchedule = weekSchedule[scheduleIndex];

  return (
    <div className="p-4 space-y-4">
      {/* Greeting */}
      <div className="pt-2">
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{dateStr}</p>
        <h1 className="font-serif text-2xl text-gray-900 mt-0.5">
          {greeting(user?.name ?? 'there')} 👋
        </h1>
      </div>

      {/* Today's targets banner */}
      <div className="bg-brand-600 rounded-2xl p-4 flex gap-4 text-white">
        <div className="flex-1 text-center">
          <div className="text-2xl font-bold">{user?.targetCalories ?? '—'}</div>
          <div className="text-white/75 text-xs mt-0.5">calorie target</div>
        </div>
        <div className="w-px bg-white/20" />
        <div className="flex-1 text-center">
          <div className="text-2xl font-bold">{user?.targetProtein ?? '—'}g</div>
          <div className="text-white/75 text-xs mt-0.5">protein target</div>
        </div>
        <div className="w-px bg-white/20" />
        <div className="flex-1 text-center">
          <div className="text-2xl font-bold">{todaySchedule?.session ?? '—'}</div>
          <div className="text-white/75 text-xs mt-0.5">
            {todaySchedule?.session ? 'today\'s session' : 'rest day'}
          </div>
        </div>
      </div>

      {/* Daily checklist */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-800 text-base">Today's habits</h2>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            pct === 100 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
          }`}>
            {completed}/{HABITS.length}
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
          <div
            className="h-full bg-brand-600 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="space-y-1">
          {HABITS.map((habit) => {
            const done = !!todayHabits[habit.id];
            return (
              <button
                key={habit.id}
                onClick={() => toggle(habit.id)}
                className="w-full flex items-center gap-3 py-2.5 px-1 rounded-xl hover:bg-gray-50 transition-colors text-left"
              >
                {done ? (
                  <CheckCircle2 size={22} className="text-green-500 shrink-0" />
                ) : (
                  <Circle size={22} className="text-gray-300 shrink-0" />
                )}
                <div>
                  <div className={`text-sm font-medium ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {habit.label}
                  </div>
                  <div className="text-xs text-gray-400">{habit.detail(user)}</div>
                </div>
              </button>
            );
          })}
        </div>
        {pct === 100 && (
          <div className="mt-3 bg-green-50 rounded-xl p-3 text-center text-sm text-green-700 font-medium">
            Perfect day! Keep it consistent. 🎉
          </div>
        )}
      </div>

      {/* This week's schedule */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-gray-800 text-base mb-3">This week</h2>
        <div className="grid grid-cols-7 gap-1">
          {weekSchedule.map((d, i) => {
            const isToday = i === scheduleIndex;
            return (
              <div key={d.day} className="flex flex-col items-center gap-1">
                <span className={`text-xs font-medium ${isToday ? 'text-brand-600' : 'text-gray-400'}`}>{d.day}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  d.session
                    ? isToday
                      ? 'bg-brand-600 text-white ring-2 ring-brand-600 ring-offset-1'
                      : 'bg-brand-100 text-brand-600'
                    : isToday
                      ? 'bg-gray-200 text-gray-500 ring-2 ring-gray-300 ring-offset-1'
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  {d.session ?? '—'}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-brand-100 inline-block" />Strength session</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-gray-100 inline-block" />Rest / walk</span>
        </div>
      </div>

      {/* Quick links */}
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-semibold text-gray-800 text-base mb-3">Go to</h2>
        <div className="space-y-2">
          {QUICK_LINKS.map(({ to, icon: Icon, label, desc, color, bg }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={20} className={color} />
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-800">{label}</div>
                <div className="text-xs text-gray-400">{desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer attribution */}
      <div className="text-center py-4 text-xs text-gray-400">
        Made by{' '}
        <a
          href="https://instagram.com/wickylifts"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-600 font-medium hover:underline"
        >
          Wiktoria Natanek
        </a>
      </div>
    </div>
  );
}
