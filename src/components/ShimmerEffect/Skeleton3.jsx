const Skeleton3 = () => {
    return (
      <div className="p-4 space-y-8">
  
        {/* Skeleton Table */}
        <div className="shadow-lg rounded-2xl p-6 bg-gray-800">
          <div className="w-full space-y-4">
            {Array.from({ length: 5 }).map((_, rowIndex) => (
              <div
                key={rowIndex}
                className="flex space-x-4 animate-shimmer last:mb-0"
              >
                {Array.from({ length: 3 }).map((_, colIndex) => (
                  <div
                    key={colIndex}
                    className="h-10 bg-gradient-to-r from-gray-600 via-gray-500 to-gray-600 rounded-md flex-1 shimmer-effect"
                  ></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Skeleton3;
  