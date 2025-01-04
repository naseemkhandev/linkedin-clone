import { useQuery } from "@tanstack/react-query";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";

const AuthLayout = () => {
  const { pathname } = useLocation();

  const { data: authUser } = useQuery({ queryKey: ["authUser"] });
  console.log(authUser);

  return authUser || authUser === undefined ? (
    <Navigate to="/" />
  ) : (
    <div className="h-dvh overflow-hidden flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <img className="mx-auto h-36 w-auto" src="/logo.svg" alt="LinkedIn" />
        <h2 className="text-center text-3xl font-semibold text-gray-900">
          {pathname === "/auth/register"
            ? "Make the most of your professional life"
            : "Sign in to your account"}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md shadow-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <Outlet />

          <div className="mt-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  {pathname === "/auth/register"
                    ? "Already on LinkedIn?"
                    : "New to LinkedIn?"}
                </span>
              </div>
            </div>
            <div className="mt-6">
              <Link
                to={
                  pathname === "/auth/register"
                    ? "/auth/login"
                    : "/auth/register"
                }
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-blue-600 bg-white hover:bg-gray-50"
              >
                {pathname === "/auth/register" ? "Sign in" : "Join now"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
