"use client";

import React, { useEffect } from 'react';
import GlobalNav from '@/components/GlobalNav';
import LocalNav from '@/components/LocalNav';
import Hero from '@/components/Hero';
import HighlightsGallery from '@/components/HighlightsGallery';
import CloserLook from '@/components/CloserLook';
import NoiseControl from '@/components/NoiseControl';
import AudioPerformance from '@/components/AudioPerformance';
import Fitness from '@/components/Fitness';
import HearingHealth from '@/components/HearingHealth';
import Experience from '@/components/Experience';
import BatteryCase from '@/components/BatteryCase';
import WhyApple from '@/components/WhyApple';
import CompareAirPods from '@/components/CompareAirPods';
import AppleValues from '@/components/AppleValues';
import GlobalFooter from '@/components/GlobalFooter';

export default function Home() {
  useEffect(() => {
    // Ensure document element gets correct browser features classes that Apple scripts look for
    const htmlEl = document.documentElement;
    htmlEl.classList.remove('no-js');
    htmlEl.classList.add('js');
    
    // Apple scripts check webp and touch support
    htmlEl.classList.add('supports-webp');
    htmlEl.classList.add('no-touch');
  }, []);

  return (
    <>
      <GlobalNav />
      <LocalNav />
      <main className="main" data-user-agent="mozilla">
        <Hero />
        <HighlightsGallery />
        <CloserLook />
        <NoiseControl />
        <AudioPerformance />
        <Fitness />
        <HearingHealth />
        <Experience />
        <BatteryCase />
        <WhyApple />
        <CompareAirPods />
        <AppleValues />
      </main>
      <GlobalFooter />
    </>
  );
}
