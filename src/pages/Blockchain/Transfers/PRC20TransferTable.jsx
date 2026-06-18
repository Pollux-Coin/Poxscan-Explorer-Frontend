import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { transactionTransferTableDataApi } from "../../../apis/apiFunctions";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import AnimatedCube from "../../../components/AnimatedCube";
import { getRelativeTime } from "../../../utils/RelativeTime";
import { Link } from "react-router-dom";
import Pagination from "../../../components/Pagination";
import { getResolvedNameTag, nameTagFunc } from "../../../utils/NameTag";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";

const PRC20TransferTable = ({ address }) => {
	const [currentPage, setCurrentPage] = useState(1);
	// Fetch data using React Query
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["PRC20TransferTable", currentPage],
		queryFn: () =>
			transactionTransferTableDataApi({
				filter: "PRC20",
				// getStats: false,
				limit: 10,
				page: currentPage,
				// typefilter: "type",
				address: address,
			}),
		placeholderData: keepPreviousData,
	});

	useEffect(()=>{
		nameTagFunc();
	},[])

	// Handle loading and error states
	if (isLoading) return <Skeleton3/>;

	return (
		<div>
			<div
				className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
				style={{
					background: "radial-gradient(at center, #0F180F, #0F0F0F)",
				}}
			>
				{/* Table Header */}
				<div
				 className='grid grid-cols-8 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
					<p className='text-left indent-4'>Block</p>
					<p className='text-center'>Token</p>
					<p className='text-center text-nowrap'>Amount/Token ID</p>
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
							idx === data?.data?.transactions?.length - 1
								? "border-none pb-0"
								: "border-[#37dd0027]"
						}`}
								>
									<Link
										to={`/blockchain/block/blockdetails/${block?.blockNumber}`}
										className='flex items-center pl-4 gap-4 hover:text-green-500'
									>
										<AnimatedCube />
										<p>{formatNumberWithCommas(block?.blockNumber, false)}</p>
									</Link>
									<p className='text-center'>{block?.assetName ? block?.assetName : "NA"}</p>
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
									<Link
										to={`/address-account/${block?.fromAddress}`}
										className='text-center hover:text-green-500'
									>
										{`${
											getResolvedNameTag(block?.fromAddress)?.length > 30
												? block?.fromAddress?.slice(0, 6) +
												  "..." +
												  block?.fromAddress?.slice(-6)
												: getResolvedNameTag(block?.fromAddress)
										}`}
									</Link>
									<Link
										to={`/address-account/${
											block?.receiverAddress
												? block?.receiverAddress
												: block?.toAddress
										}`}
										className='text-center hover:text-green-500'
									>
										{(() => {
  const receiver = block?.receiverAddress;
  const to = block?.toAddress;

  const resolvedReceiver = receiver ? getResolvedNameTag(receiver) : null;
  const resolvedTo = to ? getResolvedNameTag(to) : null;

  const displayAddress = resolvedReceiver || resolvedTo || "N/A"; // Fallback to "N/A" if both are null

  return displayAddress.length > 30
    ? `${displayAddress.slice(0, 6)}...${displayAddress.slice(-6)}`
    : displayAddress;
})()}

									</Link>
									<Link
										to={`/transactiondetails/${block?.transactionId}`}
										className='text-center hover:text-green-500'
									>
										{`${block?.transactionId?.slice(
											0,
											8
										)}...${block?.transactionId?.slice(-6)}`}
									</Link>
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

export default PRC20TransferTable;
