"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import DemoOne, { DemoTwo, DemoThree, DemoFour, DemoFive, DemoSix } from "@/components/demo";
export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] as const } 
    },
  };

  return (
    <main className="min-h-screen w-full bg-black font-sans selection:bg-orange-500 selection:text-white">
      {/* Hero Section */}
      <section id="home" className="relative h-screen w-full overflow-hidden">
        {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/gym-bg.png"
          alt="IronForge Gym Background"
          fill
          className="object-cover object-center hidden md:block"
          priority
        />
        <Image
          src="/images/gym-bg-mobile.png"
          alt="IronForge Gym Background mobile"
          fill
          className="object-cover object-center block md:hidden"
          priority
        />
        <div className="absolute inset-0 bg-black/60 md:bg-black/55" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Header / Navigation */}
        <header className="flex w-full items-center justify-between px-8 py-6">
          <div className="flex items-center gap-3 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/>
            </svg>
            <span className="text-xl font-bold uppercase tracking-wide text-white">IronForge</span>
          </div>

          <nav className="hidden rounded-full border border-white/10 bg-black/20 px-2 py-1.5 backdrop-blur-md xl:flex lg:space-x-1">
            {[
              { name: "Home", href: "#home" },
              { name: "Plans", href: "#pricing" },
              { name: "Gallery", href: "#gallery" },
              { name: "Reviews", href: "#reviews" },
              { name: "Supplements", href: "#supplements" },
              { name: "Trainers", href: "#trainers" },
              { name: "Contact", href: "#contact" }
            ].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-all hover:bg-white/15 hover:text-white"
              >
                {item.name}
              </a>
            ))}
          </nav>


          <div className="flex shrink-0">
            <a href="#contact" className="group flex items-center bg-white px-5 py-2.5 text-sm font-semibold text-black rounded-full transition-all hover:scale-105">
              Join Now
              <span className="flex w-0 items-center justify-center overflow-hidden opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:w-4 group-hover:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </span>
            </a>
          </div>
        </header>

        {/* Main Hero Content */}
        <div className="flex flex-1 items-end px-8 pb-16">
          <motion.div
            className="w-full max-w-4xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              <span className="text-sm font-medium text-white">✨ Kerala's #1 Fitness Destination</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="mb-6 flex flex-col">
              <span className="text-3xl sm:text-4xl md:text-6xl font-light tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Unleash Your</span>
              <span className="text-[4.5rem] sm:text-7xl md:text-9xl font-black uppercase tracking-tighter text-white mt-1 mb-2 leading-none">Strength</span>
              <span className="text-3xl sm:text-4xl md:text-6xl font-light italic text-white/80 font-serif">Every Day</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="mb-10 max-w-2xl text-lg text-white/70 md:text-xl leading-relaxed">
              Transform your body and mind with world-class trainers, elite equipment, and a community that pushes you to your limits.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <button className="rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orange-500/30 transition-transform hover:scale-105 hover:shadow-orange-500/50">
                Get Started
              </button>
              <button className="rounded-full border border-white/30 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/50">
                View Plans
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Rotating Circular Badge */}
        <motion.div 
          className="absolute bottom-10 right-10 hidden md:flex h-36 w-36 items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="absolute inset-0 animate-spin-slow">
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <path
                id="textPath"
                d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                fill="none"
              />
              <text className="fill-white font-mono text-[9px] font-bold tracking-[0.18em] uppercase">
                <textPath href="#textPath" startOffset="0%">
                  Join Us Today • IronForge Gym • 
                </textPath>
              </text>
            </svg>
          </div>
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-red-500 shadow-[0_0_30px_rgba(249,115,22,0.8)] cursor-pointer hover:scale-110 transition-transform z-10">
            <div className="absolute inset-0 rounded-full border-2 border-orange-400 animate-pulse-ring"></div>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
          </div>
        </motion.div>
      </div>
    </section>
    
      {/* Pricing Section */}
      <div className="relative z-10 w-full bg-black">
        <DemoOne />
      </div>

      {/* Gallery Section */}
      <div id="gallery" className="relative z-10 w-full bg-black">
        <DemoTwo />
      </div>

      {/* Supplements Section */}
      <div id="supplements" className="relative z-10 w-full bg-black">
        <DemoThree />
      </div>

      {/* Trainers Section */}
      <div className="relative z-10 w-full">
        <DemoFour />
      </div>

      {/* Testimonials Section */}
      <div className="relative z-10 w-full">
        <DemoFive />
      </div>

      {/* Footer Section */}
      <div id="contact" className="relative z-10 w-full">
        <DemoSix />
      </div>
    </main>
  );
}
