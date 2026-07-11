'use client';

import { motion } from 'framer-motion';

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#030014]">
      {/* Dense Grid overlay for that terminal/bloomberg feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_60%,transparent_100%)]" />

      {/* Candlestick / Bar Chart Abstract Animations */}
      <div className="absolute inset-0 opacity-10 flex items-end justify-center gap-4 sm:gap-8 px-4 pb-10">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: '10%' }}
            animate={{
              height: [`${10 + Math.random() * 20}%`, `${30 + Math.random() * 50}%`, `${20 + Math.random() * 40}%`],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2
            }}
            className={`w-8 sm:w-16 rounded-t-sm shadow-[0_0_20px_rgba(255,255,255,0.2)] ${
              i % 3 === 0 ? 'bg-accent-emerald' : i % 2 === 0 ? 'bg-accent-blue' : 'bg-accent-purple'
            }`}
          />
        ))}
      </div>

      {/* Floating Orbs for Premium Vibe */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -50, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-10%] left-[10%] h-[400px] w-[400px] rounded-full bg-accent-blue/15 blur-[100px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[20%] right-[10%] h-[500px] w-[500px] rounded-full bg-accent-emerald/10 blur-[120px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, 30, -40, 0],
          y: [0, 40, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-10%] left-[20%] h-[450px] w-[450px] rounded-full bg-accent-purple/15 blur-[110px] pointer-events-none"
      />
    </div>
  );
}
