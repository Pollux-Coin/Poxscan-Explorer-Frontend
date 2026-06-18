import Search from "../Search";
import PoxLogo from "../../assets/PoxLogo.svg";
import SearchByToken from "../SearchByToken";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQueries } from "@tanstack/react-query";
import {
	homePoxPriceApi,
	userHomeTokenDetailsDataApi,
} from "../../apis/apiFunctions";
import { useUserAddressDetails } from "../../hooks/useUserAddressDetails";
import { copyToClipboard } from "../../utils/CopyFunction";
import QRCodeGenerator from "../QRCodeGenerator";
import { formatNumberWithCommas } from "../../utils/formatNumberWithCommas";
import TransactionTable from "../../pages/Blockchain/Transactions/TransactionTable";
import PRC20TransferTable from "../../pages/Blockchain/Transfers/PRC20TransferTable";
import { polluxwebOnlyFullHost } from "../../utils/Instances";
import { toast } from "react-toastify";
import Skeleton1 from "../ShimmerEffect/Skeleton1";
import Tooltip from "../ToolTip";

const UserAddressDetails = () => {
  const navigate = useNavigate();
	const [transactionsToggleButton, setTransactionsToggleButton] =
		useState(true);
	const { id } = useParams();

	const toggleShowAll = () => {
		setTransactionsToggleButton((prev) => !prev);
	};

  useEffect(() => {
    const polluxWebObj = polluxwebOnlyFullHost?.isAddress(id);
    
    if (!polluxWebObj) {
      toast.error("User's wallet address is not valid");
      navigate("/");
    }
  
  }, [id, navigate]);

	const { data: userAddressData, isLoading: isLoadingUserData } =
		useUserAddressDetails(id);

	const apiEndpoints = [
		{ key: "poxPriceData", fn: () => homePoxPriceApi() },
		{ key: "tokenDetailsData", fn: () => userHomeTokenDetailsDataApi(id) },
	];

	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key, id],
			queryFn: endpoint.fn,
			staleTime: 0,
		})),
	});

	const isLoadingOtherData = results.some((result) => result.isLoading);

	if (isLoadingUserData || isLoadingOtherData) return <Skeleton1 />;

	const { message } = userAddressData || {};
	const poxPriceData = results[0]?.data?.message || {};
	const tokenDetailsData = results[1]?.data?.message || {};

	return (
		<div className='text-white px-4'>
			{/* Search */}
			<div className='py-6'>
				<Search />
			</div>

			{/* Account */}
			<div className='pb-2 md:pb-6'>
				<p className='pb-4 text-xl font-medium'>Account</p>

				<div className='flex flex-col items-start space-y-4 md:space-y-0 lg:flex-row lg:justify-between lg:items-center'>
					<div className='flex flex-row justify-center items-center space-x-4'>
						<div className='flex flex-row items-center space-x-4 border-[1px] border-[#434343] rounded-2xl py-2 px-2'>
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
								className='size-6 cursor-pointer'
								onClick={() => copyToClipboard(id, "Wallet address copied!")}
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

					<div className='flex flex-col space-y-4 md:space-y-0 md:flex-row md:items-center md:space-x-16'>
						<div>
							<p className='text-white pb-1 text-sm text-left md:text-end'>
								Recent Activity (UTC)
							</p>
							<p className='text-white font-medium text-sm text-end'>
								{message?.updatedAt}
							</p>
						</div>

						<div>
							<p className='text-white pb-1 text-sm text-left md:text-end'>
								Created on (UTC)
							</p>
							<p className='text-white font-medium text-sm text-end'>
								{" "}
								{message?.createdAt}
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Account Details */}
			<div className='grid grid-cols-1 2xl:grid-cols-[40%_60%] gap-4'>
				{/* First Column >>> Account Data */}
				<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg'>
					<p className='text-[#36DB00] font-bold text-4xl'>
						$
						{formatNumberWithCommas(
							((message?.balance + message?.staked) / 1e6) * poxPriceData,
							true
						)}
					</p>
					<p className='pt-2 pb-4 text-white font-medium text-xl'>
						{formatNumberWithCommas((message?.balance + message?.staked) / 1e6, true)} POX
					</p>

					<div className='flex flex-col'>
						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[154px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="POX staked by this account. By staking POX, you can obtain POX Power and Energy / Bandwidth.">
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
								<p className='text-white font-medium'>POX Staked / Balance / PoX Unstaked</p>
							</div>

							<div className='flex flex-row items-center space-x-4'>
								<p className='text-white text-sm font-medium px-4 py-2 text-right'>
									{formatNumberWithCommas(message?.staked / 1e6, true)} POX /{" "}
									{formatNumberWithCommas(message?.balance / 1e6, true)} POX /{" "}
									{formatNumberWithCommas(message?.unstaking/1e6, true)} POX
								</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[230px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The number of transactions related to this account, including transactions initiated or received by it.">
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
								<p className='text-white font-medium'>Transactions:</p>
							</div>

							<div className='flex flex-row items-center space-x-4'>
								<p className='text-white text-sm font-medium px-2 py-1'>
									{formatNumberWithCommas(message?.Transactions, false)}
								</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[242px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="The number of transfers related to this account, including transactions initiated or received by it.">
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
								<p className='text-white font-medium'>Transfers:</p>
							</div>

							<div className='flex flex-row items-center space-x-0 text-white text-sm font-medium'>
								<p className=''>
									{" "}
									{formatNumberWithCommas(message?.Transactions, false)} (
								</p>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={2.0}
									stroke='#37DD00'
									className='w-5 h-5'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3'
									/>
								</svg>
								<p>
									&nbsp; {formatNumberWithCommas(message?.Intxn, false)}&nbsp;
								</p>

								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={2.0}
									stroke='#E96258'
									className='w-5 h-5'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5'
									/>
								</svg>
								<p> {formatNumberWithCommas(message?.Outtxn, false)})</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[230px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="All transactions except for queries consume Bandwidth. Each account can get 600 free Bandwidth per day.">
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
								<p className='text-white font-medium'>Bandwidth:</p>
							</div>

							<div className='flex flex-row items-center space-x-4 text-right'>
								<p className='text-white text-sm font-medium px-2 py-1'>
									Consumed:{" "}
									{formatNumberWithCommas(message?.AvailableBandwidth, false)} /{" "}
									{formatNumberWithCommas(message?.TotalBandwidth, false)}
								</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[260px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Transactions of triggering and creating smart contracts consume Energy, which can be obtained by staking POX.">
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
								<p className='text-white font-medium'>Energy:</p>
							</div>

							<div className='flex flex-row items-center space-x-4 text-right'>
								<p className='text-white text-sm font-medium px-2 py-1'>
									Consumed:{" "}
									{formatNumberWithCommas(message?.Availablenergy, false)} /{" "}
									{formatNumberWithCommas(message?.TotalEnergy, false)}
								</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[275px] pb-[18px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="You can get POX Power by staking POX, and vote for SRs to win voting rewards.">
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
								<p className='text-white font-medium'>Votes:</p>
							</div>

							<div className='flex flex-row items-center space-x-4'>
								<p className='text-white text-sm font-medium px-2 py-1'>
									Voted: {formatNumberWithCommas(message?.VotedVotes, false)} /{" "}
									{formatNumberWithCommas(message?.TotalVotes, false)}
								</p>
							</div>
						</div>

						<div className='flex flex-col items-start md:flex-row md:items-center justify-between space-x-0 md:space-x-[130px]'>
							<div className='flex flex-row items-center space-x-2'>
								<Tooltip text="Rewards from voting need to be manually claimed">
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
									Claimable Voting Rewards:
								</p>
							</div>

							<div className='flex flex-row items-center space-x-4'>
								<p className='text-white text-sm font-medium px-2 py-1 whitespace-nowrap'>
									{formatNumberWithCommas(
										message?.ClaimableVotingRewards / 1e6,
										true
									)}{" "}
									POX
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Second Column >>> Current Ranking, Current Votes, Reward Distribution */}
				<div className='w-full'>
					{/* Wallet , Portfolio, Approval */}
					<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-2 md:px-6 py-12 my-3 shadow-lg'>
						<div className='inline-grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-6'>
							<button className='px-4 bg-white font-bold text-black rounded-md py-2 whitespace-nowrap'>
								Wallet (3)
							</button>
							<button className='text-white text-opacity-20 bg-[#3E423C] px-4 py-2 rounded-md font-bold'>
								Portfolio(0)
							</button>
							<button className='text-white text-opacity-20 bg-[#3E423C] px-4 py-2 rounded-md font-bold'>
								Approval(0)
							</button>
						</div>

						{/* Search */}
						<div className='py-3'>
							<SearchByToken />
						</div>
						{/* POX */}
						<Link to={`/tokens/pox`} className='flex flex-row items-center justify-between pb-5'>
							<div className='flex flex-row items-center space-x-2'>
								<img src={PoxLogo} alt='pox-logo' />
								<p className='text-white font-medium'>Pollux(POX)</p>
							</div>

							<div>
								<p className='text-white pb-[2px] text-sm text-right'>{formatNumberWithCommas(message?.balance/1e6, true)}</p>
								<p className='text-white text-sm text-right'>≈ ${formatNumberWithCommas(
							(message?.balance / 1e6) * poxPriceData,
							true
						)}</p>
							</div>
						</Link>

						{tokenDetailsData?.length > 0 ? (
					<div className="h-44 overflow-y-scroll container">
							{tokenDetailsData?.map((token, index) => (
										<div className='flex flex-row items-center justify-between pb-5' key={index}>
											<div className='flex flex-row items-center space-x-2'>
												<img
													src={token?.logo}
													alt={token?.name}
													className='w-7 h-7'
												/>
												<div>
													<Link to={`/tokendetails/${token?.contractAddress}`} className='text-white font-medium pb-[2px]'>
														{token?.name}
													</Link>
													<Link to={`/address-account/${token?.contractAddress}`} className='block md:hidden text-white font-normal'>
														{`${token?.contractAddress}`.slice(0, 6) +
															"..." +
															`${token?.contractAddress}`.slice(-6)}
													</Link>
													<Link to={`/address-account/${token?.contractAddress}`} className='hidden md:block text-white font-normal'>
														{token?.contractAddress}
													</Link>
												</div>
											</div>

											<div>
												<p className='text-white pb-[2px] text-sm text-right'>
												{formatNumberWithCommas(token?.balance, true)}
												</p>
												<p className='text-white text-sm text-right'>≈ ${formatNumberWithCommas(token?.balance* token?.price, true)}</p>
											</div>
										</div>
							))}
							</div>
						) : (
							<>
								<p className='font-bold text-white text-xl text-center'>
									No Data Found !
								</p>
							</>
						)}
					</div>
				</div>
			</div>

			{/* Buttons >> Transactions and Transfers */}
			<div className='my-4'>
				<div className='flex flex-row items-center space-x-6 pb-2'>
					<button
						onClick={() => toggleShowAll(true)}
						className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
							transactionsToggleButton
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-30 bg-[#0A2301]"
						}`}
					>
						Transactions
					</button>
					<button
						onClick={() => toggleShowAll(false)}
						className={`text-sm font-semibold px-6 py-[9px] rounded-lg ${
							!transactionsToggleButton
								? "text-black bg-[#37DD00]"
								: "text-white text-opacity-30 bg-[#0A2301]"
						}`}
					>
						Transfers
					</button>
				</div>
				<div className='pt-4'>
					{transactionsToggleButton ? (
						<div className='overflow-x-auto pb-6'>
							{" "}
							<TransactionTable address={id} />{" "}
						</div>
					) : (
						<div className='overflow-x-auto pb-6'>
							{" "}
							<PRC20TransferTable address={id} />
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default UserAddressDetails;
