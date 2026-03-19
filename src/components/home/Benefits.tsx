import React from "react";

const Benefits = () => {
  const benefits = [
    { title: "Verified Staff" },
    { title: "All Supplies Included" },
    { title: "Flexible Booking" },
    { title: "Affordable Pricing" },
  ];

  return (
    <section className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
      {benefits.map((item, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition text-center border"
        >
          <p className="font-semibold text-gray-800">{item.title}</p>
        </div>
      ))}
    </section>
  );
};

export default Benefits;
