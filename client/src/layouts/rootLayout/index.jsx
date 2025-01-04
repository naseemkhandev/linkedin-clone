import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";

import { Loader } from "lucide-react";
import Navbar from "./navbar";

const RootLayout = () => {
  const { data: authUser, isLoading } = useQuery({ queryKey: ["authUser"] });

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
