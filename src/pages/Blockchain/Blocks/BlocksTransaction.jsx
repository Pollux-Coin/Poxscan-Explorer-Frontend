import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { BlocksBLOCKSTRANSACTIONDATAApi } from "../../../apis/apiFunctions";
import { getRelativeTime } from "../../../utils/RelativeTime";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import AnimatedCube from "../../../components/AnimatedCube";
import { Link } from "react-router-dom";
import Pagination from "../../../components/Pagination";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";

const BlocksTransaction = () => {
	const [currentPage, setCurrentPage] = useState(1);
	const [showUtcTime, setShowUtcTime] = useState(false);

	// Fetch data using React Query
	const { data, isLoading, isError } = useQuery({
		queryKey: ["blocksTransactionData", currentPage],
		queryFn: () => BlocksBLOCKSTRANSACTIONDATAApi(currentPage-1),
		placeholderData: keepPreviousData,
	});

	// Handle loading and error states
	if (isLoading) return <Skeleton3/>;
	const toggleTimeFormat = () => {
		setShowUtcTime((prev) => !prev);
	  };


	return (
		<div className='p-0'>
			<div className='overflow-x-auto'>
				<div
					className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
					style={{
						background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
					}}
				>
					<div className='grid grid-cols-8 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
						<p className='text-left indent-4'>Block</p>
						<div className='text-center flex flex-row justify-center items-center space-x-2 cursor-pointer' onClick={toggleTimeFormat} title="Click to toggle between Relative and UTC time">
							<p>Age</p>
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
</svg>

							</div>
						<p className='text-center'>Producer</p>
						<p className='text-center'>Txn Count</p>
						<p className='text-center text-nowrap'>Consumed Energy/Bandwidth</p>
						<p className='text-center'>Burned POX</p>
						<p className='text-center'>Block Reward</p>
						<p className='text-center'>Status</p>
					</div>

					<div className='mt-4 space-y-3'>
						{data?.message?.apiResult?.map((block, idx) => (
							<div
								key={idx}
								className={`grid grid-cols-8 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
                ${
									idx === data?.message?.apiResult?.length - 1
										? "border-none pb-0"
										: "border-[#37dd0027]"
								}`}
							>
								<Link to={`/blockchain/block/blockdetails/${block?.number}`} className='flex items-center gap-4 hover:text-green-500'>
									<AnimatedCube />
									<p>{formatNumberWithCommas(block?.number, false)}</p>
								</Link>
								<p className='text-center'>
								{showUtcTime
                    ? new Date(block?.timestamp).toLocaleString("en-US", {
                        timeZone: "UTC",
                        month: "numeric",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                        hour12: true,
                      })
                    : getRelativeTime(block?.timestamp)}
								</p>
								<Link to={`/address-account/${block?.witnessAddress}`} className='text-center hover:text-green-500'>
									{block?.witnessName}
								</Link>
								<p className='text-center'>
									{formatNumberWithCommas(block?.nrOfTrx, false)}
								</p>
								<p className='text-center'>
									{formatNumberWithCommas(block?.energyUsage, false)}/{formatNumberWithCommas(block?.netUsage, false)}
								</p>
								<p className='text-center'>{block?.fee}</p>
								<p className='text-center'>{block?.blockReward}</p>
								<p className={`text-center ${block?.confirmed ? "text-green-500" : "text-red-500"}`}>
									{block?.confirmed ? "CONFIRMED" : "UNCONFIRMED"}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Pagination */}
			<div>
				<Pagination
					totalRecords={data?.message?.totalPages || 0}
					setPageNo={setCurrentPage}
					currentMintTrxPage={currentPage}
				/>
			</div>
		</div>
	);
};

export default BlocksTransaction;
