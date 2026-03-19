import React from "react";
import ServicesList from "../components/service/ServicesList";

const Services = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-20">
        <div className="space-y-20">
          {/* Hero-like top section (same feel as home) */}
          <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-12 text-center shadow-lg">
            <h1 className="text-4xl font-bold mb-3">Our Cleaning Services</h1>
            <p className="opacity-90">
              Choose the service that fits your needs
            </p>
          </section>

          <ServicesList />
        </div>
      </div>
    </main>
  );
};

export default Services;
