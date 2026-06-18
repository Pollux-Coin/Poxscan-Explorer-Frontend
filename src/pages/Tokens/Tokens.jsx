import Search from "../../components/Search";
import DistributionImg from "../../assets/Distribution.svg";
import TokensBlockImg from "../../assets/TokensBlock.svg";
import OnChainAssestImg from "../../assets/OnChainAssest.svg";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import { useState } from "react";
import TokensList from "./TokensList";
import { useQueries } from "@tanstack/react-query";
import { getOtherTokensNumberDataApi, tokensListDataApi } from "../../apis/apiFunctions";
import Skeleton2 from "../../components/ShimmerEffect/Skeleton2";
import Skeleton3 from "../../components/ShimmerEffect/Skeleton3";

const Tokens = () => {
  const [isPRC20Button, setIsPRC20Button] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const apiEndpoints = [
      { key: "tokensListData", fn: () => tokensListDataApi(isPRC20Button ? "PRC20" : "PRC721", currentPage) },
      { key : "otherTokensNumberData", fn: getOtherTokensNumberDataApi}
    ];
    const results = useQueries({
      queries: apiEndpoints.map((endpoint) => ({
         queryKey: 
    endpoint.key === "tokensListData"
      ? [endpoint.key, isPRC20Button, currentPage]
      : [endpoint.key],
        queryFn: endpoint.fn,
        staleTime: 0,
      })),
    });

    const isLoadingTokensListData = results[0]?.isLoading;
    const isLoadingOtherTokensNumberData = results[1]?.isLoading;

    if(isLoadingTokensListData) return <Skeleton2/>;
    if(isLoadingOtherTokensNumberData) return <Skeleton3/>;

    const tokensListData = results[0]?.data?.data || {};
    const totalPage = results[0]?.data?.totalPages || 0;
    const otherTokensNumberData = results[1]?.data || {};
    console.log({otherTokensNumberData})

  const toggleShowAll = () => {
    setIsPRC20Button((prev) => !prev);
  };

  return (
    <div className="mt-10 px-4">
      {/* Search */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl ">
          <Search />
        </div>
      </div>

      {/* Blocks */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10 mb-6">
        <div className="reusable-box px-6 py-4 ">
          <p className="text-white text-opacity-50 font-medium text-sm pb-3">
            Tokens
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-4">
              <img src={TokensBlockImg} alt="number-of-blocks-img" />
              <div className="">
                <p className="text-white text-opacity-50 text-sm pb-1">
                 Total
                </p>
                <p className="text-white font-medium">
                  {formatNumberWithCommas(otherTokensNumberData?.totalTokens, false)}
                </p>
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-sm pb-1 text-right">
              Last 7 Days
              </p>
              <p className="text-white font-medium text-right">
                {"+" + formatNumberWithCommas(otherTokensNumberData?.totalTokenIn7Days, false)}
              </p>
            </div>
          </div>
        </div>

        <div className="reusable-box px-6 py-4 ">
          <p className="text-white text-opacity-50 font-medium text-sm pb-3">
          Distribution
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-4">
              <img src={DistributionImg} alt="number-of-blocks-img" />
              <div className="">
                <p className="text-white text-opacity-50 text-sm pb-1">PRC20</p>
                <p className="text-white font-medium ">
                  {formatNumberWithCommas(otherTokensNumberData?.typeCounts?.PRC20, false)}
                </p>
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-sm pb-1 text-right">
              PRC721
              </p>
              <p className="text-white font-medium text-right">
                {formatNumberWithCommas(otherTokensNumberData?.typeCounts?.PRC721, false)} 
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Tokens */}
      <div className=" pb-6">
        {/* Header Section */}
        <div className="flex flex-row items-center justify-between space-x-5 px-0 md:px-6 md:justify-between md:space-x-0 py-4">
          <h1 className="text-2xl font-bold text-white">Tokens</h1>
          <div className="flex items-center  gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <button
              onClick={() => toggleShowAll()}
              className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
                isPRC20Button
                  ? "text-black bg-[#37DD00]"
                  : "text-white text-opacity-30 bg-[#0A2301]"
              }`}
            >
              PRC20
            </button>
            <button
              onClick={() => toggleShowAll()}
              className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
                !isPRC20Button
                  ? "text-black bg-[#37DD00]"
                  : "text-white text-opacity-30 bg-[#0A2301]"
              }`}
            >
              PRC721
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
        <TokensList tokenDataList = {tokensListData} setCurrentPage={setCurrentPage} currentPage={currentPage} totalPage={totalPage}/>
        </div>
      </div>
    </div>
  );
};

export default Tokens;
