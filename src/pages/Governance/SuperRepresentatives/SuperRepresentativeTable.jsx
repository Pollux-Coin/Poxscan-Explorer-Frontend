/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { useEffect, useState } from "react";
import { polluxwebFullHostPrivateKey } from "../../../utils/Instances";

const SuperRepresentativeTable = ({ tableData, selectedTab, currentPage }) => {
  const [sortedData, setSortedData] = useState(tableData || []);
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  // Function to handle sorting
  const handleSort = (key) => {
    const direction = sortConfig.key === key && sortConfig.direction === "asc" ? "desc" : "asc";
    const sorted = [...sortedData].sort((a, b) => {
      if (a[key] === undefined || b[key] === undefined) return 0; // Handle missing values
      const aValue = parseFloat(a[key]);
      const bValue = parseFloat(b[key]);

      if (aValue < bValue) return direction === "asc" ? -1 : 1;
      if (aValue > bValue) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortedData(sorted);
    setSortConfig({ key, direction });
  };

  useEffect(() => {
    setSortedData(tableData || []);
  }, [tableData]);

  // Function to calculate rank based on tab and page
  const getRank = (idx) => {
    if (selectedTab === "SR Partners") {
      // For SR Partners, ranking starts from 28
      // If paginated, adjust based on current page
      const baseRank = 28;
      const pageOffset = (currentPage - 1) * 10; // Assuming 10 items per page
      return baseRank + pageOffset + idx;
    } else if (selectedTab === "SR Candidates") {
      // For SR Candidates, ranking starts from 128
      // If paginated, adjust based on current page
      const baseRank = 128;
      const pageOffset = (currentPage - 1) * 10; // Assuming 10 items per page
      return baseRank + pageOffset + idx;
    } else {
      // For Super Representatives, ranking starts from 1
      return idx + 1;
    }
  };

  return (
    <div>
      <div
        className="bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]"
        style={{
          background: "radial-gradient(at center, #0F180F, #0F0F0F)",
        }}
      >
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3">
          <p className="text-center">Rank</p>
          <p className="text-center">Name</p>
          <p className="text-center">Current Version</p>
          <p className="text-center">Status</p>
          <p className="text-center">Last Block</p>
          <p className="text-center">Block Produced</p>
          <p className="text-center">Block Missed</p>
          <p className="text-center">Productivity</p>
          <p
            className="text-center cursor-pointer"
            onClick={() => handleSort("voteCount")}
          >
            Current Vote { (sortConfig.direction === "asc" ? "↓" : "↑")}
          </p>
          <p className="text-center">Vote Weightage</p>
          <p className="text-center">Reward Distributed</p>
          <p
            className="text-center cursor-pointer"
            onClick={() => handleSort("apr")}
          >
            APR { (sortConfig.direction === "asc" ? "↓" : "↑")}
          </p>
        </div>

        {/* Table Rows */}
        <div className="mt-4 space-y-3">
          {sortedData?.length > 0 ? (
            sortedData.map((block, idx) => (
              <div
                key={idx}
                className={`grid grid-cols-12 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] ${
                  idx === sortedData?.length - 1 ? "border-none pb-0" : "border-[#37dd0027]"
                }`}
              >
                <p className="text-center pr-8">{getRank(idx)}</p>
                <Link
  to={`/address-account/${block?.poxaddress}`}
  className="text-center text-green-500"
>
  {(() => {
    try {
      let url = block?.url || "";

      // Step 1: Detect hex string (only hex chars & even length)
      const isHex = /^[0-9a-fA-F]+$/.test(url) && url.length % 2 === 0;

      // Step 2: Convert hex → ASCII if needed
      if (isHex) {
        url = polluxwebFullHostPrivateKey.toAscii(url);
      }

      // Step 3: Ensure protocol exists
      if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
      }

      // Step 4: Extract domain
      const hostname = new URL(url).hostname;
      const parts = hostname.split(".");
      const domain = parts.length > 2 ? parts[1] : parts[0];

      return domain.charAt(0).toUpperCase() + domain.slice(1);
    } catch (error) {
      return "Invalid URL";
    }
  })()}
</Link>
                <p className="text-center">1</p>
                <div
                  className={`flex justify-center ${
                    block?.isJobs ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {block?.isJobs ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  )}
                </div>
                <Link to={`/blockchain/block/blockdetails/${block?.latestBlockNum}`} className="text-center hover:text-green-500">{formatNumberWithCommas(block?.latestBlockNum, false)}</Link>
                <p className="text-center">{formatNumberWithCommas(block?.totalProduced, false)}</p>
                <p className="text-center">{formatNumberWithCommas(block?.totalMissed, false)}</p>
                <p className="text-center">{formatNumberWithCommas(block?.productivity, true)}</p>
                <p className="text-center">{formatNumberWithCommas(block?.voteCount, false)}</p>
                <p className="text-center">{formatNumberWithCommas(block?.voteWeightage, true)}%</p>
                <p className="text-center">{formatNumberWithCommas(100 - block?.brokerage, false)}%</p>
                <p className="text-center">{formatNumberWithCommas(block?.apr, true)}%</p>
              </div>
            ))
          ) : (
            <p className="text-center text-[#b9b9b9] font-bold">No Data Found!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SuperRepresentativeTable;
