import { useMemo, useState } from "react";
import Search from "./Search";
import { copyToClipboard } from "../utils/CopyFunction";
import { useQuery } from "@tanstack/react-query";
import { transactionTableDataApi } from "../apis/apiFunctions";
import { Link, useParams } from "react-router-dom";
import { formatNumberWithCommas } from "../utils/formatNumberWithCommas";
import { getRelativeTime } from "../utils/RelativeTime";
import Skeleton1 from "./ShimmerEffect/Skeleton1";
import Tooltip from "./ToolTip";
import { decodeContractLogs } from "../utils/decodeContractLogs";
import PoxLogo from "../assets/PoxLogo.svg";
import PsuedoImg from "../assets/PsuedoImg.svg";

const getTransferTokenIcon = (decoded) => {
	if (decoded?.logo) return decoded.logo;
	const name = decoded?.name;
	if (name && String(name).toUpperCase() === "POX") return PoxLogo;
	return PsuedoImg;
};

const TransactionDetails = () => {
	const { id } = useParams();

	const [showAllSRs, setShowAllSRs] = useState(false);
	const [showsResourcedConsumed, setShowsResourcedConsumed] = useState(false);
	const [changedOverViewEventComponent, setChangedOverViewEventComponent] =
		useState(true);

	const toggleShowAll = () => {
		setShowAllSRs((prev) => !prev);
	};

	const toggleShowAllResourceConsumed = () => {
		setShowsResourcedConsumed((prev) => !prev);
	};

	const togglechangedOverViewEventComponent = (isOverview) => {
		setChangedOverViewEventComponent(isOverview);
	};

	const { data, isLoading } = useQuery({
		queryKey: ["transactionHashData", id],
		queryFn: () =>
			transactionTableDataApi({
				hash: id,
			}),
	});
	const { message } = data || {};

	const logList = message?.transactions?.[0]?.logList;
	const decodedLogs = useMemo(
		() => decodeContractLogs(logList ?? []),
		[logList, id]
	);

	const renderLogValue = (value) => {
		if (value == null) return "—";
		if (typeof value === "boolean") return value ? "true" : "false";
		if (typeof value === "number" && !Number.isFinite(value)) return String(value);
		if (typeof value === "string" && value.startsWith("P") && value.length >= 26) {
			return (
				<Link
					to={`/address-account/${value}`}
					className="text-[#37DD00] hover:underline break-all"
				>
					{value}
				</Link>
			);
		}
		if (typeof value === "number") {
			return Number.isInteger(value)
				? formatNumberWithCommas(value)
				: value.toLocaleString(undefined, { maximumFractionDigits: 6 });
		}
		return String(value);
	};

	// Function to calculate the sum of values
	const getSumOfValues = (message) => {
		if (message?.transactions[0]?.multipleContracts) {
			const validDecodedData = message.transactions[0].multipleDecodedData
				.filter((item) => item.decodedDataResult !== null) // Filter out null values
				.map((item) => parseFloat(item.decodedDataResult.value)); // Extract the "value" as a number

			const sum = validDecodedData.reduce((acc, curr) => acc + curr, 0); // Sum the values
			return sum;
		}

		return 0; // Return 0 if no valid data
	};

	// Get the sum of values
	const sumOfValues = getSumOfValues(message);

	if (isLoading) return <Skeleton1 />;

	return (
		<div className="px-4">
			{/* Search Section */}
			<Search />

			{/* Transaction Details Heading */}
			<div className='py-6'>
				<p className='text-white text-lg md:text-2xl font-semnibold'>
					Transactions Details
				</p>
				<div className='flex flex-col space-y-4 space-x-0 lg:flex-row lg:items-center lg:space-x-6 lg:space-y-0 py-4'>
					<p className='text-white border-[1px] border-gray-500 border-opacity-50 px-3 py-1 rounded-xl whitespace-nowrap'>
						Account:{" "}
						<Link
							to={`/address-account/${
								message?.transactions[0]?.owner_address
									? message?.transactions[0]?.owner_address
									: message?.transactions[0]?.fromAddress
							}`}
							className='hidden xl:inline text-[#37DD00] font-semibold'
						>
							{message?.transactions[0]?.owner_address
								? message?.transactions[0]?.owner_address
								: message?.transactions[0]?.fromAddress}
						</Link>
						<Link
							to={`/address-account/${
								message?.transactions[0]?.owner_address
									? message?.transactions[0]?.owner_address
									: message?.transactions[0]?.fromAddress
							}`}
							className='inline xl:hidden text-[#37DD00] font-semibold'
						>
							{`${
								message?.transactions[0]?.owner_address
									? message?.transactions[0]?.owner_address
									: message?.transactions[0]?.fromAddress
							}`.slice(0, 8) +
								"..." +
								`${
									message?.transactions[0]?.owner_address
										? message?.transactions[0]?.owner_address
										: message?.transactions[0]?.fromAddress
								}`.slice(-8)}
						</Link>
					</p>

					<p className='text-white text-nowrap'>
						{message?.transactions[0]?.type
							? `${message?.transactions[0]?.type === "Unknown" ? message?.transactions[0]?.method : message?.transactions[0]?.type}: `
							: "Transferred: "}
						<span className='font-semibold bg-[#242d2248] px-3 py-2 rounded-lg border-[1px] border-[#434343]'>
							{message?.transactions[0]?.frozen_balance / 1e6 ||
								message?.transactions[0]?.voteCount ||
								formatNumberWithCommas(
									sumOfValues ||
										message?.transactions[0]?.assetName !=="POX" ? message?.transactions[0]?.assetAmount: message?.transactions[0]?.assetAmount /
											(message?.transactions[0]?.contractResult === null
												? 1e6
												: !message?.transactions[0]?.contractResult
												? 1e6
												: 1e6) || parseInt('0x' + (message?.transactions[0]?.logList[0]?.data || '').replace(/^0x/, ''), 16)/1e6,
									true
								)}{" "}
							{message?.transactions[0]?.assetName}
						</span>
					</p>
					<p className='text-nowrap text-white border-[1px] border-gray-500 border-opacity-50 px-3 py-1 rounded-xl'>
						To:{" "}
						{!message?.transactions[0]?.toVoteAddress && (
							<Link
								to={`/address-account/${
									message?.transactions[0]?.receiverAddress
										? message?.transactions[0]?.receiverAddress
										: message?.transactions[0]?.toAddress
										? message?.transactions[0]?.toAddress
										: message?.transactions[0]?.contractAddress
								}`}
								className='hidden lg:inline text-[#37DD00] font-semibold'
							>
								{message?.transactions[0]?.receiverAddress
									? message?.transactions[0]?.receiverAddress
									: message?.transactions[0]?.toAddress
									? message?.transactions[0]?.toAddress
									: message?.transactions[0]?.contractAddress}
							</Link>
						)}
						{message?.transactions[0]?.toVoteAddress && (
							<div
								className=' hidden lg:inline-block cursor-pointer relative'
								onClick={(event) => {
									const target = event.currentTarget.querySelector("ul");
									if (target) {
										target.style.display =
											target.style.display === "none" ? "flex" : "none";
									}
								}}
							>
                <div className="flex flex-row items-center space-x-4">
								<Link
									to={`/address-account/${
										message?.transactions[0]?.toVoteAddress.split(",")[0]
									}`} className="text-[#37DD00] font-medium"
								>
									{`${
										message?.transactions[0]?.toVoteAddress.split(",")[0]
									},`}
								</Link>
                <p className="text-[#37DD00] font-medium">{
										message?.transactions[0]?.toVoteAddress.split(",").length
									}</p>
                  </div>
								<ul
									style={{
										display: "none",
										position: "absolute",
										top: "100%",
										left: "0",
										background: "#151515",
										color: "white",
										padding: "10px",
										border: "1px solid #555",
										borderRadius: "12px",
										zIndex: 1000,
										width: "350px",
										flexWrap: "wrap",
										gap: "5px",
									}}
								>
									{message?.transactions[0]?.toVoteAddress
										.split(",")
										.map((address, index) => (
											<Link to={`/address-account/${address}`}
                      className="hover:text-green-500"
												key={index}
												style={{
													listStyle: "none",
													display: "inline-block",
													whiteSpace: "nowrap",
                          
												}}
											>
												{address}
											</Link>
										))}
								</ul>
							</div>
						)}
            <div>
						<span className='inline lg:hidden text-[#37DD00] font-semibold'>
							{message?.transactions[0]?.toVoteAddress && (
								<div
									className='cursor-pointer relative inline-block'
									onClick={(event) => {
										const target = event.currentTarget.querySelector("ul");
										if (target) {
											target.style.display =
												target.style.display === "none" ? "flex" : "none";
										}
									}}
								>
                  <div className="flex flex-row items-center space-x-2">
                    <Link to={`/address-account/${message?.transactions[0]?.toVoteAddress?.split(",")[0]}`}>{message?.transactions[0]?.toVoteAddress?.split(",")[0]},</Link>
									<p>{message?.transactions[0]?.toVoteAddress?.split(",").length}</p>
                  </div>
									<ul
										style={{
											fontSize: "14px",
											display: "none",
											position: "absolute",
											top: "100%",
											left: "0",
											background: "#151515",
											color: "white",
											padding: "10px",
											border: "1px solid #555",
											borderRadius: "12px",
											zIndex: 1000,
											width: "350px",
											flexWrap: "wrap",
											gap: "5px",
										}}
									>
										{message?.transactions[0]?.toVoteAddress
											?.split(",")
											.map((address, index) => (
												<Link to={`/address-account/${address}`}
                        className="hover:text-green-500"
													key={index}
													style={{
														listStyle: "none",
														display: "inline-block",
														whiteSpace: "nowrap",
													}}
												>
													{address}
												</Link>
											))}
									</ul>
								</div>
							)}

               {!message?.transactions[0]?.toVoteAddress &&
               <Link to={`/address-account/${message?.transactions[0]?.receiverAddress ||
                message?.transactions[0]?.toAddress ||
                message?.transactions[0]?.contractAddress}`}>
								{`${
									(
										message?.transactions[0]?.receiverAddress ||
										message?.transactions[0]?.toAddress ||
										message?.transactions[0]?.contractAddress
									)?.slice(0, 8) || ""
								}...${
									(
										message?.transactions[0]?.receiverAddress ||
										message?.transactions[0]?.toAddress ||
										message?.transactions[0]?.contractAddress
									)?.slice(-8) || ""
								}`}
                </Link>}
                
						</span>
            </div>
					</p>
				</div>

				<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg'>
					<div className='flex flex-row items-center space-x-0 md:space-x-80 pb-6'>
						<div className='flex flex-row items-center space-x-2'>
							<Tooltip text="Hash is a unique 64 characters identifier that is generated whenever a transaction is executed.">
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
							<p className='text-white font-medium'>Hash</p>
						</div>

						<div className='flex flex-row space-x-2'>
							<p className='hidden xl:inline text-white font-medium'>{id}</p>
							<p className='inline xl:hidden text-white font-medium'>
								{`${id}`.slice(0, 8) + "..." + `${id}`.slice(-8)}
							</p>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='none'
								viewBox='0 0 24 24'
								strokeWidth={1.5}
								stroke='white'
								className='size-6 cursor-pointer hover:stroke-green-500 hover:scale-110'
								onClick={() => copyToClipboard(id, "Transaction Hash copied!")}
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
								/>
							</svg>
						</div>
					</div>

					<div className='flex flex-col xl:flex-row xl:items-center space-x-0 xl:space-x-[250px] pb-6'>
						<div className='flex flex-row items-center space-x-2 pb-2 xl:pb-0'>
							<Tooltip text="Super representatives (SRs) that have confirmed this transaction. Only the first 19 SRs are displayed.">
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
							<p className='text-white font-medium'>Confirmed SRs</p>
						</div>

						<div className='flex flex-row items-center space-x-2'>
							<p className='text-white font-medium bg-[#242D22] rounded-xl py-1 px-2'>
								{message?.witness?.length}
							</p>
							<div className='relative flex flex-row items-center text-white space-x-4'>
								<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
									{message?.witness?.slice(0, 4).map((sr, index) => (
										<p
											key={index}
											className='text-white text-sm md:text-base font-medium bg-[#242D22] rounded-xl py-1 px-2 truncate'
										>
											{sr}
										</p>
									))}
								</div>
								{showAllSRs ? (
									<svg
										onClick={toggleShowAll}
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='white'
										className='size-5 cursor-pointer'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m4.5 15.75 7.5-7.5 7.5 7.5'
										/>
									</svg>
								) : (
									<svg
										onClick={toggleShowAll}
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='white'
										className='size-5 cursor-pointer'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m19.5 8.25-7.5 7.5-7.5-7.5'
										/>
									</svg>
								)}
								{showAllSRs && (
									<div className='absolute top-20 md:top-10 left-0 bg-white rounded-2xl grid grid-cols-2 md:grid-cols-4 p-2 w-full'>
										{message?.witness?.map((sr, index) => (
											<Link
												to={`/address-account/${message?.witnessAddress[index]}`}
												key={index}
												className='font-medium text-[#175A00] rounded-xl py-1 px-4 truncate z-10'
											>
												{sr}
											</Link>
										))}
									</div>
								)}
							</div>
						</div>
					</div>

					<div className='flex flex-row items-center space-x-24 md:space-x-80 pb-6'>
						<div className='flex flex-row items-center space-x-2'>
							<Tooltip text="The result of the transaction: FAIL or SUCCESS">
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
							<p className='text-white font-medium'>Result</p>
						</div>

						<p
							className={`${
								message?.transactions[0]?.result === "SUCCESS"
									? "text-[#175900] bg-[#37DD00]"
									: "text-red-500 bg-red-100"
							} text-sm font-semibold  px-2 py-1 rounded-lg`}
						>
							{message?.transactions[0]?.result}
						</p>
					</div>

					<div className='flex flex-row items-center space-x-[100px] md:space-x-[325px] pb-6'>
						<div className='flex flex-row items-center space-x-2'>
							<Tooltip text="The number of the block in which the transaction was recorded.">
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
							<p className='text-white font-medium'>Block</p>
						</div>

						<p className='text-white text-base font-medium bg-transparent border-[1px] border-[#434343] px-4 py-1 rounded-lg'>
							{formatNumberWithCommas(
								message?.transactions[0]?.blockNumber,
								false
							)}
						</p>
					</div>

					<div className='flex flex-col items-start md:flex-row md:items-center space-x-0 md:space-x-80 pb-6'>
						<div className='flex flex-row items-center space-x-2'>
							<Tooltip text= "The status of the transaction: CONFIRMED or UNCONFIRMED. Transactions confirmed by 19 or more SRs will be marked as 'CONFIRMED'. Otherwise, the transaction is 'UNCONFIRMED'.">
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
							<p className='text-white font-medium'>Status</p>
						</div>

						<div className='flex flex-row items-center space-x-6'>
							<p
								className={`${
									message?.confirmations >= 19
										? "text-[#175900] bg-[#37DD00]"
										: "text-red-500 bg-red-100"
								} text-sm font-semibold  px-2 py-1 rounded-lg`}
							>
								{message?.confirmations >= 19 ? "CONFIRMED" : "UNCONFIRMED"}
							</p>
							<p className='text-white font-medium'>
								Confirmed By{" "}
								{formatNumberWithCommas(message?.confirmations, false)} Blocks
							</p>
						</div>
					</div>

					<div className='flex flex-col items-start md:flex-row md:items-center space-x-0 md:space-x-[324px] pb-6'>
						<div className='flex flex-row items-center space-x-2'>
							<Tooltip text="The date and time at which the transaction is produced">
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
							<p className='text-white font-medium'>Time</p>
						</div>

						<div className='flex flex-row items-center space-x-4'>
							<p className='text-white text-sm font-medium px-2 py-1'>
								{getRelativeTime(
									message?.transactions[0]?.timeStamp
										? message?.transactions[0]?.timeStamp
										: message?.transactions[0]?.createdAt
								)}{" "}
								|{" "}
								{message?.transactions[0]
  ? new Date(
      message.transactions[0]?.timeStamp || message.transactions[0]?.createdAt
    ).toLocaleString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: true,
    })
  : "N/A"}

							</p>
						</div>
					</div>

					<div className='flex flex-col items-start lg:flex-row lg:items-center space-x-0 lg:space-x-[165px]'>
						<div className='flex flex-row items-center space-x-2 pb-2 lg:pb-0'>
							<Tooltip text="The Energy, Bandwidth and TRX consumed by this transaction">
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
							<p className='text-white font-medium'>Resources Consumed & Fee</p>
						</div>

						<div className='flex flex-row items-center space-x-2'>
							<div className='relative flex flex-row items-center text-white space-x-4'>
								<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
									<p className='flex items-center text-white text-base font-medium bg-transparent border-[1px] border-[#434343] px-4 py-1 rounded-lg'>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill='none'
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='#37DD00'
											className='size-6 mr-2'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z'
											/>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z'
											/>
										</svg>
										{formatNumberWithCommas(
											message?.resources?.pox_consumed / 1e6,
											true
										)}{" "}
										POX
									</p>
									<p className='text-white text-base font-medium bg-transparent border-[1px] border-[#434343] px-4 py-1 rounded-lg'>
										{formatNumberWithCommas(
											message?.resources?.Bandwidth_consumed_total,
											false
										)}{" "}
										Bandwidth
									</p>
									<p className='text-white text-base font-medium bg-transparent border-[1px] border-[#434343] px-4 py-1 rounded-lg'>
										{formatNumberWithCommas(
											message?.resources?.energy_usage,
											false
										)}{" "}
										Energy
									</p>
								</div>
								{showsResourcedConsumed ? (
									<svg
										onClick={toggleShowAllResourceConsumed}
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='white'
										className='size-5 cursor-pointer'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m4.5 15.75 7.5-7.5 7.5 7.5'
										/>
									</svg>
								) : (
									<svg
										onClick={toggleShowAllResourceConsumed}
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='white'
										className='size-5 cursor-pointer'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m19.5 8.25-7.5 7.5-7.5-7.5'
										/>
									</svg>
								)}
								{showsResourcedConsumed && (
									<div className='absolute top-20 md:top-10 left-0 bg-white rounded-2xl p-2 w-full max-w-2xl'>
										{Object.entries(message?.resources).map(
											([key, value], index) => {
												// Format the key to display it in the required format
												const formattedKey = key
													.split("_")
													.map(
														(word) =>
															word.charAt(0).toUpperCase() +
															word.slice(1).toLowerCase()
													)
													.join(" ");

												return (
													<div
														key={index}
														className='flex flex-col items-start space-y-2 md:space-y-0 md:flex-row md:items-center space-x-0 md:space-x-16 pb-2 justify-between'
													>
														<p className='text-[#175A00] text-sm p-0'>
															{formattedKey}
														</p>
														<p className='bg-black rounded-xl p-2 whitespace-nowrap text-xs'>
															{key=== "pox_consumed" || key === "totalfees" ? formatNumberWithCommas(
											value / 1e6,
											true
										) :value}{" "}
															{typeof value === "string" &&
															value.includes("POX")
																? "(POX BURNED FOR RESOURCES)"
																: ""}
														</p>
													</div>
												);
											}
										)}
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Overview and Event Logs */}
			<div className='mb-6'>
				<div className='flex flex-row items-center space-x-6 pb-2'>
					<button
						onClick={() => togglechangedOverViewEventComponent(true)}
						className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
							changedOverViewEventComponent
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-30 bg-[#0A2301]"
						}`}
					>
						Overview
					</button>
					<button
						onClick={() => togglechangedOverViewEventComponent(false)}
						className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
							!changedOverViewEventComponent
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-30 bg-[#0A2301]"
						}`}
					>
						Event Logs
					</button>
				</div>

				{/* Overview div or event logs div */}
				<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg'>
					{/* Overview Div */}
					{changedOverViewEventComponent ? (
						<div>
							<div className='flex flex-row items-center space-x-[120px] md:space-x-96 pb-6'>
								<div className='flex flex-row items-center space-x-2'>
								
									<p className='text-white font-medium'>Value</p>
								</div>

								<p className='text-white font-medium'>
									{(parseFloat(message?.transactions[0]?.assetAmount) && message?.transactions[0]?.assetName==="POX" &&message?.transactions[0]?.contractAddress==="PUSB8n3UFKuF9QLuA8y92YbmbmTjCLdSsm")? parseFloat(message?.transactions[0]?.assetAmount):message?.transactions?.[0]?.callValue ? (message?.transactions[0]?.callValue/1e6).toLocaleString() : message?.transactions[0]?.frozen_balance / 1e6 ||
										message?.transactions[0]?.voteCount ||
										formatNumberWithCommas(
											sumOfValues ||
												message?.transactions[0]?.assetAmount /
													(message?.transactions[0]?.contractResult === null
														? 1e6
														: !message?.transactions[0]?.contractResult
														? 1
														: 1e6) || parseInt('0x' + (message?.transactions[0]?.logList[0]?.data || '').replace(/^0x/, ''), 16)/1e6,
											true
										)}{" "}
								</p>
							</div>
							{message?.transactions[0]?.type === "Unknown" ||
								(message?.transactions[0]?.type === "Contract Interaction" && (
									<div className='flex flex-row items-center space-x-16 md:space-x-[300px] pb-6'>
										<div className='flex flex-row items-center space-x-2'>
											<p className='text-white font-medium'>
												Contract Address{" "}
											</p>
										</div>

										<Link
											to={`/address-account/${message?.transactions[0]?.contractAddress}`}
											className='flex flex-row items-center space-x-2 '
										>
											<p className='text-white font-medium text-left hover:text-green-500'>
												{message?.transactions[0]?.contractAddress
													? `${message?.transactions[0]?.contractAddress.slice(
															0,
															8
													  )}....${message?.transactions[0]?.contractAddress.slice(
															-8
													  )}`
													: "Contract Address Not Available"}
											</p>
											<svg
												xmlns='http://www.w3.org/2000/svg'
												fill='none'
												viewBox='0 0 24 24'
												strokeWidth={1.5}
												stroke='white'
												className='size-6 cursor-pointer'
												onClick={() =>
													copyToClipboard(
														message?.transactions[0]?.contractAddress,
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
										</Link>
									</div>
								))}

							{[
								"UpdateBrokerageContract",
								"ProposalApproveContract",
								"WithdrawBalanceContract",
								"PRC20",
								"VoteWitnessContract",
								"Freeze",
							].includes(message?.transactions[0]?.type) && (
								<div className='flex flex-row items-center space-x-16 md:space-x-[340px] pb-6'>
									<div className='flex flex-row items-center space-x-2'>
										<p className='text-white font-medium'>{message?.transactions[0]?.assetName ? message?.transactions[0]?.assetName : "POX"} Transfer</p>
									</div>

									<p className='text-white font-medium'>
										{formatNumberWithCommas(
											message?.transactions[0]?.assetAmount /
												(message?.transactions[0]?.type ? 1 : 1e6),
											true
										)}
									</p>
								</div>
							)}

							<div className='flex flex-row items-center space-x-16 md:space-x-80 pb-6'>
								<div className='flex flex-row items-center space-x-2'>
									<p className='text-white font-medium'>Method Calling</p>
								</div>

								<p className='text-white font-medium'>
									{message?.transactions[0]?.functionSelector ||
										message?.transactions[0]?.triggerName || message?.transactions[0]?.method ||
										"NA"}
								</p>
							</div>

							<div className='flex flex-col items-start xl:flex-row xl:items-center space-x-0 xl:space-x-[260px] pb-6'>
								<div className='flex flex-row items-center space-x-2 pb-2 xl:pb-0'>
									<p className='text-white font-medium text-nowrap'>
										Trigger Smart Contract
									</p>
								</div>

								<div className='flex flex-col space-y-2 md:space-y-0 md:flex-row items-start md:items-center space-x-0 md:space-x-4'>
									<div className='flex flex-row items-center space-x-2 border-[1px] border-[#434343] px-4 py-1 rounded-xl'>
										<p className='text-white'>From</p>
										<Link
											to={`/address-account/${
												message?.transactions[0]?.owner_address ||
												message?.transactions[0]?.fromAddress
											}`}
											className='inline text-[#37DD00] font-semibold'
										>
											{" "}
											{`${
												message?.transactions[0]?.owner_address ||
												message?.transactions[0]?.fromAddress
											}`.slice(0, 8) +
												"..." +
												`${
													message?.transactions[0]?.owner_address ||
													message?.transactions[0]?.fromAddress
												}`.slice(-8)}
										</Link>

										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill='none'
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='white'
											className='size-5 cursor-pointer'
											onClick={() =>
												copyToClipboard(
													message?.transactions[0]?.fromAddress,
													"Wallet Address copied!"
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

									<div className='flex flex-row items-center space-x-2 border-[1px] border-[#434343] px-4 py-1 rounded-xl'>
										<p className='text-white'>To</p>
										<div className='hidden md:inline text-[#37DD00] font-semibold'>
											{message?.transactions[0]?.toVoteAddress && (
												<div
													className='cursor-pointer relative inline-block'
													onClick={(event) => {
														const target =
															event.currentTarget.querySelector("ul");
														if (target) {
															target.style.display =
																target.style.display === "none"
																	? "flex"
																	: "none";
														}
													}}
												>
                          <div className="flex flex-row items-center space-x-6">
													<Link
														to={`/address-account/${
															message?.transactions[0]?.toVoteAddress.split(
																","
															)[0]
														}`}
													>
														{`${
															message?.transactions[0]?.toVoteAddress.split(
																","
															)[0].slice(0,8) + "..." + message?.transactions[0]?.toVoteAddress.split(",")[0].slice(-8)
														},`}
													</Link>
                          <p>
													{
														message?.transactions[0]?.toVoteAddress.split(",")
															.length
													}
                          </p>
                          </div>
													<ul
														style={{
															display: "none",
															position: "absolute",
															top: "100%",
															right: "0px",
															background: "#151515",
															color: "white",
															padding: "10px",
															border: "1px solid #555",
															borderRadius: "12px",
															zIndex: 1000,
															width: "350px",
															flexWrap: "wrap",
															gap: "5px",
														}}
													>
														{message?.transactions[0]?.toVoteAddress
															.split(",")
															.map((address, index) => (
																<Link to={`/address-account/${address}`}
                                className="hover:text-green-500"
																	key={index}
																	style={{
																		listStyle: "none",
																		display: "inline-block",
																		whiteSpace: "nowrap",
																	}}
																>
																	{address}
																</Link>
															))}
													</ul>
												</div>
											)}
                      </div>
                      {
                        !message?.transactions[0]?.toVoteAddress &&    <Link
                        to={`/address-account/${
                          message?.transactions[0]?.receiverAddress
                            ? message?.transactions[0]?.receiverAddress
                            : message?.transactions[0]?.toAddress
                            ? message?.transactions[0]?.toAddress
                            : message?.transactions[0]?.contractAddress
                        }`}
                        className='hidden md:inline text-[#37DD00] font-semibold'
                      >
                        {(message?.transactions[0]?.receiverAddress
                          ? message?.transactions[0]?.receiverAddress
                          : message?.transactions[0]?.toAddress
                          ? message?.transactions[0]?.toAddress
                          : message?.transactions[0]?.contractAddress
                        )?.slice(0, 8) +
                          "..." +
                          (message?.transactions[0]?.receiverAddress
                            ? message?.transactions[0]?.receiverAddress
                            : message?.transactions[0]?.toAddress
                            ? message?.transactions[0]?.toAddress
                            : message?.transactions[0]?.contractAddress
                          )?.slice(-8)}
                      </Link>
                      }
                    
										<p className='inline md:hidden text-[#37DD00] font-semibold'>
											{message?.transactions[0]?.toVoteAddress && (
												<div
													className='cursor-pointer relative inline-block'
													onClick={(event) => {
														const target =
															event.currentTarget.querySelector("ul");
														if (target) {
															target.style.display =
																target.style.display === "none"
																	? "flex"
																	: "none";
														}
													}}
												>
                          <Link to={`/address-account/${message?.transactions[0]?.toVoteAddress.split(",")[0]}`} className="hover:text-green-500">
                          {message?.transactions[0]?.toVoteAddress.split(",")[0].slice(0, 8) + "..." + message?.transactions[0]?.toVoteAddress.split(",")[0].slice(-8)},{"   "}
                          </Link>
													{
														message?.transactions[0]?.toVoteAddress.split(",")
															.length
													}
													<ul
														style={{
															display: "none",
															position: "absolute",
															top: "100%",
															right: "0",
															background: "#151515",
															color: "white",
															padding: "10px",
															border: "1px solid #555",
															borderRadius: "12px",
															zIndex: 1000,
															width: "350px",
															flexWrap: "wrap",
															gap: "5px",
														}}
													>
														{message?.transactions[0]?.toVoteAddress
															.split(",")
															.map((address, index) => (
																<Link to={`/address-account/${address}}`}
                                className="hover:text-green-500"
																	key={index}
																	style={{
																		listStyle: "none",
																		display: "inline-block",
																		whiteSpace: "nowrap",
																	}}
																>
																	{address}
																</Link>
															))}
													</ul>
												</div>
											)}
											{!message?.transactions[0]?.toVoteAddress &&
                      <Link to={`/address-account/${message?.transactions[0]?.receiverAddress
                        ? message?.transactions[0]?.receiverAddress
                        : message?.transactions[0]?.toAddress
                        ? message?.transactions[0]?.toAddress
                        : message?.transactions[0]?.contractAddress}`} className="hover:text-green-500">
                      {`${
												message?.transactions[0]?.receiverAddress
													? message?.transactions[0]?.receiverAddress
													: message?.transactions[0]?.toAddress
													? message?.transactions[0]?.toAddress
													: message?.transactions[0]?.contractAddress
											}`.slice(0, 8) +
												"..." +
												`${
													message?.transactions[0]?.receiverAddress
														? message?.transactions[0]?.receiverAddress
														: message?.transactions[0]?.toAddress
														? message?.transactions[0]?.toAddress
														: message?.transactions[0]?.contractAddress
												}`.slice(-8)}
                        </Link>}
                        
										</p>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill='none'
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='white'
											className='size-5 cursor-pointer'
											onClick={() =>
												copyToClipboard(
													message?.transactions[0]?.toAddress,
													"Wallet Address copied!"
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
							</div>

							<div className='flex flex-col md:flex-row items-start md:space-x-[350px] space-y-4 md:space-y-0'>
								<div className='flex flex-row items-center space-x-2'>
									<p className='text-white font-medium'>All Transfer</p>
								</div>

								<div className='text-white font-medium'>
									{message?.transactions[0]?.multipleDecodedData.some(
										(item) => item.decodedDataResult !== null
									) ? (
										message?.transactions[0]?.multipleDecodedData
											.filter((item) => item?.decodedDataResult !== null)
											.map((item, index) => (
												<div
													key={index}
													className='flex flex-col md:flex-row mb-4 items-start md:items-center space-x-0 md:space-x-4'
												>
													<img
														src={getTransferTokenIcon(item?.decodedDataResult)}
														alt={`${item?.decodedDataResult?.name || "Token"} icon`}
														className='w-8 h-8 rounded-full object-cover mb-2 md:mb-0'
														onError={(e) => {
															e.currentTarget.onerror = null;
															e.currentTarget.src = PsuedoImg;
														}}
													/>
													<div className='space-y-1 md:space-y-0'>
														<p className='text-sm md:text-base'>
															From: {item?.decodedDataResult?.from}
														</p>
														<p className='text-sm md:text-base'>
															To: {item?.decodedDataResult?.to}
														</p>
														<p className='text-sm md:text-base'>
															Value: {item?.decodedDataResult?.value}{" "}
															{item?.decodedDataResult?.name}
														</p>
													</div>
												</div>
											))
									) : (
										<p className='text-sm'>No Other Transfers</p>
									)}
								</div>
							</div>
						</div>
					) : !message?.transactions[0]?.contractResult ? (
						<div className='flex flex-col md:flex-row items-start md:space-x-[350px] space-y-4 md:space-y-0 p-4'>
							<div className='flex flex-row items-center space-x-2'>
								<p className='text-white font-medium text-lg md:text-xl'>
									All Logs
								</p>
							</div>

							<div className='text-white font-medium max-w-full'>
								{(logList?.length ?? 0) > 0 ? (
									decodedLogs.map((entry, index) => (
										<div
											key={index}
											className='mb-6 pb-6 border-b border-gray-600/40 last:border-0 last:pb-0'
										>
											{entry.unknownEvent ? (
												<>
													<p className='text-sm md:text-base font-semibold text-amber-300/90'>
														Unknown event
													</p>
													<p className='text-xs md:text-sm text-white/70 mt-1 break-all'>
														Topic0: {entry.topic0 ?? "—"}
													</p>
												</>
											) : (
												<>
													<p className='text-sm md:text-base font-semibold text-[#37DD00]'>
														{entry.event}
													</p>
													<p className='text-xs text-white/50 mt-0.5 break-all'>
														{entry.signature}
													</p>
													<div className='mt-3 space-y-2'>
														<p className='text-xs md:text-sm text-white/70'>
															Contract:{" "}
															{entry.contract?.startsWith?.("P") ? (
																<Link
																	to={`/address-account/${entry.contract}`}
																	className='text-[#37DD00] hover:underline break-all'
																>
																	{entry.contract}
																</Link>
															) : (
																<span className='break-all'>{entry.contract}</span>
															)}
														</p>
														{entry.values &&
															Object.entries(entry.values).map(([k, v]) => (
																<p
																	key={k}
																	className='text-sm md:text-base flex flex-col sm:flex-row sm:gap-2'
																>
																	<span className='text-white/60 shrink-0 min-w-[8rem] capitalize'>
																		{k
																			.replace(/([a-z])([A-Z])/g, "$1 $2")
																			.replace(/_/g, " ")}
																		:
																	</span>
																	<span className='break-all'>
																		{renderLogValue(v)}
																	</span>
																</p>
															))}
													</div>
												</>
											)}
											<details className='mt-3 text-xs md:text-sm text-white/60'>
												<summary className='cursor-pointer text-white/80 hover:text-white capitalize'>
													Raw log
												</summary>
												<div className='mt-2 space-y-1 pl-1 border-l border-white/20'>
													<p className='break-all'>
														<span className='text-white/50 capitalize'>
															address{" "}
														</span>
														{entry.raw?.address}
													</p>
													<p className='text-white/50 capitalize'>topics</p>
													<ul className='list-disc pl-5 break-all'>
														{(entry.raw?.topics || []).map((topic, ti) => (
															<li key={ti}>{topic}</li>
														))}
													</ul>
													<p className='break-all'>
														<span className='text-white/50 capitalize'>
															data{" "}
														</span>
														{entry.raw?.data}
													</p>
												</div>
											</details>
										</div>
									))
								) : (
									<p className='text-lg'>There are no logs available yet</p>
								)}
							</div>
						</div>
					) : (
						<>
							<p className='text-lg'>There are no logs available yet</p>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default TransactionDetails;
