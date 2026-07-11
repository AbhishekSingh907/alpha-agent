'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, TrendingUp, Cpu, Landmark } from 'lucide-react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 100 } },
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center pt-32 pb-16 px-6">
      {/* Background gradients */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute top-[20%] h-[300px] w-[600px] rounded-full bg-accent-blue/10 blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] h-[350px] w-[500px] rounded-full bg-accent-purple/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="flex h-2 w-2 rounded-full bg-accent-blue animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              APEX NEURAL CORE v2.4
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl font-heading"
          >
            <span className="gradient-text">Don&apos;t just analyze companies.</span>
            <br />
            <span className="gradient-text-premium leading-tight">
              Understand them like the world&apos;s smartest investor.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-2xl text-lg text-slate-400 sm:text-xl"
          >
            APEX AI operates as a sovereign quantitative investment researcher. Give it any company, and it will synthesize financial statements, risks, and competitor positioning to decide: <strong className="text-accent-emerald">INVEST</strong> or <strong className="text-accent-rose">PASS</strong>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
          >
            <Link
              href="/dashboard"
              className="group relative inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-10 text-base font-bold text-white shadow-lg shadow-accent-blue/20 w-full sm:w-auto glow-btn hover-glow"
            >
              Start Researching
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-10 text-base font-semibold text-white w-full sm:w-auto hover-glow"
            >
              <Play className="h-5 w-5" />
              Watch Workflow
            </Link>
          </motion.div>

          {/* Live Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 w-full max-w-4xl border border-white/5 bg-white/[0.02] p-6 rounded-2xl backdrop-blur-md interactive-card"
          >
            <div className="flex flex-col items-center p-4">
              <TrendingUp className="h-6 w-6 text-accent-blue mb-2" />
              <span className="text-3xl font-extrabold text-white">12,847+</span>
              <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                Analyses Performed
              </span>
            </div>
            <div className="flex flex-col items-center p-4 border-y border-white/5 sm:border-y-0 sm:border-x">
              <Cpu className="h-6 w-6 text-accent-purple mb-2" />
              <span className="text-3xl font-extrabold text-white">94.7%</span>
              <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                Decision Accuracy
              </span>
            </div>
            <div className="flex flex-col items-center p-4">
              <Landmark className="h-6 w-6 text-accent-cyan mb-2" />
              <span className="text-3xl font-extrabold text-white">$2.3T</span>
              <span className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                Market Cap Tracked
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
