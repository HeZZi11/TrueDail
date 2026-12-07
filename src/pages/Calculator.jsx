import React from "react";
import MainLayout from "../layouts/MainLayout";
import CalculatorHero from "../components/sections/CalculatorHero/CalculatorHero";
import RevenueCalculator from "../components/sections/RevenueCalculator/RevenueCalculator";
import CalculatorCTA from "../components/sections/CalculatorCTA/CalculatorCTA";

const Calculator = () => {
  return (
    <MainLayout headerBg="#DDF5D2">
      <CalculatorHero />
      <RevenueCalculator />
      <CalculatorCTA />
    </MainLayout>
  );
};

export default Calculator;
