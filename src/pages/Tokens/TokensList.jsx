/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import PsuedoImg from "../../assets/PsuedoImg.svg";
import Pagination from "../../components/Pagination";

const TokensList = ({ tokenDataList, setCurrentPage, currentPage, totalPage }) => {
	console.log("Token Data List:", tokenDataList);
	return (
		<>
			{/* Table Section */}
			<div
				className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1000px]'
				style={{
					background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
				}}
			>
				{/* Table Header */}
				<div
					className='grid grid-cols-8 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'
					style={{
						gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr 1fr 1fr", // Match widths with header
					}}
				>
					<p className='text-left pl-4'>SR No.</p>
					<p className='text-center'>Token</p>
					<p className='text-center'>Price</p>
					<p className='text-center'>Change(24hr)</p>
					<p className='text-center'>Volume(24hr)</p>
					<p className='text-center'>Circulating Market Cap</p>
					<p className='text-center'>Token Holder</p>
					<p className='text-center'>Operation</p>
				</div>

				{/* Transactions Rows */}
				<div className='mt-4 space-y-3'>
					{tokenDataList?.length > 0 ? (
						tokenDataList?.map((txn, index) => (
							<div
								key={index}
								className={`grid grid-cols-8 gap-4 text-sm text-white bg-opacity-85 p-4 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px]
						 ${
								index === tokenDataList?.length - 1
									? "border-none pb-0"
									: "border-[#37dd0027]"
							}`}
								style={{
									gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr 1fr 1fr", // Match widths with header
								}}
							>
								<div className='flex items-center gap-4 pl-4'>
									<p>{index + 1}</p>
								</div>
								<Link
									to={`/tokendetails/${txn?.contractAddress}`}
									className='text-[#B3B3B3] cursor-pointer'
								>
									<div className='flex flex-row items-center space-x-4'>
										<img
											src={txn?.logo || PsuedoImg}
											alt={txn?.contractName}
											className='w-10 h-10'
										/>
										<div>
											<p className='text-white font-medium text-base text-justify'>
												{txn?.contractName}{" "}
											</p>
											<p className='text-justify line-clamp-2'>{txn?.description}</p>
										</div>
									</div>
								</Link>
								<p className='text-center text-white text-opacity-70'>
									{txn?.price ? txn?.price : 0}
								</p>
								<p className='text-center'>
									{txn?.priceChange24h
										? formatNumberWithCommas(txn?.priceChange24h, true)
										: "NA"}
								</p>
								<p className='truncate text-center'>
									{txn?.tradingVolume24H
										? formatNumberWithCommas(txn?.tradingVolume24H, true)
										: "NA"}
								</p>
								<p className='truncate text-center'>
									{txn?.circulatingMarketCap
										? formatNumberWithCommas(txn?.circulatingMarketCap, true)
										: "NA"}
								</p>
								<p className='text-center'>
									{txn?.holders
										? formatNumberWithCommas(txn?.holders, false)
										: "NA"}
								</p>
								<Link to={txn?.trade}
									className={`font-bold text-center text-[#38DD02] cursor-pointer`}
								>
									TRADE
								</Link>
							</div>
						))
					) : (
						<p className='text-center font-medium text-white'>No Data Found!</p>
					)}
				</div>
				<div>
				<Pagination
					totalRecords={totalPage || 0}
					setPageNo={setCurrentPage}
					currentMintTrxPage={currentPage}
				/>
			</div>
			</div>
		</>
	);
};

export default TokensList;
