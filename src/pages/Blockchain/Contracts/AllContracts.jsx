/* eslint-disable react/prop-types */

import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { Link } from "react-router-dom";
import Pagination from "../../../components/Pagination";
import { useEffect, useState } from "react";
import { getResolvedNameTag, nameTagFunc } from "../../../utils/NameTag";

const AllContracts = ({ data, setCurrentPage, currentPage }) => {
	const [isAscendingOrder, setIsAscendingOrder] = useState(false);
		const [sortedData, setSortedData] = useState([]);
	
		useEffect(() => {
			nameTagFunc();
		}, [data]);
	
		useEffect(() => {
			// Sort data based on Number of Calls
			if (data[0]?.length > 0) {
				const sorted = [...data[0]].sort((a, b) => 
					isAscendingOrder ? a.noOfCalls - b.noOfCalls : b.noOfCalls - a.noOfCalls
				);
				setSortedData(sorted);
			}
		}, [data, isAscendingOrder]);
	
		const toggleSortOrder = () => {
			setIsAscendingOrder(!isAscendingOrder);
		};
	
	return (
		<div className='p-0'>
			<div className='overflow-x-auto'>
				<div
					className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
					style={{
						background: "radial-gradient(at center, #0F180F, #0F0F0F)",
					}}
				>
					<div
						style={{
							gridTemplateColumns: "1fr 3fr 1fr 2fr 2fr",
						}}
						className='grid grid-cols-5 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'
					>
						<p className='text-left'>SR No.</p>
						<p className='text-center'>Contract Address</p>
						<div 
							className="flex items-center space-x-1 cursor-pointer" 
							onClick={toggleSortOrder}
						>
							<p className='text-center'>Number Of Calls</p>
							<svg 
								xmlns="http://www.w3.org/2000/svg" 
								fill="none" 
								viewBox="0 0 24 24" 
								strokeWidth={1.5} 
								stroke="currentColor" 
								className={`size-5 transform transition-transform duration-300 ${
									isAscendingOrder ? "rotate-180" : "rotate-0"
								}`}
							>
								<path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
							</svg>
						</div>
						<p className='text-center'>Created On</p>
						<p className='text-right pr-8'>Verified On</p>
					</div>

					<div className='mt-4 space-y-3'>
						{sortedData?.map((block, idx) => (
							<div
								style={{
									gridTemplateColumns: "1fr 3fr 1fr 2fr 2fr",
								}}
								key={idx}
								className={`grid grid-cols-8 gap-0 text-sm text-white bg-opacity-85 px-4 py-3 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px] 
                ${
									idx === data[0]?.length - 1
										? "border-none pb-0"
										: "border-[#37dd0027]"
								}`}
							>
								<p className='text-left pl-4'>{(currentPage - 1) * 10 + idx + 1}</p>
								<Link to={`/address-account/${block?.contractAddress}`} className='text-center hover:text-green-500'>
									{getResolvedNameTag(block?.contractAddress)?.length>30 ? block?.contractAddress : getResolvedNameTag(block?.contractAddress)}
								</Link>
								<p className='text-center'>
									{formatNumberWithCommas(block?.noOfCalls, false)}
								</p>
								<p className='text-center'>
									{new Date(block?.createdAt).toISOString().split("T")[0]}
								</p>
								<p className='text-right pr-8'>
									{new Date(block?.updatedAt).toISOString().split("T")[0]}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Pagination */}
			<div>
				<Pagination
					totalRecords={data[1]?.totalPages || 0}
					setPageNo={setCurrentPage}
					currentMintTrxPage={currentPage}
				/>
			</div>
		</div>
	);
};

export default AllContracts;
