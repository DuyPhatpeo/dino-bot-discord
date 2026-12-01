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

      {/* 4. Alternating Real-World Discord Experiences (4 Featured Flows) */}
      <section className="py-20 px-4 sm:px-6 relative z-10 border-t border-[#2b3040]/50">
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Trải Nghiệm Thực Tế Trên Discord
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            4 tình huống sử dụng tiêu biểu của DinoBot trong máy chủ. Bấm trực tiếp vào các nút trên khung chat để thử phản hồi tức thì.
          </p>
        </div>

        <DiscordPreview />

        {/* Quick Navigation to Dedicated Sub-Pages */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/commands"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 text-emerald-400 hover:text-emerald-300 text-xs sm:text-sm font-bold uppercase tracking-wider transition hover:scale-105 shadow-md cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span>Tra cứu toàn bộ 34 lệnh</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            to="/features"
            className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-[#202430] border border-[#2b3040] hover:border-teal-500/40 text-teal-400 hover:text-teal-300 text-xs sm:text-sm font-bold uppercase tracking-wider transition hover:scale-105 shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-teal-400" aria-hidden="true" />
            <span>Khám phá 5 module tính năng</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 5. Call To Action Footer Banner */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
