import Search from "../../../components/Search";
import ContractImg from "../../../assets/ContractImg.svg";
import VerifiedContractImg from "../../../assets/VerifiedContractImg.svg";
import { useState } from "react";
import VerifiedContracts from "./VerifiedContracts";
import { allContractsDataApi, verifiedContractsDataApi } from "../../../apis/apiFunctions";
import { keepPreviousData, useQueries } from "@tanstack/react-query";
import AllContracts from "./AllContracts";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";

const Contracts = () => {
	const [verifiedCurrentPage, setVerifiedCurrentPage] = useState(1); 
  const [allContractsCurrentPage, setAllContractsCurrentPage] = useState(1);
  const [changedVerifiedContractComponent, setChangedVerifiedContractComponent] = useState(true);
  const togglechangedVerifiedContractComponent = (isOverview) => {
    setChangedVerifiedContractComponent(isOverview);
  };

  const apiEndpoints = [
    {
      key: "verifiedContractsData",
      fn: () => verifiedContractsDataApi({
        pageLimit: 10,
        pageNos: verifiedCurrentPage - 1,
      }),
    },
    {
      key : "allContractsData",
      fn: () => allContractsDataApi({
        pageLimit: 10,
        pageNos:{
          selected: allContractsCurrentPage - 1
        },
      }),
    }
  ];
	// Fetch all APIs in parallel
	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key, changedVerifiedContractComponent ? verifiedCurrentPage : allContractsCurrentPage],
			queryFn: endpoint.fn,
      placeholderData: keepPreviousData,
		})),
	});

	// Check loading and error states for all queries
	const isLoading = results.some((result) => result.isLoading);
	const isError = results.some((result) => result.isError);

	if (isError) return <p>Something went wrong while fetching data.</p>;

	const verifiedContractsData = results[0]?.data || {};
	const allContractsData = results[1]?.data || {};

  return (
    <div className="mt-10 px-4">
      {/* Search */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl ">
          <Search />
        </div>
      </div>

      {/* Blocks */}
      {
        isLoading ? <Skeleton2/> : 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10 mb-6 w-[80%] mx-auto">
        <div className="reusable-box px-3 md:px-6 py-4 ">
          <p className="text-white text-opacity-50 font-medium text-sm md:text-md pb-3">
          Contracts
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-2 md:space-x-4">
              <img src={ContractImg} alt="number-of-blocks-img" className="w-12"/>
              <div className="">
                <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                  Total
                </p>
                <p className="text-white font-medium text-xs md:text-sm">
                  {allContractsData[1]?.total_contracts ? allContractsData[1]?.total_contracts : 0}
                </p>
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                Yesterday
              </p>
              <p className="text-white font-medium text-xs md:text-sm text-right">
                {allContractsData[1]?.allContract24h ? allContractsData[1]?.allContract24h : 0}
              </p>
            </div>
          </div>
        </div>

        <div className="reusable-box px-3 md:px-6 py-4 ">
          <p className="text-white text-opacity-50 font-medium text-sm md:text-md pb-3">
          Verified Contracts
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-2 md:space-x-4">
              <img src={VerifiedContractImg} alt="number-of-blocks-img" className="w-14"/>
              <div className="">
                <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                  Total
                </p>
                <p className="text-white font-medium text-xs md:text-sm ">
                  {verifiedContractsData[1]?.verifiedContractCount ? verifiedContractsData[1]?.verifiedContractCount : 0}
                </p>
              
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                Yesterday
              </p>
              <p className="text-white font-medium text-xs md:text-sm text-right">
                {verifiedContractsData[1]?.verifiedContract24h ? verifiedContractsData[1]?.verifiedContract24h : 0}
              </p>
              
            </div>
          </div>
        </div>
      </div>
      }
  

      {/* Tranasctions */}
      <div className="overflow-x-auto pb-6">
        {/* Header Section */}
        <div className="flex flex-row items-center justify-start space-x-5 md:justify-end md:space-x-0 py-4 min-w-[600px]">
      
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="flex flex-row items-center space-x-4 pb-2">
              <button
                onClick={() => togglechangedVerifiedContractComponent(true)}
                className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
                  changedVerifiedContractComponent
                    ? "text-black bg-[#37DD00]"
                    : "text-white text-opacity-40 bg-[#0A2301]"
                }`}
              >
               Verified Contracts
              </button>
              <button
                onClick={() => togglechangedVerifiedContractComponent(false)}
                className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
                  !changedVerifiedContractComponent
                    ? "text-black bg-[#37DD00]"
                    : "text-white text-opacity-40 bg-[#0A2301]"
                }`}
              >
               All Contracts
              </button>
            </div>
          </div>

          {/* Pox20 transfer and pox transfer */}
        </div>
        {changedVerifiedContractComponent ? (
          <div>
            <VerifiedContracts data={verifiedContractsData} currentPage={verifiedCurrentPage}
            setCurrentPage={setVerifiedCurrentPage}/>
          </div>
        ) : (
          <div>
            <AllContracts data={allContractsData} currentPage={allContractsCurrentPage}
            setCurrentPage={setAllContractsCurrentPage}/>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contracts;
