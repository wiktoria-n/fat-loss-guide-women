import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Utensils, Dumbbell, Pill, Moon, TrendingUp, ChevronRight } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { sessions, weekSchedule } from '../data/workouts';

const todayKey = () => new Date().toISOString().split('T')[0];

const HABITS = [
  { id: 'protein', label: 'Hit protein target',  detail: (u) => `${u?.targetProtein ?? 0}g today` },
  { id: 'steps',   label: '7,000+ steps',          detail: () => 'Daily movement goal' },
  { id: 'water',   label: 'Drink 2L water',         detail: () => '8 glasses minimum' },
  { id: 'workout', label: 'Completed workout',      detail: () => 'Strength or active rest' },
];

const QUICK_LINKS = [
  { to: '/nutrition',   icon: Utensils,   label: 'Nutrition',      desc: 'Calories, protein & food guide' },
  { to: '/workouts',    icon: Dumbbell,   label: 'Workouts',        desc: '3-day strength programme' },
  { to: '/supplements', icon: Pill,       label: 'Supplements',     desc: 'What to take and why' },
  { to: '/sleep',       icon: Moon,       label: 'Sleep & Stress',  desc: 'The overlooked variables' },
  { to: '/progress',    icon: TrendingUp, label: 'Progress',        desc: 'Log weight & workouts' },
];

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY_LETTERS = ['S','M','T','W','T','F','S'];

function getWeekDates(now) {
  const day = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((day + 6) % 7)); // go to Monday
  monday.setDate(monday.getDate() - 1); // include Sunday before
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

export default function Home() {
  const [user]      = useLocalStorage('user', null);
  const [dailyLog, setDailyLog] = useLocalStorage('dailyLog', {});

  const now    = new Date();
  const key    = todayKey();
  const habits = dailyLog[key] || {};

  const toggle = (id) =>
    setDailyLog((prev) => ({
      ...prev,
      [key]: { ...(prev[key] || {}), [id]: !prev[key]?.[id] },
    }));

  const completed = HABITS.filter((h) => habits[h.id]).length;
  const pct = Math.round((completed / HABITS.length) * 100);

  // Calendar week
  const weekDates   = getWeekDates(now);
  const todayDate   = now.getDate();
  const monthLabel  = `${MONTH_NAMES[now.getMonth()]} ${now.getFullYear()}`;

  // Today's workout
  const jsDay       = now.getDay(); // 0=Sun
  const schedIdx    = jsDay === 0 ? 6 : jsDay - 1;
  const todaySched  = weekSchedule[schedIdx];
  const todaySession = todaySched?.session ? sessions.find((s) => s.id === todaySched.session) : null;

  return (
    <div className="p-4 space-y-4 bg-[#F5F5F5] min-h-screen">

      {/* Greeting */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-xs text-gray-400 font-medium">
            {DAY_LETTERS[jsDay]}, {now.getDate()} {MONTH_NAMES[now.getMonth()]}
          </p>
          <h1 className="text-xl font-bold text-dark mt-0.5">
            Hello, {user?.name ?? 'there'}! 👋
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-lg font-bold text-dark">
          {user?.name?.[0]?.toUpperCase() ?? '?'}
        </div>
      </div>

      {/* Week banner */}
      <div className="bg-accent rounded-4xl px-6 py-5 text-center">
        <h2 className="font-bold text-dark text-xl leading-snug">
          Here's your plan<br />for this week
        </h2>
      </div>

      {/* Calendar strip */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-dark text-base">{monthLabel}</span>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {weekDates.map((d, i) => (
            <div key={i} className="text-xs font-medium text-gray-400 mb-1">
              {DAY_LETTERS[d.getDay()]}
            </div>
          ))}
          {weekDates.map((d, i) => {
            const isToday = d.getDate() === todayDate && d.getMonth() === now.getMonth();
            const schedI  = d.getDay() === 0 ? 6 : d.getDay() - 1;
            const hasSess = weekSchedule[schedI]?.session;
            return (
              <div key={i} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  isToday
                    ? 'bg-accent text-dark font-bold'
                    : hasSess
                      ? 'text-gray-600'
                      : 'text-gray-400'
                }`}>
                  {d.getDate()}
                </div>
                {hasSess && (
                  <div className={`w-1.5 h-1.5 rounded-full mt-0.5 ${isToday ? 'bg-dark' : 'bg-gray-300'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Today's session card */}
      <div>
        <h2 className="font-bold text-dark text-base mb-2 px-1">Your Plan</h2>
        {todaySession ? (
          <Link to="/workouts" className="block bg-white rounded-3xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm">
                  {todaySession.emoji}
                </div>
                <div>
                  <p className="text-xs text-gray-400">Session {todaySession.id}</p>
                </div>
              </div>
              <span className="bg-accent text-dark text-xs font-bold px-3 py-1 rounded-full">
                {todaySession.duration}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Strength Training</p>
            <h3 className="font-bold text-dark text-lg mb-1">{todaySession.focus}</h3>
            <p className="text-sm text-gray-500 mb-3 leading-relaxed">
              {todaySession.exercises.length} exercises. Rest 60–90 seconds between sets.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 border-t border-gray-50 pt-3">
              <span>{todaySession.exercises.length} exercises</span>
              <span className="text-gray-200">·</span>
              <span>{todaySession.duration}</span>
              <ChevronRight size={14} className="ml-auto text-gray-300" />
            </div>
          </Link>
        ) : (
          <div className="bg-white rounded-3xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center text-lg">🚶</div>
              <div>
                <p className="font-semibold text-dark text-sm">{todaySched?.label ?? 'Rest day'}</p>
                <p className="text-xs text-gray-400">Aim for 7,000–10,000 steps today</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Targets */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
          <div className="text-2xl font-bold text-dark">{user?.targetCalories ?? '—'}</div>
          <div className="text-xs text-gray-400 mt-0.5">calorie target</div>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
          <div className="text-2xl font-bold text-dark">{user?.targetProtein ?? '—'}g</div>
          <div className="text-xs text-gray-400 mt-0.5">protein target</div>
        </div>
      </div>

      {/* Daily habits */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-dark text-base">Today's habits</h2>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            pct === 100 ? 'bg-accent text-dark' : 'bg-gray-100 text-gray-500'
          }`}>
            {completed}/{HABITS.length}
          </span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full mb-4 overflow-hidden">
          <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        <div className="space-y-1">
          {HABITS.map((habit) => {
            const done = !!habits[habit.id];
            return (
              <button
                key={habit.id}
                onClick={() => toggle(habit.id)}
                className="w-full flex items-center gap-3 py-2.5 px-1 rounded-xl hover:bg-gray-50 transition-colors text-left"
              >
                {done
                  ? <CheckCircle2 size={22} className="text-dark shrink-0" />
                  : <Circle size={22} className="text-gray-200 shrink-0" />
                }
                <div>
                  <div className={`text-sm font-medium ${done ? 'line-through text-gray-300' : 'text-dark'}`}>
                    {habit.label}
                  </div>
                  <div className="text-xs text-gray-400">{habit.detail(user)}</div>
                </div>
              </button>
            );
          })}
        </div>
        {pct === 100 && (
          <div className="mt-3 bg-accent rounded-2xl p-3 text-center text-sm text-dark font-bold">
            Perfect day! Keep it consistent. 🎉
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="bg-white rounded-3xl p-4 shadow-sm">
        <h2 className="font-bold text-dark text-base mb-3">Explore</h2>
        <div className="space-y-1">
          {QUICK_LINKS.map(({ to, icon: Icon, label, desc }) => (
            <Link key={to} to={to} className="flex items-center gap-3 py-2.5 px-1 rounded-2xl hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-2xl bg-[#F5F5F5] flex items-center justify-center shrink-0">
                <Icon size={20} className="text-dark" strokeWidth={1.8} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-dark">{label}</div>
                <div className="text-xs text-gray-400">{desc}</div>
              </div>
              <ChevronRight size={16} className="text-gray-300 shrink-0" />
            </Link>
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
