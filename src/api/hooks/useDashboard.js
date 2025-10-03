import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../axios";

const fetchDashboardSummary = async () => {
  const res = await axiosInstance.get("/api/dashboard/summary");
  return res.data.data; // ✅ only return the `data` field
};

export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: fetchDashboardSummary,
  });
};
