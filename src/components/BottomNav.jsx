import { NavLink } from 'react-router-dom';
import { Home, Utensils, Dumbbell, Pill, TrendingUp } from 'lucide-react';

const tabs = [
  { to: '/',            icon: Home,       label: 'Home' },
  { to: '/nutrition',   icon: Utensils,   label: 'Nutrition' },
  { to: '/workouts',    icon: Dumbbell,   label: 'Workouts' },
  { to: '/supplements', icon: Pill,       label: 'Supplements' },
  { to: '/progress',    icon: TrendingUp, label: 'Progress' },
];

export default function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 bg-white border-t border-gray-100 z-50"
      style={{ left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480 }}
    >
      <div className="flex items-stretch px-2">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center py-3 gap-1 text-xs font-medium transition-colors relative ${
                isActive ? 'text-dark' : 'text-gray-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-1 bg-accent rounded-b-full" />
                )}
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.6} />
                <span className={isActive ? 'font-semibold' : ''}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
