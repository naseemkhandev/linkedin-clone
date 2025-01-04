import { useMutation, useQuery } from "@tanstack/react-query";
import { Bell, Home, Loader, LogOut, User, Users } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../../lib/axios";

const Navbar = () => {
  const navigate = useNavigate();
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });

  const { mutate: logoutMutation, isLoading: isLogouting } = useMutation({
    mutationFn: async () => await axiosInstance.post("/auth/logout"),
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Something went wrong"),
    onSuccess: () => {
      localStorage.removeItem("token");
      navigate("/auth/login");
      toast.success("You have successfully logged out");
    },
  });

  const unreadConnectionRequestsCount = 5;
  const unreadNotificationCount = 3;

  return (
    <nav className="bg-secondary shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <img
                className="h-8 rounded"
                src="/logo-small.png"
                alt="LinkedIn"
              />
            </Link>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <Link to={"/"} className="text-neutral flex flex-col items-center">
              <Home size={20} />
              <span className="text-xs hidden md:block">Home</span>
            </Link>
            <Link
              to="/network"
              className="text-neutral flex flex-col items-center relative"
            >
              <Users size={20} />
              <span className="text-xs hidden md:block">My Network</span>
              {unreadConnectionRequestsCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 md:right-4 bg-blue-500 text-white text-xs 
										rounded-full size-3 md:size-4 flex items-center justify-center"
                >
                  {unreadConnectionRequestsCount}
                </span>
              )}
            </Link>
            <Link
              to="/notifications"
              className="text-neutral flex flex-col items-center relative"
            >
              <Bell size={20} />
              <span className="text-xs hidden md:block">Notifications</span>
              {unreadNotificationCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 md:right-4 bg-blue-500 text-white text-xs 
										rounded-full size-3 md:size-4 flex items-center justify-center"
                >
                  {unreadNotificationCount}
                </span>
              )}
            </Link>
            <Link
              to={`/profile/${authUser.username}`}
              className="text-neutral flex flex-col items-center"
            >
              <User size={20} />
              <span className="text-xs hidden md:block">Profile</span>
            </Link>

            {isLogouting ? (
              <Loader className="size-5 animate-spin w-16" />
            ) : (
              <button
                onClick={logoutMutation}
                className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
              >
                <LogOut size={20} />
                <span className="hidden md:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
