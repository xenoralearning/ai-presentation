import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  FileText, 
  Workflow, 
  BookOpen, 
  Image as ImageIcon, 
  Mic2,
  Database,
  BrainCircuit,
  Sparkles,
  Zap,
  CheckCircle2,
  Layers,
  Cpu,
  BarChart3,
  ArrowRight,
  MessageSquare,
  Video,
  Globe,
  Rocket,
  Circle
} from 'lucide-react';

// --- Types ---
interface SlideProps {
  step: number;
}

// --- Animation Variants ---
const slideUp = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -50, scale: 0.95 },
  transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
};

// --- Components ---

const ParallaxElement = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div>
      {children}
    </motion.div>
  );
};

const Stars = ({ isFinal }: { isFinal?: boolean }) => {
  const starLayers = React.useMemo(() => {
    const types = ['', 'star-blue', 'star-yellow', 'star-red'];
    return [
      // Far layer
      Array.from({ length: 50 }).map((_, i) => ({
        id: `far-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1 + 0.5,
        duration: Math.random() * 4 + 4,
        type: types[Math.floor(Math.random() * types.length)],
      })),
      // Mid layer
      Array.from({ length: 30 }).map((_, i) => ({
        id: `mid-${i}`,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.8,
        duration: Math.random() * 3 + 2,
        type: types[Math.floor(Math.random() * types.length)],
      })),
    ];
  }, []);

  return (
    <div className="stars-container">
      {starLayers.map((layer, lIdx) => (
        <div key={lIdx} className="absolute inset-0">
          {layer.map((star) => (
            <motion.div
              key={star.id}
              className={`star twinkle ${star.type}`}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                '--duration': `${star.duration}s`,
              } as any}
              animate={{
                scale: isFinal ? 1.5 : 1,
                opacity: isFinal ? 0.8 : 0.4,
              }}
              transition={{ duration: 2 }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const Planets = () => {
  const planets = React.useMemo(() => [
    { id: 1, x: 15, y: 20, size: 120, color: 'radial-gradient(circle at 30% 30%, #4a5568, #1a202c)' },
    { id: 2, x: 85, y: 75, size: 80, color: 'radial-gradient(circle at 30% 30%, #2d3748, #000)' },
  ], []);

  return (
    <>
      {planets.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full opacity-20 pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
        />
      ))}
    </>
  );
};

const SpaceStation = () => {
  return (
    <motion.div
      className="absolute right-[10%] top-[30%] opacity-5 pointer-events-none"
      animate={{
        rotate: [0, 360],
      }}
      transition={{ 
        rotate: { duration: 120, repeat: Infinity, ease: "linear" },
      }}
    >
      <Rocket className="w-32 h-32 text-white rotate-45" />
    </motion.div>
  );
};

const LightStreaks = () => {
  const streaks = React.useMemo(() => Array.from({ length: 3 }).map((_, i) => ({
    id: i,
    top: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 5 + 5,
  })), []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {streaks.map(s => (
        <motion.div
          key={s.id}
          className="absolute h-[1px] w-[200px] bg-gradient-to-r from-transparent via-white to-transparent"
          style={{ top: `${s.top}%`, left: '-200px' }}
          animate={{ x: ['0vw', '120vw'] }}
          transition={{ duration: s.duration, repeat: Infinity, delay: s.delay, ease: "linear" }}
        />
      ))}
    </div>
  );
};

const Background = ({ currentSlide, currentStep }: { currentSlide: number; currentStep: number }) => {
  const isIntro = currentSlide === 0;
  const isOutro = currentSlide === SLIDES.length - 1;
  const isFinal = isOutro && currentStep === SLIDES[currentSlide].steps - 1;

  const galaxies = React.useMemo(() => {
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 300 + 200,
      color: i % 2 === 0 ? 'rgba(0, 210, 255, 0.05)' : 'rgba(157, 80, 187, 0.05)',
      duration: Math.random() * 30 + 30,
    }));
  }, []);

  return (
    <motion.div 
      className="fixed inset-0 -z-10 bg-black overflow-hidden"
      animate={{
        scale: isIntro ? [1.05, 1] : isFinal ? 1.1 : 1,
        opacity: isFinal ? 0.6 : 1,
        backgroundColor: isOutro ? "#050505" : "#000000"
      }}
      transition={{ duration: 5, ease: "easeOut" }}
    >
      <Stars isFinal={isFinal} />
      <Planets />
      <SpaceStation />
      <LightStreaks />
      
      <motion.div 
        className="nebula opacity-10"
        animate={{
          opacity: isFinal ? 0.2 : 0.1,
        }}
        transition={{ duration: 2 }}
      />
      
      {galaxies.map((g) => (
        <motion.div
          key={g.id}
          className="galaxy"
          style={{
            left: `${g.x}%`,
            top: `${g.y}%`,
            width: g.size,
            height: g.size,
            background: `radial-gradient(circle, ${g.color} 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.05, 1],
            opacity: isFinal ? [0.05, 0.1, 0.05] : [0.03, 0.06, 0.03],
          }}
          transition={{
            scale: { duration: g.duration, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: g.duration, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      ))}
    </motion.div>
  );
};

// --- Slide 1: INTRO & HOOK ---
const Slide1: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center text-center h-full max-w-5xl mx-auto px-6">
    <div className="space-y-12">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="intro-1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="space-y-4"
          >
            <h1 className="text-7xl md:text-[10rem] font-display font-black tracking-tighter leading-none">
              AI FOR <br /> EVERYONE
            </h1>
          </motion.div>
        )}
        {step === 1 && (
          <motion.div
            key="intro-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <p className="text-3xl md:text-5xl font-display font-light text-white/60 tracking-wide">
              A 3-minute exploration of <br /> what AI can really do
            </p>
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div
            key="hook"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-medium text-white/60"
            >
              <ParallaxElement>
                You’re using the most <br /> popular AI…
              </ParallaxElement>
            </motion.h1>
            
            {step >= 3 && (
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-9xl font-display font-black tracking-tighter"
              >
                <ParallaxElement>
                  Not the most powerful.
                </ParallaxElement>
              </motion.h1>
            )}

            {step >= 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl md:text-4xl font-display font-light text-white/40 tracking-widest uppercase"
              >
                <ParallaxElement>
                  And that’s the difference.
                </ParallaxElement>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

// --- Slide 2: AI SHIFT ---
const Slide2: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center text-center h-full max-w-5xl mx-auto px-6">
    <div className="space-y-16">
      <AnimatePresence mode="wait">
        {step >= 0 && (
          <motion.h2
            key="shift-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-medium text-white/60"
          >
            <ParallaxElement>
              AI is not just answering <br /> questions anymore
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step >= 1 && (
          <motion.h2
            key="shift-2"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display font-black text-gradient"
          >
            <ParallaxElement>
              It is executing real work
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-center gap-12 mt-12">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: step >= 2 ? 1 : 0, x: step >= 2 ? 0 : -30 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <Layers className="w-10 h-10 text-blue-400" />
          </div>
          <span className="text-white/40 font-mono text-xs uppercase tracking-widest">It can take input…</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.8 }}
          className="flex items-center gap-4"
        >
          <ArrowRight className="w-6 h-6 text-white/20" />
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Cpu className="w-12 h-12 text-white animate-pulse" />
          </div>
          <ArrowRight className="w-6 h-6 text-white/20" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: step >= 3 ? 1 : 0, x: step >= 3 ? 0 : 30 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-purple-400" />
          </div>
          <span className="text-white/40 font-mono text-xs uppercase tracking-widest">And deliver complete output</span>
        </motion.div>
      </div>
    </div>
  </div>
);

// --- Slide 3: REAL EXAMPLE ---
const Slide3: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center w-full">
      <div className="space-y-12 text-left">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: step >= 0 ? 1 : 0, x: step >= 0 ? 0 : -50 }}
          className="space-y-4"
        >
          <h3 className="text-3xl md:text-5xl font-display font-bold">"I gave AI raw data"</h3>
          <p className="text-white/40 text-xl">Unstructured, messy, complex information.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: step >= 1 ? 1 : 0, x: step >= 1 ? 0 : -50 }}
          className="space-y-4"
        >
          <h3 className="text-3xl md:text-5xl font-display font-bold text-blue-400">"It generated a full document"</h3>
          <p className="text-white/40 text-xl">Reports, summaries, and structured text.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: step >= 2 ? 1 : 0, x: step >= 2 ? 0 : -50 }}
          className="space-y-4"
        >
          <h3 className="text-3xl md:text-5xl font-display font-bold text-purple-400">"And a complete dashboard"</h3>
          <p className="text-white/40 text-xl">Visual insights and data analysis.</p>
        </motion.div>
      </div>

      <div className="relative flex items-center justify-center">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="data"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="w-80 h-80 glass-card flex items-center justify-center"
            >
              <Database className="w-32 h-32 text-white/20" />
            </motion.div>
          )}
          {step === 1 && (
            <motion.div 
              key="doc"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="w-80 h-80 glass-card flex items-center justify-center"
            >
              <FileText className="w-32 h-32 text-blue-400" />
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div 
              key="chart"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-80 h-80 glass-card flex items-center justify-center"
            >
              <BarChart3 className="w-32 h-32 text-purple-400" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-12 bg-white/10 backdrop-blur-xl px-8 py-4 rounded-full border border-white/20"
          >
            <span className="text-2xl font-display font-bold tracking-widest uppercase">In Minutes</span>
          </motion.div>
        )}
      </div>
    </div>
  </div>
);

// --- Slide 4: TRANSITION ---
const Slide4: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center text-center h-full max-w-5xl mx-auto px-6">
    <div className="space-y-12">
      <AnimatePresence mode="wait">
        {step >= 0 && (
          <motion.h2
            key="trans-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-medium text-white/50"
          >
            <ParallaxElement>
              But here’s the problem
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step >= 1 && (
          <motion.h2
            key="trans-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-display font-light text-white/30"
          >
            <ParallaxElement>
              Most people only use basic AI tools
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step >= 2 && (
          <motion.h2
            key="trans-3"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-display font-black text-red-500/80"
          >
            <ParallaxElement>
              They stop at ChatGPT
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step >= 3 && (
          <motion.div
            key="trans-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl md:text-4xl font-display font-bold tracking-tighter text-white/60"
          >
            <ParallaxElement>
              But that’s just the beginning
            </ParallaxElement>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

// --- Slide Tools: PAIR SYSTEM ---
interface Tool {
  name: string;
  desc: string;
  icon: React.ReactNode;
}

interface CategoryProps extends SlideProps {
  title: string;
  subtitle: string;
  tools: Tool[];
}

const SlideTools: React.FC<CategoryProps> = ({ step, title, subtitle, tools }) => (
  <div className="flex flex-col items-center justify-center h-full max-w-7xl mx-auto px-6">
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-12 text-center space-y-4"
    >
      <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white/80 uppercase tracking-[0.3em]">{title}</h2>
      <p className="text-white/40 text-xl font-display font-light">{subtitle}</p>
    </motion.div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-5xl">
      {tools.map((tool, i) => (
        <motion.div
          key={tool.name}
          initial={{ opacity: 0, x: i === 0 ? -100 : 100, y: i === 0 ? 50 : -50, rotate: i === 0 ? -10 : 10, scale: 0.8 }}
          animate={{ 
            opacity: step >= i + 1 ? 1 : 0, 
            x: step >= i + 1 ? 0 : (i === 0 ? -100 : 100),
            y: step >= i + 1 ? 0 : (i === 0 ? 50 : -50),
            rotate: step >= i + 1 ? 0 : (i === 0 ? -10 : 10),
            scale: step >= i + 1 ? 1 : 0.8,
            filter: step === i + 1 ? "drop-shadow(0 0 30px rgba(0, 210, 255, 0.4))" : "none"
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-10 flex flex-col items-center text-center space-y-6 group relative overflow-hidden"
        >
          <motion.div 
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, 2, 0],
              scale: step === i + 1 ? [1, 1.1, 1] : 1
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 0.5 
            }}
            className={`p-6 rounded-3xl bg-white/5 ${step === i + 1 ? 'text-[#00d2ff]' : 'text-white/40'} transition-colors duration-500`}
          >
            {React.cloneElement(tool.icon as React.ReactElement, { className: "w-16 h-16" })}
          </motion.div>
          
          <div className="space-y-3">
            <h3 className={`text-4xl font-display font-bold tracking-tight ${step === i + 1 ? 'text-[#00d2ff]' : 'text-white'} transition-colors`}>{tool.name}</h3>
            <p className="text-white/50 text-lg leading-relaxed font-display font-light">{tool.desc}</p>
          </div>
          
          <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-[#00d2ff]/5 transition-opacity duration-500 ${step === i + 1 ? 'opacity-100' : 'opacity-0'}`} />
        </motion.div>
      ))}
    </div>
  </div>
);

// --- Slide 7: POWER INSIGHT ---
const Slide7: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center text-center h-full max-w-5xl mx-auto px-6">
    <div className="space-y-16">
      <AnimatePresence mode="wait">
        {step >= 0 && (
          <motion.h2
            key="insight-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-medium text-white/50"
          >
            <ParallaxElement>
              The difference is not using AI
            </ParallaxElement>
          </motion.h2>
        )}
      </AnimatePresence>
      
      <AnimatePresence mode="wait">
        {step >= 1 && (
          <motion.div
            key="insight-2"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative inline-block"
          >
            <h2 className="text-6xl md:text-9xl font-display font-black tracking-tight relative">
              <ParallaxElement>
                It’s knowing <br /> <span className="text-gradient">which AI to use</span>
              </ParallaxElement>
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step >= 2 && (
          <motion.div
            key="insight-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl md:text-4xl font-display font-bold tracking-widest uppercase text-white/40"
          >
            <ParallaxElement>
              And how to use it
            </ParallaxElement>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

// --- Slide 8: OUTRO ---
const Slide8: React.FC<SlideProps> = ({ step }) => (
  <div className="flex flex-col items-center justify-center text-center h-full w-full max-w-4xl mx-auto px-6">
    <div className="space-y-12 w-full">
      <AnimatePresence mode="popLayout">
        {step >= 0 && (
          <motion.div
            key="outro-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white/60 leading-tight">
              AI is not replacing people
            </h2>
          </motion.div>
        )}
        
        {step >= 1 && (
          <motion.div
            key="outro-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-medium text-white/60 leading-tight">
              It’s replacing tasks
            </h2>
          </motion.div>
        )}

        {step >= 2 && (
          <motion.div
            key="outro-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-light text-white/40 leading-tight">
              And those who know how to use AI…
            </h2>
          </motion.div>
        )}

        {step >= 3 && (
          <motion.div
            key="outro-4"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="pt-8"
          >
            <h2 className="text-5xl md:text-7xl font-display font-black text-gradient leading-tight glow-text">
              Will replace those who don’t
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

// --- Main Presentation ---

const CAT_1 = {
  title: "AI SEARCH & KNOWLEDGE",
  subtitle: "Find answers, research, and insights instantly",
  tools: [
    { name: "Perplexity AI", desc: "Search that gives verified answers with sources", icon: <Search /> },
    { name: "Elicit", desc: "AI that reads research papers and gives insights", icon: <BookOpen /> },
  ]
};

const CAT_2 = {
  title: "DOCUMENT & ANALYSIS",
  subtitle: "Upload files and get structured insights instantly",
  tools: [
    { name: "Humata AI", desc: "Upload documents and ask anything instantly", icon: <FileText /> },
    { name: "Claude AI", desc: "Advanced reasoning and deep document analysis", icon: <MessageSquare /> },
  ]
};

const CAT_3 = {
  title: "AUTOMATION & WORKFLOWS",
  subtitle: "Automate tasks and build AI-powered workflows",
  tools: [
    { name: "Flowise", desc: "Build your own AI automation without coding", icon: <Workflow /> },
    { name: "Zapier", desc: "Connect 6,000+ apps to AI-powered workflows", icon: <Zap /> },
  ]
};

const CAT_4 = {
  title: "IMAGE GENERATION",
  subtitle: "Create high-quality visuals and designs instantly",
  tools: [
    { name: "Leonardo AI", desc: "Professional-grade visual asset generation", icon: <ImageIcon /> },
    { name: "Grok Imagine", desc: "Fast, creative, and high-fidelity image generation", icon: <Sparkles /> },
  ]
};

const CAT_5 = {
  title: "VOICE & MEDIA",
  subtitle: "Generate voice and video content with AI",
  tools: [
    { name: "ElevenLabs", desc: "The most realistic AI voice generation", icon: <Mic2 /> },
    { name: "Runway AI", desc: "Cinematic video generation from text or images", icon: <Video /> },
  ]
};

const SLIDES = [
  { component: Slide1, steps: 5 },
  { component: Slide2, steps: 4 },
  { component: Slide3, steps: 4 },
  { component: Slide4, steps: 4 },
  { component: (props: SlideProps) => <SlideTools {...props} {...CAT_1} />, steps: 3 },
  { component: (props: SlideProps) => <SlideTools {...props} {...CAT_2} />, steps: 3 },
  { component: (props: SlideProps) => <SlideTools {...props} {...CAT_3} />, steps: 3 },
  { component: (props: SlideProps) => <SlideTools {...props} {...CAT_4} />, steps: 3 },
  { component: (props: SlideProps) => <SlideTools {...props} {...CAT_5} />, steps: 3 },
  { component: Slide7, steps: 3 },
  { component: Slide8, steps: 4 },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);

  const next = useCallback(() => {
    if (isTransitioning) return;
    const slide = SLIDES[currentSlide];
    if (currentStep < slide.steps - 1) {
      setCurrentStep(prev => prev + 1);
    } else if (currentSlide < SLIDES.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(prev => prev + 1);
        setCurrentStep(0);
        setIsTransitioning(false);
      }, 400);
    }
  }, [currentSlide, currentStep, isTransitioning]);

  const prev = useCallback(() => {
    if (isTransitioning) return;
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else if (currentSlide > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        const prevSlideIndex = currentSlide - 1;
        setCurrentSlide(prevSlideIndex);
        setCurrentStep(SLIDES[prevSlideIndex].steps - 1);
        setIsTransitioning(false);
      }, 400);
    }
  }, [currentSlide, currentStep, isTransitioning]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') next();
      if (e.key === 'ArrowLeft') prev();
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [next, prev]);

  const CurrentSlideComponent = SLIDES[currentSlide].component;

  return (
    <div 
      className="presentation-container cursor-none"
      onClick={next}
      onContextMenu={(e) => { e.preventDefault(); prev(); }}
    >
      {/* Persistent Space Background */}
      <Background currentSlide={currentSlide} currentStep={currentStep} />
      
      {/* Custom Cursor - Always on top and sharp */}
      <motion.div 
        className="fixed w-4 h-4 rounded-full border border-white/40 pointer-events-none z-[100] mix-blend-difference flex items-center justify-center"
        animate={{
          x: mousePos.x - 8,
          y: mousePos.y - 8,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 50, mass: 0.1 }}
      >
        <div className="w-1 h-1 bg-white rounded-full" />
      </motion.div>

      {/* Slide Content with transition effects */}
      <div className="w-full h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full flex items-center justify-center p-4 md:p-12"
          >
            <div className="relative w-full max-w-[1920px] aspect-video flex items-center justify-center overflow-hidden">
              <CurrentSlideComponent step={currentStep} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
