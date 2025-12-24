const PostsLoadingSkeleton = () => {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-secondary rounded-lg p-4 space-y-4">
          {/* Post Header */}
          <div className="flex gap-3">
            <div className="skeleton h-10 w-10 rounded-full"></div>
            <div className="space-y-2 flex-1">
              <div className="skeleton h-3 w-32 rounded"></div>
              <div className="skeleton h-2 w-24 rounded"></div>
            </div>
          </div>

          {/* Post Content */}
          <div className="space-y-2">
            <div className="skeleton h-3 w-full rounded"></div>
            <div className="skeleton h-3 w-5/6 rounded"></div>
          </div>

          {/* Post Image */}
          <div className="skeleton h-40 w-full rounded"></div>

          {/* Post Actions */}
          <div className="flex gap-4 pt-2 border-t border-base-300">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="skeleton h-4 w-16 rounded"></div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostsLoadingSkeleton;
