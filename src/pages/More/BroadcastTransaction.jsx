import Search from "../../components/Search";
import BroadcastTranactionImg from "../../assets/BroadcastTransaction.svg";
import { useState } from "react";
import { toast } from "react-toastify";
import { broadcastDataApi } from "../../apis/apiFunctions";
import Loader from "../../components/Loader";

const BroadcastTransaction = () => {
  const [transactionInput, setTransactionInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleUploadTransaction = async () => {
    try {
      setIsLoading(true);
  
      // Parse the input as JSON
      const parsedInput = JSON.parse(transactionInput);
  
      // Validate if the parsed input is a valid JSON object
      if (typeof parsedInput !== "object" || parsedInput === null) {
        toast.error("Invalid input. Please enter a valid JSON object.");
        throw new Error("Invalid input. Not a valid JSON object.");
      }
  
      // Call the API to broadcast the transaction
      const broadCastData = await broadcastDataApi(transactionInput);
  
      // Check if the broadcast was successful
      if (!broadCastData?.txid) {
        toast.error("Broadcast failed!");
        throw new Error("Broadcast failed!");
      }
  
      // Success feedback
      toast.success("Transaction uploaded successfully!");
    } catch (error) {
      // Handle errors gracefully
      toast.error( "Invalid input. Not a valid JSON object.");
    } finally {
      // Reset the input and loading state
      setTransactionInput(""); // Corrected: Use the setter function for state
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
				className='rounded-3xl py-8 px-9 my-6 flex flex-col items-start md:flex-row md:items-center md:space-x-16'
				style={{
					background:
						"linear-gradient(90deg, #090909 -13.43%, #124202 65.03%, #080808 112.34%)",
				}}
			>
				<img src={BroadcastTranactionImg} alt='broadcasttransaction-img' />
				<div>
					<p className='text-white/80 font-medium pb-4 text-lg'>
						Broadcast Transaction
					</p>
					<p className='text-white/80'>
						This page allows you to paste a Signed Raw Transaction in hex format
						(i.e. characters 0-9, a-f) and broadcast it over the POLLUX network.
					</p>
				</div>
			</div>

			<div className='bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-4 mb-6'>
				<p className='text-white/80 font-bold text-lg pb-2'>
					Broadcast Transaction
				</p>
				<textarea
					name='broadcastTransaction'
					id='broadcastTransaction'
					rows={10}
					className='no-scrollbar w-full resize-none bg-[#151515] outline-none text-white border-[1px] border-[#434343] rounded-3xl px-6 py-4'
					placeholder='Enter signed transaction hex'
          value={transactionInput}
					onChange={(e) => setTransactionInput(e.target.value)}
				></textarea>

				<div className='flex justify-center items-center mt-4'>
          {
            isLoading ? <div
            className={`rounded-xl bg-[#37dd009f] py-3 px-6 font-semibold hover:scale-105 transition-all delay-100 ease-in-out 
}`}
          >
            <Loader />
          </div> : 
          <button
          disabled={isLoading}
          onClick={handleUploadTransaction}
           className='rounded-xl bg-[#37DD00] py-2 px-6 font-semibold hover:scale-105 transition-all delay-100 ease-in-out'>
						Upload Transaction
					</button>
          }
					
				</div>
			</div>
		</div>
	);
};

export default BroadcastTransaction;
