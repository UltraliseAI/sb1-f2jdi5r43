import { Star, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

function App() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [starsVisible, setStarsVisible] = useState([false, false, false, false, false]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 5
      });
    }
    setParticles(newParticles);

    starsVisible.forEach((_, index) => {
      setTimeout(() => {
        setStarsVisible(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, 800 + index * 100);
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950" />

      <div className="absolute inset-0 overflow-hidden">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="particle absolute rounded-full bg-cyan-400/20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-4 card-entrance">
        <div className="relative backdrop-blur-xl bg-slate-900/40 rounded-3xl p-12 md:p-16 shadow-2xl border border-cyan-500/30 glow-border">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />

          <div className="relative flex flex-col items-center space-y-8">
            <div className="flex items-center justify-center space-x-8">
              <div className="w-8 h-8 rounded-full border-2 border-purple-400/60 flex items-center justify-center glow-icon">
                <div className="w-3 h-3 bg-purple-400 rounded-full" />
              </div>

              <div className="glow-icon-center">
                <Sparkles className="w-12 h-12 text-yellow-400 drop-shadow-lg" strokeWidth={2} />
              </div>

              <div className="w-8 h-8 rounded-full border-2 border-cyan-400/60 flex items-center justify-center glow-icon">
                <div className="w-3 h-3 bg-cyan-400 rounded-full" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-center tracking-tight text-glow">
              <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
                AAA PUZZLE DONE
              </span>
            </h1>

            <div className="flex items-center space-x-2">
              {starsVisible.map((visible, index) => (
                <Star
                  key={index}
                  className={`w-8 h-8 transition-all duration-300 ${
                    visible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  fill="#FCD34D"
                  stroke="#FCD34D"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(252, 211, 77, 0.6))'
                  }}
                />
              ))}
            </div>

            <p className="text-lg md:text-xl text-cyan-200/80 font-light tracking-wide">
              Today's challenge completed successfully.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center mt-8 space-y-4">
          <button
            onClick={() => console.log('Back to puzzles clicked')}
            className="group relative px-8 py-3 rounded-full border-2 border-cyan-400/50 bg-slate-900/50 backdrop-blur-sm text-cyan-100 font-medium tracking-wide transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50"
          >
            <span className="relative z-10">Back to Puzzles</span>
            <div className="absolute inset-0 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-300" />
          </button>

          <p className="text-xs text-slate-500/60 tracking-wider">
            Deployed via Netlify automation
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
