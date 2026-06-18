import Search from "../../components/Search";
import ContractsVerificationImg from "../../assets/ContractsVerification.svg";
import { useState } from "react";
import { toast } from "react-toastify";
import { polluxwebOnlyFullHost } from "../../utils/Instances";
import axios from "axios";
import Loader from "../../components/Loader";
import { useNavigate } from "react-router-dom";

const ContractsVerification = () => {
	const [file, setFile] = useState(null);
	const [contractAddress, setContractAddress] = useState("");
	const [compiler, setCompiler] = useState("");
	const [optimization, setOptimization] = useState("");
	const [contractName, setContractName] = useState("");
	const [license, setLicense] = useState("");
	const [runs, setRuns] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

	const compilerData = [
		{
			label: "0.8.23_Periander_v4.7.2",
			value: "pollux_v0.8.23+commit.5f1834b",
			version: "0.8.23",
		},
		{
			label: "0.8.18_Sartre_v4.7.1",
			value: "pollux_v0.8.18+commit.f18bedfe",
			version: "0.8.18",
		},
		{
			label: "0.8.11_Bacon_v4.3",
			value: "pollux_v0.8.11+commit.b01f328",
			version: "0.8.11",
		},
		{
			label: "0.8.7_Bacon_v4.3",
			value: "pollux_v0.8.7+commit.2128cde",
			version: "0.8.7",
		},
		{
			label: "0.8.6_Bacon_v4.3",
			value: "pollux_v0.8.6+commit.0e36fba",
			version: "0.8.6",
		},
		{
			label: "0.8.0_Plato_v4.2",
			value: "pollux_v0.8.0+commit.7c2e641",
			version: "0.8.0",
		},
		{
			label: "0.7.7_Bacon_v4.3",
			value: "pollux_v0.7.7+commit.0423f3a",
			version: "0.7.7",
		},
		{
			label: "0.7.6_Plato_v4.2",
			value: "pollux_v0.7.6+commit.d1802f2",
			version: "0.7.6",
		},
		{
			label: "0.7.0_Plato_v4.2",
			value: "pollux_v0.7.0+commit.d15088b",
			version: "0.7.0",
		},
		{
			label: "0.6.13_Bacon_v4.3",
			value: "pollux_v0.6.13+commit.b826719",
			version: "0.6.13",
		},
		{
			label: "0.6.12_Plato_v4.2",
			value: "pollux_v0.6.12+commit.5e80783",
			version: "0.6.12",
		},
		{
			label: "0.6.8_Plato_v4.2",
			value: "pollux_v0.6.8+commit.f8ac115",
			version: "0.6.8",
		},
		{
			label: "0.6.2_Plato_v4.2",
			value: "pollux_v0.6.2+commit.e3d402b",
			version: "0.6.2",
		},
		{
			label: "0.6.0_GreatVoyage_v4.1.2",
			value: "pollux_v0.6.0+commit.5d5a877",
			version: "0.6.0",
		},
		{
			label: "0.5.18_Bacon_v4.3",
			value: "pollux_v0.5.18+commit.6124c56",
			version: "0.5.18",
		},
		{
			label: "0.5.17_Plato_v4.2",
			value: "pollux_v0.5.17+commit.44338cd",
			version: "0.5.17",
		},
		{
			label: "0.5.15_GreatVoyage_v4.1",
			value: "pollux_v0.5.15+commit.ed412d1",
			version: "0.5.15",
		},
		{
			label: "0.5.14_GreatVoyage_v4.1",
			value: "pollux_v0.5.14+commit.5ce5daf",
			version: "0.5.14",
		},
		{
			label: "0.5.13_GreatVoyage_v4.1",
			value: "pollux_v0.5.13+commit.9a0da31",
			version: "0.5.13",
		},
		{
			label: "0.5.12_GreatVoyage_v4.0.1",
			value: "pollux_v0.5.12+commit.29ca5e6",
			version: "0.5.12",
		},
		{
			label: "0.5.10_Odyssey_v3.6.6",
			value: "pollux_v0.5.10+commit.a1d534e",
			version: "0.5.10",
		},
		{
			label: "0.5.9_Odyssey_v3.6.5",
			value: "pollux_v0.5.9+commit.ef2a04b",
			version: "0.5.9",
		},
		{
			label: "0.5.8_Odyssey_v3.6.0",
			value: "pollux_v0.5.8+commit.1f148fe",
			version: "0.5.8",
		},
		{
			label: "0.5.4_Odyssey_v3.6.0",
			value: "pollux_v0.5.4+commit.1d7181d",
			version: "0.5.4",
		},
		{
			label: "0.4.25_Odyssey_v3.2.3",
			value: "pollux_v0.4.25+commit.69a1e72",
			version: "0.4.25",
		},
		{
			label: "pollux-0.4.24",
			value: "pollux-0.4.24",
			version: "0.4.24",
		},
		{
			label: "polluxbox_soljson_v3",
			value: "polluxbox_soljson_v3",
			version: "polluxbox_soljson_v3",
		},
		{
			label: "polluxbox_soljson_v2",
			value: "polluxbox_soljson_v2",
			version: "polluxbox_soljson_v2",
		},
		{
			label: "polluxbox_soljson_v1",
			value: "polluxbox_soljson_v1",
			version: "polluxbox_soljson_v1",
		},
	];

	const licenseData = [
		"No License(None)",
		"The Unlicense(Unlicense)",
		"MIT license",
		"GNU General Public License v2.0(GNU GPLv2)",
		"GNU General Public License v3.0(GNU GPLv3)",
		"GNU Lesser General Public License v2.1(GNU LGPLv2.1)",
		"GNU Lesser General Public License v3.0(GNU LGPLv3)",
		"BSD 2-clause “Simplified” license(BSD-2-Clause)",
		"BSD 3-clause “New” Or “Revised” license(BSD-3-Clause)",
		"Mozilla Public License 2.0(MPL-2.0)",
		"Open Software License 3.0(OSL-3.0)",
		"Apache 2.0(Apache-2.0)",
		"GNU Affero General Public License (GNU AGPLv3)",
		"Business Source License (BSL 1.1)",
	];

	const handleFileChange = (e) => {
		const selectedFile = e.target.files[0];

		if (!selectedFile) return;

		// Check file extension
		const validExtensions = [".sol"];
		const fileExtension = selectedFile.name.split(".").pop();
		if (!validExtensions.includes(`.${fileExtension.toLowerCase()}`)) {
			toast.error("Invalid file type. Please upload a .sol file.");
			setFile(null);
			return;
		}

		// Check file size (max 1MB)
		const maxSize = 1 * 1024 * 1024; // 1MB in bytes
		if (selectedFile.size > maxSize) {
			toast.error("File size exceeds 1MB. Please upload a smaller file.");
			setFile(null);
			return;
		}

		// If file is valid, update state
		setFile(selectedFile);
		toast.success("File selected successfully.");
	};

	const handleFormSubmit = async (e) => {
		e.preventDefault();
		if (isLoading) {
			toast.warning("Please wait, submission in progress...");
			return;
		}

		try {
			if (!file) {
				toast.error("Please upload a valid .sol file.");
				return;
			}
	
			if (
				!contractAddress ||
				!compiler ||
				!optimization ||
				!contractName ||
				!license ||
				!runs
			) {
				toast.error("Please fill out all fields.");
				return;
			}
	
			// Check Entered contract Address is valid length or not
			if (contractAddress?.length !== 34) {
				toast.error(
					"Invalid contract address. Please enter a valid contract address."
				);
				return;
			}
	
			// Check if the contract address is valid according to the polluxweb
			const contractAddressIsvalidOrNot =
				polluxwebOnlyFullHost?.isAddress(contractAddress);
			if (!contractAddressIsvalidOrNot) {
				toast.error(
					"Invalid contract address. Please enter a valid contract address."
				);
				return;
			}

			setIsLoading(true);
	
			// Handle file submission here (e.g., uploading to server)
			console.log("Form submitted with the following data:");
			console.log({
				contractAddress,
				compiler,
				optimization,
				contractName,
				license,
				runs,
			});
			let formData = new FormData();
			formData.append("files", file);
			formData.append("contractAddress", contractAddress);
			formData.append("compiler", compiler);
			formData.append("optimization", optimization);
			formData.append("contractNameR", contractName);
			formData.append("license", license);
			formData.append("runs", runs);
			const res = await axios.post(
				`${import.meta.env.VITE_API_POX_API_BASE_URL_TWO}/dev/verify`,
				formData,
				{
					headers: {
						"Content-Type":
							"multipart/form-data; boundary=<calculated when request is sent>",
					},
				}
			);
			if (res.status >= 200 && res.status < 400) {
				toast.success("Contract verified successfully!");

				setFile(null);
				setCompiler("");
				setOptimization("");
				setContractName("");
				setLicense("");
				setRuns("");
				setContractAddress("");
				navigate(`/address-account/${contractAddress}`);
			}
		} catch (error) {
			console.error("Contract verification failed:", error);
			toast.error("Failed to verify contract. Please try again.");
		} finally {
			// Always reset loading state
			setIsLoading(false);
		}
	};

	return (
		<div className="px-4">
			{/* Search */}
			<div className='w-full flex items-center justify-center'>
				<div className='w-full max-w-4xl'>
					<Search />
				</div>
			</div>

			<div
				className='rounded-3xl py-8 px-9 my-6 flex flex-col items-start lg:flex-row lg:items-center lg:space-x-16'
				style={{
					background:
						"linear-gradient(90deg, #090909 -13.43%, #124202 65.03%, #080808 112.34%)",
				}}
			>
				<img
					src={ContractsVerificationImg}
					alt='broadcasttransaction-img'
					className='w-[30%] md:w-[10%] xl:w-[6%]'
				/>
				<div>
					<p className='text-white/80 font-medium pb-4 text-lg'>
						Contracts Verification
					</p>
					<ul className='list-disc'>
						<li className='text-white/80 pb-4'>
							Contract verification is the matching of the smart contract code
							you write with the smart contract code posted on the blockchain
							network to check the authenticity and transparency of the smart
							contract.You can validate your smart contract on Polluxcoin by
							uploading the smart contract file.
						</li>

						<li className='text-white/80 pb-4'>
							Contract verification is the matching of the smart contract code
							you write with the smart contract code posted on the blockchain
							network to check the authenticity and transparency of the smart
							contract.You can validate your smart contract on Polluxcoin by
							uploading the smart contract file.
						</li>

						<li className='text-white/80'>
							Contract verification is the matching of the smart contract code
							you write with the smart contract code posted on the blockchain
							network to check the authenticity and transparency of the smart
							contract.You can validate your smart contract on Polluxcoin by
							uploading the smart contract file.
						</li>
					</ul>
				</div>
			</div>

			<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-4 mb-8'>
				<p className='text-white/80 font-bold text-lg px-6'>
					Contracts Verification
				</p>

				<div className='flex flex-row items-start justify-between text-white/80 space-x-8 bg-[#151515] p-6 rounded-lg shadow-md'>
					{/* Left Column */}
					<div className='flex flex-col space-y-8 grow'>
						<div>
							<p className='mb-2 text-base font-medium'>Contract Address</p>
							<input
								type='text'
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								placeholder='Enter contract address'
								value={contractAddress}
								onChange={(e) => setContractAddress(e.target.value)}
							/>
						</div>
						<div>
							<p className='mb-2 text-base font-medium'>Compiler</p>
							<select
							onFocus={(e) => (e.target.size = 20)}
							onBlur={(e) => (e.target.size = 0)}
							onChange={(e) => {
							  e.target.size = 1;
							  e.target.blur();
							  setCompiler(e.target.value);
							}}
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 
								focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								value={compiler}
							>
								<option value='' disabled>Select Compiler Version</option>
								{compilerData.map((compiler) => (
									<option key={compiler.value} value={compiler.value}>
										{compiler.value} {compiler.label}
									</option>
								))}
							</select>
						</div>
						<div>
							<p className='mb-2 text-base font-medium'>Optimization</p>
							<select
								onFocus={(e) => (e.target.size = 3)}
								onBlur={(e) => (e.target.size = 0)}
								onChange={(e) => {
								  e.target.size = 1;
								  e.target.blur();
								  setOptimization(e.target.value)
								}}
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 
								focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								value={optimization}
							>
								<option value='' disabled>Select Optimization</option>
								<option value='Yes'>Yes</option>
								<option value='No'>No</option>
							</select>
						</div>
					</div>

					{/* Right Column */}
					<div className='flex flex-col space-y-8 grow'>
						<div>
							<p className='mb-2 text-base font-medium'>Contract Name</p>
							<input
								type='text'
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								placeholder='Enter contract name'
								value={contractName}
								onChange={(e) => setContractName(e.target.value)}
							/>
						</div>
						<div>
							<p className='mb-2 text-base font-medium'>License</p>
							<select
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								value={license}
								onFocus={(e) => (e.target.size = 10)}
							onBlur={(e) => (e.target.size = 0)}
							onChange={(e) => {
							  e.target.size = 1;
							  e.target.blur();
							  setLicense(e.target.value)
							}}
							>
								<option value='' disabled>Select License</option>
								{licenseData.map((licenseName) => (
									<option key={licenseName} value={licenseName}>
										{licenseName}
									</option>
								))}
							</select>
						</div>
						<div>
							<p className='mb-2 text-base font-medium'>Runs</p>
							<select
								className='w-full px-4 py-2 border border-[#434343] bg-transparent rounded-lg text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:border-none focus:ring-[#36881C]'
								value={runs}
								onFocus={(e) => (optimization === 'Yes' ? e.target.size = 3 : e.target.size = 0)}
							   onBlur={(e) => (e.target.size = 0)}
							  onChange={(e) => {
							  e.target.size = 1;
							  e.target.blur();
							  setRuns(e.target.value)
							}}
							>
								<option value='' disabled>Select Runs</option>
								{
							   optimization === 'Yes' &&
								<>
								<option value='0'>0</option>
								<option value='200'>200</option>
								</>
								}
								
							</select>
						</div>
					</div>
				</div>
				<div className='flex flex-row items-center justify-center py-2'>
					<div className='flex flex-row items-center space-x-8'>
						<div
							className='flex flex-row items-center justify-center space-x-2 w-52
                space-y-2 px-4 py-2 border-2 border-dashed border-gray-500 rounded-lg cursor-pointer hover:bg-gray-700/50 hover:border-gray-400 transition-all'
							onClick={() => document.getElementById("fileInput").click()}
						>
							{/* Icon */}
							<svg
								xmlns='http://www.w3.org/2000/svg'
								fill='none'
								viewBox='0 0 24 24'
								strokeWidth={2.5}
								stroke='currentColor'
								className='w-6 h-6 text-gray-300 group-hover:text-white transition-colors'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									d='M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5'
								/>
							</svg>

							{/* Text */}
							<p className='text-base text-nowrap font-medium text-gray-300 group-hover:text-white transition-colors'>
								Choose .sol File
							</p>

							{/* Hidden Input */}
							<input
								type='file'
								id='fileInput'
								className='hidden'
								onChange={handleFileChange}
							/>
						</div>
						{isLoading ? (
							<div
								className={`rounded-xl bg-[#37dd009f] py-3 px-6 font-semibold hover:scale-105 transition-all delay-100 ease-in-out 
    }`}
							>
								<Loader />
							</div>
						) : (
							<button
								disabled={isLoading}
								onClick={handleFormSubmit}
								className={`rounded-xl bg-[#37DD00] py-3 px-6 font-semibold hover:scale-105 transition-all delay-100 ease-in-out cursor-pointer`}
							>
								Deploy and Publish
							</button>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ContractsVerification;
