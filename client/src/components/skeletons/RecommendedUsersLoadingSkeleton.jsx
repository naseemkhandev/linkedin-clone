const RecommendedUsersLoadingSkeleton = () => {
  return (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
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
  );
};

export default RecommendedUsersLoadingSkeleton;
