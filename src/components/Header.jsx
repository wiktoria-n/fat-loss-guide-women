import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Header() {
  const [user] = useLocalStorage('user', null);
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="font-serif text-lg text-gray-900 leading-none">
          Fat Loss Guide
        </Link>
        <button
          onClick={() => navigate('/search')}
          className="p-2 rounded-full text-gray-500 hover:text-brand-600 hover:bg-brand-50 transition-colors"
          aria-label="Search"
        >
          <Search size={20} />
        </button>
      </div>
    </header>
  );
}
