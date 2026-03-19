import { useEffect, useState } from "react";
import type { Service } from "../types/services.types";
import axiosInstance from "../lib/axios";



// mock data (NOT in component)

export const getServices = async (): Promise<Service[]> => {
  const response = await axiosInstance.get<Service[]>("/services");

  // optional: simulate delay (for UI loader)
  await new Promise((res) => setTimeout(res, 500));

  return response.data;
};

export const useServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllServices = async () => {
    try {
      setLoading(true);
      const data = await getServices();
      setServices(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllServices();
  }, []);

  return {
    services,
    loading,
    error,
    refetch: fetchAllServices,
  };
};