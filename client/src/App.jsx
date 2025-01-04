import { Route, Routes } from "react-router-dom";
import AuthLayout from "./layouts/authLayout";
import RootLayout from "./layouts/rootLayout";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index={true} element={<h1>Home</h1>} />
        <Route path="notifications" element={<h1>Notifications</h1>} />
        <Route path="network" element={<h1>Network</h1>} />
        <Route path="post/:postId" element={<h1>Post</h1>} />
        <Route path="porfile/:username" element={<h1>Profile</h1>} />
      </Route>

      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  );
};

export default App;
