import Search from "../../../components/Search";
import TxnCountImg from "../../../assets/TxnCountImg.svg";
import TransferVolumeImg from "../../../assets/TransferVolumeImg.svg";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { useState } from "react";
import Banner from "../../../components/Banner";
import PRC20TransferTable from "./PRC20TransferTable";
import POXTransferTable from "./POXTransferTable";
import POX721TransferTable from "./POX721TransferTable";
import POX1155TransferTable from "./POX1155TransferTable";
import { useQuery } from "@tanstack/react-query";
import { getBlockchainTransferDataApi } from "../../../apis/apiFunctions";
import { formatNumberAbbreviation } from "../../../utils/formatNumberAbbreviation";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";

const Transfers = () => {
  // State to track which component to render
  const [activeTransferType, setActiveTransferType] = useState("PRC20");

  const {data, isLoading} = useQuery({
    queryKey: ["blockchainTransferData"],
    queryFn: getBlockchainTransferDataApi,
  })

  return (
    <div className="mt-10 px-4">
      {/* Search */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <Search />
        </div>
      </div>

      {/* Blocks */}
      {
        isLoading ? <Skeleton2/> : 
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 mb-6">
        <div className="reusable-box px-3 md:px-6 py-4">
          <p className="text-white text-opacity-50 font-medium text-sm md:text-md pb-3">
            Transfer Count
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-2 md:space-x-4">
              <img src={TxnCountImg} alt="number-of-blocks-img" />
              <div>
                <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                  Total
                </p>
                <p className="text-white font-medium text-xs md:text-sm">
                  {formatNumberWithCommas(data?.data?.TotalCount, false)}
                </p>
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-xs md:text-sm pb-1 text-right">
                Yesterday
              </p>
              <p className="text-white font-medium text-xs md:text-sm text-right">
                {"+" + formatNumberWithCommas(data?.data?.yesturdayCount, false)}
              </p>
            </div>
          </div>
        </div>

        <div className="reusable-box px-3 md:px-6 py-4">
          <p className="text-white text-opacity-50 font-medium text-sm md:text-md pb-3">
            Transfer Volume
          </p>
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row items-center space-x-2 md:space-x-4">
              <img src={TransferVolumeImg} alt="number-of-blocks-img" />
              <div>
                <p className="text-white text-opacity-50 text-xs md:text-sm pb-1">
                  Total
                </p>
                <p className="text-white font-medium text-xs md:text-sm">
                  ${formatNumberAbbreviation(data?.data?.totalSum)}
                </p>
                
              </div>
            </div>
            <div>
              <p className="text-white text-opacity-50 text-xs md:text-sm pb-1 text-right">
                Yesterday
              </p>
              <p className="text-white font-medium text-xs md:text-sm text-right">
                ${formatNumberAbbreviation(data?.data?.totalSumLast24Hrs)}
              </p>
             
            </div>
          </div>
        </div>

        <div className="reusable-box px-6 py-4">
          <Banner />
        </div>
      </div>
      }
      

      {/* Transactions */}
      <div className="overflow-x-auto pb-6">
        {/* Header Section */}
        <div className="flex flex-row items-center justify-start space-x-5 px-0 md:px-0 md:justify-between md:space-x-0 py-4 min-w-[600px]">
          <div className="flex items-center justify-end w-full gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="flex flex-row items-center space-x-4 pb-2">
              {["PRC20", "POX", "POX721", "POX1155"].map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveTransferType(type)}
                  className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
                    activeTransferType === type
                      ? "text-black bg-[#37DD00]"
                      : "text-white text-opacity-40 bg-[#0A2301]"
                  }`}
                >
                  {type} Transfers
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Render different tables based on activeTransferType */}
        <div className="overflow-x-auto">
          {activeTransferType === "PRC20" && <PRC20TransferTable />}
          {activeTransferType === "POX" && <POXTransferTable />}
          {activeTransferType === "POX721" && <POX721TransferTable/>}
          {activeTransferType === "POX1155" && <POX1155TransferTable/>}
        </div>
      </div>
    </div>
  );
};

export default Transfers;
