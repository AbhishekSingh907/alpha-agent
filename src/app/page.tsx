import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Footer } from '@/components/landing/Footer';
import { CursorGlow } from '@/components/shared/CursorGlow';
import { AnimatedBackground } from '@/components/shared/AnimatedBackground';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden noise-overlay">
      <CursorGlow />
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Footer />
    </main>
  );
}
