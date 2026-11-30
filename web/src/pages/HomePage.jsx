import React from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import QuickStart from "../components/QuickStart";
import Features from "../components/Features";
import DiscordPreview from "../components/DiscordPreview";
import Commands from "../components/Commands";
import CtaSection from "../components/CtaSection";

const HomePage = () => {
  return (
    <div>
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Key Stats Bar */}
      <Stats />

      {/* 3. 3-Step Quick Start Guide (Direct on Discord, No Web Config) */}
      <QuickStart />

      {/* 4. Core Features Bento Grid (5 Real Modules) */}
      <Features />

      {/* 5. Live Interactive Command Explorer */}
      <Commands />

      {/* 6. Interactive Discord Chat Simulation */}
      <section className="py-16 px-4 sm:px-6 relative z-10 border-t border-[#2b3040]/50">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
            Trải Nghiệm Thực Tế
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Thử Nghiệm Lệnh Trên Discord
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Bấm chọn các nút tab bên dưới để xem cách DinoBot phản hồi tin nhắn nhúng và nút bấm trong kênh chat
          </p>
        </div>
        <DiscordPreview />
      </section>

      {/* 7. Call To Action Footer Banner */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
