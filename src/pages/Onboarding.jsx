import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'Mostly desk-based',   desc: 'Little to no exercise outside of this programme', multiplier: 30 },
  { id: 'light',     label: 'Lightly active',       desc: 'On your feet a fair bit — walking, errands, light movement', multiplier: 33 },
  { id: 'moderate',  label: 'Moderately active',    desc: 'Regular movement, active job, or already exercising', multiplier: 36 },
];

export default function Onboarding() {
  const [step, setStep]       = useState(1);
  const [name, setName]       = useState('');
  const [weight, setWeight]   = useState('');
  const [activity, setActivity] = useState('light');
  const [, setUser]           = useLocalStorage('user', null);

  const calcTargets = () => {
    const level = ACTIVITY_LEVELS.find((a) => a.id === activity);
    const w = parseFloat(weight);
    const maintenance    = Math.round(w * level.multiplier);
    const targetCalories = Math.round((maintenance - 400) / 50) * 50;
    const targetProtein  = Math.round((w * 1.8) / 5) * 5;
    return { targetCalories, targetProtein };
  };

  const finish = () => {
    const { targetCalories, targetProtein } = calcTargets();
    const w = parseFloat(weight);
    setUser({
      name: name.trim(), weight: w, targetCalories, targetProtein, activity,
      onboardingComplete: true,
      startDate: new Date().toISOString().split('T')[0],
      startWeight: w,
    });
    window.location.replace('/');
  };

  const { targetCalories, targetProtein } = step === 4 ? calcTargets() : {};

  return (
    <div className="min-h-screen bg-dark flex flex-col">

      {/* Step 1 */}
      {step === 1 && (
        <div className="flex-1 flex flex-col justify-center items-center p-8 text-center">
          <div className="w-20 h-20 rounded-3xl bg-accent flex items-center justify-center text-4xl mb-8">🔥</div>
          <h1 className="font-bold text-white text-3xl mb-2">Fat Loss Guide</h1>
          <p className="text-gray-400 text-base mb-10 max-w-xs">
            Your no-nonsense plan to lose fat without giving up your life.
          </p>
          <div className="w-full max-w-sm">
            <label className="block text-gray-400 text-sm mb-2 text-left font-medium">What's your name?</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-3.5 rounded-2xl bg-white/10 text-white placeholder-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-accent mb-4 border border-white/10"
              autoFocus
            />
            <button
              onClick={() => setStep(2)}
              disabled={!name.trim()}
              className="w-full bg-accent text-dark font-bold py-3.5 px-6 rounded-2xl text-base disabled:opacity-40 flex items-center justify-center gap-2 transition-opacity"
            >
              Get started <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <button onClick={() => setStep(1)} className="flex items-center gap-1 text-gray-400 text-sm mb-8">
              <ChevronLeft size={16} /> Back
            </button>
            <h2 className="font-bold text-2xl mb-1">Hi {name}!</h2>
            <p className="text-gray-400 mb-8 text-base">What's your current weight?</p>
            <label className="block text-gray-400 text-sm mb-2 font-medium">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 68"
              min="35" max="200"
              className="w-full px-4 py-3.5 rounded-2xl bg-white/10 text-white placeholder-gray-500 text-base focus:outline-none focus:ring-2 focus:ring-accent mb-2 border border-white/10"
              autoFocus
            />
            <p className="text-gray-600 text-xs mb-8">Used only to calculate your calorie and protein targets.</p>
            <button
              onClick={() => setStep(3)}
              disabled={!weight || parseFloat(weight) < 35 || parseFloat(weight) > 200}
              className="w-full bg-accent text-dark font-bold py-3.5 px-6 rounded-2xl text-base disabled:opacity-40 flex items-center justify-center gap-2"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <button onClick={() => setStep(2)} className="flex items-center gap-1 text-gray-400 text-sm mb-8">
              <ChevronLeft size={16} /> Back
            </button>
            <h2 className="font-bold text-2xl mb-1">How active are you?</h2>
            <p className="text-gray-400 mb-6 text-base">Day-to-day, outside of this new programme.</p>
            <div className="space-y-3 mb-8">
              {ACTIVITY_LEVELS.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setActivity(level.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all ${
                    activity === level.id
                      ? 'bg-accent border-accent text-dark'
                      : 'border-white/10 bg-white/5 text-white'
                  }`}
                >
                  <div className="font-semibold text-sm">{level.label}</div>
                  <div className={`text-xs mt-0.5 ${activity === level.id ? 'text-dark/60' : 'text-gray-400'}`}>{level.desc}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(4)}
              className="w-full bg-accent text-dark font-bold py-3.5 px-6 rounded-2xl text-base flex items-center justify-center gap-2"
            >
              Calculate my targets <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && (
        <div className="flex-1 flex flex-col justify-center p-8 text-white">
          <div className="w-full max-w-sm mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-accent flex items-center justify-center text-3xl mx-auto mb-6">🎯</div>
            <h2 className="font-bold text-2xl text-center mb-1">Your daily targets</h2>
            <p className="text-gray-400 text-sm text-center mb-8">Personalised to your weight and lifestyle.</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white/10 rounded-3xl p-5 text-center border border-white/10">
                <div className="text-4xl font-bold text-accent mb-1">{targetCalories}</div>
                <div className="text-gray-400 text-xs">calories / day</div>
              </div>
              <div className="bg-white/10 rounded-3xl p-5 text-center border border-white/10">
                <div className="text-4xl font-bold text-accent mb-1">{targetProtein}g</div>
                <div className="text-gray-400 text-xs">protein / day</div>
              </div>
            </div>

            <p className="text-gray-500 text-xs text-center mb-6">
              Start simple — hit your protein target first. You can update these any time in Progress.
            </p>
            <button
              onClick={finish}
              className="w-full bg-accent text-dark font-bold py-3.5 px-6 rounded-2xl text-base flex items-center justify-center gap-2"
            >
              Start my journey 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
