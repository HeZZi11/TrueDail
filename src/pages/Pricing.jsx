import React from "react";
import MainLayout from "../layouts/MainLayout";
import PricingHero from "../components/sections/PricingHero/PricingHero";
import PilotTimeline from "../components/sections/PilotTimeline/PilotTimeline";
import PricingPlans from "../components/sections/PricingPlans/PricingPlans";
import IncludedFeatures from "../components/sections/IncludedFeatures/IncludedFeatures";

const Pricing = () => {
  return (
    <MainLayout headerBg="#04231B">
      <PricingHero />
      <PilotTimeline />
      <PricingPlans />
      <IncludedFeatures />
    </MainLayout>
  );
};

export default Pricing;
