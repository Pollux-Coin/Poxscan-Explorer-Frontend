import Search from "../../../components/Search";
import BlocksrewardImg from "../../../assets/BlocksrewardImg.svg";
import NumberOfBlocksImg from "../../../assets/NumberOfBlocksImg.svg";
import StatsOnBurnedPOXImg from "../../../assets/StatsOnBurnedPOXImg.svg";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import BlocksTransaction from "./BlocksTransaction";
import { BlocksBLOCKSPAGEDATAApi } from "../../../apis/apiFunctions";
import { useQueries } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { BlockCard } from "./BlocksCard";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";

const Blocks = () => {
	const poxPrice = useSelector((state) => state?.Home);
	const apiEndpoints = [{ key: "blocksData", fn: BlocksBLOCKSPAGEDATAApi }];
	// Fetch all APIs in parallel
	const results = useQueries({
		queries: apiEndpoints.map((endpoint) => ({
			queryKey: [endpoint.key],
			queryFn: endpoint.fn,
			staleTime: 0,
		})),
	});

	// Check loading and error states for all queries
	const isLoading = results.some((result) => result.isLoading);
	const isError = results.some((result) => result.isError);

	if (isLoading) return <Skeleton2/>;
	if (isError) return <p>Something went wrong while fetching data.</p>;

	// Destructure data from the query results
	const blocksData = results[0]?.data || {};

	const blockCards = [
		{
			title: "Number of Blocks",
			imgSrc: NumberOfBlocksImg,
			stats: {
				left: {
					label: "Latest",
					value: formatNumberWithCommas(blocksData?.totalBlocks, false),
				},
				right: {
					label: "Last 24hr",
					value: `+${formatNumberWithCommas(
						blocksData?.totalBlocks24H,
						false
					)}`,
				},
			},
		},
		{
			title: "Blocks Reward",
			imgSrc: BlocksrewardImg,
			stats: {
				left: {
					label: "Total",
					value: `${formatNumberWithCommas(
						blocksData?.totalBlockReward,
						true
					)} POX`,
					subValue: `$${formatNumberWithCommas(
						blocksData?.totalBlockReward * poxPrice?.poxPrice,
						true
					)}`,
				},
				right: {
					label: "Last 24hr",
					value: `${formatNumberWithCommas(
						blocksData?.totalBlockRewards24h,
						true
					)} POX`,
					subValue: `$${formatNumberWithCommas(
						blocksData?.totalBlockRewards24h * poxPrice?.poxPrice,
						true
					)}`,
				},
			},
		},
		{
			title: "Stats on Burned POX",
			imgSrc: StatsOnBurnedPOXImg,
			stats: {
				left: {
					label: "Total",
					value: `${formatNumberWithCommas(blocksData?.burnedPOX, true)} POX`,
					subValue: `$${formatNumberWithCommas(
						blocksData?.burnedPOX * poxPrice?.poxPrice,
						true
					)}`,
				},
				right: {
					label: "Last 24hr",
					value: `${formatNumberWithCommas(
						blocksData?.burnedPOX24H,
						true
					)} POX`,
					subValue: `$${formatNumberWithCommas(
						blocksData?.burnedPOX24H * poxPrice?.poxPrice,
						true
					)}`,
				},
			},
		},
	];

	return (
		<div className='mt-10 px-4'>
			{/* Search */}
			<div className='w-full flex items-center justify-center'>
				<div className='w-full max-w-4xl '>
					<Search />
				</div>
			</div>

			<div className='w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 mb-6'>
				{blockCards.map((card, index) => (
					<BlockCard
						key={index}
						title={card.title}
						imgSrc={card.imgSrc}
						stats={card.stats}
					/>
				))}
			</div>

			{/* Tranasctions */}
			<div className='overflow-x-auto pb-6'>
				{/* Header Section */}
				<div className='flex flex-row items-center justify-start space-x-5 px-0 md:px-6 md:justify-between md:space-x-0 py-4 min-w-[1200px]'>
				</div>
				<BlocksTransaction />
			</div>
		</div>
	);
};

export default Blocks;
