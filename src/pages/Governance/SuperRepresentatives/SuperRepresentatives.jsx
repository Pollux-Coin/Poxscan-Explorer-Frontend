import Search from "../../../components/Search";
import VoteImg from "../../../assets/Vote.svg";
import SuperRepresentaativesImg from "../../../assets/SuperRepresentative.svg";
import ProductivityImg from "../../../assets/Productivity.svg";
import BlocksProducedImg from "../../../assets/BlocksProduced.svg";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { useState } from "react";
import {
	srGovernanceDataApi,
	srPartnersGovernanceDataApi,
	srTransactionCountApi,
} from "../../../apis/apiFunctions";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import SuperRepresentativeTable from "./SuperRepresentativeTable";
import Timer from "./Timer";
import Pagination from "../../../components/Pagination";
import Skeleton1 from "../../../components/ShimmerEffect/Skeleton1";

const SuperRepresentatives = () => {
	const [selectedTab, setSelectedTab] = useState("Super Representatives");
	const [currentPage, setCurrentPage] = useState(1);

	const handleTabChange = (tab) => {
		setSelectedTab(tab);
		// Reset to default page number when switching tabs
		if (tab === "Super Representatives") setCurrentPage(1);
		if (tab === "SR Partners") setCurrentPage(1);
		if (tab === "SR Candidates") setCurrentPage(11);
	};

	const { data, isLoading } = useQuery({
		queryKey: ["srGovernanceData", currentPage, selectedTab],
		queryFn: async () => {
			if (selectedTab === "SR Partners" || selectedTab === "SR Candidates") {
				return srPartnersGovernanceDataApi({
					pageNos: currentPage - 1,
					pageSize: 10,
				});
			}
			// Handle other tabs or default fetch logic
			const [governanceData, transactionCountData] = await Promise.all([
				srGovernanceDataApi(),
				srTransactionCountApi(),
			]);

			return {
				...governanceData,
				message: {
					...governanceData?.message,
					transactionCount: transactionCountData?.message?.transactionCount,
				},
			};
		},
		placeholderData: keepPreviousData,
	});

	if (isLoading) return <Skeleton1/>;

	const { message } = data || {};

	const getMaxMinProducedAndProductivity = (witnesses) => {
		if (!Array.isArray(witnesses) || witnesses.length === 0) {
			return {
				maxProduced: null,
				minProduced: null,
				maxProductivity: null,
				minProductivity: null,
				maxProducedHostname: null,
				minProducedHostname: null,
				maxProductivityHostname: null,
				minProductivityHostname: null,
			};
		}

		const extractHostname = (url) => {
			try {
				const hostname = new URL(url).hostname;
				// Remove "www." if it exists and exclude TLD (e.g., .com, .net)
				return hostname
					.replace(/^www\./, "") // Remove "www."
					.split(".")[0]; // Take only the main domain name
			} catch {
				return null;
			}
		};

		const result = witnesses.reduce(
			(acc, witness) => {
				const { totalProduced, productivity, url } = witness;
				const hostname = extractHostname(url);

				if (totalProduced !== undefined && typeof totalProduced === "number") {
					if (totalProduced > acc.maxProduced.value) {
						acc.maxProduced = { value: totalProduced, productivity, hostname };
					}
					if (totalProduced < acc.minProduced.value) {
						acc.minProduced = { value: totalProduced, productivity, hostname };
					}
				}

				if (productivity !== undefined && typeof productivity === "number") {
					if (productivity > acc.maxProductivity.value) {
						acc.maxProductivity = { value: productivity, hostname };
					}
					if (productivity < acc.minProductivity.value) {
						acc.minProductivity = { value: productivity, hostname };
					}
				}

				return acc;
			},
			{
				maxProduced: { value: -Infinity, productivity: null, hostname: null },
				minProduced: { value: Infinity, productivity: null, hostname: null },
				maxProductivity: { value: -Infinity, hostname: null },
				minProductivity: { value: Infinity, hostname: null },
			}
		);

		return {
			maxProduced:
				result.maxProduced.value === -Infinity
					? null
					: result.maxProduced.value,
			maxProducedHostname: result.maxProduced.hostname,
			maxProductivity: result.maxProduced.productivity,
			maxProductivityHostname: result.maxProductivity.hostname,
			minProduced:
				result.minProduced.value === Infinity ? null : result.minProduced.value,
			minProducedHostname: result.minProduced.hostname,
			minProductivity: result.minProduced.productivity,
			minProductivityHostname: result.minProductivity.hostname,
		};
	};

	const {
		maxProduced,
		maxProducedHostname,
		maxProductivity,
		maxProductivityHostname,
		minProduced,
		minProducedHostname,
		minProductivity,
		minProductivityHostname,
	} = getMaxMinProducedAndProductivity(message?.witnesses);

	return (
		<div className="px-4">
			{/* Search */}
			<div className='w-full flex items-center justify-center'>
				<div className='w-full max-w-4xl'>
					<Search />
				</div>
			</div>

			{/* Blocks */}
			<div className='w-full grid grid-cols-1 lg:grid-cols-4 gap-6 mt-10 mb-6'>
				<div className='reusable-box px-6 py-4'>
					<p className='text-white text-opacity-50 font-medium text-sm pb-3'>
						Vote
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-4'>
							<img src={VoteImg} alt='vote-img' />
							<div>
								<p className='text-white text-opacity-50 text-sm pb-1'>
									Total (Real Time)
								</p>
								<p className='text-white font-medium'>
									{formatNumberWithCommas(message?.totalVotes, false)}
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-sm pb-1 text-right'>
								Next Round
							</p>
							<p className='text-white font-medium text-right'>
								<Timer nextMaintenanceTime={message?.nextMaintainanceTime} />
							</p>
						</div>
					</div>
				</div>

				<div className='reusable-box px-6 py-4'>
					<p className='text-white text-opacity-50 font-medium text-sm pb-3'>
						Super Representatives
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-4'>
							<img
								src={SuperRepresentaativesImg}
								alt='super-respresentative-img'
							/>
							<div>
								<p className='text-white text-opacity-50 text-sm pb-1'>Total</p>
								<p className='text-white font-medium'>
									{formatNumberWithCommas(message?.totalSr, false)}
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-sm pb-1 text-right'>
								Last 30D
							</p>
							<p className='text-white font-medium text-right'>
								{formatNumberWithCommas(
									message?.transactionCount ? message?.transactionCount : 0,
									false
								)}
							</p>
						</div>
					</div>
				</div>

				<div className='reusable-box px-6 py-4'>
					<p className='text-white text-opacity-50 font-medium text-sm pb-3'>
						Blocks Produced
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-4'>
							<img src={BlocksProducedImg} alt='active-accounts-img' />
							<div>
								<p className='text-white text-opacity-50 text-sm pb-1'>
									Max. {maxProducedHostname}
								</p>
								<p className='text-white font-medium'>
									{formatNumberWithCommas(maxProduced ? maxProduced : 0, false)}
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-sm pb-1 text-right'>
								Min. {minProducedHostname}
							</p>
							<p className='text-white font-medium text-right'>
								{formatNumberWithCommas(minProduced ? minProduced : 0, false)}
							</p>
						</div>
					</div>
				</div>

				<div className='reusable-box px-6 py-4'>
					<p className='text-white text-opacity-50 font-medium text-sm pb-3'>
						Productivity
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-4'>
							<img src={ProductivityImg} alt='active-accounts-img' />
							<div>
								<p className='text-white text-opacity-50 text-sm pb-1'>
									Highest {maxProductivityHostname}
								</p>
								<p className='text-white font-medium'>
									{formatNumberWithCommas(
										maxProductivity ? maxProductivity : 0,
										true
									)}
									%
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-sm pb-1 text-right'>
								Lowest {minProductivityHostname}
							</p>
							<p className='text-white font-medium text-right'>
								{formatNumberWithCommas(
									minProductivity ? minProductivity : 0,
									true
								)}
								%
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* ParaGraph */}
			<div
				className='rounded-3xl py-4 px-9 my-0'
				style={{
					background:
						"linear-gradient(90deg, #090909 -13.43%, #124202 65.03%, #080808 112.34%)",
				}}
			>
				<ul className='list-disc text-white text-opacity-50'>
					<li className='leading-loose'>
						On the POLLUX network, all POX holders can apply to be SR candidates
						and have the chance to become SRs or SR partners.
					</li>

					<li className='leading-loose'>
						Any POX holder can vote for SR candidates, among which the top 27
						most-voted candidates will become SRs, while the 28th to 127th will
						become SR partners.
					</li>

					<li>
						SRs are responsible for producing blocks and packing transactions,
						for which they receive voting rewards and block rewards; SR
						partners, on the other hand, only receive voting rewards without
						performing the aforementioned two tasks.
					</li>

					<li className='leading-loose'>
						All SR candidates, SR partners and SRs have the right to initiate
						proposals to modify parameters on the POLLUX network.
					</li>
				</ul>
			</div>

			{/* Transactions */}
			<div className='pb-6'>
				<div className=' py-6'>
					<div className='flex justify-between items-center gap-5'>
						<div className='flex flex-row justify-end w-full space-x-4'>
							{["Super Representatives", "SR Partners", "SR Candidates"].map(
								(tab) => (
									<button
										key={tab}
										onClick={() => handleTabChange(tab)}
										className={`text-sm font-semibold px-6 py-[9px] rounded-lg cursor-pointer hover:opacity-80 transition-opacity ${
											selectedTab === tab
												? "text-black bg-[#37DD00]"
												: "text-white text-opacity-30 bg-[#0A2301]"
										}`}
									>
										{tab}
									</button>
								)
							)}
						</div>
					</div>
				</div>
				<div>
					<div className='overflow-x-auto'>
						<SuperRepresentativeTable tableData={message?.witnesses}  selectedTab={selectedTab}
  currentPage={currentPage} />
						<div>
							{selectedTab === "SR Partners" && (
								<Pagination
									totalRecords={100}
									setPageNo={setCurrentPage}
									currentMintTrxPage={currentPage}
								/>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SuperRepresentatives;
