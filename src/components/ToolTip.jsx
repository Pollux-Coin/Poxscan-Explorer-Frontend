/* eslint-disable react/prop-types */
const Tooltip = ({ text, children }) => {

  return (
    <div className="group relative flex max-w-max flex-col items-center justify-center z-50">
      {children}
      <div className="absolute left-0 top-4 ml-auto mr-auto min-w-max scale-0 
      transform rounded-lg px-3 py-2 text-xs font-medium transition-all duration-500 group-hover:scale-100">
        <div className="flex max-w-xs flex-col items-start shadow-lg">
          <div className="clip-bottom h-2 w-4 bg-gray-600"></div>
          <div className="rounded bg-gray-600 p-2 text-center text-xs text-white">
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tooltip;
