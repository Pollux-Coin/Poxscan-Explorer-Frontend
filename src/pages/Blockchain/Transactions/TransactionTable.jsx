import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { transactionTableDataApi } from "../../../apis/apiFunctions";
import { useEffect, useState } from "react";
import { getRelativeTime } from "../../../utils/RelativeTime";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AnimatedCube from "../../../components/AnimatedCube";
import Pagination from "../../../components/Pagination";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { getResolvedNameTag, nameTagFunc } from "../../../utils/NameTag";
import Skeleton3 from "../../../components/ShimmerEffect/Skeleton3";
import { polluxwebFullHostPrivateKeySolidityNode } from "../../../utils/Instances";
import {downloadExcel} from "../../../utils/downloadExcel";

const TransactionTable = ({ address, block }) => {
	const location = useLocation();
	const navigate = useNavigate();
	const isActiveRoute = location.pathname.startsWith("/address-account");
	const [isDownloading, setIsDownloading] = useState(false);

	const [currentPage, setCurrentPage] = useState(1);
	const payload = address
		? {
				limit: 10,
				page: currentPage - 1,
				address: address,
		  }
		: {
				block: block,
				limit: 10,
				page: currentPage - 1,
		  };

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["blocksNodeData", currentPage],
		queryFn: () => transactionTableDataApi(payload),
		placeholderData: keepPreviousData,
	});

	useEffect(() => {
		nameTagFunc();
	}, []);

	const getContractDecimals = async (contractAddress) => {
		try {
			if (!contractAddress) {
				throw new Error("Missing contract address or node instance.");
			}

			const contract = await polluxwebFullHostPrivateKeySolidityNode
				?.contract()
				?.at(contractAddress);
			const decimals = await contract?.decimals()?.call();

			console.log(`Decimals for ${contractAddress}:`, decimals);
			return decimals;
		} catch (error) {
			console.error(`Error fetching decimals for ${contractAddress}:`, error);
			return null;
		}
	};

	const handleCSVReport = async() => {
		try {
			setIsDownloading(true);
		if (isActiveRoute) {
			navigate(`/exportdata/${address}`);
		} else {
			const payload = address
		? {
				limit: 10000,
				page: currentPage - 1,
				address: address,
		  }
		: {
				block: block,
				limit: 10000,
				page: currentPage - 1,
		  };
			const csvData = await transactionTableDataApi(payload);
			const trxExcel = downloadExcel(csvData?.message?.transactions, address? address : block);
			console.log("csvData", csvData)
		}
	} catch (error) {
		console.error("Error downloading CSV:", error);
	} finally {
		setIsDownloading(false);
	  }
	};

	// Handle loading and error states
	if (isLoading)
		return (
			<div className='w-full'>
				<Skeleton3 />
			</div>
		);

	return (
		<div>
			<div
				className='bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full min-w-[1450px]'
				style={{
					background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
				}}
			>
				{/* Table Header */}
				<div className='grid grid-cols-10 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
					<p className='text-left'>Block</p>
					<p className='text-center'>Hash</p>
					<p className='text-center'>Time</p>
					<p className='text-center'>Type</p>
					<p className='text-center'>From</p>
					<p className='text-center'>To</p>
					<p className='text-center'>Token</p>
					<p className='text-center'>Method Invoked</p>
					<p className='text-center'>Amount/Action</p>
					<p className='text-center'>Result</p>
				</div>

				{/* Transactions Rows */}
				<div className='mt-4 space-y-3'>
					{data?.message?.transactions?.map((txn, index) => {
						return (
							<div
								key={index}
								className={`grid grid-cols-10 gap-4 text-sm text-white bg-opacity-85 p-4 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px]
								${
									index === data?.message?.transactions?.length - 1
										? "border-none pb-0"
										: "border-[#37dd0027]"
								}`}
							>
								<div className='flex items-center gap-4 hover:text-green-500'>
									<AnimatedCube />
									<Link
										to={`/blockchain/block/blockdetails/${txn?.blockNumber}`}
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
										txn?.contractType === "TransferContract"
											? `/address-account/${txn?.fromAddress}`
											: txn?.method === "TriggerSmartContract"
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
											: `/address-account/${txn?.toAddress}`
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
									{txn?.functionSelector ? txn?.functionSelector : "NA"}
								</p>
								<p className='text-center'>
									{(parseFloat(txn?.assetAmount) && txn?.assetName==="POX" && txn?.contractAddress==="PUSB8n3UFKuF9QLuA8y92YbmbmTjCLdSsm")? parseFloat(txn?.assetAmount):txn?.assetAmount !== null
										? `${
												txn?.fromAddress === "Governance"
													? Number(
															txn?.assetAmount === "Not Found!"
																? "0.00"
																: parseInt(txn?.assetAmount).toFixed(6)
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
													? `${Number(txn?.assetAmount || 0).toFixed(6)} ${txn?.assetName}`
													: txn?.method
										  }`
										: txn?.callValue === 0 &&
										  txn?.multipleDecodedData?.[0]?.decodedDataResult?.value
										? Number(
												txn?.multipleDecodedData?.[0]?.decodedDataResult?.value
										  ).toFixed(6)
										: txn?.logList?.[0]?.data
										? (
  (Number.isFinite(
    parseInt(txn?.logList?.[0]?.data?.replace(/^0x/, ""), 16) / 1e18
  )
    ? (parseInt(txn?.logList?.[0]?.data?.replace(/^0x/, ""), 16) / 1e18).toFixed(6)
    : (1e6).toFixed(6)) +
  " " +
  (txn?.multipleDecodedData?.[0]?.decodedDataResult?.name || "")
)

										: "0.000"}
									{txn?.assetAmount !== null && txn?.callValue > 0 && "/"}{" "}
									{txn?.callValue > 0
										? `${Number(txn?.callValue / 1e6).toFixed(6)} POX`
										: ""}
									{/* {(txn?.assetAmount===null && txn?.callValue===0 )&& "0.000"} */}
								</p>
								<p
									className={`font-semibold text-center ${
										txn?.result === "SUCCESS"
											? "text-green-500"
											: "text-red-500"
									}`}
								>
									{txn?.result}
								</p>
							</div>
						);
					})}
				</div>
			</div>

			<div className='flex items-center justify-end mt-4 min-w-[1450px]'>
				<button
					onClick={handleCSVReport}
					// disabled={!isActiveRoute}
					className='text-md font-semibold px-4 py-2 rounded-lg mt-4 md:mt-0 bg-[#37DD00] text-black'
				>
				{isDownloading ? 'Downloading...' : 'Download CSV'}
				</button>
			</div>
			<div>
				<Pagination
					totalRecords={data?.message?.totalPage || 0}
					setPageNo={setCurrentPage}
					currentMintTrxPage={currentPage}
				/>
			</div>
		</div>
	);
};

export default TransactionTable;
