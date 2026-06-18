/* eslint-disable react/prop-types */
export const BlockCard = ({ title, imgSrc, stats }) => {
    return (
      <div className="reusable-box px-6 py-4">
        <p className="text-white text-opacity-50 font-medium text-sm pb-3">{title}</p>
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-row items-center space-x-4">
            <img src={imgSrc} alt={`${title}-img`} />
            <div>
              <p className="text-white text-opacity-50 text-sm pb-1">{stats.left.label}</p>
              <p className="text-white font-medium">{stats.left.value}</p>
              {stats.left.subValue && (
                <p className="text-white font-medium text-opacity-70">
                 = {stats.left.subValue}
                </p>
              )}
            </div>
          </div>
          <div>
            <p className="text-white text-opacity-50 text-sm pb-1 text-right">{stats.right.label}</p>
            <p className="text-white font-medium">{stats.right.value}</p>
            {stats.right.subValue && (
              <p className="text-white font-medium text-opacity-70 text-right">
                = {stats.right.subValue}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  };