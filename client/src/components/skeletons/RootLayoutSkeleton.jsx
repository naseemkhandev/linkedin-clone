const RootLayoutSkeleton = () => {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Navbar Skeleton */}
      <nav className="bg-secondary shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Logo Skeleton */}
            <div className="skeleton h-8 w-8 rounded"></div>

            {/* Navigation Items Skeleton */}
            <div className="flex items-center gap-2 md:gap-6">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="skeleton h-5 w-5 rounded"></div>
                  <div className="skeleton h-3 w-12 rounded mt-1 hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Skeleton */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="hidden md:block sticky top-20 h-fit">
            <div className="bg-secondary rounded-lg p-6 space-y-6">
              {/* Profile Banner & Avatar */}
              <div className="space-y-4">
                <div className="skeleton h-24 w-full rounded-lg -mb-12"></div>
                <div className="flex flex-col items-center relative z-10">
                  <div className="skeleton h-20 w-20 rounded-full border-4 border-secondary"></div>
                </div>
                <div className="text-center space-y-2">
                  <div className="skeleton h-4 w-32 rounded mx-auto"></div>
                  <div className="skeleton h-3 w-24 rounded mx-auto"></div>
                  <div className="skeleton h-3 w-20 rounded mx-auto"></div>
                </div>
              </div>

              {/* Connections */}
              <div className="border-t border-base-300 pt-4">
                <div className="skeleton h-3 w-28 rounded"></div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="skeleton h-4 w-full rounded"></div>
                ))}
              </div>

              {/* Visit Profile */}
              <div className="border-t border-base-300 pt-4">
                <div className="skeleton h-4 w-32 rounded"></div>
              </div>
            </div>
          </div>

          {/* Center Feed */}
          <div className="space-y-4">
            {/* Post Creation Box Skeleton */}
            <div className="bg-secondary rounded-lg p-4 space-y-4">
              <div className="flex gap-3">
                <div className="skeleton h-10 w-10 rounded-full"></div>
                <div className="skeleton h-10 w-full rounded-full"></div>
              </div>
              <div className="flex gap-2 justify-around pt-2 border-t border-base-300">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="skeleton h-6 w-20 rounded"></div>
                ))}
              </div>
            </div>

            {/* Posts Skeleton */}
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

          {/* Right Sidebar */}
          <div className="hidden lg:block sticky top-20 h-fit">
            <div className="bg-secondary rounded-lg p-4 space-y-4">
              {/* People You May Know Header */}
              <div className="skeleton h-4 w-40 rounded"></div>

              {/* User Cards */}
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="flex gap-3 pb-3 border-b border-base-300 last:border-b-0"
                >
                  <div className="skeleton h-12 w-12 rounded-full"></div>
                  <div className="space-y-2 flex-1">
                    <div className="skeleton h-3 w-24 rounded"></div>
                    <div className="skeleton h-2 w-20 rounded"></div>
                  </div>
                  <div className="skeleton h-8 w-20 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RootLayoutSkeleton;
