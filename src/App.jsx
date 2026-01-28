import React, { useState } from 'react'
import Hyperspeed from './Hyperspeed'
import SplitText from './SplitText'
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import { Routes, Route } from "react-router-dom";
import Antigravity from './Antigravity';
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import PixelSnow from './PixelSnow';
import Hero from './components/Hero';
import StatsQuote from "./components/StatsQuote";




function App() {
  const [open, setOpen] = useState(false);

  const handleAnimationComplete = () => {
    console.log('Text animation completed')
  }

  return (
<>
    <div className="relative w-screen min-h-screen overflow-x-hidden">
    
      {/* NAVBAR */}
      <Navbar
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
      />

      {/* MOBILE MENU */}
      
              {open && (
        <MobileMenu
          open={open}
          onClose={() => setOpen(false)}
        />
      )}
    

  {/* FULL SCREEN BACKGROUND EFFECT */}
  <section className="relative bg-black w-screen h-screen overflow-hidden">

  {/* 🔹 HYPERSPEED — FULL PAGE */}
  <div className="absolute inset-0 z-0 pointer-events-none">
    <Hyperspeed
    effectOptions={{
      onSpeedUp: () => {},
      onSlowDown: () => {},
      distortion: "turbulentDistortion",
      length: 400,
      roadWidth: 10,
      islandWidth: 20,
      lanesPerRoad: 4,
      fov: 80,
      fovSpeedUp: 150,
      speedUp: 2,
      carLightsFade: 0.4,
      totalSideLightSticks: 20,
      lightPairsPerRoadWay: 40,
      shoulderLinesWidthPercentage: 0.05,
      brokenLinesWidthPercentage: 0.1,
      brokenLinesLengthPercentage: 0.5,
      lightStickWidth: [0.12, 0.5],
      lightStickHeight: [1.3, 1.7],
      movingAwaySpeed: [60, 80],
      movingCloserSpeed: [-120, -160],
      carLightsLength: [12, 80],
      carLightsRadius: [0.05, 0.14],
      carWidthPercentage: [0.3, 0.5],
      carShiftX: [-0.8, 0.8],
      carFloorSeparation: [0, 10],
      colors: {
        roadColor: 0x080808,
        islandColor: 0x0a0a0a,
        background: 0x000000,
        shoulderLines: 0xffffff,
        brokenLines: 0xffffff,
        leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
        rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
        sticks: 0x03b3c3,
      },
    }}
  />
  </div>

 

  {/* 🔹 CONTENT LAYER (UNCHANGED) */}
  <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-6">

    <SplitText
      className="text-[7vw] max-w-5xl font-extrabold leading-tight text-white"
      style={{ color: "#ffffff" }}
      text="Your Creative Development Agency"
      delay={80}
      duration={0.6}
      ease="power3.out"
      splitType="chars"
      from={{ opacity: 0, y: 60 }}
      to={{ opacity: 1, y: 0 }}
      threshold={0.1}
      rootMargin="-100px"
      textAlign="center"
      onLetterAnimationComplete={handleAnimationComplete}
    />

    <SplitText
      className="mt-6 max-w-3xl text-lg text-white"
      style={{ color: "#ffffff" }}
      text={`We deliver secure, high-performing web applications and user-focused
      platforms backed by strong design and scalable architecture.`}
      delay={100}
      duration={0.8}
      ease="power3.out"
      splitType="words"
      from={{ opacity: 0, y: 20 }}
      to={{ opacity: 1, y: 0 }}
      threshold={0.2}
      rootMargin="-100px"
      textAlign="center"
    />

    <div className="mt-10 flex flex-wrap gap-6 justify-center">
      <button className="px-8 py-4 rounded-full bg-pink-600 text-white font-semibold hover:bg-pink-700 transition">
        Explore Our Services
      </button>

      <button className="px-8 py-4 rounded-full border-2 border-pink-600 text-pink-600 font-semibold hover:bg-pink-600 hover:text-white transition">
        Book a Free Strategy Call
      </button>
    </div>

  </div>

</section>

{/* ===== ANTIGRAVITY + TESTIMONIALS (OVERLAY) ===== */}
<section className="relative w-screen min-h-screen overflow-hidden bg-black">

  {/* 🔹 BACKGROUND — ANTIGRAVITY */}
  <div className="absolute inset-0 z-0 pointer-events-none">
    <Antigravity
      count={260}
      magnetRadius={5}
      ringRadius={6}
      waveSpeed={0.35}
      waveAmplitude={0.8}
      particleSize={1.3}
      lerpSpeed={0.05}
      color={"#ffffff"}
      autoAnimate={true}
      particleVariance={0.8}
    />
  </div>

  {/* 🔹 FOREGROUND — TESTIMONIALS (NO CHANGE) */}
  <div className="relative z-10">
    <Testimonials />
  </div>

</section>
{/*  */}

<Hero />
<StatsQuote />

  
  <FAQ />
  {/* page content */}
      <Footer />

    </div>
</>
  )
}

export default App
