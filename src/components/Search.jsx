/* eslint-disable react/display-name */
import React, { useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { debounce } from "lodash";
import { homeSearchDataApi } from "../apis/apiFunctions";
import { Link } from "react-router-dom";
import { formatNumberWithCommas } from "../utils/formatNumberWithCommas";
import Loader from "./Loader";
import { polluxwebOnlyFullHost } from "../utils/Instances";

// Memoizing the component to prevent unnecessary re-renders
const Search = React.memo(() => {
	const [query, setQuery] = useState("");
	const [type, setType] = useState("");
	const [isFocused, setIsFocused] = useState(false);
	const inputRef = useRef();

	// Debounced query updater
	const debouncedQuery = debounce((value) => {
		if (/^[a-fA-F0-9]{64}$/.test(value)) {
			// If query string length is 64, assume it's a hash
			setType("Transaction");
		} else if (isValidAccount(value)) {
			// If query string is a valid account (checked with PolluxWeb), assume it's an account
			setType("Account");
		} else if (/^[0-9]+$/.test(value)) {
			setType("Block");
		} else {
			setType(""); // Handle invalid or unrecognized queries
		}
		setQuery(value);
	}, 300);

	// Utility function to validate account (replace with your actual validation logic)
	const isValidAccount = (value) => {
		const accountValidation = polluxwebOnlyFullHost.isAddress(value);
		console.log({ accountValidation: accountValidation });
		return accountValidation;
	};

	const { data, isLoading } = useQuery({
		queryKey: ["searchData", query],
		queryFn: () => homeSearchDataApi(query, type),
		enabled: query.trim() !== "",
		staleTime: 0,
	});

	const { message } = data || {};

	// Transforming the message into a usable array of suggestions
	const suggestions = message
		? [
				...(message.account ? [{ ...message.account, type: "Account" }] : []),
				...(message.block ? [{ ...message.block, type: "Block" }] : []),
				...(message.others ? [{ ...message.others, type: "Others" }] : []),
				...(message.txn ? [{ ...message.txn, type: "Transaction" }] : []),
				...(message.contract
					? [{ ...message.contract, type: "Contract" }]
					: []),
		  ]
				.flat() // Ensure nested objects at index 0 are flattened
				.map((item) => {
					// Normalize structure if nested inside another index
					if (item[0]) {
						return { ...item[0], type: item.type }; // Flatten nested data
					}
					return item; // Already normalized
				})
		: [];


	const handleInputChange = (e) => {
		debouncedQuery(e.target.value);
	};

	const handleFocus = () => setIsFocused(true);

	const handleBlur = () => {
		setTimeout(() => setIsFocused(false), 150);
	};

	const handleSuggestionClick = (suggestion) => {
		setQuery(suggestion.name || suggestion.type);
		setIsFocused(false);
	};

	return (
		<div className='relative w-full'>
			{/* Search Input */}
			<div className='flex items-center w-full space-x-4 bg-[#151515] border border-[#434343] rounded-2xl px-6 py-4'>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					fill='none'
					viewBox='0 0 24 24'
					strokeWidth={1.5}
					stroke='white'
					className='w-6 h-6'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						d='m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'
					/>
				</svg>
				<input
					ref={inputRef}
					type='text'
					className='text-white bg-transparent outline-none w-full placeholder:text-white placeholder-opacity-70 placeholder-text-sm'
					placeholder='Search by token / Account / Contract / Block'
					onChange={handleInputChange}
					onFocus={handleFocus}
					onBlur={handleBlur}
				/>
			</div>

			{/* Suggestion Box */}
			{isFocused && (
				<div className='absolute top-14 w-full bg-[#151515] border border-[#434343] rounded-xl shadow-lg z-10'>
					<ul className='max-h-48 overflow-y-auto'>
						{isLoading ? (
							<div className='flex justify-center items-center py-4'>
								<Loader />
							</div>
						) : suggestions.length > 0 ? (
							suggestions.map((suggestion, index) => (
								<Link
									to={`${
										suggestion.type === "Account"
											? `/address-account/${suggestion?.address}`
											: suggestion.type === "Transaction" ?
											  `/transactiondetails/${suggestion?.transactionId}` : 
											  suggestion.type==="Others" && suggestion.name==="POX(Pollux)" ? `https://poxscan.io/tokens/pox`:`/tokendetails/${suggestion?.address}`
									}`}
									key={index}
									className='flex items-center px-4 py-3 text-white cursor-pointer hover:bg-[#2a2a2a] hover:rounded-xl'
									onClick={() => handleSuggestionClick(suggestion)}
								>
									{/* Logo */}
									{suggestion.logo && (
										<div className='w-12 h-12 rounded-full overflow-hidden mr-4'>
											<img
												src={suggestion.logo}
												alt={suggestion.name || suggestion.type}
												className='w-full h-full object-cover'
											/>
										</div>
									)}
									{/* Details */}
									<div className='flex-1'>
										<p className='font-semibold'>
											{suggestion.name || suggestion.type}
										</p>

										{suggestion.transactionId && (
											<div className=''>
												<div className='mt-2 space-y-2'>
													<div className='flex items-center'>
														<span className='text-sm text-gray-400'>
															Transaction ID:
														</span>
														<p className='ml-2 text-sm text-green-400 truncate'>
															{suggestion.transactionId}
														</p>
													</div>
													<div className='flex items-center'>
														<span className='text-sm text-gray-400'>
															Block Number:
														</span>
														<p className='ml-2 text-sm text-blue-400'>
															{suggestion.blockNumber}
														</p>
													</div>
												</div>
											</div>
										)}

										{suggestion.type === "Block" && (
											<div className='mt-2 space-y-2'>
												<Link
													to={`https://poxscan.io/blockchain/block/blockdetails/${suggestion.blocknum}`}
													className='flex items-center'
												>
													<span className='text-base text-gray-400'>
														Block Number:
													</span>
													<p className='ml-2 text-base text-blue-400 font-medium'>
														{suggestion.blocknum}
													</p>
												</Link>
												<Link
													to={`https://poxscan.io/transactiondetails/${suggestion.blockhash}`}
													className='flex items-center'
												>
													<span className='text-base text-gray-400'>
														Block Hash:
													</span>
													<p className='ml-2 text-base text-green-400 truncate'>
														{suggestion.blockhash.slice(0, 6) +
															"..." +
															suggestion.blockhash.slice(-6)}
													</p>
												</Link>
											</div>
										)}

										{(suggestion.type === "others" ||
											suggestion.type === "Account") &&
											suggestion.address && (
												<div className='flex flex-row space-x-4 items-center'>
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
															d='M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
														/>
													</svg>
													<div>
														<p className='text-[#37DD00] font-medium'>
															Active Account
														</p>
														<p className='text-sm text-gray-400'>
															{suggestion.address}
														</p>
													</div>
												</div>
											)}
										{suggestion.BriefIntroduction && (
											<p className='text-sm text-gray-400'>
												{suggestion.BriefIntroduction}
											</p>
										)}
										{suggestion.price && (
											<p className='text-sm text-gray-400'>
												Price: {suggestion.price ? suggestion.price : "NA"}
											</p>
										)}
										{suggestion.Website && (
											<a
												href={suggestion.Website}
												target='_blank'
												rel='noopener noreferrer'
												className='text-sm text-blue-400 underline'
											>
												{suggestion.Website}
											</a>
										)}
										{suggestion.holders > 0 && (
											<p className='text-sm text-gray-400'>
												Holders:{" "}
												{formatNumberWithCommas(suggestion.holders, false)}
											</p>
										)}
									</div>
								</Link>
							))
						) : (
							<div className='flex justify-center items-center py-4'>
								<p className='text-gray-400'>No suggestions found</p>
							</div>
						)}
					</ul>
				</div>
			)}
		</div>
	);
});

export default Search;
