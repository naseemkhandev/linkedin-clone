import { useQuery } from "@tanstack/react-query";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";

import RootLayoutSkeleton from "../../components/skeletons/RootLayoutSkeleton";
import Navbar from "./navbar";

const RootLayout = () => {
  const { data: authUser, isPending } = useQuery({ queryKey: ["authUser"] });

  const { pathname } = useLocation();

  if (isPending) return <RootLayoutSkeleton />;

  return authUser ? (
    <div className="min-h-screen bg-base-100">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  ) : pathname === "/" ? (
    <main className="mx-auto max-w-xl px-6 py-20">
      <h1 className="text-4xl font-bold text-primary">Connect Me</h1>
      <p className="mt-5">Build a professional profile, share an update and find people to connect with. An invitation stays pending until the other member accepts it.</p>
      <p className="mt-4">Use the network page to review invitations, then open the feed to join a conversation or comment on a post.</p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link className="btn btn-primary" to="/auth/login">Sign in</Link>
        <Link className="underline" to="/auth/register">Create account</Link>
        <a className="underline" href="https://naseemkhan.dev/projects/connectme">How connections work</a>
      </div>
    </main>
  ) : (
    <Navigate to="/auth/login" />
  );
};

export default RootLayout;
