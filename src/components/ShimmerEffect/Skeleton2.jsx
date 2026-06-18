const Skeleton2 = () => {
    return (
      <div className="p-4 space-y-8">
  
          {/* Three Blocks in a Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="shadow-lg rounded-2xl bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 p-6 animate-shimmer"
            >
              <div className="h-36 bg-gradient-to-r from-gray-600 via-gray-500 to-gray-600 rounded-md shimmer-effect"></div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default Skeleton2;
  