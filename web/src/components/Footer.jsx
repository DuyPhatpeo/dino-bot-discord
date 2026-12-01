import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const yearRange = currentYear > 2025 ? `2025 - ${currentYear}` : "2025";

  return (
    <footer className="border-t border-white/[0.08] bg-[#171922] text-slate-400 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-center text-xs sm:text-sm">
        <p>
          Copyright © {yearRange}{" "}
          <a
            href="https://github.com/DuyPhatpeo/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
          >
            DinoPeo
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
