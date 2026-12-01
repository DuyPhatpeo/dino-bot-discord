import React from "react";
import Features from "../components/Features";
import CtaSection from "../components/CtaSection";

const FeaturesPage = () => {
  return (
    <div className="pt-24">
      <div className="pb-12">
        <Features />
      </div>
      <CtaSection />
    </div>
  );
};

export default FeaturesPage;
