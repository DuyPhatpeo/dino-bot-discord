import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BOT_LINKS, BOT_VERSION } from "../data/botData";
import { UserPlus, Zap } from "lucide-react";

const logo = "/logo.png";

const Hero = () => {
  return (
    <section
      className="relative min-h-[82vh] flex items-center justify-center pt-28 pb-20 sm:pb-24 px-4 sm:px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #064e3b 0%, #047857 42%, #0d4b3e 76%, #1e212b 100%)",
      }}
    >
      {/* Subtle Emerald Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] sm:w-[1000px] h-[440px] bg-emerald-400/15 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* Smooth Transition into Gray Body (#1e212b) */}
      <div className="absolute inset-x-0 bottom-0 h-32 sm:h-40 bg-gradient-to-b from-transparent via-[#1e212b]/75 to-[#1e212b] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        {/* Left Column: Clean Mascot Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex items-center justify-center relative"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-white/15 blur-3xl pointer-events-none"></div>
            <img
              src={logo}
              alt="DinoBot Mascot"
              className="relative z-10 w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
            />
          </div>
        </motion.div>

        {/* Right Column: Clean Typography & 2 Focused Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5"
        >
          <Link
            to="/versions"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-200/90 hover:text-white transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-300"></span>
            <span>Phiên bản v{BOT_VERSION} • 34 Lệnh</span>
          </Link>

          <div className="space-y-1">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[1.08]">
              DINOBOT
            </h1>
            <p className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-emerald-200 uppercase">
              BOT DISCORD TOÀN DIỆN
            </p>
          </div>

          <p className="text-base sm:text-lg text-emerald-50/90 max-w-lg leading-relaxed">
            Phát nhạc đa nền tảng, quản trị tức thì và mini games giải trí trực tiếp bằng Slash Commands trên Discord.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href={BOT_LINKS.invite}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-white hover:bg-emerald-50 text-emerald-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-black/20 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-emerald-900" aria-hidden="true" />
              <span>Thêm Vào Discord</span>
            </a>

            <Link
              to="/features"
              className="flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-black/25 hover:bg-black/40 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-sm hover:scale-[1.03] transition-all cursor-pointer"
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
