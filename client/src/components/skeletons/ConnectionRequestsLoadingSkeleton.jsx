const ConnectionRequestsLoadingSkeleton = () => {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-2">Connection Request</h2>
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-lg p-4 flex justify-between items-center"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="skeleton h-12 w-12 rounded-full"></div>
              <div className="flex-1">
                <div className="skeleton h-3 w-32 rounded mb-2"></div>
                <div className="skeleton h-2 w-40 rounded"></div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="skeleton h-8 w-16 rounded"></div>
              <div className="skeleton h-8 w-16 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConnectionRequestsLoadingSkeleton;
