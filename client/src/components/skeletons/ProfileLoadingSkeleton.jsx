const ProfileLoadingSkeleton = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Profile Header Skeleton */}
      <div className="bg-secondary rounded-lg p-6 space-y-4">
        {/* Cover Photo */}
        <div className="skeleton h-32 w-full rounded"></div>

        {/* Profile Info */}
        <div className="flex gap-4 -mt-12 relative z-10">
          <div className="skeleton h-24 w-24 rounded-full border-4 border-secondary"></div>
          <div className="flex-1 space-y-2 pt-4">
            <div className="skeleton h-4 w-32 rounded"></div>
            <div className="skeleton h-3 w-48 rounded"></div>
            <div className="skeleton h-3 w-40 rounded"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <div className="skeleton h-8 w-20 rounded"></div>
          <div className="skeleton h-8 w-20 rounded"></div>
        </div>
      </div>

      {/* About Section Skeleton */}
      <div className="bg-secondary rounded-lg p-6 space-y-3">
        <div className="skeleton h-4 w-20 rounded"></div>
        <div className="space-y-2">
          <div className="skeleton h-3 w-full rounded"></div>
          <div className="skeleton h-3 w-5/6 rounded"></div>
          <div className="skeleton h-3 w-4/6 rounded"></div>
        </div>
      </div>

      {/* Experience Section Skeleton */}
      <div className="bg-secondary rounded-lg p-6 space-y-4">
        <div className="skeleton h-4 w-24 rounded"></div>
        {[...Array(2)].map((_, i) => (
          <div
            key={i}
            className="border-b border-base-300 pb-4 last:border-b-0"
          >
            <div className="flex gap-4">
              <div className="skeleton h-12 w-12 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3 w-32 rounded"></div>
                <div className="skeleton h-2 w-40 rounded"></div>
                <div className="skeleton h-2 w-24 rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education Section Skeleton */}
      <div className="bg-secondary rounded-lg p-6 space-y-4">
        <div className="skeleton h-4 w-24 rounded"></div>
        {[...Array(1)].map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="skeleton h-12 w-12 rounded"></div>
            <div className="flex-1 space-y-2">
              <div className="skeleton h-3 w-32 rounded"></div>
              <div className="skeleton h-2 w-40 rounded"></div>
              <div className="skeleton h-2 w-24 rounded"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills Section Skeleton */}
      <div className="bg-secondary rounded-lg p-6 space-y-3">
        <div className="skeleton h-4 w-20 rounded"></div>
        <div className="flex flex-wrap gap-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton h-8 w-20 rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileLoadingSkeleton;
