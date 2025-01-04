import { Loader } from "lucide-react";
import { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const isLoading = false;
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ username, password });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-1 w-full max-w-md"
    >
      <label className="form-control w-full">
        <div className="label">
          <label className="label-text font-medium">Username</label>
        </div>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input input-bordered w-full"
          required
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
          required
        />
      </label>

      <button type="submit" className="btn btn-primary w-full mt-4">
        {isLoading ? <Loader className="size-5 animate-spin" /> : "Login"}
      </button>
    </form>
  );
};
export default Login;
