import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { transactionTransferTableDataApi } from "../../../apis/apiFunctions";
import { useState } from "react";
import Pagination from "../../../components/Pagination";
import { Link } from "react-router-dom";
import { getRelativeTime } from "../../../utils/RelativeTime";
import AnimatedCube from "../../../components/AnimatedCube";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";

const POX721TransferTable = () => {
	const [currentPage, setCurrentPage] = useState(1);
	// Fetch data using React Query
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["POX721TransferTable", currentPage],
		queryFn: () =>
			transactionTransferTableDataApi({
				filter: "PRC721",
				// getStats: false,
				limit: 10,
				page: currentPage,
				// typefilter: "type",
				address: "",
			}),
		placeholderData: keepPreviousData,
	});

	console.log("POX721 transfer table", data);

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
					<p className='text-center'>Token</p>
					<p className='text-center'>Amount/Token ID</p>
					<p className='text-center'>Result</p>
					<p className='text-center'>Time</p>
					<p className='text-center'>From</p>
					<p className='text-center'>To</p>
					<p className='text-center'>Hash</p>
				</div>

				<div className='mt-4 space-y-3'>
					{data?.data?.transactions.length > 0 ? (
						<>
							{data?.data?.transactions?.map((block, idx) => (
								<div
									key={idx}
									className={`grid grid-cols-8 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
    ${
			idx === data?.data?.transactions.length - 1
				? "border-none pb-0"
				: "border-[#37dd0027]"
		}`}
								>
									<div className='flex items-center gap-4'>
										<AnimatedCube />
										<p>{block?.blockNumber}</p>
									</div>
									<p className='text-center'>{block?.assetName}</p>
									<p className='text-center'>{block?.assetAmount ? Number(block?.assetAmount).toFixed(6) : 0}</p>
									<p
										className={`text-center ${
											block?.result === "SUCCESS"
												? "text-green-500"
												: "text-red-500"
										}`}
									>
										{block?.result ? "SUCCESS" : "REVERT"}
									</p>
									<p className='text-center'>
										{getRelativeTime(block?.timeStamp)}
									</p>
									<Link to={`/${block?.fromAddress}`} className='text-center'>
										{`${block?.fromAddress?.slice(
											0,
											5
										)}...${block?.fromAddress?.slice(-5)}`}
									</Link>
									<Link
										to={`/${
											block?.receiverAddress
												? block?.receiverAddress
												: block?.toAddress
										}`}
										className='text-center'
									>
										{`${
											block?.receiverAddress
												? block?.receiverAddress?.slice(0, 5)
												: block?.toAddress?.slice(0, 5)
										}...${
											block?.receiverAddress
												? block?.receiverAddress?.slice(-5)
												: block?.toAddress?.slice(-5)
										}`}
									</Link>
									<p className='text-center'>
										{`${block?.transactionId?.slice(
											0,
											5
										)}...${block?.transactionId?.slice(-5)}`}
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
			<div>
			{data?.data?.pagination?.totalPages && (
					<Pagination
						totalRecords={data?.data?.pagination?.totalPages || 0}
						setPageNo={setCurrentPage}
						currentMintTrxPage={currentPage}
					/>
				)}
			</div>
		</div>
	);
};

export default POX721TransferTable;
