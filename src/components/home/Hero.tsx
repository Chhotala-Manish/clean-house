import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-20 text-center shadow-xl">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
        Sparkling Clean Homes,
        <br /> Without the Stress
      </h1>

      <div className="text-lg text-center opacity-90 mb-8 max-w-xl mx-auto">
        Book trusted cleaning professionals with all supplies included.
      </div>

      <Link
        to="/booking"
        className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow hover:scale-105 transition"
      >
        Book Now
      </Link>
    </section>

  );
};

export default Hero;
