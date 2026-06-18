/* eslint-disable react/prop-types */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { votesGovernanceListDataApi } from "../../../apis/apiFunctions";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { toast } from "react-toastify";
import { polluxwebFullHostPrivateKeySolidityNode } from "../../../utils/Instances";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";

const VotesTable = ({isWalletConnected, avaliableVote, refreshVotes}) => {
  const [votes, setVotes] = useState({});
  const [isVotingLoading, setIsVotingLoading] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["srVotesListData"],
    queryFn: () => votesGovernanceListDataApi(),
    placeholderData: keepPreviousData,
  });
  
  if (isLoading) return <Skeleton3/>;
  
  const { message: { result = [] } = {} } = data || {};

 // Function to handle the "plus" button
 const handleIncrement = (index) => {
  setVotes((prevVotes) => ({
    ...prevVotes,
    [index]: (prevVotes[index] || 0) + 1,
  }));
};

// Function to handle the "minus" button
const handleDecrement = (index) => {
  setVotes((prevVotes) => ({
    ...prevVotes,
    [index]: Math.max((prevVotes[index] || 0) - 1, 0), // Prevent negative values
  }));
};

// Function to handle Quick Vote
const handleQuickVote = () => {
  if (!isWalletConnected || !avaliableVote){
    toast.error("Please connect your wallet to vote.");
    return;
  }

  const votesPerRow = Math.floor(avaliableVote / result.length); // Even distribution
  let remainingVotes = avaliableVote % result.length; // Remaining votes

  const distributedVotes = result.reduce((acc, _, index) => {
    acc[index] = votesPerRow + (remainingVotes > 0 ? 1 : 0); // Add 1 remaining vote if available
    if (remainingVotes > 0) remainingVotes--; // Decrease remaining votes
    return acc;
  }, {});

  setVotes(distributedVotes);
};

const handleReset = () => {
  setVotes({}); // Reset all votes
};

const handleDistributeVotes = async () => {
  if (isVotingLoading) {
    toast.error("Please wait for the previous vote to complete.");
    return;
  }
  
  if (avaliableVote === "0") {
    toast.error("No votes to distribute.");
    return;
  }
  
  try {
    setIsVotingLoading(true);
    
    // Use Promise.all to handle asynchronous operations in map
    const votesDistributed = await Promise.all(
      result.map(async (txn, index) => {
        return {
          vote_address: txn?.poxaddress,
          vote_count: votes[index] || 0,
        };
      })
    );

    console.log("Votes Distributed:", votesDistributed);

    // Filter out entries with zero vote count
    const votesDistributedArray = votesDistributed.filter(vote => vote.vote_count > 0);

    // If no valid votes remain, show error
    if (votesDistributedArray.length === 0) {
      toast.error("You cannot distribute votes with zero count.");
      setIsVotingLoading(false);
      return;
    }

    console.log("Votes Distributed Array:", votesDistributedArray);

    // Call the Vote function directly but handle error properly
    try {
      // Create event listener specifically for this runtime error
      const errorHandler = (event) => {
        const errorText = event.message || '';
        if (errorText.includes('message channel closed') || 
            errorText.includes('Cannot read properties of undefined')) {
          console.log('Detected extension popup close/rejection');
          setIsVotingLoading(false);
          toast.error("Vote operation cancelled");
          // Remove the listener once triggered
          window.removeEventListener('error', errorHandler);
          window.removeEventListener('unhandledrejection', promiseErrorHandler);
        }
      };
      
      // Handle unhandled promise rejections which often occur when extension interactions fail
      const promiseErrorHandler = (event) => {
        console.log('Unhandled promise rejection:', event);
        if (event && event.reason && 
            (String(event.reason).includes('No Vote') || 
             event.reason instanceof Error)) {
          setIsVotingLoading(false);
          toast.error("Vote operation failed or was cancelled");
          // Remove the listeners once triggered
          window.removeEventListener('error', errorHandler);
          window.removeEventListener('unhandledrejection', promiseErrorHandler);
        }
      };
      
      // Add the error listeners before making the call
      window.addEventListener('error', errorHandler);
      window.addEventListener('unhandledrejection', promiseErrorHandler);
      
      // Set a cleanup timeout in case neither error is triggered but operation still fails
      const cleanupTimeout = setTimeout(() => {
        window.removeEventListener('error', errorHandler);
        window.removeEventListener('unhandledrejection', promiseErrorHandler);
        // Only reset loading if it's still true after timeout
        if (isVotingLoading) {
          setIsVotingLoading(false);
        }
      }, 30000); // 30 seconds timeout as fallback
      
      // Make the actual call
      const votesDistributedResult = await window.pox.Vote(votesDistributedArray);
      console.log("Votes Distributed Result:", votesDistributedResult);
      
      // Clear timeout since we got a result
      clearTimeout(cleanupTimeout);
      
      // Remove the listeners since we no longer need them
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', promiseErrorHandler);
      
      if (votesDistributedResult && votesDistributedResult[0]) {
        toast.success("Votes distributed successfully.");
        await refreshVotes();
      } else {
        const errorMessage = votesDistributedResult && votesDistributedResult[1] 
          ? votesDistributedResult[1] 
          : "Voting failed";
        toast.error(errorMessage);
      }
      
      setIsVotingLoading(false);
    } catch (error) {
      console.error("Error in Vote operation:", error);
      toast.error("Voting Failed!");
      setIsVotingLoading(false);
    }
  } catch (outerError) {
    console.error("Error in vote distribution setup:", outerError);
    toast.error("Voting Failed!");
    setIsVotingLoading(false);
  }
};

  return (
    <div className="bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg min-w-[800px]">
    <div className="grid grid-cols-2 gap-6 ">
      <div className="flex flex-row items-center space-x-6">
        <p>Only the first {result? result.length :0} records are displayed.</p>
      </div>

      <div className="flex flex-row items-center justify-end space-x-4">
        <div className="flex flex-row items-center space-x-2">
        <button
            className="text-[#FF8484] font-semibold text-base"
            onClick={handleReset}
          >
            Reset
          </button>
            <p className="bg-white/10 px-[10px] py-[3px] rounded-lg font-semibold">?</p>
            <button onClick={handleQuickVote} className="font-semibold bg-white/10 p-2 rounded-xl cursor-pointer text-nowrap hover:scale-105">Quick Vote</button>
        </div>
        <p className="text-white font-medium text-babase">Available Votes: {isWalletConnected? (formatNumberWithCommas(avaliableVote, false)):0}</p>
        {
          isWalletConnected && 
        <div className="flex flex-row items-center space-x-4">
            <button className="bg-[#114202] rounded-lg px-5 py-1 font-semibold text-base" onClick={handleDistributeVotes}>{isVotingLoading? "Loading" : "Vote"}</button>
            <button className="bg-white/10 rounded-lg px-4 py-1 font-semibold text-base text-white/70"
            >Cancel</button>
        </div>
          }
      </div>
      </div>

      {/* TABLE HEADER and TABLE DATA */}
      {/* Table Header */}
      <div className="grid grid-cols-7 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3 mt-4">
        <p className="text-left">SR No</p>
        <p className="text-left">Address</p>
        <p className="text-center">Vote Percentage</p>
        <p className="text-center">Productivity</p>
        <p className="text-center">Reward Distributed</p>
        <p className="text-center">APR</p>
        <p className="text-center">My Votes</p>
      </div>

       {/* Votes Rows */}
       <div className="mt-4 space-y-3">
        {result.map((txn, index) => (
          <div
            key={index}
            className={`grid grid-cols-7 gap-4 text-sm text-white bg-opacity-85 p-2 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px]
              ${
                index === result?.length - 1
                    ? "border-none pb-0"
                    : "border-[#37dd0027]"
            }`}
          >
            <div className="flex items-center pl-4">
              <p>{index+1}</p>
            </div>
            <Link to={`/address-account/${txn?.poxaddress}`} className="truncate text-left text-[#37DD00] cursor-pointer">
            {(() => {
                  try {
                    let url = txn?.url ;
                    if((url.startsWith('6'))){
                      url=polluxwebFullHostPrivateKeySolidityNode.toAscii(url).toString();
                    }
               if (!url.startsWith('http://') && !url.startsWith('https://')) {
               url = 'https://' + url; // Add protocol if missing
                 }
                    const hostname = new URL(url).hostname;
                    const parts = hostname.split(".");
                    // Remove 'www' if present and extract the second-to-last part of the hostname
                    const domain = parts.length > 2 ? parts[1] : parts[0];
                    // Capitalize the first letter of the domain
                    return domain.charAt(0).toUpperCase() + domain.slice(1);
                  } catch {
                    return "Invalid URL";
                  }
                })()}
            </Link>
            <p className="text-center">{formatNumberWithCommas(txn.votePercentage, true)}</p>
            <p className="truncate text-center">{formatNumberWithCommas(txn.productivity, true)}</p>
            <p className="truncate text-center">{formatNumberWithCommas(txn.brokerage, false)}%</p>
            <p className="text-center">{formatNumberWithCommas(txn.apr, true)}</p>
            <p className={`font-semibold text-center`}>{isWalletConnected? (
              <div className="flex flex-row items-center justify-around space-x-4 -mt-[6px]">
                <p>Max</p>
               <p className="text-[#FF8484] font-bold text-2xl cursor-pointer"
                 onClick={() => handleDecrement(index)}>-</p>
               <p className="bg-white/10 px-4 py-1 rounded-lg"> {votes[index] || 0}</p>
               <p className="text-[#37DD00] font-bold text-2xl cursor-pointer"
               onClick={() => handleIncrement(index)}>+</p>
              </div>
            ):0}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default VotesTable