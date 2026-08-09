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
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50"
         style={{ maxWidth: 480, margin: '0 auto', left: '50%', transform: 'translateX(-50%)', width: '100%' }}>
      <div className="flex items-stretch">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center py-2 gap-0.5 text-xs font-medium transition-colors ${
                isActive ? 'text-brand-600' : 'text-gray-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.2 : 1.7} />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
