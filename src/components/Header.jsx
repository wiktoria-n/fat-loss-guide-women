import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className="bg-[#F5F5F5] sticky top-0 z-40 px-4 pt-4 pb-1 flex items-center justify-between">
      <span className="font-bold text-dark text-lg tracking-tight">Daily Plan</span>
      <button
        onClick={() => navigate('/search')}
        className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-500 hover:text-dark transition-colors"
        aria-label="Search"
      >
        <Search size={18} />
      </button>
    </header>
  );
}
