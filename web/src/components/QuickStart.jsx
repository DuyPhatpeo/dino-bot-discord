import React from "react";
import { UserPlus, ShieldCheck, Terminal } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Mời Bot Vào Máy Chủ",
    desc: "Thêm DinoBot vào máy chủ Discord với các quyền hạn cần thiết chỉ trong vài giây.",
    icon: UserPlus,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
  },
  {
    step: "02",
    title: "Sắp Xếp Vai Trò (Roles)",
    desc: "Đặt vai trò DinoBot phía trên các vai trò thành viên trong Cài Đặt Máy Chủ để bot thực thi lệnh quản trị.",
    icon: ShieldCheck,
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/25",
  },
  {
    step: "03",
    title: "Gõ Lệnh Ngay Trên Discord",
    desc: "Nhập /help hoặc /play trong kênh chat. Toàn bộ thao tác chạy trực tiếp trên Discord, không cần web dashboard.",
    icon: Terminal,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/25",
  },
];

const QuickStart = () => {
  return (
    <section className="py-16 px-4 sm:px-6 relative z-10 border-t border-[#2b3040]/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-3">
            Bắt Đầu Nhanh Trong 3 Bước
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Không cần đăng nhập hay cấu hình web phức tạp. Mọi tính năng sẵn sàng ngay khi mời bot.
          </p>
        </div>

        {/* 3 Clean Step Cards (No redundant buttons) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative p-7 rounded-3xl bg-[#202430] border border-[#2b3040] flex flex-col justify-between shadow-lg"
              >
                <div className="absolute top-6 right-6 text-4xl font-black text-slate-800/80 select-none font-mono">
                  {item.step}
                </div>

                <div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border mb-5 ${item.accent}`}>
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickStart;
