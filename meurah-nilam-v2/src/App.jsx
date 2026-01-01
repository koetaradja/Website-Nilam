import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoryTelling from './components/StoryTelling';
import Heritage from './components/Heritage';
import LegacyMarket from './components/LegacyMarket';
import Features from './components/Features';
import ScienceFacts from './components/ScienceFacts';
import ProductPricing from './components/ProductPricing';
import Footer from './components/Footer';

function App() {
  return (
    <main className="bg-cream min-h-screen text-charcoal selection:bg-gold selection:text-white relative">

      {/* 3D Background Layer - Desktop Only */}
      <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none opacity-100 hidden md:block">
        <Canvas dpr={[1, 1.5]} gl={{ antialias: true, powerPreference: "high-performance" }}>
          <Suspense fallback={null}>
            <ThreeBackground />
          </Suspense>
        </Canvas>
      </div>

      {/* 2D Background Fallback - Mobile */}
      <div className="fixed top-0 left-0 w-full h-screen z-0 md:hidden bg-gradient-to-b from-cream to-white">
        <div className="absolute inset-0 bg-[url('/models/noise.png')] opacity-5"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-deep/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <StoryTelling />
        <Heritage />
        <LegacyMarket />
        <Features />
        <ScienceFacts />
        <ProductPricing />
        <Footer />
      </div>

      <Loader />
    </main>
  );
}

export default App;
