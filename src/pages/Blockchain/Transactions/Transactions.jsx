import Search from "../../../components/Search";
import TxnCountImg from "../../../assets/TxnCountImg.svg";
import TradingVolumeImg from "../../../assets/TradingVolumeImg.svg";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import { useQueries } from "@tanstack/react-query";
import { transactionStatsDataApi } from "../../../apis/apiFunctions";
import { useSelector } from "react-redux";
import TransactionTable from "./TransactionTable";
import Banner from "../../../components/Banner";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";

const Transactions = () => {
	const poxPrice = useSelector((state) => state?.Home);
	const apiEndpoints = [
		{ key: "transactionStatsData", fn: transactionStatsDataApi },
	];
	// Fetch all APIs in parallel
	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key],
			queryFn: endpoint.fn,
			staleTime: 0,
		})),
	});

	// Check loading and error states for all queries
	const isLoading = results[0]?.isLoading;
	const isError = results.some((result) => result.isError);

	
	if (isError) return <p>Something went wrong while fetching data.</p>;

	const transactionsStatsData = results[0]?.data?.message || {};

	return (
		<div className='mt-10 px-4'>
			{/* Search */}
			<div className='w-full flex items-center justify-center'>
				<div className='w-full max-w-4xl '>
					<Search />
				</div>
			</div>

			{/* Blocks */}
			{
				isLoading ? <Skeleton2/> : 
                <div className='w-full grid grid-cols-1 2xl:grid-cols-3 gap-6 mt-10 mb-6'>
				<div className='reusable-box px-3 md:px-6 py-4 '>
					<p className='text-white text-opacity-50 font-medium text-sm md:text-md pb-3'>
						Txn Count
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-2 md:space-x-4'>
							<img src={TxnCountImg} alt='number-of-blocks-img' />
							<div className=''>
								<p className='text-white text-opacity-50 text-xs md:text-sm pb-1'>
									Total
								</p>
								<p className='text-white font-medium text-xs md:text-sm'>
									{formatNumberWithCommas(
										transactionsStatsData?.Total_Transactions,
										false
									)}
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-xs md:text-sm pb-1'>
								Yesterday
							</p>
							<p className='text-white font-medium text-xs md:text-sm'>
								{"+" +
									formatNumberWithCommas(
										transactionsStatsData?.Yesterday_Transaction,
										false
									)}
							</p>
						</div>
					</div>
				</div>

				<div className='reusable-box px-3 md:px-6 py-4 '>
					<p className='text-white text-opacity-50 font-medium text-sm md:text-md pb-3'>
						Trading Volume
					</p>
					<div className='flex flex-row items-center justify-between'>
						<div className='flex flex-row items-center space-x-2 md:space-x-4'>
							<img src={TradingVolumeImg} alt='number-of-blocks-img' />
							<div className=''>
								<p className='text-white text-opacity-50 text-xs md:text-sm pb-1'>
									Total
								</p>
								<p className='text-white font-medium text-xs md:text-sm '>
									{formatNumberWithCommas(
										transactionsStatsData?.Total_Volume / 1e6,
										true
									)}{" "}
									POX
								</p>
								<p className='text-white font-medium text-opacity-70 text-xs md:text-sm'>
									= $
									{formatNumberWithCommas(
										(transactionsStatsData?.Total_Volume * poxPrice?.poxPrice)/1e6,
										true
									)}
								</p>
							</div>
						</div>
						<div>
							<p className='text-white text-opacity-50 text-xs md:text-sm pb-1 text-right'>
								Yesterday
							</p>
							<p className='text-white font-medium text-xs md:text-sm text-right'>
								{formatNumberWithCommas(
									transactionsStatsData?.Yesterday_Volume/1e6,
									true
								)}{" "}
								POX
							</p>
							<p className='text-white font-medium text-opacity-70 text-xs md:text-sm text-right'>
								= $
								{formatNumberWithCommas(
									(transactionsStatsData?.Yesterday_Volume * poxPrice?.poxPrice)/1e6,
									true
								)}
							</p>
						</div>
					</div>
				</div>

				<div className='h-32 w-full rounded-xl'>
					<Banner />
				</div>
			</div>
			}
			

			{/* Tranasctions */}
			<div className='overflow-x-auto pb-6'>
				{/* Header Section */}
				<div className='flex flex-row items-center justify-start space-x-5 px-0 md:justify-between md:space-x-0 py-4 min-w-[1200px]'>
				<TransactionTable />
				</div>
			</div>
		</div>
	);
};

export default Transactions;
