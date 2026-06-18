/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Loader from "../../../components/Loader";
import { polluxwebFullHostPrivateKeySolidityNode } from "../../../utils/Instances";

const ReadContract = ({ data }) => {
	const [isOpen, setIsOpen] = useState(null);
	const [inputValues, setInputValues] = useState({});
	const [loadingId, setLoadingId] = useState(null);
	const [contractMethods, setContractMethods] = useState([]);
	const [results, setResults] = useState({});

	useEffect(() => {
		if (data?.abi) {
			const parsedAbi = JSON.parse(data.abi);
			const methods = parsedAbi
				.filter(
					(item) => item.type === "function" && item.stateMutability === "view"
				)
				.map((item, index) => ({
					id: index + 1,
					title: item.name,
					viewTitle: item.inputs.length > 0 ? "Send" : "View",
					placeholder:
						item.inputs.length > 0
							? item.inputs
									.map((input) => `${input.name || "input"} (${input.type})`)
									.join(", ")
							: "Enter",
					inputs: item.inputs,
				}));
			setContractMethods(methods);
		}
	}, [data]);

	const handleToggle = (id) => {
		setIsOpen(isOpen === id ? null : id);
	};

	const handleCopy = (text) => {
		navigator.clipboard.writeText(text);
		toast.success("Copied!");
	};

	const handleViewClick = async (id) => {
		try {
			setLoadingId(id);
			const methodName = contractMethods.find((item) => item.id === id)?.title;

			if (!methodName) {
				throw new Error("Method title not found");
			}

			const contractInstance = await polluxwebFullHostPrivateKeySolidityNode
				.contract()
				.at(data?.contractAddress);

			const calledContractFunction = await contractInstance[
				methodName
			]().call();

			// Update results for specific method only
			setResults((prev) => ({
				...prev,
				[id]: {
					value: Number(calledContractFunction?._hex) || calledContractFunction,
					timestamp: new Date().getTime(), // Add timestamp to force re-render
				},
			}));

			toast.success(`Data viewed for ${methodName}`);
			setLoadingId(null);
		} catch (error) {
			setLoadingId(null);
			console.error("Error in handleViewClick:", error);
			toast.error("Failed to view data");
		}
	};

	const handleSendClick = async (id) => {
		const methodName = contractMethods.find((item) => item.id === id)?.title;

		try {
			const method = contractMethods.find((method) => method.id === id);
			const methodInputs = method?.inputs;
			const inputValuesForMethod = inputValues[id] || {};

			if (!methodInputs || Object.keys(inputValuesForMethod).length === 0) {
				toast.error("Please provide valid input!");
				return;
			}

			for (const input of methodInputs) {
				const inputValue = inputValuesForMethod[input.name || input.type];
				if (!inputValue) {
					toast.error(`Please provide a value for ${input.name}`);
					return;
				}

				if (input.type === "address") {
					const isValidAddress =
						await polluxwebFullHostPrivateKeySolidityNode.isAddress(inputValue);
					if (!isValidAddress) {
						toast.error(`Invalid address for ${input.name}`);
						return;
					}
				}
			}

			const contractInstance = await polluxwebFullHostPrivateKeySolidityNode
				.contract()
				.at(data?.contractAddress);

			const calledContractFunction = await contractInstance[methodName](
				...Object.values(inputValuesForMethod)
			).call();

			// Update results for specific method only
			setResults((prev) => ({
				...prev,
				[id]: {
					value: calledContractFunction,
					timestamp: new Date().getTime(),
				},
			}));

			toast.success(`Data retrieved successfully!`);
		} catch (error) {
			console.error(`Error sending for method ID ${id}:`, error);
			toast.error("Failed to send data");
		}
	};

	const handleInputChange = (methodId, inputName, value) => {
		setInputValues((prev) => ({
			...prev,
			[methodId]: {
				...prev[methodId],
				[inputName]: value,
			},
		}));
	};

	const handleExpandAll = () => {
		setIsOpen("all");
	};

	const handleReset = () => {
		setIsOpen(null);
		setInputValues({});
		setResults({});
	};

	return (
		<div className='space-y-4'>
			<div className='flex flex-row justify-end space-x-2'>
				<p className='font-medium cursor-pointer' onClick={handleExpandAll}>
					[Expand]
				</p>
				<p className='font-medium cursor-pointer' onClick={handleReset}>
					[Reset]
				</p>
			</div>

			{contractMethods.map((method) => {
				const isExpanded = isOpen === "all" || isOpen === method.id;
				const methodResult = results[method.id];
				console.log("inputs", method.inputs)

				return (
					<div
						key={method.id}
						className='border-mid-light-gray rounded-[23px] bg-green-gradient'
					>
						<div className='flex flex-row justify-between p-4 bg-text-bg-gray border-b-2 border-[#676767] border-opacity-20'>
							<p className='text-md text-white font-medium'>
								{method.id}. {method.title}
							</p>
							<button onClick={() => handleToggle(method.id)}>
								{isExpanded ? (
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='size-6'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m19.5 8.25-7.5 7.5-7.5-7.5'
										/>
									</svg>
								) : (
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='size-6'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m4.5 15.75 7.5-7.5 7.5 7.5'
										/>
									</svg>
								)}
							</button>
						</div>

						{isExpanded && (
							<div className='p-4'>
								<div className='flex flex-col space-y-4'>
									{method.viewTitle === "View" ? (
										<div className='flex items-center space-x-4'>
											<button
												className='border border-white/30 rounded-md px-4 py-1 bg-white/50 text-white font-medium w-[90px]'
												onClick={() => handleViewClick(method.id)}
												disabled={loadingId === method.id}
											>
												{loadingId === method.id ? (
													<div className='flex items-center justify-center'>
														<Loader />
													</div>
												) : (
													"View"
												)}
											</button>
											{methodResult && (
												<div className='text-white'>
													{typeof methodResult.value === "object" &&
													methodResult.value?._hex
														? parseInt(methodResult.value._hex, 16)
														: methodResult.value}
												</div>
											)}
										</div>
									) : (
										<div className='space-y-4'>
											{method.inputs.map((input, idx) => (
												<div key={`${method.id}-${input.name || idx}`}>
													<input
														type='text'
														className='border border-[#434343] rounded-xl py-2 px-4 w-1/2 bg-[#D9D9D9] bg-opacity-15 placeholder:text-white text-white'
														placeholder={input.name || input?.type}
														value={inputValues[method.id]?.[input.name || input.type] || ""}
														onChange={(e) =>
															handleInputChange(
																method.id,
																input.name || input.type,
																e.target.value,
																
															)
														}
													/>
												</div>
											))}
											<div className='flex items-start space-x-4'>
												<button
													className='border border-light-gray rounded-md px-4 py-1 bg-white text-black font-medium w-[70px]'
													onClick={() => handleSendClick(method.id)}
												>
													Send
												</button>
												{methodResult && (
													<div className='text-white'>
														{Array.isArray(methodResult.value)
															? methodResult.value.map((item, index) => (
																	<p key={index}>
																		<strong>{index}:</strong>{" "}
																		{typeof item === "object" && item?._hex
																			? parseInt(item._hex, 16)
																			: item.toString()}
																	</p>
															  ))
															: Object.entries(methodResult.value).map(
																	([key, value]) => (
																		<p key={key}>
																			<strong>{key}:</strong>{" "}
																			{typeof value === "object" && value?._hex
																				? parseInt(value._hex, 16)
																				: value.toString()}
																		</p>
																	)
															  )}
													</div>
												)}
											</div>
										</div>
									)}
								</div>
							</div>
						)}

						<div className='flex justify-end p-2'>
							<button onClick={() => handleCopy(method.title)}>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.5}
									stroke='#37DD00'
									className='size-6'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75'
									/>
								</svg>
							</button>
						</div>
					</div>
				);
			})}
		</div>
	);
};

export default ReadContract;
