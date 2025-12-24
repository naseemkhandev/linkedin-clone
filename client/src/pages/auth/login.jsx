import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

import axiosInstance from "../../lib/axios";

const Login = () => {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("demo@gmail.com");
  const [password, setPassword] = useState("demopassword");

  const { mutate: loginMutation, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post("/auth/login", data);
      return response.data.data;
    },
    onSuccess: (data) => {
      const token = data.token;
      localStorage.setItem("token", token);
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("You have successfully logged in");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Something went wrong");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation({ email, password });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-1 w-full max-w-md"
    >
      <label className="form-control w-full">
        <div className="label">
          <label className="label-text font-medium">Email</label>
        </div>
        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input input-bordered w-full"
        />
      </label>

      <label className="form-control w-full">
        <div className="label">
          <label className="label-text font-medium">Password</label>
        </div>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input input-bordered w-full"
        />
      </label>

      <button type="submit" className="btn btn-primary w-full mt-4">
        {isPending ? <Loader className="size-5 animate-spin" /> : "Login"}
      </button>
    </form>
  );
};
export default Login;
