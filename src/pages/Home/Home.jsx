import Search from "../../components/Search";
import PoxLogo from "../../assets/PoxLogo.svg";
import TotalAccounts from "../../assets/TotalAccounts.svg";
import TotalTransactions from "../../assets/TotalTransactions.svg";
import TotalTransferVolume from "../../assets/TotalTransferVolume.svg";
import TvlCurrent from "../../assets/TvlCurrent.svg";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import React, { useEffect, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import {
	getNewBlockNumberApi,
	getTotalBlockNumberDataApi,
	homePoxGraphDataApi,
	homePoxPriceApi,
	homeResourceDetailsApi,
	homeStakedDataApi,
	homeStatsDataApi,
	homeTVLDataApi,
	trendingTokensDataApi,
} from "../../apis/apiFunctions";
import AreaChartComp from "../../components/Charts/AreaChart";
import Blocks from "./Blocks";
import { useDispatch } from "react-redux";
import { setPoxPrice } from "../../redux/slice/HomeSlice";
import { Link } from "react-router-dom";
import { nameTagFunc } from "../../utils/NameTag";
import Skeleton2 from "../../components/ShimmerEffect/Skeleton2";
import Skeleton1 from "../../components/ShimmerEffect/Skeleton3";
import { formatNumberAbbreviation } from "../../utils/formatNumberAbbreviation";

// Lazy load components
const Transaction = React.lazy(() => import("../../components/Transaction"));

const Home = () => {
	const [webSocketData, setWebSocketData] = useState({});
	const dispatch = useDispatch();

	const apiEndpoints = [
		{ key: "homeStats", fn: homeStatsDataApi },
		{ key: "stakedData", fn: homeStakedDataApi },
		{ key: "tvlData", fn: homeTVLDataApi },
		{ key: "poxPrice", fn: homePoxPriceApi },
		// { key: "resourceDetails", fn: ()=>homeResourceDetailsApi({
		// 	address: import.meta.env.VITE_DEMO_ADDRESS,
		// 	visible:true,
		// }) },
		{ key: "poxGraphData", fn: homePoxGraphDataApi },
		{ key: "trendingTokens", fn: trendingTokensDataApi },
		// { key: "totalBlockNumber", fn: getTotalBlockNumberDataApi },
		{ key: "newBlockNumber", fn: getNewBlockNumberApi}
	];

	// Fetch all APIs in parallel
	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key],
			queryFn: endpoint.fn,
			staleTime: 0,
		})),
	});

	useEffect(() => {
		nameTagFunc();
	}, []);

	const isLoadingHomeStats = results[0]?.isLoading;
	const isLoadingStakedData = results[1]?.isLoading;
	const isLoadingTVLData = results[2]?.isLoading;
	const isLoadingPoxPrice = results[3]?.isLoading;
	// const isLoadingResourceDetails = results[4]?.isLoading;
	const isLoadingPoxGraphData = results[4]?.isLoading;
	const isLoadingTrendingTokens = results[5]?.isLoading;
	// const isLoadingTotalBlockNumber = results[6]?.isLoading;
	const isLoadingNewBlockNumber = results[6]?.isLoading;

	if (isLoadingTVLData) return <Skeleton2 />;
	if (isLoadingPoxPrice) return <Skeleton2 />;
	// if (isLoadingResourceDetails) return <Skeleton1 />;
	if (isLoadingNewBlockNumber) return <Skeleton1 />;

	// Destructure data from the query results
	const homeStatsData = results[0]?.data?.message || {};
	const homeStakedData = results[1]?.data?.data || {};
	const homeTVLData = results[2]?.data || {};
	const poxPriceData = results[3]?.isError ? 0 : (Number(results[3]?.data?.message) || 0);
	dispatch(setPoxPrice(poxPriceData));
	// const resourceDetailsData = results[4]?.data || {};
	const poxGraphData = results[4]?.data?.message?.getlatlong || {};
	const trendingTokensData = results[5]?.data?.data || {};
	const newBlockNumerData = results[6]?.data || {};
	// const totalBlockNumber =
	// 	results[6]?.data?.block_header?.raw_data?.number || 0;

		const apiData = Array.isArray(trendingTokensData) ? trendingTokensData.map((token) => ({
			logo: token?.logo,
			label: token?.symbol,
			url: `/tokendetails/${token?.contractAddress}`,
		})) : [];

	// Trending search data
	const trendingData = [{ logo: PoxLogo, label: "POX", url: "/tokens/pox" }];

	const mergedTrendingData = [...trendingData, ...apiData];

	const blockData = [
		{
			image: TotalAccounts,
			title: "Total Accounts",
			value: homeStatsData?.totaladdr,
			change: homeStatsData?.last24addr,
			trailingZeroes: false,
		},
		{
			image: TotalTransactions,
			title: "Total Transactions",
			value: homeStatsData?.totaltxn,
			change: homeStatsData?.last24hourtxn,
			trailingZeroes: false,
		},
		{
			image: TvlCurrent,
			title: "TVL (Current)",
			value: homeTVLData?.totalTvl * poxPriceData,
			change: homeTVLData?.changePercentage,
			trailingZeroes: true,
		},
		{
			image: TotalTransferVolume,
			title: "Total Transfer Volume",
			value: homeStatsData?.totalvol * poxPriceData,
			change: homeStatsData?.last24hourvol * poxPriceData,
			trailingZeroes: true,
		},
	];

	return (
		<div className='min-h-screen text-white mt-10 px-4'>
			<div className='flex flex-col items-center'>
				<p className='text-white font-bold text-2xl md:text-5xl text-center pb-4'>
					POLLUX BLOCKCHAIN EXPLORER
				</p>

				{/* Search Section */}
				{
					isLoadingNewBlockNumber ? 
					<div className="w-full">
					<Skeleton2/>
					</div> : 	<div className='flex flex-col md:flex-row items-center md:space-x-4 w-full md:w-[60%] lg:w-[50%] mt-2 space-y-4 md:space-y-0'>
					<div className='bg-[#151515] border-[1px] border-[#434343] rounded-2xl w-full md:w-auto px-6 py-2 flex flex-col items-center'>
						<p className='text-[#FFFFFF] opacity-70 whitespace-nowrap text-center'>
							Total Block
						</p>
						<p className='font-medium text-center'>
							{formatNumberAbbreviation(newBlockNumerData?.blockNumber)}
						</p>
					</div>
					<Search />
				</div>
				}
			

				{/* Trending Search Section */}
				{
					isLoadingTrendingTokens ? 
					<div className="w-full">
					<Skeleton2/>
					</div> : <div className='flex flex-col md:flex-row md:items-center md:space-x-6 my-6'>
					{/* Header */}
					<p className='text-xl text-center font-semibold text-gray-200 mb-4 md:mb-0 whitespace-nowrap'>
						Trending Search:
					</p>

					{/* Grid for Trending Items */}
					<div className='grid grid-cols-5 md:grid-cols-5 gap-2 md:gap-6 w-full'>
						{mergedTrendingData.map((item, index) => (
							<Link
								to={item?.url}
								key={index}
								className='flex items-center p-2 space-x-4'
							>
								<img
									src={item.logo}
									alt={`${item.label}-logo`}
									className='w-10 h-10 rounded-full'
								/>
								{/* <p className='text-gray-300 font-medium truncate'>
									{item.label}
								</p> */}
							</Link>
						))}
					</div>
				</div>
				}
				

				{/* Blocks Section */}
				{
					isLoadingHomeStats ? <div className="w-full"><Skeleton2/></div> : 	<div className='w-full grid grid-cols-1 md:grid-cols-2 3xl:grid-cols-4 gap-6 my-6'>
					{blockData.map((block, index) => (
						<div
							key={index}
							className='reusable-box px-6 py-4 flex justify-between items-center space-x-6 text-sm border border-gray-800'
						>
							<div className='flex items-center space-x-6'>
								<img src={block.image} alt={block.title} className='w-8 h-8' />
								<div>
									<p className='pb-1 text-white text-opacity-50'>
										{block.title}
									</p>
									<p className='font-medium'>
										{`${
											block?.title === "TVL (Current)" ||
											block?.title === "Total Transfer Volume"
												? "$"
												: ""
										}` +
											formatNumberWithCommas(block.value, block.trailingZeroes)}
									</p>
								</div>
							</div>
							<div>
								<p className='pb-1 text-white text-opacity-50 whitespace-nowrap text-right'>
									24 hrs
								</p>
								<p className='font-medium'>
									{`${block?.title === "TVL (Current)" ? "" : "+"}${block?.title === "Total Transfer Volume" ? "$" : ""}` +
										formatNumberWithCommas(block.change, block?.trailingZeroes)}
								</p>
							</div>
						</div>
					))}
				</div>
				}
			

				{/* Current/ MaxTPS / Nodes / Total Tokens / Total Contracts */}
				{
					isLoadingStakedData ? <div className="w-full"><Skeleton2/></div> : <div
					className='w-full flex flex-wrap items-center justify-between rounded-2xl my-2 px-6 py-4'
					style={{
						background:
							"linear-gradient(90deg, #080808 -5.16%, #1A3013 10.61%, #165401 47.09%, #0E2A05 89.55%, #080808 108.19%)",
					}}
				>
					<p className='text-opacity-50 text-white'>
						Current / MaxTPS:{" "}
						<span className='text-opacity-100 text-white'>
							{webSocketData?.tps ? webSocketData?.tps : 0}/
							{webSocketData?.maxtps ? webSocketData?.maxtps : 10000}
						</span>
					</p>
					<p className='text-opacity-50 text-white'>
						Nodes:{" "}
						<span className='text-opacity-100 text-white'>
							{homeStatsData?.nodes ? homeStatsData?.nodes : 0}
						</span>
					</p>
					<p className='text-opacity-50 text-white'>
						Total Token:{" "}
						<span className='text-opacity-100 text-white'>
							{homeStakedData?.tokens}
						</span>
					</p>
					<p className='text-opacity-50 text-white'>
						Total Contracts:{" "}
						<span className='text-opacity-100 text-white'>
							{homeStakedData?.totalContracts}
						</span>
					</p>
				</div>
				}
				
			</div>
			{
				isLoadingPoxGraphData ? <div className="w-full"><Skeleton1/></div> : <div className='grid grid-cols-[100%] 2xl:grid-cols-[100%] 3xl:grid-cols-[70%_28%] gap-6 my-4'>
				<div className='grid grid-cols-[100%] lg:grid-cols-[78%_20%] gap-6 bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 shadow-lg'>
					<div>
						<div className='flex flex-row items-center space-x-4 rounded-l-xl bg-gradient-to-r from-[#124202] via-[#124202] to-[#151515] px-2 py-2 w-40'>
							<img src={PoxLogo} alt='pox-logo' className='w-9 h-9' />
							<div>
								<p className='font-semibold text-xl'>POX</p>
								<p className='font-medium text-base'>${poxPriceData}</p>
							</div>
						</div>
						{/* Graph */}
						<div className='h-[220px]'>
							<AreaChartComp data={poxGraphData} />
						</div>
					</div>

					<div>
						{/* Market Cap */}
						<div className='flex flex-row items-center justify-between mb-4'>
							<div>
								<p className='text-white text-opacity-50 text-sm font-medium pb-1'>
									Market Cap
								</p>
								<p>
									${" "}
									{(() => {
										const value = Math.abs(
											Number(
												webSocketData?.totalsupply &&
													webSocketData?.totalsupply * poxPriceData
											)
										);

										if (isNaN(value)) return "0";

										if (value >= 1.0e9) {
											// Billions
											return (value / 1.0e9).toFixed(2) + "B";
										} else if (value >= 1.0e6) {
											// Millions
											return (value / 1.0e6).toFixed(2) + "M";
										} else if (value >= 1.0e3) {
											// Thousands
											return (value / 1.0e3).toFixed(2) + "K";
										} else {
											// Less than a thousand
											return value.toFixed(2);
										}
									})()}
								</p>
							</div>
							<div>
								<p className='text-white text-opacity-50 text-sm font-medium pb-1'>
									Volume (24hr)
								</p>
								<p className='text-right'>
									${" "}
									{(() => {
										const value = Math.abs(
											Number(
												homeStatsData?.last24hourvol &&
													homeStatsData?.last24hourvol
											)
										);

										if (isNaN(value)) return "0";

										if (value >= 1.0e9) {
											// Billions
											return (value / 1.0e9).toFixed(2) + "B";
										} else if (value >= 1.0e6) {
											// Millions
											return (value / 1.0e6).toFixed(2) + "M";
										} else if (value >= 1.0e3) {
											// Thousands
											return (value / 1.0e3).toFixed(2) + "K";
										} else {
											// Less than a thousand
											return value.toFixed(2);
										}
									})()}
								</p>
							</div>
						</div>
						{/* Supply / Staked / BandWidth */}
						<div className='flex flex-col md:flex-row md:items-center md:justify-between lg:flex-col'>
							<div className='bg-gradient-to-r from-[#124202] via-[#124202] to-[#151515] px-4 py-2 w-52 rounded-l-xl mb-2'>
								<p className='text-white text-opacity-50 text-sm font-medium pb-2'>
									Supply
								</p>
								<p>
									{formatNumberWithCommas(
										webSocketData?.totalsupply ? webSocketData?.totalsupply : 0,
										true
									)}{" "}
									POX
								</p>
							</div>
							<div className='bg-gradient-to-r from-[#124202] via-[#124202] to-[#151515] px-4 py-2 w-52 rounded-l-xl mb-2'>
								<p className='text-white text-opacity-50 text-sm font-medium pb-2'>
									Staked
								</p>
								<p>{formatNumberWithCommas(newBlockNumerData?.accountResource?.TotalEnergyWeight+ newBlockNumerData?.accountResource?.TotalNetWeight, false)}</p>
							</div>
							<div className='bg-gradient-to-r from-[#124202] via-[#124202] to-[#151515] px-4 py-2 w-52 rounded-l-xl mb-2'>
								<p className='text-white text-opacity-50 text-sm font-medium pb-2'>
									Bandwidth:{" "}
									<span className='text-white '>
										{formatNumberWithCommas(
											newBlockNumerData?.accountResource?.TotalNetWeight,
											false
										)}
									</span>
								</p>
								<p className='text-white text-opacity-50 text-sm font-medium pb-2'>
									Energy:{" "}
									<span className='text-white '>
										{formatNumberWithCommas(newBlockNumerData?.accountResource?.TotalEnergyWeight, false)}
									</span>
								</p>
							</div>
						</div>
					</div>
				</div>

				<div className='overflow-y-auto h-[338px] bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-4 py-5 shadow-lg min-w-[320px] no-scrollbar'>
					<Blocks data={webSocketData?.blocksData} />
				</div>
			</div>
			}
			

			{/* Transactions */}
			<div className='overflow-x-auto pb-6'>
				{/* Header Section */}
				<div className='flex flex-row items-center justify-between space-x-5 px-0 md:px-0 md:justify-between md:space-x-0 py-4 min-w-[1300px] md:min-w-[1000px]'>
					<h1 className='text-xl font-bold text-white'>Transactions</h1>
					<Link
						to={`/blockchain/transactions`}
						className='flex flex-row items-center space-x-2 hover:text-green-500'
					>
						<p className='font-medium text-white pr-0 hover:text-green-500'>
							More
						</p>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							strokeWidth={2.0}
							stroke='currentColor'
							className='size-4'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='m5.25 4.5 7.5 7.5-7.5 7.5m6-15 7.5 7.5-7.5 7.5'
							/>
						</svg>
					</Link>
				</div>
				<Transaction setWebSocketData={setWebSocketData} />
			</div>
		</div>
	);
};

export default Home;
