import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FEATURE_MODULES } from "../data/botData";
import {
  ShieldAlert,
  Gamepad2,
  Sparkles,
  UserCheck,
  Wrench,
  Coins,
  Music,
  ArrowRight,
  Headphones,
  Check,
} from "lucide-react";

const iconMap = {
  ShieldAlert,
  Gamepad2,
  Sparkles,
  UserCheck,
  Wrench,
  Coins,
  Music,
  Headphones,
};

const Features = () => {
  return (
    <section id="features" className="py-16 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
            Hệ Thống Tính Năng
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight mb-4">
            34 Lệnh Tích Hợp Sẵn Trong{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              5 Module Chuyên Sâu
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            DinoBot hoạt động 100% bằng Slash Commands (<code className="px-1.5 py-0.5 rounded bg-[#171a21] border border-slate-700 text-emerald-400 font-mono text-xs">/</code>) và Prefix (<code className="px-1.5 py-0.5 rounded bg-[#171a21] border border-slate-700 text-emerald-400 font-mono text-xs">!</code>) trực tiếp trong kênh chat. Không cần cấu hình web rườm rà.
          </p>
        </div>

        {/* Bento Grid 5 Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURE_MODULES.map((module, idx) => {
            const IconComponent = iconMap[module.iconName] || Sparkles;
            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="p-6 sm:p-7 rounded-3xl bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  {/* Top Bar: Icon & Module Status */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      SẴN SÀNG
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors">
                    {module.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    {module.desc}
                  </p>

                  {/* Feature Bullets / Command Highlights */}
                  <ul className="space-y-2.5 pt-4 border-t border-[#2b3040] text-xs sm:text-sm text-slate-300">
                    {module.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="font-medium text-slate-200">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom link to view commands */}
                <div className="mt-6 pt-4 border-t border-[#2b3040]">
                  <Link
                    to="/commands"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition group/link"
                  >
                    <span>Xem danh sách lệnh {module.title.toLowerCase()}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
