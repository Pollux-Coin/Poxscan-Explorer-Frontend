/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRelativeTime } from "../../utils/RelativeTime";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import AnimatedCube from "../AnimatedCube";
import { Link } from "react-router-dom";
import Pagination from "../Pagination";
import { contractDetailsDataApi } from "../../apis/apiFunctions";
import { getResolvedNameTag, nameTagFunc } from "../../utils/NameTag";
import Skeleton3 from "../ShimmerEffect/Skeleton3";
import { downloadExcel } from "../../utils/downloadExcel";


const TokenTransferTableData = ({ id }) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [isDownloading, setIsDownloading] = useState(false);

	// Fetch data using React Query
	const { data, isLoading, isError } = useQuery({
		queryKey: ["contractTransactionData", currentPage],
		queryFn: () =>
			contractDetailsDataApi({
				contractAddress: id,
				pageNos: currentPage - 1,
				pageSize: 10,
			}),
		placeholderData: keepPreviousData,
	});

	useEffect(()=>{
		nameTagFunc();
	},[]);

	console.log("contractTransactionData", data);

	const handleCSVReport = async() => {
		try {
			setIsDownloading(true);
			const csvData = await contractDetailsDataApi({
				contractAddress: id,
				pageNos: currentPage - 1,
				pageSize: 10000,
			});
			const trxExcel = downloadExcel(csvData?.transactions, "Token Transfer Data");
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
		<div className='p-0'>
			<div className='overflow-x-auto'>
				<div
					className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
					style={{
						background: "radial-gradient(at center, #0F180F, #0F0F0F)",
					}}
				>
					<div className='grid grid-cols-7 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
						<p className='text-left'>Block</p>
						<p className='text-center'>Hash</p>
						<p className='text-center'>From</p>
						<p className='text-center'>To</p>
						<p className='text-center'>Amount</p>
						<p className='text-center'>Time (UTC)</p>
						<p className='text-center'>Result</p>
					</div>

					<div className='mt-4 space-y-3'>
						{data?.transactions?.map((block, idx) => (
							<div
								key={idx}
								className={`grid grid-cols-7 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
                ${
									idx === data?.transactions?.length - 1
										? "border-none pb-0"
										: "border-[#37dd0027]"
								}`}
							>
								<Link to={`/blockchain/block/blockdetails/${block?.blockNumber}`} className='flex items-center gap-4 hover:text-green-500'>
									<AnimatedCube />
									<p>{formatNumberWithCommas(block?.blockNumber, false)}</p>
								</Link>

								<Link to={`/transactiondetails/${block?.transactionId}`} className='text-center hover:text-green-500'>
									{block?.transactionId
										? `${block.transactionId.slice(
												0,
												6
										  )}...${block.transactionId.slice(-6)}`
										: ""}
								</Link>

								<Link to={`/address-account/${block?.fromAddress}`} className='text-center hover:text-green-500'>
									{block?.fromAddress
										? `${getResolvedNameTag(block?.fromAddress)?.length>30 ? block.fromAddress.slice(
												0,
												5
										  )
										  +"..." +block.fromAddress.slice(-5) : getResolvedNameTag(block?.fromAddress)}`
										: ""}
								</Link>

								<Link to={`/address-account/${block?.receiverAddress? block?.receiverAddress : block?.contractAddress}`} className='text-center hover:text-green-500'>
								{block?.receiverAddress ? (getResolvedNameTag(block?.receiverAddress)?.length>30 ? block?.receiverAddress.slice(0, 5) + "..." + block?.receiverAddress.slice(-5) 
								: getResolvedNameTag(block?.receiverAddress)) 
								:(getResolvedNameTag(block?.contractAddress)?.length>30 ? block?.contractAddress.slice(0, 8)+ "..."+ block?.contractAddress.slice(-8): getResolvedNameTag(block?.contractAddress))}
								</Link>

								<p className='text-center'>{formatNumberWithCommas(Number(block?.asset).toFixed(2), true)}</p>

								<p className='text-center'>
									{getRelativeTime(block?.timeStamp)}
								</p>


								<p
									className={`text-center ${
										block?.result === "SUCCESS"
											? "text-[#38DD02]"
											: "text-red-500"
									}`}
								>
									{block?.result === "SUCCESS" ? "SUCCESS" : "REVERT"}
								</p>
							</div>
						))}
					</div>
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

			{/* Pagination */}
			<div>
				<Pagination
					totalRecords={data?.totalPages || 0}
					setPageNo={setCurrentPage}
					currentMintTrxPage={currentPage}
				/>
			</div>
		</div>
	);
};

export default TokenTransferTableData;
