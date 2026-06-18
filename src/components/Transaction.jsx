/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import AnimatedCube from "../components/AnimatedCube";
import { useState } from "react";
import useSocket from "../hooks/useSocket";
import { getRelativeTime } from "../utils/RelativeTime";
import { formatNumberWithCommas } from "../utils/formatNumberWithCommas";
import { getResolvedNameTag } from "../utils/NameTag";

const SOCKET_BASE_URL = import.meta.env.VITE_API_POX_API_WEB_SOCKET;

const Transaction = ({ setWebSocketData }) => {
	const [transactionsArrayData, setTransactionsArrayData] = useState([]);

	const handleNewTransactions = (data) => {
		setWebSocketData({
			maxtps: data?.maxtps,
			totalsupply: data?.totalsupply,
			tps: data?.tps,
			blocksData: data?.blocks,
		});
		if (Array.isArray(data.transactions)) {
			setTransactionsArrayData(data);
		} else {
			console.warn("Received data is not an array of transactions:", data);
		}
	};

	// Initialize WebSocket using custom hook
	useSocket(SOCKET_BASE_URL, handleNewTransactions);

	return (
		<>
			{/* Table Section */}
			<div
				className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1300px] md:min-w-[1200px]'
				style={{
					background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
				}}
			>
				{/* Table Header */}
				<div className='grid grid-cols-9 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
					<p className='text-left'>Block</p>
					<p className='text-center'>Hash</p>
					<p className='text-center'>Time</p>
					<p className='text-center'>Type</p>
					<p className='text-center'>From</p>
					<p className='text-center'>To</p>
					<p className='text-center'>Token</p>
					<p className='text-center'>Amount/Action</p>
					<p className='text-right pr-4'>Result</p>
				</div>

				{/* Transactions Rows */}
				<div className='mt-4 space-y-3'>
					{transactionsArrayData?.transactions?.map((txn, index) => (
						<div
							key={index}
							className='grid grid-cols-9 gap-4 text-sm text-white bg-opacity-85 p-4 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all'
						>
							<div className='flex items-center gap-4 '>
								<AnimatedCube />
								<Link
									to={`/blockchain/block/blockdetails/${txn?.blockNumber}`}
									className='hover:text-green-500'
								>
									{formatNumberWithCommas(txn?.blockNumber, false)}
								</Link>
							</div>
							<Link
								to={`/transactiondetails/${txn?.transactionId}`}
								className='truncate text-center text-[#B3B3B3] cursor-pointer hover:text-green-500'
							>
								{`${txn?.transactionId?.slice(
									0,
									6
								)}...${txn?.transactionId?.slice(-6)}`}
							</Link>
							<p className='text-center text-white text-opacity-70'>
								{getRelativeTime(txn?.createdAt)}
							</p>
							<p className='text-center'>
									{txn?.assetName?.length > 0
										? `Transfer ${txn?.assetName} `
										: txn?.type === "Unknown"
										? txn?.method
										: txn?.type}
								</p>
							<Link
								to={
									txn?.method === "TriggerSmartContract"
										? `/address-account/${txn?.fromAddress}`
										: txn?.type === "VoteWitnessContract"
										? `/address-account/${txn?.owner_address}`
										: `/address-account/${txn?.fromAddress}`
								}
								className='truncate text-center hover:text-green-500'
							>
								{txn?.method === "TriggerSmartContract"
									? `${
											getResolvedNameTag(txn?.fromAddress)?.length > 30
												? txn?.fromAddress?.slice(0, 5) +
												  "..." +
												  txn?.fromAddress?.slice(-5)
												: getResolvedNameTag(txn?.fromAddress)
									  }`
									: txn?.type === "VoteWitnessContract"
									? `${
											getResolvedNameTag(txn?.owner_address)?.length > 30
												? txn?.owner_address?.slice(0, 5) +
												  "..." +
												  txn?.owner_address?.slice(-5)
												: getResolvedNameTag(txn?.owner_address)
									  }`
									: ["unFreeze", "Freeze"].includes(txn?.type)
									? txn?.owner_address === "Governance"
										? "Governance"
										: `${
												getResolvedNameTag(txn?.owner_address)?.length > 30
													? txn?.owner_address?.slice(0, 5) +
													  "..." +
													  txn?.owner_address?.slice(-5)
													: getResolvedNameTag(txn?.owner_address)
										  }`
									: `${
											getResolvedNameTag(txn?.fromAddress)?.length > 30
												? txn?.fromAddress?.slice(0, 5) +
												  "..." +
												  txn?.fromAddress?.slice(-5)
												: getResolvedNameTag(txn?.fromAddress)
									  }`}
							</Link>

							<Link
									to={
										txn?.functionSelector=='mint'?`/address-account/${txn?.toAddress}`:
										txn?.method === "CreateSmartContract"
											? `/address-account/${txn?.contractAddress}`
											: txn?.method === "TriggerSmartContract"
											? `/address-account/${
													txn?.receiverAddress || txn?.toAddress
											  }`
											: ["unFreeze", "Freeze"].includes(txn?.type) &&
											  txn?.toAddress !== "Governance"
											? `/address-account/${txn?.toAddress}`
											: txn?.type === "VoteWitnessContract"
											? `/address-account/${txn?.toVoteAddress}`
											: txn?.type === "Contract Interaction"
											? `/address-account/${txn?.receiverAddress}`
											: ""
									}
									className='truncate text-center hover:text-green-500'
								>
									{txn?.method === "CreateSmartContract"
										? `${
												getResolvedNameTag(txn?.contractAddress)?.length > 30
													? txn?.contractAddress.slice(0, 5) +
													  "..." +
													  txn?.contractAddress.slice(-5)
													: getResolvedNameTag(txn?.contractAddress)
										  }`
										: txn?.method === "TriggerSmartContract"
										? txn?.receiverAddress && txn?.functionSelector != "mint"
											? `${
													getResolvedNameTag(txn?.receiverAddress)?.length > 30
														? txn?.receiverAddress.slice(0, 5) +
														  "..." +
														  txn?.receiverAddress.slice(-5)
														: getResolvedNameTag(txn?.receiverAddress)
											  }`
											: `${
													getResolvedNameTag(txn?.toAddress)?.length > 30
														? txn?.toAddress.slice(0, 5) +
														  "..." +
														  txn?.toAddress.slice(-5)
														: getResolvedNameTag(txn?.toAddress)
											  }`
										: txn?.type === "VoteWitnessContract"
										? `${
												getResolvedNameTag(txn?.toVoteAddress)?.length > 30
													? txn?.toVoteAddress?.slice(0, 5) +
													  "..." +
													  txn?.toVoteAddress?.slice(-5)
													: getResolvedNameTag(txn?.toVoteAddress)
										  }`
										: ["unFreeze", "Freeze"].includes(txn?.type)
										? txn?.toAddress === "Governance"
											? "Governance"
											: `${
													getResolvedNameTag(txn?.toAddress)?.length > 30
														? txn?.toAddress?.slice(0, 5) +
														  "..." +
														  txn?.toAddress?.slice(-5)
														: getResolvedNameTag(txn?.toAddress)
											  }`
										: txn?.type === "Contract Interaction"
										? `${
												getResolvedNameTag(txn?.receiverAddress)?.length > 30
													? txn?.receiverAddress.slice(0, 5) +
													  "..." +
													  txn?.receiverAddress.slice(-5)
													: getResolvedNameTag(txn?.receiverAddress)
										  }`
										: `${
												getResolvedNameTag(txn?.toAddress)?.length > 30
													? txn?.toAddress?.slice(0, 5) +
													  "..." +
													  txn?.toAddress?.slice(-5)
													: getResolvedNameTag(txn?.toAddress)
										  }`}
								</Link>
															<p className='text-center uppercase'>
  {txn?.multipleDecodedData?.length > 1
    ? txn.multipleDecodedData
        .slice(0, 2)
        .map(item => item?.decodedDataResult?.name)
        .filter(Boolean)
        .join(" / ")
    : txn?.multipleDecodedData?.length === 1
    ? txn?.multipleDecodedData[0]?.decodedDataResult?.name
    : txn?.callValue > 0 && txn?.assetName
    ? `${txn.assetName} / POX`
    : txn?.assetName
    ? txn.assetName
    : ["unFreeze", "Freeze"].includes(txn?.type)
    ? "POX"
    : "NA"}
</p>
						<p className='text-center'>
									{txn?.assetAmount !== null
										? `${
												txn?.fromAddress === "Governance"
													? Number(
															txn?.assetAmount === "Not Found!"
																? "0.00"
																: parseInt(txn?.assetAmount/1e6).toFixed(6)
													  ).toFixed(6) || 0
													: txn?.voteCount
													? txn?.voteCount
													: txn?.assetName === "POX" ||
													  ["unFreeze", "Freeze"].includes(txn?.type)
													? typeof txn?.assetAmount !== "string"
														? Number(
																txn?.assetAmount / 1e6 ||
																	txn?.frozen_balance / 1e6 ||
																	0
														  ).toFixed(6)
														: Number(txn?.assetAmount / 1e6 || 0).toFixed(6)
													: Number(txn?.assetAmount || 0).toFixed(6)
													? Number(txn?.assetAmount || 0).toFixed(6)
													: txn?.method
										  }`
										: txn?.callValue === 0 &&
										  txn?.multipleDecodedData?.[0]?.decodedDataResult?.value
										? Number(
												txn?.multipleDecodedData?.[0]?.decodedDataResult?.value
										  ).toFixed(6)
										: txn?.logList?.[0]?.data
										? (
												parseInt(
													"0x" + txn?.logList?.[0]?.data?.replace(/^0x/, ""),
													16
												) / Math.pow(10, 18) || 1e6
										  )?.toFixed(6)
										: "0.000"}
									{txn?.assetAmount !== null && txn?.callValue > 0 && "/"}{" "}
									{txn?.callValue > 0
										? `${Number(txn?.callValue / 1e6).toFixed(6)} POX`
										: ""}
									{/* {(txn?.assetAmount===null && txn?.callValue===0 )&& "0.000"} */}
								</p>
							<p
								className={`font-semibold text-right ${
									txn?.result === "SUCCESS" ? "text-green-500" : "text-red-500"
								}`}
							>
								{txn?.result}
							</p>
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export default Transaction;
