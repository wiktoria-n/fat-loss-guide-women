import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import Nutrition from './pages/Nutrition';
import Workouts from './pages/Workouts';
import Supplements from './pages/Supplements';
import SleepStress from './pages/SleepStress';
import Progress from './pages/Progress';
import Search from './pages/Search';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

export default function App() {
  const [user] = useLocalStorage('user', null);

  if (!user?.onboardingComplete) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Onboarding />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col" style={{ maxWidth: 480, margin: '0 auto' }}>
        <Header />
        <main className="flex-1 overflow-y-auto pb-24">
          <Routes>
            <Route path="/"            element={<Home />} />
            <Route path="/nutrition"   element={<Nutrition />} />
            <Route path="/workouts"    element={<Workouts />} />
            <Route path="/supplements" element={<Supplements />} />
            <Route path="/progress"    element={<Progress />} />
            <Route path="/sleep"       element={<SleepStress />} />
            <Route path="/search"      element={<Search />} />
            <Route path="*"            element={<Navigate to="/" />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
