import React from "react";

export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
}

const services: Service[] = [
  {
    id: 1,
    title: "Basic Home Cleaning",
    description: "Dusting, sweeping, and mopping for everyday cleanliness.",
    price: 200,
  },
  {
    id: 2,
    title: "Deep Cleaning",
    description: "Complete home deep cleaning including hard-to-reach areas.",
    price: 400,
  },
  {
    id: 3,
    title: "Kitchen Cleaning",
    description: "Degreasing, surface cleaning, and sanitization of kitchen area.",
    price: 300,
  },
  {
    id: 4,
    title: "Bathroom Cleaning",
    description: "Tile scrubbing, stain removal, and full sanitization.",
    price: 250,
  },
  {
    id: 5,
    title: "Sofa & Upholstery Cleaning",
    description: "Deep cleaning of sofas, cushions, and fabric surfaces.",
    price: 350,
  },
  {
    id: 6,
    title: "Full House Cleaning",
    description: "End-to-end cleaning of entire home with professional equipment.",
    price: 500,
  },
];

const ServicesPreview = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((s: Service) => (
          <div
            key={s.id}
            className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-xl transition group"
          >
            <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600">
              {s.title}
            </h3>

            <p className="text-gray-600 text-sm mb-4">{s.description}</p>

            <p className="text-blue-600 font-bold text-lg">₹{s.price}/hr</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesPreview;
