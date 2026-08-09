import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ACTIVITY_LEVELS = [
  {
    id: 'sedentary',
    label: 'Mostly desk-based',
    desc: 'Little to no exercise outside of this programme',
    multiplier: 30,
  },
  {
    id: 'light',
    label: 'Lightly active',
    desc: 'On your feet a fair bit — walking, errands, light movement',
    multiplier: 33,
  },
  {
    id: 'moderate',
    label: 'Moderately active',
    desc: 'Regular movement, active job, or already exercising',
    multiplier: 36,
  },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('light');
  const [, setUser] = useLocalStorage('user', null);
  const navigate = useNavigate();

  const calcTargets = () => {
    const level = ACTIVITY_LEVELS.find((a) => a.id === activity);
    const w = parseFloat(weight);
    const maintenance = Math.round(w * level.multiplier);
    const targetCalories = Math.round((maintenance - 400) / 50) * 50;
    const targetProtein = Math.round((w * 1.8) / 5) * 5;
    return { targetCalories, targetProtein };
  };

  const finish = () => {
    const { targetCalories, targetProtein } = calcTargets();
    const w = parseFloat(weight);
    setUser({
      name: name.trim(),
      weight: w,
      targetCalories,
      targetProtein,
      activity,
      onboardingComplete: true,
      startDate: new Date().toISOString().split('T')[0],
      startWeight: w,
    });
    navigate('/');
  };

  const { targetCalories, targetProtein } = step === 4 ? calcTargets() : {};

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#c0392b' }}>
      {/* Step 1 — Welcome */}
      {step === 1 && (
        <div className="flex-1 flex flex-col justify-center items-center p-8 text-white text-center">
          <div className="text-6xl mb-6">🔥</div>
          <h1 className="font-serif text-3xl mb-3">Fat Loss Guide</h1>
          <p className="text-white/80 text-base mb-10 max-w-xs">
            Your no-nonsense plan to lose fat without giving up your life.
          </p>
          <div className="w-full max-w-sm">
            <label className="block text-white/70 text-sm mb-2 text-left font-medium">
              First — what's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3.5 rounded-2xl text-gray-800 text-base focus:outline-none focus:ring-2 focus:ring-white mb-4"
              autoFocus
            />
            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full bg-white text-brand-600 font-semibold py-3.5 px-6 rounded-2xl text-base disabled:opacity-40 flex items-center justify-center gap-2 transition-opacity"
            >
              Get started <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2 — Weight */}
      {step === 2 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-white/70 text-sm mb-8">
              <ChevronLeft size={16} /> Back
            </button>
            <h2 className="font-serif text-2xl mb-1">Hi {name}!</h2>
            <p className="text-white/80 mb-8 text-base">
              What's your current weight?
            </p>
            <label className="block text-white/70 text-sm mb-2 font-medium">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 68"
              min="35"
              max="200"
              className="w-full px-4 py-3.5 rounded-2xl text-gray-800 text-base focus:outline-none focus:ring-2 focus:ring-white mb-2"
              autoFocus
            />
            <p className="text-white/50 text-xs mb-8">
              Used only to calculate your calorie and protein targets. Not stored anywhere outside this app.
            </p>
            <button
              onClick={() => setStep(3)}
              disabled={!weight || parseFloat(weight) < 35 || parseFloat(weight) > 200}
              className="w-full bg-white text-brand-600 font-semibold py-3.5 px-6 rounded-2xl text-base disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — Activity */}
      {step === 3 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <button onClick={() => setStep(2)} className="flex items-center gap-1 text-white/70 text-sm mb-8">
              <ChevronLeft size={16} /> Back
            </button>
            <h2 className="font-serif text-2xl mb-1">How active are you?</h2>
            <p className="text-white/80 mb-6 text-base">Day-to-day, outside of this new programme.</p>
            <div className="space-y-3 mb-8">
              {ACTIVITY_LEVELS.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setActivity(level.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                    activity === level.id
                      ? 'bg-white text-brand-600 border-white'
                      : 'border-white/30 hover:border-white/60'
                  }`}
                >
                  <div className={`font-semibold text-sm ${activity === level.id ? 'text-brand-600' : 'text-white'}`}>
                    {level.label}
                  </div>
                  <div className={`text-xs mt-0.5 ${activity === level.id ? 'text-brand-600/70' : 'text-white/70'}`}>
                    {level.desc}
                  </div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(4)}
              className="w-full bg-white text-brand-600 font-semibold py-3.5 px-6 rounded-2xl text-base flex items-center justify-center gap-2"
            >
              Calculate my targets <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4 — Results */}
      {step === 4 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <div className="text-5xl text-center mb-4">🎯</div>
            <h2 className="font-serif text-2xl text-center mb-1">Your daily targets</h2>
            <p className="text-white/80 text-center text-sm mb-8">
              Personalised to your weight and lifestyle.
            </p>

            <div className="bg-white/20 rounded-2xl p-5 mb-3 text-center">
              <div className="text-4xl font-bold mb-1">{targetCalories}</div>
              <div className="text-white/80 text-sm">calories per day</div>
            </div>

            <div className="bg-white/20 rounded-2xl p-5 mb-6 text-center">
              <div className="text-4xl font-bold mb-1">{targetProtein}g</div>
              <div className="text-white/80 text-sm">protein per day</div>
            </div>

            <p className="text-white/60 text-xs text-center mb-6">
              Start simple — hit your protein target first. The rest will follow. You can update your targets any time in Progress.
            </p>

            <button
              onClick={finish}
              className="w-full bg-white text-brand-600 font-bold py-3.5 px-6 rounded-2xl text-base flex items-center justify-center gap-2"
            >
              Start my journey 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
