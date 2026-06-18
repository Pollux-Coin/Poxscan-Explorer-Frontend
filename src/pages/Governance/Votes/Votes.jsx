import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Search from "../../../components/Search";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import VotesTable from "./VotesTable";
import { userAddressDetailsApi, votesGovernanceDataApi } from "../../../apis/apiFunctions";
import { useState, useEffect } from "react";
import { getPolinkweb } from "../../../utils/ConnectWallet";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";
import { useDispatch, useSelector } from "react-redux";
import { setWalletAddress } from "../../../redux/slice/HomeSlice";

const Votes = () => {
  const dispatch = useDispatch();
  const [walletAddressData, setWalletAddressData] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [resourceData, setResourceData] = useState(null);
  const walletAddress = useSelector((state) => state?.Home);

  const { data, isLoading } = useQuery({
    queryKey: ["srGovernanceData"],
    queryFn: () => votesGovernanceDataApi(),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (walletAddress?.walletAddress) {
      setWalletAddressData(walletAddress?.walletAddress);
      setIsWalletConnected(true);
    fetchWalletResourceData(walletAddress?.walletAddress);
    }
  }, [walletAddress]);

  const handleConnectWallet = async () => {
    if (walletAddressData) return; 

    setIsConnecting(true);
    try {
      const address = await getPolinkweb();
      dispatch(setWalletAddress(address.wallet_address))
      setWalletAddressData(address?.wallet_address);
      await fetchWalletResourceData(address?.wallet_address);
      setIsWalletConnected(true);
     } catch (error) {
      console.error("Error connecting wallet:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const fetchWalletResourceData = async(address)=>{
    try {
      const resourceData = await userAddressDetailsApi(address);
      setResourceData(resourceData?.message)
    } catch (error) {
      console.error("Error fetching wallet resource data:", error);
    }
  }

  return (
    <div className="text-white px-4">
      {/* Search */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <Search />
        </div>
      </div>

      {/* Blocks */}
      {
        isLoading ? <Skeleton2/> :
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10 mb-6">
        <div className="reusable-box px-6 py-4">
          <p className="text-white text-opacity-50 font-medium text-base pb-3">Votes</p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-4">
              <div>
                <p className="text-white text-opacity-50 text-sm pb-1">
                  Real-time total votes this round
                </p>
                <p className="text-white font-medium">
                (+) {formatNumberWithCommas(data?.realTimeTotalVotes, false)} 
                </p>
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-sm pb-1">Most votes gained this round</p>
              <p className="text-white font-medium text-right">
                {(() => {
                  try {
                    const hostname = new URL(data?.gettingwitnessFields).hostname;
                    const parts = hostname.split(".");
                    // Remove 'www' if present and extract the second-to-last part of the hostname
                    const domain = parts.length > 2 ? parts[1] : parts[0];
                    // Capitalize the first letter of the domain
                    return domain.charAt(0).toUpperCase() + domain.slice(1);
                  } catch {
                    return "Invalid URL";
                  }
                })()}
              </p>
            </div>
          </div>
        </div>

        <div className="reusable-box px-6 py-4">
          <div className="flex flex-row items-center space-x-6 pb-3">
            <p className="text-white text-opacity-50 font-medium text-base">My Account</p>
            <button
              className="bg-white text-black font-bold py-1 px-2 rounded-lg text-sm hover:bg-white/80"
              onClick={handleConnectWallet}
              disabled={isConnecting || isWalletConnected}
            >
           {walletAddressData
           ? `${walletAddressData?.slice(0, 8)}...${walletAddressData?.slice(-8)}`
           : isConnecting 
           ? "Connecting..." 
           : "Connect Wallet"}
            </button>
          </div>
          <div className="flex flex-row items-center justify-between">
            <div>
              <p className="text-white text-opacity-50 text-sm pb-1">Available POX Balance</p>
              <p className="text-white font-medium ">{formatNumberWithCommas(resourceData?.balance/1e6, true)}</p>
            </div>

            <div>
              <p className="text-white text-opacity-50 text-sm pb-1">Available Votes / Total Votes</p>
              <p className="text-white font-medium text-center">
                {formatNumberWithCommas(resourceData?.TotalVotes - resourceData?.VotedVotes, false)} / {formatNumberWithCommas(resourceData?.TotalVotes, false)}</p>
            </div>

            <div>
              <p className="text-white text-opacity-50 text-sm pb-1">Claimable POX Rewards</p>
              <p className="text-white font-medium text-right">{formatNumberWithCommas(resourceData?.ClaimableVotingRewards/1e6, true)}</p>
            </div>
          </div>
        </div>
      </div>
      }

      {/* Votes Table */}
      <div className="overflow-x-auto">
      <VotesTable isWalletConnected={isWalletConnected} avaliableVote={resourceData?.TotalVotes - resourceData?.VotedVotes} 
      refreshVotes={() => fetchWalletResourceData(walletAddress?.walletAddress)}/>
      </div>
    </div>
  );
};

export default Votes;
