import { useState } from "react";
import Search from "../Search";
import ContractTab from "../../pages/Blockchain/Contracts/ContractTab";
import { Link, useParams } from "react-router-dom";
import {
	contractExtraDetailsDataApi,
	homePoxPriceApi,
	userHomeTokenDetailsDataApi,
} from "../../apis/apiFunctions";
import { useQueries } from "@tanstack/react-query";
import { useUserAddressDetails } from "../../hooks/useUserAddressDetails";
import TransactionTable from "../../pages/Blockchain/Transactions/TransactionTable";
import PRC20TransferTable from "../../pages/Blockchain/Transfers/PRC20TransferTable";
import QRCodeGenerator from "../QRCodeGenerator";
import { copyToClipboard } from "../../utils/CopyFunction";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import Skeleton2 from "../ShimmerEffect/Skeleton2";
import Tooltip from "../ToolTip";
import TotalAssets from "./TotalAssets";

const ContractAddressDetails = () => {
	const [activeTab, setActiveTab] = useState("Transactions"); // State to track the active tab
	const { id } = useParams();
	const { data: userAddressData, isLoading: isLoadinguserData } =
		useUserAddressDetails(id);

	const apiEndpoints = [
		{ key: "poxPriceData", fn: () => homePoxPriceApi() },
		{ key: "contractExtraDetails", fn: () => contractExtraDetailsDataApi(id) },
		{ key: "userHomeToken", fn: () => userHomeTokenDetailsDataApi(id) },
	];

	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key, id],
			queryFn: endpoint.fn,
			staleTime: 0,
		})),
	});

	const isLoadingcontractExtraDetails = results[1]?.isLoading;
	const isLoadingTotalAssetsDetails = results[2]?.isLoading;

	const { message } = userAddressData || {};
	const poxPriceData = results[0]?.data?.message || {};
	const contractExtraDetails = results[1]?.data || {};
	const totalTokenDetails = results[2]?.data || {};

	const renderActiveComponent = () => {
		switch (activeTab) {
			case "Transactions":
				return <TransactionTable address={id} />;
			case "Contract":
				return <ContractTab data={message?.contractDetails} />;
			case "Transfers":
				return <PRC20TransferTable address={id} />;
			case "Total Assests":
				return <TotalAssets data ={totalTokenDetails} />;
			default:
				return null;
		}
	};

	return (
		<div className='text-white px-4'>
			{/* Search */}
			<div className='py-6'>
				<Search />
			</div>

			{/* Account */}
			{
				(isLoadinguserData || isLoadingcontractExtraDetails) ?<Skeleton2/> : 
				<>
				<div className='pb-6'>
				<p className='pb-4 text-xl font-medium'>Account</p>
				<div className='flex flex-col lg:flex-row justify-between items-start lg:items-center'>
					<div className='flex flex-row justify-center items-center space-x-4'>
						<div className='flex flex-row items-center space-x-4 border-[1px] border-[#434343] rounded-xl py-2 px-2'>
							<p className='hidden md:block text-base text-white font-medium '>
								{message?.address}
							</p>
							<p className='block md:hidden text-base text-white font-medium'>
								{`${message?.address}`.slice(0, 8) +
									"..." +
									`${message?.address}`.slice(-8)}
							</p>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='none'
								viewBox='0 0 24 24'
								strokeWidth={1.5}
								stroke='#37DD00'
								className='size-6'
								onClick={() => copyToClipboard(id, "Contract address copied!")}
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
								/>
							</svg>
						</div>
						<QRCodeGenerator QRValue={id} />
					</div>

					<div className='flex flex-col md:flex-row items-start md:items-center space-x-0 md:space-x-16 mt-4 lg:mt-0'>
						<div>
							<p className='text-white pb-1 text-sm text-left lg:text-right'>Recent Activity (UTC)</p>
							<p className='text-white font-medium text-sm'>
								{message?.updatedAt || message?.contractDetails?.updatedAt}
							</p>
						</div>

						<div className='mt-4 md:mt-0'>
							<p className='text-white pb-1 text-sm text-start lg:text-end'>
								Created on (UTC)
							</p>
							<p className='text-white font-medium text-sm text-start lg:text-end'>
								{" "}
								{message?.createdAt || message?.contractDetails?.createdAt}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* uvi token contract */}
			<div>
				<p className='inline border-[1px] border-[#434343] rounded-lg py-1 px-4 bg-lightGreen font-medium'>
					{message?.accountname}
				</p>

				{/* Uvitoken contract and calling overview */}
				<div className='flex flex-col space-y-4 2xl:space-y-0 2xl:flex-row w-full mt-6 space-x-0 2xl:space-x-6'>
					{/* uvitoken contract */}
					<div className='w-full 2xl:w-[60%] border-[1px] border-[#434343] rounded-2xl p-3 md:p-5 bg-lightestGreen'>
						<p className='text-xl font-semibold'>Overview</p>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[280px] pb-5 mt-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The name of the contract">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>Name</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
								{message?.accountname}
							</div>
						</div>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[236px] pb-6 '>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Total assets held by this contract">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Total Assets
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
							${formatNumberWithCommas((message?.balance/1e6)*poxPriceData + parseFloat(message?.usdpbal || 0),true)}{" "}
							</div>
						</div>

						
						{message?.balance >0 && <div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[236px] pb-6 '>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Total assets held by this contract">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Total POX
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
								{formatNumberWithCommas((message?.balance/1e6),true)}{" "}POX
							</div>
						</div>}

						
						{message?.usdpbal>0 && <div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[236px] pb-6 '>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Total assets held by this contract">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Total USDX
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
							${formatNumberWithCommas(parseFloat(message?.usdpbal || "0"),true)}{" "}
							</div>
						</div>}

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[233px] pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The number of times the contract has been triggered">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Transactions
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
								{formatNumberWithCommas(message?.Transactions, false)}
							</div>
						</div>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[269px] pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The account that has created the contract">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap '>
									Creator
								</p>
							</div>
							<div className='font-medium text-lightestGray md:text-white  '>
								<Link to={`/address-account/${message?.contractDetails?.issuer}`} className='block md:hidden text-sm hover:text-green-500'>
									{message?.contractDetails?.issuer}
								</Link>
								<Link to={`/address-account/${message?.contractDetails?.issuer}`} className='hidden md:block text-[15px] hover:text-green-500'>
									{message?.contractDetails?.issuer}
								</Link>
							</div>
						</div>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[208px] pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The Energy currently possessed by the contract creator">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Creators Energy
								</p>
							</div>
							<div className='flex flex-row items-center text-lightestGray md:text-white font-medium'>
								Available: 0/0
							</div>
						</div>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[82px] pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Extra Energy consumption occurs when a frequently used contract is triggered. Larger factor means higher extra Energy consumption. The factor can range from 0% to 120%. 0% indicates no extra Energy consumption. This factor varies based on the popularity of the contract.">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Extra Energy Consumption Factor
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
								0%
							</div>
						</div>

						<div className='flex flex-col md:flex-row items-start md:items-center justify-between space-x-8 md:space-x-[160px] pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Energy and POLLUX Power are important system resources on the POLLUX network. Energy is an indicator of the computing workload required for TVM to perform a specific action on the POLLUX network. POLLUX Power can be used to vote for SRs.">
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='white'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
									/>
								</svg>
								</Tooltip>
								<p className='text-white font-medium whitespace-nowrap'>
									Energy & Pollux Power
								</p>
							</div>
							<div className='font-medium whitespace-nowrap text-lightestGray md:text-white'>
								<p className='hidden md:block text-right'>
									Energy:{" "}
									{message?.Availablenergy ? message?.Availablenergy : 0} /{" "}
									{message?.TotalEnergy ? message?.TotalEnergy : 0}
									<br />
									Pollux Power: Voted {message?.VotedVotes} /{" "}
									{message?.TotalVotes}
								</p>
								<p className='block md:hidden'>
									Energy {message?.Availablenergy ? message?.Availablenergy : 0}{" "}
									/ {message?.TotalEnergy ? message?.TotalEnergy : 0} <br />
									Pollux Power: Voted {message?.VotedVotes}/{" "}
									{message?.TotalVotes}
								</p>
							</div>
						</div>
					</div>

					{/* calling overview */}
					<div className='w-full 2xl:w-[40%] border-[1px] border-[#434343] rounded-2xl p-3 md:p-5 bg-lightestGreen mt-6 2xl:mt-0'>
						<div>
							<div className='flex flex-col md:flex-row justify-between'>
								<p className='text-xl font-semibold'>Calling Overview</p>
								<p className='text-white font-normal whitespace-nowrap'>
									Only data within 24hrs is counted
								</p>
							</div>
							<div className='flex flex-col md:flex-row justify-between w-full mt-6 space-x-0 md:space-x-6'>
								<div className='w-full md:w-[40%] border-[1px] border-[#434343] rounded-2xl p-5 bg-lightestGreen flex flex-col items-center py-6 md:py-12 space-y-2'>
									<p className='text-darkGreen text-2xl font-bold'>
										{formatNumberWithCommas(
											contractExtraDetails?.totalContractCalls,
											false
										)}
									</p>
									<p className='text-white text-opacity-50'>Total Calls</p>
								</div>
								<div className='w-full md:w-[60%] flex flex-col space-y-4 mt-2 md:mt-0'>
									<div className='flex flex-row items-center justify-between w-full'>
										<p className='text-darkGreen font-semibold'>
											Top 5 Methods
										</p>
										<p className='text-darkGreen font-semibold text-end'>
											Calls Proportion
										</p>
									</div>

									{contractExtraDetails?.top5Selectors?.length > 0 ? (
										contractExtraDetails.top5Selectors.map(
											(selector, index) => (
												<div
													key={index}
													className='flex flex-row items-center justify-between w-full'
												>
													<p className='text-white font-medium whitespace-nowrap text-sm'>
														{selector?.selector || "NA"}
													</p>
													<p className='text-white font-medium whitespace-nowrap text-end text-sm'>
														{selector?.proportion
															? formatNumberWithCommas(
																	selector.proportion,
																	true
															  )
															: "0.00"}
													</p>
												</div>
											)
										)
									) : (
										<p className='text-white text-xl font-medium text-center'>
											No Data Found!
										</p>
									)}
								</div>
							</div>
						</div>

						<div>
							<div className='flex flex-col md:flex-row justify-between w-full mt-8 md:mt-6 space-x-0 md:space-x-6'>
								<div className='w-full md:w-[40%] border-[1px] border-[#434343] rounded-2xl p-5 bg-lightestGreen flex flex-col items-center py-6 md:py-12 space-y-2'>
									<p className='text-darkGreen text-2xl font-bold'>
										{formatNumberWithCommas(
											contractExtraDetails?.allAddressesCall,
											false
										)}
									</p>
									<p className='text-white text-opacity-50'>Total Calls</p>
								</div>
								<div className='w-full md:w-[60%] flex flex-col space-y-4 mt-2 md:mt-0'>
									<div className='flex flex-row items-center justify-between w-full'>
										<p className='text-darkGreen font-semibold'>
											Top 5 Methods
										</p>
										<p className='text-darkGreen font-semibold text-end'>
											Calls Proportion
										</p>
									</div>

									{contractExtraDetails?.top5Addresses?.length > 0 ? (
										contractExtraDetails.top5Addresses.map((address, index) => (
											<div
												key={index}
												className='flex flex-row items-center justify-between w-full'
											>
												<Link to={`/address-account/${address?.address}`} className='text-white font-medium whitespace-nowrap text-sm hover:text-green-500'>
													{address?.address ? address?.address?.slice(0,8) + "..." + address?.address?.slice(-8) : "NA"}
												</Link>
												<p className='text-white font-medium whitespace-nowrap text-end text-sm'>
													{address?.proportion
														? formatNumberWithCommas(address.proportion, true)
														: "0.00"}
												</p>
											</div>
										))
									) : (
										<p className='text-white text-xl font-medium text-center'>
											No Data Found!
										</p>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
				</>
			}

			{/* Transaction, Contract, Transfer Table */}
			<div className='mt-6 mb-6'>
				<div className='flex flex-row items-center flex-wrap gap-x-4 gap-y-0 md:gap-x-4 md:flex-nowrap'>
					<button
						onClick={() => setActiveTab("Transactions")}
						className={`text-md font-semibold px-6 py-[9px] rounded-lg ${
							activeTab === "Transactions"
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-40 bg-[#0A2301]"
						}`}
					>
						Transactions
					</button>

					<div
						onClick={() => setActiveTab("Contract")}
						className={`cursor-pointer text-md font-semibold px-8 py-[9px] rounded-lg flex flex-row items-center space-x-4 ${
							activeTab === "Contract"
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-40 bg-[#0A2301]"
						}`}
					>
						Contract
						{message?.contractDetails?.isVerified && 
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="size-4 ml-2">
  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
</svg>
}

					</div>

					<button
						onClick={() => setActiveTab("Transfers")}
						className={`text-md font-semibold px-9 py-[9px] rounded-lg mt-4 md:mt-0 ${
							activeTab === "Transfers"
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-40 bg-[#0A2301]"
						}`}
					>
						Transfers
					</button>

					<button
					disabled={isLoadingTotalAssetsDetails}
						onClick={() => setActiveTab("Total Assests")}
						className={`text-md font-semibold px-9 py-[9px] rounded-lg mt-4 md:mt-0 ${
							activeTab === "Total Assests"
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-40 bg-[#0A2301]"
						}`}
					>
						Token Holding
					</button>
				</div>

				{/* Active Component */}
				<div className='mt-4 overflow-x-auto'>{renderActiveComponent()}</div>
			</div>
		</div>
	);
};

export default ContractAddressDetails;
