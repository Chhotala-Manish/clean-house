import React from "react";
import Hero from "../components/home/Hero";
import Intro from "../components/home/Intro";
import Benefits from "../components/home/Benefits";
import ServicesPreview from "../components/home/ServicesPreview";
import Pricing from "../components/home/Pricing";
import CTA from "../components/home/CTA";

const Home = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-20">
        <Hero />
        <Intro />
        <Benefits />
        <ServicesPreview />
        <Pricing />
        <CTA />
      </div>
    </main>
  );
};

export default Home;
