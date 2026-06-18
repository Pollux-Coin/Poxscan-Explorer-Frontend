import { useQuery } from "@tanstack/react-query";
import { transactionBannerDataApi } from "../apis/apiFunctions";
import { Link } from "react-router-dom";

const Banner = () => {
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["bannerData"],
		queryFn: transactionBannerDataApi,
	});

	// Handle loading and error states
	if (isLoading) {
		return;
	}

	const bannerData = data?.data[0]?.banners[0] || {};
	
	return (
		<Link to={`${bannerData?.toLink}`}>
			<img src={bannerData?.bannerImg} alt='banner' className='h-full w-full object-cover rounded-xl' />
		</Link>
	);
};

export default Banner;
