import { useState } from "react";
import Search from "../Search";
import PsuedoImg from "../../assets/PsuedoImg.svg";
import TwitterSocialIcon from "../../assets/TwitterSocialIcon.svg";
import InstagramSocialIcon from "../../assets/InstagramSocialIcon.svg";
import TelegramSocialIcon from "../../assets/TelegramSocialIcon.svg";
import { keepPreviousData, useQueries } from "@tanstack/react-query";
import {
	contractSliderDataApi,
	tokenDetailsDataApi,
} from "../../apis/apiFunctions";
import { Link, useParams } from "react-router-dom";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import { copyToClipboard } from "../../utils/CopyFunction";
import TokenTransferTableData from "./TokenTransferTableData";
import TokenHolderTableData from "./TokenHolderTableData";
import Skeleton1 from "../ShimmerEffect/Skeleton1";
const TokenDetails = () => {
	const { id } = useParams();
	const [isTokenTransfers, setIsTokenTransfers] = useState(true);

	const apiEndpoints = [
		{
			key: "tokensData",
			fn: () =>
				tokenDetailsDataApi({
					contractAddress: id,
				}),
		},
		{
			key: "contractSliderData",
			fn: () => contractSliderDataApi(id),
		},
	];

	// Fetch all APIs in parallel
	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key, id],
			queryFn: endpoint.fn,
			placeholderData: keepPreviousData,
		})),
	});

	// Check loading and error states for all queries
	const isLoading = results.some((result) => result.isLoading);
	const isError = results.some((result) => result.isError);

	if (isLoading) return <Skeleton1 />;
	if (isError) return <p>Something went wrong while fetching data.</p>;

	const tokenDetailsData = results[0]?.data || {};
	const contractSliderData = results[1]?.data || {};
	console.log("VerifiedContractsData", tokenDetailsData);
	console.log("contractSliderData", contractSliderData);

	const toggleShowAll = () => {
		setIsTokenTransfers((prev) => !prev);
	};

	return (
		<div className='text-white px-4'>
			<div className=''>
				<Search />
			</div>

			<div
				className='flex flex-col space-y-2 items-center md:space-y-0 md:flex-row md:space-x-4 md:justify-between bg-[#151515] rounded-3xl px-4 py-6 my-6 relative'
				style={{
					boxShadow: "inset 0 6px 10px rgba(255, 255, 255, 0.2)", // Inner white shadow on top
				}}
			>
				<div className='flex items-center space-x-10'>
					<img
						src={
							tokenDetailsData?.document?.logo
								? tokenDetailsData?.document?.logo
								: PsuedoImg
						}
						alt={`${tokenDetailsData?.document?.contractName}-logo`}
						className={tokenDetailsData?.document?.logo ? "w-28" : "w-20"}
					/>
					<div className='flex flex-col space-y-3'>
						<p className='font-semibold text-2xl text-white'>
							{tokenDetailsData?.document?.contractName
								? tokenDetailsData?.document?.contractName
								: "NA"}
						</p>
						<p className='border-[#434343] border-2 px-4 py-1 rounded-xl max-w-fit text-white'>
							{tokenDetailsData?.document?.type
								? tokenDetailsData?.document?.type
								: "NA"}
						</p>
						<p className='text-sm text-gray-300 text-justify whitespace-break-spaces md:max-w-md lg:max-w-xl xl:max-w-full'>
							{tokenDetailsData?.document?.description
								? tokenDetailsData?.document?.description
								: "NA"}
						</p>
					</div>
				</div>

				<Link
					to={
						tokenDetailsData?.document?.trade
							? tokenDetailsData?.document?.trade
							: "#"
					}
					className='rounded-xl bg-[#1d6415] w-40 px-5 py-3 text-lg font-semibold text-white transition-transform transform hover:scale-105 text-center'
					style={{
						boxShadow: "inset 0 6px 10px rgba(255, 255, 255, 0.2)", // Inner white shadow on top
					}}
				>
					Visit Website
				</Link>
			</div>

			{/* OVERVIEW, BASIC INFO and MORE */}
			<div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
				<div>
					<p className='text-white text-xl font-bold pb-4'>Overview</p>
					<div className='bg-[#151515] border-[#434343] border-[1px] rounded-3xl p-4'>
						<div className='flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-center md:justify-between pb-4'>
							<div>
								<p className='text-lg font-semibold'>
									{formatNumberWithCommas(tokenDetailsData?.totalSupply, true)}{" "}
									{tokenDetailsData?.document?.contractName
										? tokenDetailsData?.document?.contractName
										: "NA"}
								</p>
								<p>
									{/* <span className='text-sm text-[#37DD00]'>(+0.02%)</span> */}
									≈$
									{formatNumberWithCommas(
										tokenDetailsData?.totalSupply *
											(tokenDetailsData?.document?.price
												? tokenDetailsData?.document?.price
												: 0),
										true
									)}
								</p>
							</div>
							<button className='bg-[#37DD00] rounded-xl text-black px-4 md:px-2 py-1 text-base md:text-sm font-medium'>
								Reputation : OK
							</button>
						</div>
						<div className='flex flex-row items-center justify-between pb-5'>
							<p className=''>Total Supply</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.totalSupply, true)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-5'>
							<p className=''>Circulating Supply</p>
							<p className=''>
								{formatNumberWithCommas(
									tokenDetailsData?.circulationSupply,
									true
								)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-5'>
							<p className=''>Total Market Cap</p>
							<p className=''>
								$
								{formatNumberWithCommas(
									tokenDetailsData?.totalMarketCap ||
										tokenDetailsData?.document?.circulatingMarketCap,
									true
								)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-2'>
							<p className=''>Circulating Market Cap</p>
							<p className=''>
								$
								{formatNumberWithCommas(
									tokenDetailsData?.document?.circulatingMarketCap,
									true
								)}
							</p>
						</div>
					</div>
				</div>

				<div>
					<p className='text-white text-xl font-bold pb-4'>Basic Info</p>
					<div className='bg-[#151515] border-[#434343] border-[1px] rounded-3xl p-4'>
						<p className='text-white text-xl font-bold pb-4'>
							{tokenDetailsData?.document?.contractName
								? tokenDetailsData?.document?.contractName
								: "NA"}{" "}
							info
						</p>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Contract</p>
							<div className='flex flex-row items-center space-x-2'>
								<p className='text-[#37DD00]'>
									{tokenDetailsData?.contractAddress
										? `${tokenDetailsData?.contractAddress?.slice(
												0,
												8
										  )}...${tokenDetailsData?.contractAddress?.slice(-8)}`
										: "NA"}
								</p>

								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='#37DD00'
									className='size-6'
									onClick={() =>
										copyToClipboard(
											tokenDetailsData?.contractAddress,
											"Contract Address copied!"
										)
									}
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
									/>
								</svg>
							</div>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Issuer</p>
							<div className='flex flex-row items-center space-x-2'>
								<p className='text-[#37DD00]'>
									{tokenDetailsData?.contractAddress
										? `${tokenDetailsData?.issuer?.slice(
												0,
												8
										  )}...${tokenDetailsData?.issuer?.slice(-8)}`
										: "NA"}
								</p>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='#37DD00'
									className='size-6'
									onClick={() =>
										copyToClipboard(
											tokenDetailsData?.issuer,
											"Issuer Address copied!"
										)
									}
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
									/>
								</svg>
							</div>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Issuing Time</p>
							<p className=''>{tokenDetailsData?.issuingTime}</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Decimal</p>
							<p className=''>{tokenDetailsData?.decimals}</p>
						</div>

						<div className='flex flex-col space-y-2 md:space-y-0 md:flex-row md:items-center md:justify-between pb-0'>
							<p className=''>Social Profiles:</p>
							<div className='flex flex-row items-center space-x-3'>
								{/* Twitter */}
								<Link
									to={`${tokenDetailsData?.document?.twitter}`}
									target='_blank'
								>
									<img
										src={TwitterSocialIcon}
										alt='twitter-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* Telegram */}
								<Link
									to={`${tokenDetailsData?.document?.telegram}`}
									target='_blank'
								>
									<img
										src={TelegramSocialIcon}
										alt='telegram-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* Instagram */}
								<Link
									to={`${tokenDetailsData?.document?.instagram}`}
									target='_blank'
								>
									<img
										src={InstagramSocialIcon}
										alt='instagram-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
							</div>
						</div>
					</div>
				</div>

				<div>
					<p className='text-white text-xl font-bold pb-4'>More</p>
					<div className='bg-[#151515] border-[#434343] border-[1px] rounded-3xl p-4'>
						<p className='text-white text-xl font-bold pb-4'>
							{tokenDetailsData?.document?.contractName
								? tokenDetailsData?.document?.contractName
								: "NA"}
						</p>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Holders</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.totalHolders, false)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Total Transfer Count</p>
							<p className=''>
								{formatNumberWithCommas(
									tokenDetailsData?.totaltransferCount,
									false
								)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Transfers (24h)</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.transfer24H, false)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Trading Volume (24h)</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.tradingVolume, false)}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* TOKEN TRANSFERS AND HOLDERS */}
			<div className=' pb-6'>
				{/* Header Section */}
				<div className=' py-6'>
					<div className='flex items-center gap-5 cursor-pointer hover:opacity-80 transition-opacity'>
						<button
							onClick={() => toggleShowAll()}
							className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
								isTokenTransfers
									? "text-black bg-[#37DD00]"
									: "text-white text-opacity-30 bg-[#0A2301]"
							}`}
						>
							Token Transfers
						</button>
						<button
							onClick={() => toggleShowAll()}
							className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
								!isTokenTransfers
									? "text-black bg-[#37DD00]"
									: "text-white text-opacity-30 bg-[#0A2301]"
							}`}
						>
							Holders
						</button>
					</div>
				</div>
				<div>
					{!isTokenTransfers && (
						<div className=''>
							<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-4 py-3 my-3 shadow-lg'>
								<p className='font-medium text-lg text-white w-full mb-4'>
									Asset Breakdown by Holders
								</p>
								<div className='relative bg-[#222222] h-8 rounded-lg overflow-hidden flex'>
									{contractSliderData.map((holder, index) => {
										// Define colors for each range
										const colors = [
											"#CE619D",
											"#54A6FD",
											"#F47387",
											"#7F88E3",
											"#F7BE3D",
										];
										return (
											<div
												key={index}
												style={{
													width: `${holder.slide}%`,
													backgroundColor: colors[index % colors.length],
												}}
												className='h-full'
												title={`${holder.range}: ${parseFloat(
													holder.percentage
												).toFixed(2)}%`}
											></div>
										);
									})}
								</div>

								<div className='pt-4 flex flex-wrap items-center justify-between gap-4'>
									{contractSliderData.map((holder, index) => {
										// Define colors for each range
										const colors = [
											"#CE619D",
											"#54A6FD",
											"#F47387",
											"#7F88E3",
											"#F7BE3D",
										];
										return (
											<div
												key={index}
												className='flex flex-row items-center space-x-4 p-3 rounded-lg bg-[#222222] hover:bg-[#333333] transition duration-300 ease-in-out w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1rem)] xl:w-[calc(20%-1rem)]'
											>
												<div
													className='rounded-lg h-4 w-4 shadow-lg'
													style={{
														backgroundColor: colors[index % colors.length],
													}}
												></div>
												<p className='text-sm text-white'>{`${
													holder.range
												}: ${parseFloat(holder.percentage).toFixed(2)}%`}</p>
											</div>
										);
									})}
								</div>
							</div>
						</div>
					)}
					<div className='overflow-x-auto'>
						{isTokenTransfers ? (
							<TokenTransferTableData id={id} />
						) : (
							<TokenHolderTableData
								id={id}
								price={tokenDetailsData?.document?.price}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default TokenDetails;
