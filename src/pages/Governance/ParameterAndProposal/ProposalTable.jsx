/* eslint-disable react/prop-types */
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { committeeProposalGovernanceDataApi } from "../../../apis/apiFunctions";
import { getRelativeTime } from "../../../utils/RelativeTime";

const ProposalTable = () => {
	const [showModal, setShowModal] = useState(false);
	const [selectedProposal, setSelectedProposal] = useState(null);

	const { data, isLoading } = useQuery({
		queryKey: ["committeeproposal"],
		queryFn: committeeProposalGovernanceDataApi,
	});

	const { message } = data || {};
	console.log("netwrok", message);

	const handleRowClick = (txn) => {
		setSelectedProposal(txn);
		setShowModal(true);
	};

	return (
		<>
			<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg min-w-[1200px]'>
				{showModal && (
					<div className='fixed inset-0 flex items-center justify-center bg-black backdrop-blur-sm bg-opacity-50 z-50'>
						<ShowCommitteeProposalModal
							setShowModal={setShowModal}
							proposalData={selectedProposal}
						/>
					</div>
				)}
				{/* Table Header */}
				<div className='grid grid-cols-7 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3'>
					<p className='text-left'>Number</p>
					<p className='text-center'>Content</p>
					<p className='text-center'>Proposer</p>
					<p className='text-center'>Created / Expire on (Local)</p>
					<p className='text-center'>Status</p>
					<p className='text-center'>Upvotes / Total Votes</p>
					<p className='text-center'>Operation</p>
				</div>

				{/* Votes Rows */}
				<div className='mt-4 space-y-2'>
					{message?.length > 0 ? (
						message.map((txn, idx) => (
							<div
								key={idx}
								className={`grid grid-cols-7 text-sm text-white bg-opacity-85 p-2 rounded-3xl hover:shadow-lg hover:bg-[#222222] transition-all border-b-[1px]
           ${
							idx === message?.length - 1
								? "border-none pb-0"
								: "border-[#37dd0027]"
						}`}
							>
								<div className='flex items-center gap-4 pl-4'>
									<p to='/blockchain/block/blockdetails'>#{txn?.proposal_id}</p>
								</div>

								<p className='text-left'>{txn?.parameters[0]?.description}</p>
								<Link
									to={`/address-account/${txn?.proposer_address}`}
									className='truncate text-center text-[#B3B3B3] cursor-pointer hover:text-green-500'
								>
									{`${txn?.proposer_address.slice(
										0,
										8
									)}...${txn?.proposer_address.slice(-8)}`}
								</Link>
								<p className='text-center text-white text-opacity-70'>
									{txn?.create_time
										? new Date(txn?.create_time).toLocaleString("en-US", {
												month: "numeric",
												day: "numeric",
												year: "numeric",
												hour: "numeric",
												minute: "numeric",
												second: "numeric",
												hour12: true,
										  })
										: "N/A"}{" "}
									/{" "}
									{txn?.expiration_time
										? new Date(txn?.expiration_time).toLocaleString("en-US", {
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

								<p
									className={`truncate text-center
          ${txn?.state === "APPROVED" ? "text-green-500" : "text-red-500"}`}
								>
									{txn.state}
								</p>
								<p className='truncate text-center'>
									{txn?.approvals?.length || 0}
								</p>
								<p
									className='text-center cursor-pointer'
									onClick={() => handleRowClick(txn)}
								>
									View Details Proposals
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
		</>
	);
};

export default ProposalTable;

const ShowCommitteeProposalModal = ({ setShowModal, proposalData }) => {
	return (
		<div className='border border-[#434343] rounded-3xl bg-[#151515] py-6 px-8 mx-auto max-w-4xl min-w-[1000px]'>
			{/* Header Section */}
			<div className='flex items-center justify-between mb-6'>
				<p className='font-semibold text-lg text-white'>Committee Proposals</p>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					fill='none'
					viewBox='0 0 24 24'
					strokeWidth={3}
					stroke='white'
					className='w-6 h-6 cursor-pointer'
					onClick={() => setShowModal((prev) => !prev)}
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						d='M6 18L18 6M6 6l12 12'
					/>
				</svg>
			</div>

			{/* Proposal Status */}
			<div className='flex items-center space-x-6 mb-6'>
				<p className='font-medium text-white'>#{proposalData?.proposal_id} Proposal</p>
				<p className='text-[#161915] bg-[#37DD00] px-4 py-1 font-semibold rounded-lg text-sm'>
					EXECUTED
				</p>
			</div>

			{/* Divider */}
			<div className='h-[1px] bg-[#434343] mb-6'></div>

			{/* Proposal Details */}
			<div className='space-y-4 text-white'>
				<DetailRow
					title='Proposal Content:'
					value={proposalData?.parameters[0]?.description}
				/>
				<DetailRow
					title='Proposal Address:'
					value={`${proposalData?.proposer_address.slice(
            0,
            8
          )}...${proposalData?.proposer_address.slice(-8)}`}
				/>
				<DetailRow title='Proposal Value:' value={proposalData?.parameters[0]?.value} />
				<DetailRow title='Expiration Time:' value={getRelativeTime(proposalData?.expiration_time)} />
				<DetailRow title='Create Time:' value={getRelativeTime(proposalData?.create_time)} />
				<DetailRow
					title='Approvals:'
					value={proposalData?.approvals}
				/>
				<DetailRow title='State:' value={proposalData?.state} />
				<DetailRow title='Upvotes:' value={proposalData?.approvals?.length || 0} />
			</div>
		</div>
	);
};

/** Helper Component for a Detail Row */
const DetailRow = ({ title, value, valueClass = "", containerClass = "" }) => {
	return (
		<div className={`flex items-center justify-between space-x-10 ${containerClass}`}>
			<p className="font-medium text-base text-white">{title}</p>
			{Array.isArray(value) ? (
				<p className={`font-medium text-justify text-base text-[#B3B3B3] ${valueClass}`}>
					{value.map((item, index) => (
						<Link  to={`/address-account/${item}`} key={index} className="hover:text-green-500">
							{item}
							{index < value.length - 1 && ", "}
						</Link>
					))}
				</p>
			) : (
				<p
					className={`font-medium text-right text-base text-[#B3B3B3] ${valueClass} ${
						value?.length > 30 ? "truncate" : ""
					}`}
					title={value} // Tooltip for long values
				>
					{value || "N/A"}
				</p>
			)}
		</div>
	);
};

