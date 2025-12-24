import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";

import Sidebar from "../../components/common/sidebar";
import Post from "../../components/home/post/Post";
import PostCreation from "../../components/home/post/PostCreation";
import RecommendedUsers from "../../components/home/recommendedUsers";
import axiosInstance from "../../lib/axios";
import PostsLoadingSkeleton from "../../components/skeletons/PostsLoadingSkeleton";
import RecommendedUsersLoadingSkeleton from "../../components/skeletons/RecommendedUsersLoadingSkeleton";

const HomePage = () => {
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });

  const { data: recommendedUsers, isPending: isLoadingRecommended } = useQuery({
    queryKey: ["recommendedUsers"],
    queryFn: async () => {
      const res = await axiosInstance.get("/users/suggestions");
      return res.data.data;
    },
  });

  const { data: posts, isPending: isLoadingPosts } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosInstance.get("/posts/feed");
      return res.data.data;
    },
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="hidden lg:block lg:col-span-1">
        <Sidebar user={authUser} />
      </div>

      <div className="col-span-1 lg:col-span-2 order-first lg:order-none">
        <PostCreation user={authUser} />

        {isLoadingPosts ? (
          <PostsLoadingSkeleton />
        ) : (
          <>
            {posts?.map((post) => (
              <Post key={post._id} post={post} />
            ))}

            {posts?.length === 0 && (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <div className="mb-6">
                  <Users size={64} className="mx-auto text-blue-500" />
                </div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">
                  No Posts Yet
                </h2>
                <p className="text-gray-600 mb-6">
                  Connect with others to start seeing posts in your feed!
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {(isLoadingRecommended || recommendedUsers?.length > 0) && (
        <div className="col-span-1 lg:col-span-1 hidden lg:block sticky top-20 h-fit">
          <div className="bg-secondary rounded-lg shadow p-4">
            <h2 className="font-semibold mb-4">People you may know</h2>
            {isLoadingRecommended ? (
              <RecommendedUsersLoadingSkeleton />
            ) : (
              recommendedUsers?.map((user) => (
                <RecommendedUsers key={user._id} user={user} />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export default HomePage;
