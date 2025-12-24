import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bell, Home, Loader, LogOut, UserPlus } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import axiosInstance from "../../../lib/axios";

const Sidebar = ({ user }) => {
  const queryClient = useQueryClient();

  const { mutate: logoutMutation, isPending } = useMutation({
    mutationFn: async () => await axiosInstance.post("/auth/logout"),
    onSuccess: () => {
      localStorage.removeItem("token");
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("You have successfully logged out");
    },
  });

  return (
    <div className="bg-secondary rounded-lg shadow sticky top-20 h-fit">
      <div className="p-4 text-center">
        <div
          className="h-16 rounded-t-lg bg-cover bg-center"
          style={{
            backgroundImage: `url("${user.coverPicture || "/banner.png"}")`,
          }}
        />
        <Link to={`/profile/${user.username}`}>
          <img
            src={user.profilePicture || "/avatar.png"}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover object-top mx-auto mt-[-40px]"
          />
          <h2 className="text-xl font-semibold mt-2">{user.name}</h2>
        </Link>
        <p className="text-info">{user.headline}</p>
        <p className="text-info text-xs">
          {user.connections.length} connections
        </p>
      </div>
      <div className="border-t border-base-100 p-4">
        <nav>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="flex items-center py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors"
              >
                <Home className="mr-2" size={20} /> Home
              </Link>
            </li>
            <li>
              <Link
                to="/network"
                className="flex items-center py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors"
              >
                <UserPlus className="mr-2" size={20} /> My Network
              </Link>
            </li>
            <li>
              <Link
                to="/notifications"
                className="flex items-center py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors"
              >
                <Bell className="mr-2" size={20} /> Notifications
              </Link>
            </li>
            <li>
              <p
                className="flex items-center py-2 px-4 rounded-md hover:bg-primary hover:text-white transition-colors cursor-pointer"
                disabled={isPending}
                onClick={() => logoutMutation()}
              >
                {isPending ? (
                  <>
                    <Loader className="mr-2 animate-spin" size={20} /> Logging
                    out...
                  </>
                ) : (
                  <>
                    <LogOut className="mr-2" size={20} /> Logout
                  </>
                )}
              </p>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-base-100 p-4">
        <Link
          to={`/profile/${user.username}`}
          className="text-sm font-semibold"
        >
          Visit your profile
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
