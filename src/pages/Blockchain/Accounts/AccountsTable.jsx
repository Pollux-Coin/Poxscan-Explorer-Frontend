import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { accountTableDataApi } from "../../../apis/apiFunctions";
import { useEffect, useState } from "react";
import Pagination from "../../../components/Pagination";
import { Link } from "react-router-dom";
import { getRelativeTime } from "../../../utils/RelativeTime";
import AnimatedHash from "../../../assets/AnimatedHash.gif";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { getResolvedNameTag, nameTagFunc } from "../../../utils/NameTag";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";
import { downloadExcel } from "../../../utils/downloadExcel";

const AccountsTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);

  // Fetch data using React Query
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["AccountTable", currentPage],
    queryFn: () => accountTableDataApi(currentPage-1, 10),
    placeholderData: keepPreviousData,
  });

  useEffect(()=>{
		nameTagFunc();
	},[])

  const handleCSVReport = async() => {
    try {
      setIsDownloading(true);
			const csvData = await accountTableDataApi(currentPage-1, 1000);
			const trxExcel = downloadExcel(csvData?.message?.apiResult, "Holders Data");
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
        className="bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]"
        style={{
          background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
        }}
      >
        {/* Table Header */}
        <div className="grid grid-cols-6 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3">
          <p className="text-center">Account</p>
          <p className="text-center">POX Balance</p>
          <p className="text-center">Percentage</p>
          <p className="text-center">POX Power</p>
          <p className="text-center">TXN Count</p>
          <p className="text-center">Latest TXN Time</p>
        </div>

        <div className="mt-4 space-y-3">
          {data?.message?.apiResult?.length > 0 ? (
            <>
              {data?.message?.apiResult?.map((block, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-6 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
    ${
      idx === data?.message?.apiResult?.length - 1
        ? "border-none pb-0"
        : "border-[#37dd0027]"
    }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={AnimatedHash}
                      alt="animated-block"
                      className="w-6 h-6"
                    />
                    <Link to={`/address-account/${block?.address}`} className="text-left hover:text-green-500">
                      {`${getResolvedNameTag(block?.address)?.length > 30 ? block?.address?.slice(
                        0,
                        8
                      )+ "..." + block?.address?.slice(-8) : getResolvedNameTag(block?.address)}`}
                    </Link>
                  </div>

                  <p className="text-center">
                    {formatNumberWithCommas(block?.balance, true)}
                  </p>
                  <p className="text-center">
                    {formatNumberWithCommas(block?.percentage, true)}
                  </p>

                  <p className="text-center">{block?.poxpower}</p>
                  <p className="text-center">
                    {block?.txncount
                      ? formatNumberWithCommas(block?.txncount, false)
                      : 0}
                  </p>
                  <p className="text-center">{getRelativeTime(block?.age)}</p>
                </div>
              ))}
            </>
          ) : (
            <p className="text-center text-[#b9b9b9] font-bold">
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

      <div>
        {data?.message?.totalPages && (
          <Pagination
            totalRecords={data?.message?.totalPages || 0}
            setPageNo={setCurrentPage}
            currentMintTrxPage={currentPage}
          />
        )}
      </div>
    </div>
  );
};

export default AccountsTable;
