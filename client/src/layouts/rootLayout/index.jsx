import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Navigate, Outlet } from "react-router-dom";

import axiosInstance from "../../lib/axios";
import Navbar from "./navbar";
import { Loader } from "lucide-react";

const RootLayout = () => {
  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get("/users/user/auth-user");
        return response.data.data;
      } catch (error) {
        if (error.response && error.response.status === 401) {
          return null;
        } else {
          toast.error(error?.response?.data?.message || "Something went wrong");
        }
      }
    },
  });

  if (isLoading)
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader size="25" className="animate-spin" />
      </div>
    );

  return authUser ? (
    <div className="min-h-screen bg-base-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  ) : (
    <Navigate to="/auth/login" />
  );
};

export default RootLayout;
