import React from "react";
import { motion } from "framer-motion";
import { BOT_LINKS } from "../data/botData";
import { UserPlus } from "lucide-react";

const logo = "/logo.png";

const CtaSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 relative z-10 overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-[#202430] to-[#1a1d26] p-8 sm:p-14 text-center backdrop-blur-2xl shadow-2xl shadow-emerald-950/20 overflow-hidden"
        >
          {/* Logo */}
          <div className="mb-6">
            <img
              src={logo}
              alt="DinoBot Logo"
              className="w-16 h-16 sm:w-20 sm:h-20 mx-auto object-contain"
            />
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4 max-w-2xl mx-auto leading-tight">
            Sẵn Sàng Nâng Cấp Máy Chủ Cùng DinoBot?
          </h2>

          <p className="text-slate-300 text-sm sm:text-lg max-w-lg mx-auto mb-8 leading-relaxed">
            Thêm bot vào máy chủ hoàn toàn miễn phí. Không cần cấu hình web rườm rà, sử dụng ngay lập tức bằng Slash Commands.
          </p>

          {/* Single Focused Primary CTA */}
          <div className="flex flex-col items-center gap-4">
            <a
              href={BOT_LINKS.invite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm sm:text-base uppercase tracking-wider shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.03] transition-all cursor-pointer"
            >
              <UserPlus className="w-5 h-5 text-slate-950" aria-hidden="true" />
              <span>Thêm DinoBot Vào Discord</span>
            </a>

            <a
              href={BOT_LINKS.support}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
            >
              Cần trợ giúp? Tham gia máy chủ hỗ trợ →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
