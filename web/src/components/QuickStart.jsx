import React from "react";
import { UserPlus, ShieldCheck, Terminal, ArrowRight } from "lucide-react";
import { BOT_LINKS } from "../data/botData";

const STEPS = [
  {
    step: "01",
    title: "Mời Bot Vào Máy Chủ",
    desc: "Nhấn nút 'Mời Bot' để thêm DinoBot vào máy chủ Discord của bạn với quyền hạn cần thiết chỉ trong 10 giây.",
    icon: UserPlus,
    badge: "1 Cú Click",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    step: "02",
    title: "Sắp Xếp Vai Trò (Roles)",
    desc: "Kéo vai trò 'DinoBot' lên phía trên các vai trò thông thường trong Cài Đặt Máy Chủ để bot thực thi lệnh quản trị.",
    icon: ShieldCheck,
    badge: "Bảo Mật",
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/25",
  },
  {
    step: "03",
    title: "Gõ Lệnh Ngay Trên Discord",
    desc: "Gõ /help hoặc /play trong kênh chat. Toàn bộ tính năng đều được điều khiển trực tiếp trên Discord mà không cần web dashboard.",
    icon: Terminal,
    badge: "Dùng Ngay",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
  },
];

const QuickStart = () => {
  return (
    <section className="py-16 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 block">
            Bắt Đầu Dễ Dàng
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-3">
            Thiết Lập Đơn Giản Trong{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              3 Bước
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Không cần đăng nhập tài khoản hay cấu hình web phức tạp. Mọi thao tác thực hiện trực tiếp trên Discord.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative p-7 rounded-3xl bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 transition-all duration-200 flex flex-col justify-between group shadow-lg"
              >
                {/* Step indicator watermark */}
                <div className="absolute top-6 right-6 text-4xl font-black text-slate-800/80 group-hover:text-emerald-500/10 transition-colors select-none font-mono">
                  {item.step}
                </div>

                <div>
                  {/* Icon & Badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${item.accent}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${item.accent}`}>
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Footer link hint */}
                <div className="mt-6 pt-4 border-t border-[#2b3040] flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-emerald-400 transition-colors">
                  <span>Bước {item.step}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick CTA */}
        <div className="text-center mt-10">
          <a
            href={BOT_LINKS.invite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/25 hover:scale-105 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-slate-950" />
            <span>Mời DinoBot Ngay Bây Giờ</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default QuickStart;
