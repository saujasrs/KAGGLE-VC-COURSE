import { useState, useEffect } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface SnowflakeItem {
  id: string;
  x: number;
  size: number;
  speed: number;
  opacity: number;
  rotateDuration: number;
  rotateDirection: number;
  sway: number;
  swayDuration: number;
}

interface BalloonItem {
  id: string;
  x: number;
  size: number;
  speed: number;
  opacity: number;
  sway: number;
  swayDuration: number;
  swayAngle: number;
  color: string;
}

export default function App() {
  const [activeSpawning, setActiveSpawning] = useState<'snowflakes' | 'balloons' | null>(null);
  const [triggerKey, setTriggerKey] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  
  const [snowflakes, setSnowflakes] = useState<SnowflakeItem[]>([]);
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);

  // Sound or subtle feedback if needed can be simulated visually
  const triggerSnowflakes = () => {
    setActiveSpawning('snowflakes');
    setTriggerKey((prev) => prev + 1);
  };

  const triggerBalloons = () => {
    setActiveSpawning('balloons');
    setTriggerKey((prev) => prev + 1);
  };

  const terminateEffect = () => {
    setActiveSpawning(null);
    setTimeLeft(0);
  };

  const removeSnowflake = (id: string) => {
    setSnowflakes((prev) => prev.filter((item) => item.id !== id));
  };

  const removeBalloon = (id: string) => {
    setBalloons((prev) => prev.filter((item) => item.id !== id));
  };

  // High-precision millisecond countdown and spawning window lifecycle controller
  useEffect(() => {
    if (!activeSpawning) {
      setTimeLeft(0);
      return;
    }

    setTimeLeft(5.0);
    const startTime = Date.now();
    const duration = 5000; // 5 seconds of active spawning

    const intervalId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, (duration - elapsed) / 1000);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        setActiveSpawning(null);
        clearInterval(intervalId);
      }
    }, 16); // ~60fps millisecond countdown updates

    return () => clearInterval(intervalId);
  }, [activeSpawning, triggerKey]);

  // Snowflakes continuous spawner while active (interval)
  useEffect(() => {
    if (activeSpawning !== 'snowflakes') return;

    // Spawn a medium size snowflake crystal periodically
    const spawnTimer = setInterval(() => {
      const freshSnowflake: SnowflakeItem = {
        id: Math.random().toString(36).substring(2, 9),
        x: 4 + Math.random() * 92, // Spread across screen width
        size: 16 + Math.random() * 12, // Medium size (16px to 28px)
        speed: 3.5 + Math.random() * 2.0, // Falling duration: 3.5s to 5.5s
        opacity: 0.35 + Math.random() * 0.5, // Soft elegant transparency
        rotateDuration: 6 + Math.random() * 10, // Full rotation cycle length
        rotateDirection: Math.random() > 0.5 ? 1 : -1,
        sway: 15 + Math.random() * 30, // Sway amount (amplitude)
        swayDuration: 2.5 + Math.random() * 2, // Sway cycle duration (frequency)
      };

      setSnowflakes((prev) => [...prev, freshSnowflake]);
    }, 120); // Balanced snow shower frequency (every 120ms)

    return () => clearInterval(spawnTimer);
  }, [activeSpawning]);

  // Balloons continuous spawner while active (interval)
  useEffect(() => {
    if (activeSpawning !== 'balloons') return;

    // Rich, professional pastel colors that maintain a premium, formal atmosphere
    const formalPastels = [
      '#4f46e5', // Royal Indigo
      '#06b6d4', // Premium Slate Cyan
      '#0d9488', // Modern Pine Teal
      '#e11d48', // Classic Terracotta Rose
      '#ca8a04', // Muted Ochre Gold
      '#7c3aed', // Editorial Royal Purple
      '#0891b2', // Muted Ocean Blue
    ];

    // Spawn a medium size helium balloon vector periodically
    const spawnTimer = setInterval(() => {
      const itemColor = formalPastels[Math.floor(Math.random() * formalPastels.length)];
      const freshBalloon: BalloonItem = {
        id: Math.random().toString(36).substring(2, 9),
        x: 8 + Math.random() * 84, // Keep away from extreme viewport boundaries
        size: 34 + Math.random() * 14, // Medium diameter (34px to 48px)
        speed: 4.5 + Math.random() * 2.0, // Ascent float duration: 4.5s to 6.5s
        opacity: 0.75 + Math.random() * 0.22, // High clarity opacity
        sway: 12 + Math.random() * 18, // Side to side wiggle amount
        swayDuration: 3.0 + Math.random() * 1.8, // Swing timing
        swayAngle: 4 + Math.random() * 8, // Degrees of kinetic pitch tilt
        color: itemColor,
      };

      setBalloons((prev) => [...prev, freshBalloon]);
    }, 220); // Elegant ascendance frequency (every 220ms)

    return () => clearInterval(spawnTimer);
  }, [activeSpawning]);

  return (
    <div 
      className="min-h-screen w-full relative overflow-hidden bg-zinc-50 text-zinc-900 font-sans flex flex-col justify-between"
      style={{
        backgroundImage: 'radial-gradient(#e4e4e7 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      {/* 1. Header Navigation Area */}
      <header className="w-full border-b border-zinc-200/50 bg-white/70 backdrop-blur-md px-6 py-4 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-zinc-950 flex items-center justify-center text-white shadow-sm font-display font-medium text-sm">
            Æ
          </div>
          <div>
            <h2 className="font-display font-semibold text-sm tracking-tight text-zinc-900 leading-none">
              Aetheris Presenter
            </h2>
            <span className="text-[10px] font-mono font-medium text-zinc-400 tracking-wider">
              FORMAL ATMO FRAMEWORK
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-zinc-100 border border-zinc-200/60 rounded-md text-[11px] font-mono text-zinc-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            SYSTEM STANDARD: READY
          </div>
        </div>
      </header>

      {/* 2. Main Executive Focus UI Layer */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 py-16 relative z-10">
        
        {/* Core Description block */}
        <div className="text-center max-w-lg mx-auto mb-10 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-100 border border-zinc-200/50 rounded-full text-zinc-500 text-[10px] font-mono mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
            VIRTUAL CANVASES COMPLIANT
          </div>
          
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-[1.12]">
            Atmospheric Motion Controllers
          </h1>
          <p className="font-sans text-sm text-zinc-500 mt-2 max-w-sm mx-auto leading-relaxed">
            Initialize highly calibrated, keyframed, and responsive medium particle flows for professional keynote layers.
          </p>
        </div>

        {/* Dynamic Dual-Controller Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full mb-8">
          
          {/* controller 1: Snowflakes */}
          <button
            id="btn_snowflakes"
            onClick={triggerSnowflakes}
            className={`relative overflow-hidden flex flex-col items-center justify-center p-6 text-center border rounded-2xl transition-all duration-300 group cursor-pointer ${
              activeSpawning === 'snowflakes'
                ? 'bg-zinc-900 text-white border-zinc-950 shadow-lg scale-[1.02]'
                : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-300 hover:shadow-md hover:-translate-y-0.5'
            }`}
          >
            <div className={`p-4 rounded-xl mb-4 transition-colors duration-300 ${
              activeSpawning === 'snowflakes' ? 'bg-zinc-800 text-sky-400' : 'bg-sky-50 text-sky-600 group-hover:bg-sky-100/80'
            }`}>
              <Snowflake className={`w-7 h-7 transition-transform duration-700 ${
                activeSpawning === 'snowflakes' ? 'animate-[spin_12s_linear_infinite]' : 'group-hover:rotate-45'
              }`} />
            </div>
            
            <span className="font-display font-semibold text-lg tracking-tight">Snowflakes</span>
            <span className="text-[11px] font-mono tracking-wider mt-1.5 opacity-65 uppercase">
              5S Cascade Flow
            </span>
            
            <div className="absolute right-3.5 top-3.5 opacity-20 group-hover:opacity-35 transition-opacity">
              <span className="text-[10px] font-mono font-medium">01</span>
            </div>
          </button>

          {/* controller 2: Balloons */}
          <button
            id="btn_balloons"
            onClick={triggerBalloons}
            className={`relative overflow-hidden flex flex-col items-center justify-center p-6 text-center border rounded-2xl transition-all duration-300 group cursor-pointer ${
              activeSpawning === 'balloons'
                ? 'bg-zinc-900 text-white border-zinc-950 shadow-lg scale-[1.02]'
                : 'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-300 hover:shadow-md hover:-translate-y-0.5'
            }`}
          >
            <div className={`p-4 rounded-xl mb-4 transition-colors duration-300 ${
              activeSpawning === 'balloons' ? 'bg-zinc-800 text-amber-400' : 'bg-amber-50 text-amber-600 group-hover:bg-amber-100/80'
            }`}>
              <svg 
                viewBox="0 0 24 24" 
                width="28" 
                height="28" 
                className={`transition-all duration-300 ${
                  activeSpawning === 'balloons' ? 'scale-110 active:opacity-100' : 'group-hover:-translate-y-1'
                }`} 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
              >
                <ellipse 
                  cx="12" 
                  cy="9.5" 
                  rx="6" 
                  ry="7.5" 
                  fill={activeSpawning === 'balloons' ? 'rgba(245, 158, 11, 0.15)' : 'none'} 
                  color={activeSpawning === 'balloons' ? '#f59e0b' : 'currentColor'} 
                />
                <path d="M11 17 C11.5 17.5 12.5 17.5 13 17" stroke="currentColor" fill="none" />
                <path d="M12 17 L12 21" stroke="currentColor" />
                <path d="M11 17 H13 L12 18.5 Z" fill="currentColor" />
              </svg>
            </div>
            
            <span className="font-display font-semibold text-lg tracking-tight">Balloons</span>
            <span className="text-[11px] font-mono tracking-wider mt-1.5 opacity-65 uppercase">
              5S Helium Float
            </span>
            
            <div className="absolute right-3.5 top-3.5 opacity-20 group-hover:opacity-35 transition-opacity">
              <span className="text-[10px] font-mono font-medium">02</span>
            </div>
          </button>

        </div>

        {/* Real-time Status Deck Console */}
        <div className="max-w-md w-full relative z-10">
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
            
            <div className="flex items-center justify-between mb-4 border-b border-zinc-100 pb-3">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${activeSpawning ? 'bg-indigo-500 animate-[pulse_1.5s_infinite]' : 'bg-zinc-300'}`}></span>
                Console State Control
              </span>
              {activeSpawning && (
                <button
                  onClick={terminateEffect}
                  className="text-[10px] font-mono font-bold tracking-wider text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-100 px-2.5 py-1 rounded-md transition-colors uppercase cursor-pointer"
                >
                  Terminate Spawner
                </button>
              )}
            </div>

            <div className="space-y-4">
              
              {/* Emitter label */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-500 font-medium font-sans">Active Atmosphere:</span>
                <span className={`font-mono font-semibold tracking-tight ${activeSpawning ? 'text-zinc-900 border-b border-dashed border-zinc-300' : 'text-zinc-400'}`}>
                  {activeSpawning === 'snowflakes' ? 'SNOW_CASCADE_ACTIVE' : activeSpawning === 'balloons' ? 'BALLOON_FLOAT_ACTIVE' : 'IDLE_WAIT'}
                </span>
              </div>

              {/* High-resolution countdown stopwatch */}
              <div className="flex justify-between items-center text-sm">
                <span className="text-zinc-500 font-medium font-sans">Remaining Emitter Window:</span>
                <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                  {activeSpawning ? `${timeLeft.toFixed(2)}s` : '0.00s'}
                </span>
              </div>

              {/* Clean high-resolution timeline progress track */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] uppercase font-mono text-zinc-400 font-bold tracking-wide">
                  <span>Emitter Density Cycle</span>
                  <span>{activeSpawning ? `${Math.round((timeLeft / 5) * 100)}%` : '0%'}</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden border border-zinc-200/40 relative">
                  <div
                    className={`h-full transition-all duration-75 rounded-full relative ${
                      activeSpawning === 'snowflakes' ? 'bg-sky-500' : activeSpawning === 'balloons' ? 'bg-amber-500' : 'bg-zinc-200'
                    }`}
                    style={{ width: activeSpawning ? `${(timeLeft / 5) * 100}%` : '0%' }}
                  ></div>
                </div>
              </div>

              {/* Dynamic stats */}
              <div className="flex justify-between items-center text-xs font-mono text-zinc-400 border-t border-zinc-100 pt-3.5 mt-2">
                <span>Active Screen Particles:</span>
                <span className="text-zinc-500 font-semibold">
                  {activeSpawning === 'snowflakes' || snowflakes.length > 0
                    ? `${snowflakes.length} crystals`
                    : activeSpawning === 'balloons' || balloons.length > 0
                    ? `${balloons.length} spheres`
                    : '0 elements'
                  }
                </span>
              </div>

            </div>
          </div>
        </div>

      </main>

      {/* 3. Global Fullscreen Dynamic Motion Overlays (Pointer events none) */}
      
      {/* SECTION A: Snowflakes Particle Canvas Overlay */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        {snowflakes.map((snowflake) => (
          <motion.div
            key={snowflake.id}
            initial={{ y: -40, x: `${snowflake.x}%` }}
            animate={{
              y: '105vh',
            }}
            transition={{
              duration: snowflake.speed,
              ease: 'linear',
            }}
            onAnimationComplete={() => removeSnowflake(snowflake.id)}
            className="absolute top-0 pointer-events-none"
          >
            <motion.div
              animate={{
                x: [-snowflake.sway, snowflake.sway, -snowflake.sway],
                rotate: [0, 360 * snowflake.rotateDirection],
                opacity: [0, snowflake.opacity, snowflake.opacity, 0],
              }}
              transition={{
                x: {
                  duration: snowflake.swayDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                rotate: {
                  duration: snowflake.rotateDuration,
                  repeat: Infinity,
                  ease: 'linear',
                },
                opacity: {
                  times: [0, 0.12, 0.88, 1],
                  duration: snowflake.speed,
                  ease: 'linear',
                }
              }}
              style={{
                width: snowflake.size,
                height: snowflake.size,
              }}
            >
              {/* Ultra High-Fidelity Customizable SVG Snowflake Crystal */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-zinc-400/80 w-full h-full drop-shadow-sm">
                <line x1="12" y1="2" x2="12" y2="22" strokeLinecap="round" />
                <line x1="2" y1="12" x2="22" y2="12" strokeLinecap="round" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" strokeLinecap="round" />
                <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" strokeLinecap="round" />
                <path d="M12 5.5l3 3m-6 0l3-3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 18.5l3-3m-6 0l3 3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.5 12l3 3m0-6L5.5 12" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.5 12l-3 3m0-6l3 3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* SECTION B: Balloons Particle Canvas Overlay */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
        {balloons.map((balloon) => (
          <motion.div
            key={balloon.id}
            initial={{ y: '105vh', x: `${balloon.x}%` }}
            animate={{
              y: '-18vh',
            }}
            transition={{
              duration: balloon.speed,
              ease: 'linear',
            }}
            onAnimationComplete={() => removeBalloon(balloon.id)}
            className="absolute bottom-0 pointer-events-none"
          >
            <motion.div
              animate={{
                x: [-balloon.sway, balloon.sway, -balloon.sway],
                rotate: [-balloon.swayAngle, balloon.swayAngle, -balloon.swayAngle],
                opacity: [0, balloon.opacity, balloon.opacity, 0],
              }}
              transition={{
                x: {
                  duration: balloon.swayDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                rotate: {
                  duration: balloon.swayDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                opacity: {
                  times: [0, 0.1, 0.9, 1],
                  duration: balloon.speed,
                  ease: 'linear',
                }
              }}
              style={{
                width: balloon.size,
                height: balloon.size * 2, // Account for waving string length nicely
              }}
            >
              <svg viewBox="0 0 40 80" className="w-full h-full drop-shadow-md">
                {/* Main Shiny Balloon Body */}
                <ellipse cx="20" cy="24" rx="14" ry="17.5" fill={balloon.color} opacity="0.9" />
                {/* Teardrop Balloon bottom knot */}
                <path d="M 17.5 41 L 22.5 41 L 20 44 Z" fill={balloon.color} />
                {/* Elegant White Gloss Reflection curve highlighting 3D volume */}
                <ellipse cx="14" cy="15.5" rx="3.5" ry="6" fill="#ffffff" opacity="0.32" transform="rotate(-15 14 15.5)" />
                {/* Wavy thin dangled string */}
                <path d="M 20 44 Q 23 54 17 64 T 21 80" fill="none" stroke="#a1a1aa" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* 4. Footer Brand Area */}
      <footer className="w-full text-center py-4 border-t border-zinc-200/40 bg-zinc-100/30 text-[11px] font-mono text-zinc-400 relative z-20">
        ÆTHERIS ATMOSPHERE DESKTOP &middot; &copy; 2026 GENERAL EMITTER INTERFACE
      </footer>
    </div>
  );
}
