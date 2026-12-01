import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import DiscordPreview from "../components/DiscordPreview";
import QuickStart from "../components/QuickStart";
import CtaSection from "../components/CtaSection";
import { ArrowRight } from "lucide-react";

const HomePage = () => {
  return (
    <div>
      {/* 1. Hero Banner (Focused MEE6-style: Headline + 2 Actions + Mascot) */}
      <Hero />

      {/* 2. Key Stats Strip */}
      <Stats />

      {/* 3. Alternating Feature Showcases (4 Featured Discord Experiences) */}
      <section className="py-20 px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Trải Nghiệm Thực Tế Trên Discord
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            4 tình huống sử dụng tiêu biểu của DinoBot trong máy chủ. Bấm trực tiếp vào các nút trên khung chat để thử phản hồi tức thì.
          </p>
        </div>

        <DiscordPreview />

        <div className="mt-14 text-center">
          <Link
            to="/commands"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-emerald-400 hover:text-emerald-300 transition-colors group"
          >
            <span>Xem toàn bộ 34 lệnh của DinoBot</span>
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* 4. Simple 3-Step Setup */}
      <QuickStart />

      {/* 5. Bottom Conversion Banner (Single Primary CTA) */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
