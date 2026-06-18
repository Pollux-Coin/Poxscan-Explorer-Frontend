import { useParams } from "react-router-dom";
import ContractAddressDetails from "./contractAddressDetails";
import SrAddressDetails from "./SrAddressDetails";
import UserAddressDetails from "./userAddressDetails";
import Skeleton1 from "../ShimmerEffect/Skeleton1";
import { useUserAddressDetails } from "../../hooks/useUserAddressDetails";

const AddressType = () => {
	const { id } = useParams();

	const { data, isLoading } = useUserAddressDetails(id);

	if (isLoading) return <Skeleton1 />;

	const accountType = data?.message?.accountType==="Contract"
		? "Contract"
		: data?.message?.accountType==="SR"
		? "SR"
		: "NormalAddress";

	const renderComponent = () => {
		switch (accountType) {
			case "Contract":
				return <ContractAddressDetails />;
			case "SR":
				return <SrAddressDetails />;
			case "NormalAddress":
				return <UserAddressDetails />;
			default:
				return <p className='text-center text-red-500'>Unknown Address Type</p>;
		}
	};

	return <>{renderComponent()}</>;
};

export default AddressType;
