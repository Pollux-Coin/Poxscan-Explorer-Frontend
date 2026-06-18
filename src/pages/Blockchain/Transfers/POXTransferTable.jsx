import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { transactionTableDataApi } from "../../../apis/apiFunctions";
import { useEffect, useState } from "react";
import Pagination from "../../../components/Pagination";
import { Link } from "react-router-dom";
import { getRelativeTime } from "../../../utils/RelativeTime";
import AnimatedCube from "../../../components/AnimatedCube";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { getResolvedNameTag, nameTagFunc } from "../../../utils/NameTag";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";
import { downloadExcel } from "../../../utils/downloadExcel";

const POXTransferTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);

  // Fetch data using React Query
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["POXTransferTable", currentPage], 
    queryFn: ()=>transactionTableDataApi({
        "limit": 10,
        "page": currentPage-1,
        "filter":"POX"
    }),
    placeholderData: keepPreviousData,
  });

  console.log("pox transfer table", data)
  useEffect(()=>{
    nameTagFunc();
},[])

    const handleCSVReport = async() => {
        try {
            setIsDownloading(true);
            const csvData = await transactionTableDataApi({
                "limit": 10000,
                "page": currentPage-1,
                "filter":"POX"
            });
            const trxExcel = downloadExcel(csvData?.message?.transactions, "POX Transfer Data" );
            console.log("csvData", csvData)
        } catch (error) {
            console.error("Error downloading CSV:", error);
        } finally {
            setIsDownloading(false);
          }
    };

  // Handle loading and error states
  if (isLoading) return <Skeleton3/>;

  return (
    <div>
    <div
        className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
        style={{
            background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
        }}
    >
        {/* Table Header */}
        <div className='grid grid-cols-8 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
            <p className='text-center'>Block</p>
            <p className='text-center'>Hash</p>
            <p className='text-center'>Time</p>
            <p className='text-center'>Transaction Type</p>
            <p className='text-center'>From</p>
            <p className='text-center'>To</p>
            <p className='text-center'>Token</p>
            <p className='text-center'>Result</p>
        </div>

        <div className='mt-4 space-y-3'>
            {data?.message?.transactions?.length>0 ? (
                <>
                    {data?.message?.transactions?.map((block, idx) => (
                        <div
                            key={idx}
                            className={`grid grid-cols-8 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
    ${
                    idx === data?.message?.transactions?.length - 1
                        ? "border-none pb-0"
                        : "border-[#37dd0027]"
                }`}
                        >
                            <Link to={`/blockchain/block/blockdetails/${block?.blockNumber}`} className='flex items-center pl-4 gap-4 hover:text-green-500'>
                                <AnimatedCube />
                                <p>{formatNumberWithCommas(block?.blockNumber, false)}</p>
                            </Link>
                            <Link to={`/transactiondetails/${block?.transactionId}`} className='text-center hover:text-green-500'>
                                {`${block?.transactionId?.slice(
                                    0,
                                    5
                                )}...${block?.transactionId?.slice(-5)}`}
                            </Link>
                            <p className='text-center'>
                                {getRelativeTime(block?.timeStamp || block?.createdAt )}
                            </p>
                            <p className='text-center'>{block?.assetName}</p>
                            <Link to={`/address-account/${block?.fromAddress}`} className='text-center hover:text-green-500'>
                                {`${getResolvedNameTag(block?.fromAddress)?.length>30 ? block?.fromAddress?.slice(
                                    0,
                                    5
                                )+ "..." + block?.fromAddress?.slice(-5) : getResolvedNameTag(block?.fromAddress)}`}
                            </Link>

                            <Link to={`/address-account/${block?.toAddress}`} className='text-center hover:text-green-500'>
                                {`${getResolvedNameTag(block?.toAddress)?.length>30 ? block?.toAddress?.slice(
                                    0,
                                    5
                                ) + "..." + block?.toAddress?.slice(-5) : getResolvedNameTag(block?.toAddress)}`}
                            </Link>
                            <p className='text-center'>{formatNumberWithCommas(block?.assetAmount/1e6, true)}</p>
                            <p
                                className={`text-center ${
                                    block?.result === "SUCCESS"
                                        ? "text-green-500"
                                        : "text-red-500"
                                }`}
                            >
                                {block?.result ? "SUCCESS" : "REVERT"}
                            </p>
                        </div>
                    ))}
                </>
            ) : (
                <p className='text-center text-[#b9b9b9] font-bold'>
                    No Data Found!
                </p>
            )}
        </div>
    </div>

    <div className='flex items-center justify-end mt-4'>
				<button
					onClick={handleCSVReport}
					// disabled={!isActiveRoute}
					className='text-md font-semibold px-4 py-2 rounded-lg mt-4 md:mt-0 bg-[#37DD00] text-black'
				>
					{isDownloading ? 'Downloading...' : 'Download CSV'}
				</button>
			</div>

    <div>{
        data?.message?.totalPage &&
        <Pagination
            totalRecords={data?.message?.totalPage || 0}
            setPageNo={setCurrentPage}
            currentMintTrxPage={currentPage}
        />
    }
    </div>
</div>
  )
}

export default POXTransferTable