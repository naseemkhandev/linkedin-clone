import { Route, Routes } from "react-router-dom";
import RootLayout from "./layouts/rootLayout";
import AuthLayout from "./layouts/authLayout";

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
        <Route path="login" element={<h1>Login</h1>} />
        <Route path="register" element={<h1>Register</h1>} />
      </Route>
    </Routes>
  );
};

export default App;
