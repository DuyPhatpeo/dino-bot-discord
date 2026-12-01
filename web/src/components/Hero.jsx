import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BOT_LINKS, BOT_VERSION } from "../data/botData";
import { UserPlus, Zap, Gamepad2, Code, Settings, Plus } from "lucide-react";

const logo = "/logo.png";

const Hero = () => {
  return (
    <section
      className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-24 sm:pb-28 px-4 sm:px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #064e3b 0%, #047857 38%, #0d4b3e 72%, #1e212b 100%)",
      }}
    >
      {/* 1. Watermark Icon Pattern */}
      <div className="absolute inset-0 dino-watermark-pattern pointer-events-none opacity-45 z-0"></div>

      {/* 2. Emerald Center Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] sm:w-[1150px] h-[520px] bg-emerald-400/20 rounded-full blur-[140px] pointer-events-none z-0"></div>

      {/* 3. Smooth Fade Transition from Green Banner into Gray Page Body (#1e212b) */}
      <div className="absolute inset-x-0 bottom-0 h-36 sm:h-44 bg-gradient-to-b from-transparent via-[#1e212b]/75 to-[#1e212b] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Mascot Illustration with Speed Lines */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center">
            {/* Speed Lines & Flying Icons */}
            <div className="absolute -left-12 sm:-left-24 top-1/2 -translate-y-1/2 -mt-6 sm:-mt-10 w-64 sm:w-[350px] h-64 sm:h-[350px] pointer-events-none select-none rotate-[15deg] z-0">
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 350 350"
                stroke="white"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <line x1="300" y1="60" x2="100" y2="60" strokeOpacity="0.65" strokeDasharray="30 15 50 15" />
                <line x1="330" y1="120" x2="40" y2="120" strokeOpacity="0.85" strokeWidth="4.5" />
                <line x1="280" y1="180" x2="90" y2="180" strokeOpacity="0.45" strokeDasharray="15 20 40 20" />
                <line x1="310" y1="240" x2="60" y2="240" strokeOpacity="0.75" strokeDasharray="50 25" />
                <line x1="270" y1="300" x2="30" y2="300" strokeOpacity="0.55" strokeWidth="3.5" />
              </svg>

              <Gamepad2 className="absolute top-[70px] left-[140px] w-10 h-10 text-emerald-200 rotate-[20deg]" strokeWidth={2.5} aria-hidden="true" />
              <Code className="absolute top-[132px] left-[60px] w-9 h-9 text-white/90 rotate-[-15deg]" strokeWidth={2.5} aria-hidden="true" />
              <Settings className="absolute top-[190px] left-[130px] w-10 h-10 text-emerald-200 rotate-[45deg]" strokeWidth={2.5} aria-hidden="true" />
              <Plus className="absolute top-[78px] left-[50px] w-6 h-6 text-white/80" strokeWidth={3} aria-hidden="true" />
              <Plus className="absolute top-[260px] left-[90px] w-5 h-5 text-emerald-200" strokeWidth={3} aria-hidden="true" />
            </div>

            {/* Soft Halo Backdrop so green mascot pops against green banner */}
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-white/15 blur-2xl pointer-events-none"></div>

            {/* Mascot Image */}
            <div className="relative z-10 -top-2 sm:-top-4">
              <img
                src={logo}
                alt="DinoBot Mascot"
                className="w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Bold Typography & Focused Actions */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >
          {/* Version Badge */}
          <Link
            to="/versions"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/25 border border-white/20 hover:border-white/40 text-emerald-100 text-xs font-bold uppercase tracking-wider transition hover:scale-105 cursor-pointer backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
            <span>
              Phiên bản v{BOT_VERSION}{" "}
              <span className="hidden sm:inline">• Bản Cập Nhật Âm Nhạc</span> • 34 Lệnh
            </span>
          </Link>

          {/* Bold Headline */}
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[1.12] pb-1 drop-shadow-sm">
              DINOBOT
            </h1>
            <div className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-emerald-200 uppercase leading-[1.25] pb-2 sm:pb-3">
              BOT DISCORD TOÀN DIỆN
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-emerald-50/90 max-w-xl leading-relaxed font-medium">
            Phát nhạc đa nền tảng, quản trị tức thì và mini games giải trí — điều khiển 100% bằng Slash Commands (<span className="text-white font-mono font-bold">/</span>) ngay trên Discord mà không cần web dashboard phức tạp.
          </p>

          {/* Focused Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href={BOT_LINKS.invite}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-white hover:bg-emerald-50 text-emerald-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-black/25 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-emerald-900" aria-hidden="true" />
              <span>Thêm Vào Discord</span>
            </a>

            <Link
              to="/features"
              className="flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-black/30 hover:bg-black/45 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg backdrop-blur-sm hover:scale-[1.03] transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              <span>Xem Tính Năng</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
