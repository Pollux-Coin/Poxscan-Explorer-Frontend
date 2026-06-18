import { useState } from "react";
import Search from "../../components/Search";
import PoxImg from "../../assets/PoxLogo.svg";
import TwitterSocialIcon from "../../assets/TwitterSocialIcon.svg";
import InstagramSocialIcon from "../../assets/InstagramSocialIcon.svg";
import TelegramSocialIcon from "../../assets/TelegramSocialIcon.svg";
import YoutubeSocialIcon from "../../assets/YoutubeSocialIcon.svg";
import FacebookSocialIcon from "../../assets/FacebookSocialIcon.svg";
import { useQueries } from "@tanstack/react-query";
import { poxNativeTokenDetailsDataApi, poxSliderDataApi } from "../../apis/apiFunctions";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import { Link } from "react-router-dom";
import POXTransferTable from "../Blockchain/Transfers/POXTransferTable";
import AccountsTable from "../Blockchain/Accounts/AccountsTable";
import Skeleton2 from "../../components/ShimmerEffect/Skeleton2";

const PoxNative = () => {
	const [isTokenTransfers, setIsTokenTransfers] = useState(true);

		const apiEndpoints = [
			{ key: "poxNativetokenData", fn: poxNativeTokenDetailsDataApi },
			{ key: "poxSliderData", fn: poxSliderDataApi },
		];


		// Fetch all APIs in parallel
		const results = useQueries({
			queries: apiEndpoints.map((endpoint) => ({
				queryKey: [endpoint.key,],
				queryFn: endpoint.fn,
			})),
		});
	
		// Check loading and error states for all queries
		const isLoadingFirstApi = results[0]?.isLoading;
		const isLoadingSecondApi = results[1]?.isLoading;
		const isError = results.some((result) => result.isError);
	
		if (isError) return <p>Something went wrong while fetching data.</p>;
	
		const tokenDetailsData = results[0]?.data || {};
		const contractSliderData = results[1]?.data?.message?.rangeData || [];

	    const toggleShowAll = () => {
		setIsTokenTransfers((prev) => !prev);
	    };

	return (
		<div className='text-white px-4'>
			<div className=''>
				<Search />
			</div>

{
	(isLoadingFirstApi || isLoadingSecondApi) ? <Skeleton2/> : 
	<>
	<div
				className='flex flex-col space-y-2 items-center md:space-y-0 md:flex-row md:space-x-4 bg-[#151515] rounded-3xl px-4 py-6 my-6 relative'
				style={{
					boxShadow: "inset 0 6px 10px rgba(255, 255, 255, 0.2)",
				}}
			>
				<img src={PoxImg} alt='sul-logo' className='w-28' />
				<div className='flex flex-col space-y-3'>
					<p className='font-semibold text-2xl text-white'>Pollux (POX)</p>
					{/* <p className='border-[#434343] border-2 px-4 py-1 rounded-xl max-w-fit text-white'>
						PRC20
					</p> */}
					<p className='text-sm text-gray-300 text-justify whitespace-break-spaces md:max-w-md lg:max-w-xl xl:max-w-full'>
						Pollux is the official token issued by pollux network on the POX
						chain.
					</p>
				</div>
			</div>

			{/* OVERVIEW, BASIC INFO and MORE */}
			<div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
				<div>
					<p className='text-white text-xl font-bold pb-4'>Overview</p>
					<div className='bg-[#151515] border-[#434343] border-[1px] rounded-3xl p-4'>
						<div className='flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-center md:justify-between pb-4'>
							<div>
								<p className="text-lg font-semibold">
  {tokenDetailsData?.price != null
    ? `$${Number(tokenDetailsData.price).toLocaleString(undefined, {
        minimumFractionDigits: 4,
        maximumFractionDigits: 4,
      })}`
    : "--"}
</p>
							</div>
							<button className='bg-[#37DD00] rounded-xl text-black px-4 md:px-2 py-1 text-base md:text-sm font-medium'>
								Reputation : OK
							</button>
						</div>
						<div className='flex flex-row items-center justify-between pb-[17px]'>
							<p className=''>Total Supply</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.totalsupply, true)} POX
							</p>
						</div>
						{/* <div className='flex flex-row items-center justify-between pb-[17px]'>
							<p className=''>Max Supply</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.maxSupply, true)} POX
							</p>
						</div> */}
						<div className='flex flex-row items-center justify-between pb-[17px]'>
							<p className=''>Circulating Supply</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.circsupply, true)} POX
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-[17px]'>
							<p className=''>Total Market Cap</p>
							<p className=''>
								${formatNumberWithCommas(tokenDetailsData?.totalmatket, true)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-2'>
							<p className=''>Circulating Market Cap</p>
							<p className=''>
								${formatNumberWithCommas(tokenDetailsData?.circmarket, true)}
							</p>
						</div>
					</div>
				</div>

				<div>
					<p className='text-white text-xl font-bold pb-4'>Basic Info</p>
					<div className='bg-[#151515] border-[#434343] border-[1px] rounded-3xl p-4'>
						<p className='text-white text-xl font-bold pb-4'>POX info</p>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Issuing Time</p>
							<div className='flex flex-row items-center space-x-2'>
								<p className='text-[#37DD00]'>{tokenDetailsData?.issueTime}</p>
							</div>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Decimal</p>
							<div className='flex flex-row items-center space-x-2'>
								<p className='text-[#37DD00]'>{tokenDetailsData?.Decimal}</p>
							</div>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Official Website</p>
							<a href={tokenDetailsData?.Web} className='text-[#37DD00] hover:underline'>
								{tokenDetailsData?.Web}
							</a>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>White Paper</p>
							<a
								href={tokenDetailsData?.Whitepaper}
								className='text-[#37DD00] hover:underline text-right'
							>
								https://poxscan.io/Whitepaper.pdf
							</a>
						</div>

						<div className='flex flex-col space-y-2 md:space-y-0 md:flex-row md:items-center md:justify-between pb-0'>
							<p className=''>Social Profiles:</p>
							<div className='flex flex-row items-center space-x-3'>
								{/* Twitter */}
								<Link to={tokenDetailsData?.social?.twitter}>
									<img
										src={TwitterSocialIcon}
										alt='twitter-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* Telegram */}
								<Link to={tokenDetailsData?.social?.tele}>
									<img
										src={TelegramSocialIcon}
										alt='telegram-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* facebook */}
								<Link to={tokenDetailsData?.social?.fb}>
									<img
										src={FacebookSocialIcon}
										alt='facebook-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* Instagram */}
								<Link to={tokenDetailsData?.social?.insta}>
									<img
										src={InstagramSocialIcon}
										alt='instagram-icon'
										className='w-8 h-8 cursor-pointer hover:scale-110'
									/>
								</Link>
								{/* Youtube */}
								<Link to={tokenDetailsData?.social?.yt}>
									<img
										src={YoutubeSocialIcon}
										alt='youtube-icon'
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
						<p className='text-white text-xl font-bold pb-4'>POX</p>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Holders</p>
							<p className=''>{formatNumberWithCommas(tokenDetailsData?.holders, false)}</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Total Transfer Count</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.totaltransfer, false)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-6'>
							<p className=''>Transfer Count (24h)</p>
							<p className=''>
								{formatNumberWithCommas(tokenDetailsData?.last24transfer, false)}
							</p>
						</div>
						<div className='flex flex-row items-center justify-between pb-4'>
							<p className=''>Transfer Volume (24h)</p>
							<p className=''>
								${formatNumberWithCommas(tokenDetailsData?.tradingvol, true)}
							</p>
						</div>
					</div>
				</div>
			</div>
	</>
}
			

			{/* TOKEN TRANSFERS AND HOLDERS */}
			<div className=' pb-6'>
				{/* Header Section */}
				<div className='py-6'>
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
							{contractSliderData?.map((holder, index) => {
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
											width: `${holder?.slide}%`,
											backgroundColor: colors[index % colors?.length],
										}}
										className='h-full'
										title={`${holder.range}: ${parseFloat(
											holder?.percentage
										).toFixed(2)}%`}
									></div>
								);
							})}
						</div>

						<div className="pt-4 flex flex-wrap items-center justify-between gap-4">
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
        className="flex flex-row items-center space-x-4 p-3 rounded-lg bg-[#222222] hover:bg-[#333333] transition duration-300 ease-in-out w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1rem)] xl:w-[calc(20%-1rem)]"
      >
        <div
          className="rounded-lg h-4 w-4 shadow-lg"
          style={{
            backgroundColor: colors[index % colors.length],
          }}
        ></div>
        <p className="text-sm text-white">{`${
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
						{isTokenTransfers ? <POXTransferTable /> : <AccountsTable />}
					</div>
				</div>
			</div>
		</div>
	);
};

export default PoxNative;
