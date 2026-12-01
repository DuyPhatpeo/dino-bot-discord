import React from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import DiscordPreview from "../components/DiscordPreview";
import CtaSection from "../components/CtaSection";

const HomePage = () => {
  return (
    <div>
      {/* 1. Green Emerald Hero Banner fading into Gray Body */}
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
      </section>

      {/* 4. Full-width Emerald CTA Banner right above Footer */}
      <CtaSection />
    </div>
  );
};

export default HomePage;
