import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet } from "react-router-dom";

import RootLayoutSkeleton from "../../components/skeletons/RootLayoutSkeleton";
import Navbar from "./navbar";

const RootLayout = () => {
  const { data: authUser, isPending } = useQuery({ queryKey: ["authUser"] });

  if (isPending) return <RootLayoutSkeleton />;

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
