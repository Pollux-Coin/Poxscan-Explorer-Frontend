import { useState } from "react";
import StakeAssestImg from "../../../assets/StakeAssest.svg";
import StakeStakeImg from "../../../assets/StakeStake.svg";
import StakePermissionImg from "../../../assets/StakePermission.svg";
import MultiSigTransactionsImg from "../../../assets/MultiSigTransactions.svg";
import RecordATokenImg from "../../../assets/RecordAToken.svg";
import StakeSuperRepresentativeImg from "../../../assets/StakeSuperRepresentative.svg";
import Assests from "./Assests";
import Stake from "./Stake";
import Permission from "./Permission";
import MultiSigTransactions from "./MultiSigTransactions";
import RecordToken from "./RecordToken";
import SuperRepresentative from "./SuperRepresentative";

const menuItems = [
	{
		id: "Assests",
		label: "Assets",
		icon: StakeAssestImg,
		component: <Assests />,
	},
	{ id: "Stake", label: "Stake", icon: StakeStakeImg, component: <Stake /> },
	{
		id: "Permission",
		label: "Permission",
		icon: StakePermissionImg,
		component: <Permission />,
	},
	{
		id: "MultiSigTransactions",
		label: "Multisig Transactions",
		icon: MultiSigTransactionsImg,
		component: <MultiSigTransactions />,
	},
	{
		id: "RecordAToken",
		label: "Record a Token",
		icon: RecordATokenImg,
		component: <RecordToken />,
	},
	{
		id: "SuperRepresentative",
		label: "Super Representative",
		icon: StakeSuperRepresentativeImg,
		component: <SuperRepresentative />,
	},
];

const StakeLayout = () => {
	const [selectedOption, setSelectedOption] = useState("Assests");

	return (
		<div className='flex h-screen bg-[#12be3700] text-white'>
			{/* Sidebar */}
			<div className='w-[20%] bg-[#74ff7b18] p-6 rounded-tl-3xl rounded-bl-3xl shadow-lg flex flex-col items-start space-y-4'>
				<h2 className='text-2xl font-semibold mb-4'>Dashboard</h2>
				{menuItems.map(({ id, label, icon }) => (
					<div
						key={id}
						className={`flex items-center space-x-3 px-4 py-3 w-full rounded-lg cursor-pointer transition-all duration-300 ease-in-out ${
							selectedOption === id
								? "bg-gradient-to-r from-[#35e7098f] to-[#35e70959] text-black font-bold "
								: "hover:bg-gray-800/40 hover:scale-105"
						}`}
						onClick={() => setSelectedOption(id)}
					>
						<img src={icon} alt={label} className='w-6 h-6' />
						<p className='text-lg'>{label}</p>
					</div>
				))}
			</div>

			{/* Main Content */}
			<div className='flex-1 bg-[#74ff7b18] rounded-tr-xl rounded-br-xl shadow-lg p-6 mx-4'>
				{menuItems.find((item) => item.id === selectedOption)?.component}
			</div>
		</div>
	);
};

export default StakeLayout;
