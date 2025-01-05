import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import AuthLayout from "./layouts/authLayout";
import RootLayout from "./layouts/rootLayout";
import axiosInstance from "./lib/axios";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import HomePage from "./pages/home";
import NotificationsPage from "./pages/notifications";
import PostPage from "./pages/post";
import ProfilePage from "./pages/profile";
import NetworkPage from "./pages/network";

const App = () => {
  useQuery({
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

  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index={true} element={<HomePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="network" element={<NetworkPage />} />
        <Route path="post/:postId" element={<PostPage />} />
        <Route path="profile/:username" element={<ProfilePage />} />
      </Route>

      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  );
};

export default App;
