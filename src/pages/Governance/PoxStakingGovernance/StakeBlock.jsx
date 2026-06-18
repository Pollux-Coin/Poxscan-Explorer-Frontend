import { Link } from "react-router-dom";

const StakeBlock = () => {
  return (
    <div className="w-full  text-white rounded-xl shadow-lg">
      {/* Header */}
      <div className="flex flex-row items-center justify-between  pb-2">
        <div className="flex flex-row items-center space-x-6">
          <p className="text-lg font-semibold">My Stake</p>
          <div className="flex flex-row items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            <p className="text-green-500 truncate max-w-xs text-sm">TXuzAcGMU5avXSuv8g25rYAKkBkuVD3358</p>
          </div>
        </div>
        <p className="cursor-pointer text-white/50 hover:scale-105 transition-transform ease-in-out duration-200 text-xs hover:text-green-500">
          More Actions {">"}
        </p>
      </div>
      
      {/* Content */}
      <div className="grid grid-cols-3 gap-8 pt-4">
        {/* Staking Amount */}
        <div className="bg-[#ffffff11] p-4 rounded-lg shadow-md flex flex-col space-y-2">
          <p className="text-sm text-gray-300">Staking Amount</p>
          <p className="text-gray-300 text-xl">0 POX</p>
          <p className="text-gray-300">≈ $0.00</p>
          <Link to="/stake-resources" className="mt-2 bg-white/90 hover:bg-green-600 text-black py-2 px-4 rounded-lg transition text-center">Stake {">"}</Link>
        </div>

        {/* Available TRON Power */}
        <div className="bg-[#ffffff11] p-4 rounded-lg shadow-md flex flex-col space-y-2">
          <p className="text-sm text-gray-300">Available POX Power</p>
          <p className="text-xl font-bold">0</p>
          <p className="text-gray-300">Voted: 0</p>
          <button className="mt-2 bg-white/20 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition">Vote {">"}</button>
        </div>
        
        {/* Unclaimed Voting Rewards */}
        <div className="bg-[#ffffff11] p-4 rounded-lg shadow-md flex flex-col space-y-2">
          <p className="text-sm text-gray-300">Unclaimed Voting Rewards</p>
          <p className="text-xl font-bold">0 POX</p>
          <p className="text-gray-300">≈ $0.00</p>
          <button className="mt-2 bg-white/20 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition">Claim</button>
        </div>
      </div>
    </div>
  );
};

export default StakeBlock;
