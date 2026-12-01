import React from "react";
import { Link } from "react-router-dom";
import { BOT_LINKS, BOT_VERSION } from "../data/botData";
import { Github, MessageSquare } from "lucide-react";

const logo = "/logo.png";

const FOOTER_LINKS = [
  { name: "Trang Chủ", path: "/" },
  { name: "Tính Năng", path: "/features" },
  { name: "Lệnh Bot", path: "/commands" },
  { name: "Hỏi Đáp", path: "/faq" },
  { name: "Phiên Bản", path: "/versions" },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#12141a] text-slate-300 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* Top Row: Brand on left, Navigation & Socials on right */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          {/* Brand Summary */}
          <div className="space-y-3 max-w-sm">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5 group cursor-pointer"
            >
              <img
                src={logo}
                alt="DinoBot Logo"
                className="w-8 h-8 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-xl font-black tracking-tight text-white">
                Dino<span className="text-emerald-400">Bot</span>
              </span>
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Bot Discord đa năng phát nhạc, quản trị và mini games bằng Slash Commands.
            </p>
          </div>

          {/* Navigation Links + Social Icons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 lg:gap-8">
            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-300"
            >
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={link.path === "/" ? scrollToTop : undefined}
                  className="hover:text-emerald-400 transition-colors py-1"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={BOT_LINKS.support}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord Hỗ Trợ"
                title="Discord Hỗ Trợ"
                className="w-10 h-10 rounded-xl bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BOT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mã Nguồn GitHub"
                title="Mã Nguồn GitHub"
                className="w-10 h-10 rounded-xl bg-[#202430] border border-[#2b3040] hover:border-emerald-500/40 text-slate-300 hover:text-emerald-400 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright, Version & Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} DinoBot. Phát triển bởi DuyPhat.</span>
            <span className="text-slate-600" aria-hidden="true">•</span>
            <Link
              to="/versions"
              className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
            >
              v{BOT_VERSION}
            </Link>
          </div>

          <p>
            Dự án độc lập, không liên kết chính thức với Discord Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
