import { Link } from "react-router-dom";
import AnimatedCubeGif from "../../assets/AnimatedCubeGif.gif";
import { getRelativeTime } from "../../utils/RelativeTime";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import { polluxwebFullHostPrivateKeySolidityNode } from "../../utils/Instances";

const decodeAndExtractDomain = (address) => {
  if (address == null || address === "") return "";

  try {
    let url = String(address).trim();
    if (!url) return "";

    // Decode base58-encoded witness URL when it starts with '6'
    if (url.startsWith("6")) {
      const decoded = polluxwebFullHostPrivateKeySolidityNode
        .toAscii(url)
        ?.toString?.();
      if (decoded) url = decoded.trim();
    }

    if (!url) return "";

    // Add protocol if missing
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      url = `https://${url}`;
    }

    const hostname = new URL(url).hostname;
    const parts = hostname.split(".").filter(Boolean);

    if (parts.length >= 2) {
      return parts[parts.length - 2];
    }

    return hostname;
  } catch {
    return "";
  }
};

const formatWitnessLabel = (witnessName, witnessAddress) => {
  const label = decodeAndExtractDomain(witnessName);
  if (label) return label;

  if (!witnessAddress) return "Unknown";
  const addr = String(witnessAddress);
  return addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr;
};

const Blocks = ({ data }) => {
  return (
    <div className="relative h-[400px] overflow-hidden">
      {/* Header Section */}
      <p className="text-lg font-bold text-white whitespace-nowrap mb-2">
        Blocks
      </p>

        {data?.map((ele, idx) => {
          const {
            blockNumber,
            timeStamp,
            transactionSize,
            witness_address,
            witness_name,
            reward,
            burnpox,
          } = ele;

          return (
            <div key={idx} className="px-0">
              <div className="bg-gradient-to-b from-[#124202] to-[#222222] rounded-3xl p-5 flex flex-row items-center space-x-6 shadow-lg mb-2">
                <div className="flex-shrink-0">
                  <img
                    src={AnimatedCubeGif}
                    alt="animated-block"
                    className="w-10 h-10"
                  />
                </div>
                <div className="flex flex-row items-center justify-between w-full">
                  {/* Left Section */}
                  <div>
                    <Link to={`/blockchain/block/blockdetails/${blockNumber}`} className="pb-2 text-lg font-semibold text-white">
                      #{formatNumberWithCommas(blockNumber)}
                    </Link>
                    <p className="pb-2 text-sm font-medium text-[#B6FFCE]">
                      Reward:{" "}
                      <span className="text-[#37DD00]">{reward} POX</span>
                    </p>
                    <Link
                      to={`/address-account/${witness_address}`}
                      className="text-nowrap bg-[#ffffff1a] hover:bg-[#ffffff33] transition px-4 py-2 rounded-lg text-sm font-medium text-white cursor-pointer shadow-md"
                    >
                      {formatWitnessLabel(witness_name, witness_address)} {">"}
                    </Link>
                  </div>

                  {/* Right Section */}
                  <div className="text-right">
                    <p className="pb-2 text-sm font-medium text-[#B6FFCE]">
                      {transactionSize} TRX
                    </p>
                    <div className="pb-2 flex items-center justify-end space-x-1 text-[#B6FFCE]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="red"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z"
                        />
                      </svg>
                      <p className="font-medium text-sm">{burnpox}</p>
                    </div>
                    <p className="text-sm font-medium text-[#888888]">
                      {getRelativeTime(timeStamp)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Blocks;
