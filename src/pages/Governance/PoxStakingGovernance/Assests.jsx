import { copyToClipboard } from "../../../utils/CopyFunction";
import QRCodeGenerator from "../../../components/QRCodeGenerator";
import { useState } from "react";
import { Link } from "react-router-dom";

const SemiCircleProgress = ({ percent }) => {
  const radius = 40; // Radius of the semicircle
  const circumference = Math.PI * radius; // Total length of the arc
  const strokeDashoffset = circumference - (percent / 100) * circumference; // Progress calculation

  return (
    <div className="relative w-36 h-20 overflow-hidden">
      <svg className="w-full h-full" viewBox="0 0 100 50">
        {/* Background Arc */}
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="#333"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          className="opacity-40"
        />
        {/* Foreground Arc with gradient */}
        <defs>
          <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f6b63e" />
            <stop offset="100%" stopColor="#ffdd57" />
          </linearGradient>
        </defs>
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="url(#progress-gradient)"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-in-out drop-shadow-md"
        />
      </svg>
      {/* Percentage Label */}
      <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
        {percent}%
      </div>
    </div>
  );
};

const Assests = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [showDotOptions, setShowDotOptions] = useState(true);

  return (
    <div className="text-white p-4">
      {/* Address Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
        <div className="flex flex-row items-center gap-2">
          <p className="text-lg font-semibold">Unnamed</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-5 cursor-pointer hover:scale-110 transition-transform"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
            />
          </svg>
        </div>

        <div className="flex flex-row items-center gap-2 bg-[#202020] px-3 py-1 rounded-lg">
          <p className="text-sm">PV5NV1YPBdN6yxWhz5KoB8SZYebZXB24Hw</p>
          <svg
            onClick={() =>
              copyToClipboard("PV5NV1YPBdN6yxWhz5KoB8SZYebZXB24Hw", "Contract address copied!")
            }
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-5 cursor-pointer hover:scale-110 transition-transform"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
            />
          </svg>
          <QRCodeGenerator QRValue={"PV5NV1YPBdN6yxWhz5KoB8SZYebZXB24Hw"} />
        </div>
      </div>

      {/* Assets, Resources, and Votes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* My Assets */}
        <div className="bg-[#151515] border-[#434343] border rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <div className="space-y-4">
          <p className="text-lg font-semibold">My Assets</p>
          <p className="text-gray-400 text-base">≈ $0</p>
          <p className="text-gray-400 text-base">≈ 0 TRX</p>
          </div>
          <div className="flex gap-4 mt-3 justify-between">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-12 py-2 rounded-lg">Send</button>
            <button className="bg-green-500 hover:bg-green-600 text-white px-12 py-2 rounded-lg">Receive</button>
          </div>
        </div>

        {/* My Resources */}
        <div className="bg-[#151515] border-[#434343] border rounded-xl p-6 shadow-lg flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <p className="text-lg font-semibold">My Resources</p>
            <p className="text-blue-400 cursor-pointer hover:underline">Details {">"}</p>
          </div>
          <div className="flex justify-between items-center">
            <SemiCircleProgress percent={40} />
            <SemiCircleProgress percent={40} />
            </div>

            <div className="flex justify-between items-center">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg mt-2">
                Get Resources
              </button>
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-7 py-2 rounded-lg mt-2">
                Rent Energy
              </button>
              </div>
        </div>

        {/* My Votes */}
        <div className="bg-[#151515] border-[#434343] border rounded-xl p-6 shadow-lg">
          <div className="flex justify-between items-center">
            <p className="text-lg font-semibold">My Votes</p>
            <p className="text-blue-400 cursor-pointer hover:underline">Vote {">"}</p>
          </div>
          <div className="flex justify-between mt-4">
            <p className="text-gray-400">POX Power</p>
            <p className="text-white">0 / 0</p>
          </div>
          <div className="h-2 w-full bg-gray-700 rounded-lg overflow-hidden mt-2">
            <div className="h-2 w-0 bg-green-400 transition-all duration-500"></div>
          </div>
          <div className="flex justify-between mt-3">
            <div className="flex flex-row items-center gap-2">
            <p className="text-gray-400">Voting APY</p>
            <p className="bg-green-500 px-3 py-1 rounded-md text-xs">Up to 4.62%</p>
            </div>
            <p>0.00%</p>
          </div>
          <div className="flex justify-between mt-3">
            <p className="text-gray-400">Voting Rewards</p>
            <p>0 POX</p>
          </div>
          <div className="flex justify-between mt-4">
            <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-2 rounded-lg">
              Get POX Power
            </button>
            <button className="bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-lg">
              Claim
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-row items-center space-x-10 mt-8 mb-2">
  {/* Left Section - Title */}
  <p className="text-xl font-medium text-white">Assets</p>

  {/* Add Asset Button */}
  <div className="flex flex-row items-center gap-2 cursor-pointer hover:text-[#f6b63e] transition">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-6 h-6 text-[#f6b63e] hover:text-[#ffd27d] transition"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
    <p className="text-sm font-medium text-white">Add Asset</p>
  </div>

  {/* Toggle Button & Hide Text */}
  <div className="flex flex-row items-center gap-3">
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={() => setIsChecked(!isChecked)}
        className="sr-only peer"
      />
      <div
        className="w-10 h-5 bg-gray-600 rounded-full peer-checked:bg-[#f6b63e] transition-all 
        peer-focus:outline-none peer-focus:ring-0 peer-hover:bg-gray-500"
      >
        <div
          className="absolute left-[2px] top-[2px] w-4 h-4 bg-white rounded-full shadow-md transform 
          transition-all peer-checked:translate-x-[20px]"
        ></div>
      </div>
    </label>
    <p className="text-sm font-medium text-gray-300">Hide assets less than $0.5</p>
  </div>
</div>


      <div className="flex flex-col md:flex-row items-start space-x-4">
      {/* Token Section */}
      <div className="bg-[#151515] border border-[#434343] rounded-xl p-5 my-3 shadow-lg w-full md:w-[70%]">
        <div
          className="grid grid-cols-3 gap-4 w-full text-gray-300 border-b border-[#434343] pb-2"
          style={{ gridTemplateColumns: "3fr 1fr 1fr" }}
        >
          <p className="text-lg font-medium">Token</p>
          <p className="text-right text-lg font-medium">Amount</p>
          <p className="text-right text-lg font-medium">Action</p>
        </div>

        {/* Token Row */}
        <div
          className="grid grid-cols-3 gap-4 mt-4 items-center text-gray-200"
          style={{ gridTemplateColumns: "3fr 1fr 1fr" }}
        >
          <p className="text-lg font-semibold">POX</p>
          <div>
            <p className="text-right text-xl font-semibold">0</p>
            <p className="text-gray-400 text-sm text-nowrap">(Available: 0, Staked: 0)</p>
            <p className="text-right text-gray-400 text-sm">≈ $0</p>
          </div>
          <div className="flex flex-row items-start justify-end gap-2">
            <button className="px-4 py-1 bg-[#f6b63e] text-black rounded-lg hover:bg-[#e0a22c] transition-all">
              Send
            </button>
            <div
  onClick={() => setShowDotOptions(!showDotOptions)}
  className="cursor-pointer text-2xl font-bold flex flex-col items-center leading-none"
>
⫶
</div>
          </div>
        </div>

        {/* Dropdown Options */}
        {showDotOptions && (
          <div className="bg-[#1E1E1E] rounded-xl p-3 mt-2 space-y-2 shadow-md">
            <button className="block w-full text-left px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-white">
              Receive
            </button>
            <button className="block w-full text-left px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-white">
              MultiSig Transfer
            </button>
            <button className="block w-full text-left px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-white">
              Swap
            </button>
          </div>
        )}
      </div>

      {/* Recent Transfers */}
      <div className="bg-[#151515] border border-[#434343] rounded-xl p-5 my-3 shadow-lg w-[30%]">
        <p className="text-gray-300 text-lg font-semibold">Recent Transfers</p>
        <div className="flex flex-row items-center justify-between w-full mt-4">
          <div className="flex flex-row items-center gap-4">
            {/* Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="sr-only peer"
              />
              <div className="w-10 h-5 bg-gray-700 peer-focus:outline-none rounded-full peer transition-all duration-300 
                  peer-checked:bg-indigo-600 relative">
                <div
                  className={`absolute top-1 left-1 h-3 w-3 bg-white rounded-full transition-all duration-300 ${
                    isChecked ? "translate-x-5" : ""
                  }`}
                />
              </div>
            </label>
            <p className="text-gray-400">Hide assets less than $0.5</p>
          </div>

          {/* Filter Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 text-gray-400 cursor-pointer hover:text-white transition-all"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z"
            />
          </svg>
        </div>

        {/* Footer */}
        <p className="mt-40 text-gray-400 text-sm">
          Only the first 50 records are displayed.{" "}
          <Link
            to="/address-account/PV5NV1YPBdN6yxWhz5KoB8SZYebZXB24Hw"
            className="text-green-500 hover:text-green-400 transition-all"
          >
            View All
          </Link>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Assests;
