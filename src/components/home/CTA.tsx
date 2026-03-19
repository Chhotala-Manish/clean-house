import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="bg-blue-600 text-white rounded-3xl p-12 text-center shadow-lg">
      <h2 className="text-3xl font-bold mb-4">Ready for a Cleaner Home?</h2>

      <div className="mb-6 opacity-90">Book your service in just a few clicks.</div>

      <Link
        to="/booking"
        className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold"
      >
        Book Now
      </Link>
    </section>
  );
};

export default CTA;
