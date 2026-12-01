import React from "react";
import Commands from "../components/Commands";
import CtaSection from "../components/CtaSection";

const CommandsPage = () => {
  return (
    <div className="pt-24">
      <div className="pb-12">
        <Commands />
      </div>
      <CtaSection />
    </div>
  );
};

export default CommandsPage;
