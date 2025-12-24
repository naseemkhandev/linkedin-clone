const NotificationsLoadingSkeleton = () => {
  return (
    <ul className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <li key={i} className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4 flex-1">
              {/* Profile Picture */}
              <div className="skeleton h-12 w-12 rounded-full"></div>

              <div className="flex-1">
                {/* Notification Content */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="skeleton h-6 w-6 rounded-full"></div>
                  <div className="skeleton h-3 w-64 rounded"></div>
                </div>

                {/* Timestamp */}
                <div className="skeleton h-2 w-24 rounded mb-2"></div>

                {/* Related Post Preview */}
                <div className="mt-2 p-2 bg-gray-50 rounded-md flex items-center space-x-2">
                  <div className="skeleton h-10 w-10 rounded"></div>
                  <div className="flex-1">
                    <div className="skeleton h-2 w-40 rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <div className="skeleton h-8 w-8 rounded"></div>
              <div className="skeleton h-8 w-8 rounded"></div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default NotificationsLoadingSkeleton;
