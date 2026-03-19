import React from "react";
import ServiceCard from "./ServiceCard";
import { useServices } from "../../hooks/useServices";

const ServicesList = () => {
  const { services, loading, error, refetch } = useServices();

  if (loading) {
    return (
      <div className="text-center py-10">
        <p>Loading services...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">{error}</p>
        <button
          onClick={refetch}
          className="mt-3 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
     <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

export default ServicesList;
