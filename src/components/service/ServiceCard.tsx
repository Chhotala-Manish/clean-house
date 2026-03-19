import React from "react";
import type { Service } from "../../types/services.types";

interface Props {
  service: Service;
}

const ServiceCard = ({ service }: Props) => {
  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-xl transition group">
      {/* Title */}
      <h3 className="text-lg font-semibold mb-2 group-hover:text-blue-600 transition">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {service.description}
      </p>

      {/* Price */}
      <div className="flex items-center justify-between">
        <span className="text-blue-600 font-bold text-lg">
          ₹{service.pricePerHour}/hr
        </span>

        <button className="text-sm text-blue-600 font-medium hover:underline">
          Book →
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
