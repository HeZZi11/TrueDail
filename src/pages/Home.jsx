import React from "react";
import MainLayout from "../layouts/MainLayout";
import Hero from "../components/sections/Hero/Hero";
import FeatureCarousel from "../components/sections/FeatureCarousel/FeatureCarousel";
import TeamBenefits from "../components/sections/TeamBenefits/TeamBenefits";
import StickyBar from "../components/sections/StickyBar/StickyBar";
import Platform from "../components/sections/Platform/Platform";
import WorksWithTools from "../components/sections/WorksWithTools/WorksWithTools";
import Integrations from "../components/sections/Integrations/Integrations";
import BentoTestimonials from "../components/sections/BentoTestimonials/BentoTestimonials";
import OutcomeCards from "../components/sections/OutcomeCards/OutcomeCards";
import FAQ from "../components/sections/FAQ/FAQ";

const Home = () => {
  return (
    <MainLayout headerBg="#fff">
      <Hero />
      <FeatureCarousel />
      <TeamBenefits />
      <StickyBar />
      <Platform />
      <WorksWithTools />
      <Integrations />
      <BentoTestimonials />
      <OutcomeCards />
      <FAQ />
    </MainLayout>
  );
};

export default Home;
