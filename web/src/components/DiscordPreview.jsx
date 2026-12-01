import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { SIMULATOR_TABS } from "../data/botData";
import { Hash, CheckCircle2, Plus, Smile } from "lucide-react";

const logo = "/logo.png";

const SHOWCASE_DETAILS = {
  play: {
    channel: "kenh-am-nhac",
    title: "Phát Nhạc Đa Nền Tảng",
    desc: "Nghe nhạc từ YouTube, Spotify, SoundCloud và Zing MP3 với độ trễ thấp, điều khiển hàng đợi trực tiếp trên tin nhắn.",
  },
  baobuakeo: {
    channel: "mini-game",
    title: "Mini Game Nút Bấm",
    desc: "Chơi Oẳn Tù Tì, Tung Xúc Xắc hay Xì Dách ngay trên kênh chat bằng nút bấm tương tác, phản hồi tức thì.",
  },
  giveaway: {
    channel: "su-kien",
    title: "Giveaway Tự Động",
    desc: "Tổ chức quay thưởng với đồng hồ đếm ngược, tự động ghi nhận vé tham gia và chọn người thắng công bằng.",
  },
  warn: {
    channel: "nhat-ky-quan-tri",
    title: "Kiểm Duyệt Nhanh Chóng",
    desc: "Cảnh cáo thành viên vi phạm kèm lý do rõ ràng, tích hợp nút thao tác phạt Mute 10 phút ngay tại chỗ.",
  },
};

const FEATURED_IDS = ["play", "baobuakeo", "giveaway", "warn"];

/**
 * Interactive Discord chat window representing one real bot command flow.
 */
const DiscordChatCard = ({ item, channelName }) => {
  const [buttonFeedback, setButtonFeedback] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleInteractiveButtonClick = (btnLabel) => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (item.id === "baobuakeo") {
      const outcomes = [
        "Hòa rồi! Cả hai cùng chọn nước đi.",
        "Bạn đã Thắng! DinoBot chịu thua.",
        "DinoBot đã Thắng! Thử lại ván mới nhé.",
      ];
      const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];
      setButtonFeedback(`Bạn chọn [${btnLabel}] -> ${randomOutcome}`);
    } else if (item.id === "giveaway") {
      setButtonFeedback(
        btnLabel === "Tham Gia"
          ? "Đã ghi nhận vé tham gia Giveaway của bạn."
          : "Hiện có 52 thành viên đang tham gia."
      );
    } else if (item.id === "play") {
      setButtonFeedback(`Đang thực thi điều khiển nhạc: ${btnLabel}`);
    } else if (item.id === "warn") {
      setButtonFeedback(
        btnLabel === "Mute 10m"
          ? "Đã áp dụng Timeout 10 phút cho @User."
          : "Đã bỏ qua thao tác phạt bổ sung."
      );
    } else {
      setButtonFeedback(`Đã thực thi: ${btnLabel}`);
    }

    timerRef.current = setTimeout(() => {
      setButtonFeedback(null);
    }, 3200);
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#1E1F22] shadow-2xl shadow-black/30 overflow-hidden text-slate-200 font-sans">
      {/* Discord Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#2B2D31] border-b border-black/25 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <Hash className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
          <span className="font-bold text-sm text-white truncate">{channelName}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 flex-shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Trực tuyến</span>
        </div>
      </div>

      {/* Discord Chat Area */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* User Prompt */}
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-xs text-white flex-shrink-0">
            DP
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs sm:text-sm text-white">DuyPhat</span>
              <span className="text-[11px] text-slate-400">Hôm nay lúc 09:30</span>
            </div>
            <div className="mt-1 inline-block max-w-full break-all px-2.5 py-1 rounded-md bg-[#2B2D31] text-xs font-mono text-emerald-400 border border-white/[0.06]">
              {item.userPrompt}
            </div>
          </div>
        </div>

        {/* Bot Response */}
        <div className="flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <img
              src={logo}
              alt="DinoBot"
              className="w-9 h-9 rounded-full object-cover p-0.5 bg-emerald-950 border border-emerald-500/40"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#1E1F22]"></span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-semibold text-xs sm:text-sm text-emerald-400">DinoBot</span>
              <span className="bg-[#5865F2] text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 uppercase tracking-wider">
                <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" /> BOT
              </span>
              <span className="text-[11px] text-slate-400">Hôm nay lúc 09:30</span>
            </div>

            {/* Discord Rich Embed */}
            <div
              className="rounded-xl bg-[#2B2D31] border-l-4 p-3.5 sm:p-4 space-y-3"
              style={{ borderLeftColor: item.response.color }}
            >
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide block">
                {item.response.author}
              </span>

              <h4 className="font-bold text-sm sm:text-base text-white">
                {item.response.title}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {item.response.fields.map((field, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg bg-black/20 ${
                      field.inline ? "col-span-1" : "col-span-1 sm:col-span-2"
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-slate-400 mb-0.5">
                      {field.name}
                    </div>
                    <div className="text-slate-100 font-medium break-words">
                      {field.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/5 text-[11px] text-slate-400">
                <span>{item.response.footer}</span>
              </div>
            </div>

            {/* Interactive Action Buttons */}
            {item.response.buttons && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {item.response.buttons.map((btn, bIdx) => (
                  <button
                    key={bIdx}
                    type="button"
                    onClick={() => handleInteractiveButtonClick(btn)}
                    className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#4E5058] hover:bg-emerald-600 text-xs font-semibold text-white transition-colors duration-150 active:scale-95 cursor-pointer"
                  >
                    {btn}
                  </button>
                ))}
              </div>
            )}

            {/* Instant Feedback Banner */}
            {buttonFeedback && (
              <div className="mt-2.5 px-3 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" aria-hidden="true" />
                <span>{buttonFeedback}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Simulated Input Bar */}
      <div className="px-4 py-2.5 bg-[#383A40] mx-3 mb-3 rounded-xl flex items-center justify-between text-xs text-slate-400 select-none">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-5 h-5 rounded-full bg-slate-600/70 flex items-center justify-center text-white flex-shrink-0">
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="truncate">Gửi tin nhắn vào #{channelName}...</span>
        </div>
        <Smile className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
};

const DiscordPreview = () => {
  const featuredItems = FEATURED_IDS.map((id) =>
    SIMULATOR_TABS.find((tab) => tab.id === id)
  ).filter(Boolean);

  return (
    <div className="max-w-6xl mx-auto space-y-20 lg:space-y-24">
      {featuredItems.map((item, idx) => {
        const meta = SHOWCASE_DETAILS[item.id];
        const isReversed = idx % 2 === 1;

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            {/* Clean Concise Description Column (Jockie Music style) */}
            <div
              className={`lg:col-span-5 space-y-3 order-1 ${
                isReversed ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <span className="text-sm font-mono font-bold text-emerald-400 block">
                {item.title}
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                {meta.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {meta.desc}
              </p>
            </div>

            {/* Interactive Discord Card Column */}
            <div
              className={`lg:col-span-7 order-2 ${
                isReversed ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <DiscordChatCard item={item} channelName={meta.channel} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default DiscordPreview;
