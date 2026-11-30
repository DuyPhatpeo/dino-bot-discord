import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import QuickStart from "../components/QuickStart";
import DiscordPreview from "../components/DiscordPreview";
import CtaSection from "../components/CtaSection";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";

const HomePage = () => {
  return (
    <div>
      {/* 1. Hero Banner */}
      <Hero />

      {/* 2. Key Stats Bar */}
      <Stats />

      {/* 3. 3-Step Quick Start Guide (Direct on Discord) */}
      <QuickStart />

      {/* 4. Interactive Discord Chat Simulation */}
      <section className="py-16 px-4 sm:px-6 relative z-10 border-t border-[#2b3040]/50">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
            Trải Nghiệm Thực Tế
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Thử Nghiệm Phản Hồi Của DinoBot
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Bấm chọn các tab bên dưới để xem cách bot phản hồi tin nhắn nhúng và nút bấm trong kênh chat Discord
          </p>
        </div>

        <DiscordPreview />

        {/* Quick Navigation to Dedicated Sub-Pages */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/commands"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 text-emerald-400 hover:text-emerald-300 text-xs sm:text-sm font-bold uppercase tracking-wider transition hover:scale-105 shadow-md cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Tra cứu toàn bộ 34 lệnh</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/features"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#202430] border border-[#2b3040] hover:border-teal-500/40 text-teal-400 hover:text-teal-300 text-xs sm:text-sm font-bold uppercase tracking-wider transition hover:scale-105 shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Khám phá 5 module tính năng</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. Call To Action Footer Banner */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
