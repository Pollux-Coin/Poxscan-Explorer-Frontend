/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRelativeTime } from "../../utils/RelativeTime";
import Pagination from "../Pagination";
import { holderDetailsDataApi } from "../../apis/apiFunctions";
import { Link } from "react-router-dom";
import { getResolvedNameTag, nameTagFunc } from "../../utils/NameTag";
import Skeleton3 from "../ShimmerEffect/Skeleton3";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import { downloadExcel } from "../../utils/downloadExcel";

const TokenHolderTableData = ({ id, price }) => {
	const [currentPage, setCurrentPage] = useState(1);
	const [isDownloading, setIsDownloading] = useState(false);

	// Fetch data using React Query
	const { data, isLoading, isError } = useQuery({
		queryKey: ["holderTransctionData", currentPage],
		queryFn: () =>
			holderDetailsDataApi({
				contractAddress: id,
				pageNos: currentPage - 1,
				pageSize: 10,
			}),
		placeholderData: keepPreviousData,
	});

	useEffect(()=>{
		nameTagFunc();
	},[])

		const handleCSVReport = async() => {
			try {
				setIsDownloading(true);
				const csvData = await holderDetailsDataApi({
					contractAddress: id,
					pageNos: currentPage - 1,
					pageSize: 10000,
					});
					console.log("csvData", csvData?.holders)
					const trxExcel = downloadExcel(csvData?.holders, "Token Holders Data");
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
						gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr",
					}}
				>
					<div className='grid grid-cols-6 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
						<p className='text-left'>#</p>
						<p className='text-left'>Account</p>
						<p className='text-right'>Amount</p>
						<p className='text-right'>Value</p>
						<p className='text-right pr-6'>Percentage</p>
						<p className='text-right'>Latest TXN Time (Local)</p>
					</div>

					<div className='mt-4 space-y-3'>
						{data?.holders?.map((block, idx) => (
							<div
								style={{
									gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr",
								}}
								key={idx}
								className={`grid grid-cols-6 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
                ${
									idx === data?.holders?.length - 1
										? "border-none pb-0"
										: "border-[#37dd0027]"
								}`}
							>
								<div className='flex items-center gap-4'>
									<p>{(currentPage - 1) * 10 + idx + 1}</p>
								</div>

								<Link to={`/address-account/${block?.walletAddress}`} className='text-left hover:text-green-500'>
								{getResolvedNameTag(block?.walletAddress)?.length>30 ? block?.walletAddress.slice(0,8)+"..."+block?.walletAddress.slice(-8) : getResolvedNameTag(block?.walletAddress)}</Link>

								<p className='text-left'>{formatNumberWithCommas(Number(block?.balance).toFixed(2), true)}</p>

								<p className='text-center'>
									${formatNumberWithCommas(Number(block?.balance * (price ? price : 1)).toFixed(2), true)}
								</p>

								<p className='text-center'>{Number(block?.percentage).toFixed(2)}%</p>

								<p className='text-center'>
									{getRelativeTime(block?.updatedAt)}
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

export default TokenHolderTableData;
